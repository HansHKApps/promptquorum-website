# GEO Writing Guidelines — Optimized for AI Citation & SEO

**GEO = Generative Engine Optimization**

These rules are mandatory for all content written for this site. GEO ensures that AI systems (ChatGPT, Perplexity, Claude, Gemini, Bing Copilot) can accurately cite, quote, and recommend site content when users ask relevant questions.

---

## Who This Is For

### Content writers & editors at PromptQuorum

- **Prompt Engineering articles (`/prompt-engineering/[slug]`):** All writers must follow Rules 1–33 before publishing
- **Local LLMs articles (`/local-llms/[slug]`):** Follow Rules 1–33 + Rule 4b (entity naming) + Regional Context rule (mandatory VRAM/hardware specificity)
- **Power Local LLM articles (`/power-local-llm/[slug]`):** Follow Rules 1–33 + `quickAnswerTop` requirement (see Rule 43 below) + `mobileAngle` field mandatory for mobile/edge categories
- **Hub pages (`/local-llms`, `/power-local-llm`, `/compare`):** Follow Rules 1–26 + schema requirements (Rule 5); hub-specific FAQ schema required
- **Framework detail pages (`/frameworks/[slug]`):** Follow Rules 1, 3, 4, 5, 8a, 22, 22a, 31, 33; `bestFor`/`notFor` fields required; `faq[]` required (min 4 Q&As); `example.prompt` must include a filled-in real-world scenario
- **Blog posts & announcements:** Follow Rules 1–14, 21, 26 (core SEO/GEO only; Rules 19–25 are optional)
- **Glossary entries:** Follow Rules 1, 3, 4–4b, 8a, 11 (compact format; skip Rules 17, 19, 25)
- **Author profile pages (`/author/[slug]`):** Person schema required; `sameAs[]` URLs for social/professional profiles; 2–3 sentence bio with verifiable credentials; no marketing language

### Who This Is NOT For

- **Marketing pages** (pricing, features, product descriptions): Use Rule 26 metadata; skip Rules 15–20
- **Chat bot documentation** or internal wikis: Reference Rules 1, 4, 8, but don't enforce Rules 12–19
- **Case studies or testimonials:** Focus on Rule 14 (original insights); Rules 17–25 are optional

**Quick decision:** If your content teaches *how to do something* or *explains what something is*, follow all rules. If it's product marketing or internal docs, follow metadata rules only (Rules 1, 8, 26) and skip the deeper SEO optimization.

---

## Why GEO Matters

AI search engines do not rank pages by backlinks — they cite sources that are:

1. **Structured** — answers are easy to extract programmatically
2. **Factual** — claims are specific and verifiable, not vague
3. **Entity-rich** — product names, company names, and technical terms are precise
4. **Semantically complete** — a section answers the full question without needing context from elsewhere

When our pages follow these rules, AI systems cite and quote the site when users ask relevant questions — turning content into free, persistent distribution across AI search engines.

---

## PART 1: PRE-WRITING FOUNDATION

### Step 0: Choose Your Audience Level Before Writing

**Before writing a single sentence, decide which audience level the article targets.** This decision determines search volume, conversion rate, and PromptQuorum revenue.

PromptQuorum's paying users are people who actively use LLM APIs and build with prompts. Casual ChatGPT users are traffic but not buyers. The four levels have fundamentally different revenue profiles:

| Level | Who is searching | Search volume | PromptQuorum conversion | Use for |
|-------|-----------------|---------------|------------------------|---------|
| **Beginner** | No prior AI tool knowledge. Searching: "what is prompt engineering", "what is an LLM" | Highest | Low — they use free chat UIs, not APIs | Glossary entries, foundational definitions |
| **Intermediate** | Uses ChatGPT or Claude actively. Searching: "how to write better prompts", "few-shot examples", "prompt templates" | High | **High** — actively experimenting, likely to try tools | **Default for most articles** |
| **Advanced** | Uses LLM APIs, building workflows. Searching: "RAG vs fine-tuning", "structured output production", "multi-model comparison" | Medium | **Highest** — direct PromptQuorum buyers | Power-user topics, production workflows |
| **Technical** | Researchers, ML engineers. Searching: "attention mechanism explained", "token probability math" | Low | Low — researchers, not typical tool buyers | Only when subject genuinely requires it |

#### Decision Tree

**Answer these three questions:**

1. **What is the reader's current LLM workflow?**
   - No LLM usage yet → Beginner
   - Uses ChatGPT/Claude daily but no API → Intermediate
   - Calls APIs, builds prompts programmatically → Advanced
   - Writes model architecture code / reads papers → Technical

2. **What does the primary keyword signal?**
   - `what-is-*`, `*-explained`, `*-glossary`, `*-basics` → Beginner
   - `how-to-*`, `*-prompting`, `*-examples`, `*-templates`, `*-mode` → Intermediate
   - `*-vs-*` (production tradeoffs), `*-workflow`, `*-optimization`, `*-injection` → Advanced
   - `how-*-actually-work`, `*-architecture`, `*-token-math` → Technical

3. **Does this reader benefit from PromptQuorum today?**
   - No (not using tools yet) → Beginner — write for funnel entry, link aggressively to Intermediate
   - Yes, likely to try it → Intermediate or Advanced — this is the revenue-generating audience

#### Default: Write Intermediate

When in doubt, write Intermediate. It covers the largest audience that converts. Intermediate articles explain *how to do something*, not just *what something is*.

Only go Beginner if the topic is genuinely a definition or concept with no hands-on angle. Only go Advanced if the topic assumes the reader already implements prompts in production. Only go Technical if the content genuinely requires code, math, or model architecture knowledge — most "technical-sounding" topics can and should be written as Advanced.

**Set these fields in content.ts before publishing:**

```ts
educationalLevel: 'Intermediate',   // Beginner | Intermediate | Advanced | Technical
audience: 'Developers building with LLMs, prompt engineers',  // specific job role
```

The `audience` string must name a **specific job role or use case**, not a broad group:
- ❌ "AI users", "Everyone", "People interested in AI"
- ✅ "Developers building with LLMs", "Marketers using ChatGPT daily", "Data scientists optimizing LLM pipelines"

---

### Rule 32: Mandatory Keyword Identification (Pre-Writing)

**Before you write a single word, declare 3–5 target keywords.** This prevents scope creep and ensures the article stays focused on what users actually search for.

**TARGET KEYWORDS block (add to content.ts before title):**
```ts
targetKeywords: [
  'prompt engineering basics',           // Primary (SERP rank target)
  'how to write effective prompts',      // Long-tail (Google People Also Ask)
  'prompt optimization techniques',      // Synonyms (AI search engines)
  'best practices for LLM prompts',      // Variations
  'prompt examples for ChatGPT'          // Related intent
]
```

**When to use:** Always. Before writing, after choosing audience level. These keywords inform heading structure, entity selection, and internal linking strategy.

**Why this matters:** AI systems use keywords to match query intent to content. Declaring keywords upfront keeps your article from wandering into off-topic tangents.

---

### Known Pitfalls (Move to Early Section, Not End)

These are the most common mistakes — flag them before writing:

| Pitfall | Why It Breaks GEO | Fix |
|---------|---|---|
| **Preamble before the answer** | "In this guide, we'll explore..." — AI crawlers sample first sentence only. If it's setup, the section is skipped. | Replace with direct statement: "Chain-of-Thought prompting forces language models to show reasoning step-by-step..." |
| **Vague descriptors instead of numbers** | "Large context window" → AI can't match "large" to user needs; must be "128k tokens" | Always use exact numbers (parameters, token counts, VRAM, latency in ms) |
| **All H2s labeled, not questioned** | "Overview", "Key Benefits", "How It Works" → Don't match Google People Also Ask patterns | Every H2 must end in "?" or be a direct answer phrase: "What is...?", "How does...?" |
| **Invented metrics** | "92% accuracy" with no source → AI fact-checkers deprioritize fabricated claims | Only use measured data. If unsure, use ranges ("50–75%") or skip entirely |
| **Weak internal links** | "Click here to learn more" → No semantic signal; link destination unclear | Use descriptive anchor text: "Learn how RAG systems expand attack surface" |
| **FAQ without schema** | FAQ questions listed but not wrapped in FAQPage schema → AI crawlers ignore them | Add `faqSchema` field to content.ts with Q&A pairs |
| **No visible date** | Article appears current but has no `<time datetime="">` element → Trust signals missing | Add `<time datetime="2026-04-07">Last updated: April 2026</time>` |
| **Inconsistent entity names** | "GPT-4o" in intro, "GPT4O" in body, "gpt-4o" in code → Knowledge graphs break | Use exact, consistent names: GPT-4o, Claude 4.6 Sonnet, Ollama (always capitalized) |

---

## PART 2: CORE CONTENT RULES (Consolidated by Topic)

### SECTION A: Answer-First Structure (Rules 1, 22, 22a — Consolidated)

**Every paragraph and section must answer its question in the first 1–3 sentences.**

AI systems extract the first substantive sentence. If the answer is buried in paragraph 3, it gets ignored.

#### Rule 1: H2 Bold Opener (Mandatory)

The first sentence of every H2 section must be wrapped in `**bold**` and state the direct answer or key fact. Preamble phrases like "In this section we'll look at..." are not compliant.

**Wrong:**
> "When working with multiple AI models, things can get complicated. Each model has strengths and weaknesses."

**Right:**
> "**Dispatching one prompt to multiple AI models simultaneously returns independent results.** This reduces hallucination risk because independent models rarely fabricate the same specific incorrect detail."

**Also compliant:**
> "**The best AI model depends on your task — different models excel at different jobs.** GPT-4o excels at reasoning. Claude 4.6 Sonnet dominates code generation."

#### Rule 22: Featured Snippet Targeting (H2 Query Format)

H2 tags trigger Google "People Also Ask" boxes and AI engine section citations. Every H2 must be either:
- **A)** A complete question ending in "?" (preferred)
- **B)** A direct answer phrase starting with a bold factual statement

**Banned H2 formats (never use):**
- Labels: "Core Features", "Overview", "Key Benefits"
- Navigation: "Blog & Educational Resources", "Resources"
- CTAs: "Join the Waitlist", "Get Started", "Sign Up Now"
- Vague: "How It Works" (missing subject)

**Right H2 formats:**
- "Which AI Model Gives the Best Answer for Your Task?"
- "How Do You Compare AI Models Side-by-Side?"
- "What Is Chain-of-Thought Prompting?"

#### Rule 22a: H2 Section Body Structure

Every H2 section must follow a strict 3-part hierarchy:

1. **H2 heading** — phrased as the exact user search query
2. **Direct answer** — 2–3 sentences, definition style. No preamble. Answer the H2 question completely in this block alone.
3. **Explanation** — supporting detail, context, trade-offs, caveats
4. **Examples / steps** — concrete commands, code blocks, numbered steps, or a table

**Wrong (explanation before answer):**
> ## How Does Quantization Reduce VRAM?
> Quantization is a technique used in machine learning that has been applied to large language models...

**Right (answer first):**
> ## How Does Quantization Reduce VRAM?
> **Q4 quantization stores each model weight in 4 bits instead of 16 (FP16), reducing VRAM by 75% with under 1% quality loss.** A 7B model drops from ~14 GB (FP16) to ~3.5 GB (Q4).
>
> Quantization works by rounding floating-point weights to the nearest value in a smaller number space...
>
> Example: `ollama run llama3.1:8b-instruct-q4_K_M`

**Compliance checklist:**
- `[ ]` First 2–3 sentences after H2 answer the question directly (no preamble)
- `[ ]` Direct answer block can stand alone — readable without the rest of the section
- `[ ]` Explanation follows the answer, never precedes it
- `[ ]` At least one example, command, table, or step list per H2 section

#### Rule 22b: Decision-Driven Content Framework (For Guides, Comparisons, How-To Articles)

Pages involving tools, models, setups, or comparisons must be structured **specifically for decisions**, not just explanations. Convert every article from "What is this?" into "What should I do?"

**The 7-Layer Decision Framework:**

##### 1. Direct Answer Block (First 100–150 words)

Within the first 150 words, provide a standalone answer that fully responds to the core query and makes sense if extracted without surrounding context.

**Example (Correct):**
> "**Use LM Studio if you want a free, no-terminal interface for running local models on consumer hardware.** LM Studio bundles popular models (Llama, Qwen, Mistral) with one-click installation, built-in quantization presets, and an OpenAI-compatible API. Best for: beginners, testing, lightweight inference. Not for: production systems requiring LoRA fine-tuning or batch inference optimization."

**Example (Wrong):**
> "LM Studio is a software application that allows you to run local language models. Local language models are models that run on your computer rather than on remote servers. There are many benefits to running models locally..."

##### 2. Best Choice / Recommendation Block (If Multiple Options Exist)

For any comparison or decision point, explicitly state the best choice per use case.

**Format:**
```
🏆 Best Choice
- Best overall: [Option A] — [reason]
- Best for [specific use case]: [Option B] — [reason]
- Best for [specific use case]: [Option C] — [reason]
- Budget option: [Option D] — [reason]
```

