import type { ListSpec } from '../list-spec'
import { build } from '../list-build'
import { SRC } from './best-local-llm-evaluation-tools/src'
import { copy as de } from './best-local-llm-evaluation-tools/de'
import { copy as fr } from './best-local-llm-evaluation-tools/fr'
import { copy as ja } from './best-local-llm-evaluation-tools/ja'
import { copy as zh } from './best-local-llm-evaluation-tools/zh'
import { copy as es } from './best-local-llm-evaluation-tools/es'
import { copy as pt } from './best-local-llm-evaluation-tools/pt'
import { copy as ar } from './best-local-llm-evaluation-tools/ar'
import { copy as ko } from './best-local-llm-evaluation-tools/ko'

// Evaluation and prompt testing (2027-01-02). Question: "which tool do I use to test local models and prompts?"
export const en = build('en', SRC, {
  title: 'Best Local LLM Evaluation Tools: 6 Picks for Prompts and Models',
  seo: 'Best Local LLM Evaluation Tools: 6 Picks Compared',
  meta: 'Test prompts and models on your own computer: Promptfoo, ChainForge, Kiln, garak, OpenCompass and DSPy, compared by job, platform, licence and data flow.',
  tw: 'Six tools to test local models and prompts, and which one fits your job.',
  intro: 'Use {app:promptfoo} to run the same test cases against several models, {app:chainforge} to compare prompt variants visually, {app:kiln} for evals in a desktop app, {app:garak} to scan for known weaknesses, {app:opencompass} to run benchmarks and {app:dspy} to improve prompts against a score. All six can work with local models, but several also connect to cloud services, so check where your test data goes. The table at the end lists all {N} reviewed apps in our directory that are tagged for evaluation or prompt testing.',
  audience: 'Developers and teams who want to test local models and prompts before they rely on them',
  term: 'local llm evaluation tools',
  kw: ['local llm evaluation tools', 'prompt testing ollama', 'open source llm eval', 'llm benchmark local', 'llm red teaming open source', 'prompt evaluation tool'],
  lead: '**The best local LLM evaluation tool for most developers is Promptfoo, which runs one set of test cases against local and hosted models. Pick ChainForge to compare prompts visually and Kiln if you want a desktop app.**',
  q: 'What is the best local LLM evaluation tool?',
  a: 'Promptfoo is our pick for repeatable prompt and model tests kept next to code. ChainForge compares variants visually, Kiln offers a desktop app, garak scans for weaknesses, OpenCompass runs benchmarks and DSPy optimises prompts against a metric you define.',
  one: 'Promptfoo tests, ChainForge compares, Kiln gives a desktop workspace, garak scans, OpenCompass benchmarks and DSPy optimises.',
  plain: 'An evaluation tool asks a model the same questions again and again and scores the answers, so you see whether a change made it better or worse.',
  caveat: 'If the grader model is a cloud service, your test data goes there.',
  picks: [
    ['Test Cases for Prompts and Models', 'Repeatable tests next to your code', '**Promptfoo is a free, MIT-licensed command-line tool that runs one set of test cases against several prompts and models.** Its [documentation](https://www.promptfoo.dev/docs/intro/) shows local Ollama models next to hosted ones, and you write the pass rules yourself.', 'Skip it if you want no terminal. Also set its switches for sensitive material: [telemetry is on by default](https://www.promptfoo.dev/docs/configuration/telemetry/), and red teaming can use a Promptfoo-hosted service unless you turn that off.'],
    ['Visual Prompt and Model Comparison', 'Comparing prompt variants visually', '**ChainForge is a free, MIT-licensed tool that compares prompts and models in a visual flow.** According to its [repository](https://github.com/ianarawjo/ChainForge), it combines your template variables, models and settings, grades answers with Python code or a model and plots the results.', 'Skip it for shared servers: the project says it has no login and can run Python code from flows, so read flows from others before you run them.'],
    ['Desktop App for Evals and Datasets', 'Evals in a desktop app', '**Kiln is a free desktop app and MIT-licensed Python library that keeps a task, its dataset and its evals in one place.** The [project](https://github.com/Kiln-AI/Kiln) says it can work fully offline with Ollama.', 'Skip it if the app itself must be open source: the desktop app is source-available under its own licence and sends usage analytics according to its documentation. Guided fine-tuning runs on cloud services.'],
    ['Security Scanner for Models', 'Finding known weaknesses', '**garak is an Apache-2.0 command-line scanner that probes a model or application for problems such as prompt injection and data leakage.** It reaches local models through Hugging Face, Ollama or llama.cpp, according to the [repository](https://github.com/NVIDIA/garak).', 'Skip it if you want one quality score: its [FAQ](https://github.com/NVIDIA/garak/blob/main/FAQ.md) says scores are not comparable between probes. Run it only against systems you are allowed to test.'],
    ['Benchmark Framework', 'Running standard benchmarks', '**OpenCompass is an Apache-2.0 framework that runs standard benchmarks across local and API models.** Setup and datasets are described in its [repository](https://github.com/open-compass/opencompass).', 'Skip it if you only want to test your own prompts. Some code benchmarks [execute code the model wrote](https://github.com/open-compass/opencompass/blob/main/opencompass/utils/code_execution.py), so run those in an isolated machine or container.'],
    ['Framework That Optimises Prompts Against a Metric', 'Improving prompts automatically', '**DSPy is a free, MIT-licensed Python framework in which you describe a task in code and let optimisers improve the prompts against your metric.** The [project](https://github.com/stanfordnlp/dspy) comes from Stanford NLP.', 'Skip it if you have no examples or metric yet, or do not write Python: it is a programming framework, not a test report.'],
  ],
  how: ['**Write down the job first:** test your own prompts, compare models, check security or run a public benchmark.', '**Decide which model grades.** A local grader keeps test data on your machine.', '**Use your own examples.** Public benchmark scores say little about your task.', '**Read failed answers by hand** before you trust a total.'],
  allTitle: 'All Evaluation and Prompt Testing Tools in the Directory',
  allText: 'The table lists all {N} reviewed apps tagged for evaluation or prompt testing, in alphabetical order. Some are tracing platforms that also score answers.',
  mistakes: ['**Testing with three prompts and calling it done.** Use enough cases to cover the inputs you really get.', '**Treating a model grader as neutral.** Check a sample of its verdicts yourself.', '**Assuming a local model means a local test.** Graders, telemetry and sharing features can still send data out.'],
  faqs: [
    ['What is the best local LLM evaluation tool?', 'Promptfoo for repeatable prompt and model tests, ChainForge for visual comparison and Kiln for a desktop app. garak, OpenCompass and DSPy cover security scans, benchmarks and prompt optimisation.'],
    ['Can I evaluate models without a cloud account?', 'Yes. Point both the tested model and the grader at a local server such as Ollama. Then check the telemetry and sharing settings of the tool.'],
    ['Are these tools free?', 'All six have a free way to use them. Promptfoo and Kiln also have paid offers, and Kiln’s desktop app has its own source-available licence.'],
    ['Which tool compares Ollama with hosted models?', 'Promptfoo runs the same test cases against both from one configuration file.'],
    ['Do I need tracing as well as evals?', 'Tracing records what a live application did; evals score answers against cases. Some platforms in the table do both.'],
    ['Can a benchmark score tell me which model to use?', 'Only as a first filter. Test the models on your own examples before you decide.'],
  ],
  about: ['LLM evaluation', 'Prompt testing', 'Local AI'],
  guides: ['[Local Model Training and Operations Tools Compared](/power-local-llm/local-llm-train-operate-compared): feature table including evaluation tools.'],
})

export const spec: ListSpec = {
  slug: 'best-local-llm-evaluation-tools',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['evaluation-benchmarking', 'prompt-tooling-evals'] },
  guideSlug: 'local-llm-train-operate-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
