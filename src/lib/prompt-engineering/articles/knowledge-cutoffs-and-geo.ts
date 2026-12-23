import type { Language } from '@/lib/blog/blogContent'
import type { PEArticle } from '@/lib/prompt-engineering/types'
import { CLOUD_MODELS, LOCAL_MODELS, CUTOFF_DATA_LAST_VERIFIED } from '@/lib/shared/cutoff-data'
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('knowledge-cutoffs-and-geo');

// Provider pages were read on 2026-12-23; never older than the shared cutoff data.
const PAGE_MODIFIED = CUTOFF_DATA_LAST_VERIFIED > '2026-12-23' ? CUTOFF_DATA_LAST_VERIFIED : '2026-12-23';

const CURRENT_MODELS = [
  'Claude Opus 5.6', 'Claude Sonnet 5.6', 'Claude Fable 5.2', 'Claude Haiku 5.5', 'ChatGPT',
  'GPT-6.3 Astra', 'GPT-6.2 Sol', 'GPT-6.1 Terra', 'GPT-6 Luna', 'GPT-4o',
  'Gemini 4 Argon', 'Gemini 4 Carbon', 'Gemini 4 Hydrogen', 'Gemini 4 Neon', 'Gemini Helium',
  'Grok 4.7', 'Mistral Large 4', 'DeepSeek-V4.1', 'Llama 4 Scout', 'Muse Glimmer 30B',
  'Qwen4', 'Qwen3.8', 'Gemma 4', 'Phi-4', 'Perplexity',
];

// Localized text for the "not stated" cell and the status tags in model names.
const NOT_STATED: Record<string, string> = {
  en: 'Not stated on page read',
  ko: '읽은 페이지에 명시 없음',
  pt: 'Não indicada na página lida',
  ja: '読み取ったページに記載なし',
  ar: 'غير مذكور في الصفحة المقروءة',
  fr: 'Non indiquée sur la page lue',
  de: 'Auf gelesener Seite nicht genannt',
  zh: '所读页面未注明',
  es: 'No indicada en la página leída',
};
const NAME_TAGS: Record<string, string[]> = {
  en: ['legacy', 'deprecated', 'previous generation'],
  ko: ['이전 세대', '지원 중단 예정', '이전 세대'],
  pt: ['legado', 'obsoleto', 'geração anterior'],
  ja: ['旧世代', '非推奨', '旧世代'],
  ar: ['قديم', 'متوقف', 'الجيل السابق'],
  fr: ['ancienne version', 'obsolète', 'génération précédente'],
  de: ['Legacy', 'veraltet', 'Vorgängergeneration'],
  zh: ['旧版', '已弃用', '上一代'],
  es: ['heredado', 'obsoleto', 'generación anterior'],
};
const nm = (name: string, lang: string): string => {
  const t = NAME_TAGS[lang] ?? NAME_TAGS.en;
  return name
    .replace('(legacy)', '(' + t[0] + ')')
    .replace('(deprecated)', '(' + t[1] + ')')
    .replace('(previous generation)', '(' + t[2] + ')');
};

export const article: Partial<Record<Language, PEArticle>> = {
  en: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'AI Knowledge Cutoff Dates 2026, Live Search and GEO Guide',
    seoTitle: 'AI Knowledge Cutoff Dates 2026: Models, Search and GEO',
    intro: '**An AI knowledge cutoff is the date where a model\'s training data ends.** Cloud products can add live web search on top of it. A local model runs without a search layer unless the app or code around it adds search or retrieval (RAG). This guide lists the cutoffs that provider pages state (read on 23 December 2026), separates cutoff from live search, shows why a stated cutoff is a ceiling and not a guarantee, and explains what this means for GEO.',
    metaDescription: 'AI knowledge cutoff dates for Claude, GPT, Gemini, Grok, Qwen and Llama, each linked to its provider page, plus how live search and GEO change the answer.',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-en.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI Knowledge Cutoff',
    audience: 'Users, product teams, and marketers who need to understand where AI models get their information, and what to do about it',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**An AI knowledge cutoff is the date where a model\'s training data ends.** Per provider pages read on 23 December 2026, the newest stated cutoff among the models covered is October 2026 (Claude Opus 5.6, Sonnet 5.6); live search or RAG can add newer facts.',
    quickFacts: [
      'Provider pages read on 23 December 2026 state cutoffs of **October 2026** (Claude Opus 5.6 and Sonnet 5.6), **June 2026** (Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra) and **May 2026** (GPT-6.3 Astra, GPT-6 Luna, Grok 4.7)',
      'The **Gemini 4** model cards state **March 2026** and add that in some domains the knowledge may be less up to date',
      'The **Mistral Large 4** and **DeepSeek-V4.1** pages read state no cutoff, and neither do the **Qwen4** and **Qwen3.8** model cards',
      'Open-weight model cards state **January 2026** (Muse Glimmer 30B), **January 2025** (Gemma 4), **August 2024** (Llama 4 Scout) and **June 2024** (Phi-4)',
      'A stated cutoff is a ceiling: a 2024 paper reports that effective cutoffs often differ from reported ones, and a Microsoft developer-blog test found a model that recalled an older library version than its cutoff implied',
      '**GEO**: OpenAI documents the `OAI-SearchBot` crawler for ChatGPT search; a local model is reached through the retrieval pipeline whoever deploys it builds',
    ],
    toc: [
      {
        label: 'Key Takeaways',
        anchor: 'key-takeaways',
      },
      {
        label: 'What a Knowledge Cutoff Is',
        anchor: 'the-invisible-limit',
      },
      {
        label: 'A Cutoff Is a Ceiling, Not a Guarantee',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: 'Cutoff vs Live Search',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: 'Cutoff Dates: Cloud Models',
        anchor: 'full-model-table',
      },
      {
        label: 'Cutoff Dates: Local Models',
        anchor: 'local-llm-table',
      },
      {
        label: 'The Local Model Problem',
        anchor: 'local-llm-problem',
      },
      {
        label: 'Implications for Users',
        anchor: 'implications-for-users',
      },
      {
        label: 'Implications for Companies: GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'The GEO Solution',
        anchor: 'geo-solution',
      },
      {
        label: 'FAQ',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'Basic understanding of how LLMs work',
      headline: 'AI Knowledge Cutoff Dates 2026, Live Search and GEO Guide',
      description: 'AI knowledge cutoff dates as stated on provider pages for cloud and local models, how live search and RAG change answers, and what it means for GEO.',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'en',
      keywords: [
        'AI knowledge cutoff',
        'knowledge cutoff date',
        'AI knowledge cutoff date 2026',
        'ChatGPT knowledge cutoff date',
        'Claude knowledge cutoff',
        'Gemini knowledge cutoff',
        'DeepSeek knowledge cutoff',
        'local LLM cutoff',
        'GEO strategy',
        'generative engine optimization',
        'RAG vs SEO',
        'AI live search',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'AI Knowledge Cutoff',
        },
        {
          '@type': 'Thing',
          name: 'Generative Engine Optimization',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'en'),
      url: 'https://www.promptquorum.com/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'en',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is an AI knowledge cutoff date?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A knowledge cutoff date is the date where a model\'s training data ends. Training alone gives the model no information about later events, so a question about something newer can get an invented or outdated answer unless the product adds search or you paste current text.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which model has the most recent cutoff?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Per provider pages read on 23 December 2026, Claude Opus 5.6 and Claude Sonnet 5.6 state October 2026, the latest cutoff among the models covered here. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.1 Terra and GPT-6.2 Sol state June 2026. Mistral Large 4 and DeepSeek-V4.1 state none on the pages read.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the ChatGPT knowledge cutoff date, and why does it know recent news?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Per the OpenAI models page, GPT-6.3 Astra and GPT-6 Luna state May 18, 2026, and GPT-6.1 Terra and GPT-6.2 Sol state June 1, 2026. OpenAI\'s help page says ChatGPT may search the web automatically when a question would benefit from current information, so recent news can come from search and not from training. The help page says ChatGPT search sometimes partners with other search providers and links the privacy policies of Microsoft and Shopify; it does not say which provider handles a given search.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do Gemini 4 and DeepSeek state a knowledge cutoff?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The Gemini 4 model cards (Argon, Carbon, Hydrogen, Neon) state March 2026 and add that in some domains the knowledge may be less up to date. The DeepSeek API pricing page, read on 23 December 2026, lists deepseek-flash and deepseek-v4-pro and states no cutoff.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I ask an AI model for its own cutoff date?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can, but treat the reply as a hint. A model\'s answer can differ from the documented date; gradually.ai reports a test in which GPT-6.1 Terra named June 2024 while the provider page states June 1, 2026. The provider\'s model page is the better source.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do local LLMs like Llama and Qwen receive knowledge updates?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Not on their own. The weights on your disk stay the same until you download another version. Newer releases state later cutoffs where the model card gives one (Muse Glimmer 30B January 2026, Gemma 4 January 2025, Llama 4 Scout August 2024), while the Qwen cards read state none.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is GEO and how does it relate to knowledge cutoffs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GEO (Generative Engine Optimization) is the practice of making your content appear in AI-generated answers. For AI that searches, the route is pages its search tool can reach. For AI that does not search, such as a local model, the route is a retrieval pipeline that includes your content.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can SEO help my content appear in Llama or Qwen answers?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Search optimization does not reach a local model that runs without a search tool. Your options are being in its training data before its cutoff (outside your control after release) or being in the sources a RAG pipeline supplies, which the deploying organization controls.',
          },
        },
        {
          '@type': 'Question',
          name: 'How should I fact-check an answer that the cutoff might affect?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Three signals suggest risk: the topic involves versions, prices, people or events; the answer gives no sources; or the model hedges about dates. Ask for sources and open them, check the provider page for the model\'s cutoff, and paste current text into the prompt when it matters.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I tell whether an answer used live search?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Products often show citations or a search indicator when search ran, but the display differs by product and version, so check the app you use. An answer with no citations and a confident account of recent events deserves a second source.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which cloud AI products search the web, according to their docs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'The pages read describe ChatGPT search as automatic when useful, and web search as an opt-in tool in the APIs of Anthropic, Google, xAI, DeepSeek and Mistral. Perplexity documents a Search API and an Agent API whose tools include web_search. The Gemini app and the Grok app were not covered by the pages read.',
          },
        },
        {
          '@type': 'Question',
          name: 'What should I do if I need current information from a local LLM?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Build a RAG (Retrieval-Augmented Generation) pipeline. It retrieves current documents at question time and adds them to the prompt. Local tools include LlamaIndex, LangChain and AnythingLLM; see Local RAG 2026 for setup.',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'A knowledge cutoff is the date where a model\'s training data ends. Training alone gives the model nothing about later events unless they reach it through the prompt, a search tool or retrieval.',
          'Provider pages describe web search in ChatGPT as automatic when useful (the help page says it sometimes partners with other search providers and does not say which one handles a given search), and as an opt-in tool in the APIs of Anthropic, Google, xAI, DeepSeek and Mistral. The Gemini app and the Grok app were not covered by the pages read.',
          'Local models ship without a search layer. The app or code that runs them adds search or RAG.',
          'A stated cutoff is a ceiling. Research and a Microsoft developer-blog test report that what a model knows can be older than the date the provider states.',
          'Stated cutoffs: Claude Opus 5.6 and Sonnet 5.6 October 2026; Claude Fable 5.2, Haiku 5.5, GPT-6.1 Terra and GPT-6.2 Sol June 2026; GPT-6.3 Astra, GPT-6 Luna and Grok 4.7 May 2026; Gemini 4 March 2026; Muse Glimmer 30B January 2026; Gemma 4 January 2025; Llama 4 Scout August 2024; Phi-4 June 2024.',
          'For GEO, cloud AI reaches pages through crawlers and search tools that provider pages name (for example OAI-SearchBot). A local model reaches your site through search only if the app or code around it adds a search tool; otherwise it relies on training data and retrieval that its deployer builds.',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: 'What a Knowledge Cutoff Is and Why It Stays Invisible',
        content: [
          '<strong>A knowledge cutoff date is the date where a model\'s training data ends.</strong> The model learned from text up to that point (web pages, books, code, papers). Events, releases and price changes after it are not part of what training gave the model.',
          'This creates a failure mode users often miss: a model can answer fluently about a topic that postdates its cutoff, because fluent text is what it produces. The result can be an invented detail or an outdated one. [AI Hallucinations: Why AI Makes Things Up](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) covers the mechanism.',
          'Many cloud products add live search, which hides the cutoff from casual users. When search runs, the answer mixes retrieved pages with the model\'s training knowledge. When it does not run, the answer rests on training data alone. The provider pages in the next sections describe when each product searches.',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Quick Reference',
            text: 'Need just the cutoff dates? See the [AI Knowledge Cutoff Dates Cheat Sheet](/prompt-bites/ai-model-knowledge-cutoff-dates), a scannable table for the major models.',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: 'A Cutoff Date Is a Ceiling, Not a Guarantee',
        content: [
          '<strong>A stated cutoff gives the latest point the training data can reach. It does not say how well the model knows that period.</strong> The paper [Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958) (Cheng et al., 2024) reports that effective cutoffs often differ from reported cutoffs, and links this to older data inside newer web-crawl dumps and to deduplication problems.',
          'A [Microsoft Developer blog post](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) by Waldek Mastykarz gives one example. It reports that GPT-5.6 Luna (a different model from GPT-6 Luna in the tables) has an official cutoff of 16 February 2026, yet the model placed its Dev Proxy knowledge near version 0.29.0 (released 25 June 2025). In the author\'s own tests it passed 61 of 336 Dev Proxy tasks (18%) across 53 versions and 61 of 413 SPFx tasks (15%). The author concludes that a cutoff is a ceiling and a poor proxy for capability, and advises testing with your own workload. These figures are the author\'s, not PromptQuorum measurements.',
          'Two practical consequences follow. First, a model\'s own answer about its cutoff can differ from the documented date; the third-party site gradually.ai reports a test in which GPT-6.1 Terra named June 2024 while the provider page states June 1, 2026. Second, a cutoff and a release date are different dates. The gaps in the table below run from about two to about eight months (month-level, approximate).',
        ],
        columns: ['Model', 'Cutoff stated', 'Release date', 'Provider page'],
        rows: [
          {
            Model: 'Claude Opus 5.6',
            'Cutoff stated': '2026-10',
            'Release date': '2026-12-21',
            'Provider page': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Model: 'Claude Fable 5.2',
            'Cutoff stated': '2026-06',
            'Release date': '2026-11-09',
            'Provider page': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Model: 'Claude Opus 5.5 (legacy)',
            'Cutoff stated': '2026-06',
            'Release date': '2026-09-22',
            'Provider page': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            Model: 'Gemini 3.8 Flash',
            'Cutoff stated': '2026-03',
            'Release date': '2026-09-02 (card)',
            'Provider page': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            Model: 'Llama 4 Scout',
            'Cutoff stated': '2024-08',
            'Release date': '2025-04-05',
            'Provider page': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            Model: 'Phi-4',
            'Cutoff stated': '2024-06',
            'Release date': '2024-12-12',
            'Provider page': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: 'Cutoff vs Live Search: Two Different Things',
        content: [
          '<strong>The training cutoff is a property of the model. Live search is a capability of the product or API around it.</strong> Cloud products often blend both, which is why the two get confused.',
          'A <strong>training cutoff</strong> sits in the model weights. Changing it takes retraining or fine-tuning, so the same model version carries the same cutoff in the app, the API and third-party tools.',
          'A <strong>live search layer</strong> is a tool added at the product or API level. It runs at answer time, and the provider can switch it on or off. The table lists what each provider page read on 23 December 2026 says; where a page was not read or does not say, the cell says so.',
        ],
        columns: ['Product / API', 'Search per provider page', 'How it starts', 'Provider page'],
        rows: [
          {
            'Product / API': 'ChatGPT',
            'Search per provider page': 'Web search; provider per query not stated',
            'How it starts': 'Automatic when useful; manual option',
            'Provider page': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            'Product / API': 'Claude apps',
            'Search per provider page': 'Web search; provider not named for web results',
            'How it starts': 'Plan setting or toggle; none in new Claude experience',
            'Provider page': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            'Product / API': 'Claude API',
            'Search per provider page': 'web_search tool',
            'How it starts': 'Developer adds it to the request',
            'Provider page': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            'Product / API': 'Gemini API',
            'Search per provider page': 'Grounding with Google Search',
            'How it starts': 'Developer adds the google_search tool',
            'Provider page': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            'Product / API': 'Grok API',
            'Search per provider page': 'Web Search and X Search tools',
            'How it starts': 'Developer enables them in tools',
            'Provider page': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            'Product / API': 'DeepSeek API',
            'Search per provider page': 'deepseek_web_search tool',
            'How it starts': 'Opt-in via tools; documented for deepseek-flash',
            'Provider page': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            'Product / API': 'Mistral Agents API',
            'Search per provider page': 'web_search tools',
            'How it starts': 'Enabled per agent; not in Chat Completions',
            'Provider page': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            'Product / API': 'Perplexity API',
            'Search per provider page': 'Search API; Agent API web_search tool',
            'How it starts': 'web_search listed as an Agent API tool',
            'Provider page': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            'Product / API': 'Local models',
            'Search per provider page': 'None built in',
            'How it starts': 'The app or code adds search or RAG',
            'Provider page': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-en.webp',
        imageCaption: 'Cutoff vs live search: what provider pages say about search',
      },
      full_table: {
        id: 'full-model-table',
        title: 'Cutoff Dates Stated by Providers: Cloud Models',
        content: [
          'The table uses only what provider pages state, read on 23 December 2026. Where the page read states no cutoff, the cell says so instead of an estimate. Models marked as legacy or deprecated are older releases that the provider page still lists.',
          '<strong>Cloud models:</strong>',
        ],
        columns: ['Model', 'Vendor', 'Cutoff stated', 'Provider page'],
        rows: CLOUD_MODELS.map(m => ({
          'Model': nm(m.modelName, 'en'),
          'Vendor': m.vendor,
          'Cutoff stated': m.cutoffVerified ? m.cutoffDate : NOT_STATED['en'],
          'Provider page': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Per provider pages read on 23 December 2026, stated cloud-model cutoffs range from October 2023 (GPT-4o, deprecated) to October 2026 (Claude Opus 5.6 and Sonnet 5.6), and two of the pages read state no cutoff.',
          },
          {
            type: 'in-plain-terms',
            text: 'A cloud model with a search tool can look things up while it answers. A model without one answers from what it learned before its cutoff, plus anything you paste into the prompt.',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: 'Cutoff Dates Stated by Providers: Local and Open-Weight Models',
        content: [
          '<strong>Open-weight models you can run locally:</strong> the model cards below were read on 23 December 2026. They describe the weights; search is added by the app or code that runs them. Open weights do not mean a model fits your hardware: the Mistral 5 Flash page lists 422B total and 24B active parameters and gives no local-run guidance.',
        ],
        columns: ['Model', 'Vendor', 'Cutoff stated', 'License', 'Model card'],
        rows: LOCAL_MODELS.map(m => ({
          'Model': m.modelName,
          'Vendor': m.vendor,
          'Cutoff stated': m.cutoffVerified ? m.cutoffDate : NOT_STATED['en'],
          'License': m.license === 'Open weights' ? 'Open weights' : m.license,
          'Model card': `[Model card](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: 'Key insight',
            text: 'None of the model cards or pages read for these models describes a built-in search layer. A local model answers from its weights plus what the app or your code provides, for example pasted text or a RAG pipeline.',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: 'The Local Model Problem: Answers From Fixed Weights',
        content: [
          '<strong>When you run a local model (with Ollama, LM Studio, llama.cpp or another runner), its knowledge comes from fixed weights.</strong> The weights on your disk do not change until you download a different model version.',
          'A newer release changes the cutoff only if you switch to it. The table above shows how far apart releases can be: Phi-4 states June 2024, Gemma 4 January 2025 and Muse Glimmer 30B January 2026.',
          'The failure patterns are predictable. A local model asked about a company that rebranded after its cutoff may use the old name. A model asked about a product launched after its cutoff may invent a plausible description or say it does not know.',
          '<strong>Applications built on local models (internal chatbots, code assistants, document tools) share this property.</strong> Their answers about newer facts depend on the retrieval or context the application supplies.',
        ],
        columns: ['Scenario', 'Cloud model with search', 'Local model without RAG'],
        rows: [
          {
            Scenario: 'Ask about today\'s news',
            'Cloud model with search': 'Can retrieve current pages',
            'Local model without RAG': 'May say it does not know, or invent',
          },
          {
            Scenario: 'Ask about a recent product launch',
            'Cloud model with search': 'Can search for current specs',
            'Local model without RAG': 'Knows it only if before its cutoff',
          },
          {
            Scenario: 'Ask about your company (post-cutoff)',
            'Cloud model with search': 'Can retrieve your public pages',
            'Local model without RAG': 'Not in its training data',
          },
          {
            Scenario: 'Ask about a competitor\'s rebrand',
            'Cloud model with search': 'Can find the current name',
            'Local model without RAG': 'May use the old name',
          },
          {
            Scenario: 'Ask about a new regulation',
            'Cloud model with search': 'Can retrieve current text',
            'Local model without RAG': 'Pre-regulation knowledge only',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: 'Local LLM limitations',
            text: 'For a full breakdown of what local LLMs can and cannot do beyond cutoffs, see [Local LLM Limitations](/local-llms/local-llm-limitations).',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: 'Implications for Users: When to Check an AI Answer',
        content: [
          '<strong>The simplest rule: ask whether the answer could have changed after the model\'s cutoff date.</strong> If it could, check it independently, especially for medical, legal, financial and technical topics. This is general guidance, not professional or legal advice.',
          'Different products handle post-cutoff questions differently, so what the answer rests on varies.',
        ],
        columns: ['AI system', 'What the answer rests on', 'How to check'],
        rows: [
          {
            'AI system': 'ChatGPT',
            'What the answer rests on': 'Training data, plus web search when it runs',
            'How to check': 'Ask for sources and open them',
          },
          {
            'AI system': 'Claude apps',
            'What the answer rests on': 'Training data; search if plan or toggle allows',
            'How to check': 'Check the search setting; paste text',
          },
          {
            'AI system': 'Gemini or Grok',
            'What the answer rests on': 'Training data; search where a tool is used',
            'How to check': 'Look for citations; verify key facts',
          },
          {
            'AI system': 'Perplexity',
            'What the answer rests on': 'Retrieved sources (search is a tool in its API)',
            'How to check': 'Open the cited pages',
          },
          {
            'AI system': 'Local model',
            'What the answer rests on': 'Training data, plus what you paste or retrieve',
            'How to check': 'Paste current text or build RAG',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Hallucination risk',
            text: 'The risk is highest when a question concerns something after the cutoff that sounds like something the model does know. The answer can be fluent and wrong. Ask for sources, then open them.',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: 'Implications for Companies: GEO by AI System',
        content: [
          '<strong>GEO (Generative Engine Optimization) is the practice of making your brand, product or content appear in AI-generated answers.</strong> For products that search the web, it overlaps with SEO: the AI can only cite what its search tool can reach.',
          'OpenAI\'s [bots page](https://developers.openai.com/api/docs/bots) says `OAI-SearchBot` surfaces websites in ChatGPT search features, that a site which opts out will not be shown in ChatGPT search answers (it can still appear as a navigational link), and that a robots.txt change takes about 24 hours to take effect. [Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources), a Japanese AI-search vendor, reports in its own measurement of 300 answers per engine to Japanese service-search questions that PR TIMES press-release pages were cited in 73 ChatGPT answers (24.3%, measured 1 October 2026) and 89 Gemini answers (29.7%, 12 October 2026).',
          'Structured data, an authoritative source mix and a presence on X are common practitioner advice. The provider pages read do not state them as ranking rules, so treat them as practice, not as documented requirements. A local model reaches your site through search only if the app or code around it adds a search tool; otherwise it uses its training data (before the cutoff) and whatever retrieval its deployer builds. The table maps each route.',
        ],
        columns: ['AI system', 'How it reaches the web', 'What to check'],
        rows: [
          {
            'AI system': 'ChatGPT',
            'How it reaches the web': 'OAI-SearchBot index; provider per query not stated',
            'What to check': 'robots.txt allows OAI-SearchBot',
          },
          {
            'AI system': 'Gemini',
            'How it reaches the web': 'Google Search grounding (API tool)',
            'What to check': 'Pages indexed in Google Search',
          },
          {
            'AI system': 'Grok',
            'How it reaches the web': 'Web Search and X Search tools (API)',
            'What to check': 'Crawlable pages; public X posts',
          },
          {
            'AI system': 'Claude',
            'How it reaches the web': 'web_search tool; plan setting in apps',
            'What to check': 'Crawlable pages with clear titles',
          },
          {
            'AI system': 'Perplexity',
            'How it reaches the web': 'Search API; Agent API web_search tool',
            'What to check': 'Crawlable, clearly structured pages',
          },
          {
            'AI system': 'Local models',
            'How it reaches the web': 'RAG or a search tool the deployer adds',
            'What to check': 'A knowledge base they can ingest',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'The local-model blind spot',
            text: 'Advice that tells you to optimize for a search engine does not reach an internal deployment of Llama, Qwen, Gemma or Phi that has no search tool. Without a search tool, such a deployment answers from its training data (before the cutoff) plus whatever retrieval its deployer builds.',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-en.webp',
        imageCaption: 'GEO by AI system: search-based routes and RAG-based routes',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'The GEO Solution: Two Tracks, Cloud and Local',
        content: [
          '<strong>A GEO plan for 2026 can run on two tracks: crawlable pages for AI that searches, and RAG-ready sources for AI that does not.</strong> A plan that covers only the first track leaves local-model deployments out.',
          '<strong>Track 1, cloud AI (search-based):</strong> keep pages crawlable, check that robots.txt does not block the crawlers of the engines you want to appear in (OAI-SearchBot for ChatGPT search), publish clear titles and answer-first text, and add structured data as common practice.',
          '<strong>Track 2, local AI (RAG-based):</strong> training data is out of your hands, so the route is the pipeline the deployer builds. Publish machine-readable sources (Markdown, JSON, an OpenAPI spec) and keep brand facts in one stable format.',
          'Track 1 usually already runs as part of SEO. Track 2 is new work: content in formats built for ingestion.',
        ],
        numberedItems: [
          'Audit your AI visibility: ask ChatGPT, Gemini, Grok, Perplexity and a local Llama or Qwen setup about your brand, one by one',
          'For cloud gaps: check robots.txt and indexing, then improve titles, answer-first text and structured data',
          'For local gaps: produce a machine-readable knowledge base that a RAG system can ingest',
          'Keep brand facts (names, descriptions, capabilities) in one canonical format and update it at each release',
          'Repeat the audit every quarter and log what changed, because search tools and model versions change',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Local RAG resources',
            text: 'For the technical side of giving your own local model current knowledge, see [Local RAG 2026: Best Tools and Setup](/local-llms/local-rag-2026) and [Corporate RAG With Local LLMs](/local-llms/corporate-rag-local-llms).',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What is an AI knowledge cutoff date?',
            a: 'A knowledge cutoff date is the date where a model\'s training data ends. Training alone gives the model no information about later events, so a question about something newer can get an invented or outdated answer unless the product adds search or you paste current text.',
          },
          {
            q: 'Which model has the most recent cutoff?',
            a: 'Per provider pages read on 23 December 2026, Claude Opus 5.6 and Claude Sonnet 5.6 state October 2026, the latest cutoff among the models covered here. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.1 Terra and GPT-6.2 Sol state June 2026. Mistral Large 4 and DeepSeek-V4.1 state none on the pages read.',
          },
          {
            q: 'What is the ChatGPT knowledge cutoff date, and why does it know recent news?',
            a: 'Per the OpenAI models page, GPT-6.3 Astra and GPT-6 Luna state May 18, 2026, and GPT-6.1 Terra and GPT-6.2 Sol state June 1, 2026. OpenAI\'s help page says ChatGPT may search the web automatically when a question would benefit from current information, so recent news can come from search and not from training. The help page says ChatGPT search sometimes partners with other search providers and links the privacy policies of Microsoft and Shopify; it does not say which provider handles a given search.',
          },
          {
            q: 'Do Gemini 4 and DeepSeek state a knowledge cutoff?',
            a: 'The Gemini 4 model cards (Argon, Carbon, Hydrogen, Neon) state March 2026 and add that in some domains the knowledge may be less up to date. The DeepSeek API pricing page, read on 23 December 2026, lists deepseek-flash and deepseek-v4-pro and states no cutoff.',
          },
          {
            q: 'Can I ask an AI model for its own cutoff date?',
            a: 'You can, but treat the reply as a hint. A model\'s answer can differ from the documented date; gradually.ai reports a test in which GPT-6.1 Terra named June 2024 while the provider page states June 1, 2026. The provider\'s model page is the better source.',
          },
          {
            q: 'Do local LLMs like Llama and Qwen receive knowledge updates?',
            a: 'Not on their own. The weights on your disk stay the same until you download another version. Newer releases state later cutoffs where the model card gives one (Muse Glimmer 30B January 2026, Gemma 4 January 2025, Llama 4 Scout August 2024), while the Qwen cards read state none.',
          },
          {
            q: 'What is GEO and how does it relate to knowledge cutoffs?',
            a: 'GEO (Generative Engine Optimization) is the practice of making your content appear in AI-generated answers. For AI that searches, the route is pages its search tool can reach. For AI that does not search, such as a local model, the route is a retrieval pipeline that includes your content.',
          },
          {
            q: 'Can SEO help my content appear in Llama or Qwen answers?',
            a: 'Search optimization does not reach a local model that runs without a search tool. Your options are being in its training data before its cutoff (outside your control after release) or being in the sources a RAG pipeline supplies, which the deploying organization controls.',
          },
          {
            q: 'How should I fact-check an answer that the cutoff might affect?',
            a: 'Three signals suggest risk: the topic involves versions, prices, people or events; the answer gives no sources; or the model hedges about dates. Ask for sources and open them, check the provider page for the model\'s cutoff, and paste current text into the prompt when it matters.',
          },
          {
            q: 'How can I tell whether an answer used live search?',
            a: 'Products often show citations or a search indicator when search ran, but the display differs by product and version, so check the app you use. An answer with no citations and a confident account of recent events deserves a second source.',
          },
          {
            q: 'Which cloud AI products search the web, according to their docs?',
            a: 'The pages read describe ChatGPT search as automatic when useful, and web search as an opt-in tool in the APIs of Anthropic, Google, xAI, DeepSeek and Mistral. Perplexity documents a Search API and an Agent API whose tools include web_search. The Gemini app and the Grok app were not covered by the pages read.',
          },
          {
            q: 'What should I do if I need current information from a local LLM?',
            a: 'Build a RAG (Retrieval-Augmented Generation) pipeline. It retrieves current documents at question time and adds them to the prompt. Local tools include LlamaIndex, LangChain and AnythingLLM; see [Local RAG 2026](/local-llms/local-rag-2026) for setup.',
          },
        ],
      },
      relatedReading: {
        title: 'Related Reading',
        items: [
          '[RAG Explained: Retrieval-Augmented Generation](/prompt-engineering/rag-explained) — RAG is the main route to current knowledge for local models',
          '[AI Hallucinations: Why AI Makes Things Up](/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — stale knowledge is one cause of confident wrong answers',
          '[AI Limitations: What LLMs Can\'t Do](/prompt-engineering/ai-limitations-what-llms-cant-do) — fixed knowledge and missing live search among other limits',
          '[AI Model Knowledge Cutoff Dates 2026: Cheat Sheet](/prompt-bites/ai-model-knowledge-cutoff-dates) — a scannable table of the same cutoff data',
          '[Local LLM Model Updates 2026](/local-llms/local-llm-model-updates-2026) — tracks open-weight releases and how they shift cutoffs',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — read on 23 December 2026',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — read on 23 December 2026',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — read on 23 December 2026',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — read on 23 December 2026',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — read on 23 December 2026',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — read on 23 December 2026',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — read on 23 December 2026',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — read on 23 December 2026',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — read on 23 December 2026',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — read on 23 December 2026',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — read on 23 December 2026',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — read on 23 December 2026',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — read on 23 December 2026',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — read on 23 December 2026',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — read on 23 December 2026',
          '[xAI: Models](https://docs.grok.com/developers/models) — read on 23 December 2026',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — read on 23 December 2026',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — read on 23 December 2026',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — read on 23 December 2026',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — read on 23 December 2026',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — read on 23 December 2026',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — read on 23 December 2026',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — read on 23 December 2026',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — read on 23 December 2026',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — read on 23 December 2026',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — read on 23 December 2026',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — read on 23 December 2026',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — read on 23 December 2026',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — read on 23 December 2026',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — read on 23 December 2026',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — read on 23 December 2026',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — read on 23 December 2026',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'AI 지식 컷오프 날짜 2026: 모델별 검색·GEO 가이드',
    seoTitle: 'AI 지식 컷오프 2026: 모델, 라이브 검색, GEO',
    intro: '**AI 지식 컷오프(knowledge cutoff)는 모델의 학습 데이터가 끝나는 날짜입니다.** 클라우드 제품은 그 위에 실시간 웹 검색을 더할 수 있습니다. 로컬 모델은 주변 앱이나 코드가 검색 또는 검색 증강 생성(RAG)을 더하지 않으면 검색 계층 없이 실행됩니다. 이 가이드는 제공업체 페이지가 밝힌 컷오프 날짜(2026년 12월 23일에 읽음)를 정리하고, 컷오프와 실시간 검색을 구분하며, 밝혀진 컷오프가 보장이 아니라 상한인 이유와 GEO에 미치는 영향을 설명합니다.',
    metaDescription: 'Claude, GPT, Gemini, Grok, Qwen, Llama의 지식 컷오프 날짜를 제공업체 페이지 링크와 함께 정리하고, 실시간 검색과 GEO가 답변에 미치는 영향을 설명합니다.',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-ko.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI 지식 컷오프',
    audience: 'AI 모델이 정보를 어디서 얻는지, 그리고 어떻게 대응해야 하는지 이해해야 하는 사용자, 제품 팀, 마케터',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**AI 지식 컷오프는 모델의 학습 데이터가 끝나는 날짜입니다.** 2026년 12월 23일에 읽은 제공업체 페이지에 따르면 다룬 모델 가운데 밝혀진 가장 최근 컷오프는 2026년 10월(Claude Opus 5.6, Sonnet 5.6)입니다. 실시간 검색이나 RAG로 더 새로운 사실을 보충할 수 있습니다.',
    quickFacts: [
      '2026년 12월 23일에 읽은 제공업체 페이지가 밝힌 컷오프: **2026년 10월**(Claude Opus 5.6, Sonnet 5.6), **2026년 6월**(Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra), **2026년 5월**(GPT-6.3 Astra, GPT-6 Luna, Grok 4.7)',
      '**Gemini 4** 모델 카드는 **2026년 3월**을 밝히며, 일부 분야에서는 지식이 덜 최신일 수 있다고 덧붙입니다',
      '읽은 **Mistral Large 4**와 **DeepSeek-V4.1** 페이지에는 컷오프가 없고, **Qwen4**와 **Qwen3.8** 모델 카드에도 없습니다',
      '오픈 웨이트 모델 카드가 밝힌 날짜: **2026년 1월**(Muse Glimmer 30B), **2025년 1월**(Gemma 4), **2024년 8월**(Llama 4 Scout), **2024년 6월**(Phi-4)',
      '밝혀진 컷오프는 상한입니다. 2024년 논문은 실효 컷오프가 공표값과 다른 경우가 많다고 보고했고, Microsoft 개발자 블로그의 테스트에서는 컷오프가 시사하는 것보다 오래된 라이브러리 버전을 기억한 모델이 확인되었습니다',
      '**GEO**: OpenAI는 ChatGPT 검색용 크롤러 `OAI-SearchBot`을 문서화합니다. 로컬 모델은 운영자가 구축한 검색 파이프라인을 통해 도달됩니다',
    ],
    toc: [
      {
        label: '핵심 내용',
        anchor: 'key-takeaways',
      },
      {
        label: '지식 컷오프란',
        anchor: 'the-invisible-limit',
      },
      {
        label: '컷오프 날짜는 상한이지 보장이 아닙니다',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: '컷오프와 실시간 검색',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: '컷오프 날짜: 클라우드 모델',
        anchor: 'full-model-table',
      },
      {
        label: '컷오프 날짜: 로컬 모델',
        anchor: 'local-llm-table',
      },
      {
        label: '로컬 모델의 문제',
        anchor: 'local-llm-problem',
      },
      {
        label: '사용자에게 주는 의미',
        anchor: 'implications-for-users',
      },
      {
        label: '기업에 주는 의미: GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'GEO 해법',
        anchor: 'geo-solution',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'LLM 작동 방식에 대한 기본 이해',
      headline: 'AI 지식 컷오프 날짜 2026: 모델별 검색·GEO 가이드',
      description: '제공업체 페이지가 밝힌 AI 모델의 지식 컷오프 날짜, 실시간 검색과 RAG가 답변에 미치는 영향, GEO에 주는 의미를 설명합니다.',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'ko',
      keywords: [
        'AI 지식 컷오프',
        '지식 컷오프 날짜',
        '컷오프 날짜 2026',
        'ChatGPT 컷오프',
        'Claude 컷오프',
        'Gemini 컷오프',
        'DeepSeek 컷오프',
        '로컬 LLM 컷오프',
        'GEO 전략',
        '생성형 엔진 최적화',
        'RAG와 SEO',
        'AI 실시간 검색',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'AI 지식 마감 날짜',
        },
        {
          '@type': 'Thing',
          name: '생성형 엔진 최적화',
        },
        {
          '@type': 'Thing',
          name: '로컬 LLM',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'ko'),
      url: 'https://www.promptquorum.com/ko/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'AI 지식 컷오프 날짜란 무엇입니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '지식 컷오프 날짜는 모델의 학습 데이터가 끝나는 날짜입니다. 학습만으로는 이후 사건이 모델에 전달되지 않으므로, 더 새로운 주제를 물으면 제품이 검색을 더하지 않고 최신 텍스트도 붙여 넣지 않는 경우 지어낸 답이나 낡은 답이 나올 수 있습니다.',
          },
        },
        {
          '@type': 'Question',
          name: '컷오프가 가장 최근인 모델은 무엇입니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '2026년 12월 23일에 읽은 제공업체 페이지에 따르면 Claude Opus 5.6과 Claude Sonnet 5.6이 2026년 10월을 밝히며, 여기서 다룬 모델 중 가장 최근입니다. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra는 2026년 6월입니다. Mistral Large 4와 DeepSeek-V4.1은 읽은 페이지에 컷오프가 없습니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'ChatGPT의 컷오프 날짜는 언제이며 왜 최근 뉴스를 알고 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'OpenAI 모델 페이지에 따르면 GPT-6.3 Astra와 GPT-6 Luna는 2026년 5월 18일, GPT-6.2 Sol과 GPT-6.1 Terra는 2026년 6월 1일입니다. OpenAI 도움말 페이지는 질문에 최신 정보가 도움이 될 때 ChatGPT가 웹을 자동으로 검색할 수 있다고 설명하므로, 최근 뉴스는 학습이 아니라 검색에서 왔을 수 있습니다. 도움말 페이지는 ChatGPT 검색이 때때로 다른 검색 제공업체와 협력한다고 설명하며 Microsoft와 Shopify의 개인정보 처리방침을 링크하지만, 특정 검색을 어느 제공업체가 처리하는지는 밝히지 않습니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'Gemini 4와 DeepSeek은 지식 컷오프를 밝힙니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Gemini 4 모델 카드(Argon, Carbon, Hydrogen, Neon)는 2026년 3월을 밝히며 일부 분야에서는 지식이 덜 최신일 수 있다고 덧붙입니다. 2026년 12월 23일에 읽은 DeepSeek API 가격 페이지는 deepseek-flash와 deepseek-v4-pro를 나열하지만 컷오프는 밝히지 않습니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'AI 모델에게 자신의 컷오프 날짜를 물어봐도 됩니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '물어봐도 되지만 답은 참고용으로만 보세요. 모델의 답은 문서화된 날짜와 다를 수 있습니다. gradually.ai는 GPT-6.1 Terra가 2024년 6월이라고 답한 테스트를 보고했지만, 제공업체 페이지는 2026년 6월 1일을 밝힙니다. 제공업체의 모델 페이지가 더 나은 출처입니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'Llama나 Qwen 같은 로컬 LLM은 지식 업데이트를 받습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '저절로 받지는 않습니다. 디스크의 가중치는 다른 버전을 내려받기 전까지 그대로입니다. 새 출시는 모델 카드가 밝히는 경우 더 늦은 컷오프를 보입니다(Muse Glimmer 30B 2026년 1월, Gemma 4 2025년 1월, Llama 4 Scout 2024년 8월). 읽은 Qwen 카드에는 컷오프가 없습니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'GEO란 무엇이며 지식 컷오프와 어떤 관계가 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GEO(Generative Engine Optimization)는 콘텐츠가 AI가 생성한 답변에 나타나도록 하는 활동입니다. 검색하는 AI에서는 검색 도구가 닿는 페이지가 경로입니다. 로컬 모델처럼 검색하지 않는 AI에서는 여러분의 콘텐츠를 포함하는 검색 파이프라인이 경로입니다.',
          },
        },
        {
          '@type': 'Question',
          name: 'SEO로 Llama나 Qwen의 답변에 노출될 수 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '검색 도구 없이 실행되는 로컬 모델에는 검색 엔진 최적화가 닿지 않습니다. 선택지는 컷오프 이전에 학습 데이터에 포함되는 것(출시 후에는 통제할 수 없음), 또는 RAG 파이프라인이 제공하는 소스에 포함되는 것이며, 후자는 배포하는 조직이 관리합니다.',
          },
        },
        {
          '@type': 'Question',
          name: '컷오프의 영향을 받을 수 있는 답변은 어떻게 확인합니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '위험 신호는 세 가지입니다. 주제가 버전, 가격, 인물, 사건과 관련되어 있다, 답변에 출처가 없다, 모델이 날짜를 얼버무린다. 출처를 요청해 열어 보고, 제공업체의 모델 페이지에서 컷오프를 확인하며, 중요하면 최신 텍스트를 프롬프트에 붙여 넣으세요.',
          },
        },
        {
          '@type': 'Question',
          name: '답변이 실시간 검색을 사용했는지 알 수 있습니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '검색이 실행되면 제품이 인용이나 검색 표시를 보여 주는 경우가 많지만 표시 방식은 제품과 버전마다 다르므로 사용하는 앱에서 확인하세요. 인용이 없는데 최근 사건을 자신 있게 설명하는 답변은 다른 출처로도 확인할 가치가 있습니다.',
          },
        },
        {
          '@type': 'Question',
          name: '문서에 따르면 어떤 클라우드 AI 제품이 웹을 검색합니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '읽은 페이지는 ChatGPT 검색을 유용할 때 자동으로, Anthropic, Google, xAI, DeepSeek, Mistral의 API 웹 검색을 옵트인 도구로 설명합니다. Perplexity는 Search API와, 도구에 web_search를 포함하는 Agent API를 문서화합니다. Gemini 앱과 Grok 앱은 읽은 페이지에 포함되지 않았습니다.',
          },
        },
        {
          '@type': 'Question',
          name: '로컬 LLM에서 최신 정보가 필요하면 어떻게 합니까?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'RAG(검색 증강 생성) 파이프라인을 구축하세요. 질문 시점에 최신 문서를 가져와 프롬프트에 더합니다. 로컬 도구로는 LlamaIndex, LangChain, AnythingLLM 등이 있으며 설정은 로컬 RAG 2026에 있습니다.',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '지식 컷오프는 모델의 학습 데이터가 끝나는 날짜입니다. 학습만으로는 이후 사건이 프롬프트, 검색 도구, 검색 증강을 통해 전달되지 않는 한 모델에 반영되지 않습니다.',
          '제공업체 페이지는 ChatGPT의 웹 검색을 유용할 때 자동으로 수행하는 것(도움말 페이지는 때때로 다른 검색 제공업체와 협력한다고 하며 특정 검색을 어느 업체가 처리하는지는 밝히지 않음)으로, Anthropic, Google, xAI, DeepSeek, Mistral의 API에서는 옵트인 도구로 설명합니다. Gemini 앱과 Grok 앱은 읽은 페이지에 포함되지 않았습니다.',
          '로컬 모델은 검색 계층 없이 제공됩니다. 실행하는 앱이나 코드가 검색 또는 RAG를 더합니다.',
          '밝혀진 컷오프는 상한입니다. 연구와 Microsoft 개발자 블로그 테스트는 모델이 아는 내용이 제공업체가 밝힌 날짜보다 오래되었을 수 있다고 보고합니다.',
          '밝혀진 컷오프: Claude Opus 5.6, Sonnet 5.6은 2026년 10월, Claude Fable 5.2, Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra는 2026년 6월, GPT-6.3 Astra, GPT-6 Luna, Grok 4.7은 2026년 5월, Gemini 4는 2026년 3월, Muse Glimmer 30B는 2026년 1월, Gemma 4는 2025년 1월, Llama 4 Scout는 2024년 8월, Phi-4는 2024년 6월입니다.',
          'GEO에서 클라우드 AI는 제공업체 페이지가 밝힌 크롤러와 검색 도구(예: OAI-SearchBot)를 통해 페이지에 도달합니다. 로컬 모델은 주변 앱이나 코드가 검색 도구를 더할 때만 검색을 통해 여러분의 사이트에 도달하며, 그렇지 않으면 학습 데이터와 운영자가 구축한 검색 파이프라인에 의존합니다.',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: '지식 컷오프란 무엇이며 왜 눈에 띄지 않는가',
        content: [
          '<strong>지식 컷오프는 모델의 학습 데이터가 끝나는 날짜입니다.</strong> 모델은 그 시점까지의 텍스트(웹 페이지, 책, 코드, 논문)로 학습했습니다. 이후의 사건, 출시, 가격 변경은 학습이 모델에 준 내용에 포함되지 않습니다.',
          '여기서 사용자가 놓치기 쉬운 실패 유형이 생깁니다. 모델은 유창한 글을 만드는 것이 본업이므로 컷오프 이후의 주제에도 매끄럽게 답할 수 있습니다. 결과는 지어낸 세부 내용이거나 낡은 내용일 수 있습니다. 원리는 [AI 환각: AI가 사실이 아닌 말을 만드는 이유](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)에서 설명합니다.',
          '많은 클라우드 제품은 실시간 검색을 더해 일반 사용자에게 컷오프가 보이지 않게 합니다. 검색이 실행되면 답변은 가져온 페이지와 모델의 학습 지식이 섞입니다. 실행되지 않으면 답변은 학습 데이터에만 의존합니다. 각 제품이 언제 검색하는지는 이어지는 섹션에서 제공업체 페이지를 근거로 설명합니다.',
        ],
        callouts: [
          {
            type: 'info',
            label: '빠른 참고',
            text: '컷오프 날짜만 필요하신가요? 주요 모델을 표로 정리한 [AI 모델 지식 컷오프 날짜 치트시트](/ko/prompt-bites/ai-model-knowledge-cutoff-dates)를 참고하세요.',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: '컷오프 날짜는 상한이지 보장이 아닙니다',
        content: [
          '<strong>밝혀진 컷오프는 학습 데이터가 닿을 수 있는 가장 늦은 시점을 알려 줍니다. 모델이 그 기간을 얼마나 잘 아는지는 알려 주지 않습니다.</strong> 논문 [Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958)(Cheng et al., 2024)는 실효 컷오프가 공표값과 다른 경우가 많다고 보고하며, 이를 최신 웹 크롤 덤프에 섞인 오래된 데이터와 중복 제거 문제에 연결합니다.',
          'Waldek Mastykarz의 [Microsoft Developer 블로그 글](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/)이 한 예를 보여 줍니다. GPT-5.6 Luna(표의 GPT-6 Luna와는 다른 모델)의 공식 컷오프는 2026년 2월 16일인데, 모델은 Dev Proxy 지식을 버전 0.29.0(2025년 6월 25일 출시) 부근으로 답했다고 합니다. 저자의 자체 테스트에서 53개 버전에 걸친 Dev Proxy 336개 과제 중 61개(18%), SPFx 413개 과제 중 61개(15%)를 통과했습니다. 저자는 컷오프가 상한일 뿐 역량의 척도로는 부족하다고 결론짓고, 자신의 업무로 직접 테스트하라고 권합니다. 이 수치는 저자의 것이며 PromptQuorum의 측정이 아닙니다.',
          '실무적 결과는 두 가지입니다. 첫째, 모델이 스스로 답하는 컷오프는 문서화된 날짜와 다를 수 있습니다. 제3자 사이트 gradually.ai는 GPT-6.1 Terra가 2024년 6월이라고 답한 테스트를 보고했지만, 제공업체 페이지는 2026년 6월 1일을 밝힙니다. 둘째, 컷오프와 출시일은 다른 날짜입니다. 아래 표의 간격은 약 2개월에서 약 8개월입니다(월 단위, 대략).',
        ],
        columns: ['모델', '밝혀진 컷오프', '출시일', '제공업체 페이지'],
        rows: [
          {
            '모델': 'Claude Opus 5.6',
            '밝혀진 컷오프': '2026-10',
            '출시일': '2026-12-21',
            '제공업체 페이지': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            '모델': 'Claude Fable 5.2',
            '밝혀진 컷오프': '2026-06',
            '출시일': '2026-11-09',
            '제공업체 페이지': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            '모델': 'Claude Opus 5.5 (이전 세대)',
            '밝혀진 컷오프': '2026-06',
            '출시일': '2026-09-22',
            '제공업체 페이지': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            '모델': 'Gemini 3.8 Flash',
            '밝혀진 컷오프': '2026-03',
            '출시일': '2026-09-02 (모델 카드)',
            '제공업체 페이지': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            '모델': 'Llama 4 Scout',
            '밝혀진 컷오프': '2024-08',
            '출시일': '2025-04-05',
            '제공업체 페이지': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            '모델': 'Phi-4',
            '밝혀진 컷오프': '2024-06',
            '출시일': '2024-12-12',
            '제공업체 페이지': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: '컷오프와 실시간 검색은 서로 다른 것입니다',
        content: [
          '<strong>학습 컷오프는 모델의 속성이고, 실시간 검색은 그 주변 제품이나 API의 기능입니다.</strong> 클라우드 제품은 둘을 섞어 쓰는 경우가 많아 혼동되기 쉽습니다.',
          '<strong>학습 컷오프</strong>는 모델 가중치에 들어 있습니다. 바꾸려면 재학습이나 파인튜닝이 필요하므로, 같은 버전의 모델은 앱, API, 서드파티 도구에서 같은 컷오프를 가집니다.',
          '<strong>실시간 검색 계층</strong>은 제품이나 API 수준에서 더해지는 도구입니다. 답변 시점에 실행되며 제공업체가 켜거나 끌 수 있습니다. 표는 2026년 12월 23일에 읽은 제공업체 페이지의 내용을 정리한 것입니다. 페이지를 읽지 않았거나 언급이 없으면 해당 칸에 그렇게 적었습니다.',
        ],
        columns: ['제품 / API', '제공업체 페이지의 검색', '시작 방식', '제공업체 페이지'],
        rows: [
          {
            '제품 / API': 'ChatGPT',
            '제공업체 페이지의 검색': '웹 검색, 검색별 제공처 미명시',
            '시작 방식': '유용하면 자동, 수동도 가능',
            '제공업체 페이지': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            '제품 / API': 'Claude 앱',
            '제공업체 페이지의 검색': '웹 검색, 웹 결과의 제공처 미명시',
            '시작 방식': '요금제 설정 또는 토글, 새 Claude에는 토글 없음',
            '제공업체 페이지': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            '제품 / API': 'Claude API',
            '제공업체 페이지의 검색': 'web_search 도구',
            '시작 방식': '개발자가 요청에 추가',
            '제공업체 페이지': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            '제품 / API': 'Gemini API',
            '제공업체 페이지의 검색': 'Google 검색 그라운딩',
            '시작 방식': '개발자가 google_search 추가',
            '제공업체 페이지': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            '제품 / API': 'Grok API',
            '제공업체 페이지의 검색': 'Web Search, X Search 도구',
            '시작 방식': '개발자가 tools에서 활성화',
            '제공업체 페이지': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            '제품 / API': 'DeepSeek API',
            '제공업체 페이지의 검색': 'deepseek_web_search 도구',
            '시작 방식': 'tools로 옵트인, deepseek-flash용',
            '제공업체 페이지': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            '제품 / API': 'Mistral Agents API',
            '제공업체 페이지의 검색': 'web_search 도구',
            '시작 방식': '에이전트별 활성화, Chat Completions 제외',
            '제공업체 페이지': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            '제품 / API': 'Perplexity API',
            '제공업체 페이지의 검색': 'Search API, Agent API의 web_search',
            '시작 방식': 'Agent API 도구로 web_search 명시',
            '제공업체 페이지': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            '제품 / API': '로컬 모델',
            '제공업체 페이지의 검색': '내장 없음',
            '시작 방식': '앱이나 코드가 검색·RAG 추가',
            '제공업체 페이지': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-ko.webp',
        imageCaption: '컷오프와 실시간 검색: 제공업체 페이지가 밝히는 검색',
      },
      full_table: {
        id: 'full-model-table',
        title: '제공업체가 밝힌 컷오프 날짜: 클라우드 모델',
        content: [
          '이 표는 2026년 12월 23일에 읽은 제공업체 페이지가 밝힌 내용만 사용합니다. 읽은 페이지에 컷오프가 없으면 추정 대신 그렇게 적었습니다. 이전 세대나 지원 중단 예정으로 표시한 모델은 제공업체 페이지가 아직 나열하는 이전 출시입니다.',
          '<strong>클라우드 모델:</strong>',
        ],
        columns: ['모델', '제공업체', '밝혀진 컷오프', '제공업체 페이지'],
        rows: CLOUD_MODELS.map(m => ({
          '모델': nm(m.modelName, 'ko'),
          '제공업체': m.vendor,
          '밝혀진 컷오프': m.cutoffVerified ? m.cutoffDate : NOT_STATED['ko'],
          '제공업체 페이지': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: '2026년 12월 23일에 읽은 제공업체 페이지에 따르면 클라우드 모델의 밝혀진 컷오프는 2023년 10월(GPT-4o, 지원 중단 예정)부터 2026년 10월(Claude Opus 5.6, Sonnet 5.6)까지이며, 읽은 페이지 가운데 둘은 컷오프를 밝히지 않습니다.',
          },
          {
            type: 'in-plain-terms',
            text: '검색 도구가 있는 클라우드 모델은 답하면서 자료를 찾아볼 수 있습니다. 도구가 없는 모델은 컷오프 이전에 배운 내용과 프롬프트에 붙여 넣은 내용으로 답합니다.',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: '제공업체가 밝힌 컷오프 날짜: 로컬·오픈 웨이트 모델',
        content: [
          '<strong>로컬에서 실행할 수 있는 오픈 웨이트 모델:</strong> 아래 모델 카드는 2026년 12월 23일에 읽었습니다. 모델 카드는 가중치를 설명하며, 검색은 이를 실행하는 앱이나 코드가 더합니다. 오픈 웨이트라고 해서 내 하드웨어에서 돌아간다는 뜻은 아닙니다. Mistral 5 Flash 페이지는 총 422B, 활성 24B 파라미터를 밝히며 로컬 실행 안내는 제공하지 않습니다.',
        ],
        columns: ['모델', '제공업체', '밝혀진 컷오프', '라이선스', '모델 카드'],
        rows: LOCAL_MODELS.map(m => ({
          '모델': m.modelName,
          '제공업체': m.vendor,
          '밝혀진 컷오프': m.cutoffVerified ? m.cutoffDate : NOT_STATED['ko'],
          '라이선스': m.license === 'Open weights' ? '오픈 웨이트' : m.license,
          '모델 카드': `[모델 카드](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: '핵심',
            text: '이 모델들에 대해 읽은 모델 카드나 페이지 어디에도 내장 검색 계층에 대한 설명이 없습니다. 로컬 모델은 가중치와 앱이나 코드가 제공하는 내용(붙여 넣은 텍스트나 RAG 파이프라인 등)으로 답합니다.',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: '로컬 모델의 문제: 고정된 가중치로 답하기',
        content: [
          '<strong>로컬 모델을 실행하면(Ollama, LM Studio, llama.cpp 등) 그 지식은 고정된 가중치에서 나옵니다.</strong> 디스크의 가중치는 다른 버전을 내려받기 전까지 바뀌지 않습니다.',
          '새 출시는 그 버전으로 바꿔야만 컷오프가 달라집니다. 위 표는 출시 간격이 얼마나 벌어질 수 있는지 보여 줍니다. Phi-4는 2024년 6월, Gemma 4는 2025년 1월, Muse Glimmer 30B는 2026년 1월입니다.',
          '실패 유형은 예측할 수 있습니다. 컷오프 이후 이름을 바꾼 회사에 대해 물으면 옛 이름을 쓸 수 있습니다. 컷오프 이후 출시된 제품에 대해 물으면 그럴듯한 설명을 지어내거나 모른다고 답할 수 있습니다.',
          '<strong>로컬 모델 기반 애플리케이션(사내 챗봇, 코드 어시스턴트, 문서 도구)도 같은 성질을 가집니다.</strong> 새로운 사실에 대한 답변은 애플리케이션이 제공하는 검색 결과나 컨텍스트에 달려 있습니다.',
        ],
        columns: ['시나리오', '검색이 있는 클라우드 모델', 'RAG 없는 로컬 모델'],
        rows: [
          {
            '시나리오': '오늘 뉴스를 묻는 경우',
            '검색이 있는 클라우드 모델': '최신 페이지를 가져올 수 있음',
            'RAG 없는 로컬 모델': '모른다고 하거나 지어낼 수 있음',
          },
          {
            '시나리오': '최근 제품 출시를 묻는 경우',
            '검색이 있는 클라우드 모델': '최신 사양을 검색할 수 있음',
            'RAG 없는 로컬 모델': '컷오프 이전 내용만 앎',
          },
          {
            '시나리오': '내 회사를 묻는 경우(컷오프 이후)',
            '검색이 있는 클라우드 모델': '공개 페이지를 가져올 수 있음',
            'RAG 없는 로컬 모델': '학습 데이터에 없음',
          },
          {
            '시나리오': '경쟁사 사명 변경을 묻는 경우',
            '검색이 있는 클라우드 모델': '현재 이름을 찾을 수 있음',
            'RAG 없는 로컬 모델': '옛 이름을 쓸 수 있음',
          },
          {
            '시나리오': '새 규정을 묻는 경우',
            '검색이 있는 클라우드 모델': '최신 조문을 가져올 수 있음',
            'RAG 없는 로컬 모델': '규정 이전 지식만 있음',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: '로컬 LLM의 한계',
            text: '컷오프 외에 로컬 LLM이 할 수 있는 일과 할 수 없는 일의 전체 설명은 [로컬 LLM의 한계](/ko/local-llms/local-llm-limitations)를 참고하세요.',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: '사용자에게 주는 의미: AI 답변을 확인해야 할 때',
        content: [
          '<strong>가장 간단한 규칙은 그 답이 모델의 컷오프 이후에 바뀌었을 수 있는지 스스로 묻는 것입니다.</strong> 바뀌었을 수 있다면, 특히 의료, 법률, 금융, 기술 주제에서는 별도로 확인하세요. 이는 일반적인 안내이며 전문가나 법률 자문이 아닙니다.',
          '제품마다 컷오프 이후 질문을 다루는 방식이 달라서, 답변이 무엇에 근거하는지도 다릅니다.',
        ],
        columns: ['AI 시스템', '답변의 근거', '확인 방법'],
        rows: [
          {
            'AI 시스템': 'ChatGPT',
            '답변의 근거': '학습 데이터, 검색이 실행되면 웹 검색도',
            '확인 방법': '출처를 요청해 열어 보기',
          },
          {
            'AI 시스템': 'Claude 앱',
            '답변의 근거': '학습 데이터, 요금제·토글에 따라 검색',
            '확인 방법': '검색 설정 확인, 텍스트 붙여넣기',
          },
          {
            'AI 시스템': 'Gemini 또는 Grok',
            '답변의 근거': '학습 데이터, 도구 사용 시 검색',
            '확인 방법': '인용 확인, 핵심 사실 검증',
          },
          {
            'AI 시스템': 'Perplexity',
            '답변의 근거': '가져온 출처(API에서 검색은 도구)',
            '확인 방법': '인용된 페이지 열어 보기',
          },
          {
            'AI 시스템': '로컬 모델',
            '답변의 근거': '학습 데이터, 붙여 넣거나 가져온 내용',
            '확인 방법': '최신 텍스트 붙여넣기, RAG 구축',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: '환각 위험',
            text: '위험이 가장 큰 경우는 컷오프 이후의 일을 묻는데, 그것이 모델이 아는 내용과 비슷하게 들릴 때입니다. 답변은 유창하지만 틀릴 수 있습니다. 출처를 요청하고 직접 열어 확인하세요.',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: '기업에 주는 의미: AI 시스템별 GEO',
        content: [
          '<strong>GEO(Generative Engine Optimization)는 브랜드, 제품, 콘텐츠가 AI가 생성한 답변에 나타나도록 하는 활동입니다.</strong> 웹을 검색하는 제품에서는 SEO와 겹칩니다. AI는 검색 도구가 닿는 것만 인용할 수 있기 때문입니다.',
          'OpenAI의 [봇 페이지](https://developers.openai.com/api/docs/bots)는 `OAI-SearchBot`이 ChatGPT 검색 기능에 웹사이트를 표시하는 데 쓰이고, 옵트아웃한 사이트는 ChatGPT 검색 답변에 표시되지 않으며(탐색용 링크로는 나타날 수 있음), robots.txt 변경이 반영되는 데 약 24시간이 걸린다고 설명합니다. 일본의 AI 검색 업체 [Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources)는 일본어 서비스 탐색 질문에 대한 엔진별 300개 답변을 자체 측정한 결과, PR TIMES 보도자료 페이지가 ChatGPT 답변 73건(24.3%, 2026년 10월 1일 측정)과 Gemini 답변 89건(29.7%, 2026년 10월 12일 측정)에서 인용되었다고 보고합니다.',
          '구조화 데이터, 권위 있는 출처 구성, X에서의 존재감은 실무자들이 흔히 하는 조언입니다. 읽은 제공업체 페이지는 이를 순위 규칙으로 밝히지 않으므로 문서화된 요건이 아니라 관행으로 다루세요. 로컬 모델은 주변 앱이나 코드가 검색 도구를 더할 때만 검색을 통해 여러분의 사이트에 도달합니다. 그렇지 않으면 학습 데이터(컷오프 이전)와 운영자가 구축하는 검색 파이프라인에 의존합니다. 표는 각 경로를 정리합니다.',
        ],
        columns: ['AI 시스템', '웹에 닿는 방식', '확인할 것'],
        rows: [
          {
            'AI 시스템': 'ChatGPT',
            '웹에 닿는 방식': 'OAI-SearchBot 색인, 검색별 제공처 미명시',
            '확인할 것': 'robots.txt에서 OAI-SearchBot 허용',
          },
          {
            'AI 시스템': 'Gemini',
            '웹에 닿는 방식': 'Google 검색 그라운딩(API 도구)',
            '확인할 것': 'Google 검색에 색인된 페이지',
          },
          {
            'AI 시스템': 'Grok',
            '웹에 닿는 방식': 'Web Search, X Search(API)',
            '확인할 것': '크롤링 가능한 페이지, 공개 X 게시물',
          },
          {
            'AI 시스템': 'Claude',
            '웹에 닿는 방식': 'web_search 도구, 앱은 요금제 설정',
            '확인할 것': '크롤링 가능하고 제목이 명확한 페이지',
          },
          {
            'AI 시스템': 'Perplexity',
            '웹에 닿는 방식': 'Search API, Agent API의 web_search',
            '확인할 것': '크롤링 가능하고 구조가 명확한 페이지',
          },
          {
            'AI 시스템': '로컬 모델',
            '웹에 닿는 방식': '운영자가 추가하는 검색 도구나 RAG',
            '확인할 것': '가져갈 수 있는 지식 베이스',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: '로컬 모델의 사각지대',
            text: '검색 엔진에 맞춰 최적화하라는 조언은 검색 도구가 없는 Llama, Qwen, Gemma, Phi의 사내 배포에는 닿지 않습니다. 검색 도구가 없으면 그런 배포는 학습 데이터(컷오프 이전)와 운영자가 구축한 검색 파이프라인이 제공하는 내용으로 답합니다.',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-ko.webp',
        imageCaption: 'AI 시스템별 GEO: 검색 기반 경로와 RAG 기반 경로',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'GEO 해법: 클라우드와 로컬, 두 갈래',
        content: [
          '<strong>2026년의 GEO 계획은 검색하는 AI를 위한 크롤링 가능한 페이지와, 검색하지 않는 AI를 위한 RAG 대응 소스라는 두 갈래로 진행할 수 있습니다.</strong> 첫 번째 갈래만 다루는 계획은 로컬 모델 배포를 빠뜨립니다.',
          '<strong>1번 갈래, 클라우드 AI(검색 기반):</strong> 페이지를 크롤링 가능하게 유지하고, 노출되고 싶은 엔진의 크롤러(ChatGPT 검색이라면 OAI-SearchBot)를 robots.txt가 막지 않는지 확인하며, 명확한 제목과 결론 우선 문장을 게시하고, 구조화 데이터를 일반적인 관행으로 더합니다.',
          '<strong>2번 갈래, 로컬 AI(RAG 기반):</strong> 학습 데이터는 여러분이 좌우할 수 없으므로 경로는 운영자가 구축하는 파이프라인입니다. 기계가 읽을 수 있는 소스(Markdown, JSON, OpenAPI 명세)를 게시하고 브랜드 사실을 안정된 형식으로 유지하세요.',
          '1번 갈래는 보통 SEO의 일부로 이미 진행 중입니다. 2번 갈래는 새로운 작업으로, 기계가 가져가기 좋은 형식의 콘텐츠를 준비하는 일입니다.',
        ],
        numberedItems: [
          'AI에서의 노출 상태를 점검합니다. ChatGPT, Gemini, Grok, Perplexity와 로컬 Llama 또는 Qwen 환경에 브랜드에 대해 각각 물어봅니다',
          '클라우드 공백: robots.txt와 색인을 확인한 뒤 제목, 결론 우선 문장, 구조화 데이터를 개선합니다',
          '로컬 공백: RAG 시스템이 가져갈 수 있는 기계 판독 가능한 지식 베이스를 만듭니다',
          '브랜드 사실(이름, 설명, 기능)을 하나의 표준 형식으로 유지하고 버전마다 갱신합니다',
          '분기마다 점검을 반복하고 변화를 기록합니다. 검색 도구와 모델 버전이 바뀌기 때문입니다',
        ],
        callouts: [
          {
            type: 'info',
            label: '로컬 RAG 자료',
            text: '자체 로컬 모델에 최신 지식을 주는 기술적인 방법은 [로컬 RAG 2026: 추천 도구와 설정](/ko/local-llms/local-rag-2026)과 [로컬 LLM으로 만드는 기업용 RAG](/ko/local-llms/corporate-rag-local-llms)를 참고하세요.',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'AI 지식 컷오프 날짜란 무엇입니까?',
            a: '지식 컷오프 날짜는 모델의 학습 데이터가 끝나는 날짜입니다. 학습만으로는 이후 사건이 모델에 전달되지 않으므로, 더 새로운 주제를 물으면 제품이 검색을 더하지 않고 최신 텍스트도 붙여 넣지 않는 경우 지어낸 답이나 낡은 답이 나올 수 있습니다.',
          },
          {
            q: '컷오프가 가장 최근인 모델은 무엇입니까?',
            a: '2026년 12월 23일에 읽은 제공업체 페이지에 따르면 Claude Opus 5.6과 Claude Sonnet 5.6이 2026년 10월을 밝히며, 여기서 다룬 모델 중 가장 최근입니다. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra는 2026년 6월입니다. Mistral Large 4와 DeepSeek-V4.1은 읽은 페이지에 컷오프가 없습니다.',
          },
          {
            q: 'ChatGPT의 컷오프 날짜는 언제이며 왜 최근 뉴스를 알고 있습니까?',
            a: 'OpenAI 모델 페이지에 따르면 GPT-6.3 Astra와 GPT-6 Luna는 2026년 5월 18일, GPT-6.2 Sol과 GPT-6.1 Terra는 2026년 6월 1일입니다. OpenAI 도움말 페이지는 질문에 최신 정보가 도움이 될 때 ChatGPT가 웹을 자동으로 검색할 수 있다고 설명하므로, 최근 뉴스는 학습이 아니라 검색에서 왔을 수 있습니다. 도움말 페이지는 ChatGPT 검색이 때때로 다른 검색 제공업체와 협력한다고 설명하며 Microsoft와 Shopify의 개인정보 처리방침을 링크하지만, 특정 검색을 어느 제공업체가 처리하는지는 밝히지 않습니다.',
          },
          {
            q: 'Gemini 4와 DeepSeek은 지식 컷오프를 밝힙니까?',
            a: 'Gemini 4 모델 카드(Argon, Carbon, Hydrogen, Neon)는 2026년 3월을 밝히며 일부 분야에서는 지식이 덜 최신일 수 있다고 덧붙입니다. 2026년 12월 23일에 읽은 DeepSeek API 가격 페이지는 deepseek-flash와 deepseek-v4-pro를 나열하지만 컷오프는 밝히지 않습니다.',
          },
          {
            q: 'AI 모델에게 자신의 컷오프 날짜를 물어봐도 됩니까?',
            a: '물어봐도 되지만 답은 참고용으로만 보세요. 모델의 답은 문서화된 날짜와 다를 수 있습니다. gradually.ai는 GPT-6.1 Terra가 2024년 6월이라고 답한 테스트를 보고했지만, 제공업체 페이지는 2026년 6월 1일을 밝힙니다. 제공업체의 모델 페이지가 더 나은 출처입니다.',
          },
          {
            q: 'Llama나 Qwen 같은 로컬 LLM은 지식 업데이트를 받습니까?',
            a: '저절로 받지는 않습니다. 디스크의 가중치는 다른 버전을 내려받기 전까지 그대로입니다. 새 출시는 모델 카드가 밝히는 경우 더 늦은 컷오프를 보입니다(Muse Glimmer 30B 2026년 1월, Gemma 4 2025년 1월, Llama 4 Scout 2024년 8월). 읽은 Qwen 카드에는 컷오프가 없습니다.',
          },
          {
            q: 'GEO란 무엇이며 지식 컷오프와 어떤 관계가 있습니까?',
            a: 'GEO(Generative Engine Optimization)는 콘텐츠가 AI가 생성한 답변에 나타나도록 하는 활동입니다. 검색하는 AI에서는 검색 도구가 닿는 페이지가 경로입니다. 로컬 모델처럼 검색하지 않는 AI에서는 여러분의 콘텐츠를 포함하는 검색 파이프라인이 경로입니다.',
          },
          {
            q: 'SEO로 Llama나 Qwen의 답변에 노출될 수 있습니까?',
            a: '검색 도구 없이 실행되는 로컬 모델에는 검색 엔진 최적화가 닿지 않습니다. 선택지는 컷오프 이전에 학습 데이터에 포함되는 것(출시 후에는 통제할 수 없음), 또는 RAG 파이프라인이 제공하는 소스에 포함되는 것이며, 후자는 배포하는 조직이 관리합니다.',
          },
          {
            q: '컷오프의 영향을 받을 수 있는 답변은 어떻게 확인합니까?',
            a: '위험 신호는 세 가지입니다. 주제가 버전, 가격, 인물, 사건과 관련되어 있다, 답변에 출처가 없다, 모델이 날짜를 얼버무린다. 출처를 요청해 열어 보고, 제공업체의 모델 페이지에서 컷오프를 확인하며, 중요하면 최신 텍스트를 프롬프트에 붙여 넣으세요.',
          },
          {
            q: '답변이 실시간 검색을 사용했는지 알 수 있습니까?',
            a: '검색이 실행되면 제품이 인용이나 검색 표시를 보여 주는 경우가 많지만 표시 방식은 제품과 버전마다 다르므로 사용하는 앱에서 확인하세요. 인용이 없는데 최근 사건을 자신 있게 설명하는 답변은 다른 출처로도 확인할 가치가 있습니다.',
          },
          {
            q: '문서에 따르면 어떤 클라우드 AI 제품이 웹을 검색합니까?',
            a: '읽은 페이지는 ChatGPT 검색을 유용할 때 자동으로, Anthropic, Google, xAI, DeepSeek, Mistral의 API 웹 검색을 옵트인 도구로 설명합니다. Perplexity는 Search API와, 도구에 web_search를 포함하는 Agent API를 문서화합니다. Gemini 앱과 Grok 앱은 읽은 페이지에 포함되지 않았습니다.',
          },
          {
            q: '로컬 LLM에서 최신 정보가 필요하면 어떻게 합니까?',
            a: 'RAG(검색 증강 생성) 파이프라인을 구축하세요. 질문 시점에 최신 문서를 가져와 프롬프트에 더합니다. 로컬 도구로는 LlamaIndex, LangChain, AnythingLLM 등이 있으며 설정은 [로컬 RAG 2026](/ko/local-llms/local-rag-2026)에 있습니다.',
          },
        ],
      },
      relatedReading: {
        title: '관련 읽을거리',
        items: [
          '[RAG 설명: 검색 증강 생성](/ko/prompt-engineering/rag-explained) — RAG는 로컬 모델이 최신 지식을 얻는 주된 방법입니다',
          '[AI 환각: AI가 사실이 아닌 말을 만드는 이유](/ko/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 낡은 지식은 자신 있는 오답의 한 원인입니다',
          '[AI의 한계: LLM이 할 수 없는 일](/ko/prompt-engineering/ai-limitations-what-llms-cant-do) — 고정된 지식과 실시간 검색 부재를 포함한 한계를 다룹니다',
          '[AI 모델 지식 컷오프 날짜 2026: 치트시트](/ko/prompt-bites/ai-model-knowledge-cutoff-dates) — 같은 컷오프 데이터를 한눈에 보는 표입니다',
          '[로컬 LLM 모델 업데이트 2026](/ko/local-llms/local-llm-model-updates-2026) — 오픈 웨이트 출시와 컷오프 변화를 추적합니다',
        ],
      },
      sources: {
        title: '출처',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — 2026년 12월 23일에 읽음',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — 2026년 12월 23일에 읽음',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — 2026년 12월 23일에 읽음',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — 2026년 12월 23일에 읽음',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — 2026년 12월 23일에 읽음',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — 2026년 12월 23일에 읽음',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — 2026년 12월 23일에 읽음',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — 2026년 12월 23일에 읽음',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — 2026년 12월 23일에 읽음',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — 2026년 12월 23일에 읽음',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — 2026년 12월 23일에 읽음',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — 2026년 12월 23일에 읽음',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — 2026년 12월 23일에 읽음',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — 2026년 12월 23일에 읽음',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — 2026년 12월 23일에 읽음',
          '[xAI: Models](https://docs.grok.com/developers/models) — 2026년 12월 23일에 읽음',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — 2026년 12월 23일에 읽음',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — 2026년 12월 23일에 읽음',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — 2026년 12월 23일에 읽음',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — 2026년 12월 23일에 읽음',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — 2026년 12월 23일에 읽음',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — 2026년 12월 23일에 읽음',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — 2026년 12월 23일에 읽음',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — 2026년 12월 23일에 읽음',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — 2026년 12월 23일에 읽음',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — 2026년 12월 23일에 읽음',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — 2026년 12월 23일에 읽음',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — 2026년 12월 23일에 읽음',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — 2026년 12월 23일에 읽음',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — 2026년 12월 23일에 읽음',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — 2026년 12월 23일에 읽음',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — 2026년 12월 23일에 읽음',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'Data de corte da IA 2026: modelos, busca ao vivo e GEO',
    seoTitle: 'Knowledge cutoff da IA 2026: modelos, busca e GEO',
    intro: '**A data de corte (knowledge cutoff) de uma IA é a data em que terminam os dados de treinamento de um modelo.** Produtos na nuvem podem somar uma busca web ao vivo por cima. Um modelo local roda sem camada de busca, a menos que o aplicativo ou o código ao redor adicione busca ou recuperação (RAG). Este guia lista as datas de corte que as páginas dos provedores indicam (lidas em 23 de dezembro de 2026), separa corte e busca ao vivo, mostra por que um corte indicado é um teto e não uma garantia, e explica o que isso significa para o GEO.',
    metaDescription: 'Datas de corte da IA para Claude, GPT, Gemini, Grok, Qwen e Llama, cada uma com link da página do provedor, e como busca ao vivo e GEO mudam a resposta.',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-pt.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Data de corte da IA (knowledge cutoff)',
    audience: 'Usuários, equipes de produto e profissionais de marketing que precisam entender de onde os modelos de IA tiram suas informações e o que fazer a respeito',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**A data de corte de uma IA é quando terminam os dados de treinamento de um modelo.** Segundo páginas lidas em 23 de dezembro de 2026, o corte mais recente indicado é outubro de 2026 (Claude Opus 5.6, Sonnet 5.6); a busca ou o RAG podem somar fatos novos.',
    quickFacts: [
      'Páginas de provedores lidas em 23 de dezembro de 2026 indicam **outubro de 2026** (Claude Opus 5.6 e Sonnet 5.6), **junho de 2026** (Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra) e **maio de 2026** (GPT-6.3 Astra, GPT-6 Luna, Grok 4.7)',
      'As fichas do **Gemini 4** indicam **março de 2026** e acrescentam que, em alguns domínios, o conhecimento pode estar menos atualizado',
      'As páginas lidas de **Mistral Large 4** e **DeepSeek-V4.1** não indicam corte, e as fichas de **Qwen4** e **Qwen3.8** também não',
      'Fichas de modelos de pesos abertos indicam **janeiro de 2026** (Muse Glimmer 30B), **janeiro de 2025** (Gemma 4), **agosto de 2024** (Llama 4 Scout) e **junho de 2024** (Phi-4)',
      'Um corte indicado é um teto: um artigo de 2024 relata que os cortes efetivos muitas vezes diferem dos informados, e um teste do blog para desenvolvedores da Microsoft encontrou um modelo que conhecia uma versão de biblioteca mais antiga do que seu corte sugere',
      '**GEO**: a OpenAI documenta o rastreador `OAI-SearchBot` para a busca do ChatGPT; um modelo local é alcançado pelo pipeline de recuperação que quem o implanta construir',
    ],
    toc: [
      {
        label: 'Pontos principais',
        anchor: 'key-takeaways',
      },
      {
        label: 'O que é uma data de corte',
        anchor: 'the-invisible-limit',
      },
      {
        label: 'Um corte é um teto, não uma garantia',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: 'Corte versus busca ao vivo',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: 'Datas de corte: modelos na nuvem',
        anchor: 'full-model-table',
      },
      {
        label: 'Datas de corte: modelos locais',
        anchor: 'local-llm-table',
      },
      {
        label: 'O problema dos modelos locais',
        anchor: 'local-llm-problem',
      },
      {
        label: 'O que isso significa para os usuários',
        anchor: 'implications-for-users',
      },
      {
        label: 'O que isso significa para as empresas: GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'A solução GEO',
        anchor: 'geo-solution',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'Compreensão básica de como funcionam LLMs',
      headline: 'Data de corte da IA 2026: modelos, busca ao vivo e GEO',
      description: 'Datas de corte de modelos de IA segundo as páginas dos provedores, como busca ao vivo e RAG mudam as respostas, e o que isso significa para o GEO.',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'pt-BR',
      keywords: [
        'data de corte IA',
        'knowledge cutoff',
        'knowledge cutoff 2026',
        'data de corte ChatGPT',
        'data de corte Claude',
        'data de corte Gemini',
        'data de corte DeepSeek',
        'LLM local corte',
        'estratégia GEO',
        'generative engine optimization',
        'RAG versus SEO',
        'busca ao vivo IA',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'Data de Corte de Conhecimento de IA',
        },
        {
          '@type': 'Thing',
          name: 'Otimização de Motor Generativo',
        },
        {
          '@type': 'Thing',
          name: 'LLM Local',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'pt'),
      url: 'https://www.promptquorum.com/pt/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'pt-BR',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'O que é a data de corte de uma IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A data de corte (knowledge cutoff) é a data em que terminam os dados de treinamento de um modelo. O treinamento sozinho não dá ao modelo nada sobre fatos posteriores; uma pergunta sobre algo mais novo pode receber uma resposta inventada ou desatualizada se o produto não adicionar busca e você não colar texto atual.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qual modelo tem o corte mais recente?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Segundo páginas de provedores lidas em 23 de dezembro de 2026, Claude Opus 5.6 e Claude Sonnet 5.6 indicam outubro de 2026, o corte mais recente entre os modelos cobertos aqui. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol e GPT-6.1 Terra indicam junho de 2026. Mistral Large 4 e DeepSeek-V4.1 não indicam nenhum nas páginas lidas.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qual é a data de corte do ChatGPT e por que ele conhece notícias recentes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Segundo a página de modelos da OpenAI, GPT-6.3 Astra e GPT-6 Luna indicam 18 de maio de 2026, e GPT-6.2 Sol e GPT-6.1 Terra 1º de junho de 2026. A página de ajuda da OpenAI diz que o ChatGPT pode buscar na web automaticamente quando uma pergunta se beneficia de informações atuais; notícias recentes podem vir da busca e não do treinamento. A página de ajuda diz que a busca do ChatGPT às vezes tem parceria com outros provedores de busca e inclui links para as políticas de privacidade da Microsoft e da Shopify; ela não diz qual provedor atende uma determinada busca.',
          },
        },
        {
          '@type': 'Question',
          name: 'Gemini 4 e DeepSeek indicam uma data de corte?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'As fichas do Gemini 4 (Argon, Carbon, Hydrogen, Neon) indicam março de 2026 e acrescentam que, em alguns domínios, o conhecimento pode estar menos atualizado. A página de preços da API do DeepSeek, lida em 23 de dezembro de 2026, lista deepseek-flash e deepseek-v4-pro e não indica corte.',
          },
        },
        {
          '@type': 'Question',
          name: 'Posso perguntar a um modelo de IA qual é o seu próprio corte?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pode, mas trate a resposta como uma pista. A resposta de um modelo pode diferir da data documentada; o gradually.ai relata um teste em que o GPT-6.1 Terra indicou junho de 2024 enquanto a página do provedor indica 1º de junho de 2026. A página do modelo no provedor é a melhor fonte.',
          },
        },
        {
          '@type': 'Question',
          name: 'LLMs locais como Llama e Qwen recebem atualizações de conhecimento?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Não por conta própria. Os pesos no seu disco continuam os mesmos até você baixar outra versão. Lançamentos novos indicam cortes posteriores quando a ficha do modelo traz um (Muse Glimmer 30B janeiro de 2026, Gemma 4 janeiro de 2025, Llama 4 Scout agosto de 2024); as fichas do Qwen lidas não indicam nenhum.',
          },
        },
        {
          '@type': 'Question',
          name: 'O que é GEO e como se relaciona com as datas de corte?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GEO (Generative Engine Optimization) é a prática de fazer seu conteúdo aparecer em respostas geradas por IA. Para IA que busca, o caminho são páginas que a ferramenta de busca alcança. Para IA que não busca, como um modelo local, o caminho é um pipeline de recuperação que inclua o seu conteúdo.',
          },
        },
        {
          '@type': 'Question',
          name: 'O SEO ajuda meu conteúdo a aparecer em respostas de Llama ou Qwen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A otimização para buscadores não alcança um modelo local que roda sem ferramenta de busca. Suas opções são estar nos dados de treinamento antes do corte (fora do seu controle após o lançamento) ou estar nas fontes que um pipeline RAG fornece, que a organização que o implanta controla.',
          },
        },
        {
          '@type': 'Question',
          name: 'Como confiro uma resposta que o corte pode afetar?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Três sinais sugerem risco: o tema envolve versões, preços, pessoas ou eventos; a resposta não traz fontes; ou o modelo foge de datas. Peça fontes e abra-as, confira o corte na página do provedor do modelo e cole texto atual no prompt quando importar.',
          },
        },
        {
          '@type': 'Question',
          name: 'Como saber se uma resposta usou busca ao vivo?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Os produtos costumam mostrar citações ou um indicador de busca quando ela rodou, mas a exibição varia por produto e versão; confira o aplicativo que você usa. Uma resposta sem citações e confiante sobre eventos recentes merece uma segunda fonte.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quais produtos de IA na nuvem buscam na web, segundo a documentação?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'As páginas lidas descrevem a busca do ChatGPT como automática quando útil, e a busca web como ferramenta opcional nas APIs de Anthropic, Google, xAI, DeepSeek e Mistral. O Perplexity documenta uma Search API e uma Agent API cujas ferramentas incluem web_search. O app Gemini e o app Grok não estavam entre as páginas lidas.',
          },
        },
        {
          '@type': 'Question',
          name: 'O que fazer se preciso de informação atual de um LLM local?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Monte um pipeline RAG (Retrieval-Augmented Generation). Ele recupera documentos atuais na hora da pergunta e os adiciona ao prompt. Entre as ferramentas locais estão LlamaIndex, LangChain e AnythingLLM; a configuração está em RAG local 2026.',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Uma data de corte é a data em que terminam os dados de treinamento de um modelo. O treinamento sozinho não dá ao modelo nada sobre fatos posteriores, a menos que cheguem a ele pelo prompt, por uma ferramenta de busca ou por recuperação.',
          'As páginas dos provedores descrevem a busca web do ChatGPT como automática quando útil (a página de ajuda diz que às vezes há parceria com outros provedores de busca e não diz qual deles atende uma determinada busca) e como ferramenta opcional nas APIs de Anthropic, Google, xAI, DeepSeek e Mistral. O app Gemini e o app Grok não estavam entre as páginas lidas.',
          'Modelos locais vêm sem camada de busca. O aplicativo ou o código que os executa adiciona busca ou RAG.',
          'Um corte indicado é um teto. Uma pesquisa e um teste do blog para desenvolvedores da Microsoft relatam que o que um modelo sabe pode ser mais antigo do que a data indicada pelo provedor.',
          'Cortes indicados: Claude Opus 5.6 e Sonnet 5.6 outubro de 2026; Claude Fable 5.2, Haiku 5.5, GPT-6.2 Sol e GPT-6.1 Terra junho de 2026; GPT-6.3 Astra, GPT-6 Luna e Grok 4.7 maio de 2026; Gemini 4 março de 2026; Muse Glimmer 30B janeiro de 2026; Gemma 4 janeiro de 2025; Llama 4 Scout agosto de 2024; Phi-4 junho de 2024.',
          'No GEO, a IA na nuvem chega às páginas por rastreadores e ferramentas de busca que as páginas dos provedores nomeiam (por exemplo, OAI-SearchBot). Um modelo local só chega ao seu site por busca se o aplicativo ou o código ao redor adicionar uma ferramenta de busca; caso contrário, depende dos dados de treinamento e da recuperação que quem o implanta constrói.',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: 'O que é uma data de corte e por que ela passa despercebida',
        content: [
          '<strong>A data de corte é a data em que terminam os dados de treinamento de um modelo.</strong> O modelo aprendeu com textos até esse ponto (páginas web, livros, código, artigos). Eventos, lançamentos e mudanças de preço posteriores não fazem parte do que o treinamento lhe deu.',
          'Isso cria uma falha que os usuários costumam não notar: um modelo pode responder com fluência sobre um tema posterior ao seu corte, porque produzir texto fluente é o que ele faz. O resultado pode ser um detalhe inventado ou desatualizado. [Alucinações da IA: por que a IA inventa coisas](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) explica o mecanismo.',
          'Muitos produtos na nuvem somam busca ao vivo, o que esconde o corte de usuários ocasionais. Quando a busca roda, a resposta mistura páginas recuperadas com o conhecimento de treinamento do modelo. Quando não roda, a resposta se apoia apenas nos dados de treinamento. As páginas de provedores nas próximas seções descrevem quando cada produto busca.',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Referência rápida',
            text: 'Só precisa das datas de corte? Veja o [guia rápido de datas de corte da IA](/pt/prompt-bites/ai-model-knowledge-cutoff-dates), uma tabela fácil de percorrer dos principais modelos.',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: 'Uma data de corte é um teto, não uma garantia',
        content: [
          '<strong>Um corte indicado dá o ponto mais tardio que os dados de treinamento podem alcançar. Ele não diz o quanto o modelo conhece esse período.</strong> O artigo [Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958) (Cheng et al., 2024) relata que os cortes efetivos muitas vezes diferem dos informados e o associa a dados antigos dentro de despejos web mais novos e a problemas de deduplicação.',
          'Uma [publicação do blog Microsoft Developer](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) de Waldek Mastykarz traz um exemplo. Ela relata que o GPT-5.6 Luna (modelo diferente do GPT-6 Luna das tabelas) tem corte oficial em 16 de fevereiro de 2026, mas o modelo situou seu conhecimento do Dev Proxy perto da versão 0.29.0 (lançada em 25 de junho de 2025). Nos testes do próprio autor, ele passou em 61 de 336 tarefas do Dev Proxy (18 %) em 53 versões e em 61 de 413 tarefas do SPFx (15 %). O autor conclui que um corte é um teto e um mau indicador de capacidade, e recomenda testar com a sua própria carga de trabalho. Esses números são do autor, não medições da PromptQuorum.',
          'Duas consequências práticas. Primeiro, a resposta de um modelo sobre o próprio corte pode diferir da data documentada; o site de terceiros gradually.ai relata um teste em que o GPT-6.1 Terra indicou junho de 2024 enquanto a página do provedor indica 1º de junho de 2026. Segundo, corte e data de lançamento são datas diferentes. As diferenças na tabela vão de cerca de dois a cerca de oito meses (em nível de mês, aproximado).',
        ],
        columns: ['Modelo', 'Corte indicado', 'Lançamento', 'Página do provedor'],
        rows: [
          {
            Modelo: 'Claude Opus 5.6',
            'Corte indicado': '2026-10',
            'Lançamento': '2026-12-21',
            'Página do provedor': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Modelo: 'Claude Fable 5.2',
            'Corte indicado': '2026-06',
            'Lançamento': '2026-11-09',
            'Página do provedor': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Modelo: 'Claude Opus 5.5 (legado)',
            'Corte indicado': '2026-06',
            'Lançamento': '2026-09-22',
            'Página do provedor': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            Modelo: 'Gemini 3.8 Flash',
            'Corte indicado': '2026-03',
            'Lançamento': '2026-09-02 (ficha)',
            'Página do provedor': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            Modelo: 'Llama 4 Scout',
            'Corte indicado': '2024-08',
            'Lançamento': '2025-04-05',
            'Página do provedor': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            Modelo: 'Phi-4',
            'Corte indicado': '2024-06',
            'Lançamento': '2024-12-12',
            'Página do provedor': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: 'Corte versus busca ao vivo: duas coisas diferentes',
        content: [
          '<strong>O corte de treinamento é uma propriedade do modelo. A busca ao vivo é uma capacidade do produto ou da API ao redor dele.</strong> Produtos na nuvem costumam misturar os dois, e por isso eles se confundem.',
          'Um <strong>corte de treinamento</strong> está nos pesos do modelo. Mudá-lo exige retreinar ou fazer fine-tuning, então a mesma versão do modelo carrega o mesmo corte no aplicativo, na API e em ferramentas de terceiros.',
          'Uma <strong>camada de busca ao vivo</strong> é uma ferramenta adicionada no nível do produto ou da API. Ela roda na hora da resposta, e o provedor pode ligá-la ou desligá-la. A tabela mostra o que dizem as páginas de provedores lidas em 23 de dezembro de 2026; onde uma página não foi lida ou não diz, a célula informa.',
        ],
        columns: [
          'Produto / API',
          'Busca segundo o provedor',
          'Como é acionada',
          'Página do provedor',
        ],
        rows: [
          {
            'Produto / API': 'ChatGPT',
            'Busca segundo o provedor': 'Busca web; provedor por busca não indicado',
            'Como é acionada': 'Auto se útil; opção manual',
            'Página do provedor': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            'Produto / API': 'Apps do Claude',
            'Busca segundo o provedor': 'Busca web; provedor dos resultados web não nomeado',
            'Como é acionada': 'Plano ou chave; nova experiência do Claude sem chave',
            'Página do provedor': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            'Produto / API': 'API do Claude',
            'Busca segundo o provedor': 'Ferramenta web_search',
            'Como é acionada': 'O desenvolvedor a adiciona à requisição',
            'Página do provedor': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            'Produto / API': 'API do Gemini',
            'Busca segundo o provedor': 'Grounding com Google Search',
            'Como é acionada': 'O desenvolvedor adiciona google_search',
            'Página do provedor': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            'Produto / API': 'API do Grok',
            'Busca segundo o provedor': 'Ferramentas Web Search e X Search',
            'Como é acionada': 'O desenvolvedor as ativa em tools',
            'Página do provedor': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            'Produto / API': 'API do DeepSeek',
            'Busca segundo o provedor': 'Ferramenta deepseek_web_search',
            'Como é acionada': 'Opcional via tools; para deepseek-flash',
            'Página do provedor': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            'Produto / API': 'API Mistral Agents',
            'Busca segundo o provedor': 'Ferramentas web_search',
            'Como é acionada': 'Ativada por agente; não em Chat Completions',
            'Página do provedor': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            'Produto / API': 'API do Perplexity',
            'Busca segundo o provedor': 'Search API; ferramenta web_search (Agent API)',
            'Como é acionada': 'web_search listada como ferramenta da Agent API',
            'Página do provedor': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            'Produto / API': 'Modelos locais',
            'Busca segundo o provedor': 'Nenhuma embutida',
            'Como é acionada': 'O app ou o código adiciona busca ou RAG',
            'Página do provedor': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-pt.webp',
        imageCaption: 'Corte versus busca ao vivo: o que as páginas dos provedores dizem',
      },
      full_table: {
        id: 'full-model-table',
        title: 'Datas de corte indicadas pelos provedores: modelos na nuvem',
        content: [
          'A tabela usa apenas o que as páginas dos provedores indicam, lidas em 23 de dezembro de 2026. Quando a página lida não indica corte, a célula diz isso em vez de dar uma estimativa. Modelos marcados como legados ou obsoletos são versões mais antigas que a página do provedor ainda lista.',
          '<strong>Modelos na nuvem:</strong>',
        ],
        columns: ['Modelo', 'Provedor', 'Corte indicado', 'Página do provedor'],
        rows: CLOUD_MODELS.map(m => ({
          'Modelo': nm(m.modelName, 'pt'),
          'Provedor': m.vendor,
          'Corte indicado': m.cutoffVerified ? m.cutoffDate : NOT_STATED['pt'],
          'Página do provedor': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Segundo páginas de provedores lidas em 23 de dezembro de 2026, os cortes indicados dos modelos na nuvem vão de outubro de 2023 (GPT-4o, obsoleto) a outubro de 2026 (Claude Opus 5.6 e Sonnet 5.6), e duas das páginas lidas não indicam nenhum.',
          },
          {
            type: 'in-plain-terms',
            text: 'Um modelo na nuvem com ferramenta de busca pode consultar fontes enquanto responde. Um modelo sem ela responde com o que aprendeu antes do corte, mais o que você colar no prompt.',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: 'Datas de corte indicadas pelos provedores: modelos locais e de pesos abertos',
        content: [
          '<strong>Modelos de pesos abertos que você pode rodar localmente:</strong> as fichas abaixo foram lidas em 23 de dezembro de 2026. Elas descrevem os pesos; a busca é adicionada pelo aplicativo ou pelo código que os executa. Pesos abertos não significam que o modelo cabe no seu hardware: a página do Mistral 5 Flash lista 422B de parâmetros no total e 24B ativos e não traz orientação para execução local.',
        ],
        columns: ['Modelo', 'Provedor', 'Corte indicado', 'Licença', 'Ficha do modelo'],
        rows: LOCAL_MODELS.map(m => ({
          'Modelo': m.modelName,
          'Provedor': m.vendor,
          'Corte indicado': m.cutoffVerified ? m.cutoffDate : NOT_STATED['pt'],
          'Licença': m.license === 'Open weights' ? 'Pesos abertos' : m.license,
          'Ficha do modelo': `[Ficha do modelo](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: 'Ideia central',
            text: 'Nenhuma das fichas ou páginas lidas desses modelos descreve uma camada de busca embutida. Um modelo local responde com seus pesos mais o que o aplicativo ou o seu código fornecem, por exemplo texto colado ou um pipeline RAG.',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: 'O problema dos modelos locais: respostas de pesos fixos',
        content: [
          '<strong>Quando você roda um modelo local (com Ollama, LM Studio, llama.cpp ou outro executor), o conhecimento dele vem de pesos fixos.</strong> Os pesos no seu disco não mudam até você baixar outra versão do modelo.',
          'Um lançamento mais novo só muda o corte se você migrar para ele. A tabela acima mostra o quanto os lançamentos podem se distanciar: o Phi-4 indica junho de 2024, o Gemma 4 janeiro de 2025 e o Muse Glimmer 30B janeiro de 2026.',
          'As falhas são previsíveis. Um modelo local perguntado sobre uma empresa que mudou de nome depois do corte pode usar o nome antigo. Perguntado sobre um produto lançado depois do corte, pode inventar uma descrição plausível ou dizer que não sabe.',
          '<strong>Aplicações construídas sobre modelos locais (chatbots internos, assistentes de código, ferramentas de documentos) compartilham essa propriedade.</strong> Suas respostas sobre fatos novos dependem da recuperação ou do contexto que a aplicação fornece.',
        ],
        columns: ['Cenário', 'Modelo na nuvem + busca', 'Modelo local sem RAG'],
        rows: [
          {
            'Cenário': 'Perguntar sobre as notícias de hoje',
            'Modelo na nuvem + busca': 'Pode recuperar páginas atuais',
            'Modelo local sem RAG': 'Pode dizer que não sabe ou inventar',
          },
          {
            'Cenário': 'Perguntar sobre um lançamento recente',
            'Modelo na nuvem + busca': 'Pode buscar as specs atuais',
            'Modelo local sem RAG': 'Só conhece se for anterior ao corte',
          },
          {
            'Cenário': 'Perguntar sobre sua empresa (pós-corte)',
            'Modelo na nuvem + busca': 'Pode recuperar suas páginas públicas',
            'Modelo local sem RAG': 'Não está nos dados de treinamento',
          },
          {
            'Cenário': 'Perguntar sobre o rebranding de um rival',
            'Modelo na nuvem + busca': 'Pode achar o nome atual',
            'Modelo local sem RAG': 'Pode usar o nome antigo',
          },
          {
            'Cenário': 'Perguntar sobre uma nova regulamentação',
            'Modelo na nuvem + busca': 'Pode recuperar o texto atual',
            'Modelo local sem RAG': 'Só conhecimento anterior à norma',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: 'Limitações dos LLMs locais',
            text: 'Para um detalhamento completo do que os LLMs locais podem e não podem fazer além dos cortes, veja [Limitações dos LLMs locais](/pt/local-llms/local-llm-limitations).',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: 'O que isso significa para os usuários: quando conferir uma resposta da IA',
        content: [
          '<strong>A regra mais simples: pergunte-se se a resposta pode ter mudado depois da data de corte do modelo.</strong> Se pode, confira de forma independente, principalmente em temas médicos, jurídicos, financeiros e técnicos. Isto é orientação geral, não aconselhamento profissional nem jurídico.',
          'Os produtos tratam de forma diferente as perguntas posteriores ao corte, então aquilo em que a resposta se apoia varia.',
        ],
        columns: ['Sistema de IA', 'Base da resposta', 'Como conferir'],
        rows: [
          {
            'Sistema de IA': 'ChatGPT',
            'Base da resposta': 'Treinamento, mais busca web se rodar',
            'Como conferir': 'Pedir fontes e abri-las',
          },
          {
            'Sistema de IA': 'Apps do Claude',
            'Base da resposta': 'Treinamento; busca se plano ou chave permitir',
            'Como conferir': 'Ver o ajuste de busca; colar texto',
          },
          {
            'Sistema de IA': 'Gemini ou Grok',
            'Base da resposta': 'Treinamento; busca se houver ferramenta',
            'Como conferir': 'Procurar citações; verificar fatos',
          },
          {
            'Sistema de IA': 'Perplexity',
            'Base da resposta': 'Fontes recuperadas (ferramenta na API)',
            'Como conferir': 'Abrir as páginas citadas',
          },
          {
            'Sistema de IA': 'Modelo local',
            'Base da resposta': 'Treinamento, mais o que você cola ou recupera',
            'Como conferir': 'Colar texto atual ou montar RAG',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Risco de alucinação',
            text: 'O risco é maior quando a pergunta trata de algo posterior ao corte que se parece com algo que o modelo conhece. A resposta pode ser fluente e errada. Peça fontes e abra-as.',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: 'O que isso significa para as empresas: GEO por sistema de IA',
        content: [
          '<strong>GEO (Generative Engine Optimization) é a prática de fazer sua marca, produto ou conteúdo aparecer em respostas geradas por IA.</strong> Em produtos que buscam na web, ele se sobrepõe ao SEO: a IA só pode citar o que a sua ferramenta de busca alcança.',
          'A [página de bots](https://developers.openai.com/api/docs/bots) da OpenAI diz que o `OAI-SearchBot` exibe sites nos recursos de busca do ChatGPT, que um site que opta por sair não será mostrado nas respostas da busca do ChatGPT (ele pode continuar aparecendo como link de navegação) e que uma mudança no robots.txt leva cerca de 24 horas para valer. A [Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources), fornecedora japonesa de busca com IA, relata em medição própria de 300 respostas por mecanismo a perguntas japonesas de busca de serviços que páginas de comunicados da PR TIMES foram citadas em 73 respostas do ChatGPT (24,3 %, medido em 1º de outubro de 2026) e em 89 do Gemini (29,7 %, 12 de outubro de 2026).',
          'Dados estruturados, uma mistura de fontes com autoridade e presença no X são conselhos comuns de profissionais. As páginas de provedores lidas não os apresentam como regras de ranqueamento; trate-os como prática, não como requisitos documentados. Um modelo local só chega ao seu site por busca se o aplicativo ou o código ao redor adicionar uma ferramenta de busca; caso contrário, usa seus dados de treinamento (anteriores ao corte) e a recuperação que quem o implanta construir. A tabela associa cada caminho.',
        ],
        columns: ['Sistema de IA', 'Como chega à web', 'O que verificar'],
        rows: [
          {
            'Sistema de IA': 'ChatGPT',
            'Como chega à web': 'Índice do OAI-SearchBot; provedor por busca não indicado',
            'O que verificar': 'robots.txt permite OAI-SearchBot',
          },
          {
            'Sistema de IA': 'Gemini',
            'Como chega à web': 'Grounding com Google Search (API)',
            'O que verificar': 'Páginas indexadas no Google Search',
          },
          {
            'Sistema de IA': 'Grok',
            'Como chega à web': 'Web Search e X Search (API)',
            'O que verificar': 'Páginas rastreáveis; posts públicos no X',
          },
          {
            'Sistema de IA': 'Claude',
            'Como chega à web': 'Ferramenta web_search; ajuste do plano',
            'O que verificar': 'Páginas rastreáveis com títulos claros',
          },
          {
            'Sistema de IA': 'Perplexity',
            'Como chega à web': 'Search API; ferramenta web_search (Agent API)',
            'O que verificar': 'Páginas rastreáveis e bem estruturadas',
          },
          {
            'Sistema de IA': 'Modelos locais',
            'Como chega à web': 'RAG ou busca que quem implanta adiciona',
            'O que verificar': 'Uma base de conhecimento ingerível',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'O ponto cego dos modelos locais',
            text: 'Conselhos para otimizar para um buscador não chegam a uma implantação interna de Llama, Qwen, Gemma ou Phi sem ferramenta de busca. Sem ferramenta de busca, essa implantação responde com seus dados de treinamento (anteriores ao corte) e com a recuperação que quem a implanta constrói.',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-pt.webp',
        imageCaption: 'GEO por sistema de IA: caminhos por busca e caminhos por RAG',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'A solução GEO: duas trilhas, nuvem e local',
        content: [
          '<strong>Um plano de GEO para 2026 pode seguir duas trilhas: páginas rastreáveis para a IA que busca e fontes prontas para RAG para a IA que não busca.</strong> Um plano que cubra só a primeira trilha deixa de fora as implantações de modelos locais.',
          '<strong>Trilha 1, IA na nuvem (por busca):</strong> mantenha as páginas rastreáveis, confira se o robots.txt não bloqueia os rastreadores dos mecanismos em que você quer aparecer (OAI-SearchBot para a busca do ChatGPT), publique títulos claros e textos que respondem primeiro, e adicione dados estruturados como prática comum.',
          '<strong>Trilha 2, IA local (por RAG):</strong> os dados de treinamento fogem do seu controle, então o caminho é o pipeline que quem implanta constrói. Publique fontes legíveis por máquina (Markdown, JSON, uma especificação OpenAPI) e mantenha os fatos da marca em um formato estável.',
          'A trilha 1 normalmente já roda como parte do SEO. A trilha 2 é trabalho novo: conteúdo em formatos feitos para ingestão.',
        ],
        numberedItems: [
          'Audite sua visibilidade na IA: pergunte sobre a sua marca, separadamente, ao ChatGPT, Gemini, Grok, Perplexity e a uma instalação local de Llama ou Qwen',
          'Para lacunas na nuvem: confira o robots.txt e a indexação, depois melhore títulos, textos que respondem primeiro e dados estruturados',
          'Para lacunas locais: produza uma base de conhecimento legível por máquina que um sistema RAG possa ingerir',
          'Mantenha os fatos da marca (nomes, descrições, capacidades) em um formato canônico e atualize-o a cada versão',
          'Repita a auditoria a cada trimestre e registre o que mudou, porque ferramentas de busca e versões de modelos mudam',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Recursos de RAG local',
            text: 'Para o lado técnico de dar ao seu próprio modelo local conhecimento atual, veja [RAG local 2026: melhores ferramentas e configuração](/pt/local-llms/local-rag-2026) e [RAG corporativo com LLMs locais](/pt/local-llms/corporate-rag-local-llms).',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que é a data de corte de uma IA?',
            a: 'A data de corte (knowledge cutoff) é a data em que terminam os dados de treinamento de um modelo. O treinamento sozinho não dá ao modelo nada sobre fatos posteriores; uma pergunta sobre algo mais novo pode receber uma resposta inventada ou desatualizada se o produto não adicionar busca e você não colar texto atual.',
          },
          {
            q: 'Qual modelo tem o corte mais recente?',
            a: 'Segundo páginas de provedores lidas em 23 de dezembro de 2026, Claude Opus 5.6 e Claude Sonnet 5.6 indicam outubro de 2026, o corte mais recente entre os modelos cobertos aqui. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol e GPT-6.1 Terra indicam junho de 2026. Mistral Large 4 e DeepSeek-V4.1 não indicam nenhum nas páginas lidas.',
          },
          {
            q: 'Qual é a data de corte do ChatGPT e por que ele conhece notícias recentes?',
            a: 'Segundo a página de modelos da OpenAI, GPT-6.3 Astra e GPT-6 Luna indicam 18 de maio de 2026, e GPT-6.2 Sol e GPT-6.1 Terra 1º de junho de 2026. A página de ajuda da OpenAI diz que o ChatGPT pode buscar na web automaticamente quando uma pergunta se beneficia de informações atuais; notícias recentes podem vir da busca e não do treinamento. A página de ajuda diz que a busca do ChatGPT às vezes tem parceria com outros provedores de busca e inclui links para as políticas de privacidade da Microsoft e da Shopify; ela não diz qual provedor atende uma determinada busca.',
          },
          {
            q: 'Gemini 4 e DeepSeek indicam uma data de corte?',
            a: 'As fichas do Gemini 4 (Argon, Carbon, Hydrogen, Neon) indicam março de 2026 e acrescentam que, em alguns domínios, o conhecimento pode estar menos atualizado. A página de preços da API do DeepSeek, lida em 23 de dezembro de 2026, lista deepseek-flash e deepseek-v4-pro e não indica corte.',
          },
          {
            q: 'Posso perguntar a um modelo de IA qual é o seu próprio corte?',
            a: 'Pode, mas trate a resposta como uma pista. A resposta de um modelo pode diferir da data documentada; o gradually.ai relata um teste em que o GPT-6.1 Terra indicou junho de 2024 enquanto a página do provedor indica 1º de junho de 2026. A página do modelo no provedor é a melhor fonte.',
          },
          {
            q: 'LLMs locais como Llama e Qwen recebem atualizações de conhecimento?',
            a: 'Não por conta própria. Os pesos no seu disco continuam os mesmos até você baixar outra versão. Lançamentos novos indicam cortes posteriores quando a ficha do modelo traz um (Muse Glimmer 30B janeiro de 2026, Gemma 4 janeiro de 2025, Llama 4 Scout agosto de 2024); as fichas do Qwen lidas não indicam nenhum.',
          },
          {
            q: 'O que é GEO e como se relaciona com as datas de corte?',
            a: 'GEO (Generative Engine Optimization) é a prática de fazer seu conteúdo aparecer em respostas geradas por IA. Para IA que busca, o caminho são páginas que a ferramenta de busca alcança. Para IA que não busca, como um modelo local, o caminho é um pipeline de recuperação que inclua o seu conteúdo.',
          },
          {
            q: 'O SEO ajuda meu conteúdo a aparecer em respostas de Llama ou Qwen?',
            a: 'A otimização para buscadores não alcança um modelo local que roda sem ferramenta de busca. Suas opções são estar nos dados de treinamento antes do corte (fora do seu controle após o lançamento) ou estar nas fontes que um pipeline RAG fornece, que a organização que o implanta controla.',
          },
          {
            q: 'Como confiro uma resposta que o corte pode afetar?',
            a: 'Três sinais sugerem risco: o tema envolve versões, preços, pessoas ou eventos; a resposta não traz fontes; ou o modelo foge de datas. Peça fontes e abra-as, confira o corte na página do provedor do modelo e cole texto atual no prompt quando importar.',
          },
          {
            q: 'Como saber se uma resposta usou busca ao vivo?',
            a: 'Os produtos costumam mostrar citações ou um indicador de busca quando ela rodou, mas a exibição varia por produto e versão; confira o aplicativo que você usa. Uma resposta sem citações e confiante sobre eventos recentes merece uma segunda fonte.',
          },
          {
            q: 'Quais produtos de IA na nuvem buscam na web, segundo a documentação?',
            a: 'As páginas lidas descrevem a busca do ChatGPT como automática quando útil, e a busca web como ferramenta opcional nas APIs de Anthropic, Google, xAI, DeepSeek e Mistral. O Perplexity documenta uma Search API e uma Agent API cujas ferramentas incluem web_search. O app Gemini e o app Grok não estavam entre as páginas lidas.',
          },
          {
            q: 'O que fazer se preciso de informação atual de um LLM local?',
            a: 'Monte um pipeline RAG (Retrieval-Augmented Generation). Ele recupera documentos atuais na hora da pergunta e os adiciona ao prompt. Entre as ferramentas locais estão LlamaIndex, LangChain e AnythingLLM; a configuração está em [RAG local 2026](/pt/local-llms/local-rag-2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Leituras relacionadas',
        items: [
          '[RAG explicado: Retrieval-Augmented Generation](/pt/prompt-engineering/rag-explained) — o RAG é o caminho principal para conhecimento atual em modelos locais',
          '[Alucinações da IA: por que a IA inventa coisas](/pt/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — conhecimento desatualizado é uma causa de respostas erradas confiantes',
          '[Limitações da IA: o que os LLMs não conseguem fazer](/pt/prompt-engineering/ai-limitations-what-llms-cant-do) — conhecimento fixo e falta de busca ao vivo entre outros limites',
          '[Datas de corte dos modelos de IA 2026: guia rápido](/pt/prompt-bites/ai-model-knowledge-cutoff-dates) — uma tabela fácil de percorrer com os mesmos dados de corte',
          '[Atualizações de modelos LLM locais 2026](/pt/local-llms/local-llm-model-updates-2026) — acompanha lançamentos de pesos abertos e como mudam os cortes',
        ],
      },
      sources: {
        title: 'Fontes',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — lido em 23 de dezembro de 2026',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — lido em 23 de dezembro de 2026',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — lido em 23 de dezembro de 2026',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — lido em 23 de dezembro de 2026',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — lido em 23 de dezembro de 2026',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — lido em 23 de dezembro de 2026',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — lido em 23 de dezembro de 2026',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — lido em 23 de dezembro de 2026',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — lido em 23 de dezembro de 2026',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — lido em 23 de dezembro de 2026',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — lido em 23 de dezembro de 2026',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — lido em 23 de dezembro de 2026',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — lido em 23 de dezembro de 2026',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — lido em 23 de dezembro de 2026',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — lido em 23 de dezembro de 2026',
          '[xAI: Models](https://docs.grok.com/developers/models) — lido em 23 de dezembro de 2026',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — lido em 23 de dezembro de 2026',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — lido em 23 de dezembro de 2026',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — lido em 23 de dezembro de 2026',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — lido em 23 de dezembro de 2026',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — lido em 23 de dezembro de 2026',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — lido em 23 de dezembro de 2026',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — lido em 23 de dezembro de 2026',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — lido em 23 de dezembro de 2026',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — lido em 23 de dezembro de 2026',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — lido em 23 de dezembro de 2026',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — lido em 23 de dezembro de 2026',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — lido em 23 de dezembro de 2026',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — lido em 23 de dezembro de 2026',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — lido em 23 de dezembro de 2026',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — lido em 23 de dezembro de 2026',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — lido em 23 de dezembro de 2026',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'AIの知識カットオフ日2026：モデル別・検索・GEO',
    seoTitle: 'AI知識カットオフ日2026｜主要モデルと検索・GEO',
    intro: '**AIの知識カットオフ日（ナレッジカットオフ）とは、モデルの学習データが終わる日付です。** クラウドのサービスは、その上にライブのWeb検索を足せる場合があります。ローカルモデルは、周辺のアプリやコードが検索や検索拡張生成（RAG）を足さない限り、検索層なしで動きます。このガイドでは、提供元のページが示すカットオフ日（2026年12月23日に読み取り）を一覧にし、カットオフとライブ検索を切り分け、示されたカットオフ日が「保証」ではなく「上限」である理由と、GEOへの影響を説明します。',
    metaDescription: 'Claude・GPT・Gemini・Grok・Qwen・Llamaの知識カットオフ日を提供元ページへのリンク付きで整理。ライブ検索とGEOが回答にどう影響するかも解説します。',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-ja.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI知識カットオフ',
    audience: 'AIモデルが情報をどこから得ているのか、そしてどう対応すべきかを理解したいユーザー、プロダクトチーム、マーケター',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**AIの知識カットオフ日とは、モデルの学習データが終わる日付です。** 2026年12月23日に読み取った提供元ページによると、対象モデルで示された最新のカットオフ日は2026年10月（Claude Opus 5.6、Sonnet 5.6）です。ライブ検索やRAGで、より新しい事実を補えます。',
    quickFacts: [
      '2026年12月23日に読み取った提供元ページが示すカットオフ日：**2026年10月**（Claude Opus 5.6、Sonnet 5.6）、**2026年6月**（Claude Fable 5.2、Claude Haiku 5.5、GPT-6.2 Sol、GPT-6.1 Terra）、**2026年5月**（GPT-6.3 Astra、GPT-6 Luna、Grok 4.7）',
      '**Gemini 4**のモデルカードは**2026年3月**と示し、一部の分野では知識が新しくない場合があると補足しています',
      '読み取った**Mistral Large 4**と**DeepSeek-V4.1**のページにはカットオフ日の記載がなく、**Qwen4**と**Qwen3.8**のモデルカードにもありません',
      'オープンウェイトのモデルカードが示す日付：**2026年1月**（Muse Glimmer 30B）、**2025年1月**（Gemma 4）、**2024年8月**（Llama 4 Scout）、**2024年6月**（Phi-4）',
      '示されたカットオフ日は上限です。2024年の論文は、実効的なカットオフが公表値と異なることが多いと報告し、Microsoftの開発者ブログのテストでは、カットオフから想定されるより古いライブラリのバージョンを覚えていたモデルが見つかりました',
      '**GEO**：OpenAIはChatGPT検索用のクローラー`OAI-SearchBot`を公開しています。ローカルモデルには、運用者が構築する検索パイプラインを通じて届きます',
    ],
    toc: [
      {
        label: '重要ポイント',
        anchor: 'key-takeaways',
      },
      {
        label: '知識カットオフとは',
        anchor: 'the-invisible-limit',
      },
      {
        label: 'カットオフ日は上限であり保証ではない',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: 'カットオフとライブ検索の違い',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: 'カットオフ日：クラウドモデル',
        anchor: 'full-model-table',
      },
      {
        label: 'カットオフ日：ローカルモデル',
        anchor: 'local-llm-table',
      },
      {
        label: 'ローカルモデルの問題',
        anchor: 'local-llm-problem',
      },
      {
        label: 'ユーザーにとっての意味',
        anchor: 'implications-for-users',
      },
      {
        label: '企業にとっての意味：GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'GEOの進め方',
        anchor: 'geo-solution',
      },
      {
        label: 'よくある質問',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'Basic understanding of how LLMs work',
      headline: 'AIの知識カットオフ日2026：モデル別・検索・GEO',
      description: '提供元ページが示すAIモデルの知識カットオフ日、ライブ検索とRAGが回答に与える影響、GEOへの意味を解説します。',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'ja',
      keywords: [
        'AI カットオフ',
        '知識カットオフ',
        'カットオフ日',
        'ナレッジカットオフ',
        'LLM カットオフ',
        'ChatGPT カットオフ',
        'Claude カットオフ',
        'Gemini カットオフ',
        'DeepSeek カットオフ',
        'ローカルLLM',
        'GEO対策',
        'RAG',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'AI Knowledge Cutoff',
        },
        {
          '@type': 'Thing',
          name: 'Generative Engine Optimization',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'ja'),
      url: 'https://www.promptquorum.com/ja/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ja',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'AIの知識カットオフ日とは何ですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '知識カットオフ日とは、モデルの学習データが終わる日付です。学習だけでは、それ以降の出来事はモデルに伝わりません。そのため、より新しい話題を聞くと、サービスが検索を足さず、最新のテキストも貼らない場合には、作り話や古い答えが返ることがあります。',
          },
        },
        {
          '@type': 'Question',
          name: '最も新しいカットオフ日を持つモデルはどれですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '2026年12月23日に読み取った提供元ページによると、Claude Opus 5.6とClaude Sonnet 5.6が2026年10月を示しており、ここで扱うモデルでは最新です。Claude Fable 5.2、Claude Haiku 5.5、GPT-6.2 Sol、GPT-6.1 Terraは2026年6月です。Mistral Large 4とDeepSeek-V4.1は、読み取ったページにカットオフ日の記載がありません。',
          },
        },
        {
          '@type': 'Question',
          name: 'ChatGPTのカットオフ日はいつで、なぜ最近のニュースを知っているのですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'OpenAIのモデルページによると、GPT-6.3 AstraとGPT-6 Lunaは2026年5月18日、GPT-6.2 SolとGPT-6.1 Terraは2026年6月1日です。OpenAIのヘルプページは、最新情報が役立つ質問ではChatGPTが自動でWebを検索することがあると述べており、最近のニュースは学習ではなく検索から来ている場合があります。ヘルプページは、ChatGPT検索が他の検索プロバイダーと提携することがあるとし、MicrosoftとShopifyのプライバシーポリシーへのリンクを載せていますが、個々の検索をどのプロバイダーが処理するかは示していません。',
          },
        },
        {
          '@type': 'Question',
          name: 'Gemini 4とDeepSeekは知識カットオフ日を示していますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Gemini 4のモデルカード（Argon、Carbon、Hydrogen、Neon）は2026年3月を示し、一部の分野では知識が新しくない場合があると補足しています。2026年12月23日に読み取ったDeepSeek APIの料金ページはdeepseek-flashとdeepseek-v4-proを掲載していますが、カットオフ日は示していません。',
          },
        },
        {
          '@type': 'Question',
          name: 'AIモデル自身にカットオフ日を聞いてもよいですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '聞いてもかまいませんが、返答は目安として扱ってください。モデルの答えは文書化された日付と異なることがあります。gradually.aiは、GPT-6.1 Terraが2024年6月と答えたテストを報告していますが、提供元ページは2026年6月1日を示しています。提供元のモデルページのほうが確かな情報源です。',
          },
        },
        {
          '@type': 'Question',
          name: 'LlamaやQwenなどのローカルLLMは知識の更新を受け取りますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ひとりでには更新されません。ディスク上の重みは、別のバージョンをダウンロードするまで同じです。新しいリリースは、モデルカードが示す場合は後の日付になります（Muse Glimmer 30Bは2026年1月、Gemma 4は2025年1月、Llama 4 Scoutは2024年8月）。読み取ったQwenのカードには記載がありません。',
          },
        },
        {
          '@type': 'Question',
          name: 'GEOとは何で、カットオフとどう関係しますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GEO（Generative Engine Optimization）とは、コンテンツがAI生成の回答に現れるようにする取り組みです。検索するAIでは、その検索ツールが届くページが経路になります。ローカルモデルのように検索しないAIでは、あなたのコンテンツを含む検索パイプラインが経路になります。',
          },
        },
        {
          '@type': 'Question',
          name: 'SEOでLlamaやQwenの回答に載ることはできますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '検索ツールなしで動くローカルモデルには、検索エンジン最適化は届きません。選択肢は、カットオフ前に学習データに含まれていること（リリース後はコントロールできません）、またはRAGパイプラインが渡すソースに含まれることで、後者は展開する組織が管理します。',
          },
        },
        {
          '@type': 'Question',
          name: 'カットオフの影響を受けそうな回答はどう確認すればよいですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'リスクのサインは3つです。話題がバージョン、価格、人物、出来事に関わる。回答に出典がない。モデルが日付についてぼかす。出典を求めて開き、提供元のモデルページでカットオフ日を確認し、重要な場合は最新のテキストをプロンプトに貼り付けてください。',
          },
        },
        {
          '@type': 'Question',
          name: '回答でライブ検索が使われたかどうかは分かりますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '検索が動いたとき、サービスは引用や検索の表示を出すことが多いですが、表示はサービスやバージョンで異なるため、お使いのアプリで確認してください。引用がなく、最近の出来事を自信ありげに語る回答は、別の情報源でも確かめる価値があります。',
          },
        },
        {
          '@type': 'Question',
          name: 'ドキュメントによると、どのクラウドAIがWebを検索しますか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '読み取ったページは、ChatGPTの検索を「役に立つときに自動」、Anthropic・Google・xAI・DeepSeek・MistralのAPIのWeb検索をオプトインのツールと説明しています。PerplexityはSearch APIと、ツールにweb_searchを含むAgent APIを掲載しています。GeminiアプリとGrokアプリは、読み取ったページの対象外でした。',
          },
        },
        {
          '@type': 'Question',
          name: 'ローカルLLMで最新情報が必要なときはどうすればよいですか？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'RAG（検索拡張生成）パイプラインを作ります。質問時に最新の文書を取得し、プロンプトに加えます。ローカルのツールにはLlamaIndex、LangChain、AnythingLLMなどがあり、設定はローカルRAG 2026にあります。',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '知識カットオフ日とは、モデルの学習データが終わる日付です。学習だけでは、プロンプト、検索ツール、検索拡張を通じて届かない限り、それ以降の出来事はモデルに伝わりません。',
          '提供元ページは、ChatGPTのWeb検索を「役に立つときに自動で行う」（ヘルプページは他の検索プロバイダーと提携することがあるとし、個々の検索をどのプロバイダーが処理するかは示していません）、Anthropic・Google・xAI・DeepSeek・MistralのAPIではオプトインのツールと説明しています。GeminiアプリとGrokアプリは、読み取ったページの対象外でした。',
          'ローカルモデルは検索層なしで提供されます。実行するアプリやコードが検索やRAGを足します。',
          '示されたカットオフ日は上限です。研究とMicrosoftの開発者ブログのテストは、モデルが知っていることが提供元の示す日付より古い場合があると報告しています。',
          '示されたカットオフ日：Claude Opus 5.6・Sonnet 5.6は2026年10月、Claude Fable 5.2・Haiku 5.5・GPT-6.2 Sol・GPT-6.1 Terraは2026年6月、GPT-6.3 Astra・GPT-6 Luna・Grok 4.7は2026年5月、Gemini 4は2026年3月、Muse Glimmer 30Bは2026年1月、Gemma 4は2025年1月、Llama 4 Scoutは2024年8月、Phi-4は2024年6月です。',
          'GEOでは、クラウドAIは提供元ページが挙げるクローラーや検索ツール（例：OAI-SearchBot）を通じてページに届きます。ローカルモデルがあなたのサイトに検索で届くのは、周囲のアプリやコードが検索ツールを足した場合だけで、そうでなければ学習データと、運用者が構築する検索パイプラインに頼ります。',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: '知識カットオフとは何か、なぜ見えにくいのか',
        content: [
          '<strong>知識カットオフ日とは、モデルの学習データが終わる日付です。</strong>モデルはその時点までのテキスト（Webページ、書籍、コード、論文）から学びました。それ以降の出来事、リリース、価格変更は、学習がモデルに与えたものに含まれません。',
          'ここから、ユーザーが見落としがちな失敗パターンが生まれます。モデルはカットオフ後の話題にも、流暢な文章を作るのが仕事なので、すらすらと答えられます。結果は、でっち上げの詳細や古い情報になり得ます。仕組みは[AIハルシネーション：AIが事実でないことを言う理由](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)で説明しています。',
          '多くのクラウドサービスはライブ検索を足しており、それが一般のユーザーからカットオフを隠します。検索が動くと、回答は取得したページとモデルの学習知識の混合になります。動かないと、回答は学習データだけに頼ります。各サービスがいつ検索するかは、以降のセクションで提供元ページに基づいて説明します。',
        ],
        callouts: [
          {
            type: 'info',
            label: 'クイックリファレンス',
            text: 'カットオフ日だけ知りたい場合は、主要モデルを一覧にした[AIモデル知識カットオフ日チートシート](/ja/prompt-bites/ai-model-knowledge-cutoff-dates)をご覧ください。',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: 'カットオフ日は上限であり、保証ではない',
        content: [
          '<strong>示されたカットオフ日は、学習データが届き得る最も遅い時点を表します。モデルがその期間をどれだけ知っているかは示しません。</strong>論文[Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958)（Cheng et al., 2024）は、実効的なカットオフが公表値と異なることが多いと報告し、新しいWebクロールのダンプに古いデータが含まれることや、重複排除の問題と結びつけています。',
          'Waldek Mastykarz氏による[Microsoft Developerブログの記事](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/)が一例です。GPT-5.6 Luna（表のGPT-6 Lunaとは別のモデル）の公式カットオフは2026年2月16日ですが、モデルはDev Proxyの知識をバージョン0.29.0（2025年6月25日リリース）あたりと答えたと報告しています。著者自身のテストでは、53バージョンにわたるDev Proxyの336タスクのうち61（18%）、SPFxの413タスクのうち61（15%）に合格しました。著者は、カットオフは上限であり能力の指標としては不十分だと結論し、自分のワークロードで試すことを勧めています。これらは著者の数値であり、PromptQuorumの測定ではありません。',
          '実務上の影響は2つです。1つ目に、モデル自身が答えるカットオフは文書化された日付と異なることがあります。第三者サイトのgradually.aiは、GPT-6.1 Terraが2024年6月と答えたテストを報告していますが、提供元ページは2026年6月1日を示しています。2つ目に、カットオフとリリース日は別の日付です。下の表の差は約2か月から約8か月です（月単位、概算）。',
        ],
        columns: ['モデル', '示されたカットオフ', 'リリース日', '提供元ページ'],
        rows: [
          {
            'モデル': 'Claude Opus 5.6',
            '示されたカットオフ': '2026-10',
            'リリース日': '2026-12-21',
            '提供元ページ': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            'モデル': 'Claude Fable 5.2',
            '示されたカットオフ': '2026-06',
            'リリース日': '2026-11-09',
            '提供元ページ': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            'モデル': 'Claude Opus 5.5 (旧世代)',
            '示されたカットオフ': '2026-06',
            'リリース日': '2026-09-22',
            '提供元ページ': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            'モデル': 'Gemini 3.8 Flash',
            '示されたカットオフ': '2026-03',
            'リリース日': '2026-09-02 (モデルカード)',
            '提供元ページ': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            'モデル': 'Llama 4 Scout',
            '示されたカットオフ': '2024-08',
            'リリース日': '2025-04-05',
            '提供元ページ': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            'モデル': 'Phi-4',
            '示されたカットオフ': '2024-06',
            'リリース日': '2024-12-12',
            '提供元ページ': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: 'カットオフとライブ検索は別のもの',
        content: [
          '<strong>学習カットオフはモデルの性質で、ライブ検索はその周りのサービスやAPIの機能です。</strong>クラウドサービスは両方を混ぜていることが多く、そのため混同されがちです。',
          '<strong>学習カットオフ</strong>はモデルの重みに組み込まれています。変えるには再学習かファインチューニングが必要なので、同じバージョンのモデルは、アプリでもAPIでも外部ツールでも同じカットオフを持ちます。',
          '<strong>ライブ検索層</strong>は、サービスやAPIの層で足されるツールです。回答時に動き、提供元がオンオフできます。表は、2026年12月23日に読み取った提供元ページの記載をまとめたものです。ページを読んでいない、または記載がない場合は、そのセルに明記しています。',
        ],
        columns: ['製品／API', '提供元ページの検索', '開始方法', '提供元ページ'],
        rows: [
          {
            '製品／API': 'ChatGPT',
            '提供元ページの検索': 'Web検索。検索ごとの提供元は記載なし',
            '開始方法': '有用なら自動。手動も可',
            '提供元ページ': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            '製品／API': 'Claudeアプリ',
            '提供元ページの検索': 'Web検索。Web結果の提供元は記載なし',
            '開始方法': 'プラン設定またはトグル。新Claudeはトグルなし',
            '提供元ページ': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            '製品／API': 'Claude API',
            '提供元ページの検索': 'web_searchツール',
            '開始方法': '開発者がリクエストに追加',
            '提供元ページ': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            '製品／API': 'Gemini API',
            '提供元ページの検索': 'Google検索によるグラウンディング',
            '開始方法': '開発者がgoogle_searchを追加',
            '提供元ページ': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            '製品／API': 'Grok API',
            '提供元ページの検索': 'Web SearchとX Searchツール',
            '開始方法': '開発者がtoolsで有効化',
            '提供元ページ': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            '製品／API': 'DeepSeek API',
            '提供元ページの検索': 'deepseek_web_searchツール',
            '開始方法': 'toolsでオプトイン。deepseek-flash向け',
            '提供元ページ': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            '製品／API': 'Mistral Agents API',
            '提供元ページの検索': 'web_searchツール',
            '開始方法': 'エージェントごとに有効化。Chat Completionsは不可',
            '提供元ページ': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            '製品／API': 'Perplexity API',
            '提供元ページの検索': 'Search API。Agent APIのweb_searchツール',
            '開始方法': 'Agent APIのツールとしてweb_searchを記載',
            '提供元ページ': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            '製品／API': 'ローカルモデル',
            '提供元ページの検索': '組み込みなし',
            '開始方法': 'アプリやコードが検索やRAGを追加',
            '提供元ページ': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-ja.webp',
        imageCaption: 'カットオフとライブ検索：提供元ページが述べる検索の扱い',
      },
      full_table: {
        id: 'full-model-table',
        title: '提供元が示すカットオフ日：クラウドモデル',
        content: [
          '表は、2026年12月23日に読み取った提供元ページの記載だけを使っています。読み取ったページにカットオフ日がない場合は、推定ではなくその旨をセルに書いています。「旧世代」「非推奨」と付けたモデルは、提供元ページがまだ掲載している過去のリリースです。',
          '<strong>クラウドモデル：</strong>',
        ],
        columns: ['モデル', '提供元', '示されたカットオフ', '提供元ページ'],
        rows: CLOUD_MODELS.map(m => ({
          'モデル': nm(m.modelName, 'ja'),
          '提供元': m.vendor,
          '示されたカットオフ': m.cutoffVerified ? m.cutoffDate : NOT_STATED['ja'],
          '提供元ページ': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: '2026年12月23日に読み取った提供元ページによると、クラウドモデルの示されたカットオフ日は2023年10月（GPT-4o、非推奨）から2026年10月（Claude Opus 5.6、Sonnet 5.6）までで、読み取ったページのうち2つはカットオフ日を示していません。',
          },
          {
            type: 'in-plain-terms',
            text: '検索ツールを持つクラウドモデルは、答えながら調べものができます。持たないモデルは、カットオフ前に学んだ内容と、プロンプトに貼り付けた内容で答えます。',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: '提供元が示すカットオフ日：ローカル／オープンウェイトモデル',
        content: [
          '<strong>ローカルで動かせるオープンウェイトモデル：</strong>以下のモデルカードは2026年12月23日に読み取りました。モデルカードは重みについての記載であり、検索は実行するアプリやコードが足します。オープンウェイトであっても、手元のハードウェアで動くとは限りません。Mistral 5 Flashのページは総パラメータ422B、アクティブ24Bと記載しており、ローカル実行の案内はありません。',
        ],
        columns: ['モデル', '提供元', '示されたカットオフ', 'ライセンス', 'モデルカード'],
        rows: LOCAL_MODELS.map(m => ({
          'モデル': m.modelName,
          '提供元': m.vendor,
          '示されたカットオフ': m.cutoffVerified ? m.cutoffDate : NOT_STATED['ja'],
          'ライセンス': m.license === 'Open weights' ? 'オープンウェイト' : m.license,
          'モデルカード': `[モデルカード](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: '重要な点',
            text: 'これらのモデルについて読み取ったモデルカードやページには、組み込みの検索層の記載がありません。ローカルモデルは、重みと、アプリやコードが渡す情報（貼り付けたテキストやRAGパイプラインなど）で答えます。',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: 'ローカルモデルの問題：固定された重みで答える',
        content: [
          '<strong>ローカルモデルを動かすとき（Ollama、LM Studio、llama.cppなど）、その知識は固定された重みから来ます。</strong>ディスク上の重みは、別のバージョンをダウンロードするまで変わりません。',
          '新しいリリースがカットオフを変えるのは、そちらに乗り換えたときだけです。上の表が示すとおり、リリース間の差は大きくなり得ます。Phi-4は2024年6月、Gemma 4は2025年1月、Muse Glimmer 30Bは2026年1月です。',
          '失敗のパターンは予測できます。カットオフ後に社名を変えた会社について聞かれると、古い名前を使うかもしれません。カットオフ後に発売された製品について聞かれると、もっともらしい説明を作るか、知らないと答えるかもしれません。',
          '<strong>ローカルモデルを使ったアプリケーション（社内チャットボット、コードアシスタント、文書ツール）も同じ性質を持ちます。</strong>新しい事実についての回答は、アプリが渡す検索結果やコンテキストに左右されます。',
        ],
        columns: ['シナリオ', '検索付きクラウドモデル', 'RAGなしのローカルモデル'],
        rows: [
          {
            'シナリオ': '今日のニュースを聞く',
            '検索付きクラウドモデル': '最新のページを取得できる',
            'RAGなしのローカルモデル': '知らないと答えるか、作り話をする',
          },
          {
            'シナリオ': '最近の製品発表を聞く',
            '検索付きクラウドモデル': '最新の仕様を検索できる',
            'RAGなしのローカルモデル': 'カットオフ前なら知っている',
          },
          {
            'シナリオ': '自社について聞く（カットオフ後）',
            '検索付きクラウドモデル': '公開ページを取得できる',
            'RAGなしのローカルモデル': '学習データにない',
          },
          {
            'シナリオ': '競合の社名変更を聞く',
            '検索付きクラウドモデル': '現在の名前を見つけられる',
            'RAGなしのローカルモデル': '古い名前を使うことがある',
          },
          {
            'シナリオ': '新しい規制について聞く',
            '検索付きクラウドモデル': '最新の条文を取得できる',
            'RAGなしのローカルモデル': '規制前の知識のみ',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: 'ローカルLLMの限界',
            text: 'カットオフ以外にローカルLLMにできること・できないことの詳細は、[ローカルLLMの限界](/ja/local-llms/local-llm-limitations)をご覧ください。',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: 'ユーザーにとっての意味：AIの回答を確認すべきとき',
        content: [
          '<strong>いちばん簡単なルールは、その答えがモデルのカットオフ日以降に変わっている可能性があるかを考えることです。</strong>可能性があるなら、特に医療・法務・金融・技術の話題では、別の情報源で確認してください。これは一般的な目安であり、専門家による助言や法的助言ではありません。',
          'サービスごとにカットオフ後の質問の扱いが違うため、答えが何に基づくかも変わります。',
        ],
        columns: ['AIシステム', '回答の根拠', '確認方法'],
        rows: [
          {
            'AIシステム': 'ChatGPT',
            '回答の根拠': '学習データ。検索が動けばWeb検索も',
            '確認方法': '出典を求めて開く',
          },
          {
            'AIシステム': 'Claudeアプリ',
            '回答の根拠': '学習データ。プランやトグルで検索',
            '確認方法': '検索設定を確認。テキストを貼る',
          },
          {
            'AIシステム': 'GeminiまたはGrok',
            '回答の根拠': '学習データ。ツール使用時は検索も',
            '確認方法': '引用を探す。重要な事実を確認',
          },
          {
            'AIシステム': 'Perplexity',
            '回答の根拠': '取得した出典（APIでは検索はツール）',
            '確認方法': '引用先のページを開く',
          },
          {
            'AIシステム': 'ローカルモデル',
            '回答の根拠': '学習データ。貼り付けや取得した内容',
            '確認方法': '最新テキストを貼る。RAGを作る',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'ハルシネーションのリスク',
            text: 'リスクが最も高いのは、カットオフ後の出来事について、モデルが知っている話に似た質問をしたときです。答えは流暢でも誤っている可能性があります。出典を求めて、開いて確かめてください。',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: '企業にとっての意味：AIシステム別のGEO',
        content: [
          '<strong>GEO（Generative Engine Optimization）とは、ブランド、製品、コンテンツがAI生成の回答に現れるようにする取り組みです。</strong>Webを検索するサービスでは、SEOと重なります。AIが引用できるのは、検索ツールが届くものだけだからです。',
          'OpenAIの[ボットのページ](https://developers.openai.com/api/docs/bots)は、`OAI-SearchBot`がChatGPTの検索機能にWebサイトを表示するために使われること、オプトアウトしたサイトはChatGPT検索の回答に表示されないこと（ナビゲーション用リンクとしては表示され得ます）、robots.txtの変更が反映されるまで約24時間かかることを述べています。日本のAI検索事業者[Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources)は、日本語のサービス探しの質問に対する各エンジン300回答の自社計測で、PR TIMESのプレスリリースのページがChatGPTの73回答（24.3%、2026年10月1日計測）、Geminiの89回答（29.7%、2026年10月12日計測）で引用されたと報告しています。',
          '構造化データ、権威ある情報源の組み合わせ、Xでの存在感は、実務家がよく挙げる助言です。読み取った提供元ページはこれらをランキングのルールとしては述べていないため、文書化された要件ではなく実践として扱ってください。ローカルモデルがあなたのサイトに検索で届くのは、周囲のアプリやコードが検索ツールを足した場合だけです。そうでなければ、学習データ（カットオフ前）と、運用者が構築する検索パイプラインを使います。表で経路を整理します。',
        ],
        columns: ['AIシステム', 'Webへの届き方', '確認すること'],
        rows: [
          {
            'AIシステム': 'ChatGPT',
            'Webへの届き方': 'OAI-SearchBotの索引。検索ごとの提供元は記載なし',
            '確認すること': 'robots.txtでOAI-SearchBotを許可',
          },
          {
            'AIシステム': 'Gemini',
            'Webへの届き方': 'Google検索のグラウンディング（APIツール）',
            '確認すること': 'Google検索にインデックスされている',
          },
          {
            'AIシステム': 'Grok',
            'Webへの届き方': 'Web SearchとX Search（API）',
            '確認すること': 'クロール可能なページ。公開Xポスト',
          },
          {
            'AIシステム': 'Claude',
            'Webへの届き方': 'web_searchツール。アプリはプラン設定',
            '確認すること': 'クロール可能で題名が明確なページ',
          },
          {
            'AIシステム': 'Perplexity',
            'Webへの届き方': 'Search API。Agent APIのweb_search',
            '確認すること': 'クロール可能で構造が明確なページ',
          },
          {
            'AIシステム': 'ローカルモデル',
            'Webへの届き方': '運用者が足す検索ツールやRAG',
            '確認すること': '取り込める知識ベース',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'ローカルモデルの死角',
            text: '検索エンジン向けに最適化せよという助言は、検索ツールを持たないLlama、Qwen、Gemma、Phiの社内展開には届きません。検索ツールがなければ、そうした展開は学習データ（カットオフ前）と、運用者が構築する検索パイプラインが渡すものをもとに答えます。',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-ja.webp',
        imageCaption: 'AIシステム別のGEO：検索経由の経路とRAG経由の経路',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'GEOの進め方：クラウドとローカルの2本立て',
        content: [
          '<strong>2026年のGEOは、検索するAI向けのクロール可能なページと、検索しないAI向けのRAG対応ソースの2本立てで進められます。</strong>前者だけを扱う計画は、ローカルモデルの展開を取りこぼします。',
          '<strong>トラック1：クラウドAI（検索ベース）</strong>ページをクロール可能に保ち、掲載されたいエンジンのクローラー（ChatGPT検索ならOAI-SearchBot）をrobots.txtで止めていないかを確認し、明確なタイトルと結論先行の文章を公開し、構造化データを一般的な実践として足します。',
          '<strong>トラック2：ローカルAI（RAGベース）</strong>学習データは自分では動かせないので、経路は運用者が構築するパイプラインになります。機械可読なソース（Markdown、JSON、OpenAPI仕様）を公開し、ブランドの事実を安定した形式で保ちます。',
          'トラック1は通常、SEOの一環としてすでに動いています。トラック2は新しい作業で、機械が取り込むための形式でコンテンツを用意します。',
        ],
        numberedItems: [
          'AIでの見え方を確認する：ChatGPT、Gemini、Grok、Perplexity、ローカルのLlamaやQwenに、ブランドについて個別に尋ねる',
          'クラウドの不足：robots.txtとインデックスを確認し、タイトル、結論先行の文章、構造化データを改善する',
          'ローカルの不足：RAGが取り込める機械可読な知識ベースを用意する',
          'ブランドの事実（名称、説明、機能）を一つの正規の形式で保ち、リリースごとに更新する',
          '四半期ごとに確認を繰り返して変化を記録する。検索ツールとモデルのバージョンは変わるためです',
        ],
        callouts: [
          {
            type: 'info',
            label: 'ローカルRAGの資料',
            text: '自前のローカルモデルに最新の知識を与える技術面は、[ローカルRAG 2026：おすすめツールとセットアップ](/ja/local-llms/local-rag-2026)と[ローカルLLMによる企業向けRAG](/ja/local-llms/corporate-rag-local-llms)をご覧ください。',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: 'よくある質問',
        faqs: [
          {
            q: 'AIの知識カットオフ日とは何ですか？',
            a: '知識カットオフ日とは、モデルの学習データが終わる日付です。学習だけでは、それ以降の出来事はモデルに伝わりません。そのため、より新しい話題を聞くと、サービスが検索を足さず、最新のテキストも貼らない場合には、作り話や古い答えが返ることがあります。',
          },
          {
            q: '最も新しいカットオフ日を持つモデルはどれですか？',
            a: '2026年12月23日に読み取った提供元ページによると、Claude Opus 5.6とClaude Sonnet 5.6が2026年10月を示しており、ここで扱うモデルでは最新です。Claude Fable 5.2、Claude Haiku 5.5、GPT-6.2 Sol、GPT-6.1 Terraは2026年6月です。Mistral Large 4とDeepSeek-V4.1は、読み取ったページにカットオフ日の記載がありません。',
          },
          {
            q: 'ChatGPTのカットオフ日はいつで、なぜ最近のニュースを知っているのですか？',
            a: 'OpenAIのモデルページによると、GPT-6.3 AstraとGPT-6 Lunaは2026年5月18日、GPT-6.2 SolとGPT-6.1 Terraは2026年6月1日です。OpenAIのヘルプページは、最新情報が役立つ質問ではChatGPTが自動でWebを検索することがあると述べており、最近のニュースは学習ではなく検索から来ている場合があります。ヘルプページは、ChatGPT検索が他の検索プロバイダーと提携することがあるとし、MicrosoftとShopifyのプライバシーポリシーへのリンクを載せていますが、個々の検索をどのプロバイダーが処理するかは示していません。',
          },
          {
            q: 'Gemini 4とDeepSeekは知識カットオフ日を示していますか？',
            a: 'Gemini 4のモデルカード（Argon、Carbon、Hydrogen、Neon）は2026年3月を示し、一部の分野では知識が新しくない場合があると補足しています。2026年12月23日に読み取ったDeepSeek APIの料金ページはdeepseek-flashとdeepseek-v4-proを掲載していますが、カットオフ日は示していません。',
          },
          {
            q: 'AIモデル自身にカットオフ日を聞いてもよいですか？',
            a: '聞いてもかまいませんが、返答は目安として扱ってください。モデルの答えは文書化された日付と異なることがあります。gradually.aiは、GPT-6.1 Terraが2024年6月と答えたテストを報告していますが、提供元ページは2026年6月1日を示しています。提供元のモデルページのほうが確かな情報源です。',
          },
          {
            q: 'LlamaやQwenなどのローカルLLMは知識の更新を受け取りますか？',
            a: 'ひとりでには更新されません。ディスク上の重みは、別のバージョンをダウンロードするまで同じです。新しいリリースは、モデルカードが示す場合は後の日付になります（Muse Glimmer 30Bは2026年1月、Gemma 4は2025年1月、Llama 4 Scoutは2024年8月）。読み取ったQwenのカードには記載がありません。',
          },
          {
            q: 'GEOとは何で、カットオフとどう関係しますか？',
            a: 'GEO（Generative Engine Optimization）とは、コンテンツがAI生成の回答に現れるようにする取り組みです。検索するAIでは、その検索ツールが届くページが経路になります。ローカルモデルのように検索しないAIでは、あなたのコンテンツを含む検索パイプラインが経路になります。',
          },
          {
            q: 'SEOでLlamaやQwenの回答に載ることはできますか？',
            a: '検索ツールなしで動くローカルモデルには、検索エンジン最適化は届きません。選択肢は、カットオフ前に学習データに含まれていること（リリース後はコントロールできません）、またはRAGパイプラインが渡すソースに含まれることで、後者は展開する組織が管理します。',
          },
          {
            q: 'カットオフの影響を受けそうな回答はどう確認すればよいですか？',
            a: 'リスクのサインは3つです。話題がバージョン、価格、人物、出来事に関わる。回答に出典がない。モデルが日付についてぼかす。出典を求めて開き、提供元のモデルページでカットオフ日を確認し、重要な場合は最新のテキストをプロンプトに貼り付けてください。',
          },
          {
            q: '回答でライブ検索が使われたかどうかは分かりますか？',
            a: '検索が動いたとき、サービスは引用や検索の表示を出すことが多いですが、表示はサービスやバージョンで異なるため、お使いのアプリで確認してください。引用がなく、最近の出来事を自信ありげに語る回答は、別の情報源でも確かめる価値があります。',
          },
          {
            q: 'ドキュメントによると、どのクラウドAIがWebを検索しますか？',
            a: '読み取ったページは、ChatGPTの検索を「役に立つときに自動」、Anthropic・Google・xAI・DeepSeek・MistralのAPIのWeb検索をオプトインのツールと説明しています。PerplexityはSearch APIと、ツールにweb_searchを含むAgent APIを掲載しています。GeminiアプリとGrokアプリは、読み取ったページの対象外でした。',
          },
          {
            q: 'ローカルLLMで最新情報が必要なときはどうすればよいですか？',
            a: 'RAG（検索拡張生成）パイプラインを作ります。質問時に最新の文書を取得し、プロンプトに加えます。ローカルのツールにはLlamaIndex、LangChain、AnythingLLMなどがあり、設定は[ローカルRAG 2026](/ja/local-llms/local-rag-2026)にあります。',
          },
        ],
      },
      relatedReading: {
        title: '関連記事',
        items: [
          '[RAGとは：検索拡張生成](/ja/prompt-engineering/rag-explained) — RAGはローカルモデルが最新知識を得る主な方法です',
          '[AIハルシネーション：AIが事実でないことを言う理由](/ja/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 古い知識は自信ありげな誤答の一因です',
          '[AIの限界：LLMにできないこと](/ja/prompt-engineering/ai-limitations-what-llms-cant-do) — 固定された知識とライブ検索の欠如を含む限界を扱います',
          '[AIモデル知識カットオフ日2026：チートシート](/ja/prompt-bites/ai-model-knowledge-cutoff-dates) — 同じカットオフ日データを一覧にした表です',
          '[ローカルLLMモデル更新情報2026](/ja/local-llms/local-llm-model-updates-2026) — オープンウェイトのリリースとカットオフへの影響を追跡します',
        ],
      },
      sources: {
        title: '出典',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — 2026年12月23日に読み取り',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — 2026年12月23日に読み取り',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — 2026年12月23日に読み取り',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — 2026年12月23日に読み取り',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — 2026年12月23日に読み取り',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — 2026年12月23日に読み取り',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — 2026年12月23日に読み取り',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — 2026年12月23日に読み取り',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — 2026年12月23日に読み取り',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — 2026年12月23日に読み取り',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — 2026年12月23日に読み取り',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — 2026年12月23日に読み取り',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — 2026年12月23日に読み取り',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — 2026年12月23日に読み取り',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — 2026年12月23日に読み取り',
          '[xAI: Models](https://docs.grok.com/developers/models) — 2026年12月23日に読み取り',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — 2026年12月23日に読み取り',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — 2026年12月23日に読み取り',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — 2026年12月23日に読み取り',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — 2026年12月23日に読み取り',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — 2026年12月23日に読み取り',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — 2026年12月23日に読み取り',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — 2026年12月23日に読み取り',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — 2026年12月23日に読み取り',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — 2026年12月23日に読み取り',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — 2026年12月23日に読み取り',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — 2026年12月23日に読み取り',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — 2026年12月23日に読み取り',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — 2026年12月23日に読み取り',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — 2026年12月23日に読み取り',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — 2026年12月23日に読み取り',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — 2026年12月23日に読み取り',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'تواريخ انقطاع معرفة الذكاء الاصطناعي 2026: البحث وGEO',
    seoTitle: 'تواريخ انقطاع معرفة نماذج الذكاء الاصطناعي 2026 وGEO',
    intro: '**تاريخ انقطاع المعرفة (knowledge cutoff) في الذكاء الاصطناعي هو التاريخ الذي تنتهي عنده بيانات تدريب النموذج.** يمكن للمنتجات السحابية أن تضيف فوقه بحثًا حيًا في الويب. أما النموذج المحلي فيعمل دون طبقة بحث، ما لم يضف التطبيق أو الشيفرة المحيطة به بحثًا أو استرجاعًا (RAG). يسرد هذا الدليل تواريخ الانقطاع التي تذكرها صفحات الجهات المزوِّدة (قُرئت في 23 ديسمبر 2026)، ويفرّق بين الانقطاع والبحث الحي، ويبيّن لماذا يُعدّ التاريخ المذكور حدًّا أقصى لا ضمانًا، ويشرح معنى ذلك لـ GEO.',
    metaDescription: 'تواريخ انقطاع معرفة Claude وGPT وGemini وGrok وQwen وLlama مع رابط صفحة كل جهة مزوِّدة، وكيف يغيّر البحث الحي وGEO الإجابة.',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-ar.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15 دقيقة للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'تاريخ انقطاع معرفة الذكاء الاصطناعي',
    audience: 'المستخدمون وفرق المنتجات والمسوّقون الذين يحتاجون إلى فهم مصدر معلومات نماذج الذكاء الاصطناعي وما ينبغي فعله حيال ذلك',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**تاريخ انقطاع المعرفة هو التاريخ الذي تنتهي عنده بيانات تدريب النموذج.** بحسب صفحات الجهات المزوِّدة المقروءة في 23 ديسمبر 2026، أحدث انقطاع مذكور بين النماذج المشمولة هو أكتوبر 2026 (Claude Opus 5.6 وSonnet 5.6)؛ ويمكن للبحث الحي أو RAG إضافة وقائع أحدث.',
    quickFacts: [
      'تذكر صفحات الجهات المزوِّدة المقروءة في 23 ديسمبر 2026: **أكتوبر 2026** (Claude Opus 5.6 وSonnet 5.6)، و**يونيو 2026** (Claude Fable 5.2 وClaude Haiku 5.5 وGPT-6.2 Sol وGPT-6.1 Terra)، و**مايو 2026** (GPT-6.3 Astra وGPT-6 Luna وGrok 4.7)',
      'تذكر بطاقات **Gemini 4** تاريخ **مارس 2026** وتضيف أن المعرفة قد تكون أقل حداثة في بعض المجالات',
      'صفحتا **Mistral Large 4** و**DeepSeek-V4.1** المقروءتان لا تذكران تاريخ انقطاع، وكذلك بطاقتا **Qwen4** و**Qwen3.8**',
      'تذكر بطاقات النماذج مفتوحة الأوزان: **يناير 2026** (Muse Glimmer 30B)، و**يناير 2025** (Gemma 4)، و**أغسطس 2024** (Llama 4 Scout)، و**يونيو 2024** (Phi-4)',
      'التاريخ المذكور حدّ أقصى: تفيد ورقة بحثية من 2024 بأن تواريخ الانقطاع الفعلية كثيرًا ما تختلف عن المعلنة، ووجد اختبار في مدونة مطوّري Microsoft نموذجًا يعرف إصدارًا أقدم من مكتبة مما يوحي به تاريخ انقطاعه',
      '**GEO**: توثّق OpenAI الزاحف `OAI-SearchBot` لبحث ChatGPT؛ ويكون الوصول إلى النموذج المحلي عبر خط الاسترجاع الذي تبنيه الجهة التي تنشره',
    ],
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: 'key-takeaways',
      },
      {
        label: 'ما هو تاريخ انقطاع المعرفة',
        anchor: 'the-invisible-limit',
      },
      {
        label: 'تاريخ الانقطاع حدّ أقصى لا ضمان',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: 'الانقطاع مقابل البحث الحي',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: 'تواريخ الانقطاع: النماذج السحابية',
        anchor: 'full-model-table',
      },
      {
        label: 'تواريخ الانقطاع: النماذج المحلية',
        anchor: 'local-llm-table',
      },
      {
        label: 'مشكلة النماذج المحلية',
        anchor: 'local-llm-problem',
      },
      {
        label: 'ما يعنيه ذلك للمستخدمين',
        anchor: 'implications-for-users',
      },
      {
        label: 'ما يعنيه ذلك للشركات: GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'حل GEO',
        anchor: 'geo-solution',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'فهم أساسي لكيفية عمل نماذج اللغة الكبيرة',
      headline: 'تواريخ انقطاع معرفة الذكاء الاصطناعي 2026: البحث وGEO',
      description: 'تواريخ انقطاع معرفة نماذج الذكاء الاصطناعي كما تذكرها صفحات الجهات المزوِّدة، وكيف يغيّر البحث الحي وRAG الإجابات، ومعنى ذلك لـ GEO.',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'ar',
      keywords: [
        'تاريخ انقطاع معرفة الذكاء الاصطناعي',
        'knowledge cutoff',
        'تاريخ الانقطاع 2026',
        'تاريخ انقطاع ChatGPT',
        'تاريخ انقطاع Claude',
        'تاريخ انقطاع Gemini',
        'تاريخ انقطاع DeepSeek',
        'النماذج المحلية',
        'استراتيجية GEO',
        'تحسين محركات الإجابة التوليدية',
        'RAG مقابل SEO',
        'البحث الحي',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'تاريخ انقطاع معرفة الذكاء الاصطناعي',
        },
        {
          '@type': 'Thing',
          name: 'تحسين محرك التوليد',
        },
        {
          '@type': 'Thing',
          name: 'نموذج اللغة الكبير المحلي',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'ar'),
      url: 'https://www.promptquorum.com/ar/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ar',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'ما هو تاريخ انقطاع معرفة الذكاء الاصطناعي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'تاريخ انقطاع المعرفة هو التاريخ الذي تنتهي عنده بيانات تدريب النموذج. التدريب وحده لا يمنح النموذج شيئًا عن الأحداث اللاحقة، فقد يتلقى السؤال عن شيء أحدث إجابة مختلَقة أو قديمة إذا لم يضف المنتج بحثًا ولم تلصق نصًا حديثًا.',
          },
        },
        {
          '@type': 'Question',
          name: 'أي نموذج له أحدث تاريخ انقطاع؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'بحسب صفحات الجهات المزوِّدة المقروءة في 23 ديسمبر 2026، يذكر Claude Opus 5.6 وClaude Sonnet 5.6 أكتوبر 2026، وهو أحدث انقطاع بين النماذج المشمولة هنا. ويذكر Claude Fable 5.2 وClaude Haiku 5.5 وGPT-6.2 Sol وGPT-6.1 Terra يونيو 2026. ولا يذكر Mistral Large 4 وDeepSeek-V4.1 أي تاريخ في الصفحات المقروءة.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما تاريخ انقطاع ChatGPT ولماذا يعرف الأخبار الحديثة؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'بحسب صفحة نماذج OpenAI، يذكر GPT-6.3 Astra وGPT-6 Luna تاريخ 18 مايو 2026، ويذكر GPT-6.2 Sol وGPT-6.1 Terra تاريخ 1 يونيو 2026. وتقول صفحة المساعدة لدى OpenAI إن ChatGPT قد يبحث في الويب تلقائيًا عندما يفيد السؤال معلومات حديثة، فقد تأتي الأخبار الحديثة من البحث لا من التدريب. وتقول صفحة المساعدة إن بحث ChatGPT يتعاون أحيانًا مع جهات بحث أخرى، وتورد روابط سياسات الخصوصية لدى Microsoft وShopify؛ لكنها لا تذكر أي جهة تتولى بحثًا بعينه.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يذكر Gemini 4 وDeepSeek تاريخ انقطاع للمعرفة؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'تذكر بطاقات Gemini 4 (Argon وCarbon وHydrogen وNeon) مارس 2026 وتضيف أن المعرفة قد تكون أقل حداثة في بعض المجالات. أما صفحة أسعار واجهة DeepSeek المقروءة في 23 ديسمبر 2026 فتسرد deepseek-flash وdeepseek-v4-pro ولا تذكر تاريخ انقطاع.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل أستطيع سؤال نموذج الذكاء الاصطناعي عن تاريخ انقطاعه؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'يمكنك ذلك، لكن اعتبر الجواب مؤشرًا فقط. فقد يختلف جواب النموذج عن التاريخ الموثَّق؛ وأوردت gradually.ai اختبارًا ذكر فيه GPT-6.1 Terra يونيو 2024 بينما تذكر صفحة الجهة المزوِّدة 1 يونيو 2026. وصفحة النموذج لدى الجهة المزوِّدة مصدر أفضل.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل تتلقى النماذج المحلية مثل Llama وQwen تحديثات معرفية؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ليس من تلقاء نفسها. تبقى الأوزان على قرصك كما هي حتى تنزّل إصدارًا آخر. وتذكر الإصدارات الأحدث انقطاعًا أحدث حين تعطيه بطاقة النموذج (Muse Glimmer 30B يناير 2026، وGemma 4 يناير 2025، وLlama 4 Scout أغسطس 2024)، بينما لا تذكر بطاقات Qwen المقروءة أي تاريخ.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما هو GEO وما علاقته بتواريخ الانقطاع؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GEO (تحسين محركات الإجابة التوليدية) هو ممارسة جعل محتواك يظهر في إجابات يولّدها الذكاء الاصطناعي. ومع الذكاء الاصطناعي الذي يبحث يكون المسار عبر صفحات تصل إليها أداة بحثه. ومع الذي لا يبحث، مثل النموذج المحلي، يكون المسار عبر خط استرجاع يتضمن محتواك.',
          },
        },
        {
          '@type': 'Question',
          name: 'هل يساعد SEO في ظهور محتواي في إجابات Llama أو Qwen؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'لا يصل تحسين محركات البحث إلى نموذج محلي يعمل بلا أداة بحث. خياراتك أن تكون في بيانات تدريبه قبل انقطاعه (وهو خارج سيطرتك بعد الإصدار) أو أن تكون في المصادر التي يوفرها خط RAG، وتتحكم به المؤسسة التي تنشره.',
          },
        },
        {
          '@type': 'Question',
          name: 'كيف أتحقق من إجابة قد يؤثر فيها تاريخ الانقطاع؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ثلاث إشارات تدل على الخطر: يتعلق الموضوع بإصدارات أو أسعار أو أشخاص أو أحداث؛ لا تذكر الإجابة مصادر؛ أو يتحفظ النموذج في التواريخ. اطلب المصادر وافتحها، وراجع تاريخ الانقطاع في صفحة النموذج لدى الجهة المزوِّدة، وألصق نصًا حديثًا في الموجّه عندما يهم الأمر.',
          },
        },
        {
          '@type': 'Question',
          name: 'كيف أعرف إن كانت الإجابة استخدمت بحثًا حيًا؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'غالبًا ما تعرض المنتجات اقتباسات أو مؤشر بحث عندما يعمل البحث، لكن العرض يختلف باختلاف المنتج والإصدار، فتحقق من التطبيق الذي تستخدمه. وإجابة بلا اقتباسات تروي أحداثًا حديثة بثقة تستحق مصدرًا ثانيًا.',
          },
        },
        {
          '@type': 'Question',
          name: 'أي منتجات الذكاء الاصطناعي السحابية تبحث في الويب بحسب وثائقها؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'تصف الصفحات المقروءة بحث ChatGPT بأنه تلقائي عند الفائدة، وبحث الويب بأنه أداة اختيارية في واجهات Anthropic وGoogle وxAI وDeepSeek وMistral. وتوثّق Perplexity واجهة Search API وواجهة Agent API تتضمن أدواتها web_search. ولم يكن تطبيق Gemini ولا تطبيق Grok ضمن الصفحات المقروءة.',
          },
        },
        {
          '@type': 'Question',
          name: 'ماذا أفعل إن احتجت معلومات حديثة من نموذج لغوي محلي؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'ابنِ خط RAG (التوليد المعزز بالاسترجاع). يسترجع مستندات حديثة وقت السؤال ويضيفها إلى الموجّه. ومن الأدوات المحلية LlamaIndex وLangChain وAnythingLLM؛ وتجد الإعداد في RAG المحلي 2026.',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'تاريخ انقطاع المعرفة هو التاريخ الذي تنتهي عنده بيانات تدريب النموذج. التدريب وحده لا يمنح النموذج شيئًا عن الأحداث اللاحقة ما لم تصله عبر الموجّه أو أداة بحث أو استرجاع.',
          'تصف صفحات الجهات المزوِّدة بحث الويب في ChatGPT بأنه تلقائي عندما يكون مفيدًا (وتقول صفحة المساعدة إنه يتعاون أحيانًا مع جهات بحث أخرى ولا تذكر أي جهة تتولى بحثًا بعينه)، وتصفه في واجهات Anthropic وGoogle وxAI وDeepSeek وMistral بأنه أداة اختيارية. لم يكن تطبيق Gemini ولا تطبيق Grok ضمن الصفحات المقروءة.',
          'تُسلَّم النماذج المحلية دون طبقة بحث. والتطبيق أو الشيفرة التي تشغّلها تضيف البحث أو RAG.',
          'التاريخ المذكور حدّ أقصى. تفيد دراسة واختبار في مدونة مطوّري Microsoft بأن ما يعرفه النموذج قد يكون أقدم من التاريخ الذي تذكره الجهة المزوِّدة.',
          'تواريخ الانقطاع المذكورة: Claude Opus 5.6 وSonnet 5.6 أكتوبر 2026؛ Claude Fable 5.2 وHaiku 5.5 وGPT-6.2 Sol وGPT-6.1 Terra يونيو 2026؛ GPT-6.3 Astra وGPT-6 Luna وGrok 4.7 مايو 2026؛ Gemini 4 مارس 2026؛ Muse Glimmer 30B يناير 2026؛ Gemma 4 يناير 2025؛ Llama 4 Scout أغسطس 2024؛ Phi-4 يونيو 2024.',
          'في GEO، يصل الذكاء الاصطناعي السحابي إلى الصفحات عبر زواحف وأدوات بحث تسمّيها صفحات الجهات المزوِّدة (مثل OAI-SearchBot). ولا يصل النموذج المحلي إلى موقعك عبر البحث إلا إذا أضاف التطبيق أو الشيفرة المحيطة به أداة بحث؛ وإلا فإنه يعتمد على بيانات التدريب وعلى استرجاع تبنيه الجهة التي تنشره.',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: 'ما هو تاريخ انقطاع المعرفة ولماذا يمرّ دون أن يُلاحَظ',
        content: [
          '<strong>تاريخ انقطاع المعرفة هو التاريخ الذي تنتهي عنده بيانات تدريب النموذج.</strong> تعلّم النموذج من نصوص حتى تلك النقطة (صفحات ويب وكتب وشيفرة وأبحاث). أما الأحداث والإصدارات وتغيّرات الأسعار بعدها فليست ضمن ما منحه التدريب للنموذج.',
          'وينشأ عن ذلك خطأ يغفل عنه المستخدمون كثيرًا: يستطيع النموذج أن يجيب بطلاقة عن موضوع يلي انقطاعه، لأن إنتاج نص سلس هو ما يفعله. وقد تكون النتيجة تفصيلًا مختلَقًا أو قديمًا. يشرح [هلوسات الذكاء الاصطناعي: لماذا يختلق الذكاء الاصطناعي المعلومات](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) الآلية.',
          'تضيف منتجات سحابية كثيرة بحثًا حيًا يخفي تاريخ الانقطاع عن المستخدمين العاديين. فعندما يعمل البحث تمزج الإجابة بين صفحات مسترجَعة ومعرفة التدريب لدى النموذج. وعندما لا يعمل تعتمد الإجابة على بيانات التدريب وحدها. وتصف صفحات الجهات المزوِّدة في الأقسام التالية متى يبحث كل منتج.',
        ],
        callouts: [
          {
            type: 'info',
            label: 'مرجع سريع',
            text: 'تحتاج إلى تواريخ الانقطاع فقط؟ راجع [ورقة مرجعية لتواريخ انقطاع معرفة نماذج الذكاء الاصطناعي](/ar/prompt-bites/ai-model-knowledge-cutoff-dates)، وهي جدول سهل التصفح للنماذج الرئيسية.',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: 'تاريخ الانقطاع حدّ أقصى لا ضمان',
        content: [
          '<strong>يعطي تاريخ الانقطاع المذكور أبعد نقطة يمكن أن تبلغها بيانات التدريب، ولا يبيّن مدى معرفة النموذج بتلك الفترة.</strong> تفيد الورقة [Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958) (Cheng وآخرون، 2024) بأن تواريخ الانقطاع الفعلية كثيرًا ما تختلف عن المعلنة، وتربط ذلك ببيانات قديمة داخل نسخ زحف ويب أحدث وبمشكلات إزالة التكرار.',
          'يقدّم [منشور في مدونة Microsoft Developer](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) كتبه Waldek Mastykarz مثالًا. يذكر أن GPT-5.6 Luna (وهو نموذج مختلف عن GPT-6 Luna في الجداول) له انقطاع رسمي في 16 فبراير 2026، لكن النموذج وضع معرفته بـ Dev Proxy قرب الإصدار 0.29.0 (صدر في 25 يونيو 2025). وفي اختبارات الكاتب نفسه اجتاز 61 من 336 مهمة لـ Dev Proxy (18%) عبر 53 إصدارًا، و61 من 413 مهمة لـ SPFx (15%). ويخلص الكاتب إلى أن الانقطاع حدّ أقصى ومؤشر ضعيف على القدرة، وينصح بالاختبار على حمل العمل الخاص بك. هذه الأرقام للكاتب وليست قياسات من PromptQuorum.',
          'ويترتب على ذلك أمران عمليان. أولًا، قد تختلف إجابة النموذج عن انقطاعه عن التاريخ الموثَّق؛ فقد أوردت الجهة الخارجية gradually.ai اختبارًا ذكر فيه GPT-6.1 Terra يونيو 2024 بينما تذكر صفحة الجهة المزوِّدة 1 يونيو 2026. ثانيًا، الانقطاع وتاريخ الإصدار تاريخان مختلفان. وتتراوح الفجوات في الجدول بين نحو شهرين ونحو ثمانية أشهر (على مستوى الشهر، تقريبية).',
        ],
        columns: ['النموذج', 'الانقطاع المذكور', 'تاريخ الإصدار', 'صفحة الجهة المزوِّدة'],
        rows: [
          {
            'النموذج': 'Claude Opus 5.6',
            'الانقطاع المذكور': '2026-10',
            'تاريخ الإصدار': '2026-12-21',
            'صفحة الجهة المزوِّدة': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            'النموذج': 'Claude Fable 5.2',
            'الانقطاع المذكور': '2026-06',
            'تاريخ الإصدار': '2026-11-09',
            'صفحة الجهة المزوِّدة': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            'النموذج': 'Claude Opus 5.5 (قديم)',
            'الانقطاع المذكور': '2026-06',
            'تاريخ الإصدار': '2026-09-22',
            'صفحة الجهة المزوِّدة': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            'النموذج': 'Gemini 3.8 Flash',
            'الانقطاع المذكور': '2026-03',
            'تاريخ الإصدار': '2026-09-02 (بطاقة النموذج)',
            'صفحة الجهة المزوِّدة': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            'النموذج': 'Llama 4 Scout',
            'الانقطاع المذكور': '2024-08',
            'تاريخ الإصدار': '2025-04-05',
            'صفحة الجهة المزوِّدة': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            'النموذج': 'Phi-4',
            'الانقطاع المذكور': '2024-06',
            'تاريخ الإصدار': '2024-12-12',
            'صفحة الجهة المزوِّدة': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: 'الانقطاع مقابل البحث الحي: أمران مختلفان',
        content: [
          '<strong>انقطاع التدريب خاصية في النموذج، أما البحث الحي فقدرة في المنتج أو الواجهة المحيطة به.</strong> وكثيرًا ما تمزج المنتجات السحابية بينهما، ولذلك يختلط الأمر.',
          '<strong>انقطاع التدريب</strong> موجود في أوزان النموذج. وتغييره يتطلب إعادة تدريب أو ضبطًا دقيقًا، فالإصدار نفسه من النموذج يحمل الانقطاع نفسه في التطبيق والواجهة البرمجية وأدوات الأطراف الثالثة.',
          '<strong>طبقة البحث الحي</strong> أداة تُضاف على مستوى المنتج أو الواجهة البرمجية. تعمل وقت الإجابة، ويمكن للجهة المزوِّدة تشغيلها أو إيقافها. يعرض الجدول ما تقوله صفحات الجهات المزوِّدة المقروءة في 23 ديسمبر 2026؛ وحيث لم تُقرأ صفحة أو لم تذكر شيئًا، تُشير الخلية إلى ذلك.',
        ],
        columns: ['المنتج / الواجهة', 'البحث بحسب الصفحة', 'كيف يبدأ', 'صفحة الجهة المزوِّدة'],
        rows: [
          {
            'المنتج / الواجهة': 'ChatGPT',
            'البحث بحسب الصفحة': 'بحث ويب؛ الجهة لكل بحث غير مذكورة',
            'كيف يبدأ': 'تلقائي عند الفائدة؛ ويدوي',
            'صفحة الجهة المزوِّدة': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            'المنتج / الواجهة': 'تطبيقات Claude',
            'البحث بحسب الصفحة': 'بحث ويب؛ مزوّد نتائج الويب غير مذكور',
            'كيف يبدأ': 'إعداد الخطة أو مفتاح؛ لا مفتاح في تجربة Claude الجديدة',
            'صفحة الجهة المزوِّدة': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            'المنتج / الواجهة': 'واجهة Claude',
            'البحث بحسب الصفحة': 'أداة web_search',
            'كيف يبدأ': 'يضيفها المطوّر إلى الطلب',
            'صفحة الجهة المزوِّدة': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            'المنتج / الواجهة': 'واجهة Gemini',
            'البحث بحسب الصفحة': 'التأريض ببحث Google',
            'كيف يبدأ': 'يضيف المطوّر google_search',
            'صفحة الجهة المزوِّدة': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            'المنتج / الواجهة': 'واجهة Grok',
            'البحث بحسب الصفحة': 'أداتا Web Search وX Search',
            'كيف يبدأ': 'يفعّلهما المطوّر في tools',
            'صفحة الجهة المزوِّدة': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            'المنتج / الواجهة': 'واجهة DeepSeek',
            'البحث بحسب الصفحة': 'أداة deepseek_web_search',
            'كيف يبدأ': 'اختيارية عبر tools؛ لـ deepseek-flash',
            'صفحة الجهة المزوِّدة': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            'المنتج / الواجهة': 'واجهة Mistral Agents',
            'البحث بحسب الصفحة': 'أدوات web_search',
            'كيف يبدأ': 'لكل وكيل؛ ليست في Chat Completions',
            'صفحة الجهة المزوِّدة': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            'المنتج / الواجهة': 'واجهة Perplexity',
            'البحث بحسب الصفحة': 'Search API؛ أداة web_search في Agent API',
            'كيف يبدأ': 'web_search مدرجة كأداة في Agent API',
            'صفحة الجهة المزوِّدة': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            'المنتج / الواجهة': 'النماذج المحلية',
            'البحث بحسب الصفحة': 'لا يوجد مدمج',
            'كيف يبدأ': 'التطبيق أو الشيفرة تضيف بحثًا أو RAG',
            'صفحة الجهة المزوِّدة': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-ar.webp',
        imageCaption: 'الانقطاع مقابل البحث الحي: ما تقوله صفحات الجهات المزوِّدة عن البحث',
      },
      full_table: {
        id: 'full-model-table',
        title: 'تواريخ الانقطاع التي تذكرها الجهات المزوِّدة: النماذج السحابية',
        content: [
          'يستخدم الجدول ما تذكره صفحات الجهات المزوِّدة فقط، المقروءة في 23 ديسمبر 2026. وحين لا تذكر الصفحة المقروءة تاريخ انقطاع تقول الخلية ذلك بدل التقدير. النماذج الموسومة بأنها قديمة أو متوقفة إصدارات أقدم لا تزال صفحة الجهة المزوِّدة تسردها.',
          '<strong>النماذج السحابية:</strong>',
        ],
        columns: ['النموذج', 'الجهة المزوِّدة', 'الانقطاع المذكور', 'صفحة الجهة المزوِّدة'],
        rows: CLOUD_MODELS.map(m => ({
          'النموذج': nm(m.modelName, 'ar'),
          'الجهة المزوِّدة': m.vendor,
          'الانقطاع المذكور': m.cutoffVerified ? m.cutoffDate : NOT_STATED['ar'],
          'صفحة الجهة المزوِّدة': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'بحسب صفحات الجهات المزوِّدة المقروءة في 23 ديسمبر 2026، تتراوح تواريخ الانقطاع المذكورة للنماذج السحابية من أكتوبر 2023 (GPT-4o، متوقف) إلى أكتوبر 2026 (Claude Opus 5.6 وSonnet 5.6)، ولا تذكر صفحتان من الصفحات المقروءة أي تاريخ.',
          },
          {
            type: 'in-plain-terms',
            text: 'يستطيع النموذج السحابي المزوَّد بأداة بحث أن يطّلع على مصادر أثناء الإجابة. أما النموذج دونها فيجيب مما تعلّمه قبل انقطاعه، مضافًا إليه ما تلصقه في الموجّه.',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: 'تواريخ الانقطاع التي تذكرها الجهات المزوِّدة: النماذج المحلية ومفتوحة الأوزان',
        content: [
          '<strong>نماذج مفتوحة الأوزان يمكن تشغيلها محليًا:</strong> قُرئت البطاقات أدناه في 23 ديسمبر 2026. وهي تصف الأوزان؛ أما البحث فيضيفه التطبيق أو الشيفرة التي تشغّلها. والأوزان المفتوحة لا تعني أن النموذج يناسب عتادك: تسرد صفحة Mistral 5 Flash إجمالي 422B معامل منها 24B نشطة ولا تقدّم إرشادات للتشغيل المحلي.',
        ],
        columns: ['النموذج', 'الجهة المزوِّدة', 'الانقطاع المذكور', 'الترخيص', 'بطاقة النموذج'],
        rows: LOCAL_MODELS.map(m => ({
          'النموذج': m.modelName,
          'الجهة المزوِّدة': m.vendor,
          'الانقطاع المذكور': m.cutoffVerified ? m.cutoffDate : NOT_STATED['ar'],
          'الترخيص': m.license === 'Open weights' ? 'أوزان مفتوحة' : m.license,
          'بطاقة النموذج': `[بطاقة النموذج](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: 'الفكرة الأساسية',
            text: 'لا تصف أي من بطاقات هذه النماذج أو صفحاتها المقروءة طبقة بحث مدمجة. يجيب النموذج المحلي من أوزانه مضافًا إليها ما يوفره التطبيق أو شيفرتك، مثل نص ملصوق أو خط RAG.',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: 'مشكلة النماذج المحلية: إجابات من أوزان ثابتة',
        content: [
          '<strong>عند تشغيل نموذج محلي (عبر Ollama أو LM Studio أو llama.cpp أو غيرها) تأتي معرفته من أوزان ثابتة.</strong> الأوزان على قرصك لا تتغير حتى تنزّل إصدارًا آخر من النموذج.',
          'لا يغيّر الإصدار الأحدث تاريخ الانقطاع إلا إذا انتقلت إليه. ويُظهر الجدول أعلاه مدى تباعد الإصدارات: Phi-4 يونيو 2024، وGemma 4 يناير 2025، وMuse Glimmer 30B يناير 2026.',
          'أنماط الخطأ متوقعة. فالنموذج المحلي المسؤول عن شركة غيّرت اسمها بعد انقطاعه قد يستخدم الاسم القديم. وإذا سُئل عن منتج أُطلق بعد انقطاعه فقد يختلق وصفًا معقولًا أو يقول إنه لا يعرف.',
          '<strong>التطبيقات المبنية على نماذج محلية (روبوتات الدردشة الداخلية ومساعدات الشيفرة وأدوات المستندات) تشترك في هذه الخاصية.</strong> وتعتمد إجاباتها عن الوقائع الأحدث على الاسترجاع أو السياق الذي يوفره التطبيق.',
        ],
        columns: ['السيناريو', 'نموذج سحابي مع بحث', 'نموذج محلي دون RAG'],
        rows: [
          {
            'السيناريو': 'السؤال عن أخبار اليوم',
            'نموذج سحابي مع بحث': 'يمكنه استرجاع صفحات حديثة',
            'نموذج محلي دون RAG': 'قد يقول لا أعرف أو يختلق',
          },
          {
            'السيناريو': 'السؤال عن إطلاق منتج حديث',
            'نموذج سحابي مع بحث': 'يمكنه البحث عن المواصفات الحالية',
            'نموذج محلي دون RAG': 'يعرفه فقط إن سبق انقطاعه',
          },
          {
            'السيناريو': 'السؤال عن شركتك (بعد الانقطاع)',
            'نموذج سحابي مع بحث': 'يمكنه استرجاع صفحاتك العامة',
            'نموذج محلي دون RAG': 'غير موجودة في بيانات تدريبه',
          },
          {
            'السيناريو': 'السؤال عن تغيير اسم منافس',
            'نموذج سحابي مع بحث': 'يمكنه إيجاد الاسم الحالي',
            'نموذج محلي دون RAG': 'قد يستخدم الاسم القديم',
          },
          {
            'السيناريو': 'السؤال عن لائحة جديدة',
            'نموذج سحابي مع بحث': 'يمكنه استرجاع النص الحالي',
            'نموذج محلي دون RAG': 'معرفة سابقة للائحة فقط',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: 'حدود النماذج المحلية',
            text: 'للاطلاع على تفصيل كامل لما تستطيعه النماذج اللغوية المحلية وما لا تستطيعه بما يتجاوز تاريخ الانقطاع، راجع [حدود النماذج اللغوية المحلية](/ar/local-llms/local-llm-limitations).',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: 'ما يعنيه ذلك للمستخدمين: متى تتحقق من إجابة الذكاء الاصطناعي',
        content: [
          '<strong>أبسط قاعدة: اسأل نفسك هل يمكن أن تكون الإجابة قد تغيّرت بعد تاريخ انقطاع النموذج.</strong> إن أمكن ذلك فتحقق منها بصورة مستقلة، خاصة في المواضيع الطبية والقانونية والمالية والتقنية. هذا إرشاد عام وليس استشارة مهنية أو قانونية.',
          'تتعامل المنتجات مع الأسئلة اللاحقة للانقطاع بطرق مختلفة، لذلك يختلف ما تستند إليه الإجابة.',
        ],
        columns: ['نظام الذكاء الاصطناعي', 'ما تستند إليه الإجابة', 'كيف تتحقق'],
        rows: [
          {
            'نظام الذكاء الاصطناعي': 'ChatGPT',
            'ما تستند إليه الإجابة': 'بيانات التدريب، مع بحث الويب إن عمل',
            'كيف تتحقق': 'اطلب المصادر وافتحها',
          },
          {
            'نظام الذكاء الاصطناعي': 'تطبيقات Claude',
            'ما تستند إليه الإجابة': 'التدريب؛ والبحث إن سمحت الخطة أو المفتاح',
            'كيف تتحقق': 'تحقق من إعداد البحث؛ ألصق نصًا',
          },
          {
            'نظام الذكاء الاصطناعي': 'Gemini أو Grok',
            'ما تستند إليه الإجابة': 'التدريب؛ والبحث عند استخدام أداة',
            'كيف تتحقق': 'ابحث عن الاقتباسات؛ تحقق من الوقائع',
          },
          {
            'نظام الذكاء الاصطناعي': 'Perplexity',
            'ما تستند إليه الإجابة': 'مصادر مسترجَعة (البحث أداة في واجهته)',
            'كيف تتحقق': 'افتح الصفحات المقتبَسة',
          },
          {
            'نظام الذكاء الاصطناعي': 'نموذج محلي',
            'ما تستند إليه الإجابة': 'التدريب، مع ما تلصقه أو تسترجعه',
            'كيف تتحقق': 'ألصق نصًا حديثًا أو ابنِ RAG',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'خطر الهلوسة',
            text: 'يبلغ الخطر ذروته عندما يتعلق السؤال بشيء بعد الانقطاع يبدو مشابهًا لشيء يعرفه النموذج. قد تكون الإجابة سلسة وخاطئة. اطلب المصادر ثم افتحها.',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: 'ما يعنيه ذلك للشركات: GEO بحسب نظام الذكاء الاصطناعي',
        content: [
          '<strong>GEO (تحسين محركات الإجابة التوليدية) هو ممارسة جعل علامتك أو منتجك أو محتواك يظهر في إجابات يولّدها الذكاء الاصطناعي.</strong> وفي المنتجات التي تبحث في الويب يتداخل مع SEO: لا يستطيع الذكاء الاصطناعي أن يقتبس إلا ما تصل إليه أداة بحثه.',
          'تذكر [صفحة الزواحف](https://developers.openai.com/api/docs/bots) لدى OpenAI أن `OAI-SearchBot` يُظهر المواقع في ميزات بحث ChatGPT، وأن الموقع الذي ينسحب لن يظهر في إجابات بحث ChatGPT (وقد يظهر رابط تنقّل)، وأن تغيير robots.txt يستغرق نحو 24 ساعة ليسري. وتفيد [Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources)، وهي جهة يابانية لبحث الذكاء الاصطناعي، في قياس خاص بها على 300 إجابة لكل محرك عن أسئلة يابانية في البحث عن الخدمات، بأن صفحات البيانات الصحفية في PR TIMES اقتُبست في 73 إجابة من ChatGPT (24.3%، قيس في 1 أكتوبر 2026) وفي 89 إجابة من Gemini (29.7%، 12 أكتوبر 2026).',
          'البيانات المنظمة ومزيج المصادر الموثوقة والحضور على X نصائح شائعة بين الممارسين. ولا تعرضها صفحات الجهات المزوِّدة المقروءة كقواعد للترتيب، فتعامل معها كممارسة لا كمتطلبات موثَّقة. ولا يصل النموذج المحلي إلى موقعك عبر البحث إلا إذا أضاف التطبيق أو الشيفرة المحيطة به أداة بحث؛ وإلا فإنه يعتمد على بيانات تدريبه (قبل الانقطاع) وعلى أي استرجاع تبنيه الجهة التي تنشره. ويرتّب الجدول كل مسار.',
        ],
        columns: ['نظام الذكاء الاصطناعي', 'كيف يصل إلى الويب', 'ما يجب فحصه'],
        rows: [
          {
            'نظام الذكاء الاصطناعي': 'ChatGPT',
            'كيف يصل إلى الويب': 'فهرس OAI-SearchBot؛ الجهة لكل بحث غير مذكورة',
            'ما يجب فحصه': 'robots.txt يسمح بـ OAI-SearchBot',
          },
          {
            'نظام الذكاء الاصطناعي': 'Gemini',
            'كيف يصل إلى الويب': 'التأريض ببحث Google (أداة واجهة)',
            'ما يجب فحصه': 'صفحات مفهرسة في بحث Google',
          },
          {
            'نظام الذكاء الاصطناعي': 'Grok',
            'كيف يصل إلى الويب': 'Web Search وX Search (الواجهة)',
            'ما يجب فحصه': 'صفحات قابلة للزحف؛ منشورات X علنية',
          },
          {
            'نظام الذكاء الاصطناعي': 'Claude',
            'كيف يصل إلى الويب': 'أداة web_search؛ إعداد الخطة في التطبيقات',
            'ما يجب فحصه': 'صفحات قابلة للزحف بعناوين واضحة',
          },
          {
            'نظام الذكاء الاصطناعي': 'Perplexity',
            'كيف يصل إلى الويب': 'Search API؛ أداة web_search في Agent API',
            'ما يجب فحصه': 'صفحات قابلة للزحف وواضحة البنية',
          },
          {
            'نظام الذكاء الاصطناعي': 'النماذج المحلية',
            'كيف يصل إلى الويب': 'RAG أو أداة بحث تضيفها الجهة الناشرة',
            'ما يجب فحصه': 'قاعدة معرفة يمكن استيعابها',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'النقطة العمياء للنماذج المحلية',
            text: 'لا تصل نصيحة التحسين لمحرك بحث إلى نشر داخلي لـ Llama أو Qwen أو Gemma أو Phi بلا أداة بحث. وبلا أداة بحث، تجيب تلك النُّشُر من بيانات تدريبها (قبل الانقطاع) ومما تبنيه الجهة التي تنشرها من استرجاع.',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-ar.webp',
        imageCaption: 'GEO بحسب نظام الذكاء الاصطناعي: مسارات البحث ومسارات RAG',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'حل GEO: مساران، سحابي ومحلي',
        content: [
          '<strong>يمكن لخطة GEO لعام 2026 أن تسير على مسارين: صفحات قابلة للزحف للذكاء الاصطناعي الذي يبحث، ومصادر جاهزة لـ RAG للذكاء الاصطناعي الذي لا يبحث.</strong> وأي خطة تغطي المسار الأول فقط تترك نشر النماذج المحلية خارجها.',
          '<strong>المسار 1، الذكاء الاصطناعي السحابي (قائم على البحث):</strong> أبقِ الصفحات قابلة للزحف، وتأكد أن robots.txt لا يحجب زواحف المحركات التي تريد الظهور فيها (OAI-SearchBot لبحث ChatGPT)، وانشر عناوين واضحة ونصوصًا تبدأ بالجواب، وأضف البيانات المنظمة كممارسة شائعة.',
          '<strong>المسار 2، الذكاء الاصطناعي المحلي (قائم على RAG):</strong> بيانات التدريب خارج يدك، فالطريق هو الخط الذي تبنيه الجهة الناشرة. انشر مصادر مقروءة آليًا (Markdown وJSON ومواصفة OpenAPI) واحتفظ بوقائع العلامة بصيغة ثابتة.',
          'يعمل المسار 1 عادةً ضمن SEO أصلًا. أما المسار 2 فعمل جديد: محتوى بصيغ مصمَّمة للاستيعاب الآلي.',
        ],
        numberedItems: [
          'دقّق ظهورك في الذكاء الاصطناعي: اسأل ChatGPT وGemini وGrok وPerplexity وإعدادًا محليًا من Llama أو Qwen عن علامتك، كلًّا على حدة',
          'لثغرات السحابة: افحص robots.txt والفهرسة، ثم حسّن العناوين والنصوص التي تبدأ بالجواب والبيانات المنظمة',
          'لثغرات المحلي: أنشئ قاعدة معرفة مقروءة آليًا يمكن لنظام RAG استيعابها',
          'احتفظ بوقائع العلامة (الأسماء والأوصاف والقدرات) بصيغة معتمدة واحدة وحدّثها مع كل إصدار',
          'كرّر التدقيق كل ربع سنة وسجّل ما تغيّر، لأن أدوات البحث وإصدارات النماذج تتغير',
        ],
        callouts: [
          {
            type: 'info',
            label: 'موارد RAG المحلي',
            text: 'للجانب التقني في إعطاء نموذجك المحلي معرفة حديثة، راجع [RAG المحلي 2026: أفضل الأدوات والإعداد](/ar/local-llms/local-rag-2026) و[RAG للشركات مع النماذج اللغوية المحلية](/ar/local-llms/corporate-rag-local-llms).',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما هو تاريخ انقطاع معرفة الذكاء الاصطناعي؟',
            a: 'تاريخ انقطاع المعرفة هو التاريخ الذي تنتهي عنده بيانات تدريب النموذج. التدريب وحده لا يمنح النموذج شيئًا عن الأحداث اللاحقة، فقد يتلقى السؤال عن شيء أحدث إجابة مختلَقة أو قديمة إذا لم يضف المنتج بحثًا ولم تلصق نصًا حديثًا.',
          },
          {
            q: 'أي نموذج له أحدث تاريخ انقطاع؟',
            a: 'بحسب صفحات الجهات المزوِّدة المقروءة في 23 ديسمبر 2026، يذكر Claude Opus 5.6 وClaude Sonnet 5.6 أكتوبر 2026، وهو أحدث انقطاع بين النماذج المشمولة هنا. ويذكر Claude Fable 5.2 وClaude Haiku 5.5 وGPT-6.2 Sol وGPT-6.1 Terra يونيو 2026. ولا يذكر Mistral Large 4 وDeepSeek-V4.1 أي تاريخ في الصفحات المقروءة.',
          },
          {
            q: 'ما تاريخ انقطاع ChatGPT ولماذا يعرف الأخبار الحديثة؟',
            a: 'بحسب صفحة نماذج OpenAI، يذكر GPT-6.3 Astra وGPT-6 Luna تاريخ 18 مايو 2026، ويذكر GPT-6.2 Sol وGPT-6.1 Terra تاريخ 1 يونيو 2026. وتقول صفحة المساعدة لدى OpenAI إن ChatGPT قد يبحث في الويب تلقائيًا عندما يفيد السؤال معلومات حديثة، فقد تأتي الأخبار الحديثة من البحث لا من التدريب. وتقول صفحة المساعدة إن بحث ChatGPT يتعاون أحيانًا مع جهات بحث أخرى، وتورد روابط سياسات الخصوصية لدى Microsoft وShopify؛ لكنها لا تذكر أي جهة تتولى بحثًا بعينه.',
          },
          {
            q: 'هل يذكر Gemini 4 وDeepSeek تاريخ انقطاع للمعرفة؟',
            a: 'تذكر بطاقات Gemini 4 (Argon وCarbon وHydrogen وNeon) مارس 2026 وتضيف أن المعرفة قد تكون أقل حداثة في بعض المجالات. أما صفحة أسعار واجهة DeepSeek المقروءة في 23 ديسمبر 2026 فتسرد deepseek-flash وdeepseek-v4-pro ولا تذكر تاريخ انقطاع.',
          },
          {
            q: 'هل أستطيع سؤال نموذج الذكاء الاصطناعي عن تاريخ انقطاعه؟',
            a: 'يمكنك ذلك، لكن اعتبر الجواب مؤشرًا فقط. فقد يختلف جواب النموذج عن التاريخ الموثَّق؛ وأوردت gradually.ai اختبارًا ذكر فيه GPT-6.1 Terra يونيو 2024 بينما تذكر صفحة الجهة المزوِّدة 1 يونيو 2026. وصفحة النموذج لدى الجهة المزوِّدة مصدر أفضل.',
          },
          {
            q: 'هل تتلقى النماذج المحلية مثل Llama وQwen تحديثات معرفية؟',
            a: 'ليس من تلقاء نفسها. تبقى الأوزان على قرصك كما هي حتى تنزّل إصدارًا آخر. وتذكر الإصدارات الأحدث انقطاعًا أحدث حين تعطيه بطاقة النموذج (Muse Glimmer 30B يناير 2026، وGemma 4 يناير 2025، وLlama 4 Scout أغسطس 2024)، بينما لا تذكر بطاقات Qwen المقروءة أي تاريخ.',
          },
          {
            q: 'ما هو GEO وما علاقته بتواريخ الانقطاع؟',
            a: 'GEO (تحسين محركات الإجابة التوليدية) هو ممارسة جعل محتواك يظهر في إجابات يولّدها الذكاء الاصطناعي. ومع الذكاء الاصطناعي الذي يبحث يكون المسار عبر صفحات تصل إليها أداة بحثه. ومع الذي لا يبحث، مثل النموذج المحلي، يكون المسار عبر خط استرجاع يتضمن محتواك.',
          },
          {
            q: 'هل يساعد SEO في ظهور محتواي في إجابات Llama أو Qwen؟',
            a: 'لا يصل تحسين محركات البحث إلى نموذج محلي يعمل بلا أداة بحث. خياراتك أن تكون في بيانات تدريبه قبل انقطاعه (وهو خارج سيطرتك بعد الإصدار) أو أن تكون في المصادر التي يوفرها خط RAG، وتتحكم به المؤسسة التي تنشره.',
          },
          {
            q: 'كيف أتحقق من إجابة قد يؤثر فيها تاريخ الانقطاع؟',
            a: 'ثلاث إشارات تدل على الخطر: يتعلق الموضوع بإصدارات أو أسعار أو أشخاص أو أحداث؛ لا تذكر الإجابة مصادر؛ أو يتحفظ النموذج في التواريخ. اطلب المصادر وافتحها، وراجع تاريخ الانقطاع في صفحة النموذج لدى الجهة المزوِّدة، وألصق نصًا حديثًا في الموجّه عندما يهم الأمر.',
          },
          {
            q: 'كيف أعرف إن كانت الإجابة استخدمت بحثًا حيًا؟',
            a: 'غالبًا ما تعرض المنتجات اقتباسات أو مؤشر بحث عندما يعمل البحث، لكن العرض يختلف باختلاف المنتج والإصدار، فتحقق من التطبيق الذي تستخدمه. وإجابة بلا اقتباسات تروي أحداثًا حديثة بثقة تستحق مصدرًا ثانيًا.',
          },
          {
            q: 'أي منتجات الذكاء الاصطناعي السحابية تبحث في الويب بحسب وثائقها؟',
            a: 'تصف الصفحات المقروءة بحث ChatGPT بأنه تلقائي عند الفائدة، وبحث الويب بأنه أداة اختيارية في واجهات Anthropic وGoogle وxAI وDeepSeek وMistral. وتوثّق Perplexity واجهة Search API وواجهة Agent API تتضمن أدواتها web_search. ولم يكن تطبيق Gemini ولا تطبيق Grok ضمن الصفحات المقروءة.',
          },
          {
            q: 'ماذا أفعل إن احتجت معلومات حديثة من نموذج لغوي محلي؟',
            a: 'ابنِ خط RAG (التوليد المعزز بالاسترجاع). يسترجع مستندات حديثة وقت السؤال ويضيفها إلى الموجّه. ومن الأدوات المحلية LlamaIndex وLangChain وAnythingLLM؛ وتجد الإعداد في [RAG المحلي 2026](/ar/local-llms/local-rag-2026).',
          },
        ],
      },
      relatedReading: {
        title: 'قراءات ذات صلة',
        items: [
          '[شرح RAG: التوليد المعزز بالاسترجاع](/ar/prompt-engineering/rag-explained) — RAG هو الطريق الرئيسي إلى معرفة حديثة للنماذج المحلية',
          '[هلوسات الذكاء الاصطناعي: لماذا يختلق الذكاء الاصطناعي المعلومات](/ar/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — المعرفة القديمة سبب من أسباب الإجابات الخاطئة الواثقة',
          '[حدود الذكاء الاصطناعي: ما لا تستطيعه النماذج اللغوية](/ar/prompt-engineering/ai-limitations-what-llms-cant-do) — تشمل المعرفة الثابتة وغياب البحث الحي بين حدود أخرى',
          '[تواريخ انقطاع معرفة نماذج الذكاء الاصطناعي 2026: ورقة مرجعية](/ar/prompt-bites/ai-model-knowledge-cutoff-dates) — جدول سهل التصفح لبيانات الانقطاع نفسها',
          '[تحديثات النماذج اللغوية المحلية 2026](/ar/local-llms/local-llm-model-updates-2026) — يتابع إصدارات الأوزان المفتوحة وتأثيرها في تواريخ الانقطاع',
        ],
      },
      sources: {
        title: 'المصادر',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — قُرئ في 23 ديسمبر 2026',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — قُرئ في 23 ديسمبر 2026',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — قُرئ في 23 ديسمبر 2026',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — قُرئ في 23 ديسمبر 2026',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — قُرئ في 23 ديسمبر 2026',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — قُرئ في 23 ديسمبر 2026',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — قُرئ في 23 ديسمبر 2026',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — قُرئ في 23 ديسمبر 2026',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — قُرئ في 23 ديسمبر 2026',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — قُرئ في 23 ديسمبر 2026',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — قُرئ في 23 ديسمبر 2026',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — قُرئ في 23 ديسمبر 2026',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — قُرئ في 23 ديسمبر 2026',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — قُرئ في 23 ديسمبر 2026',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — قُرئ في 23 ديسمبر 2026',
          '[xAI: Models](https://docs.grok.com/developers/models) — قُرئ في 23 ديسمبر 2026',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — قُرئ في 23 ديسمبر 2026',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — قُرئ في 23 ديسمبر 2026',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — قُرئ في 23 ديسمبر 2026',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — قُرئ في 23 ديسمبر 2026',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — قُرئ في 23 ديسمبر 2026',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — قُرئ في 23 ديسمبر 2026',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — قُرئ في 23 ديسمبر 2026',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — قُرئ في 23 ديسمبر 2026',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — قُرئ في 23 ديسمبر 2026',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — قُرئ في 23 ديسمبر 2026',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — قُرئ في 23 ديسمبر 2026',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — قُرئ في 23 ديسمبر 2026',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — قُرئ في 23 ديسمبر 2026',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — قُرئ في 23 ديسمبر 2026',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — قُرئ في 23 ديسمبر 2026',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — قُرئ في 23 ديسمبر 2026',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'Date de coupure des IA 2026 : modèles, recherche et GEO',
    seoTitle: 'Knowledge cutoff des IA 2026 : modèles, recherche, GEO',
    intro: '**La date de coupure (knowledge cutoff) d\'une IA est la date où s\'arrêtent les données d\'entraînement d\'un modèle.** Les produits cloud peuvent y ajouter une recherche web en direct. Un modèle local fonctionne sans couche de recherche, sauf si l\'application ou le code qui l\'entoure ajoute une recherche ou de la récupération (RAG). Ce guide liste les dates de coupure que les pages des éditeurs indiquent (lues le 23 décembre 2026), distingue coupure et recherche en direct, montre pourquoi une coupure indiquée est un plafond et non une garantie, et explique les conséquences pour le GEO.',
    metaDescription: 'Dates de coupure des IA pour Claude, GPT, Gemini, Grok, Qwen et Llama, chacune liée à la page de l\'éditeur, et l\'effet de la recherche en direct et du GEO.',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-fr.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Date de coupure de l\'IA (knowledge cutoff)',
    audience: 'Utilisateurs, équipes produit et marketeurs qui doivent comprendre d\'où les modèles d\'IA tirent leurs informations et quoi en faire',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**La date de coupure d\'une IA est la date où s\'arrêtent les données d\'entraînement d\'un modèle.** Selon les pages lues le 23 décembre 2026, la coupure la plus récente indiquée est octobre 2026 (Claude Opus 5.6, Sonnet 5.6) ; la recherche ou le RAG peuvent ajouter des faits récents.',
    quickFacts: [
      'Les pages des éditeurs lues le 23 décembre 2026 indiquent **octobre 2026** (Claude Opus 5.6 et Sonnet 5.6), **juin 2026** (Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra) et **mai 2026** (GPT-6.3 Astra, GPT-6 Luna, Grok 4.7)',
      'Les fiches de **Gemini 4** indiquent **mars 2026** et ajoutent que, dans certains domaines, les connaissances peuvent être moins à jour',
      'Les pages lues sur **Mistral Large 4** et **DeepSeek-V4.1** n\'indiquent aucune coupure, pas plus que les fiches de **Qwen4** et **Qwen3.8**',
      'Les fiches de modèles à poids ouverts indiquent **janvier 2026** (Muse Glimmer 30B), **janvier 2025** (Gemma 4), **août 2024** (Llama 4 Scout) et **juin 2024** (Phi-4)',
      'Une coupure indiquée est un plafond : un article de 2024 rapporte que les coupures effectives diffèrent souvent des coupures annoncées, et un test du blog développeurs de Microsoft a trouvé un modèle qui connaissait une version de bibliothèque plus ancienne que sa coupure ne le laisse penser',
      '**GEO** : OpenAI documente le robot `OAI-SearchBot` pour la recherche ChatGPT ; un modèle local est atteint par le pipeline de récupération que son exploitant construit',
    ],
    toc: [
      {
        label: 'Points clés',
        anchor: 'key-takeaways',
      },
      {
        label: 'Ce qu\'est une date de coupure',
        anchor: 'the-invisible-limit',
      },
      {
        label: 'Une coupure est un plafond, pas une garantie',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: 'Coupure ou recherche en direct',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: 'Dates de coupure : modèles cloud',
        anchor: 'full-model-table',
      },
      {
        label: 'Dates de coupure : modèles locaux',
        anchor: 'local-llm-table',
      },
      {
        label: 'Le problème des modèles locaux',
        anchor: 'local-llm-problem',
      },
      {
        label: 'Conséquences pour les utilisateurs',
        anchor: 'implications-for-users',
      },
      {
        label: 'Conséquences pour les entreprises : GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'La solution GEO',
        anchor: 'geo-solution',
      },
      {
        label: 'FAQ',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'Basic understanding of how LLMs work',
      headline: 'Date de coupure des IA 2026 : modèles, recherche et GEO',
      description: 'Dates de coupure des modèles d\'IA selon les pages des éditeurs, effet de la recherche en direct et du RAG sur les réponses, et conséquences pour le GEO.',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'fr',
      keywords: [
        'date de coupure IA',
        'knowledge cutoff',
        'knowledge cutoff 2026',
        'date de coupure ChatGPT',
        'date de coupure Claude',
        'date de coupure Gemini',
        'date de coupure DeepSeek',
        'LLM local coupure',
        'stratégie GEO',
        'generative engine optimization',
        'RAG ou SEO',
        'recherche en direct IA',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'AI Knowledge Cutoff',
        },
        {
          '@type': 'Thing',
          name: 'Generative Engine Optimization',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'fr'),
      url: 'https://www.promptquorum.com/fr/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'fr',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Qu\'est-ce que la date de coupure d\'une IA ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La date de coupure (knowledge cutoff) est la date où s\'arrêtent les données d\'entraînement d\'un modèle. L\'entraînement seul ne lui apprend rien sur les événements ultérieurs ; une question sur un sujet plus récent peut donc recevoir une réponse inventée ou périmée si le produit n\'ajoute pas de recherche et que vous ne collez pas de texte actuel.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quel modèle a la date de coupure la plus récente ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Selon les pages des éditeurs lues le 23 décembre 2026, Claude Opus 5.6 et Claude Sonnet 5.6 indiquent octobre 2026, la coupure la plus récente parmi les modèles couverts ici. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol et GPT-6.1 Terra indiquent juin 2026. Mistral Large 4 et DeepSeek-V4.1 n\'en indiquent aucune sur les pages lues.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quelle est la date de coupure de ChatGPT, et pourquoi connaît-il l\'actualité récente ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Selon la page des modèles d\'OpenAI, GPT-6.3 Astra et GPT-6 Luna indiquent le 18 mai 2026, et GPT-6.2 Sol et GPT-6.1 Terra le 1er juin 2026. La page d\'aide d\'OpenAI dit que ChatGPT peut chercher sur le web automatiquement quand une question gagne à avoir des informations actuelles ; l\'actualité récente peut donc venir de la recherche et non de l\'entraînement. La page d\'aide indique que la recherche ChatGPT s\'associe parfois à d\'autres fournisseurs de recherche et renvoie aux politiques de confidentialité de Microsoft et de Shopify ; elle ne dit pas quel fournisseur traite une recherche donnée.',
          },
        },
        {
          '@type': 'Question',
          name: 'Gemini 4 et DeepSeek indiquent-ils une date de coupure ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Les fiches de Gemini 4 (Argon, Carbon, Hydrogen, Neon) indiquent mars 2026 et ajoutent que, dans certains domaines, les connaissances peuvent être moins à jour. La page de tarifs de l\'API DeepSeek, lue le 23 décembre 2026, liste deepseek-flash et deepseek-v4-pro et n\'indique aucune coupure.',
          },
        },
        {
          '@type': 'Question',
          name: 'Puis-je demander à un modèle d\'IA sa propre date de coupure ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Vous le pouvez, mais prenez la réponse comme un indice. La réponse d\'un modèle peut différer de la date documentée ; gradually.ai rapporte un test où GPT-6.1 Terra citait juin 2024 alors que la page de l\'éditeur indique le 1er juin 2026. La page du modèle chez l\'éditeur est la meilleure source.',
          },
        },
        {
          '@type': 'Question',
          name: 'Les LLM locaux comme Llama et Qwen reçoivent-ils des mises à jour de connaissances ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Pas d\'eux-mêmes. Les poids sur votre disque restent les mêmes tant que vous ne téléchargez pas une autre version. Les versions plus récentes indiquent des coupures plus tardives quand la fiche en donne une (Muse Glimmer 30B janvier 2026, Gemma 4 janvier 2025, Llama 4 Scout août 2024) ; les fiches Qwen lues n\'en indiquent aucune.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qu\'est-ce que le GEO et quel lien avec les dates de coupure ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Le GEO (Generative Engine Optimization) consiste à faire apparaître vos contenus dans les réponses générées par l\'IA. Pour une IA qui cherche, la voie passe par des pages que son outil de recherche atteint. Pour une IA qui ne cherche pas, comme un modèle local, elle passe par un pipeline de récupération qui inclut vos contenus.',
          },
        },
        {
          '@type': 'Question',
          name: 'Le SEO peut-il aider mon contenu à apparaître dans les réponses de Llama ou Qwen ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'L\'optimisation pour les moteurs de recherche n\'atteint pas un modèle local qui tourne sans outil de recherche. Vos options : figurer dans ses données d\'entraînement avant sa coupure (hors de votre contrôle après la sortie) ou figurer dans les sources qu\'un pipeline RAG fournit, que l\'organisation qui le déploie contrôle.',
          },
        },
        {
          '@type': 'Question',
          name: 'Comment vérifier une réponse que la coupure pourrait affecter ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Trois signaux suggèrent un risque : le sujet touche des versions, prix, personnes ou événements ; la réponse ne cite aucune source ; ou le modèle reste évasif sur les dates. Demandez des sources et ouvrez-les, vérifiez la coupure sur la page de l\'éditeur du modèle et collez du texte actuel dans le prompt quand cela compte.',
          },
        },
        {
          '@type': 'Question',
          name: 'Comment savoir si une réponse a utilisé la recherche en direct ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Les produits affichent souvent des citations ou un indicateur de recherche quand elle a eu lieu, mais l\'affichage varie selon le produit et la version ; vérifiez donc l\'application que vous utilisez. Une réponse sans citations et sûre d\'elle sur des événements récents mérite une seconde source.',
          },
        },
        {
          '@type': 'Question',
          name: 'Quels produits d\'IA cloud cherchent sur le web, selon leur documentation ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Les pages lues décrivent la recherche ChatGPT comme automatique quand elle est utile, et la recherche web comme un outil optionnel dans les API d\'Anthropic, Google, xAI, DeepSeek et Mistral. Perplexity documente une Search API et une Agent API dont les outils incluent web_search. L\'application Gemini et l\'application Grok ne faisaient pas partie des pages lues.',
          },
        },
        {
          '@type': 'Question',
          name: 'Que faire si j\'ai besoin d\'informations actuelles avec un LLM local ?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Bâtissez un pipeline RAG (Retrieval-Augmented Generation). Il récupère des documents actuels au moment de la question et les ajoute au prompt. Parmi les outils locaux : LlamaIndex, LangChain et AnythingLLM ; la configuration est détaillée dans RAG local 2026.',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Une date de coupure est la date où s\'arrêtent les données d\'entraînement d\'un modèle. L\'entraînement seul ne lui apprend rien sur les événements ultérieurs, sauf s\'ils lui parviennent par le prompt, un outil de recherche ou la récupération.',
          'Les pages des éditeurs décrivent la recherche web de ChatGPT comme automatique quand elle est utile (la page d\'aide dit qu\'elle s\'associe parfois à d\'autres fournisseurs de recherche, sans dire lequel traite une recherche donnée), et comme un outil optionnel dans les API d\'Anthropic, Google, xAI, DeepSeek et Mistral. L\'application Gemini et l\'application Grok ne faisaient pas partie des pages lues.',
          'Les modèles locaux sont livrés sans couche de recherche. L\'application ou le code qui les exécute ajoute la recherche ou le RAG.',
          'Une coupure indiquée est un plafond. Une étude et un test du blog développeurs de Microsoft rapportent que ce qu\'un modèle sait peut être plus ancien que la date indiquée par l\'éditeur.',
          'Coupures indiquées : Claude Opus 5.6 et Sonnet 5.6 octobre 2026 ; Claude Fable 5.2, Haiku 5.5, GPT-6.2 Sol et GPT-6.1 Terra juin 2026 ; GPT-6.3 Astra, GPT-6 Luna et Grok 4.7 mai 2026 ; Gemini 4 mars 2026 ; Muse Glimmer 30B janvier 2026 ; Gemma 4 janvier 2025 ; Llama 4 Scout août 2024 ; Phi-4 juin 2024.',
          'Pour le GEO, l\'IA cloud atteint les pages par des robots et des outils de recherche que les pages des éditeurs nomment (par exemple OAI-SearchBot). Un modèle local n\'atteint votre site par la recherche que si l\'application ou le code qui l\'entoure ajoute un outil de recherche ; sinon il s\'appuie sur ses données d\'entraînement et sur la récupération que son exploitant construit.',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: 'Ce qu\'est une date de coupure et pourquoi elle reste invisible',
        content: [
          '<strong>La date de coupure est la date où s\'arrêtent les données d\'entraînement d\'un modèle.</strong> Le modèle a appris à partir de textes jusqu\'à ce point (pages web, livres, code, articles). Les événements, sorties et changements de prix postérieurs ne font pas partie de ce que l\'entraînement lui a donné.',
          'Cela crée un défaut que les utilisateurs remarquent peu : un modèle peut répondre avec aisance sur un sujet postérieur à sa coupure, car produire un texte fluide est ce qu\'il fait. Le résultat peut être un détail inventé ou périmé. [Hallucinations de l\'IA : pourquoi l\'IA invente](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) explique le mécanisme.',
          'De nombreux produits cloud ajoutent une recherche en direct, qui masque la coupure aux utilisateurs occasionnels. Quand la recherche s\'exécute, la réponse mêle des pages récupérées et les connaissances d\'entraînement du modèle. Sinon, la réponse repose sur les seules données d\'entraînement. Les pages des éditeurs, dans les sections suivantes, décrivent quand chaque produit cherche.',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Référence rapide',
            text: 'Vous voulez seulement les dates de coupure ? Voir l\'[aide-mémoire des dates de coupure des IA](/fr/prompt-bites/ai-model-knowledge-cutoff-dates), un tableau lisible des principaux modèles.',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: 'Une date de coupure est un plafond, pas une garantie',
        content: [
          '<strong>Une coupure indiquée donne le point le plus tardif que les données d\'entraînement peuvent atteindre. Elle ne dit pas dans quelle mesure le modèle connaît cette période.</strong> L\'article [Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958) (Cheng et al., 2024) rapporte que les coupures effectives diffèrent souvent des coupures annoncées, et l\'attribue à des données anciennes présentes dans des extractions web plus récentes et à des problèmes de déduplication.',
          'Un [billet du blog Microsoft Developer](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) de Waldek Mastykarz en donne un exemple. Il rapporte que GPT-5.6 Luna (un modèle différent de GPT-6 Luna dans les tableaux) a une coupure officielle au 16 février 2026, mais que le modèle situait ses connaissances sur Dev Proxy vers la version 0.29.0 (publiée le 25 juin 2025). Dans les tests de l\'auteur, il a réussi 61 des 336 tâches Dev Proxy (18 %) sur 53 versions et 61 des 413 tâches SPFx (15 %). L\'auteur conclut qu\'une coupure est un plafond et un mauvais indicateur de capacité, et conseille de tester avec sa propre charge de travail. Ces chiffres sont ceux de l\'auteur, pas des mesures de PromptQuorum.',
          'Deux conséquences pratiques. D\'abord, la réponse d\'un modèle sur sa propre coupure peut différer de la date documentée ; le site tiers gradually.ai rapporte un test où GPT-6.1 Terra citait juin 2024 alors que la page de l\'éditeur indique le 1er juin 2026. Ensuite, coupure et date de sortie sont deux dates différentes. Les écarts du tableau vont d\'environ deux à environ huit mois (au mois près, approximatif).',
        ],
        columns: ['Modèle', 'Coupure indiquée', 'Date de sortie', 'Page de l\'éditeur'],
        rows: [
          {
            'Modèle': 'Claude Opus 5.6',
            'Coupure indiquée': '2026-10',
            'Date de sortie': '2026-12-21',
            'Page de l\'éditeur': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            'Modèle': 'Claude Fable 5.2',
            'Coupure indiquée': '2026-06',
            'Date de sortie': '2026-11-09',
            'Page de l\'éditeur': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            'Modèle': 'Claude Opus 5.5 (ancienne version)',
            'Coupure indiquée': '2026-06',
            'Date de sortie': '2026-09-22',
            'Page de l\'éditeur': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            'Modèle': 'Gemini 3.8 Flash',
            'Coupure indiquée': '2026-03',
            'Date de sortie': '2026-09-02 (fiche)',
            'Page de l\'éditeur': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            'Modèle': 'Llama 4 Scout',
            'Coupure indiquée': '2024-08',
            'Date de sortie': '2025-04-05',
            'Page de l\'éditeur': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            'Modèle': 'Phi-4',
            'Coupure indiquée': '2024-06',
            'Date de sortie': '2024-12-12',
            'Page de l\'éditeur': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: 'Coupure ou recherche en direct : deux choses distinctes',
        content: [
          '<strong>La coupure d\'entraînement est une propriété du modèle. La recherche en direct est une capacité du produit ou de l\'API qui l\'entoure.</strong> Les produits cloud mêlent souvent les deux, d\'où la confusion.',
          'Une <strong>coupure d\'entraînement</strong> est inscrite dans les poids du modèle. La changer demande un réentraînement ou un fine-tuning ; une même version de modèle porte donc la même coupure dans l\'application, l\'API et les outils tiers.',
          'Une <strong>couche de recherche en direct</strong> est un outil ajouté au niveau du produit ou de l\'API. Elle s\'exécute au moment de la réponse, et l\'éditeur peut l\'activer ou la désactiver. Le tableau indique ce que disent les pages d\'éditeurs lues le 23 décembre 2026 ; quand une page n\'a pas été lue ou ne dit rien, la cellule le précise.',
        ],
        columns: ['Produit / API', 'Recherche selon l\'éditeur', 'Déclenchement', 'Page de l\'éditeur'],
        rows: [
          {
            'Produit / API': 'ChatGPT',
            'Recherche selon l\'éditeur': 'Recherche web ; fournisseur par requête non indiqué',
            'Déclenchement': 'Auto si utile ; option manuelle',
            'Page de l\'éditeur': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            'Produit / API': 'Applications Claude',
            'Recherche selon l\'éditeur': 'Recherche web ; fournisseur des résultats web non nommé',
            'Déclenchement': 'Forfait ou bouton ; aucun dans la nouvelle expérience Claude',
            'Page de l\'éditeur': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            'Produit / API': 'API Claude',
            'Recherche selon l\'éditeur': 'Outil web_search',
            'Déclenchement': 'Le développeur l\'ajoute à la requête',
            'Page de l\'éditeur': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            'Produit / API': 'API Gemini',
            'Recherche selon l\'éditeur': 'Grounding avec Google Search',
            'Déclenchement': 'Le développeur ajoute google_search',
            'Page de l\'éditeur': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            'Produit / API': 'API Grok',
            'Recherche selon l\'éditeur': 'Outils Web Search et X Search',
            'Déclenchement': 'Le développeur les active dans tools',
            'Page de l\'éditeur': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            'Produit / API': 'API DeepSeek',
            'Recherche selon l\'éditeur': 'Outil deepseek_web_search',
            'Déclenchement': 'Option via tools ; pour deepseek-flash',
            'Page de l\'éditeur': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            'Produit / API': 'API Mistral Agents',
            'Recherche selon l\'éditeur': 'Outils web_search',
            'Déclenchement': 'Activé par agent ; pas en Chat Completions',
            'Page de l\'éditeur': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            'Produit / API': 'API Perplexity',
            'Recherche selon l\'éditeur': 'Search API ; outil web_search (Agent API)',
            'Déclenchement': 'web_search listé comme outil de l\'Agent API',
            'Page de l\'éditeur': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            'Produit / API': 'Modèles locaux',
            'Recherche selon l\'éditeur': 'Aucune intégrée',
            'Déclenchement': 'L\'appli ou le code ajoute recherche ou RAG',
            'Page de l\'éditeur': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-fr.webp',
        imageCaption: 'Coupure ou recherche en direct : ce que disent les pages des éditeurs',
      },
      full_table: {
        id: 'full-model-table',
        title: 'Dates de coupure indiquées par les éditeurs : modèles cloud',
        content: [
          'Le tableau n\'utilise que ce que les pages des éditeurs indiquent, lues le 23 décembre 2026. Quand la page lue n\'indique aucune coupure, la cellule le dit au lieu d\'une estimation. Les modèles marqués ancienne version ou obsolète sont des versions plus anciennes que la page de l\'éditeur liste encore.',
          '<strong>Modèles cloud :</strong>',
        ],
        columns: ['Modèle', 'Éditeur', 'Coupure indiquée', 'Page de l\'éditeur'],
        rows: CLOUD_MODELS.map(m => ({
          'Modèle': nm(m.modelName, 'fr'),
          'Éditeur': m.vendor,
          'Coupure indiquée': m.cutoffVerified ? m.cutoffDate : NOT_STATED['fr'],
          'Page de l\'éditeur': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Selon les pages des éditeurs lues le 23 décembre 2026, les coupures indiquées des modèles cloud vont d\'octobre 2023 (GPT-4o, obsolète) à octobre 2026 (Claude Opus 5.6 et Sonnet 5.6), et deux des pages lues n\'en indiquent aucune.',
          },
          {
            type: 'in-plain-terms',
            text: 'Un modèle cloud doté d\'un outil de recherche peut consulter des sources en répondant. Un modèle sans outil répond à partir de ce qu\'il a appris avant sa coupure, plus ce que vous collez dans le prompt.',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: 'Dates de coupure indiquées par les éditeurs : modèles locaux et à poids ouverts',
        content: [
          '<strong>Modèles à poids ouverts exécutables en local :</strong> les fiches ci-dessous ont été lues le 23 décembre 2026. Elles décrivent les poids ; la recherche est ajoutée par l\'application ou le code qui les exécute. Des poids ouverts ne garantissent pas qu\'un modèle tienne sur votre matériel : la page de Mistral 5 Flash indique 422B paramètres au total dont 24B actifs et ne donne aucune consigne d\'exécution en local.',
        ],
        columns: ['Modèle', 'Éditeur', 'Coupure indiquée', 'Licence', 'Fiche du modèle'],
        rows: LOCAL_MODELS.map(m => ({
          'Modèle': m.modelName,
          'Éditeur': m.vendor,
          'Coupure indiquée': m.cutoffVerified ? m.cutoffDate : NOT_STATED['fr'],
          'Licence': m.license === 'Open weights' ? 'Poids ouverts' : m.license,
          'Fiche du modèle': `[Fiche du modèle](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: 'À retenir',
            text: 'Aucune des fiches ou pages lues pour ces modèles ne décrit de couche de recherche intégrée. Un modèle local répond à partir de ses poids et de ce que fournit l\'application ou votre code, par exemple du texte collé ou un pipeline RAG.',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: 'Le problème des modèles locaux : des réponses issues de poids figés',
        content: [
          '<strong>Quand vous exécutez un modèle local (avec Ollama, LM Studio, llama.cpp ou un autre outil), ses connaissances viennent de poids figés.</strong> Les poids sur votre disque ne changent pas tant que vous ne téléchargez pas une autre version du modèle.',
          'Une version plus récente ne change la coupure que si vous passez dessus. Le tableau ci-dessus montre l\'écart possible entre sorties : Phi-4 indique juin 2024, Gemma 4 janvier 2025 et Muse Glimmer 30B janvier 2026.',
          'Les défauts sont prévisibles. Un modèle local interrogé sur une entreprise renommée après sa coupure peut employer l\'ancien nom. Interrogé sur un produit lancé après sa coupure, il peut inventer une description plausible ou dire qu\'il ne sait pas.',
          '<strong>Les applications bâties sur des modèles locaux (chatbots internes, assistants de code, outils documentaires) partagent cette propriété.</strong> Leurs réponses sur des faits récents dépendent de la récupération ou du contexte que l\'application fournit.',
        ],
        columns: ['Scénario', 'Modèle cloud + recherche', 'Modèle local sans RAG'],
        rows: [
          {
            'Scénario': 'Question sur l\'actualité du jour',
            'Modèle cloud + recherche': 'Peut récupérer des pages actuelles',
            'Modèle local sans RAG': 'Peut dire « je ne sais pas » ou inventer',
          },
          {
            'Scénario': 'Question sur un lancement récent',
            'Modèle cloud + recherche': 'Peut chercher les specs actuelles',
            'Modèle local sans RAG': 'Ne connaît que ce qui précède sa coupure',
          },
          {
            'Scénario': 'Question sur votre entreprise (post-coupure)',
            'Modèle cloud + recherche': 'Peut récupérer vos pages publiques',
            'Modèle local sans RAG': 'Absente de ses données d\'entraînement',
          },
          {
            'Scénario': 'Question sur le rebranding d\'un concurrent',
            'Modèle cloud + recherche': 'Peut trouver le nom actuel',
            'Modèle local sans RAG': 'Peut employer l\'ancien nom',
          },
          {
            'Scénario': 'Question sur une nouvelle réglementation',
            'Modèle cloud + recherche': 'Peut récupérer le texte actuel',
            'Modèle local sans RAG': 'Connaissances antérieures au texte',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: 'Limites des LLM locaux',
            text: 'Pour le détail de ce que les LLM locaux peuvent ou non faire au-delà des coupures, voir [Limites des LLM locaux](/fr/local-llms/local-llm-limitations).',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: 'Conséquences pour les utilisateurs : quand vérifier une réponse de l\'IA',
        content: [
          '<strong>La règle la plus simple : demandez-vous si la réponse a pu changer après la date de coupure du modèle.</strong> Si oui, vérifiez-la de façon indépendante, surtout sur les sujets médicaux, juridiques, financiers et techniques. Il s\'agit d\'une orientation générale, pas d\'un conseil professionnel ou juridique.',
          'Les produits traitent différemment les questions postérieures à la coupure ; sur quoi repose la réponse varie donc.',
        ],
        columns: ['Système d\'IA', 'Base de la réponse', 'Comment vérifier'],
        rows: [
          {
            'Système d\'IA': 'ChatGPT',
            'Base de la réponse': 'Données d\'entraînement, plus recherche web si lancée',
            'Comment vérifier': 'Demander les sources et les ouvrir',
          },
          {
            'Système d\'IA': 'Applications Claude',
            'Base de la réponse': 'Données d\'entraînement ; recherche si forfait/bouton',
            'Comment vérifier': 'Vérifier le réglage ; coller du texte',
          },
          {
            'Système d\'IA': 'Gemini ou Grok',
            'Base de la réponse': 'Données d\'entraînement ; recherche si outil utilisé',
            'Comment vérifier': 'Chercher les citations ; vérifier',
          },
          {
            'Système d\'IA': 'Perplexity',
            'Base de la réponse': 'Sources récupérées (outil dans son API)',
            'Comment vérifier': 'Ouvrir les pages citées',
          },
          {
            'Système d\'IA': 'Modèle local',
            'Base de la réponse': 'Données d\'entraînement, plus texte collé ou récupéré',
            'Comment vérifier': 'Coller du texte actuel ou bâtir un RAG',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Risque d\'hallucination',
            text: 'Le risque est le plus élevé quand une question porte sur un fait postérieur à la coupure qui ressemble à ce que le modèle connaît. La réponse peut être fluide et fausse. Demandez des sources, puis ouvrez-les.',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: 'Conséquences pour les entreprises : le GEO selon le système d\'IA',
        content: [
          '<strong>Le GEO (Generative Engine Optimization) consiste à faire apparaître votre marque, votre produit ou vos contenus dans les réponses générées par l\'IA.</strong> Pour les produits qui cherchent sur le web, il recoupe le SEO : l\'IA ne peut citer que ce que son outil de recherche atteint.',
          'La [page sur les robots](https://developers.openai.com/api/docs/bots) d\'OpenAI indique que `OAI-SearchBot` fait apparaître des sites dans les fonctions de recherche de ChatGPT, qu\'un site qui se retire ne sera pas affiché dans les réponses de la recherche ChatGPT (il peut rester présent comme lien de navigation), et qu\'une modification de robots.txt prend environ 24 heures à s\'appliquer. [Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources), un fournisseur japonais de recherche IA, rapporte dans sa propre mesure de 300 réponses par moteur à des questions japonaises de recherche de prestataires que des pages de communiqués PR TIMES étaient citées dans 73 réponses de ChatGPT (24,3 %, mesuré le 1er octobre 2026) et 89 réponses de Gemini (29,7 %, 12 octobre 2026).',
          'Les données structurées, un bon mélange de sources faisant autorité et une présence sur X sont des conseils de praticiens courants. Les pages d\'éditeurs lues ne les présentent pas comme des règles de classement ; traitez-les comme des pratiques, pas comme des exigences documentées. Un modèle local n\'atteint votre site par la recherche que si l\'application ou le code qui l\'entoure ajoute un outil de recherche ; sinon il s\'appuie sur ses données d\'entraînement (avant la coupure) et sur la récupération que son exploitant construit. Le tableau associe chaque voie.',
        ],
        columns: ['Système d\'IA', 'Comment il atteint le web', 'À vérifier'],
        rows: [
          {
            'Système d\'IA': 'ChatGPT',
            'Comment il atteint le web': 'Index OAI-SearchBot ; fournisseur par requête non indiqué',
            'À vérifier': 'robots.txt autorise OAI-SearchBot',
          },
          {
            'Système d\'IA': 'Gemini',
            'Comment il atteint le web': 'Grounding Google Search (outil API)',
            'À vérifier': 'Pages indexées dans Google Search',
          },
          {
            'Système d\'IA': 'Grok',
            'Comment il atteint le web': 'Web Search et X Search (API)',
            'À vérifier': 'Pages explorables ; posts X publics',
          },
          {
            'Système d\'IA': 'Claude',
            'Comment il atteint le web': 'Outil web_search ; réglage de forfait',
            'À vérifier': 'Pages explorables, titres clairs',
          },
          {
            'Système d\'IA': 'Perplexity',
            'Comment il atteint le web': 'Search API ; outil web_search (Agent API)',
            'À vérifier': 'Pages explorables et bien structurées',
          },
          {
            'Système d\'IA': 'Modèles locaux',
            'Comment il atteint le web': 'RAG ou outil de recherche ajouté par l\'exploitant',
            'À vérifier': 'Une base de connaissances à ingérer',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'L\'angle mort des modèles locaux',
            text: 'Les conseils qui invitent à optimiser pour un moteur de recherche n\'atteignent pas un déploiement interne de Llama, Qwen, Gemma ou Phi sans outil de recherche. Sans outil de recherche, un tel déploiement répond à partir de ses données d\'entraînement (avant la coupure) et de la récupération que son exploitant construit.',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-fr.webp',
        imageCaption: 'Le GEO selon le système d\'IA : voies par la recherche et voies par le RAG',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'La solution GEO : deux voies, cloud et local',
        content: [
          '<strong>Un plan GEO pour 2026 peut suivre deux voies : des pages explorables pour l\'IA qui cherche, et des sources prêtes pour le RAG pour l\'IA qui ne cherche pas.</strong> Un plan qui ne couvre que la première voie laisse de côté les déploiements de modèles locaux.',
          '<strong>Voie 1, IA cloud (par la recherche) :</strong> gardez des pages explorables, vérifiez que robots.txt ne bloque pas les robots des moteurs où vous voulez apparaître (OAI-SearchBot pour la recherche ChatGPT), publiez des titres clairs et des textes qui répondent d\'abord, et ajoutez des données structurées comme pratique courante.',
          '<strong>Voie 2, IA locale (par le RAG) :</strong> les données d\'entraînement échappent à votre contrôle ; la voie passe donc par le pipeline que l\'exploitant construit. Publiez des sources lisibles par machine (Markdown, JSON, spécification OpenAPI) et gardez les faits de marque dans un format stable.',
          'La voie 1 tourne généralement déjà au titre du SEO. La voie 2 est un travail nouveau : du contenu dans des formats conçus pour l\'ingestion.',
        ],
        numberedItems: [
          'Auditez votre visibilité dans l\'IA : interrogez séparément ChatGPT, Gemini, Grok, Perplexity et une installation locale de Llama ou Qwen sur votre marque',
          'Pour les écarts cloud : vérifiez robots.txt et l\'indexation, puis améliorez titres, textes qui répondent d\'abord et données structurées',
          'Pour les écarts locaux : produisez une base de connaissances lisible par machine qu\'un système RAG peut ingérer',
          'Gardez les faits de marque (noms, descriptions, capacités) dans un format canonique et mettez-le à jour à chaque version',
          'Répétez l\'audit chaque trimestre et consignez les changements, car les outils de recherche et les versions de modèles évoluent',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Ressources sur le RAG local',
            text: 'Pour l\'aspect technique de donner des connaissances actuelles à votre propre modèle local, voir [RAG local 2026 : meilleurs outils et configuration](/fr/local-llms/local-rag-2026) et [RAG d\'entreprise avec des LLM locaux](/fr/local-llms/corporate-rag-local-llms).',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Qu\'est-ce que la date de coupure d\'une IA ?',
            a: 'La date de coupure (knowledge cutoff) est la date où s\'arrêtent les données d\'entraînement d\'un modèle. L\'entraînement seul ne lui apprend rien sur les événements ultérieurs ; une question sur un sujet plus récent peut donc recevoir une réponse inventée ou périmée si le produit n\'ajoute pas de recherche et que vous ne collez pas de texte actuel.',
          },
          {
            q: 'Quel modèle a la date de coupure la plus récente ?',
            a: 'Selon les pages des éditeurs lues le 23 décembre 2026, Claude Opus 5.6 et Claude Sonnet 5.6 indiquent octobre 2026, la coupure la plus récente parmi les modèles couverts ici. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol et GPT-6.1 Terra indiquent juin 2026. Mistral Large 4 et DeepSeek-V4.1 n\'en indiquent aucune sur les pages lues.',
          },
          {
            q: 'Quelle est la date de coupure de ChatGPT, et pourquoi connaît-il l\'actualité récente ?',
            a: 'Selon la page des modèles d\'OpenAI, GPT-6.3 Astra et GPT-6 Luna indiquent le 18 mai 2026, et GPT-6.2 Sol et GPT-6.1 Terra le 1er juin 2026. La page d\'aide d\'OpenAI dit que ChatGPT peut chercher sur le web automatiquement quand une question gagne à avoir des informations actuelles ; l\'actualité récente peut donc venir de la recherche et non de l\'entraînement. La page d\'aide indique que la recherche ChatGPT s\'associe parfois à d\'autres fournisseurs de recherche et renvoie aux politiques de confidentialité de Microsoft et de Shopify ; elle ne dit pas quel fournisseur traite une recherche donnée.',
          },
          {
            q: 'Gemini 4 et DeepSeek indiquent-ils une date de coupure ?',
            a: 'Les fiches de Gemini 4 (Argon, Carbon, Hydrogen, Neon) indiquent mars 2026 et ajoutent que, dans certains domaines, les connaissances peuvent être moins à jour. La page de tarifs de l\'API DeepSeek, lue le 23 décembre 2026, liste deepseek-flash et deepseek-v4-pro et n\'indique aucune coupure.',
          },
          {
            q: 'Puis-je demander à un modèle d\'IA sa propre date de coupure ?',
            a: 'Vous le pouvez, mais prenez la réponse comme un indice. La réponse d\'un modèle peut différer de la date documentée ; gradually.ai rapporte un test où GPT-6.1 Terra citait juin 2024 alors que la page de l\'éditeur indique le 1er juin 2026. La page du modèle chez l\'éditeur est la meilleure source.',
          },
          {
            q: 'Les LLM locaux comme Llama et Qwen reçoivent-ils des mises à jour de connaissances ?',
            a: 'Pas d\'eux-mêmes. Les poids sur votre disque restent les mêmes tant que vous ne téléchargez pas une autre version. Les versions plus récentes indiquent des coupures plus tardives quand la fiche en donne une (Muse Glimmer 30B janvier 2026, Gemma 4 janvier 2025, Llama 4 Scout août 2024) ; les fiches Qwen lues n\'en indiquent aucune.',
          },
          {
            q: 'Qu\'est-ce que le GEO et quel lien avec les dates de coupure ?',
            a: 'Le GEO (Generative Engine Optimization) consiste à faire apparaître vos contenus dans les réponses générées par l\'IA. Pour une IA qui cherche, la voie passe par des pages que son outil de recherche atteint. Pour une IA qui ne cherche pas, comme un modèle local, elle passe par un pipeline de récupération qui inclut vos contenus.',
          },
          {
            q: 'Le SEO peut-il aider mon contenu à apparaître dans les réponses de Llama ou Qwen ?',
            a: 'L\'optimisation pour les moteurs de recherche n\'atteint pas un modèle local qui tourne sans outil de recherche. Vos options : figurer dans ses données d\'entraînement avant sa coupure (hors de votre contrôle après la sortie) ou figurer dans les sources qu\'un pipeline RAG fournit, que l\'organisation qui le déploie contrôle.',
          },
          {
            q: 'Comment vérifier une réponse que la coupure pourrait affecter ?',
            a: 'Trois signaux suggèrent un risque : le sujet touche des versions, prix, personnes ou événements ; la réponse ne cite aucune source ; ou le modèle reste évasif sur les dates. Demandez des sources et ouvrez-les, vérifiez la coupure sur la page de l\'éditeur du modèle et collez du texte actuel dans le prompt quand cela compte.',
          },
          {
            q: 'Comment savoir si une réponse a utilisé la recherche en direct ?',
            a: 'Les produits affichent souvent des citations ou un indicateur de recherche quand elle a eu lieu, mais l\'affichage varie selon le produit et la version ; vérifiez donc l\'application que vous utilisez. Une réponse sans citations et sûre d\'elle sur des événements récents mérite une seconde source.',
          },
          {
            q: 'Quels produits d\'IA cloud cherchent sur le web, selon leur documentation ?',
            a: 'Les pages lues décrivent la recherche ChatGPT comme automatique quand elle est utile, et la recherche web comme un outil optionnel dans les API d\'Anthropic, Google, xAI, DeepSeek et Mistral. Perplexity documente une Search API et une Agent API dont les outils incluent web_search. L\'application Gemini et l\'application Grok ne faisaient pas partie des pages lues.',
          },
          {
            q: 'Que faire si j\'ai besoin d\'informations actuelles avec un LLM local ?',
            a: 'Bâtissez un pipeline RAG (Retrieval-Augmented Generation). Il récupère des documents actuels au moment de la question et les ajoute au prompt. Parmi les outils locaux : LlamaIndex, LangChain et AnythingLLM ; la configuration est détaillée dans [RAG local 2026](/fr/local-llms/local-rag-2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Lectures associées',
        items: [
          '[Le RAG expliqué : Retrieval-Augmented Generation](/fr/prompt-engineering/rag-explained) — le RAG est la voie principale vers des connaissances actuelles pour les modèles locaux',
          '[Hallucinations de l\'IA : pourquoi l\'IA invente](/fr/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — des connaissances périmées sont une cause de réponses fausses assurées',
          '[Limites de l\'IA : ce que les LLM ne savent pas faire](/fr/prompt-engineering/ai-limitations-what-llms-cant-do) — connaissances figées et absence de recherche en direct parmi d\'autres limites',
          '[Dates de coupure des modèles d\'IA 2026 : aide-mémoire](/fr/prompt-bites/ai-model-knowledge-cutoff-dates) — un tableau lisible des mêmes données de coupure',
          '[Mises à jour des modèles LLM locaux 2026](/fr/local-llms/local-llm-model-updates-2026) — suit les sorties de modèles à poids ouverts et leurs coupures',
        ],
      },
      sources: {
        title: 'Sources',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — lu le 23 décembre 2026',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — lu le 23 décembre 2026',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — lu le 23 décembre 2026',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — lu le 23 décembre 2026',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — lu le 23 décembre 2026',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — lu le 23 décembre 2026',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — lu le 23 décembre 2026',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — lu le 23 décembre 2026',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — lu le 23 décembre 2026',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — lu le 23 décembre 2026',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — lu le 23 décembre 2026',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — lu le 23 décembre 2026',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — lu le 23 décembre 2026',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — lu le 23 décembre 2026',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — lu le 23 décembre 2026',
          '[xAI: Models](https://docs.grok.com/developers/models) — lu le 23 décembre 2026',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — lu le 23 décembre 2026',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — lu le 23 décembre 2026',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — lu le 23 décembre 2026',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — lu le 23 décembre 2026',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — lu le 23 décembre 2026',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — lu le 23 décembre 2026',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — lu le 23 décembre 2026',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — lu le 23 décembre 2026',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — lu le 23 décembre 2026',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — lu le 23 décembre 2026',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — lu le 23 décembre 2026',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — lu le 23 décembre 2026',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — lu le 23 décembre 2026',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — lu le 23 décembre 2026',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — lu le 23 décembre 2026',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — lu le 23 décembre 2026',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'KI-Knowledge-Cutoff 2026: Modelle, Live-Suche und GEO',
    seoTitle: 'Knowledge Cutoff 2026: KI-Modelle, Live-Suche und GEO',
    intro: '**Der Knowledge Cutoff (Wissensstichtag) einer KI ist das Datum, an dem die Trainingsdaten eines Modells enden.** Cloud-Produkte können darüber hinaus eine Live-Websuche einbinden. Ein lokales Modell läuft ohne Suchebene, solange die App oder der Code darum herum keine Suche oder Retrieval (RAG) ergänzt. Dieser Leitfaden listet die Cutoffs, die Anbieterseiten nennen (gelesen am 23. Dezember 2026), trennt Cutoff und Live-Suche, zeigt, warum ein genannter Cutoff eine Obergrenze und keine Garantie ist, und erklärt die Folgen für GEO.',
    metaDescription: 'Knowledge-Cutoff-Daten für Claude, GPT, Gemini, Grok, Qwen und Llama mit Link zur Anbieterseite, dazu wie Live-Suche und GEO die Antwort verändern.',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-de.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15 Min. Lesen',
    educationalLevel: 'Intermediate',
    primaryTerm: 'KI-Knowledge-Cutoff (Wissensstichtag)',
    audience: 'Nutzer, Produktteams und Marketer, die verstehen müssen, woher KI-Modelle ihre Informationen beziehen und was daraus folgt',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**Der Knowledge Cutoff einer KI ist das Datum, an dem die Trainingsdaten eines Modells enden.** Laut Anbieterseiten, gelesen am 23. Dezember 2026, liegt der jüngste genannte Cutoff der erfassten Modelle im Oktober 2026 (Claude Opus 5.6, Sonnet 5.6); Live-Suche oder RAG können neuere Fakten ergänzen.',
    quickFacts: [
      'Anbieterseiten, gelesen am 23. Dezember 2026, nennen **Oktober 2026** (Claude Opus 5.6 und Sonnet 5.6), **Juni 2026** (Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra) und **Mai 2026** (GPT-6.3 Astra, GPT-6 Luna, Grok 4.7)',
      'Die Modellkarten von **Gemini 4** nennen **März 2026** und ergänzen, dass das Wissen in manchen Bereichen weniger aktuell sein kann',
      'Die gelesenen Seiten zu **Mistral Large 4** und **DeepSeek-V4.1** nennen keinen Cutoff, ebenso die Modellkarten von **Qwen4** und **Qwen3.8**',
      'Modellkarten offener Modelle nennen **Januar 2026** (Muse Glimmer 30B), **Januar 2025** (Gemma 4), **August 2024** (Llama 4 Scout) und **Juni 2024** (Phi-4)',
      'Ein genannter Cutoff ist eine Obergrenze: Eine Studie von 2024 berichtet, dass effektive Cutoffs oft von den angegebenen abweichen, und ein Test im Microsoft-Entwicklerblog fand ein Modell, das eine ältere Bibliotheksversion kannte, als sein Cutoff nahelegt',
      '**GEO**: OpenAI dokumentiert den Crawler `OAI-SearchBot` für die ChatGPT-Suche; ein lokales Modell wird über die Retrieval-Pipeline erreicht, die sein Betreiber aufbaut',
    ],
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: 'key-takeaways',
      },
      {
        label: 'Was ein Knowledge Cutoff ist',
        anchor: 'the-invisible-limit',
      },
      {
        label: 'Ein Cutoff ist eine Obergrenze, keine Garantie',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: 'Cutoff vs. Live-Suche',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: 'Cutoff-Daten: Cloud-Modelle',
        anchor: 'full-model-table',
      },
      {
        label: 'Cutoff-Daten: lokale Modelle',
        anchor: 'local-llm-table',
      },
      {
        label: 'Das Problem lokaler Modelle',
        anchor: 'local-llm-problem',
      },
      {
        label: 'Folgen für Nutzer',
        anchor: 'implications-for-users',
      },
      {
        label: 'Folgen für Unternehmen: GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'Die GEO-Lösung',
        anchor: 'geo-solution',
      },
      {
        label: 'FAQ',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'Basic understanding of how LLMs work',
      headline: 'KI-Knowledge-Cutoff 2026: Modelle, Live-Suche und GEO',
      description: 'Knowledge-Cutoff-Daten von KI-Modellen laut Anbieterseiten, wie Live-Suche und RAG Antworten verändern und was das für GEO bedeutet.',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'de',
      keywords: [
        'KI Knowledge Cutoff',
        'Wissensstichtag KI',
        'Knowledge Cutoff Datum 2026',
        'ChatGPT Knowledge Cutoff',
        'Claude Knowledge Cutoff',
        'Gemini Knowledge Cutoff',
        'DeepSeek Knowledge Cutoff',
        'lokale LLM Cutoff',
        'GEO-Strategie',
        'Generative Engine Optimization',
        'RAG statt SEO',
        'KI Live-Suche',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'AI Knowledge Cutoff',
        },
        {
          '@type': 'Thing',
          name: 'Generative Engine Optimization',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'de'),
      url: 'https://www.promptquorum.com/de/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'de',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Was ist ein KI-Knowledge-Cutoff?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ein Knowledge Cutoff (Wissensstichtag) ist das Datum, an dem die Trainingsdaten eines Modells enden. Das Training allein liefert dem Modell nichts über spätere Ereignisse; eine Frage zu etwas Neuerem kann deshalb eine erfundene oder veraltete Antwort erhalten, wenn das Produkt keine Suche ergänzt und Sie keinen aktuellen Text einfügen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Welches Modell hat den jüngsten Cutoff?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Laut Anbieterseiten, gelesen am 23. Dezember 2026, nennen Claude Opus 5.6 und Claude Sonnet 5.6 Oktober 2026, den jüngsten Cutoff der hier erfassten Modelle. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol und GPT-6.1 Terra nennen Juni 2026. Mistral Large 4 und DeepSeek-V4.1 nennen auf den gelesenen Seiten keinen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Wie lautet der ChatGPT-Knowledge-Cutoff, und warum kennt es aktuelle Nachrichten?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Laut der OpenAI-Modellseite nennen GPT-6.3 Astra und GPT-6 Luna den 18. Mai 2026, GPT-6.2 Sol und GPT-6.1 Terra den 1. Juni 2026. Die Hilfeseite von OpenAI sagt, ChatGPT könne das Web automatisch durchsuchen, wenn eine Frage von aktuellen Informationen profitiert; aktuelle Nachrichten können also aus der Suche kommen und nicht aus dem Training. Die Hilfeseite sagt, die ChatGPT-Suche arbeite manchmal mit anderen Suchanbietern zusammen, und verlinkt die Datenschutzerklärungen von Microsoft und Shopify; welcher Anbieter eine bestimmte Suche bedient, nennt sie nicht.',
          },
        },
        {
          '@type': 'Question',
          name: 'Nennen Gemini 4 und DeepSeek einen Knowledge Cutoff?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Die Modellkarten von Gemini 4 (Argon, Carbon, Hydrogen, Neon) nennen März 2026 und ergänzen, dass das Wissen in manchen Bereichen weniger aktuell sein kann. Die DeepSeek-API-Preisseite, gelesen am 23. Dezember 2026, führt deepseek-flash und deepseek-v4-pro auf und nennt keinen Cutoff.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kann ich ein KI-Modell nach seinem eigenen Cutoff fragen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Sie können, sollten die Antwort aber als Hinweis behandeln. Die Antwort eines Modells kann vom dokumentierten Datum abweichen; gradually.ai berichtet von einem Test, in dem GPT-6.1 Terra Juni 2024 nannte, obwohl die Anbieterseite den 1. Juni 2026 nennt. Die Modellseite des Anbieters ist die bessere Quelle.',
          },
        },
        {
          '@type': 'Question',
          name: 'Erhalten lokale LLMs wie Llama und Qwen Wissens-Updates?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nicht von selbst. Die Gewichte auf Ihrer Festplatte bleiben gleich, bis Sie eine andere Version laden. Neuere Veröffentlichungen nennen spätere Cutoffs, wenn die Modellkarte einen angibt (Muse Glimmer 30B Januar 2026, Gemma 4 Januar 2025, Llama 4 Scout August 2024); die gelesenen Qwen-Karten nennen keinen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Was ist GEO und wie hängt es mit Knowledge Cutoffs zusammen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GEO (Generative Engine Optimization) bedeutet, Ihre Inhalte in KI-generierten Antworten erscheinen zu lassen. Bei KI, die sucht, führt der Weg über Seiten, die ihr Suchwerkzeug erreicht. Bei KI, die nicht sucht, etwa einem lokalen Modell, führt er über eine Retrieval-Pipeline, die Ihre Inhalte enthält.',
          },
        },
        {
          '@type': 'Question',
          name: 'Hilft SEO, damit meine Inhalte in Llama- oder Qwen-Antworten erscheinen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Suchmaschinenoptimierung erreicht kein lokales Modell, das ohne Suchwerkzeug läuft. Ihre Möglichkeiten sind, vor dem Cutoff in den Trainingsdaten zu sein (nach der Veröffentlichung außerhalb Ihrer Kontrolle) oder in den Quellen, die eine RAG-Pipeline liefert, die die betreibende Organisation steuert.',
          },
        },
        {
          '@type': 'Question',
          name: 'Wie prüfe ich eine Antwort, die der Cutoff beeinflussen könnte?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Drei Signale deuten auf Risiko: Das Thema betrifft Versionen, Preise, Personen oder Ereignisse; die Antwort nennt keine Quellen; oder das Modell hält sich bei Daten bedeckt. Fragen Sie nach Quellen und öffnen Sie sie, prüfen Sie den Cutoff auf der Anbieterseite des Modells und fügen Sie aktuellen Text in den Prompt ein, wenn es darauf ankommt.',
          },
        },
        {
          '@type': 'Question',
          name: 'Woran erkenne ich, ob eine Antwort Live-Suche genutzt hat?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Produkte zeigen oft Quellenangaben oder einen Such-Hinweis, wenn gesucht wurde, aber die Anzeige unterscheidet sich je nach Produkt und Version; prüfen Sie also die App, die Sie nutzen. Eine Antwort ohne Quellen mit selbstsicherer Darstellung jüngerer Ereignisse verdient eine zweite Quelle.',
          },
        },
        {
          '@type': 'Question',
          name: 'Welche Cloud-KI-Produkte durchsuchen laut Doku das Web?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Die gelesenen Seiten beschreiben die ChatGPT-Suche als automatisch, wenn sie nützlich ist, und die Websuche als Opt-in-Werkzeug in den APIs von Anthropic, Google, xAI, DeepSeek und Mistral. Perplexity dokumentiert eine Search API und eine Agent API, zu deren Werkzeugen web_search gehört. Die Gemini-App und die Grok-App waren nicht Teil der gelesenen Seiten.',
          },
        },
        {
          '@type': 'Question',
          name: 'Was tun, wenn ich aktuelle Informationen aus einem lokalen LLM brauche?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Bauen Sie eine RAG-Pipeline (Retrieval-Augmented Generation). Sie ruft zur Fragezeit aktuelle Dokumente ab und fügt sie dem Prompt hinzu. Lokale Werkzeuge sind etwa LlamaIndex, LangChain und AnythingLLM; das Setup steht unter Lokales RAG 2026.',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Ein Knowledge Cutoff ist das Datum, an dem die Trainingsdaten eines Modells enden. Das Training allein liefert dem Modell nichts über spätere Ereignisse, solange sie nicht über den Prompt, ein Suchwerkzeug oder Retrieval ins Spiel kommen.',
          'Anbieterseiten beschreiben die Websuche in ChatGPT als automatisch, wenn sie nützlich ist (die Hilfeseite sagt, sie arbeite manchmal mit anderen Suchanbietern zusammen, ohne zu nennen, welcher eine bestimmte Suche bedient), und als Opt-in-Werkzeug in den APIs von Anthropic, Google, xAI, DeepSeek und Mistral. Die Gemini-App und die Grok-App waren nicht Teil der gelesenen Seiten.',
          'Lokale Modelle werden ohne Suchebene ausgeliefert. Die App oder der Code, der sie betreibt, ergänzt Suche oder RAG.',
          'Ein genannter Cutoff ist eine Obergrenze. Forschung und ein Test im Microsoft-Entwicklerblog berichten, dass das Wissen eines Modells älter sein kann als das vom Anbieter genannte Datum.',
          'Genannte Cutoffs: Claude Opus 5.6 und Sonnet 5.6 Oktober 2026; Claude Fable 5.2, Haiku 5.5, GPT-6.2 Sol und GPT-6.1 Terra Juni 2026; GPT-6.3 Astra, GPT-6 Luna und Grok 4.7 Mai 2026; Gemini 4 März 2026; Muse Glimmer 30B Januar 2026; Gemma 4 Januar 2025; Llama 4 Scout August 2024; Phi-4 Juni 2024.',
          'Für GEO erreicht Cloud-KI Seiten über Crawler und Suchwerkzeuge, die Anbieterseiten nennen (zum Beispiel OAI-SearchBot). Ein lokales Modell erreicht Ihre Website nur dann über Suche, wenn die App oder der Code darum herum ein Suchwerkzeug ergänzt; sonst stützt es sich auf Trainingsdaten und Retrieval, das sein Betreiber aufbaut.',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: 'Was ein Knowledge Cutoff ist und warum er unsichtbar bleibt',
        content: [
          '<strong>Der Knowledge Cutoff ist das Datum, an dem die Trainingsdaten eines Modells enden.</strong> Das Modell hat aus Texten bis zu diesem Zeitpunkt gelernt (Webseiten, Bücher, Code, Studien). Ereignisse, Veröffentlichungen und Preisänderungen danach gehören nicht zu dem, was das Training dem Modell mitgegeben hat.',
          'Daraus entsteht ein Fehlermuster, das Nutzer oft übersehen: Ein Modell kann flüssig über ein Thema antworten, das nach seinem Cutoff liegt, weil es flüssigen Text erzeugt. Das Ergebnis kann ein erfundenes oder ein veraltetes Detail sein. [KI-Halluzinationen: Warum KI Dinge erfindet](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) erklärt den Mechanismus.',
          'Viele Cloud-Produkte binden Live-Suche ein, die den Cutoff für Gelegenheitsnutzer verdeckt. Läuft die Suche, mischt die Antwort abgerufene Seiten mit dem Trainingswissen des Modells. Läuft sie nicht, beruht die Antwort allein auf Trainingsdaten. Die Anbieterseiten in den nächsten Abschnitten beschreiben, wann ein Produkt sucht.',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Kurzreferenz',
            text: 'Sie brauchen nur die Cutoff-Daten? Siehe das [Cheat Sheet zu KI-Knowledge-Cutoffs](/de/prompt-bites/ai-model-knowledge-cutoff-dates), eine übersichtliche Tabelle der wichtigen Modelle.',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: 'Ein Cutoff-Datum ist eine Obergrenze, keine Garantie',
        content: [
          '<strong>Ein genannter Cutoff gibt den spätesten Zeitpunkt an, den die Trainingsdaten erreichen können. Er sagt nicht, wie gut das Modell diesen Zeitraum kennt.</strong> Die Studie [Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958) (Cheng et al., 2024) berichtet, dass effektive Cutoffs oft von den angegebenen abweichen, und führt das auf ältere Daten in neueren Web-Crawl-Abzügen und auf Probleme bei der Deduplizierung zurück.',
          'Ein [Beitrag im Microsoft-Developer-Blog](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) von Waldek Mastykarz liefert ein Beispiel. Er berichtet, dass GPT-5.6 Luna (ein anderes Modell als GPT-6 Luna in den Tabellen) offiziell einen Cutoff vom 16. Februar 2026 hat, das Modell sein Wissen über Dev Proxy aber bei Version 0.29.0 (veröffentlicht am 25. Juni 2025) verortete. In den eigenen Tests des Autors bestand es 61 von 336 Dev-Proxy-Aufgaben (18 %) über 53 Versionen und 61 von 413 SPFx-Aufgaben (15 %). Der Autor schließt, ein Cutoff sei eine Obergrenze und ein schlechter Indikator für Leistungsfähigkeit, und rät, mit dem eigenen Workload zu testen. Diese Zahlen stammen vom Autor, nicht von PromptQuorum-Messungen.',
          'Zwei praktische Folgen: Erstens kann die Antwort eines Modells auf die Frage nach seinem Cutoff vom dokumentierten Datum abweichen; die Drittseite gradually.ai berichtet von einem Test, in dem GPT-6.1 Terra Juni 2024 nannte, obwohl die Anbieterseite den 1. Juni 2026 nennt. Zweitens sind Cutoff und Veröffentlichungsdatum verschiedene Daten. Die Abstände in der Tabelle reichen von etwa zwei bis etwa acht Monaten (monatsgenau, ungefähr).',
        ],
        columns: ['Modell', 'Genannter Cutoff', 'Veröffentlichung', 'Anbieterseite'],
        rows: [
          {
            Modell: 'Claude Opus 5.6',
            'Genannter Cutoff': '2026-10',
            'Veröffentlichung': '2026-12-21',
            Anbieterseite: '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Modell: 'Claude Fable 5.2',
            'Genannter Cutoff': '2026-06',
            'Veröffentlichung': '2026-11-09',
            Anbieterseite: '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Modell: 'Claude Opus 5.5 (Legacy)',
            'Genannter Cutoff': '2026-06',
            'Veröffentlichung': '2026-09-22',
            Anbieterseite: '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            Modell: 'Gemini 3.8 Flash',
            'Genannter Cutoff': '2026-03',
            'Veröffentlichung': '2026-09-02 (Modellkarte)',
            Anbieterseite: '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            Modell: 'Llama 4 Scout',
            'Genannter Cutoff': '2024-08',
            'Veröffentlichung': '2025-04-05',
            Anbieterseite: '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            Modell: 'Phi-4',
            'Genannter Cutoff': '2024-06',
            'Veröffentlichung': '2024-12-12',
            Anbieterseite: '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: 'Cutoff vs. Live-Suche: zwei verschiedene Dinge',
        content: [
          '<strong>Der Trainings-Cutoff ist eine Eigenschaft des Modells. Live-Suche ist eine Fähigkeit des Produkts oder der API darum herum.</strong> Cloud-Produkte vermischen beides oft, deshalb werden die beiden verwechselt.',
          'Ein <strong>Trainings-Cutoff</strong> steckt in den Modellgewichten. Ihn zu ändern erfordert Nachtraining oder Fine-Tuning; dieselbe Modellversion trägt also in App, API und Drittwerkzeugen denselben Cutoff.',
          'Eine <strong>Live-Suchebene</strong> ist ein Werkzeug auf Produkt- oder API-Ebene. Sie läuft zur Antwortzeit, und der Anbieter kann sie ein- oder ausschalten. Die Tabelle zeigt, was die am 23. Dezember 2026 gelesenen Anbieterseiten sagen; wo eine Seite nicht gelesen wurde oder nichts sagt, steht das in der Zelle.',
        ],
        columns: ['Produkt / API', 'Suche laut Anbieterseite', 'Start der Suche', 'Anbieterseite'],
        rows: [
          {
            'Produkt / API': 'ChatGPT',
            'Suche laut Anbieterseite': 'Websuche; Anbieter je Suche nicht genannt',
            'Start der Suche': 'Automatisch bei Nutzen; manuell möglich',
            Anbieterseite: '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            'Produkt / API': 'Claude-Apps',
            'Suche laut Anbieterseite': 'Websuche; Anbieter der Webergebnisse nicht genannt',
            'Start der Suche': 'Tarif oder Schalter; im neuen Claude-Erlebnis keiner',
            Anbieterseite: '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            'Produkt / API': 'Claude API',
            'Suche laut Anbieterseite': 'Werkzeug web_search',
            'Start der Suche': 'Entwickler fügt es der Anfrage hinzu',
            Anbieterseite: '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            'Produkt / API': 'Gemini API',
            'Suche laut Anbieterseite': 'Grounding mit Google Suche',
            'Start der Suche': 'Entwickler fügt google_search hinzu',
            Anbieterseite: '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            'Produkt / API': 'Grok API',
            'Suche laut Anbieterseite': 'Werkzeuge Web Search und X Search',
            'Start der Suche': 'Entwickler aktiviert sie in tools',
            Anbieterseite: '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            'Produkt / API': 'DeepSeek API',
            'Suche laut Anbieterseite': 'Werkzeug deepseek_web_search',
            'Start der Suche': 'Opt-in über tools; für deepseek-flash',
            Anbieterseite: '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            'Produkt / API': 'Mistral Agents API',
            'Suche laut Anbieterseite': 'Werkzeuge web_search',
            'Start der Suche': 'Pro Agent aktiviert; nicht in Chat Completions',
            Anbieterseite: '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            'Produkt / API': 'Perplexity API',
            'Suche laut Anbieterseite': 'Search API; Agent-API-Werkzeug web_search',
            'Start der Suche': 'web_search als Agent-API-Werkzeug aufgeführt',
            Anbieterseite: '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            'Produkt / API': 'Lokale Modelle',
            'Suche laut Anbieterseite': 'Keine eingebaut',
            'Start der Suche': 'App oder Code ergänzt Suche oder RAG',
            Anbieterseite: '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-de.webp',
        imageCaption: 'Cutoff vs. Live-Suche: Was Anbieterseiten zur Suche sagen',
      },
      full_table: {
        id: 'full-model-table',
        title: 'Von Anbietern genannte Cutoff-Daten: Cloud-Modelle',
        content: [
          'Die Tabelle nutzt nur, was Anbieterseiten nennen, gelesen am 23. Dezember 2026. Nennt die gelesene Seite keinen Cutoff, steht das in der Zelle statt einer Schätzung. Als Legacy oder veraltet markierte Modelle sind ältere Versionen, die die Anbieterseite noch führt.',
          '<strong>Cloud-Modelle:</strong>',
        ],
        columns: ['Modell', 'Anbieter', 'Genannter Cutoff', 'Anbieterseite'],
        rows: CLOUD_MODELS.map(m => ({
          'Modell': nm(m.modelName, 'de'),
          'Anbieter': m.vendor,
          'Genannter Cutoff': m.cutoffVerified ? m.cutoffDate : NOT_STATED['de'],
          'Anbieterseite': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Laut Anbieterseiten, gelesen am 23. Dezember 2026, reichen die genannten Cutoffs von Cloud-Modellen von Oktober 2023 (GPT-4o, veraltet) bis Oktober 2026 (Claude Opus 5.6 und Sonnet 5.6); zwei der gelesenen Seiten nennen keinen Cutoff.',
          },
          {
            type: 'in-plain-terms',
            text: 'Ein Cloud-Modell mit Suchwerkzeug kann beim Antworten nachschlagen. Ein Modell ohne eines antwortet aus dem, was es vor seinem Cutoff gelernt hat, plus allem, was Sie in den Prompt einfügen.',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: 'Von Anbietern genannte Cutoff-Daten: lokale und offene Modelle',
        content: [
          '<strong>Offene Modelle, die Sie lokal betreiben können:</strong> Die Modellkarten unten wurden am 23. Dezember 2026 gelesen. Sie beschreiben die Gewichte; die Suche ergänzt die App oder der Code, der sie betreibt. Offene Gewichte heißen nicht, dass ein Modell auf Ihre Hardware passt: Die Seite zu Mistral 5 Flash nennt 422B Parameter insgesamt und 24B aktive und gibt keine Hinweise zum lokalen Betrieb.',
        ],
        columns: ['Modell', 'Anbieter', 'Genannter Cutoff', 'Lizenz', 'Modellkarte'],
        rows: LOCAL_MODELS.map(m => ({
          'Modell': m.modelName,
          'Anbieter': m.vendor,
          'Genannter Cutoff': m.cutoffVerified ? m.cutoffDate : NOT_STATED['de'],
          'Lizenz': m.license === 'Open weights' ? 'Offene Gewichte' : m.license,
          'Modellkarte': `[Modellkarte](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: 'Kernaussage',
            text: 'Keine der gelesenen Modellkarten oder Seiten zu diesen Modellen beschreibt eine eingebaute Suchebene. Ein lokales Modell antwortet aus seinen Gewichten plus dem, was die App oder Ihr Code liefert, etwa eingefügten Text oder eine RAG-Pipeline.',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: 'Das Problem lokaler Modelle: Antworten aus festen Gewichten',
        content: [
          '<strong>Wenn Sie ein lokales Modell betreiben (mit Ollama, LM Studio, llama.cpp oder einem anderen Runner), stammt sein Wissen aus festen Gewichten.</strong> Die Gewichte auf Ihrer Festplatte ändern sich nicht, bis Sie eine andere Modellversion laden.',
          'Eine neuere Veröffentlichung ändert den Cutoff nur, wenn Sie darauf wechseln. Die Tabelle oben zeigt, wie weit Veröffentlichungen auseinanderliegen können: Phi-4 nennt Juni 2024, Gemma 4 Januar 2025 und Muse Glimmer 30B Januar 2026.',
          'Die Fehlermuster sind vorhersehbar. Ein lokales Modell, das nach einer Firma gefragt wird, die sich nach seinem Cutoff umbenannt hat, nutzt womöglich den alten Namen. Fragt man es nach einem Produkt, das nach dem Cutoff erschien, erfindet es unter Umständen eine plausible Beschreibung oder sagt, dass es das nicht weiß.',
          '<strong>Anwendungen auf Basis lokaler Modelle (interne Chatbots, Code-Assistenten, Dokumentwerkzeuge) teilen diese Eigenschaft.</strong> Ihre Antworten zu neueren Fakten hängen vom Retrieval oder Kontext ab, den die Anwendung liefert.',
        ],
        columns: ['Szenario', 'Cloud-Modell mit Suche', 'Lokales Modell ohne RAG'],
        rows: [
          {
            Szenario: 'Frage nach den heutigen Nachrichten',
            'Cloud-Modell mit Suche': 'Kann aktuelle Seiten abrufen',
            'Lokales Modell ohne RAG': 'Sagt evtl. „weiß ich nicht“ oder erfindet',
          },
          {
            Szenario: 'Frage nach einem neuen Produktstart',
            'Cloud-Modell mit Suche': 'Kann nach aktuellen Daten suchen',
            'Lokales Modell ohne RAG': 'Kennt es nur vor seinem Cutoff',
          },
          {
            Szenario: 'Frage nach Ihrer Firma (nach Cutoff)',
            'Cloud-Modell mit Suche': 'Kann Ihre öffentlichen Seiten abrufen',
            'Lokales Modell ohne RAG': 'Nicht in den Trainingsdaten',
          },
          {
            Szenario: 'Frage nach dem Rebranding eines Rivalen',
            'Cloud-Modell mit Suche': 'Kann den aktuellen Namen finden',
            'Lokales Modell ohne RAG': 'Nutzt evtl. den alten Namen',
          },
          {
            Szenario: 'Frage nach einer neuen Regelung',
            'Cloud-Modell mit Suche': 'Kann den aktuellen Text abrufen',
            'Lokales Modell ohne RAG': 'Nur Wissen von vor der Regelung',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: 'Grenzen lokaler LLMs',
            text: 'Eine vollständige Übersicht, was lokale LLMs über Cutoffs hinaus können und nicht können, finden Sie unter [Grenzen lokaler LLMs](/de/local-llms/local-llm-limitations).',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: 'Folgen für Nutzer: Wann Sie eine KI-Antwort prüfen sollten',
        content: [
          '<strong>Die einfachste Regel: Fragen Sie sich, ob sich die Antwort nach dem Cutoff des Modells geändert haben könnte.</strong> Wenn ja, prüfen Sie sie unabhängig, besonders bei medizinischen, rechtlichen, finanziellen und technischen Themen. Das ist eine allgemeine Orientierung, keine fachliche oder Rechtsberatung.',
          'Produkte behandeln Fragen nach dem Cutoff unterschiedlich, deshalb beruht die Antwort auf Unterschiedlichem.',
        ],
        columns: ['KI-System', 'Worauf die Antwort beruht', 'So prüfen Sie'],
        rows: [
          {
            'KI-System': 'ChatGPT',
            'Worauf die Antwort beruht': 'Trainingsdaten, plus Websuche wenn sie läuft',
            'So prüfen Sie': 'Quellen erfragen und öffnen',
          },
          {
            'KI-System': 'Claude-Apps',
            'Worauf die Antwort beruht': 'Trainingsdaten; Suche, wenn Tarif/Schalter es erlaubt',
            'So prüfen Sie': 'Sucheinstellung prüfen; Text einfügen',
          },
          {
            'KI-System': 'Gemini oder Grok',
            'Worauf die Antwort beruht': 'Trainingsdaten; Suche, wo ein Werkzeug genutzt wird',
            'So prüfen Sie': 'Belege suchen; wichtige Fakten prüfen',
          },
          {
            'KI-System': 'Perplexity',
            'Worauf die Antwort beruht': 'Abgerufene Quellen (Suche ist ein API-Werkzeug)',
            'So prüfen Sie': 'Die zitierten Seiten öffnen',
          },
          {
            'KI-System': 'Lokales Modell',
            'Worauf die Antwort beruht': 'Trainingsdaten, plus Eingefügtes oder Abgerufenes',
            'So prüfen Sie': 'Aktuellen Text einfügen oder RAG bauen',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Halluzinationsrisiko',
            text: 'Das Risiko ist am höchsten, wenn eine Frage etwas nach dem Cutoff betrifft, das nach etwas klingt, das das Modell kennt. Die Antwort kann flüssig und falsch sein. Fragen Sie nach Quellen und öffnen Sie sie.',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: 'Folgen für Unternehmen: GEO je KI-System',
        content: [
          '<strong>GEO (Generative Engine Optimization) bedeutet, Ihre Marke, Ihr Produkt oder Ihre Inhalte in KI-generierten Antworten erscheinen zu lassen.</strong> Bei Produkten, die im Web suchen, überschneidet es sich mit SEO: Die KI kann nur zitieren, was ihr Suchwerkzeug erreicht.',
          'Die [Bots-Seite](https://developers.openai.com/api/docs/bots) von OpenAI sagt, `OAI-SearchBot` bringe Websites in die Suchfunktionen von ChatGPT, eine Website, die sich abmeldet, werde in ChatGPT-Suchantworten nicht angezeigt (sie kann weiter als Navigationslink erscheinen), und eine robots.txt-Änderung wirke nach etwa 24 Stunden. [Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources), ein japanischer Anbieter für KI-Suche, berichtet in einer eigenen Messung mit 300 Antworten je Engine auf japanische Fragen zur Dienstleistersuche, dass Pressemitteilungsseiten von PR TIMES in 73 ChatGPT-Antworten (24,3 %, gemessen am 1. Oktober 2026) und 89 Gemini-Antworten (29,7 %, 12. Oktober 2026) zitiert wurden.',
          'Strukturierte Daten, eine autoritative Quellenmischung und Präsenz auf X sind verbreitete Praxisratschläge. Die gelesenen Anbieterseiten nennen sie nicht als Ranking-Regeln; behandeln Sie sie also als Praxis, nicht als dokumentierte Anforderung. Ein lokales Modell erreicht Ihre Website nur dann über Suche, wenn die App oder der Code darum herum ein Suchwerkzeug ergänzt; sonst nutzt es seine Trainingsdaten (vor dem Cutoff) und das Retrieval, das sein Betreiber aufbaut. Die Tabelle ordnet jeden Weg zu.',
        ],
        columns: ['KI-System', 'So erreicht es das Web', 'Was zu prüfen ist'],
        rows: [
          {
            'KI-System': 'ChatGPT',
            'So erreicht es das Web': 'OAI-SearchBot-Index; Anbieter je Suche nicht genannt',
            'Was zu prüfen ist': 'robots.txt erlaubt OAI-SearchBot',
          },
          {
            'KI-System': 'Gemini',
            'So erreicht es das Web': 'Google-Suche-Grounding (API-Werkzeug)',
            'Was zu prüfen ist': 'Seiten in der Google-Suche indexiert',
          },
          {
            'KI-System': 'Grok',
            'So erreicht es das Web': 'Web Search und X Search (API)',
            'Was zu prüfen ist': 'Crawlbare Seiten; öffentliche X-Posts',
          },
          {
            'KI-System': 'Claude',
            'So erreicht es das Web': 'Werkzeug web_search; Tarif-Einstellung in Apps',
            'Was zu prüfen ist': 'Crawlbare Seiten mit klaren Titeln',
          },
          {
            'KI-System': 'Perplexity',
            'So erreicht es das Web': 'Search API; Agent-API-Werkzeug web_search',
            'Was zu prüfen ist': 'Crawlbare, klar strukturierte Seiten',
          },
          {
            'KI-System': 'Lokale Modelle',
            'So erreicht es das Web': 'RAG oder Suchwerkzeug, vom Betreiber ergänzt',
            'Was zu prüfen ist': 'Eine Wissensbasis zum Einlesen',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Der blinde Fleck lokaler Modelle',
            text: 'Ratschläge, für eine Suchmaschine zu optimieren, erreichen keine interne Installation von Llama, Qwen, Gemma oder Phi ohne Suchwerkzeug. Ohne Suchwerkzeug antwortet eine solche Installation aus ihren Trainingsdaten (vor dem Cutoff) und dem Retrieval, das ihr Betreiber aufbaut.',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-de.webp',
        imageCaption: 'GEO je KI-System: suchbasierte und RAG-basierte Wege',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'Die GEO-Lösung: zwei Spuren, Cloud und lokal',
        content: [
          '<strong>Ein GEO-Plan für 2026 kann auf zwei Spuren laufen: crawlbare Seiten für KI, die sucht, und RAG-taugliche Quellen für KI, die nicht sucht.</strong> Ein Plan, der nur die erste Spur abdeckt, lässt lokale Modell-Installationen außen vor.',
          '<strong>Spur 1, Cloud-KI (suchbasiert):</strong> Halten Sie Seiten crawlbar, prüfen Sie, dass robots.txt die Crawler der Engines nicht blockt, in denen Sie erscheinen wollen (OAI-SearchBot für die ChatGPT-Suche), veröffentlichen Sie klare Titel und Antwort-zuerst-Texte und ergänzen Sie strukturierte Daten als übliche Praxis.',
          '<strong>Spur 2, lokale KI (RAG-basiert):</strong> Die Trainingsdaten liegen nicht in Ihrer Hand, also läuft der Weg über die Pipeline des Betreibers. Veröffentlichen Sie maschinenlesbare Quellen (Markdown, JSON, eine OpenAPI-Spezifikation) und halten Sie Markenfakten in einem stabilen Format.',
          'Spur 1 läuft meist bereits als Teil von SEO. Spur 2 ist neue Arbeit: Inhalte in Formaten für die Aufnahme durch Maschinen.',
        ],
        numberedItems: [
          'Prüfen Sie Ihre KI-Sichtbarkeit: Fragen Sie ChatGPT, Gemini, Grok, Perplexity und ein lokales Llama- oder Qwen-Setup einzeln nach Ihrer Marke',
          'Bei Lücken in der Cloud: robots.txt und Indexierung prüfen, dann Titel, Antwort-zuerst-Texte und strukturierte Daten verbessern',
          'Bei Lücken lokal: eine maschinenlesbare Wissensbasis erstellen, die ein RAG-System einlesen kann',
          'Markenfakten (Namen, Beschreibungen, Fähigkeiten) in einem kanonischen Format halten und bei jeder Version aktualisieren',
          'Das Audit jedes Quartal wiederholen und Änderungen festhalten, denn Suchwerkzeuge und Modellversionen ändern sich',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Ressourcen zu lokalem RAG',
            text: 'Die technische Seite, einem eigenen lokalen Modell aktuelles Wissen zu geben, finden Sie unter [Lokales RAG 2026: Beste Tools und Setup](/de/local-llms/local-rag-2026) und [Corporate RAG mit lokalen LLMs](/de/local-llms/corporate-rag-local-llms).',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist ein KI-Knowledge-Cutoff?',
            a: 'Ein Knowledge Cutoff (Wissensstichtag) ist das Datum, an dem die Trainingsdaten eines Modells enden. Das Training allein liefert dem Modell nichts über spätere Ereignisse; eine Frage zu etwas Neuerem kann deshalb eine erfundene oder veraltete Antwort erhalten, wenn das Produkt keine Suche ergänzt und Sie keinen aktuellen Text einfügen.',
          },
          {
            q: 'Welches Modell hat den jüngsten Cutoff?',
            a: 'Laut Anbieterseiten, gelesen am 23. Dezember 2026, nennen Claude Opus 5.6 und Claude Sonnet 5.6 Oktober 2026, den jüngsten Cutoff der hier erfassten Modelle. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol und GPT-6.1 Terra nennen Juni 2026. Mistral Large 4 und DeepSeek-V4.1 nennen auf den gelesenen Seiten keinen.',
          },
          {
            q: 'Wie lautet der ChatGPT-Knowledge-Cutoff, und warum kennt es aktuelle Nachrichten?',
            a: 'Laut der OpenAI-Modellseite nennen GPT-6.3 Astra und GPT-6 Luna den 18. Mai 2026, GPT-6.2 Sol und GPT-6.1 Terra den 1. Juni 2026. Die Hilfeseite von OpenAI sagt, ChatGPT könne das Web automatisch durchsuchen, wenn eine Frage von aktuellen Informationen profitiert; aktuelle Nachrichten können also aus der Suche kommen und nicht aus dem Training. Die Hilfeseite sagt, die ChatGPT-Suche arbeite manchmal mit anderen Suchanbietern zusammen, und verlinkt die Datenschutzerklärungen von Microsoft und Shopify; welcher Anbieter eine bestimmte Suche bedient, nennt sie nicht.',
          },
          {
            q: 'Nennen Gemini 4 und DeepSeek einen Knowledge Cutoff?',
            a: 'Die Modellkarten von Gemini 4 (Argon, Carbon, Hydrogen, Neon) nennen März 2026 und ergänzen, dass das Wissen in manchen Bereichen weniger aktuell sein kann. Die DeepSeek-API-Preisseite, gelesen am 23. Dezember 2026, führt deepseek-flash und deepseek-v4-pro auf und nennt keinen Cutoff.',
          },
          {
            q: 'Kann ich ein KI-Modell nach seinem eigenen Cutoff fragen?',
            a: 'Sie können, sollten die Antwort aber als Hinweis behandeln. Die Antwort eines Modells kann vom dokumentierten Datum abweichen; gradually.ai berichtet von einem Test, in dem GPT-6.1 Terra Juni 2024 nannte, obwohl die Anbieterseite den 1. Juni 2026 nennt. Die Modellseite des Anbieters ist die bessere Quelle.',
          },
          {
            q: 'Erhalten lokale LLMs wie Llama und Qwen Wissens-Updates?',
            a: 'Nicht von selbst. Die Gewichte auf Ihrer Festplatte bleiben gleich, bis Sie eine andere Version laden. Neuere Veröffentlichungen nennen spätere Cutoffs, wenn die Modellkarte einen angibt (Muse Glimmer 30B Januar 2026, Gemma 4 Januar 2025, Llama 4 Scout August 2024); die gelesenen Qwen-Karten nennen keinen.',
          },
          {
            q: 'Was ist GEO und wie hängt es mit Knowledge Cutoffs zusammen?',
            a: 'GEO (Generative Engine Optimization) bedeutet, Ihre Inhalte in KI-generierten Antworten erscheinen zu lassen. Bei KI, die sucht, führt der Weg über Seiten, die ihr Suchwerkzeug erreicht. Bei KI, die nicht sucht, etwa einem lokalen Modell, führt er über eine Retrieval-Pipeline, die Ihre Inhalte enthält.',
          },
          {
            q: 'Hilft SEO, damit meine Inhalte in Llama- oder Qwen-Antworten erscheinen?',
            a: 'Suchmaschinenoptimierung erreicht kein lokales Modell, das ohne Suchwerkzeug läuft. Ihre Möglichkeiten sind, vor dem Cutoff in den Trainingsdaten zu sein (nach der Veröffentlichung außerhalb Ihrer Kontrolle) oder in den Quellen, die eine RAG-Pipeline liefert, die die betreibende Organisation steuert.',
          },
          {
            q: 'Wie prüfe ich eine Antwort, die der Cutoff beeinflussen könnte?',
            a: 'Drei Signale deuten auf Risiko: Das Thema betrifft Versionen, Preise, Personen oder Ereignisse; die Antwort nennt keine Quellen; oder das Modell hält sich bei Daten bedeckt. Fragen Sie nach Quellen und öffnen Sie sie, prüfen Sie den Cutoff auf der Anbieterseite des Modells und fügen Sie aktuellen Text in den Prompt ein, wenn es darauf ankommt.',
          },
          {
            q: 'Woran erkenne ich, ob eine Antwort Live-Suche genutzt hat?',
            a: 'Produkte zeigen oft Quellenangaben oder einen Such-Hinweis, wenn gesucht wurde, aber die Anzeige unterscheidet sich je nach Produkt und Version; prüfen Sie also die App, die Sie nutzen. Eine Antwort ohne Quellen mit selbstsicherer Darstellung jüngerer Ereignisse verdient eine zweite Quelle.',
          },
          {
            q: 'Welche Cloud-KI-Produkte durchsuchen laut Doku das Web?',
            a: 'Die gelesenen Seiten beschreiben die ChatGPT-Suche als automatisch, wenn sie nützlich ist, und die Websuche als Opt-in-Werkzeug in den APIs von Anthropic, Google, xAI, DeepSeek und Mistral. Perplexity dokumentiert eine Search API und eine Agent API, zu deren Werkzeugen web_search gehört. Die Gemini-App und die Grok-App waren nicht Teil der gelesenen Seiten.',
          },
          {
            q: 'Was tun, wenn ich aktuelle Informationen aus einem lokalen LLM brauche?',
            a: 'Bauen Sie eine RAG-Pipeline (Retrieval-Augmented Generation). Sie ruft zur Fragezeit aktuelle Dokumente ab und fügt sie dem Prompt hinzu. Lokale Werkzeuge sind etwa LlamaIndex, LangChain und AnythingLLM; das Setup steht unter [Lokales RAG 2026](/de/local-llms/local-rag-2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Weiterführende Artikel',
        items: [
          '[RAG erklärt: Retrieval-Augmented Generation](/de/prompt-engineering/rag-explained) — RAG ist der Hauptweg zu aktuellem Wissen für lokale Modelle',
          '[KI-Halluzinationen: Warum KI Dinge erfindet](/de/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — veraltetes Wissen ist eine Ursache selbstsicherer Fehlantworten',
          '[KI-Grenzen: Was LLMs nicht können](/de/prompt-engineering/ai-limitations-what-llms-cant-do) — festes Wissen und fehlende Live-Suche neben weiteren Grenzen',
          '[KI-Modell-Knowledge-Cutoffs 2026: Cheat Sheet](/de/prompt-bites/ai-model-knowledge-cutoff-dates) — eine übersichtliche Tabelle derselben Cutoff-Daten',
          '[Updates lokaler LLM-Modelle 2026](/de/local-llms/local-llm-model-updates-2026) — verfolgt Veröffentlichungen offener Modelle und ihre Cutoffs',
        ],
      },
      sources: {
        title: 'Quellen',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — gelesen am 23. Dezember 2026',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — gelesen am 23. Dezember 2026',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — gelesen am 23. Dezember 2026',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — gelesen am 23. Dezember 2026',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — gelesen am 23. Dezember 2026',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — gelesen am 23. Dezember 2026',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — gelesen am 23. Dezember 2026',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — gelesen am 23. Dezember 2026',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — gelesen am 23. Dezember 2026',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — gelesen am 23. Dezember 2026',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — gelesen am 23. Dezember 2026',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — gelesen am 23. Dezember 2026',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — gelesen am 23. Dezember 2026',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — gelesen am 23. Dezember 2026',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — gelesen am 23. Dezember 2026',
          '[xAI: Models](https://docs.grok.com/developers/models) — gelesen am 23. Dezember 2026',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — gelesen am 23. Dezember 2026',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — gelesen am 23. Dezember 2026',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — gelesen am 23. Dezember 2026',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — gelesen am 23. Dezember 2026',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — gelesen am 23. Dezember 2026',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — gelesen am 23. Dezember 2026',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — gelesen am 23. Dezember 2026',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — gelesen am 23. Dezember 2026',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — gelesen am 23. Dezember 2026',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — gelesen am 23. Dezember 2026',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — gelesen am 23. Dezember 2026',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — gelesen am 23. Dezember 2026',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — gelesen am 23. Dezember 2026',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — gelesen am 23. Dezember 2026',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — gelesen am 23. Dezember 2026',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — gelesen am 23. Dezember 2026',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'AI知识截止日期2026：模型对比、实时搜索与GEO',
    seoTitle: 'AI知识截止日期2026：主流模型、搜索与GEO指南',
    intro: '**AI知识截止日期（knowledge cutoff）是模型训练数据结束的日期。** 云端产品可以在此之上叠加实时网络搜索。本地模型默认没有搜索层，除非周边的应用或代码加入搜索或检索增强生成（RAG）。本指南整理了各提供方页面注明的截止日期（2026年12月23日阅读），区分截止日期与实时搜索，说明为什么注明的截止日期是上限而非保证，并解释这对GEO意味着什么。',
    metaDescription: '整理Claude、GPT、Gemini、Grok、Qwen和Llama的知识截止日期，附提供方页面链接，并说明实时搜索与GEO如何影响AI回答。',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-zh.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15 分钟阅读',
    educationalLevel: 'Intermediate',
    primaryTerm: 'AI知识截止日期',
    audience: '需要了解AI模型从哪里获取信息，以及该如何应对的用户、产品团队和营销人员',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**AI知识截止日期是模型训练数据结束的日期。** 据2026年12月23日阅读的提供方页面，所涉模型中注明的最新截止日期是2026年10月（Claude Opus 5.6、Sonnet 5.6）；实时搜索或RAG可以补充更新的事实。',
    quickFacts: [
      '2026年12月23日阅读的提供方页面注明：**2026年10月**（Claude Opus 5.6、Sonnet 5.6）、**2026年6月**（Claude Fable 5.2、Claude Haiku 5.5、GPT-6.2 Sol、GPT-6.1 Terra）、**2026年5月**（GPT-6.3 Astra、GPT-6 Luna、Grok 4.7）',
      '**Gemini 4**模型卡注明**2026年3月**，并补充说某些领域的知识可能不够新',
      '所读的**Mistral Large 4**和**DeepSeek-V4.1**页面没有注明截止日期，**Qwen4**和**Qwen3.8**模型卡同样没有',
      '开放权重模型卡注明：**2026年1月**（Muse Glimmer 30B）、**2025年1月**（Gemma 4）、**2024年8月**（Llama 4 Scout）、**2024年6月**（Phi-4）',
      '注明的截止日期是上限：2024年的一篇论文报告称，实际截止时间常与公布值不同；微软开发者博客的一项测试发现，有模型记住的库版本比其截止日期所暗示的更旧',
      '**GEO**：OpenAI记录了用于ChatGPT搜索的爬虫`OAI-SearchBot`；本地模型是通过部署者自建的检索管道来接触的',
    ],
    toc: [
      {
        label: '核心要点',
        anchor: 'key-takeaways',
      },
      {
        label: '什么是知识截止日期',
        anchor: 'the-invisible-limit',
      },
      {
        label: '截止日期是上限，不是保证',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: '截止日期与实时搜索',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: '截止日期：云端模型',
        anchor: 'full-model-table',
      },
      {
        label: '截止日期：本地模型',
        anchor: 'local-llm-table',
      },
      {
        label: '本地模型的问题',
        anchor: 'local-llm-problem',
      },
      {
        label: '对用户的意义',
        anchor: 'implications-for-users',
      },
      {
        label: '对企业的意义：GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'GEO解决方案',
        anchor: 'geo-solution',
      },
      {
        label: '常见问题',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'Basic understanding of how LLMs work',
      headline: 'AI知识截止日期2026：模型对比、实时搜索与GEO',
      description: '提供方页面注明的AI模型知识截止日期，实时搜索与RAG如何改变回答，以及对GEO的意义。',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'zh',
      keywords: [
        'AI知识截止日期',
        '知识截止日期',
        '截止日期2026',
        'ChatGPT知识截止',
        'Claude知识截止',
        'Gemini知识截止',
        'DeepSeek知识截止',
        '本地LLM',
        'GEO策略',
        '生成式引擎优化',
        'RAG与SEO',
        'AI实时搜索',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'AI Knowledge Cutoff',
        },
        {
          '@type': 'Thing',
          name: 'Generative Engine Optimization',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'zh'),
      url: 'https://www.promptquorum.com/zh/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'zh',
      mainEntity: [
        {
          '@type': 'Question',
          name: '什么是AI知识截止日期？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '知识截止日期是模型训练数据结束的日期。仅靠训练，模型无法获知此后的事件；如果产品没有加入搜索、你也没有粘贴最新文本，询问更新的话题就可能得到编造或过时的回答。',
          },
        },
        {
          '@type': 'Question',
          name: '哪个模型的截止日期最新？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '据2026年12月23日阅读的提供方页面，Claude Opus 5.6和Claude Sonnet 5.6注明2026年10月，是本文涉及模型中最新的。Claude Fable 5.2、Claude Haiku 5.5、GPT-6.2 Sol和GPT-6.1 Terra注明2026年6月。Mistral Large 4和DeepSeek-V4.1在所读页面上没有注明。',
          },
        },
        {
          '@type': 'Question',
          name: 'ChatGPT的知识截止日期是什么时候，为什么它知道近期新闻？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '据OpenAI模型页面，GPT-6.3 Astra和GPT-6 Luna注明2026年5月18日，GPT-6.2 Sol和GPT-6.1 Terra注明2026年6月1日。OpenAI帮助页面称，当问题需要最新信息时，ChatGPT可能自动搜索网络，因此近期新闻可能来自搜索而非训练。该帮助页面称ChatGPT搜索有时会与其他搜索提供方合作，并链接了Microsoft和Shopify的隐私政策；页面没有说明某次搜索由哪家提供方处理。',
          },
        },
        {
          '@type': 'Question',
          name: 'Gemini 4和DeepSeek注明了知识截止日期吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Gemini 4模型卡（Argon、Carbon、Hydrogen、Neon）注明2026年3月，并补充说某些领域的知识可能不够新。2026年12月23日所读的DeepSeek API定价页列出了deepseek-flash和deepseek-v4-pro，没有注明截止日期。',
          },
        },
        {
          '@type': 'Question',
          name: '我可以直接问AI模型它自己的截止日期吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '可以，但请把回答当作参考。模型的回答可能与文档所载日期不同；gradually.ai报告了一项测试，GPT-6.1 Terra答的是2024年6月，而提供方页面注明的是2026年6月1日。提供方的模型页面是更好的来源。',
          },
        },
        {
          '@type': 'Question',
          name: 'Llama、Qwen这类本地LLM会收到知识更新吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '不会自行更新。磁盘上的权重在你下载另一个版本之前保持不变。较新的发布在模型卡给出时会注明更晚的截止日期（Muse Glimmer 30B为2026年1月，Gemma 4为2025年1月，Llama 4 Scout为2024年8月）；所读的Qwen模型卡没有注明。',
          },
        },
        {
          '@type': 'Question',
          name: '什么是GEO，它与知识截止日期有什么关系？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'GEO（Generative Engine Optimization）是让你的内容出现在AI生成回答中的做法。对会搜索的AI，路径是其搜索工具能够触及的页面；对不搜索的AI（例如本地模型），路径是包含你内容的检索管道。',
          },
        },
        {
          '@type': 'Question',
          name: 'SEO能让我的内容出现在Llama或Qwen的回答里吗？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '搜索引擎优化触及不到没有搜索工具运行的本地模型。你的选择是：在截止日期之前进入其训练数据（模型发布后你无法控制），或进入RAG管道提供的来源（由部署它的组织控制）。',
          },
        },
        {
          '@type': 'Question',
          name: '如何核实可能受截止日期影响的回答？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '有三个风险信号：话题涉及版本、价格、人物或事件；回答没有给出来源；模型对日期含糊其辞。请要求给出来源并打开查看，在提供方的模型页面核对截止日期，重要时把最新文本粘贴进提示词。',
          },
        },
        {
          '@type': 'Question',
          name: '怎么知道一个回答是否用了实时搜索？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '搜索运行时，产品通常会显示引用或搜索标识，但显示方式因产品和版本而异，请在你使用的应用中查看。没有引用却自信地描述近期事件的回答，值得再找一个来源核对。',
          },
        },
        {
          '@type': 'Question',
          name: '根据文档，哪些云端AI产品会搜索网络？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '所读页面把ChatGPT的搜索描述为有用时自动进行，把Anthropic、Google、xAI、DeepSeek和Mistral的API中的网络搜索描述为需主动启用的工具。Perplexity提供Search API，以及工具中包含web_search的Agent API。Gemini应用和Grok应用不在所读页面之内。',
          },
        },
        {
          '@type': 'Question',
          name: '如果我需要本地LLM提供最新信息，该怎么办？',
          acceptedAnswer: {
            '@type': 'Answer',
            text: '搭建RAG（检索增强生成）管道。它在提问时检索最新文档并加入提示词。本地工具包括LlamaIndex、LangChain和AnythingLLM；设置方法见本地RAG 2026。',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '知识截止日期是模型训练数据结束的日期。仅靠训练，模型无法获知此后的事件，除非这些信息通过提示词、搜索工具或检索传给它。',
          '提供方页面把ChatGPT的网络搜索描述为在有用时自动进行（帮助页面称有时会与其他搜索提供方合作，但没有说明某次搜索由哪家处理），把Anthropic、Google、xAI、DeepSeek和Mistral的API中的网络搜索描述为需主动启用的工具。Gemini应用和Grok应用不在所读页面之内。',
          '本地模型出厂时没有搜索层。运行它们的应用或代码负责加入搜索或RAG。',
          '注明的截止日期是上限。研究和微软开发者博客的测试都报告，模型实际掌握的内容可能比提供方注明的日期更旧。',
          '注明的截止日期：Claude Opus 5.6和Sonnet 5.6为2026年10月；Claude Fable 5.2、Haiku 5.5、GPT-6.2 Sol和GPT-6.1 Terra为2026年6月；GPT-6.3 Astra、GPT-6 Luna和Grok 4.7为2026年5月；Gemini 4为2026年3月；Muse Glimmer 30B为2026年1月；Gemma 4为2025年1月；Llama 4 Scout为2024年8月；Phi-4为2024年6月。',
          '在GEO中，云端AI通过提供方页面点名的爬虫和搜索工具（例如OAI-SearchBot）接触页面。本地模型只有在周围的应用或代码加入搜索工具时，才会通过搜索接触到你的网站；否则依靠训练数据和部署者自建的检索。',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: '什么是知识截止日期，以及它为何不易察觉',
        content: [
          '<strong>知识截止日期是模型训练数据结束的日期。</strong>模型学习了截至该时间点的文本（网页、书籍、代码、论文）。此后的事件、发布和价格变化不在训练给予模型的内容之内。',
          '这会带来用户常忽略的一种失误：模型可以流畅地回答截止日期之后的话题，因为生成流畅的文字正是它的本职。结果可能是编造的细节，也可能是过时的信息。其机制见[AI幻觉：AI为何编造内容](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up)。',
          '许多云端产品叠加了实时搜索，使普通用户看不到截止日期。搜索运行时，回答混合了检索到的页面和模型的训练知识；不运行时，回答只依赖训练数据。各产品何时搜索，后续章节依据提供方页面说明。',
        ],
        callouts: [
          {
            type: 'info',
            label: '快速参考',
            text: '只需要截止日期？请看[AI模型知识截止日期速查表](/zh/prompt-bites/ai-model-knowledge-cutoff-dates)，它用一张表列出主要模型。',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: '截止日期是上限，不是保证',
        content: [
          '<strong>注明的截止日期给出的是训练数据可能到达的最晚时间点，并不说明模型对那段时期掌握得有多好。</strong>论文[Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958)（Cheng等，2024）报告称，实际截止时间常与公布值不同，并将其与较新网络爬取数据集中混入的旧数据以及去重问题联系起来。',
          'Waldek Mastykarz的[Microsoft Developer博客文章](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/)给出了一个例子。文中称GPT-5.6 Luna（与表中的GPT-6 Luna是不同的模型）的官方截止日期是2026年2月16日，但模型把它对Dev Proxy的知识定位在0.29.0版本附近（2025年6月25日发布）。在作者自己的测试中，它在53个版本的336项Dev Proxy任务中通过61项（18%），在413项SPFx任务中通过61项（15%）。作者的结论是：截止日期是上限，不能很好地代表能力，建议用自己的工作负载来测试。这些数字来自作者，不是PromptQuorum的测量。',
          '由此有两点实际影响。第一，模型对自身截止日期的回答可能与文档所载日期不同；第三方网站gradually.ai报告了一项测试，GPT-6.1 Terra答的是2024年6月，而提供方页面注明的是2026年6月1日。第二，截止日期与发布日期是两个不同的日期。下表中的间隔约为两个月到约八个月（按月计，为近似值）。',
        ],
        columns: ['模型', '注明的截止日期', '发布日期', '提供方页面'],
        rows: [
          {
            '模型': 'Claude Opus 5.6',
            '注明的截止日期': '2026-10',
            '发布日期': '2026-12-21',
            '提供方页面': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            '模型': 'Claude Fable 5.2',
            '注明的截止日期': '2026-06',
            '发布日期': '2026-11-09',
            '提供方页面': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            '模型': 'Claude Opus 5.5 (旧版)',
            '注明的截止日期': '2026-06',
            '发布日期': '2026-09-22',
            '提供方页面': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            '模型': 'Gemini 3.8 Flash',
            '注明的截止日期': '2026-03',
            '发布日期': '2026-09-02 (模型卡)',
            '提供方页面': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            '模型': 'Llama 4 Scout',
            '注明的截止日期': '2024-08',
            '发布日期': '2025-04-05',
            '提供方页面': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            '模型': 'Phi-4',
            '注明的截止日期': '2024-06',
            '发布日期': '2024-12-12',
            '提供方页面': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: '截止日期与实时搜索是两回事',
        content: [
          '<strong>训练截止日期是模型的属性，实时搜索是其周边产品或API的能力。</strong>云端产品常把两者混在一起，因此容易被混淆。',
          '<strong>训练截止日期</strong>存在于模型权重中。要改变它需要重新训练或微调，所以同一版本的模型在应用、API和第三方工具中截止日期相同。',
          '<strong>实时搜索层</strong>是在产品或API层面加入的工具。它在回答时运行，提供方可以开启或关闭。下表列出2026年12月23日所读提供方页面的说法；若页面未读或没有说明，单元格会注明。',
        ],
        columns: ['产品 / API', '提供方页面中的搜索', '如何启动', '提供方页面'],
        rows: [
          {
            '产品 / API': 'ChatGPT',
            '提供方页面中的搜索': '网络搜索；每次搜索的提供方未说明',
            '如何启动': '有用时自动；也可手动',
            '提供方页面': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            '产品 / API': 'Claude应用',
            '提供方页面中的搜索': '网络搜索；网页结果的提供方未点名',
            '如何启动': '套餐设置或开关；新版Claude体验无开关',
            '提供方页面': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            '产品 / API': 'Claude API',
            '提供方页面中的搜索': 'web_search工具',
            '如何启动': '开发者加入请求',
            '提供方页面': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            '产品 / API': 'Gemini API',
            '提供方页面中的搜索': 'Google搜索接地',
            '如何启动': '开发者加入google_search',
            '提供方页面': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            '产品 / API': 'Grok API',
            '提供方页面中的搜索': 'Web Search和X Search工具',
            '如何启动': '开发者在tools中启用',
            '提供方页面': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            '产品 / API': 'DeepSeek API',
            '提供方页面中的搜索': 'deepseek_web_search工具',
            '如何启动': '通过tools启用；适用deepseek-flash',
            '提供方页面': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            '产品 / API': 'Mistral Agents API',
            '提供方页面中的搜索': 'web_search工具',
            '如何启动': '按代理启用；Chat Completions不可用',
            '提供方页面': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            '产品 / API': 'Perplexity API',
            '提供方页面中的搜索': 'Search API；Agent API的web_search',
            '如何启动': 'web_search列为Agent API的工具',
            '提供方页面': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            '产品 / API': '本地模型',
            '提供方页面中的搜索': '无内置搜索',
            '如何启动': '应用或代码加入搜索或RAG',
            '提供方页面': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-zh.webp',
        imageCaption: '截止日期与实时搜索：提供方页面对搜索的说明',
      },
      full_table: {
        id: 'full-model-table',
        title: '提供方注明的截止日期：云端模型',
        content: [
          '下表只使用2026年12月23日所读提供方页面注明的内容。若所读页面没有注明截止日期，单元格会如实说明，而不是给出估计。标为“旧版”或“已弃用”的模型是提供方页面仍列出的旧版本。',
          '<strong>云端模型：</strong>',
        ],
        columns: ['模型', '提供方', '注明的截止日期', '提供方页面'],
        rows: CLOUD_MODELS.map(m => ({
          '模型': nm(m.modelName, 'zh'),
          '提供方': m.vendor,
          '注明的截止日期': m.cutoffVerified ? m.cutoffDate : NOT_STATED['zh'],
          '提供方页面': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: '据2026年12月23日阅读的提供方页面，云端模型注明的截止日期从2023年10月（GPT-4o，已弃用）到2026年10月（Claude Opus 5.6、Sonnet 5.6），所读页面中有两个没有注明截止日期。',
          },
          {
            type: 'in-plain-terms',
            text: '带搜索工具的云端模型可以边回答边查资料；没有搜索工具的模型则凭截止日期之前学到的内容，加上你粘贴进提示词的内容来回答。',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: '提供方注明的截止日期：本地与开放权重模型',
        content: [
          '<strong>可在本地运行的开放权重模型：</strong>以下模型卡于2026年12月23日阅读。模型卡描述的是权重；搜索由运行它们的应用或代码加入。开放权重不等于能在你的硬件上运行：Mistral 5 Flash页面列出总计422B、活跃24B参数，且没有给出本地运行指引。',
        ],
        columns: ['模型', '提供方', '注明的截止日期', '许可证', '模型卡'],
        rows: LOCAL_MODELS.map(m => ({
          '模型': m.modelName,
          '提供方': m.vendor,
          '注明的截止日期': m.cutoffVerified ? m.cutoffDate : NOT_STATED['zh'],
          '许可证': m.license === 'Open weights' ? '开放权重' : m.license,
          '模型卡': `[模型卡](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: '关键点',
            text: '所读的这些模型的模型卡或页面都没有描述内置搜索层。本地模型凭权重，加上应用或你的代码提供的内容（例如粘贴的文本或RAG管道）来回答。',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: '本地模型的问题：只凭固定权重作答',
        content: [
          '<strong>运行本地模型（用Ollama、LM Studio、llama.cpp或其他运行器）时，它的知识来自固定的权重。</strong>磁盘上的权重在你下载另一个版本之前不会改变。',
          '新版本只有在你切换过去时才会改变截止日期。上表显示发布之间的差距可以有多大：Phi-4注明2024年6月，Gemma 4为2025年1月，Muse Glimmer 30B为2026年1月。',
          '失误模式可以预见。被问到一家在截止日期之后改名的公司时，本地模型可能沿用旧名称；被问到截止日期之后推出的产品时，它可能编造一段看似合理的描述，或说自己不知道。',
          '<strong>基于本地模型构建的应用（内部聊天机器人、代码助手、文档工具）具有同样的特性。</strong>它们对较新事实的回答，取决于应用提供的检索结果或上下文。',
        ],
        columns: ['场景', '带搜索的云端模型', '无RAG的本地模型'],
        rows: [
          {
            '场景': '询问今天的新闻',
            '带搜索的云端模型': '可以检索最新页面',
            '无RAG的本地模型': '可能说不知道，或编造',
          },
          {
            '场景': '询问近期产品发布',
            '带搜索的云端模型': '可以搜索最新规格',
            '无RAG的本地模型': '仅在截止日期之前才知道',
          },
          {
            '场景': '询问你的公司（截止日期之后）',
            '带搜索的云端模型': '可以检索你的公开页面',
            '无RAG的本地模型': '不在训练数据中',
          },
          {
            '场景': '询问竞争对手改名',
            '带搜索的云端模型': '可以找到现用名称',
            '无RAG的本地模型': '可能沿用旧名称',
          },
          {
            '场景': '询问新法规',
            '带搜索的云端模型': '可以检索现行条文',
            '无RAG的本地模型': '只有法规出台前的知识',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: '本地LLM的局限',
            text: '想全面了解本地LLM在截止日期之外能做什么、不能做什么，请看[本地LLM的局限](/zh/local-llms/local-llm-limitations)。',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: '对用户的意义：何时需要核实AI的回答',
        content: [
          '<strong>最简单的规则：问问自己，这个答案在模型的截止日期之后有没有可能变化。</strong>如果有可能，请独立核实，医疗、法律、金融和技术话题尤其如此。这是一般性指引，不构成专业建议或法律意见。',
          '不同产品处理截止日期之后问题的方式不同，所以回答所依据的内容也不同。',
        ],
        columns: ['AI系统', '回答的依据', '核实方法'],
        rows: [
          {
            'AI系统': 'ChatGPT',
            '回答的依据': '训练数据，搜索运行时还有网络搜索',
            '核实方法': '要求给出来源并打开查看',
          },
          {
            'AI系统': 'Claude应用',
            '回答的依据': '训练数据；套餐或开关允许时才搜索',
            '核实方法': '查看搜索设置；粘贴文本',
          },
          {
            'AI系统': 'Gemini或Grok',
            '回答的依据': '训练数据；使用工具时才搜索',
            '核实方法': '查看引用；核实关键事实',
          },
          {
            'AI系统': 'Perplexity',
            '回答的依据': '检索到的来源（API中搜索是工具）',
            '核实方法': '打开被引用的页面',
          },
          {
            'AI系统': '本地模型',
            '回答的依据': '训练数据，加上你粘贴或检索的内容',
            '核实方法': '粘贴最新文本或搭建RAG',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: '幻觉风险',
            text: '当问题涉及截止日期之后的事，而它听起来又像模型已知的内容时，风险最高。回答可能流畅却错误。请要求给出来源，并打开核对。',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: '对企业的意义：按AI系统看GEO',
        content: [
          '<strong>GEO（Generative Engine Optimization）是让你的品牌、产品或内容出现在AI生成回答中的做法。</strong>对会搜索网络的产品而言，它与SEO有重叠：AI只能引用其搜索工具能够触及的内容。',
          'OpenAI的[爬虫页面](https://developers.openai.com/api/docs/bots)称，`OAI-SearchBot`用于在ChatGPT搜索功能中呈现网站；选择退出的网站不会出现在ChatGPT搜索回答中（仍可能作为导航链接出现）；robots.txt的更改约需24小时生效。日本AI搜索服务商[Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources)在自己的测量中，针对日语服务搜索问题让每个引擎各回答300次，报告称PR TIMES的新闻稿页面在73个ChatGPT回答（24.3%，2026年10月1日测量）和89个Gemini回答（29.7%，2026年10月12日测量）中被引用。',
          '结构化数据、权威来源组合以及在X上的存在感，是从业者常见的建议。所读提供方页面并未把它们说成排名规则，因此请把它们视为实践做法，而不是有文档依据的要求。本地模型只有在周围的应用或代码加入搜索工具时，才会通过搜索接触到你的网站；否则它依靠训练数据（截止日期之前）和部署者自建的检索。下表梳理了各条路径。',
        ],
        columns: ['AI系统', '如何接触网络', '需要检查什么'],
        rows: [
          {
            'AI系统': 'ChatGPT',
            '如何接触网络': 'OAI-SearchBot索引；每次搜索的提供方未说明',
            '需要检查什么': 'robots.txt允许OAI-SearchBot',
          },
          {
            'AI系统': 'Gemini',
            '如何接触网络': 'Google搜索接地（API工具）',
            '需要检查什么': '页面已被Google搜索收录',
          },
          {
            'AI系统': 'Grok',
            '如何接触网络': 'Web Search和X Search（API）',
            '需要检查什么': '可抓取的页面；公开的X帖子',
          },
          {
            'AI系统': 'Claude',
            '如何接触网络': 'web_search工具；应用看套餐设置',
            '需要检查什么': '可抓取、标题清晰的页面',
          },
          {
            'AI系统': 'Perplexity',
            '如何接触网络': 'Search API；Agent API的web_search',
            '需要检查什么': '可抓取、结构清晰的页面',
          },
          {
            'AI系统': '本地模型',
            '如何接触网络': '部署者加入的RAG或搜索工具',
            '需要检查什么': '可供其摄取的知识库',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: '本地模型的盲区',
            text: '“针对搜索引擎优化”的建议，触及不到没有搜索工具的Llama、Qwen、Gemma或Phi内部部署。没有搜索工具时，这类部署依据训练数据（截止日期之前）和部署者自建的检索来回答。',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-zh.webp',
        imageCaption: '按AI系统看GEO：基于搜索的路径与基于RAG的路径',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'GEO解决方案：云端与本地两条轨道',
        content: [
          '<strong>2026年的GEO计划可以分两条轨道：为会搜索的AI准备可抓取的页面，为不搜索的AI准备适合RAG的来源。</strong>只覆盖第一条轨道的计划会漏掉本地模型部署。',
          '<strong>轨道一，云端AI（基于搜索）：</strong>保持页面可抓取，检查robots.txt没有拦截你想出现在其中的引擎的爬虫（ChatGPT搜索对应OAI-SearchBot），发布清晰的标题和先给结论的文字，并把结构化数据作为常见做法加入。',
          '<strong>轨道二，本地AI（基于RAG）：</strong>训练数据不在你的掌控之内，所以路径是部署者搭建的管道。发布机器可读的来源（Markdown、JSON、OpenAPI规范），并以稳定格式保存品牌事实。',
          '轨道一通常已作为SEO的一部分在进行。轨道二是新工作：把内容整理成便于机器摄取的格式。',
        ],
        numberedItems: [
          '审查你在AI中的可见度：分别向ChatGPT、Gemini、Grok、Perplexity和本地Llama或Qwen询问你的品牌',
          '云端缺口：检查robots.txt和收录情况，再改进标题、先给结论的文字和结构化数据',
          '本地缺口：制作RAG系统可摄取的机器可读知识库',
          '用一个规范格式保存品牌事实（名称、描述、能力），并在每次发布版本时更新',
          '每季度重复审查并记录变化，因为搜索工具和模型版本都会变化',
        ],
        callouts: [
          {
            type: 'info',
            label: '本地RAG资源',
            text: '想了解让自己的本地模型获得最新知识的技术细节，请看[本地RAG 2026：推荐工具与设置](/zh/local-llms/local-rag-2026)和[基于本地LLM的企业RAG](/zh/local-llms/corporate-rag-local-llms)。',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: '常见问题',
        faqs: [
          {
            q: '什么是AI知识截止日期？',
            a: '知识截止日期是模型训练数据结束的日期。仅靠训练，模型无法获知此后的事件；如果产品没有加入搜索、你也没有粘贴最新文本，询问更新的话题就可能得到编造或过时的回答。',
          },
          {
            q: '哪个模型的截止日期最新？',
            a: '据2026年12月23日阅读的提供方页面，Claude Opus 5.6和Claude Sonnet 5.6注明2026年10月，是本文涉及模型中最新的。Claude Fable 5.2、Claude Haiku 5.5、GPT-6.2 Sol和GPT-6.1 Terra注明2026年6月。Mistral Large 4和DeepSeek-V4.1在所读页面上没有注明。',
          },
          {
            q: 'ChatGPT的知识截止日期是什么时候，为什么它知道近期新闻？',
            a: '据OpenAI模型页面，GPT-6.3 Astra和GPT-6 Luna注明2026年5月18日，GPT-6.2 Sol和GPT-6.1 Terra注明2026年6月1日。OpenAI帮助页面称，当问题需要最新信息时，ChatGPT可能自动搜索网络，因此近期新闻可能来自搜索而非训练。该帮助页面称ChatGPT搜索有时会与其他搜索提供方合作，并链接了Microsoft和Shopify的隐私政策；页面没有说明某次搜索由哪家提供方处理。',
          },
          {
            q: 'Gemini 4和DeepSeek注明了知识截止日期吗？',
            a: 'Gemini 4模型卡（Argon、Carbon、Hydrogen、Neon）注明2026年3月，并补充说某些领域的知识可能不够新。2026年12月23日所读的DeepSeek API定价页列出了deepseek-flash和deepseek-v4-pro，没有注明截止日期。',
          },
          {
            q: '我可以直接问AI模型它自己的截止日期吗？',
            a: '可以，但请把回答当作参考。模型的回答可能与文档所载日期不同；gradually.ai报告了一项测试，GPT-6.1 Terra答的是2024年6月，而提供方页面注明的是2026年6月1日。提供方的模型页面是更好的来源。',
          },
          {
            q: 'Llama、Qwen这类本地LLM会收到知识更新吗？',
            a: '不会自行更新。磁盘上的权重在你下载另一个版本之前保持不变。较新的发布在模型卡给出时会注明更晚的截止日期（Muse Glimmer 30B为2026年1月，Gemma 4为2025年1月，Llama 4 Scout为2024年8月）；所读的Qwen模型卡没有注明。',
          },
          {
            q: '什么是GEO，它与知识截止日期有什么关系？',
            a: 'GEO（Generative Engine Optimization）是让你的内容出现在AI生成回答中的做法。对会搜索的AI，路径是其搜索工具能够触及的页面；对不搜索的AI（例如本地模型），路径是包含你内容的检索管道。',
          },
          {
            q: 'SEO能让我的内容出现在Llama或Qwen的回答里吗？',
            a: '搜索引擎优化触及不到没有搜索工具运行的本地模型。你的选择是：在截止日期之前进入其训练数据（模型发布后你无法控制），或进入RAG管道提供的来源（由部署它的组织控制）。',
          },
          {
            q: '如何核实可能受截止日期影响的回答？',
            a: '有三个风险信号：话题涉及版本、价格、人物或事件；回答没有给出来源；模型对日期含糊其辞。请要求给出来源并打开查看，在提供方的模型页面核对截止日期，重要时把最新文本粘贴进提示词。',
          },
          {
            q: '怎么知道一个回答是否用了实时搜索？',
            a: '搜索运行时，产品通常会显示引用或搜索标识，但显示方式因产品和版本而异，请在你使用的应用中查看。没有引用却自信地描述近期事件的回答，值得再找一个来源核对。',
          },
          {
            q: '根据文档，哪些云端AI产品会搜索网络？',
            a: '所读页面把ChatGPT的搜索描述为有用时自动进行，把Anthropic、Google、xAI、DeepSeek和Mistral的API中的网络搜索描述为需主动启用的工具。Perplexity提供Search API，以及工具中包含web_search的Agent API。Gemini应用和Grok应用不在所读页面之内。',
          },
          {
            q: '如果我需要本地LLM提供最新信息，该怎么办？',
            a: '搭建RAG（检索增强生成）管道。它在提问时检索最新文档并加入提示词。本地工具包括LlamaIndex、LangChain和AnythingLLM；设置方法见[本地RAG 2026](/zh/local-llms/local-rag-2026)。',
          },
        ],
      },
      relatedReading: {
        title: '相关阅读',
        items: [
          '[RAG详解：检索增强生成](/zh/prompt-engineering/rag-explained) — RAG是本地模型获取最新知识的主要途径',
          '[AI幻觉：AI为何编造内容](/zh/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — 过时的知识是自信地给出错误回答的原因之一',
          '[AI的局限：LLM做不到什么](/zh/prompt-engineering/ai-limitations-what-llms-cant-do) — 涵盖固定知识和缺少实时搜索等局限',
          '[AI模型知识截止日期2026：速查表](/zh/prompt-bites/ai-model-knowledge-cutoff-dates) — 同一批截止日期数据的一览表',
          '[本地LLM模型更新2026](/zh/local-llms/local-llm-model-updates-2026) — 跟踪开放权重模型的发布及其对截止日期的影响',
        ],
      },
      sources: {
        title: '来源',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — 2026年12月23日阅读',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — 2026年12月23日阅读',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — 2026年12月23日阅读',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — 2026年12月23日阅读',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — 2026年12月23日阅读',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — 2026年12月23日阅读',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — 2026年12月23日阅读',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — 2026年12月23日阅读',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — 2026年12月23日阅读',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — 2026年12月23日阅读',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — 2026年12月23日阅读',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — 2026年12月23日阅读',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — 2026年12月23日阅读',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — 2026年12月23日阅读',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — 2026年12月23日阅读',
          '[xAI: Models](https://docs.grok.com/developers/models) — 2026年12月23日阅读',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — 2026年12月23日阅读',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — 2026年12月23日阅读',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — 2026年12月23日阅读',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — 2026年12月23日阅读',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — 2026年12月23日阅读',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — 2026年12月23日阅读',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — 2026年12月23日阅读',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — 2026年12月23日阅读',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — 2026年12月23日阅读',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — 2026年12月23日阅读',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — 2026年12月23日阅读',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — 2026年12月23日阅读',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — 2026年12月23日阅读',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — 2026年12月23日阅读',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — 2026年12月23日阅读',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — 2026年12月23日阅读',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'monthly',
    next_refresh_due: '2027-01-22',
    theme: 'Knowledge & Research',
    designSkin: 'hub',
    title: 'Fecha de corte de la IA 2026: modelos, búsqueda y GEO',
    seoTitle: 'Knowledge cutoff de la IA 2026: modelos, búsqueda, GEO',
    intro: '**La fecha de corte (knowledge cutoff) de una IA es la fecha en que terminan los datos de entrenamiento de un modelo.** Los productos en la nube pueden añadir búsqueda web en vivo encima. Un modelo local funciona sin capa de búsqueda, salvo que la aplicación o el código que lo rodea añada búsqueda o recuperación (RAG). Esta guía lista las fechas de corte que indican las páginas de los proveedores (leídas el 23 de diciembre de 2026), separa corte y búsqueda en vivo, muestra por qué un corte indicado es un techo y no una garantía, y explica qué significa para el GEO.',
    metaDescription: 'Fechas de corte de la IA de Claude, GPT, Gemini, Grok, Qwen y Llama, con enlace a cada proveedor, y cómo cambian la respuesta la búsqueda y el GEO.',
    heroImage: '/images/knowledge-cutoffs-and-geo-search-layer-hero-es.webp',
    publishDate: '2026-06-12',
    dateModified: PAGE_MODIFIED,
    lastFactChecked: PAGE_MODIFIED,
    readTime: '15 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'Fecha de corte de la IA (knowledge cutoff)',
    audience: 'Usuarios, equipos de producto y profesionales de marketing que necesitan entender de dónde sacan la información los modelos de IA y qué hacer al respecto',
    current_models_mentioned: CURRENT_MODELS,
    leadAnswerBlock: '**La fecha de corte de una IA es cuando terminan los datos de entrenamiento de un modelo.** Según páginas leídas el 23 de diciembre de 2026, el corte más reciente indicado es octubre de 2026 (Claude Opus 5.6, Sonnet 5.6); la búsqueda o el RAG pueden añadir hechos nuevos.',
    quickFacts: [
      'Las páginas de proveedores leídas el 23 de diciembre de 2026 indican **octubre de 2026** (Claude Opus 5.6 y Sonnet 5.6), **junio de 2026** (Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol, GPT-6.1 Terra) y **mayo de 2026** (GPT-6.3 Astra, GPT-6 Luna, Grok 4.7)',
      'Las fichas de **Gemini 4** indican **marzo de 2026** y añaden que en algunos dominios el conocimiento puede estar menos actualizado',
      'Las páginas leídas de **Mistral Large 4** y **DeepSeek-V4.1** no indican corte, y tampoco las fichas de **Qwen4** y **Qwen3.8**',
      'Las fichas de modelos de pesos abiertos indican **enero de 2026** (Muse Glimmer 30B), **enero de 2025** (Gemma 4), **agosto de 2024** (Llama 4 Scout) y **junio de 2024** (Phi-4)',
      'Un corte indicado es un techo: un artículo de 2024 informa de que los cortes efectivos a menudo difieren de los comunicados, y una prueba del blog para desarrolladores de Microsoft encontró un modelo que conocía una versión de biblioteca más antigua de lo que su corte sugiere',
      '**GEO**: OpenAI documenta el rastreador `OAI-SearchBot` para la búsqueda de ChatGPT; un modelo local se alcanza mediante la canalización de recuperación que construya quien lo despliega',
    ],
    toc: [
      {
        label: 'Puntos clave',
        anchor: 'key-takeaways',
      },
      {
        label: 'Qué es una fecha de corte',
        anchor: 'the-invisible-limit',
      },
      {
        label: 'Un corte es un techo, no una garantía',
        anchor: 'cutoff-is-a-ceiling',
      },
      {
        label: 'Corte frente a búsqueda en vivo',
        anchor: 'cutoff-vs-live-search',
      },
      {
        label: 'Fechas de corte: modelos en la nube',
        anchor: 'full-model-table',
      },
      {
        label: 'Fechas de corte: modelos locales',
        anchor: 'local-llm-table',
      },
      {
        label: 'El problema de los modelos locales',
        anchor: 'local-llm-problem',
      },
      {
        label: 'Qué significa para los usuarios',
        anchor: 'implications-for-users',
      },
      {
        label: 'Qué significa para las empresas: GEO',
        anchor: 'geo-strategy',
      },
      {
        label: 'La solución GEO',
        anchor: 'geo-solution',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq-knowledge-cutoffs',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      proficiencyLevel: 'Intermediate',
      dependencies: 'Basic understanding of how LLMs work',
      headline: 'Fecha de corte de la IA 2026: modelos, búsqueda y GEO',
      description: 'Fechas de corte de modelos de IA según las páginas de los proveedores, cómo la búsqueda en vivo y el RAG cambian las respuestas, y qué significa para el GEO.',
      datePublished: '2026-06-12',
      dateModified: PAGE_MODIFIED,
      inLanguage: 'es',
      keywords: [
        'fecha de corte IA',
        'knowledge cutoff',
        'knowledge cutoff 2026',
        'fecha de corte ChatGPT',
        'fecha de corte Claude',
        'fecha de corte Gemini',
        'fecha de corte DeepSeek',
        'LLM local corte',
        'estrategia GEO',
        'generative engine optimization',
        'RAG frente a SEO',
        'búsqueda en vivo IA',
      ],
      about: [
        {
          '@type': 'Thing',
          name: 'AI Knowledge Cutoff',
        },
        {
          '@type': 'Thing',
          name: 'Generative Engine Optimization',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      image: buildOgImageObject(OG_SLUG, 'es'),
      url: 'https://www.promptquorum.com/es/prompt-engineering/knowledge-cutoffs-and-geo',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
    },
    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'es',
      mainEntity: [
        {
          '@type': 'Question',
          name: '¿Qué es la fecha de corte de una IA?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La fecha de corte (knowledge cutoff) es la fecha en que terminan los datos de entrenamiento de un modelo. El entrenamiento por sí solo no le da nada sobre hechos posteriores; una pregunta sobre algo más nuevo puede recibir una respuesta inventada o desactualizada si el producto no añade búsqueda y no pegas texto actual.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué modelo tiene el corte más reciente?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Según las páginas de proveedores leídas el 23 de diciembre de 2026, Claude Opus 5.6 y Claude Sonnet 5.6 indican octubre de 2026, el corte más reciente entre los modelos cubiertos aquí. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol y GPT-6.1 Terra indican junio de 2026. Mistral Large 4 y DeepSeek-V4.1 no indican ninguno en las páginas leídas.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuál es la fecha de corte de ChatGPT y por qué conoce noticias recientes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Según la página de modelos de OpenAI, GPT-6.3 Astra y GPT-6 Luna indican el 18 de mayo de 2026, y GPT-6.2 Sol y GPT-6.1 Terra el 1 de junio de 2026. La página de ayuda de OpenAI dice que ChatGPT puede buscar en la web automáticamente cuando una pregunta se beneficia de información actual; las noticias recientes pueden venir de la búsqueda y no del entrenamiento. La página de ayuda dice que la búsqueda de ChatGPT a veces se asocia con otros proveedores de búsqueda y enlaza las políticas de privacidad de Microsoft y Shopify; no dice qué proveedor atiende una búsqueda concreta.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Indican Gemini 4 y DeepSeek una fecha de corte?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Las fichas de Gemini 4 (Argon, Carbon, Hydrogen, Neon) indican marzo de 2026 y añaden que en algunos dominios el conocimiento puede estar menos actualizado. La página de precios de la API de DeepSeek, leída el 23 de diciembre de 2026, lista deepseek-flash y deepseek-v4-pro y no indica ningún corte.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puedo preguntarle a un modelo de IA por su propia fecha de corte?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Puedes, pero toma la respuesta como una pista. La respuesta de un modelo puede diferir de la fecha documentada; gradually.ai informa de una prueba en la que GPT-6.1 Terra indicó junio de 2024 mientras que la página del proveedor indica el 1 de junio de 2026. La página del modelo del proveedor es mejor fuente.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Reciben actualizaciones de conocimiento los LLM locales como Llama y Qwen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No por sí solos. Los pesos de tu disco siguen igual hasta que descargas otra versión. Las versiones nuevas indican cortes posteriores cuando la ficha del modelo da uno (Muse Glimmer 30B enero de 2026, Gemma 4 enero de 2025, Llama 4 Scout agosto de 2024); las fichas de Qwen leídas no indican ninguno.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué es el GEO y cómo se relaciona con las fechas de corte?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'El GEO (Generative Engine Optimization) es la práctica de hacer que tu contenido aparezca en las respuestas generadas por IA. Con una IA que busca, la vía son las páginas que alcanza su herramienta de búsqueda. Con una IA que no busca, como un modelo local, la vía es una canalización de recuperación que incluya tu contenido.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Puede el SEO ayudar a que mi contenido aparezca en las respuestas de Llama o Qwen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'La optimización para buscadores no llega a un modelo local que funciona sin herramienta de búsqueda. Tus opciones son estar en sus datos de entrenamiento antes de su corte (fuera de tu control tras el lanzamiento) o estar en las fuentes que aporta una canalización RAG, que controla la organización que la despliega.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo compruebo una respuesta que el corte podría afectar?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Tres señales sugieren riesgo: el tema implica versiones, precios, personas o hechos; la respuesta no da fuentes; o el modelo es evasivo con las fechas. Pide fuentes y ábrelas, consulta el corte en la página del proveedor del modelo y pega texto actual en el prompt cuando importe.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cómo sé si una respuesta usó búsqueda en vivo?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Los productos suelen mostrar citas o un indicador de búsqueda cuando se buscó, pero la visualización difiere según el producto y la versión, así que revisa la aplicación que usas. Una respuesta sin citas y con una explicación segura de hechos recientes merece una segunda fuente.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué productos de IA en la nube buscan en la web, según su documentación?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Las páginas leídas describen la búsqueda de ChatGPT como automática cuando es útil, y la búsqueda web como herramienta opcional en las API de Anthropic, Google, xAI, DeepSeek y Mistral. Perplexity documenta una Search API y una Agent API cuyas herramientas incluyen web_search. La aplicación de Gemini y la de Grok no estaban entre las páginas leídas.',
          },
        },
        {
          '@type': 'Question',
          name: '¿Qué hago si necesito información actual de un LLM local?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Monta una canalización RAG (Retrieval-Augmented Generation). Recupera documentos actuales en el momento de la pregunta y los añade al prompt. Entre las herramientas locales están LlamaIndex, LangChain y AnythingLLM; la configuración está en RAG local 2026.',
          },
        },
      ],
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          'Una fecha de corte es la fecha en que terminan los datos de entrenamiento de un modelo. El entrenamiento por sí solo no le da nada sobre hechos posteriores, salvo que le lleguen por el prompt, una herramienta de búsqueda o la recuperación.',
          'Las páginas de los proveedores describen la búsqueda web de ChatGPT como automática cuando resulta útil (la página de ayuda dice que a veces se asocia con otros proveedores de búsqueda, sin decir cuál atiende una búsqueda concreta) y como herramienta opcional en las API de Anthropic, Google, xAI, DeepSeek y Mistral. La aplicación de Gemini y la de Grok no estaban entre las páginas leídas.',
          'Los modelos locales se entregan sin capa de búsqueda. La aplicación o el código que los ejecuta añade búsqueda o RAG.',
          'Un corte indicado es un techo. Una investigación y una prueba del blog para desarrolladores de Microsoft indican que lo que sabe un modelo puede ser más antiguo que la fecha que indica el proveedor.',
          'Cortes indicados: Claude Opus 5.6 y Sonnet 5.6 octubre de 2026; Claude Fable 5.2, Haiku 5.5, GPT-6.2 Sol y GPT-6.1 Terra junio de 2026; GPT-6.3 Astra, GPT-6 Luna y Grok 4.7 mayo de 2026; Gemini 4 marzo de 2026; Muse Glimmer 30B enero de 2026; Gemma 4 enero de 2025; Llama 4 Scout agosto de 2024; Phi-4 junio de 2024.',
          'Para el GEO, la IA en la nube llega a las páginas mediante rastreadores y herramientas de búsqueda que nombran las páginas de los proveedores (por ejemplo, OAI-SearchBot). Un modelo local solo llega a tu sitio por búsqueda si la aplicación o el código que lo rodea añade una herramienta de búsqueda; si no, depende de sus datos de entrenamiento y de la recuperación que construya quien lo despliega.',
        ],
      },
      invisible_limit: {
        id: 'the-invisible-limit',
        title: 'Qué es una fecha de corte y por qué pasa desapercibida',
        content: [
          '<strong>La fecha de corte es la fecha en que terminan los datos de entrenamiento de un modelo.</strong> El modelo aprendió de textos hasta ese punto (páginas web, libros, código, artículos). Los hechos, lanzamientos y cambios de precio posteriores no forman parte de lo que le dio el entrenamiento.',
          'Esto crea un fallo que los usuarios suelen pasar por alto: un modelo puede responder con fluidez sobre un tema posterior a su corte, porque producir texto fluido es lo que hace. El resultado puede ser un detalle inventado o desactualizado. [Alucinaciones de la IA: por qué la IA inventa cosas](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) explica el mecanismo.',
          'Muchos productos en la nube añaden búsqueda en vivo, que oculta el corte a los usuarios ocasionales. Cuando la búsqueda se ejecuta, la respuesta mezcla páginas recuperadas con el conocimiento de entrenamiento del modelo. Cuando no, la respuesta se apoya solo en los datos de entrenamiento. Las páginas de proveedores de las secciones siguientes describen cuándo busca cada producto.',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Referencia rápida',
            text: '¿Solo necesitas las fechas de corte? Consulta la [hoja de referencia de fechas de corte de la IA](/es/prompt-bites/ai-model-knowledge-cutoff-dates), una tabla fácil de recorrer de los modelos principales.',
          },
        ],
      },
      cutoff_is_a_ceiling: {
        id: 'cutoff-is-a-ceiling',
        title: 'Una fecha de corte es un techo, no una garantía',
        content: [
          '<strong>Un corte indicado da el punto más tardío que pueden alcanzar los datos de entrenamiento. No dice lo bien que el modelo conoce ese periodo.</strong> El artículo [Dated Data: Tracing Knowledge Cutoffs in Large Language Models](https://arxiv.org/abs/2403.12958) (Cheng et al., 2024) informa de que los cortes efectivos a menudo difieren de los comunicados, y lo vincula con datos antiguos dentro de volcados web más nuevos y con problemas de deduplicación.',
          'Una [entrada del blog Microsoft Developer](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) de Waldek Mastykarz da un ejemplo. Informa de que GPT-5.6 Luna (un modelo distinto de GPT-6 Luna en las tablas) tiene un corte oficial del 16 de febrero de 2026, pero el modelo situó su conocimiento de Dev Proxy cerca de la versión 0.29.0 (publicada el 25 de junio de 2025). En las pruebas del propio autor superó 61 de 336 tareas de Dev Proxy (18 %) en 53 versiones y 61 de 413 tareas de SPFx (15 %). El autor concluye que un corte es un techo y un mal indicador de capacidad, y aconseja probar con tu propia carga de trabajo. Estas cifras son del autor, no mediciones de PromptQuorum.',
          'De ahí se derivan dos consecuencias prácticas. Primero, la respuesta de un modelo sobre su propio corte puede diferir de la fecha documentada; el sitio de terceros gradually.ai informa de una prueba en la que GPT-6.1 Terra indicó junio de 2024 mientras que la página del proveedor indica el 1 de junio de 2026. Segundo, corte y fecha de lanzamiento son fechas distintas. Las diferencias de la tabla van de unos dos a unos ocho meses (a nivel de mes, aproximado).',
        ],
        columns: ['Modelo', 'Corte indicado', 'Lanzamiento', 'Página del proveedor'],
        rows: [
          {
            Modelo: 'Claude Opus 5.6',
            'Corte indicado': '2026-10',
            Lanzamiento: '2026-12-21',
            'Página del proveedor': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Modelo: 'Claude Fable 5.2',
            'Corte indicado': '2026-06',
            Lanzamiento: '2026-11-09',
            'Página del proveedor': '[Anthropic](https://platform.claude.com/docs/en/models/overview)',
          },
          {
            Modelo: 'Claude Opus 5.5 (heredado)',
            'Corte indicado': '2026-06',
            Lanzamiento: '2026-09-22',
            'Página del proveedor': '[Anthropic](https://platform.claude.com/docs/en/models/opus-5-5/overview)',
          },
          {
            Modelo: 'Gemini 3.8 Flash',
            'Corte indicado': '2026-03',
            Lanzamiento: '2026-09-02 (ficha)',
            'Página del proveedor': '[Google DeepMind](https://deepmind.google/models/model-cards/gemini-3-8-flash/)',
          },
          {
            Modelo: 'Llama 4 Scout',
            'Corte indicado': '2024-08',
            Lanzamiento: '2025-04-05',
            'Página del proveedor': '[Hugging Face](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E)',
          },
          {
            Modelo: 'Phi-4',
            'Corte indicado': '2024-06',
            Lanzamiento: '2024-12-12',
            'Página del proveedor': '[Hugging Face](https://huggingface.co/microsoft/phi-4)',
          },
        ],
      },
      cutoff_vs_search: {
        id: 'cutoff-vs-live-search',
        title: 'Corte frente a búsqueda en vivo: dos cosas distintas',
        content: [
          '<strong>El corte de entrenamiento es una propiedad del modelo. La búsqueda en vivo es una capacidad del producto o la API que lo rodea.</strong> Los productos en la nube suelen combinar ambos, por eso se confunden.',
          'Un <strong>corte de entrenamiento</strong> está en los pesos del modelo. Cambiarlo exige reentrenar o hacer fine-tuning, así que la misma versión del modelo lleva el mismo corte en la aplicación, la API y las herramientas de terceros.',
          'Una <strong>capa de búsqueda en vivo</strong> es una herramienta añadida en el producto o la API. Se ejecuta al responder y el proveedor puede activarla o desactivarla. La tabla recoge lo que dicen las páginas de proveedores leídas el 23 de diciembre de 2026; si una página no se leyó o no lo dice, la celda lo indica.',
        ],
        columns: [
          'Producto / API',
          'Búsqueda según proveedor',
          'Cómo se activa',
          'Página del proveedor',
        ],
        rows: [
          {
            'Producto / API': 'ChatGPT',
            'Búsqueda según proveedor': 'Búsqueda web; proveedor por búsqueda no indicado',
            'Cómo se activa': 'Auto si es útil; opción manual',
            'Página del proveedor': '[OpenAI](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt)',
          },
          {
            'Producto / API': 'Apps de Claude',
            'Búsqueda según proveedor': 'Búsqueda web; proveedor de resultados web no nombrado',
            'Cómo se activa': 'Plan o interruptor; sin interruptor en la nueva experiencia',
            'Página del proveedor': '[Anthropic](https://support.claude.com/en/articles/10684626-enable-and-use-web-search)',
          },
          {
            'Producto / API': 'API de Claude',
            'Búsqueda según proveedor': 'Herramienta web_search',
            'Cómo se activa': 'El desarrollador la añade a la petición',
            'Página del proveedor': '[Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool)',
          },
          {
            'Producto / API': 'API de Gemini',
            'Búsqueda según proveedor': 'Grounding con Google Search',
            'Cómo se activa': 'El desarrollador añade google_search',
            'Página del proveedor': '[Google](https://aistudio.google.com/docs/google-search)',
          },
          {
            'Producto / API': 'API de Grok',
            'Búsqueda según proveedor': 'Herramientas Web Search y X Search',
            'Cómo se activa': 'El desarrollador las activa en tools',
            'Página del proveedor': '[xAI](https://docs.grok.com/developers/models)',
          },
          {
            'Producto / API': 'API de DeepSeek',
            'Búsqueda según proveedor': 'Herramienta deepseek_web_search',
            'Cómo se activa': 'Opcional vía tools; para deepseek-flash',
            'Página del proveedor': '[DeepSeek](https://api-docs.deepseek.com/guides/web_tools)',
          },
          {
            'Producto / API': 'API Mistral Agents',
            'Búsqueda según proveedor': 'Herramientas web_search',
            'Cómo se activa': 'Se activa por agente; no en Chat Completions',
            'Página del proveedor': '[Mistral](https://docs.mistral.ai/studio/agents/agent-tools/websearch)',
          },
          {
            'Producto / API': 'API de Perplexity',
            'Búsqueda según proveedor': 'Search API; herramienta web_search (Agent API)',
            'Cómo se activa': 'web_search figura como herramienta de la Agent API',
            'Página del proveedor': '[Perplexity](https://docs.perplexity.ai/docs/getting-started/overview)',
          },
          {
            'Producto / API': 'Modelos locales',
            'Búsqueda según proveedor': 'Ninguna integrada',
            'Cómo se activa': 'La app o el código añade búsqueda o RAG',
            'Página del proveedor': '—',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-search-layer-hero-es.webp',
        imageCaption: 'Corte frente a búsqueda en vivo: qué dicen las páginas de los proveedores',
      },
      full_table: {
        id: 'full-model-table',
        title: 'Fechas de corte indicadas por los proveedores: modelos en la nube',
        content: [
          'La tabla usa solo lo que indican las páginas de los proveedores, leídas el 23 de diciembre de 2026. Si la página leída no indica corte, la celda lo dice en lugar de dar una estimación. Los modelos marcados como heredados u obsoletos son versiones más antiguas que la página del proveedor aún lista.',
          '<strong>Modelos en la nube:</strong>',
        ],
        columns: ['Modelo', 'Proveedor', 'Corte indicado', 'Página del proveedor'],
        rows: CLOUD_MODELS.map(m => ({
          'Modelo': nm(m.modelName, 'es'),
          'Proveedor': m.vendor,
          'Corte indicado': m.cutoffVerified ? m.cutoffDate : NOT_STATED['es'],
          'Página del proveedor': `[${m.vendor}](${m.sourceUrl})`,
        })),
        snippets: [
          {
            type: 'in-one-sentence',
            text: 'Según las páginas de proveedores leídas el 23 de diciembre de 2026, los cortes indicados de los modelos en la nube van de octubre de 2023 (GPT-4o, obsoleto) a octubre de 2026 (Claude Opus 5.6 y Sonnet 5.6), y dos de las páginas leídas no indican ninguno.',
          },
          {
            type: 'in-plain-terms',
            text: 'Un modelo en la nube con herramienta de búsqueda puede consultar fuentes mientras responde. Un modelo sin ella responde con lo que aprendió antes de su corte, más lo que pegues en el prompt.',
          },
        ],
      },
      local_table_section: {
        id: 'local-llm-table',
        title: 'Fechas de corte indicadas por los proveedores: modelos locales y de pesos abiertos',
        content: [
          '<strong>Modelos de pesos abiertos que puedes ejecutar en local:</strong> las fichas de abajo se leyeron el 23 de diciembre de 2026. Describen los pesos; la búsqueda la añade la aplicación o el código que los ejecuta. Los pesos abiertos no implican que un modelo quepa en tu equipo: la página de Mistral 5 Flash indica 422B parámetros en total y 24B activos, y no ofrece orientación para ejecutarlo en local.',
        ],
        columns: ['Modelo', 'Proveedor', 'Corte indicado', 'Licencia', 'Ficha del modelo'],
        rows: LOCAL_MODELS.map(m => ({
          'Modelo': m.modelName,
          'Proveedor': m.vendor,
          'Corte indicado': m.cutoffVerified ? m.cutoffDate : NOT_STATED['es'],
          'Licencia': m.license === 'Open weights' ? 'Pesos abiertos' : m.license,
          'Ficha del modelo': `[Ficha del modelo](${m.sourceUrl})`,
        })),
        callouts: [
          {
            type: 'warning',
            label: 'Idea clave',
            text: 'Ninguna de las fichas o páginas leídas de estos modelos describe una capa de búsqueda integrada. Un modelo local responde con sus pesos más lo que aporte la aplicación o tu código, por ejemplo texto pegado o una canalización RAG.',
          },
        ],
      },
      local_problem: {
        id: 'local-llm-problem',
        title: 'El problema de los modelos locales: respuestas de pesos fijos',
        content: [
          '<strong>Cuando ejecutas un modelo local (con Ollama, LM Studio, llama.cpp u otro ejecutor), su conocimiento procede de pesos fijos.</strong> Los pesos de tu disco no cambian hasta que descargas otra versión del modelo.',
          'Una versión más nueva solo cambia el corte si pasas a ella. La tabla anterior muestra cuánto pueden separarse los lanzamientos: Phi-4 indica junio de 2024, Gemma 4 enero de 2025 y Muse Glimmer 30B enero de 2026.',
          'Los fallos son previsibles. Un modelo local al que se pregunta por una empresa que cambió de nombre después de su corte puede usar el nombre antiguo. Si se le pregunta por un producto lanzado después de su corte, puede inventar una descripción verosímil o decir que no lo sabe.',
          '<strong>Las aplicaciones basadas en modelos locales (chatbots internos, asistentes de código, herramientas de documentos) comparten esta propiedad.</strong> Sus respuestas sobre hechos nuevos dependen de la recuperación o el contexto que aporte la aplicación.',
        ],
        columns: ['Escenario', 'Nube con búsqueda', 'Modelo local sin RAG'],
        rows: [
          {
            Escenario: 'Preguntar por las noticias de hoy',
            'Nube con búsqueda': 'Puede recuperar páginas actuales',
            'Modelo local sin RAG': 'Puede decir que no sabe o inventar',
          },
          {
            Escenario: 'Preguntar por un lanzamiento reciente',
            'Nube con búsqueda': 'Puede buscar las specs actuales',
            'Modelo local sin RAG': 'Solo lo conoce si es previo a su corte',
          },
          {
            Escenario: 'Preguntar por tu empresa (tras el corte)',
            'Nube con búsqueda': 'Puede recuperar tus páginas públicas',
            'Modelo local sin RAG': 'No está en sus datos de entrenamiento',
          },
          {
            Escenario: 'Preguntar por el cambio de marca de un rival',
            'Nube con búsqueda': 'Puede encontrar el nombre actual',
            'Modelo local sin RAG': 'Puede usar el nombre antiguo',
          },
          {
            Escenario: 'Preguntar por una nueva normativa',
            'Nube con búsqueda': 'Puede recuperar el texto actual',
            'Modelo local sin RAG': 'Solo conocimiento previo a la norma',
          },
        ],
        callouts: [
          {
            type: 'info',
            label: 'Límites de los LLM locales',
            text: 'Para un desglose completo de lo que los LLM locales pueden y no pueden hacer más allá de los cortes, consulta [Límites de los LLM locales](/es/local-llms/local-llm-limitations).',
          },
        ],
      },
      user_implications: {
        id: 'implications-for-users',
        title: 'Qué significa para los usuarios: cuándo comprobar una respuesta de la IA',
        content: [
          '<strong>La regla más sencilla: pregúntate si la respuesta pudo cambiar después de la fecha de corte del modelo.</strong> Si es así, compruébala de forma independiente, sobre todo en temas médicos, legales, financieros y técnicos. Es una orientación general, no asesoramiento profesional ni jurídico.',
          'Los productos tratan de forma distinta las preguntas posteriores al corte, así que en qué se apoya la respuesta varía.',
        ],
        columns: ['Sistema de IA', 'Base de la respuesta', 'Cómo comprobarlo'],
        rows: [
          {
            'Sistema de IA': 'ChatGPT',
            'Base de la respuesta': 'Datos de entrenamiento, más búsqueda web si se ejecuta',
            'Cómo comprobarlo': 'Pedir fuentes y abrirlas',
          },
          {
            'Sistema de IA': 'Apps de Claude',
            'Base de la respuesta': 'Entrenamiento; búsqueda si plan o interruptor',
            'Cómo comprobarlo': 'Revisar el ajuste; pegar texto',
          },
          {
            'Sistema de IA': 'Gemini o Grok',
            'Base de la respuesta': 'Entrenamiento; búsqueda si se usa una herramienta',
            'Cómo comprobarlo': 'Buscar citas; verificar datos clave',
          },
          {
            'Sistema de IA': 'Perplexity',
            'Base de la respuesta': 'Fuentes recuperadas (herramienta en su API)',
            'Cómo comprobarlo': 'Abrir las páginas citadas',
          },
          {
            'Sistema de IA': 'Modelo local',
            'Base de la respuesta': 'Entrenamiento, más lo que pegas o recuperas',
            'Cómo comprobarlo': 'Pegar texto actual o montar RAG',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'Riesgo de alucinación',
            text: 'El riesgo es mayor cuando una pregunta trata de algo posterior al corte que se parece a algo que el modelo sí conoce. La respuesta puede ser fluida y errónea. Pide fuentes y ábrelas.',
          },
        ],
      },
      geo_strategy: {
        id: 'geo-strategy',
        title: 'Qué significa para las empresas: GEO según el sistema de IA',
        content: [
          '<strong>El GEO (Generative Engine Optimization) es la práctica de hacer que tu marca, producto o contenido aparezca en las respuestas generadas por IA.</strong> En los productos que buscan en la web se solapa con el SEO: la IA solo puede citar lo que su herramienta de búsqueda alcanza.',
          'La [página de bots](https://developers.openai.com/api/docs/bots) de OpenAI dice que `OAI-SearchBot` muestra sitios web en las funciones de búsqueda de ChatGPT, que un sitio que se excluye no aparecerá en las respuestas de la búsqueda de ChatGPT (puede seguir apareciendo como enlace de navegación) y que un cambio en robots.txt tarda unas 24 horas en aplicarse. [Stellagent](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources), un proveedor japonés de búsqueda con IA, informa en su propia medición de 300 respuestas por motor a preguntas japonesas de búsqueda de servicios de que las páginas de notas de prensa de PR TIMES se citaron en 73 respuestas de ChatGPT (24,3 %, medido el 1 de octubre de 2026) y en 89 de Gemini (29,7 %, 12 de octubre de 2026).',
          'Los datos estructurados, una mezcla de fuentes con autoridad y la presencia en X son consejos habituales de profesionales. Las páginas de proveedores leídas no los presentan como reglas de posicionamiento, así que trátalos como práctica, no como requisitos documentados. Un modelo local solo llega a tu sitio por búsqueda si la aplicación o el código que lo rodea añade una herramienta de búsqueda; si no, usa sus datos de entrenamiento (anteriores al corte) y la recuperación que construya quien lo despliega. La tabla asigna cada vía.',
        ],
        columns: ['Sistema de IA', 'Cómo llega a la web', 'Qué comprobar'],
        rows: [
          {
            'Sistema de IA': 'ChatGPT',
            'Cómo llega a la web': 'Índice de OAI-SearchBot; proveedor por búsqueda no indicado',
            'Qué comprobar': 'robots.txt permite OAI-SearchBot',
          },
          {
            'Sistema de IA': 'Gemini',
            'Cómo llega a la web': 'Grounding con Google Search (API)',
            'Qué comprobar': 'Páginas indexadas en Google Search',
          },
          {
            'Sistema de IA': 'Grok',
            'Cómo llega a la web': 'Web Search y X Search (API)',
            'Qué comprobar': 'Páginas rastreables; posts públicos en X',
          },
          {
            'Sistema de IA': 'Claude',
            'Cómo llega a la web': 'Herramienta web_search; ajuste del plan',
            'Qué comprobar': 'Páginas rastreables con títulos claros',
          },
          {
            'Sistema de IA': 'Perplexity',
            'Cómo llega a la web': 'Search API; herramienta web_search (Agent API)',
            'Qué comprobar': 'Páginas rastreables y bien estructuradas',
          },
          {
            'Sistema de IA': 'Modelos locales',
            'Cómo llega a la web': 'RAG o búsqueda que añade quien lo despliega',
            'Qué comprobar': 'Una base de conocimiento que puedan ingerir',
          },
        ],
        callouts: [
          {
            type: 'warning',
            label: 'El punto ciego de los modelos locales',
            text: 'Los consejos de optimizar para un buscador no llegan a un despliegue interno de Llama, Qwen, Gemma o Phi sin herramienta de búsqueda. Sin herramienta de búsqueda, un despliegue así responde con sus datos de entrenamiento (anteriores al corte) y con la recuperación que construya quien lo despliega.',
          },
        ],
        image: '/images/knowledge-cutoffs-and-geo-geo-strategy-hero-es.webp',
        imageCaption: 'GEO según el sistema de IA: vías por búsqueda y vías por RAG',
      },
      geo_solution: {
        id: 'geo-solution',
        title: 'La solución GEO: dos vías, nube y local',
        content: [
          '<strong>Un plan GEO para 2026 puede seguir dos vías: páginas rastreables para la IA que busca y fuentes listas para RAG para la IA que no busca.</strong> Un plan que cubra solo la primera vía deja fuera los despliegues de modelos locales.',
          '<strong>Vía 1, IA en la nube (por búsqueda):</strong> mantén las páginas rastreables, comprueba que robots.txt no bloquee a los rastreadores de los motores en los que quieres aparecer (OAI-SearchBot para la búsqueda de ChatGPT), publica títulos claros y textos que respondan primero, y añade datos estructurados como práctica habitual.',
          '<strong>Vía 2, IA local (por RAG):</strong> los datos de entrenamiento no están en tus manos, así que la vía es la canalización que construye quien lo despliega. Publica fuentes legibles por máquina (Markdown, JSON, una especificación OpenAPI) y mantén los datos de marca en un formato estable.',
          'La vía 1 suele funcionar ya como parte del SEO. La vía 2 es trabajo nuevo: contenido en formatos pensados para la ingesta.',
        ],
        numberedItems: [
          'Audita tu visibilidad en la IA: pregunta por tu marca, por separado, a ChatGPT, Gemini, Grok, Perplexity y a una instalación local de Llama o Qwen',
          'Para huecos en la nube: revisa robots.txt y la indexación, y mejora títulos, textos que respondan primero y datos estructurados',
          'Para huecos locales: crea una base de conocimiento legible por máquina que un sistema RAG pueda ingerir',
          'Mantén los datos de marca (nombres, descripciones, capacidades) en un formato canónico y actualízalo en cada versión',
          'Repite la auditoría cada trimestre y registra qué cambió, porque las herramientas de búsqueda y las versiones de modelos cambian',
        ],
        callouts: [
          {
            type: 'info',
            label: 'Recursos de RAG local',
            text: 'Para el lado técnico de dar a tu propio modelo local conocimiento actual, consulta [RAG local 2026: mejores herramientas y configuración](/es/local-llms/local-rag-2026) y [RAG corporativo con LLM locales](/es/local-llms/corporate-rag-local-llms).',
          },
        ],
      },
      faq: {
        id: 'faq-knowledge-cutoffs',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué es la fecha de corte de una IA?',
            a: 'La fecha de corte (knowledge cutoff) es la fecha en que terminan los datos de entrenamiento de un modelo. El entrenamiento por sí solo no le da nada sobre hechos posteriores; una pregunta sobre algo más nuevo puede recibir una respuesta inventada o desactualizada si el producto no añade búsqueda y no pegas texto actual.',
          },
          {
            q: '¿Qué modelo tiene el corte más reciente?',
            a: 'Según las páginas de proveedores leídas el 23 de diciembre de 2026, Claude Opus 5.6 y Claude Sonnet 5.6 indican octubre de 2026, el corte más reciente entre los modelos cubiertos aquí. Claude Fable 5.2, Claude Haiku 5.5, GPT-6.2 Sol y GPT-6.1 Terra indican junio de 2026. Mistral Large 4 y DeepSeek-V4.1 no indican ninguno en las páginas leídas.',
          },
          {
            q: '¿Cuál es la fecha de corte de ChatGPT y por qué conoce noticias recientes?',
            a: 'Según la página de modelos de OpenAI, GPT-6.3 Astra y GPT-6 Luna indican el 18 de mayo de 2026, y GPT-6.2 Sol y GPT-6.1 Terra el 1 de junio de 2026. La página de ayuda de OpenAI dice que ChatGPT puede buscar en la web automáticamente cuando una pregunta se beneficia de información actual; las noticias recientes pueden venir de la búsqueda y no del entrenamiento. La página de ayuda dice que la búsqueda de ChatGPT a veces se asocia con otros proveedores de búsqueda y enlaza las políticas de privacidad de Microsoft y Shopify; no dice qué proveedor atiende una búsqueda concreta.',
          },
          {
            q: '¿Indican Gemini 4 y DeepSeek una fecha de corte?',
            a: 'Las fichas de Gemini 4 (Argon, Carbon, Hydrogen, Neon) indican marzo de 2026 y añaden que en algunos dominios el conocimiento puede estar menos actualizado. La página de precios de la API de DeepSeek, leída el 23 de diciembre de 2026, lista deepseek-flash y deepseek-v4-pro y no indica ningún corte.',
          },
          {
            q: '¿Puedo preguntarle a un modelo de IA por su propia fecha de corte?',
            a: 'Puedes, pero toma la respuesta como una pista. La respuesta de un modelo puede diferir de la fecha documentada; gradually.ai informa de una prueba en la que GPT-6.1 Terra indicó junio de 2024 mientras que la página del proveedor indica el 1 de junio de 2026. La página del modelo del proveedor es mejor fuente.',
          },
          {
            q: '¿Reciben actualizaciones de conocimiento los LLM locales como Llama y Qwen?',
            a: 'No por sí solos. Los pesos de tu disco siguen igual hasta que descargas otra versión. Las versiones nuevas indican cortes posteriores cuando la ficha del modelo da uno (Muse Glimmer 30B enero de 2026, Gemma 4 enero de 2025, Llama 4 Scout agosto de 2024); las fichas de Qwen leídas no indican ninguno.',
          },
          {
            q: '¿Qué es el GEO y cómo se relaciona con las fechas de corte?',
            a: 'El GEO (Generative Engine Optimization) es la práctica de hacer que tu contenido aparezca en las respuestas generadas por IA. Con una IA que busca, la vía son las páginas que alcanza su herramienta de búsqueda. Con una IA que no busca, como un modelo local, la vía es una canalización de recuperación que incluya tu contenido.',
          },
          {
            q: '¿Puede el SEO ayudar a que mi contenido aparezca en las respuestas de Llama o Qwen?',
            a: 'La optimización para buscadores no llega a un modelo local que funciona sin herramienta de búsqueda. Tus opciones son estar en sus datos de entrenamiento antes de su corte (fuera de tu control tras el lanzamiento) o estar en las fuentes que aporta una canalización RAG, que controla la organización que la despliega.',
          },
          {
            q: '¿Cómo compruebo una respuesta que el corte podría afectar?',
            a: 'Tres señales sugieren riesgo: el tema implica versiones, precios, personas o hechos; la respuesta no da fuentes; o el modelo es evasivo con las fechas. Pide fuentes y ábrelas, consulta el corte en la página del proveedor del modelo y pega texto actual en el prompt cuando importe.',
          },
          {
            q: '¿Cómo sé si una respuesta usó búsqueda en vivo?',
            a: 'Los productos suelen mostrar citas o un indicador de búsqueda cuando se buscó, pero la visualización difiere según el producto y la versión, así que revisa la aplicación que usas. Una respuesta sin citas y con una explicación segura de hechos recientes merece una segunda fuente.',
          },
          {
            q: '¿Qué productos de IA en la nube buscan en la web, según su documentación?',
            a: 'Las páginas leídas describen la búsqueda de ChatGPT como automática cuando es útil, y la búsqueda web como herramienta opcional en las API de Anthropic, Google, xAI, DeepSeek y Mistral. Perplexity documenta una Search API y una Agent API cuyas herramientas incluyen web_search. La aplicación de Gemini y la de Grok no estaban entre las páginas leídas.',
          },
          {
            q: '¿Qué hago si necesito información actual de un LLM local?',
            a: 'Monta una canalización RAG (Retrieval-Augmented Generation). Recupera documentos actuales en el momento de la pregunta y los añade al prompt. Entre las herramientas locales están LlamaIndex, LangChain y AnythingLLM; la configuración está en [RAG local 2026](/es/local-llms/local-rag-2026).',
          },
        ],
      },
      relatedReading: {
        title: 'Lecturas relacionadas',
        items: [
          '[RAG explicado: Retrieval-Augmented Generation](/es/prompt-engineering/rag-explained) — el RAG es la vía principal hacia conocimiento actual en modelos locales',
          '[Alucinaciones de la IA: por qué la IA inventa cosas](/es/prompt-engineering/ai-hallucinations-why-ai-makes-things-up) — el conocimiento desactualizado es una causa de respuestas erróneas seguras',
          '[Límites de la IA: lo que los LLM no pueden hacer](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — conocimiento fijo y falta de búsqueda en vivo entre otros límites',
          '[Fechas de corte de los modelos de IA 2026: hoja de referencia](/es/prompt-bites/ai-model-knowledge-cutoff-dates) — una tabla fácil de recorrer con los mismos datos de corte',
          '[Actualizaciones de modelos LLM locales 2026](/es/local-llms/local-llm-model-updates-2026) — sigue los lanzamientos de pesos abiertos y cómo cambian los cortes',
        ],
      },
      sources: {
        title: 'Fuentes',
        items: [
          '[Anthropic: Models overview](https://platform.claude.com/docs/en/models/overview) — leído el 23 de diciembre de 2026',
          '[Anthropic: Claude Opus 5.5](https://platform.claude.com/docs/en/models/opus-5-5/overview) — leído el 23 de diciembre de 2026',
          '[Anthropic: Claude Sonnet 5.5](https://platform.claude.com/docs/en/models/sonnet-5-5/overview) — leído el 23 de diciembre de 2026',
          '[Anthropic: Web search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool) — leído el 23 de diciembre de 2026',
          '[Anthropic Help Center: Enable and use web search](https://support.claude.com/en/articles/10684626-enable-and-use-web-search) — leído el 23 de diciembre de 2026',
          '[OpenAI: Models](https://developers.openai.com/api/docs/models) — leído el 23 de diciembre de 2026',
          '[OpenAI: GPT-6.3 Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) — leído el 23 de diciembre de 2026',
          '[OpenAI: GPT-6.2 Astra](https://developers.openai.com/api/docs/models/gpt-6.2-astra) — leído el 23 de diciembre de 2026',
          '[OpenAI: GPT-4o](https://developers.openai.com/api/docs/models/gpt-4o) — leído el 23 de diciembre de 2026',
          '[OpenAI Help Center: Searching the web with ChatGPT](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt) — leído el 23 de diciembre de 2026',
          '[OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) — leído el 23 de diciembre de 2026',
          '[Google DeepMind: Gemini model cards](https://deepmind.google/models/model-cards/gemini-4-carbon/) — leído el 23 de diciembre de 2026',
          '[Google DeepMind: Gemini Helium model card](https://deepmind.google/models/model-cards/gemini-helium/) — leído el 23 de diciembre de 2026',
          '[Google DeepMind: Gemini 3.8 Flash model card](https://deepmind.google/models/model-cards/gemini-3-8-flash/) — leído el 23 de diciembre de 2026',
          '[Google AI Studio: Grounding with Google Search](https://aistudio.google.com/docs/google-search) — leído el 23 de diciembre de 2026',
          '[xAI: Models](https://docs.grok.com/developers/models) — leído el 23 de diciembre de 2026',
          '[DeepSeek: Models and pricing](https://api-docs.deepseek.com/quick_start/pricing) — leído el 23 de diciembre de 2026',
          '[DeepSeek: Web tools](https://api-docs.deepseek.com/guides/web_tools) — leído el 23 de diciembre de 2026',
          '[Mistral AI: Models](https://docs.mistral.ai/models) — leído el 23 de diciembre de 2026',
          '[Mistral AI: Mistral 5 Flash](https://docs.mistral.ai/models/mistral-5-flash) — leído el 23 de diciembre de 2026',
          '[Mistral AI: Web search for agents](https://docs.mistral.ai/studio/agents/agent-tools/websearch) — leído el 23 de diciembre de 2026',
          '[Perplexity: API overview](https://docs.perplexity.ai/docs/getting-started/overview) — leído el 23 de diciembre de 2026',
          '[Hugging Face: Muse Glimmer 30B](https://huggingface.co/meta-models/Muse-Glimmer-30B) — leído el 23 de diciembre de 2026',
          '[Hugging Face: Gemma 4](https://huggingface.co/google/gemma-4-31B-it) — leído el 23 de diciembre de 2026',
          '[Hugging Face: Llama 4 Scout](https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E) — leído el 23 de diciembre de 2026',
          '[Hugging Face: Phi-4](https://huggingface.co/microsoft/phi-4) — leído el 23 de diciembre de 2026',
          '[Hugging Face: Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) — leído el 23 de diciembre de 2026',
          '[Hugging Face: Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — leído el 23 de diciembre de 2026',
          '[Cheng et al.: Dated Data (arXiv 2403.12958)](https://arxiv.org/abs/2403.12958) — leído el 23 de diciembre de 2026',
          '[Microsoft Developer blog: Knowledge cutoff is a poor proxy for model capability](https://developer.microsoft.com/blog/knowledge-cutoff-is-a-poor-proxy-for-model-capability/) — leído el 23 de diciembre de 2026',
          '[Stellagent: AI latest-info sources](https://stellagent.ai/ai-search-dock/blog/ai-latest-info-sources) — leído el 23 de diciembre de 2026',
          '[gradually.ai: Knowledge cutoff date](https://www.gradually.ai/en/ai-glossary/knowledge-cutoff-date/) — leído el 23 de diciembre de 2026',
        ],
      },
    },
  },
}
