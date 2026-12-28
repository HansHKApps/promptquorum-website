// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: prompt-evaluation-metrics
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = {
    en: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-en.webp',
      title: 'Prompt Evaluation Metrics: What to Measure and How',
      seoTitle: 'Prompt Evaluation Metrics: Pass Rate, BLEU & LLM-as-Judge (2026)',
      metaDescription: 'Learn which prompt evaluation metrics to use by output type: pass rate for JSON, BLEU for translation, semantic similarity for paraphrase, LLM-as-judge for free text.',
      ogDescription: 'Choose the right prompt evaluation metric for your output type. Compare pass rate, BLEU, semantic similarity, and LLM-as-judge — with regression detection workflow.',
      twitterDescription: 'Pass rate, BLEU, semantic similarity, or LLM-as-judge? Pick the right prompt evaluation metric by output type. Framework + regression alerts.',
      intro: 'Choosing the wrong evaluation metric for your prompt produces misleading results that hide real production failures. BLEU scores are meaningless for JSON outputs. Binary pass/fail says nothing about nuanced generation quality. The metric that works depends entirely on what your prompt produces.',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '10 min read',
      educationalLevel: 'Intermediate',
      audience: 'Developers and teams deploying LLMs in production',
      primaryTerm: 'prompt evaluation metrics',
      aboutTopics: ['pass rate', 'BLEU score', 'LLM-as-judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**Prompt evaluation metrics are quantitative signals that measure whether a prompt reliably produces the intended output.** The right metric depends on your output type: pass rate for structured data, BLEU for translation, semantic similarity for paraphrase tasks, and LLM-as-judge for nuanced free text generation.',
      quickFacts: [
        'A 90% pass rate means 1 in 10 test cases failed',
        'BLEU was published in 2002 as a metric for machine translation',
        'Set semantic similarity thresholds from your own labeled examples',
        'An LLM judge can score large test sets without manual review of every output',
        'A drop of 5 points in pass rate is a practical starting threshold for alerts',
        'The same test set can produce different scores on different models',
      ],
      toc: [
        { label: 'Key Takeaways', anchor: '#key-takeaways' },
        { label: 'What Are Prompt Evaluation Metrics?', anchor: '#definition' },
        { label: 'Metrics by Output Type', anchor: '#metric-types' },
        { label: 'How To Score a Prompt', anchor: '#prompt-score' },
        { label: 'Pass Rate: A Core Metric', anchor: '#pass-rate' },
        { label: 'BLEU Score: When to Use It', anchor: '#bleu' },
        { label: 'Semantic Similarity Scoring', anchor: '#semantic-similarity' },
        { label: 'LLM-as-Judge Evaluation', anchor: '#llm-as-judge' },
        { label: 'How To Detect Metric Regression', anchor: '#regression-metrics' },
        { label: 'How To Start', anchor: '#how-to-start' },
        { label: 'Common Mistakes', anchor: '#common-mistakes' },
        { label: 'Regional Considerations', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Sources', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: 'Key Takeaways',
          items: [
            'Pass rate (correct outputs / total) is usually the most actionable metric for production prompts with structured outputs',
            'BLEU score measures n-gram overlap and is meaningful only for translation and summarization tasks',
            'Semantic similarity (cosine similarity of embeddings) usually outperforms BLEU for paraphrase and rewriting tasks',
            'LLM-as-judge uses a strong model to score nuanced free-text outputs against a rubric',
            'Track pass rate per prompt version and alert on drops of more than 5 percentage points',
            'No single metric covers all output types - choose based on your prompt\'s intended output format',
          ],
        },
        definition: {
          id: 'definition',
          title: 'What Are Prompt Evaluation Metrics?',
          content: '**Prompt evaluation metrics are quantitative signals that tell you whether a prompt reliably produces the intended output across the inputs that matter.** Without metrics, prompt evaluation is subjective: two engineers reviewing the same prompt against different examples will reach different conclusions.\n\nThe right metric depends on what your prompt is supposed to produce. A JSON extraction prompt needs different metrics than a creative writing prompt. When you choose the right metric for your task, you can [evaluate prompt quality](/prompt-engineering/how-to-evaluate-prompt-quality) systematically. Choosing the wrong metric produces misleading scores that tell you nothing about real production quality.',
          snippets: [
            { type: 'in-one-sentence', text: 'Prompt evaluation metrics are quantitative signals that measure whether a prompt reliably produces the intended output across a representative test set.' },
            { type: 'in-plain-terms', text: 'Think of them as unit tests for AI: you define what "correct" looks like, run the prompt on 20+ examples, and score the pass rate. A 95% score on 20 examples means one of them failed.' }
          ],
          callouts: [
            { type: 'tip', label: 'Pro Tip', text: 'Start with pass rate before adding complex metrics. Binary correct/incorrect is often more actionable than a 1–5 rubric.' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: 'What Metrics Apply to Structured Output vs Free Text vs Code?',
          content: '**Output type determines which metric is valid. Using BLEU on JSON outputs or pass/fail on creative generation tasks produces meaningless scores.**',
          columns: ['Output Type', 'Recommended Metric', 'Why'],
          rows: [
            { 'Output Type': 'JSON / structured data', 'Recommended Metric': 'Binary pass/fail', 'Why': 'Either valid + correct or not. No partial credit.' },
            { 'Output Type': 'Classification', 'Recommended Metric': 'Accuracy (binary)', 'Why': 'One correct label per input.' },
            { 'Output Type': 'Translation / summarization', 'Recommended Metric': 'BLEU or ROUGE', 'Why': 'Reference text available for comparison.' },
            { 'Output Type': 'Paraphrase / rewriting', 'Recommended Metric': 'Semantic similarity', 'Why': 'Meaning-preserving, not word-for-word.' },
            { 'Output Type': 'Free text / creative', 'Recommended Metric': 'LLM-as-judge', 'Why': 'Nuanced rubric needed, no reference text.' },
            { 'Output Type': 'Code generation', 'Recommended Metric': 'Test pass rate', 'Why': 'Run unit tests against generated code.' },
          ],
          callouts: [
            { type: 'insight', label: 'Key Point', text: 'Output type drives metric choice. A common mistake is applying BLEU to non-translation tasks — it measures word overlap, not format compliance.' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: 'How Do You Score a Prompt\'s Quality?',
          content: '**A prompt score is the share of test cases a prompt passes, or a weighted average of several such scores, measured on a fixed test set.** It describes how the prompt performs with one model on those inputs, not the quality of the text on its own.\n\nScore each check from 0 to 1, weight it by how costly a failure is, and add the weighted values. With illustrative weights: format 0.95 × 0.5 + correctness 0.80 × 0.3 + tone 0.90 × 0.2 = 0.895, or about 90 out of 100.\n\nKeep must-pass checks outside the average: invalid JSON or a leaked secret should fail the case whatever the other scores are.',
          columns: ['Score component', 'What it checks', 'How to score it'],
          rows: [
            { 'Score component': 'Format', 'What it checks': 'Valid JSON, required fields, length limit', 'How to score it': 'Code check, pass or fail' },
            { 'Score component': 'Correctness', 'What it checks': 'Answer matches the expected label or value', 'How to score it': 'Compare with a labeled test set' },
            { 'Score component': 'Groundedness', 'What it checks': 'Claims are supported by the supplied context', 'How to score it': 'LLM judge that sees the context' },
            { 'Score component': 'Relevance', 'What it checks': 'Output answers the actual request', 'How to score it': 'LLM judge or human review' },
            { 'Score component': 'Consistency', 'What it checks': 'Same input gives the same result again', 'How to score it': 'Run each case several times' },
          ],
          callouts: [
            { type: 'tip', label: 'Pro Tip', text: 'Report a score together with the model, the prompt version and the test set. Without those three it cannot be compared with another score.' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: 'What Is Pass Rate and Why Is It So Useful?',
          content: '**Pass rate is the percentage of test inputs where the prompt output meets the defined success criteria — and it is usually the most actionable metric because it estimates how often similar inputs will fail in production.** A pass rate of 92% means 8% of your test cases failed. Expect a similar rate in production only if the test set resembles real inputs.\n\nPass rate = passing outputs / total test cases\n\nFor structured outputs, define "pass" precisely before running tests: valid JSON, required fields present, values within allowed enum, length under the specified limit. For classification, "pass" means the correct label was returned.\n\nTrack pass rate per prompt version. A drop of more than 5 percentage points is a regression. A drop of more than 10 percentage points should block production deployment. When you [build a prompt library](/prompt-engineering/build-a-prompt-library), establish baseline pass rates for each prompt to detect regressions.',
          callouts: [
            { type: 'warning', label: 'Warning', text: 'A pass rate of 90% means 1 in 10 test cases failed. Set your regression threshold by the cost of a failure in production, not by what looks good on a dashboard.' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'What Is BLEU Score and When Should You Use It?',
          content: '**BLEU (Bilingual Evaluation Understudy) score measures n-gram overlap between a model output and a reference text.** It is the standard metric for machine translation and is appropriate for any task where the output should closely match a reference.\n\nBLEU is misleading for:\n\n- **JSON or structured output:** BLEU scores format tokens, not semantic correctness\n- **Instruction-following:** A prompt that follows all instructions but paraphrases differently will score low on BLEU\n- **Creative generation:** BLEU penalizes lexical variety even when quality is high\n\nWhen BLEU is appropriate: translation tasks where a gold reference exists, summarization against a human-written summary, extractive QA with expected verbatim answers.',
          callouts: [
            { type: 'note', label: 'Did You Know?', text: 'BLEU was designed in 2002 for machine translation. It has known limitations for open-ended generation but remains the standard for MT benchmarks.' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: 'What Is Semantic Similarity Scoring?',
          content: '**Semantic similarity measures how close two texts are in meaning by computing the cosine similarity of their embeddings.** It usually outperforms BLEU for paraphrase and rewriting tasks because it captures meaning rather than word choice.\n\nHow it works: embed the model output and the reference using OpenAI text-embedding-3-small or a local embedding model, then compute cosine similarity. There is no universal pass mark: similarity values depend on the embedding model and the type of text, so set the cut-off from examples you have labeled as acceptable or not. BERTScore is a related option that compares contextual token embeddings.\n\nLimitations: semantic similarity does not check factual accuracy, does not detect format violations, and can score hallucinated content highly if the hallucination is semantically similar to the expected answer.',
          callouts: [
            { type: 'tip', label: 'Pro Tip', text: 'OpenAI\'s list price on December 13, 2026 is $0.02 per 1M input tokens for text-embedding-3-small and $0.13 for text-embedding-3-large. For code, test a code-specific embedding model.' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'What Is LLM-as-Judge Evaluation?',
          content: '**LLM-as-judge uses a capable model — typically GPT-6.2 Sol or Claude Opus 5.5 — to score outputs against a rubric.** This scales evaluation to thousands of test cases without human review and handles quality dimensions that binary metrics cannot capture: coherence, tone, completeness, and factual accuracy.\n\nThe judge approach requires:\n\n1. A detailed rubric (scoring criteria per dimension)\n2. A structured output format (e.g., JSON with score + justification)\n3. When you [test prompts across models](/prompt-engineering/how-to-test-prompts-across-models), calibrate the judge against human judgments for your specific task\n\nBefore you rely on a judge, score a sample of the same outputs by hand and check how often you and the judge agree.',
          columns: ['Dimension', 'Advantage', 'Limitation'],
          rows: [
            { 'Dimension': 'Scale', 'Advantage': 'Large test sets without manual scoring', 'Limitation': 'API cost increases with volume' },
            { 'Dimension': 'Nuance', 'Advantage': 'Handles complex rubrics', 'Limitation': 'Model bias toward own output style' },
            { 'Dimension': 'Consistency', 'Advantage': 'Same rubric for every case', 'Limitation': 'Sensitive to judge prompt wording' },
            { 'Dimension': 'Cost', 'Advantage': 'Usually cheaper than human review at scale', 'Limitation': 'Expensive for small test sets' },
          ],
          promptExamples: [
            {
              badLabel: 'Vague Rubric',
              bad: 'Rate the quality of this output on a scale of 1 to 5.',
              goodLabel: 'Explicit Multi-Dimensional Rubric',
              good: 'Score this output on 3 dimensions (1–3 each): (1) Factual accuracy — does it match the reference facts? (2) Completeness — are all required fields addressed? (3) Tone — is it appropriately professional? Return JSON: {"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: 'Warning', text: 'LLM-as-judge has a self-bias: models score outputs similar to their own style higher. Use a different model as judge than the one generating outputs.' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: 'How Do You Detect Metric Regression?',
          content: '**Track your primary metric per prompt version and alert when it drops more than 5 percentage points from the established baseline.** Run the same test set before and after every prompt change, model update, or temperature adjustment.\n\nWhen you implement [prompt audit and regression risk](/prompt-engineering/prompt-audit-and-regression-risk) detection, follow this workflow:\n\n1. Record the current metric score as baseline (e.g., pass rate = 91%)\n2. Make the prompt change\n3. Re-run the full test set\n4. Compare new score against baseline\n5. If drop > 5 points: block the change, investigate, fix\n\nFor automated regression detection in CI/CD, tools like [Promptfoo](https://www.promptfoo.dev) integrate with GitHub Actions and can fail a PR if pass rate drops below a threshold.\n\nTo measure prompt performance over time, store the score, prompt version, model version and date for every run. Re-run the same test set on a schedule too, because a provider\'s model update can shift results without any prompt edit.',
          callouts: [
            { type: 'practice', label: 'Best Practice', text: 'Integrate Promptfoo with GitHub Actions to auto-fail PRs when pass rate drops below threshold. This helps keep prompt regressions out of production.' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'How To Start Measuring Prompt Evaluation Metrics',
          numberedItems: [
            'Identify your prompt output type: structured data, classification, translation/summarization, paraphrase, free text, or code.',
            'Select the appropriate metric: binary pass/fail for structured, BLEU for translation/summarization, semantic similarity for paraphrase, LLM-as-judge for free text, test pass rate for code.',
            'Build a test set of 20+ inputs with expected outputs or pass criteria written before you run any tests.',
            'Run the test set and record your baseline metric score.',
            'Set a regression alert threshold: alert if pass rate drops 5+ points from baseline.',
            'Run the metric automatically on every prompt change using Promptfoo or Braintrust.',
          ],
          callouts: [
            { type: 'insight', label: 'Key Point', text: 'Build your test set before writing the prompt, not after. Test cases defined post-hoc tend to match the current prompt rather than the real input distribution.' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'What Mistakes Should You Avoid with Prompt Evaluation Metrics?',
          items: [
            '**Mistake: Using BLEU on JSON or instruction-following prompts.** Fix: BLEU measures n-gram overlap, not format compliance or instruction adherence. Use binary pass/fail for structured outputs.',
            '**Mistake: LLM-as-judge with a vague rubric.** Fix: The judge prompt must define each score level explicitly. Vague rubrics like "score quality 1-5" produce inconsistent scores with no diagnostic value.',
            '**Mistake: No baseline before the first change.** Fix: Record the metric value before making any changes. Without a baseline you cannot detect regressions.',
            '**Mistake: Measuring only one metric.** Fix: Production prompts typically need both a primary metric (pass rate or accuracy) and a secondary metric (semantic similarity or LLM-as-judge) to catch different failure modes.',
          ],
        },
        relatedReading: {
          title: 'Related Reading',
          items: [
            '[How to Evaluate Prompt Quality](/prompt-engineering/how-to-evaluate-prompt-quality) — Three-component framework: accuracy, consistency, instruction-following rate',
            '[How to Test Prompts Across Models](/prompt-engineering/how-to-test-prompts-across-models) — Running the same test set on GPT, Claude, and Gemini',
            '[Prompt Audit and Regression Risk](/prompt-engineering/prompt-audit-and-regression-risk) — Automated regression suites and CI/CD gates',
            '[Braintrust vs Prompthub vs Vellum](/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — Comparing dedicated prompt evaluation platforms for teams',
            '[Best Prompt Testing & Evaluation Tools 2026](/prompt-engineering/best-prompt-testing-evaluation-tools) — Ranked tools for systematic prompt QA',
            '[How to Build a Prompt Library](/prompt-engineering/build-a-prompt-library) — Versioning and organizing prompts alongside their evaluation baselines',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Frequently Asked Questions',
          faqs: [
            { q: 'What are prompt evaluation metrics?', a: 'Prompt evaluation metrics are quantitative signals that measure whether a prompt produces the intended output reliably. Key metrics include pass rate (binary correct/incorrect), BLEU score (n-gram overlap for translation and summarization), semantic similarity (embedding cosine similarity for paraphrase tasks), and LLM-as-judge (model-scored quality rubric for free text). Choosing the wrong metric for your output type produces misleading scores.' },
            { q: 'What is pass rate in prompt evaluation?', a: 'Pass rate is the percentage of test inputs where the output meets defined success criteria. It estimates how often similar inputs would fail in production and is usually the most actionable metric for structured output prompts.' },
            { q: 'When should you use BLEU score for prompts?', a: 'BLEU is appropriate for translation and summarization tasks where output should match a reference text. It is misleading for JSON generation, instruction-following, and creative writing because it measures n-gram word overlap, not format compliance or semantic correctness. For example, a JSON extraction prompt that returns the correct structure but different phrasing can score low on BLEU despite being functionally correct.' },
            { q: 'What is LLM-as-judge evaluation?', a: 'LLM-as-judge uses a strong model such as GPT-6.2 Sol or Claude Opus 5.5 to score outputs against a rubric at scale. It handles quality dimensions that binary checks miss. The main risk is bias, for example a preference for its own writing, so compare a sample with human scores.' },
            { q: 'How do you detect prompt metric regression?', a: 'Track your primary metric per prompt version and alert when it drops more than 5 percentage points from the established baseline. The workflow is: record baseline metric before any change, make the change, re-run the full test set, compare against baseline. A drop of more than 5 points should block deployment. A drop of more than 10 points is a critical regression requiring investigation before proceeding.' },
            { q: 'Which metric should I use for JSON output prompts?', a: 'Use binary pass/fail for JSON output prompts. Define pass as valid JSON + required fields present + values within allowed range. BLEU and semantic similarity are not meaningful for structured outputs.' },
            { q: 'Can you combine multiple prompt evaluation metrics?', a: 'Yes — production prompts typically need a primary metric (pass rate for structured outputs, accuracy for classification) and a secondary metric (semantic similarity or LLM-as-judge) to catch different failure modes. A JSON extraction prompt might score 100% on pass rate but produce semantically wrong values that only a secondary check detects. Track both metrics independently and alert on either dropping below threshold.' },
            { q: 'How do you evaluate prompt quality for code generation?', a: 'Use test pass rate as the primary metric — generate code, run unit tests against it, and calculate the percentage that pass. This is more reliable than BLEU or semantic similarity because code can be functionally correct with entirely different syntax. Supplement with static analysis scores (linting errors, security findings) for a fuller quality picture.' },
            { q: 'Do regulations require prompt evaluation metrics?', a: 'No law discussed here names a specific metric. The EU AI Act sets testing and documentation duties for high-risk systems, which apply from December 2, 2027 or August 2, 2028 depending on the system. Personal data in test sets falls under data protection law. This is not legal advice.' },
            { q: 'What should a small team measure first?', a: 'Start with a pass/fail check on 20 or more real inputs for your most-used prompt and record the baseline. Add a judge rubric only where pass or fail cannot express the quality you care about.' },
            { q: 'How do you score a prompt\'s quality?', a: 'Run the prompt on a fixed test set, score each case with code checks and, where needed, a judge rubric, then report the pass rate or a weighted average. Name the model, prompt version and test set next to the score, because the number only applies to that combination.' },
            { q: 'What is prompt evaluation and how do you test prompts with metrics and judges?', a: 'Prompt evaluation means running a prompt on a set of test inputs and measuring the outputs against criteria written in advance. Use code checks for anything with a clear rule, such as valid JSON, and an LLM judge or a human for tone and usefulness. Record a baseline, then re-run after every change.' },
            { q: 'What does prompt eval rate mean in Ollama?', a: 'It is a speed figure, not a quality score. With the --verbose flag, Ollama prints prompt eval rate (how fast input tokens were processed) and eval rate (how fast output tokens were generated) in tokens per second. The API returns the underlying counts and durations.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'What Regional Factors Affect Prompt Evaluation Requirements?',
          content: '**No law covered here names a specific prompt metric, but documentation and data protection duties can apply to your evaluation records.**\n\n- **EU (AI Act):** Testing and documentation duties for high-risk systems apply from December 2, 2027 (Annex III uses) and August 2, 2028 (AI in regulated products), after the 2026 Digital Omnibus on AI. Whether a system is high-risk depends on its use.\n\n- **US (SOC 2 / NIST AI RMF):** SOC 2 does not prescribe prompt metrics, and the NIST AI RMF is voluntary. Versioned test results can support change management evidence; your auditor decides what is enough.\n\n- **Multilingual evaluation:** Evaluate each language version separately. BLEU scores and similarity thresholds do not transfer reliably between languages.\n\nThis is general information, not legal advice.',
        },
        sources: {
          title: 'Sources',
          items: [
            '[Promptfoo Documentation ([promptfoo.dev](https://promptfoo.dev))](https://www.promptfoo.dev) — Open-source prompt evaluation framework with built-in metrics including LLM-as-judge',
            '[Braintrust Evaluation Guide ([braintrust.dev](https://braintrust.dev))](https://www.braintrust.dev) — Production evaluation platform supporting pass rate, LLM-as-judge, and custom scoring',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — Original BLEU paper',
            '[DeepEval: Open-Source LLM Evaluation Framework ([github.com/confident-ai/deepeval](https://github.com/confident-ai/deepeval))](https://github.com/confident-ai/deepeval) — Confident AI, 2024–2025. Supports pass rate, hallucination detection, and LLM-as-judge metrics with CI/CD integration.',
            '[The Prompt Report: A Systematic Survey of Prompting Techniques (arXiv:2406.06608)](https://arxiv.org/abs/2406.06608) — Schulhoff et al., 2024. Comprehensive survey including evaluation methodology and metric selection for prompt engineering.',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — Self-preference bias in LLM judges',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — Embedding-based scoring',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — Embedding list prices',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — Token counts and durations behind eval rates',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — Revised AI Act dates',
          ],
        },
      },
    },
    de: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-de.webp',
      title: 'Prompt-Evaluierungsmetriken: Welche Metriken gelten für welche Ausgaben?',
      seoTitle: 'Prompt-Metriken: Pass Rate, BLEU & LLM-as-Judge (2026)',
      metaDescription: 'Welche Prompt-Metriken für welchen Output-Typ: Pass Rate für JSON, BLEU für Übersetzung, Semantic Similarity für Paraphrase, LLM-as-Judge für Freitext.',
      ogDescription: 'Die richtige Prompt-Metrik nach Output-Typ wählen. Pass Rate, BLEU, Semantic Similarity und LLM-as-Judge im Vergleich — mit Regressions-Erkennung.',
      twitterDescription: 'Pass Rate, BLEU oder LLM-as-Judge? Die richtige Prompt-Metrik nach Output-Typ wählen. Framework mit Regressions-Alerts.',
      intro: 'Die Auswahl der falschen Evaluierungsmetrik für Ihren Prompt führt zu irreführenden Ergebnissen, die echte Produktionsfehler verbergen. BLEU-Scores sind bedeutungslos für JSON-Ausgaben. Binäres Bestehen/Durchfallen sagt nichts über nuancierte Generierungsqualität aus. Die Metrik, die funktioniert, hängt völlig davon ab, was Ihr Prompt produziert.',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '10 Min. Lesezeit',
      educationalLevel: 'Intermediate',
      audience: 'Entwickler und Teams, die LLMs in der Produktion einsetzen',
      primaryTerm: 'Prompt-Evaluierungsmetriken',
      aboutTopics: ['Pass Rate', 'BLEU-Score', 'LLM-as-Judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**Prompt-Evaluierungsmetriken sind quantitative Signale, die messen, ob ein Prompt zuverlässig die beabsichtigte Ausgabe produziert.** Die richtige Metrik hängt von Ihrem Ausgabetyp ab: Pass Rate für strukturierte Daten, BLEU für Übersetzungen, semantische Ähnlichkeit für Paraphrasenaufgaben und LLM-as-Judge für nuancierte Freitextgenerierung.',
      quickFacts: [
        '90 % Pass Rate bedeutet: jeder zehnte Testfall ist durchgefallen',
        'BLEU wurde 2002 als Metrik für maschinelle Übersetzung veröffentlicht',
        'Schwellenwerte für semantische Ähnlichkeit aus eigenen gelabelten Beispielen ableiten',
        'Ein LLM-Judge kann große Testsätze bewerten, ohne dass jede Ausgabe von Hand geprüft wird',
        '5 Punkte Rückgang in der Pass Rate sind ein praktikabler Startwert für Alarme',
        'Derselbe Testsatz kann bei verschiedenen Modellen unterschiedliche Scores ergeben',
      ],
      toc: [
        { label: 'Wichtigste Erkenntnisse', anchor: '#key-takeaways' },
        { label: 'Was sind Prompt-Evaluierungsmetriken?', anchor: '#definition' },
        { label: 'Metriken nach Ausgabetyp', anchor: '#metric-types' },
        { label: 'Prompt-Qualität bewerten', anchor: '#prompt-score' },
        { label: 'Pass Rate: Eine Kernmetrik', anchor: '#pass-rate' },
        { label: 'BLEU-Score: Wann man ihn einsetzt', anchor: '#bleu' },
        { label: 'Semantische Ähnlichkeitsbewertung', anchor: '#semantic-similarity' },
        { label: 'LLM-as-Judge-Evaluierung', anchor: '#llm-as-judge' },
        { label: 'Metrikregressionen erkennen', anchor: '#regression-metrics' },
        { label: 'Wie startet man', anchor: '#how-to-start' },
        { label: 'Häufige Fehler', anchor: '#common-mistakes' },
        { label: 'Regionale Faktoren', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Quellen', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: 'Wichtigste Erkenntnisse',
          items: [
            'Pass Rate (richtige Ausgaben / Gesamtzahl) ist meist die aussagekräftigste Metrik für Produktions-Prompts mit strukturierten Ausgaben',
            'BLEU-Score misst n-Gramm-Überlap und ist nur für Übersetzungs- und Zusammenfassungsaufgaben aussagekräftig',
            'Semantische Ähnlichkeit (Cosinus-Ähnlichkeit von Embeddings) übertrifft BLEU meist bei Paraphrase- und Umschreibungsaufgaben',
            'LLM-as-Judge nutzt ein starkes Modell, um nuancierte Freitextausgaben anhand eines Bewertungsschemas zu bewerten',
            'Verfolgen Sie Pass Rate pro Prompt-Version und alarmieren Sie bei Rückgängen von mehr als 5 Prozentpunkten',
            'Keine einzelne Metrik deckt alle Ausgabetypen ab — wählen Sie basierend auf Ihrem beabsichtigten Ausgabeformat',
          ],
        },
        definition: {
          id: 'definition',
          title: 'Was sind Prompt-Evaluierungsmetriken?',
          content: '**Prompt-Evaluierungsmetriken sind quantitative Signale, die Ihnen sagen, ob ein Prompt zuverlässig die beabsichtigte Ausgabe über die Eingaben hinweg produziert, die wichtig sind.** Ohne Metriken ist die Prompt-Evaluierung subjektiv: zwei Ingenieure, die denselben Prompt gegen verschiedene Beispiele überprüfen, werden zu unterschiedlichen Schlussfolgerungen gelangen.\n\nDie richtige Metrik hängt davon ab, was Ihr Prompt produzieren soll. Ein JSON-Extraktions-Prompt benötigt andere Metriken als ein Kreativschreib-Prompt. Wenn Sie die richtige Metrik für Ihre Aufgabe wählen, können Sie [die Prompt-Qualität systematisch evaluieren](/de/prompt-engineering/how-to-evaluate-prompt-quality). Die Auswahl der falschen Metrik führt zu irreführenden Scores, die Sie nichts über echte Produktionsqualität sagen.',
          snippets: [
            { type: 'in-one-sentence', text: 'Prompt-Evaluierungsmetriken sind quantitative Signale, die messen, ob ein Prompt die beabsichtigte Ausgabe über einen repräsentativen Testsatz zuverlässig produziert.' },
            { type: 'in-plain-terms', text: 'Denken Sie an Unit-Tests für KI: Sie definieren, was „richtig“ ist, führen den Prompt auf 20+ Beispielen aus und bewerten die Pass Rate. 95 % bei 20 Beispielen heißt, dass eines durchgefallen ist.' }
          ],
          callouts: [
            { type: 'tip', label: 'Profi-Tipp', text: 'Beginnen Sie mit Pass Rate, bevor Sie komplexe Metriken hinzufügen. Binär richtig/falsch ist oft aussagekräftiger als eine 1–5-Bewertung.' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: 'Welche Metriken gelten für strukturierte Ausgaben, Freitext und Code?',
          content: '**Der Ausgabetyp bestimmt, welche Metrik gültig ist. Die Verwendung von BLEU auf JSON-Ausgaben oder Bestehen/Durchfallen auf kreativer Generierung führt zu bedeutungslosen Scores.**',
          columns: ['Ausgabetyp', 'Empfohlene Metrik', 'Warum'],
          rows: [
            { 'Ausgabetyp': 'JSON / strukturierte Daten', 'Empfohlene Metrik': 'Binäres Bestehen/Durchfallen', 'Warum': 'Entweder gültig + richtig oder nicht. Keine Teilpunkte.' },
            { 'Ausgabetyp': 'Klassifizierung', 'Empfohlene Metrik': 'Genauigkeit (binär)', 'Warum': 'Ein richtiges Label pro Eingabe.' },
            { 'Ausgabetyp': 'Übersetzung / Zusammenfassung', 'Empfohlene Metrik': 'BLEU oder ROUGE', 'Warum': 'Referenztext verfügbar für Vergleich.' },
            { 'Ausgabetyp': 'Paraphrase / Umschreibung', 'Empfohlene Metrik': 'Semantische Ähnlichkeit', 'Warum': 'Sinnbewahrend, nicht wortwörtlich.' },
            { 'Ausgabetyp': 'Freitext / Kreativ', 'Empfohlene Metrik': 'LLM-as-Judge', 'Warum': 'Nuanciertes Bewertungsschema nötig, kein Referenztext.' },
            { 'Ausgabetyp': 'Code-Generierung', 'Empfohlene Metrik': 'Test-Pass-Rate', 'Warum': 'Unit-Tests gegen generierten Code ausführen.' },
          ],
          callouts: [
            { type: 'insight', label: 'Wichtiger Punkt', text: 'Der Ausgabetyp bestimmt die Metrik-Wahl. Ein häufiger Fehler ist die Anwendung von BLEU auf nicht-Übersetzungs-Aufgaben — es misst Wort-Überlap, nicht Format-Einhaltung.' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: 'Wie bewertet man die Qualität eines Prompts mit einem Score?',
          content: '**Ein Prompt-Score ist der Anteil bestandener Testfälle oder ein gewichteter Mittelwert mehrerer solcher Werte, gemessen auf einem festen Testsatz.** Er beschreibt, wie der Prompt mit einem bestimmten Modell auf diesen Eingaben abschneidet, nicht die Qualität des Textes allein.\n\nBewerten Sie jede Prüfung von 0 bis 1, gewichten Sie sie nach den Kosten eines Fehlers und addieren Sie die gewichteten Werte. Mit Beispielgewichten: Format 0,95 × 0,5 + Korrektheit 0,80 × 0,3 + Ton 0,90 × 0,2 = 0,895, also rund 90 von 100.\n\nHalten Sie Ausschlusskriterien aus dem Mittelwert heraus: Ungültiges JSON oder ein preisgegebenes Geheimnis lässt den Testfall durchfallen, egal wie die übrigen Werte ausfallen.',
          columns: ['Bestandteil', 'Was geprüft wird', 'Wie bewertet wird'],
          rows: [
            { 'Bestandteil': 'Format', 'Was geprüft wird': 'Gültiges JSON, Pflichtfelder, Längengrenze', 'Wie bewertet wird': 'Prüfung per Code, bestanden oder nicht' },
            { 'Bestandteil': 'Korrektheit', 'Was geprüft wird': 'Antwort trifft erwartetes Label oder Wert', 'Wie bewertet wird': 'Vergleich mit gelabeltem Testsatz' },
            { 'Bestandteil': 'Quellentreue', 'Was geprüft wird': 'Aussagen sind durch den Kontext gedeckt', 'Wie bewertet wird': 'LLM-Judge mit Zugriff auf den Kontext' },
            { 'Bestandteil': 'Relevanz', 'Was geprüft wird': 'Ausgabe beantwortet die Anfrage', 'Wie bewertet wird': 'LLM-Judge oder menschliche Prüfung' },
            { 'Bestandteil': 'Konsistenz', 'Was geprüft wird': 'Gleiche Eingabe, erneut gleiches Ergebnis', 'Wie bewertet wird': 'Jeden Fall mehrmals ausführen' },
          ],
          callouts: [
            { type: 'tip', label: 'Profi-Tipp', text: 'Nennen Sie zu jedem Score das Modell, die Prompt-Version und den Testsatz. Ohne diese drei Angaben lässt er sich nicht mit einem anderen Score vergleichen.' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: 'Was ist Pass Rate und warum ist sie so nützlich?',
          content: '**Pass Rate ist der Prozentsatz der Testeingaben, bei denen die Prompt-Ausgabe die definierten Erfolgskriterien erfüllt — und sie ist meist die aussagekräftigste Metrik, da sie die Fehlerquote bei ähnlichen Eingaben in der Produktion abschätzt.** Eine Pass Rate von 92 % bedeutet, dass 8 % Ihrer Testfälle durchgefallen sind. In der Produktion ist nur dann eine ähnliche Quote zu erwarten, wenn der Testsatz den echten Eingaben ähnelt.\n\nPass Rate = bestandene Ausgaben / Gesamtzahl Testfälle\n\nFür strukturierte Ausgaben definieren Sie „Bestehen" präzise vor Testbeginn: gültiges JSON, erforderliche Felder vorhanden, Werte innerhalb zulässiger Enumerationen, Länge unter angegebenem Limit. Für Klassifizierung bedeutet „Bestehen" die richtige Etikette wurde zurückgegeben.\n\nVerfolgen Sie Pass Rate pro Prompt-Version. Ein Rückgang von mehr als 5 Prozentpunkten ist eine Regression. Ein Rückgang von mehr als 10 Prozentpunkten sollte die Produktionsbereitstellung blockieren. Wenn Sie [eine Prompt-Bibliothek aufbauen](/de/prompt-engineering/build-a-prompt-library), etablieren Sie Baseline-Pass-Rates für jeden Prompt zur Regressionserkennung.',
          callouts: [
            { type: 'warning', label: 'Warnung', text: 'Eine Pass Rate von 90 % bedeutet, dass jeder zehnte Testfall durchgefallen ist. Legen Sie den Regressions-Schwellenwert nach den Kosten eines Fehlers in der Produktion fest, nicht nach dem, was im Dashboard gut aussieht.' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'Was ist BLEU-Score und wann sollte man ihn verwenden?',
          content: '**BLEU (Bilingual Evaluation Understudy) Score misst n-Gramm-Überlap zwischen einer Modellausgabe und einem Referenztext.** Er ist die Standard-Metrik für maschinelle Übersetzung und geeignet für jede Aufgabe, bei der die Ausgabe stark mit einer Referenz übereinstimmen sollte.\n\nBLEU ist irreführend für:\n\n- **JSON oder strukturierte Ausgabe:** BLEU bewertet Format-Tokens, nicht semantische Korrektheit\n- **Befolgung von Anweisungen:** Ein Prompt, der alle Anweisungen befolgt, aber anders umschreibt, wird auf BLEU niedrig bewertet\n- **Kreative Generierung:** BLEU benachteiligt lexikalische Vielfalt, auch wenn die Qualität hoch ist\n\nWann BLEU geeignet ist: Übersetzungsaufgaben, wenn eine Gold-Referenz existiert, Zusammenfassung gegen eine von Menschen geschriebene Zusammenfassung, extraktive QA mit erwarteten verbatim-Antworten.',
          callouts: [
            { type: 'note', label: 'Wussten Sie?', text: 'BLEU wurde 2002 für maschinelle Übersetzung entworfen. Es hat bekannte Einschränkungen für offene Generierung, bleibt aber der Standard für MT-Benchmarks.' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: 'Was ist semantische Ähnlichkeitsbewertung?',
          content: '**Semantische Ähnlichkeit misst, wie nahe sich zwei Texte in der Bedeutung sind, durch Berechnung der Cosinus-Ähnlichkeit ihrer Embeddings.** Sie übertrifft BLEU meist für Paraphrase- und Umschreibungsaufgaben, da sie Bedeutung statt Wortauswahl erfasst.\n\nWie es funktioniert: Embedden Sie die Modellausgabe und die Referenz mit OpenAI text-embedding-3-small oder einem lokalen Embedding-Modell, dann berechnen Sie Cosinus-Ähnlichkeit. Eine allgemeingültige Bestehensgrenze gibt es nicht: Die Werte hängen vom Embedding-Modell und von der Textart ab. Leiten Sie die Grenze deshalb aus Beispielen ab, die Sie als akzeptabel oder nicht gelabelt haben. BERTScore ist eine verwandte Option, die kontextuelle Token-Embeddings vergleicht.\n\nEinschränkungen: Semantische Ähnlichkeit überprüft keine faktische Genauigkeit, erkennt Format-Verstöße nicht und kann halluzinierte Inhalte hoch bewerten, wenn die Halluzination semantisch ähnlich zur erwarteten Antwort ist.',
          callouts: [
            { type: 'tip', label: 'Profi-Tipp', text: 'Laut OpenAI-Preisliste am 13. Dezember 2026 kostet text-embedding-3-small 0,02 $ und text-embedding-3-large 0,13 $ je 1 Mio. Eingabe-Tokens. Für Code lohnt ein Test mit einem code-spezifischen Embedding-Modell.' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'Was ist LLM-as-Judge-Evaluierung?',
          content: '**LLM-as-Judge nutzt ein leistungsstarkes Modell — typischerweise GPT-6.2 Sol oder Claude Opus 5.5 — zur Bewertung von Ausgaben gegen ein Bewertungsschema.** Dies skaliert die Evaluierung auf Tausende von Testfällen ohne menschliche Überprüfung und behandelt Qualitätsdimensionen, die binäre Metriken nicht erfassen: Kohärenz, Ton, Vollständigkeit und faktische Genauigkeit.\n\nDer Judge-Ansatz erfordert:\n\n1. Ein detailliertes Bewertungsschema (Kriterien pro Dimension)\n2. Ein strukturiertes Ausgabeformat (z.B. JSON mit Score + Begründung)\n3. Wenn Sie [Prompts über Modelle hinweg testen](/de/prompt-engineering/how-to-test-prompts-across-models), kalibrieren Sie den Judge gegen menschliche Urteile für Ihre spezifische Aufgabe\n\nBevor Sie sich auf einen Judge verlassen, bewerten Sie eine Stichprobe derselben Ausgaben von Hand und prüfen Sie, wie oft Sie übereinstimmen.',
          columns: ['Dimension', 'Vorteil', 'Einschränkung'],
          rows: [
            { 'Dimension': 'Skalierung', 'Vorteil': 'Große Testsätze ohne Handbewertung', 'Einschränkung': 'API-Kosten steigen mit Volumen' },
            { 'Dimension': 'Nuance', 'Vorteil': 'Behandelt komplexe Bewertungsschemata', 'Einschränkung': 'Model Bias zu eigenem Output-Stil' },
            { 'Dimension': 'Konsistenz', 'Vorteil': 'Gleiches Bewertungsschema für jeden Fall', 'Einschränkung': 'Empfindlich auf Judge-Prompt-Wording' },
            { 'Dimension': 'Kosten', 'Vorteil': 'Meist günstiger als Handprüfung bei großen Mengen', 'Einschränkung': 'Teuer für kleine Testsätze' },
          ],
          promptExamples: [
            {
              badLabel: 'Vages Bewertungsschema',
              bad: 'Bewerten Sie die Qualität dieser Ausgabe auf einer Skala von 1 bis 5.',
              goodLabel: 'Explizites mehrdimensionales Bewertungsschema',
              good: 'Bewerten Sie diese Ausgabe auf 3 Dimensionen (je 1–3): (1) Faktische Genauigkeit — stimmt sie mit den Referenzfakten überein? (2) Vollständigkeit — werden alle erforderlichen Felder angesprochen? (3) Ton — ist es angemessen professionell? JSON zurückgeben: {"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: 'Warnung', text: 'LLM-as-Judge hat Self-Bias: Modelle bewerten Ausgaben ähnlich ihrem eigenen Stil höher. Verwenden Sie ein anderes Modell als Judge als das, das Outputs generiert.' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: 'Wie erkennt man Metrikregressionen?',
          content: '**Verfolgen Sie Ihre primäre Metrik pro Prompt-Version und alarmieren Sie, wenn sie mehr als 5 Prozentpunkte unter der etablierten Baseline fällt.** Führen Sie denselben Testsatz vor und nach jeder Prompt-Änderung, Model-Update oder Temperatur-Anpassung aus.\n\nWenn Sie [Prompt-Audit und Regressions-Risiko](/de/prompt-engineering/prompt-audit-and-regression-risk) Erkennung implementieren, befolgen Sie diesen Workflow:\n\n1. Zeichnen Sie den aktuellen Metrik-Score als Baseline auf (z.B. Pass Rate = 91%)\n2. Führen Sie die Prompt-Änderung durch\n3. Führen Sie den vollständigen Testsatz erneut aus\n4. Vergleichen Sie neuen Score gegen Baseline\n5. Wenn Rückgang > 5 Punkte: Blockieren, untersuchen, beheben\n\nFür automatisierte Regressionserkennung in CI/CD: Tools wie [Promptfoo](https://www.promptfoo.dev) integrieren mit GitHub Actions und können einen PR fehlschlagen lassen, wenn Pass Rate unter Schwellenwert fällt.\n\nUm die Prompt-Leistung über die Zeit zu messen, speichern Sie für jeden Lauf Score, Prompt-Version, Modellversion und Datum. Führen Sie denselben Testsatz auch in festen Abständen aus, denn ein Modell-Update des Anbieters kann Ergebnisse ohne jede Prompt-Änderung verschieben.',
          callouts: [
            { type: 'practice', label: 'Best Practice', text: 'Integrieren Sie Promptfoo mit GitHub Actions, um PRs automatisch fehlschlagen zu lassen, wenn Pass Rate unter Schwellenwert fällt. So gelangen Prompt-Regressionen seltener in die Produktion.' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Wie startet man mit Prompt-Evaluierungsmetriken?',
          numberedItems: [
            'Identifizieren Sie Ihren Prompt-Ausgabetyp: strukturierte Daten, Klassifizierung, Übersetzung/Zusammenfassung, Paraphrase, Freitext oder Code.',
            'Wählen Sie die geeignete Metrik: Binäres Bestehen/Durchfallen für strukturiert, BLEU für Übersetzung/Zusammenfassung, semantische Ähnlichkeit für Paraphrase, LLM-as-Judge für Freitext, Test-Pass-Rate für Code.',
            'Erstellen Sie einen Testsatz aus 20+ Eingaben mit erwarteten Ausgaben oder vor Testlauf geschriebenen Erfolgskriterien.',
            'Führen Sie den Testsatz aus und zeichnen Sie Ihren Baseline-Metrik-Score auf.',
            'Legen Sie einen Regressions-Alarm-Schwellenwert fest: Alarmieren Sie, wenn Pass Rate 5+ Punkte von Baseline abweicht.',
            'Führen Sie die Metrik automatisch bei jeder Prompt-Änderung mit Promptfoo oder Braintrust aus.',
          ],
          callouts: [
            { type: 'insight', label: 'Wichtiger Punkt', text: 'Erstellen Sie Ihren Testsatz vor dem Prompt-Schreiben, nicht danach. Post-hoc definierte Testfälle stimmen tendenziell mit dem aktuellen Prompt überein, statt der echten Input-Verteilung zu entsprechen.' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Welche Fehler sollte man bei Prompt-Evaluierungsmetriken vermeiden?',
          items: [
            '**Fehler: BLEU auf JSON oder Befolgung von Anweisungen verwenden.** Behebung: BLEU misst n-Gramm-Überlap, nicht Format-Einhaltung oder Befolgung. Verwenden Sie binäres Bestehen/Durchfallen für strukturierte Ausgaben.',
            '**Fehler: LLM-as-Judge mit vagem Bewertungsschema.** Behebung: Der Judge-Prompt muss jede Bewertungsstufe explizit definieren. Vage Schemata wie „Qualität 1–5 bewerten" führen zu inkonsistenten Scores ohne diagnostischen Wert.',
            '**Fehler: Keine Baseline vor der ersten Änderung.** Behebung: Zeichnen Sie den Metrik-Wert auf, bevor Sie Änderungen vornehmen. Ohne Baseline können Sie keine Regressionen erkennen.',
            '**Fehler: Nur eine Metrik messen.** Behebung: Produktions-Prompts benötigen typischerweise eine Primär-Metrik (Pass Rate oder Genauigkeit) und eine Sekundär-Metrik (semantische Ähnlichkeit oder LLM-as-Judge) um unterschiedliche Fehlermodi zu erfassen.',
          ],
        },
        relatedReading: {
          title: 'Weiterführende Literatur',
          items: [
            '[Wie man Prompt-Qualität evaluiert](/de/prompt-engineering/how-to-evaluate-prompt-quality) — Drei-Komponenten-Framework: Genauigkeit, Konsistenz, Befolgungsrate',
            '[Prompts über Modelle hinweg testen](/de/prompt-engineering/how-to-test-prompts-across-models) — Denselben Testsatz auf GPT, Claude und Gemini ausführen',
            '[Prompt-Audit und Regressions-Risiko](/de/prompt-engineering/prompt-audit-and-regression-risk) — Automatisierte Regressionssuits und CI/CD-Gates',
            '[Braintrust vs Prompthub vs Vellum](/de/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — Vergleich dedizierter Prompt-Evaluierungs-Plattformen für Teams',
            '[Best Prompt Testing & Evaluation Tools 2026](/de/prompt-engineering/best-prompt-testing-evaluation-tools) — Bewertete Tools für systematische Prompt-QA',
            '[Wie man eine Prompt-Bibliothek aufbaut](/de/prompt-engineering/build-a-prompt-library) — Versionierung und Organisation von Prompts neben ihren Evaluierungs-Baselines',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Häufig gestellte Fragen',
          faqs: [
            { q: 'Was sind Prompt-Evaluierungsmetriken?', a: 'Prompt-Evaluierungsmetriken sind quantitative Signale, die messen, ob ein Prompt die beabsichtigte Ausgabe zuverlässig produziert. Wichtige Metriken sind Pass Rate (binär richtig/falsch), BLEU-Score (n-Gramm-Überlap für Übersetzungen und Zusammenfassungen), semantische Ähnlichkeit (Cosinus-Ähnlichkeit von Embeddings für Paraphrasenaufgaben) und LLM-as-Judge (modellgestützte Qualitätsbewertung für Freitext). Die Auswahl der falschen Metrik für Ihren Ausgabetyp führt zu irreführenden Scores.' },
            { q: 'Was ist Pass Rate in der Prompt-Evaluierung?', a: 'Pass Rate ist der Prozentsatz der Testeingaben, bei denen die Ausgabe die definierten Erfolgskriterien erfüllt. Sie schätzt, wie oft ähnliche Eingaben in der Produktion scheitern würden, und ist für strukturierte Ausgaben meist die nützlichste Metrik.' },
            { q: 'Wann sollte man BLEU-Score für Prompts verwenden?', a: 'BLEU eignet sich für Übersetzungs- und Zusammenfassungsaufgaben, bei denen die Ausgabe stark mit einem Referenztext übereinstimmen sollte. Es ist irreführend für JSON-Generierung, Befolgung von Anweisungen und kreatives Schreiben, da es n-Gramm-Wort-Überlap misst, nicht Format-Einhaltung oder semantische Korrektheit. Beispielsweise kann ein JSON-Extraktions-Prompt, der die richtige Struktur zurückgibt, aber mit anderer Formulierung, auf BLEU niedrig bewertet werden, obwohl er funktionell korrekt ist.' },
            { q: 'Was ist LLM-as-Judge-Evaluierung?', a: 'LLM-as-Judge nutzt ein starkes Modell wie GPT-6.2 Sol oder Claude Opus 5.5, um Ausgaben in großer Zahl anhand eines Bewertungsschemas zu bewerten. So lassen sich Qualitätsaspekte erfassen, die binäre Prüfungen übersehen. Das Hauptrisiko ist Verzerrung, etwa eine Vorliebe für den eigenen Stil. Vergleichen Sie daher eine Stichprobe mit menschlichen Urteilen.' },
            { q: 'Wie erkennt man Metrik-Regression bei Prompts?', a: 'Verfolgen Sie Ihre primäre Metrik pro Prompt-Version und alarmieren Sie, wenn sie mehr als 5 Prozentpunkte unter der Baseline fällt. Der Workflow ist: Baseline-Metrik vor Änderung aufzeichnen, Änderung durchführen, vollständigen Testsatz erneut ausführen, gegen Baseline vergleichen. Ein Rückgang von mehr als 5 Punkten sollte die Bereitstellung blockieren. Ein Rückgang von mehr als 10 Punkten ist eine kritische Regression, die Untersuchung vor dem Fortschritt erfordert.' },
            { q: 'Welche Metrik sollte ich für JSON-Ausgabe-Prompts verwenden?', a: 'Verwenden Sie binäres Bestehen/Durchfallen für JSON-Ausgabe-Prompts. Definieren Sie Bestehen als gültiges JSON + erforderliche Felder vorhanden + Werte im zulässigen Bereich. BLEU und semantische Ähnlichkeit sind für strukturierte Ausgaben nicht aussagekräftig.' },
            { q: 'Kann man mehrere Prompt-Evaluierungsmetriken kombinieren?', a: 'Ja — Produktions-Prompts benötigen typischerweise eine Primär-Metrik (Pass Rate für strukturierte Ausgaben, Genauigkeit für Klassifizierung) und eine Sekundär-Metrik (semantische Ähnlichkeit oder LLM-as-Judge) um unterschiedliche Fehlermodi zu erfassen. Ein JSON-Extraktions-Prompt könnte 100% auf Pass Rate erreichen, aber semantisch falsche Werte produzieren, die nur eine Sekundärprüfung erkennt. Verfolgen Sie beide Metriken unabhängig und alarmieren Sie, wenn eine unter Schwellenwert fällt.' },
            { q: 'Wie evaluiert man die Prompt-Qualität für Code-Generierung?', a: 'Nutzen Sie Test-Pass-Rate als Primärmetrik — generieren Sie Code, führen Sie Unit-Tests dagegen aus und berechnen Sie den Prozentsatz, der besteht. Dies ist zuverlässiger als BLEU oder semantische Ähnlichkeit, da Code funktionell korrekt mit völlig anderer Syntax sein kann. Ergänzen Sie mit Analyse-Scores (Linting-Fehler, Sicherheitserkenntnisse) für vollständigeres Qualitätsbild.' },
            { q: 'Muss ich bei der Verwendung von Prompt-Evaluierungsmetriken die DSGVO beachten?', a: 'Die DSGVO schreibt keine bestimmte Metrik vor. Enthalten Testsätze oder Protokolle personenbezogene Daten, gelten die üblichen Pflichten, gegebenenfalls auch eine Datenschutz-Folgenabschätzung nach Art. 35. Lokale Auswertung vermeidet die Übermittlung an einen API-Anbieter, macht die Verarbeitung aber nicht automatisch rechtmäßig. Keine Rechtsberatung.' },
            { q: 'Welche Prompt-Evaluierungsmetriken eignen sich für den deutschen Mittelstand?', a: 'Beginnen Sie beim meistgenutzten Prompt mit einer Bestehen/Durchfallen-Prüfung auf 20 oder mehr echten Eingaben, etwa bei der Rechnungsextraktion, und halten Sie die Baseline fest. Ein Judge-Schema lohnt sich dort, wo sich Qualität nicht mit Bestehen oder Durchfallen ausdrücken lässt.' },
            { q: 'Wie bewertet man die Qualität eines Prompts?', a: 'Führen Sie den Prompt auf einem festen Testsatz aus, bewerten Sie jeden Fall mit Code-Prüfungen und bei Bedarf mit einem Judge-Schema und berichten Sie Pass Rate oder gewichteten Mittelwert. Nennen Sie Modell, Prompt-Version und Testsatz dazu, denn die Zahl gilt nur für diese Kombination.' },
            { q: 'Was ist Prompt-Evaluierung und wie testet man Prompts mit Metriken und Judges?', a: 'Prompt-Evaluierung bedeutet, einen Prompt auf Testeingaben auszuführen und die Ausgaben an vorab formulierten Kriterien zu messen. Nutzen Sie Code-Prüfungen für klare Regeln wie gültiges JSON und einen LLM-Judge oder Menschen für Ton und Nützlichkeit. Halten Sie eine Baseline fest und testen Sie nach jeder Änderung erneut.' },
            { q: 'Was bedeutet prompt eval rate in Ollama?', a: 'Das ist ein Geschwindigkeitswert, keine Qualitätsbewertung. Mit dem Flag --verbose zeigt Ollama prompt eval rate (Verarbeitung der Eingabe-Tokens) und eval rate (Erzeugung der Ausgabe-Tokens) in Tokens pro Sekunde. Die API liefert die zugrunde liegenden Anzahlen und Zeiten.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'Welche regionalen Faktoren beeinflussen Prompt-Evaluierungsanforderungen?',
          content: '**Keines der hier genannten Gesetze schreibt eine bestimmte Prompt-Metrik vor, doch Dokumentations- und Datenschutzpflichten können Ihre Evaluierungsunterlagen betreffen.**\n\n- **EU (AI Act):** Test- und Dokumentationspflichten für Hochrisiko-Systeme gelten nach dem Digital-Omnibus zur KI von 2026 ab dem 2. Dezember 2027 (Anwendungen nach Anhang III) und ab dem 2. August 2028 (KI in regulierten Produkten). Ob ein System hochriskant ist, hängt vom Einsatzzweck ab.\n\n- **USA (SOC 2 / NIST AI RMF):** SOC 2 schreibt keine Prompt-Metriken vor, das NIST AI RMF ist freiwillig. Versionierte Testergebnisse können Nachweise zum Änderungsmanagement stützen; was genügt, entscheidet Ihr Prüfer.\n\n- **DACH:** Enthalten Testsätze personenbezogene Daten, gilt die DSGVO, etwa Rechtsgrundlage, Datenminimierung und bei externen APIs ein Vertrag zur Auftragsverarbeitung.\n\n- **Mehrsprachige Evaluierung:** Bewerten Sie jede Sprachfassung separat. BLEU-Scores und Ähnlichkeitsschwellen lassen sich nicht verlässlich zwischen Sprachen übertragen.\n\nDies ist eine allgemeine Information und keine Rechtsberatung.',
        },
        sources: {
          id: 'sources',
          title: 'Quellen',
          items: [
            '[Promptfoo-Dokumentation ([promptfoo.dev](https://promptfoo.dev))](https://www.promptfoo.dev) — Open-Source Prompt-Evaluierungs-Framework mit eingebauten Metriken einschließlich LLM-as-Judge',
            '[Braintrust Evaluierungs-Guide ([braintrust.dev](https://braintrust.dev))](https://www.braintrust.dev) — Produktions-Evaluierungs-Plattform mit Pass Rate, LLM-as-Judge und Custom-Scoring-Unterstützung',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — Original BLEU-Paper',
            '[DeepEval: Open-Source LLM-Evaluierungs-Framework ([github.com/confident-ai/deepeval](https://github.com/confident-ai/deepeval))](https://github.com/confident-ai/deepeval) — Confident AI, 2024–2025. Unterstützt Pass Rate, Halluzinations-Erkennung und LLM-as-Judge-Metriken mit CI/CD-Integration.',
            '[The Prompt Report: A Systematic Survey of Prompting Techniques (arXiv:2406.06608)](https://arxiv.org/abs/2406.06608) — Schulhoff et al., 2024. Umfassende Übersicht einschließlich Evaluierungs-Methodologie und Metrik-Auswahl für Prompt-Engineering.',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — Selbstbevorzugung bei LLM-Judges',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — Embedding-basierte Bewertung',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — Listenpreise für Embeddings',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — Token-Zahlen und Zeiten hinter den Eval-Raten',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — Geänderte Fristen des AI Act',
          ],
        },
      },
    },
    es: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-es.webp',
      title: 'Métricas de evaluación de prompts: qué medir y cómo',
      seoTitle: 'Métricas de evaluación de prompts: Pass Rate, BLEU y más',
      metaDescription: 'Aprende qué métricas de evaluación usar según el tipo de salida: pass rate para JSON, BLEU para traducción y LLM-as-judge para texto libre.',
      ogDescription: 'Elige la métrica de evaluación de prompts correcta según el tipo de salida. Compara pass rate, BLEU, similitud semántica y LLM-as-judge con detección de regresión.',
      twitterDescription: '¿Pass rate, BLEU, similitud semántica o LLM-as-judge? Elige la métrica de evaluación de prompts correcta según el tipo de salida. Framework con alertas de regresión.',
      intro: 'Elegir la métrica de evaluación incorrecta para tu prompt produce resultados engañosos que ocultan fallos reales en producción. Las puntuaciones BLEU carecen de sentido para las salidas JSON. El pass/fail binario no dice nada sobre la calidad matizada de la generación. La métrica que funciona depende completamente de lo que produce tu prompt.',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '10 min de lectura',
      educationalLevel: 'Intermediate',
      audience: 'Desarrolladores y equipos que despliegan LLMs en producción',
      primaryTerm: 'métricas de evaluación de prompts',
      aboutTopics: ['pass rate', 'puntuación BLEU', 'LLM-as-judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**Las métricas de evaluación de prompts son señales cuantitativas que miden si un prompt produce de forma fiable la salida esperada.** La métrica correcta depende del tipo de salida: pass rate para datos estructurados, BLEU para traducción, similitud semántica para tareas de paráfrasis y LLM-as-judge para generación de texto libre matizada.',
      quickFacts: [
        'Un pass rate del 90 % significa que falló 1 de cada 10 casos de prueba',
        'BLEU se publicó en 2002 como métrica para la traducción automática',
        'Fija los umbrales de similitud semántica con tus propios ejemplos etiquetados',
        'Un juez LLM puede puntuar grandes conjuntos sin revisar a mano cada salida',
        'Una caída de 5 puntos en el pass rate es un umbral inicial práctico para alertas',
        'El mismo conjunto de prueba puede dar puntuaciones distintas según el modelo',
      ],
      toc: [
        { label: 'Puntos clave', anchor: '#key-takeaways' },
        { label: '¿Qué son las métricas de evaluación de prompts?', anchor: '#definition' },
        { label: 'Métricas por tipo de salida', anchor: '#metric-types' },
        { label: 'Cómo puntuar un prompt', anchor: '#prompt-score' },
        { label: 'Pass rate: una métrica clave', anchor: '#pass-rate' },
        { label: 'Puntuación BLEU: cuándo usarla', anchor: '#bleu' },
        { label: 'Puntuación de similitud semántica', anchor: '#semantic-similarity' },
        { label: 'Evaluación LLM-as-judge', anchor: '#llm-as-judge' },
        { label: 'Cómo detectar la regresión de métricas', anchor: '#regression-metrics' },
        { label: 'Cómo empezar', anchor: '#how-to-start' },
        { label: 'Errores comunes', anchor: '#common-mistakes' },
        { label: 'Consideraciones regionales', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Fuentes', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: 'Puntos clave',
          items: [
            'El pass rate (salidas correctas / total) suele ser la métrica más útil para los prompts de producción con salidas estructuradas',
            'La puntuación BLEU mide la superposición de n-gramas y solo tiene sentido para tareas de traducción y resumen',
            'La similitud semántica (similitud coseno de embeddings) suele superar a BLEU para tareas de paráfrasis y reescritura',
            'LLM-as-judge usa un modelo potente para puntuar con una rúbrica salidas de texto libre matizadas',
            'Rastrea el pass rate por versión de prompt y alerta con caídas de más de 5 puntos porcentuales',
            'Ninguna métrica única cubre todos los tipos de salida — elige según el formato de salida esperado de tu prompt',
          ],
        },
        definition: {
          id: 'definition',
          title: '¿Qué son las métricas de evaluación de prompts?',
          content: '**Las métricas de evaluación de prompts son señales cuantitativas que te dicen si un prompt produce de forma fiable la salida esperada en las entradas que importan.** Sin métricas, la evaluación de prompts es subjetiva. La métrica correcta depende de lo que se supone que debe producir tu prompt. Cuando eliges la métrica correcta para tu tarea, puedes [evaluar la calidad del prompt](/es/prompt-engineering/how-to-evaluate-prompt-quality) de forma sistemática.',
          snippets: [
            { type: 'in-one-sentence', text: 'Las métricas de evaluación de prompts son señales cuantitativas que miden si un prompt produce de forma fiable la salida esperada en un conjunto de prueba representativo.' },
            { type: 'in-plain-terms', text: 'Piénsalas como pruebas unitarias para IA: defines qué es "correcto", ejecutas el prompt en 20+ ejemplos y puntúas el pass rate. Un 95 % en 20 ejemplos significa que falló uno.' }
          ],
          callouts: [
            { type: 'tip', label: 'Consejo pro', text: 'Empieza con el pass rate antes de añadir métricas complejas. El correcto/incorrecto binario a menudo es más útil que una rúbrica de 1–5.' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: '¿Qué métricas aplican a la salida estructurada vs texto libre vs código?',
          content: '**El tipo de salida determina qué métrica es válida. Usar BLEU en salidas JSON o pass/fail en tareas de generación creativa produce puntuaciones sin sentido.**',
          columns: ['Tipo de salida', 'Métrica recomendada', 'Por qué'],
          rows: [
            { 'Tipo de salida': 'JSON / datos estructurados', 'Métrica recomendada': 'Pass/fail binario', 'Por qué': 'O válido + correcto, o no. Sin crédito parcial.' },
            { 'Tipo de salida': 'Clasificación', 'Métrica recomendada': 'Precisión (binaria)', 'Por qué': 'Una etiqueta correcta por entrada.' },
            { 'Tipo de salida': 'Traducción / resumen', 'Métrica recomendada': 'BLEU o ROUGE', 'Por qué': 'Texto de referencia disponible para comparar.' },
            { 'Tipo de salida': 'Paráfrasis / reescritura', 'Métrica recomendada': 'Similitud semántica', 'Por qué': 'Preserva el significado, no las palabras exactas.' },
            { 'Tipo de salida': 'Texto libre / creativo', 'Métrica recomendada': 'LLM-as-judge', 'Por qué': 'Se necesita rúbrica matizada, sin texto de referencia.' },
            { 'Tipo de salida': 'Generación de código', 'Métrica recomendada': 'Tasa de éxito de pruebas', 'Por qué': 'Ejecuta pruebas unitarias contra el código generado.' },
          ],
          callouts: [
            { type: 'insight', label: 'Punto clave', text: 'El tipo de salida guía la elección de la métrica. Un error común es aplicar BLEU a tareas que no son de traducción — mide la superposición de palabras, no el cumplimiento del formato.' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: '¿Cómo se puntúa la calidad de un prompt?',
          content: '**La puntuación de un prompt es el porcentaje de casos de prueba que supera, o una media ponderada de varias puntuaciones así, medida sobre un conjunto de prueba fijo.** Describe cómo rinde el prompt con un modelo concreto en esas entradas, no la calidad del texto por sí solo.\n\nPuntúa cada comprobación de 0 a 1, pondérala según el coste de un fallo y suma los valores ponderados. Con pesos de ejemplo: formato 0,95 × 0,5 + corrección 0,80 × 0,3 + tono 0,90 × 0,2 = 0,895, unos 90 sobre 100.\n\nDeja fuera de la media los requisitos obligatorios: un JSON inválido o un secreto filtrado deben suspender el caso sea cual sea el resto de la puntuación.',
          columns: ['Componente', 'Qué comprueba', 'Cómo se puntúa'],
          rows: [
            { 'Componente': 'Formato', 'Qué comprueba': 'JSON válido, campos obligatorios, longitud', 'Cómo se puntúa': 'Comprobación por código, sí o no' },
            { 'Componente': 'Corrección', 'Qué comprueba': 'La respuesta coincide con la esperada', 'Cómo se puntúa': 'Comparar con un conjunto etiquetado' },
            { 'Componente': 'Fundamentación', 'Qué comprueba': 'Las afirmaciones se apoyan en el contexto', 'Cómo se puntúa': 'Juez LLM que ve el contexto' },
            { 'Componente': 'Relevancia', 'Qué comprueba': 'La salida responde a la petición real', 'Cómo se puntúa': 'Juez LLM o revisión humana' },
            { 'Componente': 'Consistencia', 'Qué comprueba': 'La misma entrada da otra vez el mismo resultado', 'Cómo se puntúa': 'Ejecutar cada caso varias veces' },
          ],
          callouts: [
            { type: 'tip', label: 'Consejo pro', text: 'Acompaña cada puntuación con el modelo, la versión del prompt y el conjunto de prueba. Sin esos tres datos no se puede comparar con otra.' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: '¿Qué es el pass rate y por qué es tan útil?',
          content: '**El pass rate es el porcentaje de entradas de prueba donde la salida del prompt cumple los criterios de éxito definidos — y suele ser la métrica más útil porque estima la tasa de fallos con entradas parecidas en producción.** Un pass rate del 92 % significa que falló el 8 % de tus casos de prueba. Solo cabe esperar una tasa parecida en producción si el conjunto de prueba se parece a las entradas reales.\n\nPass rate = salidas que pasan / total de casos de prueba\n\nPara salidas estructuradas, define "pasar" con precisión antes de ejecutar las pruebas: JSON válido, campos requeridos presentes, valores dentro del enum permitido, longitud por debajo del límite especificado.\n\nRastrea el pass rate por versión de prompt. Una caída de más de 5 puntos porcentuales es una regresión. Una caída de más de 10 puntos debe bloquear el despliegue en producción. Consulta también: [Cómo construir una biblioteca de prompts](/es/prompt-engineering/build-a-prompt-library).',
          callouts: [
            { type: 'warning', label: 'Advertencia', text: 'Un pass rate del 90 % significa que falló 1 de cada 10 casos de prueba. Fija el umbral de regresión según el coste de un fallo en producción, no según lo que quede bien en un panel.' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: '¿Qué es la puntuación BLEU y cuándo debes usarla?',
          content: '**La puntuación BLEU (Bilingual Evaluation Understudy) mide la superposición de n-gramas entre una salida del modelo y un texto de referencia.** Es la métrica estándar para la traducción automática y es apropiada para cualquier tarea donde la salida debe coincidir estrechamente con una referencia.\n\nBLEU es engañoso para:\n\n- **Salida JSON o estructurada:** BLEU puntúa los tokens de formato, no la corrección semántica\n- **Seguimiento de instrucciones:** Un prompt que sigue todas las instrucciones pero parafrasea diferente puntuará bajo en BLEU\n- **Generación creativa:** BLEU penaliza la variedad léxica incluso cuando la calidad es alta\n\nCuándo BLEU es apropiado: tareas de traducción donde existe una referencia de oro, resumen frente a un resumen escrito por humanos, preguntas y respuestas extractivas con respuestas verbatim esperadas.',
          callouts: [
            { type: 'note', label: '¿Sabías que?', text: 'BLEU fue diseñado en 2002 para la traducción automática. Tiene limitaciones conocidas para la generación abierta pero sigue siendo el estándar para los benchmarks de MT.' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: '¿Qué es la puntuación de similitud semántica?',
          content: '**La similitud semántica mide qué tan cercanos están dos textos en significado calculando la similitud coseno de sus embeddings.** Suele superar a BLEU para tareas de paráfrasis y reescritura porque captura el significado en lugar de la elección de palabras.\n\nCómo funciona: embed la salida del modelo y la referencia usando text-embedding-3-small de OpenAI o un modelo de embedding local, luego calcula la similitud coseno. No existe un umbral universal: los valores dependen del modelo de embedding y del tipo de texto, así que fija el corte con ejemplos que hayas etiquetado como aceptables o no. BERTScore es una opción relacionada que compara embeddings contextuales de tokens.\n\nLimitaciones: la similitud semántica no verifica la exactitud factual, no detecta violaciones de formato y puede puntuar alto el contenido alucinado si la alucinación es semánticamente similar a la respuesta esperada.',
          callouts: [
            { type: 'tip', label: 'Consejo pro', text: 'El precio de lista de OpenAI el 13 de diciembre de 2026 es de 0,02 $ por 1M de tokens de entrada para text-embedding-3-small y 0,13 $ para text-embedding-3-large. Para código, prueba un modelo de embedding específico.' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: '¿Qué es la evaluación LLM-as-judge?',
          content: '**LLM-as-judge usa un modelo capaz — típicamente GPT-6.2 Sol o Claude Opus 5.5 — para puntuar las salidas contra una rúbrica.** Esto escala la evaluación a miles de casos de prueba sin revisión humana y maneja dimensiones de calidad que las métricas binarias no pueden capturar: coherencia, tono, completitud y exactitud factual.\n\nAntes de fiarte de un juez, puntúa a mano una muestra de las mismas salidas y comprueba con qué frecuencia coincidís. Consulta también: [Cómo probar prompts entre modelos](/es/prompt-engineering/how-to-test-prompts-across-models).',
          columns: ['Dimensión', 'Ventaja', 'Limitación'],
          rows: [
            { 'Dimensión': 'Escala', 'Ventaja': 'Conjuntos grandes sin puntuar a mano', 'Limitación': 'El costo de API aumenta con el volumen' },
            { 'Dimensión': 'Matiz', 'Ventaja': 'Maneja rúbricas complejas', 'Limitación': 'Sesgo del modelo hacia su propio estilo de salida' },
            { 'Dimensión': 'Consistencia', 'Ventaja': 'La misma rúbrica en cada caso', 'Limitación': 'Sensible a la redacción del prompt del juez' },
            { 'Dimensión': 'Costo', 'Ventaja': 'Suele ser más barato que revisar a mano', 'Limitación': 'Caro para conjuntos de prueba pequeños' },
          ],
          promptExamples: [
            {
              badLabel: 'Rúbrica vaga',
              bad: 'Califica la calidad de esta salida en una escala del 1 al 5.',
              goodLabel: 'Rúbrica multi-dimensional explícita',
              good: 'Puntúa esta salida en 3 dimensiones (1–3 cada una): (1) Exactitud factual — ¿coincide con los hechos de referencia? (2) Completitud — ¿se abordan todos los campos requeridos? (3) Tono — ¿es apropiadamente profesional? Devuelve JSON: {"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: 'Advertencia', text: 'LLM-as-judge tiene un sesgo propio: los modelos puntúan más alto las salidas similares a su propio estilo. Usa un modelo diferente como juez al que genera las salidas.' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: '¿Cómo detectas la regresión de métricas?',
          content: '**Rastrea tu métrica principal por versión de prompt y alerta cuando caiga más de 5 puntos porcentuales desde la línea base establecida.** Ejecuta el mismo conjunto de prueba antes y después de cada cambio de prompt, actualización del modelo o ajuste de temperature.\n\nSigue este workflow:\n\n1. Registra la puntuación de la métrica actual como línea base (por ejemplo, pass rate = 91 %)\n2. Haz el cambio de prompt\n3. Vuelve a ejecutar el conjunto de prueba completo\n4. Compara la nueva puntuación con la línea base\n5. Si la caída > 5 puntos: bloquea el cambio, investiga, corrige\n\nPara la detección de regresión automatizada en CI/CD, herramientas como Promptfoo se integran con GitHub Actions y pueden fallar un PR si el pass rate cae por debajo de un umbral.\n\nPara medir el rendimiento de un prompt a lo largo del tiempo, guarda en cada ejecución la puntuación, la versión del prompt, la versión del modelo y la fecha. Ejecuta también el mismo conjunto de prueba de forma periódica, porque una actualización del modelo puede cambiar los resultados sin que edites el prompt. Consulta también: [Auditoría de prompts y pruebas de regresión](/es/prompt-engineering/prompt-audit-and-regression-risk).',
          callouts: [
            { type: 'practice', label: 'Buena práctica', text: 'Integra Promptfoo con GitHub Actions para fallar automáticamente los PRs cuando el pass rate caiga por debajo del umbral. Esto ayuda a evitar que las regresiones de prompts lleguen a producción.' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Cómo empezar a medir las métricas de evaluación de prompts',
          numberedItems: [
            'Identifica tu tipo de salida de prompt: datos estructurados, clasificación, traducción/resumen, paráfrasis, texto libre o código.',
            'Selecciona la métrica apropiada: pass/fail binario para estructurado, BLEU para traducción/resumen, similitud semántica para paráfrasis, LLM-as-judge para texto libre, tasa de éxito de pruebas para código.',
            'Construye un conjunto de prueba de 20+ entradas con salidas esperadas o criterios de éxito escritos antes de ejecutar cualquier prueba.',
            'Ejecuta el conjunto de prueba y registra tu puntuación de métrica de línea base.',
            'Establece un umbral de alerta de regresión: alerta si el pass rate cae 5+ puntos desde la línea base.',
            'Ejecuta la métrica automáticamente en cada cambio de prompt usando Promptfoo o Braintrust.',
          ],
          callouts: [
            { type: 'insight', label: 'Punto clave', text: 'Construye tu conjunto de prueba antes de escribir el prompt, no después. Los casos de prueba definidos post-hoc tienden a coincidir con el prompt actual en lugar de la distribución de entradas real.' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '¿Qué errores debes evitar con las métricas de evaluación de prompts?',
          items: [
            '**Error: usar BLEU en JSON o seguimiento de instrucciones.** Solución: BLEU mide la superposición de n-gramas, no el cumplimiento del formato o el seguimiento de instrucciones. Usa pass/fail binario para salidas estructuradas.',
            '**Error: LLM-as-judge con rúbrica de evaluación vaga.** Solución: El prompt del juez debe definir explícitamente cada nivel de puntuación. Las rúbricas vagas como "califica la calidad del 1 al 5" producen puntuaciones inconsistentes sin valor diagnóstico.',
            '**Error: sin línea base antes del primer cambio.** Solución: registra el valor de la métrica antes de hacer cambios. Sin una línea base, no puedes detectar regresiones.',
            '**Error: medir solo una métrica.** Solución: los prompts de producción típicamente necesitan una métrica primaria (pass rate o precisión) y una secundaria (similitud semántica o LLM-as-judge) para detectar diferentes modos de fallo.',
          ],
        },
        relatedReading: {
          title: 'Lecturas relacionadas',
          items: [
            '[Cómo evaluar la calidad de los prompts](/es/prompt-engineering/how-to-evaluate-prompt-quality) — Framework de tres componentes: precisión, consistencia, tasa de seguimiento',
            '[Prueba prompts entre modelos](/es/prompt-engineering/how-to-test-prompts-across-models) — Ejecuta el mismo conjunto de prueba en GPT, Claude y Gemini',
            '[Auditoría de prompts y riesgo de regresión](/es/prompt-engineering/prompt-audit-and-regression-risk) — Suites de regresión automatizadas y gates de CI/CD',
            '[Braintrust vs Prompthub vs Vellum](/es/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — Comparación de plataformas de evaluación de prompts dedicadas para equipos',
            '[Mejores herramientas de prueba y evaluación de prompts 2026](/es/prompt-engineering/best-prompt-testing-evaluation-tools) — Herramientas valoradas para QA sistemática de prompts',
            '[Cómo construir una biblioteca de prompts](/es/prompt-engineering/build-a-prompt-library) — Versiona y organiza prompts junto a sus líneas base de evaluación',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Preguntas frecuentes',
          faqs: [
            { q: '¿Qué son las métricas de evaluación de prompts?', a: 'Las métricas de evaluación de prompts son señales cuantitativas que miden si un prompt produce la salida esperada de forma fiable. Las métricas clave incluyen pass rate (correcto/incorrecto binario), BLEU (superposición de n-gramas para traducción y resumen), similitud semántica (similitud coseno de embeddings) y LLM-as-judge (rúbrica de calidad para texto libre). Elegir la métrica incorrecta produce puntuaciones engañosas.' },
            { q: '¿Qué es el pass rate en la evaluación de prompts?', a: 'El pass rate es el porcentaje de entradas de prueba en las que la salida cumple los criterios de éxito definidos. Estima con qué frecuencia fallarían entradas parecidas en producción y suele ser la métrica más útil para prompts de salida estructurada.' },
            { q: '¿Cuándo debes usar la puntuación BLEU para los prompts?', a: 'BLEU es apropiado para tareas de traducción y resumen donde la salida debe coincidir estrechamente con un texto de referencia. Es engañoso para la generación de JSON, el seguimiento de instrucciones y la escritura creativa.' },
            { q: '¿Qué es la evaluación LLM-as-judge?', a: 'LLM-as-judge usa un modelo potente, como GPT-6.2 Sol o Claude Opus 5.5, para puntuar salidas con una rúbrica a escala. Cubre aspectos de calidad que las comprobaciones binarias no ven. El principal riesgo es el sesgo, por ejemplo la preferencia por su propio estilo, así que compara una muestra con puntuaciones humanas.' },
            { q: '¿Cómo detectas la regresión de métricas de prompts?', a: 'Rastrea tu métrica principal por versión de prompt y alerta cuando caiga más de 5 puntos porcentuales desde la línea base. Ejecuta el mismo conjunto de prueba antes y después de cada cambio. Una caída de más de 10 puntos es una regresión crítica.' },
            { q: '¿Qué métrica debo usar para los prompts de salida JSON?', a: 'Usa pass/fail binario. Define "pasar" como: JSON válido + campos requeridos presentes + valores dentro del rango permitido. BLEU y la similitud semántica no tienen sentido para las salidas estructuradas.' },
            { q: '¿Puedes combinar múltiples métricas de evaluación de prompts?', a: 'Sí — los prompts de producción típicamente necesitan una métrica primaria y una secundaria para detectar diferentes modos de fallo. Rastrea ambas de forma independiente y alerta si cualquiera cae por debajo del umbral.' },
            { q: '¿Cómo evalúas la calidad del prompt para la generación de código?', a: 'Usa la tasa de éxito de pruebas como métrica principal — genera código, ejecuta pruebas unitarias contra él y calcula el porcentaje que pasa. Suplementa con puntuaciones de análisis estático para una imagen más completa de la calidad.' },
            { q: '¿Debo tener en cuenta regulaciones al usar métricas de evaluación de prompts?', a: 'Ninguna de las normas tratadas aquí impone una métrica concreta. El AI Act fija obligaciones de pruebas y documentación para sistemas de alto riesgo, aplicables desde el 2 de diciembre de 2027 o el 2 de agosto de 2028 según el sistema. Los datos personales en los conjuntos de prueba quedan sujetos al RGPD o a la ley local. No es asesoramiento legal.' },
            { q: '¿Qué métricas de evaluación de prompts son adecuadas para empresas medianas?', a: 'Empieza con una comprobación de aprobado o suspenso sobre 20 o más entradas reales de tu prompt más usado, por ejemplo la extracción de facturas, y registra la línea base. Añade una rúbrica de juez solo donde aprobar o suspender no refleje la calidad que te importa.' },
            { q: '¿Cómo se puntúa la calidad de un prompt?', a: 'Ejecuta el prompt sobre un conjunto de prueba fijo, puntúa cada caso con comprobaciones de código y, si hace falta, con una rúbrica de juez, y presenta el pass rate o una media ponderada. Indica el modelo, la versión del prompt y el conjunto, porque la cifra solo vale para esa combinación.' },
            { q: '¿Qué es la evaluación de prompts y cómo se prueban con métricas y jueces?', a: 'Evaluar un prompt consiste en ejecutarlo sobre entradas de prueba y medir las salidas con criterios escritos de antemano. Usa comprobaciones de código para reglas claras, como un JSON válido, y un juez LLM o una persona para el tono y la utilidad. Registra una línea base y repite la prueba tras cada cambio.' },
            { q: '¿Qué significa prompt eval rate en Ollama?', a: 'Es una cifra de velocidad, no de calidad. Con la opción --verbose, Ollama muestra prompt eval rate (rapidez al procesar los tokens de entrada) y eval rate (rapidez al generar los de salida) en tokens por segundo. La API devuelve los recuentos y tiempos subyacentes.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: '¿Qué factores regionales influyen en los requisitos de evaluación de prompts?',
          content: '**Ninguna de las normas citadas aquí impone una métrica de prompt concreta, pero las obligaciones de documentación y protección de datos pueden afectar a tus registros de evaluación.**\n\n- **UE (AI Act):** Las obligaciones de pruebas y documentación para sistemas de alto riesgo se aplican desde el 2 de diciembre de 2027 (usos del anexo III) y el 2 de agosto de 2028 (IA en productos regulados), tras el Ómnibus Digital sobre IA de 2026. Que un sistema sea de alto riesgo depende de su uso.\n\n- **EE. UU. (SOC 2 / NIST AI RMF):** SOC 2 no prescribe métricas de prompts y el marco del NIST es voluntario. Los resultados versionados pueden apoyar la evidencia de gestión de cambios; el auditor decide si bastan.\n\n- **Evaluación multilingüe:** Evalúa cada idioma por separado. Las puntuaciones BLEU y los umbrales de similitud no se trasladan de forma fiable entre idiomas.\n\nEsto es información general, no asesoramiento legal.',
        },
        sources: {
          id: 'sources',
          title: 'Fuentes',
          items: [
            '[Documentación de Promptfoo ([promptfoo.dev](https://promptfoo.dev))](https://www.promptfoo.dev) — Framework de evaluación de prompts de código abierto con métricas integradas incluyendo LLM-as-judge',
            '[Guía de evaluación de Braintrust ([braintrust.dev](https://braintrust.dev))](https://www.braintrust.dev) — Plataforma de evaluación de producción con soporte de pass rate, LLM-as-judge y puntuación personalizada',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — Artículo original de BLEU',
            '[DeepEval: Open-Source LLM Evaluation Framework ([github.com/confident-ai/deepeval](https://github.com/confident-ai/deepeval))](https://github.com/confident-ai/deepeval) — Confident AI, 2024–2025. Soporta pass rate, detección de alucinaciones y métricas LLM-as-judge con integración CI/CD.',
            '[The Prompt Report: A Systematic Survey of Prompting Techniques (arXiv:2406.06608)](https://arxiv.org/abs/2406.06608) — Schulhoff et al., 2024. Revisión completa incluyendo metodología de evaluación y selección de métricas para prompt engineering.',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — Sesgo de autopreferencia en jueces LLM',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — Puntuación basada en embeddings',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — Precios de lista de embeddings',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — Recuentos y tiempos detrás de las tasas',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — Nuevas fechas del AI Act',
          ],
        },
      },
    },
    ar: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-ar.webp',
      title: 'مقاييس تقييم البرومبتات: ماذا تقيس وكيف',
      seoTitle: 'مقاييس تقييم البرومبت: ⁨Pass Rate⁩ و⁨BLEU⁩ و⁨LLM-as-Judge⁩',
      metaDescription: 'تعلّم أي مقاييس تقييم تناسب مخرجاتك: ⁨Pass Rate⁩ لـ⁨JSON⁩ و⁨BLEU⁩ للترجمة و⁨LLM-as-judge⁩ للنص الحر.',
      ogDescription: 'اختر مقياس تقييم البرومبتات الصحيح حسب نوع المخرجات. قارن pass rate وBLEU والتشابه الدلالي وLLM-as-judge مع كشف الانحدار.',
      twitterDescription: '⁨Pass rate⁩ أم ⁨BLEU⁩ أم التشابه الدلالي أم ⁨LLM-as-judge⁩؟ اختر مقياس تقييم البرومبتات الصحيح حسب نوع المخرجات. إطار مع تنبيهات الانحدار.',
      intro: 'اختيار مقياس تقييم خاطئ لبرومبتك يُنتج نتائج مضللة تُخفي فشلًا حقيقيًا في الإنتاج. درجات BLEU لا معنى لها في مخرجات JSON. pass/fail الثنائي لا يقول شيئًا عن جودة التوليد الدقيقة. المقياس الفعّال يعتمد كليًا على ما ينتجه برومبتك.',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '١٠ دقائق للقراءة',
      educationalLevel: 'متوسط',
      audience: 'المطورون والفرق التي تنشر LLMs في الإنتاج',
      primaryTerm: 'مقاييس تقييم البرومبتات',
      aboutTopics: ['pass rate', 'درجة BLEU', 'LLM-as-judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**مقاييس تقييم البرومبتات إشارات كمية تقيس ما إذا كان البرومبت ينتج المخرجات المتوقعة بشكل موثوق.** المقياس الصحيح يعتمد على نوع المخرجات: pass rate للبيانات المنظمة، وBLEU للترجمة، والتشابه الدلالي لمهام الصياغة، وLLM-as-judge للتوليد الحر الدقيق.',
      quickFacts: [
        'pass rate بنسبة 90% يعني فشل حالة اختبار من كل 10',
        'نُشر BLEU عام 2002 بوصفه مقياسًا للترجمة الآلية',
        'حدّد عتبات التشابه الدلالي من أمثلتك الموسومة',
        'يستطيع حَكَم LLM تقييم مجموعات كبيرة دون مراجعة كل مخرج يدويًا',
        'انخفاض 5 نقاط في pass rate عتبة عملية مبدئية للتنبيه',
        'قد تعطي مجموعة الاختبار نفسها درجات مختلفة باختلاف النموذج',
      ],
      toc: [
        { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
        { label: 'ما هي مقاييس تقييم البرومبتات؟', anchor: '#definition' },
        { label: 'المقاييس حسب نوع المخرجات', anchor: '#metric-types' },
        { label: 'كيف تقيّم البرومبت بدرجة', anchor: '#prompt-score' },
        { label: 'Pass rate: مقياس أساسي', anchor: '#pass-rate' },
        { label: 'درجة BLEU: متى تستخدمها', anchor: '#bleu' },
        { label: 'درجة التشابه الدلالي', anchor: '#semantic-similarity' },
        { label: 'تقييم LLM-as-judge', anchor: '#llm-as-judge' },
        { label: 'كيف تكتشف انحدار المقاييس', anchor: '#regression-metrics' },
        { label: 'كيف تبدأ', anchor: '#how-to-start' },
        { label: 'الأخطاء الشائعة', anchor: '#common-mistakes' },
        { label: 'اعتبارات إقليمية', anchor: '#regional-considerations' },
        { label: 'الأسئلة الشائعة', anchor: '#faq' },
        { label: 'المصادر', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: 'النقاط الرئيسية',
          items: [
            'pass rate (المخرجات الصحيحة / الإجمالي) هو عادةً المقياس الأكثر فائدة لبرومبتات الإنتاج ذات المخرجات المنظمة',
            'درجة BLEU تقيس تداخل n-gram ولا معنى لها إلا في مهام الترجمة والتلخيص',
            'التشابه الدلالي (تشابه جيب التمام للـembeddings) يتفوق عادةً على BLEU في مهام الصياغة وإعادة الكتابة',
            'LLM-as-judge يستخدم نموذجًا قويًا لتقييم مخرجات النص الحر الدقيقة وفق معايير مكتوبة',
            'تتبّع pass rate حسب إصدار البرومبت وأطلق تنبيهًا عند انخفاض أكثر من 5 نقاط مئوية',
            'لا مقياس واحد يغطي جميع أنواع المخرجات — اختر حسب تنسيق مخرجات برومبتك المتوقعة',
          ],
        },
        definition: {
          id: 'definition',
          title: 'ما هي مقاييس تقييم البرومبتات؟',
          content: '**مقاييس تقييم البرومبتات إشارات كمية تُخبرك ما إذا كان البرومبت ينتج المخرجات المتوقعة بشكل موثوق عبر المدخلات المهمة.** بدون مقاييس، تقييم البرومبتات ذاتي. المقياس الصحيح يعتمد على ما يُفترض أن ينتجه برومبتك. حين تختار المقياس الصحيح لمهمتك، يمكنك [تقييم جودة البرومبت](/ar/prompt-engineering/how-to-evaluate-prompt-quality) بشكل منهجي.',
          snippets: [
            { type: 'in-one-sentence', text: 'مقاييس تقييم البرومبتات إشارات كمية تقيس ما إذا كان البرومبت ينتج المخرجات المتوقعة بشكل موثوق عبر مجموعة اختبار تمثيلية.' },
            { type: 'in-plain-terms', text: 'اعتبرها اختبارات وحدة للذكاء الاصطناعي: تحدد معنى «الصحيح»، وتشغّل البرومبت على 20 مثالًا أو أكثر، وتحسب pass rate. ونسبة 95% على 20 مثالًا تعني فشل مثال واحد.' }
          ],
          callouts: [
            { type: 'tip', label: 'نصيحة احترافية', text: 'ابدأ بـpass rate قبل إضافة مقاييس معقدة. الصحيح/الخاطئ الثنائي كثيرًا ما يكون أكثر فائدة من رابطة 1–5.' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: 'أي مقاييس تنطبق على المخرجات المنظمة مقابل النص الحر مقابل الكود؟',
          content: '**نوع المخرجات يحدد أي مقياس صالح. استخدام BLEU في مخرجات JSON أو pass/fail في مهام التوليد الإبداعي يُنتج درجات بلا معنى.**',
          columns: ['نوع المخرجات', 'المقياس المُوصى به', 'السبب'],
          rows: [
            { 'نوع المخرجات': 'JSON / بيانات منظمة', 'المقياس المُوصى به': 'Pass/fail ثنائي', 'السبب': 'إما صالح + صحيح، أو لا. لا ائتمان جزئي.' },
            { 'نوع المخرجات': 'تصنيف', 'المقياس المُوصى به': 'الدقة (ثنائية)', 'السبب': 'تسمية صحيحة واحدة لكل مدخل.' },
            { 'نوع المخرجات': 'ترجمة / تلخيص', 'المقياس المُوصى به': 'BLEU أو ROUGE', 'السبب': 'نص مرجعي متاح للمقارنة.' },
            { 'نوع المخرجات': 'صياغة / إعادة كتابة', 'المقياس المُوصى به': 'التشابه الدلالي', 'السبب': 'يحافظ على المعنى لا الكلمات الدقيقة.' },
            { 'نوع المخرجات': 'نص حر / إبداعي', 'المقياس المُوصى به': 'LLM-as-judge', 'السبب': 'رابطة دقيقة مطلوبة، لا نص مرجعي.' },
            { 'نوع المخرجات': 'توليد كود', 'المقياس المُوصى به': 'معدل نجاح الاختبارات', 'السبب': 'شغّل اختبارات الوحدة على الكود المولَّد.' },
          ],
          callouts: [
            { type: 'insight', label: 'نقطة رئيسية', text: 'نوع المخرجات يوجّه اختيار المقياس. من الأخطاء الشائعة تطبيق BLEU على مهام لا تخص الترجمة — يقيس تداخل الكلمات لا امتثال التنسيق.' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: 'كيف تمنح جودة البرومبت درجة؟',
          content: '**درجة البرومبت هي نسبة حالات الاختبار الناجحة، أو متوسط مرجّح لعدة درجات من هذا النوع، مقيسة على مجموعة اختبار ثابتة.** وهي تصف أداء البرومبت مع نموذج معيّن على تلك المدخلات، لا جودة النص وحده.\n\nقيّم كل فحص من 0 إلى 1، وأعطه وزنًا بحسب كلفة الفشل، ثم اجمع القيم المرجّحة. بأوزان توضيحية: التنسيق 0.95 × 0.5 + الصحة 0.80 × 0.3 + النبرة 0.90 × 0.2 = 0.895، أي نحو 90 من 100.\n\nأبقِ الشروط الإلزامية خارج المتوسط: فملف JSON غير صالح أو تسريب سر يجب أن يُفشل الحالة مهما كانت الدرجات الأخرى.',
          columns: ['مكوّن الدرجة', 'ما يفحصه', 'طريقة التقييم'],
          rows: [
            { 'مكوّن الدرجة': 'التنسيق', 'ما يفحصه': 'صلاحية JSON والحقول المطلوبة والطول', 'طريقة التقييم': 'فحص برمجي: نجاح أو فشل' },
            { 'مكوّن الدرجة': 'الصحة', 'ما يفحصه': 'مطابقة الإجابة للقيمة المتوقعة', 'طريقة التقييم': 'المقارنة بمجموعة اختبار موسومة' },
            { 'مكوّن الدرجة': 'الإسناد', 'ما يفحصه': 'استناد الادعاءات إلى السياق المعطى', 'طريقة التقييم': 'حَكَم LLM يطّلع على السياق' },
            { 'مكوّن الدرجة': 'الصلة', 'ما يفحصه': 'استجابة المخرج للطلب الفعلي', 'طريقة التقييم': 'حَكَم LLM أو مراجعة بشرية' },
            { 'مكوّن الدرجة': 'الاتساق', 'ما يفحصه': 'تكرار النتيجة للمدخل نفسه', 'طريقة التقييم': 'تشغيل كل حالة عدة مرات' },
          ],
          callouts: [
            { type: 'tip', label: 'نصيحة', text: 'اذكر مع كل درجة النموذج وإصدار البرومبت ومجموعة الاختبار. من دون هذه العناصر الثلاثة لا يمكن مقارنتها بدرجة أخرى.' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: 'ما هو pass rate ولماذا هو مفيد إلى هذا الحد؟',
          content: '**pass rate هو النسبة المئوية لمدخلات الاختبار حيث تفي مخرجات البرومبت بمعايير النجاح المحددة — وهو عادةً المقياس الأكثر فائدة لأنه يقدّر معدل الفشل مع المدخلات المشابهة في الإنتاج.** نسبة نجاح 92% تعني أن 8% من حالات اختبارك فشلت. ولا تتوقع نسبة مماثلة في الإنتاج إلا إذا كانت مجموعة الاختبار تشبه المدخلات الحقيقية.\n\nPass rate = المخرجات الناجحة / إجمالي حالات الاختبار\n\nللمخرجات المنظمة، عرّف "النجاح" بدقة قبل تشغيل الاختبارات: JSON صالح، الحقول المطلوبة موجودة، القيم ضمن enum المسموح، الطول تحت الحد المحدد.\n\nتتبّع pass rate حسب إصدار البرومبت. انخفاض أكثر من 5 نقاط مئوية انحدار. انخفاض أكثر من 10 نقاط يجب أن يحجب النشر في الإنتاج. انظر أيضًا: [كيفية بناء مكتبة تعليمات](/ar/prompt-engineering/build-a-prompt-library).',
          callouts: [
            { type: 'warning', label: 'تحذير', text: 'pass rate بنسبة 90% يعني أن حالة اختبار من كل 10 فشلت. حدّد عتبة الانحدار بحسب كلفة الفشل في الإنتاج، لا بحسب ما يبدو جيدًا في لوحة المتابعة.' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'ما هي درجة BLEU ومتى يجب استخدامها؟',
          content: '**درجة BLEU (Bilingual Evaluation Understudy) تقيس تداخل n-gram بين مخرجات النموذج ونص مرجعي.** هي المقياس المعياري للترجمة الآلية ومناسبة لأي مهمة يجب أن تتطابق فيها المخرجات عن كثب مع المرجع.\n\nBLEU مضلّل لـ:\n\n- **مخرجات JSON أو المنظمة:** BLEU تُقيّم رموز التنسيق لا الصحة الدلالية\n- **اتباع التعليمات:** برومبت يتبع جميع التعليمات لكن يُصيغ بشكل مختلف سيحصل على درجة BLEU منخفضة\n- **التوليد الإبداعي:** BLEU يُعاقب التنوع المعجمي حتى حين تكون الجودة عالية\n\nمتى يكون BLEU مناسبًا: مهام الترجمة حيث يوجد مرجع ذهبي، التلخيص مقابل ملخص بشري، أسئلة وأجوبة استخراجية مع إجابات حرفية متوقعة.',
          callouts: [
            { type: 'note', label: 'هل تعلم؟', text: 'صُمّم BLEU في 2002 للترجمة الآلية. له قيود معروفة للتوليد المفتوح لكنه لا يزال المعيار في معايير MT.' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: 'ما هي درجة التشابه الدلالي؟',
          content: '**التشابه الدلالي يقيس مدى قرب نصّين في المعنى بحساب تشابه جيب التمام لـembeddings الخاصة بهما.** يتفوق عادةً على BLEU في مهام الصياغة وإعادة الكتابة لأنه يلتقط المعنى لا اختيار الكلمات.\n\nكيف يعمل: ضمّن مخرجات النموذج والمرجع باستخدام text-embedding-3-small من OpenAI أو نموذج embedding محلي، ثم احسب تشابه جيب التمام. لا توجد عتبة نجاح عامة: فالقيم تعتمد على نموذج التضمين ونوع النص، لذا حدّد العتبة من أمثلة وسمتَها مقبولة أو مرفوضة. وBERTScore خيار قريب يقارن التضمينات السياقية للرموز.\n\nالقيود: التشابه الدلالي لا يتحقق من الدقة الواقعية، ولا يكتشف انتهاكات التنسيق، وقد يُعطي درجات عالية للمحتوى المُهلوَس إذا كانت الهلوسة مشابهة دلاليًا للإجابة المتوقعة.',
          callouts: [
            { type: 'tip', label: 'نصيحة احترافية', text: 'سعر القائمة لدى OpenAI في 13 ديسمبر 2026 هو 0.02 $ لكل مليون رمز إدخال لنموذج text-embedding-3-small و0.13 $ لنموذج text-embedding-3-large. وللشيفرة جرّب نموذج تضمين مخصصًا للكود.' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'ما هو تقييم LLM-as-judge؟',
          content: '**LLM-as-judge يستخدم نموذجًا قادرًا — عادةً GPT-6.2 Sol أو Claude Opus 5.5 — لتقييم المخرجات مقابل رابطة.** هذا يُوسّع التقييم إلى آلاف حالات الاختبار دون مراجعة بشرية ويتعامل مع أبعاد الجودة التي لا تستطيع المقاييس الثنائية التقاطها: الاتساق والنبرة والاكتمال والدقة الواقعية.\n\nقبل الاعتماد على الحَكَم، قيّم يدويًا عيّنة من المخرجات نفسها وتحقّق من مدى اتفاقكما. انظر أيضًا: [كيفية اختبار البرومبتات عبر النماذج](/ar/prompt-engineering/how-to-test-prompts-across-models).',
          columns: ['البُعد', 'الميزة', 'القيد'],
          rows: [
            { 'البُعد': 'الحجم', 'الميزة': 'مجموعات كبيرة دون تقييم يدوي', 'القيد': 'تكلفة API تزداد مع الحجم' },
            { 'البُعد': 'الدقة', 'الميزة': 'يتعامل مع rubrics معقدة', 'القيد': 'تحيّز النموذج نحو أسلوب مخرجاته' },
            { 'البُعد': 'الاتساق', 'الميزة': 'المعايير نفسها لكل حالة', 'القيد': 'حساس لصياغة برومبت الحكم' },
            { 'البُعد': 'التكلفة', 'الميزة': 'أرخص عادةً من المراجعة البشرية على نطاق واسع', 'القيد': 'مكلف لمجموعات اختبار صغيرة' },
          ],
          promptExamples: [
            {
              badLabel: 'رابطة مبهمة',
              bad: 'قيّم جودة هذا المخرج على مقياس من 1 إلى 5.',
              goodLabel: 'رابطة متعددة الأبعاد وصريحة',
              good: 'قيّم هذا المخرج عبر 3 أبعاد (1–3 لكل منها): (1) الدقة الواقعية — هل يتطابق مع الحقائق المرجعية؟ (2) الاكتمال — هل تمت معالجة جميع الحقول المطلوبة؟ (3) النبرة — هل هي احترافية بشكل مناسب؟ أعِد JSON: {"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: 'تحذير', text: 'LLM-as-judge لديه تحيّز خاص: النماذج تُعطي درجات أعلى للمخرجات المشابهة لأسلوبها. استخدم نموذجًا مختلفًا كحكم عن الذي يولّد المخرجات.' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: 'كيف تكتشف انحدار المقاييس؟',
          content: '**تتبّع مقياسك الرئيسي حسب إصدار البرومبت وأطلق تنبيهًا حين ينخفض أكثر من 5 نقاط مئوية عن خط الأساس المعتمد.** شغّل نفس مجموعة الاختبار قبل وبعد كل تغيير في البرومبت أو تحديث للنموذج أو تعديل في درجة الحرارة.\n\nاتبع هذا سير العمل:\n\n1. سجّل درجة المقياس الحالية كخط أساسي (مثلًا pass rate = 91%)\n2. أجرِ تغيير البرومبت\n3. أعِد تشغيل مجموعة الاختبار الكاملة\n4. قارن الدرجة الجديدة بالخط الأساسي\n5. إذا كان الانخفاض > 5 نقاط: احجب التغيير وافحص وأصلح\n\nللكشف التلقائي عن الانحدار في CI/CD، أدوات مثل Promptfoo تتكامل مع GitHub Actions ويمكنها إيقاف PR إذا انخفض pass rate عن عتبة.\n\nلقياس أداء البرومبت عبر الزمن، احفظ مع كل تشغيل الدرجة وإصدار البرومبت وإصدار النموذج والتاريخ. وأعد تشغيل المجموعة نفسها دوريًا أيضًا، لأن تحديث المزوّد للنموذج قد يغيّر النتائج دون أي تعديل على البرومبت. انظر أيضًا: [تدقيق الـ ⁨Prompt⁩ واختبار الانحدار](/ar/prompt-engineering/prompt-audit-and-regression-risk).',
          callouts: [
            { type: 'practice', label: 'ممارسة جيدة', text: 'ادمج Promptfoo مع GitHub Actions لإيقاف PRs تلقائيًا حين ينخفض pass rate عن العتبة. هذا يساعد على منع انحدارات البرومبتات من الوصول إلى الإنتاج.' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'كيف تبدأ قياس مقاييس تقييم البرومبتات',
          numberedItems: [
            'حدّد نوع مخرجات برومبتك: بيانات منظمة أو تصنيف أو ترجمة/تلخيص أو صياغة أو نص حر أو كود.',
            'اختر المقياس المناسب: pass/fail ثنائي للمنظّم، BLEU للترجمة/التلخيص، التشابه الدلالي للصياغة، LLM-as-judge للنص الحر، معدل نجاح الاختبارات للكود.',
            'ابنِ مجموعة اختبار من 20+ مدخل مع المخرجات المتوقعة أو معايير النجاح مكتوبة قبل تشغيل أي اختبار.',
            'شغّل مجموعة الاختبار وسجّل درجة مقياسك الأساسي.',
            'حدّد عتبة تنبيه الانحدار: تنبيه إذا انخفض pass rate 5+ نقاط عن الخط الأساسي.',
            'شغّل المقياس تلقائيًا عند كل تغيير في البرومبت باستخدام Promptfoo أو Braintrust.',
          ],
          callouts: [
            { type: 'insight', label: 'نقطة رئيسية', text: 'ابنِ مجموعة اختبارك قبل كتابة البرومبت لا بعده. حالات الاختبار المحددة بأثر رجعي تميل إلى التطابق مع البرومبت الحالي بدلًا من توزيع المدخلات الحقيقي.' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'ما الأخطاء التي يجب تجنبها مع مقاييس تقييم البرومبتات؟',
          items: [
            '**خطأ: استخدام BLEU في JSON أو اتباع التعليمات.** الحل: BLEU يقيس تداخل n-gram لا امتثال التنسيق أو اتباع التعليمات. استخدم pass/fail ثنائي للمخرجات المنظمة.',
            '**خطأ: LLM-as-judge مع رابطة تقييم مبهمة.** الحل: يجب أن يحدد برومبت الحكم بوضوح كل مستوى تقييم. rubrics المبهمة كـ"قيّم الجودة من 1 إلى 5" تُنتج درجات غير متسقة بلا قيمة تشخيصية.',
            '**خطأ: لا خط أساسي قبل التغيير الأول.** الحل: سجّل قيمة المقياس قبل إجراء التغييرات. بدون خط أساسي لا يمكنك اكتشاف الانحدارات.',
            '**خطأ: قياس مقياس واحد فقط.** الحل: البرومبتات الإنتاجية عادةً تحتاج مقياسًا أساسيًا (pass rate أو الدقة) وثانويًا (التشابه الدلالي أو LLM-as-judge) للكشف عن أوضاع فشل مختلفة.',
          ],
        },
        relatedReading: {
          title: 'قراءات ذات صلة',
          items: [
            '[كيفية تقييم جودة البرومبتات](/ar/prompt-engineering/how-to-evaluate-prompt-quality) — إطار مكوّن من ثلاثة عناصر: الدقة والاتساق ومعدل الاتباع',
            '[اختبر البرومبتات عبر النماذج](/ar/prompt-engineering/how-to-test-prompts-across-models) — شغّل نفس مجموعة الاختبار على GPT وClaude وGemini',
            '[تدقيق البرومبتات ومخاطر الانحدار](/ar/prompt-engineering/prompt-audit-and-regression-risk) — مجموعات انحدار آلية وبوابات CI/CD',
            '[Braintrust مقابل Prompthub مقابل Vellum](/ar/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — مقارنة منصات تقييم البرومبتات المخصصة للفرق',
            '[أفضل أدوات اختبار وتقييم البرومبتات 2026](/ar/prompt-engineering/best-prompt-testing-evaluation-tools) — أدوات مُقيَّمة لضبط جودة البرومبتات المنهجي',
            '[كيف تبني مكتبة برومبتات](/ar/prompt-engineering/build-a-prompt-library) — نسّق ونظّم البرومبتات جنبًا إلى جنب مع خطوط الأساس التقييمية',
          ],
        },
        faq: {
          id: 'faq',
          title: 'الأسئلة الشائعة',
          faqs: [
            { q: 'ما هي مقاييس تقييم البرومبتات؟', a: 'مقاييس تقييم البرومبتات إشارات كمية تقيس ما إذا كان البرومبت ينتج المخرجات المتوقعة بشكل موثوق. المقاييس الرئيسية تشمل pass rate وBLEU والتشابه الدلالي وLLM-as-judge. اختيار المقياس الخاطئ يُنتج درجات مضللة.' },
            { q: 'ما هو pass rate في تقييم البرومبتات؟', a: 'pass rate هو النسبة المئوية لمدخلات الاختبار التي تفي مخرجاتها بمعايير النجاح المحددة. وهو يقدّر مدى تكرار فشل المدخلات المشابهة في الإنتاج، وعادةً ما يكون المقياس الأكثر فائدة للمخرجات المنظمة.' },
            { q: 'متى يجب استخدام درجة BLEU للبرومبتات؟', a: 'BLEU مناسب لمهام الترجمة والتلخيص حيث يجب أن تتطابق المخرجات عن كثب مع نص مرجعي. هو مضلّل لتوليد JSON واتباع التعليمات والكتابة الإبداعية.' },
            { q: 'ما هو تقييم LLM-as-judge؟', a: 'LLM-as-judge يستخدم نموذجًا قويًا مثل GPT-6.2 Sol أو Claude Opus 5.5 لتقييم المخرجات وفق معايير مكتوبة على نطاق واسع، فيغطي جوانب تفوت الفحوص الثنائية. الخطر الرئيسي هو التحيّز، مثل تفضيله لأسلوبه الخاص، لذا قارن عيّنة بتقييم بشري.' },
            { q: 'كيف تكتشف انحدار مقاييس البرومبتات؟', a: 'تتبّع مقياسك الرئيسي حسب إصدار البرومبت وأطلق تنبيهًا حين ينخفض أكثر من 5 نقاط مئوية عن الخط الأساسي. انخفاض أكثر من 10 نقاط انحدار حرج.' },
            { q: 'أي مقياس يجب استخدامه لبرومبتات مخرجات JSON؟', a: 'استخدم pass/fail ثنائي. عرّف "النجاح" بـ: JSON صالح + الحقول المطلوبة موجودة + القيم ضمن النطاق المسموح.' },
            { q: 'هل يمكن دمج مقاييس تقييم برومبتات متعددة؟', a: 'نعم — البرومبتات الإنتاجية عادةً تحتاج مقياسًا أساسيًا وثانويًا للكشف عن أوضاع فشل مختلفة. تتبّع كليهما بشكل مستقل.' },
            { q: 'كيف تُقيّم جودة البرومبت لتوليد الكود؟', a: 'استخدم معدل نجاح الاختبارات كمقياس أساسي — ولّد الكود، شغّل اختبارات الوحدة عليه، واحسب النسبة المئوية التي تنجح.' },
            { q: 'هل يجب مراعاة اللوائح عند استخدام مقاييس تقييم البرومبتات؟', a: 'لا يحدد أي من القوانين المذكورة مقياسًا بعينه. يفرض قانون الذكاء الاصطناعي الأوروبي التزامات اختبار وتوثيق على الأنظمة عالية المخاطر تسري من 2 ديسمبر 2027 أو 2 أغسطس 2028 بحسب النظام، وتخضع البيانات الشخصية في الاختبارات لقوانين حماية البيانات. هذه ليست استشارة قانونية.' },
            { q: 'ما مقاييس تقييم البرومبتات المناسبة للشركات المتوسطة؟', a: 'ابدأ بفحص نجاح أو فشل على 20 مدخلًا حقيقيًا أو أكثر للبرومبت الأكثر استخدامًا، وسجّل الخط الأساسي. وأضف معايير للحَكَم فقط حيث لا يعبّر النجاح أو الفشل عن الجودة المطلوبة.' },
            { q: 'كيف تمنح جودة البرومبت درجة؟', a: 'شغّل البرومبت على مجموعة اختبار ثابتة، وقيّم كل حالة بفحوص برمجية ومعايير للحَكَم عند الحاجة، ثم اعرض pass rate أو متوسطًا مرجّحًا. واذكر النموذج وإصدار البرومبت ومجموعة الاختبار، فالرقم لا يصدق إلا على هذا المزيج.' },
            { q: 'ما هو تقييم البرومبت وكيف تختبره بالمقاييس والحكّام؟', a: 'تقييم البرومبت هو تشغيله على مدخلات اختبار وقياس المخرجات وفق معايير مكتوبة مسبقًا. استخدم الفحوص البرمجية للقواعد الواضحة مثل صلاحية JSON، وحَكَم LLM أو إنسانًا للنبرة والفائدة. سجّل خطًا أساسيًا ثم أعد التشغيل بعد كل تغيير.' },
            { q: 'ماذا يعني prompt eval rate في Ollama؟', a: 'إنه رقم للسرعة لا للجودة. عند استخدام الخيار --verbose يعرض Ollama قيمة prompt eval rate (سرعة معالجة رموز الإدخال) وeval rate (سرعة توليد رموز الإخراج) بالرموز في الثانية. وتعيد الواجهة البرمجية الأعداد والمدد الأساسية.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'ما العوامل الإقليمية التي تؤثر على متطلبات تقييم البرومبتات؟',
          content: '**لا يحدد أي من القوانين المذكورة هنا مقياسًا بعينه للبرومبت، لكن التزامات التوثيق وحماية البيانات قد تشمل سجلات التقييم لديك.**\n\n- **دول الخليج:** إذا تضمنت مجموعات الاختبار بيانات شخصية فراجع قانون حماية البيانات المعمول به، مثل نظام PDPL السعودي.\n\n- **الاتحاد الأوروبي (قانون الذكاء الاصطناعي):** تسري التزامات الاختبار والتوثيق للأنظمة عالية المخاطر اعتبارًا من 2 ديسمبر 2027 (استخدامات الملحق الثالث) ومن 2 أغسطس 2028 (الأنظمة المدمجة في منتجات منظَّمة)، وفق حزمة التعديلات الرقمية لعام 2026.\n\n- **الولايات المتحدة (SOC 2 / NIST AI RMF):** لا يفرض SOC 2 مقاييس للبرومبت، وإطار NIST طوعي. يمكن أن تدعم نتائج الاختبار المؤرشفة أدلة إدارة التغيير، والقرار للمدقق.\n\n- **التقييم متعدد اللغات:** قيّم كل لغة على حدة، فدرجات BLEU وعتبات التشابه لا تنتقل بموثوقية بين اللغات.\n\nهذه معلومات عامة وليست استشارة قانونية.',
        },
        sources: {
          id: 'sources',
          title: 'المصادر',
          items: [
            '[وثائق Promptfoo ([promptfoo.dev](https://promptfoo.dev))](https://www.promptfoo.dev) — إطار تقييم برومبتات مفتوح المصدر',
            '[دليل تقييم Braintrust ([braintrust.dev](https://braintrust.dev))](https://www.braintrust.dev) — منصة تقييم إنتاجية',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — ورقة BLEU الأصلية',
            '[DeepEval: Open-Source LLM Evaluation Framework ([github.com/confident-ai/deepeval](https://github.com/confident-ai/deepeval))](https://github.com/confident-ai/deepeval) — Confident AI, 2024–2025.',
            '[The Prompt Report: A Systematic Survey of Prompting Techniques (arXiv:2406.06608)](https://arxiv.org/abs/2406.06608) — Schulhoff et al., 2024.',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — تحيّز التفضيل الذاتي لدى حكّام LLM',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — التقييم المعتمد على التضمينات',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — أسعار التضمين المعلنة',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — أعداد الرموز والمدد خلف معدلات eval',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — التواريخ المعدّلة لقانون الذكاء الاصطناعي',
          ],
        },
      },
    },
    pt: {
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-pt.webp',
      title: 'Métricas de avaliação de prompts: o que medir e como',
      seoTitle: 'Métricas de avaliação de prompts: Pass Rate, BLEU e mais',
      metaDescription: 'Aprenda quais métricas de avaliação usar por tipo de saída: pass rate para JSON, BLEU para tradução e LLM-as-judge para texto livre.',
      ogDescription: 'Escolha a métrica de avaliação de prompts correta por tipo de saída. Compare pass rate, BLEU, similaridade semântica e LLM-as-judge com detecção de regressão.',
      twitterDescription: 'Pass rate, BLEU, similaridade semântica ou LLM-as-judge? Escolha a métrica de avaliação de prompts correta por tipo de saída. Framework com alertas de regressão.',
      intro: 'Escolher a métrica de avaliação errada para seu prompt produz resultados enganosos que ocultam falhas reais em produção. As pontuações BLEU não fazem sentido para saídas JSON. O pass/fail binário não diz nada sobre a qualidade matizada da geração. A métrica que funciona depende completamente do que seu prompt produz.',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '10 min de leitura',
      educationalLevel: 'Intermediate',
      audience: 'Desenvolvedores e equipes que implantam LLMs em produção',
      primaryTerm: 'métricas de avaliação de prompts',
      aboutTopics: ['pass rate', 'pontuação BLEU', 'LLM-as-judge'],
      leadAnswerBlock: '**As métricas de avaliação de prompts são sinais quantitativos que medem se um prompt produz de forma confiável a saída esperada.** A métrica correta depende do tipo de saída: pass rate para dados estruturados, BLEU para tradução, similaridade semântica para tarefas de paráfrase e LLM-as-judge para geração de texto livre matizada.',
      quickFacts: [
        'Pass rate de 90% significa que 1 em cada 10 casos de teste falhou',
        'O BLEU foi publicado em 2002 como métrica de tradução automática',
        'Defina limiares de similaridade semântica com seus próprios exemplos rotulados',
        'Um juiz LLM pontua grandes conjuntos sem revisão manual de cada saída',
        'Queda de 5 pontos no pass rate é um limiar inicial prático para alertas',
        'O mesmo conjunto de teste pode gerar notas diferentes em modelos diferentes',
      ],
      toc: [
        { label: 'Pontos-chave', anchor: '#key-takeaways' },
        { label: 'O que são métricas de avaliação de prompts?', anchor: '#definition' },
        { label: 'Métricas por tipo de saída', anchor: '#metric-types' },
        { label: 'Como pontuar um prompt', anchor: '#prompt-score' },
        { label: 'Pass rate: uma métrica central', anchor: '#pass-rate' },
        { label: 'Pontuação BLEU: quando usá-la', anchor: '#bleu' },
        { label: 'Pontuação de similaridade semântica', anchor: '#semantic-similarity' },
        { label: 'Avaliação LLM-as-judge', anchor: '#llm-as-judge' },
        { label: 'Como detectar regressão de métricas', anchor: '#regression-metrics' },
        { label: 'Como começar', anchor: '#how-to-start' },
        { label: 'Erros comuns', anchor: '#common-mistakes' },
        { label: 'Considerações regionais', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Fontes', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: 'Pontos-chave',
          items: [
            'O pass rate (saídas corretas / total) costuma ser a métrica mais útil para prompts de produção com saídas estruturadas',
            'A pontuação BLEU mede a sobreposição de n-gramas e só faz sentido para tarefas de tradução e resumo',
            'A similaridade semântica (similaridade cosseno de embeddings) costuma superar o BLEU para tarefas de paráfrase e reescrita',
            'LLM-as-judge usa um modelo forte para pontuar com rubrica saídas de texto livre matizadas',
            'Rastreie o pass rate por versão de prompt e alerte com quedas de mais de 5 pontos percentuais',
            'Nenhuma métrica única cobre todos os tipos de saída — escolha com base no formato de saída esperado do seu prompt',
          ],
        },
        definition: {
          id: 'definition',
          title: 'O que são métricas de avaliação de prompts?',
          content: '**As métricas de avaliação de prompts são sinais quantitativos que dizem se um prompt produz de forma confiável a saída esperada nas entradas que importam.** Sem métricas, a avaliação de prompts é subjetiva. A métrica correta depende do que seu prompt deve produzir. Quando você escolhe a métrica correta para sua tarefa, pode [avaliar a qualidade do prompt](/pt/prompt-engineering/how-to-evaluate-prompt-quality) de forma sistemática.',
          snippets: [
            { type: 'in-one-sentence', text: 'Métricas de avaliação de prompts são sinais quantitativos que medem se um prompt produz de forma confiável a saída esperada em um conjunto de teste representativo.' },
            { type: 'in-plain-terms', text: 'Pense nelas como testes unitários para IA: você define o que é "correto", executa o prompt em 20+ exemplos e mede o pass rate. 95% em 20 exemplos significa que um falhou.' }
          ],
          callouts: [
            { type: 'tip', label: 'Dica profissional', text: 'Comece com o pass rate antes de adicionar métricas complexas. O correto/incorreto binário muitas vezes é mais útil do que uma rubrica de 1–5.' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: 'Quais métricas se aplicam a saídas estruturadas vs texto livre vs código?',
          content: '**O tipo de saída determina qual métrica é válida. Usar BLEU em saídas JSON ou pass/fail em tarefas de geração criativa produz pontuações sem sentido.**',
          columns: ['Tipo de saída', 'Métrica recomendada', 'Por quê'],
          rows: [
            { 'Tipo de saída': 'JSON / dados estruturados', 'Métrica recomendada': 'Pass/fail binário', 'Por quê': 'Ou válido + correto, ou não. Sem crédito parcial.' },
            { 'Tipo de saída': 'Classificação', 'Métrica recomendada': 'Precisão (binária)', 'Por quê': 'Um rótulo correto por entrada.' },
            { 'Tipo de saída': 'Tradução / resumo', 'Métrica recomendada': 'BLEU ou ROUGE', 'Por quê': 'Texto de referência disponível para comparar.' },
            { 'Tipo de saída': 'Paráfrase / reescrita', 'Métrica recomendada': 'Similaridade semântica', 'Por quê': 'Preserva o significado, não as palavras exatas.' },
            { 'Tipo de saída': 'Texto livre / criativo', 'Métrica recomendada': 'LLM-as-judge', 'Por quê': 'Rubrica matizada necessária, sem texto de referência.' },
            { 'Tipo de saída': 'Geração de código', 'Métrica recomendada': 'Taxa de sucesso de testes', 'Por quê': 'Execute testes unitários contra o código gerado.' },
          ],
          callouts: [
            { type: 'insight', label: 'Ponto-chave', text: 'O tipo de saída orienta a escolha da métrica. Um erro comum é aplicar BLEU a tarefas que não são de tradução — ele mede sobreposição de palavras, não conformidade de formato.' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: 'Como pontuar a qualidade de um prompt?',
          content: '**A pontuação de um prompt é a parcela de casos de teste aprovados, ou uma média ponderada de várias pontuações assim, medida em um conjunto de teste fixo.** Ela descreve como o prompt se comporta com um modelo específico nessas entradas, não a qualidade do texto sozinho.\n\nDê a cada verificação uma nota de 0 a 1, atribua peso conforme o custo de uma falha e some os valores ponderados. Com pesos de exemplo: formato 0,95 × 0,5 + correção 0,80 × 0,3 + tom 0,90 × 0,2 = 0,895, ou cerca de 90 em 100.\n\nDeixe os requisitos eliminatórios fora da média: um JSON inválido ou um segredo vazado devem reprovar o caso, independentemente das outras notas.',
          columns: ['Componente', 'O que verifica', 'Como pontuar'],
          rows: [
            { 'Componente': 'Formato', 'O que verifica': 'JSON válido, campos obrigatórios, tamanho', 'Como pontuar': 'Verificação por código, sim ou não' },
            { 'Componente': 'Correção', 'O que verifica': 'A resposta bate com o valor esperado', 'Como pontuar': 'Comparar com conjunto rotulado' },
            { 'Componente': 'Fundamentação', 'O que verifica': 'As afirmações se apoiam no contexto', 'Como pontuar': 'Juiz LLM com acesso ao contexto' },
            { 'Componente': 'Relevância', 'O que verifica': 'A saída atende ao pedido real', 'Como pontuar': 'Juiz LLM ou revisão humana' },
            { 'Componente': 'Consistência', 'O que verifica': 'A mesma entrada dá o mesmo resultado', 'Como pontuar': 'Executar cada caso várias vezes' },
          ],
          callouts: [
            { type: 'tip', label: 'Dica', text: 'Informe junto com cada pontuação o modelo, a versão do prompt e o conjunto de teste. Sem esses três dados, ela não pode ser comparada com outra.' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: 'O que é o pass rate e por que é tão útil?',
          content: '**O pass rate é a porcentagem de entradas de teste onde a saída do prompt atende aos critérios de sucesso definidos — e costuma ser a métrica mais útil porque estima a taxa de falhas com entradas parecidas em produção.** Um pass rate de 92% significa que 8% dos seus casos de teste falharam. Só espere uma taxa parecida em produção se o conjunto de teste se parecer com as entradas reais.\n\nPass rate = saídas que passam / total de casos de teste\n\nPara saídas estruturadas, defina "passar" com precisão antes de executar os testes: JSON válido, campos obrigatórios presentes, valores dentro do enum permitido, comprimento abaixo do limite especificado.\n\nRastreie o pass rate por versão de prompt. Uma queda de mais de 5 pontos percentuais é uma regressão. Uma queda de mais de 10 pontos deve bloquear a implantação em produção. Veja também: [Como construir uma biblioteca de prompts](/pt/prompt-engineering/build-a-prompt-library).',
          callouts: [
            { type: 'warning', label: 'Atenção', text: 'Um pass rate de 90% significa que 1 em cada 10 casos de teste falhou. Defina o limiar de regressão pelo custo de uma falha em produção, não pelo que fica bonito no painel.' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'O que é a pontuação BLEU e quando você deve usá-la?',
          content: '**A pontuação BLEU (Bilingual Evaluation Understudy) mede a sobreposição de n-gramas entre uma saída do modelo e um texto de referência.** É a métrica padrão para tradução automática e é apropriada para qualquer tarefa onde a saída deve corresponder estreitamente a uma referência.\n\nBLEU é enganoso para:\n\n- **Saída JSON ou estruturada:** BLEU pontua os tokens de formatação, não a correção semântica\n- **Seguimento de instruções:** Um prompt que segue todas as instruções mas parafraseia diferente pontuará baixo em BLEU\n- **Geração criativa:** BLEU penaliza a variedade lexical mesmo quando a qualidade é alta\n\nQuando BLEU é apropriado: tarefas de tradução onde existe uma referência de ouro, resumo frente a um resumo escrito por humanos, perguntas e respostas extrativas com respostas verbatim esperadas.',
          callouts: [
            { type: 'note', label: 'Você sabia?', text: 'BLEU foi projetado em 2002 para tradução automática. Tem limitações conhecidas para geração aberta, mas continua sendo o padrão para benchmarks de MT.' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: 'O que é a pontuação de similaridade semântica?',
          content: '**A similaridade semântica mede quão próximos dois textos estão em significado calculando a similaridade cosseno de seus embeddings.** Costuma superar o BLEU para tarefas de paráfrase e reescrita porque captura o significado em vez da escolha de palavras.\n\nComo funciona: embed a saída do modelo e a referência usando text-embedding-3-small da OpenAI ou um modelo de embedding local, depois calcule a similaridade cosseno. Não existe nota de corte universal: os valores dependem do modelo de embedding e do tipo de texto, então defina o limite com exemplos que você rotulou como aceitáveis ou não. O BERTScore é uma opção relacionada que compara embeddings contextuais de tokens.\n\nLimitações: a similaridade semântica não verifica a exatidão factual, não detecta violações de formato e pode pontuar alto conteúdo alucinado se a alucinação for semanticamente similar à resposta esperada.',
          callouts: [
            { type: 'tip', label: 'Dica profissional', text: 'O preço de tabela da OpenAI em 13 de dezembro de 2026 é US$ 0,02 por 1M de tokens de entrada para o text-embedding-3-small e US$ 0,13 para o text-embedding-3-large. Para código, teste um modelo de embedding específico.' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'O que é avaliação LLM-as-judge?',
          content: '**LLM-as-judge usa um modelo capaz — tipicamente GPT-6.2 Sol ou Claude Opus 5.5 — para pontuar saídas contra uma rubrica.** Isso escala a avaliação para milhares de casos de teste sem revisão humana e lida com dimensões de qualidade que métricas binárias não conseguem capturar: coerência, tom, completude e exatidão factual.\n\nAntes de confiar em um juiz, avalie manualmente uma amostra das mesmas saídas e veja com que frequência vocês concordam. Veja também: [Como testar prompts entre modelos](/pt/prompt-engineering/how-to-test-prompts-across-models).',
          columns: ['Dimensão', 'Vantagem', 'Limitação'],
          rows: [
            { 'Dimensão': 'Escala', 'Vantagem': 'Conjuntos grandes sem nota manual', 'Limitação': 'O custo da API aumenta com o volume' },
            { 'Dimensão': 'Matiz', 'Vantagem': 'Lida com rubricas complexas', 'Limitação': 'Viés do modelo em direção ao seu próprio estilo de saída' },
            { 'Dimensão': 'Consistência', 'Vantagem': 'A mesma rubrica em todos os casos', 'Limitação': 'Sensível à redação do prompt do juiz' },
            { 'Dimensão': 'Custo', 'Vantagem': 'Em geral mais barato que revisão humana', 'Limitação': 'Caro para conjuntos de teste pequenos' },
          ],
          promptExamples: [
            {
              badLabel: 'Rubrica vaga',
              bad: 'Avalie a qualidade desta saída em uma escala de 1 a 5.',
              goodLabel: 'Rubrica multi-dimensional explícita',
              good: 'Pontue esta saída em 3 dimensões (1–3 cada): (1) Exatidão factual — corresponde aos fatos de referência? (2) Completude — todos os campos obrigatórios são abordados? (3) Tom — é apropriadamente profissional? Retorne JSON: {"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: 'Atenção', text: 'LLM-as-judge tem viés próprio: modelos pontuam mais alto saídas similares ao seu próprio estilo. Use um modelo diferente como juiz do que o que gera as saídas.' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: 'Como você detecta regressão de métricas?',
          content: '**Rastreie sua métrica principal por versão de prompt e alerte quando cair mais de 5 pontos percentuais desde a linha de base estabelecida.** Execute o mesmo conjunto de teste antes e depois de cada alteração de prompt, atualização de modelo ou ajuste de temperature.\n\nSiga este fluxo de trabalho:\n\n1. Registre a pontuação da métrica atual como linha de base (por exemplo, pass rate = 91%)\n2. Faça a alteração de prompt\n3. Execute novamente o conjunto de teste completo\n4. Compare a nova pontuação com a linha de base\n5. Se a queda > 5 pontos: bloqueie a alteração, investigue, corrija\n\nPara detecção de regressão automatizada em CI/CD, ferramentas como Promptfoo se integram com GitHub Actions e podem reprovar um PR se o pass rate cair abaixo de um limiar.\n\nPara medir o desempenho de um prompt ao longo do tempo, registre em cada execução a pontuação, a versão do prompt, a versão do modelo e a data. Rode o mesmo conjunto de teste também periodicamente, pois uma atualização do modelo pode mudar os resultados sem você editar o prompt. Veja também: [Auditoria de prompts e testes de regressão](/pt/prompt-engineering/prompt-audit-and-regression-risk).',
          callouts: [
            { type: 'practice', label: 'Boa prática', text: 'Integre Promptfoo com GitHub Actions para reprovar automaticamente PRs quando o pass rate cair abaixo do limiar. Isso ajuda a evitar que regressões de prompts cheguem à produção.' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Como começar a medir as métricas de avaliação de prompts',
          numberedItems: [
            'Identifique seu tipo de saída de prompt: dados estruturados, classificação, tradução/resumo, paráfrase, texto livre ou código.',
            'Selecione a métrica apropriada: pass/fail binário para estruturado, BLEU para tradução/resumo, similaridade semântica para paráfrase, LLM-as-judge para texto livre, taxa de sucesso de testes para código.',
            'Construa um conjunto de teste de 20+ entradas com saídas esperadas ou critérios de sucesso escritos antes de executar qualquer teste.',
            'Execute o conjunto de teste e registre sua pontuação de métrica de linha de base.',
            'Defina um limiar de alerta de regressão: alerte se o pass rate cair 5+ pontos desde a linha de base.',
            'Execute a métrica automaticamente em cada alteração de prompt usando Promptfoo ou Braintrust.',
          ],
          callouts: [
            { type: 'insight', label: 'Ponto-chave', text: 'Construa seu conjunto de teste antes de escrever o prompt, não depois. Casos de teste definidos após o fato tendem a coincidir com o prompt atual em vez da distribuição real de entradas.' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Quais erros você deve evitar com métricas de avaliação de prompts?',
          items: [
            '**Erro: usar BLEU em JSON ou seguimento de instruções.** Solução: BLEU mede sobreposição de n-gramas, não conformidade de formato ou seguimento de instruções. Use pass/fail binário para saídas estruturadas.',
            '**Erro: LLM-as-judge com rubrica de avaliação vaga.** Solução: o prompt do juiz deve definir explicitamente cada nível de pontuação. Rubricas vagas como "avalie a qualidade de 1 a 5" produzem pontuações inconsistentes sem valor diagnóstico.',
            '**Erro: sem linha de base antes da primeira alteração.** Solução: registre o valor da métrica antes de fazer alterações. Sem uma linha de base, você não consegue detectar regressões.',
            '**Erro: medir apenas uma métrica.** Solução: prompts de produção tipicamente precisam de uma métrica primária (pass rate ou precisão) e uma secundária (similaridade semântica ou LLM-as-judge) para detectar diferentes modos de falha.',
          ],
        },
        relatedReading: {
          title: 'Leituras relacionadas',
          items: [
            '[Como avaliar a qualidade dos prompts](/pt/prompt-engineering/how-to-evaluate-prompt-quality) — Framework de três componentes: precisão, consistência, taxa de seguimento',
            '[Teste prompts entre modelos](/pt/prompt-engineering/how-to-test-prompts-across-models) — Execute o mesmo conjunto de teste no GPT, Claude e Gemini',
            '[Auditoria de prompts e risco de regressão](/pt/prompt-engineering/prompt-audit-and-regression-risk) — Suites de regressão automatizadas e gates de CI/CD',
            '[Braintrust vs Prompthub vs Vellum](/pt/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — Comparação de plataformas de avaliação de prompts dedicadas para equipes',
            '[Melhores ferramentas de teste e avaliação de prompts 2026](/pt/prompt-engineering/best-prompt-testing-evaluation-tools) — Ferramentas avaliadas para QA sistemática de prompts',
            '[Como construir uma biblioteca de prompts](/pt/prompt-engineering/build-a-prompt-library) — Versione e organize prompts junto com suas linhas de base de avaliação',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Perguntas frequentes',
          faqs: [
            { q: 'O que são métricas de avaliação de prompts?', a: 'Métricas de avaliação de prompts são sinais quantitativos que medem se um prompt produz a saída esperada de forma confiável. As métricas-chave incluem pass rate (correto/incorreto binário), BLEU (sobreposição de n-gramas para tradução e resumo), similaridade semântica (similaridade cosseno de embeddings) e LLM-as-judge (rubrica de qualidade para texto livre). Escolher a métrica errada produz pontuações enganosas.' },
            { q: 'O que é o pass rate na avaliação de prompts?', a: 'O pass rate é a porcentagem de entradas de teste em que a saída atende aos critérios de sucesso definidos. Ele estima com que frequência entradas parecidas falhariam em produção e costuma ser a métrica mais útil para prompts de saída estruturada.' },
            { q: 'Quando você deve usar a pontuação BLEU para prompts?', a: 'BLEU é apropriado para tarefas de tradução e resumo onde a saída deve corresponder estreitamente a um texto de referência. É enganoso para geração de JSON, seguimento de instruções e escrita criativa.' },
            { q: 'O que é avaliação LLM-as-judge?', a: 'LLM-as-judge usa um modelo forte, como GPT-6.2 Sol ou Claude Opus 5.5, para pontuar saídas com uma rubrica em escala. Cobre aspectos que verificações binárias não captam. O principal risco é o viés, como a preferência pelo próprio estilo, então compare uma amostra com notas humanas.' },
            { q: 'Como você detecta regressão de métricas de prompts?', a: 'Rastreie sua métrica principal por versão de prompt e alerte quando cair mais de 5 pontos percentuais desde a linha de base. Execute o mesmo conjunto de teste antes e depois de cada alteração. Uma queda de mais de 10 pontos é uma regressão crítica.' },
            { q: 'Qual métrica devo usar para prompts de saída JSON?', a: 'Use pass/fail binário. Defina "passar" como: JSON válido + campos obrigatórios presentes + valores dentro do intervalo permitido. BLEU e similaridade semântica não fazem sentido para saídas estruturadas.' },
            { q: 'Você pode combinar múltiplas métricas de avaliação de prompts?', a: 'Sim — prompts de produção tipicamente precisam de uma métrica primária e uma secundária para detectar diferentes modos de falha. Rastreie ambas de forma independente e alerte se qualquer uma cair abaixo do limiar.' },
            { q: 'Como você avalia a qualidade do prompt para geração de código?', a: 'Use a taxa de sucesso de testes como métrica principal — gere código, execute testes unitários contra ele e calcule a porcentagem que passa. Complemente com pontuações de análise estática para uma imagem mais completa da qualidade.' },
            { q: 'Devo considerar regulamentações ao usar métricas de avaliação de prompts?', a: 'A LGPD não exige uma métrica específica. Se houver dados pessoais nos conjuntos de teste ou logs, valem as obrigações usuais, como base legal, minimização e cuidado com transferências para provedores de API. Rodar a avaliação localmente evita esse envio, mas não garante conformidade por si só. Não é aconselhamento jurídico.' },
            { q: 'Quais métricas de avaliação de prompts são adequadas para empresas médias?', a: 'Comece com uma verificação de aprovado ou reprovado em 20 ou mais entradas reais do prompt mais usado, por exemplo na extração de notas fiscais, e registre a linha de base. Adicione uma rubrica de juiz só onde aprovado ou reprovado não expressa a qualidade que importa.' },
            { q: 'Como pontuar a qualidade de um prompt?', a: 'Execute o prompt em um conjunto de teste fixo, pontue cada caso com verificações por código e, se preciso, uma rubrica de juiz, e informe o pass rate ou uma média ponderada. Indique o modelo, a versão do prompt e o conjunto, pois o número só vale para essa combinação.' },
            { q: 'O que é avaliação de prompts e como testar com métricas e juízes?', a: 'Avaliar um prompt é executá-lo em entradas de teste e medir as saídas com critérios escritos antes. Use verificações por código para regras claras, como JSON válido, e um juiz LLM ou uma pessoa para tom e utilidade. Registre uma linha de base e rode de novo após cada mudança.' },
            { q: 'O que significa prompt eval rate no Ollama?', a: 'É um número de velocidade, não de qualidade. Com a opção --verbose, o Ollama mostra prompt eval rate (rapidez no processamento dos tokens de entrada) e eval rate (rapidez na geração dos tokens de saída), em tokens por segundo. A API devolve as contagens e durações.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'Quais fatores regionais influenciam os requisitos de avaliação de prompts?',
          content: '**Nenhuma das normas citadas aqui exige uma métrica de prompt específica, mas deveres de documentação e proteção de dados podem alcançar seus registros de avaliação.**\n\n- **Brasil (LGPD/ANPD):** Se os conjuntos de teste ou os logs tiverem dados pessoais, a LGPD se aplica, inclusive à transferência internacional para provedores de API.\n\n- **UE (AI Act):** Deveres de teste e documentação para sistemas de alto risco valem a partir de 2 de dezembro de 2027 (usos do Anexo III) e de 2 de agosto de 2028 (IA em produtos regulados), após o Omnibus Digital sobre IA de 2026.\n\n- **EUA (SOC 2 / NIST AI RMF):** O SOC 2 não prescreve métricas de prompt e o framework do NIST é voluntário. Resultados versionados podem apoiar evidências de gestão de mudanças; o auditor decide se bastam.\n\n- **Avaliação multilíngue:** Avalie cada idioma separadamente. Notas BLEU e limiares de similaridade não se transferem de forma confiável entre idiomas.\n\nIsto é informação geral, não aconselhamento jurídico.',
        },
        sources: {
          id: 'sources',
          title: 'Fontes',
          items: [
            '[Documentação do Promptfoo ([promptfoo.dev](https://promptfoo.dev))](https://www.promptfoo.dev) — Framework de avaliação de prompts open-source com métricas integradas incluindo LLM-as-judge',
            '[Guia de avaliação do Braintrust ([braintrust.dev](https://braintrust.dev))](https://www.braintrust.dev) — Plataforma de avaliação de produção com suporte a pass rate, LLM-as-judge e pontuação personalizada',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — Artigo original do BLEU',
            '[DeepEval: Open-Source LLM Evaluation Framework ([github.com/confident-ai/deepeval](https://github.com/confident-ai/deepeval))](https://github.com/confident-ai/deepeval) — Confident AI, 2024–2025. Suporta pass rate, detecção de alucinações e métricas LLM-as-judge com integração CI/CD.',
            '[The Prompt Report: A Systematic Survey of Prompting Techniques (arXiv:2406.06608)](https://arxiv.org/abs/2406.06608) — Schulhoff et al., 2024. Revisão abrangente incluindo metodologia de avaliação e seleção de métricas para prompt engineering.',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — Viés de autopreferência em juízes LLM',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — Pontuação baseada em embeddings',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — Preços de tabela de embeddings',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — Contagens e durações por trás das taxas',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — Novas datas do AI Act',
          ],
        },
      },
    },
    fr: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-fr.webp',
      title: 'Métriques d\'évaluation de prompts : Mesurer ce qui compte réellement',
      seoTitle: 'Métriques d\'Évaluation de Prompts : Pass Rate, BLEU et LLM-as-Judge (2026)',
      metaDescription: 'Quelle métrique d\'évaluation par type d\'output : pass rate pour JSON, BLEU pour traduction, similarité sémantique pour paraphrase, LLM-as-judge pour texte libre.',
      ogDescription: 'Choisissez la bonne métrique d\'évaluation de prompts par type d\'output. Comparez pass rate, BLEU, similarité sémantique et LLM-as-judge avec détection de régression.',
      twitterDescription: 'Pass rate, BLEU ou LLM-as-judge ? La bonne métrique de prompt par type d\'output. Framework avec alertes de régression.',
      intro: 'Choisir la mauvaise métrique d\'évaluation pour votre prompt produit des résultats trompeurs qui masquent les vrais problèmes en production. Les scores BLEU sont dénués de sens pour les sorties JSON. Un simple oui/non ne dit rien sur la qualité nuancée de la génération. La métrique qui convient dépend entièrement de ce que votre prompt produit.',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '10 min de lecture',
      educationalLevel: 'Intermediate',
      audience: 'Développeurs et équipes déployant des LLMs en production',
      primaryTerm: 'métriques d\'évaluation de prompts',
      aboutTopics: ['taux de réussite', 'score BLEU', 'LLM-as-Judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**Les métriques d\'évaluation de prompts sont des signaux quantitatifs mesurant si un prompt produit fiablement la sortie souhaitée.** La bonne métrique dépend de votre type de sortie : taux de réussite pour les données structurées, BLEU pour la traduction, similarité sémantique pour les paraphrases, et LLM-as-Judge pour la génération de texte libre nuancée.',
      quickFacts: [
        'Un taux de réussite de 90 % signifie qu\'un cas de test sur dix a échoué',
        'BLEU a été publié en 2002 comme métrique de traduction automatique',
        'Fixez les seuils de similarité sémantique avec vos propres exemples annotés',
        'Un juge LLM peut noter de grands jeux de test sans relecture de chaque sortie',
        'Une baisse de 5 points est un seuil d\'alerte de départ pratique',
        'Un même jeu de test peut donner des scores différents selon le modèle',
      ],
      toc: [
        { label: 'Points clés', anchor: '#key-takeaways' },
        { label: 'Que sont les métriques d\'évaluation de prompts ?', anchor: '#definition' },
        { label: 'Métriques par type de sortie', anchor: '#metric-types' },
        { label: 'Noter un prompt', anchor: '#prompt-score' },
        { label: 'Taux de réussite : une métrique clé', anchor: '#pass-rate' },
        { label: 'Score BLEU : quand l\'utiliser', anchor: '#bleu' },
        { label: 'Similarité sémantique', anchor: '#semantic-similarity' },
        { label: 'Évaluation LLM-as-Judge', anchor: '#llm-as-judge' },
        { label: 'Détecter une régression', anchor: '#regression-metrics' },
        { label: 'Par où commencer', anchor: '#how-to-start' },
        { label: 'Erreurs courantes', anchor: '#common-mistakes' },
        { label: 'Facteurs régionaux', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
        { label: 'Sources', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: 'Points clés',
          items: [
            'Taux de réussite est généralement la métrique la plus utile pour les prompts de production à sorties structurées',
            'Score BLEU mesure le chevauchement n-gramme, significatif seulement pour traduction et résumé',
            'Similarité sémantique surpasse généralement BLEU pour paraphrases et reformulations',
            'LLM-as-Judge utilise un modèle performant pour noter selon une rubrique les sorties libres nuancées',
            'Suivez le taux de réussite par version et alertez sur chutes > 5 points',
            'Pas une métrique unique pour tous — choisissez selon votre format de sortie',
          ],
        },
        definition: {
          id: 'definition',
          title: 'Que sont les métriques d\'évaluation de prompts ?',
          content: '**Les métriques d\'évaluation de prompts sont des signaux quantitatifs indiquant si un prompt produit fiablement la sortie souhaitée sur l\'ensemble des entrées importantes.** Sans elles, l\'évaluation est subjective : deux ingénieurs examinant le même prompt sur différents exemples aboutissent à des conclusions différentes.\n\nLa bonne métrique dépend de ce que votre prompt produit. Un prompt d\'extraction JSON nécessite d\'autres métriques qu\'un prompt créatif. Quand vous choisissez la bonne métrique, vous pouvez [évaluer la qualité de manière systématique](/fr/prompt-engineering/how-to-evaluate-prompt-quality). Choisir mal produit des scores trompeurs masquant la vraie qualité de production.',
          snippets: [
            { type: 'in-one-sentence', text: 'Les métriques d\'évaluation de prompts sont des signaux quantitatifs mesurant si un prompt produit fiablement la sortie souhaitée sur un ensemble de test représentatif.' },
            { type: 'in-plain-terms', text: 'Voyez-les comme des tests unitaires pour l\'IA : vous définissez ce que « correct » signifie, exécutez le prompt sur 20 exemples ou plus et mesurez le taux de réussite. 95 % sur 20 exemples signifie qu\'un seul a échoué.' }
          ],
          callouts: [
            { type: 'tip', label: 'Conseil professionnel', text: 'Commencez par le taux de réussite avant d\'ajouter des métriques complexes. Binaire correct/incorrect est souvent plus utile qu\'une échelle 1–5.' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: 'Quelles métriques selon le type de sortie ?',
          content: '**Le type de sortie détermine la métrique valide. Appliquer BLEU sur JSON ou oui/non sur génération créative produit des scores dénués de sens.**',
          columns: ['Type de sortie', 'Métrique recommandée', 'Pourquoi'],
          rows: [
            { 'Type de sortie': 'JSON / données structurées', 'Métrique recommandée': 'Réussite/Échec binaire', 'Pourquoi': 'Soit valide + correct, soit non. Pas de points partiels.' },
            { 'Type de sortie': 'Classification', 'Métrique recommandée': 'Exactitude (binaire)', 'Pourquoi': 'Un label correct par entrée.' },
            { 'Type de sortie': 'Traduction / résumé', 'Métrique recommandée': 'BLEU ou ROUGE', 'Pourquoi': 'Texte de référence disponible pour comparaison.' },
            { 'Type de sortie': 'Paraphrase / reformulation', 'Métrique recommandée': 'Similarité sémantique', 'Pourquoi': 'Préserve le sens, pas la formulation.' },
            { 'Type de sortie': 'Texte libre / créatif', 'Métrique recommandée': 'LLM-as-Judge', 'Pourquoi': 'Rubrique nuancée nécessaire, pas de texte de référence.' },
            { 'Type de sortie': 'Génération de code', 'Métrique recommandée': 'Taux de réussite des tests', 'Pourquoi': 'Exécuter les tests unitaires sur le code généré.' },
          ],
          callouts: [
            { type: 'insight', label: 'Point important', text: 'Le type de sortie détermine le choix. Une erreur courante : appliquer BLEU sur non-traduction — il mesure le chevauchement de mots, pas la conformité de format.' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: 'Comment noter la qualité d\'un prompt ?',
          content: '**Le score d\'un prompt est la part des cas de test réussis, ou une moyenne pondérée de plusieurs scores de ce type, mesurée sur un jeu de test fixe.** Il décrit le comportement du prompt avec un modèle donné sur ces entrées, et non la qualité du texte seul.\n\nNotez chaque contrôle de 0 à 1, pondérez-le selon le coût d\'un échec, puis additionnez. Avec des poids d\'exemple : format 0,95 × 0,5 + exactitude 0,80 × 0,3 + ton 0,90 × 0,2 = 0,895, soit environ 90 sur 100.\n\nSortez les critères éliminatoires de la moyenne : un JSON invalide ou un secret divulgué fait échouer le cas, quelles que soient les autres notes.',
          columns: ['Composante', 'Ce qui est vérifié', 'Comment noter'],
          rows: [
            { 'Composante': 'Format', 'Ce qui est vérifié': 'JSON valide, champs requis, longueur', 'Comment noter': 'Contrôle par code, réussi ou non' },
            { 'Composante': 'Exactitude', 'Ce qui est vérifié': 'La réponse correspond à la valeur attendue', 'Comment noter': 'Comparer à un jeu de test annoté' },
            { 'Composante': 'Ancrage', 'Ce qui est vérifié': 'Les affirmations sont étayées par le contexte', 'Comment noter': 'Juge LLM ayant accès au contexte' },
            { 'Composante': 'Pertinence', 'Ce qui est vérifié': 'La sortie répond à la demande réelle', 'Comment noter': 'Juge LLM ou relecture humaine' },
            { 'Composante': 'Constance', 'Ce qui est vérifié': 'La même entrée redonne le même résultat', 'Comment noter': 'Exécuter chaque cas plusieurs fois' },
          ],
          callouts: [
            { type: 'tip', label: 'Conseil', text: 'Indiquez avec chaque score le modèle, la version du prompt et le jeu de test. Sans ces trois éléments, il n\'est comparable à aucun autre.' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: 'Qu\'est-ce que le taux de réussite et pourquoi est-il si utile ?',
          content: '**Le taux de réussite est le pourcentage d\'entrées de test où la sortie rencontre les critères de succès — et c\'est généralement la métrique la plus utile car elle estime le taux d\'erreur sur des entrées similaires en production.** Un taux de réussite de 92 % signifie que 8 % de vos cas de test ont échoué. Un taux comparable en production n\'est à attendre que si le jeu de test ressemble aux entrées réelles.\n\nTaux de réussite = sorties réussies / nombre total de tests\n\nPour les sorties structurées, définissez « réussite » précisément avant les tests : JSON valide, champs obligatoires présents, valeurs dans l\'énumération admissible, longueur sous la limite. Pour la classification, « réussite » signifie le label correct est retourné.\n\nSuivez le taux de réussite par version de prompt. Une chute de plus de 5 points est une régression. Plus de 10 points bloque le déploiement en production. Quand vous [construisez une bibliothèque](/fr/prompt-engineering/build-a-prompt-library), établissez les baselines pour détecter les régressions.',
          callouts: [
            { type: 'warning', label: 'Attention', text: 'Un taux de 90 % signifie qu\'un cas de test sur dix a échoué. Fixez le seuil de régression selon le coût d\'un échec en production, pas selon ce qui fait bonne figure sur un tableau de bord.' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'Score BLEU : quand l\'utiliser ?',
          content: '**BLEU (Bilingual Evaluation Understudy) mesure le chevauchement n-gramme entre une sortie modèle et un texte de référence.** C\'est la métrique standard pour la traduction automatique et convient pour toute tâche où la sortie doit correspondre étroitement à une référence.\n\nBLEU est trompeur pour :\n\n- **JSON ou sortie structurée :** BLEU note les tokens de format, pas la correction sémantique\n- **Exécution d\'instructions :** Un prompt obéissant à toutes les instructions mais paraphrasant différemment scores mal sur BLEU\n- **Génération créative :** BLEU pénalise la diversité lexicale même quand la qualité est haute\n\nQuand BLEU convient : traductions où une référence existe, résumés comparés à un résumé humain, QA extractif avec réponses verbatimes attendues.',
          callouts: [
            { type: 'note', label: 'Le saviez-vous ?', text: 'BLEU a été conçu en 2002 pour la traduction. Il a des limitations connues pour la génération ouverte mais reste le standard des benchmarks MT.' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: 'Similarité sémantique : comment ça marche ?',
          content: '**La similarité sémantique mesure la proximité du sens entre deux textes en calculant la similarité cosinus de leurs embeddings.** Elle surpasse généralement BLEU pour les paraphrases et reformulations car elle capture le sens plutôt que le choix de mots.\n\nComment ça marche : Embeddez la sortie modèle et la référence avec OpenAI text-embedding-3-small ou un modèle d\'embedding local, puis calculez la similarité cosinus. Il n\'existe pas de seuil universel : les valeurs dépendent du modèle d\'embedding et du type de texte. Fixez donc le seuil à partir d\'exemples que vous avez annotés comme acceptables ou non. BERTScore est une option voisine qui compare des embeddings contextuels de tokens.\n\nLimitations : la similarité sémantique ne vérifie pas l\'exactitude factuelle, ne détecte pas les violations de format, et peut noter le contenu hallucciné haut si proche sémantiquement de la réponse attendue.',
          callouts: [
            { type: 'tip', label: 'Conseil professionnel', text: 'Au tarif public d\'OpenAI le 13 décembre 2026, text-embedding-3-small coûte 0,02 $ et text-embedding-3-large 0,13 $ par million de tokens en entrée. Pour du code, testez un modèle d\'embedding spécialisé.' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'LLM-as-Judge : l\'évaluation par modèle',
          content: '**LLM-as-Judge utilise un modèle capable — généralement GPT-6.2 Sol ou Claude Opus 5.5 — pour noter les sorties selon une rubrique.** Cela scale l\'évaluation à des milliers de cas sans examen humain et gère les dimensions de qualité que les métriques binaires manquent : cohérence, ton, complétude, exactitude factuelle.\n\nL\'approche du juge requiert :\n\n1. Une rubrique détaillée (critères de notation par dimension)\n2. Un format de sortie structuré (par ex. JSON avec score + justification)\n3. Quand vous [testez les prompts sur plusieurs modèles](/fr/prompt-engineering/how-to-test-prompts-across-models), calibrez le juge contre les jugements humains pour votre tâche\n\nAvant de vous fier à un juge, notez vous-même un échantillon des mêmes sorties et vérifiez à quelle fréquence vous êtes d\'accord.',
          columns: ['Dimension', 'Avantage', 'Limitation'],
          rows: [
            { 'Dimension': 'Scalabilité', 'Avantage': 'Grands jeux de test sans notation manuelle', 'Limitation': 'Le coût API augmente avec le volume' },
            { 'Dimension': 'Nuance', 'Avantage': 'Gère les rubriques complexes', 'Limitation': 'Biais du modèle vers son propre style' },
            { 'Dimension': 'Consistance', 'Avantage': 'Même rubrique pour chaque cas', 'Limitation': 'Sensible au libellé du prompt du juge' },
            { 'Dimension': 'Coût', 'Avantage': 'Souvent moins cher que la révision humaine', 'Limitation': 'Cher pour petits ensembles de test' },
          ],
          promptExamples: [
            {
              badLabel: 'Rubrique vague',
              bad: 'Notez la qualité de cette sortie de 1 à 5.',
              goodLabel: 'Rubrique multi-dimensionnelle explicite',
              good: 'Notez cette sortie sur 3 dimensions (1–3 chacune) : (1) Exactitude factuelle — correspond-elle aux faits de référence ? (2) Complétude — tous les champs obligatoires sont-ils couverts ? (3) Ton — est-ce approprié et professionnel ? Retournez JSON : {"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: 'Attention', text: 'LLM-as-Judge a un biais : les modèles notent les sorties similaires à leur style plus haut. Utilisez un modèle différent comme juge que celui qui génère.' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: 'Comment détecter une régression de métriques ?',
          content: '**Suivez votre métrique primaire par version et alertez si elle baisse de plus de 5 points de la baseline établie.** Exécutez le même ensemble de test avant et après chaque changement de prompt, mise à jour de modèle ou ajustement de température.\n\nQuand vous implémentez [l\'audit de prompts et la détection du risque de régression](/fr/prompt-engineering/prompt-audit-and-regression-risk), suivez ce flux :\n\n1. Enregistrez le score actuel comme baseline (par ex. taux de réussite = 91%)\n2. Faites le changement de prompt\n3. Relancez l\'ensemble complet de test\n4. Comparez le nouveau score à la baseline\n5. Si chute > 5 points : bloquer, investiguer, corriger\n\nPour la détection automatisée dans CI/CD, des outils comme [Promptfoo](https://www.promptfoo.dev) s\'intègrent avec GitHub Actions et peuvent échouer une PR si le taux baisse.\n\nPour suivre la performance d\'un prompt dans le temps, enregistrez à chaque exécution le score, la version du prompt, la version du modèle et la date. Relancez aussi le même jeu de test à intervalles réguliers, car une mise à jour du modèle peut modifier les résultats sans que vous touchiez au prompt.',
          callouts: [
            { type: 'practice', label: 'Bonne pratique', text: 'Intégrez Promptfoo avec GitHub Actions pour échouer automatiquement les PRs si le taux baisse. Cela aide à éviter les régressions en production.' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Par où commencer avec les métriques d\'évaluation ?',
          numberedItems: [
            'Identifiez votre type de sortie : données structurées, classification, traduction/résumé, paraphrase, texte libre ou code.',
            'Sélectionnez la métrique appropriée : réussite/échec pour structuré, BLEU pour traduction/résumé, similarité sémantique pour paraphrase, LLM-as-Judge pour texte libre, taux de test pour code.',
            'Construisez un ensemble de 20+ entrées avec sorties attendues ou critères de réussite définis avant les tests.',
            'Exécutez l\'ensemble et enregistrez votre baseline.',
            'Fixez un seuil d\'alerte : alertez si le taux baisse de 5+ points.',
            'Exécutez les métriques automatiquement sur chaque changement avec Promptfoo ou Braintrust.',
          ],
          callouts: [
            { type: 'insight', label: 'Point important', text: 'Construisez votre ensemble avant le prompt, non après. Les cas définis après tendent à correspondre au prompt actuel plutôt qu\'à la vraie distribution.' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Erreurs courantes à éviter',
          items: [
            '**Erreur : BLEU sur JSON ou exécution d\'instructions.** Correction : BLEU mesure le chevauchement n-gramme, pas la conformité de format. Utilisez réussite/échec binaire pour structuré.',
            '**Erreur : LLM-as-Judge avec rubrique vague.** Correction : Le prompt du juge doit définir chaque niveau explicitement. Les rubriques vagues produisent des scores inconsistants sans valeur diagnostique.',
            '**Erreur : Pas de baseline avant le premier changement.** Correction : Enregistrez la valeur avant changements. Sans baseline, vous ne détectez pas les régressions.',
            '**Erreur : Mesurer une seule métrique.** Correction : Les prompts de production nécessitent une métrique primaire (réussite ou exactitude) et une secondaire (similarité ou LLM-as-Judge) pour différents modes de panne.',
          ],
        },
        relatedReading: {
          title: 'Lectures complémentaires',
          items: [
            '[Comment évaluer la qualité d\'un prompt](/fr/prompt-engineering/how-to-evaluate-prompt-quality) — Framework à trois composants : exactitude, consistance, taux de réussite',
            '[Tester les prompts sur plusieurs modèles](/fr/prompt-engineering/how-to-test-prompts-across-models) — Exécuter le même ensemble sur GPT, Claude et Gemini',
            '[Audit de prompt et risque de régression](/fr/prompt-engineering/prompt-audit-and-regression-risk) — Suites automatisées et portes CI/CD',
            '[Braintrust vs Prompthub vs Vellum](/fr/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — Comparaison de plateformes d\'évaluation pour équipes',
            '[Meilleurs outils d\'évaluation de prompts 2026](/fr/prompt-engineering/best-prompt-testing-evaluation-tools) — Outils classés pour QA systématique',
            '[Construire une bibliothèque de prompts](/fr/prompt-engineering/build-a-prompt-library) — Versionnement et organisation aux côtés des baselines',
          ],
        },
        faq: {
          id: 'faq',
          title: 'Questions fréquentes',
          faqs: [
            { q: 'Que sont les métriques d\'évaluation de prompts ?', a: 'Ce sont des signaux quantitatifs mesurant si un prompt produit la sortie souhaitée fiablement. Les clés incluent taux de réussite (correct/incorrect), BLEU (chevauchement pour traduction/résumé), similarité sémantique (embeddings pour paraphrases) et LLM-as-Judge (rubrique modèle pour texte libre). Choisir mal produit des scores trompeurs.' },
            { q: 'Qu\'est-ce que le taux de réussite ?', a: 'Le taux de réussite est le pourcentage d\'entrées de test dont la sortie respecte les critères définis. Il estime à quelle fréquence des entrées similaires échoueraient en production et constitue en général la métrique la plus utile pour les sorties structurées.' },
            { q: 'Quand utiliser BLEU ?', a: 'BLEU convient pour traduction et résumé où la sortie doit correspondre à une référence. Il est trompeur pour JSON, instructions et créatif car il mesure le chevauchement de mots, pas la correction sémantique. Un prompt correct avec formulation différente peut obtenir un score faible malgré la fonctionnalité.' },
            { q: 'Qu\'est-ce que LLM-as-Judge ?', a: 'LLM-as-Judge confie à un modèle performant, comme GPT-6.2 Sol ou Claude Opus 5.5, la notation de sorties selon une rubrique, à grande échelle. Il couvre des aspects que les contrôles binaires manquent. Le principal risque est le biais, par exemple une préférence pour son propre style : comparez un échantillon avec des notes humaines.' },
            { q: 'Comment détecter une régression ?', a: 'Suivez la métrique primaire par version et alertez si elle baisse de plus de 5 points. Flux : enregistrer avant, faire le changement, relancer les tests, comparer. Plus de 5 points bloque, plus de 10 est critique.' },
            { q: 'Quelle métrique pour JSON ?', a: 'Utilisez réussite/échec binaire. Définissez réussite comme JSON valide + champs obligatoires + valeurs autorisées. BLEU et similarité sémantique ne sont pas significatifs pour structuré.' },
            { q: 'Combiner des métriques ?', a: 'Oui — production nécessite généralement une primaire (taux pour structuré, exactitude pour classification) et une secondaire (similarité ou LLM-as-Judge) pour différents modes de panne. JSON peut avoir 100% réussite mais valeurs sémantiquement fausses. Suivez les deux indépendamment.' },
            { q: 'Évaluer la génération de code ?', a: 'Utilisez taux de réussite de test comme primaire — générez, testez unitaires, calculez le pourcentage qui passe. Plus fiable que BLEU car le code peut être fonctionnellement correct avec syntaxe différente. Complétez avec scores d\'analyse statique.' },
            { q: 'Qu\'en est-il du RGPD ?', a: 'Le RGPD n\'impose aucune métrique précise. Si les jeux de test ou les journaux contiennent des données personnelles, les obligations habituelles s\'appliquent, y compris le cas échéant une analyse d\'impact (article 35). Une évaluation en local évite l\'envoi à un fournisseur d\'API, sans rendre le traitement automatiquement conforme. Ce n\'est pas un conseil juridique.' },
            { q: 'Quels sont les points d\'attention en France ?', a: 'La CNIL publie des recommandations sur l\'IA et les données personnelles, à consulter si vos jeux de test en contiennent. Évaluez les prompts français sur des textes français et établissez une référence distincte, car les scores obtenus sur du contenu anglais ne se transposent pas.' },
            { q: 'Comment noter la qualité d\'un prompt ?', a: 'Exécutez le prompt sur un jeu de test fixe, notez chaque cas avec des contrôles par code et, si nécessaire, une rubrique de juge, puis donnez le taux de réussite ou une moyenne pondérée. Précisez le modèle, la version du prompt et le jeu de test, car le chiffre ne vaut que pour cette combinaison.' },
            { q: 'Qu\'est-ce que l\'évaluation de prompts et comment tester avec des métriques et des juges ?', a: 'Évaluer un prompt consiste à l\'exécuter sur des entrées de test et à mesurer les sorties avec des critères écrits à l\'avance. Utilisez des contrôles par code pour les règles nettes, comme un JSON valide, et un juge LLM ou un humain pour le ton et l\'utilité. Enregistrez une référence, puis relancez après chaque changement.' },
            { q: 'Que signifie prompt eval rate dans Ollama ?', a: 'C\'est une mesure de vitesse, pas de qualité. Avec l\'option --verbose, Ollama affiche prompt eval rate (vitesse de traitement des tokens d\'entrée) et eval rate (vitesse de génération des tokens de sortie), en tokens par seconde. L\'API renvoie les nombres et durées correspondants.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: 'Facteurs régionaux et obligations réglementaires',
          content: '**Aucun des textes cités ici n\'impose une métrique de prompt précise, mais des obligations de documentation et de protection des données peuvent viser vos dossiers d\'évaluation.**\n\n- **UE (AI Act) :** Les obligations de test et de documentation des systèmes à haut risque s\'appliquent à partir du 2 décembre 2027 (usages de l\'annexe III) et du 2 août 2028 (IA intégrée à des produits réglementés), à la suite de l\'omnibus numérique sur l\'IA de 2026. Le caractère à haut risque dépend de l\'usage.\n\n- **USA (SOC 2 / NIST AI RMF) :** SOC 2 ne prescrit aucune métrique de prompt et le cadre du NIST est volontaire. Des résultats versionnés peuvent étayer la gestion des changements ; l\'auditeur juge s\'ils suffisent.\n\n- **Évaluation multilingue :** Évaluez chaque langue séparément. Les scores BLEU et les seuils de similarité ne se transposent pas de façon fiable d\'une langue à l\'autre.\n\nIl s\'agit d\'informations générales et non d\'un conseil juridique.',
        },
        sources: {
          title: 'Sources',
          items: [
            '[Documentation Promptfoo ([promptfoo.dev](https://promptfoo.dev))](https://www.promptfoo.dev) — Framework open-source avec métriques intégrées incluant LLM-as-Judge',
            '[Guide d\'évaluation Braintrust ([braintrust.dev](https://braintrust.dev))](https://www.braintrust.dev) — Plateforme de production supportant taux de réussite, LLM-as-Judge et scoring personnalisé',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — Article original BLEU',
            '[DeepEval : Framework LLM Open-Source ([github.com/confident-ai/deepeval](https://github.com/confident-ai/deepeval))](https://github.com/confident-ai/deepeval) — Confident AI, 2024–2025. Supporte taux de réussite, détection hallucinations et LLM-as-Judge avec intégration CI/CD.',
            '[The Prompt Report: A Systematic Survey of Prompting Techniques (arXiv:2406.06608)](https://arxiv.org/abs/2406.06608) — Schulhoff et al., 2024. Survol complet incluant méthodologie et sélection de métrique.',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — Biais d\'autopréférence des juges LLM',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — Notation par embeddings',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — Tarifs des embeddings',
            '[Ollama API : Usage](https://docs.ollama.com/api/usage) — Nombres de tokens et durées derrière les taux',
            '[White & Case : EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — Nouvelles échéances de l\'AI Act',
          ],
        },
      },
    },
    ja: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-ja.webp',
      title: 'プロンプト評価指標：合格率・BLEUスコア・LLM-as-Judgeの選び方',
      seoTitle: 'プロンプト評価メトリクス：Pass Rate・BLEU・LLM-as-Judge（2026年）',
      metaDescription: '出力タイプ別のプロンプト評価メトリクス：JSONにはPass Rate、翻訳にはBLEU、言い換えにはSemantic Similarity、自由文にはLLM-as-Judge。',
      ogDescription: '出力タイプに合ったプロンプト評価メトリクスを選択。Pass Rate、BLEU、Semantic Similarity、LLM-as-Judgeを比較し、リグレッション検出ワークフローも解説。',
      twitterDescription: 'Pass Rate、BLEU、LLM-as-Judge — 出力タイプ別にプロンプト評価メトリクスを選ぶフレームワーク。リグレッション検出付き。',
      intro: 'プロンプトに間違った評価指標を選ぶと、本番環境の真の問題を隠す誤解を招く結果が生じます。BLEUスコアはJSON出力には意味がありません。二値判定は微妙な生成品質についてなにも説明しません。適切な指標はプロンプトが何を生成するかに完全に依存します。',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '10分で読める',
      educationalLevel: 'Intermediate',
      audience: '本番環境でLLMsを導入している開発者およびチーム',
      primaryTerm: 'プロンプト評価指標',
      aboutTopics: ['合格率', 'BLEUスコア', 'LLM-as-Judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**プロンプト評価指標は、プロンプトが意図した出力を確実に生成するかを測定する定量的シグナルです。** 正しい指標はあなたの出力タイプに依存します：構造化データには合格率、翻訳にはBLEU、言い換えには意味的類似度、微妙な自由記述生成にはLLM-as-Judgeです。',
      quickFacts: [
        '合格率90%はテストケース10件に1件の失敗を意味する',
        'BLEUは2002年に機械翻訳の指標として発表された',
        '意味的類似度の閾値は自分でラベル付けした例から決める',
        'LLM judgeは全出力を人が読まなくても大量のテストを採点できる',
        '合格率の5ポイント低下はアラートの実用的な初期値',
        '同じテストセットでもモデルによってスコアが変わることがある',
      ],
      toc: [
        { label: '重要ポイント', anchor: '#key-takeaways' },
        { label: 'プロンプト評価指標とは何か？', anchor: '#definition' },
        { label: '出力タイプ別：指標の選び方', anchor: '#metric-types' },
        { label: 'プロンプトの採点方法', anchor: '#prompt-score' },
        { label: '合格率：基本の指標', anchor: '#pass-rate' },
        { label: 'BLEUスコアの使いどころ', anchor: '#bleu' },
        { label: '意味的類似度スコアリング', anchor: '#semantic-similarity' },
        { label: 'LLM-as-Judgeによる評価', anchor: '#llm-as-judge' },
        { label: 'メトリクス回帰の検出', anchor: '#regression-metrics' },
        { label: 'はじめ方', anchor: '#how-to-start' },
        { label: 'よくある間違い', anchor: '#common-mistakes' },
        { label: '地域別の規制要件', anchor: '#regional-considerations' },
        { label: 'よくある質問', anchor: '#faq' },
        { label: '参考文献', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: '重要ポイント',
          items: [
            '合格率は、構造化出力を持つ本番プロンプトでは通常もっとも実用的な指標です',
            'BLEUスコアはn-gram重複を測定し、翻訳・要約タスクでのみ意味があります',
            '意味的類似度は言い換えと言い直しタスクでは通常BLEUを上回ります',
            'LLM-as-Judgeは高性能なモデルを使い、ルーブリックに沿って微妙な自由記述を採点します',
            'プロンプトバージョンごとに合格率を追跡し、5ポイント超の低下でアラートを出します',
            '単一の指標がすべての出力タイプを網羅しません。出力形式に基づいて選択します',
          ],
        },
        definition: {
          id: 'definition',
          title: 'プロンプト評価指標とは何か？',
          content: '**プロンプト評価指標は、プロンプトが重要な入力全体にわたって意図した出力を確実に生成するかを示す定量的シグナルです。** 指標がなければプロンプト評価は主観的になります。異なる例に対して同じプロンプトを検討する2人のエンジニアは異なる結論に達します。\n\n正しい指標はプロンプトが何を生成すべきかに依存します。JSON抽出プロンプトは創作文プロンプトとは異なる指標が必要です。正しい指標をタスク用に選ぶと、[プロンプト品質を体系的に評価できます](/ja/prompt-engineering/how-to-evaluate-prompt-quality)。間違った指標を選ぶと、本当の本番環境品質について何も言わない誤解を招くスコアが生じます。',
          snippets: [
            { type: 'in-one-sentence', text: 'プロンプト評価指標は、プロンプトが代表的なテストセット全体にわたって意図した出力を確実に生成するかを測定する定量的シグナルです。' },
            { type: 'in-plain-terms', text: 'AIのユニットテストだと考えてください。「正しい」の定義を決め、20件以上の例でプロンプトを実行して合格率を測ります。20件で95%なら、失敗は1件です。' }
          ],
          callouts: [
            { type: 'tip', label: 'プロのコツ', text: '複雑な指標を追加する前に合格率から始めてください。正誤二値は通常、1–5スケールより実用的です。' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: '出力タイプ別：適切なメトリクスの選び方',
          content: '**出力タイプが有効な指標を決定します。JSON上でBLEUを適用するか、創作生成で合格/不合格を適用すると、意味がないスコアが生じます。**',
          columns: ['出力タイプ', '推奨メトリクス', '理由'],
          rows: [
            { '出力タイプ': 'JSON / 構造化データ', '推奨メトリクス': '二値合格/不合格', '理由': '有効+正確か否か。部分点なし。' },
            { '出力タイプ': '分類', '推奨メトリクス': '正確度（二値）', '理由': '入力ごとに1つの正しいラベル。' },
            { '出力タイプ': '翻訳 / 要約', '推奨メトリクス': 'BLEUまたはROUGE', '理由': '参照テキスト比較用に利用可能。' },
            { '出力タイプ': '言い換え / 言い直し', '推奨メトリクス': '意味的類似度', '理由': '意味保存、言葉そのままではない。' },
            { '出力タイプ': '自由記述 / 創作', '推奨メトリクス': 'LLM-as-Judge', '理由': '微妙なルーブリック必要、参照テキストなし。' },
            { '出力タイプ': 'コード生成', '推奨メトリクス': 'テスト合格率', '理由': '生成コードに対してユニットテストを実行。' },
          ],
          callouts: [
            { type: 'insight', label: '重要ポイント', text: '出力タイプが選択を駆動します。よくある誤りは非翻訳タスクにBLEUを適用することです—単語重複を測定し、形式遵守ではなく。' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: 'プロンプトの品質はどう採点するのか？',
          content: '**プロンプトのスコアとは、固定したテストセットで合格したケースの割合、またはそうした複数の値の加重平均です。** 文章そのものの良し悪しではなく、特定のモデルとその入力でプロンプトがどう振る舞うかを表します。\n\n各チェックを0～1で採点し、失敗の損失の大きさに応じて重みを付けて合計します。重みの例：形式0.95 × 0.5 + 正確性0.80 × 0.3 + トーン0.90 × 0.2 = 0.895で、100点満点で約90点です。\n\n必須条件は平均に含めないでください。不正なJSONや機密情報の漏えいは、他の点数にかかわらず不合格にします。',
          columns: ['採点項目', '確認する内容', '採点方法'],
          rows: [
            { '採点項目': '形式', '確認する内容': '有効なJSON、必須項目、文字数の上限', '採点方法': 'コードで合否判定' },
            { '採点項目': '正確性', '確認する内容': '期待するラベルや値と一致するか', '採点方法': 'ラベル付きテストセットと比較' },
            { '採点項目': '根拠性', '確認する内容': '主張が与えた文脈で裏付けられるか', '採点方法': '文脈を読めるLLM judge' },
            { '採点項目': '関連性', '確認する内容': '実際の依頼に答えているか', '採点方法': 'LLM judgeまたは人の確認' },
            { '採点項目': '一貫性', '確認する内容': '同じ入力で同じ結果になるか', '採点方法': '各ケースを複数回実行' },
          ],
          callouts: [
            { type: 'tip', label: 'ヒント', text: 'スコアには必ずモデル、プロンプトのバージョン、テストセットを添えてください。この3つがないと他のスコアと比較できません。' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: '合格率とは？なぜ役に立つのか？',
          content: '**合格率は、定義された成功基準を満たすテスト入力の割合です。通常もっとも実用的な指標です。似た入力の本番での失敗率の目安になるからです。** 92%の合格率はテストケースの8%が失敗したことを意味します。本番で同程度の割合になると見込めるのは、テストセットが実際の入力に似ている場合だけです。\n\n合格率 = 合格出力 / テストケース総数\n\n構造化出力の場合、テスト前に「合格」を正確に定義してください：有効なJSON、必須フィールド存在、列挙値内の値、指定限度以下の長さ。分類の場合、「合格」は正しいラベルが返されたことを意味します。\n\nプロンプトバージョンごとに合格率を追跡します。5ポイント以上の低下は回帰です。10ポイント以上の低下は本番デプロイをブロックすべきです。[プロンプトライブラリを構築する](/ja/prompt-engineering/build-a-prompt-library)場合、各プロンプトのベースライン合格率を確立して回帰を検出してください。',
          callouts: [
            { type: 'warning', label: '警告', text: '合格率90%はテストケース10件に1件が失敗したという意味です。ダッシュボードの見栄えではなく、本番で失敗した場合の損失に応じて回帰の閾値を決めてください。' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'BLEUスコアの使いどころ',
          content: '**BLEU（Bilingual Evaluation Understudy）はモデル出力と参照テキスト間のn-gram重複を測定します。** 機械翻訳の標準指標で、出力が参照と密接に一致すべきあらゆるタスクに適切です。\n\nBLEUが誤解を招く場合 ：\n\n- **JSONまたは構造化出力：** BLEUはフォーマットトークンを評点し、意味的正確性ではなく\n- **命令遵守：** すべての命令に従うが異なるフレーズを使うプロンプトはBLEUで低スコアになる\n- **創作生成：** BLEUは品質が高いときでも辞書の多様性にペナルティを与える\n\nBLEUが適切な場合：参照が存在する翻訳タスク、人間が書いた要約との比較、予想される逐語的回答を含むQA抽出。',
          callouts: [
            { type: 'note', label: '知っていましたか？', text: 'BLEUは2002年に機械翻訳用に設計されました。オープンエンド生成に対して既知の制限がありますが、MTベンチマークの標準です。' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: '意味的類似度スコアリングとは？',
          content: '**意味的類似度は、埋め込みのコサイン類似度を計算することで、2つのテキストの意味がどの程度近いかを測定します。** 言葉の選択ではなく意味を捉えるため、言い換え・言い直しタスクでは通常BLEUを上回ります。\n\nどこでも通用する合格ラインはありません。値は埋め込みモデルと文章の種類に左右されるため、許容・不許容のラベルを付けた例から閾値を決めてください。BERTScoreは文脈を考慮したトークン埋め込みを比較する関連手法です。\n\n制限事項：意味的類似度は事実正確性をチェックしません、形式違反を検出しません、期待する回答に意味的に類似したハルシネーション内容を高く評点する可能性があります。',
          callouts: [
            { type: 'tip', label: 'プロのコツ', text: '2026年12月13日時点のOpenAIの公開価格は、入力100万トークンあたりtext-embedding-3-smallが$0.02、text-embedding-3-largeが$0.13です。コードにはコード向け埋め込みモデルも試してください。' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'LLM-as-Judgeによる評価',
          content: '**LLM-as-JudgeはGPT-6.2 SolやClaude Opus 5.5などの高性能モデルを使用してルーブリックに基づいて出力を評点します。** これにより評価が数千のテストケースに拡張可能になり、人間の審査なしで、二値指標では捉えられない品質次元を扱います。一貫性、トーン、完全性、事実的正確性。\n\nJudgeアプローチには以下が必要です ：\n\n1. 詳細なルーブリック（次元ごとに評点基準）\n2. 構造化出力形式（例：スコア + 正当性を含むJSON）\n3. [複数モデル間でプロンプトをテストする](/ja/prompt-engineering/how-to-test-prompts-across-models)場合、あなたの特定タスクに対してJudgeを人間の判定と校正します\n\njudgeを信頼する前に、同じ出力の一部を人が採点し、判定がどの程度一致するかを確認してください。',
          columns: ['評価軸', 'メリット', 'デメリット'],
          rows: [
            { '評価軸': '拡張性', 'メリット': '大量のケースを手作業なしで採点', 'デメリット': 'API費用はボリュームで増加' },
            { '評価軸': '微妙性', 'メリット': '複雑なルーブリックを扱う', 'デメリット': '自身の出力スタイルへのモデルバイアス' },
            { '評価軸': '一貫性', 'メリット': '全ケースに同じルーブリックを適用', 'デメリット': 'Judge プロンプト表現に敏感' },
            { '評価軸': 'コスト', 'メリット': '大規模では通常、人間審査より安い', 'デメリット': '小テストセットには高い' },
          ],
          promptExamples: [
            {
              badLabel: '曖昧なルーブリック',
              bad: 'この出力の品質を1から5のスケールで評価します。',
              goodLabel: '明示的な多次元ルーブリック',
              good: 'この出力を3つの次元（各1–3）で評価してください：（1）事実的正確性—参照事実と一致しているか？（2）完全性—すべての必須フィールドに対応しているか？（3）トーン—適切に専門的か？JSON返す：{"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: '警告', text: 'LLM-as-Judgeには自己バイアスがあります。モデルは自身のスタイルに似た出力をより高く評点します。出力生成モデルと異なるモデルをJudgeとして使用してください。' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: 'メトリクスの回帰をどのように検出するか？',
          content: '**プロンプトバージョンごとに主要指標を追跡し、確立されたベースラインから5ポイント以上低下したらアラートを出します。** プロンプト変更、モデル更新、温度調整のたびに変更前後で同じテストセットを実行します。\n\n[プロンプト監査と回帰リスク](/ja/prompt-engineering/prompt-audit-and-regression-risk)検出を実装するとき、このワークフローに従ってください ：\n\n1. 現在の指標スコアをベースラインとして記録（例：合格率 = 91%）\n2. プロンプト変更を実施\n3. 完全なテストセットを再実行\n4. 新しいスコアをベースラインと比較\n5. 低下 > 5ポイント：ブロック、調査、修正\n\nCI/CDで自動回帰検出するために、[Promptfoo](https://www.promptfoo.dev)などのツールはGitHub Actionsと統合し、合格率が閾値を下回ったときPRを失敗させます。\n\nプロンプトの性能を時系列で測るには、実行ごとにスコア、プロンプトのバージョン、モデルのバージョン、日付を保存します。プロンプトを変えなくてもモデル更新で結果が変わることがあるため、同じテストセットを定期的にも実行してください。',
          callouts: [
            { type: 'practice', label: 'ベストプラクティス', text: 'PromptfooをGitHub Actionsと統合して、合格率が閾値を下回ったときPRを自動的に失敗させてください。これはプロンプト回帰が本番環境に到達するのを防ぐのに役立ちます。' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'プロンプト評価指標の始め方',
          numberedItems: [
            'プロンプト出力タイプを特定：構造化データ、分類、翻訳/要約、言い換え、自由記述、またはコード。',
            '適切な指標を選択：構造化には合格/不合格、翻訳/要約にはBLEU、言い換えには意味的類似度、自由記述にはLLM-as-Judge、コードにはテスト合格率。',
            '20以上の入力と期待される出力またはテスト前に書かれた成功基準を含むテストセットを構築します。',
            'テストセットを実行し、ベースライン指標スコアを記録します。',
            '回帰アラート閾値を設定：合格率が5ポイント以上低下したらアラート。',
            'PromptfooまたはBraintrustを使用して毎回のプロンプト変更で指標を自動実行。',
          ],
          callouts: [
            { type: 'insight', label: '重要ポイント', text: 'プロンプト後ではなく、前にテストセットを構築してください。事後定義のテストケースは現在のプロンプトと一致する傾向があります。本来の入力分布ではなく。' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'よくある間違いと対策',
          items: [
            '**間違い：JSONまたは命令遵守にBLEUを使用。** 修正：BLEUはn-gram重複を測定し、形式遵守や命令遵守ではなく。構造化出力には二値合格/不合格を使用。',
            '**間違い：曖昧なルーブリックでLLM-as-Judge。** 修正：Judgeプロンプトは各スコアレベルを明示的に定義する必要があります。「品質を1–5で評価」は一貫性のないスコアと診断価値なしを生じます。',
            '**間違い：最初の変更前にベースラインなし。** 修正：変更前に指標値を記録してください。ベースラインなしに回帰を検出できません。',
            '**間違い：単一指標のみを測定。** 修正：本番プロンプトは通常、主要指標（合格率または正確度）と副次指標（意味的類似度またはLLM-as-Judge）を必要とし、異なる障害モードを捉えます。',
          ],
        },
        relatedReading: {
          title: '関連資料',
          items: [
            '[プロンプト品質を評価する方法](/ja/prompt-engineering/how-to-evaluate-prompt-quality) — 3成分フレームワーク：正確度、一貫性、命令遵守率',
            '[複数モデル間でプロンプトをテストする](/ja/prompt-engineering/how-to-test-prompts-across-models) — GPT、Claude、Geminiで同じテストセットを実行',
            '[プロンプト監査と回帰リスク](/ja/prompt-engineering/prompt-audit-and-regression-risk) — 自動回帰スイートとCI/CDゲート',
            '[Braintrust vs Prompthub vs Vellum](/ja/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — チーム向け評価プラットフォーム比較',
            '[最高のプロンプトテスト・評価ツール2026](/ja/prompt-engineering/best-prompt-testing-evaluation-tools) — 体系的プロンプトQA用ツールランキング',
            '[プロンプトライブラリを構築する](/ja/prompt-engineering/build-a-prompt-library) — 評価ベースラインとともにプロンプトをバージョニング・整理',
          ],
        },
        faq: {
          id: 'faq',
          title: 'よくある質問',
          faqs: [
            { q: 'プロンプト評価指標とは何ですか？', a: 'プロンプトが意図した出力を確実に生成するかを測定する定量的シグナルです。重要な指標：合格率（正誤）、BLEUスコア（翻訳・要約用n-gram）、意味的類似度（言い換え用埋め込みコサイン）、LLM-as-Judge（フリーテキスト用モデル評点）。出力タイプに間違った指標を選ぶと誤解を招くスコアになります。' },
            { q: 'プロンプト評価における合格率とは何ですか？', a: '合格率は、定義した成功基準を満たしたテスト入力の割合です。似た入力が本番で失敗する頻度の目安になり、構造化出力のプロンプトでは通常もっとも使いやすい指標です。' },
            { q: 'プロンプトにBLEUスコアをいつ使うべきですか？', a: '翻訳・要約で参照テキストと出力が密接に一致すべき場合に使います。JSON、命令遵守、創作には誤解を招きます。n-gram単語重複を測定し、形式遵守や意味的正確性ではないからです。例：正しい構造を返すが異なるフレーズのJSON抽出プロンプトは、機能的に正確でもBLEUが低くなることがあります。' },
            { q: 'LLM-as-Judge評価とは何ですか？', a: 'LLM-as-Judgeは、GPT-6.2 SolやClaude Opus 5.5のような高性能モデルにルーブリックで出力を大量に採点させる方法です。二値チェックでは見えない品質を扱えます。主なリスクは自分の文体を好むなどの偏りなので、一部を人の採点と比較してください。' },
            { q: 'プロンプト指標の回帰をどのように検出しますか？', a: 'バージョンごとに主要指標を追跡し、ベースラインから5ポイント以上低下でアラート。フロー：変更前に記録、変更実施、テスト再実行、ベースラインと比較。5ポイント超は展開をブロック、10ポイント超は調査が必要な重大回帰です。' },
            { q: 'JSON出力プロンプトにはどの指標を使うべきですか？', a: '二値合格/不合格を使用。合格を以下のように定義：有効なJSON + 必須フィールド + 値は許可範囲。BLEUと意味的類似度は構造化出力には意味がありません。' },
            { q: '複数のプロンプト評価指標を組み合わせられますか？', a: 'はい—本番プロンプトは主要指標（構造化には合格率、分類には正確度）と副次指標（意味的類似度またはLLM-as-Judge）が必要です。JSON抽出は合格率100%でも意味的に誤った値を生じ、副次検査だけで検出。両方を独立追跡し、どちらかが閾値を下回ったらアラート。' },
            { q: 'コード生成プロンプトの品質をどのように評価しますか？', a: 'テスト合格率を主要指標として使用—コード生成、ユニットテスト実行、合格率計算。BLEUや意味的類似度より信頼性が高い。コードは完全に異なる構文でも機能的に正確になる可能性があるため。静的解析スコア（リント、セキュリティ検出）で補足。' },
            { q: 'プロンプト評価指標を使用する際、個人情報の取り扱いについて注意すべきことはありますか？', a: 'テストセットやログに個人情報が含まれる場合は、個人情報保護法に基づく利用目的や第三者提供の確認が必要です。ローカルで評価すればAPI事業者への送信は避けられますが、それだけで法令を満たすわけではありません。法的助言ではないため、必要に応じて専門家に確認してください。' },
            { q: 'アジア太平洋地域でのプロンプト評価における注意点は何ですか？', a: '国や業種、データの種類ごとに越境移転の規則が異なります。評価ログを国外のクラウドに送る前に適用される規則を確認し、必要ならデータの匿名化やローカル評価を検討してください。' },
            { q: 'プロンプトの品質はどのように採点しますか？', a: '固定したテストセットでプロンプトを実行し、コードによる確認と必要に応じたjudgeのルーブリックで各ケースを採点して、合格率か加重平均を示します。数値はその組み合わせにしか当てはまらないため、モデル、プロンプトのバージョン、テストセットも併記します。' },
            { q: 'プロンプト評価とは何で、指標とjudgeでどうテストしますか？', a: 'プロンプト評価とは、テスト入力でプロンプトを実行し、事前に決めた基準で出力を測ることです。有効なJSONのような明確な規則はコードで、トーンや有用性はLLM judgeか人が確認します。ベースラインを記録し、変更のたびに再実行してください。' },
            { q: 'Ollamaのprompt eval rateとは何ですか？', a: '品質ではなく速度の値です。--verboseを付けると、Ollamaはprompt eval rate（入力トークンの処理速度）とeval rate（出力トークンの生成速度）をトークン毎秒で表示します。APIはその元になる件数と所要時間を返します。' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: '地域別の規制要件とプロンプト評価',
          content: '**ここで挙げる規制はいずれも特定のプロンプト指標を指定していませんが、評価記録には文書化や個人データ保護の義務が関わることがあります。**\n\n- **日本：** 総務省と経済産業省の「AI事業者ガイドライン」は法的拘束力のない指針です。テストデータに個人情報が含まれる場合は個人情報保護法に従い、外国の事業者への提供にも注意してください。\n\n- **EU AI Act：** 高リスクAIのテストと文書化の義務は、2026年のAIに関するデジタル・オムニバスにより、附属書IIIの用途は2027年12月2日、規制対象製品に組み込まれるAIは2028年8月2日から適用されます。高リスクかどうかは用途で決まります。\n\n- **中国：** データセキュリティ法と個人情報保護法があり、国内保存が必要かはデータの種類や事業者によって異なります。\n\n- **多言語評価：** 言語ごとに別々に評価してください。BLEUや類似度の閾値は言語間でそのまま使えません。\n\n一般的な情報であり、法的助言ではありません。',
        },
        sources: {
          id: 'sources',
          title: '参考文献',
          items: [
            '[Promptfooドキュメント（promptfoo.dev）](https://www.promptfoo.dev) — オープンソースプロンプト評価フレームワーク、LLM-as-Judge含む内蔵メトリクス',
            '[Braintrust評価ガイド（braintrust.dev）](https://www.braintrust.dev) — 本番環境評価プラットフォーム、合格率、LLM-as-Judge、カスタムスコアリング対応',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — 元のBLEU論文',
            '[DeepEval：オープンソースLLM評価フレームワーク（github.com/confident-ai/deepeval）](https://github.com/confident-ai/deepeval) — Confident AI、2024–2025。合格率、幻覚検出、LLM-as-Judgeメトリクス、CI/CD統合対応。',
            '[The Prompt Report：Prompting Techniquesの体系的調査（arXiv:2406.06608）](https://arxiv.org/abs/2406.06608) — Schulhoff et al.、2024。評価方法とメトリクス選択含む包括的調査。',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — LLM judgeの自己選好バイアス',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — 埋め込みに基づく採点',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — 埋め込みモデルの定価',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — eval rateの元になるトークン数と時間',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — AI Actの改定後の適用日',
          ],
        },
      },
    },
    zh: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-zh.webp',
      title: '提示词评估指标：通过率、BLEU与LLM-as-Judge的选择指南',
      seoTitle: 'Prompt评估指标：Pass Rate、BLEU与LLM-as-Judge（2026）',
      metaDescription: '按输出类型选择Prompt评估指标：JSON用Pass Rate，翻译用BLEU，改写用语义相似度，自由文本用LLM-as-Judge。含回归检测流程。',
      ogDescription: '按输出类型选择正确的Prompt评估指标。对比Pass Rate、BLEU、语义相似度和LLM-as-Judge，附带回归检测工作流。',
      twitterDescription: 'Pass Rate、BLEU还是LLM-as-Judge？按输出类型选对Prompt评估指标。附回归检测与告警框架。',
      intro: '为提示词选择错误的评估指标会产生误导性的结果，掩盖真实的生产故障。BLEU分数对JSON输出没有意义。二值通过/失败对微妙的生成质量无法说明任何事。正确的指标完全取决于你的提示词生成什么。',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '阅读约10分钟',
      educationalLevel: 'Intermediate',
      audience: '在生产环境中部署LLM的开发者和团队',
      primaryTerm: '提示词评估指标',
      aboutTopics: ['通过率', 'BLEU分数', 'LLM-as-Judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**提示词评估指标是定量信号，用于衡量提示词是否可靠地生成预期输出。** 正确的指标取决于你的输出类型：结构化数据用通过率、翻译用BLEU、改写用语义相似度、微妙自由文本生成用LLM-as-Judge。',
      quickFacts: [
        '通过率90%表示每10个测试用例有1个未通过',
        'BLEU于2002年作为机器翻译指标发表',
        '语义相似度阈值应根据自己标注的样例设定',
        'LLM judge无需逐条人工审阅即可为大型测试集打分',
        '通过率下降5点是实用的初始告警阈值',
        '同一测试集在不同模型上可能得到不同分数',
      ],
      toc: [
        { label: '核心要点', anchor: '#key-takeaways' },
        { label: '什么是提示词评估指标？', anchor: '#definition' },
        { label: '不同输出类型适用哪些评估指标？', anchor: '#metric-types' },
        { label: '如何给提示词打分', anchor: '#prompt-score' },
        { label: '通过率：为什么它很实用？', anchor: '#pass-rate' },
        { label: 'BLEU分数：适用场景与局限性', anchor: '#bleu' },
        { label: '语义相似度评分', anchor: '#semantic-similarity' },
        { label: 'LLM-as-Judge评估方法', anchor: '#llm-as-judge' },
        { label: '如何检测指标回归？', anchor: '#regression-metrics' },
        { label: '如何开始使用提示词评估指标', anchor: '#how-to-start' },
        { label: '常见错误与解决方案', anchor: '#common-mistakes' },
        { label: '地区合规要求与提示词评估', anchor: '#regional-considerations' },
        { label: '常见问题', anchor: '#faq' },
        { label: '参考来源', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: '核心要点',
          items: [
            '通过率通常是具有结构化输出的生产提示词最实用的指标',
            'BLEU分数测量n-gram重叠，仅对翻译和摘要任务有意义',
            '语义相似度在改写和言语改述任务中通常超过BLEU',
            'LLM-as-Judge使用强模型按评分标准评判细微的自由文本输出',
            '按提示词版本追踪通过率，在下降超过5点时发出警报',
            '没有单一指标适用所有输出类型——根据预期输出格式选择',
          ],
        },
        definition: {
          id: 'definition',
          title: '什么是提示词评估指标？',
          content: '**提示词评估指标是定量信号，告诉你提示词是否在重要的输入范围内可靠地生成预期输出。** 没有指标的提示词评估是主观的：两个工程师针对不同示例审查相同的提示词会得出不同的结论。\n\n正确的指标取决于你的提示词应该生成什么。JSON提取提示词需要不同于创意写作提示词的指标。当你为任务选择正确的指标时，可以[系统地评估提示词质量](/zh/prompt-engineering/how-to-evaluate-prompt-quality)。选择错误的指标会产生误导性的分数，这些分数对实际生产质量没有任何帮助。',
          snippets: [
            { type: 'in-one-sentence', text: '提示词评估指标是定量信号，衡量提示词在代表性测试集上是否可靠地生成预期输出。' },
            { type: 'in-plain-terms', text: '把它当作AI的单元测试：先定义什么是「正确」，在20个以上示例上运行提示词并统计通过率。20个示例得95%，说明有1个失败。' }
          ],
          callouts: [
            { type: 'tip', label: '专业建议', text: '在添加复杂指标之前从通过率开始。二值正确/错误通常比1–5标尺更有用。' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: '不同输出类型适用哪些评估指标？',
          content: '**输出类型决定了有效的指标。在JSON输出上应用BLEU或在创意生成上应用通过/失败会产生无意义的分数。**',
          columns: ['输出类型', '推荐指标', '原因'],
          rows: [
            { '输出类型': 'JSON / 结构化数据', '推荐指标': '二值通过/失败', '原因': '要么有效且正确，要么不是。无部分分数。' },
            { '输出类型': '分类', '推荐指标': '准确度（二值）', '原因': '每个输入一个正确标签。' },
            { '输出类型': '翻译 / 摘要', '推荐指标': 'BLEU或ROUGE', '原因': '参考文本可用于比较。' },
            { '输出类型': '改写 / 言语改述', '推荐指标': '语义相似度', '原因': '保留含义，而非逐词。' },
            { '输出类型': '自由文本 / 创意', '推荐指标': 'LLM-as-Judge', '原因': '需要微妙的标准，无参考文本。' },
            { '输出类型': '代码生成', '推荐指标': '测试通过率', '原因': '针对生成的代码运行单元测试。' },
          ],
          callouts: [
            { type: 'insight', label: '关键要点', text: '输出类型驱动指标选择。一个常见错误是在非翻译任务上应用BLEU——它测量单词重叠，而非格式合规性。' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: '如何给提示词的质量打分？',
          content: '**提示词得分是在固定测试集上通过的用例比例，或多个此类分值的加权平均。** 它反映的是提示词配合某个模型处理这些输入的表现，而不是文字本身写得好坏。\n\n每项检查按0到1评分，按失败代价设定权重后相加。以示例权重计算：格式0.95 × 0.5 + 正确性0.80 × 0.3 + 语气0.90 × 0.2 = 0.895，约合100分中的90分。\n\n一票否决项不要计入平均：无效的JSON或泄露机密，无论其他得分多高都应判为不通过。',
          columns: ['评分项', '检查内容', '评分方式'],
          rows: [
            { '评分项': '格式', '检查内容': 'JSON有效、必填字段、长度限制', '评分方式': '代码检查，通过或不通过' },
            { '评分项': '正确性', '检查内容': '答案与预期标签或数值一致', '评分方式': '与标注测试集对比' },
            { '评分项': '有据性', '检查内容': '论述能被所给上下文支持', '评分方式': '能看到上下文的LLM judge' },
            { '评分项': '相关性', '检查内容': '输出回应了实际请求', '评分方式': 'LLM judge或人工复核' },
            { '评分项': '一致性', '检查内容': '同样输入再次得到同样结果', '评分方式': '每个用例运行多次' },
          ],
          callouts: [
            { type: 'tip', label: '提示', text: '报告得分时请同时注明模型、提示词版本和测试集。缺少这三项，就无法与其他得分比较。' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: '通过率：为什么它很实用？',
          content: '**通过率是测试输入中满足定义的成功标准的百分比——通常也是最实用的指标，因为它可用来估计类似输入在生产中的失败率。** 92%的通过率表示你的测试用例中有8%未通过。只有当测试集接近真实输入时，才能预期生产环境中出现类似比例。\n\n通过率 = 合格输出 / 总测试用例\n\n对于结构化输出，在测试前精确定义「合格」：有效JSON、必填字段存在、值在允许的枚举内、长度在指定限制以下。对于分类，「合格」意味着返回了正确的标签。\n\n按提示词版本追踪通过率。下降超过5个百分点是回归。下降超过10个百分点应阻止生产部署。当你[构建提示词库](/zh/prompt-engineering/build-a-prompt-library)时，为每个提示词建立基准通过率以检测回归。',
          callouts: [
            { type: 'warning', label: '警告', text: '90%的通过率表示每10个测试用例有1个未通过。回归阈值应按生产环境中失败的代价来定，而不是看仪表板好不好看。' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'BLEU分数：适用场景与局限性',
          content: '**BLEU（双语评估替身）分数测量模型输出和参考文本之间的n-gram重叠。** 它是机器翻译的标准指标，适用于输出应该与参考文本紧密匹配的任何任务。\n\nBLEU误导的情况：\n\n- **JSON或结构化输出：** BLEU对格式token评分，而非语义正确性\n- **遵循指令：** 遵循所有指令但措辞不同的提示词在BLEU上得分低\n- **创意生成：** BLEU即使在质量高时也对词汇多样性罚分\n\nBLEU适当的情况：参考文本存在的翻译任务、与人类撰写的摘要比较、预期逐字答案的抽取式QA。',
          callouts: [
            { type: 'note', label: '你知道吗？', text: 'BLEU于2002年为机器翻译设计。它对开放式生成有已知的局限性，但仍是MT基准的标准。' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: '语义相似度评分',
          content: '**语义相似度通过计算两个文本的嵌入的余弦相似度来测量它们在含义上的接近程度。** 它在改写和言语改述任务中通常超过BLEU，因为它捕捉意义而非措辞选择。\n\n工作原理：使用OpenAI text-embedding-3-small或本地嵌入模型嵌入模型输出和参考，然后计算余弦相似度。没有通用的及格线：数值取决于嵌入模型和文本类型，应根据你标注为可接受或不可接受的样例来设定阈值。BERTScore是一种相关方法，比较的是带上下文的词元嵌入。\n\n局限性：语义相似度不检查事实准确性，不检测格式违规，如果幻想内容在语义上与预期答案相似，可能对其评分较高。',
          callouts: [
            { type: 'tip', label: '专业建议', text: '按OpenAI在2026年12月13日的公开价格，每百万输入token，text-embedding-3-small为$0.02，text-embedding-3-large为$0.13。处理代码时可测试专门的代码嵌入模型。' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'LLM-as-Judge评估方法',
          content: '**LLM-as-Judge使用强大的模型（通常是GPT-6.2 Sol或Claude Opus 5.5）根据标准对输出进行评分。** 这将评估扩展到数千个测试用例，无需人工审查，并处理二值指标无法捕捉的质量维度：连贯性、语气、完整性和事实准确性。\n\nJudge方法需要：\n\n1. 详细的标准（每个维度的评分标准）\n2. 结构化的输出格式（例如包含分数和理由的JSON）\n3. 当你[跨模型测试提示词](/zh/prompt-engineering/how-to-test-prompts-across-models)时，针对你的特定任务将Judge与人工判断相校准\n\n在依赖judge之前，先人工为其中一部分输出打分，看看两者的一致程度。',
          columns: ['评估维度', '优势', '局限性'],
          rows: [
            { '评估维度': '可扩展性', '优势': '大型测试集无需人工打分', '局限性': 'API成本随体积增加' },
            { '评估维度': '微妙性', '优势': '处理复杂的标准', '局限性': '模型偏向自身输出风格' },
            { '评估维度': '一致性', '优势': '每个用例使用同一评分标准', '局限性': '对Judge提示词措辞敏感' },
            { '评估维度': '成本', '优势': '大规模时通常比人工审查便宜', '局限性': '小测试集成本高' },
          ],
          promptExamples: [
            {
              badLabel: '模糊标准',
              bad: '根据1到5的范围评估此输出的质量。',
              goodLabel: '明确的多维度标准',
              good: '根据3个维度（每个1–3分）评估此输出：（1）事实准确性——是否与参考事实一致？（2）完整性——是否解决了所有必需字段？（3）语气——是否适当专业？返回JSON：{"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: '警告', text: 'LLM-as-Judge有自我偏见：模型对其自身风格相似的输出评分更高。使用不同的模型作为Judge而非生成输出的模型。' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: '如何检测指标回归？',
          content: '**按提示词版本追踪主要指标，并在其从既定基准下降超过5个百分点时发出警报。** 每次提示词变更、模型更新或温度调整前后运行相同的测试集。\n\n当你实现[提示词审计和回归风险](/zh/prompt-engineering/prompt-audit-and-regression-risk)检测时，遵循此工作流程：\n\n1. 将当前指标分数记录为基准（例如通过率 = 91%）\n2. 进行提示词变更\n3. 重新运行完整测试集\n4. 将新分数与基准进行比较\n5. 如果下降 > 5点：阻止、调查、修复\n\n对于CI/CD中的自动回归检测，[Promptfoo](https://www.promptfoo.dev)等工具与GitHub Actions集成，如果通过率下降到阈值以下可以导致PR失败。\n\n要衡量提示词随时间的表现，请在每次运行时保存得分、提示词版本、模型版本和日期。同时定期重跑同一测试集，因为即使提示词没改，供应商更新模型也可能改变结果。',
          callouts: [
            { type: 'practice', label: '最佳实践', text: '将Promptfoo与GitHub Actions集成以在通过率低于阈值时自动导致PR失败。这有助于防止提示词回归进入生产环境。' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: '如何开始使用提示词评估指标',
          numberedItems: [
            '确定提示词输出类型：结构化数据、分类、翻译/摘要、改写、自由文本或代码。',
            '选择适当的指标：结构化用通过/失败，翻译/摘要用BLEU，改写用语义相似度，自由文本用LLM-as-Judge，代码用测试通过率。',
            '构建20个以上输入的测试集，带有期望输出或在运行任何测试前写好的成功标准。',
            '运行测试集并记录基准指标分数。',
            '设置回归警报阈值：如果通过率下降5个或以上点数就发出警报。',
            '使用Promptfoo或Braintrust在每次提示词变更时自动运行指标。',
          ],
          callouts: [
            { type: 'insight', label: '关键要点', text: '在编写提示词之前（而非之后）构建测试集。事后定义的测试案例倾向于与当前提示词匹配，而非真实输入分布。' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: '常见错误与解决方案',
          items: [
            '**错误：在JSON或遵循指令上使用BLEU。** 解决方案：BLEU测量n-gram重叠，不是格式合规性或指令遵从。对结构化输出使用二值通过/失败。',
            '**错误：用模糊标准的LLM-as-Judge。** 解决方案：Judge提示词必须明确定义每个分数水平。模糊的标准如「评分质量1-5」会产生不一致的分数，没有诊断价值。',
            '**错误：首次变更前没有基准。** 解决方案：在进行任何变更前记录指标值。没有基准你无法检测回归。',
            '**错误：仅测量一个指标。** 解决方案：生产提示词通常需要主要指标（通过率或准确度）和次要指标（语义相似度或LLM-as-Judge）来捕捉不同的故障模式。',
          ],
        },
        relatedReading: {
          title: '延伸阅读',
          items: [
            '[如何评估提示词质量](/zh/prompt-engineering/how-to-evaluate-prompt-quality) — 三部分框架：准确性、一致性、指令遵从率',
            '[跨模型测试提示词](/zh/prompt-engineering/how-to-test-prompts-across-models) — 在GPT、Claude和Gemini上运行相同测试集',
            '[提示词审计和回归风险](/zh/prompt-engineering/prompt-audit-and-regression-risk) — 自动化回归套件和CI/CD门禁',
            '[Braintrust vs Prompthub vs Vellum](/zh/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — 比较团队的专用评估平台',
            '[最佳提示词测试与评估工具2026](/zh/prompt-engineering/best-prompt-testing-evaluation-tools) — 排名的系统提示词QA工具',
            '[构建提示词库](/zh/prompt-engineering/build-a-prompt-library) — 提示词版本控制和整理与其评估基准',
          ],
        },
        faq: {
          id: 'faq',
          title: '常见问题',
          faqs: [
            { q: '什么是提示词评估指标？', a: '定量信号，衡量提示词是否可靠地生成预期输出。关键指标包括通过率（正确/错误）、BLEU分数（翻译/摘要n-gram）、语义相似度（改写嵌入余弦）和LLM-as-Judge（自由文本模型评分）。为输出类型选择错误的指标会产生误导性的分数。' },
            { q: '什么是提示词评估中的通过率？', a: '通过率是测试输入中输出满足既定成功标准的百分比。它可用来估计类似输入在生产环境中失败的频率，对结构化输出提示词通常是最实用的指标。' },
            { q: '何时应该为提示词使用BLEU分数？', a: '适用于翻译和摘要，其中输出应与参考文本密切匹配。对于JSON、指令和创意来说它是误导的，因为它测量单词n-gram重叠，不是格式合规性或语义正确性。例如，返回正确结构但措辞不同的JSON提取提示词在BLEU上可能得分很低，尽管功能正确。' },
            { q: 'LLM-as-Judge评估是什么？', a: 'LLM-as-Judge让GPT-6.2 Sol或Claude Opus 5.5等强模型按评分标准大规模评判输出，能覆盖二值检查漏掉的质量维度。主要风险是偏见，例如偏爱自己的风格，因此应抽样与人工评分对照。' },
            { q: '如何检测提示词指标的回归？', a: '按版本追踪主要指标，下降超过5点时发出警报。流程：变更前记录、进行变更、重新运行测试、与基准比较。下降超过5点阻止部署，超过10点是需要调查的关键回归。' },
            { q: '我应该为JSON输出提示词使用哪种指标？', a: '使用二值通过/失败。定义为：有效JSON + 必填字段 + 值在范围内。BLEU和语义相似度对结构化输出没有意义。' },
            { q: '可以组合多个提示词评估指标吗？', a: '可以——生产需要主要指标（结构化用通过率，分类用准确度）和次要指标（语义相似度或LLM-as-Judge）来捕捉不同故障模式。JSON可能100%通过率但值语义错误，只有次要检查能检测。独立追踪两者，任一低于阈值时发出警报。' },
            { q: '如何评估代码生成提示词的质量？', a: '使用测试通过率作为主要指标——生成代码、运行单元测试、计算合格百分比。比BLEU或语义相似度更可靠，因为代码可以语法完全不同但功能正确。用静态分析得分补充。' },
            { q: '在中国使用提示词评估指标时需要注意什么合规问题？', a: '法规并未指定指标。若测试集或日志含个人信息或重要数据，需遵守《个人信息保护法》《数据安全法》等规定，是否需境内存储视数据类别和行业而定。本地评估可避免向API供应商传输数据，但不等于自动合规。本回答不构成法律意见。' },
            { q: '亚太地区的数据跨境对提示词评估有什么影响？', a: '各国和各行业对跨境传输的规定不同。把评估日志传到境外云端前，应确认适用规则，必要时先做匿名化或采用本地评估，并就受监管行业征询专业意见。' },
            { q: '如何给提示词的质量打分？', a: '在固定测试集上运行提示词，用代码检查（必要时加judge评分标准）为每个用例打分，再报告通过率或加权平均。同时注明模型、提示词版本和测试集，因为分数只适用于这一组合。' },
            { q: '什么是提示词评估，如何用指标和judge测试提示词？', a: '提示词评估是指在一组测试输入上运行提示词，并按事先写好的标准衡量输出。规则明确的部分（如JSON是否有效）用代码检查，语气和实用性交给LLM judge或人工。先记录基准，每次改动后重新运行。' },
            { q: 'Ollama中的prompt eval rate是什么意思？', a: '它是速度数值，不是质量评分。加上--verbose参数后，Ollama会以每秒token数显示prompt eval rate（处理输入token的速度）和eval rate（生成输出token的速度）。API返回对应的数量和耗时。' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: '地区合规要求与提示词评估',
          content: '**下列法规都没有指定具体的提示词指标，但评估记录可能涉及文档留存和数据保护义务。**\n\n- **中国：** 《数据安全法》和《个人信息保护法》对数据处理和跨境提供设有要求；是否必须境内存储取决于数据类别、行业和处理者身份。测试集含个人信息或重要数据时应先做合规评估。\n\n- **欧盟（AI法案）：** 根据2026年的人工智能数字综合法案，高风险系统的测试与文档义务自2027年12月2日（附件三用途）和2028年8月2日（嵌入受监管产品的AI）起适用。是否属于高风险取决于用途。\n\n- **多语言评估：** 各语言版本应分别评估。BLEU分数和相似度阈值不能可靠地跨语言套用。\n\n以上为一般信息，不构成法律意见。',
        },
        sources: {
          id: 'sources',
          title: '参考来源',
          items: [
            '[Promptfoo文档（promptfoo.dev）](https://www.promptfoo.dev) — 开源提示词评估框架，包含LLM-as-Judge内置指标',
            '[Braintrust评估指南（braintrust.dev）](https://www.braintrust.dev) — 生产评估平台，支持通过率、LLM-as-Judge和自定义评分',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — 原始BLEU论文',
            '[DeepEval：开源LLM评估框架（github.com/confident-ai/deepeval）](https://github.com/confident-ai/deepeval) — Confident AI，2024–2025。支持通过率、幻觉检测和LLM-as-Judge指标，带CI/CD集成。',
            '[The Prompt Report：Prompting Techniques的系统调查（arXiv:2406.06608）](https://arxiv.org/abs/2406.06608) — Schulhoff等人，2024。包含评估方法和指标选择的综合调查。',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — LLM judge的自我偏好偏差',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — 基于嵌入的评分',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — 嵌入模型标价',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — eval rate背后的token数量和耗时',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — AI法案修订后的适用日期',
          ],
        },
      },
    },
    ko: {
      freshness_tier: 'semi_annual',
      theme: 'Techniques',
      designSkin: 'hub',
      heroImage: '/images/prompt-evaluation-metrics-overview-hero-ko.webp',
      title: 'Prompt 평가 지표: 무엇을 측정하고 어떻게 합니까',
      seoTitle: 'Prompt 평가 지표: Pass Rate, BLEU, LLM-as-Judge (2026)',
      metaDescription: '출력 유형별 prompt 평가 지표 선택: JSON은 pass rate, 번역은 BLEU, 의역은 시맨틱 유사성, 자유 텍스트는 LLM-as-judge.',
      ogDescription: '출력 유형별 올바른 prompt 평가 지표 선택. Pass rate, BLEU, 시맨틱 유사성, LLM-as-judge 비교 — 회귀 감지 워크플로우 포함.',
      twitterDescription: 'Pass rate, BLEU, 시맨틱 유사성, 아니면 LLM-as-judge? 출력 유형별 올바른 prompt 평가 지표를 선택하십시오. 회귀 알림을 포함한 프레임워크.',
      intro: 'Prompt에 잘못된 평가 지표를 선택하면 실제 프로덕션 실패를 숨기는 오해의 소지가 있는 결과가 나옵니다. BLEU 점수는 JSON 출력에 의미가 없습니다. 이진 pass/fail은 미묘한 생성 품질에 대해 아무것도 말하지 않습니다. 작동하는 지표는 prompt가 무엇을 생성하느냐에 전적으로 달려 있습니다.',
      publishDate: '2026-04-10',
      dateModified: '2026-12-13',
      readTime: '10분 분량',
      educationalLevel: 'Intermediate',
      audience: '프로덕션에서 LLM을 배포하는 개발자 및 팀',
      primaryTerm: 'prompt 평가 지표',
      aboutTopics: ['pass rate', 'BLEU 점수', 'LLM-as-judge'],
      next_refresh_due: '2027-04-01',
      leadAnswerBlock: '**Prompt 평가 지표는 prompt가 의도한 출력을 안정적으로 생성하는지 측정하는 정량적 신호입니다.** 올바른 지표는 출력 유형에 따라 달라집니다: 구조화된 데이터에는 pass rate, 번역에는 BLEU, 의역 작업에는 시맨틱 유사성, 미묘한 자유 텍스트 생성에는 LLM-as-judge.',
      quickFacts: [
        'Pass rate 90%는 테스트 케이스 10건 중 1건 실패를 뜻합니다',
        'BLEU는 2002년 기계 번역 지표로 발표되었습니다',
        '시맨틱 유사성 임계값은 직접 라벨링한 예시로 정하십시오',
        'LLM judge는 모든 출력을 사람이 읽지 않아도 대규모 테스트를 채점할 수 있습니다',
        'Pass rate 5포인트 하락은 실용적인 초기 경보 기준입니다',
        '같은 테스트 세트라도 모델에 따라 점수가 달라질 수 있습니다',
      ],
      toc: [
        { label: '핵심 요약', anchor: '#key-takeaways' },
        { label: 'Prompt 평가 지표란 무엇입니까?', anchor: '#definition' },
        { label: '출력 유형별 지표', anchor: '#metric-types' },
        { label: 'Prompt 점수 매기기', anchor: '#prompt-score' },
        { label: 'Pass Rate: 핵심 지표', anchor: '#pass-rate' },
        { label: 'BLEU 점수: 언제 사용합니까', anchor: '#bleu' },
        { label: '시맨틱 유사성 점수', anchor: '#semantic-similarity' },
        { label: 'LLM-as-Judge 평가', anchor: '#llm-as-judge' },
        { label: '지표 회귀 감지 방법', anchor: '#regression-metrics' },
        { label: '시작하는 방법', anchor: '#how-to-start' },
        { label: '일반적인 실수', anchor: '#common-mistakes' },
        { label: '지역별 고려사항', anchor: '#regional-considerations' },
        { label: 'FAQ', anchor: '#faq' },
        { label: '출처', anchor: '#sources' },
      ],
      sections: {
        tldr: {
          isTldr: true,
          title: '핵심 요약',
          items: [
            'Pass rate(올바른 출력 / 총계)는 구조화된 출력이 있는 프로덕션 prompt에 대체로 가장 실행 가능한 지표입니다',
            'BLEU 점수는 n-그램 겹침을 측정하며 번역 및 요약 작업에만 의미가 있습니다',
            '시맨틱 유사성(임베딩의 코사인 유사성)은 의역 및 재작성 작업에서 대체로 BLEU를 능가합니다',
            'LLM-as-judge는 강력한 모델을 사용해 루브릭에 따라 미묘한 자유 텍스트 출력을 점수화합니다',
            'Prompt 버전별 pass rate를 추적하고 5포인트 이상 하락 시 경보를 울리십시오',
            '모든 출력 유형을 커버하는 단일 지표는 없습니다 — prompt의 의도한 출력 형식에 따라 선택하십시오',
          ],
        },
        definition: {
          id: 'definition',
          title: 'Prompt 평가 지표란 무엇입니까?',
          content: '**Prompt 평가 지표는 prompt가 중요한 입력에 걸쳐 의도한 출력을 안정적으로 생성하는지 알려주는 정량적 신호입니다.** 지표 없이는 prompt 평가가 주관적입니다. 올바른 지표는 prompt가 무엇을 생성해야 하는지에 달려 있습니다. 작업에 올바른 지표를 선택하면 체계적으로 [prompt 품질을 평가](/ko/prompt-engineering/how-to-evaluate-prompt-quality)할 수 있습니다.',
          snippets: [
            { type: 'in-one-sentence', text: 'Prompt 평가 지표는 prompt가 대표적인 테스트 세트에서 의도한 출력을 안정적으로 생성하는지 측정하는 정량적 신호입니다.' },
            { type: 'in-plain-terms', text: 'AI를 위한 단위 테스트라고 생각하십시오. "올바름"을 정의하고 20개 이상의 예시에 prompt를 실행해 pass rate를 측정합니다. 20개 중 95%라면 1개가 실패한 것입니다.' }
          ],
          callouts: [
            { type: 'tip', label: '프로 팁', text: '복잡한 지표를 추가하기 전에 pass rate로 시작하십시오. 이진 정확/부정확이 1-5 루브릭보다 더 실행 가능한 경우가 많습니다.' }
          ],
        },
        metricTypes: {
          id: 'metric-types',
          title: '구조화된 출력 vs 자유 텍스트 vs 코드에 어떤 지표가 적용됩니까?',
          content: '**출력 유형이 어떤 지표가 유효한지 결정합니다. JSON 출력에 BLEU를 사용하거나 창의적 생성 작업에 pass/fail을 사용하면 의미 없는 점수가 나옵니다.**',
          columns: ['출력 유형', '권장 지표', '이유'],
          rows: [
            { '출력 유형': 'JSON / 구조화된 데이터', '권장 지표': '이진 pass/fail', '이유': '유효하고 올바르거나 그렇지 않거나. 부분 점수 없음.' },
            { '출력 유형': '분류', '권장 지표': '정확도 (이진)', '이유': '입력당 하나의 올바른 레이블.' },
            { '출력 유형': '번역 / 요약', '권장 지표': 'BLEU 또는 ROUGE', '이유': '비교를 위한 참조 텍스트가 있음.' },
            { '출력 유형': '의역 / 재작성', '권장 지표': '시맨틱 유사성', '이유': '의미 보존, 단어별 일치 아님.' },
            { '출력 유형': '자유 텍스트 / 창의적', '권장 지표': 'LLM-as-judge', '이유': '미묘한 루브릭 필요, 참조 텍스트 없음.' },
            { '출력 유형': '코드 생성', '권장 지표': '테스트 pass rate', '이유': '생성된 코드에 단위 테스트를 실행함.' },
          ],
          callouts: [
            { type: 'insight', label: '핵심 포인트', text: '출력 유형이 지표 선택을 결정합니다. 흔한 실수는 번역이 아닌 작업에 BLEU를 적용하는 것입니다 — 단어 겹침을 측정하며 형식 준수가 아닙니다.' }
          ],
        },
        promptScore: {
          id: 'prompt-score',
          title: 'Prompt 품질은 어떻게 점수화합니까?',
          content: '**Prompt 점수는 고정된 테스트 세트에서 통과한 케이스의 비율, 또는 이러한 여러 값의 가중 평균입니다.** 문장 자체의 품질이 아니라 특정 모델이 해당 입력을 처리할 때 prompt가 보이는 성능을 나타냅니다.\n\n각 검사를 0에서 1로 채점하고 실패 비용에 따라 가중치를 준 뒤 합산합니다. 예시 가중치로 계산하면 형식 0.95 × 0.5 + 정확성 0.80 × 0.3 + 톤 0.90 × 0.2 = 0.895이며, 100점 만점에 약 90점입니다.\n\n필수 조건은 평균에서 제외하십시오. 잘못된 JSON이나 비밀 정보 유출은 다른 점수와 관계없이 불합격 처리해야 합니다.',
          columns: ['점수 항목', '확인 내용', '채점 방법'],
          rows: [
            { '점수 항목': '형식', '확인 내용': '유효한 JSON, 필수 필드, 길이 제한', '채점 방법': '코드 검사, 통과 또는 실패' },
            { '점수 항목': '정확성', '확인 내용': '답이 기대 라벨이나 값과 일치', '채점 방법': '라벨이 있는 테스트 세트와 비교' },
            { '점수 항목': '근거성', '확인 내용': '주장이 제공된 문맥으로 뒷받침됨', '채점 방법': '문맥을 보는 LLM judge' },
            { '점수 항목': '관련성', '확인 내용': '출력이 실제 요청에 답함', '채점 방법': 'LLM judge 또는 사람의 검토' },
            { '점수 항목': '일관성', '확인 내용': '같은 입력에 같은 결과가 다시 나옴', '채점 방법': '각 케이스를 여러 번 실행' },
          ],
          callouts: [
            { type: 'tip', label: '팁', text: '점수에는 항상 모델, prompt 버전, 테스트 세트를 함께 적으십시오. 이 세 가지가 없으면 다른 점수와 비교할 수 없습니다.' }
          ],
        },
        passRate: {
          id: 'pass-rate',
          title: 'Pass rate란 무엇이며 왜 유용합니까?',
          content: '**Pass rate는 prompt 출력이 정의된 성공 기준을 충족하는 테스트 입력의 비율입니다 — 비슷한 입력의 프로덕션 실패율을 추정할 수 있기 때문에 대체로 가장 실행 가능한 지표입니다.** Pass rate 92%는 테스트 케이스의 8%가 실패했다는 뜻입니다. 테스트 세트가 실제 입력과 비슷할 때에만 프로덕션에서도 비슷한 비율을 예상할 수 있습니다.\n\nPass rate = 통과한 출력 / 총 테스트 케이스\n\n구조화된 출력의 경우, 테스트를 실행하기 전에 "통과"를 정확하게 정의하십시오: 유효한 JSON, 필수 필드 존재, 허용된 열거형 내의 값, 지정된 한도 미만의 길이.\n\nPrompt 버전별 pass rate를 추적하십시오. 5포인트 이상 하락은 회귀입니다. 10포인트 이상 하락은 프로덕션 배포를 차단해야 합니다. 함께 보기: [프롬프트 라이브러리 구축 방법](/ko/prompt-engineering/build-a-prompt-library).',
          callouts: [
            { type: 'warning', label: '경고', text: 'Pass rate 90%는 테스트 케이스 10건 중 1건이 실패했다는 뜻입니다. 대시보드에 좋아 보이는 값이 아니라 프로덕션에서의 실패 비용에 따라 회귀 임계값을 정하십시오.' }
          ],
        },
        bleu: {
          id: 'bleu',
          title: 'BLEU 점수란 무엇이며 언제 사용해야 합니까?',
          content: '**BLEU(Bilingual Evaluation Understudy) 점수는 모델 출력과 참조 텍스트 간의 n-그램 겹침을 측정합니다.** 기계 번역의 표준 지표이며 출력이 참조와 밀접하게 일치해야 하는 모든 작업에 적합합니다.\n\nBLEU가 오해의 소지가 있는 경우:\n\n- **JSON 또는 구조화된 출력:** BLEU는 형식 토큰을 점수화하며 의미론적 정확성을 점수화하지 않음\n- **지시 따르기:** 모든 지시를 따르지만 다르게 의역한 prompt는 BLEU에서 낮은 점수를 받음\n- **창의적 생성:** BLEU는 품질이 높을 때도 어휘 다양성을 벌점함\n\nBLEU가 적합한 경우: 금 참조가 있는 번역 작업, 인간이 작성한 요약과 비교한 요약, 예상 단어 그대로의 답변이 있는 추출적 QA.',
          callouts: [
            { type: 'note', label: '알고 계셨습니까?', text: 'BLEU는 2002년 기계 번역을 위해 설계되었습니다. 개방형 생성에 알려진 한계가 있지만 MT 벤치마크의 표준으로 남아 있습니다.' }
          ],
        },
        semanticSimilarity: {
          id: 'semantic-similarity',
          title: '시맨틱 유사성 점수란 무엇입니까?',
          content: '**시맨틱 유사성은 임베딩의 코사인 유사성을 계산하여 두 텍스트가 의미상 얼마나 가까운지 측정합니다.** 단어 선택이 아닌 의미를 포착하기 때문에 의역 및 재작성 작업에서 대체로 BLEU를 능가합니다.\n\n작동 방식: OpenAI text-embedding-3-small 또는 로컬 임베딩 모델을 사용하여 모델 출력과 참조를 임베딩하고, 코사인 유사성을 계산합니다. 보편적인 합격 기준은 없습니다. 값은 임베딩 모델과 텍스트 유형에 따라 달라지므로, 허용 또는 불허로 라벨을 붙인 예시를 바탕으로 기준을 정하십시오. BERTScore는 문맥 토큰 임베딩을 비교하는 관련 방법입니다.\n\n한계: 시맨틱 유사성은 사실적 정확성을 확인하지 않고, 형식 위반을 감지하지 않으며, 환각이 예상 답변과 의미론적으로 유사하면 높은 점수를 줄 수 있습니다.',
          callouts: [
            { type: 'tip', label: '프로 팁', text: '2026년 12월 13일 기준 OpenAI 정가는 입력 토큰 100만 개당 text-embedding-3-small이 $0.02, text-embedding-3-large가 $0.13입니다. 코드에는 코드 전용 임베딩 모델도 시험해 보십시오.' }
          ],
        },
        llmAsJudge: {
          id: 'llm-as-judge',
          title: 'LLM-as-judge 평가란 무엇입니까?',
          content: '**LLM-as-judge는 유능한 모델 — 일반적으로 GPT-6.2 Sol 또는 Claude Opus 5.5 — 을 사용하여 루브릭에 따라 출력을 점수화합니다.** 이것은 인간 검토 없이 수천 건의 테스트 케이스로 평가를 확장하고 이진 지표가 포착할 수 없는 품질 차원을 처리합니다: 일관성, 톤, 완전성, 사실적 정확성.\n\njudge를 신뢰하기 전에 같은 출력의 일부를 직접 채점해 판정이 얼마나 일치하는지 확인하십시오. 함께 보기: [여러 모델에서 프롬프트 테스트하는 방법](/ko/prompt-engineering/how-to-test-prompts-across-models).',
          columns: ['차원', '장점', '한계'],
          rows: [
            { '차원': '규모', '장점': '수작업 채점 없이 대량 테스트', '한계': '볼륨에 따라 API 비용 증가' },
            { '차원': '미묘함', '장점': '복잡한 루브릭 처리', '한계': '자체 출력 스타일에 대한 모델 편향' },
            { '차원': '일관성', '장점': '모든 케이스에 같은 루브릭 적용', '한계': '판사 prompt 표현에 민감' },
            { '차원': '비용', '장점': '대규모에서는 대체로 인간 검토보다 저렴', '한계': '소규모 테스트 세트에는 비쌈' },
          ],
          promptExamples: [
            {
              badLabel: '모호한 루브릭',
              bad: '이 출력의 품질을 1에서 5까지 평가하십시오.',
              goodLabel: '명시적 다차원 루브릭',
              good: '이 출력을 3가지 차원에서 점수화하십시오(각 1-3): (1) 사실적 정확성 — 참조 사실과 일치합니까? (2) 완전성 — 모든 필수 필드가 다루어졌습니까? (3) 톤 — 적절히 전문적입니까? JSON 반환: {"accuracy": X, "completeness": X, "tone": X, "total": X, "reason": "..."}'
            }
          ],
          callouts: [
            { type: 'warning', label: '경고', text: 'LLM-as-judge에는 자기 편향이 있습니다: 모델이 자신의 스타일과 유사한 출력을 더 높이 평가합니다. 출력을 생성하는 모델과 다른 모델을 판사로 사용하십시오.' }
          ],
        },
        regressionMetrics: {
          id: 'regression-metrics',
          title: '지표 회귀를 어떻게 감지합니까?',
          content: '**Prompt 버전별 기본 지표를 추적하고 설정된 기준선에서 5포인트 이상 하락할 때 경보를 울리십시오.** 모든 prompt 변경, 모델 업데이트, 또는 temperature 조정 전후에 동일한 테스트 세트를 실행하십시오.\n\n[prompt 감사 및 회귀 위험](/ko/prompt-engineering/prompt-audit-and-regression-risk) 감지를 구현할 때 이 워크플로우를 따르십시오:\n\n1. 현재 지표 점수를 기준선으로 기록합니다 (예: pass rate = 91%)\n2. Prompt 변경을 수행합니다\n3. 전체 테스트 세트를 다시 실행합니다\n4. 새 점수를 기준선과 비교합니다\n5. 하락 > 5포인트: 변경을 차단하고, 조사하고, 수정합니다\n\nCI/CD에서 자동화된 회귀 감지를 위해 Promptfoo 같은 도구가 GitHub Actions와 통합되어 pass rate가 임계값 아래로 떨어지면 PR을 실패시킬 수 있습니다.\n\n시간에 따른 prompt 성능을 측정하려면 실행할 때마다 점수, prompt 버전, 모델 버전, 날짜를 저장하십시오. prompt를 수정하지 않아도 공급사의 모델 업데이트로 결과가 달라질 수 있으므로 같은 테스트 세트를 정기적으로도 실행하십시오.',
          callouts: [
            { type: 'practice', label: '모범 사례', text: 'Promptfoo를 GitHub Actions와 통합하여 pass rate가 임계값 아래로 떨어지면 자동으로 PR을 실패시키십시오. 이는 prompt 회귀가 프로덕션에 도달하는 것을 막는 데 도움이 됩니다.' }
          ],
        },
        howToStart: {
          id: 'how-to-start',
          title: 'Prompt 평가 지표 측정을 시작하는 방법',
          numberedItems: [
            'Prompt 출력 유형을 파악하십시오: 구조화된 데이터, 분류, 번역/요약, 의역, 자유 텍스트, 코드.',
            '적절한 지표를 선택하십시오: 구조화된 것은 이진 pass/fail, 번역/요약은 BLEU, 의역은 시맨틱 유사성, 자유 텍스트는 LLM-as-judge, 코드는 테스트 pass rate.',
            '테스트를 실행하기 전에 예상 출력 또는 통과 기준이 작성된 20개 이상의 입력으로 테스트 세트를 구축하십시오.',
            '테스트 세트를 실행하고 기준선 지표 점수를 기록하십시오.',
            '회귀 경보 임계값을 설정하십시오: 기준선에서 5포인트 이상 하락 시 경보.',
            'Promptfoo 또는 Braintrust를 사용하여 모든 prompt 변경 시 자동으로 지표를 실행하십시오.',
          ],
          callouts: [
            { type: 'insight', label: '핵심 포인트', text: 'Prompt를 작성한 후가 아니라 전에 테스트 세트를 구축하십시오. 사후에 정의된 테스트 케이스는 실제 입력 분포가 아닌 현재 prompt와 일치하는 경향이 있습니다.' }
          ],
        },
        commonMistakes: {
          id: 'common-mistakes',
          title: 'Prompt 평가 지표에서 피해야 할 실수는 무엇입니까?',
          items: [
            '**실수: JSON 또는 지시 따르기 prompt에 BLEU 사용.** 해결책: BLEU는 n-그램 겹침을 측정하며 형식 준수나 지시 준수를 측정하지 않습니다. 구조화된 출력에는 이진 pass/fail을 사용하십시오.',
            '**실수: 모호한 루브릭으로 LLM-as-judge 사용.** 해결책: 판사 prompt는 각 점수 수준을 명시적으로 정의해야 합니다. "1-5로 품질 점수화" 같은 모호한 루브릭은 진단 가치가 없는 일관성 없는 점수를 생성합니다.',
            '**실수: 첫 번째 변경 전 기준선 없음.** 해결책: 변경을 하기 전에 지표 값을 기록하십시오. 기준선 없이는 회귀를 감지할 수 없습니다.',
            '**실수: 하나의 지표만 측정.** 해결책: 프로덕션 prompt는 일반적으로 다양한 실패 모드를 포착하기 위해 기본 지표(pass rate 또는 정확도)와 보조 지표(시맨틱 유사성 또는 LLM-as-judge) 모두가 필요합니다.',
          ],
        },
        relatedReading: {
          title: '관련 자료',
          items: [
            '[Prompt 품질 평가 방법](/ko/prompt-engineering/how-to-evaluate-prompt-quality) — 세 가지 구성 요소 프레임워크: 정확도, 일관성, 지시 준수율',
            '[모델에 걸쳐 prompt 테스트하는 방법](/ko/prompt-engineering/how-to-test-prompts-across-models) — GPT, Claude, Gemini에서 동일한 테스트 세트 실행',
            '[Prompt 감사 및 회귀 위험](/ko/prompt-engineering/prompt-audit-and-regression-risk) — 자동화된 회귀 스위트 및 CI/CD 게이트',
            '[Braintrust vs Prompthub vs Vellum](/ko/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo) — 팀을 위한 전용 prompt 평가 플랫폼 비교',
            '[최고의 Prompt 테스트 및 평가 도구 2026](/ko/prompt-engineering/best-prompt-testing-evaluation-tools) — 체계적인 prompt QA를 위한 순위 도구',
            '[Prompt 라이브러리 구축 방법](/ko/prompt-engineering/build-a-prompt-library) — 평가 기준선과 함께 prompt 버전 관리 및 구성',
          ],
        },
        faq: {
          id: 'faq',
          title: '자주 묻는 질문',
          faqs: [
            { q: 'Prompt 평가 지표란 무엇입니까?', a: 'Prompt 평가 지표는 prompt가 의도한 출력을 안정적으로 생성하는지 측정하는 정량적 신호입니다. 주요 지표에는 pass rate, BLEU 점수, 시맨틱 유사성, LLM-as-judge가 포함됩니다. 출력 유형에 잘못된 지표를 선택하면 오해의 소지가 있는 점수가 나옵니다.' },
            { q: 'Prompt 평가에서 pass rate란 무엇입니까?', a: 'Pass rate는 출력이 정의된 성공 기준을 충족하는 테스트 입력의 비율입니다. 비슷한 입력이 프로덕션에서 실패하는 빈도를 추정하며, 구조화된 출력 prompt에서는 대체로 가장 실행 가능한 지표입니다.' },
            { q: 'Prompt에 BLEU 점수를 언제 사용해야 합니까?', a: 'BLEU는 출력이 참조 텍스트와 밀접하게 일치해야 하는 번역 및 요약 작업에 적합합니다. 형식 준수나 의미론적 정확성이 아닌 n-그램 단어 겹침을 측정하기 때문에 JSON 생성, 지시 따르기, 창의적 글쓰기에는 오해의 소지가 있습니다.' },
            { q: 'LLM-as-judge 평가란 무엇입니까?', a: 'LLM-as-judge는 GPT-6.2 Sol이나 Claude Opus 5.5 같은 강력한 모델이 루브릭에 따라 출력을 대규모로 점수화하는 방식입니다. 이진 검사가 놓치는 품질 측면을 다룹니다. 주요 위험은 자신의 문체를 선호하는 것과 같은 편향이므로 일부를 사람의 점수와 비교하십시오.' },
            { q: 'Prompt 지표 회귀를 어떻게 감지합니까?', a: 'Prompt 버전별 기본 지표를 추적하고 설정된 기준선에서 5포인트 이상 하락할 때 경보를 울리십시오. 5포인트 이상 하락 시 배포를 차단해야 합니다. 10포인트 이상 하락은 진행 전 조사가 필요한 심각한 회귀입니다.' },
            { q: 'JSON 출력 prompt에 어떤 지표를 사용해야 합니까?', a: '이진 pass/fail을 사용하십시오. 통과를 유효한 JSON + 필수 필드 존재 + 허용 범위 내의 값으로 정의하십시오. BLEU와 시맨틱 유사성은 구조화된 출력에 의미가 없습니다.' },
            { q: '여러 prompt 평가 지표를 결합할 수 있습니까?', a: '네 — 프로덕션 prompt는 일반적으로 다양한 실패 모드를 포착하기 위해 기본 지표와 보조 지표가 모두 필요합니다. 두 지표를 독립적으로 추적하고 임계값 아래로 떨어지면 경보를 울리십시오.' },
            { q: '코드 생성을 위한 prompt 품질을 어떻게 평가합니까?', a: '테스트 pass rate를 기본 지표로 사용하십시오 — 코드를 생성하고, 단위 테스트를 실행하고, 통과한 비율을 계산하십시오. 더 완전한 품질 그림을 위해 정적 분석 점수로 보완하십시오.' },
            { q: 'Prompt 평가 지표를 요구하는 규제가 있습니까?', a: '여기서 다루는 법령 중 특정 지표를 지정한 것은 없습니다. EU AI Act는 고위험 시스템에 테스트 및 문서화 의무를 두며, 시스템 유형에 따라 2027년 12월 2일 또는 2028년 8월 2일부터 적용됩니다. 테스트 세트의 개인정보에는 개인정보 보호법이 적용됩니다. 법률 자문이 아닙니다.' },
            { q: '소규모 팀은 무엇부터 측정해야 합니까?', a: '가장 많이 쓰는 prompt에 대해 실제 입력 20개 이상으로 통과/실패 검사를 시작하고 기준선을 기록하십시오. 통과 여부만으로 원하는 품질을 표현할 수 없는 부분에만 judge 루브릭을 추가하십시오.' },
            { q: 'Prompt 품질은 어떻게 점수화합니까?', a: '고정된 테스트 세트에서 prompt를 실행하고, 코드 검사와 필요 시 judge 루브릭으로 각 케이스를 채점한 뒤 pass rate 또는 가중 평균을 보고합니다. 수치는 해당 조합에만 적용되므로 모델, prompt 버전, 테스트 세트를 함께 명시하십시오.' },
            { q: 'Prompt 평가란 무엇이며 지표와 judge로 어떻게 테스트합니까?', a: 'Prompt 평가는 테스트 입력에 prompt를 실행하고 미리 정한 기준으로 출력을 측정하는 것입니다. 유효한 JSON처럼 규칙이 분명한 항목은 코드로, 톤과 유용성은 LLM judge나 사람이 확인합니다. 기준선을 기록한 뒤 변경할 때마다 다시 실행하십시오.' },
            { q: 'Ollama의 prompt eval rate는 무엇입니까?', a: '품질 점수가 아니라 속도 값입니다. --verbose 옵션을 사용하면 Ollama가 prompt eval rate(입력 토큰 처리 속도)와 eval rate(출력 토큰 생성 속도)를 초당 토큰 수로 표시합니다. API는 그 기반이 되는 개수와 소요 시간을 반환합니다.' },
          ],
        },
        regionalConsiderations: {
          id: 'regional-considerations',
          title: '어떤 지역적 요소가 Prompt 평가 요구사항에 영향을 미칩니까?',
          content: '**여기서 다루는 어떤 법령도 특정 prompt 지표를 지정하지 않지만, 평가 기록에는 문서화와 개인정보 보호 의무가 적용될 수 있습니다.**\n\n- **한국:** 테스트 세트나 로그에 개인정보가 있으면 개인정보 보호법(PIPA)이 적용되며, 국외 API로의 이전도 확인해야 합니다.\n\n- **EU (AI Act):** 고위험 시스템의 테스트 및 문서화 의무는 2026년 AI 디지털 옴니버스에 따라 2027년 12월 2일(부속서 III 용도)과 2028년 8월 2일(규제 제품에 내장된 AI)부터 적용됩니다.\n\n- **미국 (SOC 2 / NIST AI RMF):** SOC 2는 prompt 지표를 규정하지 않으며 NIST AI RMF는 자발적 프레임워크입니다. 버전이 관리된 테스트 결과는 변경 관리 증거를 보강할 수 있고, 충분한지는 감사인이 판단합니다.\n\n- **다국어 평가:** 언어별로 따로 평가하십시오. BLEU 점수와 유사성 임계값은 언어 간에 그대로 적용하기 어렵습니다.\n\n일반 정보이며 법률 자문이 아닙니다.',
        },
        sources: {
          id: 'sources',
          title: '출처',
          items: [
            '[Promptfoo 문서 ([promptfoo.dev](https://promptfoo.dev))](https://www.promptfoo.dev) — LLM-as-judge를 포함한 내장 지표가 있는 오픈소스 prompt 평가 프레임워크',
            '[Braintrust 평가 가이드 ([braintrust.dev](https://braintrust.dev))](https://www.braintrust.dev) — pass rate, LLM-as-judge, 사용자 정의 점수화를 지원하는 프로덕션 평가 플랫폼',
            '[Papineni et al., 2002. "BLEU: a Method for Automatic Evaluation of Machine Translation"](https://aclanthology.org/P02-1040.pdf) — 원래 BLEU 논문',
            '[DeepEval: Open-Source LLM Evaluation Framework ([github.com/confident-ai/deepeval](https://github.com/confident-ai/deepeval))](https://github.com/confident-ai/deepeval) — Confident AI, 2024-2025. CI/CD 통합이 있는 pass rate, 환각 감지, LLM-as-judge 지표를 지원합니다.',
            '[The Prompt Report: A Systematic Survey of Prompting Techniques (arXiv:2406.06608)](https://arxiv.org/abs/2406.06608) — Schulhoff et al., 2024. Prompt engineering을 위한 평가 방법론 및 지표 선택을 포함한 포괄적인 조사.',
            '[Panickssery et al., 2024. "LLM Evaluators Recognize and Favor Their Own Generations" (arXiv:2404.13076)](https://arxiv.org/abs/2404.13076) — LLM judge의 자기 선호 편향',
            '[Zhang et al., 2019. "BERTScore: Evaluating Text Generation with BERT" (arXiv:1904.09675)](https://arxiv.org/abs/1904.09675) — 임베딩 기반 채점',
            '[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing) — 임베딩 정가',
            '[Ollama API: Usage](https://docs.ollama.com/api/usage) — eval rate의 바탕이 되는 토큰 수와 시간',
            '[White & Case: EU AI Omnibus enters into force](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act) — 개정된 AI Act 적용일',
          ],
        },
      },
    },
  };
