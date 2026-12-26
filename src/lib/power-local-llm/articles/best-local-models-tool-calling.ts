// Power Local LLM — Best Local Models for Tool Calling in 2026: Benchmarks & Comparison
// Slug: best-local-models-tool-calling
// All 9 languages (en, de, es, fr, ja, zh, pt, ar, ko) are fully authored below.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Best Local Models for Tool Calling in 2026: Comparison',
    seoTitle: 'Best Small Local Models for Tool Calling 2026: MCP Guide',
    intro:
      'Tool-call reliability largely decides whether a local agent finishes a task or stalls: the model emits well-formed tool calls or it does not. This guide compares five open-weight models that document tool calling (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), cites published third-party tests, and tells you which one to try first per VRAM budget.',
    metaDescription:
      'Best small local LLM for tool calling? Gemma 4 26B, GLM-4.7-Flash, Qwen3 and Llama 3.3 compared by download size, context window and published tests.',
    twitterDescription:
      '5 local models with documented tool calling compared: Gemma 4, GLM-4.7-Flash, Qwen3, Qwen3-Coder, Llama 3.3. Sizes, context windows and published tests.',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'Developers building local agents with MCP, Cline, or custom orchestrations who need to pick a tool-calling model that holds up across filesystem, database, browser, and GitHub workflows.',
    readTime: '12 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'tool-calling local model',
    targetKeywords: [
      'best local model tool calling',
      'gemma 4 vs qwen3 tool calling',
      'mcp model benchmarks',
      'local llm function calling 2026',
      'glm-4.7 tool calls',
      'qwen3-coder mcp',
    ],
    leadAnswerBlock:
      '**Start with Gemma 4 26B on a 24 GB GPU: it documents native function calling and is a 16–19 GB download in Ollama. Qwen3-Coder 30B is our pick for code, GLM-4.7-Flash for long context, Qwen3 32B as an alternative, and Llama 3.3 70B only with 48 GB+ VRAM. These are editorial picks based on documented features.**',
    quickAnswerTop: {
      en: {
        question: 'Which local model is best for tool calling in 2026?',
        answer:
          '**Gemma 4 26B** is our editorial first pick for a 24 GB rig in 2026: Google documents native function calling, the license is Apache 2.0 and the Ollama download is 16–19 GB. **GLM-4.7-Flash** (19 GB, 198K context in Ollama) is the pick for long inputs, **Qwen3-Coder 30B** (19 GB, 256K) for coding agents, **Qwen3 32B** (20 GB) a general alternative, and **Llama 3.3 70B** (43 GB) the option for 48 GB+ VRAM. We did not test these models; try the one you pick on your own tools.',
        bullets: [
          'Editorial picks by VRAM: 24 GB → Gemma 4 26B; long context → GLM-4.7-Flash; code → Qwen3-Coder 30B; 48 GB+ → Llama 3.3 70B.',
          'All five are listed with tool support by their maker or in the Ollama library.',
          'A `tools` tag or a model card statement shows that a model can call tools, not how reliably it does so.',
          'Download size is only the floor: the context window needs additional memory.',
          'Formats: tool support depends on the model, the runtime and the harness, so check your combination.',
          'Published tests use different metrics and harnesses, so compare their figures only within one test.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'What Tool Calling Means for Local Models', anchor: '#what-tool-calling' },
      { label: 'How These Picks Were Made', anchor: '#methodology' },
      { label: 'Head-to-Head Comparison', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: 'Models That Do Not Work', anchor: '#non-starters' },
      { label: 'Tool-Call Format Comparison', anchor: '#format-comparison' },
      { label: 'The runtime layer', anchor: '#runtime-layer' },
      { label: 'Other published tests', anchor: '#other-tests' },
      { label: 'Common Mistakes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: 'The slide deck below covers: 5 local models with documented tool calling (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), their Ollama download sizes and context windows, editorial picks per VRAM budget, tool-call formats, and 5 common mistakes. Download the PDF as a local tool-calling model reference card.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Five models with documented tool calling:** Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B.',
          '**Gemma 4 26B is our default for 24 GB rigs:** native function calling, Apache 2.0, 16–19 GB in Ollama.',
          '**GLM-4.7-Flash is our long-context pick:** 30B-class MoE, MIT license, 198K context in Ollama.',
          '**Qwen3-Coder 30B is our code pick:** its model card describes agentic coding with platforms such as Cline.',
          '**Llama 3.3 70B needs large hardware:** 43 GB at Q4_K_M in Ollama.',
          '**Test before you rely on one:** run your own tools on the model and its documented template.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Editorial default (24 GB VRAM):** Gemma 4 26B, 16–19 GB download, 256K context.',
          '**Long context:** GLM-4.7-Flash, 19 GB (Q4_K_M), 198K context in Ollama.',
          '**Code:** Qwen3-Coder 30B, 19 GB (Q4_K_M), 256K context.',
          '**Largest of the five:** Llama 3.3 70B, 43 GB (Q4_K_M), 128K context.',
          '**Small option:** Llama 3.2 3B, 2 GB in Ollama, for simple classification steps.',
          '**Quantization:** our advice is to start at Q4_K_M.',
          '**Reliability:** we publish no success rates of our own; see the third-party tests below.',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: 'What Tool Calling Means for Local Models',
        content:
          '**Tool calling is the model emitting structured JSON that names a tool and its arguments — the LLM-side capability that turns a chat model into an agent.** MCP, OpenAI tools, Anthropic tools, and Cline\'s XML are all wire-format expressions of the same underlying skill.',
        items: [
          '**The skill the model needs:** read a tool schema, decide whether the user request maps to a tool call, and emit a structured response that names the tool and supplies arguments matching the schema. Not free prose with tool-call-shaped text in it — a structured object the harness can parse without heuristics.',
          '**The wire format varies; the skill does not.** A model that tool-calls reliably on OpenAI\'s JSON tools format usually tool-calls reliably on Cline\'s XML and MCP\'s JSON-RPC too. The skill ports; reformatting failures are surface-level.',
          '**Tool-call training matters.** Model makers state it in their model cards, and the Ollama library marks such models with a `tools` tag. That is the first thing to check before picking a model.',
          '**Why it matters for agents specifically:** an agent loop is a sequence of tool calls. Even a 95% per-call reliability rate compounds — eight steps at 95% lands successfully ~66% of the time. This is why scoped harnesses with approval gates outperform autonomous agents on real tasks: human approval recovers the per-call failures.',
          'For the prompting techniques that improve tool-call reliability on any compliant model, see [chain-of-thought prompting](/prompt-engineering/chain-of-thought-prompting) and [tree-of-thought and ReAct](/prompt-engineering/tree-of-thought-and-react) — both reduce the rate at which the model picks the wrong tool or supplies wrong arguments.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tool calling is the LLM-side skill of emitting structured JSON that names a tool and supplies arguments matching its schema — MCP, OpenAI tools, and Cline\'s XML are wire-format expressions of the same skill.',
          },
          {
            type: 'plain-terms',
            text: 'A tool-calling model can read a list of available tools, decide which one fits the user\'s request, and produce a clean structured response naming the tool and its arguments. The wire format (JSON, XML, JSON-RPC) is a harness decision; whether the model gets the call right also depends on the model and its chat template.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Per-call reliability compounds across an agent loop. A 95% per-call rate over 8 steps lands successfully ~66% of the time. Plan for compounding — keep plan horizons short, use approval gates, and prefer the smallest reliable model that handles your longest realistic horizon.',
          },
        ],
        image: '/images/tool-calling-what-is-it-en.svg',
        imageCaption: 'Tool calling in 5 steps: user prompt → LLM reads available tool schemas → emits structured JSON naming tool and arguments → harness validates against schema → tool executes (filesystem, database, browser, API). Wire format varies; the underlying LLM skill does not.',
      },
      methodology: {
        id: 'methodology',
        title: 'How These Picks Were Made',
        content:
          '**These are editorial picks based on published documentation. PromptQuorum did not test or benchmark these models.** The pages listed under Sources were the basis.',
        items: [
          '**Tool support:** a model card statement or a `tools` tag in the Ollama library.',
          '**Size and context:** download size and context window as listed in the Ollama library on 26 December 2026.',
          '**License and focus:** as described by the maker, for example coding or long context.',
          '**Performance figures:** only from third-party tests, named with their author and setup.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Head-to-Head: Five Tool-Calling Models in 2026',
        content:
          '**The five differ mainly in size, context window and focus.** The table lists documented facts; the last column is our editorial reading of them.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Try Gemma 4 26B for general 24 GB rigs, GLM-4.7-Flash for long context, Qwen3-Coder 30B for code, Qwen3 32B as an alternative, and Llama 3.3 70B when you have 48 GB+ VRAM.',
          },
          {
            type: 'plain-terms',
            text: 'All five document tool calling. They differ in what they cost in memory and what their makers built them for. How often a call goes wrong depends on your tools, template and runtime, so measure that yourself.',
          },
        ],
        columns: [
          'Model',
          'Download (Ollama)',
          'Context (Ollama)',
          'Our pick for',
        ],
        rows: [
          { "Model": "Gemma 4 26B", "Download (Ollama)": "16–19 GB", "Context (Ollama)": "256K", "Our pick for": "General agents, 24 GB" },
          { "Model": "GLM-4.7-Flash", "Download (Ollama)": "19 GB", "Context (Ollama)": "198K", "Our pick for": "Long inputs" },
          { "Model": "Qwen3 32B", "Download (Ollama)": "20 GB", "Context (Ollama)": "40K", "Our pick for": "Alternative all-rounder" },
          { "Model": "Qwen3-Coder 30B", "Download (Ollama)": "19 GB", "Context (Ollama)": "256K", "Our pick for": "Coding agents" },
          { "Model": "Llama 3.3 70B", "Download (Ollama)": "43 GB", "Context (Ollama)": "128K", "Our pick for": "Large hardware, 48 GB+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B: The Default Pick for 24 GB Rigs',
        content:
          '**Gemma 4 26B is the model we suggest installing first.** Google\'s model card describes native function-calling support, and the Ollama library lists it with a `tools` tag.',
        items: [
          '**Documented:** 26B A4B (mixture of experts), 256K context, Apache 2.0.',
          '**Size:** 16–19 GB download in Ollama, so a 24 GB GPU leaves limited room for context.',
          '**Where to use it:** general agent work, document processing, email triage, filesystem and database tools.',
          '**Smaller machine:** Gemma 4 12B is about 8 GB in Ollama.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash: The Long-Context Pick',
        content:
          '**GLM-4.7-Flash is our pick when the input is long.** It is a 30B-class mixture-of-experts model; the Ollama library lists a 198K context window and a `tools` tag.',
        items: [
          '**Documented:** MIT license; the model card gives a `glm47` tool-call parser for vLLM.',
          '**Size:** 19 GB at Q4_K_M in Ollama; long contexts need much more memory.',
          '**Third-party result:** the jdhodges test (19 March 2026) reports 95% on 40 cases.',
          '**Where to use it:** long documents and agent tasks over a large codebase.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: The General Alternative',
        content:
          '**Qwen3 32B is an alternative for mixed general and light code work.** Its model card states that Qwen3 excels at tool calling.',
        items: [
          '**Documented:** Apache 2.0; 32K context natively, up to 131K with YaRN according to the model card.',
          '**Size:** 20 GB in Ollama.',
          '**Tooling:** the model card recommends Qwen-Agent, which handles the tool-calling templates and parsers.',
          '**Where to use it:** one model for mixed workloads.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: The Code Pick',
        content:
          '**Qwen3-Coder 30B is our pick for code-shaped agent work.** Its model card describes agentic coding, support for platforms such as Cline, and a special function-call format.',
        items: [
          '**Documented:** Apache 2.0, 256K context natively.',
          '**Size:** 19 GB at Q4_K_M in Ollama.',
          '**Memory:** the model card suggests a shorter context if you run out of memory.',
          '**Where to use it:** coding agents, repository refactors, debugging.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: The Large Option',
        content:
          '**Llama 3.3 70B is the choice to try only when the hardware fits.** The Ollama library lists it with a `tools` tag.',
        items: [
          '**Size:** 43 GB at Q4_K_M in Ollama, 128K context.',
          '**Hardware:** plan for 48 GB+ VRAM or a machine with 64 GB+ unified memory.',
          '**Third-party result:** Docker (30 June 2025) scored it 0.607 F1 on tool selection, below Qwen3 14B at 0.971 in the same test.',
          '**Where to use it:** large-hardware setups where you have checked it on your own tasks.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A larger model is not automatically a better tool caller. Compare it with a 26B–32B model on your own tools before paying for the extra memory.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Models That Do Not Work for Tool Calling',
        content:
          '**Three situations often cause failed tool calls.** Check them before you blame the harness.',
        items: [
          '**Very small models.** Results vary widely between published tests, so check a sub-7B model on your own tools before using it for multi-step plans.',
          '**Models without documented tool support.** Without a `tools` tag or a model card statement, expect tool calls written as plain text.',
          '**Heavy quantization.** Our advice is to start at Q4_K_M. Docker reported no significant difference between quantized and non-quantized variants for the models where it tried both.',
          '**Wrong chat template or parser:** calls arrive as plain text or are not parsed. See the runtime layer below.',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Tool-Call Formats: Same Skill, Different Wire Format',
        content:
          '**Format choice is a harness and protocol decision.** Support for a format depends on the model, the runtime and the harness, so check the combination you use.',
        columns: ['Format', 'Where you see it', 'Strict?', 'Forgiveness on malformed output'],
        rows: [
          { 'Format': 'OpenAI tools (JSON)', 'Where you see it': 'OpenAI API', 'Strict?': 'Schema-validated', 'Forgiveness on malformed output': 'Surface error, model retries' },
          { 'Format': 'Cline XML tool blocks', 'Where you see it': 'Cline VS Code extension', 'Strict?': 'Very strict', 'Forgiveness on malformed output': 'Loop stalls until the call is corrected' },
          { 'Format': 'MCP JSON-RPC 2.0', 'Where you see it': 'Goose, Cline, LM Studio', 'Strict?': 'Schema-validated', 'Forgiveness on malformed output': 'Surface error, model retries; the wire format the ecosystem is converging on' },
          { 'Format': 'Aider SEARCH/REPLACE blocks', 'Where you see it': 'Aider CLI', 'Strict?': 'Pattern-matched verbatim', 'Forgiveness on malformed output': 'Reject and retry' },
        ],
        items: [
          '**How to check:** run a few of your own tasks in the harness you plan to use.',
          '**The implication:** pick the format that matches your harness, not your model. The model is the load-bearing variable.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pick the format your harness supports natively. The harness UX (per-step approval, audit trail, IDE integration) also matters a lot for real-world success.',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Why a reliable model still fails: the runtime layer',
        content:
          '**A model that tool-calls well in one setup can fail in another, because the runtime has to turn the model\'s output into a structured call.** The settings below come from the documentation of four runtimes, read on 23 December 2026.',
        items: [
          '**llama.cpp:** its function-calling document says tool calls need the `--jinja` flag so the model\'s chat template is used. Models with a built-in handler (the document lists Llama 3.x, Qwen 2.5, Hermes-style models, Mistral Nemo and GPT-OSS) are parsed natively; others fall back to a generic handler. The same document warns that extreme KV-cache quantization (for example `-ctk q4_0`) can hurt tool calling.',
          '**vLLM:** its documentation requires `--enable-auto-tool-choice` plus a `--tool-call-parser` that matches the model (for example `hermes`, `llama3_json` or `qwen3_xml`). It states that the parser guarantees a parsable call, not a good one. The Qwen3.6-27B model card on Hugging Face lists `--tool-call-parser qwen3_coder` for vLLM.',
          '**LM Studio:** its tool-use documentation separates models with native tool support (marked with a hammer badge) from models with default support. When the output cannot be parsed, the call appears as plain text in `content` instead of in `tool_calls`.',
          '**Ollama:** each model page in the Ollama library lists its capabilities. A `tools` tag means the model can be used with the `tools` field of the chat API, which also supports parallel calls and streaming. Check the tag before testing a model. Library page example: [Qwen3.6](https://ollama.com/library/qwen3.6), read 23 December 2026.',
          '**Template mismatch looks like a model failure:** the jdhodges test (below) attributes the low scores of xLAM-2 8B (15%) and Hammer 2.1 7B (20%) in LM Studio to chat-template compatibility, not to the models themselves. If a model scores far below its published numbers, test it on a runtime and template its authors document.',
          '**Number of tools:** [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) reports that tool selection gets harder the more tools or MCP servers are active. [InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/) reports that invented function names are more frequent with many tools defined on smaller models and advises keeping tool counts under 5-10 for 7B models (both read 23 December 2026). PromptQuorum did not measure this; expose only the MCP tools a task needs.',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: 'How other published tests compare',
        content:
          '**Published tests measure tool calling in different ways.** PromptQuorum read the three write-ups below on 23 December 2026. The figures are the authors\' own and are not comparable with each other.',
        columns: ['Test', 'Setup', 'Reported result'],
        rows: [
          { 'Test': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 Jun 2025', 'Setup': '21 models, 3,570 tests, MacBook Pro M4 Max 128 GB', 'Reported result': 'Qwen3 14B Q4_K_M F1 0.971; Llama 3.3 70B 0.607' },
          { 'Test': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 Mar 2026', 'Setup': '13 models, 40 cases, LM Studio, AMD AI Max+ 395', 'Reported result': 'Qwen3.5 4B 97.5%; GLM-4.7-Flash 95%; Qwen3 8B 85%' },
          { 'Test': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 Oct 2026', 'Setup': 'Ollama, 6 GB GPU, 42 cases x 5 runs per model', 'Reported result': 'Qwen3 8B 3-bit 93%; gemma4:latest 78%; Llama 3.2 71%' },
        ],
        items: [
          '**Docker (30 June 2025):** scored tool selection as F1 over 3,570 tests. Qwen3 14B Q4_K_M reached 0.971 at about 142 seconds per interaction, while Llama 3.3 70B Q4_K_M scored 0.607 in that harness. Docker reports no significant difference between quantized and non-quantized variants for the models where it tried both.',
          '**jdhodges (19 March 2026):** scored 13 models on 40 cases in LM Studio. Qwen3.5 4B passed 97.5% and GLM-4.7-Flash 95%. The author found that model size did not predict quality in that set; the 3.4 GB Qwen3.5 4B beat larger models.',
          '**sumikaapp, in Japanese (11 October 2026):** ran 42 cases five times per model on Ollama with a 6 GB GPU. A 3-bit Qwen3 8B reached 93% (Q4_K_M 84%), gemma4:latest 78%, Llama 3.2 3B 71% and gemma4:e2b-it-qat 41%.',
          '**What this means for this page:** model generation, chat template and scoring differ between these tests, so test a model on your own tools and its documented template before ruling it in or out.',
          '**Korean-language posts:** a brunch.co.kr post ([link](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 June 2026) says Qwen 3.5 9B on an RTX 4060 Ti 8 GB fell into repeat loops during tool-using coding work; its author adds that models in the 27B to 35B class are reportedly good enough that coding is "not a major problem" (hearsay; PromptQuorum did not test this). A velog tutorial ([link](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 April 2026) states that the `qwen3_coder` tool-call parser is required for Qwen3.6-35B-A3B on vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes Picking a Tool-Calling Model',
        items: [
          '**Mistake 1: blaming the harness for tool-call failures.** Symptoms (malformed XML, paraphrased SEARCH blocks, fenced code that does not match) show in different surface forms across harnesses; the cause is usually a model that lacks tool-call training. Switch model first; switch harness only if you confirmed the model tool-calls cleanly elsewhere.',
          '**Mistake 2: under-quantizing to fit a smaller GPU.** Pick model and quantization as a pair, and compare a low-bit large model with a Q4_K_M smaller one on your own tasks.',
          '**Mistake 3: assuming a "simple" tool call is safe on any small model.** Check even single-step tasks on the exact model and template you will run.',
          '**Mistake 4: ignoring the chained-call compounding.** A 95% per-call rate compounds across agent loop steps. An eight-step task at 95% per-step lands ~66% of the time. Plan for compounding — keep plan horizons short, use approval gates, and prefer the smallest reliable model that handles your longest realistic horizon.',
          '**Mistake 5: chasing leaderboard numbers instead of MCP reliability.** Public benchmarks (BFCL, ToolBench) are useful signal but do not translate one-to-one to MCP-server workloads. The right benchmark is your real workload.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — JSON-RPC schema, transport and lifecycle definitions.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — public function-calling benchmark; useful directional signal, not MCP-equivalent.',
          '[Ollama Model Library](https://ollama.com/library) — model availability, tool-call support flags, quantisation levels referenced above.',
          '[modelcontextprotocol/servers GitHub repository](https://github.com/modelcontextprotocol/servers) — reference MCP servers. The sqlite, puppeteer and github servers are now [archived](https://github.com/modelcontextprotocol/servers-archived).',
          'Model pages, read 26 December 2026: [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Ollama tool-calling documentation](https://docs.ollama.com/capabilities/tool-calling) — `tools` field, parallel calls and streaming; read 23 December 2026.',
          '[llama.cpp function-calling document](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`, native handlers and the KV-cache warning; read 23 December 2026.',
          '[vLLM tool-calling documentation](https://docs.vllm.ai/en/latest/features/tool_calling/) — auto tool choice and tool-call parsers; read 23 December 2026.',
          '[LM Studio tool-use documentation](https://lmstudio.ai/docs/developer/openai-compat/tools) — native versus default tool support; read 23 December 2026.',
          '[Qwen3.6-27B model card](https://huggingface.co/Qwen/Qwen3.6-27B) — tool-calling statement and vLLM serving flags; read 23 December 2026.',
          '[Qwen3.8-27B model card](https://huggingface.co/Qwen/Qwen3.8-27B) — license and agent-use description; read 23 December 2026.',
          '[Ollama library: Qwen3.6](https://ollama.com/library/qwen3.6) — tags and capabilities; read 23 December 2026.',
          '[Ollama library: Qwen4](https://ollama.com/library/qwen4) — tags and capabilities; read 23 December 2026.',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — 21-model evaluation, 30 June 2025; read 23 December 2026.',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — LM Studio evaluation, 19 March 2026; read 23 December 2026.',
          '[sumikaapp on note.com](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — Japanese Ollama comparison, 11 October 2026; read 23 December 2026.',
          '[brunch.co.kr: what local LLMs can and cannot do](https://brunch.co.kr/@2a50c213d2ac47c/118) — Korean post on a 9B model on an 8 GB GPU, 26 June 2026; read 23 December 2026.',
          '[velog: Qwen3.6 vLLM tool-calling tutorial](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — parser setup, 19 April 2026; read 23 December 2026.',
          '[NeverCodeAlone: models for MCP and tool handling](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — practitioner notes on templates, parsers and tool count; read 23 December 2026.',
          '[InsiderLLM: function calling with local LLMs](https://insiderllm.com/guides/function-calling-local-llms/) — practitioner guide to runtimes and tool lists; read 23 December 2026.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which local model has the highest tool-call success rate in 2026?',
            a: 'We publish no success rates of our own. In published tests, jdhodges (19 March 2026) reports Qwen3.5 4B at 97.5% and GLM-4.7-Flash at 95% on 40 cases, and Docker (30 June 2025) reports Qwen3 14B at 0.971 F1. The two tests use different metrics, so test your shortlist on your own tools.',
          },
          {
            q: 'Does Gemma 4 native tool calling work without prompting tricks?',
            a: 'Google\'s model card describes native function-calling support, and the Ollama library lists Gemma 4 with a `tools` tag, so you pass your tools through the runtime\'s tool interface. Whether extra instructions help depends on your harness and tools.',
          },
          {
            q: 'Can Llama 3.3 70B reliably call tools?',
            a: 'The Ollama library lists it with a `tools` tag, so it can call tools. It is a 43 GB download at Q4_K_M. Docker (30 June 2025) scored it 0.607 F1 on tool selection, so check it on your own tasks before relying on it.',
          },
          {
            q: 'Which model handles parallel function calls best?',
            a: 'We have no comparison of these five on parallel calls. Ollama\'s tool-calling documentation describes parallel calls; how well a given model uses them has to be checked on your own prompts.',
          },
          {
            q: 'Do quantised versions perform worse on tool calling?',
            a: 'It depends on the model. Docker (30 June 2025) reported no significant difference between quantized and non-quantized variants for the models where it tried both. The llama.cpp documentation warns that extreme KV-cache quantization can hurt tool calling. Our advice is to start at Q4_K_M.',
          },
          {
            q: 'Can I fine-tune a smaller model for better tool calling?',
            a: 'Possible but rarely worth it as a first step. Start with a model that documents tool calling. If you have a domain-specific tool surface, a small LoRA can be worth evaluating against your own test prompts.',
          },
          {
            q: 'Which model is most reliable for JSON output?',
            a: 'Reliable JSON output and reliable tool calling are related but not identical. We have not compared these models on JSON output; test structured output and tool calls separately.',
          },
          {
            q: 'Does tool calling work on CPU-only setups?',
            a: 'Technically yes, but agent loops need many tokens, so CPU-only setups are slow for multi-step tasks. They are fine for evaluation and simple classification with small models. For regular agent work, a GPU or Apple Silicon unified memory is the practical choice.',
          },
            { q: 'Cline hit repeated tool call failures — is that the model or the prompt?', a: 'It can be either. Cline suggests guiding it with a new prompt, and that is worth one attempt. If the same task keeps failing, check the model\'s tool support, the chat template and the quantization, then run the same prompt unchanged on another model. If the failures stop, the prompt was probably not the cause.' },
            { q: 'Which open source models support tool calling, and what is the smallest one?', a: 'All five models here are open weight and can run offline; function calling and tool use are two names for the same capability. There is no single smallest reliable model: published tests rate some 4B and 8B models highly, under their own setups. Check the smallest candidate on your own tools before letting it chain calls without supervision.' },
          {
            q: 'Do newer releases like Qwen3.6 or Llama 4 change these picks?',
            a: 'Not automatically. Qwen3.6 (27B dense and a 35B model) is a natural candidate for a 24 GB rig. PromptQuorum found no dedicated Qwen3.6 coder variant on 23 December 2026. Llama 4 Scout and Maverick are large MoE models: Scout wants ~55 GB VRAM at Q4, a different hardware class. Treat newer releases as candidates to evaluate on your own workload.',
          },
          {
            q: 'What is the best small local model for tool calling?',
            a: 'Our editorial pick is Gemma 4 26B (16–19 GB in Ollama) for a 24 GB GPU, and Qwen3-Coder 30B (19 GB) for code-shaped tools. On a 16 GB machine, try a smaller model such as Gemma 4 12B (about 8 GB in Ollama). Llama 3.2 3B (2 GB) can handle simple classification; check it before using it for tool calls.',
          },
          {
            q: 'How do I benchmark tool-calling accuracy for a local LLM?',
            a: 'Hold the harness constant and vary only the model. Pick the MCP servers or tools you actually use, write 30–50 task prompts per tool (single calls, multi-step plans, parallel calls), run each prompt 3 times, and grade four signals per call: well-formed against the schema, correct tool selected, correct arguments, successful execution. Report ranges, not falsely sharp numbers. Public suites such as BFCL give directional signal but do not match MCP workloads, so use them to shortlist and your own prompts to decide.',
          },
          {
            q: 'Which is the best platform for local tool calling, and how do I turn it on in Ollama, LM Studio, llama.cpp or vLLM?',
            a: 'PromptQuorum has not ranked these runtimes. Tool calling is a runtime setting as well as a model trait. In Ollama, choose a model whose library page lists the `tools` capability and send a `tools` array with the chat request. In LM Studio, prefer a model with the hammer badge (native support) and check that the call arrives in `tool_calls`, not in `content`. In llama.cpp, start `llama-server` with `--jinja`. In vLLM, start the server with `--enable-auto-tool-choice` and a `--tool-call-parser` that matches the model. These settings come from each project\'s documentation, read on 23 December 2026.',
          },
          {
            q: 'Do models under 7B handle tool calling?',
            a: 'Some do in published tests: jdhodges (19 March 2026) passed Qwen3.5 4B on 97.5% of 40 cases, and a Japanese test (11 October 2026) reached 93% with a 3-bit Qwen3 8B on a 6 GB GPU, while the same Japanese test measured 71% for Llama 3.2. Results differ with model generation, chat template and scoring. Test a small model on your own tools before relying on it.',
          },
          {
            q: 'Which newer local models list tool calling?',
            a: 'On 23 December 2026, the Qwen3.6-27B model card on Hugging Face (Apache-2.0, April 2026) says the model excels at tool calling, and the Ollama library lists `qwen3.6:27b` and `qwen3.6:35b` with a `tools` capability. The Qwen3.8-27B card (August 2026, Apache-2.0) describes agent use, and Ollama lists a Qwen4 35B-A3B model with a `tools` tag. Treat them as candidates to run on your own tools.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Connect Ollama to Databases and APIs With MCP: Local Agent Setup 2026](/power-local-llm/local-ai-agents-with-mcp) — practical implementation; the protocol layer the models above tool-call into.',
          '[Local AI Agents in 2026: What Actually Works (And What Still Fails)](/power-local-llm/autonomous-local-agents-actually-work) — broader context; how tool-call reliability compounds across agent loop steps.',
          '[Continue.dev vs Cline vs Aider: Best Local Coding Agent in 2026](/power-local-llm/continue-dev-vs-cline-vs-aider-local) (Continue.dev is discontinued; final release 2.0.0, June 2026) — adjacent harness comparison for the code-shaped end of the agent spectrum.',
          '[Replace GitHub Copilot With a Local LLM](/power-local-llm/replace-github-copilot-with-local-llm) — applied use case for the coding tool-call models above.',
          '[Top Open-Source Models in Ollama](/local-llms/top-open-source-models-ollama) — broader model authority for the open-weight landscape.',
          '[LLM Quantization Explained](/local-llms/llm-quantization-explained) — quantization theory and what the Q-levels mean.',
          '[Nanobrowser Review](/power-local-llm/nanobrowser-review) — a browser agent whose docs say the connected model must support tool calling, including local Ollama and LM Studio models.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Beste lokale Modelle für Tool Calling 2026: Vergleich',
    seoTitle: 'Beste kleine lokale LLMs für Tool Calling 2026: MCP-Guide',
    intro:
      'Ob ein lokaler Agent eine Aufgabe abschließt oder stehen bleibt, hängt stark von zuverlässigen Tool Calls ab: Das Modell gibt korrekt geformte Aufrufe aus oder nicht. Dieser Leitfaden vergleicht fünf Open-Weight-Modelle mit dokumentiertem Tool Calling (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), zitiert veröffentlichte Tests Dritter und sagt Ihnen, welches Modell Sie je nach VRAM-Budget zuerst ausprobieren sollten.',
    metaDescription:
      'Bestes kleines lokales LLM für Tool Calling? Gemma 4 26B, GLM-4.7-Flash, Qwen3 und Llama 3.3 nach Downloadgröße, Kontextfenster und Tests Dritter.',
    twitterDescription:
      '5 lokale Modelle mit dokumentiertem Tool Calling im Vergleich: Gemma 4, GLM-4.7-Flash, Qwen3, Qwen3-Coder, Llama 3.3. Größen, Kontext, Tests Dritter.',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'Entwickler, die lokale Agenten mit MCP, Cline oder benutzerdefinierten Orchestrierungen bauen und ein Tool-Calling-Modell benötigen, das über Dateisystem-, Datenbank-, Browser- und GitHub-Workflows hinweg zuverlässig läuft.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'Tool-Calling-Modell',
    targetKeywords: [
      'beste lokale Modelle Tool Calling',
      'Gemma 4 vs Qwen3 Tool Calling',
      'MCP-Modell-Benchmarks',
      'lokales LLM Function Calling 2026',
      'GLM-4.7 Tool Calls',
      'Qwen3-Coder MCP',
    ],
    leadAnswerBlock:
      '**Starten Sie auf einer 24-GB-GPU mit Gemma 4 26B: natives Function Calling ist dokumentiert, der Download in Ollama ist 16–19 GB groß. Qwen3-Coder 30B ist unsere Wahl für Code, GLM-4.7-Flash für langen Kontext, Qwen3 32B eine Alternative und Llama 3.3 70B nur mit 48 GB+ VRAM. Das ist eine redaktionelle Auswahl nach dokumentierten Eigenschaften.**',
    quickAnswerTop: {
      de: {
        question: 'Welches lokale Modell ist 2026 am besten für Tool Calling?',
        answer:
          '**Gemma 4 26B** ist 2026 unsere redaktionelle erste Wahl für ein 24-GB-System: Google dokumentiert natives Function Calling, die Lizenz ist Apache 2.0 und der Ollama-Download 16–19 GB groß. **GLM-4.7-Flash** (19 GB, 198K Kontext in Ollama) ist die Wahl für lange Eingaben, **Qwen3-Coder 30B** (19 GB, 256K) für Coding-Agenten, **Qwen3 32B** (20 GB) eine allgemeine Alternative und **Llama 3.3 70B** (43 GB) die Option ab 48 GB VRAM. Wir haben diese Modelle nicht getestet; prüfen Sie Ihre Wahl mit Ihren eigenen Tools.',
        bullets: [
          'Redaktionelle Wahl nach VRAM: 24 GB → Gemma 4 26B; langer Kontext → GLM-4.7-Flash; Code → Qwen3-Coder 30B; 48 GB+ → Llama 3.3 70B.',
          'Alle fünf sind vom Hersteller oder in der Ollama-Bibliothek mit Tool-Unterstützung ausgewiesen.',
          'Ein `tools`-Tag oder eine Aussage in der Model Card zeigt, dass ein Modell Tools aufrufen kann, nicht wie zuverlässig.',
          'Die Downloadgröße ist nur die Untergrenze: Das Kontextfenster braucht zusätzlichen Speicher.',
          'Formate: Die Tool-Unterstützung hängt von Modell, Laufzeit und Harness ab; prüfen Sie Ihre Kombination.',
          'Veröffentlichte Tests nutzen unterschiedliche Metriken und Harnesses; vergleichen Sie Werte nur innerhalb eines Tests.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Kernaussagen', anchor: '#key-takeaways' },
      { label: 'Schnellfakten', anchor: '#quick-facts' },
      { label: 'Was Tool Calling für lokale Modelle bedeutet', anchor: '#what-tool-calling' },
      { label: 'So ist die Auswahl entstanden', anchor: '#methodology' },
      { label: 'Direkter Vergleich', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: 'Modelle, die nicht funktionieren', anchor: '#non-starters' },
      { label: 'Tool-Call-Format-Vergleich', anchor: '#format-comparison' },
      { label: 'Die Laufzeitschicht', anchor: '#runtime-layer' },
      { label: 'Andere veröffentlichte Tests', anchor: '#other-tests' },
      { label: 'Häufige Fehler', anchor: '#common-mistakes' },
      { label: 'Im DACH-Kontext', anchor: '#regional-context' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'Häufig gestellte Fragen', anchor: '#faq' },
      { label: 'Weiterführende Literatur', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: 'Das Slide-Deck unten behandelt: 5 lokale Modelle mit dokumentiertem Tool Calling (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), ihre Downloadgrößen und Kontextfenster in Ollama, die redaktionelle Wahl je VRAM-Budget, Tool-Call-Formate und 5 häufige Fehler. Laden Sie die PDF als Referenzkarte herunter.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Fünf Modelle mit dokumentiertem Tool Calling:** Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B.',
          '**Gemma 4 26B ist unser Standard für 24-GB-Systeme:** natives Function Calling, Apache 2.0, 16–19 GB in Ollama.',
          '**GLM-4.7-Flash ist unsere Wahl für langen Kontext:** MoE-Modell der 30B-Klasse, MIT-Lizenz, 198K Kontext in Ollama.',
          '**Qwen3-Coder 30B ist unsere Code-Wahl:** Die Model Card beschreibt agentisches Coding mit Plattformen wie Cline.',
          '**Llama 3.3 70B braucht große Hardware:** 43 GB bei Q4_K_M in Ollama.',
          '**Erst testen, dann verlassen:** Lassen Sie Ihre eigenen Tools mit dem Modell und seinem dokumentierten Template laufen.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnellfakten',
        items: [
          '**Redaktioneller Standard (24 GB VRAM):** Gemma 4 26B, 16–19 GB Download, 256K Kontext.',
          '**Langer Kontext:** GLM-4.7-Flash, 19 GB (Q4_K_M), 198K Kontext in Ollama.',
          '**Code:** Qwen3-Coder 30B, 19 GB (Q4_K_M), 256K Kontext.',
          '**Größtes der fünf:** Llama 3.3 70B, 43 GB (Q4_K_M), 128K Kontext.',
          '**Kleine Option:** Llama 3.2 3B, 2 GB in Ollama, für einfache Klassifikationsschritte.',
          '**Quantisierung:** Unser Rat ist, mit Q4_K_M zu beginnen.',
          '**Zuverlässigkeit:** Wir veröffentlichen keine eigenen Erfolgsquoten; siehe die Tests Dritter unten.',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: 'Was Tool Calling für lokale Modelle bedeutet',
        content:
          '**Tool Calling ist das Modell, das strukturiertes JSON ausgibt, das ein Tool und seine Argumente benennt — die LLM-seitige Fähigkeit, die ein Chat-Modell in einen Agent umwandelt.** MCP, OpenAI-Tools, Anthropic-Tools und Clines XML sind alle Drahtformat-Ausdrücke der gleichen zugrundeliegenden Fähigkeit.',
        items: [
          '**Die Fähigkeit, die das Modell braucht:** ein Tool-Schema lesen, entscheiden, ob die Benutzeranfrage auf einen Tool-Call abgebildet wird, und eine strukturierte Antwort ausgeben, die das Tool benennt und Argumente liefert, die dem Schema entsprechen. Nicht freie Prosa mit Tool-Call-förmigen Text darin — ein strukturiertes Objekt, das das Harness ohne Heuristiken analysieren kann.',
          '**Das Drahtformat variiert; die Fähigkeit nicht.** Ein Modell, das zuverlässig beim JSON-Tools-Format von OpenAI Tool-Calls durchführt, führt normalerweise zuverlässig auch bei Clines XML und MCPs JSON-RPC Tool-Calls durch. Die Fähigkeit wird portiert; Reformatierungsfehler sind oberflächlich.',
          '**Tool-Call-Training zählt.** Hersteller nennen es in ihren Model Cards, und die Ollama-Bibliothek kennzeichnet solche Modelle mit dem `tools`-Tag. Das sollten Sie vor der Modellwahl zuerst prüfen.',
          '**Warum es für Agenten spezifisch wichtig ist:** Eine Agent-Schleife ist eine Sequenz von Tool Calls. Auch eine 95%ige Pro-Call-Zuverlässigkeitsrate schreibt sich zusammen — acht Schritte bei 95 % landen erfolgreich ~66 % der Zeit. Deshalb übertreffen eingegrenzte Harnesse mit Genehmigungstoren autonome Agenten bei echten Aufgaben: menschliche Genehmigung erholt sich von den Pro-Call-Fehlern.',
          'Für die Prompting-Techniken, die die Tool-Call-Zuverlässigkeit bei jedem konformen Modell verbessern, siehe [Chain-of-Thought-Prompting](/de/prompt-engineering/chain-of-thought-prompting) und [Tree-of-Thought und ReAct](/de/prompt-engineering/tree-of-thought-and-react) — beide reduzieren die Rate, mit der das Modell das falsche Tool wählt oder falsche Argumente liefert.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tool Calling ist die LLM-seitige Fähigkeit, strukturiertes JSON auszugeben, das ein Tool benennt und Argumente liefert, die seinem Schema entsprechen; MCP, OpenAI-Tools und Clines XML sind Drahtformat-Ausdrücke der gleichen Fähigkeit.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Tool-Calling-Modell kann eine Liste verfügbarer Tools lesen, das zur Anfrage passende auswählen und eine saubere strukturierte Antwort mit Tool-Name und Argumenten erzeugen. Das Übertragungsformat (JSON, XML, JSON-RPC) entscheidet das Harness; ob der Aufruf stimmt, hängt auch vom Modell und seinem Chat-Template ab.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pro-Call-Zuverlässigkeit schreibt sich über eine Agent-Schleife zusammen. Eine 95%ige Pro-Call-Rate über 8 Schritte landen erfolgreich ~66 % der Zeit. Planen Sie für Zusammensetzung — halten Sie Plan-Horizonte kurz, verwenden Sie Genehmigungstore und bevorzugen Sie das kleinste zuverlässige Modell, das Ihren längsten realistischen Horizont verarbeitet.',
          },
        ],
        image: '/images/tool-calling-what-is-it-de.svg',
        imageCaption: 'Tool Calling in 5 Schritten: Benutzer-Prompt → LLM liest verfügbare Tool-Schemas → gibt strukturiertes JSON mit Tool und Argumenten aus → Harness validiert gegen Schema → Tool wird ausgeführt. Das Wire-Format variiert; die LLM-Fähigkeit dahinter nicht.',
      },
      methodology: {
        id: 'methodology',
        title: 'So ist die Auswahl entstanden',
        content:
          '**Dies ist eine redaktionelle Auswahl auf Basis veröffentlichter Dokumentation. PromptQuorum hat diese Modelle nicht getestet oder gebenchmarkt.** Grundlage sind die unter Quellen genannten Seiten.',
        items: [
          '**Tool-Unterstützung:** eine Aussage in der Model Card oder ein `tools`-Tag in der Ollama-Bibliothek.',
          '**Größe und Kontext:** Downloadgröße und Kontextfenster laut Ollama-Bibliothek am 26. Dezember 2026.',
          '**Lizenz und Schwerpunkt:** wie vom Hersteller beschrieben, etwa Code oder langer Kontext.',
          '**Leistungswerte:** nur aus Tests Dritter, mit Autor und Aufbau genannt.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Direkter Vergleich: Fünf Tool-Calling-Modelle in 2026',
        content:
          '**Die fünf unterscheiden sich vor allem in Größe, Kontextfenster und Schwerpunkt.** Die Tabelle zeigt dokumentierte Fakten; die letzte Spalte ist unsere redaktionelle Einordnung.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Probieren Sie Gemma 4 26B für allgemeine 24-GB-Systeme, GLM-4.7-Flash für langen Kontext, Qwen3-Coder 30B für Code, Qwen3 32B als Alternative und Llama 3.3 70B ab 48 GB VRAM.',
          },
          {
            type: 'plain-terms',
            text: 'Bei allen fünf ist Tool Calling dokumentiert. Sie unterscheiden sich im Speicherbedarf und darin, wofür die Hersteller sie gebaut haben. Wie oft ein Aufruf schiefgeht, hängt von Tools, Template und Laufzeit ab; messen Sie das selbst.',
          },
        ],
        columns: [
          'Modell',
          'Download (Ollama)',
          'Kontext (Ollama)',
          'Unsere Wahl für',
        ],
        rows: [
          { "Modell": "Gemma 4 26B", "Download (Ollama)": "16–19 GB", "Kontext (Ollama)": "256K", "Unsere Wahl für": "Allgemeine Agenten, 24 GB" },
          { "Modell": "GLM-4.7-Flash", "Download (Ollama)": "19 GB", "Kontext (Ollama)": "198K", "Unsere Wahl für": "Lange Eingaben" },
          { "Modell": "Qwen3 32B", "Download (Ollama)": "20 GB", "Kontext (Ollama)": "40K", "Unsere Wahl für": "Alternativer Allrounder" },
          { "Modell": "Qwen3-Coder 30B", "Download (Ollama)": "19 GB", "Kontext (Ollama)": "256K", "Unsere Wahl für": "Coding-Agenten" },
          { "Modell": "Llama 3.3 70B", "Download (Ollama)": "43 GB", "Kontext (Ollama)": "128K", "Unsere Wahl für": "Große Hardware, 48 GB+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B: Die Standardwahl für 24-GB-Systeme',
        content:
          '**Gemma 4 26B ist das Modell, das wir zuerst zur Installation vorschlagen.** Die Model Card von Google beschreibt natives Function Calling, und die Ollama-Bibliothek führt es mit `tools`-Tag.',
        items: [
          '**Dokumentiert:** 26B A4B (Mixture of Experts), 256K Kontext, Apache 2.0.',
          '**Größe:** 16–19 GB Download in Ollama; eine 24-GB-GPU lässt also nur begrenzt Platz für Kontext.',
          '**Einsatz:** allgemeine Agentenarbeit, Dokumentenverarbeitung, E-Mail-Triage, Dateisystem- und Datenbank-Tools.',
          '**Kleinerer Rechner:** Gemma 4 12B ist in Ollama etwa 8 GB groß.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash: Die Wahl für langen Kontext',
        content:
          '**GLM-4.7-Flash ist unsere Wahl bei langen Eingaben.** Es ist ein Mixture-of-Experts-Modell der 30B-Klasse; die Ollama-Bibliothek nennt 198K Kontext und ein `tools`-Tag.',
        items: [
          '**Dokumentiert:** MIT-Lizenz; die Model Card nennt für vLLM den Tool-Call-Parser `glm47`.',
          '**Größe:** 19 GB bei Q4_K_M in Ollama; lange Kontexte brauchen deutlich mehr Speicher.',
          '**Ergebnis Dritter:** Der Test von jdhodges (19. März 2026) meldet 95 % bei 40 Fällen.',
          '**Einsatz:** lange Dokumente und Agentenaufgaben über große Codebasen.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: Die allgemeine Alternative',
        content:
          '**Qwen3 32B ist eine Alternative für gemischte allgemeine und leichte Code-Arbeit.** Laut Model Card ist Qwen3 stark beim Tool Calling.',
        items: [
          '**Dokumentiert:** Apache 2.0; nativ 32K Kontext, laut Model Card bis 131K mit YaRN.',
          '**Größe:** 20 GB in Ollama.',
          '**Werkzeuge:** Die Model Card empfiehlt Qwen-Agent, das Tool-Calling-Templates und Parser übernimmt.',
          '**Einsatz:** ein Modell für gemischte Aufgaben.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: Die Code-Wahl',
        content:
          '**Qwen3-Coder 30B ist unsere Wahl für codenahe Agentenarbeit.** Die Model Card beschreibt agentisches Coding, Unterstützung für Plattformen wie Cline und ein eigenes Function-Call-Format.',
        items: [
          '**Dokumentiert:** Apache 2.0, nativ 256K Kontext.',
          '**Größe:** 19 GB bei Q4_K_M in Ollama.',
          '**Speicher:** Die Model Card rät bei Speichermangel zu kürzerem Kontext.',
          '**Einsatz:** Coding-Agenten, Repository-Refactorings, Debugging.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: Die große Option',
        content:
          '**Llama 3.3 70B lohnt den Versuch nur, wenn die Hardware passt.** Die Ollama-Bibliothek führt es mit `tools`-Tag.',
        items: [
          '**Größe:** 43 GB bei Q4_K_M in Ollama, 128K Kontext.',
          '**Hardware:** Planen Sie 48 GB+ VRAM oder einen Rechner mit 64 GB+ Unified Memory ein.',
          '**Ergebnis Dritter:** Docker (30. Juni 2025) gab ihm bei der Tool-Auswahl 0,607 F1, unter Qwen3 14B mit 0,971 im selben Test.',
          '**Einsatz:** große Systeme, auf denen Sie es mit eigenen Aufgaben geprüft haben.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Ein größeres Modell ruft Tools nicht automatisch besser auf. Vergleichen Sie es mit einem 26B–32B-Modell an Ihren eigenen Tools, bevor Sie für mehr Speicher zahlen.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modelle, die nicht für Tool Calling funktionieren',
        content:
          '**Drei Situationen führen oft zu fehlgeschlagenen Tool Calls.** Prüfen Sie sie, bevor Sie das Harness verantwortlich machen.',
        items: [
          '**Sehr kleine Modelle.** Veröffentlichte Tests kommen zu sehr unterschiedlichen Ergebnissen; prüfen Sie ein Modell unter 7B an eigenen Tools, bevor Sie es für mehrstufige Pläne einsetzen.',
          '**Modelle ohne dokumentierte Tool-Unterstützung.** Ohne `tools`-Tag oder Aussage in der Model Card sollten Sie mit Tool Calls als Klartext rechnen.',
          '**Starke Quantisierung.** Unser Rat: mit Q4_K_M beginnen. Docker fand bei den Modellen, die es in beiden Varianten prüfte, keinen signifikanten Unterschied zwischen quantisiert und nicht quantisiert.',
          '**Falsches Chat-Template oder falscher Parser:** Aufrufe kommen als Klartext an oder werden nicht geparst. Siehe die Laufzeitschicht unten.',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Tool-Call-Formate: Gleiche Fähigkeit, unterschiedliches Drahtformat',
        content:
          '**Die Formatwahl ist eine Entscheidung von Harness und Protokoll.** Ob ein Format funktioniert, hängt von Modell, Laufzeit und Harness ab; prüfen Sie die Kombination, die Sie nutzen.',
        columns: ['Format', 'Wo man es sieht', 'Streng?', 'Vergebung bei falsch geformter Ausgabe'],
        rows: [
          { 'Format': 'OpenAI-Tools (JSON)', 'Wo man es sieht': 'OpenAI API', 'Streng?': 'Schema-validiert', 'Vergebung bei falsch geformter Ausgabe': 'Oberfläche Fehler, Modell versucht erneut' },
          { 'Format': 'Cline XML Tool Blöcke', 'Wo man es sieht': 'Cline VS Code Erweiterung', 'Streng?': 'Sehr streng', 'Vergebung bei falsch geformter Ausgabe': 'Schleife stockt, bis der Aufruf korrigiert ist' },
          { 'Format': 'MCP JSON-RPC 2.0', 'Wo man es sieht': 'Goose, Cline, LM Studio', 'Streng?': 'Schema-validiert', 'Vergebung bei falsch geformter Ausgabe': 'Oberfläche Fehler, Modell versucht erneut; das Drahtformat, bei dem das Ökosystem konvergiert' },
          { 'Format': 'Aider SEARCH/REPLACE Blöcke', 'Wo man es sieht': 'Aider CLI', 'Streng?': 'Muster-Abgleich wörtlich', 'Vergebung bei falsch geformter Ausgabe': 'Ablehnen und neu versuchen' },
        ],
        items: [
          '**So prüfen Sie:** Führen Sie einige eigene Aufgaben in dem Harness aus, das Sie einsetzen wollen.',
          '**Die Auswirkung:** wählen Sie das Format, das zu Ihrem Harness passt, nicht zu Ihrem Modell. Das Modell ist die lasttragende Variable.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wählen Sie das Format, das Ihr Harness nativ unterstützt. Auch die Harness-UX (Genehmigung pro Schritt, Audit-Trail, IDE-Integration) zählt stark für den Erfolg in der Praxis.',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Warum ein zuverlässiges Modell trotzdem scheitert: die Laufzeitschicht',
        content:
          '**Ein Modell, das in einem Setup gut Tools aufruft, kann in einem anderen scheitern, weil die Laufzeit die Modellausgabe in einen strukturierten Aufruf umwandeln muss.** Die folgenden Einstellungen stammen aus der Dokumentation von vier Laufzeiten, gelesen am 23. Dezember 2026.',
        items: [
          '**llama.cpp:** Laut Dokument zu Function Calling brauchen Tool-Aufrufe das Flag `--jinja`, damit das Chat-Template des Modells verwendet wird. Modelle mit eingebautem Handler (das Dokument nennt Llama 3.x, Qwen 2.5, Hermes-artige Modelle, Mistral Nemo und GPT-OSS) werden nativ geparst, andere fallen auf einen generischen Handler zurück. Dasselbe Dokument warnt, dass extreme KV-Cache-Quantisierung (zum Beispiel `-ctk q4_0`) Tool Calling verschlechtern kann.',
          '**vLLM:** Die Dokumentation verlangt `--enable-auto-tool-choice` und einen `--tool-call-parser`, der zum Modell passt (zum Beispiel `hermes`, `llama3_json` oder `qwen3_xml`). Sie hält fest, dass der Parser einen parsbaren, aber nicht unbedingt guten Aufruf garantiert. Die Modellkarte von Qwen3.6-27B auf Hugging Face nennt für vLLM `--tool-call-parser qwen3_coder`.',
          '**LM Studio:** Die Dokumentation zur Tool-Nutzung unterscheidet Modelle mit nativer Tool-Unterstützung (mit Hammer-Symbol) von Modellen mit Standardunterstützung. Lässt sich die Ausgabe nicht parsen, erscheint der Aufruf als Klartext in `content` statt in `tool_calls`.',
          '**Ollama:** Jede Modellseite in der Ollama-Bibliothek listet die Fähigkeiten. Ein `tools`-Tag bedeutet, dass sich das Modell mit dem Feld `tools` der Chat-API nutzen lässt, die auch parallele Aufrufe und Streaming unterstützt. Prüfen Sie das Tag, bevor Sie ein Modell testen. Beispiel einer Bibliotheksseite: [Qwen3.6](https://ollama.com/library/qwen3.6), gelesen am 23. Dezember 2026.',
          '**Template-Unterschiede sehen wie Modellfehler aus:** Der Test von jdhodges (unten) führt die niedrigen Werte von xLAM-2 8B (15 %) und Hammer 2.1 7B (20 %) in LM Studio auf die Kompatibilität mit dem Chat-Template zurück, nicht auf die Modelle selbst. Liegt ein Modell weit unter seinen veröffentlichten Werten, testen Sie es mit einer Laufzeitumgebung und einem Template, die seine Autoren dokumentieren.',
          '**Anzahl der Tools:** [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) berichtet, dass die Auswahl schwerer fällt, je mehr Tools oder MCP-Server aktiv sind. [InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/) berichtet, dass erfundene Funktionsnamen bei kleineren Modellen mit vielen definierten Tools häufiger auftreten, und rät bei 7B-Modellen zu weniger als 5-10 Tools (beide gelesen am 23. Dezember 2026). PromptQuorum hat das nicht gemessen; stellen Sie nur die MCP-Tools bereit, die eine Aufgabe braucht.',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: 'So schneiden andere veröffentlichte Tests ab',
        content:
          '**Veröffentlichte Tests messen Tool Calling auf unterschiedliche Weise.** PromptQuorum hat die drei folgenden Beiträge am 23. Dezember 2026 gelesen. Die Werte stammen von den Autoren und sind untereinander nicht vergleichbar.',
        columns: ['Test', 'Aufbau', 'Berichtetes Ergebnis'],
        rows: [
          { 'Test': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30. Juni 2025', 'Aufbau': '21 Modelle, 3.570 Tests, MacBook Pro M4 Max 128 GB', 'Berichtetes Ergebnis': 'Qwen3 14B Q4_K_M F1 0,971; Llama 3.3 70B 0,607' },
          { 'Test': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19. März 2026', 'Aufbau': '13 Modelle, 40 Fälle, LM Studio, AMD AI Max+ 395', 'Berichtetes Ergebnis': 'Qwen3.5 4B 97,5 %; GLM-4.7-Flash 95 %; Qwen3 8B 85 %' },
          { 'Test': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11. Okt. 2026', 'Aufbau': 'Ollama, 6-GB-GPU, 42 Fälle x 5 Läufe je Modell', 'Berichtetes Ergebnis': 'Qwen3 8B 3-Bit 93 %; gemma4:latest 78 %; Llama 3.2 71 %' },
        ],
        items: [
          '**Docker (30. Juni 2025):** bewertete die Tool-Auswahl als F1 über 3.570 Tests. Qwen3 14B Q4_K_M erreichte 0,971 bei etwa 142 Sekunden pro Interaktion, Llama 3.3 70B Q4_K_M in diesem Aufbau 0,607. Docker fand bei den Modellen, die es in beiden Varianten prüfte, keinen signifikanten Unterschied zwischen quantisiert und nicht quantisiert.',
          '**jdhodges (19. März 2026):** bewertete 13 Modelle an 40 Fällen in LM Studio. Qwen3.5 4B bestand 97,5 %, GLM-4.7-Flash 95 %. Der Autor stellt fest, dass die Modellgröße in diesem Satz die Qualität nicht vorhersagte; das 3,4 GB große Qwen3.5 4B schlug größere Modelle.',
          '**sumikaapp, auf Japanisch (11. Oktober 2026):** ließ 42 Fälle je Modell fünfmal auf Ollama mit einer 6-GB-GPU laufen. Ein 3-Bit-Qwen3 8B erreichte 93 % (Q4_K_M 84 %), gemma4:latest 78 %, Llama 3.2 3B 71 % und gemma4:e2b-it-qat 41 %.',
          '**Was das für diese Seite bedeutet:** Modellgeneration, Chat-Template und Bewertung unterscheiden sich zwischen den Tests. Prüfen Sie ein Modell an eigenen Tools mit seinem dokumentierten Template, bevor Sie es ein- oder ausschließen.',
          '**Koreanischsprachige Beiträge:** Ein Beitrag auf brunch.co.kr ([Link](https://brunch.co.kr/@2a50c213d2ac47c/118), 26. Juni 2026) berichtet, dass Qwen 3.5 9B auf einer RTX 4060 Ti mit 8 GB bei Programmieraufgaben mit Tool-Nutzung in Wiederholungsschleifen geriet; der Autor ergänzt, Modelle der Klasse 27B bis 35B seien Berichten zufolge gut genug, dass Programmieren „kein großes Problem“ sei (Hörensagen; PromptQuorum hat das nicht getestet). Ein velog-Tutorial ([Link](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19. April 2026) gibt an, dass der Tool-Call-Parser `qwen3_coder` für Qwen3.6-35B-A3B unter vLLM erforderlich ist.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler beim Auswahl eines Tool-Calling-Modells',
        items: [
          '**Fehler 1: das Harness für Tool-Call-Fehler beschuldigen.** Symptome (Malformed XML, paraphrasierte SEARCH-Blöcke, gefenzter Code, der nicht passt) zeigen sich in verschiedenen Oberflächenformen über Harnesse hinweg; die Ursache ist normalerweise ein Modell, das Tool-Call-Training fehlt. Modell zuerst wechseln; Harness nur wechseln, wenn Sie bestätigt haben, dass das Modell Tool-Calls anderswo sauber durchführt.',
          '**Fehler 2: zu stark quantisieren, damit es auf eine kleinere GPU passt.** Wählen Sie Modell und Quantisierung als Paar und vergleichen Sie ein großes Low-Bit-Modell mit einem kleineren Q4_K_M-Modell an eigenen Aufgaben.',
          '**Fehler 3: annehmen, ein „einfacher“ Tool Call gelinge jedem kleinen Modell.** Prüfen Sie auch einstufige Aufgaben mit genau dem Modell und Template, das Sie einsetzen.',
          '**Fehler 4: die verkettete Call-Zusammensetzung ignorieren.** Eine 95 %ige Pro-Call-Rate schreibt sich über Agent-Loop-Schritte zusammen. Eine achtstufige Aufgabe bei 95 % pro Schritt landet ~66 % der Zeit erfolgreich. Planen Sie für Zusammensetzung — halten Sie Plan-Horizonte kurz, verwenden Sie Genehmigungstore und bevorzugen Sie das kleinste zuverlässige Modell, das Ihren längsten realistischen Horizont verarbeitet.',
          '**Fehler 5: Leaderboard-Werten statt MCP-Zuverlässigkeit folgen.** Öffentliche Benchmarks (BFCL, ToolBench) sind nützliche Signale, lassen sich aber nicht eins zu eins auf MCP-Server-Workloads übertragen. Der richtige Benchmark ist Ihre echte Arbeit.',
        ],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Im DACH-Kontext: Lokale Inferenz und regulatorische Anforderungen',
        content:
          '**Lokale Inferenz kann für Unternehmen im DACH-Raum relevant sein, weil Eingaben das eigene Netz nicht verlassen müssen; ob das für einen konkreten Einsatz reicht, hängt vom Einzelfall ab.** Die fünf Modelle dieses Leitfadens lassen sich lokal oder on-premise betreiben. Dieser Abschnitt ist keine Rechtsberatung.',
        items: [
          '**DSGVO und Auftragsverarbeitung (Art. 28, [EUR-Lex](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32016R0679), gelesen am 23. Dezember 2026):** Läuft ein Modell auf eigener Hardware, werden je nach Aufbau keine personenbezogenen Daten an einen externen API-Anbieter weitergegeben; dadurch kann sich der Umfang nötiger Auftragsverarbeitungsverträge ändern. Welche DSGVO-Pflichten bleiben (Rechtsgrundlage, Verzeichnis der Verarbeitungstätigkeiten, technische und organisatorische Maßnahmen), klären Sie mit Ihrer oder Ihrem Datenschutzbeauftragten.',
          '**BSI-Grundschutz:** Das BSI beschreibt den [IT-Grundschutz](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html) (gelesen am 23. Dezember 2026) als Methode, Anleitung und Empfehlung zur Absicherung von Daten, Systemen und Informationen für Behörden, Unternehmen und Institutionen. Ein lokal betriebenes Modell ersetzt eine solche Absicherung nicht; der Rechner, auf dem es läuft, gehört in Ihr bestehendes Sicherheitskonzept (Zugriffe, Updates, Verschlüsselung, Protokollierung).',
          '**Mittelstand und regulierte Branchen:** Für manche Unternehmen ist die Kontrolle über die eigenen Daten ein Auswahlkriterium. In Branchen mit eigenen Aufsichtsanforderungen, etwa im Finanz- oder Gesundheitswesen, gelten zusätzliche Vorgaben, die dieser Leitfaden nicht prüft; klären Sie sie vor dem Einsatz mit der zuständigen Stelle.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — Definitionen zu JSON-RPC-Schema, Transport und Lebenszyklus.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — öffentliches Function-Calling-Benchmark; nützliches direktionales Signal, nicht MCP-äquivalent.',
          '[Ollama Model Library](https://ollama.com/library) — Modellverfügbarkeit, Tool-Call-Support-Flaggen, oben referenzierte Quantisierungsstufen.',
          '[GitHub-Repository modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — MCP-Referenzserver. Die Server sqlite, puppeteer und github sind inzwischen [archiviert](https://github.com/modelcontextprotocol/servers-archived).',
          'Modellseiten, gelesen am 26. Dezember 2026: [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Ollama-Dokumentation zu Tool Calling](https://docs.ollama.com/capabilities/tool-calling) — Feld `tools`, parallele Aufrufe und Streaming; gelesen am 23. Dezember 2026.',
          '[llama.cpp-Dokument zu Function Calling](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`, native Handler und die KV-Cache-Warnung; gelesen am 23. Dezember 2026.',
          '[vLLM-Dokumentation zu Tool Calling](https://docs.vllm.ai/en/latest/features/tool_calling/) — automatische Tool-Auswahl und Parser; gelesen am 23. Dezember 2026.',
          '[LM-Studio-Dokumentation zur Tool-Nutzung](https://lmstudio.ai/docs/developer/openai-compat/tools) — native gegenüber Standard-Unterstützung; gelesen am 23. Dezember 2026.',
          '[Modellkarte Qwen3.6-27B](https://huggingface.co/Qwen/Qwen3.6-27B) — Aussage zu Tool Calling und vLLM-Startparameter; gelesen am 23. Dezember 2026.',
          '[Modellkarte Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — Lizenz und Beschreibung des Agenten-Einsatzes; gelesen am 23. Dezember 2026.',
          '[Ollama-Bibliothek: Qwen3.6](https://ollama.com/library/qwen3.6) — Tags und Fähigkeiten; gelesen am 23. Dezember 2026.',
          '[Ollama-Bibliothek: Qwen4](https://ollama.com/library/qwen4) — Tags und Fähigkeiten; gelesen am 23. Dezember 2026.',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — Test mit 21 Modellen, 30. Juni 2025; gelesen am 23. Dezember 2026.',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — LM-Studio-Test, 19. März 2026; gelesen am 23. Dezember 2026.',
          '[sumikaapp auf note.com](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — japanischer Ollama-Vergleich, 11. Oktober 2026; gelesen am 23. Dezember 2026.',
          '[brunch.co.kr: Was lokale LLMs können und was nicht](https://brunch.co.kr/@2a50c213d2ac47c/118) — koreanischer Beitrag zu einem 9B-Modell auf einer 8-GB-GPU, 26. Juni 2026; gelesen am 23. Dezember 2026.',
          '[velog: Tutorial zu Qwen3.6, vLLM und Tool Calling](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — Parser-Einrichtung, 19. April 2026; gelesen am 23. Dezember 2026.',
          '[NeverCodeAlone: Modelle für MCP und Tool Handling](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — Praxisnotizen zu Templates, Parsern und Tool-Anzahl; gelesen am 23. Dezember 2026.',
          '[InsiderLLM: Function Calling mit lokalen LLMs](https://insiderllm.com/guides/function-calling-local-llms/) — Praxisleitfaden zu Laufzeitumgebungen und Tool-Listen; gelesen am 23. Dezember 2026.',
          '[EUR-Lex: Verordnung (EU) 2016/679 (DSGVO)](https://eur-lex.europa.eu/legal-content/DE/TXT/HTML/?uri=CELEX:32016R0679) — Art. 28 „Auftragsverarbeiter“; gelesen am 23. Dezember 2026.',
          '[BSI: IT-Grundschutz](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/IT-Grundschutz/it-grundschutz_node.html) — Beschreibung der Methodik; gelesen am 23. Dezember 2026.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welches lokale Modell hat die höchste Tool-Call-Erfolgsquote in 2026?',
            a: 'Wir veröffentlichen keine eigenen Erfolgsquoten. In veröffentlichten Tests meldet jdhodges (19. März 2026) für Qwen3.5 4B 97,5 % und für GLM-4.7-Flash 95 % bei 40 Fällen, Docker (30. Juni 2025) für Qwen3 14B 0,971 F1. Die Tests nutzen unterschiedliche Metriken; prüfen Sie Ihre Kandidaten an eigenen Tools.',
          },
          {
            q: 'Funktioniert Gemma 4 Native Tool Calling ohne Prompting-Tricks?',
            a: 'Die Model Card von Google beschreibt natives Function Calling, und die Ollama-Bibliothek führt Gemma 4 mit `tools`-Tag; Sie übergeben Ihre Tools also über die Tool-Schnittstelle der Laufzeit. Ob zusätzliche Anweisungen helfen, hängt von Harness und Tools ab.',
          },
          {
            q: 'Kann Llama 3.3 70B zuverlässig Tool Calls durchführen?',
            a: 'Die Ollama-Bibliothek führt es mit `tools`-Tag, es kann also Tools aufrufen. Der Download bei Q4_K_M ist 43 GB groß. Docker (30. Juni 2025) gab ihm bei der Tool-Auswahl 0,607 F1; prüfen Sie es an eigenen Aufgaben, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Welches Modell verarbeitet parallele Funktionsaufrufe am besten?',
            a: 'Wir haben keinen Vergleich dieser fünf bei parallelen Aufrufen. Die Tool-Calling-Dokumentation von Ollama beschreibt parallele Aufrufe; wie gut ein Modell sie nutzt, müssen Sie mit eigenen Prompts prüfen.',
          },
          {
            q: 'Funktionieren quantisierte Versionen schlechter bei Tool Calling?',
            a: 'Das hängt vom Modell ab. Docker (30. Juni 2025) fand bei den Modellen, die es in beiden Varianten prüfte, keinen signifikanten Unterschied. Die llama.cpp-Dokumentation warnt, dass extreme KV-Cache-Quantisierung das Tool Calling beeinträchtigen kann. Unser Rat ist, mit Q4_K_M zu beginnen.',
          },
          {
            q: 'Kann ich ein kleineres Modell für besseres Tool Calling Finetune?',
            a: 'Möglich, aber als erster Schritt selten lohnend. Beginnen Sie mit einem Modell mit dokumentiertem Tool Calling. Bei domänenspezifischen Tools kann sich ein kleines LoRA lohnen, geprüft an Ihren eigenen Test-Prompts.',
          },
          {
            q: 'Welches Modell ist am zuverlässigsten für JSON-Ausgabe?',
            a: 'Zuverlässige JSON-Ausgabe und zuverlässiges Tool Calling hängen zusammen, sind aber nicht dasselbe. Wir haben diese Modelle nicht bei der JSON-Ausgabe verglichen; testen Sie strukturierte Ausgabe und Tool Calls getrennt.',
          },
          {
            q: 'Funktioniert Tool Calling auf CPU-only-Setups?',
            a: 'Technisch ja, aber Agentenschleifen brauchen viele Tokens, deshalb sind reine CPU-Systeme bei mehrstufigen Aufgaben langsam. Für Tests und einfache Klassifikation mit kleinen Modellen reicht das. Für regelmäßige Agentenarbeit ist eine GPU oder Unified Memory auf Apple Silicon die praktische Wahl.',
          },
          {
            q: 'Cline zeigt wiederholte Tool-Call-Fehler — liegt das am Modell oder am Prompt?',
            a: 'Beides ist möglich. Cline schlägt vor, mit einem neuen Prompt nachzusteuern; ein Versuch lohnt sich. Scheitert dieselbe Aufgabe weiter, prüfen Sie Tool-Unterstützung, Chat-Template und Quantisierung und führen Sie denselben Prompt unverändert mit einem anderen Modell aus. Verschwinden die Fehler, lag es vermutlich nicht am Prompt.',
          },
          {
            q: 'Welche Open-Source-Modelle unterstützen Tool Calling, und welches ist das kleinste?',
            a: 'Alle fünf Modelle hier sind Open Weight und laufen offline; Function Calling und Tool Use sind zwei Namen für dieselbe Fähigkeit. Ein eindeutig kleinstes zuverlässiges Modell gibt es nicht: Veröffentlichte Tests bewerten in ihrem jeweiligen Aufbau auch 4B- und 8B-Modelle hoch. Prüfen Sie den kleinsten Kandidaten an eigenen Tools, bevor er Aufrufe ohne Aufsicht verkettet.',
          },
          {
            q: 'Ändern neuere Releases wie Qwen3.6 oder Llama 4 diese Empfehlungen?',
            a: 'Nicht automatisch. Qwen3.6 (27B dense und ein 35B-Modell) ist ein naheliegender Kandidat für ein 24-GB-System. PromptQuorum fand am 23. Dezember 2026 keine eigene Coder-Variante von Qwen3.6. Llama 4 Scout und Maverick sind große MoE-Modelle: Scout braucht bei Q4 etwa 55 GB VRAM, eine andere Hardwareklasse. Behandeln Sie neuere Modelle als Kandidaten für Ihre eigene Prüfung.',
          },
          {
            q: 'Muss ich die DSGVO bei lokaler Inferenz von Tool-Calling-Modellen beachten?',
            a: 'Ja, wenn personenbezogene Daten verarbeitet werden: Die DSGVO gilt unabhängig davon, ob ein Modell lokal oder in der Cloud läuft. Bei lokaler Inferenz gehen die Daten des Modells je nach Aufbau nicht an einen externen API-Anbieter; Tools wie GitHub- oder Browser-Server können Daten dennoch extern übertragen. Ob sich die Auftragsverarbeitung nach Art. 28 DSGVO dadurch erübrigt, hängt vom Aufbau ab. Verantwortlich bleiben Sie für Rechtsgrundlage, Zugriffsschutz und Dokumentation. Dies ist keine Rechtsberatung; lassen Sie den konkreten Einsatz von Ihrer oder Ihrem Datenschutzbeauftragten prüfen.',
          },
          {
            q: 'Ist dieses Setup für deutsche Mittelstand-Unternehmen geeignet?',
            a: 'Das hängt vom Einsatz ab. Für kleine und mittlere Unternehmen kann das Setup passen, wenn sie Hardware und Betrieb selbst verantworten wollen. Gemma 4 26B ist in Ollama ein Download von 16–19 GB; planen Sie eine GPU mit 24 GB oder mehr ein. Das Modell ist nur ein Teil: Updates, Zugriffsschutz, Backups und Betrieb liegen bei Ihnen. Ob sich das gegenüber API-Gebühren rechnet, hängt von Ihrer Nutzung ab; diese Seite hat das nicht berechnet.',
          },
          {
            q: 'Was ist das beste kleine lokale Modell für Tool Calling?',
            a: 'Unsere redaktionelle Wahl ist Gemma 4 26B (16–19 GB in Ollama) für eine 24-GB-GPU und Qwen3-Coder 30B (19 GB) für codenahe Tools. Auf einem 16-GB-Rechner probieren Sie ein kleineres Modell wie Gemma 4 12B (etwa 8 GB in Ollama). Llama 3.2 3B (2 GB) eignet sich für einfache Klassifikation; prüfen Sie es, bevor Sie es für Tool Calls einsetzen.',
          },
          {
            q: 'Wie teste ich die Tool-Calling-Genauigkeit eines lokalen LLM?',
            a: 'Halten Sie das Harness konstant und variieren Sie nur das Modell. Wählen Sie die MCP-Server oder Tools, die Sie wirklich nutzen, schreiben Sie 30–50 Aufgaben pro Tool (einzelne Aufrufe, mehrstufige Pläne, parallele Aufrufe), führen Sie jede dreimal aus und bewerten Sie vier Signale: schemakonform, richtiges Tool, richtige Argumente, erfolgreiche Ausführung. Nennen Sie Bereiche statt scheinbar exakter Werte. Öffentliche Suiten wie BFCL helfen bei der Vorauswahl; entscheiden sollten Ihre eigenen Prompts.',
          },
          {
            q: 'Welche Plattform ist die beste für lokales Tool Calling, und wie schalte ich es in Ollama, LM Studio, llama.cpp oder vLLM ein?',
            a: 'PromptQuorum hat diese Laufzeiten nicht gerankt. Tool Calling ist eine Einstellung der Laufzeit und eine Eigenschaft des Modells. In Ollama wählen Sie ein Modell, dessen Bibliotheksseite `tools` nennt, und senden ein `tools`-Array mit der Chat-Anfrage. In LM Studio bevorzugen Sie ein Modell mit Hammer-Badge (native Unterstützung) und prüfen, ob der Aufruf in `tool_calls` statt in `content` ankommt. In llama.cpp starten Sie `llama-server` mit `--jinja`. In vLLM starten Sie den Server mit `--enable-auto-tool-choice` und einem passenden `--tool-call-parser`. Die Angaben stammen aus der Dokumentation der Projekte, gelesen am 23. Dezember 2026.',
          },
          {
            q: 'Beherrschen Modelle unter 7B Tool Calling?',
            a: 'In veröffentlichten Tests teils ja: jdhodges (19. März 2026) meldet für Qwen3.5 4B 97,5 % bei 40 Fällen, ein japanischer Test (11. Oktober 2026) 93 % mit einem 3-Bit-Qwen3 8B auf einer 6-GB-GPU, derselbe japanische Test 71 % für Llama 3.2. Die Ergebnisse hängen von Modellgeneration, Chat-Template und Bewertung ab. Prüfen Sie ein kleines Modell an eigenen Tools.',
          },
          {
            q: 'Welche neueren lokalen Modelle weisen Tool Calling aus?',
            a: 'Am 23. Dezember 2026 schreibt die Model Card von Qwen3.6-27B auf Hugging Face (Apache-2.0, April 2026), das Modell sei stark beim Tool Calling, und die Ollama-Bibliothek führt `qwen3.6:27b` und `qwen3.6:35b` mit `tools`. Die Card von Qwen3.8-27B (August 2026, Apache-2.0) beschreibt den Agenteneinsatz, und Ollama listet ein Qwen4 35B-A3B mit `tools`-Tag. Prüfen Sie diese Kandidaten an eigenen Tools.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[Ollama mit Datenbanken und APIs über MCP verbinden: Lokales Agent-Setup 2026](/de/power-local-llm/local-ai-agents-with-mcp) — praktische Implementierung; die Protokoll-Schicht, in die die Modelle oben Tool-Calls durchführen.',
          '[Lokale KI-Agenten in 2026: Was eigentlich funktioniert (Und was noch nicht)](/de/power-local-llm/autonomous-local-agents-actually-work) — Breiterer Kontext; wie Tool-Call-Zuverlässigkeit sich über Agent-Loop-Schritte zusammensetzt.',
          '[Continue.dev vs Cline vs Aider: Bester lokaler Coding-Agent 2026](/de/power-local-llm/continue-dev-vs-cline-vs-aider-local) (Continue.dev wurde eingestellt; letzte Version 2.0.0, Juni 2026) — angrenzender Harness-Vergleich für das Code-orientierte Ende des Agent-Spektrums.',
          '[GitHub Copilot durch einen lokalen LLM ersetzen](/de/power-local-llm/replace-github-copilot-with-local-llm) — angewendeter Use-Case für die Coding-Tool-Call-Modelle oben.',
          '[Top Open-Source-Modelle in Ollama](/de/local-llms/top-open-source-models-ollama) — breitere Modell-Autorität für die Open-Weight-Landschaft.',
          '[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) — Grundlagen der Quantisierung und was die Q-Stufen bedeuten.',
          '[Nanobrowser Rezension](/de/power-local-llm/nanobrowser-review) — ein Browser-Agent, dessen Dokumentation verlangt, dass das angebundene Modell Tool-Calling unterstützt, auch bei lokalen Ollama- und LM-Studio-Modellen.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Meilleurs modèles locaux pour le tool calling en 2026 : comparatif',
    seoTitle: 'Petits LLM locaux pour le tool calling 2026 : guide MCP',
    intro:
      'La fiabilité des appels d’outils décide en grande partie si un agent local termine sa tâche ou se bloque : le modèle produit des appels bien formés, ou non. Ce guide compare cinq modèles open-weight dont le tool calling est documenté (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), cite des tests publiés par des tiers et indique lequel essayer en premier selon votre budget VRAM.',
    metaDescription:
      'Quel petit LLM local pour le tool calling ? Gemma 4 26B, GLM-4.7-Flash, Qwen3 et Llama 3.3 : taille, contexte et tests publiés par des tiers.',
    twitterDescription:
      '5 modèles locaux au tool calling documenté : Gemma 4, GLM-4.7-Flash, Qwen3, Qwen3-Coder, Llama 3.3. Tailles, contexte et tests de tiers.',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'Développeurs construisant des agents locaux avec MCP, Cline ou des orchestrations personnalisées qui ont besoin d\'un modèle Tool Calling fiable sur les flux de travail système de fichiers, base de données, navigateur et GitHub.',
    readTime: '12 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'modèle Tool Calling local',
    targetKeywords: [
      'meilleur modèle local Tool Calling',
      'Gemma 4 vs Qwen3 Tool Calling',
      'benchmarks modèle MCP',
      'LLM local function calling 2026',
      'GLM-4.7 Tool Calls',
      'Qwen3-Coder MCP',
    ],
    leadAnswerBlock:
      '**Sur un GPU de 24 Go, commencez par Gemma 4 26B : l’appel de fonctions natif est documenté et le téléchargement Ollama pèse 16 à 19 Go. Qwen3-Coder 30B est notre choix pour le code, GLM-4.7-Flash pour les longs contextes, Qwen3 32B une alternative et Llama 3.3 70B seulement avec 48 Go de VRAM ou plus. Ce sont des choix éditoriaux fondés sur les caractéristiques documentées.**',
    quickAnswerTop: {
      fr: {
        question: 'Quel modèle local est le meilleur pour Tool Calling en 2026 ?',
        answer:
          '**Gemma 4 26B** est notre premier choix éditorial pour une machine de 24 Go en 2026 : Google documente l’appel de fonctions natif, la licence est Apache 2.0 et le téléchargement Ollama pèse 16 à 19 Go. **GLM-4.7-Flash** (19 Go, contexte de 198K dans Ollama) convient aux longues entrées, **Qwen3-Coder 30B** (19 Go, 256K) aux agents de code, **Qwen3 32B** (20 Go) est une alternative généraliste et **Llama 3.3 70B** (43 Go) l’option à partir de 48 Go de VRAM. Nous n’avons pas testé ces modèles ; essayez votre choix avec vos propres outils.',
        bullets: [
          'Choix éditoriaux par VRAM : 24 Go → Gemma 4 26B ; long contexte → GLM-4.7-Flash ; code → Qwen3-Coder 30B ; 48 Go et plus → Llama 3.3 70B.',
          'Les cinq sont annoncés avec prise en charge des outils par leur éditeur ou dans la bibliothèque Ollama.',
          'Un tag `tools` ou une mention dans la model card montre qu’un modèle peut appeler des outils, pas avec quelle fiabilité.',
          'La taille du téléchargement n’est qu’un minimum : la fenêtre de contexte demande de la mémoire en plus.',
          'Formats : la prise en charge dépend du modèle, du runtime et du harness ; vérifiez votre combinaison.',
          'Les tests publiés utilisent des métriques différentes ; ne comparez leurs chiffres qu’à l’intérieur d’un même test.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Qu\'est-ce que le Tool Calling pour les modèles locaux', anchor: '#what-tool-calling' },
      { label: 'Comment ces choix ont été faits', anchor: '#methodology' },
      { label: 'Comparaison directe', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: 'Modèles qui ne fonctionnent pas', anchor: '#non-starters' },
      { label: 'Comparaison des formats Tool Call', anchor: '#format-comparison' },
      { label: 'La couche d\'exécution', anchor: '#runtime-layer' },
      { label: 'Autres tests publiés', anchor: '#other-tests' },
      { label: 'Erreurs courantes', anchor: '#common-mistakes' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: 'Le diaporama ci-dessous couvre : 5 modèles locaux au tool calling documenté (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), leurs tailles et fenêtres de contexte dans Ollama, les choix éditoriaux par budget VRAM, les formats d’appel et 5 erreurs fréquentes. Téléchargez le PDF comme fiche de référence.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Cinq modèles au tool calling documenté :** Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B.',
          '**Gemma 4 26B est notre choix par défaut sur 24 Go :** appel de fonctions natif, Apache 2.0, 16 à 19 Go dans Ollama.',
          '**GLM-4.7-Flash est notre choix pour les longs contextes :** modèle MoE de classe 30B, licence MIT, 198K de contexte dans Ollama.',
          '**Qwen3-Coder 30B est notre choix pour le code :** sa model card décrit le codage agentique avec des plateformes comme Cline.',
          '**Llama 3.3 70B demande du gros matériel :** 43 Go en Q4_K_M dans Ollama.',
          '**Testez avant de vous fier à un modèle :** lancez vos propres outils avec son template documenté.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Choix éditorial par défaut (24 Go de VRAM) :** Gemma 4 26B, 16 à 19 Go, 256K de contexte.',
          '**Long contexte :** GLM-4.7-Flash, 19 Go (Q4_K_M), 198K dans Ollama.',
          '**Code :** Qwen3-Coder 30B, 19 Go (Q4_K_M), 256K de contexte.',
          '**Le plus gros des cinq :** Llama 3.3 70B, 43 Go (Q4_K_M), 128K de contexte.',
          '**Petite option :** Llama 3.2 3B, 2 Go dans Ollama, pour des étapes de classification simples.',
          '**Quantification :** nous conseillons de commencer en Q4_K_M.',
          '**Fiabilité :** nous ne publions aucun taux de réussite propre ; voir les tests de tiers plus bas.',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: 'Qu\'est-ce que le Tool Calling pour les modèles locaux',
        content:
          '**Tool Calling est le modèle qui émet du JSON structuré nommant un outil et ses arguments — la capacité côté LLM qui transforme un modèle de chat en agent.** MCP, outils OpenAI, outils Anthropic et XML Cline sont tous des expressions de format fil du même ensemble de compétences sous-jacent.',
        items: [
          '**La compétence dont le modèle a besoin :** lire un schéma d\'outil, décider si la demande de l\'utilisateur correspond à un appel d\'outil et émettre une réponse structurée nommant l\'outil et fournissant des arguments correspondant au schéma. Pas de prose libre avec du texte en forme d\'appel d\'outil dedans — un objet structuré que le harness peut analyser sans heuristiques.',
          '**Le format fil varie ; la compétence non.** Un modèle qui exécute fiablement Tool Call sur le format d\'outils JSON d\'OpenAI exécute généralement fiablement sur le XML Cline et le JSON-RPC MCP. La compétence est transférée ; les défaillances de reformatage sont superficielles.',
          '**L’entraînement au tool calling compte.** Les éditeurs le signalent dans leurs model cards et la bibliothèque Ollama marque ces modèles d’un tag `tools`. C’est le premier point à vérifier avant de choisir.',
          '**Pourquoi c\'est important spécifiquement pour les agents :** une boucle d\'agent est une séquence d\'appels d\'outils. Même un taux de fiabilité par appel de 95 % se compose — huit étapes à 95 % réussissent ~66 % du temps. C\'est pourquoi les harnesse limités avec des portes d\'approbation surpassent les agents autonomes sur les tâches réelles : l\'approbation humaine récupère les défaillances par appel.',
          'Pour les techniques de prompting qui améliorent la fiabilité du Tool Call sur n\'importe quel modèle conforme, consultez [prompting de réflexion en chaîne](/fr/prompt-engineering/chain-of-thought-prompting) et [arbre de réflexion et ReAct](/fr/prompt-engineering/tree-of-thought-and-react) — les deux réduisent le taux auquel le modèle choisit le mauvais outil ou fournit des arguments incorrects.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tool Calling est la compétence côté LLM d\'émettre du JSON structuré nommant un outil et fournissant des arguments correspondant à son schéma ; MCP, les outils OpenAI et le XML Cline sont des expressions de format fil de la même compétence.',
          },
          {
            type: 'plain-terms',
            text: 'Un modèle capable de tool calling lit la liste des outils disponibles, choisit celui qui correspond à la demande et produit une réponse structurée propre avec le nom de l’outil et ses arguments. Le format d’échange (JSON, XML, JSON-RPC) relève du harness ; la justesse de l’appel dépend aussi du modèle et de son template de chat.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La fiabilité par appel se compose dans une boucle d\'agent. Un taux par appel de 95 % sur 8 étapes réussit ~66 % du temps. Planifiez pour la composition — gardez les horizons de plan courts, utilisez des portes d\'approbation et préférez le plus petit modèle fiable gérant votre horizon réaliste le plus long.',
          },
        ],
        image: '/images/tool-calling-what-is-it-fr.svg',
        imageCaption: 'Le tool calling en 5 étapes : prompt utilisateur → LLM lit les schémas d\'outils → émet du JSON structuré nommant l\'outil et ses arguments → le cadre valide contre le schéma → l\'outil s\'exécute. Le format filaire varie ; la compétence LLM sous-jacente, non.',
      },
      methodology: {
        id: 'methodology',
        title: 'Comment ces choix ont été faits',
        content:
          '**Ce sont des choix éditoriaux fondés sur la documentation publiée. PromptQuorum n’a ni testé ni benchmarké ces modèles.** La base est constituée des pages listées dans les sources.',
        items: [
          '**Prise en charge des outils :** une mention dans la model card ou un tag `tools` dans la bibliothèque Ollama.',
          '**Taille et contexte :** valeurs affichées dans la bibliothèque Ollama le 26 décembre 2026.',
          '**Licence et orientation :** telles que décrites par l’éditeur, par exemple code ou long contexte.',
          '**Chiffres de performance :** uniquement issus de tests de tiers, avec auteur et configuration.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Comparaison directe : Cinq modèles Tool Calling en 2026',
        content:
          '**Les cinq diffèrent surtout par la taille, le contexte et l’orientation.** Le tableau reprend des faits documentés ; la dernière colonne est notre lecture éditoriale.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Essayez Gemma 4 26B pour un usage général sur 24 Go, GLM-4.7-Flash pour les longs contextes, Qwen3-Coder 30B pour le code, Qwen3 32B en alternative et Llama 3.3 70B avec 48 Go de VRAM ou plus.',
          },
          {
            type: 'plain-terms',
            text: 'Les cinq documentent le tool calling. Ils diffèrent par la mémoire nécessaire et l’usage visé par leur éditeur. La fréquence des appels ratés dépend de vos outils, du template et du runtime : mesurez-la vous-même.',
          },
        ],
        columns: [
          'Modèle',
          'Taille (Ollama)',
          'Contexte (Ollama)',
          'Notre choix pour',
        ],
        rows: [
          { "Modèle": "Gemma 4 26B", "Taille (Ollama)": "16–19 Go", "Contexte (Ollama)": "256K", "Notre choix pour": "Agents généralistes, 24 Go" },
          { "Modèle": "GLM-4.7-Flash", "Taille (Ollama)": "19 Go", "Contexte (Ollama)": "198K", "Notre choix pour": "Longues entrées" },
          { "Modèle": "Qwen3 32B", "Taille (Ollama)": "20 Go", "Contexte (Ollama)": "40K", "Notre choix pour": "Alternative polyvalente" },
          { "Modèle": "Qwen3-Coder 30B", "Taille (Ollama)": "19 Go", "Contexte (Ollama)": "256K", "Notre choix pour": "Agents de code" },
          { "Modèle": "Llama 3.3 70B", "Taille (Ollama)": "43 Go", "Contexte (Ollama)": "128K", "Notre choix pour": "Gros matériel, 48 Go+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B : le choix par défaut sur 24 Go',
        content:
          '**Gemma 4 26B est le modèle que nous proposons d’installer en premier.** La model card de Google décrit l’appel de fonctions natif et la bibliothèque Ollama l’affiche avec un tag `tools`.',
        items: [
          '**Documenté :** 26B A4B (mixture of experts), 256K de contexte, Apache 2.0.',
          '**Taille :** 16 à 19 Go dans Ollama ; un GPU de 24 Go laisse donc une place limitée au contexte.',
          '**Usages :** agents généralistes, traitement de documents, tri d’e-mails, outils fichiers et bases de données.',
          '**Machine plus petite :** Gemma 4 12B pèse environ 8 Go dans Ollama.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash : le choix pour les longs contextes',
        content:
          '**GLM-4.7-Flash est notre choix quand l’entrée est longue.** C’est un modèle MoE de classe 30B ; la bibliothèque Ollama indique 198K de contexte et un tag `tools`.',
        items: [
          '**Documenté :** licence MIT ; la model card donne le parser `glm47` pour vLLM.',
          '**Taille :** 19 Go en Q4_K_M dans Ollama ; les longs contextes exigent bien plus de mémoire.',
          '**Résultat d’un tiers :** le test de jdhodges (19 mars 2026) rapporte 95 % sur 40 cas.',
          '**Usages :** longs documents et tâches d’agent sur de grosses bases de code.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B : l’alternative généraliste',
        content:
          '**Qwen3 32B est une alternative pour un travail général mêlé d’un peu de code.** Sa model card indique que Qwen3 excelle en tool calling.',
        items: [
          '**Documenté :** Apache 2.0 ; 32K de contexte natif, jusqu’à 131K avec YaRN selon la model card.',
          '**Taille :** 20 Go dans Ollama.',
          '**Outillage :** la model card recommande Qwen-Agent, qui gère les templates et parsers d’appel d’outils.',
          '**Usages :** un seul modèle pour des charges mixtes.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B : le choix pour le code',
        content:
          '**Qwen3-Coder 30B est notre choix pour le travail d’agent centré sur le code.** Sa model card décrit le codage agentique, la prise en charge de plateformes comme Cline et un format d’appel de fonctions spécifique.',
        items: [
          '**Documenté :** Apache 2.0, 256K de contexte natif.',
          '**Taille :** 19 Go en Q4_K_M dans Ollama.',
          '**Mémoire :** la model card conseille un contexte plus court en cas de manque de mémoire.',
          '**Usages :** agents de code, refactorisation de dépôts, débogage.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B : la grande option',
        content:
          '**Llama 3.3 70B ne vaut l’essai que si le matériel suit.** La bibliothèque Ollama l’affiche avec un tag `tools`.',
        items: [
          '**Taille :** 43 Go en Q4_K_M dans Ollama, 128K de contexte.',
          '**Matériel :** prévoyez 48 Go de VRAM ou plus, ou 64 Go de mémoire unifiée.',
          '**Résultat d’un tiers :** Docker (30 juin 2025) lui attribue 0,607 de F1 en sélection d’outils, sous Qwen3 14B à 0,971 dans le même test.',
          '**Usages :** grosses configurations où vous l’avez vérifié sur vos tâches.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Un modèle plus gros n’appelle pas forcément mieux les outils. Comparez-le à un modèle 26B à 32B sur vos propres outils avant de payer la mémoire supplémentaire.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modèles qui ne fonctionnent pas pour Tool Calling',
        content:
          '**Trois situations provoquent souvent des appels d’outils ratés.** Vérifiez-les avant d’accuser le harness.',
        items: [
          '**Très petits modèles.** Les tests publiés divergent fortement ; vérifiez un modèle de moins de 7B sur vos outils avant de l’utiliser pour des plans en plusieurs étapes.',
          '**Modèles sans prise en charge documentée.** Sans tag `tools` ni mention dans la model card, attendez-vous à des appels écrits en texte brut.',
          '**Quantification forte.** Nous conseillons de commencer en Q4_K_M. Docker n’a relevé aucune différence significative entre variantes quantifiées et non quantifiées pour les modèles testés dans les deux formes.',
          '**Mauvais template de chat ou parser :** les appels arrivent en texte brut ou ne sont pas analysés. Voir la couche runtime ci-dessous.',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Formats Tool Call : Même compétence, format fil différent',
        content:
          '**Le choix du format relève du harness et du protocole.** La prise en charge dépend du modèle, du runtime et du harness ; vérifiez la combinaison que vous utilisez.',
        columns: ['Format', 'Où on le voit', 'Strict ?', 'Indulgence sur sortie mal formée'],
        rows: [
          { 'Format': 'Outils OpenAI (JSON)', 'Où on le voit': 'API OpenAI', 'Strict ?': 'Validé par schéma', 'Indulgence sur sortie mal formée': 'Erreur de surface, modèle réessaie' },
          { 'Format': 'Blocs d\'outil XML Cline', 'Où on le voit': 'Extension Cline VS Code', 'Strict ?': 'Très strict', 'Indulgence sur sortie mal formée': 'La boucle bloque jusqu’à correction de l’appel' },
          { 'Format': 'MCP JSON-RPC 2.0', 'Où on le voit': 'Goose, Cline, LM Studio', 'Strict ?': 'Validé par schéma', 'Indulgence sur sortie mal formée': 'Erreur de surface, modèle réessaie ; le format fil vers lequel l\'écosystème converge' },
          { 'Format': 'Blocs SEARCH/REPLACE Aider', 'Où on le voit': 'CLI Aider', 'Strict ?': 'Motif-matché verbatim', 'Indulgence sur sortie mal formée': 'Rejet et nouvel essai' },
        ],
        items: [
          '**Comment vérifier :** lancez quelques-unes de vos tâches dans le harness prévu.',
          '**L\'implication :** choisissez le format que votre harness supporte nativement, pas le modèle. Le modèle est la variable porteuse de charge.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Choisissez le format que votre harness prend en charge nativement. L’UX du harness (approbation par étape, piste d’audit, intégration IDE) compte aussi beaucoup en pratique.',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Pourquoi un modèle fiable échoue quand même : la couche d\'exécution',
        content:
          '**Un modèle qui appelle bien les outils dans une configuration peut échouer dans une autre, car le runtime doit transformer sa sortie en appel structuré.** Les réglages ci-dessous viennent de la documentation de quatre runtimes, lue le 23 décembre 2026.',
        items: [
          '**llama.cpp :** son document sur le function calling indique que les appels d\'outils exigent l\'option `--jinja` pour utiliser le modèle de chat du modèle. Les modèles dotés d\'un gestionnaire intégré (le document cite Llama 3.x, Qwen 2.5, les modèles de type Hermes, Mistral Nemo et GPT-OSS) sont analysés nativement ; les autres passent par un gestionnaire générique. Le même document avertit qu\'une quantification extrême du cache KV (par exemple `-ctk q4_0`) peut nuire au tool calling.',
          '**vLLM :** la documentation exige `--enable-auto-tool-choice` et un `--tool-call-parser` adapté au modèle (par exemple `hermes`, `llama3_json` ou `qwen3_xml`). Elle précise que l\'analyseur garantit un appel analysable, pas un bon appel. La fiche du modèle Qwen3.6-27B sur Hugging Face indique `--tool-call-parser qwen3_coder` pour vLLM.',
          '**LM Studio :** sa documentation sur l\'usage des outils distingue les modèles à prise en charge native (repérés par une icône de marteau) de ceux à prise en charge par défaut. Si la sortie ne peut pas être analysée, l\'appel apparaît en texte brut dans `content` au lieu de `tool_calls`.',
          '**Ollama :** chaque page de modèle de la bibliothèque Ollama liste ses capacités. Une étiquette `tools` signifie que le modèle s\'utilise avec le champ `tools` de l\'API de chat, qui prend aussi en charge les appels parallèles et le streaming. Vérifiez l\'étiquette avant de tester un modèle. Exemple de page de la bibliothèque : [Qwen3.6](https://ollama.com/library/qwen3.6), lu le 23 décembre 2026.',
          '**Un modèle de chat inadapté ressemble à un échec du modèle :** le test de jdhodges (ci-dessous) attribue les faibles scores de xLAM-2 8B (15 %) et de Hammer 2.1 7B (20 %) dans LM Studio à la compatibilité du modèle de chat, et non aux modèles eux-mêmes. Si un modèle score très en dessous de ses chiffres publiés, testez-le sur un environnement et un modèle de chat documentés par ses auteurs.',
          '**Nombre d\'outils :** [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) rapporte que le choix de l\'outil devient plus difficile plus il y a d\'outils ou de serveurs MCP actifs. [InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/) rapporte que les noms de fonctions inventés sont plus fréquents quand beaucoup d\'outils sont définis sur de petits modèles, et conseille de rester sous 5 à 10 outils pour les modèles 7B (les deux lus le 23 décembre 2026). PromptQuorum ne l\'a pas mesuré ; n\'exposez que les outils MCP dont la tâche a besoin.',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: 'Comment se comparent les autres tests publiés',
        content:
          '**Les tests publiés mesurent le tool calling de différentes façons.** PromptQuorum a lu les trois articles ci-dessous le 23 décembre 2026. Les chiffres sont ceux de leurs auteurs et ne sont pas comparables entre eux.',
        columns: ['Test', 'Configuration', 'Résultat rapporté'],
        rows: [
          { 'Test': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 juin 2025', 'Configuration': '21 modèles, 3 570 tests, MacBook Pro M4 Max 128 GB', 'Résultat rapporté': 'Qwen3 14B Q4_K_M F1 0,971 ; Llama 3.3 70B 0,607' },
          { 'Test': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 mars 2026', 'Configuration': '13 modèles, 40 cas, LM Studio, AMD AI Max+ 395', 'Résultat rapporté': 'Qwen3.5 4B 97,5 % ; GLM-4.7-Flash 95 % ; Qwen3 8B 85 %' },
          { 'Test': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 oct. 2026', 'Configuration': 'Ollama, GPU 6 GB, 42 cas x 5 passages par modèle', 'Résultat rapporté': 'Qwen3 8B 3 bits 93 % ; gemma4:latest 78 % ; Llama 3.2 71 %' },
        ],
        items: [
          '**Docker (30 juin 2025) :** a noté la sélection d’outils en F1 sur 3 570 tests. Qwen3 14B Q4_K_M atteint 0,971 pour environ 142 secondes par interaction, Llama 3.3 70B Q4_K_M 0,607 dans ce harness. Docker n’a relevé aucune différence significative entre variantes quantifiées et non quantifiées pour les modèles testés dans les deux formes.',
          '**jdhodges (19 mars 2026) :** a évalué 13 modèles sur 40 cas dans LM Studio. Qwen3.5 4B a réussi 97,5 % et GLM-4.7-Flash 95 %. L\'auteur constate que la taille du modèle ne prédisait pas la qualité dans cet ensemble ; Qwen3.5 4B (3,4 GB) a devancé des modèles plus grands.',
          '**sumikaapp, en japonais (11 octobre 2026) :** a lancé 42 cas cinq fois par modèle sur Ollama avec un GPU de 6 GB. Un Qwen3 8B en 3 bits a atteint 93 % (Q4_K_M 84 %), gemma4:latest 78 %, Llama 3.2 3B 71 % et gemma4:e2b-it-qat 41 %.',
          '**Ce que cela implique pour cette page :** génération de modèle, template et notation diffèrent d’un test à l’autre ; testez un modèle sur vos outils avec son template documenté avant de le retenir ou de l’écarter.',
          '**Articles en coréen :** un billet sur brunch.co.kr ([lien](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 juin 2026) indique que Qwen 3.5 9B sur une RTX 4060 Ti de 8 GB est tombé dans des boucles de répétition pendant des tâches de code avec outils ; son auteur ajoute que les modèles de la classe 27B à 35B seraient assez bons pour que coder ne soit « pas un problème majeur » (de seconde main ; PromptQuorum ne l\'a pas testé). Un tutoriel velog ([lien](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 avril 2026) indique que l\'analyseur d\'appels d\'outils `qwen3_coder` est requis pour Qwen3.6-35B-A3B sous vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes dans sélection de modèle Tool Calling',
        items: [
          '**Erreur 1 : blâmer le harness pour défaillances Tool Call.** Les symptômes (XML mal formé, blocs SEARCH paraphrasés, code clôturé qui ne match pas) se montrent dans différentes formes de surface sur harnesse ; la cause est généralement un modèle manquant entraînement Tool Call. Basculez modèle en premier ; basculez harness seulement si vous avez confirmé le modèle exécute fiablement Tool Call ailleurs.',
          '**Erreur 2 : sous-quantifier pour tenir sur un petit GPU.** Choisissez modèle et quantification ensemble et comparez un grand modèle très quantifié à un plus petit en Q4_K_M sur vos tâches.',
          '**Erreur 3 : croire qu’un appel « simple » réussit avec n’importe quel petit modèle.** Vérifiez même les tâches à une étape avec le modèle et le template exacts que vous utiliserez.',
          '**Erreur 4 : ignorer la composition d\'appel chaîné.** Un taux par appel 95 % se compose sur étapes boucle agent. Tâche huit-étape à 95 % par étape atterrit ~66 % du temps. Planifiez pour composition — gardez horizons plan courts, utilisez portes approbation, préférez plus petit modèle fiable gérant votre horizon le plus long réaliste.',
          '**Erreur 5 : courir après les classements au lieu de la fiabilité MCP.** Les benchmarks publics (BFCL, ToolBench) sont utiles mais ne se transposent pas tels quels aux serveurs MCP. Le bon benchmark est votre travail réel.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — définitions du schéma JSON-RPC, du transport et du cycle de vie.',
          '[Leaderboard Berkeley Function Calling (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — Benchmark function-calling public ; signal directional utile, non MCP-équivalent.',
          '[Bibliothèque modèle Ollama](https://ollama.com/library) — Disponibilité modèle, drapeaux support Tool Call, niveaux quantification référencés ci-dessus.',
          '[Dépôt GitHub modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — serveurs MCP de référence. Les serveurs sqlite, puppeteer et github sont désormais [archivés](https://github.com/modelcontextprotocol/servers-archived).',
          'Pages des modèles, lues le 26 décembre 2026 : [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Documentation Ollama sur le tool calling](https://docs.ollama.com/capabilities/tool-calling) — champ `tools`, appels parallèles et streaming ; lu le 23 décembre 2026.',
          '[Document llama.cpp sur le function calling](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`, gestionnaires natifs et avertissement sur le cache KV ; lu le 23 décembre 2026.',
          '[Documentation vLLM sur le tool calling](https://docs.vllm.ai/en/latest/features/tool_calling/) — choix automatique d\'outil et analyseurs ; lu le 23 décembre 2026.',
          '[Documentation LM Studio sur l\'usage des outils](https://lmstudio.ai/docs/developer/openai-compat/tools) — prise en charge native ou par défaut ; lu le 23 décembre 2026.',
          '[Fiche du modèle Qwen3.6-27B](https://huggingface.co/Qwen/Qwen3.6-27B) — mention du tool calling et options de service vLLM ; lu le 23 décembre 2026.',
          '[Fiche du modèle Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — licence et description de l\'usage en agent ; lu le 23 décembre 2026.',
          '[Bibliothèque Ollama : Qwen3.6](https://ollama.com/library/qwen3.6) — étiquettes et capacités ; lu le 23 décembre 2026.',
          '[Bibliothèque Ollama : Qwen4](https://ollama.com/library/qwen4) — étiquettes et capacités ; lu le 23 décembre 2026.',
          '[Docker : Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — évaluation de 21 modèles, 30 juin 2025 ; lu le 23 décembre 2026.',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — évaluation LM Studio, 19 mars 2026 ; lu le 23 décembre 2026.',
          '[sumikaapp sur note.com](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — comparatif Ollama en japonais, 11 octobre 2026 ; lu le 23 décembre 2026.',
          '[brunch.co.kr : ce que les LLM locaux peuvent et ne peuvent pas faire](https://brunch.co.kr/@2a50c213d2ac47c/118) — billet en coréen sur un modèle 9B sur un GPU de 8 GB, 26 juin 2026 ; lu le 23 décembre 2026.',
          '[velog : tutoriel Qwen3.6, vLLM et tool calling](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — configuration de l\'analyseur, 19 avril 2026 ; lu le 23 décembre 2026.',
          '[NeverCodeAlone : modèles pour MCP et gestion d\'outils](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — notes de praticiens sur modèles de chat, analyseurs et nombre d\'outils ; lu le 23 décembre 2026.',
          '[InsiderLLM : function calling avec des LLM locaux](https://insiderllm.com/guides/function-calling-local-llms/) — guide de praticiens sur environnements d\'exécution et listes d\'outils ; lu le 23 décembre 2026.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quel modèle local a le plus haut taux de réussite du Tool Calling en 2026 ?',
            a: 'Nous ne publions aucun taux de réussite propre. Parmi les tests publiés, jdhodges (19 mars 2026) rapporte 97,5 % pour Qwen3.5 4B et 95 % pour GLM-4.7-Flash sur 40 cas, et Docker (30 juin 2025) 0,971 de F1 pour Qwen3 14B. Les métriques diffèrent : testez vos candidats sur vos propres outils.',
          },
          {
            q: 'Le Tool Calling natif Gemma 4 fonctionne-t-il sans astuces de prompting ?',
            a: 'La model card de Google décrit l’appel de fonctions natif et la bibliothèque Ollama affiche Gemma 4 avec un tag `tools` : vous passez vos outils par l’interface d’outils du runtime. L’utilité d’instructions supplémentaires dépend du harness et des outils.',
          },
          {
            q: 'Llama 3.3 70B peut-il exécuter fiablement les Tool Calls ?',
            a: 'La bibliothèque Ollama l’affiche avec un tag `tools`, il peut donc appeler des outils. Le téléchargement en Q4_K_M pèse 43 Go. Docker (30 juin 2025) lui attribue 0,607 de F1 en sélection d’outils : vérifiez-le sur vos tâches avant de vous y fier.',
          },
          {
            q: 'Quel modèle gère le mieux les appels de fonctions en parallèle ?',
            a: 'Nous n’avons pas de comparaison de ces cinq modèles sur les appels parallèles. La documentation tool calling d’Ollama les décrit ; leur bon usage par un modèle se vérifie avec vos propres prompts.',
          },
          {
            q: 'Les versions quantisées performent-elles pire sur Tool Calling ?',
            a: 'Cela dépend du modèle. Docker (30 juin 2025) n’a relevé aucune différence significative pour les modèles testés dans les deux formes. La documentation de llama.cpp avertit qu’une quantification extrême du cache KV peut nuire au tool calling. Nous conseillons de commencer en Q4_K_M.',
          },
          {
            q: 'Puis-je affiner un plus petit modèle pour améliorer le Tool Calling ?',
            a: 'Possible, mais rarement rentable en premier. Partez d’un modèle au tool calling documenté. Pour des outils propres à un métier, un petit LoRA peut valoir un essai, mesuré sur vos prompts de test.',
          },
          {
            q: 'Quel modèle est le plus fiable pour sortie JSON ?',
            a: 'Une sortie JSON fiable et des appels d’outils fiables sont liés sans être identiques. Nous n’avons pas comparé ces modèles sur la sortie JSON ; testez les deux séparément.',
          },
          {
            q: 'Le Tool Calling fonctionne-t-il sur setups CPU-only ?',
            a: 'Techniquement oui, mais les boucles d’agent consomment beaucoup de tokens : un système sans GPU est lent sur les tâches en plusieurs étapes. Il suffit pour évaluer et classer avec de petits modèles. Pour un usage régulier, un GPU ou la mémoire unifiée d’Apple Silicon est le choix pratique.',
          },
          {
            q: 'Cline affiche des échecs répétés de Tool Calls — est-ce le modèle ou le prompt ?',
            a: 'Les deux sont possibles. Cline suggère de le guider avec un nouveau prompt, ce qui mérite un essai. Si la même tâche échoue encore, vérifiez la prise en charge des outils, le template et la quantification, puis lancez le même prompt inchangé sur un autre modèle. Si les échecs cessent, le prompt n’était probablement pas en cause.',
          },
          {
            q: 'Quels modèles open source supportent le Tool Calling, et quel est le plus petit ?',
            a: 'Les cinq modèles sont open-weight et fonctionnent hors ligne ; appel de fonctions et utilisation d’outils désignent la même capacité. Il n’existe pas de plus petit modèle fiable unique : des tests publiés notent bien certains modèles 4B et 8B dans leur propre configuration. Vérifiez le plus petit candidat sur vos outils avant de le laisser enchaîner des appels sans supervision.',
          },
          {
            q: 'Les nouvelles versions comme Qwen3.6 ou Llama 4 changent-elles ces choix ?',
            a: 'Pas automatiquement. Qwen3.6 (27B dense et un modèle 35B) est un candidat naturel pour 24 Go. PromptQuorum n’a trouvé aucune variante coder de Qwen3.6 le 23 décembre 2026. Llama 4 Scout et Maverick sont de grands modèles MoE : Scout demande environ 55 Go de VRAM en Q4, une autre classe de matériel. Évaluez les nouveautés sur vos propres charges.',
          },
          {
            q: 'Quel est le meilleur petit modèle local pour le tool calling ?',
            a: 'Notre choix éditorial est Gemma 4 26B (16 à 19 Go dans Ollama) pour un GPU de 24 Go et Qwen3-Coder 30B (19 Go) pour les outils centrés sur le code. Sur une machine de 16 Go, essayez un modèle plus petit comme Gemma 4 12B (environ 8 Go dans Ollama). Llama 3.2 3B (2 Go) peut faire de la classification simple ; vérifiez-le avant de lui confier des appels d’outils.',
          },
          {
            q: 'Comment mesurer la précision du tool calling d\'un LLM local ?',
            a: 'Gardez le harness constant et ne changez que le modèle. Prenez les serveurs MCP ou outils réellement utilisés, écrivez 30 à 50 tâches par outil (appels simples, plans en plusieurs étapes, appels parallèles), exécutez chacune 3 fois et notez quatre signaux : conforme au schéma, bon outil, bons arguments, exécution réussie. Publiez des fourchettes. Des suites comme BFCL aident à présélectionner ; vos prompts doivent trancher.',
          },
          {
            q: 'Quelle est la meilleure plateforme pour le tool calling local, et comment l\'activer dans Ollama, LM Studio, llama.cpp ou vLLM ?',
            a: 'PromptQuorum n’a pas classé ces runtimes. Le tool calling est un réglage du runtime autant qu’un trait du modèle. Dans Ollama, choisissez un modèle dont la page mentionne `tools` et envoyez un tableau `tools` avec la requête. Dans LM Studio, préférez un modèle au badge marteau et vérifiez que l’appel arrive dans `tool_calls` et non dans `content`. Avec llama.cpp, lancez `llama-server` avec `--jinja`. Avec vLLM, lancez le serveur avec `--enable-auto-tool-choice` et un `--tool-call-parser` adapté. Ces réglages viennent de la documentation des projets, lue le 23 décembre 2026.',
          },
          {
            q: 'Les modèles de moins de 7B gèrent-ils le tool calling ?',
            a: 'Certains oui, dans des tests publiés : jdhodges (19 mars 2026) rapporte 97,5 % pour Qwen3.5 4B sur 40 cas, un test japonais (11 octobre 2026) 93 % avec un Qwen3 8B en 3 bits sur un GPU de 6 Go, et le même test japonais 71 % pour Llama 3.2. Les résultats varient selon la génération, le template et la notation. Testez un petit modèle sur vos outils.',
          },
          {
            q: 'Quels modèles locaux récents annoncent le tool calling ?',
            a: 'Au 23 décembre 2026, la model card de Qwen3.6-27B sur Hugging Face (Apache-2.0, avril 2026) indique que le modèle excelle en tool calling, et la bibliothèque Ollama liste `qwen3.6:27b` et `qwen3.6:35b` avec `tools`. La card de Qwen3.8-27B (août 2026, Apache-2.0) décrit un usage agentique, et Ollama liste un Qwen4 35B-A3B avec un tag `tools`. Traitez-les comme des candidats à essayer sur vos outils.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Connecter Ollama aux bases de données et APIs avec MCP : Configuration agent local 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — implémentation pratique ; la couche protocole dans laquelle les modèles ci-dessus exécutent Tool Calls.',
          '[Agents AI locaux en 2026 : Qu\'est-ce qui fonctionne vraiment (Et ce qui ne fonctionne toujours pas)](/fr/power-local-llm/autonomous-local-agents-actually-work) — contexte plus large ; comment fiabilité Tool Call se compose sur étapes boucle agent.',
          '[Continue.dev vs Cline vs Aider : Meilleur agent de codage local 2026](/fr/power-local-llm/continue-dev-vs-cline-vs-aider-local) (Continue.dev est abandonné; dernière version 2.0.0, juin 2026) — comparaison harness adjointe pour l\'extrémité orientée code du spectre d\'agent.',
          '[Remplacer GitHub Copilot par un LLM local](/fr/power-local-llm/replace-github-copilot-with-local-llm) — cas d\'usage appliqué pour modèles Tool Call de codage ci-dessus.',
          '[Meilleurs modèles open-source dans Ollama](/fr/local-llms/top-open-source-models-ollama) — autorité modèle plus large pour le paysage open-weight.',
          '[La quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) — théorie de la quantification et signification des niveaux Q.',
          '[Avis sur Nanobrowser](/fr/power-local-llm/nanobrowser-review) — un agent de navigateur dont la documentation exige que le modèle connecté prenne en charge l\'appel d\'outils, y compris pour les modèles locaux Ollama et LM Studio.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: '2026年版ツール呼び出し向けローカルモデル比較',
    seoTitle: 'ツール呼び出し向け小型ローカルLLM比較2026:MCPガイド',
    intro:
      'ローカルエージェントがタスクを完了できるか止まるかは、ツール呼び出しの信頼性に大きく左右されます。モデルが正しい形式の呼び出しを出すかどうかです。このガイドでは、ツール呼び出しが文書化された5つのオープンウェイトモデル(Gemma 4 26B、GLM-4.7-Flash、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B)を比較し、第三者の公開テストを引用して、VRAMに応じてまず試すモデルを示します。',
    metaDescription:
      'ツール呼び出し向けの小型ローカルLLMは?Gemma 4 26B、GLM-4.7-Flash、Qwen3、Llama 3.3をサイズ、コンテキスト、第三者テストで比較。',
    twitterDescription:
      'ツール呼び出しが文書化されたローカルモデル5種を比較:Gemma 4、GLM-4.7-Flash、Qwen3、Qwen3-Coder、Llama 3.3。サイズ、コンテキスト、第三者テスト。',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'MCP、Cline、またはカスタムオーケストレーションを使用してローカルエージェントを構築する開発者で、ファイルシステム、データベース、ブラウザ、GitHubワークフロー全体で信頼できるツール呼び出しモデルが必要な開発者。',
    readTime: '12分で読める',
    educationalLevel: 'Advanced',
    primaryTerm: 'ローカルツール呼び出しモデル',
    targetKeywords: [
      'ベストローカルモデルツール呼び出し',
      'Gemma 4 vs Qwen3 ツール呼び出し',
      'MCPモデルベンチマーク',
      'ローカルLLM関数呼び出し2026',
      'GLM-4.7ツール呼び出し',
      'Qwen3-Coder MCP',
    ],
    leadAnswerBlock:
      '**24GBのGPUならまずGemma 4 26Bを試してください。ネイティブの関数呼び出しが文書化されており、Ollamaのダウンロードは16〜19GBです。コードにはQwen3-Coder 30B、長いコンテキストにはGLM-4.7-Flash、代替にはQwen3 32B、Llama 3.3 70BはVRAM 48GB以上の場合に限ります。いずれも文書化された機能に基づく編集部の選定です。**',
    quickAnswerTop: {
      ja: {
        question: '2026年のツール呼び出しに最適なローカルモデルは何ですか?',
        answer:
          '2026年に24GB環境でまず勧める編集部の選定は**Gemma 4 26B**です。Googleがネイティブの関数呼び出しを文書化しており、ライセンスはApache 2.0、Ollamaのダウンロードは16〜19GBです。長い入力には**GLM-4.7-Flash**(19GB、Ollamaで198Kコンテキスト)、コーディングエージェントには**Qwen3-Coder 30B**(19GB、256K)、汎用の代替には**Qwen3 32B**(20GB)、VRAM 48GB以上なら**Llama 3.3 70B**(43GB)が選択肢です。当サイトはこれらのモデルをテストしていないため、ご自身のツールで試してください。',
        bullets: [
          'VRAM別の編集部選定:24GB → Gemma 4 26B、長いコンテキスト → GLM-4.7-Flash、コード → Qwen3-Coder 30B、48GB以上 → Llama 3.3 70B。',
          '5モデルはいずれも、開発元またはOllamaライブラリでツール対応が示されています。',
          '`tools`タグやモデルカードの記載は、ツールを呼べることを示すもので、信頼性の高さを示すものではありません。',
          'ダウンロードサイズは最低限の目安です。コンテキストには追加のメモリが必要です。',
          '形式:対応はモデル、ランタイム、ハーネスの組み合わせで決まるため、実際の構成で確認してください。',
          '公開テストは指標が異なるため、数値は同じテスト内でのみ比較してください。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: 'ローカルモデルのツール呼び出しとは', anchor: '#what-tool-calling' },
      { label: '選定の方法', anchor: '#methodology' },
      { label: '直接比較', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: 'ツール呼び出しが機能しないモデル', anchor: '#non-starters' },
      { label: 'ツール呼び出し形式の比較', anchor: '#format-comparison' },
      { label: '実行環境の層', anchor: '#runtime-layer' },
      { label: '他の公開テスト', anchor: '#other-tests' },
      { label: '一般的なミス', anchor: '#common-mistakes' },
      { label: 'ソース', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連資料', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: '以下のスライドでは、ツール呼び出しが文書化された5つのローカルモデル(Gemma 4 26B、GLM-4.7-Flash、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B)のOllamaでのサイズとコンテキスト、VRAM別の編集部選定、呼び出し形式、よくある5つの失敗を扱います。PDFは参照カードとしてダウンロードできます。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**ツール呼び出しが文書化された5モデル:** Gemma 4 26B、GLM-4.7-Flash、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B。',
          '**24GB環境の標準はGemma 4 26B:** ネイティブ関数呼び出し、Apache 2.0、Ollamaで16〜19GB。',
          '**長いコンテキストにはGLM-4.7-Flash:** 30BクラスのMoE、MITライセンス、Ollamaで198K。',
          '**コードにはQwen3-Coder 30B:** モデルカードがClineなどでのエージェント型コーディングを説明しています。',
          '**Llama 3.3 70Bは大型ハードウェア向け:** OllamaのQ4_K_Mで43GB。',
          '**頼る前にテストを:** 文書化されたテンプレートで自分のツールを実行してください。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**編集部の標準(VRAM 24GB):** Gemma 4 26B、16〜19GB、256Kコンテキスト。',
          '**長いコンテキスト:** GLM-4.7-Flash、19GB(Q4_K_M)、Ollamaで198K。',
          '**コード:** Qwen3-Coder 30B、19GB(Q4_K_M)、256K。',
          '**5モデルで最大:** Llama 3.3 70B、43GB(Q4_K_M)、128K。',
          '**小型の選択肢:** Llama 3.2 3B(Ollamaで2GB)、単純な分類向け。',
          '**量子化:** Q4_K_Mから始めることを勧めます。',
          '**信頼性:** 当サイト独自の成功率は公表していません。下の第三者テストを参照してください。',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: 'ローカルモデルのツール呼び出しとは',
        content:
          '**ツール呼び出しは、モデルがツールとその引数に名前を付けるJSON構造を出力します — チャットモデルをエージェントに変える、LLM側の機能です。** MCP、OpenAIツール、Anthropicツール、ClineのXMLはすべて、同じ基本的なスキルのワイヤフォーマット表現です。',
        items: [
          '**モデルが必要な能力 :** ツール スキーマを読む、ユーザーリクエストがツール呼び出しにマップされるかどうかを判定し、ツールに名前を付け、スキーマに一致する引数を提供する構造化応答を発行します。ツール呼び出し形のテキストを含む自由な散文ではなく、ハーネスがヒューリスティックなしで解析できる構造化オブジェクト。',
          '**ワイヤフォーマットは異なる;能力はそうではありません。** OpenAIのJSON形式でツール呼び出しを確実に実行するモデルは、通常、ClineのXMLとMCPのJSON-RPCを確実に実行します。能力が移動; 再フォーマットエラーは表面的です。',
          '**ツール呼び出しの学習が重要です。** 開発元はモデルカードに記載し、Ollamaライブラリは該当モデルに`tools`タグを付けています。モデル選びではまずここを確認してください。',
          '**特にエージェントにとってなぜ重要なのか :** エージェントループはツール呼び出しのシーケンスです。95%のツール呼び出しの信頼度でも、8ステップで~66%が成功します。構成を計画 — プランの地平線を短く保つ、承認ゲートを使用し、最長の現実的な地平線を処理する最小の信頼できるモデルを選択してください。',
          'ツール呼び出しの信頼性を改善するためのプロンプト技術については、[チェーン・オブ・ソート・プロンプティング](/ja/prompt-engineering/chain-of-thought-prompting)と[シンク・オブ・ソート・リアクト](/ja/prompt-engineering/tree-of-thought-and-react)を参照してください — どちらもモデルが間違ったツールを選択するか、間違った引数を提供する率を低下させます。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ツール呼び出しは、ツールに名前を付けてスキーマに一致する引数を提供するJSON構造を発行するLLM側の機能です。MCPはOpenAIツール、ClineのXMLと同じスキル表現です。',
          },
          {
            type: 'plain-terms',
            text: 'ツール呼び出し対応モデルは、利用可能なツールの一覧を読み、依頼に合うものを選び、ツール名と引数を含む構造化された応答を出力します。伝送形式(JSON、XML、JSON-RPC)はハーネス側の決定ですが、呼び出しが正しいかはモデルとチャットテンプレートにも左右されます。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ツール呼び出しの信頼性はエージェントループ全体で構成されます。95%のツール呼び出し率は8ステップで~66%のセットで着陸します。構成を計画してください — プランの地平線を短く保つ、承認ゲートを使用し、最長の現実的な地平線を処理する最小の信頼できるモデルを選択します。',
          },
        ],
        image: '/images/tool-calling-what-is-it-ja.svg',
        imageCaption: 'ツールコールの5ステップ：ユーザープロンプト → LLMが利用可能なツールスキーマを読み取り → ツールと引数を指定した構造化JSONを出力 → ハーネスがスキーマに照合して検証 → ツールが実行（ファイルシステム、DB、ブラウザ、API）。ワイヤーフォーマットは変わってもLLMの能力は変わらない。',
      },
      methodology: {
        id: 'methodology',
        title: '選定の方法',
        content:
          '**公開されている文書に基づく編集部の選定です。PromptQuorumはこれらのモデルのテストやベンチマークをしていません。** 根拠は「出典」に挙げたページです。',
        items: [
          '**ツール対応:** モデルカードの記載、またはOllamaライブラリの`tools`タグ。',
          '**サイズとコンテキスト:** 2026年12月26日時点のOllamaライブラリの表示値。',
          '**ライセンスと用途:** コードや長いコンテキストなど、開発元の説明に基づきます。',
          '**性能の数値:** 第三者テストのみを、著者と構成を明記して引用します。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '直接比較: 2026年の5つのツール呼び出しモデル',
        content:
          '**5モデルの違いは主にサイズ、コンテキスト、用途です。** 表は文書化された事実で、最後の列は編集部の解釈です。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '24GBの汎用用途にはGemma 4 26B、長いコンテキストにはGLM-4.7-Flash、コードにはQwen3-Coder 30B、代替にはQwen3 32B、VRAM 48GB以上ならLlama 3.3 70Bを試してください。',
          },
          {
            type: 'plain-terms',
            text: '5モデルはいずれもツール呼び出しが文書化されています。違いは必要メモリと想定用途です。呼び出しの失敗頻度はツール、テンプレート、ランタイムで変わるため、ご自身で測定してください。',
          },
        ],
        columns: [
          'モデル',
          'ダウンロード(Ollama)',
          'コンテキスト(Ollama)',
          '編集部の用途',
        ],
        rows: [
          { "モデル": "Gemma 4 26B", "ダウンロード(Ollama)": "16–19 GB", "コンテキスト(Ollama)": "256K", "編集部の用途": "汎用エージェント、24GB" },
          { "モデル": "GLM-4.7-Flash", "ダウンロード(Ollama)": "19 GB", "コンテキスト(Ollama)": "198K", "編集部の用途": "長い入力" },
          { "モデル": "Qwen3 32B", "ダウンロード(Ollama)": "20 GB", "コンテキスト(Ollama)": "40K", "編集部の用途": "汎用の代替" },
          { "モデル": "Qwen3-Coder 30B", "ダウンロード(Ollama)": "19 GB", "コンテキスト(Ollama)": "256K", "編集部の用途": "コーディングエージェント" },
          { "モデル": "Llama 3.3 70B", "ダウンロード(Ollama)": "43 GB", "コンテキスト(Ollama)": "128K", "編集部の用途": "大型環境、48GB以上" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B:24GB環境の標準',
        content:
          '**最初の導入にはGemma 4 26Bを勧めます。** Googleのモデルカードはネイティブの関数呼び出しを説明しており、Ollamaライブラリには`tools`タグがあります。',
        items: [
          '**文書化された仕様:** 26B A4B(MoE)、256Kコンテキスト、Apache 2.0。',
          '**サイズ:** Ollamaで16〜19GB。24GB GPUではコンテキスト用の余裕は限られます。',
          '**用途:** 汎用エージェント、文書処理、メール仕分け、ファイルやデータベースのツール。',
          '**小さめのマシン:** Gemma 4 12BはOllamaで約8GBです。',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash:長いコンテキスト向け',
        content:
          '**入力が長い場合はGLM-4.7-Flashを選びます。** 30BクラスのMoEモデルで、Ollamaライブラリには198Kコンテキストと`tools`タグが示されています。',
        items: [
          '**文書化された仕様:** MITライセンス。モデルカードはvLLM向けに`glm47`パーサーを示しています。',
          '**サイズ:** OllamaのQ4_K_Mで19GB。長いコンテキストにはさらに多くのメモリが必要です。',
          '**第三者の結果:** jdhodgesのテスト(2026年3月19日)は40件で95%と報告しています。',
          '**用途:** 長い文書や大きなコードベースを扱うエージェント作業。',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B:汎用の代替',
        content:
          '**Qwen3 32Bは一般作業と軽いコード作業を兼ねる代替候補です。** モデルカードはQwen3がツール呼び出しに優れると記しています。',
        items: [
          '**文書化された仕様:** Apache 2.0。モデルカードによるとネイティブ32K、YaRNで最大131K。',
          '**サイズ:** Ollamaで20GB。',
          '**ツール:** モデルカードは、呼び出しテンプレートとパーサーを処理するQwen-Agentを推奨しています。',
          '**用途:** 混在する作業を1つのモデルで。',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B:コード向け',
        content:
          '**コード中心のエージェント作業にはQwen3-Coder 30Bを選びます。** モデルカードはエージェント型コーディング、Clineなどへの対応、専用の関数呼び出し形式を説明しています。',
        items: [
          '**文書化された仕様:** Apache 2.0、ネイティブ256K。',
          '**サイズ:** OllamaのQ4_K_Mで19GB。',
          '**メモリ:** モデルカードはメモリ不足時にコンテキストを短くするよう勧めています。',
          '**用途:** コーディングエージェント、リポジトリのリファクタリング、デバッグ。',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B:大型の選択肢',
        content:
          '**Llama 3.3 70Bはハードウェアが足りる場合にのみ試す価値があります。** Ollamaライブラリには`tools`タグがあります。',
        items: [
          '**サイズ:** OllamaのQ4_K_Mで43GB、128Kコンテキスト。',
          '**ハードウェア:** VRAM 48GB以上、またはユニファイドメモリ64GB以上を想定してください。',
          '**第三者の結果:** Docker(2025年6月30日)のツール選択F1は0.607で、同じテストのQwen3 14B(0.971)を下回りました。',
          '**用途:** 自分のタスクで確認済みの大型環境。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '大きいモデルほどツール呼び出しが上手とは限りません。追加メモリに投資する前に、26B〜32Bのモデルと自分のツールで比較してください。',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'ツール呼び出しが機能しないモデル',
        content:
          '**呼び出し失敗の原因になりやすい状況は3つあります。** ハーネスを疑う前に確認してください。',
        items: [
          '**非常に小さいモデル。** 公開テストの結果は大きく分かれます。7B未満を複数ステップの計画に使う前に、自分のツールで確認してください。',
          '**ツール対応が文書化されていないモデル。** `tools`タグもモデルカードの記載もない場合、呼び出しが本文テキストになる可能性があります。',
          '**強い量子化。** Q4_K_Mから始めることを勧めます。Dockerは、両方を試したモデルで量子化版と非量子化版に有意差はなかったと報告しています。',
          '**チャットテンプレートやパーサーの不一致:** 呼び出しがテキストになるか解析されません。下のランタイム層を参照してください。',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'ツール呼び出し形式: 同じスキル、異なるワイヤフォーマット',
        content:
          '**形式の選択はハーネスとプロトコルの問題です。** 対応はモデル、ランタイム、ハーネスで決まるため、使う組み合わせで確認してください。',
        columns: ['形式', 'どこで見えるか', 'きつい?', '不正な出力への寛容さ'],
        rows: [
          { '形式': 'OpenAIツール(JSON)', 'どこで見えるか': 'OpenAI API', 'きつい?': 'スキーマ検証', '不正な出力への寛容さ': 'エラーを表面化; モデルが再試行' },
          { '形式': 'Cline XMLツールブロック', 'どこで見えるか': 'Cline VS Code拡張機能', 'きつい?': '非常にきつい', '不正な出力への寛容さ': '呼び出しが修正されるまでループが停止' },
          { '形式': 'MCP JSON-RPC 2.0', 'どこで見えるか': 'Goose、Cline、LM Studio', 'きつい?': 'スキーマ検証', '不正な出力への寛容さ': 'エラーを表面化; モデルが再試行; エコシステムが収束するワイヤフォーマット' },
          { '形式': 'Aider SEARCH/REPLACEブロック', 'どこで見えるか': 'Aider CLI', 'きつい?': 'パターン一致、逐語的', '不正な出力への寛容さ': '拒否して再試行' },
        ],
        items: [
          '**確認方法:** 使う予定のハーネスで自分のタスクをいくつか実行します。',
          '意味: ハーネスがサポートする形式を選択する; モデルは負荷は軸変数です。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ハーネスがネイティブに対応する形式を選んでください。ハーネスの使い勝手（ステップごとの承認、監査ログ、IDE統合）も実運用の成否に大きく影響します。',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: '信頼できるモデルでも失敗する理由：実行環境の層',
        content:
          '**ある構成でうまく呼び出せるモデルが、別の構成で失敗することがあります。ランタイムが出力を構造化呼び出しに変換する必要があるためです。** 以下の設定は、2026年12月23日に読んだ4つのランタイムの文書に基づきます。',
        items: [
          '**llama.cpp：** function callingのドキュメントによると、ツール呼び出しにはモデルのチャットテンプレートを使うための`--jinja`フラグが必要です。専用ハンドラを持つモデル（ドキュメントはLlama 3.x、Qwen 2.5、Hermes系、Mistral Nemo、GPT-OSSを挙げています）はネイティブに解析され、それ以外は汎用ハンドラにフォールバックします。同じドキュメントは、KVキャッシュの極端な量子化（例：`-ctk q4_0`）がツール呼び出しを損なう可能性があると警告しています。',
          '**vLLM：** ドキュメントは`--enable-auto-tool-choice`と、モデルに合う`--tool-call-parser`（例：`hermes`、`llama3_json`、`qwen3_xml`）を求めています。パーサーが保証するのは解析可能な呼び出しであり、質の高い呼び出しではないと記されています。Hugging FaceのQwen3.6-27Bモデルカードは、vLLM向けに`--tool-call-parser qwen3_coder`を挙げています。',
          '**LM Studio：** ツール利用のドキュメントは、ネイティブ対応のモデル（ハンマーのバッジ付き）と標準対応のモデルを区別しています。出力を解析できない場合、呼び出しは`tool_calls`ではなく`content`内のプレーンテキストとして現れます。',
          '**Ollama：** Ollamaライブラリの各モデルページには機能が一覧されています。`tools`タグは、チャットAPIの`tools`フィールドでそのモデルを使えることを意味し、並列呼び出しとストリーミングにも対応します。モデルを試す前にこのタグを確認してください。ライブラリページの例：[Qwen3.6](https://ollama.com/library/qwen3.6)（2026年12月23日に読み取り）。',
          '**テンプレートの不一致はモデルの失敗に見えます：** jdhodgesのテスト（後述）は、LM StudioでのxLAM-2 8B（15%）とHammer 2.1 7B（20%）の低いスコアを、モデル自体ではなくチャットテンプレートの互換性によるものとしています。公表値を大きく下回る場合は、作者が文書化した実行環境とテンプレートで試してください。',
          '**ツールの数：** [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026)は、有効なツールやMCPサーバーが多いほどツール選択が難しくなると報告しています。[InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/)は、小型モデルで多くのツールを定義すると存在しない関数名がより頻繁に現れると報告し、7Bモデルではツール数を5〜10未満に抑えるよう勧めています（いずれも2026年12月23日に読み取り）。PromptQuorumはこれを測定していません。タスクに必要なMCPツールだけを公開してください。',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: '他の公開テストとの比較',
        content:
          '**公開テストはそれぞれ異なる方法でツール呼び出しを測定しています。** PromptQuorumは以下の3件を2026年12月23日に読みました。数値は各著者のもので、相互に比較できません。',
        columns: ['テスト', '条件', '報告された結果'],
        rows: [
          { 'テスト': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)、2025年6月30日', '条件': '21モデル、3,570テスト、MacBook Pro M4 Max 128GB', '報告された結果': 'Qwen3 14B Q4_K_M F1 0.971；Llama 3.3 70B 0.607' },
          { 'テスト': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/)、2026年3月19日', '条件': '13モデル、40ケース、LM Studio、AMD AI Max+ 395', '報告された結果': 'Qwen3.5 4B 97.5%；GLM-4.7-Flash 95%；Qwen3 8B 85%' },
          { 'テスト': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd)、2026年10月11日', '条件': 'Ollama、6GB GPU、42ケース×モデルごと5回', '報告された結果': 'Qwen3 8B 3ビット 93%；gemma4:latest 78%；Llama 3.2 71%' },
        ],
        items: [
          '**Docker(2025年6月30日):** 3,570件のテストでツール選択をF1で評価。Qwen3 14B Q4_K_Mは1回あたり約142秒で0.971、Llama 3.3 70B Q4_K_Mはこのハーネスで0.607でした。両方を試したモデルでは、量子化版と非量子化版に有意差はなかったと報告しています。',
          '**jdhodges（2026年3月19日）：** LM Studioで13モデルを40ケースで評価しました。Qwen3.5 4Bは97.5%、GLM-4.7-Flashは95%に合格しました。筆者は、このセットではモデルサイズが品質を予測しなかったと述べており、3.4GBのQwen3.5 4Bがより大きなモデルを上回りました。',
          '**sumikaapp（日本語、2026年10月11日）：** 6GBのGPUを積んだOllamaで、モデルごとに42ケースを5回実行しました。3ビット版Qwen3 8Bは93%（Q4_K_M 84%）、gemma4:latestは78%、Llama 3.2 3Bは71%、gemma4:e2b-it-qatは41%でした。テストの指示文は日本語（例：「3分タイマーかけて」）です。',
          '**このページにとっての意味:** モデル世代、テンプレート、採点がテストごとに異なります。採否を決める前に、文書化されたテンプレートと自分のツールで試してください。',
          '**韓国語の投稿：** brunch.co.krの投稿（[リンク](https://brunch.co.kr/@2a50c213d2ac47c/118)、2026年6月26日）は、RTX 4060 Ti 8GBでQwen 3.5 9Bがツールを使うコーディング作業中に繰り返しループに陥ったと伝えています。筆者は、27B〜35Bクラスのモデルはコーディングで「大きな問題はない」水準だと言われている、とも述べています（伝聞であり、PromptQuorumは検証していません）。velogのチュートリアル（[リンク](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent)、2026年4月19日）は、vLLMでQwen3.6-35B-A3Bを使う際に`qwen3_coder`ツール呼び出しパーサーが必須だと説明しています。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ツール呼び出しモデルの選択でよくある誤り',
        items: [
          '**誤り1: ツール呼び出しの失敗についてハーネスを非難します。** 症状(不正XML、言い換えられたSEARCHブロック、開かれたファイルと一致しないフェンシングコード)はハーネスを横切って異なる表面形式に表示されます; 原因は通常、ツール呼び出しトレーニングを欠いているモデルです。最初にモデルを切り替える; ハーネスのみを切り替える場合は、モデルがツール呼び出しを他の場所で確認したことを確認してください。',
          '**失敗2:小さいGPUに収めるために量子化しすぎる。** モデルと量子化は組で選び、大型の低ビット版と小型のQ4_K_M版を自分のタスクで比較してください。',
          '**失敗3:「単純な」呼び出しならどの小型モデルでも大丈夫と考える。** 1ステップのタスクでも、実際に使うモデルとテンプレートで確認してください。',
          '**誤り4: チェーンされたツール呼び出し構成を無視します。** 95%の構成レートをエージェントループのステップ全体で構成します。8ステップのタスクは95%で~66%の時間ランドします。構成を計画 — プランの地平線を短く保つ、承認ゲートを使用し、最長の現実的な地平線を処理する最小の信頼できるモデルを選択します。',
          '**失敗5:MCPでの信頼性よりリーダーボードの数値を追う。** 公開ベンチマーク(BFCL、ToolBench)は参考になりますが、MCPサーバーの作業にそのまま当てはまりません。最適な指標は実際の作業です。',
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — JSON-RPCスキーマ、トランスポート、ライフサイクルの定義。',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — 公開関数呼び出しベンチマーク; 有用な方向信号、MCP相当ではなく。',
          '[Ollama Model Library](https://ollama.com/library) — モデル可用性、ツール呼び出しサポートフラグ、上記の量子化レベル。',
          '[modelcontextprotocol/servers GitHubリポジトリ](https://github.com/modelcontextprotocol/servers) — MCPの参照サーバー。sqlite、puppeteer、githubの各サーバーは現在[アーカイブ](https://github.com/modelcontextprotocol/servers-archived)されています。',
          'モデルのページ(2026年12月26日閲覧): [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Ollamaのツール呼び出しドキュメント](https://docs.ollama.com/capabilities/tool-calling) — `tools`フィールド、並列呼び出し、ストリーミング（2026年12月23日に読み取り）。',
          '[llama.cppのfunction callingドキュメント](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`、ネイティブハンドラ、KVキャッシュの警告（2026年12月23日に読み取り）。',
          '[vLLMのツール呼び出しドキュメント](https://docs.vllm.ai/en/latest/features/tool_calling/) — 自動ツール選択とパーサー（2026年12月23日に読み取り）。',
          '[LM Studioのツール利用ドキュメント](https://lmstudio.ai/docs/developer/openai-compat/tools) — ネイティブ対応と標準対応の違い（2026年12月23日に読み取り）。',
          '[Qwen3.6-27Bモデルカード](https://huggingface.co/Qwen/Qwen3.6-27B) — ツール呼び出しの記述とvLLMの起動オプション（2026年12月23日に読み取り）。',
          '[Qwen3.8-27Bモデルカード](https://huggingface.co/Qwen/Qwen3.8-27B) — ライセンスとエージェント利用の説明（2026年12月23日に読み取り）。',
          '[Ollamaライブラリ：Qwen3.6](https://ollama.com/library/qwen3.6) — タグと機能（2026年12月23日に読み取り）。',
          '[Ollamaライブラリ：Qwen4](https://ollama.com/library/qwen4) — タグと機能（2026年12月23日に読み取り）。',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — 21モデルの評価、2025年6月30日（2026年12月23日に読み取り）。',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — LM Studioでの評価、2026年3月19日（2026年12月23日に読み取り）。',
          '[note.comのsumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — Ollamaでの日本語比較、2026年10月11日（2026年12月23日に読み取り）。',
          '[brunch.co.kr：ローカルLLMにできること・できないこと](https://brunch.co.kr/@2a50c213d2ac47c/118) — 8GB GPUでの9Bモデルに関する韓国語の投稿、2026年6月26日（2026年12月23日に読み取り）。',
          '[velog：Qwen3.6・vLLM・ツール呼び出しのチュートリアル](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — パーサー設定、2026年4月19日（2026年12月23日に読み取り）。',
          '[NeverCodeAlone：MCPとツール処理のモデル](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — テンプレート、パーサー、ツール数に関する実務者のメモ（2026年12月23日に読み取り）。',
          '[InsiderLLM：ローカルLLMのfunction calling](https://insiderllm.com/guides/function-calling-local-llms/) — 実行環境とツール一覧に関する実務者ガイド（2026年12月23日に読み取り）。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '2026年にローカルでツール呼び出しの成功率が最も高いモデルは何ですか?',
            a: '当サイト独自の成功率は公表していません。公開テストでは、jdhodges(2026年3月19日)が40件でQwen3.5 4Bは97.5%、GLM-4.7-Flashは95%、Docker(2025年6月30日)がQwen3 14Bを0.971 F1と報告しています。指標が異なるため、候補は自分のツールで試してください。',
          },
          {
            q: 'Gemma 4ネイティブツール呼び出しはプロンプトのトリックなしで機能しますか?',
            a: 'Googleのモデルカードはネイティブの関数呼び出しを説明し、OllamaライブラリのGemma 4には`tools`タグがあるため、ランタイムのツール用インターフェースにツールを渡します。追加の指示が有効かはハーネスとツール次第です。',
          },
          {
            q: 'Llama 3.3 70Bはツール呼び出しを確実に実行できますか?',
            a: 'Ollamaライブラリに`tools`タグがあるため、ツールを呼び出せます。Q4_K_Mのダウンロードは43GBです。Docker(2025年6月30日)のツール選択は0.607 F1なので、頼る前に自分のタスクで確認してください。',
          },
          {
            q: '並列関数呼び出しに最も強いモデルはどれですか?',
            a: 'この5モデルの並列呼び出しを比較したデータは持っていません。Ollamaのツール呼び出し文書は並列呼び出しを説明していますが、モデルがどれだけ使いこなすかは自分のプロンプトで確認してください。',
          },
          {
            q: 'ツール呼び出しで量子化されたバージョンはより悪いパフォーマンスですか?',
            a: 'モデルによります。Docker(2025年6月30日)は両方を試したモデルで有意差はなかったと報告しています。llama.cppの文書は、KVキャッシュの極端な量子化がツール呼び出しを損なう可能性があると注意しています。Q4_K_Mから始めることを勧めます。',
          },
          {
            q: 'より良いツール呼び出しのためにより小さなモデルをファインチューンできますか?',
            a: '可能ですが、最初の手段としては割に合わないことが多いです。まずツール呼び出しが文書化されたモデルを使い、独自ツールがある場合は小さなLoRAを自分のテストプロンプトで評価する価値があります。',
          },
          {
            q: 'JSON出力に最も信頼できるモデルはどれですか?',
            a: '信頼できるJSON出力と信頼できるツール呼び出しは関連しますが同じではありません。当サイトはJSON出力でこれらのモデルを比較していないため、別々にテストしてください。',
          },
          {
            q: 'CPUオンリーセットアップでツール呼び出しが機能しますか?',
            a: '技術的には可能ですが、エージェントのループは多くのトークンを使うため、CPUのみでは複数ステップの作業が遅くなります。評価や小型モデルでの単純な分類には十分です。日常的な利用にはGPUかApple Siliconのユニファイドメモリが現実的です。',
          },
          {
            q: 'Clineで繰り返しツール呼び出しが失敗します — モデルとプロンプトのどちらが原因ですか?',
            a: 'どちらの可能性もあります。Clineは新しいプロンプトで誘導することを提案しており、一度は試す価値があります。同じタスクで失敗が続く場合は、ツール対応、テンプレート、量子化を確認し、同じプロンプトを別のモデルで実行してください。失敗が止まれば、原因はおそらくプロンプトではありません。',
          },
          {
            q: 'どのオープンソースモデルがツール呼び出しをサポートしていますか?最小のものは?',
            a: 'ここで扱う5モデルはすべてオープンウェイトでオフラインで動きます。関数呼び出しとツール利用は同じ機能の呼び名です。信頼できる最小モデルは一つに定まりません。公開テストには独自の構成で4Bや8Bを高く評価するものもあります。監督なしで連続呼び出しを任せる前に、自分のツールで確認してください。',
          },
          {
            q: 'Qwen3.6やLlama 4のような新しいリリースはこの選択を変えますか?',
            a: '自動的には変わりません。Qwen3.6(27Bの密モデルと35Bモデル)は24GB環境の自然な候補です。PromptQuorumは2026年12月23日時点でQwen3.6の専用coder版を確認できませんでした。Llama 4 ScoutとMaverickは大型MoEで、ScoutはQ4で約55GBのVRAMが必要な別のクラスです。新しいモデルは自分の作業で評価してください。',
          },
          {
            q: 'ツール呼び出しに最適な小型ローカルモデルはどれですか？',
            a: '編集部の選定は、24GB GPUならGemma 4 26B(Ollamaで16〜19GB)、コード系ツールならQwen3-Coder 30B(19GB)です。16GBのマシンではGemma 4 12B(Ollamaで約8GB)などの小型モデルを試してください。Llama 3.2 3B(2GB)は単純な分類向けで、呼び出しに使う前に確認が必要です。',
          },
          {
            q: 'ローカルLLMのツール呼び出し精度はどう測定しますか？',
            a: 'ハーネスを固定してモデルだけを変えます。実際に使うMCPサーバーやツールを選び、ツールごとに30〜50のタスク(単発、複数ステップ、並列)を作り、各3回実行して4項目(スキーマ準拠、正しいツール、正しい引数、実行成功)を採点します。数値は幅で示してください。BFCLなどは候補の絞り込みに使い、最終判断は自分のプロンプトで行います。',
          },
          {
            q: 'ローカルのツール呼び出しに最適なプラットフォームは？Ollama、LM Studio、llama.cpp、vLLMで有効にするには？',
            a: 'PromptQuorumはこれらのランタイムを順位付けしていません。ツール呼び出しはモデルの特性であると同時にランタイムの設定です。Ollamaではページに`tools`があるモデルを選び、`tools`配列を送ります。LM Studioではハンマーバッジのモデルを選び、呼び出しが`content`ではなく`tool_calls`に届くか確認します。llama.cppでは`llama-server`を`--jinja`で起動します。vLLMでは`--enable-auto-tool-choice`と対応する`--tool-call-parser`を指定します。2026年12月23日に読んだ各プロジェクトの文書に基づきます。',
          },
          {
            q: '7B未満のモデルでツール呼び出しはできますか？',
            a: '公開テストでは対応できる例があります。jdhodges(2026年3月19日)は40件でQwen3.5 4Bを97.5%、日本の検証記事(2026年10月11日)は6GB GPUで3ビットのQwen3 8Bを93%、同じ記事でLlama 3.2を71%と報告しています。世代、テンプレート、採点で結果が変わるため、自分のツールで試してください。',
          },
          {
            q: 'ツール呼び出し対応を掲げる新しいローカルモデルは?',
            a: '2026年12月23日時点で、Hugging FaceのQwen3.6-27Bモデルカード(Apache-2.0、2026年4月)はツール呼び出しに優れると記し、Ollamaライブラリは`qwen3.6:27b`と`qwen3.6:35b`を`tools`付きで掲載しています。Qwen3.8-27Bのカード(2026年8月、Apache-2.0)はエージェント用途を説明し、OllamaにはQwen4 35B-A3Bが`tools`タグ付きであります。自分のツールで試す候補として扱ってください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          '[OllamaをMCPで使用して、データベースと APIをローカル Agent設定2026に接続](/ja/power-local-llm/local-ai-agents-with-mcp) — 実践実装; 上記のモデルがツール呼び出しをするプロトコルレイヤー。',
          '[2026年のローカルAIエージェント: 実際に機能するもの(そして依然として失敗するもの)](/ja/power-local-llm/autonomous-local-agents-actually-work) — より広いコンテキスト; ツール呼び出し信頼性がエージェントループステップ全体で構成される方法。',
          '[Continue.dev vs Cline vs Aider: ベストローカルコーディングAgent2026](/ja/power-local-llm/continue-dev-vs-cline-vs-aider-local) (Continue.devは開発を終了しています、最終版2.0.0、2026年6月) — 隣接ハーネス比較。',
          '[GitHub Copilotをローカル LLMに置き換える](/ja/power-local-llm/replace-github-copilot-with-local-llm) — 上記のツール呼び出しモデルの適用ユースケース。',
          '[Ollamaのトップオープンソースモデル](/ja/local-llms/top-open-source-models-ollama) — より広いモデル権限。',
          '[LLM量子化の解説](/ja/local-llms/llm-quantization-explained) — 量子化の仕組みとQレベルの意味。',
          '[Nanobrowserレビュー](/ja/power-local-llm/nanobrowser-review) — ローカルのOllamaやLM Studioのモデルを含め、接続するモデルがツール呼び出しに対応している必要があるとドキュメントに記載されているブラウザーエージェント。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: '2026年工具调用本地模型对比',
    seoTitle: '2026工具调用小型本地LLM对比:MCP指南',
    intro:
      '本地智能体能否完成任务,很大程度取决于工具调用是否可靠:模型要么输出格式正确的调用,要么不能。本指南对比五个在文档中说明支持工具调用的开放权重模型(Gemma 4 26B、GLM-4.7-Flash、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B),引用第三方公开测试,并按显存预算说明应先尝试哪一个。',
    metaDescription:
      '哪个小型本地LLM适合工具调用?按下载大小、上下文窗口和第三方测试对比Gemma 4 26B、GLM-4.7-Flash、Qwen3与Llama 3.3。',
    twitterDescription:
      '对比5个文档说明支持工具调用的本地模型:Gemma 4、GLM-4.7-Flash、Qwen3、Qwen3-Coder、Llama 3.3。大小、上下文与第三方测试。',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      '使用MCP、Cline或自定义编排构建本地代理的开发者，需要一个在文件系统、数据库、浏览器和GitHub工作流中可靠的工具调用模型。',
    readTime: '阅读约12分钟',
    educationalLevel: 'Advanced',
    primaryTerm: '本地工具调用模型',
    targetKeywords: [
      '最佳本地模型工具调用',
      'Gemma 4 vs Qwen3工具调用',
      'MCP模型基准',
      '本地LLM函数调用2026',
      'GLM-4.7工具调用',
      'Qwen3-Coder MCP',
    ],
    leadAnswerBlock:
      '**24GB显卡可以先试Gemma 4 26B:官方文档说明支持原生函数调用,在Ollama中下载大小为16–19GB。代码任务我们选Qwen3-Coder 30B,长上下文选GLM-4.7-Flash,Qwen3 32B为备选,Llama 3.3 70B仅适合48GB以上显存。以上为依据公开功能说明的编辑推荐。**',
    quickAnswerTop: {
      zh: {
        question: '2026年最佳的本地工具调用模型是什么？',
        answer:
          '**Gemma 4 26B**是2026年24GB设备上我们编辑首推的模型:Google文档说明支持原生函数调用,采用Apache 2.0许可,Ollama下载大小16–19GB。长输入选**GLM-4.7-Flash**(19GB,Ollama中198K上下文),编程智能体选**Qwen3-Coder 30B**(19GB,256K),**Qwen3 32B**(20GB)是通用备选,48GB以上显存可考虑**Llama 3.3 70B**(43GB)。我们没有测试这些模型,请用您自己的工具验证。',
        bullets: [
          '按显存的编辑推荐:24GB → Gemma 4 26B;长上下文 → GLM-4.7-Flash;代码 → Qwen3-Coder 30B;48GB以上 → Llama 3.3 70B。',
          '五个模型均由开发方或Ollama模型库标明支持工具。',
          '`tools`标签或模型卡说明只表示模型能调用工具,不代表可靠程度。',
          '下载大小只是下限:上下文窗口还需要额外内存。',
          '格式:支持情况取决于模型、运行时和框架,请验证您的组合。',
          '公开测试使用的指标不同,数字只应在同一测试内比较。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速要点', anchor: '#quick-facts' },
      { label: '本地模型的工具调用意味着什么', anchor: '#what-tool-calling' },
      { label: '推荐是如何得出的', anchor: '#methodology' },
      { label: '直接比较', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: '工具调用不工作的模型', anchor: '#non-starters' },
      { label: '工具调用格式比较', anchor: '#format-comparison' },
      { label: '运行时层', anchor: '#runtime-layer' },
      { label: '其他已发布测试', anchor: '#other-tests' },
      { label: '常见错误', anchor: '#common-mistakes' },
      { label: '来源', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '延伸阅读', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: '下方幻灯片涵盖:5个文档说明支持工具调用的本地模型(Gemma 4 26B、GLM-4.7-Flash、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B)在Ollama中的大小和上下文窗口、按显存的编辑推荐、调用格式以及5个常见错误。可下载PDF作为参考卡。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**五个文档说明支持工具调用的模型:** Gemma 4 26B、GLM-4.7-Flash、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B。',
          '**24GB设备的默认选择是Gemma 4 26B:** 原生函数调用,Apache 2.0,Ollama中16–19GB。',
          '**长上下文选GLM-4.7-Flash:** 30B级MoE模型,MIT许可,Ollama中198K上下文。',
          '**代码任务选Qwen3-Coder 30B:** 模型卡介绍了配合Cline等平台的智能体编程。',
          '**Llama 3.3 70B需要大型硬件:** Ollama中Q4_K_M为43GB。',
          '**依赖之前先测试:** 用模型文档给出的模板运行您自己的工具。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速要点',
        items: [
          '**编辑默认推荐(24GB显存):** Gemma 4 26B,下载16–19GB,256K上下文。',
          '**长上下文:** GLM-4.7-Flash,19GB(Q4_K_M),Ollama中198K。',
          '**代码:** Qwen3-Coder 30B,19GB(Q4_K_M),256K上下文。',
          '**五者中最大:** Llama 3.3 70B,43GB(Q4_K_M),128K上下文。',
          '**小型选项:** Llama 3.2 3B,Ollama中2GB,用于简单分类步骤。',
          '**量化:** 建议从Q4_K_M开始。',
          '**可靠性:** 我们不发布自有成功率,请参见下文第三方测试。',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: '本地模型的工具调用意味着什么',
        content:
          '**工具调用是模型发出命名工具及其参数的结构化JSON——将聊天模型变为代理的LLM端能力。** MCP、OpenAI工具、Anthropic工具和Cline的XML都是相同底层技能的有线格式表达。',
        items: [
          '**模型需要的能力：** 读取工具模式，判断用户请求是否映射到工具调用，并发出结构化响应命名工具并提供与模式匹配的参数。不是包含工具调用形文本的自由散文——工具框架可以不用启发式分析的结构化对象。',
          '**有线格式变化；能力不变。** 在OpenAI的JSON工具格式上可靠执行工具调用的模型通常在Cline的XML和MCP的JSON-RPC上也可靠执行。能力转移；重新格式化失败是表面的。',
          '**工具调用训练很重要。** 开发方会在模型卡中说明,Ollama模型库也会给这类模型加上`tools`标签。选型时应首先检查这一点。',
          '**为什么对代理特别重要：** 代理循环是工具调用的序列。即使95%的单个调用可靠性也会复合——8个步骤在95%处成功~66%的时间。为复合计划——保持计划地平线短、使用批准网关并倾向于最小可靠模型处理最长现实地平线。',
          '提高任何兼容模型的工具调用可靠性的提示技术，参见[思维链提示](/zh/prompt-engineering/chain-of-thought-prompting)和[思维树和ReAct](/zh/prompt-engineering/tree-of-thought-and-react)——两者都降低模型选择错误工具或提供错误参数的速率。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '工具调用是发出命名工具及提供与其模式匹配的参数的结构化JSON的LLM端能力；MCP、OpenAI工具和Cline的XML是相同技能表达。',
          },
          {
            type: 'plain-terms',
            text: '支持工具调用的模型能读取可用工具列表,判断哪个工具符合请求,并输出包含工具名称和参数的结构化响应。传输格式(JSON、XML、JSON-RPC)由框架决定;调用是否正确还取决于模型及其聊天模板。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '单个调用可靠性在代理循环中复合。95%的单个调用率在8个步骤中成功~66%的时间。为复合计划——保持计划地平线短、使用批准网关并倾向于最小可靠模型处理最长现实地平线。',
          },
        ],
        image: '/images/tool-calling-what-is-it-zh.svg',
        imageCaption: '工具调用5步流程：用户提示 → LLM读取可用工具Schema → 输出指定工具和参数的结构化JSON → 框架对照Schema验证 → 工具执行（文件系统、数据库、浏览器、API）。线格式可变，LLM底层能力不变。',
      },
      methodology: {
        id: 'methodology',
        title: '推荐是如何得出的',
        content:
          '**这些是依据公开文档的编辑推荐。PromptQuorum没有对这些模型做过测试或基准评测。** 依据见“来源”所列页面。',
        items: [
          '**工具支持:** 模型卡中的说明,或Ollama模型库中的`tools`标签。',
          '**大小与上下文:** 2026年12月26日Ollama模型库所列数值。',
          '**许可与侧重:** 按开发方描述,例如代码或长上下文。',
          '**性能数字:** 仅来自第三方测试,并注明作者和配置。',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '直接比较：2026年5个工具调用模型',
        content:
          '**五者的差异主要在大小、上下文窗口和侧重点。** 表中为文档事实,最后一列是我们的编辑判断。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '24GB通用场景试Gemma 4 26B,长上下文试GLM-4.7-Flash,代码试Qwen3-Coder 30B,备选为Qwen3 32B,48GB以上显存可试Llama 3.3 70B。',
          },
          {
            type: 'plain-terms',
            text: '五者都在文档中说明支持工具调用,区别在于内存占用和开发方设定的用途。调用出错的频率取决于工具、模板和运行时,需要您自己测量。',
          },
        ],
        columns: [
          '模型',
          '下载大小(Ollama)',
          '上下文(Ollama)',
          '编辑推荐用途',
        ],
        rows: [
          { "模型": "Gemma 4 26B", "下载大小(Ollama)": "16–19 GB", "上下文(Ollama)": "256K", "编辑推荐用途": "通用智能体,24GB" },
          { "模型": "GLM-4.7-Flash", "下载大小(Ollama)": "19 GB", "上下文(Ollama)": "198K", "编辑推荐用途": "长输入" },
          { "模型": "Qwen3 32B", "下载大小(Ollama)": "20 GB", "上下文(Ollama)": "40K", "编辑推荐用途": "通用备选" },
          { "模型": "Qwen3-Coder 30B", "下载大小(Ollama)": "19 GB", "上下文(Ollama)": "256K", "编辑推荐用途": "编程智能体" },
          { "模型": "Llama 3.3 70B", "下载大小(Ollama)": "43 GB", "上下文(Ollama)": "128K", "编辑推荐用途": "大型硬件,48GB+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B:24GB设备的默认选择',
        content:
          '**我们建议首先安装Gemma 4 26B。** Google的模型卡说明支持原生函数调用,Ollama模型库标有`tools`标签。',
        items: [
          '**文档参数:** 26B A4B(混合专家),256K上下文,Apache 2.0。',
          '**大小:** Ollama中16–19GB,因此24GB显卡留给上下文的空间有限。',
          '**适用场景:** 通用智能体、文档处理、邮件分类、文件与数据库工具。',
          '**配置较低的机器:** Gemma 4 12B在Ollama中约8GB。',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash:长上下文之选',
        content:
          '**输入很长时,我们选GLM-4.7-Flash。** 它是30B级混合专家模型;Ollama模型库列出198K上下文和`tools`标签。',
        items: [
          '**文档参数:** MIT许可;模型卡给出vLLM使用的`glm47`解析器。',
          '**大小:** Ollama中Q4_K_M为19GB;长上下文需要多得多的内存。',
          '**第三方结果:** jdhodges的测试(2026年3月19日)报告40个用例通过95%。',
          '**适用场景:** 长文档和大型代码库上的智能体任务。',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B:通用备选',
        content:
          '**Qwen3 32B适合兼顾通用工作与少量代码的场景。** 其模型卡称Qwen3擅长工具调用。',
        items: [
          '**文档参数:** Apache 2.0;模型卡称原生32K上下文,使用YaRN可达131K。',
          '**大小:** Ollama中20GB。',
          '**工具链:** 模型卡推荐Qwen-Agent,它负责工具调用模板和解析器。',
          '**适用场景:** 用一个模型处理混合任务。',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B:代码之选',
        content:
          '**面向代码的智能体工作,我们选Qwen3-Coder 30B。** 模型卡介绍了智能体编程、对Cline等平台的支持以及专门的函数调用格式。',
        items: [
          '**文档参数:** Apache 2.0,原生256K上下文。',
          '**大小:** Ollama中Q4_K_M为19GB。',
          '**内存:** 模型卡建议内存不足时缩短上下文。',
          '**适用场景:** 编程智能体、仓库重构、调试。',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B:大型选项',
        content:
          '**只有硬件足够时才值得尝试Llama 3.3 70B。** Ollama模型库标有`tools`标签。',
        items: [
          '**大小:** Ollama中Q4_K_M为43GB,128K上下文。',
          '**硬件:** 需准备48GB以上显存,或64GB以上统一内存。',
          '**第三方结果:** Docker(2025年6月30日)给出的工具选择F1为0.607,低于同一测试中Qwen3 14B的0.971。',
          '**适用场景:** 已用自身任务验证过的大型配置。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '模型越大不代表工具调用越好。在为额外内存付费之前,请用自己的工具与26B–32B模型做对比。',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: '工具调用不工作的模型',
        content:
          '**三种情况常导致工具调用失败。** 在归咎于框架之前先检查它们。',
        items: [
          '**很小的模型。** 公开测试结果差异很大;把7B以下模型用于多步计划前,请先用自己的工具验证。',
          '**没有文档支持的模型。** 若无`tools`标签或模型卡说明,调用可能以纯文本输出。',
          '**过度量化。** 建议从Q4_K_M开始。Docker称,在两种版本都测过的模型上,量化与未量化版本没有显著差异。',
          '**聊天模板或解析器错误:** 调用以纯文本返回或无法解析。见下文运行时层。',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: '工具调用格式：相同技能，不同有线格式',
        content:
          '**格式选择是框架与协议层面的决定。** 支持情况取决于模型、运行时和框架,请验证实际使用的组合。',
        columns: ['格式', '在哪里看到', '严格?', '对格式错误的宽容'],
        rows: [
          { '格式': 'OpenAI工具(JSON)', '在哪里看到': 'OpenAI API', '严格?': '模式验证', '对格式错误的宽容': '表面错误; 模型重试' },
          { '格式': 'Cline XML工具块', '在哪里看到': 'Cline VS Code扩展', '严格?': '非常严格', '对格式错误的宽容': '循环停滞,直到调用被修正' },
          { '格式': 'MCP JSON-RPC 2.0', '在哪里看到': 'Goose、Cline、LM Studio', '严格?': '模式验证', '对格式错误的宽容': '表面错误; 模型重试; 生态收敛的有线格式' },
          { '格式': 'Aider SEARCH/REPLACE块', '在哪里看到': 'Aider CLI', '严格?': '模式匹配、逐字', '对格式错误的宽容': '拒绝并重试' },
        ],
        items: [
          '**验证方法:** 在打算使用的框架中运行几个您自己的任务。',
          '**含义：** 选择您的工具框架原生支持的格式，不是您的模型。模型是负重变量。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '选择你的工具框架原生支持的格式。工具框架的使用体验（逐步批准、审计记录、IDE 集成）对实际效果也很重要。',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: '可靠的模型为何仍会失败：运行时层',
        content:
          '**在一种配置下调用良好的模型,换一种配置可能失败,因为运行时需要把模型输出转换成结构化调用。** 以下设置来自四个运行时的文档,阅读日期为2026年12月23日。',
        items: [
          '**llama.cpp：** 其function calling文档称，工具调用需要`--jinja`参数，才会使用模型的聊天模板。带有内置处理器的模型（文档列出Llama 3.x、Qwen 2.5、Hermes风格模型、Mistral Nemo和GPT-OSS）按原生方式解析，其余回退到通用处理器。同一文档还警告，KV缓存的极端量化（例如`-ctk q4_0`）可能损害工具调用。',
          '**vLLM：** 文档要求`--enable-auto-tool-choice`，并配合与模型匹配的`--tool-call-parser`（例如`hermes`、`llama3_json`或`qwen3_xml`）。文档指出，解析器保证的是可解析的调用，而不是高质量的调用。Hugging Face上的Qwen3.6-27B模型卡为vLLM列出`--tool-call-parser qwen3_coder`。',
          '**LM Studio：** 其工具使用文档区分原生支持的模型（带锤子标志）和默认支持的模型。输出无法解析时，调用会以纯文本出现在`content`中，而不是`tool_calls`中。',
          '**Ollama：** Ollama模型库的每个模型页面都列出其能力。`tools`标签表示该模型可通过聊天API的`tools`字段使用，该API也支持并行调用和流式输出。测试模型前先查看这个标签。模型库页面示例：[Qwen3.6](https://ollama.com/library/qwen3.6)，2026年12月23日读取。',
          '**模板不匹配看起来像模型失败：** jdhodges的测试（见下文）把xLAM-2 8B（15%）和Hammer 2.1 7B（20%）在LM Studio中的低分归因于聊天模板兼容性，而非模型本身。如果某个模型的得分远低于其公布的数字，请在其作者有文档说明的运行时和模板上再测。',
          '**工具数量：** [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026)报告称，启用的工具或MCP服务器越多，工具选择越困难。[InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/)报告称，在较小模型上定义大量工具时，虚构的函数名出现得更频繁，并建议7B模型的工具数量保持在5到10个以下（两者均于2026年12月23日读取）。PromptQuorum没有测量这一点；只开放任务需要的MCP工具。',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: '其他已发布测试的对比',
        content:
          '**公开测试衡量工具调用的方式各不相同。** PromptQuorum于2026年12月23日阅读了以下三篇。数字为各作者所得,彼此不可比。',
        columns: ['测试', '设置', '报告结果'],
        rows: [
          { '测试': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)，2025年6月30日', '设置': '21个模型，3,570项测试，MacBook Pro M4 Max 128GB', '报告结果': 'Qwen3 14B Q4_K_M F1 0.971；Llama 3.3 70B 0.607' },
          { '测试': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/)，2026年3月19日', '设置': '13个模型，40个用例，LM Studio，AMD AI Max+ 395', '报告结果': 'Qwen3.5 4B 97.5%；GLM-4.7-Flash 95%；Qwen3 8B 85%' },
          { '测试': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd)，2026年10月11日', '设置': 'Ollama，6GB GPU，42个用例，每个模型5次', '报告结果': 'Qwen3 8B 3位 93%；gemma4:latest 78%；Llama 3.2 71%' },
        ],
        items: [
          '**Docker(2025年6月30日):** 在3,570项测试中以F1评估工具选择。Qwen3 14B Q4_K_M达到0.971,每次交互约142秒;Llama 3.3 70B Q4_K_M在该框架中为0.607。Docker称,在两种版本都测过的模型上,量化与未量化版本没有显著差异。',
          '**jdhodges（2026年3月19日）：** 在LM Studio中用40个用例评估13个模型。Qwen3.5 4B通过97.5%，GLM-4.7-Flash通过95%。作者发现，在该组测试中模型大小并不能预测质量；3.4GB的Qwen3.5 4B胜过更大的模型。',
          '**sumikaapp（日语，2026年10月11日）：** 在Ollama上用6GB GPU，每个模型把42个用例各运行5次。3位量化的Qwen3 8B达到93%（Q4_K_M为84%），gemma4:latest为78%，Llama 3.2 3B为71%，gemma4:e2b-it-qat为41%。',
          '**对本页的含义:** 各测试的模型代际、聊天模板和评分方式不同;在采用或排除某个模型前,请用文档给出的模板和自己的工具测试。',
          '**韩语文章：** brunch.co.kr上的一篇文章（[链接](https://brunch.co.kr/@2a50c213d2ac47c/118)，2026年6月26日）称，Qwen 3.5 9B在RTX 4060 Ti 8GB上进行使用工具的编程任务时陷入重复循环；作者还提到，27B到35B级别的模型据称在编程上“没有大问题”（转述，PromptQuorum没有测试）。一篇velog教程（[链接](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent)，2026年4月19日）指出，在vLLM上使用Qwen3.6-35B-A3B时必须使用`qwen3_coder`工具调用解析器。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '工具调用模型选择中常见错误',
        items: [
          '**错误1: 因工具调用故障责怪工具框架。** 症状（格式错误XML、转述SEARCH块、不匹配开放文件的围栏代码）在工具框架间以不同表面形式显示；原因通常是缺少工具调用训练的模型。首先切换模型；仅在确认模型在其他地方可靠工具调用时切换工具框架。',
          '**错误2:为塞进小显卡而过度量化。** 应把模型与量化级别一起选择,并用自己的任务比较低位大模型与Q4_K_M小模型。',
          '**错误3:以为“简单”的工具调用任何小模型都能完成。** 即使单步任务,也要用实际使用的模型和模板验证。',
          '**错误4: 忽略链式工具调用复合。** 95%复合跨代理循环步骤。8步任务在95%处成功~66%的时间。为复合计划——保持计划地平线短、使用批准网关并倾向于最小可靠模型处理最长现实地平线。',
          '**错误5:追逐排行榜数字而忽视MCP可靠性。** 公开基准(BFCL、ToolBench)有参考价值,但不能直接套用到MCP服务器任务。真正的基准是您的实际工作。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — JSON-RPC模式、传输与生命周期定义。',
          '[Berkeley函数调用排行榜(BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — 公共函数调用基准; 有用的方向信号，不是MCP等价。',
          '[Ollama模型库](https://ollama.com/library) — 模型可用性、工具调用支持标志、上述量化级别。',
          '[modelcontextprotocol/servers GitHub仓库](https://github.com/modelcontextprotocol/servers) — MCP参考服务器。sqlite、puppeteer和github服务器现已[归档](https://github.com/modelcontextprotocol/servers-archived)。',
          '模型页面(2026年12月26日阅读): [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Ollama工具调用文档](https://docs.ollama.com/capabilities/tool-calling) — `tools`字段、并行调用和流式输出；2026年12月23日读取。',
          '[llama.cpp function calling文档](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`、原生处理器和KV缓存警告；2026年12月23日读取。',
          '[vLLM工具调用文档](https://docs.vllm.ai/en/latest/features/tool_calling/) — 自动工具选择和解析器；2026年12月23日读取。',
          '[LM Studio工具使用文档](https://lmstudio.ai/docs/developer/openai-compat/tools) — 原生支持与默认支持；2026年12月23日读取。',
          '[Qwen3.6-27B模型卡](https://huggingface.co/Qwen/Qwen3.6-27B) — 工具调用表述和vLLM启动参数；2026年12月23日读取。',
          '[Qwen3.8-27B模型卡](https://huggingface.co/Qwen/Qwen3.8-27B) — 许可证和智能体用途描述；2026年12月23日读取。',
          '[Ollama模型库：Qwen3.6](https://ollama.com/library/qwen3.6) — 标签和能力；2026年12月23日读取。',
          '[Ollama模型库：Qwen4](https://ollama.com/library/qwen4) — 标签和能力；2026年12月23日读取。',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — 21个模型的评估，2025年6月30日；2026年12月23日读取。',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — LM Studio评估，2026年3月19日；2026年12月23日读取。',
          '[note.com上的sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — 日语Ollama对比，2026年10月11日；2026年12月23日读取。',
          '[brunch.co.kr：本地LLM能做什么、不能做什么](https://brunch.co.kr/@2a50c213d2ac47c/118) — 关于8GB GPU上9B模型的韩语文章，2026年6月26日；2026年12月23日读取。',
          '[velog：Qwen3.6、vLLM与工具调用教程](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — 解析器设置，2026年4月19日；2026年12月23日读取。',
          '[NeverCodeAlone：MCP与工具处理的模型](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — 从业者关于模板、解析器和工具数量的笔记；2026年12月23日读取。',
          '[InsiderLLM：本地LLM的function calling](https://insiderllm.com/guides/function-calling-local-llms/) — 从业者关于运行时和工具列表的指南；2026年12月23日读取。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '2026年本地工具调用中最高成功率的模型是什么？',
            a: '我们不发布自有成功率。公开测试中,jdhodges(2026年3月19日)报告在40个用例上Qwen3.5 4B为97.5%、GLM-4.7-Flash为95%,Docker(2025年6月30日)报告Qwen3 14B的F1为0.971。两者指标不同,请用自己的工具测试候选模型。',
          },
          {
            q: 'Gemma 4的原生工具调用不需要提示技巧就能工作吗？',
            a: 'Google的模型卡说明支持原生函数调用,Ollama模型库中的Gemma 4带有`tools`标签,因此通过运行时的工具接口传入工具即可。额外指令是否有帮助取决于框架和工具。',
          },
          {
            q: 'Llama 3.3 70B能否可靠执行工具调用？',
            a: 'Ollama模型库标有`tools`标签,因此可以调用工具。Q4_K_M下载大小为43GB。Docker(2025年6月30日)给出的工具选择F1为0.607,依赖它之前请先用自己的任务验证。',
          },
          {
            q: '哪个模型最擅长并行函数调用?',
            a: '我们没有这五个模型并行调用的对比数据。Ollama的工具调用文档介绍了并行调用;模型能否用好,需要用您自己的提示词验证。',
          },
          {
            q: '量化版本在工具调用中性能更差吗？',
            a: '取决于模型。Docker(2025年6月30日)称在两种版本都测过的模型上没有显著差异。llama.cpp文档提醒,极端的KV缓存量化可能影响工具调用。建议从Q4_K_M开始。',
          },
          {
            q: '我可以微调更小模型以获得更好的工具调用吗？',
            a: '可以,但作为第一步通常不划算。先选用文档说明支持工具调用的模型。若有特定领域的工具,可用自己的测试提示词评估一个小型LoRA。',
          },
          {
            q: '哪个模型对JSON输出最可靠？',
            a: '可靠的JSON输出与可靠的工具调用相关但并不等同。我们没有比较这些模型的JSON输出,请分别测试。',
          },
          {
            q: '工具调用是否在仅CPU设置中工作？',
            a: '技术上可以,但智能体循环消耗大量token,纯CPU设备处理多步任务会很慢。用小模型做评估和简单分类没问题。日常使用智能体,GPU或Apple Silicon统一内存更实际。',
          },
          {
            q: 'Cline反复出现工具调用失败——是模型问题还是提示词问题？',
            a: '两种都有可能。Cline建议用新的提示引导它,值得试一次。如果同一任务持续失败,请检查工具支持、聊天模板和量化级别,然后用另一个模型原样运行同一提示。若失败消失,原因很可能不在提示词。',
          },
          {
            q: '哪些开源模型支持工具调用？最小的是哪个？',
            a: '这里的五个模型都是开放权重,可离线运行;函数调用和工具使用是同一能力的两种叫法。并不存在唯一的“最小可靠模型”:一些公开测试在其自身配置下对4B和8B模型评价很高。在让最小候选模型无人监督地串联调用前,请用自己的工具验证。',
          },
          {
            q: 'Qwen3.6或Llama 4等较新版本会改变这些推荐吗？',
            a: '不会自动改变。Qwen3.6(27B稠密模型和35B模型)是24GB设备的自然候选。2026年12月23日PromptQuorum未发现专门的Qwen3.6 coder版本。Llama 4 Scout和Maverick是大型MoE模型,Scout在Q4下约需55GB显存,属于另一硬件级别。请用自己的任务评估新模型。',
          },
          {
            q: '工具调用最佳的小型本地模型是哪个？',
            a: '编辑推荐:24GB显卡用Gemma 4 26B(Ollama中16–19GB),代码类工具用Qwen3-Coder 30B(19GB)。16GB机器可试Gemma 4 12B(Ollama中约8GB)等更小模型。Llama 3.2 3B(2GB)可做简单分类,用于工具调用前请先验证。',
          },
          {
            q: '如何测试本地 LLM 的工具调用准确率？',
            a: '固定框架,只更换模型。选取实际使用的MCP服务器或工具,每个工具编写30–50个任务(单次调用、多步计划、并行调用),每个运行3次,从四项评分:符合模式、工具正确、参数正确、执行成功。结果用区间表示。BFCL等公开套件用于初筛,最终以自己的提示词为准。',
          },
          {
            q: '本地工具调用的最佳平台是什么？如何在Ollama、LM Studio、llama.cpp或vLLM中启用？',
            a: 'PromptQuorum没有给这些运行时排名。工具调用既是模型特性,也是运行时设置。在Ollama中选择页面标有`tools`的模型,并在请求中发送`tools`数组。在LM Studio中优先选带锤子徽章的模型,并确认调用出现在`tool_calls`而不是`content`中。在llama.cpp中用`--jinja`启动`llama-server`。在vLLM中用`--enable-auto-tool-choice`和匹配的`--tool-call-parser`启动。以上来自各项目文档,阅读日期为2026年12月23日。',
          },
          {
            q: '7B以下的模型能处理工具调用吗？',
            a: '公开测试中部分可以:jdhodges(2026年3月19日)报告Qwen3.5 4B在40个用例上为97.5%,一篇日文测试(2026年10月11日)报告6GB显卡上3位量化的Qwen3 8B为93%,同一日文测试中Llama 3.2为71%。结果因代际、模板和评分而异,请用自己的工具测试。',
          },
          {
            q: '哪些较新的本地模型标明支持工具调用?',
            a: '截至2026年12月23日,Hugging Face上的Qwen3.6-27B模型卡(Apache-2.0,2026年4月)称该模型擅长工具调用,Ollama模型库列出带`tools`的`qwen3.6:27b`和`qwen3.6:35b`。Qwen3.8-27B模型卡(2026年8月,Apache-2.0)介绍了智能体用途,Ollama列出带`tools`标签的Qwen4 35B-A3B。请把它们当作候选,用自己的工具测试。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[通过MCP连接Ollama到数据库和API：本地代理设置2026](/zh/power-local-llm/local-ai-agents-with-mcp) — 实践实现; 上述模型工具调用的协议层。',
          '[2026年本地AI代理：实际工作(及仍然失败)的](/zh/power-local-llm/autonomous-local-agents-actually-work) — 更广方针; 工具调用可靠性如何跨代理循环步骤复合。',
          '[Continue.dev对Cline对Aider：最佳本地代码代理2026](/zh/power-local-llm/continue-dev-vs-cline-vs-aider-local) (Continue.dev 已停止开发，最终版本 2.0.0，2026 年 6 月) — 相邻工具框架比较。',
          '[用本地LLM替换GitHub Copilot](/zh/power-local-llm/replace-github-copilot-with-local-llm) — 上述工具调用模型的应用用例。',
          '[Ollama顶部开源模型](/zh/local-llms/top-open-source-models-ollama) — 更广模型权限。',
          '[LLM量化详解](/zh/local-llms/llm-quantization-explained) — 量化原理与各Q级别的含义。',
          '[Nanobrowser点评](/zh/power-local-llm/nanobrowser-review) — 一款浏览器智能体，其文档称所连接的模型必须支持工具调用，本地 Ollama 和 LM Studio 模型同样如此。',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Mejores modelos locales para tool calling en 2026: comparativa',
    seoTitle: 'Mejores LLM locales pequeños para tool calling 2026: guía MCP',
    intro:
      'La fiabilidad de las llamadas a herramientas decide en buena parte si un agente local termina la tarea o se atasca: el modelo genera llamadas bien formadas o no. Esta guía compara cinco modelos open-weight con tool calling documentado (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), cita pruebas publicadas por terceros e indica cuál probar primero según tu VRAM.',
    metaDescription:
      '¿Qué LLM local pequeño para tool calling? Gemma 4 26B, GLM-4.7-Flash, Qwen3 y Llama 3.3 comparados por tamaño, contexto y pruebas de terceros.',
    twitterDescription:
      '5 modelos locales con tool calling documentado: Gemma 4, GLM-4.7-Flash, Qwen3, Qwen3-Coder, Llama 3.3. Tamaños, contexto y pruebas de terceros.',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'Desarrolladores que construyen agentes locales con MCP, Cline u orquestaciones personalizadas y necesitan elegir un modelo de Tool Calling que funcione de forma fiable en flujos de trabajo de sistema de archivos, base de datos, navegador y GitHub.',
    readTime: '12 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'modelo local para tool calling',
    targetKeywords: [
      'mejor modelo local tool calling',
      'gemma 4 vs qwen3 tool calling',
      'benchmarks modelo mcp',
      'llm local function calling 2026',
      'glm-4.7 tool calls',
      'qwen3-coder mcp',
    ],
    leadAnswerBlock:
      '**Con una GPU de 24 GB, empieza por Gemma 4 26B: su llamada a funciones nativa está documentada y la descarga en Ollama ocupa 16–19 GB. Qwen3-Coder 30B es nuestra elección para código, GLM-4.7-Flash para contextos largos, Qwen3 32B una alternativa y Llama 3.3 70B solo con 48 GB de VRAM o más. Son elecciones editoriales basadas en funciones documentadas.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué modelo local es el mejor para Tool Calling en 2026?',
        answer:
          '**Gemma 4 26B** es nuestra primera elección editorial para un equipo de 24 GB en 2026: Google documenta la llamada a funciones nativa, la licencia es Apache 2.0 y la descarga en Ollama ocupa 16–19 GB. **GLM-4.7-Flash** (19 GB, 198K de contexto en Ollama) es para entradas largas, **Qwen3-Coder 30B** (19 GB, 256K) para agentes de código, **Qwen3 32B** (20 GB) una alternativa general y **Llama 3.3 70B** (43 GB) la opción a partir de 48 GB de VRAM. No hemos probado estos modelos; prueba tu elección con tus propias herramientas.',
        bullets: [
          'Elecciones editoriales por VRAM: 24 GB → Gemma 4 26B; contexto largo → GLM-4.7-Flash; código → Qwen3-Coder 30B; 48 GB o más → Llama 3.3 70B.',
          'Los cinco figuran con soporte de herramientas según su fabricante o la biblioteca de Ollama.',
          'Una etiqueta `tools` o una mención en la model card muestra que el modelo puede llamar herramientas, no con qué fiabilidad.',
          'El tamaño de descarga es solo el mínimo: la ventana de contexto necesita memoria adicional.',
          'Formatos: el soporte depende del modelo, el runtime y el harness; comprueba tu combinación.',
          'Las pruebas publicadas usan métricas distintas; compara sus cifras solo dentro de una misma prueba.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Qué significa Tool Calling para modelos locales', anchor: '#what-tool-calling' },
      { label: 'Cómo se hicieron estas elecciones', anchor: '#methodology' },
      { label: 'Comparativa directa', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: 'Modelos que no funcionan', anchor: '#non-starters' },
      { label: 'Comparativa de formatos de Tool Call', anchor: '#format-comparison' },
      { label: 'La capa de ejecución', anchor: '#runtime-layer' },
      { label: 'Otras pruebas publicadas', anchor: '#other-tests' },
      { label: 'Errores comunes', anchor: '#common-mistakes' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectura relacionada', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: 'La presentación de abajo cubre: 5 modelos locales con tool calling documentado (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), sus tamaños y ventanas de contexto en Ollama, las elecciones editoriales según VRAM, los formatos de llamada y 5 errores comunes. Descarga el PDF como ficha de referencia.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Cinco modelos con tool calling documentado:** Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B.',
          '**Gemma 4 26B es nuestra opción por defecto para 24 GB:** llamada a funciones nativa, Apache 2.0, 16–19 GB en Ollama.',
          '**GLM-4.7-Flash es nuestra elección para contexto largo:** modelo MoE de clase 30B, licencia MIT, 198K de contexto en Ollama.',
          '**Qwen3-Coder 30B es nuestra elección para código:** su model card describe programación agéntica con plataformas como Cline.',
          '**Llama 3.3 70B exige hardware grande:** 43 GB en Q4_K_M en Ollama.',
          '**Prueba antes de confiar:** ejecuta tus propias herramientas con el modelo y su plantilla documentada.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Opción editorial por defecto (24 GB de VRAM):** Gemma 4 26B, descarga de 16–19 GB, 256K de contexto.',
          '**Contexto largo:** GLM-4.7-Flash, 19 GB (Q4_K_M), 198K en Ollama.',
          '**Código:** Qwen3-Coder 30B, 19 GB (Q4_K_M), 256K de contexto.',
          '**El mayor de los cinco:** Llama 3.3 70B, 43 GB (Q4_K_M), 128K de contexto.',
          '**Opción pequeña:** Llama 3.2 3B, 2 GB en Ollama, para pasos de clasificación sencillos.',
          '**Cuantización:** aconsejamos empezar en Q4_K_M.',
          '**Fiabilidad:** no publicamos tasas de éxito propias; consulta las pruebas de terceros más abajo.',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: 'Qué significa Tool Calling para modelos locales',
        content:
          '**Tool calling es la capacidad del modelo de emitir JSON estructurado que nombra una herramienta y sus argumentos — la habilidad del lado LLM que convierte un modelo de chat en un agente.** MCP, las herramientas de OpenAI, las herramientas de Anthropic y el XML de Cline son expresiones en formato de wire de la misma habilidad subyacente.',
        items: [
          '**La habilidad que necesita el modelo:** leer un esquema de herramienta, decidir si la solicitud del usuario se corresponde con una llamada a herramienta y emitir una respuesta estructurada que nombre la herramienta y proporcione argumentos que coincidan con el esquema. No prosa libre con texto con forma de tool call — un objeto estructurado que el harness pueda analizar sin heurísticas.',
          '**El formato de wire varía; la habilidad no.** Un modelo que realiza tool calling de forma fiable en el formato JSON de herramientas de OpenAI suele también hacerlo de forma fiable en el XML de Cline y el JSON-RPC de MCP. La habilidad se porta; los fallos de reformateo son superficiales.',
          '**El entrenamiento en tool calling importa.** Los fabricantes lo indican en sus model cards y la biblioteca de Ollama marca esos modelos con la etiqueta `tools`. Es lo primero que conviene comprobar al elegir.',
          '**Por qué importa específicamente para los agentes:** un bucle de agente es una secuencia de tool calls. Incluso una tasa de fiabilidad por llamada del 95% se compone — ocho pasos al 95% termina exitosamente ~66% de las veces. Por eso los harnesses acotados con puertas de aprobación superan a los agentes autónomos en tareas reales: la aprobación humana recupera los fallos por llamada.',
          'Para las técnicas de prompting que mejoran la fiabilidad en tool calling en cualquier modelo conforme, consulta [prompting de cadena de pensamiento](/es/prompt-engineering/chain-of-thought-prompting) y [árbol de pensamiento y ReAct](/es/prompt-engineering/tree-of-thought-and-react) — ambas reducen la tasa a la que el modelo elige la herramienta incorrecta o proporciona argumentos erróneos.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tool calling es la habilidad del lado LLM de emitir JSON estructurado que nombra una herramienta y proporciona argumentos que coinciden con su esquema; MCP, las herramientas de OpenAI y el XML de Cline son expresiones en formato de wire de la misma habilidad.',
          },
          {
            type: 'plain-terms',
            text: 'Un modelo con tool calling lee la lista de herramientas disponibles, decide cuál encaja con la petición y genera una respuesta estructurada con el nombre de la herramienta y sus argumentos. El formato (JSON, XML, JSON-RPC) lo decide el harness; que la llamada sea correcta depende también del modelo y de su plantilla de chat.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'La fiabilidad por llamada se compone a lo largo del bucle de agente. Una tasa del 95% por llamada en 8 pasos termina exitosamente ~66% de las veces. Planifica la composición — mantén horizontes de plan cortos, usa puertas de aprobación y prefiere el modelo fiable más pequeño que gestione tu horizonte realista más largo.',
          },
        ],
        image: '/images/tool-calling-what-is-it-es.svg',
        imageCaption: 'Tool calling en 5 pasos: prompt del usuario → LLM lee los esquemas de herramientas disponibles → emite JSON estructurado con herramienta y argumentos → el harness valida contra el esquema → la herramienta se ejecuta (sistema de archivos, base de datos, navegador, API). El formato de wire varía; la habilidad LLM subyacente no.',
      },
      methodology: {
        id: 'methodology',
        title: 'Cómo se hicieron estas elecciones',
        content:
          '**Son elecciones editoriales basadas en documentación publicada. PromptQuorum no ha probado ni medido estos modelos.** La base son las páginas que figuran en Fuentes.',
        items: [
          '**Soporte de herramientas:** una mención en la model card o una etiqueta `tools` en la biblioteca de Ollama.',
          '**Tamaño y contexto:** valores de la biblioteca de Ollama el 26 de diciembre de 2026.',
          '**Licencia y enfoque:** según los describe el fabricante, por ejemplo código o contexto largo.',
          '**Cifras de rendimiento:** solo de pruebas de terceros, citadas con autor y configuración.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativa directa: Cinco modelos de Tool Calling en 2026',
        content:
          '**Los cinco se diferencian sobre todo en tamaño, contexto y enfoque.** La tabla recoge datos documentados; la última columna es nuestra lectura editorial.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Prueba Gemma 4 26B para uso general en 24 GB, GLM-4.7-Flash para contexto largo, Qwen3-Coder 30B para código, Qwen3 32B como alternativa y Llama 3.3 70B si tienes 48 GB de VRAM o más.',
          },
          {
            type: 'plain-terms',
            text: 'Los cinco documentan tool calling. Se diferencian en la memoria que requieren y en el uso para el que se crearon. La frecuencia de llamadas fallidas depende de tus herramientas, la plantilla y el runtime: mídela tú.',
          },
        ],
        columns: [
          'Modelo',
          'Descarga (Ollama)',
          'Contexto (Ollama)',
          'Nuestra elección para',
        ],
        rows: [
          { "Modelo": "Gemma 4 26B", "Descarga (Ollama)": "16–19 GB", "Contexto (Ollama)": "256K", "Nuestra elección para": "Agentes generales, 24 GB" },
          { "Modelo": "GLM-4.7-Flash", "Descarga (Ollama)": "19 GB", "Contexto (Ollama)": "198K", "Nuestra elección para": "Entradas largas" },
          { "Modelo": "Qwen3 32B", "Descarga (Ollama)": "20 GB", "Contexto (Ollama)": "40K", "Nuestra elección para": "Alternativa polivalente" },
          { "Modelo": "Qwen3-Coder 30B", "Descarga (Ollama)": "19 GB", "Contexto (Ollama)": "256K", "Nuestra elección para": "Agentes de código" },
          { "Modelo": "Llama 3.3 70B", "Descarga (Ollama)": "43 GB", "Contexto (Ollama)": "128K", "Nuestra elección para": "Hardware grande, 48 GB+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B: la opción por defecto para 24 GB',
        content:
          '**Gemma 4 26B es el modelo que sugerimos instalar primero.** La model card de Google describe llamada a funciones nativa y la biblioteca de Ollama lo muestra con la etiqueta `tools`.',
        items: [
          '**Documentado:** 26B A4B (mezcla de expertos), 256K de contexto, Apache 2.0.',
          '**Tamaño:** 16–19 GB en Ollama, así que una GPU de 24 GB deja poco margen para el contexto.',
          '**Uso:** agentes generales, procesamiento de documentos, triaje de correo, herramientas de archivos y bases de datos.',
          '**Equipo más pequeño:** Gemma 4 12B ocupa unos 8 GB en Ollama.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash: la elección para contexto largo',
        content:
          '**GLM-4.7-Flash es nuestra elección cuando la entrada es larga.** Es un modelo de mezcla de expertos de clase 30B; la biblioteca de Ollama indica 198K de contexto y la etiqueta `tools`.',
        items: [
          '**Documentado:** licencia MIT; la model card indica el parser `glm47` para vLLM.',
          '**Tamaño:** 19 GB en Q4_K_M en Ollama; los contextos largos requieren mucha más memoria.',
          '**Resultado de terceros:** la prueba de jdhodges (19 de marzo de 2026) informa de un 95 % en 40 casos.',
          '**Uso:** documentos largos y tareas de agente sobre bases de código grandes.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: la alternativa general',
        content:
          '**Qwen3 32B es una alternativa para trabajo general con algo de código.** Su model card afirma que Qwen3 destaca en tool calling.',
        items: [
          '**Documentado:** Apache 2.0; 32K de contexto nativo, hasta 131K con YaRN según la model card.',
          '**Tamaño:** 20 GB en Ollama.',
          '**Herramientas:** la model card recomienda Qwen-Agent, que gestiona plantillas y parsers de llamada.',
          '**Uso:** un único modelo para cargas mixtas.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: la elección para código',
        content:
          '**Qwen3-Coder 30B es nuestra elección para agentes centrados en código.** Su model card describe programación agéntica, soporte para plataformas como Cline y un formato propio de llamada a funciones.',
        items: [
          '**Documentado:** Apache 2.0, 256K de contexto nativo.',
          '**Tamaño:** 19 GB en Q4_K_M en Ollama.',
          '**Memoria:** la model card sugiere un contexto más corto si falta memoria.',
          '**Uso:** agentes de código, refactorización de repositorios, depuración.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: la opción grande',
        content:
          '**Llama 3.3 70B solo merece la prueba si el hardware alcanza.** La biblioteca de Ollama lo muestra con la etiqueta `tools`.',
        items: [
          '**Tamaño:** 43 GB en Q4_K_M en Ollama, 128K de contexto.',
          '**Hardware:** cuenta con 48 GB de VRAM o más, o 64 GB de memoria unificada.',
          '**Resultado de terceros:** Docker (30 de junio de 2025) le dio 0,607 de F1 en selección de herramientas, por debajo del 0,971 de Qwen3 14B en la misma prueba.',
          '**Uso:** equipos grandes donde lo hayas comprobado con tus tareas.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Un modelo más grande no llama mejor a las herramientas por fuerza. Compáralo con uno de 26B–32B con tus propias herramientas antes de pagar la memoria extra.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modelos que no funcionan para Tool Calling',
        content:
          '**Tres situaciones suelen provocar llamadas fallidas.** Revísalas antes de culpar al harness.',
        items: [
          '**Modelos muy pequeños.** Las pruebas publicadas dan resultados muy distintos; comprueba un modelo de menos de 7B con tus herramientas antes de usarlo en planes de varios pasos.',
          '**Modelos sin soporte documentado.** Sin etiqueta `tools` ni mención en la model card, cuenta con llamadas escritas como texto.',
          '**Cuantización fuerte.** Aconsejamos empezar en Q4_K_M. Docker no observó diferencias significativas entre variantes cuantizadas y sin cuantizar en los modelos que probó de ambas formas.',
          '**Plantilla de chat o parser incorrectos:** las llamadas llegan como texto o no se analizan. Consulta la capa de ejecución más abajo.',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Formatos de Tool Call: La misma habilidad, distinto formato de wire',
        content:
          '**La elección del formato depende del harness y del protocolo.** El soporte depende del modelo, el runtime y el harness; comprueba la combinación que uses.',
        columns: ['Formato', 'Dónde aparece', '¿Estricto?', 'Tolerancia ante salida malformada'],
        rows: [
          { 'Formato': 'Herramientas OpenAI (JSON)', 'Dónde aparece': 'API de OpenAI', '¿Estricto?': 'Validado por esquema', 'Tolerancia ante salida malformada': 'Muestra el error, el modelo reintenta' },
          { 'Formato': 'Bloques de herramienta XML de Cline', 'Dónde aparece': 'Extensión Cline para VS Code', '¿Estricto?': 'Muy estricto', 'Tolerancia ante salida malformada': 'El bucle se detiene hasta corregir la llamada' },
          { 'Formato': 'MCP JSON-RPC 2.0', 'Dónde aparece': 'Goose, Cline, LM Studio', '¿Estricto?': 'Validado por esquema', 'Tolerancia ante salida malformada': 'Muestra el error, el modelo reintenta; el formato de wire hacia el que converge el ecosistema' },
          { 'Formato': 'Bloques SEARCH/REPLACE de Aider', 'Dónde aparece': 'CLI de Aider', '¿Estricto?': 'Coincidencia de patrón literal', 'Tolerancia ante salida malformada': 'Rechaza y reintenta' },
        ],
        items: [
          '**Cómo comprobarlo:** ejecuta algunas tareas tuyas en el harness que vayas a usar.',
          '**La implicación:** elige el formato que tu harness soporta de forma nativa, no el de tu modelo. El modelo es la variable clave.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Elige el formato que tu harness admite de forma nativa. La UX del harness (aprobación por paso, registro de auditoría, integración con el IDE) también pesa mucho en la práctica.',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Por qué un modelo fiable sigue fallando: la capa de ejecución',
        content:
          '**Un modelo que llama bien a las herramientas en una configuración puede fallar en otra, porque el runtime debe convertir su salida en una llamada estructurada.** Los ajustes siguientes proceden de la documentación de cuatro runtimes, leída el 23 de diciembre de 2026.',
        items: [
          '**llama.cpp:** su documento de function calling indica que las llamadas a herramientas necesitan la opción `--jinja` para usar la plantilla de chat del modelo. Los modelos con manejador integrado (el documento cita Llama 3.x, Qwen 2.5, modelos de estilo Hermes, Mistral Nemo y GPT-OSS) se analizan de forma nativa; los demás recurren a un manejador genérico. El mismo documento advierte de que una cuantización extrema de la caché KV (por ejemplo `-ctk q4_0`) puede perjudicar el tool calling.',
          '**vLLM:** su documentación exige `--enable-auto-tool-choice` y un `--tool-call-parser` que coincida con el modelo (por ejemplo `hermes`, `llama3_json` o `qwen3_xml`). Indica que el analizador garantiza una llamada analizable, no una buena. La ficha del modelo Qwen3.6-27B en Hugging Face indica `--tool-call-parser qwen3_coder` para vLLM.',
          '**LM Studio:** su documentación sobre el uso de herramientas distingue los modelos con soporte nativo (marcados con un icono de martillo) de los de soporte predeterminado. Si la salida no se puede analizar, la llamada aparece como texto plano en `content` en lugar de en `tool_calls`.',
          '**Ollama:** cada página de modelo de la biblioteca de Ollama lista sus capacidades. Una etiqueta `tools` significa que el modelo se puede usar con el campo `tools` de la API de chat, que también admite llamadas paralelas y streaming. Comprueba la etiqueta antes de probar un modelo. Ejemplo de página de la biblioteca: [Qwen3.6](https://ollama.com/library/qwen3.6), leído el 23 de diciembre de 2026.',
          '**Una plantilla incompatible parece un fallo del modelo:** la prueba de jdhodges (abajo) atribuye las puntuaciones bajas de xLAM-2 8B (15 %) y Hammer 2.1 7B (20 %) en LM Studio a la compatibilidad de la plantilla de chat, no a los modelos. Si un modelo puntúa muy por debajo de sus cifras publicadas, pruébalo en un entorno y con una plantilla que documenten sus autores.',
          '**Número de herramientas:** [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) informa de que la elección de herramienta se vuelve más difícil cuantas más herramientas o servidores MCP estén activos. [InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/) informa de que los nombres de función inventados son más frecuentes con muchas herramientas definidas en modelos pequeños y aconseja mantener menos de 5-10 herramientas en modelos de 7B (ambos leídos el 23 de diciembre de 2026). PromptQuorum no lo midió; expón solo las herramientas MCP que necesita una tarea.',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: 'Cómo se comparan otras pruebas publicadas',
        content:
          '**Las pruebas publicadas miden el tool calling de formas distintas.** PromptQuorum leyó los tres artículos siguientes el 23 de diciembre de 2026. Las cifras son de sus autores y no son comparables entre sí.',
        columns: ['Prueba', 'Configuración', 'Resultado informado'],
        rows: [
          { 'Prueba': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 jun. 2025', 'Configuración': '21 modelos, 3.570 pruebas, MacBook Pro M4 Max 128 GB', 'Resultado informado': 'Qwen3 14B Q4_K_M F1 0,971; Llama 3.3 70B 0,607' },
          { 'Prueba': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 mar. 2026', 'Configuración': '13 modelos, 40 casos, LM Studio, AMD AI Max+ 395', 'Resultado informado': 'Qwen3.5 4B 97,5 %; GLM-4.7-Flash 95 %; Qwen3 8B 85 %' },
          { 'Prueba': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 oct. 2026', 'Configuración': 'Ollama, GPU de 6 GB, 42 casos x 5 ejecuciones por modelo', 'Resultado informado': 'Qwen3 8B 3 bits 93 %; gemma4:latest 78 %; Llama 3.2 71 %' },
        ],
        items: [
          '**Docker (30 de junio de 2025):** puntuó la selección de herramientas como F1 en 3.570 pruebas. Qwen3 14B Q4_K_M alcanzó 0,971 con unos 142 segundos por interacción, y Llama 3.3 70B Q4_K_M 0,607 en ese harness. Docker no observó diferencias significativas entre variantes cuantizadas y sin cuantizar en los modelos que probó de ambas formas.',
          '**jdhodges (19 de marzo de 2026):** evaluó 13 modelos en 40 casos con LM Studio. Qwen3.5 4B aprobó el 97,5 % de los casos y GLM-4.7-Flash el 95 %. El autor observó que el tamaño del modelo no predecía la calidad en ese conjunto; Qwen3.5 4B (3,4 GB) superó a modelos mayores.',
          '**sumikaapp, en japonés (11 de octubre de 2026):** ejecutó 42 casos cinco veces por modelo en Ollama con una GPU de 6 GB. Un Qwen3 8B de 3 bits alcanzó el 93 % (Q4_K_M: 84 %), gemma4:latest el 78 %, Llama 3.2 3B el 71 % y gemma4:e2b-it-qat el 41 %.',
          '**Qué implica para esta página:** la generación del modelo, la plantilla y la puntuación cambian entre pruebas; prueba un modelo con tus herramientas y su plantilla documentada antes de aceptarlo o descartarlo.',
          '**Publicaciones en coreano:** una publicación de brunch.co.kr ([enlace](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 de junio de 2026) cuenta que Qwen 3.5 9B en una RTX 4060 Ti de 8 GB cayó en bucles de repetición durante tareas de programación con herramientas; su autor añade que los modelos de la clase 27B a 35B serían, según se dice, lo bastante buenos como para que programar «no sea un problema grave» (de segunda mano; PromptQuorum no lo probó). Un tutorial de velog ([enlace](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 de abril de 2026) indica que el analizador de llamadas a herramientas `qwen3_coder` es obligatorio para Qwen3.6-35B-A3B en vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al elegir un modelo de Tool Calling',
        items: [
          '**Error 1: culpar al harness de los fallos en tool calling.** Los síntomas (XML malformado, bloques SEARCH parafraseados, código que no coincide) aparecen en formas diferentes según el harness; la causa suele ser un modelo sin entrenamiento para tool calling. Cambia primero de modelo; cambia de harness solo si has confirmado que el modelo realiza tool calling limpiamente en otro lugar.',
          '**Error 2: cuantizar demasiado para caber en una GPU pequeña.** Elige modelo y cuantización a la vez y compara un modelo grande de pocos bits con uno menor en Q4_K_M con tus tareas.',
          '**Error 3: suponer que una llamada «simple» funciona con cualquier modelo pequeño.** Comprueba incluso las tareas de un paso con el modelo y la plantilla exactos que vayas a usar.',
          '**Error 4: ignorar la composición de llamadas encadenadas.** Una tasa del 95% por llamada se compone a lo largo de los pasos del bucle de agente. Una tarea de ocho pasos al 95% por paso termina exitosamente ~66% de las veces. Planifica la composición — mantén horizontes de plan cortos, usa puertas de aprobación y prefiere el modelo fiable más pequeño que gestione tu horizonte realista más largo.',
          '**Error 5: perseguir clasificaciones en lugar de fiabilidad con MCP.** Los benchmarks públicos (BFCL, ToolBench) son útiles, pero no se trasladan uno a uno a servidores MCP. El benchmark correcto es tu trabajo real.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — definiciones de esquema JSON-RPC, transporte y ciclo de vida.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — Benchmark público de function calling; señal direccional útil, no equivalente a MCP.',
          '[Biblioteca de modelos de Ollama](https://ollama.com/library) — Disponibilidad de modelos, indicadores de soporte para tool calling, niveles de cuantización referenciados arriba.',
          '[Repositorio GitHub modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — servidores MCP de referencia. Los servidores sqlite, puppeteer y github están ahora [archivados](https://github.com/modelcontextprotocol/servers-archived).',
          'Páginas de los modelos, leídas el 26 de diciembre de 2026: [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Documentación de Ollama sobre tool calling](https://docs.ollama.com/capabilities/tool-calling) — campo `tools`, llamadas paralelas y streaming; leído el 23 de diciembre de 2026.',
          '[Documento de llama.cpp sobre function calling](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`, manejadores nativos y la advertencia sobre la caché KV; leído el 23 de diciembre de 2026.',
          '[Documentación de vLLM sobre tool calling](https://docs.vllm.ai/en/latest/features/tool_calling/) — elección automática de herramienta y analizadores; leído el 23 de diciembre de 2026.',
          '[Documentación de LM Studio sobre uso de herramientas](https://lmstudio.ai/docs/developer/openai-compat/tools) — soporte nativo frente a predeterminado; leído el 23 de diciembre de 2026.',
          '[Ficha del modelo Qwen3.6-27B](https://huggingface.co/Qwen/Qwen3.6-27B) — mención del tool calling y opciones de servicio de vLLM; leído el 23 de diciembre de 2026.',
          '[Ficha del modelo Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — licencia y descripción del uso en agentes; leído el 23 de diciembre de 2026.',
          '[Biblioteca de Ollama: Qwen3.6](https://ollama.com/library/qwen3.6) — etiquetas y capacidades; leído el 23 de diciembre de 2026.',
          '[Biblioteca de Ollama: Qwen4](https://ollama.com/library/qwen4) — etiquetas y capacidades; leído el 23 de diciembre de 2026.',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — evaluación de 21 modelos, 30 de junio de 2025; leído el 23 de diciembre de 2026.',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — evaluación con LM Studio, 19 de marzo de 2026; leído el 23 de diciembre de 2026.',
          '[sumikaapp en note.com](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — comparativa japonesa con Ollama, 11 de octubre de 2026; leído el 23 de diciembre de 2026.',
          '[brunch.co.kr: qué pueden y qué no pueden hacer los LLM locales](https://brunch.co.kr/@2a50c213d2ac47c/118) — publicación en coreano sobre un modelo de 9B en una GPU de 8 GB, 26 de junio de 2026; leído el 23 de diciembre de 2026.',
          '[velog: tutorial de Qwen3.6, vLLM y tool calling](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — configuración del analizador, 19 de abril de 2026; leído el 23 de diciembre de 2026.',
          '[NeverCodeAlone: modelos para MCP y manejo de herramientas](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — notas de profesionales sobre plantillas, analizadores y número de herramientas; leído el 23 de diciembre de 2026.',
          '[InsiderLLM: function calling con LLM locales](https://insiderllm.com/guides/function-calling-local-llms/) — guía de profesionales sobre entornos de ejecución y listas de herramientas; leído el 23 de diciembre de 2026.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué modelo local tiene la tasa de éxito más alta en tool calling en 2026?',
            a: 'No publicamos tasas de éxito propias. En pruebas publicadas, jdhodges (19 de marzo de 2026) informa de un 97,5 % para Qwen3.5 4B y un 95 % para GLM-4.7-Flash en 40 casos, y Docker (30 de junio de 2025) de 0,971 de F1 para Qwen3 14B. Las métricas difieren: prueba tus candidatos con tus herramientas.',
          },
          {
            q: '¿Funciona el tool calling nativo de Gemma 4 sin trucos de prompting?',
            a: 'La model card de Google describe llamada a funciones nativa y la biblioteca de Ollama muestra Gemma 4 con la etiqueta `tools`, así que pasas las herramientas por la interfaz del runtime. Que ayuden instrucciones extra depende del harness y las herramientas.',
          },
          {
            q: '¿Puede Llama 3.3 70B realizar tool calls de forma fiable?',
            a: 'La biblioteca de Ollama lo muestra con la etiqueta `tools`, así que puede llamar herramientas. La descarga en Q4_K_M ocupa 43 GB. Docker (30 de junio de 2025) le dio 0,607 de F1 en selección de herramientas: compruébalo con tus tareas antes de depender de él.',
          },
          {
            q: '¿Qué modelo gestiona mejor las llamadas en paralelo?',
            a: 'No tenemos una comparación de estos cinco en llamadas paralelas. La documentación de tool calling de Ollama las describe; cómo las usa cada modelo hay que comprobarlo con tus prompts.',
          },
          {
            q: '¿Las versiones cuantizadas tienen peor rendimiento en tool calling?',
            a: 'Depende del modelo. Docker (30 de junio de 2025) no observó diferencias significativas en los modelos que probó de ambas formas. La documentación de llama.cpp advierte que una cuantización extrema de la caché KV puede perjudicar el tool calling. Aconsejamos empezar en Q4_K_M.',
          },
          {
            q: '¿Puedo hacer fine-tune de un modelo más pequeño para mejorar el tool calling?',
            a: 'Es posible, pero rara vez compensa como primer paso. Empieza con un modelo con tool calling documentado. Para herramientas de un dominio concreto, un LoRA pequeño puede merecer una evaluación con tus prompts de prueba.',
          },
          {
            q: '¿Qué modelo es más fiable para salida JSON?',
            a: 'Una salida JSON fiable y unas llamadas fiables están relacionadas, pero no son lo mismo. No hemos comparado estos modelos en salida JSON; prueba ambas por separado.',
          },
          {
            q: '¿Funciona el tool calling en configuraciones solo con CPU?',
            a: 'Técnicamente sí, pero los bucles de agente consumen muchos tokens, así que un equipo sin GPU es lento en tareas de varios pasos. Sirve para evaluar y clasificar con modelos pequeños. Para uso habitual, lo práctico es una GPU o la memoria unificada de Apple Silicon.',
          },
          {
            q: 'Cline muestra fallos repetidos en tool calls — ¿es el modelo o el prompt?',
            a: 'Puede ser cualquiera de los dos. Cline sugiere guiarlo con un prompt nuevo, y merece un intento. Si la misma tarea sigue fallando, revisa el soporte de herramientas, la plantilla y la cuantización, y ejecuta el mismo prompt sin cambios en otro modelo. Si los fallos cesan, probablemente el prompt no era la causa.',
          },
          {
            q: '¿Qué modelos open source soportan tool calling y cuál es el más pequeño?',
            a: 'Los cinco modelos son open-weight y funcionan sin conexión; llamada a funciones y uso de herramientas son dos nombres de la misma capacidad. No hay un único modelo fiable más pequeño: algunas pruebas publicadas puntúan bien modelos de 4B y 8B en su propia configuración. Comprueba el candidato más pequeño con tus herramientas antes de dejar que encadene llamadas sin supervisión.',
          },
          {
            q: '¿Las versiones más nuevas como Qwen3.6 o Llama 4 cambian estas recomendaciones?',
            a: 'No automáticamente. Qwen3.6 (27B denso y un modelo de 35B) es un candidato natural para 24 GB. PromptQuorum no encontró ninguna variante coder de Qwen3.6 el 23 de diciembre de 2026. Llama 4 Scout y Maverick son grandes modelos MoE: Scout pide unos 55 GB de VRAM en Q4, otra clase de hardware. Evalúa las novedades con tu propia carga.',
          },
          {
            q: '¿Cuál es el mejor modelo local pequeño para tool calling?',
            a: 'Nuestra elección editorial es Gemma 4 26B (16–19 GB en Ollama) para una GPU de 24 GB y Qwen3-Coder 30B (19 GB) para herramientas de código. En un equipo de 16 GB, prueba un modelo menor como Gemma 4 12B (unos 8 GB en Ollama). Llama 3.2 3B (2 GB) puede hacer clasificación sencilla; compruébalo antes de usarlo para llamadas.',
          },
          {
            q: '¿Cómo mido la precisión de tool calling de un LLM local?',
            a: 'Mantén el harness fijo y cambia solo el modelo. Usa los servidores MCP o herramientas que realmente utilizas, escribe 30–50 tareas por herramienta (llamadas simples, planes de varios pasos, llamadas paralelas), ejecuta cada una 3 veces y puntúa cuatro señales: conforme al esquema, herramienta correcta, argumentos correctos y ejecución con éxito. Publica rangos. Suites como BFCL sirven para preseleccionar; deciden tus prompts.',
          },
          {
            q: '¿Cuál es la mejor plataforma para tool calling local y cómo lo activo en Ollama, LM Studio, llama.cpp o vLLM?',
            a: 'PromptQuorum no ha clasificado estos runtimes. El tool calling es un ajuste del runtime además de un rasgo del modelo. En Ollama, elige un modelo cuya página indique `tools` y envía un array `tools` con la petición. En LM Studio, prefiere un modelo con la insignia del martillo y comprueba que la llamada llegue en `tool_calls`, no en `content`. En llama.cpp, inicia `llama-server` con `--jinja`. En vLLM, inicia el servidor con `--enable-auto-tool-choice` y un `--tool-call-parser` adecuado. Estos ajustes proceden de la documentación de cada proyecto, leída el 23 de diciembre de 2026.',
          },
          {
            q: '¿Los modelos de menos de 7B manejan el tool calling?',
            a: 'Algunos sí en pruebas publicadas: jdhodges (19 de marzo de 2026) informa de un 97,5 % para Qwen3.5 4B en 40 casos, una prueba japonesa (11 de octubre de 2026) de un 93 % con un Qwen3 8B de 3 bits en una GPU de 6 GB, y la misma prueba japonesa de un 71 % para Llama 3.2. Los resultados varían con la generación, la plantilla y la puntuación. Prueba un modelo pequeño con tus herramientas.',
          },
          {
            q: '¿Qué modelos locales recientes anuncian tool calling?',
            a: 'A 23 de diciembre de 2026, la model card de Qwen3.6-27B en Hugging Face (Apache-2.0, abril de 2026) dice que el modelo destaca en tool calling, y la biblioteca de Ollama lista `qwen3.6:27b` y `qwen3.6:35b` con `tools`. La card de Qwen3.8-27B (agosto de 2026, Apache-2.0) describe uso agéntico, y Ollama lista un Qwen4 35B-A3B con etiqueta `tools`. Trátalos como candidatos para probar con tus herramientas.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Conectar Ollama a bases de datos y APIs con MCP: Configuración de agente local 2026](/es/power-local-llm/local-ai-agents-with-mcp) — implementación práctica; la capa de protocolo a la que los modelos de arriba realizan tool calls.',
          '[Agentes de IA locales en 2026: Lo que realmente funciona (y lo que sigue fallando)](/es/power-local-llm/autonomous-local-agents-actually-work) — contexto más amplio; cómo la fiabilidad del tool calling se compone a lo largo de los pasos del bucle de agente.',
          '[Continue.dev vs Cline vs Aider: Mejor agente de código local en 2026](/es/power-local-llm/continue-dev-vs-cline-vs-aider-local) (Continue.dev está descontinuado; última versión 2.0.0, junio de 2026) — comparativa de harness para el extremo orientado a código del espectro de agentes.',
          '[Reemplaza GitHub Copilot con un LLM local](/es/power-local-llm/replace-github-copilot-with-local-llm) — caso de uso aplicado para los modelos de tool calling de código de arriba.',
          '[Mejores modelos open-source en Ollama](/es/local-llms/top-open-source-models-ollama) — autoridad de modelo más amplia para el panorama open-weight.',
          '[La cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) — teoría de la cuantización y qué significan los niveles Q.',
          '[Reseña de Nanobrowser](/es/power-local-llm/nanobrowser-review) — un agente de navegador cuya documentación indica que el modelo conectado debe admitir llamadas a herramientas, también con modelos locales de Ollama y LM Studio.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'Melhores modelos locais para tool calling em 2026: comparação',
    seoTitle: 'Melhores LLMs locais pequenos para tool calling 2026: guia MCP',
    intro:
      'A confiabilidade das chamadas de ferramentas decide em boa parte se um agente local conclui a tarefa ou trava: o modelo gera chamadas bem formadas ou não. Este guia compara cinco modelos open-weight com tool calling documentado (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), cita testes publicados por terceiros e indica qual experimentar primeiro conforme sua VRAM.',
    metaDescription:
      'Qual LLM local pequeno para tool calling? Gemma 4 26B, GLM-4.7-Flash, Qwen3 e Llama 3.3 comparados por tamanho, contexto e testes de terceiros.',
    twitterDescription:
      '5 modelos locais com tool calling documentado: Gemma 4, GLM-4.7-Flash, Qwen3, Qwen3-Coder, Llama 3.3. Tamanhos, contexto e testes de terceiros.',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'Desenvolvedores que constroem agentes locais com MCP, Cline ou orquestrações personalizadas e precisam escolher um modelo de Tool Calling que funcione de forma confiável em fluxos de trabalho de sistema de arquivos, banco de dados, navegador e GitHub.',
    readTime: '12 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'modelo local para tool calling',
    targetKeywords: [
      'melhor modelo local tool calling',
      'gemma 4 vs qwen3 tool calling',
      'benchmarks modelo mcp',
      'llm local function calling 2026',
      'glm-4.7 tool calls',
      'qwen3-coder mcp',
    ],
    leadAnswerBlock:
      '**Numa GPU de 24 GB, comece pelo Gemma 4 26B: a chamada de funções nativa é documentada e o download no Ollama tem 16–19 GB. Qwen3-Coder 30B é a nossa escolha para código, GLM-4.7-Flash para contexto longo, Qwen3 32B uma alternativa e Llama 3.3 70B só com 48 GB de VRAM ou mais. São escolhas editoriais baseadas em recursos documentados.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual modelo local é o melhor para Tool Calling em 2026?',
        answer:
          '**Gemma 4 26B** é a nossa primeira escolha editorial para uma máquina de 24 GB em 2026: o Google documenta chamada de funções nativa, a licença é Apache 2.0 e o download no Ollama tem 16–19 GB. **GLM-4.7-Flash** (19 GB, 198K de contexto no Ollama) serve para entradas longas, **Qwen3-Coder 30B** (19 GB, 256K) para agentes de código, **Qwen3 32B** (20 GB) é uma alternativa geral e **Llama 3.3 70B** (43 GB) a opção a partir de 48 GB de VRAM. Não testamos esses modelos; experimente a sua escolha com as suas ferramentas.',
        bullets: [
          'Escolhas editoriais por VRAM: 24 GB → Gemma 4 26B; contexto longo → GLM-4.7-Flash; código → Qwen3-Coder 30B; 48 GB ou mais → Llama 3.3 70B.',
          'Os cinco aparecem com suporte a ferramentas segundo o fabricante ou a biblioteca do Ollama.',
          'Uma tag `tools` ou uma menção no model card mostra que o modelo pode chamar ferramentas, não com que confiabilidade.',
          'O tamanho do download é só o mínimo: a janela de contexto precisa de memória adicional.',
          'Formatos: o suporte depende do modelo, do runtime e do harness; verifique a sua combinação.',
          'Os testes publicados usam métricas diferentes; compare os números só dentro do mesmo teste.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Dados rápidos', anchor: '#quick-facts' },
      { label: 'O que significa Tool Calling para modelos locais', anchor: '#what-tool-calling' },
      { label: 'Como estas escolhas foram feitas', anchor: '#methodology' },
      { label: 'Comparativo direto', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: 'Modelos que não funcionam', anchor: '#non-starters' },
      { label: 'Comparativo de formatos de Tool Call', anchor: '#format-comparison' },
      { label: 'A camada de execução', anchor: '#runtime-layer' },
      { label: 'Outros testes publicados', anchor: '#other-tests' },
      { label: 'Erros comuns', anchor: '#common-mistakes' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: 'A apresentação abaixo cobre: 5 modelos locais com tool calling documentado (Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B), tamanhos e janelas de contexto no Ollama, escolhas editoriais por VRAM, formatos de chamada e 5 erros comuns. Baixe o PDF como ficha de referência.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Cinco modelos com tool calling documentado:** Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B.',
          '**Gemma 4 26B é o nosso padrão para 24 GB:** chamada de funções nativa, Apache 2.0, 16–19 GB no Ollama.',
          '**GLM-4.7-Flash é a nossa escolha para contexto longo:** modelo MoE da classe 30B, licença MIT, 198K de contexto no Ollama.',
          '**Qwen3-Coder 30B é a nossa escolha para código:** o model card descreve programação agêntica com plataformas como o Cline.',
          '**Llama 3.3 70B exige hardware grande:** 43 GB em Q4_K_M no Ollama.',
          '**Teste antes de confiar:** rode as suas ferramentas com o modelo e o template documentado.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Padrão editorial (24 GB de VRAM):** Gemma 4 26B, download de 16–19 GB, 256K de contexto.',
          '**Contexto longo:** GLM-4.7-Flash, 19 GB (Q4_K_M), 198K no Ollama.',
          '**Código:** Qwen3-Coder 30B, 19 GB (Q4_K_M), 256K de contexto.',
          '**O maior dos cinco:** Llama 3.3 70B, 43 GB (Q4_K_M), 128K de contexto.',
          '**Opção pequena:** Llama 3.2 3B, 2 GB no Ollama, para etapas simples de classificação.',
          '**Quantização:** aconselhamos começar em Q4_K_M.',
          '**Confiabilidade:** não publicamos taxas de sucesso próprias; veja os testes de terceiros abaixo.',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: 'O que significa Tool Calling para modelos locais',
        content:
          '**Tool calling é a capacidade do modelo de emitir JSON estruturado que nomeia uma ferramenta e seus argumentos — a habilidade do lado LLM que transforma um modelo de chat em um agente.** MCP, as ferramentas da OpenAI, as ferramentas da Anthropic e o XML do Cline são expressões em formato de wire da mesma habilidade subjacente.',
        items: [
          '**A habilidade que o modelo precisa:** ler um esquema de ferramenta, decidir se a solicitação do usuário corresponde a uma chamada de ferramenta e emitir uma resposta estruturada que nomeie a ferramenta e forneça argumentos que correspondam ao esquema. Não prosa livre com texto em forma de tool call — um objeto estruturado que o harness consiga analisar sem heurísticas.',
          '**O formato de wire varia; a habilidade não.** Um modelo que realiza tool calling de forma confiável no formato JSON de ferramentas da OpenAI geralmente também o faz de forma confiável no XML do Cline e no JSON-RPC do MCP. A habilidade se porta; as falhas de reformatação são superficiais.',
          '**O treinamento em tool calling importa.** Os fabricantes informam isso nos model cards, e a biblioteca do Ollama marca esses modelos com a tag `tools`. É o primeiro ponto a verificar na escolha.',
          '**Por que isso importa especificamente para os agentes:** um loop de agente é uma sequência de tool calls. Mesmo uma taxa de confiabilidade por chamada de 95% se compõe — oito etapas a 95% terminam com sucesso ~66% das vezes. É por isso que os harnesses delimitados com portões de aprovação superam os agentes autônomos em tarefas reais: a aprovação humana recupera as falhas por chamada.',
          'Para as técnicas de prompting que melhoram a confiabilidade em tool calling em qualquer modelo compatível, veja [prompting de cadeia de pensamento](/pt/prompt-engineering/chain-of-thought-prompting) e [árvore de pensamento e ReAct](/pt/prompt-engineering/tree-of-thought-and-react) — ambas reduzem a taxa em que o modelo escolhe a ferramenta errada ou fornece argumentos errados.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tool calling é a habilidade do lado LLM de emitir JSON estruturado que nomeia uma ferramenta e fornece argumentos que correspondem ao seu esquema; MCP, as ferramentas da OpenAI e o XML do Cline são expressões em formato de wire da mesma habilidade.',
          },
          {
            type: 'plain-terms',
            text: 'Um modelo com tool calling lê a lista de ferramentas disponíveis, decide qual atende ao pedido e gera uma resposta estruturada com o nome da ferramenta e os argumentos. O formato (JSON, XML, JSON-RPC) é decisão do harness; o acerto da chamada depende também do modelo e do template de chat.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'A confiabilidade por chamada se compõe ao longo do loop de agente. Uma taxa de 95% por chamada em 8 etapas termina com sucesso ~66% das vezes. Planeje a composição — mantenha horizontes de plano curtos, use portões de aprovação e prefira o menor modelo confiável que gerencie o seu horizonte realista mais longo.',
          },
        ],
        image: '/images/tool-calling-what-is-it-en.svg',
        imageCaption: 'Tool calling em 5 etapas: prompt do usuário → o LLM lê os esquemas de ferramentas disponíveis → emite JSON estruturado com ferramenta e argumentos → o harness valida contra o esquema → a ferramenta executa (sistema de arquivos, banco de dados, navegador, API). O formato de wire varia; a habilidade LLM subjacente não.',
      },
      methodology: {
        id: 'methodology',
        title: 'Como estas escolhas foram feitas',
        content:
          '**São escolhas editoriais baseadas em documentação publicada. A PromptQuorum não testou nem mediu esses modelos.** A base são as páginas listadas em Fontes.',
        items: [
          '**Suporte a ferramentas:** menção no model card ou tag `tools` na biblioteca do Ollama.',
          '**Tamanho e contexto:** valores da biblioteca do Ollama em 26 de dezembro de 2026.',
          '**Licença e foco:** conforme descritos pelo fabricante, por exemplo código ou contexto longo.',
          '**Números de desempenho:** apenas de testes de terceiros, com autor e configuração.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativo direto: Cinco modelos de Tool Calling em 2026',
        content:
          '**Os cinco diferem principalmente em tamanho, contexto e foco.** A tabela traz fatos documentados; a última coluna é a nossa leitura editorial.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Experimente o Gemma 4 26B para uso geral em 24 GB, o GLM-4.7-Flash para contexto longo, o Qwen3-Coder 30B para código, o Qwen3 32B como alternativa e o Llama 3.3 70B com 48 GB de VRAM ou mais.',
          },
          {
            type: 'plain-terms',
            text: 'Os cinco documentam tool calling. Diferem na memória exigida e no uso para o qual foram criados. A frequência de chamadas erradas depende das ferramentas, do template e do runtime: meça você mesmo.',
          },
        ],
        columns: [
          'Modelo',
          'Download (Ollama)',
          'Contexto (Ollama)',
          'Nossa escolha para',
        ],
        rows: [
          { "Modelo": "Gemma 4 26B", "Download (Ollama)": "16–19 GB", "Contexto (Ollama)": "256K", "Nossa escolha para": "Agentes gerais, 24 GB" },
          { "Modelo": "GLM-4.7-Flash", "Download (Ollama)": "19 GB", "Contexto (Ollama)": "198K", "Nossa escolha para": "Entradas longas" },
          { "Modelo": "Qwen3 32B", "Download (Ollama)": "20 GB", "Contexto (Ollama)": "40K", "Nossa escolha para": "Alternativa versátil" },
          { "Modelo": "Qwen3-Coder 30B", "Download (Ollama)": "19 GB", "Contexto (Ollama)": "256K", "Nossa escolha para": "Agentes de código" },
          { "Modelo": "Llama 3.3 70B", "Download (Ollama)": "43 GB", "Contexto (Ollama)": "128K", "Nossa escolha para": "Hardware grande, 48 GB+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B: a escolha padrão para 24 GB',
        content:
          '**Gemma 4 26B é o modelo que sugerimos instalar primeiro.** O model card do Google descreve chamada de funções nativa, e a biblioteca do Ollama o mostra com a tag `tools`.',
        items: [
          '**Documentado:** 26B A4B (mistura de especialistas), 256K de contexto, Apache 2.0.',
          '**Tamanho:** 16–19 GB no Ollama; uma GPU de 24 GB deixa espaço limitado para o contexto.',
          '**Uso:** agentes gerais, processamento de documentos, triagem de e-mail, ferramentas de arquivos e bancos de dados.',
          '**Máquina menor:** o Gemma 4 12B tem cerca de 8 GB no Ollama.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash: a escolha para contexto longo',
        content:
          '**GLM-4.7-Flash é a nossa escolha quando a entrada é longa.** É um modelo de mistura de especialistas da classe 30B; a biblioteca do Ollama indica 198K de contexto e a tag `tools`.',
        items: [
          '**Documentado:** licença MIT; o model card informa o parser `glm47` para vLLM.',
          '**Tamanho:** 19 GB em Q4_K_M no Ollama; contextos longos exigem bem mais memória.',
          '**Resultado de terceiros:** o teste do jdhodges (19 de março de 2026) informa 95% em 40 casos.',
          '**Uso:** documentos longos e tarefas de agente sobre grandes bases de código.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: a alternativa geral',
        content:
          '**Qwen3 32B é uma alternativa para trabalho geral com um pouco de código.** O model card afirma que o Qwen3 se destaca em tool calling.',
        items: [
          '**Documentado:** Apache 2.0; 32K de contexto nativo, até 131K com YaRN segundo o model card.',
          '**Tamanho:** 20 GB no Ollama.',
          '**Ferramentas:** o model card recomenda o Qwen-Agent, que cuida dos templates e parsers de chamada.',
          '**Uso:** um só modelo para cargas mistas.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: a escolha para código',
        content:
          '**Qwen3-Coder 30B é a nossa escolha para agentes voltados a código.** O model card descreve programação agêntica, suporte a plataformas como o Cline e um formato próprio de chamada de funções.',
        items: [
          '**Documentado:** Apache 2.0, 256K de contexto nativo.',
          '**Tamanho:** 19 GB em Q4_K_M no Ollama.',
          '**Memória:** o model card sugere contexto menor se faltar memória.',
          '**Uso:** agentes de código, refatoração de repositórios, depuração.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: a opção grande',
        content:
          '**Llama 3.3 70B só vale o teste se o hardware comportar.** A biblioteca do Ollama o mostra com a tag `tools`.',
        items: [
          '**Tamanho:** 43 GB em Q4_K_M no Ollama, 128K de contexto.',
          '**Hardware:** planeje 48 GB de VRAM ou mais, ou 64 GB de memória unificada.',
          '**Resultado de terceiros:** a Docker (30 de junho de 2025) deu 0,607 de F1 na seleção de ferramentas, abaixo do 0,971 do Qwen3 14B no mesmo teste.',
          '**Uso:** máquinas grandes em que você já o verificou nas suas tarefas.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Um modelo maior não chama ferramentas melhor automaticamente. Compare-o com um de 26B–32B nas suas ferramentas antes de pagar pela memória extra.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modelos que não funcionam para Tool Calling',
        content:
          '**Três situações costumam causar chamadas com falha.** Verifique-as antes de culpar o harness.',
        items: [
          '**Modelos muito pequenos.** Os testes publicados variam muito; verifique um modelo abaixo de 7B nas suas ferramentas antes de usá-lo em planos de várias etapas.',
          '**Modelos sem suporte documentado.** Sem tag `tools` ou menção no model card, espere chamadas escritas como texto.',
          '**Quantização pesada.** Aconselhamos começar em Q4_K_M. A Docker não observou diferença significativa entre variantes quantizadas e não quantizadas nos modelos testados das duas formas.',
          '**Template de chat ou parser errado:** as chamadas chegam como texto ou não são interpretadas. Veja a camada de execução abaixo.',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Formatos de Tool Call: A mesma habilidade, formato de wire diferente',
        content:
          '**A escolha do formato é decisão de harness e protocolo.** O suporte depende do modelo, do runtime e do harness; verifique a combinação que você usa.',
        columns: ['Formato', 'Onde aparece', 'Estrito?', 'Tolerância à saída malformada'],
        rows: [
          { 'Formato': 'Ferramentas OpenAI (JSON)', 'Onde aparece': 'API da OpenAI', 'Estrito?': 'Validado por esquema', 'Tolerância à saída malformada': 'Mostra o erro, o modelo tenta novamente' },
          { 'Formato': 'Blocos de ferramenta XML do Cline', 'Onde aparece': 'Extensão Cline para VS Code', 'Estrito?': 'Muito estrito', 'Tolerância à saída malformada': 'O loop trava até a chamada ser corrigida' },
          { 'Formato': 'MCP JSON-RPC 2.0', 'Onde aparece': 'Goose, Cline, LM Studio', 'Estrito?': 'Validado por esquema', 'Tolerância à saída malformada': 'Mostra o erro, o modelo tenta novamente; o formato de wire para o qual o ecossistema está convergindo' },
          { 'Formato': 'Blocos SEARCH/REPLACE do Aider', 'Onde aparece': 'CLI do Aider', 'Estrito?': 'Correspondência de padrão literal', 'Tolerância à saída malformada': 'Rejeita e tenta de novo' },
        ],
        items: [
          '**Como verificar:** rode algumas das suas tarefas no harness que pretende usar.',
          '**A implicação:** escolha o formato que o seu harness suporta nativamente, não o do seu modelo. O modelo é a variável determinante.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Escolha o formato que o seu harness suporta nativamente. A UX do harness (aprovação por etapa, trilha de auditoria, integração com IDE) também pesa muito na prática.',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Por que um modelo confiável ainda falha: a camada de execução',
        content:
          '**Um modelo que chama ferramentas bem numa configuração pode falhar em outra, porque o runtime precisa transformar a saída em chamada estruturada.** As configurações abaixo vêm da documentação de quatro runtimes, lida em 23 de dezembro de 2026.',
        items: [
          '**llama.cpp:** o documento de function calling diz que as chamadas de ferramentas exigem a opção `--jinja` para usar o template de chat do modelo. Modelos com manipulador embutido (o documento cita Llama 3.x, Qwen 2.5, modelos no estilo Hermes, Mistral Nemo e GPT-OSS) são analisados nativamente; os demais recorrem a um manipulador genérico. O mesmo documento alerta que uma quantização extrema do cache KV (por exemplo `-ctk q4_0`) pode prejudicar o tool calling.',
          '**vLLM:** a documentação exige `--enable-auto-tool-choice` e um `--tool-call-parser` compatível com o modelo (por exemplo `hermes`, `llama3_json` ou `qwen3_xml`). Ela afirma que o analisador garante uma chamada analisável, não uma boa. A ficha do modelo Qwen3.6-27B no Hugging Face indica `--tool-call-parser qwen3_coder` para o vLLM.',
          '**LM Studio:** a documentação sobre uso de ferramentas separa modelos com suporte nativo (marcados com um ícone de martelo) dos de suporte padrão. Se a saída não puder ser analisada, a chamada aparece como texto simples em `content` em vez de em `tool_calls`.',
          '**Ollama:** cada página de modelo na biblioteca do Ollama lista suas capacidades. A etiqueta `tools` significa que o modelo pode ser usado com o campo `tools` da API de chat, que também aceita chamadas paralelas e streaming. Verifique a etiqueta antes de testar um modelo. Exemplo de página da biblioteca: [Qwen3.6](https://ollama.com/library/qwen3.6), lido em 23 de dezembro de 2026.',
          '**Template incompatível parece falha do modelo:** o teste de jdhodges (abaixo) atribui as pontuações baixas de xLAM-2 8B (15%) e Hammer 2.1 7B (20%) no LM Studio à compatibilidade do template de chat, e não aos modelos. Se um modelo pontuar bem abaixo dos números publicados, teste-o em um ambiente e com um template documentados por seus autores.',
          '**Número de ferramentas:** o [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) relata que a escolha da ferramenta fica mais difícil quanto mais ferramentas ou servidores MCP estão ativos. O [InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/) relata que nomes de função inventados são mais frequentes com muitas ferramentas definidas em modelos menores e aconselha manter menos de 5 a 10 ferramentas em modelos de 7B (ambos lidos em 23 de dezembro de 2026). A PromptQuorum não mediu isso; exponha apenas as ferramentas MCP de que a tarefa precisa.',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: 'Como outros testes publicados se comparam',
        content:
          '**Os testes publicados medem tool calling de formas diferentes.** A PromptQuorum leu os três textos abaixo em 23 de dezembro de 2026. Os números são dos autores e não são comparáveis entre si.',
        columns: ['Teste', 'Configuração', 'Resultado informado'],
        rows: [
          { 'Teste': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 jun. 2025', 'Configuração': '21 modelos, 3.570 testes, MacBook Pro M4 Max 128 GB', 'Resultado informado': 'Qwen3 14B Q4_K_M F1 0,971; Llama 3.3 70B 0,607' },
          { 'Teste': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 mar. 2026', 'Configuração': '13 modelos, 40 casos, LM Studio, AMD AI Max+ 395', 'Resultado informado': 'Qwen3.5 4B 97,5%; GLM-4.7-Flash 95%; Qwen3 8B 85%' },
          { 'Teste': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 out. 2026', 'Configuração': 'Ollama, GPU de 6 GB, 42 casos x 5 execuções por modelo', 'Resultado informado': 'Qwen3 8B 3 bits 93%; gemma4:latest 78%; Llama 3.2 71%' },
        ],
        items: [
          '**Docker (30 de junho de 2025):** pontuou a seleção de ferramentas como F1 em 3.570 testes. O Qwen3 14B Q4_K_M chegou a 0,971 com cerca de 142 segundos por interação, e o Llama 3.3 70B Q4_K_M a 0,607 nesse harness. A Docker não observou diferença significativa entre variantes quantizadas e não quantizadas nos modelos testados das duas formas.',
          '**jdhodges (19 de março de 2026):** avaliou 13 modelos em 40 casos no LM Studio. O Qwen3.5 4B passou em 97,5% e o GLM-4.7-Flash em 95%. O autor observou que o tamanho do modelo não previa a qualidade nesse conjunto; o Qwen3.5 4B (3,4 GB) superou modelos maiores.',
          '**sumikaapp, em japonês (11 de outubro de 2026):** executou 42 casos cinco vezes por modelo no Ollama com uma GPU de 6 GB. Um Qwen3 8B de 3 bits chegou a 93% (Q4_K_M: 84%), o gemma4:latest a 78%, o Llama 3.2 3B a 71% e o gemma4:e2b-it-qat a 41%.',
          '**O que isso significa para esta página:** geração do modelo, template e pontuação mudam entre os testes; teste um modelo nas suas ferramentas com o template documentado antes de aceitá-lo ou descartá-lo.',
          '**Publicações em coreano:** uma publicação do brunch.co.kr ([link](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 de junho de 2026) relata que o Qwen 3.5 9B em uma RTX 4060 Ti de 8 GB entrou em loops de repetição durante tarefas de programação com ferramentas; o autor acrescenta que os modelos da classe de 27B a 35B seriam, segundo se diz, bons o bastante para que programar «não seja um problema grave» (de segunda mão; a PromptQuorum não testou isso). Um tutorial do velog ([link](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 de abril de 2026) afirma que o parser de chamadas de ferramentas `qwen3_coder` é obrigatório para o Qwen3.6-35B-A3B no vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao escolher um modelo de Tool Calling',
        items: [
          '**Erro 1: culpar o harness pelas falhas em tool calling.** Os sintomas (XML malformado, blocos SEARCH parafraseados, código que não corresponde) aparecem em formas diferentes conforme o harness; a causa costuma ser um modelo sem treinamento para tool calling. Troque primeiro de modelo; troque de harness apenas se você confirmou que o modelo realiza tool calling de forma limpa em outro lugar.',
          '**Erro 2: quantizar demais para caber numa GPU menor.** Escolha modelo e quantização juntos e compare um modelo grande de poucos bits com um menor em Q4_K_M nas suas tarefas.',
          '**Erro 3: supor que uma chamada "simples" funciona em qualquer modelo pequeno.** Verifique até tarefas de uma etapa com o modelo e o template exatos que vai usar.',
          '**Erro 4: ignorar a composição de chamadas encadeadas.** Uma taxa de 95% por chamada se compõe ao longo das etapas do loop de agente. Uma tarefa de oito etapas a 95% por etapa termina com sucesso ~66% das vezes. Planeje a composição — mantenha horizontes de plano curtos, use portões de aprovação e prefira o menor modelo confiável que gerencie o seu horizonte realista mais longo.',
          '**Erro 5: perseguir rankings em vez de confiabilidade com MCP.** Benchmarks públicos (BFCL, ToolBench) são úteis, mas não se traduzem um a um para servidores MCP. O benchmark certo é o seu trabalho real.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — definições de esquema JSON-RPC, transporte e ciclo de vida.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — Benchmark público de function calling; sinal direcional útil, não equivalente a MCP.',
          '[Biblioteca de modelos do Ollama](https://ollama.com/library) — Disponibilidade de modelos, indicadores de suporte para tool calling, níveis de quantização referenciados acima.',
          '[Repositório GitHub modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — servidores MCP de referência. Os servidores sqlite, puppeteer e github agora estão [arquivados](https://github.com/modelcontextprotocol/servers-archived).',
          'Páginas dos modelos, lidas em 26 de dezembro de 2026: [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Documentação do Ollama sobre tool calling](https://docs.ollama.com/capabilities/tool-calling) — campo `tools`, chamadas paralelas e streaming; lido em 23 de dezembro de 2026.',
          '[Documento do llama.cpp sobre function calling](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`, manipuladores nativos e o alerta sobre o cache KV; lido em 23 de dezembro de 2026.',
          '[Documentação do vLLM sobre tool calling](https://docs.vllm.ai/en/latest/features/tool_calling/) — escolha automática de ferramenta e analisadores; lido em 23 de dezembro de 2026.',
          '[Documentação do LM Studio sobre uso de ferramentas](https://lmstudio.ai/docs/developer/openai-compat/tools) — suporte nativo versus padrão; lido em 23 de dezembro de 2026.',
          '[Ficha do modelo Qwen3.6-27B](https://huggingface.co/Qwen/Qwen3.6-27B) — menção ao tool calling e opções de serviço do vLLM; lido em 23 de dezembro de 2026.',
          '[Ficha do modelo Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — licença e descrição do uso em agentes; lido em 23 de dezembro de 2026.',
          '[Biblioteca do Ollama: Qwen3.6](https://ollama.com/library/qwen3.6) — etiquetas e capacidades; lido em 23 de dezembro de 2026.',
          '[Biblioteca do Ollama: Qwen4](https://ollama.com/library/qwen4) — etiquetas e capacidades; lido em 23 de dezembro de 2026.',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — avaliação de 21 modelos, 30 de junho de 2025; lido em 23 de dezembro de 2026.',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — avaliação com LM Studio, 19 de março de 2026; lido em 23 de dezembro de 2026.',
          '[sumikaapp no note.com](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — comparativo japonês com Ollama, 11 de outubro de 2026; lido em 23 de dezembro de 2026.',
          '[brunch.co.kr: o que os LLMs locais podem e não podem fazer](https://brunch.co.kr/@2a50c213d2ac47c/118) — publicação em coreano sobre um modelo de 9B em uma GPU de 8 GB, 26 de junho de 2026; lido em 23 de dezembro de 2026.',
          '[velog: tutorial de Qwen3.6, vLLM e tool calling](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — configuração do parser, 19 de abril de 2026; lido em 23 de dezembro de 2026.',
          '[NeverCodeAlone: modelos para MCP e manejo de ferramentas](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — notas de profissionais sobre templates, analisadores e número de ferramentas; lido em 23 de dezembro de 2026.',
          '[InsiderLLM: function calling com LLMs locais](https://insiderllm.com/guides/function-calling-local-llms/) — guia de profissionais sobre ambientes de execução e listas de ferramentas; lido em 23 de dezembro de 2026.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual modelo local tem a maior taxa de sucesso em tool calling em 2026?',
            a: 'Não publicamos taxas de sucesso próprias. Em testes publicados, o jdhodges (19 de março de 2026) informa 97,5% para o Qwen3.5 4B e 95% para o GLM-4.7-Flash em 40 casos, e a Docker (30 de junho de 2025) 0,971 de F1 para o Qwen3 14B. As métricas diferem: teste seus candidatos nas suas ferramentas.',
          },
          {
            q: 'O tool calling nativo do Gemma 4 funciona sem truques de prompting?',
            a: 'O model card do Google descreve chamada de funções nativa, e a biblioteca do Ollama mostra o Gemma 4 com a tag `tools`; você passa as ferramentas pela interface do runtime. Se instruções extras ajudam depende do harness e das ferramentas.',
          },
          {
            q: 'O Llama 3.3 70B consegue realizar tool calls de forma confiável?',
            a: 'A biblioteca do Ollama o mostra com a tag `tools`, então ele pode chamar ferramentas. O download em Q4_K_M tem 43 GB. A Docker (30 de junho de 2025) deu 0,607 de F1 na seleção de ferramentas: verifique nas suas tarefas antes de depender dele.',
          },
          {
            q: 'Qual modelo lida melhor com chamadas paralelas?',
            a: 'Não temos comparação desses cinco em chamadas paralelas. A documentação de tool calling do Ollama as descreve; o quanto um modelo as usa bem precisa ser verificado com seus prompts.',
          },
          {
            q: 'As versões quantizadas têm desempenho pior em tool calling?',
            a: 'Depende do modelo. A Docker (30 de junho de 2025) não observou diferença significativa nos modelos testados das duas formas. A documentação do llama.cpp avisa que a quantização extrema do cache KV pode prejudicar o tool calling. Aconselhamos começar em Q4_K_M.',
          },
          {
            q: 'Posso fazer fine-tune de um modelo menor para melhorar o tool calling?',
            a: 'É possível, mas raramente compensa como primeiro passo. Comece com um modelo com tool calling documentado. Para ferramentas de um domínio específico, um LoRA pequeno pode valer uma avaliação com seus prompts de teste.',
          },
          {
            q: 'Qual modelo é mais confiável para saída JSON?',
            a: 'Saída JSON confiável e chamadas confiáveis têm relação, mas não são a mesma coisa. Não comparamos esses modelos em saída JSON; teste as duas separadamente.',
          },
          {
            q: 'O tool calling funciona em configurações apenas com CPU?',
            a: 'Tecnicamente sim, mas loops de agente consomem muitos tokens, por isso máquinas só com CPU são lentas em tarefas de várias etapas. Servem para avaliar e classificar com modelos pequenos. Para uso regular, o prático é uma GPU ou a memória unificada do Apple Silicon.',
          },
          {
            q: 'O Cline apresenta falhas repetidas em tool calls — o problema é o modelo ou o prompt?',
            a: 'Pode ser qualquer um dos dois. O Cline sugere orientar com um novo prompt, e vale uma tentativa. Se a mesma tarefa continuar falhando, verifique o suporte a ferramentas, o template e a quantização e rode o mesmo prompt sem mudanças em outro modelo. Se as falhas pararem, provavelmente o prompt não era a causa.',
          },
          {
            q: 'Quais modelos open source suportam tool calling e qual é o menor?',
            a: 'Os cinco modelos são open-weight e funcionam offline; chamada de funções e uso de ferramentas são dois nomes da mesma capacidade. Não existe um único menor modelo confiável: alguns testes publicados avaliam bem modelos 4B e 8B na própria configuração. Verifique o menor candidato nas suas ferramentas antes de deixá-lo encadear chamadas sem supervisão.',
          },
          {
            q: 'Versões mais novas como Qwen3.6 ou Llama 4 mudam essas recomendações?',
            a: 'Não automaticamente. O Qwen3.6 (27B denso e um modelo 35B) é um candidato natural para 24 GB. A PromptQuorum não encontrou variante coder do Qwen3.6 em 23 de dezembro de 2026. Llama 4 Scout e Maverick são grandes modelos MoE: o Scout pede cerca de 55 GB de VRAM em Q4, outra classe de hardware. Avalie os lançamentos na sua própria carga.',
          },
          {
            q: 'Qual é o melhor modelo local pequeno para tool calling?',
            a: 'A nossa escolha editorial é o Gemma 4 26B (16–19 GB no Ollama) para uma GPU de 24 GB e o Qwen3-Coder 30B (19 GB) para ferramentas de código. Numa máquina de 16 GB, experimente um modelo menor como o Gemma 4 12B (cerca de 8 GB no Ollama). O Llama 3.2 3B (2 GB) faz classificação simples; verifique antes de usá-lo para chamadas.',
          },
          {
            q: 'Como medir a precisão de tool calling de um LLM local?',
            a: 'Mantenha o harness fixo e troque só o modelo. Use os servidores MCP ou ferramentas que você realmente usa, escreva 30–50 tarefas por ferramenta (chamadas simples, planos de várias etapas, chamadas paralelas), rode cada uma 3 vezes e avalie quatro sinais: conforme ao esquema, ferramenta certa, argumentos certos e execução bem-sucedida. Informe faixas. Suítes como BFCL ajudam na pré-seleção; quem decide são os seus prompts.',
          },
          {
            q: 'Qual é a melhor plataforma para tool calling local e como o ativo no Ollama, LM Studio, llama.cpp ou vLLM?',
            a: 'A PromptQuorum não classificou esses runtimes. Tool calling é uma configuração do runtime além de uma característica do modelo. No Ollama, escolha um modelo cuja página indique `tools` e envie um array `tools` na requisição. No LM Studio, prefira um modelo com o selo de martelo e confira se a chamada chega em `tool_calls`, não em `content`. No llama.cpp, inicie o `llama-server` com `--jinja`. No vLLM, inicie o servidor com `--enable-auto-tool-choice` e um `--tool-call-parser` adequado. As configurações vêm da documentação de cada projeto, lida em 23 de dezembro de 2026.',
          },
          {
            q: 'Modelos abaixo de 7B dão conta de tool calling?',
            a: 'Alguns sim em testes publicados: o jdhodges (19 de março de 2026) informa 97,5% para o Qwen3.5 4B em 40 casos, um teste japonês (11 de outubro de 2026) 93% com um Qwen3 8B de 3 bits numa GPU de 6 GB, e o mesmo teste japonês 71% para o Llama 3.2. Os resultados variam com a geração, o template e a pontuação. Teste um modelo pequeno nas suas ferramentas.',
          },
          {
            q: 'Quais modelos locais recentes anunciam tool calling?',
            a: 'Em 23 de dezembro de 2026, o model card do Qwen3.6-27B no Hugging Face (Apache-2.0, abril de 2026) diz que o modelo se destaca em tool calling, e a biblioteca do Ollama lista `qwen3.6:27b` e `qwen3.6:35b` com `tools`. O card do Qwen3.8-27B (agosto de 2026, Apache-2.0) descreve uso agêntico, e o Ollama lista um Qwen4 35B-A3B com tag `tools`. Trate-os como candidatos para testar nas suas ferramentas.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Conecte o Ollama a bancos de dados e APIs com MCP: Configuração de agente local 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — implementação prática; a camada de protocolo para a qual os modelos acima realizam tool calls.',
          '[Agentes de IA locais em 2026: O que realmente funciona (e o que ainda falha)](/pt/power-local-llm/autonomous-local-agents-actually-work) — contexto mais amplo; como a confiabilidade do tool calling se compõe ao longo das etapas do loop de agente.',
          '[Continue.dev vs Cline vs Aider: Melhor agente de código local em 2026](/pt/power-local-llm/continue-dev-vs-cline-vs-aider-local) (O Continue.dev foi descontinuado; última versão 2.0.0, junho de 2026) — comparativo de harness para o extremo voltado a código do espectro de agentes.',
          '[Substitua o GitHub Copilot por um LLM local](/pt/power-local-llm/replace-github-copilot-with-local-llm) — caso de uso aplicado para os modelos de tool calling de código acima.',
          '[Melhores modelos open-source no Ollama](/pt/local-llms/top-open-source-models-ollama) — autoridade de modelo mais ampla para o cenário open-weight.',
          '[Quantização de LLMs explicada](/pt/local-llms/llm-quantization-explained) — teoria da quantização e o que significam os níveis Q.',
          '[Resenha do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — um agente de navegador cuja documentação diz que o modelo conectado precisa oferecer suporte a chamada de ferramentas, inclusive com modelos locais do Ollama e do LM Studio.',
        ],
      },
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: 'أفضل النماذج المحلية لاستدعاء الأدوات في 2026: مقارنة',
    seoTitle: 'أفضل نماذج LLM محلية صغيرة لاستدعاء الأدوات 2026: دليل MCP',
    intro:
      'تحدد موثوقية استدعاء الأدوات إلى حد كبير ما إذا كان الوكيل المحلي ينهي المهمة أو يتوقف: إما أن يخرج النموذج استدعاءات سليمة الصيغة أو لا. يقارن هذا الدليل خمسة نماذج مفتوحة الأوزان يوثَّق دعمها لاستدعاء الأدوات (Gemma 4 26B وGLM-4.7-Flash وQwen3 32B وQwen3-Coder 30B وLlama 3.3 70B)، ويستشهد باختبارات منشورة لأطراف ثالثة، ويوضح أي نموذج تجربه أولاً حسب ذاكرة VRAM لديك.',
    metaDescription:
      'أي نموذج محلي صغير يناسب استدعاء الأدوات؟ مقارنة Gemma 4 26B وGLM-4.7-Flash وQwen3 وLlama 3.3 بحسب الحجم والسياق واختبارات خارجية.',
    twitterDescription:
      'مقارنة 5 نماذج محلية موثقة الدعم لاستدعاء الأدوات: Gemma 4 وGLM-4.7-Flash وQwen3 وQwen3-Coder وLlama 3.3. الأحجام والسياق واختبارات خارجية.',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'المطوّرون الذين يبنون وكلاء محليين باستخدام MCP وCline أو تنسيقات مخصصة، ويحتاجون إلى اختيار نموذج استدعاء أدوات يعمل بموثوقية عبر سير عمل نظام الملفات وقاعدة البيانات والمتصفح وGitHub.',
    readTime: '12 دقيقة قراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'نموذج محلي لاستدعاء الأدوات',
    targetKeywords: [
      'أفضل نموذج محلي لاستدعاء الأدوات',
      'gemma 4 مقابل qwen3 في استدعاء الأدوات',
      'معايير نموذج mcp',
      'llm محلي لاستدعاء الوظائف 2026',
      'glm-4.7 استدعاء الأدوات',
      'qwen3-coder mcp',
    ],
    leadAnswerBlock:
      '**على بطاقة بسعة 24 جيجابايت ابدأ بـ Gemma 4 26B: استدعاء الدوال الأصلي فيه موثق وحجم تنزيله في Ollama ‏16–19 جيجابايت. اخترنا Qwen3-Coder 30B للبرمجة، وGLM-4.7-Flash للسياق الطويل، وQwen3 32B بديلاً، وLlama 3.3 70B فقط مع 48 جيجابايت VRAM أو أكثر. هذه اختيارات تحريرية مبنية على ميزات موثقة.**',
    quickAnswerTop: {
      ar: {
        question: 'ما النموذج المحلي الأفضل لاستدعاء الأدوات في 2026؟',
        answer:
          '**Gemma 4 26B** هو اختيارنا التحريري الأول لجهاز بسعة 24 جيجابايت في 2026: توثق Google استدعاء الدوال الأصلي، والترخيص Apache 2.0، وحجم التنزيل في Ollama ‏16–19 جيجابايت. للمدخلات الطويلة **GLM-4.7-Flash** (19 جيجابايت وسياق 198K في Ollama)، ولوكلاء البرمجة **Qwen3-Coder 30B** (19 جيجابايت و256K)، و**Qwen3 32B** (20 جيجابايت) بديل عام، و**Llama 3.3 70B** (43 جيجابايت) خيار من 48 جيجابايت VRAM فأكثر. لم نختبر هذه النماذج؛ جرّب اختيارك على أدواتك.',
        bullets: [
          'اختيارات تحريرية حسب VRAM: ‏24 جيجابايت ← Gemma 4 26B؛ سياق طويل ← GLM-4.7-Flash؛ برمجة ← Qwen3-Coder 30B؛ ‏48 جيجابايت أو أكثر ← Llama 3.3 70B.',
          'النماذج الخمسة مذكور دعمها للأدوات لدى المطوّر أو في مكتبة Ollama.',
          'وسم `tools` أو ذكر الدعم في بطاقة النموذج يعني أنه يستطيع استدعاء الأدوات، لا مدى موثوقيته.',
          'حجم التنزيل حد أدنى فقط: نافذة السياق تحتاج ذاكرة إضافية.',
          'الصيغ: يعتمد الدعم على النموذج وبيئة التشغيل والأداة المضيفة، فتحقق من تركيبتك.',
          'تستخدم الاختبارات المنشورة مقاييس مختلفة، فقارن أرقامها داخل الاختبار نفسه فقط.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'ما يعنيه استدعاء الأدوات للنماذج المحلية', anchor: '#what-tool-calling' },
      { label: 'كيف اخترنا', anchor: '#methodology' },
      { label: 'مقارنة مباشرة', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: 'النماذج غير الصالحة', anchor: '#non-starters' },
      { label: 'مقارنة تنسيقات استدعاء الأدوات', anchor: '#format-comparison' },
      { label: 'طبقة بيئة التشغيل', anchor: '#runtime-layer' },
      { label: 'اختبارات منشورة أخرى', anchor: '#other-tests' },
      { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءة ذات صلة', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: 'تغطي الشرائح أدناه: 5 نماذج محلية موثقة الدعم لاستدعاء الأدوات (Gemma 4 26B وGLM-4.7-Flash وQwen3 32B وQwen3-Coder 30B وLlama 3.3 70B) وأحجامها ونوافذ سياقها في Ollama، والاختيارات التحريرية حسب VRAM، وصيغ الاستدعاء، و5 أخطاء شائعة. نزّل ملف PDF كبطاقة مرجعية.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**خمسة نماذج موثقة الدعم لاستدعاء الأدوات:** Gemma 4 26B وGLM-4.7-Flash وQwen3 32B وQwen3-Coder 30B وLlama 3.3 70B.',
          '**Gemma 4 26B خيارنا الافتراضي لسعة 24 جيجابايت:** استدعاء دوال أصلي، ترخيص Apache 2.0، ‏16–19 جيجابايت في Ollama.',
          '**GLM-4.7-Flash خيارنا للسياق الطويل:** نموذج MoE من فئة 30B بترخيص MIT وسياق 198K في Ollama.',
          '**Qwen3-Coder 30B خيارنا للبرمجة:** تصف بطاقة النموذج البرمجة الوكيلية مع منصات مثل Cline.',
          '**Llama 3.3 70B يحتاج عتاداً كبيراً:** ‏43 جيجابايت بتكميم Q4_K_M في Ollama.',
          '**اختبر قبل أن تعتمد:** شغّل أدواتك مع النموذج وقالبه الموثق.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**الخيار التحريري الافتراضي (24 جيجابايت VRAM):** Gemma 4 26B، تنزيل 16–19 جيجابايت، سياق 256K.',
          '**السياق الطويل:** GLM-4.7-Flash، ‏19 جيجابايت (Q4_K_M)، ‏198K في Ollama.',
          '**البرمجة:** Qwen3-Coder 30B، ‏19 جيجابايت (Q4_K_M)، سياق 256K.',
          '**أكبر الخمسة:** Llama 3.3 70B، ‏43 جيجابايت (Q4_K_M)، سياق 128K.',
          '**خيار صغير:** Llama 3.2 3B، ‏2 جيجابايت في Ollama، لخطوات التصنيف البسيطة.',
          '**التكميم:** ننصح بالبدء بـ Q4_K_M.',
          '**الموثوقية:** لا ننشر معدلات نجاح خاصة بنا؛ راجع اختبارات الأطراف الثالثة أدناه.',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: 'ما يعنيه استدعاء الأدوات للنماذج المحلية',
        content:
          '**استدعاء الأدوات هو قدرة النموذج على إصدار JSON منظّم يُسمّي أداةً ووسائطها — المهارة على جانب اللغة الكبيرة التي تحوّل نموذج دردشة إلى وكيل.** MCP وأدوات OpenAI وأدوات Anthropic وXML لـCline هي تعبيرات بتنسيق wire عن نفس المهارة الجوهرية.',
        items: [
          '**المهارة التي يحتاجها النموذج:** قراءة مخطط الأداة، تحديد ما إذا كان طلب المستخدم يُقابل استدعاء أداة، وإصدار استجابة منظّمة تُسمّي الأداة وتُوفّر وسائط تُطابق المخطط. لا نثر حر بشكل استدعاء أداة — كائن منظّم يمكن للمنظومة تحليله دون أساليب اكتشاف.',
          '**تنسيق wire يتباين؛ المهارة لا.** النموذج الذي يُجري استدعاءات أدوات بموثوقية بتنسيق JSON لأدوات OpenAI يفعل الشيء ذاته بموثوقية في XML لـCline وJSON-RPC لـMCP. المهارة محمولة؛ أخطاء إعادة التنسيق سطحية.',
          '**التدريب على استدعاء الأدوات مهم.** يذكره المطوّرون في بطاقات النماذج، وتضع مكتبة Ollama وسم `tools` على هذه النماذج. تحقق من ذلك أولاً عند الاختيار.',
          '**لماذا يهم تحديداً للوكلاء:** حلقة الوكيل هي تسلسل من استدعاءات الأدوات. حتى معدل موثوقية 95% لكل استدعاء يتراكم — ثمانية خطوات بنسبة 95% تنتهي بنجاح ~66% من الوقت. لذلك تتفوق المنظومات المقيّدة بأبواب الموافقة على الوكلاء المستقلين في المهام الحقيقية: الموافقة البشرية تُعالج أخطاء كل استدعاء.',
          'للتقنيات الموجّهة التي تُحسّن موثوقية استدعاء الأدوات في أي نموذج ممتثل، انظر [توجيه سلسلة التفكير](/ar/prompt-engineering/chain-of-thought-prompting) و[شجرة التفكير وReAct](/ar/prompt-engineering/tree-of-thought-and-react) — كلاهما يُخفّض معدل اختيار النموذج للأداة الخاطئة أو تقديم وسائط غير صحيحة.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'استدعاء الأدوات هو مهارة النموذج اللغوي الكبير في إصدار JSON منظّم يُسمّي أداةً ويُوفّر وسائط تُطابق مخططها؛ MCP وأدوات OpenAI وXML لـCline هي تعبيرات بتنسيق wire عن نفس المهارة.',
          },
          {
            type: 'plain-terms',
            text: 'النموذج القادر على استدعاء الأدوات يقرأ قائمة الأدوات المتاحة ويقرر أيها يلائم الطلب ثم ينتج استجابة منظمة باسم الأداة ومعاملاتها. صيغة النقل (JSON أو XML أو JSON-RPC) قرار الأداة المضيفة، أما صحة الاستدعاء فتعتمد أيضاً على النموذج وقالب المحادثة.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'موثوقية كل استدعاء تتراكم عبر حلقة الوكيل. معدل 95% لكل استدعاء في 8 خطوات يُنتج نجاحاً ~66% من الوقت. خطّط للتراكم — أبقِ آفاق الخطة قصيرة، استخدم أبواب الموافقة، وفضّل النموذج الموثوق الأصغر الذي يتعامل مع أطول أفق واقعي لديك.',
          },
        ],
        image: '/images/tool-calling-what-is-it-es.svg',
        imageCaption: 'استدعاء الأدوات في 5 خطوات: موجّه المستخدم ← يقرأ اللغة الكبيرة مخططات الأدوات المتاحة ← يُصدر JSON منظّماً بالأداة والوسائط ← تتحقق المنظومة من المخطط ← تُنفَّذ الأداة (نظام ملفات، قاعدة بيانات، متصفح، API). تنسيق wire يتباين؛ مهارة اللغة الكبيرة الجوهرية لا تتباين.',
      },
      methodology: {
        id: 'methodology',
        title: 'كيف اخترنا',
        content:
          '**هذه اختيارات تحريرية مبنية على وثائق منشورة. لم تختبر PromptQuorum هذه النماذج ولم تقس أداءها.** الأساس هو الصفحات المذكورة ضمن المصادر.',
        items: [
          '**دعم الأدوات:** ذكره في بطاقة النموذج أو وسم `tools` في مكتبة Ollama.',
          '**الحجم والسياق:** القيم المعروضة في مكتبة Ollama في 26 ديسمبر 2026.',
          '**الترخيص والتخصص:** كما يصفهما المطوّر، مثل البرمجة أو السياق الطويل.',
          '**أرقام الأداء:** من اختبارات أطراف ثالثة فقط، مع ذكر صاحبها وإعدادها.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: 'مقارنة مباشرة: خمسة نماذج لاستدعاء الأدوات في 2026',
        content:
          '**تختلف النماذج الخمسة أساساً في الحجم ونافذة السياق والتخصص.** يعرض الجدول حقائق موثقة، والعمود الأخير قراءتنا التحريرية.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'جرّب Gemma 4 26B للاستخدام العام على 24 جيجابايت، وGLM-4.7-Flash للسياق الطويل، وQwen3-Coder 30B للبرمجة، وQwen3 32B بديلاً، وLlama 3.3 70B مع 48 جيجابايت VRAM أو أكثر.',
          },
          {
            type: 'plain-terms',
            text: 'الخمسة موثقة الدعم لاستدعاء الأدوات. تختلف في حاجتها إلى الذاكرة وفي الغرض الذي صُممت له. أما تكرار فشل الاستدعاء فيعتمد على أدواتك والقالب وبيئة التشغيل، فقِسه بنفسك.',
          },
        ],
        columns: [
          'النموذج',
          'التنزيل (Ollama)',
          'السياق (Ollama)',
          'نختاره لـ',
        ],
        rows: [
          { "النموذج": "Gemma 4 26B", "التنزيل (Ollama)": "16–19 GB", "السياق (Ollama)": "256K", "نختاره لـ": "وكلاء عامون، 24 جيجابايت" },
          { "النموذج": "GLM-4.7-Flash", "التنزيل (Ollama)": "19 GB", "السياق (Ollama)": "198K", "نختاره لـ": "مدخلات طويلة" },
          { "النموذج": "Qwen3 32B", "التنزيل (Ollama)": "20 GB", "السياق (Ollama)": "40K", "نختاره لـ": "بديل متعدد الاستخدام" },
          { "النموذج": "Qwen3-Coder 30B", "التنزيل (Ollama)": "19 GB", "السياق (Ollama)": "256K", "نختاره لـ": "وكلاء البرمجة" },
          { "النموذج": "Llama 3.3 70B", "التنزيل (Ollama)": "43 GB", "السياق (Ollama)": "128K", "نختاره لـ": "عتاد كبير، 48 جيجابايت+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B: الخيار الافتراضي لسعة 24 جيجابايت',
        content:
          '**نقترح تثبيت Gemma 4 26B أولاً.** تصف بطاقة النموذج من Google استدعاء الدوال الأصلي، وتعرضه مكتبة Ollama بوسم `tools`.',
        items: [
          '**الموثق:** ‏26B A4B (خليط خبراء)، سياق 256K، ترخيص Apache 2.0.',
          '**الحجم:** ‏16–19 جيجابايت في Ollama، لذا تترك بطاقة 24 جيجابايت مساحة محدودة للسياق.',
          '**الاستخدام:** الوكلاء العامون ومعالجة المستندات وفرز البريد وأدوات الملفات وقواعد البيانات.',
          '**جهاز أصغر:** حجم Gemma 4 12B نحو 8 جيجابايت في Ollama.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash: خيار السياق الطويل',
        content:
          '**GLM-4.7-Flash خيارنا عندما تكون المدخلات طويلة.** هو نموذج خليط خبراء من فئة 30B، وتذكر مكتبة Ollama سياق 198K ووسم `tools`.',
        items: [
          '**الموثق:** ترخيص MIT، وتذكر بطاقة النموذج المحلل `glm47` لـ vLLM.',
          '**الحجم:** ‏19 جيجابايت بتكميم Q4_K_M في Ollama، والسياقات الطويلة تحتاج ذاكرة أكبر بكثير.',
          '**نتيجة طرف ثالث:** يفيد اختبار jdhodges ‏(19 مارس 2026) بنسبة 95% على 40 حالة.',
          '**الاستخدام:** المستندات الطويلة ومهام الوكلاء على قواعد شيفرة كبيرة.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: البديل العام',
        content:
          '**Qwen3 32B بديل للعمل العام مع قدر خفيف من البرمجة.** تذكر بطاقة النموذج أن Qwen3 متميز في استدعاء الأدوات.',
        items: [
          '**الموثق:** ترخيص Apache 2.0، وسياق أصلي 32K يصل إلى 131K مع YaRN وفق البطاقة.',
          '**الحجم:** ‏20 جيجابايت في Ollama.',
          '**الأدوات:** توصي البطاقة بـ Qwen-Agent الذي يتولى قوالب الاستدعاء ومحللاته.',
          '**الاستخدام:** نموذج واحد للأعمال المختلطة.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: خيار البرمجة',
        content:
          '**Qwen3-Coder 30B خيارنا لعمل الوكلاء المتمحور حول الشيفرة.** تصف بطاقته البرمجة الوكيلية ودعم منصات مثل Cline وصيغة خاصة لاستدعاء الدوال.',
        items: [
          '**الموثق:** ترخيص Apache 2.0 وسياق أصلي 256K.',
          '**الحجم:** ‏19 جيجابايت بتكميم Q4_K_M في Ollama.',
          '**الذاكرة:** تقترح البطاقة تقصير السياق عند نقص الذاكرة.',
          '**الاستخدام:** وكلاء البرمجة وإعادة هيكلة المستودعات وتتبع الأخطاء.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: الخيار الكبير',
        content:
          '**لا يستحق Llama 3.3 70B التجربة إلا إذا كان العتاد كافياً.** تعرضه مكتبة Ollama بوسم `tools`.',
        items: [
          '**الحجم:** ‏43 جيجابايت بتكميم Q4_K_M في Ollama، وسياق 128K.',
          '**العتاد:** خطط لـ 48 جيجابايت VRAM أو أكثر، أو 64 جيجابايت من الذاكرة الموحدة.',
          '**نتيجة طرف ثالث:** منحه Docker ‏(30 يونيو 2025) درجة F1 ‏0.607 في اختيار الأداة، أقل من Qwen3 14B ‏(0.971) في الاختبار نفسه.',
          '**الاستخدام:** الأجهزة الكبيرة التي تحققت فيها منه على مهامك.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'النموذج الأكبر لا يستدعي الأدوات أفضل تلقائياً. قارنه بنموذج 26B–32B على أدواتك قبل دفع ثمن الذاكرة الإضافية.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'النماذج غير الصالحة لاستدعاء الأدوات',
        content:
          '**ثلاث حالات كثيراً ما تسبب فشل استدعاء الأدوات.** تحقق منها قبل لوم الأداة المضيفة.',
        items: [
          '**النماذج الصغيرة جداً.** تتباين نتائج الاختبارات المنشورة كثيراً، فتحقق من أي نموذج دون 7B على أدواتك قبل استخدامه في خطط متعددة الخطوات.',
          '**نماذج بلا دعم موثق.** بلا وسم `tools` أو ذكر في البطاقة، توقع ظهور الاستدعاءات نصاً عادياً.',
          '**التكميم الشديد.** ننصح بالبدء بـ Q4_K_M. لم يجد Docker فرقاً ذا دلالة بين النسخ المكممة وغير المكممة في النماذج التي جرب فيها الاثنتين.',
          '**قالب محادثة أو محلل خاطئ:** تصل الاستدعاءات نصاً أو لا تُحلل. راجع طبقة التشغيل أدناه.',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'تنسيقات استدعاء الأدوات: نفس المهارة، تنسيق wire مختلف',
        content:
          '**اختيار الصيغة قرار الأداة المضيفة والبروتوكول.** يعتمد الدعم على النموذج وبيئة التشغيل والأداة، فتحقق من التركيبة التي تستخدمها.',
        columns: ['التنسيق', 'أين يظهر', 'صارم؟', 'تحمّل المخرجات المشوّهة'],
        rows: [
          { 'التنسيق': 'أدوات OpenAI (JSON)', 'أين يظهر': 'API OpenAI', 'صارم؟': 'مُتحقَّق من المخطط', 'تحمّل المخرجات المشوّهة': 'يعرض الخطأ، النموذج يُعيد المحاولة' },
          { 'التنسيق': 'كتل أداة XML لـCline', 'أين يظهر': 'إضافة Cline لـVS Code', 'صارم؟': 'صارم جداً', 'تحمّل المخرجات المشوّهة': 'تتوقف الحلقة حتى يصحَّح الاستدعاء' },
          { 'التنسيق': 'MCP JSON-RPC 2.0', 'أين يظهر': 'Goose وCline وLM Studio', 'صارم؟': 'مُتحقَّق من المخطط', 'تحمّل المخرجات المشوّهة': 'يعرض الخطأ، النموذج يُعيد المحاولة؛ التنسيق الذي يتقارب إليه النظام البيئي' },
          { 'التنسيق': 'كتل SEARCH/REPLACE لـAider', 'أين يظهر': 'CLI Aider', 'صارم؟': 'مطابقة نمط حرفية', 'تحمّل المخرجات المشوّهة': 'رفض وإعادة المحاولة' },
        ],
        items: [
          '**كيف تتحقق:** شغّل بعض مهامك في الأداة التي تنوي استخدامها.',
          '**التداعية:** اختر التنسيق الذي تدعمه منظومتك بشكل أصيل لا التنسيق الأحسن في المعايير. النموذج هو المتغير الرئيسي.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'اختر التنسيق الذي تدعمه منظومتك أصلاً. وتجربة استخدام المنظومة (الموافقة على كل خطوة، سجل التدقيق، التكامل مع IDE) مهمة أيضاً في الواقع العملي.',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'لماذا يفشل نموذج موثوق مع ذلك: طبقة بيئة التشغيل',
        content:
          '**قد يستدعي نموذج الأدوات جيداً في إعداد ويفشل في آخر، لأن بيئة التشغيل يجب أن تحول مخرجاته إلى استدعاء منظم.** الإعدادات التالية من وثائق أربع بيئات تشغيل، قُرئت في 23 ديسمبر 2026.',
        items: [
          '**llama.cpp:** تنص وثيقة استدعاء الدوال فيه على أن استدعاء الأدوات يتطلب الخيار `--jinja` حتى يُستخدم قالب الدردشة الخاص بالنموذج. النماذج التي لها معالج مدمج (تذكر الوثيقة Llama 3.x وQwen 2.5 والنماذج على نمط Hermes وMistral Nemo وGPT-OSS) تُحلَّل أصلاً؛ وغيرها يعود إلى معالج عام. وتحذّر الوثيقة نفسها من أن التكميم الشديد لذاكرة KV (مثل `-ctk q4_0`) قد يضر باستدعاء الأدوات.',
          '**vLLM:** تشترط وثائقه `--enable-auto-tool-choice` مع `--tool-call-parser` يطابق النموذج (مثل `hermes` أو `llama3_json` أو `qwen3_xml`). وتذكر أن المحلل يضمن استدعاءً قابلاً للتحليل لا استدعاءً جيداً. وتذكر بطاقة نموذج Qwen3.6-27B على Hugging Face الخيار `--tool-call-parser qwen3_coder` لـvLLM.',
          '**LM Studio:** تميّز وثائق استخدام الأدوات فيه بين النماذج ذات الدعم الأصلي (بأيقونة المطرقة) والنماذج ذات الدعم الافتراضي. وإذا تعذّر تحليل المخرجات يظهر الاستدعاء نصاً عادياً في `content` بدل `tool_calls`.',
          '**Ollama:** تسرد كل صفحة نموذج في مكتبة Ollama قدراته. وتعني الوسم `tools` أن النموذج يمكن استخدامه مع الحقل `tools` في واجهة الدردشة، وهي تدعم أيضاً الاستدعاءات المتوازية والبث. تحقّق من الوسم قبل اختبار نموذج. مثال على صفحة في المكتبة: [Qwen3.6](https://ollama.com/library/qwen3.6)، قُرئت في 23 ديسمبر 2026.',
          '**عدم توافق القالب يبدو كفشل في النموذج:** يعزو اختبار jdhodges (أدناه) الدرجات المنخفضة لـxLAM-2 8B (15%) وHammer 2.1 7B (20%) في LM Studio إلى توافق قالب الدردشة لا إلى النموذجين نفسيهما. وإذا جاءت درجة نموذج دون أرقامه المنشورة بكثير، فاختبره في بيئة تشغيل وبقالب يوثّقهما مؤلفوه.',
          '**عدد الأدوات:** يذكر [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) أن اختيار الأداة يصبح أصعب كلما زاد عدد الأدوات أو خوادم MCP النشطة. ويذكر [InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/) أن أسماء الدوال المختلقة تتكرر أكثر عند تعريف أدوات كثيرة على النماذج الأصغر، وينصح بإبقاء عدد الأدوات دون 5 إلى 10 للنماذج بحجم 7B (قُرئ كلاهما في 23 ديسمبر 2026). لم تقس PromptQuorum ذلك؛ اعرض فقط أدوات MCP التي تحتاجها المهمة.',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: 'كيف تقارن الاختبارات المنشورة الأخرى',
        content:
          '**تقيس الاختبارات المنشورة استدعاء الأدوات بطرق مختلفة.** قرأت PromptQuorum المقالات الثلاثة التالية في 23 ديسمبر 2026. الأرقام لأصحابها ولا تصح مقارنتها ببعضها.',
        columns: ['الاختبار', 'الإعداد', 'النتيجة المعلنة'],
        rows: [
          { 'الاختبار': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)، 30 يونيو 2025', 'الإعداد': '21 نموذجاً، 3,570 اختباراً، MacBook Pro M4 Max 128 GB', 'النتيجة المعلنة': 'Qwen3 14B Q4_K_M F1 0.971؛ Llama 3.3 70B 0.607' },
          { 'الاختبار': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/)، 19 مارس 2026', 'الإعداد': '13 نموذجاً، 40 حالة، LM Studio، AMD AI Max+ 395', 'النتيجة المعلنة': 'Qwen3.5 4B 97.5%؛ GLM-4.7-Flash 95%؛ Qwen3 8B 85%' },
          { 'الاختبار': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd)، 11 أكتوبر 2026', 'الإعداد': 'Ollama، GPU بسعة 6 GB، 42 حالة × 5 مرات لكل نموذج', 'النتيجة المعلنة': 'Qwen3 8B 3 بت 93%؛ gemma4:latest 78%؛ Llama 3.2 71%' },
        ],
        items: [
          '**Docker ‏(30 يونيو 2025):** قيّم اختيار الأداة بمقياس F1 عبر 3,570 اختباراً. بلغ Qwen3 14B Q4_K_M ‏0.971 بنحو 142 ثانية لكل تفاعل، وسجل Llama 3.3 70B Q4_K_M ‏0.607 في ذلك الإعداد. ولم يجد فرقاً ذا دلالة بين النسخ المكممة وغير المكممة في النماذج التي جرب فيها الاثنتين.',
          '**jdhodges (19 مارس 2026):** قيّم 13 نموذجاً على 40 حالة في LM Studio. اجتاز Qwen3.5 4B ما نسبته 97.5% وGLM-4.7-Flash نسبة 95%. ولاحظ المؤلف أن حجم النموذج لم يتنبأ بالجودة في تلك المجموعة؛ إذ تفوّق Qwen3.5 4B (3.4 GB) على نماذج أكبر.',
          '**sumikaapp، باليابانية (11 أكتوبر 2026):** شغّل 42 حالة خمس مرات لكل نموذج على Ollama بوحدة GPU سعتها 6 GB. بلغ Qwen3 8B بتكميم 3 بت نسبة 93% (Q4_K_M: 84%)، وgemma4:latest نسبة 78%، وLlama 3.2 3B نسبة 71%، وgemma4:e2b-it-qat نسبة 41%.',
          '**ما يعنيه ذلك لهذه الصفحة:** يختلف جيل النموذج والقالب وطريقة التقييم بين الاختبارات، فاختبر النموذج على أدواتك بقالبه الموثق قبل قبوله أو استبعاده.',
          '**منشورات بالكورية:** يذكر منشور على brunch.co.kr ([رابط](https://brunch.co.kr/@2a50c213d2ac47c/118)، 26 يونيو 2026) أن Qwen 3.5 9B على RTX 4060 Ti بذاكرة 8 GB وقع في حلقات تكرار أثناء مهام برمجة تستخدم الأدوات؛ ويضيف كاتبه أن نماذج فئة 27B إلى 35B جيدة بما يكفي، بحسب ما يُقال، بحيث لا تكون البرمجة «مشكلة كبيرة» (نقلاً عن الغير؛ لم تختبر PromptQuorum ذلك). ويذكر درس على velog ([رابط](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent)، 19 أبريل 2026) أن محلل استدعاء الأدوات `qwen3_coder` مطلوب لـ Qwen3.6-35B-A3B على vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة عند اختيار نموذج استدعاء الأدوات',
        items: [
          '**الخطأ 1: إلقاء اللوم على المنظومة في أخطاء استدعاء الأدوات.** تظهر الأعراض (XML مشوّه، كتل SEARCH مُعبَّر عنها، كود غير متطابق) بأشكال مختلفة حسب المنظومة؛ السبب عادةً نموذج بدون تدريب على استدعاء الأدوات. غيّر النموذج أولاً؛ غيّر المنظومة فقط إن أكّدت أن النموذج يُجري استدعاءات نظيفة في مكان آخر.',
          '**الخطأ 2: التكميم المفرط ليلائم بطاقة أصغر.** اختر النموذج والتكميم معاً، وقارن نموذجاً كبيراً منخفض البتات بآخر أصغر بتكميم Q4_K_M على مهامك.',
          '**الخطأ 3: افتراض أن الاستدعاء "البسيط" ينجح مع أي نموذج صغير.** تحقق حتى من مهام الخطوة الواحدة بالنموذج والقالب اللذين ستستخدمهما.',
          '**الخطأ 4: تجاهل تراكم الاستدعاءات المتسلسلة.** معدل 95% لكل استدعاء يتراكم عبر خطوات حلقة الوكيل. مهمة من ثمانية خطوات بنسبة 95% لكل خطوة تنتهي بنجاح ~66% من الوقت. خطّط للتراكم — أبقِ آفاق الخطة قصيرة، استخدم أبواب الموافقة، وفضّل النموذج الموثوق الأصغر الذي يتعامل مع أطول أفق واقعي لديك.',
          '**الخطأ 5: ملاحقة أرقام لوحات الصدارة بدلاً من موثوقية MCP.** المعايير العامة (BFCL وToolBench) مفيدة لكنها لا تنطبق حرفياً على خوادم MCP. المعيار الصحيح هو عملك الفعلي.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — تعريفات مخطط JSON-RPC والنقل ودورة الحياة.',
          '[لوحة صدارة Berkeley Function Calling (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — معيار عام لاستدعاء الوظائف؛ إشارة اتجاهية مفيدة، لا تعادل MCP.',
          '[مكتبة نماذج Ollama](https://ollama.com/library) — توافر النماذج ومؤشرات دعم استدعاء الأدوات ومستويات التكميم المُشار إليها أعلاه.',
          '[مستودع modelcontextprotocol/servers على GitHub](https://github.com/modelcontextprotocol/servers) — خوادم MCP المرجعية. خوادم sqlite وpuppeteer وgithub أصبحت الآن [مؤرشفة](https://github.com/modelcontextprotocol/servers-archived).',
          'صفحات النماذج، قُرئت في 26 ديسمبر 2026: [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[وثائق Ollama عن استدعاء الأدوات](https://docs.ollama.com/capabilities/tool-calling) — الحقل `tools` والاستدعاءات المتوازية والبث؛ قُرئت في 23 ديسمبر 2026.',
          '[وثيقة llama.cpp عن استدعاء الدوال](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja` والمعالجات الأصلية وتحذير ذاكرة KV؛ قُرئت في 23 ديسمبر 2026.',
          '[وثائق vLLM عن استدعاء الأدوات](https://docs.vllm.ai/en/latest/features/tool_calling/) — الاختيار التلقائي للأداة والمحللات؛ قُرئت في 23 ديسمبر 2026.',
          '[وثائق LM Studio عن استخدام الأدوات](https://lmstudio.ai/docs/developer/openai-compat/tools) — الدعم الأصلي مقابل الافتراضي؛ قُرئت في 23 ديسمبر 2026.',
          '[بطاقة نموذج Qwen3.6-27B](https://huggingface.co/Qwen/Qwen3.6-27B) — عبارة عن استدعاء الأدوات وخيارات تشغيل vLLM؛ قُرئت في 23 ديسمبر 2026.',
          '[بطاقة نموذج Qwen3.8-27B](https://huggingface.co/Qwen/Qwen3.8-27B) — الترخيص ووصف الاستخدام في الوكلاء؛ قُرئت في 23 ديسمبر 2026.',
          '[مكتبة Ollama: Qwen3.6](https://ollama.com/library/qwen3.6) — الوسوم والقدرات؛ قُرئت في 23 ديسمبر 2026.',
          '[مكتبة Ollama: Qwen4](https://ollama.com/library/qwen4) — الوسوم والقدرات؛ قُرئت في 23 ديسمبر 2026.',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — تقييم 21 نموذجاً، 30 يونيو 2025؛ قُرئ في 23 ديسمبر 2026.',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — تقييم LM Studio، 19 مارس 2026؛ قُرئ في 23 ديسمبر 2026.',
          '[sumikaapp على note.com](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — مقارنة يابانية على Ollama، 11 أكتوبر 2026؛ قُرئت في 23 ديسمبر 2026.',
          '[brunch.co.kr: ما يستطيع LLM المحلي فعله وما لا يستطيعه](https://brunch.co.kr/@2a50c213d2ac47c/118) — منشور كوري عن نموذج 9B على وحدة GPU بذاكرة 8 GB، 26 يونيو 2026؛ قُرئ في 23 ديسمبر 2026.',
          '[velog: درس Qwen3.6 وvLLM واستدعاء الأدوات](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — إعداد المحلل، 19 أبريل 2026؛ قُرئ في 23 ديسمبر 2026.',
          '[NeverCodeAlone: نماذج MCP والتعامل مع الأدوات](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — ملاحظات ممارسين عن القوالب والمحللات وعدد الأدوات؛ قُرئت في 23 ديسمبر 2026.',
          '[InsiderLLM: استدعاء الدوال مع النماذج المحلية](https://insiderllm.com/guides/function-calling-local-llms/) — دليل ممارسين عن بيئات التشغيل وقوائم الأدوات؛ قُرئ في 23 ديسمبر 2026.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما النموذج المحلي الذي يمتلك أعلى معدل نجاح في استدعاء الأدوات في 2026؟',
            a: 'لا ننشر معدلات نجاح خاصة بنا. في اختبارات منشورة، يفيد jdhodges ‏(19 مارس 2026) بأن Qwen3.5 4B حقق 97.5% وGLM-4.7-Flash ‏95% على 40 حالة، ويفيد Docker ‏(30 يونيو 2025) بأن Qwen3 14B حقق F1 ‏0.971. المقاييس مختلفة، فاختبر مرشحيك على أدواتك.',
          },
          {
            q: 'هل يعمل استدعاء الأدوات الأصيل لـGemma 4 دون حيل في الموجّه؟',
            a: 'تصف بطاقة Google استدعاء الدوال الأصلي، وتعرض مكتبة Ollama ‏Gemma 4 بوسم `tools`، فتمرر أدواتك عبر واجهة الأدوات في بيئة التشغيل. أما فائدة التعليمات الإضافية فتعتمد على الأداة المضيفة وأدواتك.',
          },
          {
            q: 'هل يستطيع Llama 3.3 70B إجراء استدعاءات أدوات بموثوقية؟',
            a: 'تعرضه مكتبة Ollama بوسم `tools`، فهو يستطيع استدعاء الأدوات. تنزيله بتكميم Q4_K_M ‏43 جيجابايت. منحه Docker ‏(30 يونيو 2025) درجة F1 ‏0.607 في اختيار الأداة، فتحقق منه على مهامك قبل الاعتماد عليه.',
          },
          {
            q: 'أي نموذج يتعامل أفضل مع استدعاءات الدوال المتوازية؟',
            a: 'ليست لدينا مقارنة لهذه الخمسة في الاستدعاءات المتوازية. تصفها وثائق Ollama، أما مدى إجادة نموذج لها فيُختبر بمطالباتك.',
          },
          {
            q: 'هل الإصدارات المكمّمة أضعف أداءً في استدعاء الأدوات؟',
            a: 'يعتمد على النموذج. لم يجد Docker ‏(30 يونيو 2025) فرقاً ذا دلالة في النماذج التي جرب فيها النسختين. وتحذر وثائق llama.cpp من أن التكميم الشديد لذاكرة KV قد يضر باستدعاء الأدوات. ننصح بالبدء بـ Q4_K_M.',
          },
          {
            q: 'هل يمكنني ضبط نموذج أصغر دقيقاً لتحسين استدعاء الأدوات؟',
            a: 'ممكن، لكنه نادراً ما يكون مجدياً كخطوة أولى. ابدأ بنموذج موثق الدعم لاستدعاء الأدوات. وللأدوات الخاصة بمجال ما قد يستحق LoRA صغير التقييم على مطالبات اختبارك.',
          },
          {
            q: 'ما النموذج الأكثر موثوقية لمخرجات JSON؟',
            a: 'إخراج JSON الموثوق واستدعاء الأدوات الموثوق مرتبطان وليسا متطابقين. لم نقارن هذه النماذج في إخراج JSON، فاختبر كلاً منهما على حدة.',
          },
          {
            q: 'هل يعمل استدعاء الأدوات في إعدادات CPU فقط؟',
            a: 'تقنياً نعم، لكن حلقات الوكلاء تستهلك رموزاً كثيرة، لذا تكون أجهزة المعالج وحده بطيئة في المهام متعددة الخطوات. تكفي للتقييم والتصنيف البسيط بنماذج صغيرة. وللاستخدام المنتظم تكون بطاقة رسومية أو ذاكرة Apple Silicon الموحدة الخيار العملي.',
          },
          {
            q: 'يُظهر Cline فشلاً متكرراً في استدعاءات الأدوات — هل السبب النموذج أم الموجّه؟',
            a: 'كلاهما ممكن. يقترح Cline توجيهه بمطالبة جديدة، وهو يستحق محاولة. إذا استمر فشل المهمة نفسها فتحقق من دعم الأدوات والقالب والتكميم، ثم شغّل المطالبة ذاتها دون تغيير على نموذج آخر. إذا توقف الفشل فالمطالبة على الأرجح لم تكن السبب.',
          },
          {
            q: 'ما النماذج مفتوحة المصدر التي تدعم استدعاء الأدوات، وما أصغرها؟',
            a: 'النماذج الخمسة هنا مفتوحة الأوزان وتعمل دون اتصال، واستدعاء الدوال واستخدام الأدوات اسمان للقدرة نفسها. لا يوجد أصغر نموذج موثوق واحد: بعض الاختبارات المنشورة تقيّم نماذج 4B و8B عالياً ضمن إعدادها. تحقق من أصغر مرشح على أدواتك قبل تركه يسلسل الاستدعاءات دون إشراف.',
          },
          {
            q: 'هل تُغيّر الإصدارات الأحدث مثل Qwen3.6 أو Llama 4 هذه التوصيات؟',
            a: 'ليس تلقائياً. Qwen3.6 ‏(27B كثيف ونموذج 35B) مرشح طبيعي لسعة 24 جيجابايت. لم تجد PromptQuorum نسخة coder مخصصة من Qwen3.6 في 23 ديسمبر 2026. أما Llama 4 Scout وMaverick فنموذجا MoE كبيران: يحتاج Scout نحو 55 جيجابايت VRAM بتكميم Q4، وهي فئة عتاد أخرى. قيّم الإصدارات الجديدة على عملك.',
          },
          {
            q: 'ما أفضل نموذج محلي صغير لاستدعاء الأدوات؟',
            a: 'اختيارنا التحريري Gemma 4 26B ‏(16–19 جيجابايت في Ollama) لبطاقة 24 جيجابايت، وQwen3-Coder 30B ‏(19 جيجابايت) لأدوات الشيفرة. على جهاز 16 جيجابايت جرب نموذجاً أصغر مثل Gemma 4 12B ‏(نحو 8 جيجابايت في Ollama). يصلح Llama 3.2 3B ‏(2 جيجابايت) للتصنيف البسيط؛ تحقق منه قبل استخدامه للاستدعاءات.',
          },
          {
            q: 'كيف أقيس دقة استدعاء الأدوات في نموذج LLM محلي؟',
            a: 'ثبّت الأداة المضيفة وغيّر النموذج فقط. اختر خوادم MCP أو الأدوات التي تستخدمها فعلاً، واكتب 30–50 مهمة لكل أداة (استدعاءات مفردة وخطط متعددة الخطوات واستدعاءات متوازية)، وشغّل كلاً منها 3 مرات، وقيّم أربع إشارات: مطابقة المخطط، والأداة الصحيحة، والمعاملات الصحيحة، ونجاح التنفيذ. اذكر النتائج كنطاقات. تفيد مجموعات مثل BFCL في الفرز الأولي، والحكم لمطالباتك.',
          },
          {
            q: 'ما أفضل منصة لاستدعاء الأدوات محلياً، وكيف أفعّله في Ollama وLM Studio وllama.cpp وvLLM؟',
            a: 'لم ترتب PromptQuorum بيئات التشغيل هذه. استدعاء الأدوات إعداد في بيئة التشغيل كما هو سمة للنموذج. في Ollama اختر نموذجاً تذكر صفحته `tools` وأرسل مصفوفة `tools` مع الطلب. في LM Studio فضّل نموذجاً بشارة المطرقة وتأكد من وصول الاستدعاء في `tool_calls` لا في `content`. في llama.cpp شغّل `llama-server` مع `--jinja`. في vLLM شغّل الخادم مع `--enable-auto-tool-choice` و`--tool-call-parser` المناسب. هذه الإعدادات من وثائق كل مشروع، قُرئت في 23 ديسمبر 2026.',
          },
          {
            q: 'هل تتعامل النماذج دون 7B مع استدعاء الأدوات؟',
            a: 'بعضها نعم في اختبارات منشورة: يفيد jdhodges ‏(19 مارس 2026) بأن Qwen3.5 4B حقق 97.5% على 40 حالة، واختبار ياباني (11 أكتوبر 2026) بأن Qwen3 8B بتكميم 3 بت على بطاقة 6 جيجابايت حقق 93%، وقاس الاختبار الياباني نفسه 71% لـ Llama 3.2. تختلف النتائج بحسب الجيل والقالب والتقييم، فاختبر النموذج الصغير على أدواتك.',
          },
          {
            q: 'ما النماذج المحلية الأحدث التي تعلن دعم استدعاء الأدوات؟',
            a: 'حتى 23 ديسمبر 2026 تذكر بطاقة Qwen3.6-27B على Hugging Face ‏(Apache-2.0، أبريل 2026) أن النموذج متميز في استدعاء الأدوات، وتدرج مكتبة Ollama ‏`qwen3.6:27b` و`qwen3.6:35b` مع `tools`. وتصف بطاقة Qwen3.8-27B ‏(أغسطس 2026، Apache-2.0) استخدام الوكلاء، وتدرج Ollama ‏Qwen4 35B-A3B بوسم `tools`. اعتبرها مرشحة للتجربة على أدواتك.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[ربط Ollama بقواعد البيانات وAPIs باستخدام MCP: إعداد وكيل محلي 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — تنفيذ عملي؛ طبقة البروتوكول التي تُجري عليها النماذج أعلاه استدعاءات الأدوات.',
          '[وكلاء الذكاء الاصطناعي المحلية في 2026: ما يعمل حقاً (وما يظل يفشل)](/ar/power-local-llm/autonomous-local-agents-actually-work) — سياق أوسع؛ كيف تتراكم موثوقية استدعاء الأدوات عبر خطوات حلقة الوكيل.',
          '[Continue.dev مقابل Cline مقابل Aider: أفضل وكيل كود محلي في 2026](/ar/power-local-llm/continue-dev-vs-cline-vs-aider-local) (توقف تطوير Continue.dev; آخر إصدار 2.0.0، يونيو 2026) — مقارنة المنظومات للطرف الموجّه للكود من طيف الوكلاء.',
          '[استبدل GitHub Copilot بنموذج LLM محلي](/ar/power-local-llm/replace-github-copilot-with-local-llm) — حالة استخدام تطبيقية لنماذج استدعاء أدوات الكود أعلاه.',
          '[أفضل النماذج مفتوحة المصدر في Ollama](/ar/local-llms/top-open-source-models-ollama) — مرجع نماذج أوسع لمشهد الأوزان المفتوحة.',
          '[شرح تكميم النماذج اللغوية](/ar/local-llms/llm-quantization-explained) — نظرية التكميم ومعنى مستويات Q.',
          '[مراجعة Nanobrowser](/ar/power-local-llm/nanobrowser-review) — وكيل متصفح تذكر وثائقه أن النموذج المتصل يجب أن يدعم استدعاء الأدوات، بما في ذلك نماذج Ollama وLM Studio المحلية.',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Local AI Agents & Tool Use',
    title: '2026년 도구 호출용 로컬 모델 비교',
    seoTitle: '도구 호출용 소형 로컬 LLM 비교 2026: MCP 가이드',
    intro:
      '로컬 에이전트가 작업을 끝내는지 멈추는지는 도구 호출의 안정성에 크게 좌우됩니다. 모델이 올바른 형식의 호출을 내거나 내지 못합니다. 이 가이드는 도구 호출이 문서화된 오픈 웨이트 모델 5종(Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B)을 비교하고, 제3자가 공개한 테스트를 인용하며, VRAM에 따라 먼저 시도할 모델을 알려 드립니다.',
    metaDescription:
      '도구 호출에 맞는 소형 로컬 LLM은? Gemma 4 26B, GLM-4.7-Flash, Qwen3, Llama 3.3을 크기, 컨텍스트, 제3자 테스트로 비교합니다.',
    twitterDescription:
      '도구 호출이 문서화된 로컬 모델 5종 비교: Gemma 4, GLM-4.7-Flash, Qwen3, Qwen3-Coder, Llama 3.3. 크기, 컨텍스트, 제3자 테스트.',
    current_models_mentioned: [
      'Gemma 4 26B',
      'GLM-4.7-Flash',
      'Qwen3 32B',
      'Qwen3-Coder 30B',
      'Llama 3.3 70B',
      'Llama 3.2 3B',
      'Qwen3.6 27B',
      'Llama 4 Scout',
      'Qwen3.8 27B',
      'Qwen3.5 4B',
    ],
    current_hardware_mentioned: [
          'NVIDIA RTX 4090 24 GB',
        ],
    audience:
      'MCP, Cline 또는 커스텀 오케스트레이션으로 로컬 에이전트를 구축하는 개발자로, 파일 시스템·데이터베이스·브라우저·GitHub 워크플로우에서 신뢰성 있게 동작하는 Tool Calling 모델을 선택해야 하는 분들을 위한 자료입니다.',
    readTime: '12분 분량',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 모델 tool calling',
    targetKeywords: [
      '로컬 llm tool calling 추천',
      'gemma 4 vs qwen3 tool calling',
      'mcp 모델 벤치마크',
      'llm 로컬 function calling 2026',
      'glm-4.7 tool calls',
      'qwen3-coder mcp',
    ],
    leadAnswerBlock:
      '**24GB GPU라면 Gemma 4 26B부터 시작하세요. 네이티브 함수 호출이 문서화되어 있고 Ollama 다운로드 크기는 16~19GB입니다. 코드에는 Qwen3-Coder 30B, 긴 컨텍스트에는 GLM-4.7-Flash, 대안으로 Qwen3 32B, Llama 3.3 70B는 VRAM 48GB 이상일 때만 권합니다. 문서화된 기능을 바탕으로 한 편집부 선정입니다.**',
    quickAnswerTop: {
      ko: {
        question: '2026년 Tool Calling에 가장 좋은 로컬 모델은 무엇입니까?',
        answer:
          '2026년 24GB 환경에서 편집부가 가장 먼저 권하는 모델은 **Gemma 4 26B**입니다. Google이 네이티브 함수 호출을 문서화했고, 라이선스는 Apache 2.0, Ollama 다운로드 크기는 16~19GB입니다. 긴 입력에는 **GLM-4.7-Flash**(19GB, Ollama 기준 198K), 코딩 에이전트에는 **Qwen3-Coder 30B**(19GB, 256K), 범용 대안은 **Qwen3 32B**(20GB), VRAM 48GB 이상이면 **Llama 3.3 70B**(43GB)입니다. 당사는 이 모델들을 테스트하지 않았으므로 직접 도구로 확인하세요.',
        bullets: [
          'VRAM별 편집부 선정: 24GB → Gemma 4 26B, 긴 컨텍스트 → GLM-4.7-Flash, 코드 → Qwen3-Coder 30B, 48GB 이상 → Llama 3.3 70B.',
          '5종 모두 개발사 또는 Ollama 라이브러리에서 도구 지원이 표시됩니다.',
          '`tools` 태그나 모델 카드 설명은 도구를 호출할 수 있다는 뜻이지 얼마나 안정적인지는 아닙니다.',
          '다운로드 크기는 최소치일 뿐이며 컨텍스트에는 추가 메모리가 필요합니다.',
          '형식: 지원 여부는 모델, 런타임, 하네스에 따라 다르므로 사용하는 조합을 확인하세요.',
          '공개 테스트는 지표가 서로 다르므로 같은 테스트 안에서만 수치를 비교하세요.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '로컬 모델에서 Tool Calling의 의미', anchor: '#what-tool-calling' },
      { label: '선정 방법', anchor: '#methodology' },
      { label: '직접 비교', anchor: '#comparison' },
      { label: 'Gemma 4 26B', anchor: '#gemma-4' },
      { label: 'GLM-4.7-Flash', anchor: '#glm-4.7' },
      { label: 'Qwen3 32B', anchor: '#qwen3' },
      { label: 'Qwen3-Coder 30B', anchor: '#qwen3-coder' },
      { label: 'Llama 3.3 70B', anchor: '#llama-3-3' },
      { label: '적합하지 않은 모델', anchor: '#non-starters' },
      { label: 'Tool Call 형식 비교', anchor: '#format-comparison' },
      { label: '런타임 계층', anchor: '#runtime-layer' },
      { label: '다른 공개 테스트', anchor: '#other-tests' },
      { label: '흔한 실수', anchor: '#common-mistakes' },
      { label: '출처', anchor: '#sources' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 자료', anchor: '#related-reading' },
    ],
    gammaEmbedUrl: '/presentations/best-local-models-tool-calling-2026-static.html',
    gammaDescription: '아래 슬라이드는 도구 호출이 문서화된 로컬 모델 5종(Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B)의 Ollama 크기와 컨텍스트, VRAM별 편집부 선정, 호출 형식, 흔한 실수 5가지를 다룹니다. PDF를 참고 카드로 내려받으세요.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**도구 호출이 문서화된 5종:** Gemma 4 26B, GLM-4.7-Flash, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B.',
          '**24GB 환경의 기본 선택은 Gemma 4 26B:** 네이티브 함수 호출, Apache 2.0, Ollama 16~19GB.',
          '**긴 컨텍스트는 GLM-4.7-Flash:** 30B급 MoE, MIT 라이선스, Ollama 198K.',
          '**코드는 Qwen3-Coder 30B:** 모델 카드가 Cline 같은 플랫폼의 에이전트 코딩을 설명합니다.',
          '**Llama 3.3 70B는 대형 하드웨어용:** Ollama Q4_K_M 기준 43GB.',
          '**의존하기 전에 테스트:** 문서화된 템플릿으로 직접 도구를 실행해 보세요.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**편집부 기본 선택(VRAM 24GB):** Gemma 4 26B, 16~19GB, 컨텍스트 256K.',
          '**긴 컨텍스트:** GLM-4.7-Flash, 19GB(Q4_K_M), Ollama 198K.',
          '**코드:** Qwen3-Coder 30B, 19GB(Q4_K_M), 256K.',
          '**5종 중 최대:** Llama 3.3 70B, 43GB(Q4_K_M), 128K.',
          '**소형 선택지:** Llama 3.2 3B, Ollama 2GB, 단순 분류 단계용.',
          '**양자화:** Q4_K_M부터 시작하기를 권합니다.',
          '**안정성:** 당사 자체 성공률은 발표하지 않습니다. 아래 제3자 테스트를 참고하세요.',
        ],
      },
      whatToolCalling: {
        id: 'what-tool-calling',
        title: '로컬 모델에서 Tool Calling의 의미',
        content:
          '**Tool calling은 도구와 그 인수를 지정하는 구조화된 JSON을 발행하는 모델의 능력입니다 — 채팅 모델을 에이전트로 변환하는 LLM 측 기술입니다.** MCP, OpenAI 도구, Anthropic 도구, Cline XML은 모두 동일한 기본 기술의 wire 형식 표현입니다.',
        items: [
          '**모델에 필요한 기술:** 도구 스키마를 읽고, 사용자 요청이 도구 호출에 해당하는지 결정하고, 도구를 지정하고 스키마에 맞는 인수를 제공하는 구조화된 응답을 발행합니다. 자유 텍스트 산문으로 도구 호출처럼 보이는 것이 아니라 — harness가 휴리스틱 없이 파싱할 수 있는 구조화된 객체입니다.',
          '**Wire 형식은 다양하지만 기술은 다양하지 않습니다.** OpenAI 도구 JSON 형식에서 신뢰성 있게 tool calling을 수행하는 모델은 일반적으로 Cline XML과 MCP JSON-RPC에서도 신뢰성 있게 수행합니다. 기술은 이식 가능합니다; 재형식화 실패는 표면적입니다.',
          '**도구 호출 학습이 중요합니다.** 개발사는 모델 카드에 이를 명시하고 Ollama 라이브러리는 해당 모델에 `tools` 태그를 붙입니다. 모델을 고를 때 가장 먼저 확인하세요.',
          '**에이전트에 특히 중요한 이유:** 에이전트 루프는 tool call의 연속입니다. 호출당 95%의 신뢰성도 복합됩니다 — 8단계에서 95%는 ~66%의 시간에 성공적으로 완료됩니다. 그래서 승인 게이트가 있는 경계 harness가 실제 작업에서 자율 에이전트를 능가합니다: 인간 승인이 호출당 실패를 복구합니다.',
          '모든 호환 모델에서 tool calling 신뢰성을 향상시키는 프롬프팅 기술은 [체인 오브 소트 프롬프팅](/ko/prompt-engineering/chain-of-thought-prompting)과 [트리 오브 소트와 ReAct](/ko/prompt-engineering/tree-of-thought-and-react)를 참조하십시오 — 둘 다 모델이 잘못된 도구를 선택하거나 잘못된 인수를 제공하는 비율을 줄여줍니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Tool calling은 도구를 지정하고 스키마에 맞는 인수를 제공하는 구조화된 JSON을 발행하는 LLM 측 기술입니다; MCP, OpenAI 도구, Cline XML은 모두 동일한 기술의 wire 형식 표현입니다.',
          },
          {
            type: 'plain-terms',
            text: '도구 호출 모델은 사용 가능한 도구 목록을 읽고, 요청에 맞는 도구를 골라, 도구 이름과 인수가 담긴 구조화된 응답을 만듭니다. 전송 형식(JSON, XML, JSON-RPC)은 하네스가 정하지만, 호출이 맞는지는 모델과 채팅 템플릿에도 달려 있습니다.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '호출당 신뢰성은 에이전트 루프 전체에 걸쳐 복합됩니다. 8단계에서 호출당 95% 비율은 ~66%의 시간에 성공적으로 완료됩니다. 복합을 계획하십시오 — 계획 지평선을 짧게 유지하고, 승인 게이트를 사용하며, 현실적인 가장 긴 지평선을 처리할 수 있는 가장 작은 신뢰할 수 있는 모델을 선택하십시오.',
          },
        ],
        image: '/images/tool-calling-what-is-it-en.svg',
        imageCaption: 'Tool calling 5단계: 사용자 프롬프트 → LLM이 사용 가능한 도구 스키마 읽기 → 도구와 인수가 포함된 구조화된 JSON 발행 → harness가 스키마에 대해 검증 → 도구 실행(파일 시스템, 데이터베이스, 브라우저, API). Wire 형식은 다양하지만 기본 LLM 기술은 다양하지 않습니다.',
      },
      methodology: {
        id: 'methodology',
        title: '선정 방법',
        content:
          '**공개 문서를 바탕으로 한 편집부 선정입니다. PromptQuorum은 이 모델들을 테스트하거나 벤치마크하지 않았습니다.** 근거는 출처에 적은 페이지입니다.',
        items: [
          '**도구 지원:** 모델 카드의 설명 또는 Ollama 라이브러리의 `tools` 태그.',
          '**크기와 컨텍스트:** 2026년 12월 26일 Ollama 라이브러리에 표시된 값.',
          '**라이선스와 용도:** 코드나 긴 컨텍스트 등 개발사의 설명 기준.',
          '**성능 수치:** 제3자 테스트만 작성자와 구성을 밝혀 인용합니다.',
        ],
      },
      comparison: {
        id: 'comparison',
        title: '직접 비교: 2026년 5개 Tool Calling 모델',
        content:
          '**5종의 차이는 주로 크기, 컨텍스트, 용도입니다.** 표는 문서화된 사실이며 마지막 열은 편집부의 해석입니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '24GB 범용에는 Gemma 4 26B, 긴 컨텍스트에는 GLM-4.7-Flash, 코드에는 Qwen3-Coder 30B, 대안으로 Qwen3 32B, VRAM 48GB 이상이면 Llama 3.3 70B를 시도해 보세요.',
          },
          {
            type: 'plain-terms',
            text: '5종 모두 도구 호출이 문서화되어 있습니다. 필요한 메모리와 개발사가 의도한 용도가 다릅니다. 호출 실패 빈도는 도구, 템플릿, 런타임에 따라 다르므로 직접 측정하세요.',
          },
        ],
        columns: [
          '모델',
          '다운로드(Ollama)',
          '컨텍스트(Ollama)',
          '편집부 추천 용도',
        ],
        rows: [
          { "모델": "Gemma 4 26B", "다운로드(Ollama)": "16–19 GB", "컨텍스트(Ollama)": "256K", "편집부 추천 용도": "범용 에이전트, 24GB" },
          { "모델": "GLM-4.7-Flash", "다운로드(Ollama)": "19 GB", "컨텍스트(Ollama)": "198K", "편집부 추천 용도": "긴 입력" },
          { "모델": "Qwen3 32B", "다운로드(Ollama)": "20 GB", "컨텍스트(Ollama)": "40K", "편집부 추천 용도": "범용 대안" },
          { "모델": "Qwen3-Coder 30B", "다운로드(Ollama)": "19 GB", "컨텍스트(Ollama)": "256K", "편집부 추천 용도": "코딩 에이전트" },
          { "모델": "Llama 3.3 70B", "다운로드(Ollama)": "43 GB", "컨텍스트(Ollama)": "128K", "편집부 추천 용도": "대형 장비, 48GB+" },
        ],
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 26B: 24GB 환경의 기본 선택',
        content:
          '**가장 먼저 설치할 모델로 Gemma 4 26B를 권합니다.** Google 모델 카드는 네이티브 함수 호출을 설명하며 Ollama 라이브러리에 `tools` 태그가 있습니다.',
        items: [
          '**문서 사양:** 26B A4B(MoE), 컨텍스트 256K, Apache 2.0.',
          '**크기:** Ollama 16~19GB이므로 24GB GPU에서는 컨텍스트 여유가 제한적입니다.',
          '**용도:** 범용 에이전트, 문서 처리, 이메일 분류, 파일 및 데이터베이스 도구.',
          '**더 작은 장비:** Gemma 4 12B는 Ollama에서 약 8GB입니다.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7-Flash: 긴 컨텍스트 선택',
        content:
          '**입력이 길 때는 GLM-4.7-Flash를 선택합니다.** 30B급 MoE 모델이며 Ollama 라이브러리에 198K 컨텍스트와 `tools` 태그가 표시됩니다.',
        items: [
          '**문서 사양:** MIT 라이선스. 모델 카드는 vLLM용 `glm47` 파서를 안내합니다.',
          '**크기:** Ollama Q4_K_M 19GB. 긴 컨텍스트에는 훨씬 많은 메모리가 필요합니다.',
          '**제3자 결과:** jdhodges 테스트(2026년 3월 19일)는 40개 사례에서 95%를 보고했습니다.',
          '**용도:** 긴 문서와 대형 코드베이스의 에이전트 작업.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: 범용 대안',
        content:
          '**Qwen3 32B는 일반 작업과 가벼운 코드를 함께 다루는 대안입니다.** 모델 카드는 Qwen3가 도구 호출에 뛰어나다고 밝힙니다.',
        items: [
          '**문서 사양:** Apache 2.0. 모델 카드 기준 기본 32K, YaRN 사용 시 최대 131K.',
          '**크기:** Ollama 20GB.',
          '**도구:** 모델 카드는 호출 템플릿과 파서를 처리하는 Qwen-Agent를 권장합니다.',
          '**용도:** 혼합 작업을 한 모델로.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: 코드 선택',
        content:
          '**코드 중심 에이전트 작업에는 Qwen3-Coder 30B를 선택합니다.** 모델 카드는 에이전트 코딩, Cline 같은 플랫폼 지원, 전용 함수 호출 형식을 설명합니다.',
        items: [
          '**문서 사양:** Apache 2.0, 기본 256K.',
          '**크기:** Ollama Q4_K_M 19GB.',
          '**메모리:** 모델 카드는 메모리가 부족하면 컨텍스트를 줄이라고 안내합니다.',
          '**용도:** 코딩 에이전트, 저장소 리팩터링, 디버깅.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: 대형 선택지',
        content:
          '**Llama 3.3 70B는 하드웨어가 충분할 때만 시도할 만합니다.** Ollama 라이브러리에 `tools` 태그가 있습니다.',
        items: [
          '**크기:** Ollama Q4_K_M 43GB, 컨텍스트 128K.',
          '**하드웨어:** VRAM 48GB 이상 또는 통합 메모리 64GB 이상을 잡으세요.',
          '**제3자 결과:** Docker(2025년 6월 30일)의 도구 선택 F1은 0.607로, 같은 테스트의 Qwen3 14B(0.971)보다 낮았습니다.',
          '**용도:** 직접 작업으로 확인한 대형 환경.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '큰 모델이 도구를 자동으로 더 잘 호출하지는 않습니다. 추가 메모리에 비용을 쓰기 전에 26B~32B 모델과 직접 도구로 비교하세요.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Tool Calling에 적합하지 않은 모델',
        content:
          '**도구 호출 실패를 자주 일으키는 상황은 세 가지입니다.** 하네스를 탓하기 전에 확인하세요.',
        items: [
          '**매우 작은 모델.** 공개 테스트 결과가 크게 엇갈립니다. 7B 미만 모델을 다단계 계획에 쓰기 전에 직접 도구로 확인하세요.',
          '**도구 지원이 문서화되지 않은 모델.** `tools` 태그나 모델 카드 설명이 없으면 호출이 일반 텍스트로 나올 수 있습니다.',
          '**과도한 양자화.** Q4_K_M부터 시작하기를 권합니다. Docker는 두 버전을 모두 시험한 모델에서 양자화 여부에 따른 유의미한 차이가 없었다고 보고했습니다.',
          '**잘못된 채팅 템플릿이나 파서:** 호출이 텍스트로 오거나 해석되지 않습니다. 아래 런타임 계층을 참고하세요.',
        ],
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Tool Call 형식: 동일한 기술, 다른 wire 형식',
        content:
          '**형식 선택은 하네스와 프로토콜의 결정입니다.** 지원 여부는 모델, 런타임, 하네스에 달려 있으므로 사용하는 조합을 확인하세요.',
        columns: ['형식', '어디에 나타나는가', '엄격한가?', '오형성 출력에 대한 허용도'],
        rows: [
          { '형식': 'OpenAI 도구(JSON)', '어디에 나타나는가': 'OpenAI API', '엄격한가?': '스키마 검증됨', '오형성 출력에 대한 허용도': '오류 표시, 모델 재시도' },
          { '형식': 'Cline XML 도구 블록', '어디에 나타나는가': 'VS Code Cline 확장', '엄격한가?': '매우 엄격', '오형성 출력에 대한 허용도': '호출이 수정될 때까지 루프 정지' },
          { '형식': 'MCP JSON-RPC 2.0', '어디에 나타나는가': 'Goose, Cline, LM Studio', '엄격한가?': '스키마 검증됨', '오형성 출력에 대한 허용도': '오류 표시, 모델 재시도; 생태계가 수렴하는 wire 형식' },
          { '형식': 'Aider SEARCH/REPLACE 블록', '어디에 나타나는가': 'Aider CLI', '엄격한가?': '리터럴 패턴 매칭', '오형성 출력에 대한 허용도': '거부 후 재시도' },
        ],
        items: [
          '**확인 방법:** 사용할 하네스에서 직접 작업 몇 가지를 실행해 보세요.',
          '**시사점:** 모델에 맞는 형식이 아닌 harness가 기본적으로 지원하는 형식을 선택하십시오. 모델이 핵심 변수입니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'harness가 기본 지원하는 형식을 선택하십시오. harness의 사용성(단계별 승인, 감사 기록, IDE 통합)도 실제 성공에 크게 영향을 줍니다.',
          },
        ],
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: '신뢰할 수 있는 모델도 실패하는 이유: 런타임 계층',
        content:
          '**한 구성에서 호출을 잘하는 모델이 다른 구성에서는 실패할 수 있습니다. 런타임이 모델 출력을 구조화된 호출로 바꿔야 하기 때문입니다.** 아래 설정은 2026년 12월 23일에 읽은 네 런타임의 문서에서 가져왔습니다.',
        items: [
          '**llama.cpp:** function calling 문서에 따르면 도구 호출에는 모델의 채팅 템플릿을 사용하도록 하는 `--jinja` 플래그가 필요합니다. 내장 핸들러가 있는 모델(문서는 Llama 3.x, Qwen 2.5, Hermes 계열, Mistral Nemo, GPT-OSS를 나열합니다)은 기본으로 파싱되고, 나머지는 범용 핸들러로 대체됩니다. 같은 문서는 KV 캐시의 극단적인 양자화(예: `-ctk q4_0`)가 도구 호출을 해칠 수 있다고 경고합니다.',
          '**vLLM:** 문서는 `--enable-auto-tool-choice`와 모델에 맞는 `--tool-call-parser`(예: `hermes`, `llama3_json`, `qwen3_xml`)를 요구합니다. 파서가 보장하는 것은 파싱 가능한 호출이지 품질이 좋은 호출이 아니라고 명시합니다. Hugging Face의 Qwen3.6-27B 모델 카드는 vLLM용으로 `--tool-call-parser qwen3_coder`를 제시합니다.',
          '**LM Studio:** 도구 사용 문서는 네이티브 지원 모델(망치 배지 표시)과 기본 지원 모델을 구분합니다. 출력을 파싱할 수 없으면 호출이 `tool_calls`가 아니라 `content`에 일반 텍스트로 나타납니다.',
          '**Ollama:** Ollama 라이브러리의 각 모델 페이지에는 기능이 나열되어 있습니다. `tools` 태그는 채팅 API의 `tools` 필드로 모델을 사용할 수 있음을 뜻하며, 이 API는 병렬 호출과 스트리밍도 지원합니다. 모델을 테스트하기 전에 태그를 확인하십시오. 라이브러리 페이지 예시: [Qwen3.6](https://ollama.com/library/qwen3.6)(2026년 12월 23일에 읽음).',
          '**템플릿 불일치는 모델의 실패처럼 보입니다:** jdhodges의 테스트(아래)는 LM Studio에서 xLAM-2 8B(15%)와 Hammer 2.1 7B(20%)의 낮은 점수를 모델 자체가 아니라 채팅 템플릿 호환성 탓으로 돌립니다. 모델의 점수가 공개된 수치보다 크게 낮다면, 작성자가 문서화한 런타임과 템플릿에서 다시 테스트하십시오.',
          '**도구의 수:** [NeverCodeAlone](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026)은 활성화된 도구나 MCP 서버가 많을수록 도구 선택이 어려워진다고 보고합니다. [InsiderLLM](https://insiderllm.com/guides/function-calling-local-llms/)은 작은 모델에 도구를 많이 정의하면 지어낸 함수 이름이 더 자주 나타난다고 보고하며, 7B 모델에서는 도구를 5~10개 미만으로 유지하라고 권합니다(둘 다 2026년 12월 23일에 읽음). PromptQuorum은 이를 측정하지 않았습니다. 작업에 필요한 MCP 도구만 노출하십시오.',
        ],
      },
      otherTests: {
        id: 'other-tests',
        title: '다른 공개 테스트와의 비교',
        content:
          '**공개 테스트는 도구 호출을 서로 다른 방식으로 측정합니다.** PromptQuorum은 아래 세 글을 2026년 12월 23일에 읽었습니다. 수치는 각 작성자의 것이며 서로 비교할 수 없습니다.',
        columns: ['테스트', '구성', '보고된 결과'],
        rows: [
          { '테스트': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 2025년 6월 30일', '구성': '21개 모델, 3,570개 테스트, MacBook Pro M4 Max 128GB', '보고된 결과': 'Qwen3 14B Q4_K_M F1 0.971; Llama 3.3 70B 0.607' },
          { '테스트': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 2026년 3월 19일', '구성': '13개 모델, 40개 케이스, LM Studio, AMD AI Max+ 395', '보고된 결과': 'Qwen3.5 4B 97.5%; GLM-4.7-Flash 95%; Qwen3 8B 85%' },
          { '테스트': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 2026년 10월 11일', '구성': 'Ollama, 6GB GPU, 42개 케이스 x 모델당 5회', '보고된 결과': 'Qwen3 8B 3비트 93%; gemma4:latest 78%; Llama 3.2 71%' },
        ],
        items: [
          '**Docker(2025년 6월 30일):** 3,570건의 테스트에서 도구 선택을 F1로 평가했습니다. Qwen3 14B Q4_K_M은 상호작용당 약 142초에 0.971, Llama 3.3 70B Q4_K_M은 이 하네스에서 0.607이었습니다. 두 버전을 모두 시험한 모델에서는 양자화 여부에 따른 유의미한 차이가 없었다고 합니다.',
          '**jdhodges(2026년 3월 19일):** LM Studio에서 13개 모델을 40개 케이스로 평가했습니다. Qwen3.5 4B는 97.5%, GLM-4.7-Flash는 95%를 통과했습니다. 저자는 이 세트에서 모델 크기가 품질을 예측하지 못했다고 밝혔으며, 3.4GB인 Qwen3.5 4B가 더 큰 모델을 앞섰습니다.',
          '**sumikaapp(일본어, 2026년 10월 11일):** 6GB GPU의 Ollama에서 모델당 42개 케이스를 5회씩 실행했습니다. 3비트 Qwen3 8B는 93%(Q4_K_M 84%), gemma4:latest는 78%, Llama 3.2 3B는 71%, gemma4:e2b-it-qat는 41%였습니다.',
          '**이 페이지에 주는 의미:** 테스트마다 모델 세대, 템플릿, 채점이 다릅니다. 채택하거나 제외하기 전에 문서화된 템플릿과 직접 도구로 시험하세요.',
          '**한국어 글:** brunch.co.kr의 글([링크](https://brunch.co.kr/@2a50c213d2ac47c/118), 2026년 6월 26일)은 RTX 4060 Ti 8GB에서 Qwen 3.5 9B가 도구를 쓰는 코딩 작업 중 반복 루프에 빠졌다고 전하며, 글쓴이는 27B~35B급 모델이 코딩에 "큰 문제가 없는 수준"이라고 한다고 덧붙입니다(전해 들은 내용이며 PromptQuorum은 이를 테스트하지 않았습니다). velog 튜토리얼([링크](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 2026년 4월 19일)은 vLLM에서 Qwen3.6-35B-A3B를 쓸 때 `qwen3_coder` 도구 호출 파서가 필수라고 설명합니다.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Tool Calling 모델 선택 시 흔한 실수',
        items: [
          '**실수 1: tool calling 실패를 harness 탓으로 돌리기.** 증상(오형성 XML, 산문으로 바뀐 SEARCH 블록, 일치하지 않는 코드)은 harness에 따라 다른 형태로 나타나지만; 원인은 보통 tool calling 훈련 없는 모델입니다. 먼저 모델을 바꾸십시오; 모델이 다른 곳에서 깨끗하게 tool calling을 수행함을 확인한 후에만 harness를 바꾸십시오.',
          '**실수 2: 작은 GPU에 맞추려고 과도하게 양자화하기.** 모델과 양자화를 함께 고르고, 저비트 대형 모델과 Q4_K_M 소형 모델을 직접 작업으로 비교하세요.',
          '**실수 3: "단순한" 호출은 어떤 소형 모델도 된다고 가정하기.** 한 단계 작업도 실제 쓸 모델과 템플릿으로 확인하세요.',
          '**실수 4: 체인 호출 복합 무시하기.** 호출당 95% 비율은 에이전트 루프 단계에 걸쳐 복합됩니다. 단계당 95%의 8단계 작업은 ~66%의 시간에 성공적으로 완료됩니다. 복합을 계획하십시오 — 계획 지평선을 짧게 유지하고, 승인 게이트를 사용하며, 현실적인 가장 긴 지평선을 처리할 수 있는 가장 작은 신뢰할 수 있는 모델을 선택하십시오.',
          '**실수 5: MCP 안정성보다 리더보드 수치 좇기.** 공개 벤치마크(BFCL, ToolBench)는 참고가 되지만 MCP 서버 작업에 그대로 적용되지 않습니다. 올바른 기준은 실제 작업입니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — JSON-RPC 스키마, 전송, 수명 주기 정의.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — 공개 function calling 벤치마크; 유용한 방향적 신호이지만 MCP와 동일하지 않음.',
          '[Ollama 모델 라이브러리](https://ollama.com/library) — 모델 가용성, tool calling 지원 표시기, 위에 참조된 양자화 수준.',
          '[modelcontextprotocol/servers GitHub 저장소](https://github.com/modelcontextprotocol/servers) — MCP 참조 서버. sqlite, puppeteer, github 서버는 현재 [보관 처리](https://github.com/modelcontextprotocol/servers-archived)되었습니다.',
          '모델 페이지(2026년 12월 26일 확인): [Gemma 4 model card](https://ai.google.dev/gemma/docs/core/model_card_4), [GLM-4.7-Flash](https://huggingface.co/zai-org/GLM-4.7-Flash), [Qwen3-32B](https://huggingface.co/Qwen/Qwen3-32B), [Qwen3-Coder-30B](https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct); Ollama: [gemma4](https://ollama.com/library/gemma4/tags), [glm-4.7-flash](https://ollama.com/library/glm-4.7-flash/tags), [qwen3](https://ollama.com/library/qwen3/tags), [qwen3-coder](https://ollama.com/library/qwen3-coder/tags), [llama3.3](https://ollama.com/library/llama3.3/tags), [llama3.2](https://ollama.com/library/llama3.2/tags)',
          '[Ollama 도구 호출 문서](https://docs.ollama.com/capabilities/tool-calling) — `tools` 필드, 병렬 호출, 스트리밍(2026년 12월 23일에 읽음).',
          '[llama.cpp function calling 문서](https://github.com/ggml-org/llama.cpp/blob/master/docs/function-calling.md) — `--jinja`, 네이티브 핸들러, KV 캐시 경고(2026년 12월 23일에 읽음).',
          '[vLLM 도구 호출 문서](https://docs.vllm.ai/en/latest/features/tool_calling/) — 자동 도구 선택과 파서(2026년 12월 23일에 읽음).',
          '[LM Studio 도구 사용 문서](https://lmstudio.ai/docs/developer/openai-compat/tools) — 네이티브 지원과 기본 지원의 차이(2026년 12월 23일에 읽음).',
          '[Qwen3.6-27B 모델 카드](https://huggingface.co/Qwen/Qwen3.6-27B) — 도구 호출 관련 설명과 vLLM 실행 옵션(2026년 12월 23일에 읽음).',
          '[Qwen3.8-27B 모델 카드](https://huggingface.co/Qwen/Qwen3.8-27B) — 라이선스와 에이전트 용도 설명(2026년 12월 23일에 읽음).',
          '[Ollama 라이브러리: Qwen3.6](https://ollama.com/library/qwen3.6) — 태그와 기능(2026년 12월 23일에 읽음).',
          '[Ollama 라이브러리: Qwen4](https://ollama.com/library/qwen4) — 태그와 기능(2026년 12월 23일에 읽음).',
          '[Docker: Tool Calling with Local LLMs](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/) — 21개 모델 평가, 2025년 6월 30일(2026년 12월 23일에 읽음).',
          '[jdhodges.com: 13 local LLMs on tool calling](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/) — LM Studio 평가, 2026년 3월 19일(2026년 12월 23일에 읽음).',
          '[note.com의 sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd) — 일본어 Ollama 비교, 2026년 10월 11일(2026년 12월 23일에 읽음).',
          '[brunch.co.kr: 로컬 LLM로 가능한 일과 하지 못하는 일](https://brunch.co.kr/@2a50c213d2ac47c/118) — 8GB GPU에서의 9B 모델 경험, 2026년 6월 26일(2026년 12월 23일에 읽음).',
          '[velog: Qwen3.6 vLLM 도구 호출 튜토리얼](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent) — 파서 설정 안내, 2026년 4월 19일(2026년 12월 23일에 읽음).',
          '[NeverCodeAlone: MCP와 도구 처리 모델](https://nevercodealone.de/de/vibe-coding/vibe-coding-modelle/lokale-modelle-tool-calling-mcp-2026) — 템플릿, 파서, 도구 수에 관한 실무자 메모(2026년 12월 23일에 읽음).',
          '[InsiderLLM: 로컬 LLM의 function calling](https://insiderllm.com/guides/function-calling-local-llms/) — 런타임과 도구 목록에 관한 실무자 가이드(2026년 12월 23일에 읽음).',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '2026년 tool calling에서 가장 높은 성공률을 가진 로컬 모델은 무엇입니까?',
            a: '당사 자체 성공률은 발표하지 않습니다. 공개 테스트에서 jdhodges(2026년 3월 19일)는 40개 사례에서 Qwen3.5 4B 97.5%, GLM-4.7-Flash 95%를, Docker(2025년 6월 30일)는 Qwen3 14B의 F1 0.971을 보고했습니다. 지표가 다르므로 후보를 직접 도구로 시험하세요.',
          },
          {
            q: 'Gemma 4의 기본 tool calling이 프롬프팅 트릭 없이 작동합니까?',
            a: 'Google 모델 카드는 네이티브 함수 호출을 설명하고 Ollama 라이브러리의 Gemma 4에는 `tools` 태그가 있으므로, 런타임의 도구 인터페이스로 도구를 넘기면 됩니다. 추가 지시가 도움이 되는지는 하네스와 도구에 달려 있습니다.',
          },
          {
            q: 'Llama 3.3 70B가 신뢰성 있게 tool call을 수행할 수 있습니까?',
            a: 'Ollama 라이브러리에 `tools` 태그가 있으므로 도구를 호출할 수 있습니다. Q4_K_M 다운로드는 43GB입니다. Docker(2025년 6월 30일)의 도구 선택 F1은 0.607이었으니 의존하기 전에 직접 확인하세요.',
          },
          {
            q: '병렬 함수 호출을 가장 잘하는 모델은 무엇인가요?',
            a: '이 5종의 병렬 호출 비교 자료는 없습니다. Ollama의 도구 호출 문서는 병렬 호출을 설명하지만, 모델이 얼마나 잘 쓰는지는 직접 프롬프트로 확인해야 합니다.',
          },
          {
            q: '양자화된 버전이 tool calling에서 성능이 저하됩니까?',
            a: '모델에 따라 다릅니다. Docker(2025년 6월 30일)는 두 버전을 모두 시험한 모델에서 유의미한 차이가 없었다고 보고했습니다. llama.cpp 문서는 극단적인 KV 캐시 양자화가 도구 호출을 해칠 수 있다고 경고합니다. Q4_K_M부터 시작하기를 권합니다.',
          },
          {
            q: 'tool calling을 개선하기 위해 소형 모델을 파인튜닝할 수 있습니까?',
            a: '가능하지만 첫 단계로는 대개 효율이 낮습니다. 도구 호출이 문서화된 모델부터 쓰고, 특정 분야 도구가 있다면 작은 LoRA를 직접 테스트 프롬프트로 평가해 볼 만합니다.',
          },
          {
            q: '신뢰할 수 있는 JSON 출력에 어떤 모델이 가장 좋습니까?',
            a: '안정적인 JSON 출력과 안정적인 도구 호출은 관련이 있지만 같지 않습니다. 당사는 JSON 출력으로 이 모델들을 비교하지 않았으므로 따로 테스트하세요.',
          },
          {
            q: 'CPU 전용 설정에서 tool calling이 작동합니까?',
            a: '기술적으로는 가능하지만 에이전트 루프는 토큰을 많이 써서 CPU 전용 환경은 다단계 작업이 느립니다. 평가나 소형 모델의 단순 분류에는 충분합니다. 상시 사용에는 GPU나 Apple Silicon 통합 메모리가 현실적입니다.',
          },
          {
            q: 'Cline에서 tool call 실패가 반복됩니다 — 모델 문제입니까, 프롬프트 문제입니까?',
            a: '둘 다 가능합니다. Cline은 새 프롬프트로 안내해 보라고 권하며 한 번은 시도할 만합니다. 같은 작업이 계속 실패하면 도구 지원, 템플릿, 양자화를 확인한 뒤 같은 프롬프트를 다른 모델에서 그대로 실행하세요. 실패가 멈추면 원인은 아마 프롬프트가 아닙니다.',
          },
          {
            q: '어떤 오픈소스 모델이 tool calling을 지원하며, 가장 작은 모델은 무엇입니까?',
            a: '여기의 5종은 모두 오픈 웨이트이며 오프라인에서 동작합니다. 함수 호출과 도구 사용은 같은 기능의 두 이름입니다. 안정적인 최소 모델이 하나로 정해져 있지는 않습니다. 일부 공개 테스트는 자체 구성에서 4B·8B 모델을 높게 평가합니다. 감독 없이 연속 호출을 맡기기 전에 직접 확인하세요.',
          },
          {
            q: 'Qwen3.6이나 Llama 4 같은 최신 릴리스가 이 추천을 바꿉니까?',
            a: '자동으로 바뀌지는 않습니다. Qwen3.6(27B 밀집 모델과 35B 모델)은 24GB 환경의 자연스러운 후보입니다. PromptQuorum은 2026년 12월 23일 기준 Qwen3.6 전용 coder 버전을 찾지 못했습니다. Llama 4 Scout와 Maverick은 대형 MoE이며 Scout는 Q4에서 약 55GB VRAM이 필요한 다른 급입니다. 새 모델은 직접 작업으로 평가하세요.',
          },
          {
            q: '가장 좋은 소형 로컬 Tool Calling 모델은 무엇입니까?',
            a: '편집부 선정은 24GB GPU에 Gemma 4 26B(Ollama 16~19GB), 코드형 도구에 Qwen3-Coder 30B(19GB)입니다. 16GB 장비에서는 Gemma 4 12B(Ollama 약 8GB) 같은 작은 모델을 시도하세요. Llama 3.2 3B(2GB)는 단순 분류용이며 호출에 쓰기 전에 확인해야 합니다.',
          },
          {
            q: '로컬 LLM의 Tool Calling 정확도는 어떻게 벤치마크합니까?',
            a: '하네스는 고정하고 모델만 바꾸세요. 실제 쓰는 MCP 서버나 도구를 고르고, 도구마다 30~50개 작업(단일, 다단계, 병렬)을 만들어 3회씩 실행한 뒤 네 가지(스키마 준수, 올바른 도구, 올바른 인수, 실행 성공)를 채점합니다. 수치는 범위로 제시하세요. BFCL 같은 공개 모음은 후보 선별용이며 결정은 직접 프롬프트로 합니다.',
          },
          {
            q: '로컬 도구 호출에 가장 좋은 플랫폼은 무엇이며, Ollama, LM Studio, llama.cpp, vLLM에서 어떻게 켭니까?',
            a: 'PromptQuorum은 이 런타임들의 순위를 매기지 않았습니다. 도구 호출은 모델 특성이자 런타임 설정입니다. Ollama에서는 페이지에 `tools`가 있는 모델을 고르고 요청에 `tools` 배열을 보냅니다. LM Studio에서는 망치 배지 모델을 우선하고 호출이 `content`가 아닌 `tool_calls`에 오는지 확인합니다. llama.cpp는 `llama-server`를 `--jinja`로 실행합니다. vLLM은 `--enable-auto-tool-choice`와 맞는 `--tool-call-parser`로 실행합니다. 2026년 12월 23일에 읽은 각 프로젝트 문서 기준입니다.',
          },
          {
            q: '7B 미만 모델도 도구 호출을 처리합니까?',
            a: '공개 테스트에서는 가능한 경우도 있습니다. jdhodges(2026년 3월 19일)는 40개 사례에서 Qwen3.5 4B 97.5%를, 일본어 테스트(2026년 10월 11일)는 6GB GPU에서 3비트 Qwen3 8B 93%를, 같은 테스트는 Llama 3.2 71%를 보고했습니다. 세대, 템플릿, 채점에 따라 다르므로 직접 도구로 시험하세요.',
          },
          {
            q: '도구 호출 지원을 내세우는 최신 로컬 모델은 무엇인가요?',
            a: '2026년 12월 23일 기준 Hugging Face의 Qwen3.6-27B 모델 카드(Apache-2.0, 2026년 4월)는 도구 호출에 뛰어나다고 밝히고, Ollama 라이브러리는 `qwen3.6:27b`와 `qwen3.6:35b`를 `tools`와 함께 올려 두었습니다. Qwen3.8-27B 카드(2026년 8월, Apache-2.0)는 에이전트 용도를 설명하며 Ollama에는 `tools` 태그가 붙은 Qwen4 35B-A3B가 있습니다. 직접 도구로 시험할 후보로 보세요.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[MCP로 Ollama를 데이터베이스 및 API에 연결하기: 2026년 로컬 에이전트 설정](/ko/power-local-llm/local-ai-agents-with-mcp) — 실용적인 구현; 위의 모델이 tool call을 수행하는 프로토콜 레이어.',
          '[2026년 로컬 AI 에이전트: 실제로 작동하는 것(그리고 여전히 실패하는 것)](/ko/power-local-llm/autonomous-local-agents-actually-work) — 더 넓은 맥락; 에이전트 루프 단계에 걸쳐 tool calling 신뢰성이 어떻게 복합되는가.',
          '[Continue.dev vs Cline vs Aider: 2026년 최고의 로컬 코드 에이전트](/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local) (Continue.dev는 개발이 중단되었습니다; 최종 버전 2.0.0, 2026년 6월) — 에이전트 스펙트럼의 코드 중심 끝을 위한 harness 비교.',
          '[로컬 LLM으로 GitHub Copilot 대체하기](/ko/power-local-llm/replace-github-copilot-with-local-llm) — 위의 코드 tool calling 모델에 대한 응용 사용 사례.',
          '[Ollama에서 최고의 오픈 소스 모델](/ko/local-llms/top-open-source-models-ollama) — 오픈 가중치 환경에 대한 더 넓은 모델 권한.',
          '[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) — 양자화 원리와 Q 단계의 의미.',
          '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 로컬 Ollama·LM Studio 모델을 포함해 연결된 모델이 도구 호출을 지원해야 한다고 문서에 명시한 브라우저 에이전트.',
        ],
      },
    },
  },
}
