/**
 * AI model knowledge cutoff data, as stated on provider pages.
 * Single source of truth: both ai-model-knowledge-cutoff-dates (Bite) and
 * knowledge-cutoffs-and-geo (PE long-form) import from here.
 *
 * Policy:
 *  - cutoffDate: only what the provider's own page states ('YYYY-MM').
 *    If the page read states no cutoff, the value is 'Not stated on page read'.
 *  - sourceUrl: the provider page the value was read from.
 *  - hasLiveSearchDefault: true only where the provider's own page says the
 *    product searches the web automatically for end users. API tools that
 *    the developer must switch on are NOT counted as default-on.
 *  - searchLayer: 'Provider per query not stated' when the provider page says a
 *    product searches the web but does not say which search provider handles a
 *    given query; never filled in from press or third-party guesses.
 *
 * Pages read on 2026-12-23.
 */

export type SearchLayer =
  | 'Provider per query not stated'
  | 'Tool-use only'
  | 'None built in';

export type Deployment = 'Cloud only' | 'Local only' | 'Both';
export type License = 'Open weights' | 'Proprietary';

export interface ModelCutoffEntry {
  modelName: string;
  vendor: string;
  /** 'YYYY-MM' where the provider page states one, 'Not stated on page read' otherwise */
  cutoffDate: string;
  cutoffVerified: boolean;
  /** true = provider page says web search runs automatically for end users */
  hasLiveSearchDefault: boolean;
  searchLayer: SearchLayer;
  searchNote?: string;
  license: License;
  deployment: Deployment;
  sourceUrl: string;
  sourceNote?: string;
}

const NOT_STATED = 'Not stated on page read';
const CLAUDE_URL = 'https://platform.claude.com/docs/en/models/overview';
const OPENAI_URL = 'https://developers.openai.com/api/docs/models';
const OPENAI_SEARCH_NOTE =
  'The ChatGPT search help page says ChatGPT may search the web automatically and that ChatGPT search sometimes partners with other search providers; it links the privacy policies of Microsoft and Shopify and does not say which provider handles a given search.';
const CLAUDE_SEARCH_NOTE = 'Anthropic documents web search as a tool the developer adds to the request.';
const GEMINI_SEARCH_NOTE =
  'Google documents Grounding with Google Search as a tool the developer adds. The Gemini app was not covered by the pages read.';
const LOCAL_SEARCH_NOTE = 'Open-weight model; search comes from the app or code that runs it.';

// ─── CLOUD MODELS ─────────────────────────────────────────────────────────────

