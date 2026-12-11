// Auto-generated from src/lib/prompt-engineering/content.ts
// Slug: best-prompt-testing-tools
// Generated: 2026-04-26T09:45:32.245Z

import type { Language } from "@/lib/blog/blogContent";

import type { PEArticle } from "@/lib/prompt-engineering/types";

export const article: Partial<Record<Language, PEArticle>> = { en: {
   theme: 'Tools & Platforms',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-en.webp',
  title: 'Prompt Testing & Evaluation Tools 2026: Promptfoo vs Braintrust vs DeepEval',
  seoTitle: 'Prompt Testing & Evaluation Tools 2026: Promptfoo vs Braintrust vs DeepEval',
  metaDescription: 'Prompt test tools compared: Promptfoo for CI/CD tests, Braintrust for evals with human review, DeepEval for RAG, LangSmith for tracing, Phoenix for monitoring.',
  ogTitle: 'Promptfoo, Braintrust or DeepEval: Which Prompt Test Do You Need?',
  ogDescription: 'Fast CI/CD tests vs slow batch evals vs RAG scoring vs tracing vs monitoring. 5 tools, 5 jobs. Comparison table inside.',
  twitterTitle: 'Prompt Testing Tools 2026: The 5-Stage Pipeline Compared',
  twitterDescription: 'A model grading its own output is not an independent check. The stack compared: Promptfoo → Braintrust → DeepEval → LangSmith → Phoenix.',
  intro: '**Prompt testing splits into two jobs: fast regression tests on every commit (Promptfoo) and deeper evaluations on larger datasets with human review (Braintrust).** Promptfoo runs in CI/CD and flags regressions before you merge.\n\n**Braintrust combines automated scorers with human review.** DeepEval adds RAG metrics, including a RAGAS score. This guide shows which to use when and how they work together.',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '8 min read',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'Intermediate',
  primaryTerm: 'prompt testing tools',
  audience: 'DevOps engineers, ML engineers, and platform teams building LLM testing pipelines',
  aboutTopics: ['prompt testing', 'evaluation', 'CI/CD testing', 'regression testing'],
  toc: [ { label: 'Key Takeaways', anchor: 'key-takeaways' }, { label: 'Why Test Prompts?', anchor: 'why-test-prompts' }, { label: 'Promptfoo: Fast CI/CD Testing', anchor: 'promptfoo-fast-cicd-testing' }, { label: 'Braintrust: Slow Batch Evaluations', anchor: 'braintrust-slow-batch-evaluations' }, { label: 'DeepEval: RAGAS for RAG Pipelines', anchor: 'deepeval-ragas-for-rag-pipelines' }, { label: 'LangSmith: Tracing Multi-Step Chains', anchor: 'langsmith-tracing-multi-step-chains' }, { label: 'Phoenix: Observability for LLM Apps', anchor: 'phoenix-observability-for-llm-apps' }, { label: 'Comparison Table', anchor: 'comparison-table' }, { label: 'How to Choose', anchor: 'how-to-choose' }, { label: 'Why Do Prompt Tests Fail?', anchor: 'common-mistakes' }, { label: 'Related Reading', anchor: 'related-reading' }, { label: 'FAQ', anchor: 'faq' }, { label: 'Sources', anchor: 'sources' } ],
  schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'Prompt Testing Tools 2026: Promptfoo, Braintrust, DeepEval', description: 'How Promptfoo, Braintrust, DeepEval, LangSmith and Phoenix differ: CI/CD regression tests, evaluations with human review, RAG metrics, tracing and monitoring.', datePublished: '2026-04-10', dateModified: '2026-12-11', author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' }, publisher: { '@type': 'Organization', name: 'PromptQuorum' }, url: 'https://www.promptquorum.com/prompt-engineering/best-prompt-testing-evaluation-tools', inLanguage: 'en', speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] }, educationalLevel: 'Intermediate', proficiencyLevel: 'Intermediate', about: [ { '@type': 'Thing', 'name': 'Prompt Testing' }, { '@type': 'Thing', 'name': 'LLM Evaluation' }, { '@type': 'Thing', 'name': 'CI/CD Testing' } ] },
  faqSchema: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [ { '@type': 'Question', name: 'What is prompt testing?', acceptedAnswer: { '@type': 'Answer', text: 'Prompt testing verifies that your LLM outputs match a reference answer or pass an LLM-as-judge rule. Fast tests (unit) check a single prompt in seconds. Slow tests (batch) evaluate a dataset offline in minutes or hours.' } }, { '@type': 'Question', name: 'When should I test prompts?', acceptedAnswer: { '@type': 'Answer', text: 'Test whenever you change a prompt, especially before deploying to production. Use CI/CD testing for every commit, and batch evaluation for final sign-off.' } }, { '@type': 'Question', name: 'What is the difference between Promptfoo and Braintrust?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo is an open-source CLI tool built around config files and CI/CD pipelines. Braintrust is a hosted platform for experiments on datasets with LLM judges, human review and a shared web interface. Both can run in CI.' } }, { '@type': 'Question', name: 'What are RAGAS metrics?', acceptedAnswer: { '@type': 'Answer', text: 'RAGAS is a set of metrics for RAG pipelines. In DeepEval, the RAGAS score is the average of answer relevancy, faithfulness, contextual precision and contextual recall.' } }, { '@type': 'Question', name: 'Can I use multiple tools together?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Use Promptfoo in CI/CD, Braintrust for final batch evaluation, DeepEval for RAG metrics, and LangSmith for tracing.' } }, { '@type': 'Question', name: 'Which tool is free?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo is open-source and free. DeepEval and Phoenix are free. Braintrust and LangSmith offer free tiers. Phoenix uses the Elastic License 2.0, which is not an OSI-approved open-source license.' } }, { '@type': 'Question', name: 'How do I set up Promptfoo in CI/CD?', acceptedAnswer: { '@type': 'Answer', text: 'Write a YAML config with your prompts and test cases, run promptfoo eval in your CI pipeline, and fail the build if scores drop.' } }, { '@type': 'Question', name: 'What is an LLM-as-judge?', acceptedAnswer: { '@type': 'Answer', text: 'An LLM-as-judge uses another LLM (GPT-5.6, Claude) to grade your output. It scales evaluation without humans but can be biased.' } }, { '@type': 'Question', name: 'Promptfoo vs DeepEval: which should I use?', acceptedAnswer: { '@type': 'Answer', text: 'Use Promptfoo if you want to define tests in a YAML file and run them from the command line against several models. Use DeepEval if your team writes Python and wants Pytest-style tests with ready-made RAG metrics. Both are open source and run in CI/CD.' } }, { '@type': 'Question', name: 'Have any of these tools changed owners?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. OpenAI announced in March 2026 that it is acquiring Promptfoo, and Promptfoo says it remains MIT-licensed open source. Dynatrace completed its acquisition of Arize AI, the company behind Phoenix, in 2026 and says Phoenix remains an open-source project.' } } ] },
  itemListSchema: { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: [ { '@type': 'ListItem', position: 1, name: 'Promptfoo: Fast CI/CD Testing', url: 'https://promptfoo.dev' }, { '@type': 'ListItem', position: 2, name: 'Braintrust: Slow Batch Evaluations', url: 'https://braintrust.dev' }, { '@type': 'ListItem', position: 3, name: 'DeepEval: RAGAS for RAG Pipelines', url: 'https://deepeval.com' }, { '@type': 'ListItem', position: 4, name: 'LangSmith: Tracing Multi-Step Chains', url: 'https://smith.langchain.com' }, { '@type': 'ListItem', position: 5, name: 'Phoenix: Observability for LLM Apps', url: 'https://arize.com/phoenix' } ] },
  howToSchema: { '@context': 'https://schema.org', '@type': 'HowTo', 'name': 'How to Choose Your Prompt Testing Stack', 'inLanguage': 'en', 'description': 'A 6-step guide to selecting the right combination of prompt testing tools for your LLM application.', 'step': [ { '@type': 'HowToStep', 'position': 1, 'name': 'Start with Promptfoo', 'text': 'Everyone: Start with Promptfoo (free) in your CI/CD pipeline. Run tests on every commit. This is non-negotiable.' }, { '@type': 'HowToStep', 'position': 2, 'name': 'Add Braintrust for production sign-off', 'text': 'Shipping to production: Add Braintrust for final batch eval with human sign-off before release.' }, { '@type': 'HowToStep', 'position': 3, 'name': 'Add DeepEval for RAG pipelines', 'text': 'RAG pipelines: Add DeepEval for retrieval-specific RAGAS metrics.' }, { '@type': 'HowToStep', 'position': 4, 'name': 'Add LangSmith for multi-step chains', 'text': 'Multi-step chains: Add LangSmith for tracing. When Promptfoo flags a regression, LangSmith shows where it broke.' }, { '@type': 'HowToStep', 'position': 5, 'name': 'Add Phoenix for production monitoring', 'text': 'Production monitoring: Add Phoenix for real-time observability — latency, cost, and drift detection.' }, { '@type': 'HowToStep', 'position': 6, 'name': 'Use PromptQuorum for model selection', 'text': 'Model selection: Run PromptQuorum first to compare models on your specific prompts before building test suites.' } ] },
  sections: { keyTakeaways: { isTldr: true, items: [ 'Use Promptfoo for CI/CD testing (seconds, open-source, catch regressions)', 'Use Braintrust for final evaluation (larger datasets, human + LLM scoring, baseline comparison)', 'Use DeepEval for RAG-specific evals (RAGAS metrics, retrieval + context + synthesis)', 'Use LangSmith for tracing (debug multi-step chains, understand failure root cause)', 'Use PromptQuorum for cross-model comparison (which model to test against, side-by-side in seconds)', 'Combine tools: Promptfoo in CI → Braintrust for sign-off → LangSmith for debugging', 'LLM-as-judge scales evals without humans but can be biased—validate against gold standard' ] }, whyTestPrompts: { title: 'Why Test Prompts?', content: '**This guide focuses on testing and evaluation tools only.** For the full prompt engineering tools landscape, see [Best Prompt Engineering Tools 2026](/prompt-engineering/best-prompt-engineering-tools-2026). For team collaboration features, see [Best Prompt Optimization Tools for Teams](/prompt-engineering/best-prompt-optimization-tools-for-teams).\n\n**Prompt changes can break production.** A single rewording can lower accuracy, miss edge cases, or change tone. Testing catches these regressions before they reach users. Two workflows work together: fast tests in CI/CD (small set, automated) and larger batch evaluations with human review before a release. Without testing, you cannot iterate safely.', snippets: [ { type: 'in-one-sentence', text: 'Prompt testing is automated verification that LLM outputs meet a quality threshold before shipping.' }, { type: 'in-plain-terms', text: 'Think of it like unit tests for your prompts: you define what "correct" looks like, then run every commit through that bar.' } ], callouts: [ { type: 'Warning', label: 'Don\'t Skip Testing', text: 'Shipping without prompt tests means learning about regressions from users instead of from CI. Even a handful of test cases per prompt is better than none.' } ] }, promptfoo: { title: 'Promptfoo: Fast CI/CD Testing', content: '**Promptfoo is open-source, CLI-first, and built for CI/CD pipelines.** It runs in seconds, catches regressions on every commit, and fails the build if scores drop. Write a YAML config with prompts and test cases, run promptfoo eval, and get a score. Promptfoo supports string similarity, regex, LLM-as-judge, and custom graders. OpenAI [announced in March 2026](https://openai.com/index/openai-to-acquire-promptfoo/) that it is acquiring Promptfoo; the project states that it remains open source under the MIT license.', snippets: [ { type: 'in-one-sentence', text: 'Promptfoo is a free, open-source CLI tool that runs prompt regression tests in CI/CD pipelines in seconds.' } ], callouts: [ { type: 'Pro Tip', label: 'Start Here', text: 'Promptfoo is a short path to CI/CD prompt testing: one YAML file and one CLI command, which you can add to an existing GitHub Actions pipeline.' } ], numberedItems: [ 'Use Promptfoo if you ship frequently (daily/weekly)', 'Best for small test sets (100–500 cases)', 'Pricing: Free (open-source, MIT license)' ] }, braintrust: { title: 'Braintrust: Slow Batch Evaluations', content: '**Use Braintrust if you need human review and baseline tracking before production.** It is a hosted platform for running experiments on datasets, scoring outputs with code, LLM judges or human reviewers, comparing runs side by side, and tracking regressions against a baseline. Evaluations can also run in CI/CD. Run time depends on dataset size, model latency and how much people review by hand.', numberedItems: [ 'Use Braintrust for final sign-off before release', 'Best for large test sets (1000+) and human review', 'Pricing: Free Starter plan (1 GB processed data and 10,000 scores per month); Pro $249/mo' ] }, deepeval: { title: 'DeepEval: RAGAS for RAG Pipelines', content: '**Use DeepEval if you build [RAG pipelines](/prompt-engineering/rag-explained) and need separate scores for retrieval and generation quality.** DeepEval is an open-source Python library (Apache 2.0) from the founders of Confident AI. It scores the retriever (contextual relevancy, precision, recall) and the generator (answer relevancy, faithfulness), offers a combined RAGAS metric, and runs in CI/CD through Pytest. The Confident AI web platform is optional.', numberedItems: [ 'Use DeepEval if you use RAG architectures', 'Measures retrieval + synthesis separately', 'Pricing: Free with optional paid cloud evals' ] }, langsmith: { title: 'LangSmith: Tracing Multi-Step Chains', content: '**Use LangSmith if you need to debug multi-step chains and find where failures occur.** LangSmith traces every LLM call, measures latency and cost, and lets you drill into each step to identify bottlenecks. When Promptfoo flags a regression, LangSmith shows exactly where in your chain (retrieval → synthesis → ranking) the failure happened. Native integration with [LangChain](/local-llms/local-ai-agents-langgraph-ollama).', callouts: [ { type: 'Warning', label: 'Data Privacy', text: 'LangSmith is a LangChain product, and its cloud plans send your traces to LangChain-managed servers (US or EU region). If your prompts contain personal or proprietary data, check the data location settings or the self-hosted option on the Enterprise plan.' } ], numberedItems: [ 'Use LangSmith for debugging multi-step chains', 'Essential if you use LangChain', 'Pricing: Free Developer plan (up to 5,000 base traces/month); Plus $39 per seat/month plus usage' ] }, phoenix: { title: 'Phoenix: Observability for LLM Apps', content: '**Use Phoenix if you need observability: tracing and evaluating prompts in a running application.** Phoenix logs prompts, responses, embeddings and latency, and supports evaluations, datasets and experiments. It can be self-hosted. It is built by Arize AI, which [Dynatrace acquired in 2026](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize); Dynatrace says Phoenix remains available as an open-source project.', numberedItems: [ 'Use Phoenix for production observability', 'Free to self-host; source-available under the Elastic License 2.0', 'Can be self-hosted or cloud-managed' ] }, promptquorum: { id: 'promptquorum', title: 'PromptQuorum: Cross-Model Comparison Before Testing', content: '**Use PromptQuorum to compare how the same prompt performs across GPT-5.6, Claude, Gemini, and local LLMs in a single dispatch — before committing to a model for your test suite.** It is our own product. It is built for side-by-side comparison by a person, not for automated pass/fail gates in CI, so use it alongside a testing tool.', numberedItems: [ 'Use PromptQuorum as the first step before setting up Promptfoo test suites', 'Compare 25+ models side by side with consensus scoring', 'Pricing: Free public beta; cloud models need your own API keys' ] }, comparisonTable: { id: 'comparison-table', title: 'Comparison Table: Feature Matrix', content: '**Here is the feature breakdown:**', columns: ['Tool', 'Speed', 'Use Case', 'CI/CD', 'Human Review', 'Pricing'], rows: [ { Tool: '[Promptfoo](https://promptfoo.dev)', Speed: 'Seconds', 'Use Case': 'Unit tests, regression', 'CI/CD': '✅ Native', 'Human Review': '✓ Web viewer', Pricing: 'Free (MIT)' }, { Tool: '[Braintrust](https://braintrust.dev)', Speed: 'Minutes–hours', 'Use Case': 'Batch eval, sign-off', 'CI/CD': '✓ API', 'Human Review': '✅ Yes', Pricing: 'Free / $249/mo' }, { Tool: '[DeepEval](https://deepeval.com)', Speed: 'Minutes', 'Use Case': 'RAG pipeline scoring', 'CI/CD': '✓ Python', 'Human Review': '✗ No', Pricing: 'Free + paid cloud' }, { Tool: '[LangSmith](https://smith.langchain.com)', Speed: 'Real-time', 'Use Case': 'Tracing, debugging', 'CI/CD': '✓ API', 'Human Review': '✓ Annotation queues', Pricing: 'Free / $39/seat/mo' }, { Tool: '[Phoenix](https://arize.com/phoenix)', Speed: 'Real-time', 'Use Case': 'Production monitoring', 'CI/CD': '✓ API', 'Human Review': '✓ Annotations', Pricing: 'Free self-host (ELv2)' }, { Tool: '[PromptQuorum](https://www.promptquorum.com)', Speed: 'Seconds', 'Use Case': 'Cross-model comparison', 'CI/CD': '✗ No', 'Human Review': '✓ Side-by-side', Pricing: 'Free beta' } ] }, howToChoose: { id: 'how-to-choose', title: 'How to Choose Your Testing Stack', numberedItems: [ 'Everyone: Start with Promptfoo (free) in your CI/CD pipeline. Run tests on every commit. This is non-negotiable.', 'Shipping to production: Add Braintrust for final batch eval with human sign-off before release.', 'RAG pipelines: Add DeepEval for retrieval-specific RAGAS metrics. Promptfoo tests the whole pipeline; DeepEval diagnoses the retrieval layer.', 'Multi-step chains: Add LangSmith for tracing. When Promptfoo flags a regression, LangSmith shows where in the chain it broke.', 'Production monitoring: Add Phoenix for real-time observability — latency, cost, and drift detection.', 'Model selection: Run PromptQuorum first to compare models on your specific prompts before building test suites.' ] }, commonMistakes: { id: 'common-mistakes', title: 'Why Do Prompt Tests Fail?', mistakes: [ { mistake: 'Testing only the happy path', problem: 'Edge cases (empty input, very long input, conflicting instructions) are where many production failures hide.', fix: 'Test at least 20 representative cases per scenario, including adversarial inputs.' }, { mistake: 'Not testing for regressions', problem: 'A prompt change that improves one case can break others. Without baseline comparison, you ship blind.', fix: 'Run the old test set against every new version. Revert if >10% of cases drop below threshold.' }, { mistake: 'Grading with the same LLM you are testing', problem: 'A model may favor its own style of answer. GPT-5.6 rating GPT-5.6 output is not independent verification.', fix: 'Use a different model for grading. Test GPT-5.6 → grade with Claude. Or use human judges for ground truth.' }, { mistake: 'Ignoring latency and cost in eval', problem: 'A 10% more accurate prompt that is 2× slower may not be worth shipping.', fix: 'Track quality, latency, AND cost per output. Tracing tools such as LangSmith or Phoenix can show cost and latency.' } ] }, relatedReading: { title: 'Related Reading', items: [ '[LangSmith vs Helicone vs Langfuse vs PromptLayer (2026)](/prompt-engineering/langsmith-vs-helicone-vs-langfuse) — production tracing and cost monitoring, the stage after testing', '[Braintrust vs PromptHub vs Vellum vs Promptfoo: Which to Use?](/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)', '[Best Prompt Engineering Tools 2026: Ranked by Use Case](/prompt-engineering/best-prompt-engineering-tools-2026)', '[Best Prompt Optimization Tools for Teams 2026](/prompt-engineering/best-prompt-optimization-tools-for-teams)', '[Prompt Engineering vs Fine-Tuning: How to Decide](/prompt-engineering/prompt-engineering-vs-fine-tuning)', '[Manual vs Automated Prompt Optimization 2026](/prompt-engineering/manual-vs-automated-prompt-optimization)', '[Zero-Shot vs Few-Shot Prompting: When to Use Each](/prompt-engineering/zero-shot-vs-few-shot)' ] }, faq: { title: 'Prompt Testing FAQ', faqs: [ { q: 'What is prompt testing?', a: 'Prompt testing verifies that your LLM outputs match a reference answer or pass an LLM-as-judge rule. Fast tests (unit) check a single prompt in seconds. Slow tests (batch) evaluate a dataset offline in minutes or hours.' }, { q: 'When should I test prompts?', a: 'Test whenever you change a prompt, especially before deploying to production. Use CI/CD testing for every commit, and batch evaluation for final sign-off.' }, { q: 'What is the difference between Promptfoo and Braintrust?', a: 'Promptfoo is an open-source CLI tool built around config files and CI/CD pipelines. Braintrust is a hosted platform for experiments on datasets with LLM judges, human review and a shared web interface. Both can run in CI.' }, { q: 'What are RAGAS metrics?', a: 'RAGAS is a set of metrics for RAG pipelines. In DeepEval, the RAGAS score is the average of answer relevancy, faithfulness, contextual precision and contextual recall.' }, { q: 'Can I use multiple tools together?', a: 'Yes. Use Promptfoo in CI/CD for fast feedback, Braintrust for final batch evaluation, DeepEval for RAG-specific metrics, and LangSmith for tracing multi-step chains.' }, { q: 'Which tool is free?', a: 'Promptfoo is open-source and free. DeepEval is free with optional paid cloud evals. Phoenix is open-source and free. Braintrust and LangSmith offer free tiers. Phoenix uses the Elastic License 2.0, which is not an OSI-approved open-source license.' }, { q: 'How do I set up Promptfoo in CI/CD?', a: 'Write a YAML config with your prompts and test cases, run promptfoo eval in your CI pipeline (GitHub Actions, GitLab CI), and fail the build if scores drop below a threshold.' }, { q: 'What is an LLM-as-judge?', a: 'An LLM-as-judge uses another LLM (GPT-5.6, Claude) to grade your output against a rubric. It scales evaluation without human review, but can be biased. Most tools support this.' }, { q: 'Promptfoo vs DeepEval: which should I use?', a: 'Use Promptfoo if you want to define tests in a YAML file and run them from the command line against several models. Use DeepEval if your team writes Python and wants Pytest-style tests with ready-made RAG metrics. Both are open source and run in CI/CD.' }, { q: 'Have any of these tools changed owners?', a: 'Yes. OpenAI announced in March 2026 that it is acquiring Promptfoo, and Promptfoo says it remains MIT-licensed open source. Dynatrace completed its acquisition of Arize AI, the company behind Phoenix, in 2026 and says Phoenix remains an open-source project.' } ] }, sources: { title: 'Sources', items: [ '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — open-source CI/CD prompt testing framework; basis for speed and feature claims', '[Braintrust Documentation](https://docs.braintrust.dev) — batch evaluation platform; basis for human review and LLM judge claims', '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — what the RAGAS score is made of', '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — LangChain tracing and debugging; basis for multi-step chain claims', '[Phoenix](https://arize.com/docs/phoenix) — tracing, evaluation and annotation features', '[OpenAI: OpenAI to acquire Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — announcement of the acquisition', '[Dynatrace: acquisition of Arize completed](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — ownership and status of Phoenix', '[Braintrust pricing](https://www.braintrust.dev/pricing) — plan limits and prices', '[LangSmith pricing](https://www.langchain.com/pricing) — plan limits and prices' ] } } 
  }, de: {
  theme: 'Werkzeuge & Plattformen',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-de.webp',
  title: 'Prompt-Testing- & Evaluierungs-Tools 2026: Promptfoo vs Braintrust vs DeepEval',
  seoTitle: 'Prompt-Testing-Tools 2026: Promptfoo, Braintrust, DeepEval',
  metaDescription: 'Prompt-Test-Tools im Vergleich: Promptfoo, Braintrust, DeepEval, LangSmith und Phoenix. Welches Tool die Prompt-Performance wofür misst.',
  ogTitle: 'Promptfoo, Braintrust oder DeepEval: Welchen Prompt-Test brauchen Sie?',
  ogDescription: 'Schnelle CI/CD-Tests vs. Batch-Evals vs. RAG-Scoring vs. Tracing vs. Monitoring. 5 Tools, 5 Aufgaben. Vergleichstabelle.',
  twitterTitle: 'Prompt-Testing-Tools 2026: Die 5-Stufen-Pipeline im Vergleich',
  twitterDescription: 'Ein Modell, das sich selbst bewertet, ist keine unabhängige Prüfung. Der Stack im Vergleich: Promptfoo → Braintrust → DeepEval → LangSmith → Phoenix.',
  intro: '**Prompt-Testing hat zwei Aufgaben: schnelle Regressionstests bei jedem Commit (Promptfoo) und gründlichere Evaluierungen auf größeren Datensätzen mit menschlicher Prüfung (Braintrust).** Promptfoo läuft in CI/CD und meldet Regressionen vor dem Merge.\n\n**Braintrust verbindet automatische Scorer mit menschlicher Prüfung.** DeepEval ergänzt RAG-Metriken einschließlich eines RAGAS-Werts. Diese Anleitung zeigt, wann man welches Tool nutzt und wie sie zusammenwirken.',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '8 Min. Lesezeit',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'Intermediate',
  primaryTerm: 'Prompt-Testing-Tools',
  audience: 'DevOps-Ingenieure, ML-Ingenieure und Platform-Teams, die LLM-Test-Pipelines aufbauen',
  aboutTopics: ['Prompt-Testing', 'Evaluierung', 'CI/CD-Testing', 'Regressionstests'],
  toc: [
    { label: 'Zusammenfassung', anchor: 'key-takeaways' },
    { label: 'Warum Prompts testen?', anchor: 'why-test-prompts' },
    { label: 'Promptfoo: Schnelles CI/CD-Testing', anchor: 'promptfoo-fast-cicd-testing' },
    { label: 'Braintrust: Langsame Batch-Evaluierungen', anchor: 'braintrust-slow-batch-evaluations' },
    { label: 'DeepEval: RAGAS für RAG-Pipelines', anchor: 'deepeval-ragas-for-rag-pipelines' },
    { label: 'LangSmith: Tracing für mehrstufige Chains', anchor: 'langsmith-tracing-multi-step-chains' },
    { label: 'Phoenix: Observability für LLM-Apps', anchor: 'phoenix-observability-for-llm-apps' },
    { label: 'PromptQuorum: Modellvergleich vor Tests', anchor: 'promptquorum' },
    { label: 'Vergleichstabelle', anchor: 'comparison-table' },
    { label: 'Wie man wählt', anchor: 'how-to-choose' },
    { label: 'Warum Prompt-Tests fehlschlagen', anchor: 'common-mistakes' },
    { label: 'Weiterführende Lektüre', anchor: 'related-reading' },
    { label: 'FAQ', anchor: 'faq' },
    { label: 'Quellen', anchor: 'sources' }
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Prompt-Testing-Tools 2026: Promptfoo, Braintrust, DeepEval',
    description: 'Worin sich Promptfoo, Braintrust, DeepEval, LangSmith und Phoenix unterscheiden: CI/CD-Regressionstests, Evaluierung mit menschlicher Prüfung, RAG-Metriken, Tracing und Monitoring.',
    datePublished: '2026-04-10',
    dateModified: '2026-12-11',
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: {
      '@type': 'Organization',
      name: 'PromptQuorum'
    },
    url: 'https://www.promptquorum.com/de/prompt-engineering/best-prompt-testing-evaluation-tools',
    inLanguage: 'de',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro']
    },
    educationalLevel: 'Intermediate',
    proficiencyLevel: 'Intermediate',
    about: [
      { '@type': 'Thing', 'name': 'Prompt Testing' },
      { '@type': 'Thing', 'name': 'LLM Evaluation' },
      { '@type': 'Thing', 'name': 'CI/CD Testing' }
    ]
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'de',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Was ist Prompt-Testing?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Prompt-Testing prüft, ob die LLM-Ausgaben einer Referenzantwort entsprechen oder eine LLM-as-Judge-Regel erfüllen. Schnelle Tests (Unit) prüfen einen Prompt in Sekunden. Langsame Tests (Batch) evaluieren einen Datensatz offline in Minuten oder Stunden.'
        }
      },
      {
        '@type': 'Question',
        name: 'Wann sollte ich Prompts testen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Testen Sie jedes Mal, wenn Sie einen Prompt ändern, besonders vor dem Produktivdeployment. Nutzen Sie CI/CD-Testing bei jedem Commit und Batch-Evaluierung für finale Freigabe.'
        }
      },
      {
        '@type': 'Question',
        name: 'Was ist der Unterschied zwischen Promptfoo und Braintrust?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Promptfoo ist ein Open-Source-CLI-Tool, das auf Konfigurationsdateien und CI/CD-Pipelines ausgelegt ist. Braintrust ist eine gehostete Plattform für Experimente auf Datensätzen mit LLM-Judges, menschlicher Prüfung und gemeinsamer Weboberfläche. Beide können in der CI laufen.'
        }
      },
      {
        '@type': 'Question',
        name: 'Was sind RAGAS-Metriken?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'RAGAS ist ein Satz von Metriken für RAG-Pipelines. In DeepEval ist der RAGAS-Wert der Durchschnitt aus Antwortrelevanz, Faktentreue, Kontextpräzision und Kontext-Recall.'
        }
      },
      {
        '@type': 'Question',
        name: 'Kann ich mehrere Tools zusammen nutzen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja. Nutzen Sie Promptfoo in CI/CD, Braintrust für finale Batch-Evaluierung, DeepEval für RAG-Metriken und LangSmith für Tracing.'
        }
      },
      {
        '@type': 'Question',
        name: 'Welches Tool ist kostenlos?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Promptfoo ist Open-Source und kostenlos. DeepEval und Phoenix sind kostenlos. Braintrust und LangSmith bieten kostenlose Tiers. Phoenix steht unter der Elastic License 2.0, die keine von der OSI anerkannte Open-Source-Lizenz ist.'
        }
      },
      {
        '@type': 'Question',
        name: 'Wie richte ich Promptfoo in CI/CD ein?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Schreiben Sie eine YAML-Konfiguration mit Ihren Prompts und Test-Cases, führen Sie promptfoo eval in Ihrer CI-Pipeline aus und lassen Sie den Build fehlschlagen, wenn Scores unter einen Schwellenwert fallen.'
        }
      },
      {
        '@type': 'Question',
        name: 'Was ist ein LLM-as-Judge?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ein LLM-as-Judge nutzt ein anderes LLM (GPT-5.6, Claude) zur Bewertung Ihrer Ausgabe. Dies skaliert Evaluierungen ohne Menschen, kann aber verzerrt sein.'
        }
      },
      {
        '@type': 'Question',
        name: 'Muss ich bei der Verwendung von Prompt-Testing-Tools die DSGVO beachten?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, sobald Testdaten personenbezogene Daten enthalten. Wenn ein externer Dienst diese Daten für Sie verarbeitet, regelt Art. 28 DSGVO die Auftragsverarbeitung. Promptfoo läuft auf Ihrem Rechner, sendet Prompts aber an das konfigurierte Modell; bei einem Cloud-Modell verlassen die Daten also Ihre Umgebung. Verwenden Sie anonymisierte Testdaten oder ein lokales Modell und klären Sie Einzelfälle mit Ihrem Datenschutzbeauftragten.'
        }
      },
      {
        '@type': 'Question',
        name: 'Sind Prompt-Testing-Tools für den deutschen Mittelstand geeignet?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Für viele Teams ja. Promptfoo ist kostenlos, Open Source (MIT-Lizenz), läuft lokal und in CI/CD. Ob Daten Ihre Infrastruktur verlassen, hängt vom gewählten Modell ab: Mit einem lokalen Modell bleiben Prompts im Haus. Bei mehrstufigen Pipelines können Sie später ein Tracing-Tool wie LangSmith ergänzen.'
        }
      }, { '@type': 'Question', name: 'Promptfoo oder DeepEval: Was sollte ich nutzen?', acceptedAnswer: { '@type': 'Answer', text: 'Nutzen Sie Promptfoo, wenn Sie Tests in einer YAML-Datei definieren und per Kommandozeile gegen mehrere Modelle ausführen wollen. Nutzen Sie DeepEval, wenn Ihr Team in Python arbeitet und Tests im Pytest-Stil mit fertigen RAG-Metriken möchte. Beide sind Open Source und laufen in CI/CD.' } }, { '@type': 'Question', name: 'Haben einige dieser Tools den Eigentümer gewechselt?', acceptedAnswer: { '@type': 'Answer', text: 'Ja. OpenAI hat im März 2026 die Übernahme von Promptfoo angekündigt; laut Promptfoo bleibt es Open Source unter MIT-Lizenz. Dynatrace hat 2026 die Übernahme von Arize AI, dem Unternehmen hinter Phoenix, abgeschlossen und erklärt, dass Phoenix ein Open-Source-Projekt bleibt.' } }
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'de',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Promptfoo: Schnelles CI/CD-Testing',
        url: 'https://promptfoo.dev'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Braintrust: Langsame Batch-Evaluierungen',
        url: 'https://braintrust.dev'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'DeepEval: RAGAS für RAG-Pipelines',
        url: 'https://deepeval.com'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'LangSmith: Tracing für mehrstufige Chains',
        url: 'https://smith.langchain.com'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Phoenix: Observability für LLM-Apps',
        url: 'https://arize.com/phoenix'
      }
    ]
  },
  howToSchema: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'Wie Sie Ihren Prompt-Testing-Stack wählen',
    'description': 'Ein 6-Schritte-Leitfaden zur Auswahl der richtigen Kombination von Prompt-Testing-Tools für Ihre LLM-Anwendung.',
    'step': [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': 'Mit Promptfoo beginnen',
        'text': 'Jeder: Starten Sie mit Promptfoo (kostenlos) in Ihrer CI/CD-Pipeline. Führen Sie Tests bei jedem Commit aus. Das ist unverzichtbar.'
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': 'Braintrust für Production-Freigabe hinzufügen',
        'text': 'Versand in Production: Ergänzen Sie Braintrust für finale Batch-Evaluierung mit menschlicher Freigabe vor Release.'
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': 'DeepEval für RAG-Pipelines hinzufügen',
        'text': 'RAG-Pipelines: Ergänzen Sie DeepEval für abruf-spezifische RAGAS-Metriken.'
      },
      {
        '@type': 'HowToStep',
        'position': 4,
        'name': 'LangSmith für mehrstufige Chains hinzufügen',
        'text': 'Mehrstufige Chains: Ergänzen Sie LangSmith für Tracing. Wenn Promptfoo eine Regression kennzeichnet, zeigt LangSmith, wo in der Chain es brach.'
      },
      {
        '@type': 'HowToStep',
        'position': 5,
        'name': 'Phoenix für Production-Monitoring hinzufügen',
        'text': 'Production-Überwachung: Ergänzen Sie Phoenix für Echtzeit-Observability – Latenz, Kosten und Drift-Erkennung.'
      },
      {
        '@type': 'HowToStep',
        'position': 6,
        'name': 'PromptQuorum für Modellauswahl nutzen',
        'text': 'Modellauswahl: Führen Sie PromptQuorum zuerst aus, um Modelle auf Ihren spezifischen Prompts zu vergleichen, bevor Sie Test-Suites aufbauen.'
      }
    ]
  },
  sections: {
    keyTakeaways: {
      isTldr: true,
      items: [
        'Nutzen Sie Promptfoo für CI/CD-Testing (Sekunden, Open-Source, fängt Regressionen)',
        'Nutzen Sie Braintrust für die finale Evaluierung (größere Datensätze, Bewertung durch Menschen und LLMs, Baseline-Vergleich)',
        'Nutzen Sie DeepEval für RAG-spezifische Evaluierungen (RAGAS-Metriken, Abruf + Kontext + Synthese)',
        'Nutzen Sie LangSmith für Tracing (debuggen Sie mehrstufige Chains, verstehen Sie die Fehlerursache)',
        'Nutzen Sie PromptQuorum für Modellvergleiche (welches Modell zum Testen, side-by-side in Sekunden)',
        'Kombinieren Sie Tools: Promptfoo in CI → Braintrust für Freigabe → LangSmith für Debugging',
        'LLM-as-Judge skaliert Evaluierungen ohne Menschen, kann aber verzerrt sein – validieren Sie gegen Gold-Standard'
      ]
    },
    whyTestPrompts: {
      title: 'Warum Prompts testen?',
      content: '**Diese Anleitung konzentriert sich auf Test- und Evaluierungstools.** Eine umfassende Übersicht finden Sie unter [Beste Prompt-Engineering-Tools 2026](/de/prompt-engineering/best-prompt-engineering-tools-2026). Für Team-Kollaborationsfunktionen siehe [Beste Prompt-Optimierungs-Tools für Teams](/de/prompt-engineering/best-prompt-optimization-tools-for-teams).\n\n**Prompt-Änderungen können die Produktion stören.** Schon eine Umformulierung kann die Genauigkeit senken, Edge Cases übersehen oder den Ton ändern. Tests fangen solche Regressionen ab, bevor sie Nutzer erreichen. Zwei Abläufe ergänzen sich: schnelle Tests in CI/CD (kleines Set, automatisiert) und größere Batch-Evaluierungen mit menschlicher Prüfung vor einem Release. Ohne Tests können Sie nicht sicher iterieren.',
      snippets: [
        {
          type: 'in-one-sentence',
          text: 'Prompt-Testing ist automatisierte Überprüfung, dass LLM-Ausgaben einen Qualitätsschwellenwert erfüllen, bevor sie zur Produktion gehen.'
        },
        {
          type: 'in-plain-terms',
          text: 'Stellen Sie sich Prompt-Testing wie Unit-Tests für Ihre Prompts vor: Sie definieren, was „richtig" aussieht, dann führen Sie jeden Commit durch diese Schwelle.'
        }
      ],
      callouts: [
        {
          type: 'Warning',
          label: 'Testing nicht auslassen',
          text: 'Wer ohne Prompt-Tests ausliefert, erfährt von Regressionen durch Nutzer statt durch die CI. Schon wenige Testfälle pro Prompt sind besser als keine.'
        }
      ]
    },
    promptfoo: {
      title: 'Promptfoo: Schnelles CI/CD-Testing',
      content: '**Promptfoo ist Open-Source, CLI-first und für CI/CD-Pipelines optimiert.** Es läuft in Sekunden, fängt Regressionen bei jedem Commit und lässt den Build fehlschlagen, wenn Scores fallen. Schreiben Sie eine YAML-Konfiguration mit Prompts und Test-Cases, führen Sie promptfoo eval aus und erhalten einen Score. Promptfoo unterstützt String-Ähnlichkeit, Regex, LLM-as-Judge und benutzerdefinierte Grader. OpenAI hat [im März 2026 angekündigt](https://openai.com/index/openai-to-acquire-promptfoo/), Promptfoo zu übernehmen; laut Projekt bleibt es Open Source unter MIT-Lizenz.',
      snippets: [
        {
          type: 'in-one-sentence',
          text: 'Promptfoo ist ein kostenloses, quelloffenes CLI-Tool, das Prompt-Regressionstests in CI/CD-Pipelines in Sekunden durchführt.'
        }
      ],
      callouts: [
        {
          type: 'Pro Tip',
          label: 'Schneller Start',
          text: 'Promptfoo ist ein kurzer Weg zum Prompt-Testing in CI/CD: eine YAML-Datei und ein CLI-Befehl, die sich in eine bestehende GitHub-Actions-Pipeline einbauen lassen.'
        }
      ],
      numberedItems: [
        'Nutzen Sie Promptfoo, wenn Sie häufig verschiffen (täglich/wöchentlich)',
        'Beste Option für kleine Test-Sets (100–500 Cases)',
        'Preise: Kostenlos (Open-Source, MIT-Lizenz)'
      ]
    },
    braintrust: {
      title: 'Braintrust: Langsame Batch-Evaluierungen',
      content: '**Nutzen Sie Braintrust, wenn Sie vor der Produktion menschliche Prüfung und Baseline-Tracking brauchen.** Es ist eine gehostete Plattform, mit der Sie Experimente auf Datensätzen ausführen, Ausgaben per Code, LLM-Judge oder durch Menschen bewerten, Läufe nebeneinander vergleichen und Regressionen gegen eine Baseline verfolgen. Evaluierungen können auch in CI/CD laufen. Die Laufzeit hängt von Datensatzgröße, Modelllatenz und manuellem Prüfaufwand ab.',
      callouts: [
        {
          type: 'Key Point',
          label: 'Mensch vs. LLM Bewertung',
          text: 'LLM-Judges sind schneller als menschliche Prüfer, können aber systematisch anders bewerten. Kalibrieren Sie den Judge an einer Stichprobe, die Menschen bewertet haben, und skalieren Sie dann.'
        }
      ],
      numberedItems: [
        'Nutzen Sie Braintrust für finale Freigabe vor Release',
        'Beste Option für große Test-Sets (1.000+) und menschliche Prüfung',
        'Preise: kostenloser Starter-Plan (1 GB verarbeitete Daten und 10.000 Scores pro Monat); Pro $249/Monat'
      ]
    },
    deepeval: {
      title: 'DeepEval: RAGAS für RAG-Pipelines',
      content: '**Nutzen Sie DeepEval, wenn Sie [RAG-Pipelines](/de/prompt-engineering/rag-explained) bauen und getrennte Scores für Abruf- und Antwortqualität brauchen.** DeepEval ist eine Open-Source-Bibliothek für Python (Apache 2.0) von den Gründern von Confident AI. Sie bewertet den Retriever (Kontextrelevanz, Präzision, Recall) und den Generator (Antwortrelevanz, Faktentreue), bietet eine kombinierte RAGAS-Metrik und läuft über Pytest in CI/CD. Die Web-Plattform Confident AI ist optional.',
      callouts: [
        {
          type: 'Did You Know?',
          label: 'RAGAS-Ursprung',
          text: 'RAGAS (Retrieval-Augmented Generation Assessment) wurde als referenzfreies Evaluierungs-Framework entwickelt – es kann RAG-Ausgabenqualität ohne menschlich gekennzeichnete Gold-Standards bewerten.'
        }
      ],
      numberedItems: [
        'Nutzen Sie DeepEval, wenn Sie RAG-Architekturen verwenden',
        'Misst Abruf + Synthese separat',
        'Preise: Kostenlos mit optionalen bezahlten Cloud-Evaluierungen'
      ]
    },
    langsmith: {
      title: 'LangSmith: Tracing für mehrstufige Chains',
      content: '**Nutzen Sie LangSmith, wenn Sie mehrstufige Chains debuggen und Fehlerquellen finden müssen.** LangSmith verfolgt jeden LLM-Aufruf, misst Latenz und Kosten und lässt Sie in jeden Schritt hineinbohren, um Engpässe zu identifizieren. Wenn Promptfoo eine Regression kennzeichnet, zeigt LangSmith genau, wo in Ihrer Chain (Abruf → Synthese → Ranking) der Fehler auftrat. Native Integration mit [LangChain](/de/local-llms/local-ai-agents-langgraph-ollama).',
      callouts: [
        {
          type: 'Warning',
          label: 'Datenschutz',
          text: 'LangSmith ist ein Produkt von LangChain; in den Cloud-Plänen gehen Ihre Traces an von LangChain betriebene Server (Region USA oder EU). Enthalten Ihre Prompts personenbezogene oder vertrauliche Daten, prüfen Sie den Datenstandort oder die Self-Hosting-Option im Enterprise-Plan.'
        }
      ],
      numberedItems: [
        'Nutzen Sie LangSmith zum Debuggen mehrstufiger Chains',
        'Essentiell, wenn Sie LangChain verwenden',
        'Preise: kostenloser Developer-Plan (bis 5.000 Basis-Traces/Monat); Plus $39 pro Nutzer/Monat zzgl. Verbrauch'
      ]
    },
    phoenix: {
      title: 'Phoenix: Observability für LLM-Apps',
      content: '**Nutzen Sie Phoenix für Observability: Tracing und Bewertung von Prompts in einer laufenden Anwendung.** Phoenix protokolliert Prompts, Antworten, Embeddings und Latenz und unterstützt Evaluierungen, Datensätze und Experimente. Es lässt sich selbst hosten. Entwickelt wird es von Arize AI, das [2026 von Dynatrace übernommen](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) wurde; laut Dynatrace bleibt Phoenix als Open-Source-Projekt verfügbar.',
      callouts: [
        {
          type: 'Pro Tip',
          label: 'Selbst-Hosting zuerst',
          text: 'Phoenix lässt sich selbst hosten, etwa lokal mit `docker run -p 6006:6006 arizephoenix/phoenix`. Die Traces liegen dann auf Ihrer Infrastruktur; Aufrufe an Cloud-Modelle gehen weiterhin an den jeweiligen Anbieter.'
        }
      ],
      numberedItems: [
        'Nutzen Sie Phoenix für Production-Observability',
        'Kostenlos selbst hostbar; Quellcode unter Elastic License 2.0',
        'Kann selbst-gehostet oder Cloud-verwaltet sein'
      ]
    },
    promptquorum: {
      id: 'promptquorum',
      title: 'PromptQuorum: Modellvergleich vor Tests',
      content: '**Nutzen Sie PromptQuorum, um denselben Prompt mit GPT-5.6, Claude, Gemini und lokalen LLMs in einem Durchgang zu vergleichen – bevor Sie sich für Ihre Test-Suite auf ein Modell festlegen.** Es ist unser eigenes Produkt. Es ist für den Vergleich durch einen Menschen gedacht, nicht für automatische Pass/Fail-Prüfungen in der CI; nutzen Sie es zusammen mit einem Testtool.',
      numberedItems: [
        'Nutzen Sie PromptQuorum als ersten Schritt vor dem Aufbau von Promptfoo Test-Suites',
        'Vergleichen Sie 25+ Modelle nebeneinander mit Consensus-Scoring',
        'Preise: kostenlose öffentliche Beta; für Cloud-Modelle sind eigene API-Schlüssel nötig'
      ]
    },
    comparisonTable: {
      id: 'comparison-table',
      title: 'Vergleichstabelle: Funktionsmatrix',
      content: '**So unterscheiden sich die Funktionen:**',
      columns: ['Tool', 'Geschwindigkeit', 'Anwendungsfall', 'CI/CD', 'Menschliche Prüfung', 'Preis'],
      rows: [
        {
          'Tool': '[Promptfoo](https://promptfoo.dev)',
          'Geschwindigkeit': 'Sekunden',
          'Anwendungsfall': 'Unit-Tests, Regression',
          'CI/CD': '✅ Nativ',
          'Menschliche Prüfung': '✓ Web-Ansicht',
          'Preis': 'Kostenlos (MIT)'
        },
        {
          'Tool': '[Braintrust](https://braintrust.dev)',
          'Geschwindigkeit': 'Minuten–Stunden',
          'Anwendungsfall': 'Batch-Evaluierung, Freigabe',
          'CI/CD': '✓ API',
          'Menschliche Prüfung': '✅ Ja',
          'Preis': 'Kostenlos / $249/Monat'
        },
        {
          'Tool': '[DeepEval](https://deepeval.com)',
          'Geschwindigkeit': 'Minuten',
          'Anwendungsfall': 'RAG-Pipeline-Scoring',
          'CI/CD': '✓ Python',
          'Menschliche Prüfung': '✗ Nein',
          'Preis': 'Kostenlos + bezahlte Cloud'
        },
        {
          'Tool': '[LangSmith](https://smith.langchain.com)',
          'Geschwindigkeit': 'Echtzeit',
          'Anwendungsfall': 'Tracing, Debugging',
          'CI/CD': '✓ API',
          'Menschliche Prüfung': '✓ Annotation Queues',
          'Preis': 'Gratis / $39 pro Nutzer/Monat'
        },
        {
          'Tool': '[Phoenix](https://arize.com/phoenix)',
          'Geschwindigkeit': 'Echtzeit',
          'Anwendungsfall': 'Production-Überwachung',
          'CI/CD': '✓ API',
          'Menschliche Prüfung': '✓ Annotationen',
          'Preis': 'Gratis selbst gehostet (ELv2)'
        },
        {
          'Tool': '[PromptQuorum](https://www.promptquorum.com)',
          'Geschwindigkeit': 'Sekunden',
          'Anwendungsfall': 'Modellvergleich',
          'CI/CD': '✗ Nein',
          'Menschliche Prüfung': '✓ Side-by-Side',
          'Preis': 'Kostenlose Beta'
        }
      ],
      callouts: [
        {
          type: 'Best Practice',
          label: 'Stack, kein einzelnes Tool',
          text: 'Kein einzelnes Tool deckt alle Testing-Szenarien ab. Der produktionsreife Stack ist: Promptfoo (CI/CD) + Braintrust (Freigabe) + LangSmith (Debugging) + Phoenix (Monitoring).'
        }
      ]
    },
    howToChoose: {
      id: 'how-to-choose',
      title: 'Wie Sie Ihren Testing-Stack wählen',
      callouts: [
        {
          type: 'Key Point',
          label: 'Schrittweise starten',
          text: 'Ergänzen Sie Tools nacheinander. Beginnen Sie mit Promptfoo und nehmen Sie das nächste Tool erst hinzu, wenn Sie eine konkrete Lücke haben.'
        }
      ],
      numberedItems: [
        'Jeder: Starten Sie mit Promptfoo (kostenlos) in Ihrer CI/CD-Pipeline. Führen Sie Tests bei jedem Commit aus. Das ist unverzichtbar.',
        'Versand in Production: Ergänzen Sie Braintrust für finale Batch-Evaluierung mit menschlicher Freigabe vor Release.',
        'RAG-Pipelines: Ergänzen Sie DeepEval für abruf-spezifische RAGAS-Metriken. Promptfoo testet die ganze Pipeline; DeepEval diagnostiziert die Abruflschicht.',
        'Mehrstufige Chains: Ergänzen Sie LangSmith für Tracing. Wenn Promptfoo eine Regression kennzeichnet, zeigt LangSmith, wo in der Chain es brach.',
        'Production-Überwachung: Ergänzen Sie Phoenix für Echtzeit-Observability – Latenz, Kosten und Drift-Erkennung.',
        'Modellauswahl: Führen Sie PromptQuorum zuerst aus, um Modelle auf Ihren spezifischen Prompts zu vergleichen, bevor Sie Test-Suites bauen.'
      ]
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: 'Warum Prompt-Tests fehlschlagen',
      callouts: [
        {
          type: 'Warning',
          label: 'Selbstbewertung-Bias',
          text: 'Lassen Sie ein Modell möglichst nicht die eigene Ausgabe bewerten. Nutzen Sie ein anderes Modell als Judge oder kalibrieren Sie mit menschlicher Prüfung.'
        }
      ],
      mistakes: [
        {
          mistake: 'Testen nur des Happy Path',
          problem: 'In Edge Cases (leere Eingabe, sehr lange Eingabe, widersprüchliche Anweisungen) verstecken sich viele Fehler im Betrieb.',
          fix: 'Testen Sie mindestens 20 repräsentative Cases pro Szenario, inklusive adversarischer Eingaben.'
        },
        {
          mistake: 'Nicht auf Regressionen testen',
          problem: 'Eine Prompt-Änderung, die einen Fall verbessert, kann andere verschlechtern. Ohne Baseline-Vergleich liefern Sie blind aus.',
          fix: 'Führen Sie den alten Test-Set gegen jede neue Version aus. Revertieren Sie, wenn >10 % der Cases unter Threshold fallen.'
        },
        {
          mistake: 'Mit demselben LLM graden, das Sie testen',
          problem: 'Ein Modell kann den eigenen Antwortstil bevorzugen. Wenn GPT-5.6 die Ausgabe von GPT-5.6 bewertet, ist das keine unabhängige Prüfung.',
          fix: 'Nutzen Sie ein anderes Modell zum Graden. Testen Sie GPT-5.6 → graden mit Claude. Oder nutzen Sie menschliche Prüfer als Ground Truth.'
        },
        {
          mistake: 'Latenz und Kosten in der Evaluierung ignorieren',
          problem: 'Ein 10 % genauerer Prompt, der 2× langsamer ist, könnte sich nicht lohnen zu verschiffen.',
          fix: 'Verfolgen Sie Qualität, Latenz UND Kosten pro Ausgabe. Tracing-Tools wie LangSmith oder Phoenix machen Kosten und Latenz sichtbar.'
        }
      ]
    },
    relatedReading: {
      title: 'Weiterführende Lektüre',
      items: [
        '[Braintrust vs PromptHub vs Vellum vs Promptfoo: Welches nutzen?](/de/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
        '[Beste Prompt-Engineering-Tools 2026: Nach Anwendungsfall geordnet](/de/prompt-engineering/best-prompt-engineering-tools-2026)',
        '[Beste Prompt-Optimierungs-Tools für Teams 2026](/de/prompt-engineering/best-prompt-optimization-tools-for-teams)',
        '[Prompt-Engineering vs Fine-Tuning: Wie man entscheidet](/de/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        '[Manuell vs Automatisierte Prompt-Optimierung 2026](/de/prompt-engineering/manual-vs-automated-prompt-optimization)',
        '[Zero-Shot vs Few-Shot Prompting: Wann man jedes nutzt](/de/prompt-engineering/zero-shot-vs-few-shot)'
      ]
    },
    faq: {
      id: 'faq',
      title: 'Häufig gestellte Fragen',
      faqs: [
        {
          q: 'Was ist Prompt-Testing?',
          a: 'Prompt-Testing prüft, ob die LLM-Ausgaben einer Referenzantwort entsprechen oder eine LLM-as-Judge-Regel erfüllen. Schnelle Tests (Unit) prüfen einen Prompt in Sekunden. Langsame Tests (Batch) evaluieren einen Datensatz offline in Minuten oder Stunden.'
        },
        {
          q: 'Wann sollte ich Prompts testen?',
          a: 'Testen Sie jedes Mal, wenn Sie einen Prompt ändern, besonders vor dem Produktivdeployment. Nutzen Sie CI/CD-Testing bei jedem Commit und Batch-Evaluierung für finale Freigabe.'
        },
        {
          q: 'Was ist der Unterschied zwischen Promptfoo und Braintrust?',
          a: 'Promptfoo ist ein Open-Source-CLI-Tool, das auf Konfigurationsdateien und CI/CD-Pipelines ausgelegt ist. Braintrust ist eine gehostete Plattform für Experimente auf Datensätzen mit LLM-Judges, menschlicher Prüfung und gemeinsamer Weboberfläche. Beide können in der CI laufen.'
        },
        {
          q: 'Was sind RAGAS-Metriken?',
          a: 'RAGAS ist ein Satz von Metriken für RAG-Pipelines. In DeepEval ist der RAGAS-Wert der Durchschnitt aus Antwortrelevanz, Faktentreue, Kontextpräzision und Kontext-Recall.'
        },
        {
          q: 'Kann ich mehrere Tools zusammen nutzen?',
          a: 'Ja. Nutzen Sie Promptfoo in CI/CD für schnelles Feedback, Braintrust für finale Batch-Evaluierung, DeepEval für RAG-Metriken und LangSmith für Tracing mehrstufiger Chains.'
        },
        {
          q: 'Welches Tool ist kostenlos?',
          a: 'Promptfoo ist Open-Source und kostenlos. DeepEval ist kostenlos mit optionalen bezahlten Cloud-Evaluierungen. Phoenix ist Open-Source und kostenlos. Braintrust und LangSmith bieten kostenlose Tiers. Phoenix steht unter der Elastic License 2.0, die keine von der OSI anerkannte Open-Source-Lizenz ist.'
        },
        {
          q: 'Wie richte ich Promptfoo in CI/CD ein?',
          a: 'Schreiben Sie eine YAML-Konfiguration mit Ihren Prompts und Test-Cases, führen Sie promptfoo eval in Ihrer CI-Pipeline (GitHub Actions, GitLab CI) aus und lassen Sie den Build fehlschlagen, wenn Scores unter einen Schwellenwert fallen.'
        },
        {
          q: 'Was ist ein LLM-as-Judge?',
          a: 'Ein LLM-as-Judge nutzt ein anderes LLM (GPT-5.6, Claude) zur Bewertung Ihrer Ausgabe gegen eine Richtlinie. Dies skaliert Evaluierungen ohne menschliche Prüfung, kann aber verzerrt sein. Die meisten Tools unterstützen dies.'
        },
        {
          q: 'Muss ich bei der Verwendung von Prompt-Testing-Tools die DSGVO beachten?',
          a: 'Ja, sobald Testdaten personenbezogene Daten enthalten. Wenn ein externer Dienst diese Daten für Sie verarbeitet, regelt Art. 28 DSGVO die Auftragsverarbeitung. Promptfoo läuft auf Ihrem Rechner, sendet Prompts aber an das konfigurierte Modell; bei einem Cloud-Modell verlassen die Daten also Ihre Umgebung. Verwenden Sie anonymisierte Testdaten oder ein lokales Modell und klären Sie Einzelfälle mit Ihrem Datenschutzbeauftragten.'
        },
        {
          q: 'Sind Prompt-Testing-Tools für den deutschen Mittelstand geeignet?',
          a: 'Für viele Teams ja. Promptfoo ist kostenlos, Open Source (MIT-Lizenz), läuft lokal und in CI/CD. Ob Daten Ihre Infrastruktur verlassen, hängt vom gewählten Modell ab: Mit einem lokalen Modell bleiben Prompts im Haus. Bei mehrstufigen Pipelines können Sie später ein Tracing-Tool wie LangSmith ergänzen.'
        }, { q: 'Promptfoo oder DeepEval: Was sollte ich nutzen?', a: 'Nutzen Sie Promptfoo, wenn Sie Tests in einer YAML-Datei definieren und per Kommandozeile gegen mehrere Modelle ausführen wollen. Nutzen Sie DeepEval, wenn Ihr Team in Python arbeitet und Tests im Pytest-Stil mit fertigen RAG-Metriken möchte. Beide sind Open Source und laufen in CI/CD.' }, { q: 'Haben einige dieser Tools den Eigentümer gewechselt?', a: 'Ja. OpenAI hat im März 2026 die Übernahme von Promptfoo angekündigt; laut Promptfoo bleibt es Open Source unter MIT-Lizenz. Dynatrace hat 2026 die Übernahme von Arize AI, dem Unternehmen hinter Phoenix, abgeschlossen und erklärt, dass Phoenix ein Open-Source-Projekt bleibt.' }
      ]
    },
    sources: {
      title: 'Quellen',
      items: [
        '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — Open-Source CI/CD Prompt-Testing-Framework; Grundlage für Geschwindigkeits- und Funktionsansprüche',
        '[Braintrust Documentation](https://docs.braintrust.dev) — Batch-Evaluierungs-Plattform; Grundlage für menschliche Prüfung und LLM-Judge-Ansprüche',
        '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — Bestandteile des RAGAS-Werts',
        '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — LangChain Tracing und Debugging; Grundlage für mehrstufige Chain-Ansprüche',
        '[Phoenix](https://arize.com/docs/phoenix) — Funktionen für Tracing, Evaluierung und Annotation', '[OpenAI: Übernahme von Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — Ankündigung der Übernahme', '[Dynatrace: Übernahme von Arize abgeschlossen](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — Eigentümer und Status von Phoenix', '[Braintrust-Preise](https://www.braintrust.dev/pricing) — Planlimits und Preise', '[LangSmith-Preise](https://www.langchain.com/pricing) — Planlimits und Preise'
      ]
    }
  }
}, es: {
  theme: 'Tools & Platforms',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-es.webp',
  title: 'Herramientas de testing y evaluación de prompts 2026: Promptfoo vs Braintrust vs DeepEval',
  seoTitle: 'Herramientas de testing y evaluación de prompts 2026: Promptfoo vs Braintrust vs DeepEval',
  metaDescription: 'Prompt test: compara Promptfoo, Braintrust, DeepEval, LangSmith y Phoenix. Qué herramienta mide el rendimiento de tus prompts en cada fase.',
  ogTitle: 'Promptfoo, Braintrust o DeepEval: ¿qué test de prompts necesitas?',
  ogDescription: 'Tests CI/CD rápidos vs evals batch vs scoring RAG vs tracing vs monitorización. 5 herramientas, 5 tareas. Tabla comparativa incluida.',
  twitterTitle: 'Herramientas de testing de prompts 2026: la pipeline de 5 etapas comparada',
  twitterDescription: 'Que un modelo puntúe su propia respuesta no es una comprobación independiente. El stack comparado: Promptfoo → Braintrust → DeepEval → LangSmith → Phoenix.',
  intro: '**El testing de prompts tiene dos tareas: tests de regresión rápidos en cada commit (Promptfoo) y evaluaciones más profundas sobre datasets grandes con revisión humana (Braintrust).** Promptfoo se ejecuta en CI/CD y avisa de regresiones antes del merge.\n\n**Braintrust combina puntuadores automáticos con revisión humana.** DeepEval añade métricas RAG, incluida una puntuación RAGAS. Esta guía muestra cuándo usar cada uno y cómo funcionan juntos.',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '8 min de lectura',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'Intermediate',
  primaryTerm: 'herramientas de testing de prompts',
  audience: 'Ingenieros DevOps, ingenieros ML y equipos de plataforma que construyen pipelines de testing LLM',
  aboutTopics: ['testing de prompts', 'evaluación', 'testing CI/CD', 'testing de regresión'],
  toc: [
    { label: 'Puntos clave', anchor: 'key-takeaways' },
    { label: '¿Por qué testear prompts?', anchor: 'why-test-prompts' },
    { label: 'Promptfoo: testing CI/CD rápido', anchor: 'promptfoo-fast-cicd-testing' },
    { label: 'Braintrust: evals batch lentos', anchor: 'braintrust-slow-batch-evaluations' },
    { label: 'DeepEval: RAGAS para pipelines RAG', anchor: 'deepeval-ragas-for-rag-pipelines' },
    { label: 'LangSmith: tracing de cadenas multi-paso', anchor: 'langsmith-tracing-multi-step-chains' },
    { label: 'Phoenix: observabilidad para apps LLM', anchor: 'phoenix-observability-for-llm-apps' },
    { label: 'PromptQuorum: comparación de modelos antes de los tests', anchor: 'promptquorum' },
    { label: 'Tabla comparativa', anchor: 'comparison-table' },
    { label: 'Cómo elegir', anchor: 'how-to-choose' },
    { label: '¿Por qué fallan los tests de prompts?', anchor: 'common-mistakes' },
    { label: 'Lecturas relacionadas', anchor: 'related-reading' },
    { label: 'FAQ', anchor: 'faq' },
    { label: 'Fuentes', anchor: 'sources' }
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Herramientas de testing de prompts 2026: Promptfoo, Braintrust, DeepEval',
    description: 'En qué se diferencian Promptfoo, Braintrust, DeepEval, LangSmith y Phoenix: tests de regresión en CI/CD, evaluación con revisión humana, métricas RAG, trazas y monitorización.',
    datePublished: '2026-04-10',
    dateModified: '2026-12-11',
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    url: 'https://www.promptquorum.com/es/prompt-engineering/best-prompt-testing-evaluation-tools',
    inLanguage: 'es',
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] },
    educationalLevel: 'Intermediate',
    proficiencyLevel: 'Intermediate',
    about: [
      { '@type': 'Thing', 'name': 'Prompt Testing' },
      { '@type': 'Thing', 'name': 'LLM Evaluation' },
      { '@type': 'Thing', 'name': 'CI/CD Testing' }
    ]
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'es',
    mainEntity: [
      { '@type': 'Question', name: '¿Qué es el testing de prompts?', acceptedAnswer: { '@type': 'Answer', text: 'El testing de prompts verifica que tus outputs de LLM coincidan con una respuesta de referencia o pasen una regla LLM-as-judge. Los tests rápidos (unitarios) comprueban un solo prompt en segundos. Los tests lentos (batch) evalúan un dataset offline en minutos u horas.' } },
      { '@type': 'Question', name: '¿Cuándo debo testear prompts?', acceptedAnswer: { '@type': 'Answer', text: 'Testea siempre que cambies un prompt, especialmente antes de desplegar en producción. Usa testing CI/CD en cada commit y evaluación batch para la aprobación final.' } },
      { '@type': 'Question', name: '¿Cuál es la diferencia entre Promptfoo y Braintrust?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo es una herramienta CLI open source basada en archivos de configuración y pipelines CI/CD. Braintrust es una plataforma alojada para experimentos sobre datasets con jueces LLM, revisión humana y una interfaz web compartida. Ambas pueden ejecutarse en CI.' } },
      { '@type': 'Question', name: '¿Qué son las métricas RAGAS?', acceptedAnswer: { '@type': 'Answer', text: 'RAGAS es un conjunto de métricas para pipelines RAG. En DeepEval, la puntuación RAGAS es la media de relevancia de la respuesta, fidelidad, precisión del contexto y recall del contexto.' } },
      { '@type': 'Question', name: '¿Puedo usar múltiples herramientas juntas?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. Usa Promptfoo en CI/CD para feedback rápido, Braintrust para evaluación batch final, DeepEval para métricas RAG y LangSmith para tracing de cadenas multi-paso.' } },
      { '@type': 'Question', name: '¿Qué herramienta es gratuita?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo es open-source y gratuito. DeepEval es gratuito con evals cloud de pago opcionales. Phoenix es open-source y gratuito. Braintrust y LangSmith ofrecen tiers gratuitos. Phoenix usa la Elastic License 2.0, que no es una licencia open source aprobada por la OSI.' } },
      { '@type': 'Question', name: '¿Cómo configuro Promptfoo en CI/CD?', acceptedAnswer: { '@type': 'Answer', text: 'Escribe una configuración YAML con tus prompts y casos de test, ejecuta promptfoo eval en tu pipeline CI (GitHub Actions, GitLab CI) y falla el build si los scores caen por debajo de un umbral.' } },
      { '@type': 'Question', name: '¿Qué es un LLM-as-judge?', acceptedAnswer: { '@type': 'Answer', text: 'Un LLM-as-judge usa otro LLM (GPT-5.6, Claude) para puntuar tu output según una rúbrica. Escala la evaluación sin revisión humana, pero puede tener sesgo. La mayoría de herramientas lo soportan.' } }, { '@type': 'Question', name: 'Promptfoo vs DeepEval: ¿cuál uso?', acceptedAnswer: { '@type': 'Answer', text: 'Usa Promptfoo si quieres definir los tests en un archivo YAML y ejecutarlos desde la línea de comandos contra varios modelos. Usa DeepEval si tu equipo trabaja en Python y quiere tests al estilo Pytest con métricas RAG ya preparadas. Ambos son open source y funcionan en CI/CD.' } }, { '@type': 'Question', name: '¿Alguna de estas herramientas ha cambiado de dueño?', acceptedAnswer: { '@type': 'Answer', text: 'Sí. OpenAI anunció en marzo de 2026 que va a adquirir Promptfoo, y Promptfoo indica que sigue siendo open source con licencia MIT. Dynatrace completó en 2026 la compra de Arize AI, la empresa detrás de Phoenix, y afirma que Phoenix sigue siendo un proyecto open source.' } }
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'es',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Promptfoo: testing CI/CD rápido', url: 'https://promptfoo.dev' },
      { '@type': 'ListItem', position: 2, name: 'Braintrust: evals batch lentos', url: 'https://braintrust.dev' },
      { '@type': 'ListItem', position: 3, name: 'DeepEval: RAGAS para pipelines RAG', url: 'https://deepeval.com' },
      { '@type': 'ListItem', position: 4, name: 'LangSmith: tracing de cadenas multi-paso', url: 'https://smith.langchain.com' },
      { '@type': 'ListItem', position: 5, name: 'Phoenix: observabilidad para apps LLM', url: 'https://arize.com/phoenix' }
    ]
  },
  howToSchema: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'Cómo elegir tu stack de testing de prompts',
    'description': 'Una guía de 6 pasos para seleccionar la combinación correcta de herramientas de testing de prompts para tu aplicación LLM.',
    'step': [
      { '@type': 'HowToStep', 'position': 1, 'name': 'Empieza con Promptfoo', 'text': 'Todos: empieza con Promptfoo (gratis) en tu pipeline CI/CD. Ejecuta tests en cada commit. Esto es innegociable.' },
      { '@type': 'HowToStep', 'position': 2, 'name': 'Añade Braintrust para aprobación en producción', 'text': 'Desplegando en producción: añade Braintrust para eval batch final con aprobación humana antes del lanzamiento.' },
      { '@type': 'HowToStep', 'position': 3, 'name': 'Añade DeepEval para pipelines RAG', 'text': 'Pipelines RAG: añade DeepEval para métricas RAGAS específicas de recuperación.' },
      { '@type': 'HowToStep', 'position': 4, 'name': 'Añade LangSmith para cadenas multi-paso', 'text': 'Cadenas multi-paso: añade LangSmith para tracing. Cuando Promptfoo detecta una regresión, LangSmith muestra dónde se rompió la cadena.' },
      { '@type': 'HowToStep', 'position': 5, 'name': 'Añade Phoenix para monitorización en producción', 'text': 'Monitorización en producción: añade Phoenix para observabilidad en tiempo real — latencia, coste y detección de deriva.' },
      { '@type': 'HowToStep', 'position': 6, 'name': 'Usa PromptQuorum para selección de modelo', 'text': 'Selección de modelo: ejecuta PromptQuorum primero para comparar modelos en tus prompts específicos antes de construir suites de test.' }
    ]
  },
  sections: {
    keyTakeaways: {
      isTldr: true,
      items: [
        'Usa Promptfoo para testing CI/CD (segundos, open-source, detecta regresiones)',
        'Usa Braintrust para la evaluación final (datasets grandes, puntuación humana y de LLM, comparación con la línea base)',
        'Usa DeepEval para evals específicos de RAG (métricas RAGAS, recuperación + contexto + síntesis)',
        'Usa LangSmith para tracing (depura cadenas multi-paso, entiende la causa raíz del fallo)',
        'Usa PromptQuorum para comparación multi-modelo (qué modelo testear, lado a lado en segundos)',
        'Combina herramientas: Promptfoo en CI → Braintrust para aprobación → LangSmith para depuración',
        'LLM-as-judge escala evals sin humanos pero puede tener sesgo — valida contra gold standard'
      ]
    },
    whyTestPrompts: {
      title: '¿Por qué testear prompts?',
      content: '**Esta guía se centra exclusivamente en herramientas de testing y evaluación.** Para el panorama completo de herramientas de prompt engineering, consulta [Mejores herramientas de prompt engineering 2026](/es/prompt-engineering/best-prompt-engineering-tools-2026). Para características de colaboración en equipo, consulta [Mejores herramientas de optimización de prompts para equipos](/es/prompt-engineering/best-prompt-optimization-tools-for-teams).\n\n**Un cambio de prompt puede romper producción.** Una sola reformulación puede reducir la precisión, dejar fuera casos límite o cambiar el tono. El testing detecta esas regresiones antes de que lleguen a los usuarios. Dos flujos se complementan: tests rápidos en CI/CD (conjunto pequeño, automatizados) y evaluaciones batch más amplias con revisión humana antes de una versión. Sin testing no puedes iterar con seguridad.',
      snippets: [
        { type: 'in-one-sentence', text: 'El testing de prompts es la verificación automatizada de que los outputs de LLM cumplen un umbral de calidad antes de desplegarlos.' },
        { type: 'in-plain-terms', text: 'Piénsalo como tests unitarios para tus prompts: defines qué aspecto tiene "correcto" y luego ejecutas cada commit a través de ese estándar.' }
      ],
      callouts: [
        { type: 'Warning', label: 'No te saltes el testing', text: 'Desplegar sin tests de prompts significa enterarte de las regresiones por los usuarios y no por el CI. Unos pocos casos de test por prompt ya son mejor que ninguno.' }
      ]
    },
    promptfoo: {
      title: 'Promptfoo: testing CI/CD rápido',
      content: '**Promptfoo es open-source, CLI-first y construido para pipelines CI/CD.** Se ejecuta en segundos, detecta regresiones en cada commit y falla el build si los scores caen. Escribe una configuración YAML con prompts y casos de test, ejecuta promptfoo eval y obtén un score. Promptfoo soporta similitud de cadenas, regex, LLM-as-judge y graders personalizados. OpenAI [anunció en marzo de 2026](https://openai.com/index/openai-to-acquire-promptfoo/) que va a adquirir Promptfoo; el proyecto indica que sigue siendo open source con licencia MIT.',
      snippets: [
        { type: 'in-one-sentence', text: 'Promptfoo es una herramienta CLI gratuita y open-source que ejecuta tests de regresión de prompts en pipelines CI/CD en segundos.' }
      ],
      callouts: [
        { type: 'Pro Tip', label: 'Empieza aquí', text: 'Promptfoo es un camino corto hacia el testing de prompts en CI/CD: un archivo YAML y un comando CLI que puedes añadir a un pipeline de GitHub Actions existente.' }
      ],
      numberedItems: [
        'Usa Promptfoo si despliegas frecuentemente (diariamente/semanalmente)',
        'Ideal para conjuntos de test pequeños (100–500 casos)',
        'Precios: Gratis (open-source, licencia MIT)'
      ]
    },
    braintrust: {
      title: 'Braintrust: evals batch lentos',
      content: '**Usa Braintrust si necesitas revisión humana y seguimiento de una línea base antes de producción.** Es una plataforma alojada para ejecutar experimentos sobre datasets, puntuar respuestas con código, jueces LLM o revisores humanos, comparar ejecuciones lado a lado y detectar regresiones frente a la línea base. Las evaluaciones también pueden ejecutarse en CI/CD. La duración depende del tamaño del dataset, la latencia del modelo y la revisión manual.',
      numberedItems: [
        'Usa Braintrust para aprobación final antes del lanzamiento',
        'Ideal para conjuntos de test grandes (1.000+) y revisión humana',
        'Precios: plan Starter gratuito (1 GB de datos procesados y 10.000 puntuaciones al mes); Pro $249/mes'
      ]
    },
    deepeval: {
      title: 'DeepEval: RAGAS para pipelines RAG',
      content: '**Usa DeepEval si construyes [pipelines RAG](/es/prompt-engineering/rag-explained) y necesitas puntuaciones separadas para recuperación y generación.** DeepEval es una biblioteca Python open source (Apache 2.0) de los fundadores de Confident AI. Puntúa el recuperador (relevancia, precisión y recall del contexto) y el generador (relevancia y fidelidad de la respuesta), ofrece una métrica RAGAS combinada y se ejecuta en CI/CD con Pytest. La plataforma web Confident AI es opcional.',
      numberedItems: [
        'Usa DeepEval si usas arquitecturas RAG',
        'Mide recuperación + síntesis por separado',
        'Precios: Gratis con evals cloud de pago opcionales'
      ]
    },
    langsmith: {
      title: 'LangSmith: tracing de cadenas multi-paso',
      content: '**Usa LangSmith si necesitas depurar cadenas multi-paso y encontrar dónde ocurren los fallos.** LangSmith traza cada llamada LLM, mide latencia y coste, y te permite profundizar en cada paso para identificar cuellos de botella. Cuando Promptfoo detecta una regresión, LangSmith muestra exactamente dónde en tu cadena (recuperación → síntesis → ranking) ocurrió el fallo. Integración nativa con [LangChain](/es/local-llms/local-ai-agents-langgraph-ollama).',
      callouts: [
        { type: 'Warning', label: 'Privacidad de datos', text: 'LangSmith es un producto de LangChain y sus planes en la nube envían tus trazas a servidores gestionados por LangChain (región de EE. UU. o UE). Si tus prompts contienen datos personales o propietarios, revisa la ubicación de los datos o la opción autoalojada del plan Enterprise.' }
      ],
      numberedItems: [
        'Usa LangSmith para depurar cadenas multi-paso',
        'Esencial si usas LangChain',
        'Precios: plan Developer gratuito (hasta 5.000 trazas base al mes); Plus $39 por usuario/mes más consumo'
      ]
    },
    phoenix: {
      title: 'Phoenix: observabilidad para apps LLM',
      content: '**Usa Phoenix si necesitas observabilidad: trazar y evaluar prompts en una aplicación en marcha.** Phoenix registra prompts, respuestas, embeddings y latencia, y admite evaluaciones, datasets y experimentos. Se puede autoalojar. Lo desarrolla Arize AI, [adquirida por Dynatrace en 2026](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize); Dynatrace afirma que Phoenix sigue disponible como proyecto open source.',
      numberedItems: [
        'Usa Phoenix para observabilidad en producción',
        'Gratis en autoalojamiento; código disponible bajo Elastic License 2.0',
        'Puede ser self-hosted o gestionado en la nube'
      ]
    },
    promptquorum: {
      id: 'promptquorum',
      title: 'PromptQuorum: comparación multi-modelo antes de los tests',
      content: '**Usa PromptQuorum para comparar el mismo prompt en GPT-5.6, Claude, Gemini y LLMs locales en un solo envío, antes de elegir un modelo para tu suite de tests.** Es nuestro propio producto. Está pensado para que una persona compare respuestas, no para bloquear un build en CI, así que úsalo junto a una herramienta de testing.',
      numberedItems: [
        'Usa PromptQuorum como primer paso antes de configurar suites de test de Promptfoo',
        'Compara 25+ modelos lado a lado con scoring por consenso',
        'Precios: beta pública gratuita; los modelos en la nube requieren tus propias claves API'
      ]
    },
    comparisonTable: {
      id: 'comparison-table',
      title: 'Tabla comparativa: matriz de características',
      content: '**Este es el desglose de características:**',
      columns: ['Herramienta', 'Velocidad', 'Caso de uso', 'CI/CD', 'Revisión humana', 'Precios'],
      rows: [
        { Herramienta: '[Promptfoo](https://promptfoo.dev)', Velocidad: 'Segundos', 'Caso de uso': 'Tests unitarios, regresión', 'CI/CD': '✅ Nativo', 'Revisión humana': '✓ Visor web', Precios: 'Gratis (MIT)' },
        { Herramienta: '[Braintrust](https://braintrust.dev)', Velocidad: 'Minutos–horas', 'Caso de uso': 'Eval batch, aprobación', 'CI/CD': '✓ API', 'Revisión humana': '✅ Sí', Precios: 'Gratis / $249/mes' },
        { Herramienta: '[DeepEval](https://deepeval.com)', Velocidad: 'Minutos', 'Caso de uso': 'Scoring de pipelines RAG', 'CI/CD': '✓ Python', 'Revisión humana': '✗ No', Precios: 'Gratis + cloud de pago' },
        { Herramienta: '[LangSmith](https://smith.langchain.com)', Velocidad: 'Tiempo real', 'Caso de uso': 'Tracing, depuración', 'CI/CD': '✓ API', 'Revisión humana': '✓ Colas de anotación', Precios: 'Gratis / $39 por usuario/mes' },
        { Herramienta: '[Phoenix](https://arize.com/phoenix)', Velocidad: 'Tiempo real', 'Caso de uso': 'Monitorización en producción', 'CI/CD': '✓ API', 'Revisión humana': '✓ Anotaciones', Precios: 'Gratis autoalojado (ELv2)' },
        { Herramienta: '[PromptQuorum](https://www.promptquorum.com)', Velocidad: 'Segundos', 'Caso de uso': 'Comparación multi-modelo', 'CI/CD': '✗ No', 'Revisión humana': '✓ Lado a lado', Precios: 'Beta gratuita' }
      ]
    },
    howToChoose: {
      id: 'how-to-choose',
      title: 'Cómo elegir tu stack de testing',
      numberedItems: [
        'Todos: empieza con Promptfoo (gratis) en tu pipeline CI/CD. Ejecuta tests en cada commit. Esto es innegociable.',
        'Desplegando en producción: añade Braintrust para eval batch final con aprobación humana antes del lanzamiento.',
        'Pipelines RAG: añade DeepEval para métricas RAGAS específicas de recuperación. Promptfoo testea toda la pipeline; DeepEval diagnostica la capa de recuperación.',
        'Cadenas multi-paso: añade LangSmith para tracing. Cuando Promptfoo detecta una regresión, LangSmith muestra dónde se rompió en la cadena.',
        'Monitorización en producción: añade Phoenix para observabilidad en tiempo real — latencia, coste y detección de deriva.',
        'Selección de modelo: ejecuta PromptQuorum primero para comparar modelos en tus prompts específicos antes de construir suites de test.'
      ]
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: '¿Por qué fallan los tests de prompts?',
      mistakes: [
        { mistake: 'Testear solo el happy path', problem: 'Muchos fallos en producción se esconden en los casos límite (entrada vacía, entrada muy larga, instrucciones contradictorias).', fix: 'Testea al menos 20 casos representativos por escenario, incluyendo entradas adversariales.' },
        { mistake: 'No testear regresiones', problem: 'Un cambio de prompt que mejora un caso puede romper otros. Sin comparación de baseline, despliegas a ciegas.', fix: 'Ejecuta el conjunto de tests antiguo contra cada nueva versión. Revierte si más del 10% de los casos caen por debajo del umbral.' },
        { mistake: 'Puntuar con el mismo LLM que estás testeando', problem: 'Un modelo puede favorecer su propio estilo de respuesta. Que GPT-5.6 puntúe la salida de GPT-5.6 no es una verificación independiente.', fix: 'Usa un modelo diferente para puntuar. Testea GPT-5.6 → puntúa con Claude. O usa jueces humanos para el ground truth.' },
        { mistake: 'Ignorar la latencia y el coste en la evaluación', problem: 'Un prompt un 10% más preciso que es 2× más lento puede no valer la pena desplegar.', fix: 'Sigue la calidad, la latencia Y el coste por respuesta. Herramientas de trazas como LangSmith o Phoenix muestran coste y latencia.' }
      ]
    },
    relatedReading: {
      title: 'Lecturas relacionadas',
      items: [
        '[Braintrust vs PromptHub vs Vellum vs Promptfoo: ¿cuál usar?](/es/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
        '[Mejores herramientas de prompt engineering 2026: clasificadas por caso de uso](/es/prompt-engineering/best-prompt-engineering-tools-2026)',
        '[Mejores herramientas de optimización de prompts para equipos 2026](/es/prompt-engineering/best-prompt-optimization-tools-for-teams)',
        '[Prompt engineering vs fine-tuning: cómo decidir](/es/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        '[Optimización manual vs automatizada de prompts 2026](/es/prompt-engineering/manual-vs-automated-prompt-optimization)',
        '[Zero-Shot vs Few-Shot Prompting: cuándo usar cada uno](/es/prompt-engineering/zero-shot-vs-few-shot)'
      ]
    },
    faq: {
      id: 'faq',
      title: 'Frequently Asked Questions',
      faqs: [
        { q: '¿Qué es el testing de prompts?', a: 'El testing de prompts verifica que tus outputs de LLM coincidan con una respuesta de referencia o pasen una regla LLM-as-judge. Los tests rápidos (unitarios) comprueban un solo prompt en segundos. Los tests lentos (batch) evalúan un dataset offline en minutos u horas.' },
        { q: '¿Cuándo debo testear prompts?', a: 'Testea siempre que cambies un prompt, especialmente antes de desplegar en producción. Usa testing CI/CD en cada commit y evaluación batch para la aprobación final.' },
        { q: '¿Cuál es la diferencia entre Promptfoo y Braintrust?', a: 'Promptfoo es una herramienta CLI open source basada en archivos de configuración y pipelines CI/CD. Braintrust es una plataforma alojada para experimentos sobre datasets con jueces LLM, revisión humana y una interfaz web compartida. Ambas pueden ejecutarse en CI.' },
        { q: '¿Qué son las métricas RAGAS?', a: 'RAGAS es un conjunto de métricas para pipelines RAG. En DeepEval, la puntuación RAGAS es la media de relevancia de la respuesta, fidelidad, precisión del contexto y recall del contexto.' },
        { q: '¿Puedo usar múltiples herramientas juntas?', a: 'Sí. Usa Promptfoo en CI/CD para feedback rápido, Braintrust para evaluación batch final, DeepEval para métricas específicas de RAG y LangSmith para tracing de cadenas multi-paso.' },
        { q: '¿Qué herramienta es gratuita?', a: 'Promptfoo es open-source y gratuito. DeepEval es gratuito con evals cloud de pago opcionales. Phoenix es open-source y gratuito. Braintrust y LangSmith ofrecen tiers gratuitos. Phoenix usa la Elastic License 2.0, que no es una licencia open source aprobada por la OSI.' },
        { q: '¿Cómo configuro Promptfoo en CI/CD?', a: 'Escribe una configuración YAML con tus prompts y casos de test, ejecuta promptfoo eval en tu pipeline CI (GitHub Actions, GitLab CI) y falla el build si los scores caen por debajo de un umbral.' },
        { q: '¿Qué es un LLM-as-judge?', a: 'Un LLM-as-judge usa otro LLM (GPT-5.6, Claude) para puntuar tu output según una rúbrica. Escala la evaluación sin revisión humana, pero puede tener sesgo. La mayoría de herramientas lo soportan.' }, { q: 'Promptfoo vs DeepEval: ¿cuál uso?', a: 'Usa Promptfoo si quieres definir los tests en un archivo YAML y ejecutarlos desde la línea de comandos contra varios modelos. Usa DeepEval si tu equipo trabaja en Python y quiere tests al estilo Pytest con métricas RAG ya preparadas. Ambos son open source y funcionan en CI/CD.' }, { q: '¿Alguna de estas herramientas ha cambiado de dueño?', a: 'Sí. OpenAI anunció en marzo de 2026 que va a adquirir Promptfoo, y Promptfoo indica que sigue siendo open source con licencia MIT. Dynatrace completó en 2026 la compra de Arize AI, la empresa detrás de Phoenix, y afirma que Phoenix sigue siendo un proyecto open source.' }
      ]
    },
    sources: {
      title: 'Fuentes',
      items: [
        '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — framework de testing de prompts CI/CD open-source; base para afirmaciones de velocidad y características',
        '[Braintrust Documentation](https://docs.braintrust.dev) — plataforma de evaluación batch; base para afirmaciones de revisión humana y jueces LLM',
        '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — qué compone la puntuación RAGAS',
        '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — tracing y depuración de LangChain; base para afirmaciones de cadenas multi-paso',
        '[Phoenix](https://arize.com/docs/phoenix) — funciones de trazas, evaluación y anotación', '[OpenAI: adquisición de Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — anuncio de la compra', '[Dynatrace: compra de Arize completada](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — propiedad y estado de Phoenix', '[Precios de Braintrust](https://www.braintrust.dev/pricing) — límites y precios de los planes', '[Precios de LangSmith](https://www.langchain.com/pricing) — límites y precios de los planes'
      ]
    }
  }
}, ar: {
  theme: 'Tools & Platforms',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-ar.webp',
  title: 'أدوات اختبار وتقييم البرامج النصية 2026: Promptfoo مقابل Braintrust مقابل DeepEval',
  seoTitle: 'اختبار البرومبت 2026: Promptfoo وBraintrust',
  metaDescription: 'Promptfoo يكتشف التراجعات في ثوانٍ (مجاني). Braintrust ينفّذ تقييمات دفعية مع محكّمين بشريين (فئة مجانية؛ 249 دولارًا/شهر للنسخة الاحترافية). DeepEval يقيس RAG بمعايير RAGAS.',
  ogTitle: 'Promptfoo أم Braintrust أم DeepEval: أي اختبار للبرامج النصية تحتاج؟',
  ogDescription: 'اختبارات CI/CD السريعة مقابل التقييمات الدفعية مقابل تسجيل RAG مقابل التتبع مقابل المراقبة. 5 أدوات، 5 مهام. جدول مقارنة مرفق.',
  twitterTitle: 'أدوات اختبار البرامج النصية 2026: خط الأنابيب من 5 مراحل مقارنةً',
  twitterDescription: 'تقييم النموذج لإجابته ليس تحققًا مستقلًا. مقارنة المكدس: Promptfoo ← Braintrust ← DeepEval ← LangSmith ← Phoenix.',
  intro: '**لاختبار البرامج النصية مهمتان: اختبارات تراجع سريعة مع كل عملية إيداع (Promptfoo)، وتقييمات أعمق على مجموعات بيانات أكبر مع مراجعة بشرية (Braintrust).** يعمل Promptfoo ضمن CI/CD وينبّه إلى التراجعات قبل الدمج.\n\n**يجمع Braintrust بين التقييم الآلي والمراجعة البشرية.** ويضيف DeepEval معايير RAG، ومنها درجة RAGAS. يوضح هذا الدليل متى تستخدم كلًا منها وكيف تعمل معًا.',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '٨ دقائق للقراءة',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'متوسط',
  primaryTerm: 'أدوات اختبار البرامج النصية',
  audience: 'مهندسو DevOps ومهندسو التعلم الآلي وفرق المنصات الذين يبنون خطوط أنابيب اختبار نماذج اللغة الكبيرة',
  aboutTopics: ['اختبار البرامج النصية', 'التقييم', 'اختبار CI/CD', 'اختبار التراجع'],
  toc: [
    { label: 'النقاط الرئيسية', anchor: 'key-takeaways' },
    { label: 'لماذا نختبر البرامج النصية؟', anchor: 'why-test-prompts' },
    { label: 'Promptfoo: اختبار CI/CD السريع', anchor: 'promptfoo-fast-cicd-testing' },
    { label: 'Braintrust: التقييمات الدفعية البطيئة', anchor: 'braintrust-slow-batch-evaluations' },
    { label: 'DeepEval: RAGAS لخطوط RAG', anchor: 'deepeval-ragas-for-rag-pipelines' },
    { label: 'LangSmith: تتبع السلاسل متعددة الخطوات', anchor: 'langsmith-tracing-multi-step-chains' },
    { label: 'Phoenix: قابلية المراقبة لتطبيقات LLM', anchor: 'phoenix-observability-for-llm-apps' },
    { label: 'PromptQuorum: مقارنة النماذج قبل الاختبارات', anchor: 'promptquorum' },
    { label: 'جدول المقارنة', anchor: 'comparison-table' },
    { label: 'كيفية الاختيار', anchor: 'how-to-choose' },
    { label: 'لماذا تفشل اختبارات البرامج النصية؟', anchor: 'common-mistakes' },
    { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    { label: 'الأسئلة الشائعة', anchor: 'faq' },
    { label: 'المصادر', anchor: 'sources' }
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'أدوات اختبار البرامج النصية 2026: Promptfoo، Braintrust، DeepEval',
    description: 'الفروق بين Promptfoo وBraintrust وDeepEval وLangSmith وPhoenix: اختبارات التراجع في CI/CD، والتقييم مع مراجعة بشرية، ومعايير RAG، والتتبع والمراقبة.',
    datePublished: '2026-04-10',
    dateModified: '2026-12-11',
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    url: 'https://www.promptquorum.com/ar/prompt-engineering/best-prompt-testing-evaluation-tools',
    inLanguage: 'ar',
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] },
    educationalLevel: 'Intermediate',
    proficiencyLevel: 'Intermediate',
    about: [
      { '@type': 'Thing', 'name': 'Prompt Testing' },
      { '@type': 'Thing', 'name': 'LLM Evaluation' },
      { '@type': 'Thing', 'name': 'CI/CD Testing' }
    ]
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'ar',
    mainEntity: [
      { '@type': 'Question', name: 'ما هو اختبار البرامج النصية؟', acceptedAnswer: { '@type': 'Answer', text: 'يتحقق اختبار البرامج النصية من أن مخرجات نموذج اللغة الكبير تتطابق مع إجابة مرجعية أو تجتاز قاعدة LLM-as-judge. تتحقق الاختبارات السريعة (الوحدة) من برنامج نصي واحد في ثوانٍ. أما الاختبارات البطيئة (الدفعية) فتقيّم مجموعة بيانات دون اتصال في دقائق أو ساعات.' } },
      { '@type': 'Question', name: 'متى يجب اختبار البرامج النصية؟', acceptedAnswer: { '@type': 'Answer', text: 'اختبر في كل مرة تغيّر فيها برنامجًا نصيًا، خاصةً قبل النشر في الإنتاج. استخدم اختبار CI/CD في كل عملية إيداع والتقييم الدفعي للموافقة النهائية.' } },
      { '@type': 'Question', name: 'ما الفرق بين Promptfoo وBraintrust؟', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo أداة سطر أوامر مفتوحة المصدر تعتمد على ملفات الإعداد وخطوط CI/CD. أما Braintrust فمنصة مستضافة للتجارب على مجموعات البيانات، مع محكّمي LLM ومراجعة بشرية وواجهة ويب مشتركة. ويمكن تشغيل كليهما في CI.' } },
      { '@type': 'Question', name: 'ما هي معايير RAGAS؟', acceptedAnswer: { '@type': 'Answer', text: 'RAGAS مجموعة معايير لخطوط RAG. وفي DeepEval تكون درجة RAGAS متوسط ملاءمة الإجابة وأمانتها ودقة السياق واستدعاء السياق.' } },
      { '@type': 'Question', name: 'هل يمكنني استخدام أدوات متعددة معًا؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم. استخدم Promptfoo في CI/CD للحصول على تغذية راجعة سريعة، وBraintrust للتقييم الدفعي النهائي، وDeepEval لمعايير RAG، وLangSmith لتتبع السلاسل متعددة الخطوات.' } },
      { '@type': 'Question', name: 'أي أداة مجانية؟', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo مفتوح المصدر ومجاني. DeepEval مجاني مع تقييمات سحابية مدفوعة اختيارية. Phoenix مفتوح المصدر ومجاني. يوفر Braintrust وLangSmith مستويات مجانية. يخضع Phoenix لرخصة Elastic License 2.0، وهي ليست رخصة مفتوحة المصدر معتمدة من OSI.' } },
      { '@type': 'Question', name: 'كيف أُعِدّ Promptfoo في CI/CD؟', acceptedAnswer: { '@type': 'Answer', text: 'اكتب إعداد YAML ببرامجك النصية وحالات الاختبار، نفّذ promptfoo eval في خط CI الخاص بك (GitHub Actions، GitLab CI) وأفشل البناء إذا انخفضت النتائج دون عتبة محددة.' } },
      { '@type': 'Question', name: 'ما هو LLM-as-judge؟', acceptedAnswer: { '@type': 'Answer', text: 'يستخدم LLM-as-judge نموذجًا آخر (GPT-5.6، Claude) لتقييم مخرجاتك وفق معيار تقييم. يوسّع التقييم دون مراجعة بشرية، لكنه قد يحمل تحيزًا. تدعم معظم الأدوات هذا الأسلوب.' } }, { '@type': 'Question', name: 'Promptfoo أم DeepEval: أيهما أستخدم؟', acceptedAnswer: { '@type': 'Answer', text: 'استخدم Promptfoo إذا أردت تعريف الاختبارات في ملف YAML وتشغيلها من سطر الأوامر على عدة نماذج. واستخدم DeepEval إذا كان فريقك يعمل بلغة Python ويريد اختبارات بأسلوب Pytest مع معايير RAG جاهزة. كلاهما مفتوح المصدر ويعمل في CI/CD.' } }, { '@type': 'Question', name: 'هل تغيّرت ملكية أي من هذه الأدوات؟', acceptedAnswer: { '@type': 'Answer', text: 'نعم. أعلنت OpenAI في مارس 2026 أنها ستستحوذ على Promptfoo، ويقول Promptfoo إنه يبقى مفتوح المصدر برخصة MIT. وأتمت Dynatrace في 2026 استحواذها على Arize AI المطوّرة لـ Phoenix، وتقول إن Phoenix يبقى مشروعًا مفتوح المصدر.' } }
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'ar',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Promptfoo: اختبار CI/CD السريع', url: 'https://promptfoo.dev' },
      { '@type': 'ListItem', position: 2, name: 'Braintrust: التقييمات الدفعية البطيئة', url: 'https://braintrust.dev' },
      { '@type': 'ListItem', position: 3, name: 'DeepEval: RAGAS لخطوط RAG', url: 'https://deepeval.com' },
      { '@type': 'ListItem', position: 4, name: 'LangSmith: تتبع السلاسل متعددة الخطوات', url: 'https://smith.langchain.com' },
      { '@type': 'ListItem', position: 5, name: 'Phoenix: قابلية المراقبة لتطبيقات LLM', url: 'https://arize.com/phoenix' }
    ]
  },
  howToSchema: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'كيفية اختيار مكدس اختبار البرامج النصية',
    'description': 'دليل من 6 خطوات لاختيار المزيج الصحيح من أدوات اختبار البرامج النصية لتطبيق LLM الخاص بك.',
    'step': [
      { '@type': 'HowToStep', 'position': 1, 'name': 'ابدأ بـ Promptfoo', 'text': 'الجميع: ابدأ بـ Promptfoo (مجاني) في خط CI/CD الخاص بك. نفّذ الاختبارات في كل عملية إيداع. هذا غير قابل للتفاوض.' },
      { '@type': 'HowToStep', 'position': 2, 'name': 'أضف Braintrust للموافقة على الإنتاج', 'text': 'عند النشر في الإنتاج: أضف Braintrust للتقييم الدفعي النهائي مع موافقة بشرية قبل الإطلاق.' },
      { '@type': 'HowToStep', 'position': 3, 'name': 'أضف DeepEval لخطوط RAG', 'text': 'خطوط RAG: أضف DeepEval لمعايير RAGAS الخاصة بالاسترجاع.' },
      { '@type': 'HowToStep', 'position': 4, 'name': 'أضف LangSmith للسلاسل متعددة الخطوات', 'text': 'السلاسل متعددة الخطوات: أضف LangSmith للتتبع. عندما يكتشف Promptfoo تراجعًا، يُظهر LangSmith أين انكسرت السلسلة.' },
      { '@type': 'HowToStep', 'position': 5, 'name': 'أضف Phoenix لمراقبة الإنتاج', 'text': 'مراقبة الإنتاج: أضف Phoenix لقابلية المراقبة في الوقت الفعلي — الكمون والتكلفة واكتشاف الانجراف.' },
      { '@type': 'HowToStep', 'position': 6, 'name': 'استخدم PromptQuorum لاختيار النموذج', 'text': 'اختيار النموذج: نفّذ PromptQuorum أولًا لمقارنة النماذج على برامجك النصية المحددة قبل بناء مجموعات الاختبار.' }
    ]
  },
  sections: {
    keyTakeaways: {
      isTldr: true,
      items: [
        'استخدم Promptfoo لاختبار CI/CD (ثوانٍ، مفتوح المصدر، يكتشف التراجعات)',
        'استخدم Braintrust للتقييم النهائي (مجموعات بيانات أكبر، وتقييم بشري وآلي، ومقارنة بخط الأساس)',
        'استخدم DeepEval للتقييمات الخاصة بـ RAG (معايير RAGAS، الاسترجاع + السياق + التركيب)',
        'استخدم LangSmith للتتبع (تصحيح السلاسل متعددة الخطوات، فهم السبب الجذري للفشل)',
        'استخدم PromptQuorum للمقارنة متعددة النماذج (أي نموذج تختبر، جنبًا إلى جنب في ثوانٍ)',
        'ادمج الأدوات: Promptfoo في CI ← Braintrust للموافقة ← LangSmith للتصحيح',
        'يوسّع LLM-as-judge التقييمات دون بشر لكنه قد يحمل تحيزًا — تحقق من صحته مقابل المعيار الذهبي'
      ]
    },
    whyTestPrompts: {
      title: 'لماذا نختبر البرامج النصية؟',
      content: '**يركز هذا الدليل حصرًا على أدوات الاختبار والتقييم.** للحصول على الصورة الكاملة لأدوات هندسة البرامج النصية، راجع [أفضل أدوات هندسة البرامج النصية 2026](/ar/prompt-engineering/best-prompt-engineering-tools-2026). لميزات التعاون الجماعي، راجع [أفضل أدوات تحسين البرامج النصية للفرق](/ar/prompt-engineering/best-prompt-optimization-tools-for-teams).\n\n**قد يؤدي تغيير البرنامج النصي إلى تعطيل الإنتاج.** فإعادة صياغة واحدة قد تخفض الدقة أو تفوّت حالات حدية أو تغيّر النبرة. يكشف الاختبار هذه التراجعات قبل وصولها إلى المستخدمين. وهناك مساران متكاملان: اختبارات سريعة في CI/CD (مجموعة صغيرة وآلية)، وتقييمات دفعية أكبر مع مراجعة بشرية قبل الإصدار. وبدون اختبار لا يمكنك التطوير بأمان.',
      snippets: [
        { type: 'in-one-sentence', text: 'اختبار البرامج النصية هو التحقق الآلي من أن مخرجات نموذج LLM تستوفي عتبة الجودة قبل نشرها.' },
        { type: 'in-plain-terms', text: 'فكّر في الأمر كاختبارات وحدة لبرامجك النصية: تحدد كيف تبدو "الصحة" ثم تُمرر كل عملية إيداع عبر هذا المعيار.' }
      ],
      callouts: [
        { type: 'Warning', label: 'لا تتخطى الاختبار', text: 'النشر دون اختبار البرامج النصية يعني أن تعرف بالتراجعات من المستخدمين لا من CI. وحتى عدد قليل من حالات الاختبار لكل برنامج نصي أفضل من لا شيء.' }
      ]
    },
    promptfoo: {
      title: 'Promptfoo: اختبار CI/CD السريع',
      content: '**Promptfoo مفتوح المصدر، يعتمد على واجهة الأوامر، ومبني لخطوط CI/CD.** يعمل في ثوانٍ، ويكتشف التراجعات في كل عملية إيداع، ويُفشل البناء إذا انخفضت النتائج. اكتب إعداد YAML ببرامجك النصية وحالات الاختبار، نفّذ promptfoo eval واحصل على نتيجة. يدعم Promptfoo تشابه السلاسل، regex، LLM-as-judge والمقيّمين المخصصين. أعلنت OpenAI [في مارس 2026](https://openai.com/index/openai-to-acquire-promptfoo/) أنها ستستحوذ على Promptfoo، ويقول المشروع إنه سيبقى مفتوح المصدر برخصة MIT.',
      snippets: [
        { type: 'in-one-sentence', text: 'Promptfoo أداة واجهة أوامر مجانية مفتوحة المصدر تنفّذ اختبارات تراجع البرامج النصية في خطوط CI/CD في ثوانٍ.' }
      ],
      callouts: [
        { type: 'Pro Tip', label: 'ابدأ من هنا', text: 'Promptfoo طريق قصير لاختبار البرامج النصية في CI/CD: ملف YAML واحد وأمر CLI واحد يمكنك إضافتهما إلى خط GitHub Actions موجود.' }
      ],
      numberedItems: [
        'استخدم Promptfoo إذا كنت تنشر بشكل متكرر (يوميًا/أسبوعيًا)',
        'مثالي لمجموعات الاختبار الصغيرة (100–500 حالة)',
        'التسعير: مجاني (مفتوح المصدر، رخصة MIT)'
      ]
    },
    braintrust: {
      title: 'Braintrust: التقييمات الدفعية البطيئة',
      content: '**استخدم Braintrust إذا كنت بحاجة إلى مراجعة بشرية وتتبع لخط الأساس قبل الإنتاج.** إنه منصة مستضافة لتشغيل التجارب على مجموعات البيانات، وتقييم المخرجات بالكود أو بمحكّم LLM أو بمراجعين بشريين، ومقارنة عمليات التشغيل جنبًا إلى جنب، وتتبع التراجعات مقارنة بخط الأساس. ويمكن تشغيل التقييمات في CI/CD أيضًا. وتتوقف المدة على حجم البيانات وزمن استجابة النموذج وحجم المراجعة اليدوية.',
      numberedItems: [
        'استخدم Braintrust للموافقة النهائية قبل الإطلاق',
        'مثالي لمجموعات الاختبار الكبيرة (1000+) والمراجعة البشرية',
        'التسعير: خطة Starter مجانية (1 GB من البيانات المعالجة و10,000 تقييم شهريًا)؛ وPro بسعر 249 دولارًا شهريًا'
      ]
    },
    deepeval: {
      title: 'DeepEval: RAGAS لخطوط RAG',
      content: '**استخدم DeepEval إذا كنت تبني [خطوط RAG](/ar/prompt-engineering/rag-explained) وتحتاج إلى درجات منفصلة للاسترجاع والتوليد.** DeepEval مكتبة Python مفتوحة المصدر (Apache 2.0) من مؤسسي Confident AI. تقيّم جانب الاسترجاع (ملاءمة السياق ودقته واستدعاؤه) وجانب التوليد (ملاءمة الإجابة وأمانتها)، وتوفر معيار RAGAS مجمّعًا، وتعمل في CI/CD عبر Pytest. أما منصة Confident AI على الويب فهي اختيارية.',
      numberedItems: [
        'استخدم DeepEval إذا كنت تستخدم معماريات RAG',
        'قِس الاسترجاع + التركيب بشكل منفصل',
        'التسعير: مجاني مع تقييمات سحابية مدفوعة اختيارية'
      ]
    },
    langsmith: {
      title: 'LangSmith: تتبع السلاسل متعددة الخطوات',
      content: '**استخدم LangSmith إذا كنت بحاجة إلى تصحيح السلاسل متعددة الخطوات وإيجاد مواضع حدوث الأعطال.** يتتبع LangSmith كل استدعاء LLM، ويقيس الكمون والتكلفة، ويتيح لك التعمق في كل خطوة لتحديد نقاط الاختناق. عندما يكتشف Promptfoo تراجعًا، يُظهر LangSmith بالضبط أين في سلسلتك (الاسترجاع ← التركيب ← الترتيب) حدث الفشل. تكامل أصلي مع [LangChain](/ar/local-llms/local-ai-agents-langgraph-ollama).',
      callouts: [
        { type: 'Warning', label: 'خصوصية البيانات', text: 'LangSmith منتج من شركة LangChain، وخططه السحابية ترسل آثار التتبع إلى خوادم تديرها LangChain (في الولايات المتحدة أو الاتحاد الأوروبي). إذا كانت برامجك النصية تتضمن بيانات شخصية أو سرية، فتحقق من موقع البيانات أو من خيار الاستضافة الذاتية في خطة Enterprise.' }
      ],
      numberedItems: [
        'استخدم LangSmith لتصحيح السلاسل متعددة الخطوات',
        'ضروري إذا كنت تستخدم LangChain',
        'التسعير: خطة Developer مجانية (حتى 5,000 أثر أساسي شهريًا)؛ وPlus بسعر 39 دولارًا لكل مستخدم شهريًا إضافة إلى الاستهلاك'
      ]
    },
    phoenix: {
      title: 'Phoenix: قابلية المراقبة لتطبيقات LLM',
      content: '**استخدم Phoenix إذا كنت بحاجة إلى المراقبة: تتبع البرامج النصية وتقييمها داخل تطبيق قيد التشغيل.** يسجّل Phoenix البرامج النصية والاستجابات والتضمينات والكمون، ويدعم التقييمات ومجموعات البيانات والتجارب، ويمكن استضافته ذاتيًا. تطوره شركة Arize AI التي [استحوذت عليها Dynatrace في 2026](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize)، وتقول Dynatrace إن Phoenix يبقى متاحًا كمشروع مفتوح المصدر.',
      numberedItems: [
        'استخدم Phoenix لقابلية مراقبة الإنتاج',
        'مجاني عند الاستضافة الذاتية؛ والشيفرة متاحة برخصة Elastic License 2.0',
        'يمكن استضافته ذاتيًا أو إدارته سحابيًا'
      ]
    },
    promptquorum: {
      id: 'promptquorum',
      title: 'PromptQuorum: مقارنة متعددة النماذج قبل الاختبارات',
      content: '**استخدم PromptQuorum لمقارنة البرنامج النصي نفسه على GPT-5.6 وClaude وGemini ونماذج LLM المحلية في إرسال واحد، قبل اختيار نموذج لمجموعة اختباراتك.** وهو منتجنا الخاص. صُمّم ليقارن الإنسان بين الإجابات، لا لإصدار حكم نجاح أو فشل آلي في CI، لذا استخدمه مع أداة اختبار.',
      numberedItems: [
        'استخدم PromptQuorum كخطوة أولى قبل إعداد مجموعات اختبار Promptfoo',
        'قارن أكثر من 25 نموذجًا جنبًا إلى جنب مع تسجيل إجماعي',
        'التسعير: نسخة تجريبية عامة مجانية؛ وتتطلب النماذج السحابية مفاتيح API خاصة بك'
      ]
    },
    comparisonTable: {
      id: 'comparison-table',
      title: 'جدول المقارنة: مصفوفة الميزات',
      content: '**هذا هو تفصيل الميزات:**',
      columns: ['الأداة', 'السرعة', 'حالة الاستخدام', 'CI/CD', 'المراجعة البشرية', 'التسعير'],
      rows: [
        { 'الأداة': '[Promptfoo](https://promptfoo.dev)', 'السرعة': 'ثوانٍ', 'حالة الاستخدام': 'اختبارات الوحدة، التراجع', 'CI/CD': '✅ أصلي', 'المراجعة البشرية': '✓ واجهة ويب', 'التسعير': 'مجاني (MIT)' },
        { 'الأداة': '[Braintrust](https://braintrust.dev)', 'السرعة': 'دقائق–ساعات', 'حالة الاستخدام': 'تقييم دفعي، موافقة', 'CI/CD': '✓ API', 'المراجعة البشرية': '✅ نعم', 'التسعير': 'مجاني / 249$/شهر' },
        { 'الأداة': '[DeepEval](https://deepeval.com)', 'السرعة': 'دقائق', 'حالة الاستخدام': 'تسجيل خطوط RAG', 'CI/CD': '✓ Python', 'المراجعة البشرية': '✗ لا', 'التسعير': 'مجاني + سحابي مدفوع' },
        { 'الأداة': '[LangSmith](https://smith.langchain.com)', 'السرعة': 'وقت فعلي', 'حالة الاستخدام': 'تتبع، تصحيح', 'CI/CD': '✓ API', 'المراجعة البشرية': '✓ قوائم التعليقات', 'التسعير': 'مجاني / 39$ للمستخدم شهريًا' },
        { 'الأداة': '[Phoenix](https://arize.com/phoenix)', 'السرعة': 'وقت فعلي', 'حالة الاستخدام': 'مراقبة الإنتاج', 'CI/CD': '✓ API', 'المراجعة البشرية': '✓ تعليقات توضيحية', 'التسعير': 'مجاني باستضافة ذاتية (ELv2)' },
        { 'الأداة': '[PromptQuorum](https://www.promptquorum.com)', 'السرعة': 'ثوانٍ', 'حالة الاستخدام': 'مقارنة متعددة النماذج', 'CI/CD': '✗ لا', 'المراجعة البشرية': '✓ جنبًا إلى جنب', 'التسعير': 'نسخة تجريبية مجانية' }
      ]
    },
    howToChoose: {
      id: 'how-to-choose',
      title: 'كيفية اختيار مكدس الاختبار',
      numberedItems: [
        'الجميع: ابدأ بـ Promptfoo (مجاني) في خط CI/CD الخاص بك. نفّذ الاختبارات في كل عملية إيداع. هذا غير قابل للتفاوض.',
        'عند النشر في الإنتاج: أضف Braintrust للتقييم الدفعي النهائي مع موافقة بشرية قبل الإطلاق.',
        'خطوط RAG: أضف DeepEval لمعايير RAGAS الخاصة بالاسترجاع. يختبر Promptfoo خط الأنابيب بالكامل؛ يشخّص DeepEval طبقة الاسترجاع.',
        'السلاسل متعددة الخطوات: أضف LangSmith للتتبع. عندما يكتشف Promptfoo تراجعًا، يُظهر LangSmith أين انكسر في السلسلة.',
        'مراقبة الإنتاج: أضف Phoenix لقابلية المراقبة في الوقت الفعلي — الكمون والتكلفة واكتشاف الانجراف.',
        'اختيار النموذج: نفّذ PromptQuorum أولًا لمقارنة النماذج على برامجك النصية المحددة قبل بناء مجموعات الاختبار.'
      ]
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: 'لماذا تفشل اختبارات البرامج النصية؟',
      mistakes: [
        { mistake: 'اختبار المسار السعيد فقط', problem: 'تختبئ أسباب كثير من إخفاقات الإنتاج في الحالات الحدية (إدخال فارغ، أو طويل جدًا، أو تعليمات متعارضة).', fix: 'اختبر ما لا يقل عن 20 حالة تمثيلية لكل سيناريو، بما في ذلك المدخلات العدائية.' },
        { mistake: 'عدم اختبار التراجعات', problem: 'قد يؤدي تعديل يحسّن حالة واحدة إلى إفساد حالات أخرى. وبدون مقارنة بخط الأساس تنشر دون رؤية.', fix: 'نفّذ مجموعة الاختبارات القديمة على كل إصدار جديد. ارجع إذا انخفض أكثر من 10% من الحالات دون العتبة.' },
        { mistake: 'التقييم بنفس النموذج الذي تختبره', problem: 'قد يفضّل النموذج أسلوبه في الإجابة. فتقييم GPT-5.6 لمخرجات GPT-5.6 ليس تحققًا مستقلًا.', fix: 'استخدم نموذجًا مختلفًا للتقييم. اختبر GPT-5.6 ← قيّم بـ Claude. أو استخدم محكّمين بشريين للحقيقة الأساسية.' },
        { mistake: 'تجاهل الكمون والتكلفة في التقييم', problem: 'برنامج نصي أكثر دقة بنسبة 10% لكنه أبطأ بمقدار 2× قد لا يستحق النشر.', fix: 'تتبع الجودة والكمون والتكلفة لكل مخرج. ويمكن لأدوات التتبع مثل LangSmith أو Phoenix إظهار التكلفة والكمون.' }
      ]
    },
    relatedReading: {
      title: 'قراءات ذات صلة',
      items: [
        '[Braintrust مقابل PromptHub مقابل Vellum مقابل Promptfoo: أيهما تستخدم؟](/ar/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
        '[أفضل أدوات هندسة البرامج النصية 2026: مصنّفة حسب حالة الاستخدام](/ar/prompt-engineering/best-prompt-engineering-tools-2026)',
        '[أفضل أدوات تحسين البرامج النصية للفرق 2026](/ar/prompt-engineering/best-prompt-optimization-tools-for-teams)',
        '[هندسة البرامج النصية مقابل الضبط الدقيق: كيف تقرر](/ar/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        '[تحسين البرامج النصية اليدوي مقابل الآلي 2026](/ar/prompt-engineering/manual-vs-automated-prompt-optimization)',
        '[المطالبة بدون أمثلة مقابل مع أمثلة: متى تستخدم كلًا منهما](/ar/prompt-engineering/zero-shot-vs-few-shot)'
      ]
    },
    faq: {
      id: 'faq',
      title: 'الأسئلة الشائعة',
      faqs: [
        { q: 'ما هو اختبار البرامج النصية؟', a: 'يتحقق اختبار البرامج النصية من أن مخرجات نموذج LLM تتطابق مع إجابة مرجعية أو تجتاز قاعدة LLM-as-judge. تتحقق الاختبارات السريعة (الوحدة) من برنامج نصي واحد في ثوانٍ. أما الاختبارات البطيئة (الدفعية) فتقيّم مجموعة بيانات دون اتصال في دقائق أو ساعات.' },
        { q: 'متى يجب اختبار البرامج النصية؟', a: 'اختبر في كل مرة تغيّر فيها برنامجًا نصيًا، خاصةً قبل النشر في الإنتاج. استخدم اختبار CI/CD في كل عملية إيداع والتقييم الدفعي للموافقة النهائية.' },
        { q: 'ما الفرق بين Promptfoo وBraintrust؟', a: 'Promptfoo أداة سطر أوامر مفتوحة المصدر تعتمد على ملفات الإعداد وخطوط CI/CD. أما Braintrust فمنصة مستضافة للتجارب على مجموعات البيانات، مع محكّمي LLM ومراجعة بشرية وواجهة ويب مشتركة. ويمكن تشغيل كليهما في CI.' },
        { q: 'ما هي معايير RAGAS؟', a: 'RAGAS مجموعة معايير لخطوط RAG. وفي DeepEval تكون درجة RAGAS متوسط ملاءمة الإجابة وأمانتها ودقة السياق واستدعاء السياق.' },
        { q: 'هل يمكنني استخدام أدوات متعددة معًا؟', a: 'نعم. استخدم Promptfoo في CI/CD للحصول على تغذية راجعة سريعة، وBraintrust للتقييم الدفعي النهائي، وDeepEval لمعايير RAG المحددة، وLangSmith لتتبع السلاسل متعددة الخطوات.' },
        { q: 'أي أداة مجانية؟', a: 'Promptfoo مفتوح المصدر ومجاني. DeepEval مجاني مع تقييمات سحابية مدفوعة اختيارية. Phoenix مفتوح المصدر ومجاني. يوفر Braintrust وLangSmith مستويات مجانية. يخضع Phoenix لرخصة Elastic License 2.0، وهي ليست رخصة مفتوحة المصدر معتمدة من OSI.' },
        { q: 'كيف أُعِدّ Promptfoo في CI/CD؟', a: 'اكتب إعداد YAML ببرامجك النصية وحالات الاختبار، نفّذ promptfoo eval في خط CI الخاص بك (GitHub Actions، GitLab CI) وأفشل البناء إذا انخفضت النتائج دون عتبة محددة.' },
        { q: 'ما هو LLM-as-judge؟', a: 'يستخدم LLM-as-judge نموذجًا آخر (GPT-5.6، Claude) لتقييم مخرجاتك وفق معيار تقييم. يوسّع التقييم دون مراجعة بشرية، لكنه قد يحمل تحيزًا. تدعم معظم الأدوات هذا الأسلوب.' }, { q: 'Promptfoo أم DeepEval: أيهما أستخدم؟', a: 'استخدم Promptfoo إذا أردت تعريف الاختبارات في ملف YAML وتشغيلها من سطر الأوامر على عدة نماذج. واستخدم DeepEval إذا كان فريقك يعمل بلغة Python ويريد اختبارات بأسلوب Pytest مع معايير RAG جاهزة. كلاهما مفتوح المصدر ويعمل في CI/CD.' }, { q: 'هل تغيّرت ملكية أي من هذه الأدوات؟', a: 'نعم. أعلنت OpenAI في مارس 2026 أنها ستستحوذ على Promptfoo، ويقول Promptfoo إنه يبقى مفتوح المصدر برخصة MIT. وأتمت Dynatrace في 2026 استحواذها على Arize AI المطوّرة لـ Phoenix، وتقول إن Phoenix يبقى مشروعًا مفتوح المصدر.' }
      ]
    },
    sources: {
      title: 'المصادر',
      items: [
        '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — إطار اختبار البرامج النصية CI/CD مفتوح المصدر؛ أساس ادعاءات السرعة والميزات',
        '[Braintrust Documentation](https://docs.braintrust.dev) — منصة التقييم الدفعي؛ أساس ادعاءات المراجعة البشرية ومحكّمي LLM',
        '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — مكونات درجة RAGAS',
        '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — تتبع وتصحيح LangChain؛ أساس ادعاءات السلاسل متعددة الخطوات',
        '[Phoenix](https://arize.com/docs/phoenix) — التتبع والتقييم والتعليقات التوضيحية', '[OpenAI: الاستحواذ على Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — إعلان الاستحواذ', '[Dynatrace: اكتمال الاستحواذ على Arize](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — ملكية Phoenix ووضعه', '[أسعار Braintrust](https://www.braintrust.dev/pricing) — حدود الخطط وأسعارها', '[أسعار LangSmith](https://www.langchain.com/pricing) — حدود الخطط وأسعارها'
      ]
    }
  }
}, pt: {
  theme: 'Tools & Platforms',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-pt.webp',
  title: 'Ferramentas de teste e avaliação de prompts 2026: Promptfoo vs Braintrust vs DeepEval',
  seoTitle: 'Ferramentas de teste e avaliação de prompts 2026: Promptfoo vs Braintrust vs DeepEval',
  metaDescription: 'O Promptfoo detecta regressões em segundos (grátis). O Braintrust executa evals em lote com juízes humanos (tier grátis; $249/mês no Pro). O DeepEval pontua RAG com métricas RAGAS. O LangSmith rastreia falhas. O Phoenix monitora produção. Comparativo completo do pipeline.',
  ogTitle: 'Promptfoo, Braintrust ou DeepEval: de qual teste de prompt você precisa?',
  ogDescription: 'Testes CI/CD rápidos vs evals em lote vs scoring RAG vs tracing vs monitoramento. 5 ferramentas, 5 tarefas. Tabela comparativa incluída.',
  twitterTitle: 'Ferramentas de teste de prompts 2026: o pipeline de 5 etapas comparado',
  twitterDescription: 'Um modelo que avalia a própria resposta não é uma checagem independente. A stack comparada: Promptfoo → Braintrust → DeepEval → LangSmith → Phoenix.',
  intro: '**O teste de prompts tem duas tarefas: testes de regressão rápidos a cada commit (Promptfoo) e avaliações mais profundas em datasets maiores com revisão humana (Braintrust).** O Promptfoo roda no CI/CD e aponta regressões antes do merge.\n\n**O Braintrust combina avaliadores automáticos com revisão humana.** O DeepEval adiciona métricas RAG, incluindo uma nota RAGAS. Este guia mostra quando usar cada um e como eles funcionam juntos.',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '8 min de leitura',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'Intermediate',
  primaryTerm: 'ferramentas de teste de prompts',
  audience: 'Engenheiros DevOps, engenheiros de ML e equipes de plataforma que constroem pipelines de teste de LLM',
  aboutTopics: ['teste de prompts', 'avaliação', 'teste CI/CD', 'teste de regressão'],
  toc: [
    { label: 'Pontos principais', anchor: 'key-takeaways' },
    { label: 'Por que testar prompts?', anchor: 'why-test-prompts' },
    { label: 'Promptfoo: teste CI/CD rápido', anchor: 'promptfoo-fast-cicd-testing' },
    { label: 'Braintrust: evals em lote lentos', anchor: 'braintrust-slow-batch-evaluations' },
    { label: 'DeepEval: RAGAS para pipelines RAG', anchor: 'deepeval-ragas-for-rag-pipelines' },
    { label: 'LangSmith: tracing de cadeias multietapa', anchor: 'langsmith-tracing-multi-step-chains' },
    { label: 'Phoenix: observabilidade para apps LLM', anchor: 'phoenix-observability-for-llm-apps' },
    { label: 'PromptQuorum: comparação de modelos antes dos testes', anchor: 'promptquorum' },
    { label: 'Tabela comparativa', anchor: 'comparison-table' },
    { label: 'Como escolher', anchor: 'how-to-choose' },
    { label: 'Por que os testes de prompts falham?', anchor: 'common-mistakes' },
    { label: 'Leituras relacionadas', anchor: 'related-reading' },
    { label: 'FAQ', anchor: 'faq' },
    { label: 'Fontes', anchor: 'sources' }
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Ferramentas de teste de prompts 2026: Promptfoo, Braintrust, DeepEval',
    description: 'Como Promptfoo, Braintrust, DeepEval, LangSmith e Phoenix se diferenciam: testes de regressão no CI/CD, avaliação com revisão humana, métricas RAG, tracing e monitoramento.',
    datePublished: '2026-04-10',
    dateModified: '2026-12-11',
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
    url: 'https://www.promptquorum.com/pt/prompt-engineering/best-prompt-testing-evaluation-tools',
    inLanguage: 'pt-BR',
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] },
    educationalLevel: 'Intermediate',
    proficiencyLevel: 'Intermediate',
    about: [
      { '@type': 'Thing', 'name': 'Prompt Testing' },
      { '@type': 'Thing', 'name': 'LLM Evaluation' },
      { '@type': 'Thing', 'name': 'CI/CD Testing' }
    ]
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'pt-BR',
    mainEntity: [
      { '@type': 'Question', name: 'O que é teste de prompts?', acceptedAnswer: { '@type': 'Answer', text: 'O teste de prompts verifica se seus outputs de LLM correspondem a uma resposta de referência ou passam por uma regra LLM-as-judge. Os testes rápidos (unitários) verificam um único prompt em segundos. Os testes lentos (em lote) avaliam um dataset offline em minutos ou horas.' } },
      { '@type': 'Question', name: 'Quando devo testar prompts?', acceptedAnswer: { '@type': 'Answer', text: 'Teste sempre que mudar um prompt, especialmente antes de fazer deploy em produção. Use teste CI/CD a cada commit e avaliação em lote para a aprovação final.' } },
      { '@type': 'Question', name: 'Qual é a diferença entre Promptfoo e Braintrust?', acceptedAnswer: { '@type': 'Answer', text: 'O Promptfoo é uma ferramenta CLI open source baseada em arquivos de configuração e pipelines CI/CD. O Braintrust é uma plataforma hospedada para experimentos em datasets com juízes LLM, revisão humana e interface web compartilhada. Os dois podem rodar no CI.' } },
      { '@type': 'Question', name: 'O que são métricas RAGAS?', acceptedAnswer: { '@type': 'Answer', text: 'RAGAS é um conjunto de métricas para pipelines RAG. No DeepEval, a nota RAGAS é a média de relevância da resposta, fidelidade, precisão do contexto e recall do contexto.' } },
      { '@type': 'Question', name: 'Posso usar várias ferramentas juntas?', acceptedAnswer: { '@type': 'Answer', text: 'Sim. Use o Promptfoo no CI/CD para feedback rápido, o Braintrust para avaliação em lote final, o DeepEval para métricas RAG e o LangSmith para tracing de cadeias multietapa.' } },
      { '@type': 'Question', name: 'Qual ferramenta é gratuita?', acceptedAnswer: { '@type': 'Answer', text: 'O Promptfoo é open-source e gratuito. O DeepEval é gratuito com evals na nuvem pagos opcionais. O Phoenix é open-source e gratuito. O Braintrust e o LangSmith oferecem tiers gratuitos. O Phoenix usa a Elastic License 2.0, que não é uma licença open source aprovada pela OSI.' } },
      { '@type': 'Question', name: 'Como configuro o Promptfoo no CI/CD?', acceptedAnswer: { '@type': 'Answer', text: 'Escreva uma configuração YAML com seus prompts e casos de teste, execute promptfoo eval no seu pipeline CI (GitHub Actions, GitLab CI) e faça o build falhar se os scores caírem abaixo de um limite.' } },
      { '@type': 'Question', name: 'O que é um LLM-as-judge?', acceptedAnswer: { '@type': 'Answer', text: 'Um LLM-as-judge usa outro LLM (GPT-5.6, Claude) para pontuar seu output conforme uma rubrica. Escala a avaliação sem revisão humana, mas pode ter viés. A maioria das ferramentas o suporta.' } }, { '@type': 'Question', name: 'Promptfoo vs DeepEval: qual devo usar?', acceptedAnswer: { '@type': 'Answer', text: 'Use o Promptfoo se quiser definir os testes em um arquivo YAML e rodá-los pela linha de comando contra vários modelos. Use o DeepEval se sua equipe programa em Python e quer testes no estilo Pytest com métricas RAG prontas. Os dois são open source e rodam no CI/CD.' } }, { '@type': 'Question', name: 'Alguma dessas ferramentas mudou de dono?', acceptedAnswer: { '@type': 'Answer', text: 'Sim. A OpenAI anunciou em março de 2026 que está adquirindo o Promptfoo, que informa continuar open source sob a licença MIT. A Dynatrace concluiu em 2026 a aquisição da Arize AI, empresa por trás do Phoenix, e afirma que o Phoenix continua sendo um projeto open source.' } }
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'pt-BR',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Promptfoo: teste CI/CD rápido', url: 'https://promptfoo.dev' },
      { '@type': 'ListItem', position: 2, name: 'Braintrust: evals em lote lentos', url: 'https://braintrust.dev' },
      { '@type': 'ListItem', position: 3, name: 'DeepEval: RAGAS para pipelines RAG', url: 'https://deepeval.com' },
      { '@type': 'ListItem', position: 4, name: 'LangSmith: tracing de cadeias multietapa', url: 'https://smith.langchain.com' },
      { '@type': 'ListItem', position: 5, name: 'Phoenix: observabilidade para apps LLM', url: 'https://arize.com/phoenix' }
    ]
  },
  howToSchema: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': 'Como escolher seu stack de teste de prompts',
    'description': 'Um guia de 6 passos para selecionar a combinação certa de ferramentas de teste de prompts para sua aplicação LLM.',
    'step': [
      { '@type': 'HowToStep', 'position': 1, 'name': 'Comece com o Promptfoo', 'text': 'Todos: comece com o Promptfoo (grátis) no seu pipeline CI/CD. Execute testes a cada commit. Isso é inegociável.' },
      { '@type': 'HowToStep', 'position': 2, 'name': 'Adicione o Braintrust para aprovação em produção', 'text': 'Fazendo deploy em produção: adicione o Braintrust para eval em lote final com aprovação humana antes do lançamento.' },
      { '@type': 'HowToStep', 'position': 3, 'name': 'Adicione o DeepEval para pipelines RAG', 'text': 'Pipelines RAG: adicione o DeepEval para métricas RAGAS específicas de recuperação.' },
      { '@type': 'HowToStep', 'position': 4, 'name': 'Adicione o LangSmith para cadeias multietapa', 'text': 'Cadeias multietapa: adicione o LangSmith para tracing. Quando o Promptfoo detecta uma regressão, o LangSmith mostra onde a cadeia quebrou.' },
      { '@type': 'HowToStep', 'position': 5, 'name': 'Adicione o Phoenix para monitoramento em produção', 'text': 'Monitoramento em produção: adicione o Phoenix para observabilidade em tempo real — latência, custo e detecção de deriva.' },
      { '@type': 'HowToStep', 'position': 6, 'name': 'Use o PromptQuorum para seleção de modelo', 'text': 'Seleção de modelo: execute o PromptQuorum primeiro para comparar modelos nos seus prompts específicos antes de construir suites de teste.' }
    ]
  },
  sections: {
    keyTakeaways: {
      isTldr: true,
      items: [
        'Use o Promptfoo para teste CI/CD (segundos, open-source, detecta regressões)',
        'Use o Braintrust para a avaliação final (datasets maiores, pontuação humana e por LLM, comparação com baseline)',
        'Use o DeepEval para evals específicos de RAG (métricas RAGAS, recuperação + contexto + síntese)',
        'Use o LangSmith para tracing (depure cadeias multietapa, entenda a causa raiz da falha)',
        'Use o PromptQuorum para comparação multimodelo (qual modelo testar, lado a lado em segundos)',
        'Combine ferramentas: Promptfoo no CI → Braintrust para aprovação → LangSmith para depuração',
        'O LLM-as-judge escala evals sem humanos, mas pode ter viés — valide contra um gold standard'
      ]
    },
    whyTestPrompts: {
      title: 'Por que testar prompts?',
      content: '**Este guia foca exclusivamente em ferramentas de teste e avaliação.** Para o panorama completo de ferramentas de prompt engineering, consulte [Melhores ferramentas de prompt engineering 2026](/pt/prompt-engineering/best-prompt-engineering-tools-2026). Para recursos de colaboração em equipe, consulte [Melhores ferramentas de otimização de prompts para equipes](/pt/prompt-engineering/best-prompt-optimization-tools-for-teams).\n\n**Mudanças em prompts podem quebrar a produção.** Uma única reformulação pode reduzir a precisão, deixar passar casos extremos ou mudar o tom. Os testes pegam essas regressões antes que cheguem aos usuários. Dois fluxos se complementam: testes rápidos no CI/CD (conjunto pequeno, automatizados) e avaliações em lote maiores com revisão humana antes de uma versão. Sem testes, você não consegue iterar com segurança.',
      snippets: [
        { type: 'in-one-sentence', text: 'O teste de prompts é a verificação automatizada de que os outputs de LLM atendem a um limite de qualidade antes de fazer deploy.' },
        { type: 'in-plain-terms', text: 'Pense nisso como testes unitários para seus prompts: você define o que significa "correto" e então executa cada commit por esse padrão.' }
      ],
      callouts: [
        { type: 'Warning', label: 'Não pule os testes', text: 'Publicar sem testes de prompt significa descobrir regressões pelos usuários, e não pelo CI. Alguns poucos casos de teste por prompt já são melhores do que nenhum.' }
      ]
    },
    promptfoo: {
      title: 'Promptfoo: teste CI/CD rápido',
      content: '**O Promptfoo é open-source, CLI-first e construído para pipelines CI/CD.** Roda em segundos, detecta regressões a cada commit e faz o build falhar se os scores caírem. Escreva uma configuração YAML com prompts e casos de teste, execute promptfoo eval e obtenha um score. O Promptfoo suporta similaridade de strings, regex, LLM-as-judge e graders personalizados. A OpenAI [anunciou em março de 2026](https://openai.com/index/openai-to-acquire-promptfoo/) que está adquirindo o Promptfoo; o projeto informa que continua open source sob a licença MIT.',
      snippets: [
        { type: 'in-one-sentence', text: 'O Promptfoo é uma ferramenta CLI gratuita e open-source que executa testes de regressão de prompts em pipelines CI/CD em segundos.' }
      ],
      callouts: [
        { type: 'Pro Tip', label: 'Comece aqui', text: 'O Promptfoo é um caminho curto para testar prompts no CI/CD: um arquivo YAML e um comando CLI que você pode adicionar a um pipeline existente do GitHub Actions.' }
      ],
      numberedItems: [
        'Use o Promptfoo se você faz deploy com frequência (diariamente/semanalmente)',
        'Ideal para conjuntos de teste pequenos (100–500 casos)',
        'Preços: Grátis (open-source, licença MIT)'
      ]
    },
    braintrust: {
      title: 'Braintrust: evals em lote lentos',
      content: '**Use o Braintrust se você precisa de revisão humana e acompanhamento de baseline antes da produção.** É uma plataforma hospedada para rodar experimentos em datasets, pontuar respostas com código, juízes LLM ou revisores humanos, comparar execuções lado a lado e acompanhar regressões em relação a um baseline. As avaliações também podem rodar no CI/CD. A duração depende do tamanho do dataset, da latência do modelo e da revisão manual.',
      numberedItems: [
        'Use o Braintrust para aprovação final antes do lançamento',
        'Ideal para conjuntos de teste grandes (1.000+) e revisão humana',
        'Preços: plano Starter gratuito (1 GB de dados processados e 10.000 scores por mês); Pro $249/mês'
      ]
    },
    deepeval: {
      title: 'DeepEval: RAGAS para pipelines RAG',
      content: '**Use o DeepEval se você constrói [pipelines RAG](/pt/prompt-engineering/rag-explained) e precisa de notas separadas para recuperação e geração.** O DeepEval é uma biblioteca Python open source (Apache 2.0) dos fundadores da Confident AI. Ele avalia o recuperador (relevância, precisão e recall do contexto) e o gerador (relevância e fidelidade da resposta), oferece uma métrica RAGAS combinada e roda no CI/CD via Pytest. A plataforma web Confident AI é opcional.',
      numberedItems: [
        'Use o DeepEval se você usa arquiteturas RAG',
        'Mede recuperação + síntese separadamente',
        'Preços: Grátis com evals na nuvem pagos opcionais'
      ]
    },
    langsmith: {
      title: 'LangSmith: tracing de cadeias multietapa',
      content: '**Use o LangSmith se você precisa depurar cadeias multietapa e encontrar onde as falhas ocorrem.** O LangSmith rastreia cada chamada LLM, mede latência e custo, e permite que você se aprofunde em cada passo para identificar gargalos. Quando o Promptfoo detecta uma regressão, o LangSmith mostra exatamente onde na sua cadeia (recuperação → síntese → ranking) a falha ocorreu. Integração nativa com [LangChain](/pt/local-llms/local-ai-agents-langgraph-ollama).',
      callouts: [
        { type: 'Warning', label: 'Privacidade de dados', text: 'O LangSmith é um produto da LangChain, e os planos em nuvem enviam seus traces para servidores gerenciados pela LangChain (região dos EUA ou da UE). Se seus prompts contêm dados pessoais ou proprietários, confira o local dos dados ou a opção auto-hospedada do plano Enterprise.' }
      ],
      numberedItems: [
        'Use o LangSmith para depurar cadeias multietapa',
        'Essencial se você usa LangChain',
        'Preços: plano Developer gratuito (até 5.000 traces base por mês); Plus $39 por usuário/mês mais uso'
      ]
    },
    phoenix: {
      title: 'Phoenix: observabilidade para apps LLM',
      content: '**Use o Phoenix se você precisa de observabilidade: rastrear e avaliar prompts em uma aplicação em funcionamento.** O Phoenix registra prompts, respostas, embeddings e latência e oferece avaliações, datasets e experimentos. Pode ser auto-hospedado. É desenvolvido pela Arize AI, [adquirida pela Dynatrace em 2026](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize); a Dynatrace afirma que o Phoenix continua disponível como projeto open source.',
      numberedItems: [
        'Use o Phoenix para observabilidade em produção',
        'Grátis para auto-hospedar; código disponível sob a Elastic License 2.0',
        'Pode ser self-hosted ou gerenciado na nuvem'
      ]
    },
    promptquorum: {
      id: 'promptquorum',
      title: 'PromptQuorum: comparação multimodelo antes dos testes',
      content: '**Use o PromptQuorum para comparar o mesmo prompt no GPT-5.6, Claude, Gemini e LLMs locais em um único envio, antes de escolher um modelo para sua suíte de testes.** É um produto nosso. Ele serve para uma pessoa comparar respostas, não para bloquear um build no CI; use junto com uma ferramenta de teste.',
      numberedItems: [
        'Use o PromptQuorum como primeiro passo antes de configurar suites de teste do Promptfoo',
        'Compare 25+ modelos lado a lado com scoring por consenso',
        'Preços: beta pública gratuita; modelos em nuvem exigem suas próprias chaves de API'
      ]
    },
    comparisonTable: {
      id: 'comparison-table',
      title: 'Tabela comparativa: matriz de recursos',
      content: '**Este é o detalhamento dos recursos:**',
      columns: ['Ferramenta', 'Velocidade', 'Caso de uso', 'CI/CD', 'Revisão humana', 'Preços'],
      rows: [
        { Ferramenta: '[Promptfoo](https://promptfoo.dev)', Velocidade: 'Segundos', 'Caso de uso': 'Testes unitários, regressão', 'CI/CD': '✅ Nativo', 'Revisão humana': '✓ Interface web', Preços: 'Grátis (MIT)' },
        { Ferramenta: '[Braintrust](https://braintrust.dev)', Velocidade: 'Minutos–horas', 'Caso de uso': 'Eval em lote, aprovação', 'CI/CD': '✓ API', 'Revisão humana': '✅ Sim', Preços: 'Grátis / $249/mês' },
        { Ferramenta: '[DeepEval](https://deepeval.com)', Velocidade: 'Minutos', 'Caso de uso': 'Scoring de pipelines RAG', 'CI/CD': '✓ Python', 'Revisão humana': '✗ Não', Preços: 'Grátis + nuvem paga' },
        { Ferramenta: '[LangSmith](https://smith.langchain.com)', Velocidade: 'Tempo real', 'Caso de uso': 'Tracing, depuração', 'CI/CD': '✓ API', 'Revisão humana': '✓ Filas de anotação', Preços: 'Grátis / $39 por usuário/mês' },
        { Ferramenta: '[Phoenix](https://arize.com/phoenix)', Velocidade: 'Tempo real', 'Caso de uso': 'Monitoramento em produção', 'CI/CD': '✓ API', 'Revisão humana': '✓ Anotações', Preços: 'Grátis auto-hospedado (ELv2)' },
        { Ferramenta: '[PromptQuorum](https://www.promptquorum.com)', Velocidade: 'Segundos', 'Caso de uso': 'Comparação multimodelo', 'CI/CD': '✗ Não', 'Revisão humana': '✓ Lado a lado', Preços: 'Beta gratuita' }
      ]
    },
    howToChoose: {
      id: 'how-to-choose',
      title: 'Como escolher seu stack de teste',
      numberedItems: [
        'Todos: comece com o Promptfoo (grátis) no seu pipeline CI/CD. Execute testes a cada commit. Isso é inegociável.',
        'Fazendo deploy em produção: adicione o Braintrust para eval em lote final com aprovação humana antes do lançamento.',
        'Pipelines RAG: adicione o DeepEval para métricas RAGAS específicas de recuperação. O Promptfoo testa todo o pipeline; o DeepEval diagnostica a camada de recuperação.',
        'Cadeias multietapa: adicione o LangSmith para tracing. Quando o Promptfoo detecta uma regressão, o LangSmith mostra onde quebrou na cadeia.',
        'Monitoramento em produção: adicione o Phoenix para observabilidade em tempo real — latência, custo e detecção de deriva.',
        'Seleção de modelo: execute o PromptQuorum primeiro para comparar modelos nos seus prompts específicos antes de construir suites de teste.'
      ]
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: 'Por que os testes de prompts falham?',
      mistakes: [
        { mistake: 'Testar apenas o happy path', problem: 'Muitas falhas em produção se escondem nos casos extremos (entrada vazia, entrada muito longa, instruções conflitantes).', fix: 'Teste pelo menos 20 casos representativos por cenário, incluindo entradas adversariais.' },
        { mistake: 'Não testar regressões', problem: 'Uma mudança de prompt que melhora um caso pode quebrar outros. Sem comparação de baseline, você faz deploy às cegas.', fix: 'Execute o conjunto de testes antigo contra cada nova versão. Reverta se mais de 10% dos casos caírem abaixo do limite.' },
        { mistake: 'Pontuar com o mesmo LLM que você está testando', problem: 'Um modelo pode favorecer o próprio estilo de resposta. O GPT-5.6 avaliando a saída do GPT-5.6 não é verificação independente.', fix: 'Use um modelo diferente para pontuar. Teste o GPT-5.6 → pontue com o Claude. Ou use juízes humanos para o ground truth.' },
        { mistake: 'Ignorar a latência e o custo na avaliação', problem: 'Um prompt 10% mais preciso que é 2× mais lento pode não valer a pena fazer deploy.', fix: 'Acompanhe qualidade, latência E custo por resposta. Ferramentas de tracing como LangSmith ou Phoenix mostram custo e latência.' }
      ]
    },
    relatedReading: {
      title: 'Leituras relacionadas',
      items: [
        '[Braintrust vs PromptHub vs Vellum vs Promptfoo: qual usar?](/pt/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
        '[Melhores ferramentas de prompt engineering 2026: classificadas por caso de uso](/pt/prompt-engineering/best-prompt-engineering-tools-2026)',
        '[Melhores ferramentas de otimização de prompts para equipes 2026](/pt/prompt-engineering/best-prompt-optimization-tools-for-teams)',
        '[Prompt engineering vs fine-tuning: como decidir](/pt/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        '[Otimização manual vs automatizada de prompts 2026](/pt/prompt-engineering/manual-vs-automated-prompt-optimization)',
        '[Zero-Shot vs Few-Shot Prompting: quando usar cada um](/pt/prompt-engineering/zero-shot-vs-few-shot)'
      ]
    },
    faq: {
      id: 'faq',
      title: 'Frequently Asked Questions',
      faqs: [
        { q: 'O que é teste de prompts?', a: 'O teste de prompts verifica se seus outputs de LLM correspondem a uma resposta de referência ou passam por uma regra LLM-as-judge. Os testes rápidos (unitários) verificam um único prompt em segundos. Os testes lentos (em lote) avaliam um dataset offline em minutos ou horas.' },
        { q: 'Quando devo testar prompts?', a: 'Teste sempre que mudar um prompt, especialmente antes de fazer deploy em produção. Use teste CI/CD a cada commit e avaliação em lote para a aprovação final.' },
        { q: 'Qual é a diferença entre Promptfoo e Braintrust?', a: 'O Promptfoo é uma ferramenta CLI open source baseada em arquivos de configuração e pipelines CI/CD. O Braintrust é uma plataforma hospedada para experimentos em datasets com juízes LLM, revisão humana e interface web compartilhada. Os dois podem rodar no CI.' },
        { q: 'O que são métricas RAGAS?', a: 'RAGAS é um conjunto de métricas para pipelines RAG. No DeepEval, a nota RAGAS é a média de relevância da resposta, fidelidade, precisão do contexto e recall do contexto.' },
        { q: 'Posso usar várias ferramentas juntas?', a: 'Sim. Use o Promptfoo no CI/CD para feedback rápido, o Braintrust para avaliação em lote final, o DeepEval para métricas específicas de RAG e o LangSmith para tracing de cadeias multietapa.' },
        { q: 'Qual ferramenta é gratuita?', a: 'O Promptfoo é open-source e gratuito. O DeepEval é gratuito com evals na nuvem pagos opcionais. O Phoenix é open-source e gratuito. O Braintrust e o LangSmith oferecem tiers gratuitos. O Phoenix usa a Elastic License 2.0, que não é uma licença open source aprovada pela OSI.' },
        { q: 'Como configuro o Promptfoo no CI/CD?', a: 'Escreva uma configuração YAML com seus prompts e casos de teste, execute promptfoo eval no seu pipeline CI (GitHub Actions, GitLab CI) e faça o build falhar se os scores caírem abaixo de um limite.' },
        { q: 'O que é um LLM-as-judge?', a: 'Um LLM-as-judge usa outro LLM (GPT-5.6, Claude) para pontuar seu output conforme uma rubrica. Escala a avaliação sem revisão humana, mas pode ter viés. A maioria das ferramentas o suporta.' }, { q: 'Promptfoo vs DeepEval: qual devo usar?', a: 'Use o Promptfoo se quiser definir os testes em um arquivo YAML e rodá-los pela linha de comando contra vários modelos. Use o DeepEval se sua equipe programa em Python e quer testes no estilo Pytest com métricas RAG prontas. Os dois são open source e rodam no CI/CD.' }, { q: 'Alguma dessas ferramentas mudou de dono?', a: 'Sim. A OpenAI anunciou em março de 2026 que está adquirindo o Promptfoo, que informa continuar open source sob a licença MIT. A Dynatrace concluiu em 2026 a aquisição da Arize AI, empresa por trás do Phoenix, e afirma que o Phoenix continua sendo um projeto open source.' }
      ]
    },
    sources: {
      title: 'Fontes',
      items: [
        '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — framework de teste de prompts CI/CD open-source; base para afirmações de velocidade e recursos',
        '[Braintrust Documentation](https://docs.braintrust.dev) — plataforma de avaliação em lote; base para afirmações de revisão humana e juízes LLM',
        '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — o que compõe a nota RAGAS',
        '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — tracing e depuração de LangChain; base para afirmações de cadeias multietapa',
        '[Phoenix](https://arize.com/docs/phoenix) — tracing, avaliação e anotação', '[OpenAI: aquisição do Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — anúncio da compra', '[Dynatrace: aquisição da Arize concluída](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — propriedade e status do Phoenix', '[Preços do Braintrust](https://www.braintrust.dev/pricing) — limites e valores dos planos', '[Preços do LangSmith](https://www.langchain.com/pricing) — limites e valores dos planos'
      ]
    }
  }
}, fr: {
  theme: 'Outils & Plateformes',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-fr.webp',
  title: 'Outils de test et évaluation de prompts 2026 : Promptfoo vs Braintrust vs DeepEval',
  seoTitle: 'Outils de test et évaluation de prompts 2026 : Promptfoo vs Braintrust vs DeepEval',
  metaDescription: 'Promptfoo détecte les régressions en secondes (gratuit). Braintrust exécute des évals batch avec juges humains (offre gratuite ; 249 $/mois en Pro). DeepEval évalue le RAG avec RAGAS. LangSmith trace les erreurs. Phoenix surveille la production.',
  ogTitle: 'Promptfoo, Braintrust ou DeepEval : quel test de prompts vous faut-il ?',
  ogDescription: 'Tests CI/CD rapides vs évals batch vs scoring RAG vs tracing vs monitoring. 5 outils, 5 rôles. Tableau comparatif inclus.',
  twitterTitle: 'Outils de test de prompts 2026 : la pipeline en 5 étapes comparée',
  twitterDescription: 'Un modèle qui note sa propre réponse n’est pas un contrôle indépendant. La pile comparée : Promptfoo → Braintrust → DeepEval → LangSmith → Phoenix.',
  intro: '**Le test de prompts couvre deux tâches : des tests de régression rapides à chaque commit (Promptfoo) et des évaluations plus poussées sur de grands jeux de données avec relecture humaine (Braintrust).** Promptfoo s’exécute en CI/CD et signale les régressions avant la fusion.\n\n**Braintrust associe notation automatique et relecture humaine.** DeepEval ajoute des métriques RAG, dont un score RAGAS. Ce guide montre quand utiliser chaque outil et comment les combiner.',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '8 min de lecture',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'Intermediate',
  primaryTerm: 'outils de test de prompts',
  audience: 'Ingénieurs DevOps, ingénieurs ML et équipes de plateforme construisant des pipelines de test LLM',
  aboutTopics: ['test de prompts', 'évaluation', 'test CI/CD', 'test de régression'],
  toc: [
    { label: 'Points clés', anchor: 'key-takeaways' },
    { label: 'Pourquoi tester les prompts ?', anchor: 'why-test-prompts' },
    { label: 'Promptfoo : Tests CI/CD rapides', anchor: 'promptfoo-fast-cicd-testing' },
    { label: 'Braintrust : Évaluations batch lentes', anchor: 'braintrust-slow-batch-evaluations' },
    { label: 'DeepEval : RAGAS pour pipelines RAG', anchor: 'deepeval-ragas-for-rag-pipelines' },
    { label: 'LangSmith : Traçage des chaînes multi-étapes', anchor: 'langsmith-tracing-multi-step-chains' },
    { label: 'Phoenix : Observabilité pour applications LLM', anchor: 'phoenix-observability-for-llm-apps' },
    { label: 'PromptQuorum : Comparaison de modèles avant tests', anchor: 'promptquorum' },
    { label: 'Tableau de comparaison', anchor: 'comparison-table' },
    { label: 'Comment choisir', anchor: 'how-to-choose' },
    { label: 'Pourquoi les tests de prompts échouent-ils ?', anchor: 'common-mistakes' },
    { label: 'Lectures connexes', anchor: 'related-reading' },
    { label: 'FAQ', anchor: 'faq' },
    { label: 'Sources', anchor: 'sources' }
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Outils de test de prompts 2026 : Promptfoo, Braintrust, DeepEval',
    description: 'Ce qui distingue Promptfoo, Braintrust, DeepEval, LangSmith et Phoenix : tests de régression en CI/CD, évaluation avec relecture humaine, métriques RAG, traçage et supervision.',
    datePublished: '2026-04-10',
    dateModified: '2026-12-11',
    author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
    publisher: { '@type': 'Organization', name: 'PromptQuorum' },
    url: 'https://www.promptquorum.com/fr/prompt-engineering/best-prompt-testing-evaluation-tools',
    inLanguage: 'fr',
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] },
    educationalLevel: 'Intermediate',
    proficiencyLevel: 'Intermediate',
    about: [
      { '@type': 'Thing', 'name': 'Prompt Testing' },
      { '@type': 'Thing', 'name': 'LLM Evaluation' },
      { '@type': 'Thing', 'name': 'CI/CD Testing' }
    ]
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'fr',
    mainEntity: [
      { '@type': 'Question', name: 'Qu\'est-ce que le test de prompts ?', acceptedAnswer: { '@type': 'Answer', text: 'Le test de prompts vérifie que vos sorties LLM correspondent à une réponse de référence ou passent une règle LLM-as-judge. Les tests rapides (unitaires) vérifient un seul prompt en secondes. Les tests lents (batch) évaluent un ensemble de données hors ligne en minutes ou heures.' } },
      { '@type': 'Question', name: 'Quand dois-je tester les prompts ?', acceptedAnswer: { '@type': 'Answer', text: 'Testez chaque fois que vous modifiez un prompt, notamment avant de déployer en production. Utilisez les tests CI/CD à chaque commit et l\'évaluation batch pour l\'approbation finale.' } },
      { '@type': 'Question', name: 'Quelle est la différence entre Promptfoo et Braintrust ?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo est un outil en ligne de commande open source, basé sur des fichiers de configuration et pensé pour la CI/CD. Braintrust est une plateforme hébergée pour des expériences sur des jeux de données, avec juges LLM, relecture humaine et interface web partagée. Les deux peuvent tourner en CI.' } },
      { '@type': 'Question', name: 'Qu\'est-ce que les métriques RAGAS ?', acceptedAnswer: { '@type': 'Answer', text: 'RAGAS est un ensemble de métriques pour les pipelines RAG. Dans DeepEval, le score RAGAS est la moyenne de la pertinence de la réponse, de sa fidélité, de la précision du contexte et du rappel du contexte.' } },
      { '@type': 'Question', name: 'Puis-je utiliser plusieurs outils ensemble ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui. Utilisez Promptfoo en CI/CD pour les retours rapides, Braintrust pour l\'évaluation batch finale, DeepEval pour les métriques RAG et LangSmith pour le traçage des chaînes multi-étapes.' } },
      { '@type': 'Question', name: 'Quel outil est gratuit ?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo est open-source et gratuit. DeepEval est gratuit avec évaluations cloud payantes optionnelles. Phoenix est open-source et gratuit. Braintrust et LangSmith proposent des niveaux gratuits. Phoenix est sous Elastic License 2.0, qui n’est pas une licence open source approuvée par l’OSI.' } },
      { '@type': 'Question', name: 'Comment configurer Promptfoo en CI/CD ?', acceptedAnswer: { '@type': 'Answer', text: 'Écrivez une configuration YAML avec vos prompts et cas de test, exécutez promptfoo eval dans votre pipeline CI (GitHub Actions, GitLab CI) et échouez la build si les scores descendent sous un seuil.' } },
      { '@type': 'Question', name: 'Qu\'est-ce qu\'un LLM-as-judge ?', acceptedAnswer: { '@type': 'Answer', text: 'Un LLM-as-judge utilise un autre LLM (GPT-5.6, Claude) pour évaluer votre sortie selon une rubrique. Cela évalue sans révision humaine mais peut être biaisé. La plupart des outils le supportent.' } },
      { '@type': 'Question', name: 'Dois-je respecter les obligations légales (CNIL, RGPD) lors du test de prompts avec des données sensibles ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui, dès que les données de test contiennent des données personnelles : le RGPD exige notamment une base légale (article 6). Promptfoo s’exécute sur votre machine mais envoie les prompts au modèle configuré ; avec un modèle cloud, les données quittent donc votre environnement. Utilisez des données anonymisées ou un modèle local et faites valider les cas sensibles par votre DPO. Un modèle local ne suffit pas à lui seul à garantir la conformité.' } }, { '@type': 'Question', name: 'Promptfoo ou DeepEval : lequel choisir ?', acceptedAnswer: { '@type': 'Answer', text: 'Choisissez Promptfoo si vous voulez définir vos tests dans un fichier YAML et les lancer en ligne de commande sur plusieurs modèles. Choisissez DeepEval si votre équipe travaille en Python et souhaite des tests de type Pytest avec des métriques RAG prêtes à l’emploi. Les deux sont open source et fonctionnent en CI/CD.' } }, { '@type': 'Question', name: 'Certains de ces outils ont-ils changé de propriétaire ?', acceptedAnswer: { '@type': 'Answer', text: 'Oui. OpenAI a annoncé en mars 2026 l’acquisition de Promptfoo, qui indique rester open source sous licence MIT. Dynatrace a finalisé en 2026 le rachat d’Arize AI, l’entreprise derrière Phoenix, et précise que Phoenix reste un projet open source.' } }
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'fr',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Promptfoo : Tests CI/CD rapides', url: 'https://promptfoo.dev' },
      { '@type': 'ListItem', position: 2, name: 'Braintrust : Évaluations batch lentes', url: 'https://braintrust.dev' },
      { '@type': 'ListItem', position: 3, name: 'DeepEval : RAGAS pour pipelines RAG', url: 'https://deepeval.com' },
      { '@type': 'ListItem', position: 4, name: 'LangSmith : Traçage des chaînes multi-étapes', url: 'https://smith.langchain.com' },
      { '@type': 'ListItem', position: 5, name: 'Phoenix : Observabilité pour applications LLM', url: 'https://arize.com/phoenix' }
    ]
  },
  howToSchema: { '@context': 'https://schema.org', '@type': 'HowTo', 'name': 'Comment choisir votre pile de test de prompts', 'inLanguage': 'fr', 'description': 'Un guide en 6 étapes pour sélectionner la bonne combinaison d\'outils de test de prompts pour votre application LLM.', 'step': [ { '@type': 'HowToStep', 'position': 1, 'name': 'Commencer avec Promptfoo', 'text': 'Tout le monde : commencez avec Promptfoo (gratuit) dans votre pipeline CI/CD. Exécutez des tests à chaque commit. C\'est non-négociable.' }, { '@type': 'HowToStep', 'position': 2, 'name': 'Ajouter Braintrust pour l\'approbation production', 'text': 'Expédition en production : ajoutez Braintrust pour l\'évaluation batch finale avec approbation humaine avant la version.' }, { '@type': 'HowToStep', 'position': 3, 'name': 'Ajouter DeepEval pour les pipelines RAG', 'text': 'Pipelines RAG : ajoutez DeepEval pour les métriques RAGAS spécifiques à la récupération.' }, { '@type': 'HowToStep', 'position': 4, 'name': 'Ajouter LangSmith pour les chaînes multi-étapes', 'text': 'Chaînes multi-étapes : ajoutez LangSmith pour le traçage. Quand Promptfoo signale une régression, LangSmith montre où dans la chaîne elle s\'est cassée.' }, { '@type': 'HowToStep', 'position': 5, 'name': 'Ajouter Phoenix pour la surveillance production', 'text': 'Surveillance production : ajoutez Phoenix pour l\'observabilité temps réel – latence, coûts et détection de dérive.' }, { '@type': 'HowToStep', 'position': 6, 'name': 'Utiliser PromptQuorum pour la sélection de modèle', 'text': 'Sélection de modèle : exécutez PromptQuorum d\'abord pour comparer les modèles sur vos prompts spécifiques avant de construire les suites de test.' } ] },
  sections: {
    keyTakeaways: { isTldr: true, items: [ 'Utilisez Promptfoo pour les tests CI/CD (secondes, open-source, détecte les régressions)', 'Utilisez Braintrust pour l’évaluation finale (grands jeux de données, notation humaine et LLM, comparaison à une référence)', 'Utilisez DeepEval pour les évaluations RAG (métriques RAGAS, récupération + contexte + synthèse)', 'Utilisez LangSmith pour le traçage (déboguez les chaînes multi-étapes, comprenez la cause première)', 'Utilisez PromptQuorum pour la comparaison multi-modèles (quel modèle tester, côte à côte en secondes)', 'Combinez les outils : Promptfoo en CI → Braintrust pour l\'approbation → LangSmith pour le débogage', 'LLM-as-judge évalue sans humains mais peut être biaisé – validez contre un étalon-or' ] },
    whyTestPrompts: { title: 'Pourquoi tester les prompts ?', content: '**Ce guide se concentre sur les outils de test et d\'évaluation uniquement.** Pour la vue d\'ensemble complète des outils d\'engineering de prompts, consultez [Meilleurs outils d\'engineering de prompts 2026](/fr/prompt-engineering/best-prompt-engineering-tools-2026). Pour les fonctionnalités de collaboration d\'équipe, consultez [Meilleurs outils d\'optimisation de prompts pour les équipes](/fr/prompt-engineering/best-prompt-optimization-tools-for-teams).\n\n**Modifier un prompt peut casser la production.** Une simple reformulation peut réduire la précision, manquer des cas limites ou changer le ton. Les tests détectent ces régressions avant qu’elles n’atteignent les utilisateurs. Deux flux se complètent : des tests rapides en CI/CD (petit jeu, automatisés) et des évaluations batch plus larges avec relecture humaine avant une mise en production. Sans tests, vous ne pouvez pas itérer sereinement.' },
    promptfoo: { title: 'Promptfoo : Tests CI/CD rapides', content: '**Promptfoo est open-source, CLI-first et optimisé pour les pipelines CI/CD.** Il s\'exécute en secondes, détecte les régressions à chaque commit et échoue la build si les scores baissent. Écrivez une configuration YAML avec des prompts et cas de test, exécutez promptfoo eval et obtenez un score. Promptfoo supporte la similarité de chaîne, regex, LLM-as-judge et des graduateurs personnalisés. OpenAI a [annoncé en mars 2026](https://openai.com/index/openai-to-acquire-promptfoo/) l’acquisition de Promptfoo ; le projet indique qu’il reste open source sous licence MIT.', numberedItems: [ 'Utilisez Promptfoo si vous expédiez fréquemment (quotidiennement/hebdomadairement)', 'Optimal pour petits ensembles de test (100–500 cas)', 'Prix : Gratuit (open-source, licence MIT)' ] },
    braintrust: { title: 'Braintrust : Évaluations batch lentes', content: '**Utilisez Braintrust si vous avez besoin d’une relecture humaine et d’un suivi de référence avant la production.** C’est une plateforme hébergée qui permet de lancer des expériences sur des jeux de données, de noter les réponses par code, juge LLM ou relecteur humain, de comparer les exécutions côte à côte et de suivre les régressions. Les évaluations peuvent aussi tourner en CI/CD. La durée dépend de la taille du jeu de données, de la latence du modèle et de la relecture manuelle.', numberedItems: [ 'Utilisez Braintrust pour l\'approbation finale avant la version', 'Optimal pour grands ensembles de test (1 000+) et révision humaine', 'Prix : offre Starter gratuite (1 Go de données traitées et 10 000 scores par mois) ; Pro 249 $/mois' ] },
    deepeval: { title: 'DeepEval : RAGAS pour pipelines RAG', content: '**Utilisez DeepEval si vous construisez des [pipelines RAG](/fr/prompt-engineering/rag-explained) et voulez des scores séparés pour la récupération et la génération.** DeepEval est une bibliothèque Python open source (Apache 2.0) créée par les fondateurs de Confident AI. Elle note le récupérateur (pertinence, précision et rappel du contexte) et le générateur (pertinence et fidélité de la réponse), propose une métrique RAGAS combinée et s’exécute en CI/CD via Pytest. La plateforme web Confident AI est facultative.', numberedItems: [ 'Utilisez DeepEval si vous utilisez des architectures RAG', 'Mesure la récupération + synthèse séparément', 'Prix : Gratuit avec évaluations cloud payantes optionnelles' ] },
    langsmith: { title: 'LangSmith : Traçage des chaînes multi-étapes', content: '**Utilisez LangSmith si vous avez besoin de déboguer les chaînes multi-étapes et trouver où les défaillances se produisent.** LangSmith trace chaque appel LLM, mesure la latence et les coûts, et vous permet de détailler chaque étape pour identifier les goulots. Quand Promptfoo signale une régression, LangSmith montre exactement où dans votre chaîne (récupération → synthèse → classement) la défaillance s\'est produite. Intégration native avec [LangChain](/fr/local-llms/local-ai-agents-langgraph-ollama).', numberedItems: [ 'Utilisez LangSmith pour déboguer les chaînes multi-étapes', 'Essentiel si vous utilisez LangChain', 'Prix : offre Developer gratuite (jusqu’à 5 000 traces de base par mois) ; Plus 39 $ par utilisateur/mois, plus la consommation' ] },
    phoenix: { title: 'Phoenix : Observabilité pour applications LLM', content: '**Utilisez Phoenix pour l’observabilité : tracer et évaluer les prompts d’une application en service.** Phoenix enregistre prompts, réponses, embeddings et latence, et gère évaluations, jeux de données et expériences. Il peut être auto-hébergé. Il est développé par Arize AI, [rachetée par Dynatrace en 2026](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) ; Dynatrace indique que Phoenix reste disponible en tant que projet open source.', numberedItems: [ 'Utilisez Phoenix pour l\'observabilité production', 'Gratuit en auto-hébergement ; code disponible sous Elastic License 2.0', 'Peut être auto-hébergé ou géré par cloud' ] },
    promptquorum: { id: 'promptquorum', title: 'PromptQuorum : Comparaison de modèles avant tests', content: '**Utilisez PromptQuorum pour comparer le même prompt sur GPT-5.6, Claude, Gemini et des LLM locaux en un seul envoi, avant de choisir un modèle pour votre suite de tests.** C’est notre propre produit. Il sert à comparer les réponses à l’œil, pas à bloquer un build en CI : utilisez-le avec un outil de test.', numberedItems: [ 'Utilisez PromptQuorum comme première étape avant de configurer les suites de test Promptfoo', 'Comparez 25+ modèles côte à côte avec scoring de consensus', 'Prix : bêta publique gratuite ; les modèles cloud nécessitent vos propres clés API' ] },
    comparisonTable: { id: 'comparison-table', title: 'Tableau de comparaison : Matrice de fonctionnalités', content: '**Voici la comparaison des fonctionnalités :**', columns: ['Outil', 'Vitesse', 'Cas d\'utilisation', 'CI/CD', 'Révision humaine', 'Prix'], rows: [ { 'Outil': '[Promptfoo](https://promptfoo.dev)', 'Vitesse': 'Secondes', 'Cas d\'utilisation': 'Tests unitaires, régression', 'CI/CD': '✅ Natif', 'Révision humaine': '✓ Interface web', 'Prix': 'Gratuit (MIT)' }, { 'Outil': '[Braintrust](https://braintrust.dev)', 'Vitesse': 'Minutes–heures', 'Cas d\'utilisation': 'Évaluation batch, approbation', 'CI/CD': '✓ API', 'Révision humaine': '✅ Oui', 'Prix': 'Gratuit / 249 $/mois' }, { 'Outil': '[DeepEval](https://deepeval.com)', 'Vitesse': 'Minutes', 'Cas d\'utilisation': 'Scoring de pipeline RAG', 'CI/CD': '✓ Python', 'Révision humaine': '✗ Non', 'Prix': 'Gratuit + cloud payant' }, { 'Outil': '[LangSmith](https://smith.langchain.com)', 'Vitesse': 'Temps réel', 'Cas d\'utilisation': 'Traçage, débogage', 'CI/CD': '✓ API', 'Révision humaine': '✓ Files d’annotation', 'Prix': 'Gratuit / 39 $/utilisateur/mois' }, { 'Outil': '[Phoenix](https://arize.com/phoenix)', 'Vitesse': 'Temps réel', 'Cas d\'utilisation': 'Surveillance production', 'CI/CD': '✓ API', 'Révision humaine': '✓ Annotations', 'Prix': 'Gratuit auto-hébergé (ELv2)' }, { 'Outil': '[PromptQuorum](https://www.promptquorum.com)', 'Vitesse': 'Secondes', 'Cas d\'utilisation': 'Comparaison multi-modèles', 'CI/CD': '✗ Non', 'Révision humaine': '✓ Côte à côte', 'Prix': 'Bêta gratuite' } ] },
    howToChoose: { id: 'how-to-choose', title: 'Comment choisir votre pile de test', numberedItems: [ 'Tout le monde : commencez avec Promptfoo (gratuit) dans votre pipeline CI/CD. Exécutez des tests à chaque commit. C\'est non-négociable.', 'Expédition en production : ajoutez Braintrust pour l\'évaluation batch finale avec approbation humaine avant la version.', 'Pipelines RAG : ajoutez DeepEval pour les métriques RAGAS spécifiques à la récupération. Promptfoo teste le pipeline entier ; DeepEval diagnostique la couche de récupération.', 'Chaînes multi-étapes : ajoutez LangSmith pour le traçage. Quand Promptfoo signale une régression, LangSmith montre où dans la chaîne elle s\'est cassée.', 'Surveillance production : ajoutez Phoenix pour l\'observabilité temps réel – latence, coûts et détection de dérive.', 'Sélection de modèle : exécutez PromptQuorum d\'abord pour comparer les modèles sur vos prompts spécifiques avant de construire les suites de test.' ] },
    commonMistakes: { id: 'common-mistakes', title: 'Pourquoi les tests de prompts échouent-ils ?', mistakes: [ { mistake: 'Tester uniquement le chemin heureux', problem: 'Les cas limites (entrée vide, entrée très longue, instructions contradictoires) cachent beaucoup de défaillances en production.', fix: 'Testez au moins 20 cas représentatifs par scénario, y compris les entrées adversariales.' }, { mistake: 'Ne pas tester les régressions', problem: 'Un changement de prompt qui améliore un cas peut en casser d’autres. Sans comparaison de référence, vous livrez à l’aveugle.', fix: 'Exécutez l\'ancien ensemble de test contre chaque nouvelle version. Annulez si >10% des cas descendent sous le seuil.' }, { mistake: 'Évaluer avec le même LLM que celui testé', problem: 'Un modèle peut favoriser son propre style de réponse. GPT-5.6 notant une sortie de GPT-5.6 n’est pas une vérification indépendante.', fix: 'Utilisez un modèle différent pour évaluer. Testez GPT-5.6 → évaluez avec Claude. Ou utilisez des évaluateurs humains pour la vérité-sol.' }, { mistake: 'Ignorer la latence et les coûts dans l\'évaluation', problem: 'Un prompt 10% plus précis mais 2× plus lent ne vaut peut-être pas la peine d\'être expédié.', fix: 'Suivez la qualité, la latence ET le coût par réponse. Des outils de traçage comme LangSmith ou Phoenix affichent coût et latence.' } ] },
    relatedReading: { title: 'Lectures connexes', items: [ '[Braintrust vs PromptHub vs Vellum vs Promptfoo : Lequel utiliser ?](/fr/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)', '[Meilleurs outils d\'engineering de prompts 2026 : Classés par cas d\'utilisation](/fr/prompt-engineering/best-prompt-engineering-tools-2026)', '[Meilleurs outils d\'optimisation de prompts pour les équipes 2026](/fr/prompt-engineering/best-prompt-optimization-tools-for-teams)', '[Engineering de prompts vs Fine-Tuning : Comment décider](/fr/prompt-engineering/prompt-engineering-vs-fine-tuning)', '[Optimisation manuelle vs automatisée de prompts 2026](/fr/prompt-engineering/manual-vs-automated-prompt-optimization)', '[Zero-Shot vs Few-Shot Prompting : Quand utiliser chacun](/fr/prompt-engineering/zero-shot-vs-few-shot)' ] },
    faq: { title: 'FAQ : Tests de prompts', faqs: [ { q: 'Qu\'est-ce que le test de prompts ?', a: 'Le test de prompts vérifie que vos sorties LLM correspondent à une réponse de référence ou passent une règle LLM-as-judge. Les tests rapides (unitaires) vérifient un seul prompt en secondes. Les tests lents (batch) évaluent un ensemble de données hors ligne en minutes ou heures.' }, { q: 'Quand dois-je tester les prompts ?', a: 'Testez chaque fois que vous modifiez un prompt, notamment avant de déployer en production. Utilisez les tests CI/CD à chaque commit et l\'évaluation batch pour l\'approbation finale.' }, { q: 'Quelle est la différence entre Promptfoo et Braintrust ?', a: 'Promptfoo est un outil en ligne de commande open source, basé sur des fichiers de configuration et pensé pour la CI/CD. Braintrust est une plateforme hébergée pour des expériences sur des jeux de données, avec juges LLM, relecture humaine et interface web partagée. Les deux peuvent tourner en CI.' }, { q: 'Qu\'est-ce que les métriques RAGAS ?', a: 'RAGAS est un ensemble de métriques pour les pipelines RAG. Dans DeepEval, le score RAGAS est la moyenne de la pertinence de la réponse, de sa fidélité, de la précision du contexte et du rappel du contexte.' }, { q: 'Puis-je utiliser plusieurs outils ensemble ?', a: 'Oui. Utilisez Promptfoo en CI/CD pour les retours rapides, Braintrust pour l\'évaluation batch finale, DeepEval pour les métriques RAG et LangSmith pour le traçage des chaînes multi-étapes.' }, { q: 'Quel outil est gratuit ?', a: 'Promptfoo est open-source et gratuit. DeepEval est gratuit avec évaluations cloud payantes optionnelles. Phoenix est open-source et gratuit. Braintrust et LangSmith proposent des niveaux gratuits. Phoenix est sous Elastic License 2.0, qui n’est pas une licence open source approuvée par l’OSI.' }, { q: 'Comment configurer Promptfoo en CI/CD ?', a: 'Écrivez une configuration YAML avec vos prompts et cas de test, exécutez promptfoo eval dans votre pipeline CI (GitHub Actions, GitLab CI) et échouez la build si les scores descendent sous un seuil.' }, { q: 'Qu\'est-ce qu\'un LLM-as-judge ?', a: 'Un LLM-as-judge utilise un autre LLM (GPT-5.6, Claude) pour évaluer votre sortie selon une rubrique. Cela évalue sans révision humaine mais peut être biaisé. La plupart des outils le supportent.' }, { q: 'Dois-je respecter les obligations légales (CNIL, RGPD) lors du test de prompts avec des données sensibles ?', a: 'Oui, dès que les données de test contiennent des données personnelles : le RGPD exige notamment une base légale (article 6). Promptfoo s’exécute sur votre machine mais envoie les prompts au modèle configuré ; avec un modèle cloud, les données quittent donc votre environnement. Utilisez des données anonymisées ou un modèle local et faites valider les cas sensibles par votre DPO. Un modèle local ne suffit pas à lui seul à garantir la conformité.' }, { q: 'Promptfoo ou DeepEval : lequel choisir ?', a: 'Choisissez Promptfoo si vous voulez définir vos tests dans un fichier YAML et les lancer en ligne de commande sur plusieurs modèles. Choisissez DeepEval si votre équipe travaille en Python et souhaite des tests de type Pytest avec des métriques RAG prêtes à l’emploi. Les deux sont open source et fonctionnent en CI/CD.' }, { q: 'Certains de ces outils ont-ils changé de propriétaire ?', a: 'Oui. OpenAI a annoncé en mars 2026 l’acquisition de Promptfoo, qui indique rester open source sous licence MIT. Dynatrace a finalisé en 2026 le rachat d’Arize AI, l’entreprise derrière Phoenix, et précise que Phoenix reste un projet open source.' } ] },
    sources: { title: 'Sources', items: [ '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — framework CI/CD de test de prompts open-source ; base pour les revendications de vitesse et de fonctionnalités', '[Braintrust Documentation](https://docs.braintrust.dev) — plateforme d\'évaluation batch ; base pour les revendications de révision humaine et LLM-judge', '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — composition du score RAGAS', '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — traçage et débogage LangChain ; base pour les revendications de chaînes multi-étapes', '[Phoenix](https://arize.com/docs/phoenix) — traçage, évaluation et annotation', '[OpenAI : acquisition de Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — annonce du rachat', '[Dynatrace : rachat d’Arize finalisé](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — propriété et statut de Phoenix', '[Tarifs Braintrust](https://www.braintrust.dev/pricing) — limites et prix des offres', '[Tarifs LangSmith](https://www.langchain.com/pricing) — limites et prix des offres' ] }
  }
}, ja: {
  theme: 'ツールとプラットフォーム',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-ja.webp',
  title: 'プロンプトテスト＆評価ツール2026：Promptfoo vs Braintrust vs DeepEval',
  seoTitle: 'プロンプトテスト＆評価ツール2026：Promptfoo vs Braintrust vs DeepEval',
  metaDescription: 'Promptfooは数秒でリグレッション検出（無料）。Braintrustは人間評価者によるバッチ評価（無料ティア、Proは月額249ドル）。DeepEvalはRAGAS指標でRAGを評価。LangSmithは障害をトレース。Phoenixは本番を監視。',
  ogTitle: 'Promptfoo・Braintrust・DeepEval：必要なプロンプトテストはどれ？',
  ogDescription: '高速CI/CD vs バッチ評価 vs RAGスコアリング vs トレーシング vs モニタリング。5ツール、5つの役割。比較表あり。',
  twitterTitle: 'プロンプトテストツール2026：5段階パイプライン比較',
  twitterDescription: 'モデルによる自己採点は独立した検証になりません。Promptfoo→Braintrust→DeepEval→LangSmith→Phoenixの構成を比較します。',
  intro: '**プロンプトテストの役割は2つです。コミットごとの高速な回帰テスト（Promptfoo）と、大きなデータセットを人のレビュー付きで詳しく調べる評価（Braintrust）です。** PromptfooはCI/CDで実行され、マージ前に回帰を知らせます。\n\n**Braintrustは自動スコアラーと人のレビューを組み合わせます。** DeepEvalはRAGAS スコアを含むRAG指標を追加します。このガイドでは、どのツールをいつ使い、どう組み合わせるかを説明します。',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '8分で読める',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'Intermediate',
  primaryTerm: 'プロンプトテストツール',
  audience: 'LLMテストパイプラインを構築するDevOpsエンジニア、MLエンジニア、プラットフォームチーム',
  aboutTopics: ['プロンプトテスト', '評価', 'CI/CDテスト', 'リグレッション検査'],
  toc: [{ label: 'キーポイント', anchor: 'key-takeaways' }, { label: 'なぜプロンプトをテストするのか？', anchor: 'why-test-prompts' }, { label: 'Promptfoo：高速CI/CDテスト', anchor: 'promptfoo-fast-cicd-testing' }, { label: 'Braintrust：低速バッチ評価', anchor: 'braintrust-slow-batch-evaluations' }, { label: 'DeepEval：RAGパイプライン用RAGAS', anchor: 'deepeval-ragas-for-rag-pipelines' }, { label: 'LangSmith：マルチステップチェーンのトレーシング', anchor: 'langsmith-tracing-multi-step-chains' }, { label: 'Phoenix：LLMアプリケーション用オブザーバビリティ', anchor: 'phoenix-observability-for-llm-apps' }, { label: 'PromptQuorum：テスト前のモデル比較', anchor: 'promptquorum' }, { label: '比較表', anchor: 'comparison-table' }, { label: 'ツールの選び方', anchor: 'how-to-choose' }, { label: 'プロンプトテストが失敗する理由', anchor: 'common-mistakes' }, { label: '関連資料', anchor: 'related-reading' }, { label: 'FAQ', anchor: 'faq' }, { label: '情報源', anchor: 'sources' }],
  schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'プロンプトテストツール2026：Promptfoo、Braintrust、DeepEval', description: 'Promptfoo、Braintrust、DeepEval、LangSmith、Phoenixの違い：CI/CDの回帰テスト、人のレビュー付き評価、RAG指標、トレーシング、監視。', datePublished: '2026-04-10', dateModified: '2026-12-11', author: { '@type': 'Organization', name: 'PromptQuorum' }, publisher: { '@type': 'Organization', name: 'PromptQuorum' }, url: 'https://www.promptquorum.com/ja/prompt-engineering/best-prompt-testing-evaluation-tools', inLanguage: 'ja', speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] }, educationalLevel: 'Intermediate', proficiencyLevel: 'Intermediate', about: [ { '@type': 'Thing', 'name': 'プロンプトテスト' }, { '@type': 'Thing', 'name': 'LLM評価' }, { '@type': 'Thing', 'name': 'CI/CDテスト' } ] },
  faqSchema: { '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: 'ja', mainEntity: [{ '@type': 'Question', name: 'プロンプトテストとは？', acceptedAnswer: { '@type': 'Answer', text: 'プロンプトテストは、LLM出力が参照答と一致するか、LLM-as-Judge ルールを満たすことを確認します。高速テスト（ユニット）は単一プロンプトを秒単位でチェック。低速テスト（バッチ）は分単位またはスケール可能なデータセットをオフラインで評価します。' } }, { '@type': 'Question', name: 'いつプロンプトをテストすべきですか？', acceptedAnswer: { '@type': 'Answer', text: 'プロンプトを変更するたびに、特に本番環境にデプロイする前にテストしてください。すべてのコミットに対してCI/CDテストを使用し、最終的な承認のためにバッチ評価を使用します。' } }, { '@type': 'Question', name: 'PromptfooとBraintrust の違いは？', acceptedAnswer: { '@type': 'Answer', text: 'Promptfooは設定ファイルとCI/CDパイプラインを中心にしたオープンソースのCLIツールです。Braintrustは、LLMジャッジ、人のレビュー、共有Web画面を備え、データセットで実験するホスト型プラットフォームです。どちらもCIで実行できます。' } }, { '@type': 'Question', name: 'RAGAS メトリクスとは？', acceptedAnswer: { '@type': 'Answer', text: 'RAGASはRAGパイプライン向けの評価指標群です。DeepEvalのRAGASスコアは、回答の関連性、忠実性、コンテキスト適合率、コンテキスト再現率の平均です。' } }, { '@type': 'Question', name: '複数のツールを組み合わせることはできますか？', acceptedAnswer: { '@type': 'Answer', text: 'はい。CI/CD では Promptfoo、最終バッチ評価には Braintrust、RAG メトリクスには DeepEval、マルチステップチェーン トレーシングには LangSmith を使用します。' } }, { '@type': 'Question', name: 'どのツールが無料ですか？', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo はオープンソース、無料。DeepEval と Phoenix は無料。Braintrust と LangSmith は無料ティアを提供します。PhoenixのライセンスはElastic License 2.0で、OSI承認のオープンソースライセンスではありません。' } }, { '@type': 'Question', name: 'CI/CD で Promptfoo をセットアップするには？', acceptedAnswer: { '@type': 'Answer', text: 'プロンプトとテストケースを含む YAML 設定を記述し、CI パイプライン（GitHub Actions、GitLab CI）で promptfoo eval を実行し、スコアが閾値を下回った場合はビルドを失敗させます。' } }, { '@type': 'Question', name: 'LLM-as-Judge とは？', acceptedAnswer: { '@type': 'Answer', text: 'LLM-as-Judge は別の LLM（GPT-5.6、Claude）を使用して、出力をルーブリックに対して採点します。人間のレビューなしで評価をスケーリングできますが、バイアスがある可能性があります。' } }, { '@type': 'Question', name: 'PromptfooとDeepEvalはどちらを使うべきですか？', acceptedAnswer: { '@type': 'Answer', text: 'YAMLファイルでテストを定義し、コマンドラインから複数のモデルに対して実行したい場合はPromptfooです。Pythonで開発していて、Pytest形式のテストと用意済みのRAG指標がほしい場合はDeepEvalです。どちらもオープンソースで、CI/CDで実行できます。' } }, { '@type': 'Question', name: 'これらのツールの所有者は変わりましたか？', acceptedAnswer: { '@type': 'Answer', text: 'はい。OpenAIは2026年3月にPromptfooの買収を発表し、PromptfooはMITライセンスのオープンソースを維持するとしています。Dynatraceは2026年にPhoenixの開発元Arize AIの買収を完了し、Phoenixはオープンソースプロジェクトであり続けるとしています。' } }] },
  itemListSchema: { '@context': 'https://schema.org', '@type': 'ItemList', inLanguage: 'ja', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Promptfoo：高速CI/CDテスト', url: 'https://promptfoo.dev' }, { '@type': 'ListItem', position: 2, name: 'Braintrust：低速バッチ評価', url: 'https://braintrust.dev' }, { '@type': 'ListItem', position: 3, name: 'DeepEval：RAGパイプライン用RAGAS', url: 'https://deepeval.com' }, { '@type': 'ListItem', position: 4, name: 'LangSmith：マルチステップチェーンのトレーシング', url: 'https://smith.langchain.com' }, { '@type': 'ListItem', position: 5, name: 'Phoenix：LLMアプリケーション用オブザーバビリティ', url: 'https://arize.com/phoenix' }] },
  howToSchema: { '@context': 'https://schema.org', '@type': 'HowTo', 'name': 'プロンプトテストスタックの選び方', 'inLanguage': 'ja', 'description': 'LLMアプリケーション用に適切なプロンプトテストツールの組み合わせを選択するための6ステップガイド。', 'step': [ { '@type': 'HowToStep', 'position': 1, 'name': 'Promptfooから始める', 'text': 'すべて：CI/CDパイプラインで Promptfoo（無料）から始めます。すべてのコミットでテストを実行します。これは非交渉です。' }, { '@type': 'HowToStep', 'position': 2, 'name': 'ブレインストラストを本番環境の承認に追加', 'text': '本番環境出荷：リリース前の人間承認を含む最終バッチ評価に Braintrust を追加します。' }, { '@type': 'HowToStep', 'position': 3, 'name': 'RAGパイプライン用にDeepEvalを追加', 'text': 'RAGパイプライン：検索固有のRAGAS メトリクスに DeepEval を追加します。' }, { '@type': 'HowToStep', 'position': 4, 'name': 'マルチステップチェーン用にLangSmithを追加', 'text': 'マルチステップチェーン：トレーシング用に LangSmith を追加します。Promptfoo がリグレッションを検出したとき、LangSmith はチェーン内のどこで破損したかを表示します。' }, { '@type': 'HowToStep', 'position': 5, 'name': '本番環境監視用にPhoenixを追加', 'text': '本番環境監視：リアルタイムオブザーバビリティ（レイテンシー、コスト、ドリフト検出）に Phoenix を追加します。' }, { '@type': 'HowToStep', 'position': 6, 'name': 'モデル選択用にPromptQuorumを使用', 'text': 'モデル選択：テストスイート構築前に、特定プロンプト上でモデルを比較するために PromptQuorum を最初に実行します。' } ] },
  sections: { keyTakeaways: { isTldr: true, items: ['CI/CDテスト用に Promptfoo を使用（秒単位、オープンソース、リグレッション検出）', '最終評価にはBraintrustを使用（大きなデータセット、人とLLMによる採点、ベースライン比較）', 'RAG 固有の評価には DeepEval を使用（RAGAS メトリクス、検索 + コンテキスト + 合成）', 'マルチステップチェーンのトレーシングには LangSmith を使用（デバッグ、失敗根因を理解）', 'モデル比較には PromptQuorum を使用（テスト対象モデル、サイドバイサイド表示、秒単位）', 'ツールを組み合わせる：Promptfoo を CI で → Braintrust で署名 → LangSmith でデバッグ', 'LLM-as-Judge は人間なしでスケーリングしますが、バイアスの可能性あり。ゴールドスタンダードに対して検証してください。'] }, whyTestPrompts: { title: 'なぜプロンプトをテストするのか？', content: '**本ガイドはテストおよび評価ツールのみに焦点を当てています。** プロンプトエンジニアリングツール全体の概要については、[2026年ベストプロンプトエンジニアリングツール](/ja/prompt-engineering/best-prompt-engineering-tools-2026)を参照してください。チーム協業機能については、[2026年チーム向けプロンプト最適化ツール](/ja/prompt-engineering/best-prompt-optimization-tools-for-teams)を参照してください。\n\n**プロンプトの変更は本番環境に影響することがあります。** 言い換えひとつで精度が下がったり、エッジケースを見落としたり、トーンが変わったりします。テストを行えば、こうした回帰をユーザーに届く前に検出できます。2つの流れを組み合わせます。CI/CDでの高速テスト（少数ケース、自動）と、リリース前の人のレビューを伴う大規模なバッチ評価です。テストがなければ安全に改善を重ねられません。' }, promptfoo: { title: 'Promptfoo：高速CI/CDテスト', content: '**Promptfoo はオープンソース、CLI ファースト、CI/CD パイプライン向けに構築されています。** 秒単位で実行され、コミットごとにリグレッションをキャッチし、スコア低下時にビルドを失敗させます。プロンプトとテストケースを含む YAML 設定を記述し、promptfoo eval を実行してスコアを取得します。Promptfoo は文字列類似性、正規表現、LLM-as-Judge、カスタムグレーダーに対応しています。OpenAIは[2026年3月にPromptfooの買収を発表](https://openai.com/index/openai-to-acquire-promptfoo/)しました。プロジェクトはMITライセンスのオープンソースであり続けるとしています。', numberedItems: ['Promptfoo を頻繁に出荷する場合に使用（日次/週次）', '小さなテストセット（100～500ケース）に最適', '価格：無料（オープンソース、MIT ライセンス）'] }, braintrust: { title: 'Braintrust：低速バッチ評価', content: '**本番前に人のレビューとベースライン追跡が必要な場合は、Braintrustを使用してください。** ホスト型のプラットフォームで、データセットに対する実験を実行し、コード・LLMジャッジ・人のレビューで出力を採点し、実行結果を並べて比較して、ベースラインからの回帰を追跡できます。評価はCI/CDでも実行できます。所要時間はデータセットの規模、モデルの応答時間、手作業のレビュー量で変わります。', numberedItems: ['リリース前の最終承認に Braintrust を使用', '大きなテストセット（1000+）と人間レビューに最適', '価格：無料のStarterプラン（月あたり処理データ1 GB、スコア10,000件）、Proは月額249ドル'] }, deepeval: { title: 'DeepEval：RAGパイプライン用RAGAS', content: '**[RAGパイプライン](/ja/prompt-engineering/rag-explained)を構築し、検索と生成を別々に採点したい場合はDeepEvalを使用してください。** DeepEvalはConfident AIの創業者によるオープンソースのPythonライブラリ（Apache 2.0）です。検索側（コンテキストの関連性・適合率・再現率）と生成側（回答の関連性・忠実性）を採点し、まとめたRAGAS指標も備え、PytestでCI/CDに組み込めます。WebプラットフォームのConfident AIは任意です。', numberedItems: ['RAG アーキテクチャを使用する場合は DeepEval を使用', '検索 + 合成を個別に測定', '価格：無料（オプションの有料クラウド評価付き）'] }, langsmith: { title: 'LangSmith：マルチステップチェーンのトレーシング', content: '**マルチステップチェーンをデバッグして失敗箇所を特定する必要がある場合は LangSmith を使用してください。** LangSmith はすべての LLM 呼び出しをトレース、レイテンシーとコストを測定し、各ステップでボトルネックを特定するためにドリルダウンできます。Promptfoo がリグレッションを検出したとき、LangSmith はチェーン内のどこ（検索→合成→ランキング）で失敗が発生したかを正確に表示します。[LangChain](/ja/local-llms/local-ai-agents-langgraph-ollama)とのネイティブ統合。', numberedItems: ['マルチステップチェーンのデバッグに LangSmith を使用', 'LangChain を使用する場合は必須', '価格：無料のDeveloperプラン（月5,000件のベーストレースまで）、Plusは1ユーザー月額39ドル＋従量料金'] }, phoenix: { title: 'Phoenix：LLMアプリケーション用オブザーバビリティ', content: '**オブザーバビリティ（稼働中アプリのプロンプトのトレースと評価）が必要な場合はPhoenixを使用してください。** Phoenixはプロンプト、応答、埋め込み、レイテンシーを記録し、評価・データセット・実験に対応します。セルフホストが可能です。開発元のArize AIは[2026年にDynatraceに買収されました](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize)。DynatraceはPhoenixを引き続きオープンソースプロジェクトとして提供するとしています。', numberedItems: ['本番環境オブザーバビリティに Phoenix を使用', 'セルフホストは無料。ソースはElastic License 2.0で公開', 'セルフホスト可能またはクラウドマネージド'] }, promptquorum: { id: 'promptquorum', title: 'PromptQuorum：テスト前のモデル比較', content: '**テストスイートで使うモデルを決める前に、PromptQuorumで同じプロンプトをGPT-5.6、Claude、Gemini、ローカルLLMに一度に送って比較できます。** PromptQuorumは当サイトの自社製品です。人が回答を見比べるためのもので、CIの自動合否判定用ではないため、テストツールと併用してください。', numberedItems: ['Promptfoo テストスイート構築前の最初のステップとして PromptQuorum を使用', 'コンセンサススコアリングで25+モデルをサイドバイサイド比較', '価格：無料のパブリックベータ。クラウドモデルは自分のAPIキーが必要'] }, comparisonTable: { id: 'comparison-table', title: '比較表：機能マトリックス', content: '**機能の内訳は次のとおりです：**', columns: ['ツール', '速度', 'ユースケース', 'CI/CD', '人間レビュー', '価格'], rows: [{ 'ツール': '[Promptfoo](https://promptfoo.dev)', '速度': '秒単位', 'ユースケース': 'ユニットテスト、リグレッション', 'CI/CD': '✅ ネイティブ', '人間レビュー': '✓ Web画面', '価格': '無料（MIT）' }, { 'ツール': '[Braintrust](https://braintrust.dev)', '速度': '分～時間', 'ユースケース': 'バッチ評価、承認', 'CI/CD': '✓ API', '人間レビュー': '✅ はい', '価格': '無料 / 月額249ドル' }, { 'ツール': '[DeepEval](https://deepeval.com)', '速度': '分単位', 'ユースケース': 'RAGパイプラインスコアリング', 'CI/CD': '✓ Python', '人間レビュー': '✗ いいえ', '価格': '無料 + 有料クラウド' }, { 'ツール': '[LangSmith](https://smith.langchain.com)', '速度': 'リアルタイム', 'ユースケース': 'トレーシング、デバッグ', 'CI/CD': '✓ API', '人間レビュー': '✓ アノテーションキュー', '価格': '無料 / 1人月39ドル' }, { 'ツール': '[Phoenix](https://arize.com/phoenix)', '速度': 'リアルタイム', 'ユースケース': '本番環境監視', 'CI/CD': '✓ API', '人間レビュー': '✓ アノテーション', '価格': 'セルフホスト無料（ELv2）' }, { 'ツール': '[PromptQuorum](https://www.promptquorum.com)', '速度': '秒単位', 'ユースケース': 'モデル比較', 'CI/CD': '✗ いいえ', '人間レビュー': '✓ サイドバイサイド', '価格': '無料ベータ' }] }, howToChoose: { id: 'how-to-choose', title: 'テストスタックの選び方', numberedItems: ['すべて：CI/CD パイプラインで Promptfoo（無料）から始めます。すべてのコミットでテストを実行します。これは非交渉です。', '本番環境出荷：リリース前の人間承認を含む最終バッチ評価に Braintrust を追加します。', 'RAG パイプライン：検索固有の RAGAS メトリクスに DeepEval を追加します。Promptfoo はパイプライン全体をテスト。DeepEval は検索層を診断します。', 'マルチステップチェーン：トレーシングに LangSmith を追加します。Promptfoo がリグレッションを検出したとき、LangSmith はチェーン内のどこで破損したかを表示します。', '本番環境監視：リアルタイムオブザーバビリティに Phoenix を追加（レイテンシー、コスト、ドリフト検出）。', 'モデル選択：テストスイート構築前に、特定プロンプト上でモデルを比較するために PromptQuorum を最初に実行します。'] }, commonMistakes: { id: 'common-mistakes', title: 'プロンプトテストが失敗する理由', mistakes: [{ mistake: 'ハッピーパスのみをテスト', problem: 'エッジケース（空の入力、非常に長い入力、矛盾した指示）には、本番障害の原因が多く潜んでいます。', fix: 'シナリオごとに最低20の代表的ケース（敵対的入力を含む）をテストしてください。' }, { mistake: 'リグレッションをテストしない', problem: '1つのケースを改善するプロンプト変更が、他のケースを壊すことがあります。ベースライン比較がなければ、確認しないまま出荷することになります。', fix: '新しいバージョンごとに古いテストセットを実行してください。ケースの10%以上が閾値を下回った場合はリバートします。' }, { mistake: 'テスト対象と同じ LLM でグレーディング', problem: 'モデルは自分の回答の書き方を高く評価することがあります。GPT-5.6がGPT-5.6の出力を採点しても、独立した検証にはなりません。', fix: 'グレーディング用に異なるモデルを使用してください。GPT-5.6をテスト→Claude でグレード。または人間を地上の真実として使用します。' }, { mistake: '評価でレイテンシーとコストを無視', problem: '10%より正確なプロンプトでも、2倍遅い場合は出荷する価値がないかもしれません。', fix: '出力ごとの品質、レイテンシー、コストを追跡してください。LangSmithやPhoenixなどのトレーシングツールでコストとレイテンシーを確認できます。' }] }, relatedReading: { title: '関連資料', items: ['[Braintrust vs PromptHub vs Vellum vs Promptfoo：どれを使う？](/ja/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)', '[2026年ベストプロンプトエンジニアリングツール：ユースケース別にランク付け](/ja/prompt-engineering/best-prompt-engineering-tools-2026)', '[2026年チーム向けベストプロンプト最適化ツール](/ja/prompt-engineering/best-prompt-optimization-tools-for-teams)', '[プロンプトエンジニアリング vs ファインチューニング：選び方](/ja/prompt-engineering/prompt-engineering-vs-fine-tuning)', '[手動 vs 自動プロンプト最適化 2026](/ja/prompt-engineering/manual-vs-automated-prompt-optimization)', '[ゼロショット vs フューショットプロンプティング：いつ各を使う](/ja/prompt-engineering/zero-shot-vs-few-shot)'] }, faq: { title: 'プロンプトテストFAQ', faqs: [{ q: 'プロンプトテストとは？', a: 'プロンプトテストは、LLM 出力が参照答と一致するか、LLM-as-Judge ルールを満たすことを確認します。高速テスト（ユニット）は単一プロンプトを秒単位でチェック。低速テスト（バッチ）は分単位またはスケール可能なデータセットをオフラインで評価します。' }, { q: 'いつプロンプトをテストすべきですか？', a: 'プロンプトを変更するたびに、特に本番環境にデプロイする前にテストしてください。すべてのコミットに対して CI/CD テストを使用し、最終承認にはバッチ評価を使用します。' }, { q: 'Promptfoo と Braintrust の違いは？', a: 'Promptfooは設定ファイルとCI/CDパイプラインを中心にしたオープンソースのCLIツールです。Braintrustは、LLMジャッジ、人のレビュー、共有Web画面を備え、データセットで実験するホスト型プラットフォームです。どちらもCIで実行できます。' }, { q: 'RAGAS メトリクスとは？', a: 'RAGASはRAGパイプライン向けの評価指標群です。DeepEvalのRAGASスコアは、回答の関連性、忠実性、コンテキスト適合率、コンテキスト再現率の平均です。' }, { q: '複数のツールを組み合わせることはできますか？', a: 'はい。CI/CD で Promptfoo を使用して高速フィードバック、最終バッチ評価に Braintrust、RAG メトリクスに DeepEval、マルチステップチェーン トレーシングに LangSmith を使用します。' }, { q: 'どのツールが無料ですか？', a: 'Promptfoo はオープンソース、無料。DeepEval は無料（オプションの有料クラウド評価付き）。Phoenix はオープンソース、無料。Braintrust と LangSmith は無料ティアを提供します。PhoenixのライセンスはElastic License 2.0で、OSI承認のオープンソースライセンスではありません。' }, { q: 'CI/CD で Promptfoo をセットアップするには？', a: 'プロンプトとテストケースを含む YAML 設定を記述し、CI パイプライン（GitHub Actions、GitLab CI）で promptfoo eval を実行し、スコアが閾値を下回った場合はビルドを失敗させます。' }, { q: 'LLM-as-Judge とは？', a: 'LLM-as-Judge は別の LLM（GPT-5.6、Claude）を使用して、出力をルーブリックに対して採点します。人間のレビューなしで評価をスケーリングしますが、バイアスがある可能性があります。ほとんどのツールがこれに対応しています。' }, { q: 'PromptfooとDeepEvalはどちらを使うべきですか？', a: 'YAMLファイルでテストを定義し、コマンドラインから複数のモデルに対して実行したい場合はPromptfooです。Pythonで開発していて、Pytest形式のテストと用意済みのRAG指標がほしい場合はDeepEvalです。どちらもオープンソースで、CI/CDで実行できます。' }, { q: 'これらのツールの所有者は変わりましたか？', a: 'はい。OpenAIは2026年3月にPromptfooの買収を発表し、PromptfooはMITライセンスのオープンソースを維持するとしています。Dynatraceは2026年にPhoenixの開発元Arize AIの買収を完了し、Phoenixはオープンソースプロジェクトであり続けるとしています。' }] }, sources: { title: '情報源', items: ['[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — オープンソース CI/CD プロンプトテストフレームワーク。速度と機能要求の根拠', '[Braintrust Documentation](https://docs.braintrust.dev) — バッチ評価プラットフォーム。人間レビューと LLM Judge 要求の根拠', '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — RAGASスコアの構成', '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — LangChain トレーシングとデバッグ。マルチステップチェーン要求の根拠', '[Phoenix](https://arize.com/docs/phoenix) — トレーシング、評価、アノテーション機能', '[OpenAI：Promptfooの買収](https://openai.com/index/openai-to-acquire-promptfoo/) — 買収の発表', '[Dynatrace：Arizeの買収完了](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — Phoenixの所有者と状況', '[Braintrustの料金](https://www.braintrust.dev/pricing) — プランの上限と価格', '[LangSmithの料金](https://www.langchain.com/pricing) — プランの上限と価格'] } }
}, zh: {
  theme: '工具与平台',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-zh.webp',
  title: '提示词测试与评估工具2026：Promptfoo vs Braintrust vs DeepEval',
  seoTitle: '提示词测试与评估工具2026：Promptfoo vs Braintrust vs DeepEval',
  metaDescription: 'Promptfoo数秒检测回归（免费）。Braintrust支持人工评审的批量评估（免费层；Pro版249美元/月）。DeepEval用RAGAS指标评估RAG。LangSmith追踪故障。Phoenix监控生产环境。完整管道对比。',
  ogTitle: 'Promptfoo、Braintrust还是DeepEval：你需要哪种提示词测试？',
  ogDescription: '快速CI/CD vs 批量评估 vs RAG评分 vs 链路追踪 vs 生产监控。5款工具，5种职责。对比表在内。',
  twitterTitle: '提示词测试工具2026：5阶段管道全面对比',
  twitterDescription: '让模型给自己打分不算独立验证。对比整套工具：Promptfoo→Braintrust→DeepEval→LangSmith→Phoenix。',
  intro: '**提示词测试有两项任务：每次提交时的快速回归测试（Promptfoo），以及在更大数据集上、带人工审核的深入评估（Braintrust）。** Promptfoo在CI/CD中运行，在合并前提示回归问题。\n\n**Braintrust把自动评分器与人工审核结合起来。** DeepEval补充RAG指标，包括RAGAS分数。本指南说明何时使用哪个工具以及如何配合。',
  publishDate: '2026-04-10',
  dateModified: '2026-12-11',
  lastFactChecked: '2026-12-11',
  readTime: '阅读约8分钟',
  freshness_tier: 'semi_annual',
  next_refresh_due: '2027-06-11',
  educationalLevel: 'Intermediate',
  primaryTerm: '提示词测试工具',
  audience: 'DevOps工程师、机器学习工程师和构建LLM测试管道的平台团队',
  aboutTopics: ['提示词测试', '评估', 'CI/CD测试', '回归测试'],
  toc: [
    { label: '关键要点', anchor: 'key-takeaways' },
    { label: '为什么要测试提示词？', anchor: 'why-test-prompts' },
    { label: 'Promptfoo：快速CI/CD测试', anchor: 'promptfoo-fast-cicd-testing' },
    { label: 'Braintrust：缓慢批量评估', anchor: 'braintrust-slow-batch-evaluations' },
    { label: 'DeepEval：用于RAG管道的RAGAS', anchor: 'deepeval-ragas-for-rag-pipelines' },
    { label: 'LangSmith：多步链的追踪', anchor: 'langsmith-tracing-multi-step-chains' },
    { label: 'Phoenix：LLM应用的可观测性', anchor: 'phoenix-observability-for-llm-apps' },
    { label: 'PromptQuorum：测试前的模型对比', anchor: 'promptquorum' },
    { label: '对比表', anchor: 'comparison-table' },
    { label: '如何选择', anchor: 'how-to-choose' },
    { label: '为什么提示词测试会失败？', anchor: 'common-mistakes' },
    { label: '延伸阅读', anchor: 'related-reading' },
    { label: '常见问题', anchor: 'faq' },
    { label: '资源', anchor: 'sources' }
  ],
  schema: {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: '提示词测试工具2026：Promptfoo、Braintrust、DeepEval',
    description: 'Promptfoo、Braintrust、DeepEval、LangSmith和Phoenix有何不同：CI/CD回归测试、带人工审核的评估、RAG指标、链路追踪与监控。',
    datePublished: '2026-04-10',
    dateModified: '2026-12-11',
    author: {
      '@type': 'Organization',
      name: 'PromptQuorum'
    },
    publisher: {
      '@type': 'Organization',
      name: 'PromptQuorum'
    },
    url: 'https://www.promptquorum.com/zh/prompt-engineering/best-prompt-testing-evaluation-tools',
    inLanguage: 'zh',
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.article-intro', '.key-takeaways']
    },
    educationalLevel: 'Intermediate',
    proficiencyLevel: 'Intermediate',
    about: [
      { '@type': 'Thing', 'name': '提示词测试' },
      { '@type': 'Thing', 'name': 'LLM评估' },
      { '@type': 'Thing', 'name': 'CI/CD测试' }
    ]
  },
  faqSchema: {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'zh',
    mainEntity: [
      {
        '@type': 'Question',
        name: '什么是提示词测试？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '提示词测试验证LLM输出是否与参考答案匹配或是否通过LLM-as-Judge规则。快速测试（单元）在秒内检查单个提示。慢速测试（批量）离线评估数据集，耗时分钟到小时。'
        }
      },
      {
        '@type': 'Question',
        name: '我应该何时测试提示词？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '每当您更改提示词时进行测试，特别是在部署到生产前。对每次提交使用CI/CD测试，对最终签署使用批量评估。'
        }
      },
      {
        '@type': 'Question',
        name: 'Promptfoo和Braintrust有什么区别？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Promptfoo是以配置文件和CI/CD流水线为核心的开源CLI工具。Braintrust是托管平台，用于在数据集上做实验，提供LLM评审、人工审核和共享网页界面。两者都能在CI中运行。'
        }
      },
      {
        '@type': 'Question',
        name: '什么是RAGAS指标？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'RAGAS是一组用于RAG管道的评估指标。在DeepEval中，RAGAS分数是答案相关性、忠实度、上下文精确率和上下文召回率的平均值。'
        }
      },
      {
        '@type': 'Question',
        name: '我可以一起使用多个工具吗？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '可以。在CI/CD中使用Promptfoo进行快速反馈，Braintrust进行最终批量评估，DeepEval进行RAG特定指标，LangSmith进行多步链追踪。'
        }
      },
      {
        '@type': 'Question',
        name: '哪个工具是免费的？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Promptfoo是开源和免费的。DeepEval免费，可选付费云评估。Phoenix是开源和免费的。Braintrust和LangSmith提供免费层级。Phoenix采用Elastic License 2.0，该许可证并非OSI认可的开源许可证。'
        }
      },
      {
        '@type': 'Question',
        name: '我如何在CI/CD中设置Promptfoo？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '使用您的提示和测试用例编写YAML配置，在CI管道中运行promptfoo eval（GitHub Actions、GitLab CI），如果分数低于阈值，则使构建失败。'
        }
      },
      {
        '@type': 'Question',
        name: '什么是LLM-as-Judge？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'LLM-as-Judge使用另一个LLM（GPT-5.6、Claude）根据标准评估您的输出。它在没有人类审查的情况下扩展评估，但可能存在偏见。大多数工具支持此功能。'
        }
      },
      {
        '@type': 'Question',
        name: '使用提示词测试工具时需要遵守中国数据安全法吗？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '只要测试数据涉及个人信息或受监管数据，就需要考虑《数据安全法》和《个人信息保护法》。Promptfoo在本机运行，但会把提示词发送给所配置的模型；使用云端模型时，数据会离开本地环境。建议使用匿名化数据或本地模型，具体合规问题请咨询法律专业人士。'
        }
      },
      {
        '@type': 'Question',
        name: '本地推理如何满足中国企业合规要求？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '搭配本地模型时，提示词可以保留在组织内部，这有助于减少数据跨境传输。但本地部署本身并不等于合规，数据分类、访问控制和适用的行业规定仍需单独评估，请咨询法律专业人士。'
        }
      }, { '@type': 'Question', name: 'Promptfoo和DeepEval该用哪个？', acceptedAnswer: { '@type': 'Answer', text: '如果想在YAML文件中定义测试，并通过命令行针对多个模型运行，请用Promptfoo。如果团队使用Python，希望以Pytest方式编写测试并使用现成的RAG指标，请用DeepEval。两者都开源，也都能在CI/CD中运行。' } }, { '@type': 'Question', name: '这些工具的归属有变化吗？', acceptedAnswer: { '@type': 'Answer', text: '有。OpenAI于2026年3月宣布收购Promptfoo，Promptfoo表示仍以MIT许可证开源。Dynatrace在2026年完成了对Phoenix开发商Arize AI的收购，并表示Phoenix仍是开源项目。' } }
    ]
  },
  itemListSchema: {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: 'zh',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Promptfoo：快速CI/CD测试',
        url: 'https://promptfoo.dev'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Braintrust：缓慢批量评估',
        url: 'https://braintrust.dev'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'DeepEval：用于RAG管道的RAGAS',
        url: 'https://deepeval.com'
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'LangSmith：多步链的追踪',
        url: 'https://smith.langchain.com'
      },
      {
        '@type': 'ListItem',
        position: 5,
        name: 'Phoenix：LLM应用的可观测性',
        url: 'https://arize.com/phoenix'
      }
    ]
  },
  howToSchema: {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': '如何选择您的提示词测试技术栈',
    'description': '为您的LLM应用程序选择合适的提示词测试工具组合的6步指南。',
    'step': [
      {
        '@type': 'HowToStep',
        'position': 1,
        'name': '从Promptfoo开始',
        'text': '所有人：在CI/CD管道中从Promptfoo（免费）开始。在每次提交时运行测试。这是非协议的。'
      },
      {
        '@type': 'HowToStep',
        'position': 2,
        'name': '为生产批准添加Braintrust',
        'text': '发布到生产：在发布前添加Braintrust进行最终批量评估，包括人工批准。'
      },
      {
        '@type': 'HowToStep',
        'position': 3,
        'name': '为RAG管道添加DeepEval',
        'text': 'RAG管道：添加DeepEval用于检索特定的RAGAS指标。'
      },
      {
        '@type': 'HowToStep',
        'position': 4,
        'name': '为多步链添加LangSmith',
        'text': '多步链：添加LangSmith进行追踪。当Promptfoo检测到回归时，LangSmith显示链中的哪里断裂了。'
      },
      {
        '@type': 'HowToStep',
        'position': 5,
        'name': '为生产监控添加Phoenix',
        'text': '生产监控：添加Phoenix用于实时可观测性——延迟、成本和漂移检测。'
      },
      {
        '@type': 'HowToStep',
        'position': 6,
        'name': '使用PromptQuorum进行模型选择',
        'text': '模型选择：在构建测试套件前，首先运行PromptQuorum来比较模型在您特定提示词上的性能。'
      }
    ]
  },
  sections: {
    keyTakeaways: {
      isTldr: true,
      items: [
        '将Promptfoo用于CI/CD测试（秒级、开源、捕获回归）',
        '使用Braintrust做最终评估（更大的数据集、人工与LLM评分、基线对比）',
        '将DeepEval用于RAG特定评估（RAGAS指标、检索+上下文+合成）',
        '将LangSmith用于追踪（调试多步链，理解故障根本原因）',
        '将PromptQuorum用于模型对比（哪个模型要测试，秒级并排对比）',
        '组合工具：Promptfoo在CI中→Braintrust用于发布→LangSmith用于调试',
        'LLM-as-Judge在没有人类情况下扩展评估，但可能存在偏见——对照黄金标准验证'
      ]
    },
    whyTestPrompts: {
      title: '为什么要测试提示词？',
      content: '**本指南仅关注测试和评估工具。** 有关完整的提示词工程工具景观，请参见[2026年最佳提示词工程工具](/zh/prompt-engineering/best-prompt-engineering-tools-2026)。有关团队协作功能，请参见[2026年团队最佳提示词优化工具](/zh/prompt-engineering/best-prompt-optimization-tools-for-teams)。\n\n**修改提示词可能影响生产环境。** 换一种措辞就可能降低准确性、漏掉边界情况或改变语气。测试能在问题到达用户之前发现回归。两种流程互相配合：CI/CD中的快速测试（用例少、自动化），以及发布前带人工审核的大批量评估。没有测试，就无法安全地迭代。'
    },
    promptfoo: {
      title: 'Promptfoo：快速CI/CD测试',
      content: '**Promptfoo是开源的、CLI优先的，为CI/CD管道构建。** 它在秒内运行，在每次提交时捕获回归，如果分数下降则使构建失败。使用提示和测试用例编写YAML配置，运行promptfoo eval，获得分数。Promptfoo支持字符串相似度、正则表达式、LLM-as-Judge和自定义评估器。OpenAI于[2026年3月宣布](https://openai.com/index/openai-to-acquire-promptfoo/)收购Promptfoo；该项目表示仍以MIT许可证开源。',
      numberedItems: [
        '如果您经常发布（每日/每周），请使用Promptfoo',
        '最适合小测试集（100-500个用例）',
        '定价：免费（开源、MIT许可证）'
      ]
    },
    braintrust: {
      title: 'Braintrust：缓慢批量评估',
      content: '**如果发布到生产前需要人工审核和基线跟踪，请使用Braintrust。** 它是一个托管平台，可在数据集上运行实验，用代码、LLM评审或人工审核给输出评分，并排比较多次运行，并跟踪相对基线的回归。评估也可以在CI/CD中运行。耗时取决于数据集规模、模型延迟和人工审核量。',
      numberedItems: [
        '在发布前使用Braintrust进行最终签署',
        '最适合大型测试集（1000+）和人类审查',
        '定价：免费Starter版（每月1 GB处理数据和10,000次评分）；Pro版249美元/月'
      ]
    },
    deepeval: {
      title: 'DeepEval：用于RAG管道的RAGAS',
      content: '**如果您构建[RAG管道](/zh/prompt-engineering/rag-explained)并需要分别评估检索和生成质量，请使用DeepEval。** DeepEval是由Confident AI创始团队开发的开源Python库（Apache 2.0）。它评估检索端（上下文相关性、精确率、召回率）和生成端（答案相关性、忠实度），提供组合的RAGAS指标，并可通过Pytest在CI/CD中运行。Confident AI网页平台为可选项。',
      numberedItems: [
        '如果您使用RAG架构，请使用DeepEval',
        '分别衡量检索+合成',
        '定价：免费，可选付费云评估'
      ]
    },
    langsmith: {
      title: 'LangSmith：多步链的追踪',
      content: '**如果您需要调试多步链并找到故障发生位置，请使用LangSmith。** LangSmith追踪每个LLM调用，衡量延迟和成本，让您深入到每个步骤以识别瓶颈。当Promptfoo标记回归时，LangSmith显示链中（检索→合成→排名）发生故障的确切位置。与[LangChain](/zh/local-llms/local-ai-agents-langgraph-ollama)本地集成。',
      numberedItems: [
        '使用LangSmith调试多步链',
        '如果使用LangChain则至关重要',
        '定价：免费Developer版（每月最多5,000条基础追踪）；Plus版每席位39美元/月，另加用量费用'
      ]
    },
    phoenix: {
      title: 'Phoenix：LLM应用的可观测性',
      content: '**如果您需要可观测性，即追踪和评估运行中应用的提示词，请使用Phoenix。** Phoenix记录提示词、响应、嵌入和延迟，支持评估、数据集和实验，可自托管。它由Arize AI开发，该公司[于2026年被Dynatrace收购](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize)；Dynatrace表示Phoenix仍将作为开源项目提供。',
      numberedItems: [
        '使用Phoenix进行生产可观测性',
        '自托管免费；源代码按Elastic License 2.0公开',
        '可自托管或云托管'
      ]
    },
    promptquorum: {
      id: 'promptquorum',
      title: 'PromptQuorum：测试前的模型对比',
      content: '**在为测试套件确定模型之前，可以用PromptQuorum把同一提示词一次发送给GPT-5.6、Claude、Gemini和本地LLM进行比较。** 这是我们自己的产品。它用于人工对比回答，而不是在CI中自动判定通过与否，因此请与测试工具配合使用。',
      numberedItems: [
        '在构建Promptfoo测试套件前使用PromptQuorum作为第一步',
        '使用共识评分对比25+个模型并排',
        '定价：免费公开测试版；云端模型需要自备API密钥'
      ]
    },
    comparisonTable: {
      id: 'comparison-table',
      title: '对比表：功能矩阵',
      content: '**功能对比如下：**',
      columns: ['工具', '速度', '用途', 'CI/CD', '人类审查', '定价'],
      rows: [
        {
          '工具': '[Promptfoo](https://promptfoo.dev)',
          '速度': '秒级',
          '用途': '单元测试、回归',
          'CI/CD': '✅ 原生',
          '人类审查': '✓ 网页界面',
          '定价': '免费（MIT）'
        },
        {
          '工具': '[Braintrust](https://braintrust.dev)',
          '速度': '分钟-小时',
          '用途': '批量评估、签署',
          'CI/CD': '✓ API',
          '人类审查': '✅ 是',
          '定价': '免费 / 249美元/月'
        },
        {
          '工具': '[DeepEval](https://deepeval.com)',
          '速度': '分钟',
          '用途': 'RAG管道评分',
          'CI/CD': '✓ Python',
          '人类审查': '✗ 否',
          '定价': '免费+付费云'
        },
        {
          '工具': '[LangSmith](https://smith.langchain.com)',
          '速度': '实时',
          '用途': '追踪、调试',
          'CI/CD': '✓ API',
          '人类审查': '✓ 标注队列',
          '定价': '免费/每席39美元/月'
        },
        {
          '工具': '[Phoenix](https://arize.com/phoenix)',
          '速度': '实时',
          '用途': '生产监控',
          'CI/CD': '✓ API',
          '人类审查': '✓ 标注',
          '定价': '自托管免费（ELv2）'
        },
        {
          '工具': '[PromptQuorum](https://www.promptquorum.com)',
          '速度': '秒级',
          '用途': '模型对比',
          'CI/CD': '✗ 否',
          '人类审查': '✓ 并排',
          '定价': '免费测试版'
        }
      ]
    },
    howToChoose: {
      id: 'how-to-choose',
      title: '如何选择您的测试堆栈',
      numberedItems: [
        '每个人：在CI/CD管道中从Promptfoo（免费）开始。对每次提交运行测试。这是非协商的。',
        '发布到生产：在发布前添加Braintrust进行最终批量评估，配备人类签署。',
        'RAG管道：添加DeepEval进行检索特定的RAGAS指标。Promptfoo测试整个管道；DeepEval诊断检索层。',
        '多步链：添加LangSmith进行追踪。当Promptfoo标记回归时，LangSmith显示链中何处发生故障。',
        '生产监控：添加Phoenix进行实时可观测性——延迟、成本和漂移检测。',
        '模型选择：在构建测试套件前，首先运行PromptQuorum来对比您特定提示上的模型。'
      ]
    },
    commonMistakes: {
      id: 'common-mistakes',
      title: '为什么提示词测试会失败？',
      mistakes: [
        {
          mistake: '仅测试快乐路径',
          problem: '许多生产故障藏在边界情况里（空输入、超长输入、相互矛盾的指令）。',
          fix: '为每个场景测试至少20个代表性用例，包括对抗性输入。'
        },
        {
          mistake: '不测试回归',
          problem: '改进一个用例的提示词修改，可能会破坏其他用例。没有基线对比，就等于盲目发布。',
          fix: '对每个新版本运行旧测试集。如果>10%的用例低于阈值，请恢复。'
        },
        {
          mistake: '用您测试的同一LLM评估',
          problem: '模型可能偏好自己的回答风格。用GPT-5.6评价GPT-5.6的输出不算独立验证。',
          fix: '用不同的模型进行评估。测试GPT-5.6→用Claude评估。或使用人类评估员作为黄金标准。'
        },
        {
          mistake: '在评估中忽视延迟和成本',
          problem: '准确度高10%但速度慢2倍的提示词可能不值得发布。',
          fix: '追踪每个输出的质量、延迟和成本。LangSmith或Phoenix等追踪工具可以显示成本和延迟。'
        }
      ]
    },
    relatedReading: {
      title: '延伸阅读',
      items: [
        '[Braintrust vs PromptHub vs Vellum vs Promptfoo：使用哪个？](/zh/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
        '[2026年最佳提示词工程工具：按用途排名](/zh/prompt-engineering/best-prompt-engineering-tools-2026)',
        '[2026年团队最佳提示词优化工具](/zh/prompt-engineering/best-prompt-optimization-tools-for-teams)',
        '[提示词工程vs微调：如何决策](/zh/prompt-engineering/prompt-engineering-vs-fine-tuning)',
        '[手动vs自动提示词优化2026](/zh/prompt-engineering/manual-vs-automated-prompt-optimization)',
        '[Zero-Shot vs Few-Shot提示：何时使用各个](/zh/prompt-engineering/zero-shot-vs-few-shot)'
      ]
    },
    faq: {
      id: 'faq',
      title: '常见问题',
      faqs: [
        {
          q: '什么是提示词测试？',
          a: '提示词测试验证LLM输出是否与参考答案匹配或是否通过LLM-as-Judge规则。快速测试（单元）在秒内检查单个提示。慢速测试（批量）离线评估数据集，耗时分钟到小时。'
        },
        {
          q: '我应该何时测试提示词？',
          a: '每当您更改提示词时进行测试，特别是在部署到生产前。对每次提交使用CI/CD测试，对最终签署使用批量评估。'
        },
        {
          q: 'Promptfoo和Braintrust有什么区别？',
          a: 'Promptfoo是以配置文件和CI/CD流水线为核心的开源CLI工具。Braintrust是托管平台，用于在数据集上做实验，提供LLM评审、人工审核和共享网页界面。两者都能在CI中运行。'
        },
        {
          q: '什么是RAGAS指标？',
          a: 'RAGAS是一组用于RAG管道的评估指标。在DeepEval中，RAGAS分数是答案相关性、忠实度、上下文精确率和上下文召回率的平均值。'
        },
        {
          q: '我可以一起使用多个工具吗？',
          a: '可以。在CI/CD中使用Promptfoo进行快速反馈，Braintrust进行最终批量评估，DeepEval进行RAG特定指标，LangSmith进行多步链追踪。'
        },
        {
          q: '哪个工具是免费的？',
          a: 'Promptfoo是开源和免费的。DeepEval免费，可选付费云评估。Phoenix是开源和免费的。Braintrust和LangSmith提供免费层级。Phoenix采用Elastic License 2.0，该许可证并非OSI认可的开源许可证。'
        },
        {
          q: '我如何在CI/CD中设置Promptfoo？',
          a: '使用您的提示和测试用例编写YAML配置，在CI管道中运行promptfoo eval（GitHub Actions、GitLab CI），如果分数低于阈值，则使构建失败。'
        },
        {
          q: '什么是LLM-as-Judge？',
          a: 'LLM-as-Judge使用另一个LLM（GPT-5.6、Claude）根据标准评估您的输出。它在没有人类审查的情况下扩展评估，但可能存在偏见。大多数工具支持此功能。'
        },
        {
          q: '使用提示词测试工具时需要遵守中国数据安全法吗？',
          a: '只要测试数据涉及个人信息或受监管数据，就需要考虑《数据安全法》和《个人信息保护法》。Promptfoo在本机运行，但会把提示词发送给所配置的模型；使用云端模型时，数据会离开本地环境。建议使用匿名化数据或本地模型，具体合规问题请咨询法律专业人士。'
        },
        {
          q: '本地推理如何满足中国企业合规要求？',
          a: '搭配本地模型时，提示词可以保留在组织内部，这有助于减少数据跨境传输。但本地部署本身并不等于合规，数据分类、访问控制和适用的行业规定仍需单独评估，请咨询法律专业人士。'
        }, { q: 'Promptfoo和DeepEval该用哪个？', a: '如果想在YAML文件中定义测试，并通过命令行针对多个模型运行，请用Promptfoo。如果团队使用Python，希望以Pytest方式编写测试并使用现成的RAG指标，请用DeepEval。两者都开源，也都能在CI/CD中运行。' }, { q: '这些工具的归属有变化吗？', a: '有。OpenAI于2026年3月宣布收购Promptfoo，Promptfoo表示仍以MIT许可证开源。Dynatrace在2026年完成了对Phoenix开发商Arize AI的收购，并表示Phoenix仍是开源项目。' }
      ]
    },
    sources: {
      title: '资源',
      items: [
        '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — 开源CI/CD提示词测试框架；速度和功能声明的基础',
        '[Braintrust文档](https://docs.braintrust.dev) — 批量评估平台；人类审查和LLM评估员声明的基础',
        '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — RAGAS分数的构成',
        '[LangSmith追踪指南](https://docs.smith.langchain.com) — LangChain追踪和调试；多步链声明的基础',
        '[Phoenix](https://arize.com/docs/phoenix) — 追踪、评估与标注功能', '[OpenAI：收购Promptfoo](https://openai.com/index/openai-to-acquire-promptfoo/) — 收购公告', '[Dynatrace：完成收购Arize](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — Phoenix的归属与现状', '[Braintrust定价](https://www.braintrust.dev/pricing) — 各套餐限额与价格', '[LangSmith定价](https://www.langchain.com/pricing) — 各套餐限额与价格'
      ]
    }
  },
},
  ko: {
    theme: 'Tools & Platforms',
  designSkin: 'hub',
  heroImage: '/images/best-prompt-testing-tools-overview-hero-ko.webp',
    title: '프롬프트 테스트 및 평가 도구 2026: Promptfoo vs Braintrust vs DeepEval',
    seoTitle: '프롬프트 테스트·평가 도구 2026: Promptfoo vs Braintrust',
    metaDescription: '프롬프트 테스트 도구 비교: Promptfoo, Braintrust, DeepEval, LangSmith, Phoenix. AI 성능 테스트를 CI/CD, 평가, 모니터링 단계별로 정리했습니다.',
    ogTitle: 'Promptfoo, Braintrust, DeepEval: 어떤 프롬프트 테스트가 필요합니까?',
    ogDescription: '빠른 CI/CD 테스트 vs 느린 배치 평가 vs RAG 채점 vs 트레이싱 vs 모니터링. 5가지 도구, 5가지 역할. 비교 표 포함.',
    twitterTitle: '프롬프트 테스트 도구 2026: 5단계 파이프라인 비교',
    twitterDescription: '모델이 자기 답변을 채점하는 것은 독립적인 검증이 아닙니다. Promptfoo → Braintrust → DeepEval → LangSmith → Phoenix 구성을 비교합니다.',
    intro: '**프롬프트 테스트에는 두 가지 작업이 있습니다. 커밋마다 실행하는 빠른 회귀 테스트(Promptfoo)와, 더 큰 데이터셋을 사람의 검토와 함께 평가하는 작업(Braintrust)입니다.** Promptfoo는 CI/CD에서 실행되며 병합 전에 회귀를 알려 줍니다.\n\n**Braintrust는 자동 채점기와 사람의 검토를 결합합니다.** DeepEval은 RAGAS 점수를 포함한 RAG 지표를 추가합니다. 이 가이드는 각 도구를 언제 쓰고 어떻게 함께 사용하는지 설명합니다.',
    publishDate: '2026-04-10',
    dateModified: '2026-12-11',
    lastFactChecked: '2026-12-11',
    readTime: '8분 분량',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    educationalLevel: 'Intermediate',
    primaryTerm: '프롬프트 테스트 도구',
    audience: 'LLM 테스트 파이프라인을 구축하는 DevOps 엔지니어, ML 엔지니어 및 플랫폼 팀',
    aboutTopics: ['프롬프트 테스트', '평가', 'CI/CD 테스트', '회귀 테스트'],
    toc: [
      { label: '핵심 요점', anchor: 'key-takeaways' },
      { label: '왜 프롬프트를 테스트해야 합니까?', anchor: 'why-test-prompts' },
      { label: 'PromptQuorum: 테스트 전 모델 비교', anchor: 'promptquorum' },
      { label: '비교 표', anchor: 'comparison-table' },
      { label: '선택 방법', anchor: 'how-to-choose' },
      { label: '프롬프트 테스트가 실패하는 이유', anchor: 'common-mistakes' },
      { label: '관련 읽을거리', anchor: 'related-reading' },
      { label: 'FAQ', anchor: 'faq' },
      { label: '출처', anchor: 'sources' }
    ],    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '프롬프트 테스트 도구 2026: Promptfoo, Braintrust, DeepEval',
      description: 'Promptfoo, Braintrust, DeepEval, LangSmith, Phoenix의 차이: CI/CD 회귀 테스트, 사람의 검토를 포함한 평가, RAG 지표, 트레이싱, 모니터링.',
      datePublished: '2026-04-10',
      dateModified: '2026-12-11',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      url: 'https://www.promptquorum.com/ko/prompt-engineering/best-prompt-testing-evaluation-tools',
      inLanguage: 'ko',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro'] },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      about: [
        { '@type': 'Thing', name: 'Prompt Testing' },
        { '@type': 'Thing', name: 'LLM Evaluation' },
        { '@type': 'Thing', name: 'CI/CD Testing' }
      ]
    },    faqSchema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: 'ko',
      mainEntity: [
        { '@type': 'Question', name: '프롬프트 테스트란 무엇입니까?', acceptedAnswer: { '@type': 'Answer', text: '프롬프트 테스트는 LLM 출력이 기준 응답과 일치하는지 또는 LLM-as-judge 규칙을 통과하는지 검증합니다. 빠른 테스트(단위)는 단일 프롬프트를 초 단위로 확인합니다. 느린 테스트(배치)는 데이터셋을 오프라인으로 분 또는 시간 단위로 평가합니다.' } },
        { '@type': 'Question', name: '프롬프트를 언제 테스트해야 합니까?', acceptedAnswer: { '@type': 'Answer', text: '프롬프트를 변경할 때마다, 특히 프로덕션 배포 전에 테스트하십시오. 모든 커밋에 CI/CD 테스트를 사용하고 최종 승인을 위해 배치 평가를 사용하십시오.' } },
        { '@type': 'Question', name: 'Promptfoo와 Braintrust의 차이점은 무엇입니까?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo는 설정 파일과 CI/CD 파이프라인 중심의 오픈 소스 CLI 도구입니다. Braintrust는 LLM 심사자, 사람의 검토, 공유 웹 인터페이스를 갖추고 데이터셋 실험을 하는 호스팅 플랫폼입니다. 둘 다 CI에서 실행할 수 있습니다.' } },
        { '@type': 'Question', name: 'RAGAS 지표란 무엇입니까?', acceptedAnswer: { '@type': 'Answer', text: 'RAGAS는 RAG 파이프라인용 평가 지표 모음입니다. DeepEval의 RAGAS 점수는 답변 관련성, 충실도, 컨텍스트 정밀도, 컨텍스트 재현율의 평균입니다.' } },
        { '@type': 'Question', name: '여러 도구를 함께 사용할 수 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '예. CI/CD에서 빠른 피드백을 위해 Promptfoo를 사용하고, 최종 배치 평가에는 Braintrust를, RAG 지표에는 DeepEval을, 다단계 체인 트레이싱에는 LangSmith를 사용하십시오.' } },
        { '@type': 'Question', name: '어떤 도구가 무료입니까?', acceptedAnswer: { '@type': 'Answer', text: 'Promptfoo는 오픈 소스이며 무료입니다. DeepEval은 선택적 유료 클라우드 평가와 함께 무료입니다. Phoenix는 오픈 소스이며 무료입니다. Braintrust와 LangSmith는 무료 티어를 제공합니다. Phoenix는 Elastic License 2.0을 사용하며, 이는 OSI가 승인한 오픈 소스 라이선스가 아닙니다.' } },
        { '@type': 'Question', name: 'CI/CD에서 Promptfoo를 어떻게 설정합니까?', acceptedAnswer: { '@type': 'Answer', text: '프롬프트와 테스트 케이스가 포함된 YAML 구성을 작성하고, CI 파이프라인(GitHub Actions, GitLab CI)에서 promptfoo eval을 실행하며 점수가 임계값 이하로 떨어지면 빌드를 실패시키십시오.' } },
        { '@type': 'Question', name: 'LLM-as-judge란 무엇입니까?', acceptedAnswer: { '@type': 'Answer', text: 'LLM-as-judge는 다른 LLM(GPT-5.6, Claude)을 사용하여 루브릭에 따라 출력을 채점합니다. 인간 검토 없이 평가를 확장하지만 편향이 있을 수 있습니다. 대부분의 도구가 이를 지원합니다.' } }, { '@type': 'Question', name: 'Promptfoo와 DeepEval 중 무엇을 써야 합니까?', acceptedAnswer: { '@type': 'Answer', text: 'YAML 파일에 테스트를 정의하고 명령줄에서 여러 모델을 대상으로 실행하려면 Promptfoo를 사용하십시오. 팀이 Python을 쓰고 Pytest 방식의 테스트와 준비된 RAG 지표를 원하면 DeepEval을 사용하십시오. 둘 다 오픈 소스이며 CI/CD에서 실행됩니다.' } }, { '@type': 'Question', name: '이 도구들 중 소유주가 바뀐 곳이 있습니까?', acceptedAnswer: { '@type': 'Answer', text: '있습니다. OpenAI는 2026년 3월 Promptfoo 인수를 발표했고, Promptfoo는 MIT 라이선스 오픈 소스로 유지된다고 밝혔습니다. Dynatrace는 2026년 Phoenix 개발사 Arize AI 인수를 완료했으며 Phoenix는 오픈 소스 프로젝트로 유지된다고 밝혔습니다.' } }
      ]
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      inLanguage: 'ko',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Promptfoo: 빠른 CI/CD 테스트', url: 'https://promptfoo.dev' },
        { '@type': 'ListItem', position: 2, name: 'Braintrust: 느린 배치 평가', url: 'https://braintrust.dev' },
        { '@type': 'ListItem', position: 3, name: 'DeepEval: RAG 파이프라인을 위한 RAGAS', url: 'https://deepeval.com' },
        { '@type': 'ListItem', position: 4, name: 'LangSmith: 다단계 체인 트레이싱', url: 'https://smith.langchain.com' },
        { '@type': 'ListItem', position: 5, name: 'Phoenix: LLM 앱 관찰 가능성', url: 'https://arize.com/phoenix' }
      ]
    },
    howToSchema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: '프롬프트 테스트 스택 선택 방법',
      description: 'LLM 애플리케이션에 맞는 프롬프트 테스트 도구 조합을 선택하기 위한 6단계 가이드.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Promptfoo로 시작하십시오', text: '모든 사용자: CI/CD 파이프라인에서 Promptfoo(무료)로 시작하십시오. 모든 커밋에서 테스트를 실행하십시오. 이것은 협상 불가능합니다.' },
        { '@type': 'HowToStep', position: 2, name: '프로덕션 승인을 위해 Braintrust를 추가하십시오', text: '프로덕션 배포 시: 출시 전 인간 승인과 함께 최종 배치 평가를 위해 Braintrust를 추가하십시오.' },
        { '@type': 'HowToStep', position: 3, name: 'RAG 파이프라인에 DeepEval을 추가하십시오', text: 'RAG 파이프라인: 검색 특화 RAGAS 지표를 위해 DeepEval을 추가하십시오.' },
        { '@type': 'HowToStep', position: 4, name: '다단계 체인에 LangSmith를 추가하십시오', text: '다단계 체인: 트레이싱을 위해 LangSmith를 추가하십시오. Promptfoo가 회귀를 감지하면 LangSmith는 체인의 어디에서 실패했는지 보여줍니다.' },
        { '@type': 'HowToStep', position: 5, name: '프로덕션 모니터링에 Phoenix를 추가하십시오', text: '프로덕션 모니터링: 실시간 관찰 가능성을 위해 Phoenix를 추가하십시오 — 지연 시간, 비용, 드리프트 감지.' },
        { '@type': 'HowToStep', position: 6, name: '모델 선택에 PromptQuorum을 사용하십시오', text: '모델 선택: 테스트 스위트를 구축하기 전에 특정 프롬프트에서 모델을 비교하기 위해 먼저 PromptQuorum을 실행하십시오.' }
      ]
    },
    sections: {
      keyTakeaways: {
        isTldr: true,
        items: [
          'CI/CD 테스트에는 Promptfoo를 사용하십시오 (초 단위, 오픈 소스, 회귀 감지)',
          '최종 평가에는 Braintrust를 사용하십시오(더 큰 데이터셋, 사람과 LLM 채점, 기준선 비교)',
          'RAG 특화 평가에는 DeepEval을 사용하십시오 (RAGAS 지표, 검색 + 컨텍스트 + 합성)',
          '트레이싱에는 LangSmith를 사용하십시오 (다단계 체인 디버깅, 실패 근본 원인 파악)',
          '다중 모델 비교에는 PromptQuorum을 사용하십시오 (테스트할 모델 선택, 초 단위 비교)',
          '도구를 조합하십시오: CI에서 Promptfoo → 승인을 위한 Braintrust → 디버깅을 위한 LangSmith',
          'LLM-as-judge는 인간 없이 평가를 확장하지만 편향이 있을 수 있습니다 — 골드 스탠더드와 검증하십시오'
        ]
      },
      whyTestPrompts: {
        id: 'why-test-prompts',
        title: '왜 프롬프트를 테스트해야 합니까?',
        content: '**이 가이드는 테스트 및 평가 도구에만 초점을 맞춥니다.** 프롬프트 엔지니어링 도구의 전체 개요는 [최고의 프롬프트 엔지니어링 도구 2026](/ko/prompt-engineering/best-prompt-engineering-tools-2026)을 참조하십시오. 팀 협업 기능은 [팀을 위한 최고의 프롬프트 최적화 도구](/ko/prompt-engineering/best-prompt-optimization-tools-for-teams)를 참조하십시오.\n\n**프롬프트 변경은 프로덕션에 문제를 일으킬 수 있습니다.** 표현을 한 번 바꾸는 것만으로 정확도가 떨어지거나, 엣지 케이스를 놓치거나, 톤이 달라질 수 있습니다. 테스트는 이런 회귀가 사용자에게 도달하기 전에 잡아냅니다. 두 가지 흐름이 서로 보완합니다. CI/CD의 빠른 테스트(적은 케이스, 자동화)와 릴리스 전 사람의 검토를 포함한 대규모 배치 평가입니다. 테스트 없이는 안전하게 개선을 반복할 수 없습니다.',
        snippets: [
          { type: 'in-one-sentence', text: '프롬프트 테스트는 LLM 출력이 배포 전에 품질 임계값을 충족하는지 자동으로 검증합니다.' },
          { type: 'in-plain-terms', text: '프롬프트에 대한 단위 테스트처럼 생각하십시오: "올바름"이 어떤 모습인지 정의한 다음 모든 커밋을 해당 기준으로 실행합니다.' }
        ],
        callouts: [
          { type: 'Warning', label: '테스트를 건너뛰지 마십시오', text: '프롬프트 테스트 없이 배포하면 CI가 아니라 사용자를 통해 회귀를 알게 됩니다. 프롬프트당 테스트 케이스가 몇 개만 있어도 없는 것보다 낫습니다.' }
        ]
      },
      promptfoo: {
        title: 'Promptfoo: 빠른 CI/CD 테스트',
        content: '**Promptfoo는 오픈 소스, CLI 기반으로 CI/CD 파이프라인용으로 만들어졌습니다.** 초 단위로 실행되고, 모든 커밋에서 회귀를 감지하며, 점수가 떨어지면 빌드를 실패시킵니다. 프롬프트와 테스트 케이스가 포함된 YAML 구성을 작성하고, promptfoo eval을 실행하면 점수를 얻을 수 있습니다. Promptfoo는 문자열 유사도, regex, LLM-as-judge 및 사용자 정의 평가기를 지원합니다. OpenAI는 [2026년 3월 Promptfoo 인수를 발표](https://openai.com/index/openai-to-acquire-promptfoo/)했으며, 프로젝트는 MIT 라이선스 오픈 소스로 유지된다고 밝혔습니다.',
        snippets: [
          { type: 'in-one-sentence', text: 'Promptfoo는 CI/CD 파이프라인에서 초 단위로 프롬프트 회귀 테스트를 실행하는 무료 오픈 소스 CLI 도구입니다.' }
        ],
        callouts: [
          { type: 'Pro Tip', label: '여기서 시작하십시오', text: 'Promptfoo는 CI/CD 프롬프트 테스트를 시작하는 빠른 방법입니다. YAML 파일 하나와 CLI 명령 하나를 기존 GitHub Actions 파이프라인에 추가하면 됩니다.' }
        ],
        numberedItems: [
          '자주 배포하는 경우(매일/매주) Promptfoo를 사용하십시오',
          '소규모 테스트 세트(100–500 케이스)에 이상적입니다',
          '가격: 무료 (오픈 소스, MIT 라이선스)'
        ]
      },
      braintrust: {
        title: 'Braintrust: 느린 배치 평가',
        content: '**프로덕션 전에 사람의 검토와 기준선 추적이 필요하면 Braintrust를 사용하십시오.** 호스팅 플랫폼으로, 데이터셋에서 실험을 실행하고 코드, LLM 심사자 또는 사람이 출력을 채점하며, 실행 결과를 나란히 비교하고 기준선 대비 회귀를 추적합니다. 평가는 CI/CD에서도 실행할 수 있습니다. 소요 시간은 데이터셋 크기, 모델 지연 시간, 수동 검토 분량에 따라 달라집니다.',
        numberedItems: [
          '출시 전 최종 승인을 위해 Braintrust를 사용하십시오',
          '대규모 테스트 세트(1,000+) 및 인간 검토에 이상적입니다',
          '가격: 무료 Starter 플랜(월 처리 데이터 1 GB, 점수 10,000건); Pro 월 $249'
        ]
      },
      deepeval: {
        title: 'DeepEval: RAG 파이프라인을 위한 RAGAS',
        content: '**[RAG 파이프라인](/ko/prompt-engineering/rag-explained)을 구축하고 검색과 생성 품질을 따로 채점해야 한다면 DeepEval을 사용하십시오.** DeepEval은 Confident AI 창업자들이 만든 오픈 소스 Python 라이브러리(Apache 2.0)입니다. 검색기(컨텍스트 관련성, 정밀도, 재현율)와 생성기(답변 관련성, 충실도)를 채점하고, 통합 RAGAS 지표를 제공하며, Pytest로 CI/CD에서 실행됩니다. Confident AI 웹 플랫폼은 선택 사항입니다.',
        numberedItems: [
          'RAG 아키텍처를 사용하는 경우 DeepEval을 사용하십시오',
          '검색 + 합성을 별도로 측정하십시오',
          '가격: 선택적 유료 클라우드 평가와 함께 무료'
        ]
      },
      langsmith: {
        title: 'LangSmith: 다단계 체인 트레이싱',
        content: '**다단계 체인을 디버깅하고 실패가 발생하는 위치를 찾아야 하는 경우 LangSmith를 사용하십시오.** LangSmith는 모든 LLM 호출을 추적하고, 지연 시간과 비용을 측정하며, 각 단계를 자세히 검토하여 병목 현상을 식별할 수 있습니다. Promptfoo가 회귀를 감지하면 LangSmith는 체인의 어디서(검색 → 합성 → 순위 지정) 실패가 발생했는지 정확하게 보여줍니다. [LangChain](/ko/local-llms/local-ai-agents-langgraph-ollama)과 기본 통합됩니다.',
        callouts: [
          { type: 'Warning', label: '데이터 개인정보', text: 'LangSmith는 LangChain의 제품이며, 클라우드 플랜에서는 추적 데이터가 LangChain이 관리하는 서버(미국 또는 EU 리전)로 전송됩니다. 프롬프트에 개인정보나 기밀 데이터가 있다면 데이터 저장 위치나 Enterprise 플랜의 자체 호스팅 옵션을 확인하십시오.' }
        ],
        numberedItems: [
          '다단계 체인 디버깅에 LangSmith를 사용하십시오',
          'LangChain을 사용하는 경우 필수입니다',
          '가격: 무료 Developer 플랜(월 기본 트레이스 5,000건까지); Plus 사용자당 월 $39 + 사용량'
        ]
      },
      phoenix: {
        title: 'Phoenix: LLM 앱 관찰 가능성',
        content: '**관찰 가능성, 즉 운영 중인 애플리케이션의 프롬프트 추적과 평가가 필요하면 Phoenix를 사용하십시오.** Phoenix는 프롬프트, 응답, 임베딩, 지연 시간을 기록하고 평가, 데이터셋, 실험을 지원하며 자체 호스팅할 수 있습니다. 개발사 Arize AI는 [2026년 Dynatrace에 인수](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize)되었고, Dynatrace는 Phoenix가 오픈 소스 프로젝트로 계속 제공된다고 밝혔습니다.',
        numberedItems: [
          '프로덕션 관찰 가능성을 위해 Phoenix를 사용하십시오',
          '자체 호스팅 무료; Elastic License 2.0으로 소스 공개',
          '자체 호스팅 또는 클라우드 관리형으로 사용 가능합니다'
        ]
      },
      promptquorum: {
        id: 'promptquorum',
        title: 'PromptQuorum: 테스트 전 다중 모델 비교',
        content: '**테스트 스위트에 사용할 모델을 정하기 전에 PromptQuorum으로 같은 프롬프트를 GPT-5.6, Claude, Gemini, 로컬 LLM에 한 번에 보내 비교할 수 있습니다.** PromptQuorum은 당사 제품입니다. 사람이 답변을 비교하기 위한 도구이며 CI의 자동 합격/불합격 판정용이 아니므로 테스트 도구와 함께 사용하십시오.',
        numberedItems: [
          'Promptfoo 테스트 스위트를 설정하기 전 첫 번째 단계로 PromptQuorum을 사용하십시오',
          '합의 채점으로 25개 이상의 모델을 나란히 비교하십시오',
          '가격: 무료 퍼블릭 베타; 클라우드 모델은 본인 API 키 필요'
        ]
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교 표: 기능 매트릭스',
        content: '**기능 비교는 다음과 같습니다:**',
        columns: ['도구', '속도', '사용 사례', 'CI/CD', '인간 검토', '가격'],
        rows: [
          { '도구': '[Promptfoo](https://promptfoo.dev)', '속도': '초 단위', '사용 사례': '단위 테스트, 회귀', 'CI/CD': '✅ 기본', '인간 검토': '✓ 웹 화면', '가격': '무료 (MIT)' },
          { '도구': '[Braintrust](https://braintrust.dev)', '속도': '분~시간', '사용 사례': '배치 평가, 승인', 'CI/CD': '✓ API', '인간 검토': '✅ 있음', '가격': '무료 / $249/월' },
          { '도구': '[DeepEval](https://deepeval.com)', '속도': '분 단위', '사용 사례': 'RAG 파이프라인 채점', 'CI/CD': '✓ Python', '인간 검토': '✗ 없음', '가격': '무료 + 유료 클라우드' },
          { '도구': '[LangSmith](https://smith.langchain.com)', '속도': '실시간', '사용 사례': '트레이싱, 디버깅', 'CI/CD': '✓ API', '인간 검토': '✓ 어노테이션 큐', '가격': '무료 / 사용자당 월 $39' },
          { '도구': '[Phoenix](https://arize.com/phoenix)', '속도': '실시간', '사용 사례': '프로덕션 모니터링', 'CI/CD': '✓ API', '인간 검토': '✓ 어노테이션', '가격': '자체 호스팅 무료 (ELv2)' },
          { '도구': '[PromptQuorum](https://www.promptquorum.com)', '속도': '초 단위', '사용 사례': '다중 모델 비교', 'CI/CD': '✗ 없음', '인간 검토': '✓ 나란히', '가격': '무료 베타' }
        ]
      },
      howToChoose: {
        id: 'how-to-choose',
        title: '테스트 스택 선택 방법',
        numberedItems: [
          '모든 사용자: CI/CD 파이프라인에서 Promptfoo(무료)로 시작하십시오. 모든 커밋에서 테스트를 실행하십시오. 이것은 협상 불가능합니다.',
          '프로덕션 배포 시: 출시 전 인간 승인과 함께 최종 배치 평가를 위해 Braintrust를 추가하십시오.',
          'RAG 파이프라인: 검색 특화 RAGAS 지표를 위해 DeepEval을 추가하십시오. Promptfoo는 전체 파이프라인을 테스트하고 DeepEval은 검색 레이어를 진단합니다.',
          '다단계 체인: 트레이싱을 위해 LangSmith를 추가하십시오. Promptfoo가 회귀를 감지하면 LangSmith는 체인의 어디에서 실패했는지 보여줍니다.',
          '프로덕션 모니터링: 실시간 관찰 가능성을 위해 Phoenix를 추가하십시오 — 지연 시간, 비용, 드리프트 감지.',
          '모델 선택: 테스트 스위트를 구축하기 전에 특정 프롬프트에서 모델을 비교하기 위해 먼저 PromptQuorum을 실행하십시오.'
        ]
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '프롬프트 테스트가 실패하는 이유',
        mistakes: [
          { mistake: '행복한 경로만 테스트하기', problem: '엣지 케이스(빈 입력, 매우 긴 입력, 상충하는 지시)에는 프로덕션 실패 원인이 많이 숨어 있습니다.', fix: '적대적 입력을 포함하여 시나리오당 최소 20개의 대표 케이스를 테스트하십시오.' },
          { mistake: '회귀 테스트 안 하기', problem: '한 케이스를 개선하는 프롬프트 변경이 다른 케이스를 깨뜨릴 수 있습니다. 기준 비교 없이는 확인하지 못한 채 배포하게 됩니다.', fix: '모든 새 버전에 대해 이전 테스트 세트를 실행하십시오. 10% 이상의 케이스가 임계값 이하로 떨어지면 되돌리십시오.' },
          { mistake: '테스트하는 동일한 LLM으로 채점하기', problem: '모델은 자신의 답변 방식을 선호할 수 있습니다. GPT-5.6이 GPT-5.6의 출력을 채점하는 것은 독립적인 검증이 아닙니다.', fix: '채점에는 다른 모델을 사용하십시오. GPT-5.6 테스트 → Claude로 채점. 또는 골드 스탠더드를 위해 인간 심사자를 사용하십시오.' },
          { mistake: '평가에서 지연 시간과 비용 무시하기', problem: '10% 더 정확하지만 2배 느린 프롬프트는 배포할 가치가 없을 수 있습니다.', fix: '출력별 품질, 지연 시간, 비용을 추적하십시오. LangSmith나 Phoenix 같은 트레이싱 도구로 비용과 지연 시간을 확인할 수 있습니다.' }
        ]
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Braintrust vs PromptHub vs Vellum vs Promptfoo: 어떤 것을 사용합니까?](/ko/prompt-engineering/braintrust-vs-prompthub-vs-vellum-vs-promptfoo)',
          '[최고의 프롬프트 엔지니어링 도구 2026: 사용 사례별 순위](/ko/prompt-engineering/best-prompt-engineering-tools-2026)',
          '[팀을 위한 최고의 프롬프트 최적화 도구 2026](/ko/prompt-engineering/best-prompt-optimization-tools-for-teams)',
          '[프롬프트 엔지니어링 vs 파인튜닝: 어떻게 결정합니까?](/ko/prompt-engineering/prompt-engineering-vs-fine-tuning)',
          '[수동 vs 자동 프롬프트 최적화 2026](/ko/prompt-engineering/manual-vs-automated-prompt-optimization)',
          '[Zero-Shot vs Few-Shot 프롬프팅: 언제 사용합니까?](/ko/prompt-engineering/zero-shot-vs-few-shot)'
        ]
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: '프롬프트 테스트란 무엇입니까?', a: '프롬프트 테스트는 LLM 출력이 기준 응답과 일치하는지 또는 LLM-as-judge 규칙을 통과하는지 검증합니다. 빠른 테스트(단위)는 단일 프롬프트를 초 단위로 확인합니다. 느린 테스트(배치)는 데이터셋을 오프라인으로 분 또는 시간 단위로 평가합니다.' },
          { q: '프롬프트를 언제 테스트해야 합니까?', a: '프롬프트를 변경할 때마다, 특히 프로덕션 배포 전에 테스트하십시오. 모든 커밋에 CI/CD 테스트를 사용하고 최종 승인을 위해 배치 평가를 사용하십시오.' },
          { q: 'Promptfoo와 Braintrust의 차이점은 무엇입니까?', a: 'Promptfoo는 설정 파일과 CI/CD 파이프라인 중심의 오픈 소스 CLI 도구입니다. Braintrust는 LLM 심사자, 사람의 검토, 공유 웹 인터페이스를 갖추고 데이터셋 실험을 하는 호스팅 플랫폼입니다. 둘 다 CI에서 실행할 수 있습니다.' },
          { q: 'RAGAS 지표란 무엇입니까?', a: 'RAGAS는 RAG 파이프라인용 평가 지표 모음입니다. DeepEval의 RAGAS 점수는 답변 관련성, 충실도, 컨텍스트 정밀도, 컨텍스트 재현율의 평균입니다.' },
          { q: '여러 도구를 함께 사용할 수 있습니까?', a: '예. CI/CD에서 빠른 피드백을 위해 Promptfoo를 사용하고, 최종 배치 평가에는 Braintrust를, RAG 지표에는 DeepEval을, 다단계 체인 트레이싱에는 LangSmith를 사용하십시오.' },
          { q: '어떤 도구가 무료입니까?', a: 'Promptfoo는 오픈 소스이며 무료입니다. DeepEval은 선택적 유료 클라우드 평가와 함께 무료입니다. Phoenix는 오픈 소스이며 무료입니다. Braintrust와 LangSmith는 무료 티어를 제공합니다. Phoenix는 Elastic License 2.0을 사용하며, 이는 OSI가 승인한 오픈 소스 라이선스가 아닙니다.' },
          { q: 'CI/CD에서 Promptfoo를 어떻게 설정합니까?', a: '프롬프트와 테스트 케이스가 포함된 YAML 구성을 작성하고, CI 파이프라인(GitHub Actions, GitLab CI)에서 promptfoo eval을 실행하며 점수가 임계값 이하로 떨어지면 빌드를 실패시키십시오.' },
          { q: 'LLM-as-judge란 무엇입니까?', a: 'LLM-as-judge는 다른 LLM(GPT-5.6, Claude)을 사용하여 루브릭에 따라 출력을 채점합니다. 인간 검토 없이 평가를 확장하지만 편향이 있을 수 있습니다. 대부분의 도구가 이를 지원합니다.' }, { q: 'Promptfoo와 DeepEval 중 무엇을 써야 합니까?', a: 'YAML 파일에 테스트를 정의하고 명령줄에서 여러 모델을 대상으로 실행하려면 Promptfoo를 사용하십시오. 팀이 Python을 쓰고 Pytest 방식의 테스트와 준비된 RAG 지표를 원하면 DeepEval을 사용하십시오. 둘 다 오픈 소스이며 CI/CD에서 실행됩니다.' }, { q: '이 도구들 중 소유주가 바뀐 곳이 있습니까?', a: '있습니다. OpenAI는 2026년 3월 Promptfoo 인수를 발표했고, Promptfoo는 MIT 라이선스 오픈 소스로 유지된다고 밝혔습니다. Dynatrace는 2026년 Phoenix 개발사 Arize AI 인수를 완료했으며 Phoenix는 오픈 소스 프로젝트로 유지된다고 밝혔습니다.' }
        ]
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Promptfoo GitHub](https://github.com/promptfoo/promptfoo) — 오픈 소스 CI/CD 프롬프트 테스트 프레임워크; 속도 및 기능 주장의 근거',
          '[Braintrust Documentation](https://docs.braintrust.dev) — 배치 평가 플랫폼; 인간 검토 및 LLM 심사자 주장의 근거',
          '[DeepEval RAGAS](https://deepeval.com/docs/metrics-ragas) — RAGAS 점수의 구성',
          '[LangSmith Tracing Guide](https://docs.smith.langchain.com) — LangChain 트레이싱 및 디버깅; 다단계 체인 주장의 근거',
          '[Phoenix](https://arize.com/docs/phoenix) — 트레이싱, 평가, 어노테이션 기능', '[OpenAI: Promptfoo 인수](https://openai.com/index/openai-to-acquire-promptfoo/) — 인수 발표', '[Dynatrace: Arize 인수 완료](https://www.dynatrace.com/news/blog/dynatrace-completes-acquisition-of-arize) — Phoenix의 소유와 현황', '[Braintrust 가격](https://www.braintrust.dev/pricing) — 플랜 한도와 가격', '[LangSmith 가격](https://www.langchain.com/pricing) — 플랜 한도와 가격'
        ]
      }
    }
  },
};
