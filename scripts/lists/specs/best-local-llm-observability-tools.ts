import type { ListSpec } from '../list-spec'
import { build } from '../list-build'
import { SRC } from './best-local-llm-observability-tools/src'
import { copy as de } from './best-local-llm-observability-tools/de'
import { copy as fr } from './best-local-llm-observability-tools/fr'
import { copy as ja } from './best-local-llm-observability-tools/ja'
import { copy as zh } from './best-local-llm-observability-tools/zh'
import { copy as es } from './best-local-llm-observability-tools/es'
import { copy as pt } from './best-local-llm-observability-tools/pt'
import { copy as ar } from './best-local-llm-observability-tools/ar'
import { copy as ko } from './best-local-llm-observability-tools/ko'

// LLM observability (2027-01-02). Question: "which tool do I use to see what my LLM app or coding agent did?"
export const en = build('en', SRC, {
  title: 'Best Local LLM Observability Tools: 7 Picks for Tracing and Cost',
  seo: 'Best Local LLM Observability Tools: 7 Picks Compared',
  meta: 'See what your LLM app or coding agent did: Langfuse, Phoenix, Opik, MLflow, OpenLIT, Claude DevTools and CodeBurn, compared by job, licence and defaults.',
  tw: 'Seven self-hosted or local tools for traces, evals and AI coding costs.',
  intro: 'For tracing an application, pick {app:langfuse}, {app:phoenix}, {app:opik}, {app:mlflow} or {app:openlit}. For looking back at AI coding sessions on your own machine, {app:claude-devtools} shows what Claude Code did and {app:codeburn} shows what sessions cost. Several of these ship with defaults you should change, such as usage reports or open logins, so each pick names what to check. The table at the end lists all {N} reviewed apps in our directory that are tagged observability.',
  audience: 'Developers who run LLM applications or AI coding agents and want to see traces and costs on their own machine or server',
  term: 'local llm observability tools',
  kw: ['local llm observability', 'self-hosted llm tracing', 'open source llm monitoring', 'langfuse alternative self-hosted', 'claude code cost tracker', 'llm tracing ollama'],
  lead: '**The best local LLM observability tool for most teams is Langfuse, a self-hosted platform for tracing, evaluating and debugging LLM applications. Pick Arize Phoenix for a quick pip install and CodeBurn to track AI coding costs.**',
  q: 'What is the best local LLM observability tool?',
  a: 'Langfuse is our pick for a team tracing platform. Arize Phoenix starts with pip, Opik turns failures into test cases, MLflow suits teams that also track classic ML runs, OpenLIT uses OpenTelemetry, Claude DevTools reads Claude Code logs and CodeBurn estimates coding costs.',
  one: 'Langfuse, Phoenix, Opik, MLflow and OpenLIT record what your LLM application does; Claude DevTools and CodeBurn look at AI coding sessions.',
  plain: 'Observability means keeping a record of each model call, so you can find where an answer went wrong and what it cost.',
  caveat: 'Traces contain prompts and answers, so protect the server that stores them.',
  picks: [
    ['Open-Source LLM Engineering Platform', 'A team tracing platform', '**Langfuse is a self-hosted platform for tracing, evaluating and debugging LLM applications.** Its core is MIT-licensed, and the [repository](https://github.com/langfuse/langfuse) keeps a smaller set of enterprise features under a separate commercial licence. You can run it with Docker Compose or Kubernetes.', 'Skip it if you want a single small install: it runs as a server stack built on the ClickHouse database.'],
    ['Tracing and Evals Installed With Pip', 'A quick start on your own machine', '**Arize Phoenix traces and evaluates LLM applications, and the maker says self-hosting is free with no feature limits.** It receives traces through OpenTelemetry and starts with pip, according to the [documentation](https://arize.com/docs/phoenix/self-hosting).', 'Skip it if you need an OSI open-source licence: it uses the [Elastic License 2.0](https://arize.com/docs/phoenix/self-hosting/license). The web UI collects basic analytics unless you [switch them off](https://arize.com/docs/phoenix/self-hosting/security/privacy).'],
    ['Traces That Become Test Cases', 'Turning failures into tests', '**Opik is Comet’s Apache-2.0 platform that collects traces, turns failures into test cases and scores new versions against them.** The [repository](https://github.com/comet-ml/opik) documents Docker and Kubernetes installs.', 'Skip it if several people need separate accounts: the [self-host overview](https://www.comet.com/docs/opik/self-host/overview) states there is no user management. A [daily usage report](https://github.com/comet-ml/opik/blob/main/apps/opik-documentation/documentation/fern/docs-v2/self-host/configure/anonymous_usage_statistics.mdx) is on by default and can be switched off.'],
    ['Tracing Next to Classic Experiment Tracking', 'Teams that also train models', '**MLflow is an Apache-2.0 platform that records LLM traces, evaluations and prompts alongside classic machine-learning runs.** The [project](https://github.com/mlflow/mlflow) belongs to LF Projects.', 'Skip it if you want protection out of the box: the [security policy](https://github.com/mlflow/mlflow/blob/master/SECURITY.md) says anyone who can reach an unauthenticated server can read and change its data. Enable a login and use a current version.'],
    ['OpenTelemetry-Based Tracing and Evals', 'Teams already on OpenTelemetry', '**OpenLIT is an Apache-2.0 platform that records what AI applications do over OpenTelemetry and scores the results.** Its [repository](https://github.com/openlit/openlit) also describes GPU monitoring.', 'Change the default login and database passwords before anyone else can reach it, and check the telemetry setting in the shipped [Docker Compose file](https://github.com/openlit/openlit/blob/main/docker-compose.yml).'],
    ['Session Viewer for Claude Code', 'Seeing what Claude Code did', '**Claude DevTools is a free, MIT-licensed desktop app that turns Claude Code session logs into a timeline of files, commands and token use.** The [repository](https://github.com/matt1398/claude-devtools) offers installers for macOS, Windows and Linux.', 'Skip it for other agents or live applications. In Docker, bind the port to your own machine: the shipped [Compose file](https://github.com/matt1398/claude-devtools/blob/v0.6.0/docker-compose.yml) maps it without a host address.'],
    ['Cost Tracker for AI Coding Tools', 'Tracking AI coding costs', '**CodeBurn reads the session files of AI coding tools on your computer and shows token use and estimated cost by project and model.** It is free under the MIT licence, according to its [repository](https://github.com/getagentseal/codeburn).', 'Treat the amounts as estimates, not invoices. The desktop apps start with telemetry on or ask once, according to the [privacy page](https://codeburn.app/docs/privacy); check the setting.'],
  ],
  how: ['**Decide what you are watching:** your own application or the coding agent you use.', '**Check who can reach the server.** Several tools need you to switch on or change a login.', '**Check usage reports.** Switch them off if hostnames or counts must stay private.', '**Plan storage.** Traces grow, and they contain the text of your prompts.'],
  allTitle: 'All LLM Observability Tools in the Directory',
  allText: 'The table lists all {N} reviewed apps tagged observability, in alphabetical order, including gateways and training trackers that also record runs.',
  mistakes: ['**Exposing a default install.** Change logins and passwords and keep ports local.', '**Logging sensitive text without a plan.** Decide what is recorded and how long it is kept.', '**Reading cost figures as bills.** Tools estimate from published prices.'],
  faqs: [
    ['What is the best local LLM observability tool?', 'Langfuse for a team platform, Arize Phoenix for a quick pip install, Opik for turning failures into tests and CodeBurn for coding costs.'],
    ['Can I trace Ollama calls?', 'Yes, with several of these. OpenLIT lists Ollama tracing, and Phoenix and others accept OpenTelemetry traces from your code. Check each review for the exact route.'],
    ['Do these tools send data out?', 'Some send usage statistics by default. Phoenix, Opik, MLflow, OpenLIT and CodeBurn each have a setting to check.'],
    ['Are they free?', 'All seven can be used at no cost. Some makers also sell cloud or enterprise plans.'],
    ['Do I need a server?', 'The platforms run as a server, even if that is your own computer. Claude DevTools and CodeBurn are local apps that read files.'],
    ['Is tracing the same as evaluation?', 'No. Tracing records what happened; evaluation scores the answers. Several platforms offer both.'],
  ],
  about: ['LLM observability', 'Tracing', 'Local AI'],
  guides: ['[Best Local LLM Evaluation Tools](/power-local-llm/best-local-llm-evaluation-tools): tools that score answers.', '[Local Model Training and Operations Tools Compared](/power-local-llm/local-llm-train-operate-compared): feature table including observability.'],
})

export const spec: ListSpec = {
  slug: 'best-local-llm-observability-tools',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['observability'] },
  guideSlug: 'local-llm-train-operate-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