export const CLOUD_MODELS: ModelCutoffEntry[] = [
  {
    modelName: 'Claude Opus 5.6 / Sonnet 5.6',
    vendor: 'Anthropic',
    cutoffDate: '2026-10',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: CLAUDE_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: CLAUDE_URL,
    sourceNote: 'Per the Anthropic model overview, read on 2026-12-23: reliable knowledge cutoff and training data cutoff October 2026; released 2026-12-21.',
  },
  {
    modelName: 'Claude Fable 5.2 / Haiku 5.5',
    vendor: 'Anthropic',
    cutoffDate: '2026-06',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: CLAUDE_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: CLAUDE_URL,
    sourceNote: 'Per the Anthropic model overview, read on 2026-12-23: reliable knowledge cutoff and training data cutoff June 2026.',
  },
  {
    modelName: 'Claude Opus 5.5 / Sonnet 5.5 (legacy)',
    vendor: 'Anthropic',
    cutoffDate: '2026-06',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: CLAUDE_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://platform.claude.com/docs/en/models/opus-5-5/overview',
    sourceNote: 'Per the Anthropic Claude Opus 5.5 page, read on 2026-12-23: reliable and training data cutoff June 2026, status "Active (legacy)", released September 22, 2026. The Claude Sonnet 5.5 page (https://platform.claude.com/docs/en/models/sonnet-5-5/overview) states June 2026 and "Active (legacy)", released September 28, 2026.',
  },
  {
    modelName: 'GPT-6.3 Astra',
    vendor: 'OpenAI',
    cutoffDate: '2026-05',
    cutoffVerified: true,
    hasLiveSearchDefault: true,
    searchLayer: 'Provider per query not stated',
    searchNote: OPENAI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-6.3-astra',
    sourceNote: 'Per the OpenAI model page, read on 2026-12-23: knowledge cutoff May 18, 2026.',
  },
  {
    modelName: 'GPT-6.2 Sol',
    vendor: 'OpenAI',
    cutoffDate: '2026-06',
    cutoffVerified: true,
    hasLiveSearchDefault: true,
    searchLayer: 'Provider per query not stated',
    searchNote: OPENAI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: OPENAI_URL,
    sourceNote: 'Per the OpenAI models page, read on 2026-12-23: knowledge cutoff June 1, 2026.',
  },
  {
    modelName: 'GPT-6.1 Terra',
    vendor: 'OpenAI',
    cutoffDate: '2026-06',
    cutoffVerified: true,
    hasLiveSearchDefault: true,
    searchLayer: 'Provider per query not stated',
    searchNote: OPENAI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: OPENAI_URL,
    sourceNote: 'Per the OpenAI models page, read on 2026-12-23: knowledge cutoff June 1, 2026.',
  },
  {
    modelName: 'GPT-6 Luna',
    vendor: 'OpenAI',
    cutoffDate: '2026-05',
    cutoffVerified: true,
    hasLiveSearchDefault: true,
    searchLayer: 'Provider per query not stated',
    searchNote: OPENAI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: OPENAI_URL,
    sourceNote: 'Per the OpenAI models page, read on 2026-12-23: knowledge cutoff May 18, 2026.',
  },
  {
    modelName: 'GPT-6.2 Astra',
    vendor: 'OpenAI',
    cutoffDate: '2026-05',
    cutoffVerified: true,
    hasLiveSearchDefault: true,
    searchLayer: 'Provider per query not stated',
    searchNote: OPENAI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-6.2-astra',
    sourceNote: 'Per the OpenAI model page, read on 2026-12-23: knowledge cutoff May 18, 2026; the page states no status.',
  },
  {
    modelName: 'GPT-4o (deprecated)',
    vendor: 'OpenAI',
    cutoffDate: '2023-10',
    cutoffVerified: true,
    hasLiveSearchDefault: true,
    searchLayer: 'Provider per query not stated',
    searchNote: OPENAI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://developers.openai.com/api/docs/models/gpt-4o',
    sourceNote: 'Per the OpenAI model page, read on 2026-12-23: October 1, 2023 knowledge cutoff, status Deprecated; no shutdown date on the page read.',
  },
  {
    modelName: 'Gemini 4 (Argon, Carbon, Hydrogen, Neon)',
    vendor: 'Google',
    cutoffDate: '2026-03',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: GEMINI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://deepmind.google/models/model-cards/gemini-4-carbon/',
    sourceNote: 'Per the Google DeepMind model cards, read on 2026-12-23: knowledge cutoff March 2026, "but in some domains the model\'s knowledge may be less up to date".',
  },
  {
    modelName: 'Gemini Helium',
    vendor: 'Google',
    cutoffDate: '2026-03',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: GEMINI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://deepmind.google/models/model-cards/gemini-helium/',
    sourceNote: 'Per the Google DeepMind model card (published 18 December 2026), read on 2026-12-23: March 2026; the card says it is adapted from Gemini 4 Hydrogen.',
  },
  {
    modelName: 'Gemini 3.8 Flash',
    vendor: 'Google',
    cutoffDate: '2026-03',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: GEMINI_SEARCH_NOTE,
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://deepmind.google/models/model-cards/gemini-3-8-flash/',
    sourceNote: 'Per the Google DeepMind model card, read on 2026-12-23: March 2026; in some domains limited to January 2025.',
  },
  {
    modelName: 'Grok 4.7',
    vendor: 'xAI',
    cutoffDate: '2026-05',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: 'xAI documents Web Search and X Search as server-side tools enabled through the API tools array.',
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://docs.grok.com/developers/models',
    sourceNote: 'Per the xAI models page, read on 2026-12-23: "The knowledge cut-off date of Grok 4.7 is May 2026".',
  },
  {
    modelName: 'Mistral Large 4',
    vendor: 'Mistral AI',
    cutoffDate: NOT_STATED,
    cutoffVerified: false,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: 'Mistral documents web_search as a built-in tool of its Agents and Conversations APIs.',
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://docs.mistral.ai/models',
    sourceNote: 'The Mistral models overview, read on 2026-12-23, states no knowledge cutoff.',
  },
  {
    modelName: 'DeepSeek-V4.1 Flash / V4 Pro',
    vendor: 'DeepSeek',
    cutoffDate: NOT_STATED,
    cutoffVerified: false,
    hasLiveSearchDefault: false,
    searchLayer: 'Tool-use only',
    searchNote: 'DeepSeek documents a server-side deepseek_web_search tool, enabled through the tools array, for deepseek-flash.',
    license: 'Proprietary',
    deployment: 'Cloud only',
    sourceUrl: 'https://api-docs.deepseek.com/quick_start/pricing',
    sourceNote: 'The DeepSeek API pricing page, read on 2026-12-23, lists deepseek-flash and deepseek-v4-pro and states no knowledge cutoff.',
  },
];

