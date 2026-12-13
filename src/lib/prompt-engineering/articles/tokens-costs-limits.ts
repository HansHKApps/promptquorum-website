// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: tokens-costs-limits
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('tokens-costs-limits');

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'monthly',
      next_refresh_due: '2027-01-01',
      last_full_refresh: '2026-12-13',
      next_seo_review_due: '2027-01-01',
      current_models_mentioned: ['GPT-6.3 Astra', 'GPT-6.2 Sol', 'GPT-6 Luna', 'Claude Opus 5.5', 'Claude Sonnet 5.5', 'Claude Haiku 5.5', 'Gemini 4 Carbon', 'Gemini 3.8 Flash', 'Gemini 3.5 Flash-Lite', 'Llama 3.1 8B'],
      theme: 'Fundamentals', 
      designSkin: 'hub',
      heroImage: '/images/tokens-costs-limits-overview-hero-en.webp',
      title: 'Tokens, Costs & Limits: The Economics of AI Prompting in 2026',
      intro: 'Every AI API call is measured and billed in tokens — the unit that controls both what the model can process and how much you pay. Understanding tokens is the foundation of efficient, cost-effective prompting.',
      publishDate: '2026-03-22',
      dateModified: '2026-12-13',
      seoTitle: 'AI Prompting Costs & Token Limits Explained 2026',
      metaDescription: 'Every prompt uses tokens—the unit controlling AI costs and limits. Understand token counting, pricing for GPT-6/Claude/Gemini, and the local LLM option.',
      readTime: '13 min read',
      toc: [
        { label: 'What Is a Token?',              anchor: 'what-is-a-token' },
        { label: 'How Token Counting Works',       anchor: 'how-token-counting-works' },
        { label: 'Pricing Across Cloud Providers', anchor: 'pricing-across-cloud-providers' },
        { label: 'Rate Limits',                    anchor: 'rate-limits' },
        { label: 'How Prompt Design Controls Costs', anchor: 'how-prompt-design-controls-costs' },
        { label: 'How to Cut LLM API Costs in 5 Steps', anchor: 'how-to-cut-llm-api-costs-in-5-steps' },
        { label: 'Choosing the Right Model',       anchor: 'choosing-the-right-model' },
        { label: 'Local LLMs — Zero Cost Option',  anchor: 'local-llms-zero-cost-option' },
        { label: 'Regional Context',               anchor: 'regional-context' },
        { label: 'How PromptQuorum Helps',          anchor: 'how-promptquorum-helps-you-manage-token-costs' },
        { label: 'Token Cost Recipes',             anchor: 'token-cost-recipes' },
        { label: 'Common Mistakes',               anchor: 'common-mistakes' },
        { label: 'Related Reading',               anchor: 'related-reading' },
        { label: 'FAQ',                            anchor: 'faq' },
      ],
      educationalLevel: 'Beginner',
      primaryTerm: 'LLM Tokens',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Tokens, Costs & Limits: The Economics of AI Prompting in 2026',
        description: 'Learn how tokens control AI costs and limits. Understand pricing models, rate limits, and strategies to optimize spending across GPT-6, Claude, Gemini, and local models.',
        datePublished: '2026-03-22',
        dateModified: '2026-12-13',
        proficiencyLevel: 'Intermediate',
        url: 'https://www.promptquorum.com/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        image: buildOgImageObject(OG_SLUG, 'en'),
        keywords: ['tokens', 'API costs', 'rate limits', 'prompt engineering', 'GPT-6', 'Claude', 'Gemini', 'cost optimization', 'local LLMs'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        mentions: [
          { '@type': 'Thing', name: 'OpenAI GPT-6.2 Sol' },
          { '@type': 'Thing', name: 'Anthropic Claude Opus 5.5' },
          { '@type': 'Thing', name: 'Google Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Google Gemini 3.5 Flash-Lite' },
          { '@type': 'Thing', name: 'PromptQuorum' },
          { '@type': 'Thing', name: 'Ollama' },
          { '@type': 'Thing', name: 'LM Studio' },
        ],
        about: [
          { '@type': 'Thing', name: 'AI token pricing' },
          { '@type': 'Thing', name: 'LLM API cost' },
          { '@type': 'Thing', name: 'Token counting' },
          { '@type': 'Thing', name: 'Rate limits' },
          { '@type': 'Thing', name: 'AI cost optimization' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] },
      },
      supplementalSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'AI Model Pricing Comparison 2026',
        'description': 'Input and output token costs for major AI models, list prices as of 2026-12-13',
        'numberOfItems': 7,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'OpenAI GPT-6.2 Sol', 'description': 'Input: $2.00/1M tokens. Output: $10.00/1M tokens.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Anthropic Claude Opus 5.5', 'description': 'Input: $4.00/1M tokens. Output: $20.00/1M tokens.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Google Gemini 4 Carbon', 'description': 'Input: $4.00/1M tokens. Output: $20.00/1M tokens.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'OpenAI GPT-6 Luna', 'description': 'Input: $0.10/1M tokens. Output: $0.50/1M tokens. 20x cheaper than GPT-6.2 Sol.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Anthropic Claude Haiku 5.5', 'description': 'Input: from $0.10/1M tokens. Output: from $0.50/1M tokens.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'Google Gemini 3.8 Flash', 'description': 'Input: $0.75/1M tokens. Output: $3.75/1M tokens.' },
          { '@type': 'ListItem', 'position': 7, 'name': 'Google Gemini 3.5 Flash-Lite', 'description': 'Input: $0.30/1M tokens. Output: $2.50/1M tokens.' }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'AI Model Selection by Task Type — Cost Optimization Guide',
        description: 'Which AI model to use for each task type to minimize API cost without sacrificing output quality, as of 2026.',
        url: 'https://www.promptquorum.com/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Simple classification or yes/no tasks',
            description: 'Use GPT-6 Luna or Gemini 3.5 Flash-Lite — 4–20× cheaper per token than GPT-6.2 Sol. Claude Haiku 5.5 is 20× cheaper. Test accuracy on your own examples.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Short factual Q&A',
            description: 'Use GPT-6 Luna or Claude Haiku 5.5 — 4–20× cheaper than frontier models. Suitable for lookup tasks, single-answer questions, and entity extraction.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Complex analysis or code generation',
            description: 'Use GPT-6.2 Sol or Claude Opus 5.5 — frontier capability required for multi-step reasoning, debugging, and technical synthesis.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Long-form creative writing',
            description: 'Use Claude Opus 5.5 or GPT-6.2 Sol — both excel at sustained narrative quality and style consistency across long outputs.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'High-volume private or automated workflows',
            description: 'Use a local model via Ollama or LM Studio — zero per-token API cost. Requires VRAM investment; best for tasks where "good enough" quality is acceptable.',
          },
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html',
      gammaDescription: 'The slide deck below covers: token pricing, rate limits, model selection, and cost-cutting strategies. Download the PDF as an AI token economics reference card.',
      sections: {
        definition: {
          title: 'What Is a Token?',
          snippets: [
            { type: 'in-one-sentence', text: 'A token is the smallest unit of text a model processes — roughly three to four characters, or about three quarters of an English word — and you are billed for every token in and every token out.' },
            { type: 'in-plain-terms', text: 'Models do not read words, they read fragments. "ChatGPT" is two tokens, not one. That is why the same sentence costs more in German or Japanese than in English, and why a rambling prompt costs real money before the model has answered anything.' },
          ],
          content: [
            '**A token is the smallest unit of text an AI model processes, approximately 3–4 characters or ¾ of an English word.** In English text, "ChatGPT" counts as 2 tokens, and "Hello, how are you?" is roughly 5–6 tokens. Other languages often need more tokens for the same content, and each model tokenizes differently. You are billed for every token in your prompt (input) and every token the model outputs. Understanding tokens is fundamental to [what is prompt engineering](/prompt-engineering/what-is-prompt-engineering) — the practice of structuring your inputs to get reliable outputs.',
            'Models do not "think" in words or characters. Internally, they convert your text into token IDs and process those numerically. This is why tokenisation matters: a single character change can sometimes affect the token boundary, and a poorly organised prompt with redundant words can waste hundreds of tokens without improving output quality.',
            'In one sentence: a token is the smallest unit of text an AI model processes, approximately 3–4 characters or ¾ of an English word, and you are billed for every token in and every token out.'
          ]
        },
        tldr: {
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            'Tokens are the unit of AI cost and processing. Approximately 3–4 characters = 1 token in English; other languages require more tokens.',
            'You pay separately for input tokens and output tokens — output tokens typically cost 5–8× more. So long verbose outputs are where costs spike.',
            'Token counting includes system prompts, full conversation history, attached files, and images — not just your latest message.',
            'Rate limits (requests per minute, tokens per minute) exist to prevent abuse and ensure fair resource allocation. Free tiers have strict limits; paid tiers are much higher.',
            'Using the right model for the task reduces cost by 4–20×. GPT-6 Luna or Claude Haiku 5.5 can handle tasks that don\'t need GPT-6.2 Sol or Claude Opus 5.5.',
            'Local LLMs via Ollama or LM Studio have zero per-token API cost but require VRAM investment and have lower capabilities than frontier models.'
          ]
        },
        tokenCounting: {
          title: 'How Token Counting Works',
          content: '**Every element of your API call — system prompt, conversation history, new message, files, and the model\'s own output — consumes tokens from your quota.** This is why a conversation that started with a small message can suddenly become expensive after five turns of back-and-forth. You\'re paying for all of it, accumulated. Understanding the distinction between [system prompt and user prompt](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) is critical because both are billed on every call.',
          items: [
            '**System prompt:** Counted once per message. A 200-word system prompt = ~250 tokens on every API call.',
            '**Full conversation history:** Included on every request unless explicitly summarised or dropped. A 10-turn conversation with 500 tokens per turn = 5,000 tokens counted again on turn 11.',
            '**Your input message:** Counted as-is.',
            '**Attached files or images:** The cost depends on size. Anthropic documents about 1,300 tokens for a 1,000×1,000 px image (up to about 4,800 for large images on its newest models) and typically 1,500–3,000 tokens per PDF page.',
            '**Model output:** The generated response is counted in full at output token rates (usually 5–8× higher than input rates).',
            '**Worked example:** A 3-turn research conversation: System prompt (300 tokens) + User Q1 (150 tokens) + Model A1 (200 tokens) + User Q2 (200 tokens) + Model A2 (300 tokens) + User Q3 (100 tokens) = **1,250 tokens so far**. When you send Q3, you pay for the entire history again (1,250 tokens) plus the output of A3. A single "short" follow-up can cost as much as the entire prior conversation.'
          ]
        },
        pricing: {
          title: 'Pricing Across Cloud Providers',
          content: [
            'Prices vary widely with model capability. All figures below are public list prices in USD as of December 13, 2026. In this list, output tokens cost 5–8× more than input tokens, which is where costs add up fastest. The model choice is the biggest cost lever — see [how to pick between GPT-6, Claude, and Gemini](/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model).',
            'Gemini 3.8 Flash costs $0.75 / $3.75 until 31 December 2026 and $1.50 / $7.50 from 1 January 2027. Claude Haiku 5.5 costs $0.10 / $0.50 for prompts up to 100,000 tokens and $0.50 / $2.50 above that. The GPT rates apply to requests up to 272,000 input tokens. Gemini 4 Argon is deprecated: from 15 December 2026, Google routes its requests to Gemini 4 Carbon.', 'Check current rates: [OpenAI pricing](https://developers.openai.com/api/docs/pricing) · [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) · [Google pricing](https://aistudio.google.com/docs/pricing)', '**Three things change the bill beyond the list price.** Prompt caching: repeated input read from cache is much cheaper (GPT-6.2 Sol $0.10, Claude Opus 5.5 $0.20 per 1M tokens), while writing to the cache can cost extra. Batch processing: OpenAI and Anthropic list these models at half price for batch jobs. Reasoning: thinking tokens are billed as output. Each API response reports the tokens it used.'
          ],
          columns: ['Model', 'Input (per 1M tokens)', 'Output (per 1M tokens)'],
          rows: [
            { 'Model': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', 'Input (per 1M tokens)': '$2.00', 'Output (per 1M tokens)': '$10.00' },
            { 'Model': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Input (per 1M tokens)': '$4.00', 'Output (per 1M tokens)': '$20.00' },
            { 'Model': 'Google [Gemini 4 Carbon](https://gemini.google.com)', 'Input (per 1M tokens)': '$4.00', 'Output (per 1M tokens)': '$20.00' },
            { 'Model': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', 'Input (per 1M tokens)': '$0.10', 'Output (per 1M tokens)': '$0.50' },
            { 'Model': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', 'Input (per 1M tokens)': 'from $0.10', 'Output (per 1M tokens)': 'from $0.50' },
            { 'Model': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', 'Input (per 1M tokens)': '$0.75', 'Output (per 1M tokens)': '$3.75' },
            { 'Model': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Input (per 1M tokens)': '$0.30', 'Output (per 1M tokens)': '$2.50' }, { 'Model': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', 'Input (per 1M tokens)': '$2.00', 'Output (per 1M tokens)': '$10.00' }, { 'Model': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', 'Input (per 1M tokens)': '$8.00', 'Output (per 1M tokens)': '$40.00' },
          ],
          tableFormat: true
        },
        rateLimits: {
          title: 'Rate Limits',
          content: '**Rate limits are caps on how many requests you can make per minute (RPM), how many tokens you can process per minute (TPM), or how many tokens per day (TPD).** Providers impose limits to prevent abuse, ensure fair resource allocation across users, and create pricing tiers. Free-tier users face the strictest limits; paid tiers unlock much higher throughput.',
          items: [
            '**Requests per minute (RPM):** The number of API calls you can make in a 60-second window. Exceed this and requests are queued or rejected.',
            '**Tokens per minute (TPM):** The total token throughput. A single large prompt can consume your entire TPM quota in seconds.',
            '**Common scenarios where you hit limits:** Automated pipelines making rapid sequential calls (50+ per second), large batch-processing jobs, or free-tier users in burst situations.',
            '**Published examples:** OpenAI lists 5,000 requests and 1,000,000 tokens per minute for GPT Sol models on its Build tier. Anthropic lists 4,000 requests, 2,000,000 input tokens and 400,000 output tokens per minute for Claude Opus 5.5 on its Start tier. Google shows your Gemini limits in AI Studio. Check your account page, because limits differ by model and tier.',
            '**Workaround strategies:** Batch small tasks into larger requests (fewer API calls), add delays between requests, or upgrade to a higher-tier account.'
          ]
        },
        promptDesign: {
          title: 'How Prompt Design Controls Costs',
          content: [
            '**Why a shorter system prompt lowers cost:** Input tokens are billed on every call, so a 500-token system prompt costs more on each request than a 200-token one, whichever model you use. Remove instructions that do not change the output, and re-check quality on your own prompts after shortening. This aligns with [how to prompt for speed](/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — efficiency reduces both latency and cost.',
            '**Every unnecessary token in your prompt wastes money — and the costs accumulate faster because your entire prompt is reincluded on every API call in a conversation.** Trimming a 500-token system prompt to 300 tokens saves $0.0004 per call, but on 1,000 calls per day, that\'s $0.40/day or $146/year.'
          ],
          items: [
            '**Trim context aggressively:** Don\'t repeat what the model already knows. Instead of "The user asked X. I told them Y. Now they ask Z," just include Z.',
            '**Use explicit length constraints:** "Answer in 3 bullets." or "Maximum 100 words." forces brevity and prevents verbose outputs (which cost more).',
            '**Avoid padding in system prompts:** Every filler word costs money. "You are an expert assistant who helps users" is 10 tokens. "You are an expert assistant" is 6 tokens. Both convey the same meaning.',
            '**Example: Bloated vs Trimmed System Prompt:**',
            '[Bad Prompt] "You are a helpful AI assistant with extensive knowledge across many domains. You help users by providing detailed, comprehensive answers to their questions. Always be thorough and explain your reasoning step by step. Avoid being concise — users appreciate thorough explanations."',
            '[Good Prompt] "You are an expert assistant. Provide accurate, detailed answers. Explain your reasoning."',
            'Token difference: Bad = 55 tokens, Good = 13 tokens. On 100 calls per day: 42 × 100 × 30 days × ($2.00 per 1M input tokens) ≈ $0.25/month saved by just one trimmed prompt.'
          ]
        },
        howToStart: {
          title: 'How to Cut LLM API Costs in 5 Steps',
          numberedItems: [
            'Match model to task complexity: use GPT-6 Luna or Claude Haiku 5.5 for simple classification and Q&A — Luna is 20× cheaper than GPT-6.2 Sol, Haiku 5.5 is 20× cheaper',
            'Summarise conversation history every 5 turns: prevents full history re-billing on every call (a technique aligned with [chain-of-thought prompting](/prompt-engineering/chain-of-thought-prompting) — structure your reasoning upfront)',
            'Cap output length explicitly: "Answer in 3 bullets" or "Maximum 100 words" prevents verbose token-heavy responses',
            'Trim system prompts to essentials: remove filler phrases; every redundant word is re-billed on every API call',
            'Test local LLMs via Ollama for high-volume private workflows: zero per-token cost at the price of frontier model capability',
          ],
        },
        modelSelection: {
          title: 'Choosing the Right Model',
          content: '**Not every task requires OpenAI GPT-6.2 Sol or Anthropic Claude Opus.** Simple classification, factual Q&A, and many automated tasks often run well on cheaper models — and the cost difference is large.',
          columns: ['Task Type', 'Recommended Model', 'Cost vs GPT-6.2 Sol'],
          rows: [
            { 'Task Type': 'Simple classification / yes-no', 'Recommended Model': '[GPT-6 Luna](https://openai.com/chatgpt), or [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Cost vs GPT-6.2 Sol': '4–20× cheaper' },
            { 'Task Type': 'Short factual Q&A', 'Recommended Model': 'GPT-6 Luna or Claude Haiku 5.5', 'Cost vs GPT-6.2 Sol': '4–20× cheaper' },
            { 'Task Type': 'Complex analysis or code', 'Recommended Model': '[GPT-6.2 Sol](https://openai.com/chatgpt) or [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Cost vs GPT-6.2 Sol': 'baseline' },
            { 'Task Type': 'Long-form creative writing', 'Recommended Model': 'Claude Opus 5.5 or GPT-6.2 Sol', 'Cost vs GPT-6.2 Sol': 'baseline' },
            { 'Task Type': 'High-volume private workflows', 'Recommended Model': 'Local model via [Ollama](https://ollama.com/library/llama3.1)', 'Cost vs GPT-6.2 Sol': 'zero API cost' },
          ],
          tableFormat: true
        },
        localLLMs: {
          title: 'Local LLMs — Zero Cost Option',
          content: '**Local models via Ollama or LM Studio have zero per-token API cost — you only pay for the hardware (VRAM and electricity).** This makes them ideal for high-volume workflows, privacy-sensitive applications, and cost-critical pipelines. The trade-offs are capability (local models lag frontier models) and latency (running on consumer VRAM is slower). Understanding [context windows](/prompt-engineering/context-windows-explained-why-ai-forgets) is essential when planning local deployments — your VRAM limits the context window size you can support.',
          items: [
            '**Hardware costs:** The Llama 3.1 8B download in Ollama is 4.9 GB and fits a GPU with about 8 GB of VRAM; the 70B download is 43 GB. GPU memory is the limiting factor.',
            '**Capability trade-off:** Local models are excellent at classification, summarisation, and repetitive tasks. They struggle with multi-step reasoning, code generation, and creative writing compared to GPT-6.2 Sol or Claude Opus 5.5.',
            '**Latency trade-off:** Local speed depends on model size and your hardware; cloud speed depends on the network and provider load. Measure both with your own prompts.',
            '**When to use local:** High-volume automation (1,000+ calls/day), GDPR-sensitive data (EU users processing personal data under GDPR benefit from on-device processing with no external API calls), or cost-critical workflows where quality is "good enough."',
            '**When to use cloud:** Latency-sensitive applications, tasks requiring reasoning, or one-off analyses where API cost is negligible.'
          ]
        },
        regionalContext: {
          title: 'Regional Context',
          content: [
            '**EU / GDPR** If your prompts contain personal data and you send them to a cloud AI API, GDPR rules on processors (Article 28, data processing agreement) and, for transfers outside the EU, on international transfers can apply. That work is part of the cost of an API call and does not appear in price tables. This is general information, not legal advice.',
            'With a local model via Ollama, prompts are processed on your own hardware, so no AI provider receives them. Your other GDPR duties still apply. At high volume, local inference can be economically competitive despite the hardware cost.',
            'German organizations that work with BSI IT-Grundschutz can use API token logs when documenting data flows. Whether that is sufficient depends on your own assessment.',
            '**Japan** Japanese text is often split into more tokens than English text with the same meaning, but the difference depends on the model\'s tokenizer. Count your own Japanese samples with each model, including local models such as Qwen3, before you budget.',
            '**China** China\'s Data Security Law (数据安全法) and related rules can restrict sending business data abroad, so get legal advice before using a foreign cloud API. Local inference, for example with Qwen3 (Alibaba), keeps the data on your own servers.',
          ]
        },
        promptquorumHelps: {
          title: 'How PromptQuorum Helps You Manage Token Costs',
          content: [
            '**PromptQuorum uses two LLMs: a Backend LLM and a Frontend LLM (your chosen model that answers your prompt question).** The Backend LLM optimizes your prompt and runs Quorum consensus analysis across multiple Frontend models. Unlike single-model chat interfaces, PromptQuorum makes token usage visible and actionable.',
            '**Backend LLM tokens are always visible.** Frontend tokens visibility depends on how you access the model:',
            '- **Public interfaces** (Copilot, public Claude web chat): Frontend tokens NOT visible — only Backend tokens show.',
            '- **Local models** (LM Studio, Ollama): Frontend tokens ARE visible — runs on your hardware, PromptQuorum sees token usage directly.',
            '- **APIs** (OpenAI, Anthropic): It depends. With direct API integration, Frontend tokens visible. Via third-party endpoint or public interface, Frontend tokens NOT visible.',
            '**Match the model to the task:** Smaller models in a vendor\'s lineup are listed at much lower per-token prices than flagship models (see the vendors\' published price lists). For simple extraction and classification they are often sufficient, but results vary by task, so run a sample of your own prompts through both models before switching.'
          ]
        },
        recipes: {
          title: 'Token Cost Recipes',
          content: 'Use these templates as starting points for optimizing costs in specific workflows.',
          items: [
            '**"Quick lookup / yes-no task":** Use GPT-6 Luna or Gemini 3.5 Flash-Lite. Minimal system prompt (≤50 tokens). No conversation history. Constrain output to 1–2 sentences. Total cost per task: ~$0.00005–0.0005.',
            '**"Long research task (5–10 turns)":** Use Claude Opus 5.5. After every 5 turns, replace the history with a summary. Example: 20,000 input and 4,000 output tokens on Opus 5.5 cost about $0.16.',
            '**"Automated pipeline / batch processing":** Use GPT-6 Luna for filtering or classification (20× cheaper). Only escalate to GPT-6.2 Sol for final synthesis on borderline cases. Batch similar prompts to reuse context caching where the API supports it.',
            '**"Privacy-sensitive workflow":** Route to Ollama or LM Studio running locally. Manage context window: 4k–8k tokens for 8GB VRAM, 16k–32k for 16GB. Zero API costs. Accept slightly lower quality in exchange for keeping data on your own hardware.',
            '**"Comparing outputs across models":** Send one prompt to GPT-6.2 Sol, Claude Opus 5.5 and GPT-6 Luna, compare quality and cost, and pick the cheapest model that meets your bar. With 500 input and 500 output tokens per model, this costs under $0.02.'
          ]
        },
        mistakes: {
          title: 'Common Mistakes',
          content: 'Avoid these token-wasting patterns.',
          items: [
            '**Sending full conversation history on every call:** If a conversation is 5,000 tokens after 10 turns, you\'re paying 5,000 tokens again on turn 11 even though only 200 tokens are new. Solution: Summarise every 5 turns or use prompt caching if the API supports it.',
            '**Using a high-capability model for simple tasks:** Don\'t use GPT-6.2 Sol for "extract the date from this email." Use GPT-6 Luna. Cost difference: 20× on this task alone.',
            '**Not constraining output length:** A vague "tell me about X" prompt can return 500 tokens when "summarise in 50 words" returns 60 tokens. You pay 8× more for the verbose response.',
            '**Repeating long system prompts on every call:** If your system prompt is 500 tokens and you make 100 API calls, that\'s 50,000 wasted tokens if you\'re not reusing or caching it. Use system prompt templates or request-level caching.',
            '**Forgetting image tokens:** A 1,000×1,000 px image is about 1,300 tokens on Claude, and large images can reach about 4,800. Downscale images or crop to the relevant region before uploading.',
            '**Testing many variations at full price:** 20 variations cost about 20× one call. Test on a small sample, and use a batch API (half price at OpenAI and Anthropic) when results can wait.',
            '**Switching models mid-conversation:** Each API call resends the history, and a new model cannot use the old model\'s prompt cache, so the first call after a switch pays the uncached rate.'
          ]
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'What is a token in AI?',
              a: 'A token is the smallest unit of text an AI model processes — approximately 3–4 characters or ¾ of an English word. "ChatGPT" counts as 2 tokens. You are billed for every input token and every output token, with output tokens typically costing 5–8× more than input tokens.'
            },
            {
              q: 'How much does GPT-6.2 Sol cost per token?',
              a: 'GPT-6.2 Sol costs $2.00 per 1M input tokens and $10.00 per 1M output tokens. GPT-6 Luna costs $0.10 per 1M input and $0.50 per 1M output — ~20× cheaper for tasks that don\'t require full GPT-6.2 Sol capability.'
            },
            {
              q: 'How do rate limits work?',
              a: 'Rate limits cap requests per minute (RPM) and tokens per minute (TPM); they differ by provider, model and tier. Examples: OpenAI lists 5,000 RPM and 1,000,000 TPM for GPT Sol models on its Build tier; Anthropic lists 4,000 RPM and 2,000,000 input TPM for Claude Opus 5.5 on its Start tier. To stay below them, spread requests out, batch non-urgent work, or move to a higher tier.'
            },
            {
              q: 'How many tokens is a typical article or report?',
              a: 'A 1,000-word article is roughly 1,300 tokens in English. Anthropic documents 1,500–3,000 tokens per PDF page, so a 10-page PDF can reach 15,000–30,000 tokens there. A 1,000×1,000 px image is about 1,300 tokens on Claude. Other providers count differently.'
            },
            {
              q: 'Why is my API bill higher than expected even with short prompts?',
              a: 'Three common causes: (1) You are sending full conversation history on every call — summarise after 5 turns. (2) Your system prompt is long — trim to essentials. (3) You are using a powerful model for simple tasks — switch to GPT-6 Luna or Haiku for classification or short Q&A.'
            },
            {
              q: 'Does a longer system prompt always mean better output?',
              a: 'No. A well-crafted 100-token system prompt often outperforms a rambling 500-token prompt. Quality beats quantity. Specificity beats verbosity.'
            },
            {
              q: 'When should I use a local LLM instead of a cloud API?',
              a: 'Use local LLMs for: high-volume automation (1,000+ calls/day), GDPR-sensitive data where no personal data should leave your infrastructure, or cost-critical pipelines where quality is good enough. Use cloud APIs for: latency-sensitive applications, complex reasoning tasks, or one-off analyses where API cost is negligible.'
            },
            {
              q: 'How can I reduce my AI API token costs?',
              a: 'Seven strategies: trim system prompts, constrain output length, summarise conversation history every 5 turns, use cheaper models for simple tasks, avoid sending full conversation history, downscale images before uploading, and batch test calls rather than running them manually.'
            },
            {
              q: 'How many tokens does a typical AI prompt use?',
              a: 'There is no fixed number. As a rule of thumb for English, a short question is under 30 tokens, a paragraph about 100 and a prompt with examples a few hundred. System prompt, chat history and attached documents come on top and can reach thousands. The API response reports the exact count.'
            },
            {
              q: 'What does it mean when a prompt has 3,000 tokens?',
              a: '3,000 tokens is roughly 2,250 English words, about four to five pages. In a prompt this usually means a long system prompt, conversation history or an attached document.'
            },
            {
              q: 'How much does each AI prompt cost across different models?',
              a: 'Cost per prompt depends on prompt length and output. List prices per 1M tokens (input / output): GPT-6 Luna $0.10 / $0.50; Claude Haiku 5.5 from $0.10 / $0.50; Gemini 3.5 Flash-Lite $0.30 / $2.50; GPT-6.2 Sol $2.00 / $10.00; Claude Opus 5.5 $4.00 / $20.00.'
            },
            {
              q: 'How are AI prompt tokens calculated?',
              a: 'Tokens are calculated by breaking text into units of 3–4 characters (roughly ¾ of English words). System prompts, conversation history, images, attached files, and output all count. Most API providers show exact token count in responses. Shorter prompts and constrained output reduce token usage.'
            },
            {
              q: 'How many tokens is a 1,000-word prompt?',
              a: 'A 1,000-word prompt is roughly 1,300 tokens in English. Other languages often need more. The exact number depends on the words used and on the model\'s tokenizer.'
            },
            {
              q: 'Are token limits based on a single prompt or the entire conversation?',
              a: 'Token limits apply to the entire conversation history, including all system prompts, previous messages, retrieved documents, and the current prompt. Rate limits (tokens per minute) accumulate across all your API calls in that timeframe, not just one prompt.'
            },
            {
              q: 'How many prompts can you get from 1 million tokens?',
              a: 'With 1 million tokens: 2,000–6,667 prompts if each prompt averages 150–500 tokens. GPT-6 Luna prompts (~300 tokens) = ~3,333 prompts. GPT-6.2 Sol prompts (~500 tokens) = ~2,000 prompts. Actual count depends on prompt size and output length.'
            },
            {
              q: 'Does prompt optimization reduce API costs significantly?',
              a: 'Yes, if the prompt is reused often. Trimming 500 tokens to 300 saves $0.0004 per call on GPT-6.2 Sol, or $146 a year at 1,000 calls per day. Output limits and model choice matter more: GPT-6 Luna costs 20× less per token than GPT-6.2 Sol.'
            }, { 'q': 'How much does one AI token cost?', 'a': 'APIs price tokens per million. At $2.00 per 1M input tokens (GPT-6.2 Sol), 1,000 tokens cost $0.002. At $0.10 (GPT-6 Luna), 1,000 tokens cost $0.0001. Output tokens cost more.' }, { 'q': 'Do longer prompts use more tokens and cost more?', 'a': 'Yes. Input is billed per token, so a prompt twice as long costs about twice as much in input, on every call. Phrasing matters too: filler and repeated context add tokens. The length of the reply often matters even more, because output costs more per token.' }, { 'q': 'What does a limit of 6,000 tokens per minute mean?', 'a': 'Your account can push about 6,000 tokens per minute through that model. Two requests of 3,000 tokens use it up, and further calls get an error (HTTP 429) until capacity returns. Shorten prompts, set a realistic maximum output length and spread requests out.' }, { 'q': 'Do different models count tokens differently?', 'a': 'Yes. Each model family has its own tokenizer. Anthropic states that Claude 4.7 and later models produce about 30% more tokens for the same text than earlier Claude models. Compare cost per completed task, not only price per token.' }, { 'q': 'Which AI model has the lowest price per token?', 'a': 'Of the models in the table above, GPT-6 Luna and Claude Haiku 5.5 (prompts up to 100,000 tokens) have the lowest list price: $0.10 input and $0.50 output per 1M tokens. Local models have no per-token fee but need hardware and power. PromptQuorum has not tested which model needs the fewest tokens for your task.' }, { 'q': 'How should I price an AI product when token cost per request is unpredictable?', 'a': 'Billing per token follows your API cost closely. Billing per request or per result is easier for customers but leaves the variation with you. Measure usage on real requests, price from a high percentile instead of the average, cap output length and set usage limits. There is no standard margin on token cost.' }, { 'q': 'What is ChatGPT\'s token limit?', 'a': 'OpenAI\'s [pricing page](https://chatgpt.com/pricing) lists context windows by plan: Instant models have 27K tokens on Free, 54K on Go and Plus and 128K on Pro; reasoning models have 256K on Go and Plus and 400K on Pro. Part of the window is reserved for system instructions. In the API, GPT-6.2 Sol has a 1,050,000-token context window.' },          ]
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            '[How LLMs Actually Work](/prompt-engineering/how-llms-actually-work) — tokenization, context windows, and inference parameters that drive these costs',
            '[System Prompt vs User Prompt](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — how system prompt length directly affects token cost on every API call',
            '[Context Windows Explained](/prompt-engineering/context-windows-explained-why-ai-forgets) — the "lost in the middle" problem and how context window size affects cost and quality',
            '[How to Install Ollama](/local-llms/how-to-install-ollama) — set up zero-cost local inference for high-volume or privacy-sensitive workflows',
            '[LLM Quantization Explained](/local-llms/llm-quantization-explained) — RAM requirements for local models that replace cloud API costs',
            '[Best Local LLMs 2026](/local-llms/best-local-llms-2026) — which local models can replace cloud APIs for specific task types'
          ]
        },
        sources: {
          title: 'Sources & Further Reading',
          items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)']
        }
      }
    },
    de: { theme: 'Fundamentals', 
      designSkin: 'hub',
      heroImage: '/images/tokens-costs-limits-overview-hero-de.webp', title: 'Token, Kosten & Limits: Die Ökonomie des KI-Prompting', seoTitle: 'KI-Prompting: Kosten & Token-Limits erklärt 2026', metaDescription: 'Jeder Prompt verbraucht Tokens – die Einheit für KI-Kosten und Limits. Token-Zählung, Preise für GPT-6, Claude und Gemini sowie die lokale LLM-Option.', intro: 'Jeder AI-API-Aufruf wird in Tokens gemessen und abgerechnet — die Einheit, die sowohl bestimmt, was das Modell verarbeiten kann, als auch wie viel Sie zahlen. Das Verständnis von Tokens ist die Grundlage für effizientes und kostengünstiges Prompt Engineering.', publishDate: '2026-03-22', readTime: '13 min Lesedauer', primaryTerm: 'LLM-Tokens',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'KI-Modellauswahl nach Aufgabentyp — Leitfaden zur Kostenoptimierung',
        description: 'Welches KI-Modell für welchen Aufgabentyp verwendet werden sollte, um API-Kosten zu minimieren, ohne die Ausgabequalität zu beeinträchtigen (Stand 2026).',
        url: 'https://www.promptquorum.com/de/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Einfache Klassifizierung oder Ja/Nein-Aufgaben',
            description: 'Nutzen Sie GPT-6 Luna oder Gemini 3.5 Flash-Lite – pro Token 4- bis 20-mal günstiger als GPT-6.2 Sol. Claude Haiku 5.5 ist 20-mal günstiger. Prüfen Sie die Genauigkeit an eigenen Beispielen.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Kurze faktische Fragen und Antworten',
            description: 'Verwenden Sie GPT-6 Luna oder Claude Haiku 5.5 — 4–20× günstiger als Frontier-Modelle. Geeignet für Nachschlageaufgaben, Einzelantwortfragen und Entitätsextraktion.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Komplexe Analyse oder Codegenerierung',
            description: 'Verwenden Sie GPT-6.2 Sol oder Claude Opus 5.5 — Frontier-Fähigkeiten sind für mehrstufiges Schlussfolgern, Debugging und technische Synthese erforderlich.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Langform-Kreativtexte',
            description: 'Verwenden Sie Claude Opus 5.5 oder GPT-6.2 Sol — beide zeichnen sich durch anhaltende Erzählqualität und Stilkonsistenz bei langen Ausgaben aus.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Hochvolumige private oder automatisierte Workflows',
            description: 'Verwenden Sie ein lokales Modell über Ollama oder LM Studio — keine API-Kosten pro Token. Erfordert Investitionen in VRAM; am besten für Aufgaben geeignet, bei denen „ausreichend gute" Qualität akzeptabel ist.',
          }
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html', gammaDescription: 'Das Slide-Deck zeigt: Token-Preise, Rate-Limits, Modellauswahl und Kostenreduktion. PDF als KI-Token-Referenzkarte herunterladen.', sections: { definition: { title: 'Was ist ein Token?', content: [ '**Ein Token ist die kleinste Texteinheit, die ein KI-Modell verarbeitet — etwa 3–4 Zeichen oder ¾ eines englischen Wortes.** Im Englischen zählt „ChatGPT" als 2 Tokens, und „Hallo, wie geht es dir?" sind etwa 5–6 Tokens. Andere Sprachen benötigen für denselben Inhalt oft mehr Tokens, und jedes Modell zerlegt Text anders. Sie werden für jeden Token in Ihrem Prompt (Input) und für jeden Token berechnet, den das Modell ausgibt. Das Verständnis von Tokens ist grundlegend für [was Prompt Engineering ist](/prompt-engineering/what-is-prompt-engineering) — die Praxis, Ihre Eingaben so zu strukturieren, dass Sie zuverlässige Ausgaben erhalten.', 'Modelle „denken" nicht in Wörtern oder Zeichen. Intern konvertieren sie Ihren Text in Token-IDs und verarbeiten diese numerisch. Aus diesem Grund ist Tokenisierung wichtig: Eine einzelne Zeichenänderung kann manchmal die Token-Grenze beeinflussen, und ein schlecht organisierter Prompt mit redundanten Wörtern kann hunderte Tokens verschwenden, ohne die Ausgabequalität zu verbessern.', 'In einem Satz: Ein Token ist die kleinste Texteinheit, die ein KI-Modell verarbeitet — etwa 3–4 Zeichen oder ¾ eines englischen Wortes — und Sie werden für jeden Token ein und jeden Token aus abgerechnet.' ] }, tldr: { title: 'Wichtigste Erkenntnisse', isTldr: true, items: [ 'Tokens sind die Einheit für KI-Kosten und Verarbeitung. Etwa 3–4 Zeichen = 1 Token im Englischen; andere Sprachen benötigen mehr Tokens.', 'Sie zahlen getrennt für Input- und Output-Tokens — Output-Tokens kosten typischerweise 5–8× mehr. Lange ausführliche Ausgaben sind der Ort, wo die Kosten explodieren.', 'Die Token-Zählung umfasst System-Prompts, vollständige Konversationsverlauf, angehängte Dateien und Bilder — nicht nur Ihre letzte Nachricht.', 'Rate Limits (Anfragen pro Minute, Tokens pro Minute) existieren, um Missbrauch zu verhindern und faire Ressourcenzuteilung zu gewährleisten. Kostenlose Tarife haben strenge Limits; bezahlte Tarife sind viel höher.', 'Die Verwendung des richtigen Modells für die Aufgabe reduziert die Kosten um 4–20×. GPT-6 Luna oder Claude Haiku 5.5 können Aufgaben bewältigen, die GPT-6.2 Sol oder Claude Opus 5.5 nicht benötigen.', 'Lokale LLMs über Ollama oder LM Studio haben null API-Kosten pro Token, benötigen aber VRAM-Investitionen und haben niedrigere Fähigkeiten als Frontier-Modelle.' ] }, tokenCounting: { title: 'So funktioniert die Token-Zählung in der Praxis', content: '**Jedes Element Ihres API-Aufrufs — System-Prompt, Konversationsverlauf, neue Nachricht, Dateien und die eigene Ausgabe des Modells — verbraucht Tokens aus Ihrem Kontingent.** Dies ist, warum ein Gespräch, das mit einer kleinen Nachricht begann, nach fünf Hin-und-Her-Zügen plötzlich teuer werden kann. Sie zahlen für alles, akkumuliert. Das Verständnis des Unterschieds zwischen [System-Prompt und User-Prompt](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) ist kritisch, da beide bei jedem Aufruf abgerechnet werden.', items: [ '**System-Prompt:** Wird einmal pro Nachricht gezählt. Ein 200-Wort-System-Prompt = ~250 Tokens bei jedem API-Aufruf.', '**Vollständiger Konversationsverlauf:** Enthalten bei jeder Anfrage, es sei denn, er wurde explizit zusammengefasst oder gelöscht. Ein 10-Zug-Gespräch mit 500 Tokens pro Zug = 5.000 Tokens erneut im 11. Zug gezählt.', '**Ihre Input-Nachricht:** Wird wie vorhanden gezählt.', '**Angehängte Dateien oder Bilder:** Die Kosten hängen von der Größe ab. Anthropic nennt etwa 1.300 Tokens für ein Bild mit 1.000×1.000 px (bei großen Bildern auf den neuesten Modellen bis etwa 4.800) und typischerweise 1.500–3.000 Tokens pro PDF-Seite.', '**Modellausgabe:** Die generierte Antwort wird vollständig zu Output-Token-Raten gezählt (typischerweise 5–8× höher als Input-Raten).', '**Durchgearbeitetes Beispiel:** Ein 3-Zug-Forschungsgespräch: System-Prompt (300 Tokens) + Benutzer F1 (150 Tokens) + Modell A1 (200 Tokens) + Benutzer F2 (200 Tokens) + Modell A2 (300 Tokens) + Benutzer F3 (100 Tokens) = **1.250 Tokens bisher**. Wenn Sie F3 senden, bezahlen Sie für den gesamten Verlauf erneut (1.250 Tokens) plus die Ausgabe von A3. Eine einzelne „kurze" Nachverfolgung kann so viel kosten wie das gesamte vorherige Gespräch.' ] }, pricing: { title: 'Preise bei Cloud-Anbietern', content: [ 'Die Preise hängen stark von der Modellleistung ab. Alle Angaben unten sind öffentliche Listenpreise in US-Dollar, Stand 13. Dezember 2026. In dieser Liste kosten Output-Tokens das 5- bis 8-Fache der Input-Tokens – dort summieren sich die Kosten am schnellsten. Die Modellwahl ist der größte Kostenhebel – siehe [wie Sie zwischen GPT-6, Claude und Gemini wählen](/de/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model).', 'Gemini 3.8 Flash kostet bis zum 31. Dezember 2026 $0,75 / $3,75 und ab dem 1. Januar 2027 $1,50 / $7,50. Claude Haiku 5.5 kostet bei Prompts bis 100.000 Tokens $0,10 / $0,50, darüber $0,50 / $2,50. Die GPT-Preise gelten für Anfragen bis 272.000 Input-Tokens. Gemini 4 Argon ist abgekündigt: Ab dem 15. Dezember 2026 leitet Google die Anfragen an Gemini 4 Carbon weiter.', 'Aktuelle Preise prüfen: [OpenAI-Preise](https://developers.openai.com/api/docs/pricing) · [Anthropic-Preise](https://platform.claude.com/docs/en/about-claude/pricing) · [Google-Preise](https://aistudio.google.com/docs/pricing)', '**Drei Dinge verändern die Rechnung über den Listenpreis hinaus.** Prompt-Caching: Wiederholter Input aus dem Cache ist viel günstiger (GPT-6.2 Sol $0,10, Claude Opus 5.5 $0,20 pro 1M Tokens), das Schreiben in den Cache kann extra kosten. Batch-Verarbeitung: OpenAI und Anthropic berechnen für diese Modelle im Batch den halben Preis. Reasoning: Denk-Tokens werden als Output berechnet. Jede API-Antwort nennt die verbrauchten Tokens.' ], columns: [ 'Modell', 'Input (pro 1M Tokens)', 'Output (pro 1M Tokens)' ], rows: [ { 'Modell': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', 'Input (pro 1M Tokens)': '$2.00', 'Output (pro 1M Tokens)': '$10.00' }, { 'Modell': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Input (pro 1M Tokens)': '$4.00', 'Output (pro 1M Tokens)': '$20.00' }, { 'Modell': 'Google [Gemini 4 Carbon](https://gemini.google.com)', 'Input (pro 1M Tokens)': '$4.00', 'Output (pro 1M Tokens)': '$20.00' }, { 'Modell': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', 'Input (pro 1M Tokens)': '$0.10', 'Output (pro 1M Tokens)': '$0.50' }, { 'Modell': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', 'Input (pro 1M Tokens)': 'ab $0.10', 'Output (pro 1M Tokens)': 'ab $0.50' }, { 'Modell': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', 'Input (pro 1M Tokens)': '$0.75', 'Output (pro 1M Tokens)': '$3.75' }, { 'Modell': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Input (pro 1M Tokens)': '$0.30', 'Output (pro 1M Tokens)': '$2.50' }, { 'Modell': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', 'Input (pro 1M Tokens)': '$2.00', 'Output (pro 1M Tokens)': '$10.00' }, { 'Modell': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', 'Input (pro 1M Tokens)': '$8.00', 'Output (pro 1M Tokens)': '$40.00' } ], tableFormat: true }, rateLimits: { title: 'Rate Limits', content: '**Rate Limits sind Grenzen für die Anzahl der Anfragen, die Sie pro Minute (RPM) stellen können, wie viele Tokens Sie pro Minute (TPM) verarbeiten können, oder wie viele Tokens pro Tag (TPD).** Anbieter setzen Limits, um Missbrauch zu verhindern, faire Ressourcenzuteilung zwischen Benutzern zu gewährleisten und Preisstufen zu erstellen. Kostenlose Benutzer sehen die strengsten Limits; bezahlte Tarife ermöglichen viel höheren Durchsatz.', items: [ '**Anfragen pro Minute (RPM):** Die Anzahl der API-Aufrufe, die Sie in einem 60-Sekunden-Fenster stellen können. Wenn Sie dies überschreiten, werden Anfragen in Warteschlange gestellt oder abgelehnt.', '**Tokens pro Minute (TPM):** Der gesamte Token-Durchsatz. Ein einzelner großer Prompt kann Ihr gesamtes TPM-Kontingent in Sekunden verbrauchen.', '**Häufige Szenarien, in denen Sie Limits treffen:** Automatisierte Pipelines mit schnellen sequenziellen Aufrufen (50+ pro Sekunde), große Batch-Processing-Jobs oder kostenlose Benutzer in Burst-Situationen.', '**Veröffentlichte Beispiele:** OpenAI nennt für GPT-Sol-Modelle in der Stufe Build 5.000 Anfragen und 1.000.000 Tokens pro Minute. Anthropic nennt für Claude Opus 5.5 in der Stufe Start 4.000 Anfragen, 2.000.000 Input- und 400.000 Output-Tokens pro Minute. Google zeigt Ihre Gemini-Limits im AI Studio an. Prüfen Sie Ihre Kontoseite, denn die Limits unterscheiden sich je nach Modell und Stufe.', '**Workaround-Strategien:** Fassen Sie kleine Aufgaben in größere Anfragen zusammen (weniger API-Aufrufe), fügen Sie Verzögerungen zwischen Anfragen hinzu oder aktualisieren Sie auf ein höher gestaffeltes Konto.' ] }, promptDesign: { title: 'Wie Prompt-Design die Kosten steuert', content: [ '**Warum ein kürzerer System-Prompt die Kosten senkt:** Eingabe-Tokens werden bei jedem Aufruf abgerechnet, daher kostet ein System-Prompt mit 500 Tokens bei jeder Anfrage mehr als einer mit 200 Tokens, unabhängig vom Modell. Streichen Sie Anweisungen, die das Ergebnis nicht verändern, und prüfen Sie nach dem Kürzen die Qualität anhand Ihrer eigenen Prompts. Dies stimmt überein mit [wie man für Geschwindigkeit promptet](/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — Effizienz reduziert sowohl Latenz als auch Kosten.', '**Jedes unnötige Token in Ihrem Prompt verschwendet Geld — und die Kosten summieren sich schneller, da Ihr gesamter Prompt bei jedem API-Aufruf in einem Gespräch erneut enthalten ist.** Das Kürzen eines 500-Token-System-Prompts auf 300 Tokens spart $0.0004 pro Aufruf, aber bei 1.000 Aufrufen pro Tag sind das $0.40/Tag oder $146/Jahr.' ], items: [ '**Kontext aggressiv trimmen:** Wiederholen Sie nicht, was das Modell bereits weiß. Anstatt „Der Benutzer hat X gefragt. Ich habe ihm Y erzählt. Jetzt fragt er Z" einfach Z einfügen.', '**Verwenden Sie explizite Längenbeschränkungen:** „Antwort in 3 Stichpunkten" oder „Maximum 100 Wörter" erzwingt Kürze und verhindert ausführliche Ausgaben (die mehr kosten).', '**Vermeiden Sie Polsterung in System-Prompts:** Jedes Füllwort kostet Geld. „Sie sind ein hilfreicher KI-Assistent, der Benutzern hilft" sind 10 Tokens. „Sie sind ein hilfreicher KI-Assistent" sind 6 Tokens. Beide vermitteln dieselbe Bedeutung.', '**Beispiel: Aufgeblähter vs. gekürzter System-Prompt:**', '[Schlechter Prompt] „Sie sind ein hilfreicher KI-Assistent mit umfangreichem Wissen über viele Bereiche. Sie helfen Benutzern, indem Sie detaillierte, umfassende Antworten auf ihre Fragen geben. Seien Sie gründlich und erklären Sie Ihr Denken Schritt für Schritt. Vermeiden Sie, prägnant zu sein — Benutzer schätzen gründliche Erklärungen."', '[Guter Prompt] „Sie sind ein hilfreicher KI-Assistent. Geben Sie genaue, detaillierte Antworten. Erklären Sie Ihr Denken."', 'Token-Differenz: Schlecht = 55 Tokens, Gut = 13 Tokens. Bei 100 Aufrufen pro Tag: 42 × 100 × 30 Tage × ($2,00 pro 1M Input-Tokens) ≈ $0.25/Monat gespart durch nur einen gekürzten Prompt.' ] }, howToStart: { title: 'Wie man LLM-API-Kosten in 5 Schritten senkt', numberedItems: [ 'Ordnen Sie das Modell der Task-Komplexität zu: Verwenden Sie GPT-6 Luna oder Claude Haiku 5.5 für einfache Klassifizierung und Q&A — Luna ist 20× günstiger als GPT-6.2 Sol, Haiku 5.5 ist 20× günstiger', 'Fassen Sie den Konversationsverlauf alle 5 Züge zusammen: Verhindert, dass die gesamte Historie bei jedem Aufruf neu abgerechnet wird (eine Technik, die sich an [Chain-of-Thought-Prompting](/prompt-engineering/chain-of-thought-prompting) anlehnt — strukturieren Sie Ihr Denken von vorne herein)', 'Begrenzen Sie die Ausgabelänge explizit: „Antwort in 3 Stichpunkten" oder „Maximal 100 Wörter" verhindert ausführliche, token-schwere Antworten', 'Kürzen Sie System-Prompts auf das Wesentliche: Entfernen Sie Füllphrasen; jedes redundante Wort wird bei jedem API-Aufruf erneut abgerechnet', 'Testen Sie lokale LLMs über Ollama für hochvolumige private Workflows: Null API-Kosten pro Token zum Preis der Frontier-Modell-Leistung' ] }, modelSelection: { title: 'Das richtige Modell für die richtige Aufgabe wählen', content: '**Nicht jede Aufgabe erfordert OpenAI GPT-6.2 Sol oder Anthropic Claude Opus.** Einfache Klassifizierung, faktische Q&A und viele automatisierte Aufgaben funktionieren oft gut auf günstigeren Modellen — und der Kostenunterschied ist groß.', columns: [ 'Aufgabentyp', 'Empfohlenes Modell', 'Kosten vs GPT-6.2 Sol' ], rows: [ { 'Aufgabentyp': 'Einfache Klassifizierung / Ja-Nein', 'Empfohlenes Modell': '[GPT-6 Luna](https://openai.com/chatgpt) oder [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Kosten vs GPT-6.2 Sol': '4–20× günstiger' }, { 'Aufgabentyp': 'Kurze faktische Q&A', 'Empfohlenes Modell': 'GPT-6 Luna oder Claude Haiku 5.5', 'Kosten vs GPT-6.2 Sol': '4–20× günstiger' }, { 'Aufgabentyp': 'Komplexe Analyse oder Code', 'Empfohlenes Modell': '[GPT-6.2 Sol](https://openai.com/chatgpt) oder [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Kosten vs GPT-6.2 Sol': 'Basis' }, { 'Aufgabentyp': 'Langformatige kreative Schrift', 'Empfohlenes Modell': 'Claude Opus 5.5 oder GPT-6.2 Sol', 'Kosten vs GPT-6.2 Sol': 'Basis' }, { 'Aufgabentyp': 'Hochvolumige private Workflows', 'Empfohlenes Modell': 'Lokales Modell über [Ollama](https://ollama.com/library/llama3.1)', 'Kosten vs GPT-6.2 Sol': 'Null API-Kosten' } ], tableFormat: true }, localLLMs: { title: 'Lokale LLMs — die Null-Kosten-Option', content: '**Lokale Modelle über Ollama oder LM Studio haben null API-Kosten pro Token — Sie zahlen nur für die Hardware (VRAM und Elektrizität).** Dies macht sie ideal für hochvolumige Workflows, datenschutzempfindliche Anwendungen und kostenkritische Pipelines. Die Trade-offs sind Leistung (lokale Modelle hinken Frontier-Modellen hinterher) und Latenz (das Ausführen auf Consumer-VRAM ist langsamer). Das Verständnis von [Kontextfenstern](/prompt-engineering/context-windows-explained-why-ai-forgets) ist essentiell bei der Planung lokaler Bereitstellungen — Ihr VRAM begrenzt die Kontextfenstergröße, die Sie unterstützen können.', items: [ '**Hardware-Kosten:** Der Download von Llama 3.1 8B in Ollama ist 4,9 GB groß und passt auf eine GPU mit etwa 8 GB VRAM; die 70B-Variante umfasst 43 GB. Der GPU-Speicher ist der begrenzende Faktor.', '**Leistungs-Trade-off:** Lokale Modelle sind hervorragend bei Klassifizierung, Zusammenfassung und repetitiven Aufgaben. Sie haben Schwierigkeiten mit mehrstufigem Denken, Code-Generierung und kreativem Schreiben im Vergleich zu GPT-6.2 Sol oder Claude Opus 5.5.', '**Abwägung bei der Latenz:** Lokal hängt das Tempo von Modellgröße und Hardware ab, in der Cloud von Netzwerk und Auslastung des Anbieters. Messen Sie beides mit Ihren eigenen Prompts.', '**Wann lokale verwenden:** Hochvolumige Automation (1.000+ Aufrufe/Tag), GDPR-empfindliche Daten (EU-Benutzer, die personenbezogene Daten unter GDPR verarbeiten, profitieren von der lokalen Verarbeitung ohne externe API-Aufrufe), oder kostenkritische Workflows, wo die Qualität „gut genug" ist.', '**Wann Cloud verwenden:** Latenzempfindliche Anwendungen, Aufgaben, die Denken erfordern, oder einmalige Analysen, wo API-Kosten vernachlässigbar sind.' ] }, regionalContext: { title: 'Regionaler Kontext', content: [ '**EU / DSGVO** Enthalten Ihre Prompts personenbezogene Daten und senden Sie diese an eine Cloud-KI-API, können die DSGVO-Regeln zur Auftragsverarbeitung (Artikel 28, Vertrag) und bei Übermittlungen außerhalb der EU die Regeln für Drittlandtransfers greifen. Dieser Aufwand gehört zu den Kosten eines API-Aufrufs und steht in keiner Preistabelle. Dies ist eine allgemeine Information, keine Rechtsberatung.', 'Mit einem lokalen Modell über Ollama werden die Prompts auf Ihrer eigenen Hardware verarbeitet, sodass kein KI-Anbieter sie erhält. Ihre übrigen DSGVO-Pflichten bleiben bestehen. Bei hohem Volumen kann lokale Inferenz trotz der Hardwarekosten wirtschaftlich konkurrenzfähig sein.', 'Deutsche Organisationen, die mit dem BSI IT-Grundschutz arbeiten, können Token-Protokolle der API bei der Dokumentation von Datenflüssen nutzen. Ob das ausreicht, müssen Sie selbst bewerten.', '**Japan** Japanischer Text wird oft in mehr Tokens zerlegt als englischer Text gleichen Inhalts; wie groß der Unterschied ist, hängt vom Tokenizer des Modells ab. Zählen Sie vor der Budgetplanung eigene japanische Beispiele mit jedem Modell, auch mit lokalen wie Qwen3.', '**China** Chinas Datensicherheitsgesetz (数据安全法) und verwandte Regeln können die Übermittlung von Geschäftsdaten ins Ausland einschränken; holen Sie vor der Nutzung einer ausländischen Cloud-API Rechtsrat ein. Lokale Inferenz, etwa mit Qwen3 (Alibaba), belässt die Daten auf Ihren Servern.' ] }, promptquorumHelps: { title: 'Wie PromptQuorum Ihnen hilft, Token-Kosten zu verwalten', content: [ '**PromptQuorum verwendet zwei LLMs: ein Backend-LLM und ein Frontend-LLM (Ihr ausgewähltes Modell, das Ihre Prompt-Frage beantwortet).** Das Backend-LLM optimiert Ihren Prompt und führt Quorum-Konsensusanalyse über mehrere Frontend-Modelle durch. Anders als Single-Model-Chat-Schnittstellen macht PromptQuorum die Token-Nutzung sichtbar und umsetzbar.', '**Backend-LLM-Tokens sind immer sichtbar.** Frontend-Token-Sichtbarkeit hängt davon ab, wie Sie auf das Modell zugreifen:', '- **Öffentliche Schnittstellen** (Copilot, öffentlicher Claude-Web-Chat): Frontend-Tokens NICHT sichtbar — nur Backend-Tokens zeigen.', '- **Lokale Modelle** (LM Studio, Ollama): Frontend-Tokens SIND sichtbar — läuft auf Ihrer Hardware, PromptQuorum sieht Token-Nutzung direkt.', '- **APIs** (OpenAI, Anthropic): Es kommt darauf an. Mit direkter API-Integration sind Frontend-Tokens sichtbar. Über Drittanbieter-Endpunkt oder öffentliche Schnittstelle sind Frontend-Tokens NICHT sichtbar.', '**Modell passend zur Aufgabe wählen:** Kleinere Modelle im Angebot eines Anbieters sind pro Token deutlich günstiger gelistet als Flaggschiff-Modelle (siehe die veröffentlichten Preislisten der Anbieter). Für einfache Extraktions- und Klassifizierungsaufgaben reichen sie oft aus, die Ergebnisse unterscheiden sich jedoch je nach Aufgabe. Testen Sie daher vor dem Wechsel eine Stichprobe Ihrer eigenen Prompts mit beiden Modellen.' ] }, recipes: { title: 'Token-Kosten-Rezepte — Allgemeine Szenarien', content: 'Verwenden Sie diese Vorlagen als Ausgangspunkte zur Kostenoptimierung in spezifischen Workflows.', items: [ '**„Schnelle Suche / Ja-Nein-Aufgabe":** Verwenden Sie GPT-6 Luna oder Gemini 3.5 Flash-Lite. Minimaler System-Prompt (≤50 Tokens). Kein Konversationsverlauf. Ausgabe auf 1–2 Sätze begrenzen. Kosten pro Aufgabe: ~$0.00005–0.0005.', '**„Lange Rechercheaufgabe (5–10 Runden)":** Nutzen Sie Claude Opus 5.5. Ersetzen Sie nach jeweils 5 Runden den Verlauf durch eine Zusammenfassung. Beispiel: 20.000 Input- und 4.000 Output-Tokens kosten auf Opus 5.5 etwa $0,16.', '**„Automatisierte Pipeline / Batch-Verarbeitung":** Verwenden Sie GPT-6 Luna zum Filtern oder Klassifizieren (20× günstiger). Eskalieren Sie nur auf GPT-6.2 Sol für endgültige Synthese bei Grenzfällen. Batch ähnliche Prompts, um Kontext-Caching zu wiederverwenden, wo die API dies unterstützt.', '**„Datenschutzsensitiver Workflow":** Route zu Ollama oder LM Studio, die lokal ausgeführt werden. Verwalten Sie Kontextfenster: 4k–8k Tokens für 8GB VRAM, 16k–32k für 16GB. Null API-Kosten. Akzeptieren Sie dafür etwas niedrigere Qualität; die Daten bleiben auf Ihrer Hardware.', '**„Ausgaben mehrerer Modelle vergleichen":** Senden Sie einen Prompt an GPT-6.2 Sol, Claude Opus 5.5 und GPT-6 Luna, vergleichen Sie Qualität und Kosten und wählen Sie das günstigste Modell, das Ihren Anspruch erfüllt. Bei je 500 Input- und Output-Tokens kostet das unter $0,02.' ] }, mistakes: { title: 'Häufige Fehler, die Ihre Token-Rechnung in die Höhe treiben', content: 'Vermeiden Sie diese token-verschwendenden Muster.', items: [ '**Vollständigen Konversationsverlauf bei jedem Aufruf versenden:** Wenn ein Gespräch nach 10 Zügen 5.000 Tokens ist, zahlen Sie beim 11. Zug 5.000 Tokens erneut, obwohl nur 200 Tokens neu sind. Lösung: Alle 5 Züge zusammenfassen oder Prompt-Caching verwenden, falls die API dies unterstützt.', '**Hochleistungsmodell für einfache Aufgaben verwenden:** Verwenden Sie nicht GPT-6.2 Sol für „das Datum aus dieser E-Mail extrahieren". Verwenden Sie GPT-6 Luna. Kostenunterschied: 20× bei dieser Aufgabe allein.', '**Ausgabelänge nicht beschränken:** Ein vager „erzähl mir von X"-Prompt kann 500 Tokens zurückgeben, während „fasse in 50 Wörtern zusammen" 60 Tokens zurückgibt. Sie zahlen 8× mehr für die ausführliche Antwort.', '**Lange System-Prompts bei jedem Aufruf wiederholen:** Wenn Ihr System-Prompt 500 Tokens ist und Sie 100 API-Aufrufe machen, sind das 50.000 verschwendete Tokens, wenn Sie es nicht wiederverwenden oder zwischenspeichern. Verwenden Sie System-Prompt-Vorlagen oder Caching auf Anforderungsebene.', '**Bild-Tokens vergessen:** Ein Bild mit 1.000×1.000 px hat bei Claude etwa 1.300 Tokens, große Bilder bis etwa 4.800. Verkleinern Sie Bilder oder schneiden Sie sie vor dem Hochladen auf den relevanten Ausschnitt zu.', '**Viele Varianten zum vollen Preis testen:** 20 Varianten kosten etwa das 20-Fache eines Aufrufs. Testen Sie an einer kleinen Stichprobe und nutzen Sie eine Batch-API (bei OpenAI und Anthropic halber Preis), wenn die Ergebnisse warten können.', '**Modellwechsel mitten im Gespräch:** Jeder API-Aufruf sendet den Verlauf erneut, und ein neues Modell kann den Prompt-Cache des alten nicht nutzen. Der erste Aufruf nach dem Wechsel kostet daher den Preis ohne Cache.' ] }, faq: { title: 'Häufig gestellte Fragen', faqs: [ { q: 'Was ist ein Token in der KI?', a: 'Ein Token ist die kleinste Texteinheit, die ein KI-Modell verarbeitet — etwa 3–4 Zeichen oder ¾ eines englischen Wortes. „ChatGPT" zählt als 2 Tokens. Sie werden für jeden Input-Token und jeden Output-Token abgerechnet, wobei Output-Tokens typischerweise 5–8× mehr kosten als Input-Tokens.' }, { q: 'Wie viel kostet GPT-6.2 Sol pro Token?', a: 'GPT-6.2 Sol kostet $2,00 pro 1M Input-Tokens und $10,00 pro 1M Output-Tokens. GPT-6 Luna kostet $0,10 pro 1M Input und $0,50 pro 1M Output — ~20× günstiger für Aufgaben, die nicht die volle GPT-6.2-Sol-Leistung benötigen.' }, { q: 'Wie funktionieren Rate Limits?', a: 'Rate Limits begrenzen Anfragen pro Minute (RPM) und Tokens pro Minute (TPM); sie unterscheiden sich nach Anbieter, Modell und Stufe. Beispiele: OpenAI nennt für GPT-Sol-Modelle in der Stufe Build 5.000 RPM und 1.000.000 TPM, Anthropic für Claude Opus 5.5 in der Stufe Start 4.000 RPM und 2.000.000 Input-TPM. Verteilen Sie Anfragen, bündeln Sie Nicht-Dringendes im Batch oder wechseln Sie in eine höhere Stufe.' }, { q: 'Wie viele Tokens hat ein typischer Artikel oder Bericht?', a: 'Ein Artikel mit 1.000 Wörtern hat im Englischen rund 1.300 Tokens. Anthropic nennt 1.500–3.000 Tokens pro PDF-Seite, ein 10-seitiges PDF kann dort also 15.000–30.000 Tokens erreichen. Ein Bild mit 1.000×1.000 px hat bei Claude etwa 1.300 Tokens. Andere Anbieter zählen anders.' }, { q: 'Warum ist meine API-Rechnung höher als erwartet, auch mit kurzen Prompts?', a: 'Drei häufige Ursachen: (1) Sie versenden vollständigen Konversationsverlauf bei jedem Aufruf — fassen Sie nach 5 Zügen zusammen. (2) Ihr System-Prompt ist lang — kürzen Sie ihn auf das Wesentliche. (3) Sie verwenden ein Hochleistungsmodell für einfache Aufgaben — wechseln Sie zu GPT-6 Luna oder Haiku für Klassifizierung oder kurze Q&A.' }, { q: 'Bedeutet ein längerer System-Prompt immer bessere Ausgaben?', a: 'Nein. Ein gut gestalteter 100-Token-System-Prompt übertrifft oft einen wortreichen 500-Token-Prompt. Qualität schlägt Quantität. Spezifizität schlägt Weitschweifigkeit.' }, { q: 'Wann sollte ich ein lokales LLM statt einer Cloud-API verwenden?', a: 'Verwenden Sie lokale LLMs für: hochvolumige Automatisierung (1.000+ Aufrufe/Tag), DSGVO-sensible Daten, bei denen keine personenbezogenen Daten Ihre Infrastruktur verlassen dürfen, oder kostenkritische Pipelines, bei denen die Qualität ausreicht. Verwenden Sie Cloud-APIs für: latenzempfindliche Anwendungen, komplexe Denkaufgaben oder einmalige Analysen, bei denen die API-Kosten vernachlässigbar sind.' }, { q: 'Wie kann ich meine KI-API-Token-Kosten senken?', a: 'Sieben Strategien: System-Prompts kürzen, Ausgabelänge begrenzen, Konversationsverlauf alle 5 Züge zusammenfassen, günstigere Modelle für einfache Aufgaben verwenden, vollständigen Konversationsverlauf vermeiden, Bilder vor dem Hochladen verkleinern und Testaufrufe bündeln statt sie manuell auszuführen.' }, { q: 'Wie viele Tokens verwendet ein typischer KI-Prompt?', a: 'Eine feste Zahl gibt es nicht. Als Faustregel für Englisch: Eine kurze Frage hat unter 30 Tokens, ein Absatz etwa 100, ein Prompt mit Beispielen einige Hundert. System-Prompt, Chatverlauf und Dokumente kommen hinzu und können Tausende erreichen. Die API-Antwort nennt die genaue Zahl.' }, { q: 'Was bedeutet es, wenn ein Prompt 3.000 Tokens hat?', a: '3.000 Tokens entsprechen grob 2.250 englischen Wörtern, also etwa vier bis fünf Seiten. In einem Prompt bedeutet das meist einen langen System-Prompt, Gesprächsverlauf oder ein angehängtes Dokument.' }, { q: 'Wie viel kostet jeder KI-Prompt bei verschiedenen Modellen?', a: 'Die Kosten pro Prompt hängen von Prompt-Länge und Ausgabe ab. Listenpreise pro 1M Tokens (Input / Output): GPT-6 Luna $0,10 / $0,50; Claude Haiku 5.5 ab $0,10 / $0,50; Gemini 3.5 Flash-Lite $0,30 / $2,50; GPT-6.2 Sol $2,00 / $10,00; Claude Opus 5.5 $4,00 / $20,00.' }, { q: 'Wie werden KI-Prompt-Tokens berechnet?', a: 'Tokens werden berechnet, indem der Text in Einheiten von 3–4 Zeichen zerlegt wird (etwa ¾ englischer Wörter). System-Prompts, Konversationsverlauf, Bilder, angehängte Dateien und Ausgabe zählen alle mit. Die meisten API-Anbieter zeigen die genaue Tokenzahl in den Antworten an. Kürzere Prompts und begrenzte Ausgabe reduzieren den Tokenverbrauch.' }, { q: 'Wie viele Tokens hat ein 1.000-Wort-Prompt?', a: 'Ein Prompt mit 1.000 Wörtern hat im Englischen rund 1.300 Tokens. Andere Sprachen brauchen oft mehr. Die genaue Zahl hängt von der Wortwahl und dem Tokenizer des Modells ab.' }, { q: 'Beziehen sich Token-Limits auf einen einzelnen Prompt oder das gesamte Gespräch?', a: 'Token-Limits gelten für den gesamten Konversationsverlauf, einschließlich aller System-Prompts, vorheriger Nachrichten, abgerufener Dokumente und des aktuellen Prompts. Rate Limits (Tokens pro Minute) summieren sich über alle Ihre API-Aufrufe in diesem Zeitraum, nicht nur über einen Prompt.' }, { q: 'Wie viele Prompts erhält man aus 1 Million Tokens?', a: 'Mit 1 Million Tokens: 2.000–6.667 Prompts, wenn jeder Prompt durchschnittlich 150–500 Tokens hat. GPT-6-Luna-Prompts (~300 Tokens) = ~3.333 Prompts. GPT-6.2 Sol-Prompts (~500 Tokens) = ~2.000 Prompts. Die tatsächliche Anzahl hängt von Prompt-Größe und Ausgabelänge ab.' }, { q: 'Reduziert Prompt-Optimierung die API-Kosten signifikant?', a: 'Ja, wenn der Prompt oft wiederverwendet wird. Die Kürzung von 500 auf 300 Tokens spart bei GPT-6.2 Sol $0,0004 pro Aufruf, bei 1.000 Aufrufen täglich $146 im Jahr. Längenbegrenzung der Ausgabe und Modellwahl wirken stärker: GPT-6 Luna kostet pro Token ein Zwanzigstel von GPT-6.2 Sol.' }, { 'q': 'Wie viel kostet ein KI-Token?', 'a': 'APIs rechnen pro Million Tokens ab. Bei $2,00 pro 1M Input-Tokens (GPT-6.2 Sol) kosten 1.000 Tokens $0,002, bei $0,10 (GPT-6 Luna) $0,0001. Output-Tokens sind teurer.' }, { 'q': 'Verbrauchen längere Prompts mehr Tokens und kosten sie mehr?', 'a': 'Ja. Input wird pro Token berechnet, ein doppelt so langer Prompt kostet beim Input also etwa doppelt so viel – bei jedem Aufruf. Auch die Formulierung zählt: Füllwörter und wiederholter Kontext erhöhen die Tokenzahl. Die Antwortlänge wiegt oft schwerer, weil Output pro Token teurer ist.' }, { 'q': 'Was bedeutet ein Limit von 6.000 Tokens pro Minute?', 'a': 'Ihr Konto kann bei diesem Modell rund 6.000 Tokens pro Minute verarbeiten lassen. Zwei Anfragen mit je 3.000 Tokens schöpfen das aus, weitere Aufrufe erhalten einen Fehler (HTTP 429), bis wieder Kapazität frei ist. Kürzen Sie Prompts, setzen Sie eine realistische maximale Ausgabelänge und verteilen Sie die Anfragen.' }, { 'q': 'Zählen verschiedene Modelle Tokens unterschiedlich?', 'a': 'Ja. Jede Modellfamilie hat ihren eigenen Tokenizer. Laut Anthropic erzeugen Claude 4.7 und neuere Modelle für denselben Text etwa 30 % mehr Tokens als ältere Claude-Modelle. Vergleichen Sie die Kosten pro erledigter Aufgabe, nicht nur den Preis pro Token.' }, { 'q': 'Welches KI-Modell hat den niedrigsten Preis pro Token?', 'a': 'Von den Modellen in der Tabelle oben haben GPT-6 Luna und Claude Haiku 5.5 (Prompts bis 100.000 Tokens) den niedrigsten Listenpreis: $0,10 Input und $0,50 Output pro 1M Tokens. Lokale Modelle haben keine Token-Gebühr, brauchen aber Hardware und Strom. PromptQuorum hat nicht getestet, welches Modell für Ihre Aufgabe die wenigsten Tokens braucht.' }, { 'q': 'Wie bepreise ich ein KI-Produkt, wenn die Token-Kosten pro Anfrage schwanken?', 'a': 'Die Abrechnung pro Token folgt Ihren API-Kosten eng. Abrechnung pro Anfrage oder Ergebnis ist für Kunden einfacher, das Schwankungsrisiko bleibt aber bei Ihnen. Messen Sie den Verbrauch echter Anfragen, kalkulieren Sie mit einem hohen Perzentil statt dem Durchschnitt, begrenzen Sie die Ausgabelänge und setzen Sie Nutzungslimits. Eine Standardmarge auf Token-Kosten gibt es nicht.' }, { 'q': 'Wie hoch ist das Token-Limit von ChatGPT?', 'a': 'Die [Preisseite](https://chatgpt.com/pricing) von OpenAI nennt Kontextfenster je Tarif: Instant-Modelle 27K Tokens in Free, 54K in Go und Plus, 128K in Pro; Reasoning-Modelle 256K in Go und Plus, 400K in Pro. Ein Teil ist für Systemanweisungen reserviert. In der API hat GPT-6.2 Sol ein Kontextfenster von 1.050.000 Tokens.' } ] }, relatedReading: { title: 'Verwandte Lektüre', items: [ '[Wie LLMs wirklich funktionieren](/de/prompt-engineering/how-llms-actually-work) — Tokenisierung, Kontextfenster und Inferenzparameter, die diese Kosten treiben', '[System-Prompt vs. User-Prompt](/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — wie die Länge des System-Prompts die Token-Kosten bei jedem API-Aufruf beeinflusst', '[Kontextfenster erklärt](/de/prompt-engineering/context-windows-explained-why-ai-forgets) — das Lost-in-the-Middle-Problem und wie die Kontextfenstergröße Kosten und Qualität beeinflusst', '[Ollama installieren](/de/local-llms/how-to-install-ollama) — lokale Inferenz ohne Token-Kosten für hohe Volumina oder datenschutzsensible Workflows einrichten', '[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) — RAM-Anforderungen lokaler Modelle, die Cloud-API-Kosten ersetzen', '[Beste lokale LLMs 2026](/de/local-llms/best-local-llms-2026) — welche lokalen Modelle Cloud-APIs für welche Aufgabentypen ersetzen können' ] }, sources: { title: 'Quellen & Weitere Lektüre', items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)'] } } as any },
    es: {
      theme: 'Fundamentals', 
      designSkin: 'hub',
      heroImage: '/images/tokens-costs-limits-overview-hero-es.webp',
      title: 'Tokens, costes y límites: La economía del prompting de IA en 2026',
      intro: 'Cada llamada a la API de IA se mide y factura en tokens — la unidad que controla tanto lo que el modelo puede procesar como cuánto pagas. Entender los tokens es la base del prompting eficiente y rentable.',
      publishDate: '2026-03-22',
      dateModified: '2026-12-13',
      seoTitle: 'Costes y límites de tokens de IA explicados 2026',
      metaDescription: 'Cada prompt usa tokens, la unidad que controla los costes y límites de la IA. Entiende el conteo, los precios de GPT-6/Claude/Gemini y el LLM local.',
      readTime: '13 min de lectura',
      primaryTerm: 'Tokens de LLM',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Tokens, costes y límites: La economía del prompting de IA en 2026',
        description: 'Aprende cómo los tokens controlan los costes y límites de la IA. Entiende los modelos de precios, los límites de tasa y las estrategias para optimizar el gasto en GPT-6, Claude, Gemini y modelos locales.',
        datePublished: '2026-03-22',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/es/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        inLanguage: 'es',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        keywords: ['tokens', 'costes de API', 'límites de tasa', 'prompt engineering', 'GPT-6', 'Claude', 'Gemini', 'optimización de costes', 'LLMs locales'],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Selección de modelo de IA por tipo de tarea — Guía de optimización de costes',
        description: 'Qué modelo de IA usar para cada tipo de tarea para minimizar el coste de la API sin sacrificar la calidad de salida, a partir de 2026.',
        url: 'https://www.promptquorum.com/es/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Clasificación simple o tareas de sí/no',
            description: 'Usa GPT-6 Luna o Gemini 3.5 Flash-Lite: cuestan por token entre 4 y 20 veces menos que GPT-6.2 Sol. Claude Haiku 5.5 cuesta 20 veces menos. Comprueba la precisión con tus propios ejemplos.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Preguntas y respuestas factuales cortas',
            description: 'Usa GPT-6 Luna o Claude Haiku 5.5 — 4–20× más barato que los modelos frontera. Adecuado para tareas de búsqueda, preguntas de respuesta única y extracción de entidades.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Análisis complejo o generación de código',
            description: 'Usa GPT-6.2 Sol o Claude Opus 5.5 — se requiere capacidad de frontera para razonamiento de varios pasos, depuración y síntesis técnica.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Escritura creativa extensa',
            description: 'Usa Claude Opus 5.5 o GPT-6.2 Sol — ambos destacan en calidad narrativa sostenida y consistencia de estilo en salidas largas.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Flujos de trabajo privados o automatizados de alto volumen',
            description: 'Usa un modelo local mediante Ollama o LM Studio — coste de API por token cero. Requiere inversión en VRAM; ideal para tareas donde una calidad "suficientemente buena" es aceptable.',
          }
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html',
      gammaDescription: 'El deck cubre: precios de tokens, límites de tasa, selección de modelos y estrategias de reducción de costes. Descarga el PDF como tarjeta de referencia de economía de tokens de IA.',
      sections: {
        definition: {
          title: '¿Qué es un token?',
          snippets: [
            { type: 'in-one-sentence', text: 'Un token es la unidad de texto más pequeña que procesa un modelo — unos tres o cuatro caracteres, alrededor de tres cuartos de una palabra en inglés — y se te cobra por cada token de entrada y de salida.' },
            { type: 'in-plain-terms', text: 'Los modelos no leen palabras, leen fragmentos. "ChatGPT" son dos tokens, no uno. Por eso la misma frase cuesta más en alemán o japonés que en inglés, y por eso un prompt divagante cuesta dinero real antes de que el modelo haya respondido nada.' },
          ],
          content: [
            '**Un token es la unidad de texto más pequeña que procesa un modelo de IA, aproximadamente 3–4 caracteres o ¾ de una palabra en inglés.** En texto inglés, "ChatGPT" cuenta como 2 tokens, y "Hello, how are you?" son aproximadamente 5–6 tokens. Otros idiomas suelen necesitar más tokens para el mismo contenido, y cada modelo tokeniza de forma distinta. Se te cobra por cada token de tu prompt (input) y por cada token que el modelo produce.',
            'Los modelos no "piensan" en palabras o caracteres. Internamente, convierten tu texto en IDs de token y los procesan numéricamente.',
            'En una oración: un token es la unidad de texto más pequeña que procesa un modelo de IA, aproximadamente 3–4 caracteres o ¾ de una palabra en inglés, y se te cobra por cada token de entrada y cada token de salida.'
          ]
        },
        tldr: {
          title: 'Puntos clave',
          isTldr: true,
          items: [
            'Los tokens son la unidad de coste y procesamiento de la IA. Aproximadamente 3–4 caracteres = 1 token en inglés; otros idiomas requieren más tokens.',
            'Pagas por separado los tokens de input y de output — los tokens de output cuestan típicamente 5–8× más.',
            'El conteo de tokens incluye los system prompts, el historial completo de conversación, los archivos adjuntos y las imágenes — no solo tu último mensaje.',
            'Los límites de tasa existen para prevenir el abuso y garantizar una asignación justa de recursos.',
            'Usar el modelo correcto para la tarea reduce el coste en 4–20×.',
            'Los LLMs locales mediante Ollama o LM Studio tienen coste cero de API por token pero requieren inversión en VRAM.'
          ]
        },
        tokenCounting: {
          title: 'Cómo funciona el conteo de tokens en la práctica',
          content: '**Cada elemento de tu llamada a la API — system prompt, historial de conversación, nuevo mensaje, archivos y el propio output del modelo — consume tokens de tu cuota.**',
          items: [
            '**System prompt:** Contado una vez por mensaje. Un system prompt de 200 palabras = ~250 tokens en cada llamada a la API.',
            '**Historial completo de conversación:** Incluido en cada solicitud a menos que se resuma o descarte explícitamente.',
            '**Tu mensaje de input:** Contado tal cual.',
            '**Archivos o imágenes adjuntos:** el coste depende del tamaño. Anthropic documenta unos 1.300 tokens para una imagen de 1.000×1.000 px (hasta unos 4.800 para imágenes grandes en sus modelos más nuevos) y normalmente 1.500–3.000 tokens por página de PDF.',
            '**Output del modelo:** La respuesta generada se cuenta íntegramente a tasas de tokens de output (generalmente 5–8× más altas que las tasas de input).',
            '**Ejemplo práctico:** System prompt (300) + Pregunta 1 (150) + Respuesta 1 (200) + Pregunta 2 (200) + Respuesta 2 (300) + Pregunta 3 (100) = 1.250 tokens. Cuando envías la pregunta 3, pagas de nuevo por todo el historial más el output de la respuesta 3.'
          ]
        },
        pricing: {
          title: 'Precios de los proveedores cloud',
          content: [
            'Los precios varían mucho según la capacidad del modelo. Todas las cifras son precios de lista públicos en dólares a 13 de diciembre de 2026. En esta lista, los tokens de salida cuestan de 5 a 8 veces más que los de entrada, y ahí es donde el coste se acumula antes. La elección del modelo es la palanca más grande: consulta [cómo elegir entre GPT-6, Claude y Gemini](/es/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model).',
            'Gemini 3.8 Flash cuesta $0.75 / $3.75 hasta el 31 de diciembre de 2026 y $1.50 / $7.50 desde el 1 de enero de 2027. Claude Haiku 5.5 cuesta $0.10 / $0.50 con prompts de hasta 100.000 tokens y $0.50 / $2.50 por encima. Las tarifas de GPT se aplican a peticiones de hasta 272.000 tokens de entrada. Gemini 4 Argon está obsoleto: desde el 15 de diciembre de 2026, Google deriva sus peticiones a Gemini 4 Carbon.', 'Consulta las tarifas actuales: [precios de OpenAI](https://developers.openai.com/api/docs/pricing) · [precios de Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [precios de Google](https://aistudio.google.com/docs/pricing)', '**Tres cosas cambian la factura más allá del precio de lista.** Caché de prompts: la entrada repetida leída de la caché es mucho más barata (GPT-6.2 Sol $0.10, Claude Opus 5.5 $0.20 por 1M de tokens), aunque escribir en la caché puede costar extra. Procesamiento por lotes: OpenAI y Anthropic cobran la mitad por estos modelos en lotes. Razonamiento: los tokens de pensamiento se facturan como salida. Cada respuesta de la API indica los tokens usados.'
          ],
          columns: ['Modelo', 'Input (por 1M tokens)', 'Output (por 1M tokens)'],
          rows: [
            { 'Modelo': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', 'Input (por 1M tokens)': '$2.00', 'Output (por 1M tokens)': '$10.00' },
            { 'Modelo': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Input (por 1M tokens)': '$4.00', 'Output (por 1M tokens)': '$20.00' },
            { 'Modelo': 'Google [Gemini 4 Carbon](https://gemini.google.com)', 'Input (por 1M tokens)': '$4.00', 'Output (por 1M tokens)': '$20.00' },
            { 'Modelo': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', 'Input (por 1M tokens)': '$0.10', 'Output (por 1M tokens)': '$0.50' },
            { 'Modelo': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', 'Input (por 1M tokens)': 'desde $0.10', 'Output (por 1M tokens)': 'desde $0.50' },
            { 'Modelo': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', 'Input (por 1M tokens)': '$0.75', 'Output (por 1M tokens)': '$3.75' },
            { 'Modelo': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Input (por 1M tokens)': '$0.30', 'Output (por 1M tokens)': '$2.50' }, { 'Modelo': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', 'Input (por 1M tokens)': '$2.00', 'Output (por 1M tokens)': '$10.00' }, { 'Modelo': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', 'Input (por 1M tokens)': '$8.00', 'Output (por 1M tokens)': '$40.00' },
          ],
          tableFormat: true
        },
        rateLimits: {
          title: 'Límites de tasa',
          content: '**Los límites de tasa son topes en cuántas solicitudes puedes hacer por minuto (RPM), cuántos tokens puedes procesar por minuto (TPM) o cuántos tokens por día (TPD).**',
          items: [
            '**Solicitudes por minuto (RPM):** El número de llamadas a la API que puedes hacer en una ventana de 60 segundos.',
            '**Tokens por minuto (TPM):** El rendimiento total de tokens. Un solo prompt grande puede consumir toda tu cuota de TPM en segundos.',
            '**Escenarios comunes donde alcanzas los límites:** Pipelines automatizados, grandes trabajos de procesamiento por lotes, o usuarios del nivel gratuito en situaciones de pico.',
            '**Ejemplos publicados:** OpenAI indica 5.000 peticiones y 1.000.000 de tokens por minuto para los modelos GPT Sol en el nivel Build. Anthropic indica 4.000 peticiones, 2.000.000 de tokens de entrada y 400.000 de salida por minuto para Claude Opus 5.5 en el nivel Start. Google muestra tus límites de Gemini en AI Studio. Revisa tu cuenta, porque los límites cambian según el modelo y el nivel.',
            '**Estrategias de solución:** Agrupa tareas pequeñas en solicitudes más grandes, añade retrasos entre solicitudes, o actualiza a una cuenta de nivel superior.'
          ]
        },
        promptDesign: {
          title: 'Cómo el diseño del prompt controla los costes',
          content: [
            '**Por qué un system prompt más corto reduce el coste:** Los tokens de entrada se cobran en cada llamada, así que un system prompt de 500 tokens cuesta más en cada petición que uno de 200 tokens, sea cual sea el modelo. Elimina las instrucciones que no cambian el resultado y comprueba la calidad con tus propios prompts después de recortarlo. Esto coincide con [cómo hacer prompts para la velocidad](/es/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed): la eficiencia reduce tanto la latencia como el coste.',
            '**Cada token innecesario en tu prompt desperdicia dinero — y los costes se acumulan más rápido porque todo tu prompt se reincluye en cada llamada de API de una conversación.** Reducir un system prompt de 500 tokens a 300 tokens ahorra $0.0004 por llamada, pero a 1.000 llamadas al día, eso es $0.40/día o $146/año.',
          ],
          items: [
            '**Recorta el contexto agresivamente:** No repitas lo que el modelo ya sabe. En lugar de "El usuario preguntó X. Le respondí Y. Ahora pregunta Z", incluye solo Z.',
            '**Usa restricciones de longitud explícitas:** "Responde en 3 puntos" o "Máximo 100 palabras" fuerza la brevedad y evita salidas verbosas, que cuestan más.',
            '**Evita el relleno en los system prompts:** Cada palabra de relleno cuesta dinero. "Eres un asistente experto que ayuda a los usuarios" son 10 tokens. "Eres un asistente experto" son 6 tokens. Ambos comunican lo mismo.',
            '**Ejemplo: system prompt inflado frente a system prompt recortado:**',
            '[Mal Prompt] "Eres un asistente de IA útil con amplios conocimientos en muchos dominios. Ayudas a los usuarios ofreciendo respuestas detalladas y completas a sus preguntas. Sé siempre exhaustivo y explica tu razonamiento paso a paso. Evita ser conciso: los usuarios agradecen las explicaciones exhaustivas."',
            '[Buen Prompt] "Eres un asistente experto. Ofrece respuestas precisas y detalladas. Explica tu razonamiento."',
            'Diferencia de tokens: malo = 55 tokens, bueno = 13 tokens. A 100 llamadas al día: 42 × 100 × 30 días × ($2.00 por 1M de tokens de entrada) ≈ $0.25/mes ahorrados con un solo prompt recortado.',
          ]
        },
        howToStart: {
          title: 'Cómo reducir los costes de API de LLM en 5 pasos',
          numberedItems: [
            'Ajusta el modelo a la complejidad de la tarea: usa GPT-6 Luna o Claude Haiku 5.5 para clasificación simple y Q&A — Luna es 20× más barato que GPT-6.2 Sol, Haiku 5.5 es 20× más barato',
            'Resume el historial de conversación cada 5 turnos: evita que el historial completo se vuelva a cobrar en cada llamada',
            'Limita la longitud del output explícitamente: "Responde en 3 puntos" o "Máximo 100 palabras" evita respuestas verbosas',
            'Recorta los system prompts a lo esencial: elimina las frases de relleno',
            'Prueba los LLMs locales mediante Ollama para flujos de trabajo privados de alto volumen: coste cero de API por token'
          ]
        },
        modelSelection: {
          title: 'Elegir el modelo correcto para la tarea correcta',
          content: '**No toda tarea requiere OpenAI GPT-6.2 Sol o Anthropic Claude Opus.**',
          columns: ['Tipo de tarea', 'Modelo recomendado', 'Coste vs GPT-6.2 Sol'],
          rows: [
            { 'Tipo de tarea': 'Clasificación simple / Sí-No', 'Modelo recomendado': '[GPT-6 Luna](https://openai.com/chatgpt) o [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Coste vs GPT-6.2 Sol': '4–20× más barato' },
            { 'Tipo de tarea': 'Q&A factual corto', 'Modelo recomendado': 'GPT-6 Luna o Claude Haiku 5.5', 'Coste vs GPT-6.2 Sol': '4–20× más barato' },
            { 'Tipo de tarea': 'Análisis complejo o código', 'Modelo recomendado': '[GPT-6.2 Sol](https://openai.com/chatgpt) o [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Coste vs GPT-6.2 Sol': 'Referencia' },
            { 'Tipo de tarea': 'Escritura creativa larga', 'Modelo recomendado': 'Claude Opus 5.5 o GPT-6.2 Sol', 'Coste vs GPT-6.2 Sol': 'Referencia' },
            { 'Tipo de tarea': 'Flujos de trabajo privados de alto volumen', 'Modelo recomendado': 'Modelo local mediante [Ollama](https://ollama.com/library/llama3.1)', 'Coste vs GPT-6.2 Sol': 'Coste de API cero' }
          ],
          tableFormat: true
        },
        localLLMs: {
          title: 'LLMs locales: la opción de coste cero',
          content: '**Los modelos locales mediante Ollama o LM Studio tienen coste cero de API por token — solo pagas por el hardware (VRAM y electricidad).**',
          items: [
            '**Costes de hardware:** la descarga de Llama 3.1 8B en Ollama ocupa 4,9 GB y cabe en una GPU con unos 8 GB de VRAM; la de 70B ocupa 43 GB. La memoria de la GPU es el factor limitante.',
            '**Trade-off de capacidad:** Los modelos locales son excelentes para clasificación, resumen y tareas repetitivas. Tienen dificultades con el razonamiento de varios pasos.',
            '**Latencia:** en local, la velocidad depende del tamaño del modelo y de tu hardware; en la nube, de la red y la carga del proveedor. Mide ambas con tus propios prompts.',
            '**Cuándo usar local:** Automatización de alto volumen, datos sensibles al RGPD, o flujos de trabajo críticos.',
            '**Cuándo usar cloud:** Aplicaciones sensibles a la latencia o análisis únicos donde el coste de la API es insignificante.'
          ]
        },
        regionalContext: {
          title: 'Contexto regional',
          content: [
            '**UE / RGPD** Si tus prompts contienen datos personales y los envías a una API de IA en la nube, pueden aplicarse las reglas del RGPD sobre encargados del tratamiento (artículo 28, contrato) y, si salen de la UE, las de transferencias internacionales. Ese trabajo forma parte del coste de cada llamada y no aparece en las tablas de precios. Es información general, no asesoramiento jurídico.',
            'Con un modelo local mediante Ollama, los prompts se procesan en tu propio hardware, así que ningún proveedor de IA los recibe. Tus demás obligaciones del RGPD siguen vigentes. Con mucho volumen, la inferencia local puede ser económicamente competitiva pese al coste del hardware.',
            'Las organizaciones alemanas que trabajan con BSI IT-Grundschutz pueden usar los registros de tokens de la API al documentar flujos de datos. Que baste o no depende de tu propia evaluación.',
            '**Japón** El texto japonés suele dividirse en más tokens que el texto inglés con el mismo significado, pero la diferencia depende del tokenizador del modelo. Antes de presupuestar, cuenta tus propios ejemplos en japonés con cada modelo, incluidos los locales como Qwen3.',
            '**China** La Ley de Seguridad de Datos de China (数据安全法) y normas relacionadas pueden restringir el envío de datos empresariales al extranjero; pide asesoramiento legal antes de usar una API en la nube extranjera. La inferencia local, por ejemplo con Qwen3 (Alibaba), mantiene los datos en tus servidores.'
          ]
        },
        promptquorumHelps: {
          title: 'Cómo PromptQuorum te ayuda a gestionar los costes de tokens',
          content: [
            '**PromptQuorum utiliza dos LLM: un LLM de backend y un LLM de frontend (el modelo que elijas para responder tu pregunta).** El LLM de backend optimiza tu prompt y ejecuta un análisis de consenso Quorum en varios modelos de frontend. A diferencia de las interfaces de chat de un solo modelo, PromptQuorum hace que el uso de tokens sea visible y procesable.',
            '**Los tokens del LLM de backend siempre son visibles.** La visibilidad de los tokens de frontend depende de cómo accedas al modelo:',
            '- **Interfaces públicas** (Copilot, chat web público de Claude): Los tokens de frontend NO son visibles — solo se muestran los del backend.',
            '- **Modelos locales** (LM Studio, Ollama): Los tokens de frontend SÍ son visibles — se ejecuta en tu hardware, y PromptQuorum ve el uso de tokens directamente.',
            '- **APIs** (OpenAI, Anthropic): Depende. Con integración directa de API, los tokens de frontend son visibles. A través de un endpoint de terceros o una interfaz pública, no lo son.',
            '**Ajusta el modelo a la tarea:** Los modelos más pequeños de un proveedor figuran con precios por token mucho más bajos que los modelos insignia (consulta las listas de precios publicadas por los proveedores). Para extracción y clasificación sencillas suelen bastar, pero los resultados varían según la tarea: prueba una muestra de tus propios prompts con ambos modelos antes de cambiar.'
          ]
        },
        recipes: {
          title: 'Recetas de costes de tokens — Escenarios comunes',
          content: 'Usa estas plantillas como puntos de partida para optimizar los costes en flujos de trabajo específicos.',
          items: [
            '**"Búsqueda rápida / Tarea Sí-No":** Usa GPT-6 Luna o Gemini 3.5 Flash-Lite. System prompt mínimo (≤50 tokens). Sin historial. Coste total por tarea: ~$0.00005–0.0005.',
            '**"Investigación larga (5–10 turnos)":** usa Claude Opus 5.5. Cada 5 turnos, sustituye el historial por un resumen. Ejemplo: 20.000 tokens de entrada y 4.000 de salida en Opus 5.5 cuestan unos $0.16.',
            '**"Pipeline automatizado / Procesamiento por lotes":** Usa GPT-6 Luna para filtrado (20× más barato). Escala a GPT-6.2 Sol solo para síntesis final.',
            '**"Flujo de trabajo sensible a la privacidad":** Dirige a Ollama local. Coste de API cero.',
            '**"Comparar respuestas entre modelos":** envía un prompt a GPT-6.2 Sol, Claude Opus 5.5 y GPT-6 Luna, compara calidad y coste y elige el más barato que cumpla tu nivel. Con 500 tokens de entrada y 500 de salida por modelo cuesta menos de $0.02.'
          ]
        },
        mistakes: {
          title: 'Errores comunes que disparan tu factura de tokens',
          content: 'Evita estos patrones de desperdicio de tokens.',
          items: [
            '**Enviar el historial completo de conversación en cada llamada:** Resume cada 5 turnos o usa caché de prompts.',
            '**Usar un modelo de alta capacidad para tareas simples:** Diferencia de coste: 20× en tareas simples.',
            '**No restringir la longitud del output:** "Resume en 50 palabras" cuesta 8× menos que "cuéntame sobre X".',
            '**Repetir los system prompts largos en cada llamada:** Usa caché de prompts si la API lo admite.',
            '**Olvidar los tokens de imagen:** una imagen de 1.000×1.000 px son unos 1.300 tokens en Claude, y las grandes pueden llegar a unos 4.800. Reduce o recorta las imágenes antes de subirlas.',
            '**Probar muchas variantes a precio completo:** 20 variantes cuestan unas 20 veces una llamada. Prueba con una muestra pequeña y usa una API por lotes (mitad de precio en OpenAI y Anthropic) cuando los resultados puedan esperar.',
            '**Cambiar de modelo en mitad de la conversación:** cada llamada vuelve a enviar el historial y el modelo nuevo no puede usar la caché del anterior, así que la primera llamada tras el cambio paga la tarifa sin caché.'
          ]
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            { q: '¿Qué es un token en IA?', a: 'Un token es la unidad de texto más pequeña que procesa un modelo de IA — aproximadamente 3–4 caracteres o ¾ de una palabra en inglés. "ChatGPT" cuenta como 2 tokens. Se te cobra por cada token de entrada y cada token de salida, y los tokens de salida suelen costar 5–8× más que los de entrada.' },
            { q: '¿Cuánto cuesta GPT-6.2 Sol por token?', a: 'GPT-6.2 Sol cuesta $2.00 por 1M de tokens de entrada y $10.00 por 1M de tokens de salida. GPT-6 Luna cuesta $0.10 por 1M de entrada y $0.50 por 1M de salida — ~20× más barato para tareas que no requieren la capacidad completa de GPT-6.2 Sol.' },
            { q: '¿Cómo funcionan los límites de tasa?', a: 'Los límites de tasa fijan peticiones por minuto (RPM) y tokens por minuto (TPM) y varían según proveedor, modelo y nivel. Ejemplos: OpenAI indica 5.000 RPM y 1.000.000 TPM para los modelos GPT Sol en el nivel Build; Anthropic, 4.000 RPM y 2.000.000 TPM de entrada para Claude Opus 5.5 en el nivel Start. Espacia las peticiones, agrupa en lotes lo que no sea urgente o sube de nivel.' },
            { q: '¿Cuántos tokens tiene un artículo o informe típico?', a: 'Un artículo de 1.000 palabras son unos 1.300 tokens en inglés. Anthropic documenta 1.500–3.000 tokens por página de PDF, así que un PDF de 10 páginas puede llegar a 15.000–30.000 tokens. Una imagen de 1.000×1.000 px son unos 1.300 tokens en Claude. Otros proveedores cuentan de otra forma.' },
            { q: '¿Por qué mi factura de API es más alta de lo esperado, incluso con prompts cortos?', a: 'Tres causas comunes: (1) Envías el historial completo en cada llamada. (2) Tu system prompt es largo. (3) Usas un modelo de alta capacidad para tareas simples.' },
            { q: '¿Un system prompt más largo siempre significa un mejor output?', a: 'No. Un system prompt bien diseñado de 100 tokens a menudo supera a un prompt verboso de 500 tokens. La calidad gana a la cantidad.' },
            { q: '¿Cuándo debo usar un LLM local en lugar de una API en la nube?', a: 'Usa LLMs locales para: automatización de alto volumen (1.000+ llamadas/día), datos sensibles al RGPD donde ningún dato personal debe salir de tu infraestructura, o pipelines críticos en coste donde la calidad es suficientemente buena. Usa APIs en la nube para: aplicaciones sensibles a la latencia, tareas de razonamiento complejo, o análisis puntuales donde el coste de la API es insignificante.' },
            { q: '¿Cómo puedo reducir mis costes de tokens de la API de IA?', a: 'Siete estrategias: recorta los system prompts, limita la longitud del output, resume el historial de conversación cada 5 turnos, usa modelos más baratos para tareas simples, evita enviar el historial completo, reduce el tamaño de las imágenes antes de subirlas, y agrupa las llamadas de prueba en vez de ejecutarlas manualmente.' },
            { q: '¿Cuántos tokens usa un prompt de IA típico?', a: 'No hay una cifra fija. Como regla orientativa en inglés, una pregunta corta tiene menos de 30 tokens, un párrafo unos 100 y un prompt con ejemplos unos cientos. El prompt de sistema, el historial y los documentos se suman y pueden llegar a miles. La respuesta de la API da el recuento exacto.' },
            { q: '¿Qué significa que un prompt tenga 3.000 tokens?', a: '3.000 tokens son aproximadamente 2.250 palabras en inglés, unas cuatro o cinco páginas. En un prompt suele significar un prompt de sistema largo, historial o un documento adjunto.' },
            { q: '¿Cuánto cuesta cada prompt de IA según el modelo?', a: 'Los costes por prompt dependen de la longitud del prompt y del output. Precios de lista por 1M de tokens (entrada / salida): GPT-6 Luna $0.10 / $0.50; Claude Haiku 5.5 desde $0.10 / $0.50; Gemini 3.5 Flash-Lite $0.30 / $2.50; GPT-6.2 Sol $2.00 / $10.00; Claude Opus 5.5 $4.00 / $20.00.' },
            { q: '¿Cómo se calculan los tokens de un prompt de IA?', a: 'Los tokens se calculan dividiendo el texto en unidades de 3–4 caracteres (aproximadamente ¾ de palabras en inglés). Cuentan los system prompts, el historial de conversación, las imágenes, los archivos adjuntos y el output. La mayoría de los proveedores de API muestran el recuento exacto de tokens en las respuestas. Prompts más cortos y output limitado reducen el uso de tokens.' },
            { q: '¿Cuántos tokens tiene un prompt de 1.000 palabras?', a: 'Un prompt de 1.000 palabras son aproximadamente 1.300 tokens en inglés. Otros idiomas suelen necesitar más. La cifra exacta depende de las palabras usadas y del tokenizador del modelo.' },
            { q: '¿Los límites de tokens se basan en un solo prompt o en toda la conversación?', a: 'Los límites de tokens se aplican a todo el historial de conversación, incluyendo todos los system prompts, mensajes anteriores, documentos recuperados y el prompt actual. Los límites de tasa (tokens por minuto) se acumulan en todas tus llamadas a la API en ese periodo, no solo en un prompt.' },
            { q: '¿Cuántos prompts se pueden obtener de 1 millón de tokens?', a: 'Con 1 millón de tokens: 2.000–6.667 prompts si cada prompt promedia 150–500 tokens. Prompts de GPT-6 Luna (~300 tokens) = ~3.333 prompts. Prompts de GPT-6.2 Sol (~500 tokens) = ~2.000 prompts. El recuento real depende del tamaño del prompt y la longitud del output.' },
            { q: '¿La optimización de prompts reduce significativamente los costes de la API?', a: 'Sí, si el prompt se reutiliza a menudo. Recortar de 500 a 300 tokens ahorra $0.0004 por llamada en GPT-6.2 Sol, o $146 al año con 1.000 llamadas diarias. Limitar la salida y elegir bien el modelo pesan más: GPT-6 Luna cuesta por token 20 veces menos que GPT-6.2 Sol.' }, { 'q': '¿Cuánto cuesta un token de IA?', 'a': 'Las API cobran por millón de tokens. A $2.00 por 1M de tokens de entrada (GPT-6.2 Sol), 1.000 tokens cuestan $0.002; a $0.10 (GPT-6 Luna), $0.0001. Los tokens de salida son más caros.' }, { 'q': '¿Los prompts más largos usan más tokens y cuestan más?', 'a': 'Sí. La entrada se cobra por token, así que un prompt el doble de largo cuesta aproximadamente el doble en entrada, en cada llamada. La redacción también cuenta: el relleno y el contexto repetido suman tokens. La longitud de la respuesta suele pesar más, porque la salida es más cara por token.' }, { 'q': '¿Qué significa un límite de 6.000 tokens por minuto?', 'a': 'Tu cuenta puede procesar unos 6.000 tokens por minuto con ese modelo. Dos peticiones de 3.000 tokens lo agotan y las siguientes reciben un error (HTTP 429) hasta que haya capacidad. Acorta los prompts, fija una longitud máxima de salida realista y espacia las peticiones.' }, { 'q': '¿Cuentan los tokens igual todos los modelos?', 'a': 'No. Cada familia de modelos tiene su tokenizador. Anthropic indica que Claude 4.7 y posteriores producen alrededor de un 30 % más de tokens para el mismo texto que los Claude anteriores. Compara el coste por tarea completada, no solo el precio por token.' }, { 'q': '¿Cuál es la IA que gasta menos y cuesta menos por token?', 'a': 'De los modelos de la tabla, GPT-6 Luna y Claude Haiku 5.5 (prompts de hasta 100.000 tokens) tienen el precio de lista más bajo: $0.10 de entrada y $0.50 de salida por 1M de tokens. Los modelos locales no cobran por token, pero requieren hardware y electricidad. PromptQuorum no ha probado qué modelo gasta menos tokens en tu tarea.' }, { 'q': '¿Cómo pongo precio a un producto de IA si el coste en tokens por petición es impredecible?', 'a': 'Cobrar por token sigue de cerca tu coste de API. Cobrar por petición o por resultado es más fácil para el cliente, pero la variación la asumes tú. Mide el consumo de peticiones reales, calcula con un percentil alto en vez de la media, limita la salida y fija límites de uso. No existe un margen estándar sobre el coste de tokens.' }, { 'q': '¿Cuál es el límite de tokens de ChatGPT?', 'a': 'La [página de precios](https://chatgpt.com/pricing) de OpenAI indica ventanas de contexto por plan: modelos Instant, 27K tokens en Free, 54K en Go y Plus y 128K en Pro; modelos de razonamiento, 256K en Go y Plus y 400K en Pro. Una parte se reserva para instrucciones del sistema. En la API, GPT-6.2 Sol tiene una ventana de 1.050.000 tokens.' }
          ]
        },
        relatedReading: {
          title: 'Lecturas relacionadas',
          items: [
            '[Cómo funcionan realmente los LLMs](/es/prompt-engineering/how-llms-actually-work) — tokenización, context windows y parámetros de inferencia que generan estos costes',
            '[System prompt vs user prompt](/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — cómo la longitud del system prompt afecta directamente al coste en tokens de cada llamada',
            '[Context windows explicadas](/es/prompt-engineering/context-windows-explained-why-ai-forgets) — el problema de perderse en el medio y cómo el tamaño del context window afecta al coste y a la calidad',
            '[Instalar Ollama](/es/local-llms/how-to-install-ollama) — configura inferencia local sin coste por token para flujos de alto volumen o sensibles a la privacidad',
            '[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) — requisitos de RAM de los modelos locales que sustituyen a las APIs cloud',
            '[Mejores LLMs locales en 2026](/es/local-llms/best-local-llms-2026) — qué modelos locales pueden sustituir a las APIs cloud según el tipo de tarea',
          ]
        },
        sources: {
          title: 'Fuentes y lecturas adicionales',
          items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)']
        }
      }
    },
    ar: {
      theme: 'Fundamentals', 
      designSkin: 'hub',
      heroImage: '/images/tokens-costs-limits-overview-hero-ar.webp',
      title: 'الرموز والتكاليف والحدود: اقتصاديات استدعاء الذكاء الاصطناعي في ⁨2026⁩',
      intro: 'كل استدعاء لـ API للذكاء الاصطناعي يُقاس ويُحتسب بالرموز — الوحدة التي تتحكم في ما يمكن للنموذج معالجته وكمية ما تدفع. فهم الرموز هو أساس الاستدعاء الفعّال والاقتصادي.',
      publishDate: '2026-03-22',
      dateModified: '2026-12-13',
      seoTitle: 'رموز ⁨LLM⁩ وتكاليفها وحدودها ⁨2026⁩: الاقتصاد الكامل',
      metaDescription: '⁨1M⁩ رمز إدخال يكلف $⁨2⁩–⁨4⁩ في ⁨GPT-6.2 Sol⁩ و⁨Claude⁩. افهم احتساب الرموز ومعدلات الحدود واختيار نموذج ⁨LLM⁩ المناسب لتخفيض تكاليفك الشهرية.',
      readTime: '١٣ دقيقة للقراءة',
      primaryTerm: 'رموز LLM',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'الرموز والتكاليف والحدود: اقتصاديات استدعاء الذكاء الاصطناعي في 2026',
        description: 'تعلّم كيف تتحكم الرموز في تكاليف وحدود الذكاء الاصطناعي. افهم نماذج التسعير وحدود المعدل واستراتيجيات تحسين الإنفاق على GPT-6.2 Sol وClaude وGemini والنماذج المحلية.',
        datePublished: '2026-03-22',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        inLanguage: 'ar',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        keywords: ['رموز', 'تكاليف API', 'حدود المعدل', 'هندسة الطلبات', 'GPT-6', 'Claude', 'Gemini', 'تحسين التكاليف', 'نماذج LLM المحلية'],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'اختيار نموذج الذكاء الاصطناعي حسب نوع المهمة — دليل تحسين التكاليف',
        description: 'أي نموذج ذكاء اصطناعي يجب استخدامه لكل نوع مهمة لتقليل تكلفة API دون التضحية بجودة المخرجات، اعتبارًا من 2026.',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'التصنيف البسيط أو مهام نعم/لا',
            description: 'استخدم GPT-6 Luna أو Gemini 3.5 Flash-Lite — سعر الرمز أرخص من GPT-6.2 Sol بمقدار 4–20 ضعفًا. وClaude Haiku 5.5 أرخص بعشرين ضعفًا. تحقق من الدقة بأمثلتك الخاصة.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'أسئلة وأجوبة واقعية قصيرة',
            description: 'استخدم GPT-6 Luna أو Claude Haiku 5.5 — أرخص بـ 4-20 مرة من النماذج المتقدمة. مناسب لمهام البحث والأسئلة ذات الإجابة الواحدة واستخراج الكيانات.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'التحليل المعقد أو توليد الأكواد',
            description: 'استخدم GPT-6.2 Sol أو Claude Opus 5.5 — القدرة المتقدمة مطلوبة للاستدلال متعدد الخطوات وتصحيح الأخطاء والتوليف التقني.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'الكتابة الإبداعية الطويلة',
            description: 'استخدم Claude Opus 5.5 أو GPT-6.2 Sol — يتفوق كلاهما في جودة السرد المستمرة واتساق الأسلوب عبر المخرجات الطويلة.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'سير العمل الخاص أو الآلي عالي الحجم',
            description: 'استخدم نموذجًا محليًا عبر Ollama أو LM Studio — بدون تكلفة API لكل رمز. يتطلب استثمارًا في VRAM؛ الأنسب للمهام التي تكون فيها الجودة "الجيدة بما يكفي" مقبولة.',
          }
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html',
      gammaDescription: 'يتناول العرض التقديمي: أسعار الرموز وحدود المعدل واختيار النماذج واستراتيجيات تقليل التكاليف. نزّل PDF كبطاقة مرجعية لاقتصاديات رموز الذكاء الاصطناعي.',
      sections: {
        definition: {
          title: 'ما هو الرمز؟',
          snippets: [
            { type: 'in-one-sentence', text: 'الرمز (token) هو أصغر وحدة نصية يعالجها النموذج — نحو ثلاثة إلى أربعة محارف، أي ثلاثة أرباع كلمة إنجليزية تقريباً — وتُحاسَب على كل رمز داخل وكل رمز خارج.' },
            { type: 'in-plain-terms', text: 'النماذج لا تقرأ كلمات بل شظايا. فكلمة "ChatGPT" رمزان لا رمز واحد. لهذا تكلّف الجملة نفسها أكثر بالألمانية أو اليابانية منها بالإنجليزية، ولهذا يكلّفك البرومبت المُطوَّل مالاً حقيقياً قبل أن يجيب النموذج بشيء.' },
          ],
          content: [
            '**الرمز هو أصغر وحدة نصية يعالجها نموذج الذكاء الاصطناعي — نحو 3–4 أحرف أو ¾ من كلمة إنجليزية.** في النص الإنجليزي، تُعدّ "ChatGPT" رمزَين، و"Hello, how are you?" نحو 5–6 رموز. كثيرًا ما تحتاج اللغات الأخرى إلى رموز أكثر للمحتوى نفسه، ويقسّم كل نموذج النص بطريقته. يُحتسب عليك كل رمز في طلبك (مدخلات) وكل رمز يُنتجه النموذج.',
            'النماذج لا "تفكر" بالكلمات أو الأحرف. داخليًا، تحوّل النصوص إلى معرّفات رموز وتعالجها رقميًا.',
            'باختصار: الرمز هو أصغر وحدة نصية يعالجها نموذج الذكاء الاصطناعي — نحو 3–4 أحرف أو ¾ من كلمة إنجليزية — ويُحتسب عليك كل رمز دخلًا وكل رمز خرجًا.'
          ]
        },
        tldr: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            'الرموز هي وحدة التكلفة والمعالجة للذكاء الاصطناعي. نحو 3–4 أحرف = رمز واحد في الإنجليزية؛ اللغات الأخرى تحتاج رموزًا أكثر.',
            'تدفع بشكل منفصل لرموز المدخلات والمخرجات — رموز المخرجات تكلف عادةً 5–8 أضعاف أكثر.',
            'يشمل عدّ الرموز طلبات النظام وكامل سجل المحادثة والملفات المرفقة والصور — ليس فقط رسالتك الأخيرة.',
            'حدود المعدل موجودة لمنع إساءة الاستخدام وضمان التوزيع العادل للموارد.',
            'استخدام النموذج المناسب للمهمة يقلل التكلفة بمقدار 10–50 ضعفًا.',
            'نماذج LLM المحلية عبر Ollama أو LM Studio لا تكلف شيئًا للـ API لكل رمز لكنها تتطلب استثمارًا في VRAM.'
          ]
        },
        tokenCounting: {
          title: 'كيف يعمل عدّ الرموز عمليًا',
          content: '**كل عنصر في استدعاء API — طلب النظام وسجل المحادثة والرسالة الجديدة والملفات ومخرجات النموذج — يستهلك رموزًا من حصتك.**',
          items: [
            '**طلب النظام:** يُعدّ مرة واحدة لكل رسالة. طلب نظام من 200 كلمة = ~250 رمزًا في كل استدعاء API.',
            '**سجل المحادثة الكامل:** مضمّن في كل طلب ما لم يُلخَّص أو يُحذف صراحةً.',
            '**رسالة المدخلات:** تُعدّ كما هي.',
            '**الملفات أو الصور المرفقة:** تعتمد التكلفة على الحجم. توثّق Anthropic نحو 1,300 رمز لصورة بحجم 1,000×1,000 بكسل (وحتى نحو 4,800 للصور الكبيرة في أحدث نماذجها)، وعادةً 1,500–3,000 رمز لكل صفحة PDF.',
            '**مخرجات النموذج:** الإجابة المُنتجة تُعدّ كاملةً بمعدلات رموز المخرجات (عادةً 5–8 أضعاف أعلى من معدلات المدخلات).',
            '**مثال عملي:** طلب النظام (300) + سؤال 1 (150) + إجابة 1 (200) + سؤال 2 (200) + إجابة 2 (300) + سؤال 3 (100) = 1.250 رمزًا. عند إرسال السؤال 3، تدفع مجددًا لكامل السجل بالإضافة إلى مخرجات الإجابة 3.'
          ]
        },
        pricing: {
          title: 'الأسعار عبر مزودي الخدمة السحابية',
          content: [
            'تختلف الأسعار كثيرًا حسب قدرة النموذج. جميع الأرقام أدناه أسعار معلنة بالدولار حتى 13 ديسمبر 2026. في هذه القائمة تكلف رموز المخرجات من 5 إلى 8 أضعاف رموز المدخلات، وهنا تتراكم التكلفة أسرع. اختيار النموذج هو أكبر وسيلة للتحكم في التكلفة — راجع [كيف تختار بين GPT-6 وClaude وGemini](/ar/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model).',
            'تبلغ تكلفة Gemini 3.8 Flash $0.75 / $3.75 حتى 31 ديسمبر 2026 و$1.50 / $7.50 من 1 يناير 2027. وتكلفة Claude Haiku 5.5 هي $0.10 / $0.50 للأوامر حتى 100,000 رمز و$0.50 / $2.50 فوق ذلك. تسري أسعار GPT على الطلبات حتى 272,000 رمز إدخال. أُوقف دعم Gemini 4 Argon: بدءًا من 15 ديسمبر 2026 تحوّل Google طلباته إلى Gemini 4 Carbon.', 'تحقق من الأسعار الحالية: [أسعار OpenAI](https://developers.openai.com/api/docs/pricing) · [أسعار Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [أسعار Google](https://aistudio.google.com/docs/pricing)', '**ثلاثة أمور تغيّر الفاتورة إلى جانب السعر المعلن.** التخزين المؤقت للأوامر: المدخلات المتكررة المقروءة من الذاكرة المؤقتة أرخص كثيرًا (GPT-6.2 Sol ‏$0.10 وClaude Opus 5.5 ‏$0.20 لكل مليون رمز)، وقد تكون للكتابة فيها تكلفة إضافية. المعالجة على دفعات: تحتسب OpenAI وAnthropic نصف السعر لهذه النماذج. الاستدلال: تُحتسب رموز التفكير ضمن المخرجات. وتبيّن كل استجابة من API عدد الرموز المستخدمة.'
          ],
          columns: ['النموذج', 'المدخلات (لكل مليون رمز)', 'المخرجات (لكل مليون رمز)'],
          rows: [
            { 'النموذج': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', 'المدخلات (لكل مليون رمز)': '$2.00', 'المخرجات (لكل مليون رمز)': '$10.00' },
            { 'النموذج': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', 'المدخلات (لكل مليون رمز)': '$4.00', 'المخرجات (لكل مليون رمز)': '$20.00' },
            { 'النموذج': 'Google [Gemini 4 Carbon](https://gemini.google.com)', 'المدخلات (لكل مليون رمز)': '$4.00', 'المخرجات (لكل مليون رمز)': '$20.00' },
            { 'النموذج': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', 'المدخلات (لكل مليون رمز)': '$0.10', 'المخرجات (لكل مليون رمز)': '$0.50' },
            { 'النموذج': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', 'المدخلات (لكل مليون رمز)': 'من $0.10', 'المخرجات (لكل مليون رمز)': 'من $0.50' },
            { 'النموذج': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', 'المدخلات (لكل مليون رمز)': '$0.75', 'المخرجات (لكل مليون رمز)': '$3.75' },
            { 'النموذج': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'المدخلات (لكل مليون رمز)': '$0.30', 'المخرجات (لكل مليون رمز)': '$2.50' }, { 'النموذج': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', 'المدخلات (لكل مليون رمز)': '$2.00', 'المخرجات (لكل مليون رمز)': '$10.00' }, { 'النموذج': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', 'المدخلات (لكل مليون رمز)': '$8.00', 'المخرجات (لكل مليون رمز)': '$40.00' },
          ],
          tableFormat: true
        },
        rateLimits: {
          title: 'حدود المعدل',
          content: '**حدود المعدل هي سقوف على عدد الطلبات التي يمكنك إجراؤها في الدقيقة (RPM)، وكمية الرموز التي يمكنك معالجتها في الدقيقة (TPM)، أو الرموز في اليوم (TPD).**',
          items: [
            '**الطلبات في الدقيقة (RPM):** عدد استدعاءات API التي يمكنك إجراؤها في نافذة 60 ثانية.',
            '**الرموز في الدقيقة (TPM):** إجمالي إنتاجية الرموز. طلب واحد كبير يمكن أن يستهلك حصة TPM الكاملة في ثوانٍ.',
            '**السيناريوهات الشائعة التي تصل فيها إلى الحدود:** الأنابيب الآلية، ومهام المعالجة الدفعية الكبيرة، أو مستخدمو المستوى المجاني في حالات الذروة.',
            '**أمثلة منشورة:** تذكر OpenAI ‏5,000 طلب و1,000,000 رمز في الدقيقة لنماذج GPT Sol في مستوى Build. وتذكر Anthropic ‏4,000 طلب و2,000,000 رمز إدخال و400,000 رمز إخراج في الدقيقة لـ Claude Opus 5.5 في مستوى Start. وتعرض Google حدود Gemini الخاصة بك في AI Studio. راجع صفحة حسابك لأن الحدود تختلف حسب النموذج والمستوى.',
            '**استراتيجيات الحل:** اجمع المهام الصغيرة في طلبات أكبر، وأضف تأخيرات بين الطلبات، أو ارقَّ إلى حساب مستوى أعلى.'
          ]
        },
        promptDesign: {
          title: 'كيف يتحكم تصميم الطلب في التكاليف',
          content: [
            '**لماذا يخفض طلب النظام الأقصر التكلفة:** تُحتسب رموز الإدخال في كل استدعاء، لذا يكلّف طلب النظام المكوّن من 500 رمز أكثر في كل طلب من طلب مكوّن من 200 رمز، أيًا كان النموذج. احذف التعليمات التي لا تغيّر النتيجة، ثم تحقق من الجودة باستخدام طلباتك الخاصة بعد التقصير. ويتوافق ذلك مع [كيف تستدعي للسرعة](/ar/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed): الكفاءة تقلّل زمن الاستجابة والتكلفة معًا.',
            '**كل رمز غير ضروري في طلبك يُهدر المال — والتكاليف تتراكم أسرع لأن طلبك بالكامل يُعاد إدراجه في كل استدعاء API داخل المحادثة.** تقليص طلب نظام من 500 رمز إلى 300 رمز يوفر $0.0004 لكل استدعاء، لكن عند 1.000 استدعاء يوميًا هذا $0.40/يوم أو $146/سنة.',
          ],
          items: [
            '**قلّص السياق بشكل مكثف:** لا تكرر ما يعرفه النموذج بالفعل. بدلًا من "سأل المستخدم X. أجبته Y. والآن يسأل Z"، أدرج Z فقط.',
            '**استخدم قيودًا صريحة للطول:** "أجب في 3 نقاط" أو "بحد أقصى 100 كلمة" يفرض الإيجاز ويمنع المخرجات المُسهبة الأعلى تكلفة.',
            '**تجنّب الحشو في طلبات النظام:** كل كلمة حشو تكلف مالًا. "أنت مساعد خبير يساعد المستخدمين" = 10 رموز. "أنت مساعد خبير" = 6 رموز. وكلاهما ينقل المعنى نفسه.',
            '**مثال: طلب نظام منتفخ مقابل طلب مقلّص:**',
            '[طلب سيئ] "أنت مساعد ذكاء اصطناعي مفيد بمعرفة واسعة عبر مجالات كثيرة. تساعد المستخدمين بتقديم إجابات مفصّلة وشاملة لأسئلتهم. كن دائمًا مستفيضًا واشرح استدلالك خطوة بخطوة. تجنّب الإيجاز — المستخدمون يقدّرون الشروح المستفيضة."',
            '[طلب جيد] "أنت مساعد خبير. قدّم إجابات دقيقة ومفصّلة. اشرح استدلالك."',
            'فارق الرموز: السيئ = 55 رمزًا، الجيد = 13 رمزًا. عند 100 استدعاء يوميًا: 42 × 100 × 30 يومًا × ($2.00 لكل مليون رمز مدخل) ≈ توفير $0.25 شهريًا من طلب مقلّص واحد فقط.',
          ]
        },
        howToStart: {
          title: 'كيفية تقليل تكاليف API لـ LLM في 5 خطوات',
          numberedItems: [
            'طابق النموذج مع تعقيد المهمة: استخدم GPT-6 Luna أو Claude Haiku 5.5 للتصنيف البسيط والأسئلة والأجوبة — Luna أرخص بـ 25 ضعفًا من GPT-6.2 Sol، وHaiku 5.5 أرخص بـ 5–6 مرات',
            'لخّص سجل المحادثة كل 5 جولات: يمنع إعادة احتساب السجل الكامل في كل استدعاء',
            'قيّد طول المخرجات صراحةً: "أجب في 3 نقاط" أو "بحد أقصى 100 كلمة" يمنع الإجابات المطوّلة',
            'قلّص طلبات النظام إلى الجوهري: احذف عبارات الحشو',
            'جرّب نماذج LLM المحلية عبر Ollama لمسارات العمل الخاصة عالية الحجم: تكلفة API صفر لكل رمز'
          ]
        },
        modelSelection: {
          title: 'اختيار النموذج الصحيح للمهمة الصحيحة',
          content: '**ليست كل مهمة تتطلب OpenAI GPT-6.2 Sol أو Anthropic Claude Opus.**',
          columns: ['نوع المهمة', 'النموذج الموصى به', 'التكلفة مقارنة بـ GPT-6.2 Sol'],
          rows: [
            { 'نوع المهمة': 'تصنيف بسيط / نعم-لا', 'النموذج الموصى به': '[GPT-6 Luna](https://openai.com/chatgpt) أو [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'التكلفة مقارنة بـ GPT-6.2 Sol': 'أرخص بـ 12–25 ضعفًا' },
            { 'نوع المهمة': 'أسئلة وأجوبة واقعية قصيرة', 'النموذج الموصى به': 'GPT-6 Luna أو Claude Haiku 5.5', 'التكلفة مقارنة بـ GPT-6.2 Sol': 'أرخص بـ 5–25 ضعفًا' },
            { 'نوع المهمة': 'تحليل معقد أو كود', 'النموذج الموصى به': '[GPT-6.2 Sol](https://openai.com/chatgpt) أو [Claude Opus 5.5](https://www.anthropic.com/claude)', 'التكلفة مقارنة بـ GPT-6.2 Sol': 'مرجع' },
            { 'نوع المهمة': 'كتابة إبداعية طويلة', 'النموذج الموصى به': 'Claude Opus 5.5 أو GPT-6.2 Sol', 'التكلفة مقارنة بـ GPT-6.2 Sol': 'مرجع' },
            { 'نوع المهمة': 'مسارات عمل خاصة عالية الحجم', 'النموذج الموصى به': 'نموذج محلي عبر [Ollama](https://ollama.com/library/llama3.1)', 'التكلفة مقارنة بـ GPT-6.2 Sol': 'تكلفة API صفر' }
          ],
          tableFormat: true
        },
        localLLMs: {
          title: 'نماذج LLM المحلية — خيار بلا تكلفة',
          content: '**النماذج المحلية عبر Ollama أو LM Studio لا تكلف شيئًا للـ API لكل رمز — تدفع فقط للأجهزة (VRAM والكهرباء).**',
          items: [
            '**تكاليف العتاد:** حجم تنزيل Llama 3.1 8B في Ollama هو 4.9 GB ويتسع له معالج رسومي بذاكرة VRAM نحو 8 GB؛ وحجم إصدار 70B هو 43 GB. ذاكرة المعالج الرسومي هي العامل المحدِّد.',
            '**مقايضة القدرة:** النماذج المحلية ممتازة للتصنيف والتلخيص والمهام المتكررة. تعاني مع الاستدلال متعدد الخطوات.',
            '**زمن الاستجابة:** تعتمد السرعة محليًا على حجم النموذج وعتادك، وفي السحابة على الشبكة وحمل المزود. قِس الاثنين بأوامرك الخاصة.',
            '**متى تستخدم المحلي:** الأتمتة عالية الحجم، البيانات الحساسة للقانون الأوروبي، أو مسارات العمل الحرجة.',
            '**متى تستخدم السحابة:** التطبيقات الحساسة للكمون أو التحليلات لمرة واحدة حيث تكلفة API ضئيلة.'
          ]
        },
        regionalContext: {
          title: 'السياق الإقليمي',
          content: [
            '**الاتحاد الأوروبي / GDPR** إذا احتوت أوامرك على بيانات شخصية وأرسلتها إلى API ذكاء اصطناعي سحابية، فقد تنطبق قواعد GDPR الخاصة بمعالج البيانات (المادة 28، اتفاقية معالجة)، وعند النقل خارج الاتحاد قواعد النقل الدولي. هذا العمل جزء من تكلفة كل استدعاء ولا يظهر في جداول الأسعار. هذه معلومات عامة وليست استشارة قانونية.',
            'مع نموذج محلي عبر Ollama تُعالَج الأوامر على عتادك الخاص، فلا يستلمها أي مزود ذكاء اصطناعي. وتبقى التزاماتك الأخرى بموجب GDPR سارية. ومع الحجم الكبير قد يكون الاستدلال المحلي مجديًا اقتصاديًا رغم تكلفة العتاد.',
            'يمكن للمؤسسات الألمانية التي تعمل وفق BSI IT-Grundschutz استخدام سجلات رموز API عند توثيق تدفقات البيانات. ويعود تقدير كفايتها إلى تقييمكم.',
            '**اليابان** كثيرًا ما يُقسَّم النص الياباني إلى رموز أكثر من النص الإنجليزي المماثل في المعنى، لكن الفرق يعتمد على أداة الترميز في النموذج. قبل وضع الميزانية، احسب عيناتك اليابانية في كل نموذج، ومنها النماذج المحلية مثل Qwen3.',
            '**الصين** قد يقيّد قانون أمن البيانات الصيني (数据安全法) والقواعد المرتبطة به إرسال بيانات الأعمال إلى الخارج، فاستشر مختصًا قانونيًا قبل استخدام API سحابية أجنبية. الاستدلال المحلي، مثلًا باستخدام Qwen3 (علي بابا)، يُبقي البيانات على خوادمك.'
          ]
        },
        promptquorumHelps: {
          title: 'كيف يساعدك PromptQuorum في إدارة تكاليف الرموز',
          content: [
            '**يستخدم PromptQuorum نموذجَي LLM: نموذج خلفي (Backend) ونموذج أمامي (Frontend) هو النموذج الذي تختاره للإجابة عن سؤال طلبك.** يعمل النموذج الخلفي على تحسين طلبك وتشغيل تحليل توافق Quorum عبر عدة نماذج أمامية. على عكس واجهات الدردشة أحادية النموذج، يجعل PromptQuorum استخدام الرموز مرئيًا وقابلاً للتصرف.',
            '**رموز النموذج الخلفي مرئية دائمًا.** تعتمد رؤية رموز النموذج الأمامي على كيفية وصولك إلى النموذج:',
            '- **الواجهات العامة** (Copilot، دردشة Claude العامة عبر الويب): رموز النموذج الأمامي غير مرئية — تظهر رموز النموذج الخلفي فقط.',
            '- **النماذج المحلية** (LM Studio، Ollama): رموز النموذج الأمامي مرئية — يعمل على جهازك، ويرى PromptQuorum استخدام الرموز مباشرةً.',
            '- **واجهات API** (OpenAI، Anthropic): يعتمد الأمر. مع التكامل المباشر لواجهة API، تكون رموز النموذج الأمامي مرئية. عبر نقطة نهاية طرف ثالث أو واجهة عامة، لا تكون مرئية.',
            '**اختر النموذج بحسب المهمة:** تُدرج النماذج الأصغر ضمن تشكيلة المزوّد بأسعار أقل بكثير لكل رمز مقارنةً بالنماذج الرائدة (راجع قوائم الأسعار التي ينشرها المزوّدون). وفي مهام الاستخراج والتصنيف البسيطة تكفي غالبًا، لكن النتائج تختلف باختلاف المهمة، لذا جرّب عيّنة من طلباتك الخاصة على النموذجين قبل التبديل.'
          ]
        },
        recipes: {
          title: 'وصفات تكاليف الرموز — سيناريوهات شائعة',
          content: 'استخدم هذه القوالب كنقاط انطلاق لتحسين التكاليف في مسارات عمل محددة.',
          items: [
            '**"بحث سريع / مهمة نعم-لا":** استخدم GPT-6 Luna أو Gemini 3.5 Flash-Lite. طلب نظام أدنى (≤50 رمزًا). بلا سجل. التكلفة لكل مهمة: ~$0.00005–0.0005.',
            '**"مهمة بحث طويلة (5–10 جولات)":** استخدم Claude Opus 5.5 واستبدل السجل بملخص كل 5 جولات. مثال: 20,000 رمز إدخال و4,000 رمز إخراج على Opus 5.5 تكلف نحو $0.16.',
            '**"خط أنابيب آلي / معالجة دفعية":** استخدم GPT-6 Luna للتصفية (أرخص بـ 25 ضعفًا). تصعيد إلى GPT-6.2 Sol فقط للتوليف النهائي.',
            '**"مسار عمل حساس للخصوصية":** وجّه إلى Ollama المحلي. تكلفة API صفر.',
            '**"مقارنة مخرجات النماذج":** أرسل الأمر نفسه إلى GPT-6.2 Sol وClaude Opus 5.5 وGPT-6 Luna، وقارن الجودة والتكلفة واختر الأرخص الذي يحقق معيارك. مع 500 رمز إدخال و500 إخراج لكل نموذج تكون التكلفة أقل من $0.02.'
          ]
        },
        mistakes: {
          title: 'الأخطاء الشائعة التي تُضخّم فاتورة الرموز',
          content: 'تجنّب هذه الأنماط المُهدِّرة للرموز.',
          items: [
            '**إرسال سجل المحادثة الكامل في كل استدعاء:** لخّص كل 5 جولات أو استخدم تخزين الطلبات مؤقتًا.',
            '**استخدام نموذج عالي القدرة لمهام بسيطة:** فارق التكلفة: 25 ضعفًا في المهام البسيطة.',
            '**عدم تقييد طول المخرجات:** "لخّص في 50 كلمة" يكلف 8 أضعاف أقل من "أخبرني عن X".',
            '**تكرار طلبات النظام الطويلة في كل استدعاء:** استخدم تخزين الطلبات مؤقتًا إذا كانت API تدعمه.',
            '**نسيان رموز الصور:** صورة بحجم 1,000×1,000 بكسل تعادل نحو 1,300 رمز في Claude، وقد تبلغ الصور الكبيرة نحو 4,800. صغّر الصور أو اقتصّها قبل رفعها.',
            '**اختبار صيغ كثيرة بالسعر الكامل:** 20 صيغة تكلف نحو 20 ضعف استدعاء واحد. اختبر على عينة صغيرة، واستخدم API الدفعات (نصف السعر لدى OpenAI وAnthropic) عندما يمكن للنتائج الانتظار.',
            '**تبديل النموذج في منتصف المحادثة:** كل استدعاء يعيد إرسال السجل، ولا يستطيع النموذج الجديد استخدام الذاكرة المؤقتة للسابق، فيُحتسب أول استدعاء بعد التبديل بالسعر غير المخزّن.'
          ]
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            { q: 'ما هو الرمز في الذكاء الاصطناعي؟', a: 'الرمز هو أصغر وحدة نصية يعالجها نموذج الذكاء الاصطناعي — نحو 3–4 أحرف أو ¾ من كلمة إنجليزية. تُعدّ "ChatGPT" رمزَين. يُحتسب عليك كل رمز مدخل وكل رمز مخرج، وعادةً ما تكلف رموز المخرجات 5–8 أضعاف رموز المدخلات.' },
            { q: 'كم تكلف GPT-6.2 Sol لكل رمز؟', a: 'تكلف GPT-6.2 Sol $2.00 لكل مليون رمز مدخل و$10.00 لكل مليون رمز مخرج. تكلف GPT-6 Luna $0.10 لكل مليون مدخل و$0.50 لكل مليون مخرج — أرخص بنحو 25 ضعفًا للمهام التي لا تتطلب القدرة الكاملة لـ GPT-6.2 Sol.' },
            { q: 'كيف تعمل حدود المعدل؟', a: 'حدود المعدل تقيّد الطلبات في الدقيقة (RPM) والرموز في الدقيقة (TPM)، وتختلف حسب المزود والنموذج والمستوى. أمثلة: تذكر OpenAI ‏5,000 RPM و1,000,000 TPM لنماذج GPT Sol في مستوى Build، وتذكر Anthropic ‏4,000 RPM و2,000,000 TPM إدخال لـ Claude Opus 5.5 في مستوى Start. وزّع الطلبات، وأرسل غير العاجل على دفعات، أو انتقل إلى مستوى أعلى.' },
            { q: 'كم رمزًا يحتوي مقال أو تقرير نموذجي؟', a: 'مقال إنجليزي من 1,000 كلمة يعادل نحو 1,300 رمز. توثّق Anthropic ‏1,500–3,000 رمز لكل صفحة PDF، فقد يبلغ ملف من 10 صفحات 15,000–30,000 رمز. وصورة 1,000×1,000 بكسل نحو 1,300 رمز في Claude. ويختلف العد لدى المزودين الآخرين.' },
            { q: 'لماذا فاتورة API الخاصة بي أعلى مما توقعت حتى مع طلبات قصيرة؟', a: 'ثلاثة أسباب شائعة: (1) ترسل السجل الكامل في كل استدعاء. (2) طلب نظامك طويل. (3) تستخدم نموذجًا عالي القدرة لمهام بسيطة.' },
            { q: 'هل يعني طلب النظام الأطول دائمًا مخرجات أفضل؟', a: 'لا. طلب نظام مصمم جيدًا من 100 رمز غالبًا يتفوق على طلب مطوّل من 500 رمز. الجودة تتفوق على الكمية.' },
            { q: 'متى يجب أن أستخدم نموذج LLM محلي بدلاً من API سحابي؟', a: 'استخدم نماذج LLM المحلية من أجل: الأتمتة عالية الحجم (1.000+ استدعاء/يوم)، البيانات الحساسة لـ GDPR حيث يجب ألا تغادر أي بيانات شخصية بنيتك التحتية، أو خطوط الأنابيب الحساسة للتكلفة حيث تكون الجودة كافية. استخدم واجهات API السحابية من أجل: التطبيقات الحساسة للكمون، مهام الاستدلال المعقدة، أو التحليلات لمرة واحدة حيث تكون تكلفة API ضئيلة.' },
            { q: 'كيف يمكنني تقليل تكاليف رموز API للذكاء الاصطناعي؟', a: 'سبع استراتيجيات: قلّص طلبات النظام، قيّد طول المخرجات، لخّص سجل المحادثة كل 5 جولات، استخدم نماذج أرخص للمهام البسيطة، تجنّب إرسال سجل المحادثة الكامل، صغّر حجم الصور قبل الرفع، وادمج استدعاءات الاختبار بدلاً من تشغيلها يدويًا.' },
            { q: 'كم رمزًا يستخدم طلب الذكاء الاصطناعي النموذجي؟', a: 'لا يوجد رقم ثابت. تقديرًا للإنجليزية: السؤال القصير أقل من 30 رمزًا، والفقرة نحو 100، والأمر المتضمن أمثلة بضع مئات. ويضاف إليها أمر النظام وسجل المحادثة والمستندات وقد تبلغ الآلاف. وتبيّن استجابة API العدد الدقيق.' },
            { q: 'ماذا يعني أن يحتوي الطلب على 3.000 رمز؟', a: '3,000 رمز تعادل نحو 2,250 كلمة إنجليزية، أي أربع إلى خمس صفحات. ويعني ذلك في الأمر عادةً أمر نظام طويلًا أو سجل محادثة أو مستندًا مرفقًا.' },
            { q: 'كم تكلف كل طلب ذكاء اصطناعي عبر النماذج المختلفة؟', a: 'تعتمد تكلفة كل طلب على طول الطلب والمخرجات. الأسعار المعلنة لكل مليون رمز (مدخلات / مخرجات): GPT-6 Luna بسعر $0.10 / $0.50؛ Claude Haiku 5.5 من $0.10 / $0.50؛ Gemini 3.5 Flash-Lite بسعر $0.30 / $2.50؛ GPT-6.2 Sol بسعر $2.00 / $10.00؛ Claude Opus 5.5 بسعر $4.00 / $20.00.' },
            { q: 'كيف تُحتسب رموز طلبات الذكاء الاصطناعي؟', a: 'تُحتسب الرموز بتقسيم النص إلى وحدات من 3–4 أحرف (نحو ¾ من الكلمات الإنجليزية). تُحتسب طلبات النظام وسجل المحادثة والصور والملفات المرفقة والمخرجات كلها. تعرض معظم مزودي API عدد الرموز الدقيق في الاستجابات. الطلبات الأقصر والمخرجات المقيّدة تقلل استهلاك الرموز.' },
            { q: 'كم رمزًا يحتوي طلب من 1.000 كلمة؟', a: 'أمر من 1,000 كلمة يعادل نحو 1,300 رمز بالإنجليزية. وكثيرًا ما تحتاج اللغات الأخرى إلى أكثر. يعتمد العدد الدقيق على الكلمات وأداة الترميز في النموذج.' },
            { q: 'هل تعتمد حدود الرموز على طلب واحد أم على المحادثة بأكملها؟', a: 'تنطبق حدود الرموز على كامل سجل المحادثة، بما في ذلك جميع طلبات النظام والرسائل السابقة والمستندات المسترجعة والطلب الحالي. تتراكم حدود المعدل (الرموز في الدقيقة) عبر جميع استدعاءات API خلال ذلك الإطار الزمني، وليس لطلب واحد فقط.' },
            { q: 'كم عدد الطلبات التي يمكن الحصول عليها من مليون رمز؟', a: 'مع مليون رمز: 2.000–6.667 طلبًا إذا بلغ متوسط كل طلب 150–500 رمز. طلبات GPT-6 Luna (~300 رمز) = ~3.333 طلبًا. طلبات GPT-6.2 Sol (~500 رمز) = ~2.000 طلب. يعتمد العدد الفعلي على حجم الطلب وطول المخرجات.' },
            { q: 'هل يقلل تحسين الطلبات تكاليف API بشكل كبير؟', a: 'نعم إذا كان الأمر يُعاد استخدامه كثيرًا. تقليصه من 500 إلى 300 رمز يوفر $0.0004 لكل استدعاء على GPT-6.2 Sol، أي $146 سنويًا عند 1,000 استدعاء يوميًا. وتحديد طول المخرجات واختيار النموذج أكبر أثرًا: سعر الرمز في GPT-6 Luna يساوي جزءًا من عشرين من GPT-6.2 Sol.' }, { 'q': 'كم يكلف رمز الذكاء الاصطناعي الواحد؟', 'a': 'تُسعَّر واجهات API لكل مليون رمز. بسعر $2.00 لكل مليون رمز إدخال (GPT-6.2 Sol) تكلف 1,000 رمز $0.002، وبسعر $0.10 (GPT-6 Luna) تكلف $0.0001. ورموز المخرجات أغلى.' }, { 'q': 'هل تستهلك الأوامر الأطول رموزًا أكثر وتكلف أكثر؟', 'a': 'نعم. تُحتسب المدخلات لكل رمز، فالأمر الأطول بمرتين يكلف نحو ضعف تكلفة الإدخال في كل استدعاء. وتؤثر الصياغة أيضًا: الحشو والسياق المكرر يزيدان الرموز. وكثيرًا ما يكون طول الرد أكثر تأثيرًا لأن رمز المخرجات أغلى.' }, { 'q': 'ماذا يعني حد 6,000 رمز في الدقيقة؟', 'a': 'يمكن لحسابك معالجة نحو 6,000 رمز في الدقيقة على ذلك النموذج. طلبان بحجم 3,000 رمز يستنفدانه، وتتلقى الاستدعاءات التالية خطأ (HTTP 429) حتى تعود السعة. قصّر الأوامر، وحدد حدًا واقعيًا لطول المخرجات، ووزّع الطلبات.' }, { 'q': 'هل تعدّ النماذج المختلفة الرموز بطرق مختلفة؟', 'a': 'نعم. لكل عائلة نماذج أداة ترميز خاصة. تذكر Anthropic أن Claude 4.7 وما بعده ينتج نحو 30% رموزًا أكثر للنص نفسه مقارنة بإصدارات Claude السابقة. قارن تكلفة المهمة المنجزة، لا سعر الرمز وحده.' }, { 'q': 'ما نموذج الذكاء الاصطناعي الأقل سعرًا للرمز؟', 'a': 'من بين نماذج الجدول، يملك GPT-6 Luna وClaude Haiku 5.5 (للأوامر حتى 100,000 رمز) أدنى سعر معلن: $0.10 للإدخال و$0.50 للإخراج لكل مليون رمز. النماذج المحلية بلا رسوم للرمز لكنها تحتاج عتادًا وكهرباء. لم يختبر PromptQuorum أي نموذج يحتاج أقل عدد من الرموز لمهمتك.' }, { 'q': 'كيف أسعّر منتج ذكاء اصطناعي إذا كانت تكلفة الرموز لكل طلب غير متوقعة؟', 'a': 'الفوترة بالرمز تتبع تكلفة API عن قرب. أما الفوترة بالطلب أو بالنتيجة فأسهل على العميل لكن التقلب يقع عليك. قِس استهلاك طلبات حقيقية، وسعّر على أساس مئين مرتفع لا المتوسط، وحدد طول المخرجات وحدود الاستخدام. لا يوجد هامش ربح قياسي على تكلفة الرموز.' }, { 'q': 'ما حد الرموز في ChatGPT؟', 'a': 'تعرض [صفحة الأسعار](https://chatgpt.com/pricing) لدى OpenAI نوافذ السياق حسب الخطة: نماذج Instant بحجم 27K رمز في Free و54K في Go وPlus و128K في Pro؛ ونماذج الاستدلال 256K في Go وPlus و400K في Pro. ويُحجز جزء لتعليمات النظام. وفي API تبلغ نافذة GPT-6.2 Sol ‏1,050,000 رمز.' }
          ]
        },
        relatedReading: {
          title: 'قراءات ذات صلة',
          items: [
            '[كيف تعمل نماذج اللغة الكبيرة فعلاً](/ar/prompt-engineering/how-llms-actually-work) — الترميز ونوافذ السياق ومعاملات الاستدلال التي تحدد هذه التكاليف',
            '[system prompt مقابل user prompt](/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — كيف يؤثر طول طلب النظام مباشرةً في تكلفة الرموز عند كل استدعاء API',
            '[نوافذ السياق مشروحة](/ar/prompt-engineering/context-windows-explained-why-ai-forgets) — مشكلة الضياع في المنتصف وكيف يؤثر حجم نافذة السياق في التكلفة والجودة',
            '[تثبيت Ollama](/ar/local-llms/how-to-install-ollama) — إعداد استدلال محلي بلا تكلفة لكل رمز لسير العمل عالي الحجم أو الحساس للخصوصية',
            '[شرح تكميم LLM](/ar/local-llms/llm-quantization-explained) — متطلبات ذاكرة الوصول العشوائي للنماذج المحلية التي تحل محل تكاليف واجهات API السحابية',
            '[أفضل نماذج LLM المحلية في 2026](/ar/local-llms/best-local-llms-2026) — أي النماذج المحلية يمكنها استبدال واجهات API السحابية لكل نوع مهمة',
          ]
        },
        sources: {
          title: 'المصادر والقراءات الإضافية',
          items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)']
        }
      }
    },
    pt: {
      theme: 'Fundamentals', 
      designSkin: 'hub',
      heroImage: '/images/tokens-costs-limits-overview-hero-pt.webp',
      title: 'Tokens, Custos e Limites: A Economia do Prompting de IA em 2026',
      intro: 'Cada chamada à API de IA é medida e cobrada em tokens — a unidade que controla tanto o que o modelo pode processar quanto quanto você paga. Entender os tokens é a base de um prompting eficiente e econômico.',
      publishDate: '2026-03-22',
      dateModified: '2026-12-13',
      seoTitle: 'Custos e Limites de Tokens de IA Explicados 2026',
      metaDescription: 'Cada prompt usa tokens, a unidade que controla os custos e limites da IA. Entenda a contagem, os preços de GPT-6/Claude/Gemini e a opção de LLM local.',
      readTime: '13 min de leitura',
      primaryTerm: 'Tokens de LLM',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: 'Tokens, Custos e Limites: A Economia do Prompting de IA em 2026',
        description: 'Aprenda como os tokens controlam os custos e limites da IA. Entenda os modelos de preços, os limites de taxa e as estratégias para otimizar gastos em GPT-6, Claude, Gemini e modelos locais.',
        datePublished: '2026-03-22',
        dateModified: '2026-12-13',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        inLanguage: 'pt-BR',
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
        keywords: ['tokens', 'custos de API', 'limites de taxa', 'prompt engineering', 'GPT-6', 'Claude', 'Gemini', 'otimização de custos', 'LLMs locais'],
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Seleção de modelo de IA por tipo de tarefa — Guia de otimização de custos',
        description: 'Qual modelo de IA usar para cada tipo de tarefa para minimizar o custo de API sem sacrificar a qualidade da saída, a partir de 2026.',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Classificação simples ou tarefas de sim/não',
            description: 'Use GPT-6 Luna ou Gemini 3.5 Flash-Lite — por token, de 4 a 20 vezes mais baratos que o GPT-6.2 Sol. O Claude Haiku 5.5 é 20 vezes mais barato. Teste a precisão com seus próprios exemplos.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Perguntas e respostas factuais curtas',
            description: 'Use GPT-6 Luna ou Claude Haiku 5.5 — 4–20× mais barato que os modelos de fronteira. Adequado para tarefas de consulta, perguntas de resposta única e extração de entidades.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Análise complexa ou geração de código',
            description: 'Use GPT-6.2 Sol ou Claude Opus 5.5 — capacidade de fronteira é necessária para raciocínio em múltiplas etapas, depuração e síntese técnica.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Escrita criativa longa',
            description: 'Use Claude Opus 5.5 ou GPT-6.2 Sol — ambos se destacam em qualidade narrativa sustentada e consistência de estilo em saídas longas.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Fluxos de trabalho privados ou automatizados de alto volume',
            description: 'Use um modelo local via Ollama ou LM Studio — custo de API por token zero. Requer investimento em VRAM; ideal para tarefas em que qualidade "boa o suficiente" é aceitável.',
          }
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html',
      gammaDescription: 'O deck abaixo cobre: preços de tokens, limites de taxa, seleção de modelos e estratégias de redução de custos. Baixe o PDF como cartão de referência de economia de tokens de IA.',
      sections: {
        definition: {
          title: 'O que é um token?',
          snippets: [
            { type: 'in-one-sentence', text: 'Um token é a menor unidade de texto que um modelo processa — cerca de três a quatro caracteres, ou aproximadamente três quartos de uma palavra em inglês — e você é cobrado por cada token de entrada e de saída.' },
            { type: 'in-plain-terms', text: 'Modelos não leem palavras, leem fragmentos. "ChatGPT" são dois tokens, não um. É por isso que a mesma frase custa mais em alemão ou japonês do que em inglês, e por que um prompt prolixo custa dinheiro de verdade antes de o modelo responder qualquer coisa.' },
          ],
          content: [
            '**Um token é a menor unidade de texto que um modelo de IA processa — aproximadamente 3–4 caracteres ou ¾ de uma palavra em inglês.** Em texto inglês, "ChatGPT" conta como 2 tokens, e "Hello, how are you?" são aproximadamente 5–6 tokens. Outros idiomas costumam precisar de mais tokens para o mesmo conteúdo, e cada modelo tokeniza de um jeito. Você é cobrado por cada token do seu prompt (entrada) e por cada token que o modelo produz.',
            'Os modelos não "pensam" em palavras ou caracteres. Internamente, convertem seu texto em IDs de token e os processam numericamente.',
            'Em uma frase: um token é a menor unidade de texto que um modelo de IA processa — aproximadamente 3–4 caracteres ou ¾ de uma palavra em inglês — e você é cobrado por cada token de entrada e cada token de saída.',
          ],
        },
        tldr: {
          title: 'Principais conclusões',
          isTldr: true,
          items: [
            'Tokens são a unidade de custo e processamento da IA. Aproximadamente 3–4 caracteres = 1 token em inglês; outros idiomas requerem mais tokens.',
            'Você paga separadamente por tokens de entrada e de saída — tokens de saída geralmente custam 5–8× mais.',
            'A contagem de tokens inclui system prompts, o histórico completo da conversa, arquivos anexados e imagens — não apenas sua última mensagem.',
            'Limites de taxa existem para evitar abusos e garantir alocação justa de recursos.',
            'Usar o modelo correto para a tarefa reduz o custo em 4–20×.',
            'LLMs locais via Ollama ou LM Studio têm custo zero de API por token, mas requerem investimento em VRAM.',
          ],
        },
        tokenCounting: {
          title: 'Como funciona a contagem de tokens na prática',
          content: '**Cada elemento da sua chamada de API — system prompt, histórico da conversa, nova mensagem, arquivos e a própria saída do modelo — consome tokens da sua cota.**',
          items: [
            '**System prompt:** Contado uma vez por mensagem. Um system prompt de 200 palavras = ~250 tokens em cada chamada à API.',
            '**Histórico completo da conversa:** Incluído em cada solicitação, a menos que seja resumido ou descartado explicitamente.',
            '**Sua mensagem de entrada:** Contada como está.',
            '**Arquivos ou imagens anexados:** o custo depende do tamanho. A Anthropic documenta cerca de 1.300 tokens para uma imagem de 1.000×1.000 px (até cerca de 4.800 para imagens grandes nos modelos mais novos) e normalmente 1.500–3.000 tokens por página de PDF.',
            '**Saída do modelo:** A resposta gerada é contada integralmente nas taxas de tokens de saída (geralmente 5–8× mais altas que as taxas de entrada).',
            '**Exemplo prático:** System prompt (300) + Pergunta 1 (150) + Resposta 1 (200) + Pergunta 2 (200) + Resposta 2 (300) + Pergunta 3 (100) = 1.250 tokens. Quando você envia a Pergunta 3, paga por todo o histórico novamente mais a saída da Resposta 3.',
          ],
        },
        pricing: {
          title: 'Preços entre provedores de nuvem',
          content: [
            'Os preços variam muito conforme a capacidade do modelo. Todos os valores abaixo são preços de tabela públicos em dólares em 13 de dezembro de 2026. Nesta lista, tokens de saída custam de 5 a 8 vezes mais que os de entrada, e é aí que o custo cresce mais rápido. A escolha do modelo é a maior alavanca — veja [como escolher entre GPT-6, Claude e Gemini](/pt/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model).',
            'O Gemini 3.8 Flash custa $0.75 / $3.75 até 31 de dezembro de 2026 e $1.50 / $7.50 a partir de 1º de janeiro de 2027. O Claude Haiku 5.5 custa $0.10 / $0.50 em prompts de até 100.000 tokens e $0.50 / $2.50 acima disso. As tarifas do GPT valem para requisições de até 272.000 tokens de entrada. O Gemini 4 Argon foi descontinuado: a partir de 15 de dezembro de 2026, o Google direciona as requisições para o Gemini 4 Carbon.', 'Confira as tarifas atuais: [preços da OpenAI](https://developers.openai.com/api/docs/pricing) · [preços da Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [preços do Google](https://aistudio.google.com/docs/pricing)', '**Três coisas mudam a conta além do preço de tabela.** Cache de prompts: a entrada repetida lida do cache é bem mais barata (GPT-6.2 Sol $0.10, Claude Opus 5.5 $0.20 por 1M de tokens), mas gravar no cache pode custar extra. Processamento em lote: OpenAI e Anthropic cobram metade do preço desses modelos em lote. Raciocínio: tokens de pensamento são cobrados como saída. Cada resposta da API informa os tokens usados.',
          ],
          columns: ['Modelo', 'Entrada (por 1M tokens)', 'Saída (por 1M tokens)'],
          rows: [
            { 'Modelo': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', 'Entrada (por 1M tokens)': '$2,00', 'Saída (por 1M tokens)': '$10,00' },
            { 'Modelo': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Entrada (por 1M tokens)': '$4,00', 'Saída (por 1M tokens)': '$20,00' },
            { 'Modelo': 'Google [Gemini 4 Carbon](https://gemini.google.com)', 'Entrada (por 1M tokens)': '$4,00', 'Saída (por 1M tokens)': '$20,00' },
            { 'Modelo': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', 'Entrada (por 1M tokens)': '$0,10', 'Saída (por 1M tokens)': '$0,50' },
            { 'Modelo': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', 'Entrada (por 1M tokens)': 'a partir de $0,10', 'Saída (por 1M tokens)': 'a partir de $0,50' },
            { 'Modelo': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', 'Entrada (por 1M tokens)': '$0,75', 'Saída (por 1M tokens)': '$3,75' },
            { 'Modelo': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Entrada (por 1M tokens)': '$0,30', 'Saída (por 1M tokens)': '$2,50' }, { 'Modelo': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', 'Entrada (por 1M tokens)': '$2,00', 'Saída (por 1M tokens)': '$10,00' }, { 'Modelo': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', 'Entrada (por 1M tokens)': '$8,00', 'Saída (por 1M tokens)': '$40,00' },
          ],
          tableFormat: true,
        },
        rateLimits: {
          title: 'Limites de taxa',
          content: '**Limites de taxa são restrições sobre quantas solicitações você pode fazer por minuto (RPM), quantos tokens pode processar por minuto (TPM), ou quantos tokens por dia (TPD).** Os provedores impõem limites para evitar abusos, garantir alocação justa de recursos entre usuários e criar faixas de preço.',
          items: [
            '**Solicitações por minuto (RPM):** O número de chamadas de API que você pode fazer em uma janela de 60 segundos.',
            '**Tokens por minuto (TPM):** O rendimento total de tokens. Um único prompt grande pode consumir toda a sua cota de TPM em segundos.',
            '**Cenários comuns em que você atinge os limites:** Pipelines automatizados fazendo chamadas sequenciais rápidas (50+ por segundo), grandes trabalhos de processamento em lote, ou usuários do plano gratuito em situações de pico.',
            '**Exemplos publicados:** a OpenAI lista 5.000 requisições e 1.000.000 de tokens por minuto para modelos GPT Sol no nível Build. A Anthropic lista 4.000 requisições, 2.000.000 de tokens de entrada e 400.000 de saída por minuto para o Claude Opus 5.5 no nível Start. O Google mostra seus limites do Gemini no AI Studio. Confira sua conta, pois os limites mudam conforme o modelo e o nível.',
            '**Estratégias alternativas:** Agrupar tarefas pequenas em solicitações maiores, adicionar atrasos entre solicitações ou fazer upgrade para uma conta de nível superior.',
          ],
        },
        promptDesign: {
          title: 'Como o design do prompt controla os custos',
          content: [
            '**Por que um system prompt mais curto reduz o custo:** Os tokens de entrada são cobrados a cada chamada, então um system prompt de 500 tokens custa mais a cada requisição do que um de 200 tokens, seja qual for o modelo. Remova as instruções que não alteram o resultado e verifique a qualidade com seus próprios prompts depois de reduzir. Isso se alinha com [como fazer prompts para velocidade](/pt/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed): a eficiência reduz tanto a latência quanto o custo.',
            '**Cada token desnecessário no seu prompt desperdiça dinheiro — e os custos acumulam mais rápido porque todo o seu prompt é reinserido em cada chamada de API em uma conversa.** Reduzir um system prompt de 500 tokens para 300 tokens economiza $0,0004 por chamada, mas em 1.000 chamadas por dia, isso é $0,40/dia ou $146/ano.',
          ],
          items: [
            '**Corte o contexto agressivamente:** Não repita o que o modelo já sabe. Em vez de "O usuário perguntou X. Eu respondi Y. Agora ele pergunta Z", inclua apenas Z.',
            '**Use restrições explícitas de comprimento:** "Responda em 3 tópicos" ou "Máximo de 100 palavras" força a concisão e evita saídas prolixas, que custam mais.',
            '**Evite preenchimento em system prompts:** Cada palavra de preenchimento custa dinheiro. "Você é um assistente especialista que ajuda os usuários" são 10 tokens. "Você é um assistente especialista" são 6 tokens. Ambos transmitem o mesmo significado.',
            '**Exemplo: system prompt inflado versus system prompt reduzido:**',
            '[Prompt Ruim] "Você é um assistente de IA prestativo com amplo conhecimento em muitos domínios. Você ajuda os usuários fornecendo respostas detalhadas e abrangentes às perguntas deles. Seja sempre minucioso e explique seu raciocínio passo a passo. Evite ser conciso — os usuários apreciam explicações minuciosas."',
            '[Bom Prompt] "Você é um assistente especialista. Forneça respostas precisas e detalhadas. Explique seu raciocínio."',
            'Diferença de tokens: ruim = 55 tokens, bom = 13 tokens. Em 100 chamadas por dia: 42 × 100 × 30 dias × ($2,00 por 1M de tokens de entrada) ≈ $0,25/mês economizados com apenas um prompt reduzido.',
          ],
        },
        howToStart: {
          title: 'Como reduzir custos de API de LLM em 5 passos',
          numberedItems: [
            'Combine o modelo à complexidade da tarefa: use GPT-6 Luna ou Claude Haiku 5.5 para classificação simples e Q&A — o Luna é 20× mais barato que o GPT-6.2 Sol, o Haiku 5.5 é 20× mais barato',
            'Resuma o histórico da conversa a cada 5 turnos: evita refaturação do histórico completo em cada chamada',
            'Limite o comprimento da saída explicitamente: "Responda em 3 tópicos" ou "Máximo de 100 palavras" evita respostas longas com muitos tokens',
            'Corte os system prompts ao essencial: remova frases de preenchimento; cada palavra redundante é refaturada em cada chamada de API',
            'Teste LLMs locais via Ollama para fluxos de trabalho privados de alto volume: custo zero de API por token',
          ],
        },
        modelSelection: {
          title: 'Escolhendo o modelo certo para a tarefa certa',
          content: '**Nem toda tarefa requer OpenAI GPT-6.2 Sol ou Anthropic Claude Opus.** Classificação simples, Q&A factual e muitas tarefas automatizadas costumam funcionar bem em modelos mais baratos.',
          columns: ['Tipo de tarefa', 'Modelo recomendado', 'Custo vs GPT-6.2 Sol'],
          rows: [
            { 'Tipo de tarefa': 'Classificação simples / Sim-Não', 'Modelo recomendado': '[GPT-6 Luna](https://openai.com/chatgpt) ou [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Custo vs GPT-6.2 Sol': '4–20× mais barato' },
            { 'Tipo de tarefa': 'Q&A factual curto', 'Modelo recomendado': 'GPT-6 Luna ou Claude Haiku 5.5', 'Custo vs GPT-6.2 Sol': '4–20× mais barato' },
            { 'Tipo de tarefa': 'Análise complexa ou código', 'Modelo recomendado': '[GPT-6.2 Sol](https://openai.com/chatgpt) ou [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Custo vs GPT-6.2 Sol': 'referência' },
            { 'Tipo de tarefa': 'Escrita criativa longa', 'Modelo recomendado': 'Claude Opus 5.5 ou GPT-6.2 Sol', 'Custo vs GPT-6.2 Sol': 'referência' },
            { 'Tipo de tarefa': 'Fluxos de trabalho privados de alto volume', 'Modelo recomendado': 'Modelo local via [Ollama](https://ollama.com/library/llama3.1)', 'Custo vs GPT-6.2 Sol': 'custo de API zero' },
          ],
          tableFormat: true,
        },
        localLLMs: {
          title: 'LLMs Locais — Opção de Custo Zero',
          content: '**Modelos locais via Ollama ou LM Studio têm custo zero de API por token — você paga apenas pelo hardware (VRAM e eletricidade).** Isso os torna ideais para fluxos de trabalho de alto volume, aplicações sensíveis à privacidade e pipelines com custo crítico. Para equipes brasileiras que processam dados pessoais de acordo com a LGPD, a inferência local elimina transferências de dados para APIs externas.',
          items: [
            '**Custos de hardware:** o download do Llama 3.1 8B no Ollama tem 4,9 GB e cabe em uma placa de vídeo com cerca de 8 GB de VRAM; o de 70B tem 43 GB. A memória da GPU é o fator limitante.',
            '**Trade-off de capacidade:** Modelos locais são excelentes em classificação, resumo e tarefas repetitivas. Têm dificuldades com raciocínio de múltiplos passos comparados ao GPT-6.2 Sol ou Claude Opus 5.5.',
            '**Latência:** localmente, a velocidade depende do tamanho do modelo e do seu hardware; na nuvem, da rede e da carga do provedor. Meça as duas com os seus próprios prompts.',
            '**Quando usar local:** Automação de alto volume (1.000+ chamadas/dia), dados sensíveis segundo a LGPD/ANPD, ou fluxos de trabalho com custo crítico.',
            '**Quando usar cloud:** Aplicações sensíveis à latência, tarefas que exigem raciocínio de múltiplos passos, ou análises pontuais em que o custo de API é irrelevante.',
          ],
        },
        regionalContext: {
          title: 'Contexto Regional',
          content: [
            '**Brasil / LGPD e UE / GDPR** Se os seus prompts contêm dados pessoais e são enviados a uma API de IA na nuvem, podem se aplicar as regras da LGPD (ou do GDPR, na UE) sobre operadores, contratos e transferência internacional. Esse trabalho faz parte do custo de cada chamada e não aparece nas tabelas de preços. Esta é uma informação geral, não um aconselhamento jurídico.',
            'Com um modelo local via Ollama, os prompts são processados no seu próprio hardware, então nenhum provedor de IA os recebe. As demais obrigações de proteção de dados continuam valendo. Com alto volume, a inferência local pode ser economicamente competitiva apesar do custo do hardware.',
            'Organizações alemãs que seguem o BSI IT-Grundschutz podem usar os registros de tokens da API ao documentar fluxos de dados. Se isso basta depende da sua própria avaliação.',
            '**Japão** O texto em japonês costuma ser dividido em mais tokens que o texto em inglês com o mesmo sentido, mas a diferença depende do tokenizador do modelo. Antes de orçar, conte seus próprios exemplos em japonês em cada modelo, inclusive locais como o Qwen3.',
            '**China** A Lei de Segurança de Dados da China (数据安全法) e normas relacionadas podem restringir o envio de dados empresariais ao exterior; busque orientação jurídica antes de usar uma API estrangeira na nuvem. A inferência local, por exemplo com Qwen3 (Alibaba), mantém os dados nos seus servidores.',
          ],
        },
        promptquorumHelps: {
          title: 'Como o PromptQuorum ajuda você a gerenciar custos de tokens',
          content: [
            '**O PromptQuorum usa dois LLMs: um Backend LLM e um Frontend LLM (o modelo escolhido que responde sua pergunta).** O Backend LLM otimiza seu prompt e executa análise de consenso Quorum em vários modelos Frontend. Diferente das interfaces de chat de modelo único, o PromptQuorum torna o uso de tokens visível e acionável.',
            '**Os tokens do Backend LLM são sempre visíveis.** A visibilidade dos tokens do Frontend depende de como você acessa o modelo:',
            '- **Interfaces públicas** (Copilot, chat web público do Claude): tokens do Frontend NÃO visíveis — apenas os tokens do Backend aparecem.',
            '- **Modelos locais** (LM Studio, Ollama): tokens do Frontend SÃO visíveis — roda no seu hardware, e o PromptQuorum lê o uso de tokens diretamente.',
            '- **APIs** (OpenAI, Anthropic): depende. Com integração direta de API, os tokens do Frontend ficam visíveis. Via endpoint de terceiros ou interface pública, NÃO ficam.',
            '**Ajuste o modelo à tarefa:** Os modelos menores da linha de um fornecedor constam com preços por token bem mais baixos que os modelos de ponta (consulte as listas de preços publicadas pelos fornecedores). Para extração e classificação simples, costumam bastar, mas os resultados variam conforme a tarefa: teste uma amostra dos seus próprios prompts nos dois modelos antes de trocar.',
          ],
        },
        recipes: {
          title: 'Receitas de Custo de Tokens',
          content: 'Use estes templates como pontos de partida para otimizar custos em fluxos de trabalho específicos.',
          items: [
            '**"Consulta rápida / tarefa Sim-Não":** Use GPT-6 Luna ou Gemini 3.5 Flash-Lite. System prompt mínimo (≤50 tokens). Sem histórico de conversa. Limite a saída a 1–2 frases. Custo total por tarefa: ~$0,00005–0,0005.',
            '**"Pesquisa longa (5–10 turnos)":** use o Claude Opus 5.5. A cada 5 turnos, substitua o histórico por um resumo. Exemplo: 20.000 tokens de entrada e 4.000 de saída no Opus 5.5 custam cerca de $0.16.',
            '**"Pipeline automatizado / processamento em lote":** Use GPT-6 Luna para filtragem ou classificação (20× mais barato). Escale para GPT-6.2 Sol apenas para síntese final em casos limítrofes. Agrupe prompts semelhantes para reaproveitar o cache de contexto onde a API oferecer suporte.',
            '**"Fluxo de trabalho sensível à privacidade":** Direcione para Ollama ou LM Studio rodando localmente. Gerencie a janela de contexto: 4k–8k tokens para 8 GB de VRAM, 16k–32k para 16 GB. Custo zero de API. Aceite qualidade ligeiramente menor para manter os dados no seu próprio hardware.',
            '**"Comparar respostas entre modelos":** envie um prompt ao GPT-6.2 Sol, ao Claude Opus 5.5 e ao GPT-6 Luna, compare qualidade e custo e escolha o mais barato que atenda ao seu nível. Com 500 tokens de entrada e 500 de saída por modelo, custa menos de $0.02.',
          ],
        },
        mistakes: {
          title: 'Erros Comuns',
          content: 'Evite estes padrões que desperdiçam tokens.',
          items: [
            '**Enviar histórico completo da conversa em cada chamada:** Solução: Resuma a cada 5 turnos ou use cache de prompt se a API suportar.',
            '**Usar modelo de alta capacidade para tarefas simples:** Não use GPT-6.2 Sol para "extraia a data deste e-mail". Use GPT-6 Luna. Diferença de custo: 20× nesta tarefa.',
            '**Não limitar o comprimento da saída:** Um prompt vago pode retornar 500 tokens quando "resuma em 50 palavras" retorna 60 tokens.',
            '**Repetir system prompts longos em cada chamada:** Use templates de system prompt ou cache em nível de solicitação.',
            '**Esquecer os tokens de imagem:** uma imagem de 1.000×1.000 px tem cerca de 1.300 tokens no Claude, e imagens grandes chegam a cerca de 4.800. Reduza ou recorte as imagens antes de enviar.',
            '**Testar muitas variações a preço cheio:** 20 variações custam cerca de 20 vezes uma chamada. Teste em uma amostra pequena e use uma API em lote (metade do preço na OpenAI e na Anthropic) quando os resultados puderem esperar.',
            '**Trocar de modelo no meio da conversa:** cada chamada reenvia o histórico, e o novo modelo não pode usar o cache do anterior, então a primeira chamada após a troca paga a tarifa sem cache.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas Frequentes',
          faqs: [
            {
              q: 'O que é um token em IA?',
              a: 'Um token é a menor unidade de texto que um modelo de IA processa — aproximadamente 3–4 caracteres ou ¾ de uma palavra em inglês. Você é cobrado por cada token de entrada e cada token de saída, com tokens de saída geralmente custando 5–8× mais.',
            },
            {
              q: 'Quanto custa o GPT-6.2 Sol por token?',
              a: 'GPT-6.2 Sol custa $2,00 por 1M tokens de entrada e $10,00 por 1M tokens de saída. GPT-6 Luna custa $0,10 por 1M de entrada e $0,50 por 1M de saída — ~20× mais barato para tarefas que não requerem capacidade completa do GPT-6.2 Sol.',
            },
            {
              q: 'Como funcionam os limites de taxa?',
              a: 'Os limites de taxa restringem requisições por minuto (RPM) e tokens por minuto (TPM) e variam por provedor, modelo e nível. Exemplos: a OpenAI lista 5.000 RPM e 1.000.000 TPM para modelos GPT Sol no nível Build; a Anthropic, 4.000 RPM e 2.000.000 TPM de entrada para o Claude Opus 5.5 no nível Start. Espaçe as requisições, envie em lote o que não é urgente ou suba de nível.',
            },
            {
              q: 'Quantos tokens tem um artigo ou relatório típico?',
              a: 'Um artigo de 1.000 palavras tem cerca de 1.300 tokens em inglês. A Anthropic documenta 1.500–3.000 tokens por página de PDF, então um PDF de 10 páginas pode chegar a 15.000–30.000 tokens. Uma imagem de 1.000×1.000 px tem cerca de 1.300 tokens no Claude. Outros provedores contam de forma diferente.',
            },
            {
              q: 'Por que minha fatura de API é maior do que o esperado, mesmo com prompts curtos?',
              a: 'Três causas comuns: (1) Você está enviando o histórico completo da conversa em cada chamada — resuma após 5 turnos. (2) Seu system prompt é longo — corte ao essencial. (3) Você está usando um modelo poderoso para tarefas simples — mude para GPT-6 Luna ou Haiku para classificação ou Q&A curto.',
            },
            {
              q: 'Um system prompt mais longo sempre significa uma saída melhor?',
              a: 'Não. Um system prompt de 100 tokens bem elaborado frequentemente supera um prompt prolixo de 500 tokens. Qualidade vence quantidade. Especificidade vence prolixidade.',
            },
            {
              q: 'Quando devo usar um LLM local em vez de uma API cloud?',
              a: 'Use LLMs locais para: automação de alto volume (1.000+ chamadas/dia), dados sensíveis segundo a LGPD onde nenhum dado pessoal deve sair da sua infraestrutura, ou pipelines com custo crítico. Use APIs cloud para aplicações sensíveis à latência ou tarefas de raciocínio complexo.',
            },
            {
              q: 'Como posso reduzir meus custos de tokens de API de IA?',
              a: 'Sete estratégias: corte os system prompts, limite o comprimento da saída, resuma o histórico da conversa a cada 5 turnos, use modelos mais baratos para tarefas simples, evite enviar o histórico completo da conversa, reduza a resolução das imagens antes do upload, e agrupe chamadas de teste em vez de executá-las manualmente.',
            },
            {
              q: 'Quantos tokens um prompt de IA típico usa?',
              a: 'Não há um número fixo. Como regra prática em inglês, uma pergunta curta tem menos de 30 tokens, um parágrafo cerca de 100 e um prompt com exemplos algumas centenas. Prompt de sistema, histórico e documentos se somam e podem chegar a milhares. A resposta da API informa a contagem exata.',
            },
            {
              q: 'O que significa quando um prompt tem 3.000 tokens?',
              a: '3.000 tokens equivalem a cerca de 2.250 palavras em inglês, umas quatro a cinco páginas. Em um prompt, isso costuma indicar um prompt de sistema longo, histórico ou um documento anexado.',
            },
            {
              q: 'Quanto custa cada prompt de IA em diferentes modelos?',
              a: 'Os custos por prompt dependem do comprimento do prompt e da saída. Preços de tabela por 1M de tokens (entrada / saída): GPT-6 Luna $0,10 / $0,50; Claude Haiku 5.5 a partir de $0,10 / $0,50; Gemini 3.5 Flash-Lite $0,30 / $2,50; GPT-6.2 Sol $2,00 / $10,00; Claude Opus 5.5 $4,00 / $20,00.',
            },
            {
              q: 'Como os tokens de um prompt de IA são calculados?',
              a: 'Os tokens são calculados dividindo o texto em unidades de 3–4 caracteres (aproximadamente ¾ de palavras em inglês). System prompts, histórico de conversa, imagens, arquivos anexados e a saída contam. A maioria dos provedores de API mostra a contagem exata de tokens nas respostas. Prompts mais curtos e saída limitada reduzem o uso de tokens.',
            },
            {
              q: 'Quantos tokens tem um prompt de 1.000 palavras?',
              a: 'Um prompt de 1.000 palavras tem cerca de 1.300 tokens em inglês. Outros idiomas costumam precisar de mais. O número exato depende das palavras e do tokenizador do modelo.',
            },
            {
              q: 'Os limites de tokens se baseiam em um único prompt ou na conversa inteira?',
              a: 'Os limites de tokens se aplicam a todo o histórico da conversa, incluindo todos os system prompts, mensagens anteriores, documentos recuperados e o prompt atual. Os limites de taxa (tokens por minuto) se acumulam em todas as suas chamadas de API nesse período, não apenas em um prompt.',
            },
            {
              q: 'Quantos prompts você consegue obter de 1 milhão de tokens?',
              a: 'Com 1 milhão de tokens: 2.000–6.667 prompts se cada prompt tiver em média 150–500 tokens. Prompts do GPT-6 Luna (~300 tokens) = ~3.333 prompts. Prompts do GPT-6.2 Sol (~500 tokens) = ~2.000 prompts. A contagem real depende do tamanho do prompt e do comprimento da saída.',
            },
            {
              q: 'A otimização de prompts reduz significativamente os custos de API?',
              a: 'Sim, se o prompt for muito reutilizado. Reduzir de 500 para 300 tokens economiza $0.0004 por chamada no GPT-6.2 Sol, ou $146 por ano com 1.000 chamadas por dia. Limitar a saída e escolher bem o modelo pesam mais: o GPT-6 Luna custa por token 20 vezes menos que o GPT-6.2 Sol.',
            }, { 'q': 'Quanto custa um token de IA?', 'a': 'As APIs cobram por milhão de tokens. A $2.00 por 1M de tokens de entrada (GPT-6.2 Sol), 1.000 tokens custam $0.002; a $0.10 (GPT-6 Luna), $0.0001. Tokens de saída são mais caros.' }, { 'q': 'Prompts mais longos usam mais tokens e custam mais?', 'a': 'Sim. A entrada é cobrada por token, então um prompt com o dobro do tamanho custa cerca do dobro na entrada, em toda chamada. A redação também conta: enchimento e contexto repetido somam tokens. O tamanho da resposta costuma pesar mais, porque a saída é mais cara por token.' }, { 'q': 'O que significa um limite de 6.000 tokens por minuto?', 'a': 'Sua conta consegue processar cerca de 6.000 tokens por minuto nesse modelo. Duas requisições de 3.000 tokens esgotam o limite, e as seguintes recebem erro (HTTP 429) até haver capacidade. Encurte os prompts, defina um tamanho máximo de saída realista e espace as requisições.' }, { 'q': 'Modelos diferentes contam tokens de forma diferente?', 'a': 'Sim. Cada família de modelos tem seu tokenizador. A Anthropic informa que o Claude 4.7 e posteriores geram cerca de 30% mais tokens para o mesmo texto que os Claude anteriores. Compare o custo por tarefa concluída, não só o preço por token.' }, { 'q': 'Qual modelo de IA tem o menor preço por token?', 'a': 'Entre os modelos da tabela, GPT-6 Luna e Claude Haiku 5.5 (prompts de até 100.000 tokens) têm o menor preço de tabela: $0.10 de entrada e $0.50 de saída por 1M de tokens. Modelos locais não cobram por token, mas exigem hardware e energia. O PromptQuorum não testou qual modelo gasta menos tokens na sua tarefa.' }, { 'q': 'Como precificar um produto de IA quando o custo em tokens por requisição é imprevisível?', 'a': 'Cobrar por token acompanha de perto o seu custo de API. Cobrar por requisição ou por resultado é mais simples para o cliente, mas a variação fica com você. Meça o consumo de requisições reais, calcule com um percentil alto em vez da média, limite a saída e defina limites de uso. Não existe margem padrão sobre o custo de tokens.' }, { 'q': 'Qual é o limite de tokens do ChatGPT?', 'a': 'A [página de preços](https://chatgpt.com/pricing) da OpenAI lista janelas de contexto por plano: modelos Instant, 27K tokens no Free, 54K no Go e Plus e 128K no Pro; modelos de raciocínio, 256K no Go e Plus e 400K no Pro. Parte é reservada para instruções do sistema. Na API, o GPT-6.2 Sol tem janela de 1.050.000 tokens.' },
          ],
        },
        relatedReading: {
          title: 'Leituras Relacionadas',
          items: [
            '[Como os LLMs realmente funcionam](/pt/prompt-engineering/how-llms-actually-work) — tokenização, janelas de contexto e parâmetros de inferência que geram esses custos',
            '[System prompt vs user prompt](/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — como o comprimento do system prompt afeta diretamente o custo em tokens de cada chamada de API',
            '[Janelas de contexto explicadas](/pt/prompt-engineering/context-windows-explained-why-ai-forgets) — o problema de se perder no meio e como o tamanho da janela de contexto afeta custo e qualidade',
            '[Instalar o Ollama](/pt/local-llms/how-to-install-ollama) — configure inferência local sem custo por token para fluxos de alto volume ou sensíveis à privacidade',
            '[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) — requisitos de RAM dos modelos locais que substituem os custos de API na nuvem',
            '[Melhores LLMs locais em 2026](/pt/local-llms/best-local-llms-2026) — quais modelos locais podem substituir APIs na nuvem para cada tipo de tarefa',
          ]
        },
        sources: {
          title: 'Fontes e Leituras Adicionais',
          items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)'],
        },
      },
    },
    fr: { theme: 'Fundamentals', 
      designSkin: 'hub',
      metaDescription: 'Chaque prompt consomme des tokens, l’unité qui fixe les coûts et limites de l’IA. Comptage, prix GPT-6, Claude et Gemini, et option LLM local.', heroImage: '/images/tokens-costs-limits-overview-hero-fr.webp', title: 'Tokens, Coûts et Limites : L\'économie du prompt engineering', intro: 'Chaque appel API d\'IA est mesuré et facturé en tokens — l\'unité qui contrôle à la fois ce que le modèle peut traiter et combien vous payez. Comprendre les tokens est la fondation d\'un prompt engineering efficace et rentable.', publishDate: '2026-03-22', readTime: '13 min de lecture', primaryTerm: 'Tokens LLM',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Sélection du modèle d\'IA par type de tâche — Guide d\'optimisation des coûts',
        description: 'Quel modèle d\'IA utiliser pour chaque type de tâche afin de minimiser le coût de l\'API sans sacrifier la qualité de sortie, à partir de 2026.',
        url: 'https://www.promptquorum.com/fr/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Classification simple ou tâches oui/non',
            description: 'Utilisez GPT-6 Luna ou Gemini 3.5 Flash-Lite — 4 à 20 fois moins chers par token que GPT-6.2 Sol. Claude Haiku 5.5 est 20 fois moins cher. Vérifiez la précision sur vos propres exemples.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Questions-réponses factuelles courtes',
            description: 'Utilisez GPT-6 Luna ou Claude Haiku 5.5 — 5 à 20× moins cher que les modèles de pointe. Adapté aux tâches de recherche, questions à réponse unique et extraction d\'entités.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Analyse complexe ou génération de code',
            description: 'Utilisez GPT-6.2 Sol ou Claude Opus 5.5 — une capacité de pointe est nécessaire pour le raisonnement multi-étapes, le débogage et la synthèse technique.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'Écriture créative longue',
            description: 'Utilisez Claude Opus 5.5 ou GPT-6.2 Sol — les deux excellent en qualité narrative soutenue et cohérence de style sur des sorties longues.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Flux de travail privés ou automatisés à fort volume',
            description: 'Utilisez un modèle local via Ollama ou LM Studio — coût API par token nul. Nécessite un investissement en VRAM ; idéal pour les tâches où une qualité "suffisamment bonne" est acceptable.',
          }
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html', gammaDescription: 'Le deck couvre : tarification des tokens, limites de débit, sélection de modèle, réduction des coûts. Téléchargez le PDF comme référence sur les tokens IA.', sections: { definition: { title: 'Qu\'est-ce qu\'un token ?', content: [ '**Un token est la plus petite unité de texte qu\'un modèle d\'IA traite — environ 3–4 caractères ou ¾ d\'un mot anglais.** En anglais, « ChatGPT » compte comme 2 tokens, et « Hello, how are you? » représente environ 5–6 tokens. Les autres langues demandent souvent plus de tokens pour le même contenu, et chaque modèle découpe le texte différemment. Vous êtes facturé pour chaque token dans votre prompt (entrée) et chaque token que le modèle produit. Comprendre les tokens est fondamental pour [ce qu\'est le prompt engineering](/prompt-engineering/what-is-prompt-engineering) — la pratique de structurer vos entrées pour obtenir des sorties fiables.', 'Les modèles ne « pensent » pas en mots ou en caractères. En interne, ils convertissent votre texte en ID de tokens et les traitent numériquement. C\'est pourquoi la tokenisation est importante : un changement de caractère unique peut parfois affecter la limite de token, et un prompt mal organisé avec des mots redondants peut gaspiller des centaines de tokens sans améliorer la qualité de la sortie.', 'En une phrase : un token est la plus petite unité de texte qu\'un modèle d\'IA traite — environ 3–4 caractères ou ¾ d\'un mot anglais — et vous êtes facturé pour chaque token entrant et chaque token sortant.' ] }, tldr: { title: 'Points clés', isTldr: true, items: [ 'Les tokens sont l\'unité de coût et de traitement de l\'IA. Environ 3–4 caractères = 1 token en anglais ; les autres langues nécessitent plus de tokens.', 'Vous payez séparément pour les tokens d\'entrée et de sortie — les tokens de sortie coûtent généralement 5–8× plus. Les longues sorties verbales sont l\'endroit où les coûts explosent.', 'Le comptage des tokens inclut les prompts système, l\'historique complet des conversations, les fichiers joints et les images — pas seulement votre dernier message.', 'Les limites de débit (requêtes par minute, tokens par minute) existent pour prévenir les abus et assurer une allocation équitable des ressources. Les forfaits gratuits ont des limites strictes ; les forfaits payants sont beaucoup plus élevés.', 'Utiliser le bon modèle pour la tâche réduit les coûts de 4–20×. GPT-6 Luna ou Claude Haiku 5.5 peuvent gérer des tâches qui ne nécessitent pas GPT-6.2 Sol ou Claude Opus 5.5.', 'Les LLM locaux via Ollama ou LM Studio n\'ont pas de coûts API par token, mais nécessitent un investissement VRAM et ont des capacités inférieures aux modèles frontière.' ] }, tokenCounting: { title: 'Comment fonctionne le comptage des tokens en pratique', content: '**Chaque élément de votre appel API — prompt système, historique de conversation, nouveau message, fichiers et la sortie du modèle lui-même — consomme des tokens de votre quota.** C\'est pourquoi une conversation qui a commencé par un petit message peut soudainement devenir chère après cinq échanges. Vous payez pour tout, accumulé. Comprendre la distinction entre [prompt système et prompt utilisateur](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) est critique car les deux sont facturés à chaque appel.', items: [ '**Prompt système :** Comptabilisé une fois par message. Un prompt système de 200 mots = ~250 tokens à chaque appel API.', '**Historique complet des conversations :** Inclus à chaque demande sauf s\'il est explicitement résumé ou supprimé. Une conversation à 10 tours avec 500 tokens par tour = 5 000 tokens comptabilisés à nouveau au tour 11.', '**Votre message d\'entrée :** Comptabilisé tel quel.', '**Fichiers ou images joints :** le coût dépend de la taille. Anthropic indique environ 1 300 tokens pour une image de 1 000×1 000 px (jusqu’à environ 4 800 pour les grandes images sur ses modèles les plus récents) et généralement 1 500 à 3 000 tokens par page de PDF.', '**Sortie du modèle :** La réponse générée est comptabilisée complètement aux taux de tokens de sortie (généralement 5–8× plus qu\'aux taux d\'entrée).', '**Exemple travaillé :** Une conversation de recherche à 3 tours : Prompt système (300 tokens) + Question utilisateur 1 (150 tokens) + Réponse modèle 1 (200 tokens) + Question utilisateur 2 (200 tokens) + Réponse modèle 2 (300 tokens) + Question utilisateur 3 (100 tokens) = **1 250 tokens jusqu\'à présent**. Lorsque vous envoyez la question 3, vous payez à nouveau pour l\'historique complet (1 250 tokens) plus la sortie de la réponse 3. Un seul suivi « court » peut coûter autant que toute la conversation précédente.' ] }, pricing: { title: 'Tarification chez les fournisseurs cloud', content: [ 'Les prix varient fortement selon les capacités du modèle. Tous les montants ci-dessous sont des prix catalogue publics en dollars au 13 décembre 2026. Dans cette liste, les tokens de sortie coûtent 5 à 8 fois plus que les tokens d’entrée : c’est là que la facture monte le plus vite. Le choix du modèle est le premier levier de coût — voir [comment choisir entre GPT-6, Claude et Gemini](/fr/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model).', 'Gemini 3.8 Flash coûte $0.75 / $3.75 jusqu’au 31 décembre 2026 et $1.50 / $7.50 à partir du 1er janvier 2027. Claude Haiku 5.5 coûte $0.10 / $0.50 pour les prompts jusqu’à 100 000 tokens et $0.50 / $2.50 au-delà. Les tarifs GPT s’appliquent aux requêtes jusqu’à 272 000 tokens d’entrée. Gemini 4 Argon est obsolète : à partir du 15 décembre 2026, Google redirige ses requêtes vers Gemini 4 Carbon.', 'Vérifiez les tarifs en vigueur : [prix OpenAI](https://developers.openai.com/api/docs/pricing) · [prix Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) · [prix Google](https://aistudio.google.com/docs/pricing)', '**Trois éléments modifient la facture au-delà du prix catalogue.** Mise en cache des prompts : l’entrée répétée lue depuis le cache coûte bien moins (GPT-6.2 Sol $0.10, Claude Opus 5.5 $0.20 par million de tokens), mais l’écriture dans le cache peut être payante. Traitement par lots : OpenAI et Anthropic facturent ces modèles moitié prix en lot. Raisonnement : les tokens de réflexion sont facturés comme sortie. Chaque réponse d’API indique les tokens consommés.' ], columns: [ 'Modèle', 'Entrée (par 1M de tokens)', 'Sortie (par 1M de tokens)' ], rows: [ { 'Modèle': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', 'Entrée (par 1M de tokens)': '$2.00', 'Sortie (par 1M de tokens)': '$10.00' }, { 'Modèle': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Entrée (par 1M de tokens)': '$4.00', 'Sortie (par 1M de tokens)': '$20.00' }, { 'Modèle': 'Google [Gemini 4 Carbon](https://gemini.google.com)', 'Entrée (par 1M de tokens)': '$4.00', 'Sortie (par 1M de tokens)': '$20.00' }, { 'Modèle': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', 'Entrée (par 1M de tokens)': '$0.10', 'Sortie (par 1M de tokens)': '$0.50' }, { 'Modèle': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', 'Entrée (par 1M de tokens)': 'dès $0.10', 'Sortie (par 1M de tokens)': 'dès $0.50' }, { 'Modèle': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', 'Entrée (par 1M de tokens)': '$0.75', 'Sortie (par 1M de tokens)': '$3.75' }, { 'Modèle': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Entrée (par 1M de tokens)': '$0.30', 'Sortie (par 1M de tokens)': '$2.50' }, { 'Modèle': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', 'Entrée (par 1M de tokens)': '$2.00', 'Sortie (par 1M de tokens)': '$10.00' }, { 'Modèle': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', 'Entrée (par 1M de tokens)': '$8.00', 'Sortie (par 1M de tokens)': '$40.00' } ], tableFormat: true }, rateLimits: { title: 'Limites de débit', content: '**Les limites de débit sont des plafonds sur le nombre de requêtes que vous pouvez faire par minute (RPM), le nombre de tokens que vous pouvez traiter par minute (TPM), ou le nombre de tokens par jour (TPD).** Les prestataires imposent des limites pour prévenir les abus, assurer une allocation équitable des ressources entre les utilisateurs et créer des niveaux de tarification. Les utilisateurs du forfait gratuit font face aux limites les plus strictes ; les forfaits payants débloquent un débit beaucoup plus élevé.', items: [ '**Requêtes par minute (RPM) :** Le nombre d\'appels API que vous pouvez effectuer dans une fenêtre de 60 secondes. Si vous dépassez cette limite, les requêtes sont mises en file d\'attente ou rejetées.', '**Tokens par minute (TPM) :** Le débit total des tokens. Un seul grand prompt peut consommer votre quota TPM entier en quelques secondes.', '**Scénarios courants où vous atteignez les limites :** Pipelines automatisés effectuant des appels séquentiels rapides (50+ par seconde), gros travaux de traitement par lots, ou utilisateurs du forfait gratuit dans des situations de pic.', '**Exemples publiés :** OpenAI indique 5 000 requêtes et 1 000 000 de tokens par minute pour les modèles GPT Sol au niveau Build. Anthropic indique 4 000 requêtes, 2 000 000 de tokens d’entrée et 400 000 de sortie par minute pour Claude Opus 5.5 au niveau Start. Google affiche vos limites Gemini dans AI Studio. Consultez votre compte, car les limites varient selon le modèle et le niveau.', '**Stratégies de contournement :** Regrouper les petites tâches en requêtes plus grandes (moins d\'appels API), ajouter des délais entre les requêtes, ou passer à un compte de niveau supérieur.' ] }, promptDesign: { title: 'Comment la conception du prompt contrôle les coûts', content: [ '**Pourquoi un prompt système plus court réduit les coûts :** Les tokens d\'entrée sont facturés à chaque appel ; un prompt système de 500 tokens coûte donc plus cher à chaque requête qu\'un prompt de 200 tokens, quel que soit le modèle. Supprimez les instructions qui ne changent pas le résultat, puis vérifiez la qualité sur vos propres prompts après la réduction. Cela s\'aligne avec [comment prompter pour la vitesse](/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed) — l\'efficacité réduit à la fois la latence et les coûts.', '**Chaque token inutile dans votre prompt gaspille de l\'argent — et les coûts s\'accumulent plus rapidement parce que votre prompt entier est réinclus à chaque appel API dans une conversation.** Réduire un prompt système de 500 tokens à 300 tokens économise $0.0004 par appel, mais à 1 000 appels par jour, c\'est $0.40/jour ou $146/an.' ], items: [ '**Élaguez le contexte agressivement :** Ne répétez pas ce que le modèle sait déjà. Au lieu de « L\'utilisateur a posé la question X. Je lui ai dit Y. Maintenant il pose la question Z », incluez simplement Z.', '**Utilisez des contraintes de longueur explicites :** « Répondez en 3 points » ou « Maximum 100 mots » force la brièveté et prévient les sorties verbales (qui coûtent plus cher).', '**Évitez le rembourrage dans les prompts système :** Chaque mot de remplissage coûte de l\'argent. « Vous êtes un assistant IA utile qui aide les utilisateurs » fait 10 tokens. « Vous êtes un assistant IA utile » fait 6 tokens. Les deux transmettent le même sens.', '**Exemple : Prompt système gonflé vs élagué :**', '[Mauvais prompt] « Vous êtes un assistant IA utile ayant des connaissances étendues dans de nombreux domaines. Vous aidez les utilisateurs en fournissant des réponses détaillées et complètes à leurs questions. Soyez toujours complet et expliquez votre raisonnement étape par étape. Évitez d\'être concis — les utilisateurs apprécient les explications complètes. »', '[Bon prompt] « Vous êtes un assistant IA utile. Fournissez des réponses précises et détaillées. Expliquez votre raisonnement. »', 'Différence de tokens : Mauvais = 55 tokens, Bon = 13 tokens. À 100 appels par jour : 42 × 100 × 30 jours × ($2,00 par 1M tokens d\'entrée) ≈ $0.25/mois économisés par un seul prompt élagué.' ] }, howToStart: { title: 'Comment réduire les coûts API LLM en 5 étapes', numberedItems: [ 'Faire correspondre le modèle à la complexité de la tâche : utilisez GPT-6 Luna ou Claude Haiku 5.5 pour la classification simple et les Q&A — Luna est 20× moins cher que GPT-6.2 Sol, Haiku 5.5 est 20× moins cher', 'Résumez l\'historique des conversations tous les 5 tours : évite que l\'historique complet soit refacturisé à chaque appel (une technique alignée avec [le prompt engineering en chaîne de pensée](/prompt-engineering/chain-of-thought-prompting) — structurez votre raisonnement d\'avance)', 'Limitez la longueur de sortie explicitement : « Répondez en 3 points » ou « Maximum 100 mots » prévient les réponses verbales chargées en tokens', 'Élaguer les prompts système à l\'essentiel : supprimer les phrases de remplissage ; chaque mot redondant est refacturisé à chaque appel API', 'Testez les LLM locaux via Ollama pour les workflows privés à haut volume : coût API nul par token au prix de la capacité du modèle frontière' ] }, modelSelection: { title: 'Choisir le bon modèle pour la bonne tâche', content: '**Chaque tâche ne nécessite pas OpenAI GPT-6.2 Sol ou Anthropic Claude Opus.** La classification simple, les Q&A factuels et de nombreuses tâches automatisées fonctionnent souvent bien sur des modèles moins chers — et la différence de coûts est importante.', columns: [ 'Type de tâche', 'Modèle recommandé', 'Coûts vs GPT-6.2 Sol' ], rows: [ { 'Type de tâche': 'Classification simple / Oui-Non', 'Modèle recommandé': '[GPT-6 Luna](https://openai.com/chatgpt) ou [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'Coûts vs GPT-6.2 Sol': '4–20× moins cher' }, { 'Type de tâche': 'Courte Q&A factuelle', 'Modèle recommandé': 'GPT-6 Luna ou Claude Haiku 5.5', 'Coûts vs GPT-6.2 Sol': '4–20× moins cher' }, { 'Type de tâche': 'Analyse complexe ou code', 'Modèle recommandé': '[GPT-6.2 Sol](https://openai.com/chatgpt) ou [Claude Opus 5.5](https://www.anthropic.com/claude)', 'Coûts vs GPT-6.2 Sol': 'Baseline' }, { 'Type de tâche': 'Écriture créative longue', 'Modèle recommandé': 'Claude Opus 5.5 ou GPT-6.2 Sol', 'Coûts vs GPT-6.2 Sol': 'Baseline' }, { 'Type de tâche': 'Workflows privés à haut volume', 'Modèle recommandé': 'Modèle local via [Ollama](https://ollama.com/library/llama3.1)', 'Coûts vs GPT-6.2 Sol': 'Coûts API nuls' } ], tableFormat: true }, localLLMs: { title: 'LLM locaux — l\'option à coût nul', content: '**Les modèles locaux via Ollama ou LM Studio n\'ont pas de coûts API par token — vous payez uniquement pour le matériel (VRAM et électricité).** Cela les rend idéaux pour les workflows à haut volume, les applications sensibles à la confidentialité et les pipelines critiques. Les compromis sont la capacité (les modèles locaux restent à la traîne des modèles frontière) et la latence (l\'exécution sur du VRAM grand public est plus lente). Comprendre les [fenêtres de contexte](/prompt-engineering/context-windows-explained-why-ai-forgets) est essentiel lors de la planification des déploiements locaux — votre VRAM limite la taille de la fenêtre de contexte que vous pouvez supporter.', items: [ '**Coûts matériels :** le téléchargement de Llama 3.1 8B dans Ollama pèse 4,9 GB et tient sur un GPU d’environ 8 GB de VRAM ; la version 70B pèse 43 GB. La mémoire du GPU est le facteur limitant.', '**Compromis de capacité :** Les modèles locaux sont excellents pour la classification, le résumé et les tâches répétitives. Ils luttent avec le raisonnement multi-étapes, la génération de code et l\'écriture créative comparés à GPT-6.2 Sol ou Claude Opus 5.5.', '**Latence :** en local, la vitesse dépend de la taille du modèle et de votre matériel ; dans le cloud, du réseau et de la charge du fournisseur. Mesurez les deux avec vos propres prompts.', '**Quand utiliser le local :** Automatisation à haut volume (1 000+ appels/jour), données sensibles à la RGPD (les utilisateurs de l\'UE traitant des données personnelles en vertu du RGPD bénéficient du traitement sur appareil sans appels API externes), ou des workflows critiques où la qualité est « suffisante ».', '**Quand utiliser le cloud :** Applications sensibles à la latence, tâches nécessitant du raisonnement, ou analyses ponctuelles où le coût API est négligeable.' ] }, regionalContext: { title: 'Contexte régional', content: [ '**UE / RGPD** Si vos prompts contiennent des données personnelles et que vous les envoyez à une API d’IA dans le cloud, les règles du RGPD sur la sous-traitance (article 28, contrat) et, hors UE, sur les transferts internationaux peuvent s’appliquer. Ce travail fait partie du coût d’un appel et n’apparaît dans aucune grille tarifaire. Il s’agit d’une information générale, pas d’un conseil juridique.', 'Avec un modèle local via Ollama, les prompts sont traités sur votre propre matériel : aucun fournisseur d’IA ne les reçoit. Vos autres obligations RGPD demeurent. À fort volume, l’inférence locale peut être économiquement compétitive malgré le coût du matériel. La CNIL publie des recommandations sur le déploiement de l’IA que les entreprises françaises peuvent consulter.', 'Les organisations allemandes qui travaillent avec le BSI IT-Grundschutz peuvent utiliser les journaux de tokens de l’API pour documenter les flux de données. À vous d’évaluer si cela suffit.', '**Japon** Le texte japonais est souvent découpé en plus de tokens que le texte anglais de même sens, mais l’écart dépend du tokeniseur du modèle. Avant de budgéter, comptez vos propres exemples japonais avec chaque modèle, y compris local comme Qwen3.', '**Chine** La loi chinoise sur la sécurité des données (数据安全法) et les règles associées peuvent restreindre l’envoi de données d’entreprise à l’étranger ; demandez un avis juridique avant d’utiliser une API cloud étrangère. L’inférence locale, par exemple avec Qwen3 (Alibaba), garde les données sur vos serveurs.' ] }, promptquorumHelps: { title: 'Comment PromptQuorum vous aide à gérer les coûts de tokens', content: [ '**PromptQuorum utilise deux LLM : un LLM backend et un LLM frontend (votre modèle choisi qui répond à votre question de prompt).** Le LLM backend optimise votre prompt et exécute une analyse de consensus Quorum sur plusieurs modèles frontend. Contrairement aux interfaces de chat mono-modèle, PromptQuorum rend l\'utilisation des tokens visible et exploitable.', '**Les tokens du LLM backend sont toujours visibles.** La visibilité des tokens frontend dépend de la façon dont vous accédez au modèle :', '- **Interfaces publiques** (Copilot, chat web Claude public) : Tokens frontend NON visibles — seuls les tokens backend s\'affichent.', '- **Modèles locaux** (LM Studio, Ollama) : Tokens frontend SONT visibles — s\'exécute sur votre matériel, PromptQuorum voit l\'utilisation des tokens directement.', '- **API** (OpenAI, Anthropic) : Cela dépend. Avec l\'intégration API directe, les tokens frontend sont visibles. Via un endpoint tiers ou une interface publique, tokens frontend NON visibles.', '**Adapter le modèle à la tâche :** Les modèles plus petits d\'un fournisseur sont listés à des prix par token nettement inférieurs à ceux des modèles phares (voir les grilles tarifaires publiées par les fournisseurs). Pour l\'extraction et la classification simples, ils suffisent souvent, mais les résultats varient selon la tâche : faites passer un échantillon de vos propres prompts dans les deux modèles avant de changer.' ] }, recipes: { title: 'Recettes de coûts de tokens — Scénarios courants', content: 'Utilisez ces modèles comme points de départ pour optimiser les coûts dans des workflows spécifiques.', items: [ '**« Recherche rapide / tâche Oui-Non »:** Utilisez GPT-6 Luna ou Gemini 3.5 Flash-Lite. Prompt système minimaliste (≤50 tokens). Pas d\'historique de conversation. Contraindre la sortie à 1–2 phrases. Coût total par tâche : ~$0.00005–0.0005.', '**« Longue recherche (5 à 10 tours) » :** utilisez Claude Opus 5.5. Tous les 5 tours, remplacez l’historique par un résumé. Exemple : 20 000 tokens d’entrée et 4 000 de sortie sur Opus 5.5 coûtent environ $0.16.', '**« Pipeline automatisé / Traitement par lots »:** Utilisez GPT-6 Luna pour le filtrage ou la classification (20× moins cher). Montez en escalade vers GPT-6.2 Sol uniquement pour la synthèse finale sur les cas limites. Regroupez les prompts similaires pour réutiliser le cache de contexte où l\'API le support.', '**« Workflow sensible à la confidentialité »:** Routez vers Ollama ou LM Studio s\'exécutant localement. Gérez la fenêtre de contexte : 4k–8k tokens pour 8GB VRAM, 16k–32k pour 16GB. Coûts API nuls. Acceptez une qualité légèrement inférieure ; les données restent sur votre matériel.', '**« Comparer les réponses de plusieurs modèles » :** envoyez un prompt à GPT-6.2 Sol, Claude Opus 5.5 et GPT-6 Luna, comparez qualité et coût, puis retenez le moins cher qui atteint votre niveau d’exigence. Avec 500 tokens en entrée et 500 en sortie par modèle, cela coûte moins de $0.02.' ] }, mistakes: { title: 'Erreurs courantes qui font exploser votre facture de tokens', content: 'Évitez ces modèles de gaspillage de tokens.', items: [ '**Envoyer l\'historique complet de la conversation à chaque appel :** Si une conversation est 5 000 tokens après 10 tours, vous payez 5 000 tokens à nouveau au tour 11 même si seulement 200 tokens sont nouveaux. Solution : Résumer tous les 5 tours ou utiliser le cache de prompts si l\'API le support.', '**Utiliser un modèle hautement capable pour les tâches simples :** N\'utilisez pas GPT-6.2 Sol pour « extraire la date de cet email ». Utilisez GPT-6 Luna. Différence de coûts : 20× sur cette seule tâche.', '**Ne pas contraindre la longueur de sortie :** Un prompt vague « parlez-moi de X » peut retourner 500 tokens quand « résumé en 50 mots » retourne 60 tokens. Vous payez 8× plus pour la réponse verbale.', '**Répéter les longs prompts système à chaque appel :** Si votre prompt système est 500 tokens et vous faites 100 appels API, c\'est 50 000 tokens gaspillés si vous n\'êtes pas en le réutilisant ou mettant en cache. Utilisez des modèles de prompts système ou le cache au niveau des requêtes.', '**Oublier les tokens d’image :** une image de 1 000×1 000 px représente environ 1 300 tokens chez Claude, les grandes images jusqu’à environ 4 800. Réduisez ou recadrez les images avant l’envoi.', '**Tester beaucoup de variantes au plein tarif :** 20 variantes coûtent environ 20 fois un appel. Testez sur un petit échantillon et utilisez une API par lots (moitié prix chez OpenAI et Anthropic) quand les résultats peuvent attendre.', '**Changer de modèle en cours de conversation :** chaque appel renvoie l’historique, et le nouveau modèle ne peut pas utiliser le cache de l’ancien ; le premier appel après le changement paie donc le tarif sans cache.' ] }, faq: { title: 'Questions fréquemment posées', faqs: [ { q: 'Qu\'est-ce qu\'un token en IA ?', a: 'Un token est la plus petite unité de texte qu\'un modèle d\'IA traite — environ 3–4 caractères ou ¾ d\'un mot anglais. « ChatGPT » compte comme 2 tokens. Vous êtes facturé pour chaque token d\'entrée et chaque token de sortie, les tokens de sortie coûtant généralement 5–8× plus que les tokens d\'entrée.' }, { q: 'Combien coûte GPT-6.2 Sol par token ?', a: 'GPT-6.2 Sol coûte $2.00 par 1M de tokens d\'entrée et $10.00 par 1M de tokens de sortie. GPT-6 Luna coûte $0.10 par 1M d\'entrée et $0.50 par 1M de sortie — ~20× moins cher pour les tâches qui ne nécessitent pas la pleine capacité de GPT-6.2 Sol.' }, { q: 'Comment fonctionnent les limites de débit ?', a: 'Les limites de débit plafonnent les requêtes par minute (RPM) et les tokens par minute (TPM) ; elles varient selon le fournisseur, le modèle et le niveau. Exemples : OpenAI indique 5 000 RPM et 1 000 000 TPM pour les modèles GPT Sol au niveau Build, Anthropic 4 000 RPM et 2 000 000 TPM en entrée pour Claude Opus 5.5 au niveau Start. Espacez les requêtes, groupez en lots ce qui n’est pas urgent ou passez à un niveau supérieur.' }, { q: 'Combien de tokens contient un article ou un rapport typique ?', a: 'Un article de 1 000 mots représente environ 1 300 tokens en anglais. Anthropic indique 1 500 à 3 000 tokens par page de PDF : un PDF de 10 pages peut donc atteindre 15 000 à 30 000 tokens. Une image de 1 000×1 000 px représente environ 1 300 tokens chez Claude. Les autres fournisseurs comptent différemment.' }, { q: 'Pourquoi ma facture API est-elle plus élevée que prévu, même avec des prompts courts ?', a: 'Trois causes courantes : (1) Vous envoyez l\'historique complet de la conversation à chaque appel — résumez après 5 tours. (2) Votre prompt système est long — élaguer à l\'essentiel. (3) Vous utilisez un modèle hautement capable pour les tâches simples — basculez vers GPT-6 Luna ou Haiku pour la classification ou le Q&A court.' }, { q: 'Un prompt système plus long signifie-t-il toujours une meilleure sortie ?', a: 'Non. Un prompt système bien conçu de 100 tokens surpasse souvent un prompt verbeux de 500 tokens. La qualité bat la quantité. La spécificité bat la verbosité.' }, { q: 'Quand dois-je utiliser un LLM local plutôt qu\'une API cloud ?', a: 'Utilisez des LLM locaux pour : l\'automatisation à haut volume (1 000+ appels/jour), les données sensibles au RGPD où aucune donnée personnelle ne doit quitter votre infrastructure, ou les pipelines critiques en termes de coûts où la qualité est suffisante. Utilisez des API cloud pour : les applications sensibles à la latence, les tâches de raisonnement complexes, ou les analyses ponctuelles où le coût API est négligeable.' }, { q: 'Comment puis-je réduire mes coûts de tokens API IA ?', a: 'Sept stratégies : élaguer les prompts système, limiter la longueur de sortie, résumer l\'historique des conversations tous les 5 tours, utiliser des modèles moins chers pour les tâches simples, éviter d\'envoyer l\'historique complet des conversations, redimensionner les images avant le téléchargement, et regrouper les appels de test plutôt que de les exécuter manuellement.' }, { q: 'Combien de tokens utilise un prompt IA typique ?', a: 'Il n’y a pas de chiffre fixe. À titre indicatif en anglais, une question courte fait moins de 30 tokens, un paragraphe environ 100 et un prompt avec exemples quelques centaines. Prompt système, historique et documents s’ajoutent et peuvent atteindre des milliers. La réponse de l’API donne le compte exact.' }, { q: 'Que signifie un prompt de 3 000 tokens ?', a: '3 000 tokens correspondent à environ 2 250 mots anglais, soit quatre à cinq pages. Dans un prompt, cela signale souvent un long prompt système, un historique ou un document joint.' }, { q: 'Combien coûte chaque prompt IA selon les différents modèles ?', a: 'Les coûts par prompt dépendent de la longueur du prompt et de la sortie. Tarifs catalogue par 1M de tokens (entrée / sortie) : GPT-6 Luna $0.10 / $0.50 ; Claude Haiku 5.5 à partir de $0.10 / $0.50 ; Gemini 3.5 Flash-Lite $0.30 / $2.50 ; GPT-6.2 Sol $2.00 / $10.00 ; Claude Opus 5.5 $4.00 / $20.00.' }, { q: 'Comment les tokens d\'un prompt IA sont-ils calculés ?', a: 'Les tokens sont calculés en découpant le texte en unités de 3–4 caractères (environ ¾ de mots anglais). Les prompts système, l\'historique de conversation, les images, les fichiers joints et la sortie comptent tous. La plupart des fournisseurs d\'API affichent le nombre exact de tokens dans les réponses. Des prompts plus courts et une sortie limitée réduisent l\'utilisation de tokens.' }, { q: 'Combien de tokens contient un prompt de 1 000 mots ?', a: 'Un prompt de 1 000 mots représente environ 1 300 tokens en anglais. Les autres langues en demandent souvent davantage. Le chiffre exact dépend des mots et du tokeniseur du modèle.' }, { q: 'Les limites de tokens s\'appliquent-elles à un seul prompt ou à toute la conversation ?', a: 'Les limites de tokens s\'appliquent à tout l\'historique de conversation, y compris tous les prompts système, les messages précédents, les documents récupérés et le prompt actuel. Les limites de débit (tokens par minute) s\'accumulent sur tous vos appels API dans cette période, pas seulement sur un prompt.' }, { q: 'Combien de prompts peut-on obtenir avec 1 million de tokens ?', a: 'Avec 1 million de tokens : 2 000–6 667 prompts si chaque prompt fait en moyenne 150–500 tokens. Prompts GPT-6 Luna (~300 tokens) = ~3 333 prompts. Prompts GPT-6.2 Sol (~500 tokens) = ~2 000 prompts. Le nombre réel dépend de la taille du prompt et de la longueur de sortie.' }, { q: 'L\'optimisation des prompts réduit-elle significativement les coûts API ?', a: 'Oui, si le prompt est souvent réutilisé. Passer de 500 à 300 tokens économise $0.0004 par appel avec GPT-6.2 Sol, soit $146 par an à 1 000 appels par jour. Limiter la sortie et bien choisir le modèle pèsent davantage : GPT-6 Luna coûte 20 fois moins par token que GPT-6.2 Sol.' }, { 'q': 'Combien coûte un token d’IA ?', 'a': 'Les API facturent au million de tokens. À $2.00 par million de tokens d’entrée (GPT-6.2 Sol), 1 000 tokens coûtent $0.002 ; à $0.10 (GPT-6 Luna), $0.0001. Les tokens de sortie coûtent plus cher.' }, { 'q': 'Les prompts plus longs consomment-ils plus de tokens et coûtent-ils plus cher ?', 'a': 'Oui. L’entrée est facturée au token : un prompt deux fois plus long coûte environ deux fois plus en entrée, à chaque appel. La formulation compte aussi : remplissage et contexte répété ajoutent des tokens. La longueur de la réponse pèse souvent davantage, car la sortie coûte plus par token.' }, { 'q': 'Que signifie une limite de 6 000 tokens par minute ?', 'a': 'Votre compte peut faire traiter environ 6 000 tokens par minute à ce modèle. Deux requêtes de 3 000 tokens l’épuisent et les suivantes reçoivent une erreur (HTTP 429) jusqu’au retour de capacité. Raccourcissez les prompts, fixez une longueur de sortie maximale réaliste et espacez les requêtes.' }, { 'q': 'Les modèles comptent-ils les tokens différemment ?', 'a': 'Oui. Chaque famille de modèles a son tokeniseur. Selon Anthropic, Claude 4.7 et les modèles suivants produisent environ 30 % de tokens en plus pour le même texte que les Claude antérieurs. Comparez le coût par tâche accomplie, pas seulement le prix au token.' }, { 'q': 'Quel modèle d’IA a le prix au token le plus bas ?', 'a': 'Parmi les modèles du tableau, GPT-6 Luna et Claude Haiku 5.5 (prompts jusqu’à 100 000 tokens) ont le prix catalogue le plus bas : $0.10 en entrée et $0.50 en sortie par million de tokens. Les modèles locaux n’ont pas de frais au token mais demandent du matériel et de l’électricité. PromptQuorum n’a pas testé quel modèle consomme le moins de tokens pour votre tâche.' }, { 'q': 'Comment fixer le prix d’un produit d’IA quand le coût en tokens par requête est imprévisible ?', 'a': 'La facturation au token suit de près votre coût d’API. La facturation à la requête ou au résultat est plus simple pour le client, mais vous portez la variation. Mesurez la consommation de requêtes réelles, calculez sur un percentile élevé plutôt que sur la moyenne, limitez la sortie et fixez des plafonds d’usage. Il n’existe pas de marge standard sur le coût des tokens.' }, { 'q': 'Quelle est la limite de tokens de ChatGPT ?', 'a': 'La [page tarifaire](https://chatgpt.com/pricing) d’OpenAI indique des fenêtres de contexte par offre : modèles Instant, 27K tokens en Free, 54K en Go et Plus, 128K en Pro ; modèles de raisonnement, 256K en Go et Plus et 400K en Pro. Une partie est réservée aux instructions système. Via l’API, GPT-6.2 Sol dispose d’une fenêtre de 1 050 000 tokens.' } ] }, relatedReading: { title: 'Lecture recommandée', items: [ '[Comment fonctionnent vraiment les LLMs](/fr/prompt-engineering/how-llms-actually-work) — tokenisation, fenêtres de contexte et paramètres d’inférence qui déterminent ces coûts', '[System prompt vs user prompt](/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — comment la longueur du prompt système influe directement sur le coût en tokens de chaque appel', '[Fenêtres de contexte expliquées](/fr/prompt-engineering/context-windows-explained-why-ai-forgets) — le problème du « perdu au milieu » et l’effet de la taille de fenêtre sur le coût et la qualité', '[Installer Ollama](/fr/local-llms/how-to-install-ollama) — mettre en place une inférence locale sans coût par token pour les volumes élevés ou les données sensibles', '[Quantification LLM expliquée](/fr/local-llms/llm-quantization-explained) — les besoins en RAM des modèles locaux qui remplacent les coûts d’API cloud', '[Meilleurs LLMs locaux en 2026](/fr/local-llms/best-local-llms-2026) — quels modèles locaux peuvent remplacer les API cloud selon le type de tâche' ] }, sources: { title: 'Sources et lectures supplémentaires', items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)'] } } as any },
    ja: { theme: 'Fundamentals', 
      designSkin: 'hub',
      metaDescription: 'プロンプトはすべてトークンを消費し、AIの費用と上限を左右します。トークンの数え方、GPT-6・Claude・Geminiの料金、ローカルLLMという選択肢を解説します。', heroImage: '/images/tokens-costs-limits-overview-hero-ja.webp', title: 'トークン、コスト＆制限：AIプロンプティングの経済学', intro: 'すべてのAI APIコールはトークン（モデルが処理できる内容と支払う金額を制御する単位）で測定および課金されます。トークンを理解することは、効率的で費用対効果の高いプロンプトエンジニアリングの基礎です。', publishDate: '2026-03-22', readTime: '13分で読める', primaryTerm: 'LLMトークン',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'タスクタイプ別のAIモデル選択 — コスト最適化ガイド',
        description: '出力品質を犠牲にせずにAPIコストを最小化するために、各タスクタイプにどのAIモデルを使用するか（2026年時点）。',
        url: 'https://www.promptquorum.com/ja/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: '単純な分類やはい/いいえのタスク',
            description: 'GPT-6 LunaまたはGemini 3.5 Flash-Liteを使ってください。トークン単価はGPT-6.2 Solより4〜20倍安価です。Claude Haiku 5.5は20倍安価です。精度はご自身の例で確認してください。',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '短い事実に基づくQ&A',
            description: 'GPT-6 LunaまたはClaude Haiku 5.5を使用してください — フロンティアモデルより4〜20倍安価です。検索タスク、単一回答の質問、エンティティ抽出に適しています。',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: '複雑な分析やコード生成',
            description: 'GPT-6.2 SolまたはClaude Opus 5.5を使用してください — 多段階の推論、デバッグ、技術的統合にはフロンティア能力が必要です。',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: '長文の創作',
            description: 'Claude Opus 5.5またはGPT-6.2 Solを使用してください — どちらも長い出力にわたる持続的な物語品質とスタイルの一貫性に優れています。',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: '大量のプライベートまたは自動化されたワークフロー',
            description: 'OllamaやLM Studio経由のローカルモデルを使用してください — トークンあたりのAPIコストはゼロです。VRAMへの投資が必要で、「十分な」品質で許容されるタスクに最適です。',
          }
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html', gammaDescription: 'スライドデッキは、トークン料金、レート制限、モデル選択、コスト削減戦略をカバーします。AIトークン経済学リファレンスカードとしてPDFをダウンロード。', sections: { definition: { title: 'トークンとは何ですか?', content: [ '**トークンはAIモデルが処理するテキストの最小単位であり、約3〜4文字または英単語の3/4です。** 英語では、「ChatGPT」は2トークンとカウントされ、「Hello, how are you?」は約5〜6トークンです。他の言語では同じ内容により多くのトークンが必要になることが多く、分割の仕方はモデルごとに異なります。プロンプト（入力）のすべてのトークンと、モデルが出力するすべてのトークンについて課金されます。トークンを理解することは、[プロンプトエンジニアリングとは何か](/prompt-engineering/what-is-prompt-engineering)の基礎です。これは、信頼できる出力を得るために入力を構造化する実践です。', 'モデルは単語や文字で「考える」のではありません。内部的には、テキストをトークンIDに変換し、数値的に処理します。これはトークン化が重要な理由です。1つの文字変更は時々トークン境界に影響を与える可能性があり、冗長な単語を含む整理の悪いプロンプトは出力品質を改善することなく数百のトークンを無駄にする可能性があります。', '一文で：トークンはAIモデルが処理するテキストの最小単位であり、約3〜4文字または英単語の3/4であり、すべての入力トークンと出力トークンについて課金されます。' ] }, tldr: { title: '重要なポイント', isTldr: true, items: [ 'トークンはAIのコストと処理の単位です。英語では約3〜4文字=1トークン。他の言語ではより多くのトークンが必要です。', '入力トークンと出力トークンに対して個別に支払います。出力トークンは通常5〜8倍の費用がかかります。長い冗長な出力がコストが急増する場所です。', 'トークン計算には、システムプロンプト、完全な会話履歴、添付ファイル、および画像が含まれます。最後のメッセージだけではありません。', 'レート制限（1分あたりのリクエスト数、1分あたりのトークン数）は、不正使用を防ぎ、リソースの公正な配分を保証するために存在します。無料層には厳しい制限があります。有料層ははるかに高いです。', 'タスクに適切なモデルを使用すると、コストが4〜20倍削減されます。GPT-6 LunaまたはClaude Haiku 5.5は、GPT-6.2 SolまたはClaude Opus 5.5を必要としないタスクを処理できます。', 'OllamaまたはLM Studioを経由したローカルLLMは、トークンあたりのAPI費用がゼロですが、VRAM投資が必要であり、フロンティアモデルよりも機能が低いです。' ] }, tokenCounting: { title: '実際のトークン計数のしくみ', content: '**APIコールのすべての要素—システムプロンプト、会話履歴、新しいメッセージ、ファイル、およびモデル自体の出力—クォータからトークンを消費します。** これが、小さなメッセージで始まった会話が5回のやり取り後に突然高額になる理由です。すべてについて支払っています。[システムプロンプトとユーザープロンプト](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)の区別を理解することは重要です。両方が各呼び出しで課金されるためです。', items: [ '**システムプロンプト：** メッセージごとに1回カウントされます。200単語のシステムプロンプト=毎回のAPI呼び出しで約250トークン。', '**完全な会話履歴：** 明示的に要約または削除されない限り、すべてのリクエストに含まれます。ターン2ごとに500トークンを持つ10ターンの会話=ターン11で再度カウントされた5,000トークン。', '**入力メッセージ：** そのままカウントされます。', '**添付ファイルや画像：** 費用はサイズで決まります。Anthropicの資料では、1,000×1,000 pxの画像は約1,300トークン（最新モデルの大きな画像では最大約4,800）、PDFは通常1ページ1,500〜3,000トークンです。', '**モデル出力：** 生成された応答は出力トークンレート（通常は入力レートより5〜8倍高い）で完全にカウントされます。', '**実例：** 3ターンのリサーチ会話：システムプロンプト（300トークン）+ユーザーQ1（150トークン）+モデルA1（200トークン）+ユーザーQ2（200トークン）+モデルA2（300トークン）+ユーザーQ3（100トークン）=**ここまでで1,250トークン**。Q3を送信すると、履歴全体（1,250トークン）を再度支払います。短いフォローアップ1つで、以前の会話全体と同じくらいの費用がかかる可能性があります。' ] }, pricing: { title: 'クラウドプロバイダー各社の料金', content: [ '価格はモデルの性能によって大きく異なります。以下はすべて2026年12月13日時点の公開定価（米ドル）です。この一覧では出力トークンが入力トークンの5〜8倍で、コストはここで最も速く膨らみます。最大のコスト要因はモデル選びです。[GPT-6、Claude、Geminiの選び方](/ja/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model)をご覧ください。', 'Gemini 3.8 Flashは2026年12月31日まで$0.75 / $3.75、2027年1月1日から$1.50 / $7.50です。Claude Haiku 5.5は10万トークンまでのプロンプトで$0.10 / $0.50、それを超えると$0.50 / $2.50です。GPTの料金は入力27万2,000トークンまでのリクエストに適用されます。Gemini 4 Argonは非推奨となり、2026年12月15日からリクエストはGemini 4 Carbonに振り向けられます。', '最新の料金はこちらでご確認ください：[OpenAIの料金](https://developers.openai.com/api/docs/pricing) · [Anthropicの料金](https://platform.claude.com/docs/en/about-claude/pricing) · [Googleの料金](https://aistudio.google.com/docs/pricing)', '**定価以外にも請求額を左右する要素が3つあります。** プロンプトキャッシュ：キャッシュから読む繰り返し入力は大幅に安くなります（100万トークンあたりGPT-6.2 Solは$0.10、Claude Opus 5.5は$0.20）。ただしキャッシュへの書き込みには追加料金がかかる場合があります。バッチ処理：OpenAIとAnthropicはこれらのモデルをバッチで半額にしています。推論：思考トークンは出力として課金されます。APIの各応答には使用トークン数が示されます。' ], columns: [ 'モデル', '入力（1Mトークンあたり）', '出力（1Mトークンあたり）' ], rows: [ { 'モデル': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', '入力（1Mトークンあたり）': '$2.00', '出力（1Mトークンあたり）': '$10.00' }, { 'モデル': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', '入力（1Mトークンあたり）': '$4.00', '出力（1Mトークンあたり）': '$20.00' }, { 'モデル': 'Google [Gemini 4 Carbon](https://gemini.google.com)', '入力（1Mトークンあたり）': '$4.00', '出力（1Mトークンあたり）': '$20.00' }, { 'モデル': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', '入力（1Mトークンあたり）': '$0.10', '出力（1Mトークンあたり）': '$0.50' }, { 'モデル': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', '入力（1Mトークンあたり）': '$0.10〜', '出力（1Mトークンあたり）': '$0.50〜' }, { 'モデル': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', '入力（1Mトークンあたり）': '$0.75', '出力（1Mトークンあたり）': '$3.75' }, { 'モデル': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', '入力（1Mトークンあたり）': '$0.30', '出力（1Mトークンあたり）': '$2.50' }, { 'モデル': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', '入力（1Mトークンあたり）': '$2.00', '出力（1Mトークンあたり）': '$10.00' }, { 'モデル': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', '入力（1Mトークンあたり）': '$8.00', '出力（1Mトークンあたり）': '$40.00' } ], tableFormat: true }, rateLimits: { title: 'レート制限', content: '**レート制限は、1分あたりに実行できるリクエストの数（RPM）、1分あたりに処理できるトークン数（TPM）、または1日あたりのトークン数（TPD）のキャップです。** プロバイダーは制限を課して、不正使用を防ぎ、ユーザー間のリソースの公正な配分を保証し、価格層を作成します。無料層ユーザーは最も厳しい制限に直面しています。有料層ははるかに高いスループットのロックを解除します。', items: [ '**1分あたりのリクエスト（RPM）：** 60秒のウィンドウで実行できるAPI呼び出しの数。これを超過するとリクエストはキューに入れられるか拒否されます。', '**1分あたりのトークン数（TPM）：** トークンの総スループット。単一の大きなプロンプトは、数秒でTPMクォータ全体を消費できます。', '**制限に到達する一般的なシナリオ：** 高速連続呼び出し（秒あたり50以上）を行う自動パイプライン、大規模なバッチ処理ジョブ、またはバースト状況での無料層ユーザー。', '**公開されている例：** OpenAIはBuild層のGPT Solモデルを毎分5,000リクエスト・100万トークンとしています。AnthropicはStart層のClaude Opus 5.5を毎分4,000リクエスト、入力200万トークン、出力40万トークンとしています。GoogleはGeminiの上限をAI Studioに表示します。上限はモデルと層で異なるため、ご自身のアカウントページで確認してください。', '**回避策：** 小さなタスクをより大きなリクエストにバッチ処理（API呼び出しが少ない）、リクエスト間に遅延を追加、またはより高い層のアカウントにアップグレードします。' ] }, promptDesign: { title: 'プロンプト設計がコストを左右する仕組み', content: [ '**システムプロンプトを短くするとコストが下がる理由：** 入力トークンは呼び出しのたびに課金されるため、500トークンのシステムプロンプトは、モデルを問わず、200トークンのものより1回ごとのコストが高くなります。出力を変えない指示を削り、短縮後は自分のプロンプトで品質を確認してください。これは[速度のためのプロンプト方法](/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed)と一致しています。効率性はレイテンシとコストの両方を削減します。', '**プロンプトの不要なトークンはお金を無駄にします。コストは、会話内のすべてのAPI呼び出しにプロンプト全体が再度含まれるため、より速く蓄積されます。** 500トークンのシステムプロンプトを300トークンにトリミングすると、呼び出しあたり$0.0004が節約されます。1日1,000呼び出しでは、1日$0.40または年$146です。' ], items: [ '**コンテキストを積極的にトリミング：** モデルが既に知っていることを繰り返さないでください。「ユーザーはXを尋ねました。彼に私はYを言いました。今、彼はZを尋ねています」の代わりに、Zだけを含めてください。', '**明示的な長さの制約を使用します：** 「3つの箇条書きで回答」または「最大100語」は簡潔さを強制し、冗長な出力（より多くのコストがかかる）を防止します。', '**システムプロンプトのパディングを避ける：** すべてのフィラー単語はお金がかかります。「ユーザーを支援する専門家アシスタント」は10トークン。「専門家アシスタント」は6トークン。両方同じ意味を伝えます。', '**例：ふくよかvs。トリミングされたシステムプロンプト：**', '[悪いプロンプト]「多くの領域で広範な知識を持つ有用なAIアシスタント。ユーザーに詳細で包括的な回答を提供することでユーザーを支援します。徹底的になり、推論をステップバイステップで説明します。簡潔であることを避けてください。ユーザーは徹底的な説明を高く評価します。」', '[良いプロンプト]「あなたは専門家アシスタントです。正確で詳細な回答を提供します。あなたの推論を説明します。」', 'トークン差：悪い=55トークン、良い=13トークン。1日100呼び出し：42×100×30日×（$2.00/1M入力トークン）≈トリミングされたプロンプト1つで$0.25/月節約。' ] }, howToStart: { title: 'LLM APIコストを5つのステップで削減する方法', numberedItems: [ 'タスクの複雑さにモデルを一致させる：単純な分類とQ&AにはGPT-6 Luna（GPT-6.2 Solより20倍安価）またはClaude Haiku 5.5（20倍安価）を使用します', '会話履歴を5ターンごとにまとめる：履歴全体が各呼び出しで再度課金されるのを防ぎます（[チェーンオブソートプロンプティング](/prompt-engineering/chain-of-thought-prompting)に対応する手法—事前に推論を構造化します)', '出力の長さを明示的に制限：「3つの箇条書きで回答」または「100語以下」は冗長でトークンが多い応答を防止します', 'システムプロンプトをエッセンシャルにトリミング：フィラーフレーズを削除します。各冗長な単語はすべてのAPI呼び出しで再度課金されます', 'Ollamaを経由したローカルLLMを大量の非公開ワークフローでテスト：フロンティアモデルの機能の代償としてトークンあたりのコストがゼロ' ] }, modelSelection: { title: '適切なタスクのための適切なモデルの選択', content: '**すべてのタスクがOpenAI GPT-6.2 SolまたはAnthropicクロードOpusを必要とするわけではありません。** 単純な分類、事実的なQ&A、および多くの自動タスクは安いモデルでも十分に実行できることが多く、コストの差は大きくなります。', columns: [ 'タスクタイプ', '推奨モデル', 'コスト対GPT-6.2 Sol' ], rows: [ { 'タスクタイプ': '単純な分類/はい-いいえ', '推奨モデル': '[GPT-6 Luna](https://openai.com/chatgpt)、または[Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'コスト対GPT-6.2 Sol': '4〜20倍安い' }, { 'タスクタイプ': '短い事実のQ&A', '推奨モデル': 'GPT-6 LunaまたはClaude Haiku 5.5', 'コスト対GPT-6.2 Sol': '4〜20倍安い' }, { 'タスクタイプ': '複雑な分析またはコード', '推奨モデル': '[GPT-6.2 Sol](https://openai.com/chatgpt)または[Claude Opus 5.5](https://www.anthropic.com/claude)', 'コスト対GPT-6.2 Sol': 'ベースライン' }, { 'タスクタイプ': '長編の創造的なライティング', '推奨モデル': 'Claude Opus 5.5またはGPT-6.2 Sol', 'コスト対GPT-6.2 Sol': 'ベースライン' }, { 'タスクタイプ': '大量の非公開ワークフロー', '推奨モデル': '[Ollama](https://ollama.com/library/llama3.1)からのローカルモデル', 'コスト対GPT-6.2 Sol': 'ゼロAPIコスト' } ], tableFormat: true }, localLLMs: { title: 'ローカルLLM — コストゼロの選択肢', content: '**OllamaまたはLM Studioを経由したローカルモデルはトークンあたりのAPIコストがゼロです。ハードウェア（VRAMと電気代）に対してのみ支払います。** これにより、大量のワークフロー、プライバシーに敏感なアプリケーション、およびコスト関連のパイプラインに理想的です。トレードオフは機能（ローカルモデルはフロンティアモデルより遅れている）とレイテンシ（コンシューマーVRAM上の実行は遅い）です。[コンテキストウィンドウ](/prompt-engineering/context-windows-explained-why-ai-forgets)を理解することは、ローカル展開を計画する場合に不可欠です。VRAMはサポートできるコンテキストウィンドウサイズを制限します。', items: [ '**ハードウェア費用：** OllamaのLlama 3.1 8Bはダウンロードサイズが4.9 GBで、VRAM約8 GBのGPUに収まります。70B版は43 GBです。GPUメモリが制約になります。', '**機能トレードオフ：** ローカルモデルは分類、要約、反復タスクに優れています。GPT-6.2 SolやClaude Opus 5.5と比較して、マルチステップ推論、コード生成、創造的なライティングに苦労しています。', '**応答速度のトレードオフ：** ローカルの速度はモデルの大きさとハードウェア、クラウドの速度は回線と提供元の混雑状況に左右されます。ご自身のプロンプトで両方を測ってください。', '**ローカルを使用する場合：** 大量の自動化（1,000日+呼び出し/日）、GDPRに敏感なデータ（GDPR下の個人データを処理するEUユーザーはオンデバイス処理の恩恵を受けます）、または品質が「十分」のコスト関連ワークフロー。', '**クラウドを使用する場合：** レイテンシに敏感なアプリケーション、推論が必要なタスク、またはAPIコストが無視できる単発分析。' ] }, regionalContext: { title: '地域別の背景', content: [ '**EU / GDPR** 個人データを含むプロンプトをクラウドのAI APIに送る場合、処理者に関するGDPRの規定（第28条、データ処理契約）や、EU域外への移転では国際移転の規定が適用される可能性があります。この対応もAPI利用のコストですが、料金表には現れません。これは一般的な情報であり、法的助言ではありません。', 'Ollamaでローカルモデルを使うと、プロンプトは自社のハードウェアで処理され、AI提供事業者には渡りません。その他のGDPR上の義務は残ります。利用量が多ければ、ハードウェア費用を含めてもローカル推論が経済的に見合う場合があります。', 'BSI IT-Grundschutzを採用するドイツの組織は、データフローの文書化にAPIのトークンログを利用できます。それで十分かどうかは自社で評価する必要があります。', '**日本** 日本語は同じ意味の英語より多くのトークンに分割されることがよくありますが、その差はモデルのトークナイザーによります。予算を組む前に、Qwen3などのローカルモデルを含め、各モデルで自社の日本語サンプルを数えてください。個人情報を扱う場合は、個人情報保護法（APPI）の確認も必要です。', '**中国** 中国のデータセキュリティ法（数据安全法）や関連規則により、業務データの国外送信が制限される場合があります。海外のクラウドAPIを使う前に法務の助言を受けてください。Qwen3（アリババ）などのローカル推論なら、データは自社サーバーに留まります。' ] }, promptquorumHelps: { title: 'PromptQuorumがトークンコストを管理するのを支援する方法', content: [ '**PromptQuorumは2つのLLMを使用します。バックエンドLLMとフロントエンドLLM（プロンプト質問に答える選択したモデル）。** バックエンドLLMはプロンプトを最適化し、複数のフロントエンドモデル全体でQuorum コンセンサス分析を実行します。単一モデルのチャットインターフェイスとは異なり、PromptQuorumはトークン使用を可視化して実行可能にします。', '**バックエンドLLMトークンは常に表示されます。** フロントエンドトークンの可視性は、モデルにアクセスする方法に応じて異なります：', '- **公開インターフェイス**（Copilot、公開Claude Webチャット）：フロントエンドトークンは表示されません。バックエンドトークンのみが表示されます。', '- **ローカルモデル**（LM Studio、Ollama）：フロントエンドトークンは表示されます。ハードウェア上で実行され、PromptQuorumはトークン使用を直接確認します。', '- **API**（OpenAI、Anthropic）：場合によります。直接API統合では、フロントエンドトークンが表示されます。サードパーティエンドポイントまたは公開インターフェイス経由では、フロントエンドトークンは表示されません。', '**タスクに合わせてモデルを選ぶ：** ベンダーのラインナップにある小型モデルは、フラッグシップモデルよりトークン単価がかなり低く設定されています（各ベンダーが公開している料金表を参照）。単純な抽出や分類では十分なことが多いものの、結果はタスクによって異なるため、切り替える前に自分のプロンプトのサンプルを両方のモデルで試してください。' ] }, recipes: { title: 'トークンコストレシピ—一般的なシナリオ', content: '特定のワークフローのコスト最適化の出発点として、これらのテンプレートを使用してください。', items: [ '**「クイック検索/はい-いいえタスク」：** GPT-6 LunaまたはGemini 3.5 Flash-Liteを使用します。最小限のシステムプロンプト（≤50トークン）。会話履歴はありません。出力を1〜2文に制限します。タスクあたりの総コスト：~$0.00005〜0.0005。', '**「長い調査タスク（5〜10ターン）」：** Claude Opus 5.5を使い、5ターンごとに履歴を要約に置き換えます。例：Opus 5.5で入力2万・出力4,000トークンなら約$0.16です。', '**「自動パイプライン/バッチ処理」：** GPT-6 Lunaを使用してフィルタリングまたは分類（20倍安い）。エッジケースの最終合成のためにGPT-6.2 Solにのみエスケレートします。APIがサポートする場合、コンテキストキャッシュを再利用するために同様のプロンプトをバッチ処理します。', '**「プライバシーに敏感なワークフロー」：** OllamaまたはLM Studioをローカルで実行するようにルーティングします。コンテキストウィンドウ：8GB VRAM用4k〜8kトークン、16GB用16k〜32k。ゼロAPIコスト。データを自分のハードウェアに保つ代わりに、やや低い品質を受け入れます。', '**「モデル間の出力比較」：** 同じプロンプトをGPT-6.2 Sol、Claude Opus 5.5、GPT-6 Lunaに送り、品質と費用を比べて、基準を満たす最も安いモデルを選びます。各モデル入力500・出力500トークンなら$0.02未満です。' ] }, mistakes: { title: 'トークン請求書を膨らませるよくある間違い', content: 'これらのトークン浪費パターンを避けてください。', items: [ '**すべての呼び出しで完全な会話履歴を送信：** 会話が10ターン後に5,000トークンであれば、ターン11で5,000トークンを再度支払っています。わずか200トークンは新しいものです。解決策：5ターンごとに要約するか、APIがサポートしている場合はプロンプトキャッシングを使用します。', '**単純なタスクに高機能モデルを使用：** GPT-6.2 Solを「このメールから日付を抽出」に使用しないでください。GPT-6 Lunaを使用します。このタスク単独でのコスト差：20倍。', '**出力長を制限しない：** 漠然とした「Xについて教えてください」プロンプトは500トークンを返すことができますが、「50語で要約する」は60トークンを返します。冗長な応答に8倍以上支払います。', '**毎回呼び出し時に長いシステムプロンプトを繰り返す：** システムプロンプトが500トークンで100 APIコールを実行する場合、再利用またはキャッシングしないと50,000トークンが浪費されます。システムプロンプトテンプレートまたはリクエストレベルのキャッシングを使用します。', '**画像トークンを忘れる：** Claudeでは1,000×1,000 pxの画像が約1,300トークン、大きな画像は約4,800に達します。アップロード前に縮小するか、必要な範囲に切り抜いてください。', '**多数のバリエーションを定価で試す：** 20通り試せば1回の約20倍の費用です。まず少量で試し、結果を急がない場合はバッチAPI（OpenAIとAnthropicは半額）を使ってください。', '**会話の途中でモデルを切り替える：** APIは毎回履歴を再送し、新しいモデルは前のモデルのプロンプトキャッシュを使えないため、切り替え直後の呼び出しはキャッシュなしの料金になります。' ] }, faq: { title: 'よくある質問', faqs: [ { q: 'AIにおけるトークンとは何ですか?', a: 'トークンはAIモデルが処理するテキストの最小単位で、約3〜4文字または英単語の¾に相当します。「ChatGPT」は2トークンとしてカウントされます。すべての入力トークンと出力トークンに対して課金され、出力トークンは通常入力トークンより5〜8倍高くなります。' }, { q: 'GPT-6.2 Solはトークンあたりいくらですか?', a: 'GPT-6.2 Sol（Solティア）は入力100万トークンあたり$2.00、出力100万トークンあたり$10.00です。GPT-6 Lunaは入力100万トークンあたり$0.10、出力100万トークンあたり$0.50で、フルのGPT-6.2 Sol性能が不要なタスクでは約20倍安価です。' }, { q: 'レート制限はどのように機能しますか?', a: 'レート制限は毎分のリクエスト数（RPM）とトークン数（TPM）の上限で、提供元、モデル、層によって異なります。例：OpenAIはBuild層のGPT Solモデルで5,000 RPM・100万TPM、AnthropicはStart層のClaude Opus 5.5で4,000 RPM・入力200万TPMです。リクエストを分散し、急がない処理はバッチにするか、上の層に移行してください。' }, { q: '典型的な記事またはレポートはいくつのトークンですか?', a: '1,000語の英語記事は約1,300トークンです。AnthropicはPDF1ページあたり1,500〜3,000トークンとしているため、10ページのPDFは15,000〜30,000トークンになることがあります。1,000×1,000 pxの画像はClaudeで約1,300トークンです。他社の数え方は異なります。' }, { q: '短いプロンプトでもAPI請求書が予想より高いのはなぜですか?', a: '3つの一般的な原因：（1）各呼び出しで完全な会話履歴を送信しています。5ターン後に要約します。（2）システムプロンプトが長い場合。本質的にトリミングしてください。（3）単純なタスクに高機能モデルを使用しています。分類または短いQ&AにはGPT-6 LunaまたはHaikuに切り替えます。' }, { q: 'より長いシステムプロンプトは常により良い出力を意味しますか?', a: 'いいえ。よく作られた100トークンシステムプロンプトは、しばしば冗長な500トークンプロンプトを上回ります。品質は量を打ちます。特異性は冗長性を打ちます。' }, { q: 'クラウドAPIの代わりにローカルLLMをいつ使うべきですか?', a: 'ローカルLLMを使用する場面：大量の自動化（1,000+呼び出し/日）、個人データがインフラの外に出てはいけないGDPR機微データ、または品質が「十分」であるコスト重視のパイプライン。クラウドAPIを使用する場面：レイテンシに敏感なアプリケーション、複雑な推論タスク、またはAPIコストが無視できる単発の分析。' }, { q: 'AI APIのトークンコストを削減するにはどうすればいいですか?', a: '7つの戦略：システムプロンプトをトリミングする、出力の長さを制限する、5ターンごとに会話履歴を要約する、単純なタスクには安価なモデルを使う、完全な会話履歴の送信を避ける、アップロード前に画像を縮小する、手動ではなくテスト呼び出しをバッチ処理する。' }, { q: '典型的なAIプロンプトはいくつのトークンを使用しますか?', a: '決まった数はありません。英語の目安では、短い質問は30トークン未満、1段落は約100、例を含むプロンプトは数百です。システムプロンプト、会話履歴、添付文書が加わると数千になることもあります。正確な数はAPIの応答でわかります。' }, { q: 'プロンプトが3,000トークンあるとはどういう意味ですか?', a: '3,000トークンは英語で約2,250語、4〜5ページ分です。プロンプトでは、長いシステムプロンプト、会話履歴、添付文書が含まれていることが多いです。' }, { q: 'モデルによって各AIプロンプトのコストはどのくらい違いますか?', a: 'プロンプトあたりのコストは、プロンプトの長さと出力によって異なります。100万トークンあたりの定価（入力／出力）：GPT-6 Luna $0.10／$0.50、Claude Haiku 5.5 $0.10〜／$0.50〜、Gemini 3.5 Flash-Lite $0.30／$2.50、GPT-6.2 Sol $2.00／$10.00、Claude Opus 5.5 $4.00／$20.00。' }, { q: 'AIプロンプトのトークンはどのように計算されますか?', a: 'トークンはテキストを3〜4文字（英単語の約¾）の単位に分解して計算されます。システムプロンプト、会話履歴、画像、添付ファイル、出力がすべてカウントされます。ほとんどのAPIプロバイダーは応答内で正確なトークン数を表示します。短いプロンプトと制限された出力はトークン使用量を削減します。' }, { q: '1,000語のプロンプトは何トークンですか?', a: '1,000語のプロンプトは英語で約1,300トークンです。他の言語ではより多くなることがよくあります。正確な数は使う語とモデルのトークナイザーによります。' }, { q: 'トークン制限は単一のプロンプトに基づくものですか、それとも会話全体に基づくものですか?', a: 'トークン制限は、すべてのシステムプロンプト、以前のメッセージ、取得されたドキュメント、現在のプロンプトを含む会話履歴全体に適用されます。レート制限（1分あたりのトークン数）は、1つのプロンプトだけでなく、その時間枠内のすべてのAPI呼び出しにわたって累積されます。' }, { q: '100万トークンからいくつのプロンプトが得られますか?', a: '100万トークンで：各プロンプトが平均150〜500トークンの場合、2,000〜6,667のプロンプト。GPT-6 Lunaのプロンプト（約300トークン）=約3,333のプロンプト。GPT-6.2 Solのプロンプト（約500トークン）=約2,000のプロンプト。実際の数はプロンプトサイズと出力の長さによって異なります。' }, { q: 'プロンプトの最適化はAPIコストを大幅に削減しますか?', a: 'はい、繰り返し使うプロンプトなら効果があります。500トークンを300に削ると、GPT-6.2 Solでは1回$0.0004、1日1,000回で年間$146の節約です。出力の長さ制限とモデル選びはさらに効きます。GPT-6 Lunaのトークン単価はGPT-6.2 Solの20分の1です。' }, { 'q': 'AIのトークン1つはいくらですか？', 'a': 'APIは100万トークン単位で課金します。入力100万トークンが$2.00（GPT-6.2 Sol）なら1,000トークンは$0.002、$0.10（GPT-6 Luna）なら$0.0001です。出力トークンはより高価です。' }, { 'q': 'プロンプトが長いほどトークンも費用も増えますか？', 'a': 'はい。入力はトークン単位の課金なので、2倍の長さのプロンプトは呼び出しのたびに入力費用が約2倍になります。言い回しも影響し、冗長な表現や繰り返しの文脈はトークンを増やします。出力は単価が高いため、応答の長さの影響がさらに大きいこともあります。' }, { 'q': '毎分6,000トークンの制限とは何ですか？', 'a': 'そのモデルで毎分約6,000トークンまで処理できるという意味です。3,000トークンのリクエスト2件で使い切り、以降は容量が戻るまでエラー（HTTP 429）になります。プロンプトを短くし、最大出力長を現実的に設定し、リクエストを分散してください。' }, { 'q': 'モデルによってトークンの数え方は違いますか？', 'a': 'はい。モデルの系統ごとにトークナイザーが異なります。Anthropicによると、Claude 4.7以降のモデルは、同じ文章でそれ以前のClaudeより約30%多いトークンになります。トークン単価だけでなく、タスク1件あたりの費用で比べてください。' }, { 'q': 'トークン単価が最も安いAIモデルはどれですか？', 'a': '上の表では、GPT-6 LunaとClaude Haiku 5.5（10万トークンまでのプロンプト）が最も低い定価で、100万トークンあたり入力$0.10、出力$0.50です。ローカルモデルはトークン課金がありませんが、ハードウェアと電気代が必要です。どのモデルがお客様のタスクで最も少ないトークンで済むかは、PromptQuorumではテストしていません。' }, { 'q': 'リクエストごとのトークン費用が読めないAI製品は、どう価格設定すべきですか？', 'a': 'トークン課金はAPI費用にほぼ連動します。リクエスト単位や成果単位は顧客にわかりやすい一方、変動は自社が負います。実際のリクエストで消費量を測り、平均ではなく高いパーセンタイルで見積もり、出力長と利用上限を設定してください。トークン費用に対する標準的な利益率はありません。' }, { 'q': 'ChatGPTのトークン上限はいくつですか？', 'a': 'OpenAIの[料金ページ](https://chatgpt.com/pricing)は、プラン別のコンテキストウィンドウを示しています。InstantモデルはFreeが27K、GoとPlusが54K、Proが128K、推論モデルはGoとPlusが256K、Proが400Kトークンです。一部はシステム指示用に確保されます。APIのGPT-6.2 Solは105万トークンです。' } ] }, relatedReading: { title: '関連の読み物', items: [ '[LLMは実際にどのように機能するか](/ja/prompt-engineering/how-llms-actually-work) — これらのコストを左右するトークン化、コンテキストウィンドウ、推論パラメータ', '[システムプロンプト vs ユーザープロンプト](/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — システムプロンプトの長さが毎回のAPI呼び出しのトークンコストに直接影響する仕組み', '[コンテキストウィンドウの説明](/ja/prompt-engineering/context-windows-explained-why-ai-forgets) — 中間で情報が埋もれる問題と、ウィンドウサイズがコストと品質に与える影響', '[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) — 大量処理やプライバシー重視のワークフロー向けに、トークン課金ゼロのローカル推論を構築する', '[LLM量子化を解説](/ja/local-llms/llm-quantization-explained) — クラウドAPIコストを置き換えるローカルモデルのRAM要件', '[2026年 最高のローカルLLM](/ja/local-llms/best-local-llms-2026) — タスクの種類ごとに、どのローカルモデルがクラウドAPIを置き換えられるか' ] }, sources: { title: 'ソースおよび詳細を読む', items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)'] } } as any },
    zh: { theme: 'Fundamentals', 
      designSkin: 'hub',
      metaDescription: '每个提示都会消耗令牌，它决定AI的费用和限额。本文讲解令牌计数、GPT-6、Claude和Gemini的价格，以及本地LLM方案。', heroImage: '/images/tokens-costs-limits-overview-hero-zh.webp', title: '令牌、成本和限制：AI提示的经济学', intro: '每个AI API调用都用令牌来测量和计费——该单位控制模型可以处理的内容以及您支付的金额。理解令牌是高效且经济有效提示的基础。', publishDate: '2026-03-22', readTime: '13分钟阅读', primaryTerm: 'LLM令牌',
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '按任务类型选择AI模型 — 成本优化指南',
        description: '截至2026年，针对每种任务类型应使用哪种AI模型，以在不牺牲输出质量的情况下将API成本降至最低。',
        url: 'https://www.promptquorum.com/zh/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: '简单分类或是/否任务',
            description: '使用GPT-6 Luna或Gemini 3.5 Flash-Lite——令牌单价比GPT-6.2 Sol便宜4–20倍。Claude Haiku 5.5便宜20倍。请用自己的示例检验准确度。',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '简短的事实性问答',
            description: '使用GPT-6 Luna或Claude Haiku 5.5——比前沿模型便宜4-20倍。适用于查找任务、单一答案问题和实体提取。',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: '复杂分析或代码生成',
            description: '使用GPT-6.2 Sol或Claude Opus 5.5——多步推理、调试和技术综合需要前沿能力。',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: '长篇创意写作',
            description: '使用Claude Opus 5.5或GPT-6.2 Sol——两者在长篇输出中都擅长保持叙事质量和风格一致性。',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: '大批量私有或自动化工作流程',
            description: '通过Ollama或LM Studio使用本地模型——每个令牌的API成本为零。需要投资VRAM；最适合"足够好"质量可以接受的任务。',
          }
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html', gammaDescription: '幻灯片涵盖：令牌定价、速率限制、模型选择和降本策略。下载PDF作为AI令牌经济学参考卡。', sections: { definition: { title: '什么是令牌？', content: [ '**令牌是AI模型处理的最小文本单位，大约3-4个字符或3/4个英文单词。** 在英文文本中，"ChatGPT"计为2个令牌，"Hello, how are you?"大约是5-6个令牌。其他语言表达相同内容往往需要更多令牌，而且每个模型的切分方式不同。您需要为提示（输入）中的每个令牌和模型输出的每个令牌付费。理解令牌对于了解[什么是提示工程](/prompt-engineering/what-is-prompt-engineering)——构造输入以获得可靠输出的实践——是基础。', '模型不会用文字或字符"思考"。在内部，它们将您的文本转换为令牌ID并进行数值处理。这就是为什么令牌化很重要：单个字符更改有时会影响令牌边界，而包含冗余单词的组织不当的提示可能会浪费数百个令牌而不会改善输出质量。', '一句话：令牌是AI模型处理的最小文本单位，大约3-4个字符或3/4个英文单词，您需要为每个输入令牌和输出令牌付费。' ] }, tldr: { title: '重点', isTldr: true, items: [ '令牌是AI成本和处理的单位。大约3-4个字符=英文中的1个令牌；其他语言需要更多令牌。', '您为输入令牌和输出令牌分别付费——输出令牌费用通常是输入的5-8倍。长冗长的输出是成本飙升的地方。', '令牌计数包括系统提示、完整的对话历史、附加文件和图像——不仅仅是您的最后一条消息。', '速率限制（每分钟请求数、每分钟令牌数）存在以防止滥用并确保公平的资源分配。免费层有严格的限制；付费层要高得多。', '为任务使用正确的模型可以将成本降低4-20倍。GPT-6 Luna或Claude Haiku 5.5可以处理不需要GPT-6.2 Sol或Claude Opus 5.5的任务。', '通过Ollama或LM Studio的本地LLM具有零令牌API成本，但需要VRAM投资且功能低于前沿模型。' ] }, tokenCounting: { title: '令牌计数在实践中的工作原理', content: '**API调用的每个元素——系统提示、对话历史、新消息、文件和模型自身的输出——都从您的配额中消耗令牌。** 这就是为什么以小消息开始的对话在五次往返后可能会突然变得昂贵。您为所有内容付费，累计。理解[系统提示和用户提示](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)之间的区别至关重要，因为两者在每次调用时都会计费。', items: [ '**系统提示：** 每条消息计算一次。200字系统提示=每次API调用约250个令牌。', '**完整对话历史：** 除非明确汇总或删除，否则包含在每个请求中。一个有10轮、每轮500个令牌的对话=第11轮再次计算5000个令牌。', '**您的输入消息：** 按原样计算。', '**附加文件或图片：** 费用取决于大小。Anthropic文档显示，一张1,000×1,000像素的图片约1,300令牌（其最新模型处理大图最多约4,800），PDF通常每页1,500–3,000令牌。', '**模型输出：** 生成的响应以输出令牌速率（通常比输入速率高5-8倍）完全计算。', '**工作示例：** 一个3轮的研究对话：系统提示（300个令牌）+用户Q1（150个令牌）+模型A1（200个令牌）+用户Q2（200个令牌）+模型A2（300个令牌）+用户Q3（100个令牌）=**到目前为止1250个令牌**。当您发送Q3时，您再次为整个历史（1250个令牌）加上A3的输出付费。一个"短"后续可能花费与整个先前对话一样多。' ] }, pricing: { title: '各云服务商定价对比', content: [ '价格因模型能力差异很大。以下均为截至2026年12月13日的公开目录价（美元）。在这份清单中，输出令牌价格是输入令牌的5–8倍，费用也主要在这里累积。选择模型是最大的成本杠杆——参见[如何在GPT-6、Claude和Gemini之间选择](/zh/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model)。', 'Gemini 3.8 Flash在2026年12月31日前为$0.75 / $3.75，2027年1月1日起为$1.50 / $7.50。Claude Haiku 5.5在提示不超过100,000令牌时为$0.10 / $0.50，超过后为$0.50 / $2.50。GPT价格适用于输入不超过272,000令牌的请求。Gemini 4 Argon已弃用：自2026年12月15日起，Google会将其请求转到Gemini 4 Carbon。', '查看最新价格：[OpenAI价格](https://developers.openai.com/api/docs/pricing) · [Anthropic价格](https://platform.claude.com/docs/en/about-claude/pricing) · [Google价格](https://aistudio.google.com/docs/pricing)', '**除目录价外，还有三点影响账单。** 提示缓存：从缓存读取的重复输入便宜得多（每百万令牌GPT-6.2 Sol为$0.10，Claude Opus 5.5为$0.20），但写入缓存可能另收费。批处理：OpenAI和Anthropic对这些模型的批处理收半价。推理：思考令牌按输出计费。每次API响应都会报告所用令牌数。' ], columns: [ '模型', '输入（每百万令牌）', '输出（每百万令牌）' ], rows: [ { '模型': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', '输入（每百万令牌）': '$2.00', '输出（每百万令牌）': '$10.00' }, { '模型': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', '输入（每百万令牌）': '$4.00', '输出（每百万令牌）': '$20.00' }, { '模型': 'Google [Gemini 4 Carbon](https://gemini.google.com)', '输入（每百万令牌）': '$4.00', '输出（每百万令牌）': '$20.00' }, { '模型': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', '输入（每百万令牌）': '$0.10', '输出（每百万令牌）': '$0.50' }, { '模型': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', '输入（每百万令牌）': '$0.10起', '输出（每百万令牌）': '$0.50起' }, { '模型': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', '输入（每百万令牌）': '$0.75', '输出（每百万令牌）': '$3.75' }, { '模型': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', '输入（每百万令牌）': '$0.30', '输出（每百万令牌）': '$2.50' }, { '模型': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', '输入（每百万令牌）': '$2.00', '输出（每百万令牌）': '$10.00' }, { '模型': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', '输入（每百万令牌）': '$8.00', '输出（每百万令牌）': '$40.00' } ], tableFormat: true }, rateLimits: { title: '速率限制', content: '**速率限制是您可以每分钟进行的请求数（RPM）、可以每分钟处理的令牌数（TPM）或每天令牌数（TPD）的上限。** 提供商设置限制以防止滥用、确保用户间的公平资源分配并创建价格层。免费层用户面临最严格的限制；付费层解锁更高的吞吐量。', items: [ '**每分钟请求数（RPM）：** 您在60秒窗口内可以进行的API调用数。超过此限制，请求将排队或被拒绝。', '**每分钟令牌数（TPM）：** 总令牌吞吐量。单个大型提示可以在几秒内消耗整个TPM配额。', '**您遇到限制的常见场景：** 进行快速顺序调用（每秒50+）的自动化管道、大型批处理作业或免费层用户在突发情况下。', '**公开示例：** OpenAI列出Build层GPT Sol模型每分钟5,000次请求、1,000,000令牌。Anthropic列出Start层Claude Opus 5.5每分钟4,000次请求、2,000,000输入令牌和400,000输出令牌。Google在AI Studio中显示您的Gemini限额。限额因模型和层级而异，请查看账户页面。', '**解决方法：** 将小任务批处理为较大的请求（较少API调用）、在请求之间添加延迟或升级到更高层的帐户。' ] }, promptDesign: { title: '提示词设计如何控制成本', content: [ '**为什么更短的系统提示能降低成本：** 输入令牌在每次调用时都会计费，因此无论使用哪个模型，500令牌的系统提示每次请求的成本都高于200令牌的系统提示。删除不改变输出的说明，缩短后用您自己的提示重新检查质量。这与[如何为速度提示](/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed)一致——效率降低了延迟和成本。', '**提示中的每个不必要的令牌都浪费金钱——成本累积更快，因为整个提示在对话中的每次API调用时都会重新包含。** 将500令牌系统提示修剪到300令牌可以节省每次调用$0.0004，但在每天1000次调用时，这是$0.40/天或$146/年。' ], items: [ '**积极修剪上下文：** 不要重复模型已经知道的内容。不要说"用户问了X。我告诉他们Y。现在他们问Z"，只需包括Z。', '**使用明确的长度限制：** "用3个要点回答"或"最多100个单词"强制简洁性并防止冗长输出（成本更高）。', '**避免系统提示中的填充：** 每个填充字都花钱。"您是一个可以帮助用户的有用的AI助手"是10个令牌。"您是一个有用的AI助手"是6个令牌。两者都传达相同的含义。', '**示例：膨胀vs。修剪系统提示：**', '[不好的提示]"您是一个具有跨许多领域广泛知识的有用AI助手。您通过提供详细、全面的答案来帮助用户。始终彻底并逐步解释您的推理。避免简洁——用户欣赏全面的解释。"', '[好的提示]"您是一个有用的AI助手。提供准确、详细的答案。解释您的推理。"', '令牌差异：不好=55个令牌，好=13个令牌。每天100次调用：42×100×30天×（$2.00/1M输入令牌）≈通过仅一个修剪提示节省$0.25/月。' ] }, howToStart: { title: '如何在5个步骤中降低LLM API成本', numberedItems: [ '将模型与任务复杂性匹配：对于简单分类和问答使用GPT-6 Luna（比GPT-6.2 Sol便宜20倍）或Claude Haiku 5.5（便宜20倍）', '每5轮汇总对话历史：防止每次调用都重新计费整个历史（与[思维链提示](/prompt-engineering/chain-of-thought-prompting)一致的技术——预先构造您的推理）', '明确限制输出长度："用3个要点回答"或"最多100个单词"可防止冗长的令牌密集响应', '将系统提示修剪到要点：删除填充短语；每个冗余字都在每个API调用时重新计费', '通过Ollama测试本地LLM用于大量私有工作流：每令牌零API成本，代价是前沿模型能力' ] }, modelSelection: { title: '为正确的任务选择正确的模型', content: '**并非每项任务都需要OpenAI GPT-6.2 Sol或Anthropic Claude Opus。** 简单分类、事实性问答和许多自动化任务在更便宜的模型上往往也能很好地运行——成本差异很大。', columns: [ '任务类型', '推荐模型', '与GPT-6.2 Sol成本' ], rows: [ { '任务类型': '简单分类/是或否', '推荐模型': '[GPT-6 Luna](https://openai.com/chatgpt)或[Gemini 3.5 Flash-Lite](https://gemini.google.com)', '与GPT-6.2 Sol成本': '便宜4-20倍' }, { '任务类型': '简短的事实问答', '推荐模型': 'GPT-6 Luna或Claude Haiku 5.5', '与GPT-6.2 Sol成本': '便宜4-20倍' }, { '任务类型': '复杂分析或代码', '推荐模型': '[GPT-6.2 Sol](https://openai.com/chatgpt)或[Claude Opus 5.5](https://www.anthropic.com/claude)', '与GPT-6.2 Sol成本': '基准线' }, { '任务类型': '长篇创意写作', '推荐模型': 'Claude Opus 5.5或GPT-6.2 Sol', '与GPT-6.2 Sol成本': '基准线' }, { '任务类型': '大容量私有工作流', '推荐模型': '通过[Ollama](https://ollama.com/library/llama3.1)的本地模型', '与GPT-6.2 Sol成本': '零API成本' } ], tableFormat: true }, localLLMs: { title: '本地LLM——零成本选项', content: '**通过Ollama或LM Studio的本地模型具有零令牌API成本——您仅为硬件（VRAM和电力）付费。** 这使它们非常适合大容量工作流、隐私敏感应用程序和成本关键管道。权衡是能力（本地模型落后于前沿模型）和延迟（在消费者VRAM上运行较慢）。在规划本地部署时，理解[上下文窗口](/prompt-engineering/context-windows-explained-why-ai-forgets)至关重要——您的VRAM限制您可以支持的上下文窗口大小。', items: [ '**硬件成本：** Ollama中的Llama 3.1 8B下载大小为4.9 GB，可放入约8 GB显存的GPU；70B版本为43 GB。GPU显存是限制因素。', '**能力权衡：** 本地模型在分类、摘要和重复任务中表现出色。与GPT-6.2 Sol或Claude Opus 5.5相比，他们在多步骤推理、代码生成和创意写作方面苦苦挣扎。', '**延迟权衡：** 本地速度取决于模型大小和硬件，云端速度取决于网络和服务商负载。请用自己的提示实测两者。', '**何时使用本地：** 大容量自动化（1000+次调用/天）、GDPR敏感数据（在GDPR下处理个人数据的欧盟用户受益于设备上的处理）或质量"足够好"的成本关键工作流。', '**何时使用云：** 延迟敏感应用程序、需要推理的任务或API成本可忽略的一次性分析。' ] }, regionalContext: { title: '区域背景', content: [ '**欧盟 / GDPR** 如果提示中含有个人数据并发送到云端AI API，可能适用GDPR关于处理者的规定（第28条，数据处理协议），向欧盟以外传输时还可能适用跨境传输规定。这部分工作也是API调用成本的一部分，但不会出现在价目表中。本内容为一般信息，不构成法律建议。', '通过Ollama使用本地模型时，提示在您自己的硬件上处理，AI服务商不会收到。您的其他GDPR义务仍然适用。在调用量大时，即使计入硬件成本，本地推理在经济上也可能有竞争力。', '采用BSI IT-Grundschutz的德国组织可以在记录数据流时使用API的令牌日志。是否足够需要自行评估。', '**日本** 同样含义的日语文本常被切分成比英语更多的令牌，但差距取决于模型的分词器。做预算前，请用各模型（包括Qwen3等本地模型）统计自己的日语样本。', '**中国** 《数据安全法》及相关规定可能限制业务数据出境，使用境外云API前请咨询法律顾问。使用Qwen3（阿里巴巴）等进行本地推理，数据留在自己的服务器上。' ] }, promptquorumHelps: { title: 'PromptQuorum如何帮助您管理令牌成本', content: [ '**PromptQuorum使用两个LLM：后端LLM和前端LLM（回答提示问题的您选择的模型）。** 后端LLM优化您的提示并在多个前端模型中运行Quorum共识分析。与单模型聊天界面不同，PromptQuorum使令牌使用可见且可操作。', '**后端LLM令牌始终可见。** 前端令牌可见性取决于您如何访问模型：', '- **公共界面**（Copilot、公共Claude网络聊天）：前端令牌不可见——仅显示后端令牌。', '- **本地模型**（LM Studio、Ollama）：前端令牌可见——在您的硬件上运行，PromptQuorum直接看到令牌使用情况。', '- **API**（OpenAI、Anthropic）：这取决于。使用直接API集成，前端令牌可见。通过第三方端点或公共界面，前端令牌不可见。', '**让模型匹配任务：** 供应商产品线中较小的模型，其每令牌标价明显低于旗舰模型（请参阅各供应商公布的价格表）。对于简单的提取和分类任务，它们往往足够用，但结果因任务而异，因此切换前请用您自己的提示样本在两个模型上各运行一遍。' ] }, recipes: { title: '令牌成本配方——常见场景', content: '使用这些模板作为特定工作流成本优化的起点。', items: [ '**"快速查找/是否任务"：** 使用GPT-6 Luna或Gemini 3.5 Flash-Lite。最小系统提示（≤50令牌）。没有对话历史。将输出限制为1-2句。每个任务的总成本：~$0.00005-0.0005。', '**“长时间研究任务（5–10轮）”：** 使用Claude Opus 5.5，每5轮用摘要替换历史。示例：在Opus 5.5上20,000输入和4,000输出令牌约$0.16。', '**"自动化管道/批处理"：** 使用GPT-6 Luna进行过滤或分类（便宜20倍）。仅为边界情况的最终合成升级到GPT-6.2 Sol。批处理类似的提示以在API支持的地方重新使用上下文缓存。', '**"隐私敏感工作流"：** 路由到本地运行的Ollama或LM Studio。管理上下文窗口：8GB VRAM为4k-8k令牌，16GB为16k-32k。零API成本。接受稍低的质量，换取数据保留在自己的硬件上。', '**“跨模型比较输出”：** 将同一提示发给GPT-6.2 Sol、Claude Opus 5.5和GPT-6 Luna，比较质量和费用，选择达标且最便宜的模型。每个模型500输入、500输出令牌时，总费用低于$0.02。' ] }, mistakes: { title: '导致令牌账单飙升的常见错误', content: '避免这些令牌浪费模式。', items: [ '**每次调用都发送完整对话历史：** 如果对话在10轮后为5000个令牌，您在第11轮再次为5000个令牌付费，尽管只有200个令牌是新的。解决方案：每5轮汇总或使用提示缓存（如果API支持）。', '**为简单任务使用高功能模型：** 不要为"从这封电子邮件中提取日期"使用GPT-6.2 Sol。使用GPT-6 Luna。仅此任务的成本差异：20倍。', '**不限制输出长度：** 一个模糊的"告诉我X"提示可能返回500个令牌，而"汇总为50个单词"返回60个令牌。您为冗长的响应多支付8倍。', '**每次调用都重复长系统提示：** 如果您的系统提示是500个令牌，您进行100次API调用，如果您不重新使用或缓存它，那就是50000个浪费的令牌。使用系统提示模板或请求级缓存。', '**忽略图片令牌：** 在Claude上，一张1,000×1,000像素的图片约1,300令牌，大图可达约4,800。上传前请缩小图片或裁剪到相关区域。', '**按原价测试大量变体：** 测试20个变体约花费单次调用的20倍。先用小样本测试；结果不急时使用批处理API（OpenAI和Anthropic为半价）。', '**对话中途切换模型：** 每次API调用都会重发历史，新模型无法使用旧模型的提示缓存，因此切换后的首次调用按未缓存价格计费。' ] }, faq: { title: '常见问题', faqs: [ { q: 'AI中的令牌是什么？', a: '令牌是AI模型处理的最小文本单位，大约3-4个字符或3/4个英文单词。"ChatGPT"计为2个令牌。您需要为每个输入令牌和每个输出令牌付费，输出令牌通常比输入令牌贵5-8倍。' }, { q: 'GPT-6.2 Sol每个令牌多少钱？', a: 'GPT-6.2 Sol（Sol档位）每百万输入令牌收费$2.00，每百万输出令牌收费$10.00。GPT-6 Luna每百万输入令牌收费$0.10，每百万输出令牌收费$0.50——对于不需要完整GPT-6.2 Sol性能的任务便宜约20倍。' }, { q: '速率限制是如何运作的？', a: '速率限制规定每分钟请求数（RPM）和每分钟令牌数（TPM），因服务商、模型和层级而异。示例：OpenAI列出Build层GPT Sol模型为5,000 RPM、1,000,000 TPM；Anthropic列出Start层Claude Opus 5.5为4,000 RPM、2,000,000输入TPM。请错开请求、把不急的任务放进批处理，或升级层级。' }, { q: '典型文章或报告需要多少令牌？', a: '一篇1,000词的英文文章约1,300令牌。Anthropic文档显示PDF每页1,500–3,000令牌，因此10页PDF可达15,000–30,000令牌。一张1,000×1,000像素的图片在Claude上约1,300令牌。其他服务商的计数方式不同。' }, { q: '为什么即使使用短提示我的API账单也比预期高？', a: '三个常见原因：（1）您在每次调用时发送完整对话历史——5轮后汇总。（2）您的系统提示很长——修剪到要点。（3）您为简单任务使用高功能模型——切换到GPT-6 Luna或Haiku进行分类或简短问答。' }, { q: '更长的系统提示总是意味着更好的输出吗？', a: '不，制作精良的100令牌系统提示通常会超越一个啰嗦的500令牌提示。质量胜于数量。特异性胜过啰嗦。' }, { q: '什么时候应该使用本地LLM而不是云API？', a: '在以下情况下使用本地LLM：大批量自动化（每天1000+次调用）、要求个人数据不得离开基础设施的GDPR敏感数据、或质量"足够好"的成本关键型流程。在以下情况下使用云API：延迟敏感的应用程序、复杂推理任务、或API成本可忽略的一次性分析。' }, { q: '如何降低我的AI API令牌成本？', a: '七种策略：精简系统提示、限制输出长度、每5轮汇总对话历史、简单任务使用更便宜的模型、避免发送完整对话历史、上传前缩小图像、批量处理测试调用而非手动运行。' }, { q: '典型的AI提示使用多少令牌？', a: '没有固定数字。按英文经验值，简短问题不到30令牌，一段约100，带示例的提示几百。系统提示、对话历史和附件另计，可能达到数千。API响应会给出准确数量。' }, { q: '提示有3000个令牌意味着什么？', a: '3,000令牌大约相当于2,250个英文单词，四到五页。在提示中通常意味着很长的系统提示、对话历史或附件文档。' }, { q: '不同模型的每个AI提示成本是多少？', a: '每次提示的成本取决于提示长度和输出。每百万令牌的标价（输入／输出）：GPT-6 Luna $0.10／$0.50；Claude Haiku 5.5 $0.10起／$0.50起；Gemini 3.5 Flash-Lite $0.30／$2.50；GPT-6.2 Sol $2.00／$10.00；Claude Opus 5.5 $4.00／$20.00。' }, { q: 'AI提示令牌是如何计算的？', a: '令牌是通过将文本分解为3-4个字符的单位（约3/4个英文单词）来计算的。系统提示、对话历史、图像、附加文件和输出均计入其中。大多数API提供商在响应中显示确切的令牌数。较短的提示和受限的输出可减少令牌使用量。' }, { q: '1000字的提示是多少令牌？', a: '1,000词的提示在英语中约1,300令牌，其他语言往往更多。确切数量取决于用词和模型的分词器。' }, { q: '令牌限制是基于单个提示还是整个对话？', a: '令牌限制适用于整个对话历史，包括所有系统提示、之前的消息、检索到的文档和当前提示。速率限制（每分钟令牌数）会在该时间段内的所有API调用中累积，而不仅仅是一个提示。' }, { q: '100万个令牌可以获得多少次提示？', a: '使用100万个令牌：如果每个提示平均150-500个令牌，则可获得2000-6667次提示。GPT-6 Luna提示（约300个令牌）=约3333次提示。GPT-6.2 Sol提示（约500个令牌）=约2000次提示。实际数量取决于提示大小和输出长度。' }, { q: '提示优化能否显著降低API成本？', a: '有，前提是该提示被频繁复用。把500令牌精简到300，在GPT-6.2 Sol上每次节省$0.0004，每天1,000次调用时每年节省$146。限制输出长度和选对模型影响更大：GPT-6 Luna的令牌单价是GPT-6.2 Sol的二十分之一。' }, { 'q': '一个AI令牌多少钱？', 'a': 'API按每百万令牌计费。输入价格为每百万$2.00（GPT-6.2 Sol）时，1,000令牌花费$0.002；$0.10（GPT-6 Luna）时为$0.0001。输出令牌更贵。' }, { 'q': '提示越长，令牌越多、费用越高吗？', 'a': '是的。输入按令牌计费，长一倍的提示每次调用的输入费用约翻倍。措辞也有影响：废话和重复的上下文会增加令牌。由于输出单价更高，回复长度往往影响更大。' }, { 'q': '每分钟6,000令牌的限制是什么意思？', 'a': '您的账户在该模型上每分钟约可处理6,000令牌。两个3,000令牌的请求就会用完，之后的调用会报错（HTTP 429），直到容量恢复。请缩短提示、设置合理的最大输出长度并错开请求。' }, { 'q': '不同模型的令牌计数方式不同吗？', 'a': '不同。每个模型系列都有自己的分词器。Anthropic表示，Claude 4.7及之后的模型对同一文本产生的令牌比早期Claude多约30%。应比较完成一项任务的费用，而不只是单价。' }, { 'q': '哪个AI模型的令牌单价最低？', 'a': '在上表的模型中，GPT-6 Luna和Claude Haiku 5.5（提示不超过100,000令牌）目录价最低：每百万令牌输入$0.10、输出$0.50。本地模型不按令牌收费，但需要硬件和电力。PromptQuorum未测试哪个模型完成您的任务用令牌最少。' }, { 'q': '每次请求的令牌成本无法预测时，AI产品该如何定价？', 'a': '按令牌计费与API成本最贴近。按请求或按结果计费对客户更简单，但波动由您承担。请测量真实请求的用量，按较高百分位而非平均值定价，限制输出长度并设置用量上限。令牌成本没有标准加价率。' }, { 'q': 'ChatGPT的令牌上限是多少？', 'a': 'OpenAI的[价格页面](https://chatgpt.com/pricing)按套餐列出上下文窗口：Instant模型Free为27K、Go和Plus为54K、Pro为128K；推理模型Go和Plus为256K、Pro为400K令牌。其中一部分预留给系统指令。API中GPT-6.2 Sol的上下文窗口为1,050,000令牌。' } ] }, relatedReading: { title: '相关阅读', items: [ '[大型语言模型实际如何工作](/zh/prompt-engineering/how-llms-actually-work) — 决定这些成本的令牌化、上下文窗口与推理参数', '[系统提示词 vs 用户提示词](/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 系统提示词长度如何直接影响每次API调用的令牌成本', '[上下文窗口解释](/zh/prompt-engineering/context-windows-explained-why-ai-forgets) — 信息在中间被忽略的问题，以及上下文窗口大小如何影响成本与质量', '[如何安装Ollama](/zh/local-llms/how-to-install-ollama) — 为高频或隐私敏感的工作流搭建零令牌成本的本地推理', '[LLM量化详解](/zh/local-llms/llm-quantization-explained) — 可替代云API成本的本地模型的内存需求', '[2026年最佳本地大语言模型](/zh/local-llms/best-local-llms-2026) — 按任务类型看哪些本地模型可以替代云API' ] }, sources: { title: '来源和进一步阅读', items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)'] } } as any },
  ko: {
      freshness_tier: 'monthly',
      theme: 'Fundamentals', 
      designSkin: 'hub',
      heroImage: '/images/tokens-costs-limits-overview-hero-ko.webp',
      title: '토큰, 비용 및 제한: 2026년 AI 프롬프팅의 경제학',
      intro: '모든 AI API 호출은 토큰 단위로 측정되고 청구됩니다. 토큰은 모델이 처리할 수 있는 내용과 지불해야 하는 비용을 모두 결정하는 기본 단위입니다. 토큰을 이해하는 것은 효율적이고 비용 효과적인 프롬프팅의 기초입니다.',
      publishDate: '2026-03-22',
      dateModified: '2026-12-13',
      seoTitle: 'AI 프롬프팅 비용 및 토큰 제한 설명 2026',
      metaDescription: '모든 프롬프트는 토큰을 사용합니다. AI 비용과 제한을 제어하는 단위를 이해하십시오. GPT-6/Claude/Gemini의 토큰 계산, 가격 책정, 그리고 로컬 LLM 옵션을 알아보십시오.',
      readTime: '13분 읽기',
      toc: [
        { label: '토큰이란 무엇인가?',              anchor: '토큰이란-무엇인가' },
        { label: '토큰 계산 방식',                   anchor: '토큰-계산-방식' },
        { label: '클라우드 제공업체별 가격 비교',     anchor: '클라우드-제공업체별-가격-비교' },
        { label: '요청 속도 제한',                   anchor: '요청-속도-제한' },
        { label: '프롬프트 설계로 비용 제어하기',     anchor: '프롬프트-설계로-비용-제어하기' },
        { label: '적합한 모델 선택하기',              anchor: '적합한-모델-선택하기' },
        { label: '로컬 LLM — 무비용 옵션',           anchor: '로컬-llm-무비용-옵션' },
        { label: '지역별 맥락',                      anchor: '지역별-맥락' },
        { label: '토큰 비용 레시피',                 anchor: '토큰-비용-레시피' },
        { label: '흔한 실수들',                      anchor: '흔한-실수들' },
        { label: '관련 읽을거리',                    anchor: '관련-읽을거리' },
        { label: 'FAQ',                             anchor: 'faq' },
      ],
      educationalLevel: 'Beginner',
      primaryTerm: 'LLM 토큰',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: '토큰, 비용 및 제한: 2026년 AI 프롬프팅의 경제학',
        description: '토큰이 AI 비용과 제한을 어떻게 결정하는지 알아보십시오. GPT-6, Claude, Gemini 및 로컬 모델의 가격 모델, 요청 속도 제한, 지출 최적화 전략을 이해하십시오.',
        datePublished: '2026-03-22',
        dateModified: '2026-12-13',
        proficiencyLevel: 'Intermediate',
        url: 'https://www.promptquorum.com/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        image: buildOgImageObject(OG_SLUG, 'ko'),
        keywords: ['토큰', 'API 비용', '요청 속도 제한', '프롬프트 엔지니어링', 'GPT-6', 'Claude', 'Gemini', '비용 최적화', '로컬 LLM'],
        author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
        publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com', logo: { '@type': 'ImageObject', url: 'https://www.promptquorum.com/logo.svg' } },
        mentions: [
          { '@type': 'Thing', name: 'OpenAI GPT-6.2 Sol' },
          { '@type': 'Thing', name: 'Anthropic Claude Opus 5.5' },
          { '@type': 'Thing', name: 'Google Gemini 4 Carbon' },
          { '@type': 'Thing', name: 'Google Gemini 3.5 Flash-Lite' },
          { '@type': 'Thing', name: 'PromptQuorum' },
          { '@type': 'Thing', name: 'Ollama' },
          { '@type': 'Thing', name: 'LM Studio' },
        ],
        about: [
          { '@type': 'Thing', name: 'AI 토큰 가격 책정' },
          { '@type': 'Thing', name: 'LLM API 비용' },
          { '@type': 'Thing', name: '토큰 계산' },
          { '@type': 'Thing', name: '요청 속도 제한' },
          { '@type': 'Thing', name: 'AI 비용 최적화' },
        ],
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] },
      },
      supplementalSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'AI 모델 가격 비교 2026',
        'description': '주요 AI 모델의 입력 및 출력 토큰 비용 (2026-12-13 기준 정가)',
        'numberOfItems': 7,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'OpenAI GPT-6.2 Sol', 'description': '입력: $2.00/100만 토큰. 출력: $10.00/100만 토큰.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Anthropic Claude Opus 5.5', 'description': '입력: $4.00/100만 토큰. 출력: $20.00/100만 토큰.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Google Gemini 4 Carbon', 'description': 'Input: $4.00/1M tokens. Output: $20.00/1M tokens.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'OpenAI GPT-6 Luna', 'description': '입력: $0.10/100만 토큰. 출력: $0.50/100만 토큰. GPT-6.2 Sol보다 20배 저렴.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'Anthropic Claude Haiku 5.5', 'description': '입력: $0.10부터/100만 토큰. 출력: $0.50부터/100만 토큰.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'Google Gemini 3.8 Flash', 'description': '입력: $0.75/100만 토큰. 출력: $3.75/100만 토큰.' },
          { '@type': 'ListItem', 'position': 7, 'name': 'Google Gemini 3.5 Flash-Lite', 'description': '입력: $0.30/100만 토큰. 출력: $2.50/100만 토큰.' }
        ]
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '작업 유형별 AI 모델 선택 — 비용 최적화 가이드',
        description: '출력 품질을 희생하지 않으면서 API 비용을 최소화하기 위해 각 작업 유형에 사용할 AI 모델 (2026년 기준).',
        url: 'https://www.promptquorum.com/prompt-engineering/tokens-costs-limits-economics-of-ai-prompting',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: '간단한 분류 또는 예/아니오 작업',
            description: 'GPT-6 Luna 또는 Gemini 3.5 Flash-Lite를 사용하십시오. 토큰 단가가 GPT-6.2 Sol보다 4~20배 저렴합니다. Claude Haiku 5.5는 20배 저렴합니다. 정확도는 직접 만든 예시로 확인하십시오.',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '짧은 사실 기반 질의응답',
            description: 'GPT-6 Luna 또는 Claude Haiku 5.5를 사용하십시오. 프론티어 모델보다 5~20배 저렴합니다. 조회 작업, 단일 답변 질문, 개체 추출에 적합합니다.',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: '복잡한 분석 또는 코드 생성',
            description: 'GPT-6.2 Sol 또는 Claude Opus 5.5을 사용하십시오. 다단계 추론, 디버깅, 기술적 종합에는 프론티어 수준의 성능이 필요합니다.',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: '장문 창의적 글쓰기',
            description: 'Claude Opus 5.5 또는 GPT-6.2 Sol를 사용하십시오. 두 모델 모두 긴 출력에서 일관된 서사 품질과 문체를 유지하는 데 탁월합니다.',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: '대용량 비공개 또는 자동화 워크플로',
            description: 'Ollama 또는 LM Studio를 통한 로컬 모델을 사용하십시오. 토큰당 API 비용이 없습니다. VRAM 투자가 필요하며 "충분한" 품질이 허용되는 작업에 적합합니다.',
          },
        ],
      },
      gammaEmbedUrl: '/presentations/tokens-costs-limits-economics-of-ai-prompting-static.html',
      gammaDescription: '아래 슬라이드 덱은 토큰 가격 책정, 요청 속도 제한, 모델 선택, 비용 절감 전략을 다룹니다. AI 토큰 경제학 참조 카드로 PDF를 다운로드하십시오.',
      leadAnswerBlock: '토큰은 AI 모델이 처리하는 가장 작은 텍스트 단위로, 영어에서 약 3~4자 또는 단어의 ¾에 해당합니다. 입력 토큰과 출력 토큰 모두 청구되며, 출력 토큰은 일반적으로 5~8배 더 비쌉니다. 작업에 맞는 모델을 선택하면 비용을 10~50배 절감할 수 있습니다.',
      sections: {
        definition: {
          title: '토큰이란 무엇인가?',
          snippets: [
            { type: 'in-one-sentence', text: '토큰은 모델이 처리하는 가장 작은 텍스트 단위로, 대략 3~4개 문자, 영어 단어 기준으로는 약 4분의 3에 해당하며, 입력 토큰과 출력 토큰 모두에 대해 요금이 부과됩니다.' },
            { type: 'in-plain-terms', text: '모델은 단어가 아니라 조각을 읽습니다. "ChatGPT"는 하나가 아니라 두 개의 토큰입니다. 같은 문장이 영어보다 독일어나 일본어에서 더 비싼 이유이자, 장황한 프롬프트가 모델이 답하기도 전에 실제 비용을 발생시키는 이유입니다.' },
          ],
          content: [
            '**토큰은 AI 모델이 처리하는 가장 작은 텍스트 단위로, 약 3~4자 또는 영어 단어의 ¾에 해당합니다.** 영어 텍스트에서 "ChatGPT"는 2개의 토큰으로 계산되며, "Hello, how are you?"는 약 5~6개의 토큰입니다. 다른 언어는 같은 내용에 더 많은 토큰이 필요한 경우가 많고, 모델마다 토큰을 나누는 방식도 다릅니다. 프롬프트(입력)의 모든 토큰과 모델이 출력하는 모든 토큰에 대해 요금이 청구됩니다. 토큰을 이해하는 것은 [프롬프트 엔지니어링이란 무엇인가](/ko/prompt-engineering/what-is-prompt-engineering)의 기초입니다. 이는 신뢰할 수 있는 출력을 얻기 위해 입력을 구조화하는 실践입니다.',
            '모델은 단어나 문자로 "생각"하지 않습니다. 내부적으로 텍스트를 토큰 ID로 변환하고 수치적으로 처리합니다. 이것이 토큰화가 중요한 이유입니다. 문자 하나를 변경하면 토큰 경계가 바뀔 수 있고, 불필요한 단어가 많은 잘못 구성된 프롬프트는 출력 품질을 개선하지 않으면서 수백 개의 토큰을 낭비할 수 있습니다.',
            '한 문장으로 요약하면: 토큰은 AI 모델이 처리하는 가장 작은 텍스트 단위로, 약 3~4자 또는 영어 단어의 ¾에 해당하며, 입력되는 모든 토큰과 출력되는 모든 토큰에 대해 요금이 청구됩니다.'
          ]
        },
        tldr: {
          title: '핵심 요약',
          isTldr: true,
          items: [
            '토큰은 AI 비용과 처리의 단위입니다. 영어에서 약 3~4자 = 1토큰이며, 다른 언어는 더 많은 토큰이 필요합니다.',
            '입력 토큰과 출력 토큰에 대해 별도로 요금이 청구됩니다. 출력 토큰은 일반적으로 5~8배 더 비쌉니다. 긴 상세 출력에서 비용이 급등합니다.',
            '토큰 계산에는 시스템 프롬프트, 전체 대화 기록, 첨부 파일, 이미지가 포함됩니다. 최신 메시지만이 아닙니다.',
            '요청 속도 제한(분당 요청 수, 분당 토큰 수)은 남용을 방지하고 공정한 리소스 할당을 보장하기 위해 존재합니다. 무료 티어는 엄격한 제한이 있고 유료 티어는 훨씬 높습니다.',
            '작업에 적합한 모델을 사용하면 비용이 10~50배 절감됩니다. GPT-6 Luna 또는 Claude Haiku 5.5는 GPT-6.2 Sol나 Claude Opus 5.5이 필요하지 않은 작업을 처리할 수 있습니다.',
            'Ollama 또는 LM Studio를 통한 로컬 LLM은 토큰당 API 비용이 없지만 VRAM 투자가 필요하며 프론티어 모델보다 성능이 낮습니다.'
          ]
        },
        tokenCounting: {
          title: '토큰 계산 방식',
          content: '**API 호출의 모든 요소 — 시스템 프롬프트, 대화 기록, 새 메시지, 파일, 모델의 출력 — 은 할당량에서 토큰을 소비합니다.** 작은 메시지로 시작한 대화가 5번의 주고받기 후에 갑자기 비용이 높아지는 이유가 여기에 있습니다. 축적된 모든 것에 대해 비용을 지불합니다. [시스템 프롬프트와 사용자 프롬프트](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)의 차이를 이해하는 것이 중요합니다. 두 가지 모두 매 호출마다 청구되기 때문입니다.',
          items: [
            '**시스템 프롬프트:** 메시지당 한 번 계산됩니다. 200단어 시스템 프롬프트 = 모든 API 호출마다 약 250토큰.',
            '**전체 대화 기록:** 명시적으로 요약하거나 제거하지 않는 한 모든 요청에 포함됩니다. 턴당 500토큰인 10턴 대화 = 11번째 턴에 5,000토큰이 다시 계산됩니다.',
            '**입력 메시지:** 그대로 계산됩니다.',
            '**첨부 파일 및 이미지:** 비용은 크기에 따라 다릅니다. Anthropic 문서에 따르면 1,000×1,000 px 이미지는 약 1,300토큰(최신 모델의 큰 이미지는 최대 약 4,800), PDF는 보통 페이지당 1,500~3,000토큰입니다.',
            '**모델 출력:** 생성된 응답은 출력 토큰 요금으로 전부 계산됩니다 (일반적으로 입력 요금의 5~8배).',
            '**실제 예시:** 3턴 리서치 대화: 시스템 프롬프트 (300토큰) + 사용자 Q1 (150토큰) + 모델 A1 (200토큰) + 사용자 Q2 (200토큰) + 모델 A2 (300토큰) + 사용자 Q3 (100토큰) = **지금까지 1,250토큰**. Q3을 전송할 때 전체 기록(1,250토큰)에 A3의 출력 비용을 더해서 지불합니다. "짧은" 후속 질문 하나가 전체 이전 대화만큼의 비용이 들 수 있습니다.'
          ]
        },
        pricing: {
          title: '클라우드 제공업체별 가격 비교',
          content: [
            '가격은 모델 성능에 따라 크게 다릅니다. 아래 수치는 모두 2026년 12월 13일 기준 공개 정가(미국 달러)입니다. 이 목록에서 출력 토큰은 입력 토큰보다 5~8배 비싸며, 비용은 여기에서 가장 빠르게 쌓입니다. 가장 큰 비용 절감 수단은 모델 선택입니다. [GPT-6, Claude, Gemini 중에서 고르는 방법](/ko/prompt-engineering/gpt-claude-or-gemini-how-to-pick-the-right-model)을 참고하십시오.',
            'Gemini 3.8 Flash는 2026년 12월 31일까지 $0.75 / $3.75, 2027년 1월 1일부터 $1.50 / $7.50입니다. Claude Haiku 5.5는 10만 토큰 이하 프롬프트에서 $0.10 / $0.50, 초과 시 $0.50 / $2.50입니다. GPT 요금은 입력 27만 2,000토큰 이하 요청에 적용됩니다. Gemini 4 Argon은 지원이 중단되며, 2026년 12월 15일부터 해당 요청은 Gemini 4 Carbon으로 전달됩니다.', '최신 요금 확인: [OpenAI 요금](https://developers.openai.com/api/docs/pricing) · [Anthropic 요금](https://platform.claude.com/docs/en/about-claude/pricing) · [Google 요금](https://aistudio.google.com/docs/pricing)', '**정가 외에 청구액을 바꾸는 요소가 세 가지 있습니다.** 프롬프트 캐싱: 캐시에서 읽는 반복 입력은 훨씬 저렴합니다(100만 토큰당 GPT-6.2 Sol $0.10, Claude Opus 5.5 $0.20). 다만 캐시에 쓰는 비용이 추가될 수 있습니다. 배치 처리: OpenAI와 Anthropic은 이 모델들의 배치 요금을 절반으로 책정합니다. 추론: 사고 토큰은 출력으로 청구됩니다. 모든 API 응답에는 사용한 토큰 수가 표시됩니다.'
          ],
          columns: ['모델', '입력 (100만 토큰당)', '출력 (100만 토큰당)'],
          rows: [
            { '모델': 'OpenAI [GPT-6.2 Sol](https://openai.com/chatgpt)', '입력 (100만 토큰당)': '$2.00', '출력 (100만 토큰당)': '$10.00' },
            { '모델': 'Anthropic [Claude Opus 5.5](https://www.anthropic.com/claude)', '입력 (100만 토큰당)': '$4.00', '출력 (100만 토큰당)': '$20.00' },
            { '모델': 'Google [Gemini 4 Carbon](https://gemini.google.com)', '입력 (100만 토큰당)': '$4.00', '출력 (100만 토큰당)': '$20.00' },
            { '모델': 'OpenAI [GPT-6 Luna](https://openai.com/chatgpt)', '입력 (100만 토큰당)': '$0.10', '출력 (100만 토큰당)': '$0.50' },
            { '모델': 'Anthropic [Claude Haiku 5.5](https://www.anthropic.com/claude)', '입력 (100만 토큰당)': '$0.10부터', '출력 (100만 토큰당)': '$0.50부터' },
            { '모델': 'Google [Gemini 3.8 Flash](https://gemini.google.com)', '입력 (100만 토큰당)': '$0.75', '출력 (100만 토큰당)': '$3.75' },
            { '모델': 'Google [Gemini 3.5 Flash-Lite](https://gemini.google.com)', '입력 (100만 토큰당)': '$0.30', '출력 (100만 토큰당)': '$2.50' }, { '모델': 'Anthropic [Claude Sonnet 5.5](https://www.anthropic.com/claude)', '입력 (100만 토큰당)': '$2.00', '출력 (100만 토큰당)': '$10.00' }, { '모델': 'OpenAI [GPT-6.3 Astra](https://developers.openai.com/api/docs/pricing)', '입력 (100만 토큰당)': '$8.00', '출력 (100만 토큰당)': '$40.00' },
          ],
          tableFormat: true
        },
        rateLimits: {
          title: '요청 속도 제한',
          content: '**요청 속도 제한은 분당 요청 수(RPM), 분당 처리 토큰 수(TPM), 또는 일일 토큰 수(TPD)에 대한 상한선입니다.** 제공업체들은 남용을 방지하고, 사용자 간 공정한 리소스 할당을 보장하며, 가격 티어를 만들기 위해 제한을 부과합니다. 무료 티어 사용자는 가장 엄격한 제한을 받으며, 유료 티어는 훨씬 높은 처리량을 허용합니다.',
          items: [
            '**분당 요청 수(RPM):** 60초 내에 수행할 수 있는 API 호출 수. 이를 초과하면 요청이 대기열에 들어가거나 거부됩니다.',
            '**분당 토큰 수(TPM):** 총 토큰 처리량. 큰 프롬프트 하나가 몇 초 만에 전체 TPM 할당량을 소비할 수 있습니다.',
            '**제한에 도달하는 일반적인 시나리오:** 빠른 순차 호출(초당 50회 이상)을 수행하는 자동화 파이프라인, 대용량 배치 처리 작업, 또는 급격히 사용량이 증가하는 상황의 무료 티어 사용자.',
            '**공개된 예시:** OpenAI는 Build 등급의 GPT Sol 모델에 분당 요청 5,000건, 100만 토큰을 안내합니다. Anthropic은 Start 등급의 Claude Opus 5.5에 분당 요청 4,000건, 입력 200만 토큰, 출력 40만 토큰을 안내합니다. Google은 AI Studio에서 Gemini 한도를 보여 줍니다. 한도는 모델과 등급에 따라 다르므로 계정 페이지를 확인하십시오.',
            '**해결 전략:** 작은 작업을 더 큰 요청으로 묶기(API 호출 횟수 감소), 요청 사이에 지연 추가, 또는 더 높은 티어 계정으로 업그레이드.'
          ]
        },
        promptDesign: {
          title: '프롬프트 설계로 비용 제어하기',
          content: [
            '**시스템 프롬프트를 줄이면 비용이 낮아지는 이유:** 입력 토큰은 호출마다 과금되므로, 모델과 관계없이 500토큰 시스템 프롬프트는 200토큰 프롬프트보다 요청마다 비용이 더 듭니다. 출력을 바꾸지 않는 지시문을 제거하고, 줄인 뒤에는 직접 작성한 프롬프트로 품질을 다시 확인하십시오. 이는 [속도를 위한 프롬프팅 방법](/ko/prompt-engineering/faster-ai-answers-how-to-prompt-for-speed)와 일치합니다. 효율성은 지연 시간과 비용 모두를 줄입니다.',
            '**프롬프트의 불필요한 모든 토큰은 비용을 낭비합니다. 대화에서 모든 API 호출에 전체 프롬프트가 다시 포함되기 때문에 비용이 더 빠르게 축적됩니다.** 500토큰 시스템 프롬프트를 300토큰으로 줄이면 호출당 $0.0004를 절약합니다. 하루 1,000번 호출 시, 하루에 $0.40, 연간 $146가 절약됩니다.'
          ],
          items: [
            '**컨텍스트를 적극적으로 줄이십시오:** 모델이 이미 알고 있는 내용을 반복하지 마십시오. "사용자가 X를 물었습니다. 저는 Y라고 말했습니다. 이제 Z를 묻습니다" 대신 Z만 포함하십시오.',
            '**명시적인 길이 제한을 사용하십시오:** "3개의 글머리로 답하십시오." 또는 "최대 100단어." 이는 간결함을 강제하고 장황한 출력(더 많은 비용 발생)을 방지합니다.',
            '**시스템 프롬프트의 불필요한 내용을 피하십시오:** 모든 불필요한 단어는 비용이 듭니다. "You are an expert assistant who helps users"는 10토큰입니다. "You are an expert assistant"는 6토큰입니다. 두 표현은 동일한 의미를 전달합니다.',
            '**예시: 과도한 프롬프트 vs 간결한 프롬프트:**',
            '[나쁜 프롬프트] "You are a helpful AI assistant with extensive knowledge across many domains. You help users by providing detailed, comprehensive answers to their questions. Always be thorough and explain your reasoning step by step. Avoid being concise — users appreciate thorough explanations."',
            '[좋은 프롬프트] "You are an expert assistant. Provide accurate, detailed answers. Explain your reasoning."',
            '토큰 차이: 나쁜 프롬프트 = 55토큰, 좋은 프롬프트 = 13토큰. 하루 100번 호출 시: 42 × 100 × 30일 × ($2.00 / 100만 입력 토큰) ≈ 단 하나의 간결한 프롬프트로 월 $0.25 절약.'
          ]
        },
        howToStart: {
          title: 'LLM API 비용 5단계 절감법',
          numberedItems: [
            '모델을 작업 복잡도에 맞추십시오: 간단한 분류 및 질의응답에는 GPT-6 Luna(GPT-6.2 Sol보다 20배 저렴) 또는 Claude Haiku 5.5(5~6배 저렴)를 사용하십시오.',
            '5턴마다 대화 기록을 요약하십시오: 모든 호출에 전체 기록이 다시 청구되는 것을 방지합니다 ([생각의 사슬 프롬프팅](/ko/prompt-engineering/chain-of-thought-prompting)과 일치하는 기법입니다. 추론을 미리 구조화하십시오).',
            '출력 길이를 명시적으로 제한하십시오: "3개의 글머리로 답하십시오" 또는 "최대 100단어"는 장황한 토큰 집약적 응답을 방지합니다.',
            '시스템 프롬프트를 필수 내용으로만 줄이십시오: 불필요한 문구를 제거하십시오. 모든 불필요한 단어는 모든 API 호출에 다시 청구됩니다.',
            '대용량 비공개 워크플로에는 Ollama를 통한 로컬 LLM을 테스트하십시오: 프론티어 모델 성능을 포기하는 대신 토큰당 비용이 없습니다.',
          ],
        },
        modelSelection: {
          title: '적합한 모델 선택하기',
          content: '**모든 작업에 OpenAI GPT-6.2 Sol나 Anthropic Claude Opus가 필요하지는 않습니다.** 간단한 분류, 사실 기반 질의응답, 많은 자동화 작업은 더 저렴한 모델에서도 잘 실행되는 경우가 많습니다. 비용 차이는 큽니다.',
          columns: ['작업 유형', '권장 모델', 'GPT-6.2 Sol 대비 비용'],
          rows: [
            { '작업 유형': '간단한 분류 / 예-아니오', '권장 모델': '[GPT-6 Luna](https://openai.com/chatgpt), 또는 [Gemini 3.5 Flash-Lite](https://gemini.google.com)', 'GPT-6.2 Sol 대비 비용': '12~20배 저렴' },
            { '작업 유형': '짧은 사실 기반 질의응답', '권장 모델': 'GPT-6 Luna 또는 Claude Haiku 5.5', 'GPT-6.2 Sol 대비 비용': '5~20배 저렴' },
            { '작업 유형': '복잡한 분석 또는 코드', '권장 모델': '[GPT-6.2 Sol](https://openai.com/chatgpt) 또는 [Claude Opus 5.5](https://www.anthropic.com/claude)', 'GPT-6.2 Sol 대비 비용': '기준' },
            { '작업 유형': '장문 창의적 글쓰기', '권장 모델': 'Claude Opus 5.5 또는 GPT-6.2 Sol', 'GPT-6.2 Sol 대비 비용': '기준' },
            { '작업 유형': '대용량 비공개 워크플로', '권장 모델': '[Ollama](https://ollama.com/library/llama3.1)를 통한 로컬 모델', 'GPT-6.2 Sol 대비 비용': 'API 비용 없음' },
          ],
          tableFormat: true
        },
        localLLMs: {
          title: '로컬 LLM — 무비용 옵션',
          content: '**Ollama 또는 LM Studio를 통한 로컬 모델은 토큰당 API 비용이 없습니다. 하드웨어(VRAM 및 전기) 비용만 지불합니다.** 따라서 대용량 워크플로, 개인정보 보호가 중요한 애플리케이션, 비용이 중요한 파이프라인에 이상적입니다. 절충점은 성능(로컬 모델은 프론티어 모델에 뒤처짐)과 지연 시간(소비자용 VRAM에서 실행하면 더 느림)입니다. 로컬 배포를 계획할 때는 [컨텍스트 윈도우 이해](/ko/prompt-engineering/context-windows-explained-why-ai-forgets)가 필수입니다. VRAM이 지원할 수 있는 컨텍스트 윈도우 크기를 제한하기 때문입니다.',
          items: [
            '**하드웨어 비용:** Ollama의 Llama 3.1 8B 다운로드 크기는 4.9 GB이며 VRAM 약 8 GB GPU에 들어갑니다. 70B 버전은 43 GB입니다. GPU 메모리가 제약 요인입니다.',
            '**성능 절충점:** 로컬 모델은 분류, 요약, 반복 작업에 탁월합니다. GPT-6.2 Sol나 Claude Opus 5.5에 비해 다단계 추론, 코드 생성, 창의적 글쓰기에서 어려움을 겪습니다.',
            '**지연 시간:** 로컬 속도는 모델 크기와 하드웨어에, 클라우드 속도는 네트워크와 제공업체 부하에 좌우됩니다. 직접 만든 프롬프트로 둘 다 측정하십시오.',
            '**로컬 사용 시기:** 대용량 자동화(일 1,000회 이상 호출), GDPR 민감 데이터(외부 API 호출 없이 온디바이스 처리로 혜택받는 EU 사용자의 GDPR 개인 데이터 처리), 또는 품질이 "충분"한 비용 중요 워크플로.',
            '**클라우드 사용 시기:** 지연 시간에 민감한 애플리케이션, 추론이 필요한 작업, 또는 API 비용이 무시할 수 있는 일회성 분석.'
          ]
        },
        regionalContext: {
          title: '지역별 맥락',
          content: [
            '**EU / GDPR** 프롬프트에 개인 데이터가 포함되어 클라우드 AI API로 전송되면, 처리자에 관한 GDPR 규정(제28조, 데이터 처리 계약)과 EU 외 전송 시 국외 이전 규정이 적용될 수 있습니다. 이 작업도 API 호출 비용의 일부이지만 가격표에는 나타나지 않습니다. 이는 일반 정보이며 법률 자문이 아닙니다.',
            'Ollama로 로컬 모델을 사용하면 프롬프트가 자체 하드웨어에서 처리되어 AI 제공업체에 전달되지 않습니다. 그 밖의 GDPR 의무는 그대로 적용됩니다. 사용량이 많으면 하드웨어 비용을 감안해도 로컬 추론이 경제성을 가질 수 있습니다.',
            'BSI IT-Grundschutz를 적용하는 독일 조직은 데이터 흐름을 문서화할 때 API 토큰 로그를 활용할 수 있습니다. 충분한지는 자체 평가가 필요합니다.',
            '**일본** 일본어는 같은 뜻의 영어보다 더 많은 토큰으로 나뉘는 경우가 많지만, 차이는 모델의 토크나이저에 따라 다릅니다. 예산을 세우기 전에 Qwen3 같은 로컬 모델을 포함해 각 모델에서 일본어 샘플을 직접 세어 보십시오.',
            '**중국** 중국의 데이터 보안법(数据安全法)과 관련 규정은 업무 데이터의 국외 전송을 제한할 수 있으므로, 해외 클라우드 API를 쓰기 전에 법률 자문을 받으십시오. Qwen3(알리바바) 등을 이용한 로컬 추론은 데이터를 자체 서버에 둡니다.',
          ]
        },
        promptquorumHelps: {
          title: 'PromptQuorum이 토큰 비용 관리를 돕는 방법',
          content: [
            '**PromptQuorum은 백엔드 LLM과 프론트엔드 LLM(프롬프트 질문에 답하는 선택한 모델) 두 가지를 사용합니다.** 백엔드 LLM은 프롬프트를 최적화하고 여러 프론트엔드 모델에 대해 Quorum 합의 분석을 실행합니다. 단일 모델 채팅 인터페이스와 달리, PromptQuorum은 토큰 사용량을 가시적이고 실행 가능하게 만듭니다.',
            '**백엔드 LLM 토큰은 항상 표시됩니다.** 프론트엔드 토큰 가시성은 모델에 접근하는 방식에 따라 다릅니다:',
            '- **공개 인터페이스** (Copilot, 공개 Claude 웹 채팅): 프론트엔드 토큰 미표시 — 백엔드 토큰만 표시됩니다.',
            '- **로컬 모델** (LM Studio, Ollama): 프론트엔드 토큰 표시됨 — 하드웨어에서 실행되며 PromptQuorum이 토큰 사용량을 직접 확인합니다.',
            '- **API** (OpenAI, Anthropic): 경우에 따라 다릅니다. 직접 API 통합 시 프론트엔드 토큰이 표시됩니다. 제3자 엔드포인트나 공개 인터페이스를 통한 경우 프론트엔드 토큰이 표시되지 않습니다.',
            '**작업에 맞는 모델 선택:** 공급업체 라인업의 소형 모델은 플래그십 모델보다 토큰당 가격이 훨씬 낮게 책정되어 있습니다(각 공급업체가 공개한 가격표 참조). 단순한 추출과 분류 작업에는 대체로 충분하지만 결과는 작업에 따라 다르므로, 전환하기 전에 직접 작성한 프롬프트 샘플을 두 모델에 모두 실행해 보십시오.'
          ]
        },
        recipes: {
          title: '토큰 비용 레시피',
          content: '특정 워크플로의 비용 최적화를 위한 시작점으로 이 템플릿을 사용하십시오.',
          items: [
            '**"빠른 조회 / 예-아니오 작업":** GPT-6 Luna 또는 Gemini 3.5 Flash-Lite를 사용하십시오. 최소 시스템 프롬프트(50토큰 이하). 대화 기록 없음. 출력을 1~2문장으로 제한하십시오. 작업당 총 비용: 약 $0.00005~0.0005.',
            '**"긴 리서치 작업(5~10턴)":** Claude Opus 5.5를 사용하고 5턴마다 기록을 요약으로 바꾸십시오. 예: Opus 5.5에서 입력 2만, 출력 4,000토큰은 약 $0.16입니다.',
            '**"자동화 파이프라인 / 배치 처리":** 필터링 또는 분류에 GPT-6 Luna를 사용하십시오(20배 저렴). 경계선 사례의 최종 종합에만 GPT-6.2 Sol로 에스컬레이션하십시오. API가 지원하는 경우 컨텍스트 캐싱을 재사용하기 위해 유사한 프롬프트를 묶으십시오.',
            '**"개인정보 보호 민감 워크플로":** 로컬에서 실행되는 Ollama 또는 LM Studio로 라우팅하십시오. 컨텍스트 윈도우 관리: 8GB VRAM의 경우 4k~8k 토큰, 16GB의 경우 16k~32k. API 비용 없음. 데이터를 자체 하드웨어에 두는 대신 약간 낮은 품질을 허용하십시오.',
            '**"모델 간 출력 비교":** 같은 프롬프트를 GPT-6.2 Sol, Claude Opus 5.5, GPT-6 Luna에 보내 품질과 비용을 비교하고 기준을 충족하는 가장 저렴한 모델을 고르십시오. 모델당 입력 500, 출력 500토큰이면 $0.02 미만입니다.'
          ]
        },
        mistakes: {
          title: '흔한 실수들',
          content: '다음 토큰 낭비 패턴을 피하십시오.',
          items: [
            '**모든 호출에 전체 대화 기록 전송:** 10턴 후 대화가 5,000토큰인 경우, 새로운 내용이 200토큰에 불과해도 11번째 턴에 5,000토큰을 다시 지불합니다. 해결책: 5턴마다 요약하거나 API가 지원하는 경우 프롬프트 캐싱을 사용하십시오.',
            '**간단한 작업에 고성능 모델 사용:** "이 이메일에서 날짜를 추출하십시오"에 GPT-6.2 Sol를 사용하지 마십시오. GPT-6 Luna를 사용하십시오. 이 작업만으로도 비용 차이: 20배.',
            '**출력 길이 제한 없음:** 모호한 "X에 대해 알려주십시오" 프롬프트는 500토큰을 반환할 수 있지만, "50단어로 요약하십시오"는 60토큰을 반환합니다. 장황한 응답에 8배 더 많은 비용을 지불합니다.',
            '**모든 호출에 긴 시스템 프롬프트 반복:** 시스템 프롬프트가 500토큰이고 100번 API 호출하면, 캐싱이나 재사용이 없으면 50,000토큰이 낭비됩니다. 시스템 프롬프트 템플릿이나 요청 수준 캐싱을 사용하십시오.',
            '**이미지 토큰 간과:** Claude에서 1,000×1,000 px 이미지는 약 1,300토큰이며 큰 이미지는 약 4,800토큰까지 올라갑니다. 업로드 전에 크기를 줄이거나 필요한 영역만 자르십시오.',
            '**많은 변형을 정가로 테스트:** 20가지 변형은 호출 한 번의 약 20배 비용입니다. 작은 샘플로 먼저 시험하고, 결과가 급하지 않으면 배치 API(OpenAI와 Anthropic은 절반 요금)를 사용하십시오.',
            '**대화 중 모델 전환:** API 호출마다 기록이 다시 전송되며 새 모델은 이전 모델의 프롬프트 캐시를 쓸 수 없으므로, 전환 직후 첫 호출은 캐시 없는 요금이 적용됩니다.'
          ]
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            {
              q: 'AI에서 토큰이란 무엇입니까?',
              a: '토큰은 AI 모델이 처리하는 가장 작은 텍스트 단위입니다. 약 3~4자 또는 영어 단어의 ¾에 해당합니다. "ChatGPT"는 2개의 토큰으로 계산됩니다. 모든 입력 토큰과 출력 토큰에 대해 요금이 청구되며, 출력 토큰은 일반적으로 입력 토큰보다 5~8배 더 비쌉니다.'
            },
            {
              q: 'GPT-6.2 Sol의 토큰당 비용은 얼마입니까?',
              a: 'GPT-6.2 Sol는 100만 입력 토큰당 $2.00, 100만 출력 토큰당 $10.00입니다. GPT-6 Luna는 100만 입력 토큰당 $0.10, 100만 출력 토큰당 $0.50으로 전체 GPT-6.2 Sol 성능이 필요하지 않은 작업에서 약 20배 더 저렴합니다.'
            },
            {
              q: '요청 속도 제한은 어떻게 작동합니까?',
              a: '요청 속도 제한은 분당 요청 수(RPM)와 분당 토큰 수(TPM)의 상한이며 제공업체, 모델, 등급에 따라 다릅니다. 예: OpenAI는 Build 등급 GPT Sol 모델에 5,000 RPM, 100만 TPM을, Anthropic은 Start 등급 Claude Opus 5.5에 4,000 RPM, 입력 200만 TPM을 안내합니다. 요청을 분산하고, 급하지 않은 작업은 배치로 보내거나 상위 등급으로 올리십시오.'
            },
            {
              q: '일반적인 기사나 보고서는 몇 개의 토큰입니까?',
              a: '영어 1,000단어 글은 약 1,300토큰입니다. Anthropic은 PDF 페이지당 1,500~3,000토큰으로 안내하므로 10페이지 PDF는 15,000~30,000토큰이 될 수 있습니다. 1,000×1,000 px 이미지는 Claude에서 약 1,300토큰입니다. 다른 제공업체는 다르게 계산합니다.'
            },
            {
              q: '짧은 프롬프트를 사용했는데도 API 청구액이 예상보다 높은 이유는 무엇입니까?',
              a: '세 가지 일반적인 원인: (1) 모든 호출에 전체 대화 기록을 전송하고 있습니다. 5턴마다 요약하십시오. (2) 시스템 프롬프트가 깁니다. 필수 내용으로 줄이십시오. (3) 간단한 작업에 강력한 모델을 사용하고 있습니다. 분류 또는 짧은 질의응답에는 GPT-6 Luna 또는 Haiku로 전환하십시오.'
            },
            {
              q: '긴 시스템 프롬프트가 항상 더 나은 출력을 의미합니까?',
              a: '아닙니다. 잘 만들어진 100토큰 시스템 프롬프트가 장황한 500토큰 프롬프트보다 더 좋은 성능을 보이는 경우가 많습니다. 품질이 양보다 중요합니다. 구체성이 장황함보다 중요합니다.'
            },
            {
              q: '클라우드 API 대신 로컬 LLM을 언제 사용해야 합니까?',
              a: '로컬 LLM 사용 시기: 대용량 자동화(일 1,000회 이상 호출), 인프라 외부로 개인 데이터가 유출되지 않아야 하는 GDPR 민감 데이터, 또는 품질이 충분한 비용 중요 파이프라인. 클라우드 API 사용 시기: 지연 시간에 민감한 애플리케이션, 복잡한 추론 작업, 또는 API 비용이 무시할 수 있는 일회성 분석.'
            },
            {
              q: 'AI API 토큰 비용을 어떻게 줄일 수 있습니까?',
              a: '일곱 가지 전략: 시스템 프롬프트 줄이기, 출력 길이 제한하기, 5턴마다 대화 기록 요약하기, 간단한 작업에는 저렴한 모델 사용하기, 전체 대화 기록 전송 피하기, 업로드 전 이미지 축소하기, 수동 실행 대신 테스트 호출 묶기.'
            },
            {
              q: '일반적인 AI 프롬프트는 몇 개의 토큰을 사용합니까?',
              a: '정해진 수는 없습니다. 영어 기준 대략적으로 짧은 질문은 30토큰 미만, 한 단락은 약 100토큰, 예시가 있는 프롬프트는 수백 토큰입니다. 시스템 프롬프트, 대화 기록, 첨부 문서가 더해지면 수천에 이를 수 있습니다. 정확한 수는 API 응답에 표시됩니다.'
            },
            {
              q: '프롬프트가 3,000토큰이라는 것은 무엇을 의미합니까?',
              a: '3,000토큰은 영어 약 2,250단어, 4~5페이지 분량입니다. 프롬프트에서는 보통 긴 시스템 프롬프트, 대화 기록 또는 첨부 문서를 뜻합니다.'
            },
            {
              q: '다양한 모델에서 각 AI 프롬프트의 비용은 얼마입니까?',
              a: '프롬프트당 비용은 프롬프트 길이와 출력에 따라 다릅니다. 100만 토큰당 정가(입력 / 출력): GPT-6 Luna $0.10 / $0.50, Claude Haiku 5.5 $0.10부터 / $0.50부터, Gemini 3.5 Flash-Lite $0.30 / $2.50, GPT-6.2 Sol $2.00 / $10.00, Claude Opus 5.5 $4.00 / $20.00.'
            },
            {
              q: 'AI 프롬프트 토큰은 어떻게 계산됩니까?',
              a: '토큰은 텍스트를 3~4자 단위(영어 단어의 약 ¾)로 분리하여 계산됩니다. 시스템 프롬프트, 대화 기록, 이미지, 첨부 파일, 출력이 모두 계산됩니다. 대부분의 API 제공업체는 응답에서 정확한 토큰 수를 표시합니다. 짧은 프롬프트와 제한된 출력으로 토큰 사용량을 줄일 수 있습니다.'
            },
            {
              q: '1,000단어 프롬프트는 몇 개의 토큰입니까?',
              a: '1,000단어 프롬프트는 영어에서 약 1,300토큰입니다. 다른 언어는 더 많은 경우가 흔합니다. 정확한 수는 단어 선택과 모델의 토크나이저에 따라 다릅니다.'
            },
            {
              q: '토큰 제한은 단일 프롬프트 기준입니까, 아니면 전체 대화 기준입니까?',
              a: '토큰 제한은 모든 시스템 프롬프트, 이전 메시지, 검색된 문서, 현재 프롬프트를 포함한 전체 대화 기록에 적용됩니다. 요청 속도 제한(분당 토큰)은 하나의 프롬프트만이 아니라 해당 시간대의 모든 API 호출에 걸쳐 누적됩니다.'
            },
            {
              q: '100만 토큰으로 몇 개의 프롬프트를 처리할 수 있습니까?',
              a: '100만 토큰으로: 각 프롬프트가 평균 150~500토큰인 경우 2,000~6,667개의 프롬프트. GPT-6 Luna 프롬프트(약 300토큰) = 약 3,333개. GPT-6.2 Sol 프롬프트(약 500토큰) = 약 2,000개. 실제 수는 프롬프트 크기와 출력 길이에 따라 다릅니다.'
            },
            {
              q: '프롬프트 최적화가 API 비용을 크게 줄입니까?',
              a: '네, 자주 재사용하는 프롬프트라면 그렇습니다. 500토큰을 300으로 줄이면 GPT-6.2 Sol에서 호출당 $0.0004, 하루 1,000회면 연간 $146가 절약됩니다. 출력 길이 제한과 모델 선택의 효과가 더 큽니다. GPT-6 Luna의 토큰 단가는 GPT-6.2 Sol의 20분의 1입니다.'
            }, { 'q': 'AI 토큰 1개의 가격은 얼마입니까?', 'a': 'API는 100만 토큰 단위로 요금을 매깁니다. 입력 100만 토큰이 $2.00(GPT-6.2 Sol)이면 1,000토큰은 $0.002, $0.10(GPT-6 Luna)이면 $0.0001입니다. 출력 토큰은 더 비쌉니다.' }, { 'q': '프롬프트가 길수록 토큰과 비용이 늘어납니까?', 'a': '그렇습니다. 입력은 토큰 단위로 청구되므로 두 배 긴 프롬프트는 호출할 때마다 입력 비용이 약 두 배입니다. 표현 방식도 영향을 줍니다. 군더더기와 반복되는 맥락은 토큰을 늘립니다. 출력은 단가가 높아 응답 길이의 영향이 더 큰 경우가 많습니다.' }, { 'q': '분당 6,000토큰 제한은 무슨 뜻입니까?', 'a': '해당 모델에서 분당 약 6,000토큰까지 처리할 수 있다는 뜻입니다. 3,000토큰 요청 두 건이면 소진되며, 이후 호출은 용량이 돌아올 때까지 오류(HTTP 429)를 받습니다. 프롬프트를 줄이고, 최대 출력 길이를 현실적으로 설정하고, 요청을 분산하십시오.' }, { 'q': '모델마다 토큰 계산이 다릅니까?', 'a': '그렇습니다. 모델 계열마다 토크나이저가 다릅니다. Anthropic에 따르면 Claude 4.7 이후 모델은 같은 텍스트에 대해 이전 Claude보다 약 30% 많은 토큰을 만듭니다. 토큰 단가뿐 아니라 작업 한 건당 비용을 비교하십시오.' }, { 'q': '토큰당 가격이 가장 낮은 AI 모델은 무엇입니까?', 'a': '위 표의 모델 중 GPT-6 Luna와 Claude Haiku 5.5(10만 토큰 이하 프롬프트)의 정가가 가장 낮습니다. 100만 토큰당 입력 $0.10, 출력 $0.50입니다. 로컬 모델은 토큰 요금이 없지만 하드웨어와 전기가 필요합니다. 어떤 모델이 해당 작업에 가장 적은 토큰을 쓰는지는 PromptQuorum에서 테스트하지 않았습니다.' }, { 'q': '요청당 토큰 비용을 예측하기 어려운 AI 제품은 가격을 어떻게 정해야 합니까?', 'a': '토큰 과금은 API 비용을 거의 그대로 따라갑니다. 요청이나 결과 단위 과금은 고객에게 단순하지만 변동 위험은 판매자가 집니다. 실제 요청의 사용량을 측정하고, 평균이 아닌 높은 백분위수로 책정하며, 출력 길이와 사용 한도를 설정하십시오. 토큰 비용에 대한 표준 마진은 없습니다.' }, { 'q': 'ChatGPT의 토큰 제한은 얼마입니까?', 'a': 'OpenAI [요금 페이지](https://chatgpt.com/pricing)는 요금제별 컨텍스트 창을 안내합니다. Instant 모델은 Free 27K, Go와 Plus 54K, Pro 128K이며, 추론 모델은 Go와 Plus 256K, Pro 400K 토큰입니다. 일부는 시스템 지시용으로 예약됩니다. API의 GPT-6.2 Sol은 1,050,000토큰입니다.' },
          ]
        },
        relatedReading: {
          title: '관련 읽을거리',
          items: [
            '[LLM 실제 작동 원리](/ko/prompt-engineering/how-llms-actually-work) — 이 비용을 구동하는 토큰화, 컨텍스트 윈도우, 추론 파라미터',
            '[시스템 프롬프트 vs 사용자 프롬프트](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 시스템 프롬프트 길이가 모든 API 호출의 토큰 비용에 직접 미치는 영향',
            '[컨텍스트 윈도우 설명](/ko/prompt-engineering/context-windows-explained-why-ai-forgets) — "중간에서 길을 잃는" 문제와 컨텍스트 윈도우 크기가 비용과 품질에 미치는 영향',
            '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) — 대용량 또는 개인정보 보호 민감 워크플로를 위한 무비용 로컬 추론 설정',
            '[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) — 클라우드 API 비용을 대체하는 로컬 모델의 RAM 요구 사항',
            '[2026년 최고의 로컬 LLM](/ko/local-llms/best-local-llms-2026) — 특정 작업 유형에서 클라우드 API를 대체할 수 있는 로컬 모델'
          ]
        },
        sources: {
          title: '출처 및 추가 읽을거리',
          items: ['[OpenAI API pricing](https://developers.openai.com/api/docs/pricing)', '[Anthropic Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)', '[Google Gemini API pricing](https://aistudio.google.com/docs/pricing)', '[OpenAI rate limits](https://developers.openai.com/api/docs/guides/rate-limits)', '[Anthropic rate limits](https://platform.claude.com/docs/en/api/rate-limits)', '[Anthropic: image token cost](https://platform.claude.com/docs/en/build-with-claude/vision)', '[Anthropic: PDF token cost](https://platform.claude.com/docs/en/build-with-claude/pdf-support)', '[ChatGPT plans and context windows](https://chatgpt.com/pricing)', '[Llama 3.1 in the Ollama library](https://ollama.com/library/llama3.1)']
        }
      }
    },
  };
