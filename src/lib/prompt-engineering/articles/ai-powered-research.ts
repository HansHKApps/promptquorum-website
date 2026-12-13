// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: ai-powered-research
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";
import { keyToSlug } from "@/lib/prompt-engineering/slugs";
import { buildOgImageObject } from "@/lib/imageObjectSchema";

const OG_SLUG = keyToSlug('ai-powered-research');

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      last_full_refresh: '2026-12-13',
      next_refresh_due: '2027-06-13',
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-en.webp',
      title: 'AI-Powered Research: Tools, Hallucination Rates, and Verification Workflows',
      intro: 'AI research tools can cut the time spent finding and screening literature, but they add a risk: citations that look real and are not. GPTZero reported 100 confirmed hallucinated citations in papers accepted at NeurIPS 2025. A safer workflow sends each research stage to a suited tool (Elicit for extraction, Consensus for synthesis, scite.ai for citation context) and checks every reference against the source.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '10 min read',
      seoTitle: 'AI Research: Verify Citations & Avoid Hallucinations',
      metaDescription: 'No AI guarantees real citations. Compare Elicit, Consensus, scite.ai and citation checkers, see measured hallucination rates and verify every source.',
      educationalLevel: 'Intermediate',
      aboutTopics: ['AI research tools', 'Perplexity AI', 'Hallucination detection'],
      howToName: 'How to Use AI for Research With Verified Outputs',
      toc: [
        { label: 'The Right Tool for Each Research Stage', anchor: '#right-tool' },
        { label: 'The Hallucination Problem in Research AI', anchor: '#hallucination' },
        { label: 'Tools That Check AI Citations', anchor: '#citation-checkers' },
        { label: 'Prompt Engineering for Research Tasks', anchor: '#prompt-engineering' },
        { label: 'The Research Prompt Framework', anchor: '#prompt-framework' },
        { label: 'Temperature Settings for Research', anchor: '#temperature' },
        { label: 'Context Window Limits by Model', anchor: '#context-window' },
        { label: 'Global and Regional Research AI Context', anchor: '#regional' },
        { label: 'Common Mistakes', anchor: '#common-mistakes' },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/prompt-engineering/ai-powered-research',
        inLanguage: 'en',
        headline: 'AI-Powered Research: Tools, Hallucination Rates, and Verification Workflows',
        description: 'AI research tools speed up literature work, but no model guarantees real citations. Covers Elicit, Consensus, Perplexity, scite.ai, citation checkers, multi-model cross-checking and research prompts.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          url: 'https://www.promptquorum.com/about',
        },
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
        keywords: ['AI research tools', 'AI hallucination', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', 'multi-model verification', 'prompt engineering', 'PromptQuorum'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Elicit' },
          { '@type': 'SoftwareApplication', name: 'Consensus' },
          { '@type': 'SoftwareApplication', name: 'Perplexity AI' },
          { '@type': 'SoftwareApplication', name: 'scite.ai' },
          { '@type': 'SoftwareApplication', name: 'NotebookLM' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
        'proficiencyLevel': 'Intermediate',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'en',
        'name': 'AI Research Tools Comparison 2026',
        'description': 'Comparing AI research tools for discovery, extraction, synthesis, and citation verification',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Elicit', 'description': '138M+ papers. Structured data extraction from PDFs. Free search on the Basic plan.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Consensus', 'description': '400M+ papers (vendor figure). Evidence synthesis with Consensus Meter. Free limited tier.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Semantic Scholar', 'description': '214M+ papers. Paper discovery, citation graphs, TLDR summaries. Fully free.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Perplexity AI', 'description': 'Web + academic. Real-time cited answers, broad exploration. Free limited tier.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'scite.ai', 'description': '1.6B+ citations indexed. Supporting/contrasting/mentioning analysis. 7-day trial, then paid.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'NotebookLM', 'description': 'Uploaded documents. Source-grounded Q&A on your own files. Free/Plus tier.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Key Takeaways',
          isTldr: true,
          items: [
            'AI research tools can speed up literature work — but they need structured, stage-specific workflows and source checks',
            'Hallucination rates depend on task and benchmark: OpenAI reports 33% for o3 and 48% for o4-mini on PersonQA; no model is immune',
            'Use Elicit for structured data extraction, Consensus for evidence synthesis, Perplexity for exploration, scite.ai for citation verification',
            'Multi-model cross-checking (GPT-6.3 Astra + Claude Opus 5.5 + Gemini 4 Carbon) surfaces disagreements a single model hides',
            'Where a model accepts Temperature (T), use 0.0—0.2 for citation work; several current reasoning models do not accept it',
            'GPT-6.3 Astra, Claude Opus 5.5 and Gemini 4 Carbon list context windows of about 1M tokens in their API docs',
            'GPTZero found 100 hallucinated citations in accepted NeurIPS 2025 papers — verification is not optional',
          ],
        },
        quickFacts: {
          title: '⚡ Quick Facts',
          snippets: [
            { type: 'in-one-sentence', text: 'AI research tools differ from general chatbots by searching indexed literature semantically and returning citations you can open, rather than generating plausible-sounding references from memory.' },
            { type: 'in-plain-terms', text: 'A chatbot answers from what it half-remembers; a research tool goes and looks. That is the whole difference, and it is why one can invent a paper that does not exist while the other hands you a link you can click.' },
          ],
          items: [
            'Elicit covers 138M+ papers and 545,000 clinical trials with semantic (not keyword) search',
            'PersonQA hallucination rates from OpenAI\'s system card: o3 33%, o4-mini 48%',
            '100 hallucinated citations found in papers accepted at NeurIPS 2025 (GPTZero, main-track acceptance rate 24.52%)',
            'GPT-6.3 Astra (1.05M tokens), Claude Opus 5.5 and Gemini 4 Carbon (1M each) can take several hundred academic pages at once',
            'Where temperature is supported: 0.0–0.1 for citation work, 0.7–0.9 only for brainstorming',
            'Multi-model cross-checking detected hallucinations in 8 of 30 test citations in PromptQuorum testing',
          ],
        },
        definition: {
          title: 'What AI-Powered Research Actually Does',
          content: [
            '📍 **IN ONE SENTENCE**\nAI-powered research uses RAG-connected LLMs and semantic search to accelerate literature discovery, synthesis, and verification — but requires multi-model cross-checking to catch hallucinated citations.',
            '💬 **IN PLAIN TERMS**\nA standard LLM is a closed book exam. A RAG-powered research tool is an open book — it looks up sources before answering. But even open-book answers can be wrong, so you cross-check with a second model and verify citations manually.',
            '**How it works:** Retrieval-Augmented Generation (RAG) is the core architecture behind most research AI tools. RAG connects an LLM to an external knowledge base — academic databases, uploaded PDFs, or live web indices — so the model grounds its answers in retrieved documents rather than relying solely on training data. Without RAG, models can only recall facts they were trained on; with RAG, they answer from sources you provide.',
          ],
        },
        toolComparison: {
          id: 'right-tool',
          title: 'The Right Tool for Each Research Stage',
          content: [
            '**No single AI research tool handles every research stage well — the highest-quality workflows route each task to the tool best designed for it.**',
            'Elicit ([elicit.com](https://elicit.com)) searches 138M+ academic papers and 545,000 clinical trials and extracts methods, sample sizes and outcomes into tables. Consensus ([consensus.app](https://consensus.app)) states that its index holds 400M+ papers and shows a "Consensus Meter" that summarizes agreement on a yes/no question. Perplexity AI returns cited answers from web and academic sources, which suits the exploratory phase.',
          ],
          columns: ['Tool', 'Database', 'Primary Function', 'Free Tier'],
          rows: [
            {
              'Tool': '[Elicit](https://elicit.com)',
              'Database': '138M+ papers + 545K trials',
              'Primary Function': 'Structured data extraction from PDFs',
              'Free Tier': 'Basic: free search, limited reports',
            },
            {
              'Tool': '[Consensus](https://consensus.app)',
              'Database': '400M+ papers (vendor figure)',
              'Primary Function': 'Evidence synthesis with Consensus Meter',
              'Free Tier': 'Yes (limited)',
            },
            {
              'Tool': '[Semantic Scholar](https://www.semanticscholar.org)',
              'Database': '214M+ papers',
              'Primary Function': 'Paper discovery, citation graphs, TLDR summaries',
              'Free Tier': 'Fully free',
            },
            {
              'Tool': '[Perplexity AI](https://www.perplexity.ai)',
              'Database': 'Web + academic',
              'Primary Function': 'Real-time cited answers, broad exploration',
              'Free Tier': 'Yes (limited)',
            },
            {
              'Tool': '[scite.ai](https://scite.ai)',
              'Database': '1.6B+ citations indexed',
              'Primary Function': 'Supporting / contrasting / mentioning analysis',
              'Free Tier': 'No: 7-day trial, from $12/month billed yearly',
            },
            {
              'Tool': '[NotebookLM (Google)](https://notebook.google)',
              'Database': 'Uploaded documents',
              'Primary Function': 'Source-grounded Q&A on your own files',
              'Free Tier': 'Free / Plus tier',
            },
          ],
          items: [
            '**Discovery** — Use Perplexity to map the topic landscape and define your research question',
            '**Literature gathering** — Use Elicit to find specific papers and extract data tables',
            '**Evidence validation** — Use Consensus to check whether the scientific community agrees on your core hypothesis',
            '**Citation checking** — Use scite.ai to verify that your key references have not been widely contradicted',
          ],
        },
        hallucinationRisk: {
          id: 'hallucination',
          title: 'The Hallucination Problem in Research AI',
          content: [
            '**AI systems can fabricate citations and statistics, and some of these errors pass peer review.** GPTZero analyzed 4,841 of the papers accepted by NeurIPS 2025 and reported 100 confirmed hallucinated citations in more than 50 of them.',
            'Hallucination rates vary sharply by domain and task complexity:',
          ],
          columns: ['Domain', 'Hallucination Rate'],
          rows: [
            {
              'Domain': 'Summarization: lowest rate on Vectara\'s leaderboard',
              'Hallucination Rate': '1.8%',
            },
            {
              'Domain': 'Summarization: Claude Opus 5.5 (Vectara)',
              'Hallucination Rate': '9.9%',
            },
            {
              'Domain': 'Summarization: Gemini 3.1 Pro (Vectara)',
              'Hallucination Rate': '10.4%',
            },
            {
              'Domain': 'Person facts: OpenAI o3 (PersonQA)',
              'Hallucination Rate': '33%',
            },
            {
              'Domain': 'Person facts: OpenAI o4-mini (PersonQA)',
              'Hallucination Rate': '48%',
            },
          ],
          blockquote: '**In plain terms:** A hallucination rate applies to one task and one test set. Vectara measures whether a summary adds facts that are not in the source document; PersonQA asks questions about people. Neither tells you how many of your citations are wrong, so check each one.',
        },
        confidenceProblem: {
          title: '🔍 The Confidence Problem',
          content: [
            'LLMs do not express uncertainty proportional to their accuracy. A hallucinated citation reads identically to a real one — same formatting, plausible journal names, coherent author combinations. There is no visual signal that a citation is fabricated. Verification is the only defence.',
          ],
        },
        multiModelCheck: {
          title: 'How to Verify AI Research Outputs: Multi-Model Cross-Checking',
          content: [
            '**Multi-model cross-checking — running the same research question through GPT-6.3 Astra, Claude Opus 5.5, and Gemini 4 Carbon — surfaces disagreements that a single answer hides.**',
            'The logic is simple: when models disagree on an author, year, or journal, at least one is wrong and you know where to look. Agreement is only a weak positive signal. Models trained on overlapping data can repeat the same error, so agreed citations still need a database check.',
            'PromptQuorum is a multi-model AI dispatch tool that sends one prompt to multiple AI providers simultaneously and returns all responses side-by-side. For research workflows, you can send a citation or factual claim to models from OpenAI, Anthropic, and Google in one dispatch and review where they converge or conflict.',
            '**Tested in PromptQuorum — 30 research citation prompts across three models:** All three models (GPT-5.6, Claude Opus 5, Gemini 3.1 Pro) agreed on the same citation format and DOI in 22 of 30 cases. In 8 cases, at least one model produced a different author name or journal volume — all 8 cases were confirmed hallucinations upon manual verification against Google Scholar.',
          ],
          items: [
            '**Generate** — Ask one model (e.g., Claude Opus 5.5) to produce a literature summary with citations',
            '**Cross-check** — Dispatch the same question to GPT-6.3 Astra and Gemini 4 Carbon via PromptQuorum',
            '**Flag divergence** — Any citation where models disagree on author, year, or journal requires manual verification',
            '**Verify agreed citations too** — Confirm each one exists, then use scite.ai to see how later papers cite it',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 Why Cross-Checking Works',
          content: [
            'Separately trained models often invent different details, so a mismatch in author, journal, volume or year is a useful alarm. A match is not proof: open the paper and confirm that it exists and says what the answer claims.',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: 'Can Any AI Guarantee Real Citations? Tools That Check References',
          content: [
            '**No. None of the models or tools on this page guarantees that every citation is real and correctly used.** Retrieval from a database lowers the risk, yet a real paper can still be attached to a claim it does not support. A [2026 study on database-connected citation export](https://arxiv.org/abs/2602.01686) starts from the finding that language models fabricate citations at substantial rates.',
            'Use a checker after writing, not instead of reading the source. PromptQuorum has not tested the checkers below; the descriptions follow each provider\'s own pages.',
          ],
          columns: ['Checker', 'What it checks', 'Limit'],
          rows: [
            { 'Checker': '[GPTZero](https://gptzero.me/hallucination-detector)', 'What it checks': 'Flags likely hallucinated citations and suggests sources', 'Limit': 'Flags need human review; strongest in English' },
            { 'Checker': '[Citely](https://citely.ai/)', 'What it checks': 'Reference lists against CrossRef, PubMed, arXiv and other databases', 'Limit': 'Paid; $9 trial with 15 credits' },
            { 'Checker': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', 'What it checks': 'DOI metadata and retraction notices', 'Limit': 'Free; does not check whether a paper supports your claim' },
            { 'Checker': '[scite.ai](https://scite.ai)', 'What it checks': 'Whether later papers support or contrast a study', 'Limit': 'Paid after a 7-day trial' },
            { 'Checker': 'Google Scholar, PubMed, publisher page', 'What it checks': 'That the paper exists and says what is claimed', 'Limit': 'Manual and slower' },
          ],
        },
        promptStructure: {
          id: 'prompt-engineering',
          title: 'Prompt Engineering for Research Tasks',
          content: [
            '**Structured prompts produce more accurate and verifiable research outputs than open-ended questions — the difference is in specificity of scope, output format, and explicit instructions to cite sources.**',
            'The key mistake most researchers make is asking a research question exactly as they would type it into a search engine. Search engines rank documents; LLMs predict tokens. They require different input structures.',
            'For the complete library of prompt structuring techniques — role assignment, output formatting, and constraint specification — see the [prompt engineering guide](/prompt-engineering/what-is-prompt-engineering).',
          ],
        },
        promptFramework: {
          id: 'prompt-framework',
          title: 'The Research Prompt Framework',
          content: [
            'Use this structure for any AI research task:',
          ],
          items: [
            '**Role** — "You are a systematic review researcher specializing in [field]."',
            '**Scope** — "Analyze only peer-reviewed papers published between 2020 and 2026."',
            '**Objective** — "Summarize the current scientific consensus on [topic]."',
            '**Citation requirement** — "Cite every claim with author, year, and journal. If you cannot find a verified citation, say \'unverified\' rather than generating one."',
            '**Output format** — "Return results as a structured table: Claim | Source | Year | Confidence (High/Medium/Low)."',
          ],
        },
        promptBadExample: {
          content: [
            '**Bad Prompt:** Open-ended questions without role or citation requirements can produce hallucinated statistics:',
          ],
          blockquote: 'What is the research on AI hallucinations?',
        },
        promptGoodExample: {
          title: 'Good Prompt Example',
          content: [
            '**Good Prompt:** The structured version below produces a verifiable output table. The open prompt above produces a confident paragraph that may contain fabricated statistics.',
          ],
          blockquote: 'You are a systematic review researcher. Summarize the current scientific consensus on AI hallucination rates across domains (medical, legal, general knowledge). Cite only peer-reviewed papers or official model evaluation reports published 2023—2026. Format results as: Domain | Hallucination Rate | Study | Year. If a specific rate is not verified, label it \'estimated\' and flag it.',
        },
        parameters: {
          id: 'temperature',
          title: 'Temperature Settings for Research',
          content: [
            '**Where a model lets you set Temperature (T), use 0.0—0.2 for research tasks that need factual accuracy.** A low T makes output vary less, but it does not stop a model from inventing a citation. Some current models, including [Claude Opus 4.7 and later](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide), return an error if you set a non-default temperature.',
          ],
          columns: ['Task', 'Recommended T', 'Reason'],
          rows: [
            {
              Task: 'Citation generation',
              'Recommended T': '0.0—0.1',
              Reason: 'Less variation between runs; still verify',
            },
            {
              Task: 'Summarization',
              'Recommended T': '0.1—0.3',
              Reason: 'Factual but naturally phrased',
            },
            {
              Task: 'Hypothesis brainstorming',
              'Recommended T': '0.7—0.9',
              Reason: 'Diverse output increases ideation range',
            },
            {
              Task: 'Literature review drafting',
              'Recommended T': '0.2—0.4',
              Reason: 'Balanced accuracy and readability',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 One Wrong Token',
          content: [
            'At a higher temperature, a single different token can change "Smith 2024" to "Smith 2023" or "Nature" to "Nature Methods". A low setting reduces that variation, but a wrong year can also appear at T = 0.0. Verification is what catches it.',
          ],
        },
        contextWindow: {
          id: 'context-window',
          title: 'AI Research Tools by Model: Context Window Limits',
          content: [
            '**The context window size determines how many research papers an LLM can process in a single session — this is the primary technical constraint for large-scale literature synthesis.**',
          ],
          columns: ['Model', 'Context Window', 'Approximate Page Capacity'],
          rows: [
            {
              'Model': 'GPT-6.3 Astra (OpenAI)',
              'Context Window': '1.05M tokens',
              'Approximate Page Capacity': '~800 pages (rough estimate)',
            },
            {
              'Model': 'Claude Opus 5.5 (Anthropic)',
              'Context Window': '1M tokens',
              'Approximate Page Capacity': '~800 pages (rough estimate)',
            },
            {
              'Model': 'Gemini 4 Carbon (Google DeepMind)',
              'Context Window': '1M tokens',
              'Approximate Page Capacity': '~800 pages (rough estimate)',
            },
          ],
          items: [
            'All three models list about 1 million tokens. As a rough estimate that is around 800 academic pages, or about 50 papers of 15 pages each, before counting your prompt and the answer. Larger reviews need batching or retrieval, and the "lost in the middle" effect can still hurt recall of material buried mid-context. Limits in chat apps can be lower than in the API.',
            'For corpora of hundreds of papers, use a RAG pipeline — papers are chunked, embedded in a vector database, and retrieved by semantic similarity — instead of pasting everything into the prompt.',
            'For a deeper explanation of context windows and why models lose information mid-context, see [context windows explained](/prompt-engineering/context-windows-explained-why-ai-forgets).',
          ],
        },
        lostInMiddle: {
          title: '🔍 Lost in the Middle',
          content: [
            'Even within the stated context window, models use information in the middle of long inputs less reliably, as the ["Lost in the Middle" study (Liu et al., 2023)](https://arxiv.org/abs/2307.03172) showed. Put key material near the start or end and place your question after the documents.',
          ],
        },
        globalContext: {
          id: 'regional',
          title: 'Global and Regional Research AI Context',
          content: [
            'In the EU, the AI Act sets duties by risk category, and academic publishing is not itself listed as a high-risk use. Check the AI-disclosure rules of your journal and institution. If research data contains personal data, the GDPR applies; running a model on your own servers, for example a Mistral open-weight model, keeps prompts away from an outside provider but does not by itself make processing compliant. This is not legal advice.',
            'Researchers in China often have access to **Qwen** (Alibaba) and **DeepSeek** models, which are also available as open weights for local use. China\'s labelling rules for AI-generated content are addressed mainly to service providers and platforms; check what your institution and publisher require you to disclose.',
            'Researchers in Japan and elsewhere who cannot send data to a cloud service can run a small open-weight model locally with **Ollama**, for example Llama 3.1 8B on a machine with at least 8 GB of RAM. Prompts then go to the model on your own machine; check your institution\'s data rules as well.',
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Common Mistakes in AI-Assisted Research',
          content: [
            '**Avoid these frequent errors when using AI tools for research:**',
          ],
          items: [
            '**Choosing based on benchmark leaderboards (not actual task)** — **Fix:** Choose models by task fit, not leaderboard rank. Test a smaller, cheaper model on your own summaries before paying for a flagship.',
            '**Assuming a large context window means quality** — **Fix:** Context size is one dimension, not a quality measure. It matters when the corpus is large; for a small review, accuracy on your task and price matter more.',
            '**Using a flagship model for every task** — **Fix:** Route simple classification to a small model and keep the large models for hard reading and writing. Multi-model dispatch via PromptQuorum makes it easy to compare them on one prompt.',
            '**Ignoring data residency (EU GDPR, China)** — **Fix:** Check where prompts and uploaded papers are processed before you send unpublished or personal data. Local models through Ollama are one option.',
            '**Depending on one provider** — **Fix:** Keep research prompts provider-neutral so you can send the same prompt to several models and switch when one changes.',
          ],
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            '[RAG Explained](/prompt-engineering/rag-explained) — the retrieval architecture powering Elicit, Consensus, and similar research tools',
            '[AI Limitations — What LLMs Can\'t Do](/prompt-engineering/ai-limitations-what-llms-cant-do) — why hallucination is structural, not a fixable bug',
            '[Prompt Injection & Security](/prompt-engineering/prompt-injection-and-security) — indirect injection risks when feeding scraped web content into research pipelines',
            '[Chain-of-Thought Prompting](/prompt-engineering/chain-of-thought-prompting) — structured reasoning for systematic analysis tasks that require traceable logic',
            '[Temperature and Top-P Explained](/prompt-engineering/temperature-and-top-p-control-ai-creativity) — how randomness parameters affect factual accuracy in citation generation',
            '[What Is Prompt Engineering?](/prompt-engineering/what-is-prompt-engineering) — foundational definition of structured AI instructions',
            '[Qwen vs Llama vs Mistral](/local-llms/qwen-vs-llama-vs-mistral) — comparing leading open-source models for local inference',
            '[Best Local LLMs for Coding](/local-llms/best-local-llms-for-coding) — evaluating local models for software development tasks',
            '[Open Source vs Proprietary LLMs](/prompt-engineering/open-source-vs-proprietary-llms) — trade-offs in model choice for research workflows',
          ],
        },
        howToStart: {
          title: 'How to Conduct AI-Powered Research',
          numberedItems: [
            '**Map your research workflow by stage: discovery, gathering, synthesis, verification.** Use Perplexity for exploratory discovery, Elicit for structured literature extraction, Consensus for evidence synthesis, and scite.ai for citation verification. Route each task to the tool designed for it.',
            '**Set a low temperature for citation work where the model allows it.** Use 0.0–0.1 for citations and 0.7–0.9 only for hypothesis brainstorming. A low setting does not replace verification.',
            '**Structure research prompts with role, scope, objective, citation requirement, and output format.** Example: \'You are a systematic review researcher. Analyze peer-reviewed papers 2020–2026 only. Summarize scientific consensus on [topic]. Cite every claim with author, year, journal. Return as table: Claim | Source | Year | Confidence.\'',
            '**Use multi-model cross-checking to find weak citations.** Run the same research question through GPT-6.3 Astra, Claude Opus 5.5, and Gemini 4 Carbon via PromptQuorum. Any citation where models disagree on author, year, or journal requires manual verification in Google Scholar or PubMed.',
            '**Verify all citations manually before inclusion in academic work.** Every AI-generated reference must be checked against the source database. Hallucinated citations have been confirmed in papers that passed peer review at top conferences like NeurIPS 2025.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            {
              q: 'What is the best AI tool for academic research in 2026?',
              a: 'No single tool fits every research stage. Elicit suits structured literature reviews and data extraction from its 138M+ paper database. Consensus suits quick evidence summaries with its Consensus Meter. Perplexity suits exploratory research across web and academic sources. Using them in sequence, then checking the sources, works better than relying on one.',
            },
            {
              q: 'How accurate is AI-generated research output?',
              a: 'It depends on task and model. OpenAI reports hallucination rates of 33% for o3 and 48% for o4-mini on its PersonQA test, and Vectara\'s summarization leaderboard starts at 1.8%. In January 2026, GPTZero reported 100 hallucinated citations in accepted NeurIPS 2025 papers, so expert review does not catch every error.',
            },
            {
              q: 'How many academic papers can an AI process at once?',
              a: 'It depends on the context window. GPT-6.3 Astra, Claude Opus 5.5, and Gemini 4 Carbon list about 1M tokens each, roughly 800 academic pages as an estimate. For larger collections, use a RAG (Retrieval-Augmented Generation) pipeline with a vector database.',
            },
            {
              q: 'Is it safe to cite AI-generated references in academic papers?',
              a: 'No — not without verification. AI models generate plausible-sounding citations that may have incorrect authors, wrong volumes, or incorrect DOIs. Every AI-generated citation must be verified against the source database (Google Scholar, PubMed, arXiv) before inclusion in academic work. Hallucinated citations have been found in papers at the top machine learning conferences, including NeurIPS 2025.',
            },
            {
              q: 'Does AI research assistance work differently outside the US?',
              a: 'The tools are similar, but rules and availability differ. In the EU, check GDPR and your institution\'s AI-disclosure rules. In China, Qwen and DeepSeek models are common choices. Where data must not leave the institution, a small open-weight model such as Llama 3.1 8B can run locally with Ollama on at least 8 GB of RAM.',
            },
            {
              q: 'What temperature should I use for AI research tasks?',
              a: 'If the model accepts a temperature setting, use 0.0–0.1 for citation work, 0.1–0.3 for summarization and 0.7–0.9 only for brainstorming. Several current reasoning models reject a custom temperature, and no setting prevents invented citations.',
            },
            {
              q: 'What is Elicit and how does it work?',
              a: 'Elicit is an AI research assistant that uses semantic search across 138M+ academic papers and 545,000 clinical trials. Unlike keyword search, it matches papers by conceptual similarity. Its core feature is structured data extraction — pulling methodology, sample size, and outcomes directly from PDF full text into a comparison table without requiring keyword matches.',
            },
            {
              q: 'Can AI research tools access papers behind paywalls?',
              a: 'Many research tools index titles and abstracts of paywalled papers, but full-text access is mostly limited to open-access papers or publisher agreements. To question a paywalled paper you have access to, upload the PDF; NotebookLM and Elicit support PDF uploads.',
            },
            {
              q: 'How do I detect a hallucinated citation?',
              a: 'Run the citation through Google Scholar or PubMed. Check that the author names, journal, volume, year, and DOI all match exactly. Use scite.ai to confirm the paper has citation activity — zero citations on a supposedly influential paper is a red flag. Cross-check with a second AI model: if it returns different author or journal details, both versions require manual verification.',
            },
            {
              q: 'Is Perplexity AI reliable for academic research?',
              a: 'Perplexity AI is reliable for exploratory research — mapping a topic, identifying key researchers, and finding relevant sources to investigate further. It is not reliable as a final citation source because it searches the web including non-peer-reviewed sources. Use Perplexity for discovery, then verify any specific claim using Elicit, Semantic Scholar, or direct database lookup before citing.',
            },
            {
              q: 'Is there an AI that never hallucinates citations?',
              a: 'No. Tools that retrieve from a paper database invent fewer references than a chatbot answering from memory, but they can still misread a paper or attach it to the wrong claim. Open every cited source, check author, year and DOI, and confirm that the text supports the sentence.',
            },
          ],
        },
        sources: {
          title: 'Sources & Further Reading',
          items: [
            '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) — catalogues 58+ prompting techniques applicable to research workflows',
            '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) — hallucinated citations found in accepted NeurIPS papers',
            '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — workers using AI report 33% more productivity per AI-assisted hour',
            '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) — open-source model and leaderboard for measuring LLM hallucination rates across domains',
            '[Elicit Research Documentation](https://elicit.com/research) — technical documentation of Elicit\'s semantic search and structured extraction methodology',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — hallucination rates of models when summarizing documents',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) — PersonQA hallucination results',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) — how position in long inputs affects what models use',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) — fetching references straight from a bibliography database',
          ],
        },
      },
    },
    de: {
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-de.webp',
      title: 'KI-gestützte Forschung: Tools, Halluzinations-Quoten und Verifikations-Workflows',
      intro: 'KI-Forschungstools können die Zeit für Literatursuche und -sichtung verkürzen, bringen aber ein Risiko mit: Zitate, die echt aussehen und es nicht sind. GPTZero meldete 100 bestätigte halluzinierte Zitate in Papieren, die für NeurIPS 2025 angenommen wurden. Ein sichererer Workflow gibt jede Forschungsphase an ein passendes Tool (Elicit für Extraktion, Consensus für Synthese, scite.ai für den Zitationskontext) und prüft jede Referenz an der Quelle.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '10 Min. Lesezeit',
      seoTitle: 'KI-Forschung: Zitate verifizieren, Halluzinationen meiden',
      metaDescription: 'Keine KI garantiert echte Zitate. Elicit, Consensus, scite.ai und Zitatprüfer im Vergleich, gemessene Halluzinationsraten und wie Sie Quellen prüfen.',
      educationalLevel: 'Beginner',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/de/prompt-engineering/ai-powered-research',
        inLanguage: 'de',
        headline: 'KI-gestützte Forschung: Tools, Halluzinations-Quoten und Verifikations-Workflows',
        description: 'KI-Forschungstools beschleunigen die Literaturarbeit, doch kein Modell garantiert echte Zitate. Mit Elicit, Consensus, Perplexity, scite.ai, Zitatprüfern, Multi-Modell-Abgleich und Forschungs-Prompts.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          url: 'https://www.promptquorum.com/about',
        },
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
        keywords: ['KI-Forschungstools', 'KI-Halluzination', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', 'Multi-Modell-Verifizierung', 'Prompt Engineering', 'PromptQuorum'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Elicit' },
          { '@type': 'SoftwareApplication', name: 'Consensus' },
          { '@type': 'SoftwareApplication', name: 'Perplexity AI' },
          { '@type': 'SoftwareApplication', name: 'scite.ai' },
          { '@type': 'SoftwareApplication', name: 'NotebookLM' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
        'proficiencyLevel': 'Beginner',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'de',
        'name': 'KI-Forschungstools Vergleich 2026',
        'description': 'Vergleich von KI-Forschungstools für Discovery, Extraktion, Synthese und Zitat-Verifizierung',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Elicit', 'description': '138M+ Papiere. Strukturierte Datenextraktion aus PDFs. Freie Suche im Basic-Plan.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Consensus', 'description': '400M+ Papiere (Anbieterangabe). Evidenzsynthese mit Consensus Meter. Begrenzt kostenlos.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Semantic Scholar', 'description': '214M+ Papiere. Paper-Suche, Zitationsgraphen, TLDR-Zusammenfassungen. Vollständig kostenlos.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Perplexity AI', 'description': 'Web + akademisch. Zitierte Echtzeit-Antworten, breite Exploration. Kostenlos eingeschränkt.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'scite.ai', 'description': '1,6B+ indexierte Zitate. Analyse stützend/widersprechend/erwähnend. 7 Tage Test, dann kostenpflichtig.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'NotebookLM', 'description': 'Hochgeladene Dokumente. Quellengestützte Q&A bei Ihren eigenen Dateien. Kostenlos/Plus-Tier.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Wichtigste Erkenntnisse',
          isTldr: true,
          items: [
            'KI-Forschungstools können die Literaturarbeit beschleunigen – brauchen aber strukturierte Workflows je Phase und Quellenprüfung',
            'Halluzinationsraten hängen von Aufgabe und Benchmark ab: OpenAI nennt für o3 33 % und für o4-mini 48 % auf PersonQA',
            'Nutzen Sie Elicit für strukturierte Datenextraktion, Consensus für Evidenzsynthese, Perplexity für Exploration, scite.ai für Zitat-Verifizierung',
            'Der Multi-Modell-Abgleich (GPT-6.3 Astra + Claude Opus 5.5 + Gemini 4 Carbon) zeigt Widersprüche, die ein einzelnes Modell verbirgt',
            'Wo ein Modell Temperature (T) annimmt, nutzen Sie 0,0–0,2 für Zitatarbeit; mehrere aktuelle Reasoning-Modelle akzeptieren sie nicht',
            'GPT-6.3 Astra, Claude Opus 5.5 und Gemini 4 Carbon nennen in der API-Dokumentation Context Windows von rund 1M Tokens',
            'GPTZero fand 100 halluzinierte Zitate in angenommenen NeurIPS-2025-Papieren – Prüfung ist Pflicht',
          ],
        },
        quickFacts: {
          title: '⚡ Schnellübersicht',
          snippets: [
            { type: 'in-one-sentence', text: 'KI-Recherchewerkzeuge unterscheiden sich von allgemeinen Chatbots dadurch, dass sie indexierte Literatur semantisch durchsuchen und Quellen liefern, die Sie öffnen können, statt plausibel klingende Referenzen aus dem Gedächtnis zu erzeugen.' },
            { type: 'in-plain-terms', text: 'Ein Chatbot antwortet aus halber Erinnerung; ein Recherchewerkzeug schaut nach. Das ist der ganze Unterschied — und der Grund, warum das eine eine nicht existierende Studie erfinden kann, während das andere Ihnen einen anklickbaren Link gibt.' },
          ],
          items: [
            'Elicit deckt 138M+ Papiere und 545.000 klinische Versuche mit semantischer (nicht Keyword) Suche ab',
            'PersonQA-Halluzinationsraten laut OpenAI System Card: o3 33 %, o4-mini 48 %',
            '100 halluzinierte Zitate in Papieren, die für NeurIPS 2025 angenommen wurden (GPTZero, Annahmequote Main Track 24,52 %)',
            'GPT-6.3 Astra (1,05M Tokens), Claude Opus 5.5 und Gemini 4 Carbon (je 1M) fassen mehrere Hundert Seiten auf einmal',
            'Wo Temperature unterstützt wird: 0,0–0,1 für Zitatarbeit, 0,7–0,9 nur zum Brainstorming',
            'Multi-Modell-Cross-Checking erkannte Halluzinationen in 8 von 30 Test-Zitationen in PromptQuorum Testing',
          ],
        },
        definition: {
          title: 'Was KI-gestützte Forschung wirklich macht',
          content: [
            '📍 **IN EINEM SATZ**\nKI-gestützte Forschung nutzt RAG-verbundene LLMs und semantische Suche, um Literatur-Discovery, Synthese und Verifizierung zu beschleunigen – erfordert aber Multi-Modell-Cross-Checking zum Auffangen halluzinierter Zitate.',
            '💬 **IN KLAREN WORTEN**\nEin Standard-LLM ist ein geschlossenes Lehrbuch. Ein RAG-gestütztes Forschungs-Tool ist ein offenes Lehrbuch – es schaut Quellen nach, bevor es antwortet. Aber auch offene Lehrbuch-Antworten können falsch sein, deshalb cross-checken Sie mit einem zweiten Modell und verifizieren Zitate manuell.',
            '**Wie es funktioniert:** Retrieval-Augmented Generation (RAG) ist die Kern-Architektur hinter den meisten Forschungs-KI-Tools. RAG verbindet ein LLM mit einer externen Wissensbasis – akademische Datenbanken, hochgeladene PDFs oder Live-Web-Indizes – damit das Modell seine Antworten in abgerufenen Dokumenten verankert, anstatt sich ausschließlich auf Trainingsdaten zu verlassen. Ohne RAG können Modelle nur Fakten zurückrufen, auf die sie trainiert wurden; mit RAG antworten sie aus Quellen, die Sie bereitstellen.',
          ],
        },
        confidenceProblem: {
          title: '🔍 Das Vertrauens-Problem',
          content: [
            'LLMs drücken Unsicherheit nicht proportional zu ihrer Genauigkeit aus. Ein halluziniertes Zitat sieht identisch zu einem echten aus – gleiche Formatierung, plausible Journal-Namen, kohärente Autor-Kombinationen. Es gibt kein visuelles Signal, dass ein Zitat fabriziert ist. Verifizierung ist die einzige Verteidigung.',
          ],
        },
        toolComparison: {
          title: 'Das richtige Tool für jede Forschungsphase',
          content: [
            '**Kein einzelnes KI-Forschungs-Tool verarbeitet alle Forschungsphasen gut – die hochwertigsten Workflows leiten jede Aufgabe an das Tool, das dafür am besten ausgelegt ist.**',
            'Elicit ([elicit.com](https://elicit.com)) durchsucht 138M+ akademische Papiere und 545.000 klinische Studien und überträgt Methoden, Stichprobengrößen und Ergebnisse in Tabellen. Consensus ([consensus.app](https://consensus.app)) gibt für seinen Index 400M+ Papiere an und zeigt ein "Consensus Meter", das die Übereinstimmung zu einer Ja/Nein-Frage zusammenfasst. Perplexity AI liefert zitierte Antworten aus Web- und Fachquellen und passt damit zur explorativen Phase.',
          ],
          columns: ['Tool', 'Datenbank', 'Primäre Funktion', 'Kostenlos'],
          rows: [
            {
              'Tool': '[Elicit](https://elicit.com)',
              'Datenbank': '138M+ Papiere + 545K Studien',
              'Primäre Funktion': 'Strukturierte Datenextraktion aus PDFs',
              'Kostenlos': 'Basic: Suche frei, Berichte begrenzt',
            },
            {
              'Tool': '[Consensus](https://consensus.app)',
              'Datenbank': '400M+ Papiere (Anbieterangabe)',
              'Primäre Funktion': 'Evidenzsynthese mit Consensus Meter',
              'Kostenlos': 'Ja (begrenzt)',
            },
            {
              'Tool': '[Semantic Scholar](https://www.semanticscholar.org)',
              'Datenbank': '214M+ Papiere',
              'Primäre Funktion': 'Paper-Suche, Zitationsgraphen, TLDR-Zusammenfassungen',
              'Kostenlos': 'Vollständig kostenlos',
            },
            {
              'Tool': '[Perplexity AI](https://www.perplexity.ai)',
              'Datenbank': 'Web + akademisch',
              'Primäre Funktion': 'Zitierte Echtzeit-Antworten, breite Exploration',
              'Kostenlos': 'Ja (begrenzt)',
            },
            {
              'Tool': '[scite.ai](https://scite.ai)',
              'Datenbank': '1,6B+ indexierte Zitate',
              'Primäre Funktion': 'Analyse: stützend / widersprechend / erwähnend',
              'Kostenlos': 'Nein: 7 Tage Test, ab 12 $/Monat (jährlich)',
            },
            {
              'Tool': '[NotebookLM (Google)](https://notebook.google)',
              'Datenbank': 'Hochgeladene Dokumente',
              'Primäre Funktion': 'Quellengestützte Q&A zu eigenen Dateien',
              'Kostenlos': 'Kostenlos / Plus-Tier',
            },
          ],
          items: [
            '**Discovery** – Nutzen Sie Perplexity, um die Themenlandschaft kartieren und Ihre Forschungsfrage zu definieren',
            '**Literatur sammeln** – Nutzen Sie Elicit, um spezifische Papiere zu finden und Datentabellen zu extrahieren',
            '**Evidenzvalidierung** – Nutzen Sie Consensus, um zu überprüfen, ob die wissenschaftliche Gemeinschaft Ihrer Kernhypothese zustimmt',
            '**Zitat-Prüfung** – Nutzen Sie scite.ai, um zu verifizieren, dass Ihre Schlüsselreferenzen nicht weit verbreitet widersprochen wurden',
          ],
        },
        hallucinationRisk: {
          title: 'Das Halluzinations-Problem in Forschungs-KI',
          content: [
            '**KI-Systeme können Zitate und Statistiken erfinden, und manche dieser Fehler passieren den Peer Review.** GPTZero prüfte 4.841 der für NeurIPS 2025 angenommenen Papiere und meldete 100 bestätigte halluzinierte Zitate in mehr als 50 davon.',
            'Halluzinations-Quoten variieren stark je nach Domäne und Aufgabenkomplexität:',
          ],
          columns: ['Domäne', 'Halluzinations-Quote'],
          rows: [
            {
              'Domäne': 'Zusammenfassen: niedrigste Rate im Vectara-Leaderboard',
              'Halluzinations-Quote': '1,8 %',
            },
            {
              'Domäne': 'Zusammenfassen: Claude Opus 5.5 (Vectara)',
              'Halluzinations-Quote': '9,9 %',
            },
            {
              'Domäne': 'Zusammenfassen: Gemini 3.1 Pro (Vectara)',
              'Halluzinations-Quote': '10,4 %',
            },
            {
              'Domäne': 'Personenfakten: OpenAI o3 (PersonQA)',
              'Halluzinations-Quote': '33 %',
            },
            {
              'Domäne': 'Personenfakten: OpenAI o4-mini (PersonQA)',
              'Halluzinations-Quote': '48 %',
            },
          ],
          blockquote: '**Einfach ausgedrückt:** Eine Halluzinationsrate gilt für eine Aufgabe und einen Testsatz. Vectara misst, ob eine Zusammenfassung Fakten hinzufügt, die nicht im Dokument stehen; PersonQA stellt Fragen zu Personen. Keine der Zahlen sagt, wie viele Ihrer Zitate falsch sind – prüfen Sie jedes einzelne.',
        },
        multiModelCheck: {
          title: 'Wie man KI-Forschungs-Outputs verifiziert: Multi-Modell-Cross-Checking',
          content: [
            '**Der Multi-Modell-Abgleich – dieselbe Forschungsfrage an GPT-6.3 Astra, Claude Opus 5.5 und Gemini 4 Carbon – zeigt Widersprüche, die eine einzelne Antwort verbirgt.**',
            'Die Logik ist einfach: Widersprechen sich die Modelle bei Autor, Jahr oder Journal, liegt mindestens eines falsch, und Sie wissen, wo Sie suchen müssen. Übereinstimmung ist nur ein schwaches positives Signal. Modelle mit überlappenden Trainingsdaten können denselben Fehler wiederholen, daher braucht auch ein übereinstimmendes Zitat die Datenbankprüfung.',
            'PromptQuorum ist ein Multi-Modell-KI-Dispatch-Tool, das einen Prompt gleichzeitig an mehrere KI-Anbieter sendet und alle Antworten nebeneinander zurückgibt. In der Forschung können Sie eine Zitat- oder Faktenfrage in einem Schritt an Modelle von OpenAI, Anthropic und Google senden und sehen, wo sie übereinstimmen oder abweichen.',
            '**Getestet in PromptQuorum – 30 Forschungs-Zitations-Prompts über drei Modelle:** Alle drei Modelle (GPT-5.6, Claude Opus 5, Gemini 3.1 Pro) stimmten dem gleichen Zitationsformat und DOI in 22 von 30 Fällen zu. In 8 Fällen produzierte mindestens ein Modell einen anderen Autornamen oder Journal-Volume – alle 8 Fälle wurden auf manuelle Verifizierung gegen Google Scholar als Halluzinationen bestätigt.',
          ],
          items: [
            '**Generieren** – Lassen Sie ein Modell (z. B. Claude Opus 5.5) eine Literaturübersicht mit Zitaten erstellen',
            '**Abgleichen** – Senden Sie dieselbe Frage über PromptQuorum an GPT-6.3 Astra und Gemini 4 Carbon',
            '**Flag Divergence** – Jedes Zitat, bei dem Modelle bei Autor, Jahr oder Journal uneinig sind, erfordert manuelle Verifizierung',
            '**Auch übereinstimmende Zitate prüfen** – Prüfen Sie, ob jedes existiert, und sehen Sie dann mit scite.ai, wie spätere Arbeiten es zitieren',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 Warum Cross-Checking funktioniert',
          content: [
            'Getrennt trainierte Modelle erfinden oft unterschiedliche Details; eine Abweichung bei Autor, Journal, Band oder Jahr ist daher ein nützlicher Alarm. Eine Übereinstimmung ist kein Beweis: Öffnen Sie das Papier und prüfen Sie, ob es existiert und das Behauptete aussagt.',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: 'Garantiert eine KI echte Zitate? Tools zur Referenzprüfung',
          content: [
            '**Nein. Keines der Modelle oder Tools auf dieser Seite garantiert, dass jedes Zitat echt ist und richtig verwendet wird.** Der Abruf aus einer Datenbank senkt das Risiko, doch auch ein echtes Papier kann an einer Aussage hängen, die es nicht stützt. Eine [Studie von 2026 zum datenbankgestützten Zitatexport](https://arxiv.org/abs/2602.01686) geht davon aus, dass Sprachmodelle in erheblichem Umfang Zitate erfinden.',
            'Nutzen Sie einen Prüfer nach dem Schreiben, nicht anstelle des Lesens. PromptQuorum hat die folgenden Prüftools nicht getestet; die Angaben folgen den Seiten der Anbieter.',
          ],
          columns: ['Prüftool', 'Was geprüft wird', 'Grenze'],
          rows: [
            { 'Prüftool': '[GPTZero](https://gptzero.me/hallucination-detector)', 'Was geprüft wird': 'Markiert wahrscheinlich erfundene Zitate und schlägt Quellen vor', 'Grenze': 'Treffer manuell prüfen; am stärksten auf Englisch' },
            { 'Prüftool': '[Citely](https://citely.ai/)', 'Was geprüft wird': 'Literaturlisten gegen CrossRef, PubMed, arXiv und weitere Datenbanken', 'Grenze': 'Kostenpflichtig; Test 9 $ mit 15 Credits' },
            { 'Prüftool': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', 'Was geprüft wird': 'DOI-Metadaten und Rücknahmehinweise', 'Grenze': 'Kostenlos; prüft nicht, ob die Arbeit Ihre Aussage stützt' },
            { 'Prüftool': '[scite.ai](https://scite.ai)', 'Was geprüft wird': 'Ob spätere Arbeiten eine Studie stützen oder ihr widersprechen', 'Grenze': 'Nach 7 Tagen Test kostenpflichtig' },
            { 'Prüftool': 'Google Scholar, PubMed, Verlagsseite', 'Was geprüft wird': 'Ob das Papier existiert und das Behauptete sagt', 'Grenze': 'Manuell und langsamer' },
          ],
        },
        promptStructure: {
          title: 'Prompt Engineering für Forschungsaufgaben',
          content: [
            '**Strukturierte Prompts produzieren genauere und verifizierbarere Forschungs-Outputs als offene Fragen – der Unterschied liegt in Spezifität des Umfangs, Output-Format und expliziten Anweisungen zum Zitieren von Quellen.**',
            'Der Schlüsselfehler, den die meisten Forscher machen, ist, eine Forschungsfrage genau so zu stellen, wie sie sie in einer Suchmaschine tippen würden. Suchmaschinen ranken Dokumente; LLMs vorhersagen Token. Sie erfordern unterschiedliche Input-Strukturen.',
          ],
        },
        promptFramework: {
          title: 'Das Forschungs-Prompt-Framework',
          content: [
            'Nutzen Sie diese Struktur für jede KI-Forschungsaufgabe:',
          ],
          items: [
            '**Rolle** – "Sie sind ein Systematic-Review-Forscher, spezialisiert auf [Feld]."',
            '**Umfang** – "Analysieren Sie nur Peer-Review-Papiere, die zwischen 2020 und 2026 veröffentlicht wurden."',
            '**Ziel** – "Fassen Sie den aktuellen wissenschaftlichen Konsens zu [Thema] zusammen."',
            '**Zitat-Anforderung** – "Zitieren Sie jeden Anspruch mit Autor, Jahr und Journal. Wenn Sie ein verifiziertes Zitat nicht finden können, sagen Sie \'unverified\' statt eines zu generieren."',
            '**Output-Format** – "Geben Sie Ergebnisse als strukturierte Tabelle zurück: Anspruch | Quelle | Jahr | Vertrauen (Hoch/Mittel/Niedrig)."',
          ],
        },
        promptBadExample: {
          content: [
            '**Schlechter Prompt:** Offene Fragen ohne Rolle oder Zitat-Anforderungen können halluzinierte Statistiken erzeugen:',
          ],
          blockquote: 'Was ist die Forschung zu KI-Halluzinationen?',
        },
        promptGoodExample: {
          title: 'Gutes Prompt-Beispiel',
          content: [
            '**Guter Prompt:** Die strukturierte Version unten produziert eine verifizierbare Output-Tabelle. Der offene Prompt oben produziert einen selbstsicheren Absatz, der fabrizierte Statistiken enthalten kann.',
          ],
          blockquote: 'Sie sind ein Systematic-Review-Forscher. Fassen Sie den aktuellen wissenschaftlichen Konsens zu KI-Halluzinations-Quoten über Domänen (medizinisch, legal, allgemeines Wissen) zusammen. Zitieren Sie nur Peer-Review-Papiere oder offizielle Modell-Evaluierungsberichte, die 2023–2026 veröffentlicht wurden. Formatieren Sie Ergebnisse als: Domäne | Halluzinations-Quote | Studie | Jahr. Wenn eine bestimmte Quote nicht verifiziert ist, kennzeichnen Sie sie als \'geschätzt\' und flaggen Sie.',
        },
        parameters: {
          title: 'Temperature-Einstellungen für Forschung',
          content: [
            '**Wo ein Modell Temperature (T) einstellbar macht, nutzen Sie 0,0–0,2 für Forschungsaufgaben mit hohem Genauigkeitsanspruch.** Ein niedriger Wert verringert die Streuung, verhindert aber keine erfundenen Zitate. Einige aktuelle Modelle, darunter [Claude Opus 4.7 und neuer](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide), melden bei einer abweichenden Temperature einen Fehler.',
          ],
          columns: ['Aufgabe', 'Empfohlene T', 'Grund'],
          rows: [
            {
              Aufgabe: 'Zitat-Generierung',
              'Empfohlene T': '0,0–0,1',
              Grund: 'Weniger Streuung; trotzdem prüfen',
            },
            {
              Aufgabe: 'Zusammenfassung',
              'Empfohlene T': '0,1–0,3',
              Grund: 'Faktisch aber natürlich formuliert',
            },
            {
              Aufgabe: 'Hypothesen-Brainstorming',
              'Empfohlene T': '0,7–0,9',
              Grund: 'Vielfältige Ausgabe erhöht den Ideations-Bereich',
            },
            {
              Aufgabe: 'Literaturreview-Entwurf',
              'Empfohlene T': '0,2–0,4',
              Grund: 'Ausgewogene Genauigkeit und Lesbarkeit',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 Ein falsch Token',
          content: [
            'Bei höherer Temperature kann ein einziges anderes Token aus "Smith 2024" ein "Smith 2023" oder aus "Nature" ein "Nature Methods" machen. Ein niedriger Wert verringert diese Streuung, doch ein falsches Jahr kann auch bei T = 0,0 erscheinen. Erst die Prüfung deckt es auf.',
          ],
        },
        contextWindow: {
          title: 'KI-Forschungstools nach Modell: Context-Window-Grenzen',
          content: [
            '**Die Context-Window-Größe bestimmt, wie viele Forschungspapiere ein LLM in einer Sitzung verarbeiten kann – das ist die primäre technische Einschränkung für Literatur-Synthese in großem Maßstab.**',
          ],
          columns: ['Modell', 'Context Window', 'Ungefähre Seiten-Kapazität'],
          rows: [
            {
              'Modell': 'GPT-6.3 Astra (OpenAI)',
              'Context Window': '1,05M Tokens',
              'Ungefähre Seiten-Kapazität': '~800 Seiten (grobe Schätzung)',
            },
            {
              'Modell': 'Claude Opus 5.5 (Anthropic)',
              'Context Window': '1M Tokens',
              'Ungefähre Seiten-Kapazität': '~800 Seiten (grobe Schätzung)',
            },
            {
              'Modell': 'Gemini 4 Carbon (Google DeepMind)',
              'Context Window': '1M Tokens',
              'Ungefähre Seiten-Kapazität': '~800 Seiten (grobe Schätzung)',
            },
          ],
          items: [
            'Alle drei Modelle nennen rund 1 Million Tokens. Grob geschätzt sind das etwa 800 akademische Seiten oder rund 50 Papiere zu je 15 Seiten, ohne Prompt und Antwort. Größere Reviews brauchen Teilschritte oder Retrieval, und der "Lost in the Middle"-Effekt kann Material in der Mitte des Kontexts weiter schwächen. In Chat-Apps können die Grenzen niedriger sein als in der API.',
            'Für Korpora mit Hunderten Papieren nutzen Sie eine RAG-Pipeline – die Papiere werden zerlegt, in einer Vektordatenbank eingebettet und nach semantischer Ähnlichkeit abgerufen – statt alles in den Prompt zu kopieren.',
            'Für eine tiefere Erklärung von Context Windows und warum Modelle Informationen in der Mitte des Kontexts verlieren, siehe [Context Windows erklärt](/de/prompt-engineering/context-windows-explained-why-ai-forgets).',
          ],
        },
        lostInMiddle: {
          title: '🔍 In der Mitte verloren',
          content: [
            'Auch innerhalb des genannten Context Windows nutzen Modelle Informationen in der Mitte langer Eingaben weniger zuverlässig, wie die [Studie "Lost in the Middle" (Liu et al., 2023)](https://arxiv.org/abs/2307.03172) zeigte. Setzen Sie Wichtiges an den Anfang oder das Ende und Ihre Frage hinter die Dokumente.',
          ],
        },
        globalContext: {
          title: 'Globaler und regionaler Forschungs-KI-Kontext',
          content: [
            'In der EU knüpft der AI Act Pflichten an Risikokategorien; wissenschaftliches Publizieren ist darin nicht als Hochrisiko-Anwendung aufgeführt. Prüfen Sie die KI-Offenlegungsregeln Ihrer Zeitschrift und Institution. Enthalten Forschungsdaten Personenbezug, gilt die DSGVO; ein Modell auf eigenen Servern, etwa ein Open-Weight-Modell von Mistral, hält Prompts von externen Anbietern fern, macht die Verarbeitung aber nicht allein rechtskonform. Dies ist keine Rechtsberatung.',
            'Forschende in China nutzen häufig Modelle von **Qwen** (Alibaba) und **DeepSeek**, die auch als offene Gewichte für den lokalen Betrieb verfügbar sind. Chinas Kennzeichnungsregeln für KI-generierte Inhalte richten sich vor allem an Diensteanbieter und Plattformen; prüfen Sie, was Institution und Verlag offengelegt haben wollen.',
            'Wer Daten nicht an einen Cloud-Dienst senden darf, kann ein kleines Open-Weight-Modell lokal mit **Ollama** betreiben, etwa Llama 3.1 8B auf einem Rechner mit mindestens 8 GB RAM. Prompts gehen dann an das Modell auf dem eigenen Rechner; prüfen Sie zusätzlich die Datenregeln Ihrer Institution.',
          ],
        },
        commonMistakes: {
          title: 'Häufige Fehler in KI-gestützter Forschung',
          content: [
            '**Vermeiden Sie diese häufigen Fehler, wenn Sie KI-Tools für Forschung verwenden:**',
          ],
          items: [
            '**Auswahl nach Benchmark-Ranglisten statt nach Aufgabe** – **Korrektur:** Wählen Sie Modelle nach Passung zur Aufgabe. Testen Sie ein kleineres, günstigeres Modell an eigenen Zusammenfassungen, bevor Sie für ein Flaggschiff zahlen.',
            '**Großes Context Window mit Qualität verwechseln** – **Korrektur:** Die Kontextgröße ist eine Eigenschaft, kein Qualitätsmaß. Sie zählt bei großen Korpora; bei kleinen Reviews sind Genauigkeit und Preis wichtiger.',
            '**Für jede Aufgabe das Flaggschiff nutzen** – **Korrektur:** Geben Sie einfache Klassifizierung an ein kleines Modell und reservieren Sie große Modelle für anspruchsvolles Lesen und Schreiben. Der Multi-Modell-Dispatch über PromptQuorum erleichtert den Vergleich.',
            '**Datenresidenz ignorieren (DSGVO, China)** – **Korrektur:** Klären Sie vor dem Senden unveröffentlichter oder personenbezogener Daten, wo Prompts und Papiere verarbeitet werden. Lokale Modelle über Ollama sind eine Möglichkeit.',
            '**Abhängigkeit von einem Anbieter** – **Korrektur:** Halten Sie Forschungs-Prompts anbieterneutral, damit Sie denselben Prompt an mehrere Modelle senden und bei Änderungen wechseln können.',
          ],
        },
        relatedReading: {
          title: 'Weiterführende Literatur',
          items: [
            '[RAG Explained](/de/prompt-engineering/rag-explained) – die Abruf-Architektur, die Elicit, Consensus und ähnliche Forschungstools antreibt',
            '[AI Limitations – What LLMs Can\'t Do](/de/prompt-engineering/ai-limitations-what-llms-cant-do) – warum Halluzination strukturell ist, kein \'fixed-able\' Bug',
            '[Prompt Injection & Security](/de/prompt-engineering/prompt-injection-and-security) – indirekte Injection-Risiken beim Füttern von gescrape Web-Inhalten in Forschungs-Pipelines',
            '[Chain-of-Thought Prompting](/de/prompt-engineering/chain-of-thought-prompting) – strukturiertes Denken für systematische Analyse-Aufgaben, die nachvollziehbare Logik erfordern',
            '[Temperature and Top-P Explained](/de/prompt-engineering/temperature-and-top-p-control-ai-creativity) – wie Zufallsparameter faktische Genauigkeit in Zitat-Generierung beeinflussen',
            '[What Is Prompt Engineering?](/de/prompt-engineering/what-is-prompt-engineering) – fundamentale Definition strukturierter KI-Anweisungen',
            '[Qwen vs Llama vs Mistral](/de/local-llms/qwen-vs-llama-vs-mistral) – Vergleich führender Open-Source-Modelle für lokale Inferenz',
            '[Best Local LLMs for Coding](/de/local-llms/best-local-llms-for-coding) – Evaluierung lokaler Modelle für Softwareentwicklungs-Aufgaben',
            '[Open Source vs Proprietary LLMs](/de/prompt-engineering/open-source-vs-proprietary-llms) – Trade-offs in der Modell-Auswahl für Forschungs-Workflows',
          ],
        },
        howToStart: {
          title: 'Wie man KI-gestützte Forschung durchführt',
          numberedItems: [
            '**Kartieren Sie Ihren Forschungs-Workflow nach Phase: Discovery, Sammeln, Synthese, Verifizierung.** Nutzen Sie Perplexity für explorative Discovery, Elicit für strukturierte Literatur-Extraktion, Consensus für Evidenzsynthese und scite.ai für Zitat-Verifizierung. Leiten Sie jede Aufgabe an das Tool, das dafür ausgelegt ist.',
            '**Stellen Sie für Zitatarbeit eine niedrige Temperature ein, wo das Modell es erlaubt.** Nutzen Sie 0,0–0,1 für Zitate und 0,7–0,9 nur zum Hypothesen-Brainstorming. Das ersetzt keine Prüfung.',
            '**Strukturieren Sie Forschungs-Prompts mit Rolle, Umfang, Ziel, Zitat-Anforderung und Output-Format.** Beispiel: \'Sie sind ein Systematic-Review-Forscher. Analysieren Sie Peer-Review-Papiere nur 2020–2026. Fassen Sie wissenschaftlichen Konsens zu [Thema] zusammen. Zitieren Sie jeden Anspruch mit Autor, Jahr, Journal. Geben Sie zurück als Tabelle: Anspruch | Quelle | Jahr | Vertrauen.\'',
            '**Nutzen Sie den Multi-Modell-Abgleich, um schwache Zitate zu finden.** Stellen Sie dieselbe Forschungsfrage über PromptQuorum an GPT-6.3 Astra, Claude Opus 5.5 und Gemini 4 Carbon. Jedes Zitat, bei dem Autor, Jahr oder Journal abweichen, prüfen Sie manuell in Google Scholar oder PubMed.',
            '**Verifizieren Sie alle Zitate manuell, bevor Sie sie in akademische Arbeit aufnehmen.** Jede KI-generierte Referenz muss gegen die Quelldatenbank überprüft werden. Halluzinierte Zitate wurden in Papieren bestätigt, die Peer Review an Top-Konferenzen wie NeurIPS 2025 bestanden.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            {
              q: 'Was ist das beste KI-Tool für akademische Forschung im Jahr 2026?',
              a: 'Kein Tool passt zu jeder Forschungsphase. Elicit eignet sich für strukturierte Literaturreviews und Datenextraktion aus 138M+ Papieren. Consensus eignet sich für schnelle Evidenzüberblicke mit dem Consensus Meter. Perplexity eignet sich zum Erkunden von Web- und Fachquellen. Nacheinander genutzt und an den Quellen geprüft, bringen sie mehr als ein einzelnes Tool.',
            },
            {
              q: 'Wie genau sind KI-generierte Forschungs-Outputs?',
              a: 'Das hängt von Aufgabe und Modell ab. OpenAI nennt im PersonQA-Test Halluzinationsraten von 33 % für o3 und 48 % für o4-mini; das Vectara-Leaderboard für Zusammenfassungen beginnt bei 1,8 %. Im Januar 2026 meldete GPTZero 100 halluzinierte Zitate in angenommenen NeurIPS-2025-Papieren – Fachgutachten finden also nicht jeden Fehler.',
            },
            {
              q: 'Wie viele akademische Papiere kann eine KI auf einmal verarbeiten?',
              a: 'Das hängt vom Context Window ab. GPT-6.3 Astra, Claude Opus 5.5 und Gemini 4 Carbon nennen je rund 1M Tokens, geschätzt etwa 800 akademische Seiten. Für größere Bestände brauchen Sie eine RAG-Pipeline (Retrieval-Augmented Generation) mit Vektordatenbank.',
            },
            {
              q: 'Ist es sicher, KI-generierte Referenzen in akademischen Papieren zu zitieren?',
              a: 'Nein – nicht ohne Verifizierung. KI-Modelle generieren plausibel klingende Zitate, die möglicherweise falsche Autoren, falsche Volumina oder falsche DOIs haben. Jedes KI-generierte Zitat muss gegen die Quelldatenbank (Google Scholar, PubMed, arXiv) verifiziert werden, bevor es in akademische Arbeit aufgenommen wird. Halluzinierte Zitate wurden in Papieren auf Top-Machine-Learning-Konferenzen gefunden, einschließlich NeurIPS 2025.',
            },
            {
              q: 'Funktioniert KI-Forschungsassistenz außerhalb der USA anders?',
              a: 'Die Tools sind ähnlich, Regeln und Verfügbarkeit unterscheiden sich. In der EU prüfen Sie DSGVO und die KI-Offenlegungsregeln Ihrer Institution. In China sind Qwen und DeepSeek gängig. Dürfen Daten die Institution nicht verlassen, läuft ein kleines Modell wie Llama 3.1 8B lokal mit Ollama auf mindestens 8 GB RAM.',
            },
            {
              q: 'Welche Temperature sollte ich für KI-Forschungsaufgaben verwenden?',
              a: 'Nimmt das Modell eine Temperature an, nutzen Sie 0,0–0,1 für Zitatarbeit, 0,1–0,3 für Zusammenfassungen und 0,7–0,9 nur zum Brainstorming. Mehrere aktuelle Reasoning-Modelle lehnen eine eigene Temperature ab, und kein Wert verhindert erfundene Zitate.',
            },
            {
              q: 'Was ist Elicit und wie funktioniert es?',
              a: 'Elicit ist ein KI-Forschungsassistent, der semantische Suche über 138M+ akademische Papiere und 545.000 klinische Versuche nutzt. Im Gegensatz zu Keyword-Suche werden Papers nach konzeptioneller Ähnlichkeit gematcht. Sein Kernfeature ist strukturierte Datenextraktion – das direkte Extrahieren von Methodologie, Stichprobengröße und Ergebnissen aus PDF-Volltext in eine Vergleichstabelle ohne Keyword-Übereinstimmung zu erfordern.',
            },
            {
              q: 'Können KI-Forschungstools auf Papiere hinter Paywalls zugreifen?',
              a: 'Viele Forschungstools indexieren Titel und Abstracts kostenpflichtiger Artikel, der Volltext ist aber meist auf Open Access oder Verlagsabkommen beschränkt. Um Fragen zu einem Artikel zu stellen, auf den Sie Zugriff haben, laden Sie das PDF hoch; NotebookLM und Elicit unterstützen PDF-Uploads.',
            },
            {
              q: 'Wie erkenne ich ein halluziniertes Zitat?',
              a: 'Führen Sie das Zitat durch Google Scholar oder PubMed aus. Überprüfen Sie, dass Autornamen, Journal, Volume, Jahr und DOI genau übereinstimmen. Verwenden Sie scite.ai, um zu bestätigen, dass das Papier Zitat-Aktivität hat – Null-Zitationen bei einem angeblich einflussreichen Papier ist ein Warnsignal. Überprüfen Sie mit einem zweiten KI-Modell: Wenn es unterschiedliche Autor- oder Journal-Details zurückgibt, erfordern beide Versionen eine manuelle Verifizierung.',
            },
            {
              q: 'Ist Perplexity AI zuverlässig für akademische Forschung?',
              a: 'Perplexity AI ist zuverlässig für explorative Forschung – ein Thema kartieren, Schlüsselforscher identifizieren und relevante Quellen finden zum Weiter-Untersuchen. Sie ist nicht zuverlässig als finale Zitat-Quelle, da sie das Web einschließlich nicht-peer-reviewter Quellen durchsucht. Verwenden Sie Perplexity für Discovery, dann verifizieren Sie jeden spezifischen Anspruch mit Elicit, Semantic Scholar oder direkter Datenbank-Suche, bevor Sie zitieren.',
            },
            {
              q: 'Gibt es eine KI, die nie Zitate halluziniert?',
              a: 'Nein. Tools, die aus einer Paper-Datenbank abrufen, erfinden seltener Referenzen als ein Chatbot, der aus dem Gedächtnis antwortet, können eine Arbeit aber falsch lesen oder der falschen Aussage zuordnen. Öffnen Sie jede Quelle, prüfen Sie Autor, Jahr und DOI und ob der Text den Satz stützt.',
            },
          ],
        },
        sources: {
          title: 'Quellen & Weiterführende Literatur',
          items: [
            '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) – catalogues 58+ Prompting-Techniken anwendbar auf Forschungs-Workflows',
            '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) – halluzinierte Zitate in angenommenen NeurIPS-Papieren',
            '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) – Worker, die KI nutzen, berichten 33% mehr Produktivität pro KI-gestützter Stunde',
            '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) – Open-Source-Modell und Leaderboard zur Messung von LLM-Halluzinations-Raten über Domänen',
            '[Elicit Research Documentation](https://elicit.com/research) – technische Dokumentation von Elicits semantischer Suche und strukturierter Extraktions-Methodik',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) – Halluzinationsraten von Modellen beim Zusammenfassen von Dokumenten',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) – PersonQA-Ergebnisse zu Halluzinationen',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) – wie die Position in langen Eingaben die Nutzung beeinflusst',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) – Referenzen direkt aus einer Bibliografie-Datenbank abrufen',
          ],
        },
      },
    },
    es: {
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-es.webp',
      title: 'Investigación con IA: Herramientas, Tasas de Alucinaciones y Flujos de Verificación',
      intro: 'Las herramientas de investigación con IA pueden reducir el tiempo de búsqueda y cribado de literatura, pero añaden un riesgo: citas que parecen reales y no lo son. GPTZero informó de 100 citas alucinadas confirmadas en artículos aceptados en NeurIPS 2025. Un flujo más seguro asigna cada fase a una herramienta adecuada (Elicit para extraer datos, Consensus para sintetizar, scite.ai para el contexto de las citas) y comprueba cada referencia en la fuente.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '10 min de lectura',
      seoTitle: 'Investigación con IA: Verifica Citas y Evita Alucinaciones',
      metaDescription: 'Ninguna IA garantiza citas reales. Compara Elicit, Consensus, scite.ai y verificadores, consulta tasas de alucinación medidas y revisa cada fuente.',
      educationalLevel: 'Intermediate',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/es/prompt-engineering/ai-powered-research',
        inLanguage: 'es',
        headline: 'Investigación con IA: Herramientas, Tasas de Alucinaciones y Flujos de Verificación',
        description: 'Las herramientas de IA aceleran el trabajo bibliográfico, pero ningún modelo garantiza citas reales. Elicit, Consensus, Perplexity, scite.ai, verificadores de citas, contraste entre modelos y prompts.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          url: 'https://www.promptquorum.com/about',
        },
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
        keywords: ['herramientas de investigación con IA', 'alucinación de IA', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', 'verificación multi-modelo', 'prompt engineering', 'PromptQuorum'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Elicit' },
          { '@type': 'SoftwareApplication', name: 'Consensus' },
          { '@type': 'SoftwareApplication', name: 'Perplexity AI' },
          { '@type': 'SoftwareApplication', name: 'scite.ai' },
          { '@type': 'SoftwareApplication', name: 'NotebookLM' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
        'proficiencyLevel': 'Intermediate',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'es',
        'name': 'Comparativa de herramientas de investigación con IA 2026',
        'description': 'Comparación de herramientas de investigación con IA para descubrimiento, extracción, síntesis y verificación de citas',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Elicit', 'description': '138M+ artículos. Extracción estructurada de datos de PDF. Búsqueda gratis en el plan Basic.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Consensus', 'description': '400M+ artículos (dato del proveedor). Síntesis con Consensus Meter. Gratis limitado.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Semantic Scholar', 'description': '214M+ artículos. Descubrimiento, grafos de citas, resúmenes TLDR. Totalmente gratis.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Perplexity AI', 'description': 'Web + académico. Respuestas citadas en tiempo real, exploración amplia. Nivel gratuito limitado.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'scite.ai', 'description': '1,6B+ citas indexadas. Análisis de apoyo/contraste/mención. 7 días de prueba y luego de pago.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'NotebookLM', 'description': 'Documentos cargados. Preguntas y respuestas basadas en fuentes en tus propios archivos. Nivel gratuito/Plus.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Puntos clave',
          isTldr: true,
          items: [
            'Las herramientas de investigación con IA pueden agilizar la revisión bibliográfica, pero exigen flujos por fase y comprobar las fuentes',
            'Las tasas de alucinación dependen de la tarea y del benchmark: OpenAI indica 33 % para o3 y 48 % para o4-mini en PersonQA',
            'Usa Elicit para extracción de datos estructurados, Consensus para síntesis de evidencia, Perplexity para exploración, scite.ai para verificación de citas',
            'El contraste entre modelos (GPT-6.3 Astra + Claude Opus 5.5 + Gemini 4 Carbon) revela discrepancias que un solo modelo oculta',
            'Si el modelo admite Temperatura (T), usa 0,0–0,2 para citas; varios modelos de razonamiento actuales no la admiten',
            'GPT-6.3 Astra, Claude Opus 5.5 y Gemini 4 Carbon indican ventanas de contexto de cerca de 1M tokens en su documentación de API',
            'GPTZero halló 100 citas alucinadas en artículos aceptados en NeurIPS 2025: verificar es imprescindible',
          ],
        },
        quickFacts: {
          title: '⚡ Datos rápidos',
          snippets: [
            { type: 'in-one-sentence', text: 'Las herramientas de investigación con IA se diferencian de los chatbots generales en que buscan literatura indexada de forma semántica y devuelven citas que puedes abrir, en lugar de generar referencias verosímiles de memoria.' },
            { type: 'in-plain-terms', text: 'Un chatbot responde desde lo que recuerda a medias; una herramienta de investigación va y lo consulta. Esa es toda la diferencia, y por eso una puede inventarse un artículo inexistente mientras la otra te da un enlace que puedes pulsar.' },
          ],
          items: [
            'Elicit cubre más de 138M de artículos y 545.000 ensayos clínicos con búsqueda semántica (no por palabras clave)',
            'Tasas de alucinación en PersonQA según la system card de OpenAI: o3 33 %, o4-mini 48 %',
            '100 citas alucinadas en artículos aceptados en NeurIPS 2025 (GPTZero; tasa de aceptación de la vía principal 24,52 %)',
            'GPT-6.3 Astra (1,05M tokens), Claude Opus 5.5 y Gemini 4 Carbon (1M cada uno) admiten cientos de páginas a la vez',
            'Si se admite temperatura: 0,0–0,1 para citas y 0,7–0,9 solo para lluvia de ideas',
            'La verificación cruzada multi-modelo detectó alucinaciones en 8 de 30 citas de prueba en las pruebas de PromptQuorum',
          ],
        },
        definition: {
          title: 'Qué hace realmente la investigación con IA',
          content: [
            '📍 **EN UNA ORACIÓN**\nLa investigación con IA usa LLMs conectados a RAG y búsqueda semántica para acelerar el descubrimiento, la síntesis y la verificación de literatura — pero requiere verificación cruzada multi-modelo para detectar citas alucinadas.',
            '💬 **EN TÉRMINOS SENCILLOS**\nUn LLM estándar es un examen de libro cerrado. Una herramienta de investigación con RAG es de libro abierto — busca fuentes antes de responder. Pero incluso las respuestas de libro abierto pueden ser incorrectas, así que verificas con un segundo modelo y compruebas las citas manualmente.',
            '**Cómo funciona:** La Generación Aumentada por Recuperación (RAG) es la arquitectura central detrás de la mayoría de las herramientas de investigación con IA. RAG conecta un LLM a una base de conocimiento externa — bases de datos académicas, PDFs cargados o índices web en vivo — para que el modelo base sus respuestas en documentos recuperados en lugar de depender únicamente de los datos de entrenamiento. Sin RAG, los modelos solo pueden recordar hechos en los que fueron entrenados; con RAG, responden desde las fuentes que tú proporcionas.',
          ],
        },
        confidenceProblem: {
          title: '🔍 El problema de la confianza',
          content: [
            'Los LLMs no expresan incertidumbre proporcional a su precisión. Una cita alucinada se lee de forma idéntica a una real — mismo formato, nombres de revistas plausibles, combinaciones coherentes de autores. No hay señal visual de que una cita sea fabricada. La verificación es la única defensa.',
          ],
        },
        toolComparison: {
          title: 'La herramienta correcta para cada fase de investigación',
          content: [
            '**Ninguna herramienta de investigación con IA maneja bien todas las fases de investigación — los flujos de trabajo de mayor calidad enrutan cada tarea a la herramienta mejor diseñada para ello.**',
            'Elicit ([elicit.com](https://elicit.com)) busca en más de 138M de artículos académicos y 545.000 ensayos clínicos y vuelca métodos, tamaños de muestra y resultados en tablas. Consensus ([consensus.app](https://consensus.app)) indica que su índice tiene más de 400M de artículos y muestra un "Consensus Meter" que resume el acuerdo sobre una pregunta de sí o no. Perplexity AI da respuestas citadas de la web y de fuentes académicas, útil en la fase exploratoria.',
          ],
          columns: ['Herramienta', 'Base de Datos', 'Función Principal', 'Nivel Gratuito'],
          rows: [
            {
              'Herramienta': '[Elicit](https://elicit.com)',
              'Base de Datos': '138M+ artículos + 545K ensayos',
              'Función Principal': 'Extracción estructurada de datos de PDF',
              'Nivel Gratuito': 'Basic: búsqueda gratis, informes limitados',
            },
            {
              'Herramienta': '[Consensus](https://consensus.app)',
              'Base de Datos': '400M+ artículos (dato del proveedor)',
              'Función Principal': 'Síntesis de evidencia con Consensus Meter',
              'Nivel Gratuito': 'Sí (limitado)',
            },
            {
              'Herramienta': '[Semantic Scholar](https://www.semanticscholar.org)',
              'Base de Datos': '214M+ artículos',
              'Función Principal': 'Descubrimiento, grafos de citas, resúmenes TLDR',
              'Nivel Gratuito': 'Totalmente gratis',
            },
            {
              'Herramienta': '[Perplexity AI](https://www.perplexity.ai)',
              'Base de Datos': 'Web + académico',
              'Función Principal': 'Respuestas citadas en tiempo real, exploración amplia',
              'Nivel Gratuito': 'Sí (limitado)',
            },
            {
              'Herramienta': '[scite.ai](https://scite.ai)',
              'Base de Datos': '1,6B+ citas indexadas',
              'Función Principal': 'Análisis de apoyo / contraste / mención',
              'Nivel Gratuito': 'No: 7 días de prueba, desde 12 $/mes (anual)',
            },
            {
              'Herramienta': '[NotebookLM (Google)](https://notebook.google)',
              'Base de Datos': 'Documentos subidos',
              'Función Principal': 'Preguntas y respuestas sobre tus archivos',
              'Nivel Gratuito': 'Gratis / plan Plus',
            },
          ],
          items: [
            '**Descubrimiento** — Usa Perplexity para mapear el panorama del tema y definir tu pregunta de investigación',
            '**Recopilación de literatura** — Usa Elicit para encontrar artículos específicos y extraer tablas de datos',
            '**Validación de evidencia** — Usa Consensus para verificar si la comunidad científica está de acuerdo con tu hipótesis central',
            '**Verificación de citas** — Usa scite.ai para verificar que tus referencias clave no han sido ampliamente contradichas',
          ],
        },
        hallucinationRisk: {
          title: 'El problema de las alucinaciones en la IA de investigación',
          content: [
            '**Los sistemas de IA pueden inventar citas y estadísticas, y algunos de estos errores superan la revisión por pares.** GPTZero analizó 4.841 de los artículos aceptados en NeurIPS 2025 e informó de 100 citas alucinadas confirmadas en más de 50 de ellos.',
            'Las tasas de alucinación varían considerablemente según el dominio y la complejidad de la tarea:',
          ],
          columns: ['Dominio', 'Tasa de Alucinación'],
          rows: [
            {
              'Dominio': 'Resumen: tasa más baja del ranking de Vectara',
              'Tasa de Alucinación': '1,8 %',
            },
            {
              'Dominio': 'Resumen: Claude Opus 5.5 (Vectara)',
              'Tasa de Alucinación': '9,9 %',
            },
            {
              'Dominio': 'Resumen: Gemini 3.1 Pro (Vectara)',
              'Tasa de Alucinación': '10,4 %',
            },
            {
              'Dominio': 'Datos de personas: OpenAI o3 (PersonQA)',
              'Tasa de Alucinación': '33 %',
            },
            {
              'Dominio': 'Datos de personas: OpenAI o4-mini (PersonQA)',
              'Tasa de Alucinación': '48 %',
            },
          ],
          blockquote: '**En términos sencillos:** Una tasa de alucinación vale para una tarea y un conjunto de prueba. Vectara mide si un resumen añade datos que no están en el documento; PersonQA pregunta sobre personas. Ninguna cifra dice cuántas de tus citas son erróneas, así que revisa cada una.',
        },
        multiModelCheck: {
          title: 'Cómo verificar los resultados de investigación con IA: verificación cruzada multi-modelo',
          content: [
            '**El contraste entre modelos (la misma pregunta a GPT-6.3 Astra, Claude Opus 5.5 y Gemini 4 Carbon) revela discrepancias que una sola respuesta oculta.**',
            'La lógica es sencilla: si los modelos discrepan en autor, año o revista, al menos uno se equivoca y sabes dónde mirar. La coincidencia es solo una señal débil. Modelos entrenados con datos solapados pueden repetir el mismo error, así que las citas coincidentes también se comprueban en una base de datos.',
            'PromptQuorum es una herramienta de envío multimodelo que manda un mismo prompt a varios proveedores de IA a la vez y devuelve las respuestas en paralelo. En investigación puedes enviar una cita o afirmación a modelos de OpenAI, Anthropic y Google de una vez y ver dónde coinciden o difieren.',
            '**Probado en PromptQuorum — 30 prompts de citas de investigación en tres modelos:** Los tres modelos (GPT-5.6, Claude Opus 5, Gemini 3.1 Pro) coincidieron en el mismo formato de cita y DOI en 22 de 30 casos. En 8 casos, al menos un modelo produjo un nombre de autor o volumen de revista diferente — los 8 casos fueron confirmados como alucinaciones en la verificación manual contra Google Scholar.',
          ],
          items: [
            '**Genera**: pide a un modelo (p. ej., Claude Opus 5.5) una síntesis bibliográfica con citas',
            '**Contrasta**: envía la misma pregunta a GPT-6.3 Astra y Gemini 4 Carbon mediante PromptQuorum',
            '**Marcar divergencias** — Cualquier cita donde los modelos no coincidan en autor, año o revista requiere verificación manual',
            '**Verifica también las coincidencias**: confirma que cada cita existe y usa scite.ai para ver cómo la citan trabajos posteriores',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 Por qué funciona la verificación cruzada',
          content: [
            'Los modelos entrenados por separado suelen inventar detalles distintos, así que una diferencia en autor, revista, volumen o año es una buena alarma. Una coincidencia no es prueba: abre el artículo y confirma que existe y que dice lo que se afirma.',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: '¿Puede una IA garantizar citas reales? Herramientas que revisan referencias',
          content: [
            '**No. Ninguno de los modelos o herramientas de esta página garantiza que cada cita sea real y esté bien usada.** Recuperar de una base de datos reduce el riesgo, pero un artículo real puede acabar unido a una afirmación que no respalda. Un [estudio de 2026 sobre exportación de citas conectada a bases de datos](https://arxiv.org/abs/2602.01686) parte de que los modelos de lenguaje inventan citas en proporciones considerables.',
            'Usa un verificador después de escribir, no en lugar de leer la fuente. PromptQuorum no ha probado los verificadores siguientes; las descripciones se basan en las páginas de cada proveedor.',
          ],
          columns: ['Verificador', 'Qué comprueba', 'Límite'],
          rows: [
            { 'Verificador': '[GPTZero](https://gptzero.me/hallucination-detector)', 'Qué comprueba': 'Marca citas probablemente inventadas y sugiere fuentes', 'Límite': 'Requiere revisión humana; rinde mejor en inglés' },
            { 'Verificador': '[Citely](https://citely.ai/)', 'Qué comprueba': 'Listas de referencias contra CrossRef, PubMed, arXiv y otras bases', 'Límite': 'De pago; prueba de 9 $ con 15 créditos' },
            { 'Verificador': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', 'Qué comprueba': 'Metadatos DOI y avisos de retractación', 'Límite': 'Gratis; no comprueba si el artículo respalda tu afirmación' },
            { 'Verificador': '[scite.ai](https://scite.ai)', 'Qué comprueba': 'Si trabajos posteriores apoyan o contradicen un estudio', 'Límite': 'De pago tras 7 días de prueba' },
            { 'Verificador': 'Google Scholar, PubMed, web de la editorial', 'Qué comprueba': 'Que el artículo existe y dice lo que se afirma', 'Límite': 'Manual y más lento' },
          ],
        },
        promptStructure: {
          title: 'Prompt engineering para tareas de investigación',
          content: [
            '**Los prompts estructurados producen resultados de investigación más precisos y verificables que las preguntas abiertas — la diferencia está en la especificidad del alcance, el formato de salida y las instrucciones explícitas para citar fuentes.**',
            'El error clave que cometen la mayoría de los investigadores es hacer una pregunta de investigación exactamente como la escribirían en un motor de búsqueda. Los motores de búsqueda clasifican documentos; los LLMs predicen tokens. Requieren estructuras de entrada diferentes.',
          ],
        },
        promptFramework: {
          title: 'El framework de prompts para investigación',
          content: [
            'Usa esta estructura para cualquier tarea de investigación con IA:',
          ],
          items: [
            '**Rol** — "Eres un investigador de revisión sistemática especializado en [campo]."',
            '**Alcance** — "Analiza solo artículos revisados por pares publicados entre 2020 y 2026."',
            '**Objetivo** — "Resume el consenso científico actual sobre [tema]."',
            '**Requisito de cita** — "Cita cada afirmación con autor, año y revista. Si no puedes encontrar una cita verificada, di \'no verificado\' en lugar de generar una."',
            '**Formato de salida** — "Devuelve los resultados como una tabla estructurada: Afirmación | Fuente | Año | Confianza (Alta/Media/Baja)."',
          ],
        },
        promptBadExample: {
          content: [
            '**Prompt deficiente:** las preguntas abiertas sin rol ni exigencia de citas pueden producir estadísticas alucinadas:',
          ],
          blockquote: '¿Qué dice la investigación sobre las alucinaciones de IA?',
        },
        promptGoodExample: {
          title: 'Ejemplo de prompt bueno',
          content: [
            '**Prompt bueno:** La versión estructurada a continuación produce una tabla de salida verificable. El prompt abierto anterior produce un párrafo con confianza que puede contener estadísticas fabricadas.',
          ],
          blockquote: 'Eres un investigador de revisión sistemática. Resume el consenso científico actual sobre las tasas de alucinación de IA en diferentes dominios (médico, legal, conocimiento general). Cita solo artículos revisados por pares o informes oficiales de evaluación de modelos publicados entre 2023 y 2026. Formatea los resultados como: Dominio | Tasa de Alucinación | Estudio | Año. Si una tasa específica no está verificada, etiquétala como \'estimada\' y señálala.',
        },
        parameters: {
          title: 'Ajustes de temperatura para investigación',
          content: [
            '**Si el modelo permite ajustar la Temperatura (T), usa 0,0–0,2 en tareas de investigación que exijan precisión.** Una T baja reduce la variación, pero no impide que el modelo invente una cita. Algunos modelos actuales, como [Claude Opus 4.7 y posteriores](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide), devuelven un error si fijas una temperatura distinta de la predeterminada.',
          ],
          columns: ['Tarea', 'T Recomendada', 'Razón'],
          rows: [
            {
              'Tarea': 'Generación de citas',
              'T Recomendada': '0,0–0,1',
              'Razón': 'Menos variación; verifica igualmente',
            },
            {
              'Tarea': 'Resumen',
              'T Recomendada': '0,1–0,3',
              'Razón': 'Factual pero con redacción natural',
            },
            {
              'Tarea': 'Lluvia de ideas de hipótesis',
              'T Recomendada': '0,7–0,9',
              'Razón': 'La salida diversa aumenta el rango de ideación',
            },
            {
              'Tarea': 'Borrador de revisión bibliográfica',
              'T Recomendada': '0,2–0,4',
              'Razón': 'Equilibrio entre precisión y legibilidad',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 Un token incorrecto',
          content: [
            'Con una temperatura alta, un solo token distinto puede convertir "Smith 2024" en "Smith 2023" o "Nature" en "Nature Methods". Un valor bajo reduce esa variación, pero un año erróneo también puede aparecer con T = 0,0. La verificación es lo que lo detecta.',
          ],
        },
        contextWindow: {
          title: 'Herramientas de investigación con IA por modelo: límites de ventana de contexto',
          content: [
            '**El tamaño de la ventana de contexto determina cuántos artículos de investigación puede procesar un LLM en una sesión — esta es la restricción técnica principal para la síntesis de literatura a gran escala.**',
          ],
          columns: ['Modelo', 'Ventana de Contexto', 'Capacidad de Páginas Aproximada'],
          rows: [
            {
              'Modelo': 'GPT-6.3 Astra (OpenAI)',
              'Ventana de Contexto': '1,05M tokens',
              'Capacidad de Páginas Aproximada': '~800 páginas (estimación aproximada)',
            },
            {
              'Modelo': 'Claude Opus 5.5 (Anthropic)',
              'Ventana de Contexto': '1M tokens',
              'Capacidad de Páginas Aproximada': '~800 páginas (estimación aproximada)',
            },
            {
              'Modelo': 'Gemini 4 Carbon (Google DeepMind)',
              'Ventana de Contexto': '1M tokens',
              'Capacidad de Páginas Aproximada': '~800 páginas (estimación aproximada)',
            },
          ],
          items: [
            'Los tres modelos indican cerca de 1 millón de tokens. Como estimación aproximada son unas 800 páginas académicas, o unos 50 artículos de 15 páginas, sin contar el prompt ni la respuesta. Las revisiones mayores requieren lotes o recuperación, y el efecto "lost in the middle" puede perjudicar el material situado en el centro. En las apps de chat los límites pueden ser menores que en la API.',
            'Para corpus de cientos de artículos, usa un pipeline RAG (los artículos se fragmentan, se indexan en una base vectorial y se recuperan por similitud semántica) en lugar de pegarlo todo en el prompt.',
            'Para una explicación más profunda de las ventanas de contexto y por qué los modelos pierden información en el medio del contexto, consulta [Ventanas de contexto explicadas](/es/prompt-engineering/context-windows-explained-why-ai-forgets).',
          ],
        },
        lostInMiddle: {
          title: '🔍 Perdido en el medio',
          content: [
            'Incluso dentro de la ventana declarada, los modelos usan peor la información situada en medio de entradas largas, como mostró el [estudio "Lost in the Middle" (Liu et al., 2023)](https://arxiv.org/abs/2307.03172). Coloca lo importante al principio o al final y tu pregunta después de los documentos.',
          ],
        },
        globalContext: {
          title: 'Contexto global y regional para IA de investigación',
          content: [
            'En la UE, el AI Act impone obligaciones según la categoría de riesgo, y la publicación académica no figura como uso de alto riesgo. Consulta las normas de declaración de uso de IA de tu revista e institución. Si los datos incluyen información personal, se aplica el RGPD; un modelo en tus propios servidores, por ejemplo uno de pesos abiertos de Mistral, evita enviar prompts a un proveedor externo, pero no basta por sí solo para cumplir. Esto no es asesoramiento legal.',
            'Los investigadores en China suelen usar modelos **Qwen** (Alibaba) y **DeepSeek**, también disponibles con pesos abiertos para uso local. Las normas chinas de etiquetado de contenido generado por IA se dirigen sobre todo a proveedores y plataformas; comprueba qué exigen declarar tu institución y la editorial.',
            'Quien no pueda enviar datos a la nube puede ejecutar un modelo pequeño de pesos abiertos con **Ollama**, por ejemplo Llama 3.1 8B en un equipo con al menos 8 GB de RAM. Los prompts van entonces al modelo en tu propio equipo; revisa además las normas de datos de tu institución.',
          ],
        },
        commonMistakes: {
          title: 'Errores comunes en la investigación con IA',
          content: [
            '**Evita estos errores comunes cuando uses herramientas de IA para investigación:**',
          ],
          items: [
            '**Elegir por los rankings de benchmarks y no por la tarea** — **Corrección:** elige según el ajuste a la tarea. Prueba un modelo pequeño y barato con tus propios resúmenes antes de pagar por el buque insignia.',
            '**Creer que una ventana de contexto grande es calidad** — **Corrección:** el tamaño es una dimensión, no una medida de calidad. Importa con corpus grandes; en revisiones pequeñas pesan más la precisión y el precio.',
            '**Usar el modelo más grande para todo** — **Corrección:** deja la clasificación simple a un modelo pequeño y reserva los grandes para lectura y redacción difíciles. El envío multimodelo de PromptQuorum facilita compararlos.',
            '**Ignorar la residencia de datos (RGPD, China)** — **Corrección:** antes de enviar datos inéditos o personales, comprueba dónde se procesan los prompts y los artículos. Los modelos locales con Ollama son una opción.',
            '**Depender de un solo proveedor** — **Corrección:** mantén los prompts neutrales respecto al proveedor para enviarlos a varios modelos y cambiar cuando uno cambie.',
          ],
        },
        relatedReading: {
          title: 'Lectura relacionada',
          items: [
            '[RAG Explicado](/es/prompt-engineering/rag-explained) — la arquitectura de recuperación que impulsa Elicit, Consensus y herramientas de investigación similares',
            '[Limitaciones de la IA — Qué no pueden hacer los LLMs](/es/prompt-engineering/ai-limitations-what-llms-cant-do) — por qué la alucinación es estructural, no un bug que se puede corregir',
            '[Prompt Injection y Seguridad](/es/prompt-engineering/prompt-injection-and-security) — riesgos de inyección indirecta al alimentar contenido web scrapeado en pipelines de investigación',
            '[Chain-of-Thought Prompting](/es/prompt-engineering/chain-of-thought-prompting) — razonamiento estructurado para tareas de análisis sistemático',
            '[Temperatura y Top-P Explicados](/es/prompt-engineering/temperature-and-top-p-control-ai-creativity) — cómo los parámetros de aleatoriedad afectan la precisión factual en la generación de citas',
            '[¿Qué es el Prompt Engineering?](/es/prompt-engineering/what-is-prompt-engineering) — definición fundamental de instrucciones de IA estructuradas',
            '[Qwen vs Llama vs Mistral](/es/local-llms/qwen-vs-llama-vs-mistral) — comparación de modelos de código abierto líderes para inferencia local',
            '[Mejores LLMs locales para programación](/es/local-llms/best-local-llms-for-coding) — evaluación de modelos locales para tareas de desarrollo de software',
            '[LLMs de código abierto vs. propietarios](/es/prompt-engineering/open-source-vs-proprietary-llms) — compensaciones en la selección de modelos para flujos de trabajo de investigación',
          ],
        },
        howToStart: {
          title: 'Cómo realizar investigación con IA',
          numberedItems: [
            '**Mapea tu flujo de trabajo de investigación por fase: descubrimiento, recopilación, síntesis, verificación.** Usa Perplexity para el descubrimiento exploratorio, Elicit para la extracción de literatura estructurada, Consensus para la síntesis de evidencia y scite.ai para la verificación de citas. Enruta cada tarea a la herramienta diseñada para ello.',
            '**Usa una temperatura baja para las citas cuando el modelo lo permita.** 0,0–0,1 para citas y 0,7–0,9 solo para generar hipótesis. No sustituye a la verificación.',
            '**Estructura los prompts de investigación con rol, alcance, objetivo, requisito de cita y formato de salida.** Ejemplo: "Eres un investigador de revisión sistemática. Analiza solo artículos revisados por pares entre 2020 y 2026. Resume el consenso científico sobre [tema]. Cita cada afirmación con autor, año, revista. Devuelve como tabla: Afirmación | Fuente | Año | Confianza."',
            '**Usa el contraste entre modelos para detectar citas dudosas.** Plantea la misma pregunta a GPT-6.3 Astra, Claude Opus 5.5 y Gemini 4 Carbon mediante PromptQuorum. Toda cita en la que difieran autor, año o revista se comprueba a mano en Google Scholar o PubMed.',
            '**Verifica todas las citas manualmente antes de incluirlas en trabajos académicos.** Cada referencia generada por IA debe comprobarse contra la base de datos fuente. Se han confirmado citas alucinadas en artículos que superaron la revisión por pares en conferencias de élite como NeurIPS 2025.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            {
              q: '¿Cuál es la mejor herramienta de IA para investigación académica en 2026?',
              a: 'Ninguna herramienta sirve para todas las fases. Elicit encaja en revisiones estructuradas y extracción de datos sobre más de 138M de artículos. Consensus, en resúmenes rápidos de evidencia con su Consensus Meter. Perplexity, en la exploración de fuentes web y académicas. Usarlas en secuencia y comprobar las fuentes funciona mejor que confiar en una.',
            },
            {
              q: '¿Qué tan precisa es la salida de investigación generada por IA?',
              a: 'Depende de la tarea y del modelo. OpenAI indica tasas de alucinación del 33 % para o3 y del 48 % para o4-mini en PersonQA, y el ranking de resúmenes de Vectara empieza en 1,8 %. En enero de 2026, GPTZero informó de 100 citas alucinadas en artículos aceptados en NeurIPS 2025: la revisión experta no detecta todos los errores.',
            },
            {
              q: '¿Cuántos artículos académicos puede procesar una IA a la vez?',
              a: 'Depende de la ventana de contexto. GPT-6.3 Astra, Claude Opus 5.5 y Gemini 4 Carbon indican cerca de 1M tokens cada uno, unas 800 páginas académicas como estimación. Para colecciones mayores, usa un pipeline RAG con base de datos vectorial.',
            },
            {
              q: '¿Es seguro citar referencias generadas por IA en artículos académicos?',
              a: 'No — no sin verificación. Los modelos de IA generan citas de apariencia plausible que pueden tener autores incorrectos, volúmenes equivocados o DOIs incorrectos. Cada cita generada por IA debe verificarse contra la base de datos fuente (Google Scholar, PubMed, arXiv) antes de incluirla en trabajos académicos. Se han encontrado citas alucinadas en artículos de las principales conferencias de aprendizaje automático, incluida NeurIPS 2025.',
            },
            {
              q: '¿Funciona de manera diferente la asistencia de investigación con IA fuera de los EE. UU.?',
              a: 'Las herramientas son parecidas, pero cambian las normas y la disponibilidad. En la UE revisa el RGPD y las normas de declaración de IA de tu institución. En China son habituales Qwen y DeepSeek. Si los datos no pueden salir de la institución, un modelo como Llama 3.1 8B funciona en local con Ollama con al menos 8 GB de RAM.',
            },
            {
              q: '¿Qué temperatura debo usar para tareas de investigación con IA?',
              a: 'Si el modelo admite temperatura, usa 0,0–0,1 para citas, 0,1–0,3 para resumir y 0,7–0,9 solo para lluvia de ideas. Varios modelos de razonamiento actuales rechazan una temperatura propia, y ningún valor impide las citas inventadas.',
            },
            {
              q: '¿Qué es Elicit y cómo funciona?',
              a: 'Elicit es un asistente de investigación con IA que usa búsqueda semántica en más de 138M de artículos académicos y 545.000 ensayos clínicos. A diferencia de la búsqueda por palabras clave, hace coincidir artículos por similitud conceptual. Su función principal es la extracción de datos estructurados — extrayendo metodología, tamaño de muestra y resultados directamente del texto completo del PDF en una tabla comparativa sin requerir coincidencias de palabras clave.',
            },
            {
              q: '¿Pueden las herramientas de investigación con IA acceder a artículos detrás de muros de pago?',
              a: 'Muchas herramientas indexan títulos y resúmenes de artículos de pago, pero el texto completo suele limitarse al acceso abierto o a acuerdos con editoriales. Para preguntar sobre un artículo al que tienes acceso, sube el PDF; NotebookLM y Elicit lo admiten.',
            },
            {
              q: '¿Cómo detecto una cita alucinada?',
              a: 'Ejecuta la cita en Google Scholar o PubMed. Verifica que los nombres de los autores, la revista, el volumen, el año y el DOI coincidan exactamente. Usa scite.ai para confirmar que el artículo tiene actividad de citas — cero citas en un artículo supuestamente influyente es una señal de alerta. Verifica con un segundo modelo de IA: si devuelve detalles de autor o revista diferentes, ambas versiones requieren verificación manual.',
            },
            {
              q: '¿Es Perplexity AI fiable para investigación académica?',
              a: 'Perplexity AI es fiable para investigación exploratoria — mapear un tema, identificar investigadores clave y encontrar fuentes relevantes para investigar más. No es fiable como fuente final de citas porque busca en la web, incluidas fuentes no revisadas por pares. Usa Perplexity para descubrimiento, luego verifica cualquier afirmación específica usando Elicit, Semantic Scholar o búsqueda directa en base de datos antes de citar.',
            },
            {
              q: '¿Existe una IA que nunca alucine citas?',
              a: 'No. Las herramientas que recuperan de una base de artículos inventan menos referencias que un chatbot que responde de memoria, pero pueden leer mal un trabajo o asociarlo a la afirmación equivocada. Abre cada fuente, comprueba autor, año y DOI, y confirma que el texto respalda la frase.',
            },
          ],
        },
        sources: {
          title: 'Fuentes y lecturas adicionales',
          items: [
            '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) — cataloga más de 58 técnicas de prompting aplicables a flujos de trabajo de investigación',
            '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) — citas alucinadas halladas en artículos aceptados en NeurIPS',
            '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — los trabajadores que usan IA informan de un 33 % más de productividad por hora asistida por IA',
            '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) — modelo de código abierto y tabla de clasificación para medir las tasas de alucinación de los LLMs en diferentes dominios',
            '[Elicit Research Documentation](https://elicit.com/research) — documentación técnica de la búsqueda semántica de Elicit y la metodología de extracción estructurada',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) – tasas de alucinación de modelos al resumir documentos',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) – resultados de alucinación en PersonQA',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) – cómo influye la posición en entradas largas',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) – obtener referencias directamente de una base bibliográfica',
          ],
        },
      },
    },

    ar: {
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-ar.webp',
      title: 'البحث بالذكاء الاصطناعي: الأدوات ومعدلات الهلوسة وسير عمل التحقق',
      intro: 'يمكن لأدوات البحث بالذكاء الاصطناعي تقليص وقت البحث في الأدبيات وفرزها، لكنها تضيف خطرًا: اقتباسات تبدو حقيقية وهي ليست كذلك. أبلغت GPTZero عن 100 اقتباس مُهلوَس مؤكد في أوراق قُبلت في NeurIPS 2025. المسار الأكثر أمانًا يسند كل مرحلة إلى أداة مناسبة (Elicit للاستخراج، وConsensus للتوليف، وscite.ai لسياق الاقتباس) ويتحقق من كل مرجع في مصدره.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '10 دقائق للقراءة',
      seoTitle: 'البحث بـ ⁨AI⁩: تحقق من الاقتباسات وتجنب الهلوسة',
      metaDescription: 'لا يضمن أي ذكاء اصطناعي صحة الاقتباسات. قارن Elicit وConsensus وscite.ai وأدوات فحص المراجع، واطّلع على معدلات الهلوسة المقاسة وتحقق من كل مصدر.',
      educationalLevel: 'متوسط',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ar/prompt-engineering/ai-powered-research',
        inLanguage: 'ar',
        headline: 'البحث بالذكاء الاصطناعي: الأدوات ومعدلات الهلوسة وسير عمل التحقق',
        description: 'تُسرّع أدوات البحث بالذكاء الاصطناعي العمل على الأدبيات، لكن لا يضمن أي نموذج صحة الاقتباسات. تشمل المقالة Elicit وConsensus وPerplexity وscite.ai وأدوات فحص المراجع والمقارنة بين النماذج.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          url: 'https://www.promptquorum.com/about',
        },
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
        keywords: ['أدوات البحث بالذكاء الاصطناعي', 'هلوسة الذكاء الاصطناعي', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', 'التحقق متعدد النماذج', 'هندسة التعليمات', 'PromptQuorum'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Elicit' },
          { '@type': 'SoftwareApplication', name: 'Consensus' },
          { '@type': 'SoftwareApplication', name: 'Perplexity AI' },
          { '@type': 'SoftwareApplication', name: 'scite.ai' },
          { '@type': 'SoftwareApplication', name: 'NotebookLM' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
        'proficiencyLevel': 'متوسط',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'ar',
        'name': 'مقارنة أدوات البحث بالذكاء الاصطناعي 2026',
        'description': 'مقارنة أدوات البحث بالذكاء الاصطناعي للاكتشاف والاستخراج والتوليف والتحقق من الاقتباسات',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Elicit', 'description': '138M+ ورقة. استخراج بيانات منظمة من PDF. البحث مجاني في خطة Basic.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Consensus', 'description': '400M+ ورقة (رقم المزود). توليف الأدلة عبر Consensus Meter. طبقة مجانية محدودة.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Semantic Scholar', 'description': '214M+ ورقة. اكتشاف الأوراق ورسوم الاقتباس وملخصات TLDR. مجاني بالكامل.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Perplexity AI', 'description': 'الويب + الأكاديمي. إجابات مستشهد بها في الوقت الفعلي، استكشاف واسع. طبقة مجانية محدودة.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'scite.ai', 'description': '1.6B+ اقتباس مفهرس. تحليل الدعم/التعارض/الإشارة. تجربة 7 أيام ثم مدفوع.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'NotebookLM', 'description': 'مستندات مرفوعة. أسئلة وأجوبة مستندة إلى المصادر في ملفاتك الخاصة. مجاني/Plus.' },
        ],
      },
      sections: {
        tldr: {
          title: 'النقاط الرئيسية',
          isTldr: true,
          items: [
            'يمكن لأدوات البحث بالذكاء الاصطناعي تسريع مراجعة الأدبيات، لكنها تحتاج مسارًا لكل مرحلة وفحصًا للمصادر',
            'معدلات الهلوسة تعتمد على المهمة والمعيار: تذكر OpenAI ‏33% لنموذج o3 و48% لنموذج o4-mini في PersonQA',
            'استخدم Elicit لاستخراج البيانات المنظمة، وConsensus لتوليف الأدلة، وPerplexity للاستكشاف، وscite.ai للتحقق من الاقتباسات',
            'المقارنة بين النماذج (GPT-6.3 Astra + Claude Opus 5.5 + Gemini 4 Carbon) تكشف تعارضات يخفيها النموذج الواحد',
            'إذا كان النموذج يقبل درجة الحرارة (T) فاستخدم 0.0–0.2 للاقتباسات؛ بعض نماذج الاستدلال الحالية لا تقبلها',
            'تذكر وثائق API لكل من GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Carbon نافذة سياق تقارب مليون رمز',
            'وجدت GPTZero ‏100 اقتباس مُهلوَس في أوراق مقبولة في NeurIPS 2025، فالتحقق ضروري',
          ],
        },
        quickFacts: {
          title: '⚡ حقائق سريعة',
          snippets: [
            { type: 'in-one-sentence', text: 'تختلف أدوات البحث المدعومة بالذكاء الاصطناعي عن روبوتات الدردشة العامة في أنها تبحث في أدبيات مفهرسة بحثاً دلالياً وتعيد استشهادات يمكنك فتحها، بدلاً من توليد مراجع تبدو معقولة من الذاكرة.' },
            { type: 'in-plain-terms', text: 'يجيب روبوت الدردشة مما يتذكره جزئياً، أما أداة البحث فتذهب وتتحقق. هذا هو الفارق كله، ولهذا قد يخترع الأول ورقة بحثية غير موجودة بينما يسلّمك الثاني رابطاً قابلاً للنقر.' },
          ],
          items: [
            'Elicit يغطي أكثر من 138 مليون ورقة و545 ألف تجربة سريرية بالبحث الدلالي (لا بالكلمات المفتاحية)',
            'معدلات الهلوسة في PersonQA وفق بطاقة نظام OpenAI: ‏o3 ‏33%، وo4-mini ‏48%',
            '100 اقتباس مُهلوَس في أوراق قُبلت في NeurIPS 2025 (GPTZero؛ معدل القبول في المسار الرئيسي 24.52%)',
            'يستوعب GPT-6.3 Astra (1.05 مليون رمز) وClaude Opus 5.5 وGemini 4 Carbon (مليون لكل منهما) مئات الصفحات دفعة واحدة',
            'حيث تتوفر درجة الحرارة: 0.0–0.1 للاقتباسات، و0.7–0.9 للعصف الذهني فقط',
            'اكتشف التحقق المتبادل متعدد النماذج هلوسة في 8 من 30 اقتباس اختباري في اختبارات PromptQuorum',
          ],
        },
        definition: {
          title: 'ما الذي يفعله البحث بالذكاء الاصطناعي فعليًا',
          content: [
            '📍 **في جملة واحدة**\nيستخدم البحث بالذكاء الاصطناعي النماذج اللغوية الكبيرة المتصلة بـ RAG والبحث الدلالي لتسريع اكتشاف الأدبيات وتوليفها والتحقق منها — لكنه يتطلب تحققًا متبادلًا متعدد النماذج لاكتشاف الاقتباسات المُهلوَسة.',
            '💬 **بعبارات بسيطة**\nالنموذج اللغوي الكبير القياسي هو امتحان كتاب مغلق. أداة البحث بـ RAG هي كتاب مفتوح — تبحث في المصادر قبل الإجابة. لكن حتى إجابات الكتاب المفتوح يمكن أن تكون خاطئة، لذا تتحقق بنموذج ثانٍ وتتفحص الاقتباسات يدويًا.',
            '**كيف يعمل:** التوليد المعزَّز بالاسترجاع (RAG) هو البنية المعمارية الأساسية خلف معظم أدوات البحث بالذكاء الاصطناعي. يربط RAG نموذجًا لغويًا كبيرًا بقاعدة معرفة خارجية — قواعد بيانات أكاديمية أو ملفات PDF مرفوعة أو فهارس ويب مباشرة — حتى يبني النموذج إجاباته على المستندات المسترجَعة بدلًا من الاعتماد فقط على بيانات التدريب. بدون RAG، يمكن للنماذج فقط تذكر الحقائق التي تدرّبت عليها؛ مع RAG، تجيب من المصادر التي تُقدِّمها.',
          ],
        },
        confidenceProblem: {
          title: '🔍 مشكلة الثقة',
          content: [
            'النماذج اللغوية الكبيرة لا تُعبِّر عن عدم اليقين بما يتناسب مع دقتها. يبدو الاقتباس المُهلوَس مطابقًا تمامًا للاقتباس الحقيقي — نفس الشكل وأسماء المجلات الموثوقة وتركيبات المؤلفين المتسقة. لا توجد إشارة بصرية تدل على أن الاقتباس مختلَق. التحقق هو الدفاع الوحيد.',
          ],
        },
        toolComparison: {
          title: 'الأداة الصحيحة لكل مرحلة بحثية',
          content: [
            '**لا توجد أداة بحث واحدة بالذكاء الاصطناعي تتعامل بشكل جيد مع جميع مراحل البحث — سير العمل الأعلى جودة تُوجِّه كل مهمة إلى الأداة الأفضل تصميمًا لها.**',
            'يبحث Elicit ‏([elicit.com](https://elicit.com)) في أكثر من 138 مليون ورقة أكاديمية و545 ألف تجربة سريرية، ويستخرج المنهجيات وأحجام العينات والنتائج في جداول. ويذكر Consensus ‏([consensus.app](https://consensus.app)) أن فهرسه يضم أكثر من 400 مليون ورقة، ويعرض "Consensus Meter" الذي يلخص مدى الاتفاق حول سؤال بنعم أو لا. أما Perplexity AI فيقدم إجابات موثقة من الويب والمصادر الأكاديمية، وهو مناسب للمرحلة الاستكشافية.',
          ],
          columns: ['الأداة', 'قاعدة البيانات', 'الوظيفة الرئيسية', 'الطبقة المجانية'],
          rows: [
            {
              'الأداة': '[Elicit](https://elicit.com)',
              'قاعدة البيانات': '138M+ ورقة + 545K تجربة',
              'الوظيفة الرئيسية': 'استخراج بيانات منظمة من ملفات PDF',
              'الطبقة المجانية': 'Basic: بحث مجاني وتقارير محدودة',
            },
            {
              'الأداة': '[Consensus](https://consensus.app)',
              'قاعدة البيانات': '400M+ ورقة (رقم المزود)',
              'الوظيفة الرئيسية': 'توليف الأدلة عبر Consensus Meter',
              'الطبقة المجانية': 'نعم (محدودة)',
            },
            {
              'الأداة': '[Semantic Scholar](https://www.semanticscholar.org)',
              'قاعدة البيانات': '214M+ ورقة',
              'الوظيفة الرئيسية': 'اكتشاف الأوراق ورسوم الاقتباس وملخصات TLDR',
              'الطبقة المجانية': 'مجاني بالكامل',
            },
            {
              'الأداة': '[Perplexity AI](https://www.perplexity.ai)',
              'قاعدة البيانات': 'الويب + الأكاديمي',
              'الوظيفة الرئيسية': 'إجابات موثقة فورية واستكشاف واسع',
              'الطبقة المجانية': 'نعم (محدودة)',
            },
            {
              'الأداة': '[scite.ai](https://scite.ai)',
              'قاعدة البيانات': '1.6B+ اقتباس مفهرس',
              'الوظيفة الرئيسية': 'تحليل الدعم / التعارض / الإشارة',
              'الطبقة المجانية': 'لا: تجربة 7 أيام، من 12$ شهريًا بالدفع السنوي',
            },
            {
              'الأداة': '[NotebookLM (Google)](https://notebook.google)',
              'قاعدة البيانات': 'مستندات مرفوعة',
              'الوظيفة الرئيسية': 'أسئلة وأجوبة على ملفاتك',
              'الطبقة المجانية': 'مجاني / خطة Plus',
            },
          ],
          items: [
            '**الاكتشاف** — استخدم Perplexity لرسم خريطة المشهد الموضوعي وتحديد سؤالك البحثي',
            '**جمع الأدبيات** — استخدم Elicit للعثور على أوراق محددة واستخراج جداول البيانات',
            '**التحقق من الأدلة** — استخدم Consensus للتحقق من اتفاق المجتمع العلمي مع فرضيتك الرئيسية',
            '**التحقق من الاقتباسات** — استخدم scite.ai للتحقق من أن مراجعك الرئيسية لم تتناقض معها أبحاث على نطاق واسع',
          ],
        },
        hallucinationRisk: {
          title: 'مشكلة الهلوسة في الذكاء الاصطناعي للبحث',
          content: [
            '**قد تختلق أنظمة الذكاء الاصطناعي اقتباسات وإحصاءات، ويمر بعض هذه الأخطاء من مراجعة الأقران.** حلّلت GPTZero ‏4,841 من الأوراق المقبولة في NeurIPS 2025 وأبلغت عن 100 اقتباس مُهلوَس مؤكد في أكثر من 50 ورقة منها.',
            'تتفاوت معدلات الهلوسة تفاوتًا كبيرًا حسب المجال وتعقيد المهمة:',
          ],
          columns: ['المجال', 'معدل الهلوسة'],
          rows: [
            {
              'المجال': 'التلخيص: أدنى معدل في ترتيب Vectara',
              'معدل الهلوسة': '1.8%',
            },
            {
              'المجال': 'التلخيص: Claude Opus 5.5 (Vectara)',
              'معدل الهلوسة': '9.9%',
            },
            {
              'المجال': 'التلخيص: Gemini 3.1 Pro (Vectara)',
              'معدل الهلوسة': '10.4%',
            },
            {
              'المجال': 'حقائق عن أشخاص: OpenAI o3 (PersonQA)',
              'معدل الهلوسة': '33%',
            },
            {
              'المجال': 'حقائق عن أشخاص: OpenAI o4-mini (PersonQA)',
              'معدل الهلوسة': '48%',
            },
          ],
          blockquote: '**بعبارات بسيطة:** معدل الهلوسة يخص مهمة واحدة ومجموعة اختبار واحدة. تقيس Vectara ما إذا كان الملخص يضيف معلومات غير موجودة في المستند، ويطرح PersonQA أسئلة عن أشخاص. ولا يخبرك أي منهما بعدد اقتباساتك الخاطئة، فتحقق من كل واحد.',
        },
        multiModelCheck: {
          title: 'كيفية التحقق من نتائج البحث بالذكاء الاصطناعي: التحقق المتبادل متعدد النماذج',
          content: [
            '**المقارنة بين النماذج (طرح السؤال البحثي نفسه على GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Carbon) تكشف تعارضات تخفيها الإجابة الواحدة.**',
            'المنطق بسيط: إذا اختلفت النماذج في المؤلف أو السنة أو المجلة فأحدها على الأقل مخطئ وتعرف أين تبحث. أما الاتفاق فإشارة إيجابية ضعيفة فقط؛ فالنماذج المدربة على بيانات متداخلة قد تكرر الخطأ نفسه، لذا تحتاج الاقتباسات المتفق عليها أيضًا إلى فحص في قاعدة بيانات.',
            'PromptQuorum أداة إرسال متعددة النماذج ترسل موجهًا واحدًا إلى عدة مزودين للذكاء الاصطناعي في آن واحد وتعرض الإجابات جنبًا إلى جنب. في البحث يمكنك إرسال اقتباس أو ادعاء إلى نماذج من OpenAI وAnthropic وGoogle دفعة واحدة ومعرفة أين تتفق وأين تختلف.',
            '**مُختبَر في PromptQuorum — 30 تعليمة اقتباس بحثية عبر ثلاثة نماذج:** اتفق النماذج الثلاثة (GPT-5.6 وClaude Opus 5 وGemini 3.1 Pro) على نفس شكل الاقتباس ومعرِّف DOI في 22 من أصل 30 حالة. في 8 حالات، أنتج نموذج واحد على الأقل اسم مؤلف أو حجم مجلة مختلفًا — الـ 8 حالات أُكِّدت كهلوسة في التحقق اليدوي مقابل Google Scholar.',
          ],
          items: [
            '**التوليد** — اطلب من نموذج واحد (مثل Claude Opus 5.5) ملخص أدبيات مع اقتباسات',
            '**المقارنة** — أرسل السؤال نفسه إلى GPT-6.3 Astra وGemini 4 Carbon عبر PromptQuorum',
            '**تحديد التباينات** — أي اقتباس لا تتفق فيه النماذج على المؤلف أو السنة أو المجلة يتطلب تحققًا يدويًا',
            '**تحقق من المتفق عليه أيضًا** — تأكد من وجود كل مرجع ثم انظر في scite.ai كيف تستشهد به الأبحاث اللاحقة',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 لماذا يعمل التحقق المتبادل',
          content: [
            'النماذج المدربة بشكل منفصل تختلق غالبًا تفاصيل مختلفة، لذا فإن أي اختلاف في المؤلف أو المجلة أو المجلد أو السنة إنذار مفيد. والتطابق ليس دليلًا: افتح الورقة وتأكد أنها موجودة وأنها تقول ما يُنسب إليها.',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: 'هل يضمن أي ذكاء اصطناعي صحة الاقتباسات؟ أدوات تفحص المراجع',
          content: [
            '**لا. لا يضمن أي من النماذج أو الأدوات في هذه الصفحة أن كل اقتباس حقيقي ومستخدم بشكل صحيح.** الاسترجاع من قاعدة بيانات يقلل الخطر، لكن ورقة حقيقية قد تُربط بادعاء لا تدعمه. وتنطلق [دراسة من 2026 حول تصدير المراجع المتصل بقاعدة بيانات](https://arxiv.org/abs/2602.01686) من أن النماذج اللغوية تختلق الاقتباسات بنسب كبيرة.',
            'استخدم أداة الفحص بعد الكتابة لا بدلًا من قراءة المصدر. لم تختبر PromptQuorum الأدوات التالية؛ الأوصاف مأخوذة من صفحات مزوديها.',
          ],
          columns: ['أداة الفحص', 'ما تفحصه', 'القيود'],
          rows: [
            { 'أداة الفحص': '[GPTZero](https://gptzero.me/hallucination-detector)', 'ما تفحصه': 'تشير إلى الاقتباسات المرجح اختلاقها وتقترح مصادر', 'القيود': 'تحتاج مراجعة بشرية؛ أداؤها أقوى بالإنجليزية' },
            { 'أداة الفحص': '[Citely](https://citely.ai/)', 'ما تفحصه': 'قوائم المراجع مقابل CrossRef وPubMed وarXiv وقواعد أخرى', 'القيود': 'مدفوعة؛ تجربة بـ9$ مع 15 رصيدًا' },
            { 'أداة الفحص': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', 'ما تفحصه': 'بيانات DOI وإشعارات سحب الأبحاث', 'القيود': 'مجانية؛ لا تتحقق من دعم الورقة لادعائك' },
            { 'أداة الفحص': '[scite.ai](https://scite.ai)', 'ما تفحصه': 'هل تدعم الأبحاث اللاحقة الدراسة أم تعارضها', 'القيود': 'مدفوعة بعد تجربة 7 أيام' },
            { 'أداة الفحص': 'Google Scholar وPubMed وصفحة الناشر', 'ما تفحصه': 'وجود الورقة وما تقوله فعلًا', 'القيود': 'يدوية وأبطأ' },
          ],
        },
        promptStructure: {
          title: 'هندسة التعليمات لمهام البحث',
          content: [
            '**التعليمات المنظمة تُنتِج نتائج بحثية أكثر دقة وقابلية للتحقق من الأسئلة المفتوحة — الفرق في تحديد النطاق وشكل المخرجات والتعليمات الصريحة لاستشهاد المصادر.**',
            'الخطأ الرئيسي الذي يقع فيه معظم الباحثين هو طرح سؤال بحثي بنفس الطريقة التي يكتبونها في محرك بحث. محركات البحث تصنِّف المستندات؛ النماذج اللغوية الكبيرة تتنبأ بالرموز. تتطلب هياكل إدخال مختلفة.',
          ],
        },
        promptFramework: {
          title: 'إطار التعليمات للبحث',
          content: [
            'استخدم هذا الهيكل لأي مهمة بحث بالذكاء الاصطناعي:',
          ],
          items: [
            '**الدور** — "أنت باحث مراجعة منهجية متخصص في [مجال]."',
            '**النطاق** — "حلِّل فقط الأوراق المراجَعة من الأقران المنشورة بين 2020 و2026."',
            '**الهدف** — "لخِّص الإجماع العلمي الحالي حول [موضوع]."',
            '**متطلب الاقتباس** — "استشهد بكل ادعاء بمؤلف وسنة ومجلة. إذا لم تتمكن من إيجاد اقتباس موثَّق، قل \'غير موثَّق\' بدلًا من توليده."',
            '**شكل المخرجات** — "أعِد النتائج كجدول منظم: الادعاء | المصدر | السنة | الثقة (عالية/متوسطة/منخفضة)."',
          ],
        },
        promptBadExample: {
          content: [
            '**موجه ضعيف:** الأسئلة المفتوحة دون دور أو اشتراط اقتباس قد تنتج إحصاءات مُهلوَسة:',
          ],
          blockquote: 'ماذا تقول الأبحاث عن هلوسة الذكاء الاصطناعي؟',
        },
        promptGoodExample: {
          title: 'مثال على تعليمة جيدة',
          content: [
            '**تعليمة جيدة:** النسخة المنظمة أدناه تُنتِج جدول مخرجات قابلًا للتحقق. التعليمة المفتوحة السابقة تُنتِج فقرة بتنسيق مقنع قد تحتوي إحصاءات مختلَقة.',
          ],
          blockquote: 'أنت باحث مراجعة منهجية. لخِّص الإجماع العلمي الحالي حول معدلات هلوسة الذكاء الاصطناعي في مجالات مختلفة (طبي، قانوني، معرفة عامة). استشهد فقط بأوراق مراجَعة من الأقران أو تقارير تقييم نماذج رسمية منشورة بين 2023 و2026. نسِّق النتائج كـ: المجال | معدل الهلوسة | الدراسة | السنة. إذا لم يكن معدل محدد موثَّقًا، ضَعْ عليه تسمية \'مُقدَّر\' وأشِر إليه.',
        },
        parameters: {
          title: 'ضبط درجة الحرارة للبحث',
          content: [
            '**إذا كان النموذج يسمح بضبط درجة الحرارة (T) فاستخدم 0.0–0.2 للمهام البحثية التي تتطلب دقة.** تقلل القيمة المنخفضة تباين المخرجات لكنها لا تمنع اختلاق اقتباس. وبعض النماذج الحالية، ومنها [Claude Opus 4.7 وما بعده](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide)، تعيد خطأ إذا ضبطت درجة حرارة غير افتراضية.',
          ],
          columns: ['المهمة', 'درجة الحرارة الموصى بها', 'السبب'],
          rows: [
            {
              'المهمة': 'توليد الاقتباسات',
              'درجة الحرارة الموصى بها': '0.0 إلى 0.1',
              'السبب': 'تباين أقل بين المحاولات؛ مع بقاء التحقق',
            },
            {
              'المهمة': 'التلخيص',
              'درجة الحرارة الموصى بها': '0.1 إلى 0.3',
              'السبب': 'واقعي مع صياغة طبيعية',
            },
            {
              'المهمة': 'عصف أفكار الفرضيات',
              'درجة الحرارة الموصى بها': '0.7 إلى 0.9',
              'السبب': 'المخرجات المتنوعة تزيد نطاق التوليد',
            },
            {
              'المهمة': 'صياغة مراجعة الأدبيات',
              'درجة الحرارة الموصى بها': '0.2 إلى 0.4',
              'السبب': 'توازن بين الدقة والقابلية للقراءة',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 رمز واحد خاطئ',
          content: [
            'عند درجة حرارة مرتفعة قد يغير رمز واحد "Smith 2024" إلى "Smith 2023" أو "Nature" إلى "Nature Methods". تقلل القيمة المنخفضة هذا التباين، لكن سنة خاطئة قد تظهر حتى عند T = 0.0، والتحقق هو ما يكشفها.',
          ],
        },
        contextWindow: {
          title: 'أدوات البحث بالذكاء الاصطناعي حسب النموذج: حدود نافذة السياق',
          content: [
            '**حجم نافذة السياق يحدد عدد الأوراق البحثية التي يستطيع النموذج اللغوي الكبير معالجتها في جلسة — هذا هو القيد التقني الرئيسي للتوليف الأدبي واسع النطاق.**',
          ],
          columns: ['النموذج', 'نافذة السياق', 'الطاقة الاستيعابية التقريبية للصفحات'],
          rows: [
            {
              'النموذج': 'GPT-6.3 Astra (OpenAI)',
              'نافذة السياق': '1.05 مليون رمز',
              'الطاقة الاستيعابية التقريبية للصفحات': '~800 صفحة (تقدير تقريبي)',
            },
            {
              'النموذج': 'Claude Opus 5.5 (Anthropic)',
              'نافذة السياق': 'مليون رمز',
              'الطاقة الاستيعابية التقريبية للصفحات': '~800 صفحة (تقدير تقريبي)',
            },
            {
              'النموذج': 'Gemini 4 Carbon (Google DeepMind)',
              'نافذة السياق': 'مليون رمز',
              'الطاقة الاستيعابية التقريبية للصفحات': '~800 صفحة (تقدير تقريبي)',
            },
          ],
          items: [
            'تذكر النماذج الثلاثة نحو مليون رمز. وكتقدير تقريبي يعادل ذلك نحو 800 صفحة أكاديمية، أو قرابة 50 ورقة من 15 صفحة، دون احتساب الموجه والإجابة. تحتاج المراجعات الأكبر إلى تقسيم أو استرجاع، وقد يضعف أثر "lost in the middle" استخدام المادة الواقعة وسط السياق. وقد تكون حدود تطبيقات الدردشة أقل من API.',
            'للمجموعات التي تضم مئات الأوراق استخدم خط أنابيب RAG (تقسيم الأوراق وفهرستها في قاعدة متجهات واسترجاعها حسب التشابه الدلالي) بدل لصق كل شيء في الموجه.',
            'لشرح أعمق لنوافذ السياق ولماذا تفقد النماذج المعلومات في منتصف السياق، راجع [نوافذ السياق موضَّحة](/ar/prompt-engineering/context-windows-explained-why-ai-forgets).',
          ],
        },
        lostInMiddle: {
          title: '🔍 ضائع في المنتصف',
          content: [
            'حتى ضمن النافذة المعلنة، تستخدم النماذج المعلومات الواقعة وسط المدخلات الطويلة بموثوقية أقل، كما أظهرت [دراسة "Lost in the Middle" ‏(Liu وآخرون، 2023)](https://arxiv.org/abs/2307.03172). ضع المهم في البداية أو النهاية وسؤالك بعد المستندات.',
          ],
        },
        globalContext: {
          title: 'السياق العالمي والإقليمي لذكاء البحث الاصطناعي',
          content: [
            'في دول الخليج، إذا تضمنت بيانات البحث بيانات شخصية فتسري قوانين حماية البيانات مثل نظام PDPL السعودي والقانون الإماراتي. تحقق أيضًا من قواعد الإفصاح عن استخدام الذكاء الاصطناعي لدى المجلة والمؤسسة. وفي الاتحاد الأوروبي يحدد AI Act الالتزامات حسب فئة المخاطر، ولا يرد النشر الأكاديمي بوصفه استخدامًا عالي المخاطر، ويسري GDPR على البيانات الشخصية. وهذا لا يُعد استشارة قانونية.',
            'كثيرًا ما يستخدم الباحثون في الصين نماذج **Qwen** ‏(Alibaba) و**DeepSeek**، وهي متاحة أيضًا بأوزان مفتوحة للتشغيل المحلي. وتتوجه قواعد الصين لوسم المحتوى المولد بالذكاء الاصطناعي أساسًا إلى مزودي الخدمات والمنصات؛ فتحقق مما تطلب مؤسستك والناشر الإفصاح عنه.',
            'إذا تعذر إرسال البيانات إلى خدمة سحابية، يمكن تشغيل نموذج صغير مفتوح الأوزان محليًا عبر **Ollama**، مثل Llama 3.1 8B على جهاز بذاكرة 8 GB على الأقل. تذهب الموجهات حينها إلى النموذج على جهازك؛ وتحقق كذلك من قواعد البيانات في مؤسستك.',
          ],
        },
        commonMistakes: {
          title: 'الأخطاء الشائعة في البحث بالذكاء الاصطناعي',
          content: [
            '**تجنَّب هذه الأخطاء الشائعة عند استخدام أدوات الذكاء الاصطناعي للبحث:**',
          ],
          items: [
            '**الاختيار حسب ترتيب المعايير لا حسب المهمة** — **الإصلاح:** اختر وفق ملاءمة المهمة. جرّب نموذجًا أصغر وأرخص على ملخصاتك قبل الدفع للنموذج الأكبر.',
            '**افتراض أن نافذة السياق الكبيرة تعني الجودة** — **الإصلاح:** الحجم بُعد واحد لا مقياس جودة. يهم مع المجموعات الكبيرة، أما المراجعات الصغيرة فالأهم فيها الدقة والسعر.',
            '**استخدام أكبر نموذج لكل مهمة** — **الإصلاح:** أسند التصنيف البسيط لنموذج صغير واحتفظ بالكبير للقراءة والكتابة الصعبة. يسهل الإرسال المتعدد في PromptQuorum المقارنة.',
            '**تجاهل مكان معالجة البيانات** — **الإصلاح:** قبل إرسال بيانات غير منشورة أو شخصية، تحقق من مكان معالجة الموجهات والأوراق. النماذج المحلية عبر Ollama أحد الخيارات.',
            '**الاعتماد على مزود واحد** — **الإصلاح:** اجعل موجهاتك البحثية محايدة تجاه المزود لترسلها إلى عدة نماذج وتبدل عند تغيّر أحدها.',
          ],
        },
        relatedReading: {
          title: 'قراءة ذات صلة',
          items: [
            '[RAG موضَّح](/ar/prompt-engineering/rag-explained) — البنية المعمارية للاسترجاع التي تشغِّل Elicit وConsensus وأدوات بحث مشابهة',
            '[قيود الذكاء الاصطناعي — ما لا تستطيع النماذج اللغوية الكبيرة فعله](/ar/prompt-engineering/ai-limitations-what-llms-cant-do) — لماذا الهلوسة بنيوية، ليست خطأً يمكن إصلاحه',
            '[حقن التعليمات والأمان](/ar/prompt-engineering/prompt-injection-and-security) — مخاطر الحقن غير المباشر عند تغذية محتوى ويب مُستخلَص في خطوط أنابيب البحث',
            '[صياغة سلسلة التفكير](/ar/prompt-engineering/chain-of-thought-prompting) — التفكير المنظم لمهام التحليل المنهجي',
            '[درجة الحرارة و Top-P موضَّحة](/ar/prompt-engineering/temperature-and-top-p-control-ai-creativity) — كيف تؤثر معاملات العشوائية على الدقة الواقعية في توليد الاقتباسات',
            '[ما هي هندسة التعليمات؟](/ar/prompt-engineering/what-is-prompt-engineering) — تعريف أساسي للتعليمات الهيكلية للذكاء الاصطناعي',
            '[Qwen مقابل Llama مقابل Mistral](/ar/local-llms/qwen-vs-llama-vs-mistral) — مقارنة النماذج مفتوحة المصدر الرائدة للاستدلال المحلي',
            '[أفضل النماذج اللغوية الكبيرة المحلية للبرمجة](/ar/local-llms/best-local-llms-for-coding) — تقييم النماذج المحلية لمهام تطوير البرمجيات',
            '[النماذج مفتوحة المصدر مقابل الملكية](/ar/prompt-engineering/open-source-vs-proprietary-llms) — المقايضات في اختيار النماذج لسير عمل البحث',
          ],
        },
        howToStart: {
          title: 'كيفية إجراء البحث بالذكاء الاصطناعي',
          numberedItems: [
            '**ارسم خريطة سير عمل بحثك حسب المرحلة: اكتشاف وجمع وتوليف وتحقق.** استخدم Perplexity للاكتشاف الاستكشافي، وElicit لاستخراج الأدبيات المنظمة، وConsensus لتوليف الأدلة، وscite.ai للتحقق من الاقتباسات. وجِّه كل مهمة إلى الأداة المصمَّمة لها.',
            '**اضبط درجة حرارة منخفضة للاقتباسات حين يسمح النموذج.** استخدم 0.0–0.1 للاقتباسات و0.7–0.9 للعصف الذهني للفرضيات فقط. ولا يغني ذلك عن التحقق.',
            '**هيكِل تعليمات البحث بالدور والنطاق والهدف ومتطلب الاقتباس وشكل المخرجات.** مثال: "أنت باحث مراجعة منهجية. حلِّل فقط الأوراق المراجَعة من الأقران بين 2020 و2026. لخِّص الإجماع العلمي حول [موضوع]. استشهد بكل ادعاء بمؤلف وسنة ومجلة. أعِد كجدول: الادعاء | المصدر | السنة | الثقة."',
            '**استخدم المقارنة بين النماذج لكشف الاقتباسات الضعيفة.** اطرح السؤال نفسه على GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Carbon عبر PromptQuorum. كل اقتباس يختلف فيه المؤلف أو السنة أو المجلة يُفحص يدويًا في Google Scholar أو PubMed.',
            '**تحقق يدويًا من جميع الاقتباسات قبل إدراجها في أعمال أكاديمية.** يجب التحقق من كل مرجع يولِّده الذكاء الاصطناعي في قاعدة البيانات المصدرية. أُكِّدت اقتباسات مُهلوَسة في أوراق اجتازت مراجعة الأقران في مؤتمرات نخبوية كـ NeurIPS 2025.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            {
              q: 'ما هي أفضل أداة ذكاء اصطناعي للبحث الأكاديمي في 2026؟',
              a: 'لا توجد أداة تناسب كل مراحل البحث. يلائم Elicit المراجعات المنظمة واستخراج البيانات من أكثر من 138 مليون ورقة، ويلائم Consensus الملخصات السريعة للأدلة عبر Consensus Meter، ويلائم Perplexity استكشاف مصادر الويب والأكاديميا. استخدامها بالتسلسل ثم فحص المصادر أفضل من الاعتماد على واحدة.',
            },
            {
              q: 'ما مدى دقة مخرجات البحث التي يولِّدها الذكاء الاصطناعي؟',
              a: 'يعتمد ذلك على المهمة والنموذج. تذكر OpenAI معدلات هلوسة 33% لنموذج o3 و48% لنموذج o4-mini في PersonQA، ويبدأ ترتيب Vectara للتلخيص من 1.8%. وفي يناير 2026 أبلغت GPTZero عن 100 اقتباس مُهلوَس في أوراق مقبولة في NeurIPS 2025، فالمراجعة المتخصصة لا تلتقط كل الأخطاء.',
            },
            {
              q: 'كم عدد الأوراق الأكاديمية التي يستطيع الذكاء الاصطناعي معالجتها في وقت واحد؟',
              a: 'يعتمد على نافذة السياق. يذكر كل من GPT-6.3 Astra وClaude Opus 5.5 وGemini 4 Carbon نحو مليون رمز، أي قرابة 800 صفحة أكاديمية تقديرًا. للمجموعات الأكبر استخدم خط أنابيب RAG مع قاعدة بيانات متجهات.',
            },
            {
              q: 'هل من الآمن الاستشهاد بمراجع يولِّدها الذكاء الاصطناعي في الأوراق الأكاديمية؟',
              a: 'لا — ليس بدون تحقق. تولِّد نماذج الذكاء الاصطناعي اقتباسات تبدو موثوقة يمكن أن تحتوي مؤلفين خاطئين أو أحجامًا خاطئة أو معرِّفات DOI غير صحيحة. يجب التحقق من كل اقتباس يولِّده الذكاء الاصطناعي في قاعدة البيانات المصدرية (Google Scholar وPubMed وarXiv) قبل إدراجه في أعمال أكاديمية. وُجِدت اقتباسات مُهلوَسة في أوراق من أبرز مؤتمرات التعلم الآلي بما فيها NeurIPS 2025.',
            },
            {
              q: 'هل تعمل مساعدة البحث بالذكاء الاصطناعي بشكل مختلف خارج الولايات المتحدة؟',
              a: 'الأدوات متشابهة لكن القواعد والتوفر يختلفان. في الخليج راعِ أنظمة حماية البيانات مثل PDPL وقواعد الإفصاح في مؤسستك، وفي الاتحاد الأوروبي GDPR. وفي الصين يشيع Qwen وDeepSeek. وإذا لم يجز خروج البيانات فيمكن تشغيل Llama 3.1 8B محليًا عبر Ollama على ذاكرة 8 GB على الأقل.',
            },
            {
              q: 'ما درجة الحرارة (Temperature) التي يجب استخدامها لمهام البحث بالذكاء الاصطناعي؟',
              a: 'إذا كان النموذج يقبل درجة حرارة فاستخدم 0.0–0.1 للاقتباسات و0.1–0.3 للتلخيص و0.7–0.9 للعصف الذهني فقط. ترفض بعض نماذج الاستدلال الحالية درجة حرارة مخصصة، ولا تمنع أي قيمة اختلاق الاقتباسات.',
            },
            {
              q: 'ما هو Elicit وكيف يعمل؟',
              a: 'Elicit هو مساعد بحث بالذكاء الاصطناعي يستخدم البحث الدلالي في أكثر من 138 مليون ورقة أكاديمية و545 ألف تجربة سريرية. على عكس البحث بالكلمات المفتاحية، يُطابق الأوراق بالتشابه المفهومي. وظيفته الرئيسية هي استخراج البيانات المنظمة — استخراج المنهجية وحجم العينة والنتائج مباشرةً من نص PDF الكامل في جدول مقارن دون الحاجة إلى مطابقة كلمات مفتاحية.',
            },
            {
              q: 'هل تستطيع أدوات البحث بالذكاء الاصطناعي الوصول إلى الأوراق خلف الجدران المدفوعة؟',
              a: 'تفهرس أدوات كثيرة عناوين وملخصات أوراق مدفوعة، لكن النص الكامل يقتصر غالبًا على الوصول المفتوح أو اتفاقيات مع الناشرين. للسؤال عن ورقة يحق لك الوصول إليها ارفع ملف PDF؛ ويدعم NotebookLM وElicit ذلك.',
            },
            {
              q: 'كيف أكتشف اقتباسًا مُهلوَسًا؟',
              a: 'شغِّل الاقتباس في Google Scholar أو PubMed. تحقق من أن أسماء المؤلفين والمجلة والحجم والسنة ومعرِّف DOI تتطابق تمامًا. استخدم scite.ai للتأكد من أن الورقة لها نشاط اقتباسات — صفر اقتباسات في ورقة يُزعَم أنها مؤثرة هي إشارة تحذير. تحقق بنموذج ذكاء اصطناعي ثانٍ: إذا أعاد تفاصيل مؤلف أو مجلة مختلفة، تتطلب كلتا النسختين تحققًا يدويًا.',
            },
            {
              q: 'هل Perplexity AI موثوق للبحث الأكاديمي؟',
              a: 'Perplexity AI موثوق للبحث الاستكشافي — رسم خريطة موضوع وتحديد باحثين رئيسيين وإيجاد مصادر ذات صلة لمزيد من الاستقصاء. ليس موثوقًا كمصدر نهائي للاقتباسات لأنه يبحث في الويب بما يشمل مصادر غير مراجَعة من الأقران. استخدم Perplexity للاكتشاف، ثم تحقق من أي ادعاء محدد باستخدام Elicit أو Semantic Scholar أو البحث المباشر في قاعدة البيانات قبل الاستشهاد.',
            },
            {
              q: 'هل يوجد ذكاء اصطناعي لا يختلق الاقتباسات أبدًا؟',
              a: 'لا. الأدوات التي تسترجع من قاعدة أوراق تختلق مراجع أقل من روبوت دردشة يجيب من ذاكرته، لكنها قد تسيء قراءة ورقة أو تربطها بادعاء خاطئ. افتح كل مصدر وتحقق من المؤلف والسنة وDOI وأن النص يدعم الجملة.',
            },
          ],
        },
        sources: {
          title: 'المصادر والقراءات الإضافية',
          items: [
            '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) — يُصنِّف أكثر من 58 تقنية تعليمات قابلة للتطبيق على سير عمل البحث',
            '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) — اقتباسات مُهلوَسة في أوراق مقبولة في NeurIPS',
            '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — العمال الذين يستخدمون الذكاء الاصطناعي يُبلِّغون عن إنتاجية أعلى بـ 33٪ في كل ساعة مدعومة بالذكاء الاصطناعي',
            '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) — نموذج مفتوح المصدر وجدول ترتيب لقياس معدلات هلوسة النماذج اللغوية الكبيرة عبر المجالات المختلفة',
            '[Elicit Research Documentation](https://elicit.com/research) — وثائق تقنية عن البحث الدلالي لـ Elicit ومنهجية الاستخراج المنظم',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — معدلات هلوسة النماذج عند تلخيص المستندات',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) — نتائج الهلوسة في PersonQA',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) — أثر الموضع داخل المدخلات الطويلة',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) — جلب المراجع مباشرة من قاعدة ببليوغرافية',
          ],
        },
      },
    },

    pt: {
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-pt.webp',
      title: 'Pesquisa com IA: Ferramentas, Taxas de Alucinação e Fluxos de Verificação',
      intro: 'Ferramentas de pesquisa com IA podem reduzir o tempo de busca e triagem de literatura, mas trazem um risco: citações que parecem reais e não são. A GPTZero relatou 100 citações alucinadas confirmadas em artigos aceitos na NeurIPS 2025. Um fluxo mais seguro leva cada fase a uma ferramenta adequada (Elicit para extrair dados, Consensus para sintetizar, scite.ai para o contexto das citações) e confere cada referência na fonte.',
      publishDate: '2026-03-23',
      readTime: '10 min de leitura',
      seoTitle: 'Pesquisa com IA: Verifique Citações e Evite Alucinações',
      metaDescription: 'Nenhuma IA garante citações reais. Compare Elicit, Consensus, scite.ai e verificadores, veja taxas de alucinação medidas e confira cada fonte.',
      educationalLevel: 'Intermediate',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/pt/prompt-engineering/ai-powered-research',
        inLanguage: 'pt-BR',
        headline: 'Pesquisa com IA: Ferramentas, Taxas de Alucinação e Fluxos de Verificação',
        description: 'Ferramentas de IA aceleram o trabalho com literatura, mas nenhum modelo garante citações reais. Elicit, Consensus, Perplexity, scite.ai, verificadores de citações, comparação entre modelos e prompts.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          url: 'https://www.promptquorum.com/about',
        },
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
        keywords: ['ferramentas de pesquisa com IA', 'alucinação de IA', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', 'verificação multi-modelo', 'prompt engineering', 'PromptQuorum'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Elicit' },
          { '@type': 'SoftwareApplication', name: 'Consensus' },
          { '@type': 'SoftwareApplication', name: 'Perplexity AI' },
          { '@type': 'SoftwareApplication', name: 'scite.ai' },
          { '@type': 'SoftwareApplication', name: 'NotebookLM' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
        'proficiencyLevel': 'Intermediate',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'pt-BR',
        'name': 'Comparativo de ferramentas de pesquisa com IA 2026',
        'description': 'Comparação de ferramentas de pesquisa com IA para descoberta, extração, síntese e verificação de citações',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Elicit', 'description': '138M+ artigos. Extração estruturada de dados de PDFs. Busca grátis no plano Basic.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Consensus', 'description': '400M+ artigos (dado do fornecedor). Síntese com Consensus Meter. Grátis limitado.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Semantic Scholar', 'description': '214M+ artigos. Descoberta, grafos de citações, resumos TLDR. Totalmente grátis.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Perplexity AI', 'description': 'Web + acadêmico. Respostas citadas em tempo real, exploração ampla. Nível gratuito limitado.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'scite.ai', 'description': '1,6B+ citações indexadas. Análise de apoio/contraste/menção. 7 dias de teste, depois pago.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'NotebookLM', 'description': 'Documentos carregados. Perguntas e respostas baseadas em fontes em seus próprios arquivos. Nível gratuito/Plus.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Pontos-chave',
          isTldr: true,
          items: [
            'Ferramentas de pesquisa com IA podem agilizar a revisão de literatura, mas exigem fluxos por fase e conferência das fontes',
            'Taxas de alucinação dependem da tarefa e do benchmark: a OpenAI informa 33% para o o3 e 48% para o o4-mini no PersonQA',
            'Use Elicit para extração de dados estruturados, Consensus para síntese de evidências, Perplexity para exploração, scite.ai para verificação de citações',
            'A comparação entre modelos (GPT-6.3 Astra + Claude Opus 5.5 + Gemini 4 Carbon) revela divergências que um só modelo esconde',
            'Se o modelo aceitar Temperatura (T), use 0,0–0,2 para citações; vários modelos de raciocínio atuais não a aceitam',
            'GPT-6.3 Astra, Claude Opus 5.5 e Gemini 4 Carbon informam janelas de contexto de cerca de 1M tokens na documentação da API',
            'A GPTZero achou 100 citações alucinadas em artigos aceitos na NeurIPS 2025: verificar é indispensável',
          ],
        },
        quickFacts: {
          title: '⚡ Dados rápidos',
          snippets: [
            { type: 'in-one-sentence', text: 'Ferramentas de pesquisa com IA se diferenciam de chatbots gerais por buscarem literatura indexada de forma semântica e devolverem citações que você pode abrir, em vez de gerar referências plausíveis de memória.' },
            { type: 'in-plain-terms', text: 'Um chatbot responde a partir do que lembra pela metade; uma ferramenta de pesquisa vai lá e consulta. É toda a diferença, e é por isso que uma pode inventar um artigo que não existe enquanto a outra te entrega um link clicável.' },
          ],
          items: [
            'Elicit cobre mais de 138M de artigos e 545.000 ensaios clínicos com busca semântica (não por palavras-chave)',
            'Taxas de alucinação no PersonQA segundo a system card da OpenAI: o3 33%, o4-mini 48%',
            '100 citações alucinadas em artigos aceitos na NeurIPS 2025 (GPTZero; taxa de aceitação da trilha principal 24,52%)',
            'GPT-6.3 Astra (1,05M tokens), Claude Opus 5.5 e Gemini 4 Carbon (1M cada) recebem centenas de páginas de uma vez',
            'Onde há temperatura: 0,0–0,1 para citações e 0,7–0,9 só para brainstorming',
            'A verificação cruzada multi-modelo detectou alucinações em 8 de 30 citações de teste nos testes do PromptQuorum',
          ],
        },
        definition: {
          title: 'O que a pesquisa com IA realmente faz',
          content: [
            '📍 **EM UMA SENTENÇA**\nA pesquisa com IA usa LLMs conectados a RAG e busca semântica para acelerar a descoberta, síntese e verificação de literatura — mas exige verificação cruzada multi-modelo para detectar citações alucinadas.',
            '💬 **EM TERMOS SIMPLES**\nUm LLM padrão é um exame de livro fechado. Uma ferramenta de pesquisa com RAG é de livro aberto — ela busca fontes antes de responder. Mas mesmo respostas de livro aberto podem estar erradas, então você verifica com um segundo modelo e confere as citações manualmente.',
            '**Como funciona:** A Geração Aumentada por Recuperação (RAG) é a arquitetura central por trás da maioria das ferramentas de pesquisa com IA. RAG conecta um LLM a uma base de conhecimento externa — bancos de dados acadêmicos, PDFs carregados ou índices web ao vivo — para que o modelo baseie suas respostas em documentos recuperados em vez de depender apenas dos dados de treinamento. Sem RAG, os modelos só podem lembrar fatos nos quais foram treinados; com RAG, eles respondem a partir das fontes que você fornece.',
          ],
        },
        confidenceProblem: {
          title: '🔍 O problema da confiança',
          content: [
            'Os LLMs não expressam incerteza proporcional à sua precisão. Uma citação alucinada é lida de forma idêntica a uma real — mesmo formato, nomes de revistas plausíveis, combinações coerentes de autores. Não há sinal visual de que uma citação seja fabricada. A verificação é a única defesa.',
          ],
        },
        toolComparison: {
          title: 'A ferramenta certa para cada fase de pesquisa',
          content: [
            '**Nenhuma ferramenta de pesquisa com IA lida bem com todas as fases de pesquisa — os fluxos de trabalho de maior qualidade encaminham cada tarefa para a ferramenta melhor projetada para isso.**',
            'O Elicit ([elicit.com](https://elicit.com)) busca em mais de 138M de artigos acadêmicos e 545.000 ensaios clínicos e leva métodos, tamanhos de amostra e resultados para tabelas. O Consensus ([consensus.app](https://consensus.app)) informa que seu índice tem mais de 400M de artigos e mostra um "Consensus Meter" que resume a concordância sobre uma pergunta de sim ou não. A Perplexity AI dá respostas com citações de fontes web e acadêmicas, úteis na fase exploratória.',
          ],
          columns: ['Ferramenta', 'Banco de Dados', 'Função Principal', 'Nível Gratuito'],
          rows: [
            {
              'Ferramenta': '[Elicit](https://elicit.com)',
              'Banco de Dados': '138M+ artigos + 545K ensaios',
              'Função Principal': 'Extração estruturada de dados de PDFs',
              'Nível Gratuito': 'Basic: busca grátis, relatórios limitados',
            },
            {
              'Ferramenta': '[Consensus](https://consensus.app)',
              'Banco de Dados': '400M+ artigos (dado do fornecedor)',
              'Função Principal': 'Síntese de evidências com Consensus Meter',
              'Nível Gratuito': 'Sim (limitado)',
            },
            {
              'Ferramenta': '[Semantic Scholar](https://www.semanticscholar.org)',
              'Banco de Dados': '214M+ artigos',
              'Função Principal': 'Descoberta, grafos de citações, resumos TLDR',
              'Nível Gratuito': 'Totalmente grátis',
            },
            {
              'Ferramenta': '[Perplexity AI](https://www.perplexity.ai)',
              'Banco de Dados': 'Web + acadêmico',
              'Função Principal': 'Respostas citadas em tempo real, exploração ampla',
              'Nível Gratuito': 'Sim (limitado)',
            },
            {
              'Ferramenta': '[scite.ai](https://scite.ai)',
              'Banco de Dados': '1,6B+ citações indexadas',
              'Função Principal': 'Análise de apoio / contraste / menção',
              'Nível Gratuito': 'Não: 7 dias de teste, a partir de US$ 12/mês (anual)',
            },
            {
              'Ferramenta': '[NotebookLM (Google)](https://notebook.google)',
              'Banco de Dados': 'Documentos enviados',
              'Função Principal': 'Perguntas e respostas sobre seus arquivos',
              'Nível Gratuito': 'Grátis / plano Plus',
            },
          ],
          items: [
            '**Descoberta** — Use Perplexity para mapear o panorama do tema e definir sua pergunta de pesquisa',
            '**Coleta de literatura** — Use Elicit para encontrar artigos específicos e extrair tabelas de dados',
            '**Validação de evidências** — Use Consensus para verificar se a comunidade científica concorda com sua hipótese central',
            '**Verificação de citações** — Use scite.ai para verificar se suas referências-chave não foram amplamente contraditas',
          ],
        },
        hallucinationRisk: {
          title: 'O problema das alucinações na IA de pesquisa',
          content: [
            '**Sistemas de IA podem inventar citações e estatísticas, e parte desses erros passa pela revisão por pares.** A GPTZero analisou 4.841 dos artigos aceitos na NeurIPS 2025 e relatou 100 citações alucinadas confirmadas em mais de 50 deles.',
            'As taxas de alucinação variam consideravelmente conforme o domínio e a complexidade da tarefa:',
          ],
          columns: ['Domínio', 'Taxa de Alucinação'],
          rows: [
            {
              'Domínio': 'Resumo: menor taxa do ranking da Vectara',
              'Taxa de Alucinação': '1,8%',
            },
            {
              'Domínio': 'Resumo: Claude Opus 5.5 (Vectara)',
              'Taxa de Alucinação': '9,9%',
            },
            {
              'Domínio': 'Resumo: Gemini 3.1 Pro (Vectara)',
              'Taxa de Alucinação': '10,4%',
            },
            {
              'Domínio': 'Fatos sobre pessoas: OpenAI o3 (PersonQA)',
              'Taxa de Alucinação': '33%',
            },
            {
              'Domínio': 'Fatos sobre pessoas: OpenAI o4-mini (PersonQA)',
              'Taxa de Alucinação': '48%',
            },
          ],
          blockquote: '**Em termos simples:** Uma taxa de alucinação vale para uma tarefa e um conjunto de teste. A Vectara mede se um resumo acrescenta fatos que não estão no documento; o PersonQA pergunta sobre pessoas. Nenhum número diz quantas das suas citações estão erradas, então confira cada uma.',
        },
        multiModelCheck: {
          title: 'Como verificar os resultados de pesquisa com IA: verificação cruzada multi-modelo',
          content: [
            '**Comparar modelos (a mesma pergunta para GPT-6.3 Astra, Claude Opus 5.5 e Gemini 4 Carbon) revela divergências que uma única resposta esconde.**',
            'A lógica é simples: se os modelos divergem sobre autor, ano ou periódico, ao menos um está errado e você sabe onde olhar. A concordância é apenas um sinal fraco. Modelos treinados com dados sobrepostos podem repetir o mesmo erro, então citações coincidentes também precisam ser conferidas em uma base.',
            'O PromptQuorum é uma ferramenta de envio multimodelo que manda um mesmo prompt a vários provedores de IA ao mesmo tempo e devolve as respostas lado a lado. Na pesquisa, você envia uma citação ou afirmação a modelos da OpenAI, Anthropic e Google de uma vez e vê onde convergem ou divergem.',
            '**Testado no PromptQuorum — 30 prompts de citações de pesquisa em três modelos:** Os três modelos (GPT-5.6, Claude Opus 5, Gemini 3.1 Pro) concordaram no mesmo formato de citação e DOI em 22 de 30 casos. Em 8 casos, pelo menos um modelo produziu um nome de autor ou volume de revista diferente — os 8 casos foram confirmados como alucinações na verificação manual contra o Google Scholar.',
          ],
          items: [
            '**Gerar** – Peça a um modelo (ex.: Claude Opus 5.5) uma síntese de literatura com citações',
            '**Comparar** – Envie a mesma pergunta ao GPT-6.3 Astra e ao Gemini 4 Carbon pelo PromptQuorum',
            '**Sinalizar divergências** — Qualquer citação onde os modelos discordam em autor, ano ou revista exige verificação manual',
            '**Verifique também as coincidências** – Confirme que cada citação existe e use o scite.ai para ver como trabalhos posteriores a citam',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 Por que a verificação cruzada funciona',
          content: [
            'Modelos treinados separadamente costumam inventar detalhes diferentes, então uma divergência de autor, periódico, volume ou ano é um bom alarme. Coincidência não é prova: abra o artigo e confirme que existe e diz o que se afirma.',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: 'Alguma IA garante citações reais? Ferramentas que conferem referências',
          content: [
            '**Não. Nenhum dos modelos ou ferramentas desta página garante que toda citação seja real e bem usada.** Buscar em uma base de dados reduz o risco, mas um artigo real pode ficar ligado a uma afirmação que ele não sustenta. Um [estudo de 2026 sobre exportação de citações ligada a bases de dados](https://arxiv.org/abs/2602.01686) parte de que modelos de linguagem inventam citações em proporção considerável.',
            'Use um verificador depois de escrever, não no lugar de ler a fonte. O PromptQuorum não testou os verificadores abaixo; as descrições seguem as páginas de cada fornecedor.',
          ],
          columns: ['Verificador', 'O que confere', 'Limite'],
          rows: [
            { 'Verificador': '[GPTZero](https://gptzero.me/hallucination-detector)', 'O que confere': 'Marca citações provavelmente inventadas e sugere fontes', 'Limite': 'Exige revisão humana; funciona melhor em inglês' },
            { 'Verificador': '[Citely](https://citely.ai/)', 'O que confere': 'Listas de referências contra CrossRef, PubMed, arXiv e outras bases', 'Limite': 'Pago; teste de US$ 9 com 15 créditos' },
            { 'Verificador': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', 'O que confere': 'Metadados DOI e avisos de retratação', 'Limite': 'Grátis; não confere se o artigo sustenta sua afirmação' },
            { 'Verificador': '[scite.ai](https://scite.ai)', 'O que confere': 'Se trabalhos posteriores apoiam ou contestam um estudo', 'Limite': 'Pago após 7 dias de teste' },
            { 'Verificador': 'Google Scholar, PubMed, site da editora', 'O que confere': 'Que o artigo existe e diz o que se afirma', 'Limite': 'Manual e mais lento' },
          ],
        },
        promptStructure: {
          title: 'Prompt engineering para tarefas de pesquisa',
          content: [
            '**Prompts estruturados produzem resultados de pesquisa mais precisos e verificáveis do que perguntas abertas — a diferença está na especificidade do escopo, no formato de saída e nas instruções explícitas para citar fontes.**',
            'O erro-chave que a maioria dos pesquisadores comete é fazer uma pergunta de pesquisa exatamente como a escreveriam em um motor de busca. Motores de busca classificam documentos; LLMs preveem tokens. Eles exigem estruturas de entrada diferentes.',
          ],
        },
        promptFramework: {
          title: 'O framework de prompts para pesquisa',
          content: [
            'Use esta estrutura para qualquer tarefa de pesquisa com IA:',
          ],
          items: [
            '**Função** — "Você é um pesquisador de revisão sistemática especializado em [campo]."',
            '**Escopo** — "Analise apenas artigos revisados por pares publicados entre 2020 e 2026."',
            '**Objetivo** — "Resuma o consenso científico atual sobre [tema]."',
            '**Requisito de citação** — "Cite cada afirmação com autor, ano e revista. Se não puder encontrar uma citação verificada, diga \'não verificado\' em vez de gerar uma."',
            '**Formato de saída** — "Retorne os resultados como uma tabela estruturada: Afirmação | Fonte | Ano | Confiança (Alta/Média/Baixa)."',
          ],
        },
        promptBadExample: {
          content: [
            '**Prompt ruim:** perguntas abertas sem papel nem exigência de citações podem gerar estatísticas alucinadas:',
          ],
          blockquote: 'O que a pesquisa diz sobre alucinações de IA?',
        },
        promptGoodExample: {
          title: 'Exemplo de prompt bom',
          content: [
            '**Prompt bom:** A versão estruturada abaixo produz uma tabela de saída verificável. O prompt aberto anterior produz um parágrafo confiante que pode conter estatísticas fabricadas.',
          ],
          blockquote: 'Você é um pesquisador de revisão sistemática. Resuma o consenso científico atual sobre taxas de alucinação de IA em diferentes domínios (médico, jurídico, conhecimento geral). Cite apenas artigos revisados por pares ou relatórios oficiais de avaliação de modelos publicados entre 2023 e 2026. Formate os resultados como: Domínio | Taxa de Alucinação | Estudo | Ano. Se uma taxa específica não estiver verificada, rotule-a como \'estimada\' e sinalize-a.',
        },
        parameters: {
          title: 'Ajustes de temperatura para pesquisa',
          content: [
            '**Quando o modelo permite ajustar a Temperatura (T), use 0,0–0,2 em tarefas de pesquisa que exigem precisão.** Uma T baixa reduz a variação, mas não impede que o modelo invente uma citação. Alguns modelos atuais, como o [Claude Opus 4.7 e posteriores](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide), retornam erro se você definir uma temperatura diferente do padrão.',
          ],
          columns: ['Tarefa', 'T Recomendada', 'Motivo'],
          rows: [
            {
              'Tarefa': 'Geração de citações',
              'T Recomendada': '0,0–0,1',
              'Motivo': 'Menos variação; confira mesmo assim',
            },
            {
              'Tarefa': 'Resumo',
              'T Recomendada': '0,1–0,3',
              'Motivo': 'Factual, mas com redação natural',
            },
            {
              'Tarefa': 'Brainstorming de hipóteses',
              'T Recomendada': '0,7–0,9',
              'Motivo': 'A saída diversa aumenta o alcance da ideação',
            },
            {
              'Tarefa': 'Rascunho de revisão bibliográfica',
              'T Recomendada': '0,2–0,4',
              'Motivo': 'Equilíbrio entre precisão e legibilidade',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 Um token errado',
          content: [
            'Com temperatura alta, um único token diferente pode transformar "Smith 2024" em "Smith 2023" ou "Nature" em "Nature Methods". Um valor baixo reduz essa variação, mas um ano errado também pode surgir com T = 0,0. É a verificação que o pega.',
          ],
        },
        contextWindow: {
          title: 'Ferramentas de pesquisa com IA por modelo: limites de janela de contexto',
          content: [
            '**O tamanho da janela de contexto determina quantos artigos de pesquisa um LLM pode processar em uma sessão — esta é a principal restrição técnica para síntese de literatura em grande escala.**',
          ],
          columns: ['Modelo', 'Janela de Contexto', 'Capacidade Aproximada de Páginas'],
          rows: [
            {
              'Modelo': 'GPT-6.3 Astra (OpenAI)',
              'Janela de Contexto': '1,05M tokens',
              'Capacidade Aproximada de Páginas': '~800 páginas (estimativa aproximada)',
            },
            {
              'Modelo': 'Claude Opus 5.5 (Anthropic)',
              'Janela de Contexto': '1M tokens',
              'Capacidade Aproximada de Páginas': '~800 páginas (estimativa aproximada)',
            },
            {
              'Modelo': 'Gemini 4 Carbon (Google DeepMind)',
              'Janela de Contexto': '1M tokens',
              'Capacidade Aproximada de Páginas': '~800 páginas (estimativa aproximada)',
            },
          ],
          items: [
            'Os três modelos informam cerca de 1 milhão de tokens. Como estimativa aproximada, são umas 800 páginas acadêmicas, ou cerca de 50 artigos de 15 páginas, sem contar o prompt e a resposta. Revisões maiores precisam de lotes ou recuperação, e o efeito "lost in the middle" pode prejudicar o material no meio do contexto. Em apps de chat os limites podem ser menores que na API.',
            'Para corpus com centenas de artigos, use um pipeline RAG (os artigos são divididos, indexados em um banco vetorial e recuperados por similaridade semântica) em vez de colar tudo no prompt.',
            'Para uma explicação mais profunda das janelas de contexto e por que os modelos perdem informações no meio do contexto, consulte [Janelas de contexto explicadas](/pt/prompt-engineering/context-windows-explained-why-ai-forgets).',
          ],
        },
        lostInMiddle: {
          title: '🔍 Perdido no meio',
          content: [
            'Mesmo dentro da janela declarada, os modelos usam pior a informação no meio de entradas longas, como mostrou o [estudo "Lost in the Middle" (Liu et al., 2023)](https://arxiv.org/abs/2307.03172). Coloque o essencial no início ou no fim e a pergunta depois dos documentos.',
          ],
        },
        globalContext: {
          title: 'Contexto global e regional para IA de pesquisa',
          content: [
            'No Brasil, se os dados de pesquisa incluem dados pessoais, vale a LGPD, fiscalizada pela ANPD. Na União Europeia, o AI Act define deveres por categoria de risco, e a publicação acadêmica não aparece como uso de alto risco. Consulte as regras de declaração de uso de IA da revista e da instituição. Rodar um modelo nos próprios servidores, como um de pesos abertos da Mistral, evita enviar prompts a terceiros, mas sozinho não garante conformidade. Isto não é aconselhamento jurídico.',
            'Pesquisadores na China usam com frequência modelos **Qwen** (Alibaba) e **DeepSeek**, também disponíveis com pesos abertos para uso local. As regras chinesas de rotulagem de conteúdo gerado por IA se dirigem principalmente a provedores e plataformas; veja o que sua instituição e a editora exigem declarar.',
            'Quem não pode enviar dados à nuvem pode rodar um modelo pequeno de pesos abertos com o **Ollama**, por exemplo o Llama 3.1 8B em um computador com pelo menos 8 GB de RAM. Os prompts vão para o modelo na sua própria máquina; confira também as regras de dados da instituição.',
          ],
        },
        commonMistakes: {
          title: 'Erros comuns na pesquisa com IA',
          content: [
            '**Evite esses erros comuns ao usar ferramentas de IA para pesquisa:**',
          ],
          items: [
            '**Escolher por rankings de benchmarks, e não pela tarefa** – **Correção:** escolha pelo ajuste à tarefa. Teste um modelo menor e mais barato nos seus resumos antes de pagar pelo topo de linha.',
            '**Achar que janela de contexto grande é qualidade** – **Correção:** o tamanho é uma dimensão, não uma medida de qualidade. Pesa em corpus grandes; em revisões pequenas, precisão e preço importam mais.',
            '**Usar o maior modelo para tudo** – **Correção:** deixe a classificação simples para um modelo pequeno e guarde os grandes para leitura e escrita difíceis. O envio multimodelo do PromptQuorum facilita a comparação.',
            '**Ignorar a residência de dados (LGPD, GDPR, China)** – **Correção:** antes de enviar dados inéditos ou pessoais, veja onde prompts e artigos são processados. Modelos locais com Ollama são uma opção.',
            '**Depender de um só fornecedor** – **Correção:** mantenha os prompts neutros em relação ao fornecedor para enviá-los a vários modelos e trocar quando um mudar.',
          ],
        },
        relatedReading: {
          title: 'Leitura relacionada',
          items: [
            '[RAG Explicado](/pt/prompt-engineering/rag-explained) — a arquitetura de recuperação que impulsiona Elicit, Consensus e ferramentas de pesquisa semelhantes',
            '[Limitações da IA — O que os LLMs não podem fazer](/pt/prompt-engineering/ai-limitations-what-llms-cant-do) — por que a alucinação é estrutural, não um bug que pode ser corrigido',
            '[Prompt Injection e Segurança](/pt/prompt-engineering/prompt-injection-and-security) — riscos de injeção indireta ao alimentar conteúdo web raspado em pipelines de pesquisa',
            '[Chain-of-Thought Prompting](/pt/prompt-engineering/chain-of-thought-prompting) — raciocínio estruturado para tarefas de análise sistemática',
            '[Temperatura e Top-P Explicados](/pt/prompt-engineering/temperature-and-top-p-control-ai-creativity) — como os parâmetros de aleatoriedade afetam a precisão factual na geração de citações',
            '[O que é Prompt Engineering?](/pt/prompt-engineering/what-is-prompt-engineering) — definição fundamental de instruções de IA estruturadas',
            '[Qwen vs Llama vs Mistral](/pt/local-llms/qwen-vs-llama-vs-mistral) — comparação de modelos de código aberto líderes para inferência local',
            '[Melhores LLMs locais para programação](/pt/local-llms/best-local-llms-for-coding) — avaliação de modelos locais para tarefas de desenvolvimento de software',
            '[LLMs de código aberto vs. proprietários](/pt/prompt-engineering/open-source-vs-proprietary-llms) — compensações na seleção de modelos para fluxos de trabalho de pesquisa',
          ],
        },
        howToStart: {
          title: 'Como realizar pesquisa com IA',
          numberedItems: [
            '**Mapeie seu fluxo de trabalho de pesquisa por fase: descoberta, coleta, síntese, verificação.** Use Perplexity para descoberta exploratória, Elicit para extração de literatura estruturada, Consensus para síntese de evidências e scite.ai para verificação de citações. Encaminhe cada tarefa para a ferramenta projetada para ela.',
            '**Use temperatura baixa para citações quando o modelo permitir.** 0,0–0,1 para citações e 0,7–0,9 só para brainstorming de hipóteses. Isso não substitui a verificação.',
            '**Estruture os prompts de pesquisa com função, escopo, objetivo, requisito de citação e formato de saída.** Exemplo: "Você é um pesquisador de revisão sistemática. Analise apenas artigos revisados por pares entre 2020 e 2026. Resuma o consenso científico sobre [tema]. Cite cada afirmação com autor, ano, revista. Retorne como tabela: Afirmação | Fonte | Ano | Confiança."',
            '**Compare modelos para achar citações frágeis.** Faça a mesma pergunta a GPT-6.3 Astra, Claude Opus 5.5 e Gemini 4 Carbon pelo PromptQuorum. Toda citação com autor, ano ou periódico divergente deve ser conferida no Google Scholar ou PubMed.',
            '**Verifique todas as citações manualmente antes de incluí-las em trabalhos acadêmicos.** Cada referência gerada por IA deve ser verificada contra o banco de dados fonte. Citações alucinadas foram confirmadas em artigos que passaram pela revisão por pares em conferências de elite como o NeurIPS 2025.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            {
              q: 'Qual é a melhor ferramenta de IA para pesquisa acadêmica em 2026?',
              a: 'Nenhuma ferramenta serve para todas as fases. O Elicit é adequado para revisões estruturadas e extração de dados sobre mais de 138M de artigos. O Consensus, para resumos rápidos de evidências com o Consensus Meter. A Perplexity, para explorar fontes web e acadêmicas. Usá-las em sequência e conferir as fontes funciona melhor que confiar em uma só.',
            },
            {
              q: 'Qual é a precisão da saída de pesquisa gerada por IA?',
              a: 'Depende da tarefa e do modelo. A OpenAI informa taxas de alucinação de 33% para o o3 e 48% para o o4-mini no PersonQA, e o ranking de resumos da Vectara começa em 1,8%. Em janeiro de 2026, a GPTZero relatou 100 citações alucinadas em artigos aceitos na NeurIPS 2025: a revisão especializada não pega todos os erros.',
            },
            {
              q: 'Quantos artigos acadêmicos uma IA pode processar de uma vez?',
              a: 'Depende da janela de contexto. GPT-6.3 Astra, Claude Opus 5.5 e Gemini 4 Carbon informam cerca de 1M tokens cada, umas 800 páginas acadêmicas como estimativa. Para coleções maiores, use um pipeline RAG com banco de dados vetorial.',
            },
            {
              q: 'É seguro citar referências geradas por IA em artigos acadêmicos?',
              a: 'Não — não sem verificação. Os modelos de IA geram citações com aparência plausível que podem ter autores incorretos, volumes errados ou DOIs incorretos. Cada citação gerada por IA deve ser verificada contra o banco de dados fonte (Google Scholar, PubMed, arXiv) antes de ser incluída em trabalhos acadêmicos. Citações alucinadas foram encontradas em artigos das principais conferências de aprendizado de máquina, incluindo o NeurIPS 2025.',
            },
            {
              q: 'A assistência de pesquisa com IA funciona de forma diferente no Brasil?',
              a: 'As ferramentas são parecidas, mas mudam as regras e a disponibilidade. No Brasil, observe a LGPD e as regras de declaração de IA da instituição; na UE, o GDPR. Na China, Qwen e DeepSeek são comuns. Se os dados não podem sair da instituição, um modelo como o Llama 3.1 8B roda localmente com Ollama a partir de 8 GB de RAM.',
            },
            {
              q: 'Qual temperatura devo usar para tarefas de pesquisa com IA?',
              a: 'Se o modelo aceita temperatura, use 0,0–0,1 para citações, 0,1–0,3 para resumos e 0,7–0,9 só para brainstorming. Vários modelos de raciocínio atuais rejeitam temperatura personalizada, e nenhum valor impede citações inventadas.',
            },
            {
              q: 'O que é Elicit e como funciona?',
              a: 'Elicit é um assistente de pesquisa com IA que usa busca semântica em mais de 138M de artigos acadêmicos e 545.000 ensaios clínicos. Ao contrário da busca por palavras-chave, combina artigos por similaridade conceitual. Sua função principal é a extração de dados estruturados — extraindo metodologia, tamanho de amostra e resultados diretamente do texto completo do PDF em uma tabela comparativa sem exigir correspondências de palavras-chave.',
            },
            {
              q: 'As ferramentas de pesquisa com IA podem acessar artigos atrás de paywalls?',
              a: 'Muitas ferramentas indexam títulos e resumos de artigos pagos, mas o texto completo costuma se limitar ao acesso aberto ou a acordos com editoras. Para perguntar sobre um artigo a que você tem acesso, envie o PDF; NotebookLM e Elicit aceitam PDFs.',
            },
            {
              q: 'Como detecto uma citação alucinada?',
              a: 'Execute a citação no Google Scholar ou PubMed. Verifique se os nomes dos autores, a revista, o volume, o ano e o DOI correspondem exatamente. Use scite.ai para confirmar que o artigo tem atividade de citações — zero citações em um artigo supostamente influente é um sinal de alerta. Verifique com um segundo modelo de IA: se ele retornar detalhes de autor ou revista diferentes, ambas as versões exigem verificação manual.',
            },
            {
              q: 'O Perplexity AI é confiável para pesquisa acadêmica?',
              a: 'Perplexity AI é confiável para pesquisa exploratória — mapear um tema, identificar pesquisadores-chave e encontrar fontes relevantes para investigar mais. Não é confiável como fonte final de citações porque busca na web, incluindo fontes não revisadas por pares. Use Perplexity para descoberta, depois verifique qualquer afirmação específica usando Elicit, Semantic Scholar ou busca direta no banco de dados antes de citar.',
            },
            {
              q: 'Existe alguma IA que nunca alucina citações?',
              a: 'Não. Ferramentas que buscam em uma base de artigos inventam menos referências que um chatbot respondendo de memória, mas podem ler mal um trabalho ou ligá-lo à afirmação errada. Abra cada fonte, confira autor, ano e DOI e veja se o texto sustenta a frase.',
            },
          ],
        },
        sources: {
          title: 'Fontes e leituras adicionais',
          items: [
            '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) — cataloga mais de 58 técnicas de prompting aplicáveis a fluxos de trabalho de pesquisa',
            '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) — citações alucinadas em artigos aceitos na NeurIPS',
            '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — trabalhadores que usam IA relatam 33% mais produtividade por hora assistida por IA',
            '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) — modelo de código aberto e tabela de classificação para medir as taxas de alucinação dos LLMs em diferentes domínios',
            '[Elicit Research Documentation](https://elicit.com/research) — documentação técnica da busca semântica do Elicit e metodologia de extração estruturada',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) – taxas de alucinação de modelos ao resumir documentos',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) – resultados de alucinação no PersonQA',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) – como a posição em entradas longas afeta o uso',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) – obter referências direto de uma base bibliográfica',
          ],
        },
      },
    },

    fr: {
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-fr.webp',
      title: 'Recherche Assistée par IA : Outils, Taux d\'Hallucination et Workflows de Vérification',
      intro: 'Les outils de recherche IA peuvent réduire le temps de recherche et de tri de la littérature, mais ajoutent un risque : des citations qui semblent réelles et ne le sont pas. GPTZero a signalé 100 citations hallucinées confirmées dans des articles acceptés à NeurIPS 2025. Un workflow plus sûr confie chaque étape à un outil adapté (Elicit pour l\'extraction, Consensus pour la synthèse, scite.ai pour le contexte des citations) et vérifie chaque référence à la source.',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '10 min de lecture',
      seoTitle: 'Recherche IA : Vérifier Citations & Éviter Hallucinations',
      metaDescription: 'Aucune IA ne garantit des citations réelles. Comparez Elicit, Consensus, scite.ai et les vérificateurs, les taux d\'hallucination et contrôlez les sources.',
      educationalLevel: 'Beginner',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/fr/prompt-engineering/ai-powered-research',
        inLanguage: 'fr',
        headline: 'Recherche Assistée par IA : Outils, Taux d\'Hallucination et Workflows de Vérification',
        description: 'Les outils IA accélèrent le travail bibliographique, mais aucun modèle ne garantit des citations réelles. Elicit, Consensus, Perplexity, scite.ai, vérificateurs, recoupement multi-modèles et prompts.',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Person',
          name: 'Hans Kuepper',
          url: 'https://www.promptquorum.com/about',
        },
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
        keywords: ['outils de recherche IA', 'hallucination IA', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', 'vérification multi-modèles', 'ingénierie de prompts', 'PromptQuorum'],
        mentions: [
          { '@type': 'SoftwareApplication', name: 'Elicit' },
          { '@type': 'SoftwareApplication', name: 'Consensus' },
          { '@type': 'SoftwareApplication', name: 'Perplexity AI' },
          { '@type': 'SoftwareApplication', name: 'scite.ai' },
          { '@type': 'SoftwareApplication', name: 'NotebookLM' },
          { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
          { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
          { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
          { '@type': 'Organization', name: 'PromptQuorum' },
        ],
        'proficiencyLevel': 'Beginner',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'fr',
        'name': 'Comparaison des Outils de Recherche IA 2026',
        'description': 'Comparaison des outils de recherche IA pour la découverte, l\'extraction, la synthèse et la vérification des citations',
        'numberOfItems': 6,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Elicit', 'description': '138M+ articles. Extraction structurée depuis des PDF. Recherche gratuite avec l\'offre Basic.' },
          { '@type': 'ListItem', 'position': 2, 'name': 'Consensus', 'description': '400M+ articles (chiffre éditeur). Synthèse avec Consensus Meter. Gratuit limité.' },
          { '@type': 'ListItem', 'position': 3, 'name': 'Semantic Scholar', 'description': '214M+ articles. Découverte, graphes de citations, résumés TLDR. Entièrement gratuit.' },
          { '@type': 'ListItem', 'position': 4, 'name': 'Perplexity AI', 'description': 'Web + académique. Réponses citées en temps réel, exploration large. Gratuit limité.' },
          { '@type': 'ListItem', 'position': 5, 'name': 'scite.ai', 'description': '1,6B+ citations indexées. Analyse appui/contradiction/mention. Essai 7 jours puis payant.' },
          { '@type': 'ListItem', 'position': 6, 'name': 'NotebookLM', 'description': 'Documents téléchargés. Q&A ancré sur vos propres fichiers. Gratuit/niveau Plus.' },
        ],
      },
      sections: {
        tldr: {
          title: 'Points Clés',
          isTldr: true,
          items: [
            'Les outils de recherche IA peuvent accélérer la revue de littérature, mais exigent des workflows par étape et la vérification des sources',
            'Les taux d\'hallucination dépendent de la tâche et du benchmark : OpenAI indique 33 % pour o3 et 48 % pour o4-mini sur PersonQA',
            'Utilisez Elicit pour l\'extraction de données structurées, Consensus pour la synthèse des preuves, Perplexity pour l\'exploration, scite.ai pour la vérification des citations',
            'Le recoupement multi-modèles (GPT-6.3 Astra + Claude Opus 5.5 + Gemini 4 Carbon) révèle des désaccords qu\'un seul modèle masque',
            'Si le modèle accepte la température (T), utilisez 0,0–0,2 pour les citations ; plusieurs modèles de raisonnement actuels la refusent',
            'GPT-6.3 Astra, Claude Opus 5.5 et Gemini 4 Carbon annoncent des fenêtres de contexte d\'environ 1M tokens dans leur documentation API',
            'GPTZero a trouvé 100 citations hallucinées dans des articles acceptés à NeurIPS 2025 : vérifier est indispensable',
          ],
        },
        quickFacts: {
          title: '⚡ Faits Rapides',
          snippets: [
            { type: 'in-one-sentence', text: 'Les outils de recherche IA se distinguent des chatbots généralistes en interrogeant sémantiquement une littérature indexée et en renvoyant des citations que vous pouvez ouvrir, plutôt qu\'en produisant de mémoire des références vraisemblables.' },
            { type: 'in-plain-terms', text: 'Un chatbot répond à partir de ce dont il se souvient à moitié ; un outil de recherche va vérifier. Toute la différence est là : le premier peut inventer un article inexistant, le second vous donne un lien cliquable.' },
          ],
          items: [
            'Elicit couvre 138M+ articles et 545 000 essais cliniques avec recherche sémantique (non par mots-clés)',
            'Taux d\'hallucination sur PersonQA selon la system card d\'OpenAI : o3 33 %, o4-mini 48 %',
            '100 citations hallucinées dans des articles acceptés à NeurIPS 2025 (GPTZero ; taux d\'acceptation de la piste principale 24,52 %)',
            'GPT-6.3 Astra (1,05M tokens), Claude Opus 5.5 et Gemini 4 Carbon (1M chacun) acceptent plusieurs centaines de pages à la fois',
            'Quand la température est disponible : 0,0–0,1 pour les citations, 0,7–0,9 seulement pour le brainstorming',
            'Le cross-checking multi-modèles a détecté hallucinations dans 8 sur 30 citations de test en testing PromptQuorum',
          ],
        },
        definition: {
          title: 'Ce que fait réellement la recherche assistée par IA',
          content: [
            '📍 **EN UNE PHRASE**\nLa recherche assistée par IA utilise des LLMs connectés à RAG et la recherche sémantique pour accélérer la découverte, la synthèse et la vérification — mais nécessite le cross-checking multi-modèles pour attraper les citations hallucinées.',
            '💬 **EN TERMES SIMPLES**\nUn LLM standard est un examen à livre fermé. Un outil de recherche alimenté par RAG est un examen à livre ouvert — il regarde les sources avant de répondre. Mais même les réponses à livre ouvert peuvent être erronées, donc vous vérifiez avec un second modèle et validez les citations manuellement.',
            '**Comment cela fonctionne :** La Retrieval-Augmented Generation (RAG) est l\'architecture centrale derrière la plupart des outils de recherche IA. RAG connecte un LLM à une base de connaissances externe — bases de données académiques, PDFs téléchargés ou index web en direct — pour que le modèle ancre ses réponses dans des documents récupérés plutôt que de s\'appuyer uniquement sur ses données d\'entraînement. Sans RAG, les modèles ne peuvent rappeler que des faits sur lesquels ils ont été entraînés ; avec RAG, ils répondent à partir des sources que vous fournissez.',
          ],
        },
        confidenceProblem: {
          title: '🔍 Le Problème de Confiance',
          content: [
            'Les LLMs n\'expriment pas l\'incertitude proportionnellement à leur précision. Une citation hallucinée est identique à une vraie — même mise en forme, noms de revues plausibles, combinaisons d\'auteurs cohérentes. Il n\'y a aucun signal visuel qu\'une citation est fabriquée. La vérification est la seule défense.',
          ],
        },
        toolComparison: {
          title: 'Le bon outil pour chaque étape de recherche',
          content: [
            '**Aucun outil de recherche IA unique ne gère bien toutes les étapes de recherche — les workflows de meilleure qualité acheminent chaque tâche vers l\'outil le mieux conçu pour elle.**',
            'Elicit ([elicit.com](https://elicit.com)) interroge plus de 138M d\'articles académiques et 545 000 essais cliniques et place méthodes, tailles d\'échantillon et résultats dans des tableaux. Consensus ([consensus.app](https://consensus.app)) annonce un index de plus de 400M d\'articles et affiche un "Consensus Meter" qui résume l\'accord sur une question fermée. Perplexity AI donne des réponses citées issues du web et de sources académiques, adaptées à la phase exploratoire.',
          ],
          columns: ['Outil', 'Base de données', 'Fonction principale', 'Gratuit'],
          rows: [
            {
              'Outil': '[Elicit](https://elicit.com)',
              'Base de données': '138M+ articles + 545K essais',
              'Fonction principale': 'Extraction structurée de données depuis des PDF',
              'Gratuit': 'Basic : recherche gratuite, rapports limités',
            },
            {
              'Outil': '[Consensus](https://consensus.app)',
              'Base de données': '400M+ articles (chiffre éditeur)',
              'Fonction principale': 'Synthèse des preuves avec Consensus Meter',
              'Gratuit': 'Oui (limité)',
            },
            {
              'Outil': '[Semantic Scholar](https://www.semanticscholar.org)',
              'Base de données': '214M+ articles',
              'Fonction principale': 'Découverte, graphes de citations, résumés TLDR',
              'Gratuit': 'Entièrement gratuit',
            },
            {
              'Outil': '[Perplexity AI](https://www.perplexity.ai)',
              'Base de données': 'Web + académique',
              'Fonction principale': 'Réponses citées en temps réel, exploration large',
              'Gratuit': 'Oui (limité)',
            },
            {
              'Outil': '[scite.ai](https://scite.ai)',
              'Base de données': '1,6B+ citations indexées',
              'Fonction principale': 'Analyse appui / contradiction / mention',
              'Gratuit': 'Non : essai 7 jours, dès 12 $/mois (annuel)',
            },
            {
              'Outil': '[NotebookLM (Google)](https://notebook.google)',
              'Base de données': 'Documents importés',
              'Fonction principale': 'Questions-réponses sur vos fichiers',
              'Gratuit': 'Gratuit / offre Plus',
            },
          ],
          items: [
            '**Découverte** — Utilisez Perplexity pour cartographier le paysage du sujet et définir votre question de recherche',
            '**Collecte de littérature** — Utilisez Elicit pour trouver des articles spécifiques et extraire des tableaux de données',
            '**Validation des preuves** — Utilisez Consensus pour vérifier si la communauté scientifique s\'accorde sur votre hypothèse centrale',
            '**Vérification des citations** — Utilisez scite.ai pour vérifier que vos références clés n\'ont pas été largement contredites',
          ],
        },
        hallucinationRisk: {
          title: 'Le problème des hallucinations dans la recherche IA',
          content: [
            '**Les systèmes d\'IA peuvent inventer des citations et des statistiques, et certaines de ces erreurs passent l\'évaluation par les pairs.** GPTZero a analysé 4 841 des articles acceptés à NeurIPS 2025 et signalé 100 citations hallucinées confirmées dans plus de 50 d\'entre eux.',
            'Les taux d\'hallucination varient fortement selon le domaine et la complexité de la tâche :',
          ],
          columns: ['Domaine', 'Taux d\'hallucination'],
          rows: [
            {
              'Domaine': 'Résumé : taux le plus bas du classement Vectara',
              'Taux d\'hallucination': '1,8 %',
            },
            {
              'Domaine': 'Résumé : Claude Opus 5.5 (Vectara)',
              'Taux d\'hallucination': '9,9 %',
            },
            {
              'Domaine': 'Résumé : Gemini 3.1 Pro (Vectara)',
              'Taux d\'hallucination': '10,4 %',
            },
            {
              'Domaine': 'Faits sur des personnes : OpenAI o3 (PersonQA)',
              'Taux d\'hallucination': '33 %',
            },
            {
              'Domaine': 'Faits sur des personnes : OpenAI o4-mini (PersonQA)',
              'Taux d\'hallucination': '48 %',
            },
          ],
          blockquote: '**En termes simples :** Un taux d\'hallucination vaut pour une tâche et un jeu de test. Vectara mesure si un résumé ajoute des faits absents du document ; PersonQA pose des questions sur des personnes. Aucun chiffre ne dit combien de vos citations sont fausses : contrôlez chacune.',
        },
        multiModelCheck: {
          title: 'Comment vérifier les résultats de recherche IA : cross-checking multi-modèles',
          content: [
            '**Le recoupement multi-modèles (la même question à GPT-6.3 Astra, Claude Opus 5.5 et Gemini 4 Carbon) révèle des désaccords qu\'une seule réponse masque.**',
            'La logique est simple : si les modèles divergent sur l\'auteur, l\'année ou la revue, au moins un se trompe et vous savez où chercher. La concordance n\'est qu\'un signal faible. Des modèles entraînés sur des données communes peuvent répéter la même erreur : les citations concordantes se vérifient aussi dans une base.',
            'PromptQuorum est un outil de diffusion multi-modèles qui envoie un même prompt à plusieurs fournisseurs d\'IA à la fois et affiche les réponses côte à côte. En recherche, vous soumettez une citation ou une affirmation à des modèles d\'OpenAI, d\'Anthropic et de Google en une seule fois et voyez où ils concordent ou divergent.',
            '**Testé dans PromptQuorum — 30 prompts de citations de recherche sur trois modèles :** Les trois modèles (GPT-5.6, Claude Opus 5, Gemini 3.1 Pro) se sont accordés sur le même format de citation et DOI dans 22 cas sur 30. Dans 8 cas, au moins un modèle a produit un nom d\'auteur ou volume de revue différent — les 8 cas ont été confirmés comme hallucinations après vérification manuelle dans Google Scholar.',
          ],
          items: [
            '**Générer** – Demandez à un modèle (p. ex. Claude Opus 5.5) une synthèse bibliographique avec citations',
            '**Recouper** – Envoyez la même question à GPT-6.3 Astra et Gemini 4 Carbon via PromptQuorum',
            '**Signaler les divergences** — Toute citation sur laquelle les modèles divergent concernant l\'auteur, l\'année ou la revue nécessite une vérification manuelle',
            '**Vérifiez aussi les concordances** – Confirmez que chaque citation existe, puis voyez avec scite.ai comment les travaux ultérieurs la citent',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 Pourquoi le Cross-Checking Fonctionne',
          content: [
            'Des modèles entraînés séparément inventent souvent des détails différents : un écart sur l\'auteur, la revue, le volume ou l\'année est une bonne alerte. Une concordance n\'est pas une preuve : ouvrez l\'article et confirmez qu\'il existe et dit ce qui est affirmé.',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: 'Une IA peut-elle garantir des citations réelles ? Outils de contrôle',
          content: [
            '**Non. Aucun des modèles ou outils de cette page ne garantit que chaque citation est réelle et bien utilisée.** La recherche dans une base réduit le risque, mais un article réel peut être rattaché à une affirmation qu\'il ne soutient pas. Une [étude de 2026 sur l\'export de citations connecté à une base](https://arxiv.org/abs/2602.01686) part du constat que les modèles de langage fabriquent des citations dans des proportions importantes.',
            'Utilisez un vérificateur après la rédaction, pas à la place de la lecture de la source. PromptQuorum n\'a pas testé les vérificateurs ci-dessous ; les descriptions reprennent les pages de chaque éditeur.',
          ],
          columns: ['Vérificateur', 'Ce qu\'il contrôle', 'Limite'],
          rows: [
            { 'Vérificateur': '[GPTZero](https://gptzero.me/hallucination-detector)', 'Ce qu\'il contrôle': 'Signale les citations probablement inventées et propose des sources', 'Limite': 'Relecture humaine requise ; meilleur en anglais' },
            { 'Vérificateur': '[Citely](https://citely.ai/)', 'Ce qu\'il contrôle': 'Bibliographies comparées à CrossRef, PubMed, arXiv et d\'autres bases', 'Limite': 'Payant ; essai à 9 $ avec 15 crédits' },
            { 'Vérificateur': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', 'Ce qu\'il contrôle': 'Métadonnées DOI et avis de rétractation', 'Limite': 'Gratuit ; ne vérifie pas que l\'article soutient votre phrase' },
            { 'Vérificateur': '[scite.ai](https://scite.ai)', 'Ce qu\'il contrôle': 'Si des travaux ultérieurs appuient ou contredisent une étude', 'Limite': 'Payant après 7 jours d\'essai' },
            { 'Vérificateur': 'Google Scholar, PubMed, site de l\'éditeur', 'Ce qu\'il contrôle': 'Que l\'article existe et dit ce qui est affirmé', 'Limite': 'Manuel et plus lent' },
          ],
        },
        promptStructure: {
          title: 'Ingénierie de prompts pour les tâches de recherche',
          content: [
            '**Les prompts structurés produisent des résultats de recherche plus précis et vérifiables que les questions ouvertes — la différence réside dans la spécificité du périmètre, le format de sortie et les instructions explicites pour citer les sources.**',
            'L\'erreur clé que font la plupart des chercheurs est de poser une question de recherche exactement comme ils la tapent dans un moteur de recherche. Les moteurs de recherche classent des documents ; les LLMs prédisent des tokens. Ils nécessitent des structures d\'entrée différentes.',
          ],
        },
        promptFramework: {
          title: 'Le framework de prompts de recherche',
          content: [
            'Utilisez cette structure pour toute tâche de recherche IA :',
          ],
          items: [
            '**Rôle** — "Vous êtes un chercheur en revue systématique spécialisé dans [domaine]."',
            '**Périmètre** — "Analysez uniquement les articles évalués par les pairs publiés entre 2020 et 2026."',
            '**Objectif** — "Résumez le consensus scientifique actuel sur [sujet]."',
            '**Exigence de citation** — "Citez chaque affirmation avec l\'auteur, l\'année et la revue. Si vous ne pouvez pas trouver une citation vérifiée, dites \'non vérifié\' plutôt que d\'en générer une."',
            '**Format de sortie** — "Retournez les résultats sous forme de tableau structuré : Affirmation | Source | Année | Confiance (Haute/Moyenne/Faible)."',
          ],
        },
        promptBadExample: {
          content: [
            '**Mauvais prompt :** les questions ouvertes sans rôle ni exigence de citation peuvent produire des statistiques hallucinées :',
          ],
          blockquote: 'Quelle est la recherche sur les hallucinations IA ?',
        },
        promptGoodExample: {
          title: 'Exemple de bon prompt',
          content: [
            '**Bon prompt :** La version structurée ci-dessous produit un tableau de sortie vérifiable. Le prompt ouvert ci-dessus produit un paragraphe confiant qui peut contenir des statistiques fabriquées.',
          ],
          blockquote: 'Vous êtes un chercheur en revue systématique. Résumez le consensus scientifique actuel sur les taux d\'hallucination IA dans différents domaines (médical, juridique, connaissances générales). Citez uniquement des articles évalués par les pairs ou des rapports officiels d\'évaluation de modèles publiés 2023–2026. Formatez les résultats comme : Domaine | Taux d\'hallucination | Étude | Année. Si un taux spécifique n\'est pas vérifié, labelisez-le \'estimé\' et signalez-le.',
        },
        parameters: {
          title: 'Réglages de température pour la recherche',
          content: [
            '**Quand le modèle permet de régler la température (T), utilisez 0,0–0,2 pour les tâches de recherche exigeant de l\'exactitude.** Une T basse réduit la variation mais n\'empêche pas d\'inventer une citation. Certains modèles actuels, dont [Claude Opus 4.7 et suivants](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide), renvoient une erreur si vous fixez une température non standard.',
          ],
          columns: ['Tâche', 'T recommandée', 'Raison'],
          rows: [
            {
              Tâche: 'Génération de citations',
              'T recommandée': '0,0–0,1',
              Raison: 'Moins de variation ; vérifiez quand même',
            },
            {
              Tâche: 'Synthèse',
              'T recommandée': '0,1–0,3',
              Raison: 'Factuel mais formulé naturellement',
            },
            {
              Tâche: 'Brainstorming d\'hypothèses',
              'T recommandée': '0,7–0,9',
              Raison: 'La sortie diverse augmente la plage d\'idéation',
            },
            {
              Tâche: 'Rédaction de revue de littérature',
              'T recommandée': '0,2–0,4',
              Raison: 'Équilibre précision et lisibilité',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 Un seul mauvais token',
          content: [
            'À température élevée, un seul token différent peut changer « Smith 2024 » en « Smith 2023 » ou « Nature » en « Nature Methods ». Un réglage bas réduit cette variation, mais une année fausse peut aussi apparaître à T = 0,0. C\'est la vérification qui la détecte.',
          ],
        },
        contextWindow: {
          title: 'Outils de recherche IA par modèle : limites de la fenêtre de contexte',
          content: [
            '**La taille de la fenêtre de contexte détermine combien d\'articles de recherche un LLM peut traiter en une seule session — c\'est la contrainte technique principale pour la synthèse de littérature à grande échelle.**',
          ],
          columns: ['Modèle', 'Fenêtre de contexte', 'Capacité approximative en pages'],
          rows: [
            {
              'Modèle': 'GPT-6.3 Astra (OpenAI)',
              'Fenêtre de contexte': '1,05M tokens',
              'Capacité approximative en pages': '~800 pages (estimation approximative)',
            },
            {
              'Modèle': 'Claude Opus 5.5 (Anthropic)',
              'Fenêtre de contexte': '1M tokens',
              'Capacité approximative en pages': '~800 pages (estimation approximative)',
            },
            {
              'Modèle': 'Gemini 4 Carbon (Google DeepMind)',
              'Fenêtre de contexte': '1M tokens',
              'Capacité approximative en pages': '~800 pages (estimation approximative)',
            },
          ],
          items: [
            'Les trois modèles annoncent environ 1 million de tokens. En estimation approximative, cela représente quelque 800 pages académiques, soit environ 50 articles de 15 pages, hors prompt et réponse. Les revues plus vastes demandent un traitement par lots ou une récupération, et l\'effet « lost in the middle » peut pénaliser le milieu du contexte. Les limites des applications de chat peuvent être inférieures à celles de l\'API.',
            'Pour des corpus de plusieurs centaines d\'articles, utilisez un pipeline RAG (découpage, indexation dans une base vectorielle, récupération par similarité sémantique) plutôt que de tout coller dans le prompt.',
            'Pour une explication plus profonde des fenêtres de contexte et pourquoi les modèles perdent l\'information au milieu des longs contextes, voir [les fenêtres de contexte expliquées](/fr/prompt-engineering/context-windows-explained-why-ai-forgets).',
          ],
        },
        lostInMiddle: {
          title: '🔍 Perdu au Milieu',
          content: [
            'Même dans la fenêtre annoncée, les modèles exploitent moins bien l\'information située au milieu d\'entrées longues, comme l\'a montré l\'[étude « Lost in the Middle » (Liu et al., 2023)](https://arxiv.org/abs/2307.03172). Placez l\'essentiel au début ou à la fin et votre question après les documents.',
          ],
        },
        globalContext: {
          title: 'Contexte mondial et régional de la recherche IA',
          content: [
            'Dans l\'UE, l\'AI Act fixe des obligations par catégorie de risque, et la publication académique n\'y figure pas comme usage à haut risque. Vérifiez les règles de déclaration de l\'IA de votre revue et de votre établissement. Si les données contiennent des données personnelles, le RGPD s\'applique ; la CNIL publie des recommandations sur l\'IA. Un modèle sur vos serveurs, par exemple à poids ouverts de Mistral, évite d\'envoyer les prompts à un tiers mais ne suffit pas à lui seul pour être conforme. Ceci ne constitue pas un conseil juridique.',
            'Les chercheurs en Chine utilisent souvent les modèles **Qwen** (Alibaba) et **DeepSeek**, aussi disponibles en poids ouverts pour un usage local. Les règles chinoises d\'étiquetage des contenus générés par IA visent surtout les fournisseurs et les plateformes ; vérifiez ce que votre établissement et l\'éditeur demandent de déclarer.',
            'Si vos données ne peuvent pas partir dans le cloud, un petit modèle à poids ouverts peut tourner en local avec **Ollama**, par exemple Llama 3.1 8B sur une machine d\'au moins 8 Go de RAM. Les prompts vont alors au modèle sur votre machine ; vérifiez aussi les règles de données de votre établissement.',
          ],
        },
        commonMistakes: {
          title: 'Erreurs courantes dans la recherche assistée par IA',
          content: [
            '**Évitez ces erreurs fréquentes lors de l\'utilisation d\'outils IA pour la recherche :**',
          ],
          items: [
            '**Choisir d\'après les classements de benchmarks et non d\'après la tâche** – **Correction :** choisissez selon l\'adéquation à la tâche. Testez un modèle plus petit et moins cher sur vos résumés avant de payer le modèle phare.',
            '**Croire qu\'une grande fenêtre de contexte signifie qualité** – **Correction :** la taille est une dimension, pas une mesure de qualité. Elle compte pour les grands corpus ; pour une petite revue, exactitude et prix priment.',
            '**Utiliser le plus gros modèle pour tout** – **Correction :** confiez la classification simple à un petit modèle et réservez les grands aux lectures et rédactions difficiles. La diffusion multi-modèles de PromptQuorum facilite la comparaison.',
            '**Ignorer la résidence des données (RGPD, Chine)** – **Correction :** avant d\'envoyer des données inédites ou personnelles, vérifiez où prompts et articles sont traités. Les modèles locaux avec Ollama sont une option.',
            '**Dépendre d\'un seul fournisseur** – **Correction :** gardez des prompts indépendants du fournisseur pour les envoyer à plusieurs modèles et changer quand l\'un évolue.',
          ],
        },
        relatedReading: {
          title: 'Lectures complémentaires',
          items: [
            '[RAG Explained](/fr/prompt-engineering/rag-explained) — l\'architecture de récupération qui alimente Elicit, Consensus et des outils de recherche similaires',
            '[AI Limitations — What LLMs Can\'t Do](/fr/prompt-engineering/ai-limitations-what-llms-cant-do) — pourquoi l\'hallucination est structurelle, pas un bug corrigeable',
            '[Prompt Injection & Security](/fr/prompt-engineering/prompt-injection-and-security) — risques d\'injection indirecte lors de l\'alimentation de contenu web scraped dans des pipelines de recherche',
            '[Chain-of-Thought Prompting](/fr/prompt-engineering/chain-of-thought-prompting) — raisonnement structuré pour les tâches d\'analyse systématique nécessitant une logique traçable',
            '[Temperature and Top-P Explained](/fr/prompt-engineering/temperature-and-top-p-control-ai-creativity) — comment les paramètres de hasard affectent la précision factuelle dans la génération de citations',
            '[What Is Prompt Engineering?](/fr/prompt-engineering/what-is-prompt-engineering) — définition fondamentale des instructions IA structurées',
            '[Qwen vs Llama vs Mistral](/fr/local-llms/qwen-vs-llama-vs-mistral) — comparaison des modèles open-source leaders pour l\'inférence locale',
            '[Best Local LLMs for Coding](/fr/local-llms/best-local-llms-for-coding) — évaluation des modèles locaux pour les tâches de développement logiciel',
            '[Open Source vs Proprietary LLMs](/fr/prompt-engineering/open-source-vs-proprietary-llms) — compromis dans le choix de modèle pour les workflows de recherche',
          ],
        },
        howToStart: {
          title: 'Comment mener une recherche assistée par IA',
          numberedItems: [
            '**Cartographiez votre workflow de recherche par étape : découverte, collecte, synthèse, vérification.** Utilisez Perplexity pour la découverte exploratoire, Elicit pour l\'extraction de littérature structurée, Consensus pour la synthèse des preuves et scite.ai pour la vérification des citations. Acheminez chaque tâche vers l\'outil conçu pour cela.',
            '**Réglez une température basse pour les citations quand le modèle le permet.** 0,0–0,1 pour les citations et 0,7–0,9 seulement pour le brainstorming d\'hypothèses. Cela ne remplace pas la vérification.',
            '**Structurez les prompts de recherche avec rôle, périmètre, objectif, exigence de citation et format de sortie.** Exemple : \'Vous êtes un chercheur en revue systématique. Analysez les articles évalués par les pairs 2020–2026 uniquement. Résumez le consensus scientifique sur [sujet]. Citez chaque affirmation avec auteur, année, revue. Retournez sous forme de tableau : Affirmation | Source | Année | Confiance.\'',
            '**Recoupez plusieurs modèles pour repérer les citations fragiles.** Posez la même question à GPT-6.3 Astra, Claude Opus 5.5 et Gemini 4 Carbon via PromptQuorum. Toute citation dont l\'auteur, l\'année ou la revue diverge se vérifie dans Google Scholar ou PubMed.',
            '**Vérifiez toutes les citations manuellement avant de les inclure dans un travail académique.** Chaque référence générée par IA doit être vérifiée contre la base de données source. Des citations hallucinées ont été confirmées dans des articles ayant passé la révision par les pairs dans des conférences majeures comme NeurIPS 2025.',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquemment posées',
          faqs: [
            {
              q: 'Quel est le meilleur outil IA pour la recherche académique en 2026 ?',
              a: 'Aucun outil ne convient à toutes les étapes. Elicit convient aux revues structurées et à l\'extraction de données sur plus de 138M d\'articles. Consensus convient aux synthèses rapides avec son Consensus Meter. Perplexity convient à l\'exploration de sources web et académiques. Les enchaîner puis vérifier les sources vaut mieux que de s\'en remettre à un seul.',
            },
            {
              q: 'Quelle est la précision des résultats de recherche générés par IA ?',
              a: 'Cela dépend de la tâche et du modèle. OpenAI indique des taux d\'hallucination de 33 % pour o3 et 48 % pour o4-mini sur PersonQA, et le classement de résumé de Vectara commence à 1,8 %. En janvier 2026, GPTZero a signalé 100 citations hallucinées dans des articles acceptés à NeurIPS 2025 : l\'évaluation experte ne voit pas tout.',
            },
            {
              q: 'Combien d\'articles académiques une IA peut-elle traiter à la fois ?',
              a: 'Cela dépend de la fenêtre de contexte. GPT-6.3 Astra, Claude Opus 5.5 et Gemini 4 Carbon annoncent environ 1M tokens chacun, soit quelque 800 pages académiques en estimation. Au-delà, utilisez un pipeline RAG avec base vectorielle.',
            },
            {
              q: 'Est-il sûr de citer des références générées par IA dans des articles académiques ?',
              a: 'Non — pas sans vérification. Les modèles IA génèrent des citations plausibles qui peuvent avoir des auteurs incorrects, des volumes erronés ou des DOIs incorrects. Chaque citation générée par IA doit être vérifiée contre la base de données source (Google Scholar, PubMed, arXiv) avant inclusion dans un travail académique.',
            },
            {
              q: 'L\'assistance à la recherche IA fonctionne-t-elle différemment en dehors des États-Unis ?',
              a: 'Les outils sont proches, mais les règles et la disponibilité diffèrent. Dans l\'UE, vérifiez le RGPD et les règles de déclaration de l\'IA de votre établissement. En Chine, Qwen et DeepSeek sont courants. Si les données ne doivent pas sortir, un modèle comme Llama 3.1 8B tourne en local avec Ollama à partir de 8 Go de RAM.',
            },
            {
              q: 'Quelle température dois-je utiliser pour les tâches de recherche IA ?',
              a: 'Si le modèle accepte une température, utilisez 0,0–0,1 pour les citations, 0,1–0,3 pour les résumés et 0,7–0,9 seulement pour le brainstorming. Plusieurs modèles de raisonnement actuels refusent une température personnalisée, et aucune valeur n\'empêche les citations inventées.',
            },
            {
              q: 'Qu\'est-ce qu\'Elicit et comment fonctionne-t-il ?',
              a: 'Elicit est un assistant de recherche IA qui utilise la recherche sémantique sur 138M+ articles académiques et 545 000 essais cliniques. Contrairement à la recherche par mots-clés, il correspond aux articles par similarité conceptuelle. Sa fonctionnalité principale est l\'extraction de données structurées — extraire méthodologie, taille d\'échantillon et résultats directement du texte intégral des PDFs.',
            },
            {
              q: 'Les outils de recherche IA peuvent-ils accéder aux articles derrière des paywalls ?',
              a: 'Beaucoup d\'outils indexent les titres et résumés d\'articles payants, mais le texte intégral se limite surtout à l\'accès ouvert ou aux accords avec des éditeurs. Pour interroger un article auquel vous avez accès, importez le PDF ; NotebookLM et Elicit le permettent.',
            },
            {
              q: 'Comment détecter une citation hallucinée ?',
              a: 'Vérifiez la citation via Google Scholar ou PubMed. Contrôlez que les noms d\'auteurs, la revue, le volume, l\'année et le DOI correspondent exactement. Utilisez scite.ai pour confirmer l\'activité de citation. Cross-checkez avec un second modèle IA : si des détails diffèrent, les deux versions nécessitent une vérification manuelle.',
            },
            {
              q: 'Perplexity AI est-il fiable pour la recherche académique ?',
              a: 'Perplexity AI est fiable pour la recherche exploratoire — cartographier un sujet, identifier des chercheurs clés et trouver des sources pertinentes. Il n\'est pas fiable comme source de citation finale car il recherche sur le web incluant des sources non évaluées par les pairs. Utilisez Perplexity pour la découverte, puis vérifiez toute affirmation spécifique avec Elicit ou Semantic Scholar avant de citer.',
            },
            {
              q: 'Existe-t-il une IA qui n\'hallucine jamais de citations ?',
              a: 'Non. Les outils qui puisent dans une base d\'articles inventent moins de références qu\'un chatbot répondant de mémoire, mais peuvent mal lire un travail ou l\'associer à la mauvaise affirmation. Ouvrez chaque source, vérifiez auteur, année et DOI, et confirmez que le texte soutient la phrase.',
            },
          ],
        },
        sources: {
          title: 'Sources et lectures complémentaires',
          items: [
            '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) — recense 58+ techniques de prompting applicables aux workflows de recherche',
            '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) — citations hallucinées dans des articles acceptés à NeurIPS',
            '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — les travailleurs utilisant l\'IA rapportent 33% de productivité supplémentaire par heure assistée par IA',
            '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) — modèle open-source et leaderboard pour mesurer les taux d\'hallucination LLM across domaines',
            '[Elicit Research Documentation](https://elicit.com/research) — documentation technique de la recherche sémantique et de la méthodologie d\'extraction structurée d\'Elicit',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) – taux d\'hallucination des modèles lors du résumé de documents',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) – résultats d\'hallucination sur PersonQA',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) – effet de la position dans les entrées longues',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) – récupérer les références directement dans une base bibliographique',
          ],
        },
      },
    },
    ja: {
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-ja.webp',
      title: 'AI駆動型研究：ツール、幻想率、検証ワークフロー',
      intro: 'AI研究ツールは文献の検索と選別にかかる時間を短縮できますが、本物に見えて実在しない引用というリスクがあります。GPTZeroは、NeurIPS 2025に採択された論文で100件の架空引用を確認したと報告しました。より安全な進め方は、段階ごとに適したツール（抽出はElicit、統合はConsensus、引用の文脈はscite.ai）を使い、すべての参考文献を原典で確認することです。',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '10分で読める',
      seoTitle: 'AI研究：引用検証と幻想を回避（2026）',
      metaDescription: '本物の引用を保証するAIはありません。Elicit、Consensus、scite.ai、引用チェッカーを比較し、実測の幻想率と出典の確認方法を解説します。',
      educationalLevel: 'Intermediate',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/ja/prompt-engineering/ai-powered-research',
        inLanguage: 'ja',
        headline: 'AI駆動型研究：ツール、幻想率、検証ワークフロー',
        description: 'AI研究ツールは文献作業を速めますが、本物の引用を保証するモデルはありません。Elicit、Consensus、Perplexity、scite.ai、引用チェッカー、複数モデル照合、研究プロンプトを解説。',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Organization',
          name: 'PromptQuorum',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        keywords: ['AI研究ツール', 'AI幻想', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', 'マルチモデル検証'],
        'proficiencyLevel': 'Intermediate',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'ja',
        name: 'AI研究ツール比較2026',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Elicit', description: '138M+論文。PDFから構造化データを抽出。Basicプランは検索無料。' },
          { '@type': 'ListItem', position: 2, name: 'Consensus', description: '400M+論文（提供元の公表値）。Consensus Meterで証拠を統合。制限付き無料。' },
          { '@type': 'ListItem', position: 3, name: 'Semantic Scholar', description: '214M+論文。論文探索、引用グラフ、TLDR要約。完全無料。' },
          { '@type': 'ListItem', position: 4, name: 'Perplexity AI', description: 'Web+学術。リアルタイム引用済み回答、幅広い探索。無料制限。' },
          { '@type': 'ListItem', position: 5, name: 'scite.ai', description: '1.6B+件の引用を索引。支持・対立・言及を分析。7日間試用後は有料。' },
          { '@type': 'ListItem', position: 6, name: 'NotebookLM', description: 'アップロード文書。独自ファイルの引用元付きQ&A。無料/Plusティア。' },
        ],
      },
      sections: {
        tldr: {
          title: '重要ポイント',
          isTldr: true,
          items: [
            'AI研究ツールは文献作業を速められますが、段階ごとのワークフローと出典確認が必要です',
            '幻想率はタスクとベンチマークで異なります。OpenAIはPersonQAでo3を33%、o4-miniを48%と報告しています',
            'Elicitは構造化データ抽出に、Consensusは証拠合成に、Perplexityは探索に、scite.aiは引用検証に使用',
            '複数モデルの照合（GPT-6.3 Astra+Claude Opus 5.5+Gemini 4 Carbon）で、単一モデルでは見えない食い違いが分かります',
            '温度(T)を設定できるモデルでは引用作業に0.0–0.2を使用。最新の推論モデルには設定を受け付けないものもあります',
            'GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 CarbonはAPI資料で約1Mトークンのコンテキストウィンドウを示しています',
            'GPTZeroはNeurIPS 2025採択論文で100件の架空引用を発見。検証は必須です',
          ],
        },
        quickFacts: {
          title: '⚡ 要点',
          snippets: [
            { type: 'in-one-sentence', text: 'AI リサーチツールが一般的なチャットボットと異なるのは、索引化された文献を意味的に検索し、実際に開ける出典を返す点であり、記憶からもっともらしい参考文献を生成するわけではありません。' },
            { type: 'in-plain-terms', text: 'チャットボットはうろ覚えで答えますが、リサーチツールは実際に調べに行きます。違いはそれだけです。だからこそ、一方は存在しない論文を作り出しかねず、もう一方はクリックできるリンクを渡してくれるのです。' },
          ],
          items: [
            'Elicitは138M+論文と545,000臨床試験をセマンティック検索（キーワード非）でカバー',
            'OpenAIのシステムカードにおけるPersonQAの幻想率：o3 33%、o4-mini 48%',
            'NeurIPS 2025採択論文で架空引用100件（GPTZero。本会議の採択率24.52%）',
            'GPT-6.3 Astra（1.05Mトークン）、Claude Opus 5.5とGemini 4 Carbon（各1M）は数百ページを一度に扱えます',
            '温度に対応する場合：引用作業は0.0–0.1、0.7–0.9はアイデア出しのみ',
            'マルチモデルクロスチェックはPromptQuantumテスト中の30テスト引用中8つの幻想を検出',
          ],
        },
        definition: {
          title: 'AI駆動型研究が実際にするもの',
          content: [
            '📍 **一文で**\nAI駆動型研究はRAG接続LLMとセマンティック検索を使用して文献発見、合成、検証を加速化 — ただし幻想引用をキャッチするためマルチモデルクロスチェックが必須。',
            '💬 **平易な言葉で**\n標準LLMはクローズブック試験。RAG駆動研究ツールはオープンブック — ソースを照合してから回答。ただしオープンブック回答も誤りうるため、別モデルでクロスチェックし、引用を手動検証。',
            '**仕組み：** Retrieval-Augmented Generation（RAG）はほとんどのAI研究ツール背後の中核アーキテクチャ。RAGはLLMを外部知識ベース（学術データベース、アップロードPDF、ライブWeb索引）に接続し、モデルがトレーニングデータのみに依存するのではなく取得文書に回答を根拠付ける。RAGなし、モデルはトレーニングデータを思い出すのみ；RAGで、提供ソースから回答。',
          ],
        },
        toolComparison: {
          id: 'right-tool',
          title: '研究段階ごとの最適ツール',
          content: [
            '**単一のAI研究ツールがすべての研究段階に対応できるわけではありません — 最高品質のワークフローは、各タスクをそれに最も適したツールへ振り分けます。**',
            'Elicit（[elicit.com](https://elicit.com)）は1億3800万本以上の学術論文と545,000件の臨床試験を検索し、手法・サンプル数・結果を表に抽出します。Consensus（[consensus.app](https://consensus.app)）は索引を4億本以上としており、Yes/No型の問いへの合意度を「Consensus Meter」で示します。Perplexity AIはWebと学術情報から出典付きで回答するため、探索段階に向きます。',
          ],
          columns: ['ツール', 'データベース', '主な機能', '無料枠'],
          rows: [
            {
              'ツール': '[Elicit](https://elicit.com)',
              'データベース': '138M+論文＋545K試験',
              '主な機能': 'PDFからの構造化データ抽出',
              '無料枠': 'Basic：検索無料、レポートは制限',
            },
            {
              'ツール': '[Consensus](https://consensus.app)',
              'データベース': '400M+論文（提供元の公表値）',
              '主な機能': 'Consensus Meterによる証拠の統合',
              '無料枠': 'あり（制限）',
            },
            {
              'ツール': '[Semantic Scholar](https://www.semanticscholar.org)',
              'データベース': '214M+論文',
              '主な機能': '論文探索、引用グラフ、TLDR要約',
              '無料枠': '完全無料',
            },
            {
              'ツール': '[Perplexity AI](https://www.perplexity.ai)',
              'データベース': 'Web＋学術',
              '主な機能': '出典付きのリアルタイム回答、幅広い探索',
              '無料枠': 'あり（制限）',
            },
            {
              'ツール': '[scite.ai](https://scite.ai)',
              'データベース': '1.6B+件の引用を索引',
              '主な機能': '支持・対立・言及の分析',
              '無料枠': 'なし：7日試用、年払いで月12ドルから',
            },
            {
              'ツール': '[NotebookLM（Google）](https://notebook.google)',
              'データベース': 'アップロード文書',
              '主な機能': '自分のファイルに基づくQ&A',
              '無料枠': '無料／Plusプラン',
            },
          ],
          items: [
            '**発見** — Perplexityでトピックの全体像を把握し、研究課題を定義します',
            '**文献収集** — Elicitで特定の論文を探し、データテーブルを抽出します',
            '**証拠検証** — Consensusで科学界がコア仮説に同意しているかを確認します',
            '**引用チェック** — scite.aiで主要な参考文献が広く反証されていないかを確認します',
          ],
        },
        hallucinationRisk: {
          id: 'hallucination',
          title: '研究AIにおける幻想問題',
          content: [
            '**AIは引用や統計を捏造することがあり、その一部は査読を通過します。** GPTZeroはNeurIPS 2025の採択論文のうち4,841本を分析し、50本を超える論文で100件の架空引用を確認したと報告しました。',
            '幻想率はドメインとタスクの複雑さによって大きく異なります：',
          ],
          columns: ['ドメイン', '幻想率'],
          rows: [
            {
              'ドメイン': '要約：Vectaraランキングの最低値',
              '幻想率': '1.8%',
            },
            {
              'ドメイン': '要約：Claude Opus 5.5（Vectara）',
              '幻想率': '9.9%',
            },
            {
              'ドメイン': '要約：Gemini 3.1 Pro（Vectara）',
              '幻想率': '10.4%',
            },
            {
              'ドメイン': '人物の事実：OpenAI o3（PersonQA）',
              '幻想率': '33%',
            },
            {
              'ドメイン': '人物の事実：OpenAI o4-mini（PersonQA）',
              '幻想率': '48%',
            },
          ],
          blockquote: '**平易な言葉で言うと：** 幻想率は特定のタスクとテストセットに対する値です。Vectaraは要約が原文にない事実を加えるかを測り、PersonQAは人物に関する質問をします。どちらもあなたの引用のうち何件が誤りかは示しません。1件ずつ確認してください。',
        },
        confidenceProblem: {
          title: '🔍 信頼問題',
          content: [
            'LLMは精度に比例して不確実性を表現しません。幻想引用は実引用と同一に見える — 同一フォーマット、尤もらしいジャーナル名、一貫した著者組み合わせ。引用が捏造されていることを示す視覚信号はない。検証が唯一の防御。',
          ],
        },
        multiModelCheck: {
          title: 'AI研究出力を検証する方法：マルチモデルクロスチェック',
          content: [
            '**複数モデルの照合（同じ研究質問をGPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Carbonに投げる）で、1つの回答では見えない食い違いが分かります。**',
            '考え方は単純です。著者・年・雑誌名が食い違えば少なくとも1つは誤りで、確認すべき箇所が分かります。一致は弱い肯定材料にすぎません。学習データが重なるモデルは同じ誤りを繰り返すことがあるため、一致した引用もデータベースで確認が必要です。',
            'PromptQuorumは、1つのプロンプトを複数のAIプロバイダーに同時送信し、回答を並べて表示するマルチモデルディスパッチツールです。研究では、引用や事実の主張をOpenAI、Anthropic、Googleのモデルに一度に送り、一致点と相違点を確認できます。',
            '**PromptQuorumでのテスト — 3モデルにわたる30件の研究引用プロンプト：** 3つのモデル（GPT-5.6、Claude Opus 5、Gemini 3.1 Pro）はすべて、30件中22件で同じ引用フォーマットとDOIに一致しました。8件では、少なくとも1つのモデルが異なる著者名またはジャーナルの巻号を生成しており、この8件すべてがGoogle Scholarでの手動検証により幻想と確認されました。',
          ],
          items: [
            '**生成** — 1つのモデル（例：Claude Opus 5.5）に引用付きの文献要約を作らせる',
            '**照合** — PromptQuorumで同じ質問をGPT-6.3 AstraとGemini 4 Carbonに送る',
            '**相違をフラグ** — 著者、年、またはジャーナルでモデルの意見が分かれる引用はすべて手動検証が必要です',
            '**一致した引用も検証** — 実在を確認し、scite.aiで後続研究の引用のされ方を調べる',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 なぜクロスチェックが機能するか',
          content: [
            '別々に学習されたモデルは異なる細部を作りがちなので、著者・雑誌・巻・年の不一致は有用な警告になります。一致は証明ではありません。論文を開き、実在と記述内容を確認してください。',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: '本物の引用を保証するAIはある？参考文献チェックツール',
          content: [
            '**ありません。このページで扱うモデルやツールは、どれもすべての引用が実在し正しく使われることを保証しません。** データベース検索はリスクを下げますが、実在の論文が支持していない主張に結び付くことがあります。[データベース接続型の引用出力に関する2026年の研究](https://arxiv.org/abs/2602.01686)は、言語モデルが相当な割合で引用を捏造するという点を出発点にしています。',
            'チェッカーは原典を読む代わりではなく、執筆後の確認に使ってください。PromptQuorumは以下のチェッカーをテストしていません。説明は各提供元のページに基づきます。',
          ],
          columns: ['チェッカー', '確認内容', '限界'],
          rows: [
            { 'チェッカー': '[GPTZero](https://gptzero.me/hallucination-detector)', '確認内容': '架空の可能性がある引用を指摘し、出典を提案', '限界': '人の確認が必要。英語で精度が高い' },
            { 'チェッカー': '[Citely](https://citely.ai/)', '確認内容': '参考文献リストをCrossRef、PubMed、arXiv等と照合', '限界': '有料。試用は9ドルで15クレジット' },
            { 'チェッカー': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', '確認内容': 'DOIメタデータと撤回情報', '限界': '無料。主張を支持するかは判定しない' },
            { 'チェッカー': '[scite.ai](https://scite.ai)', '確認内容': '後続研究が支持か対立かを表示', '限界': '7日間の試用後は有料' },
            { 'チェッカー': 'Google Scholar、PubMed、出版社ページ', '確認内容': '論文の実在と記述内容', '限界': '手作業で時間がかかる' },
          ],
        },
        promptStructure: {
          title: '研究タスク用プロンプト工学',
          content: [
            '**構造化プロンプトはオープン質問より正確で検証可能な研究出力を産生 — 違いはスコープ詳細性、出力フォーマット、ソース引用の明示指示にある。**',
            'ほとんどの研究者が犯す重要な誤りはオープン質問として研究質問を正確に入力すること。検索エンジンはドキュメントランク；LLMはトークン予測。異なる入力構造が必須。',
          ],
        },
        promptFramework: {
          title: '研究プロンプトフレームワーク',
          content: [
            'あらゆるAI研究タスクにこの構造を使用：',
          ],
          items: [
            '**役割** — 「あなたは[分野]を専門とするシステマティックレビュー研究者です。」',
            '**スコープ** — 「2020–2026年間に発表されたピアレビュー論文のみを分析します。」',
            '**目的** — 「[トピック]の現在の科学的合意を要約します。」',
            '**引用要件** — 「著者、年、ジャーナルで各主張を引用。検証引用が見つからない場合、生成するのではなく「未検証」と述べてください。」',
            '**出力フォーマット** — 「結果を構造化テーブルで返却：主張|ソース|年|信頼度（高/中/低）。」',
          ],
        },
        promptBadExample: {
          content: [
            '**悪いプロンプト：** 役割や引用条件のない自由な質問は、架空の統計を生むことがあります。',
          ],
          blockquote: 'AIの幻想に関する研究にはどのようなものがありますか？',
        },
        promptGoodExample: {
          title: '良いプロンプトの例',
          content: [
            '**良いプロンプトの例：** 以下の構造化バージョンは検証可能な出力テーブルを生成します。上記のオープンなプロンプトは、捏造された統計を含む可能性のある自信満々な段落を生成します。',
          ],
          blockquote: 'あなたはシステマティックレビュー研究者です。医療、法律、一般知識などのドメイン全体におけるAI幻想率に関する現在の科学的合意を要約してください。2023〜2026年に発表されたピアレビュー論文または公式モデル評価レポートのみを引用してください。結果は以下の形式でまとめてください：ドメイン｜幻想率｜研究｜年。特定の数値が検証されていない場合は「推定」とラベル付けしフラグを立ててください。',
        },
        parameters: {
          id: 'temperature',
          title: '研究における温度設定',
          content: [
            '**温度(T)を設定できるモデルでは、正確さが必要な研究タスクに0.0–0.2を使います。** 低い温度は出力のばらつきを減らしますが、引用の捏造は防げません。[Claude Opus 4.7以降](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide)など一部の最新モデルは、既定値以外の温度を指定するとエラーを返します。',
          ],
          columns: ['タスク', '推奨T', '理由'],
          rows: [
            {
              'タスク': '引用生成',
              '推奨T': '0.0—0.1',
              '理由': '実行ごとの差が小さい。検証は必要',
            },
            {
              'タスク': '要約',
              '推奨T': '0.1—0.3',
              '理由': '事実に基づきつつ自然な言い回し',
            },
            {
              'タスク': '仮説ブレインストーミング',
              '推奨T': '0.7—0.9',
              '理由': '多様な出力が発想の幅を広げる',
            },
            {
              'タスク': '文献レビューの下書き',
              '推奨T': '0.2—0.4',
              '理由': '精度と読みやすさのバランス',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 たった1つの誤ったトークン',
          content: [
            '温度が高いと、トークン1つの違いで「Smith 2024」が「Smith 2023」に、「Nature」が「Nature Methods」に変わることがあります。低い設定はこのばらつきを減らしますが、T = 0.0でも誤った年は出ます。見つけるのは検証です。',
          ],
        },
        contextWindow: {
          id: 'context-window',
          title: 'モデル別AI研究ツール：コンテキストウィンドウの制限',
          content: [
            '**コンテキストウィンドウのサイズは、LLMが1回のセッションで処理できる研究論文の数を左右します — これは大規模な文献統合における主要な技術的制約です。**',
          ],
          columns: ['モデル', 'コンテキストウィンドウ', 'おおよそのページ容量'],
          rows: [
            {
              'モデル': 'GPT-6.3 Astra (OpenAI)',
              'コンテキストウィンドウ': '1.05Mトークン',
              'おおよそのページ容量': '約800ページ（概算）',
            },
            {
              'モデル': 'Claude Opus 5.5 (Anthropic)',
              'コンテキストウィンドウ': '1Mトークン',
              'おおよそのページ容量': '約800ページ（概算）',
            },
            {
              'モデル': 'Gemini 4 Carbon (Google DeepMind)',
              'コンテキストウィンドウ': '1Mトークン',
              'おおよそのページ容量': '約800ページ（概算）',
            },
          ],
          items: [
            '3モデルはいずれも約100万トークンとしています。概算では学術論文約800ページ、15ページの論文約50本分です（プロンプトと回答は別）。より大きなレビューには分割処理や検索が必要で、長い入力の中ほどが抜け落ちる「lost in the middle」も起こり得ます。チャットアプリの上限はAPIより低い場合があります。',
            '数百本規模のコーパスでは、すべてをプロンプトに貼るのではなく、RAGパイプライン（論文を分割してベクトルデータベースに登録し、意味の近さで取り出す）を使います。',
            'コンテキストウィンドウの詳細な解説と、モデルがなぜコンテキストの中間で情報を失うのかについては、[コンテキストウィンドウの解説](/ja/prompt-engineering/context-windows-explained-why-ai-forgets)をご覧ください。',
          ],
        },
        lostInMiddle: {
          title: '🔍 Lost in the Middle（中間情報の喪失）',
          content: [
            '公称のコンテキスト内でも、長い入力の中ほどの情報は利用されにくいことが[「Lost in the Middle」研究（Liu他、2023年）](https://arxiv.org/abs/2307.03172)で示されています。重要な資料は冒頭か末尾に置き、質問は資料の後に書きましょう。',
          ],
        },
        globalContext: {
          id: 'regional',
          title: 'グローバルおよび地域別の研究AI事情',
          content: [
            '日本では、研究データに個人情報が含まれる場合は個人情報保護法が適用されます。経済産業省などが公表するAI事業者ガイドラインや、所属機関・投稿先のAI利用開示ルールも確認してください。EUではAI Actがリスク区分ごとに義務を定めており、学術出版は高リスク用途として挙げられていません。これは法的助言ではありません。',
            '中国の研究者は**Qwen**（Alibaba）や**DeepSeek**を利用することが多く、オープンウェイト版はローカルでも動かせます。中国のAI生成コンテンツ表示規則は主にサービス事業者やプラットフォーム向けです。所属機関と出版社が求める開示内容を確認してください。',
            'データをクラウドに送れない場合は、**Ollama**で小型のオープンウェイトモデルをローカル実行できます。例えばLlama 3.1 8Bは8GB以上のRAMを持つPCで動きます。プロンプトは自分のマシン上のモデルに送られますが、機関のデータ規定も確認してください。',
          ],
        },
        commonMistakes: {
          title: 'AI支援研究の一般的エラー',
          content: [
            '**AI研究ツール使用時これらのよくある誤りを回避：**',
          ],
          items: [
            '**実際のタスクではなくベンチマーク順位で選ぶ** — **修正：** タスクへの適合で選びます。上位モデルに支払う前に、小型で安価なモデルを自分の要約作業で試してください。',
            '**大きなコンテキスト＝品質と考える** — **修正：** 長さは一要素で、品質の指標ではありません。大規模コーパスでは重要ですが、小さなレビューでは正確さと料金を優先します。',
            '**あらゆる作業に最上位モデルを使う** — **修正：** 単純な分類は小型モデルに任せ、難しい読解や執筆に大型モデルを使います。PromptQuorumの同時送信で比較できます。',
            '**データの所在を無視する** — **修正：** 未公開データや個人情報を送る前に、プロンプトや論文がどこで処理されるか確認します。Ollamaによるローカルモデルも選択肢です。',
            '**1社だけに依存する** — **修正：** プロンプトを特定の提供元に依存しない形にし、複数モデルに同じ指示を送れるようにします。',
          ],
        },
        relatedReading: {
          title: '関連読書',
          items: [
            '[RAG説明](/ja/prompt-engineering/rag-explained) — Elicit、Consensusや類似の研究ツールを支える検索アーキテクチャ',
            '[AI制限 — LLMが できないもの](/ja/prompt-engineering/ai-limitations-what-llms-cant-do) — 幻想がなぜ構造的か、修正可能バグではなく',
            '[プロンプトインジェクションとセキュリティ](/ja/prompt-engineering/prompt-injection-and-security) — スクレイプWebコンテンツを研究パイプラインに供給時の間接インジェクションリスク',
            '[思考の連鎖プロンプティング](/ja/prompt-engineering/chain-of-thought-prompting) — 追跡可能なロジック必要なシステマティック分析タスク用構造化推論',
            '[温度とTop-P説明](/ja/prompt-engineering/temperature-and-top-p-control-ai-creativity) — ランダムパラメータが引用生成の事実精度にどう影響するか',
            '[プロンプト工学とは](/ja/prompt-engineering/what-is-prompt-engineering) — 構造化AI指示の基本定義',
            '[Qwen対Llama対Mistral](/ja/local-llms/qwen-vs-llama-vs-mistral) — ローカル推論向けリーディングオープンソースモデル比較',
            '[コーディング向けベストローカルLLM](/ja/local-llms/best-local-llms-for-coding) — ソフトウェア開発タスク向けローカルモデル評価',
            '[オープンソース対独占LLM](/ja/prompt-engineering/open-source-vs-proprietary-llms) — 研究ワークフロー向けモデル選択のトレードオフ',
          ],
        },
        howToStart: {
          title: 'AI駆動型研究の実施方法',
          numberedItems: [
            '**研究ワークフローを段階別にマップ：発見、収集、合成、検証。** 探索的発見にPerplexity、構造化文献抽出にElicit、証拠合成にConsensus、引用検証にscite.aiを使用。各タスクを設計ツールに送信。',
            '**モデルが対応していれば、引用作業には低い温度を設定します。** 引用は0.0–0.1、0.7–0.9は仮説のアイデア出しのみ。検証の代わりにはなりません。',
            '**研究プロンプトを役割、スコープ、目的、引用要件、出力フォーマットで構造化。** 例：「あなたはシステマティックレビュー研究者。2020–2026ピアレビュー論文のみ分析。[トピック]の科学的合意を要約。著者、年、ジャーナルで各主張を引用。テーブルで返却：主張|ソース|年|信頼度。」',
            '**複数モデルの照合で怪しい引用を見つけます。** PromptQuorumで同じ研究質問をGPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Carbonに送ります。著者・年・雑誌が食い違う引用はGoogle ScholarかPubMedで手動確認します。',
            '**学術著作に含める前にすべての引用を手動検証。** すべてのAI生成参考文献をソースデータベースで確認が必須。幻想引用はNeurIPS 2025を含むトップカンファレンス論文で確認されている。',
          ],
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            {
              q: '2026年の学術研究向け最高のAIツールは何ですか？',
              a: 'すべての段階に合うツールはありません。Elicitは1億3800万本以上の論文からの構造化レビューとデータ抽出に、ConsensusはConsensus Meterによる素早い証拠の概観に、PerplexityはWebと学術情報の探索に向きます。順に使い、出典を確認するのが効果的です。',
            },
            {
              q: 'AI生成研究出力の精度はどのくらいですか？',
              a: 'タスクとモデルによります。OpenAIはPersonQAでo3の幻想率を33%、o4-miniを48%と報告し、Vectaraの要約ランキングは最低1.8%です。2026年1月、GPTZeroはNeurIPS 2025採択論文で100件の架空引用を報告しました。専門家の査読でも見落とします。',
            },
            {
              q: 'AIは一度に何件の学術論文を処理できますか？',
              a: 'コンテキストウィンドウ次第です。GPT-6.3 Astra、Claude Opus 5.5、Gemini 4 Carbonは各約1Mトークンで、概算で学術論文約800ページです。それ以上はベクトルデータベースを使うRAGパイプラインが必要です。',
            },
            {
              q: 'AI生成参考文献を学術論文に引用することは安全ですか？',
              a: 'いいえ — 検証なしではできません。AIモデルは著者名、巻号、DOIが誤った尤もらしい引用を生成します。すべてのAI生成引用は学術論文に含める前にGoogle Scholar、PubMed、arXivで検証が必須。幻想引用はNeurIPS 2025を含むトップMLカンファレンス論文で発見されている。',
            },
            {
              q: '米国外でAI研究支援は異なる方法で機能しますか？',
              a: 'ツールは似ていますが、規則と利用可否が異なります。日本では個人情報保護法と所属機関のAI開示ルールを、EUではGDPRを確認してください。中国ではQwenやDeepSeekが一般的です。データを外に出せない場合、Llama 3.1 8BをOllamaで8GB以上のRAMのPCに入れて動かせます。',
            },
            {
              q: 'AI研究タスクに使用する温度は何ですか？',
              a: '温度を指定できるモデルでは、引用作業は0.0–0.1、要約は0.1–0.3、0.7–0.9はアイデア出しのみ。最新の推論モデルには独自の温度を拒否するものがあり、どの値でも引用の捏造は防げません。',
            },
            {
              q: 'Elicitとは何ですか？どのように機能しますか？',
              a: 'Elicitは、138M+件の学術論文と545,000件の臨床試験にわたってセマンティック検索を使用するAI研究アシスタントです。キーワード検索とは異なり、概念的な類似性で論文をマッチングします。中核機能は構造化データ抽出です — キーワード一致を必要とせず、PDF全文から方法論、サンプルサイズ、結果を直接比較テーブルに抽出します。',
            },
            {
              q: 'AI研究ツールはペイウォールの背後にある論文にアクセスできますか？',
              a: '多くの研究ツールは有料論文のタイトルと要旨を索引しますが、全文はオープンアクセスや出版社との提携分に限られがちです。閲覧権のある論文について質問するにはPDFをアップロードします。NotebookLMとElicitが対応しています。',
            },
            {
              q: '幻想的な引用をどう見分ければよいですか？',
              a: '引用をGoogle ScholarまたはPubMedで照合してください。著者名、ジャーナル、巻号、年、DOIがすべて正確に一致するかを確認します。scite.aiを使用して、その論文に引用活動があるかを確認してください — 影響力があるとされる論文の引用数がゼロであれば要注意サインです。別のAIモデルでクロスチェックし、著者やジャーナルの詳細が異なる場合は、両方のバージョンとも手動検証が必要です。',
            },
            {
              q: 'Perplexity AIは学術研究にとって信頼できますか？',
              a: 'Perplexity AIは探索的な研究には信頼できます — トピックの全体像の把握、主要な研究者の特定、さらに調査すべき関連ソースの発見などです。ピアレビューされていないソースを含むWeb全体を検索するため、最終的な引用元としては信頼性がありません。発見にはPerplexityを使用し、引用する前に具体的な主張はElicit、Semantic Scholar、または直接データベース検索で検証してください。',
            },
            {
              q: '引用を絶対に捏造しないAIはありますか？',
              a: 'ありません。論文データベースを検索するツールは、記憶から答えるチャットボットより架空の文献が少ないものの、論文を読み違えたり別の主張に結び付けたりします。出典を開き、著者・年・DOIと、本文がその一文を裏付けるかを確認してください。',
            },
          ],
        },
        sources: {
          title: 'ソースと参考読書',
          items: [
            '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) — 研究ワークフローに適用可能な58以上のプロンプティング技術をカタログ化',
            '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) — NeurIPS採択論文で見つかった架空引用',
            '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — AI使用労働者はAI支援時間あたり33%増の生産性報告',
            '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) — ドメイン全体LLM幻想率測定用オープンソースモデルとリーダボード',
            '[Elicit Research Documentation](https://elicit.com/research) — Elicitのセマンティック検索と構造化抽出方法論の技術文書',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — 文書要約時のモデル別幻想率',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) — PersonQAの幻想に関する結果',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) — 長い入力内の位置がモデルの利用に与える影響',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) — 書誌データベースから参考文献を直接取得する方法',
          ],
        },
      },
    },
    zh: {
      theme: 'Use Cases',
      designSkin: 'hub',
      heroImage: '/images/ai-powered-research-overview-hero-zh.webp',
      title: 'AI研究：工具、幻想率和验证工作流',
      intro: 'AI研究工具能缩短文献检索和筛选时间，但也带来风险：看似真实、实际不存在的引用。GPTZero报告称，在NeurIPS 2025录用论文中确认了100条虚构引用。更稳妥的做法是按阶段选用合适的工具（Elicit提取数据、Consensus归纳证据、scite.ai查看引用语境），并逐条对照原文核实参考文献。',
      publishDate: '2026-03-23',
      dateModified: '2026-12-13',
      readTime: '阅读约10分钟',
      seoTitle: 'AI研究：验证引用与避免幻想（2026）',
      metaDescription: '没有任何AI能保证引用真实。对比Elicit、Consensus、scite.ai和引用核查工具，了解实测幻想率，并学会逐条核实来源。',
      educationalLevel: 'Intermediate',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        url: 'https://www.promptquorum.com/zh/prompt-engineering/ai-powered-research',
        inLanguage: 'zh',
        headline: 'AI研究：工具、幻想率和验证工作流',
        description: 'AI研究工具能加快文献工作，但没有模型能保证引用真实。涵盖Elicit、Consensus、Perplexity、scite.ai、引用核查工具、多模型对照与研究提示词。',
        datePublished: '2026-03-23',
        dateModified: '2026-12-13',
        author: {
          '@type': 'Organization',
          name: 'PromptQuorum',
        },
        publisher: {
          '@type': 'Organization',
          name: 'PromptQuorum',
          url: 'https://www.promptquorum.com',
        },
        keywords: ['AI研究工具', 'AI幻想', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', '多模型验证'],
        'proficiencyLevel': 'Intermediate',
      },
      itemListSchema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        inLanguage: 'zh',
        name: 'AI研究工具比较2026',
        numberOfItems: 6,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Elicit', description: '138M+论文。从PDF提取结构化数据。Basic套餐检索免费。' },
          { '@type': 'ListItem', position: 2, name: 'Consensus', description: '400M+论文（厂商数据）。用Consensus Meter归纳证据。有限免费。' },
          { '@type': 'ListItem', position: 3, name: 'Semantic Scholar', description: '214M+论文。论文发现、引用图谱、TLDR摘要。完全免费。' },
          { '@type': 'ListItem', position: 4, name: 'Perplexity AI', description: '网络+学术。实时引用答案、广泛探索。免费受限。' },
          { '@type': 'ListItem', position: 5, name: 'scite.ai', description: '索引1.6B+条引用。支持/对比/提及分析。7天试用后收费。' },
          { '@type': 'ListItem', position: 6, name: 'NotebookLM', description: '上传的文档。您自己的文件的源地引用Q&A。免费/Plus级别。' },
        ],
      },
      sections: {
        tldr: {
          title: '核心要点',
          isTldr: true,
          items: [
            'AI研究工具能加快文献工作，但需要分阶段的结构化流程和来源核查',
            '幻想率取决于任务和基准：OpenAI报告o3在PersonQA上为33%，o4-mini为48%',
            '使用Elicit进行结构化数据提取、Consensus进行证据合成、Perplexity进行探索、scite.ai进行引用验证',
            '多模型对照（GPT-6.3 Astra+Claude Opus 5.5+Gemini 4 Carbon）能暴露单一模型掩盖的分歧',
            '模型支持温度(T)时，引用工作用0.0–0.2；部分新款推理模型不接受该参数',
            'GPT-6.3 Astra、Claude Opus 5.5和Gemini 4 Carbon在API文档中标明约1M令牌的上下文窗口',
            'GPTZero在NeurIPS 2025录用论文中发现100条虚构引用，核查必不可少',
          ],
        },
        quickFacts: {
          title: '⚡ 快速事实',
          snippets: [
            { type: 'in-one-sentence', text: 'AI 研究工具与通用聊天机器人的区别在于，它对已建立索引的文献做语义检索，并返回你可以点开的引用，而不是凭记忆生成看似合理的参考文献。' },
            { type: 'in-plain-terms', text: '聊天机器人凭着模糊的印象作答，研究工具则真的去查。差别就在这里——所以前者可能凭空造出一篇并不存在的论文，后者递给你的是一条可以点开的链接。' },
          ],
          items: [
            'Elicit覆盖138M+论文和545,000临床试验，具有语义搜索（非关键字）',
            'OpenAI系统卡中的PersonQA幻想率：o3 33%，o4-mini 48%',
            'NeurIPS 2025录用论文中发现100条虚构引用（GPTZero；主会录用率24.52%）',
            'GPT-6.3 Astra（1.05M令牌）、Claude Opus 5.5和Gemini 4 Carbon（各1M）可一次处理数百页',
            '支持温度时：引用工作0.0–0.1，0.7–0.9仅用于头脑风暴',
            '多模型交叉检查在PromptQuorum测试中的30个测试引用中检测到8个幻想',
          ],
        },
        definition: {
          title: 'AI研究实际上做什么',
          content: [
            '📍 **一句话**\nAI研究使用RAG连接的LLM和语义搜索加速文献发现、合成和验证 — 但需要多模型交叉检查捕获虚幻引用。',
            '💬 **简单术语**\n标准LLM是闭卷考试。RAG驱动的研究工具是开卷 — 在回答前查看来源。但即使开卷答案也可能错误，所以使用第二个模型交叉检查并手动验证引用。',
            '**工作原理：** Retrieval-Augmented Generation（RAG）是大多数AI研究工具背后的核心架构。RAG将LLM连接到外部知识库 — 学术数据库、上传PDF或实时网络索引 — 以便模型在检索文档中而不仅从训练数据锚定答案。没有RAG，模型只能回忆训练的事实；使用RAG，他们从您提供的来源回答。',
          ],
        },
        toolComparison: {
          id: 'right-tool',
          title: '每个研究阶段的最佳工具',
          content: [
            '**没有单一AI研究工具能很好地处理每个研究阶段 — 最高质量的工作流会将每项任务路由到为其设计的最佳工具。**',
            'Elicit（[elicit.com](https://elicit.com)）检索1.38亿篇以上学术论文和545,000项临床试验，并把方法、样本量和结果整理成表格。Consensus（[consensus.app](https://consensus.app)）称其索引超过4亿篇论文，并用“Consensus Meter”概括某个是非问题上的共识程度。Perplexity AI根据网页和学术来源给出带引用的回答，适合探索阶段。',
          ],
          columns: ['工具', '数据库', '主要功能', '免费层级'],
          rows: [
            {
              '工具': '[Elicit](https://elicit.com)',
              '数据库': '138M+论文＋545K试验',
              '主要功能': '从PDF提取结构化数据',
              '免费层级': 'Basic：检索免费，报告有限',
            },
            {
              '工具': '[Consensus](https://consensus.app)',
              '数据库': '400M+论文（厂商数据）',
              '主要功能': '用Consensus Meter归纳证据',
              '免费层级': '有（受限）',
            },
            {
              '工具': '[Semantic Scholar](https://www.semanticscholar.org)',
              '数据库': '214M+论文',
              '主要功能': '论文发现、引用图谱、TLDR摘要',
              '免费层级': '完全免费',
            },
            {
              '工具': '[Perplexity AI](https://www.perplexity.ai)',
              '数据库': '网页＋学术',
              '主要功能': '实时带引用回答、广泛探索',
              '免费层级': '有（受限）',
            },
            {
              '工具': '[scite.ai](https://scite.ai)',
              '数据库': '索引1.6B+条引用',
              '主要功能': '支持/对比/提及分析',
              '免费层级': '无：7天试用，年付每月12美元起',
            },
            {
              '工具': '[NotebookLM（Google）](https://notebook.google)',
              '数据库': '上传的文档',
              '主要功能': '基于自有文件的问答',
              '免费层级': '免费／Plus套餐',
            },
          ],
          items: [
            '**发现** — 使用Perplexity绘制主题全景并明确研究问题',
            '**文献收集** — 使用Elicit查找特定论文并提取数据表',
            '**证据验证** — 使用Consensus检查科学界是否认同您的核心假设',
            '**引用核查** — 使用scite.ai验证您的关键参考文献未被广泛反驳',
          ],
        },
        hallucinationRisk: {
          id: 'hallucination',
          title: '研究AI中的幻想问题',
          content: [
            '**AI系统可能编造引用和数据，其中一些错误能通过同行评审。** GPTZero分析了NeurIPS 2025录用论文中的4,841篇，报告在50多篇中确认了100条虚构引用。',
            '幻想率因领域和任务复杂度而显著不同：',
          ],
          columns: ['领域', '幻想率'],
          rows: [
            {
              '领域': '摘要任务：Vectara榜单最低值',
              '幻想率': '1.8%',
            },
            {
              '领域': '摘要任务：Claude Opus 5.5（Vectara）',
              '幻想率': '9.9%',
            },
            {
              '领域': '摘要任务：Gemini 3.1 Pro（Vectara）',
              '幻想率': '10.4%',
            },
            {
              '领域': '人物事实：OpenAI o3（PersonQA）',
              '幻想率': '33%',
            },
            {
              '领域': '人物事实：OpenAI o4-mini（PersonQA）',
              '幻想率': '48%',
            },
          ],
          blockquote: '**用简单的话说：** 幻想率只对应特定任务和测试集。Vectara衡量摘要是否加入原文没有的事实，PersonQA考查人物问题。两者都无法说明你的引用中有多少是错的，请逐条核对。',
        },
        confidenceProblem: {
          title: '🔍 信心问题',
          content: [
            'LLM不按比例表达与其准确性成正比的不确定性。虚幻引用看起来与真实引用相同 — 相同格式、似是而非的期刊名称、一致的作者组合。没有视觉信号表明引用是捏造的。验证是唯一的防御。',
          ],
        },
        multiModelCheck: {
          title: '如何验证AI研究输出：多模型交叉检查',
          content: [
            '**多模型对照（把同一研究问题交给GPT-6.3 Astra、Claude Opus 5.5和Gemini 4 Carbon）能发现单个回答掩盖的分歧。**',
            '道理很简单：若模型在作者、年份或期刊上不一致，至少有一个是错的，你也知道该查哪里。一致只是较弱的正面信号。训练数据重叠的模型可能重复同样的错误，因此一致的引用仍需在数据库中核实。',
            'PromptQuorum是一款多模型分派工具，可将同一提示词同时发给多家AI服务商，并排显示所有回答。做研究时，可把引用或事实陈述一次发给OpenAI、Anthropic和Google的模型，查看一致与分歧。',
            '**在PromptQuorum中测试 — 三个模型的30条研究引用提示：** 三个模型（GPT-5.6、Claude Opus 5、Gemini 3.1 Pro）在30个案例中有22个案例就相同的引用格式和DOI达成一致。在8个案例中，至少有一个模型给出了不同的作者姓名或期刊卷号 — 经Google Scholar人工核实，这8个案例全部确认为幻想。',
          ],
          items: [
            '**生成** — 让一个模型（如Claude Opus 5.5）写带引用的文献综述',
            '**对照** — 通过PromptQuorum把同一问题发给GPT-6.3 Astra和Gemini 4 Carbon',
            '**标记分歧** — 任何模型在作者、年份或期刊上意见不一致的引用都需要人工验证',
            '**一致的引用也要核实** — 先确认文献存在，再用scite.ai查看后续研究如何引用它',
          ],
        },
        whyCrossCheckingWorks: {
          title: '🔍 为什么交叉检查有效',
          content: [
            '分别训练的模型往往编出不同的细节，因此作者、期刊、卷号或年份不一致是有用的警报。一致并不等于证明：打开论文，确认它存在且确实这样写。',
          ],
        },
        citationCheckers: {
          id: 'citation-checkers',
          title: '有AI能保证引用真实吗？参考文献核查工具',
          content: [
            '**没有。本页提到的模型和工具都不能保证每条引用真实且用得正确。** 从数据库检索能降低风险，但真实论文仍可能被套在它并不支持的观点上。一项[2026年关于连接数据库导出引用的研究](https://arxiv.org/abs/2602.01686)的出发点就是：语言模型会以相当高的比例编造引用。',
            '核查工具应在写作后使用，不能代替阅读原文。PromptQuorum未测试下列核查工具，说明依据各提供方的页面。',
          ],
          columns: ['核查工具', '核查内容', '局限'],
          rows: [
            { '核查工具': '[GPTZero](https://gptzero.me/hallucination-detector)', '核查内容': '标出疑似虚构引用并推荐来源', '局限': '需人工复核；英文效果最好' },
            { '核查工具': '[Citely](https://citely.ai/)', '核查内容': '将参考文献列表与CrossRef、PubMed、arXiv等比对', '局限': '收费；9美元试用含15积分' },
            { '核查工具': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', '核查内容': 'DOI元数据和撤稿信息', '局限': '免费；不判断论文是否支持你的观点' },
            { '核查工具': '[scite.ai](https://scite.ai)', '核查内容': '后续研究是支持还是质疑某项研究', '局限': '7天试用后收费' },
            { '核查工具': 'Google Scholar、PubMed、出版社页面', '核查内容': '论文是否存在、是否这样写', '局限': '需手工操作，较慢' },
          ],
        },
        promptStructure: {
          title: '研究任务的提示工程',
          content: [
            '**结构化提示比开放式问题产生更准确和可验证的研究输出 — 区别在于范围具体性、输出格式和引用来源的明确说明。**',
            '大多数研究人员犯的关键错误是像搜索引擎那样完全按照他们输入的方式提出研究问题。搜索引擎排名文档；LLM预测令牌。他们需要不同的输入结构。',
          ],
        },
        promptFramework: {
          title: '研究提示框架',
          content: [
            '为任何AI研究任务使用这个结构：',
          ],
          items: [
            '**角色** — "您是专门从事[领域]的系统评审研究人员。"',
            '**范围** — "仅分析2020至2026年间发表的同行评审论文。"',
            '**目标** — "总结当前关于[主题]的科学共识。"',
            '**引用要求** — "使用作者、年份和期刊引用每项声明。如果找不到验证引用，请说"未验证"而不是生成一个。"',
            '**输出格式** — "以结构化表格返回结果：声明|来源|年份|信心（高/中/低）。"',
          ],
        },
        promptBadExample: {
          content: [
            '**差的提示词：** 没有角色或引用要求的开放式问题可能产生虚构的统计数据：',
          ],
          blockquote: '关于AI幻想的研究有哪些？',
        },
        promptGoodExample: {
          title: '好的提示示例',
          content: [
            '**好的提示：** 下面的结构化版本会生成可验证的输出表格。上面的开放式提示会生成一段自信满满、但可能包含捏造统计数据的文字。',
          ],
          blockquote: '您是一名系统评审研究人员。请总结当前关于各领域（医疗、法律、一般知识）AI幻想率的科学共识。仅引用2023—2026年间发表的同行评审论文或官方模型评估报告。结果格式为：领域|幻想率|研究|年份。如果某个具体比率未经验证，请标注为"估计"并加以标记。',
        },
        parameters: {
          id: 'temperature',
          title: '研究任务的温度设置',
          content: [
            '**模型允许设置温度(T)时，对要求准确的研究任务使用0.0–0.2。** 低温度会减少输出波动，但无法阻止模型编造引用。部分新模型（包括[Claude Opus 4.7及更新版本](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide)）在设置非默认温度时会返回错误。',
          ],
          columns: ['任务', '推荐T值', '原因'],
          rows: [
            {
              '任务': '引用生成',
              '推荐T值': '0.0—0.1',
              '原因': '各次运行差异小；仍需核实',
            },
            {
              '任务': '摘要',
              '推荐T值': '0.1—0.3',
              '原因': '事实准确同时表述自然',
            },
            {
              '任务': '假设头脑风暴',
              '推荐T值': '0.7—0.9',
              '原因': '多样化输出扩大构思范围',
            },
            {
              '任务': '文献综述初稿',
              '推荐T值': '0.2—0.4',
              '原因': '准确性与可读性的平衡',
            },
          ],
        },
        oneWrongToken: {
          title: '🔍 一个错误令牌',
          content: [
            '温度较高时，一个不同的令牌就可能把“Smith 2024”变成“Smith 2023”，或把“Nature”变成“Nature Methods”。低温度能减少这种波动，但T = 0.0时也可能出现错误年份，只有核查能发现。',
          ],
        },
        contextWindow: {
          id: 'context-window',
          title: '按模型划分的AI研究工具：上下文窗口限制',
          content: [
            '**上下文窗口大小决定了LLM在单个会话中能处理多少研究论文 — 这是大规模文献综合的主要技术限制。**',
          ],
          columns: ['模型', '上下文窗口', '大致页面容量'],
          rows: [
            {
              '模型': 'GPT-6.3 Astra (OpenAI)',
              '上下文窗口': '1.05M令牌',
              '大致页面容量': '约800页（粗略估算）',
            },
            {
              '模型': 'Claude Opus 5.5 (Anthropic)',
              '上下文窗口': '1M令牌',
              '大致页面容量': '约800页（粗略估算）',
            },
            {
              '模型': 'Gemini 4 Carbon (Google DeepMind)',
              '上下文窗口': '1M令牌',
              '大致页面容量': '约800页（粗略估算）',
            },
          ],
          items: [
            '三款模型都标明约100万令牌。粗略估算约为800页学术内容，相当于约50篇15页的论文（不含提示词和回答）。更大的综述需要分批处理或检索，且“lost in the middle”效应仍可能削弱对上下文中部内容的利用。聊天应用中的上限可能低于API。',
            '对于数百篇论文的语料库，应使用RAG管道（将论文分块、嵌入向量数据库、按语义相似度检索），而不是全部粘贴进提示词。',
            '关于上下文窗口的更深入解释，以及模型为何会丢失上下文中间的信息，请参阅[上下文窗口详解](/zh/prompt-engineering/context-windows-explained-why-ai-forgets)。',
          ],
        },
        lostInMiddle: {
          title: '🔍 中间丢失效应',
          content: [
            '即使在标称窗口内，模型对长输入中部信息的利用也较差，[“Lost in the Middle”研究（Liu等，2023）](https://arxiv.org/abs/2307.03172)已证明这一点。把重要材料放在开头或结尾，问题放在文档之后。',
          ],
        },
        globalContext: {
          id: 'regional',
          title: '全球及区域研究AI概况',
          content: [
            '在中国，研究数据若涉及个人信息或重要数据，需遵守《个人信息保护法》和《数据安全法》。AI生成内容标识规则主要针对服务提供者和平台；请确认所在机构和出版方要求披露什么。研究者常用**Qwen**（阿里巴巴）和**DeepSeek**，其开放权重版本也可本地运行。以上不构成法律建议。',
            '在欧盟，AI Act按风险类别规定义务，学术出版本身未被列为高风险用途。处理个人数据时适用GDPR。请查看期刊和机构关于AI使用披露的要求。',
            '数据不能发往云端时，可用**Ollama**在本地运行小型开放权重模型，例如在内存不少于8GB的电脑上运行Llama 3.1 8B。提示词发给本机上的模型；同时请核对机构的数据规定。',
          ],
        },
        commonMistakes: {
          title: 'AI支持研究中的常见错误',
          content: [
            '**在使用AI工具进行研究时避免这些频繁错误：**',
          ],
          items: [
            '**按基准排行榜而非实际任务选型** — **修复：** 按任务适配度选模型。付费使用旗舰模型前，先用更小更便宜的模型测试你自己的摘要任务。',
            '**认为上下文窗口大就代表质量高** — **修复：** 窗口大小只是一个维度。语料很大时才关键；小型综述更应看准确性和价格。',
            '**所有任务都用旗舰模型** — **修复：** 简单分类交给小模型，难的阅读和写作用大模型。PromptQuorum的多模型分派便于对比。',
            '**忽视数据驻留** — **修复：** 发送未发表数据或个人信息前，确认提示词和论文在哪里处理。用Ollama运行本地模型是一种选择。',
            '**只依赖一家服务商** — **修复：** 保持研究提示词与服务商无关，便于发给多个模型，并在某家变化时切换。',
          ],
        },
        relatedReading: {
          title: '相关阅读',
          items: [
            '[RAG说明](/zh/prompt-engineering/rag-explained) — Elicit、Consensus及同类研究工具背后的检索架构',
            '[AI局限性 — LLM不能做什么](/zh/prompt-engineering/ai-limitations-what-llms-cant-do) — 为什么幻想是结构性的，而不是可修复的错误',
            '[提示注入和安全](/zh/prompt-engineering/prompt-injection-and-security) — 将抓取网络内容馈送到研究管道时的间接注入风险',
            '[思想链提示](/zh/prompt-engineering/chain-of-thought-prompting) — 需要可追溯逻辑的系统分析任务的结构化推理',
            '[温度和Top-P说明](/zh/prompt-engineering/temperature-and-top-p-control-ai-creativity) — 随机参数如何影响引用生成中的事实准确性',
            '[什么是提示工程](/zh/prompt-engineering/what-is-prompt-engineering) — 结构化AI说明的基础定义',
            '[Qwen对Llama对Mistral](/zh/local-llms/qwen-vs-llama-vs-mistral) — 本地推理的领先开源模型比较',
            '[最佳编码本地LLM](/zh/local-llms/best-local-llms-for-coding) — 软件开发任务的本地模型评估',
            '[开源对专有LLM](/zh/prompt-engineering/open-source-vs-proprietary-llms) — 研究工作流中模型选择的权衡',
          ],
        },
        howToStart: {
          title: '如何进行AI支持的研究',
          numberedItems: [
            '**按阶段映射您的研究工作流：发现、收集、合成、验证。** 使用Perplexity进行探索性发现、Elicit进行结构化文献提取、Consensus进行证据合成、scite.ai进行引用验证。将每个任务路由到为其设计的工具。',
            '**模型支持时，引用工作设低温度。** 引用用0.0–0.1，0.7–0.9仅用于假设头脑风暴。这不能代替核实。',
            '**使用角色、范围、目标、引用要求和输出格式来构造研究提示。** 例如："您是系统评审研究人员。仅分析2020–2026同行评审论文。总结[主题]的科学共识。用作者、年份、期刊引用每项声明。表格返回：声明|来源|年份|信心。"',
            '**用多模型对照找出可疑引用。** 通过PromptQuorum把同一研究问题发给GPT-6.3 Astra、Claude Opus 5.5和Gemini 4 Carbon。作者、年份或期刊不一致的引用须在Google Scholar或PubMed中手动核实。',
            '**在学术著作中包含前验证所有引用。** 每个AI生成的参考文献都必须针对源数据库进行检查。虚幻引用已在包括NeurIPS 2025的顶级会议论文中得到确认。',
          ],
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            {
              q: '2026年学术研究的最佳AI工具是什么？',
              a: '没有哪个工具适合所有研究阶段。Elicit适合基于1.38亿篇以上论文的结构化综述和数据提取；Consensus适合用Consensus Meter快速了解证据；Perplexity适合探索网页和学术来源。依次使用并核对来源，效果好于只依赖一个。',
            },
            {
              q: 'AI生成研究输出的准确性如何？',
              a: '取决于任务和模型。OpenAI报告o3和o4-mini在PersonQA上的幻想率分别为33%和48%，Vectara摘要榜单最低为1.8%。2026年1月，GPTZero报告在NeurIPS 2025录用论文中发现100条虚构引用，专家评审也会漏掉错误。',
            },
            {
              q: 'AI一次可以处理多少学术论文？',
              a: '取决于上下文窗口。GPT-6.3 Astra、Claude Opus 5.5和Gemini 4 Carbon各标明约1M令牌，估算约800页学术内容。更大的文献集需要带向量数据库的RAG管道。',
            },
            {
              q: '在学术论文中引用AI生成的引用是否安全？',
              a: '否 — 未经验证不安全。AI模型生成看似合理的引用，可能有不正确的作者、错误的卷号或错误的DOI。每个AI生成的引用都必须在学术工作中包含前针对源数据库（Google Scholar、PubMed、arXiv）验证。虚幻引用已被发现在包括NeurIPS 2025的顶级机器学习会议论文中。',
            },
            {
              q: 'AI研究协助在美国外是否以不同方式运作？',
              a: '工具相似，但规则和可用性不同。在中国，注意《个人信息保护法》《数据安全法》及机构的AI披露要求，Qwen和DeepSeek较常用；在欧盟注意GDPR。数据不能外传时，可用Ollama在8GB以上内存的电脑上本地运行Llama 3.1 8B。',
            },
            {
              q: '我应该为AI研究任务使用什么温度？',
              a: '模型支持温度时：引用工作0.0–0.1，摘要0.1–0.3，0.7–0.9仅用于头脑风暴。部分新款推理模型拒绝自定义温度，任何数值都无法防止虚构引用。',
            },
            {
              q: 'Elicit是什么？它是如何工作的？',
              a: 'Elicit是一款AI研究助手，在138M+学术论文和545,000项临床试验中使用语义搜索。与关键字搜索不同，它按概念相似性匹配论文。其核心功能是结构化数据提取 — 无需关键字匹配，即可直接从PDF全文中提取方法论、样本量和结果，生成比较表格。',
            },
            {
              q: 'AI研究工具能访问付费墙背后的论文吗？',
              a: '许多研究工具会索引付费论文的标题和摘要，但全文多限于开放获取或与出版社合作的内容。要就你有权访问的论文提问，可上传PDF；NotebookLM和Elicit支持上传。',
            },
            {
              q: '如何识别幻想引用？',
              a: '在Google Scholar或PubMed中核对该引用。检查作者姓名、期刊、卷号、年份和DOI是否完全一致。使用scite.ai确认该论文有引用活动 — 一篇号称有影响力的论文如果引用数为零，就是危险信号。用第二个AI模型进行交叉检查：如果它给出不同的作者或期刊信息，两个版本都需要人工验证。',
            },
            {
              q: 'Perplexity AI对学术研究可靠吗？',
              a: 'Perplexity AI对探索性研究可靠 — 例如梳理主题全景、识别关键研究者、寻找需要进一步调查的相关来源。但它不适合作为最终引用来源，因为它搜索的是包括非同行评审来源在内的整个网络。使用Perplexity进行发现，然后在引用前用Elicit、Semantic Scholar或直接数据库查询验证任何具体声明。',
            },
            {
              q: '有没有从不编造引用的AI？',
              a: '没有。从论文数据库检索的工具比凭记忆回答的聊天机器人虚构得少，但仍可能误读论文或配错观点。打开每个来源，核对作者、年份和DOI，并确认原文支持该句。',
            },
          ],
        },
        sources: {
          title: '来源和进一步阅读',
          items: [
            '[Schulhoff等，2024. "提示报告：提示技术的系统调查"](https://arxiv.org/abs/2406.06608) — 目录58+适用于研究工作流的提示技术',
            '[GPTZero，2026. "GPTZero在NeurIPS 2025会议论文中发现100个新幻想"](https://gptzero.me/news/neurips/) — 在NeurIPS录用论文中发现的虚构引用',
            '[美联储圣路易斯分行，2025. "生成AI对工作生产力的影响"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — 使用AI的工人报告AI支持时间的生产力提高33%',
            '[Vectara幻想评估模型（HHEM）](https://huggingface.co/vectara/hallucination_evaluation_model) — 用于跨领域测量LLM幻想率的开源模型和排行榜',
            '[Elicit研究文档](https://elicit.com/research) — Elicit的语义搜索和结构化提取方法的技术文档',
            '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — 各模型摘要文档时的幻想率',
            '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) — PersonQA幻想结果',
            '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) — 长输入中的位置如何影响模型利用',
            '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) — 直接从书目数据库获取参考文献',
          ],
        },
      },
    },
  ko: {
    freshness_tier: 'semi_annual',
    theme: 'Use Cases',
    designSkin: 'hub',
    heroImage: '/images/ai-powered-research-overview-hero-ko.webp',
    title: 'AI 기반 연구: 도구, 환각률, 검증 워크플로우',
    intro: 'AI 연구 도구는 문헌 검색과 선별 시간을 줄일 수 있지만, 진짜처럼 보이지만 존재하지 않는 인용이라는 위험이 있습니다. GPTZero는 NeurIPS 2025에 채택된 논문에서 환각 인용 100건을 확인했다고 발표했습니다. 더 안전한 방법은 단계마다 알맞은 도구(추출은 Elicit, 종합은 Consensus, 인용 맥락은 scite.ai)를 쓰고 모든 참고문헌을 원문에서 확인하는 것입니다.',
    publishDate: '2026-03-23',
    dateModified: '2026-12-13',
    readTime: '10분 읽기',
    seoTitle: 'AI 연구: 인용 검증과 환각 방지 가이드',
    metaDescription: '어떤 AI도 실제 인용을 보장하지 않습니다. Elicit, Consensus, scite.ai와 인용 검사 도구를 비교하고, 측정된 환각률과 출처 확인법을 알아보십시오.',
    educationalLevel: '중급',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      url: 'https://www.promptquorum.com/ko/prompt-engineering/ai-powered-research',
      inLanguage: 'ko',
      headline: 'AI 기반 연구: 도구, 환각률, 검증 워크플로우',
      description: 'AI 연구 도구는 문헌 작업을 빠르게 하지만 어떤 모델도 실제 인용을 보장하지 않습니다. Elicit, Consensus, Perplexity, scite.ai, 인용 검사 도구, 다중 모델 대조, 연구 프롬프트를 다룹니다.',
      datePublished: '2026-03-23',
      dateModified: '2026-12-13',
      author: {
        '@type': 'Person',
        name: 'Hans Kuepper',
        url: 'https://www.promptquorum.com/about',
      },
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
      keywords: ['AI 연구 도구', 'AI 환각', 'Elicit', 'Consensus', 'Perplexity AI', 'scite.ai', 'RAG', '다중 모델 검증', '프롬프트 엔지니어링', 'PromptQuorum'],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Elicit' },
        { '@type': 'SoftwareApplication', name: 'Consensus' },
        { '@type': 'SoftwareApplication', name: 'Perplexity AI' },
        { '@type': 'SoftwareApplication', name: 'scite.ai' },
        { '@type': 'SoftwareApplication', name: 'NotebookLM' },
        { '@type': 'SoftwareApplication', name: 'GPT-6.3 Astra' },
        { '@type': 'SoftwareApplication', name: 'Claude Opus 5.5' },
        { '@type': 'SoftwareApplication', name: 'Gemini 4 Carbon' },
        { '@type': 'Organization', name: 'PromptQuorum' },
      ],
      'proficiencyLevel': '중급',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      inLanguage: 'ko',
      'name': '2026년 AI 연구 도구 비교',
      'description': '발견, 추출, 합성, 인용 검증을 위한 AI 연구 도구 비교',
      'numberOfItems': 6,
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Elicit', 'description': '138M+ 논문. PDF에서 구조화 데이터 추출. Basic 요금제는 검색 무료.' },
        { '@type': 'ListItem', 'position': 2, 'name': 'Consensus', 'description': '400M+ 논문(업체 수치). Consensus Meter로 증거 종합. 제한적 무료.' },
        { '@type': 'ListItem', 'position': 3, 'name': 'Semantic Scholar', 'description': '214M+ 논문. 논문 탐색, 인용 그래프, TLDR 요약. 완전 무료.' },
        { '@type': 'ListItem', 'position': 4, 'name': 'Perplexity AI', 'description': '웹 + 학술. 실시간 인용 답변, 광범위한 탐색. 무료 티어 제한적.' },
        { '@type': 'ListItem', 'position': 5, 'name': 'scite.ai', 'description': '인용 1.6B+건 색인. 지지/대조/언급 분석. 7일 체험 후 유료.' },
        { '@type': 'ListItem', 'position': 6, 'name': 'NotebookLM', 'description': '업로드된 문서. 자신의 파일에서 소스 기반 QA. 무료/Plus 티어.' },
      ],
    },

    sections: {
      tldr: {
        title: '핵심 내용',
        isTldr: true,
        items: [
          'AI 연구 도구는 문헌 작업을 빠르게 할 수 있지만, 단계별 워크플로우와 출처 확인이 필요합니다',
          '환각률은 작업과 벤치마크에 따라 다릅니다. OpenAI는 PersonQA에서 o3 33%, o4-mini 48%를 보고했습니다',
          'Elicit은 구조화된 데이터 추출, Consensus는 증거 합성, Perplexity는 탐색, scite.ai는 인용 검증에 사용하십시오',
          '다중 모델 대조(GPT-6.3 Astra + Claude Opus 5.5 + Gemini 4 Carbon)는 단일 모델이 감추는 불일치를 드러냅니다',
          '모델이 온도(T)를 지원하면 인용 작업에는 0.0~0.2를 사용하십시오. 일부 최신 추론 모델은 온도를 받지 않습니다',
          'GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Carbon은 API 문서에 약 1M 토큰 컨텍스트 윈도우를 명시합니다',
          'GPTZero는 NeurIPS 2025 채택 논문에서 환각 인용 100건을 발견했습니다. 검증은 필수입니다',
        ],
      },
      quickFacts: {
        title: '⚡ 빠른 사실',
        snippets: [
          { type: 'in-one-sentence', text: 'AI 리서치 도구가 일반 챗봇과 다른 점은 색인된 문헌을 의미 기반으로 검색해 실제로 열어 볼 수 있는 인용을 돌려준다는 것이며, 기억에 의존해 그럴듯한 참고문헌을 만들어 내지 않습니다.' },
          { type: 'in-plain-terms', text: '챗봇은 어렴풋이 기억나는 대로 답하지만, 리서치 도구는 직접 찾아봅니다. 차이는 그것뿐이며, 그래서 한쪽은 존재하지 않는 논문을 지어낼 수 있고 다른 쪽은 눌러 볼 수 있는 링크를 건네줍니다.' },
        ],
        items: [
          'Elicit은 의미론적 검색(키워드가 아닌)으로 1억 3,800만 개 이상의 논문과 545,000개의 임상 시험을 다룹니다',
          'OpenAI 시스템 카드의 PersonQA 환각률: o3 33%, o4-mini 48%',
          'NeurIPS 2025 채택 논문의 환각 인용 100건(GPTZero, 본 트랙 채택률 24.52%)',
          'GPT-6.3 Astra(1.05M 토큰), Claude Opus 5.5와 Gemini 4 Carbon(각 1M)은 수백 페이지를 한 번에 처리합니다',
          '온도를 지원하는 경우: 인용 작업 0.0~0.1, 0.7~0.9는 브레인스토밍에만',
          '다중 모델 교차 검증은 PromptQuorum 테스트에서 30개의 테스트 인용 중 8개의 환각을 감지했습니다',
        ],
      },
      definition: {
        title: 'AI 연구가 실제로 하는 일',
        content: [
          '📍 **한 문장으로**\nAI 연구는 RAG와 의미론적 검색에 연결된 LLM을 사용하여 문헌 발견, 합성, 검증을 가속화합니다 — 그러나 환각된 인용을 감지하기 위해 다중 모델 교차 검증이 필요합니다.',
          '💬 **평이한 용어로**\n표준 LLM은 폐쇄형 시험입니다. RAG가 있는 연구 도구는 개방형 시험입니다 — 응답하기 전에 소스를 검색합니다. 그러나 개방형 답변조차 틀릴 수 있으므로 두 번째 모델로 검증하고 인용을 수동으로 확인합니다.',
          '**작동 방식:** RAG(검색 증강 생성)는 대부분의 AI 연구 도구 뒤에 있는 핵심 아키텍처입니다. RAG는 LLM을 외부 지식 기반(학술 데이터베이스, 업로드된 PDF 또는 라이브 웹 인덱스)에 연결하여 모델이 훈련 데이터에만 의존하지 않고 검색된 문서를 기반으로 응답하도록 합니다. RAG 없이는 모델이 훈련된 사실만 기억할 수 있으며; RAG가 있으면 사용자가 제공하는 소스에서 응답합니다.',
        ],
      },
      confidenceProblem: {
        title: '🔍 신뢰도 문제',
        content: [
          'LLM은 정확도에 비례하여 불확실성을 표현하지 않습니다. 환각된 인용은 실제 인용과 동일하게 읽힙니다 — 동일한 형식, 그럴듯한 학술지 이름, 일관된 저자 조합. 인용이 조작되었다는 시각적 신호가 없습니다. 검증이 유일한 방어입니다.',
        ],
      },
      toolComparison: {
        title: '각 연구 단계에 적합한 도구',
        content: [
          '**어떤 단일 AI 연구 도구도 모든 연구 단계를 잘 처리하지 못합니다 — 최고 품질의 워크플로우는 각 작업을 가장 잘 설계된 도구로 라우팅합니다.**',
          'Elicit([elicit.com](https://elicit.com))은 1억 3,800만 편 이상의 학술 논문과 545,000건의 임상시험을 검색해 연구 방법, 표본 크기, 결과를 표로 추출합니다. Consensus([consensus.app](https://consensus.app))는 색인에 4억 편 이상의 논문이 있다고 밝히며, 예/아니오 질문의 합의 정도를 "Consensus Meter"로 보여줍니다. Perplexity AI는 웹과 학술 자료를 바탕으로 인용이 달린 답변을 제공해 탐색 단계에 적합합니다.',
        ],
        columns: ['도구', '데이터베이스', '주요 기능', '무료 티어'],
        rows: [
          {
            '도구': '[Elicit](https://elicit.com)',
            '데이터베이스': '138M+ 논문 + 545K 임상시험',
            '주요 기능': 'PDF에서 구조화 데이터 추출',
            '무료 티어': 'Basic: 검색 무료, 보고서 제한',
          },
          {
            '도구': '[Consensus](https://consensus.app)',
            '데이터베이스': '400M+ 논문(업체 수치)',
            '주요 기능': 'Consensus Meter로 증거 종합',
            '무료 티어': '있음(제한)',
          },
          {
            '도구': '[Semantic Scholar](https://www.semanticscholar.org)',
            '데이터베이스': '214M+ 논문',
            '주요 기능': '논문 탐색, 인용 그래프, TLDR 요약',
            '무료 티어': '완전 무료',
          },
          {
            '도구': '[Perplexity AI](https://www.perplexity.ai)',
            '데이터베이스': '웹 + 학술',
            '주요 기능': '실시간 인용 답변, 폭넓은 탐색',
            '무료 티어': '있음(제한)',
          },
          {
            '도구': '[scite.ai](https://scite.ai)',
            '데이터베이스': '인용 1.6B+건 색인',
            '주요 기능': '지지/대조/언급 분석',
            '무료 티어': '없음: 7일 체험, 연 결제 시 월 12달러부터',
          },
          {
            '도구': '[NotebookLM(Google)](https://notebook.google)',
            '데이터베이스': '업로드한 문서',
            '주요 기능': '내 파일 기반 질의응답',
            '무료 티어': '무료 / Plus 요금제',
          },
        ],
        items: [
          '**발견** — Perplexity를 사용하여 주제 전반을 파악하고 연구 질문을 정의하십시오',
          '**문헌 수집** — Elicit을 사용하여 특정 논문을 찾고 데이터 테이블을 추출하십시오',
          '**증거 검증** — Consensus를 사용하여 과학 커뮤니티가 핵심 가설에 동의하는지 확인하십시오',
          '**인용 검증** — scite.ai를 사용하여 핵심 참고문헌이 광범위하게 반박되지 않았는지 확인하십시오',
        ],
      },
      hallucinationRisk: {
        title: '연구 AI의 환각 문제',
        content: [
          '**AI는 인용과 통계를 지어낼 수 있고, 일부 오류는 동료 심사를 통과합니다.** GPTZero는 NeurIPS 2025 채택 논문 중 4,841편을 분석해 50편이 넘는 논문에서 환각 인용 100건을 확인했다고 발표했습니다.',
          '환각률은 도메인과 작업 복잡도에 따라 상당히 다릅니다:',
        ],
        columns: ['도메인', '환각률'],
        rows: [
          {
            '도메인': '요약: Vectara 리더보드 최저치',
            '환각률': '1.8%',
          },
          {
            '도메인': '요약: Claude Opus 5.5(Vectara)',
            '환각률': '9.9%',
          },
          {
            '도메인': '요약: Gemini 3.1 Pro(Vectara)',
            '환각률': '10.4%',
          },
          {
            '도메인': '인물 사실: OpenAI o3(PersonQA)',
            '환각률': '33%',
          },
          {
            '도메인': '인물 사실: OpenAI o4-mini(PersonQA)',
            '환각률': '48%',
          },
        ],
        blockquote: '**평이한 용어로:** 환각률은 특정 작업과 테스트 세트에 대한 값입니다. Vectara는 요약이 원문에 없는 사실을 덧붙이는지 측정하고, PersonQA는 인물에 관해 묻습니다. 어느 수치도 당신의 인용 중 몇 개가 틀렸는지 알려주지 않으므로 하나씩 확인해야 합니다.',
      },
      multiModelCheck: {
        title: 'AI 연구 결과를 검증하는 방법: 다중 모델 교차 검증',
        content: [
          '**다중 모델 대조(같은 연구 질문을 GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Carbon에 보내는 것)는 하나의 답변이 감추는 불일치를 드러냅니다.**',
          '원리는 간단합니다. 저자, 연도, 학술지가 서로 다르면 적어도 하나는 틀렸고 어디를 확인할지 알 수 있습니다. 일치는 약한 긍정 신호일 뿐입니다. 학습 데이터가 겹치는 모델은 같은 오류를 반복할 수 있으므로 일치한 인용도 데이터베이스에서 확인해야 합니다.',
          'PromptQuorum은 하나의 프롬프트를 여러 AI 제공업체에 동시에 보내고 답변을 나란히 보여주는 다중 모델 디스패치 도구입니다. 연구에서는 인용이나 사실 주장을 OpenAI, Anthropic, Google 모델에 한 번에 보내 일치점과 차이점을 확인할 수 있습니다.',
          '**PromptQuorum에서 테스트됨 — 세 모델에서 30개의 연구 인용 프롬프트:** 세 모델(GPT-5.6, Claude Opus 5, Gemini 3.1 Pro)은 30개 중 22개의 경우에서 동일한 인용 형식과 DOI에 동의했습니다. 8개의 경우에서 최소 하나의 모델이 다른 저자 이름이나 학술지 권호를 생성했습니다 — 8개 모두 Google Scholar에 대한 수동 검증에서 환각으로 확인되었습니다.',
        ],
        items: [
          '**생성** — 한 모델(예: Claude Opus 5.5)에 인용이 포함된 문헌 요약을 요청하십시오',
          '**대조** — PromptQuorum으로 같은 질문을 GPT-6.3 Astra와 Gemini 4 Carbon에 보내십시오',
          '**불일치 표시** — 저자, 연도 또는 학술지에서 모델이 동의하지 않는 인용은 수동 검증이 필요합니다',
          '**일치한 인용도 검증** — 실제로 존재하는지 확인한 뒤 scite.ai에서 후속 연구가 어떻게 인용하는지 보십시오',
        ],
      },
      whyCrossCheckingWorks: {
        title: '🔍 교차 검증이 효과적인 이유',
        content: [
          '따로 학습된 모델은 서로 다른 세부 정보를 지어내는 경우가 많아 저자, 학술지, 권, 연도의 불일치는 유용한 경고입니다. 일치가 증거는 아닙니다. 논문을 열어 존재 여부와 내용을 확인하십시오.',
        ],
      },
      citationCheckers: {
        id: 'citation-checkers',
        title: '실제 인용을 보장하는 AI가 있을까요? 참고문헌 검사 도구',
        content: [
          '**없습니다. 이 페이지의 모델과 도구 중 어느 것도 모든 인용이 실재하고 올바르게 쓰였다고 보장하지 않습니다.** 데이터베이스 검색은 위험을 낮추지만, 실제 논문이 뒷받침하지 않는 주장에 붙을 수 있습니다. [데이터베이스 연동 인용 내보내기에 관한 2026년 연구](https://arxiv.org/abs/2602.01686)는 언어 모델이 상당한 비율로 인용을 지어낸다는 점에서 출발합니다.',
          '검사 도구는 원문을 읽는 대신이 아니라 작성 후 확인용으로 쓰십시오. PromptQuorum은 아래 검사 도구를 테스트하지 않았으며, 설명은 각 제공업체의 페이지를 따릅니다.',
        ],
        columns: ['검사 도구', '확인 대상', '한계'],
        rows: [
          { '검사 도구': '[GPTZero](https://gptzero.me/hallucination-detector)', '확인 대상': '환각 가능성이 있는 인용을 표시하고 출처를 제안', '한계': '사람의 검토 필요, 영어에서 가장 강함' },
          { '검사 도구': '[Citely](https://citely.ai/)', '확인 대상': '참고문헌 목록을 CrossRef, PubMed, arXiv 등과 대조', '한계': '유료, 9달러 체험에 15크레딧' },
          { '검사 도구': '[Crossref + Retraction Watch](https://www.crossref.org/documentation/retrieve-metadata/retraction-watch/)', '확인 대상': 'DOI 메타데이터와 철회 공지', '한계': '무료, 주장 뒷받침 여부는 확인하지 않음' },
          { '검사 도구': '[scite.ai](https://scite.ai)', '확인 대상': '후속 연구가 지지하는지 반박하는지', '한계': '7일 체험 후 유료' },
          { '검사 도구': 'Google Scholar, PubMed, 출판사 페이지', '확인 대상': '논문의 존재와 실제 내용', '한계': '수작업이라 느림' },
        ],
      },
      promptStructure: {
        title: '연구 작업을 위한 프롬프트 엔지니어링',
        content: [
          '**구조화된 프롬프트는 개방형 질문보다 더 정확하고 검증 가능한 연구 결과를 생성합니다 — 차이는 범위의 구체성, 출력 형식, 소스 인용에 대한 명시적 지시에 있습니다.**',
          '대부분의 연구자들이 저지르는 핵심 실수는 검색 엔진에 입력하는 것과 정확히 같은 방식으로 연구 질문을 하는 것입니다. 검색 엔진은 문서를 순위 매기고; LLM은 토큰을 예측합니다. 다른 입력 구조가 필요합니다.',
        ],
      },
      promptFramework: {
        title: '연구 프롬프트 프레임워크',
        content: [
          'AI 연구 작업에 이 구조를 사용하십시오:',
        ],
        items: [
          '**역할** — "당신은 [분야]를 전문으로 하는 체계적 검토 연구자입니다."',
          '**범위** — "2020년에서 2026년 사이에 발표된 동료 심사 논문만 분석하십시오."',
          '**목표** — "[주제]에 대한 현재 과학적 합의를 요약하십시오."',
          '**인용 요건** — "저자, 연도, 학술지로 각 주장을 인용하십시오. 검증된 인용을 찾을 수 없으면 하나를 생성하는 대신 \'미검증\'이라고 말하십시오."',
          '**출력 형식** — "결과를 구조화된 테이블로 반환하십시오: 주장 | 소스 | 연도 | 신뢰도(높음/중간/낮음)."',
        ],
      },
      promptBadExample: {
        content: [
          '**나쁜 프롬프트:** 역할이나 인용 요건이 없는 개방형 질문은 지어낸 통계를 만들 수 있습니다.',
        ],
        blockquote: 'AI 환각에 대한 연구는 무엇을 말합니까?',
      },
      promptGoodExample: {
        title: '좋은 프롬프트 예시',
        content: [
          '**좋은 프롬프트:** 아래의 구조화된 버전은 검증 가능한 출력 테이블을 생성합니다. 이전의 개방형 프롬프트는 조작된 통계를 포함할 수 있는 신뢰감 있는 문단을 생성합니다.',
        ],
        blockquote: '당신은 체계적 검토 연구자입니다. 여러 도메인(의료, 법률, 일반 지식)에서 AI 환각률에 대한 현재 과학적 합의를 요약하십시오. 2023년에서 2026년 사이에 발표된 동료 심사 논문이나 공식 모델 평가 보고서만 인용하십시오. 결과를 다음과 같이 형식화하십시오: 도메인 | 환각률 | 연구 | 연도. 특정 비율이 검증되지 않은 경우 "추정"으로 레이블을 지정하고 표시하십시오.',
      },
      parameters: {
        title: '연구를 위한 온도 설정',
        content: [
          '**모델에서 온도(T)를 설정할 수 있다면 정확성이 필요한 연구 작업에는 0.0~0.2를 사용하십시오.** 낮은 온도는 출력 편차를 줄이지만 인용 조작을 막지는 못합니다. [Claude Opus 4.7 이후 모델](https://platform.claude.com/docs/en/models/opus-5-5/migration-guide) 등 일부 최신 모델은 기본값이 아닌 온도를 설정하면 오류를 반환합니다.',
        ],
        columns: ['작업', '권장 온도(T)', '이유'],
        rows: [
          {
            '작업': '인용 생성',
            '권장 온도(T)': '0.0~0.1',
            '이유': '실행 간 편차 감소, 검증은 여전히 필요',
          },
          {
            '작업': '요약',
            '권장 온도(T)': '0.1~0.3',
            '이유': '사실적이지만 자연스러운 문체',
          },
          {
            '작업': '가설 브레인스토밍',
            '권장 온도(T)': '0.7~0.9',
            '이유': '다양한 출력이 아이디어 범위를 증가시킴',
          },
          {
            '작업': '문헌 검토 초안',
            '권장 온도(T)': '0.2~0.4',
            '이유': '정확도와 가독성의 균형',
          },
        ],
      },
      oneWrongToken: {
        title: '🔍 하나의 잘못된 토큰',
        content: [
          '온도가 높으면 토큰 하나 차이로 "Smith 2024"가 "Smith 2023"이 되거나 "Nature"가 "Nature Methods"가 될 수 있습니다. 낮은 값은 이런 편차를 줄이지만 T = 0.0에서도 잘못된 연도가 나올 수 있으며, 이를 잡는 것은 검증입니다.',
        ],
      },
      contextWindow: {
        title: '모델별 AI 연구 도구: 컨텍스트 윈도우 한계',
        content: [
          '**컨텍스트 윈도우 크기는 LLM이 세션에서 처리할 수 있는 연구 논문의 수를 결정합니다 — 이것이 대규모 문헌 합성의 주요 기술적 제약입니다.**',
        ],
        columns: ['모델', '컨텍스트 윈도우', '대략적인 페이지 처리 용량'],
        rows: [
          {
            '모델': 'GPT-6.3 Astra (OpenAI)',
            '컨텍스트 윈도우': '1.05M 토큰',
            '대략적인 페이지 처리 용량': '약 800페이지(대략적 추정)',
          },
          {
            '모델': 'Claude Opus 5.5 (Anthropic)',
            '컨텍스트 윈도우': '1M 토큰',
            '대략적인 페이지 처리 용량': '약 800페이지(대략적 추정)',
          },
          {
            '모델': 'Gemini 4 Carbon (Google DeepMind)',
            '컨텍스트 윈도우': '1M 토큰',
            '대략적인 페이지 처리 용량': '약 800페이지(대략적 추정)',
          },
        ],
        items: [
          '세 모델 모두 약 100만 토큰을 명시합니다. 대략 학술 논문 800페이지, 15페이지 논문 약 50편에 해당합니다(프롬프트와 답변 제외). 더 큰 문헌 검토에는 분할 처리나 검색이 필요하며, "lost in the middle" 효과로 컨텍스트 중간의 자료는 덜 활용될 수 있습니다. 채팅 앱의 한도는 API보다 낮을 수 있습니다.',
          '논문이 수백 편인 코퍼스라면 모두 프롬프트에 붙여 넣지 말고 RAG 파이프라인(논문을 나눠 벡터 데이터베이스에 임베딩하고 의미 유사도로 검색)을 사용하십시오.',
          '컨텍스트 윈도우와 모델이 긴 컨텍스트의 중간에서 정보를 잃는 이유에 대한 자세한 설명은 [컨텍스트 윈도우 설명](/ko/prompt-engineering/context-windows-explained-why-ai-forgets)을 참조하십시오.',
        ],
      },
      lostInMiddle: {
        title: '🔍 중간에서 길을 잃음',
        content: [
          '명시된 윈도우 안에서도 모델은 긴 입력의 중간 정보를 덜 안정적으로 활용한다는 점이 ["Lost in the Middle" 연구(Liu 외, 2023)](https://arxiv.org/abs/2307.03172)에서 확인되었습니다. 중요한 자료는 앞이나 끝에 두고 질문은 문서 뒤에 쓰십시오.',
        ],
      },
      globalContext: {
        title: '연구 AI를 위한 글로벌 및 지역별 맥락',
        content: [
          '한국에서는 연구 데이터에 개인정보가 포함되면 개인정보 보호법이 적용되며 개인정보보호위원회(PIPC)의 안내를 확인해야 합니다. 학술지와 소속 기관의 AI 사용 공개 규정도 확인하십시오. EU에서는 AI Act가 위험 등급별 의무를 정하며, 학술 출판은 고위험 용도로 명시되어 있지 않습니다. 이는 법률 자문이 아닙니다.',
          '중국 연구자들은 **Qwen**(Alibaba)과 **DeepSeek** 모델을 자주 사용하며, 오픈 웨이트 버전은 로컬에서도 실행할 수 있습니다. 중국의 AI 생성 콘텐츠 표시 규정은 주로 서비스 제공자와 플랫폼을 대상으로 하므로, 소속 기관과 출판사가 요구하는 공개 사항을 확인하십시오.',
          '데이터를 클라우드로 보낼 수 없다면 **Ollama**로 소형 오픈 웨이트 모델을 로컬에서 실행할 수 있습니다. 예를 들어 Llama 3.1 8B는 RAM 8GB 이상인 컴퓨터에서 구동됩니다. 프롬프트는 내 컴퓨터의 모델로 전달되며, 기관의 데이터 규정도 확인하십시오.',
        ],
      },
      commonMistakes: {
        title: 'AI 연구의 일반적인 실수',
        content: [
          '**AI 연구 도구를 사용할 때 이러한 일반적인 실수를 피하십시오:**',
        ],
        items: [
          '**실제 작업이 아닌 벤치마크 순위로 선택** — **수정:** 작업 적합성으로 고르십시오. 최상위 모델에 비용을 내기 전에 더 작고 저렴한 모델을 자신의 요약 작업으로 시험해 보십시오.',
          '**큰 컨텍스트 윈도우가 곧 품질이라고 가정** — **수정:** 크기는 하나의 요소일 뿐 품질 지표가 아닙니다. 대규모 코퍼스에서는 중요하지만 소규모 검토에서는 정확성과 가격이 더 중요합니다.',
          '**모든 작업에 최상위 모델 사용** — **수정:** 단순 분류는 소형 모델에 맡기고 어려운 읽기와 쓰기에 대형 모델을 쓰십시오. PromptQuorum의 동시 전송으로 쉽게 비교할 수 있습니다.',
          '**데이터 처리 위치 무시** — **수정:** 미공개 데이터나 개인정보를 보내기 전에 프롬프트와 논문이 어디에서 처리되는지 확인하십시오. Ollama 로컬 모델도 선택지입니다.',
          '**한 업체에만 의존** — **수정:** 연구 프롬프트를 업체 중립적으로 유지해 여러 모델에 보내고, 하나가 바뀌면 전환하십시오.',
        ],
      },
      relatedReading: {
        title: '관련 읽기',
        items: [
          '[RAG 설명](/ko/prompt-engineering/rag-explained) — Elicit, Consensus 및 유사한 연구 도구를 구동하는 검색 아키텍처',
          '[AI 한계 — LLM이 할 수 없는 것](/ko/prompt-engineering/ai-limitations-what-llms-cant-do) — 환각이 수정 가능한 버그가 아닌 구조적인 이유',
          '[프롬프트 인젝션 및 보안](/ko/prompt-engineering/prompt-injection-and-security) — 연구 파이프라인에 스크래핑된 웹 콘텐츠를 입력할 때의 간접 인젝션 위험',
          '[연쇄 사고 프롬프팅](/ko/prompt-engineering/chain-of-thought-prompting) — 체계적 분석 작업을 위한 구조화된 추론',
          '[온도 및 Top-P 설명](/ko/prompt-engineering/temperature-and-top-p-control-ai-creativity) — 무작위성 매개변수가 인용 생성에서 사실적 정확도에 미치는 영향',
          '[프롬프트 엔지니어링이란?](/ko/prompt-engineering/what-is-prompt-engineering) — 구조화된 AI 지시의 기본 정의',
          '[Qwen vs Llama vs Mistral](/ko/local-llms/qwen-vs-llama-vs-mistral) — 로컬 추론을 위한 주요 오픈 소스 모델 비교',
          '[코딩을 위한 최고의 로컬 LLM](/ko/local-llms/best-local-llms-for-coding) — 소프트웨어 개발 작업을 위한 로컬 모델 평가',
          '[오픈 소스 대 독점 LLM](/ko/prompt-engineering/open-source-vs-proprietary-llms) — 연구 워크플로우를 위한 모델 선택 시 트레이드오프',
        ],
      },
      howToStart: {
        title: 'AI 연구를 수행하는 방법',
        numberedItems: [
          '**발견, 수집, 합성, 검증 단계별로 연구 워크플로우를 매핑하십시오.** 탐색적 발견에는 Perplexity, 구조화된 문헌 추출에는 Elicit, 증거 합성에는 Consensus, 인용 검증에는 scite.ai를 사용하십시오. 각 작업을 그에 맞게 설계된 도구로 라우팅하십시오.',
          '**모델이 지원하면 인용 작업에는 낮은 온도를 설정하십시오.** 인용은 0.0~0.1, 가설 브레인스토밍에만 0.7~0.9를 사용합니다. 검증을 대신하지는 않습니다.',
          '**역할, 범위, 목표, 인용 요건, 출력 형식으로 연구 프롬프트를 구조화하십시오.** 예: "당신은 체계적 검토 연구자입니다. 2020년에서 2026년 사이의 동료 심사 논문만 분석하십시오. [주제]에 대한 과학적 합의를 요약하십시오. 저자, 연도, 학술지로 각 주장을 인용하십시오. 테이블로 반환하십시오: 주장 | 소스 | 연도 | 신뢰도."',
          '**다중 모델 대조로 취약한 인용을 찾으십시오.** PromptQuorum으로 같은 연구 질문을 GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Carbon에 보냅니다. 저자, 연도, 학술지가 다른 인용은 Google Scholar나 PubMed에서 직접 확인하십시오.',
          '**학술 저작물에 포함하기 전에 모든 인용을 수동으로 검증하십시오.** AI가 생성한 모든 참고문헌은 소스 데이터베이스에 대해 확인해야 합니다. 환각된 인용이 NeurIPS 2025를 포함한 엘리트 컨퍼런스 논문에서 동료 심사를 통과한 것으로 확인되었습니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '2026년 학술 연구에 가장 좋은 AI 도구는 무엇입니까?',
            a: '모든 연구 단계에 맞는 도구는 없습니다. Elicit은 1억 3,800만 편 이상의 논문을 바탕으로 한 구조화 검토와 데이터 추출에, Consensus는 Consensus Meter를 통한 빠른 증거 개요에, Perplexity는 웹과 학술 자료 탐색에 적합합니다. 순서대로 쓰고 출처를 확인하는 것이 하나에 의존하는 것보다 낫습니다.',
          },
          {
            q: 'AI가 생성한 연구 결과물은 얼마나 정확합니까?',
            a: '작업과 모델에 따라 다릅니다. OpenAI는 PersonQA에서 o3 33%, o4-mini 48%의 환각률을 보고했고, Vectara 요약 리더보드의 최저치는 1.8%입니다. 2026년 1월 GPTZero는 NeurIPS 2025 채택 논문에서 환각 인용 100건을 보고했습니다. 전문가 심사도 모든 오류를 잡지는 못합니다.',
          },
          {
            q: 'AI가 한 번에 처리할 수 있는 학술 논문은 몇 편입니까?',
            a: '컨텍스트 윈도우에 달려 있습니다. GPT-6.3 Astra, Claude Opus 5.5, Gemini 4 Carbon은 각각 약 1M 토큰으로, 추정상 학술 논문 약 800페이지입니다. 더 큰 자료에는 벡터 데이터베이스를 쓰는 RAG 파이프라인이 필요합니다.',
          },
          {
            q: '학술 논문에서 AI가 생성한 참고문헌을 인용하는 것이 안전합니까?',
            a: '아니요 — 검증 없이는 안전하지 않습니다. AI 모델은 잘못된 저자, 잘못된 권호, 잘못된 DOI가 포함될 수 있는 그럴듯한 인용을 생성합니다. AI가 생성한 모든 인용은 학술 저작물에 포함하기 전에 소스 데이터베이스(Google Scholar, PubMed, arXiv)에 대해 검증해야 합니다. NeurIPS 2025를 포함한 주요 기계 학습 컨퍼런스 논문에서 환각된 인용이 발견되었습니다.',
          },
          {
            q: '미국 외부에서 AI 연구 지원이 다르게 작동합니까?',
            a: '도구는 비슷하지만 규정과 이용 가능 여부가 다릅니다. 한국에서는 개인정보 보호법과 소속 기관의 AI 공개 규정을, EU에서는 GDPR을 확인하십시오. 중국에서는 Qwen과 DeepSeek가 흔합니다. 데이터를 외부로 보낼 수 없으면 RAM 8GB 이상에서 Ollama로 Llama 3.1 8B를 로컬 실행할 수 있습니다.',
          },
          {
            q: 'AI 연구 작업에 어떤 온도를 사용해야 합니까?',
            a: '모델이 온도를 받으면 인용 작업은 0.0~0.1, 요약은 0.1~0.3, 0.7~0.9는 브레인스토밍에만 사용합니다. 일부 최신 추론 모델은 사용자 지정 온도를 거부하며, 어떤 값도 지어낸 인용을 막지 못합니다.',
          },
          {
            q: 'Elicit이란 무엇이며 어떻게 작동합니까?',
            a: 'Elicit은 1억 3,800만 개 이상의 학술 논문과 545,000개의 임상 시험에서 의미론적 검색을 사용하는 AI 연구 보조 도구입니다. 키워드 검색과 달리 개념적 유사성으로 논문을 매칭합니다. 핵심 기능은 구조화된 데이터 추출로, 키워드 매칭 없이도 비교 테이블에서 PDF 전문에서 직접 방법론, 표본 크기, 결과를 추출합니다.',
          },
          {
            q: 'AI 연구 도구가 유료 장벽 뒤의 논문에 접근할 수 있습니까?',
            a: '많은 연구 도구가 유료 논문의 제목과 초록을 색인하지만, 전문 접근은 대체로 오픈 액세스나 출판사 협약 범위에 한정됩니다. 접근 권한이 있는 논문에 대해 질문하려면 PDF를 업로드하십시오. NotebookLM과 Elicit이 지원합니다.',
          },
          {
            q: '환각된 인용을 어떻게 감지합니까?',
            a: 'Google Scholar나 PubMed에서 인용을 실행하십시오. 저자 이름, 학술지, 권호, 연도, DOI가 정확히 일치하는지 확인하십시오. scite.ai를 사용하여 논문에 인용 활동이 있는지 확인하십시오 — 영향력 있는 논문에 인용이 전혀 없는 것은 경고 신호입니다. 두 번째 AI 모델로 검증하십시오: 다른 저자나 학술지 세부 정보를 반환하면 두 버전 모두 수동 검증이 필요합니다.',
          },
          {
            q: 'Perplexity AI는 학술 연구에 신뢰할 수 있습니까?',
            a: 'Perplexity AI는 탐색적 연구(주제 파악, 핵심 연구자 식별, 추가 조사를 위한 관련 소스 찾기)에 신뢰할 수 있습니다. 동료 심사를 받지 않은 소스를 포함한 웹을 검색하기 때문에 최종 인용 소스로는 신뢰할 수 없습니다. 발견을 위해 Perplexity를 사용한 다음 인용하기 전에 Elicit, Semantic Scholar 또는 직접 데이터베이스 검색을 사용하여 특정 주장을 검증하십시오.',
          },
          {
            q: '인용을 절대 지어내지 않는 AI가 있습니까?',
            a: '없습니다. 논문 데이터베이스에서 검색하는 도구는 기억으로 답하는 챗봇보다 가짜 참고문헌이 적지만, 논문을 잘못 읽거나 다른 주장에 붙일 수 있습니다. 모든 출처를 열어 저자, 연도, DOI와 본문이 그 문장을 뒷받침하는지 확인하십시오.',
          },
        ],
      },
      sources: {
        title: '출처 및 추가 읽기',
        items: [
          '[Schulhoff et al., 2024. "The Prompt Report: A Systematic Survey of Prompting Techniques"](https://arxiv.org/abs/2406.06608) — 연구 워크플로우에 적용 가능한 58개 이상의 프롬프팅 기법을 목록화',
          '[GPTZero, 2026. "GPTZero finds 100 new hallucinations in NeurIPS 2025 conference papers"](https://gptzero.me/news/neurips/) — NeurIPS 채택 논문에서 발견된 환각 인용',
          '[Federal Reserve Bank of St. Louis, 2025. "The Impact of Generative AI on Work Productivity"](https://www.stlouisfed.org/on-the-economy/2025/feb/impact-generative-ai-work-productivity) — AI를 사용하는 근로자들은 AI 지원 시간에 33% 더 높은 생산성을 보고',
          '[Vectara Hallucination Evaluation Model (HHEM)](https://huggingface.co/vectara/hallucination_evaluation_model) — 여러 도메인에서 LLM 환각률을 측정하는 오픈 소스 모델 및 리더보드',
          '[Elicit Research Documentation](https://elicit.com/research) — Elicit의 의미론적 검색 및 구조화된 추출 방법론에 대한 기술 문서',
          '[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard) — 문서 요약 시 모델별 환각률',
          '[OpenAI, o3 and o4-mini System Card](https://cdn.openai.com/pdf/2221c875-02dc-4789-800b-e7758f3722c1/o3-and-o4-mini-system-card.pdf) — PersonQA 환각 결과',
          '[Liu et al., 2023. "Lost in the Middle"](https://arxiv.org/abs/2307.03172) — 긴 입력 내 위치가 모델 활용에 미치는 영향',
          '[Szeider, 2026. "Unmediated AI-Assisted Scholarly Citations"](https://arxiv.org/abs/2602.01686) — 서지 데이터베이스에서 참고문헌을 직접 가져오기',
        ],
      },
    },
  },
};