// ─── LOCAL / OPEN-WEIGHT MODELS ───────────────────────────────────────────────

export const LOCAL_MODELS: ModelCutoffEntry[] = [
  {
    modelName: 'Muse Glimmer 30B',
    vendor: 'Meta',
    cutoffDate: '2026-01',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'None built in',
    searchNote: LOCAL_SEARCH_NOTE,
    license: 'Open weights',
    deployment: 'Both',
    sourceUrl: 'https://huggingface.co/meta-models/Muse-Glimmer-30B',
    sourceNote: 'Per the Hugging Face model card, read on 2026-12-23: knowledge cutoff January 4, 2026; Apache 2.0.',
  },
  {
    modelName: 'Gemma 4',
    vendor: 'Google',
    cutoffDate: '2025-01',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'None built in',
    searchNote: LOCAL_SEARCH_NOTE,
    license: 'Open weights',
    deployment: 'Both',
    sourceUrl: 'https://huggingface.co/google/gemma-4-31B-it',
    sourceNote: 'Per the Hugging Face model card, read on 2026-12-23: pre-training data cutoff January 2025; Apache 2.0.',
  },
  {
    modelName: 'Llama 4 Scout',
    vendor: 'Meta',
    cutoffDate: '2024-08',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'None built in',
    searchNote: LOCAL_SEARCH_NOTE,
    license: 'Open weights',
    deployment: 'Both',
    sourceUrl: 'https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E',
    sourceNote: 'Per the Hugging Face model card, read on 2026-12-23: August 2024; released April 5, 2025.',
  },
  {
    modelName: 'Phi-4',
    vendor: 'Microsoft',
    cutoffDate: '2024-06',
    cutoffVerified: true,
    hasLiveSearchDefault: false,
    searchLayer: 'None built in',
    searchNote: LOCAL_SEARCH_NOTE,
    license: 'Open weights',
    deployment: 'Both',
    sourceUrl: 'https://huggingface.co/microsoft/phi-4',
    sourceNote: 'Per the Hugging Face model card, read on 2026-12-23: "June 2024 and earlier"; released December 12, 2024.',
  },
  {
    modelName: 'Qwen4-35B-A3B / Qwen3.8-27B',
    vendor: 'Alibaba Qwen',
    cutoffDate: NOT_STATED,
    cutoffVerified: false,
    hasLiveSearchDefault: false,
    searchLayer: 'None built in',
    searchNote: LOCAL_SEARCH_NOTE,
    license: 'Open weights',
    deployment: 'Both',
    sourceUrl: 'https://huggingface.co/Qwen/Qwen4-35B-A3B',
    sourceNote: 'The Hugging Face model cards read on 2026-12-23 (Qwen4-35B-A3B and https://huggingface.co/Qwen/Qwen3.8-27B, Apache 2.0) state no knowledge cutoff.',
  },
  {
    modelName: 'Mistral 5 Flash',
    vendor: 'Mistral AI',
    cutoffDate: NOT_STATED,
    cutoffVerified: false,
    hasLiveSearchDefault: false,
    searchLayer: 'None built in',
    searchNote: LOCAL_SEARCH_NOTE,
    license: 'Open weights',
    deployment: 'Both',
    sourceUrl: 'https://docs.mistral.ai/models/mistral-5-flash',
    sourceNote: 'The Mistral model page, read on 2026-12-23, lists the Mistral Ecosystem Open Weight License, describes a 422B-parameter mixture-of-experts model with 24B active parameters, gives no local-run guidance and states no knowledge cutoff.',
  },
];

// ─── COMBINED EXPORT ─────────────────────────────────────────────────────────

export const ALL_MODELS: ModelCutoffEntry[] = [...CLOUD_MODELS, ...LOCAL_MODELS];

/** Date the provider pages above were last read. */
export const CUTOFF_DATA_LAST_VERIFIED = '2026-12-23';
