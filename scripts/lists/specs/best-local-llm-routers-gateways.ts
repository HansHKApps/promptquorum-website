import type { ListSpec } from '../list-spec'
import { build } from '../list-build'
import { SRC } from './best-local-llm-routers-gateways/src'
import { copy as de } from './best-local-llm-routers-gateways/de'
import { copy as fr } from './best-local-llm-routers-gateways/fr'
import { copy as ja } from './best-local-llm-routers-gateways/ja'
import { copy as zh } from './best-local-llm-routers-gateways/zh'
import { copy as es } from './best-local-llm-routers-gateways/es'
import { copy as pt } from './best-local-llm-routers-gateways/pt'
import { copy as ar } from './best-local-llm-routers-gateways/ar'
import { copy as ko } from './best-local-llm-routers-gateways/ko'

// Routers and gateways (2027-01-02). Question: "which router or gateway do I put in front of my models?"
export const en = build('en', SRC, {
  title: 'Best Local LLM Routers and Gateways: 6 Picks for One Endpoint',
  seo: 'Best Local LLM Routers and Gateways: 6 Picks Compared',
  meta: 'Put one API address in front of local and cloud models: LiteLLM, Bifrost, llama-swap, Olla, vLLM Semantic Router and New API, compared by job and defaults.',
  tw: 'Six self-hosted routers and gateways for local models, and which to pick.',
  intro: 'Pick {app:litellm} to call many providers through one interface, {app:bifrost} for a gateway with a web interface, {app:llama-swap} to load local models on demand, {app:olla} to balance several model servers, {app:vllm-semantic-router} to choose a model by what the request says and {app:new-api} for users, keys and quotas. Check the access settings first: several of these start without a login or with sample passwords. The table at the end lists all {N} reviewed apps in our directory that are tagged routers and gateways.',
  audience: 'People who run one or more model servers and want a single address, failover or access control in front of them',
  term: 'local llm router',
  kw: ['local llm router', 'llm gateway self-hosted', 'ollama load balancer', 'openai compatible proxy', 'llama-swap alternative', 'litellm alternative', 'local llm gateway'],
  lead: '**The best local LLM gateway for most developers is LiteLLM, which gives one OpenAI-compatible interface to many providers and local servers. Pick llama-swap to swap local models on one machine and Olla to balance several servers.**',
  q: 'What is the best local LLM router or gateway?',
  a: 'LiteLLM is our pick for one interface to many providers. Bifrost adds a web interface, llama-swap loads local models on demand, Olla balances several servers, vLLM Semantic Router picks a model by request content and New API adds users and quotas.',
  one: 'LiteLLM connects providers, Bifrost adds a web interface, llama-swap swaps models, Olla balances servers, vLLM Semantic Router chooses by content and New API manages users.',
  plain: 'A router or gateway is one address your apps talk to; it passes each request on to the right model or server.',
  caveat: 'If a route points to a cloud provider, the request leaves your network.',
  picks: [
    ['One Interface to Many Providers', 'Calling many providers the same way', '**LiteLLM is an open-source gateway and Python library that calls many LLM providers through one OpenAI-compatible interface.** Its core is MIT-licensed; the [repository](https://github.com/BerriAI/litellm) keeps enterprise code under a separate licence.', 'Skip it if you only spread requests over your own servers; a smaller proxy is enough. Pin your version and follow the project’s security notices before you upgrade.'],
    ['Gateway With a Web Interface', 'A gateway you configure in a browser', '**Bifrost is an Apache-2.0 gateway that sends requests to local Ollama or vLLM servers and cloud models through one address, with fallbacks.** The [repository](https://github.com/maximhq/bifrost) also offers a web interface; an Enterprise edition is sold separately.', 'Set the password first: according to the [setup guide](https://docs.getbifrost.ai/quickstart/gateway/setting-up), a fresh instance has none. Requests and responses are [logged by default](https://docs.getbifrost.ai/features/observability/default).'],
    ['Model Swapper for One Machine', 'Switching local models on demand', '**llama-swap is a free, MIT-licensed proxy that loads local model servers on demand behind one OpenAI- and Anthropic-compatible address.** You keep your own inference servers and choose models by name, as the [repository](https://github.com/mostlygeek/llama-swap) describes.', 'Skip it if you want a graphical setup: you write the configuration file. By default it [listens on every interface](https://github.com/mostlygeek/llama-swap/blob/main/llama-swap.go) and asks for no key, so set both.'],
    ['Proxy and Load Balancer for Model Servers', 'Balancing several model servers', '**Olla is a free, Apache-2.0 proxy that puts one address in front of several model servers and fails over between them.** It supports Ollama, LM Studio, vLLM and llama.cpp backends, according to its [repository](https://github.com/thushan/olla).', 'Skip it if you need logins: its [security guide](https://thushan.github.io/olla/configuration/practices/security/) lists no built-in authentication or TLS, so put a reverse proxy in front.'],
    ['Router That Reads the Request', 'Choosing a model by request content', '**vLLM Semantic Router reads each request and sends it to the local or cloud model your rules choose.** It is a free, Apache-2.0 Docker stack with a dashboard, per the [repository](https://github.com/vllm-project/semantic-router).', 'Skip it for a single server; it is much heavier than a plain proxy. Set API keys or bind to your own machine, because the [documented example](https://vllm-sr.ai/docs/installation/configuration/) listens on all interfaces.'],
    ['Gateway With Users and Quotas', 'Sharing models with accounts and quotas', '**New API puts AI providers and your own model servers behind one address with users, API keys, quotas and usage logs.** It is free under AGPL-3.0 with added attribution terms, per its [repository](https://github.com/QuantumNous/new-api).', 'Replace the sample passwords in the [Compose file](https://github.com/QuantumNous/new-api/blob/main/docker-compose.yml) before the first start, and update often: [advisories](https://github.com/QuantumNous/new-api/security/advisories) were published during 2026.'],
  ],
  how: ['**Name the problem:** many providers, model swapping, load balancing, content routing or user accounts.', '**Set access before anything else.** Check listen address, keys and passwords.', '**Decide what may be logged.** Gateways see every prompt.', '**Pin a version** and read release notes before upgrading.'],
  allTitle: 'All Routers and Gateways in the Directory',
  allText: 'The table lists all {N} reviewed apps tagged routers and gateways, in alphabetical order. They range from desktop provider switchers to cluster gateways.',
  mistakes: ['**Opening the port to the whole network** without a key.', '**Assuming a local gateway keeps data local.** A cloud route sends the prompt out.', '**Adding a router for one model server.** Point your app at the server directly.'],
  faqs: [
    ['What is the best local LLM gateway?', 'LiteLLM for many providers, Bifrost for a web interface, llama-swap for one machine and Olla for several servers.'],
    ['Do I need a router for one Ollama server?', 'Usually not. A router helps when you have several servers, several providers or several users.'],
    ['What is the difference between llama-swap and Olla?', 'llama-swap starts and swaps model servers on demand; Olla sends requests to servers that are already running.'],
    ['Are these free?', 'All six can be used at no cost. Bifrost and LiteLLM also have paid enterprise options.'],
    ['Is a gateway safe to expose to the internet?', 'Not with default settings. Set authentication and TLS first, or keep it on your private network.'],
    ['Can these route between local and cloud models?', 'Several can, including LiteLLM, Bifrost and vLLM Semantic Router. Check what leaves your machine on a cloud route.'],
  ],
  about: ['LLM gateway', 'Model routing', 'Local AI'],
  guides: ['[Local LLM Routers and Gateways Compared](/power-local-llm/local-llm-routers-gateways-compared): the eight kinds, platforms and licences.', '[Best Local LLM Observability Tools](/power-local-llm/best-local-llm-observability-tools): see what passes through.'],
})

export const spec: ListSpec = {
  slug: 'best-local-llm-routers-gateways',
  theme: 'Productivity & Knowledge Tools',
  publishDate: '2027-01-02',
  nextRefreshDue: '2027-07-02',
  hero: true,
  roundup: { cats: ['routers-gateways'] },
  guideSlug: 'local-llm-routers-gateways-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
