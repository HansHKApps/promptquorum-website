import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-en.webp',
    title: 'Best Local LLM for a Mac with 32GB Unified Memory in 2026',
    seoTitle: 'Best Local LLM for a 32GB Unified Memory Mac 2026',
    metaDescription: 'Best local LLM for a 32GB unified memory Mac: a 32B model at Q4 (about 18-20GB) with 8GB kept for macOS. Which Macs offer 32GB, and when to go bigger.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Buyers of a 32GB unified memory Mac (Mac mini or MacBook Pro) choosing a model size',
    affiliateDisclosure: true,
    affiliatePage: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>On a 32GB unified memory Mac, the best local LLM is a 32B model — like Qwen3 32B — at Q4 quantization, which needs roughly 18-20GB and, after the 8GB reserved for macOS, leaves roughly 4-6GB for context.</strong> 32GB is a good practical target for 32B Q4 models, not a hard minimum — actual headroom depends on quantization, context length, and what else is running. For anything past 32B, 48GB or 64GB is the better choice. Checked 11 December 2026 on Apple\'s spec pages: 32GB is offered on the M6 Mac mini, the M6 MacBook Pro and the M5 MacBook Air, while the M5 Pro models go from 24GB straight to 48GB.',
    toc: [
      { label: 'Best Pick: 32B Models at Q4', anchor: '#best-pick' },
      { label: 'Which 32GB Mac?', anchor: '#which-mac' },
      { label: '14B vs 32B vs 70B on 32GB', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    quickAnswerTop: {
      en: {
        question: 'What is the best local LLM for a 32GB unified memory Mac?',
        answer: 'Qwen3 32B at Q4 is the best fit for a 32GB unified memory Mac — it needs ~18-20GB, leaving roughly 4-6GB for context once 8GB is reserved for macOS. Buy the Mac for its memory capacity: as checked on 11 December 2026, Apple offers 32GB on the M6 Mac mini, the M6 MacBook Pro and the M5 MacBook Air. The M5 Pro versions skip 32GB and go from 24GB to 48GB.',
        bullets: [
          'A 32B model at Q4_K_M needs roughly 18-20GB — fits on a 32GB Mac with roughly 4-6GB left for context after the 8GB macOS reserve.',
          'Always plan at least 8GB for macOS, so treat ~24GB as the practical usable ceiling, not the full 32GB.',
          'For 70B-class quality, 32GB is too tight at a useful quantization level — look at 48GB or 64GB instead.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Best pick: a 32B model (e.g. Qwen3 32B) at Q4 — needs ~18-20GB, comfortable on 32GB total',
          'Treat ~24GB as the practical usable ceiling — always plan at least 8GB for macOS',
          '70B at Q4 doesn\'t fit comfortably on 32GB — go 48GB+ if that\'s the goal',
          'Buy on unified memory capacity, not chip generation — Apple\'s Mac mini and MacBook Pro lineups both moved chips in 2026',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best Pick: 32B Models at Q4',
        content: [
          '<strong>A 32GB unified memory Mac is a good practical target for 32B-class models at Q4 quantization — the model needs roughly 18-20GB, leaving roughly 4-6GB for the context window and background apps once 8GB is reserved for macOS.</strong> This is the same unified-memory-equals-VRAM logic that applies across all Apple Silicon Macs: there is no separate GPU memory pool to worry about.',
          'Don\'t plan around the full 32GB figure on the spec sheet. Always plan at least 8GB for macOS itself, and background processes can add more. Treat roughly 24GB as the realistic usable ceiling for model plus context, not the advertised 32GB.',
          'A 70B model doesn\'t fit at a useful quantization level on 32GB: it needs about 40GB at Q4. If you specifically need 70B-class quality, look at a 48GB or 64GB unified memory configuration instead — don\'t buy 32GB expecting to run 70B.',
          'Newer models in the same size class are worth trying too: the default downloads of [Qwen3.6 27B](https://ollama.com/library/qwen3.6) and [Gemma 4 31B](https://ollama.com/library/gemma4) are each around 20GB or less in the Ollama library, so they fit the same memory budget with a modest context window.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Check Mac mini 32GB configuration',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Check MacBook Pro 32GB configuration',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: 'Which 32GB Mac?',
        content: [
          '<strong>Mac mini: the value pick.</strong> A 32GB Mac mini is a compact, quiet local AI machine. As checked on 11 December 2026 on [Apple\'s Mac mini spec page](https://www.apple.com/mac-mini/specs/), 32GB is an option on the M6 model; the M5 Pro model goes from 24GB to 48GB or 64GB. Memory is chosen at purchase and cannot be upgraded later.',
          '<strong>MacBook Pro: if you need mobility.</strong> Choose it only if you need to run models away from a desk. [Apple\'s MacBook Pro spec page](https://www.apple.com/macbook-pro/specs/) lists 32GB on the M6 model, while M5 Pro and M5 Max start at other sizes (24GB or 36GB). The [M5 MacBook Air](https://www.apple.com/macbook-air/specs/) can also be configured with 32GB.',
          'Either way, buy for the unified memory figure, not the chip name — a 32GB config running Qwen3 32B performs similarly across recent Apple Silicon generations for this workload.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Check Mac mini 32GB prices',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Check MacBook Pro 32GB prices',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '14B vs 32B vs 70B on 32GB',
        content: [
          'A 14B model at Q4 runs with heavy headroom on 32GB — an easy fit. A 32B model at Q4 is the sweet spot: well-calibrated quantization with minimal quality loss versus full precision, and it uses most of the practical ~24GB ceiling (32GB minus 8GB for macOS), leaving only about 4-6GB for context. A 70B model doesn\'t fit at a useful quantization level (Q4 needs ~40GB); an aggressive Q2_K squeeze is technically possible but trades enough quality that it\'s rarely the better choice over a well-quantized 32B model for precision-sensitive tasks.',
          'Don\'t buy a 32GB Mac specifically to run 70B — if 70B-class quality is the actual goal, a 48GB or 64GB configuration is the right target from the start.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'How much unified memory should I reserve for macOS?',
            a: 'Plan at least 8GB. macOS alone uses roughly 4-6GB on a freshly booted system and more once you open a browser and other apps, so always deduct 8GB from the advertised total. Budget for this when sizing a model — don\'t assume the full advertised unified memory figure is available to the LLM.',
          },
          {
            q: 'Is 32GB unified memory the same as 32GB of VRAM?',
            a: 'Functionally, yes, for LLM sizing purposes. Apple Silicon shares one memory pool between CPU and GPU, so the unified memory figure is the number to compare against a dedicated GPU\'s VRAM capacity.',
          },
          {
            q: 'Should I get 48GB instead of 32GB?',
            a: 'If your budget allows it and you want a comfortable 32B run with more context headroom, or you want to attempt larger models at moderate quantization, 48GB is a meaningful step up. 32GB is a good practical target for 32B-class models, not the ideal amount for everyone.',
          },
          {
            q: 'Mac mini or MacBook Pro for a 32GB local LLM setup?',
            a: 'Mac mini for best value if you don\'t need mobility — same memory capacity at a lower price than an equivalent MacBook Pro. MacBook Pro only if you actually need to run models away from a desk.',
          },
          {
            q: 'Does Ollama or LM Studio handle unified memory better?',
            a: 'Both use Apple\'s Metal backend underneath and manage unified memory similarly. Neither has a meaningful advantage specific to memory management on Apple Silicon.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Is the Mac Mini M4 Good for Local LLMs?](/prompt-bites/mac-mini-m4-local-llm) — the base and Pro configurations compared',
          '[Best Local LLM for a MacBook Air Without an eGPU](/prompt-bites/best-local-llm-macbook-air-no-egpu) — the entry-level Apple Silicon tier',
          '[How Much VRAM for a 70B Model?](/prompt-bites/vram-for-70b-model) — the underlying memory math',
          '[Best GPU Buying Guide for Local LLMs 2026](/power-local-llm/best-gpu-buying-guide-local-llm-2026) — for when you outgrow unified memory and want dedicated VRAM',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-ar.webp',
    title: 'أفضل LLM محلي لجهاز Mac بذاكرة موحدة 32GB في 2026',
    seoTitle: 'أفضل LLM محلي لجهاز Mac بذاكرة موحدة 32GB 2026',
    metaDescription: 'أفضل LLM محلي لجهاز Mac بذاكرة 32GB: نموذج 32B بدقة Q4 (نحو 18-20GB) مع حجز 8GB لنظام macOS. أي أجهزة Mac توفر 32GB، ومتى تحتاج إلى سعة أكبر.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: 'مشترو جهاز Mac بذاكرة موحدة 32GB (Mac mini أو MacBook Pro) الذين يختارون حجم النموذج',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>على جهاز Mac بذاكرة موحدة 32GB، أفضل LLM محلي هو نموذج 32B — مثل Qwen3 32B — بتكميم Q4، الذي يحتاج تقريبًا 18-20GB ويترك بعد حجز 8GB لنظام macOS نحو 4-6GB للسياق.</strong> تُعد 32GB هدفًا عمليًا جيدًا لنماذج 32B بدقة Q4، وليست حدًا أدنى صارمًا — يعتمد الهامش الفعلي المتاح على التكميم وطول السياق وما يعمل بالتوازي على الجهاز. لأي شيء يتجاوز 32B، يُعد 48GB أو 64GB الخيار الأفضل. بحسب صفحات المواصفات لدى آبل بتاريخ 11 ديسمبر 2026، تتوفر 32GB في Mac mini بشريحة M6 وMacBook Pro بشريحة M6 وMacBook Air بشريحة M5، بينما تنتقل طرازات M5 Pro من 24GB مباشرة إلى 48GB.',
    toc: [
      { label: 'أفضل اختيار: نماذج 32B بدقة Q4', anchor: '#best-pick' },
      { label: 'أي جهاز Mac بذاكرة 32GB؟', anchor: '#which-mac' },
      { label: '14B مقابل 32B مقابل 70B على 32GB', anchor: '#comparison' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'ما هو أفضل LLM محلي لجهاز Mac بذاكرة موحدة 32GB؟',
        answer: 'يُعد Qwen3 32B بدقة Q4 الأنسب لجهاز Mac بذاكرة موحدة 32GB — يحتاج ~18-20GB، مع ترك نحو 4-6GB للسياق بعد حجز 8GB لنظام macOS. اختر الجهاز حسب سعة الذاكرة: حتى 11 ديسمبر 2026 تقدم آبل 32GB في Mac mini بشريحة M6 وMacBook Pro بشريحة M6 وMacBook Air بشريحة M5. أما نسخ M5 Pro فلا تتضمن خيار 32GB وتنتقل من 24GB إلى 48GB.',
        bullets: [
          'نموذج 32B بدقة Q4_K_M يحتاج تقريبًا 18-20GB — يستوعب على جهاز Mac بذاكرة 32GB مع بقاء نحو 4-6GB للسياق بعد حجز 8GB لنظام macOS.',
          'خطّط دائمًا لتخصيص 8GB على الأقل لنظام macOS، لذا عامل ~24GB كسقف الاستخدام العملي، وليس الـ32GB الكاملة.',
          'بالنسبة لجودة من فئة 70B، تُعد 32GB ضيقة جدًا عند مستوى تكميم مفيد — انظر إلى 48GB أو 64GB بدلاً من ذلك.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'أفضل اختيار: نموذج 32B (مثل Qwen3 32B) بدقة Q4 — يحتاج ~18-20GB، مريح على 32GB إجمالية',
          'عامل ~24GB كسقف الاستخدام العملي — خصّص دائمًا 8GB على الأقل لنظام macOS',
          'نموذج 70B بدقة Q4 لا يستوعب بشكل مريح على 32GB — انتقل إلى 48GB+ إذا كان ذلك هو الهدف',
          'اشترِ بناءً على سعة الذاكرة الموحدة، وليس جيل الشريحة — انتقلت تشكيلتا Mac mini وMacBook Pro من آبل إلى شرائح جديدة في 2026',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'أفضل اختيار: نماذج 32B بدقة Q4',
        content: [
          '<strong>جهاز Mac بذاكرة موحدة 32GB هدف عملي جيد لنماذج من فئة 32B بتكميم Q4 — يحتاج النموذج تقريبًا 18-20GB، مع ترك نحو 4-6GB لنافذة السياق والتطبيقات الخلفية بعد حجز 8GB لنظام macOS.</strong> هذا نفس منطق "الذاكرة الموحدة تساوي VRAM" المطبّق عبر كل أجهزة Apple Silicon: لا يوجد مجمّع ذاكرة GPU منفصل يدعو للقلق بشأنه.',
          'لا تخطط حول رقم الـ32GB الكامل على ورقة المواصفات. خصّص دائمًا 8GB على الأقل لنظام macOS نفسه، وقد تضيف العمليات الخلفية المزيد. عامل تقريبًا 24GB كسقف واقعي قابل للاستخدام للنموذج بالإضافة إلى السياق، وليس الـ32GB المُعلنة.',
          'لا يستوعب نموذج 70B عند مستوى تكميم مفيد على 32GB: يحتاج حوالي 40GB بدقة Q4. إذا احتجت تحديدًا جودة من فئة 70B، فانظر إلى تكوين ذاكرة موحدة 48GB أو 64GB بدلًا من ذلك — لا تشترِ 32GB متوقعًا تشغيل 70B.',
          'تستحق النماذج الأحدث من الفئة نفسها التجربة أيضاً: التنزيلات الافتراضية لكل من [Qwen3.6 27B](https://ollama.com/library/qwen3.6) و[Gemma 4 31B](https://ollama.com/library/gemma4) تبلغ نحو 20GB أو أقل في مكتبة Ollama، لذا تتسع ضمن ميزانية الذاكرة نفسها مع نافذة سياق معتدلة.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'تحقق من تكوين Mac mini بذاكرة 32GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'تحقق من تكوين MacBook Pro بذاكرة 32GB',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: 'أي جهاز Mac بذاكرة 32GB؟',
        content: [
          '<strong>Mac mini: خيار القيمة.</strong> جهاز Mac mini بذاكرة 32GB حاسوب صغير وهادئ للذكاء الاصطناعي المحلي. بحسب [صفحة مواصفات Mac mini](https://www.apple.com/mac-mini/specs/) بتاريخ 11 ديسمبر 2026، تتوفر 32GB في طراز M6، بينما ينتقل طراز M5 Pro من 24GB إلى 48GB أو 64GB. تُحدَّد الذاكرة عند الشراء ولا يمكن ترقيتها لاحقاً.',
          '<strong>MacBook Pro: إذا احتجت إلى التنقل.</strong> اختره فقط إذا كنت تحتاج إلى تشغيل النماذج بعيداً عن المكتب. تذكر [صفحة مواصفات MacBook Pro](https://www.apple.com/macbook-pro/specs/) سعة 32GB في طراز M6، أما M5 Pro وM5 Max فبسعات أخرى (بدءاً من 24GB أو 36GB). ويمكن أيضاً تهيئة [MacBook Air بشريحة M5](https://www.apple.com/macbook-air/specs/) بذاكرة 32GB.',
          'في الحالتين، اشترِ بناءً على رقم الذاكرة الموحدة، وليس اسم الشريحة — يعمل إعداد 32GB مع تشغيل Qwen3 32B بأداء متقارب عبر أجيال Apple Silicon الحديثة لهذا النوع من الأعباء.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'تحقق من أسعار Mac mini بذاكرة 32GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'تحقق من أسعار MacBook Pro بذاكرة 32GB',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '14B مقابل 32B مقابل 70B على 32GB',
        content: [
          'يعمل نموذج 14B بدقة Q4 بهامش كبير على 32GB — يستوعب بسهولة. يُعد نموذج 32B بدقة Q4 نقطة التوازن المثالية: مستوى تكميم مضبوط جيدًا بفقدان جودة ضئيل مقارنة بالدقة الكاملة، ويستخدم معظم السقف العملي البالغ نحو 24GB (32GB ناقص 8GB لنظام macOS)، ولا يترك سوى 4-6GB للسياق. لا يستوعب نموذج 70B عند مستوى تكميم مفيد (يحتاج Q4 حوالي 40GB)؛ ضغط Q2_K العدواني ممكن تقنيًا لكنه يقايض جودة كافية بحيث نادرًا ما يكون الخيار الأفضل مقارنة بنموذج 32B مكمَّم جيدًا للمهام الحساسة للدقة.',
          'لا تشترِ جهاز Mac بذاكرة 32GB خصيصًا لتشغيل 70B — إذا كانت جودة من فئة 70B هي الهدف الفعلي، فإن تكوين 48GB أو 64GB هو الهدف الصحيح منذ البداية.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'كم من الذاكرة الموحدة يجب حجزها لنظام macOS؟',
            a: 'خصّص 8GB على الأقل. يستخدم macOS وحده نحو 4-6GB على نظام تم إقلاعه حديثًا، وأكثر بمجرد فتح متصفح وتطبيقات أخرى، لذا اطرح دائمًا 8GB من الرقم المُعلن. ضع هذا في الميزانية عند تحديد حجم النموذج — لا تفترض أن رقم الذاكرة الموحدة المُعلن بالكامل متاح لـ LLM.',
          },
          {
            q: 'هل ذاكرة موحدة 32GB هي نفسها 32GB من VRAM؟',
            a: 'وظيفيًا، نعم، لأغراض تحديد حجم LLM. تشترك أجهزة Apple Silicon في مجمّع ذاكرة واحد بين CPU وGPU، لذا فإن رقم الذاكرة الموحدة هو الرقم الذي يُقارن مقابل سعة VRAM لبطاقة GPU مخصصة.',
          },
          {
            q: 'هل يجب أن أحصل على 48GB بدلًا من 32GB؟',
            a: 'إذا سمحت ميزانيتك بذلك وأردت تشغيل 32B مريحًا بهامش سياق أكبر، أو أردت محاولة نماذج أكبر بتكميم معتدل، فإن 48GB خطوة ذات معنى للأمام. تُعد 32GB هدفًا عمليًا جيدًا لنماذج من فئة 32B، وليست الكمية المثالية للجميع.',
          },
          {
            q: 'هل Mac mini أم MacBook Pro أفضل لإعداد LLM محلي بذاكرة 32GB؟',
            a: 'Mac mini للحصول على أفضل قيمة إذا لم تكن بحاجة للتنقل — نفس سعة الذاكرة بسعر أقل من MacBook Pro المكافئ. اختر MacBook Pro فقط إذا كنت فعلاً بحاجة لتشغيل النماذج بعيدًا عن مكتبك.',
          },
          {
            q: 'هل يتعامل Ollama أو LM Studio مع الذاكرة الموحدة بشكل أفضل؟',
            a: 'يستخدم كلاهما واجهة Metal الخاصة بآبل تحته ويديران الذاكرة الموحدة بطريقة مماثلة. لا يمتلك أي منهما ميزة ذات معنى خاصة بإدارة الذاكرة على Apple Silicon.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[هل Mac Mini M4 جيد لتشغيل LLM محليًا؟](/ar/prompt-bites/mac-mini-m4-local-llm) — تكوينات M4 الأساسية وM4 Pro مقارنة',
          '[أفضل LLM محلي لجهاز MacBook Air بدون eGPU](/ar/prompt-bites/best-local-llm-macbook-air-no-egpu) — فئة Apple Silicon المبتدئة',
          '[كم VRAM يلزم لنموذج 70B؟](/ar/prompt-bites/vram-for-70b-model) — حساب الذاكرة الأساسي',
          '[دليل شراء GPU لتشغيل LLM محليًا 2026](/ar/power-local-llm/best-gpu-buying-guide-local-llm-2026) — لعندما تتجاوز الذاكرة الموحدة وتريد VRAM مخصصة',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-de.webp',
    title: 'Bestes lokales LLM für einen Mac mit 32 GB Unified Memory in 2026',
    seoTitle: 'Bestes lokales LLM für 32GB Unified Memory Mac 2026',
    metaDescription: 'Bestes lokales LLM für einen Mac mit 32 GB: ein 32B-Modell bei Q4 (ca. 18-20 GB), 8 GB bleiben für macOS. Welche Macs 32 GB bieten und wann mehr lohnt.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Käufer eines Macs mit 32 GB Unified Memory (Mac mini oder MacBook Pro), die eine Modellgröße wählen',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Auf einem Mac mit 32 GB Unified Memory ist das beste lokale LLM ein 32B-Modell — etwa Qwen3 32B — bei Q4-Quantisierung, das rund 18-20 GB benötigt und nach 8 GB Reserve für macOS rund 4-6 GB für den Kontext übrig lässt.</strong> 32 GB sind ein guter praktischer Richtwert für 32B-Q4-Modelle, kein hartes Minimum — der tatsächliche Spielraum hängt von Quantisierung, Kontextlänge und laufenden Hintergrundprozessen ab. Für alles jenseits von 32B sind 48 GB oder 64 GB die bessere Wahl. Stand 11. Dezember 2026 laut Apples technischen Daten: 32 GB gibt es beim M6 Mac mini, beim M6 MacBook Pro und beim M5 MacBook Air; die M5-Pro-Modelle springen von 24 GB direkt auf 48 GB.',
    toc: [
      { label: 'Beste Wahl: 32B-Modelle bei Q4', anchor: '#best-pick' },
      { label: 'Welcher 32-GB-Mac?', anchor: '#which-mac' },
      { label: '14B vs. 32B vs. 70B auf 32 GB', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Was ist das beste lokale LLM für einen Mac mit 32 GB Unified Memory?',
        answer: 'Qwen3 32B bei Q4 passt am besten zu einem Mac mit 32 GB Unified Memory — es benötigt ~18-20 GB und lässt nach 8 GB Reserve für macOS rund 4-6 GB für den Kontext. Entscheidend ist die Speicherkapazität: Stand 11. Dezember 2026 bietet Apple 32 GB beim M6 Mac mini, beim M6 MacBook Pro und beim M5 MacBook Air an. Die M5-Pro-Versionen haben keine 32-GB-Option und springen von 24 GB auf 48 GB.',
        bullets: [
          'Ein 32B-Modell bei Q4_K_M benötigt rund 18-20 GB — passt auf einen 32-GB-Mac und lässt nach 8 GB Reserve für macOS rund 4-6 GB für den Kontext.',
          'Planen Sie immer mindestens 8 GB für macOS ein und rechnen Sie daher mit ~24 GB als praktischer Nutzobergrenze, nicht den vollen 32 GB.',
          'Für Qualität auf 70B-Niveau ist 32 GB bei einer sinnvollen Quantisierungsstufe zu knapp — greifen Sie stattdessen zu 48 GB oder 64 GB.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Beste Wahl: ein 32B-Modell (z. B. Qwen3 32B) bei Q4 — benötigt ~18-20 GB, komfortabel bei 32 GB insgesamt',
          'Rechnen Sie mit ~24 GB als praktischer Nutzobergrenze — planen Sie immer mindestens 8 GB für macOS ein',
          '70B bei Q4 passt nicht komfortabel auf 32 GB — greifen Sie bei diesem Ziel zu 48 GB oder mehr',
          'Kaufen Sie nach Unified-Memory-Kapazität, nicht nach Chip-Generation — Apples Mac-mini- und MacBook-Pro-Reihen sind 2026 beide auf neue Chips umgestiegen',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste Wahl: 32B-Modelle bei Q4',
        content: [
          '<strong>Ein Mac mit 32 GB Unified Memory ist ein guter praktischer Richtwert für Modelle der 32B-Klasse bei Q4-Quantisierung — das Modell benötigt rund 18-20 GB und lässt nach 8 GB Reserve für macOS rund 4-6 GB für Kontextfenster und Hintergrund-Apps übrig.</strong> Das ist dieselbe Logik „Unified Memory gleich VRAM", die für alle Apple-Silicon-Macs gilt: Es gibt keinen separaten GPU-Speicherpool, um den man sich Sorgen machen müsste.',
          'Planen Sie nicht mit der vollen 32-GB-Zahl auf dem Datenblatt. Planen Sie immer mindestens 8 GB für macOS selbst ein; Hintergrundprozesse können mehr beanspruchen. Betrachten Sie rund 24 GB als realistische Nutzobergrenze für Modell plus Kontext, nicht die beworbenen 32 GB.',
          'Ein 70B-Modell passt bei keiner sinnvollen Quantisierungsstufe auf 32 GB: Es benötigt etwa 40 GB bei Q4. Wenn Sie speziell Qualität auf 70B-Niveau brauchen, greifen Sie stattdessen zu einer Konfiguration mit 48 GB oder 64 GB Unified Memory — kaufen Sie nicht 32 GB in der Erwartung, damit 70B zu betreiben.',
          'Auch neuere Modelle derselben Größenklasse lohnen einen Versuch: Die Standard-Downloads von [Qwen3.6 27B](https://ollama.com/library/qwen3.6) und [Gemma 4 31B](https://ollama.com/library/gemma4) sind in der Ollama-Bibliothek jeweils rund 20 GB groß oder kleiner und passen mit moderatem Kontextfenster in dasselbe Speicherbudget.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Mac mini 32GB Konfiguration prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'MacBook Pro 32GB Konfiguration prüfen',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: 'Welcher 32-GB-Mac?',
        content: [
          '<strong>Mac mini: die Preis-Leistungs-Wahl.</strong> Ein Mac mini mit 32 GB ist ein kompakter, leiser Rechner für lokale KI. Stand 11. Dezember 2026 gibt es laut [Apples Datenblatt zum Mac mini](https://www.apple.com/mac-mini/specs/) 32 GB beim M6-Modell; das M5-Pro-Modell springt von 24 GB auf 48 GB oder 64 GB. Der Speicher wird beim Kauf festgelegt und lässt sich nicht aufrüsten.',
          '<strong>MacBook Pro: wenn Sie mobil sein müssen.</strong> Wählen Sie es nur, wenn Sie Modelle unterwegs ausführen. [Apples Datenblatt zum MacBook Pro](https://www.apple.com/macbook-pro/specs/) nennt 32 GB beim M6-Modell; M5 Pro und M5 Max gibt es in anderen Größen (ab 24 GB bzw. 36 GB). Auch das [MacBook Air mit M5](https://www.apple.com/macbook-air/specs/) lässt sich mit 32 GB konfigurieren.',
          'So oder so: Kaufen Sie nach der Unified-Memory-Zahl, nicht nach dem Chip-Namen — eine 32-GB-Konfiguration mit Qwen3 32B performt über mehrere aktuelle Apple-Silicon-Generationen hinweg bei dieser Aufgabe ähnlich.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Mac mini 32GB Preise prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'MacBook Pro 32GB Preise prüfen',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '14B vs. 32B vs. 70B auf 32 GB',
        content: [
          'Ein 14B-Modell bei Q4 läuft mit viel Reserve auf 32 GB — problemlos. Ein 32B-Modell bei Q4 ist der Sweet Spot: gut kalibrierte Quantisierung mit minimalem Qualitätsverlust gegenüber voller Präzision, und es nutzt fast die gesamte praktische Obergrenze von rund 24 GB (32 GB minus 8 GB für macOS) und lässt nur etwa 4-6 GB für den Kontext. Ein 70B-Modell passt bei keiner sinnvollen Quantisierungsstufe (Q4 benötigt ~40 GB); ein aggressives Q2_K-Downsizing ist technisch möglich, opfert aber genug Qualität, dass es gegenüber einem gut quantisierten 32B-Modell bei präzisionssensiblen Aufgaben selten die bessere Wahl ist.',
          'Kaufen Sie keinen 32-GB-Mac speziell für 70B — wenn Qualität auf 70B-Niveau tatsächlich das Ziel ist, ist eine Konfiguration mit 48 GB oder 64 GB von Anfang an die richtige Wahl.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Wie viel Unified Memory sollte ich für macOS reservieren?',
            a: 'Planen Sie mindestens 8 GB ein. macOS allein belegt auf einem frisch gestarteten System rund 4-6 GB, mehr sobald Sie einen Browser und weitere Apps öffnen — ziehen Sie daher immer 8 GB von der beworbenen Gesamtzahl ab. Kalkulieren Sie das bei der Modellgrößenwahl ein — gehen Sie nicht davon aus, dass die volle beworbene Unified-Memory-Zahl dem LLM zur Verfügung steht.',
          },
          {
            q: 'Ist 32 GB Unified Memory dasselbe wie 32 GB VRAM?',
            a: 'Funktional ja, für die LLM-Größenwahl. Apple Silicon teilt sich einen Speicherpool zwischen CPU und GPU, daher ist die Unified-Memory-Zahl die Zahl, die man mit der VRAM-Kapazität einer dedizierten GPU vergleicht.',
          },
          {
            q: 'Sollte ich lieber 48 GB statt 32 GB nehmen?',
            a: 'Wenn Ihr Budget es zulässt und Sie einen komfortablen 32B-Betrieb mit mehr Kontextreserve wollen, oder größere Modelle bei moderater Quantisierung ausprobieren möchten, ist 48 GB ein sinnvoller Schritt nach oben. 32 GB sind ein guter praktischer Richtwert für Modelle der 32B-Klasse, nicht die ideale Menge für jeden.',
          },
          {
            q: 'Mac mini oder MacBook Pro für ein 32-GB-Setup für lokale LLMs?',
            a: 'Mac mini für das beste Preis-Leistungs-Verhältnis, wenn Sie keine Mobilität brauchen — gleiche Speicherkapazität zu einem niedrigeren Preis als ein vergleichbares MacBook Pro. MacBook Pro nur, wenn Sie Modelle tatsächlich abseits des Schreibtischs ausführen müssen.',
          },
          {
            q: 'Verwalten Ollama oder LM Studio Unified Memory besser?',
            a: 'Beide nutzen darunter Apples Metal-Backend und verwalten Unified Memory ähnlich. Keines hat einen nennenswerten Vorteil speziell bei der Speicherverwaltung auf Apple Silicon.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Ist das Mac Mini M4 gut für lokale LLMs?](/de/prompt-bites/mac-mini-m4-local-llm) — die Basis- und Pro-Konfigurationen im Vergleich',
          '[Bestes lokales LLM für ein MacBook Air ohne eGPU](/de/prompt-bites/best-local-llm-macbook-air-no-egpu) — die Einstiegsstufe bei Apple Silicon',
          '[Wie viel VRAM braucht ein 70B-Modell?](/de/prompt-bites/vram-for-70b-model) — die zugrunde liegende Speicherrechnung',
          '[GPU-Kaufberatung für lokale LLMs 2026](/de/power-local-llm/best-gpu-buying-guide-local-llm-2026) — für den Fall, dass Unified Memory nicht mehr reicht und Sie dedizierten VRAM wollen',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-es.webp',
    title: 'El Mejor LLM Local para un Mac con 32GB de Memoria Unificada en 2026',
    seoTitle: 'Mejor LLM Local para Mac 32GB Memoria Unificada 2026',
    metaDescription: 'Mejor LLM local para un Mac de 32GB: un modelo de 32B en Q4 (unos 18-20GB), con 8GB para macOS. Qué Mac ofrecen 32GB y cuándo conviene tener más.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores de un Mac con 32GB de memoria unificada (Mac mini o MacBook Pro) que eligen un tamaño de modelo',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>En un Mac con 32GB de memoria unificada, el mejor LLM local es un modelo de 32B — como Qwen3 32B — con cuantización Q4, que necesita aproximadamente 18-20GB y, tras reservar 8GB para macOS, deja unos 4-6GB para el contexto.</strong> 32GB es un buen objetivo práctico para modelos de 32B en Q4, no un mínimo estricto — el margen real depende de la cuantización, la longitud del contexto y qué más esté en ejecución. Para cualquier cosa más allá de 32B, 48GB o 64GB es la mejor opción. Verificado el 11 de diciembre de 2026 en las especificaciones de Apple: hay 32GB en el Mac mini M6, el MacBook Pro M6 y el MacBook Air M5, mientras que los modelos M5 Pro saltan de 24GB a 48GB.',
    toc: [
      { label: 'Mejor Opción: Modelos de 32B en Q4', anchor: '#best-pick' },
      { label: '¿Qué Mac de 32GB?', anchor: '#which-mac' },
      { label: '14B vs 32B vs 70B en 32GB', anchor: '#comparison' },
      { label: 'Preguntas Frecuentes', anchor: '#faq' },
      { label: 'Lecturas Relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Cuál es el mejor LLM local para un Mac con 32GB de memoria unificada?',
        answer: 'Qwen3 32B en Q4 es la mejor opción para un Mac con 32GB de memoria unificada — necesita ~18-20GB, dejando unos 4-6GB para el contexto tras reservar 8GB para macOS. Elige el Mac por su capacidad de memoria: a 11 de diciembre de 2026, Apple ofrece 32GB en el Mac mini M6, el MacBook Pro M6 y el MacBook Air M5. Las versiones M5 Pro no tienen opción de 32GB y saltan de 24GB a 48GB.',
        bullets: [
          'Un modelo de 32B en Q4_K_M necesita aproximadamente 18-20GB — cabe en un Mac de 32GB y deja unos 4-6GB para el contexto tras reservar 8GB para macOS.',
          'Reserva siempre al menos 8GB para macOS, así que trata ~24GB como el techo práctico utilizable, no los 32GB completos.',
          'Para calidad de clase 70B, 32GB es demasiado ajustado a un nivel de cuantización útil — considera 48GB o 64GB en su lugar.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Mejor opción: un modelo de 32B (p. ej., Qwen3 32B) en Q4 — necesita ~18-20GB, cómodo en 32GB totales',
          'Trata ~24GB como el techo práctico utilizable — reserva siempre al menos 8GB para macOS',
          '70B en Q4 no cabe cómodamente en 32GB — opta por 48GB+ si ese es el objetivo',
          'Compra según la capacidad de memoria unificada, no según la generación del chip — las líneas Mac mini y MacBook Pro de Apple cambiaron de chip en 2026',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejor Opción: Modelos de 32B en Q4',
        content: [
          '<strong>Un Mac con 32GB de memoria unificada es un buen objetivo práctico para modelos de clase 32B con cuantización Q4 — el modelo necesita aproximadamente 18-20GB, dejando unos 4-6GB para la ventana de contexto y las aplicaciones en segundo plano tras reservar 8GB para macOS.</strong> Es la misma lógica de memoria-unificada-es-igual-a-VRAM que se aplica en todos los Mac con Apple Silicon: no hay un grupo de memoria de GPU separado del cual preocuparse.',
          'No planifiques en torno a la cifra completa de 32GB de la ficha técnica. Reserva siempre al menos 8GB para macOS en sí, y los procesos en segundo plano pueden añadir más. Trata aproximadamente 24GB como el techo utilizable realista para el modelo más el contexto, no los 32GB anunciados.',
          'Un modelo de 70B no cabe a un nivel de cuantización útil en 32GB: necesita cerca de 40GB en Q4. Si necesitas específicamente calidad de clase 70B, considera una configuración de memoria unificada de 48GB o 64GB en su lugar — no compres 32GB esperando ejecutar un 70B.',
          'También merece la pena probar modelos más nuevos del mismo tamaño: las descargas por defecto de [Qwen3.6 27B](https://ollama.com/library/qwen3.6) y [Gemma 4 31B](https://ollama.com/library/gemma4) ocupan unos 20GB o menos en la biblioteca de Ollama, así que caben en el mismo presupuesto de memoria con un contexto moderado.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Consulta la configuración del Mac mini de 32GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Consulta la configuración del MacBook Pro de 32GB',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: '¿Qué Mac de 32GB?',
        content: [
          '<strong>Mac mini: la opción por relación calidad-precio.</strong> Un Mac mini de 32GB es un equipo de IA local compacto y silencioso. Según la [ficha técnica del Mac mini](https://www.apple.com/mac-mini/specs/), consultada el 11 de diciembre de 2026, los 32GB son opción en el modelo M6; el modelo M5 Pro salta de 24GB a 48GB o 64GB. La memoria se elige al comprar y no puede ampliarse después.',
          '<strong>MacBook Pro: si necesitas movilidad.</strong> Elígelo solo si necesitas ejecutar modelos fuera del escritorio. La [ficha técnica del MacBook Pro](https://www.apple.com/macbook-pro/specs/) indica 32GB en el modelo M6; M5 Pro y M5 Max tienen otras capacidades (desde 24GB o 36GB). El [MacBook Air con M5](https://www.apple.com/macbook-air/specs/) también puede configurarse con 32GB.',
          'En cualquier caso, compra según la cifra de memoria unificada, no según el nombre del chip — una configuración de 32GB ejecutando Qwen3 32B tiene un rendimiento similar en generaciones recientes de Apple Silicon para esta carga de trabajo.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Consulta los precios del Mac mini de 32GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Consulta los precios del MacBook Pro de 32GB',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '14B vs 32B vs 70B en 32GB',
        content: [
          'Un modelo de 14B en Q4 se ejecuta con mucho margen en 32GB — cabe sin problema. Un modelo de 32B en Q4 es el punto óptimo: una cuantización bien calibrada con pérdida mínima de calidad frente a la precisión completa, y usa la mayor parte del techo práctico de unos 24GB (32GB menos 8GB para macOS), dejando solo unos 4-6GB para el contexto. Un modelo de 70B no cabe a un nivel de cuantización útil (Q4 necesita ~40GB); un ajuste agresivo en Q2_K es técnicamente posible, pero sacrifica suficiente calidad como para que rara vez sea mejor opción que un modelo de 32B bien cuantizado en tareas sensibles a la precisión.',
          'No compres un Mac de 32GB específicamente para ejecutar un 70B — si el objetivo real es calidad de clase 70B, una configuración de 48GB o 64GB es la meta correcta desde el principio.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿Cuánta memoria unificada debo reservar para macOS?',
            a: 'Reserva al menos 8GB. macOS por sí solo usa aproximadamente 4-6GB en un sistema recién iniciado y más cuando abres un navegador y otras aplicaciones, así que resta siempre 8GB de la cifra anunciada. Ten esto en cuenta al dimensionar un modelo — no asumas que toda la cifra de memoria unificada anunciada está disponible para el LLM.',
          },
          {
            q: '¿32GB de memoria unificada es lo mismo que 32GB de VRAM?',
            a: 'Funcionalmente, sí, para efectos de dimensionamiento de LLM. Apple Silicon comparte un solo grupo de memoria entre CPU y GPU, por lo que la cifra de memoria unificada es el número que se compara con la capacidad de VRAM de una GPU dedicada.',
          },
          {
            q: '¿Debería obtener 48GB en lugar de 32GB?',
            a: 'Si tu presupuesto lo permite y quieres una ejecución cómoda de 32B con más margen de contexto, o intentar modelos más grandes con cuantización moderada, 48GB es un salto significativo. 32GB es un buen objetivo práctico para modelos de clase 32B, no la cantidad ideal para todos.',
          },
          {
            q: '¿Mac mini o MacBook Pro para una configuración de LLM local de 32GB?',
            a: 'Mac mini para la mejor relación calidad-precio si no necesitas movilidad — misma capacidad de memoria a un precio menor que un MacBook Pro equivalente. MacBook Pro solo si realmente necesitas ejecutar modelos lejos de un escritorio.',
          },
          {
            q: '¿Ollama o LM Studio manejan mejor la memoria unificada?',
            a: 'Ambos usan el backend Metal de Apple por debajo y gestionan la memoria unificada de forma similar. Ninguno tiene una ventaja significativa específica en la gestión de memoria en Apple Silicon.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas Relacionadas',
        items: [
          '[¿Es Bueno el Mac Mini M4 para LLMs Locales?](/es/prompt-bites/mac-mini-m4-local-llm) — las configuraciones base y Pro comparadas',
          '[Mejor LLM Local para un MacBook Air sin eGPU](/es/prompt-bites/best-local-llm-macbook-air-no-egpu) — el nivel de entrada de Apple Silicon',
          '[¿Cuánta VRAM Necesitas para un Modelo de 70B?](/es/prompt-bites/vram-for-70b-model) — la matemática de memoria subyacente',
          '[Guía de Compra de GPU para LLMs Locales 2026](/es/power-local-llm/best-gpu-buying-guide-local-llm-2026) — para cuando superes la memoria unificada y quieras VRAM dedicada',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-fr.webp',
    title: 'Meilleur LLM Local pour un Mac à 32 Go de Mémoire Unifiée en 2026',
    seoTitle: 'Meilleur LLM local pour Mac 32 Go mémoire unifiée 2026',
    metaDescription: 'Meilleur LLM local pour un Mac 32 Go : un modèle 32B en Q4 (environ 18-20 Go), 8 Go réservés à macOS. Quels Mac proposent 32 Go, et quand viser plus.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Acheteurs d\'un Mac à 32 Go de mémoire unifiée (Mac mini ou MacBook Pro) choisissant une taille de modèle',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Sur un Mac à 32 Go de mémoire unifiée, le meilleur LLM local est un modèle 32B — comme Qwen3 32B — en quantification Q4, qui nécessite environ 18-20 Go et laisse, après les 8 Go réservés à macOS, environ 4-6 Go pour le contexte.</strong> 32 Go est une cible pratique pour des modèles 32B en Q4, pas un minimum strict — la marge réelle dépend de la quantification, de la longueur du contexte et des autres processus actifs. Au-delà de 32B, optez plutôt pour 48 Go ou 64 Go. Vérifié le 11 décembre 2026 sur les fiches techniques d’Apple : 32 Go sont proposés sur le Mac mini M6, le MacBook Pro M6 et le MacBook Air M5, tandis que les modèles M5 Pro passent directement de 24 Go à 48 Go.',
    toc: [
      { label: 'Meilleur choix : modèles 32B en Q4', anchor: '#best-pick' },
      { label: 'Quel Mac de 32 Go choisir ?', anchor: '#which-mac' },
      { label: '14B vs 32B vs 70B sur 32 Go', anchor: '#comparison' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures connexes', anchor: '#related' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Quel est le meilleur LLM local pour un Mac à 32 Go de mémoire unifiée ?',
        answer: 'Qwen3 32B en Q4 est le meilleur choix pour un Mac à 32 Go de mémoire unifiée — il nécessite ~18-20 Go, laissant environ 4-6 Go pour le contexte une fois 8 Go réservés à macOS. Choisissez le Mac selon sa capacité mémoire : au 11 décembre 2026, Apple propose 32 Go sur le Mac mini M6, le MacBook Pro M6 et le MacBook Air M5. Les versions M5 Pro n’ont pas d’option 32 Go et passent de 24 Go à 48 Go.',
        bullets: [
          'Un modèle 32B en Q4_K_M nécessite environ 18-20 Go — il tient sur un Mac de 32 Go et laisse environ 4-6 Go pour le contexte après les 8 Go réservés à macOS.',
          'Prévoyez toujours au moins 8 Go pour macOS, considérez donc ~24 Go comme le plafond réellement utilisable, pas les 32 Go complets.',
          'Pour une qualité de classe 70B, 32 Go est trop juste à un niveau de quantification utile — visez plutôt 48 Go ou 64 Go.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meilleur choix : un modèle 32B (ex. Qwen3 32B) en Q4 — nécessite ~18-20 Go, confortable sur 32 Go au total',
          'Considérez ~24 Go comme le plafond réellement utilisable — prévoyez toujours au moins 8 Go pour macOS',
          '70B en Q4 ne tient pas confortablement sur 32 Go — visez 48 Go ou plus pour cet objectif',
          'Achetez en fonction de la capacité de mémoire unifiée, pas de la génération de puce — les gammes Mac mini et MacBook Pro d\'Apple ont toutes deux changé de puce en 2026',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleur choix : modèles 32B en Q4',
        content: [
          '<strong>Un Mac à 32 Go de mémoire unifiée est une cible pratique pour les modèles de classe 32B en quantification Q4 — le modèle nécessite environ 18-20 Go, laissant environ 4-6 Go pour la fenêtre de contexte et les applications en arrière-plan une fois 8 Go réservés à macOS.</strong> C\'est la même logique « mémoire unifiée égale VRAM » qui s\'applique à tous les Mac Apple Silicon : il n\'existe pas de pool de mémoire GPU distinct.',
          'Ne planifiez pas sur les 32 Go complets de la fiche technique. Prévoyez toujours au moins 8 Go pour macOS lui-même ; les processus en arrière-plan peuvent en consommer davantage. Considérez environ 24 Go comme le plafond réaliste pour le modèle et le contexte, et non les 32 Go annoncés.',
          'Un modèle 70B ne tient pas à un niveau de quantification utile sur 32 Go : il nécessite environ 40 Go en Q4. Si vous avez spécifiquement besoin d\'une qualité de classe 70B, optez plutôt pour une configuration de 48 Go ou 64 Go — n\'achetez pas 32 Go en espérant faire tourner un 70B.',
          'Des modèles plus récents de la même catégorie méritent aussi un essai : les téléchargements par défaut de [Qwen3.6 27B](https://ollama.com/library/qwen3.6) et [Gemma 4 31B](https://ollama.com/library/gemma4) pèsent chacun environ 20 Go ou moins dans la bibliothèque Ollama et tiennent dans le même budget mémoire avec un contexte modéré.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Vérifier la configuration Mac mini 32 Go',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Vérifier la configuration MacBook Pro 32 Go',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: 'Quel Mac de 32 Go choisir ?',
        content: [
          '<strong>Mac mini : le choix rapport qualité-prix.</strong> Un Mac mini 32 Go est une machine d’IA locale compacte et silencieuse. D’après la [fiche technique du Mac mini](https://www.apple.com/mac-mini/specs/), consultée le 11 décembre 2026, les 32 Go sont proposés sur le modèle M6 ; le modèle M5 Pro passe de 24 Go à 48 Go ou 64 Go. La mémoire se choisit à l’achat et ne peut pas être augmentée ensuite.',
          '<strong>MacBook Pro : si vous avez besoin de mobilité.</strong> Ne le choisissez que si vous devez exécuter des modèles en déplacement. La [fiche technique du MacBook Pro](https://www.apple.com/macbook-pro/specs/) indique 32 Go sur le modèle M6 ; les M5 Pro et M5 Max existent dans d’autres capacités (à partir de 24 Go ou 36 Go). Le [MacBook Air M5](https://www.apple.com/macbook-air/specs/) peut aussi être configuré avec 32 Go.',
          'Dans les deux cas, achetez en fonction de la capacité de mémoire unifiée, pas du nom de la puce — une configuration 32 Go exécutant Qwen3 32B offre des performances similaires sur les générations récentes d\'Apple Silicon pour cette charge de travail.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Vérifier les prix du Mac mini 32 Go',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Vérifier les prix du MacBook Pro 32 Go',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '14B vs 32B vs 70B sur 32 Go',
        content: [
          'Un modèle 14B en Q4 tourne avec une large marge sur 32 Go — un ajustement facile. Un modèle 32B en Q4 est le point d\'équilibre optimal : une quantification bien calibrée avec une perte de qualité minimale par rapport à la pleine précision, utilisant l\'essentiel du plafond pratique d\'environ 24 Go (32 Go moins 8 Go pour macOS), avec seulement 4-6 Go pour le contexte. Un modèle 70B ne tient pas à un niveau de quantification utile (Q4 nécessite ~40 Go) ; une compression agressive en Q2_K est techniquement possible mais sacrifie assez de qualité pour rarement surpasser un modèle 32B bien quantifié sur des tâches sensibles à la précision.',
          'N\'achetez pas un Mac de 32 Go spécifiquement pour faire tourner un 70B — si une qualité de classe 70B est l\'objectif réel, une configuration de 48 Go ou 64 Go est le bon choix dès le départ.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelle quantité de mémoire unifiée faut-il réserver à macOS ?',
            a: 'Prévoyez au moins 8 Go. macOS seul utilise environ 4-6 Go sur un système fraîchement démarré, davantage dès que vous ouvrez un navigateur et d\'autres applications ; déduisez donc toujours 8 Go du total annoncé. Prévoyez cette marge lors du dimensionnement d\'un modèle — ne supposez pas que la totalité de la mémoire unifiée annoncée est disponible pour le LLM.',
          },
          {
            q: '32 Go de mémoire unifiée équivalent-ils à 32 Go de VRAM ?',
            a: 'Fonctionnellement, oui, pour le dimensionnement d\'un LLM. Apple Silicon partage un seul pool de mémoire entre le CPU et le GPU, donc la mémoire unifiée est le chiffre à comparer à la capacité VRAM d\'un GPU dédié.',
          },
          {
            q: 'Devrais-je prendre 48 Go au lieu de 32 Go ?',
            a: 'Si votre budget le permet et que vous voulez exécuter un 32B confortablement avec plus de marge de contexte, ou tenter des modèles plus grands avec une quantification modérée, 48 Go représente un vrai progrès. 32 Go est une cible pratique pour les modèles de classe 32B, pas la quantité idéale pour tout le monde.',
          },
          {
            q: 'Mac mini ou MacBook Pro pour une configuration LLM locale de 32 Go ?',
            a: 'Mac mini pour le meilleur rapport qualité-prix si vous n\'avez pas besoin de mobilité — même capacité mémoire à un prix inférieur à un MacBook Pro équivalent. MacBook Pro uniquement si vous devez réellement exécuter des modèles en dehors de votre bureau.',
          },
          {
            q: 'Ollama ou LM Studio gère-t-il mieux la mémoire unifiée ?',
            a: 'Les deux s\'appuient sur le backend Metal d\'Apple et gèrent la mémoire unifiée de façon similaire. Aucun n\'offre d\'avantage significatif spécifique à la gestion de la mémoire sur Apple Silicon.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures connexes',
        items: [
          '[Le Mac Mini M4 est-il adapté aux LLM locaux ?](/fr/prompt-bites/mac-mini-m4-local-llm) — comparaison des configurations de base et Pro',
          '[Meilleur LLM local pour un MacBook Air sans eGPU](/fr/prompt-bites/best-local-llm-macbook-air-no-egpu) — le palier d\'entrée de gamme Apple Silicon',
          '[Combien de VRAM pour un modèle 70B ?](/fr/prompt-bites/vram-for-70b-model) — le calcul de mémoire sous-jacent',
          '[Guide d\'achat GPU pour les LLM locaux 2026](/fr/power-local-llm/best-gpu-buying-guide-local-llm-2026) — pour quand la mémoire unifiée ne suffit plus et que vous voulez de la VRAM dédiée',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-ja.webp',
    title: '2026年、32GB統合メモリMacに最適なローカルLLMは?',
    seoTitle: '2026年版 32GB統合メモリMacに最適なローカルLLM',
    metaDescription: '32GB統合メモリMacに最適なローカルLLM: Q4量子化の32Bモデル(約18-20GB)でmacOS用に8GBを確保。Mac miniとMacBook Proの比較、48GBや64GBを検討すべきタイミングも解説。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: '32GB統合メモリMac(Mac miniまたはMacBook Pro)の購入者で、モデルサイズを選ぶ人向け',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>32GB統合メモリのMacでは、最適なローカルLLMは32Bモデル — Qwen3 32Bなど — をQ4量子化で動かすことです。必要容量は約18-20GBで、macOS用の8GBを確保した後、コンテキスト用に約4-6GBが残ります。</strong>32GBは32B・Q4モデルにとって現実的な目安であり、絶対的な最低条件ではありません。実際の余裕は量子化方式やコンテキスト長、他に何を動かしているかによって変わります。32Bを超えるモデルを使いたい場合は、48GBか64GBを選ぶ方が確実です。2026年12月11日にAppleの仕様ページで確認したところ、32GBを選べるのはM6のMac mini、M6のMacBook Pro、M5のMacBook Airで、M5 Proモデルは24GBの次が48GBです。',
    toc: [
      { label: 'ベストピック: Q4の32Bモデル', anchor: '#best-pick' },
      { label: 'どのMacを選ぶか?', anchor: '#which-mac' },
      { label: '32GBでの14B・32B・70B比較', anchor: '#comparison' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    quickAnswerTop: {
      ja: {
        question: '32GB統合メモリMacに最適なローカルLLMは?',
        answer: 'Q4のQwen3 32Bが32GB統合メモリMacに最適です — 必要容量は約18-20GBで、macOS用の8GBを確保した後、コンテキスト用に約4-6GBが残ります。Macはメモリ容量で選んでください。2026年12月11日時点で、Appleが32GBを用意しているのはM6のMac mini、M6のMacBook Pro、M5のMacBook Airです。M5 Pro版には32GBがなく、24GBの次は48GBです。',
        bullets: [
          '32BモデルはQ4_K_Mで約18-20GBが必要 — 32GB MacではmacOS用の8GBを確保した後、コンテキスト用に約4-6GBが残ります。',
          'macOS用に常に最低8GBを見込む必要があるため、フルの32GBではなく約24GBを実用上の上限と考えてください。',
          '70Bクラスの品質を求めるなら、実用的な量子化レベルでは32GBでは厳しすぎます — 代わりに48GBか64GBを検討してください。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'ベストピック: 32Bモデル(Qwen3 32Bなど)をQ4で — 約18-20GB必要、32GB合計で快適',
          '約24GBを実用上の上限と考えること — macOS用に常に最低8GBを確保する',
          '70BモデルはQ4で32GBに余裕を持って収まらない — それが目標なら48GB以上を選ぶこと',
          'チップ世代ではなく統合メモリの容量で選ぶこと — AppleのMac miniとMacBook Proは共に2026年にチップを刷新した',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'ベストピック: Q4の32Bモデル',
        content: [
          '<strong>32GB統合メモリのMacは、Q4量子化の32Bクラスモデルにとって現実的な目安です — モデルは約18-20GBを必要とし、macOS用の8GBを確保した後、コンテキストウィンドウとバックグラウンドアプリ用に約4-6GBが残ります。</strong>これは、すべてのApple Silicon Macに共通する「統合メモリ=VRAM」という考え方と同じで、別個のGPUメモリプールを気にする必要はありません。',
          'スペックシート上のフルの32GBという数字を前提に計画しないでください。macOS自体には常に最低8GBを見込む必要があり、バックグラウンドプロセスがさらに追加されることもあります。広告されている32GBではなく、モデル+コンテキストの現実的な実用上の上限として約24GBを想定してください。',
          '70Bモデルは32GBでは実用的な量子化レベルで収まりません。Q4では約40GBが必要です。特に70Bクラスの品質が必要な場合は、代わりに48GBか64GBの統合メモリ構成を検討してください — 70Bを動かすつもりで32GBを購入しないでください。',
          '同じサイズ帯の新しいモデルも試す価値があります。[Qwen3.6 27B](https://ollama.com/library/qwen3.6)と[Gemma 4 31B](https://ollama.com/library/gemma4)の標準ダウンロードはOllamaライブラリでいずれも約20GB以下で、控えめなコンテキスト長なら同じメモリ枠に収まります。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'AmazonでMac mini 32GB構成を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'AmazonでMacBook Pro 32GB構成を確認',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: 'どのMacを選ぶか?',
        content: [
          '<strong>Mac mini：コストパフォーマンス重視の選択。</strong>32GBのMac miniは、小型で静かなローカルAIマシンです。2026年12月11日に[Mac miniの仕様ページ](https://www.apple.com/mac-mini/specs/)で確認したところ、32GBはM6モデルで選択でき、M5 Proモデルは24GBの次が48GBまたは64GBです。メモリは購入時に決まり、後から増設できません。',
          '<strong>MacBook Pro：持ち運びが必要な場合。</strong>外出先でモデルを動かす必要がある場合に選んでください。[MacBook Proの仕様ページ](https://www.apple.com/macbook-pro/specs/)では32GBはM6モデルにあり、M5 ProとM5 Maxは別の容量（24GBまたは36GBから）です。[M5搭載MacBook Air](https://www.apple.com/macbook-air/specs/)も32GBに構成できます。',
          'いずれの場合も、チップ名ではなく統合メモリの数値で選んでください — Qwen3 32Bを動かす32GB構成であれば、この用途では近年のApple Silicon世代間で性能に大きな差はありません。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'AmazonでMac mini 32GB価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'AmazonでMacBook Pro 32GB価格を確認',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '32GBでの14B・32B・70B比較',
        content: [
          '14BモデルはQ4で32GBに大きな余裕を持って収まります — 簡単にフィットします。32BモデルはQ4がスイートスポットです。フル精度と比べて品質低下が最小限に抑えられた、よく較正された量子化レベルであり、実用上の上限である約24GB（32GBからmacOS用の8GBを引いた値）の大部分を使い切り、コンテキスト用には約4-6GBしか残りません。70Bモデルは実用的な量子化レベルでは収まりません(Q4では約40GBが必要)。積極的なQ2_Kへの圧縮は技術的には可能ですが、品質を大きく犠牲にするため、精度が重要なタスクではよく較正された32Bモデルより優れた選択になることはほとんどありません。',
          '70Bを動かすことを目的に32GBのMacを購入しないでください — 70Bクラスの品質が本来の目標であれば、最初から48GBか64GBの構成を選ぶのが正解です。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'macOS用にどれくらいの統合メモリを確保すべきですか?',
            a: '最低8GBを見込んでください。macOS単体でも起動直後のシステムでおおよそ4-6GB、ブラウザや他のアプリを開くとさらに増えるため、広告されている合計から常に8GBを差し引いてください。モデルのサイズを決める際はこれを見込んでください — 広告されているフルの統合メモリ量がLLMに使えると想定しないでください。',
          },
          {
            q: '32GBの統合メモリは32GBのVRAMと同じですか?',
            a: 'LLMのサイズ設定の目的では、機能的には同じです。Apple SiliconはCPUとGPU間で一つのメモリプールを共有するため、統合メモリの数値が専用GPUのVRAM容量と比較すべき数字です。',
          },
          {
            q: '32GBではなく48GBにすべきですか?',
            a: '予算が許し、より多くのコンテキスト余裕を持った快適な32B実行を望む場合、あるいは中程度の量子化でより大きなモデルを試したい場合、48GBは意味のあるステップアップです。32Bクラスのモデルにとって32GBは現実的な目安であり、誰にとっても理想の量というわけではありません。',
          },
          {
            q: 'Mac miniとMacBook Pro、32GBのローカルLLM環境ならどちら?',
            a: '携帯性が不要ならMac miniが最もコストパフォーマンスに優れます — 同じメモリ容量を、同等のMacBook Proより低価格で得られます。MacBook Proは、実際にデスクを離れてモデルを動かす必要がある場合のみ選んでください。',
          },
          {
            q: 'OllamaとLM Studio、どちらが統合メモリをうまく扱いますか?',
            a: 'どちらもApple独自のMetalバックエンドを基盤としており、統合メモリの管理方法は似ています。Apple Siliconにおけるメモリ管理に特化した意味のある優位性はどちらにもありません。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[Mac Mini M4はローカルLLMに向いていますか?](/ja/prompt-bites/mac-mini-m4-local-llm) — 基本構成とPro構成の比較',
          '[eGPUなしのMacBook Airに最適なローカルLLM](/ja/prompt-bites/best-local-llm-macbook-air-no-egpu) — エントリーレベルのApple Silicon層',
          '[70BモデルにどれだけのVRAMが必要?](/ja/prompt-bites/vram-for-70b-model) — メモリ計算の基礎',
          '[2026年版 ローカルLLM向けGPU購入ガイド](/ja/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 統合メモリでは足りなくなり、専用VRAMが欲しくなったときに',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-ko.webp',
    title: '2026년 32GB 통합 메모리 Mac을 위한 최적의 로컬 LLM은?',
    seoTitle: '32GB 통합 메모리 Mac 최적 로컬 LLM 2026',
    metaDescription: '32GB Mac에 맞는 로컬 LLM: Q4 32B 모델(약 18-20GB)을 쓰고 macOS용 8GB를 남깁니다. 32GB를 제공하는 Mac과 더 큰 용량이 필요한 경우를 정리합니다.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: '32GB 통합 메모리 Mac(Mac mini 또는 MacBook Pro) 구매자로 모델 크기를 선택하는 사람',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>32GB 통합 메모리 Mac에서 최적의 로컬 LLM은 Qwen3 32B와 같은 32B 모델을 Q4 양자화로 구동하는 것이며, 약 18-20GB가 필요해 macOS용 8GB를 확보하면 컨텍스트용으로 약 4-6GB가 남습니다.</strong> 32GB는 32B Q4 모델에 적합한 실질적인 목표치이지 절대적인 최소치는 아닙니다 — 실제 여유 공간은 양자화 수준, 컨텍스트 길이, 함께 실행 중인 다른 프로그램에 따라 달라집니다. 32B를 넘어서는 경우에는 48GB나 64GB가 더 나은 선택입니다. 2026년 12월 11일 Apple 사양 페이지 기준으로 32GB는 M6 Mac mini, M6 MacBook Pro, M5 MacBook Air에서 선택할 수 있으며, M5 Pro 모델은 24GB 다음이 48GB입니다.',
    toc: [
      { label: '최적의 선택: Q4의 32B 모델', anchor: '#best-pick' },
      { label: '어떤 32GB Mac을 선택할까?', anchor: '#which-mac' },
      { label: '32GB에서 14B 대 32B 대 70B', anchor: '#comparison' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    quickAnswerTop: {
      ko: {
        question: '32GB 통합 메모리 Mac을 위한 최적의 로컬 LLM은 무엇입니까?',
        answer: 'Q4의 Qwen3 32B가 32GB 통합 메모리 Mac에 가장 적합합니다 — 약 18-20GB가 필요해 macOS용 8GB를 확보하면 컨텍스트용으로 약 4-6GB가 남습니다. Mac은 메모리 용량을 기준으로 고르십시오. 2026년 12월 11일 기준으로 Apple은 M6 Mac mini, M6 MacBook Pro, M5 MacBook Air에서 32GB를 제공합니다. M5 Pro 버전에는 32GB 옵션이 없고 24GB 다음이 48GB입니다.',
        bullets: [
          'Q4_K_M의 32B 모델은 약 18-20GB가 필요합니다 — 32GB Mac에서 macOS용 8GB를 확보하면 컨텍스트용으로 약 4-6GB가 남습니다.',
          'macOS용으로 항상 최소 8GB를 확보해야 하므로, 전체 32GB가 아니라 약 24GB를 실질적인 사용 가능 한계로 취급하십시오.',
          '70B급 품질을 원한다면 32GB는 실용적인 양자화 수준에서 너무 빠듯합니다 — 대신 48GB나 64GB를 고려하십시오.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '최적의 선택: 32B 모델(예: Qwen3 32B)을 Q4에서 — 약 18-20GB가 필요하며 총 32GB에서 편안합니다',
          '약 24GB를 실질적인 사용 가능 한계로 취급하십시오 — macOS용으로 항상 최소 8GB를 확보하십시오',
          '70B 모델은 Q4에서 32GB에 편안하게 맞지 않습니다 — 그것이 목표라면 48GB 이상을 선택하십시오',
          '칩 세대가 아니라 통합 메모리 용량을 기준으로 구매하십시오 — Apple의 Mac mini와 MacBook Pro 라인업 모두 2026년에 칩이 바뀌었습니다',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '최적의 선택: Q4의 32B 모델',
        content: [
          '<strong>32GB 통합 메모리 Mac은 Q4 양자화의 32B급 모델에 적합한 실질적인 목표치입니다 — 모델은 약 18-20GB가 필요해 macOS용 8GB를 확보하면 컨텍스트 윈도우와 백그라운드 앱용으로 약 4-6GB가 남습니다.</strong> 이는 모든 Apple Silicon Mac에 적용되는 것과 동일한 통합 메모리가 곧 VRAM이라는 논리입니다 — 별도의 GPU 메모리 풀을 걱정할 필요가 없습니다.',
          '사양표의 전체 32GB 수치를 기준으로 계획하지 마십시오. macOS 자체를 위해 항상 최소 8GB를 확보해야 하며, 백그라운드 프로세스가 더 추가될 수 있습니다. 광고된 32GB가 아니라 모델과 컨텍스트를 합쳐 약 24GB를 현실적인 사용 가능 한계로 취급하십시오.',
          '70B 모델은 32GB에서 실용적인 양자화 수준으로 맞지 않습니다. Q4에서 약 40GB가 필요합니다. 70B급 품질이 특별히 필요하다면 48GB나 64GB 통합 메모리 구성을 대신 검토하십시오 — 70B를 구동할 것을 기대하며 32GB를 구매하지 마십시오.',
          '같은 크기대의 최신 모델도 시도해 볼 만합니다. [Qwen3.6 27B](https://ollama.com/library/qwen3.6)와 [Gemma 4 31B](https://ollama.com/library/gemma4)의 기본 다운로드는 Ollama 라이브러리에서 각각 약 20GB 이하이므로, 컨텍스트를 적당히 잡으면 같은 메모리 예산에 들어갑니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Mac mini 32GB 구성 확인하기',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'MacBook Pro 32GB 구성 확인하기',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: '어떤 32GB Mac을 선택할까?',
        content: [
          '<strong>Mac mini: 가성비 선택.</strong> 32GB Mac mini는 작고 조용한 로컬 AI 컴퓨터입니다. 2026년 12월 11일 [Mac mini 사양 페이지](https://www.apple.com/mac-mini/specs/) 기준으로 32GB는 M6 모델에서 선택할 수 있고, M5 Pro 모델은 24GB 다음이 48GB 또는 64GB입니다. 메모리는 구매할 때 정해지며 나중에 늘릴 수 없습니다.',
          '<strong>MacBook Pro: 이동성이 필요한 경우.</strong> 책상 밖에서 모델을 구동해야 할 때만 선택하십시오. [MacBook Pro 사양 페이지](https://www.apple.com/macbook-pro/specs/)에는 M6 모델에 32GB가 있고, M5 Pro와 M5 Max는 다른 용량(24GB 또는 36GB부터)입니다. [M5 MacBook Air](https://www.apple.com/macbook-air/specs/)도 32GB로 구성할 수 있습니다.',
          '어느 쪽을 선택하든 칩 이름이 아니라 통합 메모리 수치를 기준으로 구매하십시오 — 이 작업 부하에서는 Qwen3 32B를 구동하는 32GB 구성이 최근 Apple Silicon 세대 전반에서 비슷한 성능을 보입니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Mac mini 32GB 가격 확인하기',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'MacBook Pro 32GB 가격 확인하기',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '32GB에서 14B 대 32B 대 70B',
        content: [
          'Q4의 14B 모델은 32GB에서 큰 여유를 두고 실행됩니다 — 쉽게 맞습니다. Q4의 32B 모델은 최적점입니다: 전체 정밀도 대비 최소한의 품질 손실로 잘 조정된 양자화이며, 실질적인 약 24GB 한계(32GB에서 macOS용 8GB를 뺀 값)의 대부분을 사용하며, 컨텍스트용으로는 약 4-6GB만 남습니다. 70B 모델은 실용적인 양자화 수준으로 맞지 않습니다(Q4는 약 40GB가 필요합니다). 공격적인 Q2_K 압축은 기술적으로 가능하지만 충분한 품질을 희생하기 때문에, 정밀도에 민감한 작업에서는 잘 양자화된 32B 모델보다 나은 선택이 되는 경우가 드뭅니다.',
          '70B를 구동할 목적으로만 32GB Mac을 구매하지 마십시오 — 70B급 품질이 실제 목표라면 처음부터 48GB나 64GB 구성이 올바른 선택입니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'macOS용으로 통합 메모리를 얼마나 확보해야 합니까?',
            a: '최소 8GB를 확보하십시오. macOS 자체만으로도 갓 부팅한 시스템에서 대략 4-6GB를 사용하며, 브라우저와 다른 앱을 열면 더 늘어나므로 광고된 총량에서 항상 8GB를 빼십시오. 모델 크기를 산정할 때 이를 고려하십시오 — 광고된 전체 통합 메모리 수치가 LLM에서 모두 사용 가능하다고 가정하지 마십시오.',
          },
          {
            q: '32GB 통합 메모리는 32GB VRAM과 같습니까?',
            a: 'LLM 크기 산정 목적으로는 기능적으로 그렇습니다. Apple Silicon은 CPU와 GPU 간에 하나의 메모리 풀을 공유하므로, 통합 메모리 수치가 전용 GPU의 VRAM 용량과 비교할 숫자입니다.',
          },
          {
            q: '32GB 대신 48GB를 구매해야 합니까?',
            a: '예산이 허락하고 더 많은 컨텍스트 여유와 함께 편안한 32B 구동을 원하거나, 중간 양자화에서 더 큰 모델을 시도하고 싶다면 48GB는 의미 있는 업그레이드입니다. 32GB는 32B급 모델에 적합한 실질적인 목표치이지, 모두에게 이상적인 양은 아닙니다.',
          },
          {
            q: '32GB 로컬 LLM 설정에는 Mac mini와 MacBook Pro 중 무엇이 좋습니까?',
            a: '이동성이 필요 없다면 최고의 가성비를 위해 Mac mini를 선택하십시오 — 동등한 MacBook Pro보다 낮은 가격에 동일한 메모리 용량을 제공합니다. 데스크에서 벗어나 모델을 구동해야 하는 경우에만 MacBook Pro를 선택하십시오.',
          },
          {
            q: 'Ollama나 LM Studio 중 어느 것이 통합 메모리를 더 잘 처리합니까?',
            a: '둘 다 내부적으로 Apple의 Metal 백엔드를 사용하며 통합 메모리를 유사하게 관리합니다. Apple Silicon의 메모리 관리에서 어느 쪽도 특별한 우위를 갖지 않습니다.',
          },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[Mac Mini M4는 로컬 LLM에 적합합니까?](/ko/prompt-bites/mac-mini-m4-local-llm) — 기본 및 Pro 구성 비교',
          '[eGPU 없는 MacBook Air를 위한 최적의 로컬 LLM](/ko/prompt-bites/best-local-llm-macbook-air-no-egpu) — 입문형 Apple Silicon 등급',
          '[70B 모델에는 얼마나 많은 VRAM이 필요합니까?](/ko/prompt-bites/vram-for-70b-model) — 근본적인 메모리 계산',
          '[2026년 로컬 LLM GPU 구매 가이드](/ko/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 통합 메모리로 부족해져 전용 VRAM이 필요할 때',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-pt.webp',
    title: 'Melhor LLM Local para um Mac com 32GB de Memória Unificada em 2026',
    seoTitle: 'Melhor LLM local para Mac com 32GB de memória 2026',
    metaDescription: 'Melhor LLM local para um Mac de 32GB: um modelo 32B em Q4 (cerca de 18-20GB), com 8GB para o macOS. Quais Macs oferecem 32GB e quando vale ter mais.',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores de um Mac com 32GB de memória unificada (Mac Mini ou MacBook Pro) escolhendo o tamanho do modelo',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>Em um Mac com 32GB de memória unificada, o melhor LLM local é um modelo de 32B — como o Qwen3 32B — em quantização Q4, que precisa de aproximadamente 18-20GB e, após os 8GB reservados para o macOS, deixa cerca de 4-6GB para o contexto.</strong> 32GB é um bom alvo prático para modelos 32B em Q4, não um mínimo rígido — a folga real depende da quantização, do tamanho do contexto e do que mais está rodando. Para qualquer coisa além de 32B, 48GB ou 64GB é a escolha melhor. Verificado em 11 de dezembro de 2026 nas especificações da Apple: há 32GB no Mac Mini M6, no MacBook Pro M6 e no MacBook Air M5, enquanto os modelos M5 Pro pulam de 24GB para 48GB.',
    toc: [
      { label: 'Melhor Escolha: Modelos de 32B em Q4', anchor: '#best-pick' },
      { label: 'Qual Mac de 32GB Escolher?', anchor: '#which-mac' },
      { label: '14B vs 32B vs 70B em 32GB', anchor: '#comparison' },
      { label: 'Perguntas Frequentes', anchor: '#faq' },
      { label: 'Leitura Relacionada', anchor: '#related' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Qual é o melhor LLM local para um Mac com 32GB de memória unificada?',
        answer: 'O Qwen3 32B em Q4 é o melhor ajuste para um Mac com 32GB de memória unificada — precisa de ~18-20GB, deixando cerca de 4-6GB para o contexto após reservar 8GB para o macOS. Escolha o Mac pela capacidade de memória: em 11 de dezembro de 2026, a Apple oferece 32GB no Mac Mini M6, no MacBook Pro M6 e no MacBook Air M5. As versões M5 Pro não têm opção de 32GB e pulam de 24GB para 48GB.',
        bullets: [
          'Um modelo de 32B em Q4_K_M precisa de aproximadamente 18-20GB — cabe em um Mac de 32GB e deixa cerca de 4-6GB para o contexto após os 8GB reservados para o macOS.',
          'Reserve sempre pelo menos 8GB para o macOS, então trate ~24GB como o teto prático utilizável, não os 32GB completos.',
          'Para qualidade de classe 70B, 32GB é apertado demais em um nível de quantização útil — procure 48GB ou 64GB.',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Melhor escolha: um modelo de 32B (ex.: Qwen3 32B) em Q4 — precisa de ~18-20GB, confortável em 32GB totais',
          'Trate ~24GB como o teto prático utilizável — reserve sempre pelo menos 8GB para o macOS',
          '70B em Q4 não cabe confortavelmente em 32GB — vá de 48GB+ se esse for o objetivo',
          'Compre pela capacidade de memória unificada, não pela geração do chip — as linhas Mac Mini e MacBook Pro da Apple mudaram de chip em 2026',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhor Escolha: Modelos de 32B em Q4',
        content: [
          '<strong>Um Mac com 32GB de memória unificada é um bom alvo prático para modelos de classe 32B em quantização Q4 — o modelo precisa de aproximadamente 18-20GB, deixando cerca de 4-6GB para a janela de contexto e os apps em segundo plano após reservar 8GB para o macOS.</strong> Essa é a mesma lógica de memória-unificada-equivale-a-VRAM que se aplica em todos os Macs Apple Silicon: não há um pool de memória de GPU separado a se preocupar.',
          'Não planeje em torno do número completo de 32GB da ficha técnica. Reserve sempre pelo menos 8GB para o próprio macOS, e processos em segundo plano podem adicionar mais. Trate aproximadamente 24GB como o teto realista utilizável para modelo mais contexto, não os 32GB anunciados.',
          'Um modelo de 70B não cabe em um nível de quantização útil em 32GB: precisa de cerca de 40GB em Q4. Se você precisa especificamente de qualidade de classe 70B, procure uma configuração de memória unificada de 48GB ou 64GB — não compre 32GB esperando rodar 70B.',
          'Vale testar também modelos mais novos do mesmo porte: os downloads padrão do [Qwen3.6 27B](https://ollama.com/library/qwen3.6) e do [Gemma 4 31B](https://ollama.com/library/gemma4) têm cerca de 20GB ou menos na biblioteca do Ollama e cabem no mesmo orçamento de memória com um contexto moderado.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Veja a configuração do Mac Mini 32GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Veja a configuração do MacBook Pro 32GB',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: 'Qual Mac de 32GB Escolher?',
        content: [
          '<strong>Mac Mini: a escolha de custo-benefício.</strong> Um Mac Mini de 32GB é uma máquina de IA local compacta e silenciosa. Segundo a [ficha técnica do Mac Mini](https://www.apple.com/mac-mini/specs/), consultada em 11 de dezembro de 2026, os 32GB são opção no modelo M6; o modelo M5 Pro pula de 24GB para 48GB ou 64GB. A memória é escolhida na compra e não pode ser ampliada depois.',
          '<strong>MacBook Pro: se você precisa de mobilidade.</strong> Escolha-o apenas se precisar rodar modelos longe da mesa. A [ficha técnica do MacBook Pro](https://www.apple.com/macbook-pro/specs/) lista 32GB no modelo M6; M5 Pro e M5 Max têm outras capacidades (a partir de 24GB ou 36GB). O [MacBook Air com M5](https://www.apple.com/macbook-air/specs/) também pode ser configurado com 32GB.',
          'De qualquer forma, compre pelo valor de memória unificada, não pelo nome do chip — uma configuração de 32GB rodando o Qwen3 32B tem desempenho semelhante nas gerações recentes de Apple Silicon para essa carga de trabalho.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini (32GB unified memory)',
            productCategory: 'desktop',
            label: 'Veja os preços do Mac Mini 32GB',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro (32GB unified memory)',
            productCategory: 'laptop',
            label: 'Veja os preços do MacBook Pro 32GB',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '14B vs 32B vs 70B em 32GB',
        content: [
          'Um modelo de 14B em Q4 roda com folga generosa em 32GB — um encaixe fácil. Um modelo de 32B em Q4 é o ponto ideal: quantização bem calibrada com perda mínima de qualidade em relação à precisão total, e usa a maior parte do teto prático de cerca de 24GB (32GB menos 8GB para o macOS), deixando só cerca de 4-6GB para o contexto. Um modelo de 70B não cabe em um nível de quantização útil (Q4 precisa de ~40GB); um Q2_K agressivo é tecnicamente possível, mas troca qualidade suficiente para raramente ser a escolha melhor do que um 32B bem quantizado em tarefas sensíveis à precisão.',
          'Não compre um Mac de 32GB especificamente para rodar 70B — se qualidade de classe 70B é realmente o objetivo, uma configuração de 48GB ou 64GB é o alvo certo desde o início.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'Quanta memória unificada devo reservar para o macOS?',
            a: 'Reserve pelo menos 8GB. O macOS sozinho usa aproximadamente 4-6GB em um sistema recém-inicializado e mais quando você abre um navegador e outros apps, então subtraia sempre 8GB do valor anunciado. Considere isso ao dimensionar um modelo — não presuma que o número completo de memória unificada anunciado está disponível para o LLM.',
          },
          {
            q: '32GB de memória unificada é o mesmo que 32GB de VRAM?',
            a: 'Funcionalmente, sim, para fins de dimensionamento de LLM. O Apple Silicon compartilha um único pool de memória entre CPU e GPU, então o número de memória unificada é o valor a comparar com a capacidade de VRAM de uma GPU dedicada.',
          },
          {
            q: 'Devo pegar 48GB em vez de 32GB?',
            a: 'Se seu orçamento permitir e você quiser rodar um 32B confortável com mais espaço de contexto, ou tentar modelos maiores em quantização moderada, 48GB é um passo significativo acima. 32GB é um bom alvo prático para modelos de classe 32B, não a quantidade ideal para todo mundo.',
          },
          {
            q: 'Mac Mini ou MacBook Pro para uma configuração de LLM local de 32GB?',
            a: 'Mac Mini para o melhor custo-benefício se você não precisa de mobilidade — mesma capacidade de memória por um preço menor que um MacBook Pro equivalente. MacBook Pro apenas se você realmente precisa rodar modelos fora de casa.',
          },
          {
            q: 'O Ollama ou o LM Studio lida melhor com memória unificada?',
            a: 'Ambos usam o backend Metal da Apple por baixo e gerenciam memória unificada de forma similar. Nenhum tem uma vantagem significativa específica de gerenciamento de memória no Apple Silicon.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leitura Relacionada',
        items: [
          '[O Mac Mini M4 É Bom para LLMs Locais?](/pt/prompt-bites/mac-mini-m4-local-llm) — as configurações base e Pro comparadas',
          '[Melhor LLM Local para um MacBook Air Sem eGPU](/pt/prompt-bites/best-local-llm-macbook-air-no-egpu) — a faixa de entrada do Apple Silicon',
          '[Quanta VRAM Você Precisa para um Modelo de 70B?](/pt/prompt-bites/vram-for-70b-model) — a matemática de memória por trás disso',
          '[Guia de Compra de GPU para LLMs Locais 2026](/pt/power-local-llm/best-gpu-buying-guide-local-llm-2026) — para quando a memória unificada não for suficiente e você quiser VRAM dedicada',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    heroImage: '/images/best-local-llm-32gb-unified-memory-mac-overview-hero-zh.webp',
    title: '2026年32GB统一内存Mac的最佳本地LLM是什么？',
    seoTitle: '2026年32GB统一内存Mac最佳本地LLM怎么选',
    metaDescription: '2026年32GB统一内存Mac的最佳本地LLM：Q4下的32B模型（约18-20GB），并为macOS预留8GB。Mac mini对比MacBook Pro，以及哪些机型提供32GB、何时直接选48GB或64GB。',
    publishDate: '2026-07-14',
    dateModified: '2026-12-11',
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-11',
    last_full_refresh: '2026-12-11',
    next_seo_review_due: '2026-10-01',
    last_seo_review: '2026-08-26',
    current_models_mentioned: ['Qwen3 32B'],
    current_hardware_mentioned: ['Mac mini', 'MacBook Pro'],
    educationalLevel: 'Intermediate',
    audience: '选择模型规模的32GB统一内存Mac（Mac mini或MacBook Pro）买家',
    affiliateDisclosure: true,
    parentArticle: '/power-local-llm/best-mac-for-local-ai-2026',
    siblingBites: ['mac-mini-m4-local-llm', 'best-local-llm-macbook-air-no-egpu'],
    is_living_page: false,
    leadAnswerBlock: '<strong>在32GB统一内存Mac上，最佳本地LLM是32B模型——例如Qwen3 32B——采用Q4量化，大约需要18-20GB，预留8GB给macOS后，还剩约4-6GB用于上下文。</strong>32GB是32B Q4模型的一个实用目标，而非硬性下限——实际余量取决于量化方式、上下文长度以及同时运行的其他程序。如果需要超过32B的模型，48GB或64GB是更好的选择。据苹果规格页面（2026年12月11日查阅），M6版Mac mini、M6版MacBook Pro和M5版MacBook Air提供32GB，而M5 Pro机型从24GB直接跳到48GB。',
    toc: [
      { label: '最佳选择：Q4下的32B模型', anchor: '#best-pick' },
      { label: '该选哪款32GB Mac？', anchor: '#which-mac' },
      { label: '32GB上的14B对比32B对比70B', anchor: '#comparison' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    quickAnswerTop: {
      zh: {
        question: '32GB统一内存Mac的最佳本地LLM是什么？',
        answer: 'Q4版本的Qwen3 32B最适合32GB统一内存Mac——大约需要18-20GB，预留8GB给macOS后，还剩约4-6GB用于上下文。选购Mac应以内存容量为准：截至2026年12月11日，苹果在M6版Mac mini、M6版MacBook Pro和M5版MacBook Air上提供32GB。M5 Pro版本没有32GB选项，从24GB直接到48GB。',
        bullets: [
          '32B模型在Q4_K_M下大约需要18-20GB——在32GB Mac上可以装下，预留8GB给macOS后，还剩约4-6GB用于上下文。',
          '应始终为macOS至少预留8GB，因此应把约24GB视为实际可用上限，而非完整的32GB。',
          '对于70B级别的质量，32GB在实用的量化水平下过于紧张——应考虑48GB或64GB。',
        ],
        updatedDate: '2026-12',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '最佳选择：32B模型（如Qwen3 32B）的Q4版本——大约需要18-20GB，在32GB总量下轻松容纳',
          '把约24GB当作实际可用上限——始终为macOS至少预留8GB',
          '70B在Q4下无法舒适地装入32GB——如果这是你的目标，应选择48GB以上',
          '购买时应关注统一内存容量，而非芯片世代——苹果的Mac mini和MacBook Pro系列在2026年都完成了芯片换代',
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '最佳选择：Q4下的32B模型',
        content: [
          '<strong>32GB统一内存Mac是Q4量化的32B级模型的一个实用目标——模型大约需要18-20GB，预留8GB给macOS后，为上下文窗口和后台应用留出约4-6GB。</strong>这与适用于所有Apple Silicon Mac的「统一内存等于显存」逻辑相同：不存在需要担心的独立GPU内存池。',
          '不要按规格表上完整的32GB数字来规划。应始终为macOS本身至少预留8GB，后台进程还可能占用更多。将大约24GB视为模型加上下文的实际可用上限，而非宣传的32GB。',
          '70B模型在实用的量化水平下无法装入32GB：它在Q4下大约需要40GB。如果你确实需要70B级别的质量，应改为选择48GB或64GB的统一内存配置——不要抱着运行70B的期望购买32GB机型。',
          '同一级别的新模型也值得一试：[Qwen3.6 27B](https://ollama.com/library/qwen3.6)和[Gemma 4 31B](https://ollama.com/library/gemma4)在Ollama模型库中的默认下载大小都在20GB左右或以下，使用适中的上下文长度即可放进同样的内存预算。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini（32GB统一内存）',
            productCategory: 'desktop',
            label: '查看Mac mini 32GB配置',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro（32GB统一内存）',
            productCategory: 'laptop',
            label: '查看MacBook Pro 32GB配置',
          },
        ],
      },
      whichMac: {
        id: 'which-mac',
        title: '该选哪款32GB Mac？',
        content: [
          '<strong>Mac mini：性价比之选。</strong>32GB的Mac mini是一台小巧安静的本地AI设备。据[Mac mini规格页面](https://www.apple.com/mac-mini/specs/)（2026年12月11日查阅），M6机型可选32GB；M5 Pro机型从24GB直接到48GB或64GB。内存在购买时确定，之后无法升级。',
          '<strong>MacBook Pro：需要移动办公时选择。</strong>只有需要离开桌面运行模型时才选它。[MacBook Pro规格页面](https://www.apple.com/macbook-pro/specs/)显示M6机型提供32GB，M5 Pro和M5 Max则是其他容量（24GB或36GB起）。[M5版MacBook Air](https://www.apple.com/macbook-air/specs/)也可配置32GB。',
          '无论选哪款，购买时都应关注统一内存数字，而非芯片名称——运行Qwen3 32B时，32GB配置在近几代Apple Silicon上的表现相近。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Mac+mini+32GB+unified+memory',
            productName: 'Mac mini（32GB统一内存）',
            productCategory: 'desktop',
            label: '查看Mac mini 32GB价格',
          },
          {
            url: 'https://www.amazon.com/s?k=MacBook+Pro+32GB+unified+memory',
            productName: 'MacBook Pro（32GB统一内存）',
            productCategory: 'laptop',
            label: '查看MacBook Pro 32GB价格',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: '32GB上的14B对比32B对比70B',
        content: [
          '14B模型在Q4下运行时余量充裕，轻松适配32GB。32B模型在Q4下是最佳平衡点：量化校准良好，相比全精度模型质量损失极小，且能充分利用约24GB的实际上限（32GB减去给macOS的8GB），仅为上下文留下约4-6GB。70B模型在实用的量化水平下无法装入（Q4需要约40GB）；技术上可以通过激进的Q2_K压缩勉强装下，但在对精度敏感的任务上，这种压缩带来的质量损失通常使其不如经过良好量化的32B模型。',
          '不要专门为运行70B而购买32GB的Mac——如果70B级别的质量才是真正的目标，从一开始就应该选择48GB或64GB配置。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '应为macOS预留多少统一内存？',
            a: '至少预留8GB。macOS本身在刚启动的系统上就占用约4-6GB，打开浏览器和其他应用后会更多，因此应始终从宣传的总容量中扣除8GB。规划模型规模时要考虑这一点——不要假设完整的宣传统一内存数字都可供LLM使用。',
          },
          {
            q: '32GB统一内存等同于32GB显存吗？',
            a: '就LLM规模计算而言，功能上是等同的。Apple Silicon在CPU和GPU之间共享同一个内存池，因此统一内存数字就是应与独立GPU显存容量比较的数字。',
          },
          {
            q: '我应该选48GB而不是32GB吗？',
            a: '如果预算允许，并且你想要更舒适地运行32B、留有更多上下文余量，或想尝试更大的模型（中等量化），48GB是有意义的升级。32GB是32B级模型的一个实用目标，而非适合所有人的理想数量。',
          },
          {
            q: '本地LLM设置该选Mac mini还是MacBook Pro？',
            a: '如果不需要移动性，Mac mini性价比最高——在同等内存容量下价格低于对应的MacBook Pro。只有确实需要离开桌面运行模型时才选MacBook Pro。',
          },
          {
            q: 'Ollama还是LM Studio能更好地处理统一内存？',
            a: '两者底层都使用苹果的Metal后端，管理统一内存的方式也相似。在Apple Silicon的内存管理方面，两者都没有明显优势。',
          },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[Mac Mini M4适合本地LLM吗？](/zh/prompt-bites/mac-mini-m4-local-llm) — 基础版和Pro版配置对比',
          '[没有eGPU的MacBook Air最佳本地LLM](/zh/prompt-bites/best-local-llm-macbook-air-no-egpu) — 入门级Apple Silicon档位',
          '[70B模型需要多少显存？](/zh/prompt-bites/vram-for-70b-model) — 底层内存计算方法',
          '[2026年本地LLM GPU购买指南](/zh/power-local-llm/best-gpu-buying-guide-local-llm-2026) — 当统一内存不够用、需要独立显存时',
        ],
      },
    },
  },
}