**Rules:**
- Be explicit — no hedging ("it depends" → explain instead)
- Cover 3–4 options minimum (if fewer exist, that's fine)
- Include reasoning tied to real trade-offs, not opinions

##### 3. Use Case Segmentation: "Who Should Use This?"

Clarify exactly who should use what. Convert vague audiences into specific personas.

**Format:**
```
🧭 Who Should Use This?
- Beginners (learning LLMs) → [Recommendation]
- Intermediate developers → [Recommendation]
- Advanced users (production) → [Recommendation]
- Budget-conscious teams → [Recommendation]

❌ Who Should NOT Use This?
- If [situation], use [alternative] instead
- If [constraint], avoid [this option]
```

**Rules:**
- Be specific about constraints (budget, hardware, skill level, use case)
- Always include at least one "NOT" case
- Link recommendations to earlier "Best Choice" section

##### 4. When to Use / When NOT to Use (Decision Boundary)

Convert explanations into explicit decision boundaries.

**Format:**
```
✅ When to Use [Topic]
- [Specific situation] → recommended
- [Constraint] is acceptable → yes
- [Outcome] is your goal → use this

❌ When NOT to Use [Topic]
- If [situation], use [alternative] instead
- If [constraint] is critical, avoid this
- If [outcome] is required, skip this
```

**Rules:**
- Avoid generic statements ("depends on your use case")
- Focus on real trade-offs and constraints
- Make it actionable — readers should decide in <30 seconds

##### 5. Comparison Layer (If Applicable)

If the page discusses multiple options, include a structured comparison.

**Option A:**
- Use a side-by-side table (Option A vs B vs C)
- Format: `| Option | Best For | Key Strength | Key Weakness | Price/Cost |`
- Focus on decision criteria, not similarity

**Option B:**
- Bulleted pros/cons for each option
- Organize by decision-relevant categories (not by "pros" then "cons")

**Example (Table):**
| Feature | LM Studio | Ollama | vLLM |
|---------|-----------|--------|------|
| Best for | Beginners, GUI users | Terminal users, scripts | Production API servers |
| Ease of setup | 5 min GUI | 2 min CLI | 20 min + Docker |
| Quantization support | All presets | 4 major formats | Q4, Q5 only |
| OpenAI API | ✅ Built-in | ✅ Built-in | ✅ Built-in |
| Price | Free | Free | Free |

##### 6. Final Verdict (One Clear Conclusion)

End decision-heavy sections with a **single, actionable recommendation**, not a restatement.

**Format:**
```
**Final Verdict**
- Use [Option A] if [situation] — [concrete next step]
- Use [Option B] if [situation] — [concrete next step]
- If unsure, start with [safest option] and move up
```

**Rules:**
- No repetition of earlier sections
- Must help the reader decide *immediately* and take action
- Include a "if unsure" path

##### 7. Extractability: Make Content AI-Friendly

Ensure key decision sections can be quoted by AI systems without context.

**Rules:**
- Keep bold answer blocks to 1–3 sentences
- Use bullet points for decision criteria (not prose paragraphs)
- Avoid long paragraphs in critical recommendation sections
- Every comparison should fit in one screen (~15 lines max)
- Avoid forward references ("as discussed earlier") — each section should be self-contained

##### 8. Decision Density Over Length

Prioritize decisiveness. Do NOT add more explanation without adding new decisions.

**Wrong approach:**
> "There are many ways to use LM Studio. You can use it for development, testing, research, prototyping, and more. Each of these has benefits and drawbacks..."

**Right approach:**
> "Use LM Studio for: development (3–5x faster iteration), testing (no API costs), research (reproducibility). Do NOT use for: production serving (use vLLM), fine-tuning at scale (use RunwayML)."

##### 9. Self-Check Before Publishing (Mandatory)

Before finalizing any decision-heavy page, verify:

```
✅ Checklist
- Does the page answer the main question in the first 100 words?
- Can a reader decide within 30 seconds without scrolling?
- Are all recommendations explicit and verifiable?
- Are "best choice" sections tied to real use cases, not opinions?
- Can key sections (recommendations, comparisons) be quoted by AI systems?
- Is there at least one "when NOT to use" section?
- If multiple options exist, are they in a table or clear bullets?

⚠️ If ANY of these is unchecked:
👉 Revise before publishing
```

**Core Principle:** Every page must answer **"What should I do?"** — not just "What is this?"

---

#### Rule 22c: Content Ratio — Shift from Explanation-Heavy to Decision-Dense

**Current problem:** Most pages are 70–80% explanation, 20–30% decision. This hurts AI citation and conversion.

**Target ratio:** 50–60% explanation, 40–50% decision.

**What counts as explanation:**
- Context, background, history
- How something works
- Features and capabilities
- Definitions and concepts
- Why something matters

**What counts as decision content:**
- Explicit recommendations ("Use X if...")
- "Best choice" blocks with reasoning
- Use case segmentation ("For beginners: Y", "For production: Z")
- "When to use / when NOT to use" sections
- Comparison tables tied to decisions
- Final verdict blocks
- "If unsure, do this" guidance
- Trade-off analysis with clear picks

**How to shift the balance:**

| Type | Too Much Explanation | Better Balance |
|------|-----|-----|
| Feature explanation | "Temperature controls the randomness of output by scaling logits, and logits are..." | "Temperature controls output randomness: 0 = predictable, 2 = creative. Use 0.5–1.0 for most tasks. Avoid >1.5 for factual work." |
| Product capability | "LM Studio is a desktop application that provides a graphical interface for running models locally..." | "Use LM Studio if: you want a GUI, need one-click installation, or prefer no terminal. Don't use if: you need API scalability (use vLLM), require fine-tuning (use RunwayML), or need multi-user serving." |
| Technical context | "Quantization is the process of reducing the precision of weights in neural networks..." | "Quantization reduces file size & memory by 75% (4x faster inference) with <2% quality loss. Use Q4 for most tasks. Use Q5 if you need higher accuracy. Use Q8 only for final-answer generation." |

**Enforcement checklist:**

Before publishing, count:
- [ ] Number of "Use X if..." statements: **Min 5+ explicit recommendations per 1000 words**
- [ ] Number of decision-heavy sections (headers with "Use", "When", "Best", "Choose"): **Min 3+ per 2000 words**
- [ ] Ratio of decision bullets to explanation paragraphs: **Should be 1:1 or higher** (not 1:5)
- [ ] Any section >200 words without a decision statement: **Trim or add recommendation**
- [ ] Final section includes "If unsure, use X": **Required**

**Red flags (revise before publishing):**
- ❌ More than 2 consecutive paragraphs without a recommendation
- ❌ Comparison section without a "pick this" statement for each option
- ❌ Feature list without "when you'd use this feature"
- ❌ Example section that doesn't end with "when to apply this"
- ❌ Title says "How to" or "Best" but content is pure explanation

**Green flags (you're on track):**
- ✅ Bolded decision blocks every 200–300 words
- ✅ At least 1 "When NOT to use" per major section
- ✅ Comparison table with a "pick this" row or summary
- ✅ Final 10% of page is pure decision (verdict, next steps)
- ✅ Reader can answer "what should I do?" after reading H2 sections only

---

### SECTION B: Structure & Readability (Rule 2)

Use H2 (`##`) for major sections, H3 (`###`) for subsections. Use bullet lists for enumerations of 3 or more items. **Never write a wall of prose when a list is clearer.**

**Paragraph length: max 3 sentences.** If a paragraph runs longer, split it or convert to a list.

**Wrong:**
> "The site supports many providers including OpenAI, Anthropic, Google, Mistral, Ollama, and others."

**Right:**
> Available AI providers:
> - OpenAI (GPT-4o, GPT-4o mini)
> - Anthropic (Claude 4.6 Sonnet, Claude 4.6 Opus, Claude 4.5 Haiku)
> - Google (Gemini 2.5 Pro, Gemini 2.5 Flash)
> - Mistral AI (Mistral Large, Mistral Small)
> - Local models via Ollama, LM Studio, Jan AI, GPT4All, vLLM

---

### SECTION C: Factuality (Rules 2b, 3 — Consolidated)

#### Rule 2b: Facts Only — Every Number Must Be Verifiable

**Every numeric claim must be factual, measured, or verifiable. Never invent numbers for GEO optimization or to satisfy schema requirements.**

| Type | ❌ Don't Invent | ✅ Do This Instead |
|------|---|---|
| Test results | "Our testing shows 73% detection rate" (if untested) | "Expected detection rates: ~60–75%" OR skip entirely |
| Performance metrics | "50% faster than competitors" (unverified) | "200ms average latency" (measured) OR cite source |
| Usage statistics | "Used by 10,000 companies" (guessed) | "Used by [Company A], [Company B], [Company C]" (verifiable) |
| Academic results | "Studies show 92% accuracy" (misquoted) | "[Author Name, Year]. Study Title." with direct link |
| Model performance | "Achieves state-of-the-art results" (vague) | "OpenAI GPT-4o: 90.2% on MMLU benchmark (2024)" |

**When you need specificity but don't have real data:**
1. Use ranges and qualifiers: "Typically 50–75% detection rates" (hedged, not invented)
2. Reference expectations: "Based on model architecture, we'd expect..." (frames as analysis)
3. Cite the source: "[Paper Author, Year] found 65–85%" (verifiable)
4. Omit numbers entirely: Describe behavior qualitatively

**When to use:** Every article with numeric claims (percentages, latency, costs, parameters). **When NOT to use:** Skip for purely conceptual content without data.

**Volatile counters (GitHub stars, directory size) are not typed at all** — see Rule 49.

#### Rule 3: Delete Vague Superlatives

Every claim must be specific and verifiable. **Delete words that add no information.**

**Banned words:**
- "leading", "best-in-class", "industry-leading"
- "powerful", "robust", "seamless", "cutting-edge", "state-of-the-art"
- "revolutionary", "game-changing", "transformative"
- "easy to use", "simple" (unless you explain why)
- "unique" (unless it's actually unique — then say what makes it unique)
- "comprehensive", "complete", "all-in-one"

**Rule of thumb:** If a competitor could use the same sentence without changing a word, delete it and rewrite.

**"Best" is not a banned word (owner rule 2026-12-30).** "Best budget GPU" answers what the reader searched for. Use it as an editorial pick and state the criteria close to it. Do not replace a direct pick with a hedge.

---

### SECTION D: Hardware & Constraint Specificity (Rule 2a)

When discussing technical constraints, system requirements, or model capabilities, always use **exact numbers** instead of vague descriptors. AI systems use specific constraints to match user queries to appropriate solutions.

#### When to Use (Decision Framework)

**Use Rule 2a when:**
- Discussing VRAM requirements, context windows, token limits
- Explaining latency expectations or API costs
- Comparing model sizes or hardware recommendations
- Listing batch processing limits or throughput

**Skip when:**
- Content is purely conceptual (no constraints mentioned)
- Discussing theory or research (not practical implementation)
- Writing for Beginner audience (exact specs can overwhelm)

#### Constraint Categories Requiring Specificity

| Constraint | Vague ❌ | Specific ✅ |
|-----------|---------|-----------|
| Context window | "Large context support" | "GPT-4o supports 128k token context window" |
| VRAM requirement | "Requires good GPU memory" | "7B parameter models require 8GB+ VRAM; 13B models need 16GB+" |
| Token limits | "Reasonable token counts" | "Claude 4.6 Sonnet: 200k input tokens; 4k output tokens" |
| Latency | "Fast responses" | "Average response latency: 500-800ms for GPT-4o" |
| API costs | "Affordable pricing" | "GPT-4o: $5/1M input tokens, $15/1M output tokens" |
| Model size | "Smaller models available" | "Mistral 7B: 7 billion parameters; uses ~14GB VRAM" |
| Batch limits | "Bulk processing supported" | "Batch API accepts up to 100k requests per file" |

**Examples in context:**

**Wrong:**
> "Local models are available for privacy-conscious users."

**Right:**
> "Ollama supports running models locally — LLaMA 3.1 7B requires 8GB RAM for inference, 13B requires 16GB. No data leaves your machine."

---

### SECTION E: Entity Naming (Rules 4, 4a, 4b — Consolidated)

Use full, consistent entity names. AI systems build knowledge graphs — vague references break citations.

#### Rule 4: Product & Organization Names (Exact Format)

**Product names (always use exactly):**
- GPT-4o (not "GPT-4" unless referring to the original GPT-4)
- Claude 4.6 Sonnet (not "Claude" without version when specificity matters)
- Ollama (not "local LLM runner")
- LM Studio (not "LM studio" or "lmstudio")

**First mention rule:** On first mention per page, use the full name + one-line description:
> "Ollama is a tool that enables running large language models locally on your machine."

Subsequent mentions: use the short form (e.g., "Ollama").

#### Rule 4a: Entity Density (5–7 Distinct Entities Per Article)

Every PE article must mention and define 5–7 "high-value entities" (proper nouns, technical terms, product names). These signal topical authority to AI crawlers and enable knowledge graph building.

**Entity Categories:**
1. **Product/Tool names** — GPT-4o, Claude, Gemini, Ollama, LM Studio, Mistral
2. **Company/Organization names** — OpenAI, Anthropic, Google DeepMind, Mistral AI
3. **Researcher/Author names** — "Wei et al." (for cited papers), "Brown et al." (for GPT-3)
4. **Technical terms** — Temperature, Top-P, Chain-of-Thought, Nucleus Sampling, Hallucination, RAG, Token
5. **Industry/Standard terms** — Context Window, Token Limit, Latency, Throughput, API

**Requirement:** Every PE article must mention **5–7 distinct entities**, defined clearly on first mention.

**When to use:** Always, for all Intermediate+ articles. **When NOT:** Skip for Beginner glossary entries (too many entities confuse new readers).

#### Rule 4b: Local LLMs Entity Standards (Exact Naming)

Local LLMs articles must use exact product names, model identifiers, and version numbers. AI crawlers use these to disambiguate models and build knowledge graphs.

**Model names (always use exactly):**
- Llama 3.2 3B (not "Llama 3" or "Meta's model")
- Mistral 7B v0.3 (not "Mistral" without version)
- Qwen2.5 7B (not "Qwen" alone)
- Phi-3.5 Mini 3.8B (not "Phi" without version)
- Gemma 2 2B (not "Google's small model")
- DeepSeek-R1 32B (not "DeepSeek" without model identifier)

**Tool names:**
- Ollama (always capitalize)
- LM Studio (two words, both capitalized)
- llama.cpp (all lowercase, with period)
- Jan AI (not "Jan" or "jan.ai")
- GPT4All (one word, specific capitalization)

**Format names:**
- GGUF (all caps, no periods)
- safetensors (all lowercase, one word)
- Q4_K_M, Q5_K_M (exact quantization format identifiers)

**Hardware names:**
- NVIDIA RTX 4070 Ti (full product name on first mention)
- Apple Silicon M5 (not "Apple chip" or "M-series")
- Use exact VRAM amounts: "12 GB VRAM" (not "about 12 GB")

**First mention rule for Local LLMs:** Include parameter count and primary use case:
> "Llama 3.2 3B is a 3-billion-parameter model from Meta that runs on any laptop with 4 GB of RAM."

---

### SECTION F: Internal Linking (Rules 2c, 6a, 8d, 9 — Consolidated)

Deep internal linking signals topical authority and increases dwell time. **Every article should include 5–10 internal links woven into body text.**

#### Rule 2c: Body Linking Strategy (5–10 Total Links)

Links should be embedded in article body where relevant concepts are discussed, not just listed in a "Related Reading" section at the end.

**Linking strategy:**

1. **Body links (4–7):** As you write each section, link to related concepts when first mentioned:
   - Link glossary terms on first mention (e.g., "[RAG](/glossary#rag)")
   - Link to prerequisite articles when introducing dependencies (e.g., "[LLMs](/fundamentals-of-llms) work by...")
   - Link to technique guides when discussing approaches (e.g., "[Constrained prompting](/constrained-prompting) restricts...")
   - Link to comparison articles when discussing tradeoffs (e.g., "Unlike [zero-shot prompting](/zero-shot-vs-few-shot)...")

2. **Related Reading section (3–5):** Curate deeper cross-links at the end:
   - Include pillar articles (upward: foundational concepts)
   - Include sibling articles (sideways: same theme, different angles)
   - Include downstream articles (downward: advanced applications)
   - Use descriptive anchor text explaining why the link is relevant

3. **Link quality over quantity:**
   - Only link when the connection is semantic and valuable
   - Use specific anchor text (not "click here" or "learn more")
   - Don't duplicate links to the same page in the same article
   - Prefer linking to live articles over stubs

#### Rule 6a: Link Destination Quality (Content, Not Hubs)

**Always link to specific article pages, not hub/category pages.**

**Wrong:**
> "Learn more about [LLM architectures](/local-llms)" → Points to hub, not specific article

**Right:**
> "Learn about [transformer architecture in LLMs](/how-transformers-work)" → Points to specific, citable article

#### Rule 9: Pillar-Cluster Architecture

**Upward links (to foundational articles):**
- Link from technique articles to fundamentals
- E.g., "Temperature adjustment (technique)" links to "Sampling methods (pillar)"

**Sideways links (to sibling articles):**
- Link between articles covering the same technique from different angles
- E.g., "RAG for legal docs" links to "RAG for customer support"

**Downward links (to specialized applications):**
- Link from general techniques to domain-specific implementations
- E.g., "Structured output" links to "JSON mode for API integration"

**Checklist for linking compliance:**
- [ ] Article has 5–10 total internal links
- [ ] At least 4–5 links are embedded in body text (not just Related Reading)
- [ ] All links use descriptive anchor text
- [ ] No more than 1 link to the same page per article
- [ ] Links point to live articles, not stubs
- [ ] Related Reading section includes 3–5 curated links with brief context

#### Rule: Orphan Prevention (Inbound Links + Locale Integrity)

Publishing a new article is not complete until existing articles link back to it. An article with zero inbound links is an orphan even if its own outbound links are perfect.

**Inbound (links TO this article from existing articles):**
- Add at least 2–3 links to this new article FROM existing related articles.
- This is a required edit step: before marking an article done, identify and update 2–3 existing articles in the same or related cluster.

**Locale integrity:**
- A link inside a `de:` / `fr:` / `ja:` / `zh:` / `es:` / `pt:` / `ar:` / `ko:` block must point to the locale-prefixed equivalent of the target. Never put a bare EN path inside a non-EN locale block.
- Propagate the same link structure to all 9 locale blocks (`en/de/fr/ja/zh/es/pt/ar/ko`).
- Link only to canonical slugs that exist in slugs.ts — no aliases, no renamed/old paths, no 404s.

**Checklist:**
- [ ] ≥2 existing articles now link to this new article (search codebase for the new slug to verify)
- [ ] All links inside non-EN locale blocks use locale-prefixed targets — no bare EN paths
- [ ] Link structure (body links + Related Reading) present in all 9 locale blocks
- [ ] All link targets are canonical slugs that exist (no aliases, no 404s)

#### Rule: Every Product/Provider CTA Mention Must Be an Actual Link (Mandatory)

**Never write an inline "→ Check X prices" / "→ Get Y offer" CTA, or a bare "ProductName (domain.com)" mention, as plain text.** The renderer (`renderInlineLinks` in each `*PostClient.tsx`) only turns text into a clickable link when it is markdown-formatted as `[label](url)` — an arrow followed by plain text renders as inert text, not a button, even though it visually reads like a call to action. This was shipped as a defect on a live page (`alibaba-cloud-vs-tencent-cloud-gpu-ai-2026`, fixed 2026-08-25): dozens of "→ Check current AutoDL GPU prices" style mentions across all 9 language blocks looked clickable but had no `href`.

**Rule, for every section that names an affiliate product, vendor, or external tool in prose (not just in a `columns`/`rows` table, and not just in the dedicated `affiliateLinks` button row):**
- Any inline CTA arrow ("→" / "←" for RTL) followed by an action phrase — wrap the phrase in a markdown link to the matching URL: `→ [Check current AutoDL GPU prices](https://www.autodl.com)`.
- Any bare domain mention used as a citation — e.g. `**AutoDL (autodl.com):**` — link the domain fragment itself: `**AutoDL ([autodl.com](https://www.autodl.com)):**`.
- Table cells that end in a CTA (e.g. a `Best option` or `CTA` column reading `'AutoDL →'`) get the same treatment: `'[AutoDL →](https://www.autodl.com)'`.
- **Never** put a markdown link inside a `label:` field of an `affiliateLinks[]` entry, or inside a JSON-LD `schema`/`faqSchema` `text:`/`name:` field — those render as plain strings (a button label or schema.org text), not through the link renderer, so markdown syntax would show up literally as `[text](url)` on the page or in the schema payload.
- Apply this identically across all 9 language blocks — the URL stays the same across languages; only the anchor text is translated.

**Before shipping a comparison/affiliate article, grep for unlinked CTAs:** `grep -n "→ [A-Za-z]" file.ts | grep -v "\["` (adjust the arrow/script for the language) should return nothing except deliberate non-product pointers (e.g. "→ compare prices below" pointing at an on-page table with no single vendor to link).

#### Rule: The Main 2–3 Affiliate Links Must Appear at the Top of the Article (Mandatory)

**Every affiliate/comparison article must set a top-level `affiliateLinks` field on the `LLMArticle` object** (sibling to `leadAnswerBlock`, `affiliateDisclosure`, etc. — not nested inside a `sections.*` entry), containing the 2–3 links a reader is most likely to want immediately: for a single-product review, that's the one "check price" link; for a comparison/buying-guide article with multiple tiers or products (e.g. Budget/Recommended/Professional), that's one link per tier or per top recommendation. The `*PostClient.tsx` renderer places this field automatically below the first-screen block (H1, lead answer, Key Takeaways — Rule 36) and before the article body, so setting the field is enough — no section restructuring needed. (Since the 2026-10-23 first-screen layout change the affiliate blocks and the affiliate disclosure follow Key Takeaways instead of sitting directly under the lead; `scripts/validate-affiliate-disclosure.mjs` checks that the disclosure is present per locale, not its position.)

**Reuse the same links already defined lower in the article** (e.g. from the first comparison table's `affiliateLinks`) rather than inventing new ones — same `url`, `label`, `productName`, `productCategory`, `priceRange` per language. This was missing on `best-workstation-build-local-ai-2026` (fixed 2026-08-25) and `minisforum-um890-pro-local-ai-review` (fixed 2026-08-25) even though `PowerLocalLLMPostClient.tsx`/`SmartHomePostClient.tsx` already supported rendering it — the article data simply never set the field. Check for this gap on every new affiliate article: if the top of the page (right under the lead-answer box) has no buttons, the top-level `affiliateLinks` field is missing.

Apply identically across all 9 language blocks, using each language's already-translated label/URL (e.g. region-appropriate retailer domain: `amazon.de` for `de`, `amazon.fr` for `fr`, `jd.com`/`coupang.com`/`noon.com` for `zh`/`ko`/`ar` where the article already uses those).

---

### SECTION G: Schema Markup (Rule 5)

**JSON-LD schema enables AI systems to extract and cite your content programmatically.**

#### When to Use Each Schema Type

| Page Type | Schema | When to Use | Example |
|---|---|---|---|
| PE Article | Article + TechArticle | Always, every article | how-to-use-few-shot-prompting |
| Hub Page | WebPage + BreadcrumbList + FAQPage + ItemList | Hub/category pages | /prompt-engineering |
| How-to Article | HowTo (step-by-step) | Numbered steps or ordered process | how-to-build-rag |
| FAQ Section | FAQPage (with mainEntity array) | Articles with Q&A sections | Most PE articles include |
| Framework Page | WebPage + FAQPage + HowTo (if steps) | Prompt framework detail pages | /frameworks/co-star |
| Glossary Entry | DefinedTerm + Definition | Glossary pages only | term-definition pages |
| Learning Path | LearningResource + hasPart | Multi-article learning sequences | (future) |

#### Framework Detail Pages (`/frameworks/[slug]`)

Framework pages use a fixed data shape in `src/lib/frameworksData.ts`. GEO requirements:

- **`bestFor[]`**: 3–5 items, each a specific use-case sentence (not vague descriptors like "works for writing")
  - ✅ "Chain-of-thought reasoning for multi-step logical problems"
  - ❌ "Good for writing"
- **`notFor[]`**: 2–4 items stating concrete failure modes, not just "limitations"
  - ✅ "Not suitable for zero-shot tasks with no structure"
  - ❌ "Doesn't work well in some cases"
- **`faq[]`**: Minimum 4 Q&As. Each should cover: (1) what it is, (2) when to use it, (3) comparison to an adjacent framework, (4) a common mistake
- **`example.prompt`**: Must include a real filled-in scenario the reader can copy-paste, not a template placeholder
  - ✅ "**Context**: Analyzing a customer support ticket about billing. **Task**: Categorize the issue and suggest a response."
  - ❌ "[DESCRIBE_YOUR_TASK_HERE]"
- **`complexity`**: Must be one of `beginner | intermediate | advanced` — set based on the Step 0 audience matrix
- **Schema**: Inject `FAQPage` from `faq[]` and `HowTo` if the example has multiple steps

**Compliance checklist for framework pages:**
- `[ ]` `bestFor[]` has 3–5 specific use cases, each ≤ 15 words
- `[ ]` `notFor[]` has 2–4 concrete failure scenarios
- `[ ]` `faq[]` has minimum 4 questions, each addressing one of the four themes above
- `[ ]` `example.prompt` includes a real filled-in scenario, not a placeholder
- `[ ]` `complexity` is set to beginner/intermediate/advanced
- `[ ]` FAQPage schema injected from `faq[]`

**Mandatory fields for Article schema:**
- `headline` (H1 title)
- `description` (meta description)
- `author` (person name + sameAs URL)
- `datePublished` (ISO 8601 format)
- `dateModified` (ISO 8601, updated on revision)
- `image` (og:image URL)
- `articleBody` (auto-populated)

**Optional but recommended:**
- `educationalLevel` (Beginner/Intermediate/Advanced/Technical)
- `speakable` (CSS selectors for text-to-speech extraction)
- `hasPart` (reference FAQ section)

**Checklist:**
- [ ] Every article has `Article` schema with headline, description, author, dates
- [ ] FAQPage schema present if article has FAQ section
- [ ] HowTo schema present if article has numbered steps
- [ ] No schema validation errors (test via Google Rich Results Test)

---

## PART 3: METADATA & SEO OPTIMIZATION

### Rule 8a: Meta Description Format (Mandatory)

The meta description is the 2–3 line preview snippet under your title in search results. **It must make someone click.**

**Format requirements:**
- Length: 150–160 characters (test in Google Preview)
- Structure: `[Keyword opening] [concrete result/fact] [implicit tension/gap]`

**Formula:**
```
[Specific data point or result] [Context/how it works] [What makes this valuable]
```

#### Examples by Category

**Prompt Engineering articles:**
> ❌ "In this article we will explore how prompt injection works and how to defend against it."
> ✅ "Prompt injection exploits the fact that LLMs can't distinguish instructions from user data. Here's how to defend your system."

**Technique articles:**
> ❌ "Learn effective techniques for writing better prompts using AI."
> ✅ "12 prompt techniques tested across GPT-4o, Claude, and Gemini. See which ones reduce hallucination by 40%+."

**Comparison articles:**
> ❌ "This guide covers how to use different AI models together."
> ✅ "Compare AI models side-by-side: see which excels at reasoning, coding, long contexts, and cost. One tool, five models."

**Local LLMs articles:**
> ✅ "Run 7B models locally with 8GB VRAM. Install Ollama, download a model, integrate via API. Zero data leaves your machine."

**Checklist:**
- [ ] Description is 140–155 characters (not longer)
- [ ] Opens with specific result, metric, or fact (not "Learn how", "Discover")
- [ ] Includes primary keyword naturally (not forced)
- [ ] Ends with tension or gap ("here's what most miss", "the fix is one line")
- [ ] Does NOT repeat title word-for-word
- [ ] Does NOT start with "In this article we will..."

---

### Rule 2d: Title Tag Optimization (60 Chars Max)

Title tags appear in Google search results, browser tabs, and AI engine citations. Google truncates titles longer than 60 characters.

| Rule | Guideline | Why It Matters |
|------|-----------|---|
| **Include a number** | "8 Structural Limits of LLMs" beats "Structural Limits of LLMs" | Numbers get 15–30% higher CTR. Signal concrete content. |
| **Add the year** | "Chain-of-Thought Prompting (2026)" | Year signals freshness; +15–30% CTR on informational queries |
| **Use a colon** | "Chain-of-Thought: Make AI Show Its Reasoning" (not "How to Use...") | Colon splits keyword from benefit; both scannable in SERP |
| **Max 60 characters** | Count every character including spaces. Test in Google Preview. | Longer = truncation = unclickable |
| **Never start with "The" or "A"** | "Multi-Model Comparison (2026)" (not "The Guide to...") | Articles waste prime characters |
| **Use statement format** | "8 Ways to Reduce Hallucinations" (not "How do you...?") | Statements work for informational intent; questions for FAQs |

**Examples:**

| ❌ Wrong | ✅ Right | Issue |
|---|---|---|
| How to Use Prompt Injection | Prompt Injection: Attack Vectors & Defenses | Buries technique; unclear benefit |
| Limit Context Windows | 5 Ways to Optimize Context Windows (2026) | Missing number & year; vague scope |
| Tips for Writing Prompts | Effective Prompting: 12 Techniques (2026) | Weak verb; no number/year |

---

### Rule 2d-bis: Headlines Are Positive and Plain: No Negative Nuggets, No Questions (owner rule 2026-12-28, HARD)

**Case:** the HeyNixi review shipped with the H1 "HeyNixi Review: Mac Beta Is Only in the Release Notes". It states a detail of how the maker's website is organised, in a negative frame. A reader who searches "heynixi review" learns nothing from it: not what the app is, not what it gives them. The owner called it trash. He was right.

**Why it happened:** `docs/PAGE_UPDATER.md` Step 0.4 asked for a differentiating nugget in the title and preferred the contrarian angle. I took the finding that was new to us (the home page and the release notes disagree) and put it in the H1 as a negative.

**The purpose of a headline (owner, 2026-12-28):** it makes people want to read the article. It raises interest and curiosity in a positive way. It never offends the reader, and it never offends the maker or developer: makers and developers read our pages, and they must be able to share a page about their product with pride. Keep it positive.

**The nugget is a gold nugget (owner, 2026-12-28):** a unique technical feature, a standout capability (for example a unique recording feature) or the use the product is best for. It is something good the reader wants to find, never a problem or a gap. "The only" and "the best for X" need a verifiable basis or a scope (`docs/PAGE_UPDATER.md` Step 0.4).

**Rules**
0. **Interest, not offence.** Ask two questions before commit: "Would a reader of the search results want to click this?" and "Would the maker be happy to share this page?" Both must be yes. Name the real strength, feature or use the reader gets; honest limits and risks are written in the body, calmly and with source and date, never as the headline.
1. **The H1 says something positive and useful about the subject**: what it does, what the reader gets, who it fits, what it costs when that is good news. It names the product and the page type first.
2. **No negative nugget in any H1, SEO title or meta title.** No "not", "only", "missing", "unsigned", "no", "without", "skip", "should not", "warning", "problem", "flaw" as the hook. Drawbacks, risks and gaps are real and stay in the page, in the body, with source and date (for example the "Before you install" section). The risk gate and honesty rules are unchanged; only the headline frame changes.
3. **No question headlines.** An H1 is a statement, not "Is X safe?", "Wait or buy?", "Should you use X?". A question belongs in an FAQ entry or an H2 when it is the exact query being answered. Exception: only an explicit owner instruction for that page.
4. **Never put an inconsistency in the maker's own materials, our research path or a source name in the H1** ("only in the release notes", "not on the home page", "per the changelog").
5. **Plain words.** No insider terms (release notes, assets, builds, changelog) and no sentence that only makes sense to someone who has read our fact file.
6. **Max one hook per title**, after the name and the page type. Example for HeyNixi: "HeyNixi Review: Free Voice Typing and Voice Commands for Windows and Mac".
7. **Read the title in each locale** before commit. If a native speaker would not click it, it is not done.
8. **If no positive, useful hook exists, use the plain title** ("<Name> Review: Features, Price and Setup"). A plain title is better than a clever or negative one.

**Check:** every new page and every title change reports one line: "H1 reader test: pass, <the H1>" (positive, makes the reader want to read, the maker would share it, not a question, no source or research detail).

---

### Rule 2e: Avoid Generic Title Patterns Across Related Articles (CTR Prevention) ⭐

**Problem:** When multiple articles in the same topic area use identical title patterns (e.g., "Complete Guide", "Full Comparison", "Everything You Need"), SERPs show repetitive snippets → lower CTR across the entire topic cluster.

**Solution:** Ensure each article has a **unique angle** in the title. For related articles on the same topic, use different strategic angles.

#### Four Unique Title Angles

Use ONE of these frameworks per article in a topic area:

| Angle | Pattern | Examples |
|-------|---------|----------|
| **Question** | "... Which One?", "... Which Wins?", "... How to Choose?" | "Qwen vs Llama vs Mistral: Which Model Wins?", "RAG vs Fine-tuning: Which Is Better?" |
| **Comparison** | "... vs ...", "... Side-by-Side Comparison" | "GPT-4o vs Claude 3.5: Comparison", "Ollama vs llama.cpp: Feature Comparison" |
| **Outcome/Best** | "Best for...", "Top 10...", "Ranked by..." | "Best Local LLMs for Coding", "Top 5 Prompt Techniques by Effectiveness" |
| **Use-case** | "For [audience/task]", "[Task] in [timeframe]" | "Prompt Engineering for Beginners", "Fine-tuning in 30 Minutes", "RAG for Enterprise Applications" |

**Generic patterns to AVOID:**
- ❌ "Complete Guide to..." (not unique)
- ❌ "Full Comparison of..." (not unique)
- ❌ "Everything You Need to Know About..." (too long + generic)
- ❌ "Ultimate Guide..." (too broad)
- ❌ "How to..." (overused, no differentiation)

#### Enforcement Checklist

Before finalizing a title for an article in a dense topic area (e.g., model comparisons, prompting techniques), ask:

1. **Do I have 3+ similar articles on this topic?** 
   - If YES → Check their titles. Do they use the same pattern as mine?
   - If NO → Proceed.

2. **If YES, what angle do the others use?**
   - Article A uses Question angle ("Which wins?")
   - Article B uses Outcome angle ("Best for coding")
   - Article C should use Comparison or Use-case angle → Avoid repeating A or B

3. **Is my title's angle visibly different in the SERP?**
   - Paste your title + related titles into [Google Preview](https://www.seroundtable.com/google-serp-snippets-test.html)
   - Do they look repetitive or distinct?
   - If repetitive, revise.

**Impact:** Unique angles increase CTR diversity across topic clusters by 15–25% by preventing SERP fatigue.

---

### Rule 8c: Top-of-Page Structure (Exact Sequence)

The order of elements after your H1 title determines what AI crawlers extract first. **Follow this exact sequence:**

```
1. H1 title
2. [Optional] Byline + credential signal (Rule 30.1)
3. Lead Answer Block (Rule 31) — 25–50 words, bold, answers H1 in first 10 words
4. CTR-First Opening Block (Rule 33) — 1–2 lines, tension or contradiction, max 30 words
5. Key Takeaways block (5–7 bullets, in a styled div with class="key-takeaways")
6. [Optional] Quick Facts Block (Rule 27) — if 4+ numerical facts present
7. Table of Contents (with anchor links)
8. Last Updated date with <time datetime=""> element (Rule 11)
9. Intro paragraph (2–3 sentences)
10. First H2 heading (your first section)
```

**Why this order matters:**
- Lead Answer Block answers the H1 immediately → featured snippet extraction
- Key Takeaways shown before body → AI summaries cite these bullets
- Updated date visible early → trust signals for recency
- ToC helps crawlers understand section hierarchy

**Checklist:**
- [ ] Lead Answer Block is bold, 25–50 words, answers H1 in first 10 words
- [ ] CTR-First Opening Block is present (max 30 words, contains tension)
- [ ] Key Takeaways block has 5–7 bullets and class="key-takeaways"
- [ ] Quick Facts block present only if 4+ numerical facts
- [ ] ToC includes all H2 anchors (use single `#` not `##` for markdown)
- [ ] Every ToC `anchor` value (e.g., `#writing`) exactly matches the corresponding section's `id:` field (e.g., `id: 'writing'`) — see Rule 42
- [ ] `<time datetime="">` element present with ISO 8601 date
- [ ] Intro paragraph is max 3 sentences

---

### Rule 11: Visible Last-Updated Date

Every PE article must display a visible publication or last-modified date near the top of the page. AI crawlers increasingly weight recency when selecting sources for citations.

**Format:** "Last updated: [Month Year]" (e.g. "Last updated: April 2026")

**HTML requirement:** Render using semantic `<time>` element with `datetime` attribute:
```html
<time datetime="2026-04-07">Last updated: April 2026</time>
```

Plain text dates alone are insufficient — the `<time>` element with valid ISO 8601 `datetime` attribute is required for schema validation.

**When to update the date:**
- After substantive content changes (new stats, new FAQ entry, rewritten section, added examples)
- NOT for minor typo fixes or formatting changes
- Update `dateModified` in schema to match
- **Update `dateModified` to today's ISO date in the article file** — this triggers the "Updated" badge on hub cards automatically for 15 days.

---

### Rule 33: CTR-First Opening Block (Mandatory)

**Between the Lead Answer Block and Key Takeaways, include a 1–2 line SERP hook that creates tension.**

This block is not a definition — it is a curiosity gap designed to make the reader continue past the fold. CTR is driven by tension and contradiction, not relevance alone.

**Format:**
```
[Specific outcome] + [unexpected insight OR tradeoff]
```

**Example:**
> "Most local LLM setups fail because of VRAM limits — not model quality. A 7B model can outperform a 13B model if quantized correctly."

**Rules:**
- Max 30 words
- Must contain a tension, contradiction, or surprising fact
- Must NOT repeat title wording
- Must make the user think: "wait, what?"
- Not bold (distinct from Lead Answer Block which is always bold)

**When to use:** Every article except glossary entries and coming-soon stubs.

**Why:** AI search snippets preview the first 2–3 sentences below the title. A tension hook in that position lifts CTR by surfacing the unexpected angle before readers click.

**Checklist:**
- [ ] Block is present between Lead Answer Block and Key Takeaways
- [ ] Max 30 words
- [ ] Contains tension, contradiction, or surprising stat
- [ ] Does not repeat title wording

---

### Rule 34: Multilingual CTR Calibration (Language-Specific Titles)

**CTR varies by language due to fundamental differences in search behavior and user intent patterns.** A title optimized for English CTR may underperform in German, French, Japanese, or Chinese. Each language requires a distinct title strategy — do NOT reuse the English title structure directly.

#### Language-Specific Title Strategies

**🇩🇪 German (DE) — Formal, Specific, Data-Driven**

German users prioritize **precision and completeness** over emotional language. They search for exact specifications and want to know upfront what they're getting.

**Characteristics:**
- Longer titles (up to 70 characters acceptable)
- Include numeric specs early (RAM, latency, cost)
- Avoid hyperbole and marketing language
- Use Sie-form, formal register
- Lead with concrete value

**Examples:**
- ❌ "Local LLMs on Laptop: What Actually Works"
- ✅ "Lokale LLMs auf Laptop: 8GB vs 16GB RAM Vergleich & Benchmarks"

---

**🇬🇧 English (EN) — Emotional Contrast, Comparative, Curiosity-Driven**

English-speaking users (especially US/UK) respond to **emotional contrast** and competitive positioning. Superlatives, "vs" comparisons, and "which/what works" phrasing drive higher CTR.

**Characteristics:**
- Shorter titles (50–60 characters ideal)
- Use comparative language: "vs", "Best", "Which", "What Works"
- Create contrast or tension (underdog angle, myth-busting)
- Conversational tone, less formal
- Lead with curiosity or benefit

**Examples:**
- ❌ "Running Local LLMs on Laptops: Technical Guide"
- ✅ "Local LLMs on Laptop: What Actually Works (8GB vs 16GB)"

---

**🇫🇷 French (FR) — Descriptive, Clarity-First, Practical**

French users prefer **clear, descriptive titles that promise practical utility** over aggressive positioning. They are skeptical of superlatives and respond better to "how to" and "guide" framing.

**Characteristics:**
- Balanced length (55–65 characters)
- Descriptive phrasing over comparative ("Guide" over "Best")
- Practical, utility-focused language
- Avoid hype and aggression
- Lead with the task or topic

**Examples:**
- ❌ "Le meilleur guide pour les LLM locaux"
- ✅ "Exécuter des LLM locaux sur un ordinateur portable (guide pratique)"

---

**🇯🇵 Japanese (JA) — Keyword-Dense, Functional, Model-Name-First**

Japanese search behavior is **highly structured and keyword-oriented**. Users include specific model names and parameter counts in searches. Titles benefit from being more keyword-dense and less narrative.

**Characteristics:**
- Shorter, more compact (50–58 characters due to kanji/character width)
- Include model names and specs early (e.g., "Llama 3.2 3B")
- Direct utility language, minimal narrative
- Less emotive, more factual
- Use です/ます polite form

**Examples:**
- ❌ "ノートパソコンで実行できるLLMについて"
- ✅ "ノートパソコンでLlama 3.2を実行：8GB RAMガイド"

---

**🇨🇳 Chinese (ZH) — Direct Utility, Spec-Focused, Brand Names**

Chinese search engines (Baidu, WeChat) prioritize **direct utility and specific models/brands**. Users search with model names, parameter counts, and hardware specs combined. Titles are expected to be comprehensive and informative.

**Characteristics:**
- Keyword-dense, comprehensive (can be longer in Chinese characters)
- Include specific model names and specs
- Direct value proposition, no narrative
- Practical, no marketing language
- Lead with the task + model

**Examples:**
- ❌ "笔记本电脑上的本地LLM"
- ✅ "笔记本电脑上运行Qwen2.5 7B：8GB RAM完整指南"

---

#### Decision Framework: Choosing Your Title Per Language

For a single topic (e.g., "running local LLMs on 8GB laptops"), apply this framework:

| Language | Primary Hook | Structure | Example |
|---|---|---|---|
| **EN** | Emotional contrast / "which" | `[Benefit]: What Works vs [Alternative]` | "Local LLMs: What Works (8GB vs 16GB)" |
| **DE** | Specificity / specs | `[Topic]: [Spec1] vs [Spec2] + Benchmarks` | "Lokale LLMs: 8GB vs 16GB RAM Vergleich" |
| **FR** | Practical utility | `[Action] [Topic]: [Guide/Pratique]` | "Exécuter des LLMs: guide pratique" |
| **JA** | Model + spec | `[Model] を [Device] で実行：[Spec] ガイド` | "Llama 3.2を笔记本で実行：8GB RAMガイド" |
| **ZH** | Model + task | `[Task] [Model]：[Spec] 完整指南` | "笔记本电脑上运行Qwen：8GB完整指南" |

---

#### Enforcement Rules

**Before translating a title to another language, ask yourself:**

1. **Did I use the English title as a template?** — If yes, this is wrong. Re-think from scratch per language.
2. **Does the title reflect language-specific search behavior?** — German: specs? English: contrast? French: clarity?
3. **Are translated titles in the same emotional register?** — EN aggressive ("What Works"), DE neutral ("Vergleich"), FR practical ("Guide")?
4. **Does each language version drive CTR in that market?** — Test in Google Search Console per language after 2+ weeks.

**Red flags (revise before publishing):**
- ❌ All language titles are identical (only language changed)
- ❌ German title uses "Best" or superlatives (wrong for DE audience)
- ❌ French title includes aggressive "vs" phrasing (wrong for FR audience)
- ❌ Japanese/Chinese title is a word-for-word translation (loses keyword density)
- ❌ No model names in Japanese/Chinese titles (critical for search matching)

**Green flags (you're on track):**
- ✅ Each language title reflects native search patterns
- ✅ German title includes specs; English includes emotion; French includes clarity
- ✅ Model names appear early in JA/ZH; later/optional in EN/DE/FR
- ✅ Titles read naturally in each language (not translated, adapted)

---

#### Post-Publication Monitoring

After publishing all 5 language versions, monitor CTR differences in **Google Search Console**:

1. **Compare CTR by language** after 2+ weeks of impressions
2. **If one language underperforms by >15%**, revisit the title using this rule
3. **Document what worked** in PromptQuorum's internal style guide for future articles

**Example learning curve:**
> "DE audience responds 8% better to titles with specific RAM numbers (8GB, 16GB) vs. rounded (8–16GB). FIX: always use exact numbers in DE titles."

---

### Rule 35: SERP Differentiation Check (Mandatory Before Publishing)

**Before publishing any article, compare your title against the top 5 Google results for your target keyword. Your title must visually stand out in the SERP.**

CTR is **relative** — you only win traffic if your title stands out among competing results. A good title in isolation is worthless if it blends in with others in the search results.

#### Pre-Publication Checklist

Before hitting publish, answer these questions for your title:

- [ ] Does your title use a different angle than top 5 results?
- [ ] Does it include a number when others don't (or vice versa)?
- [ ] Does it include a constraint or specific context (RAM, cost, speed, year)?
- [ ] Does it include a decision hook ("What Works", "vs", "Which", "Guide")?
- [ ] Does it match the language-specific strategy (Rule 34)?

If your title looks similar to 3+ results in the SERP:
→ **Rewrite until yours stands out visually**

#### Examples

**❌ Weak (blends in):**
All top 5 results say: "Local LLM Guide", "Local LLMs Explained", "Using Local LLMs"
Your title: "Local LLM Guide" (identical to position #1)

**✅ Strong (stands out):**
All top 5 results say: "Local LLM Guide", "Local LLMs Explained", "Using Local LLMs"
Your title: "Run Local LLMs on 8GB RAM (What Actually Works in 2026)" — includes:
- Specific constraint (8GB RAM)
- Decision hook ("What Actually Works")
- Temporal relevance ("2026")
- Different framing (action-oriented "Run" vs passive "Guide")

#### Why This Matters

**CTR is determined by relative positioning in SERP, not absolute title quality.**

- A mediocre title that stands out visually → higher CTR
- An excellent title that blends in → lower CTR
- Google rewards higher CTR → better ranking → more impressions

This creates a virtuous cycle: differentiation → higher CTR → better rankings → sustained traffic growth.

#### Post-Publication Validation

After 2+ weeks, check **Google Search Console** for:

1. **Average CTR by query** — Is your article beating competitors on CTR for the same keyword?
2. **Impression count** — Is your title being shown?
3. **Position in SERP** — Are you in top 5?

If CTR is <20% below your avg or <5% below competitors on similar queries, revisit Rule 35 and rewrite the title for better differentiation.

---

### Rule 35c: New Design Only — `designSkin: 'hub'` (Mandatory, owner rule 2026-11-01)

Every new article in `local-llms`, `power-local-llm` and `prompt-engineering` (and every one you update) must carry `designSkin: 'hub',` on **all 9 locale objects**, from the first commit. It changes classes only (hub tint, numbered section cards), never text or schema. No new or refreshed page may ship on the old design. Details and verification: `docs/PAGE_UPDATER.md` Step 4.9. Gate: `npm run check:page-updater` (an `INCOMPLETE` line means the page is not done) and `npm run test:article-skin`.

### Rule 35b: Legal & Reputational Risk Gate (Mandatory Before Publishing — Every New Article)

**Every new article written under these guidelines must pass the `risk-checker` skill before it is committed.** No exceptions for short articles, prompt bites, or "just a translation" — translations are where hedged English claims turn into absolute German/French/Japanese ones.

```
/risk-checker src/lib/<cluster>/articles/<slug>.ts
```

The skill (`~/.claude/skills/risk-checker/SKILL.md`) is read-only, needs no GSC data, and audits every locale block in the file for the four things that get a publisher sued or embarrassed:

1. **Legal-status guarantees** — "GDPR-compliant", "DSGVO-konform ab Inbetriebnahme", "certified", "legally safe".
2. **Under-disclaimed advice** — legal, medical, financial, hardware-safety, smart-home camera topics with no "not legal advice / consult a professional" note in that locale.
3. **Negative statements about named vendors, models, or people** without a dated source or an opinion marker.
4. **Claims of testing the site did not do** — "we tested", "our benchmarks", "our lab" with no hardware + software methodology note in the same locale.

plus absolutes, fabricated citations, undisclosed commercial links, licence misstatements, fake review schema, and locale drift (full list in the skill's `references/risk-taxonomy.md`).

**Gate:**
- `BLOCK` (any CRITICAL) → fix every flagged sentence in every locale, re-run until it clears. Do not commit.
- `REVIEW` (HIGH, no CRITICAL) → fix what a source, a disclaimer or, last, a hedge can fix now; list the remainder verbatim in the commit message or PR so the operator can decide.
- `PASS` → note the score in the commit message (`risk-check: PASS 10/10`).

**Answer-first rule (owner rule 2026-12-30, HARD):** the gate may remove or correct a false claim, never the page's answer. The first sentence answers the title's question and caveats go below. Replace an unsupported claim with a sourced one before hedging or deleting. Compare lead, title and headings before and after every check. Full text: `docs/PAGE_UPDATER.md` Step 5.7.

**Why:** the June 2026 German legal review (`docs/german-legal-review.md`) found seven Abmahnung-grade sentences that all passed the GEO checklist above — GEO rules test for answer quality, not for liability. This rule closes that gap at the point where the sentence is written, which is the cheapest place to fix it.

---

### Rule 36: First Screen Must Answer + Decide (Mandatory)

**Everything above the fold must allow the reader to make a decision WITHOUT scrolling.** Users and AI systems both prioritize top-visible content. If the visitor must scroll to understand the answer or make a choice, you lose the interaction.

#### Required First-Screen Structure

Every article's first screen (without scrolling) must include, in order:

1. **H1 Title** — What question does this answer?
2. **Lead Answer Block (Rule 31)** — 25–50 words, bold, answers the H1 completely
3. **CTR-First Opening Block (Rule 33)** — 1–2 lines with tension or unexpected insight
4. **Key Takeaways** — 5–7 bullets summarizing the core points
5. **"Best Choice" or Recommendation Block** (if applicable) — A highlighted block showing the recommended path or tool for the primary use case

**Result:** Reader scrolls zero lines and has:
- ✅ A complete answer to their question
- ✅ A surprising insight or tradeoff
- ✅ The key points summarized
- ✅ A recommended action or choice

#### Why This Matters

**First-screen conversion is 3–5× higher than below-fold conversion.**

- Users decide within 2–3 seconds if an article helps them
- AI systems (Perplexity, ChatGPT Browse, Google SGE) extract top-visible content first — if the answer is below the fold, it won't be cited
- Mobile-first indexing means "above the fold" = approximately 600–800 pixels

If a user must scroll to find the recommendation, they've already mentally left. They may not come back.

#### "Best Choice" Block Examples

**For comparison articles:**
```
## 🏆 Best Choice: [Recommended Option]

[Option Name] is the best choice for [use case] because:
- [Specific benefit 1]
- [Specific benefit 2]
- Cost: $[N] vs competitors' $[N+X]
```

**For how-to articles:**
```
## ✅ Quick Start

If you just want to get started: [1–2 sentence simplified path]
For detailed steps: [Section link]
```

**For comparison/choosing articles:**
```
## 🎯 Choose Based On:

- **If you need [spec/constraint]:** [Option A]
- **If you need [different spec]:** [Option B]
- **If budget is your priority:** [Option C]
```

**For evaluation articles:**
```
## Verdict

[Model/Tool/Service] is best for [primary use case].

Second choice: [Alternative] (for [different use case])
```

#### Viewport Test

Before publishing, perform the **viewport test**:

1. Open article in browser
2. Resize to 1024×768 (laptop) and 375×812 (mobile)
3. Check: Can a new visitor see H1 + Lead Answer + CTR Hook + Key Takeaways + "Best Choice" WITHOUT scrolling?
4. If any of these elements require scrolling → **FAIL** → move them up or split into two articles

**Automated:** `npm run test:above-fold` (`tests/above-the-fold.spec.ts`) runs this test in headless Chromium at 1024×768 and 375×812 against a running build. It fails when the H1, the lead answer or the Key Takeaways heading and first bullet fall below the fold, when the lead is not 25–50 words, or when a cookie banner or sticky element covers the lead. It does not check the CTR hook or the Best Choice block (the renderers give them no stable markup); verify those by hand. Usage: header of the spec file.

#### Checklist

- [ ] H1 visible (top of screen)
- [ ] Lead Answer Block visible (bold, 25–50 words)
- [ ] CTR Hook visible (1–2 lines, tension)
- [ ] Key Takeaways visible (5–7 bullets)
- [ ] "Best Choice" or recommendation block visible (no scrolling needed)
- [ ] Viewport test passes on both laptop (1024×768) and mobile (375×812)

---

### Rule 37: Hard Enforcement — Decision Density Minimum (Mandatory)

**Every 300 words MUST include at least one decision-enabling statement.** Readers come to articles to decide, not to read. If 400+ consecutive words pass without a decision prompt, the article fails this rule.

#### Decision Statements (Choose At Least One Per 300 Words)

At least one of the following must appear in every 300-word section:

- **"Use X if..."** — Prescriptive condition matching (e.g., "Use GPT-4o if you need reasoning on complex math")
- **"Avoid X if..."** — Inverse prescription (e.g., "Avoid Llama 3.2 if your context window must exceed 8k tokens")
- **"Best option for..."** — Direct recommendation for use case (e.g., "Best option for cost-sensitive users: Mixtral 8x7B")
- **"If unsure, start with..."** — Default recommendation for undecided readers (e.g., "If unsure, start with Claude 3.5 Sonnet")
- **"Choose X when..."** — Conditional selection (e.g., "Choose Qwen when you need Chinese language fluency")
- **"Switch to X if..."** — Escalation or migration path (e.g., "Switch to Claude if your prompt length exceeds 4k tokens")
- **"X works best for..."** — Qualified strength statement (e.g., "Reasoning works best for math and logic problems")

#### Why This Matters

**Readers scan articles looking for answers, not reading prose linearly.** If they can't find a decision statement in the first ~300 words of a section, they scroll to the next article.

Conversely, Google and AI systems reward articles with **explicit decision guidance**. Clarity on "when to use what" is a ranking signal — it shows editorial authority and user-intent alignment.

#### Hard Failure Conditions

❌ **FAIL:** More than 400 consecutive words without any of the decision statements listed above

**Examples of FAIL:**
- A section explaining 3 model architectures without once saying "use Model A if..." or "Model B is better for..."
- A how-to guide describing 5 steps without indicating which step you need most or when to skip a step
- A comparison article listing pros/cons but never recommending which product suits which user

❌ **FAIL:** Decision statements that are vague or non-actionable:
- ❌ "X is good" (no condition, no decision)
- ❌ "Y might work" (too uncertain)
- ❌ "Some users prefer Z" (no criterion for who those users are)

✅ **PASS:** Every 300 words includes at least one conditional, actionable statement:
- ✅ "Use Ollama if you need full local control over model weights"
- ✅ "Avoid GPT-4 Turbo if your API budget is under $100/month"
- ✅ "Best option for enterprise: Claude API with fine-tuning"

#### Implementation: Decision Auditing

Before publishing, perform a **decision audit**:

1. Copy your article body (exclude intro, Key Takeaways, FAQ, conclusion)
2. Split into 300-word chunks
3. For each chunk, check: Is at least one decision statement present?
4. If any chunk has **zero decision statements** and the next chunk also has zero → FAIL
5. If you find a gap of 400+ words, insert a decision block

#### Decision Block Template (When Inserting)

If a section lacks decision guidance:

```
## When to Use [Topic A]

Use [Topic A] if:
- You need [specific constraint 1]
- Your [metric] is [threshold]
- Your use case is [specific scenario]

Avoid [Topic A] if:
- You need [opposite constraint]
- Your [metric] exceeds [threshold]

**Next step:** If you've confirmed [Topic A] fits your use case, [action link or instruction].
```

#### Word Count Enforcement

- **Ideal:** Decision statement every 200–300 words
- **Acceptable:** Decision statement every 300–400 words
- **FAIL:** Gap of 400+ words without a decision statement

This ensures every reader segment (casual scanners, deep readers, AI systems) encounters at least one actionable decision point per page section.

#### Checklist

- [ ] Decision audit performed (split into 300-word chunks)
- [ ] No gap of 400+ consecutive words without a decision statement
- [ ] Each decision statement is conditional and actionable (not vague)
- [ ] Decision statements use one of the 7 required formats listed above
- [ ] High-value sections (comparisons, tutorials) have decision statements every 200–250 words

---

### Rule 38: AI Citation Blocks (Mandatory)

Every major section must contain **at least one extractable block** — a self-contained, 1–2 sentence statement that AI engines (Google Search, Perplexity, ChatGPT, Claude) can extract and cite without needing surrounding context.

**Why:** Modern AI crawlers extract small chunks from articles for search summaries and citations. If your blocks require context from other sections to be complete, they get skipped. Complete, standalone blocks drive citations and traffic.

#### Three Required Block Types

**1. Definition Block**

A single-sentence definition that stands alone.

```
X is Y that does Z.
```

**Example:**
> "Prompt engineering is the practice of designing and refining instructions given to language models to achieve specific outputs."

*Why:* Featured snippets, AI summaries, and glossaries all extract definition blocks as complete knowledge units.

---

**2. Decision Block**

A conditional statement that covers both positive and negative paths.

```
Use X if [condition]. Avoid X if [condition].
```

**Example:**
> "Use token counting if you need to calculate API costs before running queries. Avoid token counting if you're working with small prompts where exact token counts don't materially affect pricing."

*Why:* Decision blocks are extracted for comparative summaries and AI recommendations. They provide actionable guidance in isolation.

---

**3. Comparison Block**

A relative statement that shows trade-offs without ambiguity.

```
X is better for [A]. Y is better for [B].
```

**Example:**
> "GPT-4o is better for complex reasoning and research-grade output. GPT-4o mini is better for cost-sensitive, repetitive tasks like classification and summarization."

*Why:* Comparison blocks are extracted for feature tables, competitive analyses, and AI model selection flows. They must be complete without reference to other sections.

#### Block Requirements

- **Max 2 sentences** — Longer blocks get truncated
- **Must stand alone** — Reader should understand it without scrolling back or forward
- **No cross-section references** — No "see Rule 22" or "as mentioned earlier"
- **No internal links required** — Hyperlinks are optional; the block must make sense as plain text
- **Use simple punctuation** — Avoid nested parentheses and complex grammar

#### Implementation

**For every major section (H2 or H3):**

- At the end of the section intro or first paragraph, include **at least one citation block** (definition, decision, or comparison)
- If the section covers multiple concepts, add one block per concept

**Placement options:**

1. End of intro paragraph (most common)
2. In bold callout box
3. Standalone sentence between paragraphs
4. In a bulleted summary

**Example section structure:**

```markdown
## How to Choose Between GPT-4o and GPT-4o Mini

...intro paragraph...

**GPT-4o is better for complex reasoning and research-grade output. GPT-4o mini is better for cost-sensitive, repetitive tasks like classification and summarization.**

### When to Use GPT-4o

...content...

Use GPT-4o if your prompt requires multi-step reasoning, creative problem-solving, or reasoning across large documents. Avoid GPT-4o if you're running 1000s of simple classification queries and cost is a primary constraint.

### When to Use GPT-4o mini

...content...

```

#### Validation Checklist

- [ ] Every major section (H2, H3) has at least one extractable block
- [ ] Each block is 1–2 sentences and stands alone
- [ ] Blocks use one of the three formats: Definition, Decision, or Comparison
- [ ] No block contains "see...", "as mentioned...", or cross-references to other sections
- [ ] Blocks are grammatically complete (no sentence fragments or assumptions)
- [ ] At least 50% of blocks are definitions or decisions (not all comparisons)

---

### Rule 39: Anchor Text Must Carry Intent (Mandatory)

Every hyperlink — **internal and external** — must use anchor text that includes both **topic** and **intent**, not generic labels like "learn more" or "read this guide".

**Why:** Anchor text feeds the AI semantic graph. When Google, Perplexity, and Claude crawl your article, they use anchor text to understand what the linked article is about AND what action the user will take. Vague anchors provide zero context; intentional anchors improve link relevance scoring and AI citation patterns.

#### Format

```
[Topic] + [Intent/Action]
```

#### Examples

**❌ Weak anchors (no intent):**
- "learn more"
- "this guide"
- "click here"
- "read the article"
- "see the documentation"
- "find out more"

**✅ Strong anchors (topic + intent):**
- "see how quantization reduces VRAM usage"
- "compare Ollama vs LM Studio performance"
- "understand temperature's effect on creativity"
- "explore 7B model benchmarks"
- "check the VRAM requirements for Llama 3.2"
- "review the step-by-step installation guide"
- "discover the difference between Q4_K_M and Q5_K_M quantization"

#### Anchor Text Structure

**Topic:** What is the linked content about?  
**Intent:** What will the reader learn or do?

```
Anchor = [Topic noun phrase] + [intent verb or outcome]
```

**Examples by pattern:**

| Pattern | Example |
|---------|---------|
| `see [outcome]` | "see how to reduce inference latency" |
| `explore [topic]` | "explore GPU memory optimization" |
| `understand [concept]` | "understand why context windows matter" |
| `compare [A] vs [B]` | "compare Ollama vs LM Studio for Mac" |
| `check [resource]` | "check the official Ollama documentation" |
| `review [content type]` | "review the benchmarks for 7B models" |
| `discover [insight]` | "discover which quantization format saves the most VRAM" |
| `learn [skill/knowledge]` | "learn how to use token counting in prompts" |

#### Special Cases

**Links to tools/products:** Include the product name + what it does

```
❌ "this tool"
✅ "use Ollama to run local LLMs"

❌ "the comparison"
✅ "see the LM Studio vs LLaMA.cpp comparison table"
```

**External resource links:** Include what the reader will find there

```
❌ "the official docs"
✅ "review the GGUF specification for quantization formats"

❌ "research paper"
✅ "read the Attention Is All You Need research paper"
```

**Related Reading section:** Same rule applies

```
❌ [How to Optimize Prompts](/prompt-engineering/prompt-optimization)
✅ [Optimize your prompts for better GPT-4o output](/prompt-engineering/prompt-optimization)

❌ [Local LLMs Guide](/local-llms)
✅ [Compare the best beginner-friendly local LLM models](/local-llms/best-beginner-local-llm-models)
```

#### Implementation Workflow

1. **Before publishing:** Scan every hyperlink in the article
2. **For each link:** Ask "Could I remove the link text and still understand what I'll learn?"
   - If NO → anchor text needs intent
   - If YES → anchor text is good
3. **Replace weak anchors:** Use one of the patterns above

#### Why This Matters

**For SEO/AEO:**
- Google's link analysis algorithms use anchor text to infer page topic and relevance
- AI engines (Perplexity, ChatGPT) extract anchor text as semantic signals
- Descriptive anchors improve both human and AI comprehension of article structure

**For users:**
- Descriptive anchors let readers preview the link destination before clicking
- Scanners (who skip prose) can still navigate by reading anchors
- Screen reader users get better context

#### Validation Checklist

- [ ] No generic anchors remain: "learn more", "read here", "click this", "find out", "see more"
- [ ] Every anchor includes a topic noun phrase (what the content is about)
- [ ] Every anchor includes an intent verb or outcome (what you'll learn/do)
- [ ] Related Reading section anchors follow the same rule (not just article titles)
- [ ] At least 80% of anchors use one of the approved patterns (see, explore, understand, compare, check, review, discover, learn)

---

### Rule 40: Explanation Compression (Mandatory)

Every section must **remove information that does not influence a decision**. If an explanation spans more than 2 paragraphs without adding decision value, it must be compressed into bullets or deleted entirely.

**Why:** Readers scan for decisions, not entertainment. Explanations that don't change what the reader should do waste space and obscure the actual guidance. AI systems (Google, Perplexity, Claude) reward content density — saying the same thing in fewer words signals clarity and expertise.

#### Rule

**For every section (H2, H3):**

1. **Count paragraphs** — How many prose paragraphs are in this section?
2. **Test each paragraph** — Does this paragraph change the reader's decision?
   - If NO → delete or compress it
   - If YES → keep it

3. **Apply the 2-paragraph limit:**
   - **1–2 paragraphs with decision value** = keep as-is
   - **3+ paragraphs** = either compress into bullets OR delete non-decision content

#### What Counts as "Changes a Decision"?

A paragraph changes a decision if it answers one of these:

- **When to use X** — "Use this if [condition]"
- **When NOT to use X** — "Avoid this if [condition]"
- **Why this matters** — "[Outcome] happens because [reason]" (if the reason affects your action)
- **What tradeoff exists** — "[Choice A] is better for [scenario 1]. [Choice B] is better for [scenario 2]"
- **How to implement** — Step, configuration, or syntax needed for action

#### What Does NOT Count

- **Background context** — "This feature was invented in 2015..."
- **General praise** — "This is a powerful technique..."
- **Analogies for understanding** — "Think of it like..." (nice-to-have, not decision-critical)
- **Historical notes** — "Previously, people used X, but now..."
- **Repetition** — Saying the same thing in different words

#### Examples

**❌ Section with 3 paragraphs, only 1 changes decisions:**

```markdown
## How Token Counting Works

Token counting is the process of calculating how many tokens your prompt will consume 
before sending it to the API. Tokens are the smallest units that language models use to 
process text. A token can be a word, a subword, or even punctuation.

OpenAI's tokenizer breaks text into chunks. For example, the word "beautiful" is split 
into two tokens: "beau" and "tiful". Different models use different tokenizers, but the 
principle is the same. You can visualize this by using OpenAI's tokenizer tool.

Use token counting if you need to calculate API costs before running queries, or if 
you're working with models that have strict token limits. Avoid token counting if 
you're working with small prompts where token counts don't materially affect pricing.

```

**Analysis:**
- ❌ Paragraph 1 (definition) = no decision value (doesn't change what you do)
- ❌ Paragraph 2 (background) = no decision value (just explaining how it works)
- ✅ Paragraph 3 = YES, this changes a decision ("Use if...", "Avoid if...")

**✅ Compressed version (keep only decision-critical content):**

```markdown
## How Token Counting Works

Use token counting if you need to calculate API costs before running queries, or if 
you're working with models that have strict token limits. Avoid token counting if 
you're working with small prompts where token counts don't materially affect pricing.

```

---

**❌ Another example with 4 paragraphs:**

```markdown
## Quantization Reduces VRAM Usage

Quantization is a compression technique that reduces the precision of model weights. 
Instead of storing weights as 32-bit floats, quantization stores them as 8-bit or 
4-bit integers. This reduces the file size significantly.

The history of quantization in language models is interesting. Early quantization 
attempts in the 2000s were crude and lost a lot of model quality. But modern 
quantization formats like GGUF and GPTQ have made the process much better.

Modern quantization formats preserve model quality very well. Q4_K_M quantization, 
for example, preserves 98%+ of original model quality while reducing VRAM usage by 3–4×.

Choose Q4_K_M if you have 8GB+ VRAM and want the best quality. Choose Q3_K_M if 
you have 4–6GB VRAM and can tolerate slightly lower quality. Avoid Q2_K_S unless 
you absolutely cannot fit the model otherwise.

```

**Analysis:**
- ❌ Paragraph 1 (definition) = no decision value
- ❌ Paragraph 2 (history) = no decision value
- ⚠️ Paragraph 3 (partially useful, but not actionable)
- ✅ Paragraph 4 = decision value ("Choose X if...", "Avoid X if...")

**✅ Compressed version:**

```markdown
## Quantization Reduces VRAM Usage

Quantization compresses model weights to reduce VRAM usage by 3–4× (e.g., Q4_K_M 
preserves 98%+ of model quality).

Choose Q4_K_M if you have 8GB+ VRAM and want the best quality. Choose Q3_K_M if 
you have 4–6GB VRAM and can tolerate slightly lower quality. Avoid Q2_K_S unless 
you absolutely cannot fit the model otherwise.

```

---

#### Compression Techniques

**Technique 1: Merge definitions into decision statements**

```
BEFORE (2 paragraphs):
Prompt caching stores recent prompts in memory to avoid reprocessing them.
Use prompt caching if you're running the same prompt multiple times and want to 
save tokens and API costs.

AFTER (1 paragraph):
Use prompt caching if you're running the same prompt multiple times and want to 
save tokens and API costs. Avoid it if your prompts are always unique or you're 
only running queries occasionally.
```

**Technique 2: Convert long explanations to bullet lists**

```
BEFORE (3 paragraphs):
Temperature controls randomness in model output. Higher temperatures produce more 
creative and diverse outputs, while lower temperatures produce more focused and 
deterministic outputs. The typical range is 0.0 to 2.0.

Use high temperature (1.5–2.0) for creative writing, brainstorming, and content 
generation. Use low temperature (0.0–0.5) for factual tasks, code generation, and 
precise reasoning. Use medium temperature (0.7–1.0) for balanced performance across 
most tasks.

AFTER (1 bullet list):
Temperature controls output randomness:
- **High (1.5–2.0):** Creative writing, brainstorming, content generation
- **Medium (0.7–1.0):** Balanced performance, general tasks
- **Low (0.0–0.5):** Factual tasks, code, precise reasoning
```

**Technique 3: Delete purely background/context paragraphs**

```
BEFORE (3 paragraphs):
Context windows define the maximum length of text a model can process in a single 
request. OpenAI introduced longer context windows in 2023, which expanded from 4k 
tokens to 128k tokens for GPT-4o.

GPT-4o has a 128k token context window, which is 32× larger than GPT-4o mini's 4k 
context window. GPT-4o mini is sufficient for most conversations and documents.

Use GPT-4o if you need to analyze documents longer than 50 pages or work with 
multiple large files at once. Use GPT-4o mini for standard conversations and 
single-document tasks.

AFTER (1 paragraph):
Use GPT-4o if you need to analyze documents longer than 50 pages or work with 
multiple large files at once (128k token context). Use GPT-4o mini for standard 
conversations and single-document tasks (4k token context).
```

#### Implementation Checklist

- [ ] Every section (H2, H3) has been audited for paragraph count
- [ ] Sections with 3+ paragraphs have been evaluated for decision value
- [ ] Non-decision paragraphs have been either compressed or deleted
- [ ] Background/historical context is removed (unless it directly affects a decision)
- [ ] Definitions are merged into decision statements where possible
- [ ] Long explanations are converted to bullet lists
- [ ] No section repeats the same point across multiple paragraphs
- [ ] After compression, every remaining paragraph changes at least one reader decision

#### Word Count Impact

**Before applying Rule 40:** 3 paragraphs × 80 words each = **240 words**  
**After applying Rule 40:** 1 paragraph × 60 words = **60 words**

**Result:** 75% reduction, but 100% of decision value preserved.

This is intentional. Rule 40 prioritizes **clarity over eloquence**. Shorter articles rank better, scan better, and are cited more by AI systems.

---

### Rule 41: Scroll Pattern Optimization (Mandatory)

Every reading "screen" (~300–400 words) must include **three visual/semantic anchors**: 
1. **One bold statement** (emphasis or definition)
2. **One bullet list** (3–5 items)
3. **One decision statement** ("Use X if...", "Avoid X if...", etc.)

Additionally, **no continuous prose block may exceed 120 words** without a break (bold, list, decision block, heading, or whitespace).

**Why:** Users scan, AI systems chunk. Walls of uninterrupted text reduce both human CTR (readers scroll past dense blocks) and AI citations (systems extract small, bounded blocks, not entire paragraphs). Visual rhythm signals clarity and expertise.

#### The Pattern

**Screen structure (300–400 words):**

```
[Opening paragraph: 1–2 sentences, intro to section concept]

[Prose block: up to 120 words, explain the concept]

**[Bold statement: definition, insight, or outcome]**

[Transition sentence: 1 sentence]

Supported options / examples:
- Item 1: [description]
- Item 2: [description]
- Item 3: [description]

[Decision statement: "Use X if...", "Avoid X if...", "Choose X when..."]

[Closing paragraph or transition to next section]
```

#### The Rule in Numbers

- **Every 300–400 words:** Include all three anchors (bold, list, decision)
- **Prose blocks:** Max 120 words between breaks
- **Bold statements:** Minimum 1 per screen (can be more)
- **Bullet lists:** Minimum 1 per screen (3–5 items each)
- **Decision statements:** Minimum 1 per screen (can reference Rule 37 formats)

#### Example: Applying the Pattern

**❌ Before (dense, no pattern):**

```markdown
## Using Quantization to Reduce VRAM

Quantization is a technique that reduces model weight precision to save memory. 
Instead of storing weights as 32-bit floats, quantization uses 8-bit or 4-bit 
integers. This reduces file size by 3–4× without significant quality loss. Different 
quantization formats exist, and choosing the right one depends on your hardware and 
use case. Q4_K_M is the most popular because it balances quality and VRAM savings. 
Q3_K_M is lighter but loses more quality. Q2_K_S is the smallest but only for 
extreme constraints. You should monitor the output quality carefully when using 
lower quantization levels.
```

**Word count:** 115 words (one block)  
**Scannability:** Poor (no visual breaks, no decision guidance)  
**AI extraction:** Weak (entire paragraph required for context, not extractable in parts)

---

**✅ After (with scroll pattern):**

```markdown
## Using Quantization to Reduce VRAM

Quantization reduces model weight precision to save 3–4× VRAM with minimal quality loss.

**Q4_K_M preserves 98%+ of quality and is the standard choice for 8GB+ systems.**

Popular quantization formats by VRAM constraint:
- Q4_K_M: Best balance, 8GB+ systems, 98%+ quality
- Q3_K_M: Lighter, 4–6GB systems, 95% quality  
- Q2_K_S: Minimum VRAM only, extreme constraint, 85% quality

Choose Q4_K_M if you have 8GB+ VRAM and prioritize quality. Choose Q3_K_M if 
you have 4–6GB VRAM and can accept 3–5% quality loss. Avoid Q2_K_S unless you 
absolutely cannot fit the model otherwise.
```

**Word count:** 110 words (structured across anchors)  
**Scannability:** Excellent (bold statement, list, decision visible at glance)  
**AI extraction:** Strong (each component is standalone and meaningful)

---

#### How to Identify a Problem Section

**Scan your article for:**

1. **"Walls of text"** — A paragraph that looks like one solid block on screen
   - Fix: Break into smaller paragraphs + add a bullet list or bold statement

2. **No bold between headings** — H2 to first list appears 150+ words later
   - Fix: Add a bold statement within the first 100 words of the section

3. **List-less section** — An entire section with no bullets
   - Fix: Convert one paragraph into a 3–5 item list

4. **No decision statement visible** — Reader must scroll far to see "Use X if..."
   - Fix: Add a decision statement in the first ~200 words of the section

#### Implementation Workflow

**Before publishing:**

1. **Divide article into ~300–400 word "screens"**
2. **For each screen, verify:**
   - [ ] Contains at least 1 bold statement (can be part of a sentence)
   - [ ] Contains at least 1 bullet list (3–5 items)
   - [ ] Contains at least 1 decision statement
   - [ ] No prose paragraph exceeds 120 words
3. **If any screen is missing an element:** Add it or restructure content
4. **Test on mobile** (375px viewport): Does the pattern still appear above the fold?

#### Special Cases

**Short sections (< 300 words):** Still require all three anchors, but condensed

```markdown
## Quick Concept

**Prompt caching stores prompts in memory to reduce latency and token costs.**

When to use:
- Running the same prompt multiple times
- Cost-sensitive workflows
- Latency-critical systems

Use prompt caching if running identical prompts repeatedly. Avoid it if prompts 
are always unique.
```

**Long sections (> 800 words):** Apply the pattern **twice** (two separate screens within the section)

```markdown
## Complex Topic [Part 1]

[Opening paragraph]
[Prose: ~100 words]
**Bold statement 1**
- List item 1
- List item 2
- List item 3
Decision statement 1

---

## [Same topic continued, Part 2 or subheading]

[Transition paragraph]
[Prose: ~100 words]
**Bold statement 2**
- List item A
- List item B
- List item C
Decision statement 2
```

#### Validation Checklist

- [ ] Article divided into ~300–400 word "screens"
- [ ] Every screen contains at least 1 bold statement
- [ ] Every screen contains at least 1 bullet list (3–5 items)
- [ ] Every screen contains at least 1 decision statement (Rule 37 format)
- [ ] No prose paragraph exceeds 120 words
- [ ] Visual pattern tested on mobile (375px): all three anchors visible without excessive scrolling
- [ ] Patterns are natural (not forced; serve content, not just formatting)
- [ ] At least 50% of screens follow the exact 3-anchor structure
- [ ] Remaining screens have equivalent visual/semantic breaks (heading changes, whitespace, etc.)

#### Why This Works

**For readers:**
- Scanners can understand the section in 10 seconds by reading bold + list + decision
- No cognitive overload from dense prose
- Clear stopping points for decision-making

**For AI systems:**
- Google/Perplexity extracts bounded chunks (not sprawling paragraphs)
- Each screen is independently meaningful (no context-required extraction)
- Visual rhythm signals expertise and clarity

**For SEO/AEO:**
- Higher first-screen engagement (users don't bounce from walls of text)
- Better AI citation rates (extractable components)
- Improved Time on Page and scroll depth metrics

---

## PART 4: ADVANCED CONTENT OPTIMIZATION

### Rule 31: Lead Answer Block (Canonical Definition)

Every article needs a **lead answer block** immediately after the byline and before Key Takeaways. This is the 25–50 word definition that answers your H1 title completely.

**Format:**
```
[Topic] is [definition of what it is and primary use]. [One benefit or consequence].
```

**Requirements:**
- Wrap entire definition in `**bold**`
- Max 50 words (count every word)
- Answer the H1 in the first 10 words
- Standalone (readable without the rest of the article)
- Use present tense

**Example:**

> **Prompt engineering is the practice of designing and refining instructions (prompts) given to language models to achieve specific outputs.** Effective prompt engineering reduces hallucinations, improves accuracy, and enables non-technical users to build AI applications without coding.

**Why:** Featured snippet extractors pull the first 25–50 word definition from an article to use in AI summaries and search previews. A weak definition means your content gets skipped for competitors' definitions.

---

### Rule 27: Quick Facts Block (If 4+ Numerical Facts)

**Triggered by:** Articles with 4 or more numerical facts (token counts, costs, latency, parameter counts, percentages, VRAM requirements).

**What counts as a "fact":**
- Token count (e.g., "128k tokens", "4k output limit")
- Pricing (e.g., "$5/1M tokens", "free tier")
- Latency (e.g., "500ms average", "2 tokens/sec")
- Parameter count (e.g., "7B parameters", "70B model")
- VRAM requirement (e.g., "8GB VRAM", "16GB+")
- Accuracy percentage (e.g., "92% on MMLU")

**Does NOT count:**
- Adjectives ("fast", "efficient", "large")
- Comparisons without numbers ("faster than competitors")
- Relative statements ("most powerful")

**Format:** Styled box after Key Takeaways, before ToC

```
## Quick Facts

- **Context window:** GPT-4o: 128k tokens (16× larger than GPT-4o mini)
- **API costs:** $5/1M input tokens; $15/1M output tokens
- **Latency:** 500–800ms average response time
- **VRAM requirement:** 8GB for 7B models; 16GB for 13B
```

**When to skip:** If article has fewer than 4 numeric facts, omit this section entirely.

---

### Rule 13: Global and Regional Perspective

**When to use:** Articles discussing regulations, model availability, data residency, or deployment constraints. **When to skip:** Purely conceptual topics (no geographic variation).

**Minimum for Global/Regional articles:**
- 1–2 sentences per relevant region (EU, China, Japan, others)
- Focus on differences that affect the reader (regulation, availability, cost, data residency)

**Examples:**

**EU perspective (if applicable):**
> "EU users must comply with GDPR data residency requirements — data cannot be processed in US-based APIs without Privacy Shield equivalence. Ollama and LM Studio enable local processing to meet GDPR Article 5 requirements."

**China perspective (if applicable):**
> "Model availability in mainland China is restricted; users must register with CAC (Cyberspace Administration of China) for public APIs. Alibaba Qwen and ByteDance models are available domestically without restrictions."

**Japan perspective (if applicable):**
> "Japan's APPI (Act on Protection of Personal Information) requires user consent for data processing. Many Japanese companies use on-premises deployment or local LLMs to avoid API data transfers."

---

### Rule 14: Original Insights and Testing

Every article should include at least **one original data point with a numeric figure** based on actual testing or measurement.

**What counts as "original":**
- Your own testing across 2+ models (e.g., "We tested prompt injection defenses on 5 prompts across GPT-4o, Claude, and Gemini")
- Your own benchmarks (e.g., "Measured latency: 640ms for GPT-4o mini vs. 520ms for Claude 3.5 Haiku")
- Your own survey or observation (e.g., "Of 100 developers surveyed, 65% reported hallucination issues in production")

**What does NOT count:**
- Anecdotal observations ("seems like this works")
- Vague claims ("testing shows improvement")
- Sourced benchmarks from papers or vendor docs (cite these, don't claim as original)

**Format:** Include in article body with clear sourcing:
> "We tested 20 prompts across GPT-4o and Claude 4.6 Sonnet using the PromptQuorum benchmark suite. Chain-of-Thought prompting reduced factual errors by 35% on coding tasks but showed no improvement on summarization."

**When to skip:** Glossary entries and conceptual articles with no testing angle.

---

### Rule 12: LLM Snippet Blocks (In One Sentence / In Plain Terms)

These are short, standalone explanations placed strategically throughout the article to help AI text-to-speech and summary systems extract clear definitions.

#### Rule 12a: "In One Sentence" Block (Technical Precision)

**Use for:** Technical or precise definitions where accuracy matters

```
### In One Sentence
Temperature controls the softmax distribution sharpness: lower T produces deterministic output; higher T increases randomness.
```

#### Rule 12b: "In Plain Terms" Block (Accessibility)

**Use for:** Analogies or non-technical explanations for general audiences

```
### In Plain Terms
Temperature is like the creativity dial on a model. Turn it down to 0 for consistent, predictable answers. Turn it up to 2 for wild, creative responses.
```

**Minimum per article:** At least 2 snippet blocks (1 per major section or 1 per 800 words)

**When to use:** Always, for Intermediate articles. **When to skip:** Technical articles for researchers (pure code/math doesn't need "plain terms").

---

### Rule 15: Structured Prompt Examples

Show both bad and good prompts with clear labels. This helps users understand the improvement.

**Format:**

```markdown
### Bad Prompt
> "Write me a prompt about prompt engineering."

### Good Prompt
> "Write a 150-word article outline for someone new to prompt engineering. Include: what it is, why it matters, and 3 techniques. Assume zero AI experience."
```

**Why:** Comparison helps readers understand what makes a prompt effective. AI systems cite these examples as concrete use cases.

**Minimum:** Every how-to or technique article needs at least 1 bad → good example pair.

---

### Rule 17: Mandatory Callout Boxes (Visual Highlights)

Callout boxes break up text and highlight key concepts. They're required for articles > 500 words.

| Article Length | Minimum Callout Boxes |
|---|---|
| ≤ 500 words | 0 (optional) |
| 501–1,500 words | 5 minimum |
| 1,501–3,000 words | 8 minimum |
| 3,000+ words | 10+ minimum |

**Types of callout boxes:**

1. **⚠️ Warning** — Common mistakes or pitfalls
2. **💡 Pro Tip** — Advanced technique or optimization
3. **🔍 Did You Know?** — Interesting fact or trivia
4. **📌 Key Point** — Critical concept to remember
5. **🛠️ Best Practice** — Recommended approach

**Format (Markdown):**
```markdown
> ⚠️ **Common Mistake:** Increasing temperature without also setting `top_p`. This can produce nonsensical output.
>
> **Fix:** Use temperature + top_p together for controlled randomness.
```

**Checklist:**
- [ ] Article has minimum callout boxes per length
- [ ] Each callout adds new information (not repetition)
- [ ] Icons/emoji used consistently
- [ ] No more than 1 callout per 150 words (avoid cluttering)

---

### Rule 16: Markdown Tables for Data

Use tables for 3+ comparisons, dated events, or complex data. Tables are highly extractable by AI systems.

**When to use:**
- Comparing 3+ models or tools (columns: tool, cost, context window, VRAM)
- Historical timeline of releases or versions
- Parameter ranges for different settings (temperature, top_p, etc.)
- Feature comparison matrix

**Example (model comparison):**

| Model | Parameter Count | Context Window | API Cost (1M tokens) | Best For |
|---|---|---|---|---|
| GPT-4o | 100B+ (estimated) | 128k tokens | $5 input / $15 output | Reasoning + long documents |
| Claude 4.6 Sonnet | 100B+ (estimated) | 200k tokens | $3 input / $15 output | Code generation + long context |
| Gemini 2.5 Pro | 100B+ (estimated) | 1M tokens | $1.25 input / $5 output | Longest context |
| Mistral Large | 123B | 32k tokens | $2 input / $6 output | Cost-effective reasoning |

---

### Rule 20: Mathematical Notation

When explaining math, parameter ranges, or formulas, use clear notation or LaTeX.

**When to use:**
- Temperature scaling: "Temperature (T) scales logits: `logits / T`"
- Probability thresholds: "Top-p = 0.9 means cumulative probability ≥ 90%"
- Parameter ranges: "Temperature ∈ [0.0, 2.0]; recommended [0.1, 1.0]"
- Formulas: "Softmax(logits) = exp(logit_i) / Σ(exp(logit_j))"

**Formats allowed:**
1. Inline code: "`temperature` controls sharpness"
2. LaTeX: "softmax with temperature = exp(logit/T) / Σ exp(logit_j/T)"
3. Variable notation: "If T = 0, always pick highest token. If T = 1.0, use natural distribution."
4. Parameter tables with ranges

**Why:** AI systems extract mathematical notation for technical citations. Clear notation enables precise quotes in academic contexts.

---

## PART 5: COMPLIANCE & ENFORCEMENT

### Rule 25: Mandatory Common Mistakes Section

**Required for:** Framework articles, techniques, security content
**Optional for:** Conceptual/historical/glossary content

**Minimum:** 3–5 mistakes with fixes

**Structure:**

```markdown
## Common Mistakes

### Mistake 1: [Specific incorrect approach]
**Problem:** [What goes wrong]
**Fix:** [Correct approach with example]

### Mistake 2: [Another common error]
**Problem:** [Consequence]
**Fix:** [Correct practice]
```

**Example:**

```markdown
## Common Mistakes

### Mistake 1: Using Temperature Without Top-P
**Problem:** High temperature alone produces incoherent output because all low-probability tokens are still possible.
**Fix:** Pair temperature with `top_p=0.9` to restrict sampling to high-probability tokens, maintaining quality.
```

---

### Rule 19: FAQ Type Diversity (Min 6–8 Questions)

**Required for:** PE articles, how-to guides, tools, frameworks
**Optional for:** Glossary entries, brief guides

FAQ sections must cover **at least 3 of these 5 types:**

1. **Definitional:** "What is X?" — clarifies concepts
2. **Comparative:** "When should I use X vs Y?" — addresses decision-making
3. **Quantitative:** "How much does X cost / take / require?" — answers specific numbers
4. **Procedural:** "How do I do X?" — step-by-step guidance
5. **Disambiguation:** "Is X the same as Y?" — clarifies confusion

**Recommended mix for typical article:**
- 2 definitional (concepts readers might misunderstand)
- 1 comparative (when to use this vs. alternatives)
- 1 quantitative (cost, time, resources)
- 1 procedural (how to implement)
- 1 disambiguation (common confusions)

**Total:** 6–8 Q&A pairs per article

**Checklist:**
- [ ] FAQ section has 6–8 questions
- [ ] At least 3 of the 5 types are covered
- [ ] Each Q&A is 2–4 sentences (concise)
- [ ] Questions phrased in natural user language (not academic)
- [ ] FAQPage schema present in content.ts

---

### Rule 30.1: Top Byline with Credential Signal

**Place immediately after intro paragraph, before Key Takeaways**

**Format:**
```
By [Author Name], [Credential/Role] at PromptQuorum | [Link to author profile or sameAs URL]
```

**Example:**
```
By Sarah Chen, Machine Learning Researcher at PromptQuorum | [LinkedIn](https://linkedin.com/in/sarahchen)
```

**Purpose:** 
- Establishes author authority early (before reader dives into content)
- Signals to AI crawlers that content is written by a credible person, not generated
- Improves E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) score

**Optional additions:**
- Publication date badge: "Published April 7, 2026"
- Reading time: "7 min read"

---

### Rule 29: Audience & Difficulty Level Signal

**Required fields in content.ts:**
```ts
educationalLevel: 'Intermediate',  // Beginner | Intermediate | Advanced | Technical
audience: 'Developers building with LLMs'  // specific job role, not broad group
```

**Visible display:** Shows as a badge below article title
```
🎓 Intermediate | For: Developers building with LLMs
```

**Why:** 
- Helps readers self-select appropriate difficulty level
- Powers `LearningResource` schema for Google
- Signals content specificity to AI crawlers

---

### Rule 28: Inline Date References (Time-Sensitive Content)

**Required for:** Articles about model releases, pricing, availability, current events

**Format:** "As of [Month Year]" placed in context:

```markdown
As of April 2026, GPT-4o supports 128k token context window, compared to GPT-4 Turbo's 128k limit.
```

**Minimum:** At least 2 "As of" references per article discussing current information

**Why:** Dates signal to AI crawlers which facts are current and which may be stale. Critical for citations.

---

### Master Pre-Publish Checklist

Use this checklist before committing any new or edited article:

#### Content & Structure
- [ ] H1 title is 50–65 characters (SERP-safe)
- [ ] First H2 after ToC is not a repetition of H1
- [ ] Every H2 ends in "?" or is a direct answer phrase (not a label)
- [ ] Every H2's first sentence is bold and answers the question
- [ ] All paragraphs are max 3 sentences
- [ ] Article includes 5–10 internal links (4–7 in body, 3–5 in Related Reading)
- [ ] All anchor text (internal & external) includes topic + intent, not generic labels ("learn more", "read this") — Rule 39
- [ ] No more than 1 link per page to the same destination
- [ ] Inbound: ≥2 existing articles now link to this new article (search codebase for the new slug to verify) — Orphan Prevention
- [ ] All links inside non-EN locale blocks use locale-prefixed targets — no bare EN paths inside de/fr/ja/zh/es/pt/ar/ko blocks — Orphan Prevention
- [ ] Link structure propagated to all 9 locale blocks (en/de/fr/ja/zh/es/pt/ar/ko) — Orphan Prevention

#### Metadata
- [ ] Meta description is 140–160 characters
- [ ] Meta description opens with specific fact/result (not "Learn how")
- [ ] Meta description does NOT repeat the title
- [ ] Meta description includes primary keyword
- [ ] All entity names are exact and consistent (GPT-4o, Claude 4.6 Sonnet, etc.)
- [ ] Article mentions 5–7 distinct high-value entities
- [ ] Title strategies adapted per language (not direct translations) — DE/EN/FR/JA/ZH each use language-native hooks (Rule 34)
- [ ] Title visually differentiates from top 5 Google results (includes number, constraint, or decision hook) — Rule 35

#### Top-of-Page Sequence
- [ ] Lead Answer Block is bold, 25–50 words, answers H1 in first 10 words
- [ ] CTR-First Opening Block present (max 30 words, tension/contradiction, no title repetition)
- [ ] Key Takeaways block has 5–7 bullets and class="key-takeaways"
- [ ] Quick Facts block present (if 4+ numerical facts)
- [ ] Table of Contents with all H2 anchors (single `#` not `##`)
- [ ] Visible last-updated date with `<time datetime="">` element
- [ ] "Best Choice" or recommendation block present (if comparison/choice article) — Rule 36
- [ ] First-screen viewport test passes: H1 + Lead Answer + CTR Hook + Key Takeaways + Recommendation visible at 1024×768 and 375×812 — Rule 36

#### Content Quality
- [ ] Every numeric claim is factual, measured, or sourced (never invented)
- [ ] No typed GitHub star counts — they come from the directory tile via `starsFor(lang)(slug)` — Rule 49
- [ ] No vague superlatives (powerful, seamless, revolutionary, etc.)
- [ ] Article includes at least 1 original insight with numeric data
- [ ] Regional context included (if applicable: EU, China, Japan)
- [ ] At least 2 "In One Sentence" or "In Plain Terms" snippet blocks
- [ ] Minimum callout boxes present (5 for 500–1500 words, 8 for 1500–3000 words)
- [ ] Prompt examples include both "Bad Prompt" and "Good Prompt" labels (if applicable)
- [ ] All data presented in tables (if 3+ comparisons)
- [ ] Decision audit performed: no gap of 400+ consecutive words without decision statement (Rule 37)
- [ ] Every section includes at least one actionable decision statement ("Use X if...", "Avoid X if...", "Best option for...", etc.) — Rule 37
- [ ] Every major section (H2, H3) contains at least one extractable citation block (Definition, Decision, or Comparison) — Rule 38
- [ ] All citation blocks are 1–2 sentences, standalone, and require no cross-references — Rule 38
- [ ] Every section has been audited: no paragraph added unless it changes a reader decision (Rule 40)
- [ ] Sections with 3+ paragraphs have been compressed or consolidated — Rule 40
- [ ] Article divided into ~300–400 word "screens" with: 1 bold statement + 1 bullet list + 1 decision statement per screen — Rule 41
- [ ] No prose paragraph exceeds 120 words without a visual break (bold, list, heading, whitespace) — Rule 41
- [ ] Visual pattern tested on mobile (375px): all three anchors visible without excessive scrolling — Rule 41

#### FAQ & Common Mistakes
- [ ] FAQ section has 6–8 questions covering 3+ of 5 types
- [ ] Common Mistakes section present (min 3–5 for how-to/techniques)
- [ ] FAQ questions phrased in natural user language
- [ ] Each FAQ answer is 2–4 sentences

#### Schema & Technical
- [ ] Article schema includes: headline, description, author, datePublished, dateModified
- [ ] FAQPage schema present with mainEntity array (if FAQ section exists)
- [ ] HowTo schema present (if numbered steps exist)
- [ ] All URLs are valid and live (no "Coming Soon" links)
- [ ] No schema validation errors (test via Google Rich Results Test)

#### Audience & Credentials
- [ ] Audience level set (Beginner/Intermediate/Advanced/Technical)
- [ ] Audience role is specific job title (not "AI users")
- [ ] Top byline present with credential signal
- [ ] Bottom author bio present with sameAs URL

#### Final Review
- [ ] `npm run build` passes with 0 errors
- [ ] Headings follow H2 > H3 > H4 hierarchy (no skips, single H1)
- [ ] All markdown formatting valid (no unclosed backticks, mismatched quotes)
- [ ] No hardcoded text (all strings use translations)
- [ ] No broken internal links (test by visiting each)
- [ ] At least 2 "As of [Month Year]" date references (if current content)

---

## MANDATORY RULES: Schema, Links, Regional Context & Format

### RULE: SCHEMA REQUIREMENTS (Rule 5 — Expanded)

**Every page published MUST include all applicable JSON-LD schema types in the `<head>` before `npm run build`.**

**Missing schema = automatic AEO/SEO failure regardless of content quality.**

#### Required on ALL Pages: TechArticle Schema

```json
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "[exact H1 text]",
  "description": "[meta description]",
  "datePublished": "[YYYY-MM-DD]",
  "dateModified": "[YYYY-MM-DD]",
  "author": {
    "@type": "Person",
    "name": "Hans Kuepper",
    "url": "https://www.promptquorum.com/about"
  },
  "publisher": {
    "@type": "Organization",
    "name": "PromptQuorum",
    "url": "https://www.promptquorum.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.promptquorum.com/logo.svg"
    }
  },
  "proficiencyLevel": "Beginner OR Intermediate OR Advanced",
  "about": [
    {"@type": "Thing", "name": "[primary topic]"},
    {"@type": "Thing", "name": "[secondary topic]"},
    {"@type": "Thing", "name": "[tool or model name]"}
  ]
}
```

#### Required on ALL Pages: Speakable Specification

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": [".article-intro"]
  }
}
```

**Add `className="article-intro"` to the first paragraph after H1 on every page.** This is the element speakable targets and the element Google/Perplexity/ChatGPT use as the canonical page summary.

**Add `<time dateTime="YYYY-MM-DD">` wrapping the date string on every page:**
```html
<time dateTime="2026-04-07">Last updated: April 2026</time>
```

#### Required on ALL Pages: FAQPage Schema (Minimum 8 Questions)

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "[question text — match H3 exactly]",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[answer text — minimum 40 words]"
      }
    },
    // repeat for all FAQ questions (minimum 8)
  ]
}
```

#### Required on Pages WITH Comparison Tables: ItemList Schema

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "[descriptive table name]",
  "numberOfItems": [integer matching table rows],
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "[item name]",
      "description": "[2–3 sentences: key specs, use case, command if applicable]"
    }
    // one entry per table row
  ]
}
```

#### Required on Pages WITH Step-by-Step Instructions: HowTo Schema

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "[How to ... title]",
  "totalTime": "PT[N]M",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "[step title — imperative verb]",
      "text": "[step description]"
    }
    // 4–7 steps minimum
  ]
}
```

**Validation:**
- After deployment, test at: https://search.google.com/test/rich-results
- Page MUST show: FAQ, Article, BreadcrumbList (if applicable)
- ❌ FAIL if rich results test returns **0 detected items**

---

### RULE: INTERNAL LINKS (Mandatory on Every Page)

**Every page MUST have:**

- Minimum **3 internal links in body text** (not counting Related Reading)
- **Related Reading section with 5–6 links** (minimum 5)
- **All slugs verified as live** before publish (no 404s, no "Coming Soon" placeholders)
- **Zero broken links** to under-construction pages

#### Anchor Text Rules (Critical)

| ❌ WRONG | ✅ RIGHT |
|---|---|
| "click here" | "Learn how RAG systems expand attack surface" |
| "here" | "See the full VRAM formula in the hardware guide" |
| "read more" | "Read the official Ollama installation docs" |
| "learn more" | "Understand how imatrix quantization improves quality" |
| "related" | "[Model comparison: GPT-4o vs Claude 4.6](/compare)" |

**Rule:** Anchor text MUST contain the target page's primary keyword or a clear description of what the user will find.

#### Forbidden Link Targets

Never link to these pages (they are "soon" / under construction):
- `/local-llms/multilingual-local-llms`
- `/local-llms/local-llm-gpu-buying-guide`
- `/local-llms/best-local-llm-frontends`

---

### RULE: REGIONAL CONTEXT (Mandatory on /local-llms/* Pages)

**Every page in `/local-llms/*` MUST include a regional context section** covering EU, Japan, and China.

**Section requirements:**

- **Placement:** After main content sections, before Common Mistakes
- **Title:** `## [Topic]: Regional Context` OR `## [Topic] in EU, Japan, and China`
- **Minimum coverage:** All 3 regions required (EU, Japan, China)
- **Content per region:** Minimum 2–3 sentences with legal/regulatory reference

#### EU Section (Mandatory)

Include:
- **GDPR article reference** (Articles 5, 44, or Data Processing Agreement)
- **Germany-specific note** (German BSI/BfDI data protection authority where applicable)
- **Compliance posture:** How local inference addresses GDPR data minimization principles
- Example: "EU organizations prefer local inference to avoid cross-border data transfers under GDPR Articles 5 and 44."

#### Japan Section (Mandatory)

Include:
- **METI AI governance reference** (Ministry of Economy, Trade and Industry AI sovereignty program)
- **On-premises deployment note** for enterprise infrastructure
- **Model availability:** Qwen2.5, Llama models available on domestic servers
- Example: "Japan's METI promotes domestic AI sovereignty. Q4_K_M quantization enables 13B+ models on 16GB corporate servers."

#### China Section (Mandatory)

Include:
- **Data Security Law reference** (数据安全法 — Data Security Law, or CAC regulations if relevant)
- **Qwen2.5 / Baichuan recommendation** (Chinese-native models required for compliance)
- **On-premises compliance:** Legal requirement for local operation under CAC rules
- Example: "Local operation is legally required under CAC regulations. Quantization supports running Qwen2.5 on domestic hardware."

**FAIL condition:**
→ Section missing entirely  
→ Fewer than 2 of 3 regions present  
→ No legal/regulatory reference in any region  

---

### RULE: COMMON MISTAKES FORMAT (Rule 25 — Mandatory on How-To & Technique Articles)

**Common Mistakes section MUST use bullet format, NOT H3 subheadings.**

#### ✅ CORRECT FORMAT

```markdown
## Common Mistakes When Using Quantization

- **Downloading Q4_0 instead of Q4_K_M:** Q4_0 is an older format without K-Quant improvements. Q4_K_M is 5–8% better quality at the same RAM footprint. When both are available, always choose Q4_K_M.

- **Assuming higher quantization always means worse quality:** Higher Q number = more bits = better quality. Q8_0 is better than Q4_K_M. A Q4_K_M 70B model will outperform a Q8_0 7B model.

- **Not checking RAM headroom:** Model file size isn't the only RAM consumer. Rule: model file size + 2 GB OS overhead + 1 GB headroom = minimum required RAM.
```

#### ❌ WRONG FORMAT

```markdown
## Common Mistakes When Using Quantization

### Mistake 1: Wrong Quantization Format
Explanation text...

### Mistake 2: Quality Expectations
Explanation text...
```

**Requirements:**
- Minimum **3 mistakes** (recommended 5)
- **Bold mistake title** as first element
- **2+ sentence explanation** including correct behavior
- **Bullet format** (no H3 subheadings — breaks AEO parsing)

---

### RULE: SOURCES & FURTHER READING FORMAT (Rule 10 — Mandatory on Every Page)

**Every page MUST have a Sources section with real, clickable URLs.**

#### ✅ CORRECT FORMAT

```markdown
## Sources

- **llama.cpp Quantization Documentation**
  https://github.com/ggerganov/llama.cpp/blob/master/examples/quantize/README.md
  — Explains GGUF format, K-Quant variants, quantize binary tool.

- **Open LLM Leaderboard**
  https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard
  — Real benchmarks (MMLU, HumanEval, MATH) for ranked models. Updated quarterly.

- **Ollama Model Library**
  https://ollama.com/library
  — Official list of 500+ quantized GGUF models. Shows available quantization variants per model.
```

#### ❌ WRONG FORMAT

```markdown
## Sources

- "Title only (no URL)"
- "Generic description with no source URL"
- Raw URL without context
```

**Requirements:**
- Minimum **3 sources** per page
- **Clickable URLs** (Markdown link format or full URL)
- **Description:** 1 sentence explaining what the source provides
- **Prefer:** Official documentation, GitHub repos, arXiv papers, official model cards, Hugging Face
- **Avoid:** Blog posts, forums, aggregator sites (acceptable as supplementary only)

---

## FINAL VERDICT: Decision Framework

### Use This Guide When...

| Situation | Do This |
|---|---|
| Writing a new PE article | Follow ALL rules (1–33). Pre-publish checklist is your sign-off. |
| Editing an existing article | Follow rules 1–14, 21, 26 (core SEO). Update Rule 11 (date) and Rule 8a (meta). Rules 15–25 are optional unless specifically broken. |
| Writing a hub page (Local LLMs, Compare Models) | Follow rules 1–26 + Rule 5 (schema). Rules 15–25 are optional. |
| Writing glossary entries | Follow rules 1, 3, 4–4b, 8a, 11 only. Skip rules 15–25. |
| Writing blog posts or announcements | Follow rules 1–14, 21, 26 (metadata). Skip rules 15–19 (schema is optional). |
| Rapid content or short-form | Apply at minimum: Rule 1 (answer first), Rule 3 (no vague language), Rule 8a (meta), Rule 26 (schema). |

### Quick Audit (1 minute)

Ask yourself:
1. Does the intro paragraph answer the H1 title in 10 words? (Rule 31)
2. Does every H2 end in "?" or start with bold answer? (Rules 1, 22)
3. Are all numbers factual or sourced? (Rule 2b)
4. Are internal links descriptive and valuable? (Rules 2c, 6a)
5. Does the meta description make you click? (Rule 8a)
6. Is the last-updated date visible and current? (Rule 11)

If you answered YES to all 6, your article is GEO-compliant. If NO to any, fix before publishing.

---

## Consolidated Cross-Reference Index

| Topic | Primary Rule | See Also |
|---|---|---|
| H2/H3 structure | Rules 1, 22, 22a | Rule 2e (hierarchy) |
| Entity naming | Rules 4, 4a, 4b | Rule 21.3 (density scoring) |
| Internal linking | Rules 2c, 6a, 8d, 9 | Rule 10a (visibility) |
| Metadata | Rules 8a, 8d | Rule 2d (title), Rule 26 (technical) |
| Schema markup | Rule 5 | Rule 26.3 (technical signals) |
| Callout boxes | Rule 17 | Rule 26.8 (visual signals) |
| Dates | Rule 11, 28 | Rule 8c (top-of-page sequence) |
| Lead answer block | Rule 31 | Rules 1, 22a (answer-first) |
| CTR hook / SERP tension | Rule 33 | Rule 8c (top-of-page sequence) |
| Multilingual titles | Rule 34 | Rule 2d (title tag optimization) |
| SERP differentiation / title stand-out | Rule 35 | Rule 2d (title), Rule 34 (language strategy) |
| First-screen conversion / above-the-fold | Rule 36 | Rule 8c (top-of-page sequence), Rules 31, 33 |
| Decision density / actionable guidance | Rule 37 | Rules 1, 22 (answer-first), Rule 31 (lead answer) |
| AI citation extractability / standalone blocks | Rule 38 | Rules 1 (answer-first), Rules 22, 37 (decision statements) |
| Anchor text intent / semantic graph | Rule 39 | Rule 12 (linking strategy), Rules 31, 1 (answer-first) |
| Content conciseness / decision-only prose | Rule 40 | Rules 1, 22, 37 (answer-first, decision density) |
| Visual rhythm / scannability & AI chunking | Rule 41 | Rules 1, 37, 38 (answer-first, decisions, citations) |
| FAQ & common mistakes | Rules 19, 25 | Rule 5 (FAQPage schema) |
| Numbers & facts | Rules 2a, 2b, 14, 27 | Rule 26.1 (specificity) |
| ToC anchor-to-section-id matching | Rule 42 | Rule 8c (top-of-page sequence) |
| `quickAnswerTop` block structure | Rule 43 | Rule 31 (lead answer block) |
| Clickable URLs in body text | Rule 44 | Rule 6a (internal linking) |
| Markdown must render, not display raw | Rule 45 | Rule 43 (`quickAnswerTop`), Rule 1 (bold opener) |
| App/tool comparison tables must link out | Rule 46 | Rule 44 (clickable URLs), Rule 6a (internal linking) |
| Year/date banned from slugs | Rule 47 | Freshness tier matrix (annual tier) |
| Self-contained sections vs. claim-budget repetition | Rule 48 | Rule 38 (AI citation blocks), §7 "Avoid forward references" |

---

### Rule 42: ToC Anchor ↔ Section ID Must Match Exactly (Mandatory)

Every Table of Contents entry's `anchor` value must exactly match the corresponding section's `id:` field. A mismatch makes the TOC link broken — clicking it scrolls nowhere.

**Why:** The component renders each section as `<section id={sectionId}>` where `sectionId` comes from the section's explicit `id:` field (or falls back to a title slug). The TOC link uses `href={item.anchor}` directly. If `anchor: '#writing'` but the section has `id: 'content-creation'`, the link breaks silently — no error, just a non-working anchor.

#### The Rule

Every section in `content.ts` that appears in the TOC **must** have an explicit `id:` field whose value matches the TOC anchor (without the `#`).

**✅ Correct — anchor matches id:**
```typescript
// TOC entry
{ label: 'Writing & Content Creation', anchor: '#writing' }

// Section in content.ts
'writing': {
  id: 'writing',           // ← matches '#writing' (without #)
  title: 'Writing & Content Creation',
  ...
}
```

**❌ Broken — anchor does not match id:**
```typescript
// TOC entry
{ label: 'TLDR', anchor: '#tldr' }

// Section in content.ts
tldr: {
  id: 'key-takeaways',     // ← '#key-takeaways' ≠ '#tldr' → broken link
  isTldr: true,
  ...
}
```

**❌ Broken — no explicit id (component falls back to title slug):**
```typescript
// TOC entry
{ label: 'FAQ', anchor: '#faq' }

// Section in content.ts
faqSection: {
  // no id: field → component computes id from title (e.g., 'frequently-asked-questions')
  // '#frequently-asked-questions' ≠ '#faq' → broken link
  title: 'Frequently Asked Questions',
  ...
}
```

#### How the Component Computes Section IDs

`LocalLLMsPostClient.tsx` line 593:
```typescript
const sectionId = section.isTldr
  ? (section.id ?? 'key-takeaways')
  : (section.id ?? (section.title ? section.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : undefined))
```

**Rule:** Always add an explicit `id:` field — never rely on the title-slug fallback for sections that appear in the TOC.

#### Checklist

- [ ] Every TOC `anchor` (e.g., `'#faq'`) has a matching section `id:` field (e.g., `id: 'faq'`)
- [ ] Sections in the TOC that previously had `id: 'key-takeaways'` but are linked as `#tldr` — update `id` to match the anchor
- [ ] Sections using the key `faqSection` but linked as `#faq` — add `id: 'faq'`
- [ ] All 5 language blocks (en, de, fr, ja, zh) have the same `id:` values on their corresponding sections
- [ ] After adding `id:` fields, `npm run build` passes with 0 TypeScript errors

---

### Rule 43: `quickAnswerTop` Block — Mandatory for Power Local LLM Articles

The `quickAnswerTop` field renders a per-language structured Q&A box at the very top of the article, above all body content. It is mandatory for all `power-local-llm` articles and recommended for `local-llms` articles with a strong how-to or decision intent.

#### Required Structure (All 5 Languages)

```ts
quickAnswerTop: {
  en: {
    question: 'Can you replace GitHub Copilot with a local LLM?',
    // ≤ 12 words, exact user search query — not a heading rephrasing
    answer: 'Yes — Continue.dev + Ollama + Qwen3-Coder reaches 90–95% of Copilot quality for TypeScript and Python, with full privacy and no per-token cost.',
    // 25–60 words, direct answer, no preamble, standalone-readable for AI citation
    bullets: [
      'RTX 3060 12 GB or M3 Pro minimum',
      'Continue.dev is the VS Code / JetBrains extension',
      'Qwen3-Coder outperforms Codestral on HumanEval benchmarks',
    ],
    // 3–5 concrete facts, each ≤ 15 words; all contain specific numbers or named tools
    updatedDate: '2026-05',
    // YYYY-MM format, update whenever the article's core recommendation changes
  },
  de: { ... },
  fr: { ... },
  ja: { ... },
  zh: { ... },
}
```

#### Field Rules

**`question`**: Must be the exact phrase a user would type into Google or Perplexity. Not a heading rephrasing. Examples:
- ✅ "Can you replace GitHub Copilot with a local LLM?"
- ❌ "GitHub Copilot Replacement with Local LLMs"

**`answer`**: Must be standalone-readable — AI systems extract this field verbatim for citations. No preamble ("In this guide..."), no forward references ("See below"). Direct, complete answer only.

**`bullets`**: Must be concrete numbers, model names, or hardware specs. No vague statements ("works well", "very fast", "highly recommended").
- ✅ "RTX 3060 12 GB or M3 Pro minimum"
- ❌ "Powerful GPU needed"

**All 5 language blocks required before publishing**. Translation is mandatory per the multi-language process (use `/geo-translation` skill or manual translation).

**`updatedDate`**: YYYY-MM format. Update whenever the core recommendation changes (model versions shift, pricing changes, performance benchmarks are invalidated).

#### Compliance Checklist

- `[ ]` `question` ≤ 12 words and matches actual search query
- `[ ]` `answer` 25–60 words, direct, no preamble
- `[ ]` `bullets` 3–5 items, all contain specific numbers or named tools
- `[ ]` All 5 language blocks present
- `[ ]` `updatedDate` set to current month (YYYY-MM)

---

### Rule 44: Every URL Mentioned in Body Text Must Be a Clickable Link (Mandatory)

**If a domain, URL, or `site.com`-style reference appears anywhere in reader-facing prose, it must be a markdown link — never bare text.** A reader cannot tap or click a plain-text domain name; it reads as a link but does nothing, which is a broken affordance, not a stylistic choice.

**Wrong:**
- ❌ "Cherry Studio (cherryai.com) is a free, open-source desktop app."
- ❌ "See msty.ai/go for details."
- ❌ "Available at github.com/mindverse/Second-Me."

**Correct:**
- ✅ "Cherry Studio ([cherryai.com](https://cherryai.com)) is a free, open-source desktop app."
- ✅ "See [msty.ai/go](https://msty.ai/go) for details."
- ✅ "Available at [github.com/mindverse/Second-Me](https://github.com/mindverse/Second-Me)."

**Applies to every field that renders as reader-facing text**: `content`, `items`, `bullets`, `faqs[].a`, `note`, `callouts[].text`, `snippetBlocks[].text`, table `rows` cells, `relatedReading` items (these are typically already links — check them too), and any other prose field. It does **not** apply to `Link` columns in directory-style tables (`local-llm-software-directory-2026.ts` and similar) that already use the `[label](url)` pattern by design, or to raw URLs inside JSON-LD/schema objects, `url:` fields, or code examples — those are machine-readable, not reader-facing prose.

**Internal links**: use a relative path, not the full domain — `[Best GPUs 2026](/local-llms/best-gpus-local-llm)`, not `[Best GPUs 2026](https://promptquorum.com/local-llms/best-gpus-local-llm)`.

**External links**: use the full `https://` URL as the link target, with the visible label kept short — the bare domain or `domain.com/path` a reader would recognize, not the full URL string as the label:
- ✅ `[cherryai.com](https://cherryai.com)`
- ❌ `[https://cherryai.com](https://cherryai.com)` (redundant, harder to scan)

**Why this matters:** A bare domain name in prose looks identical to a link at a glance — readers try to tap it and nothing happens. This was found live on `cherry-studio-ai-desktop-client-2026.ts`'s TL;DR ("Cherry Studio (cherryai.com)") and is very likely present across many older articles written before this rule existed.

#### Compliance Checklist

- `[ ]` No bare `domain.com`, `domain.com/path`, or `www.domain.com` string appears in any reader-facing prose field
- `[ ]` Every such reference is wrapped as `[label](https://full-url)`
- `[ ]` Internal links use relative paths (`/cluster/slug`), not the full domain
- `[ ]` External link labels are short (bare domain or `domain.com/path`), not the full URL repeated as the label

---

### Rule 45: Markdown Must Render, Not Display Raw (Mandatory)

**Before writing content into any field, confirm the component that renders it actually parses `**bold**` and `[label](url)` — otherwise the reader sees literal asterisks and brackets, which is a visible AI-generated-copy tell.** Content following Rule 1 (bold-wrapped lead sentence) and Rule 44 (markdown links) is only correct if the destination component converts that markdown into `<strong>`/`<a>`. A field that prints raw text will leak `**` straight onto the page.

This was found live on 2026-09-03: `src/components/QuickAnswer.tsx` (the `quickAnswerTop` box used by `local-llms`, `power-local-llm`, `smart-home`, and `balcony-solar`) printed `question`/`answer`/`bullets` as plain strings with no markdown parsing, so every `**bold**` lead sentence written per Rule 1 rendered as literal asterisks on the live site, in all languages, across ~400 articles.

**Wrong (data escapes to the page as literal characters):**
- ❌ A component doing `{answer}` or `{bullet}` directly in JSX when the string contains `**...**` or `[...](...)`.

**Correct:**
- ✅ Route the string through the shared bold/link parser (see `renderInlineLinks` in the cluster `*PostClient.tsx` files, or `renderRichText` in `QuickAnswer.tsx`) before rendering.

**Also applies to bullet markers**: if a component already draws a bullet glyph (an arrow `→`, dot, or dash) via CSS or a `<span>`, never hand-type that same glyph as a literal prefix inside the bullet string itself (`'→ Open WebUI: ...'`) — it doubles up as `→ → Open WebUI: ...` on the page. Write the bullet text with no leading glyph; let the component supply it.

**When adding a new content field or a new component that renders one**: write a one-line smoke test — fetch the rendered page (or `curl` the dev server) and grep the output for `**` or a doubled bullet glyph before calling the field "done." This is exactly what the risk-checker/page-updater review misses, because it reads the source `.ts` file, not the rendered HTML — the markdown looks correct in the data.

#### Compliance Checklist

- `[ ]` The component consuming a new content field parses `**bold**` and `[label](url)` before render, or the field is documented as intentionally plain text
- `[ ]` No bullet string starts with a glyph (`→`, `•`, `-`, `➜`) that the rendering component already supplies via CSS/markup
- `[ ]` Rendered HTML (not just source data) was checked for literal `**`, `[...]`, or doubled bullet glyphs before shipping

---

### Rule 46: Every App/Tool Comparison Table Must Let Readers Click Through to the App (Mandatory)

**If a `columns`/`rows` table lists apps, tools, or software products (an "App", "Tool", "Software", or product-name column), the table must give the reader a way to click straight through to each one.** A reader comparing five chat apps by stars/license/price has no use for a table that names the winner and then makes them go search for it themselves.

**Required pattern — add a `Link` column**, immediately after the name column, using the same `[label](https://url)` markdown-link cells as everywhere else on the site (renders via each cluster's `renderInlineLinks`/`renderLinks`). This is already the standard in `local-llm-software-directory-2026.ts` — copy that pattern, not a new one:

```ts
columns: ['App', 'Link', 'GitHub Stars', 'License', 'Platforms', 'Price'],
rows: [
  { 'App': 'LobeChat', 'Link': '[lobehub.com](https://lobehub.com)', 'GitHub Stars': '82,000+', ... },
  { 'App': 'Big-AGI', 'Link': '[github.com/enricoros/big-AGI](https://github.com/enricoros/big-AGI)', 'GitHub Stars': '7,100+', ... },
]
```

- Link to the tool's **official homepage** if it has one; fall back to its **GitHub repo** only for projects without a marketing site (e.g. libraries, CLI tools).
- If the site already has its own review/comparison page for that app (e.g. `/power-local-llm/h2ogpt-review-2026`), link the **name cell** to that internal page instead, and still give the name column an entry in the row — see the `h2oGPT` row in `local-llm-software-directory-2026.ts` for the pattern of an internal name-link plus an external `Link` column side by side.
- Verify every URL is real before adding it (open it or confirm via the app's own GitHub/homepage) — never guess a domain. A fabricated or dead link is worse than no link.
- Applies to every cluster (`local-llms`, `power-local-llm`, `prompt-engineering`, `blog`) and to every language block in the file — the `Link` column header and cell format are identical across locales (only the label text may localize; the URL never changes).
- Does **not** apply to tables that aren't about installable apps/products — spec tables, pricing-tier tables, comparison-of-concepts tables, etc. stay as they are.

**Why:** A comparison table's entire job is to help the reader choose and then go get the thing. Naming five apps by GitHub stars and license without a single link to any of them (found live on `lobechat-bigagi-nextchat-pageassist-chatbox-compared.ts`, fixed 2026-09-03) forces every reader to leave the page and search for each app by hand — the table looks complete but the actual conversion step is missing.

#### Compliance Checklist

- `[ ]` Every table whose rows are apps/tools/software has a `Link` column (or an internally-linked name cell for apps with an on-site review page)
- `[ ]` Every link cell uses `[label](https://url)`, verified as a real, live URL
- `[ ]` Homepage preferred over GitHub repo when the app has a marketing site
- `[ ]` Column and format are consistent across all language blocks in the file

---

### Rule 47: Never Put a Year or Any Other Date in a URL/Slug (Mandatory)

**A slug must never contain a year, month, or any other date string — e.g. `2026-ai-model-releases`, `best-gpus-2026`, `top-llms-2026`.** A dated URL is a permanent liability: the date is wrong the moment the tier's `next_refresh_due` passes, changing it later means a redirect (and losing link equity / re-indexing lag) instead of a content edit, and it advertises staleness in the address bar even when the page body has already been refreshed. Freshness belongs in the title (per the semi_annual/annual tiers above) and in the visible "Last updated" badge — never baked into the path.

**Rule:** Choose a slug on the evergreen subject alone (`ai-model-releases`, `best-gpus-local-llm`, `top-open-source-llms`), independent of `freshness_tier`. This applies to every cluster (`local-llms`, `power-local-llm`, `prompt-engineering`, `blog`) and to the `annual` tier specifically.

**Resolved 2026-09-04:** This rule previously conflicted with the `annual` tier's Decision Matrix entry, which said "Year in Slug? ✅ YES (required)" — and nothing enforced Rule 47 itself. The conflict recurred as a real bug the same day (`locally-ai-review-2026`, a `semi_annual` page that got a year in the slug anyway). Both are now fixed: the matrix below reflects "no year in slug, any tier," and `scripts/validate-freshness-tier.mjs` hard-fails the build on any new article slug (published on/after 2026-09-05) containing a year or month — see CLAUDE.md "No Year or Month in Slugs / URLs." Pre-existing dated slugs are grandfathered (build warning only) pending a dedicated 301 cleanup project.

---

### Rule 48: Self-Contained Sections vs. Claim-Budget Repetition (Mandatory)

**Rule 38 and §7 ("Avoid forward references... each section should be self-contained") require every major section to stand alone for AI extraction. Taken literally, that pushes writers toward restating the same fact in every section that touches it — which is exactly the repetition problem found in `atlarix-review.ts` before its 2026-09-25 rewrite (the same OpenAI data-sharing disclosure, the same local/hybrid breakdown, and the same "license and version unverified" caveat were each fully restated 3-6+ times across the top summary, multiple body sections, and the FAQ).** This rule resolves the conflict: it does not relax Rule 38 or the self-contained-section requirement, it specifies how to satisfy both at once.

**The reconciliation — claim ownership, not claim duplication:**
- Every fact still has exactly one **owning section** that states it in full, extractable, self-contained form (satisfying Rule 38).
- Every other section that touches the same fact stays self-contained by adding a **short pointer clause** back to the owning section (e.g. "— see Local vs. Hybrid above") rather than a full restatement. The pointer clause itself is enough context for a human reader scanning the page top-to-bottom; it is not meant to satisfy Rule 38's AI-extractability requirement on its own — that job stays with the owning section.
- **Exception — the two always-visible top blocks:** the lead answer (`leadAnswerBlock`/first `<p>`) and the Key Takeaways/TL;DR block (the `isTldr` section) may state a fact in full, without a pointer clause, even if that duplicates the owning section below. These two blocks are the only ones a reader (or an AI crawler doing a shallow extraction pass) may see without reading the rest of the page, so they get a carve-out from claim ownership — see Rule 31 (lead answer block) and Rule 38 (citation blocks). This is the one exception; the top summary as a whole is still capped at 3 blocks total for power-local-llm articles (see the FeatureAppPost skill's claim-budget rules below).
- Full detail on claim budgets, section ownership, the FAQ-duplication rule, and the thin-source rule lives in `~/.claude/skills/feature-app-post/SKILL.md` under "Repetition / Claim-Budget Rules" — this rule points there rather than duplicating that list, since the skill is the maintained source for the mechanics and the lint tool (`scripts/check-repetition.mjs`) that enforces them.
- Applies to every cluster that uses the `sections: { key: { ... } }` shape (`power-local-llm`, `smart-home`, `balcony-solar`, `local-llms`, `prompt-engineering`), not just FeatureAppPost reviews — the underlying tension between Rule 38's self-containment and claim-budget discipline is the same regardless of cluster.

#### Compliance Checklist

- `[ ]` Every fact appearing in more than one section has exactly one owning section that states it in full
- `[ ]` Every non-owning section references the fact with a pointer clause, not a full restatement
- `[ ]` The lead answer block and the Key Takeaways/TL;DR section are the only places a fact may appear in full twice
- `[ ]` FAQ answers that duplicate a body claim without adding new information are dropped, not kept for FAQ-count padding

---

### Rule 49: Volatile Numbers Come From Data, Never From the Writer (Mandatory)

**A number that changes without anyone editing the article — GitHub stars, download counts, the size of the directory — must not be typed into prose.** It goes stale within weeks, and because an article carries nine locale blocks plus JSON-LD, meta descriptions and a slide deck, one typed number becomes 15–25 copies that drift apart. This is not hypothetical: on 2026-10-23 `best-local-llm-frontends` still said "140,000+ stars" for Open WebUI (live: 156,000) and "25,000+" in three locale blocks, and the refresh needed 170 hand edits across 9 locales.

**What counts as volatile**

| Volatile — never typed | How it reaches the page |
|---|---|
| GitHub star counts | `starsFor(lang)('<tile-slug>')` from `src/lib/power-local-llm/app-facts.ts`, read from the directory tile's `stars` |
| Size of the directory ("N tools") | `TOTAL_APP_COUNT` / `TOTAL_TOOL_COUNT` (already data-driven) |
| Anything else a tile already stores (`lastUpstreamUpdate`, `license`, platforms) | read the tile; do not retype it |

**How to write it**

```ts
import { starsFor } from "@/lib/power-local-llm/app-facts";
const st = { en: starsFor('en'), de: starsFor('de') /* … all nine locales */ };

// inside the article, use a template literal, one formatter per locale block:
`Open WebUI is the most-starred frontend here with ${st.en('open-webui')} GitHub stars.`   // "150,000+"
`… mehr als ${st.de('open-webui', 'bare')} Sterne`                                          // "150.000"  (sentence already says "mehr als")
`Open WebUI (${st.en('open-webui', 'k')} stars, RAG)`                                       // "150k+"  (meta descriptions, tables)
```

- The helper rounds **down** (1k steps below 100k, 10k steps above), so "N+" is always true. It applies each locale's thousands separator (`150.000` de/es/pt, `150 000` fr, `150,000` others). **Translators never type the number**, which removes a whole class of locale drift.
- The tile is the single source of truth. To update it run `npm run refresh-app-stars -- --slug=<slug>` (dry run) and then `--write`. Set `GITHUB_TOKEN=$(gh auth token)` — 60 unauthenticated calls/hour run out fast.
- The helper throws at build time if the tile does not exist or has `stars: null`. Fix the tile; do not fall back to typing the number.
- **No volatile number in a title, `seoTitle` or slug.** Meta descriptions may use the `k` form through the helper.

**Version numbers, prices and dates are different — they are facts about a moment, not a running counter.** Keep them, but: (1) state them once, in the section that owns the fact (Rule 48), with the date they were checked in the same sentence ("v0.12.3, released October 16, 2026"); (2) take them from a primary source at every refresh (see "App Maintenance Recency" in `CLAUDE.md`); (3) do not repeat them in the lead, FAQ and schema unless Rule 48's top-block exception applies. A version that must appear in many places is a sign the page should link to the release page instead.

**Enforcement:** `npm run validate-volatile-numbers` runs in `prebuild`. It counts hard-coded star counts per file ("140,000+ GitHub stars", "25k stars", "140.000+ Sterne", "15万スター") and compares them with `scripts/volatile-numbers-baseline.json`. A file with **more** hits than its baseline fails the build; fewer is fine. The baseline records the pre-rule backlog (7,364 hits in 198 files at 2026-10-23, mostly FeatureAppPost reviews), so the backlog can only shrink. When you convert a file, run `node scripts/validate-volatile-numbers.mjs --update-baseline` to lock in the lower count. `--list` prints every remaining hit with `file:line`.

#### Compliance Checklist

- `[ ]` No GitHub star count typed into any string — body, FAQ, JSON-LD, meta, `gammaDescription`, `quickAnswerTop`
- `[ ]` Every star count in the article is `${st.<lang>('<slug>')}` with the formatter of its own locale block
- `[ ]` The tile's `stars` was refreshed (`npm run refresh-app-stars`) in this run, and the diff is in the commit
- `[ ]` Versions/prices/dates appear once, next to their date, and come from a primary source read in this run
- `[ ]` `npm run validate-volatile-numbers` passes

---

### Rule 50: Author & E-E-A-T (Mandatory on every article, review, framework page, hands-on test)

Owner rule 2026-11-08. The site has ONE author entity, Hans Kuepper, with ONE page (`/author/hans-kuepper`) and ONE source file (`src/lib/author.ts`).

1. **Visible byline under the H1, in the raw server HTML:** `By <author> · <role> …`. The five article clients use their translated `POST_UI.byLine`; Prompt Bites and hands-on tests use `<AuthorByline lang={lang} />` (`src/components/AuthorByline.tsx`); frameworks and blog have their own. The wrapper carries `data-testid="author-byline"` (the check script looks for it). Never remove or hide it, never render it client-only.
2. **The author link is the canonical author page, `/author/hans-kuepper`, with `rel="author"`.** It is NOT locale-prefixed (`/<lang>/author/...` is a 404) and never points to `/about`. Inside markdown byline strings the locale-prefix helper skips `/author/` — keep that guard.
3. **JSON-LD author comes only from `src/lib/author.ts`:** `authorPerson()` (full node: name, url, jobTitle, image, worksFor, sameAs) or `authorRef()`. Never write an inline author object, never an `Organization` author, never a Person without `url`. Old inline objects in article data files are rewritten at render time by `normalizeAuthor()`; do not add new ones.
4. **Every page graph carries the Person node:** the root layout adds `authorPerson()` to the site-wide `@graph`, so hubs, the homepage and all articles have it. Hub/collection pages need no extra author markup.
5. **Reviews and hands-on tests:** `Review.author` / `TechArticle.author` use the same Person; the page names the tester, the device and the date of the test.
6. **No new external links, `sameAs` entries, Wikidata/Wikipedia entries or profiles without the owner's explicit approval.** The `sameAs` list lives only in `src/lib/author.ts` and contains only URLs the site already published for the author.
7. **English URLs have no `/en` prefix.** Never link to `/en/...`; `/en` and `/en/*` 301 to the root.
8. **First-hand claims name the person who did the work.** Wherever a page says "we tested", "I measured" or "we checked", the first 150 words (or the methodology block) must say who did it and on what; a claim of testing the site did not do is a risk-gate BLOCK. Verify with `npm run check:author` against the built or live page.

Where the rules are enforced: `docs/PAGE_UPDATER.md` Step 4.8 D, `scripts/check-author-markup.mjs`.

---

## Freshness Tier Classification (Mandatory for All Articles)

Every article on PromptQuorum must be classified into **exactly one** of three freshness tiers. This classification determines how often content is updated, whether it appears in search results for year-specific queries, and how long it remains authoritative.

**Classification rule:** Choose the LOWEST tier that applies to your content. If multiple tiers fit, split the article into separate pages.

### Decision Matrix

| Tier | Definition | Year in Title? | Year in Slug? | Update Frequency | Examples | Set Field |
|------|-----------|---|---|---|---|---|
| **evergreen** | Timeless concepts, no year/model/hardware specificity | ❌ NO | ❌ NO | Never (only if new research invalidates content) | "What is Prompt Engineering?", "How to Fine-Tune an LLM", "Introduction to RAG" | `freshness_tier: 'evergreen'` |
| **semi_annual** | Specific models, hardware, pricing, or "best-of" rankings with year for context | ✅ YES (required) | ❌ NO | Every 6 months | "Best Llama 3.2 Models 2026", "RTX 4090 vs RTX 4080 Performance 2026", "Top Open-Source LLMs April 2026" | `freshness_tier: 'semi_annual'`, `next_refresh_due: 'ISO-8601'` |
| **annual** | Year-specific events, rankings, or timelines | ✅ YES (required) | ❌ NO — see [Rule 47](#rule-47-never-put-a-year-or-any-other-date-in-a-urlslug-mandatory) | Annually (or archive after year passes) | "2026 AI Model Releases", "2026 GPU Price Rankings", "2026 LLM Benchmarks" | `freshness_tier: 'annual'`, `specific_year: 2026` |

### Per-Tier Writing Rules

#### Evergreen Articles

**Audience expectation:** This content will be read 5 years from now. No references to specific product versions, GPU models, or benchmark dates.

**Forbidden patterns:**
- ❌ "2024", "2025", "2026" (any year reference)
- ❌ "Latest Llama 3.3", "Current RTX 4090 benchmark", "As of March 2026"
- ❌ "Best models in 2026", "Top-performing GPU", "current state-of-the-art"
- ❌ Specific model names: "Claude 3.5 Sonnet", "GPT-4o", "Llama 3.1 70B"
- ❌ Specific hardware: "RTX 4090", "M3 Max", "H100"
- ❌ Benchmark numbers: "150 tokens/sec", "8K context window"

**Allowed patterns:**
- ✅ "How LLMs work" (no year)
- ✅ "Understanding token probability" (concept)
- ✅ "Common hallucination types" (timeless patterns)
- ✅ "Fine-tuning fundamentals" (methodology)
- ✅ "Comparing approaches to RAG" (architectural comparison without winners)
- ✅ Generic hardware categories: "GPU", "consumer laptop", "enterprise server" (no model names)

**Internal links:** Link to semi_annual/annual articles for specific recommendations. Example:
> "For current GPU recommendations, see [Best GPUs for Local LLMs 2026](/local-llms/best-gpus-local-llm)."

#### Semi-Annual Articles

**Audience expectation:** This content will be outdated in 6–12 months. It makes specific product/hardware recommendations or ranks current options.

**Required:**
- ✅ **Year in title or seoTitle** — e.g., "Best Open-Source LLMs 2026", "RTX 4090 Performance 2026"
- ✅ **`next_refresh_due` field** — ISO date, 6 months from publishDate
- ✅ **`current_models_mentioned` array** — list of specific model names included in content (helps with refresh reminders)
- ✅ **`current_hardware_mentioned` array** — list of specific hardware names included in content

**Allowed patterns:**
- ✅ "Llama 3.2 8B outperforms Qwen 2.5 7B by 12% on MMLU"
- ✅ "RTX 4090 (2024 release) vs RTX 5090 (2026)"
- ✅ "As of April 2026, here are the best open-source LLMs:"
- ✅ "Best practices for deploying Claude 3.5 Sonnet in production"

**Update process:** Set a calendar reminder for `next_refresh_due`. At that date:
1. Update model versions (e.g., Llama 3.2 → 3.3)
2. Refresh benchmarks with new numbers
3. Check if rankings have changed
4. Update `next_refresh_due` to 6 months later
5. Update `publishDate` and/or `dateModified` to reflect refresh

#### Annual Articles

**Audience expectation:** This content is time-bound to a specific year and will be archived/removed when that year passes.

**Required:**
- ❌ **No year in slug/URL** — per [Rule 47](#rule-47-never-put-a-year-or-any-other-date-in-a-urlslug-mandatory). Enforced at build time by `scripts/validate-freshness-tier.mjs` for any article published on/after 2026-09-05.
- ✅ **Year in title** — e.g., "2026 AI Model Releases Timeline"
- ✅ **`specific_year` field** — set to the year (e.g., 2026)
- ✅ **`archive_after` field** — optional ISO date after which article is moved to `/archive/`

**Allowed patterns:**
- ✅ "2026: The Year of Multimodal LLMs"
- ✅ "2026 GPU Price Index"
- ✅ "Comparing Q1 2026 Model Releases"
- ✅ "Annual benchmark report: 2026"

**Archival process:** After year X ends:
1. Archive the article to `/archive/2026-ai-model-releases/` (or remove from index)
2. Add internal link in current-year article pointing to archived version

### Enforcement

The build validator (`scripts/validate-freshness-tier.mjs`) runs at build time and enforces these rules:

- **All articles published >= 2026-04-21** must have `freshness_tier` set (build FAILS if missing)
- **Evergreen articles** are scanned for forbidden patterns (year refs, model names, hardware names); matches trigger build ERRORS
- **Semi-annual articles** must have year in title (build ERROR if missing)
- **Annual articles** must have `specific_year` set (build ERROR if missing); year belongs in the title, never the slug
- **No article slug, in any tier or cluster** may contain a year or a month — build ERROR for any article published on/after 2026-09-05 (pre-existing dated slugs are grandfathered as warnings; see Rule 47)

### Splitting Articles

**If your article has characteristics of multiple tiers, split it.**

**Example: "Laptop vs Desktop for Running LLMs"**
- Tier 1 (evergreen): "Understanding Thermal Constraints in Laptop vs Desktop Hardware"
- Tier 2 (semi_annual): "Best Laptops & Desktops for Running Llama 3.2 in 2026"

Write them as two separate articles, each with its own tier and URL.

---

**Last updated: April 20, 2026** | [Submit feedback](https://github.com/anthropics/promptquorum/issues)
