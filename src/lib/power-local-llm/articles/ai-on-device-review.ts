// AI on Device Review: A $4.99 Apple Intelligence-Only Offline AI App
// Slug: ai-on-device-review
// Companion to: private-llm-review, pocketpal-ai-review, enclave-ai-review, noema-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

const APP_STORE_URL = 'https://apps.apple.com/us/app/ai-on-device/id6753206463'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-en.webp',
    title: 'AI on Device Review: A $4.99 Apple Intelligence-Only App',
    seoTitle: 'AI on Device Review: Offline AI for Apple Intelligence',
    intro:
      'AI on Device is a $4.99, one-time-purchase iPhone and Mac app by independent developer Eduardo Dominguez Menendez, listed on the [Apple App Store](' + APP_STORE_URL + ') under App Store ID 6753206463. It brings no language model of its own: the 556 KB app uses the model that Apple Intelligence already provides in iOS and macOS, which the developer describes as 3 billion parameters at 2-bit precision. It therefore requires an Apple Intelligence-compatible device running iOS 26.0 or macOS 26.0 or later. The app was released on October 2, 2025, and its only update, version 1.00.01, is dated October 13, 2025. The App Store still shows too few ratings for a star average. This review treats both facts as material caveats.',
    metaDescription:
      'AI on Device review: $4.99 one-time iPhone/Mac app running an offline 3B 2-bit model. Requires an Apple Intelligence-compatible device (iOS/macOS 26+). Honest look at the rating count and update history.',
    twitterDescription:
      'AI on Device review: a $4.99 one-time-purchase iPhone/Mac app running a fully offline, 2-bit-quantized 3B model — but it only works on Apple Intelligence-compatible hardware, and has too few ratings to show a star average.',
    audience:
      'iPhone and Mac owners with Apple Intelligence-compatible hardware evaluating a paid, single-developer offline AI app against free or more established alternatives like Private LLM, PocketPal AI, and Noema — covers the hardware requirement, pricing, single fixed model, and the low-rating-count caveat.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone (Apple Intelligence-compatible)', 'Mac (Apple Intelligence-compatible, macOS 26+)'],
    leadAnswerBlock:
      '**Warning: AI on Device has had no update since October 13, 2025 (version 1.00.01), so it may be unmaintained — check that it works on your device before relying on it.** It is a $4.99, one-time-purchase app for iPhone and Mac by independent developer Eduardo Dominguez Menendez that adds prompt templates on top of Apple\'s on-device model. It requires an Apple Intelligence-compatible device with iOS 26.0 or macOS 26.0 or later, and the [App Store](' + APP_STORE_URL + ') shows too few ratings for a star average. Compare it with [Private LLM](/power-local-llm/private-llm-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review), or [Noema](/power-local-llm/noema-review).',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What AI on Device Is', anchor: 'what-is-ai-on-device' },
      { label: 'How to Get Started', anchor: 'how-to-get-started' },
      { label: 'The Apple Intelligence Requirement', anchor: 'apple-intelligence-requirement' },
      { label: 'The Model: Apple\'s On-Device Model', anchor: 'the-model' },
      { label: 'Pricing', anchor: 'pricing' },
      { label: 'Privacy', anchor: 'privacy' },
      { label: 'Trade-Offs: Benefits vs. Limitations', anchor: 'tradeoffs' },
      { label: 'AI on Device vs. Alternatives', anchor: 'vs-alternatives' },
      { label: 'Who Should Use AI on Device', anchor: 'who-should-use' },
      { label: 'Who Should Not Use AI on Device', anchor: 'who-should-not-use' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Device is a $4.99, one-time-purchase iPhone/Mac app by Eduardo Dominguez Menendez that puts prompt templates on top of Apple\'s built-in on-device model; it needs Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and has had no update since October 13, 2025.',
          },
          {
            type: 'plain-terms',
            text: 'The app lets you fill in a template and have the AI that Apple already ships on your iPhone or Mac write the result, without an internet connection. It costs $4.99 once. An older device without Apple Intelligence cannot run it, and the app has not been updated for more than a year.',
          },
        ],
        items: [
          'Price: [$4.99 one-time purchase](' + APP_STORE_URL + ') on the US App Store; no subscription and no in-app purchases listed.',
          'Hardware requirement: Apple Intelligence-compatible devices only, with iOS 26.0 or macOS 26.0 or later.',
          'Platforms: the listing names iPhone and Mac; there is no Android, Windows, or Linux version.',
          'Model: none bundled; the app uses Apple\'s on-device model (developer: 3 billion parameters, 2-bit).',
          'Privacy: the developer states that no data leaves the device and that the app has no analytics.',
          'Developer: [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), an independent developer.',
          'Last app update: October 13, 2025 (version 1.00.01).',
          'Rating: too few ratings on the App Store for a star average.',
        ],
        callouts: [
          { type: 'warning', text: 'No update since October 13, 2025, more than six months ago. The project may be unmaintained: confirm that the app still works on your iOS or macOS version before relying on it.' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'What AI on Device Is',
        content: [
          '**AI on Device is a native Apple app that runs prompt templates against the language model built into iOS and macOS, with no server of its own.** It is listed on the [Apple App Store](' + APP_STORE_URL + ') under App Store ID 6753206463 and published by [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), an independent developer.',
          'The App Store description says the models already exist on your iOS, so the app does not add to its size, and, in a September 2025 reference, that it used a 3-billion-parameter model quantized to 2-bit precision. That matches what [Apple published about its 2025 on-device model](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates). The interface is in English only.',
          'Apple introduced a [third generation of its foundation models](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models) in June 2026, so the model behind the app can differ with your OS version and device. PromptQuorum has not tested which model the app calls on iOS 27 or macOS 27, or its output quality.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'How to Get Started',
        content: [
          '**Before paying $4.99, confirm that your device supports Apple Intelligence — the app does not work without it.**',
        ],
        numberedItems: [
          {
            title: 'Confirm Apple Intelligence compatibility first',
            whyItMatters: '[Apple\'s list](https://support.apple.com/en-us/121115) names iPhone 15 Pro and Pro Max, iPhone 16 models or later, and Macs with M1 or later or MacBook Neo. Apple also states that Apple Intelligence does not currently work on devices purchased in China mainland.',
          },
          {
            title: 'Update to iOS 26.0 / macOS 26.0 or later',
            whyItMatters: 'The app\'s minimum is iOS 26.0 on iPhone or macOS 26.0 on Mac, per the App Store listing. Apple Intelligence also needs free storage for its model files.',
          },
          {
            title: 'Purchase and download the app',
            whyItMatters: 'Get [AI on Device from the Apple App Store](' + APP_STORE_URL + ') for a one-time $4.99 payment. No free trial is listed, so the compatibility check in step 1 matters.',
          },
          {
            title: 'Use the built-in prompt templates',
            whyItMatters: 'Pick a template and fill in the inputs instead of writing a full prompt from a blank chat box.',
          },
          {
            title: 'Work offline',
            whyItMatters: 'The developer says the app needs no internet connection. There is no model library to browse; the model comes with the operating system.',
          },
        ],
        note: 'Apple updates its supported-device list; check your exact iPhone or Mac model before purchasing.',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'The Apple Intelligence Requirement',
        content: [
          '**AI on Device only works on devices compatible with Apple Intelligence, with iOS 26.0 or macOS 26.0 or later.** The App Store listing marks this as a mandatory requirement in capital letters, because the app depends on Apple\'s model.',
          'That excludes every iPhone older than the iPhone 15 Pro, as well as the non-Pro iPhone 15 models. Apps such as [PocketPal AI](/power-local-llm/pocketpal-ai-review) instead run a model file that you download, on iPhone or Android.',
          'Check your device against [Apple\'s current compatibility list](https://support.apple.com/en-us/121115) before paying.',
        ],
      },
      theModel: {
        id: 'the-model',
        title: 'The Model: Apple\'s On-Device Model',
        itemHeadings: true,
        content: [
          '**AI on Device ships no model of its own: it uses Apple\'s on-device model, so you cannot swap in a different one.** Most other apps compared here let you download and switch between several models.',
        ],
        columns: ['Attribute', 'What the App Store listing states', 'Why it matters'],
        rows: [
          {
            'Attribute': 'Parameter count',
            'What the App Store listing states': '3 billion (developer, September 2025)',
            'Why it matters': 'Small compared with many desktop-class local LLMs; sized for phones and laptops.',
          },
          {
            'Attribute': 'Quantization',
            'What the App Store listing states': 'Fully quantized to 2-bit precision',
            'Why it matters': 'Apple says it trained its 2025 model to hold quality at 2 bits; PromptQuorum has not tested output quality.',
          },
          {
            'Attribute': 'Model choice',
            'What the App Store listing states': 'The model already exists on your iOS',
            'Why it matters': 'No choice of model. For several models, see [Private LLM](/power-local-llm/private-llm-review) or [Noema](/power-local-llm/noema-review).',
          },
        ],
        note: 'These are the developer\'s and Apple\'s stated specifications, not an independent test. PromptQuorum has not tested this app\'s output quality.',
      },
      pricing: {
        id: 'pricing',
        title: 'Pricing',
        content: [
          '**AI on Device costs $4.99 once on the US App Store, with no subscription and no usage fees.** Local storefront prices on December 13, 2026 include €5.99 (Germany, France, Spain), R$29.90 (Brazil), ¥800 (Japan), ¥38 (China), ₩7,700 (South Korea) and SAR 19.99 (Saudi Arabia).',
          'The listing says there are no fees by use and no quotas. Apple\'s model itself is part of the operating system at no extra charge.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacy',
        content: [
          '**The developer states that no data leaves your device and that the app collects none.**',
        ],
        items: [
          '**App Store privacy label: Data Not Collected.** This is the developer\'s own declaration, which Apple says it has not verified.',
          '**Privacy policy.** The developer\'s [policy](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service) says all functions run on the device and the app includes no analytics.',
          '**No independent audit.** PromptQuorum has not tested the app\'s network traffic.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Trade-Offs: Benefits vs. Limitations',
        columns: ['Benefit', 'What it means in real use', 'Limitation / caveat'],
        rows: [
          {
            'Benefit': 'One-time $4.99 payment',
            'What it means in real use': 'No subscription to manage, no metering, no quotas.',
            'Limitation / caveat': 'A compatible device is required; check before you pay.',
          },
          {
            'Benefit': 'Fully offline inference',
            'What it means in real use': 'Apple\'s model runs on the device without an internet connection.',
            'Limitation / caveat': 'Based on the developer\'s statements, not an independent audit.',
          },
          {
            'Benefit': 'No extra model download from the app',
            'What it means in real use': 'The 556 KB app relies on the model the operating system already holds.',
            'Limitation / caveat': 'The model can change with OS updates, and you have no control over it.',
          },
          {
            'Benefit': 'Simple, template-driven prompt creation',
            'What it means in real use': 'Built-in templates help if you do not want to write prompts from scratch.',
            'Limitation / caveat': 'No model library, unlike [Private LLM](/power-local-llm/private-llm-review) or [Noema](/power-local-llm/noema-review).',
          },
          {
            'Benefit': 'N/A',
            'What it means in real use': 'N/A',
            'Limitation / caveat': 'Apple Intelligence requirement rules out many older iPhones.',
          },
          {
            'Benefit': 'N/A',
            'What it means in real use': 'N/A',
            'Limitation / caveat': 'No update since October 13, 2025, and too few ratings for a star average.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device vs. Alternatives',
        columns: ['App', 'Platforms', 'Price', 'Model flexibility', 'Key difference'],
        rows: [
          {
            'App': 'AI on Device',
            'Platforms': 'iPhone/Mac with Apple Intelligence',
            'Price': '$4.99 one-time',
            'Model flexibility': 'Apple\'s on-device model only',
            'Key difference': 'Templates for Apple\'s model; no update since October 13, 2025',
          },
          {
            'App': '[Private LLM](/power-local-llm/private-llm-review)',
            'Platforms': 'iPhone/iPad/Mac (Apple only)',
            'Price': '$4.99 one-time',
            'Model flexibility': '140+ curated models; OmniQuant/GPTQ quantization',
            'Key difference': 'No Apple Intelligence requirement; public releases since June 2023',
          },
          {
            'App': '[PocketPal AI](/power-local-llm/pocketpal-ai-review)',
            'Platforms': 'iPhone, iPad, Android',
            'Price': 'Free, open source',
            'Model flexibility': 'Any GGUF file the user sources from Hugging Face or elsewhere',
            'Key difference': 'Free and open source; you download the model files',
          },
          {
            'App': '[Noema](/power-local-llm/noema-review)',
            'Platforms': 'iPhone/iPad/Mac/Vision Pro (Apple only)',
            'Price': 'Free',
            'Model flexibility': 'Five formats: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Key difference': 'Free with a swappable model library, versus one fixed paid model',
          },
          {
            'App': '[Enclave AI](/power-local-llm/enclave-ai-review)',
            'Platforms': 'iPhone, iPad, Mac, Apple Vision; needs version 27',
            'Price': 'Free; Pro $9.99/month',
            'Model flexibility': 'Local models; Pro adds cloud models',
            'Key difference': 'Pro cloud requests leave the device',
          },
        ],
        note: 'Prices and features of other apps checked on December 13, 2026 against their store listings or own sites; they change, so confirm before deciding.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use AI on Device',
        items: [
          '**Owners of an Apple Intelligence-compatible iPhone or Mac.** Without one, the app does not work.',
          '**People willing to pay $4.99 for an app that may be unmaintained** and has no visible rating average.',
          '**People who want prompt templates for Apple\'s built-in model** instead of choosing and downloading models.',
          '**People who prefer a flat one-time payment** over a subscription.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Not Use AI on Device',
        items: [
          '**Owners of devices without Apple Intelligence.** The app will not work; check before paying.',
          '**People who want to choose models.** [Private LLM](/power-local-llm/private-llm-review) offers 140+ curated models and [Noema](/power-local-llm/noema-review) loads several formats.',
          '**People who need a maintained app with a track record.** Look at [Private LLM](/power-local-llm/private-llm-review) or [PocketPal AI](/power-local-llm/pocketpal-ai-review) instead.',
          '**People who want a free option.** [PocketPal AI](/power-local-llm/pocketpal-ai-review) and [Noema](/power-local-llm/noema-review) are free.',
          '**Android, Windows, or Linux users.** The App Store listing covers iPhone and Mac only.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How much does AI on Device cost?',
            a: 'AI on Device is a [$4.99 one-time purchase](' + APP_STORE_URL + ') on the US App Store, checked for this review on December 13, 2026, with no subscription and no quotas. Other storefronts charge in local currency.',
          },
          {
            q: 'Does AI on Device work on my iPhone?',
            a: 'Only if your iPhone supports Apple Intelligence and runs iOS 26.0 or later: per [Apple](https://support.apple.com/en-us/121115), that is iPhone 15 Pro, iPhone 15 Pro Max, or an iPhone 16 model or later.',
          },
          {
            q: 'What model does AI on Device use?',
            a: 'The model that Apple Intelligence provides on your device. In September 2025, the developer described it as a 3-billion-parameter, 2-bit model. There is no model browser and no separate model download in the app.',
          },
          {
            q: 'Is AI on Device available on Android or iPad?',
            a: 'There is no Android version. The App Store listing names iPhone and Mac only and no iPad version.',
          },
          {
            q: 'Who develops AI on Device?',
            a: '[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), an independent developer. The terms of service name the law of Spain.',
          },
          {
            q: 'Does AI on Device work completely offline?',
            a: 'The developer states it runs 100% offline and that no data leaves the device. PromptQuorum has not tested its network traffic.',
          },
          {
            q: 'How reliable is AI on Device\'s App Store rating?',
            a: 'There is none yet: the listing shows too few ratings for a star average. Treat the app as unproven and re-check the listing before buying.',
          },
          {
            q: 'How often is AI on Device updated?',
            a: 'Rarely: it was released on October 2, 2025, and version 1.00.01 followed on October 13, 2025, with the note "Improved prompts to get better results." There has been no update since, so it may be unmaintained.',
          },
          {
            q: 'How does AI on Device compare to Private LLM?',
            a: 'Both cost $4.99 once in the US. [Private LLM](/power-local-llm/private-llm-review) offers a library of 140+ models, does not require Apple Intelligence, and is updated more recently. AI on Device adds templates to Apple\'s model and has had no update since October 13, 2025.',
          },
          {
            q: 'Does Apple Intelligence on a Mac work offline?',
            a: 'Partly. [Apple says](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac) its models run entirely on the device in many cases, while more complex requests can go to Private Cloud Compute, which needs a connection. Apple\'s page does not list which features work offline. To check one, turn Wi-Fi off and try it.',
          },
          {
            q: 'Can I use this app if Apple Intelligence is not available in my country?',
            a: 'Not on every device. [Apple states](https://support.apple.com/en-us/121115) that Apple Intelligence does not currently work on devices purchased in China mainland, and the app depends on it even though it is listed in the Chinese App Store.',
          },
          {
            q: 'Is AI on Device the same app as On-Device AI?',
            a: 'No. [On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890) is a different app by developer Zijie Deng with downloadable and cloud models. PromptQuorum has not tested it.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'AI on Device is a cheap, simple idea: prompt templates on top of the model Apple already puts on your iPhone or Mac, for $4.99 once. The limits are clear. It needs Apple Intelligence, offers no model choice, shows no rating average, and has had no update since October 13, 2025, so it may be unmaintained. Buy it only if you have compatible hardware, want those templates, and accept that risk. Otherwise start with [Private LLM](/power-local-llm/private-llm-review), [PocketPal AI](/power-local-llm/pocketpal-ai-review), or [Noema](/power-local-llm/noema-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AI on Device on the App Store](' + APP_STORE_URL + ') — price, requirements, description, privacy label, version history.',
          '[Apple: devices that support Apple Intelligence](https://support.apple.com/en-us/121115)',
          '[Apple: Apple Intelligence and privacy on Mac](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple Machine Learning Research: 2025 foundation models](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple Machine Learning Research: third-generation models](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Developer privacy policy and terms](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Enclave AI pricing](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Private LLM Review](/power-local-llm/private-llm-review) — a paid, curated-library alternative with no Apple Intelligence requirement and a longer release history.',
          '[PocketPal AI Review](/power-local-llm/pocketpal-ai-review) — a free, open-source, broadly compatible alternative.',
          '[Noema Review](/power-local-llm/noema-review) — a free, five-format alternative with a swappable model library.',
          '[Enclave AI Review](/power-local-llm/enclave-ai-review) — another on-device AI app for comparison.',
          '[The Complete Local LLM Software Directory](/directory) — a broader directory of local-LLM tools across platforms.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-de.webp',
    title: 'AI-on-Device-Rezension: Eine 4,99-$-App nur für Apple Intelligence',
    seoTitle: 'AI-on-Device-Rezension: Offline-KI für Apple Intelligence',
    intro:
      'AI on Device ist eine einmalig für 4,99 $ (im deutschen App Store 5,99 €) kostenpflichtige iPhone- und Mac-App des unabhängigen Entwicklers Eduardo Dominguez Menendez, gelistet im [Apple App Store](https://apps.apple.com/de/app/ai-on-device/id6753206463) unter der App-Store-ID 6753206463. Sie bringt kein eigenes Sprachmodell mit: Die 556 KB große App nutzt das Modell, das Apple Intelligence bereits in iOS und macOS bereitstellt und das der Entwickler mit 3 Milliarden Parametern und 2-Bit-Präzision beschreibt. Deshalb braucht sie ein Apple-Intelligence-fähiges Gerät mit iOS 26.0 oder macOS 26.0 oder neuer. Die App erschien am 2. Oktober 2025, und ihr einziges Update, Version 1.00.01, stammt vom 13. Oktober 2025. Der App Store zeigt weiterhin zu wenige Bewertungen für einen Sternedurchschnitt. Diese Rezension wertet beides als wesentliche Einschränkung.',
    metaDescription:
      'AI-on-Device-Rezension: 4,99-$-Einmalkauf-App für iPhone/Mac mit offline laufendem 3B-2-Bit-Modell. Erfordert ein Apple-Intelligence-kompatibles Gerät (iOS/macOS 26+). Ehrlicher Blick auf Bewertungszahl und Update-Historie.',
    twitterDescription:
      'AI-on-Device-Rezension: eine 4,99-$-Einmalkauf-App für iPhone/Mac mit einem vollständig offline laufenden, 2-Bit-quantisierten 3B-Modell — funktioniert aber nur auf Apple-Intelligence-kompatibler Hardware und hat zu wenige Bewertungen für einen Sternedurchschnitt.',
    audience:
      'iPhone- und Mac-Besitzer mit Apple-Intelligence-kompatibler Hardware, die eine kostenpflichtige Offline-KI-App eines einzelnen Entwicklers gegenüber freieren oder etablierteren Alternativen wie Private LLM, PocketPal AI und Noema bewerten — behandelt die Hardwarevoraussetzung, Preisgestaltung, das feste Modell und die geringe Bewertungszahl.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone (Apple-Intelligence-kompatibel)', 'Mac (Apple-Intelligence-kompatibel, macOS 26+)'],
    leadAnswerBlock:
      '**Warnung: AI on Device hat seit dem 13. Oktober 2025 (Version 1.00.01) kein Update erhalten und wird möglicherweise nicht mehr gepflegt – prüfen Sie, ob die App auf Ihrem Gerät funktioniert, bevor Sie sich darauf verlassen.** Die einmalig kostenpflichtige App (4,99 $, in Deutschland 5,99 €) für iPhone und Mac stammt vom unabhängigen Entwickler Eduardo Dominguez Menendez und setzt Prompt-Vorlagen auf Apples On-Device-Modell. Sie erfordert ein Apple-Intelligence-fähiges Gerät mit iOS 26.0 oder macOS 26.0 oder neuer, und der [App Store](https://apps.apple.com/de/app/ai-on-device/id6753206463) zeigt zu wenige Bewertungen für einen Sternedurchschnitt. Vergleichen Sie sie mit [Private LLM](/de/power-local-llm/private-llm-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Noema](/de/power-local-llm/noema-review).',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Kurzantwort', anchor: 'quick-answer' },
      { label: 'Was AI on Device ist', anchor: 'what-is-ai-on-device' },
      { label: 'Erste Schritte', anchor: 'how-to-get-started' },
      { label: 'Die Apple-Intelligence-Voraussetzung', anchor: 'apple-intelligence-requirement' },
      { label: 'Das Modell: Apples On-Device-Modell', anchor: 'the-model' },
      { label: 'Preisgestaltung', anchor: 'pricing' },
      { label: 'Datenschutz', anchor: 'privacy' },
      { label: 'Abwägungen: Vorteile vs. Einschränkungen', anchor: 'tradeoffs' },
      { label: 'AI on Device vs. Alternativen', anchor: 'vs-alternatives' },
      { label: 'Wer AI on Device nutzen sollte', anchor: 'who-should-use' },
      { label: 'Wer AI on Device nicht nutzen sollte', anchor: 'who-should-not-use' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Fazit', anchor: 'verdict' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'Weiterführende Themen', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Device ist eine einmalig kostenpflichtige iPhone/Mac-App (4,99 $) von Eduardo Dominguez Menendez, die Prompt-Vorlagen auf Apples integriertes On-Device-Modell setzt; sie braucht Apple Intelligence (iOS 26.0 / macOS 26.0 oder neuer) und hat seit dem 13. Oktober 2025 kein Update erhalten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie füllen eine Vorlage aus, und die KI, die Apple bereits auf Ihrem iPhone oder Mac mitliefert, schreibt das Ergebnis – ohne Internetverbindung. Das kostet einmalig 4,99 $ (5,99 € in Deutschland). Ein älteres Gerät ohne Apple Intelligence kann die App nicht ausführen, und sie wurde seit über einem Jahr nicht aktualisiert.',
          },
        ],
        items: [
          'Preis: [Einmalkauf für 4,99 $](https://apps.apple.com/de/app/ai-on-device/id6753206463) im US-Store, 5,99 € in Deutschland; kein Abo, keine In-App-Käufe gelistet.',
          'Hardwarevoraussetzung: nur Apple-Intelligence-fähige Geräte mit iOS 26.0 oder macOS 26.0 oder neuer.',
          'Plattformen: Der Eintrag nennt iPhone und Mac; keine Version für Android, Windows oder Linux.',
          'Modell: keines enthalten; die App nutzt Apples On-Device-Modell (laut Entwickler 3 Mrd. Parameter, 2 Bit).',
          'Datenschutz: Laut Entwickler verlassen keine Daten das Gerät, und die App hat keine Analyse-Funktionen.',
          'Entwickler: [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), ein unabhängiger Entwickler.',
          'Letztes App-Update: 13. Oktober 2025 (Version 1.00.01).',
          'Bewertung: zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        callouts: [
          { type: 'warning', text: 'Seit dem 13. Oktober 2025, also seit mehr als sechs Monaten, kein Update. Das Projekt wird möglicherweise nicht mehr gepflegt: Prüfen Sie, ob die App auf Ihrer iOS- oder macOS-Version noch läuft, bevor Sie sich darauf verlassen.' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'Was AI on Device ist',
        content: [
          '**AI on Device ist eine native Apple-App, die Prompt-Vorlagen an das in iOS und macOS eingebaute Sprachmodell schickt, ohne eigenen Server.** Sie ist im [Apple App Store](https://apps.apple.com/de/app/ai-on-device/id6753206463) unter der ID 6753206463 gelistet und stammt von [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), einem unabhängigen Entwickler.',
          'Laut App-Store-Beschreibung sind die Modelle bereits auf Ihrem iOS vorhanden, sodass die App dadurch nicht größer wird; im September 2025 nutzte sie ein auf 2 Bit quantisiertes Modell mit 3 Milliarden Parametern. Das passt zu [Apples Angaben über sein On-Device-Modell von 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates). Die Oberfläche gibt es nur auf Englisch.',
          'Apple hat im Juni 2026 eine [dritte Generation seiner Foundation-Modelle](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models) vorgestellt; das Modell hinter der App kann sich daher je nach OS-Version und Gerät unterscheiden. PromptQuorum hat weder getestet, welches Modell die App unter iOS 27 oder macOS 27 aufruft, noch die Ausgabequalität.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Erste Schritte',
        content: [
          '**Prüfen Sie vor dem Kauf, ob Ihr Gerät Apple Intelligence unterstützt – ohne funktioniert die App nicht.**',
        ],
        numberedItems: [
          {
            title: 'Zuerst Apple-Intelligence-Kompatibilität prüfen',
            whyItMatters: '[Apples Liste](https://support.apple.com/de-de/121115) nennt iPhone 15 Pro und Pro Max, iPhone-16-Modelle oder neuer sowie Macs mit M1 oder neuer oder das MacBook Neo. Laut Apple funktioniert Apple Intelligence derzeit nicht auf Geräten, die in Festlandchina gekauft wurden.',
          },
          {
            title: 'Auf iOS 26.0 / macOS 26.0 oder neuer aktualisieren',
            whyItMatters: 'Mindestens nötig sind iOS 26.0 auf dem iPhone oder macOS 26.0 auf dem Mac, laut App-Store-Eintrag. Apple Intelligence braucht zudem freien Speicher für die Modelldateien.',
          },
          {
            title: 'App kaufen und herunterladen',
            whyItMatters: 'Laden Sie [AI on Device aus dem Apple App Store](https://apps.apple.com/de/app/ai-on-device/id6753206463) für einmalig 4,99 $ (5,99 € in Deutschland). Eine Testversion ist nicht gelistet, daher zählt die Prüfung in Schritt 1.',
          },
          {
            title: 'Die eingebauten Prompt-Vorlagen nutzen',
            whyItMatters: 'Wählen Sie eine Vorlage und füllen Sie die Felder aus, statt in einem leeren Chatfeld einen ganzen Prompt zu schreiben.',
          },
          {
            title: 'Offline arbeiten',
            whyItMatters: 'Laut Entwickler braucht die App keine Internetverbindung. Eine Modellbibliothek gibt es nicht; das Modell kommt mit dem Betriebssystem.',
          },
        ],
        note: 'Apple aktualisiert seine Geräteliste; prüfen Sie Ihr genaues iPhone- oder Mac-Modell vor dem Kauf.',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'Die Apple-Intelligence-Voraussetzung',
        content: [
          '**AI on Device funktioniert nur auf Apple-Intelligence-fähigen Geräten mit iOS 26.0 oder macOS 26.0 oder neuer.** Der App-Store-Eintrag nennt dies in Großbuchstaben als zwingende Voraussetzung, weil die App auf Apples Modell angewiesen ist.',
          'Damit fallen alle iPhones heraus, die älter als das iPhone 15 Pro sind, ebenso die Nicht-Pro-Modelle des iPhone 15. Apps wie [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) führen dagegen eine selbst heruntergeladene Modelldatei auf iPhone oder Android aus.',
          'Prüfen Sie Ihr Gerät vor dem Kauf anhand von [Apples aktueller Kompatibilitätsliste](https://support.apple.com/de-de/121115).',
        ],
      },
      theModel: {
        id: 'the-model',
        title: 'Das Modell: Apples On-Device-Modell',
        itemHeadings: true,
        content: [
          '**AI on Device liefert kein eigenes Modell mit: Es nutzt Apples On-Device-Modell, und Sie können kein anderes einsetzen.** Bei den meisten anderen hier verglichenen Apps lassen sich mehrere Modelle laden und wechseln.',
        ],
        columns: ['Attribut', 'Angabe im App-Store-Eintrag', 'Warum es wichtig ist'],
        rows: [
          {
            'Attribut': 'Parameterzahl',
            'Angabe im App-Store-Eintrag': '3 Milliarden (Entwickler, September 2025)',
            'Warum es wichtig ist': 'Klein im Vergleich zu vielen Desktop-LLMs; auf Smartphones und Laptops ausgelegt.',
          },
          {
            'Attribut': 'Quantisierung',
            'Angabe im App-Store-Eintrag': 'Vollständig auf 2-Bit-Präzision quantisiert',
            'Warum es wichtig ist': 'Laut Apple wurde das 2025er-Modell auf Qualität bei 2 Bit trainiert; PromptQuorum hat das nicht getestet.',
          },
          {
            'Attribut': 'Modellauswahl',
            'Angabe im App-Store-Eintrag': 'Das Modell ist bereits auf Ihrem iOS',
            'Warum es wichtig ist': 'Keine Modellwahl. Für mehrere Modelle: [Private LLM](/de/power-local-llm/private-llm-review) oder [Noema](/de/power-local-llm/noema-review).',
          },
        ],
        note: 'Dies sind die Angaben des Entwicklers und von Apple, kein unabhängiger Test. PromptQuorum hat die Ausgabequalität dieser App nicht getestet.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preisgestaltung',
        content: [
          '**AI on Device kostet im deutschen App Store einmalig 5,99 € (US-Store: 4,99 $), ohne Abo und ohne Nutzungsgebühren.** Preise anderer Stores am 13. Dezember 2026: 5,99 € (Frankreich, Spanien), 29,90 R$ (Brasilien), 800 ¥ (Japan), 38 CNY (China), 7.700 ₩ (Südkorea), 19,99 SAR (Saudi-Arabien).',
          'Laut Eintrag gibt es keine nutzungsabhängigen Gebühren und keine Kontingente. Apples Modell selbst ist ohne Aufpreis Teil des Betriebssystems.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenschutz',
        content: [
          '**Laut Entwickler verlassen keine Daten Ihr Gerät, und die App sammelt keine.**',
        ],
        items: [
          '**Datenschutzangabe im App Store: Keine Daten erfasst.** Das ist die Erklärung des Entwicklers, die Apple laut eigener Angabe nicht geprüft hat.',
          '**Datenschutzerklärung.** Laut der [Erklärung des Entwicklers](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service) laufen alle Funktionen auf dem Gerät, ohne Analytics.',
          '**Kein unabhängiges Audit.** PromptQuorum hat den Netzwerkverkehr der App nicht getestet.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Abwägungen: Vorteile vs. Einschränkungen',
        columns: ['Vorteil', 'Was das in der Praxis bedeutet', 'Einschränkung / Vorbehalt'],
        rows: [
          {
            'Vorteil': 'Einmalige Zahlung von 4,99 $',
            'Was das in der Praxis bedeutet': 'Kein Abo zu verwalten, keine Zählung, keine Kontingente.',
            'Einschränkung / Vorbehalt': 'Ein kompatibles Gerät ist nötig; vor dem Kauf prüfen.',
          },
          {
            'Vorteil': 'Vollständig Offline-Inferenz',
            'Was das in der Praxis bedeutet': 'Apples Modell läuft ohne Internetverbindung auf dem Gerät.',
            'Einschränkung / Vorbehalt': 'Beruht auf Angaben des Entwicklers, nicht auf einem unabhängigen Audit.',
          },
          {
            'Vorteil': 'Kein zusätzlicher Modell-Download',
            'Was das in der Praxis bedeutet': 'Die 556-KB-App nutzt das Modell, das das Betriebssystem bereits enthält.',
            'Einschränkung / Vorbehalt': 'Das Modell kann sich mit OS-Updates ändern, ohne dass Sie Einfluss darauf haben.',
          },
          {
            'Vorteil': 'Einfache, vorlagenbasierte Prompt-Erstellung',
            'Was das in der Praxis bedeutet': 'Vorlagen helfen, wenn Sie Prompts nicht selbst von Grund auf schreiben wollen.',
            'Einschränkung / Vorbehalt': 'Keine Modellbibliothek, anders als [Private LLM](/de/power-local-llm/private-llm-review) oder [Noema](/de/power-local-llm/noema-review).',
          },
          {
            'Vorteil': 'N/A',
            'Was das in der Praxis bedeutet': 'N/A',
            'Einschränkung / Vorbehalt': 'Die Apple-Intelligence-Pflicht schließt viele ältere iPhones aus.',
          },
          {
            'Vorteil': 'N/A',
            'Was das in der Praxis bedeutet': 'N/A',
            'Einschränkung / Vorbehalt': 'Kein Update seit dem 13. Oktober 2025 und zu wenige Bewertungen für einen Durchschnitt.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device vs. Alternativen',
        columns: ['App', 'Plattformen', 'Preis', 'Modellflexibilität', 'Hauptunterschied'],
        rows: [
          {
            'App': 'AI on Device',
            'Plattformen': 'iPhone/Mac mit Apple Intelligence',
            'Preis': '4,99 $ einmalig',
            'Modellflexibilität': 'Nur Apples On-Device-Modell',
            'Hauptunterschied': 'Vorlagen für Apples Modell; kein Update seit 13. Oktober 2025',
          },
          {
            'App': '[Private LLM](/de/power-local-llm/private-llm-review)',
            'Plattformen': 'iPhone/iPad/Mac (nur Apple)',
            'Preis': '4,99 $ einmalig',
            'Modellflexibilität': 'Über 140 kuratierte Modelle; OmniQuant/GPTQ-Quantisierung',
            'Hauptunterschied': 'Keine Apple-Intelligence-Pflicht; Releases seit Juni 2023',
          },
          {
            'App': '[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)',
            'Plattformen': 'iPhone, iPad, Android',
            'Preis': 'Kostenlos, Open Source',
            'Modellflexibilität': 'Jede GGUF-Datei, die der Nutzer z. B. von Hugging Face bezieht',
            'Hauptunterschied': 'Kostenlos und quelloffen; Modelldateien lädt man selbst',
          },
          {
            'App': '[Noema](/de/power-local-llm/noema-review)',
            'Plattformen': 'iPhone/iPad/Mac/Vision Pro (nur Apple)',
            'Preis': 'Kostenlos',
            'Modellflexibilität': 'Fünf Formate: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Hauptunterschied': 'Kostenlos mit austauschbarer Modellbibliothek, im Gegensatz zu einem festen kostenpflichtigen Modell',
          },
          {
            'App': '[Enclave AI](/de/power-local-llm/enclave-ai-review)',
            'Plattformen': 'iPhone, iPad, Mac, Apple Vision; ab Version 27',
            'Preis': 'Kostenlos; Pro 9,99 $/Monat',
            'Modellflexibilität': 'Lokale Modelle; Pro mit Cloud-Modellen',
            'Hauptunterschied': 'Cloud-Anfragen in Pro verlassen das Gerät',
          },
        ],
        note: 'Preise und Funktionen anderer Apps am 13. Dezember 2026 anhand der Store-Einträge oder eigenen Websites geprüft; sie ändern sich, also vor der Entscheidung prüfen.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Wer AI on Device nutzen sollte',
        items: [
          '**Besitzer eines Apple-Intelligence-fähigen iPhones oder Macs.** Ohne ein solches funktioniert die App nicht.',
          '**Wer 4,99 $ für eine möglicherweise nicht mehr gepflegte App ausgeben will,** die noch keinen Bewertungsdurchschnitt hat.',
          '**Wer Prompt-Vorlagen für Apples eingebautes Modell möchte,** statt Modelle auszuwählen und zu laden.',
          '**Wer eine einmalige Zahlung** einem Abonnement vorzieht.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Wer AI on Device nicht nutzen sollte',
        items: [
          '**Besitzer von Geräten ohne Apple Intelligence.** Die App funktioniert dort nicht; vor dem Kauf prüfen.',
          '**Wer Modelle selbst wählen will.** [Private LLM](/de/power-local-llm/private-llm-review) bietet über 140 kuratierte Modelle, [Noema](/de/power-local-llm/noema-review) lädt mehrere Formate.',
          '**Wer eine gepflegte App mit Erfolgsbilanz braucht.** Sehen Sie sich [Private LLM](/de/power-local-llm/private-llm-review) oder [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) an.',
          '**Wer etwas Kostenloses sucht.** [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) und [Noema](/de/power-local-llm/noema-review) sind kostenlos.',
          '**Android-, Windows- oder Linux-Nutzer.** Der App-Store-Eintrag umfasst nur iPhone und Mac.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was kostet AI on Device?',
            a: 'AI on Device ist ein [Einmalkauf](https://apps.apple.com/de/app/ai-on-device/id6753206463): 5,99 € im deutschen und 4,99 $ im US-App-Store, für diese Rezension am 13. Dezember 2026 geprüft, ohne Abo und ohne Kontingente.',
          },
          {
            q: 'Funktioniert AI on Device auf meinem iPhone?',
            a: 'Nur wenn Ihr iPhone Apple Intelligence unterstützt und iOS 26.0 oder neuer ausführt: Laut [Apple](https://support.apple.com/de-de/121115) sind das iPhone 15 Pro, iPhone 15 Pro Max oder ein iPhone-16-Modell oder neuer.',
          },
          {
            q: 'Welches Modell nutzt AI on Device?',
            a: 'Das Modell, das Apple Intelligence auf Ihrem Gerät bereitstellt. Im September 2025 beschrieb der Entwickler es als 3-Milliarden-Parameter-Modell mit 2 Bit. In der App gibt es weder Modellauswahl noch separaten Modell-Download.',
          },
          {
            q: 'Gibt es AI on Device für Android oder iPad?',
            a: 'Eine Android-Version gibt es nicht. Der App-Store-Eintrag nennt nur iPhone und Mac, keine iPad-Version.',
          },
          {
            q: 'Wer entwickelt AI on Device?',
            a: '[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), ein unabhängiger Entwickler. Die Nutzungsbedingungen nennen spanisches Recht.',
          },
          {
            q: 'Funktioniert AI on Device vollständig offline?',
            a: 'Laut Entwickler läuft die App zu 100 % offline, und keine Daten verlassen das Gerät. PromptQuorum hat den Netzwerkverkehr nicht getestet.',
          },
          {
            q: 'Wie aussagekräftig ist die App-Store-Bewertung von AI on Device?',
            a: 'Es gibt noch keine: Der Eintrag zeigt zu wenige Bewertungen für einen Sternedurchschnitt. Behandeln Sie die App als unbewiesen und prüfen Sie den Eintrag vor dem Kauf erneut.',
          },
          {
            q: 'Wie oft wird AI on Device aktualisiert?',
            a: 'Selten: Die App erschien am 2. Oktober 2025, Version 1.00.01 folgte am 13. Oktober 2025 mit dem Hinweis „Improved prompts to get better results“. Seitdem gab es kein Update, sie wird also möglicherweise nicht mehr gepflegt.',
          },
          {
            q: 'Wie schneidet AI on Device im Vergleich zu Private LLM ab?',
            a: 'Beide kosten in den USA einmalig 4,99 $. [Private LLM](/de/power-local-llm/private-llm-review) bietet eine Bibliothek mit über 140 Modellen, braucht kein Apple Intelligence und wurde in jüngerer Zeit aktualisiert. AI on Device ergänzt Apples Modell um Vorlagen und hat seit dem 13. Oktober 2025 kein Update erhalten.',
          },
          {
            q: 'Funktioniert Apple Intelligence auf dem Mac offline?',
            a: 'Teilweise. [Laut Apple](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac) laufen die Modelle in vielen Fällen vollständig auf dem Gerät; komplexere Anfragen können an Private Cloud Compute gehen, was eine Verbindung braucht. Welche Funktionen offline gehen, listet die Seite nicht auf. Zum Prüfen WLAN ausschalten und ausprobieren.',
          },
          {
            q: 'Kann ich die App nutzen, wenn Apple Intelligence in meinem Land fehlt?',
            a: 'Nicht auf jedem Gerät. [Laut Apple](https://support.apple.com/de-de/121115) funktioniert Apple Intelligence derzeit nicht auf in Festlandchina gekauften Geräten; die App ist darauf angewiesen, obwohl sie im chinesischen App Store steht.',
          },
          {
            q: 'Ist AI on Device dieselbe App wie On-Device AI?',
            a: 'Nein. [On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890) ist eine andere App des Entwicklers Zijie Deng mit herunterladbaren und Cloud-Modellen. PromptQuorum hat sie nicht getestet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content:
          'AI on Device ist eine günstige, einfache Idee: Prompt-Vorlagen für das Modell, das Apple ohnehin auf iPhone und Mac mitbringt, für einmalig 4,99 $ (5,99 € in Deutschland). Die Grenzen sind klar: Sie braucht Apple Intelligence, bietet keine Modellwahl, zeigt keinen Bewertungsdurchschnitt und hat seit dem 13. Oktober 2025 kein Update erhalten, wird also möglicherweise nicht mehr gepflegt. Kaufen Sie sie nur, wenn Sie passende Hardware haben, diese Vorlagen wollen und das Risiko akzeptieren. Sonst beginnen Sie mit [Private LLM](/de/power-local-llm/private-llm-review), [PocketPal AI](/de/power-local-llm/pocketpal-ai-review) oder [Noema](/de/power-local-llm/noema-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[AI on Device im App Store](https://apps.apple.com/de/app/ai-on-device/id6753206463) – Preis, Voraussetzungen, Beschreibung, Datenschutzangabe, Versionsverlauf.',
          '[Apple: Geräte mit Apple Intelligence](https://support.apple.com/de-de/121115)',
          '[Apple: Apple Intelligence und Datenschutz auf dem Mac](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple Machine Learning Research: Foundation-Modelle 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple Machine Learning Research: Modelle der dritten Generation](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Datenschutz und Bedingungen des Entwicklers](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Preise von Enclave AI](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Themen',
        items: [
          '[Private-LLM-Rezension](/de/power-local-llm/private-llm-review) — eine kostenpflichtige, kuratierte Alternative ohne Apple-Intelligence-Voraussetzung und mit längerer Veröffentlichungshistorie.',
          '[PocketPal-AI-Rezension](/de/power-local-llm/pocketpal-ai-review) — eine kostenlose, quelloffene, breit kompatible Alternative.',
          '[Noema-Rezension](/de/power-local-llm/noema-review) — eine kostenlose Alternative mit fünf Formaten und austauschbarer Modellbibliothek.',
          '[Enclave-AI-Rezension](/de/power-local-llm/enclave-ai-review) — eine weitere On-Device-KI-App zum Vergleich.',
          '[Das vollständige Local-LLM-Software-Verzeichnis](/de/directory) — ein breiteres Verzeichnis lokaler LLM-Tools über alle Plattformen hinweg.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-fr.webp',
    title: 'AI on Device en test: une app à 4,99 $ réservée à Apple Intelligence',
    seoTitle: 'AI on Device: test de l\'IA hors ligne Apple Intelligence',
    intro:
      'AI on Device est une application iPhone et Mac à achat unique de 4,99 $ (5,99 € sur l\'App Store français), créée par le développeur indépendant Eduardo Dominguez Menendez et publiée sur l\'[App Store](https://apps.apple.com/fr/app/ai-on-device/id6753206463) sous l\'identifiant 6753206463. Elle n\'apporte aucun modèle propre : cette application de 556 Ko utilise le modèle qu\'Apple Intelligence fournit déjà dans iOS et macOS, décrit par le développeur comme un modèle de 3 milliards de paramètres en précision 2 bits. Elle exige donc un appareil compatible Apple Intelligence sous iOS 26.0, macOS 26.0 ou version ultérieure. Sortie le 2 octobre 2025, elle n\'a connu qu\'une mise à jour, la version 1.00.01 du 13 octobre 2025. L\'App Store affiche toujours trop peu d\'avis pour donner une note moyenne. Ce test considère ces deux faits comme des réserves importantes.',
    metaDescription:
      'AI on Device en test : app à 4,99 $ (achat unique) pour iPhone/Mac exécutant un modèle 3B en 2 bits hors ligne. Nécessite un appareil compatible Apple Intelligence (iOS/macOS 26+). Regard honnête sur le nombre d\'avis et l\'historique des mises à jour.',
    twitterDescription:
      'AI on Device en test : une app à 4,99 $ (achat unique) pour iPhone/Mac exécutant un modèle 3B quantifié en 2 bits entièrement hors ligne — mais uniquement sur du matériel compatible Apple Intelligence, avec trop peu d\'avis pour une note moyenne.',
    audience:
      'Propriétaires d\'iPhone et de Mac compatibles Apple Intelligence évaluant une application payante d\'IA hors ligne d\'un développeur indépendant face à des alternatives plus établies ou gratuites comme Private LLM, PocketPal AI et Noema — couvre l\'exigence matérielle, la tarification, le modèle unique et la réserve liée au faible nombre d\'avis.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone (compatible Apple Intelligence)', 'Mac (compatible Apple Intelligence, macOS 26+)'],
    leadAnswerBlock:
      '**Attention : AI on Device n\'a reçu aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) et n\'est peut-être plus maintenue – vérifiez qu\'elle fonctionne sur votre appareil avant de compter dessus.** Cette application iPhone et Mac à achat unique (4,99 $, 5,99 € en France) du développeur indépendant Eduardo Dominguez Menendez ajoute des modèles de prompts au modèle embarqué d\'Apple. Elle exige un appareil compatible Apple Intelligence sous iOS 26.0, macOS 26.0 ou version ultérieure, et l\'[App Store](https://apps.apple.com/fr/app/ai-on-device/id6753206463) affiche trop peu d\'avis pour une note moyenne. Comparez-la avec [Private LLM](/fr/power-local-llm/private-llm-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Noema](/fr/power-local-llm/noema-review).',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Réponse rapide', anchor: 'quick-answer' },
      { label: 'Qu\'est-ce que AI on Device', anchor: 'what-is-ai-on-device' },
      { label: 'Premiers pas', anchor: 'how-to-get-started' },
      { label: 'L\'exigence Apple Intelligence', anchor: 'apple-intelligence-requirement' },
      { label: 'Le modèle : celui d\'Apple, embarqué', anchor: 'the-model' },
      { label: 'Tarification', anchor: 'pricing' },
      { label: 'Confidentialité', anchor: 'privacy' },
      { label: 'Compromis : avantages vs limites', anchor: 'tradeoffs' },
      { label: 'AI on Device vs alternatives', anchor: 'vs-alternatives' },
      { label: 'Qui devrait utiliser AI on Device', anchor: 'who-should-use' },
      { label: 'Qui ne devrait pas utiliser AI on Device', anchor: 'who-should-not-use' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Lectures complémentaires', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Device est une application iPhone/Mac à achat unique (4,99 $) d\'Eduardo Dominguez Menendez qui ajoute des modèles de prompts au modèle embarqué d\'Apple ; elle exige Apple Intelligence (iOS 26.0 / macOS 26.0 minimum) et n\'a pas été mise à jour depuis le 13 octobre 2025.',
          },
          {
            type: 'plain-terms',
            text: 'Vous remplissez un modèle de prompt, et l\'IA qu\'Apple livre déjà sur votre iPhone ou Mac rédige le résultat, sans connexion internet. Le prix est de 4,99 $ (5,99 € en France), payé une fois. Un appareil sans Apple Intelligence ne peut pas l\'exécuter, et l\'application n\'a pas été mise à jour depuis plus d\'un an.',
          },
        ],
        items: [
          'Prix : [4,99 $ en achat unique](https://apps.apple.com/fr/app/ai-on-device/id6753206463) aux États-Unis, 5,99 € en France ; ni abonnement ni achat intégré affiché.',
          'Matériel requis : appareils compatibles Apple Intelligence uniquement, sous iOS 26.0 ou macOS 26.0 minimum.',
          'Plateformes : la fiche cite iPhone et Mac ; pas de version Android, Windows ou Linux.',
          'Modèle : aucun fourni ; l\'application utilise le modèle d\'Apple (développeur : 3 milliards, 2 bits).',
          'Confidentialité : selon le développeur, aucune donnée ne quitte l\'appareil et il n\'y a pas d\'analyse d\'audience.',
          'Développeur : [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), indépendant.',
          'Dernière mise à jour de l\'application : 13 octobre 2025 (version 1.00.01).',
          'Note : trop peu d\'avis sur l\'App Store pour une moyenne.',
        ],
        callouts: [
          { type: 'warning', text: 'Aucune mise à jour depuis le 13 octobre 2025, soit plus de six mois. Le projet est peut-être abandonné : vérifiez que l\'application fonctionne sur votre version d\'iOS ou de macOS avant de compter dessus.' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'Qu\'est-ce que AI on Device',
        content: [
          '**AI on Device est une application Apple native qui envoie des modèles de prompts au modèle de langage intégré à iOS et macOS, sans serveur propre.** Elle figure sur l\'[App Store](https://apps.apple.com/fr/app/ai-on-device/id6753206463) sous l\'identifiant 6753206463 et est publiée par [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), développeur indépendant.',
          'La description indique que les modèles sont déjà présents sur votre iOS, ce qui évite d\'alourdir l\'application, et qu\'en septembre 2025 elle utilisait un modèle de 3 milliards de paramètres quantifié en 2 bits. Cela concorde avec [ce qu\'Apple a publié sur son modèle embarqué de 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates). L\'interface est uniquement en anglais.',
          'Apple a présenté en juin 2026 une [troisième génération de ses modèles](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models) : le modèle utilisé peut donc varier selon la version du système et l\'appareil. PromptQuorum n\'a testé ni le modèle appelé sous iOS 27 ou macOS 27, ni la qualité des réponses.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Premiers pas',
        content: [
          '**Avant de payer, vérifiez que votre appareil prend en charge Apple Intelligence : sans cela, l\'application ne fonctionne pas.**',
        ],
        numberedItems: [
          {
            title: 'Vérifier d\'abord la compatibilité Apple Intelligence',
            whyItMatters: 'La [liste d\'Apple](https://support.apple.com/en-us/121115) cite les iPhone 15 Pro et Pro Max, les iPhone 16 ou plus récents et les Mac M1 ou ultérieurs ou le MacBook Neo. Apple précise qu\'Apple Intelligence ne fonctionne pas actuellement sur les appareils achetés en Chine continentale.',
          },
          {
            title: 'Mettre à jour vers iOS 26.0 / macOS 26.0 ou version ultérieure',
            whyItMatters: 'Le minimum est iOS 26.0 sur iPhone ou macOS 26.0 sur Mac, selon la fiche. Apple Intelligence demande aussi de l\'espace libre pour ses modèles.',
          },
          {
            title: 'Acheter et télécharger l\'application',
            whyItMatters: 'Téléchargez [AI on Device sur l\'App Store](https://apps.apple.com/fr/app/ai-on-device/id6753206463) pour 4,99 $ (5,99 € en France) en une fois. Aucun essai gratuit n\'est indiqué : la vérification de l\'étape 1 compte.',
          },
          {
            title: 'Utiliser les modèles de prompts intégrés',
            whyItMatters: 'Choisissez un modèle et remplissez les champs au lieu de rédiger un prompt complet dans une zone vide.',
          },
          {
            title: 'Travailler hors ligne',
            whyItMatters: 'Selon le développeur, l\'application n\'a pas besoin d\'internet. Il n\'y a pas de bibliothèque de modèles : celui-ci vient avec le système.',
          },
        ],
        note: 'Apple met à jour sa liste d\'appareils ; vérifiez votre modèle exact avant l\'achat.',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'L\'exigence Apple Intelligence',
        content: [
          '**AI on Device ne fonctionne que sur les appareils compatibles Apple Intelligence, sous iOS 26.0 ou macOS 26.0 minimum.** La fiche l\'indique en majuscules comme exigence obligatoire, car l\'application dépend du modèle d\'Apple.',
          'Cela exclut tous les iPhone antérieurs à l\'iPhone 15 Pro, ainsi que les iPhone 15 non Pro. Des applications comme [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) exécutent au contraire un fichier de modèle que vous téléchargez, sur iPhone ou Android.',
          'Vérifiez votre appareil dans la [liste de compatibilité d\'Apple](https://support.apple.com/en-us/121115) avant de payer.',
        ],
      },
      theModel: {
        id: 'the-model',
        title: 'Le modèle : celui d\'Apple, embarqué',
        itemHeadings: true,
        content: [
          '**AI on Device n\'embarque aucun modèle propre : elle utilise celui d\'Apple, et vous ne pouvez pas en choisir un autre.** La plupart des autres applications comparées ici permettent d\'en télécharger plusieurs et d\'en changer.',
        ],
        columns: ['Attribut', 'Indication de la fiche App Store', 'Pourquoi c\'est important'],
        rows: [
          {
            'Attribut': 'Nombre de paramètres',
            'Indication de la fiche App Store': '3 milliards (développeur, septembre 2025)',
            'Pourquoi c\'est important': 'Petit face à de nombreux LLM de bureau ; conçu pour téléphones et ordinateurs portables.',
          },
          {
            'Attribut': 'Quantification',
            'Indication de la fiche App Store': 'Entièrement quantifié en précision 2 bits',
            'Pourquoi c\'est important': 'Apple dit avoir entraîné son modèle 2025 pour tenir la qualité en 2 bits ; PromptQuorum ne l\'a pas testé.',
          },
          {
            'Attribut': 'Choix de modèle',
            'Indication de la fiche App Store': 'Le modèle existe déjà sur votre iOS',
            'Pourquoi c\'est important': 'Aucun choix. Pour plusieurs modèles : [Private LLM](/fr/power-local-llm/private-llm-review) ou [Noema](/fr/power-local-llm/noema-review).',
          },
        ],
        note: 'Il s\'agit des caractéristiques annoncées par le développeur et par Apple, pas d\'un test indépendant. PromptQuorum n\'a pas testé la qualité des réponses de cette application.',
      },
      pricing: {
        id: 'pricing',
        title: 'Tarification',
        content: [
          '**AI on Device coûte 5,99 € en une fois sur l\'App Store français (4,99 $ aux États-Unis), sans abonnement ni frais d\'usage.** Autres boutiques au 13 décembre 2026 : 5,99 € (Allemagne, Espagne), 29,90 R$ (Brésil), 800 ¥ (Japon), 38 CNY (Chine), 7 700 ₩ (Corée du Sud), 19,99 SAR (Arabie saoudite).',
          'La fiche indique aucun frais à l\'usage et aucun quota. Le modèle d\'Apple fait partie du système sans supplément.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Confidentialité',
        content: [
          '**Selon le développeur, aucune donnée ne quitte votre appareil et l\'application n\'en collecte aucune.**',
        ],
        items: [
          '**Étiquette de confidentialité : aucune donnée collectée.** Il s\'agit de la déclaration du développeur, qu\'Apple dit ne pas avoir vérifiée.',
          '**Politique de confidentialité.** Selon la [politique du développeur](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service), tout s\'exécute sur l\'appareil, sans analyse d\'audience.',
          '**Aucun audit indépendant.** PromptQuorum n\'a pas testé le trafic réseau de l\'application.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Compromis : avantages vs limites',
        columns: ['Avantage', 'Ce que cela signifie en usage réel', 'Limite / réserve'],
        rows: [
          {
            'Avantage': 'Paiement unique de 4,99 $',
            'Ce que cela signifie en usage réel': 'Aucun abonnement à gérer, aucun compteur, aucun quota.',
            'Limite / réserve': 'Un appareil compatible est nécessaire ; vérifiez avant de payer.',
          },
          {
            'Avantage': 'Inférence entièrement hors ligne',
            'Ce que cela signifie en usage réel': 'Le modèle d\'Apple s\'exécute sur l\'appareil sans connexion internet.',
            'Limite / réserve': 'Repose sur les déclarations du développeur, sans audit indépendant.',
          },
          {
            'Avantage': 'Aucun modèle supplémentaire à télécharger',
            'Ce que cela signifie en usage réel': 'L\'application de 556 Ko s\'appuie sur le modèle déjà présent dans le système.',
            'Limite / réserve': 'Le modèle peut changer avec les mises à jour du système, sans que vous le contrôliez.',
          },
          {
            'Avantage': 'Création de prompts simple, basée sur des modèles',
            'Ce que cela signifie en usage réel': 'Les modèles de prompts aident si vous ne voulez pas tout rédiger vous-même.',
            'Limite / réserve': 'Pas de bibliothèque de modèles, contrairement à [Private LLM](/fr/power-local-llm/private-llm-review) ou [Noema](/fr/power-local-llm/noema-review).',
          },
          {
            'Avantage': 'N/A',
            'Ce que cela signifie en usage réel': 'N/A',
            'Limite / réserve': 'L\'exigence Apple Intelligence écarte de nombreux iPhone anciens.',
          },
          {
            'Avantage': 'N/A',
            'Ce que cela signifie en usage réel': 'N/A',
            'Limite / réserve': 'Aucune mise à jour depuis le 13 octobre 2025 et trop peu d\'avis pour une moyenne.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device vs alternatives',
        columns: ['App', 'Plateformes', 'Prix', 'Flexibilité des modèles', 'Différence clé'],
        rows: [
          {
            'App': 'AI on Device',
            'Plateformes': 'iPhone/Mac avec Apple Intelligence',
            'Prix': '4,99 $ une fois',
            'Flexibilité des modèles': 'Uniquement le modèle d\'Apple',
            'Différence clé': 'Modèles de prompts ; aucune mise à jour depuis le 13 octobre 2025',
          },
          {
            'App': '[Private LLM](/fr/power-local-llm/private-llm-review)',
            'Plateformes': 'iPhone/iPad/Mac (Apple uniquement)',
            'Prix': '4,99 $ à l\'achat unique',
            'Flexibilité des modèles': 'Plus de 140 modèles sélectionnés ; quantification OmniQuant/GPTQ',
            'Différence clé': 'Sans exigence Apple Intelligence ; versions publiées depuis juin 2023',
          },
          {
            'App': '[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)',
            'Plateformes': 'iPhone, iPad, Android',
            'Prix': 'Gratuit, open source',
            'Flexibilité des modèles': 'N\'importe quel fichier GGUF fourni par l\'utilisateur, depuis Hugging Face ou ailleurs',
            'Différence clé': 'Gratuit et open source ; vous téléchargez les modèles',
          },
          {
            'App': '[Noema](/fr/power-local-llm/noema-review)',
            'Plateformes': 'iPhone/iPad/Mac/Vision Pro (Apple uniquement)',
            'Prix': 'Gratuit',
            'Flexibilité des modèles': 'Cinq formats : GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Différence clé': 'Gratuit avec une bibliothèque de modèles interchangeables, contre un modèle unique payant',
          },
          {
            'App': '[Enclave AI](/fr/power-local-llm/enclave-ai-review)',
            'Plateformes': 'iPhone, iPad, Mac, Apple Vision ; version 27 requise',
            'Prix': 'Gratuit ; Pro 9,99 $/mois',
            'Flexibilité des modèles': 'Modèles locaux ; Pro ajoute le cloud',
            'Différence clé': 'Les requêtes cloud de Pro quittent l\'appareil',
          },
        ],
        note: 'Prix et fonctions des autres applications vérifiés le 13 décembre 2026 sur leurs fiches ou sites ; ils changent, vérifiez avant de choisir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Qui devrait utiliser AI on Device',
        items: [
          '**Les propriétaires d\'un iPhone ou Mac compatible Apple Intelligence.** Sans cela, l\'application ne fonctionne pas.',
          '**Ceux qui acceptent de payer 4,99 $ pour une application peut-être abandonnée** et sans note moyenne.',
          '**Ceux qui veulent des modèles de prompts pour le modèle d\'Apple** sans choisir ni télécharger de modèles.',
          '**Ceux qui préfèrent un paiement unique** à un abonnement.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui ne devrait pas utiliser AI on Device',
        items: [
          '**Les appareils sans Apple Intelligence.** L\'application n\'y fonctionne pas ; vérifiez avant de payer.',
          '**Ceux qui veulent choisir leurs modèles.** [Private LLM](/fr/power-local-llm/private-llm-review) en propose plus de 140 et [Noema](/fr/power-local-llm/noema-review) charge plusieurs formats.',
          '**Ceux qui ont besoin d\'une application maintenue et éprouvée.** Voyez [Private LLM](/fr/power-local-llm/private-llm-review) ou [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review).',
          '**Ceux qui veulent une option gratuite.** [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) et [Noema](/fr/power-local-llm/noema-review) sont gratuits.',
          '**Les utilisateurs d\'Android, Windows ou Linux.** La fiche ne couvre qu\'iPhone et Mac.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Combien coûte AI on Device ?',
            a: 'AI on Device est un [achat unique](https://apps.apple.com/fr/app/ai-on-device/id6753206463) : 5,99 € sur l\'App Store français et 4,99 $ aux États-Unis, vérifié pour ce test le 13 décembre 2026, sans abonnement ni quota.',
          },
          {
            q: 'AI on Device fonctionne-t-elle sur mon iPhone ?',
            a: 'Seulement s\'il prend en charge Apple Intelligence et tourne sous iOS 26.0 ou plus : selon [Apple](https://support.apple.com/en-us/121115), il s\'agit des iPhone 15 Pro, 15 Pro Max ou d\'un iPhone 16 ou plus récent.',
          },
          {
            q: 'Quel modèle utilise AI on Device ?',
            a: 'Celui qu\'Apple Intelligence fournit sur votre appareil. Selon le développeur, il s\'agissait en septembre 2025 d\'un modèle de 3 milliards de paramètres en 2 bits. L\'application n\'offre ni choix de modèle ni téléchargement séparé.',
          },
          {
            q: 'AI on Device existe-t-elle sur Android ou iPad ?',
            a: 'Il n\'y a pas de version Android. La fiche ne cite qu\'iPhone et Mac, sans version iPad.',
          },
          {
            q: 'Qui développe AI on Device ?',
            a: '[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), développeur indépendant. Les conditions désignent le droit espagnol.',
          },
          {
            q: 'AI on Device fonctionne-t-elle entièrement hors ligne ?',
            a: 'Selon le développeur, elle fonctionne à 100 % hors ligne et aucune donnée ne quitte l\'appareil. PromptQuorum n\'a pas testé son trafic réseau.',
          },
          {
            q: 'Que vaut la note d\'AI on Device sur l\'App Store ?',
            a: 'Il n\'y en a pas encore : la fiche indique trop peu d\'avis pour une moyenne. Considérez l\'application comme non éprouvée et revérifiez avant d\'acheter.',
          },
          {
            q: 'À quelle fréquence AI on Device est-elle mise à jour ?',
            a: 'Rarement : sortie le 2 octobre 2025, version 1.00.01 le 13 octobre 2025 avec la note « Improved prompts to get better results ». Aucune mise à jour depuis : elle est peut-être abandonnée.',
          },
          {
            q: 'AI on Device face à Private LLM ?',
            a: 'Les deux coûtent 4,99 $ en une fois aux États-Unis. [Private LLM](/fr/power-local-llm/private-llm-review) propose plus de 140 modèles, n\'exige pas Apple Intelligence et a été mise à jour plus récemment. AI on Device ajoute des modèles de prompts au modèle d\'Apple et n\'a pas évolué depuis le 13 octobre 2025.',
          },
          {
            q: 'Apple Intelligence sur Mac fonctionne-t-elle hors ligne ?',
            a: 'En partie. [Selon Apple](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac), ses modèles s\'exécutent entièrement sur l\'appareil dans de nombreux cas ; les demandes plus complexes peuvent passer par Private Cloud Compute, qui exige une connexion. La page ne liste pas les fonctions hors ligne. Pour vérifier, coupez le Wi-Fi et essayez.',
          },
          {
            q: 'Puis-je l\'utiliser si Apple Intelligence n\'est pas disponible dans mon pays ?',
            a: 'Pas sur tous les appareils. [Apple indique](https://support.apple.com/en-us/121115) qu\'Apple Intelligence ne fonctionne pas actuellement sur les appareils achetés en Chine continentale ; l\'application en dépend, même si elle figure sur l\'App Store chinois.',
          },
          {
            q: 'AI on Device est-elle la même application qu\'On-Device AI ?',
            a: 'Non. [On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890) est une autre application, du développeur Zijie Deng, avec des modèles téléchargeables et cloud. PromptQuorum ne l\'a pas testée.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content:
          'AI on Device repose sur une idée simple et peu chère : des modèles de prompts pour le modèle qu\'Apple place déjà sur votre iPhone ou Mac, pour 4,99 $ (5,99 € en France) en une fois. Les limites sont nettes : Apple Intelligence obligatoire, aucun choix de modèle, pas de note moyenne et aucune mise à jour depuis le 13 octobre 2025, donc peut-être abandonnée. Ne l\'achetez que si vous avez le matériel, voulez ces modèles et acceptez ce risque. Sinon, commencez par [Private LLM](/fr/power-local-llm/private-llm-review), [PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) ou [Noema](/fr/power-local-llm/noema-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AI on Device sur l\'App Store](https://apps.apple.com/fr/app/ai-on-device/id6753206463) – prix, exigences, description, confidentialité, historique des versions.',
          '[Apple : appareils compatibles Apple Intelligence](https://support.apple.com/en-us/121115)',
          '[Apple : Apple Intelligence et confidentialité sur Mac](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple Machine Learning Research : modèles 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple Machine Learning Research : troisième génération](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Confidentialité et conditions du développeur](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Tarifs d\'Enclave AI](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test de Private LLM](/fr/power-local-llm/private-llm-review) — une alternative payante et sélectionnée, sans exigence Apple Intelligence et avec un historique de publication plus long.',
          '[Test de PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — une alternative gratuite, open source et largement compatible.',
          '[Test de Noema](/fr/power-local-llm/noema-review) — une alternative gratuite à cinq formats avec une bibliothèque de modèles interchangeables.',
          '[Test d\'Enclave AI](/fr/power-local-llm/enclave-ai-review) — une autre application d\'IA embarquée pour comparaison.',
          '[Le répertoire complet des logiciels LLM locaux](/fr/directory) — un répertoire plus large d\'outils LLM locaux sur toutes les plateformes.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-es.webp',
    title: 'AI on Device: reseña de una app de 4,99 $ solo para Apple Intelligence',
    seoTitle: 'AI on Device: reseña de IA offline con Apple Intelligence',
    intro:
      'AI on Device es una app de compra única para iPhone y Mac por 4,99 $ (5,99 € en la App Store española), del desarrollador independiente Eduardo Dominguez Menendez, publicada en la [App Store](https://apps.apple.com/es/app/ai-on-device/id6753206463) con el ID 6753206463. No trae modelo propio: esta app de 556 KB usa el modelo que Apple Intelligence ya ofrece en iOS y macOS, que el desarrollador describe como de 3.000 millones de parámetros y precisión de 2 bits. Por eso exige un dispositivo compatible con Apple Intelligence con iOS 26.0 o macOS 26.0 o posterior. Salió el 2 de octubre de 2025 y su única actualización, la versión 1.00.01, es del 13 de octubre de 2025. La App Store sigue mostrando muy pocas valoraciones para calcular una media. Esta reseña considera ambos hechos salvedades importantes.',
    metaDescription:
      'AI on Device, reseña: app de $4.99 (pago único) para iPhone/Mac con un modelo 3B en 2 bits sin conexión. Requiere un dispositivo compatible con Apple Intelligence (iOS/macOS 26+). Mirada honesta al número de valoraciones y al historial de actualizaciones.',
    twitterDescription:
      'AI on Device, reseña: una app de $4.99 (pago único) para iPhone/Mac que ejecuta un modelo 3B cuantizado a 2 bits completamente sin conexión — pero solo en hardware compatible con Apple Intelligence, y con muy pocas valoraciones para mostrar un promedio.',
    audience:
      'Propietarios de iPhone y Mac compatibles con Apple Intelligence que evalúan una app de pago de IA offline de un desarrollador independiente frente a alternativas más establecidas o gratuitas como Private LLM, PocketPal AI y Noema — cubre el requisito de hardware, el precio, el modelo fijo y la reserva por el bajo número de valoraciones.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone (compatible con Apple Intelligence)', 'Mac (compatible con Apple Intelligence, macOS 26+)'],
    leadAnswerBlock:
      '**Advertencia: AI on Device no se actualiza desde el 13 de octubre de 2025 (versión 1.00.01) y quizá ya no tenga mantenimiento; comprueba que funciona en tu dispositivo antes de depender de ella.** Es una app de compra única (4,99 $, 5,99 € en España) para iPhone y Mac del desarrollador independiente Eduardo Dominguez Menendez, que añade plantillas de prompts al modelo local de Apple. Exige un dispositivo compatible con Apple Intelligence con iOS 26.0 o macOS 26.0 o posterior, y la [App Store](https://apps.apple.com/es/app/ai-on-device/id6753206463) muestra muy pocas valoraciones para una media. Compárala con [Private LLM](/es/power-local-llm/private-llm-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Noema](/es/power-local-llm/noema-review).',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Respuesta rápida', anchor: 'quick-answer' },
      { label: 'Qué es AI on Device', anchor: 'what-is-ai-on-device' },
      { label: 'Cómo empezar', anchor: 'how-to-get-started' },
      { label: 'El requisito de Apple Intelligence', anchor: 'apple-intelligence-requirement' },
      { label: 'El modelo: el modelo local de Apple', anchor: 'the-model' },
      { label: 'Precio', anchor: 'pricing' },
      { label: 'Privacidad', anchor: 'privacy' },
      { label: 'Ventajas vs. limitaciones', anchor: 'tradeoffs' },
      { label: 'AI on Device frente a alternativas', anchor: 'vs-alternatives' },
      { label: 'Quién debería usar AI on Device', anchor: 'who-should-use' },
      { label: 'Quién no debería usar AI on Device', anchor: 'who-should-not-use' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Veredicto', anchor: 'verdict' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Device es una app de compra única (4,99 $) para iPhone/Mac de Eduardo Dominguez Menendez que añade plantillas de prompts al modelo local integrado de Apple; necesita Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y no se actualiza desde el 13 de octubre de 2025.',
          },
          {
            type: 'plain-terms',
            text: 'Rellenas una plantilla y la IA que Apple ya incluye en tu iPhone o Mac escribe el resultado, sin internet. Cuesta 4,99 $ (5,99 € en España) una sola vez. Un dispositivo sin Apple Intelligence no puede ejecutarla, y la app no se actualiza desde hace más de un año.',
          },
        ],
        items: [
          'Precio: [compra única de 4,99 $](https://apps.apple.com/es/app/ai-on-device/id6753206463) en EE. UU., 5,99 € en España; sin suscripción ni compras integradas listadas.',
          'Hardware: solo dispositivos compatibles con Apple Intelligence, con iOS 26.0 o macOS 26.0 o posterior.',
          'Plataformas: la ficha cita iPhone y Mac; no hay versión para Android, Windows ni Linux.',
          'Modelo: ninguno incluido; usa el modelo local de Apple (según el desarrollador: 3.000 millones, 2 bits).',
          'Privacidad: según el desarrollador, ningún dato sale del dispositivo y la app no tiene analíticas.',
          'Desarrollador: [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), independiente.',
          'Última actualización de la app: 13 de octubre de 2025 (versión 1.00.01).',
          'Valoración: muy pocas valoraciones en la App Store para una media.',
        ],
        callouts: [
          { type: 'warning', text: 'Sin actualizaciones desde el 13 de octubre de 2025, hace más de seis meses. Puede que el proyecto ya no tenga mantenimiento: comprueba que la app funciona en tu versión de iOS o macOS antes de depender de ella.' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'Qué es AI on Device',
        content: [
          '**AI on Device es una app nativa de Apple que envía plantillas de prompts al modelo de lenguaje integrado en iOS y macOS, sin servidor propio.** Está en la [App Store](https://apps.apple.com/es/app/ai-on-device/id6753206463) con el ID 6753206463 y la publica [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), desarrollador independiente.',
          'La descripción dice que los modelos ya existen en tu iOS, por lo que no aumentan el tamaño de la app, y que en septiembre de 2025 usaba un modelo de 3.000 millones de parámetros cuantizado a 2 bits. Coincide con [lo que Apple publicó sobre su modelo local de 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates). La interfaz está solo en inglés.',
          'Apple presentó en junio de 2026 una [tercera generación de sus modelos](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models), así que el modelo que usa la app puede variar según la versión del sistema y el dispositivo. PromptQuorum no ha probado qué modelo llama en iOS 27 o macOS 27 ni la calidad de sus respuestas.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Cómo empezar',
        content: [
          '**Antes de pagar, confirma que tu dispositivo admite Apple Intelligence: sin él la app no funciona.**',
        ],
        numberedItems: [
          {
            title: 'Confirma primero la compatibilidad con Apple Intelligence',
            whyItMatters: 'La [lista de Apple](https://support.apple.com/en-us/121115) incluye iPhone 15 Pro y Pro Max, los iPhone 16 o posteriores y los Mac con M1 o posterior o el MacBook Neo. Apple indica además que Apple Intelligence no funciona actualmente en dispositivos comprados en China continental.',
          },
          {
            title: 'Actualiza a iOS 26.0 / macOS 26.0 o posterior',
            whyItMatters: 'El mínimo es iOS 26.0 en iPhone o macOS 26.0 en Mac, según la ficha. Apple Intelligence también necesita espacio libre para sus modelos.',
          },
          {
            title: 'Compra y descarga la app',
            whyItMatters: 'Consigue [AI on Device en la App Store](https://apps.apple.com/es/app/ai-on-device/id6753206463) por un pago único de 4,99 $ (5,99 € en España). No figura ninguna prueba gratuita, así que importa la comprobación del paso 1.',
          },
          {
            title: 'Usa las plantillas de prompts integradas',
            whyItMatters: 'Elige una plantilla y rellena los campos en lugar de escribir un prompt completo en un chat en blanco.',
          },
          {
            title: 'Trabaja sin conexión',
            whyItMatters: 'Según el desarrollador, la app no necesita internet. No hay biblioteca de modelos: el modelo viene con el sistema operativo.',
          },
        ],
        note: 'Apple actualiza su lista de dispositivos; comprueba tu modelo exacto antes de comprar.',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'El requisito de Apple Intelligence',
        content: [
          '**AI on Device solo funciona en dispositivos compatibles con Apple Intelligence, con iOS 26.0 o macOS 26.0 o posterior.** La ficha lo marca en mayúsculas como requisito obligatorio, porque la app depende del modelo de Apple.',
          'Eso excluye todos los iPhone anteriores al iPhone 15 Pro, además de los iPhone 15 que no son Pro. Apps como [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) ejecutan en cambio un archivo de modelo que descargas, en iPhone o Android.',
          'Comprueba tu dispositivo en la [lista de compatibilidad de Apple](https://support.apple.com/en-us/121115) antes de pagar.',
        ],
      },
      theModel: {
        id: 'the-model',
        title: 'El modelo: el modelo local de Apple',
        itemHeadings: true,
        content: [
          '**AI on Device no incluye modelo propio: usa el de Apple y no puedes cambiarlo por otro.** La mayoría de las otras apps comparadas aquí permiten descargar varios modelos y alternar entre ellos.',
        ],
        columns: ['Atributo', 'Lo que indica la ficha de la App Store', 'Por qué importa'],
        rows: [
          {
            'Atributo': 'Número de parámetros',
            'Lo que indica la ficha de la App Store': '3.000 millones (desarrollador, septiembre de 2025)',
            'Por qué importa': 'Pequeño frente a muchos LLM de escritorio; pensado para teléfonos y portátiles.',
          },
          {
            'Atributo': 'Cuantización',
            'Lo que indica la ficha de la App Store': 'Cuantizado por completo a 2 bits',
            'Por qué importa': 'Apple afirma que entrenó su modelo de 2025 para mantener la calidad a 2 bits; PromptQuorum no lo ha probado.',
          },
          {
            'Atributo': 'Elección de modelo',
            'Lo que indica la ficha de la App Store': 'El modelo ya existe en tu iOS',
            'Por qué importa': 'Sin elección de modelo. Para varios: [Private LLM](/es/power-local-llm/private-llm-review) o [Noema](/es/power-local-llm/noema-review).',
          },
        ],
        note: 'Son especificaciones declaradas por el desarrollador y por Apple, no una prueba independiente. PromptQuorum no ha probado la calidad de las respuestas de esta app.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precio',
        content: [
          '**AI on Device cuesta 5,99 € una sola vez en la App Store española (4,99 $ en EE. UU.), sin suscripción ni tarifas por uso.** Otras tiendas a 13 de diciembre de 2026: 5,99 € (Alemania, Francia), 29,90 R$ (Brasil), 800 ¥ (Japón), 38 CNY (China), 7.700 ₩ (Corea del Sur) y 19,99 SAR (Arabia Saudí).',
          'La ficha indica que no hay tarifas por uso ni cuotas. El modelo de Apple forma parte del sistema sin coste adicional.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidad',
        content: [
          '**Según el desarrollador, ningún dato sale de tu dispositivo y la app no recopila ninguno.**',
        ],
        items: [
          '**Etiqueta de privacidad: no se recopilan datos.** Es una declaración del desarrollador que Apple dice no haber verificado.',
          '**Política de privacidad.** Según la [política del desarrollador](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service), todo se ejecuta en el dispositivo y no hay analíticas.',
          '**Sin auditoría independiente.** PromptQuorum no ha probado el tráfico de red de la app.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Ventajas vs. limitaciones',
        columns: ['Ventaja', 'Qué significa en uso real', 'Limitación / reserva'],
        rows: [
          {
            'Ventaja': 'Pago único de $4.99',
            'Qué significa en uso real': 'Sin suscripción que gestionar, sin contadores, sin cuotas.',
            'Limitación / reserva': 'Hace falta un dispositivo compatible; compruébalo antes de pagar.',
          },
          {
            'Ventaja': 'Inferencia completamente sin conexión',
            'Qué significa en uso real': 'El modelo de Apple se ejecuta en el dispositivo sin internet.',
            'Limitación / reserva': 'Se basa en lo que declara el desarrollador, sin auditoría independiente.',
          },
          {
            'Ventaja': 'Sin descarga adicional de modelos',
            'Qué significa en uso real': 'La app de 556 KB aprovecha el modelo que ya contiene el sistema.',
            'Limitación / reserva': 'El modelo puede cambiar con las actualizaciones del sistema sin que lo controles.',
          },
          {
            'Ventaja': 'Creación de prompts simple, basada en plantillas',
            'Qué significa en uso real': 'Las plantillas ayudan si no quieres escribir prompts desde cero.',
            'Limitación / reserva': 'Sin biblioteca de modelos, a diferencia de [Private LLM](/es/power-local-llm/private-llm-review) o [Noema](/es/power-local-llm/noema-review).',
          },
          {
            'Ventaja': 'N/D',
            'Qué significa en uso real': 'N/D',
            'Limitación / reserva': 'El requisito de Apple Intelligence descarta muchos iPhone antiguos.',
          },
          {
            'Ventaja': 'N/D',
            'Qué significa en uso real': 'N/D',
            'Limitación / reserva': 'Sin actualizaciones desde el 13 de octubre de 2025 y muy pocas valoraciones.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device frente a alternativas',
        columns: ['App', 'Plataformas', 'Precio', 'Flexibilidad de modelos', 'Diferencia clave'],
        rows: [
          {
            'App': 'AI on Device',
            'Plataformas': 'iPhone/Mac con Apple Intelligence',
            'Precio': '4,99 $ pago único',
            'Flexibilidad de modelos': 'Solo el modelo local de Apple',
            'Diferencia clave': 'Plantillas; sin actualizaciones desde el 13 de octubre de 2025',
          },
          {
            'App': '[Private LLM](/es/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac (solo Apple)',
            'Precio': '$4.99 pago único',
            'Flexibilidad de modelos': 'Más de 140 modelos seleccionados; cuantización OmniQuant/GPTQ',
            'Diferencia clave': 'No exige Apple Intelligence; versiones públicas desde junio de 2023',
          },
          {
            'App': '[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone, iPad, Android',
            'Precio': 'Gratis, código abierto',
            'Flexibilidad de modelos': 'Cualquier archivo GGUF que el usuario obtenga de Hugging Face u otro sitio',
            'Diferencia clave': 'Gratis y de código abierto; descargas los modelos',
          },
          {
            'App': '[Noema](/es/power-local-llm/noema-review)',
            'Plataformas': 'iPhone/iPad/Mac/Vision Pro (solo Apple)',
            'Precio': 'Gratis',
            'Flexibilidad de modelos': 'Cinco formatos: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Diferencia clave': 'Gratis con una biblioteca de modelos intercambiables, frente a un único modelo fijo de pago',
          },
          {
            'App': '[Enclave AI](/es/power-local-llm/enclave-ai-review)',
            'Plataformas': 'iPhone, iPad, Mac, Apple Vision; requiere versión 27',
            'Precio': 'Gratis; Pro 9,99 $/mes',
            'Flexibilidad de modelos': 'Modelos locales; Pro añade la nube',
            'Diferencia clave': 'Las consultas en la nube de Pro salen del dispositivo',
          },
        ],
        note: 'Precios y funciones de otras apps comprobados el 13 de diciembre de 2026 en sus fichas o webs; cambian, así que confírmalos antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quién debería usar AI on Device',
        items: [
          '**Quienes tienen un iPhone o Mac compatible con Apple Intelligence.** Sin él, la app no funciona.',
          '**Quienes aceptan pagar 4,99 $ por una app quizá abandonada** y sin valoración media.',
          '**Quienes quieren plantillas para el modelo integrado de Apple** sin elegir ni descargar modelos.',
          '**Quienes prefieren un pago único** a una suscripción.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién no debería usar AI on Device',
        items: [
          '**Dispositivos sin Apple Intelligence.** La app no funcionará; compruébalo antes de pagar.',
          '**Quienes quieren elegir modelos.** [Private LLM](/es/power-local-llm/private-llm-review) ofrece más de 140 y [Noema](/es/power-local-llm/noema-review) carga varios formatos.',
          '**Quienes necesitan una app mantenida y con trayectoria.** Mira [Private LLM](/es/power-local-llm/private-llm-review) o [PocketPal AI](/es/power-local-llm/pocketpal-ai-review).',
          '**Quienes buscan una opción gratis.** [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) y [Noema](/es/power-local-llm/noema-review) son gratuitas.',
          '**Usuarios de Android, Windows o Linux.** La ficha solo cubre iPhone y Mac.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuánto cuesta AI on Device?',
            a: 'AI on Device es una [compra única](https://apps.apple.com/es/app/ai-on-device/id6753206463): 5,99 € en la App Store española y 4,99 $ en la de EE. UU., comprobado para esta reseña el 13 de diciembre de 2026, sin suscripción ni cuotas.',
          },
          {
            q: '¿Funciona AI on Device en mi iPhone?',
            a: 'Solo si admite Apple Intelligence y tiene iOS 26.0 o posterior: según [Apple](https://support.apple.com/en-us/121115), son los iPhone 15 Pro, 15 Pro Max o un iPhone 16 o posterior.',
          },
          {
            q: '¿Qué modelo usa AI on Device?',
            a: 'El que Apple Intelligence ofrece en tu dispositivo. Según el desarrollador, en septiembre de 2025 era de 3.000 millones de parámetros a 2 bits. La app no tiene selector de modelos ni descarga aparte.',
          },
          {
            q: '¿Está AI on Device en Android o iPad?',
            a: 'No hay versión para Android. La ficha solo nombra iPhone y Mac, sin versión para iPad.',
          },
          {
            q: '¿Quién desarrolla AI on Device?',
            a: '[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), desarrollador independiente. Los términos se rigen por la ley española.',
          },
          {
            q: '¿Funciona AI on Device completamente sin conexión?',
            a: 'Según el desarrollador, funciona al 100 % sin conexión y ningún dato sale del dispositivo. PromptQuorum no ha probado su tráfico de red.',
          },
          {
            q: '¿Qué fiabilidad tiene la valoración de AI on Device?',
            a: 'Todavía no hay ninguna: la ficha muestra muy pocas valoraciones para una media. Trátala como no probada y revisa la ficha antes de comprar.',
          },
          {
            q: '¿Con qué frecuencia se actualiza AI on Device?',
            a: 'Poco: salió el 2 de octubre de 2025 y la versión 1.00.01 llegó el 13 de octubre de 2025 con la nota «Improved prompts to get better results». No ha habido más actualizaciones, así que quizá esté abandonada.',
          },
          {
            q: '¿Cómo se compara AI on Device con Private LLM?',
            a: 'Ambas cuestan 4,99 $ en un pago en EE. UU. [Private LLM](/es/power-local-llm/private-llm-review) ofrece más de 140 modelos, no exige Apple Intelligence y se ha actualizado más recientemente. AI on Device añade plantillas al modelo de Apple y no cambia desde el 13 de octubre de 2025.',
          },
          {
            q: '¿Funciona Apple Intelligence en un Mac sin conexión?',
            a: 'En parte. [Según Apple](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac), sus modelos se ejecutan por completo en el dispositivo en muchos casos; las peticiones más complejas pueden ir a Private Cloud Compute, que necesita conexión. La página no enumera qué funciona sin conexión. Para probarlo, apaga el Wi-Fi.',
          },
          {
            q: '¿Puedo usarla si Apple Intelligence no está disponible en mi país?',
            a: 'No en todos los dispositivos. [Apple indica](https://support.apple.com/en-us/121115) que Apple Intelligence no funciona actualmente en dispositivos comprados en China continental; la app depende de él aunque figure en la App Store china.',
          },
          {
            q: '¿Es AI on Device la misma app que On-Device AI?',
            a: 'No. [On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890) es otra app, del desarrollador Zijie Deng, con modelos descargables y en la nube. PromptQuorum no la ha probado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content:
          'AI on Device es una idea barata y sencilla: plantillas de prompts para el modelo que Apple ya pone en tu iPhone o Mac, por un pago de 4,99 $ (5,99 € en España). Los límites son claros: necesita Apple Intelligence, no deja elegir modelo, no muestra valoración media y no se actualiza desde el 13 de octubre de 2025, así que quizá esté abandonada. Cómprala solo si tienes hardware compatible, quieres esas plantillas y aceptas el riesgo. Si no, empieza por [Private LLM](/es/power-local-llm/private-llm-review), [PocketPal AI](/es/power-local-llm/pocketpal-ai-review) o [Noema](/es/power-local-llm/noema-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[AI on Device en la App Store](https://apps.apple.com/es/app/ai-on-device/id6753206463): precio, requisitos, descripción, privacidad e historial de versiones.',
          '[Apple: dispositivos compatibles con Apple Intelligence](https://support.apple.com/en-us/121115)',
          '[Apple: Apple Intelligence y privacidad en el Mac](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple Machine Learning Research: modelos 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple Machine Learning Research: tercera generación](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Privacidad y términos del desarrollador](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Precios de Enclave AI](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Private LLM](/es/power-local-llm/private-llm-review) — una alternativa de pago con biblioteca seleccionada, sin requisito de Apple Intelligence y con un historial de versiones más largo.',
          '[Reseña de PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — una alternativa gratuita, de código abierto y ampliamente compatible.',
          '[Reseña de Noema](/es/power-local-llm/noema-review) — una alternativa gratuita de cinco formatos con biblioteca de modelos intercambiables.',
          '[Reseña de Enclave AI](/es/power-local-llm/enclave-ai-review) — otra app de IA en el dispositivo para comparar.',
          '[El directorio completo de software LLM local](/es/directory) — un directorio más amplio de herramientas LLM locales en todas las plataformas.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-pt.webp',
    title: 'AI on Device: análise de um app de $4,99 só para Apple Intelligence',
    seoTitle: 'AI on Device: análise da IA offline com Apple Intelligence',
    intro:
      'O AI on Device é um app de compra única para iPhone e Mac por US$ 4,99 (R$ 29,90 na App Store do Brasil), do desenvolvedor independente Eduardo Dominguez Menendez, publicado na [App Store](https://apps.apple.com/br/app/ai-on-device/id6753206463) com o ID 6753206463. Ele não traz modelo próprio: o app de 556 KB usa o modelo que o Apple Intelligence já oferece no iOS e no macOS, descrito pelo desenvolvedor como de 3 bilhões de parâmetros em precisão de 2 bits. Por isso, exige um dispositivo compatível com Apple Intelligence com iOS 26.0 ou macOS 26.0 ou posterior. Foi lançado em 2 de outubro de 2025 e sua única atualização, a versão 1.00.01, é de 13 de outubro de 2025. A App Store ainda mostra avaliações insuficientes para uma média de estrelas. Esta análise trata os dois fatos como ressalvas importantes.',
    metaDescription:
      'AI on Device, análise: app de $4,99 (compra única) para iPhone/Mac com um modelo 3B em 2 bits offline. Requer um dispositivo compatível com Apple Intelligence (iOS/macOS 26+). Olhar honesto sobre o número de avaliações e o histórico de atualizações.',
    twitterDescription:
      'AI on Device, análise: um app de $4,99 (compra única) para iPhone/Mac que executa um modelo 3B quantizado em 2 bits totalmente offline — mas só em hardware compatível com Apple Intelligence, com avaliações insuficientes para uma média.',
    audience:
      'Proprietários de iPhone e Mac compatíveis com Apple Intelligence avaliando um app pago de IA offline de um desenvolvedor independente frente a alternativas mais estabelecidas ou gratuitas como Private LLM, PocketPal AI e Noema — cobre a exigência de hardware, o preço, o modelo fixo e a ressalva do baixo número de avaliações.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone (compatível com Apple Intelligence)', 'Mac (compatível com Apple Intelligence, macOS 26+)'],
    leadAnswerBlock:
      '**Atenção: o AI on Device não recebe atualização desde 13 de outubro de 2025 (versão 1.00.01) e pode estar sem manutenção – confira se funciona no seu aparelho antes de depender dele.** É um app de compra única (US$ 4,99, R$ 29,90 no Brasil) para iPhone e Mac do desenvolvedor independente Eduardo Dominguez Menendez, que adiciona modelos de prompt ao modelo local da Apple. Exige um dispositivo compatível com Apple Intelligence com iOS 26.0 ou macOS 26.0 ou posterior, e a [App Store](https://apps.apple.com/br/app/ai-on-device/id6753206463) mostra avaliações insuficientes para uma média. Compare com [Private LLM](/pt/power-local-llm/private-llm-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Noema](/pt/power-local-llm/noema-review).',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'Resposta rápida', anchor: 'quick-answer' },
      { label: 'O que é o AI on Device', anchor: 'what-is-ai-on-device' },
      { label: 'Como começar', anchor: 'how-to-get-started' },
      { label: 'A exigência do Apple Intelligence', anchor: 'apple-intelligence-requirement' },
      { label: 'O modelo: o modelo local da Apple', anchor: 'the-model' },
      { label: 'Preço', anchor: 'pricing' },
      { label: 'Privacidade', anchor: 'privacy' },
      { label: 'Prós e contras', anchor: 'tradeoffs' },
      { label: 'AI on Device vs. alternativas', anchor: 'vs-alternatives' },
      { label: 'Quem deveria usar o AI on Device', anchor: 'who-should-use' },
      { label: 'Quem não deveria usar o AI on Device', anchor: 'who-should-not-use' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Veredito', anchor: 'verdict' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Leituras relacionadas', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O AI on Device é um app de compra única (US$ 4,99) para iPhone/Mac de Eduardo Dominguez Menendez que adiciona modelos de prompt ao modelo local embutido da Apple; precisa de Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e não é atualizado desde 13 de outubro de 2025.',
          },
          {
            type: 'plain-terms',
            text: 'Você preenche um modelo, e a IA que a Apple já entrega no seu iPhone ou Mac escreve o resultado, sem internet. Custa US$ 4,99 (R$ 29,90 no Brasil), uma vez só. Um aparelho sem Apple Intelligence não roda o app, e ele está há mais de um ano sem atualização.',
          },
        ],
        items: [
          'Preço: [compra única de US$ 4,99](https://apps.apple.com/br/app/ai-on-device/id6753206463) nos EUA, R$ 29,90 no Brasil; sem assinatura nem compras no app listadas.',
          'Hardware: apenas aparelhos compatíveis com Apple Intelligence, com iOS 26.0 ou macOS 26.0 ou posterior.',
          'Plataformas: a ficha cita iPhone e Mac; não há versão para Android, Windows ou Linux.',
          'Modelo: nenhum incluído; usa o modelo local da Apple (segundo o desenvolvedor: 3 bilhões, 2 bits).',
          'Privacidade: segundo o desenvolvedor, nenhum dado sai do aparelho e o app não tem análises.',
          'Desenvolvedor: [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), independente.',
          'Última atualização do app: 13 de outubro de 2025 (versão 1.00.01).',
          'Avaliação: avaliações insuficientes na App Store para uma média.',
        ],
        callouts: [
          { type: 'warning', text: 'Sem atualização desde 13 de outubro de 2025, há mais de seis meses. O projeto pode estar sem manutenção: confirme que o app funciona na sua versão do iOS ou macOS antes de depender dele.' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'O que é o AI on Device',
        content: [
          '**O AI on Device é um app nativo da Apple que envia modelos de prompt ao modelo de linguagem embutido no iOS e no macOS, sem servidor próprio.** Está na [App Store](https://apps.apple.com/br/app/ai-on-device/id6753206463) com o ID 6753206463 e é publicado por [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), desenvolvedor independente.',
          'A descrição diz que os modelos já existem no seu iOS, por isso não aumentam o tamanho do app, e que em setembro de 2025 ele usava um modelo de 3 bilhões de parâmetros quantizado em 2 bits. Isso bate com [o que a Apple publicou sobre seu modelo local de 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates). A interface é só em inglês.',
          'A Apple apresentou em junho de 2026 uma [terceira geração dos seus modelos](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models), então o modelo usado pelo app pode variar conforme a versão do sistema e o aparelho. A PromptQuorum não testou qual modelo ele chama no iOS 27 ou macOS 27, nem a qualidade das respostas.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'Como começar',
        content: [
          '**Antes de pagar, confirme que seu aparelho é compatível com o Apple Intelligence: sem ele o app não funciona.**',
        ],
        numberedItems: [
          {
            title: 'Confirme primeiro a compatibilidade com o Apple Intelligence',
            whyItMatters: 'A [lista da Apple](https://support.apple.com/en-us/121115) inclui iPhone 15 Pro e Pro Max, iPhone 16 ou posterior e Macs com M1 ou posterior ou o MacBook Neo. A Apple informa ainda que o Apple Intelligence não funciona atualmente em aparelhos comprados na China continental.',
          },
          {
            title: 'Atualize para iOS 26.0 / macOS 26.0 ou posterior',
            whyItMatters: 'O mínimo é iOS 26.0 no iPhone ou macOS 26.0 no Mac, segundo a ficha. O Apple Intelligence também precisa de espaço livre para os modelos.',
          },
          {
            title: 'Compre e baixe o app',
            whyItMatters: 'Baixe o [AI on Device na App Store](https://apps.apple.com/br/app/ai-on-device/id6753206463) por um pagamento único de US$ 4,99 (R$ 29,90 no Brasil). Não há teste grátis listado, então a verificação do passo 1 importa.',
          },
          {
            title: 'Use os templates de prompts integrados',
            whyItMatters: 'Escolha um modelo de prompt e preencha os campos em vez de escrever tudo em um chat em branco.',
          },
          {
            title: 'Trabalhe offline',
            whyItMatters: 'Segundo o desenvolvedor, o app não precisa de internet. Não há biblioteca de modelos: o modelo vem com o sistema operacional.',
          },
        ],
        note: 'A Apple atualiza a lista de aparelhos; confira o seu modelo exato antes de comprar.',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'A exigência do Apple Intelligence',
        content: [
          '**O AI on Device só funciona em aparelhos compatíveis com Apple Intelligence, com iOS 26.0 ou macOS 26.0 ou posterior.** A ficha marca isso em maiúsculas como exigência obrigatória, porque o app depende do modelo da Apple.',
          'Isso exclui todos os iPhones anteriores ao iPhone 15 Pro, além dos iPhone 15 que não são Pro. Apps como o [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) rodam um arquivo de modelo que você baixa, no iPhone ou no Android.',
          'Confira seu aparelho na [lista de compatibilidade da Apple](https://support.apple.com/en-us/121115) antes de pagar.',
        ],
      },
      theModel: {
        id: 'the-model',
        title: 'O modelo: o modelo local da Apple',
        itemHeadings: true,
        content: [
          '**O AI on Device não traz modelo próprio: usa o da Apple, e você não pode trocá-lo.** A maioria dos outros apps comparados aqui permite baixar vários modelos e alternar entre eles.',
        ],
        columns: ['Atributo', 'O que a ficha da App Store informa', 'Por que isso importa'],
        rows: [
          {
            'Atributo': 'Número de parâmetros',
            'O que a ficha da App Store informa': '3 bilhões (desenvolvedor, setembro de 2025)',
            'Por que isso importa': 'Pequeno perto de muitos LLMs de desktop; feito para celulares e notebooks.',
          },
          {
            'Atributo': 'Quantização',
            'O que a ficha da App Store informa': 'Totalmente quantizado em 2 bits',
            'Por que isso importa': 'A Apple diz ter treinado o modelo de 2025 para manter a qualidade em 2 bits; a PromptQuorum não testou.',
          },
          {
            'Atributo': 'Escolha de modelo',
            'O que a ficha da App Store informa': 'O modelo já existe no seu iOS',
            'Por que isso importa': 'Sem escolha de modelo. Para vários: [Private LLM](/pt/power-local-llm/private-llm-review) ou [Noema](/pt/power-local-llm/noema-review).',
          },
        ],
        note: 'São especificações declaradas pelo desenvolvedor e pela Apple, não um teste independente. A PromptQuorum não testou a qualidade das respostas deste app.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preço',
        content: [
          '**O AI on Device custa R$ 29,90 uma vez na App Store do Brasil (US$ 4,99 nos EUA), sem assinatura nem taxas de uso.** Outras lojas em 13 de dezembro de 2026: € 5,99 (Alemanha, França, Espanha), ¥ 800 (Japão), 38 CNY (China), ₩ 7.700 (Coreia do Sul) e SAR 19,99 (Arábia Saudita).',
          'A ficha diz que não há taxas por uso nem cotas. O modelo da Apple faz parte do sistema sem custo extra.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Privacidade',
        content: [
          '**Segundo o desenvolvedor, nenhum dado sai do seu aparelho e o app não coleta nenhum.**',
        ],
        items: [
          '**Rótulo de privacidade: nenhum dado coletado.** É uma declaração do desenvolvedor, que a Apple diz não ter verificado.',
          '**Política de privacidade.** Segundo a [política do desenvolvedor](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service), tudo roda no aparelho, sem análises.',
          '**Sem auditoria independente.** A PromptQuorum não testou o tráfego de rede do app.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'Prós e contras',
        columns: ['Benefício', 'O que significa no uso real', 'Limitação / ressalva'],
        rows: [
          {
            'Benefício': 'Pagamento único de $4,99',
            'O que significa no uso real': 'Sem assinatura para gerenciar, sem medição, sem cotas.',
            'Limitação / ressalva': 'É preciso um aparelho compatível; confira antes de pagar.',
          },
          {
            'Benefício': 'Inferência totalmente offline',
            'O que significa no uso real': 'O modelo da Apple roda no aparelho sem internet.',
            'Limitação / ressalva': 'Baseado no que o desenvolvedor declara, sem auditoria independente.',
          },
          {
            'Benefício': 'Nenhum download extra de modelo',
            'O que significa no uso real': 'O app de 556 KB aproveita o modelo que o sistema já tem.',
            'Limitação / ressalva': 'O modelo pode mudar com atualizações do sistema, sem seu controle.',
          },
          {
            'Benefício': 'Criação de prompts simples, baseada em templates',
            'O que significa no uso real': 'Os modelos de prompt ajudam se você não quer escrever tudo do zero.',
            'Limitação / ressalva': 'Sem biblioteca de modelos, ao contrário do [Private LLM](/pt/power-local-llm/private-llm-review) ou do [Noema](/pt/power-local-llm/noema-review).',
          },
          {
            'Benefício': 'N/D',
            'O que significa no uso real': 'N/D',
            'Limitação / ressalva': 'A exigência do Apple Intelligence exclui muitos iPhones antigos.',
          },
          {
            'Benefício': 'N/D',
            'O que significa no uso real': 'N/D',
            'Limitação / ressalva': 'Sem atualização desde 13 de outubro de 2025 e avaliações insuficientes.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device vs. alternativas',
        columns: ['App', 'Plataformas', 'Preço', 'Flexibilidade de modelos', 'Diferença principal'],
        rows: [
          {
            'App': 'AI on Device',
            'Plataformas': 'iPhone/Mac com Apple Intelligence',
            'Preço': 'US$ 4,99 uma vez',
            'Flexibilidade de modelos': 'Apenas o modelo local da Apple',
            'Diferença principal': 'Modelos de prompt; sem atualização desde 13 de outubro de 2025',
          },
          {
            'App': '[Private LLM](/pt/power-local-llm/private-llm-review)',
            'Plataformas': 'iPhone/iPad/Mac (somente Apple)',
            'Preço': '$4,99 compra única',
            'Flexibilidade de modelos': 'Mais de 140 modelos selecionados; quantização OmniQuant/GPTQ',
            'Diferença principal': 'Não exige Apple Intelligence; versões públicas desde junho de 2023',
          },
          {
            'App': '[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)',
            'Plataformas': 'iPhone, iPad, Android',
            'Preço': 'Gratuito, código aberto',
            'Flexibilidade de modelos': 'Qualquer arquivo GGUF que o usuário obtenha do Hugging Face ou de outro lugar',
            'Diferença principal': 'Grátis e de código aberto; você baixa os modelos',
          },
          {
            'App': '[Noema](/pt/power-local-llm/noema-review)',
            'Plataformas': 'iPhone/iPad/Mac/Vision Pro (somente Apple)',
            'Preço': 'Gratuito',
            'Flexibilidade de modelos': 'Cinco formatos: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            'Diferença principal': 'Gratuito com biblioteca de modelos intercambiáveis, versus um único modelo fixo pago',
          },
          {
            'App': '[Enclave AI](/pt/power-local-llm/enclave-ai-review)',
            'Plataformas': 'iPhone, iPad, Mac, Apple Vision; exige a versão 27',
            'Preço': 'Grátis; Pro US$ 9,99/mês',
            'Flexibilidade de modelos': 'Modelos locais; Pro inclui nuvem',
            'Diferença principal': 'Pedidos na nuvem do Pro saem do aparelho',
          },
        ],
        note: 'Preços e recursos de outros apps conferidos em 13 de dezembro de 2026 nas fichas ou sites; mudam, então confirme antes de decidir.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Quem deveria usar o AI on Device',
        items: [
          '**Quem tem iPhone ou Mac compatível com Apple Intelligence.** Sem isso, o app não funciona.',
          '**Quem aceita pagar US$ 4,99 por um app talvez abandonado** e sem média de avaliação.',
          '**Quem quer modelos de prompt para o modelo da Apple** sem escolher nem baixar modelos.',
          '**Quem prefere um pagamento único** a uma assinatura.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem não deveria usar o AI on Device',
        items: [
          '**Aparelhos sem Apple Intelligence.** O app não funciona neles; confira antes de pagar.',
          '**Quem quer escolher modelos.** O [Private LLM](/pt/power-local-llm/private-llm-review) oferece mais de 140 e o [Noema](/pt/power-local-llm/noema-review) carrega vários formatos.',
          '**Quem precisa de um app mantido e com histórico.** Veja [Private LLM](/pt/power-local-llm/private-llm-review) ou [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review).',
          '**Quem quer algo grátis.** [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) e [Noema](/pt/power-local-llm/noema-review) são gratuitos.',
          '**Usuários de Android, Windows ou Linux.** A ficha cobre apenas iPhone e Mac.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quanto custa o AI on Device?',
            a: 'O AI on Device é uma [compra única](https://apps.apple.com/br/app/ai-on-device/id6753206463): R$ 29,90 na App Store do Brasil e US$ 4,99 nos EUA, conferido para esta análise em 13 de dezembro de 2026, sem assinatura e sem cotas.',
          },
          {
            q: 'O AI on Device funciona no meu iPhone?',
            a: 'Só se ele tiver Apple Intelligence e iOS 26.0 ou posterior: segundo a [Apple](https://support.apple.com/en-us/121115), são os iPhone 15 Pro, 15 Pro Max ou um iPhone 16 ou mais recente.',
          },
          {
            q: 'Que modelo o AI on Device usa?',
            a: 'O que o Apple Intelligence fornece no seu aparelho. Segundo o desenvolvedor, em setembro de 2025 era um modelo de 3 bilhões de parâmetros em 2 bits. O app não tem seletor de modelo nem download separado.',
          },
          {
            q: 'Há AI on Device para Android ou iPad?',
            a: 'Não há versão para Android. A ficha cita apenas iPhone e Mac, sem versão para iPad.',
          },
          {
            q: 'Quem desenvolve o AI on Device?',
            a: '[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661), desenvolvedor independente. Os termos indicam a lei da Espanha.',
          },
          {
            q: 'O AI on Device funciona totalmente offline?',
            a: 'Segundo o desenvolvedor, funciona 100% offline e nenhum dado sai do aparelho. A PromptQuorum não testou o tráfego de rede.',
          },
          {
            q: 'A avaliação do AI on Device na App Store é confiável?',
            a: 'Ainda não há nota: a ficha mostra avaliações insuficientes para uma média. Trate o app como não comprovado e confira a ficha antes de comprar.',
          },
          {
            q: 'Com que frequência o AI on Device é atualizado?',
            a: 'Raramente: lançado em 2 de outubro de 2025, a versão 1.00.01 saiu em 13 de outubro de 2025 com a nota "Improved prompts to get better results". Não houve outra atualização, então pode estar abandonado.',
          },
          {
            q: 'Como o AI on Device se compara ao Private LLM?',
            a: 'Ambos custam US$ 4,99 uma vez nos EUA. O [Private LLM](/pt/power-local-llm/private-llm-review) oferece mais de 140 modelos, não exige Apple Intelligence e foi atualizado mais recentemente. O AI on Device adiciona modelos de prompt ao modelo da Apple e não muda desde 13 de outubro de 2025.',
          },
          {
            q: 'O Apple Intelligence no Mac funciona offline?',
            a: 'Em parte. [Segundo a Apple](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac), os modelos rodam totalmente no aparelho em muitos casos; pedidos mais complexos podem ir para o Private Cloud Compute, que precisa de conexão. A página não lista o que funciona offline. Para testar, desligue o Wi-Fi.',
          },
          {
            q: 'Posso usar se o Apple Intelligence não estiver disponível no meu país?',
            a: 'Não em todo aparelho. A [Apple informa](https://support.apple.com/en-us/121115) que o Apple Intelligence não funciona atualmente em aparelhos comprados na China continental; o app depende dele, embora apareça na App Store chinesa.',
          },
          {
            q: 'O AI on Device é o mesmo app que o On-Device AI?',
            a: 'Não. O [On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890) é outro app, do desenvolvedor Zijie Deng, com modelos para baixar e na nuvem. A PromptQuorum não o testou.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content:
          'O AI on Device é uma ideia barata e simples: modelos de prompt para o modelo que a Apple já coloca no seu iPhone ou Mac, por US$ 4,99 (R$ 29,90 no Brasil) uma vez. Os limites são claros: exige Apple Intelligence, não permite escolher modelo, não tem média de avaliação e não é atualizado desde 13 de outubro de 2025, então pode estar abandonado. Compre só se tiver hardware compatível, quiser esses modelos de prompt e aceitar o risco. Caso contrário, comece por [Private LLM](/pt/power-local-llm/private-llm-review), [PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) ou [Noema](/pt/power-local-llm/noema-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[AI on Device na App Store](https://apps.apple.com/br/app/ai-on-device/id6753206463) – preço, requisitos, descrição, privacidade e histórico de versões.',
          '[Apple: aparelhos compatíveis com Apple Intelligence](https://support.apple.com/en-us/121115)',
          '[Apple: Apple Intelligence e privacidade no Mac](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple Machine Learning Research: modelos de 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple Machine Learning Research: terceira geração](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[Privacidade e termos do desenvolvedor](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Preços do Enclave AI](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Private LLM](/pt/power-local-llm/private-llm-review) — uma alternativa paga com biblioteca selecionada, sem exigência de Apple Intelligence e com um histórico de versões mais longo.',
          '[Análise do PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — uma alternativa gratuita, de código aberto e amplamente compatível.',
          '[Análise do Noema](/pt/power-local-llm/noema-review) — uma alternativa gratuita de cinco formatos com biblioteca de modelos intercambiáveis.',
          '[Análise do Enclave AI](/pt/power-local-llm/enclave-ai-review) — outro app de IA no dispositivo para comparação.',
          '[O diretório completo de software LLM local](/pt/directory) — um diretório mais amplo de ferramentas LLM locais em todas as plataformas.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-ja.webp',
    title: 'AI on Deviceレビュー:Apple Intelligence専用の4.99ドルアプリ',
    seoTitle: 'AI on Deviceレビュー:Apple Intelligence対応オフラインAI',
    intro:
      'AI on Deviceは、個人開発者Eduardo Dominguez Menendez氏によるiPhone・Mac向けの買い切りアプリです。価格は米国で4.99ドル(日本のApp Storeでは800円)で、[App Store](https://apps.apple.com/jp/app/ai-on-device/id6753206463)にID 6753206463で掲載されています。独自の言語モデルは持たず、556KBのこのアプリはApple IntelligenceがiOSとmacOSにあらかじめ備えるモデルを利用します。開発者はこれを30億パラメータ、2ビット精度と説明しています。そのため、iOS 26.0またはmacOS 26.0以降のApple Intelligence対応デバイスが必要です。公開は2025年10月2日で、唯一の更新であるバージョン1.00.01は2025年10月13日付です。App Storeの評価はいまも件数が少なく、星の平均は表示されていません。本レビューではこの2点を重要な留保事項とします。',
    metaDescription:
      'AI on Deviceレビュー:iPhone/Mac向け4.99ドル(一括払い)アプリ、オフラインで動作する3B・2ビットモデルを搭載。Apple Intelligence対応デバイス(iOS/macOS 26+)が必須。評価件数と更新履歴を正直に検証。',
    twitterDescription:
      'AI on Deviceレビュー:iPhone/Mac向けの4.99ドル(一括払い)アプリで、2ビット量子化された3Bモデルを完全にオフラインで実行 — ただしApple Intelligence対応ハードウェアが必須で、星評価の平均を出すには評価件数が少なすぎます。',
    audience:
      'Apple Intelligence対応のiPhone・Macを所有し、Private LLM、PocketPal AI、Noemaなどのより確立された・無料の代替アプリと比較して、単独開発者による有料オフラインAIアプリを検討しているユーザー — ハードウェア要件、価格、固定モデル、低評価件数の留保事項を扱う。',
    readTime: '9分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone(Apple Intelligence対応)', 'Mac(Apple Intelligence対応、macOS 26+)'],
    leadAnswerBlock:
      '**警告:AI on Deviceは2025年10月13日(バージョン1.00.01)以降更新がなく、保守されていない可能性があります。頼る前にお使いの端末で動作することを確認してください。** 個人開発者Eduardo Dominguez Menendez氏によるiPhone・Mac向けの買い切りアプリ(米国4.99ドル、日本800円)で、Appleのオンデバイスモデルにプロンプトのテンプレートを追加します。iOS 26.0またはmacOS 26.0以降のApple Intelligence対応端末が必須で、[App Store](https://apps.apple.com/jp/app/ai-on-device/id6753206463)では評価件数が少なく星の平均がありません。[Private LLM](/ja/power-local-llm/private-llm-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Noema](/ja/power-local-llm/noema-review)とも比較してください。',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'AI on Deviceとは', anchor: 'what-is-ai-on-device' },
      { label: '始め方', anchor: 'how-to-get-started' },
      { label: 'Apple Intelligence要件', anchor: 'apple-intelligence-requirement' },
      { label: 'モデル:Appleのオンデバイスモデル', anchor: 'the-model' },
      { label: '価格', anchor: 'pricing' },
      { label: 'プライバシー', anchor: 'privacy' },
      { label: 'トレードオフ:利点と制限', anchor: 'tradeoffs' },
      { label: 'AI on Device vs. 代替アプリ', anchor: 'vs-alternatives' },
      { label: 'AI on Deviceを使うべき人', anchor: 'who-should-use' },
      { label: 'AI on Deviceを使うべきでない人', anchor: 'who-should-not-use' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '出典', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Deviceは、Apple内蔵のオンデバイスモデルにプロンプトテンプレートを追加するEduardo Dominguez Menendez氏の買い切りiPhone/Macアプリ(4.99ドル)です。Apple Intelligence(iOS 26.0/macOS 26.0以降)が必要で、2025年10月13日以降更新されていません。',
          },
          {
            type: 'plain-terms',
            text: 'テンプレートに入力すると、AppleがiPhoneやMacにあらかじめ搭載しているAIが、インターネットなしで文章を作ります。料金は4.99ドル(日本800円)の一度払いです。Apple Intelligence非対応の端末では動かず、アプリは1年以上更新されていません。',
          },
        ],
        items: [
          '価格:[米国4.99ドルの買い切り](https://apps.apple.com/jp/app/ai-on-device/id6753206463)、日本は800円。サブスクリプションやアプリ内課金の表示はありません。',
          '対応端末:iOS 26.0またはmacOS 26.0以降のApple Intelligence対応端末のみ。',
          'プラットフォーム:掲載ページはiPhoneとMacを記載。Android、Windows、Linux版はありません。',
          'モデル:同梱なし。Appleのオンデバイスモデルを使用(開発者説明:30億、2ビット)。',
          'プライバシー:開発者によると、データは端末外に出ず、アプリに解析機能はありません。',
          '開発者:[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)氏(個人開発者)。',
          'アプリの最終更新:2025年10月13日(バージョン1.00.01)。',
          '評価:App Storeの件数が少なく星の平均なし。',
        ],
        callouts: [
          { type: 'warning', text: '2025年10月13日から6か月以上更新がありません。保守が終了している可能性があります。頼る前に、お使いのiOSまたはmacOSで動作することを確認してください。' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'AI on Deviceとは',
        content: [
          '**AI on Deviceは、iOSとmacOSに内蔵された言語モデルにプロンプトテンプレートを送るAppleネイティブアプリで、独自のサーバーはありません。** [App Store](https://apps.apple.com/jp/app/ai-on-device/id6753206463)にID 6753206463で掲載され、個人開発者の[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)氏が公開しています。',
          '掲載説明には、モデルは既にiOSにあるためアプリのサイズが増えないこと、2025年9月の説明では30億パラメータの2ビット量子化モデルを使っていたことが書かれています。これは[Appleが公開した2025年のオンデバイスモデルの情報](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)と一致します。画面は英語のみです。',
          'Appleは2026年6月に[第3世代の基盤モデル](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)を発表したため、アプリが使うモデルはOSや端末により異なる可能性があります。PromptQuorumは、iOS 27やmacOS 27でどのモデルが呼ばれるか、出力品質もテストしていません。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '始め方',
        content: [
          '**支払う前に、端末がApple Intelligenceに対応することを確認してください。非対応では動作しません。**',
        ],
        numberedItems: [
          {
            title: 'まずApple Intelligence対応を確認する',
            whyItMatters: '[Appleの対応一覧](https://support.apple.com/en-us/121115)には、iPhone 15 ProとPro Max、iPhone 16以降、M1以降のMacとMacBook Neoがあります。Appleはまた、中国本土で購入した端末ではApple Intelligenceが現在利用できないとしています。',
          },
          {
            title: 'iOS 26.0/macOS 26.0以降にアップデートする',
            whyItMatters: '掲載ページによると最低要件はiPhoneがiOS 26.0、MacがmacOS 26.0です。Apple Intelligenceはモデル用の空き容量も必要です。',
          },
          {
            title: 'アプリを購入してダウンロードする',
            whyItMatters: '[App StoreのAI on Device](https://apps.apple.com/jp/app/ai-on-device/id6753206463)を米国4.99ドル(日本800円)の一度払いで入手します。無料トライアルの表示はないため、手順1の確認が重要です。',
          },
          {
            title: '組み込みのプロンプトテンプレートを使う',
            whyItMatters: '空のチャット欄にプロンプトを書く代わりに、テンプレートを選んで項目を入力します。',
          },
          {
            title: 'オフラインで使う',
            whyItMatters: '開発者によるとインターネット接続は不要です。モデルライブラリはなく、モデルはOSに付属します。',
          },
        ],
        note: 'Appleは対応端末一覧を更新します。購入前にお使いの機種を確認してください。',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'Apple Intelligence要件',
        content: [
          '**AI on DeviceはiOS 26.0またはmacOS 26.0以降のApple Intelligence対応端末でのみ動作します。** アプリはAppleのモデルに依存するため、掲載ページは大文字で必須要件と明記しています。',
          'これにより、iPhone 15 Proより前のすべてのiPhoneと、Pro以外のiPhone 15は対象外です。[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)のようなアプリは、ダウンロードしたモデルファイルをiPhoneやAndroidで動かします。',
          '支払い前に[Appleの対応一覧](https://support.apple.com/en-us/121115)で端末を確認してください。',
        ],
      },
      theModel: {
        id: 'the-model',
        title: 'モデル:Appleのオンデバイスモデル',
        itemHeadings: true,
        content: [
          '**AI on Deviceは独自モデルを同梱せず、Appleのオンデバイスモデルを使います。別のモデルには替えられません。** ここで比較する他のアプリの多くは、複数モデルを入手して切り替えられます。',
        ],
        columns: ['属性', 'App Storeの掲載情報', '重要な理由'],
        rows: [
          {
            '属性': 'パラメータ数',
            'App Storeの掲載情報': '30億(開発者、2025年9月)',
            '重要な理由': '多くのデスクトップ向けLLMより小型で、スマートフォンやノートPC向けです。',
          },
          {
            '属性': '量子化',
            'App Storeの掲載情報': '2ビット精度に完全量子化',
            '重要な理由': 'Appleは2025年モデルを2ビットでも品質を保つよう訓練したとしています。PromptQuorumは未検証です。',
          },
          {
            '属性': 'モデル選択',
            'App Storeの掲載情報': 'モデルは既にiOSにある',
            '重要な理由': 'モデル選択はできません。複数なら[Private LLM](/ja/power-local-llm/private-llm-review)や[Noema](/ja/power-local-llm/noema-review)。',
          },
        ],
        note: 'これは開発者とAppleの公表仕様であり、独立した検証ではありません。PromptQuorumはこのアプリの出力品質をテストしていません。',
      },
      pricing: {
        id: 'pricing',
        title: '価格',
        content: [
          '**AI on Deviceは日本のApp Storeで800円(米国4.99ドル)の買い切りで、サブスクリプションや利用料はありません。** 2026年12月13日時点の他の価格は、5.99ユーロ(ドイツ、フランス、スペイン)、29.90レアル(ブラジル)、38人民元(中国)、7,700ウォン(韓国)、19.99サウジ・リヤル(サウジアラビア)です。',
          '掲載ページは、利用ごとの料金も利用枠もないとしています。Appleのモデル自体はOSの一部で追加費用はありません。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'プライバシー',
        content: [
          '**開発者によると、データは端末外に出ず、アプリは何も収集しません。**',
        ],
        items: [
          '**App Storeのプライバシー表示:データの収集なし。** これは開発者の申告で、Appleは検証していないとしています。',
          '**プライバシーポリシー。** [開発者のポリシー](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)によると、全機能は端末上で動作し、解析機能はありません。',
          '**独立した監査はありません。** PromptQuorumはアプリの通信をテストしていません。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'トレードオフ:利点と制限',
        columns: ['利点', '実際の使用における意味', '制限・留保事項'],
        rows: [
          {
            '利点': '4.99ドルの一括払い',
            '実際の使用における意味': '管理するサブスクリプションも従量計測も利用枠もありません。',
            '制限・留保事項': '対応端末が必要です。支払い前に確認してください。',
          },
          {
            '利点': '完全オフライン推論',
            '実際の使用における意味': 'Appleのモデルがインターネットなしで端末上で動きます。',
            '制限・留保事項': '開発者の説明に基づくもので、独立監査ではありません。',
          },
          {
            '利点': '追加のモデル取得が不要',
            '実際の使用における意味': '556KBのアプリは、OSが持つモデルをそのまま利用します。',
            '制限・留保事項': 'モデルはOS更新で変わる可能性があり、利用者は制御できません。',
          },
          {
            '利点': 'シンプルなテンプレート駆動のプロンプト作成',
            '実際の使用における意味': '一から書きたくない人はテンプレートが役立ちます。',
            '制限・留保事項': '[Private LLM](/ja/power-local-llm/private-llm-review)や[Noema](/ja/power-local-llm/noema-review)と違い、モデル一覧はありません。',
          },
          {
            '利点': 'なし',
            '実際の使用における意味': 'なし',
            '制限・留保事項': 'Apple Intelligence要件により多くの旧型iPhoneは対象外です。',
          },
          {
            '利点': 'なし',
            '実際の使用における意味': 'なし',
            '制限・留保事項': '2025年10月13日以降更新がなく、評価件数も不足しています。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device vs. 代替アプリ',
        columns: ['アプリ', 'プラットフォーム', '価格', 'モデルの柔軟性', '主な違い'],
        rows: [
          {
            'アプリ': 'AI on Device',
            'プラットフォーム': 'Apple Intelligence対応のiPhone/Mac',
            '価格': '4.99ドル買い切り',
            'モデルの柔軟性': 'Appleのオンデバイスモデルのみ',
            '主な違い': 'テンプレート提供。2025年10月13日以降更新なし',
          },
          {
            'アプリ': '[Private LLM](/ja/power-local-llm/private-llm-review)',
            'プラットフォーム': 'iPhone/iPad/Mac(Appleのみ)',
            '価格': '4.99ドル(一括払い)',
            'モデルの柔軟性': '140以上の厳選モデル。OmniQuant/GPTQ量子化',
            '主な違い': 'Apple Intelligence不要。2023年6月から公開',
          },
          {
            'アプリ': '[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)',
            'プラットフォーム': 'iPhone、iPad、Android',
            '価格': '無料、オープンソース',
            'モデルの柔軟性': 'Hugging Faceなどからユーザーが入手する任意のGGUFファイル',
            '主な違い': '無料のオープンソース。モデルは自分で取得',
          },
          {
            'アプリ': '[Noema](/ja/power-local-llm/noema-review)',
            'プラットフォーム': 'iPhone/iPad/Mac/Vision Pro(Appleのみ)',
            '価格': '無料',
            'モデルの柔軟性': '5形式:GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models',
            '主な違い': '交換可能なモデルライブラリを備え無料。固定の有料モデル1つとの対比',
          },
          {
            'アプリ': '[Enclave AI](/ja/power-local-llm/enclave-ai-review)',
            'プラットフォーム': 'iPhone、iPad、Mac、Apple Vision。バージョン27以降',
            '価格': '無料。Proは月9.99ドル',
            'モデルの柔軟性': 'ローカルモデル。Proはクラウドも',
            '主な違い': 'Proのクラウド要求は端末外に送信',
          },
        ],
        note: '他アプリの価格と機能は2026年12月13日に各ストアや公式サイトで確認。変わるため購入前に再確認してください。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'AI on Deviceを使うべき人',
        items: [
          '**Apple Intelligence対応のiPhoneやMacを持つ人。** 非対応では動きません。',
          '**保守されていない可能性があり、評価平均もないアプリに4.99ドル払える人。**',
          '**モデル選びをせず、Apple内蔵モデル向けテンプレートが欲しい人。**',
          '**サブスクリプションより一度払いを好む人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'AI on Deviceを使うべきでない人',
        items: [
          '**Apple Intelligence非対応端末の人。** 動作しません。支払い前に確認してください。',
          '**モデルを選びたい人。** [Private LLM](/ja/power-local-llm/private-llm-review)は140以上のモデル、[Noema](/ja/power-local-llm/noema-review)は複数形式に対応します。',
          '**実績があり保守されるアプリが必要な人。** [Private LLM](/ja/power-local-llm/private-llm-review)か[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)を検討してください。',
          '**無料がいい人。** [PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)と[Noema](/ja/power-local-llm/noema-review)は無料です。',
          '**Android、Windows、Linuxの利用者。** 掲載はiPhoneとMacのみです。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AI on Deviceの価格は?',
            a: 'AI on Deviceは[買い切り](https://apps.apple.com/jp/app/ai-on-device/id6753206463)で、日本のApp Storeは800円、米国は4.99ドルです(2026年12月13日に確認)。サブスクリプションも利用枠もありません。',
          },
          {
            q: '自分のiPhoneで使えますか?',
            a: 'Apple Intelligence対応でiOS 26.0以降なら使えます。[Apple](https://support.apple.com/en-us/121115)によると、iPhone 15 Pro、15 Pro Max、iPhone 16以降が対象です。',
          },
          {
            q: 'どのモデルを使いますか?',
            a: '端末のApple Intelligenceが提供するモデルです。開発者によると2025年9月の説明では30億パラメータの2ビットモデルでした。モデル選択や別途ダウンロードはありません。',
          },
          {
            q: 'AndroidやiPad版はありますか?',
            a: 'Android版はありません。掲載ページはiPhoneとMacのみで、iPad版はありません。',
          },
          {
            q: '開発者は誰ですか?',
            a: '個人開発者の[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)氏です。利用規約の準拠法はスペイン法です。',
          },
          {
            q: '完全にオフラインで動きますか?',
            a: '開発者は100%オフラインで、データは端末外に出ないと述べています。PromptQuorumは通信をテストしていません。',
          },
          {
            q: 'App Storeの評価は参考になりますか?',
            a: 'まだ評価平均がありません。件数が少ないためです。実績未確認として扱い、購入前に再確認してください。',
          },
          {
            q: '更新の頻度は?',
            a: 'ほとんどありません。2025年10月2日に公開し、10月13日にバージョン1.00.01(「Improved prompts to get better results」)が出ました。以後更新がなく、保守されていない可能性があります。',
          },
          {
            q: 'Private LLMとの違いは?',
            a: '米国ではどちらも4.99ドルの買い切りです。[Private LLM](/ja/power-local-llm/private-llm-review)は140以上のモデルを持ち、Apple Intelligence不要で、より最近まで更新されています。AI on DeviceはAppleのモデルにテンプレートを加えるもので、2025年10月13日以降更新がありません。',
          },
          {
            q: 'MacのApple Intelligenceはオフラインで使えますか?',
            a: '一部は可能です。[Appleによると](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)多くの場合モデルは端末内で完結しますが、複雑な依頼はPrivate Cloud Computeに送られることがあり、接続が必要です。どの機能がオフラインで動くかは列挙されていません。Wi-Fiを切って試すと確認できます。',
          },
          {
            q: '自分の国でApple Intelligenceが使えない場合は?',
            a: '端末によっては使えません。[Apple](https://support.apple.com/en-us/121115)は、中国本土で購入した端末では現在Apple Intelligenceが動作しないとしています。中国のApp Storeに掲載されていても、本アプリはこれに依存します。',
          },
          {
            q: 'On-Device AIと同じアプリですか?',
            a: 'いいえ。[On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890)は開発者Zijie Deng氏の別アプリで、ダウンロード型とクラウドのモデルを備えます。PromptQuorumはテストしていません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content:
          'AI on Deviceは、AppleがiPhoneやMacに載せるモデル向けのプロンプトテンプレートを4.99ドル(日本800円)の一度払いで使える、安価で単純なアプリです。限界は明確で、Apple Intelligenceが必須、モデル選択なし、評価平均なし、2025年10月13日以降更新なし(保守されていない可能性)です。対応端末があり、テンプレートが欲しく、リスクを受け入れる場合のみ購入してください。そうでなければ[Private LLM](/ja/power-local-llm/private-llm-review)、[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)、[Noema](/ja/power-local-llm/noema-review)から始めましょう。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[App StoreのAI on Device](https://apps.apple.com/jp/app/ai-on-device/id6753206463) — 価格、要件、説明、プライバシー表示、バージョン履歴。',
          '[Apple:Apple Intelligence対応端末](https://support.apple.com/en-us/121115)',
          '[Apple:MacのApple Intelligenceとプライバシー](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple Machine Learning Research:2025年の基盤モデル](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple Machine Learning Research:第3世代モデル](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[開発者のプライバシーポリシーと利用規約](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Enclave AIの料金](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Private LLMレビュー](/ja/power-local-llm/private-llm-review) — Apple Intelligence要件がなく、より長いリリース実績を持つ有料の厳選ライブラリ代替アプリ。',
          '[PocketPal AIレビュー](/ja/power-local-llm/pocketpal-ai-review) — 無料でオープンソース、広く互換性のある代替アプリ。',
          '[Noemaレビュー](/ja/power-local-llm/noema-review) — 交換可能なモデルライブラリを備えた無料の5形式対応代替アプリ。',
          '[Enclave AIレビュー](/ja/power-local-llm/enclave-ai-review) — 比較のためのもう一つのオンデバイスAIアプリ。',
          '[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — 全プラットフォームにわたるローカルLLMツールのより広範なディレクトリ。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-zh.webp',
    title: 'AI on Device 评测:一款仅限 Apple Intelligence 的 4.99 美元应用',
    seoTitle: 'AI on Device 评测:Apple Intelligence 离线 AI',
    intro:
      'AI on Device 是独立开发者 Eduardo Dominguez Menendez 推出的 iPhone 和 Mac 一次性付费应用,美国价格 4.99 美元(中国区 App Store 为 38 元人民币),在 [App Store](https://apps.apple.com/cn/app/ai-on-device/id6753206463) 上的 ID 为 6753206463。它不自带语言模型:这款 556 KB 的应用调用 Apple Intelligence 在 iOS 和 macOS 中已有的模型,开发者称其为 30 亿参数、2 位精度。因此它要求支持 Apple Intelligence 且运行 iOS 26.0 或 macOS 26.0 及以上版本的设备。应用于 2025 年 10 月 2 日发布,唯一一次更新是 2025 年 10 月 13 日的 1.00.01 版。App Store 上的评价数量至今太少,无法显示星级平均分。本评测把这两点视为重要保留事项。',
    metaDescription:
      'AI on Device 评测:iPhone/Mac 上一次性支付 4.99 美元的应用,离线运行 3B、2 位模型。需要支持 Apple Intelligence 的设备(iOS/macOS 26+)。对评价数量和更新历史的诚实审视。',
    twitterDescription:
      'AI on Device 评测:一款 4.99 美元(一次性购买)的 iPhone/Mac 应用,完全离线运行 2 位量化的 3B 模型 — 但仅限支持 Apple Intelligence 的硬件,且评价数量太少无法显示平均分。',
    audience:
      '拥有支持 Apple Intelligence 的 iPhone 和 Mac 的用户,正在将这款独立开发者的付费离线 AI 应用与 Private LLM、PocketPal AI 和 Noema 等更成熟或免费的替代方案进行比较 — 涵盖硬件要求、定价、固定模型以及评价数量过少的保留意见。',
    readTime: '9 分钟阅读',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone(支持 Apple Intelligence)', 'Mac(支持 Apple Intelligence,macOS 26+)'],
    leadAnswerBlock:
      '**警告:AI on Device 自 2025 年 10 月 13 日(1.00.01 版)以来没有任何更新,可能已无人维护,依赖它之前请确认能在你的设备上运行。** 它是独立开发者 Eduardo Dominguez Menendez 的一次性付费 iPhone 和 Mac 应用(美国 4.99 美元,中国区 38 元),在 Apple 的端侧模型之上提供提示词模板。需要支持 Apple Intelligence 且运行 iOS 26.0 或 macOS 26.0 及以上的设备,[App Store](https://apps.apple.com/cn/app/ai-on-device/id6753206463) 上评价太少,没有星级平均分。可对比 [Private LLM](/zh/power-local-llm/private-llm-review)、[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Noema](/zh/power-local-llm/noema-review)。',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '快速答案', anchor: 'quick-answer' },
      { label: 'AI on Device 是什么', anchor: 'what-is-ai-on-device' },
      { label: '如何开始使用', anchor: 'how-to-get-started' },
      { label: 'Apple Intelligence 要求', anchor: 'apple-intelligence-requirement' },
      { label: '模型:Apple 的端侧模型', anchor: 'the-model' },
      { label: '定价', anchor: 'pricing' },
      { label: '隐私', anchor: 'privacy' },
      { label: '权衡:优点与局限', anchor: 'tradeoffs' },
      { label: 'AI on Device 与替代方案对比', anchor: 'vs-alternatives' },
      { label: '谁应该使用 AI on Device', anchor: 'who-should-use' },
      { label: '谁不应该使用 AI on Device', anchor: 'who-should-not-use' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Device 是 Eduardo Dominguez Menendez 的一次性付费 iPhone/Mac 应用(4.99 美元),在 Apple 内置端侧模型上提供提示词模板;需要 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),且自 2025 年 10 月 13 日起没有更新。',
          },
          {
            type: 'plain-terms',
            text: '你填写模板,由 Apple 已经装在 iPhone 或 Mac 上的 AI 在无网络情况下生成结果。只需付一次 4.99 美元(中国区 38 元)。不支持 Apple Intelligence 的旧设备无法运行,而且应用已超过一年没有更新。',
          },
        ],
        items: [
          '价格:[美国区一次性 4.99 美元](https://apps.apple.com/cn/app/ai-on-device/id6753206463),中国区 38 元;未列出订阅或应用内购买。',
          '硬件要求:仅支持 Apple Intelligence 的设备,iOS 26.0 或 macOS 26.0 及以上。',
          '平台:商店页面列出 iPhone 和 Mac;没有 Android、Windows 或 Linux 版本。',
          '模型:应用不附带;使用 Apple 端侧模型(开发者称 30 亿参数、2 位)。',
          '隐私:开发者称数据不离开设备,应用不含分析统计功能。',
          '开发者:[Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661),独立开发者。',
          '应用最后更新:2025 年 10 月 13 日(1.00.01 版)。',
          '评分:App Store 评价太少,没有平均分。',
        ],
        callouts: [
          { type: 'warning', text: '自 2025 年 10 月 13 日起超过六个月没有更新。该项目可能已无人维护:依赖它之前,请确认应用能在你的 iOS 或 macOS 版本上运行。' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'AI on Device 是什么',
        content: [
          '**AI on Device 是一款原生 Apple 应用,把提示词模板交给 iOS 和 macOS 内置的语言模型处理,没有自己的服务器。** 它在 [App Store](https://apps.apple.com/cn/app/ai-on-device/id6753206463) 上的 ID 为 6753206463,发布者是独立开发者 [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)。',
          '商店描述称模型已经存在于你的 iOS 中,因此不会增加应用体积;在 2025 年 9 月,它使用量化为 2 位的 30 亿参数模型。这与 [Apple 公布的 2025 年端侧模型信息](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)一致。界面仅有英语。',
          'Apple 于 2026 年 6 月发布了[第三代基础模型](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models),因此应用背后的模型可能随系统版本和设备而不同。PromptQuorum 未测试它在 iOS 27 或 macOS 27 上调用哪个模型,也未测试输出质量。',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '如何开始使用',
        content: [
          '**付款前先确认设备支持 Apple Intelligence,否则应用无法使用。**',
        ],
        numberedItems: [
          {
            title: '首先确认 Apple Intelligence 兼容性',
            whyItMatters: '[Apple 的设备清单](https://support.apple.com/zh-cn/121115)包括 iPhone 15 Pro 和 Pro Max、iPhone 16 及更新机型,以及 M1 及更新芯片的 Mac 或 MacBook Neo。Apple 还说明,在中国大陆购买的设备目前无法使用 Apple Intelligence。',
          },
          {
            title: '更新到 iOS 26.0 / macOS 26.0 或更高版本',
            whyItMatters: '商店页面要求 iPhone 至少 iOS 26.0,Mac 至少 macOS 26.0。Apple Intelligence 还需要为模型预留存储空间。',
          },
          {
            title: '购买并下载应用',
            whyItMatters: '在 [App Store 购买 AI on Device](https://apps.apple.com/cn/app/ai-on-device/id6753206463),美国区一次性 4.99 美元(中国区 38 元)。页面未列出免费试用,因此第 1 步的检查很重要。',
          },
          {
            title: '使用内置的提示词模板',
            whyItMatters: '选一个模板填写内容,而不是在空白聊天框里写完整提示词。',
          },
          {
            title: '离线使用',
            whyItMatters: '开发者称无需联网。应用没有模型库,模型随操作系统提供。',
          },
        ],
        note: 'Apple 会更新支持设备清单;购买前请核对你的具体型号。',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'Apple Intelligence 要求',
        content: [
          '**AI on Device 只能在支持 Apple Intelligence 且运行 iOS 26.0 或 macOS 26.0 及以上的设备上使用。** 由于应用依赖 Apple 的模型,商店页面用大写字母注明这是强制要求。',
          '这意味着 iPhone 15 Pro 之前的所有 iPhone 以及非 Pro 版 iPhone 15 都不支持。[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 这类应用则在 iPhone 或 Android 上运行你下载的模型文件。',
          '付款前请对照 [Apple 的兼容设备清单](https://support.apple.com/zh-cn/121115)。',
        ],
      },
      theModel: {
        id: 'the-model',
        title: '模型:Apple 的端侧模型',
        itemHeadings: true,
        content: [
          '**AI on Device 不附带自己的模型,而是使用 Apple 的端侧模型,无法换成其他模型。** 本文对比的其他应用大多可以下载并切换多个模型。',
        ],
        columns: ['属性', 'App Store 列表所述', '重要原因'],
        rows: [
          {
            '属性': '参数量',
            'App Store 列表所述': '30 亿(开发者,2025 年 9 月)',
            '重要原因': '相比许多桌面级本地 LLM 较小,面向手机和笔记本。',
          },
          {
            '属性': '量化',
            'App Store 列表所述': '完全量化为 2 位精度',
            '重要原因': 'Apple 称其 2025 年模型经过训练以在 2 位下保持质量;PromptQuorum 未测试。',
          },
          {
            '属性': '模型选择',
            'App Store 列表所述': '模型已存在于你的 iOS 中',
            '重要原因': '不能选模型。需要多模型可看 [Private LLM](/zh/power-local-llm/private-llm-review) 或 [Noema](/zh/power-local-llm/noema-review)。',
          },
        ],
        note: '以上是开发者和 Apple 公布的规格,并非独立测试。PromptQuorum 未测试该应用的输出质量。',
      },
      pricing: {
        id: 'pricing',
        title: '定价',
        content: [
          '**AI on Device 在中国区 App Store 一次性售价 38 元人民币(美国区 4.99 美元),无订阅、无按用量收费。** 2026 年 12 月 13 日其他地区价格:5.99 欧元(德国、法国、西班牙)、29.90 雷亚尔(巴西)、800 日元(日本)、7,700 韩元(韩国)、19.99 沙特里亚尔(沙特)。',
          '商店页面称没有按次收费和配额。Apple 的模型本身是系统的一部分,不另收费。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '隐私',
        content: [
          '**开发者称数据不会离开你的设备,应用也不收集任何数据。**',
        ],
        items: [
          '**App Store 隐私标签:未收集数据。** 这是开发者自行声明,Apple 表示未经核实。',
          '**隐私政策。** [开发者政策](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)称所有功能在设备上运行,不含分析统计。',
          '**没有独立审计。** PromptQuorum 未测试该应用的网络流量。',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '权衡:优点与局限',
        columns: ['优点', '实际使用中意味着什么', '局限 / 保留意见'],
        rows: [
          {
            '优点': '一次性支付 4.99 美元',
            '实际使用中意味着什么': '无需管理订阅,没有计量和配额。',
            '局限 / 保留意见': '需要兼容设备,付款前请确认。',
          },
          {
            '优点': '完全离线推理',
            '实际使用中意味着什么': 'Apple 的模型在设备上运行,无需联网。',
            '局限 / 保留意见': '依据开发者声明,并非独立审计。',
          },
          {
            '优点': '无需额外下载模型',
            '实际使用中意味着什么': '556 KB 的应用直接使用系统已有的模型。',
            '局限 / 保留意见': '模型可能随系统更新而变化,用户无法控制。',
          },
          {
            '优点': '简单的模板驱动提示词创建',
            '实际使用中意味着什么': '不想从零写提示词的人可以借助模板。',
            '局限 / 保留意见': '没有模型库,不同于 [Private LLM](/zh/power-local-llm/private-llm-review) 或 [Noema](/zh/power-local-llm/noema-review)。',
          },
          {
            '优点': '无',
            '实际使用中意味着什么': '无',
            '局限 / 保留意见': 'Apple Intelligence 要求排除了许多旧款 iPhone。',
          },
          {
            '优点': '无',
            '实际使用中意味着什么': '无',
            '局限 / 保留意见': '自 2025 年 10 月 13 日起未更新,评价数量也不足。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device 与替代方案对比',
        columns: ['应用', '平台', '价格', '模型灵活性', '主要区别'],
        rows: [
          {
            '应用': 'AI on Device',
            '平台': '支持 Apple Intelligence 的 iPhone/Mac',
            '价格': '一次性 4.99 美元',
            '模型灵活性': '仅 Apple 端侧模型',
            '主要区别': '提供模板;自 2025 年 10 月 13 日起未更新',
          },
          {
            '应用': '[Private LLM](/zh/power-local-llm/private-llm-review)',
            '平台': 'iPhone/iPad/Mac(仅限 Apple)',
            '价格': '4.99 美元一次性购买',
            '模型灵活性': '140 多个精选模型;OmniQuant/GPTQ 量化',
            '主要区别': '无需 Apple Intelligence;2023 年 6 月起发布',
          },
          {
            '应用': '[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)',
            '平台': 'iPhone、iPad、Android',
            '价格': '免费,开源',
            '模型灵活性': '用户从 Hugging Face 或其他来源获取的任何 GGUF 文件',
            '主要区别': '免费开源;模型需自行下载',
          },
          {
            '应用': '[Noema](/zh/power-local-llm/noema-review)',
            '平台': 'iPhone/iPad/Mac/Vision Pro(仅限 Apple)',
            '价格': '免费',
            '模型灵活性': '五种格式:GGUF、MLX、ExecuTorch、Core ML、Apple Foundation Models',
            '主要区别': '免费且拥有可切换的模型库,与单一固定付费模型形成对比',
          },
          {
            '应用': '[Enclave AI](/zh/power-local-llm/enclave-ai-review)',
            '平台': 'iPhone、iPad、Mac、Apple Vision;需版本 27',
            '价格': '免费;Pro 每月 9.99 美元',
            '模型灵活性': '本地模型;Pro 加云端模型',
            '主要区别': 'Pro 云端请求会离开设备',
          },
        ],
        note: '其他应用的价格和功能于 2026 年 12 月 13 日依据商店页面或官网核对;会变化,决定前请再确认。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '谁应该使用 AI on Device',
        items: [
          '**拥有支持 Apple Intelligence 的 iPhone 或 Mac 的人。** 否则应用无法运行。',
          '**愿意为可能已无人维护、且没有平均评分的应用支付 4.99 美元的人。**',
          '**想要针对 Apple 内置模型的提示词模板,而不想挑选下载模型的人。**',
          '**偏好一次性付费而非订阅的人。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '谁不应该使用 AI on Device',
        items: [
          '**设备不支持 Apple Intelligence 的人。** 应用无法使用,付款前请确认。',
          '**想自己选模型的人。** [Private LLM](/zh/power-local-llm/private-llm-review) 提供 140 多个模型,[Noema](/zh/power-local-llm/noema-review) 支持多种格式。',
          '**需要持续维护且有记录的应用的人。** 可看 [Private LLM](/zh/power-local-llm/private-llm-review) 或 [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)。',
          '**想要免费方案的人。** [PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 和 [Noema](/zh/power-local-llm/noema-review) 免费。',
          '**Android、Windows 或 Linux 用户。** 商店页面仅涵盖 iPhone 和 Mac。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'AI on Device 多少钱?',
            a: 'AI on Device 是[一次性购买](https://apps.apple.com/cn/app/ai-on-device/id6753206463):中国区 38 元,美国区 4.99 美元(本评测于 2026 年 12 月 13 日核对),无订阅、无配额。',
          },
          {
            q: '我的 iPhone 能用 AI on Device 吗?',
            a: '仅当它支持 Apple Intelligence 并运行 iOS 26.0 及以上:依据 [Apple](https://support.apple.com/zh-cn/121115),即 iPhone 15 Pro、15 Pro Max 或 iPhone 16 及更新机型。',
          },
          {
            q: 'AI on Device 使用什么模型?',
            a: '设备上 Apple Intelligence 提供的模型。开发者在 2025 年 9 月称其为 30 亿参数、2 位模型。应用内没有模型选择,也没有单独下载。',
          },
          {
            q: '有 Android 或 iPad 版吗?',
            a: '没有 Android 版。商店页面只列出 iPhone 和 Mac,没有 iPad 版。',
          },
          {
            q: '谁开发了 AI on Device?',
            a: '独立开发者 [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)。服务条款适用西班牙法律。',
          },
          {
            q: 'AI on Device 能完全离线运行吗?',
            a: '开发者称 100% 离线运行,数据不离开设备。PromptQuorum 未测试其网络流量。',
          },
          {
            q: 'App Store 评分可靠吗?',
            a: '目前还没有评分:评价太少,无法给出平均分。请视为未经验证的应用,购买前再查看页面。',
          },
          {
            q: 'AI on Device 多久更新一次?',
            a: '很少:2025 年 10 月 2 日发布,10 月 13 日推出 1.00.01 版,更新说明为“Improved prompts to get better results”。此后再无更新,可能已无人维护。',
          },
          {
            q: 'AI on Device 与 Private LLM 有何不同?',
            a: '两者在美国都是一次性 4.99 美元。[Private LLM](/zh/power-local-llm/private-llm-review) 提供 140 多个模型,不要求 Apple Intelligence,近期仍有更新。AI on Device 只是给 Apple 的模型加模板,自 2025 年 10 月 13 日起未更新。',
          },
          {
            q: 'Mac 上的 Apple Intelligence 能离线使用吗?',
            a: '部分可以。[Apple 称](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)很多情况下模型完全在设备上运行;更复杂的请求可能发送到 Private Cloud Compute,需要联网。该页面未列出哪些功能可离线。可关闭 Wi-Fi 试一试。',
          },
          {
            q: '如果我所在地区不能用 Apple Intelligence 怎么办?',
            a: '部分设备无法使用。[Apple 说明](https://support.apple.com/zh-cn/121115),在中国大陆购买的设备目前无法使用 Apple Intelligence;即使应用在中国区上架,它仍依赖该功能。',
          },
          {
            q: 'AI on Device 和 On-Device AI 是同一个应用吗?',
            a: '不是。[On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890) 是开发者 Zijie Deng 的另一款应用,提供可下载模型和云端模型。PromptQuorum 未测试。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          'AI on Device 思路便宜而简单:为 Apple 已装在 iPhone 或 Mac 上的模型提供提示词模板,一次付费 4.99 美元(中国区 38 元)。局限也很明显:必须支持 Apple Intelligence、不能选模型、没有评分均值,且自 2025 年 10 月 13 日起未更新,可能已无人维护。只有在设备兼容、确实需要这些模板并接受风险时才购买。否则请先看 [Private LLM](/zh/power-local-llm/private-llm-review)、[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) 或 [Noema](/zh/power-local-llm/noema-review)。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[App Store 上的 AI on Device](https://apps.apple.com/cn/app/ai-on-device/id6753206463):价格、要求、描述、隐私标签、版本记录。',
          '[Apple:支持 Apple Intelligence 的设备](https://support.apple.com/zh-cn/121115)',
          '[Apple:Mac 上的 Apple Intelligence 与隐私](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple 机器学习研究:2025 年基础模型](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple 机器学习研究:第三代模型](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[开发者隐私政策与条款](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Enclave AI 价格](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Private LLM 评测](/zh/power-local-llm/private-llm-review) — 一款付费、精选库替代方案,无 Apple Intelligence 要求,且发布记录更长。',
          '[PocketPal AI 评测](/zh/power-local-llm/pocketpal-ai-review) — 一款免费、开源、广泛兼容的替代方案。',
          '[Noema 评测](/zh/power-local-llm/noema-review) — 一款免费的五格式替代方案,拥有可切换的模型库。',
          '[Enclave AI 评测](/zh/power-local-llm/enclave-ai-review) — 另一款可供比较的设备端 AI 应用。',
          '[完整的本地 LLM 软件目录](/zh/directory) — 涵盖所有平台的本地 LLM 工具更广泛目录。',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-ar.webp',
    title: 'مراجعة AI on Device: تطبيق بـ4.99 دولار مخصص لـApple Intelligence فقط',
    seoTitle: 'مراجعة AI on Device: ذكاء اصطناعي دون اتصال مع Apple Intelligence',
    intro:
      'تطبيق AI on Device هو تطبيق لـ iPhone وMac يُشترى مرة واحدة بسعر 4.99 دولار في المتجر الأمريكي (19.99 ريال في متجر السعودية)، من المطوّر المستقل Eduardo Dominguez Menendez، ومدرج في [App Store](https://apps.apple.com/sa/app/ai-on-device/id6753206463) بالمعرّف 6753206463. لا يأتي بنموذج لغوي خاص به: يستخدم التطبيق ذو الحجم 556 كيلوبايت النموذج الذي يوفّره Apple Intelligence أصلًا في iOS وmacOS، ويصفه المطوّر بأنه بـ3 مليارات معامل ودقة 2 بت. لذلك يتطلب جهازًا متوافقًا مع Apple Intelligence يعمل بنظام iOS 26.0 أو macOS 26.0 أو أحدث. صدر التطبيق في 2 أكتوبر 2025، وتحديثه الوحيد هو الإصدار 1.00.01 بتاريخ 13 أكتوبر 2025. وما زال المتجر يعرض تقييمات قليلة لا تكفي لمتوسط بالنجوم. تعدّ هذه المراجعة الأمرين تحفّظين مهمين.',
    metaDescription:
      'مراجعة AI on Device: تطبيق بـ4.99 دولار (شراء لمرة واحدة) لأجهزة iPhone/Mac يشغّل نموذج 3B بدقة 2 بت دون اتصال. يتطلب جهازًا متوافقًا مع Apple Intelligence (iOS/macOS 26+). نظرة صادقة على عدد التقييمات وسجل التحديثات.',
    twitterDescription:
      'مراجعة AI on Device: تطبيق بـ4.99 دولار (شراء لمرة واحدة) لأجهزة iPhone/Mac يشغّل نموذج 3B مكمّم بدقة 2 بت دون اتصال بالكامل — لكن فقط على أجهزة متوافقة مع Apple Intelligence، وبعدد تقييمات قليل جدًا لعرض متوسط.',
    audience:
      'مالكو أجهزة iPhone وMac المتوافقة مع Apple Intelligence الذين يقيّمون تطبيق ذكاء اصطناعي مدفوع دون اتصال من مطوّر مستقل مقابل بدائل أكثر رسوخًا أو مجانية مثل Private LLM وPocketPal AI وNoema — يغطي شرط الأجهزة، والتسعير، والنموذج الثابت، وتحفظ عدد التقييمات المنخفض.',
    readTime: '9 دقائق قراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone (متوافق مع Apple Intelligence)', 'Mac (متوافق مع Apple Intelligence، macOS 26+)'],
    leadAnswerBlock:
      '**تحذير: لم يتلقَّ AI on Device أي تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01)، وقد يكون متوقف الصيانة؛ تأكّد من عمله على جهازك قبل الاعتماد عليه.** إنه تطبيق يُشترى مرة واحدة (4.99 دولار، و19.99 ريال في السعودية) لـ iPhone وMac من المطوّر المستقل Eduardo Dominguez Menendez، يضيف قوالب موجّهات فوق نموذج Apple المحلي. يتطلب جهازًا متوافقًا مع Apple Intelligence بنظام iOS 26.0 أو macOS 26.0 أو أحدث، ويعرض [App Store](https://apps.apple.com/sa/app/ai-on-device/id6753206463) تقييمات قليلة لا تكفي لمتوسط. قارنه بـ [Private LLM](/ar/power-local-llm/private-llm-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Noema](/ar/power-local-llm/noema-review).',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو AI on Device', anchor: 'what-is-ai-on-device' },
      { label: 'كيفية البدء', anchor: 'how-to-get-started' },
      { label: 'شرط Apple Intelligence', anchor: 'apple-intelligence-requirement' },
      { label: 'النموذج: نموذج Apple المحلي', anchor: 'the-model' },
      { label: 'التسعير', anchor: 'pricing' },
      { label: 'الخصوصية', anchor: 'privacy' },
      { label: 'المفاضلات: المزايا مقابل القيود', anchor: 'tradeoffs' },
      { label: 'AI on Device مقابل البدائل', anchor: 'vs-alternatives' },
      { label: 'من يجب أن يستخدم AI on Device', anchor: 'who-should-use' },
      { label: 'من لا يجب أن يستخدم AI on Device', anchor: 'who-should-not-use' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الحكم النهائي', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Device تطبيق لـ iPhone/Mac يُشترى مرة واحدة (4.99 دولار) من Eduardo Dominguez Menendez، يضيف قوالب موجّهات فوق نموذج Apple المحلي المدمج، ويتطلب Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث)، ولم يُحدَّث منذ 13 أكتوبر 2025.',
          },
          {
            type: 'plain-terms',
            text: 'تملأ قالبًا فيكتب النتيجة الذكاءُ الاصطناعي الذي تضعه Apple أصلًا في iPhone أو Mac دون إنترنت. تدفع 4.99 دولار (19.99 ريال) مرة واحدة. الجهاز الذي لا يدعم Apple Intelligence لا يشغّله، ولم يُحدَّث التطبيق منذ أكثر من عام.',
          },
        ],
        items: [
          'السعر: [شراء لمرة واحدة بـ4.99 دولار](https://apps.apple.com/sa/app/ai-on-device/id6753206463) في المتجر الأمريكي، و19.99 ريال في السعودية؛ لا اشتراك ولا مشتريات داخلية مدرجة.',
          'العتاد المطلوب: أجهزة متوافقة مع Apple Intelligence فقط بنظام iOS 26.0 أو macOS 26.0 أو أحدث.',
          'المنصات: تذكر صفحة المتجر iPhone وMac؛ لا إصدار لـ Android أو Windows أو Linux.',
          'النموذج: لا نموذج مرفق؛ يستخدم نموذج Apple المحلي (حسب المطوّر: 3 مليارات، 2 بت).',
          'الخصوصية: يقول المطوّر إن البيانات لا تغادر الجهاز ولا توجد تحليلات في التطبيق.',
          'المطوّر: [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)، مطوّر مستقل.',
          'آخر تحديث للتطبيق: 13 أكتوبر 2025 (الإصدار 1.00.01).',
          'التقييم: تقييمات قليلة لا تكفي لمتوسط.',
        ],
        callouts: [
          { type: 'warning', text: 'لا تحديث منذ 13 أكتوبر 2025، أي منذ أكثر من ستة أشهر. قد يكون المشروع متوقف الصيانة: تأكّد من عمل التطبيق على إصدار iOS أو macOS لديك قبل الاعتماد عليه.' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'ما هو AI on Device',
        content: [
          '**AI on Device تطبيق Apple أصلي يمرّر قوالب الموجّهات إلى النموذج اللغوي المدمج في iOS وmacOS، دون خادم خاص به.** وهو مدرج في [App Store](https://apps.apple.com/sa/app/ai-on-device/id6753206463) بالمعرّف 6753206463 وينشره المطوّر المستقل [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661).',
          'يقول وصف المتجر إن النماذج موجودة أصلًا في iOS فلا تزيد حجم التطبيق، وإنه في سبتمبر 2025 كان يستخدم نموذجًا بـ3 مليارات معامل مكمّمًا بدقة 2 بت. ويتفق ذلك مع [ما نشرته Apple عن نموذجها المحلي لعام 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates). الواجهة بالإنجليزية فقط.',
          'قدّمت Apple في يونيو 2026 [جيلًا ثالثًا من نماذجها](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)، فقد يختلف النموذج الذي يستخدمه التطبيق حسب إصدار النظام والجهاز. لم تختبر PromptQuorum أي نموذج يستدعيه على iOS 27 أو macOS 27، ولا جودة مخرجاته.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: 'كيفية البدء',
        content: [
          '**قبل الدفع، تأكّد من أن جهازك يدعم Apple Intelligence، فالتطبيق لا يعمل دونه.**',
        ],
        numberedItems: [
          {
            title: 'تحقق أولًا من التوافق مع Apple Intelligence',
            whyItMatters: 'تشمل [قائمة Apple](https://support.apple.com/en-us/121115) هاتفي iPhone 15 Pro وPro Max وطرازات iPhone 16 أو أحدث وأجهزة Mac بمعالج M1 أو أحدث أو MacBook Neo. وتذكر Apple أن Apple Intelligence لا يعمل حاليًا على الأجهزة المشتراة في البر الرئيسي للصين.',
          },
          {
            title: 'حدّث إلى iOS 26.0 / macOS 26.0 أو أحدث',
            whyItMatters: 'الحد الأدنى iOS 26.0 على iPhone أو macOS 26.0 على Mac حسب صفحة المتجر. ويحتاج Apple Intelligence أيضًا إلى مساحة تخزين لنماذجه.',
          },
          {
            title: 'اشترِ التطبيق وحمّله',
            whyItMatters: 'احصل على [AI on Device من App Store](https://apps.apple.com/sa/app/ai-on-device/id6753206463) بدفعة واحدة 4.99 دولار (19.99 ريال). لا تظهر تجربة مجانية، لذا يهم التحقق في الخطوة 1.',
          },
          {
            title: 'استخدم قوالب صياغة الأوامر المدمجة',
            whyItMatters: 'اختر قالبًا واملأ الحقول بدلًا من كتابة موجّه كامل في محادثة فارغة.',
          },
          {
            title: 'العمل دون اتصال',
            whyItMatters: 'يقول المطوّر إن التطبيق لا يحتاج إلى الإنترنت. لا توجد مكتبة نماذج؛ النموذج يأتي مع نظام التشغيل.',
          },
        ],
        note: 'تحدّث Apple قائمة الأجهزة المدعومة؛ تحقّق من طرازك بالضبط قبل الشراء.',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'شرط Apple Intelligence',
        content: [
          '**لا يعمل AI on Device إلا على الأجهزة المتوافقة مع Apple Intelligence بنظام iOS 26.0 أو macOS 26.0 أو أحدث.** وتذكر صفحة المتجر ذلك بأحرف كبيرة بوصفه شرطًا إلزاميًا، لأن التطبيق يعتمد على نموذج Apple.',
          'يستبعد هذا كل هواتف iPhone الأقدم من iPhone 15 Pro، وكذلك طرازات iPhone 15 غير Pro. أما تطبيقات مثل [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) فتشغّل ملف نموذج تنزّله بنفسك على iPhone أو Android.',
          'تحقّق من جهازك في [قائمة التوافق لدى Apple](https://support.apple.com/en-us/121115) قبل الدفع.',
        ],
      },
      theModel: {
        id: 'the-model',
        title: 'النموذج: نموذج Apple المحلي',
        itemHeadings: true,
        content: [
          '**لا يأتي AI on Device بنموذج خاص: يستخدم نموذج Apple المحلي ولا يمكنك استبداله.** معظم التطبيقات الأخرى المقارنة هنا تتيح تنزيل عدة نماذج والتبديل بينها.',
        ],
        columns: ['السمة', 'ما تذكره قائمة متجر التطبيقات', 'لماذا هذا مهم'],
        rows: [
          {
            'السمة': 'عدد المعاملات',
            'ما تذكره قائمة متجر التطبيقات': '3 مليارات (المطوّر، سبتمبر 2025)',
            'لماذا هذا مهم': 'صغير مقارنة بكثير من نماذج سطح المكتب، ومصمم للهواتف والحواسيب المحمولة.',
          },
          {
            'السمة': 'التكميم',
            'ما تذكره قائمة متجر التطبيقات': 'مكمّم بالكامل بدقة 2 بت',
            'لماذا هذا مهم': 'تقول Apple إنها درّبت نموذج 2025 للحفاظ على الجودة عند 2 بت؛ لم تختبر PromptQuorum ذلك.',
          },
          {
            'السمة': 'اختيار النموذج',
            'ما تذكره قائمة متجر التطبيقات': 'النموذج موجود أصلًا في iOS',
            'لماذا هذا مهم': 'لا خيار للنموذج. لعدة نماذج: [Private LLM](/ar/power-local-llm/private-llm-review) أو [Noema](/ar/power-local-llm/noema-review).',
          },
        ],
        note: 'هذه مواصفات يعلنها المطوّر وApple، وليست اختبارًا مستقلًا. لم تختبر PromptQuorum جودة مخرجات هذا التطبيق.',
      },
      pricing: {
        id: 'pricing',
        title: 'التسعير',
        content: [
          '**يُباع AI on Device بدفعة واحدة 19.99 ريال في متجر السعودية (4.99 دولار في المتجر الأمريكي) دون اشتراك أو رسوم استخدام.** أسعار أخرى في 13 ديسمبر 2026: ‏5.99 يورو (ألمانيا وفرنسا وإسبانيا)، و29.90 ريال برازيلي، و800 ين، و38 يوانًا، و7,700 وون.',
          'تقول صفحة المتجر إنه لا رسوم حسب الاستخدام ولا حصص. ونموذج Apple جزء من نظام التشغيل دون تكلفة إضافية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'الخصوصية',
        content: [
          '**يقول المطوّر إن البيانات لا تغادر جهازك وإن التطبيق لا يجمع أي بيانات.**',
        ],
        items: [
          '**ملصق الخصوصية في المتجر: لا تُجمع بيانات.** هذا تصريح المطوّر، وتقول Apple إنها لم تتحقق منه.',
          '**سياسة الخصوصية.** تقول [سياسة المطوّر](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service) إن كل الوظائف تعمل على الجهاز دون تحليلات.',
          '**لا تدقيق مستقلًا.** لم تختبر PromptQuorum حركة الشبكة الخاصة بالتطبيق.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: 'المفاضلات: المزايا مقابل القيود',
        columns: ['الميزة', 'ماذا تعني في الاستخدام الفعلي', 'القيد / التحفظ'],
        rows: [
          {
            'الميزة': 'دفعة واحدة بقيمة 4.99 دولار',
            'ماذا تعني في الاستخدام الفعلي': 'لا اشتراك تديره ولا عدّاد ولا حصص.',
            'القيد / التحفظ': 'يلزم جهاز متوافق؛ تحقّق قبل الدفع.',
          },
          {
            'الميزة': 'استدلال دون اتصال بالكامل',
            'ماذا تعني في الاستخدام الفعلي': 'يعمل نموذج Apple على الجهاز دون إنترنت.',
            'القيد / التحفظ': 'يستند إلى تصريحات المطوّر لا إلى تدقيق مستقل.',
          },
          {
            'الميزة': 'لا تنزيل إضافي للنموذج',
            'ماذا تعني في الاستخدام الفعلي': 'يعتمد التطبيق ذو 556 كيلوبايت على النموذج الموجود في النظام.',
            'القيد / التحفظ': 'قد يتغير النموذج مع تحديثات النظام دون أن تتحكم فيه.',
          },
          {
            'الميزة': 'إنشاء أوامر بسيط قائم على القوالب',
            'ماذا تعني في الاستخدام الفعلي': 'تساعد القوالب من لا يريد كتابة الموجّهات من الصفر.',
            'القيد / التحفظ': 'لا مكتبة نماذج، بخلاف [Private LLM](/ar/power-local-llm/private-llm-review) أو [Noema](/ar/power-local-llm/noema-review).',
          },
          {
            'الميزة': 'لا يوجد',
            'ماذا تعني في الاستخدام الفعلي': 'لا يوجد',
            'القيد / التحفظ': 'شرط Apple Intelligence يستبعد كثيرًا من هواتف iPhone الأقدم.',
          },
          {
            'الميزة': 'لا يوجد',
            'ماذا تعني في الاستخدام الفعلي': 'لا يوجد',
            'القيد / التحفظ': 'لا تحديث منذ 13 أكتوبر 2025 وتقييمات قليلة.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device مقابل البدائل',
        columns: ['التطبيق', 'المنصات', 'السعر', 'مرونة النموذج', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': 'AI on Device',
            'المنصات': 'iPhone/Mac مع Apple Intelligence',
            'السعر': '4.99 دولار مرة واحدة',
            'مرونة النموذج': 'نموذج Apple المحلي فقط',
            'الفرق الرئيسي': 'قوالب؛ لا تحديث منذ 13 أكتوبر 2025',
          },
          {
            'التطبيق': '[Private LLM](/ar/power-local-llm/private-llm-review)',
            'المنصات': 'iPhone/iPad/Mac (Apple فقط)',
            'السعر': '4.99 دولار لمرة واحدة',
            'مرونة النموذج': 'أكثر من 140 نموذجًا منتقى؛ تكميم OmniQuant/GPTQ',
            'الفرق الرئيسي': 'لا يشترط Apple Intelligence؛ إصدارات منذ يونيو 2023',
          },
          {
            'التطبيق': '[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)',
            'المنصات': 'iPhone وiPad وAndroid',
            'السعر': 'مجاني، مفتوح المصدر',
            'مرونة النموذج': 'أي ملف GGUF يحصل عليه المستخدم من Hugging Face أو مكان آخر',
            'الفرق الرئيسي': 'مجاني ومفتوح المصدر؛ تنزّل النماذج بنفسك',
          },
          {
            'التطبيق': '[Noema](/ar/power-local-llm/noema-review)',
            'المنصات': 'iPhone/iPad/Mac/Vision Pro (Apple فقط)',
            'السعر': 'مجاني',
            'مرونة النموذج': 'خمس صيغ: GGUF وMLX وExecuTorch وCore ML ونماذج Apple Foundation',
            'الفرق الرئيسي': 'مجاني مع مكتبة نماذج قابلة للتبديل، مقابل نموذج ثابت واحد مدفوع',
          },
          {
            'التطبيق': '[Enclave AI](/ar/power-local-llm/enclave-ai-review)',
            'المنصات': 'iPhone وiPad وMac وApple Vision؛ يتطلب الإصدار 27',
            'السعر': 'مجاني؛ Pro بـ9.99 دولار شهريًا',
            'مرونة النموذج': 'نماذج محلية؛ Pro يضيف السحابة',
            'الفرق الرئيسي': 'طلبات Pro السحابية تغادر الجهاز',
          },
        ],
        note: 'تم التحقق من أسعار التطبيقات الأخرى وميزاتها في 13 ديسمبر 2026 من صفحات المتاجر أو مواقعها؛ وهي تتغير فتأكّد قبل القرار.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'من يجب أن يستخدم AI on Device',
        items: [
          '**مالكو iPhone أو Mac متوافق مع Apple Intelligence.** دونه لا يعمل التطبيق.',
          '**من يقبل دفع 4.99 دولار لتطبيق ربما متوقف الصيانة** وبلا متوسط تقييم.',
          '**من يريد قوالب لنموذج Apple المدمج** دون اختيار النماذج وتنزيلها.',
          '**من يفضّل دفعة واحدة** على الاشتراك.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من لا يجب أن يستخدم AI on Device',
        items: [
          '**أصحاب الأجهزة التي لا تدعم Apple Intelligence.** لن يعمل التطبيق؛ تحقّق قبل الدفع.',
          '**من يريد اختيار النماذج.** يقدّم [Private LLM](/ar/power-local-llm/private-llm-review) أكثر من 140 نموذجًا ويحمّل [Noema](/ar/power-local-llm/noema-review) عدة صيغ.',
          '**من يحتاج تطبيقًا مُصانًا له سجل.** انظر [Private LLM](/ar/power-local-llm/private-llm-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review).',
          '**من يريد خيارًا مجانيًا.** [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) و[Noema](/ar/power-local-llm/noema-review) مجانيان.',
          '**مستخدمو Android أو Windows أو Linux.** صفحة المتجر تغطي iPhone وMac فقط.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم سعر AI on Device؟',
            a: 'AI on Device [شراء لمرة واحدة](https://apps.apple.com/sa/app/ai-on-device/id6753206463): ‏19.99 ريال في متجر السعودية و4.99 دولار في الأمريكي، تم التحقق في 13 ديسمبر 2026، دون اشتراك أو حصص.',
          },
          {
            q: 'هل يعمل AI on Device على iPhone لدي؟',
            a: 'فقط إذا كان يدعم Apple Intelligence ويعمل بنظام iOS 26.0 أو أحدث: حسب [Apple](https://support.apple.com/en-us/121115) هي iPhone 15 Pro و15 Pro Max أو iPhone 16 وما بعده.',
          },
          {
            q: 'ما النموذج الذي يستخدمه AI on Device؟',
            a: 'النموذج الذي يوفّره Apple Intelligence على جهازك. يقول المطوّر إنه في سبتمبر 2025 كان بـ3 مليارات معامل ودقة 2 بت. لا اختيار للنموذج ولا تنزيل منفصل.',
          },
          {
            q: 'هل يتوفر على Android أو iPad؟',
            a: 'لا يوجد إصدار Android. تذكر صفحة المتجر iPhone وMac فقط ولا إصدار iPad.',
          },
          {
            q: 'من يطوّر AI on Device؟',
            a: 'المطوّر المستقل [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661). وتنص شروط الخدمة على قانون إسبانيا.',
          },
          {
            q: 'هل يعمل AI on Device دون اتصال تمامًا؟',
            a: 'يقول المطوّر إنه يعمل 100% دون اتصال ولا تغادر البيانات الجهاز. لم تختبر PromptQuorum حركة الشبكة.',
          },
          {
            q: 'ما مدى موثوقية تقييم AI on Device؟',
            a: 'لا يوجد متوسط بعد لقلة التقييمات. تعامل معه على أنه غير مُثبت وراجع الصفحة قبل الشراء.',
          },
          {
            q: 'كم مرة يُحدَّث AI on Device؟',
            a: 'نادرًا: صدر في 2 أكتوبر 2025، ثم الإصدار 1.00.01 في 13 أكتوبر 2025 بملاحظة "Improved prompts to get better results". ولا تحديث بعده، فقد يكون متوقف الصيانة.',
          },
          {
            q: 'كيف يقارن AI on Device بـ Private LLM؟',
            a: 'كلاهما 4.99 دولار لمرة واحدة في المتجر الأمريكي. يقدّم [Private LLM](/ar/power-local-llm/private-llm-review) أكثر من 140 نموذجًا ولا يشترط Apple Intelligence وحُدّث في وقت أقرب. أما AI on Device فيضيف قوالب لنموذج Apple ولم يُحدَّث منذ 13 أكتوبر 2025.',
          },
          {
            q: 'هل يعمل Apple Intelligence على Mac دون اتصال؟',
            a: 'جزئيًا. [تقول Apple](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac) إن نماذجها تعمل بالكامل على الجهاز في حالات كثيرة، وقد تُرسل الطلبات الأعقد إلى Private Cloud Compute وتحتاج إلى اتصال. ولا تعدّد الصفحة ما يعمل دون اتصال. للتحقق أوقف Wi-Fi وجرّب.',
          },
          {
            q: 'ماذا لو لم يتوفر Apple Intelligence في بلدي؟',
            a: 'لا يعمل على كل جهاز. [تذكر Apple](https://support.apple.com/en-us/121115) أنه لا يعمل حاليًا على الأجهزة المشتراة في البر الرئيسي للصين، والتطبيق يعتمد عليه رغم إدراجه في المتجر الصيني.',
          },
          {
            q: 'هل AI on Device هو نفسه On-Device AI؟',
            a: 'لا. [On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890) تطبيق آخر للمطوّر Zijie Deng بنماذج قابلة للتنزيل وسحابية. لم تختبره PromptQuorum.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم النهائي',
        content:
          'فكرة AI on Device رخيصة وبسيطة: قوالب موجّهات للنموذج الذي تضعه Apple أصلًا في iPhone أو Mac، بدفعة واحدة 4.99 دولار (19.99 ريال). حدوده واضحة: يتطلب Apple Intelligence، ولا يتيح اختيار النموذج، ولا متوسط تقييم له، ولم يُحدَّث منذ 13 أكتوبر 2025 فقد يكون متوقف الصيانة. اشترِه فقط إذا كان عتادك متوافقًا وتريد هذه القوالب وتقبل المخاطرة. وإلا فابدأ بـ [Private LLM](/ar/power-local-llm/private-llm-review) أو [PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) أو [Noema](/ar/power-local-llm/noema-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[AI on Device في App Store](https://apps.apple.com/sa/app/ai-on-device/id6753206463): السعر والمتطلبات والوصف وملصق الخصوصية وسجل الإصدارات.',
          '[Apple: الأجهزة التي تدعم Apple Intelligence](https://support.apple.com/en-us/121115)',
          '[Apple: ‏Apple Intelligence والخصوصية على Mac](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[أبحاث Apple للتعلم الآلي: نماذج 2025](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[أبحاث Apple للتعلم الآلي: الجيل الثالث](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[سياسة خصوصية المطوّر وشروطه](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[أسعار Enclave AI](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Private LLM](/ar/power-local-llm/private-llm-review) — بديل مدفوع بمكتبة مختارة، بلا شرط Apple Intelligence وبسجل إصدارات أطول.',
          '[مراجعة PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — بديل مجاني ومفتوح المصدر ومتوافق على نطاق واسع.',
          '[مراجعة Noema](/ar/power-local-llm/noema-review) — بديل مجاني بخمس صيغ ومكتبة نماذج قابلة للتبديل.',
          '[مراجعة Enclave AI](/ar/power-local-llm/enclave-ai-review) — تطبيق ذكاء اصطناعي آخر يعمل على الجهاز للمقارنة.',
          '[الدليل الكامل لبرامج نماذج اللغة المحلية](/ar/directory) — دليل أوسع لأدوات نماذج اللغة المحلية عبر جميع المنصات.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-09-12',
    dateModified: '2026-12-13',
    next_refresh_due: '2027-03-12',
    designSkin: 'hub',
    theme: 'Mobile & Edge LLMs',
    heroImage: '/images/ai-on-device-review-hero-ko.webp',
    title: 'AI on Device 리뷰: Apple Intelligence 전용 4.99달러 앱',
    seoTitle: 'AI on Device 리뷰: Apple Intelligence 오프라인 AI',
    intro:
      'AI on Device는 독립 개발자 Eduardo Dominguez Menendez가 만든 iPhone·Mac용 일회성 유료 앱으로, 미국 가격은 4.99달러(한국 App Store 7,700원)이며 [App Store](https://apps.apple.com/kr/app/ai-on-device/id6753206463)에 ID 6753206463으로 등록되어 있습니다. 자체 언어 모델은 없습니다. 556KB 크기의 이 앱은 Apple Intelligence가 iOS와 macOS에 이미 제공하는 모델을 사용하며, 개발자는 이를 30억 매개변수, 2비트 정밀도라고 설명합니다. 따라서 iOS 26.0 또는 macOS 26.0 이상의 Apple Intelligence 호환 기기가 필요합니다. 2025년 10월 2일 출시되었고 유일한 업데이트인 1.00.01 버전은 2025년 10월 13일자입니다. App Store에는 아직 평가가 너무 적어 별점 평균이 없습니다. 이 리뷰는 두 가지를 중요한 유의점으로 봅니다.',
    metaDescription:
      'AI on Device 리뷰: iPhone/Mac용 4.99달러(일회성 구매) 앱으로 오프라인에서 3B, 2비트 모델을 실행합니다. Apple Intelligence 호환 기기(iOS/macOS 26+) 필요. 평가 수와 업데이트 이력에 대한 솔직한 검토.',
    twitterDescription:
      'AI on Device 리뷰: iPhone/Mac용 4.99달러(일회성 구매) 앱으로 2비트 양자화된 3B 모델을 완전히 오프라인으로 실행 — 단, Apple Intelligence 호환 하드웨어에서만 가능하며 별점 평균을 표시하기에는 평가 수가 너무 적습니다.',
    audience:
      'Apple Intelligence 호환 iPhone과 Mac을 보유한 독자가 Private LLM, PocketPal AI, Noema 같은 더 확립되었거나 무료인 대안과 비교하여 독립 개발자의 유료 오프라인 AI 앱을 평가 — 하드웨어 요구 사항, 가격, 고정 모델, 낮은 평가 수에 대한 유보 사항을 다룹니다.',
    readTime: '9분 소요',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'AI on Device review',
    targetKeywords: [
      'ai on device review',
      'ai on device app iphone',
      'ai on device apple intelligence',
      'ai on device eduardo dominguez',
      'offline ai app apple intelligence requirement',
      'ai on device vs private llm',
      '3b 2-bit model iphone app',
      'best paid offline ai app for iphone',
    ],
    current_models_mentioned: ['AI on Device 3B (2-bit)'],
    current_hardware_mentioned: ['iPhone(Apple Intelligence 호환)', 'Mac(Apple Intelligence 호환, macOS 26+)'],
    leadAnswerBlock:
      '**경고: AI on Device는 2025년 10월 13일(버전 1.00.01) 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 의존하기 전에 사용 중인 기기에서 작동하는지 확인하세요.** 독립 개발자 Eduardo Dominguez Menendez의 iPhone·Mac용 일회성 유료 앱(미국 4.99달러, 한국 7,700원)으로, Apple의 온디바이스 모델에 프롬프트 템플릿을 더합니다. iOS 26.0 또는 macOS 26.0 이상의 Apple Intelligence 호환 기기가 필요하며 [App Store](https://apps.apple.com/kr/app/ai-on-device/id6753206463)에는 평가가 적어 별점 평균이 없습니다. [Private LLM](/ko/power-local-llm/private-llm-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Noema](/ko/power-local-llm/noema-review)와 비교해 보세요.',
    quickAnswerTop: {
      en: {
        question: 'Is AI on Device worth $4.99 for offline AI on iPhone?',
        answer:
          'Only if your iPhone or Mac supports Apple Intelligence (iOS 26.0 / macOS 26.0 or later) and you want ready-made prompt templates for Apple\'s own on-device model. The app has had no update since October 13, 2025, and too few ratings for a star average, so treat it as possibly unmaintained.',
        bullets: [
          '$4.99 one-time purchase on the US App Store — no subscription and no usage quotas.',
          'Requires Apple Intelligence: iOS 26.0 or macOS 26.0 or later on a compatible device.',
          'Uses the model built into iOS and macOS; the developer states 3 billion parameters at 2-bit precision.',
          'The developer states that no data leaves the device and none is collected.',
          'No update since October 13, 2025 (version 1.00.01): possibly unmaintained.',
          'Too few ratings on the App Store for a star average.',
        ],
        updatedDate: '2026-12-13',
      },
      ko: {
        question: 'iPhone 오프라인 AI용으로 AI on Device에 4.99달러를 쓸 가치가 있나요?',
        answer:
          'iPhone이나 Mac이 Apple Intelligence를 지원하고(iOS 26.0/macOS 26.0 이상) Apple 온디바이스 모델용 기성 템플릿을 원할 때만 그렇습니다. 2025년 10월 13일 이후 업데이트가 없고 평가도 적으므로 유지보수가 중단되었을 수 있다고 보세요.',
        bullets: [
          '미국 4.99달러(한국 7,700원) 일회성 구매, 구독과 사용량 한도 없음.',
          'Apple Intelligence 필요: 호환 기기의 iOS 26.0 또는 macOS 26.0 이상.',
          'iOS와 macOS에 내장된 모델 사용. 개발자 설명은 30억 매개변수, 2비트.',
          '개발자는 데이터가 기기를 벗어나지 않고 수집되지 않는다고 밝힙니다.',
          '2025년 10월 13일(1.00.01) 이후 업데이트 없음: 유지보수 중단 가능성.',
          'App Store 평가가 적어 별점 평균 없음.',
        ],
        updatedDate: '2026-12-13',
      },
      de: {
        question: 'Lohnt sich AI on Device für 4,99 $ für Offline-KI auf dem iPhone?',
        answer:
          'Nur wenn Ihr iPhone oder Mac Apple Intelligence unterstützt (iOS 26.0 / macOS 26.0 oder neuer) und Sie fertige Prompt-Vorlagen für Apples eigenes On-Device-Modell möchten. Die App hat seit dem 13. Oktober 2025 kein Update erhalten und hat zu wenige Bewertungen für einen Sternedurchschnitt; behandeln Sie sie als möglicherweise nicht mehr gepflegt.',
        bullets: [
          'Einmalkauf für 4,99 $ im US-App-Store (5,99 € in Deutschland) – kein Abo, keine Nutzungskontingente.',
          'Erfordert Apple Intelligence: iOS 26.0 oder macOS 26.0 oder neuer auf einem kompatiblen Gerät.',
          'Nutzt das in iOS und macOS integrierte Modell; laut Entwickler 3 Milliarden Parameter, 2 Bit.',
          'Laut Entwickler verlassen keine Daten das Gerät und es werden keine gesammelt.',
          'Kein Update seit dem 13. Oktober 2025 (Version 1.00.01): möglicherweise nicht mehr gepflegt.',
          'Zu wenige Bewertungen im App Store für einen Sternedurchschnitt.',
        ],
        updatedDate: '2026-12-13',
      },
      fr: {
        question: 'AI on Device vaut-elle 4,99 $ pour une IA hors ligne sur iPhone ?',
        answer:
          'Seulement si votre iPhone ou Mac prend en charge Apple Intelligence (iOS 26.0 / macOS 26.0 ou version ultérieure) et si vous voulez des modèles de prompts prêts à l\'emploi pour le modèle embarqué d\'Apple. L\'application n\'a pas été mise à jour depuis le 13 octobre 2025 et compte trop peu d\'avis : considérez-la comme peut-être abandonnée.',
        bullets: [
          'Achat unique de 4,99 $ aux États-Unis (5,99 € en France) – sans abonnement ni quota.',
          'Exige Apple Intelligence : iOS 26.0 ou macOS 26.0 minimum sur un appareil compatible.',
          'Utilise le modèle intégré à iOS et macOS ; selon le développeur, 3 milliards de paramètres en 2 bits.',
          'Selon le développeur, aucune donnée ne quitte l\'appareil ni n\'est collectée.',
          'Aucune mise à jour depuis le 13 octobre 2025 (version 1.00.01) : peut-être abandonnée.',
          'Trop peu d\'avis sur l\'App Store pour une note moyenne.',
        ],
        updatedDate: '2026-12-13',
      },
      es: {
        question: '¿Vale la pena AI on Device por 4,99 $ para IA sin conexión en iPhone?',
        answer:
          'Solo si tu iPhone o Mac es compatible con Apple Intelligence (iOS 26.0 / macOS 26.0 o posterior) y quieres plantillas de prompts listas para el modelo local de Apple. La app no se actualiza desde el 13 de octubre de 2025 y tiene muy pocas valoraciones, así que trátala como posiblemente abandonada.',
        bullets: [
          'Compra única de 4,99 $ en EE. UU. (5,99 € en España), sin suscripción ni cuotas.',
          'Requiere Apple Intelligence: iOS 26.0 o macOS 26.0 o posterior en un dispositivo compatible.',
          'Usa el modelo integrado en iOS y macOS; según el desarrollador, 3.000 millones de parámetros a 2 bits.',
          'Según el desarrollador, ningún dato sale del dispositivo ni se recopila.',
          'Sin actualizaciones desde el 13 de octubre de 2025 (versión 1.00.01): quizá abandonada.',
          'Muy pocas valoraciones en la App Store para una media.',
        ],
        updatedDate: '2026-12-13',
      },
      pt: {
        question: 'O AI on Device vale US$ 4,99 para IA offline no iPhone?',
        answer:
          'Só se o seu iPhone ou Mac for compatível com Apple Intelligence (iOS 26.0 / macOS 26.0 ou posterior) e você quiser modelos de prompt prontos para o modelo local da Apple. O app não é atualizado desde 13 de outubro de 2025 e tem poucas avaliações, então trate-o como possivelmente abandonado.',
        bullets: [
          'Compra única de US$ 4,99 nos EUA (R$ 29,90 no Brasil), sem assinatura e sem cotas.',
          'Requer Apple Intelligence: iOS 26.0 ou macOS 26.0 ou posterior em aparelho compatível.',
          'Usa o modelo embutido no iOS e no macOS; segundo o desenvolvedor, 3 bilhões de parâmetros em 2 bits.',
          'Segundo o desenvolvedor, nenhum dado sai do aparelho nem é coletado.',
          'Sem atualização desde 13 de outubro de 2025 (versão 1.00.01): talvez abandonado.',
          'Avaliações insuficientes na App Store para uma média.',
        ],
        updatedDate: '2026-12-13',
      },
      ja: {
        question: 'AI on Deviceは、iPhoneのオフラインAIに4.99ドル払う価値がありますか?',
        answer:
          'iPhoneまたはMacがApple Intelligence対応(iOS 26.0/macOS 26.0以降)で、Apple自身のオンデバイスモデル向けの定型テンプレートが欲しい場合に限ります。2025年10月13日以降更新がなく、評価件数も少ないため、保守が止まっている可能性を前提にしてください。',
        bullets: [
          '米国で4.99ドル(日本800円)の買い切り。サブスクリプションも利用枠もありません。',
          'Apple Intelligenceが必須:対応端末のiOS 26.0またはmacOS 26.0以降。',
          'iOSとmacOS内蔵のモデルを使用。開発者によると30億パラメータ、2ビット。',
          '開発者は、データは端末外に出ず収集もしないと述べています。',
          '2025年10月13日(1.00.01)以降更新なし。保守されていない可能性があります。',
          'App Storeの評価件数が少なく、星の平均はありません。',
        ],
        updatedDate: '2026-12-13',
      },
      zh: {
        question: '为 iPhone 上的离线 AI 花 4.99 美元买 AI on Device 值得吗?',
        answer:
          '只有当你的 iPhone 或 Mac 支持 Apple Intelligence(iOS 26.0 / macOS 26.0 及以上),并且想要针对 Apple 端侧模型的现成提示词模板时才值得。该应用自 2025 年 10 月 13 日起未更新,评价也太少,请按可能已停止维护来看待。',
        bullets: [
          '美国区一次性 4.99 美元(中国区 38 元),无订阅、无用量配额。',
          '需要 Apple Intelligence:兼容设备且 iOS 26.0 或 macOS 26.0 及以上。',
          '使用 iOS 和 macOS 内置模型;开发者称为 30 亿参数、2 位精度。',
          '开发者称数据不离开设备,也不收集任何数据。',
          '自 2025 年 10 月 13 日(1.00.01)后未更新:可能已无人维护。',
          'App Store 评价太少,没有星级平均分。',
        ],
        updatedDate: '2026-12-13',
      },
      ar: {
        question: 'هل يستحق AI on Device مبلغ 4.99 دولار للذكاء الاصطناعي دون اتصال على iPhone؟',
        answer:
          'فقط إذا كان جهاز iPhone أو Mac يدعم Apple Intelligence (iOS 26.0 / macOS 26.0 أو أحدث) وكنت تريد قوالب جاهزة لنموذج Apple المحلي. لم يُحدَّث التطبيق منذ 13 أكتوبر 2025 وتقييماته قليلة، فتعامل معه على أنه ربما متوقف الصيانة.',
        bullets: [
          'شراء لمرة واحدة بـ4.99 دولار (19.99 ريال في السعودية) دون اشتراك أو حصص.',
          'يتطلب Apple Intelligence: ‏iOS 26.0 أو macOS 26.0 أو أحدث على جهاز متوافق.',
          'يستخدم النموذج المدمج في iOS وmacOS؛ يقول المطوّر إنه 3 مليارات معامل بدقة 2 بت.',
          'يقول المطوّر إن البيانات لا تغادر الجهاز ولا تُجمع.',
          'لا تحديث منذ 13 أكتوبر 2025 (الإصدار 1.00.01): ربما متوقف الصيانة.',
          'تقييمات قليلة في المتجر لا تكفي لمتوسط.',
        ],
        updatedDate: '2026-12-13',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'AI on Device란', anchor: 'what-is-ai-on-device' },
      { label: '시작하는 방법', anchor: 'how-to-get-started' },
      { label: 'Apple Intelligence 요구 사항', anchor: 'apple-intelligence-requirement' },
      { label: '모델: Apple의 온디바이스 모델', anchor: 'the-model' },
      { label: '가격', anchor: 'pricing' },
      { label: '개인정보 보호', anchor: 'privacy' },
      { label: '장단점: 이점 대 제한 사항', anchor: 'tradeoffs' },
      { label: 'AI on Device 대 대안', anchor: 'vs-alternatives' },
      { label: 'AI on Device를 사용해야 하는 사람', anchor: 'who-should-use' },
      { label: 'AI on Device를 사용하지 말아야 하는 사람', anchor: 'who-should-not-use' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '평결', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'AI on Device는 Apple 내장 온디바이스 모델에 프롬프트 템플릿을 더하는 Eduardo Dominguez Menendez의 일회성 유료 iPhone/Mac 앱(4.99달러)으로, Apple Intelligence(iOS 26.0/macOS 26.0 이상)가 필요하며 2025년 10월 13일 이후 업데이트가 없습니다.',
          },
          {
            type: 'plain-terms',
            text: '템플릿을 채우면 Apple이 iPhone이나 Mac에 이미 넣어 둔 AI가 인터넷 없이 결과를 작성합니다. 4.99달러(한국 7,700원)를 한 번 냅니다. Apple Intelligence를 지원하지 않는 기기에서는 실행되지 않으며, 1년 넘게 업데이트되지 않았습니다.',
          },
        ],
        items: [
          '가격: [미국 4.99달러 일회성 구매](https://apps.apple.com/kr/app/ai-on-device/id6753206463), 한국 7,700원. 구독이나 앱 내 구입 표시 없음.',
          '하드웨어: iOS 26.0 또는 macOS 26.0 이상의 Apple Intelligence 호환 기기만.',
          '플랫폼: 스토어에는 iPhone과 Mac이 표시됨. Android, Windows, Linux 버전 없음.',
          '모델: 동봉 없음. Apple 온디바이스 모델 사용(개발자 설명: 30억, 2비트).',
          '개인정보: 개발자는 데이터가 기기를 벗어나지 않고 분석 기능이 없다고 밝힘.',
          '개발자: 독립 개발자 [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661).',
          '앱 마지막 업데이트: 2025년 10월 13일(1.00.01 버전).',
          '평점: 평가가 적어 평균 없음.',
        ],
        callouts: [
          { type: 'warning', text: '2025년 10월 13일 이후 6개월 넘게 업데이트가 없습니다. 유지보수가 중단되었을 수 있으므로, 의존하기 전에 사용 중인 iOS 또는 macOS 버전에서 작동하는지 확인하세요.' },
        ],
      },
      whatIsAiOnDevice: {
        id: 'what-is-ai-on-device',
        title: 'AI on Device란',
        content: [
          '**AI on Device는 iOS와 macOS에 내장된 언어 모델에 프롬프트 템플릿을 전달하는 네이티브 Apple 앱으로, 자체 서버가 없습니다.** [App Store](https://apps.apple.com/kr/app/ai-on-device/id6753206463)에 ID 6753206463으로 등록되어 있고 독립 개발자 [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)가 게시했습니다.',
          '스토어 설명은 모델이 이미 iOS에 있어 앱 크기가 늘지 않으며, 2025년 9월에 2비트로 양자화한 30억 매개변수 모델을 사용했다고 말합니다. 이는 [Apple이 공개한 2025년 온디바이스 모델 정보](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)와 일치합니다. 인터페이스는 영어만 지원합니다.',
          'Apple은 2026년 6월 [3세대 파운데이션 모델](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)을 발표했으므로, 앱이 쓰는 모델은 OS 버전과 기기에 따라 다를 수 있습니다. PromptQuorum은 iOS 27이나 macOS 27에서 어떤 모델을 호출하는지, 출력 품질도 테스트하지 않았습니다.',
        ],
      },
      howToGetStarted: {
        id: 'how-to-get-started',
        title: '시작하는 방법',
        content: [
          '**결제 전에 기기가 Apple Intelligence를 지원하는지 확인하세요. 지원하지 않으면 작동하지 않습니다.**',
        ],
        numberedItems: [
          {
            title: '먼저 Apple Intelligence 호환성 확인',
            whyItMatters: '[Apple의 지원 목록](https://support.apple.com/en-us/121115)에는 iPhone 15 Pro와 Pro Max, iPhone 16 이상, M1 이상 Mac 또는 MacBook Neo가 있습니다. Apple은 중국 본토에서 구입한 기기에서는 현재 Apple Intelligence가 작동하지 않는다고도 밝힙니다.',
          },
          {
            title: 'iOS 26.0 / macOS 26.0 이상으로 업데이트',
            whyItMatters: '스토어 기준 최소 요구사항은 iPhone iOS 26.0, Mac macOS 26.0입니다. Apple Intelligence는 모델용 저장 공간도 필요합니다.',
          },
          {
            title: '앱 구매 및 다운로드',
            whyItMatters: '[App Store에서 AI on Device](https://apps.apple.com/kr/app/ai-on-device/id6753206463)를 4.99달러(한국 7,700원) 한 번 결제로 받습니다. 무료 체험 표시가 없으므로 1단계 확인이 중요합니다.',
          },
          {
            title: '내장된 프롬프트 템플릿 사용',
            whyItMatters: '빈 채팅창에 프롬프트를 쓰는 대신 템플릿을 고르고 항목을 채웁니다.',
          },
          {
            title: '오프라인으로 사용',
            whyItMatters: '개발자는 인터넷이 필요 없다고 말합니다. 모델 라이브러리는 없고 모델은 운영체제에 포함됩니다.',
          },
        ],
        note: 'Apple은 지원 기기 목록을 갱신합니다. 구매 전 정확한 기종을 확인하세요.',
      },
      appleIntelligenceRequirement: {
        id: 'apple-intelligence-requirement',
        title: 'Apple Intelligence 요구 사항',
        content: [
          '**AI on Device는 iOS 26.0 또는 macOS 26.0 이상의 Apple Intelligence 호환 기기에서만 작동합니다.** 앱이 Apple 모델에 의존하므로 스토어는 대문자로 필수 조건이라고 명시합니다.',
          '따라서 iPhone 15 Pro보다 오래된 모든 iPhone과 Pro가 아닌 iPhone 15는 제외됩니다. [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review) 같은 앱은 내려받은 모델 파일을 iPhone이나 Android에서 실행합니다.',
          '결제 전에 [Apple 호환 목록](https://support.apple.com/en-us/121115)에서 기기를 확인하세요.',
        ],
      },
      theModel: {
        id: 'the-model',
        title: '모델: Apple의 온디바이스 모델',
        itemHeadings: true,
        content: [
          '**AI on Device는 자체 모델 없이 Apple의 온디바이스 모델을 사용하며, 다른 모델로 바꿀 수 없습니다.** 여기서 비교하는 다른 앱 대부분은 여러 모델을 내려받아 전환할 수 있습니다.',
        ],
        columns: ['속성', 'App Store 목록의 명시 내용', '중요한 이유'],
        rows: [
          {
            '속성': '매개변수 수',
            'App Store 목록의 명시 내용': '30억 (개발자, 2025년 9월)',
            '중요한 이유': '많은 데스크톱급 LLM보다 작으며 휴대폰과 노트북용입니다.',
          },
          {
            '속성': '양자화',
            'App Store 목록의 명시 내용': '2비트 정밀도로 완전 양자화',
            '중요한 이유': 'Apple은 2025년 모델이 2비트에서도 품질을 유지하도록 학습했다고 합니다. PromptQuorum은 미검증입니다.',
          },
          {
            '속성': '모델 선택',
            'App Store 목록의 명시 내용': '모델은 이미 iOS에 있음',
            '중요한 이유': '모델 선택 불가. 여러 모델은 [Private LLM](/ko/power-local-llm/private-llm-review)이나 [Noema](/ko/power-local-llm/noema-review).',
          },
        ],
        note: '개발자와 Apple이 밝힌 사양이며 독립 테스트가 아닙니다. PromptQuorum은 이 앱의 출력 품질을 테스트하지 않았습니다.',
      },
      pricing: {
        id: 'pricing',
        title: '가격',
        content: [
          '**AI on Device는 한국 App Store에서 7,700원(미국 4.99달러) 일회성 구매이며 구독과 사용 요금이 없습니다.** 2026년 12월 13일 기준 다른 가격: 5.99유로(독일, 프랑스, 스페인), 29.90헤알(브라질), 800엔(일본), 38위안(중국), 19.99사우디 리얄(사우디아라비아).',
          '스토어는 사용량별 요금과 한도가 없다고 설명합니다. Apple의 모델은 추가 비용 없이 운영체제의 일부입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '개인정보 보호',
        content: [
          '**개발자는 데이터가 기기를 벗어나지 않으며 앱이 아무것도 수집하지 않는다고 밝힙니다.**',
        ],
        items: [
          '**App Store 개인정보 라벨: 데이터를 수집하지 않음.** 개발자의 신고이며 Apple은 검증하지 않았다고 밝힙니다.',
          '**개인정보 처리방침.** [개발자 정책](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)에 따르면 모든 기능이 기기에서 실행되고 분석 도구가 없습니다.',
          '**독립 감사 없음.** PromptQuorum은 앱의 네트워크 트래픽을 테스트하지 않았습니다.',
        ],
      },
      tradeOffs: {
        id: 'tradeoffs',
        itemHeadings: true,
        title: '장단점: 이점 대 제한 사항',
        columns: ['이점', '실제 사용에서 의미하는 것', '제한 사항 / 유보'],
        rows: [
          {
            '이점': '4.99달러 일회성 결제',
            '실제 사용에서 의미하는 것': '관리할 구독, 사용량 측정, 한도가 없습니다.',
            '제한 사항 / 유보': '호환 기기가 필요합니다. 결제 전에 확인하세요.',
          },
          {
            '이점': '완전한 오프라인 추론',
            '실제 사용에서 의미하는 것': 'Apple 모델이 인터넷 없이 기기에서 실행됩니다.',
            '제한 사항 / 유보': '개발자 설명에 근거하며 독립 감사는 아닙니다.',
          },
          {
            '이점': '추가 모델 다운로드 없음',
            '실제 사용에서 의미하는 것': '556KB 앱은 시스템에 이미 있는 모델을 활용합니다.',
            '제한 사항 / 유보': '모델은 OS 업데이트로 바뀔 수 있고 사용자가 제어할 수 없습니다.',
          },
          {
            '이점': '간단한 템플릿 기반 프롬프트 생성',
            '실제 사용에서 의미하는 것': '처음부터 쓰기 싫다면 템플릿이 도움이 됩니다.',
            '제한 사항 / 유보': '[Private LLM](/ko/power-local-llm/private-llm-review)이나 [Noema](/ko/power-local-llm/noema-review)와 달리 모델 라이브러리가 없습니다.',
          },
          {
            '이점': '해당 없음',
            '실제 사용에서 의미하는 것': '해당 없음',
            '제한 사항 / 유보': 'Apple Intelligence 조건으로 많은 구형 iPhone이 제외됩니다.',
          },
          {
            '이점': '해당 없음',
            '실제 사용에서 의미하는 것': '해당 없음',
            '제한 사항 / 유보': '2025년 10월 13일 이후 업데이트가 없고 평가도 부족합니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'AI on Device 대 대안',
        columns: ['앱', '플랫폼', '가격', '모델 유연성', '핵심 차이'],
        rows: [
          {
            '앱': 'AI on Device',
            '플랫폼': 'Apple Intelligence 지원 iPhone/Mac',
            '가격': '4.99달러 일회성',
            '모델 유연성': 'Apple 온디바이스 모델만',
            '핵심 차이': '템플릿 제공, 2025년 10월 13일 이후 업데이트 없음',
          },
          {
            '앱': '[Private LLM](/ko/power-local-llm/private-llm-review)',
            '플랫폼': 'iPhone/iPad/Mac(Apple 전용)',
            '가격': '4.99달러 일회성',
            '모델 유연성': '140개 이상의 선별 모델, OmniQuant/GPTQ 양자화',
            '핵심 차이': 'Apple Intelligence 불필요, 2023년 6월부터 출시',
          },
          {
            '앱': '[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)',
            '플랫폼': 'iPhone, iPad, Android',
            '가격': '무료, 오픈소스',
            '모델 유연성': 'Hugging Face 등에서 사용자가 확보한 모든 GGUF 파일',
            '핵심 차이': '무료 오픈소스, 모델은 직접 다운로드',
          },
          {
            '앱': '[Noema](/ko/power-local-llm/noema-review)',
            '플랫폼': 'iPhone/iPad/Mac/Vision Pro(Apple 전용)',
            '가격': '무료',
            '모델 유연성': '5가지 형식: GGUF, MLX, ExecuTorch, Core ML, Apple Foundation Models',
            '핵심 차이': '교체 가능한 모델 라이브러리를 갖춘 무료 앱, 고정된 유료 모델 하나와 대조적',
          },
          {
            '앱': '[Enclave AI](/ko/power-local-llm/enclave-ai-review)',
            '플랫폼': 'iPhone, iPad, Mac, Apple Vision, 버전 27 필요',
            '가격': '무료, Pro 월 9.99달러',
            '모델 유연성': '로컬 모델, Pro는 클라우드 추가',
            '핵심 차이': 'Pro 클라우드 요청은 기기 밖으로 전송',
          },
        ],
        note: '다른 앱의 가격과 기능은 2026년 12월 13일 스토어나 공식 사이트에서 확인했습니다. 바뀔 수 있으니 결정 전에 다시 확인하세요.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'AI on Device를 사용해야 하는 사람',
        items: [
          '**Apple Intelligence 호환 iPhone이나 Mac 소유자.** 없으면 작동하지 않습니다.',
          '**유지보수가 중단되었을 수 있고 평점 평균도 없는 앱에 4.99달러를 낼 수 있는 사람.**',
          '**모델을 고르고 내려받지 않고 Apple 내장 모델용 템플릿을 원하는 사람.**',
          '**구독보다 일회성 결제를 선호하는 사람.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'AI on Device를 사용하지 말아야 하는 사람',
        items: [
          '**Apple Intelligence 미지원 기기 사용자.** 작동하지 않으니 결제 전에 확인하세요.',
          '**모델을 고르고 싶은 사람.** [Private LLM](/ko/power-local-llm/private-llm-review)은 140개 이상, [Noema](/ko/power-local-llm/noema-review)는 여러 형식을 지원합니다.',
          '**관리가 이어지고 이력이 있는 앱이 필요한 사람.** [Private LLM](/ko/power-local-llm/private-llm-review)이나 [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)를 보세요.',
          '**무료를 원하는 사람.** [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)와 [Noema](/ko/power-local-llm/noema-review)는 무료입니다.',
          '**Android, Windows, Linux 사용자.** 스토어는 iPhone과 Mac만 다룹니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AI on Device 가격은 얼마인가요?',
            a: 'AI on Device는 [일회성 구매](https://apps.apple.com/kr/app/ai-on-device/id6753206463)입니다. 한국 App Store 7,700원, 미국 4.99달러이며 2026년 12월 13일에 확인했습니다. 구독과 한도가 없습니다.',
          },
          {
            q: '내 iPhone에서 작동하나요?',
            a: 'Apple Intelligence를 지원하고 iOS 26.0 이상이어야 합니다. [Apple](https://support.apple.com/en-us/121115)에 따르면 iPhone 15 Pro, 15 Pro Max, iPhone 16 이상입니다.',
          },
          {
            q: '어떤 모델을 사용하나요?',
            a: '기기의 Apple Intelligence가 제공하는 모델입니다. 개발자에 따르면 2025년 9월에는 30억 매개변수 2비트 모델이었습니다. 모델 선택이나 별도 다운로드는 없습니다.',
          },
          {
            q: 'Android나 iPad 버전이 있나요?',
            a: 'Android 버전은 없습니다. 스토어에는 iPhone과 Mac만 있고 iPad 버전은 없습니다.',
          },
          {
            q: '누가 개발하나요?',
            a: '독립 개발자 [Eduardo Dominguez Menendez](https://apps.apple.com/us/developer/eduardo-dominguez-menendez/id1697629661)입니다. 서비스 약관의 준거법은 스페인법입니다.',
          },
          {
            q: '완전히 오프라인으로 작동하나요?',
            a: '개발자는 100% 오프라인이며 데이터가 기기를 벗어나지 않는다고 말합니다. PromptQuorum은 트래픽을 테스트하지 않았습니다.',
          },
          {
            q: 'App Store 평점은 믿을 만한가요?',
            a: '아직 평균이 없습니다. 평가 수가 적기 때문입니다. 검증되지 않은 앱으로 보고 구매 전 다시 확인하세요.',
          },
          {
            q: '얼마나 자주 업데이트되나요?',
            a: '드뭅니다. 2025년 10월 2일 출시 후 10월 13일 1.00.01 버전("Improved prompts to get better results")이 나왔고 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다.',
          },
          {
            q: 'Private LLM과 어떻게 다른가요?',
            a: '미국에서는 둘 다 4.99달러 일회성입니다. [Private LLM](/ko/power-local-llm/private-llm-review)은 140개 이상의 모델을 제공하고 Apple Intelligence가 필요 없으며 더 최근까지 업데이트되었습니다. AI on Device는 Apple 모델에 템플릿을 더한 앱으로 2025년 10월 13일 이후 업데이트가 없습니다.',
          },
          {
            q: 'Mac의 Apple Intelligence는 오프라인에서 되나요?',
            a: '일부는 됩니다. [Apple에 따르면](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac) 많은 경우 모델이 기기에서 전부 실행되지만, 복잡한 요청은 Private Cloud Compute로 갈 수 있어 연결이 필요합니다. 어떤 기능이 오프라인인지는 나열되어 있지 않습니다. Wi-Fi를 끄고 시험해 보세요.',
          },
          {
            q: '내 지역에서 Apple Intelligence를 못 쓰면 어떻게 되나요?',
            a: '기기에 따라 사용할 수 없습니다. [Apple은](https://support.apple.com/en-us/121115) 중국 본토에서 구입한 기기에서 현재 작동하지 않는다고 밝힙니다. 중국 App Store에 있어도 앱은 이 기능에 의존합니다.',
          },
          {
            q: 'On-Device AI와 같은 앱인가요?',
            a: '아닙니다. [On-Device AI](https://apps.apple.com/us/app/on-device-ai-tts-stt-agent/id6497060890)는 개발자 Zijie Deng의 다른 앱으로 다운로드 및 클라우드 모델을 제공합니다. PromptQuorum은 테스트하지 않았습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '평결',
        content:
          'AI on Device는 Apple이 iPhone이나 Mac에 이미 넣은 모델용 프롬프트 템플릿을 4.99달러(한국 7,700원) 한 번에 제공하는 저렴하고 단순한 앱입니다. 한계는 분명합니다. Apple Intelligence가 필수이고 모델 선택이 없으며 평점 평균이 없고 2025년 10월 13일 이후 업데이트가 없어 유지보수가 중단되었을 수 있습니다. 호환 기기가 있고 템플릿이 필요하며 위험을 감수할 때만 구매하세요. 그렇지 않다면 [Private LLM](/ko/power-local-llm/private-llm-review), [PocketPal AI](/ko/power-local-llm/pocketpal-ai-review), [Noema](/ko/power-local-llm/noema-review)부터 보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[App Store의 AI on Device](https://apps.apple.com/kr/app/ai-on-device/id6753206463) — 가격, 요구사항, 설명, 개인정보 라벨, 버전 기록.',
          '[Apple: Apple Intelligence 지원 기기](https://support.apple.com/en-us/121115)',
          '[Apple: Mac의 Apple Intelligence와 개인정보](https://support.apple.com/guide/mac-help/mchlfc0d4779/mac)',
          '[Apple 머신러닝 리서치: 2025년 파운데이션 모델](https://machinelearning.apple.com/research/apple-foundation-models-2025-updates)',
          '[Apple 머신러닝 리서치: 3세대 모델](https://machinelearning.apple.com/research/introducing-third-generation-of-apple-foundation-models)',
          '[개발자 개인정보 처리방침 및 약관](https://eduardodevelops.com/ai-on-device-privacy-policy-appstore-and-terms-of-service)',
          '[Enclave AI 가격](https://enclaveai.app/pricing)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Private LLM 리뷰](/ko/power-local-llm/private-llm-review) — Apple Intelligence 요구 사항이 없고 더 긴 출시 이력을 가진 유료 엄선 라이브러리 대안.',
          '[PocketPal AI 리뷰](/ko/power-local-llm/pocketpal-ai-review) — 무료, 오픈소스, 광범위하게 호환되는 대안.',
          '[Noema 리뷰](/ko/power-local-llm/noema-review) — 교체 가능한 모델 라이브러리를 갖춘 무료 5형식 대안.',
          '[Enclave AI 리뷰](/ko/power-local-llm/enclave-ai-review) — 비교를 위한 또 다른 온디바이스 AI 앱.',
          '[전체 로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 모든 플랫폼에 걸친 더 광범위한 로컬 LLM 도구 디렉터리.',
        ],
      },
    },
  },
}
