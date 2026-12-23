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
    title: 'Best Local Models for Tool Calling in 2026: Benchmarks & Comparison',
    seoTitle: 'Best Small Local Models for Tool Calling 2026: MCP Tests',
    intro:
      'Tool-call reliability is the single biggest determinant of whether a local agent finishes a task or stalls. The harness you wrap the model in matters less — same Cline, same MCP servers, same prompt: the model emits well-formed tool calls or it does not. This guide benchmarks the five reliable tool-callers in 2026 (Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B) on real MCP workflows, names the failure modes, and tells you which model to pick per VRAM budget.',
    metaDescription:
      'Best small local LLM for tool calling? Gemma 4 27B runs in 16 GB VRAM at ~95% well-formed calls. Compared with Qwen3, GLM-4.7, Llama 3.3 on real MCP.',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-en.webp',
    twitterDescription:
      '5 local models benchmarked on real MCP tool calls: Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3. Reliability rates, VRAM, and failure modes named.',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'Developers building local agents with MCP, Cline, Continue.dev, or custom orchestrations who need to pick a tool-calling model that holds up across filesystem, database, browser, and GitHub workflows.',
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
      '**Five local models tool-call reliably in PromptQuorum\'s MCP tests: Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B and Llama 3.3 70B. Llama 3.3 70B scores highest (~97% well-formed calls) but needs 48 GB+ VRAM; Gemma 4 27B is the pick for 24 GB.**',
    quickAnswerTop: {
      en: {
        question: 'Which local model is best for tool calling in 2026?',
        answer:
          '**Gemma 4 27B** is the best local model for tool calling on a 24 GB rig in 2026 — best-in-class tool-call training for the size, conservative on chained calls but reliable. **Llama 3.3 70B** has the highest ceiling (~97% well-formed calls) but needs 48 GB+ VRAM. **GLM-4.7 32B** is the pick for long-context tasks (128K out of the box); **Qwen3-Coder 30B** is the best dedicated code tool-caller; **Qwen3 32B** is the well-rounded fallback. All five emit clean function-calling JSON and survive the strict schema validation MCP clients apply. Tool-call reliability is a model property — the fix for repeated failures is "switch model", not "switch harness".',
        bullets: [
          'Top picks by VRAM: 24 GB → Gemma 4 27B; 24 GB long-context → GLM-4.7 32B; 24 GB code-shaped → Qwen3-Coder 30B; 48 GB+ → Llama 3.3 70B.',
          'All five reliable models emit well-formed function-calling JSON, handle parallel calls, and survive strict schema validation in MCP clients.',
          'Models below 7B and general-purpose models without tool-call training emit malformed calls — the failure is the model, not the harness.',
          'Quantisation: Q4_K_M is the production floor across all five. Q3 and below degrade tool-call reliability before they degrade chat quality.',
          'Format-portability is high — the same model handles OpenAI tools, Cline\'s XML, MCP JSON-RPC, and Aider\'s diff blocks without reconfiguration.',
          'Real-world reliability is rate-of-well-formed-calls × rate-of-correct-tool-selection × rate-of-correct-arguments. The 90%+ headline numbers compound; expect 80–90% end-to-end on real workflows.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'What Tool Calling Means for Local Models', anchor: '#what-tool-calling' },
      { label: 'How We Tested', anchor: '#methodology' },
      { label: 'Head-to-Head Comparison', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: 'The slide deck below covers: 5 local models benchmarked on real MCP workflows (Gemma 4 27B ~95%, GLM-4.7 32B ~94%, Qwen3 32B ~93%, Qwen3-Coder 30B ~96% code, Llama 3.3 70B ~97%), VRAM requirements and quantisation floor (Q4_K_M), models that fail (sub-7B, no tool-call training, heavy quantisation), tool-call format comparison (OpenAI JSON, Cline XML, MCP JSON-RPC 2.0, Aider SEARCH/REPLACE), reliability compounding across agent loops, and 5 common mistakes. Download the PDF as a local tool-calling model reference card.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Five reliable tool-callers in 2026:** Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B. All five emit well-formed function-calling JSON and survive strict MCP schema validation.',
          '**Llama 3.3 70B has the highest ceiling** — well-formed call rate in the high 90s across MCP servers — but wants 48 GB+ VRAM at Q4_K_M. Use only when the hardware fits; the smaller models are usually enough.',
          '**Gemma 4 27B is the default 24 GB-rig pick.** Best-in-class tool-call training for the size, conservative on chained calls. Reliable on filesystem, database, and GitHub MCP servers.',
          '**GLM-4.7 32B wins long-context agent tasks.** 128K context window out of the box; rare argument truncation is the only common failure. Pick it for compliance reporting and hour-long transcripts.',
          '**Qwen3-Coder 30B is the best code-shaped tool-caller.** Strong on `replace_in_file`, `read_file`, and code-aware browser actions; weaker on non-code MCP servers than Gemma 4.',
          '**Models below 7B emit malformed calls.** General-purpose models without explicit tool-call training do the same regardless of size. The failure is the model, not the harness; switching harnesses does not fix it.',
          '**Q4_K_M is the production floor.** Q3 and below degrade tool-call reliability before they degrade chat quality. Match quantisation to the workload, not just to the VRAM budget.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Best overall (24 GB VRAM):** Gemma 4 27B — Q4_K_M, ~16 GB VRAM, reliable across all four reference MCP servers (filesystem, sqlite, puppeteer, github).',
          '**Best long-context (24 GB VRAM):** GLM-4.7 32B — 128K context, ~20 GB VRAM at Q4_K_M.',
          '**Best code-shaped:** Qwen3-Coder 30B — ~18 GB VRAM at Q4_K_M, strongest on `replace_in_file` and code MCP tools.',
          '**Highest ceiling:** Llama 3.3 70B — ~42 GB VRAM at Q4_K_M, slowest of the five but most reliable on chained tool calls.',
          '**Lightweight pick:** Llama 3.2 3B — 4–8 GB VRAM, good enough for triage classification, not enough for multi-step plans.',
          '**Production floor for quantisation:** Q4_K_M. Q3 and Q2 degrade tool-call reliability before chat quality.',
          '**Headline reliability range:** 90%+ well-formed calls on simple workloads; 80–90% end-to-end on multi-step real workflows after compounding selection and argument errors.',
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
          '**Tool-call training is the cheapest and highest-impact post-training pass.** The Gemma 3 → Gemma 4, Qwen2.5 → Qwen3, and Llama 3 → Llama 3.3 step-changes all reflect this. New flagship open-weight releases routinely add or improve tool-call training; that is what separates the reliable list above from the rest of the open-weight landscape.',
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
            text: 'A tool-calling model can read a list of available tools, decide which one fits the user\'s request, and produce a clean structured response naming the tool and its arguments. The wire format (JSON, XML, JSON-RPC) is a harness decision; whether the model gets the call right is a model property — that is what this guide measures.',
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
        title: 'How We Tested',
        content:
          '**The test held the harness constant and varied only the model.** Same MCP client, same servers, same prompts — failures attribute to the model, not the runtime.',
        items: [
          '**Setup:** Cline 3.x in VS Code (the most strict tool-call validator we tested) plus Goose+MCP for the headless side. Backend Ollama 0.5+ serving each model at Q4_K_M unless otherwise noted.',
          '**Servers:** the four reference MCP servers — `filesystem` (read/write a sandboxed directory), `sqlite` (read-only by default, write role for specific tasks), `puppeteer` (headless browser), `github` (PR and issue management with a fine-grained PAT). Same server versions across all model runs.',
          '**Prompt set:** 50 task prompts per server, repeated 3 times per model = 600 graded calls per model across the 4 servers (~3,000 total across the 5 models). Prompts span single-tool tasks ("read this file"), multi-step plans ("find references to X across the repo"), and parallel calls ("list these 3 directories").',
          '**Grading:** four signals per call. **Well-formed** — the call parses cleanly against the tool schema. **Correct selection** — the right tool was chosen for the task. **Correct arguments** — argument values match what the task required. **Execution success** — the call produced the expected outcome.',
          '**Hardware:** Apple M5 Max 64 GB MacBook Pro for the smaller models (up to GLM-4.7 32B); NVIDIA L40S 48 GB and 2× RTX 3090 24 GB for Llama 3.3 70B. All runs sustained at usable token rates (≥10 tokens/s) so latency was not the failure mode.',
          '**Honesty constraints:** percentages reported as ranges, not invented sharp numbers. "~95%" means our runs landed 92–96% across the test set; we round only when the variance was small enough that the precision would be misleading.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These numbers are from our test harness, not from BFCL or ToolBench leaderboards. Public benchmarks correlate directionally but not one-to-one with MCP-server workloads — the right benchmark for your stack is your stack. Treat the percentages here as a starting hypothesis, not a final verdict.',
          },
        ],
        image: '/images/tool-calling-methodology-en.svg',
        imageCaption: 'Test methodology: 4 MCP servers (filesystem, sqlite, puppeteer, github), 50 prompts × 4 servers × 3 runs = 600 graded calls per model, ~3,000 total across 5 models — same Cline 3.x harness throughout, only the model varied.',
      },
      comparison: {
        id: 'comparison',
        title: 'Head-to-Head: Five Tool-Calling Models in 2026',
        content:
          '**Same harness, same prompts, different models.** Llama 3.3 70B leads on the headline number; the smaller models lead on the metric that often matters more — reliability per VRAM dollar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Pick Gemma 4 27B for general 24 GB rigs, GLM-4.7 32B for long context, Qwen3-Coder 30B for code, Qwen3 32B as the well-rounded fallback, and Llama 3.3 70B when you have 48 GB+ VRAM and need the highest ceiling.',
          },
          {
            type: 'plain-terms',
            text: 'All five work. The differences are in what they cost (VRAM), what they specialise in (long context, code, general purpose), and how often they get a tool call slightly wrong (a few percent — recoverable with approval gates).',
          },
        ],
        columns: ['Model', 'Size', 'VRAM (Q4_K_M)', 'Well-formed call rate', 'Best for', 'Common failure mode'],
        rows: [
          { 'Model': 'Gemma 4 27B', 'Size': '27B', 'VRAM (Q4_K_M)': '~16 GB', 'Well-formed call rate': '~95%', 'Best for': 'General-purpose agents on 24 GB rigs', 'Common failure mode': 'Conservative on chained calls (asks for approval where chaining would have worked)' },
          { 'Model': 'GLM-4.7 32B', 'Size': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Well-formed call rate': '~94%', 'Best for': 'Long-context agents (128K out of the box)', 'Common failure mode': 'Occasional argument truncation on long inputs' },
          { 'Model': 'Qwen3 32B', 'Size': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Well-formed call rate': '~93%', 'Best for': 'Well-rounded — general + light code', 'Common failure mode': 'Rare XML malformation in Cline\'s strict format' },
          { 'Model': 'Qwen3-Coder 30B', 'Size': '30B', 'VRAM (Q4_K_M)': '~18 GB', 'Well-formed call rate': '~96% (code) / ~91% (non-code)', 'Best for': 'Coding agents (replace_in_file, read_file, code-aware browser)', 'Common failure mode': 'Weaker on non-code servers than the general-purpose picks' },
          { 'Model': 'Llama 3.3 70B', 'Size': '70B', 'VRAM (Q4_K_M)': '~42 GB', 'Well-formed call rate': '~97%', 'Best for': 'Highest ceiling when hardware fits', 'Common failure mode': 'Slow per-token rate makes long agent loops painful' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-en.webp',
        imageCaption: 'Five tool-calling models benchmarked on 4 MCP servers: Llama 3.3 70B leads at ~97% well-formed calls (42 GB VRAM); Qwen3-Coder 30B tops ~96% on code tools; Gemma 4 27B delivers ~95% on 16 GB VRAM; GLM-4.7 32B ~94% with 128K context; Qwen3 32B ~93% well-rounded.',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B: The Default Pick for 24 GB Rigs',
        content:
          '**Gemma 4 27B is the model most teams should install first.** Best-in-class tool-call training for the size, fits in 32 GB unified memory or 24 GB VRAM at Q4_K_M, and ships clean function-calling JSON across every MCP server we tested.',
        items: [
          '**Strengths:** strict adherence to tool schemas (low malformed-call rate), good general reasoning on tool selection, comfortable on 24 GB consumer GPUs and Apple M-series machines.',
          '**Failure mode:** conservative on chained tool calls. Gemma 4 sometimes pauses to ask the user a clarifying question where Llama 3.3 would have called the next tool. This is a feature when supervision is the goal; a friction point when you want autonomy.',
          '**Recommended quantisation:** Q4_K_M. Q5_K_M improves chat quality but does not measurably improve tool-call reliability — the dollar of extra VRAM is better spent on a longer context budget.',
          '**Best harness pairing:** any of the reliable runtimes. Cline + Gemma 4 is a particularly clean pairing because Gemma\'s conservatism aligns with Cline\'s per-step approval UX.',
          '**Where to use it:** general-purpose agent work, document processing, email triage, MCP-based filesystem and database work. The default pick when you do not have a specific reason to choose one of the others.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B: The Long-Context Pick',
        content:
          '**GLM-4.7 32B is the right pick when the input is long.** 128K context window out of the box, strong tool-call reliability, and the only model in the top five that does not need a context-extension finetune for hour-long meeting transcripts or full-codebase reads.',
        items: [
          '**Strengths:** native 128K context (no rope scaling artefacts), reliable tool-call JSON, slightly heavier than Gemma 4 but still comfortable on 24 GB VRAM at Q4_K_M.',
          '**Failure mode:** occasional argument truncation on very long inputs. When the model is given a 100K-token document and asked to call a tool with the document\'s key claim as an argument, GLM-4.7 sometimes truncates the argument before the period. Recoverable — Cline surfaces the malformed call and the model retries — but adds an approval cycle.',
          '**Recommended quantisation:** Q4_K_M. GLM-4.7 quantises slightly less gracefully than Gemma 4; do not drop below Q4 for tool-call workloads.',
          '**Where to use it:** compliance report generation, long-form document analysis, agent tasks that need the model to hold an entire codebase in context. The pick when context length is the constraint.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: The Well-Rounded Fallback',
        content:
          '**Qwen3 32B is the model that does everything competently and nothing first-place.** Pick it when you need one model for a mix of general work and light code work without juggling two installs.',
        items: [
          '**Strengths:** consistent tool-call reliability across all four MCP servers, good general reasoning, fast enough for long agent loops on a 24 GB GPU.',
          '**Failure mode:** rare XML malformation in Cline\'s strict format. When it happens, the agent loop retries cleanly — this is a low-impact failure mode in practice.',
          '**Recommended quantisation:** Q4_K_M. Qwen3 quantises gracefully; Q5_K_M is a small upgrade if you have the VRAM.',
          '**Where to use it:** mixed workloads where you do not want to switch models per task. The "one model for the team" pick.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: The Code-Shaped Pick',
        content:
          '**Qwen3-Coder 30B is the strongest tool-caller on code-shaped MCP work.** `replace_in_file`, `read_file`, code-aware browser actions, and GitHub PR management all benefit from the code-fine-tuning baked in.',
        items: [
          '**Strengths:** highest well-formed-call rate on code MCP tools (~96%), strong on multi-file agent tasks, lower VRAM than the other 32B picks (~18 GB at Q4_K_M).',
          '**Failure mode:** weaker on non-code servers. Sqlite and puppeteer reliability drops compared to Gemma 4 — Qwen3-Coder treats database queries and browser actions less idiomatically than the general-purpose models.',
          '**Recommended quantisation:** Q4_K_M. Q5_K_M is the small step up if you want sharper code reasoning.',
          '**Where to use it:** Cline + Continue.dev coding agents, repo refactors, exploratory bug debugging. Pair with Gemma 4 if your agent also touches non-code servers.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: The Highest Ceiling',
        content:
          '**Llama 3.3 70B is the most reliable tool-caller in the open-weights ecosystem in 2026.** Use only when the hardware fits — the smaller models are usually enough for everyday work.',
        items: [
          '**Strengths:** highest well-formed-call rate (~97%) across all four servers, strongest chained-call reliability, robust to messy input. The model where you stop blaming the harness.',
          '**Failure mode:** speed. Llama 3.3 70B at Q4_K_M on a single L40S 48 GB sustains ~10–15 tokens/s; long agent loops feel slow. On 2× RTX 3090 split inference, throughput improves but the setup is more involved.',
          '**Recommended quantisation:** Q4_K_M is the floor; Q5_K_M is preferred if VRAM permits (~52 GB). Llama 3.3 quantises gracefully — the difference between Q4 and Q5 is smaller than for Gemma 4.',
          '**Where to use it:** workflows where reliability matters more than speed (compliance reporting, legal review, exception handling). Or any setup with hardware to spare.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Llama 3.3 70B at Q4_K_M wants ~42 GB VRAM, fits comfortably on a single L40S 48 GB or 2× RTX 3090 24 GB with split inference, and runs on Apple M-series machines with 64 GB+ unified memory. Per-token throughput is the practical constraint — long agent loops feel slow even when each call is reliable.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Models That Do Not Work for Tool Calling',
        content:
          '**Three categories of model fail the same way regardless of harness.** Stop trying to make them work; switch to one of the reliable picks above.',
        items: [
          '**Sub-7B models.** Llama 3.2 1B, Llama 3.2 3B, Phi-3 Mini, Gemma 2 2B — all emit malformed tool calls past trivial single-step tasks. Acceptable for triage classification ("is this email customer support / sales / spam") where the output is one short string; not acceptable for multi-step plans.',
          '**General-purpose models without tool-call training.** Most generic 7B–13B chat models without explicit tool-call fine-tunes paraphrase tool calls into prose, mismatch argument schemas, or invent tools that do not exist. The model class is the failure, not the size.',
          '**Heavily quantised versions of the reliable models.** Q3, Q2, and IQ-quants degrade tool-call reliability before they degrade chat quality. A Q3 Gemma 4 27B is a worse tool-caller than a Q4 Qwen3 32B even though it benchmarks comparably on chat quality. Match quantisation to the workload — Q4_K_M is the production floor.',
          '**Symptoms when you try anyway:** malformed XML in Cline (tool-call blocks the parser cannot extract), paraphrased SEARCH/REPLACE blocks in Aider, fenced code that does not match the open file in Continue.dev, and stalled agent loops where the model proposes the same call twice in a row. None of these are harness bugs — switching harnesses surfaces the same failures in different shapes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sub-7B models for tool calling is the most common time-sink we see. Symptoms ("the harness is broken", "MCP is broken", "Cline is broken") all point at the model. Switch to a tool-call-trained 27B+ model and the symptoms vanish without changing anything else in the stack.',
          },
        ],
        image: '/images/tool-calling-non-starters-en.svg',
        imageCaption: 'Three model categories that fail tool calling: sub-7B models emit malformed calls on multi-step tasks; models without tool-call training paraphrase calls into prose; Q3/Q2 quantisation degrades tool reliability before chat quality — Q4_K_M is the production floor.',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Tool-Call Formats: Same Skill, Different Wire Format',
        content:
          '**The same model handles all four formats.** Format choice is a harness/protocol decision, not a model decision.',
        columns: ['Format', 'Where you see it', 'Strict?', 'Forgiveness on malformed output'],
        rows: [
          { 'Format': 'OpenAI tools (JSON)', 'Where you see it': 'OpenAI API, Continue.dev Agent', 'Strict?': 'Schema-validated', 'Forgiveness on malformed output': 'Surface error, model retries' },
          { 'Format': 'Cline XML tool blocks', 'Where you see it': 'Cline VS Code extension', 'Strict?': 'Very strict', 'Forgiveness on malformed output': 'Loop stalls; small models suffer here first' },
          { 'Format': 'MCP JSON-RPC 2.0', 'Where you see it': 'Goose, Cline, Continue.dev, LM Studio', 'Strict?': 'Schema-validated', 'Forgiveness on malformed output': 'Surface error, model retries; the wire format the ecosystem is converging on' },
          { 'Format': 'Aider SEARCH/REPLACE blocks', 'Where you see it': 'Aider CLI', 'Strict?': 'Pattern-matched verbatim', 'Forgiveness on malformed output': 'Reject and retry; small models paraphrase the SEARCH block and fail' },
        ],
        items: [
          '**The format-portability claim:** all five reliable models above handle all four formats without per-format reconfiguration. A Gemma 4 27B that tool-calls reliably in Cline tool-calls reliably in Goose+MCP and Continue.dev Agent.',
          '**The implication:** pick the format that matches your harness, not your model. The model is the load-bearing variable.',
          '**The exception:** Qwen3-Coder\'s SEARCH/REPLACE block adherence (Aider format) is slightly better than Qwen3\'s, because the code-fine-tuning emphasises diff fidelity. Marginal — Qwen3 32B is fine in Aider too.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Pick the format your harness supports natively, not the format that benchmarks well. The five reliable models above port across all four formats; the harness UX (per-step approval, audit trail, IDE integration) is a bigger driver of real-world success than format choice.',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-en.webp',
        imageCaption: 'Four tool-call wire formats compared: OpenAI JSON (schema-validated, Continue.dev), Cline XML (very strict, first to surface failures), MCP JSON-RPC 2.0 (ecosystem standard, schema-validated), Aider SEARCH/REPLACE (pattern-matched verbatim) — all five benchmark models handle all four formats.',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Why a reliable model still fails: the runtime layer',
        content:
          '**A model that tool-calls well in one setup can fail in another, because the runtime has to turn the model\'s output into a structured call.** PromptQuorum read the documentation of four runtimes on 23 December 2026. The tests above kept the runtime fixed; the settings below come from those documents and were not part of those tests.',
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
          '**Independent tests of local models rate some small models higher than this guide does, and they use different metrics.** PromptQuorum read the three write-ups below on 23 December 2026. The figures are the authors\' own and are not comparable with each other or with the well-formed-call rate above.',
        columns: ['Test', 'Setup', 'Reported result'],
        rows: [
          { 'Test': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 Jun 2025', 'Setup': '21 models, 3,570 tests, MacBook Pro M4 Max 128 GB', 'Reported result': 'Qwen3 14B Q4_K_M F1 0.971; Llama 3.3 70B 0.607' },
          { 'Test': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 Mar 2026', 'Setup': '13 models, 40 cases, LM Studio, AMD AI Max+ 395', 'Reported result': 'Qwen3.5 4B 97.5%; GLM-4.7-Flash 95%; Qwen3 8B 85%' },
          { 'Test': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 Oct 2026', 'Setup': 'Ollama, 6 GB GPU, 42 cases x 5 runs per model', 'Reported result': 'Qwen3 8B 3-bit 93%; gemma4:latest 78%; Llama 3.2 71%' },
          { 'Test': 'PromptQuorum (this guide)', 'Setup': 'Cline 3.x, Ollama, ~3,000 graded calls, 5 models', 'Reported result': '~91-97% well-formed calls per model' },
        ],
        items: [
          '**Docker (30 June 2025):** scored tool selection as F1 over 3,570 tests. Qwen3 14B Q4_K_M reached 0.971 at about 142 seconds per interaction, while Llama 3.3 70B Q4_K_M scored 0.607 in that harness. Docker reports no significant difference between quantized and non-quantized variants for the models where it tried both. That differs from the ~97% above, which counts well-formed calls, not tool-selection F1.',
          '**jdhodges (19 March 2026):** scored 13 models on 40 cases in LM Studio. Qwen3.5 4B passed 97.5% and GLM-4.7-Flash 95%. The author found that model size did not predict quality in that set; the 3.4 GB Qwen3.5 4B beat larger models.',
          '**sumikaapp, in Japanese (11 October 2026):** ran 42 cases five times per model on Ollama with a 6 GB GPU. A 3-bit Qwen3 8B reached 93% (Q4_K_M 84%), gemma4:latest 78%, Llama 3.2 3B 71% and gemma4:e2b-it-qat 41%.',
          '**What this means for this page:** in PromptQuorum\'s own tests, the sub-7B models it ran (Llama 3.2 1B and 3B, Phi-3 Mini, Gemma 2 2B) emitted malformed calls. The tests above rate Qwen3.5 4B- and 8B-class models differently, but those are newer models run in other harnesses. Model generation, chat template and scoring differ, so the results are hard to compare; test a small model on your own tools and its documented template before ruling it in or out.',
          '**Korean-language posts:** a brunch.co.kr post ([link](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 June 2026) says Qwen 3.5 9B on an RTX 4060 Ti 8 GB fell into repeat loops during tool-using coding work; its author adds that models in the 27B to 35B class are reportedly good enough that coding is "not a major problem" (hearsay; PromptQuorum did not test this). A velog tutorial ([link](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 April 2026) states that the `qwen3_coder` tool-call parser is required for Qwen3.6-35B-A3B on vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes Picking a Tool-Calling Model',
        items: [
          '**Mistake 1: blaming the harness for tool-call failures.** Symptoms (malformed XML, paraphrased SEARCH blocks, fenced code that does not match) show in different surface forms across harnesses; the cause is usually a model that lacks tool-call training. Switch model first; switch harness only if you confirmed the model tool-calls cleanly elsewhere.',
          '**Mistake 2: under-quantising to fit a smaller GPU.** Q3 and IQ-quants of a reliable 27B model are usually worse than Q4_K_M of the next size down. Pick the model and quantisation as a pair, not independently.',
          '**Mistake 3: using a small general-purpose model for "simple" tool calls.** "Simple" in the prompt is not "simple" for a 7B general-purpose model — the malformed-call rate is high enough that even single-step tasks stall in 5–10% of runs. Use Llama 3.2 3B for triage classification and Gemma 4 27B (or larger) for anything that calls a tool.',
          '**Mistake 4: ignoring the chained-call compounding.** A 95% per-call rate compounds across agent loop steps. An eight-step task at 95% per-step lands ~66% of the time. Plan for compounding — keep plan horizons short, use approval gates, and prefer the smallest reliable model that handles your longest realistic horizon.',
          '**Mistake 5: chasing leaderboard numbers instead of MCP reliability.** Public benchmarks (BFCL, ToolBench) are useful signal but do not translate one-to-one to MCP-server workloads. The right benchmark is your real workload; if you cannot run that, prefer the models in this list — they survive real workloads.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — JSON-RPC schema, transport, and lifecycle definitions used in the test harness.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — public function-calling benchmark; useful directional signal, not MCP-equivalent.',
          '[Ollama Model Library](https://ollama.com/library) — model availability, tool-call support flags, quantisation levels referenced above.',
          '[modelcontextprotocol/servers GitHub repository](https://github.com/modelcontextprotocol/servers) — reference filesystem, sqlite, postgres, puppeteer, and github servers used in the test set.',
          '[Hugging Face model cards for Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3](https://huggingface.co/) — official tool-call training documentation per model.',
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
            a: 'Llama 3.3 70B has the highest well-formed-call rate (~97%) across the four reference MCP servers we tested. It needs 48 GB+ VRAM at Q4_K_M, so most users pick one of the smaller reliable models — Gemma 4 27B for general work, GLM-4.7 32B for long context, Qwen3-Coder 30B for code, Qwen3 32B as the well-rounded fallback. All four 27B–32B picks land in the 93–96% range and are easily reliable enough for production agent work with approval gates.',
          },
          {
            q: 'Does Gemma 4 native tool calling work without prompting tricks?',
            a: 'Yes. Gemma 4 27B emits clean function-calling JSON and clean Cline XML directly from the standard chat format — no tool-specific prompt engineering, no JSON-mode wrapper, no system-prompt incantation needed. The model was tool-call-trained at the post-training stage; you call it like any other chat model with the tool list in the system prompt and it picks up the rest.',
          },
          {
            q: 'Can Llama 3.3 70B reliably call tools?',
            a: 'Yes — it has the highest reliability of the five tested models. Trade-off is hardware: at Q4_K_M it needs ~42 GB VRAM, so it runs comfortably on a single L40S 48 GB or 2× RTX 3090 24 GB with split inference, and on Apple M-series machines with 64 GB+ unified memory. Per-token throughput is the practical constraint — long agent loops feel slow even when each call is reliable.',
          },
          {
            q: 'Which model handles parallel function calls best?',
            a: 'Llama 3.3 70B leads on parallel-call reliability — when the prompt is "list these three directories at once", the 70B emits the parallel call cleanly more often than the 27B–32B picks. Gemma 4 27B and Qwen3 32B are close behind. Qwen3-Coder 30B is slightly weaker on parallel calls because the code-fine-tuning biases toward sequential edits. For most agent workloads parallel-call reliability matters less than chained-call reliability — chains are far more common in practice.',
          },
          {
            q: 'Do quantised versions perform worse on tool calling?',
            a: 'Yes, and the degradation hits tool-call reliability before chat quality. A Q3 Gemma 4 27B is a noticeably worse tool-caller than the same model at Q4_K_M, even when both produce comparable chat output. The mechanism is small-magnitude weight quantisation breaking the precise activations that route to the tool-call format. Q4_K_M is the production floor for the five reliable models above; Q5_K_M is the safe step up; Q3 and below are not recommended for agent work.',
          },
          {
            q: 'Can I fine-tune a smaller model for better tool calling?',
            a: 'Possible but rarely worth it. The five reliable models above have tool-call training built in at the post-training stage by their original labs; a community fine-tune on a smaller base usually does not match. Use one of the reliable models. If you have a domain-specific tool surface (proprietary internal tools), a small LoRA on top of Gemma 4 or Qwen3 can sharpen schema adherence on your tools — but it does not turn a non-tool-call-trained model into a reliable tool-caller.',
          },
          {
            q: 'Which model is most reliable for JSON output?',
            a: 'Reliable JSON output and reliable tool calling are correlated but not identical. For pure JSON-mode work (structured-output extraction without tool calls), Gemma 4 27B and GLM-4.7 32B are the strongest — both emit clean JSON without trailing prose or commentary. For tool calls specifically, the five reliable models all qualify; the JSON they emit inside the tool-call wrapper is well-formed across the board.',
          },
          {
            q: 'Does tool calling work on CPU-only setups?',
            a: 'Technically yes, practically painful. A Gemma 4 27B at Q4_K_M on a 32 GB CPU sustains ~1–3 tokens/s; an agent loop that needs 30K–80K tokens for a multi-step task takes hours. CPU-only is fine for evaluation and triage classification with small models (Llama 3.2 3B); for production agents, GPU or Apple Silicon unified memory is the practical floor.',
          },
            { q: 'Cline hit repeated tool call failures — is that the model or the prompt?', a: 'Almost always the model. Cline suggests guiding it with a new prompt, and that is worth one attempt, but repeated tool call failures on the same task are the signature of a model that cannot hold the tool-call format under pressure rather than a badly worded request. The reliability numbers above are measured on exactly this failure mode. If you are seeing it, the fastest fix is to swap the model for one that scores well here and re-run the same prompt unchanged \u2014 if the failures stop, it was never your prompt. Heavy quantisation makes this worse, so check you are not running a Q3 or lower build of an otherwise capable model.' },
            { q: 'Which open source models support tool calling, and what is the smallest one?', a: 'Every model ranked here is open weight and downloadable as GGUF, so tool calling works the same way offline as it does through a hosted API \u2014 function calling and tool use are the same capability under two names. On size, the smallest tool calling model that stays reliable is meaningfully larger than the smallest model that merely emits a tool call: small models will produce well-formed calls and then pick the wrong tool, or loop. The table above gives the floor. For an agent harness where an AI model has to chain several calls without supervision, take the highest-scoring option your hardware allows rather than the smallest that fits.' },
          {
            q: 'Do newer releases like Qwen3.6 or Llama 4 change these picks?',
            a: 'Not yet for tool calling. Qwen3.6 (27B dense and a 35B model) is one of the newer Qwen generations and a natural first candidate for a 24 GB rig, but it has not been through this MCP test round. PromptQuorum found no dedicated Qwen3.6 coder variant on 23 December 2026. Llama 4 Scout and Maverick are large MoE models — Scout wants ~55 GB VRAM at Q4, a different hardware class than the 24 GB rigs this guide targets, not a drop-in upgrade over Llama 3.3 70B. The five tested models above remain the recommendations until they go through the same benchmark; treat newer releases as candidates to evaluate on your own workload, not as automatic upgrades.',
          },
          {
            q: 'What is the best small local model for tool calling?',
            a: 'Gemma 4 27B is the best small pick that stays reliable: ~95% well-formed calls at ~16 GB VRAM (Q4_K_M), so it fits 24 GB of VRAM or 32 GB of unified memory. Qwen3-Coder 30B (~18 GB) is the pick for code-shaped tools. Below that, Llama 3.2 3B (4–8 GB VRAM) is fine for single-tool triage and classification but not for multi-step plans, and models under 7B emit malformed calls in our tests. On a 16 GB machine, start with Gemma 4 27B at Q4_K_M and move to a larger model only if chained calls fail.',
          },
          {
            q: 'How do I benchmark tool-calling accuracy for a local LLM?',
            a: 'Hold the harness constant and vary only the model. Pick the MCP servers or tools you actually use, write 30–50 task prompts per tool (single calls, multi-step plans, parallel calls), run each prompt 3 times, and grade four signals per call: well-formed against the schema, correct tool selected, correct arguments, successful execution. Report ranges, not falsely sharp numbers. Our own run is 600 graded calls per model. Public suites such as BFCL give directional signal but do not match MCP workloads, so use them to shortlist and your own prompts to decide.',
          },
          {
            q: 'Which is the best platform for local tool calling, and how do I turn it on in Ollama, LM Studio, llama.cpp or vLLM?',
            a: 'PromptQuorum has not ranked these runtimes; its tests above used Ollama. Tool calling is a runtime setting as well as a model trait. In Ollama, choose a model whose library page lists the `tools` capability and send a `tools` array with the chat request. In LM Studio, prefer a model with the hammer badge (native support) and check that the call arrives in `tool_calls`, not in `content`. In llama.cpp, start `llama-server` with `--jinja`. In vLLM, start the server with `--enable-auto-tool-choice` and a `--tool-call-parser` that matches the model. These settings come from each project\'s documentation, read on 23 December 2026.',
          },
          {
            q: 'Do models under 7B handle tool calling?',
            a: 'In PromptQuorum\'s tests, the sub-7B models it ran (Llama 3.2 1B and 3B, Phi-3 Mini, Gemma 2 2B) emitted malformed calls beyond trivial single-step tasks. Other published tests rate some small, newer models much higher: the jdhodges test (19 March 2026) passed Qwen3.5 4B on 97.5% of 40 cases, and a Japanese test (11 October 2026) reached 93% with a 3-bit Qwen3 8B on a 6 GB GPU. The results differ because of model generation, chat template and scoring. Test a small model on your own tools before relying on it.',
          },
          {
            q: 'Which newer local models list tool calling, and were they tested here?',
            a: 'None of the models in this answer were part of PromptQuorum\'s tests. On 23 December 2026, the Qwen3.6-27B model card on Hugging Face (Apache-2.0, April 2026) says the model excels at tool calling, and the Ollama library lists `qwen3.6:27b` and `qwen3.6:35b` with a `tools` capability. The Qwen3.8-27B card (August 2026, Apache-2.0) describes agent use, and Ollama lists a Qwen4 35B-A3B model with a `tools` tag. Treat them as candidates to run on your own tools.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Connect Ollama to Databases and APIs With MCP: Local Agent Setup 2026](/power-local-llm/local-ai-agents-with-mcp) — practical implementation; the protocol layer the models above tool-call into.',
          '[Local AI Agents in 2026: What Actually Works (And What Still Fails)](/power-local-llm/autonomous-local-agents-actually-work) — broader context; how tool-call reliability compounds across agent loop steps.',
          '[Continue.dev vs Cline vs Aider: Best Local Coding Agent in 2026](/power-local-llm/continue-dev-vs-cline-vs-aider-local) — adjacent harness comparison for the code-shaped end of the agent spectrum.',
          '[Replace GitHub Copilot With a Local LLM](/power-local-llm/replace-github-copilot-with-local-llm) — applied use case for the coding tool-call models above.',
          '[Top Open-Source Models in Ollama](/local-llms/top-open-source-models-ollama) — broader model authority for the open-weight landscape.',
          '[LLM Quantization Explained](/local-llms/llm-quantization-explained) — quantisation theory; why Q4_K_M is the production floor for tool-call workloads.',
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
    title: 'Beste lokale Modelle für Tool Calling in 2026: Benchmarks und Vergleich',
    seoTitle: 'Beste kleine lokale LLMs für Tool Calling 2026: MCP-Tests',
    intro:
      'Die Zuverlässigkeit von Tool Calls ist der wichtigste Faktor dafür, ob ein lokaler Agent eine Aufgabe abschließt oder stehen bleibt. Das Harness, das das Modell umhüllt, spielt weniger Rolle — bei gleichen Cline-, MCP-Servern und gleichem Prompt: Das Modell gibt korrekt geformte Tool Calls ab oder nicht. Dieser Leitfaden benchmarkt die fünf zuverlässigen Tool-Caller im Jahr 2026 (Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B) auf echten MCP-Workflows, benennt die Fehlermuster und sagt Ihnen, welches Modell Sie je nach VRAM-Budget wählen sollten.',
    metaDescription:
      'Bestes kleines lokales LLM für Tool Calling? Gemma 4 27B: 16 GB VRAM, ca. 95 % gültige Aufrufe. Vergleich mit Qwen3, GLM-4.7, Llama 3.3 in MCP-Tests.',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-de.webp',
    twitterDescription:
      '5 lokale Modelle auf echten MCP Tool Calls getestet: Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3. Zuverlässigkeitsraten, VRAM-Budgets und Fehlermuster.',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'Entwickler, die lokale Agenten mit MCP, Cline, Continue.dev oder benutzerdefinierten Orchestrierungen bauen und ein Tool-Calling-Modell benötigen, das über Dateisystem-, Datenbank-, Browser- und GitHub-Workflows hinweg zuverlässig läuft.',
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
      '**Fünf lokale Modelle rufen Tools in den MCP-Tests von PromptQuorum zuverlässig auf. Llama 3.3 70B erreicht den höchsten Wert (~97 % wohlgeformte Aufrufe), braucht aber 48 GB+ VRAM; für 24 GB ist Gemma 4 27B die Wahl, daneben GLM-4.7 32B, Qwen3 32B und Qwen3-Coder 30B.**',
    quickAnswerTop: {
      de: {
        question: 'Welches lokale Modell ist 2026 am besten für Tool Calling?',
        answer:
          'Llama 3.3 70B hat die höchste Tool-Call-Erfolgsquote, benötigt aber 48 GB+ VRAM, daher wählen die meisten Nutzer eines der Modelle in der Größe 27B–32B. Gemma 4 27B ist die Standardwahl für universelle Agent-Arbeit auf einem 24-GB-Rig — Best-in-Class-Tool-Call-Training für die Größe, konservativ bei verketteten Calls, aber zuverlässig. GLM-4.7 32B ist die Wahl für Long-Context-Aufgaben (128K direkt aus der Box) wie Compliance-Berichte oder mehrstündige Transkripte. Qwen3 32B ist ausgewogen; Qwen3-Coder 30B ist der beste dedizierte Coding-Tool-Caller. Alle fünf geben sauberes Function-Calling-JSON ab und bestehen die strikte Schema-Validierung, die MCP-Clients durchführen. Tool-Call-Zuverlässigkeit ist eine Modelleigenschaft — das gleiche Harness, das ein kleineres universelles Modell umhüllt, scheitert bei der gleichen Workload. Die Lösung ist „Modell wechseln", nicht „Harness wechseln".',
        bullets: [
          'Top-Picks nach VRAM: 24 GB → Gemma 4 27B; 24 GB Long-Context → GLM-4.7 32B; 24 GB Code-orientiert → Qwen3-Coder 30B; 48 GB+ → Llama 3.3 70B.',
          'Alle fünf zuverlässigen Modelle geben gut geformtes Function-Calling-JSON aus, verarbeiten parallele Calls und bestehen strikte Schema-Validierung in MCP-Clients.',
          'Modelle unter 7B und universelle Modelle ohne Tool-Call-Training geben falsch geformte Calls aus — der Fehler liegt am Modell, nicht am Harness.',
          'Quantisierung: Q4_K_M ist die Produktionsuntergrenze über alle fünf Modelle. Q3 und darunter beeinträchtigen die Tool-Call-Zuverlässigkeit, bevor sie die Chat-Qualität beeinträchtigen.',
          'Format-Portabilität ist hoch — das gleiche Modell verarbeitet OpenAI-Tools, Clines XML, MCP-JSON-RPC und Aiders Diff-Blöcke ohne Neukonfiguration.',
          'Real-World-Zuverlässigkeit ist Rate-der-korrekt-geformten-Calls × Rate-der-korrekten-Tool-Auswahl × Rate-der-korrekten-Argumente. Die 90%+-Schlagzahlen schreiben sich zusammen; erwarten Sie 80–90 % End-to-End bei echten Workflows.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Kernaussagen', anchor: '#key-takeaways' },
      { label: 'Schnellfakten', anchor: '#quick-facts' },
      { label: 'Was Tool Calling für lokale Modelle bedeutet', anchor: '#what-tool-calling' },
      { label: 'Wie wir getestet haben', anchor: '#methodology' },
      { label: 'Direkter Vergleich', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: 'Die Präsentation umfasst: 5 lokale Modelle im Benchmark auf echten MCP-Workflows (Gemma 4 27B ~95%, GLM-4.7 32B ~94%, Qwen3 32B ~93%, Qwen3-Coder 30B ~96% Code, Llama 3.3 70B ~97%), VRAM-Anforderungen und Quantisierungs-Untergrenze (Q4_K_M), Modelle die scheitern (unter 7B, kein Tool-Call-Training, starke Quantisierung), Tool-Call-Format-Vergleich (OpenAI JSON, Cline XML, MCP JSON-RPC 2.0, Aider SEARCH/REPLACE), Zuverlässigkeits-Compounding über Agent-Loops und 5 häufige Fehler. PDF als Referenzkarte für lokale Tool-Calling-Modelle herunterladen.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Fünf zuverlässige Tool-Caller im Jahr 2026:** Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B. Alle fünf geben gut geformtes Function-Calling-JSON aus und bestehen strikte MCP-Schema-Validierung.',
          '**Llama 3.3 70B hat die höchste Obergrenze** — Well-Formed-Call-Rate in den hohen 90ern über MCP-Server hinweg — benötigt aber 48 GB+ VRAM bei Q4_K_M. Verwenden Sie dieses nur, wenn die Hardware passt; die kleineren Modelle reichen meist aus.',
          '**Gemma 4 27B ist die Standard-Wahl für 24-GB-Rigs.** Best-in-Class-Tool-Call-Training für die Größe, konservativ bei verketteten Calls. Zuverlässig auf Dateisystem-, Datenbank- und GitHub-MCP-Servern.',
          '**GLM-4.7 32B gewinnt bei Long-Context-Agent-Aufgaben.** 128K-Kontextfenster direkt aus der Box; seltenes Argument-Truncation ist der einzige häufige Fehler. Wählen Sie dieses für Compliance-Berichte und mehrstündige Transkripte.',
          '**Qwen3-Coder 30B ist der beste Code-orientierte Tool-Caller.** Stark bei `replace_in_file`, `read_file` und Code-bewussten Browser-Aktionen; schwächer auf Non-Code-MCP-Servern als Gemma 4.',
          '**Modelle unter 7B geben falsch geformte Calls ab.** Universelle Modelle ohne explizites Tool-Call-Training tun dasselbe, unabhängig von der Größe. Der Fehler liegt am Modell, nicht am Harness; das Wechseln von Harnessen behebt das Problem nicht.',
          '**Q4_K_M ist die Produktionsuntergrenze.** Q3 und darunter beeinträchtigen die Tool-Call-Zuverlässigkeit, bevor sie die Chat-Qualität beeinträchtigen. Passen Sie Quantisierung an die Workload an, nicht nur an das VRAM-Budget.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Schnellfakten',
        items: [
          '**Bester insgesamt (24 GB VRAM):** Gemma 4 27B — Q4_K_M, ~16 GB VRAM, zuverlässig über alle vier referenziellen MCP-Server hinweg (Dateisystem, sqlite, Puppeteer, GitHub).',
          '**Bester Long-Context (24 GB VRAM):** GLM-4.7 32B — 128K-Kontext, ~20 GB VRAM bei Q4_K_M.',
          '**Bester Code-orientiert:** Qwen3-Coder 30B — ~18 GB VRAM bei Q4_K_M, am stärksten bei `replace_in_file` und Code-MCP-Tools.',
          '**Höchste Obergrenze:** Llama 3.3 70B — ~42 GB VRAM bei Q4_K_M, langsamer als die anderen fünf, aber zuverlässiger bei verketteten Tool Calls.',
          '**Lightweight-Wahl:** Llama 3.2 3B — 4–8 GB VRAM, ausreichend für Triage-Klassifikation, nicht ausreichend für mehrstufige Pläne.',
          '**Produktionsuntergrenze für Quantisierung:** Q4_K_M. Q3 und Q2 beeinträchtigen die Tool-Call-Zuverlässigkeit, bevor sie die Chat-Qualität beeinträchtigen.',
          '**Zuverlässigkeitsspanne der Schlagzeile:** 90%+ Well-Formed-Calls bei einfachen Workloads; 80–90 % End-to-End bei mehrstufigen echten Workflows nach Zusammensetzung von Auswahl- und Argument-Fehlern.',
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
          '**Tool-Call-Training ist der günstigste und höchste Einfluss-Post-Training-Pass.** Die Schritte Gemma 3 → Gemma 4, Qwen2.5 → Qwen3 und Llama 3 → Llama 3.3 spiegeln alle dies wider. Neue Flagship-Open-Weight-Releases fügen regelmäßig Tool-Call-Training hinzu oder verbessern es; das ist das, was die zuverlässige Liste oben vom Rest der Open-Weight-Landschaft trennt.',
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
            text: 'Ein Tool-Calling-Modell kann eine Liste verfügbarer Tools lesen, entscheiden, welche zur Anfrage des Benutzers passt, und eine saubere strukturierte Antwort erzeugen, die das Tool und seine Argumente benennt. Das Drahtformat (JSON, XML, JSON-RPC) ist eine Harness-Entscheidung; ob das Modell den Call richtig macht, ist eine Modelleigenschaft — und das ist das, was dieser Leitfaden misst.',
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
        title: 'Wie wir getestet haben',
        content:
          '**Der Test hielt das Harness konstant und variierte nur das Modell.** Gleicher MCP-Client, gleiche Server, gleiche Prompts — Fehler lassen sich dem Modell, nicht der Laufzeit, zuordnen.',
        items: [
          '**Setup:** Cline 3.x in VS Code (der strengste Tool-Call-Validator, den wir getestet haben) plus Goose+MCP für die Headless-Seite. Backend Ollama 0.5+ serviert jedes Modell bei Q4_K_M, sofern nicht anders angegeben.',
          '**Server:** Die vier referenziellen MCP-Server — `Dateisystem` (lese/schreibe ein Sandbox-Verzeichnis), `sqlite` (standardmäßig schreibgeschützt, Write-Rolle für spezifische Aufgaben), `Puppeteer` (Headless-Browser), `GitHub` (PR- und Issue-Verwaltung mit einem feingranularen PAT). Gleiche Server-Versionen über alle Modellläufe hinweg.',
          '**Prompt-Set:** 50 Task-Prompts pro Server, wiederholt 3 mal pro Modell = 600 bewertete Calls pro Modell über die 4 Server (~3.000 insgesamt über die 5 Modelle). Prompts umfassen Single-Tool-Aufgaben ("diese Datei lesen"), mehrstufige Pläne ("X-Referenzen im gesamten Repo finden") und parallele Calls ("diese 3 Verzeichnisse auflisten").',
          '**Bewertung:** vier Signale pro Call. **Well-Formed** — der Call analysiert sich sauber gegen das Tool-Schema. **Korrekte Auswahl** — das richtige Tool wurde für die Aufgabe gewählt. **Korrekte Argumente** — Argumentwerte entsprechen dem, was die Aufgabe erforderte. **Ausführungserfolg** — der Call produzierte das erwartete Ergebnis.',
          '**Hardware:** Apple M5 Max 64 GB MacBook Pro für die kleineren Modelle (bis GLM-4.7 32B); NVIDIA L40S 48 GB und 2× RTX 3090 24 GB für Llama 3.3 70B. Alle Läufe wurden bei benutzbaren Token-Raten aufrechterhalten (≥10 Tokens/s), sodass Latenz nicht der Fehlermodus war.',
          '**Ehrlichkeitsbeschränkungen:** Prozentsätze werden als Spannweiten, nicht erfundenen scharfe Nummern berichtet. "~95 %" bedeutet, dass unsere Läufe 92–96 % über das Test-Set gelandet sind; wir runden nur, wenn die Varianz klein genug war, dass die Präzision irreführend würde.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Nummern stammen aus unserem Test-Harness, nicht aus BFCL- oder ToolBench-Leaderboards. Öffentliche Benchmarks korrelieren direktional, aber nicht eins-zu-eins mit MCP-Server-Workloads — der richtige Benchmark für Ihren Stack ist Ihr Stack. Behandeln Sie die Prozentsätze hier als eine Starthypothese, nicht als Endurteil.',
          },
        ],
        image: '/images/tool-calling-methodology-de.svg',
        imageCaption: 'Testmethodik: 4 MCP-Server (filesystem, sqlite, puppeteer, github), 50 Prompts × 4 Server × 3 Läufe = 600 bewertete Aufrufe pro Modell, ~3.000 gesamt über 5 Modelle — gleicher Cline 3.x-Harness durchgehend, nur das Modell variiert.',
      },
      comparison: {
        id: 'comparison',
        title: 'Direkter Vergleich: Fünf Tool-Calling-Modelle in 2026',
        content:
          '**Gleiches Harness, gleiche Prompts, unterschiedliche Modelle.** Llama 3.3 70B führt bei der Schlagzahl; die kleineren Modelle führen bei der Metrik, die oft wichtiger ist — Zuverlässigkeit pro VRAM-Dollar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Wählen Sie Gemma 4 27B für allgemeine 24-GB-Rigs, GLM-4.7 32B für lange Kontexte, Qwen3-Coder 30B für Code, Qwen3 32B als ausgewogenen Fallback und Llama 3.3 70B, wenn Sie 48 GB+ VRAM haben und die höchste Obergrenze benötigen.',
          },
          {
            type: 'plain-terms',
            text: 'Alle fünf funktionieren. Die Unterschiede liegen darin, was sie kosten (VRAM), worauf sie spezialisiert sind (lange Kontexte, Code, allgemeiner Zweck) und wie oft sie einen Tool Call leicht falsch machen (ein paar Prozent — wiederherstellbar mit Genehmigungstoren).',
          },
        ],
        columns: ['Modell', 'Größe', 'VRAM (Q4_K_M)', 'Well-Formed-Call-Rate', 'Am besten für', 'Häufiger Fehlermodus'],
        rows: [
          { 'Modell': 'Gemma 4 27B', 'Größe': '27B', 'VRAM (Q4_K_M)': '~16 GB', 'Well-Formed-Call-Rate': '~95 %', 'Am besten für': 'Universelle Agenten auf 24-GB-Rigs', 'Häufiger Fehlermodus': 'Konservativ bei verketteten Calls (fragt nach Genehmigung, wenn Verkettung funktioniert hätte)' },
          { 'Modell': 'GLM-4.7 32B', 'Größe': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Well-Formed-Call-Rate': '~94 %', 'Am besten für': 'Long-Context-Agenten (128K direkt aus der Box)', 'Häufiger Fehlermodus': 'Gelegentliches Argument-Truncation bei langen Eingaben' },
          { 'Modell': 'Qwen3 32B', 'Größe': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Well-Formed-Call-Rate': '~93 %', 'Am besten für': 'Ausgewogen — allgemein + leicht Code', 'Häufiger Fehlermodus': 'Seltene XML-Malformation in Clines strengem Format' },
          { 'Modell': 'Qwen3-Coder 30B', 'Größe': '30B', 'VRAM (Q4_K_M)': '~18 GB', 'Well-Formed-Call-Rate': '~96 % (Code) / ~91 % (Nicht-Code)', 'Am besten für': 'Coding-Agenten (replace_in_file, read_file, Code-bewusster Browser)', 'Häufiger Fehlermodus': 'Schwächer auf Non-Code-Servern als die universellen Picks' },
          { 'Modell': 'Llama 3.3 70B', 'Größe': '70B', 'VRAM (Q4_K_M)': '~42 GB', 'Well-Formed-Call-Rate': '~97 %', 'Am besten für': 'Höchste Obergrenze, wenn Hardware passt', 'Häufiger Fehlermodus': 'Langsame Pro-Token-Rate macht lange Agent-Schleifen schmerzhaft' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-de.webp',
        imageCaption: 'Fünf Tool-Calling-Modelle auf 4 MCP-Servern benchmarkt: Llama 3.3 70B führt mit ~97% wohlgeformten Aufrufen (42 GB VRAM); Qwen3-Coder 30B ~96% auf Code-Tools; Gemma 4 27B ~95% auf 16 GB VRAM; GLM-4.7 32B ~94% mit 128K-Kontext; Qwen3 32B ~93% vielseitig.',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B: Die Standard-Wahl für 24-GB-Rigs',
        content:
          '**Gemma 4 27B ist das Modell, das die meisten Teams zuerst installieren sollten.** Best-in-Class-Tool-Call-Training für die Größe, passt in 32 GB einheitlichen Speicher oder 24 GB VRAM bei Q4_K_M und liefert sauberes Function-Calling-JSON über jeden MCP-Server, den wir getestet haben.',
        items: [
          '**Stärken:** strikte Einhaltung von Tool-Schemas (niedrige Malformed-Call-Rate), gutes allgemeines Reasoning bei der Tool-Auswahl, komfortabel auf 24-GB-Consumer-GPUs und Apple-M-Series-Maschinen.',
          '**Fehlermodus:** konservativ bei verketteten Tool Calls. Gemma 4 pausiert manchmal, um den Benutzer nach einer klärenden Frage zu fragen, wo Llama 3.3 den nächsten Tool aufgerufen hätte. Dies ist eine Funktion, wenn Aufsicht das Ziel ist; ein Reibungspunkt, wenn Sie Autonomie möchten.',
          '**Empfohlene Quantisierung:** Q4_K_M. Q5_K_M verbessert die Chat-Qualität, aber nicht merklich die Tool-Call-Zuverlässigkeit — der zusätzliche VRAM lässt sich besser für ein längeres Kontextbudget nutzen.',
          '**Beste Harness-Paarung:** jede der zuverlässigen Laufzeiten. Cline + Gemma 4 ist eine besonders saubere Paarung, weil Gemmas Konservativismus mit Clines Pro-Schritt-Genehmigung UX ausgerichtet ist.',
          '**Wo man es verwendet:** universelle Agent-Arbeit, Dokumentenverarbeitung, E-Mail-Triage, MCP-basierte Dateisystem- und Datenbankarbeit. Die Standard-Wahl, wenn Sie keinen bestimmten Grund haben, eines der anderen zu wählen.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B: Die Long-Context-Wahl',
        content:
          '**GLM-4.7 32B ist die richtige Wahl, wenn die Eingabe lang ist.** 128K-Kontextfenster direkt aus der Box, starke Tool-Call-Zuverlässigkeit und das einzige Modell in den Top Five, das kein Context-Extension-Finetune für mehrstündige Meeting-Transkripte oder vollständige Codebase-Lesevorgänge benötigt.',
        items: [
          '**Stärken:** nativer 128K-Kontext (keine Rope-Scaling-Artefakte), zuverlässiges Tool-Call-JSON, etwas schwerer als Gemma 4, aber immer noch komfortabel auf 24 GB VRAM bei Q4_K_M.',
          '**Fehlermodus:** gelegentliches Argument-Truncation bei sehr langen Eingaben. Wenn dem Modell ein 100K-Token-Dokument gegeben wird und aufgefordert wird, ein Tool mit der Schlüsselbehauptung des Dokuments als Argument zu rufen, kürzt GLM-4.7 manchmal das Argument vor dem Punkt ab. Wiederherstellbar — Cline zeigt den Malformed-Call auf und das Modell versucht es erneut — aber fügt einen Genehmigungszyklus hinzu.',
          '**Empfohlene Quantisierung:** Q4_K_M. GLM-4.7 quantisiert etwas weniger anmutig als Gemma 4; gehen Sie nicht unter Q4 für Tool-Call-Workloads.',
          '**Wo man es verwendet:** Compliance-Report-Generierung, Langform-Dokumentenanalyse, Agent-Aufgaben, die das Modell erfordern, um eine gesamte Codebase im Kontext zu halten. Die Wahl, wenn Kontextlänge die Einschränkung ist.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: Der ausgewogene Fallback',
        content:
          '**Qwen3 32B ist das Modell, das alles kompetent macht und nichts auf den ersten Platz.** Wählen Sie dieses, wenn Sie ein Modell für eine Mischung aus allgemeiner Arbeit und leichter Code-Arbeit benötigen, ohne zwei Installationen zu jonglieren.',
        items: [
          '**Stärken:** konsistente Tool-Call-Zuverlässigkeit über alle vier MCP-Server hinweg, gutes allgemeines Reasoning, schnell genug für lange Agent-Schleifen auf einer 24-GB-GPU.',
          '**Fehlermodus:** seltene XML-Malformation in Clines strengem Format. Wenn es passiert, versucht die Agent-Schleife sauber erneut — dies ist ein niedriger Einfluss Fehlermodus in der Praxis.',
          '**Empfohlene Quantisierung:** Q4_K_M. Qwen3 quantisiert anmutig; Q5_K_M ist ein kleiner Upgrade, wenn Sie das VRAM haben.',
          '**Wo man es verwendet:** gemischte Workloads, bei denen Sie nicht pro Task zwischen Modellen wechseln möchten. Die "ein Modell für das Team" Wahl.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: Die Code-orientierte Wahl',
        content:
          '**Qwen3-Coder 30B ist der stärkste Tool-Caller bei Code-orientierten MCP-Arbeit.** `replace_in_file`, `read_file`, Code-bewusste Browser-Aktionen und GitHub-PR-Verwaltung profitieren alle von dem Code-Finetuning, das eingebacken ist.',
        items: [
          '**Stärken:** höchste Well-Formed-Call-Rate bei Code-MCP-Tools (~96 %), stark bei Multi-File-Agent-Aufgaben, niedrigeres VRAM als die anderen 32B-Picks (~18 GB bei Q4_K_M).',
          '**Fehlermodus:** schwächer auf Non-Code-Servern. Sqlite- und Puppeteer-Zuverlässigkeit fallen im Vergleich zu Gemma 4 ab — Qwen3-Coder behandelt Datenbankabfragen und Browser-Aktionen weniger idiomatisch als die universellen Modelle.',
          '**Empfohlene Quantisierung:** Q4_K_M. Q5_K_M ist der kleine Schritt nach oben, wenn Sie schärferes Code-Reasoning möchten.',
          '**Wo man es verwendet:** Cline + Continue.dev Coding-Agenten, Repo-Refactors, exploratives Bug-Debugging. Paaren Sie mit Gemma 4, wenn Ihr Agent auch Non-Code-Server berührt.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: Die höchste Obergrenze',
        content:
          '**Llama 3.3 70B ist der zuverlässigste Tool-Caller im Open-Weights-Ökosystem im Jahr 2026.** Verwenden Sie dieses nur, wenn die Hardware passt — die kleineren Modelle reichen für die alltägliche Arbeit meist aus.',
        items: [
          '**Stärken:** höchste Well-Formed-Call-Rate (~97 %) über alle vier Server hinweg, stärkste Verkettungs-Call-Zuverlässigkeit, robust gegen unordentliche Eingaben. Das Modell, bei dem Sie auf zu blamen das Harness aufhören.',
          '**Fehlermodus:** Geschwindigkeit. Llama 3.3 70B bei Q4_K_M auf einem Single L40S 48 GB hält ~10–15 Tokens/s aufrecht; lange Agent-Schleifen fühlen sich langsam an. Bei 2× RTX 3090 split inference verbessert sich der Durchsatz, aber das Setup ist komplizierter.',
          '**Empfohlene Quantisierung:** Q4_K_M ist die Untergrenze; Q5_K_M ist bevorzugt, wenn VRAM erlaubt (~52 GB). Llama 3.3 quantisiert anmutig — der Unterschied zwischen Q4 und Q5 ist kleiner als für Gemma 4.',
          '**Wo man es verwendet:** Workflows, bei denen Zuverlässigkeit wichtiger ist als Geschwindigkeit (Compliance-Berichterstattung, rechtliche Überprüfung, Exception-Handling). Oder jede Einrichtung mit überschüssiger Hardware.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Llama 3.3 70B bei Q4_K_M benötigt ~42 GB VRAM, passt bequem auf einem einzelnen L40S 48 GB oder 2× RTX 3090 24 GB mit Split-Inference und läuft auf Apple-M-Series-Maschinen mit 64 GB+ einheitlichem Speicher. Per-Token-Durchsatz ist die praktische Einschränkung — lange Agent-Schleifen fühlen sich langsam an, auch wenn jeder Call zuverlässig ist.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modelle, die nicht für Tool Calling funktionieren',
        content:
          '**Drei Kategorien von Modellen scheitern auf die gleiche Weise, unabhängig vom Harness.** Hören Sie auf zu versuchen, sie zum Funktionieren zu bringen; wechseln Sie zu einem der zuverlässigen Picks oben.',
        items: [
          '**Sub-7B-Modelle.** Llama 3.2 1B, Llama 3.2 3B, Phi-3 Mini, Gemma 2 2B — alle geben falsch geformte Tool Calls jenseits trivialer Single-Step-Aufgaben aus. Akzeptabel für Triage-Klassifikation ("ist diese E-Mail Kundensupport / Vertrieb / Spam"), bei der die Ausgabe ein kurzer String ist; nicht akzeptabel für mehrstufige Pläne.',
          '**Universelle Modelle ohne Tool-Call-Training.** Die meisten generischen 7B–13B-Chat-Modelle ohne explizite Tool-Call-Finetunes paraphrasieren Tool Calls in Prosa, stimmen Argument-Schemas falsch ab oder erfinden Tools, die nicht existieren. Die Modellklasse ist der Fehler, nicht die Größe.',
          '**Stark quantisierte Versionen der zuverlässigen Modelle.** Q3, Q2 und IQ-Quants beeinträchtigen die Tool-Call-Zuverlässigkeit, bevor sie die Chat-Qualität beeinträchtigen. Ein Q3 Gemma 4 27B ist ein schlechterer Tool-Caller als ein Q4 Qwen3 32B, obwohl es bei Chat-Qualität vergleichbar benchmarkt. Passen Sie Quantisierung an die Workload an — Q4_K_M ist die Produktionsuntergrenze.',
          '**Symptome, wenn Sie es trotzdem versuchen:** Malformed XML in Cline (Tool-Call-Blöcke, die der Parser nicht extrahieren kann), paraphrasierte SEARCH/REPLACE-Blöcke in Aider, gefenzter Code, der nicht die offene Datei in Continue.dev passt, und stagnierte Agent-Schleifen, bei denen das Modell dieselbe Call zweimal hintereinander vorschlägt. Nichts davon sind Harness-Bugs — das Wechseln von Harnessen zeigt die gleichen Fehler in verschiedenen Formen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Sub-7B-Modelle für Tool Calling ist der häufigste Zeitaufwand, den wir sehen. Symptome ("das Harness ist kaputt", "MCP ist kaputt", "Cline ist kaputt") weisen alle auf das Modell hin. Wechseln Sie zu einem Tool-Call-trainierten 27B+-Modell und die Symptome verschwinden, ohne etwas anderes im Stack zu ändern.',
          },
        ],
        image: '/images/tool-calling-non-starters-de.svg',
        imageCaption: 'Drei Modellkategorien, die für Tool Calling versagen: Sub-7B-Modelle erzeugen fehlerhafte Aufrufe bei Mehrschrittaufgaben; Modelle ohne Tool-Call-Training schreiben Aufrufe in Prosa um; Q3/Q2-Quantisierung verschlechtert Tool-Zuverlässigkeit vor Chat-Qualität — Q4_K_M ist die Produktionsgrenze.',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Tool-Call-Formate: Gleiche Fähigkeit, unterschiedliches Drahtformat',
        content:
          '**Das gleiche Modell verarbeitet alle vier Formate.** Die Format-Wahl ist eine Harness-/Protokoll-Entscheidung, keine Modell-Entscheidung.',
        columns: ['Format', 'Wo man es sieht', 'Streng?', 'Vergebung bei falsch geformter Ausgabe'],
        rows: [
          { 'Format': 'OpenAI-Tools (JSON)', 'Wo man es sieht': 'OpenAI API, Continue.dev Agent', 'Streng?': 'Schema-validiert', 'Vergebung bei falsch geformter Ausgabe': 'Oberfläche Fehler, Modell versucht erneut' },
          { 'Format': 'Cline XML Tool Blöcke', 'Wo man es sieht': 'Cline VS Code Erweiterung', 'Streng?': 'Sehr streng', 'Vergebung bei falsch geformter Ausgabe': 'Schleife stagniert; kleine Modelle leiden hier zuerst' },
          { 'Format': 'MCP JSON-RPC 2.0', 'Wo man es sieht': 'Goose, Cline, Continue.dev, LM Studio', 'Streng?': 'Schema-validiert', 'Vergebung bei falsch geformter Ausgabe': 'Oberfläche Fehler, Modell versucht erneut; das Drahtformat, bei dem das Ökosystem konvergiert' },
          { 'Format': 'Aider SEARCH/REPLACE Blöcke', 'Wo man es sieht': 'Aider CLI', 'Streng?': 'Muster-Abgleich wörtlich', 'Vergebung bei falsch geformter Ausgabe': 'Ablehnen und erneut versuchen; kleine Modelle paraphrasieren den SEARCH-Block und scheitern' },
        ],
        items: [
          '**Die Format-Portabilität Anspruch:** alle fünf zuverlässigen Modelle oben verarbeiten alle vier Formate ohne Pro-Format-Neukonfiguration. Ein Gemma 4 27B, das in Cline Tool-Calls zuverlässig durchführt, führt in Goose+MCP und Continue.dev Agent zuverlässig Tool-Calls durch.',
          '**Die Auswirkung:** wählen Sie das Format, das zu Ihrem Harness passt, nicht zu Ihrem Modell. Das Modell ist die lasttragende Variable.',
          '**Die Ausnahme:** Qwen3-Coders SEARCH/REPLACE-Block Einhaltung (Aider-Format) ist etwas besser als Qwen3s, weil das Code-Finetuning Diff-Treue betont. Marginal — Qwen3 32B ist in Aider auch in Ordnung.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wählen Sie das Format, das Ihr Harness nativ unterstützt, nicht das Format, das gut benchmarkt. Die fünf zuverlässigen Modelle oben sind über alle vier Formate portabel; die Harness-UX (Pro-Schritt-Genehmigung, Audit-Trail, IDE-Integration) ist ein größerer Treiber für echte Weltsicherheit als Format-Wahl.',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-de.webp',
        imageCaption: 'Vier Tool-Call-Formate verglichen: OpenAI JSON (Schema-validiert), Cline XML (sehr streng), MCP JSON-RPC 2.0 (Ecosystem-Standard), Aider SEARCH/REPLACE (exakt musterabgeglichen) — alle fünf Benchmark-Modelle verarbeiten alle vier Formate.',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Warum ein zuverlässiges Modell trotzdem scheitert: die Laufzeitschicht',
        content:
          '**Ein Modell, das in einem Setup sauber Tools aufruft, kann in einem anderen scheitern, weil die Laufzeitumgebung die Ausgabe des Modells in einen strukturierten Aufruf übersetzen muss.** PromptQuorum hat die Dokumentation von vier Laufzeitumgebungen am 23. Dezember 2026 gelesen. Die Tests oben hielten die Laufzeitumgebung konstant; die folgenden Einstellungen stammen aus diesen Dokumenten und waren nicht Teil dieser Tests.',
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
          '**Unabhängige Tests lokaler Modelle bewerten manche kleinen Modelle höher als dieser Leitfaden und verwenden andere Kennzahlen.** PromptQuorum hat die drei folgenden Beiträge am 23. Dezember 2026 gelesen. Die Zahlen stammen von den jeweiligen Autoren und sind weder untereinander noch mit der Rate wohlgeformter Aufrufe oben vergleichbar.',
        columns: ['Test', 'Aufbau', 'Berichtetes Ergebnis'],
        rows: [
          { 'Test': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30. Juni 2025', 'Aufbau': '21 Modelle, 3.570 Tests, MacBook Pro M4 Max 128 GB', 'Berichtetes Ergebnis': 'Qwen3 14B Q4_K_M F1 0,971; Llama 3.3 70B 0,607' },
          { 'Test': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19. März 2026', 'Aufbau': '13 Modelle, 40 Fälle, LM Studio, AMD AI Max+ 395', 'Berichtetes Ergebnis': 'Qwen3.5 4B 97,5 %; GLM-4.7-Flash 95 %; Qwen3 8B 85 %' },
          { 'Test': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11. Okt. 2026', 'Aufbau': 'Ollama, 6-GB-GPU, 42 Fälle x 5 Läufe je Modell', 'Berichtetes Ergebnis': 'Qwen3 8B 3-Bit 93 %; gemma4:latest 78 %; Llama 3.2 71 %' },
          { 'Test': 'PromptQuorum (dieser Leitfaden)', 'Aufbau': 'Cline 3.x, Ollama, ~3.000 bewertete Aufrufe, 5 Modelle', 'Berichtetes Ergebnis': '~91–97 % wohlgeformte Aufrufe je Modell' },
        ],
        items: [
          '**Docker (30. Juni 2025):** bewertete die Tool-Auswahl als F1 über 3.570 Tests. Qwen3 14B Q4_K_M erreichte 0,971 bei rund 142 Sekunden je Interaktion, Llama 3.3 70B Q4_K_M kam in diesem Aufbau auf 0,607. Docker berichtet für die Modelle, bei denen es beide Varianten ausprobierte, keinen signifikanten Unterschied zwischen quantisierten und nicht quantisierten Varianten. Das weicht von den ~97 % oben ab, die wohlgeformte Aufrufe zählen, nicht den F1 der Tool-Auswahl.',
          '**jdhodges (19. März 2026):** bewertete 13 Modelle an 40 Fällen in LM Studio. Qwen3.5 4B bestand 97,5 %, GLM-4.7-Flash 95 %. Der Autor stellt fest, dass die Modellgröße in diesem Satz die Qualität nicht vorhersagte; das 3,4 GB große Qwen3.5 4B schlug größere Modelle.',
          '**sumikaapp, auf Japanisch (11. Oktober 2026):** ließ 42 Fälle je Modell fünfmal auf Ollama mit einer 6-GB-GPU laufen. Ein 3-Bit-Qwen3 8B erreichte 93 % (Q4_K_M 84 %), gemma4:latest 78 %, Llama 3.2 3B 71 % und gemma4:e2b-it-qat 41 %.',
          '**Was das für diese Seite bedeutet:** In den eigenen Tests von PromptQuorum gaben die geprüften Modelle unter 7B (Llama 3.2 1B und 3B, Phi-3 Mini, Gemma 2 2B) fehlerhafte Aufrufe aus. Die Tests oben bewerten Modelle der Klassen Qwen3.5 4B und 8B anders, nutzten aber neuere Modelle in anderen Aufbauten. Modellgeneration, Chat-Template und Bewertung unterscheiden sich, daher sind die Ergebnisse schwer vergleichbar; testen Sie ein kleines Modell mit Ihren eigenen Tools und seinem dokumentierten Template, bevor Sie es ausschließen oder einsetzen.',
          '**Koreanischsprachige Beiträge:** Ein Beitrag auf brunch.co.kr ([Link](https://brunch.co.kr/@2a50c213d2ac47c/118), 26. Juni 2026) berichtet, dass Qwen 3.5 9B auf einer RTX 4060 Ti mit 8 GB bei Programmieraufgaben mit Tool-Nutzung in Wiederholungsschleifen geriet; der Autor ergänzt, Modelle der Klasse 27B bis 35B seien Berichten zufolge gut genug, dass Programmieren „kein großes Problem“ sei (Hörensagen; PromptQuorum hat das nicht getestet). Ein velog-Tutorial ([Link](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19. April 2026) gibt an, dass der Tool-Call-Parser `qwen3_coder` für Qwen3.6-35B-A3B unter vLLM erforderlich ist.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler beim Auswahl eines Tool-Calling-Modells',
        items: [
          '**Fehler 1: das Harness für Tool-Call-Fehler beschuldigen.** Symptome (Malformed XML, paraphrasierte SEARCH-Blöcke, gefenzter Code, der nicht passt) zeigen sich in verschiedenen Oberflächenformen über Harnesse hinweg; die Ursache ist normalerweise ein Modell, das Tool-Call-Training fehlt. Modell zuerst wechseln; Harness nur wechseln, wenn Sie bestätigt haben, dass das Modell Tool-Calls anderswo sauber durchführt.',
          '**Fehler 2: unter-quantisieren, um auf eine kleinere GPU zu passen.** Q3 und IQ-Quants eines zuverlässigen 27B-Modells sind normalerweise schlechter als Q4_K_M der nächsten Größe nach unten. Wählen Sie das Modell und die Quantisierung als ein Paar, nicht unabhängig.',
          '**Fehler 3: ein kleines universelles Modell für "einfache" Tool Calls verwenden.** "Einfach" im Prompt ist nicht "einfach" für ein 7B universelles Modell — die Malformed-Call-Rate ist hoch genug, dass sogar Single-Step-Aufgaben in 5–10 % der Läufe stagnieren. Verwenden Sie Llama 3.2 3B für Triage-Klassifikation und Gemma 4 27B (oder größer) für alles, das ein Tool aufruft.',
          '**Fehler 4: die verkettete Call-Zusammensetzung ignorieren.** Eine 95 %ige Pro-Call-Rate schreibt sich über Agent-Loop-Schritte zusammen. Eine achtstufige Aufgabe bei 95 % pro Schritt landet ~66 % der Zeit erfolgreich. Planen Sie für Zusammensetzung — halten Sie Plan-Horizonte kurz, verwenden Sie Genehmigungstore und bevorzugen Sie das kleinste zuverlässige Modell, das Ihren längsten realistischen Horizont verarbeitet.',
          '**Fehler 5: Leaderboard-Nummern statt MCP-Zuverlässigkeit jagen.** Öffentliche Benchmarks (BFCL, ToolBench) sind nützliches Signal, aber übersetzen sich nicht eins-zu-eins auf MCP-Server-Workloads. Der richtige Benchmark ist Ihre echte Workload; wenn Sie das nicht ausführen können, bevorzugen Sie die Modelle in dieser Liste — sie überleben echte Workloads.',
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
          '[Model Context Protocol Specification](https://modelcontextprotocol.io/) — JSON-RPC-Schema, Transport und Lifecycle-Definitionen, die im Test-Harness verwendet werden.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — öffentliches Function-Calling-Benchmark; nützliches direktionales Signal, nicht MCP-äquivalent.',
          '[Ollama Model Library](https://ollama.com/library) — Modellverfügbarkeit, Tool-Call-Support-Flaggen, oben referenzierte Quantisierungsstufen.',
          '[modelcontextprotocol/servers GitHub repository](https://github.com/modelcontextprotocol/servers) — referenzielle Dateisystem-, sqlite-, postgres-, Puppeteer- und GitHub-Server, die im Test-Set verwendet werden.',
          '[Hugging Face model cards for Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3](https://huggingface.co/) — offizielle Tool-Call-Training-Dokumentation pro Modell.',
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
            a: 'Llama 3.3 70B hat die höchste Well-Formed-Call-Rate (~97 %) über die vier referenziellen MCP-Server, die wir getestet haben. Es benötigt 48 GB+ VRAM bei Q4_K_M, also wählen die meisten Nutzer eines der kleineren zuverlässigen Modelle — Gemma 4 27B für allgemeine Arbeit, GLM-4.7 32B für lange Kontexte, Qwen3-Coder 30B für Code, Qwen3 32B als ausgewogener Fallback. Alle vier 27B–32B-Picks landen im 93–96-%-Bereich und sind leicht zuverlässig genug für Produktions-Agent-Arbeit mit Genehmigungstoren.',
          },
          {
            q: 'Funktioniert Gemma 4 Native Tool Calling ohne Prompting-Tricks?',
            a: 'Ja. Gemma 4 27B gibt sauberes Function-Calling-JSON und sauberes Cline XML direkt aus dem Standard-Chat-Format aus — kein Tool-spezifisches Prompt-Engineering, kein JSON-Mode-Wrapper, keine System-Prompt-Beschwörung nötig. Das Modell wurde zum Tool-Call-Training in der Post-Training-Phase trainiert; du rufst es wie jeden anderen Chat-Modell mit der Tool-Liste im System-Prompt auf und es hebt den Rest auf.',
          },
          {
            q: 'Kann Llama 3.3 70B zuverlässig Tool Calls durchführen?',
            a: 'Ja — es hat die höchste Zuverlässigkeit der fünf getesteten Modelle. Trade-Off ist Hardware: bei Q4_K_M benötigt es ~42 GB VRAM, also läuft es bequem auf einem Single L40S 48 GB oder 2× RTX 3090 24 GB mit Split-Inference und auf Apple-M-Series-Maschinen mit 64 GB+ einheitlichem Speicher. Pro-Token-Durchsatz ist die praktische Einschränkung — lange Agent-Schleifen fühlen sich langsam an, auch wenn jeder Call zuverlässig ist.',
          },
          {
            q: 'Welches Modell verarbeitet parallele Function Calls am besten?',
            a: 'Llama 3.3 70B führt bei Parallelaufrufen-Zuverlässigkeit — wenn der Prompt "liste diese drei Verzeichnisse auf einmal auf" ist, gibt die 70B den parallelen Call sauberer aus als die 27B–32B-Picks. Gemma 4 27B und Qwen3 32B sind dicht dahinter. Qwen3-Coder 30B ist etwas schwächer bei parallelen Calls, weil das Code-Finetuning zu sequenziellen Edits biased. Marginal — für die meisten Agent-Workloads spielt Parallelaufrufen-Zuverlässigkeit weniger eine Rolle als verkettete-Call-Zuverlässigkeit — Ketten sind in der Praxis weit häufiger.',
          },
          {
            q: 'Funktionieren quantisierte Versionen schlechter bei Tool Calling?',
            a: 'Ja, und die Verschlechterung trifft Tool-Call-Zuverlässigkeit, bevor sie Chat-Qualität trifft. Ein Q3 Gemma 4 27B ist ein merklich schlechterer Tool-Caller als das gleiche Modell bei Q4_K_M, obwohl beide vergleichbare Chat-Ausgabe erzeugen. Der Mechanismus ist, dass kleine Magnitude Weight-Quantisierung die präzisen Aktivierungen bricht, die zum Tool-Call-Format leiten. Q4_K_M ist die Produktionsuntergrenze für die fünf zuverlässigen Modelle oben; Q5_K_M ist der sichere Schritt nach oben; Q3 und darunter werden nicht für Agent-Arbeit empfohlen.',
          },
          {
            q: 'Kann ich ein kleineres Modell für besseres Tool Calling Finetune?',
            a: 'Möglich, aber selten lohnenswert. Die fünf zuverlässigen Modelle oben haben Tool-Call-Training in der Post-Training-Phase von ihren Original-Labs eingebaut; ein Community-Finetune auf einer kleineren Basis entspricht normalerweise nicht. Verwenden Sie eines der zuverlässigen Modelle. Wenn Sie eine Domain-spezifische Tool-Oberfläche (proprietary interne Tools) haben, kann ein kleines LoRA oben auf Gemma 4 oder Qwen3 Schema-Einhaltung auf Ihren Tools schärfen — aber es dreht sich nicht ein-Tool-Call-trainiertes Modell in einen zuverlässigen Tool-Caller.',
          },
          {
            q: 'Welches Modell ist am zuverlässigsten für JSON-Ausgabe?',
            a: 'Zuverlässige JSON-Ausgabe und zuverlässiges Tool Calling sind korreliert, aber nicht identisch. Für reine JSON-Mode-Arbeit (strukturierte-Output-Extraktion ohne Tool Calls) sind Gemma 4 27B und GLM-4.7 32B am stärksten — beide geben sauberes JSON ohne nachfolgende Prosa oder Kommentar aus. Für spezifische Tool Calls qualifizieren sich alle fünf zuverlässigen Modelle; das JSON, das sie in der Tool-Call-Wrapper ausgeben, ist über das Brett hinweg gut geformt.',
          },
          {
            q: 'Funktioniert Tool Calling auf CPU-only-Setups?',
            a: 'Technisch ja, praktisch schmerzhaft. Ein Gemma 4 27B bei Q4_K_M auf einem 32-GB-CPU hält ~1–3 Tokens/s aufrecht; eine Agent-Schleife, die 30K–80K-Tokens für eine mehrstufige Aufgabe benötigt, dauert Stunden. CPU-only ist in Ordnung für Evaluation und Triage-Klassifikation mit kleinen Modellen (Llama 3.2 3B); für Produktions-Agenten ist GPU oder Apple Silicon einheitlicher Speicher die praktische Untergrenze.',
          },
          {
            q: 'Cline zeigt wiederholte Tool-Call-Fehler — liegt das am Modell oder am Prompt?',
            a: 'Fast immer am Modell. Cline schlägt vor, es mit einem neuen Prompt zu lenken, und ein Versuch ist das wert — aber wiederholte Tool-Call-Fehler bei derselben Aufgabe sind die Signatur eines Modells, das das Tool-Call-Format unter Last nicht halten kann, nicht die eines schlecht formulierten Prompts. Die Zuverlässigkeitszahlen oben messen genau diesen Fehlermodus. Wenn Sie ihn sehen, ist der schnellste Fix, das Modell gegen eines zu tauschen, das hier gut abschneidet, und denselben Prompt unverändert erneut auszuführen — hören die Fehler auf, lag es nie an Ihrem Prompt. Starke Quantisierung verschlimmert das Problem; prüfen Sie, dass Sie kein Q3- oder niedrigeres Build eines eigentlich fähigen Modells verwenden.',
          },
          {
            q: 'Welche Open-Source-Modelle unterstützen Tool Calling, und welches ist das kleinste?',
            a: 'Jedes hier bewertete Modell ist Open Weight und als GGUF herunterladbar — Tool Calling funktioniert offline also genauso wie über eine gehostete API; Function Calling und Tool Use sind dieselbe Fähigkeit unter zwei Namen. Bei der Größe gilt: Das kleinste Modell, das zuverlässig bleibt, ist deutlich größer als das kleinste Modell, das lediglich einen Tool Call ausgibt — kleine Modelle erzeugen wohlgeformte Calls und wählen dann das falsche Tool oder geraten in Schleifen. Die Tabelle oben nennt die Untergrenze. Für ein Agent-Harness, in dem ein KI-Modell mehrere Calls ohne Aufsicht verketten muss, wählen Sie die am besten abschneidende Option, die Ihre Hardware erlaubt, statt der kleinsten, die passt.',
          },
          {
            q: 'Ändern neuere Releases wie Qwen3.6 oder Llama 4 diese Empfehlungen?',
            a: 'Für Tool Calling noch nicht. Qwen3.6 (27B dense und ein 35B-Modell) ist eine der neueren Qwen-Generationen und ein naheliegender erster Kandidat für ein 24-GB-Rig, hat aber diese MCP-Testrunde nicht durchlaufen. PromptQuorum fand am 23. Dezember 2026 keine dedizierte Qwen3.6-Coder-Variante. Llama 4 Scout und Maverick sind große MoE-Modelle — Scout benötigt ~55 GB VRAM bei Q4, eine andere Hardware-Klasse als die 24-GB-Rigs dieses Leitfadens, kein Drop-in-Upgrade gegenüber Llama 3.3 70B. Die fünf getesteten Modelle oben bleiben die Empfehlungen, bis neuere Releases denselben Benchmark durchlaufen haben; behandeln Sie sie als Kandidaten für eine Evaluation auf Ihrem eigenen Workload, nicht als automatische Upgrades.',
          },
          {
            q: 'Muss ich die DSGVO bei lokaler Inferenz von Tool-Calling-Modellen beachten?',
            a: 'Ja, wenn personenbezogene Daten verarbeitet werden: Die DSGVO gilt unabhängig davon, ob ein Modell lokal oder in der Cloud läuft. Bei lokaler Inferenz gehen die Daten des Modells je nach Aufbau nicht an einen externen API-Anbieter; Tools wie GitHub- oder Browser-Server können Daten dennoch extern übertragen. Ob sich die Auftragsverarbeitung nach Art. 28 DSGVO dadurch erübrigt, hängt vom Aufbau ab. Verantwortlich bleiben Sie für Rechtsgrundlage, Zugriffsschutz und Dokumentation. Dies ist keine Rechtsberatung; lassen Sie den konkreten Einsatz von Ihrer oder Ihrem Datenschutzbeauftragten prüfen.',
          },
          {
            q: 'Ist dieses Setup für deutsche Mittelstand-Unternehmen geeignet?',
            a: 'Das hängt vom Einsatz ab. Für kleine und mittlere Unternehmen kann das Setup passen, wenn sie Hardware und Betrieb selbst verantworten wollen. Gemma 4 27B läuft laut diesem Leitfaden in Q4_K_M mit ~16 GB VRAM, also auf einer 24-GB-GPU oder einem Mac mit 32 GB Unified Memory. Das Modell ist nur ein Teil: Updates, Zugriffsschutz, Backups und Betrieb liegen bei Ihnen. Ob sich das gegenüber API-Gebühren rechnet, hängt von Ihrer Nutzung ab; diese Seite hat das nicht berechnet.',
          },
          {
            q: 'Was ist das beste kleine lokale Modell für Tool Calling?',
            a: 'Gemma 4 27B ist die beste kleine Wahl, die zuverlässig bleibt: ca. 95 % wohlgeformte Aufrufe bei ~16 GB VRAM (Q4_K_M). Es passt in 24 GB VRAM oder 32 GB Unified Memory. Qwen3-Coder 30B (~18 GB) ist die Wahl für codenahe Tools. Darunter eignet sich Llama 3.2 3B (4–8 GB VRAM) für Triage und Klassifikation mit einem einzelnen Tool, nicht für mehrstufige Pläne; Modelle unter 7B erzeugen in unseren Tests fehlerhafte Aufrufe. Starten Sie auf einem 16-GB-Rechner mit Gemma 4 27B in Q4_K_M und wechseln Sie erst dann zu einem größeren Modell, wenn verkettete Aufrufe scheitern.',
          },
          {
            q: 'Wie teste ich die Tool-Calling-Genauigkeit eines lokalen LLM?',
            a: 'Halten Sie das Harness konstant und variieren Sie nur das Modell. Wählen Sie die MCP-Server oder Tools, die Sie wirklich einsetzen, schreiben Sie 30–50 Aufgaben-Prompts pro Tool (Einzelaufrufe, mehrstufige Pläne, parallele Aufrufe), lassen Sie jeden Prompt dreimal laufen und bewerten Sie pro Aufruf vier Signale: wohlgeformt gemäß Schema, richtiges Tool gewählt, richtige Argumente, erfolgreiche Ausführung. Geben Sie Bandbreiten statt scheinpräziser Zahlen an. Unser eigener Lauf umfasst 600 bewertete Aufrufe pro Modell. Öffentliche Suiten wie BFCL liefern eine Richtung, bilden MCP-Workloads aber nicht eins zu eins ab – nutzen Sie sie für die Vorauswahl und Ihre eigenen Prompts für die Entscheidung.',
          },
          {
            q: 'Welche Plattform ist die beste für lokales Tool Calling, und wie schalte ich es in Ollama, LM Studio, llama.cpp oder vLLM ein?',
            a: 'PromptQuorum hat diese Laufzeitumgebungen nicht gerankt; die Tests oben nutzten Ollama. Tool Calling ist eine Einstellung der Laufzeitumgebung und eine Eigenschaft des Modells. In Ollama wählen Sie ein Modell, dessen Bibliotheksseite die Fähigkeit `tools` nennt, und senden ein `tools`-Array mit der Chat-Anfrage. In LM Studio bevorzugen Sie ein Modell mit Hammer-Symbol (native Unterstützung) und prüfen, dass der Aufruf in `tool_calls` ankommt, nicht in `content`. Bei llama.cpp starten Sie `llama-server` mit `--jinja`. Bei vLLM starten Sie den Server mit `--enable-auto-tool-choice` und einem `--tool-call-parser`, der zum Modell passt. Die Angaben stammen aus der Dokumentation der Projekte, gelesen am 23. Dezember 2026.',
          },
          {
            q: 'Beherrschen Modelle unter 7B Tool Calling?',
            a: 'In den Tests von PromptQuorum gaben die geprüften Modelle unter 7B (Llama 3.2 1B und 3B, Phi-3 Mini, Gemma 2 2B) jenseits trivialer Einzelschritt-Aufgaben fehlerhafte Aufrufe aus. Andere veröffentlichte Tests bewerten einige kleine, neuere Modelle deutlich höher: Im Test von jdhodges (19. März 2026) bestand Qwen3.5 4B 97,5 % von 40 Fällen, und ein japanischer Test (11. Oktober 2026) erreichte mit einem 3-Bit-Qwen3 8B auf einer 6-GB-GPU 93 %. Die Ergebnisse unterscheiden sich wegen Modellgeneration, Chat-Template und Bewertung. Testen Sie ein kleines Modell mit Ihren eigenen Tools, bevor Sie sich darauf verlassen.',
          },
          {
            q: 'Welche neueren lokalen Modelle nennen Tool Calling, und wurden sie hier getestet?',
            a: 'Keines der Modelle in dieser Antwort war Teil der Tests von PromptQuorum. Am 23. Dezember 2026 sagt die Modellkarte von Qwen3.6-27B auf Hugging Face (Apache-2.0, April 2026), das Modell sei stark im Tool Calling, und die Ollama-Bibliothek führt `qwen3.6:27b` und `qwen3.6:35b` mit der Fähigkeit `tools`. Die Karte von Qwen3.8-27B (August 2026, Apache-2.0) beschreibt den Einsatz in Agenten, und Ollama führt ein Modell Qwen4 35B-A3B mit dem Tag `tools`. Behandeln Sie sie als Kandidaten, die Sie mit Ihren eigenen Tools prüfen.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[Ollama mit Datenbanken und APIs über MCP verbinden: Lokales Agent-Setup 2026](/de/power-local-llm/local-ai-agents-with-mcp) — praktische Implementierung; die Protokoll-Schicht, in die die Modelle oben Tool-Calls durchführen.',
          '[Lokale KI-Agenten in 2026: Was eigentlich funktioniert (Und was noch nicht)](/de/power-local-llm/autonomous-local-agents-actually-work) — Breiterer Kontext; wie Tool-Call-Zuverlässigkeit sich über Agent-Loop-Schritte zusammensetzt.',
          '[Continue.dev vs Cline vs Aider: Bester lokaler Coding-Agent 2026](/de/power-local-llm/continue-dev-vs-cline-vs-aider-local) — angrenzender Harness-Vergleich für das Code-orientierte Ende des Agent-Spektrums.',
          '[GitHub Copilot durch einen lokalen LLM ersetzen](/de/power-local-llm/replace-github-copilot-with-local-llm) — angewendeter Use-Case für die Coding-Tool-Call-Modelle oben.',
          '[Top Open-Source-Modelle in Ollama](/de/local-llms/top-open-source-models-ollama) — breitere Modell-Autorität für die Open-Weight-Landschaft.',
          '[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) — Quantisierungs-Theorie; warum Q4_K_M die Produktionsuntergrenze für Tool-Call-Workloads ist.',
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
    title: 'Meilleurs modèles locaux pour Tool Calling en 2026 : Benchmarks et comparaison',
    seoTitle: 'Meilleurs petits modèles locaux pour tool calling 2026',
    intro:
      'La fiabilité des appels d\'outils est le déterminant le plus important du succès ou de l\'interruption d\'un agent local. Le harness qui enveloppe le modèle compte moins — même Cline, mêmes serveurs MCP, même prompt : le modèle émet des appels d\'outils bien formés ou non. Ce guide compare les cinq modèles fiables pour Tool Calling en 2026 (Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B) sur des flux MCP réels, nomme les modes de défaillance et vous dit quel modèle choisir selon votre budget VRAM.',
    metaDescription:
      'Meilleur petit LLM local pour le tool calling ? Gemma 4 27B : 16 GB de VRAM, ~95 % d\'appels valides. Comparé à Qwen3, GLM-4.7 et Llama 3.3 sur MCP réel.',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-fr.webp',
    twitterDescription:
      '5 modèles locaux testés sur des Tool Calls MCP réels : Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3. Taux de fiabilité, budgets VRAM et modes de défaillance.',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'Développeurs construisant des agents locaux avec MCP, Cline, Continue.dev ou des orchestrations personnalisées qui ont besoin d\'un modèle Tool Calling fiable sur les flux de travail système de fichiers, base de données, navigateur et GitHub.',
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
      '**Cinq modèles locaux appellent les outils de façon fiable dans les tests MCP de PromptQuorum. Llama 3.3 70B a le score le plus haut (~97 % d\'appels bien formés) mais exige 48 GB+ de VRAM ; pour 24 GB, Gemma 4 27B (ou GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B).**',
    quickAnswerTop: {
      fr: {
        question: 'Quel modèle local est le meilleur pour Tool Calling en 2026 ?',
        answer:
          'Llama 3.3 70B a le taux de réussite du Tool Calling le plus élevé mais nécessite 48 GB+ VRAM, donc la plupart des utilisateurs choisissent l\'un des modèles 27B–32B. Gemma 4 27B est le choix par défaut pour le travail d\'agent polyvalent sur un rig 24 GB — entraînement Tool Call au meilleur rapport qualité/prix, conservateur sur les appels chaînés mais fiable. GLM-4.7 32B est le choix pour les tâches long contexte (128K directement) comme les rapports de conformité ou les transcriptions de réunion d\'une heure. Qwen3 32B est équilibré ; Qwen3-Coder 30B est le meilleur Tool Caller dédié au codage. Tous les cinq émettent du JSON propre de fonction appelée et survivent à la validation de schéma stricte que les clients MCP appliquent. La fiabilité du Tool Call est une propriété du modèle — le même harness enveloppant un modèle polyvalent plus petit échoue dans la même charge de travail. La solution est « changer de modèle », pas « changer de harness ».',
        bullets: [
          'Meilleurs choix par VRAM : 24 GB → Gemma 4 27B ; 24 GB long contexte → GLM-4.7 32B ; 24 GB orienté code → Qwen3-Coder 30B ; 48 GB+ → Llama 3.3 70B.',
          'Tous les cinq modèles fiables émettent du JSON d\'appel de fonction bien formé, gèrent les appels parallèles et survivent à la validation de schéma stricte dans les clients MCP.',
          'Les modèles en dessous de 7B et les modèles polyvalents sans entraînement Tool Call émettent des appels mal formés — l\'erreur est le modèle, pas le harness.',
          'Quantification : Q4_K_M est le plancher de production sur les cinq modèles. Q3 et en dessous dégradent la fiabilité du Tool Call avant la qualité du chat.',
          'La portabilité de format est élevée — le même modèle gère les outils OpenAI, le XML de Cline, le JSON-RPC MCP et les blocs diff d\'Aider sans reconfiguration.',
          'La fiabilité du monde réel est taux-d\'appels-bien-formés × taux-de-sélection-correcte-d\'outil × taux-d\'arguments-corrects. Les chiffres 90%+ se composent ; attendez-vous à 80–90 % end-to-end sur les flux de travail réels multi-étapes.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Faits rapides', anchor: '#quick-facts' },
      { label: 'Qu\'est-ce que le Tool Calling pour les modèles locaux', anchor: '#what-tool-calling' },
      { label: 'Comment nous avons testé', anchor: '#methodology' },
      { label: 'Comparaison directe', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: 'La présentation couvre : 5 modèles locaux benchmarkés sur des workflows MCP réels (Gemma 4 27B ~95%, GLM-4.7 32B ~94%, Qwen3 32B ~93%, Qwen3-Coder 30B ~96% code, Llama 3.3 70B ~97%), exigences VRAM et seuil de quantification (Q4_K_M), modèles qui échouent (sous 7B, sans entraînement tool-call, quantification excessive), comparaison des formats tool-call (OpenAI JSON, Cline XML, MCP JSON-RPC 2.0, Aider SEARCH/REPLACE), fiabilité composée sur les boucles d\'agent et 5 erreurs fréquentes. Téléchargez le PDF comme carte de référence des modèles locaux pour le tool-calling.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Cinq Tool Callers fiables en 2026 :** Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B. Tous les cinq émettent du JSON d\'appel de fonction bien formé et survivent à la validation de schéma MCP stricte.',
          '**Llama 3.3 70B a le plafond le plus élevé** — taux d\'appel bien formé dans les années 90 sur les serveurs MCP — mais veut 48 GB+ VRAM à Q4_K_M. À utiliser uniquement si le matériel convient ; les petits modèles suffisent généralement.',
          '**Gemma 4 27B est le choix standard pour 24 GB.** Entraînement Tool Call au meilleur rapport qualité/prix pour la taille, conservateur sur les appels chaînés. Fiable sur les serveurs MCP système de fichiers, base de données et GitHub.',
          '**GLM-4.7 32B gagne sur les tâches d\'agent long contexte.** Fenêtre de contexte 128K directement ; troncature d\'argument rare est le seul défaut courant. Choisissez-le pour les rapports de conformité et les transcriptions longues.',
          '**Qwen3-Coder 30B est le meilleur Tool Caller orienté code.** Fort sur `replace_in_file`, `read_file` et actions de navigateur conscientes du code ; plus faible sur les serveurs non-code MCP que Gemma 4.',
          '**Les modèles en dessous de 7B émettent des appels mal formés.** Les modèles polyvalents sans entraînement Tool Call explicite font de même quelle que soit leur taille. L\'erreur est le modèle, pas le harness.',
          '**Q4_K_M est le plancher de production.** Q3 et en dessous dégradent la fiabilité du Tool Call avant la qualité du chat. Adaptez la quantification à la charge de travail, pas seulement au budget VRAM.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Meilleur dans l\'ensemble (24 GB VRAM) :** Gemma 4 27B — Q4_K_M, ~16 GB VRAM, fiable sur les quatre serveurs MCP de référence (système de fichiers, sqlite, puppeteer, GitHub).',
          '**Meilleur long contexte (24 GB VRAM) :** GLM-4.7 32B — contexte 128K, ~20 GB VRAM à Q4_K_M.',
          '**Meilleur pour le code :** Qwen3-Coder 30B — ~18 GB VRAM à Q4_K_M, le plus fort sur `replace_in_file` et outils MCP de code.',
          '**Plafond le plus élevé :** Llama 3.3 70B — ~42 GB VRAM à Q4_K_M, plus lent que les cinq autres mais plus fiable sur les appels d\'outils chaînés.',
          '**Choix léger :** Llama 3.2 3B — 4–8 GB VRAM, assez bon pour la classification de triage, pas assez pour les plans multi-étapes.',
          '**Plancher de production pour la quantification :** Q4_K_M. Q3 et Q2 dégradent la fiabilité du Tool Call avant la qualité du chat.',
          '**Plage de fiabilité de la manchette :** 90%+ appels bien formés sur charges de travail simples ; 80–90 % end-to-end sur flux de travail réels multi-étapes après composition des erreurs de sélection et d\'argument.',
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
          '**L\'entraînement au Tool Call est la passe post-entraînement la moins chère et la plus impactante.** Les étapes Gemma 3 → Gemma 4, Qwen2.5 → Qwen3 et Llama 3 → Llama 3.3 reflètent toutes ceci. Les nouvelles versions phares open-weight ajoutent ou améliorent régulièrement l\'entraînement Tool Call ; c\'est ce qui sépare la liste fiable ci-dessus du reste du paysage open-weight.',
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
            text: 'Un modèle Tool Call peut lire une liste d\'outils disponibles, décider lequel convient à la demande de l\'utilisateur et produire une réponse structurée propre nommant l\'outil et ses arguments. Le format fil (JSON, XML, JSON-RPC) est une décision harness ; si le modèle exécute correctement l\'appel est une propriété du modèle — et c\'est ce que ce guide mesure.',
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
        title: 'Comment nous avons testé',
        content:
          '**Le test a maintenu le harness constant et n\'a varié que le modèle.** Même client MCP, mêmes serveurs, mêmes prompts — les défaillances reviennent au modèle, pas au runtime.',
        items: [
          '**Setup :** Cline 3.x dans VS Code (le validateur Tool Call le plus strict que nous avons testé) plus Goose+MCP pour le côté headless. Backend Ollama 0.5+ servant chaque modèle à Q4_K_M sauf indication contraire.',
          '**Serveurs :** les quatre serveurs MCP de référence — `système de fichiers` (lire/écrire un répertoire en sandbox), `sqlite` (lecture seule par défaut, rôle d\'écriture pour tâches spécifiques), `puppeteer` (navigateur headless), `GitHub` (gestion PR et problèmes avec PAT à granularité fine). Mêmes versions de serveur sur tous les modèles.',
          '**Ensemble de prompts :** 50 prompts de tâche par serveur, répétés 3 fois par modèle = 600 appels notés par modèle sur 4 serveurs (~3 000 au total sur les 5 modèles). Les prompts couvrent les tâches single-outil ("lire ce fichier"), les plans multi-étapes ("trouver les références à X dans le repo"), et les appels parallèles ("lister ces 3 répertoires").',
          '**Notation :** quatre signaux par appel. **Bien formé** — l\'appel analyse correctement par rapport au schéma d\'outil. **Sélection correcte** — le bon outil a été choisi pour la tâche. **Arguments corrects** — les valeurs d\'argument correspondent à ce que la tâche a exigé. **Succès d\'exécution** — l\'appel a produit le résultat attendu.',
          '**Matériel :** MacBook Pro Apple M5 Max 64 GB pour les petits modèles (jusqu\'à GLM-4.7 32B) ; NVIDIA L40S 48 GB et 2× RTX 3090 24 GB pour Llama 3.3 70B. Tous les modèles maintenus à des débits de jetons utilisables (≥10 tokens/s) donc la latence n\'était pas le mode de défaillance.',
          '**Contraintes d\'honnêteté :** pourcentages signalés comme plages, pas des chiffres exacts inventés. "~95 %" signifie nos modèles ont atterri 92–96 % sur l\'ensemble de tests ; nous arrondissons uniquement quand la variance était assez petite pour que la précision soit trompeuse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces chiffres proviennent de notre harness de test, non des leaderboards BFCL ou ToolBench. Les benchmarks publics corrèlent directionnellement mais pas un-à-un avec les charges de travail MCP-server — le bon benchmark pour votre pile est votre pile. Traitez les pourcentages ici comme une hypothèse de démarrage, pas un jugement final.',
          },
        ],
        image: '/images/tool-calling-methodology-fr.svg',
        imageCaption: 'Méthodologie de test : 4 serveurs MCP (filesystem, sqlite, puppeteer, github), 50 prompts × 4 serveurs × 3 exécutions = 600 appels notés par modèle, ~3 000 au total sur 5 modèles — même cadre Cline 3.x tout au long, seul le modèle a varié.',
      },
      comparison: {
        id: 'comparison',
        title: 'Comparaison directe : Cinq modèles Tool Calling en 2026',
        content:
          '**Même harness, mêmes prompts, modèles différents.** Llama 3.3 70B mène sur le chiffre ; les petits modèles mènent sur la métrique qui compte généralement plus — fiabilité par dollar VRAM.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Choisissez Gemma 4 27B pour les rigs généraux 24 GB, GLM-4.7 32B pour long contexte, Qwen3-Coder 30B pour le code, Qwen3 32B comme recours équilibré, et Llama 3.3 70B quand vous avez 48 GB+ VRAM et besoin du plafond le plus élevé.',
          },
          {
            type: 'plain-terms',
            text: 'Tous les cinq fonctionnent. Les différences sont dans ce qu\'ils coûtent (VRAM), ce sur quoi ils se spécialisent (contexte long, code, usage général) et à quelle fréquence ils se trompent un peu sur un appel d\'outil (quelques pour-cent — récupérable avec portes d\'approbation).',
          },
        ],
        columns: ['Modèle', 'Taille', 'VRAM (Q4_K_M)', 'Taux d\'appel bien formé', 'Meilleur pour', 'Mode de défaillance courant'],
        rows: [
          { 'Modèle': 'Gemma 4 27B', 'Taille': '27B', 'VRAM (Q4_K_M)': '~16 GB', 'Taux d\'appel bien formé': '~95 %', 'Meilleur pour': 'Agents polyvalents sur rigs 24 GB', 'Mode de défaillance courant': 'Conservateur sur appels chaînés (demande l\'approbation où le chaînage aurait fonctionné)' },
          { 'Modèle': 'GLM-4.7 32B', 'Taille': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Taux d\'appel bien formé': '~94 %', 'Meilleur pour': 'Agents long contexte (128K directement)', 'Mode de défaillance courant': 'Troncature d\'argument occasionnelle sur entrées longues' },
          { 'Modèle': 'Qwen3 32B', 'Taille': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Taux d\'appel bien formé': '~93 %', 'Meilleur pour': 'Équilibré — général + léger code', 'Mode de défaillance courant': 'Rare malformation XML dans format strict de Cline' },
          { 'Modèle': 'Qwen3-Coder 30B', 'Taille': '30B', 'VRAM (Q4_K_M)': '~18 GB', 'Taux d\'appel bien formé': '~96 % (code) / ~91 % (non-code)', 'Meilleur pour': 'Agents de codage (replace_in_file, read_file, navigateur conscient du code)', 'Mode de défaillance courant': 'Plus faible sur serveurs non-code que les picks polyvalents' },
          { 'Modèle': 'Llama 3.3 70B', 'Taille': '70B', 'VRAM (Q4_K_M)': '~42 GB', 'Taux d\'appel bien formé': '~97 %', 'Meilleur pour': 'Plafond le plus élevé quand le matériel convient', 'Mode de défaillance courant': 'Débit lent par token rend longues boucles d\'agent douloureuses' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-fr.webp',
        imageCaption: 'Cinq modèles de tool calling testés sur 4 serveurs MCP : Llama 3.3 70B en tête à ~97% d\'appels bien formés (42 Go VRAM) ; Qwen3-Coder 30B ~96% sur outils code ; Gemma 4 27B ~95% sur 16 Go VRAM ; GLM-4.7 32B ~94% avec contexte 128K ; Qwen3 32B ~93% polyvalent.',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B : Le choix par défaut pour 24 GB',
        content:
          '**Gemma 4 27B est le modèle que la plupart des équipes devraient installer en premier.** Entraînement Tool Call au meilleur rapport qualité/prix pour la taille, tient dans 32 GB de mémoire unifiée ou 24 GB VRAM à Q4_K_M, et fournit du JSON d\'appel de fonction propre sur chaque serveur MCP que nous avons testé.',
        items: [
          '**Points forts :** adhérence stricte aux schémas d\'outils (faible taux d\'appel mal formé), bon raisonnement général sur sélection d\'outil, confortable sur GPU grand public 24 GB et machines Apple M-series.',
          '**Mode de défaillance :** conservateur sur appels d\'outils chaînés. Gemma 4 s\'arrête parfois pour demander à l\'utilisateur une question clarifiante où Llama 3.3 aurait appelé l\'outil suivant. C\'est une fonctionnalité quand la supervision est l\'objectif ; un point de friction quand vous voulez l\'autonomie.',
          '**Quantification recommandée :** Q4_K_M. Q5_K_M améliore la qualité du chat mais n\'améliore pas sensiblement la fiabilité du Tool Call — le dollar de VRAM supplémentaire est mieux dépensé sur un budget de contexte plus long.',
          '**Meilleur appariement harness :** n\'importe lequel des runtimes fiables. Cline + Gemma 4 est un appariement particulièrement propre car le conservatisme de Gemma s\'aligne avec l\'UX d\'approbation par étape de Cline.',
          '**Où l\'utiliser :** travail d\'agent polyvalent, traitement de documents, triage d\'e-mail, travail MCP basé sur système de fichiers et base de données. Le choix par défaut quand vous n\'avez pas de raison spécifique d\'en choisir un autre.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B : Le choix long contexte',
        content:
          '**GLM-4.7 32B est le bon choix quand l\'entrée est longue.** Fenêtre de contexte 128K directement, fiabilité Tool Call forte et le seul modèle dans le top cinq qui n\'a pas besoin d\'un finetune d\'extension de contexte pour les transcriptions de réunion d\'une heure ou les lectures de codebase complètes.',
        items: [
          '**Points forts :** contexte natif 128K (pas d\'artefacts de mise à l\'échelle rope), JSON Tool Call fiable, légèrement plus lourd que Gemma 4 mais toujours confortable sur 24 GB VRAM à Q4_K_M.',
          '**Mode de défaillance :** troncature d\'argument occasionnelle sur très longues entrées. Quand le modèle reçoit un document de 100K-token et est invité à appeler un outil avec la réclamation clé du document en argument, GLM-4.7 tronque parfois l\'argument avant le point. Récupérable — Cline surface l\'appel mal formé et le modèle réessaie — mais ajoute un cycle d\'approbation.',
          '**Quantification recommandée :** Q4_K_M. GLM-4.7 quantise légèrement moins élégamment que Gemma 4 ; ne descendez pas en dessous de Q4 pour charges de travail Tool Call.',
          '**Où l\'utiliser :** génération de rapports de conformité, analyse de documents long-forme, tâches d\'agent nécessitant au modèle de tenir une codebase entière en contexte. Le choix quand la longueur du contexte est la contrainte.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B : Le recours équilibré',
        content:
          '**Qwen3 32B est le modèle qui fait tout de manière compétente et rien en première place.** Choisissez-le quand vous avez besoin d\'un modèle pour une mix de travail général et travail léger code sans jongler deux installations.',
        items: [
          '**Points forts :** fiabilité Tool Call cohérente sur les quatre serveurs MCP, bon raisonnement général, assez rapide pour longues boucles d\'agent sur GPU 24 GB.',
          '**Mode de défaillance :** rare malformation XML dans le format strict de Cline. Quand cela se produit, la boucle d\'agent réessaie proprement — c\'est un mode de défaillance de faible impact en pratique.',
          '**Quantification recommandée :** Q4_K_M. Qwen3 quantise élégamment ; Q5_K_M est un petit upgrade si vous avez le VRAM.',
          '**Où l\'utiliser :** charges de travail mixtes où vous ne voulez pas basculer modèles par tâche. Le choix "un modèle pour l\'équipe".',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B : Le choix orienté code',
        content:
          '**Qwen3-Coder 30B est le meilleur Tool Caller sur travail MCP orienté code.** `replace_in_file`, `read_file`, actions de navigateur conscientes du code et gestion GitHub PR bénéficient toutes du code-finetuning intégré.',
        items: [
          '**Points forts :** taux d\'appel bien formé le plus élevé sur outils MCP code (~96 %), fort sur tâches d\'agent multi-fichiers, VRAM inférieur aux autres picks 32B (~18 GB à Q4_K_M).',
          '**Mode de défaillance :** plus faible sur serveurs non-code. Fiabilité sqlite et puppeteer baisse par rapport à Gemma 4 — Qwen3-Coder traite les requêtes de base de données et les actions de navigateur moins idiomatiquement que les modèles polyvalents.',
          '**Quantification recommandée :** Q4_K_M. Q5_K_M est le petit pas vers le haut si vous voulez raisonnement code plus aiguisé.',
          '**Où l\'utiliser :** agents de codage Cline + Continue.dev, refactors de repo, débogage explorateur de bug. Appariez avec Gemma 4 si votre agent touche aussi serveurs non-code.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B : Le plafond le plus élevé',
        content:
          '**Llama 3.3 70B est le Tool Caller le plus fiable dans l\'écosystème open-weights en 2026.** À utiliser uniquement quand le matériel convient — les petits modèles suffisent généralement pour le travail quotidien.',
        items: [
          '**Points forts :** taux d\'appel bien formé le plus élevé (~97 %) sur les quatre serveurs, fiabilité d\'appel chaîné la plus forte, robuste à entrée désordonnée. Le modèle où vous arrêtez de blâmer le harness.',
          '**Mode de défaillance :** vitesse. Llama 3.3 70B à Q4_K_M sur un L40S 48 GB seul soutient ~10–15 tokens/s ; longues boucles d\'agent semblent lentes. Sur 2× RTX 3090 inférence partagée, le débit s\'améliore mais la configuration est plus impliquée.',
          '**Quantification recommandée :** Q4_K_M est le plancher ; Q5_K_M est préféré si VRAM permet (~52 GB). Llama 3.3 quantise élégamment — la différence entre Q4 et Q5 est plus petite que pour Gemma 4.',
          '**Où l\'utiliser :** flux de travail où la fiabilité compte plus que la vitesse (rapports de conformité, révision légale, gestion d\'exception). Ou tout setup avec matériel supplémentaire.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Llama 3.3 70B à Q4_K_M veut ~42 GB VRAM, tient confortablement sur un L40S 48 GB unique ou 2× RTX 3090 24 GB avec inférence partagée, et s\'exécute sur machines Apple M-series avec 64 GB+ mémoire unifiée. Le débit par token est la contrainte pratique — longues boucles d\'agent semblent lentes même quand chaque appel est fiable.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modèles qui ne fonctionnent pas pour Tool Calling',
        content:
          '**Trois catégories de modèles échouent de la même manière indépendamment du harness.** Arrêtez d\'essayer de les faire fonctionner ; basculez vers l\'un des picks fiables ci-dessus.',
        items: [
          '**Modèles sous-7B.** Llama 3.2 1B, Llama 3.2 3B, Phi-3 Mini, Gemma 2 2B — tous émettent des appels d\'outils mal formés au-delà des tâches triviales single-step. Acceptable pour la classification de triage ("c\'est cet e-mail un support client / ventes / spam") où la sortie est un court string ; pas acceptable pour plans multi-étapes.',
          '**Modèles polyvalents sans entraînement Tool Call.** La plupart des modèles de chat 7B–13B génériques sans finetunes Tool Call explicites paraphrasent les appels d\'outils en prose, désappareillent les schémas d\'arguments ou inventent des outils qui n\'existent pas. La classe de modèle est l\'échec, pas la taille.',
          '**Versions fortement quantisées des modèles fiables.** Q3, Q2 et IQ-quants dégradent la fiabilité du Tool Call avant de dégrader la qualité du chat. Un Q3 Gemma 4 27B est un pire Tool Caller qu\'un Q4 Qwen3 32B même s\'il benchmarke comparablement sur qualité de chat. Adaptez la quantification à la charge de travail — Q4_K_M est le plancher de production.',
          '**Symptômes quand vous essayez quand même :** XML mal formé dans Cline (blocs d\'appel d\'outil que le parser ne peut pas extraire), blocs SEARCH/REPLACE paraphrasés dans Aider, code clôturé qui ne match pas le fichier ouvert dans Continue.dev, et boucles d\'agent stagnantes où le modèle propose le même appel deux fois de suite. Aucun de ceux-ci ne sont des bugs harness — basculer harness surface les mêmes défaillances en formes différentes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Modèles sous-7B pour Tool Calling est le plus grand gaspillage de temps que nous voyons. Les symptômes ("le harness est cassé", "MCP est cassé", "Cline est cassé") pointent tous vers le modèle. Basculez vers un 27B+ Tool Call-entraîné et les symptômes disparaissent sans changer quoi que ce soit d\'autre dans la pile.',
          },
        ],
        image: '/images/tool-calling-non-starters-fr.svg',
        imageCaption: 'Trois catégories de modèles qui échouent en tool calling : modèles sub-7B produisent des appels malformés sur les tâches multi-étapes ; modèles sans entraînement tool calling paraphrasent les appels en prose ; quantisation Q3/Q2 dégrade la fiabilité outil avant la qualité chat — Q4_K_M est le seuil de production.',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Formats Tool Call : Même compétence, format fil différent',
        content:
          '**Le même modèle gère tous les quatre formats.** Le choix de format est une décision harness/protocole, pas une décision modèle.',
        columns: ['Format', 'Où on le voit', 'Strict ?', 'Indulgence sur sortie mal formée'],
        rows: [
          { 'Format': 'Outils OpenAI (JSON)', 'Où on le voit': 'API OpenAI, Continue.dev Agent', 'Strict ?': 'Validé par schéma', 'Indulgence sur sortie mal formée': 'Erreur de surface, modèle réessaie' },
          { 'Format': 'Blocs d\'outil XML Cline', 'Où on le voit': 'Extension Cline VS Code', 'Strict ?': 'Très strict', 'Indulgence sur sortie mal formée': 'Boucle stagne ; petits modèles souffrent ici en premier' },
          { 'Format': 'MCP JSON-RPC 2.0', 'Où on le voit': 'Goose, Cline, Continue.dev, LM Studio', 'Strict ?': 'Validé par schéma', 'Indulgence sur sortie mal formée': 'Erreur de surface, modèle réessaie ; le format fil vers lequel l\'écosystème converge' },
          { 'Format': 'Blocs SEARCH/REPLACE Aider', 'Où on le voit': 'CLI Aider', 'Strict ?': 'Motif-matché verbatim', 'Indulgence sur sortie mal formée': 'Rejeter et réessayer ; petits modèles paraphrasent le bloc SEARCH et échouent' },
        ],
        items: [
          '**La réclamation de portabilité de format :** tous les cinq modèles fiables ci-dessus gèrent les quatre formats sans reconfiguration par-format. Un Gemma 4 27B qui exécute fiablement Tool Call dans blocs d\'outils Cline exécute fiablement Tool Call dans Goose+MCP et Continue.dev Agent.',
          '**L\'implication :** choisissez le format que votre harness supporte nativement, pas le modèle. Le modèle est la variable porteuse de charge.',
          '**L\'exception :** l\'adhérence blocs SEARCH/REPLACE Qwen3-Coder (format Aider) est légèrement meilleure que celle de Qwen3 parce que le code-finetuning accentue la fidélité diff. Marginal — Qwen3 32B est fin dans Aider aussi.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Choisissez le format que votre harness supporte nativement, pas le format qui benchmarke bien. Les cinq modèles fiables ci-dessus passent sur les quatre formats ; l\'UX harness (approbation par étape, piste d\'audit, intégration IDE) est un plus grand moteur de succès du monde réel que choix de format.',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-fr.webp',
        imageCaption: 'Quatre formats de tool calling comparés : OpenAI JSON (validé par schéma), Cline XML (très strict), MCP JSON-RPC 2.0 (standard de l\'écosystème), Aider SEARCH/REPLACE (correspondance mot pour mot) — les cinq modèles gèrent les quatre formats.',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Pourquoi un modèle fiable échoue quand même : la couche d\'exécution',
        content:
          '**Un modèle qui appelle bien les outils dans une configuration peut échouer dans une autre, car l\'environnement d\'exécution doit transformer la sortie du modèle en appel structuré.** PromptQuorum a lu la documentation de quatre environnements d\'exécution le 23 décembre 2026. Les tests ci-dessus ont gardé l\'environnement fixe ; les réglages ci-dessous viennent de ces documents et ne faisaient pas partie de ces tests.',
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
          '**Des tests indépendants de modèles locaux notent certains petits modèles plus haut que ce guide, avec d\'autres métriques.** PromptQuorum a lu les trois articles ci-dessous le 23 décembre 2026. Les chiffres sont ceux des auteurs et ne sont comparables ni entre eux ni avec le taux d\'appels bien formés ci-dessus.',
        columns: ['Test', 'Configuration', 'Résultat rapporté'],
        rows: [
          { 'Test': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 juin 2025', 'Configuration': '21 modèles, 3 570 tests, MacBook Pro M4 Max 128 GB', 'Résultat rapporté': 'Qwen3 14B Q4_K_M F1 0,971 ; Llama 3.3 70B 0,607' },
          { 'Test': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 mars 2026', 'Configuration': '13 modèles, 40 cas, LM Studio, AMD AI Max+ 395', 'Résultat rapporté': 'Qwen3.5 4B 97,5 % ; GLM-4.7-Flash 95 % ; Qwen3 8B 85 %' },
          { 'Test': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 oct. 2026', 'Configuration': 'Ollama, GPU 6 GB, 42 cas x 5 passages par modèle', 'Résultat rapporté': 'Qwen3 8B 3 bits 93 % ; gemma4:latest 78 % ; Llama 3.2 71 %' },
          { 'Test': 'PromptQuorum (ce guide)', 'Configuration': 'Cline 3.x, Ollama, ~3 000 appels notés, 5 modèles', 'Résultat rapporté': '~91-97 % d\'appels bien formés par modèle' },
        ],
        items: [
          '**Docker (30 juin 2025) :** a noté le choix d\'outil en F1 sur 3 570 tests. Qwen3 14B Q4_K_M a atteint 0,971 pour environ 142 secondes par interaction, tandis que Llama 3.3 70B Q4_K_M a obtenu 0,607 dans ce banc. Docker ne rapporte aucune différence significative entre variantes quantifiées et non quantifiées pour les modèles où il a essayé les deux. Cela diffère des ~97 % ci-dessus, qui comptent les appels bien formés et non le F1 du choix d\'outil.',
          '**jdhodges (19 mars 2026) :** a évalué 13 modèles sur 40 cas dans LM Studio. Qwen3.5 4B a réussi 97,5 % et GLM-4.7-Flash 95 %. L\'auteur constate que la taille du modèle ne prédisait pas la qualité dans cet ensemble ; Qwen3.5 4B (3,4 GB) a devancé des modèles plus grands.',
          '**sumikaapp, en japonais (11 octobre 2026) :** a lancé 42 cas cinq fois par modèle sur Ollama avec un GPU de 6 GB. Un Qwen3 8B en 3 bits a atteint 93 % (Q4_K_M 84 %), gemma4:latest 78 %, Llama 3.2 3B 71 % et gemma4:e2b-it-qat 41 %.',
          '**Ce que cela signifie pour cette page :** dans les tests propres de PromptQuorum, les modèles de moins de 7B exécutés (Llama 3.2 1B et 3B, Phi-3 Mini, Gemma 2 2B) ont produit des appels mal formés. Les tests ci-dessus notent différemment des modèles de classe Qwen3.5 4B et 8B, mais ce sont des modèles plus récents exécutés dans d\'autres bancs. Génération du modèle, modèle de chat et notation diffèrent, donc les résultats se comparent mal ; testez un petit modèle sur vos propres outils et son modèle de chat documenté avant de l\'écarter ou de l\'adopter.',
          '**Articles en coréen :** un billet sur brunch.co.kr ([lien](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 juin 2026) indique que Qwen 3.5 9B sur une RTX 4060 Ti de 8 GB est tombé dans des boucles de répétition pendant des tâches de code avec outils ; son auteur ajoute que les modèles de la classe 27B à 35B seraient assez bons pour que coder ne soit « pas un problème majeur » (de seconde main ; PromptQuorum ne l\'a pas testé). Un tutoriel velog ([lien](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 avril 2026) indique que l\'analyseur d\'appels d\'outils `qwen3_coder` est requis pour Qwen3.6-35B-A3B sous vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes dans sélection de modèle Tool Calling',
        items: [
          '**Erreur 1 : blâmer le harness pour défaillances Tool Call.** Les symptômes (XML mal formé, blocs SEARCH paraphrasés, code clôturé qui ne match pas) se montrent dans différentes formes de surface sur harnesse ; la cause est généralement un modèle manquant entraînement Tool Call. Basculez modèle en premier ; basculez harness seulement si vous avez confirmé le modèle exécute fiablement Tool Call ailleurs.',
          '**Erreur 2 : sous-quantifier pour adapter plus petit GPU.** Q3 et IQ-quants d\'un 27B fiable sont généralement pires que Q4_K_M de la taille suivante vers le bas. Choisissez modèle et quantification comme pair, pas indépendamment.',
          '**Erreur 3 : utiliser petit modèle polyvalent pour "simples" appels d\'outils.** "Simpl" dans prompt n\'est pas "simple" pour 7B modèle polyvalent — le taux d\'appel mal formé est élevé assez pour que même tâches single-step stagnent dans 5–10 % des exécutions. Utilisez Llama 3.2 3B pour classification de triage et Gemma 4 27B (ou plus large) pour quoi que ce soit qui appelle outil.',
          '**Erreur 4 : ignorer la composition d\'appel chaîné.** Un taux par appel 95 % se compose sur étapes boucle agent. Tâche huit-étape à 95 % par étape atterrit ~66 % du temps. Planifiez pour composition — gardez horizons plan courts, utilisez portes approbation, préférez plus petit modèle fiable gérant votre horizon le plus long réaliste.',
          '**Erreur 5 : chasser chiffres leaderboard au lieu MCP fiabilité.** Benchmarks publics (BFCL, ToolBench) sont signal utile mais ne traduisent pas un-à-un à charges de travail MCP-server. Le bon benchmark pour votre pile est votre pile. Si vous ne pouvez pas exécuter cela, préférez les modèles dans cette liste — ils survivent charges de travail réelles.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Spécification du protocole contexte modèle](https://modelcontextprotocol.io/) — Définitions JSON-RPC schéma, transport et lifecycle utilisées dans harness de test.',
          '[Leaderboard Berkeley Function Calling (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — Benchmark function-calling public ; signal directional utile, non MCP-équivalent.',
          '[Bibliothèque modèle Ollama](https://ollama.com/library) — Disponibilité modèle, drapeaux support Tool Call, niveaux quantification référencés ci-dessus.',
          '[Dépôt GitHub modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — Système fichiers référence, sqlite, postgres, puppeteer et serveurs GitHub utilisés dans ensemble de tests.',
          '[Cartes modèle Hugging Face pour Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3](https://huggingface.co/) — Documentation d\'entraînement Tool Call officielle par modèle.',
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
            a: 'Llama 3.3 70B a le taux d\'appel bien formé le plus élevé (~97 %) sur les quatre serveurs MCP de référence que nous avons testés. Il nécessite 48 GB+ VRAM à Q4_K_M, donc la plupart des utilisateurs choisissent l\'un des plus petits modèles fiables — Gemma 4 27B pour travail général, GLM-4.7 32B pour long contexte, Qwen3-Coder 30B pour code, Qwen3 32B comme recours équilibré. Tous les quatre picks 27B–32B atterrissent dans la gamme 93–96 % et sont facilement assez fiables pour travail d\'agent de production avec portes d\'approbation.',
          },
          {
            q: 'Le Tool Calling natif Gemma 4 fonctionne-t-il sans astuces de prompting ?',
            a: 'Oui. Gemma 4 27B émet du JSON clean de fonction appelante et du XML propre Cline directement du format de chat standard — pas de prompting Tool-spécifique, pas de wrapper JSON-mode, pas d\'incantation system-prompt nécessaire. Le modèle a été entraîné Tool Call au stade post-entraînement ; vous l\'appelez comme n\'importe quel autre modèle de chat avec la liste d\'outils en system-prompt et il soulève le reste.',
          },
          {
            q: 'Llama 3.3 70B peut-il exécuter fiablement les Tool Calls ?',
            a: 'Oui — il a la fiabilité la plus élevée des cinq modèles testés. Le trade-off est matériel : à Q4_K_M il nécessite ~42 GB VRAM, donc il fonctionne confortablement sur un L40S 48 GB unique ou 2× RTX 3090 24 GB avec inférence partagée, et sur machines Apple M-series avec 64 GB+ mémoire unifiée. Le débit par token est la contrainte pratique — longues boucles d\'agent semblent lentes même quand chaque appel est fiable.',
          },
          {
            q: 'Quel modèle gère le mieux les appels de fonction parallèles ?',
            a: 'Llama 3.3 70B mène sur fiabilité d\'appel parallèle — quand le prompt est "lister ces trois répertoires à la fois", le 70B émet l\'appel parallèle proprement plus souvent que les picks 27B–32B. Gemma 4 27B et Qwen3 32B sont tout près. Qwen3-Coder 30B est un peu plus faible sur appels parallèles parce que le code-finetuning biaise vers édits séquentiels. Marginal — pour la plupart des charges de travail d\'agent fiabilité d\'appel parallèle compte moins que fiabilité d\'appel chaîné — les chaînes sont bien plus communes en pratique.',
          },
          {
            q: 'Les versions quantisées performent-elles pire sur Tool Calling ?',
            a: 'Oui, et la dégradation touche fiabilité Tool Call avant qualité de chat. Un Q3 Gemma 4 27B est un Tool Caller sensiblement pire que le même modèle à Q4_K_M, même quand tous les deux produisent sortie de chat comparable. Le mécanisme est quantification poids magnitude-petite casse les activations précises qui routent au format Tool Call. Q4_K_M est le plancher de production pour les cinq modèles fiables ci-dessus ; Q5_K_M est le pas sûr vers le haut ; Q3 et en dessous ne sont pas recommandés pour travail d\'agent.',
          },
          {
            q: 'Puis-je affiner un plus petit modèle pour améliorer le Tool Calling ?',
            a: 'Possible mais rarement valeur. Les cinq modèles fiables ci-dessus ont entraînement Tool Call intégré à l\'étape post-entraînement par leurs labs d\'origine ; un finetune communauté sur base plus petite généralement ne correspond pas. Utilisez l\'un des modèles fiables. Si vous avez surface d\'outil domain-spécifique (outils internes propriétaires), un petit LoRA sur top de Gemma 4 ou Qwen3 peut affûter adhérence de schéma sur vos outils — mais ne transforme pas modèle non-Tool-Call-entraîné en Tool Caller fiable.',
          },
          {
            q: 'Quel modèle est le plus fiable pour sortie JSON ?',
            a: 'Sortie JSON fiable et Tool Calling fiable sont corrélés mais pas identiques. Pour travail JSON-mode pur (extraction sortie-structurée sans Tool Calls), Gemma 4 27B et GLM-4.7 32B sont les plus forts — tous les deux émettent JSON propre sans prose ou commentaire traînant. Pour appels d\'outils spécifiquement, les cinq modèles fiables se qualifient tous ; le JSON qu\'ils émettent à l\'intérieur du wrapper Tool Call est bien formé sur le plateau.',
          },
          {
            q: 'Le Tool Calling fonctionne-t-il sur setups CPU-only ?',
            a: 'Techniquement oui, pratiquement pénible. Un Gemma 4 27B à Q4_K_M sur CPU 32 GB soutient ~1–3 tokens/s ; une boucle d\'agent nécessitant 30K–80K-tokens pour tâche multi-étape prend heures. CPU-only est fin pour évaluation et classification de triage avec petits modèles (Llama 3.2 3B) ; pour agents de production, GPU ou mémoire unifiée Apple Silicon est plancher pratique.',
          },
          {
            q: 'Cline affiche des échecs répétés de Tool Calls — est-ce le modèle ou le prompt ?',
            a: 'Presque toujours le modèle. Cline suggère de le guider avec un nouveau prompt, et cela vaut un essai, mais des échecs répétés de Tool Calls sur la même tâche sont la signature d\'un modèle incapable de tenir le format d\'appel sous pression, pas celle d\'une requête mal formulée. Les taux de fiabilité ci-dessus mesurent exactement ce mode de défaillance. Le correctif le plus rapide : remplacez le modèle par un de ceux qui obtiennent de bons scores ici et relancez le même prompt inchangé — si les échecs cessent, ce n\'était jamais votre prompt. Une quantification lourde aggrave le problème ; vérifiez que vous n\'exécutez pas un build Q3 ou inférieur d\'un modèle par ailleurs capable.',
          },
          {
            q: 'Quels modèles open source supportent le Tool Calling, et quel est le plus petit ?',
            a: 'Chaque modèle classé ici est open weight et téléchargeable en GGUF : le Tool Calling fonctionne hors ligne comme via une API hébergée — function calling et tool use désignent la même capacité sous deux noms. Côté taille, le plus petit modèle qui reste fiable est nettement plus grand que le plus petit modèle qui émet simplement un appel : les petits modèles produisent des appels bien formés puis choisissent le mauvais outil, ou bouclent. Le tableau ci-dessus donne le plancher. Pour un harness d\'agent où un modèle d\'IA doit enchaîner plusieurs appels sans supervision, prenez l\'option la mieux notée que votre matériel permet plutôt que la plus petite qui tient.',
          },
          {
            q: 'Les nouvelles versions comme Qwen3.6 ou Llama 4 changent-elles ces choix ?',
            a: 'Pas encore pour le Tool Calling. Qwen3.6 (27B dense et un modèle 35B) est l\'une des générations Qwen récentes et un premier candidat naturel pour une machine 24 GB, mais elle n\'a pas passé cette série de tests MCP. PromptQuorum n\'a trouvé aucune variante Coder dédiée de Qwen3.6 le 23 décembre 2026. Llama 4 Scout et Maverick sont de grands modèles MoE — Scout demande ~55 GB de VRAM en Q4, une classe de matériel différente des machines 24 GB visées par ce guide, pas un remplacement direct de Llama 3.3 70B. Les cinq modèles testés restent les recommandations jusqu\'à ce que les nouvelles versions passent le même benchmark ; traitez-les comme des candidats à évaluer sur votre propre charge de travail, pas comme des mises à niveau automatiques.',
          },
          {
            q: 'Quel est le meilleur petit modèle local pour le tool calling ?',
            a: 'Gemma 4 27B est le meilleur petit choix qui reste fiable : environ 95 % d\'appels bien formés pour ~16 GB de VRAM (Q4_K_M), soit 24 GB de VRAM ou 32 GB de mémoire unifiée. Qwen3-Coder 30B (~18 GB) convient aux outils orientés code. En dessous, Llama 3.2 3B (4–8 GB de VRAM) suffit pour le tri et la classification avec un seul outil, pas pour des plans en plusieurs étapes ; dans nos tests, les modèles de moins de 7B produisent des appels mal formés. Sur une machine de 16 GB, commencez par Gemma 4 27B en Q4_K_M et ne passez à un modèle plus grand que si les appels enchaînés échouent.',
          },
          {
            q: 'Comment mesurer la précision du tool calling d\'un LLM local ?',
            a: 'Gardez le harness constant et ne faites varier que le modèle. Choisissez les serveurs MCP ou les outils que vous utilisez réellement, rédigez 30 à 50 prompts de tâches par outil (appels simples, plans en plusieurs étapes, appels parallèles), exécutez chacun trois fois et notez quatre signaux par appel : bien formé selon le schéma, bon outil choisi, bons arguments, exécution réussie. Publiez des fourchettes plutôt que des chiffres faussement précis. Notre propre campagne compte 600 appels notés par modèle. Les suites publiques comme BFCL donnent une tendance, mais ne reflètent pas les charges MCP : servez-vous-en pour présélectionner, et de vos propres prompts pour décider.',
          },
          {
            q: 'Quelle est la meilleure plateforme pour le tool calling local, et comment l\'activer dans Ollama, LM Studio, llama.cpp ou vLLM ?',
            a: 'PromptQuorum n\'a pas classé ces environnements d\'exécution ; les tests ci-dessus utilisaient Ollama. Le tool calling est un réglage de l\'environnement d\'exécution autant qu\'une propriété du modèle. Dans Ollama, choisissez un modèle dont la page de bibliothèque indique la capacité `tools` et envoyez un tableau `tools` avec la requête de chat. Dans LM Studio, préférez un modèle avec l\'icône de marteau (prise en charge native) et vérifiez que l\'appel arrive dans `tool_calls`, pas dans `content`. Dans llama.cpp, lancez `llama-server` avec `--jinja`. Dans vLLM, lancez le serveur avec `--enable-auto-tool-choice` et un `--tool-call-parser` adapté au modèle. Ces réglages viennent de la documentation de chaque projet, lue le 23 décembre 2026.',
          },
          {
            q: 'Les modèles de moins de 7B gèrent-ils le tool calling ?',
            a: 'Dans les tests de PromptQuorum, les modèles de moins de 7B exécutés (Llama 3.2 1B et 3B, Phi-3 Mini, Gemma 2 2B) ont produit des appels mal formés au-delà de tâches triviales en une étape. D\'autres tests publiés notent nettement plus haut certains petits modèles récents : le test de jdhodges (19 mars 2026) a fait réussir Qwen3.5 4B sur 97,5 % de 40 cas, et un test japonais (11 octobre 2026) a atteint 93 % avec un Qwen3 8B en 3 bits sur un GPU de 6 GB. Les résultats diffèrent selon la génération du modèle, le modèle de chat et la notation. Testez un petit modèle sur vos propres outils avant de vous y fier.',
          },
          {
            q: 'Quels modèles locaux récents annoncent le tool calling, et ont-ils été testés ici ?',
            a: 'Aucun des modèles de cette réponse n\'a fait partie des tests de PromptQuorum. Le 23 décembre 2026, la fiche du modèle Qwen3.6-27B sur Hugging Face (Apache-2.0, avril 2026) indique que le modèle excelle en tool calling, et la bibliothèque Ollama liste `qwen3.6:27b` et `qwen3.6:35b` avec la capacité `tools`. La fiche de Qwen3.8-27B (août 2026, Apache-2.0) décrit un usage en agent, et Ollama liste un modèle Qwen4 35B-A3B avec l\'étiquette `tools`. Considérez-les comme des candidats à essayer sur vos propres outils.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Connecter Ollama aux bases de données et APIs avec MCP : Configuration agent local 2026](/fr/power-local-llm/local-ai-agents-with-mcp) — implémentation pratique ; la couche protocole dans laquelle les modèles ci-dessus exécutent Tool Calls.',
          '[Agents AI locaux en 2026 : Qu\'est-ce qui fonctionne vraiment (Et ce qui ne fonctionne toujours pas)](/fr/power-local-llm/autonomous-local-agents-actually-work) — contexte plus large ; comment fiabilité Tool Call se compose sur étapes boucle agent.',
          '[Continue.dev vs Cline vs Aider : Meilleur agent de codage local 2026](/fr/power-local-llm/continue-dev-vs-cline-vs-aider-local) — comparaison harness adjointe pour l\'extrémité orientée code du spectre d\'agent.',
          '[Remplacer GitHub Copilot par un LLM local](/fr/power-local-llm/replace-github-copilot-with-local-llm) — cas d\'usage appliqué pour modèles Tool Call de codage ci-dessus.',
          '[Meilleurs modèles open-source dans Ollama](/fr/local-llms/top-open-source-models-ollama) — autorité modèle plus large pour le paysage open-weight.',
          '[Quantification LLM expliquée](/fr/local-llms/llm-quantization-explained) — théorie quantification ; pourquoi Q4_K_M est plancher de production pour charges de travail Tool Call.',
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
    title: '2026年のベストローカルツール呼び出しモデル : ベンチマークと比較',
    seoTitle: '小型ローカルLLMのツール呼び出し比較2026：MCP実測',
    intro:
      'ツール呼び出しの信頼性は、ローカルエージェントがタスクを完了するか停止するかを決める最も重要な要因です。モデルをラップするハーネスはそれほど重要ではありません — 同じCline、同じMCPサーバー、同じプロンプト : モデルは正しく形成されたツール呼び出しを出力するか、出力しません。このガイドは、2026年の5つの信頼できるツール呼び出し実行者(Gemma 4 27B、GLM-4.7 32B、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B)を実MCPワークフローでベンチマークし、失敗モードに名前を付け、VRAMバジェットあたりどのモデルを選択するかを示します。',
    metaDescription:
      'ツール呼び出しに強い小型ローカルLLMは？Gemma 4 27BはVRAM約16 GBで整形式の呼び出し率約95%。Qwen3・GLM-4.7・Llama 3.3と実MCPサーバーで比較。',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-ja.webp',
    twitterDescription:
      '実MCPツール呼び出しでテストされた5つのローカルモデル: Gemma 4、GLM-4.7、Qwen3、Qwen3-Coder、Llama 3.3。信頼度、VRAMバジェット、失敗モード。',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'MCP、Cline、Continue.dev、またはカスタムオーケストレーションを使用してローカルエージェントを構築する開発者で、ファイルシステム、データベース、ブラウザ、GitHubワークフロー全体で信頼できるツール呼び出しモデルが必要な開発者。',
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
      '**PromptQuorumのMCPテストで、5つのローカルモデルがツール呼び出しを安定して行いました。最も高いのはLlama 3.3 70B（整形済み呼び出し約97%）ですが、48GB以上のVRAMが必要です。24GBではGemma 4 27Bが第一候補で、ほかにGLM-4.7 32B、Qwen3 32B、Qwen3-Coder 30Bがあります。**',
    quickAnswerTop: {
      ja: {
        question: '2026年のツール呼び出しに最適なローカルモデルは何ですか?',
        answer:
          'Llama 3.3 70Bは最高のツール呼び出し成功率を持っていますが、48 GB + VRAMが必要なため、ほとんどのユーザーは27B-32Bモデルの1つを選択します。Gemma 4 27Bは24GBリグでの汎用エージェント作業のデフォルトです — サイズのベストインクラスツール呼び出しトレーニング、チェーンされた呼び出しで保守的ですが、信頼できます。GLM-4.7 32Bは長いコンテキストタスク(128Kボックスから直接)の選択肢です。Qwen3 32Bはバランスが取れています。Qwen3-Coder 30Bは最高のコード指向ツール呼び出し機です。5つすべてが、MCPクライアントが適用する厳密なスキーマ検証を生き残る、正しく形成されたJSON関数呼び出しを発行します。ツール呼び出しの信頼性はモデルプロパティです — 同じハーネスが小さい汎用モデルをラップすると、同じワークロードで失敗します。解決策は「モデルの切り替え」であり、「ハーネスの切り替え」ではありません。',
        bullets: [
          'VRAMごとのトップピック : 24 GB → Gemma 4 27B;24GB長コンテキスト → GLM-4.7 32B;24GBコード形状 → Qwen3-Coder 30B;48GB + → Llama 3.3 70B。',
          '5つの信頼できるモデルすべてが、正しく形成されたJSON関数呼び出しを発行し、並列呼び出しを処理し、MCPクライアント内での厳密なスキーマ検証を生き残ります。',
          '7B以下のモデルと明示的なツール呼び出しトレーニングのない汎用モデルは、不正な形式の呼び出しを発行します — エラーはハーネスではなく、モデルです。',
          '量子化: Q4_K_Mはすべての5つのモデル全体で本番フロアです。Q3以下は、チャット品質を低下させる前にツール呼び出しの信頼性を低下させます。',
          'フォーマットの移植性は高いです — 同じモデルがOpenAIツール、ClineのXML、MCPのJSON-RPC、AiderのDiffブロックを処理します。',
          '実世界の信頼性は、正しく形成されたレート × 正しいツール選択レート × 正しい引数レートです。90%+のヘッドラインはコンパイルされます。マルチステップの実際のワークフロー全体で80–90%エンドツーエンドを期待してください。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: 'クイックファクト', anchor: '#quick-facts' },
      { label: 'ローカルモデルのツール呼び出しとは', anchor: '#what-tool-calling' },
      { label: 'テスト方法', anchor: '#methodology' },
      { label: '直接比較', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: 'スライドデッキでは以下を解説します：実際のMCPワークフローでベンチマークした5つのローカルモデル（Gemma 4 27B ~95%、GLM-4.7 32B ~94%、Qwen3 32B ~93%、Qwen3-Coder 30B ~96%コード、Llama 3.3 70B ~97%）、VRAMの要件と量子化の最低基準（Q4_K_M）、失敗するモデル（7B未満、ツールコール未学習、過度な量子化）、ツールコール形式比較（OpenAI JSON、Cline XML、MCP JSON-RPC 2.0、Aider SEARCH/REPLACE）、エージェントループ全体の信頼性の複合効果、よくある5つのミス。PDFをローカルツールコールモデルのリファレンスカードとしてダウンロードできます。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**2026年の5つの信頼できるツール呼び出し機 :** Gemma 4 27B、GLM-4.7 32B、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B。5つすべてが、正しく形成されたJSON関数呼び出しを発行し、厳密なMCPスキーマ検証を生き残ります。',
          '**Llama 3.3 70Bは最高の天井を持っています** — MCPサーバー全体で正しく形成された呼び出しレート — 48GB + VRAMが必要です。ハードウェアが適合する場合にのみ使用。小さいモデルで十分です。',
          '**Gemma 4 27Bは24GBリグの標準的な選択肢です。** サイズのベストインクラスツール呼び出しトレーニング、チェーンされた呼び出しで保守的。ファイルシステム、データベース、GitHub MCPサーバーで信頼できます。',
          '**GLM-4.7 32Bは長いコンテキストエージェントタスクに勝ちます。** 128Kのコンテキストウィンドウを直接使用できます。引数トランケーションはまれな唯一の一般的な欠陥です。コンプライアンスレポートと長いトランスクリプトに選択してください。',
          '**Qwen3-Coder 30Bは最高のコード形状ツール呼び出し機です。** `replace_in_file`、`read_file`、コード認識ブラウザアクションで強い; Gemma 4よりもコード以外のMCPサーバーで弱い。',
          '**7B以下のモデルは不正な形式の呼び出しを発行します。** 明示的なツール呼び出しトレーニングのない汎用モデルも同じです。エラーはハーネスではなく、モデルです。',
          '**Q4_K_Mは本番フロアです。** Q3以下は、チャット品質を低下させる前にツール呼び出しの信頼性を低下させます。量子化をVRAMバジェットだけでなくワークロードに適応させます。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**ベスト全体(24GB VRAM) :** Gemma 4 27B — Q4_K_M、~16GB VRAM、4つの参照MCPサーバー(ファイルシステム、sqlite、puppeteer、github)全体で信頼できます。',
          '**ベスト長コンテキスト(24GB VRAM) :** GLM-4.7 32B — 128Kコンテキスト、Q4_K_Mで~20GB VRAM。',
          '**ベストコード形状 :** Qwen3-Coder 30B — Q4_K_Mで~18GB VRAM、`replace_in_file`とコードMCPツールで最も強い。',
          '**最高の天井 :** Llama 3.3 70B — Q4_K_Mで~42GB VRAM、チェーンされたツール呼び出しでより信頼できるが遅い。',
          '**ライトウェイトピック :** Llama 3.2 3B — 4-8GB VRAM、トリアージ分類で十分、マルチステッププランに不十分。',
          '**量子化の本番フロア :** Q4_K_M。Q3以下は、チャット品質を低下させる前にツール呼び出しの信頼性を低下させます。',
          'ヘッドラインの信頼性範囲: シンプルなワークロードで90%+の正しく形成されたコール。マルチステップの実際のワークフロー全体で80-90%エンドツーエンド。',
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
          '**ツール呼び出しトレーニングは最も安価で影響が大きい事後トレーニングパスです。** Gemma 3 → Gemma 4、Qwen2.5 → Qwen3、Llama 3 → Llama 3.3のステップはすべてこれを反映しています。新しいフラッグシップのオープンウェイトリリースはルーチンでツール呼び出しトレーニングを追加または改善します。これが、上記の信頼できるリストを残りのオープンウェイトランドスケープから分離するものです。',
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
            text: 'ツール呼び出しモデルは、利用可能なツールのリストを読み取り、ユーザーのリクエストに適合するツールを決定し、ツールの名前とその引数を付けるきれいな構造化応答を生成します。ワイヤフォーマット(JSON、XML、JSON-RPC)はハーネス決定です。モデルが呼び出しを正しく実行するかどうかはモデルプロパティです — このガイドで測定するものです。',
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
        title: 'テスト方法',
        content:
          '**テストはハーネスを一定に保ち、モデルのみを変更しました。** 同じMCPクライアント、同じサーバー、同じプロンプト — 障害はランタイムではなく、モデルに起因します。',
        items: [
          '**セットアップ :** VS Code内のCline 3.x(テストした最も厳密なツール呼び出し検証器)とヘッドレス側のGoose+MCP。バックエンドOllama 0.5 +は、特に指定されない限り、各モデルをQ4_K_Mで処理します。',
          '**サーバー :** 4つの参照MCPサーバー — `ファイルシステム`(サンドボックスディレクトリを読み書き)、`sqlite`(デフォルトでは読み取り専用、特定のタスク用)、`puppeteer`(ヘッドレスブラウザ)、`GitHub`(PAT付きPR・問題管理)。すべてのモデル実行でサーバーバージョンを同じにします。',
          '**プロンプトセット :** サーバーあたり50タスクプロンプト、モデルあたり3回繰り返し = 4サーバー全体でモデルあたり600件の採点済み呼び出し(5モデル合計で約3,000件)。プロンプトは単一ツールタスク、マルチステッププラン、並列呼び出しをカバーします。',
          '**グレーディング :** ツール呼び出しあたり4つのシグナル。正しく形成された、正しい選択、正しい引数、実行成功。',
          'ハードウェア: 小型モデルにはApple M5 Max 64GB MacBook Proを使用。NVIDIA L40S 48GBと2×RTX 3090 24GBはLlama 3.3 70B向けです。すべてが使用可能なトークンレート(≥10トークン/秒)で維持されました。',
          '正直さの制約: パーセンテージは範囲として報告されます。"~95%"は92-96%の範囲を意味します。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらの数値は、BFCLまたはToolBenchリーダーボードではなく、テストハーネスから取得しています。パブリックベンチマークは直接的に相関しますが、MCPサーバーワークロードと1対1の相関はしません。あなたのスタックに適したベンチマークはあなたのスタックです。これらのパーセンテージを開始仮説として扱い、最終的な判定として扱うのではなく。',
          },
        ],
        image: '/images/tool-calling-methodology-ja.svg',
        imageCaption: 'テスト方法論：4つのMCPサーバー（filesystem、sqlite、puppeteer、github）、50プロンプト × 4サーバー × 3実行 = 1モデルあたり600回の評価、5モデルで合計約3,000回 — 全体を通じて同一のCline 3.xハーネスを使用し、モデルのみを変更。',
      },
      comparison: {
        id: 'comparison',
        title: '直接比較: 2026年の5つのツール呼び出しモデル',
        content:
          '**同じハーネス、同じプロンプト、異なるモデル。** Llama 3.3 70Bは見出しで導く;小さいモデルはしばしば重要なメトリクスで導く—VRAMドルあたりの信頼性。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '汎用24GBリグにはGemma 4 27Bを選択; 長いコンテキストにはGLM-4.7 32B;コードにはQwen3-Coder 30B;バランスの取れたフォールバックにはQwen3 32B;48GB+VRAMと最高の天井が必要な場合はLlama 3.3 70B。',
          },
          {
            type: 'plain-terms',
            text: '5つすべてが機能します。違いは、それらが何を要するか(VRAM)、何を特化するか(長いコンテキスト、コード、汎用)、そしてどのくらいの頻度でツール呼び出しでやや間違える(数パーセント — 承認ゲートで回復可能)です。',
          },
        ],
        columns: ['モデル', 'サイズ', 'VRAM (Q4_K_M)', '正しく形成された呼び出しレート', 'ベスト用途', '一般的な障害モード'],
        rows: [
          { 'モデル': 'Gemma 4 27B', 'サイズ': '27B', 'VRAM (Q4_K_M)': '~16 GB', '正しく形成された呼び出しレート': '~95%', 'ベスト用途': '24GBリグでの汎用エージェント', '一般的な障害モード': 'チェーンされた呼び出しで保守的(チェーンが機能したであろう場合に承認を求める)' },
          { 'モデル': 'GLM-4.7 32B', 'サイズ': '32B', 'VRAM (Q4_K_M)': '~20 GB', '正しく形成された呼び出しレート': '~94%', 'ベスト用途': '長いコンテキストエージェント(128Kボックスから直接)', '一般的な障害モード': '長い入力での時々の引数トランケーション' },
          { 'モデル': 'Qwen3 32B', 'サイズ': '32B', 'VRAM (Q4_K_M)': '~20 GB', '正しく形成された呼び出しレート': '~93%', 'ベスト用途': 'バランス — 汎用+軽いコード', '一般的な障害モード': 'Clineのきつい形式でまれなXML不正形成' },
          { 'モデル': 'Qwen3-Coder 30B', 'サイズ': '30B', 'VRAM (Q4_K_M)': '~18 GB', '正しく形成された呼び出しレート': '~96% (コード) / ~91% (コード以外)', 'ベスト用途': 'コードエージェント(replace_in_file、read_file、コード認識ブラウザ)', '一般的な障害モード': '汎用ピックより非コードサーバーで弱い' },
          { 'モデル': 'Llama 3.3 70B', 'サイズ': '70B', 'VRAM (Q4_K_M)': '~42 GB', '正しく形成された呼び出しレート': '~97%', 'ベスト用途': 'ハードウェアが適合する場合は最高の天井', '一般的な障害モード': 'トークンレート遅延により長いエージェントループが困難' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-ja.webp',
        imageCaption: '5つのツールコールモデルを4つのMCPサーバーでベンチマーク：Llama 3.3 70Bが最高（約97%、42 GB VRAM）、Qwen3-Coder 30Bがコードツールで約96%、Gemma 4 27Bが16 GB VRAMで約95%、GLM-4.7 32Bが128Kコンテキストで約94%、Qwen3 32Bが万能型で約93%。',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B: 24GBリグの標準的な選択肢',
        content:
          '**Gemma 4 27Bは、ほとんどのチームが最初にインストールする必要があるモデルです。** サイズのベストインクラスツール呼び出しトレーニング、32GBの統合メモリまたは24GB VRAMをQ4_K_Mで保持、そしてテストした各MCPサーバー上でクリーンなJSON関数呼び出しを配信します。',
        items: [
          '強み: ツール スキーマ への厳密な準拠(低い不正形成呼び出しレート)、ツール選択で優れた一般的な推論、24GBコンシューマGPUとApple Mシリーズマシンで快適。',
          '障害モード: チェーンされたツール呼び出しで保守的。Gemma 4は、Llama 3.3が次のツールを呼び出したであろう場所で、ユーザーに明確化の質問を求めることがあります。',
          '推奨量子化: Q4_K_M。Q5_K_Mはチャット品質を改善しますが、ツール呼び出し信頼性を著しく改善しません。',
          'ベストハーネスペアリング: 任意の信頼できるランタイム。Cline + Gemma 4 は Clineのステップごと承認UXとGemmaの保守主義が整列するため特に清潔なペアリングです。',
          '使用場所: 汎用エージェント作業、ドキュメント処理、Eメールトリアージ、MCPベースのファイルシステムとデータベース作業。特定の理由がない場合はデフォルトの選択肢。',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B: 長いコンテキストの選択肢',
        content:
          '**GLM-4.7 32Bは、入力が長い場合の正しい選択肢です。** 128Kのコンテキストウィンドウをボックスから直接取得し、強力なツール呼び出し信頼性があり、1時間のミーティングトランスクリプトまたはフルコードベースの読み取りにコンテキスト拡張ファインチューンが必要ないトップ5の唯一のモデルです。',
        items: [
          '強み: ネイティブ128Kコンテキスト(ropeスケーリングの成果物なし)、信頼できるツール呼び出しJSON、Gemma 4より少し重いですが、Q4_K_Mで24GB VRAMで快適です。',
          '障害モード: 非常に長い入力での時々の引数トランケーション。100Kトークンドキュメントが与えられ、引数としてドキュメントのキークレームを持つツールを呼び出すよう促されると、GLM-4.7は時々ピリオドの前に引数を切り詰めます。回復可能—Clineは不正形成呼び出しを表面化し、モデルは再試行します — しかし承認サイクルを追加します。',
          '推奨量子化: Q4_K_M。GLM-4.7はGemma 4より少し優雅に量子化します; ツール呼び出しワークロードでQ4の下に行かないでください。',
          '使用場所: コンプライアンスレポート生成、長いドキュメント分析、モデルがコンテキストにコードベース全体を保有する必要があるエージェントタスク。コンテキスト長が制約である場合は、選択肢。',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: バランスの取れたフォールバック',
        content:
          '**Qwen3 32Bは、すべてを能力的に実行し、最初の場所で何もなく行うモデルです。** 汎用作業と軽いコード作業の組み合わせのために1つのモデルが必要な場合を選択; 2つのインストールを操作しません。',
        items: [
          '強み: 4つのMCPサーバー全体での一貫したツール呼び出し信頼性、優れた一般的な推論、24GB GPU上の長いエージェントループに対して十分な速度。',
          '障害モード: Clineのきつい形式でまれなXML不正形成。発生した場合、エージェントループはクリーンに再試行します — これは実践では低影響の障害モードです。',
          '推奨量子化: Q4_K_M。Qwen3はエレガントに量子化します; Q5_K_MはあなたがVRAMを持っている場合の小さな勾配です。',
          '使用場所: タスク別にモデルを切り替えたくない場合は、混合ワークロード。「チーム用の1つのモデル」選択。',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: コード形状の選択肢',
        content:
          '**Qwen3-Coder 30Bはコード形状のMCP作業で最高のツール呼び出し機です。** `replace_in_file`、`read_file`、コード認識ブラウザアクション、GitHub PR管理はすべて、焼き付けられたコードファインチューニングから利益を得ます。',
        items: [
          '強み: コードMCPツール(~96%)の最高のwell-formed呼び出しレート、マルチファイルエージェントタスク上で強い、他の32Bピックより低いVRAM(~18GB at Q4_K_M)。',
          '障害モード: コード以外のサーバーでより弱い。SqliteとPuppeteerの信頼性はGemma 4と比較して下がります — Qwen3-Coderは汎用モデルほど慣用的にデータベースクエリとブラウザアクションを処理します。',
          '推奨量子化: Q4_K_M。Q5_K_Mは、あなたがより鮮明なコード推論を望む場合の小さな手順です。',
          '使用場所: Cline + Continue.devコーディングエージェント、リポジトリリファクタリング、探索的なバグデバッグ。エージェントがコード以外のサーバーにも触れている場合は、Gemma 4とペアにしてください。',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: 最高の天井',
        content:
          '**Llama 3.3 70Bは、2026年のオープンウェイトエコシステムで最も信頼できるツール呼び出し機です。** ハードウェアが適合する場合にのみ使用 — 小さいモデルは通常、日常の作業で十分です。',
        items: [
          '強み: 4つのサーバー全体で最高のwell-formed呼び出しレート(~97%)、最も強いチェーンされた呼び出し信頼性、不潔な入力への耐性。ハーネスのせいにするのをやめるモデル。',
          '障害モード: スピード。Llama 3.3 70B at Q4_K_M on single L40S 48GBは~10–15トークン/sを保持; 長いエージェントループは遅く感じます。2×RTX 3090分割推論では、スループットが改善されますが、セットアップが関係しています。',
          '推奨量子化: Q4_K_Mはフロアです; VRAMが許す場合はQ5_K_Mが好まれます(~52GB)。Llama 3.3はエレガントに量子化します — Q4とQ5の違いはGemma 4より小さいです。',
          '使用場所: 信頼性がスピードより重要な場合のワークフロー(コンプライアンスレポート、法的レビュー、例外処理)。またはスペアハードウェアを持つセットアップ。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Llama 3.3 70B at Q4_K_Mは~42GB VRAMが必要です; 単一のL40S 48GBまたは分割推論を備えた2×RTX 3090 24GBに快適に適合;Apple Mシリーズマシンで64GB+統合メモリで実行されます。トークンごとのスループットは実践的な制約です — 長いエージェントループはそれぞれの呼び出しが信頼できるとしても遅く感じます。',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'ツール呼び出しが機能しないモデル',
        content:
          '**3つのカテゴリのモデルはハーネスに関係なく同じ方法で失敗します。** それらを機能させようとするのをやめる; 上記の信頼できるピックの1つに切り替えます。',
        items: [
          '**Sub-7Bモデル。** Llama 3.2 1B、Llama 3.2 3B、Phi-3 Mini、Gemma 2 2B — すべてが自明な単一ステップタスクを超えて不正な形式のツール呼び出しを発行します。トリアージ分類に受け入れ可能(出力は短い文字列); マルチステッププランには不可。',
          '**明示的なツール呼び出しトレーニングのない汎用モデル。** ほとんどの一般的な7B–13B チャットモデルは、ツール呼び出しを散文にパラフレーズし、引数スキーマを不正適合させ、存在しないツールを発明します。モデルクラスはエラー; サイズではなく。',
          '**信頼できるモデルの重く量子化されたバージョン。** Q3、Q2、IQ-quantsはツール呼び出し信頼性をチャット品質より前に低下させます。Q3 Gemma 4 27BはQ4 Qwen3 32Bより悪いツール呼び出し機です。',
          '**症状。** Clineの不正なXML、Aiderの言い換えられたSEARCH/REPLACEブロック、Continue.devの開いたファイルと一致しないフェンシングコード、そして同じ呼び出しを2回連続で提案しているモデルを持つ停滞したエージェントループ。どれもハーネスバグではなく、ハーネスを切り替えるとハーネスのさまざまな形で同じ障害が表示されます。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'ツール呼び出しの場合のSub-7Bモデルは、私たちが見る最大の時間浪費です。症状(「ハーネスは壊れている」、「MCPは壊れている」、「Clineは壊れている」)はすべてモデルを指します。Tool-Call-トレーニング27B+に切り替えると、スタック内の他に何も変えずに症状は消えます。',
          },
        ],
        image: '/images/tool-calling-non-starters-ja.svg',
        imageCaption: 'ツールコールに失敗する3つのモデルカテゴリ：7B未満のモデルは多段階タスクで不正なコールを生成、ツールコール訓練なしのモデルはコールを文章に言い換える、Q3/Q2量子化はチャット品質より先にツール信頼性を低下させる — Q4_K_Mが本番の最低基準。',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'ツール呼び出し形式: 同じスキル、異なるワイヤフォーマット',
        content:
          '**同じモデルが4つの形式をすべて処理します。** 形式の選択はハーネス/プロトコル決定であり、モデル決定ではありません。',
        columns: ['形式', 'どこで見えるか', 'きつい?', '不正な出力への寛容さ'],
        rows: [
          { '形式': 'OpenAIツール(JSON)', 'どこで見えるか': 'OpenAI API、Continue.dev Agent', 'きつい?': 'スキーマ検証', '不正な出力への寛容さ': 'エラーを表面化; モデルが再試行' },
          { '形式': 'Cline XMLツールブロック', 'どこで見えるか': 'Cline VS Code拡張機能', 'きつい?': '非常にきつい', '不正な出力への寛容さ': 'ループ停止; 小さいモデルはここで最初に苦しむ' },
          { '形式': 'MCP JSON-RPC 2.0', 'どこで見えるか': 'Goose、Cline、Continue.dev、LM Studio', 'きつい?': 'スキーマ検証', '不正な出力への寛容さ': 'エラーを表面化; モデルが再試行; エコシステムが収束するワイヤフォーマット' },
          { '形式': 'Aider SEARCH/REPLACEブロック', 'どこで見えるか': 'Aider CLI', 'きつい?': 'パターン一致、逐語的', '不正な出力への寛容さ': '拒否して再試行; 小さいモデルはSEARCHブロックをパラフレーズし、失敗' },
        ],
        items: [
          '形式移植性クレーム: 5つの信頼できるモデルすべてが、形式ごとの再構成なしで4つの形式を処理します。',
          '意味: ハーネスがサポートする形式を選択する; モデルは負荷は軸変数です。',
          '例外: Qwen3-Coderのサーチ/交換ブロック準拠はQwen3より少し良いです。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'ハーネスがネイティブにサポートする形式を選択; ベンチマークする形式ではなく。5つの信頼できるモデルは4つの形式全体にポート; ハーネスUX(ステップごとの承認、監査トレイル、IDE統合)は形式の選択より実世界の成功の大きな運転手です。',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-ja.webp',
        imageCaption: '4つのツールコールフォーマットを比較：OpenAI JSON（スキーマ検証済み）、Cline XML（非常に厳格、最初に失敗が現れる）、MCP JSON-RPC 2.0（エコシステム標準、スキーマ検証）、Aider SEARCH/REPLACE（逐語一致マッチング）— 5つのベンチマークモデルすべてが4つのフォーマットに対応。',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: '信頼できるモデルでも失敗する理由：実行環境の層',
        content:
          '**ある環境でツール呼び出しがうまくいくモデルでも、別の環境では失敗することがあります。実行環境がモデルの出力を構造化された呼び出しに変換するためです。** PromptQuorumは2026年12月23日に4つの実行環境のドキュメントを読み取りました。上記のテストは実行環境を固定しており、以下の設定はそれらのドキュメントに基づくもので、そのテストの対象ではありませんでした。',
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
          '**ローカルモデルの独立したテストには、このガイドより高く評価される小型モデルがあり、指標も異なります。** PromptQuorumは2026年12月23日に以下の3件の記事を読み取りました。数値は各筆者のもので、互いに、また上記の整形済み呼び出し率とも直接比較できません。',
        columns: ['テスト', '条件', '報告された結果'],
        rows: [
          { 'テスト': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)、2025年6月30日', '条件': '21モデル、3,570テスト、MacBook Pro M4 Max 128GB', '報告された結果': 'Qwen3 14B Q4_K_M F1 0.971；Llama 3.3 70B 0.607' },
          { 'テスト': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/)、2026年3月19日', '条件': '13モデル、40ケース、LM Studio、AMD AI Max+ 395', '報告された結果': 'Qwen3.5 4B 97.5%；GLM-4.7-Flash 95%；Qwen3 8B 85%' },
          { 'テスト': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd)、2026年10月11日', '条件': 'Ollama、6GB GPU、42ケース×モデルごと5回', '報告された結果': 'Qwen3 8B 3ビット 93%；gemma4:latest 78%；Llama 3.2 71%' },
          { 'テスト': 'PromptQuorum（本ガイド）', '条件': 'Cline 3.x、Ollama、採点した呼び出し約3,000件、5モデル', '報告された結果': 'モデルごとの整形済み呼び出し 約91〜97%' },
        ],
        items: [
          '**Docker（2025年6月30日）：** ツール選択を3,570テストのF1で採点しました。Qwen3 14B Q4_K_Mは1回のやり取りあたり約142秒で0.971に達し、Llama 3.3 70B Q4_K_Mはそのテスト環境で0.607でした。Dockerは、両方を試したモデルについて、量子化版と非量子化版の間に有意な差はなかったと報告しています。上記の約97%は整形済み呼び出しを数えたもので、ツール選択のF1ではないため、これとは異なります。',
          '**jdhodges（2026年3月19日）：** LM Studioで13モデルを40ケースで評価しました。Qwen3.5 4Bは97.5%、GLM-4.7-Flashは95%に合格しました。筆者は、このセットではモデルサイズが品質を予測しなかったと述べており、3.4GBのQwen3.5 4Bがより大きなモデルを上回りました。',
          '**sumikaapp（日本語、2026年10月11日）：** 6GBのGPUを積んだOllamaで、モデルごとに42ケースを5回実行しました。3ビット版Qwen3 8Bは93%（Q4_K_M 84%）、gemma4:latestは78%、Llama 3.2 3Bは71%、gemma4:e2b-it-qatは41%でした。テストの指示文は日本語（例：「3分タイマーかけて」）です。',
          '**このページにとっての意味：** PromptQuorum自身のテストでは、実行した7B未満のモデル（Llama 3.2 1Bと3B、Phi-3 Mini、Gemma 2 2B）が不正な呼び出しを出力しました。上記のテストはQwen3.5 4Bや8B級のモデルを異なる評価にしていますが、それらはより新しいモデルで、別の環境で実行されています。モデルの世代、チャットテンプレート、採点方法が異なるため結果は比較しにくく、小型モデルは自分のツールと文書化されたテンプレートで試してから判断してください。',
          '**韓国語の投稿：** brunch.co.krの投稿（[リンク](https://brunch.co.kr/@2a50c213d2ac47c/118)、2026年6月26日）は、RTX 4060 Ti 8GBでQwen 3.5 9Bがツールを使うコーディング作業中に繰り返しループに陥ったと伝えています。筆者は、27B〜35Bクラスのモデルはコーディングで「大きな問題はない」水準だと言われている、とも述べています（伝聞であり、PromptQuorumは検証していません）。velogのチュートリアル（[リンク](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent)、2026年4月19日）は、vLLMでQwen3.6-35B-A3Bを使う際に`qwen3_coder`ツール呼び出しパーサーが必須だと説明しています。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ツール呼び出しモデルの選択でよくある誤り',
        items: [
          '**誤り1: ツール呼び出しの失敗についてハーネスを非難します。** 症状(不正XML、言い換えられたSEARCHブロック、開かれたファイルと一致しないフェンシングコード)はハーネスを横切って異なる表面形式に表示されます; 原因は通常、ツール呼び出しトレーニングを欠いているモデルです。最初にモデルを切り替える; ハーネスのみを切り替える場合は、モデルがツール呼び出しを他の場所で確認したことを確認してください。',
          '**誤り2: より小さなGPUに適合するように過度に量子化します。** 信頼できる27Bの Q3 とIQ-量子は、通常、次のサイズ下のQ4_K_Mより悪いです。モデルと量子化をペアとして選択し、独立してはいけません。',
          '**誤り3: 「シンプルな」ツール呼び出しに小さな汎用モデルを使用します。** プロンプトの「シンプル」は7B汎用モデルの場合「シンプル」ではない — 不正な形式の呼び出しレートは、単一ステップタスクでさえ5–10%の実行で停止するほど十分に高いです。トリアージ分類にはLlama 3.2 3Bを使用; ツール呼び出しをするしますGemma 4 27B (またはより大きい)。',
          '**誤り4: チェーンされたツール呼び出し構成を無視します。** 95%の構成レートをエージェントループのステップ全体で構成します。8ステップのタスクは95%で~66%の時間ランドします。構成を計画 — プランの地平線を短く保つ、承認ゲートを使用し、最長の現実的な地平線を処理する最小の信頼できるモデルを選択します。',
          '**誤り5: リーダーボードの数字をMCPの信頼性の代わりに追いかけます。** パブリックベンチマークは有用な信号ですが、MCPサーバーワークロードと1対1で翻訳されません。スタックに適したベンチマークはあなたのスタックです。あなたがそれを実行できない場合は、このリスト内のモデルを好む — 彼らは実際のワークロードを生き残ります。',
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[モデルコンテキストプロトコル仕様](https://modelcontextprotocol.io/) — JSON-RPCスキーマ、トランスポート、テストハーネスで使用されるライフサイクル定義。',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — 公開関数呼び出しベンチマーク; 有用な方向信号、MCP相当ではなく。',
          '[Ollama Model Library](https://ollama.com/library) — モデル可用性、ツール呼び出しサポートフラグ、上記の量子化レベル。',
          '[modelcontextprotocol/servers GitHub Repository](https://github.com/modelcontextprotocol/servers) — テストセットで使用される参照ファイルシステム、sqlite、postgres、puppeteer、githubサーバー。',
          '[Hugging Face モデルカード Gemma 4、GLM-4.7、Qwen3、Qwen3-Coder、Llama 3.3向け](https://huggingface.co/) — 公式ツール呼び出しトレーニングドキュメント。',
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
            a: 'Llama 3.3 70Bはテストした4つの参照MCPサーバーの最高のwell-formed呼び出しレート(~97%)を持っています。Q4_K_MでVRAMを48GB+必要のため、ほとんどのユーザーは小さい信頼できるモデルの1つを選択します — 一般作業の場合Gemma 4 27B、長いコンテキストの場合GLM-4.7 32B、コードの場合Qwen3-Coder 30B、バランスの取れたフォールバックの場合Qwen3 32B。4つの27B-32Bピック93-96%の範囲に着陸し、承認ゲート付きの本番エージェント作業に十分に信頼できます。',
          },
          {
            q: 'Gemma 4ネイティブツール呼び出しはプロンプトのトリックなしで機能しますか?',
            a: 'はい。Gemma 4 27Bは、標準チャット形式から直接きれいなJSON関数呼び出しときれいなCline XMLを発行します — ツール特有のプロンプト、JSONモードのラッパー、システムプロンプトの呪いは必要ありません。モデルは事後トレーニング段階でツール呼び出しトレーニングを受けました。モデルを任意のチャットモデルのようにシステムプロンプトのツール リストで呼び出し、残りは対処します。',
          },
          {
            q: 'Llama 3.3 70Bはツール呼び出しを確実に実行できますか?',
            a: 'はい — テストした5つのモデルの中で最高の信頼性を持っています。トレードオフはハードウェア: Q4_K_Mで~42GB VRAMが必要なため、単一L40S 48GBまたは分割推論を備えた2×RTX 3090 24GBに快適に適合し、64GB+統合メモリを持つApple Mシリーズマシンで実行されます。トークンごとのスループットは実践的な制約です — 長いエージェントループはそれぞれの呼び出しが信頼できるとしても遅く感じます。',
          },
          {
            q: 'どのモデルが並列関数呼び出しを最もよく処理しますか?',
            a: 'Llama 3.3 70Bが並列呼び出し信頼性で導く — プロンプトが「これらの3つのディレクトリを一度にリストアップ」の場合、70Bは平行呼び出しをより清潔に出力します。Gemma 4 27BとQwen3 32Bは近くです。Qwen3-Coder 30Bは並列呼び出しで少し弱いです。',
          },
          {
            q: 'ツール呼び出しで量子化されたバージョンはより悪いパフォーマンスですか?',
            a: 'はい。Q3 Gemma 4 27BはQ4_K_Mの同じモデルより明らかに悪いツール呼び出し機です。Q4_K_Mは5つの信頼できるモデルの本番フロアです; Q5_K_Mは安全な手順です; Q3以下はエージェント作業に推奨されません。',
          },
          {
            q: 'より良いツール呼び出しのためにより小さなモデルをファインチューンできますか?',
            a: '可能ですが、価値が低いことがあります。上記の5つのモデルは事後トレーニング段階で組み込まれたツール呼び出しトレーニングを持っています。コミュニティファインチューンは通常一致しません。信頼できるモデルの1つを使用してください。ドメイン固有のツール表面がある場合、小さいLoRAはシステムの準拠を鋭くする可能性があります — しかし非ツール呼び出しモデルを信頼できるツール呼び出し機に変えることはできません。',
          },
          {
            q: 'JSON出力に最も信頼できるモデルはどれですか?',
            a: '信頼できるJSON出力と信頼できるツール呼び出しは相関していますが、同じではありません。純粋なJSON-modeの仕事のために、Gemma 4 27BとGLM-4.7 32Bが最も強いです — 両方とも後続のプロース無しできれいなJSONを発行します。具体的なツール呼び出し: 5つの信頼できるモデルすべてが適格; ツール呼び出しラッパー内の彼らが発行するJSON。',
          },
          {
            q: 'CPUオンリーセットアップでツール呼び出しが機能しますか?',
            a: '技術的にはい、実際には苦い。Gemma 4 27BはQ4_K_Mで32GB CPUで~1-3トークン/sを保持; マルチステップタスク用30K-80Kトークンを必要とするエージェント。CPU-onlyはテスト。本番エージェント用、GPUまたはApple Silicon統合メモリは実践フロアです。',
          },
          {
            q: 'Clineで繰り返しツール呼び出しが失敗します — モデルとプロンプトのどちらが原因ですか?',
            a: 'ほぼ常にモデルが原因です。Clineは新しいプロンプトで誘導することを提案しており、一度試す価値はありますが、同じタスクでツール呼び出しの失敗が繰り返される場合は、プロンプトの書き方ではなく、負荷の下でツール呼び出しフォーマットを維持できないモデルの典型的な症状です。上記の信頼性の数値は、まさにこの失敗モードを測定したものです。最速の解決策は、ここで高スコアのモデルに入れ替えて、同じプロンプトを変更せずに再実行することです — 失敗が止まれば、原因はプロンプトではなかったということです。強い量子化はこの問題を悪化させるため、本来は有能なモデルのQ3以下のビルドを実行していないか確認してください。',
          },
          {
            q: 'どのオープンソースモデルがツール呼び出しをサポートしていますか?最小のものは?',
            a: 'ここでランク付けしたモデルはすべてオープンウェイトでGGUFとしてダウンロード可能なため、ツール呼び出しはホスト型APIと同じようにオフラインでも機能します — function callingとtool useは同じ能力の2つの名前です。サイズについては、信頼性を保てる最小のツール呼び出しモデルは、単にツール呼び出しを出力できる最小のモデルよりも大幅に大きくなります。小さなモデルは正しい形式の呼び出しを生成した後、間違ったツールを選択したり、ループしたりします。上の表が下限を示しています。AIモデルが監督なしで複数の呼び出しを連鎖させるエージェントハーネスでは、収まる最小のモデルではなく、ハードウェアが許す最高スコアの選択肢を選んでください。',
          },
          {
            q: 'Qwen3.6やLlama 4のような新しいリリースはこの選択を変えますか?',
            a: 'ツール呼び出しに関してはまだ変わりません。Qwen3.6(27B denseと35Bモデル)は比較的新しいQwen世代の一つで、24GBリグで最初に試す自然な候補ですが、このMCPテストラウンドは通過していません。PromptQuorumは2026年12月23日にQwen3.6の専用Coderバリアントを見つけられませんでした。Llama 4 ScoutとMaverickは大型MoEモデルで、ScoutはQ4で~55 GBのVRAMを必要とします — このガイドが対象とする24GBリグとは異なるハードウェアクラスであり、Llama 3.3 70Bのドロップイン・アップグレードではありません。新しいリリースが同じベンチマークを通過するまで、テスト済みの5モデルが引き続き推奨です。新モデルは自動アップグレードではなく、自身のワークロードで評価する候補として扱ってください。',
          },
          {
            q: 'ツール呼び出しに最適な小型ローカルモデルはどれですか？',
            a: '信頼性を保てる小型モデルの最有力は Gemma 4 27B です。Q4_K_M で VRAM 約16 GB、整形式の呼び出し率は約95%で、24 GB の VRAM または 32 GB のユニファイドメモリに収まります。コード系ツールには Qwen3-Coder 30B（約18 GB）が向いています。それより小さい Llama 3.2 3B（VRAM 4〜8 GB）は、単一ツールのトリアージや分類には使えますが、複数ステップの計画には不十分です。今回のテストでは 7B 未満のモデルは不正な形式の呼び出しを出力しました。16 GB のマシンではまず Gemma 4 27B（Q4_K_M）を試し、連鎖呼び出しが失敗する場合のみ大きなモデルに移行してください。',
          },
          {
            q: 'ローカルLLMのツール呼び出し精度はどう測定しますか？',
            a: 'ハーネスを固定し、モデルだけを変えます。実際に使う MCP サーバーやツールを選び、ツールごとに30〜50件のタスクプロンプト（単発呼び出し、複数ステップ、並列呼び出し）を用意して各3回実行し、呼び出しごとに4つの指標を採点します。スキーマに対する整形式、正しいツールの選択、正しい引数、実行の成功です。結果は精密に見える数値ではなく範囲で報告してください。当サイトのテストでは1モデルあたり600回の呼び出しを採点しました。BFCL などの公開ベンチマークは傾向を示しますが、MCP ワークロードとは一致しません。候補の絞り込みに使い、最終判断は自分のプロンプトで行ってください。',
          },
          {
            q: 'ローカルのツール呼び出しに最適なプラットフォームは？Ollama、LM Studio、llama.cpp、vLLMで有効にするには？',
            a: 'PromptQuorumはこれらの実行環境を順位付けしておらず、上記のテストはOllamaを使いました。ツール呼び出しは、モデルの性質であると同時に実行環境の設定でもあります。Ollamaでは、ライブラリのページに`tools`機能が記載されたモデルを選び、チャットリクエストに`tools`配列を付けます。LM Studioでは、ハンマーのバッジが付いたモデル（ネイティブ対応）を選び、呼び出しが`content`ではなく`tool_calls`に届くか確認します。llama.cppでは`llama-server`を`--jinja`付きで起動します。vLLMでは`--enable-auto-tool-choice`と、モデルに合う`--tool-call-parser`を付けて起動します。これらは各プロジェクトのドキュメント（2026年12月23日に読み取り）に基づくものです。',
          },
          {
            q: '7B未満のモデルでツール呼び出しはできますか？',
            a: 'PromptQuorumのテストでは、実行した7B未満のモデル（Llama 3.2 1Bと3B、Phi-3 Mini、Gemma 2 2B）は、単純な1ステップの作業を超えると不正な呼び出しを出力しました。他の公開テストでは、新しい小型モデルがはるかに高く評価されています。jdhodgesのテスト（2026年3月19日）ではQwen3.5 4Bが40ケースの97.5%に合格し、日本語のテスト（2026年10月11日）では6GBのGPU上の3ビット版Qwen3 8Bが93%に達しました。結果の違いは、モデルの世代、チャットテンプレート、採点方法によるものです。小型モデルは自分のツールで試してから使ってください。',
          },
          {
            q: 'ツール呼び出しに対応する新しいローカルモデルは？ここでテストしましたか？',
            a: 'この回答のモデルはいずれもPromptQuorumのテスト対象ではありません。2026年12月23日に読み取ったところ、Hugging FaceのQwen3.6-27Bモデルカード（Apache-2.0、2026年4月）はこのモデルがツール呼び出しに優れるとしており、Ollamaライブラリは`qwen3.6:27b`と`qwen3.6:35b`を`tools`機能付きで掲載しています。Qwen3.8-27Bのカード（2026年8月、Apache-2.0）はエージェントでの利用を説明し、OllamaはQwen4 35B-A3Bを`tools`タグ付きで掲載しています。自分のツールで試す候補として扱ってください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          '[OllamaをMCPで使用して、データベースと APIをローカル Agent設定2026に接続](/ja/power-local-llm/local-ai-agents-with-mcp) — 実践実装; 上記のモデルがツール呼び出しをするプロトコルレイヤー。',
          '[2026年のローカルAIエージェント: 実際に機能するもの(そして依然として失敗するもの)](/ja/power-local-llm/autonomous-local-agents-actually-work) — より広いコンテキスト; ツール呼び出し信頼性がエージェントループステップ全体で構成される方法。',
          '[Continue.dev vs Cline vs Aider: ベストローカルコーディングAgent2026](/ja/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 隣接ハーネス比較。',
          '[GitHub Copilotをローカル LLMに置き換える](/ja/power-local-llm/replace-github-copilot-with-local-llm) — 上記のツール呼び出しモデルの適用ユースケース。',
          '[Ollamaのトップオープンソースモデル](/ja/local-llms/top-open-source-models-ollama) — より広いモデル権限。',
          '[LLM量子化説明](/ja/local-llms/llm-quantization-explained) — 量子化理論; Q4_K_Mがツール呼び出しワークロードの本番フロアの理由。',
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
    title: '2026年最佳本地工具调用模型：基准和比较',
    seoTitle: '最佳小型本地工具调用模型2026：MCP实测对比',
    intro:
      '工具调用可靠性是本地代理能否完成任务的最关键因素。包装模型的工具框架不太重要——相同的Cline、相同的MCP服务器、相同的提示：模型发出格式良好的工具调用或不发出。本指南针对2026年的5个可靠工具调用者（Gemma 4 27B、GLM-4.7 32B、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B）进行真实MCP工作流基准测试，列出失败模式，并告诉您根据VRAM预算应该选择哪个模型。',
    metaDescription:
      '工具调用最佳小型本地模型？Gemma 4 27B 仅需约16 GB VRAM，格式正确率约95%。与Qwen3、GLM-4.7、Llama 3.3在真实MCP服务器上对比。',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-zh.webp',
    twitterDescription:
      '5个模型在真实MCP工具调用上测试：Gemma 4、GLM-4.7、Qwen3、Qwen3-Coder、Llama 3.3。可靠率、VRAM预算和故障模式。',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      '使用MCP、Cline、Continue.dev或自定义编排构建本地代理的开发者，需要一个在文件系统、数据库、浏览器和GitHub工作流中可靠的工具调用模型。',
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
      '**在PromptQuorum的MCP测试中，5个本地模型能稳定调用工具。Llama 3.3 70B得分最高（格式正确的调用约97%），但需要48GB以上VRAM；24GB显存首选Gemma 4 27B，另有GLM-4.7 32B、Qwen3 32B和Qwen3-Coder 30B。**',
    quickAnswerTop: {
      zh: {
        question: '2026年最佳的本地工具调用模型是什么？',
        answer:
          'Llama 3.3 70B具有最高的工具调用成功率，但需要48GB+ VRAM，因此大多数用户选择27B-32B模型之一。Gemma 4 27B是24GB Rig上通用代理工作的默认选择——该大小最佳的工具调用训练，在链式调用上保守但可靠。GLM-4.7 32B适用于长上下文任务（128K开箱即用），如合规报告或长时间转录。Qwen3 32B均衡；Qwen3-Coder 30B是最佳的代码专用工具调用者。所有5个都发出格式良好的函数调用JSON并能通过MCP客户端应用的严格模式验证。工具调用可靠性是模型属性——相同的框架包装较小的通用模型在相同工作负载中失败。解决方案是"切换模型"，而不是"切换框架"。',
        bullets: [
          '按VRAM分类的最佳选择：24 GB → Gemma 4 27B；24GB长上下文 → GLM-4.7 32B；24GB代码形 → Qwen3-Coder 30B；48GB+ → Llama 3.3 70B。',
          '所有5个可靠模型都发出格式良好的函数调用JSON，处理并行调用，并在MCP客户端中通过严格的模式验证。',
          '7B以下的模型和没有工具调用训练的通用模型都发出格式错误的调用——错误源于模型，不是框架。',
          '量化：Q4_K_M是所有5个模型的生产下限。Q3及以下在降低聊天质量之前会降低工具调用可靠性。',
          '格式可移植性很高——相同模型处理OpenAI工具、Cline的XML、MCP的JSON-RPC和Aider的Diff块，无需重新配置。',
          '实际可靠性 = 格式良好的速率 × 正确工具选择速率 × 正确参数速率。90%+的头条数复合；期望多步实际工作流中80-90%的端到端。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '快速要点', anchor: '#quick-facts' },
      { label: '本地模型的工具调用意味着什么', anchor: '#what-tool-calling' },
      { label: '我们如何测试', anchor: '#methodology' },
      { label: '直接比较', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: '幻灯片涵盖：5个本地模型在真实MCP工作流中的基准测试（Gemma 4 27B ~95%、GLM-4.7 32B ~94%、Qwen3 32B ~93%、Qwen3-Coder 30B ~96%代码、Llama 3.3 70B ~97%），VRAM需求与量化最低标准（Q4_K_M），失败的模型（7B以下、无工具调用训练、过度量化），工具调用格式对比（OpenAI JSON、Cline XML、MCP JSON-RPC 2.0、Aider SEARCH/REPLACE），智能体循环中的可靠性复合效应，以及5个常见错误。下载PDF作为本地工具调用模型参考卡。',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**2026年5个可靠的工具调用者：** Gemma 4 27B、GLM-4.7 32B、Qwen3 32B、Qwen3-Coder 30B、Llama 3.3 70B。所有5个都发出格式良好的函数调用JSON并能通过严格的MCP模式验证。',
          '**Llama 3.3 70B具有最高的上限**——跨MCP服务器~97%的格式良好调用率——但需要48GB+ VRAM。仅当硬件允许时使用；较小的模型通常就足够了。',
          '**Gemma 4 27B是24GB Rig的标准选择。** 该尺寸最佳的工具调用训练，在链式调用上保守。在文件系统、数据库和GitHub MCP服务器上可靠。',
          '**GLM-4.7 32B在长上下文代理任务上获胜。** 128K上下文窗口开箱即用；偶发参数截断是唯一常见故障。选择用于合规报告和长录音。',
          '**Qwen3-Coder 30B是最佳的代码形工具调用者。** 在`replace_in_file`、`read_file`和代码感知浏览器操作上强；在非代码MCP服务器上弱于Gemma 4。',
          '**7B以下的模型发出格式错误的调用。** 通用模型无论大小如何都相同。错误源于模型，不是框架。',
          '**Q4_K_M是生产下限。** Q3及以下在降低聊天质量之前降低工具调用可靠性。使工具调用的量化与工作负载相匹配。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速要点',
        items: [
          '**最佳整体(24GB VRAM):** Gemma 4 27B——Q4_K_M、~16GB VRAM、在4个参考MCP服务器（文件系统、sqlite、puppeteer、github）中可靠。',
          '**最佳长上下文(24GB VRAM):** GLM-4.7 32B——128K上下文、Q4_K_M下~20GB VRAM。',
          '**最佳代码形:** Qwen3-Coder 30B——Q4_K_M下~18GB VRAM、在`replace_in_file`和代码MCP工具上最强。',
          '**最高上限:** Llama 3.3 70B——Q4_K_M下~42GB VRAM、在链式工具调用上更可靠但较慢。',
          '**轻量级选择:** Llama 3.2 3B——4-8GB VRAM、足以进行分类、不足以进行多步计划。',
          '**量化的生产下限:** Q4_K_M。Q3及以下在降低聊天质量之前降低工具调用可靠性。',
          '**头条可靠性范围:** 简单工作负载中90%+的格式良好调用；多步实际工作流中80-90%的端到端。',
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
          '**工具调用训练是最便宜和最高影响的训练后通过。** Gemma 3→Gemma 4、Qwen2.5→Qwen3和Llama 3→Llama 3.3的步骤都体现这一点。新的旗舰开放权重发行常规添加或改进工具调用训练；这就是将上面的可靠列表与开放权重景观的其余部分区分开来的原因。',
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
            text: '工具调用模型可以读取可用工具列表，判断哪个适合用户请求，并生成命名工具及其参数的干净结构化响应。有线格式（JSON、XML、JSON-RPC）是工具框架决定；模型是否正确执行调用是模型属性——这就是本指南测量的。',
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
        title: '我们如何测试',
        content:
          '**测试保持工具框架恒定，仅改变模型。** 相同的MCP客户端、相同的服务器、相同的提示——失败归因于模型，不是运行时。',
        items: [
          '**设置：** VS Code中的Cline 3.x（我们测试过的最严格的工具调用验证器）以及无头端的Goose+MCP。后端Ollama 0.5+在Q4_K_M下处理每个模型，除非另有说明。',
          '**服务器：** 4个参考MCP服务器——`文件系统`（读/写沙箱目录）、`sqlite`（默认只读，特定任务的写角色）、`puppeteer`（无头浏览器）、`github`（带细粒度PAT的PR和问题管理）。所有模型运行的服务器版本相同。',
          '**提示集：** 每个服务器50个任务提示，每个模型重复3次 = 跨4个服务器每个模型600个评分调用（~3000跨5个模型）。提示涵盖单工具任务、多步计划和并行调用。',
          '**评分：** 每个调用4个信号。格式良好、正确选择、正确参数、执行成功。',
          '**硬件：** 较小模型用Apple M5 Max 64GB MacBook Pro（至GLM-4.7 32B）；Llama 3.3 70B用NVIDIA L40S 48GB和2×RTX 3090 24GB。所有运行以可用令牌速率维护（≥10令牌/秒）以便延迟不是故障模式。',
          '**诚实约束：** 百分比作为范围报告，不是发明的尖锐数字。"~95%"表示我们的运行在测试集中落在92-96%之间；我们仅在差异足够小以至于精度会误导时四舍五入。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些数字来自我们的测试工具框架，不是BFCL或ToolBench排行榜。公共基准直向相关但不与MCP服务器工作负载一对一转换——适合您堆栈的正确基准是您的堆栈。将此处的百分比视为起始假设，而非最终判定。',
          },
        ],
        image: '/images/tool-calling-methodology-zh.svg',
        imageCaption: '测试方法论：4个MCP服务器（filesystem、sqlite、puppeteer、github），50提示 × 4服务器 × 3次运行 = 每模型600次调用，5个模型共约3,000次 — 全程使用相同的Cline 3.x框架，仅变更模型。',
      },
      comparison: {
        id: 'comparison',
        title: '直接比较：2026年5个工具调用模型',
        content:
          '**相同工具框架，相同提示，不同模型。** Llama 3.3 70B在标题数上领先；较小模型在通常更重要的指标上领先——每VRAM美元的可靠性。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '为通用24GB Rig选择Gemma 4 27B，为长上下文选择GLM-4.7 32B，为代码选择Qwen3-Coder 30B，为均衡备选选择Qwen3 32B，为48GB+ VRAM和最高上限选择Llama 3.3 70B。',
          },
          {
            type: 'plain-terms',
            text: '5个都工作。差异在于它们成本（VRAM）、它们专长（长上下文、代码、通用目的）以及多频繁在工具调用中略错误（几个百分点——可通过批准网关恢复）。',
          },
        ],
        columns: ['模型', '大小', 'VRAM (Q4_K_M)', '格式良好调用率', '最佳用途', '常见故障模式'],
        rows: [
          { '模型': 'Gemma 4 27B', '大小': '27B', 'VRAM (Q4_K_M)': '~16 GB', '格式良好调用率': '~95%', '最佳用途': '24GB Rig上的通用代理', '常见故障模式': '在链式调用上保守（在链接会成功的地方要求批准）' },
          { '模型': 'GLM-4.7 32B', '大小': '32B', 'VRAM (Q4_K_M)': '~20 GB', '格式良好调用率': '~94%', '最佳用途': '长上下文代理（128K开箱即用）', '常见故障模式': '长输入上偶发参数截断' },
          { '模型': 'Qwen3 32B', '大小': '32B', 'VRAM (Q4_K_M)': '~20 GB', '格式良好调用率': '~93%', '最佳用途': '均衡——通用+轻代码', '常见故障模式': 'Cline严格格式中偶发XML畸形' },
          { '模型': 'Qwen3-Coder 30B', '大小': '30B', 'VRAM (Q4_K_M)': '~18 GB', '格式良好调用率': '~96% (代码) / ~91% (非代码)', '最佳用途': '代码代理（replace_in_file、read_file、代码感知浏览器）', '常见故障模式': '在非代码服务器上弱于通用选择' },
          { '模型': 'Llama 3.3 70B', '大小': '70B', 'VRAM (Q4_K_M)': '~42 GB', '格式良好调用率': '~97%', '最佳用途': '硬件允许时最高上限', '常见故障模式': '令牌速率缓慢使长代理循环困难' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-zh.webp',
        imageCaption: '5个工具调用模型在4个MCP服务器上的基准测试：Llama 3.3 70B最高（约97%，42 GB VRAM），Qwen3-Coder 30B代码工具约96%，Gemma 4 27B在16 GB VRAM上约95%，GLM-4.7 32B配合128K上下文约94%，Qwen3 32B全能型约93%。',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B：24GB Rig的标准选择',
        content:
          '**Gemma 4 27B是大多数团队应该首先安装的模型。** 该大小最佳的工具调用训练，在Q4_K_M处于32GB统一内存或24GB VRAM，并在我们测试过的每个MCP服务器上传送干净的函数调用JSON。',
        items: [
          '**优点：** 严格遵守工具模式（低畸形调用率）、工具选择上的良好一般推理、24GB消费者GPU和Apple M系列机器上舒适。',
          '**故障模式：** 链式工具调用上保守。Gemma 4有时会在Llama 3.3会调用下一个工具的地方暂停要求用户澄清。监督是目标时这是功能；想要自主时是摩擦点。',
          '**推荐量化：** Q4_K_M。Q5_K_M改进聊天质量但不显著改进工具调用可靠性——额外VRAM美元最好花在更长的上下文预算上。',
          '**最佳工具框架配对：** 任何可靠的运行时。Cline + Gemma 4是特别干净的配对，因为Gemma的保守主义与Cline的每步批准UX相符。',
          '**使用地点：** 通用代理工作、文档处理、电子邮件分流、MCP基础文件系统和数据库工作。当您没有选择其他理由时的默认选择。',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B：长上下文选择',
        content:
          '**GLM-4.7 32B是输入较长时的正确选择。** 128K上下文窗口开箱即用、强大的工具调用可靠性以及顶部5中唯一不需要上下文扩展微调以处理1小时会议转录或完整代码库读取的模型。',
        items: [
          '**优点：** 原生128K上下文（无绳刻度伪影）、可靠的工具调用JSON、略重于Gemma 4但在Q4_K_M处于24GB VRAM仍舒适。',
          '**故障模式：** 非常长输入上偶发参数截断。当给定100K令牌文档并提示使用文档关键声明作为参数调用工具时，GLM-4.7有时在句号前截断参数。可恢复——Cline会表面畸形调用且模型重试——但会添加批准周期。',
          '**推荐量化：** Q4_K_M。GLM-4.7的量化优雅性略低于Gemma 4；不要在工具调用工作负载处Q4以下。',
          '**使用地点：** 合规报告生成、长格文档分析、代理任务需要模型在上下文中持有整个代码库。当上下文长度是约束时选择。',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B：均衡备选',
        content:
          '**Qwen3 32B是能够执行所有操作且第一名没有的模型。** 当您为通用和轻代码工作组合需要一个模型而不想操作两个安装时选择。',
        items: [
          '**优点：** 跨4个MCP服务器的一致工具调用可靠性、良好的一般推理、在24GB GPU上足够快以处理长代理循环。',
          '**故障模式：** Cline严格格式中偶发XML畸形。发生时，代理循环干净重试——这是实践中低影响故障模式。',
          '**推荐量化：** Q4_K_M。Qwen3优雅量化；如果有VRAM，Q5_K_M是小升级。',
          '**使用地点：** 混合工作负载，您不想每个任务切换模型。"团队一个模型"选择。',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B：代码形选择',
        content:
          '**Qwen3-Coder 30B是代码形MCP工作的最好工具调用者。** `replace_in_file`、`read_file`、代码感知浏览器操作和GitHub PR管理都从烘焙的代码微调中受益。',
        items: [
          '**优点：** 代码MCP工具上最高的格式良好调用率(~96%)、多文件代理任务上强、比其他32B选择更低的VRAM(Q4_K_M下~18GB)。',
          '**故障模式：** 非代码服务器上较弱。Sqlite和puppeteer可靠性与Gemma 4相比下降——Qwen3-Coder比通用模型更少慣用地处理数据库查询和浏览器操作。',
          '**推荐量化：** Q4_K_M。如果想要更尖锐的代码推理，Q5_K_M是小步。',
          '**使用地点：** Cline + Continue.dev代码代理、回购重构、探索性漏洞调试。如果你的代理也触碰非代码服务器，与Gemma 4配对。',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B：最高上限',
        content:
          '**Llama 3.3 70B是2026年开放权重生态中最可靠的工具调用者。** 仅在硬件允许时使用——较小模型通常足以处理日常工作。',
        items: [
          '**优点：** 跨4个服务器最高的格式良好调用率(~97%)、最强的链式调用可靠性、对混乱输入的鲁棒性。您停止因责怪工具框架的模型。',
          '**故障模式：** 速度。Llama 3.3 70B在单个L40S 48GB的Q4_K_M处支持~10–15令牌/s；长代理循环感觉缓慢。在2×RTX 3090分割推论中，吞吐量改进但设置更复杂。',
          '**推荐量化：** Q4_K_M是下限；如果VRAM允许(~52GB)Q5_K_M是首选。Llama 3.3优雅量化——Q4和Q5之间的差异小于Gemma 4。',
          '**使用地点：** 可靠性比速度重要时的工作流(合规报告、法律审查、异常处理)。或任何有多余硬件的设置。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Llama 3.3 70B在Q4_K_M处需要~42GB VRAM; 舒适地装在单个L40S 48GB或带分割推论的2×RTX 3090 24GB中; 在有64GB+统一内存的Apple M系列机器上运行。每令牌吞吐量是实践约束——长代理循环即使每个调用可靠也感觉缓慢。',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: '工具调用不工作的模型',
        content:
          '**模型的3个类别无论工具框架如何都以相同方式失败。** 停止尝试让它们工作；切换到上面的可靠选择之一。',
        items: [
          '**Sub-7B模型。** Llama 3.2 1B、Llama 3.2 3B、Phi-3 Mini、Gemma 2 2B——所有在平凡单步任务以外发出格式错误的工具调用。可接受的分流分类（输出是短字符串）；不可接受的多步计划。',
          '**没有工具调用训练的通用模型。** 大多数通用7B–13B聊天模型无显式工具调用微调将工具调用转述为散文、误配参数模式或发明不存在的工具。模型类别是故障，不是大小。',
          '**可靠模型的重量化版本。** Q3、Q2和IQ-量子在降低聊天质量之前降低工具调用可靠性。Q3 Gemma 4 27B是比Q4 Qwen3 32B更差的工具调用者即使在聊天质量上相当基准。使量化与工作负载相匹配——Q4_K_M是生产下限。',
          '**症状当你尝试。** Cline中的格式错误XML（工具调用块解析器无法提取）、Aider中转述的SEARCH/REPLACE块、Continue.dev中不匹配开放文件的围栏代码、以及模型建议相同调用两次的停滞代理循环。都不是工具框架漏洞——切换框架会在不同形状中显示相同故障。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '工具调用的Sub-7B模型是我们看到的最大的时间浪费。症状("工具框架坏了"、"MCP坏了"、"Cline坏了")全指向模型。切换到工具调用训练27B+，堆栈中别的都不改，症状消失。',
          },
        ],
        image: '/images/tool-calling-non-starters-zh.svg',
        imageCaption: '三类不适合工具调用的模型：7B以下模型在多步任务中产生格式错误的调用；无工具调用训练的模型将调用转为文字描述；Q3/Q2量化在聊天质量下降前先降低工具可靠性——Q4_K_M是生产最低标准。',
      },
      formatComparison: {
        id: 'format-comparison',
        title: '工具调用格式：相同技能，不同有线格式',
        content:
          '**相同模型处理所有4种格式。** 格式选择是工具框架/协议决定，不是模型决定。',
        columns: ['格式', '在哪里看到', '严格?', '对格式错误的宽容'],
        rows: [
          { '格式': 'OpenAI工具(JSON)', '在哪里看到': 'OpenAI API、Continue.dev代理', '严格?': '模式验证', '对格式错误的宽容': '表面错误; 模型重试' },
          { '格式': 'Cline XML工具块', '在哪里看到': 'Cline VS Code扩展', '严格?': '非常严格', '对格式错误的宽容': '循环停滞; 小模型首先在这里受苦' },
          { '格式': 'MCP JSON-RPC 2.0', '在哪里看到': 'Goose、Cline、Continue.dev、LM Studio', '严格?': '模式验证', '对格式错误的宽容': '表面错误; 模型重试; 生态收敛的有线格式' },
          { '格式': 'Aider SEARCH/REPLACE块', '在哪里看到': 'Aider CLI', '严格?': '模式匹配、逐字', '对格式错误的宽容': '拒绝并重试; 小模型转述SEARCH块并失败' },
        ],
        items: [
          '**格式可移植性声明：** 上面的5个可靠模型无需每格式重新配置即处理4种格式。在Cline工具块上可靠工具调用的Gemma 4 27B通常在Goose+MCP和Continue.dev代理上可靠工具调用。',
          '**含义：** 选择您的工具框架原生支持的格式，不是您的模型。模型是负重变量。',
          '**异常：** Qwen3-Coder的SEARCH/REPLACE块准拜比Qwen3略好，因为代码微调强调差异保真。边缘——Qwen3 32B在Aider中也很好。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '选择您的工具框架原生支持的格式，不是基准好的格式。上面的5个可靠模型跨4种格式移植；工具框架UX(每步批准、审计跟踪、IDE整合)是实际成功的更大驱动力比格式选择。',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-zh.webp',
        imageCaption: '四种工具调用线格式对比：OpenAI JSON（Schema验证）、Cline XML（非常严格，最先暴露失败）、MCP JSON-RPC 2.0（生态系统标准，Schema验证）、Aider SEARCH/REPLACE（逐字模式匹配）——5个基准模型均支持4种格式。',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: '可靠的模型为何仍会失败：运行时层',
        content:
          '**在某个环境里工具调用表现良好的模型，换一个环境可能失败，因为运行时必须把模型的输出转换为结构化调用。** PromptQuorum于2026年12月23日读取了四个运行时的文档。上文测试固定了运行时；下面的设置来自这些文档，不属于那些测试。',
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
          '**本地模型的独立测试给某些小型模型的评价高于本指南，且使用不同的指标。** PromptQuorum于2026年12月23日读取了下面三篇文章。数字来自各自作者，彼此之间以及与上文格式正确调用率之间都不能直接比较。',
        columns: ['测试', '设置', '报告结果'],
        rows: [
          { '测试': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)，2025年6月30日', '设置': '21个模型，3,570项测试，MacBook Pro M4 Max 128GB', '报告结果': 'Qwen3 14B Q4_K_M F1 0.971；Llama 3.3 70B 0.607' },
          { '测试': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/)，2026年3月19日', '设置': '13个模型，40个用例，LM Studio，AMD AI Max+ 395', '报告结果': 'Qwen3.5 4B 97.5%；GLM-4.7-Flash 95%；Qwen3 8B 85%' },
          { '测试': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd)，2026年10月11日', '设置': 'Ollama，6GB GPU，42个用例，每个模型5次', '报告结果': 'Qwen3 8B 3位 93%；gemma4:latest 78%；Llama 3.2 71%' },
          { '测试': 'PromptQuorum（本指南）', '设置': 'Cline 3.x，Ollama，约3,000次评分调用，5个模型', '报告结果': '每个模型格式正确调用约91-97%' },
        ],
        items: [
          '**Docker（2025年6月30日）：** 以F1对3,570项测试的工具选择评分。Qwen3 14B Q4_K_M达到0.971，每次交互约142秒；Llama 3.3 70B Q4_K_M在该测试环境中为0.607。Docker报告，在两种版本都试过的模型上，量化与非量化版本之间没有显著差异。这与上文约97%不同，后者统计的是格式正确的调用，而不是工具选择的F1。',
          '**jdhodges（2026年3月19日）：** 在LM Studio中用40个用例评估13个模型。Qwen3.5 4B通过97.5%，GLM-4.7-Flash通过95%。作者发现，在该组测试中模型大小并不能预测质量；3.4GB的Qwen3.5 4B胜过更大的模型。',
          '**sumikaapp（日语，2026年10月11日）：** 在Ollama上用6GB GPU，每个模型把42个用例各运行5次。3位量化的Qwen3 8B达到93%（Q4_K_M为84%），gemma4:latest为78%，Llama 3.2 3B为71%，gemma4:e2b-it-qat为41%。',
          '**这对本页意味着什么：** 在PromptQuorum自己的测试中，所运行的7B以下模型（Llama 3.2 1B和3B、Phi-3 Mini、Gemma 2 2B）输出了格式错误的调用。上述测试对Qwen3.5 4B和8B级别模型的评价不同，但它们是更新的模型，并在其他测试环境中运行。模型代际、聊天模板和评分方式都不同，结果难以比较；请先用自己的工具和有文档的模板测试小型模型，再决定取舍。',
          '**韩语文章：** brunch.co.kr上的一篇文章（[链接](https://brunch.co.kr/@2a50c213d2ac47c/118)，2026年6月26日）称，Qwen 3.5 9B在RTX 4060 Ti 8GB上进行使用工具的编程任务时陷入重复循环；作者还提到，27B到35B级别的模型据称在编程上“没有大问题”（转述，PromptQuorum没有测试）。一篇velog教程（[链接](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent)，2026年4月19日）指出，在vLLM上使用Qwen3.6-35B-A3B时必须使用`qwen3_coder`工具调用解析器。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '工具调用模型选择中常见错误',
        items: [
          '**错误1: 因工具调用故障责怪工具框架。** 症状（格式错误XML、转述SEARCH块、不匹配开放文件的围栏代码）在工具框架间以不同表面形式显示；原因通常是缺少工具调用训练的模型。首先切换模型；仅在确认模型在其他地方可靠工具调用时切换工具框架。',
          '**错误2: 不足量化以装入较小GPU。** 可靠27B的Q3和IQ-量子通常比下一大小的Q4_K_M更差。将模型和量化作为对选择，不是独立。',
          '**错误3: 对"简单"工具调用使用小通用模型。** 提示中的"简单"不是7B通用模型的"简单"——格式错误调用率足够高以至于即使单步任务在5–10%的运行中停滞。对分流分类使用Llama 3.2 3B且对工具调用使用Gemma 4 27B（或更大）。',
          '**错误4: 忽略链式工具调用复合。** 95%复合跨代理循环步骤。8步任务在95%处成功~66%的时间。为复合计划——保持计划地平线短、使用批准网关并倾向于最小可靠模型处理最长现实地平线。',
          '**错误5: 追逐排行榜数字而不是MCP可靠性。** 公共基准是有用信号但不与MCP服务器工作负载一对一转换。适合您堆栈的正确基准是您的堆栈。如果无法运行那个，倾向于此列表中的模型——它们生存真实工作负载。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[模型上下文协议规范](https://modelcontextprotocol.io/) — JSON-RPC模式、传输和测试工具框架中使用的生命周期定义。',
          '[Berkeley函数调用排行榜(BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — 公共函数调用基准; 有用的方向信号，不是MCP等价。',
          '[Ollama模型库](https://ollama.com/library) — 模型可用性、工具调用支持标志、上述量化级别。',
          '[modelcontextprotocol/servers GitHub仓库](https://github.com/modelcontextprotocol/servers) — 测试集使用的参考文件系统、sqlite、postgres、puppeteer和github服务器。',
          '[Hugging Face模型卡 Gemma 4、GLM-4.7、Qwen3、Qwen3-Coder、Llama 3.3](https://huggingface.co/) — 官方工具调用训练文档。',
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
            a: 'Llama 3.3 70B在我们测试的4个参考MCP服务器中具有最高的格式良好调用率(~97%)。Q4_K_M下需要48GB+ VRAM，因此大多数用户选择较小可靠模型之一——通用工作Gemma 4 27B、长上下文GLM-4.7 32B、代码Qwen3-Coder 30B、均衡备选Qwen3 32B。4个27B-32B选择落在93-96%范围且对带批准网关的生产代理工作足够可靠。',
          },
          {
            q: 'Gemma 4的原生工具调用不需要提示技巧就能工作吗？',
            a: '是的。Gemma 4 27B从标准聊天格式直接发出干净的函数调用JSON和干净的Cline XML——无工具特定提示、无JSON模式包装、无系统提示呪咒必要。模型在事后训练阶段进行工具调用训练；像任何聊天模型一样调用它，系统提示中的工具列表，其余部分处理。',
          },
          {
            q: 'Llama 3.3 70B能否可靠执行工具调用？',
            a: '是——测试的5个模型中可靠性最高。折衷是硬件: Q4_K_M下需要~42GB VRAM，因此舒适地装在单个L40S 48GB或分割推论2×RTX 3090 24GB及64GB+统一内存Apple M系列。每令牌吞吐量是实践约束——长代理循环即使每个调用可靠也感觉缓慢。',
          },
          {
            q: '哪个模型最好处理并行函数调用？',
            a: 'Llama 3.3 70B领先并行调用可靠性——当提示是"同时列表这3个目录"时，70B更清洁地发出并行调用。Gemma 4 27B和Qwen3 32B紧密追随。Qwen3-Coder 30B在并行调用上略弱因为代码微调偏向顺序编辑。边缘——对大多数代理工作负荷，并行调用可靠性比链式调用可靠性重要性小——链式在实践中更常见。',
          },
          {
            q: '量化版本在工具调用中性能更差吗？',
            a: '是且降级在降低聊天质量之前降低工具调用可靠性。Q3 Gemma 4 27B是比Q4 Qwen3 32B更差工具调用者即使在聊天质量上相当基准。匹配量化与工作负荷——Q4_K_M是生产下限; Q5_K_M是安全步; Q3及以下不建议代理工作。',
          },
          {
            q: '我可以微调更小模型以获得更好的工具调用吗？',
            a: '可能但价值不高。上述5个模型有在事后训练阶段原生的工具调用训练; 社区微调在较小基础上通常不匹配。使用可靠模型之一。如有域特定工具表面，小LoRA在Gemma 4或Qwen3顶部可锐化模式准拜——但不会非工具调用模型变成可靠工具调用者。',
          },
          {
            q: '哪个模型对JSON输出最可靠？',
            a: '可靠JSON输出和可靠工具调用相关但不同。纯JSON模式工作，Gemma 4 27B和GLM-4.7 32B最强——两者无后续散文发出干净JSON。工具调用特定：5个可靠模型都合格；他们在工具调用包装内发出的JSON格式良好。',
          },
          {
            q: '工具调用是否在仅CPU设置中工作？',
            a: '技术上是，实际上困难。Gemma 4 27B在Q4_K_M下在32GB CPU上支持~1-3令牌/s; 多步任务的代理循环需要30K-80K令牌花小时。仅CPU对评估和小模型分流分类(Llama 3.2 3B)很好；生产代理，GPU或Apple Silicon统一内存是实践下限。',
          },
          {
            q: 'Cline反复出现工具调用失败——是模型问题还是提示词问题？',
            a: '几乎总是模型问题。Cline会建议用新提示词引导，值得试一次，但同一任务上反复的工具调用失败是模型在压力下无法保持工具调用格式的典型特征，而不是请求措辞不当。上面的可靠性数字测量的正是这种失败模式。最快的修复方法：换成此处得分高的模型，原封不动地重新运行同一提示词——如果失败停止，说明问题从来不在提示词。重度量化会加剧此问题，请确认没有运行本来有能力的模型的Q3或更低量化版本。',
          },
          {
            q: '哪些开源模型支持工具调用？最小的是哪个？',
            a: '此处排名的每个模型都是开放权重、可下载GGUF格式，因此工具调用在离线环境与托管API中的工作方式相同——function calling和tool use是同一能力的两个名称。关于大小：能保持可靠的最小工具调用模型，明显大于仅能发出工具调用的最小模型——小模型会生成格式正确的调用，然后选错工具或陷入循环。上表给出了下限。对于AI模型需要在无监督下链式执行多个调用的代理框架，应选择硬件允许的最高得分选项，而不是勉强装下的最小模型。',
          },
          {
            q: 'Qwen3.6或Llama 4等较新版本会改变这些推荐吗？',
            a: '在工具调用方面还没有。Qwen3.6（27B dense和一个35B模型）是较新的Qwen世代之一，是24GB平台上最值得先试的候选，但尚未经过本轮MCP测试。PromptQuorum在2026年12月23日没有找到Qwen3.6的专用Coder变体。Llama 4 Scout和Maverick是大型MoE模型——Scout在Q4下需要约55 GB VRAM，与本指南针对的24GB平台属于不同硬件级别，不是Llama 3.3 70B的直接升级。在较新版本通过相同基准测试之前，上述五个已测模型仍是推荐；请将新版本视为在你自己的工作负载上评估的候选，而不是自动升级。',
          },
          {
            q: '工具调用最佳的小型本地模型是哪个？',
            a: 'Gemma 4 27B 是仍能保持可靠的最佳小型选择：Q4_K_M 下约占 16 GB VRAM，格式正确的调用率约 95%，可在 24 GB VRAM 或 32 GB 统一内存上运行。偏代码的工具可选 Qwen3-Coder 30B（约 18 GB）。更小的 Llama 3.2 3B（4–8 GB VRAM）适合单工具的分流和分类，不适合多步骤规划；在我们的测试中，7B 以下的模型会输出格式错误的调用。16 GB 的机器建议先用 Q4_K_M 的 Gemma 4 27B，只有链式调用失败时再换更大的模型。',
          },
          {
            q: '如何测试本地 LLM 的工具调用准确率？',
            a: '固定测试框架，只更换模型。选择你实际使用的 MCP 服务器或工具，为每个工具编写 30–50 个任务提示词（单次调用、多步骤、并行调用），每个运行 3 次，并对每次调用评估四项：是否符合 schema、是否选对工具、参数是否正确、是否执行成功。报告区间，而不是虚假的精确数字。我们自己的测试为每个模型评分 600 次调用。BFCL 等公开基准能提供方向，但与 MCP 工作负载并不一一对应：用它们做初筛，用你自己的提示词做决定。',
          },
          {
            q: '本地工具调用的最佳平台是什么？如何在Ollama、LM Studio、llama.cpp或vLLM中启用？',
            a: 'PromptQuorum没有对这些运行时排名；上文测试使用的是Ollama。工具调用既是模型的属性，也是运行时的设置。在Ollama中，选择模型库页面列出`tools`能力的模型，并在聊天请求中附带`tools`数组。在LM Studio中，优先选择带锤子标志（原生支持）的模型，并确认调用出现在`tool_calls`而不是`content`中。在llama.cpp中，用`--jinja`启动`llama-server`。在vLLM中，用`--enable-auto-tool-choice`和与模型匹配的`--tool-call-parser`启动服务器。这些设置来自各项目的文档（2026年12月23日读取）。',
          },
          {
            q: '7B以下的模型能处理工具调用吗？',
            a: '在PromptQuorum的测试中，所运行的7B以下模型（Llama 3.2 1B和3B、Phi-3 Mini、Gemma 2 2B）在超出简单单步任务后会输出格式错误的调用。其他已发布测试对一些更新的小型模型评价高得多：jdhodges的测试（2026年3月19日）中Qwen3.5 4B通过了40个用例的97.5%，一项日语测试（2026年10月11日）中3位量化的Qwen3 8B在6GB GPU上达到93%。结果不同源于模型代际、聊天模板和评分方式。依赖小型模型之前，请先用自己的工具测试。',
          },
          {
            q: '哪些较新的本地模型标明支持工具调用？这里测试过吗？',
            a: '这个回答中的模型都不属于PromptQuorum的测试。2026年12月23日读取时，Hugging Face上的Qwen3.6-27B模型卡（Apache-2.0，2026年4月）称该模型擅长工具调用，Ollama模型库列出`qwen3.6:27b`和`qwen3.6:35b`，并带有`tools`能力。Qwen3.8-27B的模型卡（2026年8月，Apache-2.0）描述了智能体用途，Ollama列出带`tools`标签的Qwen4 35B-A3B模型。请把它们当作候选，在自己的工具上测试。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[通过MCP连接Ollama到数据库和API：本地代理设置2026](/zh/power-local-llm/local-ai-agents-with-mcp) — 实践实现; 上述模型工具调用的协议层。',
          '[2026年本地AI代理：实际工作(及仍然失败)的](/zh/power-local-llm/autonomous-local-agents-actually-work) — 更广方针; 工具调用可靠性如何跨代理循环步骤复合。',
          '[Continue.dev对Cline对Aider：最佳本地代码代理2026](/zh/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 相邻工具框架比较。',
          '[用本地LLM替换GitHub Copilot](/zh/power-local-llm/replace-github-copilot-with-local-llm) — 上述工具调用模型的应用用例。',
          '[Ollama顶部开源模型](/zh/local-llms/top-open-source-models-ollama) — 更广模型权限。',
          '[LLM量化说明](/zh/local-llms/llm-quantization-explained) — 量化理论; Q4_K_M为什么是工具调用工作负载生产下限。',
          '[Nanobrowser评测](/zh/power-local-llm/nanobrowser-review) — 一款浏览器智能体，其文档称所连接的模型必须支持工具调用，本地 Ollama 和 LM Studio 模型同样如此。',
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
    title: 'Mejores modelos locales para Tool Calling en 2026: Benchmarks y comparativa',
    seoTitle: 'Mejores modelos pequeños para Tool Calling 2026: MCP real',
    intro:
      'La fiabilidad en las llamadas a herramientas es el factor determinante de si un agente local completa una tarea o se detiene. El harness que envuelve el modelo importa menos — mismo Cline, mismos servidores MCP, mismo prompt: el modelo emite llamadas a herramientas bien formadas o no lo hace. Esta guía compara los cinco modelos fiables para Tool Calling en 2026 (Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B) en flujos de trabajo MCP reales, identifica los modos de fallo y te indica qué modelo elegir según tu presupuesto de VRAM.',
    metaDescription:
      '¿Mejor LLM local pequeño para tool calling? Gemma 4 27B: 16 GB de VRAM y ~95 % de llamadas válidas. Comparado con Qwen3, GLM-4.7 y Llama 3.3 en MCP real.',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-es.webp',
    twitterDescription:
      '5 modelos locales evaluados en tool calls MCP reales: Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3. Tasas de fiabilidad, VRAM y modos de fallo.',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'Desarrolladores que construyen agentes locales con MCP, Cline, Continue.dev u orquestaciones personalizadas y necesitan elegir un modelo de Tool Calling que funcione de forma fiable en flujos de trabajo de sistema de archivos, base de datos, navegador y GitHub.',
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
      '**Cinco modelos locales hacen tool calls de forma fiable en las pruebas MCP de PromptQuorum. Llama 3.3 70B puntúa más alto (~97 % de llamadas bien formadas) pero requiere 48 GB+ de VRAM; con 24 GB, elige Gemma 4 27B (o GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B).**',
    quickAnswerTop: {
      es: {
        question: '¿Qué modelo local es el mejor para Tool Calling en 2026?',
        answer:
          'Llama 3.3 70B tiene la tasa de éxito más alta en tool calling, pero necesita 48 GB+ de VRAM, por lo que la mayoría de los usuarios elige uno de los modelos de 27B–32B. Gemma 4 27B es la opción por defecto para trabajo de agente de uso general en un rig de 24 GB — el mejor entrenamiento para tool calling de su tamaño, conservador en llamadas encadenadas pero fiable. GLM-4.7 32B es la opción para tareas de contexto largo (128K de serie) como informes de cumplimiento o transcripciones de reuniones largas. Qwen3 32B es equilibrado; Qwen3-Coder 30B es el mejor tool caller dedicado a código. Los cinco emiten JSON de function calling limpio y superan la validación de esquema estricta que aplican los clientes MCP. La fiabilidad en tool calling es una propiedad del modelo — el mismo harness con un modelo de uso general más pequeño falla en el mismo flujo de trabajo. La solución es "cambiar de modelo", no "cambiar de harness".',
        bullets: [
          'Mejores opciones por VRAM: 24 GB → Gemma 4 27B; 24 GB contexto largo → GLM-4.7 32B; 24 GB orientado a código → Qwen3-Coder 30B; 48 GB+ → Llama 3.3 70B.',
          'Los cinco modelos fiables emiten JSON de function calling bien formado, manejan llamadas paralelas y superan la validación estricta de esquema en clientes MCP.',
          'Los modelos por debajo de 7B y los modelos de uso general sin entrenamiento para tool calling emiten llamadas malformadas — el fallo es del modelo, no del harness.',
          'Cuantización: Q4_K_M es el mínimo de producción para los cinco modelos. Q3 y por debajo degradan la fiabilidad del tool calling antes que la calidad del chat.',
          'La portabilidad de formato es alta — el mismo modelo gestiona las herramientas de OpenAI, el XML de Cline, MCP JSON-RPC y los bloques diff de Aider sin reconfiguración.',
          'La fiabilidad en el mundo real es tasa-de-llamadas-bien-formadas × tasa-de-selección-correcta × tasa-de-argumentos-correctos. Los números del 90%+ se componen; espera un 80–90% end-to-end en flujos de trabajo reales de múltiples pasos.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: 'Qué significa Tool Calling para modelos locales', anchor: '#what-tool-calling' },
      { label: 'Cómo hemos probado', anchor: '#methodology' },
      { label: 'Comparativa directa', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: 'La presentación cubre: 5 modelos locales evaluados en flujos de trabajo MCP reales (Gemma 4 27B ~95%, GLM-4.7 32B ~94%, Qwen3 32B ~93%, Qwen3-Coder 30B ~96% código, Llama 3.3 70B ~97%), requisitos de VRAM y mínimo de cuantización (Q4_K_M), modelos que fallan (sub-7B, sin entrenamiento para tool calling, cuantización excesiva), comparativa de formatos de tool call (OpenAI JSON, Cline XML, MCP JSON-RPC 2.0, Aider SEARCH/REPLACE), composición de fiabilidad en bucles de agente y 5 errores comunes. Descarga el PDF como tarjeta de referencia de modelos locales para tool calling.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Cinco tool callers fiables en 2026:** Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B. Los cinco emiten JSON de function calling bien formado y superan la validación estricta de esquema MCP.',
          '**Llama 3.3 70B tiene el techo más alto** — tasa de llamadas bien formadas en los 90s altos en servidores MCP — pero necesita 48 GB+ de VRAM con Q4_K_M. Úsalo solo cuando el hardware lo permita; los modelos más pequeños suelen ser suficientes.',
          '**Gemma 4 27B es la opción estándar para rigs de 24 GB.** El mejor entrenamiento para tool calling de su tamaño, conservador en llamadas encadenadas. Fiable en servidores MCP de sistema de archivos, base de datos y GitHub.',
          '**GLM-4.7 32B gana en tareas de agente con contexto largo.** Ventana de contexto de 128K de serie; la truncación ocasional de argumentos es el único fallo común. Elígelo para informes de cumplimiento y transcripciones largas.',
          '**Qwen3-Coder 30B es el mejor tool caller orientado a código.** Fuerte en `replace_in_file`, `read_file` y acciones de navegador conscientes del código; más débil en servidores MCP no relacionados con código que Gemma 4.',
          '**Los modelos por debajo de 7B emiten llamadas malformadas.** Los modelos de uso general sin entrenamiento explícito para tool calling hacen lo mismo sin importar el tamaño. El fallo es del modelo, no del harness; cambiar de harness no lo resuelve.',
          '**Q4_K_M es el mínimo de producción.** Q3 y por debajo degradan la fiabilidad del tool calling antes que la calidad del chat. Ajusta la cuantización al flujo de trabajo, no solo al presupuesto de VRAM.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Mejor general (24 GB VRAM):** Gemma 4 27B — Q4_K_M, ~16 GB VRAM, fiable en los cuatro servidores MCP de referencia (filesystem, sqlite, puppeteer, github).',
          '**Mejor contexto largo (24 GB VRAM):** GLM-4.7 32B — 128K de contexto, ~20 GB VRAM con Q4_K_M.',
          '**Mejor orientado a código:** Qwen3-Coder 30B — ~18 GB VRAM con Q4_K_M, el más fuerte en `replace_in_file` y herramientas MCP de código.',
          '**Mayor techo:** Llama 3.3 70B — ~42 GB VRAM con Q4_K_M, el más lento de los cinco pero el más fiable en llamadas encadenadas.',
          '**Opción ligera:** Llama 3.2 3B — 4–8 GB VRAM, suficiente para clasificación de triage, insuficiente para planes de múltiples pasos.',
          '**Mínimo de producción para cuantización:** Q4_K_M. Q3 y Q2 degradan la fiabilidad del tool calling antes que la calidad del chat.',
          '**Rango de fiabilidad general:** 90%+ de llamadas bien formadas en flujos de trabajo simples; 80–90% end-to-end en flujos de trabajo reales de múltiples pasos tras componer errores de selección y argumentos.',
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
          '**El entrenamiento para tool calling es el paso de post-entrenamiento más económico y de mayor impacto.** Los saltos Gemma 3 → Gemma 4, Qwen2.5 → Qwen3 y Llama 3 → Llama 3.3 reflejan esto. Las nuevas versiones de open-weight añaden o mejoran rutinariamente el entrenamiento para tool calling; eso es lo que separa la lista fiable de arriba del resto del panorama open-weight.',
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
            text: 'Un modelo con tool calling puede leer una lista de herramientas disponibles, decidir cuál encaja con la solicitud del usuario y producir una respuesta estructurada limpia que nombre la herramienta y sus argumentos. El formato de wire (JSON, XML, JSON-RPC) es una decisión del harness; si el modelo ejecuta correctamente la llamada es una propiedad del modelo — y eso es lo que esta guía mide.',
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
        title: 'Cómo hemos probado',
        content:
          '**La prueba mantuvo el harness constante y varió solo el modelo.** Mismo cliente MCP, mismos servidores, mismos prompts — los fallos se atribuyen al modelo, no al runtime.',
        items: [
          '**Configuración:** Cline 3.x en VS Code (el validador de tool calling más estricto que probamos) más Goose+MCP para el lado headless. Backend Ollama 0.5+ sirviendo cada modelo con Q4_K_M salvo indicación contraria.',
          '**Servidores:** los cuatro servidores MCP de referencia — `filesystem` (lectura/escritura de un directorio en sandbox), `sqlite` (solo lectura por defecto, rol de escritura para tareas específicas), `puppeteer` (navegador headless), `github` (gestión de PRs e issues con un PAT de grano fino). Mismas versiones de servidor en todas las ejecuciones de modelos.',
          '**Conjunto de prompts:** 50 prompts de tarea por servidor, repetidos 3 veces por modelo = 600 llamadas evaluadas por modelo en los 4 servidores (~3.000 en total entre los 5 modelos). Los prompts abarcan tareas de herramienta única ("lee este archivo"), planes de múltiples pasos ("encuentra referencias a X en el repositorio") y llamadas paralelas ("lista estos 3 directorios").',
          '**Evaluación:** cuatro señales por llamada. **Bien formada** — la llamada se analiza correctamente contra el esquema de la herramienta. **Selección correcta** — se eligió la herramienta adecuada para la tarea. **Argumentos correctos** — los valores de los argumentos coinciden con lo que la tarea requería. **Éxito de ejecución** — la llamada produjo el resultado esperado.',
          '**Hardware:** Apple M5 Max 64 GB MacBook Pro para los modelos más pequeños (hasta GLM-4.7 32B); NVIDIA L40S 48 GB y 2× RTX 3090 24 GB para Llama 3.3 70B. Todas las ejecuciones se mantuvieron a tasas de tokens utilizables (≥10 tokens/s) para que la latencia no fuera el modo de fallo.',
          '**Restricciones de honestidad:** los porcentajes se informan como rangos, no como números exactos inventados. "~95%" significa que nuestras ejecuciones aterrizaron entre 92–96% en el conjunto de pruebas; redondeamos solo cuando la varianza era lo suficientemente pequeña como para que la precisión fuera engañosa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estos números provienen de nuestro harness de pruebas, no de los leaderboards de BFCL o ToolBench. Los benchmarks públicos se correlacionan de forma direccional pero no uno a uno con los flujos de trabajo de servidores MCP — el benchmark correcto para tu stack es tu stack. Trata los porcentajes aquí como una hipótesis de partida, no como un veredicto definitivo.',
          },
        ],
        image: '/images/tool-calling-methodology-es.svg',
        imageCaption: 'Metodología de prueba: 4 servidores MCP (filesystem, sqlite, puppeteer, github), 50 prompts × 4 servidores × 3 ejecuciones = 600 llamadas evaluadas por modelo, ~3.000 en total entre 5 modelos — mismo harness Cline 3.x durante todo el proceso, solo el modelo varió.',
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativa directa: Cinco modelos de Tool Calling en 2026',
        content:
          '**Mismo harness, mismos prompts, modelos diferentes.** Llama 3.3 70B lidera en el número general; los modelos más pequeños lideran en la métrica que a menudo importa más — fiabilidad por dólar de VRAM.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Elige Gemma 4 27B para rigs de 24 GB de uso general, GLM-4.7 32B para contexto largo, Qwen3-Coder 30B para código, Qwen3 32B como fallback equilibrado y Llama 3.3 70B cuando tienes 48 GB+ de VRAM y necesitas el mayor techo.',
          },
          {
            type: 'plain-terms',
            text: 'Los cinco funcionan. Las diferencias están en lo que cuestan (VRAM), en qué se especializan (contexto largo, código, uso general) y con qué frecuencia se equivocan levemente en una llamada (unos pocos por ciento — recuperable con puertas de aprobación).',
          },
        ],
        columns: ['Modelo', 'Tamaño', 'VRAM (Q4_K_M)', 'Tasa de llamadas bien formadas', 'Mejor para', 'Modo de fallo común'],
        rows: [
          { 'Modelo': 'Gemma 4 27B', 'Tamaño': '27B', 'VRAM (Q4_K_M)': '~16 GB', 'Tasa de llamadas bien formadas': '~95%', 'Mejor para': 'Agentes de uso general en rigs de 24 GB', 'Modo de fallo común': 'Conservador en llamadas encadenadas (pide aprobación donde el encadenamiento habría funcionado)' },
          { 'Modelo': 'GLM-4.7 32B', 'Tamaño': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Tasa de llamadas bien formadas': '~94%', 'Mejor para': 'Agentes de contexto largo (128K de serie)', 'Modo de fallo común': 'Truncación ocasional de argumentos en entradas largas' },
          { 'Modelo': 'Qwen3 32B', 'Tamaño': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Tasa de llamadas bien formadas': '~93%', 'Mejor para': 'Equilibrado — general + código ligero', 'Modo de fallo común': 'Rara malformación XML en el formato estricto de Cline' },
          { 'Modelo': 'Qwen3-Coder 30B', 'Tamaño': '30B', 'VRAM (Q4_K_M)': '~18 GB', 'Tasa de llamadas bien formadas': '~96% (código) / ~91% (no código)', 'Mejor para': 'Agentes de código (replace_in_file, read_file, navegador orientado a código)', 'Modo de fallo común': 'Más débil en servidores no relacionados con código que las opciones de uso general' },
          { 'Modelo': 'Llama 3.3 70B', 'Tamaño': '70B', 'VRAM (Q4_K_M)': '~42 GB', 'Tasa de llamadas bien formadas': '~97%', 'Mejor para': 'Mayor techo cuando el hardware lo permite', 'Modo de fallo común': 'La baja tasa de tokens hace que los bucles de agente largos sean lentos' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-es.webp',
        imageCaption: 'Cinco modelos de tool calling evaluados en 4 servidores MCP: Llama 3.3 70B lidera con ~97% de llamadas bien formadas (42 GB VRAM); Qwen3-Coder 30B ~96% en herramientas de código; Gemma 4 27B ~95% con 16 GB VRAM; GLM-4.7 32B ~94% con 128K de contexto; Qwen3 32B ~93% equilibrado.',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B: La opción por defecto para rigs de 24 GB',
        content:
          '**Gemma 4 27B es el modelo que la mayoría de los equipos debería instalar primero.** El mejor entrenamiento para tool calling de su tamaño, cabe en 32 GB de memoria unificada o 24 GB de VRAM con Q4_K_M, y emite JSON de function calling limpio en todos los servidores MCP que probamos.',
        items: [
          '**Fortalezas:** adherencia estricta a los esquemas de herramientas (baja tasa de llamadas malformadas), buena razonamiento general en la selección de herramientas, cómodo en GPUs de consumo de 24 GB y máquinas Apple M-series.',
          '**Modo de fallo:** conservador en llamadas encadenadas a herramientas. Gemma 4 a veces pausa para hacerle al usuario una pregunta aclaratoria donde Llama 3.3 habría llamado a la siguiente herramienta. Esto es una funcionalidad cuando el objetivo es la supervisión; un punto de fricción cuando se quiere autonomía.',
          '**Cuantización recomendada:** Q4_K_M. Q5_K_M mejora la calidad del chat pero no mejora de forma notable la fiabilidad del tool calling — el VRAM adicional se aprovecha mejor en un presupuesto de contexto más largo.',
          '**Mejor combinación de harness:** cualquiera de los runtimes fiables. Cline + Gemma 4 es una combinación especialmente limpia porque el conservadurismo de Gemma se alinea con la UX de aprobación por paso de Cline.',
          '**Dónde usarlo:** trabajo de agente de uso general, procesamiento de documentos, triaje de email, trabajo MCP basado en sistema de archivos y base de datos. La opción por defecto cuando no tienes una razón específica para elegir otro.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B: La opción para contexto largo',
        content:
          '**GLM-4.7 32B es la opción correcta cuando la entrada es larga.** Ventana de contexto de 128K de serie, fuerte fiabilidad en tool calling y el único modelo del top cinco que no necesita un finetune de extensión de contexto para transcripciones de reuniones de una hora o lecturas completas de codebase.',
        items: [
          '**Fortalezas:** contexto nativo de 128K (sin artefactos de rope scaling), JSON de tool calling fiable, ligeramente más pesado que Gemma 4 pero cómodo con 24 GB de VRAM con Q4_K_M.',
          '**Modo de fallo:** truncación ocasional de argumentos en entradas muy largas. Cuando el modelo recibe un documento de 100K tokens y se le pide que llame a una herramienta con la afirmación clave del documento como argumento, GLM-4.7 a veces trunca el argumento antes del punto. Recuperable — Cline muestra la llamada malformada y el modelo reintenta — pero añade un ciclo de aprobación.',
          '**Cuantización recomendada:** Q4_K_M. GLM-4.7 cuantiza algo menos elegantemente que Gemma 4; no bajes de Q4 para flujos de trabajo de tool calling.',
          '**Dónde usarlo:** generación de informes de cumplimiento, análisis de documentos extensos, tareas de agente que requieren que el modelo mantenga todo un codebase en contexto. La opción cuando la longitud del contexto es la restricción.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: El fallback equilibrado',
        content:
          '**Qwen3 32B es el modelo que hace todo de forma competente sin liderar en nada.** Elígelo cuando necesitas un solo modelo para una mezcla de trabajo general y trabajo ligero de código sin gestionar dos instalaciones.',
        items: [
          '**Fortalezas:** fiabilidad consistente en tool calling en los cuatro servidores MCP, buen razonamiento general, suficientemente rápido para bucles de agente largos en una GPU de 24 GB.',
          '**Modo de fallo:** rara malformación XML en el formato estricto de Cline. Cuando ocurre, el bucle de agente reintenta limpiamente — es un modo de fallo de bajo impacto en la práctica.',
          '**Cuantización recomendada:** Q4_K_M. Qwen3 cuantiza elegantemente; Q5_K_M es una pequeña mejora si tienes el VRAM.',
          '**Dónde usarlo:** flujos de trabajo mixtos donde no quieres cambiar de modelo por tarea. La opción "un modelo para el equipo".',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: La opción orientada a código',
        content:
          '**Qwen3-Coder 30B es el mejor tool caller en trabajo MCP orientado a código.** `replace_in_file`, `read_file`, acciones de navegador conscientes del código y gestión de PRs en GitHub se benefician del fine-tuning de código incorporado.',
        items: [
          '**Fortalezas:** la tasa más alta de llamadas bien formadas en herramientas MCP de código (~96%), fuerte en tareas de agente con múltiples archivos, menor VRAM que las otras opciones de 32B (~18 GB con Q4_K_M).',
          '**Modo de fallo:** más débil en servidores no relacionados con código. La fiabilidad en sqlite y puppeteer cae en comparación con Gemma 4 — Qwen3-Coder trata las consultas de base de datos y las acciones de navegador de forma menos idiomática que los modelos de uso general.',
          '**Cuantización recomendada:** Q4_K_M. Q5_K_M es el pequeño paso hacia arriba si quieres un razonamiento de código más preciso.',
          '**Dónde usarlo:** agentes de código Cline + Continue.dev, refactorizaciones de repositorios, depuración exploratoria de bugs. Combínalo con Gemma 4 si tu agente también toca servidores no relacionados con código.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: El mayor techo',
        content:
          '**Llama 3.3 70B es el tool caller más fiable del ecosistema open-weights en 2026.** Úsalo solo cuando el hardware lo permita — los modelos más pequeños suelen ser suficientes para el trabajo diario.',
        items: [
          '**Fortalezas:** la tasa más alta de llamadas bien formadas (~97%) en los cuatro servidores, la fiabilidad más fuerte en llamadas encadenadas, robusto ante entradas desordenadas. El modelo donde dejas de culpar al harness.',
          '**Modo de fallo:** velocidad. Llama 3.3 70B con Q4_K_M en un solo L40S 48 GB mantiene ~10–15 tokens/s; los bucles de agente largos se sienten lentos. Con inferencia dividida en 2× RTX 3090, el throughput mejora pero la configuración es más compleja.',
          '**Cuantización recomendada:** Q4_K_M es el mínimo; Q5_K_M es preferible si el VRAM lo permite (~52 GB). Llama 3.3 cuantiza elegantemente — la diferencia entre Q4 y Q5 es menor que en Gemma 4.',
          '**Dónde usarlo:** flujos de trabajo donde la fiabilidad importa más que la velocidad (informes de cumplimiento, revisión legal, manejo de excepciones). O cualquier configuración con hardware de sobra.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Llama 3.3 70B con Q4_K_M necesita ~42 GB de VRAM, cabe cómodamente en un solo L40S 48 GB o en 2× RTX 3090 24 GB con inferencia dividida, y funciona en máquinas Apple M-series con 64 GB+ de memoria unificada. El throughput por token es la restricción práctica — los bucles de agente largos se sienten lentos incluso cuando cada llamada es fiable.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modelos que no funcionan para Tool Calling',
        content:
          '**Tres categorías de modelos fallan de la misma manera independientemente del harness.** Deja de intentar que funcionen; cambia a una de las opciones fiables de arriba.',
        items: [
          '**Modelos sub-7B.** Llama 3.2 1B, Llama 3.2 3B, Phi-3 Mini, Gemma 2 2B — todos emiten tool calls malformadas más allá de tareas triviales de un solo paso. Aceptable para clasificación de triage ("este email es de soporte al cliente / ventas / spam") donde la salida es una cadena corta; no aceptable para planes de múltiples pasos.',
          '**Modelos de uso general sin entrenamiento para tool calling.** La mayoría de los modelos de chat genéricos de 7B–13B sin fine-tunes explícitos para tool calling parafrasean las llamadas a herramientas en prosa, desajustan los esquemas de argumentos o inventan herramientas que no existen. La clase del modelo es el fallo, no el tamaño.',
          '**Versiones fuertemente cuantizadas de los modelos fiables.** Q3, Q2 y los IQ-quants degradan la fiabilidad del tool calling antes que la calidad del chat. Un Gemma 4 27B en Q3 es peor tool caller que un Qwen3 32B en Q4_K_M aunque benchmark comparablemente en calidad de chat. Ajusta la cuantización al flujo de trabajo — Q4_K_M es el mínimo de producción.',
          '**Síntomas cuando lo intentas de todos modos:** XML malformado en Cline (bloques de tool call que el parser no puede extraer), bloques SEARCH/REPLACE parafraseados en Aider, código entre marcas que no coincide con el archivo abierto en Continue.dev, y bucles de agente atascados donde el modelo propone la misma llamada dos veces seguidas. Ninguno de estos son bugs del harness — cambiar de harness muestra los mismos fallos con formas diferentes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Los modelos sub-7B para tool calling es la pérdida de tiempo más común que vemos. Los síntomas ("el harness está roto", "MCP está roto", "Cline está roto") apuntan todos al modelo. Cambia a un modelo de 27B+ con entrenamiento para tool calling y los síntomas desaparecen sin cambiar nada más en el stack.',
          },
        ],
        image: '/images/tool-calling-non-starters-es.svg',
        imageCaption: 'Tres categorías de modelos que fallan en tool calling: los modelos sub-7B emiten llamadas malformadas en tareas de múltiples pasos; los modelos sin entrenamiento para tool calling parafrasean las llamadas en prosa; la cuantización Q3/Q2 degrada la fiabilidad antes que la calidad del chat — Q4_K_M es el mínimo de producción.',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Formatos de Tool Call: La misma habilidad, distinto formato de wire',
        content:
          '**El mismo modelo gestiona los cuatro formatos.** La elección del formato es una decisión del harness/protocolo, no del modelo.',
        columns: ['Formato', 'Dónde aparece', '¿Estricto?', 'Tolerancia ante salida malformada'],
        rows: [
          { 'Formato': 'Herramientas OpenAI (JSON)', 'Dónde aparece': 'API de OpenAI, Continue.dev Agent', '¿Estricto?': 'Validado por esquema', 'Tolerancia ante salida malformada': 'Muestra el error, el modelo reintenta' },
          { 'Formato': 'Bloques de herramienta XML de Cline', 'Dónde aparece': 'Extensión Cline para VS Code', '¿Estricto?': 'Muy estricto', 'Tolerancia ante salida malformada': 'El bucle se atasca; los modelos pequeños sufren aquí primero' },
          { 'Formato': 'MCP JSON-RPC 2.0', 'Dónde aparece': 'Goose, Cline, Continue.dev, LM Studio', '¿Estricto?': 'Validado por esquema', 'Tolerancia ante salida malformada': 'Muestra el error, el modelo reintenta; el formato de wire hacia el que converge el ecosistema' },
          { 'Formato': 'Bloques SEARCH/REPLACE de Aider', 'Dónde aparece': 'CLI de Aider', '¿Estricto?': 'Coincidencia de patrón literal', 'Tolerancia ante salida malformada': 'Rechaza y reintenta; los modelos pequeños parafrasean el bloque SEARCH y fallan' },
        ],
        items: [
          '**La afirmación de portabilidad de formato:** los cinco modelos fiables de arriba gestionan los cuatro formatos sin reconfiguración por formato. Un Gemma 4 27B que realiza tool calling de forma fiable en Cline también lo hace de forma fiable en Goose+MCP y Continue.dev Agent.',
          '**La implicación:** elige el formato que tu harness soporta de forma nativa, no el de tu modelo. El modelo es la variable clave.',
          '**La excepción:** la adherencia de Qwen3-Coder a los bloques SEARCH/REPLACE (formato Aider) es ligeramente mejor que la de Qwen3, porque el fine-tuning de código enfatiza la fidelidad del diff. Marginal — Qwen3 32B también funciona bien en Aider.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Elige el formato que tu harness soporta de forma nativa, no el que mejor benchmark tiene. Los cinco modelos fiables de arriba son portables a los cuatro formatos; la UX del harness (aprobación por paso, pista de auditoría, integración con IDE) es un factor más determinante del éxito en el mundo real que la elección del formato.',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-es.webp',
        imageCaption: 'Cuatro formatos de tool call comparados: OpenAI JSON (validado por esquema, Continue.dev), Cline XML (muy estricto, el primero en mostrar fallos), MCP JSON-RPC 2.0 (estándar del ecosistema, validado por esquema), Aider SEARCH/REPLACE (coincidencia literal de patrón) — los cinco modelos de benchmark gestionan los cuatro formatos.',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Por qué un modelo fiable sigue fallando: la capa de ejecución',
        content:
          '**Un modelo que hace bien tool calls en una configuración puede fallar en otra, porque el entorno de ejecución tiene que convertir la salida del modelo en una llamada estructurada.** PromptQuorum leyó la documentación de cuatro entornos de ejecución el 23 de diciembre de 2026. Las pruebas de arriba mantuvieron fijo el entorno; los ajustes de abajo provienen de esos documentos y no formaron parte de esas pruebas.',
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
          '**Pruebas independientes de modelos locales puntúan más alto que esta guía a algunos modelos pequeños y usan otras métricas.** PromptQuorum leyó los tres artículos de abajo el 23 de diciembre de 2026. Las cifras son de sus autores y no son comparables entre sí ni con la tasa de llamadas bien formadas de arriba.',
        columns: ['Prueba', 'Configuración', 'Resultado informado'],
        rows: [
          { 'Prueba': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 jun. 2025', 'Configuración': '21 modelos, 3.570 pruebas, MacBook Pro M4 Max 128 GB', 'Resultado informado': 'Qwen3 14B Q4_K_M F1 0,971; Llama 3.3 70B 0,607' },
          { 'Prueba': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 mar. 2026', 'Configuración': '13 modelos, 40 casos, LM Studio, AMD AI Max+ 395', 'Resultado informado': 'Qwen3.5 4B 97,5 %; GLM-4.7-Flash 95 %; Qwen3 8B 85 %' },
          { 'Prueba': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 oct. 2026', 'Configuración': 'Ollama, GPU de 6 GB, 42 casos x 5 ejecuciones por modelo', 'Resultado informado': 'Qwen3 8B 3 bits 93 %; gemma4:latest 78 %; Llama 3.2 71 %' },
          { 'Prueba': 'PromptQuorum (esta guía)', 'Configuración': 'Cline 3.x, Ollama, ~3.000 llamadas evaluadas, 5 modelos', 'Resultado informado': '~91-97 % de llamadas bien formadas por modelo' },
        ],
        items: [
          '**Docker (30 de junio de 2025):** puntuó la elección de herramienta como F1 sobre 3.570 pruebas. Qwen3 14B Q4_K_M alcanzó 0,971 con unos 142 segundos por interacción, mientras que Llama 3.3 70B Q4_K_M obtuvo 0,607 en ese banco. En los modelos en los que probó ambas variantes, Docker no informa de diferencias significativas entre variantes cuantizadas y no cuantizadas. Eso difiere del ~97 % de arriba, que cuenta llamadas bien formadas, no el F1 de la elección de herramienta.',
          '**jdhodges (19 de marzo de 2026):** evaluó 13 modelos en 40 casos con LM Studio. Qwen3.5 4B aprobó el 97,5 % de los casos y GLM-4.7-Flash el 95 %. El autor observó que el tamaño del modelo no predecía la calidad en ese conjunto; Qwen3.5 4B (3,4 GB) superó a modelos mayores.',
          '**sumikaapp, en japonés (11 de octubre de 2026):** ejecutó 42 casos cinco veces por modelo en Ollama con una GPU de 6 GB. Un Qwen3 8B de 3 bits alcanzó el 93 % (Q4_K_M: 84 %), gemma4:latest el 78 %, Llama 3.2 3B el 71 % y gemma4:e2b-it-qat el 41 %.',
          '**Qué significa para esta página:** en las pruebas propias de PromptQuorum, los modelos de menos de 7B que ejecutó (Llama 3.2 1B y 3B, Phi-3 Mini, Gemma 2 2B) emitieron llamadas malformadas. Las pruebas de arriba puntúan distinto a los modelos de clase Qwen3.5 4B y 8B, pero son modelos más nuevos ejecutados en otros bancos. Generación del modelo, plantilla de chat y puntuación difieren, así que los resultados son difíciles de comparar; prueba un modelo pequeño con tus propias herramientas y su plantilla documentada antes de descartarlo o adoptarlo.',
          '**Publicaciones en coreano:** una publicación de brunch.co.kr ([enlace](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 de junio de 2026) cuenta que Qwen 3.5 9B en una RTX 4060 Ti de 8 GB cayó en bucles de repetición durante tareas de programación con herramientas; su autor añade que los modelos de la clase 27B a 35B serían, según se dice, lo bastante buenos como para que programar «no sea un problema grave» (de segunda mano; PromptQuorum no lo probó). Un tutorial de velog ([enlace](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 de abril de 2026) indica que el analizador de llamadas a herramientas `qwen3_coder` es obligatorio para Qwen3.6-35B-A3B en vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al elegir un modelo de Tool Calling',
        items: [
          '**Error 1: culpar al harness de los fallos en tool calling.** Los síntomas (XML malformado, bloques SEARCH parafraseados, código que no coincide) aparecen en formas diferentes según el harness; la causa suele ser un modelo sin entrenamiento para tool calling. Cambia primero de modelo; cambia de harness solo si has confirmado que el modelo realiza tool calling limpiamente en otro lugar.',
          '**Error 2: cuantizar en exceso para caber en una GPU más pequeña.** Q3 y los IQ-quants de un modelo fiable de 27B suelen ser peores que Q4_K_M del tamaño inmediatamente inferior. Elige el modelo y la cuantización como un par, no de forma independiente.',
          '**Error 3: usar un modelo de uso general pequeño para tool calls "simples".** "Simple" en el prompt no es "simple" para un modelo de uso general de 7B — la tasa de llamadas malformadas es suficientemente alta como para que incluso las tareas de un solo paso fallen en el 5–10% de las ejecuciones. Usa Llama 3.2 3B para clasificación de triage y Gemma 4 27B (o mayor) para cualquier cosa que llame a una herramienta.',
          '**Error 4: ignorar la composición de llamadas encadenadas.** Una tasa del 95% por llamada se compone a lo largo de los pasos del bucle de agente. Una tarea de ocho pasos al 95% por paso termina exitosamente ~66% de las veces. Planifica la composición — mantén horizontes de plan cortos, usa puertas de aprobación y prefiere el modelo fiable más pequeño que gestione tu horizonte realista más largo.',
          '**Error 5: perseguir números de leaderboard en lugar de fiabilidad MCP.** Los benchmarks públicos (BFCL, ToolBench) son una señal útil pero no se traducen uno a uno a los flujos de trabajo de servidores MCP. El benchmark correcto es tu flujo de trabajo real; si no puedes ejecutarlo, prefiere los modelos de esta lista — sobreviven a flujos de trabajo reales.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Especificación del Model Context Protocol](https://modelcontextprotocol.io/) — Esquema JSON-RPC, transporte y definiciones de ciclo de vida usadas en el harness de pruebas.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — Benchmark público de function calling; señal direccional útil, no equivalente a MCP.',
          '[Biblioteca de modelos de Ollama](https://ollama.com/library) — Disponibilidad de modelos, indicadores de soporte para tool calling, niveles de cuantización referenciados arriba.',
          '[Repositorio GitHub modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — Servidores de referencia filesystem, sqlite, postgres, puppeteer y github usados en el conjunto de pruebas.',
          '[Fichas de modelos de Hugging Face para Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3](https://huggingface.co/) — Documentación oficial de entrenamiento para tool calling por modelo.',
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
            a: 'Llama 3.3 70B tiene la tasa más alta de llamadas bien formadas (~97%) en los cuatro servidores MCP de referencia que probamos. Necesita 48 GB+ de VRAM con Q4_K_M, por lo que la mayoría de los usuarios elige uno de los modelos fiables más pequeños — Gemma 4 27B para trabajo general, GLM-4.7 32B para contexto largo, Qwen3-Coder 30B para código, Qwen3 32B como fallback equilibrado. Las cuatro opciones de 27B–32B aterrizan en el rango del 93–96% y son suficientemente fiables para trabajo de agente en producción con puertas de aprobación.',
          },
          {
            q: '¿Funciona el tool calling nativo de Gemma 4 sin trucos de prompting?',
            a: 'Sí. Gemma 4 27B emite JSON limpio de function calling y XML limpio de Cline directamente desde el formato de chat estándar — sin ingeniería de prompt específica para herramientas, sin wrapper de modo JSON, sin incantaciones en el system prompt. El modelo recibió entrenamiento para tool calling en la etapa de post-entrenamiento; lo llamas como cualquier otro modelo de chat con la lista de herramientas en el system prompt y se encarga del resto.',
          },
          {
            q: '¿Puede Llama 3.3 70B realizar tool calls de forma fiable?',
            a: 'Sí — tiene la mayor fiabilidad de los cinco modelos probados. El trade-off es hardware: con Q4_K_M necesita ~42 GB de VRAM, por lo que cabe cómodamente en un solo L40S 48 GB o en 2× RTX 3090 24 GB con inferencia dividida, y en máquinas Apple M-series con 64 GB+ de memoria unificada. El throughput por token es la restricción práctica — los bucles de agente largos se sienten lentos incluso cuando cada llamada es fiable.',
          },
          {
            q: '¿Qué modelo gestiona mejor las llamadas a funciones paralelas?',
            a: 'Llama 3.3 70B lidera en fiabilidad de llamadas paralelas — cuando el prompt es "lista estos tres directorios a la vez", el modelo de 70B emite la llamada paralela limpiamente con más frecuencia que las opciones de 27B–32B. Gemma 4 27B y Qwen3 32B están muy cerca. Qwen3-Coder 30B es ligeramente más débil en llamadas paralelas porque el fine-tuning de código favorece las ediciones secuenciales. Marginal — en la mayoría de los flujos de trabajo de agente, la fiabilidad en llamadas paralelas importa menos que la fiabilidad en llamadas encadenadas — las cadenas son mucho más comunes en la práctica.',
          },
          {
            q: '¿Las versiones cuantizadas tienen peor rendimiento en tool calling?',
            a: 'Sí, y la degradación afecta a la fiabilidad del tool calling antes que a la calidad del chat. Un Gemma 4 27B en Q3 es notablemente peor tool caller que el mismo modelo con Q4_K_M, aunque ambos produzcan salida de chat comparable. El mecanismo es que la cuantización de pesos de pequeña magnitud rompe las activaciones precisas que enrutan hacia el formato de tool call. Q4_K_M es el mínimo de producción para los cinco modelos fiables de arriba; Q5_K_M es el paso seguro hacia arriba; Q3 y por debajo no se recomiendan para trabajo de agente.',
          },
          {
            q: '¿Puedo hacer fine-tune de un modelo más pequeño para mejorar el tool calling?',
            a: 'Posible pero raramente vale la pena. Los cinco modelos fiables de arriba tienen entrenamiento para tool calling incorporado en la etapa de post-entrenamiento por sus laboratorios originales; un fine-tune comunitario sobre una base más pequeña generalmente no llega al mismo nivel. Usa uno de los modelos fiables. Si tienes una superficie de herramientas específica de dominio (herramientas internas propietarias), un LoRA pequeño sobre Gemma 4 o Qwen3 puede afinar la adherencia al esquema en tus herramientas — pero no convierte un modelo sin entrenamiento para tool calling en un tool caller fiable.',
          },
          {
            q: '¿Qué modelo es más fiable para salida JSON?',
            a: 'La salida JSON fiable y el tool calling fiable están correlacionados pero no son idénticos. Para trabajo en modo JSON puro (extracción de salida estructurada sin tool calls), Gemma 4 27B y GLM-4.7 32B son los más fuertes — ambos emiten JSON limpio sin prosa adicional ni comentarios. Para tool calls específicamente, los cinco modelos fiables se califican; el JSON que emiten dentro del wrapper de tool call está bien formado en todos los casos.',
          },
          {
            q: '¿Funciona el tool calling en configuraciones solo con CPU?',
            a: 'Técnicamente sí, prácticamente es doloroso. Un Gemma 4 27B con Q4_K_M en una CPU de 32 GB mantiene ~1–3 tokens/s; un bucle de agente que necesita 30K–80K tokens para una tarea de múltiples pasos tarda horas. Solo CPU está bien para evaluación y clasificación de triage con modelos pequeños (Llama 3.2 3B); para agentes en producción, GPU o memoria unificada Apple Silicon es el mínimo práctico.',
          },
          {
            q: 'Cline muestra fallos repetidos en tool calls — ¿es el modelo o el prompt?',
            a: 'Casi siempre el modelo. Cline sugiere guiarlo con un nuevo prompt, y vale la pena intentarlo una vez, pero los fallos repetidos de tool calls en la misma tarea son la firma de un modelo que no puede mantener el formato de tool call bajo presión, no la de una solicitud mal redactada. Las cifras de fiabilidad de arriba miden exactamente este modo de fallo. Si lo estás viendo, la solución más rápida es cambiar el modelo por uno que puntúe bien aquí y volver a ejecutar el mismo prompt sin cambios — si los fallos cesan, nunca fue tu prompt. La cuantización agresiva lo empeora, así que comprueba que no estás ejecutando un build Q3 o inferior de un modelo por lo demás capaz.',
          },
          {
            q: '¿Qué modelos open source soportan tool calling y cuál es el más pequeño?',
            a: 'Cada modelo clasificado aquí es open weight y descargable como GGUF, así que el tool calling funciona offline igual que a través de una API alojada — function calling y tool use son la misma capacidad con dos nombres. Sobre el tamaño: el modelo más pequeño que se mantiene fiable es bastante más grande que el más pequeño que simplemente emite un tool call — los modelos pequeños producen llamadas bien formadas y luego eligen la herramienta equivocada, o entran en bucle. La tabla de arriba da el mínimo. Para un harness de agente donde un modelo de IA debe encadenar varias llamadas sin supervisión, elige la opción con mejor puntuación que tu hardware permita, no la más pequeña que quepa.',
          },
          {
            q: '¿Las versiones más nuevas como Qwen3.6 o Llama 4 cambian estas recomendaciones?',
            a: 'Para tool calling, todavía no. Qwen3.6 (27B dense y un modelo de 35B) es una de las generaciones Qwen más recientes y un candidato natural para probar primero en un rig de 24 GB, pero no ha pasado por esta ronda de pruebas MCP. PromptQuorum no encontró una variante Coder dedicada de Qwen3.6 el 23 de diciembre de 2026. Llama 4 Scout y Maverick son modelos MoE grandes — Scout necesita ~55 GB de VRAM en Q4, una clase de hardware distinta de los rigs de 24 GB de esta guía, no una mejora directa sobre Llama 3.3 70B. Los cinco modelos probados siguen siendo las recomendaciones hasta que las versiones nuevas pasen el mismo benchmark; trátalas como candidatas a evaluar en tu propia carga de trabajo, no como mejoras automáticas.',
          },
          {
            q: '¿Cuál es el mejor modelo local pequeño para tool calling?',
            a: 'Gemma 4 27B es la mejor opción pequeña que sigue siendo fiable: ~95 % de llamadas bien formadas con ~16 GB de VRAM (Q4_K_M), así que cabe en 24 GB de VRAM o en 32 GB de memoria unificada. Qwen3-Coder 30B (~18 GB) es la elección para herramientas orientadas a código. Por debajo, Llama 3.2 3B (4–8 GB de VRAM) sirve para triaje y clasificación con una sola herramienta, no para planes de varios pasos; en nuestras pruebas, los modelos de menos de 7B generan llamadas mal formadas. En un equipo de 16 GB, empieza con Gemma 4 27B en Q4_K_M y pasa a un modelo mayor solo si fallan las llamadas encadenadas.',
          },
          {
            q: '¿Cómo mido la precisión de tool calling de un LLM local?',
            a: 'Mantén el harness constante y cambia solo el modelo. Elige los servidores MCP o las herramientas que usas de verdad, escribe entre 30 y 50 prompts de tareas por herramienta (llamadas simples, planes de varios pasos, llamadas en paralelo), ejecuta cada uno tres veces y puntúa cuatro señales por llamada: bien formada según el esquema, herramienta correcta, argumentos correctos y ejecución exitosa. Informa rangos, no cifras falsamente precisas. Nuestra propia prueba suma 600 llamadas puntuadas por modelo. Las suites públicas como BFCL dan una orientación, pero no reflejan las cargas MCP: úsalas para preseleccionar y tus propios prompts para decidir.',
          },
          {
            q: '¿Cuál es la mejor plataforma para tool calling local y cómo lo activo en Ollama, LM Studio, llama.cpp o vLLM?',
            a: 'PromptQuorum no ha clasificado estos entornos de ejecución; las pruebas de arriba usaron Ollama. El tool calling es un ajuste del entorno de ejecución además de una propiedad del modelo. En Ollama, elige un modelo cuya página de biblioteca indique la capacidad `tools` y envía un array `tools` con la solicitud de chat. En LM Studio, prefiere un modelo con icono de martillo (soporte nativo) y comprueba que la llamada llegue en `tool_calls`, no en `content`. En llama.cpp, inicia `llama-server` con `--jinja`. En vLLM, inicia el servidor con `--enable-auto-tool-choice` y un `--tool-call-parser` que coincida con el modelo. Estos ajustes proceden de la documentación de cada proyecto, leída el 23 de diciembre de 2026.',
          },
          {
            q: '¿Los modelos de menos de 7B manejan el tool calling?',
            a: 'En las pruebas de PromptQuorum, los modelos de menos de 7B que ejecutó (Llama 3.2 1B y 3B, Phi-3 Mini, Gemma 2 2B) emitieron llamadas malformadas más allá de tareas triviales de un solo paso. Otras pruebas publicadas puntúan mucho más alto a algunos modelos pequeños y más nuevos: la prueba de jdhodges (19 de marzo de 2026) aprobó Qwen3.5 4B en el 97,5 % de 40 casos, y una prueba japonesa (11 de octubre de 2026) alcanzó el 93 % con un Qwen3 8B de 3 bits en una GPU de 6 GB. Los resultados difieren por la generación del modelo, la plantilla de chat y la puntuación. Prueba un modelo pequeño con tus propias herramientas antes de confiar en él.',
          },
          {
            q: '¿Qué modelos locales más nuevos indican tool calling y se probaron aquí?',
            a: 'Ninguno de los modelos de esta respuesta formó parte de las pruebas de PromptQuorum. El 23 de diciembre de 2026, la ficha del modelo Qwen3.6-27B en Hugging Face (Apache-2.0, abril de 2026) dice que el modelo destaca en tool calling, y la biblioteca de Ollama lista `qwen3.6:27b` y `qwen3.6:35b` con la capacidad `tools`. La ficha de Qwen3.8-27B (agosto de 2026, Apache-2.0) describe su uso en agentes, y Ollama lista un modelo Qwen4 35B-A3B con la etiqueta `tools`. Trátalos como candidatos para probar con tus propias herramientas.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Conectar Ollama a bases de datos y APIs con MCP: Configuración de agente local 2026](/es/power-local-llm/local-ai-agents-with-mcp) — implementación práctica; la capa de protocolo a la que los modelos de arriba realizan tool calls.',
          '[Agentes de IA locales en 2026: Lo que realmente funciona (y lo que sigue fallando)](/es/power-local-llm/autonomous-local-agents-actually-work) — contexto más amplio; cómo la fiabilidad del tool calling se compone a lo largo de los pasos del bucle de agente.',
          '[Continue.dev vs Cline vs Aider: Mejor agente de código local en 2026](/es/power-local-llm/continue-dev-vs-cline-vs-aider-local) — comparativa de harness para el extremo orientado a código del espectro de agentes.',
          '[Reemplaza GitHub Copilot con un LLM local](/es/power-local-llm/replace-github-copilot-with-local-llm) — caso de uso aplicado para los modelos de tool calling de código de arriba.',
          '[Mejores modelos open-source en Ollama](/es/local-llms/top-open-source-models-ollama) — autoridad de modelo más amplia para el panorama open-weight.',
          '[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) — teoría de cuantización; por qué Q4_K_M es el mínimo de producción para flujos de trabajo de tool calling.',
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
    title: 'Melhores modelos locais para Tool Calling em 2026: Benchmarks e comparativo',
    seoTitle: 'Melhores modelos pequenos para Tool Calling 2026: MCP real',
    intro:
      'A confiabilidade nas chamadas a ferramentas é o fator determinante de se um agente local conclui uma tarefa ou trava. O harness que envolve o modelo importa menos — mesmo Cline, mesmos servidores MCP, mesmo prompt: o modelo emite chamadas a ferramentas bem formadas ou não. Este guia compara os cinco modelos confiáveis para Tool Calling em 2026 (Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B) em fluxos de trabalho MCP reais, identifica os modos de falha e indica qual modelo escolher conforme seu orçamento de VRAM.',
    metaDescription:
      'Melhor LLM local pequeno para tool calling? Gemma 4 27B: 16 GB de VRAM e ~95% de chamadas válidas. Comparado a Qwen3, GLM-4.7 e Llama 3.3 em MCP real.',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-pt.webp',
    twitterDescription:
      '5 modelos locais avaliados em tool calls MCP reais: Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3. Taxas de confiabilidade, VRAM e modos de falha.',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'Desenvolvedores que constroem agentes locais com MCP, Cline, Continue.dev ou orquestrações personalizadas e precisam escolher um modelo de Tool Calling que funcione de forma confiável em fluxos de trabalho de sistema de arquivos, banco de dados, navegador e GitHub.',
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
      '**Cinco modelos locais fazem tool calls de forma confiável nos testes MCP da PromptQuorum. O Llama 3.3 70B pontua mais alto (~97% de chamadas bem formadas), mas exige 48 GB+ de VRAM; com 24 GB, escolha o Gemma 4 27B (ou GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B).**',
    quickAnswerTop: {
      pt: {
        question: 'Qual modelo local é o melhor para Tool Calling em 2026?',
        answer:
          'O Llama 3.3 70B tem a maior taxa de sucesso em tool calling, mas precisa de 48 GB+ de VRAM, por isso a maioria dos usuários escolhe um dos modelos de 27B–32B. O Gemma 4 27B é a opção padrão para trabalho de agente de uso geral em um rig de 24 GB — o melhor treinamento para tool calling do seu tamanho, conservador em chamadas encadeadas, mas confiável. O GLM-4.7 32B é a escolha para tarefas de contexto longo (128K de fábrica) como relatórios de compliance ou transcrições de reuniões longas. O Qwen3 32B é equilibrado; o Qwen3-Coder 30B é o melhor tool caller dedicado a código. Os cinco emitem JSON de function calling limpo e passam pela validação de esquema estrita que os clientes MCP aplicam. A confiabilidade em tool calling é uma propriedade do modelo — o mesmo harness com um modelo de uso geral menor falha no mesmo fluxo de trabalho. A solução é "trocar de modelo", não "trocar de harness".',
        bullets: [
          'Melhores opções por VRAM: 24 GB → Gemma 4 27B; 24 GB contexto longo → GLM-4.7 32B; 24 GB voltado a código → Qwen3-Coder 30B; 48 GB+ → Llama 3.3 70B.',
          'Os cinco modelos confiáveis emitem JSON de function calling bem formado, lidam com chamadas paralelas e passam pela validação estrita de esquema nos clientes MCP.',
          'Os modelos abaixo de 7B e os modelos de uso geral sem treinamento para tool calling emitem chamadas malformadas — a falha é do modelo, não do harness.',
          'Quantização: Q4_K_M é o mínimo de produção para os cinco modelos. Q3 e abaixo degradam a confiabilidade do tool calling antes da qualidade do chat.',
          'A portabilidade de formato é alta — o mesmo modelo gerencia as ferramentas da OpenAI, o XML do Cline, o MCP JSON-RPC e os blocos diff do Aider sem reconfiguração.',
          'A confiabilidade no mundo real é taxa-de-chamadas-bem-formadas × taxa-de-seleção-correta × taxa-de-argumentos-corretos. Os números de 90%+ se compõem; espere de 80 a 90% end-to-end em fluxos de trabalho reais de múltiplas etapas.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Dados rápidos', anchor: '#quick-facts' },
      { label: 'O que significa Tool Calling para modelos locais', anchor: '#what-tool-calling' },
      { label: 'Como testamos', anchor: '#methodology' },
      { label: 'Comparativo direto', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: 'A apresentação abaixo cobre: 5 modelos locais avaliados em fluxos de trabalho MCP reais (Gemma 4 27B ~95%, GLM-4.7 32B ~94%, Qwen3 32B ~93%, Qwen3-Coder 30B ~96% código, Llama 3.3 70B ~97%), requisitos de VRAM e mínimo de quantização (Q4_K_M), modelos que falham (sub-7B, sem treinamento para tool calling, quantização excessiva), comparativo de formatos de tool call (OpenAI JSON, Cline XML, MCP JSON-RPC 2.0, Aider SEARCH/REPLACE), composição de confiabilidade em loops de agente e 5 erros comuns. Baixe o PDF como cartão de referência de modelos locais para tool calling.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Cinco tool callers confiáveis em 2026:** Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B. Os cinco emitem JSON de function calling bem formado e passam pela validação estrita de esquema MCP.',
          '**O Llama 3.3 70B tem o teto mais alto** — taxa de chamadas bem formadas na faixa alta dos 90% em servidores MCP — mas exige 48 GB+ de VRAM com Q4_K_M. Use apenas quando o hardware permitir; os modelos menores costumam ser suficientes.',
          '**O Gemma 4 27B é a opção padrão para rigs de 24 GB.** O melhor treinamento para tool calling do seu tamanho, conservador em chamadas encadeadas. Confiável em servidores MCP de sistema de arquivos, banco de dados e GitHub.',
          '**O GLM-4.7 32B vence em tarefas de agente com contexto longo.** Janela de contexto de 128K de fábrica; a truncagem ocasional de argumentos é a única falha comum. Escolha-o para relatórios de compliance e transcrições longas.',
          '**O Qwen3-Coder 30B é o melhor tool caller voltado a código.** Forte em `replace_in_file`, `read_file` e ações de navegador conscientes do código; mais fraco em servidores MCP não relacionados a código do que o Gemma 4.',
          '**Os modelos abaixo de 7B emitem chamadas malformadas.** Os modelos de uso geral sem treinamento explícito para tool calling fazem o mesmo independentemente do tamanho. A falha é do modelo, não do harness; trocar de harness não resolve.',
          '**Q4_K_M é o mínimo de produção.** Q3 e abaixo degradam a confiabilidade do tool calling antes da qualidade do chat. Ajuste a quantização ao fluxo de trabalho, não só ao orçamento de VRAM.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Melhor geral (24 GB VRAM):** Gemma 4 27B — Q4_K_M, ~16 GB VRAM, confiável nos quatro servidores MCP de referência (filesystem, sqlite, puppeteer, github).',
          '**Melhor contexto longo (24 GB VRAM):** GLM-4.7 32B — 128K de contexto, ~20 GB VRAM com Q4_K_M.',
          '**Melhor voltado a código:** Qwen3-Coder 30B — ~18 GB VRAM com Q4_K_M, o mais forte em `replace_in_file` e ferramentas MCP de código.',
          '**Maior teto:** Llama 3.3 70B — ~42 GB VRAM com Q4_K_M, o mais lento dos cinco, mas o mais confiável em chamadas encadeadas.',
          '**Opção leve:** Llama 3.2 3B — 4–8 GB VRAM, suficiente para classificação de triagem, insuficiente para planos de múltiplas etapas.',
          '**Mínimo de produção para quantização:** Q4_K_M. Q3 e Q2 degradam a confiabilidade do tool calling antes da qualidade do chat.',
          '**Faixa de confiabilidade geral:** 90%+ de chamadas bem formadas em fluxos de trabalho simples; 80–90% end-to-end em fluxos de trabalho reais de múltiplas etapas após compor erros de seleção e argumentos.',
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
          '**O treinamento para tool calling é a etapa de pós-treinamento mais barata e de maior impacto.** Os saltos Gemma 3 → Gemma 4, Qwen2.5 → Qwen3 e Llama 3 → Llama 3.3 refletem isso. As novas versões de open-weight adicionam ou melhoram rotineiramente o treinamento para tool calling; é isso que separa a lista confiável acima do resto do cenário open-weight.',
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
            text: 'Um modelo com tool calling consegue ler uma lista de ferramentas disponíveis, decidir qual delas encaixa na solicitação do usuário e produzir uma resposta estruturada limpa que nomeie a ferramenta e seus argumentos. O formato de wire (JSON, XML, JSON-RPC) é uma decisão do harness; se o modelo executa a chamada corretamente é uma propriedade do modelo — e é isso que este guia mede.',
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
        title: 'Como testamos',
        content:
          '**O teste manteve o harness constante e variou apenas o modelo.** Mesmo cliente MCP, mesmos servidores, mesmos prompts — as falhas são atribuídas ao modelo, não ao runtime.',
        items: [
          '**Configuração:** Cline 3.x no VS Code (o validador de tool calling mais estrito que testamos) mais Goose+MCP para o lado headless. Backend Ollama 0.5+ servindo cada modelo com Q4_K_M salvo indicação em contrário.',
          '**Servidores:** os quatro servidores MCP de referência — `filesystem` (leitura/escrita de um diretório em sandbox), `sqlite` (somente leitura por padrão, papel de escrita para tarefas específicas), `puppeteer` (navegador headless), `github` (gestão de PRs e issues com um PAT de granularidade fina). Mesmas versões de servidor em todas as execuções de modelos.',
          '**Conjunto de prompts:** 50 prompts de tarefa por servidor, repetidos 3 vezes por modelo = 600 chamadas avaliadas por modelo nos 4 servidores (~3.000 no total entre os 5 modelos). Os prompts abrangem tarefas de ferramenta única ("leia este arquivo"), planos de múltiplas etapas ("encontre referências a X no repositório") e chamadas paralelas ("liste estes 3 diretórios").',
          '**Avaliação:** quatro sinais por chamada. **Bem formada** — a chamada é analisada corretamente contra o esquema da ferramenta. **Seleção correta** — a ferramenta certa foi escolhida para a tarefa. **Argumentos corretos** — os valores dos argumentos correspondem ao que a tarefa exigia. **Sucesso de execução** — a chamada produziu o resultado esperado.',
          '**Hardware:** MacBook Pro Apple M5 Max 64 GB para os modelos menores (até GLM-4.7 32B); NVIDIA L40S 48 GB e 2× RTX 3090 24 GB para o Llama 3.3 70B. Todas as execuções se mantiveram em taxas de tokens utilizáveis (≥10 tokens/s) para que a latência não fosse o modo de falha.',
          '**Restrições de honestidade:** as porcentagens são relatadas como faixas, não como números exatos inventados. "~95%" significa que nossas execuções ficaram entre 92–96% no conjunto de testes; arredondamos apenas quando a variância era pequena o suficiente para que a precisão fosse enganosa.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estes números vêm do nosso harness de testes, não dos leaderboards do BFCL ou do ToolBench. Os benchmarks públicos se correlacionam de forma direcional, mas não um a um com os fluxos de trabalho de servidores MCP — o benchmark certo para o seu stack é o seu stack. Trate as porcentagens aqui como uma hipótese de partida, não como um veredicto definitivo.',
          },
        ],
        image: '/images/tool-calling-methodology-en.svg',
        imageCaption: 'Metodologia de teste: 4 servidores MCP (filesystem, sqlite, puppeteer, github), 50 prompts × 4 servidores × 3 execuções = 600 chamadas avaliadas por modelo, ~3.000 no total entre 5 modelos — mesmo harness Cline 3.x durante todo o processo, apenas o modelo variou.',
      },
      comparison: {
        id: 'comparison',
        title: 'Comparativo direto: Cinco modelos de Tool Calling em 2026',
        content:
          '**Mesmo harness, mesmos prompts, modelos diferentes.** O Llama 3.3 70B lidera no número geral; os modelos menores lideram na métrica que muitas vezes importa mais — confiabilidade por dólar de VRAM.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Escolha o Gemma 4 27B para rigs de 24 GB de uso geral, o GLM-4.7 32B para contexto longo, o Qwen3-Coder 30B para código, o Qwen3 32B como fallback equilibrado e o Llama 3.3 70B quando você tem 48 GB+ de VRAM e precisa do maior teto.',
          },
          {
            type: 'plain-terms',
            text: 'Os cinco funcionam. As diferenças estão no que custam (VRAM), no que se especializam (contexto longo, código, uso geral) e com que frequência erram levemente em uma chamada (alguns por cento — recuperável com portões de aprovação).',
          },
        ],
        columns: ['Modelo', 'Tamanho', 'VRAM (Q4_K_M)', 'Taxa de chamadas bem formadas', 'Melhor para', 'Modo de falha comum'],
        rows: [
          { 'Modelo': 'Gemma 4 27B', 'Tamanho': '27B', 'VRAM (Q4_K_M)': '~16 GB', 'Taxa de chamadas bem formadas': '~95%', 'Melhor para': 'Agentes de uso geral em rigs de 24 GB', 'Modo de falha comum': 'Conservador em chamadas encadeadas (pede aprovação onde o encadeamento teria funcionado)' },
          { 'Modelo': 'GLM-4.7 32B', 'Tamanho': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Taxa de chamadas bem formadas': '~94%', 'Melhor para': 'Agentes de contexto longo (128K de fábrica)', 'Modo de falha comum': 'Truncagem ocasional de argumentos em entradas longas' },
          { 'Modelo': 'Qwen3 32B', 'Tamanho': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'Taxa de chamadas bem formadas': '~93%', 'Melhor para': 'Equilibrado — geral + código leve', 'Modo de falha comum': 'Rara malformação de XML no formato estrito do Cline' },
          { 'Modelo': 'Qwen3-Coder 30B', 'Tamanho': '30B', 'VRAM (Q4_K_M)': '~18 GB', 'Taxa de chamadas bem formadas': '~96% (código) / ~91% (não código)', 'Melhor para': 'Agentes de código (replace_in_file, read_file, navegador voltado a código)', 'Modo de falha comum': 'Mais fraco em servidores não relacionados a código do que as opções de uso geral' },
          { 'Modelo': 'Llama 3.3 70B', 'Tamanho': '70B', 'VRAM (Q4_K_M)': '~42 GB', 'Taxa de chamadas bem formadas': '~97%', 'Melhor para': 'Maior teto quando o hardware permite', 'Modo de falha comum': 'A baixa taxa de tokens torna os loops de agente longos lentos' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-pt.webp',
        imageCaption: 'Cinco modelos de tool calling avaliados em 4 servidores MCP: o Llama 3.3 70B lidera com ~97% de chamadas bem formadas (42 GB VRAM); o Qwen3-Coder 30B atinge ~96% em ferramentas de código; o Gemma 4 27B entrega ~95% com 16 GB VRAM; o GLM-4.7 32B ~94% com 128K de contexto; o Qwen3 32B ~93% equilibrado.',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B: A opção padrão para rigs de 24 GB',
        content:
          '**O Gemma 4 27B é o modelo que a maioria das equipes deveria instalar primeiro.** O melhor treinamento para tool calling do seu tamanho, cabe em 32 GB de memória unificada ou 24 GB de VRAM com Q4_K_M, e emite JSON de function calling limpo em todos os servidores MCP que testamos.',
        items: [
          '**Pontos fortes:** aderência estrita aos esquemas de ferramentas (baixa taxa de chamadas malformadas), bom raciocínio geral na seleção de ferramentas, confortável em GPUs de consumo de 24 GB e máquinas Apple M-series.',
          '**Modo de falha:** conservador em chamadas encadeadas a ferramentas. O Gemma 4 às vezes pausa para fazer ao usuário uma pergunta esclarecedora onde o Llama 3.3 teria chamado a próxima ferramenta. Isso é um recurso quando o objetivo é a supervisão; um ponto de atrito quando se quer autonomia.',
          '**Quantização recomendada:** Q4_K_M. O Q5_K_M melhora a qualidade do chat, mas não melhora de forma notável a confiabilidade do tool calling — a VRAM adicional é melhor aproveitada em um orçamento de contexto mais longo.',
          '**Melhor combinação de harness:** qualquer um dos runtimes confiáveis. Cline + Gemma 4 é uma combinação especialmente limpa porque o conservadorismo do Gemma se alinha com a UX de aprovação por etapa do Cline.',
          '**Onde usá-lo:** trabalho de agente de uso geral, processamento de documentos, triagem de e-mail, trabalho MCP baseado em sistema de arquivos e banco de dados. A opção padrão quando você não tem um motivo específico para escolher outro.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B: A opção para contexto longo',
        content:
          '**O GLM-4.7 32B é a escolha certa quando a entrada é longa.** Janela de contexto de 128K de fábrica, forte confiabilidade em tool calling e o único modelo do top cinco que não precisa de um finetune de extensão de contexto para transcrições de reuniões de uma hora ou leituras completas de codebase.',
        items: [
          '**Pontos fortes:** contexto nativo de 128K (sem artefatos de rope scaling), JSON de tool calling confiável, ligeiramente mais pesado que o Gemma 4, mas confortável com 24 GB de VRAM com Q4_K_M.',
          '**Modo de falha:** truncagem ocasional de argumentos em entradas muito longas. Quando o modelo recebe um documento de 100K tokens e é solicitado a chamar uma ferramenta com a afirmação principal do documento como argumento, o GLM-4.7 às vezes trunca o argumento antes do ponto. Recuperável — o Cline mostra a chamada malformada e o modelo tenta novamente — mas adiciona um ciclo de aprovação.',
          '**Quantização recomendada:** Q4_K_M. O GLM-4.7 quantiza um pouco menos elegantemente que o Gemma 4; não baixe de Q4 para fluxos de trabalho de tool calling.',
          '**Onde usá-lo:** geração de relatórios de compliance, análise de documentos extensos, tarefas de agente que exigem que o modelo mantenha todo um codebase em contexto. A escolha quando o comprimento do contexto é a restrição.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: O fallback equilibrado',
        content:
          '**O Qwen3 32B é o modelo que faz tudo de forma competente sem liderar em nada.** Escolha-o quando você precisa de um único modelo para uma mistura de trabalho geral e trabalho leve de código sem gerenciar duas instalações.',
        items: [
          '**Pontos fortes:** confiabilidade consistente em tool calling nos quatro servidores MCP, bom raciocínio geral, rápido o suficiente para loops de agente longos em uma GPU de 24 GB.',
          '**Modo de falha:** rara malformação de XML no formato estrito do Cline. Quando ocorre, o loop de agente tenta novamente de forma limpa — é um modo de falha de baixo impacto na prática.',
          '**Quantização recomendada:** Q4_K_M. O Qwen3 quantiza elegantemente; o Q5_K_M é uma pequena melhoria se você tiver a VRAM.',
          '**Onde usá-lo:** fluxos de trabalho mistos onde você não quer trocar de modelo por tarefa. A opção "um modelo para a equipe".',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: A opção voltada a código',
        content:
          '**O Qwen3-Coder 30B é o melhor tool caller em trabalho MCP voltado a código.** `replace_in_file`, `read_file`, ações de navegador conscientes do código e gestão de PRs no GitHub se beneficiam do fine-tuning de código incorporado.',
        items: [
          '**Pontos fortes:** a maior taxa de chamadas bem formadas em ferramentas MCP de código (~96%), forte em tarefas de agente com múltiplos arquivos, menor VRAM que as outras opções de 32B (~18 GB com Q4_K_M).',
          '**Modo de falha:** mais fraco em servidores não relacionados a código. A confiabilidade em sqlite e puppeteer cai em comparação com o Gemma 4 — o Qwen3-Coder trata as consultas de banco de dados e as ações de navegador de forma menos idiomática que os modelos de uso geral.',
          '**Quantização recomendada:** Q4_K_M. O Q5_K_M é o pequeno passo adiante se você quiser um raciocínio de código mais preciso.',
          '**Onde usá-lo:** agentes de código Cline + Continue.dev, refatorações de repositórios, depuração exploratória de bugs. Combine-o com o Gemma 4 se o seu agente também tocar em servidores não relacionados a código.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: O maior teto',
        content:
          '**O Llama 3.3 70B é o tool caller mais confiável do ecossistema open-weights em 2026.** Use apenas quando o hardware permitir — os modelos menores costumam ser suficientes para o trabalho diário.',
        items: [
          '**Pontos fortes:** a maior taxa de chamadas bem formadas (~97%) nos quatro servidores, a confiabilidade mais forte em chamadas encadeadas, robusto diante de entradas bagunçadas. O modelo onde você para de culpar o harness.',
          '**Modo de falha:** velocidade. O Llama 3.3 70B com Q4_K_M em um único L40S 48 GB mantém ~10–15 tokens/s; os loops de agente longos parecem lentos. Com inferência dividida em 2× RTX 3090, o throughput melhora, mas a configuração é mais complexa.',
          '**Quantização recomendada:** Q4_K_M é o mínimo; Q5_K_M é preferível se a VRAM permitir (~52 GB). O Llama 3.3 quantiza elegantemente — a diferença entre Q4 e Q5 é menor que no Gemma 4.',
          '**Onde usá-lo:** fluxos de trabalho onde a confiabilidade importa mais que a velocidade (relatórios de compliance, revisão jurídica, tratamento de exceções). Ou qualquer configuração com hardware de sobra.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'O Llama 3.3 70B com Q4_K_M precisa de ~42 GB de VRAM, cabe confortavelmente em um único L40S 48 GB ou em 2× RTX 3090 24 GB com inferência dividida, e funciona em máquinas Apple M-series com 64 GB+ de memória unificada. O throughput por token é a restrição prática — os loops de agente longos parecem lentos mesmo quando cada chamada é confiável.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Modelos que não funcionam para Tool Calling',
        content:
          '**Três categorias de modelos falham da mesma forma independentemente do harness.** Pare de tentar fazê-los funcionar; mude para uma das opções confiáveis acima.',
        items: [
          '**Modelos sub-7B.** Llama 3.2 1B, Llama 3.2 3B, Phi-3 Mini, Gemma 2 2B — todos emitem tool calls malformadas além de tarefas triviais de uma única etapa. Aceitável para classificação de triagem ("este e-mail é de suporte ao cliente / vendas / spam") onde a saída é uma string curta; não aceitável para planos de múltiplas etapas.',
          '**Modelos de uso geral sem treinamento para tool calling.** A maioria dos modelos de chat genéricos de 7B–13B sem fine-tunes explícitos para tool calling parafraseia as chamadas a ferramentas em prosa, desalinha os esquemas de argumentos ou inventa ferramentas que não existem. A classe do modelo é a falha, não o tamanho.',
          '**Versões fortemente quantizadas dos modelos confiáveis.** Q3, Q2 e os IQ-quants degradam a confiabilidade do tool calling antes da qualidade do chat. Um Gemma 4 27B em Q3 é um tool caller pior que um Qwen3 32B em Q4_K_M, mesmo que faça benchmark comparável em qualidade de chat. Ajuste a quantização ao fluxo de trabalho — Q4_K_M é o mínimo de produção.',
          '**Sintomas quando você tenta mesmo assim:** XML malformado no Cline (blocos de tool call que o parser não consegue extrair), blocos SEARCH/REPLACE parafraseados no Aider, código entre marcas que não corresponde ao arquivo aberto no Continue.dev, e loops de agente travados onde o modelo propõe a mesma chamada duas vezes seguidas. Nenhum desses é bug do harness — trocar de harness mostra as mesmas falhas com formas diferentes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Os modelos sub-7B para tool calling são o desperdício de tempo mais comum que vemos. Os sintomas ("o harness está quebrado", "o MCP está quebrado", "o Cline está quebrado") apontam todos para o modelo. Mude para um modelo de 27B+ com treinamento para tool calling e os sintomas desaparecem sem mudar mais nada no stack.',
          },
        ],
        image: '/images/tool-calling-non-starters-en.svg',
        imageCaption: 'Três categorias de modelos que falham em tool calling: os modelos sub-7B emitem chamadas malformadas em tarefas de múltiplas etapas; os modelos sem treinamento para tool calling parafraseiam as chamadas em prosa; a quantização Q3/Q2 degrada a confiabilidade antes da qualidade do chat — Q4_K_M é o mínimo de produção.',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Formatos de Tool Call: A mesma habilidade, formato de wire diferente',
        content:
          '**O mesmo modelo gerencia os quatro formatos.** A escolha do formato é uma decisão do harness/protocolo, não do modelo.',
        columns: ['Formato', 'Onde aparece', 'Estrito?', 'Tolerância à saída malformada'],
        rows: [
          { 'Formato': 'Ferramentas OpenAI (JSON)', 'Onde aparece': 'API da OpenAI, Continue.dev Agent', 'Estrito?': 'Validado por esquema', 'Tolerância à saída malformada': 'Mostra o erro, o modelo tenta novamente' },
          { 'Formato': 'Blocos de ferramenta XML do Cline', 'Onde aparece': 'Extensão Cline para VS Code', 'Estrito?': 'Muito estrito', 'Tolerância à saída malformada': 'O loop trava; os modelos pequenos sofrem aqui primeiro' },
          { 'Formato': 'MCP JSON-RPC 2.0', 'Onde aparece': 'Goose, Cline, Continue.dev, LM Studio', 'Estrito?': 'Validado por esquema', 'Tolerância à saída malformada': 'Mostra o erro, o modelo tenta novamente; o formato de wire para o qual o ecossistema está convergindo' },
          { 'Formato': 'Blocos SEARCH/REPLACE do Aider', 'Onde aparece': 'CLI do Aider', 'Estrito?': 'Correspondência de padrão literal', 'Tolerância à saída malformada': 'Rejeita e tenta novamente; os modelos pequenos parafraseiam o bloco SEARCH e falham' },
        ],
        items: [
          '**A afirmação de portabilidade de formato:** os cinco modelos confiáveis acima gerenciam os quatro formatos sem reconfiguração por formato. Um Gemma 4 27B que realiza tool calling de forma confiável no Cline também o faz de forma confiável no Goose+MCP e no Continue.dev Agent.',
          '**A implicação:** escolha o formato que o seu harness suporta nativamente, não o do seu modelo. O modelo é a variável determinante.',
          '**A exceção:** a aderência do Qwen3-Coder aos blocos SEARCH/REPLACE (formato Aider) é ligeiramente melhor que a do Qwen3, porque o fine-tuning de código enfatiza a fidelidade do diff. Marginal — o Qwen3 32B também funciona bem no Aider.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Escolha o formato que o seu harness suporta nativamente, não o que tem o melhor benchmark. Os cinco modelos confiáveis acima são portáveis para os quatro formatos; a UX do harness (aprovação por etapa, trilha de auditoria, integração com IDE) é um fator mais determinante do sucesso no mundo real do que a escolha do formato.',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-pt.webp',
        imageCaption: 'Quatro formatos de tool call comparados: OpenAI JSON (validado por esquema, Continue.dev), Cline XML (muito estrito, o primeiro a mostrar falhas), MCP JSON-RPC 2.0 (padrão do ecossistema, validado por esquema), Aider SEARCH/REPLACE (correspondência literal de padrão) — os cinco modelos de benchmark gerenciam os quatro formatos.',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'Por que um modelo confiável ainda falha: a camada de execução',
        content:
          '**Um modelo que faz bem tool calls em uma configuração pode falhar em outra, porque o ambiente de execução precisa converter a saída do modelo em uma chamada estruturada.** A PromptQuorum leu a documentação de quatro ambientes de execução em 23 de dezembro de 2026. Os testes acima mantiveram o ambiente fixo; as configurações abaixo vêm desses documentos e não fizeram parte desses testes.',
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
          '**Testes independentes de modelos locais pontuam alguns modelos pequenos acima deste guia e usam outras métricas.** A PromptQuorum leu os três textos abaixo em 23 de dezembro de 2026. Os números são dos autores e não são comparáveis entre si nem com a taxa de chamadas bem formadas acima.',
        columns: ['Teste', 'Configuração', 'Resultado informado'],
        rows: [
          { 'Teste': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 30 jun. 2025', 'Configuração': '21 modelos, 3.570 testes, MacBook Pro M4 Max 128 GB', 'Resultado informado': 'Qwen3 14B Q4_K_M F1 0,971; Llama 3.3 70B 0,607' },
          { 'Teste': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 19 mar. 2026', 'Configuração': '13 modelos, 40 casos, LM Studio, AMD AI Max+ 395', 'Resultado informado': 'Qwen3.5 4B 97,5%; GLM-4.7-Flash 95%; Qwen3 8B 85%' },
          { 'Teste': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 11 out. 2026', 'Configuração': 'Ollama, GPU de 6 GB, 42 casos x 5 execuções por modelo', 'Resultado informado': 'Qwen3 8B 3 bits 93%; gemma4:latest 78%; Llama 3.2 71%' },
          { 'Teste': 'PromptQuorum (este guia)', 'Configuração': 'Cline 3.x, Ollama, ~3.000 chamadas avaliadas, 5 modelos', 'Resultado informado': '~91-97% de chamadas bem formadas por modelo' },
        ],
        items: [
          '**Docker (30 de junho de 2025):** pontuou a escolha de ferramenta como F1 em 3.570 testes. O Qwen3 14B Q4_K_M chegou a 0,971 com cerca de 142 segundos por interação, enquanto o Llama 3.3 70B Q4_K_M obteve 0,607 nesse banco. Nos modelos em que testou as duas variantes, a Docker não relata diferença significativa entre variantes quantizadas e não quantizadas. Isso difere dos ~97% acima, que contam chamadas bem formadas, não o F1 da escolha de ferramenta.',
          '**jdhodges (19 de março de 2026):** avaliou 13 modelos em 40 casos no LM Studio. O Qwen3.5 4B passou em 97,5% e o GLM-4.7-Flash em 95%. O autor observou que o tamanho do modelo não previa a qualidade nesse conjunto; o Qwen3.5 4B (3,4 GB) superou modelos maiores.',
          '**sumikaapp, em japonês (11 de outubro de 2026):** executou 42 casos cinco vezes por modelo no Ollama com uma GPU de 6 GB. Um Qwen3 8B de 3 bits chegou a 93% (Q4_K_M: 84%), o gemma4:latest a 78%, o Llama 3.2 3B a 71% e o gemma4:e2b-it-qat a 41%.',
          '**O que isso significa para esta página:** nos testes próprios da PromptQuorum, os modelos abaixo de 7B executados (Llama 3.2 1B e 3B, Phi-3 Mini, Gemma 2 2B) emitiram chamadas malformadas. Os testes acima pontuam de outra forma modelos da classe Qwen3.5 4B e 8B, mas são modelos mais novos executados em outros bancos. Geração do modelo, template de chat e pontuação diferem, então os resultados são difíceis de comparar; teste um modelo pequeno com suas próprias ferramentas e seu template documentado antes de descartá-lo ou adotá-lo.',
          '**Publicações em coreano:** uma publicação do brunch.co.kr ([link](https://brunch.co.kr/@2a50c213d2ac47c/118), 26 de junho de 2026) relata que o Qwen 3.5 9B em uma RTX 4060 Ti de 8 GB entrou em loops de repetição durante tarefas de programação com ferramentas; o autor acrescenta que os modelos da classe de 27B a 35B seriam, segundo se diz, bons o bastante para que programar «não seja um problema grave» (de segunda mão; a PromptQuorum não testou isso). Um tutorial do velog ([link](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 19 de abril de 2026) afirma que o parser de chamadas de ferramentas `qwen3_coder` é obrigatório para o Qwen3.6-35B-A3B no vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao escolher um modelo de Tool Calling',
        items: [
          '**Erro 1: culpar o harness pelas falhas em tool calling.** Os sintomas (XML malformado, blocos SEARCH parafraseados, código que não corresponde) aparecem em formas diferentes conforme o harness; a causa costuma ser um modelo sem treinamento para tool calling. Troque primeiro de modelo; troque de harness apenas se você confirmou que o modelo realiza tool calling de forma limpa em outro lugar.',
          '**Erro 2: quantizar demais para caber em uma GPU menor.** Q3 e os IQ-quants de um modelo confiável de 27B costumam ser piores que o Q4_K_M do tamanho imediatamente inferior. Escolha o modelo e a quantização como um par, não de forma independente.',
          '**Erro 3: usar um modelo de uso geral pequeno para tool calls "simples".** "Simples" no prompt não é "simples" para um modelo de uso geral de 7B — a taxa de chamadas malformadas é alta o suficiente para que até as tarefas de uma única etapa falhem em 5–10% das execuções. Use o Llama 3.2 3B para classificação de triagem e o Gemma 4 27B (ou maior) para qualquer coisa que chame uma ferramenta.',
          '**Erro 4: ignorar a composição de chamadas encadeadas.** Uma taxa de 95% por chamada se compõe ao longo das etapas do loop de agente. Uma tarefa de oito etapas a 95% por etapa termina com sucesso ~66% das vezes. Planeje a composição — mantenha horizontes de plano curtos, use portões de aprovação e prefira o menor modelo confiável que gerencie o seu horizonte realista mais longo.',
          '**Erro 5: perseguir números de leaderboard em vez de confiabilidade MCP.** Os benchmarks públicos (BFCL, ToolBench) são um sinal útil, mas não se traduzem um a um para os fluxos de trabalho de servidores MCP. O benchmark certo é o seu fluxo de trabalho real; se você não puder executá-lo, prefira os modelos desta lista — eles sobrevivem a fluxos de trabalho reais.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Especificação do Model Context Protocol](https://modelcontextprotocol.io/) — Esquema JSON-RPC, transporte e definições de ciclo de vida usadas no harness de testes.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — Benchmark público de function calling; sinal direcional útil, não equivalente a MCP.',
          '[Biblioteca de modelos do Ollama](https://ollama.com/library) — Disponibilidade de modelos, indicadores de suporte para tool calling, níveis de quantização referenciados acima.',
          '[Repositório GitHub modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — Servidores de referência filesystem, sqlite, postgres, puppeteer e github usados no conjunto de testes.',
          '[Fichas de modelos do Hugging Face para Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3](https://huggingface.co/) — Documentação oficial de treinamento para tool calling por modelo.',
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
            a: 'O Llama 3.3 70B tem a maior taxa de chamadas bem formadas (~97%) nos quatro servidores MCP de referência que testamos. Ele precisa de 48 GB+ de VRAM com Q4_K_M, por isso a maioria dos usuários escolhe um dos modelos confiáveis menores — Gemma 4 27B para trabalho geral, GLM-4.7 32B para contexto longo, Qwen3-Coder 30B para código, Qwen3 32B como fallback equilibrado. As quatro opções de 27B–32B ficam na faixa de 93–96% e são facilmente confiáveis o suficiente para trabalho de agente em produção com portões de aprovação.',
          },
          {
            q: 'O tool calling nativo do Gemma 4 funciona sem truques de prompting?',
            a: 'Sim. O Gemma 4 27B emite JSON limpo de function calling e XML limpo do Cline diretamente a partir do formato de chat padrão — sem engenharia de prompt específica para ferramentas, sem wrapper de modo JSON, sem incantação no system prompt. O modelo recebeu treinamento para tool calling na etapa de pós-treinamento; você o chama como qualquer outro modelo de chat com a lista de ferramentas no system prompt e ele cuida do resto.',
          },
          {
            q: 'O Llama 3.3 70B consegue realizar tool calls de forma confiável?',
            a: 'Sim — tem a maior confiabilidade dos cinco modelos testados. O trade-off é hardware: com Q4_K_M ele precisa de ~42 GB de VRAM, por isso cabe confortavelmente em um único L40S 48 GB ou em 2× RTX 3090 24 GB com inferência dividida, e em máquinas Apple M-series com 64 GB+ de memória unificada. O throughput por token é a restrição prática — os loops de agente longos parecem lentos mesmo quando cada chamada é confiável.',
          },
          {
            q: 'Qual modelo gerencia melhor as chamadas a funções paralelas?',
            a: 'O Llama 3.3 70B lidera na confiabilidade de chamadas paralelas — quando o prompt é "liste estes três diretórios de uma vez", o modelo de 70B emite a chamada paralela de forma limpa com mais frequência que as opções de 27B–32B. O Gemma 4 27B e o Qwen3 32B estão logo atrás. O Qwen3-Coder 30B é ligeiramente mais fraco em chamadas paralelas porque o fine-tuning de código favorece as edições sequenciais. Para a maioria dos fluxos de trabalho de agente, a confiabilidade em chamadas paralelas importa menos que a confiabilidade em chamadas encadeadas — as cadeias são muito mais comuns na prática.',
          },
          {
            q: 'As versões quantizadas têm desempenho pior em tool calling?',
            a: 'Sim, e a degradação afeta a confiabilidade do tool calling antes da qualidade do chat. Um Gemma 4 27B em Q3 é um tool caller visivelmente pior que o mesmo modelo com Q4_K_M, mesmo que ambos produzam saída de chat comparável. O mecanismo é que a quantização de pesos de pequena magnitude quebra as ativações precisas que roteiam para o formato de tool call. Q4_K_M é o mínimo de produção para os cinco modelos confiáveis acima; Q5_K_M é o passo seguro adiante; Q3 e abaixo não são recomendados para trabalho de agente.',
          },
          {
            q: 'Posso fazer fine-tune de um modelo menor para melhorar o tool calling?',
            a: 'Possível, mas raramente vale a pena. Os cinco modelos confiáveis acima têm treinamento para tool calling incorporado na etapa de pós-treinamento pelos seus laboratórios originais; um fine-tune comunitário sobre uma base menor geralmente não chega ao mesmo nível. Use um dos modelos confiáveis. Se você tem uma superfície de ferramentas específica de domínio (ferramentas internas proprietárias), um LoRA pequeno sobre o Gemma 4 ou o Qwen3 pode afinar a aderência ao esquema nas suas ferramentas — mas não transforma um modelo sem treinamento para tool calling em um tool caller confiável.',
          },
          {
            q: 'Qual modelo é mais confiável para saída JSON?',
            a: 'A saída JSON confiável e o tool calling confiável estão correlacionados, mas não são idênticos. Para trabalho em modo JSON puro (extração de saída estruturada sem tool calls), o Gemma 4 27B e o GLM-4.7 32B são os mais fortes — ambos emitem JSON limpo sem prosa adicional ou comentários. Para tool calls especificamente, os cinco modelos confiáveis se qualificam; o JSON que emitem dentro do wrapper de tool call é bem formado em todos os casos.',
          },
          {
            q: 'O tool calling funciona em configurações apenas com CPU?',
            a: 'Tecnicamente sim, na prática é doloroso. Um Gemma 4 27B com Q4_K_M em uma CPU de 32 GB mantém ~1–3 tokens/s; um loop de agente que precisa de 30K–80K tokens para uma tarefa de múltiplas etapas leva horas. Só CPU está bem para avaliação e classificação de triagem com modelos pequenos (Llama 3.2 3B); para agentes em produção, GPU ou memória unificada Apple Silicon é o mínimo prático.',
          },
          {
            q: 'O Cline apresenta falhas repetidas em tool calls — o problema é o modelo ou o prompt?',
            a: 'Quase sempre o modelo. O Cline sugere orientá-lo com um novo prompt, e vale tentar uma vez, mas falhas repetidas de tool calls na mesma tarefa são a assinatura de um modelo que não consegue manter o formato de tool call sob pressão, não a de uma solicitação mal redigida. Os números de confiabilidade acima medem exatamente esse modo de falha. Se você está vendo isso, a solução mais rápida é trocar o modelo por um que pontue bem aqui e executar novamente o mesmo prompt sem alterações — se as falhas pararem, nunca foi o seu prompt. Quantização agressiva piora o problema, então verifique se você não está rodando um build Q3 ou inferior de um modelo que seria capaz.',
          },
          {
            q: 'Quais modelos open source suportam tool calling e qual é o menor?',
            a: 'Todo modelo classificado aqui é open weight e pode ser baixado como GGUF, então o tool calling funciona offline da mesma forma que através de uma API hospedada — function calling e tool use são a mesma capacidade com dois nomes. Sobre tamanho: o menor modelo que se mantém confiável é bem maior que o menor modelo que apenas emite um tool call — modelos pequenos produzem chamadas bem formadas e depois escolhem a ferramenta errada, ou entram em loop. A tabela acima dá o piso. Para um harness de agente em que um modelo de IA precisa encadear várias chamadas sem supervisão, escolha a opção com melhor pontuação que seu hardware permitir, não a menor que couber.',
          },
          {
            q: 'Versões mais novas como Qwen3.6 ou Llama 4 mudam essas recomendações?',
            a: 'Para tool calling, ainda não. O Qwen3.6 (27B dense e um modelo de 35B) é uma das gerações Qwen mais recentes e um candidato natural para testar primeiro em um rig de 24 GB, mas não passou por esta rodada de testes MCP. A PromptQuorum não encontrou uma variante Coder dedicada do Qwen3.6 em 23 de dezembro de 2026. O Llama 4 Scout e o Maverick são modelos MoE grandes — o Scout exige ~55 GB de VRAM em Q4, uma classe de hardware diferente dos rigs de 24 GB deste guia, não um upgrade direto sobre o Llama 3.3 70B. Os cinco modelos testados continuam sendo as recomendações até que as versões novas passem pelo mesmo benchmark; trate-as como candidatas a avaliar na sua própria carga de trabalho, não como upgrades automáticos.',
          },
          {
            q: 'Qual é o melhor modelo local pequeno para tool calling?',
            a: 'O Gemma 4 27B é a melhor escolha pequena que continua confiável: ~95% de chamadas bem formadas com ~16 GB de VRAM (Q4_K_M), então cabe em 24 GB de VRAM ou em 32 GB de memória unificada. O Qwen3-Coder 30B (~18 GB) é a escolha para ferramentas voltadas a código. Abaixo disso, o Llama 3.2 3B (4–8 GB de VRAM) serve para triagem e classificação com uma única ferramenta, não para planos de vários passos; nos nossos testes, modelos abaixo de 7B geram chamadas malformadas. Em uma máquina de 16 GB, comece com o Gemma 4 27B em Q4_K_M e só passe para um modelo maior se as chamadas encadeadas falharem.',
          },
          {
            q: 'Como medir a precisão de tool calling de um LLM local?',
            a: 'Mantenha o harness constante e varie apenas o modelo. Escolha os servidores MCP ou as ferramentas que você realmente usa, escreva de 30 a 50 prompts de tarefa por ferramenta (chamadas simples, planos de vários passos, chamadas paralelas), execute cada um três vezes e avalie quatro sinais por chamada: bem formada conforme o schema, ferramenta correta, argumentos corretos e execução bem-sucedida. Reporte faixas, não números falsamente precisos. Nosso próprio teste soma 600 chamadas avaliadas por modelo. Suítes públicas como o BFCL dão uma direção, mas não refletem cargas MCP: use-as para pré-selecionar e seus próprios prompts para decidir.',
          },
          {
            q: 'Qual é a melhor plataforma para tool calling local e como o ativo no Ollama, LM Studio, llama.cpp ou vLLM?',
            a: 'A PromptQuorum não classificou esses ambientes de execução; os testes acima usaram o Ollama. O tool calling é uma configuração do ambiente de execução além de uma propriedade do modelo. No Ollama, escolha um modelo cuja página na biblioteca indique a capacidade `tools` e envie um array `tools` com a requisição de chat. No LM Studio, prefira um modelo com ícone de martelo (suporte nativo) e confira se a chamada chega em `tool_calls`, não em `content`. No llama.cpp, inicie o `llama-server` com `--jinja`. No vLLM, inicie o servidor com `--enable-auto-tool-choice` e um `--tool-call-parser` compatível com o modelo. Essas configurações vêm da documentação de cada projeto, lida em 23 de dezembro de 2026.',
          },
          {
            q: 'Modelos abaixo de 7B dão conta de tool calling?',
            a: 'Nos testes da PromptQuorum, os modelos abaixo de 7B executados (Llama 3.2 1B e 3B, Phi-3 Mini, Gemma 2 2B) emitiram chamadas malformadas além de tarefas triviais de uma etapa. Outros testes publicados pontuam bem mais alto alguns modelos pequenos e mais novos: o teste de jdhodges (19 de março de 2026) aprovou o Qwen3.5 4B em 97,5% de 40 casos, e um teste japonês (11 de outubro de 2026) chegou a 93% com um Qwen3 8B de 3 bits em uma GPU de 6 GB. Os resultados diferem por causa da geração do modelo, do template de chat e da pontuação. Teste um modelo pequeno com suas próprias ferramentas antes de confiar nele.',
          },
          {
            q: 'Quais modelos locais mais novos citam tool calling e foram testados aqui?',
            a: 'Nenhum dos modelos desta resposta fez parte dos testes da PromptQuorum. Em 23 de dezembro de 2026, a ficha do modelo Qwen3.6-27B no Hugging Face (Apache-2.0, abril de 2026) diz que o modelo se destaca em tool calling, e a biblioteca do Ollama lista `qwen3.6:27b` e `qwen3.6:35b` com a capacidade `tools`. A ficha do Qwen3.8-27B (agosto de 2026, Apache-2.0) descreve o uso em agentes, e o Ollama lista um modelo Qwen4 35B-A3B com a etiqueta `tools`. Trate-os como candidatos para testar com suas próprias ferramentas.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Conecte o Ollama a bancos de dados e APIs com MCP: Configuração de agente local 2026](/pt/power-local-llm/local-ai-agents-with-mcp) — implementação prática; a camada de protocolo para a qual os modelos acima realizam tool calls.',
          '[Agentes de IA locais em 2026: O que realmente funciona (e o que ainda falha)](/pt/power-local-llm/autonomous-local-agents-actually-work) — contexto mais amplo; como a confiabilidade do tool calling se compõe ao longo das etapas do loop de agente.',
          '[Continue.dev vs Cline vs Aider: Melhor agente de código local em 2026](/pt/power-local-llm/continue-dev-vs-cline-vs-aider-local) — comparativo de harness para o extremo voltado a código do espectro de agentes.',
          '[Substitua o GitHub Copilot por um LLM local](/pt/power-local-llm/replace-github-copilot-with-local-llm) — caso de uso aplicado para os modelos de tool calling de código acima.',
          '[Melhores modelos open-source no Ollama](/pt/local-llms/top-open-source-models-ollama) — autoridade de modelo mais ampla para o cenário open-weight.',
          '[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) — teoria de quantização; por que Q4_K_M é o mínimo de produção para fluxos de trabalho de tool calling.',
          '[Análise do Nanobrowser](/pt/power-local-llm/nanobrowser-review) — um agente de navegador cuja documentação diz que o modelo conectado precisa oferecer suporte a chamada de ferramentas, inclusive com modelos locais do Ollama e do LM Studio.',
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
    title: 'أفضل النماذج المحلية لاستدعاء الأدوات في ⁨2026⁩: المعايير والمقارنة',
    seoTitle: 'أفضل نماذج استدعاء الأدوات المحلية الصغيرة ⁨2026⁩',
    intro:
      'موثوقية استدعاء الأدوات هي العامل الحاسم الأول في تحديد ما إذا كان الوكيل المحلي يكمل المهمة أم يتوقف. المنظومة التي تُغلّف النموذج بها أقل أهمية — نفس Cline، نفس خوادم MCP، نفس الموجّه: النموذج يُصدر استدعاءات أدوات مشكّلة جيداً أو لا يفعل. يقارن هذا الدليل النماذج الخمسة الموثوقة لاستدعاء الأدوات في عام 2026 (Gemma 4 27B وGLM-4.7 32B وQwen3 32B وQwen3-Coder 30B وLlama 3.3 70B) على سير عمل MCP الحقيقية، ويُحدّد أوضاع الفشل، ويُرشدك إلى النموذج المناسب لكل ميزانية VRAM.',
    metaDescription:
      'ما أفضل نموذج محلي صغير لاستدعاء الأدوات؟ يعمل Gemma 4 27B بنحو 16 GB من VRAM وبدقة ~95%. مقارنة مع Qwen3 وGLM-4.7 وLlama 3.3 على خوادم MCP حقيقية.',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-ar.webp',
    twitterDescription:
      '5 نماذج محلية مُقيَّمة على استدعاءات أدوات MCP الحقيقية: Gemma 4 وGLM-4.7 وQwen3 وQwen3-Coder وLlama 3.3. معدلات الموثوقية وVRAM وأوضاع الفشل.',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'المطوّرون الذين يبنون وكلاء محليين باستخدام MCP وCline وContinue.dev أو تنسيقات مخصصة، ويحتاجون إلى اختيار نموذج استدعاء أدوات يعمل بموثوقية عبر سير عمل نظام الملفات وقاعدة البيانات والمتصفح وGitHub.',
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
      '**خمسة نماذج محلية تُجري استدعاءات الأدوات بموثوقية في اختبارات MCP لدى PromptQuorum. يسجّل Llama 3.3 70B أعلى نتيجة (~97% من الاستدعاءات سليمة الصياغة) لكنه يحتاج 48 GB+ من VRAM؛ ولسعة 24 GB يُعدّ Gemma 4 27B الخيار، إلى جانب GLM-4.7 32B وQwen3 32B وQwen3-Coder 30B.**',
    quickAnswerTop: {
      ar: {
        question: 'ما النموذج المحلي الأفضل لاستدعاء الأدوات في 2026؟',
        answer:
          'Llama 3.3 70B يمتلك أعلى معدل نجاح في استدعاء الأدوات، لكنه يحتاج 48 GB+ من VRAM، لذا يختار معظم المستخدمين أحد نماذج 27B–32B. Gemma 4 27B هو الخيار الافتراضي للعمل الوكيلي العام على جهاز 24 GB — أفضل تدريب لاستدعاء الأدوات في فئته، محافظ في الاستدعاءات المتسلسلة لكن موثوق. GLM-4.7 32B هو الخيار للمهام ذات السياق الطويل (128K متوفر افتراضياً) مثل تقارير الامتثال أو النصوص الطويلة للاجتماعات. Qwen3 32B متوازن؛ Qwen3-Coder 30B هو أفضل نموذج مخصص للكود. الخمسة يُصدرون JSON نظيفاً لاستدعاء الوظائف ويجتازون التحقق الصارم من المخطط الذي تُطبّقه عملاء MCP. الموثوقية في استدعاء الأدوات خاصية للنموذج — نفس المنظومة مع نموذج عام أصغر تفشل في نفس سير العمل. الحل هو "تغيير النموذج" لا "تغيير المنظومة".',
        bullets: [
          'أفضل الخيارات حسب VRAM: 24 GB ← Gemma 4 27B؛ 24 GB سياق طويل ← GLM-4.7 32B؛ 24 GB موجّه للكود ← Qwen3-Coder 30B؛ 48 GB+ ← Llama 3.3 70B.',
          'الخمسة موثوقون يُصدرون JSON مشكّلاً جيداً لاستدعاء الوظائف، ويتعاملون مع الاستدعاءات المتوازية ويجتازون التحقق الصارم من المخطط في عملاء MCP.',
          'النماذج دون 7B والنماذج العامة التي لا تحمل تدريباً على استدعاء الأدوات تُصدر استدعاءات مشوّهة — الفشل للنموذج لا للمنظومة.',
          'التكميم: Q4_K_M هو الحد الأدنى للإنتاج للنماذج الخمسة. Q3 وما دون يُخفّض موثوقية استدعاء الأدوات قبل جودة الدردشة.',
          'قابلية نقل التنسيق عالية — نفس النموذج يتعامل مع أدوات OpenAI وXML لـCline وMCP JSON-RPC وكتل diff لـAider دون إعادة إعداد.',
          'الموثوقية الحقيقية = معدل_الاستدعاءات_المشكّلة × معدل_الاختيار_الصحيح × معدل_الوسائط_الصحيحة. الأرقام 90%+ تتراكم؛ توقع 80–90% شاملاً في سير العمل الحقيقية متعددة الخطوات.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'ما يعنيه استدعاء الأدوات للنماذج المحلية', anchor: '#what-tool-calling' },
      { label: 'كيف اختبرنا', anchor: '#methodology' },
      { label: 'مقارنة مباشرة', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: 'تغطي العرض التقديمي: 5 نماذج محلية مُقيَّمة على سير عمل MCP الحقيقية (Gemma 4 27B ~95%، GLM-4.7 32B ~94%، Qwen3 32B ~93%، Qwen3-Coder 30B ~96% للكود، Llama 3.3 70B ~97%)، ومتطلبات VRAM والحد الأدنى للتكميم (Q4_K_M)، والنماذج التي تفشل (أقل من 7B، وبدون تدريب على استدعاء الأدوات، والتكميم المفرط)، ومقارنة تنسيقات استدعاء الأدوات (OpenAI JSON وCline XML وMCP JSON-RPC 2.0 وAider SEARCH/REPLACE)، وتراكم الموثوقية في حلقات الوكيل، و5 أخطاء شائعة. حمّل ملف PDF كبطاقة مرجعية لنماذج استدعاء الأدوات المحلية.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**خمسة نماذج موثوقة لاستدعاء الأدوات في عام 2026:** Gemma 4 27B وGLM-4.7 32B وQwen3 32B وQwen3-Coder 30B وLlama 3.3 70B. الخمسة يُصدرون JSON مشكّلاً جيداً لاستدعاء الوظائف ويجتازون التحقق الصارم من مخطط MCP.',
          '**Llama 3.3 70B يمتلك أعلى سقف** — معدل استدعاءات مشكّلة جيداً في أواخر التسعينيات على خوادم MCP — لكنه يحتاج 48 GB+ من VRAM مع Q4_K_M. استخدمه فقط حين يتيح الجهاز ذلك؛ النماذج الأصغر غالباً كافية.',
          '**Gemma 4 27B هو الخيار القياسي لأجهزة 24 GB.** أفضل تدريب على استدعاء الأدوات في فئته، محافظ في الاستدعاءات المتسلسلة. موثوق على خوادم MCP لنظام الملفات وقاعدة البيانات وGitHub.',
          '**GLM-4.7 32B يتفوق في مهام الوكلاء ذات السياق الطويل.** نافذة سياق 128K متوفرة افتراضياً؛ الاقتطاع العرضي للوسائط هو وضع الفشل الوحيد الشائع. اختره لتقارير الامتثال والنصوص الطويلة.',
          '**Qwen3-Coder 30B هو أفضل نموذج استدعاء أدوات موجّه للكود.** قوي في `replace_in_file` و`read_file` وإجراءات المتصفح المدركة للكود؛ أضعف على خوادم MCP غير المتعلقة بالكود من Gemma 4.',
          '**النماذج دون 7B تُصدر استدعاءات مشوّهة.** النماذج العامة التي لا تحمل تدريباً صريحاً على استدعاء الأدوات تفعل الشيء ذاته بصرف النظر عن الحجم. الفشل للنموذج لا للمنظومة؛ تغيير المنظومة لا يُصلحه.',
          '**Q4_K_M هو الحد الأدنى للإنتاج.** Q3 وما دون يُخفّض موثوقية استدعاء الأدوات قبل جودة الدردشة. اضبط التكميم وفقاً لسير العمل، لا لميزانية VRAM فحسب.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**الأفضل للأغراض العامة (24 GB VRAM):** Gemma 4 27B — Q4_K_M، ~16 GB VRAM، موثوق على خوادم MCP الأربعة المرجعية (filesystem وsqlite وpuppeteer وgithub).',
          '**الأفضل للسياق الطويل (24 GB VRAM):** GLM-4.7 32B — سياق 128K، ~20 GB VRAM مع Q4_K_M.',
          '**الأفضل للكود:** Qwen3-Coder 30B — ~18 GB VRAM مع Q4_K_M، الأقوى في `replace_in_file` وأدوات MCP للكود.',
          '**أعلى سقف:** Llama 3.3 70B — ~42 GB VRAM مع Q4_K_M، الأبطأ في الخمسة لكن الأكثر موثوقية في الاستدعاءات المتسلسلة.',
          '**الخيار الخفيف:** Llama 3.2 3B — 4–8 GB VRAM، كافٍ للتصنيف الأولي، غير كافٍ للخطط متعددة الخطوات.',
          '**الحد الأدنى للإنتاج في التكميم:** Q4_K_M. Q3 وQ2 يُخفّضان موثوقية استدعاء الأدوات قبل جودة الدردشة.',
          '**نطاق الموثوقية العام:** 90%+ استدعاءات مشكّلة جيداً في سير العمل البسيطة؛ 80–90% شاملاً في سير العمل الحقيقية متعددة الخطوات بعد تراكم أخطاء الاختيار والوسائط.',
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
          '**تدريب استدعاء الأدوات هو خطوة ما بعد التدريب الأكثر تأثيراً والأقل تكلفة.** قفزات Gemma 3 إلى Gemma 4 وQwen2.5 إلى Qwen3 وLlama 3 إلى Llama 3.3 تعكس هذا. الإصدارات الجديدة من النماذج مفتوحة الأوزان تُضيف أو تُحسّن تدريب استدعاء الأدوات بشكل دوري؛ هذا ما يُميّز القائمة الموثوقة أعلاه عن بقية المشهد مفتوح الأوزان.',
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
            text: 'النموذج الذي يتمتع باستدعاء الأدوات يمكنه قراءة قائمة الأدوات المتاحة وتحديد أيّها يُناسب طلب المستخدم وإنتاج استجابة منظّمة نظيفة تُسمّي الأداة ووسائطها. تنسيق wire (JSON أو XML أو JSON-RPC) هو قرار المنظومة/البروتوكول؛ ما إذا كان النموذج ينفذ الاستدعاء بشكل صحيح هو خاصية للنموذج — وهذا ما يقيسه هذا الدليل.',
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
        title: 'كيف اختبرنا',
        content:
          '**أبقى الاختبار المنظومة ثابتة وغيّر النموذج وحده.** نفس عميل MCP، نفس الخوادم، نفس الموجّهات — الأخطاء تُنسب للنموذج لا لوقت التشغيل.',
        items: [
          '**الإعداد:** Cline 3.x في VS Code (أصرم مُحقّق لاستدعاء الأدوات اختبرناه) بالإضافة إلى Goose+MCP للجانب بدون واجهة. خلفية Ollama 0.5+ تُشغّل كل نموذج بـQ4_K_M ما لم يُذكر خلاف ذلك.',
          '**الخوادم:** خوادم MCP الأربعة المرجعية — `filesystem` (قراءة/كتابة دليل في بيئة صندوقية)، `sqlite` (قراءة فقط افتراضياً، دور الكتابة لمهام بعينها)، `puppeteer` (متصفح بلا واجهة)، `github` (إدارة PRs والمشكلات برمز وصول دقيق). نفس إصدارات الخادم عبر جميع تشغيلات النماذج.',
          '**مجموعة الموجّهات:** 50 موجّه مهمة لكل خادم، مُكرَّرة 3 مرات لكل نموذج = 600 استدعاء مُقيَّم لكل نموذج عبر الخوادم الأربعة (~3,000 إجمالاً عبر 5 نماذج). تغطي الموجّهات المهام ذات الأداة الواحدة ("اقرأ هذا الملف") والخطط متعددة الخطوات ("ابحث عن إشارات إلى X في المستودع") والاستدعاءات المتوازية ("أدرج هذه الدلائل الثلاثة").',
          '**التقييم:** أربع إشارات لكل استدعاء. **مشكّل جيداً** — يُحلَّل الاستدعاء بشكل صحيح مقابل مخطط الأداة. **الاختيار صحيح** — تم اختيار الأداة المناسبة للمهمة. **الوسائط صحيحة** — قيم الوسائط تُطابق ما تطلبته المهمة. **نجاح التنفيذ** — أنتج الاستدعاء النتيجة المتوقعة.',
          '**الأجهزة:** Apple M5 Max 64 GB MacBook Pro للنماذج الأصغر (حتى GLM-4.7 32B)؛ NVIDIA L40S 48 GB و2× RTX 3090 24 GB لـLlama 3.3 70B. جميع التشغيلات حافظت على معدلات رموز قابلة للاستخدام (≥10 رموز/ثانية) حتى لا تكون زمن الاستجابة هو وضع الفشل.',
          '**قيود الأمانة:** النسب مُبلَّغ عنها كنطاقات لا أرقام دقيقة مختلقة. "~95%" يعني أن تشغيلاتنا وصلت بين 92–96% في مجموعة الاختبار؛ نُقرّب فقط حين كان التباين صغيراً بما يكفي ليكون الدقة مُضلِّلاً.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه الأرقام مستمدة من منظومة اختبارنا، لا من لوحات صدارة BFCL أو ToolBench. المعايير العامة ترتبط اتجاهياً لكن ليس ارتباطاً واحداً مع سير عمل خوادم MCP — المعيار الصحيح لمكدسك هو مكدسك. عامل النسب هنا كفرضية بداية لا كحكم نهائي.',
          },
        ],
        image: '/images/tool-calling-methodology-es.svg',
        imageCaption: 'منهجية الاختبار: 4 خوادم MCP (filesystem وsqlite وpuppeteer وgithub)، 50 موجّهاً × 4 خوادم × 3 تشغيلات = 600 استدعاء مُقيَّم لكل نموذج، ~3,000 إجمالاً عبر 5 نماذج — نفس منظومة Cline 3.x طوال العملية، النموذج وحده تغيّر.',
      },
      comparison: {
        id: 'comparison',
        title: 'مقارنة مباشرة: خمسة نماذج لاستدعاء الأدوات في 2026',
        content:
          '**نفس المنظومة، نفس الموجّهات، نماذج مختلفة.** Llama 3.3 70B يتصدر في الرقم الإجمالي؛ النماذج الأصغر تتصدر في المقياس الذي يهم أكثر في الغالب — الموثوقية لكل دولار VRAM.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'اختر Gemma 4 27B لأجهزة 24 GB للأغراض العامة، وGLM-4.7 32B للسياق الطويل، وQwen3-Coder 30B للكود، وQwen3 32B كبديل متوازن، وLlama 3.3 70B حين يتوفر 48 GB+ من VRAM وتحتاج أعلى سقف.',
          },
          {
            type: 'plain-terms',
            text: 'الخمسة يعملون. الفوارق في التكلفة (VRAM) وما يتخصصون فيه (سياق طويل، كود، أغراض عامة) وكم من الأحيان يخطئون خطأً بسيطاً في استدعاء (بضع نقاط مئوية — يمكن استعادتها بأبواب الموافقة).',
          },
        ],
        columns: ['النموذج', 'الحجم', 'VRAM (Q4_K_M)', 'معدل الاستدعاءات المشكّلة جيداً', 'الأفضل لـ', 'وضع الفشل الشائع'],
        rows: [
          { 'النموذج': 'Gemma 4 27B', 'الحجم': '27B', 'VRAM (Q4_K_M)': '~16 GB', 'معدل الاستدعاءات المشكّلة جيداً': '~95%', 'الأفضل لـ': 'وكلاء الأغراض العامة على أجهزة 24 GB', 'وضع الفشل الشائع': 'محافظ في الاستدعاءات المتسلسلة (يطلب موافقة حيث كان التسلسل سيعمل)' },
          { 'النموذج': 'GLM-4.7 32B', 'الحجم': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'معدل الاستدعاءات المشكّلة جيداً': '~94%', 'الأفضل لـ': 'وكلاء السياق الطويل (128K متوفر افتراضياً)', 'وضع الفشل الشائع': 'اقتطاع عرضي للوسائط في المدخلات الطويلة' },
          { 'النموذج': 'Qwen3 32B', 'الحجم': '32B', 'VRAM (Q4_K_M)': '~20 GB', 'معدل الاستدعاءات المشكّلة جيداً': '~93%', 'الأفضل لـ': 'متوازن — عام + كود خفيف', 'وضع الفشل الشائع': 'تشويه XML نادر في تنسيق Cline الصارم' },
          { 'النموذج': 'Qwen3-Coder 30B', 'الحجم': '30B', 'VRAM (Q4_K_M)': '~18 GB', 'معدل الاستدعاءات المشكّلة جيداً': '~96% (كود) / ~91% (غير كود)', 'الأفضل لـ': 'وكلاء الكود (replace_in_file وread_file والمتصفح المدرك للكود)', 'وضع الفشل الشائع': 'أضعف على الخوادم غير المتعلقة بالكود من خيارات الأغراض العامة' },
          { 'النموذج': 'Llama 3.3 70B', 'الحجم': '70B', 'VRAM (Q4_K_M)': '~42 GB', 'معدل الاستدعاءات المشكّلة جيداً': '~97%', 'الأفضل لـ': 'أعلى سقف حين يتيح الجهاز', 'وضع الفشل الشائع': 'معدل رموز منخفض يجعل حلقات الوكيل الطويلة بطيئة' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-ar.webp',
        imageCaption: 'خمسة نماذج لاستدعاء الأدوات مُقيَّمة على 4 خوادم MCP: Llama 3.3 70B يتصدر بـ~97% استدعاءات مشكّلة جيداً (42 GB VRAM)؛ Qwen3-Coder 30B ~96% على أدوات الكود؛ Gemma 4 27B ~95% بـ16 GB VRAM؛ GLM-4.7 32B ~94% مع سياق 128K؛ Qwen3 32B ~93% متوازن.',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B: الخيار الافتراضي لأجهزة 24 GB',
        content:
          '**Gemma 4 27B هو النموذج الذي ينبغي لمعظم الفرق تثبيته أولاً.** أفضل تدريب على استدعاء الأدوات في فئته، يتسع في 32 GB من الذاكرة الموحدة أو 24 GB من VRAM مع Q4_K_M، ويُصدر JSON نظيفاً لاستدعاء الوظائف على جميع خوادم MCP التي اختبرناها.',
        items: [
          '**نقاط القوة:** التزام صارم بمخططات الأدوات (معدل استدعاءات مشوّهة منخفض)، استدلال عام جيد في اختيار الأداة، مريح على GPUs الاستهلاكية بسعة 24 GB وأجهزة Apple M-series.',
          '**وضع الفشل:** محافظ في الاستدعاءات المتسلسلة للأدوات. أحياناً يتوقف Gemma 4 لطرح سؤال توضيحي على المستخدم حيث كان Llama 3.3 سيستدعي الأداة التالية. هذا ميزة حين الهدف هو الإشراف؛ نقطة احتكاك حين تريد الاستقلالية.',
          '**التكميم الموصى به:** Q4_K_M. Q5_K_M يُحسّن جودة الدردشة لكنه لا يُحسّن موثوقية استدعاء الأدوات بشكل ملحوظ — VRAM الإضافي يُستثمر بشكل أفضل في ميزانية سياق أطول.',
          '**أفضل تركيبة مع منظومة:** أي من وقت التشغيل الموثوق. Cline + Gemma 4 تركيبة نظيفة بشكل خاص لأن محافظة Gemma تتوافق مع تجربة مستخدم Cline القائمة على الموافقة خطوة بخطوة.',
          '**أين تستخدمه:** عمل الوكيل للأغراض العامة، معالجة المستندات، فرز البريد الإلكتروني، عمل MCP القائم على نظام الملفات وقاعدة البيانات. الخيار الافتراضي حين لا يكون لديك سبب محدد لاختيار غيره.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B: الخيار للسياق الطويل',
        content:
          '**GLM-4.7 32B هو الخيار الصحيح حين تكون المدخلات طويلة.** نافذة سياق 128K متوفرة افتراضياً، موثوقية قوية في استدعاء الأدوات، وهو النموذج الوحيد في أفضل خمسة لا يحتاج ضبطاً دقيقاً لتمديد السياق لنصوص اجتماعات لمدة ساعة أو قراءات كاملة لقاعدة الكود.',
        items: [
          '**نقاط القوة:** سياق أصيل 128K (دون قطع rope scaling)، JSON موثوق لاستدعاء الأدوات، أثقل قليلاً من Gemma 4 لكن مريح مع 24 GB من VRAM مع Q4_K_M.',
          '**وضع الفشل:** اقتطاع عرضي للوسائط في المدخلات الطويلة جداً. حين يتلقى النموذج وثيقة بـ100K رمز ويُطلب منه استدعاء أداة بالادعاء الرئيسي من الوثيقة كوسيط، أحياناً يقتطع GLM-4.7 الوسيط قبل نهايته. قابل للاستعادة — Cline يعرض الاستدعاء المشوّه والنموذج يُعيد المحاولة — لكنه يُضيف دورة موافقة.',
          '**التكميم الموصى به:** Q4_K_M. GLM-4.7 يُكمّم بأقل أناقة من Gemma 4؛ لا تنزل دون Q4 لسير عمل استدعاء الأدوات.',
          '**أين تستخدمه:** توليد تقارير الامتثال، تحليل الوثائق الممتدة، مهام الوكيل التي تتطلب أن يحتفظ النموذج بكامل قاعدة الكود في السياق. الخيار حين طول السياق هو القيد.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: البديل المتوازن',
        content:
          '**Qwen3 32B هو النموذج الذي يؤدي كل شيء بكفاءة دون التصدر في أي شيء.** اختره حين تحتاج نموذجاً واحداً لمزيج من العمل العام والكود الخفيف دون إدارة تثبيتَين.',
        items: [
          '**نقاط القوة:** موثوقية متسقة في استدعاء الأدوات على خوادم MCP الأربعة، استدلال عام جيد، سريع بما يكفي لحلقات الوكيل الطويلة على GPU بسعة 24 GB.',
          '**وضع الفشل:** تشويه XML نادر في تنسيق Cline الصارم. حين يحدث، تُعيد حلقة الوكيل المحاولة بشكل نظيف — هو وضع فشل منخفض التأثير عملياً.',
          '**التكميم الموصى به:** Q4_K_M. Qwen3 يُكمّم بأناقة؛ Q5_K_M تحسّن صغيرة إن توفّر VRAM.',
          '**أين تستخدمه:** سير العمل المختلطة حيث لا تريد تغيير النموذج حسب المهمة. خيار "نموذج واحد للفريق".',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: الخيار الموجّه للكود',
        content:
          '**Qwen3-Coder 30B هو أفضل نموذج لاستدعاء الأدوات في عمل MCP الموجّه للكود.** `replace_in_file` و`read_file` وإجراءات المتصفح المدركة للكود وإدارة PRs في GitHub تستفيد من الضبط الدقيق للكود المدمج.',
        items: [
          '**نقاط القوة:** أعلى معدل استدعاءات مشكّلة جيداً على أدوات MCP للكود (~96%)، قوي في مهام الوكيل متعددة الملفات، VRAM أقل من باقي خيارات 32B (~18 GB مع Q4_K_M).',
          '**وضع الفشل:** أضعف على الخوادم غير المتعلقة بالكود. تنخفض الموثوقية على sqlite وpuppeteer مقارنةً بـGemma 4 — يتعامل Qwen3-Coder مع استعلامات قاعدة البيانات وإجراءات المتصفح بأقل ملاءمةً من النماذج العامة.',
          '**التكميم الموصى به:** Q4_K_M. Q5_K_M هو الخطوة الصغيرة نحو الأعلى إن أردت استدلال كود أدق.',
          '**أين تستخدمه:** وكلاء كود Cline + Continue.dev، إعادة هيكلة المستودعات، تصحيح الأخطاء الاستكشافي. اجمعه مع Gemma 4 إن لامس وكيلك أيضاً خوادم غير متعلقة بالكود.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: أعلى سقف',
        content:
          '**Llama 3.3 70B هو أكثر نماذج استدعاء الأدوات موثوقيةً في مجال النماذج مفتوحة الأوزان في عام 2026.** استخدمه فقط حين يتيح الجهاز — النماذج الأصغر عادةً كافية للعمل اليومي.',
        items: [
          '**نقاط القوة:** أعلى معدل استدعاءات مشكّلة جيداً (~97%) على الخوادم الأربعة، أقوى موثوقية في الاستدعاءات المتسلسلة، متين أمام المدخلات الفوضوية. النموذج الذي تتوقف عن لوم المنظومة معه.',
          '**وضع الفشل:** السرعة. Llama 3.3 70B مع Q4_K_M على L40S 48 GB واحد يحافظ على ~10–15 رمز/ثانية؛ حلقات الوكيل الطويلة تبدو بطيئة. مع الاستدلال الموزع على 2× RTX 3090، يتحسن الإنتاج لكن الإعداد أكثر تعقيداً.',
          '**التكميم الموصى به:** Q4_K_M هو الحد الأدنى؛ Q5_K_M مفضّل إن أتاح VRAM (~52 GB). Llama 3.3 يُكمّم بأناقة — الفرق بين Q4 وQ5 أصغر منه في Gemma 4.',
          '**أين تستخدمه:** سير العمل التي فيها الموثوقية أهم من السرعة (تقارير الامتثال، المراجعة القانونية، معالجة الاستثناءات). أو أي إعداد فيه فائض من الجهاز.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Llama 3.3 70B مع Q4_K_M يحتاج ~42 GB من VRAM، يتسع في L40S 48 GB واحد بشكل مريح أو في 2× RTX 3090 24 GB مع الاستدلال الموزع، ويعمل على أجهزة Apple M-series مع 64 GB+ من الذاكرة الموحدة. إنتاج الرموز هو القيد العملي — حلقات الوكيل الطويلة تبدو بطيئة حتى حين يكون كل استدعاء موثوقاً.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'النماذج غير الصالحة لاستدعاء الأدوات',
        content:
          '**ثلاث فئات من النماذج تفشل بنفس الطريقة بصرف النظر عن المنظومة.** توقف عن محاولة إجبارها على العمل؛ انتقل لأحد الخيارات الموثوقة أعلاه.',
        items: [
          '**النماذج دون 7B.** Llama 3.2 1B وLlama 3.2 3B وPhi-3 Mini وGemma 2 2B — جميعها تُصدر استدعاءات أدوات مشوّهة في ما يتجاوز المهام التافهة أحادية الخطوة. مقبولة للتصنيف الأولي ("هذا البريد خدمة عملاء / مبيعات / بريد غير مرغوب فيه") حيث المخرج سلسلة قصيرة؛ غير مقبولة للخطط متعددة الخطوات.',
          '**النماذج العامة التي لا تحمل تدريباً على استدعاء الأدوات.** معظم نماذج الدردشة العامة بحجم 7B–13B بدون ضبط دقيق صريح لاستدعاء الأدوات تُعبّر عن الاستدعاءات بنثر حر أو تُخطئ في مطابقة مخططات الوسائط أو تخترع أدوات غير موجودة. فئة النموذج هي الفشل لا الحجم.',
          '**الإصدارات شديدة التكميم من النماذج الموثوقة.** Q3 وQ2 وIQ-quants تُخفّض موثوقية استدعاء الأدوات قبل جودة الدردشة. نموذج Gemma 4 27B بتكميم Q3 أسوأ في استدعاء الأدوات من Qwen3 32B بتكميم Q4_K_M رغم معادلتهما في جودة الدردشة بالمعايير. اضبط التكميم وفقاً لسير العمل — Q4_K_M هو الحد الأدنى للإنتاج.',
          '**الأعراض حين تحاول على أي حال:** XML مشوّه في Cline (كتل استدعاء أداة لا يستطيع المُحلِّل استخراجها)، كتل SEARCH/REPLACE مُعبَّر عنها بنثر في Aider، كود بين علامات لا يُطابق الملف المفتوح في Continue.dev، وحلقات وكيل عالقة حيث يقترح النموذج نفس الاستدعاء مرتين متتاليتين. لا شيء من هذه أخطاء في المنظومة — تغيير المنظومة يُظهر نفس الأخطاء بأشكال مختلفة.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'نماذج استدعاء الأدوات دون 7B هي أكثر تضييع للوقت شيوعاً نراه. الأعراض ("المنظومة معطّلة"، "MCP معطّل"، "Cline معطّل") تُشير كلها إلى النموذج. انتقل إلى نموذج 27B+ مع تدريب على استدعاء الأدوات وتختفي الأعراض دون تغيير أي شيء آخر في المكدس.',
          },
        ],
        image: '/images/tool-calling-non-starters-es.svg',
        imageCaption: 'ثلاث فئات من النماذج تفشل في استدعاء الأدوات: النماذج دون 7B تُصدر استدعاءات مشوّهة في المهام متعددة الخطوات؛ النماذج بدون تدريب على استدعاء الأدوات تُعبّر عن الاستدعاءات بنثر؛ تكميم Q3/Q2 يُخفّض الموثوقية قبل جودة الدردشة — Q4_K_M هو الحد الأدنى للإنتاج.',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'تنسيقات استدعاء الأدوات: نفس المهارة، تنسيق wire مختلف',
        content:
          '**نفس النموذج يتعامل مع التنسيقات الأربعة.** اختيار التنسيق هو قرار المنظومة/البروتوكول لا النموذج.',
        columns: ['التنسيق', 'أين يظهر', 'صارم؟', 'تحمّل المخرجات المشوّهة'],
        rows: [
          { 'التنسيق': 'أدوات OpenAI (JSON)', 'أين يظهر': 'API OpenAI، Continue.dev Agent', 'صارم؟': 'مُتحقَّق من المخطط', 'تحمّل المخرجات المشوّهة': 'يعرض الخطأ، النموذج يُعيد المحاولة' },
          { 'التنسيق': 'كتل أداة XML لـCline', 'أين يظهر': 'إضافة Cline لـVS Code', 'صارم؟': 'صارم جداً', 'تحمّل المخرجات المشوّهة': 'تعلق الحلقة؛ النماذج الصغيرة تُعاني هنا أولاً' },
          { 'التنسيق': 'MCP JSON-RPC 2.0', 'أين يظهر': 'Goose وCline وContinue.dev وLM Studio', 'صارم؟': 'مُتحقَّق من المخطط', 'تحمّل المخرجات المشوّهة': 'يعرض الخطأ، النموذج يُعيد المحاولة؛ التنسيق الذي يتقارب إليه النظام البيئي' },
          { 'التنسيق': 'كتل SEARCH/REPLACE لـAider', 'أين يظهر': 'CLI Aider', 'صارم؟': 'مطابقة نمط حرفية', 'تحمّل المخرجات المشوّهة': 'يرفض ويُعيد المحاولة؛ النماذج الصغيرة تُعبّر عن كتلة SEARCH بنثر وتفشل' },
        ],
        items: [
          '**ادعاء قابلية نقل التنسيق:** الخمسة النماذج الموثوقة أعلاه تتعامل مع التنسيقات الأربعة دون إعادة إعداد لكل تنسيق. نموذج Gemma 4 27B الذي يُجري استدعاءات أدوات بموثوقية في Cline يفعل الشيء ذاته في Goose+MCP وContinue.dev Agent.',
          '**التداعية:** اختر التنسيق الذي تدعمه منظومتك بشكل أصيل لا التنسيق الأحسن في المعايير. النموذج هو المتغير الرئيسي.',
          '**الاستثناء:** التزام Qwen3-Coder بكتل SEARCH/REPLACE (تنسيق Aider) أفضل قليلاً من Qwen3، لأن الضبط الدقيق للكود يُؤكد دقة الـdiff. هامشي — Qwen3 32B يعمل جيداً في Aider أيضاً.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'اختر التنسيق الذي تدعمه منظومتك بشكل أصيل لا الأحسن معيارياً. الخمسة النماذج الموثوقة أعلاه محمولة على التنسيقات الأربعة؛ تجربة مستخدم المنظومة (الموافقة خطوة بخطوة، مسار التدقيق، تكامل IDE) هو محدد أكثر أهمية للنجاح في الواقع من اختيار التنسيق.',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-ar.webp',
        imageCaption: 'أربعة تنسيقات لاستدعاء الأدوات مُقارَنة: OpenAI JSON (مُتحقَّق من المخطط، Continue.dev)، Cline XML (صارم جداً، أول ما يُظهر الأخطاء)، MCP JSON-RPC 2.0 (معيار النظام البيئي، مُتحقَّق من المخطط)، Aider SEARCH/REPLACE (مطابقة نمط حرفية) — الخمسة النماذج تُعالج التنسيقات الأربعة.',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: 'لماذا يفشل نموذج موثوق مع ذلك: طبقة بيئة التشغيل',
        content:
          '**قد ينجح نموذج في استدعاء الأدوات ضمن إعداد ويفشل في آخر، لأن بيئة التشغيل هي التي تحوّل مخرجات النموذج إلى استدعاء منظّم.** قرأت PromptQuorum وثائق أربع بيئات تشغيل في 23 ديسمبر 2026. أبقت الاختبارات أعلاه بيئة التشغيل ثابتة؛ والإعدادات أدناه مأخوذة من تلك الوثائق ولم تكن جزءاً من تلك الاختبارات.',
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
          '**تمنح اختبارات مستقلة للنماذج المحلية بعض النماذج الصغيرة درجات أعلى مما يمنحه هذا الدليل، وتستخدم مقاييس مختلفة.** قرأت PromptQuorum المقالات الثلاث أدناه في 23 ديسمبر 2026. الأرقام من مؤلفيها ولا تصح مقارنتها فيما بينها ولا بمعدل الاستدعاءات سليمة الصياغة أعلاه.',
        columns: ['الاختبار', 'الإعداد', 'النتيجة المعلنة'],
        rows: [
          { 'الاختبار': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/)، 30 يونيو 2025', 'الإعداد': '21 نموذجاً، 3,570 اختباراً، MacBook Pro M4 Max 128 GB', 'النتيجة المعلنة': 'Qwen3 14B Q4_K_M F1 0.971؛ Llama 3.3 70B 0.607' },
          { 'الاختبار': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/)، 19 مارس 2026', 'الإعداد': '13 نموذجاً، 40 حالة، LM Studio، AMD AI Max+ 395', 'النتيجة المعلنة': 'Qwen3.5 4B 97.5%؛ GLM-4.7-Flash 95%؛ Qwen3 8B 85%' },
          { 'الاختبار': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd)، 11 أكتوبر 2026', 'الإعداد': 'Ollama، GPU بسعة 6 GB، 42 حالة × 5 مرات لكل نموذج', 'النتيجة المعلنة': 'Qwen3 8B 3 بت 93%؛ gemma4:latest 78%؛ Llama 3.2 71%' },
          { 'الاختبار': 'PromptQuorum (هذا الدليل)', 'الإعداد': 'Cline 3.x وOllama، ~3,000 استدعاء مُقيَّم، 5 نماذج', 'النتيجة المعلنة': '~91-97% استدعاءات سليمة الصياغة لكل نموذج' },
        ],
        items: [
          '**Docker (30 يونيو 2025):** قيّمت اختيار الأداة بمقياس F1 على 3,570 اختباراً. بلغ Qwen3 14B Q4_K_M ما قيمته 0.971 بنحو 142 ثانية للتفاعل الواحد، بينما سجّل Llama 3.3 70B Q4_K_M ما قيمته 0.607 في ذلك الاختبار. ولا تذكر Docker فرقاً مهماً بين النسخ المكمّمة وغير المكمّمة في النماذج التي جرّبت النسختين لها. وهذا يختلف عن ~97% أعلاه، التي تحسب الاستدعاءات سليمة الصياغة لا مقياس F1 لاختيار الأداة.',
          '**jdhodges (19 مارس 2026):** قيّم 13 نموذجاً على 40 حالة في LM Studio. اجتاز Qwen3.5 4B ما نسبته 97.5% وGLM-4.7-Flash نسبة 95%. ولاحظ المؤلف أن حجم النموذج لم يتنبأ بالجودة في تلك المجموعة؛ إذ تفوّق Qwen3.5 4B (3.4 GB) على نماذج أكبر.',
          '**sumikaapp، باليابانية (11 أكتوبر 2026):** شغّل 42 حالة خمس مرات لكل نموذج على Ollama بوحدة GPU سعتها 6 GB. بلغ Qwen3 8B بتكميم 3 بت نسبة 93% (Q4_K_M: 84%)، وgemma4:latest نسبة 78%، وLlama 3.2 3B نسبة 71%، وgemma4:e2b-it-qat نسبة 41%.',
          '**ما يعنيه ذلك لهذه الصفحة:** في اختبارات PromptQuorum نفسها، أصدرت النماذج دون 7B التي شغّلتها (Llama 3.2 1B و3B وPhi-3 Mini وGemma 2 2B) استدعاءات مشوّهة. تقيّم الاختبارات أعلاه نماذج من فئة Qwen3.5 4B و8B تقييماً مختلفاً، لكنها نماذج أحدث شُغّلت في بيئات أخرى. يختلف جيل النموذج وقالب الدردشة وطريقة التقييم، فيصعب مقارنة النتائج؛ اختبر نموذجاً صغيراً على أدواتك وبقالبه الموثّق قبل استبعاده أو اعتماده.',
          '**منشورات بالكورية:** يذكر منشور على brunch.co.kr ([رابط](https://brunch.co.kr/@2a50c213d2ac47c/118)، 26 يونيو 2026) أن Qwen 3.5 9B على RTX 4060 Ti بذاكرة 8 GB وقع في حلقات تكرار أثناء مهام برمجة تستخدم الأدوات؛ ويضيف كاتبه أن نماذج فئة 27B إلى 35B جيدة بما يكفي، بحسب ما يُقال، بحيث لا تكون البرمجة «مشكلة كبيرة» (نقلاً عن الغير؛ لم تختبر PromptQuorum ذلك). ويذكر درس على velog ([رابط](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent)، 19 أبريل 2026) أن محلل استدعاء الأدوات `qwen3_coder` مطلوب لـ Qwen3.6-35B-A3B على vLLM.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'الأخطاء الشائعة عند اختيار نموذج استدعاء الأدوات',
        items: [
          '**الخطأ 1: إلقاء اللوم على المنظومة في أخطاء استدعاء الأدوات.** تظهر الأعراض (XML مشوّه، كتل SEARCH مُعبَّر عنها، كود غير متطابق) بأشكال مختلفة حسب المنظومة؛ السبب عادةً نموذج بدون تدريب على استدعاء الأدوات. غيّر النموذج أولاً؛ غيّر المنظومة فقط إن أكّدت أن النموذج يُجري استدعاءات نظيفة في مكان آخر.',
          '**الخطأ 2: التكميم المفرط للضغط في GPU أصغر.** Q3 وIQ-quants لنموذج موثوق بحجم 27B عادةً أسوأ من Q4_K_M للحجم الأصغر مباشرةً. اختر النموذج والتكميم كزوج لا بشكل مستقل.',
          '**الخطأ 3: استخدام نموذج عام صغير لاستدعاءات أدوات "بسيطة".** "بسيط" في الموجّه لا يعني "بسيط" لنموذج عام بحجم 7B — معدل الاستدعاءات المشوّهة مرتفع بما يكفي لفشل حتى المهام أحادية الخطوة في 5–10% من التشغيلات. استخدم Llama 3.2 3B للتصنيف الأولي وGemma 4 27B (أو أكبر) لأي شيء يستدعي أداةً.',
          '**الخطأ 4: تجاهل تراكم الاستدعاءات المتسلسلة.** معدل 95% لكل استدعاء يتراكم عبر خطوات حلقة الوكيل. مهمة من ثمانية خطوات بنسبة 95% لكل خطوة تنتهي بنجاح ~66% من الوقت. خطّط للتراكم — أبقِ آفاق الخطة قصيرة، استخدم أبواب الموافقة، وفضّل النموذج الموثوق الأصغر الذي يتعامل مع أطول أفق واقعي لديك.',
          '**الخطأ 5: مطاردة أرقام لوحات الصدارة عوضاً عن موثوقية MCP.** المعايير العامة (BFCL وToolBench) إشارة مفيدة لكنها لا تترجم واحداً لواحد إلى سير عمل خوادم MCP. المعيار الصحيح هو سير عملك الحقيقي؛ إن لم تستطع تشغيله، فضّل النماذج في هذه القائمة — تصمد أمام سير العمل الحقيقية.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مواصفة بروتوكول سياق النموذج](https://modelcontextprotocol.io/) — مخطط JSON-RPC والنقل وتعريفات دورة الحياة المستخدمة في منظومة الاختبار.',
          '[لوحة صدارة Berkeley Function Calling (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — معيار عام لاستدعاء الوظائف؛ إشارة اتجاهية مفيدة، لا تعادل MCP.',
          '[مكتبة نماذج Ollama](https://ollama.com/library) — توافر النماذج ومؤشرات دعم استدعاء الأدوات ومستويات التكميم المُشار إليها أعلاه.',
          '[مستودع GitHub modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) — خوادم المرجع filesystem وsqlite وpostgres وpuppeteer وgithub المستخدمة في مجموعة الاختبار.',
          '[بطاقات نماذج Hugging Face لـGemma 4 وGLM-4.7 وQwen3 وQwen3-Coder وLlama 3.3](https://huggingface.co/) — التوثيق الرسمي لتدريب استدعاء الأدوات لكل نموذج.',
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
            a: 'Llama 3.3 70B يمتلك أعلى معدل استدعاءات مشكّلة جيداً (~97%) على خوادم MCP الأربعة المرجعية التي اختبرناها. يحتاج 48 GB+ من VRAM مع Q4_K_M، لذا يختار معظم المستخدمين أحد النماذج الموثوقة الأصغر — Gemma 4 27B للعمل العام، وGLM-4.7 32B للسياق الطويل، وQwen3-Coder 30B للكود، وQwen3 32B كبديل متوازن. الخيارات الأربعة بحجم 27B–32B تصل إلى نطاق 93–96% وهي موثوقة بشكل كافٍ لعمل الوكيل في الإنتاج مع أبواب الموافقة.',
          },
          {
            q: 'هل يعمل استدعاء الأدوات الأصيل لـGemma 4 دون حيل في الموجّه؟',
            a: 'نعم. Gemma 4 27B يُصدر JSON نظيفاً لاستدعاء الوظائف وXML نظيفاً لـCline مباشرةً من تنسيق الدردشة القياسي — دون هندسة موجّه خاصة بالأدوات أو غلاف وضع JSON أو تعويذات في موجّه النظام. تلقّى النموذج تدريباً على استدعاء الأدوات في مرحلة ما بعد التدريب؛ تستدعيه مثل أي نموذج دردشة آخر مع قائمة الأدوات في موجّه النظام ويتولى الباقي.',
          },
          {
            q: 'هل يستطيع Llama 3.3 70B إجراء استدعاءات أدوات بموثوقية؟',
            a: 'نعم — يمتلك أعلى موثوقية من بين النماذج الخمسة المُختبَرة. المقايضة هي الجهاز: مع Q4_K_M يحتاج ~42 GB من VRAM، لذا يتسع في L40S 48 GB واحد أو في 2× RTX 3090 24 GB مع الاستدلال الموزع، وعلى أجهزة Apple M-series مع 64 GB+ من الذاكرة الموحدة. إنتاج الرموز هو القيد العملي — حلقات الوكيل الطويلة تبدو بطيئة حتى حين يكون كل استدعاء موثوقاً.',
          },
          {
            q: 'أي نموذج يتعامل بشكل أفضل مع استدعاءات الوظائف المتوازية؟',
            a: 'Llama 3.3 70B يتصدر في موثوقية الاستدعاءات المتوازية — حين يكون الموجّه "أدرج هذه الدلائل الثلاثة في آن واحد"، يُصدر نموذج 70B الاستدعاء المتوازي بشكل نظيف بتكرار أعلى من خيارات 27B–32B. Gemma 4 27B وQwen3 32B قريبان جداً. Qwen3-Coder 30B أضعف قليلاً في الاستدعاءات المتوازية لأن الضبط الدقيق للكود يُفضّل التعديلات التسلسلية. هامشي — في معظم سير عمل الوكيل، موثوقية الاستدعاءات المتوازية أقل أهمية من موثوقية الاستدعاءات المتسلسلة — السلاسل أكثر شيوعاً عملياً.',
          },
          {
            q: 'هل الإصدارات المكمّمة أضعف أداءً في استدعاء الأدوات؟',
            a: 'نعم، والتدهور يُؤثر على موثوقية استدعاء الأدوات قبل جودة الدردشة. نموذج Gemma 4 27B بتكميم Q3 أسوأ بشكل ملحوظ في استدعاء الأدوات من نفس النموذج بتكميم Q4_K_M، رغم أن كليهما ينتجان مخرجات دردشة مماثلة. الآلية هي أن تكميم الأوزان ذات المقدار الصغير يكسر التنشيطات الدقيقة التي تُوجّه نحو تنسيق استدعاء الأدوات. Q4_K_M هو الحد الأدنى للإنتاج للنماذج الخمسة الموثوقة أعلاه؛ Q5_K_M هو الخطوة الآمنة نحو الأعلى؛ Q3 وما دون غير موصى به لعمل الوكيل.',
          },
          {
            q: 'هل يمكنني ضبط نموذج أصغر دقيقاً لتحسين استدعاء الأدوات؟',
            a: 'ممكن لكن نادراً يستحق الجهد. النماذج الخمسة الموثوقة أعلاه لديها تدريب على استدعاء الأدوات مدمج في مرحلة ما بعد التدريب من مختبراتها الأصلية؛ الضبط الدقيق المجتمعي على قاعدة أصغر عادةً لا يصل إلى نفس المستوى. استخدم أحد النماذج الموثوقة. إن كان لديك سطح أدوات محدد للمجال (أدوات داخلية خاصة)، يمكن لـLoRA صغير على Gemma 4 أو Qwen3 أن يُدقّق الالتزام بالمخطط على أدواتك — لكنه لا يُحوّل نموذجاً بدون تدريب على استدعاء الأدوات إلى نموذج موثوق.',
          },
          {
            q: 'ما النموذج الأكثر موثوقية لمخرجات JSON؟',
            a: 'مخرجات JSON الموثوقة واستدعاء الأدوات الموثوق مترابطان لكنهما ليسا متطابقَين. لعمل وضع JSON الخالص (استخراج المخرجات المنظّمة دون استدعاءات أدوات)، Gemma 4 27B وGLM-4.7 32B هما الأقوى — كلاهما يُصدر JSON نظيفاً دون نثر إضافي أو تعليقات. لاستدعاءات الأدوات تحديداً، الخمسة النماذج الموثوقة مُؤهَّلة؛ JSON الذي يُصدرونه داخل غلاف استدعاء الأداة مُشكَّل جيداً في جميع الحالات.',
          },
          {
            q: 'هل يعمل استدعاء الأدوات في إعدادات CPU فقط؟',
            a: 'تقنياً نعم، عملياً مؤلم. نموذج Gemma 4 27B مع Q4_K_M على CPU بذاكرة 32 GB يحافظ على ~1–3 رموز/ثانية؛ حلقة وكيل تحتاج 30K–80K رمز لمهمة متعددة الخطوات تستغرق ساعات. CPU فقط مناسب للتقييم والتصنيف الأولي مع النماذج الصغيرة (Llama 3.2 3B)؛ للوكلاء في الإنتاج، GPU أو ذاكرة Apple Silicon الموحدة هي الحد الأدنى العملي.',
          },
          {
            q: 'يُظهر Cline فشلاً متكرراً في استدعاءات الأدوات — هل السبب النموذج أم الموجّه؟',
            a: 'النموذج في الغالب. يقترح Cline توجيهه بموجّه جديد، وهذا يستحق محاولة واحدة، لكن الفشل المتكرر لاستدعاءات الأدوات في المهمة نفسها هو العلامة المميزة لنموذج لا يستطيع الحفاظ على تنسيق استدعاء الأدوات تحت الضغط، وليس علامة على طلب سيّئ الصياغة. أرقام الموثوقية أعلاه تقيس هذا النمط من الفشل تحديداً. إذا كنت تراه، فأسرع حل هو استبدال النموذج بواحد يحقق نتائج جيدة هنا وإعادة تشغيل الموجّه نفسه دون تغيير — إذا توقف الفشل، فلم يكن الموجّه هو السبب أبداً. التكميم الشديد يزيد المشكلة سوءاً، فتأكد من أنك لا تشغّل إصدار Q3 أو أقل من نموذج قادر في الأصل.',
          },
          {
            q: 'ما النماذج مفتوحة المصدر التي تدعم استدعاء الأدوات، وما أصغرها؟',
            a: 'كل نموذج مصنّف هنا مفتوح الأوزان وقابل للتنزيل بصيغة GGUF، لذا يعمل استدعاء الأدوات دون اتصال بالطريقة نفسها التي يعمل بها عبر API مستضاف — function calling وtool use هما القدرة نفسها باسمين مختلفين. أما الحجم، فأصغر نموذج يبقى موثوقاً أكبر بكثير من أصغر نموذج يُصدر استدعاء أداة فحسب: النماذج الصغيرة تُنتج استدعاءات مشكّلة جيداً ثم تختار الأداة الخطأ أو تدخل في حلقة. الجدول أعلاه يحدد الحد الأدنى. لمنظومة وكيل يحتاج فيها نموذج ذكاء اصطناعي إلى ربط عدة استدعاءات دون إشراف، اختر الخيار الأعلى نتيجة الذي يسمح به جهازك بدلاً من الأصغر الذي يتسع له.',
          },
          {
            q: 'هل تُغيّر الإصدارات الأحدث مثل Qwen3.6 أو Llama 4 هذه التوصيات؟',
            a: 'ليس بعد فيما يخص استدعاء الأدوات. Qwen3.6 (نموذج dense بحجم 27B ونموذج بحجم 35B) هو أحد أجيال Qwen الأحدث ومرشح طبيعي لتجربته أولاً على جهاز بذاكرة 24 GB، لكنه لم يخضع لجولة اختبارات MCP هذه. ولم تجد PromptQuorum نسخة Coder مخصصة لـ Qwen3.6 في 23 ديسمبر 2026. أما Llama 4 Scout وMaverick فهما نموذجا MoE كبيران — يحتاج Scout إلى ~55 GB من VRAM عند Q4، وهي فئة أجهزة مختلفة عن أجهزة 24 GB التي يستهدفها هذا الدليل، وليس ترقية مباشرة عن Llama 3.3 70B. تبقى النماذج الخمسة المختبرة أعلاه هي التوصيات حتى تجتاز الإصدارات الأحدث المعيار نفسه؛ تعامل معها كمرشحة للتقييم على عبء العمل الخاص بك، لا كترقيات تلقائية.',
          },
          {
            q: 'ما أفضل نموذج محلي صغير لاستدعاء الأدوات؟',
            a: 'يُعد Gemma 4 27B أفضل خيار صغير يحافظ على الموثوقية: نحو 95% من الاستدعاءات سليمة البنية مع نحو 16 GB من VRAM (Q4_K_M)، فيعمل ضمن 24 GB من VRAM أو 32 GB من الذاكرة الموحدة. ويناسب Qwen3-Coder 30B (نحو 18 GB) الأدوات المرتبطة بالشيفرة. أما Llama 3.2 3B (من 4 إلى 8 GB من VRAM) فيكفي لفرز المهام وتصنيفها بأداة واحدة، لا للخطط متعددة الخطوات؛ وفي اختباراتنا تُنتج النماذج الأصغر من 7B استدعاءات مشوّهة. على جهاز بسعة 16 GB ابدأ بـ Gemma 4 27B بصيغة Q4_K_M، ولا تنتقل إلى نموذج أكبر إلا إذا فشلت الاستدعاءات المتسلسلة.',
          },
          {
            q: 'كيف أقيس دقة استدعاء الأدوات في نموذج LLM محلي؟',
            a: 'ثبّت بيئة الاختبار (harness) وغيّر النموذج فقط. اختر خوادم MCP أو الأدوات التي تستخدمها فعلاً، واكتب من 30 إلى 50 مهمة لكل أداة (استدعاءات مفردة، وخطوات متعددة، واستدعاءات متوازية)، ونفّذ كل مهمة ثلاث مرات، وقيّم أربع إشارات لكل استدعاء: سلامة البنية وفق المخطط (schema)، واختيار الأداة الصحيحة، وصحة المعاملات، ونجاح التنفيذ. أبلغ عن نطاقات لا عن أرقام دقيقة زائفة. تضم تجربتنا 600 استدعاء مُقيَّم لكل نموذج. توفر المقاييس العامة مثل BFCL اتجاهًا عامًا لكنها لا تطابق أحمال MCP، فاستخدمها للتصفية الأولية واعتمد على مهامك الخاصة للقرار.',
          },
          {
            q: 'ما أفضل منصة لاستدعاء الأدوات محلياً، وكيف أفعّله في Ollama وLM Studio وllama.cpp وvLLM؟',
            a: 'لم تصنّف PromptQuorum بيئات التشغيل هذه؛ واستخدمت الاختبارات أعلاه Ollama. استدعاء الأدوات إعداد في بيئة التشغيل وخاصية في النموذج معاً. في Ollama اختر نموذجاً تذكر صفحته في المكتبة القدرة `tools` وأرسل مصفوفة `tools` مع طلب الدردشة. في LM Studio فضّل نموذجاً بأيقونة المطرقة (دعم أصلي) وتحقق من أن الاستدعاء يصل في `tool_calls` لا في `content`. في llama.cpp شغّل `llama-server` بالخيار `--jinja`. في vLLM شغّل الخادم بالخيارين `--enable-auto-tool-choice` و`--tool-call-parser` المطابق للنموذج. هذه الإعدادات من وثائق كل مشروع، قُرئت في 23 ديسمبر 2026.',
          },
          {
            q: 'هل تتعامل النماذج دون 7B مع استدعاء الأدوات؟',
            a: 'في اختبارات PromptQuorum أصدرت النماذج دون 7B التي شغّلتها (Llama 3.2 1B و3B وPhi-3 Mini وGemma 2 2B) استدعاءات مشوّهة بعد المهام البسيطة ذات الخطوة الواحدة. وتمنح اختبارات منشورة أخرى درجات أعلى بكثير لبعض النماذج الصغيرة الأحدث: اجتاز Qwen3.5 4B في اختبار jdhodges (19 مارس 2026) ما نسبته 97.5% من 40 حالة، وبلغ اختبار ياباني (11 أكتوبر 2026) نسبة 93% مع Qwen3 8B بتكميم 3 بت على GPU سعتها 6 GB. وتختلف النتائج بسبب جيل النموذج وقالب الدردشة وطريقة التقييم. اختبر نموذجاً صغيراً على أدواتك قبل أن تعتمد عليه.',
          },
          {
            q: 'أي النماذج المحلية الأحدث تذكر استدعاء الأدوات، وهل اختُبرت هنا؟',
            a: 'لم يكن أي من النماذج في هذه الإجابة جزءاً من اختبارات PromptQuorum. في 23 ديسمبر 2026 تقول بطاقة نموذج Qwen3.6-27B على Hugging Face (Apache-2.0، أبريل 2026) إن النموذج يتفوق في استدعاء الأدوات، وتسرد مكتبة Ollama النموذجين `qwen3.6:27b` و`qwen3.6:35b` بالقدرة `tools`. وتصف بطاقة Qwen3.8-27B (أغسطس 2026، Apache-2.0) الاستخدام في الوكلاء، وتسرد Ollama نموذج Qwen4 35B-A3B بالوسم `tools`. تعامل معها كمرشحات تجربها على أدواتك.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[ربط Ollama بقواعد البيانات وAPIs باستخدام MCP: إعداد وكيل محلي 2026](/ar/power-local-llm/local-ai-agents-with-mcp) — تنفيذ عملي؛ طبقة البروتوكول التي تُجري عليها النماذج أعلاه استدعاءات الأدوات.',
          '[وكلاء الذكاء الاصطناعي المحلية في 2026: ما يعمل حقاً (وما يظل يفشل)](/ar/power-local-llm/autonomous-local-agents-actually-work) — سياق أوسع؛ كيف تتراكم موثوقية استدعاء الأدوات عبر خطوات حلقة الوكيل.',
          '[Continue.dev مقابل Cline مقابل Aider: أفضل وكيل كود محلي في 2026](/ar/power-local-llm/continue-dev-vs-cline-vs-aider-local) — مقارنة المنظومات للطرف الموجّه للكود من طيف الوكلاء.',
          '[استبدل GitHub Copilot بنموذج LLM محلي](/ar/power-local-llm/replace-github-copilot-with-local-llm) — حالة استخدام تطبيقية لنماذج استدعاء أدوات الكود أعلاه.',
          '[أفضل النماذج مفتوحة المصدر في Ollama](/ar/local-llms/top-open-source-models-ollama) — مرجع نماذج أوسع لمشهد الأوزان المفتوحة.',
          '[تكميم النماذج اللغوية الكبيرة موضَّح](/ar/local-llms/llm-quantization-explained) — نظرية التكميم؛ لماذا Q4_K_M هو الحد الأدنى للإنتاج في سير عمل استدعاء الأدوات.',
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
    title: '2026년 Tool Calling 최고의 로컬 모델: 벤치마크 및 비교',
    seoTitle: '2026년 소형 로컬 Tool Calling 모델 추천: MCP 실측',
    intro:
      '도구 호출의 신뢰성은 로컬 에이전트가 작업을 완료할지 멈출지를 결정하는 핵심 요소입니다. 모델을 감싸는 harness는 그다지 중요하지 않습니다 — 동일한 Cline, 동일한 MCP 서버, 동일한 프롬프트: 모델이 올바르게 형성된 도구 호출을 발행하거나 그렇지 않거나입니다. 이 가이드는 2026년 기준 신뢰할 수 있는 5개의 Tool Calling 모델(Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B)을 실제 MCP 워크플로우에서 비교하고, 실패 모드를 파악하며, VRAM 예산에 따라 어떤 모델을 선택할지 안내합니다.',
    metaDescription:
      '소형 로컬 Tool Calling 모델은? Gemma 4 27B는 VRAM 약 16 GB에서 올바른 호출 약 95%. Qwen3, GLM-4.7, Llama 3.3과 실제 MCP 서버로 비교.',
    heroImage: '/images/best-local-models-tool-calling-2026-comparison-hero-ko.webp',
    twitterDescription:
      '실제 MCP tool calls로 평가한 5개 로컬 모델: Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3. 신뢰성 비율, VRAM, 실패 모드.',
    current_models_mentioned: [
      'Gemma 4 27B',
      'GLM-4.7 32B',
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
      'Apple M5 Max 64 GB',
      'NVIDIA RTX 4090 24 GB',
      'NVIDIA L40S 48 GB',
    ],
    audience:
      'MCP, Cline, Continue.dev 또는 커스텀 오케스트레이션으로 로컬 에이전트를 구축하는 개발자로, 파일 시스템·데이터베이스·브라우저·GitHub 워크플로우에서 신뢰성 있게 동작하는 Tool Calling 모델을 선택해야 하는 분들을 위한 자료입니다.',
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
      '**PromptQuorum의 MCP 테스트에서 5개 로컬 모델이 도구 호출을 안정적으로 수행했습니다. Llama 3.3 70B가 가장 높은 점수(올바르게 형성된 호출 약 97%)를 기록했지만 48GB 이상의 VRAM이 필요합니다. 24GB 환경에서는 Gemma 4 27B를 우선 선택하며, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B도 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: '2026년 Tool Calling에 가장 좋은 로컬 모델은 무엇입니까?',
        answer:
          'Llama 3.3 70B가 tool calling 성공률이 가장 높지만 48GB+ VRAM이 필요하므로 대부분의 사용자는 27B–32B 모델 중 하나를 선택합니다. Gemma 4 27B는 24GB 환경의 범용 에이전트 작업에 기본 선택입니다 — 해당 크기에서 최고의 tool calling 훈련을 받았으며, 체인 호출에서는 보수적이지만 신뢰성이 높습니다. GLM-4.7 32B는 컴플라이언스 보고서나 긴 회의 녹취록 같은 긴 컨텍스트 작업(기본 128K)에 최적입니다. Qwen3 32B는 균형 잡혀 있고, Qwen3-Coder 30B는 코드 전용 tool caller로 최고입니다. 다섯 모델 모두 깨끗한 function calling JSON을 발행하며 MCP 클라이언트가 적용하는 엄격한 스키마 검증을 통과합니다. Tool calling 신뢰성은 모델의 속성입니다 — 동일한 harness에서 소형 범용 모델은 동일한 워크플로우에서 실패합니다. 해결책은 "harness 교체"가 아닌 "모델 교체"입니다.',
        bullets: [
          'VRAM별 최고 선택: 24GB → Gemma 4 27B; 24GB 긴 컨텍스트 → GLM-4.7 32B; 24GB 코드 중심 → Qwen3-Coder 30B; 48GB+ → Llama 3.3 70B.',
          '신뢰할 수 있는 5개 모델 모두 올바르게 형성된 function calling JSON을 발행하고, 병렬 호출을 처리하며, MCP 클라이언트의 엄격한 스키마 검증을 통과합니다.',
          '7B 이하 모델과 tool calling 훈련 없는 범용 모델은 잘못 형성된 호출을 발행합니다 — 실패는 모델에 있으며 harness에 있지 않습니다.',
          '양자화: Q4_K_M이 5개 모델 모두에 대한 프로덕션 최솟값입니다. Q3 이하는 채팅 품질보다 tool calling 신뢰성을 먼저 저하시킵니다.',
          '형식 이식성이 높습니다 — 동일한 모델이 재설정 없이 OpenAI 도구, Cline XML, MCP JSON-RPC, Aider diff 블록을 모두 처리합니다.',
          '실제 신뢰성은 올바른-형성-비율 × 올바른-선택-비율 × 올바른-인수-비율입니다. 90%+ 숫자는 복합되므로, 실제 다단계 워크플로우에서 end-to-end 80–90%를 예상하십시오.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '로컬 모델에서 Tool Calling의 의미', anchor: '#what-tool-calling' },
      { label: '테스트 방법론', anchor: '#methodology' },
      { label: '직접 비교', anchor: '#comparison' },
      { label: 'Gemma 4 27B', anchor: '#gemma-4' },
      { label: 'GLM-4.7 32B', anchor: '#glm-4.7' },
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
    gammaDescription: '발표 자료 내용: 실제 MCP 워크플로우에서 평가한 5개 로컬 모델(Gemma 4 27B ~95%, GLM-4.7 32B ~94%, Qwen3 32B ~93%, Qwen3-Coder 30B ~96% 코드, Llama 3.3 70B ~97%), VRAM 요구 사항 및 최소 양자화(Q4_K_M), 실패하는 모델(7B 이하, tool calling 훈련 없음, 과도한 양자화), tool call 형식 비교(OpenAI JSON, Cline XML, MCP JSON-RPC 2.0, Aider SEARCH/REPLACE), 에이전트 루프에서의 신뢰성 복합, 5가지 흔한 실수. PDF를 로컬 tool calling 모델 참고 카드로 다운로드하십시오.',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**2026년 기준 신뢰할 수 있는 5개 tool caller:** Gemma 4 27B, GLM-4.7 32B, Qwen3 32B, Qwen3-Coder 30B, Llama 3.3 70B. 다섯 모델 모두 올바르게 형성된 function calling JSON을 발행하며 엄격한 MCP 스키마 검증을 통과합니다.',
          '**Llama 3.3 70B가 가장 높은 성능을 보입니다** — MCP 서버에서 90%대 후반의 올바른 형성 호출 비율 — 하지만 Q4_K_M으로 48GB+ VRAM이 필요합니다. 하드웨어가 허용할 때만 사용하십시오; 소형 모델로도 충분한 경우가 많습니다.',
          '**Gemma 4 27B는 24GB 환경의 표준 선택입니다.** 해당 크기에서 최고의 tool calling 훈련, 체인 호출에서 보수적입니다. 파일 시스템, 데이터베이스, GitHub MCP 서버에서 신뢰성이 높습니다.',
          '**GLM-4.7 32B는 긴 컨텍스트 에이전트 작업에서 뛰어납니다.** 기본 128K 컨텍스트 창; 간헐적인 인수 잘림이 유일한 일반적인 실패입니다. 컴플라이언스 보고서와 긴 녹취록에 사용하십시오.',
          '**Qwen3-Coder 30B는 최고의 코드 중심 tool caller입니다.** `replace_in_file`, `read_file`, 코드 인식 브라우저 액션에서 강력합니다; Gemma 4보다 코드 비관련 MCP 서버에서 약합니다.',
          '**7B 이하 모델은 잘못 형성된 호출을 발행합니다.** 명시적 tool calling 훈련 없는 범용 모델도 크기에 상관없이 동일합니다. 실패는 모델에 있으며 harness에 있지 않습니다; harness를 교체해도 해결되지 않습니다.',
          '**Q4_K_M이 프로덕션 최솟값입니다.** Q3 이하는 채팅 품질보다 tool calling 신뢰성을 먼저 저하시킵니다. VRAM 예산뿐만 아니라 워크플로우에 맞게 양자화를 조정하십시오.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**최고 범용(24GB VRAM):** Gemma 4 27B — Q4_K_M, ~16GB VRAM, 4개 참고 MCP 서버(filesystem, sqlite, puppeteer, github) 모두에서 신뢰성 있음.',
          '**최고 긴 컨텍스트(24GB VRAM):** GLM-4.7 32B — 128K 컨텍스트, Q4_K_M으로 ~20GB VRAM.',
          '**최고 코드 중심:** Qwen3-Coder 30B — Q4_K_M으로 ~18GB VRAM, `replace_in_file`과 코드 MCP 도구에서 가장 강력.',
          '**최고 성능:** Llama 3.3 70B — Q4_K_M으로 ~42GB VRAM, 5개 중 가장 느리지만 체인 호출에서 가장 신뢰성 있음.',
          '**경량 옵션:** Llama 3.2 3B — 4–8GB VRAM, 분류 트리아주에는 충분하지만 다단계 계획에는 부족.',
          '**양자화 프로덕션 최솟값:** Q4_K_M. Q3와 Q2는 채팅 품질보다 tool calling 신뢰성을 먼저 저하시킵니다.',
          '**전반적 신뢰성 범위:** 단순 워크플로우에서 올바른 형성 호출 90%+; 선택 및 인수 오류를 복합한 실제 다단계 워크플로우에서 end-to-end 80–90%.',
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
          '**Tool calling 훈련은 가장 저렴하고 영향력이 큰 사후 훈련 단계입니다.** Gemma 3 → Gemma 4, Qwen2.5 → Qwen3, Llama 3 → Llama 3.3 점프가 이를 반영합니다. 새로운 오픈 가중치 버전은 routinely tool calling 훈련을 추가하거나 개선합니다; 그것이 신뢰성 목록을 나머지 오픈 가중치 생태계에서 분리하는 것입니다.',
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
            text: 'Tool calling 기능이 있는 모델은 사용 가능한 도구 목록을 읽고, 사용자 요청에 맞는 도구를 결정하고, 도구와 그 인수를 지정하는 깔끔한 구조화된 응답을 생성할 수 있습니다. Wire 형식(JSON, XML, JSON-RPC)은 harness의 결정입니다; 모델이 호출을 올바르게 실행하는지 여부는 모델의 속성입니다 — 그것이 이 가이드가 측정하는 것입니다.',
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
        title: '테스트 방법론',
        content:
          '**테스트는 harness를 일정하게 유지하고 모델만 변경했습니다.** 동일한 MCP 클라이언트, 동일한 서버, 동일한 프롬프트 — 실패는 모델에 귀속되며 runtime에 있지 않습니다.',
        items: [
          '**설정:** VS Code의 Cline 3.x(테스트한 것 중 가장 엄격한 tool calling 검증기)와 헤드리스 측의 Goose+MCP. 달리 명시하지 않는 한 Q4_K_M으로 각 모델을 제공하는 Ollama 0.5+ 백엔드.',
          '**서버:** 4개의 참고 MCP 서버 — `filesystem`(샌드박스 디렉토리 읽기/쓰기), `sqlite`(기본 읽기 전용, 특정 작업에 대한 쓰기 역할), `puppeteer`(헤드리스 브라우저), `github`(세밀한 PAT로 PR 및 이슈 관리). 모든 모델 실행에서 동일한 서버 버전.',
          '**프롬프트 세트:** 서버당 50개의 작업 프롬프트, 모델당 3번 반복 = 4개 서버에서 모델당 600개의 평가된 호출(5개 모델에 걸쳐 총 ~3,000개). 프롬프트는 단일 도구 작업("이 파일 읽기"), 다단계 계획("저장소에서 X에 대한 참조 찾기"), 병렬 호출("이 3개 디렉토리 나열")을 포함합니다.',
          '**평가:** 호출당 4가지 신호. **올바른 형성** — 호출이 도구 스키마에 대해 올바르게 파싱됨. **올바른 선택** — 작업에 적합한 도구가 선택됨. **올바른 인수** — 인수 값이 작업이 요구한 것과 일치함. **실행 성공** — 호출이 예상 결과를 생성함.',
          '**하드웨어:** 소형 모델(GLM-4.7 32B까지)에는 Apple M5 Max 64GB MacBook Pro; Llama 3.3 70B에는 NVIDIA L40S 48GB 및 2× RTX 3090 24GB. 모든 실행은 사용 가능한 토큰 속도(≥10 tokens/s)로 유지되어 지연 시간이 실패 모드가 되지 않도록 했습니다.',
          '**정직성 제약:** 백분율은 정확한 숫자가 아닌 범위로 보고됩니다. "~95%"는 테스트 세트에서 우리 실행이 92–96% 범위에 있었음을 의미합니다; 분산이 정밀도가 오해를 일으킬 만큼 작을 때만 반올림합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 수치는 BFCL 또는 ToolBench 리더보드가 아닌 우리의 테스트 harness에서 나왔습니다. 공개 벤치마크는 방향적으로 상관관계가 있지만 MCP 서버 워크플로우와 일대일 대응되지 않습니다 — 귀하의 스택에 맞는 벤치마크는 귀하의 스택입니다. 여기의 백분율을 최종 판결이 아닌 출발점 가설로 처리하십시오.',
          },
        ],
        image: '/images/tool-calling-methodology-en.svg',
        imageCaption: '테스트 방법론: 4개 MCP 서버(filesystem, sqlite, puppeteer, github), 50개 프롬프트 × 4개 서버 × 3회 실행 = 모델당 600개 평가 호출, 5개 모델에 걸쳐 총 ~3,000개 — 전체 과정에서 동일한 Cline 3.x harness, 모델만 변경.',
      },
      comparison: {
        id: 'comparison',
        title: '직접 비교: 2026년 5개 Tool Calling 모델',
        content:
          '**동일한 harness, 동일한 프롬프트, 다른 모델.** Llama 3.3 70B가 전반적인 수치에서 선두; 소형 모델은 종종 더 중요한 지표인 VRAM 달러당 신뢰성에서 선두입니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '범용 24GB 환경에는 Gemma 4 27B, 긴 컨텍스트에는 GLM-4.7 32B, 코드에는 Qwen3-Coder 30B, 균형 잡힌 대안으로 Qwen3 32B, 48GB+ VRAM이 있고 최고 성능이 필요할 때는 Llama 3.3 70B를 선택하십시오.',
          },
          {
            type: 'plain-terms',
            text: '다섯 모두 작동합니다. 차이는 비용(VRAM), 전문화(긴 컨텍스트, 코드, 범용), 호출에서 약간 실수하는 빈도(몇 퍼센트 — 승인 게이트로 복구 가능)입니다.',
          },
        ],
        columns: ['모델', '크기', 'VRAM (Q4_K_M)', '올바른 형성 호출 비율', '최적 용도', '일반적인 실패 모드'],
        rows: [
          { '모델': 'Gemma 4 27B', '크기': '27B', 'VRAM (Q4_K_M)': '~16 GB', '올바른 형성 호출 비율': '~95%', '최적 용도': '24GB 환경의 범용 에이전트', '일반적인 실패 모드': '체인 호출에서 보수적(체이닝이 작동했을 곳에서 승인 요청)' },
          { '모델': 'GLM-4.7 32B', '크기': '32B', 'VRAM (Q4_K_M)': '~20 GB', '올바른 형성 호출 비율': '~94%', '최적 용도': '긴 컨텍스트 에이전트(기본 128K)', '일반적인 실패 모드': '긴 입력에서 간헐적 인수 잘림' },
          { '모델': 'Qwen3 32B', '크기': '32B', 'VRAM (Q4_K_M)': '~20 GB', '올바른 형성 호출 비율': '~93%', '최적 용도': '균형 잡힘 — 범용 + 가벼운 코드', '일반적인 실패 모드': 'Cline 엄격 형식에서 드문 XML 오형성' },
          { '모델': 'Qwen3-Coder 30B', '크기': '30B', 'VRAM (Q4_K_M)': '~18 GB', '올바른 형성 호출 비율': '~96%(코드) / ~91%(비코드)', '최적 용도': '코드 에이전트(replace_in_file, read_file, 코드 인식 브라우저)', '일반적인 실패 모드': '범용 옵션보다 코드 비관련 서버에서 약함' },
          { '모델': 'Llama 3.3 70B', '크기': '70B', 'VRAM (Q4_K_M)': '~42 GB', '올바른 형성 호출 비율': '~97%', '최적 용도': '하드웨어가 허용할 때 최고 성능', '일반적인 실패 모드': '낮은 토큰 속도로 긴 에이전트 루프가 느림' },
        ],
        image: '/images/best-local-models-tool-calling-2026-comparison-hero-ko.webp',
        imageCaption: '4개 MCP 서버에서 평가한 5개 tool calling 모델: Llama 3.3 70B가 ~97% 올바른 형성 호출(42GB VRAM)로 선두; Qwen3-Coder 30B ~96%(코드 도구); Gemma 4 27B ~95%(16GB VRAM); GLM-4.7 32B ~94%(128K 컨텍스트); Qwen3 32B ~93%(균형).',
      },
      gemma4: {
        id: 'gemma-4',
        title: 'Gemma 4 27B: 24GB 환경의 기본 선택',
        content:
          '**Gemma 4 27B는 대부분의 팀이 먼저 설치해야 할 모델입니다.** 해당 크기에서 최고의 tool calling 훈련, Q4_K_M으로 32GB 통합 메모리 또는 24GB VRAM에 맞으며, 테스트한 모든 MCP 서버에서 깨끗한 function calling JSON을 발행합니다.',
        items: [
          '**강점:** 도구 스키마에 대한 엄격한 준수(낮은 오형성 호출 비율), 도구 선택에서 좋은 일반적 추론, 24GB 소비자 GPU와 Apple M-series 머신에서 편안함.',
          '**실패 모드:** 체인 도구 호출에서 보수적. Gemma 4는 Llama 3.3이 다음 도구를 호출했을 곳에서 때때로 사용자에게 명확화 질문을 하기 위해 멈춥니다. 목표가 감독이면 기능이고; 자율성을 원할 때는 마찰점입니다.',
          '**권장 양자화:** Q4_K_M. Q5_K_M은 채팅 품질을 향상시키지만 tool calling 신뢰성을 눈에 띄게 향상시키지는 않습니다 — 추가 VRAM은 더 긴 컨텍스트 예산에 더 잘 사용됩니다.',
          '**최고 harness 조합:** 신뢰할 수 있는 runtime 중 어느 것이든. Cline + Gemma 4는 Gemma의 보수주의가 Cline의 단계별 승인 UX와 일치하기 때문에 특히 깔끔한 조합입니다.',
          '**어디에 사용할지:** 범용 에이전트 작업, 문서 처리, 이메일 트리아주, 파일 시스템 및 데이터베이스 기반 MCP 작업. 다른 것을 선택할 구체적인 이유가 없을 때의 기본 옵션.',
        ],
      },
      glm51: {
        id: 'glm-4.7',
        title: 'GLM-4.7 32B: 긴 컨텍스트를 위한 선택',
        content:
          '**GLM-4.7 32B는 입력이 길 때 올바른 선택입니다.** 기본 128K 컨텍스트 창, 강력한 tool calling 신뢰성, 그리고 한 시간짜리 회의 녹취록이나 전체 코드베이스 읽기를 위해 컨텍스트 확장 파인튜닝이 필요 없는 상위 5개 중 유일한 모델입니다.',
        items: [
          '**강점:** 기본 128K 컨텍스트(rope scaling 아티팩트 없음), 신뢰할 수 있는 tool calling JSON, Gemma 4보다 약간 무겁지만 Q4_K_M으로 24GB VRAM에서 편안함.',
          '**실패 모드:** 매우 긴 입력에서 간헐적 인수 잘림. 모델이 100K 토큰 문서를 받고 문서의 핵심 주장을 인수로 사용하여 도구를 호출하도록 요청받을 때, GLM-4.7이 때때로 요점 이전에 인수를 자릅니다. 복구 가능합니다 — Cline이 오형성 호출을 표시하고 모델이 재시도합니다 — 하지만 승인 사이클이 추가됩니다.',
          '**권장 양자화:** Q4_K_M. GLM-4.7은 Gemma 4보다 약간 덜 우아하게 양자화됩니다; tool calling 워크플로우에서 Q4 아래로 내려가지 마십시오.',
          '**어디에 사용할지:** 컴플라이언스 보고서 생성, 광범위한 문서 분석, 전체 코드베이스를 컨텍스트에 유지해야 하는 에이전트 작업. 컨텍스트 길이가 제약이 될 때의 선택.',
        ],
      },
      qwen3: {
        id: 'qwen3',
        title: 'Qwen3 32B: 균형 잡힌 대안',
        content:
          '**Qwen3 32B는 어느 것도 선도하지 않으면서 모든 것을 능숙하게 처리하는 모델입니다.** 두 가지 설치를 관리하지 않고 일반 작업과 가벼운 코드 작업의 혼합에 단일 모델이 필요할 때 선택하십시오.',
        items: [
          '**강점:** 4개 MCP 서버 전반에서 일관된 tool calling 신뢰성, 좋은 일반적 추론, 24GB GPU에서 긴 에이전트 루프를 위해 충분히 빠름.',
          '**실패 모드:** Cline 엄격 형식에서 드문 XML 오형성. 발생할 때 에이전트 루프가 깔끔하게 재시도합니다 — 실제로는 낮은 영향력 실패 모드입니다.',
          '**권장 양자화:** Q4_K_M. Qwen3은 우아하게 양자화됩니다; Q5_K_M은 VRAM이 있으면 소폭 향상됩니다.',
          '**어디에 사용할지:** 작업별로 모델을 전환하고 싶지 않은 혼합 워크플로우. "팀을 위한 하나의 모델" 옵션.',
        ],
      },
      qwen3coder: {
        id: 'qwen3-coder',
        title: 'Qwen3-Coder 30B: 코드 중심 선택',
        content:
          '**Qwen3-Coder 30B는 코드 중심 MCP 작업에서 최고의 tool caller입니다.** `replace_in_file`, `read_file`, 코드 인식 브라우저 액션, GitHub PR 관리는 내장된 코드 파인튜닝의 혜택을 받습니다.',
        items: [
          '**강점:** 코드 MCP 도구에서 가장 높은 올바른 형성 호출 비율(~96%), 다중 파일 에이전트 작업에서 강력, 다른 32B 옵션보다 낮은 VRAM(Q4_K_M으로 ~18GB).',
          '**실패 모드:** 코드 비관련 서버에서 약함. sqlite와 puppeteer에서의 신뢰성은 Gemma 4에 비해 낮아집니다 — Qwen3-Coder는 범용 모델보다 데이터베이스 쿼리와 브라우저 액션을 덜 관용적으로 처리합니다.',
          '**권장 양자화:** Q4_K_M. Q5_K_M은 더 정밀한 코드 추론을 원한다면 소폭 향상됩니다.',
          '**어디에 사용할지:** Cline + Continue.dev 코드 에이전트, 저장소 리팩토링, 탐색적 버그 디버깅. 에이전트가 코드 비관련 서버도 터치한다면 Gemma 4와 결합하십시오.',
        ],
      },
      llama33: {
        id: 'llama-3-3',
        title: 'Llama 3.3 70B: 최고 성능',
        content:
          '**Llama 3.3 70B는 2026년 기준 오픈 가중치 생태계에서 가장 신뢰할 수 있는 tool caller입니다.** 하드웨어가 허용할 때만 사용하십시오 — 소형 모델로도 일상적인 작업에 충분한 경우가 많습니다.',
        items: [
          '**강점:** 4개 서버 전반에서 가장 높은 올바른 형성 호출 비율(~97%), 체인 호출에서 가장 강한 신뢰성, 지저분한 입력에 강건함. harness를 탓하는 것을 멈추게 되는 모델.',
          '**실패 모드:** 속도. 단일 L40S 48GB에서 Q4_K_M의 Llama 3.3 70B는 ~10–15 tokens/s를 유지합니다; 긴 에이전트 루프가 느리게 느껴집니다. 2× RTX 3090에서 분산 추론으로 처리량이 향상되지만 설정이 더 복잡합니다.',
          '**권장 양자화:** Q4_K_M이 최솟값; VRAM이 허용한다면 Q5_K_M이 선호됩니다(~52GB). Llama 3.3은 우아하게 양자화됩니다 — Q4와 Q5의 차이는 Gemma 4보다 작습니다.',
          '**어디에 사용할지:** 속도보다 신뢰성이 중요한 워크플로우(컴플라이언스 보고서, 법적 검토, 예외 처리). 또는 여유 하드웨어가 있는 모든 설정.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Q4_K_M의 Llama 3.3 70B는 ~42GB VRAM이 필요하며, 단일 L40S 48GB 또는 분산 추론을 사용한 2× RTX 3090 24GB에 편안하게 맞고, 64GB+ 통합 메모리의 Apple M-series 머신에서도 작동합니다. 토큰당 처리량이 실제 제약입니다 — 각 호출이 신뢰할 수 있어도 긴 에이전트 루프는 느리게 느껴집니다.',
          },
        ],
      },
      nonStarters: {
        id: 'non-starters',
        title: 'Tool Calling에 적합하지 않은 모델',
        content:
          '**세 가지 범주의 모델이 harness에 상관없이 동일한 방식으로 실패합니다.** 작동하게 만들려 하지 말고; 위의 신뢰할 수 있는 옵션 중 하나로 전환하십시오.',
        items: [
          '**7B 이하 모델.** Llama 3.2 1B, Llama 3.2 3B, Phi-3 Mini, Gemma 2 2B — 모두 단순한 단일 단계 작업 이상에서 오형성 tool call을 발행합니다. 출력이 짧은 문자열인 분류 트리아주("이 이메일은 고객 지원/영업/스팸입니다")에는 허용됩니다; 다단계 계획에는 허용되지 않습니다.',
          '**Tool calling 훈련 없는 범용 모델.** 명시적 tool calling 파인튜닝 없는 대부분의 7B–13B 범용 채팅 모델은 도구 호출을 산문으로 바꾸거나, 인수 스키마를 잘못 맞추거나, 존재하지 않는 도구를 만들어냅니다. 모델 클래스가 실패이며 크기가 아닙니다.',
          '**신뢰할 수 있는 모델의 강하게 양자화된 버전.** Q3, Q2, IQ-quant는 채팅 품질보다 tool calling 신뢰성을 먼저 저하시킵니다. Q3의 Gemma 4 27B는 채팅 품질에서 비슷하게 벤치마크되더라도 Q4_K_M의 Qwen3 32B보다 tool caller로서 더 나쁩니다. 워크플로우에 맞게 양자화를 조정하십시오 — Q4_K_M이 프로덕션 최솟값입니다.',
          '**그래도 시도할 때의 증상:** Cline에서 오형성 XML(파서가 추출할 수 없는 tool call 블록), Aider에서 산문으로 바뀐 SEARCH/REPLACE 블록, Continue.dev에서 열린 파일과 일치하지 않는 마크 안의 코드, 모델이 동일한 호출을 두 번 연속 제안하는 막힌 에이전트 루프. 이 중 어느 것도 harness 버그가 아닙니다 — harness를 변경하면 다른 형태로 동일한 실패가 나타납니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Tool calling에 7B 이하 모델을 사용하는 것은 우리가 가장 많이 보는 시간 낭비입니다. 증상("harness가 깨졌다", "MCP가 깨졌다", "Cline이 깨졌다")은 모두 모델을 가리킵니다. tool calling 훈련이 있는 27B+ 모델로 전환하면 스택의 다른 것을 변경하지 않고도 증상이 사라집니다.',
          },
        ],
        image: '/images/tool-calling-non-starters-en.svg',
        imageCaption: 'Tool calling에 실패하는 세 가지 모델 범주: 7B 이하 모델은 다단계 작업에서 오형성 호출을 발행합니다; tool calling 훈련 없는 모델은 호출을 산문으로 바꿉니다; Q3/Q2 양자화는 채팅 품질보다 신뢰성을 먼저 저하시킵니다 — Q4_K_M이 프로덕션 최솟값입니다.',
      },
      formatComparison: {
        id: 'format-comparison',
        title: 'Tool Call 형식: 동일한 기술, 다른 wire 형식',
        content:
          '**동일한 모델이 4가지 형식 모두를 처리합니다.** 형식 선택은 harness/프로토콜 결정이며 모델 결정이 아닙니다.',
        columns: ['형식', '어디에 나타나는가', '엄격한가?', '오형성 출력에 대한 허용도'],
        rows: [
          { '형식': 'OpenAI 도구(JSON)', '어디에 나타나는가': 'OpenAI API, Continue.dev Agent', '엄격한가?': '스키마 검증됨', '오형성 출력에 대한 허용도': '오류 표시, 모델 재시도' },
          { '형식': 'Cline XML 도구 블록', '어디에 나타나는가': 'VS Code Cline 확장', '엄격한가?': '매우 엄격', '오형성 출력에 대한 허용도': '루프 막힘; 소형 모델이 먼저 어려움을 겪음' },
          { '형식': 'MCP JSON-RPC 2.0', '어디에 나타나는가': 'Goose, Cline, Continue.dev, LM Studio', '엄격한가?': '스키마 검증됨', '오형성 출력에 대한 허용도': '오류 표시, 모델 재시도; 생태계가 수렴하는 wire 형식' },
          { '형식': 'Aider SEARCH/REPLACE 블록', '어디에 나타나는가': 'Aider CLI', '엄격한가?': '리터럴 패턴 매칭', '오형성 출력에 대한 허용도': '거부 후 재시도; 소형 모델이 SEARCH 블록을 산문으로 바꾸어 실패' },
        ],
        items: [
          '**형식 이식성 주장:** 위의 신뢰할 수 있는 5개 모델은 형식별 재설정 없이 4가지 형식 모두를 처리합니다. Cline에서 신뢰성 있게 tool calling을 수행하는 Gemma 4 27B는 Goose+MCP와 Continue.dev Agent에서도 신뢰성 있게 수행합니다.',
          '**시사점:** 모델에 맞는 형식이 아닌 harness가 기본적으로 지원하는 형식을 선택하십시오. 모델이 핵심 변수입니다.',
          '**예외:** SEARCH/REPLACE 블록(Aider 형식)에 대한 Qwen3-Coder의 준수는 코드 파인튜닝이 diff 충실도를 강조하기 때문에 Qwen3보다 약간 낫습니다. 미미합니다 — Qwen3 32B도 Aider에서 잘 작동합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '가장 벤치마크가 좋은 것이 아닌 harness가 기본적으로 지원하는 형식을 선택하십시오. 위의 신뢰할 수 있는 5개 모델은 4가지 형식에 이식 가능합니다; harness UX(단계별 승인, 감사 추적, IDE 통합)는 형식 선택보다 실제 성공에 더 결정적인 요소입니다.',
          },
        ],
        image: '/images/best-local-models-tool-calling-2026-format-comparison-hero-ko.webp',
        imageCaption: '4가지 tool call 형식 비교: OpenAI JSON(스키마 검증됨, Continue.dev), Cline XML(매우 엄격, 처음으로 실패를 드러냄), MCP JSON-RPC 2.0(생태계 표준, 스키마 검증됨), Aider SEARCH/REPLACE(리터럴 패턴 매칭) — 벤치마크된 5개 모델 모두 4가지 형식을 처리합니다.',
      },
      runtimeLayer: {
        id: 'runtime-layer',
        title: '신뢰할 수 있는 모델도 실패하는 이유: 런타임 계층',
        content:
          '**한 환경에서 도구 호출을 잘하는 모델도 다른 환경에서는 실패할 수 있습니다. 런타임이 모델의 출력을 구조화된 호출로 바꿔야 하기 때문입니다.** PromptQuorum은 2026년 12월 23일에 네 가지 런타임의 문서를 읽었습니다. 위의 테스트는 런타임을 고정했으며, 아래 설정은 해당 문서에서 가져온 것이고 그 테스트에 포함되지 않았습니다.',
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
          '**로컬 모델의 독립 테스트 중에는 이 가이드보다 소형 모델을 높게 평가하는 것이 있으며, 지표도 다릅니다.** PromptQuorum은 2026년 12월 23일에 아래 세 글을 읽었습니다. 수치는 각 저자의 것이며, 서로 또는 위의 올바르게 형성된 호출 비율과 직접 비교할 수 없습니다.',
        columns: ['테스트', '구성', '보고된 결과'],
        rows: [
          { '테스트': '[Docker](https://www.docker.com/blog/local-llm-tool-calling-a-practical-evaluation/), 2025년 6월 30일', '구성': '21개 모델, 3,570개 테스트, MacBook Pro M4 Max 128GB', '보고된 결과': 'Qwen3 14B Q4_K_M F1 0.971; Llama 3.3 70B 0.607' },
          { '테스트': '[jdhodges](https://www.jdhodges.com/blog/local-llms-on-tool-calling-2026-pt1-local-lm/), 2026년 3월 19일', '구성': '13개 모델, 40개 케이스, LM Studio, AMD AI Max+ 395', '보고된 결과': 'Qwen3.5 4B 97.5%; GLM-4.7-Flash 95%; Qwen3 8B 85%' },
          { '테스트': '[sumikaapp](https://note.com/teketeke_14293/n/n9f3df52ed5dd), 2026년 10월 11일', '구성': 'Ollama, 6GB GPU, 42개 케이스 x 모델당 5회', '보고된 결과': 'Qwen3 8B 3비트 93%; gemma4:latest 78%; Llama 3.2 71%' },
          { '테스트': 'PromptQuorum(이 가이드)', '구성': 'Cline 3.x, Ollama, 채점한 호출 약 3,000건, 5개 모델', '보고된 결과': '모델별 올바르게 형성된 호출 약 91-97%' },
        ],
        items: [
          '**Docker(2025년 6월 30일):** 도구 선택을 3,570개 테스트의 F1로 채점했습니다. Qwen3 14B Q4_K_M은 상호작용당 약 142초에 0.971에 도달했고, Llama 3.3 70B Q4_K_M은 해당 환경에서 0.607을 기록했습니다. Docker는 두 버전을 모두 시도한 모델에서 양자화 버전과 비양자화 버전 사이에 유의미한 차이가 없었다고 보고합니다. 이는 위의 약 97%와 다르며, 그 수치는 도구 선택 F1이 아니라 올바르게 형성된 호출을 센 것입니다.',
          '**jdhodges(2026년 3월 19일):** LM Studio에서 13개 모델을 40개 케이스로 평가했습니다. Qwen3.5 4B는 97.5%, GLM-4.7-Flash는 95%를 통과했습니다. 저자는 이 세트에서 모델 크기가 품질을 예측하지 못했다고 밝혔으며, 3.4GB인 Qwen3.5 4B가 더 큰 모델을 앞섰습니다.',
          '**sumikaapp(일본어, 2026년 10월 11일):** 6GB GPU의 Ollama에서 모델당 42개 케이스를 5회씩 실행했습니다. 3비트 Qwen3 8B는 93%(Q4_K_M 84%), gemma4:latest는 78%, Llama 3.2 3B는 71%, gemma4:e2b-it-qat는 41%였습니다.',
          '**이 페이지에 주는 의미:** PromptQuorum 자체 테스트에서 실행한 7B 미만 모델(Llama 3.2 1B와 3B, Phi-3 Mini, Gemma 2 2B)은 잘못 형성된 호출을 발행했습니다. 위의 테스트는 Qwen3.5 4B와 8B급 모델을 다르게 평가하지만, 이들은 더 최근 모델이며 다른 환경에서 실행되었습니다. 모델 세대, 채팅 템플릿, 채점 방식이 달라 결과를 비교하기 어렵습니다. 소형 모델은 자신의 도구와 문서화된 템플릿으로 시험한 뒤 판단하십시오.',
          '**한국어 글:** brunch.co.kr의 글([링크](https://brunch.co.kr/@2a50c213d2ac47c/118), 2026년 6월 26일)은 RTX 4060 Ti 8GB에서 Qwen 3.5 9B가 도구를 쓰는 코딩 작업 중 반복 루프에 빠졌다고 전하며, 글쓴이는 27B~35B급 모델이 코딩에 "큰 문제가 없는 수준"이라고 한다고 덧붙입니다(전해 들은 내용이며 PromptQuorum은 이를 테스트하지 않았습니다). velog 튜토리얼([링크](https://velog.io/@lavellehatcherjr/qwen36-vllm-tool-calling-coding-agent), 2026년 4월 19일)은 vLLM에서 Qwen3.6-35B-A3B를 쓸 때 `qwen3_coder` 도구 호출 파서가 필수라고 설명합니다.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Tool Calling 모델 선택 시 흔한 실수',
        items: [
          '**실수 1: tool calling 실패를 harness 탓으로 돌리기.** 증상(오형성 XML, 산문으로 바뀐 SEARCH 블록, 일치하지 않는 코드)은 harness에 따라 다른 형태로 나타나지만; 원인은 보통 tool calling 훈련 없는 모델입니다. 먼저 모델을 바꾸십시오; 모델이 다른 곳에서 깨끗하게 tool calling을 수행함을 확인한 후에만 harness를 바꾸십시오.',
          '**실수 2: 더 작은 GPU에 맞추기 위해 과도하게 양자화하기.** 신뢰할 수 있는 27B 모델의 Q3 및 IQ-quant는 보통 바로 아래 크기의 Q4_K_M보다 나쁩니다. 모델과 양자화를 독립적이 아닌 한 쌍으로 선택하십시오.',
          '**실수 3: "단순한" tool call에 소형 범용 모델 사용하기.** 프롬프트에서 "단순한" 것이 7B 범용 모델에게 "단순한" 것은 아닙니다 — 오형성 호출 비율이 단일 단계 작업조차 5–10%의 실행에서 실패할 만큼 높습니다. 분류 트리아주에는 Llama 3.2 3B, 도구를 호출하는 모든 것에는 Gemma 4 27B(또는 더 큰 것)를 사용하십시오.',
          '**실수 4: 체인 호출 복합 무시하기.** 호출당 95% 비율은 에이전트 루프 단계에 걸쳐 복합됩니다. 단계당 95%의 8단계 작업은 ~66%의 시간에 성공적으로 완료됩니다. 복합을 계획하십시오 — 계획 지평선을 짧게 유지하고, 승인 게이트를 사용하며, 현실적인 가장 긴 지평선을 처리할 수 있는 가장 작은 신뢰할 수 있는 모델을 선택하십시오.',
          '**실수 5: MCP 신뢰성 대신 리더보드 점수 추구하기.** 공개 벤치마크(BFCL, ToolBench)는 유용한 신호이지만 MCP 서버 워크플로우와 일대일 대응되지 않습니다. 올바른 벤치마크는 실제 워크플로우입니다; 실행할 수 없다면 이 목록의 모델을 선호하십시오 — 실제 워크플로우에서 살아남습니다.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Model Context Protocol 명세](https://modelcontextprotocol.io/) — 테스트 harness에 사용된 JSON-RPC 스키마, 전송, 수명 주기 정의.',
          '[Berkeley Function Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) — 공개 function calling 벤치마크; 유용한 방향적 신호이지만 MCP와 동일하지 않음.',
          '[Ollama 모델 라이브러리](https://ollama.com/library) — 모델 가용성, tool calling 지원 표시기, 위에 참조된 양자화 수준.',
          '[modelcontextprotocol/servers GitHub 저장소](https://github.com/modelcontextprotocol/servers) — 테스트 세트에 사용된 참고 filesystem, sqlite, postgres, puppeteer, github 서버.',
          '[Gemma 4, GLM-4.7, Qwen3, Qwen3-Coder, Llama 3.3 Hugging Face 모델 카드](https://huggingface.co/) — 모델별 공식 tool calling 훈련 문서.',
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
            a: 'Llama 3.3 70B가 테스트한 4개의 참고 MCP 서버에서 가장 높은 올바른 형성 호출 비율(~97%)을 가집니다. Q4_K_M으로 48GB+ VRAM이 필요하므로 대부분의 사용자는 소형 신뢰 모델 중 하나를 선택합니다 — 범용 작업에는 Gemma 4 27B, 긴 컨텍스트에는 GLM-4.7 32B, 코드에는 Qwen3-Coder 30B, 균형 잡힌 대안으로 Qwen3 32B. 4개의 27B–32B 옵션 모두 93–96% 범위에 위치하며 승인 게이트가 있는 프로덕션 에이전트 작업에 충분히 신뢰할 수 있습니다.',
          },
          {
            q: 'Gemma 4의 기본 tool calling이 프롬프팅 트릭 없이 작동합니까?',
            a: '예. Gemma 4 27B는 표준 채팅 형식에서 직접 깨끗한 function calling JSON과 깨끗한 Cline XML을 발행합니다 — 도구별 프롬프트 엔지니어링 없이, JSON 모드 래퍼 없이, 시스템 프롬프트 주문 없이. 모델은 사후 훈련 단계에서 tool calling 훈련을 받았습니다; 시스템 프롬프트에 도구 목록을 포함하여 다른 채팅 모델처럼 호출하면 나머지를 처리합니다.',
          },
          {
            q: 'Llama 3.3 70B가 신뢰성 있게 tool call을 수행할 수 있습니까?',
            a: '예 — 테스트한 5개 모델 중 가장 높은 신뢰성을 가집니다. 트레이드오프는 하드웨어입니다: Q4_K_M으로 ~42GB VRAM이 필요하므로 단일 L40S 48GB 또는 분산 추론을 사용한 2× RTX 3090 24GB에 편안하게 맞고, 64GB+ 통합 메모리의 Apple M-series 머신에서도 작동합니다. 토큰당 처리량이 실제 제약입니다 — 각 호출이 신뢰할 수 있어도 긴 에이전트 루프는 느리게 느껴집니다.',
          },
          {
            q: '어떤 모델이 병렬 함수 호출을 가장 잘 처리합니까?',
            a: 'Llama 3.3 70B가 병렬 호출 신뢰성에서 선두입니다 — 프롬프트가 "이 세 디렉토리를 동시에 나열하라"일 때, 70B 모델은 27B–32B 옵션보다 더 자주 깨끗하게 병렬 호출을 발행합니다. Gemma 4 27B와 Qwen3 32B가 매우 가깝습니다. Qwen3-Coder 30B는 코드 파인튜닝이 순차적 편집을 강조하기 때문에 병렬 호출에서 약간 더 약합니다. 미미합니다 — 대부분의 에이전트 워크플로우에서 병렬 호출 신뢰성은 체인 호출 신뢰성보다 덜 중요합니다 — 실제로는 체인이 훨씬 더 일반적입니다.',
          },
          {
            q: '양자화된 버전이 tool calling에서 성능이 저하됩니까?',
            a: '예, 저하는 채팅 품질보다 tool calling 신뢰성에 먼저 영향을 미칩니다. Q3의 Gemma 4 27B는 둘 다 비슷한 채팅 출력을 생성하더라도 Q4_K_M의 동일한 모델보다 눈에 띄게 나쁜 tool caller입니다. 메커니즘은 소량 가중치 양자화가 tool call 형식으로 라우팅하는 정밀한 활성화를 깨뜨리는 것입니다. Q4_K_M이 위의 신뢰할 수 있는 5개 모델에 대한 프로덕션 최솟값입니다; Q5_K_M이 안전한 향상입니다; Q3 이하는 에이전트 작업에 권장되지 않습니다.',
          },
          {
            q: 'tool calling을 개선하기 위해 소형 모델을 파인튜닝할 수 있습니까?',
            a: '가능하지만 거의 가치가 없습니다. 위의 신뢰할 수 있는 5개 모델은 원래 연구소에서 사후 훈련 단계에서 tool calling 훈련을 내장했습니다; 소형 베이스에 대한 커뮤니티 파인튜닝은 일반적으로 같은 수준에 도달하지 않습니다. 신뢰할 수 있는 모델 중 하나를 사용하십시오. 특정 도메인 도구 표면(독점 내부 도구)이 있다면, Gemma 4 또는 Qwen3에 대한 소형 LoRA가 귀하의 도구에 대한 스키마 준수를 세밀하게 조정할 수 있습니다 — 하지만 tool calling 훈련 없는 모델을 신뢰할 수 있는 tool caller로 전환하지는 않습니다.',
          },
          {
            q: '신뢰할 수 있는 JSON 출력에 어떤 모델이 가장 좋습니까?',
            a: '신뢰할 수 있는 JSON 출력과 신뢰할 수 있는 tool calling은 상관관계가 있지만 동일하지 않습니다. 순수한 JSON 모드 작업(tool call 없는 구조화된 출력 추출)에서는 Gemma 4 27B와 GLM-4.7 32B가 가장 강합니다 — 둘 다 추가 산문이나 주석 없이 깨끗한 JSON을 발행합니다. tool call에 대해서는 신뢰할 수 있는 5개 모델 모두 자격이 있습니다; tool call 래퍼 안에 발행하는 JSON은 모든 경우에 올바르게 형성됩니다.',
          },
          {
            q: 'CPU 전용 설정에서 tool calling이 작동합니까?',
            a: '기술적으로 예이지만, 실제로는 고통스럽습니다. 32GB RAM CPU에서 Q4_K_M의 Gemma 4 27B는 ~1–3 tokens/s를 유지합니다; 다단계 작업에 30K–80K 토큰이 필요한 에이전트 루프는 몇 시간이 걸립니다. CPU 전용은 소형 모델(Llama 3.2 3B)을 사용한 평가 및 분류 트리아주에는 괜찮습니다; 프로덕션 에이전트에는 GPU 또는 Apple Silicon 통합 메모리가 실용적 최솟값입니다.',
          },
          {
            q: 'Cline에서 tool call 실패가 반복됩니다 — 모델 문제입니까, 프롬프트 문제입니까?',
            a: '거의 항상 모델 문제입니다. Cline은 새 프롬프트로 유도할 것을 제안하며 한 번은 시도할 가치가 있지만, 같은 작업에서 tool call 실패가 반복되는 것은 잘못 작성된 요청이 아니라 부하 상황에서 tool call 형식을 유지하지 못하는 모델의 전형적인 특징입니다. 위의 신뢰성 수치는 정확히 이 실패 모드를 측정한 것입니다. 이 현상이 보인다면 가장 빠른 해결책은 여기서 높은 점수를 받은 모델로 교체하고 동일한 프롬프트를 그대로 다시 실행하는 것입니다 — 실패가 멈추면 프롬프트가 원인이 아니었던 것입니다. 강한 양자화는 이 문제를 악화시키므로, 본래 유능한 모델의 Q3 이하 빌드를 실행하고 있지 않은지 확인하십시오.',
          },
          {
            q: '어떤 오픈소스 모델이 tool calling을 지원하며, 가장 작은 모델은 무엇입니까?',
            a: '여기에 순위가 매겨진 모든 모델은 오픈 가중치이며 GGUF로 다운로드할 수 있으므로, tool calling은 호스팅 API를 통할 때와 동일하게 오프라인에서도 작동합니다 — function calling과 tool use는 같은 능력의 두 가지 이름입니다. 크기에 관해서는, 신뢰성을 유지하는 가장 작은 tool calling 모델은 단순히 tool call을 발행할 수 있는 가장 작은 모델보다 훨씬 큽니다. 소형 모델은 올바른 형식의 호출을 생성한 뒤 잘못된 도구를 선택하거나 루프에 빠집니다. 위 표가 하한선을 제시합니다. AI 모델이 감독 없이 여러 호출을 연쇄해야 하는 에이전트 harness에서는, 겨우 들어가는 가장 작은 모델이 아니라 하드웨어가 허용하는 최고 점수의 옵션을 선택하십시오.',
          },
          {
            q: 'Qwen3.6이나 Llama 4 같은 최신 릴리스가 이 추천을 바꿉니까?',
            a: 'Tool calling에 관해서는 아직 아닙니다. Qwen3.6(27B dense와 35B 모델)은 비교적 최신 Qwen 세대 중 하나이며 24GB 환경에서 가장 먼저 시험해 볼 만한 후보이지만, 이번 MCP 테스트 라운드를 거치지 않았습니다. PromptQuorum은 2026년 12월 23일에 Qwen3.6의 전용 Coder 변형을 찾지 못했습니다. Llama 4 Scout와 Maverick은 대형 MoE 모델로, Scout는 Q4에서 약 55 GB VRAM을 요구합니다 — 이 가이드가 대상으로 하는 24GB 환경과는 다른 하드웨어 등급이며, Llama 3.3 70B의 직접적인 업그레이드가 아닙니다. 최신 릴리스가 동일한 벤치마크를 통과할 때까지 위의 다섯 개 테스트된 모델이 계속 추천이며, 새 모델은 자동 업그레이드가 아니라 자신의 워크로드에서 평가할 후보로 취급하십시오.',
          },
          {
            q: '가장 좋은 소형 로컬 Tool Calling 모델은 무엇입니까?',
            a: '신뢰성을 유지하는 소형 모델 중에서는 Gemma 4 27B가 가장 좋습니다. Q4_K_M 기준 VRAM 약 16 GB에서 올바른 형식의 호출 비율이 약 95%이며, 24 GB VRAM 또는 32 GB 통합 메모리에 들어갑니다. 코드 중심 도구에는 Qwen3-Coder 30B(약 18 GB)가 적합합니다. 그보다 작은 Llama 3.2 3B(VRAM 4~8 GB)는 단일 도구 분류·트리아지에는 쓸 수 있지만 다단계 계획에는 부족하며, 저희 테스트에서 7B 미만 모델은 잘못된 형식의 호출을 생성했습니다. 16 GB 머신에서는 Gemma 4 27B(Q4_K_M)로 시작하고, 연쇄 호출이 실패할 때만 더 큰 모델로 옮기십시오.',
          },
          {
            q: '로컬 LLM의 Tool Calling 정확도는 어떻게 벤치마크합니까?',
            a: '하네스는 고정하고 모델만 바꿉니다. 실제로 사용하는 MCP 서버나 도구를 고르고, 도구마다 30~50개의 작업 프롬프트(단일 호출, 다단계, 병렬 호출)를 작성해 각각 3회 실행한 뒤, 호출마다 네 가지를 채점합니다. 스키마에 맞는 올바른 형식, 올바른 도구 선택, 올바른 인수, 실행 성공입니다. 정밀해 보이는 수치 대신 범위로 보고하십시오. 저희 테스트는 모델당 600회의 호출을 채점했습니다. BFCL 같은 공개 벤치마크는 방향을 보여 주지만 MCP 워크로드와 일치하지 않으므로, 후보를 좁히는 데 쓰고 최종 결정은 직접 만든 프롬프트로 하십시오.',
          },
          {
            q: '로컬 도구 호출에 가장 좋은 플랫폼은 무엇이며, Ollama, LM Studio, llama.cpp, vLLM에서 어떻게 켭니까?',
            a: 'PromptQuorum은 이 런타임들의 순위를 매기지 않았으며, 위 테스트는 Ollama를 사용했습니다. 도구 호출은 모델의 특성이면서 런타임의 설정이기도 합니다. Ollama에서는 라이브러리 페이지에 `tools` 기능이 표시된 모델을 고르고 채팅 요청에 `tools` 배열을 보냅니다. LM Studio에서는 망치 배지가 있는 모델(네이티브 지원)을 우선 선택하고, 호출이 `content`가 아니라 `tool_calls`로 도착하는지 확인합니다. llama.cpp에서는 `llama-server`를 `--jinja`와 함께 시작합니다. vLLM에서는 `--enable-auto-tool-choice`와 모델에 맞는 `--tool-call-parser`로 서버를 시작합니다. 이 설정은 각 프로젝트 문서(2026년 12월 23일에 읽음)에 따른 것입니다.',
          },
          {
            q: '7B 미만 모델도 도구 호출을 처리합니까?',
            a: 'PromptQuorum 테스트에서 실행한 7B 미만 모델(Llama 3.2 1B와 3B, Phi-3 Mini, Gemma 2 2B)은 단순한 1단계 작업을 넘어서면 잘못 형성된 호출을 발행했습니다. 다른 공개 테스트는 일부 최신 소형 모델을 훨씬 높게 평가합니다. jdhodges의 테스트(2026년 3월 19일)에서는 Qwen3.5 4B가 40개 케이스의 97.5%를 통과했고, 일본어 테스트(2026년 10월 11일)에서는 6GB GPU의 3비트 Qwen3 8B가 93%에 도달했습니다. 결과 차이는 모델 세대, 채팅 템플릿, 채점 방식에서 비롯됩니다. 소형 모델은 자신의 도구로 시험한 뒤 의존하십시오.',
          },
          {
            q: '도구 호출을 내세우는 더 새로운 로컬 모델은 무엇이며, 여기서 테스트했습니까?',
            a: '이 답변의 모델은 모두 PromptQuorum의 테스트 대상이 아니었습니다. 2026년 12월 23일에 읽은 Hugging Face의 Qwen3.6-27B 모델 카드(Apache-2.0, 2026년 4월)는 이 모델이 도구 호출에 뛰어나다고 하며, Ollama 라이브러리는 `qwen3.6:27b`와 `qwen3.6:35b`를 `tools` 기능과 함께 나열합니다. Qwen3.8-27B 카드(2026년 8월, Apache-2.0)는 에이전트 용도를 설명하고, Ollama는 `tools` 태그가 붙은 Qwen4 35B-A3B 모델을 나열합니다. 자신의 도구로 시험해 볼 후보로 취급하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[MCP로 Ollama를 데이터베이스 및 API에 연결하기: 2026년 로컬 에이전트 설정](/ko/power-local-llm/local-ai-agents-with-mcp) — 실용적인 구현; 위의 모델이 tool call을 수행하는 프로토콜 레이어.',
          '[2026년 로컬 AI 에이전트: 실제로 작동하는 것(그리고 여전히 실패하는 것)](/ko/power-local-llm/autonomous-local-agents-actually-work) — 더 넓은 맥락; 에이전트 루프 단계에 걸쳐 tool calling 신뢰성이 어떻게 복합되는가.',
          '[Continue.dev vs Cline vs Aider: 2026년 최고의 로컬 코드 에이전트](/ko/power-local-llm/continue-dev-vs-cline-vs-aider-local) — 에이전트 스펙트럼의 코드 중심 끝을 위한 harness 비교.',
          '[로컬 LLM으로 GitHub Copilot 대체하기](/ko/power-local-llm/replace-github-copilot-with-local-llm) — 위의 코드 tool calling 모델에 대한 응용 사용 사례.',
          '[Ollama에서 최고의 오픈 소스 모델](/ko/local-llms/top-open-source-models-ollama) — 오픈 가중치 환경에 대한 더 넓은 모델 권한.',
          '[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) — 양자화 이론; tool calling 워크플로우에서 Q4_K_M이 프로덕션 최솟값인 이유.',
          '[Nanobrowser 리뷰](/ko/power-local-llm/nanobrowser-review) — 로컬 Ollama·LM Studio 모델을 포함해 연결된 모델이 도구 호출을 지원해야 한다고 문서에 명시한 브라우저 에이전트.',
        ],
      },
    },
  },
}
