import type { Language } from '@/lib/blog/blogContent'
import type { PromptBiteArticle } from '../types'

export const article: Partial<Record<Language, PromptBiteArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Best Intel Arc GPU for Local LLMs: Arc B580 12GB',
    seoTitle: 'Best Intel Arc GPU for Local LLMs: Arc B580 12GB',
    metaDescription: 'The best Intel Arc GPU for local LLMs is the B580 12GB: from $379.99 new on 1 January 2027, about 70 tok/s on a 7B model. B570 and A770 compared.',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'Buyers considering Intel Arc as a cheaper alternative to NVIDIA for local LLMs',
    affiliateDisclosure: true,
    affiliatePage: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**The best Intel Arc GPU for local LLMs is the Arc B580 12GB: from $379.99 new, at about 70 tok/s on a 7B model in llama.cpp.** Buy it new: the in-store price at [Micro Center](https://vga.live/gpus/arc-b580) on 1 January 2027 was below the $402 used median. This is our editorial pick, ranked on memory, documented software support, speed and price. Speed: [llama.cpp Vulkan scoreboard](https://github.com/ggml-org/llama.cpp/discussions/10879), community-submitted, Llama 2 7B Q4_0, not our tests. Used price: median of 32 eBay US sales including shipping, checked 23 December 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)).',
    toc: [
      { label: 'Best Pick: Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 vs an NVIDIA RTX 3060 12GB', anchor: '#comparison' },
      { label: 'Best Alternatives', anchor: '#alternatives' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related' },
    ],
    quickAnswerTop: {
      en: {
        question: 'What is the best Intel Arc GPU for local LLMs?',
        answer: 'The Intel Arc B580 12GB. It was listed from $379.99 new in Micro Center stores on 1 January 2027 and reaches about 70 tok/s on Llama 2 7B Q4_0 in the llama.cpp Vulkan scoreboard, ahead of the A770 (about 53) and B570 (about 50).',
        bullets: [
          'Arc B580 12GB: 2 GB more memory than the B570, and listed in the llama.cpp SYCL support table.',
          'No CUDA: Ollama documents Vulkan for additional GPU support, and llama.cpp documents a SYCL backend for Intel GPUs.',
          'For a new setup, run Ollama with Vulkan, or llama.cpp with Vulkan or SYCL.',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Best Arc card: B580 12GB, from $379.99 new (Micro Center stores, 1 January 2027)',
          '7B speed in the llama.cpp Vulkan scoreboard: B580 about 70 tok/s, A770 about 53, B570 about 50',
          'Used B580: $402 median, so buy new while the store price is lower',
          'Software: use Vulkan or SYCL through Ollama or llama.cpp',
          'A770 16GB: choose it only if you need 16 GB; used median $450',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'The best Intel Arc GPU for local LLMs is the B580 12GB: from $379.99 new and about 70 tok/s on a 7B model.' },
          { type: 'plain-terms', text: 'Buy the B580 new. If you want CUDA instead, a used RTX 3060 12GB had a $357 median and measured about 76 tok/s in the same scoreboard.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Best Pick: Intel Arc B580 12GB',
        content: [
          '<strong>Buy the Arc B580 12GB.</strong> It is the fastest of the three Arc cards here in the <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp Vulkan scoreboard</a>: about 70 tok/s on Llama 2 7B Q4_0, against about 53 for the A770 and 50 for the B570 (community-submitted, not our tests). A 14B model at Q4 is 9.0 GB in <a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">Ollama’s Qwen 2.5 listing</a>, which leaves about 3 GB on a 12 GB card for context and overhead.',
          'Software needs a check first. The <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama GPU docs</a> describe additional GPU support on Windows and Linux through Vulkan, enabled by default when the backend is installed; Linux needs Intel’s driver components. They do not list Arc models by name. The <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cpp SYCL docs</a> list the Arc B580 as supported. IPEX-LLM, once a common Arc route, is <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">archived on GitHub</a>: Intel says it will give no more fixes, and the notice cites known security issues.',
          '<strong>Buy it if:</strong> you want a new 12 GB card and accept some setup checking. <strong>Skip it if:</strong> your tools assume CUDA; then an NVIDIA card is the safer choice in our view.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Check Intel Arc B580 price on Amazon',
          },
          {
            url: 'https://www.newegg.com/p/pl?d=Intel%20Arc%20B580',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Check Intel Arc B580 price on Newegg',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 vs an NVIDIA RTX 3060 12GB',
        content: [
          '<strong>Take the B580 for a new card, the used RTX 3060 12GB for CUDA.</strong> Both have 12 GB. The B580 was listed from $379.99 new at <a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a> on 1 January 2027; the used RTX 3060 12GB had a $357 median over 232 eBay US sales including shipping, checked 23 December 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>).',
          'In the <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp Vulkan scoreboard</a> the RTX 3060 generates at about 76 tok/s against 70 for the B580, and reads prompts about three times as fast (about 1,816 against 621 tok/s). These are community results on Llama 2 7B Q4_0. Choose the B580 if you want a new card with a seller’s warranty and your tool supports Vulkan or SYCL.',
        ],
        columns: ['Card', 'VRAM', 'US price and basis', '7B tok/s (Vulkan)', 'Software'],
        rows: [
          { Card: 'Arc B580', VRAM: '12 GB', 'US price and basis': 'From $379.99 new, Jan 1', '7B tok/s (Vulkan)': '70', Software: 'Vulkan / SYCL' },
          { Card: 'RTX 3060 (used)', VRAM: '12 GB', 'US price and basis': '$357 median, Dec 23', '7B tok/s (Vulkan)': '76', Software: 'CUDA' },
          { Card: 'Arc B570 (used)', VRAM: '10 GB', 'US price and basis': '$320 typical, Dec 31', '7B tok/s (Vulkan)': '50', Software: 'Vulkan / SYCL' },
          { Card: 'Arc A770 16GB (used)', VRAM: '16 GB', 'US price and basis': '$450 median, Dec 31', '7B tok/s (Vulkan)': '53', Software: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Check RTX 3060 12GB price',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Best Alternatives',
        content: [
          '<strong>Intel Arc B570 10GB</strong>: the budget choice if 10 GB is enough. No store tracked by <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> had it new on 1 January 2027; the latest restock, $289.99 at Newegg on 29 December, sold out after about four hours. Used, the typical eBay US price was $320 including shipping (9 sales, 18–29 December, <a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>). With 10 GB, plan on 7B–8B models; a 14B model at Q4 is very tight.',
          '<strong>Intel Arc A770 16GB</strong>: pick it only if you need 16 GB. The used median was $450 including shipping (9 sales, 18–29 December, <a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>), and the scoreboard shows about 53 tok/s on the 7B test against 70 for the B580. The llama.cpp SYCL docs list it as supported.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'Check Intel Arc B570 price',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'Check Intel Arc A770 price',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Ollama support Intel Arc GPUs?',
            a: 'Ollama documents additional GPU support on Windows and Linux through Vulkan, which is enabled by default when the backend is installed. On Linux you need Intel driver components. Its GPU docs do not list Arc models by name, so confirm that your model runs on the GPU after setup.',
          },
          {
            q: 'Is IPEX-LLM still maintained?',
            a: 'No. Intel has archived the IPEX-LLM repository on GitHub. Its notice says Intel will not provide fixes or new releases and that the project has known security issues. For a new setup, use a maintained route such as Ollama with Vulkan or llama.cpp with Vulkan or SYCL.',
          },
          {
            q: 'Does Intel Arc support CUDA?',
            a: 'No. CUDA is NVIDIA’s platform. On Arc, local LLM tools use other backends, for example Vulkan or SYCL. Check that each tool you rely on supports one of them.',
          },
          {
            q: 'Is the Arc A770 16GB a better buy than the B580 12GB?',
            a: 'Only if you need 16 GB. The A770 had a $450 used median on eBay US (18–29 December 2026) against $379.99 for a new B580 on 1 January 2027, and it was slower on the 7B scoreboard test (about 53 against 70 tok/s). These are community results, not our tests.',
          },
          {
            q: 'Can I use an Intel Arc and an NVIDIA GPU in one PC?',
            a: 'The cards can share a PC if the board, space and power supply allow it, but do not assume a local LLM tool can pool their memory. Check the multi-GPU documentation of your tool. We have not tested a mixed setup.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Related Reading',
        items: [
          '[Best GPU Under $300 for Local LLMs](/prompt-bites/best-gpu-under-300-local-llm): options at a firm $300 limit',
          '[MLX vs Ollama vs llama.cpp](/prompt-bites/mlx-vs-ollama-vs-llamacpp): how the inference engines differ',
          '[GPU Buying Guide for Local LLMs](/power-local-llm/best-gpu-buying-guide-local-llm): options across other budgets',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'أفضل بطاقة Intel Arc لتشغيل LLM محليًا: Arc B580 12GB',
    seoTitle: 'أفضل بطاقة Intel Arc لتشغيل LLM محليًا: Arc B580',
    metaDescription: 'أفضل بطاقة Intel Arc للنماذج المحلية هي B580 12GB: جديدة من 379.99 دولارًا في 1 يناير 2027 ونحو 70 توكن/ث مع نموذج 7B. مقارنة مع B570 وA770.',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'المشترون الذين يفكرون في Intel Arc كبديل أرخص من NVIDIA لتشغيل LLM محليًا',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**أفضل بطاقة Intel Arc لتشغيل النماذج المحلية هي Arc B580 12GB: جديدة ابتداءً من 379.99 دولارًا، وبنحو 70 توكن/ث مع نموذج 7B في llama.cpp.** اشترِها جديدة: سعر المتجر لدى [Micro Center](https://vga.live/gpus/arc-b580) في 1 يناير 2027 كان أقل من وسيط المستعمل البالغ 402 دولارًا. هذا اختيارنا التحريري بحسب الذاكرة ودعم البرمجيات الموثق والسرعة والسعر. السرعة من [جدول نتائج Vulkan في llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/10879)، وهي نتائج يرسلها المجتمع لنموذج Llama 2 7B Q4_0 وليست اختباراتنا. سعر المستعمل: وسيط 32 عملية بيع على eBay الأمريكي شاملة الشحن، رُصد في 23 ديسمبر 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). جميع الأسعار أمريكية بالدولار وقد تختلف في بلدك.',
    toc: [
      { label: 'أفضل اختيار: Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 مقابل RTX 3060 12GB من NVIDIA', anchor: '#comparison' },
      { label: 'أفضل البدائل', anchor: '#alternatives' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related' },
    ],
    quickAnswerTop: {
      ar: {
        question: 'ما هي أفضل بطاقة Intel Arc لتشغيل LLM محليًا؟',
        answer: 'هي Intel Arc B580 12GB. عُرضت جديدة ابتداءً من 379.99 دولارًا في متاجر Micro Center في 1 يناير 2027، وتبلغ نحو 70 توكن/ث مع Llama 2 7B Q4_0 في جدول نتائج Vulkan لـ llama.cpp، متقدمة على A770 (نحو 53) وB570 (نحو 50).',
        bullets: [
          'Arc B580 12GB: تزيد 2 GB على B570 وترد في جدول دعم SYCL في llama.cpp.',
          'لا دعم لـ CUDA: يوثّق Ollama استخدام Vulkan لدعم بطاقات إضافية، ويوثّق llama.cpp واجهة SYCL لبطاقات Intel.',
          'للإعداد الجديد: Ollama مع Vulkan، أو llama.cpp مع Vulkan أو SYCL.',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'أفضل بطاقة Arc: B580 12GB، جديدة من 379.99 دولارًا (متاجر Micro Center، 1 يناير 2027)',
          'سرعة 7B في جدول Vulkan لـ llama.cpp: B580 نحو 70 توكن/ث، وA770 نحو 53، وB570 نحو 50',
          'B580 المستعملة: الوسيط 402 دولارًا، فاشترِ الجديدة ما دام سعر المتجر أقل',
          'البرمجيات: استخدم Vulkan أو SYCL عبر Ollama أو llama.cpp',
          'A770 16GB: اخترها فقط إن احتجت إلى 16 GB؛ وسيط المستعمل 450 دولارًا',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'أفضل بطاقة Intel Arc للنماذج المحلية هي B580 12GB: جديدة من 379.99 دولارًا ونحو 70 توكن/ث مع نموذج 7B.' },
          { type: 'plain-terms', text: 'اشترِ B580 جديدة. وإن كنت تفضل CUDA فوسيط RTX 3060 12GB المستعملة 357 دولارًا وسجلت نحو 76 توكن/ث في الجدول نفسه.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'أفضل اختيار: Intel Arc B580 12GB',
        content: [
          '<strong>اشترِ Arc B580 12GB.</strong> هي الأسرع بين بطاقات Arc الثلاث هنا في <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">جدول نتائج Vulkan في llama.cpp</a>: نحو 70 توكن/ث مع Llama 2 7B Q4_0، مقابل نحو 53 لبطاقة A770 و50 لبطاقة B570 (نتائج من المجتمع لا اختباراتنا). يبلغ حجم نموذج 14B بصيغة Q4 في <a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">قائمة Qwen 2.5 لدى Ollama</a> نحو 9.0 GB، فيبقى على بطاقة 12 GB نحو 3 GB للسياق والأعباء الإضافية.',
          'تحقق من البرمجيات أولًا. يصف <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">توثيق GPU في Ollama</a> دعمًا إضافيًا على Windows وLinux عبر Vulkan، وهو مفعّل افتراضيًا عند تثبيت الواجهة، ويحتاج Linux إلى مكونات تعريف Intel. ولا يسمّي طرازات Arc. أما <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">توثيق SYCL في llama.cpp</a> فيدرج Arc B580 ضمن المدعومة. ومشروع IPEX-LLM الذي كان مسارًا شائعًا على Arc <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">مؤرشف على GitHub</a>: لن تقدّم Intel إصلاحات أخرى، ويشير الإشعار إلى مشكلات أمنية معروفة.',
          '<strong>اشترها إذا:</strong> أردت بطاقة جديدة بسعة 12 GB وقبلت التحقق من الإعداد. <strong>تجنبها إذا:</strong> كانت أدواتك تفترض وجود CUDA، فحينها نرى أن بطاقة NVIDIA خيار أكثر أمانًا.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'تحقق من سعر Intel Arc B580 على أمازون',
          },
          {
            url: 'https://www.newegg.com/p/pl?d=Intel%20Arc%20B580',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'تحقق من سعر Intel Arc B580 على Newegg',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 مقابل RTX 3060 12GB من NVIDIA',
        content: [
          '<strong>خذ B580 إن أردت بطاقة جديدة، وRTX 3060 12GB المستعملة إن أردت CUDA.</strong> كلتاهما بسعة 12 GB. عُرضت B580 جديدة من 379.99 دولارًا لدى <a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a> في 1 يناير 2027، وبلغ وسيط RTX 3060 12GB المستعملة 357 دولارًا في 232 عملية بيع على eBay الأمريكي شاملة الشحن، رُصد في 23 ديسمبر 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>).',
          'في <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">جدول نتائج Vulkan في llama.cpp</a> تولّد RTX 3060 نحو 76 توكن/ث مقابل 70 لبطاقة B580، وتقرأ المطالبات أسرع بنحو ثلاث مرات (نحو 1,816 مقابل 621 توكن/ث). هذه نتائج من المجتمع مع Llama 2 7B Q4_0. اختر B580 إن أردت بطاقة جديدة بضمان البائع وكانت أداتك تدعم Vulkan أو SYCL.',
        ],
        columns: ['البطاقة', 'VRAM', 'السعر الأمريكي وأساسه', 'توكن/ث 7B (Vulkan)', 'البرمجيات'],
        rows: [
          { البطاقة: 'Arc B580', VRAM: '12 GB', 'السعر الأمريكي وأساسه': 'جديدة من 379.99$، 1/1', 'توكن/ث 7B (Vulkan)': '70', البرمجيات: 'Vulkan / SYCL' },
          { البطاقة: 'RTX 3060 مستعملة', VRAM: '12 GB', 'السعر الأمريكي وأساسه': 'الوسيط 357$، 23/12', 'توكن/ث 7B (Vulkan)': '76', البرمجيات: 'CUDA' },
          { البطاقة: 'Arc B570 مستعملة', VRAM: '10 GB', 'السعر الأمريكي وأساسه': 'المعتاد 320$، 31/12', 'توكن/ث 7B (Vulkan)': '50', البرمجيات: 'Vulkan / SYCL' },
          { البطاقة: 'Arc A770 16GB مستعملة', VRAM: '16 GB', 'السعر الأمريكي وأساسه': 'الوسيط 450$، 31/12', 'توكن/ث 7B (Vulkan)': '53', البرمجيات: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'تحقق من سعر RTX 3060 12GB',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'أفضل البدائل',
        content: [
          '<strong>Intel Arc B570 10GB</strong>: الخيار الاقتصادي إن كفتك 10 GB. في 1 يناير 2027 لم يكن لدى أي متجر يتابعه <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> بطاقة جديدة منها؛ وآخر إعادة توفير بسعر 289.99 دولارًا لدى Newegg في 29 ديسمبر نفدت خلال نحو أربع ساعات. والمستعملة كان سعرها المعتاد على eBay الأمريكي 320 دولارًا شاملًا الشحن (9 مبيعات، 18–29 ديسمبر، <a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>). مع 10 GB خطط لنماذج 7B–8B، ونموذج 14B بصيغة Q4 ضيق جدًا.',
          '<strong>Intel Arc A770 16GB</strong>: فقط إن احتجت إلى 16 GB. بلغ وسيط المستعملة 450 دولارًا شاملًا الشحن (9 مبيعات، 18–29 ديسمبر، <a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>)، ويظهر الجدول نحو 53 توكن/ث في اختبار 7B مقابل 70 لبطاقة B580. وتوثيق SYCL في llama.cpp يدرجها مدعومة.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'تحقق من سعر Intel Arc B570',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'تحقق من سعر Intel Arc A770',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يدعم Ollama بطاقات Intel Arc؟',
            a: 'يوثّق Ollama دعمًا إضافيًا على Windows وLinux عبر Vulkan، وهو مفعّل افتراضيًا عند تثبيت الواجهة. ويحتاج Linux إلى مكونات تعريف Intel. لا يسمّي توثيق GPU طرازات Arc، فتأكد بعد الإعداد من أن نموذجك يعمل على البطاقة.',
          },
          {
            q: 'هل ما زال IPEX-LLM مدعومًا؟',
            a: 'لا. أرشفت Intel مستودع IPEX-LLM على GitHub. ويقول إشعارها إنها لن تقدّم إصلاحات أو إصدارات جديدة وإن للمشروع مشكلات أمنية معروفة. لإعداد جديد استخدم مسارًا تجري صيانته مثل Ollama مع Vulkan أو llama.cpp مع Vulkan أو SYCL.',
          },
          { q: 'هل تدعم Intel Arc تقنية CUDA؟', a: 'لا. CUDA منصة تابعة لشركة NVIDIA. على Arc تستخدم أدوات النماذج المحلية واجهات أخرى مثل Vulkan أو SYCL. تأكد من أن كل أداة تعتمد عليها تدعم إحداها.' },
          {
            q: 'هل Arc A770 16GB صفقة أفضل من B580 12GB؟',
            a: 'فقط إن احتجت إلى 16 GB. بلغ وسيط A770 المستعملة على eBay الأمريكي 450 دولارًا (18–29 ديسمبر 2026) مقابل 379.99 دولارًا لبطاقة B580 جديدة في 1 يناير 2027، وكانت أبطأ في اختبار 7B بالجدول (نحو 53 مقابل 70 توكن/ث). هذه نتائج من المجتمع لا اختباراتنا.',
          },
          {
            q: 'هل يمكن استخدام Intel Arc وبطاقة NVIDIA في حاسوب واحد؟',
            a: 'يمكن تركيبهما معًا إذا سمحت اللوحة الأم والمساحة ومزود الطاقة، لكن لا تفترض أن أداة النماذج ستجمع ذاكرتيهما. راجع توثيق تعدد البطاقات في أداتك. لم نختبر إعدادًا مختلطًا.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل بطاقة رسومية أقل من 300 دولار لنماذج LLM المحلية](/ar/prompt-bites/best-gpu-under-300-local-llm): خيارات بحد صارم 300 دولار',
          '[MLX مقابل Ollama مقابل llama.cpp](/ar/prompt-bites/mlx-vs-ollama-vs-llamacpp): الفروق بين محركات الاستدلال',
          '[دليل شراء بطاقات الرسومات للنماذج المحلية](/ar/power-local-llm/best-gpu-buying-guide-local-llm): خيارات لميزانيات أخرى',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Die beste Intel-Arc-GPU für lokale LLMs: Arc B580 12GB',
    seoTitle: 'Beste Intel-Arc-GPU für lokale LLMs: Arc B580 12GB',
    metaDescription: 'Beste Intel-Arc-GPU für lokale LLMs: die B580 12GB, am 1. Januar 2027 neu ab 379,99 $, etwa 70 Token/s mit einem 7B-Modell. B570 und A770 im Vergleich.',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'Käufer, die Intel Arc als günstigere Alternative zu NVIDIA für lokale LLMs erwägen',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**Die beste Intel-Arc-GPU für lokale LLMs ist die Arc B580 12GB: neu ab 379,99 $, mit rund 70 Token/s bei einem 7B-Modell in llama.cpp.** Kaufen Sie sie neu: Der Ladenpreis bei [Micro Center](https://vga.live/gpus/arc-b580) lag am 1. Januar 2027 unter dem Gebraucht-Median von 402 $. Das ist unsere redaktionelle Wahl nach Speicher, dokumentierter Software-Unterstützung, Tempo und Preis. Tempo: [llama.cpp-Vulkan-Bestenliste](https://github.com/ggml-org/llama.cpp/discussions/10879) mit Community-Werten, Llama 2 7B Q4_0, nicht unsere Tests. Gebrauchtpreis: Median aus 32 eBay-Verkäufen in den USA inklusive Versand, Stand 23. Dezember 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Preise in US-Dollar; die Preise in Deutschland können abweichen.',
    toc: [
      { label: 'Beste Wahl: Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 vs. eine NVIDIA RTX 3060 12GB', anchor: '#comparison' },
      { label: 'Beste Alternativen', anchor: '#alternatives' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Artikel', anchor: '#related' },
    ],
    quickAnswerTop: {
      de: {
        question: 'Was ist die beste Intel-Arc-GPU für lokale LLMs?',
        answer: 'Die Intel Arc B580 12GB. Sie war am 1. Januar 2027 in Micro-Center-Filialen neu ab 379,99 $ gelistet und erreicht in der llama.cpp-Vulkan-Bestenliste rund 70 Token/s mit Llama 2 7B Q4_0, vor der A770 (rund 53) und der B570 (rund 50).',
        bullets: [
          'Arc B580 12GB: 2 GB mehr Speicher als die B570 und in der SYCL-Supporttabelle von llama.cpp aufgeführt.',
          'Kein CUDA: Ollama dokumentiert Vulkan für zusätzliche GPU-Unterstützung, llama.cpp ein SYCL-Backend für Intel-GPUs.',
          'Für neue Installationen: Ollama mit Vulkan oder llama.cpp mit Vulkan oder SYCL.',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Beste Arc-Karte: B580 12GB, neu ab 379,99 $ (Micro-Center-Filialen, 1. Januar 2027)',
          '7B-Tempo in der llama.cpp-Vulkan-Bestenliste: B580 rund 70 Token/s, A770 rund 53, B570 rund 50',
          'Gebrauchte B580: Median 402 $, also neu kaufen, solange der Ladenpreis niedriger ist',
          'Software: Vulkan oder SYCL über Ollama oder llama.cpp nutzen',
          'A770 16GB: nur wählen, wenn Sie 16 GB brauchen; Gebraucht-Median 450 $',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Die beste Intel-Arc-GPU für lokale LLMs ist die B580 12GB: neu ab 379,99 $ und rund 70 Token/s mit einem 7B-Modell.' },
          {
            type: 'plain-terms',
            text: 'Kaufen Sie die B580 neu. Wenn Sie lieber CUDA wollen: Die gebrauchte RTX 3060 12GB lag im Median bei 357 $ und erreichte in derselben Bestenliste rund 76 Token/s.',
          },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Beste Wahl: Intel Arc B580 12GB',
        content: [
          '<strong>Kaufen Sie die Arc B580 12GB.</strong> Sie ist die schnellste der drei Arc-Karten hier in der <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp-Vulkan-Bestenliste</a>: rund 70 Token/s mit Llama 2 7B Q4_0, gegenüber rund 53 bei der A770 und 50 bei der B570 (Community-Werte, nicht unsere Tests). Ein 14B-Modell in Q4 ist in <a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">Ollamas Qwen-2.5-Liste</a> 9,0 GB groß; auf 12 GB bleiben rund 3 GB für Kontext und Overhead.',
          'Prüfen Sie zuerst die Software. Die <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">GPU-Dokumentation von Ollama</a> beschreibt zusätzliche GPU-Unterstützung unter Windows und Linux über Vulkan, standardmäßig aktiv, wenn das Backend installiert ist; unter Linux sind Intels Treiberkomponenten nötig. Arc-Modelle nennt sie nicht namentlich. Die <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">SYCL-Dokumentation von llama.cpp</a> führt die Arc B580 als unterstützt. IPEX-LLM, früher ein verbreiteter Arc-Weg, ist <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">auf GitHub archiviert</a>: Intel liefert keine Korrekturen mehr, und der Hinweis nennt bekannte Sicherheitsprobleme.',
          '<strong>Kaufen, wenn:</strong> Sie eine neue 12-GB-Karte wollen und etwas Einrichtungsprüfung akzeptieren. <strong>Lassen, wenn:</strong> Ihre Tools CUDA voraussetzen; dann ist aus unserer Sicht eine NVIDIA-Karte die sicherere Wahl.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Intel Arc B580 Preis bei Amazon prüfen',
          },
          {
            url: 'https://geizhals.de/?fs=Intel+Arc+B580',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Intel Arc B580 Preisvergleich bei Geizhals',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 vs. eine NVIDIA RTX 3060 12GB',
        content: [
          '<strong>Die B580 für eine neue Karte, die gebrauchte RTX 3060 12GB für CUDA.</strong> Beide haben 12 GB. Die B580 war am 1. Januar 2027 bei <a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a> neu ab 379,99 $ gelistet; die gebrauchte RTX 3060 12GB lag im Median bei 357 $ (232 eBay-Verkäufe in den USA inklusive Versand, Stand 23. Dezember 2026, <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>).',
          'In der <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp-Vulkan-Bestenliste</a> erzeugt die RTX 3060 rund 76 Token/s gegenüber 70 bei der B580 und verarbeitet Prompts etwa dreimal so schnell (rund 1.816 gegenüber 621 Token/s). Das sind Community-Werte mit Llama 2 7B Q4_0. Wählen Sie die B580, wenn Sie eine neue Karte mit Händlergarantie wollen und Ihr Tool Vulkan oder SYCL unterstützt.',
        ],
        columns: ['Karte', 'VRAM', 'US-Preis und Basis', '7B Token/s (Vulkan)', 'Software'],
        rows: [
          { Karte: 'Arc B580', VRAM: '12 GB', 'US-Preis und Basis': 'Neu ab 379,99 $, 1.1.', '7B Token/s (Vulkan)': '70', Software: 'Vulkan / SYCL' },
          { Karte: 'RTX 3060 (gebr.)', VRAM: '12 GB', 'US-Preis und Basis': 'Median 357 $, 23.12.', '7B Token/s (Vulkan)': '76', Software: 'CUDA' },
          { Karte: 'Arc B570 (gebr.)', VRAM: '10 GB', 'US-Preis und Basis': 'Typisch 320 $, 31.12.', '7B Token/s (Vulkan)': '50', Software: 'Vulkan / SYCL' },
          { Karte: 'Arc A770 16GB (gebr.)', VRAM: '16 GB', 'US-Preis und Basis': 'Median 450 $, 31.12.', '7B Token/s (Vulkan)': '53', Software: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'RTX 3060 12GB Preis prüfen',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Beste Alternativen',
        content: [
          '<strong>Intel Arc B570 10GB</strong>: die Sparwahl, wenn 10 GB reichen. Am 1. Januar 2027 hatte kein von <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> erfasster Händler sie neu; der letzte Nachschub, 289,99 $ bei Newegg am 29. Dezember, war nach etwa vier Stunden ausverkauft. Gebraucht lag der typische Preis bei eBay USA inklusive Versand bei 320 $ (9 Verkäufe, 18.–29. Dezember, <a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>). Planen Sie bei 10 GB mit 7B–8B-Modellen; ein 14B-Modell in Q4 ist sehr knapp.',
          '<strong>Intel Arc A770 16GB</strong>: nur, wenn Sie 16 GB brauchen. Der Gebraucht-Median lag inklusive Versand bei 450 $ (9 Verkäufe, 18.–29. Dezember, <a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>), und die Bestenliste zeigt im 7B-Test rund 53 Token/s gegenüber 70 bei der B580. Die SYCL-Dokumentation von llama.cpp führt sie als unterstützt.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.de/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'Intel Arc B570 Preis prüfen',
          },
          {
            url: 'https://www.amazon.de/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'Intel Arc A770 Preis prüfen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Unterstützt Ollama Intel-Arc-GPUs?',
            a: 'Ollama dokumentiert zusätzliche GPU-Unterstützung unter Windows und Linux über Vulkan, standardmäßig aktiv, wenn das Backend installiert ist. Unter Linux benötigen Sie Intel-Treiberkomponenten. Die GPU-Dokumentation nennt Arc-Modelle nicht namentlich; prüfen Sie nach der Einrichtung, dass Ihr Modell auf der GPU läuft.',
          },
          {
            q: 'Wird IPEX-LLM noch gepflegt?',
            a: 'Nein. Intel hat das IPEX-LLM-Repository auf GitHub archiviert. Laut Hinweis gibt es keine Korrekturen oder neuen Versionen mehr, und das Projekt hat bekannte Sicherheitsprobleme. Nutzen Sie für neue Installationen einen gepflegten Weg wie Ollama mit Vulkan oder llama.cpp mit Vulkan oder SYCL.',
          },
          {
            q: 'Unterstützt Intel Arc CUDA?',
            a: 'Nein. CUDA ist die Plattform von NVIDIA. Auf Arc nutzen lokale LLM-Tools andere Backends wie Vulkan oder SYCL. Prüfen Sie, ob jedes benötigte Tool eines davon unterstützt.',
          },
          {
            q: 'Ist die Arc A770 16GB ein besserer Kauf als die B580 12GB?',
            a: 'Nur, wenn Sie 16 GB brauchen. Die A770 lag gebraucht bei eBay USA im Median bei 450 $ (18.–29. Dezember 2026), die neue B580 bei 379,99 $ am 1. Januar 2027, und im 7B-Test der Bestenliste war die A770 langsamer (rund 53 gegenüber 70 Token/s). Das sind Community-Werte, nicht unsere Tests.',
          },
          {
            q: 'Kann ich Intel Arc und eine NVIDIA-GPU in einem PC nutzen?',
            a: 'Beide Karten können in einem PC stecken, wenn Mainboard, Platz und Netzteil reichen. Gehen Sie aber nicht davon aus, dass ein LLM-Tool ihren Speicher zusammenlegt. Prüfen Sie die Multi-GPU-Dokumentation Ihres Tools. Eine gemischte Konfiguration haben wir nicht getestet.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste GPU unter 300 $ für lokale LLMs](/de/prompt-bites/best-gpu-under-300-local-llm): Optionen bei festem 300-$-Limit',
          '[MLX vs. Ollama vs. llama.cpp](/de/prompt-bites/mlx-vs-ollama-vs-llamacpp): wie sich die Inferenz-Engines unterscheiden',
          '[GPU-Kaufberatung für lokale LLMs](/de/power-local-llm/best-gpu-buying-guide-local-llm): Optionen für andere Budgets',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'La mejor GPU Intel Arc para LLMs locales: Arc B580 12GB',
    seoTitle: 'Mejor GPU Intel Arc para LLMs locales: B580 12GB',
    metaDescription: 'La mejor GPU Intel Arc para LLM locales es la B580 12GB: desde $379.99 nueva el 1 de enero de 2027 y unos 70 tok/s con un modelo 7B. Frente a B570 y A770.',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores que consideran Intel Arc como alternativa más económica a NVIDIA para LLMs locales',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**La mejor GPU Intel Arc para LLM locales es la Arc B580 12GB: desde $379.99 nueva, a unos 70 tok/s con un modelo 7B en llama.cpp.** Cómprala nueva: el precio en tienda de [Micro Center](https://vga.live/gpus/arc-b580) el 1 de enero de 2027 era inferior a la mediana de $402 de segunda mano. Es nuestra elección editorial según memoria, soporte de software documentado, velocidad y precio. Velocidad: [clasificación Vulkan de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/10879), datos de la comunidad, Llama 2 7B Q4_0, no son pruebas nuestras. Precio usado: mediana de 32 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Los precios en tu país pueden variar según impuestos locales.',
    toc: [
      { label: 'Mejor Opción: Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 vs una NVIDIA RTX 3060 12GB', anchor: '#comparison' },
      { label: 'Mejores Alternativas', anchor: '#alternatives' },
      { label: 'Preguntas Frecuentes', anchor: '#faq' },
      { label: 'Lecturas Relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la mejor GPU Intel Arc para LLMs locales?',
        answer: 'La Intel Arc B580 12GB. El 1 de enero de 2027 aparecía desde $379.99 nueva en tiendas Micro Center y alcanza unos 70 tok/s con Llama 2 7B Q4_0 en la clasificación Vulkan de llama.cpp, por delante de la A770 (unos 53) y la B570 (unos 50).',
        bullets: [
          'Arc B580 12GB: 2 GB más que la B570 y presente en la tabla de soporte SYCL de llama.cpp.',
          'Sin CUDA: Ollama documenta Vulkan para GPU adicionales y llama.cpp un backend SYCL para GPU Intel.',
          'Para una instalación nueva: Ollama con Vulkan, o llama.cpp con Vulkan o SYCL.',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Mejor tarjeta Arc: B580 12GB, desde $379.99 nueva (tiendas Micro Center, 1 de enero de 2027)',
          'Velocidad 7B en la clasificación Vulkan de llama.cpp: B580 unos 70 tok/s, A770 unos 53, B570 unos 50',
          'B580 usada: mediana $402, así que cómprala nueva mientras la tienda sea más barata',
          'Software: usa Vulkan o SYCL con Ollama o llama.cpp',
          'A770 16GB: solo si necesitas 16 GB; mediana usada $450',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'La mejor GPU Intel Arc para LLM locales es la B580 12GB: desde $379.99 nueva y unos 70 tok/s con un modelo 7B.' },
          { type: 'plain-terms', text: 'Compra la B580 nueva. Si prefieres CUDA, la RTX 3060 12GB usada tenía una mediana de $357 y marcaba unos 76 tok/s en la misma clasificación.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Mejor Opción: Intel Arc B580 12GB',
        content: [
          '<strong>Compra la Arc B580 12GB.</strong> Es la más rápida de las tres Arc de esta página en la <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">clasificación Vulkan de llama.cpp</a>: unos 70 tok/s con Llama 2 7B Q4_0, frente a unos 53 de la A770 y 50 de la B570 (datos de la comunidad, no pruebas nuestras). Un modelo 14B en Q4 ocupa 9.0 GB en la <a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">lista Qwen 2.5 de Ollama</a>: en 12 GB quedan unos 3 GB para contexto y sobrecarga.',
          'Revisa primero el software. La <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentación de GPU de Ollama</a> describe soporte adicional en Windows y Linux mediante Vulkan, activado por defecto cuando el backend está instalado; en Linux se necesitan los componentes de controlador de Intel. No nombra modelos Arc. La <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">documentación SYCL de llama.cpp</a> incluye la Arc B580 como compatible. IPEX-LLM, antes una vía habitual en Arc, está <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">archivado en GitHub</a>: Intel no dará más correcciones y el aviso menciona problemas de seguridad conocidos.',
          '<strong>Cómprala si:</strong> quieres una tarjeta nueva de 12 GB y aceptas comprobar la configuración. <strong>Evítala si:</strong> tus herramientas dan por hecho CUDA; entonces, a nuestro juicio, una NVIDIA es la opción más segura.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Consulta el precio de la Intel Arc B580 en Amazon',
          },
          {
            url: 'https://www.idealo.es/precios/205368545/asrock-arc-b580.html',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Comparar precios de la Intel Arc B580 en idealo.es',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 vs una NVIDIA RTX 3060 12GB',
        content: [
          '<strong>La B580 si quieres una tarjeta nueva; la RTX 3060 12GB usada si quieres CUDA.</strong> Ambas tienen 12 GB. La B580 aparecía desde $379.99 nueva en <a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a> el 1 de enero de 2027; la RTX 3060 12GB usada tenía una mediana de $357 en 232 ventas en eBay EE. UU. con envío, consultada el 23 de diciembre de 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>).',
          'En la <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">clasificación Vulkan de llama.cpp</a> la RTX 3060 genera unos 76 tok/s frente a 70 de la B580 y lee los prompts unas tres veces más rápido (unos 1,816 frente a 621 tok/s). Son resultados de la comunidad con Llama 2 7B Q4_0. Elige la B580 si quieres una tarjeta nueva con garantía del vendedor y tu herramienta admite Vulkan o SYCL.',
        ],
        columns: ['Tarjeta', 'VRAM', 'Precio EE. UU. y base', 'Tok/s 7B (Vulkan)', 'Software'],
        rows: [
          { Tarjeta: 'Arc B580', VRAM: '12 GB', 'Precio EE. UU. y base': 'Nueva desde $379.99, 1/1', 'Tok/s 7B (Vulkan)': '70', Software: 'Vulkan / SYCL' },
          { Tarjeta: 'RTX 3060 (usada)', VRAM: '12 GB', 'Precio EE. UU. y base': 'Mediana $357, 23/12', 'Tok/s 7B (Vulkan)': '76', Software: 'CUDA' },
          { Tarjeta: 'Arc B570 (usada)', VRAM: '10 GB', 'Precio EE. UU. y base': 'Típico $320, 31/12', 'Tok/s 7B (Vulkan)': '50', Software: 'Vulkan / SYCL' },
          { Tarjeta: 'Arc A770 16GB (usada)', VRAM: '16 GB', 'Precio EE. UU. y base': 'Mediana $450, 31/12', 'Tok/s 7B (Vulkan)': '53', Software: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Consulta el precio de la RTX 3060 12GB',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Mejores Alternativas',
        content: [
          '<strong>Intel Arc B570 10GB</strong>: la opción económica si te bastan 10 GB. El 1 de enero de 2027 ninguna tienda seguida por <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> la tenía nueva; la última reposición, a $289.99 en Newegg el 29 de diciembre, se agotó en unas cuatro horas. Usada, el precio típico en eBay EE. UU. era $320 con envío (9 ventas, 18–29 de diciembre, <a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>). Con 10 GB, cuenta con modelos 7B–8B; un 14B en Q4 va muy justo.',
          '<strong>Intel Arc A770 16GB</strong>: solo si necesitas 16 GB. La mediana usada era $450 con envío (9 ventas, 18–29 de diciembre, <a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>) y la clasificación muestra unos 53 tok/s en la prueba 7B frente a 70 de la B580. La documentación SYCL de llama.cpp la incluye como compatible.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.es/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'Consulta el precio de la Intel Arc B570',
          },
          {
            url: 'https://www.amazon.es/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'Consulta el precio de la Intel Arc A770',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas Frecuentes',
        faqs: [
          {
            q: '¿Ollama admite las GPU Intel Arc?',
            a: 'Ollama documenta soporte adicional en Windows y Linux mediante Vulkan, activado por defecto cuando el backend está instalado. En Linux hacen falta componentes de controlador de Intel. Su documentación no nombra modelos Arc, así que comprueba tras instalar que tu modelo se ejecuta en la GPU.',
          },
          {
            q: '¿Se sigue manteniendo IPEX-LLM?',
            a: 'No. Intel ha archivado el repositorio IPEX-LLM en GitHub. El aviso dice que no habrá correcciones ni versiones nuevas y que el proyecto tiene problemas de seguridad conocidos. Para una instalación nueva, usa una vía mantenida como Ollama con Vulkan o llama.cpp con Vulkan o SYCL.',
          },
          {
            q: '¿Intel Arc admite CUDA?',
            a: 'No. CUDA es la plataforma de NVIDIA. En Arc, las herramientas de LLM local usan otros backends, como Vulkan o SYCL. Comprueba que cada herramienta que necesitas admita alguno.',
          },
          {
            q: '¿Es la Arc A770 16GB mejor compra que la B580 12GB?',
            a: 'Solo si necesitas 16 GB. La A770 tenía una mediana usada de $450 en eBay EE. UU. (18–29 de diciembre de 2026) frente a $379.99 de una B580 nueva el 1 de enero de 2027, y fue más lenta en la prueba 7B de la clasificación (unos 53 frente a 70 tok/s). Son datos de la comunidad, no pruebas nuestras.',
          },
          {
            q: '¿Puedo usar una Intel Arc y una GPU NVIDIA en el mismo PC?',
            a: 'Pueden estar en el mismo PC si la placa, el espacio y la fuente lo permiten, pero no des por hecho que una herramienta de LLM sume su memoria. Revisa su documentación multi-GPU. No hemos probado una configuración mixta.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lecturas Relacionadas',
        items: [
          '[Mejor GPU por menos de $300 para LLM locales](/es/prompt-bites/best-gpu-under-300-local-llm): opciones con un tope firme de $300',
          '[MLX vs Ollama vs llama.cpp](/es/prompt-bites/mlx-vs-ollama-vs-llamacpp): diferencias entre motores de inferencia',
          '[Guía de compra de GPU para LLM locales](/es/power-local-llm/best-gpu-buying-guide-local-llm): opciones para otros presupuestos',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Meilleur GPU Intel Arc pour les LLM locaux : Arc B580 12 Go',
    seoTitle: 'Meilleur GPU Intel Arc pour LLM locaux : Arc B580',
    metaDescription: 'Le meilleur GPU Intel Arc pour les LLM locaux est la B580 12 Go : dès 379,99 $ neuve au 1er janvier 2027, environ 70 tokens/s sur un modèle 7B.',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'Acheteurs envisageant Intel Arc comme alternative moins chère à NVIDIA pour les LLM locaux',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**Le meilleur GPU Intel Arc pour les LLM locaux est l’Arc B580 12 Go : dès 379,99 $ neuve, à environ 70 tokens/s sur un modèle 7B avec llama.cpp.** Achetez-la neuve : le prix en magasin chez [Micro Center](https://vga.live/gpus/arc-b580) au 1er janvier 2027 était inférieur à la médiane d’occasion de 402 $. C’est notre choix éditorial, classé selon la mémoire, la prise en charge logicielle documentée, la vitesse et le prix. Vitesse : [classement Vulkan de llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/10879), résultats de la communauté, Llama 2 7B Q4_0, pas nos tests. Prix d’occasion : médiane de 32 ventes eBay aux États-Unis, livraison comprise, relevée le 23 décembre 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Prix en dollars US ; les prix en France peuvent varier.',
    toc: [
      { label: 'Meilleur choix : Intel Arc B580 12 Go', anchor: '#best-pick' },
      { label: 'Intel Arc B580 vs NVIDIA RTX 3060 12 Go', anchor: '#comparison' },
      { label: 'Meilleures alternatives', anchor: '#alternatives' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related' },
    ],
    quickAnswerTop: {
      fr: {
        question: 'Quel est le meilleur GPU Intel Arc pour les LLM locaux ?',
        answer: 'L’Intel Arc B580 12 Go. Elle était affichée dès 379,99 $ neuve dans les magasins Micro Center le 1er janvier 2027 et atteint environ 70 tokens/s avec Llama 2 7B Q4_0 dans le classement Vulkan de llama.cpp, devant l’A770 (environ 53) et la B570 (environ 50).',
        bullets: [
          'Arc B580 12 Go : 2 Go de plus que la B570, et citée dans le tableau de prise en charge SYCL de llama.cpp.',
          'Pas de CUDA : Ollama documente Vulkan pour des GPU supplémentaires, llama.cpp un backend SYCL pour les GPU Intel.',
          'Pour une nouvelle installation : Ollama avec Vulkan, ou llama.cpp avec Vulkan ou SYCL.',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Meilleure carte Arc : B580 12 Go, dès 379,99 $ neuve (magasins Micro Center, 1er janvier 2027)',
          'Vitesse 7B dans le classement Vulkan de llama.cpp : B580 environ 70 tokens/s, A770 environ 53, B570 environ 50',
          'B580 d’occasion : médiane 402 $, achetez donc neuf tant que le prix magasin est plus bas',
          'Logiciel : utilisez Vulkan ou SYCL via Ollama ou llama.cpp',
          'A770 16 Go : seulement si vous avez besoin de 16 Go ; médiane d’occasion 450 $',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Le meilleur GPU Intel Arc pour les LLM locaux est la B580 12 Go : dès 379,99 $ neuve et environ 70 tokens/s sur un modèle 7B.' },
          { type: 'plain-terms', text: 'Achetez la B580 neuve. Si vous préférez CUDA, la RTX 3060 12 Go d’occasion avait une médiane de 357 $ et atteignait environ 76 tokens/s dans le même classement.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Meilleur choix : Intel Arc B580 12 Go',
        content: [
          '<strong>Achetez l’Arc B580 12 Go.</strong> C’est la plus rapide des trois cartes Arc présentées ici dans le <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">classement Vulkan de llama.cpp</a> : environ 70 tokens/s avec Llama 2 7B Q4_0, contre environ 53 pour l’A770 et 50 pour la B570 (résultats de la communauté, pas nos tests). Un modèle 14B en Q4 pèse 9,0 Go dans la <a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">liste Qwen 2.5 d’Ollama</a> : il reste environ 3 Go sur 12 Go pour le contexte et les besoins annexes.',
          'Vérifiez d’abord le logiciel. La <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentation GPU d’Ollama</a> décrit une prise en charge supplémentaire sous Windows et Linux via Vulkan, activée par défaut quand le backend est installé ; Linux exige les composants de pilote d’Intel. Elle ne nomme pas les modèles Arc. La <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">documentation SYCL de llama.cpp</a> indique l’Arc B580 comme prise en charge. IPEX-LLM, autrefois une voie courante sur Arc, est <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">archivé sur GitHub</a> : Intel ne publie plus de correctifs et l’avis cite des failles de sécurité connues.',
          '<strong>Achetez-la si :</strong> vous voulez une carte 12 Go neuve et acceptez de vérifier la configuration. <strong>Évitez-la si :</strong> vos outils exigent CUDA ; une carte NVIDIA est alors, selon nous, le choix le plus sûr.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Vérifier le prix de l\'Intel Arc B580 sur Amazon',
          },
          {
            url: 'https://www.idealo.fr/prix/205486053/intel-arc-b580-limited-edition.html',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Comparer les prix de l\'Intel Arc B580 sur idealo.fr',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 vs NVIDIA RTX 3060 12 Go',
        content: [
          '<strong>La B580 pour une carte neuve, la RTX 3060 12 Go d’occasion pour CUDA.</strong> Les deux ont 12 Go. La B580 était affichée dès 379,99 $ neuve chez <a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a> le 1er janvier 2027 ; la RTX 3060 12 Go d’occasion avait une médiane de 357 $ sur 232 ventes eBay aux États-Unis, livraison comprise, relevée le 23 décembre 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>).',
          'Dans le <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">classement Vulkan de llama.cpp</a>, la RTX 3060 génère environ 76 tokens/s contre 70 pour la B580 et lit les prompts environ trois fois plus vite (environ 1 816 contre 621 tokens/s). Ce sont des résultats de la communauté avec Llama 2 7B Q4_0. Choisissez la B580 si vous voulez une carte neuve avec la garantie du vendeur et que votre outil prend en charge Vulkan ou SYCL.',
        ],
        columns: ['Carte', 'VRAM', 'Prix US et base', 'Tokens/s 7B (Vulkan)', 'Logiciel'],
        rows: [
          { Carte: 'Arc B580', VRAM: '12 GB', 'Prix US et base': 'Neuve dès 379,99 $, 1/1', 'Tokens/s 7B (Vulkan)': '70', Logiciel: 'Vulkan / SYCL' },
          { Carte: 'RTX 3060 (occ.)', VRAM: '12 GB', 'Prix US et base': 'Médiane 357 $, 23/12', 'Tokens/s 7B (Vulkan)': '76', Logiciel: 'CUDA' },
          { Carte: 'Arc B570 (occ.)', VRAM: '10 GB', 'Prix US et base': 'Typique 320 $, 31/12', 'Tokens/s 7B (Vulkan)': '50', Logiciel: 'Vulkan / SYCL' },
          { Carte: 'Arc A770 16 Go (occ.)', VRAM: '16 GB', 'Prix US et base': 'Médiane 450 $, 31/12', 'Tokens/s 7B (Vulkan)': '53', Logiciel: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Vérifier le prix de la RTX 3060 12 Go',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Meilleures alternatives',
        content: [
          '<strong>Intel Arc B570 10 Go</strong> : le choix économique si 10 Go suffisent. Le 1er janvier 2027, aucun magasin suivi par <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> ne l’avait neuve ; le dernier réassort, à 289,99 $ chez Newegg le 29 décembre, s’est écoulé en quatre heures environ. D’occasion, le prix typique sur eBay aux États-Unis était de 320 $ livraison comprise (9 ventes, 18–29 décembre, <a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>). Avec 10 Go, tablez sur des modèles 7B–8B ; un 14B en Q4 est très juste.',
          '<strong>Intel Arc A770 16 Go</strong> : seulement si vous avez besoin de 16 Go. La médiane d’occasion était de 450 $ livraison comprise (9 ventes, 18–29 décembre, <a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>), et le classement indique environ 53 tokens/s au test 7B contre 70 pour la B580. La documentation SYCL de llama.cpp l’indique comme prise en charge.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.fr/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'Vérifier le prix de l\'Intel Arc B570',
          },
          {
            url: 'https://www.amazon.fr/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'Vérifier le prix de l\'Intel Arc A770',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ollama prend-il en charge les GPU Intel Arc ?',
            a: 'Ollama documente une prise en charge supplémentaire sous Windows et Linux via Vulkan, activée par défaut quand le backend est installé. Sous Linux, il faut les composants de pilote Intel. La documentation GPU ne nomme pas les modèles Arc : vérifiez après installation que votre modèle tourne bien sur le GPU.',
          },
          {
            q: 'IPEX-LLM est-il encore maintenu ?',
            a: 'Non. Intel a archivé le dépôt IPEX-LLM sur GitHub. L’avis indique qu’il n’y aura plus de correctifs ni de nouvelles versions et que le projet a des failles de sécurité connues. Pour une nouvelle installation, choisissez une voie maintenue comme Ollama avec Vulkan ou llama.cpp avec Vulkan ou SYCL.',
          },
          {
            q: 'Les cartes Intel Arc prennent-elles en charge CUDA ?',
            a: 'Non. CUDA est la plateforme de NVIDIA. Sur Arc, les outils LLM locaux utilisent d’autres backends, par exemple Vulkan ou SYCL. Vérifiez que chaque outil dont vous dépendez en prend un en charge.',
          },
          {
            q: 'L’Arc A770 16 Go est-elle un meilleur achat que la B580 12 Go ?',
            a: 'Seulement si vous avez besoin de 16 Go. L’A770 avait une médiane d’occasion de 450 $ sur eBay aux États-Unis (18–29 décembre 2026), contre 379,99 $ pour une B580 neuve le 1er janvier 2027, et elle était plus lente au test 7B du classement (environ 53 contre 70 tokens/s). Ce sont des résultats de la communauté, pas nos tests.',
          },
          {
            q: 'Peut-on utiliser une Intel Arc et un GPU NVIDIA dans le même PC ?',
            a: 'Les deux cartes peuvent cohabiter si la carte mère, la place et l’alimentation le permettent, mais ne supposez pas qu’un outil LLM mettra leur mémoire en commun. Consultez sa documentation multi-GPU. Nous n’avons pas testé de configuration mixte.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleur GPU à moins de 300 $ pour les LLM locaux](/fr/prompt-bites/best-gpu-under-300-local-llm) : les options avec un plafond ferme de 300 $',
          '[MLX vs Ollama vs llama.cpp](/fr/prompt-bites/mlx-vs-ollama-vs-llamacpp) : les différences entre moteurs d’inférence',
          '[Guide d’achat GPU pour LLM locaux](/fr/power-local-llm/best-gpu-buying-guide-local-llm) : les options pour d’autres budgets',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'ローカルLLMに最適なIntel Arc GPUはArc B580 12GB',
    seoTitle: 'ローカルLLM向け最適Intel Arc GPUはB580',
    metaDescription: 'ローカルLLMに最適なIntel Arc GPUはB580 12GB。2027年1月1日時点で新品379.99ドルから、7Bモデルで約70 tok/s。B570・A770と比較します。',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'IntelArcをNVIDIAよりも安価なローカルLLM代替として検討する購入検討者',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**ローカルLLMに最適なIntel Arc GPUはArc B580 12GBです。新品379.99ドルから、llama.cppの7Bモデルで約70 tok/sです。** 新品を選んでください。2027年1月1日の[Micro Center](https://vga.live/gpus/arc-b580)の店頭価格は、中古の中央値402ドルより安価でした。メモリ、ドキュメントに示されたソフト対応、速度、価格で選んだ編集上の判断です。速度は[llama.cppのVulkanスコアボード](https://github.com/ggml-org/llama.cpp/discussions/10879)のコミュニティ投稿値（Llama 2 7B Q4_0）で、当サイトの測定ではありません。中古価格は送料込みの米国eBay成約32件の中央値で、2026年12月23日に確認されたものです（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
    toc: [
      { label: 'ベストピック: Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 vs NVIDIA RTX 3060 12GB', anchor: '#comparison' },
      { label: '代替候補', anchor: '#alternatives' },
      { label: 'よくある質問', anchor: '#faq' },
      { label: '関連記事', anchor: '#related' },
    ],
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMに最適なIntel Arc GPUは?',
        answer: 'Intel Arc B580 12GBです。2027年1月1日のMicro Center店頭で新品379.99ドルからで、llama.cppのVulkanスコアボードではLlama 2 7B Q4_0で約70 tok/sと、A770（約53）やB570（約50）を上回ります。',
        bullets: [
          'Arc B580 12GB：B570より2GB多く、llama.cppのSYCL対応表に載っています。',
          'CUDA非対応：Ollamaは追加GPU対応のVulkanを、llama.cppはIntel GPU向けのSYCLバックエンドを説明しています。',
          '新規構築ではVulkan対応のOllama、またはVulkanかSYCL対応のllama.cppを使います。',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '最適なArcカードはB580 12GB。新品379.99ドルから（2027年1月1日、Micro Center店頭）',
          'llama.cppのVulkanスコアボードの7B速度：B580約70 tok/s、A770約53、B570約50',
          '中古B580の中央値は402ドル。店頭が安いうちは新品を選びます',
          'ソフトはOllamaかllama.cppでVulkanまたはSYCLを使用します',
          'A770 16GBは16GBが必要な場合のみ。中古の中央値は450ドル',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'ローカルLLMに最適なIntel Arc GPUはB580 12GBで、新品379.99ドルから、7Bモデルで約70 tok/sです。' },
          { type: 'plain-terms', text: 'B580は新品で買いましょう。CUDAがよければ、中古RTX 3060 12GBの中央値は357ドルで、同じスコアボードで約76 tok/sでした。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'ベストピック: Intel Arc B580 12GB',
        content: [
          '<strong>Arc B580 12GBを選んでください。</strong><a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cppのVulkanスコアボード</a>では、ここで挙げるArc 3枚の中で最速です。Llama 2 7B Q4_0で約70 tok/s、A770は約53、B570は約50です（コミュニティ投稿値で、当サイトの測定ではありません）。<a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">OllamaのQwen 2.5一覧</a>ではQ4の14Bモデルが9.0GBなので、12GBならコンテキストなどに約3GB残ります。',
          'まずソフト対応を確認してください。<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">OllamaのGPUドキュメント</a>はWindowsとLinuxでのVulkanによる追加GPU対応を説明しており、バックエンドがインストールされていれば既定で有効です。LinuxではIntelのドライバー関連コンポーネントが必要です。Arcの型番は挙げられていません。<a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cppのSYCLドキュメント</a>はArc B580を対応GPUに挙げています。以前よく使われたIPEX-LLMは<a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">GitHubでアーカイブ済み</a>です。Intelは今後修正を提供せず、告知は既知のセキュリティ問題に触れています。',
          '<strong>向いている人：</strong>新品の12GBカードが欲しく、設定の確認をいとわない場合。<strong>向かない人：</strong>使うツールがCUDA前提の場合は、NVIDIAカードのほうが安全だと考えます。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'AmazonでIntel Arc B580の価格を確認',
          },
          {
            url: 'https://kakaku.com/pc/videocard/itemlist.aspx?pdf_Spec116=6',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: '価格.comでIntel Arc B580の価格を比較',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 vs NVIDIA RTX 3060 12GB',
        content: [
          '<strong>新品ならB580、CUDAが必要なら中古RTX 3060 12GBです。</strong>どちらも12GBです。B580は2027年1月1日の<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a>で新品379.99ドルから、中古RTX 3060 12GBは送料込みの米国eBay成約232件の中央値357ドル（2026年12月23日確認、<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>）でした。',
          '<a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cppのVulkanスコアボード</a>では、RTX 3060の生成は約76 tok/sでB580の70を上回り、プロンプト処理は約3倍速い値です（約1,816対621 tok/s）。いずれもLlama 2 7B Q4_0のコミュニティ投稿値です。販売店の保証が付く新品が欲しく、使うツールがVulkanかSYCLに対応するならB580を選んでください。',
        ],
        columns: ['カード', 'VRAM', '米国価格と基準', '7B tok/s（Vulkan）', 'ソフト'],
        rows: [
          { カード: 'Arc B580', VRAM: '12 GB', 米国価格と基準: '新品379.99ドルから 1/1', '7B tok/s（Vulkan）': '70', ソフト: 'Vulkan / SYCL' },
          { カード: 'RTX 3060（中古）', VRAM: '12 GB', 米国価格と基準: '中央値357ドル 12/23', '7B tok/s（Vulkan）': '76', ソフト: 'CUDA' },
          { カード: 'Arc B570（中古）', VRAM: '10 GB', 米国価格と基準: '目安320ドル 12/31', '7B tok/s（Vulkan）': '50', ソフト: 'Vulkan / SYCL' },
          { カード: 'Arc A770 16GB（中古）', VRAM: '16 GB', 米国価格と基準: '中央値450ドル 12/31', '7B tok/s（Vulkan）': '53', ソフト: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'RTX 3060 12GBの価格を確認',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '代替候補',
        content: [
          '<strong>Intel Arc B570 10GB</strong>：10GBで足りる場合の節約候補です。2027年1月1日には<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>が追跡する販売店に新品在庫がありませんでした。直近の再入荷（12月29日、Neweggで289.99ドル）は約4時間で売り切れました。中古の米国eBayの目安は送料込み320ドルです（12月18〜29日の9件、<a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>）。10GBでは7B〜8Bモデルが目安で、Q4の14Bはかなり窮屈です。',
          '<strong>Intel Arc A770 16GB</strong>：16GBが必要な場合のみ選びます。中古の中央値は送料込み450ドル（12月18〜29日の9件、<a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>）で、スコアボードの7Bテストは約53 tok/s（B580は70）です。llama.cppのSYCLドキュメントでは対応GPUです。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.co.jp/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'Intel Arc B570の価格を確認',
          },
          {
            url: 'https://www.amazon.co.jp/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'Intel Arc A770の価格を確認',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'OllamaはIntel Arc GPUに対応していますか？', a: 'OllamaはWindowsとLinuxでのVulkanによる追加GPU対応を説明しており、バックエンドがあれば既定で有効です。LinuxではIntelのドライバー関連コンポーネントが必要です。GPUドキュメントにArcの型番はないため、設定後にモデルがGPUで動くか確認してください。' },
          { q: 'IPEX-LLMは今も保守されていますか？', a: 'いいえ。IntelはGitHubのIPEX-LLMリポジトリをアーカイブしました。告知では修正や新版は提供されず、既知のセキュリティ問題があるとしています。新規構築では、Vulkan対応のOllamaや、VulkanまたはSYCL対応のllama.cppなど保守されている方法を使ってください。' },
          { q: 'Intel ArcはCUDAに対応していますか？', a: 'いいえ。CUDAはNVIDIAのプラットフォームです。Arcでは、ローカルLLMツールはVulkanやSYCLなど別のバックエンドを使います。必要なツールがいずれかに対応するか確認してください。' },
          { q: 'Arc A770 16GBはB580 12GBよりお得ですか？', a: '16GBが必要な場合のみです。A770の米国eBay中古の中央値は450ドル（2026年12月18〜29日）で、新品B580は2027年1月1日に379.99ドルでした。スコアボードの7BテストでもA770は遅めです（約53対70 tok/s）。コミュニティ投稿値で、当サイトの測定ではありません。' },
          { q: 'Intel ArcとNVIDIA GPUを1台のPCで併用できますか？', a: 'マザーボード、スペース、電源が足りれば同じPCに搭載できますが、LLMツールがメモリを合算できるとは限りません。使うツールのマルチGPUの説明を確認してください。混在構成は当サイトでは未検証です。' },
        ],
      },
      related: {
        id: 'related',
        title: '関連記事',
        items: [
          '[300ドル以下のローカルLLM向けGPU](/ja/prompt-bites/best-gpu-under-300-local-llm)：上限300ドルの選択肢',
          '[MLX・Ollama・llama.cppの比較](/ja/prompt-bites/mlx-vs-ollama-vs-llamacpp)：推論エンジンの違い',
          '[ローカルLLM向けGPU購入ガイド](/ja/power-local-llm/best-gpu-buying-guide-local-llm)：ほかの予算の選択肢',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: '로컬 LLM에 최적의 Intel Arc GPU는 Arc B580 12GB',
    seoTitle: '로컬 LLM 최적 Intel Arc GPU: B580',
    metaDescription: '로컬 LLM에 최적의 Intel Arc GPU는 B580 12GB입니다. 2027년 1월 1일 기준 신품 379.99달러부터, 7B 모델에서 약 70 tok/s. B570·A770 비교.',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'NVIDIA의 더 저렴한 대안으로 Intel Arc를 고려하는 로컬 LLM 구매자',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**로컬 LLM에 최적의 Intel Arc GPU는 Arc B580 12GB입니다. 신품 379.99달러부터이며 llama.cpp의 7B 모델에서 약 70 tok/s입니다.** 신품을 사십시오. 2027년 1월 1일 [Micro Center](https://vga.live/gpus/arc-b580) 매장 가격은 중고 중앙값 402달러보다 낮았습니다. 메모리, 문서화된 소프트웨어 지원, 속도, 가격을 기준으로 한 편집부의 선택입니다. 속도는 [llama.cpp Vulkan 스코어보드](https://github.com/ggml-org/llama.cpp/discussions/10879)의 커뮤니티 제출값(Llama 2 7B Q4_0)이며 자체 테스트가 아닙니다. 중고가는 배송비를 포함한 미국 eBay 판매 32건의 중앙값이며 2026년 12월 23일에 확인된 값입니다([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
    toc: [
      { label: '최적의 선택: Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 대 NVIDIA RTX 3060 12GB', anchor: '#comparison' },
      { label: '최고의 대안', anchor: '#alternatives' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '관련 읽을거리', anchor: '#related' },
    ],
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM에 최적의 Intel Arc GPU는 무엇입니까?',
        answer: 'Intel Arc B580 12GB입니다. 2027년 1월 1일 Micro Center 매장에서 신품이 379.99달러부터였고, llama.cpp Vulkan 스코어보드에서 Llama 2 7B Q4_0 기준 약 70 tok/s로 A770(약 53)과 B570(약 50)보다 빠릅니다.',
        bullets: [
          'Arc B580 12GB: B570보다 2GB 많고 llama.cpp의 SYCL 지원 표에 있습니다.',
          'CUDA 미지원: Ollama는 추가 GPU 지원용 Vulkan을, llama.cpp는 Intel GPU용 SYCL 백엔드를 문서화합니다.',
          '새 환경에는 Vulkan을 쓰는 Ollama나 Vulkan 또는 SYCL을 쓰는 llama.cpp를 사용하십시오.',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '최고의 Arc 카드: B580 12GB, 신품 379.99달러부터(2027년 1월 1일 Micro Center 매장)',
          'llama.cpp Vulkan 스코어보드 7B 속도: B580 약 70 tok/s, A770 약 53, B570 약 50',
          '중고 B580 중앙값은 402달러이므로 매장 가격이 더 낮을 때는 신품을 사십시오',
          '소프트웨어는 Ollama나 llama.cpp에서 Vulkan 또는 SYCL을 사용하십시오',
          'A770 16GB는 16GB가 필요할 때만 선택하십시오. 중고 중앙값 450달러',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '로컬 LLM에 최적의 Intel Arc GPU는 B580 12GB이며, 신품 379.99달러부터이고 7B 모델에서 약 70 tok/s입니다.' },
          { type: 'plain-terms', text: 'B580은 신품으로 사십시오. CUDA가 필요하다면 중고 RTX 3060 12GB의 중앙값은 357달러였고 같은 스코어보드에서 약 76 tok/s였습니다.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '최적의 선택: Intel Arc B580 12GB',
        content: [
          '<strong>Arc B580 12GB를 사십시오.</strong> <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp Vulkan 스코어보드</a>에서 여기 소개한 Arc 세 장 가운데 가장 빠릅니다. Llama 2 7B Q4_0에서 약 70 tok/s이며 A770은 약 53, B570은 약 50입니다(커뮤니티 제출값이며 자체 테스트가 아닙니다). <a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">Ollama의 Qwen 2.5 목록</a>에서 Q4 14B 모델은 9.0GB이므로 12GB 카드에는 컨텍스트와 부가 용도로 약 3GB가 남습니다.',
          '먼저 소프트웨어를 확인하십시오. <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama GPU 문서</a>는 Windows와 Linux에서 Vulkan을 통한 추가 GPU 지원을 설명하며, 백엔드가 설치되어 있으면 기본으로 켜집니다. Linux에는 Intel 드라이버 구성 요소가 필요합니다. Arc 모델명은 나열하지 않습니다. <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cpp SYCL 문서</a>는 Arc B580을 지원 목록에 둡니다. 예전에 Arc에서 흔히 쓰던 IPEX-LLM은 <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">GitHub에서 보관 처리</a>되었습니다. Intel은 더 이상 수정을 제공하지 않으며 안내문은 알려진 보안 문제를 언급합니다.',
          '<strong>구매할 만한 경우:</strong> 새 12GB 카드를 원하고 설정 확인을 감수할 수 있을 때입니다. <strong>피할 경우:</strong> 사용하는 도구가 CUDA를 전제로 한다면 NVIDIA 카드가 더 안전하다고 봅니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Amazon에서 Intel Arc B580 가격 확인하기',
          },
          {
            url: 'https://www.newegg.com/p/pl?d=Intel%20Arc%20B580',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Newegg에서 Intel Arc B580 가격 확인하기',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 대 NVIDIA RTX 3060 12GB',
        content: [
          '<strong>새 카드라면 B580, CUDA가 필요하면 중고 RTX 3060 12GB입니다.</strong> 두 카드 모두 12GB입니다. B580은 2027년 1월 1일 <a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a>에서 신품 379.99달러부터였고, 중고 RTX 3060 12GB는 배송비를 포함한 미국 eBay 판매 232건의 중앙값이 357달러였습니다(2026년 12월 23일 확인, <a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>).',
          '<a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp Vulkan 스코어보드</a>에서 RTX 3060은 약 76 tok/s로 B580의 70보다 빠르게 생성하고, 프롬프트 처리는 약 3배 빠릅니다(약 1,816 대 621 tok/s). 모두 Llama 2 7B Q4_0의 커뮤니티 제출값입니다. 판매자 보증이 있는 새 카드를 원하고 도구가 Vulkan이나 SYCL을 지원하면 B580을 고르십시오.',
        ],
        columns: ['카드', 'VRAM', '미국 가격과 기준', '7B tok/s(Vulkan)', '소프트웨어'],
        rows: [
          { 카드: 'Arc B580', VRAM: '12 GB', '미국 가격과 기준': '신품 379.99달러부터 1/1', '7B tok/s(Vulkan)': '70', 소프트웨어: 'Vulkan / SYCL' },
          { 카드: 'RTX 3060(중고)', VRAM: '12 GB', '미국 가격과 기준': '중앙값 357달러 12/23', '7B tok/s(Vulkan)': '76', 소프트웨어: 'CUDA' },
          { 카드: 'Arc B570(중고)', VRAM: '10 GB', '미국 가격과 기준': '통상 320달러 12/31', '7B tok/s(Vulkan)': '50', 소프트웨어: 'Vulkan / SYCL' },
          { 카드: 'Arc A770 16GB(중고)', VRAM: '16 GB', '미국 가격과 기준': '중앙값 450달러 12/31', '7B tok/s(Vulkan)': '53', 소프트웨어: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'RTX 3060 12GB 가격 확인하기',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '최고의 대안',
        content: [
          '<strong>Intel Arc B570 10GB</strong>: 10GB로 충분하면 고를 수 있는 절약형입니다. 2027년 1월 1일에는 <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>가 추적하는 매장에 신품 재고가 없었습니다. 최근 재입고(12월 29일 Newegg, 289.99달러)는 약 4시간 만에 품절되었습니다. 중고는 미국 eBay 통상가가 배송비 포함 320달러였습니다(12월 18~29일 9건, <a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>). 10GB는 7B~8B 모델용으로 생각하십시오. Q4 14B는 매우 빠듯합니다.',
          '<strong>Intel Arc A770 16GB</strong>: 16GB가 필요할 때만 선택하십시오. 중고 중앙값은 배송비 포함 450달러였고(12월 18~29일 9건, <a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>), 스코어보드의 7B 테스트는 약 53 tok/s로 B580의 70보다 낮습니다. llama.cpp SYCL 문서에는 지원 GPU로 나옵니다.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'Intel Arc B570 가격 확인하기',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'Intel Arc A770 가격 확인하기',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama는 Intel Arc GPU를 지원합니까?',
            a: 'Ollama는 Windows와 Linux에서 Vulkan을 통한 추가 GPU 지원을 문서화하며, 백엔드가 설치되어 있으면 기본으로 켜집니다. Linux에는 Intel 드라이버 구성 요소가 필요합니다. GPU 문서에 Arc 모델명이 없으므로 설정 후 모델이 GPU에서 실행되는지 확인하십시오.',
          },
          {
            q: 'IPEX-LLM은 아직 유지 관리됩니까?',
            a: '아닙니다. Intel은 GitHub의 IPEX-LLM 저장소를 보관 처리했습니다. 안내문에 따르면 더 이상 수정이나 새 버전이 없고 알려진 보안 문제가 있습니다. 새 환경에는 Vulkan을 쓰는 Ollama나 Vulkan 또는 SYCL을 쓰는 llama.cpp처럼 유지 관리되는 방식을 사용하십시오.',
          },
          { q: 'Intel Arc는 CUDA를 지원합니까?', a: '아닙니다. CUDA는 NVIDIA의 플랫폼입니다. Arc에서 로컬 LLM 도구는 Vulkan이나 SYCL 같은 다른 백엔드를 씁니다. 필요한 도구가 이 중 하나를 지원하는지 확인하십시오.' },
          { q: 'Arc A770 16GB가 B580 12GB보다 나은 구매입니까?', a: '16GB가 필요할 때만 그렇습니다. A770의 미국 eBay 중고 중앙값은 450달러(2026년 12월 18~29일)였고 신품 B580은 2027년 1월 1일 379.99달러였으며, 스코어보드의 7B 테스트에서도 A770이 더 느렸습니다(약 53 대 70 tok/s). 커뮤니티 제출값이며 자체 테스트가 아닙니다.' },
          { q: 'Intel Arc와 NVIDIA GPU를 한 PC에서 함께 쓸 수 있습니까?', a: '메인보드, 공간, 전원 공급 장치가 허용하면 한 PC에 장착할 수 있지만, LLM 도구가 두 카드의 메모리를 합친다고 가정하지 마십시오. 사용하는 도구의 멀티 GPU 문서를 확인하십시오. 혼합 구성은 테스트하지 않았습니다.' },
        ],
      },
      related: {
        id: 'related',
        title: '관련 읽을거리',
        items: [
          '[300달러 이하 로컬 LLM GPU](/ko/prompt-bites/best-gpu-under-300-local-llm): 상한 300달러의 선택지',
          '[MLX, Ollama, llama.cpp 비교](/ko/prompt-bites/mlx-vs-ollama-vs-llamacpp): 추론 엔진의 차이',
          '[로컬 LLM GPU 구매 가이드](/ko/power-local-llm/best-gpu-buying-guide-local-llm): 다른 예산의 선택지',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: 'Melhor GPU Intel Arc para LLMs locais: Arc B580 12GB',
    seoTitle: 'Melhor GPU Intel Arc para LLMs locais: B580 12GB',
    metaDescription: 'A melhor GPU Intel Arc para LLMs locais é a B580 12GB: nova a partir de US$ 379,99 em 1º de janeiro de 2027 e cerca de 70 tok/s num modelo 7B.',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: 'Compradores que consideram a Intel Arc como alternativa mais barata à NVIDIA para LLMs locais',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**A melhor GPU Intel Arc para LLMs locais é a Arc B580 12GB: nova a partir de US$ 379,99, com cerca de 70 tok/s em um modelo 7B no llama.cpp.** Compre nova: o preço em loja na [Micro Center](https://vga.live/gpus/arc-b580) em 1º de janeiro de 2027 estava abaixo da mediana de US$ 402 das usadas. É a nossa escolha editorial por memória, suporte de software documentado, velocidade e preço. Velocidade: [placar Vulkan do llama.cpp](https://github.com/ggml-org/llama.cpp/discussions/10879), dados da comunidade, Llama 2 7B Q4_0, não são testes nossos. Preço usado: mediana de 32 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 ([Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)). Os preços no Brasil podem variar bastante devido a impostos de importação.',
    toc: [
      { label: 'Melhor Escolha: Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 vs NVIDIA RTX 3060 12GB', anchor: '#comparison' },
      { label: 'Melhores Alternativas', anchor: '#alternatives' },
      { label: 'Perguntas Frequentes', anchor: '#faq' },
      { label: 'Leituras Relacionadas', anchor: '#related' },
    ],
    quickAnswerTop: {
      pt: {
        question: 'Qual é a melhor GPU Intel Arc para LLMs locais?',
        answer: 'A Intel Arc B580 12GB. Em 1º de janeiro de 2027 aparecia a partir de US$ 379,99, nova, em lojas da Micro Center, e faz cerca de 70 tok/s com Llama 2 7B Q4_0 no placar Vulkan do llama.cpp, à frente da A770 (cerca de 53) e da B570 (cerca de 50).',
        bullets: [
          'Arc B580 12GB: 2 GB a mais que a B570 e presente na tabela de suporte SYCL do llama.cpp.',
          'Sem CUDA: o Ollama documenta Vulkan para GPUs adicionais, e o llama.cpp um backend SYCL para GPUs Intel.',
          'Em instalação nova: Ollama com Vulkan, ou llama.cpp com Vulkan ou SYCL.',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Melhor placa Arc: B580 12GB, nova a partir de US$ 379,99 (lojas Micro Center, 1º de janeiro de 2027)',
          'Velocidade 7B no placar Vulkan do llama.cpp: B580 cerca de 70 tok/s, A770 cerca de 53, B570 cerca de 50',
          'B580 usada: mediana US$ 402, então compre nova enquanto a loja estiver mais barata',
          'Software: use Vulkan ou SYCL com Ollama ou llama.cpp',
          'A770 16GB: só se você precisar de 16 GB; mediana usada US$ 450',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'A melhor GPU Intel Arc para LLMs locais é a B580 12GB: nova a partir de US$ 379,99 e cerca de 70 tok/s em um modelo 7B.' },
          { type: 'plain-terms', text: 'Compre a B580 nova. Se preferir CUDA, a RTX 3060 12GB usada tinha mediana de US$ 357 e marcava cerca de 76 tok/s no mesmo placar.' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: 'Melhor Escolha: Intel Arc B580 12GB',
        content: [
          '<strong>Compre a Arc B580 12GB.</strong> É a mais rápida das três Arc desta página no <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">placar Vulkan do llama.cpp</a>: cerca de 70 tok/s com Llama 2 7B Q4_0, contra cerca de 53 da A770 e 50 da B570 (dados da comunidade, não são testes nossos). Um modelo 14B em Q4 ocupa 9,0 GB na <a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">lista Qwen 2.5 do Ollama</a>: em 12 GB sobram cerca de 3 GB para contexto e sobrecarga.',
          'Verifique primeiro o software. A <a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">documentação de GPU do Ollama</a> descreve suporte adicional no Windows e no Linux via Vulkan, ativado por padrão quando o backend está instalado; no Linux são necessários os componentes de driver da Intel. Ela não cita modelos Arc pelo nome. A <a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">documentação SYCL do llama.cpp</a> lista a Arc B580 como compatível. O IPEX-LLM, antes um caminho comum no Arc, está <a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">arquivado no GitHub</a>: a Intel não fará mais correções, e o aviso cita problemas de segurança conhecidos.',
          '<strong>Compre se:</strong> você quer uma placa nova de 12 GB e aceita conferir a configuração. <strong>Evite se:</strong> suas ferramentas pressupõem CUDA; nesse caso, na nossa visão, uma placa NVIDIA é a opção mais segura.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Ver preço da Intel Arc B580 na Amazon',
          },
          {
            url: 'https://www.kabum.com.br/busca/intel-arc-b580',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: 'Ver preço da Intel Arc B580 na Kabum',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 vs NVIDIA RTX 3060 12GB',
        content: [
          '<strong>A B580 para uma placa nova; a RTX 3060 12GB usada para ter CUDA.</strong> As duas têm 12 GB. A B580 aparecia nova a partir de US$ 379,99 na <a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a> em 1º de janeiro de 2027; a RTX 3060 12GB usada tinha mediana de US$ 357 em 232 vendas no eBay dos EUA com frete, consultada em 23 de dezembro de 2026 (<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>).',
          'No <a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">placar Vulkan do llama.cpp</a>, a RTX 3060 gera cerca de 76 tok/s contra 70 da B580 e lê prompts cerca de três vezes mais rápido (cerca de 1.816 contra 621 tok/s). São resultados da comunidade com Llama 2 7B Q4_0. Escolha a B580 se quiser uma placa nova com garantia do vendedor e sua ferramenta suportar Vulkan ou SYCL.',
        ],
        columns: ['Placa', 'VRAM', 'Preço nos EUA e base', 'Tok/s 7B (Vulkan)', 'Software'],
        rows: [
          { Placa: 'Arc B580', VRAM: '12 GB', 'Preço nos EUA e base': 'Nova desde US$ 379,99, 1/1', 'Tok/s 7B (Vulkan)': '70', Software: 'Vulkan / SYCL' },
          { Placa: 'RTX 3060 (usada)', VRAM: '12 GB', 'Preço nos EUA e base': 'Mediana US$ 357, 23/12', 'Tok/s 7B (Vulkan)': '76', Software: 'CUDA' },
          { Placa: 'Arc B570 (usada)', VRAM: '10 GB', 'Preço nos EUA e base': 'Típico US$ 320, 31/12', 'Tok/s 7B (Vulkan)': '50', Software: 'Vulkan / SYCL' },
          { Placa: 'Arc A770 16GB (usada)', VRAM: '16 GB', 'Preço nos EUA e base': 'Mediana US$ 450, 31/12', 'Tok/s 7B (Vulkan)': '53', Software: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: 'Ver preço da RTX 3060 12GB',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: 'Melhores Alternativas',
        content: [
          '<strong>Intel Arc B570 10GB</strong>: a opção econômica se 10 GB bastarem. Em 1º de janeiro de 2027, nenhuma loja acompanhada pela <a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a> a tinha nova; a última reposição, por US$ 289,99 na Newegg em 29 de dezembro, esgotou em cerca de quatro horas. Usada, o preço típico no eBay dos EUA era US$ 320 com frete (9 vendas, 18–29 de dezembro, <a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>). Com 10 GB, conte com modelos 7B–8B; um 14B em Q4 fica muito apertado.',
          '<strong>Intel Arc A770 16GB</strong>: só se você precisar de 16 GB. A mediana das usadas era US$ 450 com frete (9 vendas, 18–29 de dezembro, <a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>), e o placar mostra cerca de 53 tok/s no teste 7B contra 70 da B580. A documentação SYCL do llama.cpp a lista como compatível.',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: 'Ver preço da Intel Arc B570',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: 'Ver preço da Intel Arc A770',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'O Ollama suporta GPUs Intel Arc?',
            a: 'O Ollama documenta suporte adicional no Windows e no Linux via Vulkan, ativado por padrão quando o backend está instalado. No Linux, são necessários componentes de driver da Intel. A documentação não cita modelos Arc pelo nome; depois de instalar, confira se o modelo roda na GPU.',
          },
          {
            q: 'O IPEX-LLM ainda é mantido?',
            a: 'Não. A Intel arquivou o repositório IPEX-LLM no GitHub. O aviso diz que não haverá correções nem novas versões e que o projeto tem problemas de segurança conhecidos. Em uma instalação nova, use um caminho mantido, como o Ollama com Vulkan ou o llama.cpp com Vulkan ou SYCL.',
          },
          {
            q: 'A Intel Arc suporta CUDA?',
            a: 'Não. CUDA é a plataforma da NVIDIA. No Arc, as ferramentas de LLM local usam outros backends, como Vulkan ou SYCL. Confira se cada ferramenta de que você depende suporta um deles.',
          },
          {
            q: 'A Arc A770 16GB é uma compra melhor que a B580 12GB?',
            a: 'Só se você precisar de 16 GB. A A770 usada tinha mediana de US$ 450 no eBay dos EUA (18–29 de dezembro de 2026), contra US$ 379,99 de uma B580 nova em 1º de janeiro de 2027, e foi mais lenta no teste 7B do placar (cerca de 53 contra 70 tok/s). São dados da comunidade, não testes nossos.',
          },
          {
            q: 'Posso usar uma Intel Arc e uma GPU NVIDIA no mesmo PC?',
            a: 'As duas podem ficar no mesmo PC se a placa-mãe, o espaço e a fonte permitirem, mas não presuma que uma ferramenta de LLM vai somar a memória. Consulte a documentação multi-GPU dela. Não testamos uma configuração mista.',
          },
        ],
      },
      related: {
        id: 'related',
        title: 'Leituras Relacionadas',
        items: [
          '[Melhor GPU abaixo de US$ 300 para LLMs locais](/pt/prompt-bites/best-gpu-under-300-local-llm): opções com teto fixo de US$ 300',
          '[MLX vs Ollama vs llama.cpp](/pt/prompt-bites/mlx-vs-ollama-vs-llamacpp): como os motores de inferência diferem',
          '[Guia de compra de GPU para LLMs locais](/pt/power-local-llm/best-gpu-buying-guide-local-llm): opções para outros orçamentos',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'Hardware-Specific',
    title: '本地 LLM 的最佳 Intel Arc GPU：Arc B580 12GB',
    seoTitle: '本地LLM最佳Intel Arc GPU：B580',
    metaDescription: '本地LLM最佳Intel Arc显卡是B580 12GB：2027年1月1日全新起价379.99美元，7B模型约70 tok/s。附与B570、A770的价格和速度对比。',
    publishDate: '2026-07-14',
    dateModified: '2026-11-28',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-05-28',
    current_models_mentioned: [],
    current_hardware_mentioned: ['Intel Arc B580', 'Intel Arc B570', 'Intel Arc A770'],
    educationalLevel: 'Intermediate',
    audience: '考虑将 Intel Arc 作为本地 LLM 更便宜的 NVIDIA 替代方案的买家',
    affiliateDisclosure: true,
    siblingBites: ['best-gpu-under-300-local-llm', 'mlx-vs-ollama-vs-llamacpp'],
    is_living_page: false,
    leadAnswerBlock: '**本地LLM最佳的Intel Arc显卡是Arc B580 12GB：全新起价379.99美元，在llama.cpp的7B模型上约70 tok/s。** 建议买全新：2027年1月1日[Micro Center](https://vga.live/gpus/arc-b580)的门店价格低于402美元的二手中位价。这是我们按显存、有文档记载的软件支持、速度和价格做出的编辑推荐。速度来自[llama.cpp的Vulkan排行榜](https://github.com/ggml-org/llama.cpp/discussions/10879)的社区提交数据（Llama 2 7B Q4_0），并非我们实测。二手价为32笔含运费的eBay美国成交中位数，查询日期2026年12月23日（[Can I Run Local](https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a)）。价格以美元计。',
    toc: [
      { label: '最佳选择：Intel Arc B580 12GB', anchor: '#best-pick' },
      { label: 'Intel Arc B580 对比 NVIDIA RTX 3060 12GB', anchor: '#comparison' },
      { label: '最佳替代选择', anchor: '#alternatives' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related' },
    ],
    quickAnswerTop: {
      zh: {
        question: '本地 LLM 的最佳 Intel Arc GPU 是什么？',
        answer: '是Intel Arc B580 12GB。2027年1月1日Micro Center门店全新起价379.99美元，在llama.cpp的Vulkan排行榜中跑Llama 2 7B Q4_0约70 tok/s，高于A770（约53）和B570（约50）。',
        bullets: [
          'Arc B580 12GB：比B570多2GB显存，并列在llama.cpp的SYCL支持表中。',
          '没有CUDA：Ollama文档说明可用Vulkan支持更多GPU，llama.cpp为Intel GPU提供SYCL后端。',
          '新环境请使用带Vulkan的Ollama，或使用Vulkan、SYCL的llama.cpp。',
        ],
        updatedDate: '2026-11',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '最佳Arc显卡：B580 12GB，全新起价379.99美元（2027年1月1日Micro Center门店）',
          'llama.cpp Vulkan排行榜的7B速度：B580约70 tok/s，A770约53，B570约50',
          '二手B580中位价402美元，门店价更低时应买全新',
          '软件：在Ollama或llama.cpp中使用Vulkan或SYCL',
          'A770 16GB：仅在需要16GB时选择；二手中位价450美元',
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '本地LLM最佳的Intel Arc显卡是B580 12GB：全新起价379.99美元，7B模型约70 tok/s。' },
          { type: 'plain-terms', text: 'B580建议买全新。如果更想要CUDA，二手RTX 3060 12GB中位价357美元，在同一排行榜上约76 tok/s。' },
        ],
      },
      bestPick: {
        id: 'best-pick',
        title: '最佳选择：Intel Arc B580 12GB',
        content: [
          '<strong>建议购买Arc B580 12GB。</strong>在<a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp的Vulkan排行榜</a>中，它是本页三款Arc显卡里最快的：跑Llama 2 7B Q4_0约70 tok/s，A770约53，B570约50（社区提交数据，非我们实测）。<a href="https://ollama.com/library/qwen2.5/tags" class="text-primary hover:underline">Ollama的Qwen 2.5列表</a>中Q4的14B模型为9.0GB，12GB显卡还能留下约3GB给上下文和其他开销。',
          '先确认软件支持。<a href="https://docs.ollama.com/gpu" class="text-primary hover:underline">Ollama的GPU文档</a>说明Windows和Linux可通过Vulkan获得额外的GPU支持，安装了该后端即默认启用；Linux需要Intel的驱动组件。文档没有逐一列出Arc型号。<a href="https://github.com/ggml-org/llama.cpp/blob/master/docs/backend/SYCL.md" class="text-primary hover:underline">llama.cpp的SYCL文档</a>将Arc B580列为支持。过去常用于Arc的IPEX-LLM已在<a href="https://github.com/intel/ipex-llm" class="text-primary hover:underline">GitHub上归档</a>：Intel不再提供修复，声明提到已知安全问题。',
          '<strong>适合购买：</strong>想要全新的12GB显卡，也愿意花时间核对配置。<strong>不建议购买：</strong>你的工具默认依赖CUDA；那样我们认为NVIDIA显卡更稳妥。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B580%2012GB',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: '在 Amazon 查看 Intel Arc B580 价格',
          },
          {
            url: 'https://search.jd.com/Search?keyword=Intel%20Arc%20B580',
            productName: 'Intel Arc B580 12GB',
            productCategory: 'gpu',
            label: '在京东查看 Intel Arc B580 价格',
          },
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Intel Arc B580 对比 NVIDIA RTX 3060 12GB',
        content: [
          '<strong>要全新卡选B580，要CUDA选二手RTX 3060 12GB。</strong>两款都是12GB。2027年1月1日B580在<a href="https://vga.live/gpus/arc-b580" class="text-primary hover:underline">Micro Center</a>全新起价379.99美元；二手RTX 3060 12GB在232笔含运费的eBay美国成交中中位价357美元（查询日期2026年12月23日，<a href="https://dev.to/canirunlocal/used-gpu-prices-december-2026-what-12gb-16gb-and-24gb-cards-actually-sell-for-14a" class="text-primary hover:underline">Can I Run Local</a>）。',
          '在<a href="https://github.com/ggml-org/llama.cpp/discussions/10879" class="text-primary hover:underline">llama.cpp的Vulkan排行榜</a>中，RTX 3060生成约76 tok/s，高于B580的70，处理提示词约快三倍（约1,816对621 tok/s）。这些是Llama 2 7B Q4_0的社区数据。如果想要带卖家保修的新卡，且所用工具支持Vulkan或SYCL，就选B580。',
        ],
        columns: ['显卡', '显存', '美国价格与口径', '7B tok/s（Vulkan）', '软件'],
        rows: [
          { 显卡: 'Arc B580', 显存: '12 GB', 美国价格与口径: '全新379.99美元起 1/1', '7B tok/s（Vulkan）': '70', 软件: 'Vulkan / SYCL' },
          { 显卡: 'RTX 3060（二手）', 显存: '12 GB', 美国价格与口径: '中位357美元 12/23', '7B tok/s（Vulkan）': '76', 软件: 'CUDA' },
          { 显卡: 'Arc B570（二手）', 显存: '10 GB', 美国价格与口径: '常见价320美元 12/31', '7B tok/s（Vulkan）': '50', 软件: 'Vulkan / SYCL' },
          { 显卡: 'Arc A770 16GB（二手）', 显存: '16 GB', 美国价格与口径: '中位450美元 12/31', '7B tok/s（Vulkan）': '53', 软件: 'Vulkan / SYCL' },
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=RTX%203060%2012GB',
            productName: 'RTX 3060 12GB',
            productCategory: 'gpu',
            label: '查看 RTX 3060 12GB 价格',
          },
        ],
      },
      alternatives: {
        id: 'alternatives',
        title: '最佳替代选择',
        content: [
          '<strong>Intel Arc B570 10GB</strong>：如果10GB够用，这是省钱之选。2027年1月1日，<a href="https://vga.live/gpus/arc-b570" class="text-primary hover:underline">vga.live</a>跟踪的门店均无全新现货；最近一次补货（12月29日Newegg，289.99美元）约四小时售罄。二手在eBay美国的常见价为含运费320美元（12月18–29日9笔，<a href="https://gpusold.com/gpu/arc-b570" class="text-primary hover:underline">GPUsold</a>）。10GB请按7B–8B模型规划；Q4的14B模型非常吃紧。',
          '<strong>Intel Arc A770 16GB</strong>：仅在需要16GB时选择。二手中位价含运费450美元（12月18–29日9笔，<a href="https://gpusold.com/gpu/arc-a770" class="text-primary hover:underline">GPUsold</a>），排行榜7B测试约53 tok/s，低于B580的70。llama.cpp的SYCL文档将其列为支持。',
        ],
        affiliateLinks: [
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20B570',
            productName: 'Intel Arc B570 10GB',
            productCategory: 'gpu',
            label: '查看 Intel Arc B570 价格',
          },
          {
            url: 'https://www.amazon.com/s?k=Intel%20Arc%20A770%2016GB',
            productName: 'Intel Arc A770 16GB',
            productCategory: 'gpu',
            label: '查看 Intel Arc A770 价格',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'Ollama支持Intel Arc显卡吗？', a: 'Ollama文档说明Windows和Linux可通过Vulkan获得额外的GPU支持，安装该后端后默认启用。Linux需要Intel驱动组件。GPU文档没有逐一列出Arc型号，因此配置后请确认模型确实在GPU上运行。' },
          { q: 'IPEX-LLM还在维护吗？', a: '没有。Intel已将GitHub上的IPEX-LLM仓库归档。声明称不再提供修复或新版本，且项目存在已知安全问题。新环境请使用仍在维护的路线，例如带Vulkan的Ollama，或使用Vulkan、SYCL的llama.cpp。' },
          { q: 'Intel Arc支持CUDA吗？', a: '不支持。CUDA是NVIDIA的平台。在Arc上，本地LLM工具使用Vulkan或SYCL等其他后端。请确认你依赖的每个工具支持其中之一。' },
          { q: 'Arc A770 16GB比B580 12GB更值得买吗？', a: '仅在需要16GB时。A770在eBay美国的二手中位价为450美元（2026年12月18–29日），而2027年1月1日全新B580为379.99美元，排行榜7B测试中A770也更慢（约53对70 tok/s）。这些是社区数据，非我们实测。' },
          { q: '能在一台电脑里同时用Intel Arc和NVIDIA显卡吗？', a: '只要主板、空间和电源允许，两张卡可以装在一台电脑里，但不要默认LLM工具能合并它们的显存。请查阅所用工具的多GPU文档。我们没有测试过混合配置。' },
        ],
      },
      related: {
        id: 'related',
        title: '相关阅读',
        items: [
          '[300美元以内本地LLM显卡](/zh/prompt-bites/best-gpu-under-300-local-llm)：预算硬上限300美元的选择',
          '[MLX、Ollama与llama.cpp对比](/zh/prompt-bites/mlx-vs-ollama-vs-llamacpp)：推理引擎有何不同',
          '[本地LLM显卡购买指南](/zh/power-local-llm/best-gpu-buying-guide-local-llm)：其他预算的选择',
        ],
      },
    },
  },
}
