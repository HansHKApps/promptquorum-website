import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-en.webp',
    title: 'Smarter Home Automations with a Local LLM (2026)',
    seoTitle: 'AI Home Automations 2026: Local LLM Beyond IFTTT',
    intro:
      'A local LLM enables context-aware home automations described in plain language — going beyond rigid if-this-then-that rules. This guide explains the limits of rule-based automation, what an LLM adds, real example automations with their prompts, the architecture, and the guardrails that keep it reliable, with the model running locally, no cloud needed for it.',
    metaDescription:
      'Local AI automation in Home Assistant: AI Task or conversation agent, examples with prompts, Ollama setup and guardrails that keep locks deterministic.',
    twitterDescription:
      'A local LLM makes home automations context-aware: "if it looks like rain and I am leaving, remind me." Examples, prompts, and guardrails.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    audience: 'Home Assistant users designing context-aware automations',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'ai home automation local llm',
      'home assistant llm automation',
      'context aware home automation',
      'natural language home automation',
      'local llm automations',
    ],
    leadAnswerBlock:
      '**A local LLM lets you write automations as plain-language goals and reason over context — time, presence, and sensor states — instead of wiring rigid triggers.** It runs through Ollama and Home Assistant on your own hardware, so the model needs no cloud.',
    quickAnswerTop: {
      en: {
        question: 'How does a local LLM improve home automation?',
        answer:
          'A local LLM adds a layer that understands intent and context, so an automation can weigh time of day, who is home, and sensor states against a natural-language goal rather than firing one fixed action per trigger. It runs locally via Ollama and Home Assistant, keeping deterministic safety rules as plain automations.',
        bullets: [
          'Plain-language goals instead of rigid trigger → action rules',
          'Reasons over context: time, presence, sensors',
          'Runs locally via Ollama + Home Assistant — no cloud',
          'Keep safety-critical rules deterministic, not LLM-driven',
          'Use a tool-capable model and test it',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'Limits of Rule-Based Automation', anchor: 'rule-limits' },
      { label: 'What an LLM Adds', anchor: 'llm-adds' },
      { label: 'Example Automations', anchor: 'examples' },
      { label: 'AI Task Action', anchor: 'ai-task' },
      { label: 'The Architecture', anchor: 'architecture' },
      { label: 'Reliability and Guardrails', anchor: 'guardrails' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'A local LLM turns rigid trigger-action rules into context-aware automations described in plain language, running locally via Ollama and Home Assistant.' },
      { type: 'plain-terms', content: 'Normal automations are exact: if motion detected, turn on light. They cannot weigh "is it already bright?" or "is anyone home?" unless you script every case. A local LLM can read the context and a plain-language goal and decide — and it runs on your own hardware, so it stays private.' },
    ],
    schemaExtras: { inLanguage: 'en' },
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          'Rule-based automation is deterministic but blind to context it was not scripted for',
          'A local LLM reasons over intent and context: time, presence, weather, sensor states',
          'Describe automations as plain-language goals; the model maps them to device actions',
          'Run it locally via Ollama + Home Assistant — the model needs no cloud (online integrations such as weather still send requests)',
          'Keep safety-critical automations (locks, alarms) as deterministic rules',
          'Use a function-calling model that handles your commands reliably, as small as that allows, and constrain scope',
          'An AI Task returns data to your automation; it cannot control devices by itself',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: 'The Limits of Rule-Based Automation',
        content:
          '**Rule-based automation fires a fixed action for a fixed trigger and cannot weigh context it was not explicitly scripted for.** It is reliable and fast, but every nuance needs another hand-written condition.',
        items: [
          '**Combinatorial blow-up:** "turn on the light, unless it is bright, unless someone is asleep, unless I am away" becomes many nested conditions.',
          '**No intent:** rules cannot interpret "make it cosy" — only exact entity states.',
          '**Brittle edge cases:** unscripted situations fall through with no sensible default.',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'What an LLM Adds: Context, Intent, Language',
        content:
          '**An LLM adds three things rules lack: it understands plain language, infers intent, and reasons over multiple context signals at once.** Use it where nuance matters; keep rules where determinism matters. If a simple threshold can express it, keep the plain rule.',
        columns: ['Aspect', 'Rule-based', 'Local-LLM driven'],
        rows: [
          { 'Aspect': 'Trigger handling', 'Rule-based': 'Fixed action per trigger', 'Local-LLM driven': 'Weighs context before acting' },
          { 'Aspect': 'Phrasing', 'Rule-based': 'Exact conditions only', 'Local-LLM driven': 'Plain-language goals' },
          { 'Aspect': 'Context', 'Rule-based': 'Only scripted states', 'Local-LLM driven': 'Time, presence, sensors together' },
          { 'Aspect': 'Edge cases', 'Rule-based': 'Falls through', 'Local-LLM driven': 'Reasonable default from context' },
        ],
      },
      examples: {
        id: 'examples',
        title: 'Example Automations (With the Prompts)',
        content:
          '**These examples show where an LLM-driven automation beats a rule: each is a plain-language goal resolved against live context.** If the result is a message or a yes/no decision, use an AI Task and let the automation send or act; if the model should operate devices itself, call a conversation agent with device control, for example with the `conversation.process` action.',
        numberedItems: [
          { title: 'Leaving-home reminder', whyItMatters: 'Prompt: "If it looks like rain in the next hour and I am heading out, remind me to take an umbrella." The model checks the weather entity and presence before notifying — a rule would need explicit thresholds.' },
          { title: 'Adaptive evening scene', whyItMatters: 'Prompt: "When the last person gets home after sunset, set a warm, low-light scene unless someone is already asleep." The model weighs presence, time, and sleep state together.' },
          { title: 'Energy nudge', whyItMatters: 'Prompt: "If heating is on and a window has been open more than five minutes, turn the heating down and tell me which room." The model combines two sensor states and explains its action.' },
        ],
        items: [
          'Each example needs the matching entities: a weather entity, presence, a sleep or bed sensor, window contacts. Start with a notification and allow device actions once the results look right.',
          'Provide the model the relevant entity states in the prompt so it has the context to reason over.',
          'For the end-to-end setup, see [running your smart home on a local LLM](/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'The AI Task Action: LLM Output Inside Any Automation',
        content:
          '**Home Assistant\'s `ai_task.generate_data` action lets an automation, script, or template sensor ask an AI model for text or structured data and use the answer in the next step.** The result lands in a response variable you can reuse. AI Task was introduced in Home Assistant 2025.7.',
        items: [
          '**Call it from a trigger:** set `task_name` and `instructions`, store the answer with `response_variable`, then pass `generated_text.data` to a notification or another action.',
          '**Ask for structured fields:** a `structure` block defines named fields (text or number selectors), so later steps read values like `comfort_report.data.weather_description` instead of parsing prose.',
          '**Attach context:** `attachments` can pass a camera image (`media_content_id`, `media_content_type`); the official example counts birds in a coop image and exposes the number as a sensor.',
          '**An AI Task is not a conversation agent:** it does not use AI tools, so it cannot control devices. Your automation reads the result and runs the action.',
          '**Set it up with Ollama:** select Add AI task under the Ollama integration, then pick your preferred AI Task entity under Settings > System > AI. Image attachments need a vision-capable model.',
          '**Ask a question with `ai_task.evaluate`:** the official doorbell example checks a camera snapshot for a delivery driver and acts only at an estimated probability of at least 0.9. That number is an estimate, not a guarantee. Check local privacy rules before a camera covers public space or neighbours.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'The Architecture',
        content:
          '**The automation triggers in Home Assistant, passes context to the local LLM via the conversation agent, and the model returns device actions.** Everything runs locally.',
        items: [
          'Home Assistant automation supplies the trigger and current entity states.',
          'The local model (via the [Ollama integration](/smart-home/home-assistant-ollama-integration)) reasons and returns actions.',
          'Only entities you expose to Assist are actionable, which bounds what the model can do.',
          'Sentence triggers and local command handling can answer before the model does; when aimed at an LLM agent such as Ollama, `conversation.process` calls that agent directly and skips sentence triggers.',
          'Running llama.cpp, vLLM or LM Studio instead of Ollama? Home Assistant 2026.8 added a llama.cpp integration for OpenAI-compatible servers.',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: 'Reliability and Guardrails',
        content:
          '**Keep safety-critical automations deterministic, constrain the model\'s scope, and pick the smallest model that handles your commands reliably to keep latency low.** LLM automations should enhance, not own, critical functions.',
        items: [
          '**Never route safety to the model:** smoke alarms, door locks, and security stay as plain rules.',
          '**Constrain scope:** expose only the entities the model needs and add a system prompt limiting actions.',
          '**Pick the model for latency:** see [best local LLM models for smart home control](/smart-home/best-local-llm-models-smart-home).',
          '**Log and review:** check the conversation logs to confirm the model acts as intended before trusting it unattended.',
          '**Watch the context window:** the Ollama integration defaults to 8192 tokens, and with device control your exposed entities count against it.',
          '**Plan for the model being offline:** basic lighting, heating and alarm rules should still work when the model computer is off.',
          '**For agent patterns and workflows, see** [autonomous local agents that actually work](/power-local-llm/autonomous-local-agents-actually-work) (cross-cluster).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[AI Task integration](https://www.home-assistant.io/integrations/ai_task/)',
          '[Ollama integration](https://www.home-assistant.io/integrations/ollama/)',
          '[llama.cpp integration](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Are local-LLM automations reliable enough to trust?', a: 'For comfort and convenience automations, yes — when you constrain scope and review behaviour first. Keep safety-critical automations (locks, alarms, smoke detectors) as deterministic rules rather than routing them through the model.' },
          { q: 'Does an LLM replace all my automations?', a: 'No. Use deterministic rules for simple, time-sensitive, or safety-critical triggers, and reserve the LLM for automations that need context, nuance, or natural-language goals. The two work together.' },
          { q: 'What model is best for AI automations?', a: 'A model that supports tools, which Home Assistant requires for device control. The Ollama integration defaults to qwen3:4b-instruct; smaller models make more mistakes, so test on your own commands and move up if needed.' },
          { q: 'How much latency do LLM automations add?', a: 'It depends on model size, hardware and how many entities are exposed. A model running fully on a GPU answers faster than one spilling into system memory. Measure on your own setup and keep instant triggers out of the model.' },
          { q: 'Which automations are worth handing to a local LLM?', a: 'The ones where wording or context matters: summaries, reminders that weigh several signals, or judging a camera image. Anything a threshold or schedule can express, such as motion lights, stays a normal rule.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Running Your Smart Home on a Local LLM](/smart-home/local-llm-smart-home-complete-guide) — the architecture these automations use',
          '[Connect Ollama to Home Assistant](/smart-home/home-assistant-ollama-integration) — wire the conversation agent',
          '[Best Local LLM Models for Smart Home Control](/smart-home/best-local-llm-models-smart-home) — pick a low-latency model',
          '[Autonomous Local Agents That Actually Work](/power-local-llm/autonomous-local-agents-actually-work) — cross-cluster: agent patterns',
          '[System Prompt vs User Prompt: What\'s the Difference](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — craft the system prompt that defines which devices your LLM can control',
          '[Constrained Prompting](/prompt-engineering/constrained-prompting) — the technique behind reliability guardrails: limit what the LLM is allowed to do',
          '[Reducing LLM Hallucinations in Home Automation (2026)](/smart-home/reducing-llm-hallucinations-home-automation) — stop the model from inventing device states',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-ar.webp',
    title: 'أتمتة المنزل الذكي بنموذج لغوي محلي (⁨2026⁩)',
    seoTitle: 'أتمتة المنزل بـ ⁨LLM⁩ محلي ⁨2026⁩: تجاوز ⁨IFTTT⁩',
    intro:
      'يتيح النموذج اللغوي المحلي أتمتةً منزليةً تدرك السياق وتُوصَف بلغة طبيعية، متخطيًا القواعد الصارمة من نمط "إذا حدث هذا افعل ذاك". يشرح هذا الدليل حدود الأتمتة القائمة على القواعد، وما يضيفه النموذج اللغوي، وأمثلة أتمتة حقيقية مع صياغة التعليمات، والبنية التقنية، والضمانات التي تجعلها موثوقة — ويعمل النموذج محليًا دون حاجة إلى السحابة.',
    metaDescription:
      'نموذج LLM محلي في Home Assistant يُحوّل الأتمتة من قواعد صارمة إلى أهداف بلغة طبيعية. أمثلة وتعليمات وبنية تقنية وضمانات.',
    twitterDescription:
      'النموذج اللغوي المحلي يجعل الأتمتة المنزلية تدرك السياق: "إذا كان الطقس ممطرًا وكنت خارجًا، ذكّرني." أمثلة وتعليمات وضمانات.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    audience: 'مستخدمو Home Assistant الذين يصممون أتمتة تدرك السياق',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'أتمتة المنزل بالذكاء الاصطناعي نموذج llm محلي',
      'home assistant llm أتمتة',
      'أتمتة المنزل الذكي الواعية بالسياق',
      'أتمتة المنزل باللغة الطبيعية',
      'أتمتة نموذج llm المحلي',
    ],
    leadAnswerBlock:
      '**النموذج اللغوي المحلي يتيح لك كتابة قواعد الأتمتة كأهداف بلغة طبيعية والاستدلال على السياق — الوقت والتواجد وحالات المستشعرات — بدلًا من برمجة محفزات صارمة.** يعمل عبر Ollama و Home Assistant على جهازك الخاص، فلا يحتاج النموذج إلى أي سحابة.',
    quickAnswerTop: {
      ar: {
        question: 'كيف يُحسّن النموذج اللغوي المحلي أتمتة المنزل؟',
        answer:
          'يضيف النموذج اللغوي المحلي طبقةً تفهم النية والسياق، فتستطيع الأتمتة الموازنة بين وقت اليوم ومن في المنزل وحالات المستشعرات مقابل هدف بلغة طبيعية، بدلًا من تشغيل إجراء ثابت لكل محفّز. يعمل محليًا عبر Ollama و Home Assistant مع الإبقاء على قواعد الأمان الحتمية كأتمتة بسيطة.',
        bullets: [
          'أهداف بلغة طبيعية بدلًا من قواعد صارمة من نوع محفّز → إجراء',
          'استدلال على السياق: الوقت والتواجد والمستشعرات',
          'يعمل محليًا عبر Ollama + Home Assistant — بدون سحابة',
          'الإبقاء على القواعد الحتمية للسلامة الحرجة وعدم تفويضها للنموذج',
          'استخدم نموذجًا يدعم الأدوات واختبره',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'ملخص سريع', anchor: 'tldr' },
      { label: 'حدود الأتمتة القائمة على القواعد', anchor: 'rule-limits' },
      { label: 'ما يضيفه النموذج اللغوي', anchor: 'llm-adds' },
      { label: 'أمثلة على الأتمتة', anchor: 'examples' },
      { label: 'إجراء AI Task', anchor: 'ai-task' },
      { label: 'البنية التقنية', anchor: 'architecture' },
      { label: 'الموثوقية والضمانات', anchor: 'guardrails' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'أسئلة شائعة', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'يحوّل النموذج اللغوي المحلي قواعد الأتمتة الصارمة إلى أتمتة تدرك السياق وتُوصَف بلغة طبيعية، تعمل محليًا عبر Ollama و Home Assistant.' },
      { type: 'plain-terms', content: 'الأتمتة العادية دقيقة: إذا اكتُشفت حركة، أضئ المصباح. لا تستطيع الموازنة بين "هل المكان مضيء بالفعل؟" أو "هل أحد في المنزل؟" ما لم تُبرمج كل حالة. النموذج اللغوي المحلي يقرأ السياق وهدفًا بلغة طبيعية ويتخذ القرار — ويعمل على جهازك الخاص فيبقى خاصًا.' },
    ],
    schemaExtras: { inLanguage: 'ar' },
    sections: {
      tldr: {
        id: 'tldr',
        title: 'ملخص سريع',
        isTldr: true,
        items: [
          'الأتمتة القائمة على القواعد حتمية لكنها عمياء عن السياق غير المُبرمَج',
          'النموذج اللغوي المحلي يستدل على النية والسياق: الوقت والتواجد والطقس وحالات المستشعرات',
          'صف الأتمتة كأهداف بلغة طبيعية؛ يقوم النموذج بتحويلها إلى إجراءات للأجهزة',
          'شغّله محليًا عبر Ollama + Home Assistant — لا يحتاج النموذج إلى السحابة (أما التكاملات المتصلة بالإنترنت مثل الطقس فتظل ترسل طلبات)',
          'الإبقاء على أتمتة السلامة الحرجة (الأقفال والإنذارات) كقواعد حتمية',
          'استخدم نموذجًا يدعم استدعاء الدوال وينفّذ أوامرك بشكل موثوق، بأصغر حجم يسمح بذلك، وقيّد النطاق',
          'يعيد AI Task البيانات إلى الأتمتة، ولا يستطيع التحكم بالأجهزة بمفرده',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: 'حدود الأتمتة القائمة على القواعد',
        content:
          '**الأتمتة القائمة على القواعد تُشغّل إجراءً ثابتًا لمحفّز ثابت ولا تستطيع الموازنة بين سياق لم يُبرمَج صراحةً.** إنها موثوقة وسريعة، لكن كل فارق دقيق يستلزم شرطًا إضافيًا مكتوبًا يدويًا.',
        items: [
          '**الانفجار التوافقي:** "أضئ المصباح إلا إذا كان مضيئًا، إلا إذا كان أحدهم نائمًا، إلا إذا كنت غائبًا" يتحول إلى شروط متداخلة كثيرة.',
          '**لا نية:** لا تستطيع القواعد تفسير "اجعل الجو مريحًا" — بل حالات الكيانات الدقيقة فحسب.',
          '**حالات حافة هشة:** المواقف غير المُبرمَجة تمر دون قيمة افتراضية منطقية.',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'ما يضيفه النموذج اللغوي: السياق والنية واللغة',
        content:
          '**يضيف النموذج اللغوي ثلاثة أشياء تفتقر إليها القواعد: يفهم اللغة الطبيعية، ويستنتج النية، ويستدل على إشارات سياق متعددة في آنٍ واحد.** استخدمه حيث يهم الفارق الدقيق؛ واحتفظ بالقواعد حيث يهم الحتمية. وإذا كان حدّ رقمي بسيط يكفي، فأبقِ القاعدة العادية.',
        columns: ['الجانب', 'قائم على القواعد', 'مدفوع بنموذج LLM محلي'],
        rows: [
          { 'الجانب': 'معالجة المحفّز', 'قائم على القواعد': 'إجراء ثابت لكل محفّز', 'مدفوع بنموذج LLM محلي': 'يوازن السياق قبل التصرف' },
          { 'الجانب': 'الصياغة', 'قائم على القواعد': 'شروط دقيقة فقط', 'مدفوع بنموذج LLM محلي': 'أهداف بلغة طبيعية' },
          { 'الجانب': 'السياق', 'قائم على القواعد': 'الحالات المُبرمَجة فقط', 'مدفوع بنموذج LLM محلي': 'الوقت والتواجد والمستشعرات معًا' },
          { 'الجانب': 'الحالات الحافة', 'قائم على القواعد': 'تمر دون معالجة', 'مدفوع بنموذج LLM محلي': 'قيمة افتراضية منطقية من السياق' },
        ],
      },
      examples: {
        id: 'examples',
        title: 'أمثلة على الأتمتة (مع صياغة التعليمات)',
        content:
          '**توضّح هذه الأمثلة متى تتفوق الأتمتة المعتمدة على LLM على القاعدة: كل مثال هدف مكتوب بلغة طبيعية ويُقيَّم وفق السياق الحالي.** إذا كانت النتيجة رسالة أو قرارًا بنعم أو لا، فاستخدم AI Task ودع الأتمتة ترسل أو تنفّذ؛ وإذا كان على النموذج تشغيل الأجهزة بنفسه، فاستدعِ عامل محادثة مفعَّلًا عليه التحكم بالأجهزة، مثلًا عبر الإجراء `conversation.process`.',
        numberedItems: [
          { title: 'تذكير عند المغادرة', whyItMatters: 'التعليمة: "إذا كانت هناك احتمالية مطر خلال الساعة القادمة وكنت خارجًا، ذكّرني بأخذ المظلة." يتحقق النموذج من كيان الطقس والتواجد قبل الإخطار — القاعدة ستحتاج إلى عتبات صريحة.' },
          { title: 'مشهد مسائي تكيفي', whyItMatters: 'التعليمة: "عندما يعود آخر شخص إلى المنزل بعد الغروب، اضبط مشهدًا دافئًا خافتًا ما لم يكن أحدهم نائمًا بالفعل." يوازن النموذج بين التواجد والوقت وحالة النوم معًا.' },
          { title: 'تنبيه الطاقة', whyItMatters: 'التعليمة: "إذا كانت التدفئة شغّالة ونافذة مفتوحة أكثر من خمس دقائق، اخفض التدفئة وأخبرني أي غرفة." يجمع النموذج حالتَي مستشعر ويشرح إجراءه.' },
        ],
        items: [
          'يحتاج كل مثال إلى الكيانات المناسبة: كيان للطقس، وحالة التواجد، ومستشعر للنوم أو السرير، ومستشعرات النوافذ. ابدأ بإشعار، ولا تسمح بإجراءات الأجهزة إلا بعد أن تصبح النتائج صحيحة.',
          'زوّد النموذج بحالات الكيانات ذات الصلة في التعليمة حتى يمتلك السياق اللازم للاستدلال.',
          'للإعداد الكامل من البداية للنهاية، راجع [تشغيل منزلك الذكي على نموذج LLM محلي](/ar/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'إجراء AI Task: استخدام مخرجات LLM في أي أتمتة',
        content:
          '**يتيح إجراء `ai_task.generate_data` في Home Assistant لأتمتة أو سكربت أو حساس قالب أن يطلب من نموذج ذكاء اصطناعي نصًا أو بيانات منظمة ثم يستخدم الإجابة في الخطوة التالية.** تُحفظ النتيجة في متغير استجابة يمكنك إعادة استخدامه. تم تقديم AI Task في Home Assistant 2025.7.',
        items: [
          '**استدعِه من مشغّل:** اضبط `task_name` و`instructions`، واحفظ الإجابة باستخدام `response_variable`، ثم مرّر `generated_text.data` إلى إشعار أو إجراء آخر.',
          '**اطلب حقولًا منظمة:** تعرّف كتلة `structure` حقولًا مسمّاة (محددات نص أو رقم)، فتقرأ الخطوات اللاحقة قيمًا مثل `comfort_report.data.weather_description` بدل تحليل نص حر.',
          '**أرفق السياق:** يمكن لـ `attachments` تمرير صورة كاميرا (`media_content_id` و`media_content_type`)؛ يعدّ المثال الرسمي الطيور في صورة قن دجاج ويعرض الرقم كحساس.',
          '**AI Task ليس عامل محادثة:** فهو لا يستخدم أدوات الذكاء الاصطناعي، ولذلك لا يتحكم بالأجهزة. تقرأ الأتمتة النتيجة وتنفّذ الإجراء.',
          '**الإعداد مع Ollama:** اختر «Add AI task» ضمن تكامل Ollama، ثم حدّد كيان AI Task المفضّل من الإعدادات > النظام > AI. وتحتاج مرفقات الصور إلى نموذج يدعم الرؤية.',
          '**اطرح سؤالًا عبر `ai_task.evaluate`:** يفحص مثال جرس الباب الرسمي صورة الكاميرا بحثًا عن عامل توصيل، ولا ينفّذ إلا عند احتمال تقديري لا يقل عن 0.9. هذه القيمة تقدير وليست ضمانًا. تحقق من قواعد الخصوصية المحلية قبل أن تغطي الكاميرا مكانًا عامًا أو الجيران.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'البنية التقنية',
        content:
          '**تنطلق الأتمتة في Home Assistant، وتمرر السياق إلى النموذج اللغوي المحلي عبر عامل المحادثة، ويعيد النموذج إجراءات الأجهزة.** كل شيء يعمل محليًا.',
        items: [
          'توفّر أتمتة Home Assistant المحفّزَ وحالات الكيانات الحالية.',
          'يستدل النموذج المحلي (عبر [تكامل Ollama](/ar/smart-home/home-assistant-ollama-integration)) ويعيد الإجراءات.',
          'الكيانات التي تعرضها لـ Assist فقط هي القابلة للتشغيل، مما يحدد نطاق تأثير النموذج.',
          'قد تجيب محفّزات الجمل والأوامر المعالَجة محليًا قبل النموذج؛ وعند توجيه `conversation.process` إلى عامل LLM مثل Ollama فإنه يستدعي هذا العامل مباشرة ويتجاوز محفّزات الجمل.',
          'هل تستخدم llama.cpp أو vLLM أو LM Studio بدلًا من Ollama؟ أضاف Home Assistant 2026.8 تكامل llama.cpp للخوادم المتوافقة مع OpenAI.',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: 'الموثوقية والضمانات',
        content:
          '**الإبقاء على أتمتة السلامة الحرجة حتمية، وتقييد نطاق النموذج، واختيار أصغر نموذج ينفّذ أوامرك بشكل موثوق للحفاظ على زمن الاستجابة منخفضًا.** يجب أن تُحسّن أتمتة النموذج اللغوي الوظائف الحرجة لا أن تمتلكها.',
        items: [
          '**لا توجّه السلامة عبر النموذج أبدًا:** كاشفات الدخان وأقفال الأبواب والأمن تبقى قواعد بسيطة.',
          '**قيّد النطاق:** اعرض فقط الكيانات التي يحتاجها النموذج وأضف تعليمة نظام تحدّ الإجراءات.',
          '**اختر النموذج حسب زمن الاستجابة:** راجع [أفضل نماذج LLM المحلية للتحكم في المنزل الذكي](/ar/smart-home/best-local-llm-models-smart-home).',
          '**سجّل وراجع:** تحقق من سجلات المحادثة للتأكد من أن النموذج يتصرف كما هو مقصود قبل الوثوق به دون إشراف.',
          '**انتبه إلى نافذة السياق:** القيمة الافتراضية في تكامل Ollama هي 8192 رمزًا، ومع التحكم بالأجهزة تُحتسب الكيانات المعروضة ضمنها.',
          '**خطّط لتوقف النموذج:** ينبغي أن تستمر القواعد الأساسية للإضاءة والتدفئة والإنذار في العمل حتى عند إطفاء جهاز النموذج.',
          '**لأنماط العوامل وتدفقات العمل، راجع** [العوامل المحلية المستقلة التي تعمل فعلًا](/ar/power-local-llm/autonomous-local-agents-actually-work) (متعدد العناقيد).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[تكامل AI Task (بالإنجليزية)](https://www.home-assistant.io/integrations/ai_task/)',
          '[تكامل Ollama (بالإنجليزية)](https://www.home-assistant.io/integrations/ollama/)',
          '[تكامل llama.cpp (بالإنجليزية)](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home (بالإنجليزية)](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          { q: 'هل أتمتة النموذج اللغوي المحلي موثوقة بما يكفي للاعتماد عليها؟', a: 'لأتمتة الراحة والسهولة، نعم — عند تقييد النطاق ومراجعة السلوك أولًا. أبقِ أتمتة السلامة الحرجة (الأقفال والإنذارات وكاشفات الدخان) كقواعد حتمية بدلًا من توجيهها عبر النموذج.' },
          { q: 'هل يستبدل النموذج اللغوي كل أتمتتي؟', a: 'لا. استخدم القواعد الحتمية للمحفزات البسيطة أو الحساسة للوقت أو الحرجة للسلامة، واحتفظ بالنموذج اللغوي للأتمتة التي تحتاج سياقًا أو فوارق دقيقة أو أهدافًا بلغة طبيعية. الاثنان يعملان معًا.' },
          { q: 'ما أفضل نموذج لأتمتة الذكاء الاصطناعي؟', a: 'نموذج يدعم الأدوات (tools)، وهو شرط في Home Assistant للتحكم بالأجهزة. يستخدم تكامل Ollama افتراضيًا qwen3:4b-instruct؛ والنماذج الأصغر ترتكب أخطاء أكثر، فاختبره على أوامرك وانتقل إلى نموذج أكبر عند الحاجة.' },
          { q: 'كم تضيف أتمتة النموذج اللغوي من زمن استجابة؟', a: 'يعتمد ذلك على حجم النموذج والعتاد وعدد الكيانات المعروضة. النموذج الذي يعمل كاملًا على GPU يجيب أسرع من نموذج يمتد إلى ذاكرة النظام. قِس على جهازك، وأبقِ المحفّزات الفورية خارج النموذج.' },
          { q: 'ما الأتمتة التي تستحق إسنادها إلى LLM محلي؟', a: 'المهام التي تهم فيها الصياغة أو السياق: الملخصات، والتذكيرات التي تجمع عدة إشارات، وتقييم صورة الكاميرا. أما ما يمكن التعبير عنه بحدّ رقمي أو جدول زمني، مثل الإضاءة عند الحركة، فيبقى قاعدة عادية.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[تشغيل منزلك الذكي على نموذج LLM محلي](/ar/smart-home/local-llm-smart-home-complete-guide) — البنية التقنية التي تستخدمها هذه الأتمتة',
          '[ربط Ollama بـ Home Assistant](/ar/smart-home/home-assistant-ollama-integration) — توصيل عامل المحادثة',
          '[أفضل نماذج LLM المحلية للتحكم في المنزل الذكي](/ar/smart-home/best-local-llm-models-smart-home) — اختر نموذجًا ذا زمن استجابة منخفض',
          '[العوامل المحلية المستقلة التي تعمل فعلًا](/ar/power-local-llm/autonomous-local-agents-actually-work) — متعدد العناقيد: أنماط العوامل',
          '[الفرق بين System Prompt وUser Prompt](/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — أعِدَّ الـ system prompt الذي يحدد الأجهزة التي يمكن للنموذج التحكم بها',
          '[التوجيه المقيَّد](/ar/prompt-engineering/constrained-prompting) — الأسلوب وراء ضمانات الموثوقية: حدِّد ما يُسمح للنموذج بفعله',
          '[تقليل هلوسة نماذج اللغة الكبيرة في أتمتة المنزل (2026)](/ar/smart-home/reducing-llm-hallucinations-home-automation) — امنع النموذج من اختلاق حالات الأجهزة',
        ],
      },
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-de.webp',
    title: 'Smartere Heim-Automatisierungen mit einem lokalen LLM (2026)',
    seoTitle: 'KI-Heimautomatisierung 2026: Lokales LLM statt IFTTT',
    intro:
      'Ein lokales LLM ermöglicht kontextbewusste Heim-Automatisierungen, die in natürlicher Sprache beschrieben werden – über starre Wenn-dann-Regeln hinaus. Dieser Leitfaden erklärt die Grenzen regelbasierter Automatisierung, was ein LLM hinzufügt, echte Beispiel-Automatisierungen mit ihren Prompts, die Architektur und die Leitplanken, die sie zuverlässig halten – mit lokal laufendem Modell, das keine Cloud braucht.',
    metaDescription:
      'Heim-Automatisierungen 2026 mit lokalem LLM: natürlichsprachliche Regeln gehen über starre Wenn-Dann-Regeln hinaus. Mit Beispielen, Prompts, Architektur.',
    twitterDescription:
      'Ein lokales LLM macht Heim-Automatisierungen kontextbewusst: „Wenn es nach Regen aussieht und ich gehe, erinnere mich." Beispiele, Prompts und Leitplanken.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Home-Assistant-Nutzer, die kontextbewusste Automatisierungen entwerfen',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'ki heimautomatisierung lokales llm',
      'home assistant llm automatisierung',
      'kontextbewusste heimautomatisierung',
      'natürlichsprachliche heimautomatisierung',
      'lokale llm automatisierungen',
    ],
    leadAnswerBlock:
      '**Ein lokales LLM lässt Sie Automatisierungen als natürlichsprachliche Ziele schreiben und über Kontext schlussfolgern – Zeit, Anwesenheit und Sensorzustände – statt starre Auslöser zu verdrahten.** Es läuft über Ollama und Home Assistant auf Ihrer eigenen Hardware, sodass das Modell keine Cloud braucht.',
    quickAnswerTop: {
      de: {
        question: 'Wie verbessert ein lokales LLM die Heimautomatisierung?',
        answer:
          'Ein lokales LLM fügt eine Schicht hinzu, die Absicht und Kontext versteht, sodass eine Automatisierung Tageszeit, wer zu Hause ist und Sensorzustände gegen ein natürlichsprachliches Ziel abwägen kann, statt pro Auslöser eine feste Aktion auszulösen. Es läuft lokal über Ollama und Home Assistant und behält deterministische Sicherheitsregeln als einfache Automatisierungen.',
        bullets: [
          'Natürlichsprachliche Ziele statt starrer Auslöser-→-Aktion-Regeln',
          'Schlussfolgert über Kontext: Zeit, Anwesenheit, Sensoren',
          'Läuft lokal über Ollama + Home Assistant – ohne Cloud',
          'Halten Sie sicherheitskritische Regeln deterministisch, nicht LLM-gesteuert',
          'Modell mit Tool-Support wählen und testen',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'Grenzen regelbasierter Automatisierung', anchor: 'rule-limits' },
      { label: 'Was ein LLM hinzufügt', anchor: 'llm-adds' },
      { label: 'Beispiel-Automatisierungen', anchor: 'examples' },
      { label: 'AI-Task-Aktion', anchor: 'ai-task' },
      { label: 'Die Architektur', anchor: 'architecture' },
      { label: 'Zuverlässigkeit und Leitplanken', anchor: 'guardrails' },
      { label: 'Quellen', anchor: 'sources' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Ein lokales LLM verwandelt starre Auslöser-Aktion-Regeln in kontextbewusste Automatisierungen, die in natürlicher Sprache beschrieben werden und lokal über Ollama und Home Assistant laufen.' },
      { type: 'plain-terms', content: 'Normale Automatisierungen sind exakt: Wenn Bewegung erkannt, Licht an. Sie können nicht abwägen „ist es schon hell?" oder „ist jemand zu Hause?", außer Sie skripten jeden Fall. Ein lokales LLM kann den Kontext und ein natürlichsprachliches Ziel lesen und entscheiden – und es läuft auf Ihrer eigenen Hardware, bleibt also privat.' },
    ],
    schemaExtras: { inLanguage: 'de' },
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        items: [
          'Regelbasierte Automatisierung ist deterministisch, aber blind für nicht skripteten Kontext',
          'Ein lokales LLM schlussfolgert über Absicht und Kontext: Zeit, Anwesenheit, Wetter, Sensorzustände',
          'Beschreiben Sie Automatisierungen als natürlichsprachliche Ziele; das Modell bildet sie auf Geräteaktionen ab',
          'Betreiben Sie es lokal über Ollama + Home Assistant – das Modell braucht keine Cloud (Online-Integrationen wie Wetter senden weiterhin Anfragen)',
          'Halten Sie sicherheitskritische Automatisierungen (Schlösser, Alarme) als deterministische Regeln',
          'Nutzen Sie ein Function-Calling-Modell, das Ihre Befehle zuverlässig ausführt, so klein wie dabei möglich, und grenzen Sie den Umfang ein',
          'Ein AI Task liefert Daten an Ihre Automatisierung; Geräte steuern kann er allein nicht',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: 'Die Grenzen regelbasierter Automatisierung',
        content:
          '**Regelbasierte Automatisierung löst eine feste Aktion für einen festen Auslöser aus und kann keinen Kontext abwägen, für den sie nicht ausdrücklich skriptet wurde.** Sie ist zuverlässig und schnell, doch jede Nuance braucht eine weitere handgeschriebene Bedingung.',
        items: [
          '**Kombinatorische Explosion:** „Licht an, außer es ist hell, außer jemand schläft, außer ich bin weg" wird zu vielen verschachtelten Bedingungen.',
          '**Keine Absicht:** Regeln können „mach es gemütlich" nicht interpretieren – nur exakte Entitätszustände.',
          '**Brüchige Randfälle:** nicht skriptete Situationen fallen ohne sinnvollen Standard durch.',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'Was ein LLM hinzufügt: Kontext, Absicht, Sprache',
        content:
          '**Ein LLM fügt drei Dinge hinzu, die Regeln fehlen: Es versteht natürliche Sprache, leitet Absicht ab und schlussfolgert über mehrere Kontextsignale auf einmal.** Nutzen Sie es, wo Nuance zählt; behalten Sie Regeln, wo Determinismus zählt. Lässt sich etwas mit einem einfachen Schwellenwert ausdrücken, bleiben Sie bei der normalen Regel.',
        columns: ['Aspekt', 'Regelbasiert', 'Lokal-LLM-gesteuert'],
        rows: [
          { 'Aspekt': 'Auslöser-Verarbeitung', 'Regelbasiert': 'Feste Aktion pro Auslöser', 'Lokal-LLM-gesteuert': 'Wägt Kontext vor dem Handeln ab' },
          { 'Aspekt': 'Formulierung', 'Regelbasiert': 'Nur exakte Bedingungen', 'Lokal-LLM-gesteuert': 'Natürlichsprachliche Ziele' },
          { 'Aspekt': 'Kontext', 'Regelbasiert': 'Nur skriptete Zustände', 'Lokal-LLM-gesteuert': 'Zeit, Anwesenheit, Sensoren zusammen' },
          { 'Aspekt': 'Randfälle', 'Regelbasiert': 'Fallen durch', 'Lokal-LLM-gesteuert': 'Sinnvoller Standard aus dem Kontext' },
        ],
      },
      examples: {
        id: 'examples',
        title: 'Beispiel-Automatisierungen (mit den Prompts)',
        content:
          '**Diese Beispiele zeigen, wo eine LLM-gestützte Automatisierung eine Regel übertrifft: Jedes ist ein Ziel in Alltagssprache, das gegen den aktuellen Kontext ausgewertet wird.** Soll nur eine Nachricht oder eine Ja/Nein-Entscheidung herauskommen, nutzen Sie einen AI Task und lassen die Automatisierung senden oder schalten. Soll das Modell selbst Geräte bedienen, rufen Sie einen Konversationsagenten mit Gerätesteuerung auf, etwa über die Aktion `conversation.process`.',
        numberedItems: [
          { title: 'Erinnerung beim Verlassen', whyItMatters: 'Prompt: „Wenn es in der nächsten Stunde nach Regen aussieht und ich rausgehe, erinnere mich an einen Schirm." Das Modell prüft die Wetter-Entität und Anwesenheit, bevor es benachrichtigt – eine Regel bräuchte explizite Schwellenwerte.' },
          { title: 'Adaptive Abendszene', whyItMatters: 'Prompt: „Wenn die letzte Person nach Sonnenuntergang heimkommt, stelle eine warme, gedämpfte Szene ein, außer jemand schläft schon." Das Modell wägt Anwesenheit, Zeit und Schlafzustand zusammen ab.' },
          { title: 'Energie-Hinweis', whyItMatters: 'Prompt: „Wenn die Heizung läuft und ein Fenster seit mehr als fünf Minuten offen ist, drehe die Heizung herunter und sag mir, welcher Raum." Das Modell kombiniert zwei Sensorzustände und erklärt seine Aktion.' },
        ],
        items: [
          'Jedes Beispiel braucht passende Entitäten: eine Wetter-Entität, Anwesenheit, einen Schlaf- oder Bettsensor, Fensterkontakte. Beginnen Sie mit einer Benachrichtigung und erlauben Sie Geräteaktionen erst, wenn die Ergebnisse stimmen.',
          'Geben Sie dem Modell die relevanten Entitätszustände im Prompt, damit es den Kontext zum Schlussfolgern hat.',
          'Für das End-to-End-Setup siehe [Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'Die AI-Task-Aktion: LLM-Ausgabe in jeder Automation',
        content:
          '**Mit der Home-Assistant-Aktion `ai_task.generate_data` kann eine Automation, ein Skript oder ein Template-Sensor ein KI-Modell um Text oder strukturierte Daten bitten und die Antwort im nächsten Schritt verwenden.** Das Ergebnis landet in einer Antwortvariablen, die Sie weiterverwenden können. AI Task wurde mit Home Assistant 2025.7 eingeführt.',
        items: [
          '**Aus einem Auslöser aufrufen:** Setzen Sie `task_name` und `instructions`, speichern Sie die Antwort mit `response_variable` und übergeben Sie `generated_text.data` an eine Benachrichtigung oder eine andere Aktion.',
          '**Strukturierte Felder anfordern:** Ein `structure`-Block definiert benannte Felder (Text- oder Zahlen-Selektoren), sodass spätere Schritte Werte wie `comfort_report.data.weather_description` lesen, statt Fließtext zu zerlegen.',
          '**Kontext anhängen:** Über `attachments` lässt sich ein Kamerabild übergeben (`media_content_id`, `media_content_type`); das offizielle Beispiel zählt Hühner im Stall und stellt die Zahl als Sensor bereit.',
          '**Ein AI Task ist kein Konversationsagent:** Er nutzt keine KI-Werkzeuge und kann deshalb keine Geräte steuern. Ihre Automatisierung liest das Ergebnis und führt die Aktion aus.',
          '**Mit Ollama einrichten:** Wählen Sie in der Ollama-Integration „Add AI task“ und legen Sie die bevorzugte AI-Task-Entität unter Einstellungen > System > KI fest. Bildanhänge brauchen ein Modell mit Bildverarbeitung.',
          '**Fragen mit `ai_task.evaluate` stellen:** Das offizielle Türklingel-Beispiel prüft ein Kamerabild auf einen Paketboten und handelt erst ab einer geschätzten Wahrscheinlichkeit von 0,9. Der Wert ist eine Schätzung, keine Garantie. Prüfen Sie die örtlichen Datenschutzregeln, bevor eine Kamera öffentlichen Raum oder Nachbarn erfasst.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'Die Architektur',
        content:
          '**Die Automatisierung löst in Home Assistant aus, übergibt den Kontext über den Konversations-Agenten an das lokale LLM, und das Modell gibt Geräteaktionen zurück.** Alles läuft lokal.',
        items: [
          'Die Home-Assistant-Automatisierung liefert den Auslöser und die aktuellen Entitätszustände.',
          'Das lokale Modell (über die [Ollama-Anbindung](/de/smart-home/home-assistant-ollama-integration)) schlussfolgert und gibt Aktionen zurück.',
          'Nur Entitäten, die Sie Assist freigeben, sind ausführbar, was begrenzt, was das Modell tun kann.',
          'Satz-Auslöser und lokal verarbeitete Befehle können antworten, bevor das Modell dran ist; richtet sich `conversation.process` an einen LLM-Agenten wie Ollama, ruft die Aktion diesen direkt auf und überspringt Satz-Auslöser.',
          'Sie nutzen llama.cpp, vLLM oder LM Studio statt Ollama? Home Assistant 2026.8 hat eine llama.cpp-Integration für OpenAI-kompatible Server eingeführt.',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: 'Zuverlässigkeit und Leitplanken',
        content:
          '**Halten Sie sicherheitskritische Automatisierungen deterministisch, grenzen Sie den Umfang des Modells ein und wählen Sie das kleinste Modell, das Ihre Befehle zuverlässig ausführt, um die Latenz niedrig zu halten.** LLM-Automatisierungen sollten kritische Funktionen verbessern, nicht besitzen.',
        items: [
          '**Leiten Sie Sicherheit nie über das Modell:** Rauchmelder, Türschlösser und Sicherheit bleiben einfache Regeln.',
          '**Umfang eingrenzen:** Geben Sie nur die Entitäten frei, die das Modell braucht, und fügen Sie einen System-Prompt hinzu, der Aktionen begrenzt.',
          '**Modell nach Latenz wählen:** siehe [beste lokale LLM-Modelle für die Smart-Home-Steuerung](/de/smart-home/best-local-llm-models-smart-home).',
          '**Protokollieren und prüfen:** Prüfen Sie die Konversationsprotokolle, um zu bestätigen, dass das Modell wie beabsichtigt handelt, bevor Sie ihm unbeaufsichtigt vertrauen.',
          '**Kontextfenster im Blick behalten:** Die Ollama-Integration ist auf 8192 Token voreingestellt, und bei Gerätesteuerung zählen die freigegebenen Entitäten mit.',
          '**Den Ausfall des Modells einplanen:** Grundregeln für Licht, Heizung und Alarm sollten auch funktionieren, wenn der Modellrechner aus ist.',
          '**Für Agenten-Muster und Workflows siehe** [autonome lokale Agenten, die wirklich funktionieren](/de/power-local-llm/autonomous-local-agents-actually-work) (clusterübergreifend).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[AI-Task-Integration (englisch)](https://www.home-assistant.io/integrations/ai_task/)',
          '[Ollama-Integration (englisch)](https://www.home-assistant.io/integrations/ollama/)',
          '[llama.cpp-Integration (englisch)](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home (englisch)](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Sind lokale LLM-Automatisierungen zuverlässig genug, um ihnen zu vertrauen?', a: 'Für Komfort- und Bequemlichkeits-Automatisierungen ja – wenn Sie den Umfang eingrenzen und das Verhalten zuerst prüfen. Halten Sie sicherheitskritische Automatisierungen (Schlösser, Alarme, Rauchmelder) als deterministische Regeln, statt sie über das Modell zu leiten.' },
          { q: 'Ersetzt ein LLM alle meine Automatisierungen?', a: 'Nein. Nutzen Sie deterministische Regeln für einfache, zeitkritische oder sicherheitskritische Auslöser und reservieren Sie das LLM für Automatisierungen, die Kontext, Nuance oder natürlichsprachliche Ziele brauchen. Beide arbeiten zusammen.' },
          { q: 'Welches Modell ist am besten für KI-Automatisierungen?', a: 'Ein Modell mit Werkzeug-Unterstützung (Tools), denn Home Assistant verlangt das für die Gerätesteuerung. Die Ollama-Integration nutzt standardmäßig qwen3:4b-instruct; kleinere Modelle machen mehr Fehler, testen Sie also mit Ihren eigenen Befehlen und wechseln Sie bei Bedarf.' },
          { q: 'Wie viel Latenz fügen LLM-Automatisierungen hinzu?', a: 'Das hängt von Modellgröße, Hardware und Zahl der freigegebenen Entitäten ab. Läuft das Modell vollständig auf der GPU, antwortet es schneller als mit ausgelagerten Teilen im Arbeitsspeicher. Messen Sie selbst und halten Sie zeitkritische Auslöser vom Modell fern.' },
          { q: 'Welche KI-Automatisierungen lohnen sich im Smart Home mit lokalem LLM?', a: 'Die, bei denen Formulierung oder Kontext zählen: Zusammenfassungen, Erinnerungen aus mehreren Signalen oder die Bewertung eines Kamerabilds. Was sich mit Schwellenwert oder Zeitplan ausdrücken lässt, etwa Bewegungslicht, bleibt eine normale Regel.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Ihr Smart Home mit einem lokalen LLM betreiben](/de/smart-home/local-llm-smart-home-complete-guide) – die Architektur, die diese Automatisierungen nutzen',
          '[Ollama mit Home Assistant verbinden](/de/smart-home/home-assistant-ollama-integration) – den Konversations-Agenten verdrahten',
          '[Beste lokale LLM-Modelle für die Smart-Home-Steuerung](/de/smart-home/best-local-llm-models-smart-home) – ein Modell mit geringer Latenz wählen',
          '[Autonome lokale Agenten, die wirklich funktionieren](/de/power-local-llm/autonomous-local-agents-actually-work) – clusterübergreifend: Agenten-Muster',
          '[System Prompt vs. User Prompt: der Unterschied](/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) – gestalten Sie den System Prompt, der festlegt, welche Geräte Ihr LLM steuern darf',
          '[Constrained Prompting](/de/prompt-engineering/constrained-prompting) – die Technik hinter Zuverlässigkeits-Leitplanken: begrenzen Sie, was das LLM tun darf',
          '[LLM-Halluzinationen in der Hausautomation reduzieren (2026)](/de/smart-home/reducing-llm-hallucinations-home-automation) – verhindern, dass das Modell Gerätezustände erfindet',
        ],
      },
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-es.webp',
    title: 'Automatizaciones del Hogar Más Inteligentes con un LLM Local (2026)',
    seoTitle: 'Automatización con IA 2026: LLM Local más allá de IFTTT',
    intro:
      'Un LLM local permite automatizaciones del hogar conscientes del contexto descritas en lenguaje natural, yendo más allá de las rígidas reglas si-esto-entonces-aquello. Esta guía explica los límites de la automatización basada en reglas, qué añade un LLM, automatizaciones de ejemplo reales con sus prompts, la arquitectura y las salvaguardas que la mantienen fiable, con el modelo ejecutándose en local, sin necesidad de nube.',
    metaDescription:
      'Automatizaciones del hogar con IA 2026: LLM local más allá de si-esto-entonces. Reglas en lenguaje natural, ejemplos, prompts y salvaguardas.',
    twitterDescription:
      'Un LLM local hace que las automatizaciones del hogar sean conscientes del contexto: "si parece que va a llover y voy a salir, recuérdamelo". Ejemplos, prompts y salvaguardas.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Usuarios de Home Assistant que diseñan automatizaciones conscientes del contexto',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'automatización hogar ia llm local',
      'home assistant llm automatización',
      'automatización hogar consciente del contexto',
      'automatización hogar lenguaje natural',
      'automatizaciones llm local',
    ],
    leadAnswerBlock:
      '**Un LLM local te deja escribir automatizaciones como objetivos en lenguaje natural y razonar sobre el contexto —hora, presencia y estados de sensores— en lugar de cablear disparadores rígidos.** Se ejecuta mediante Ollama y Home Assistant en tu propio hardware, así que el modelo no necesita nube.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo mejora un LLM local la automatización del hogar?',
        answer:
          'Un LLM local añade una capa que entiende la intención y el contexto, así que una automatización puede sopesar la hora del día, quién está en casa y los estados de los sensores frente a un objetivo en lenguaje natural, en vez de disparar una acción fija por disparador. Se ejecuta en local vía Ollama y Home Assistant, manteniendo las reglas de seguridad deterministas como automatizaciones simples.',
        bullets: [
          'Objetivos en lenguaje natural en vez de reglas rígidas disparador → acción',
          'Razona sobre el contexto: hora, presencia, sensores',
          'Se ejecuta en local vía Ollama + Home Assistant — sin nube',
          'Mantén las reglas críticas de seguridad deterministas, no guiadas por el LLM',
          'Usa un modelo con tools y pruébalo',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: 'Límites de la automatización basada en reglas', anchor: 'rule-limits' },
      { label: 'Qué añade un LLM', anchor: 'llm-adds' },
      { label: 'Automatizaciones de ejemplo', anchor: 'examples' },
      { label: 'Acción AI Task', anchor: 'ai-task' },
      { label: 'La arquitectura', anchor: 'architecture' },
      { label: 'Fiabilidad y salvaguardas', anchor: 'guardrails' },
      { label: 'Fuentes', anchor: 'sources' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Un LLM local convierte las rígidas reglas disparador-acción en automatizaciones conscientes del contexto descritas en lenguaje natural, ejecutándose en local vía Ollama y Home Assistant.' },
      { type: 'plain-terms', content: 'Las automatizaciones normales son exactas: si se detecta movimiento, enciende la luz. No pueden sopesar "¿ya hay luz?" o "¿hay alguien en casa?" a menos que programes cada caso. Un LLM local puede leer el contexto y un objetivo en lenguaje natural y decidir, y se ejecuta en tu propio hardware, así que se mantiene privado.' },
    ],
    schemaExtras: { inLanguage: 'es' },
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen',
        isTldr: true,
        items: [
          'La automatización basada en reglas es determinista pero ciega al contexto que no se programó',
          'Un LLM local razona sobre la intención y el contexto: hora, presencia, tiempo, estados de sensores',
          'Describe las automatizaciones como objetivos en lenguaje natural; el modelo los mapea a acciones de dispositivo',
          'Ejecútalo en local vía Ollama + Home Assistant — el modelo no necesita la nube (las integraciones en línea, como la del tiempo, siguen enviando solicitudes)',
          'Mantén las automatizaciones críticas de seguridad (cerraduras, alarmas) como reglas deterministas',
          'Usa un modelo con llamada a funciones que ejecute tus órdenes con fiabilidad, tan pequeño como eso permita, y limita el alcance',
          'Una tarea de IA devuelve datos a tu automatización; no puede controlar dispositivos por sí sola',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: 'Los límites de la automatización basada en reglas',
        content:
          '**La automatización basada en reglas dispara una acción fija para un disparador fijo y no puede sopesar contexto que no se programó explícitamente.** Es fiable y rápida, pero cada matiz necesita otra condición escrita a mano.',
        items: [
          '**Explosión combinatoria:** "enciende la luz, salvo que haya luz, salvo que alguien duerma, salvo que esté fuera" se vuelve muchas condiciones anidadas.',
          '**Sin intención:** las reglas no pueden interpretar "ponlo acogedor", solo estados exactos de entidades.',
          '**Casos límite frágiles:** las situaciones no programadas se cuelan sin un valor por defecto sensato.',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'Qué añade un LLM: contexto, intención, lenguaje',
        content:
          '**Un LLM añade tres cosas que faltan a las reglas: entiende el lenguaje natural, infiere la intención y razona sobre varias señales de contexto a la vez.** Úsalo donde importe el matiz; mantén reglas donde importe el determinismo. Si un simple umbral basta, quédate con la regla normal.',
        columns: ['Aspecto', 'Basado en reglas', 'Guiado por LLM local'],
        rows: [
          { 'Aspecto': 'Manejo de disparadores', 'Basado en reglas': 'Acción fija por disparador', 'Guiado por LLM local': 'Sopesa el contexto antes de actuar' },
          { 'Aspecto': 'Formulación', 'Basado en reglas': 'Solo condiciones exactas', 'Guiado por LLM local': 'Objetivos en lenguaje natural' },
          { 'Aspecto': 'Contexto', 'Basado en reglas': 'Solo estados programados', 'Guiado por LLM local': 'Hora, presencia, sensores juntos' },
          { 'Aspecto': 'Casos límite', 'Basado en reglas': 'Se cuelan', 'Guiado por LLM local': 'Valor por defecto razonable desde el contexto' },
        ],
      },
      examples: {
        id: 'examples',
        title: 'Automatizaciones de ejemplo (con los prompts)',
        content:
          '**Estos ejemplos muestran dónde una automatización con LLM supera a una regla: cada uno es un objetivo en lenguaje natural que se resuelve con el contexto actual.** Si el resultado es un mensaje o una decisión de sí o no, usa una tarea de IA (AI Task) y deja que la automatización envíe o actúe; si el modelo debe manejar dispositivos, llama a un agente de conversación con control de dispositivos, por ejemplo con la acción `conversation.process`.',
        numberedItems: [
          { title: 'Recordatorio al salir', whyItMatters: 'Prompt: "Si parece que va a llover en la próxima hora y voy a salir, recuérdame llevar un paraguas". El modelo comprueba la entidad del tiempo y la presencia antes de notificar; una regla necesitaría umbrales explícitos.' },
          { title: 'Escena nocturna adaptativa', whyItMatters: 'Prompt: "Cuando la última persona llegue a casa tras el atardecer, pon una escena cálida y tenue salvo que alguien ya duerma". El modelo sopesa presencia, hora y estado de sueño a la vez.' },
          { title: 'Aviso de energía', whyItMatters: 'Prompt: "Si la calefacción está encendida y una ventana lleva más de cinco minutos abierta, baja la calefacción y dime qué habitación". El modelo combina dos estados de sensor y explica su acción.' },
        ],
        items: [
          'Cada ejemplo necesita las entidades correspondientes: una entidad de clima, presencia, un sensor de sueño o de cama y contactos de ventana. Empieza con una notificación y permite acciones sobre dispositivos cuando los resultados sean correctos.',
          'Da al modelo los estados de entidad relevantes en el prompt para que tenga el contexto sobre el que razonar.',
          'Para la configuración de extremo a extremo, consulta [ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'La acción AI Task: salida de un LLM en cualquier automatización',
        content:
          '**La acción `ai_task.generate_data` de Home Assistant permite que una automatización, un script o un sensor de plantilla pida a un modelo de IA texto o datos estructurados y use la respuesta en el paso siguiente.** El resultado se guarda en una variable de respuesta que puedes reutilizar. AI Task se introdujo en Home Assistant 2025.7.',
        items: [
          '**Llámala desde un disparador:** define `task_name` e `instructions`, guarda la respuesta con `response_variable` y pasa `generated_text.data` a una notificación u otra acción.',
          '**Pide campos estructurados:** un bloque `structure` define campos con nombre (selectores de texto o número), de modo que los pasos posteriores leen valores como `comfort_report.data.weather_description` en lugar de analizar prosa.',
          '**Adjunta contexto:** `attachments` puede pasar una imagen de cámara (`media_content_id`, `media_content_type`); el ejemplo oficial cuenta aves en la imagen de un gallinero y expone el número como sensor.',
          '**Una tarea de IA no es un agente de conversación:** no usa herramientas de IA, así que no puede controlar dispositivos. Tu automatización lee el resultado y ejecuta la acción.',
          '**Configúrala con Ollama:** elige «Add AI task» en la integración de Ollama y marca la entidad preferida en Ajustes > Sistema > IA. Los adjuntos de imagen necesitan un modelo con visión.',
          '**Pregunta con `ai_task.evaluate`:** el ejemplo oficial del timbre revisa una foto de la cámara en busca de un repartidor y solo actúa con una probabilidad estimada de al menos 0,9. Es una estimación, no una garantía. Revisa la normativa local de privacidad antes de que una cámara capte la vía pública o a los vecinos.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'La arquitectura',
        content:
          '**La automatización se dispara en Home Assistant, pasa el contexto al LLM local vía el agente de conversación, y el modelo devuelve acciones de dispositivo.** Todo se ejecuta en local.',
        items: [
          'La automatización de Home Assistant proporciona el disparador y los estados actuales de las entidades.',
          'El modelo local (vía la [integración de Ollama](/es/smart-home/home-assistant-ollama-integration)) razona y devuelve acciones.',
          'Solo las entidades que expones a Assist son accionables, lo que limita lo que el modelo puede hacer.',
          'Los disparadores por frase y los comandos locales pueden responder antes que el modelo; cuando apunta a un agente LLM como Ollama, `conversation.process` llama a ese agente directamente y omite esos disparadores.',
          '¿Usas llama.cpp, vLLM o LM Studio en lugar de Ollama? Home Assistant 2026.8 añadió una integración llama.cpp para servidores compatibles con OpenAI.',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: 'Fiabilidad y salvaguardas',
        content:
          '**Mantén las automatizaciones críticas de seguridad deterministas, limita el alcance del modelo y elige el modelo más pequeño que ejecute tus órdenes con fiabilidad para mantener baja la latencia.** Las automatizaciones con LLM deben mejorar, no poseer, las funciones críticas.',
        items: [
          '**Nunca enrutes la seguridad al modelo:** alarmas de humo, cerraduras y seguridad se quedan como reglas simples.',
          '**Limita el alcance:** expón solo las entidades que el modelo necesita y añade un prompt de sistema que limite las acciones.',
          '**Elige el modelo por latencia:** consulta [mejores modelos LLM locales para el control del smart home](/es/smart-home/best-local-llm-models-smart-home).',
          '**Registra y revisa:** comprueba los registros de conversación para confirmar que el modelo actúa según lo previsto antes de confiar en él sin supervisión.',
          '**Vigila la ventana de contexto:** la integración de Ollama viene con 8192 tokens y, con control de dispositivos, las entidades expuestas cuentan.',
          '**Prevé que el modelo no esté disponible:** las reglas básicas de luz, calefacción y alarma deben seguir funcionando con el equipo del modelo apagado.',
          '**Para patrones de agentes y flujos de trabajo, consulta** [agentes locales autónomos que de verdad funcionan](/es/power-local-llm/autonomous-local-agents-actually-work) (entre clústeres).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Integración AI Task (en inglés)](https://www.home-assistant.io/integrations/ai_task/)',
          '[Integración Ollama (en inglés)](https://www.home-assistant.io/integrations/ollama/)',
          '[Integración llama.cpp (en inglés)](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home (en inglés)](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Son las automatizaciones con LLM local lo bastante fiables para confiar en ellas?', a: 'Para automatizaciones de confort y comodidad, sí, cuando limitas el alcance y revisas el comportamiento primero. Mantén las automatizaciones críticas de seguridad (cerraduras, alarmas, detectores de humo) como reglas deterministas en vez de enrutarlas por el modelo.' },
          { q: '¿Reemplaza un LLM todas mis automatizaciones?', a: 'No. Usa reglas deterministas para disparadores simples, sensibles al tiempo o críticos de seguridad, y reserva el LLM para automatizaciones que necesiten contexto, matiz u objetivos en lenguaje natural. Los dos trabajan juntos.' },
          { q: '¿Qué modelo es mejor para automatizaciones con IA?', a: 'Un modelo que admita herramientas (tools), requisito de Home Assistant para controlar dispositivos. La integración de Ollama usa por defecto qwen3:4b-instruct; los modelos pequeños cometen más errores, así que pruébalo con tus propios comandos y sube de tamaño si hace falta.' },
          { q: '¿Cuánta latencia añaden las automatizaciones con LLM?', a: 'Depende del tamaño del modelo, del hardware y de cuántas entidades expongas. Un modelo que cabe entero en la GPU responde antes que uno que usa también la memoria del sistema. Mídelo en tu equipo y deja fuera del modelo los disparadores instantáneos.' },
          { q: '¿Qué automatizaciones merece la pena confiar a un LLM local?', a: 'Aquellas en las que importan la redacción o el contexto: resúmenes, recordatorios que combinan varias señales o la valoración de una imagen de cámara. Lo que se expresa con un umbral o un horario, como la luz por movimiento, sigue siendo una regla normal.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Ejecutar tu smart home con un LLM local](/es/smart-home/local-llm-smart-home-complete-guide) — la arquitectura que usan estas automatizaciones',
          '[Conectar Ollama a Home Assistant](/es/smart-home/home-assistant-ollama-integration) — cablear el agente de conversación',
          '[Mejores modelos LLM locales para el control del smart home](/es/smart-home/best-local-llm-models-smart-home) — elige un modelo de baja latencia',
          '[Agentes locales autónomos que de verdad funcionan](/es/power-local-llm/autonomous-local-agents-actually-work) — entre clústeres: patrones de agentes',
          '[System Prompt vs User Prompt: la diferencia](/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — diseña el system prompt que define qué dispositivos puede controlar tu LLM',
          '[Constrained Prompting](/es/prompt-engineering/constrained-prompting) — la técnica detrás de las salvaguardas de fiabilidad: limita lo que el LLM puede hacer',
          '[Reducir las alucinaciones de LLM en la domótica (2026)](/es/smart-home/reducing-llm-hallucinations-home-automation) — evita que el modelo invente estados de dispositivos',
        ],
      },
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-ko.webp',
    title: '로컬 LLM으로 더 스마트한 홈 자동화 (2026)',
    seoTitle: 'AI 홈 자동화 2026: 로컬 LLM으로 IFTTT를 넘어서십시오',
    intro:
      '로컬 LLM은 IFTTT식 경직된 규칙을 넘어 자연어로 기술된 상황 인식형 홈 자동화를 가능하게 합니다. 이 가이드는 규칙 기반 자동화의 한계, LLM이 추가하는 기능, 프롬프트를 포함한 실제 자동화 예시, 아키텍처, 신뢰성을 유지하는 안전장치를 설명합니다. 모델은 클라우드 없이 로컬에서 실행됩니다.',
    metaDescription:
      '로컬 LLM으로 상황 인식형 홈 자동화를 구축하십시오. IFTTT를 넘어서는 자연어 규칙, 예시, 프롬프트, 아키텍처 및 안전장치.',
    twitterDescription:
      '로컬 LLM은 홈 자동화를 상황 인식형으로 만듭니다. "비가 올 것 같고 외출할 예정이라면 알려 주십시오." 예시, 프롬프트 및 안전장치.',
    readTime: '9분 분량',
    educationalLevel: 'Intermediate',
    audience: '상황 인식형 자동화를 설계하는 Home Assistant 사용자',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'AI 홈 자동화 로컬 LLM',
      'home assistant LLM 자동화',
      '상황 인식형 홈 자동화',
      '자연어 홈 자동화',
      '로컬 LLM 자동화',
    ],
    leadAnswerBlock:
      '**로컬 LLM을 사용하면 자동화를 자연어 목표로 작성하고 시간, 재실 여부, 센서 상태 등의 컨텍스트를 추론할 수 있습니다. 경직된 트리거를 배선할 필요가 없습니다.** Ollama와 Home Assistant를 통해 자신의 하드웨어에서 실행되므로 모델에는 클라우드가 필요하지 않습니다.',
    quickAnswerTop: {
      ko: {
        question: '로컬 LLM은 홈 자동화를 어떻게 개선합니까?',
        answer:
          '로컬 LLM은 의도와 컨텍스트를 이해하는 계층을 추가합니다. 이를 통해 자동화가 트리거마다 고정된 동작을 실행하는 대신 시간, 재실 인원, 센서 상태를 자연어 목표와 비교하여 판단할 수 있습니다. Ollama와 Home Assistant를 통해 로컬에서 실행되며 결정론적 안전 규칙은 일반 자동화로 유지됩니다.',
        bullets: [
          '경직된 트리거 → 동작 규칙 대신 자연어 목표 사용',
          '컨텍스트 추론: 시간, 재실 여부, 센서',
          'Ollama + Home Assistant를 통해 로컬 실행 — 클라우드 불필요',
          '안전 필수 규칙은 결정론적으로 유지하고 LLM에 위임하지 마십시오',
          '도구 지원 모델을 쓰고 직접 시험하기',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: '규칙 기반 자동화의 한계', anchor: 'rule-limits' },
      { label: 'LLM이 추가하는 기능', anchor: 'llm-adds' },
      { label: '자동화 예시', anchor: 'examples' },
      { label: 'AI Task 액션', anchor: 'ai-task' },
      { label: '아키텍처', anchor: 'architecture' },
      { label: '신뢰성 및 안전장치', anchor: 'guardrails' },
      { label: '출처', anchor: 'sources' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '로컬 LLM은 경직된 트리거-동작 규칙을 자연어로 기술된 상황 인식형 자동화로 전환합니다. Ollama와 Home Assistant를 통해 로컬에서 실행됩니다.' },
      { type: 'plain-terms', content: '일반 자동화는 정밀합니다. 모션 감지 시 조명을 켭니다. 모든 경우를 스크립트로 작성하지 않으면 "이미 밝은가?" 또는 "집에 누군가 있는가?"를 판단할 수 없습니다. 로컬 LLM은 컨텍스트와 자연어 목표를 읽고 결정을 내립니다. 자신의 하드웨어에서 실행되므로 개인 정보가 보호됩니다.' },
    ],
    schemaExtras: { inLanguage: 'ko' },
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        items: [
          '규칙 기반 자동화는 결정론적이지만 스크립트에 없는 컨텍스트에는 대응하지 못합니다',
          '로컬 LLM은 의도와 컨텍스트를 추론합니다: 시간, 재실 여부, 날씨, 센서 상태',
          '자동화를 자연어 목표로 기술하면 모델이 장치 동작으로 매핑합니다',
          'Ollama + Home Assistant를 통해 로컬에서 실행합니다 — 모델에는 클라우드가 필요 없습니다(날씨 같은 온라인 통합은 여전히 요청을 보냅니다)',
          '안전 필수 자동화(잠금, 경보)는 결정론적 규칙으로 유지하십시오',
          '명령을 안정적으로 처리하는 함수 호출 모델을 그 조건에서 가능한 한 작은 크기로 사용하고, 범위를 제한하십시오',
          'AI Task는 자동화에 데이터를 돌려줄 뿐 스스로 기기를 제어할 수 없습니다',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: '규칙 기반 자동화의 한계',
        content:
          '**규칙 기반 자동화는 고정 트리거에 고정 동작을 실행하며 명시적으로 스크립트에 없는 컨텍스트는 판단하지 못합니다.** 신뢰성과 속도는 뛰어나지만 모든 뉘앙스에는 수동으로 작성한 조건이 필요합니다.',
        items: [
          '**조합 폭발:** "밝지 않으면 조명을 켜되, 누군가 자고 있거나 외출 중이면 제외"는 중첩 조건이 무수히 많아집니다.',
          '**의도 없음:** 규칙은 "아늑하게 만들어 주십시오"를 해석할 수 없습니다. 정확한 엔티티 상태만 처리합니다.',
          '**취약한 엣지 케이스:** 스크립트에 없는 상황은 합리적인 기본값 없이 처리되지 않습니다.',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'LLM이 추가하는 기능: 컨텍스트, 의도, 언어',
        content:
          '**LLM은 규칙에 없는 세 가지를 추가합니다. 자연어를 이해하고, 의도를 추론하며, 여러 컨텍스트 신호를 동시에 처리합니다.** 뉘앙스가 중요한 곳에는 LLM을, 결정론이 중요한 곳에는 규칙을 사용하십시오. 단순한 임계값으로 표현할 수 있다면 일반 규칙을 그대로 사용합니다.',
        columns: ['측면', '규칙 기반', '로컬 LLM 구동'],
        rows: [
          { '측면': '트리거 처리', '규칙 기반': '트리거마다 고정 동작', '로컬 LLM 구동': '행동 전 컨텍스트 판단' },
          { '측면': '표현 방식', '규칙 기반': '정확한 조건만', '로컬 LLM 구동': '자연어 목표' },
          { '측면': '컨텍스트', '규칙 기반': '스크립트된 상태만', '로컬 LLM 구동': '시간, 재실 여부, 센서 통합' },
          { '측면': '엣지 케이스', '규칙 기반': '처리되지 않음', '로컬 LLM 구동': '컨텍스트 기반 합리적 기본값' },
        ],
      },
      examples: {
        id: 'examples',
        title: '자동화 예시 (프롬프트 포함)',
        content:
          '**아래 예시는 LLM 기반 자동화가 규칙보다 나은 지점을 보여 줍니다. 모두 자연어로 적은 목표를 현재 상황에 맞춰 판단하는 의도 기반 자동화입니다.** 결과가 메시지나 예/아니요 판단이라면 AI Task를 쓰고 전송이나 실행은 자동화가 맡습니다. 모델이 직접 기기를 조작해야 한다면 `conversation.process` 동작 등으로 기기 제어 권한이 있는 대화 에이전트를 호출합니다.',
        numberedItems: [
          { title: '외출 알림', whyItMatters: '프롬프트: "한 시간 이내에 비가 올 것 같고 외출할 예정이라면 우산을 챙기라고 알려 주십시오." 모델은 날씨 엔티티와 재실 여부를 확인한 후 알림을 전송합니다. 규칙은 명시적인 임계값이 필요합니다.' },
          { title: '적응형 저녁 장면', whyItMatters: '프롬프트: "일몰 후 마지막 사람이 귀가하면, 누군가 이미 자고 있지 않다면 따뜻하고 낮은 조도의 장면을 설정하십시오." 모델은 재실 여부, 시간, 수면 상태를 함께 판단합니다.' },
          { title: '에너지 알림', whyItMatters: '프롬프트: "난방이 켜져 있고 창문이 5분 이상 열려 있다면 난방을 낮추고 어느 방인지 알려 주십시오." 모델은 두 센서 상태를 결합하고 동작을 설명합니다.' },
        ],
        items: [
          '각 예시에는 해당 엔티티가 필요합니다. 날씨 엔티티, 재실 정보, 수면 또는 침대 센서, 창문 접점 센서 등입니다. 먼저 알림부터 적용하고 결과가 정확해지면 기기 동작을 허용합니다.',
          '모델이 추론할 컨텍스트를 가질 수 있도록 관련 엔티티 상태를 프롬프트에 포함하십시오.',
          '엔드-투-엔드 설정은 [로컬 LLM으로 스마트 홈 운영하기](/ko/smart-home/local-llm-smart-home-complete-guide)를 참조하십시오.',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'AI Task 액션: 모든 자동화에서 LLM 출력 활용하기',
        content:
          '**Home Assistant의 `ai_task.generate_data` 액션을 사용하면 자동화, 스크립트, 템플릿 센서가 AI 모델에 텍스트나 구조화된 데이터를 요청하고 그 응답을 다음 단계에서 사용할 수 있습니다.** 결과는 응답 변수에 저장되어 재사용할 수 있습니다. AI Task는 Home Assistant 2025.7에서 도입되었습니다.',
        items: [
          '**트리거에서 호출하기:** `task_name`과 `instructions`를 지정하고 `response_variable`로 응답을 저장한 뒤, `generated_text.data`를 알림이나 다른 동작에 전달합니다.',
          '**구조화된 필드 요청하기:** `structure` 블록으로 이름 있는 필드(텍스트 또는 숫자 선택기)를 정의하면, 이후 단계에서 문장을 해석하지 않고 `comfort_report.data.weather_description` 같은 값을 읽습니다.',
          '**맥락 첨부하기:** `attachments`로 카메라 이미지(`media_content_id`, `media_content_type`)를 전달할 수 있습니다. 공식 예시는 닭장 이미지에서 닭의 수를 세어 센서로 제공합니다.',
          '**AI Task는 대화 에이전트가 아닙니다:** AI 도구를 사용하지 않으므로 기기를 제어할 수 없습니다. 자동화가 결과를 읽고 동작을 실행합니다.',
          '**Ollama에서 설정하기:** Ollama 통합에서 ‘Add AI task’를 선택한 다음, 설정 > 시스템 > AI에서 기본 AI Task 엔티티를 지정합니다. 이미지 첨부에는 이미지를 인식하는 모델이 필요합니다.',
          '**`ai_task.evaluate`로 질문하기:** 공식 초인종 예시는 카메라 이미지에 택배 기사가 있는지 확인하고, 추정 확률이 0.9 이상일 때만 동작합니다. 이 값은 추정치이며 보장이 아닙니다. 카메라가 공공장소나 이웃을 비추기 전에 지역의 개인정보 보호 규정을 확인하십시오.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: '아키텍처',
        content:
          '**자동화가 Home Assistant에서 트리거되면 대화 에이전트를 통해 컨텍스트가 로컬 LLM으로 전달되고, 모델이 장치 동작을 반환합니다.** 모든 것이 로컬에서 실행됩니다.',
        items: [
          'Home Assistant 자동화가 트리거와 현재 엔티티 상태를 제공합니다.',
          '로컬 모델([Ollama 통합](/ko/smart-home/home-assistant-ollama-integration) 경유)이 추론하고 동작을 반환합니다.',
          'Assist에 노출한 엔티티만 작동 가능하여 모델이 할 수 있는 작업이 제한됩니다.',
          '문장 트리거와 로컬에서 처리되는 명령은 모델보다 먼저 응답할 수 있습니다. `conversation.process`를 Ollama 같은 LLM 에이전트에 지정하면 해당 에이전트를 직접 호출하므로 문장 트리거를 건너뜁니다.',
          'Ollama 대신 llama.cpp, vLLM, LM Studio를 사용합니까? Home Assistant 2026.8에 OpenAI 호환 서버용 llama.cpp 통합이 추가되었습니다.',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: '신뢰성 및 안전장치',
        content:
          '**안전 필수 자동화는 결정론적으로 유지하고, 모델의 범위를 제한하며, 지연 시간을 낮게 유지하기 위해 명령을 안정적으로 처리하는 가장 작은 모델을 선택하십시오.** LLM 자동화는 중요한 기능을 소유하는 것이 아니라 보완해야 합니다.',
        items: [
          '**모델에 안전을 절대 위임하지 마십시오:** 화재 경보기, 도어락, 보안은 일반 규칙으로 유지합니다.',
          '**범위 제한:** 모델에 필요한 엔티티만 노출하고 동작을 제한하는 시스템 프롬프트를 추가하십시오.',
          '**지연 시간에 맞는 모델 선택:** [스마트 홈 제어를 위한 최고의 로컬 LLM 모델](/ko/smart-home/best-local-llm-models-smart-home)을 참조하십시오.',
          '**기록 및 검토:** 무인으로 신뢰하기 전에 대화 로그를 확인하여 모델이 의도대로 동작하는지 확인하십시오.',
          '**컨텍스트 창 확인하기:** Ollama 통합의 기본값은 8192토큰이며, 기기 제어를 켜면 노출한 엔티티도 여기에 포함됩니다.',
          '**모델이 꺼진 상황 대비하기:** 조명·난방·경보의 기본 규칙은 모델 컴퓨터가 꺼져 있어도 동작해야 합니다.',
          '**에이전트 패턴 및 워크플로우는** [실제로 작동하는 자율 로컬 에이전트](/ko/power-local-llm/autonomous-local-agents-actually-work)(크로스 클러스터)를 참조하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[AI Task 통합 (영문)](https://www.home-assistant.io/integrations/ai_task/)',
          '[Ollama 통합 (영문)](https://www.home-assistant.io/integrations/ollama/)',
          '[llama.cpp 통합 (영문)](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home (영문)](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '로컬 LLM 자동화는 신뢰할 만큼 충분히 안정적입니까?', a: '편의 자동화의 경우 범위를 제한하고 동작을 먼저 검토한다면 그렇습니다. 안전 필수 자동화(잠금, 경보, 화재 감지기)는 모델을 통해 위임하지 않고 결정론적 규칙으로 유지하십시오.' },
          { q: 'LLM이 모든 자동화를 대체합니까?', a: '아닙니다. 단순하거나 시간에 민감하거나 안전에 중요한 트리거에는 결정론적 규칙을 사용하고, 컨텍스트·뉘앙스·자연어 목표가 필요한 자동화에는 LLM을 사용하십시오. 두 가지는 함께 작동합니다.' },
          { q: 'AI 자동화에 가장 적합한 모델은 무엇입니까?', a: '도구(tools)를 지원하는 모델입니다. Home Assistant에서 기기를 제어하려면 필요합니다. Ollama 통합의 기본 모델은 qwen3:4b-instruct입니다. 작은 모델일수록 실수가 많으므로 직접 쓰는 명령으로 시험하고 필요하면 더 큰 모델로 바꿉니다.' },
          { q: 'LLM 자동화는 얼마나 많은 지연 시간을 추가합니까?', a: '모델 크기, 하드웨어, 노출한 엔티티 수에 따라 다릅니다. GPU에 전부 올라가는 모델은 시스템 메모리까지 쓰는 모델보다 빠릅니다. 직접 측정하고, 즉시 반응해야 하는 트리거는 모델을 거치지 않게 합니다.' },
          { q: '로컬 LLM에 맡길 만한 자동화는 무엇입니까?', a: '표현이나 상황 판단이 중요한 작업입니다. 요약, 여러 신호를 종합하는 알림, 카메라 이미지 판별 등이 해당합니다. 동작 감지 조명처럼 임계값이나 일정으로 표현할 수 있는 것은 일반 규칙으로 둡니다.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 LLM으로 스마트 홈 운영하기](/ko/smart-home/local-llm-smart-home-complete-guide) — 이 자동화에서 사용하는 아키텍처',
          '[Ollama를 Home Assistant에 연결하기](/ko/smart-home/home-assistant-ollama-integration) — 대화 에이전트 연결',
          '[스마트 홈 제어를 위한 최고의 로컬 LLM 모델](/ko/smart-home/best-local-llm-models-smart-home) — 저지연 모델 선택',
          '[실제로 작동하는 자율 로컬 에이전트](/ko/power-local-llm/autonomous-local-agents-actually-work) — 크로스 클러스터: 에이전트 패턴',
          '[시스템 프롬프트 vs 사용자 프롬프트: 차이점](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — LLM이 제어할 수 있는 기기를 정의하는 시스템 프롬프트 작성',
          '[제약 프롬프팅](/ko/prompt-engineering/constrained-prompting) — 신뢰성 가드레일의 기법: LLM이 할 수 있는 것을 제한',
          '[홈 자동화에서 LLM 환각 줄이기 (2026)](/ko/smart-home/reducing-llm-hallucinations-home-automation) — 모델이 기기 상태를 지어내지 않도록 방지',
        ],
      },
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-fr.webp',
    title: 'Des Automatisations Maison Plus Intelligentes avec un LLM Local (2026)',
    seoTitle: 'Automatisation IA 2026 : LLM Local au-delà d\'IFTTT',
    intro:
      'Un LLM local permet des automatisations maison conscientes du contexte décrites en langage naturel — au-delà des règles rigides si-ceci-alors-cela. Ce guide explique les limites de l\'automatisation par règles, ce qu\'ajoute un LLM, de vrais exemples d\'automatisations avec leurs prompts, l\'architecture et les garde-fous qui la gardent fiable, avec un modèle tournant en local, sans cloud pour celui-ci.',
    metaDescription:
      'Automatisations maison IA 2026 : LLM local, règles en langage naturel, exemples avec leurs prompts et garde-fous. Dépasse le si-ceci-alors-cela.',
    twitterDescription:
      'Un LLM local rend les automatisations maison conscientes du contexte : « s\'il semble pleuvoir et que je pars, rappelle-le-moi ». Exemples, prompts et garde-fous.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Utilisateurs de Home Assistant concevant des automatisations conscientes du contexte',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'automatisation maison ia llm local',
      'home assistant llm automatisation',
      'automatisation maison consciente du contexte',
      'automatisation maison langage naturel',
      'automatisations llm local',
    ],
    leadAnswerBlock:
      '**Un LLM local vous laisse écrire des automatisations comme des objectifs en langage naturel et raisonner sur le contexte — heure, présence et états de capteurs — au lieu de câbler des déclencheurs rigides.** Il tourne via Ollama et Home Assistant sur votre propre matériel, donc le modèle n\'a besoin d\'aucun cloud.',
    quickAnswerTop: {
      fr: {
        question: 'Comment un LLM local améliore-t-il l\'automatisation de la maison ?',
        answer:
          'Un LLM local ajoute une couche qui comprend l\'intention et le contexte, de sorte qu\'une automatisation peut peser l\'heure du jour, qui est à la maison et les états des capteurs face à un objectif en langage naturel, au lieu de déclencher une action fixe par déclencheur. Il tourne en local via Ollama et Home Assistant, en gardant les règles de sécurité déterministes comme automatisations simples.',
        bullets: [
          'Objectifs en langage naturel au lieu de règles rigides déclencheur → action',
          'Raisonne sur le contexte : heure, présence, capteurs',
          'Tourne en local via Ollama + Home Assistant — sans cloud',
          'Gardez les règles critiques de sécurité déterministes, pas pilotées par le LLM',
          'Choisir un modèle avec tools et le tester',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Limites de l\'automatisation par règles', anchor: 'rule-limits' },
      { label: 'Ce qu\'ajoute un LLM', anchor: 'llm-adds' },
      { label: 'Exemples d\'automatisations', anchor: 'examples' },
      { label: 'Action AI Task', anchor: 'ai-task' },
      { label: 'L\'architecture', anchor: 'architecture' },
      { label: 'Fiabilité et garde-fous', anchor: 'guardrails' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Un LLM local transforme les règles rigides déclencheur-action en automatisations conscientes du contexte décrites en langage naturel, tournant en local via Ollama et Home Assistant.' },
      { type: 'plain-terms', content: 'Les automatisations normales sont exactes : si mouvement détecté, allumer la lumière. Elles ne peuvent pas peser « fait-il déjà clair ? » ou « y a-t-il quelqu\'un ? » sauf si vous scriptez chaque cas. Un LLM local peut lire le contexte et un objectif en langage naturel et décider — et il tourne sur votre propre matériel, donc il reste privé.' },
    ],
    schemaExtras: { inLanguage: 'fr' },
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref',
        isTldr: true,
        items: [
          'L\'automatisation par règles est déterministe mais aveugle au contexte non scripté',
          'Un LLM local raisonne sur l\'intention et le contexte : heure, présence, météo, états de capteurs',
          'Décrivez les automatisations comme des objectifs en langage naturel ; le modèle les associe à des actions d\'appareil',
          'Faites-le tourner en local via Ollama + Home Assistant — le modèle n\'a pas besoin du cloud (les intégrations en ligne comme la météo envoient toujours des requêtes)',
          'Gardez les automatisations critiques de sécurité (serrures, alarmes) comme règles déterministes',
          'Utilisez un modèle à appel de fonctions qui exécute vos commandes de façon fiable, aussi petit que cela le permet, et limitez le périmètre',
          'Une tâche IA renvoie des données à votre automatisation ; elle ne commande pas d’appareils à elle seule',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: 'Les limites de l\'automatisation par règles',
        content:
          '**L\'automatisation par règles déclenche une action fixe pour un déclencheur fixe et ne peut peser aucun contexte qui n\'a pas été explicitement scripté.** Elle est fiable et rapide, mais chaque nuance nécessite une autre condition écrite à la main.',
        items: [
          '**Explosion combinatoire :** « allumer la lumière, sauf s\'il fait clair, sauf si quelqu\'un dort, sauf si je suis absent » devient de nombreuses conditions imbriquées.',
          '**Pas d\'intention :** les règles ne peuvent pas interpréter « rends-le cosy » — seulement des états exacts d\'entités.',
          '**Cas limites fragiles :** les situations non scriptées passent à travers sans valeur par défaut sensée.',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'Ce qu\'ajoute un LLM : contexte, intention, langage',
        content:
          '**Un LLM ajoute trois choses qui manquent aux règles : il comprend le langage naturel, infère l\'intention et raisonne sur plusieurs signaux de contexte à la fois.** Utilisez-le là où la nuance compte ; gardez les règles là où le déterminisme compte. Si un simple seuil suffit, gardez la règle classique.',
        columns: ['Aspect', 'Par règles', 'Piloté par LLM local'],
        rows: [
          { 'Aspect': 'Gestion des déclencheurs', 'Par règles': 'Action fixe par déclencheur', 'Piloté par LLM local': 'Pèse le contexte avant d\'agir' },
          { 'Aspect': 'Formulation', 'Par règles': 'Conditions exactes seulement', 'Piloté par LLM local': 'Objectifs en langage naturel' },
          { 'Aspect': 'Contexte', 'Par règles': 'États scriptés seulement', 'Piloté par LLM local': 'Heure, présence, capteurs ensemble' },
          { 'Aspect': 'Cas limites', 'Par règles': 'Passent à travers', 'Piloté par LLM local': 'Valeur par défaut raisonnable depuis le contexte' },
        ],
      },
      examples: {
        id: 'examples',
        title: 'Exemples d\'automatisations (avec les prompts)',
        content:
          '**Ces exemples montrent où une automatisation pilotée par LLM dépasse une règle : chacun est un objectif en langage courant évalué selon le contexte du moment.** Si le résultat est un message ou une décision oui/non, utilisez une tâche IA (AI Task) et laissez l’automatisation envoyer ou agir ; si le modèle doit commander lui-même des appareils, appelez un agent de conversation avec contrôle des appareils, par exemple via l’action `conversation.process`.',
        numberedItems: [
          { title: 'Rappel en partant', whyItMatters: 'Prompt : « S\'il semble pleuvoir dans l\'heure et que je sors, rappelle-moi de prendre un parapluie. » Le modèle vérifie l\'entité météo et la présence avant de notifier — une règle nécessiterait des seuils explicites.' },
          { title: 'Scène du soir adaptative', whyItMatters: 'Prompt : « Quand la dernière personne rentre après le coucher du soleil, mets une scène chaude et tamisée sauf si quelqu\'un dort déjà. » Le modèle pèse présence, heure et état de sommeil ensemble.' },
          { title: 'Coup de pouce énergie', whyItMatters: 'Prompt : « Si le chauffage est allumé et qu\'une fenêtre est ouverte depuis plus de cinq minutes, baisse le chauffage et dis-moi quelle pièce. » Le modèle combine deux états de capteur et explique son action.' },
        ],
        items: [
          'Chaque exemple exige les entités correspondantes : une entité météo, la présence, un capteur de sommeil ou de lit, des contacts de fenêtre. Commencez par une notification et n’autorisez les actions sur les appareils qu’une fois les résultats satisfaisants.',
          'Fournissez au modèle les états d\'entité pertinents dans le prompt pour qu\'il ait le contexte sur lequel raisonner.',
          'Pour la configuration de bout en bout, voir [faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'L\'action AI Task : la sortie d\'un LLM dans n\'importe quelle automatisation',
        content:
          '**L\'action `ai_task.generate_data` de Home Assistant permet à une automatisation, un script ou un capteur modèle de demander à un modèle d\'IA du texte ou des données structurées, puis d\'utiliser la réponse à l\'étape suivante.** Le résultat est stocké dans une variable de réponse réutilisable. AI Task a été introduit dans Home Assistant 2025.7.',
        items: [
          '**Appelez-la depuis un déclencheur :** définissez `task_name` et `instructions`, enregistrez la réponse avec `response_variable`, puis transmettez `generated_text.data` à une notification ou à une autre action.',
          '**Demandez des champs structurés :** un bloc `structure` définit des champs nommés (sélecteurs texte ou nombre), de sorte que les étapes suivantes lisent des valeurs comme `comfort_report.data.weather_description` au lieu d\'analyser du texte libre.',
          '**Joignez du contexte :** `attachments` peut transmettre une image de caméra (`media_content_id`, `media_content_type`) ; l\'exemple officiel compte les oiseaux sur l\'image d\'un poulailler et expose le nombre comme capteur.',
          '**Une tâche IA n’est pas un agent de conversation :** elle n’utilise pas les outils IA et ne peut donc pas commander d’appareils. Votre automatisation lit le résultat et exécute l’action.',
          '**Configuration avec Ollama :** choisissez « Add AI task » dans l’intégration Ollama, puis l’entité AI Task préférée dans Paramètres > Système > IA. Les images jointes exigent un modèle capable de les analyser.',
          '**Posez une question avec `ai_task.evaluate` :** l’exemple officiel de la sonnette cherche un livreur sur une image de la caméra et n’agit qu’à partir d’une probabilité estimée de 0,9. C’est une estimation, pas une garantie. Vérifiez les règles locales de protection de la vie privée avant qu’une caméra ne filme l’espace public ou les voisins.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'L\'architecture',
        content:
          '**L\'automatisation se déclenche dans Home Assistant, transmet le contexte au LLM local via l\'agent de conversation, et le modèle renvoie des actions d\'appareil.** Tout tourne en local.',
        items: [
          'L\'automatisation Home Assistant fournit le déclencheur et les états d\'entité actuels.',
          'Le modèle local (via l\'[intégration Ollama](/fr/smart-home/home-assistant-ollama-integration)) raisonne et renvoie des actions.',
          'Seules les entités que vous exposez à Assist sont actionnables, ce qui borne ce que le modèle peut faire.',
          'Les déclencheurs par phrase et les commandes traitées localement peuvent répondre avant le modèle ; lorsqu’elle vise un agent LLM comme Ollama, l’action `conversation.process` appelle directement cet agent et ignore ces déclencheurs.',
          'Vous utilisez llama.cpp, vLLM ou LM Studio plutôt qu’Ollama ? Home Assistant 2026.8 a ajouté une intégration llama.cpp pour les serveurs compatibles OpenAI.',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: 'Fiabilité et garde-fous',
        content:
          '**Gardez les automatisations critiques de sécurité déterministes, limitez le périmètre du modèle et choisissez le plus petit modèle qui exécute vos commandes de façon fiable pour garder la latence basse.** Les automatisations LLM doivent améliorer, non posséder, les fonctions critiques.',
        items: [
          '**Ne routez jamais la sécurité vers le modèle :** détecteurs de fumée, serrures et sécurité restent des règles simples.',
          '**Limitez le périmètre :** n\'exposez que les entités dont le modèle a besoin et ajoutez un prompt système limitant les actions.',
          '**Choisissez le modèle selon la latence :** voir [meilleurs modèles LLM locaux pour le contrôle de la maison connectée](/fr/smart-home/best-local-llm-models-smart-home).',
          '**Journalisez et vérifiez :** consultez les journaux de conversation pour confirmer que le modèle agit comme prévu avant de lui faire confiance sans surveillance.',
          '**Surveillez la fenêtre de contexte :** l’intégration Ollama est réglée par défaut sur 8192 tokens et, avec le contrôle des appareils, les entités exposées en consomment une partie.',
          '**Prévoyez l’indisponibilité du modèle :** les règles de base pour l’éclairage, le chauffage et l’alarme doivent fonctionner même quand la machine du modèle est éteinte.',
          '**Pour les schémas d\'agents et les workflows, voir** [les agents locaux autonomes qui fonctionnent vraiment](/fr/power-local-llm/autonomous-local-agents-actually-work) (inter-clusters).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Intégration AI Task (en anglais)](https://www.home-assistant.io/integrations/ai_task/)',
          '[Intégration Ollama (en anglais)](https://www.home-assistant.io/integrations/ollama/)',
          '[Intégration llama.cpp (en anglais)](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home (en anglais)](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          { q: 'Les automatisations par LLM local sont-elles assez fiables pour qu\'on s\'y fie ?', a: 'Pour les automatisations de confort et de commodité, oui — quand vous limitez le périmètre et vérifiez le comportement d\'abord. Gardez les automatisations critiques de sécurité (serrures, alarmes, détecteurs de fumée) comme règles déterministes plutôt que de les router via le modèle.' },
          { q: 'Un LLM remplace-t-il toutes mes automatisations ?', a: 'Non. Utilisez des règles déterministes pour les déclencheurs simples, sensibles au temps ou critiques de sécurité, et réservez le LLM aux automatisations nécessitant contexte, nuance ou objectifs en langage naturel. Les deux fonctionnent ensemble.' },
          { q: 'Quel modèle est le meilleur pour les automatisations IA ?', a: 'Un modèle qui prend en charge les outils (tools), ce que Home Assistant exige pour commander des appareils. L’intégration Ollama utilise par défaut qwen3:4b-instruct ; les petits modèles se trompent davantage, testez donc avec vos propres commandes et montez en taille si nécessaire.' },
          { q: 'Combien de latence ajoutent les automatisations LLM ?', a: 'Cela dépend de la taille du modèle, du matériel et du nombre d’entités exposées. Un modèle entièrement chargé sur le GPU répond plus vite qu’un modèle qui déborde sur la mémoire système. Mesurez sur votre installation et gardez les déclencheurs instantanés hors du modèle.' },
          { q: 'Quelles automatisations vaut-il la peine de confier à un LLM local ?', a: 'Celles où la formulation ou le contexte comptent : résumés, rappels combinant plusieurs signaux ou analyse d’une image de caméra. Ce qui s’exprime par un seuil ou un horaire, comme l’éclairage sur détection de mouvement, reste une règle classique.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Faire tourner votre maison connectée sur un LLM local](/fr/smart-home/local-llm-smart-home-complete-guide) — l\'architecture qu\'utilisent ces automatisations',
          '[Connecter Ollama à Home Assistant](/fr/smart-home/home-assistant-ollama-integration) — câbler l\'agent de conversation',
          '[Meilleurs modèles LLM locaux pour le contrôle de la maison connectée](/fr/smart-home/best-local-llm-models-smart-home) — choisir un modèle à faible latence',
          '[Les agents locaux autonomes qui fonctionnent vraiment](/fr/power-local-llm/autonomous-local-agents-actually-work) — inter-clusters : schémas d\'agents',
          '[System Prompt vs User Prompt : la différence](/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — rédigez le system prompt qui définit quels appareils votre LLM peut contrôler',
          '[Constrained Prompting](/fr/prompt-engineering/constrained-prompting) — la technique derrière les garde-fous de fiabilité : limitez ce que le LLM est autorisé à faire',
          '[Réduire les hallucinations LLM dans la domotique (2026)](/fr/smart-home/reducing-llm-hallucinations-home-automation) — empêchez le modèle d\'inventer des états d\'appareils',
        ],
      },
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-ja.webp',
    title: 'ローカルLLMでより賢い家の自動化（2026）',
    seoTitle: 'AI ホーム自動化 2026：IFTTT を超えるローカルLLM',
    intro:
      'ローカルLLMは、自然言語で記述する文脈を理解した家の自動化を可能にします——硬直した「もし〜なら」ルールを超えて。本ガイドは、ルールベース自動化の限界、LLM が加えるもの、プロンプト付きの実例自動化、アーキテクチャ、そして信頼性を保つガードレールを説明します——モデルはローカルで動き、クラウドは不要です。',
    metaDescription:
      'ローカルLLMで自宅の自動化を状況対応型に。Home AssistantのAI Taskと会話エージェントの使い分け、例、ガードレールを解説します。',
    twitterDescription:
      'ローカルLLMは家の自動化を文脈対応にします：「雨が降りそうで外出するなら、傘を思い出させて」。例、プロンプト、ガードレール。',
    readTime: '9分で読める',
    educationalLevel: 'Intermediate',
    audience: '文脈対応の自動化を設計する Home Assistant ユーザー',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'ai ホーム自動化 ローカルllm',
      'home assistant llm 自動化',
      '文脈対応 ホーム自動化',
      '自然言語 ホーム自動化',
      'ローカルllm 自動化',
    ],
    leadAnswerBlock:
      '**ローカルLLMを使えば、硬直したトリガーを配線する代わりに、自動化を自然言語の目標として書き、文脈——時刻、在宅、センサー状態——を踏まえて推論できます。** Ollama と Home Assistant を介して自分のハードウェアで動くため、モデルにクラウドは不要です。',
    quickAnswerTop: {
      ja: {
        question: 'ローカルLLMは家の自動化をどう改善しますか？',
        answer:
          'ローカルLLMは意図と文脈を理解する層を加えるため、自動化はトリガーごとに固定の動作を起こす代わりに、時刻・誰が在宅か・センサー状態を自然言語の目標に照らして比較考量できます。Ollama と Home Assistant を介してローカルに動き、決定論的な安全ルールは素のままの自動化として保ちます。',
        bullets: [
          '硬直したトリガー→動作ルールの代わりに自然言語の目標',
          '文脈を踏まえて推論：時刻、在宅、センサー',
          'Ollama + Home Assistant でローカルに動く——クラウドなし',
          '安全に直結するルールは決定論的に保ち、LLM 任せにしない',
          'ツール対応モデルを選び、実際に試す',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点まとめ', anchor: 'tldr' },
      { label: 'ルールベース自動化の限界', anchor: 'rule-limits' },
      { label: 'LLM が加えるもの', anchor: 'llm-adds' },
      { label: '実例自動化', anchor: 'examples' },
      { label: 'AI Taskアクション', anchor: 'ai-task' },
      { label: 'アーキテクチャ', anchor: 'architecture' },
      { label: '信頼性とガードレール', anchor: 'guardrails' },
      { label: '出典', anchor: 'sources' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'ローカルLLMは硬直したトリガー・動作ルールを、自然言語で記述する文脈対応の自動化に変え、Ollama と Home Assistant を介してローカルに動きます。' },
      { type: 'plain-terms', content: '通常の自動化は厳密です：動きを検知したら点灯。各ケースをスクリプト化しない限り、「もう明るい？」や「誰か在宅？」を比較考量できません。ローカルLLMは文脈と自然言語の目標を読んで判断でき、しかも自分のハードウェアで動くためプライベートに保たれます。' },
    ],
    schemaExtras: { inLanguage: 'ja' },
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点まとめ',
        isTldr: true,
        items: [
          'ルールベース自動化は決定論的だが、スクリプト化されていない文脈には盲目',
          'ローカルLLMは意図と文脈——時刻、在宅、天気、センサー状態——を踏まえて推論する',
          '自動化を自然言語の目標として記述し、モデルがそれを機器の動作に対応づける',
          'Ollama + Home Assistant でローカルに動かす——モデルにクラウドは不要（天気などのオンライン統合は引き続きリクエストを送信する）',
          '安全に直結する自動化（施錠、アラーム）は決定論的ルールとして保つ',
          '指示を確実に実行できる関数呼び出しモデルを、その範囲でできるだけ小さいサイズで使い、範囲を絞る',
          'AI Taskは自動化にデータを返すだけで、単独では機器を制御できません',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: 'ルールベース自動化の限界',
        content:
          '**ルールベース自動化は固定のトリガーに対し固定の動作を起こし、明示的にスクリプト化されていない文脈を比較考量できません。** 信頼でき高速ですが、ニュアンスごとに手書きの条件がもう一つ必要になります。',
        items: [
          '**組み合わせ爆発：**「明るくない限り、誰かが寝ていない限り、外出していない限り点灯」は、多数のネストした条件になります。',
          '**意図がない：** ルールは「居心地よく」を解釈できず、厳密なエンティティ状態しか扱えません。',
          '**脆い端ケース：** スクリプト化されていない状況は、妥当な既定値なしにすり抜けます。',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'LLM が加えるもの：文脈、意図、言語',
        content:
          '**LLM はルールに欠ける三つを加えます：自然言語を理解し、意図を推測し、複数の文脈シグナルを一度に推論します。** ニュアンスが重要な場面で使い、決定論が重要な場面ではルールを保ちましょう。 単純なしきい値で表せるものは、通常のルールのままにします。',
        columns: ['観点', 'ルールベース', 'ローカルLLM駆動'],
        rows: [
          { '観点': 'トリガー処理', 'ルールベース': 'トリガーごとに固定動作', 'ローカルLLM駆動': '動作前に文脈を比較考量' },
          { '観点': '表現', 'ルールベース': '厳密な条件のみ', 'ローカルLLM駆動': '自然言語の目標' },
          { '観点': '文脈', 'ルールベース': 'スクリプト化された状態のみ', 'ローカルLLM駆動': '時刻・在宅・センサーをまとめて' },
          { '観点': '端ケース', 'ルールベース': 'すり抜ける', 'ローカルLLM駆動': '文脈からの妥当な既定値' },
        ],
      },
      examples: {
        id: 'examples',
        title: '実例自動化（プロンプト付き）',
        content:
          '**次の例は、LLMを使う自動化がルールより有利になる場面を示します。いずれも自然な言葉で書いた目的を、その時の状況に照らして判断します。** 結果がメッセージや「はい/いいえ」の判断ならAI Taskを使い、送信や実行は自動化に任せます。モデル自身に機器を操作させる場合は、`conversation.process` アクションなどで機器制御を許可した会話エージェントを呼び出します。',
        numberedItems: [
          { title: '外出時のリマインダー', whyItMatters: 'プロンプト：「次の1時間で雨になりそうで、私が出かけるなら、傘を思い出させて。」 モデルは通知の前に天気エンティティと在宅を確認します——ルールなら明示的な閾値が必要です。' },
          { title: '適応的な夜のシーン', whyItMatters: 'プロンプト：「最後の人が日没後に帰宅したら、誰かがすでに寝ていない限り、暖かく控えめなシーンにして。」 モデルは在宅・時刻・睡眠状態をまとめて比較考量します。' },
          { title: '省エネの一言', whyItMatters: 'プロンプト：「暖房がついていて、窓が5分以上開いているなら、暖房を下げてどの部屋か教えて。」 モデルは二つのセンサー状態を組み合わせ、その動作を説明します。' },
        ],
        items: [
          '各例には対応するエンティティが必要です。天気、在室、睡眠やベッドのセンサー、窓の開閉センサーなどです。まず通知から始め、結果が正しいことを確認してから機器操作を許可します。',
          '推論できる文脈を持たせるため、関連するエンティティ状態をプロンプトでモデルに与えましょう。',
          'エンドツーエンドの構成は[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide)を参照。',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'AI Taskアクション：あらゆるオートメーションでLLMの出力を使う',
        content:
          '**Home Assistantの`ai_task.generate_data`アクションを使うと、オートメーション、スクリプト、テンプレートセンサーがAIモデルにテキストや構造化データを依頼し、その回答を次のステップで利用できます。** 結果はレスポンス変数に保存され、再利用できます。AI TaskはHome Assistant 2025.7で導入されました。',
        items: [
          '**トリガーから呼び出す：** `task_name`と`instructions`を設定し、`response_variable`で回答を保存して、`generated_text.data`を通知や別のアクションに渡します。',
          '**構造化フィールドを要求する：** `structure`ブロックで名前付きフィールド（テキストまたは数値セレクター）を定義すると、後続のステップは文章を解析せず`comfort_report.data.weather_description`のような値を読み取れます。',
          '**コンテキストを添付する：** `attachments`でカメラ画像（`media_content_id`、`media_content_type`）を渡せます。公式の例では鶏舎の画像から鳥の数を数え、その数をセンサーとして公開しています。',
          '**AI Taskは会話エージェントではありません:** AIツールを使わないため、機器を制御できません。自動化が結果を読み取り、アクションを実行します。',
          '**Ollamaでの設定:** Ollama統合で「Add AI task」を選び、設定 > システム > AI で優先するAI Taskエンティティを指定します。画像の添付には画像認識に対応したモデルが必要です。',
          '**`ai_task.evaluate` で質問する:** 公式のドアベルの例は、カメラ画像に配達員がいるかを確認し、推定確率が0.9以上のときだけ動作します。この値は推定であり、保証ではありません。カメラが公共の場所や隣人を映す前に、地域のプライバシー規則を確認してください。',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'アーキテクチャ',
        content:
          '**自動化は Home Assistant で発火し、会話エージェントを介して文脈をローカルLLMへ渡し、モデルが機器の動作を返します。** すべてローカルに動きます。',
        items: [
          'Home Assistant の自動化がトリガーと現在のエンティティ状態を供給します。',
          'ローカルモデル（[Ollama 統合](/ja/smart-home/home-assistant-ollama-integration)経由）が推論し、動作を返します。',
          'Assist に公開したエンティティだけが操作可能で、それがモデルにできることを制限します。',
          '文章トリガーやローカルで処理されるコマンドは、モデルより先に応答することがあります。`conversation.process` の宛先がOllamaなどのLLMエージェントの場合は、そのエージェントを直接呼び出すため、文章トリガーは実行されません。',
          'Ollamaの代わりにllama.cpp、vLLM、LM Studioを使う場合は、Home Assistant 2026.8で追加されたllama.cpp統合がOpenAI互換サーバーに対応します。',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: '信頼性とガードレール',
        content:
          '**安全に直結する自動化は決定論的に保ち、モデルの範囲を絞り、レイテンシを低く保つため、指示を確実に実行できる最小のモデルを選びましょう。** LLM 自動化は重要機能を強化すべきであり、所有すべきではありません。',
        items: [
          '**安全をモデルに任せない：** 火災報知器、ドアロック、セキュリティは素のルールのまま。',
          '**範囲を絞る：** モデルに必要なエンティティだけを公開し、動作を制限するシステムプロンプトを加える。',
          '**レイテンシでモデルを選ぶ：** [スマートホーム制御に最適なローカルLLMモデル](/ja/smart-home/best-local-llm-models-smart-home)を参照。',
          '**記録して見直す：** 監視なしで信頼する前に、会話ログを確認してモデルが意図通り動くか確かめる。',
          '**コンテキスト長に注意:** Ollama統合の既定値は8192トークンで、機器制御を有効にすると公開したエンティティもここに含まれます。',
          '**モデルが停止した場合に備える:** 照明・暖房・警報の基本ルールは、モデル用のPCが停止していても動くようにします。',
          '**エージェントのパターンとワークフローは** [本当に機能する自律ローカルエージェント](/ja/power-local-llm/autonomous-local-agents-actually-work)（クラスター横断）を参照。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[AI Task統合(英語)](https://www.home-assistant.io/integrations/ai_task/)',
          '[Ollama統合(英語)](https://www.home-assistant.io/integrations/ollama/)',
          '[llama.cpp統合(英語)](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home(英語)](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'ローカルLLMの自動化は信頼できるほど確かですか？', a: '快適さや利便性の自動化なら、範囲を絞り先に挙動を確認すれば、はい。安全に直結する自動化（施錠、アラーム、煙感知器）はモデルを介さず、決定論的ルールとして保ちましょう。' },
          { q: 'LLM はすべての自動化を置き換えますか？', a: 'いいえ。単純・時間に敏感・安全に直結するトリガーには決定論的ルールを使い、文脈・ニュアンス・自然言語の目標が必要な自動化に LLM を充てましょう。両者は協調します。' },
          { q: 'AI 自動化に最適なモデルは？', a: 'ツール(tools)に対応したモデルです。Home Assistantで機器を制御するには必須です。Ollama統合の既定モデルは qwen3:4b-instruct です。小さいモデルほど誤りが増えるため、実際に使う指示で試し、必要なら大きいモデルに替えます。' },
          { q: 'LLM 自動化はどれくらいレイテンシを足しますか？', a: 'モデルの大きさ、ハードウェア、公開するエンティティ数によって変わります。GPUに全体が載るモデルは、システムメモリも使うモデルより速く応答します。自分の環境で測定し、即時性が必要なトリガーはモデルを通さないでください。' },
          { q: 'ローカルLLMに任せる価値がある自動化はどれですか?', a: '言い回しや状況の判断が重要なものです。要約、複数の情報を踏まえた通知、カメラ画像の判定などです。人感センサーの照明のように、しきい値やスケジュールで表せるものは通常のルールにします。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLMでスマートホームを動かす](/ja/smart-home/local-llm-smart-home-complete-guide) — これらの自動化が使うアーキテクチャ',
          '[Ollama を Home Assistant に接続する](/ja/smart-home/home-assistant-ollama-integration) — 会話エージェントを配線する',
          '[スマートホーム制御に最適なローカルLLMモデル](/ja/smart-home/best-local-llm-models-smart-home) — 低レイテンシのモデルを選ぶ',
          '[本当に機能する自律ローカルエージェント](/ja/power-local-llm/autonomous-local-agents-actually-work) — クラスター横断：エージェントのパターン',
          '[システムプロンプト vs ユーザープロンプト：その違い](/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — LLMが制御できるデバイスを定義するシステムプロンプトを作成する',
          '[制約付きプロンプティング](/ja/prompt-engineering/constrained-prompting) — 信頼性ガードレールの背後にある技術：LLMに許可する操作を制限する',
          '[ホームオートメーションにおけるLLM幻覚の低減（2026年）](/ja/smart-home/reducing-llm-hallucinations-home-automation) — モデルがデバイスの状態を捏造しないようにする',
        ],
      },
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-pt.webp',
    title: 'Automações Domésticas Mais Inteligentes com um LLM Local (2026)',
    seoTitle: 'Automação com IA 2026: um LLM local além do IFTTT',
    intro:
      'Um LLM local permite automações domésticas conscientes do contexto descritas em linguagem natural — indo além das rígidas regras se-isto-então-aquilo. Este guia explica os limites da automação baseada em regras, o que um LLM acrescenta, automações de exemplo reais com seus prompts, a arquitetura e as salvaguardas que a mantêm confiável, com o modelo rodando localmente, sem precisar de nuvem.',
    metaDescription:
      'Automações domésticas com IA 2026: LLM local além do se-isto-então. Regras em linguagem natural, exemplos, prompts, arquitetura e salvaguardas.',
    twitterDescription:
      'Um LLM local torna as automações domésticas conscientes do contexto: "se parecer que vai chover e eu estiver saindo, me lembre". Exemplos, prompts e salvaguardas.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Usuários do Home Assistant projetando automações conscientes do contexto',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'automação doméstica ia llm local',
      'home assistant llm automação',
      'automação doméstica consciente do contexto',
      'automação doméstica linguagem natural',
      'automações llm local',
    ],
    leadAnswerBlock:
      '**Um LLM local deixa você escrever automações como objetivos em linguagem natural e raciocinar sobre o contexto — hora, presença e estados de sensores — em vez de cablear gatilhos rígidos.** Ele roda via Ollama e Home Assistant no seu próprio hardware, sem precisar de nuvem.',
    quickAnswerTop: {
      pt: {
        question: 'Como um LLM local melhora a automação doméstica?',
        answer:
          'Um LLM local acrescenta uma camada que entende a intenção e o contexto, então uma automação pode ponderar a hora do dia, quem está em casa e os estados dos sensores frente a um objetivo em linguagem natural, em vez de disparar uma ação fixa por gatilho. Ele roda localmente via Ollama e Home Assistant, mantendo as regras de segurança determinísticas como automações simples.',
        bullets: [
          'Objetivos em linguagem natural em vez de regras rígidas gatilho → ação',
          'Raciocina sobre o contexto: hora, presença, sensores',
          'Roda localmente via Ollama + Home Assistant — sem nuvem',
          'Mantenha as regras críticas de segurança determinísticas, não guiadas pelo LLM',
          'Use um modelo com tools e teste',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'Limites da automação baseada em regras', anchor: 'rule-limits' },
      { label: 'O que um LLM acrescenta', anchor: 'llm-adds' },
      { label: 'Automações de exemplo', anchor: 'examples' },
      { label: 'Ação AI Task', anchor: 'ai-task' },
      { label: 'A arquitetura', anchor: 'architecture' },
      { label: 'Confiabilidade e salvaguardas', anchor: 'guardrails' },
      { label: 'Fontes', anchor: 'sources' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: 'Um LLM local transforma regras rígidas gatilho-ação em automações conscientes do contexto descritas em linguagem natural, rodando localmente via Ollama e Home Assistant.' },
      { type: 'plain-terms', content: 'Automações normais são exatas: se detectar movimento, acende a luz. Elas não conseguem ponderar "já está claro?" ou "tem alguém em casa?" a menos que você programe cada caso. Um LLM local consegue ler o contexto e um objetivo em linguagem natural e decidir, e roda no seu próprio hardware, então permanece privado.' },
    ],
    schemaExtras: { inLanguage: 'pt-BR' },
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo',
        isTldr: true,
        items: [
          'A automação baseada em regras é determinística, mas cega ao contexto que não foi programado',
          'Um LLM local raciocina sobre a intenção e o contexto: hora, presença, clima, estados de sensores',
          'Descreva as automações como objetivos em linguagem natural; o modelo os mapeia para ações de dispositivo',
          'Rode-o localmente via Ollama + Home Assistant — o modelo não precisa de nuvem (integrações online, como a de clima, continuam enviando solicitações)',
          'Mantenha as automações críticas de segurança (fechaduras, alarmes) como regras determinísticas',
          'Use um modelo com chamada de funções que execute seus comandos com confiabilidade, tão pequeno quanto isso permitir, e restrinja o escopo',
          'Uma tarefa de IA devolve dados à automação; sozinha, ela não controla dispositivos',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: 'Os limites da automação baseada em regras',
        content:
          '**A automação baseada em regras dispara uma ação fixa para um gatilho fixo e não consegue ponderar contexto que não foi explicitamente programado.** Ela é confiável e rápida, mas cada nuance precisa de outra condição escrita à mão.',
        items: [
          '**Explosão combinatória:** "acender a luz, a menos que esteja claro, a menos que alguém durma, a menos que eu esteja fora" vira muitas condições aninhadas.',
          '**Sem intenção:** as regras não conseguem interpretar "deixe aconchegante" — apenas estados exatos de entidades.',
          '**Casos limite frágeis:** situações não programadas passam sem um padrão sensato.',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'O que um LLM acrescenta: contexto, intenção, linguagem',
        content:
          '**Um LLM acrescenta três coisas que faltam às regras: entende a linguagem natural, infere a intenção e raciocina sobre vários sinais de contexto de uma vez.** Use-o onde a nuance importa; mantenha regras onde o determinismo importa. Se um simples limite resolve, mantenha a regra comum.',
        columns: ['Aspecto', 'Baseado em regras', 'Guiado por LLM local'],
        rows: [
          { 'Aspecto': 'Tratamento de gatilhos', 'Baseado em regras': 'Ação fixa por gatilho', 'Guiado por LLM local': 'Pondera o contexto antes de agir' },
          { 'Aspecto': 'Formulação', 'Baseado em regras': 'Apenas condições exatas', 'Guiado por LLM local': 'Objetivos em linguagem natural' },
          { 'Aspecto': 'Contexto', 'Baseado em regras': 'Apenas estados programados', 'Guiado por LLM local': 'Hora, presença, sensores juntos' },
          { 'Aspecto': 'Casos limite', 'Baseado em regras': 'Passam sem tratamento', 'Guiado por LLM local': 'Padrão razoável a partir do contexto' },
        ],
      },
      examples: {
        id: 'examples',
        title: 'Automações de exemplo (com os prompts)',
        content:
          '**Estes exemplos mostram onde uma automação com LLM supera uma regra: cada um é um objetivo em linguagem natural resolvido com o contexto do momento.** Se o resultado for uma mensagem ou uma decisão de sim ou não, use uma tarefa de IA (AI Task) e deixe a automação enviar ou agir; se o modelo precisar operar dispositivos, chame um agente de conversa com controle de dispositivos, por exemplo com a ação `conversation.process`.',
        numberedItems: [
          { title: 'Lembrete ao sair', whyItMatters: 'Prompt: "Se parecer que vai chover na próxima hora e eu estiver saindo, me lembre de levar um guarda-chuva." O modelo verifica a entidade do clima e a presença antes de notificar — uma regra precisaria de limiares explícitos.' },
          { title: 'Cena noturna adaptativa', whyItMatters: 'Prompt: "Quando a última pessoa chegar em casa após o pôr do sol, defina uma cena quente e de pouca luz, a menos que alguém já esteja dormindo." O modelo pondera presença, hora e estado de sono juntos.' },
          { title: 'Aviso de energia', whyItMatters: 'Prompt: "Se o aquecimento estiver ligado e uma janela estiver aberta há mais de cinco minutos, abaixe o aquecimento e me diga qual cômodo." O modelo combina dois estados de sensor e explica sua ação.' },
        ],
        items: [
          'Cada exemplo precisa das entidades correspondentes: uma entidade de clima, presença, um sensor de sono ou de cama e contatos de janela. Comece com uma notificação e libere ações em dispositivos quando os resultados estiverem corretos.',
          'Forneça ao modelo os estados de entidade relevantes no prompt para que ele tenha o contexto sobre o qual raciocinar.',
          'Para a configuração de ponta a ponta, veja [rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide).',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'A ação AI Task: a saída de um LLM em qualquer automação',
        content:
          '**A ação `ai_task.generate_data` do Home Assistant permite que uma automação, um script ou um sensor de template peça a um modelo de IA texto ou dados estruturados e use a resposta na etapa seguinte.** O resultado fica em uma variável de resposta que você pode reutilizar. O AI Task foi introduzido no Home Assistant 2025.7.',
        items: [
          '**Chame a partir de um gatilho:** defina `task_name` e `instructions`, guarde a resposta com `response_variable` e passe `generated_text.data` para uma notificação ou outra ação.',
          '**Peça campos estruturados:** um bloco `structure` define campos nomeados (seletores de texto ou número), de modo que as etapas seguintes leiam valores como `comfort_report.data.weather_description` em vez de analisar texto corrido.',
          '**Anexe contexto:** `attachments` pode enviar uma imagem de câmera (`media_content_id`, `media_content_type`); o exemplo oficial conta aves na imagem de um galinheiro e expõe o número como sensor.',
          '**Uma tarefa de IA não é um agente de conversa:** ela não usa ferramentas de IA, portanto não controla dispositivos. A automação lê o resultado e executa a ação.',
          '**Configuração com Ollama:** escolha “Add AI task” na integração do Ollama e defina a entidade preferida em Configurações > Sistema > IA. Anexos de imagem exigem um modelo com visão.',
          '**Pergunte com `ai_task.evaluate`:** o exemplo oficial da campainha procura um entregador em uma imagem da câmera e só age com probabilidade estimada de pelo menos 0,9. É uma estimativa, não uma garantia. Verifique as regras locais de privacidade antes que uma câmera capte espaços públicos ou vizinhos.',
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'A arquitetura',
        content:
          '**A automação dispara no Home Assistant, passa o contexto ao LLM local via o agente de conversa, e o modelo retorna ações de dispositivo.** Tudo roda localmente.',
        items: [
          'A automação do Home Assistant fornece o gatilho e os estados atuais das entidades.',
          'O modelo local (via a [integração do Ollama](/pt/smart-home/home-assistant-ollama-integration)) raciocina e retorna ações.',
          'Apenas as entidades que você expõe ao Assist são acionáveis, o que limita o que o modelo pode fazer.',
          'Gatilhos por frase e comandos tratados localmente podem responder antes do modelo; quando direcionada a um agente LLM como o Ollama, a ação `conversation.process` chama esse agente diretamente e ignora esses gatilhos.',
          'Usa llama.cpp, vLLM ou LM Studio em vez do Ollama? O Home Assistant 2026.8 adicionou uma integração llama.cpp para servidores compatíveis com a OpenAI.',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: 'Confiabilidade e salvaguardas',
        content:
          '**Mantenha as automações críticas de segurança determinísticas, restrinja o escopo do modelo e escolha o menor modelo que execute seus comandos com confiabilidade para manter a latência baixa.** As automações com LLM devem aprimorar, não possuir, as funções críticas.',
        items: [
          '**Nunca roteie a segurança ao modelo:** alarmes de fumaça, fechaduras e segurança ficam como regras simples.',
          '**Restrinja o escopo:** exponha só as entidades que o modelo precisa e adicione um prompt de sistema que limite as ações.',
          '**Escolha o modelo pela latência:** veja [melhores modelos LLM locais para o controle da casa inteligente](/pt/smart-home/best-local-llm-models-smart-home).',
          '**Registre e revise:** confira os registros de conversa para confirmar que o modelo age como esperado antes de confiar nele sem supervisão.',
          '**Fique de olho na janela de contexto:** a integração do Ollama vem com 8192 tokens e, com controle de dispositivos, as entidades expostas contam.',
          '**Preveja o modelo fora do ar:** as regras básicas de luz, aquecimento e alarme devem continuar funcionando com o computador do modelo desligado.',
          '**Para padrões de agentes e fluxos de trabalho, veja** [agentes locais autônomos que realmente funcionam](/pt/power-local-llm/autonomous-local-agents-actually-work) (entre clusters).',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Integração AI Task (em inglês)](https://www.home-assistant.io/integrations/ai_task/)',
          '[Integração Ollama (em inglês)](https://www.home-assistant.io/integrations/ollama/)',
          '[Integração llama.cpp (em inglês)](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home (em inglês)](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'As automações com LLM local são confiáveis o bastante para confiar nelas?', a: 'Para automações de conforto e comodidade, sim — quando você restringe o escopo e revisa o comportamento primeiro. Mantenha as automações críticas de segurança (fechaduras, alarmes, detectores de fumaça) como regras determinísticas em vez de roteá-las pelo modelo.' },
          { q: 'Um LLM substitui todas as minhas automações?', a: 'Não. Use regras determinísticas para gatilhos simples, sensíveis ao tempo ou críticos de segurança, e reserve o LLM para automações que precisam de contexto, nuance ou objetivos em linguagem natural. Os dois trabalham juntos.' },
          { q: 'Qual modelo é melhor para automações com IA?', a: 'Um modelo com suporte a ferramentas (tools), exigência do Home Assistant para controlar dispositivos. A integração do Ollama usa por padrão o qwen3:4b-instruct; modelos menores erram mais, então teste com seus próprios comandos e suba de tamanho se necessário.' },
          { q: 'Quanta latência as automações com LLM acrescentam?', a: 'Depende do tamanho do modelo, do hardware e de quantas entidades estão expostas. Um modelo que cabe inteiro na GPU responde mais rápido do que um que usa a memória do sistema. Meça no seu equipamento e mantenha gatilhos instantâneos fora do modelo.' },
          { q: 'Quais automações vale a pena entregar a um LLM local?', a: 'Aquelas em que a redação ou o contexto importam: resumos, lembretes que combinam vários sinais ou a avaliação de uma imagem de câmera. O que um limite ou um horário expressa, como luz por movimento, continua sendo uma regra comum.' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Rodar sua casa inteligente em um LLM local](/pt/smart-home/local-llm-smart-home-complete-guide) — a arquitetura que essas automações usam',
          '[Conectar o Ollama ao Home Assistant](/pt/smart-home/home-assistant-ollama-integration) — cablear o agente de conversa',
          '[Melhores modelos LLM locais para o controle da casa inteligente](/pt/smart-home/best-local-llm-models-smart-home) — escolha um modelo de baixa latência',
          '[Agentes locais autônomos que realmente funcionam](/pt/power-local-llm/autonomous-local-agents-actually-work) — entre clusters: padrões de agentes',
          '[System Prompt vs User Prompt: a diferença](/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — elabore o system prompt que define quais dispositivos seu LLM pode controlar',
          '[Constrained Prompting](/pt/prompt-engineering/constrained-prompting) — a técnica por trás das salvaguardas de confiabilidade: limite o que o LLM tem permissão de fazer',
          '[Reduzindo alucinações de LLM na automação residencial (2026)](/pt/smart-home/reducing-llm-hallucinations-home-automation) — impeça o modelo de inventar estados de dispositivos',
        ],
      },
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-06-04',
    dateModified: '2026-12-19',
    next_refresh_due: '2027-06-19',
    theme: 'Local AI & LLMs in the Smart Home',
    heroImage: '/images/ai-automations-local-llm-overview-hero-zh.webp',
    title: '用本地 LLM 实现更聪明的家庭自动化（2026）',
    seoTitle: 'AI 家庭自动化 2026：超越 IFTTT 的本地 LLM',
    intro:
      '本地 LLM 让你用自然语言描述具备情境感知的家庭自动化——超越僵化的“如果-那么”规则。本指南讲解基于规则的自动化的局限、LLM 带来了什么、带提示词的真实示例自动化、架构，以及保持其可靠的护栏，模型在本地运行，无需云端。',
    metaDescription:
      '用本地LLM让家居自动化读懂情境：Home Assistant中AI Task与对话代理如何分工、附带提示词示例、整体架构以及保证可靠运行的安全护栏。',
    twitterDescription:
      '本地 LLM 让家庭自动化具备情境感知：“如果看起来要下雨而我要出门，就提醒我。”示例、提示词和护栏。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Intermediate',
    audience: '设计情境感知自动化的 Home Assistant 用户',
    primaryTerm: 'AI home automation local LLM',
    targetKeywords: [
      'ai 家庭自动化 本地llm',
      'home assistant llm 自动化',
      '情境感知 家庭自动化',
      '自然语言 家庭自动化',
      '本地llm 自动化',
    ],
    leadAnswerBlock:
      '**本地 LLM 让你把自动化写成自然语言目标，并就情境——时间、在家情况和传感器状态——进行推理，而不是去连线僵化的触发器。** 它经由 Ollama 和 Home Assistant 在你自己的硬件上运行，因此模型无需云端。',
    quickAnswerTop: {
      zh: {
        question: '本地 LLM 如何改进家庭自动化？',
        answer:
          '本地 LLM 增加了一层理解意图与情境的能力，因此自动化可以把一天中的时间、谁在家以及传感器状态，对照一个自然语言目标加以权衡，而不是每个触发器只触发一个固定动作。它经由 Ollama 和 Home Assistant 在本地运行，并把确定性的安全规则保留为普通自动化。',
        bullets: [
          '用自然语言目标取代僵化的触发器→动作规则',
          '就情境进行推理：时间、在家情况、传感器',
          '经由 Ollama + Home Assistant 在本地运行——无云端',
          '把安全攸关的规则保持为确定性，而非交给 LLM',
          '选用支持工具调用的模型并实测',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '要点速览', anchor: 'tldr' },
      { label: '基于规则的自动化的局限', anchor: 'rule-limits' },
      { label: 'LLM 带来了什么', anchor: 'llm-adds' },
      { label: '示例自动化', anchor: 'examples' },
      { label: 'AI Task 操作', anchor: 'ai-task' },
      { label: '架构', anchor: 'architecture' },
      { label: '可靠性与护栏', anchor: 'guardrails' },
      { label: '来源', anchor: 'sources' },
      { label: '常见问题', anchor: 'faq' },
    ],
    snippetBlocks: [
      { type: 'one-sentence', content: '本地 LLM 把僵化的触发器-动作规则，变成用自然语言描述、具备情境感知的自动化，经由 Ollama 和 Home Assistant 在本地运行。' },
      { type: 'plain-terms', content: '普通自动化是精确的：检测到移动就开灯。除非你为每种情况编写脚本，否则它们无法权衡“是不是已经很亮了？”或“有人在家吗？”。本地 LLM 能读取情境和一个自然语言目标并做出判断——而且它在你自己的硬件上运行，因此保持私密。' },
    ],
    schemaExtras: { inLanguage: 'zh' },
    sections: {
      tldr: {
        id: 'tldr',
        title: '要点速览',
        isTldr: true,
        items: [
          '基于规则的自动化是确定性的，但对未编写脚本的情境视而不见',
          '本地 LLM 就意图和情境进行推理：时间、在家情况、天气、传感器状态',
          '把自动化描述为自然语言目标；模型将其映射到设备动作',
          '经由 Ollama + Home Assistant 在本地运行——模型无需云端（天气等在线集成仍会发送请求）',
          '把安全攸关的自动化（门锁、报警）保持为确定性规则',
          '使用能可靠执行你指令的函数调用模型，在此前提下尽量选小的，并限制范围',
          'AI Task只把数据返回给自动化，本身不能控制设备',
        ],
      },
      ruleLimits: {
        id: 'rule-limits',
        title: '基于规则的自动化的局限',
        content:
          '**基于规则的自动化为固定触发器触发固定动作，无法权衡未被明确编写脚本的情境。** 它可靠又快速，但每一处细微差别都需要再写一条手写条件。',
        items: [
          '**组合爆炸：**“开灯，除非已经很亮，除非有人在睡，除非我不在家”会变成大量嵌套条件。',
          '**没有意图：** 规则无法解释“弄得温馨些”——只能处理精确的实体状态。',
          '**脆弱的边缘情况：** 未编写脚本的情形会漏过，没有合理的默认处理。',
        ],
      },
      llmAdds: {
        id: 'llm-adds',
        title: 'LLM 带来了什么：情境、意图、语言',
        content:
          '**LLM 带来规则所缺的三样东西：它理解自然语言、推断意图，并同时就多个情境信号进行推理。** 在细微差别重要之处用它；在确定性重要之处保留规则。能用简单阈值表达的事情，继续用普通规则即可。',
        columns: ['方面', '基于规则', '由本地 LLM 驱动'],
        rows: [
          { '方面': '触发处理', '基于规则': '每个触发器固定动作', '由本地 LLM 驱动': '行动前权衡情境' },
          { '方面': '表达', '基于规则': '仅精确条件', '由本地 LLM 驱动': '自然语言目标' },
          { '方面': '情境', '基于规则': '仅编写脚本的状态', '由本地 LLM 驱动': '时间、在家情况、传感器一并考虑' },
          { '方面': '边缘情况', '基于规则': '漏过', '由本地 LLM 驱动': '依情境给出合理默认' },
        ],
      },
      examples: {
        id: 'examples',
        title: '示例自动化（附提示词）',
        content:
          '**下面的例子展示了LLM自动化优于固定规则的场景：每个例子都是用日常语言写下的目标，并结合当下情境判断。** 如果结果只是一条消息或一个是/否判断，请使用AI Task，由自动化负责发送或执行；如果要让模型自己操作设备，请调用开启了设备控制的对话代理，例如使用 `conversation.process` 动作。',
        numberedItems: [
          { title: '出门提醒', whyItMatters: '提示词：“如果接下来一小时看起来要下雨而我要出门，就提醒我带把伞。”模型在通知前会检查天气实体和在家情况——规则则需要明确的阈值。' },
          { title: '自适应夜间场景', whyItMatters: '提示词：“当最后一个人在日落后到家时，设置一个温暖、低亮度的场景，除非已经有人在睡。”模型把在家情况、时间和睡眠状态一并权衡。' },
          { title: '节能提示', whyItMatters: '提示词：“如果暖气开着且某扇窗已开超过五分钟，就调低暖气并告诉我是哪个房间。”模型结合两个传感器状态并解释其动作。' },
        ],
        items: [
          '每个例子都需要对应的实体：天气实体、在家状态、睡眠或床垫传感器、窗户开合传感器。先从通知开始，结果可靠后再允许操作设备。',
          '在提示词中把相关的实体状态提供给模型，让它有可供推理的情境。',
          '端到端配置参见[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide)。',
        ],
      },
      aiTask: {
        id: 'ai-task',
        title: 'AI Task 操作：在任何自动化中使用 LLM 输出',
        content:
          '**Home Assistant 的 `ai_task.generate_data` 操作让自动化、脚本或模板传感器向 AI 模型请求文本或结构化数据，并在下一步使用返回结果。** 结果会保存到响应变量中，可供后续复用。AI Task 于 Home Assistant 2025.7 引入。',
        items: [
          '**从触发器调用：** 设置 `task_name` 和 `instructions`，用 `response_variable` 保存回答，再把 `generated_text.data` 传给通知或其他操作。',
          '**请求结构化字段：** `structure` 块用于定义命名字段（文本或数字选择器），后续步骤可直接读取 `comfort_report.data.weather_description` 这样的值，而无需解析整段文字。',
          '**附加上下文：** `attachments` 可以传入摄像头图像（`media_content_id`、`media_content_type`）；官方示例会统计鸡舍图像中的鸟数，并将该数字作为传感器公开。',
          '**AI Task不是对话代理：**它不使用AI工具，因此无法控制设备。由你的自动化读取结果并执行动作。',
          '**在Ollama中设置：**在Ollama集成中选择“Add AI task”，再到 设置 > 系统 > AI 中指定首选的AI Task实体。图片附件需要支持视觉的模型。',
          '**用 `ai_task.evaluate` 提问：**官方门铃示例检查摄像头画面中是否有快递员，仅当估计概率达到0.9及以上时才执行。该数值是估计，并非保证。让摄像头拍到公共区域或邻居之前，请先查看当地的隐私规定。',
        ],
      },
      architecture: {
        id: 'architecture',
        title: '架构',
        content:
          '**自动化在 Home Assistant 中触发，经由对话代理把情境传给本地 LLM，模型返回设备动作。** 一切都在本地运行。',
        items: [
          'Home Assistant 自动化提供触发器和当前的实体状态。',
          '本地模型（经由 [Ollama 集成](/zh/smart-home/home-assistant-ollama-integration)）进行推理并返回动作。',
          '只有你向 Assist 暴露的实体才可被操作，这限定了模型能做什么。',
          '语句触发器和本地处理的指令可能先于模型作出回应；当 `conversation.process` 指向Ollama等LLM代理时，它会直接调用该代理，不会运行语句触发器。',
          '如果用llama.cpp、vLLM或LM Studio代替Ollama，Home Assistant 2026.8新增的llama.cpp集成支持OpenAI兼容服务器。',
        ],
      },
      guardrails: {
        id: 'guardrails',
        title: '可靠性与护栏',
        content:
          '**把安全攸关的自动化保持为确定性，限制模型的范围，并选用能可靠执行指令的最小模型以保持低延迟。** LLM 自动化应当增强而非掌管关键功能。',
        items: [
          '**绝不把安全交给模型：** 烟雾报警、门锁和安防保持为普通规则。',
          '**限制范围：** 只暴露模型需要的实体，并加一段限制动作的系统提示词。',
          '**按延迟选模型：** 参见[智能家居控制的最佳本地 LLM 模型](/zh/smart-home/best-local-llm-models-smart-home)。',
          '**记录并复查：** 在无人值守地信任之前，查看对话日志确认模型按预期行事。',
          '**留意上下文窗口：**Ollama集成默认8192个token，开启设备控制后，已公开的实体也占用其中。',
          '**考虑模型离线的情况：**即使运行模型的电脑关机，照明、供暖和警报的基本规则也应照常工作。',
          '**关于代理模式与工作流，参见** [真正有效的自主本地代理](/zh/power-local-llm/autonomous-local-agents-actually-work)（跨集群）。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[AI Task 集成（英文）](https://www.home-assistant.io/integrations/ai_task/)',
          '[Ollama 集成（英文）](https://www.home-assistant.io/integrations/ollama/)',
          '[llama.cpp 集成（英文）](https://www.home-assistant.io/integrations/llama_cpp/)',
          '[Building the AI-powered local smart home（英文）](https://www.home-assistant.io/blog/2025/09/11/ai-in-home-assistant)',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: '本地 LLM 的自动化可靠到值得信任吗？', a: '对于舒适和便利类自动化，是的——前提是你限制范围并先复查行为。把安全攸关的自动化（门锁、报警、烟雾探测器）保持为确定性规则，而不要交给模型路由。' },
          { q: 'LLM 会取代我所有的自动化吗？', a: '不会。对简单、时间敏感或安全攸关的触发器使用确定性规则，把需要情境、细微差别或自然语言目标的自动化留给 LLM。两者协同工作。' },
          { q: 'AI 自动化用哪个模型最好？', a: '支持工具调用(tools)的模型，这是Home Assistant控制设备的前提。Ollama集成默认使用qwen3:4b-instruct；模型越小出错越多，请用自己的指令测试，必要时换更大的模型。' },
          { q: 'LLM 自动化会增加多少延迟？', a: '取决于模型大小、硬件和公开的实体数量。完全运行在GPU上的模型比部分占用系统内存的模型响应更快。请在自己的环境中实测，需要即时响应的触发器不要经过模型。' },
          { q: '哪些自动化值得交给本地LLM？', a: '措辞或情境很重要的任务：摘要、综合多个信号的提醒、判断摄像头画面等。能用阈值或时间表表达的事情，例如人体感应开灯，继续用普通规则。' },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[用本地LLM运行你的智能家居](/zh/smart-home/local-llm-smart-home-complete-guide) — 这些自动化所用的架构',
          '[把 Ollama 连接到 Home Assistant](/zh/smart-home/home-assistant-ollama-integration) — 连线对话代理',
          '[智能家居控制的最佳本地 LLM 模型](/zh/smart-home/best-local-llm-models-smart-home) — 选择低延迟模型',
          '[真正有效的自主本地代理](/zh/power-local-llm/autonomous-local-agents-actually-work) — 跨集群：代理模式',
          '[系统提示词 vs 用户提示词：了解其中区别](/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 编写定义LLM可控制哪些设备的系统提示词',
          '[约束性提示](/zh/prompt-engineering/constrained-prompting) — 可靠性护栏背后的技术：限制LLM被允许执行的操作',
          '[减少家庭自动化中的LLM幻觉（2026年）](/zh/smart-home/reducing-llm-hallucinations-home-automation) — 防止模型编造设备状态',
        ],
      },
    },
  },
}
