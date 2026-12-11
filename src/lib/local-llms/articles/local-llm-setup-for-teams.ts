// Slug: local-llm-setup-for-teams
// Refreshed 2026-12-11. Hand-written schema blocks were removed; JSON-LD is generated from the visible content.

import type { Language } from "@/lib/blog/blogContent";

import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: 'Local LLM Server for Teams: Shared Setup, Access Control and Security',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-en.webp',
    seoTitle: 'Local LLM Server for Teams: Setup, Access & Security',
    intro: '**A shared team LLM server needs an engine that listens only on localhost or a private network, a gateway that authenticates every request, and a firewall that opens nothing else.** The Ollama FAQ documents no built-in authentication and vLLM\'s `--api-key` covers only some endpoints, so the security layer is yours to build. This guide covers access, reverse proxy, GPU sharing, sizing and privacy for a team of any size.',
    metaDescription: 'Share one local LLM server across a team: Ollama, vLLM or llama-server, Open WebUI, LiteLLM, reverse proxy, API keys, GPU sizing and security.',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**A shared team LLM server needs an engine that listens only on localhost or a private network, a gateway that authenticates every request, and a firewall that opens nothing else.** The Ollama FAQ documents no built-in authentication and vLLM\'s `--api-key` covers only some endpoints.',
    audience: 'Engineers and IT teams who run a shared local LLM server for colleagues',
    readTime: '11 min',
    educationalLevel: 'Advanced',
    primaryTerm: 'Team Deployment',
    targetKeywords: [
      'local llm server for teams',
      'llm server for small business',
      'local llm for a small team',
      'llm server requirements',
      'self-hosted llm for teams',
    ],
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Which Ports and Endpoints Must Never Be Exposed?',
        anchor: '#security',
      },
      {
        label: 'Which Components Does a Shared Team Setup Need?',
        anchor: '#architecture',
      },
      {
        label: 'How Do You Add Authentication and Per-User Access?',
        anchor: '#auth',
      },
      {
        label: 'How Do You Start an Engine That Listens Only on Localhost?',
        anchor: '#launch',
      },
      {
        label: 'How Do You Put nginx in Front for TLS and an Endpoint Allowlist?',
        anchor: '#proxy',
      },
      {
        label: 'How Does GPU Sharing and Concurrency Work?',
        anchor: '#concurrency',
      },
      {
        label: 'How Do You Size Hardware for a Team?',
        anchor: '#sizing',
      },
      {
        label: 'How Do You Track Usage and Attribute Cost?',
        anchor: '#metering',
      },
      {
        label: 'What Does Self-Hosting Change for Privacy and GDPR?',
        anchor: '#privacy',
      },
      {
        label: 'How Do You Operate and Update the Server?',
        anchor: '#operations',
      },
      {
        label: 'Common Setup Mistakes',
        anchor: '#mistakes',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A shared local LLM server for a team should listen only on localhost or a private network, with a gateway that authenticates requests as the single reachable entry point.',
          },
          {
            type: 'plain-terms',
            text: 'Think of the AI engine as a machine with a GPU in a back room. It has no front desk of its own, so you add one: a gateway that checks who is asking, a firewall that keeps everyone else out, and a monitor that shows how much each person uses.',
          },
        ],
        items: [
          '**Never expose the engine port.** Ollama (11434), vLLM and llama-server should listen on `127.0.0.1` or a private interface; only the proxy port (443) is reachable.',
          '**Ollama:** the FAQ documents no built-in authentication and binds `127.0.0.1:11434` by default. Add a gateway such as Open WebUI or LiteLLM.',
          '**vLLM:** `--api-key` protects only `/v1`, `/v2`, `/inference` and `/cohere` paths; `/invocations`, `/pooling`, `/score`, `/tokenize` and `/metrics` stay open (vLLM security guide).',
          '**llama-server:** `--api-key` accepts several keys, but `/health` is public.',
          '**Per-person accounts:** Open WebUI (roles, groups, OIDC single sign-on). **Per-person API keys and budgets:** LiteLLM proxy (needs PostgreSQL).',
          '**Concurrency is a memory decision:** parallel requests in Ollama multiply the context memory by the number of parallel requests.',
          '**Size by simultaneous generations, not headcount,** and measure with your own prompts. No users-per-GPU figure is published here.',
          '**Privacy:** self-hosting changes who runs the model, not whether logs and chat history contain personal data. This is not legal advice.',
        ],
      },
      security: {
        id: 'security',
        title: 'Which Ports and Endpoints Must Never Be Exposed?',
        content: [
          '**Rule 1: nothing that talks to the GPU is reachable from outside your trusted network.** Keep the Ollama, vLLM and llama-server ports bound to `127.0.0.1` or a private interface and open only the proxy port in the firewall.',
          '**Ollama:** binds `127.0.0.1:11434` by default, and `OLLAMA_HOST` changes the bind address ([Ollama FAQ](https://docs.ollama.com/faq)). The FAQ shows how to expose it behind a proxy such as nginx but documents no API-key or login option, so treat every reachable Ollama port as open to anyone who can connect. `OLLAMA_HOST=0.0.0.0` publishes the API on every interface of the host.',
          '**vLLM:** `--api-key` (or `VLLM_API_KEY`) authenticates only paths under `/v1`, `/v2`, `/inference` and `/cohere`. According to the [vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/), `/invocations`, `/pooling`, `/classify`, `/score`, `/rerank`, `/tokenize`, `/detokenize` and `/metrics` need no key, and `/invocations` offers the same inference as `/v1`. The guide recommends a reverse proxy that allows only the endpoints your users need.',
          '**llama-server:** listens on `127.0.0.1` by default; `--api-key` takes a comma-separated list of keys and `--api-key-file` reads keys from a file; `/health` is public ([llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Open WebUI:** the first account created on a fresh instance becomes administrator automatically, so create it yourself before the instance is reachable. New sign-ups receive the role in `DEFAULT_USER_ROLE`; the docs list `pending` as the default ([Open WebUI roles](https://docs.openwebui.com/features/authentication-access/rbac/roles)).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Every published port is attack surface. After setup, check from a machine outside your network that only port 443 answers. Distributed-inference ports (torch.distributed, KV-cache transfer) must be reachable only from trusted hosts, per the vLLM security guide.',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'Which Components Does a Shared Team Setup Need?',
        content: [
          '**Four layers, each replaceable:** the inference engine on the GPU host, a gateway or reverse proxy that authenticates, an optional chat front end for non-technical colleagues, and metrics plus logs. Versions and release dates below come from each project\'s GitHub Releases page.',
          '**Ollama** (v0.40.22, Dec 5, 2026) suits simple model management for a few concurrent users. **llama-server** (llama.cpp build b13171, Dec 11, 2026) suits one GGUF model with explicit slot control and its own `--api-key`. **vLLM** (0.35.0, Dec 8, 2026) lists high-throughput serving as a feature in its README.',
          '**Multi-tenant caution:** vLLM does not isolate tenants that share one server process; requests are scheduled together and share caches ([vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)). If teams must be separated, run one instance per team behind a gateway.',
        ],
        columns: [
          'Tool',
          'Default listen address',
          'Built-in authentication',
          'Team-relevant setting',
        ],
        rows: [
          {
            Tool: 'Ollama v0.40.22 (Dec 5, 2026)',
            'Default listen address': '127.0.0.1:11434',
            'Built-in authentication': 'None documented in the FAQ',
            'Team-relevant setting': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            Tool: 'llama-server (b13171, Dec 11, 2026)',
            'Default listen address': '127.0.0.1',
            'Built-in authentication': '--api-key (/health stays public)',
            'Team-relevant setting': '--parallel (slots)',
          },
          {
            Tool: 'vLLM 0.35.0 (Dec 8, 2026)',
            'Default listen address': 'Set with --host',
            'Built-in authentication': '--api-key, /v1 paths only',
            'Team-relevant setting': 'One instance per tenant',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: 'How Do You Add Authentication and Per-User Access?',
        content: [
          '**Option A: Open WebUI in front of any engine (per-person accounts).** Open WebUI v0.14.0 (Dec 7, 2026) has the system roles `admin`, `user` and `pending`, groups with permissions, LDAP, and OAuth/OIDC single sign-on with one OIDC provider at a time ([SSO docs](https://docs.openwebui.com/features/authentication-access/auth/sso)). It reaches Ollama through `OLLAMA_BASE_URL`. By default it stores data in SQLite; the docs call this fine for a single replica on local SSD storage, while several replicas need PostgreSQL, Redis and shared file storage ([scaling docs](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Option B: LiteLLM proxy (per-person API keys and budgets).** LiteLLM v1.113.2 (Dec 11, 2026) issues virtual keys through `/key/generate` and tracks spend per key, user and team. It requires a PostgreSQL database and a master key that starts with `sk-` ([virtual keys](https://docs.litellm.ai/docs/proxy/virtual_keys), [production guide](https://docs.litellm.ai/docs/proxy/prod)). Code outside its `enterprise/` directory is MIT-licensed; that directory has its own licence ([LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)).',
          '**Option C: one shared `--api-key` plus a proxy (smallest setup).** vLLM and llama-server document API keys, not user accounts, groups or single sign-on. A key identifies a person only if you issue one key per person and log which key made each request.',
          '**Licence check for Open WebUI:** it ships under its own licence. Clause 4 prohibits altering, removing or replacing the "Open WebUI" branding unless the deployment has at most 50 end users in any rolling 30 days, you have written permission, or you hold an enterprise licence ([LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)). Read it before white-labelling. This is not legal advice.',
        ],
      },
      launch: {
        id: 'launch',
        title: 'How Do You Start an Engine That Listens Only on Localhost?',
        content: [
          '**Example with vLLM.** The commands start the server on localhost with an API key, wait until it is ready, then show that a request without the key is refused and that `/metrics` is not protected by the key. Set `MODEL_ID` to a real model ID that fits your GPU memory before running.',
          '**Ollama and llama-server:** keep the default bind address and let the gateway (Open WebUI or LiteLLM) run on the same host or reach it over a private network. If the engine runs on a separate GPU host, bind it to that host\'s private address and allow only the gateway\'s IP in the firewall.',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: 'How Do You Put nginx in Front for TLS and an Endpoint Allowlist?',
        content: [
          '**Goal:** TLS, a rate limit, and an allowlist that forwards only `/v1/`, the path that vLLM\'s `--api-key` covers. Everything else returns 404. Turning off `proxy_buffering` passes streamed tokens on as they arrive ([nginx proxy module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). nginx 1.31.11 was released Dec 9, 2026.',
          'The file below is a template: replace the server name and certificate paths, and tune the rate limit and timeout to your own load. Prometheus should scrape `/metrics` directly on `127.0.0.1:8000` or a private address, never through this public server.',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'How Does GPU Sharing and Concurrency Work?',
        content: [
          '**Ollama:** `OLLAMA_NUM_PARALLEL` sets parallel requests per loaded model; the FAQ says other backends than MLX on Metal default to 1. Parallel requests increase the context size by the number of parallel requests, for example a 2K context with 4 parallel requests becomes 8K and needs more memory. `OLLAMA_MAX_QUEUE` (default 512) limits queued requests, after which Ollama answers 503. `OLLAMA_MAX_LOADED_MODELS` defaults to 3 times the number of GPUs ([Ollama FAQ](https://docs.ollama.com/faq)).',
          '**Multiple GPUs:** Ollama loads a model on one GPU if it fits there and spreads it over all GPUs otherwise. Its default context is 4k below 24 GiB of VRAM, 32k from 24 to 48 GiB and 256k from 48 GiB; the docs advise at least 64000 tokens for agents and coding tools ([context length](https://docs.ollama.com/context-length)).',
          '**llama-server:** `--parallel` sets the number of slots (default: automatic) and continuous batching is enabled by default ([README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**One model per workload:** when two models do not fit in memory together, Ollama queues requests until the second model can load. For mixed workloads, give each heavy workload its own GPU or instance.',
        ],
      },
      sizing: {
        id: 'sizing',
        title: 'How Do You Size Hardware for a Team?',
        content: [
          '**Step 1: count simultaneous generations, not people.** Ten colleagues rarely send ten prompts in the same second. Log real usage for a week (see metering below) before you buy.',
          '**Step 2: memory is weights plus context cache for every parallel request.** Load your candidate model and read `ollama ps`: it shows size, the CPU/GPU split and the context in use; the target is 100% GPU. See [how much VRAM a local LLM needs](/local-llms/how-much-vram-local-llm).',
          '**Step 3: measure with your own prompts.** Replay a sample of real prompts at increasing concurrency and record time to first token, tokens per second per stream and the slowest 5% of requests. Pick the smallest setup that meets your latency target at your measured peak. PromptQuorum publishes no users-per-GPU figure because it depends on model, quantization, context length, GPU and prompt mix.',
          '**Step 4: cost.** Monthly cost = hardware price divided by months of use + average power draw in kW × hours × your price per kWh + administration time. Compare it with your metered token counts at your cloud provider\'s current price list. Use current quotes; prices change.',
          '**Step 5: redundancy.** One GPU host is a single point of failure. Add a second instance behind the proxy (an nginx `upstream` block) when the cost of downtime justifies the hardware.',
        ],
      },
      metering: {
        id: 'metering',
        title: 'How Do You Track Usage and Attribute Cost?',
        content: [
          '**Where the numbers come from:** vLLM exposes Prometheus metrics at `/metrics`, which its security guide lists as unauthenticated, so scrape it from the internal network only. llama-server serves metrics only when started with `--metrics`. LiteLLM records spend per key, user and team. Prometheus v3.17.0 (Dec 11, 2026) collects and Grafana v13.4.0 (Dec 8, 2026) charts them.',
          '**Showback versus chargeback:** showback reports usage per person or department without billing; chargeback bills it. Decide the policy before you build reports.',
          '**What to alert on:** queue depth, request errors, time to first token and GPU memory. Alert thresholds come from your own measurements in the sizing step.',
          '**Keep logs lean:** counts per key are enough for cost attribution; full prompt logging is a separate decision with privacy consequences (next section).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'What Does Self-Hosting Change for Privacy and GDPR?',
        content: [
          '**Mechanism:** with a self-hosted engine, prompts travel from your colleagues\' devices to your own server over your network instead of to a cloud AI provider. Whether data leaves your control still depends on every other component you enable: cloud-model options, web search or tool plug-ins in the chat front end, model downloads, and where logs and backups are stored.',
          '**Ollama:** cloud features can be switched off with `OLLAMA_NO_CLOUD=1` or `disable_ollama_cloud` in `server.json` ([Ollama FAQ](https://docs.ollama.com/faq)). Review the equivalent settings of every other tool you add.',
          '**Personal data in your own system:** chat history, prompt logs and usage records can contain personal data. Typical points to settle are who may read them (Open WebUI has a setting that stops admins opening other users\' chats), how long they are kept, where they are backed up and how a deletion request is handled.',
          '**Law:** self-hosting changes who operates the processing; it does not by itself decide whether data-protection law such as the EU GDPR is met. Employee-data rules, works-council involvement and processor contracts depend on your country and company.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'This section is general information, not legal advice. Ask your data-protection officer or a lawyer before you process personal data.',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: 'How Do You Operate and Update the Server?',
        content: [
          '**Pin versions and update on purpose.** The projects named here release often (see the release dates above). Pin container image tags, read release notes, and test an upgrade on a copy before it reaches colleagues.',
          '**Back up what you cannot download again.** Model weights can be fetched again; keep copies of your configuration, the gateway database (PostgreSQL for LiteLLM; Open WebUI\'s SQLite file or PostgreSQL) and your proxy configuration. Open WebUI\'s docs warn against SQLite on network storage ([scaling docs](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Switching models:** load the new model on a second instance, test it, then change the proxy upstream. Do not assume a running server can swap models without downtime unless its documentation says so.',
          '**Kubernetes is optional.** Docker Compose on one host is enough to start. LiteLLM\'s production guide describes one worker per pod when you do use Kubernetes ([production guide](https://docs.litellm.ai/docs/proxy/prod)).',
          '**Do not publish health endpoints.** llama-server\'s `/health` is public by design; keep it on the internal network and let the proxy answer 404 for it.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Common Setup Mistakes',
        items: [
          'Setting `OLLAMA_HOST=0.0.0.0` on a host with a public IP address, which publishes an API that has no login.',
          'Relying on vLLM `--api-key` alone while `/invocations`, `/pooling`, `/tokenize` and `/metrics` stay reachable.',
          'Leaving the first Open WebUI account unclaimed, so the first visitor becomes administrator.',
          'Sizing by headcount instead of simultaneous generations, then raising `OLLAMA_NUM_PARALLEL` until the context no longer fits in VRAM.',
          'One shared API key for everyone with no request log, so nobody can be told apart or revoked.',
          'Logging full prompts with no retention period, and forgetting the logs are personal data.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Ollama have built-in authentication?',
            a: 'The Ollama FAQ documents binding to 127.0.0.1:11434 and exposing the server through a proxy, but no API-key or login option. Keep the port closed to the network and place Open WebUI, LiteLLM or an authenticated reverse proxy in front of it ([Ollama FAQ](https://docs.ollama.com/faq)).',
          },
          {
            q: 'Does vLLM --api-key protect every endpoint?',
            a: 'No. According to the vLLM security guide, the key covers only paths under /v1, /v2, /inference and /cohere. /invocations, /pooling, /classify, /score, /rerank, /tokenize, /detokenize and /metrics need no key. Use a reverse proxy that forwards only the endpoints your users need ([vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/)).',
          },
          {
            q: 'How many users can one GPU serve?',
            a: 'There is no fixed number. It depends on the model, quantization, context length, GPU memory and how many people generate at the same moment. Measure your own prompts at rising concurrency and choose the smallest setup that meets your latency target.',
          },
          {
            q: 'Should a team use Ollama, llama-server or vLLM?',
            a: 'Ollama is the simplest to manage for a few concurrent users. llama-server gives explicit slot control and its own --api-key for one GGUF model. vLLM lists high-throughput serving as a feature, but its --api-key leaves several endpoints open, so it needs a proxy in front. All three should listen on localhost or a private network.',
          },
          {
            q: 'Can a company use Open WebUI?',
            a: 'Open WebUI uses its own licence. Clause 4 forbids altering or removing the "Open WebUI" branding unless the deployment has at most 50 end users in any rolling 30 days, you have written permission or an enterprise licence. Read the [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) and ask a lawyer if unsure.',
          },
          {
            q: 'How do I track usage per person?',
            a: 'Use the LiteLLM proxy with one virtual key per person or team; it tracks spend per key, user and team and needs PostgreSQL ([virtual keys](https://docs.litellm.ai/docs/proxy/virtual_keys)). Without a gateway, vLLM and llama-server export server-level metrics, not per-person usage.',
          },
          {
            q: 'Do I need Kubernetes for a team server?',
            a: 'No. A single GPU host with Docker Compose, a reverse proxy and a gateway is enough to start. Consider Kubernetes only when you need several hosts and automated rollouts.',
          },
          {
            q: 'Is a local team LLM server GDPR-compliant?',
            a: 'Self-hosting changes who operates the processing, but compliance depends on your configuration, logs, retention, contracts and legal basis. It is not automatic. This is general information, not legal advice; ask your data-protection officer or a lawyer.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLM Frontends](/local-llms/best-local-llm-frontends) — Chat interfaces you can put in front of an engine',
          '[How Much VRAM a Local LLM Needs](/local-llms/how-much-vram-local-llm) — Memory sizing for models and context',
          '[Private Local LLM for Sensitive Data](/local-llms/private-local-llm-sensitive-data) — Data handling when prompts are sensitive',
          '[Enterprise Compliance with Local LLMs](/local-llms/enterprise-compliance-local-llms) — Regulatory considerations for company deployments',
          '[Scaling Local LLMs in the Enterprise](/local-llms/scaling-local-llms-enterprise) — Redundancy and multi-host deployments',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Ollama FAQ](https://docs.ollama.com/faq) — bind address, proxy, concurrency settings, cloud features',
          '[Ollama context length](https://docs.ollama.com/context-length) — default context by VRAM',
          '[vLLM security guide](https://docs.vllm.ai/en/latest/usage/security/) — API key limitations, reverse proxy, multi-tenant note',
          '[llama.cpp server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key, --parallel, --metrics, /health',
          '[Open WebUI roles](https://docs.openwebui.com/features/authentication-access/rbac/roles) — first account, default role',
          '[Open WebUI SSO docs](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC, OAuth, trusted header',
          '[Open WebUI scaling guide](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite, PostgreSQL, Redis, shared storage',
          '[Open WebUI LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) — branding clause',
          '[LiteLLM virtual keys](https://docs.litellm.ai/docs/proxy/virtual_keys) — keys, spend tracking, PostgreSQL requirement',
          '[LiteLLM production guide](https://docs.litellm.ai/docs/proxy/prod) — master key, PostgreSQL, Redis, workers',
          '[LiteLLM LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT and enterprise directory',
          '[nginx proxy module](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering and timeouts',
          '[Ollama releases](https://github.com/ollama/ollama/releases) — v0.40.22, Dec 5, 2026',
          '[vLLM releases](https://github.com/vllm-project/vllm/releases) — 0.35.0, Dec 8, 2026',
          '[llama.cpp releases](https://github.com/ggml-org/llama.cpp/releases) — b13171, Dec 11, 2026',
          '[Open WebUI releases](https://github.com/open-webui/open-webui/releases) — v0.14.0, Dec 7, 2026',
          '[LiteLLM releases](https://github.com/BerriAI/litellm/releases) — v1.113.2, Dec 11, 2026',
          '[nginx releases](https://github.com/nginx/nginx/releases) — 1.31.11, Dec 9, 2026',
          '[Prometheus releases](https://github.com/prometheus/prometheus/releases) — v3.17.0, Dec 11, 2026',
          '[Grafana releases](https://github.com/grafana/grafana/releases) — v13.4.0, Dec 8, 2026',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: 'Lokaler LLM-Server für Teams: gemeinsame Einrichtung, Zugriffskontrolle und Sicherheit',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-de.webp',
    seoTitle: 'Lokaler LLM-Server für Teams: Setup, Zugriff, Sicherheit',
    intro: '**Ein gemeinsamer Team-LLM-Server braucht eine Engine, die nur auf localhost oder in einem privaten Netz lauscht, ein Gateway, das jede Anfrage authentifiziert, und eine Firewall, die sonst nichts öffnet.** Die Ollama-FAQ dokumentiert keine eingebaute Authentifizierung, und `--api-key` von vLLM deckt nur einen Teil der Endpunkte ab. Die Sicherheitsschicht müssen Sie also selbst bauen. Dieser Leitfaden behandelt Zugriff, Reverse Proxy, GPU-Sharing, Dimensionierung und Datenschutz für Teams jeder Größe.',
    metaDescription: 'Einen lokalen LLM-Server im Team teilen: Ollama, vLLM oder llama-server, Open WebUI, LiteLLM, Reverse Proxy, API-Keys und GPU-Dimensionierung.',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**Ein gemeinsamer Team-LLM-Server braucht eine Engine, die nur auf localhost oder in einem privaten Netz lauscht, ein Gateway, das jede Anfrage authentifiziert, und eine Firewall, die sonst nichts öffnet.** Die Ollama-FAQ dokumentiert keine eingebaute Authentifizierung, und `--api-key` von vLLM deckt nur einen Teil der Endpunkte ab.',
    audience: 'Entwickler und IT-Teams, die einen gemeinsamen lokalen LLM-Server für Kolleginnen und Kollegen betreiben',
    readTime: '11 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'Team-Bereitstellung',
    targetKeywords: [
      'lokaler llm server team',
      'llm server für kleine unternehmen',
      'llm teams',
      'llm server anforderungen',
      'selbst gehostetes llm für teams',
    ],
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Welche Ports und Endpunkte dürfen nie öffentlich erreichbar sein?',
        anchor: '#security',
      },
      {
        label: 'Welche Komponenten braucht ein gemeinsames Team-Setup?',
        anchor: '#architecture',
      },
      {
        label: 'Wie richten Sie Authentifizierung und Zugriff pro Person ein?',
        anchor: '#auth',
      },
      {
        label: 'Wie starten Sie eine Engine, die nur auf localhost lauscht?',
        anchor: '#launch',
      },
      {
        label: 'Wie setzen Sie nginx für TLS und eine Endpunkt-Allowlist davor?',
        anchor: '#proxy',
      },
      {
        label: 'Wie funktionieren GPU-Sharing und Parallelität?',
        anchor: '#concurrency',
      },
      {
        label: 'Wie dimensionieren Sie die Hardware für ein Team?',
        anchor: '#sizing',
      },
      {
        label: 'Wie erfassen Sie die Nutzung und rechnen Kosten zu?',
        anchor: '#metering',
      },
      {
        label: 'Was ändert Selbst-Hosting für Datenschutz und DSGVO?',
        anchor: '#privacy',
      },
      {
        label: 'Wie betreiben und aktualisieren Sie den Server?',
        anchor: '#operations',
      },
      {
        label: 'Häufige Fehler beim Setup',
        anchor: '#mistakes',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ein gemeinsamer lokaler LLM-Server für ein Team sollte nur auf localhost oder in einem privaten Netz lauschen; ein Gateway mit Authentifizierung ist dann der einzige erreichbare Zugang.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich die KI-Engine als Maschine mit GPU in einem Hinterzimmer vor. Sie hat keine eigene Rezeption, also bauen Sie eine: ein Gateway, das prüft, wer fragt, eine Firewall, die alle anderen draußen hält, und eine Anzeige, die zeigt, wie viel jede Person nutzt.',
          },
        ],
        items: [
          '**Der Engine-Port wird nie veröffentlicht.** Ollama (11434), vLLM und llama-server sollten auf `127.0.0.1` oder einer privaten Schnittstelle lauschen; erreichbar ist nur der Proxy-Port (443).',
          '**Ollama:** Die FAQ dokumentiert keine eingebaute Authentifizierung; standardmäßig bindet Ollama an `127.0.0.1:11434`. Setzen Sie ein Gateway wie Open WebUI oder LiteLLM davor.',
          '**vLLM:** `--api-key` schützt nur Pfade unter `/v1`, `/v2`, `/inference` und `/cohere`; `/invocations`, `/pooling`, `/score`, `/tokenize` und `/metrics` bleiben offen (vLLM-Sicherheitsleitfaden).',
          '**llama-server:** `--api-key` akzeptiert mehrere Schlüssel, aber `/health` ist öffentlich.',
          '**Konten pro Person:** Open WebUI (Rollen, Gruppen, OIDC-Single-Sign-on). **API-Keys und Budgets pro Person:** LiteLLM-Proxy (benötigt PostgreSQL).',
          '**Parallelität ist eine Speicherfrage:** Parallele Anfragen in Ollama vervielfachen den Kontextspeicher um die Anzahl der parallelen Anfragen.',
          '**Dimensionieren Sie nach gleichzeitigen Generierungen, nicht nach Kopfzahl,** und messen Sie mit eigenen Prompts. Eine Nutzer-pro-GPU-Zahl wird hier nicht genannt.',
          '**Datenschutz:** Selbst-Hosting ändert, wer das Modell betreibt, nicht ob Logs und Chatverläufe personenbezogene Daten enthalten. Dies ist keine Rechtsberatung.',
        ],
      },
      security: {
        id: 'security',
        title: 'Welche Ports und Endpunkte dürfen nie öffentlich erreichbar sein?',
        content: [
          '**Regel 1: Nichts, was mit der GPU spricht, ist von außerhalb Ihres vertrauenswürdigen Netzes erreichbar.** Binden Sie die Ports von Ollama, vLLM und llama-server an `127.0.0.1` oder eine private Schnittstelle und öffnen Sie in der Firewall nur den Proxy-Port.',
          '**Ollama:** bindet standardmäßig an `127.0.0.1:11434`; die Bind-Adresse ändert `OLLAMA_HOST` ([Ollama-FAQ](https://docs.ollama.com/faq)). Die FAQ zeigt, wie man Ollama hinter einem Proxy wie nginx bereitstellt, dokumentiert aber keine API-Key- oder Login-Option. Behandeln Sie daher jeden erreichbaren Ollama-Port als offen für alle, die sich verbinden können. `OLLAMA_HOST=0.0.0.0` veröffentlicht die API auf allen Schnittstellen des Hosts.',
          '**vLLM:** `--api-key` (oder `VLLM_API_KEY`) authentifiziert nur Pfade unter `/v1`, `/v2`, `/inference` und `/cohere`. Laut [vLLM-Sicherheitsleitfaden](https://docs.vllm.ai/en/latest/usage/security/) benötigen `/invocations`, `/pooling`, `/classify`, `/score`, `/rerank`, `/tokenize`, `/detokenize` und `/metrics` keinen Schlüssel, und `/invocations` bietet dieselbe Inferenz wie `/v1`. Der Leitfaden empfiehlt einen Reverse Proxy, der nur die Endpunkte freigibt, die Ihre Nutzer brauchen.',
          '**llama-server:** lauscht standardmäßig auf `127.0.0.1`; `--api-key` nimmt eine kommagetrennte Liste von Schlüsseln, `--api-key-file` liest Schlüssel aus einer Datei; `/health` ist öffentlich ([llama.cpp-Server-README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Open WebUI:** Das erste Konto auf einer frischen Instanz wird automatisch Administrator. Legen Sie es daher selbst an, bevor die Instanz erreichbar ist. Neue Registrierungen erhalten die Rolle aus `DEFAULT_USER_ROLE`; laut Dokumentation ist `pending` der Standard ([Open-WebUI-Rollen](https://docs.openwebui.com/features/authentication-access/rbac/roles)).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Jeder veröffentlichte Port ist Angriffsfläche. Prüfen Sie nach dem Setup von einem Rechner außerhalb Ihres Netzes, dass nur Port 443 antwortet. Ports für verteilte Inferenz (torch.distributed, KV-Cache-Transfer) dürfen laut vLLM-Sicherheitsleitfaden nur von vertrauenswürdigen Hosts erreichbar sein.',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'Welche Komponenten braucht ein gemeinsames Team-Setup?',
        content: [
          '**Vier Schichten, jede austauschbar:** die Inference-Engine auf dem GPU-Host, ein Gateway oder Reverse Proxy mit Authentifizierung, ein optionales Chat-Frontend für nicht-technische Kolleginnen und Kollegen sowie Metriken und Logs. Versionen und Veröffentlichungsdaten stammen von der GitHub-Releases-Seite des jeweiligen Projekts.',
          '**Ollama** (v0.40.22, 05.12.2026) eignet sich für einfache Modellverwaltung bei wenigen gleichzeitigen Nutzern. **llama-server** (llama.cpp-Build b13171, 11.12.2026) eignet sich für ein GGUF-Modell mit expliziter Slot-Steuerung und eigenem `--api-key`. **vLLM** (0.35.0, 08.12.2026) nennt hohen Durchsatz beim Serving als Merkmal in seiner README.',
          '**Warnung bei mehreren Mandanten:** vLLM isoliert Mandanten nicht voneinander, die sich einen Serverprozess teilen; Anfragen werden gemeinsam eingeplant und teilen Caches ([vLLM-Sicherheitsleitfaden](https://docs.vllm.ai/en/latest/usage/security/)). Müssen Teams getrennt sein, betreiben Sie pro Team eine Instanz hinter einem Gateway.',
        ],
        columns: [
          'Tool',
          'Standard-Lauschadresse',
          'Eingebaute Authentifizierung',
          'Teamrelevante Einstellung',
        ],
        rows: [
          {
            Tool: 'Ollama v0.40.22 (05.12.2026)',
            'Standard-Lauschadresse': '127.0.0.1:11434',
            'Eingebaute Authentifizierung': 'In der FAQ nicht dokumentiert',
            'Teamrelevante Einstellung': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            Tool: 'llama-server (b13171, 11.12.2026)',
            'Standard-Lauschadresse': '127.0.0.1',
            'Eingebaute Authentifizierung': '--api-key (/health bleibt öffentlich)',
            'Teamrelevante Einstellung': '--parallel (Slots)',
          },
          {
            Tool: 'vLLM 0.35.0 (08.12.2026)',
            'Standard-Lauschadresse': 'Per --host festgelegt',
            'Eingebaute Authentifizierung': '--api-key, nur /v1-Pfade',
            'Teamrelevante Einstellung': 'Eine Instanz pro Mandant',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: 'Wie richten Sie Authentifizierung und Zugriff pro Person ein?',
        content: [
          '**Option A: Open WebUI vor jeder Engine (Konten pro Person).** Open WebUI v0.14.0 (07.12.2026) kennt die Systemrollen `admin`, `user` und `pending`, Gruppen mit Berechtigungen, LDAP sowie OAuth/OIDC-Single-Sign-on mit jeweils einem OIDC-Anbieter ([SSO-Dokumentation](https://docs.openwebui.com/features/authentication-access/auth/sso)). Es erreicht Ollama über `OLLAMA_BASE_URL`. Standardmäßig speichert es Daten in SQLite; die Dokumentation hält das für eine einzelne Replik auf lokalem SSD-Speicher für unproblematisch, mehrere Repliken brauchen PostgreSQL, Redis und gemeinsamen Dateispeicher ([Skalierungs-Dokumentation](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Option B: LiteLLM-Proxy (API-Keys und Budgets pro Person).** LiteLLM v1.113.2 (11.12.2026) stellt virtuelle Schlüssel über `/key/generate` aus und erfasst die Ausgaben pro Schlüssel, Nutzer und Team. Es benötigt eine PostgreSQL-Datenbank und einen Master-Key, der mit `sk-` beginnt ([Virtual Keys](https://docs.litellm.ai/docs/proxy/virtual_keys), [Produktionsleitfaden](https://docs.litellm.ai/docs/proxy/prod)). Code außerhalb des Verzeichnisses `enterprise/` steht unter der MIT-Lizenz; dieses Verzeichnis hat eine eigene Lizenz ([LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)).',
          '**Option C: ein gemeinsamer `--api-key` plus Proxy (kleinstes Setup).** vLLM und llama-server dokumentieren API-Keys, keine Benutzerkonten, Gruppen oder Single-Sign-on. Ein Schlüssel identifiziert nur dann eine Person, wenn Sie pro Person einen Schlüssel ausgeben und protokollieren, welcher Schlüssel welche Anfrage gestellt hat.',
          '**Lizenzprüfung für Open WebUI:** Es steht unter einer eigenen Lizenz. Klausel 4 verbietet es, die Marke „Open WebUI“ zu ändern, zu entfernen oder zu ersetzen, es sei denn, die Installation hat in einem gleitenden Zeitraum von 30 Tagen höchstens 50 Endnutzer, Sie haben eine schriftliche Erlaubnis oder eine Enterprise-Lizenz ([LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)). Lesen Sie sie vor einem White-Labeling. Dies ist keine Rechtsberatung.',
        ],
      },
      launch: {
        id: 'launch',
        title: 'Wie starten Sie eine Engine, die nur auf localhost lauscht?',
        content: [
          '**Beispiel mit vLLM.** Die Befehle starten den Server auf localhost mit API-Key, warten, bis er bereit ist, und zeigen dann, dass eine Anfrage ohne Schlüssel abgewiesen wird und dass `/metrics` nicht durch den Schlüssel geschützt ist. Setzen Sie vor dem Ausführen `MODEL_ID` auf eine echte Modell-ID, die in Ihren GPU-Speicher passt.',
          '**Ollama und llama-server:** Behalten Sie die Standard-Bind-Adresse bei und lassen Sie das Gateway (Open WebUI oder LiteLLM) auf demselben Host laufen oder die Engine über ein privates Netz erreichen. Läuft die Engine auf einem separaten GPU-Host, binden Sie sie an dessen private Adresse und erlauben Sie in der Firewall nur die IP des Gateways.',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: 'Wie setzen Sie nginx für TLS und eine Endpunkt-Allowlist davor?',
        content: [
          '**Ziel:** TLS, ein Ratenlimit und eine Allowlist, die nur `/v1/` weiterleitet, den Pfad, den `--api-key` von vLLM abdeckt. Alles andere liefert 404. Bei abgeschaltetem `proxy_buffering` werden gestreamte Tokens weitergereicht, sobald sie eintreffen ([nginx-Proxy-Modul](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). nginx 1.31.11 erschien am 09.12.2026.',
          'Die folgende Datei ist eine Vorlage: Ersetzen Sie Servernamen und Zertifikatspfade und passen Sie Ratenlimit und Timeout an Ihre eigene Last an. Prometheus sollte `/metrics` direkt unter `127.0.0.1:8000` oder einer privaten Adresse abrufen, nie über diesen öffentlichen Server.',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'Wie funktionieren GPU-Sharing und Parallelität?',
        content: [
          '**Ollama:** `OLLAMA_NUM_PARALLEL` legt die parallelen Anfragen pro geladenem Modell fest; laut FAQ gilt für andere Backends als MLX auf Metal der Standard 1. Parallele Anfragen vergrößern den Kontext um die Anzahl der parallelen Anfragen: Aus 2K Kontext mit 4 parallelen Anfragen werden 8K, die mehr Speicher belegen. `OLLAMA_MAX_QUEUE` (Standard 512) begrenzt wartende Anfragen; darüber antwortet Ollama mit 503. `OLLAMA_MAX_LOADED_MODELS` beträgt standardmäßig das Dreifache der GPU-Anzahl ([Ollama-FAQ](https://docs.ollama.com/faq)).',
          '**Mehrere GPUs:** Ollama lädt ein Modell auf eine GPU, wenn es dort passt, und verteilt es sonst auf alle GPUs. Der Standardkontext beträgt 4k unter 24 GiB VRAM, 32k von 24 bis 48 GiB und 256k ab 48 GiB; für Agenten und Coding-Tools empfiehlt die Dokumentation mindestens 64000 Token ([Kontextlänge](https://docs.ollama.com/context-length)).',
          '**llama-server:** `--parallel` legt die Anzahl der Slots fest (Standard: automatisch), und Continuous Batching ist standardmäßig aktiviert ([README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Ein Modell pro Workload:** Passen zwei Modelle nicht gemeinsam in den Speicher, stellt Ollama Anfragen in die Warteschlange, bis das zweite Modell geladen werden kann. Geben Sie bei gemischten Workloads jeder schweren Last eine eigene GPU oder Instanz.',
        ],
      },
      sizing: {
        id: 'sizing',
        title: 'Wie dimensionieren Sie die Hardware für ein Team?',
        content: [
          '**Schritt 1: Zählen Sie gleichzeitige Generierungen, nicht Personen.** Zehn Kolleginnen und Kollegen senden selten zehn Prompts in derselben Sekunde. Protokollieren Sie eine Woche lang die reale Nutzung (siehe Metering unten), bevor Sie kaufen.',
          '**Schritt 2: Der Speicher ergibt sich aus den Gewichten plus Kontext-Cache für jede parallele Anfrage.** Laden Sie Ihr Kandidatenmodell und lesen Sie `ollama ps`: Es zeigt Größe, die CPU/GPU-Aufteilung und den genutzten Kontext; Ziel ist 100% GPU. Siehe [wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm).',
          '**Schritt 3: Messen Sie mit eigenen Prompts.** Spielen Sie eine Stichprobe echter Prompts bei steigender Parallelität ab und erfassen Sie Zeit bis zum ersten Token, Token pro Sekunde und Stream sowie die langsamsten 5% der Anfragen. Wählen Sie das kleinste Setup, das Ihr Latenzziel bei Ihrer gemessenen Spitze erfüllt. PromptQuorum nennt keine Nutzer-pro-GPU-Zahl, weil sie von Modell, Quantisierung, Kontextlänge, GPU und Prompt-Mix abhängt.',
          '**Schritt 4: Kosten.** Monatskosten = Hardwarepreis geteilt durch Nutzungsmonate + durchschnittliche Leistungsaufnahme in kW × Stunden × Ihr Preis pro kWh + Administrationsaufwand. Vergleichen Sie das mit Ihren gemessenen Token-Zahlen zur aktuellen Preisliste Ihres Cloud-Anbieters. Nutzen Sie aktuelle Angebote; Preise ändern sich.',
          '**Schritt 5: Redundanz.** Ein GPU-Host ist ein Single Point of Failure. Fügen Sie eine zweite Instanz hinter dem Proxy hinzu (ein nginx-`upstream`-Block), wenn die Ausfallkosten die Hardware rechtfertigen.',
        ],
      },
      metering: {
        id: 'metering',
        title: 'Wie erfassen Sie die Nutzung und rechnen Kosten zu?',
        content: [
          '**Woher die Zahlen kommen:** vLLM stellt Prometheus-Metriken unter `/metrics` bereit, die der Sicherheitsleitfaden als nicht authentifiziert auflistet; rufen Sie sie daher nur aus dem internen Netz ab. llama-server liefert Metriken nur, wenn es mit `--metrics` gestartet wurde. LiteLLM erfasst die Ausgaben pro Schlüssel, Nutzer und Team. Prometheus v3.17.0 (11.12.2026) sammelt, Grafana v13.4.0 (08.12.2026) stellt dar.',
          '**Showback oder Chargeback:** Showback berichtet die Nutzung pro Person oder Abteilung ohne Abrechnung; Chargeback rechnet sie ab. Legen Sie die Regel fest, bevor Sie Berichte bauen.',
          '**Worauf Sie Alarme setzen:** Warteschlangenlänge, Anfragefehler, Zeit bis zum ersten Token und GPU-Speicher. Die Schwellenwerte ergeben sich aus Ihren eigenen Messungen im Dimensionierungsschritt.',
          '**Halten Sie Logs schlank:** Zähler pro Schlüssel genügen für die Kostenzuordnung; das vollständige Protokollieren von Prompts ist eine eigene Entscheidung mit Datenschutzfolgen (nächster Abschnitt).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Was ändert Selbst-Hosting für Datenschutz und DSGVO?',
        content: [
          '**Mechanismus:** Bei einer selbst gehosteten Engine laufen Prompts von den Geräten Ihrer Kolleginnen und Kollegen über Ihr Netz zu Ihrem eigenen Server statt zu einem Cloud-KI-Anbieter. Ob Daten Ihre Kontrolle verlassen, hängt weiterhin von jeder anderen aktivierten Komponente ab: Cloud-Modelloptionen, Websuche oder Tool-Plug-ins im Chat-Frontend, Modell-Downloads und dem Speicherort von Logs und Backups.',
          '**Ollama:** Cloud-Funktionen lassen sich mit `OLLAMA_NO_CLOUD=1` oder `disable_ollama_cloud` in `server.json` abschalten ([Ollama-FAQ](https://docs.ollama.com/faq)). Prüfen Sie die entsprechenden Einstellungen jedes weiteren Tools, das Sie hinzufügen.',
          '**Personenbezogene Daten im eigenen System:** Chatverläufe, Prompt-Logs und Nutzungsdaten können personenbezogene Daten enthalten. Zu klären sind typischerweise, wer sie lesen darf (Open WebUI hat eine Einstellung, die Admins daran hindert, Chats anderer Nutzer zu öffnen), wie lange sie aufbewahrt werden, wo sie gesichert werden und wie ein Löschverlangen bearbeitet wird.',
          '**Recht:** Selbst-Hosting ändert, wer die Verarbeitung betreibt; es entscheidet nicht für sich genommen, ob Datenschutzrecht wie die EU-DSGVO eingehalten wird. Regeln zum Beschäftigtendatenschutz, die Beteiligung des Betriebsrats und Auftragsverarbeitungsverträge hängen von Ihrem Land und Unternehmen ab.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Dieser Abschnitt enthält allgemeine Informationen und keine Rechtsberatung. Fragen Sie Ihre Datenschutzbeauftragte oder Ihren Datenschutzbeauftragten oder eine Anwältin bzw. einen Anwalt, bevor Sie personenbezogene Daten verarbeiten.',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: 'Wie betreiben und aktualisieren Sie den Server?',
        content: [
          '**Versionen festschreiben und bewusst aktualisieren.** Die hier genannten Projekte veröffentlichen oft neue Versionen (siehe die Veröffentlichungsdaten oben). Legen Sie Container-Image-Tags fest, lesen Sie die Release Notes und testen Sie ein Upgrade an einer Kopie, bevor es Ihre Kolleginnen und Kollegen erreicht.',
          '**Sichern Sie, was Sie nicht erneut herunterladen können.** Modellgewichte lassen sich neu laden; sichern Sie Ihre Konfiguration, die Datenbank des Gateways (PostgreSQL bei LiteLLM; SQLite-Datei oder PostgreSQL bei Open WebUI) und Ihre Proxy-Konfiguration. Die Dokumentation von Open WebUI warnt vor SQLite auf Netzwerkspeicher ([Skalierungs-Dokumentation](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Modellwechsel:** Laden Sie das neue Modell auf einer zweiten Instanz, testen Sie es und ändern Sie dann den Upstream des Proxys. Gehen Sie nicht davon aus, dass ein laufender Server Modelle ohne Ausfallzeit tauschen kann, solange das nicht in seiner Dokumentation steht.',
          '**Kubernetes ist optional.** Docker Compose auf einem Host genügt zum Start. Der Produktionsleitfaden von LiteLLM beschreibt einen Worker pro Pod, falls Sie Kubernetes einsetzen ([Produktionsleitfaden](https://docs.litellm.ai/docs/proxy/prod)).',
          '**Veröffentlichen Sie keine Health-Endpunkte.** Der Endpunkt `/health` von llama-server ist bewusst öffentlich; belassen Sie ihn im internen Netz und lassen Sie den Proxy dafür 404 liefern.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Häufige Fehler beim Setup',
        items: [
          '`OLLAMA_HOST=0.0.0.0` auf einem Host mit öffentlicher IP-Adresse setzen und damit eine API ohne Login veröffentlichen.',
          'Sich allein auf vLLM `--api-key` verlassen, während `/invocations`, `/pooling`, `/tokenize` und `/metrics` erreichbar bleiben.',
          'Das erste Open-WebUI-Konto nicht selbst anlegen, sodass die erste besuchende Person Administrator wird.',
          'Nach Kopfzahl statt nach gleichzeitigen Generierungen dimensionieren und dann `OLLAMA_NUM_PARALLEL` erhöhen, bis der Kontext nicht mehr in den VRAM passt.',
          'Ein gemeinsamer API-Key für alle ohne Anfrageprotokoll, sodass niemand unterschieden oder gesperrt werden kann.',
          'Vollständige Prompts ohne Aufbewahrungsfrist protokollieren und vergessen, dass die Logs personenbezogene Daten sind.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Hat Ollama eine eingebaute Authentifizierung?',
            a: 'Die Ollama-FAQ dokumentiert die Bindung an 127.0.0.1:11434 und die Bereitstellung über einen Proxy, aber keine API-Key- oder Login-Option. Halten Sie den Port für das Netz geschlossen und setzen Sie Open WebUI, LiteLLM oder einen authentifizierenden Reverse Proxy davor ([Ollama-FAQ](https://docs.ollama.com/faq)).',
          },
          {
            q: 'Schützt vLLM --api-key jeden Endpunkt?',
            a: 'Nein. Laut vLLM-Sicherheitsleitfaden deckt der Schlüssel nur Pfade unter /v1, /v2, /inference und /cohere ab. /invocations, /pooling, /classify, /score, /rerank, /tokenize, /detokenize und /metrics brauchen keinen Schlüssel. Nutzen Sie einen Reverse Proxy, der nur die Endpunkte weiterleitet, die Ihre Nutzer brauchen ([vLLM-Sicherheitsleitfaden](https://docs.vllm.ai/en/latest/usage/security/)).',
          },
          {
            q: 'Wie viele Nutzer kann eine GPU bedienen?',
            a: 'Es gibt keine feste Zahl. Sie hängt von Modell, Quantisierung, Kontextlänge, GPU-Speicher und der Zahl der Personen ab, die im selben Moment generieren. Messen Sie Ihre eigenen Prompts bei steigender Parallelität und wählen Sie das kleinste Setup, das Ihr Latenzziel erfüllt.',
          },
          {
            q: 'Sollte ein Team Ollama, llama-server oder vLLM nutzen?',
            a: 'Ollama ist für wenige gleichzeitige Nutzer am einfachsten zu verwalten. llama-server bietet explizite Slot-Steuerung und einen eigenen --api-key für ein GGUF-Modell. vLLM nennt hohen Durchsatz beim Serving als Merkmal, aber sein --api-key lässt mehrere Endpunkte offen, daher braucht es einen Proxy davor. Alle drei sollten auf localhost oder in einem privaten Netz lauschen.',
          },
          {
            q: 'Darf ein Unternehmen Open WebUI einsetzen?',
            a: 'Open WebUI steht unter einer eigenen Lizenz. Klausel 4 verbietet es, die Marke „Open WebUI“ zu ändern oder zu entfernen, es sei denn, die Installation hat in einem gleitenden Zeitraum von 30 Tagen höchstens 50 Endnutzer, Sie haben eine schriftliche Erlaubnis oder eine Enterprise-Lizenz. Lesen Sie die [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) und fragen Sie bei Unsicherheit eine Anwältin oder einen Anwalt.',
          },
          {
            q: 'Wie erfasse ich die Nutzung pro Person?',
            a: 'Nutzen Sie den LiteLLM-Proxy mit einem virtuellen Schlüssel pro Person oder Team; er erfasst die Ausgaben pro Schlüssel, Nutzer und Team und braucht PostgreSQL ([Virtual Keys](https://docs.litellm.ai/docs/proxy/virtual_keys)). Ohne Gateway liefern vLLM und llama-server Metriken auf Serverebene, keine Nutzung pro Person.',
          },
          {
            q: 'Brauche ich Kubernetes für einen Team-Server?',
            a: 'Nein. Ein einzelner GPU-Host mit Docker Compose, einem Reverse Proxy und einem Gateway genügt zum Start. Erwägen Sie Kubernetes erst, wenn Sie mehrere Hosts und automatisierte Rollouts brauchen.',
          },
          {
            q: 'Ist ein lokaler Team-LLM-Server DSGVO-konform?',
            a: 'Selbst-Hosting ändert, wer die Verarbeitung betreibt, doch die Konformität hängt von Konfiguration, Logs, Aufbewahrung, Verträgen und Rechtsgrundlage ab. Sie ergibt sich nicht automatisch. Dies sind allgemeine Informationen, keine Rechtsberatung; fragen Sie Ihre Datenschutzbeauftragte bzw. Ihren Datenschutzbeauftragten oder eine Anwältin bzw. einen Anwalt.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Die besten Frontends für lokale LLMs](/de/local-llms/best-local-llm-frontends) — Chat-Oberflächen, die Sie vor eine Engine setzen können',
          '[Wie viel VRAM ein lokales LLM braucht](/de/local-llms/how-much-vram-local-llm) — Speicherbedarf von Modellen und Kontext',
          '[Privates lokales LLM für sensible Daten](/de/local-llms/private-local-llm-sensitive-data) — Datenumgang bei sensiblen Prompts',
          '[Enterprise-Compliance mit lokalen LLMs](/de/local-llms/enterprise-compliance-local-llms) — Regulatorische Aspekte für Unternehmenseinsätze',
          '[Lokale LLMs im Unternehmen skalieren](/de/local-llms/scaling-local-llms-enterprise) — Redundanz und Multi-Host-Betrieb',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Ollama-FAQ](https://docs.ollama.com/faq) — Bind-Adresse, Proxy, Parallelitäts-Einstellungen, Cloud-Funktionen',
          '[Ollama-Kontextlänge](https://docs.ollama.com/context-length) — Standardkontext nach VRAM',
          '[vLLM-Sicherheitsleitfaden](https://docs.vllm.ai/en/latest/usage/security/) — Grenzen des API-Keys, Reverse Proxy, Hinweis zu mehreren Mandanten',
          '[llama.cpp-Server-README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key, --parallel, --metrics, /health',
          '[Open-WebUI-Rollen](https://docs.openwebui.com/features/authentication-access/rbac/roles) — erstes Konto, Standardrolle',
          '[Open-WebUI-SSO-Dokumentation](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC, OAuth, Trusted Header',
          '[Open-WebUI-Skalierungsleitfaden](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite, PostgreSQL, Redis, gemeinsamer Speicher',
          '[Open-WebUI-LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) — Markenklausel',
          '[LiteLLM Virtual Keys](https://docs.litellm.ai/docs/proxy/virtual_keys) — Schlüssel, Ausgabenerfassung, PostgreSQL-Anforderung',
          '[LiteLLM-Produktionsleitfaden](https://docs.litellm.ai/docs/proxy/prod) — Master-Key, PostgreSQL, Redis, Worker',
          '[LiteLLM-LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT und Enterprise-Verzeichnis',
          '[nginx-Proxy-Modul](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering und Timeouts',
          '[Ollama-Releases](https://github.com/ollama/ollama/releases) — v0.40.22, 05.12.2026',
          '[vLLM-Releases](https://github.com/vllm-project/vllm/releases) — 0.35.0, 08.12.2026',
          '[llama.cpp-Releases](https://github.com/ggml-org/llama.cpp/releases) — b13171, 11.12.2026',
          '[Open-WebUI-Releases](https://github.com/open-webui/open-webui/releases) — v0.14.0, 07.12.2026',
          '[LiteLLM-Releases](https://github.com/BerriAI/litellm/releases) — v1.113.2, 11.12.2026',
          '[nginx-Releases](https://github.com/nginx/nginx/releases) — 1.31.11, 09.12.2026',
          '[Prometheus-Releases](https://github.com/prometheus/prometheus/releases) — v3.17.0, 11.12.2026',
          '[Grafana-Releases](https://github.com/grafana/grafana/releases) — v13.4.0, 08.12.2026',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: 'Serveur LLM local pour équipes : installation partagée, contrôle d\'accès et sécurité',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-fr.webp',
    seoTitle: 'Serveur LLM local pour équipes : accès et sécurité',
    intro: '**Un serveur LLM partagé pour une équipe exige un moteur qui n\'écoute que sur localhost ou sur un réseau privé, une passerelle qui authentifie chaque requête et un pare-feu qui n\'ouvre rien d\'autre.** La FAQ d\'Ollama ne documente aucune authentification intégrée, et l\'option `--api-key` de vLLM ne couvre qu\'une partie des points d\'accès : la couche de sécurité est donc à construire par vos soins. Ce guide traite l\'accès, le reverse proxy, le partage de GPU, le dimensionnement et la confidentialité pour une équipe de toute taille.',
    metaDescription: 'Partager un serveur LLM local en équipe : Ollama, vLLM ou llama-server, Open WebUI, LiteLLM, reverse proxy, clés API et dimensionnement GPU.',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**Un serveur LLM partagé pour une équipe exige un moteur qui n\'écoute que sur localhost ou sur un réseau privé, une passerelle qui authentifie chaque requête et un pare-feu qui n\'ouvre rien d\'autre.** La FAQ d\'Ollama ne documente aucune authentification intégrée, et l\'option `--api-key` de vLLM ne couvre qu\'une partie des points d\'accès.',
    audience: 'Ingénieurs et équipes informatiques qui exploitent un serveur LLM local partagé pour leurs collègues',
    readTime: '11 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'Déploiement en équipe',
    targetKeywords: [
      'serveur llm local équipe',
      'serveur llm pour petite entreprise',
      'llm pour équipes',
      'serveur llm prérequis',
      'llm auto-hébergé équipe',
    ],
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quels ports et points d\'accès ne doivent jamais être exposés ?',
        anchor: '#security',
      },
      {
        label: 'De quels composants un déploiement d\'équipe partagé a-t-il besoin ?',
        anchor: '#architecture',
      },
      {
        label: 'Comment ajouter l\'authentification et l\'accès par utilisateur ?',
        anchor: '#auth',
      },
      {
        label: 'Comment démarrer un moteur qui n\'écoute que sur localhost ?',
        anchor: '#launch',
      },
      {
        label: 'Comment placer nginx devant pour TLS et une liste d\'autorisation des points d\'accès ?',
        anchor: '#proxy',
      },
      {
        label: 'Comment fonctionnent le partage de GPU et la concurrence ?',
        anchor: '#concurrency',
      },
      {
        label: 'Comment dimensionner le matériel pour une équipe ?',
        anchor: '#sizing',
      },
      {
        label: 'Comment suivre l\'usage et imputer les coûts ?',
        anchor: '#metering',
      },
      {
        label: 'Que change l\'auto-hébergement pour la confidentialité et le RGPD ?',
        anchor: '#privacy',
      },
      {
        label: 'Comment exploiter et mettre à jour le serveur ?',
        anchor: '#operations',
      },
      {
        label: 'Erreurs de configuration courantes',
        anchor: '#mistakes',
      },
      {
        label: 'Questions fréquentes',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un serveur LLM local partagé par une équipe devrait n\'écouter que sur localhost ou sur un réseau privé, une passerelle avec authentification étant l\'unique point d\'entrée accessible.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez le moteur d\'IA comme une machine équipée d\'un GPU dans une arrière-salle. Il n\'a pas d\'accueil, alors vous en ajoutez un : une passerelle qui vérifie qui demande, un pare-feu qui tient les autres à l\'écart et un tableau qui montre combien chaque personne consomme.',
          },
        ],
        items: [
          '**N\'exposez jamais le port du moteur.** Ollama (11434), vLLM et llama-server doivent écouter sur `127.0.0.1` ou sur une interface privée ; seul le port du proxy (443) est accessible.',
          '**Ollama :** la FAQ ne documente aucune authentification intégrée, et Ollama écoute par défaut sur `127.0.0.1:11434`. Placez devant lui une passerelle comme Open WebUI ou LiteLLM.',
          '**vLLM :** `--api-key` ne protège que les chemins `/v1`, `/v2`, `/inference` et `/cohere` ; `/invocations`, `/pooling`, `/score`, `/tokenize` et `/metrics` restent ouverts (guide de sécurité de vLLM).',
          '**llama-server :** `--api-key` accepte plusieurs clés, mais `/health` est public.',
          '**Comptes par personne :** Open WebUI (rôles, groupes, authentification unique OIDC). **Clés API et budgets par personne :** proxy LiteLLM (nécessite PostgreSQL).',
          '**La concurrence est une question de mémoire :** dans Ollama, les requêtes parallèles multiplient la mémoire du contexte par le nombre de requêtes parallèles.',
          '**Dimensionnez selon les générations simultanées, pas selon l\'effectif,** et mesurez avec vos propres prompts. Aucun chiffre d\'utilisateurs par GPU n\'est publié ici.',
          '**Confidentialité :** l\'auto-hébergement change qui exécute le modèle, pas le fait que les journaux et l\'historique des conversations contiennent des données personnelles. Ceci n\'est pas un conseil juridique.',
        ],
      },
      security: {
        id: 'security',
        title: 'Quels ports et points d\'accès ne doivent jamais être exposés ?',
        content: [
          '**Règle 1 : rien de ce qui parle au GPU n\'est accessible depuis l\'extérieur de votre réseau de confiance.** Gardez les ports d\'Ollama, de vLLM et de llama-server liés à `127.0.0.1` ou à une interface privée et n\'ouvrez que le port du proxy dans le pare-feu.',
          '**Ollama :** écoute par défaut sur `127.0.0.1:11434`, et `OLLAMA_HOST` modifie l\'adresse d\'écoute ([FAQ Ollama](https://docs.ollama.com/faq)). La FAQ montre comment l\'exposer derrière un proxy comme nginx, mais ne documente aucune option de clé API ni de connexion : considérez donc tout port Ollama accessible comme ouvert à quiconque peut s\'y connecter. `OLLAMA_HOST=0.0.0.0` publie l\'API sur toutes les interfaces de l\'hôte.',
          '**vLLM :** `--api-key` (ou `VLLM_API_KEY`) n\'authentifie que les chemins sous `/v1`, `/v2`, `/inference` et `/cohere`. Selon le [guide de sécurité de vLLM](https://docs.vllm.ai/en/latest/usage/security/), `/invocations`, `/pooling`, `/classify`, `/score`, `/rerank`, `/tokenize`, `/detokenize` et `/metrics` n\'exigent aucune clé, et `/invocations` offre la même inférence que `/v1`. Le guide recommande un reverse proxy qui n\'autorise que les points d\'accès utiles à vos utilisateurs.',
          '**llama-server :** écoute par défaut sur `127.0.0.1` ; `--api-key` accepte une liste de clés séparées par des virgules et `--api-key-file` lit les clés dans un fichier ; `/health` est public ([README du serveur llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Open WebUI :** le premier compte créé sur une instance neuve devient automatiquement administrateur ; créez-le donc vous-même avant que l\'instance ne soit accessible. Les nouvelles inscriptions reçoivent le rôle défini par `DEFAULT_USER_ROLE` ; la documentation indique `pending` comme valeur par défaut ([rôles Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles)).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Chaque port publié élargit la surface d\'attaque. Après la configuration, vérifiez depuis une machine extérieure à votre réseau que seul le port 443 répond. Selon le guide de sécurité de vLLM, les ports d\'inférence distribuée (torch.distributed, transfert du cache KV) ne doivent être accessibles que depuis des hôtes de confiance.',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'De quels composants un déploiement d\'équipe partagé a-t-il besoin ?',
        content: [
          '**Quatre couches, chacune remplaçable :** le moteur d\'inférence sur l\'hôte GPU, une passerelle ou un reverse proxy qui authentifie, une interface de chat facultative pour les collègues non techniques, et les métriques et journaux. Les versions et dates de publication proviennent de la page GitHub Releases de chaque projet.',
          '**Ollama** (v0.40.22, 5 déc. 2026) convient à une gestion simple des modèles pour quelques utilisateurs simultanés. **llama-server** (build llama.cpp b13171, 11 déc. 2026) convient à un modèle GGUF avec contrôle explicite des slots et son propre `--api-key`. **vLLM** (0.35.0, 8 déc. 2026) cite le service à haut débit comme fonctionnalité dans son README.',
          '**Mise en garde multi-locataires :** vLLM n\'isole pas les locataires qui partagent un même processus serveur ; les requêtes sont ordonnancées ensemble et partagent les caches ([guide de sécurité de vLLM](https://docs.vllm.ai/en/latest/usage/security/)). Si les équipes doivent être séparées, exécutez une instance par équipe derrière une passerelle.',
        ],
        columns: [
          'Outil',
          'Adresse d\'écoute par défaut',
          'Authentification intégrée',
          'Réglage utile en équipe',
        ],
        rows: [
          {
            Outil: 'Ollama v0.40.22 (5 déc. 2026)',
            'Adresse d\'écoute par défaut': '127.0.0.1:11434',
            'Authentification intégrée': 'Non documentée dans la FAQ',
            'Réglage utile en équipe': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            Outil: 'llama-server (b13171, 11 déc. 2026)',
            'Adresse d\'écoute par défaut': '127.0.0.1',
            'Authentification intégrée': '--api-key (/health reste public)',
            'Réglage utile en équipe': '--parallel (slots)',
          },
          {
            Outil: 'vLLM 0.35.0 (8 déc. 2026)',
            'Adresse d\'écoute par défaut': 'Définie par --host',
            'Authentification intégrée': '--api-key, chemins /v1 seulement',
            'Réglage utile en équipe': 'Une instance par locataire',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: 'Comment ajouter l\'authentification et l\'accès par utilisateur ?',
        content: [
          '**Option A : Open WebUI devant n\'importe quel moteur (comptes par personne).** Open WebUI v0.14.0 (7 déc. 2026) propose les rôles système `admin`, `user` et `pending`, des groupes avec permissions, LDAP et l\'authentification unique OAuth/OIDC avec un seul fournisseur OIDC à la fois ([documentation SSO](https://docs.openwebui.com/features/authentication-access/auth/sso)). Il atteint Ollama via `OLLAMA_BASE_URL`. Par défaut, il stocke ses données dans SQLite ; la documentation juge cela acceptable pour une seule réplique sur un SSD local, tandis que plusieurs répliques exigent PostgreSQL, Redis et un stockage de fichiers partagé ([documentation de mise à l\'échelle](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Option B : proxy LiteLLM (clés API et budgets par personne).** LiteLLM v1.113.2 (11 déc. 2026) émet des clés virtuelles via `/key/generate` et suit les dépenses par clé, utilisateur et équipe. Il exige une base PostgreSQL et une clé maître commençant par `sk-` ([clés virtuelles](https://docs.litellm.ai/docs/proxy/virtual_keys), [guide de production](https://docs.litellm.ai/docs/proxy/prod)). Le code hors du répertoire `enterprise/` est sous licence MIT ; ce répertoire a sa propre licence ([LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)).',
          '**Option C : un `--api-key` partagé plus un proxy (installation minimale).** vLLM et llama-server documentent des clés API, pas des comptes utilisateurs, des groupes ni l\'authentification unique. Une clé n\'identifie une personne que si vous émettez une clé par personne et journalisez quelle clé a envoyé chaque requête.',
          '**Vérification de la licence d\'Open WebUI :** il est distribué sous sa propre licence. La clause 4 interdit de modifier, supprimer ou remplacer la marque « Open WebUI », sauf si le déploiement compte au plus 50 utilisateurs finaux sur toute période glissante de 30 jours, si vous avez une autorisation écrite ou si vous détenez une licence entreprise ([LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)). Lisez-la avant toute personnalisation de marque. Ceci n\'est pas un conseil juridique.',
        ],
      },
      launch: {
        id: 'launch',
        title: 'Comment démarrer un moteur qui n\'écoute que sur localhost ?',
        content: [
          '**Exemple avec vLLM.** Les commandes démarrent le serveur sur localhost avec une clé API, attendent qu\'il soit prêt, puis montrent qu\'une requête sans clé est refusée et que `/metrics` n\'est pas protégé par la clé. Avant l\'exécution, définissez `MODEL_ID` sur l\'identifiant d\'un vrai modèle qui tient dans la mémoire de votre GPU.',
          '**Ollama et llama-server :** conservez l\'adresse d\'écoute par défaut et faites tourner la passerelle (Open WebUI ou LiteLLM) sur le même hôte, ou laissez-la joindre le moteur par un réseau privé. Si le moteur tourne sur un hôte GPU distinct, liez-le à l\'adresse privée de cet hôte et n\'autorisez dans le pare-feu que l\'IP de la passerelle.',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: 'Comment placer nginx devant pour TLS et une liste d\'autorisation des points d\'accès ?',
        content: [
          '**Objectif :** TLS, une limite de débit et une liste d\'autorisation qui ne transmet que `/v1/`, le chemin couvert par `--api-key` de vLLM. Tout le reste renvoie 404. Désactiver `proxy_buffering` transmet les jetons diffusés dès leur arrivée ([module proxy de nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). nginx 1.31.11 a été publié le 9 déc. 2026.',
          'Le fichier ci-dessous est un modèle : remplacez le nom du serveur et les chemins des certificats, puis ajustez la limite de débit et le délai d\'attente à votre propre charge. Prometheus doit interroger `/metrics` directement sur `127.0.0.1:8000` ou sur une adresse privée, jamais via ce serveur public.',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'Comment fonctionnent le partage de GPU et la concurrence ?',
        content: [
          '**Ollama :** `OLLAMA_NUM_PARALLEL` fixe le nombre de requêtes parallèles par modèle chargé ; selon la FAQ, les backends autres que MLX sur Metal utilisent 1 par défaut. Les requêtes parallèles augmentent la taille du contexte du nombre de requêtes parallèles : un contexte de 2K avec 4 requêtes parallèles devient 8K et exige plus de mémoire. `OLLAMA_MAX_QUEUE` (512 par défaut) limite les requêtes en file d\'attente, au-delà Ollama répond 503. `OLLAMA_MAX_LOADED_MODELS` vaut par défaut 3 fois le nombre de GPU ([FAQ Ollama](https://docs.ollama.com/faq)).',
          '**Plusieurs GPU :** Ollama charge un modèle sur un seul GPU s\'il y tient, sinon il le répartit sur tous les GPU. Son contexte par défaut est de 4k sous 24 GiB de VRAM, 32k de 24 à 48 GiB et 256k à partir de 48 GiB ; la documentation conseille au moins 64000 jetons pour les agents et les outils de code ([longueur de contexte](https://docs.ollama.com/context-length)).',
          '**llama-server :** `--parallel` fixe le nombre de slots (par défaut : automatique) et le traitement par lots continu est activé par défaut ([README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Un modèle par charge de travail :** lorsque deux modèles ne tiennent pas ensemble en mémoire, Ollama met les requêtes en file d\'attente jusqu\'à ce que le second modèle puisse se charger. Pour des charges mixtes, donnez à chaque charge lourde son propre GPU ou sa propre instance.',
        ],
      },
      sizing: {
        id: 'sizing',
        title: 'Comment dimensionner le matériel pour une équipe ?',
        content: [
          '**Étape 1 : comptez les générations simultanées, pas les personnes.** Dix collègues envoient rarement dix prompts dans la même seconde. Journalisez l\'usage réel pendant une semaine (voir le suivi plus bas) avant d\'acheter.',
          '**Étape 2 : la mémoire correspond aux poids plus au cache de contexte de chaque requête parallèle.** Chargez votre modèle candidat et lisez `ollama ps` : il indique la taille, la répartition CPU/GPU et le contexte utilisé ; l\'objectif est 100% GPU. Voir [la VRAM nécessaire à un LLM local](/fr/local-llms/how-much-vram-local-llm).',
          '**Étape 3 : mesurez avec vos propres prompts.** Rejouez un échantillon de prompts réels à concurrence croissante et relevez le délai avant le premier jeton, les jetons par seconde par flux et les 5% de requêtes les plus lentes. Choisissez la plus petite configuration qui respecte votre objectif de latence à votre pic mesuré. PromptQuorum ne publie aucun chiffre d\'utilisateurs par GPU, car il dépend du modèle, de la quantification, de la longueur de contexte, du GPU et du mélange de prompts.',
          '**Étape 4 : coût.** Coût mensuel = prix du matériel divisé par les mois d\'utilisation + puissance moyenne en kW × heures × votre prix du kWh + temps d\'administration. Comparez-le à vos volumes de jetons mesurés, au tarif actuel de votre fournisseur cloud. Utilisez des devis actuels ; les prix changent.',
          '**Étape 5 : redondance.** Un seul hôte GPU est un point de défaillance unique. Ajoutez une seconde instance derrière le proxy (un bloc `upstream` nginx) lorsque le coût d\'une panne justifie le matériel.',
        ],
      },
      metering: {
        id: 'metering',
        title: 'Comment suivre l\'usage et imputer les coûts ?',
        content: [
          '**D\'où viennent les chiffres :** vLLM expose des métriques Prometheus sur `/metrics`, que son guide de sécurité classe parmi les points non authentifiés ; interrogez-le donc uniquement depuis le réseau interne. llama-server ne fournit des métriques que s\'il est lancé avec `--metrics`. LiteLLM enregistre les dépenses par clé, utilisateur et équipe. Prometheus v3.17.0 (11 déc. 2026) les collecte et Grafana v13.4.0 (8 déc. 2026) les affiche.',
          '**Showback ou chargeback :** le showback rapporte l\'usage par personne ou par service sans facturer ; le chargeback le facture. Fixez la règle avant de construire des rapports.',
          '**Sur quoi déclencher des alertes :** longueur de la file, erreurs de requêtes, délai avant le premier jeton et mémoire GPU. Les seuils découlent de vos propres mesures de l\'étape de dimensionnement.',
          '**Gardez des journaux légers :** des compteurs par clé suffisent pour l\'imputation des coûts ; journaliser les prompts complets est une décision distincte, aux conséquences pour la vie privée (section suivante).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Que change l\'auto-hébergement pour la confidentialité et le RGPD ?',
        content: [
          '**Mécanisme :** avec un moteur auto-hébergé, les prompts circulent des appareils de vos collègues vers votre propre serveur sur votre réseau, et non vers un fournisseur d\'IA dans le cloud. La question de savoir si des données échappent à votre contrôle dépend toujours de chaque autre composant que vous activez : options de modèles cloud, recherche web ou plug-ins d\'outils dans l\'interface de chat, téléchargements de modèles, et lieu de stockage des journaux et des sauvegardes.',
          '**Ollama :** les fonctions cloud peuvent être désactivées avec `OLLAMA_NO_CLOUD=1` ou `disable_ollama_cloud` dans `server.json` ([FAQ Ollama](https://docs.ollama.com/faq)). Vérifiez les réglages équivalents de chaque autre outil que vous ajoutez.',
          '**Données personnelles dans votre propre système :** l\'historique des conversations, les journaux de prompts et les relevés d\'usage peuvent contenir des données personnelles. Il faut généralement décider qui peut les lire (Open WebUI propose un réglage qui empêche les administrateurs d\'ouvrir les conversations des autres utilisateurs), combien de temps ils sont conservés, où ils sont sauvegardés et comment une demande de suppression est traitée.',
          '**Droit :** l\'auto-hébergement change qui exploite le traitement ; il ne détermine pas à lui seul si le droit de la protection des données, comme le RGPD de l\'UE, est respecté. Les règles sur les données des salariés, l\'implication des représentants du personnel et les contrats de sous-traitance dépendent de votre pays et de votre entreprise.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Cette section donne des informations générales et ne constitue pas un conseil juridique. Consultez votre délégué à la protection des données ou un avocat avant de traiter des données personnelles.',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: 'Comment exploiter et mettre à jour le serveur ?',
        content: [
          '**Figez les versions et mettez à jour délibérément.** Les projets cités ici publient souvent de nouvelles versions (voir les dates de publication ci-dessus). Figez les tags d\'images de conteneurs, lisez les notes de version et testez une mise à niveau sur une copie avant qu\'elle n\'atteigne vos collègues.',
          '**Sauvegardez ce que vous ne pouvez pas retélécharger.** Les poids des modèles se retéléchargent ; conservez des copies de votre configuration, de la base de la passerelle (PostgreSQL pour LiteLLM ; fichier SQLite ou PostgreSQL pour Open WebUI) et de la configuration de votre proxy. La documentation d\'Open WebUI déconseille SQLite sur un stockage réseau ([documentation de mise à l\'échelle](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Changer de modèle :** chargez le nouveau modèle sur une seconde instance, testez-le, puis changez l\'amont du proxy. Ne supposez pas qu\'un serveur en marche peut échanger des modèles sans interruption, sauf si sa documentation l\'indique.',
          '**Kubernetes est facultatif.** Docker Compose sur un hôte suffit pour démarrer. Le guide de production de LiteLLM décrit un worker par pod si vous utilisez Kubernetes ([guide de production](https://docs.litellm.ai/docs/proxy/prod)).',
          '**Ne publiez pas les points de santé.** Le `/health` de llama-server est public par conception ; gardez-le dans le réseau interne et faites répondre 404 au proxy.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Erreurs de configuration courantes',
        items: [
          'Définir `OLLAMA_HOST=0.0.0.0` sur un hôte à adresse IP publique, ce qui publie une API sans connexion.',
          'Se fier uniquement à `--api-key` de vLLM alors que `/invocations`, `/pooling`, `/tokenize` et `/metrics` restent accessibles.',
          'Laisser le premier compte Open WebUI non réclamé, de sorte que le premier visiteur devienne administrateur.',
          'Dimensionner selon l\'effectif plutôt que selon les générations simultanées, puis augmenter `OLLAMA_NUM_PARALLEL` jusqu\'à ce que le contexte ne tienne plus en VRAM.',
          'Une seule clé API partagée par tous, sans journal des requêtes : personne ne peut être distingué ni révoqué.',
          'Journaliser les prompts complets sans durée de conservation, en oubliant que les journaux contiennent des données personnelles.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ollama dispose-t-il d\'une authentification intégrée ?',
            a: 'La FAQ d\'Ollama documente la liaison à 127.0.0.1:11434 et l\'exposition via un proxy, mais aucune option de clé API ni de connexion. Gardez le port fermé au réseau et placez devant lui Open WebUI, LiteLLM ou un reverse proxy authentifiant ([FAQ Ollama](https://docs.ollama.com/faq)).',
          },
          {
            q: 'L\'option --api-key de vLLM protège-t-elle tous les points d\'accès ?',
            a: 'Non. Selon le guide de sécurité de vLLM, la clé ne couvre que les chemins sous /v1, /v2, /inference et /cohere. /invocations, /pooling, /classify, /score, /rerank, /tokenize, /detokenize et /metrics n\'exigent aucune clé. Utilisez un reverse proxy qui ne transmet que les points d\'accès utiles à vos utilisateurs ([guide de sécurité de vLLM](https://docs.vllm.ai/en/latest/usage/security/)).',
          },
          {
            q: 'Combien d\'utilisateurs un GPU peut-il servir ?',
            a: 'Il n\'existe pas de chiffre fixe. Cela dépend du modèle, de la quantification, de la longueur de contexte, de la mémoire du GPU et du nombre de personnes qui génèrent au même moment. Mesurez vos propres prompts à concurrence croissante et choisissez la plus petite configuration qui respecte votre objectif de latence.',
          },
          {
            q: 'Une équipe doit-elle utiliser Ollama, llama-server ou vLLM ?',
            a: 'Ollama est le plus simple à gérer pour quelques utilisateurs simultanés. llama-server offre un contrôle explicite des slots et son propre --api-key pour un modèle GGUF. vLLM cite le service à haut débit comme fonctionnalité, mais son --api-key laisse plusieurs points d\'accès ouverts : il faut donc un proxy devant lui. Les trois doivent écouter sur localhost ou sur un réseau privé.',
          },
          {
            q: 'Une entreprise peut-elle utiliser Open WebUI ?',
            a: 'Open WebUI utilise sa propre licence. La clause 4 interdit de modifier ou de supprimer la marque « Open WebUI », sauf si le déploiement compte au plus 50 utilisateurs finaux sur toute période glissante de 30 jours, si vous avez une autorisation écrite ou une licence entreprise. Lisez la [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) et demandez conseil à un juriste en cas de doute.',
          },
          {
            q: 'Comment suivre l\'usage par personne ?',
            a: 'Utilisez le proxy LiteLLM avec une clé virtuelle par personne ou par équipe ; il suit les dépenses par clé, utilisateur et équipe et nécessite PostgreSQL ([clés virtuelles](https://docs.litellm.ai/docs/proxy/virtual_keys)). Sans passerelle, vLLM et llama-server exportent des métriques au niveau du serveur, pas l\'usage par personne.',
          },
          {
            q: 'Faut-il Kubernetes pour un serveur d\'équipe ?',
            a: 'Non. Un seul hôte GPU avec Docker Compose, un reverse proxy et une passerelle suffit pour démarrer. Envisagez Kubernetes uniquement si vous avez besoin de plusieurs hôtes et de déploiements automatisés.',
          },
          {
            q: 'Un serveur LLM local d\'équipe est-il conforme au RGPD ?',
            a: 'L\'auto-hébergement change qui exploite le traitement, mais la conformité dépend de votre configuration, de vos journaux, de la conservation, des contrats et de la base légale. Elle n\'est pas automatique. Ce sont des informations générales, pas un conseil juridique ; consultez votre délégué à la protection des données ou un avocat.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Les meilleures interfaces pour LLM locaux](/fr/local-llms/best-local-llm-frontends) — Interfaces de chat à placer devant un moteur',
          '[La VRAM nécessaire à un LLM local](/fr/local-llms/how-much-vram-local-llm) — Dimensionnement mémoire des modèles et du contexte',
          '[LLM local privé pour données sensibles](/fr/local-llms/private-local-llm-sensitive-data) — Traitement des données lorsque les prompts sont sensibles',
          '[Conformité en entreprise avec les LLM locaux](/fr/local-llms/enterprise-compliance-local-llms) — Aspects réglementaires pour les déploiements en entreprise',
          '[Passer les LLM locaux à l\'échelle en entreprise](/fr/local-llms/scaling-local-llms-enterprise) — Redondance et déploiements multi-hôtes',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[FAQ Ollama](https://docs.ollama.com/faq) — adresse d\'écoute, proxy, réglages de concurrence, fonctions cloud',
          '[Longueur de contexte Ollama](https://docs.ollama.com/context-length) — contexte par défaut selon la VRAM',
          '[Guide de sécurité de vLLM](https://docs.vllm.ai/en/latest/usage/security/) — limites de la clé API, reverse proxy, remarque multi-locataires',
          '[README du serveur llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key, --parallel, --metrics, /health',
          '[Rôles Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles) — premier compte, rôle par défaut',
          '[Documentation SSO d\'Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC, OAuth, en-tête de confiance',
          '[Guide de mise à l\'échelle d\'Open WebUI](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite, PostgreSQL, Redis, stockage partagé',
          '[LICENSE d\'Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE) — clause de marque',
          '[Clés virtuelles LiteLLM](https://docs.litellm.ai/docs/proxy/virtual_keys) — clés, suivi des dépenses, exigence PostgreSQL',
          '[Guide de production LiteLLM](https://docs.litellm.ai/docs/proxy/prod) — clé maître, PostgreSQL, Redis, workers',
          '[LICENSE de LiteLLM](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT et répertoire enterprise',
          '[Module proxy de nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering et délais d\'attente',
          '[Versions d\'Ollama](https://github.com/ollama/ollama/releases) — v0.40.22, 5 déc. 2026',
          '[Versions de vLLM](https://github.com/vllm-project/vllm/releases) — 0.35.0, 8 déc. 2026',
          '[Versions de llama.cpp](https://github.com/ggml-org/llama.cpp/releases) — b13171, 11 déc. 2026',
          '[Versions d\'Open WebUI](https://github.com/open-webui/open-webui/releases) — v0.14.0, 7 déc. 2026',
          '[Versions de LiteLLM](https://github.com/BerriAI/litellm/releases) — v1.113.2, 11 déc. 2026',
          '[Versions de nginx](https://github.com/nginx/nginx/releases) — 1.31.11, 9 déc. 2026',
          '[Versions de Prometheus](https://github.com/prometheus/prometheus/releases) — v3.17.0, 11 déc. 2026',
          '[Versions de Grafana](https://github.com/grafana/grafana/releases) — v13.4.0, 8 déc. 2026',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: 'チーム向けローカルLLMサーバー：共有セットアップ、アクセス制御、セキュリティ',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-ja.webp',
    seoTitle: 'チーム向けローカルLLMサーバー：構築・認証・安全対策',
    intro: '**チームで共有するLLMサーバーには、localhostまたはプライベートネットワークだけで待ち受けるエンジン、すべてのリクエストを認証するゲートウェイ、他に何も開けないファイアウォールが必要です。** OllamaのFAQには組み込みの認証機能の記載がなく、vLLMの`--api-key`は一部のエンドポイントしか対象にしません。そのため、セキュリティ層は自分で用意する必要があります。このガイドでは、あらゆる規模のチーム向けに、アクセス、リバースプロキシ、GPU共有、規模の見積もり、プライバシーを扱います。',
    metaDescription: 'ローカルLLMサーバーをチームで共有する方法。Ollama、vLLM、llama-server、Open WebUI、LiteLLM、リバースプロキシ、APIキー、GPUの規模決めを解説します。',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**チームで共有するLLMサーバーには、localhostまたはプライベートネットワークだけで待ち受けるエンジン、すべてのリクエストを認証するゲートウェイ、他に何も開けないファイアウォールが必要です。** OllamaのFAQには組み込みの認証機能の記載がなく、vLLMの`--api-key`は一部のエンドポイントしか対象にしません。',
    audience: '同僚向けに共有ローカルLLMサーバーを運用するエンジニアおよびIT担当者',
    readTime: '11分で読める',
    educationalLevel: 'Advanced',
    primaryTerm: 'チーム導入',
    targetKeywords: [
      'チーム ローカルllm サーバー',
      'llm サーバー 中小企業',
      'ローカルllm サーバー 構築',
      'llm サーバー 要件',
      '社内 llm 構築',
    ],
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: '公開してはいけないポートとエンドポイントは何ですか？',
        anchor: '#security',
      },
      {
        label: 'チーム共有構成にはどのコンポーネントが必要ですか？',
        anchor: '#architecture',
      },
      {
        label: '認証と個人別のアクセス制御はどう追加しますか？',
        anchor: '#auth',
      },
      {
        label: 'localhostだけで待ち受けるエンジンはどう起動しますか？',
        anchor: '#launch',
      },
      {
        label: 'TLSとエンドポイント許可リストのためにnginxをどう前段に置きますか？',
        anchor: '#proxy',
      },
      {
        label: 'GPU共有と同時実行はどのように動作しますか？',
        anchor: '#concurrency',
      },
      {
        label: 'チーム向けのハードウェアの規模はどう決めますか？',
        anchor: '#sizing',
      },
      {
        label: '利用状況の追跡とコストの配分はどう行いますか？',
        anchor: '#metering',
      },
      {
        label: 'セルフホストはプライバシーと個人情報保護法にどう影響しますか？',
        anchor: '#privacy',
      },
      {
        label: 'サーバーの運用と更新はどう行いますか？',
        anchor: '#operations',
      },
      {
        label: 'よくある設定ミス',
        anchor: '#mistakes',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'チーム共有のローカルLLMサーバーは、localhostまたはプライベートネットワークだけで待ち受け、認証付きのゲートウェイを唯一の到達可能な入口にする構成が基本です。',
          },
          {
            type: 'plain-terms',
            text: 'AIエンジンは、奥の部屋にあるGPUを積んだ機械のようなものです。受付がないので、自分で用意します。誰が依頼しているかを確認するゲートウェイ、他の人を入れないファイアウォール、各自の利用量を示す表示です。',
          },
        ],
        items: [
          '**エンジンのポートは公開しないでください。** Ollama（11434）、vLLM、llama-serverは`127.0.0.1`またはプライベートインターフェースで待ち受け、到達可能にするのはプロキシのポート（443）だけにします。',
          '**Ollama：** FAQには組み込み認証の記載がなく、既定では`127.0.0.1:11434`で待ち受けます。前段にOpen WebUIやLiteLLMなどのゲートウェイを置いてください。',
          '**vLLM：** `--api-key`が保護するのは`/v1`、`/v2`、`/inference`、`/cohere`のパスだけです。`/invocations`、`/pooling`、`/score`、`/tokenize`、`/metrics`は開いたままです（vLLMセキュリティガイド）。',
          '**llama-server：** `--api-key`は複数のキーを受け付けますが、`/health`は公開されています。',
          '**個人ごとのアカウント：** Open WebUI（ロール、グループ、OIDCシングルサインオン）。**個人ごとのAPIキーと予算：** LiteLLMプロキシ（PostgreSQLが必要）。',
          '**同時実行はメモリの問題です。** Ollamaでは、並列リクエストによりコンテキスト用メモリが並列リクエスト数の分だけ増えます。',
          '**人数ではなく同時生成数で規模を決め、** 自分たちのプロンプトで測定してください。ここではGPUあたりの利用者数は示しません。',
          '**プライバシー：** セルフホストで変わるのはモデルを動かす主体であり、ログやチャット履歴に個人データが含まれるかどうかは変わりません。これは法的助言ではありません。',
        ],
      },
      security: {
        id: 'security',
        title: '公開してはいけないポートとエンドポイントは何ですか？',
        content: [
          '**ルール1：GPUと通信するものは、信頼できるネットワークの外から到達できないようにします。** Ollama、vLLM、llama-serverのポートは`127.0.0.1`またはプライベートインターフェースにバインドし、ファイアウォールで開けるのはプロキシのポートだけにします。',
          '**Ollama：** 既定では`127.0.0.1:11434`にバインドし、`OLLAMA_HOST`でバインド先を変更できます（[Ollama FAQ](https://docs.ollama.com/faq)）。FAQにはnginxなどのプロキシ経由で公開する方法が載っていますが、APIキーやログインの設定は記載されていません。そのため、到達可能なOllamaのポートは、接続できる誰にでも開かれていると考えてください。`OLLAMA_HOST=0.0.0.0`にすると、ホストのすべてのインターフェースでAPIが公開されます。',
          '**vLLM：** `--api-key`（または`VLLM_API_KEY`）が認証するのは、`/v1`、`/v2`、`/inference`、`/cohere`配下のパスだけです。[vLLMセキュリティガイド](https://docs.vllm.ai/en/latest/usage/security/)によると、`/invocations`、`/pooling`、`/classify`、`/score`、`/rerank`、`/tokenize`、`/detokenize`、`/metrics`はキーなしで利用でき、`/invocations`は`/v1`と同じ推論を提供します。ガイドは、利用者に必要なエンドポイントだけを許可するリバースプロキシを推奨しています。',
          '**llama-server：** 既定では`127.0.0.1`で待ち受けます。`--api-key`はカンマ区切りのキーリストを受け付け、`--api-key-file`はファイルからキーを読み込みます。`/health`は公開です（[llama.cppサーバーREADME](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)）。',
          '**Open WebUI：** 新規インスタンスで最初に作成したアカウントは自動的に管理者になります。インスタンスに到達できるようになる前に、自分で作成してください。新規登録には`DEFAULT_USER_ROLE`のロールが付与され、ドキュメントでは既定値が`pending`とされています（[Open WebUIのロール](https://docs.openwebui.com/features/authentication-access/rbac/roles)）。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '公開したポートはすべて攻撃対象領域になります。セットアップ後、ネットワークの外のマシンから、応答するのがポート443だけであることを確認してください。vLLMセキュリティガイドによると、分散推論用のポート（torch.distributed、KVキャッシュ転送）は信頼できるホストからのみ到達できるようにする必要があります。',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'チーム共有構成にはどのコンポーネントが必要ですか？',
        content: [
          '**4つの層で、それぞれ入れ替え可能です。** GPUホスト上の推論エンジン、認証を行うゲートウェイまたはリバースプロキシ、技術者以外の同僚向けの任意のチャットフロントエンド、そしてメトリクスとログです。バージョンとリリース日は各プロジェクトのGitHub Releasesページによります。',
          '**Ollama**（v0.40.22、2026/12/05）は、少人数の同時利用でモデル管理を簡単にしたい場合に向きます。**llama-server**（llama.cppビルドb13171、2026/12/11）は、スロットを明示的に制御したい単一のGGUFモデルと、専用の`--api-key`に向きます。**vLLM**（0.35.0、2026/12/08）は、READMEで高スループットのサービングを特長として挙げています。',
          '**マルチテナントの注意：** vLLMは、1つのサーバープロセスを共有するテナント同士を分離しません。リクエストはまとめてスケジュールされ、キャッシュを共有します（[vLLMセキュリティガイド](https://docs.vllm.ai/en/latest/usage/security/)）。チームを分離する必要がある場合は、チームごとに1つのインスタンスをゲートウェイの後ろで動かしてください。',
        ],
        columns: [
          'ツール',
          '既定の待ち受けアドレス',
          '組み込み認証',
          'チーム向けの設定',
        ],
        rows: [
          {
            'ツール': 'Ollama v0.40.22 (2026/12/05)',
            '既定の待ち受けアドレス': '127.0.0.1:11434',
            '組み込み認証': 'FAQに記載なし',
            'チーム向けの設定': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            'ツール': 'llama-server (b13171, 2026/12/11)',
            '既定の待ち受けアドレス': '127.0.0.1',
            '組み込み認証': '--api-key（/healthは公開）',
            'チーム向けの設定': '--parallel（スロット）',
          },
          {
            'ツール': 'vLLM 0.35.0 (2026/12/08)',
            '既定の待ち受けアドレス': '--hostで指定',
            '組み込み認証': '--api-key、/v1パスのみ',
            'チーム向けの設定': 'テナントごとに1インスタンス',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: '認証と個人別のアクセス制御はどう追加しますか？',
        content: [
          '**選択肢A：任意のエンジンの前にOpen WebUIを置く（個人ごとのアカウント）。** Open WebUI v0.14.0（2026/12/07）には、システムロール`admin`、`user`、`pending`、権限付きグループ、LDAP、OAuth/OIDCシングルサインオン（OIDCプロバイダーは一度に1つ）があります（[SSOドキュメント](https://docs.openwebui.com/features/authentication-access/auth/sso)）。Ollamaには`OLLAMA_BASE_URL`で接続します。既定ではデータをSQLiteに保存します。ドキュメントでは、ローカルSSD上の単一レプリカなら問題ないとされており、複数レプリカにはPostgreSQL、Redis、共有ファイルストレージが必要です（[スケーリングのドキュメント](https://docs.openwebui.com/getting-started/advanced-topics/scaling)）。',
          '**選択肢B：LiteLLMプロキシ（個人ごとのAPIキーと予算）。** LiteLLM v1.113.2（2026/12/11）は`/key/generate`で仮想キーを発行し、キー、ユーザー、チームごとに支出を記録します。PostgreSQLデータベースと、`sk-`で始まるマスターキーが必要です（[仮想キー](https://docs.litellm.ai/docs/proxy/virtual_keys)、[本番運用ガイド](https://docs.litellm.ai/docs/proxy/prod)）。`enterprise/`ディレクトリ以外のコードはMITライセンスで、そのディレクトリには別のライセンスがあります（[LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)）。',
          '**選択肢C：共有の`--api-key`とプロキシ（最小構成）。** vLLMとllama-serverがドキュメントで示しているのはAPIキーであり、ユーザーアカウント、グループ、シングルサインオンではありません。キーが個人を特定できるのは、1人に1つのキーを発行し、どのキーがどのリクエストを送ったかを記録している場合だけです。',
          '**Open WebUIのライセンス確認：** 独自のライセンスで提供されています。第4条は、「Open WebUI」のブランド表示の変更、削除、置き換えを禁じています。ただし、直近の任意の30日間でエンドユーザーが50人以内の導入、書面による許可を得た場合、またはエンタープライズライセンスを保有している場合は除きます（[LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)）。ブランドを差し替える前に必ずお読みください。これは法的助言ではありません。',
        ],
      },
      launch: {
        id: 'launch',
        title: 'localhostだけで待ち受けるエンジンはどう起動しますか？',
        content: [
          '**vLLMでの例です。** コマンドは、APIキーを付けてlocalhostでサーバーを起動し、準備ができるまで待ち、その後でキーなしのリクエストが拒否されること、そして`/metrics`がキーで保護されていないことを示します。実行前に、`MODEL_ID`をGPUメモリに収まる実在のモデルIDに設定してください。',
          '**Ollamaとllama-server：** 既定のバインドアドレスのままにし、ゲートウェイ（Open WebUIまたはLiteLLM）を同じホストで動かすか、プライベートネットワーク経由でエンジンに接続させます。エンジンが別のGPUホストにある場合は、そのホストのプライベートアドレスにバインドし、ファイアウォールではゲートウェイのIPだけを許可します。',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: 'TLSとエンドポイント許可リストのためにnginxをどう前段に置きますか？',
        content: [
          '**目的：** TLS、レート制限、そしてvLLMの`--api-key`が対象とするパス`/v1/`だけを転送する許可リストです。それ以外は404を返します。`proxy_buffering`をオフにすると、ストリーミングされるトークンは届いた時点で転送されます（[nginx proxyモジュール](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)）。nginx 1.31.11は2026/12/09にリリースされました。',
          '以下のファイルはテンプレートです。サーバー名と証明書のパスを置き換え、レート制限とタイムアウトは自分たちの負荷に合わせて調整してください。Prometheusは、この公開サーバー経由ではなく、`127.0.0.1:8000`またはプライベートアドレスで直接`/metrics`を収集してください。',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'GPU共有と同時実行はどのように動作しますか？',
        content: [
          '**Ollama：** `OLLAMA_NUM_PARALLEL`は、ロード済みモデルごとの並列リクエスト数を決めます。FAQによると、Metal上のMLX以外のバックエンドの既定値は1です。並列リクエストはコンテキストサイズを並列リクエスト数の分だけ増やします。たとえば2Kのコンテキストで4並列なら8Kになり、より多くのメモリが必要です。`OLLAMA_MAX_QUEUE`（既定512）は待機リクエストの上限で、超えるとOllamaは503を返します。`OLLAMA_MAX_LOADED_MODELS`の既定値はGPU数の3倍です（[Ollama FAQ](https://docs.ollama.com/faq)）。',
          '**複数GPU：** Ollamaは、モデルが1つのGPUに収まればそのGPUにロードし、収まらなければ全GPUに分散します。既定のコンテキストは、VRAMが24 GiB未満なら4k、24〜48 GiBなら32k、48 GiB以上なら256kです。ドキュメントは、エージェントやコーディングツールには少なくとも64000トークンを勧めています（[コンテキスト長](https://docs.ollama.com/context-length)）。',
          '**llama-server：** `--parallel`はスロット数を設定し（既定は自動）、連続バッチ処理は既定で有効です（[README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)）。',
          '**ワークロードごとに1モデル：** 2つのモデルがメモリに同時に収まらない場合、Ollamaは2つ目のモデルをロードできるまでリクエストを待たせます。混在するワークロードでは、負荷の重いものごとに専用のGPUまたはインスタンスを割り当ててください。',
        ],
      },
      sizing: {
        id: 'sizing',
        title: 'チーム向けのハードウェアの規模はどう決めますか？',
        content: [
          '**手順1：人数ではなく同時生成数を数えます。** 同僚10人が同じ1秒に10件のプロンプトを送ることはまれです。購入する前に、1週間の実際の利用状況を記録してください（下の計測を参照）。',
          '**手順2：メモリは、重みに加えて並列リクエストごとのコンテキストキャッシュです。** 候補のモデルをロードして`ollama ps`を確認します。サイズ、CPU/GPUの配分、使用中のコンテキストが表示され、目標は100% GPUです。[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm)も参照してください。',
          '**手順3：自分たちのプロンプトで測定します。** 実際のプロンプトのサンプルを同時実行数を上げながら再生し、最初のトークンまでの時間、ストリームごとの毎秒トークン数、最も遅い5%のリクエストを記録します。測定したピーク時にレイテンシ目標を満たす最小の構成を選びます。PromptQuorumは、モデル、量子化、コンテキスト長、GPU、プロンプトの構成に左右されるため、GPUあたりの利用者数を公表していません。',
          '**手順4：コスト。** 月額コスト＝ハードウェア価格÷使用月数＋平均消費電力（kW）×時間×電気料金（1kWhあたり）＋運用の手間。計測したトークン数を、クラウド事業者の現行価格表に当てはめて比較してください。最新の見積もりを使ってください。価格は変わります。',
          '**手順5：冗長化。** GPUホストが1台だと単一障害点になります。停止のコストがハードウェアに見合う場合は、プロキシの後ろに2つ目のインスタンス（nginxの`upstream`ブロック）を追加してください。',
        ],
      },
      metering: {
        id: 'metering',
        title: '利用状況の追跡とコストの配分はどう行いますか？',
        content: [
          '**数値の入手元：** vLLMは`/metrics`でPrometheusメトリクスを公開しますが、セキュリティガイドでは認証なしのエンドポイントとされているため、内部ネットワークからのみ収集してください。llama-serverは`--metrics`付きで起動したときだけメトリクスを提供します。LiteLLMはキー、ユーザー、チームごとの支出を記録します。Prometheus v3.17.0（2026/12/11）が収集し、Grafana v13.4.0（2026/12/08）が可視化します。',
          '**ショーバックとチャージバック：** ショーバックは請求せずに個人や部門ごとの利用量を報告し、チャージバックは請求します。レポートを作る前に方針を決めてください。',
          '**アラートの対象：** キューの長さ、リクエストエラー、最初のトークンまでの時間、GPUメモリ。しきい値は、規模見積もりの手順での自分たちの測定値から決めます。',
          '**ログは最小限に：** コスト配分にはキーごとのカウントで足ります。プロンプト全文の記録は別の判断で、プライバシーに影響します（次のセクション）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'セルフホストはプライバシーと個人情報保護法にどう影響しますか？',
        content: [
          '**仕組み：** セルフホストのエンジンでは、プロンプトは同僚のデバイスからクラウドAI事業者ではなく、自社ネットワーク経由で自社サーバーに送られます。データが管理下を離れるかどうかは、有効にしたほかのすべてのコンポーネントによって決まります。クラウドモデルのオプション、チャットフロントエンドのウェブ検索やツールプラグイン、モデルのダウンロード、ログやバックアップの保管場所です。',
          '**Ollama：** クラウド機能は、`OLLAMA_NO_CLOUD=1`または`server.json`の`disable_ollama_cloud`でオフにできます（[Ollama FAQ](https://docs.ollama.com/faq)）。追加するほかのツールについても、同等の設定を確認してください。',
          '**自社システム内の個人データ：** チャット履歴、プロンプトログ、利用記録には個人データが含まれる場合があります。通常は、誰が閲覧できるか（Open WebUIには管理者が他のユーザーのチャットを開けないようにする設定があります）、保存期間、バックアップ先、削除要求への対応方法を決める必要があります。',
          '**法律：** セルフホストで変わるのは処理を運用する主体です。それだけで、日本の個人情報保護法（APPI）やEUのGDPRなどのデータ保護法を満たすかどうかが決まるわけではありません。従業員データの扱い、従業員代表の関与、委託契約は、国や会社によって異なります。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'このセクションは一般的な情報であり、法的助言ではありません。個人データを処理する前に、データ保護責任者または弁護士に相談してください。',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: 'サーバーの運用と更新はどう行いますか？',
        content: [
          '**バージョンを固定し、意図して更新します。** ここで挙げたプロジェクトは頻繁に新バージョンをリリースしています（上のリリース日を参照）。コンテナイメージのタグを固定し、リリースノートを読み、同僚に届く前にコピーでアップグレードをテストしてください。',
          '**再ダウンロードできないものをバックアップします。** モデルの重みは再取得できます。設定、ゲートウェイのデータベース（LiteLLMならPostgreSQL、Open WebUIならSQLiteファイルまたはPostgreSQL）、プロキシ設定のコピーを保管してください。Open WebUIのドキュメントは、ネットワークストレージ上のSQLiteを避けるよう警告しています（[スケーリングのドキュメント](https://docs.openwebui.com/getting-started/advanced-topics/scaling)）。',
          '**モデルの切り替え：** 新しいモデルを2つ目のインスタンスにロードしてテストし、その後プロキシのアップストリームを切り替えます。稼働中のサーバーがダウンタイムなしでモデルを入れ替えられるとは、ドキュメントに書かれていない限り想定しないでください。',
          '**Kubernetesは任意です。** 最初は1台のホストでのDocker Composeで十分です。LiteLLMの本番運用ガイドは、Kubernetesを使う場合はPodごとに1ワーカーとしています（[本番運用ガイド](https://docs.litellm.ai/docs/proxy/prod)）。',
          '**ヘルスチェック用エンドポイントを公開しないでください。** llama-serverの`/health`は仕様上公開です。内部ネットワークに留め、プロキシでは404を返してください。',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'よくある設定ミス',
        items: [
          'パブリックIPアドレスを持つホストで`OLLAMA_HOST=0.0.0.0`を設定し、ログインのないAPIを公開してしまう。',
          '`/invocations`、`/pooling`、`/tokenize`、`/metrics`に到達できる状態のまま、vLLMの`--api-key`だけに頼る。',
          'Open WebUIの最初のアカウントを作らずに放置し、最初の訪問者が管理者になってしまう。',
          '同時生成数ではなく人数で規模を決め、コンテキストがVRAMに収まらなくなるまで`OLLAMA_NUM_PARALLEL`を上げる。',
          '全員で共有する1つのAPIキーでリクエストログもなく、誰も区別できず、個別に無効化もできない。',
          '保存期間を決めずにプロンプト全文を記録し、ログが個人データであることを忘れる。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ollamaには組み込みの認証がありますか？',
            a: 'OllamaのFAQには、127.0.0.1:11434へのバインドとプロキシ経由の公開は記載されていますが、APIキーやログインの設定は記載されていません。ポートはネットワークに対して閉じたままにし、前段にOpen WebUI、LiteLLM、または認証付きリバースプロキシを置いてください（[Ollama FAQ](https://docs.ollama.com/faq)）。',
          },
          {
            q: 'vLLMの--api-keyはすべてのエンドポイントを保護しますか？',
            a: 'いいえ。vLLMセキュリティガイドによると、キーが対象とするのは/v1、/v2、/inference、/cohere配下のパスだけです。/invocations、/pooling、/classify、/score、/rerank、/tokenize、/detokenize、/metricsはキーなしで利用できます。利用者に必要なエンドポイントだけを転送するリバースプロキシを使ってください（[vLLMセキュリティガイド](https://docs.vllm.ai/en/latest/usage/security/)）。',
          },
          {
            q: '1台のGPUで何人まで対応できますか？',
            a: '決まった人数はありません。モデル、量子化、コンテキスト長、GPUメモリ、そして同時に生成する人数によって変わります。同時実行数を上げながら自分たちのプロンプトで測定し、レイテンシ目標を満たす最小の構成を選んでください。',
          },
          {
            q: 'チームはOllama、llama-server、vLLMのどれを使うべきですか？',
            a: 'Ollamaは、少人数の同時利用なら管理が最も簡単です。llama-serverは、単一のGGUFモデルでスロットを明示的に制御でき、専用の--api-keyがあります。vLLMは高スループットのサービングを特長として挙げていますが、--api-keyでは複数のエンドポイントが開いたままなので、前段にプロキシが必要です。3つとも、localhostまたはプライベートネットワークで待ち受けるようにしてください。',
          },
          {
            q: '企業はOpen WebUIを使えますか？',
            a: 'Open WebUIは独自のライセンスを採用しています。第4条は、直近の任意の30日間でエンドユーザーが50人以内の導入、書面による許可、またはエンタープライズライセンスがある場合を除き、「Open WebUI」のブランド表示の変更や削除を禁じています。[LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)を読み、不明な点は弁護士に確認してください。',
          },
          {
            q: '個人ごとの利用状況はどう追跡しますか？',
            a: '個人またはチームごとに1つの仮想キーを使うLiteLLMプロキシを利用してください。キー、ユーザー、チームごとの支出を記録し、PostgreSQLが必要です（[仮想キー](https://docs.litellm.ai/docs/proxy/virtual_keys)）。ゲートウェイがない場合、vLLMとllama-serverが出力するのはサーバー単位のメトリクスで、個人別の利用状況ではありません。',
          },
          {
            q: 'チーム用サーバーにKubernetesは必要ですか？',
            a: 'いいえ。1台のGPUホストにDocker Compose、リバースプロキシ、ゲートウェイがあれば始められます。Kubernetesを検討するのは、複数のホストと自動化されたロールアウトが必要になってからで十分です。',
          },
          {
            q: 'チーム用のローカルLLMサーバーはGDPRに準拠していますか？',
            a: 'セルフホストで変わるのは処理を運用する主体ですが、準拠できるかどうかは、設定、ログ、保存期間、契約、法的根拠によって決まります。自動的に準拠するわけではありません。これは一般的な情報であり、法的助言ではありません。データ保護責任者または弁護士に相談してください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLM向けフロントエンドのおすすめ](/ja/local-llms/best-local-llm-frontends) — エンジンの前段に置けるチャットインターフェース',
          '[ローカルLLMに必要なVRAM](/ja/local-llms/how-much-vram-local-llm) — モデルとコンテキストのメモリ見積もり',
          '[機密データ向けのプライベートなローカルLLM](/ja/local-llms/private-local-llm-sensitive-data) — プロンプトが機密の場合のデータの扱い',
          '[ローカルLLMによる企業コンプライアンス](/ja/local-llms/enterprise-compliance-local-llms) — 企業導入における規制上の考慮事項',
          '[企業でのローカルLLMのスケーリング](/ja/local-llms/scaling-local-llms-enterprise) — 冗長化とマルチホスト構成',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Ollama FAQ](https://docs.ollama.com/faq) — バインドアドレス、プロキシ、同時実行の設定、クラウド機能',
          '[Ollamaのコンテキスト長](https://docs.ollama.com/context-length) — VRAMごとの既定コンテキスト',
          '[vLLMセキュリティガイド](https://docs.vllm.ai/en/latest/usage/security/) — APIキーの制限、リバースプロキシ、マルチテナントの注意',
          '[llama.cppサーバーREADME](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key、--parallel、--metrics、/health',
          '[Open WebUIのロール](https://docs.openwebui.com/features/authentication-access/rbac/roles) — 最初のアカウント、既定ロール',
          '[Open WebUIのSSOドキュメント](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC、OAuth、信頼ヘッダー',
          '[Open WebUIのスケーリングガイド](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite、PostgreSQL、Redis、共有ストレージ',
          '[Open WebUIのLICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) — ブランド条項',
          '[LiteLLMの仮想キー](https://docs.litellm.ai/docs/proxy/virtual_keys) — キー、支出の追跡、PostgreSQLの要件',
          '[LiteLLMの本番運用ガイド](https://docs.litellm.ai/docs/proxy/prod) — マスターキー、PostgreSQL、Redis、ワーカー',
          '[LiteLLMのLICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MITとenterpriseディレクトリ',
          '[nginx proxyモジュール](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_bufferingとタイムアウト',
          '[Ollamaのリリース](https://github.com/ollama/ollama/releases) — v0.40.22、2026/12/05',
          '[vLLMのリリース](https://github.com/vllm-project/vllm/releases) — 0.35.0、2026/12/08',
          '[llama.cppのリリース](https://github.com/ggml-org/llama.cpp/releases) — b13171、2026/12/11',
          '[Open WebUIのリリース](https://github.com/open-webui/open-webui/releases) — v0.14.0、2026/12/07',
          '[LiteLLMのリリース](https://github.com/BerriAI/litellm/releases) — v1.113.2、2026/12/11',
          '[nginxのリリース](https://github.com/nginx/nginx/releases) — 1.31.11、2026/12/09',
          '[Prometheusのリリース](https://github.com/prometheus/prometheus/releases) — v3.17.0、2026/12/11',
          '[Grafanaのリリース](https://github.com/grafana/grafana/releases) — v13.4.0、2026/12/08',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: '团队本地 LLM 服务器：共享部署、访问控制与安全',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-zh.webp',
    seoTitle: '团队本地 LLM 服务器：部署、访问控制和安全防护',
    intro: '**团队共享的 LLM 服务器需要三样东西：只监听 localhost 或私有网络的推理引擎、对每个请求进行身份验证的网关，以及不开放其他任何端口的防火墙。** Ollama 常见问题文档未记录内置身份验证，vLLM 的 `--api-key` 也只覆盖部分端点，因此安全层需要自己搭建。本指南涵盖适用于各种规模团队的访问控制、反向代理、GPU 共享、容量规划和隐私。',
    metaDescription: '在团队内共享本地 LLM 服务器：Ollama、vLLM、llama-server、Open WebUI、LiteLLM、反向代理、API 密钥与 GPU 容量规划。',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**团队共享的 LLM 服务器需要三样东西：只监听 localhost 或私有网络的推理引擎、对每个请求进行身份验证的网关，以及不开放其他任何端口的防火墙。** Ollama 常见问题文档未记录内置身份验证，vLLM 的 `--api-key` 也只覆盖部分端点。',
    audience: '为同事运行共享本地 LLM 服务器的工程师和 IT 团队',
    readTime: '阅读约11分钟',
    educationalLevel: 'Advanced',
    primaryTerm: '团队部署',
    targetKeywords: [
      '团队本地llm服务器',
      '中小企业llm服务器',
      '本地llm团队部署',
      'llm服务器要求',
      '自托管llm团队',
    ],
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '哪些端口和端点绝不能暴露？',
        anchor: '#security',
      },
      {
        label: '共享的团队部署需要哪些组件？',
        anchor: '#architecture',
      },
      {
        label: '如何添加身份验证和按用户的访问控制？',
        anchor: '#auth',
      },
      {
        label: '如何启动只监听 localhost 的引擎？',
        anchor: '#launch',
      },
      {
        label: '如何在前面放置 nginx 来提供 TLS 和端点白名单？',
        anchor: '#proxy',
      },
      {
        label: 'GPU 共享与并发如何工作？',
        anchor: '#concurrency',
      },
      {
        label: '如何为团队规划硬件容量？',
        anchor: '#sizing',
      },
      {
        label: '如何跟踪用量并分摊成本？',
        anchor: '#metering',
      },
      {
        label: '自托管对隐私和个人信息保护有什么影响？',
        anchor: '#privacy',
      },
      {
        label: '如何运维和更新服务器？',
        anchor: '#operations',
      },
      {
        label: '常见的配置错误',
        anchor: '#mistakes',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '团队共享的本地 LLM 服务器应仅监听 localhost 或私有网络，并以带身份验证的网关作为唯一可访问的入口。',
          },
          {
            type: 'plain-terms',
            text: '可以把 AI 引擎想象成后屋里的一台配有 GPU 的机器。它没有自己的前台，所以你要加一个：网关负责核对是谁在请求，防火墙把其他人挡在门外，监控面板显示每个人的使用量。',
          },
        ],
        items: [
          '**绝不要暴露引擎端口。** Ollama（11434）、vLLM 和 llama-server 应监听 `127.0.0.1` 或私有网卡，只有代理端口（443）可以被访问。',
          '**Ollama：** 常见问题文档未记录内置身份验证，默认绑定 `127.0.0.1:11434`。请在前面加上 Open WebUI 或 LiteLLM 等网关。',
          '**vLLM：** `--api-key` 只保护 `/v1`、`/v2`、`/inference` 和 `/cohere` 路径；`/invocations`、`/pooling`、`/score`、`/tokenize` 和 `/metrics` 仍然开放（vLLM 安全指南）。',
          '**llama-server：** `--api-key` 可接受多个密钥，但 `/health` 是公开的。',
          '**按人分配账户：** Open WebUI（角色、群组、OIDC 单点登录）。**按人分配 API 密钥和预算：** LiteLLM 代理（需要 PostgreSQL）。',
          '**并发是内存问题：** 在 Ollama 中，并行请求会使上下文内存按并行请求数成倍增加。',
          '**按同时生成数而非人数规划容量，** 并用自己的提示词实测。本文不给出每块 GPU 可服务的用户数。',
          '**隐私：** 自托管改变的是谁来运行模型，而不是日志和聊天记录是否包含个人数据。这不是法律建议。',
        ],
      },
      security: {
        id: 'security',
        title: '哪些端口和端点绝不能暴露？',
        content: [
          '**规则 1：任何与 GPU 通信的服务都不能从可信网络之外访问。** 让 Ollama、vLLM 和 llama-server 的端口绑定到 `127.0.0.1` 或私有网卡，并且只在防火墙中开放代理端口。',
          '**Ollama：** 默认绑定 `127.0.0.1:11434`，可用 `OLLAMA_HOST` 更改绑定地址（[Ollama 常见问题](https://docs.ollama.com/faq)）。文档说明了如何通过 nginx 等代理对外提供服务，但没有记录 API 密钥或登录选项，因此应将任何可访问的 Ollama 端口视为对所有能连接的人开放。`OLLAMA_HOST=0.0.0.0` 会在主机的所有网卡上公开 API。',
          '**vLLM：** `--api-key`（或 `VLLM_API_KEY`）只对 `/v1`、`/v2`、`/inference` 和 `/cohere` 下的路径进行身份验证。根据 [vLLM 安全指南](https://docs.vllm.ai/en/latest/usage/security/)，`/invocations`、`/pooling`、`/classify`、`/score`、`/rerank`、`/tokenize`、`/detokenize` 和 `/metrics` 无需密钥，而且 `/invocations` 提供与 `/v1` 相同的推理能力。指南建议使用反向代理，只放行用户需要的端点。',
          '**llama-server：** 默认监听 `127.0.0.1`；`--api-key` 接受以逗号分隔的密钥列表，`--api-key-file` 从文件读取密钥；`/health` 是公开的（[llama.cpp 服务器 README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)）。',
          '**Open WebUI：** 全新实例上创建的第一个账户会自动成为管理员，因此请在实例可被访问之前自己创建它。新注册用户获得 `DEFAULT_USER_ROLE` 指定的角色；文档列出的默认值是 `pending`（[Open WebUI 角色](https://docs.openwebui.com/features/authentication-access/rbac/roles)）。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '每个公开的端口都是攻击面。配置完成后，请从网络之外的机器检查，确认只有 443 端口有响应。根据 vLLM 安全指南，分布式推理端口（torch.distributed、KV 缓存传输）只能从可信主机访问。',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: '共享的团队部署需要哪些组件？',
        content: [
          '**四层结构，每层都可替换：** GPU 主机上的推理引擎、负责身份验证的网关或反向代理、面向非技术同事的可选聊天前端，以及指标和日志。版本和发布日期来自各项目的 GitHub Releases 页面。',
          '**Ollama**（v0.40.22，2026年12月5日）适合用户并发较少、希望简单管理模型的场景。**llama-server**（llama.cpp 构建 b13171，2026年12月11日）适合需要显式控制槽位并使用自带 `--api-key` 的单个 GGUF 模型。**vLLM**（0.35.0，2026年12月8日）在其 README 中把高吞吐量服务列为特性。',
          '**多租户提示：** vLLM 不会隔离共享同一个服务进程的租户；请求会被一起调度并共享缓存（[vLLM 安全指南](https://docs.vllm.ai/en/latest/usage/security/)）。如果团队之间必须隔离，请在网关后为每个团队运行一个实例。',
        ],
        columns: [
          '工具',
          '默认监听地址',
          '内置身份验证',
          '团队相关设置',
        ],
        rows: [
          {
            '工具': 'Ollama v0.40.22 (2026年12月5日)',
            '默认监听地址': '127.0.0.1:11434',
            '内置身份验证': '常见问题中未记录',
            '团队相关设置': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            '工具': 'llama-server (b13171, 2026年12月11日)',
            '默认监听地址': '127.0.0.1',
            '内置身份验证': '--api-key（/health 保持公开）',
            '团队相关设置': '--parallel（槽位）',
          },
          {
            '工具': 'vLLM 0.35.0 (2026年12月8日)',
            '默认监听地址': '由 --host 设置',
            '内置身份验证': '--api-key，仅 /v1 路径',
            '团队相关设置': '每个租户一个实例',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: '如何添加身份验证和按用户的访问控制？',
        content: [
          '**方案 A：在任意引擎前放置 Open WebUI（按人分配账户）。** Open WebUI v0.14.0（2026年12月7日）提供系统角色 `admin`、`user` 和 `pending`，带权限的群组，LDAP，以及 OAuth/OIDC 单点登录（一次只支持一个 OIDC 提供商）（[SSO 文档](https://docs.openwebui.com/features/authentication-access/auth/sso)）。它通过 `OLLAMA_BASE_URL` 连接 Ollama。默认将数据存储在 SQLite 中；文档认为在本地 SSD 上运行单个副本时这样是可以的，而多个副本则需要 PostgreSQL、Redis 和共享文件存储（[扩展文档](https://docs.openwebui.com/getting-started/advanced-topics/scaling)）。',
          '**方案 B：LiteLLM 代理（按人分配 API 密钥和预算）。** LiteLLM v1.113.2（2026年12月11日）通过 `/key/generate` 签发虚拟密钥，并按密钥、用户和团队记录支出。它需要 PostgreSQL 数据库和以 `sk-` 开头的主密钥（[虚拟密钥](https://docs.litellm.ai/docs/proxy/virtual_keys)、[生产指南](https://docs.litellm.ai/docs/proxy/prod)）。`enterprise/` 目录之外的代码采用 MIT 许可证；该目录有单独的许可证（[LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)）。',
          '**方案 C：一个共享的 `--api-key` 加代理（最小配置）。** vLLM 和 llama-server 文档记录的是 API 密钥，而不是用户账户、群组或单点登录。只有在为每个人签发一个密钥并记录每个请求使用了哪个密钥时，密钥才能识别个人。',
          '**Open WebUI 许可证检查：** 它采用自己的许可证。第 4 条禁止更改、删除或替换“Open WebUI”品牌标识，除非部署在任意连续 30 天内的最终用户不超过 50 人、你已获得书面许可，或持有企业许可证（[LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)）。在更换品牌之前请先阅读。这不是法律建议。',
        ],
      },
      launch: {
        id: 'launch',
        title: '如何启动只监听 localhost 的引擎？',
        content: [
          '**vLLM 示例。** 这些命令会在 localhost 上使用 API 密钥启动服务器，等待其就绪，然后演示不带密钥的请求会被拒绝，以及 `/metrics` 不受该密钥保护。运行前请把 `MODEL_ID` 设置为适合你 GPU 显存的真实模型 ID。',
          '**Ollama 和 llama-server：** 保留默认绑定地址，让网关（Open WebUI 或 LiteLLM）运行在同一主机上，或通过私有网络访问引擎。如果引擎运行在单独的 GPU 主机上，请将其绑定到该主机的私有地址，并在防火墙中只允许网关的 IP。',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: '如何在前面放置 nginx 来提供 TLS 和端点白名单？',
        content: [
          '**目标：** TLS、速率限制，以及只转发 `/v1/`（vLLM 的 `--api-key` 所覆盖的路径）的白名单。其余一律返回 404。关闭 `proxy_buffering` 后，流式输出的 token 会在到达时即被转发（[nginx proxy 模块](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)）。nginx 1.31.11 发布于 2026年12月9日。',
          '下面的文件是模板：请替换服务器名称和证书路径，并根据自己的负载调整速率限制和超时。Prometheus 应直接在 `127.0.0.1:8000` 或私有地址上抓取 `/metrics`，绝不要经过这个公开服务器。',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'GPU 共享与并发如何工作？',
        content: [
          '**Ollama：** `OLLAMA_NUM_PARALLEL` 设置每个已加载模型的并行请求数；常见问题文档指出，除 Metal 上的 MLX 之外，其他后端默认为 1。并行请求会使上下文大小按并行请求数增加：例如 2K 上下文配 4 个并行请求会变成 8K，并需要更多内存。`OLLAMA_MAX_QUEUE`（默认 512）限制排队请求数，超出后 Ollama 返回 503。`OLLAMA_MAX_LOADED_MODELS` 默认是 GPU 数量的 3 倍（[Ollama 常见问题](https://docs.ollama.com/faq)）。',
          '**多 GPU：** 如果模型能放进单个 GPU，Ollama 就把它加载到该 GPU 上，否则会将其分布到所有 GPU 上。默认上下文在 VRAM 低于 24 GiB 时为 4k，24 至 48 GiB 时为 32k，48 GiB 及以上为 256k；文档建议智能体和编程工具至少使用 64000 个 token（[上下文长度](https://docs.ollama.com/context-length)）。',
          '**llama-server：** `--parallel` 设置槽位数量（默认自动），连续批处理默认启用（[README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)）。',
          '**每个工作负载一个模型：** 当两个模型无法同时放入内存时，Ollama 会让请求排队，直到第二个模型可以加载。对于混合工作负载，请为每个重负载分配独立的 GPU 或实例。',
        ],
      },
      sizing: {
        id: 'sizing',
        title: '如何为团队规划硬件容量？',
        content: [
          '**步骤 1：统计同时生成数，而不是人数。** 十位同事很少会在同一秒发送十个提示词。购买前先记录一周的真实使用情况（见下文的用量统计）。',
          '**步骤 2：内存等于权重加上每个并行请求的上下文缓存。** 加载候选模型并查看 `ollama ps`：它会显示大小、CPU/GPU 分配和使用中的上下文；目标是 100% GPU。参见[本地 LLM 需要多少 VRAM](/zh/local-llms/how-much-vram-local-llm)。',
          '**步骤 3：用自己的提示词实测。** 以递增的并发回放一批真实提示词，记录首个 token 的时间、每个流的每秒 token 数以及最慢的 5% 请求。选择在你实测峰值下仍能达到延迟目标的最小配置。PromptQuorum 不公布每块 GPU 的用户数，因为它取决于模型、量化、上下文长度、GPU 和提示词组合。',
          '**步骤 4：成本。** 月成本 = 硬件价格 ÷ 使用月数 + 平均功率（kW）× 小时数 × 每千瓦时电价 + 运维时间。把它与你实测的 token 数量按云服务商当前价目表计算的费用进行比较。请使用当前报价；价格会变化。',
          '**步骤 5：冗余。** 单个 GPU 主机是单点故障。当停机成本足以抵消硬件投入时，在代理后面增加第二个实例（nginx 的 `upstream` 块）。',
        ],
      },
      metering: {
        id: 'metering',
        title: '如何跟踪用量并分摊成本？',
        content: [
          '**数据来源：** vLLM 在 `/metrics` 提供 Prometheus 指标，其安全指南将其列为无需身份验证的端点，因此只能从内部网络抓取。llama-server 仅在使用 `--metrics` 启动时才提供指标。LiteLLM 按密钥、用户和团队记录支出。Prometheus v3.17.0（2026年12月11日）负责采集，Grafana v13.4.0（2026年12月8日）负责展示。',
          '**Showback 与 chargeback：** showback 按个人或部门报告用量但不收费；chargeback 则据此收费。在构建报表之前先确定策略。',
          '**告警对象：** 队列深度、请求错误、首个 token 时间和 GPU 内存。告警阈值来自你在容量规划步骤中的实测。',
          '**保持日志精简：** 按密钥计数就足以分摊成本；完整记录提示词是另一项决定，会带来隐私影响（见下一节）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '自托管对隐私和个人信息保护有什么影响？',
        content: [
          '**机制：** 使用自托管引擎时，提示词从同事的设备经你的网络发送到你自己的服务器，而不是发送给云 AI 提供商。数据是否脱离你的控制，仍取决于你启用的其他每个组件：云模型选项、聊天前端中的网页搜索或工具插件、模型下载，以及日志和备份的存放位置。',
          '**Ollama：** 云功能可以用 `OLLAMA_NO_CLOUD=1` 或 `server.json` 中的 `disable_ollama_cloud` 关闭（[Ollama 常见问题](https://docs.ollama.com/faq)）。对于你添加的其他每个工具，请检查其对应的设置。',
          '**自有系统中的个人数据：** 聊天记录、提示词日志和用量记录可能包含个人数据。通常需要确定谁可以查看（Open WebUI 有一项设置可阻止管理员打开其他用户的聊天）、保存多久、在哪里备份，以及如何处理删除请求。',
          '**法律：** 自托管改变的是谁来运营数据处理；它本身并不能决定是否满足《个人信息保护法》（PIPL）或欧盟 GDPR 等数据保护法律。员工数据规则、工会或职工代表的参与以及处理者合同，取决于你所在的国家和公司。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '本节仅为一般性信息，不构成法律建议。处理个人数据之前，请咨询你的数据保护负责人或律师。',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: '如何运维和更新服务器？',
        content: [
          '**固定版本，有计划地更新。** 这里提到的项目经常发布新版本（见上文的发布日期）。固定容器镜像标签，阅读发布说明，并在副本上测试升级后再推送给同事。',
          '**备份无法重新下载的内容。** 模型权重可以重新获取；请保存配置、网关数据库（LiteLLM 使用 PostgreSQL；Open WebUI 使用 SQLite 文件或 PostgreSQL）以及代理配置的副本。Open WebUI 文档警告不要把 SQLite 放在网络存储上（[扩展文档](https://docs.openwebui.com/getting-started/advanced-topics/scaling)）。',
          '**切换模型：** 在第二个实例上加载新模型并测试，然后再修改代理的上游。除非文档明确说明，否则不要假设运行中的服务器可以零停机地更换模型。',
          '**Kubernetes 是可选的。** 先用单台主机上的 Docker Compose 即可。LiteLLM 的生产指南说明，使用 Kubernetes 时每个 Pod 运行一个 worker（[生产指南](https://docs.litellm.ai/docs/proxy/prod)）。',
          '**不要公开健康检查端点。** llama-server 的 `/health` 按设计是公开的；请把它保留在内部网络，并让代理对它返回 404。',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: '常见的配置错误',
        items: [
          '在拥有公网 IP 的主机上设置 `OLLAMA_HOST=0.0.0.0`，从而公开一个没有登录的 API。',
          '只依赖 vLLM 的 `--api-key`，而 `/invocations`、`/pooling`、`/tokenize` 和 `/metrics` 仍可访问。',
          '没有认领第一个 Open WebUI 账户，导致第一个访问者成为管理员。',
          '按人数而非同时生成数规划容量，然后不断提高 `OLLAMA_NUM_PARALLEL`，直到上下文无法放入 VRAM。',
          '所有人共用一个 API 密钥且没有请求日志，因此无法区分任何人，也无法单独吊销。',
          '完整记录提示词却没有保留期限，并忘记日志属于个人数据。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ollama 有内置身份验证吗？',
            a: 'Ollama 常见问题文档记录了绑定到 127.0.0.1:11434 以及通过代理对外提供服务的方法，但没有 API 密钥或登录选项。请保持端口对网络关闭，并在前面放置 Open WebUI、LiteLLM 或带身份验证的反向代理（[Ollama 常见问题](https://docs.ollama.com/faq)）。',
          },
          {
            q: 'vLLM 的 --api-key 能保护所有端点吗？',
            a: '不能。根据 vLLM 安全指南，密钥只覆盖 /v1、/v2、/inference 和 /cohere 下的路径。/invocations、/pooling、/classify、/score、/rerank、/tokenize、/detokenize 和 /metrics 无需密钥。请使用只转发用户所需端点的反向代理（[vLLM 安全指南](https://docs.vllm.ai/en/latest/usage/security/)）。',
          },
          {
            q: '一块 GPU 可以服务多少用户？',
            a: '没有固定的数字。它取决于模型、量化、上下文长度、GPU 内存，以及同一时刻有多少人在生成。请以递增的并发实测你自己的提示词，并选择能达到延迟目标的最小配置。',
          },
          {
            q: '团队应该使用 Ollama、llama-server 还是 vLLM？',
            a: 'Ollama 在少量并发用户的情况下最容易管理。llama-server 为单个 GGUF 模型提供显式的槽位控制和自带的 --api-key。vLLM 把高吞吐量服务列为特性，但它的 --api-key 会让多个端点保持开放，因此需要在前面放置代理。三者都应监听 localhost 或私有网络。',
          },
          {
            q: '公司可以使用 Open WebUI 吗？',
            a: 'Open WebUI 采用自己的许可证。第 4 条禁止更改或删除“Open WebUI”品牌标识，除非部署在任意连续 30 天内的最终用户不超过 50 人、你已获得书面许可或企业许可证。请阅读 [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)，如有疑问请咨询律师。',
          },
          {
            q: '如何按人跟踪用量？',
            a: '使用 LiteLLM 代理，为每个人或团队分配一个虚拟密钥；它按密钥、用户和团队跟踪支出，并需要 PostgreSQL（[虚拟密钥](https://docs.litellm.ai/docs/proxy/virtual_keys)）。没有网关时，vLLM 和 llama-server 只导出服务器级指标，而不是按人的用量。',
          },
          {
            q: '团队服务器需要 Kubernetes 吗？',
            a: '不需要。一台 GPU 主机加 Docker Compose、反向代理和网关就足以起步。只有在需要多台主机和自动化发布时，才考虑 Kubernetes。',
          },
          {
            q: '团队本地 LLM 服务器符合 GDPR 吗？',
            a: '自托管改变的是谁来运营数据处理，但是否合规取决于你的配置、日志、保留期限、合同和法律依据，并不会自动合规。以上为一般性信息，不构成法律建议；请咨询你的数据保护负责人或律师。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[最佳本地 LLM 前端](/zh/local-llms/best-local-llm-frontends) — 可放在引擎前面的聊天界面',
          '[本地 LLM 需要多少 VRAM](/zh/local-llms/how-much-vram-local-llm) — 模型和上下文的内存规划',
          '[用于敏感数据的私有本地 LLM](/zh/local-llms/private-local-llm-sensitive-data) — 提示词敏感时的数据处理',
          '[本地 LLM 的企业合规](/zh/local-llms/enterprise-compliance-local-llms) — 企业部署的监管考量',
          '[在企业中扩展本地 LLM](/zh/local-llms/scaling-local-llms-enterprise) — 冗余与多主机部署',
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[Ollama 常见问题](https://docs.ollama.com/faq) — 绑定地址、代理、并发设置、云功能',
          '[Ollama 上下文长度](https://docs.ollama.com/context-length) — 按 VRAM 划分的默认上下文',
          '[vLLM 安全指南](https://docs.vllm.ai/en/latest/usage/security/) — API 密钥的限制、反向代理、多租户说明',
          '[llama.cpp 服务器 README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key、--parallel、--metrics、/health',
          '[Open WebUI 角色](https://docs.openwebui.com/features/authentication-access/rbac/roles) — 第一个账户、默认角色',
          '[Open WebUI SSO 文档](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC、OAuth、可信请求头',
          '[Open WebUI 扩展指南](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite、PostgreSQL、Redis、共享存储',
          '[Open WebUI LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) — 品牌条款',
          '[LiteLLM 虚拟密钥](https://docs.litellm.ai/docs/proxy/virtual_keys) — 密钥、支出跟踪、PostgreSQL 要求',
          '[LiteLLM 生产指南](https://docs.litellm.ai/docs/proxy/prod) — 主密钥、PostgreSQL、Redis、worker',
          '[LiteLLM LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT 与 enterprise 目录',
          '[nginx proxy 模块](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering 与超时',
          '[Ollama 版本发布](https://github.com/ollama/ollama/releases) — v0.40.22，2026年12月5日',
          '[vLLM 版本发布](https://github.com/vllm-project/vllm/releases) — 0.35.0，2026年12月8日',
          '[llama.cpp 版本发布](https://github.com/ggml-org/llama.cpp/releases) — b13171，2026年12月11日',
          '[Open WebUI 版本发布](https://github.com/open-webui/open-webui/releases) — v0.14.0，2026年12月7日',
          '[LiteLLM 版本发布](https://github.com/BerriAI/litellm/releases) — v1.113.2，2026年12月11日',
          '[nginx 版本发布](https://github.com/nginx/nginx/releases) — 1.31.11，2026年12月9日',
          '[Prometheus 版本发布](https://github.com/prometheus/prometheus/releases) — v3.17.0，2026年12月11日',
          '[Grafana 版本发布](https://github.com/grafana/grafana/releases) — v13.4.0，2026年12月8日',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: 'Servidor LLM local para equipos: configuración compartida, control de acceso y seguridad',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-es.webp',
    seoTitle: 'Servidor LLM local para equipos: acceso y seguridad',
    intro: '**Un servidor LLM compartido para un equipo necesita un motor que solo escuche en localhost o en una red privada, una pasarela que autentique cada solicitud y un cortafuegos que no abra nada más.** Las preguntas frecuentes de Ollama no documentan autenticación integrada, y `--api-key` de vLLM solo cubre una parte de los endpoints, así que la capa de seguridad la construyes tú. Esta guía cubre acceso, proxy inverso, reparto de GPU, dimensionamiento y privacidad para equipos de cualquier tamaño.',
    metaDescription: 'Comparte un servidor LLM local en tu equipo: Ollama, vLLM o llama-server, Open WebUI, LiteLLM, proxy inverso, claves API y tamaño de GPU y seguridad.',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**Un servidor LLM compartido para un equipo necesita un motor que solo escuche en localhost o en una red privada, una pasarela que autentique cada solicitud y un cortafuegos que no abra nada más.** Las preguntas frecuentes de Ollama no documentan autenticación integrada, y `--api-key` de vLLM solo cubre una parte de los endpoints.',
    audience: 'Ingenieros y equipos de TI que operan un servidor LLM local compartido para sus compañeros',
    readTime: '11 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'Despliegue para equipos',
    targetKeywords: [
      'servidor llm local para equipos',
      'servidor llm para pequeña empresa',
      'llm local para un equipo pequeño',
      'requisitos servidor llm',
      'llm autoalojado para equipos',
    ],
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: '¿Qué puertos y endpoints no deben exponerse nunca?',
        anchor: '#security',
      },
      {
        label: '¿Qué componentes necesita una configuración compartida para equipos?',
        anchor: '#architecture',
      },
      {
        label: '¿Cómo añadir autenticación y acceso por usuario?',
        anchor: '#auth',
      },
      {
        label: '¿Cómo iniciar un motor que solo escucha en localhost?',
        anchor: '#launch',
      },
      {
        label: '¿Cómo poner nginx delante para TLS y una lista de endpoints permitidos?',
        anchor: '#proxy',
      },
      {
        label: '¿Cómo funcionan el reparto de GPU y la concurrencia?',
        anchor: '#concurrency',
      },
      {
        label: '¿Cómo dimensionar el hardware para un equipo?',
        anchor: '#sizing',
      },
      {
        label: '¿Cómo registrar el uso y atribuir costes?',
        anchor: '#metering',
      },
      {
        label: '¿Qué cambia el autoalojamiento para la privacidad y el RGPD?',
        anchor: '#privacy',
      },
      {
        label: '¿Cómo operar y actualizar el servidor?',
        anchor: '#operations',
      },
      {
        label: 'Errores de configuración habituales',
        anchor: '#mistakes',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un servidor LLM local compartido por un equipo debería escuchar solo en localhost o en una red privada, con una pasarela que autentique las solicitudes como única entrada accesible.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en el motor de IA como una máquina con GPU en una trastienda. No tiene recepción propia, así que le pones una: una pasarela que comprueba quién pregunta, un cortafuegos que mantiene fuera a los demás y un panel que muestra cuánto usa cada persona.',
          },
        ],
        items: [
          '**Nunca expongas el puerto del motor.** Ollama (11434), vLLM y llama-server deben escuchar en `127.0.0.1` o en una interfaz privada; solo el puerto del proxy (443) es accesible.',
          '**Ollama:** las preguntas frecuentes no documentan autenticación integrada y, por defecto, enlaza `127.0.0.1:11434`. Pon delante una pasarela como Open WebUI o LiteLLM.',
          '**vLLM:** `--api-key` solo protege las rutas `/v1`, `/v2`, `/inference` y `/cohere`; `/invocations`, `/pooling`, `/score`, `/tokenize` y `/metrics` quedan abiertas (guía de seguridad de vLLM).',
          '**llama-server:** `--api-key` admite varias claves, pero `/health` es público.',
          '**Cuentas por persona:** Open WebUI (roles, grupos, inicio de sesión único OIDC). **Claves API y presupuestos por persona:** proxy LiteLLM (requiere PostgreSQL).',
          '**La concurrencia es una decisión de memoria:** en Ollama, las solicitudes paralelas multiplican la memoria del contexto por el número de solicitudes paralelas.',
          '**Dimensiona por generaciones simultáneas, no por número de personas,** y mide con tus propios prompts. Aquí no se publica ninguna cifra de usuarios por GPU.',
          '**Privacidad:** el autoalojamiento cambia quién ejecuta el modelo, no si los registros y el historial de chat contienen datos personales. Esto no es asesoramiento legal.',
        ],
      },
      security: {
        id: 'security',
        title: '¿Qué puertos y endpoints no deben exponerse nunca?',
        content: [
          '**Regla 1: nada que hable con la GPU es accesible desde fuera de tu red de confianza.** Mantén los puertos de Ollama, vLLM y llama-server enlazados a `127.0.0.1` o a una interfaz privada y abre en el cortafuegos solo el puerto del proxy.',
          '**Ollama:** enlaza `127.0.0.1:11434` por defecto, y `OLLAMA_HOST` cambia la dirección de enlace ([preguntas frecuentes de Ollama](https://docs.ollama.com/faq)). Las preguntas frecuentes muestran cómo exponerlo detrás de un proxy como nginx, pero no documentan ninguna opción de clave API ni de inicio de sesión; trata, por tanto, cualquier puerto de Ollama accesible como abierto para cualquiera que pueda conectarse. `OLLAMA_HOST=0.0.0.0` publica la API en todas las interfaces del host.',
          '**vLLM:** `--api-key` (o `VLLM_API_KEY`) solo autentica las rutas bajo `/v1`, `/v2`, `/inference` y `/cohere`. Según la [guía de seguridad de vLLM](https://docs.vllm.ai/en/latest/usage/security/), `/invocations`, `/pooling`, `/classify`, `/score`, `/rerank`, `/tokenize`, `/detokenize` y `/metrics` no requieren clave, y `/invocations` ofrece la misma inferencia que `/v1`. La guía recomienda un proxy inverso que permita solo los endpoints que necesitan tus usuarios.',
          '**llama-server:** escucha en `127.0.0.1` por defecto; `--api-key` acepta una lista de claves separadas por comas y `--api-key-file` lee claves de un archivo; `/health` es público ([README del servidor de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Open WebUI:** la primera cuenta creada en una instancia nueva se convierte automáticamente en administradora, así que créala tú antes de que la instancia sea accesible. Los nuevos registros reciben el rol de `DEFAULT_USER_ROLE`; la documentación indica `pending` como valor por defecto ([roles de Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles)).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Cada puerto publicado es superficie de ataque. Tras la configuración, comprueba desde una máquina fuera de tu red que solo responde el puerto 443. Según la guía de seguridad de vLLM, los puertos de inferencia distribuida (torch.distributed, transferencia de caché KV) solo deben ser accesibles desde hosts de confianza.',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: '¿Qué componentes necesita una configuración compartida para equipos?',
        content: [
          '**Cuatro capas, cada una sustituible:** el motor de inferencia en el host con GPU, una pasarela o proxy inverso que autentique, una interfaz de chat opcional para compañeros no técnicos y métricas más registros. Las versiones y fechas de publicación proceden de la página de GitHub Releases de cada proyecto.',
          '**Ollama** (v0.40.22, 5 dic 2026) encaja para una gestión sencilla de modelos con pocos usuarios simultáneos. **llama-server** (compilación b13171 de llama.cpp, 11 dic 2026) encaja para un modelo GGUF con control explícito de slots y su propio `--api-key`. **vLLM** (0.35.0, 8 dic 2026) menciona el servicio de alto rendimiento como característica en su README.',
          '**Advertencia multiinquilino:** vLLM no aísla a los inquilinos que comparten un proceso de servidor; las solicitudes se planifican juntas y comparten cachés ([guía de seguridad de vLLM](https://docs.vllm.ai/en/latest/usage/security/)). Si los equipos deben estar separados, ejecuta una instancia por equipo detrás de una pasarela.',
        ],
        columns: [
          'Herramienta',
          'Dirección de escucha por defecto',
          'Autenticación integrada',
          'Ajuste relevante para equipos',
        ],
        rows: [
          {
            Herramienta: 'Ollama v0.40.22 (5 dic 2026)',
            'Dirección de escucha por defecto': '127.0.0.1:11434',
            'Autenticación integrada': 'No documentada en las FAQ',
            'Ajuste relevante para equipos': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            Herramienta: 'llama-server (b13171, 11 dic 2026)',
            'Dirección de escucha por defecto': '127.0.0.1',
            'Autenticación integrada': '--api-key (/health sigue público)',
            'Ajuste relevante para equipos': '--parallel (slots)',
          },
          {
            Herramienta: 'vLLM 0.35.0 (8 dic 2026)',
            'Dirección de escucha por defecto': 'Se define con --host',
            'Autenticación integrada': '--api-key, solo rutas /v1',
            'Ajuste relevante para equipos': 'Una instancia por inquilino',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: '¿Cómo añadir autenticación y acceso por usuario?',
        content: [
          '**Opción A: Open WebUI delante de cualquier motor (cuentas por persona).** Open WebUI v0.14.0 (7 dic 2026) incluye los roles de sistema `admin`, `user` y `pending`, grupos con permisos, LDAP e inicio de sesión único OAuth/OIDC con un único proveedor OIDC a la vez ([documentación de SSO](https://docs.openwebui.com/features/authentication-access/auth/sso)). Llega a Ollama mediante `OLLAMA_BASE_URL`. Por defecto guarda los datos en SQLite; la documentación lo considera adecuado para una sola réplica en almacenamiento SSD local, mientras que varias réplicas necesitan PostgreSQL, Redis y almacenamiento de archivos compartido ([documentación de escalado](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Opción B: proxy LiteLLM (claves API y presupuestos por persona).** LiteLLM v1.113.2 (11 dic 2026) emite claves virtuales mediante `/key/generate` y registra el gasto por clave, usuario y equipo. Requiere una base de datos PostgreSQL y una clave maestra que empiece por `sk-` ([claves virtuales](https://docs.litellm.ai/docs/proxy/virtual_keys), [guía de producción](https://docs.litellm.ai/docs/proxy/prod)). El código fuera del directorio `enterprise/` tiene licencia MIT; ese directorio tiene su propia licencia ([LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)).',
          '**Opción C: un `--api-key` compartido más un proxy (configuración mínima).** vLLM y llama-server documentan claves API, no cuentas de usuario, grupos ni inicio de sesión único. Una clave solo identifica a una persona si emites una clave por persona y registras qué clave hizo cada solicitud.',
          '**Comprobación de la licencia de Open WebUI:** se distribuye con su propia licencia. La cláusula 4 prohíbe alterar, eliminar o sustituir la marca «Open WebUI», salvo que el despliegue tenga como máximo 50 usuarios finales en cualquier periodo móvil de 30 días, tengas permiso por escrito o dispongas de una licencia empresarial ([LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)). Léela antes de cambiar la marca. Esto no es asesoramiento legal.',
        ],
      },
      launch: {
        id: 'launch',
        title: '¿Cómo iniciar un motor que solo escucha en localhost?',
        content: [
          '**Ejemplo con vLLM.** Los comandos inician el servidor en localhost con una clave API, esperan a que esté listo y después muestran que una solicitud sin clave se rechaza y que `/metrics` no está protegido por la clave. Antes de ejecutarlos, asigna a `MODEL_ID` el ID de un modelo real que quepa en la memoria de tu GPU.',
          '**Ollama y llama-server:** conserva la dirección de enlace por defecto y deja que la pasarela (Open WebUI o LiteLLM) se ejecute en el mismo host o llegue al motor por una red privada. Si el motor corre en un host GPU aparte, enlázalo a la dirección privada de ese host y permite en el cortafuegos solo la IP de la pasarela.',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: '¿Cómo poner nginx delante para TLS y una lista de endpoints permitidos?',
        content: [
          '**Objetivo:** TLS, un límite de tasa y una lista de permitidos que reenvíe solo `/v1/`, la ruta que cubre `--api-key` de vLLM. Todo lo demás devuelve 404. Desactivar `proxy_buffering` reenvía los tokens transmitidos a medida que llegan ([módulo proxy de nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). nginx 1.31.11 se publicó el 9 dic 2026.',
          'El archivo siguiente es una plantilla: sustituye el nombre del servidor y las rutas de los certificados, y ajusta el límite de tasa y el tiempo de espera a tu propia carga. Prometheus debe leer `/metrics` directamente en `127.0.0.1:8000` o en una dirección privada, nunca a través de este servidor público.',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: '¿Cómo funcionan el reparto de GPU y la concurrencia?',
        content: [
          '**Ollama:** `OLLAMA_NUM_PARALLEL` define las solicitudes paralelas por modelo cargado; según las preguntas frecuentes, los backends distintos de MLX en Metal usan 1 por defecto. Las solicitudes paralelas aumentan el tamaño del contexto en el número de solicitudes paralelas: un contexto de 2K con 4 solicitudes paralelas pasa a 8K y necesita más memoria. `OLLAMA_MAX_QUEUE` (512 por defecto) limita las solicitudes en cola; superado ese límite, Ollama responde 503. `OLLAMA_MAX_LOADED_MODELS` vale por defecto 3 veces el número de GPU ([preguntas frecuentes de Ollama](https://docs.ollama.com/faq)).',
          '**Varias GPU:** Ollama carga un modelo en una GPU si cabe en ella y, si no, lo reparte entre todas. Su contexto por defecto es de 4k por debajo de 24 GiB de VRAM, 32k de 24 a 48 GiB y 256k a partir de 48 GiB; la documentación aconseja al menos 64000 tokens para agentes y herramientas de programación ([longitud de contexto](https://docs.ollama.com/context-length)).',
          '**llama-server:** `--parallel` define el número de slots (por defecto, automático) y el procesamiento continuo por lotes está activado por defecto ([README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Un modelo por carga de trabajo:** cuando dos modelos no caben juntos en memoria, Ollama pone las solicitudes en cola hasta que el segundo modelo pueda cargarse. Para cargas mixtas, da a cada carga pesada su propia GPU o instancia.',
        ],
      },
      sizing: {
        id: 'sizing',
        title: '¿Cómo dimensionar el hardware para un equipo?',
        content: [
          '**Paso 1: cuenta las generaciones simultáneas, no las personas.** Diez compañeros rara vez envían diez prompts en el mismo segundo. Registra el uso real durante una semana (consulta la medición más abajo) antes de comprar.',
          '**Paso 2: la memoria son los pesos más la caché de contexto de cada solicitud paralela.** Carga tu modelo candidato y lee `ollama ps`: muestra el tamaño, el reparto CPU/GPU y el contexto en uso; el objetivo es 100% GPU. Consulta [cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm).',
          '**Paso 3: mide con tus propios prompts.** Reproduce una muestra de prompts reales con concurrencia creciente y registra el tiempo hasta el primer token, los tokens por segundo por flujo y el 5% de solicitudes más lentas. Elige la configuración más pequeña que cumpla tu objetivo de latencia en tu pico medido. PromptQuorum no publica una cifra de usuarios por GPU porque depende del modelo, la cuantización, la longitud de contexto, la GPU y la mezcla de prompts.',
          '**Paso 4: coste.** Coste mensual = precio del hardware dividido entre los meses de uso + consumo medio en kW × horas × tu precio por kWh + tiempo de administración. Compáralo con tus recuentos medidos de tokens según la lista de precios actual de tu proveedor cloud. Usa presupuestos actuales; los precios cambian.',
          '**Paso 5: redundancia.** Un solo host con GPU es un punto único de fallo. Añade una segunda instancia detrás del proxy (un bloque `upstream` de nginx) cuando el coste de una caída justifique el hardware.',
        ],
      },
      metering: {
        id: 'metering',
        title: '¿Cómo registrar el uso y atribuir costes?',
        content: [
          '**De dónde salen los números:** vLLM expone métricas de Prometheus en `/metrics`, que su guía de seguridad enumera como no autenticadas, así que consúltalas solo desde la red interna. llama-server solo ofrece métricas si se inicia con `--metrics`. LiteLLM registra el gasto por clave, usuario y equipo. Prometheus v3.17.0 (11 dic 2026) las recoge y Grafana v13.4.0 (8 dic 2026) las muestra.',
          '**Showback o chargeback:** el showback informa del uso por persona o departamento sin facturar; el chargeback lo factura. Decide la política antes de crear informes.',
          '**Sobre qué alertar:** longitud de la cola, errores de solicitud, tiempo hasta el primer token y memoria de la GPU. Los umbrales salen de tus propias mediciones del paso de dimensionamiento.',
          '**Mantén los registros ligeros:** los contadores por clave bastan para atribuir costes; registrar los prompts completos es otra decisión, con consecuencias para la privacidad (siguiente sección).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '¿Qué cambia el autoalojamiento para la privacidad y el RGPD?',
        content: [
          '**Mecanismo:** con un motor autoalojado, los prompts viajan desde los dispositivos de tus compañeros a tu propio servidor por tu red, en lugar de a un proveedor de IA en la nube. Que los datos salgan o no de tu control sigue dependiendo de cada otro componente que actives: opciones de modelos en la nube, búsqueda web o plug-ins de herramientas en la interfaz de chat, descargas de modelos y dónde se guardan los registros y las copias de seguridad.',
          '**Ollama:** las funciones en la nube se pueden desactivar con `OLLAMA_NO_CLOUD=1` o `disable_ollama_cloud` en `server.json` ([preguntas frecuentes de Ollama](https://docs.ollama.com/faq)). Revisa los ajustes equivalentes de cada otra herramienta que añadas.',
          '**Datos personales en tu propio sistema:** el historial de chat, los registros de prompts y los datos de uso pueden contener datos personales. Normalmente hay que decidir quién puede leerlos (Open WebUI tiene un ajuste que impide a los administradores abrir los chats de otros usuarios), cuánto tiempo se conservan, dónde se copian y cómo se gestiona una solicitud de supresión.',
          '**Derecho:** el autoalojamiento cambia quién opera el tratamiento; por sí solo no decide si se cumple la normativa de protección de datos, como el RGPD de la UE. Las normas sobre datos de empleados, la participación de la representación de los trabajadores y los contratos de encargado del tratamiento dependen de tu país y de tu empresa.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Esta sección ofrece información general y no es asesoramiento legal. Consulta a tu delegado de protección de datos o a un abogado antes de tratar datos personales.',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: '¿Cómo operar y actualizar el servidor?',
        content: [
          '**Fija versiones y actualiza a propósito.** Los proyectos citados publican versiones con frecuencia (consulta las fechas de publicación anteriores). Fija las etiquetas de las imágenes de contenedor, lee las notas de versión y prueba una actualización en una copia antes de que llegue a tus compañeros.',
          '**Haz copia de lo que no puedes volver a descargar.** Los pesos de los modelos se pueden descargar de nuevo; guarda copias de tu configuración, de la base de datos de la pasarela (PostgreSQL en LiteLLM; archivo SQLite o PostgreSQL en Open WebUI) y de la configuración de tu proxy. La documentación de Open WebUI desaconseja SQLite en almacenamiento de red ([documentación de escalado](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Cambiar de modelo:** carga el nuevo modelo en una segunda instancia, pruébalo y después cambia el upstream del proxy. No des por hecho que un servidor en marcha puede intercambiar modelos sin interrupción salvo que su documentación lo diga.',
          '**Kubernetes es opcional.** Docker Compose en un host basta para empezar. La guía de producción de LiteLLM describe un worker por pod si usas Kubernetes ([guía de producción](https://docs.litellm.ai/docs/proxy/prod)).',
          '**No publiques los endpoints de salud.** El `/health` de llama-server es público por diseño; mantenlo en la red interna y haz que el proxy responda 404.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Errores de configuración habituales',
        items: [
          'Definir `OLLAMA_HOST=0.0.0.0` en un host con dirección IP pública, lo que publica una API sin inicio de sesión.',
          'Confiar solo en `--api-key` de vLLM mientras `/invocations`, `/pooling`, `/tokenize` y `/metrics` siguen accesibles.',
          'Dejar sin reclamar la primera cuenta de Open WebUI, de modo que el primer visitante se convierta en administrador.',
          'Dimensionar por número de personas en lugar de por generaciones simultáneas y luego subir `OLLAMA_NUM_PARALLEL` hasta que el contexto ya no cabe en la VRAM.',
          'Una sola clave API compartida por todos y sin registro de solicitudes, de modo que nadie se puede distinguir ni revocar.',
          'Registrar los prompts completos sin plazo de conservación y olvidar que los registros son datos personales.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Tiene Ollama autenticación integrada?',
            a: 'Las preguntas frecuentes de Ollama documentan el enlace a 127.0.0.1:11434 y la exposición mediante un proxy, pero no una opción de clave API ni de inicio de sesión. Mantén el puerto cerrado a la red y pon delante Open WebUI, LiteLLM o un proxy inverso con autenticación ([preguntas frecuentes de Ollama](https://docs.ollama.com/faq)).',
          },
          {
            q: '¿Protege --api-key de vLLM todos los endpoints?',
            a: 'No. Según la guía de seguridad de vLLM, la clave solo cubre las rutas bajo /v1, /v2, /inference y /cohere. /invocations, /pooling, /classify, /score, /rerank, /tokenize, /detokenize y /metrics no requieren clave. Usa un proxy inverso que reenvíe solo los endpoints que necesitan tus usuarios ([guía de seguridad de vLLM](https://docs.vllm.ai/en/latest/usage/security/)).',
          },
          {
            q: '¿Cuántos usuarios puede atender una GPU?',
            a: 'No hay una cifra fija. Depende del modelo, la cuantización, la longitud de contexto, la memoria de la GPU y de cuántas personas generan en el mismo momento. Mide tus propios prompts con concurrencia creciente y elige la configuración más pequeña que cumpla tu objetivo de latencia.',
          },
          {
            q: '¿Debe un equipo usar Ollama, llama-server o vLLM?',
            a: 'Ollama es lo más sencillo de gestionar para pocos usuarios simultáneos. llama-server ofrece control explícito de slots y su propio --api-key para un modelo GGUF. vLLM menciona el servicio de alto rendimiento como característica, pero su --api-key deja varios endpoints abiertos, por lo que necesita un proxy delante. Los tres deben escuchar en localhost o en una red privada.',
          },
          {
            q: '¿Puede una empresa usar Open WebUI?',
            a: 'Open WebUI usa su propia licencia. La cláusula 4 prohíbe alterar o eliminar la marca «Open WebUI», salvo que el despliegue tenga como máximo 50 usuarios finales en cualquier periodo móvil de 30 días, tengas permiso por escrito o una licencia empresarial. Lee la [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) y consulta a un abogado si tienes dudas.',
          },
          {
            q: '¿Cómo registro el uso por persona?',
            a: 'Usa el proxy LiteLLM con una clave virtual por persona o equipo; registra el gasto por clave, usuario y equipo y necesita PostgreSQL ([claves virtuales](https://docs.litellm.ai/docs/proxy/virtual_keys)). Sin pasarela, vLLM y llama-server exportan métricas a nivel de servidor, no el uso por persona.',
          },
          {
            q: '¿Necesito Kubernetes para un servidor de equipo?',
            a: 'No. Un solo host con GPU, Docker Compose, un proxy inverso y una pasarela bastan para empezar. Valora Kubernetes solo cuando necesites varios hosts y despliegues automatizados.',
          },
          {
            q: '¿Cumple el RGPD un servidor LLM local de equipo?',
            a: 'El autoalojamiento cambia quién opera el tratamiento, pero el cumplimiento depende de tu configuración, registros, conservación, contratos y base jurídica. No es automático. Esto es información general, no asesoramiento legal; consulta a tu delegado de protección de datos o a un abogado.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Las mejores interfaces para LLM locales](/es/local-llms/best-local-llm-frontends) — Interfaces de chat que puedes poner delante de un motor',
          '[Cuánta VRAM necesita un LLM local](/es/local-llms/how-much-vram-local-llm) — Dimensionamiento de memoria de modelos y contexto',
          '[LLM local privado para datos sensibles](/es/local-llms/private-local-llm-sensitive-data) — Tratamiento de datos cuando los prompts son sensibles',
          '[Cumplimiento normativo empresarial con LLM locales](/es/local-llms/enterprise-compliance-local-llms) — Aspectos regulatorios de los despliegues empresariales',
          '[Escalar LLM locales en la empresa](/es/local-llms/scaling-local-llms-enterprise) — Redundancia y despliegues multihost',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Preguntas frecuentes de Ollama](https://docs.ollama.com/faq) — dirección de enlace, proxy, ajustes de concurrencia, funciones en la nube',
          '[Longitud de contexto de Ollama](https://docs.ollama.com/context-length) — contexto por defecto según la VRAM',
          '[Guía de seguridad de vLLM](https://docs.vllm.ai/en/latest/usage/security/) — límites de la clave API, proxy inverso, nota multiinquilino',
          '[README del servidor de llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key, --parallel, --metrics, /health',
          '[Roles de Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles) — primera cuenta, rol por defecto',
          '[Documentación de SSO de Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC, OAuth, cabecera de confianza',
          '[Guía de escalado de Open WebUI](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite, PostgreSQL, Redis, almacenamiento compartido',
          '[LICENSE de Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE) — cláusula de marca',
          '[Claves virtuales de LiteLLM](https://docs.litellm.ai/docs/proxy/virtual_keys) — claves, seguimiento del gasto, requisito de PostgreSQL',
          '[Guía de producción de LiteLLM](https://docs.litellm.ai/docs/proxy/prod) — clave maestra, PostgreSQL, Redis, workers',
          '[LICENSE de LiteLLM](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT y directorio enterprise',
          '[Módulo proxy de nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering y tiempos de espera',
          '[Versiones de Ollama](https://github.com/ollama/ollama/releases) — v0.40.22, 5 dic 2026',
          '[Versiones de vLLM](https://github.com/vllm-project/vllm/releases) — 0.35.0, 8 dic 2026',
          '[Versiones de llama.cpp](https://github.com/ggml-org/llama.cpp/releases) — b13171, 11 dic 2026',
          '[Versiones de Open WebUI](https://github.com/open-webui/open-webui/releases) — v0.14.0, 7 dic 2026',
          '[Versiones de LiteLLM](https://github.com/BerriAI/litellm/releases) — v1.113.2, 11 dic 2026',
          '[Versiones de nginx](https://github.com/nginx/nginx/releases) — 1.31.11, 9 dic 2026',
          '[Versiones de Prometheus](https://github.com/prometheus/prometheus/releases) — v3.17.0, 11 dic 2026',
          '[Versiones de Grafana](https://github.com/grafana/grafana/releases) — v13.4.0, 8 dic 2026',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: 'خادم LLM محلي للفرق: إعداد مشترك وتحكم في الوصول وأمان',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-ar.webp',
    seoTitle: 'خادم LLM محلي للفرق: الإعداد والوصول والأمان',
    intro: '**يحتاج خادم LLM المشترك للفريق إلى محرك يستمع على localhost أو على شبكة خاصة فقط، وبوابة تتحقق من هوية كل طلب، وجدار حماية لا يفتح شيئاً آخر.** لا توثّق الأسئلة الشائعة لـ Ollama أي مصادقة مدمجة، كما أن الخيار `--api-key` في vLLM يغطي بعض نقاط النهاية فقط، لذا فإن طبقة الأمان عليك أنت بناؤها. يغطي هذا الدليل الوصول والوكيل العكسي ومشاركة GPU وتحديد الحجم والخصوصية لفرق بأي حجم.',
    metaDescription: 'شارك خادم LLM محلياً داخل الفريق: Ollama أو vLLM أو llama-server وOpen WebUI وLiteLLM ووكيل عكسي ومفاتيح API وتحديد حجم GPU.',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**يحتاج خادم LLM المشترك للفريق إلى محرك يستمع على localhost أو على شبكة خاصة فقط، وبوابة تتحقق من هوية كل طلب، وجدار حماية لا يفتح شيئاً آخر.** لا توثّق الأسئلة الشائعة لـ Ollama أي مصادقة مدمجة، كما أن الخيار `--api-key` في vLLM يغطي بعض نقاط النهاية فقط.',
    audience: 'المهندسون وفرق تقنية المعلومات الذين يشغّلون خادم LLM محلياً مشتركاً لزملائهم',
    readTime: '11 دقيقة للقراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'نشر الفرق',
    targetKeywords: [
      'خادم llm محلي للفرق',
      'خادم llm للشركات الصغيرة',
      'llm محلي لفريق صغير',
      'متطلبات خادم llm',
      'llm مستضاف ذاتياً للفرق',
    ],
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'ما المنافذ ونقاط النهاية التي يجب ألا تُكشف أبداً؟',
        anchor: '#security',
      },
      {
        label: 'ما المكونات التي يحتاجها إعداد فريق مشترك؟',
        anchor: '#architecture',
      },
      {
        label: 'كيف تضيف المصادقة والوصول لكل مستخدم؟',
        anchor: '#auth',
      },
      {
        label: 'كيف تشغّل محركاً يستمع على localhost فقط؟',
        anchor: '#launch',
      },
      {
        label: 'كيف تضع nginx في المقدمة لـ TLS وقائمة سماح لنقاط النهاية؟',
        anchor: '#proxy',
      },
      {
        label: 'كيف تعمل مشاركة GPU والتزامن؟',
        anchor: '#concurrency',
      },
      {
        label: 'كيف تحدد حجم العتاد لفريق؟',
        anchor: '#sizing',
      },
      {
        label: 'كيف تتتبع الاستخدام وتنسب التكلفة؟',
        anchor: '#metering',
      },
      {
        label: 'ماذا تغيّر الاستضافة الذاتية في الخصوصية وحماية البيانات؟',
        anchor: '#privacy',
      },
      {
        label: 'كيف تشغّل الخادم وتحدّثه؟',
        anchor: '#operations',
      },
      {
        label: 'أخطاء الإعداد الشائعة',
        anchor: '#mistakes',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ينبغي أن يستمع خادم LLM محلي مشترك للفريق على localhost أو على شبكة خاصة فقط، مع بوابة تتحقق من هوية الطلبات بوصفها نقطة الدخول الوحيدة التي يمكن الوصول إليها.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل محرك الذكاء الاصطناعي آلة مزوّدة بوحدة GPU في غرفة خلفية. ليس لها مكتب استقبال خاص بها، فتضيف واحداً: بوابة تتحقق ممن يطلب، وجدار حماية يُبقي الآخرين في الخارج، ولوحة تعرض مقدار استخدام كل شخص.',
          },
        ],
        items: [
          '**لا تكشف منفذ المحرك أبداً.** يجب أن يستمع Ollama (11434) وvLLM وllama-server على `127.0.0.1` أو على واجهة خاصة؛ ولا يكون قابلاً للوصول سوى منفذ الوكيل (443).',
          '**Ollama:** لا توثّق الأسئلة الشائعة أي مصادقة مدمجة، ويرتبط افتراضياً بالعنوان `127.0.0.1:11434`. ضع أمامه بوابة مثل Open WebUI أو LiteLLM.',
          '**vLLM:** يحمي `--api-key` المسارات `/v1` و`/v2` و`/inference` و`/cohere` فقط؛ وتبقى `/invocations` و`/pooling` و`/score` و`/tokenize` و`/metrics` مفتوحة (دليل أمان vLLM).',
          '**llama-server:** يقبل `--api-key` عدة مفاتيح، لكن `/health` عام.',
          '**حسابات لكل شخص:** Open WebUI (أدوار ومجموعات وتسجيل دخول موحّد عبر OIDC). **مفاتيح API وميزانيات لكل شخص:** وكيل LiteLLM (يتطلب PostgreSQL).',
          '**التزامن قرار يخص الذاكرة:** في Ollama تضاعف الطلبات المتوازية ذاكرة السياق بعدد الطلبات المتوازية.',
          '**حدّد الحجم بعدد عمليات التوليد المتزامنة لا بعدد الأشخاص،** وقِس باستخدام مطالباتك أنت. لا يُنشر هنا أي رقم لعدد المستخدمين لكل GPU.',
          '**الخصوصية:** الاستضافة الذاتية تغيّر من يشغّل النموذج، لا ما إذا كانت السجلات وسجل المحادثات تحتوي على بيانات شخصية. هذا ليس استشارة قانونية.',
        ],
      },
      security: {
        id: 'security',
        title: 'ما المنافذ ونقاط النهاية التي يجب ألا تُكشف أبداً؟',
        content: [
          '**القاعدة 1: لا يمكن الوصول إلى أي شيء يتحدث مع GPU من خارج شبكتك الموثوقة.** أبقِ منافذ Ollama وvLLM وllama-server مرتبطة بـ `127.0.0.1` أو بواجهة خاصة، ولا تفتح في جدار الحماية سوى منفذ الوكيل.',
          '**Ollama:** يرتبط افتراضياً بـ `127.0.0.1:11434`، ويغيّر `OLLAMA_HOST` عنوان الربط ([الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq)). تبيّن الأسئلة الشائعة كيفية إتاحته خلف وكيل مثل nginx، لكنها لا توثّق أي خيار لمفتاح API أو لتسجيل الدخول؛ لذا اعتبر أي منفذ Ollama يمكن الوصول إليه مفتوحاً لكل من يستطيع الاتصال. يؤدي `OLLAMA_HOST=0.0.0.0` إلى نشر الواجهة البرمجية على جميع واجهات المضيف.',
          '**vLLM:** يصادق `--api-key` (أو `VLLM_API_KEY`) على المسارات الواقعة تحت `/v1` و`/v2` و`/inference` و`/cohere` فقط. وفق [دليل أمان vLLM](https://docs.vllm.ai/en/latest/usage/security/) لا تتطلب `/invocations` و`/pooling` و`/classify` و`/score` و`/rerank` و`/tokenize` و`/detokenize` و`/metrics` مفتاحاً، كما توفر `/invocations` الاستدلال نفسه الذي توفره `/v1`. يوصي الدليل بوكيل عكسي لا يسمح إلا بنقاط النهاية التي يحتاجها مستخدموك.',
          '**llama-server:** يستمع افتراضياً على `127.0.0.1`؛ يقبل `--api-key` قائمة مفاتيح مفصولة بفواصل، ويقرأ `--api-key-file` المفاتيح من ملف؛ و`/health` عام ([README خادم llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Open WebUI:** أول حساب يُنشأ على نسخة جديدة يصبح مسؤولاً تلقائياً، لذا أنشئه بنفسك قبل أن يصبح الوصول إلى النسخة ممكناً. يحصل المسجَّلون الجدد على الدور المحدد في `DEFAULT_USER_ROLE`؛ وتذكر الوثائق أن القيمة الافتراضية هي `pending` ([أدوار Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles)).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'كل منفذ منشور هو سطح هجوم. بعد الإعداد، تحقق من جهاز خارج شبكتك أن المنفذ 443 وحده يستجيب. ووفق دليل أمان vLLM يجب ألا يكون الوصول إلى منافذ الاستدلال الموزع (torch.distributed ونقل ذاكرة KV المؤقتة) ممكناً إلا من مضيفين موثوقين.',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'ما المكونات التي يحتاجها إعداد فريق مشترك؟',
        content: [
          '**أربع طبقات، كل منها قابلة للاستبدال:** محرك الاستدلال على مضيف GPU، وبوابة أو وكيل عكسي يتحقق من الهوية، وواجهة دردشة اختيارية للزملاء غير التقنيين، والمقاييس مع السجلات. الإصدارات وتواريخ الصدور مأخوذة من صفحة GitHub Releases لكل مشروع.',
          '**Ollama** (v0.40.22، 05‏/12‏/2026) مناسب لإدارة نماذج بسيطة لعدد قليل من المستخدمين المتزامنين. **llama-server** (بناء b13171 من llama.cpp، 11‏/12‏/2026) مناسب لنموذج GGUF واحد مع تحكم صريح في الفتحات (slots) ومفتاح `--api-key` خاص به. ويذكر **vLLM** (0.35.0، 08‏/12‏/2026) الخدمة عالية الإنتاجية بوصفها ميزة في ملف README الخاص به.',
          '**تنبيه تعدد المستأجرين:** لا يعزل vLLM المستأجرين الذين يتشاركون عملية خادم واحدة؛ إذ تُجدول الطلبات معاً وتتشارك الذاكرة المؤقتة ([دليل أمان vLLM](https://docs.vllm.ai/en/latest/usage/security/)). إذا كان لا بد من فصل الفرق، فشغّل نسخة لكل فريق خلف بوابة.',
        ],
        columns: [
          'الأداة',
          'عنوان الاستماع الافتراضي',
          'المصادقة المدمجة',
          'إعداد مهم للفرق',
        ],
        rows: [
          {
            'الأداة': 'Ollama v0.40.22 (05‏/12‏/2026)',
            'عنوان الاستماع الافتراضي': '127.0.0.1:11434',
            'المصادقة المدمجة': 'غير موثقة في الأسئلة الشائعة',
            'إعداد مهم للفرق': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            'الأداة': 'llama-server (b13171, 11‏/12‏/2026)',
            'عنوان الاستماع الافتراضي': '127.0.0.1',
            'المصادقة المدمجة': '--api-key (/health يبقى عاماً)',
            'إعداد مهم للفرق': '--parallel (الفتحات)',
          },
          {
            'الأداة': 'vLLM 0.35.0 (08‏/12‏/2026)',
            'عنوان الاستماع الافتراضي': 'يُحدَّد بـ --host',
            'المصادقة المدمجة': '--api-key، مسارات /v1 فقط',
            'إعداد مهم للفرق': 'نسخة واحدة لكل مستأجر',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: 'كيف تضيف المصادقة والوصول لكل مستخدم؟',
        content: [
          '**الخيار A: Open WebUI أمام أي محرك (حسابات لكل شخص).** يوفر Open WebUI v0.14.0 (07‏/12‏/2026) أدوار النظام `admin` و`user` و`pending`، ومجموعات بصلاحيات، وLDAP، وتسجيل دخول موحّداً عبر OAuth/OIDC مع مزوّد OIDC واحد في كل مرة ([وثائق SSO](https://docs.openwebui.com/features/authentication-access/auth/sso)). ويصل إلى Ollama عبر `OLLAMA_BASE_URL`. يخزّن البيانات افتراضياً في SQLite؛ وتعدّ الوثائق ذلك مقبولاً لنسخة واحدة على تخزين SSD محلي، بينما تحتاج النسخ المتعددة إلى PostgreSQL وRedis وتخزين ملفات مشترك ([وثائق التوسع](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**الخيار B: وكيل LiteLLM (مفاتيح API وميزانيات لكل شخص).** يصدر LiteLLM v1.113.2 (11‏/12‏/2026) مفاتيح افتراضية عبر `/key/generate` ويتتبع الإنفاق لكل مفتاح ومستخدم وفريق. ويتطلب قاعدة بيانات PostgreSQL ومفتاحاً رئيسياً يبدأ بـ `sk-` ([المفاتيح الافتراضية](https://docs.litellm.ai/docs/proxy/virtual_keys)، [دليل الإنتاج](https://docs.litellm.ai/docs/proxy/prod)). الشيفرة الواقعة خارج المجلد `enterprise/` مرخّصة بترخيص MIT؛ ولهذا المجلد ترخيص خاص به ([LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)).',
          '**الخيار C: مفتاح `--api-key` مشترك واحد مع وكيل (أصغر إعداد).** توثّق vLLM وllama-server مفاتيح API، لا حسابات مستخدمين أو مجموعات أو تسجيل دخول موحّداً. لا يحدد المفتاح هوية شخص إلا إذا أصدرت مفتاحاً لكل شخص وسجّلت أي مفتاح قدّم كل طلب.',
          '**التحقق من ترخيص Open WebUI:** يأتي بترخيص خاص به. يحظر البند 4 تغيير علامة "Open WebUI" أو إزالتها أو استبدالها، إلا إذا كان عدد المستخدمين النهائيين في النشر لا يتجاوز 50 في أي فترة متحركة من 30 يوماً، أو حصلت على إذن كتابي، أو كنت تملك ترخيصاً للمؤسسات ([LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)). اقرأه قبل تغيير العلامة. هذا ليس استشارة قانونية.',
        ],
      },
      launch: {
        id: 'launch',
        title: 'كيف تشغّل محركاً يستمع على localhost فقط؟',
        content: [
          '**مثال باستخدام vLLM.** تشغّل الأوامر الخادم على localhost مع مفتاح API، وتنتظر حتى يصبح جاهزاً، ثم تُظهر أن الطلب بدون المفتاح يُرفض وأن `/metrics` غير محمي بالمفتاح. اضبط `MODEL_ID` على معرّف نموذج حقيقي يتسع له ذاكرة GPU لديك قبل التشغيل.',
          '**Ollama وllama-server:** أبقِ عنوان الربط الافتراضي، ودع البوابة (Open WebUI أو LiteLLM) تعمل على المضيف نفسه أو تصل إلى المحرك عبر شبكة خاصة. إذا كان المحرك على مضيف GPU منفصل، فاربطه بالعنوان الخاص لذلك المضيف واسمح في جدار الحماية بعنوان IP الخاص بالبوابة فقط.',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: 'كيف تضع nginx في المقدمة لـ TLS وقائمة سماح لنقاط النهاية؟',
        content: [
          '**الهدف:** TLS وحد للمعدل وقائمة سماح تمرّر `/v1/` فقط، وهو المسار الذي يغطيه `--api-key` في vLLM. كل ما عدا ذلك يعيد 404. يؤدي إيقاف `proxy_buffering` إلى تمرير الرموز (tokens) المتدفقة فور وصولها ([وحدة proxy في nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). صدر nginx 1.31.11 في 09‏/12‏/2026.',
          'الملف التالي قالب: استبدل اسم الخادم ومسارات الشهادات، واضبط حد المعدل والمهلة بحسب حملك الفعلي. يجب أن يجمع Prometheus مقاييس `/metrics` مباشرة من `127.0.0.1:8000` أو من عنوان خاص، وليس عبر هذا الخادم العام أبداً.',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'كيف تعمل مشاركة GPU والتزامن؟',
        content: [
          '**Ollama:** يحدد `OLLAMA_NUM_PARALLEL` عدد الطلبات المتوازية لكل نموذج محمّل؛ وتقول الأسئلة الشائعة إن الواجهات الخلفية غير MLX على Metal تستخدم القيمة 1 افتراضياً. تزيد الطلبات المتوازية حجم السياق بعدد الطلبات المتوازية، فمثلاً سياق 2K مع 4 طلبات متوازية يصبح 8K ويحتاج إلى ذاكرة أكبر. يحدّ `OLLAMA_MAX_QUEUE` (الافتراضي 512) من الطلبات المنتظرة، وبعده يرد Ollama بالرمز 503. وقيمة `OLLAMA_MAX_LOADED_MODELS` الافتراضية هي 3 أضعاف عدد وحدات GPU ([الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq)).',
          '**عدة وحدات GPU:** يحمّل Ollama النموذج على وحدة GPU واحدة إذا اتسع لها، وإلا وزّعه على جميع الوحدات. سياقه الافتراضي 4k عند أقل من 24 GiB من VRAM، و32k من 24 إلى 48 GiB، و256k من 48 GiB؛ وتنصح الوثائق بما لا يقل عن 64000 رمز للوكلاء وأدوات البرمجة ([طول السياق](https://docs.ollama.com/context-length)).',
          '**llama-server:** يحدد `--parallel` عدد الفتحات (الافتراضي: تلقائي)، والدفعات المستمرة مفعّلة افتراضياً ([README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**نموذج واحد لكل حمل عمل:** عندما لا يتسع نموذجان معاً في الذاكرة، يضع Ollama الطلبات في قائمة الانتظار حتى يمكن تحميل النموذج الثاني. في أحمال العمل المختلطة، امنح كل حمل ثقيل وحدة GPU أو نسخة خاصة به.',
        ],
      },
      sizing: {
        id: 'sizing',
        title: 'كيف تحدد حجم العتاد لفريق؟',
        content: [
          '**الخطوة 1: عُدّ عمليات التوليد المتزامنة لا الأشخاص.** نادراً ما يرسل عشرة زملاء عشر مطالبات في الثانية نفسها. سجّل الاستخدام الفعلي لمدة أسبوع (انظر قياس الاستخدام أدناه) قبل أن تشتري.',
          '**الخطوة 2: الذاكرة هي الأوزان مضافاً إليها ذاكرة السياق المؤقتة لكل طلب متواز.** حمّل النموذج المرشح واقرأ `ollama ps`: يعرض الحجم وتقسيم CPU/GPU والسياق المستخدم؛ والهدف هو 100% GPU. راجع [مقدار VRAM الذي يحتاجه LLM محلي](/ar/local-llms/how-much-vram-local-llm).',
          '**الخطوة 3: قِس باستخدام مطالباتك الخاصة.** أعد تشغيل عينة من المطالبات الحقيقية بتزامن متزايد وسجّل الزمن حتى أول رمز، والرموز في الثانية لكل تدفق، وأبطأ 5% من الطلبات. اختر أصغر إعداد يحقق هدف زمن الاستجابة عند ذروتك المقيسة. لا تنشر PromptQuorum رقماً لعدد المستخدمين لكل GPU لأنه يعتمد على النموذج والتكميم وطول السياق وGPU ومزيج المطالبات.',
          '**الخطوة 4: التكلفة.** التكلفة الشهرية = سعر العتاد مقسوماً على أشهر الاستخدام + متوسط الاستهلاك بالكيلوواط × الساعات × سعر الكيلوواط ساعة لديك + وقت الإدارة. قارنها بأعداد الرموز التي قِستها وفق قائمة أسعار مزوّد السحابة الحالية. استخدم عروض أسعار حديثة؛ فالأسعار تتغير.',
          '**الخطوة 5: التكرار الاحتياطي.** مضيف GPU واحد هو نقطة فشل وحيدة. أضف نسخة ثانية خلف الوكيل (كتلة `upstream` في nginx) عندما تبرر كلفة التوقف شراء العتاد.',
        ],
      },
      metering: {
        id: 'metering',
        title: 'كيف تتتبع الاستخدام وتنسب التكلفة؟',
        content: [
          '**مصدر الأرقام:** يوفر vLLM مقاييس Prometheus عند `/metrics`، وهو ما يصنّفه دليل أمانه ضمن نقاط النهاية غير الموثّقة، لذا اجمعها من الشبكة الداخلية فقط. لا يقدم llama-server المقاييس إلا إذا بدأ التشغيل بالخيار `--metrics`. ويسجل LiteLLM الإنفاق لكل مفتاح ومستخدم وفريق. يجمع Prometheus v3.17.0 (11‏/12‏/2026) البيانات ويعرضها Grafana v13.4.0 (08‏/12‏/2026).',
          '**Showback مقابل chargeback:** يبلّغ showback عن الاستخدام لكل شخص أو قسم دون فوترة؛ أما chargeback فيفوتره. حدّد السياسة قبل بناء التقارير.',
          '**ما الذي تضع له تنبيهات:** طول قائمة الانتظار، وأخطاء الطلبات، والزمن حتى أول رمز، وذاكرة GPU. تأتي عتبات التنبيه من قياساتك الخاصة في خطوة تحديد الحجم.',
          '**أبقِ السجلات مختصرة:** تكفي العدادات لكل مفتاح لنسب التكلفة؛ أما تسجيل المطالبات كاملة فهو قرار مستقل تترتب عليه آثار على الخصوصية (القسم التالي).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'ماذا تغيّر الاستضافة الذاتية في الخصوصية وحماية البيانات؟',
        content: [
          '**الآلية:** مع محرك مستضاف ذاتياً، تنتقل المطالبات من أجهزة زملائك إلى خادمك الخاص عبر شبكتك بدلاً من الانتقال إلى مزوّد ذكاء اصطناعي سحابي. وما إذا كانت البيانات تغادر نطاق سيطرتك يظل يعتمد على كل مكوّن آخر تفعّله: خيارات النماذج السحابية، أو البحث على الويب أو إضافات الأدوات في واجهة الدردشة، أو تنزيلات النماذج، ومكان تخزين السجلات والنسخ الاحتياطية.',
          '**Ollama:** يمكن إيقاف الميزات السحابية عبر `OLLAMA_NO_CLOUD=1` أو `disable_ollama_cloud` في `server.json` ([الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq)). راجع الإعدادات المماثلة في كل أداة أخرى تضيفها.',
          '**البيانات الشخصية داخل نظامك:** قد يحتوي سجل المحادثات وسجلات المطالبات وسجلات الاستخدام على بيانات شخصية. من النقاط التي ينبغي حسمها عادة: من يحق له قراءتها (لدى Open WebUI إعداد يمنع المسؤولين من فتح محادثات المستخدمين الآخرين)، ومدة الاحتفاظ بها، ومكان نسخها احتياطياً، وكيفية التعامل مع طلب الحذف.',
          '**القانون:** الاستضافة الذاتية تغيّر من يشغّل المعالجة؛ لكنها وحدها لا تحدد ما إذا كان قانون حماية البيانات، مثل نظام حماية البيانات الشخصية (PDPL) في السعودية أو اللائحة الأوروبية GDPR، مستوفى. أما قواعد بيانات الموظفين وإشراك ممثلي العاملين وعقود المعالجة فتعتمد على بلدك وشركتك.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'هذا القسم معلومات عامة وليس استشارة قانونية. اسأل مسؤول حماية البيانات لديك أو محامياً قبل معالجة بيانات شخصية.',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: 'كيف تشغّل الخادم وتحدّثه؟',
        content: [
          '**ثبّت الإصدارات وحدّث عن قصد.** تصدر المشاريع المذكورة هنا إصدارات جديدة بشكل متكرر (انظر تواريخ الإصدار أعلاه). ثبّت وسوم صور الحاويات، واقرأ ملاحظات الإصدار، واختبر الترقية على نسخة قبل أن تصل إلى زملائك.',
          '**انسخ احتياطياً ما لا يمكنك تنزيله مجدداً.** يمكن إعادة تنزيل أوزان النماذج؛ احتفظ بنسخ من إعداداتك وقاعدة بيانات البوابة (PostgreSQL مع LiteLLM؛ ملف SQLite أو PostgreSQL مع Open WebUI) وإعدادات الوكيل. تحذّر وثائق Open WebUI من استخدام SQLite على تخزين شبكي ([وثائق التوسع](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**تبديل النماذج:** حمّل النموذج الجديد على نسخة ثانية، واختبره، ثم غيّر الوجهة (upstream) في الوكيل. لا تفترض أن خادماً قيد التشغيل يستطيع تبديل النماذج دون توقف ما لم تنص وثائقه على ذلك.',
          '**Kubernetes اختياري.** يكفي Docker Compose على مضيف واحد للبدء. يصف دليل الإنتاج لـ LiteLLM عاملاً واحداً لكل pod إذا استخدمت Kubernetes ([دليل الإنتاج](https://docs.litellm.ai/docs/proxy/prod)).',
          '**لا تنشر نقاط فحص الصحة.** نقطة `/health` في llama-server عامة بحكم التصميم؛ أبقِها في الشبكة الداخلية ودع الوكيل يعيد 404 لها.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'أخطاء الإعداد الشائعة',
        items: [
          'ضبط `OLLAMA_HOST=0.0.0.0` على مضيف له عنوان IP عام، ما ينشر واجهة برمجية بلا تسجيل دخول.',
          'الاعتماد على `--api-key` في vLLM وحده بينما تبقى `/invocations` و`/pooling` و`/tokenize` و`/metrics` قابلة للوصول.',
          'ترك أول حساب في Open WebUI دون أن يطالب به أحد، فيصبح أول زائر هو المسؤول.',
          'تحديد الحجم بعدد الأشخاص بدلاً من عمليات التوليد المتزامنة، ثم رفع `OLLAMA_NUM_PARALLEL` حتى لا يعود السياق يتسع في VRAM.',
          'مفتاح API واحد مشترك للجميع دون سجل للطلبات، فلا يمكن التمييز بين أحد ولا إلغاء مفتاحه.',
          'تسجيل المطالبات كاملة دون مدة احتفاظ، ونسيان أن السجلات بيانات شخصية.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يملك Ollama مصادقة مدمجة؟',
            a: 'توثّق الأسئلة الشائعة لـ Ollama الربط بالعنوان 127.0.0.1:11434 وإتاحته عبر وكيل، لكنها لا توثّق أي خيار لمفتاح API أو لتسجيل الدخول. أبقِ المنفذ مغلقاً أمام الشبكة وضع أمامه Open WebUI أو LiteLLM أو وكيلاً عكسياً يتحقق من الهوية ([الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq)).',
          },
          {
            q: 'هل يحمي --api-key في vLLM كل نقطة نهاية؟',
            a: 'لا. وفق دليل أمان vLLM، يغطي المفتاح المسارات الواقعة تحت /v1 و/v2 و/inference و/cohere فقط. أما /invocations و/pooling و/classify و/score و/rerank و/tokenize و/detokenize و/metrics فلا تتطلب مفتاحاً. استخدم وكيلاً عكسياً لا يمرّر سوى نقاط النهاية التي يحتاجها مستخدموك ([دليل أمان vLLM](https://docs.vllm.ai/en/latest/usage/security/)).',
          },
          {
            q: 'كم مستخدماً يمكن لـ GPU واحدة خدمتهم؟',
            a: 'لا يوجد رقم ثابت. يعتمد ذلك على النموذج والتكميم وطول السياق وذاكرة GPU وعدد الأشخاص الذين يولّدون في اللحظة نفسها. قِس مطالباتك الخاصة بتزامن متزايد واختر أصغر إعداد يحقق هدف زمن الاستجابة.',
          },
          {
            q: 'هل يستخدم الفريق Ollama أم llama-server أم vLLM؟',
            a: 'Ollama هو الأبسط إدارةً لعدد قليل من المستخدمين المتزامنين. يوفر llama-server تحكماً صريحاً في الفتحات ومفتاح --api-key خاصاً به لنموذج GGUF واحد. يذكر vLLM الخدمة عالية الإنتاجية بوصفها ميزة، لكن --api-key فيه يترك عدة نقاط نهاية مفتوحة، لذا يحتاج إلى وكيل أمامه. وينبغي أن تستمع الثلاثة على localhost أو على شبكة خاصة.',
          },
          {
            q: 'هل تستطيع شركة استخدام Open WebUI؟',
            a: 'يستخدم Open WebUI ترخيصاً خاصاً به. يحظر البند 4 تغيير علامة "Open WebUI" أو إزالتها، إلا إذا كان عدد المستخدمين النهائيين في النشر لا يتجاوز 50 في أي فترة متحركة من 30 يوماً، أو كان لديك إذن كتابي أو ترخيص للمؤسسات. اقرأ [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) واسأل محامياً إذا لم تكن متأكداً.',
          },
          {
            q: 'كيف أتتبع الاستخدام لكل شخص؟',
            a: 'استخدم وكيل LiteLLM مع مفتاح افتراضي لكل شخص أو فريق؛ فهو يتتبع الإنفاق لكل مفتاح ومستخدم وفريق ويحتاج إلى PostgreSQL ([المفاتيح الافتراضية](https://docs.litellm.ai/docs/proxy/virtual_keys)). وبدون بوابة، يصدّر vLLM وllama-server مقاييس على مستوى الخادم لا الاستخدام لكل شخص.',
          },
          {
            q: 'هل أحتاج إلى Kubernetes لخادم الفريق؟',
            a: 'لا. يكفي مضيف GPU واحد مع Docker Compose ووكيل عكسي وبوابة للبدء. فكّر في Kubernetes فقط عندما تحتاج إلى عدة مضيفين وعمليات نشر آلية.',
          },
          {
            q: 'هل خادم LLM المحلي للفريق متوافق مع GDPR؟',
            a: 'الاستضافة الذاتية تغيّر من يشغّل المعالجة، لكن الامتثال يعتمد على إعدادك وسجلاتك ومدة الاحتفاظ والعقود والأساس القانوني. وهو ليس تلقائياً. هذه معلومات عامة وليست استشارة قانونية؛ اسأل مسؤول حماية البيانات لديك أو محامياً.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل واجهات LLM المحلية](/ar/local-llms/best-local-llm-frontends) — واجهات دردشة يمكن وضعها أمام المحرك',
          '[مقدار VRAM الذي يحتاجه LLM محلي](/ar/local-llms/how-much-vram-local-llm) — تحديد حجم الذاكرة للنماذج والسياق',
          '[LLM محلي خاص للبيانات الحساسة](/ar/local-llms/private-local-llm-sensitive-data) — التعامل مع البيانات عندما تكون المطالبات حساسة',
          '[الامتثال المؤسسي مع LLM المحلية](/ar/local-llms/enterprise-compliance-local-llms) — اعتبارات تنظيمية لعمليات النشر في الشركات',
          '[توسيع LLM المحلية في المؤسسات](/ar/local-llms/scaling-local-llms-enterprise) — التكرار الاحتياطي والنشر على عدة مضيفين',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq) — عنوان الربط، الوكيل، إعدادات التزامن، الميزات السحابية',
          '[طول السياق في Ollama](https://docs.ollama.com/context-length) — السياق الافتراضي بحسب VRAM',
          '[دليل أمان vLLM](https://docs.vllm.ai/en/latest/usage/security/) — حدود مفتاح API، الوكيل العكسي، ملاحظة تعدد المستأجرين',
          '[README خادم llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key، --parallel، --metrics، /health',
          '[أدوار Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles) — أول حساب، الدور الافتراضي',
          '[وثائق SSO في Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC وOAuth والترويسة الموثوقة',
          '[دليل التوسع في Open WebUI](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite وPostgreSQL وRedis والتخزين المشترك',
          '[LICENSE في Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE) — بند العلامة التجارية',
          '[المفاتيح الافتراضية في LiteLLM](https://docs.litellm.ai/docs/proxy/virtual_keys) — المفاتيح، تتبع الإنفاق، متطلب PostgreSQL',
          '[دليل الإنتاج في LiteLLM](https://docs.litellm.ai/docs/proxy/prod) — المفتاح الرئيسي، PostgreSQL، Redis، العمال',
          '[LICENSE في LiteLLM](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT ومجلد enterprise',
          '[وحدة proxy في nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering والمهلات',
          '[إصدارات Ollama](https://github.com/ollama/ollama/releases) — v0.40.22، 05‏/12‏/2026',
          '[إصدارات vLLM](https://github.com/vllm-project/vllm/releases) — 0.35.0، 08‏/12‏/2026',
          '[إصدارات llama.cpp](https://github.com/ggml-org/llama.cpp/releases) — b13171، 11‏/12‏/2026',
          '[إصدارات Open WebUI](https://github.com/open-webui/open-webui/releases) — v0.14.0، 07‏/12‏/2026',
          '[إصدارات LiteLLM](https://github.com/BerriAI/litellm/releases) — v1.113.2، 11‏/12‏/2026',
          '[إصدارات nginx](https://github.com/nginx/nginx/releases) — 1.31.11، 09‏/12‏/2026',
          '[إصدارات Prometheus](https://github.com/prometheus/prometheus/releases) — v3.17.0، 11‏/12‏/2026',
          '[إصدارات Grafana](https://github.com/grafana/grafana/releases) — v13.4.0، 08‏/12‏/2026',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: 'Servidor LLM local para equipes: configuração compartilhada, controle de acesso e segurança',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-pt.webp',
    seoTitle: 'Servidor LLM local para equipes: acesso e segurança',
    intro: '**Um servidor LLM compartilhado para uma equipe precisa de um motor que escute apenas em localhost ou em uma rede privada, um gateway que autentique cada requisição e um firewall que não abra mais nada.** O FAQ do Ollama não documenta autenticação integrada, e o `--api-key` do vLLM cobre apenas parte dos endpoints, então a camada de segurança fica por sua conta. Este guia aborda acesso, proxy reverso, compartilhamento de GPU, dimensionamento e privacidade para equipes de qualquer tamanho.',
    metaDescription: 'Compartilhe um servidor LLM local na equipe: Ollama, vLLM ou llama-server, Open WebUI, LiteLLM, proxy reverso, chaves de API e dimensionamento de GPU.',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**Um servidor LLM compartilhado para uma equipe precisa de um motor que escute apenas em localhost ou em uma rede privada, um gateway que autentique cada requisição e um firewall que não abra mais nada.** O FAQ do Ollama não documenta autenticação integrada, e o `--api-key` do vLLM cobre apenas parte dos endpoints.',
    audience: 'Engenheiros e equipes de TI que operam um servidor LLM local compartilhado para colegas',
    readTime: '11 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'Implantação para equipes',
    targetKeywords: [
      'servidor llm local para equipes',
      'servidor llm para pequena empresa',
      'llm local para equipe pequena',
      'requisitos de servidor llm',
      'llm auto-hospedado para equipes',
    ],
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Quais portas e endpoints nunca devem ser expostos?',
        anchor: '#security',
      },
      {
        label: 'De quais componentes uma configuração compartilhada para equipes precisa?',
        anchor: '#architecture',
      },
      {
        label: 'Como adicionar autenticação e acesso por usuário?',
        anchor: '#auth',
      },
      {
        label: 'Como iniciar um motor que escuta apenas em localhost?',
        anchor: '#launch',
      },
      {
        label: 'Como colocar o nginx na frente para TLS e uma lista de endpoints permitidos?',
        anchor: '#proxy',
      },
      {
        label: 'Como funcionam o compartilhamento de GPU e a concorrência?',
        anchor: '#concurrency',
      },
      {
        label: 'Como dimensionar o hardware para uma equipe?',
        anchor: '#sizing',
      },
      {
        label: 'Como acompanhar o uso e atribuir custos?',
        anchor: '#metering',
      },
      {
        label: 'O que a auto-hospedagem muda para a privacidade e a LGPD?',
        anchor: '#privacy',
      },
      {
        label: 'Como operar e atualizar o servidor?',
        anchor: '#operations',
      },
      {
        label: 'Erros comuns de configuração',
        anchor: '#mistakes',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Um servidor LLM local compartilhado por uma equipe deve escutar apenas em localhost ou em uma rede privada, com um gateway que autentique as requisições como única entrada acessível.',
          },
          {
            type: 'plain-terms',
            text: 'Pense no motor de IA como uma máquina com GPU em uma sala dos fundos. Ela não tem recepção própria, então você cria uma: um gateway que confere quem está pedindo, um firewall que mantém os outros do lado de fora e um painel que mostra quanto cada pessoa usa.',
          },
        ],
        items: [
          '**Nunca exponha a porta do motor.** Ollama (11434), vLLM e llama-server devem escutar em `127.0.0.1` ou em uma interface privada; apenas a porta do proxy (443) fica acessível.',
          '**Ollama:** o FAQ não documenta autenticação integrada e, por padrão, ele escuta em `127.0.0.1:11434`. Coloque na frente um gateway como Open WebUI ou LiteLLM.',
          '**vLLM:** `--api-key` protege apenas os caminhos `/v1`, `/v2`, `/inference` e `/cohere`; `/invocations`, `/pooling`, `/score`, `/tokenize` e `/metrics` continuam abertos (guia de segurança do vLLM).',
          '**llama-server:** `--api-key` aceita várias chaves, mas `/health` é público.',
          '**Contas por pessoa:** Open WebUI (papéis, grupos, login único OIDC). **Chaves de API e orçamentos por pessoa:** proxy LiteLLM (requer PostgreSQL).',
          '**Concorrência é uma decisão de memória:** no Ollama, requisições paralelas multiplicam a memória do contexto pelo número de requisições paralelas.',
          '**Dimensione por gerações simultâneas, não pelo número de pessoas,** e meça com seus próprios prompts. Nenhum número de usuários por GPU é publicado aqui.',
          '**Privacidade:** a auto-hospedagem muda quem executa o modelo, não o fato de logs e históricos de chat conterem dados pessoais. Isto não é aconselhamento jurídico.',
        ],
      },
      security: {
        id: 'security',
        title: 'Quais portas e endpoints nunca devem ser expostos?',
        content: [
          '**Regra 1: nada que fale com a GPU fica acessível de fora da sua rede confiável.** Mantenha as portas de Ollama, vLLM e llama-server vinculadas a `127.0.0.1` ou a uma interface privada e abra no firewall apenas a porta do proxy.',
          '**Ollama:** escuta em `127.0.0.1:11434` por padrão, e `OLLAMA_HOST` altera o endereço de escuta ([FAQ do Ollama](https://docs.ollama.com/faq)). O FAQ mostra como expô-lo atrás de um proxy como o nginx, mas não documenta nenhuma opção de chave de API nem de login; portanto, trate toda porta do Ollama acessível como aberta a qualquer pessoa que consiga se conectar. `OLLAMA_HOST=0.0.0.0` publica a API em todas as interfaces do host.',
          '**vLLM:** `--api-key` (ou `VLLM_API_KEY`) autentica apenas caminhos sob `/v1`, `/v2`, `/inference` e `/cohere`. Segundo o [guia de segurança do vLLM](https://docs.vllm.ai/en/latest/usage/security/), `/invocations`, `/pooling`, `/classify`, `/score`, `/rerank`, `/tokenize`, `/detokenize` e `/metrics` não exigem chave, e `/invocations` oferece a mesma inferência que `/v1`. O guia recomenda um proxy reverso que permita somente os endpoints de que seus usuários precisam.',
          '**llama-server:** escuta em `127.0.0.1` por padrão; `--api-key` aceita uma lista de chaves separadas por vírgula e `--api-key-file` lê chaves de um arquivo; `/health` é público ([README do servidor llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Open WebUI:** a primeira conta criada em uma instância nova se torna administradora automaticamente; crie-a você mesmo antes de a instância ficar acessível. Novos cadastros recebem o papel definido em `DEFAULT_USER_ROLE`; a documentação indica `pending` como padrão ([papéis do Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles)).',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Toda porta publicada é superfície de ataque. Depois da configuração, verifique a partir de uma máquina fora da sua rede que apenas a porta 443 responde. Segundo o guia de segurança do vLLM, portas de inferência distribuída (torch.distributed, transferência de cache KV) devem ser acessíveis somente a partir de hosts confiáveis.',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: 'De quais componentes uma configuração compartilhada para equipes precisa?',
        content: [
          '**Quatro camadas, cada uma substituível:** o motor de inferência no host com GPU, um gateway ou proxy reverso que autentique, uma interface de chat opcional para colegas não técnicos e métricas mais logs. As versões e datas de lançamento vêm da página de GitHub Releases de cada projeto.',
          '**Ollama** (v0.40.22, 5 de dez. de 2026) serve para gerenciamento simples de modelos com poucos usuários simultâneos. **llama-server** (build b13171 do llama.cpp, 11 de dez. de 2026) serve para um modelo GGUF com controle explícito de slots e seu próprio `--api-key`. O **vLLM** (0.35.0, 8 de dez. de 2026) cita serviço de alto desempenho como recurso em seu README.',
          '**Cuidado com multi-inquilino:** o vLLM não isola inquilinos que compartilham um processo de servidor; as requisições são agendadas juntas e compartilham caches ([guia de segurança do vLLM](https://docs.vllm.ai/en/latest/usage/security/)). Se as equipes precisarem ficar separadas, execute uma instância por equipe atrás de um gateway.',
        ],
        columns: [
          'Ferramenta',
          'Endereço de escuta padrão',
          'Autenticação integrada',
          'Ajuste relevante para equipes',
        ],
        rows: [
          {
            Ferramenta: 'Ollama v0.40.22 (5 de dez. de 2026)',
            'Endereço de escuta padrão': '127.0.0.1:11434',
            'Autenticação integrada': 'Não documentada no FAQ',
            'Ajuste relevante para equipes': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            Ferramenta: 'llama-server (b13171, 11 de dez. de 2026)',
            'Endereço de escuta padrão': '127.0.0.1',
            'Autenticação integrada': '--api-key (/health segue público)',
            'Ajuste relevante para equipes': '--parallel (slots)',
          },
          {
            Ferramenta: 'vLLM 0.35.0 (8 de dez. de 2026)',
            'Endereço de escuta padrão': 'Definido com --host',
            'Autenticação integrada': '--api-key, só caminhos /v1',
            'Ajuste relevante para equipes': 'Uma instância por inquilino',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: 'Como adicionar autenticação e acesso por usuário?',
        content: [
          '**Opção A: Open WebUI na frente de qualquer motor (contas por pessoa).** O Open WebUI v0.14.0 (7 de dez. de 2026) tem os papéis de sistema `admin`, `user` e `pending`, grupos com permissões, LDAP e login único OAuth/OIDC com um provedor OIDC por vez ([documentação de SSO](https://docs.openwebui.com/features/authentication-access/auth/sso)). Ele chega ao Ollama por `OLLAMA_BASE_URL`. Por padrão, guarda os dados em SQLite; a documentação considera isso adequado para uma única réplica em SSD local, enquanto várias réplicas exigem PostgreSQL, Redis e armazenamento de arquivos compartilhado ([documentação de escalonamento](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Opção B: proxy LiteLLM (chaves de API e orçamentos por pessoa).** O LiteLLM v1.113.2 (11 de dez. de 2026) emite chaves virtuais por `/key/generate` e registra os gastos por chave, usuário e equipe. Exige um banco PostgreSQL e uma chave mestra que comece com `sk-` ([chaves virtuais](https://docs.litellm.ai/docs/proxy/virtual_keys), [guia de produção](https://docs.litellm.ai/docs/proxy/prod)). O código fora do diretório `enterprise/` tem licença MIT; esse diretório tem licença própria ([LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)).',
          '**Opção C: um `--api-key` compartilhado mais um proxy (configuração mínima).** vLLM e llama-server documentam chaves de API, não contas de usuário, grupos nem login único. Uma chave só identifica uma pessoa se você emitir uma chave por pessoa e registrar qual chave fez cada requisição.',
          '**Verificação de licença do Open WebUI:** ele é distribuído sob licença própria. A cláusula 4 proíbe alterar, remover ou substituir a marca "Open WebUI", a menos que a implantação tenha no máximo 50 usuários finais em qualquer período móvel de 30 dias, você tenha permissão por escrito ou possua uma licença empresarial ([LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)). Leia-a antes de trocar a marca. Isto não é aconselhamento jurídico.',
        ],
      },
      launch: {
        id: 'launch',
        title: 'Como iniciar um motor que escuta apenas em localhost?',
        content: [
          '**Exemplo com vLLM.** Os comandos iniciam o servidor em localhost com uma chave de API, esperam até que esteja pronto e depois mostram que uma requisição sem chave é recusada e que `/metrics` não é protegido pela chave. Antes de executar, defina `MODEL_ID` com o ID de um modelo real que caiba na memória da sua GPU.',
          '**Ollama e llama-server:** mantenha o endereço de escuta padrão e deixe o gateway (Open WebUI ou LiteLLM) rodar no mesmo host ou alcançar o motor por uma rede privada. Se o motor estiver em um host de GPU separado, vincule-o ao endereço privado desse host e permita no firewall apenas o IP do gateway.',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: 'Como colocar o nginx na frente para TLS e uma lista de endpoints permitidos?',
        content: [
          '**Objetivo:** TLS, um limite de taxa e uma lista de permissão que encaminhe somente `/v1/`, o caminho que o `--api-key` do vLLM cobre. Todo o resto retorna 404. Desativar `proxy_buffering` repassa os tokens transmitidos à medida que chegam ([módulo proxy do nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). O nginx 1.31.11 foi lançado em 9 de dez. de 2026.',
          'O arquivo abaixo é um modelo: substitua o nome do servidor e os caminhos dos certificados e ajuste o limite de taxa e o timeout à sua própria carga. O Prometheus deve coletar `/metrics` diretamente em `127.0.0.1:8000` ou em um endereço privado, nunca por este servidor público.',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'Como funcionam o compartilhamento de GPU e a concorrência?',
        content: [
          '**Ollama:** `OLLAMA_NUM_PARALLEL` define as requisições paralelas por modelo carregado; segundo o FAQ, backends diferentes de MLX no Metal usam 1 por padrão. Requisições paralelas aumentam o tamanho do contexto pelo número de requisições paralelas: um contexto de 2K com 4 requisições paralelas vira 8K e exige mais memória. `OLLAMA_MAX_QUEUE` (padrão 512) limita as requisições em fila; acima disso, o Ollama responde 503. `OLLAMA_MAX_LOADED_MODELS` tem como padrão 3 vezes o número de GPUs ([FAQ do Ollama](https://docs.ollama.com/faq)).',
          '**Várias GPUs:** o Ollama carrega um modelo em uma GPU se ele couber nela e, caso contrário, o distribui entre todas as GPUs. O contexto padrão é de 4k abaixo de 24 GiB de VRAM, 32k de 24 a 48 GiB e 256k a partir de 48 GiB; a documentação recomenda pelo menos 64000 tokens para agentes e ferramentas de programação ([tamanho do contexto](https://docs.ollama.com/context-length)).',
          '**llama-server:** `--parallel` define o número de slots (padrão: automático) e o processamento contínuo em lote vem ativado por padrão ([README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Um modelo por carga de trabalho:** quando dois modelos não cabem juntos na memória, o Ollama coloca as requisições em fila até o segundo modelo poder ser carregado. Em cargas mistas, dê a cada carga pesada sua própria GPU ou instância.',
        ],
      },
      sizing: {
        id: 'sizing',
        title: 'Como dimensionar o hardware para uma equipe?',
        content: [
          '**Passo 1: conte as gerações simultâneas, não as pessoas.** Dez colegas raramente enviam dez prompts no mesmo segundo. Registre o uso real por uma semana (veja a medição abaixo) antes de comprar.',
          '**Passo 2: a memória são os pesos mais o cache de contexto de cada requisição paralela.** Carregue seu modelo candidato e leia `ollama ps`: ele mostra o tamanho, a divisão CPU/GPU e o contexto em uso; a meta é 100% GPU. Veja [quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm).',
          '**Passo 3: meça com seus próprios prompts.** Reproduza uma amostra de prompts reais com concorrência crescente e registre o tempo até o primeiro token, os tokens por segundo por fluxo e os 5% de requisições mais lentas. Escolha a menor configuração que cumpra sua meta de latência no seu pico medido. A PromptQuorum não publica um número de usuários por GPU porque ele depende do modelo, da quantização, do tamanho do contexto, da GPU e da mistura de prompts.',
          '**Passo 4: custo.** Custo mensal = preço do hardware dividido pelos meses de uso + consumo médio em kW × horas × seu preço por kWh + tempo de administração. Compare com suas contagens medidas de tokens na tabela de preços atual do seu provedor de nuvem. Use cotações atuais; os preços mudam.',
          '**Passo 5: redundância.** Um único host com GPU é um ponto único de falha. Adicione uma segunda instância atrás do proxy (um bloco `upstream` do nginx) quando o custo de uma indisponibilidade justificar o hardware.',
        ],
      },
      metering: {
        id: 'metering',
        title: 'Como acompanhar o uso e atribuir custos?',
        content: [
          '**De onde vêm os números:** o vLLM expõe métricas do Prometheus em `/metrics`, que seu guia de segurança lista como não autenticadas; por isso, colete-as apenas a partir da rede interna. O llama-server só serve métricas quando iniciado com `--metrics`. O LiteLLM registra os gastos por chave, usuário e equipe. O Prometheus v3.17.0 (11 de dez. de 2026) coleta e o Grafana v13.4.0 (8 de dez. de 2026) exibe.',
          '**Showback ou chargeback:** o showback informa o uso por pessoa ou departamento sem cobrar; o chargeback cobra. Defina a política antes de montar relatórios.',
          '**Em que criar alertas:** tamanho da fila, erros de requisição, tempo até o primeiro token e memória da GPU. Os limites vêm das suas próprias medições na etapa de dimensionamento.',
          '**Mantenha os logs enxutos:** contadores por chave bastam para atribuir custos; registrar prompts completos é outra decisão, com consequências para a privacidade (próxima seção).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'O que a auto-hospedagem muda para a privacidade e a LGPD?',
        content: [
          '**Mecanismo:** com um motor auto-hospedado, os prompts viajam dos dispositivos dos seus colegas até o seu próprio servidor pela sua rede, em vez de irem a um provedor de IA na nuvem. Se os dados saem do seu controle ainda depende de cada outro componente que você ativar: opções de modelos na nuvem, busca na web ou plug-ins de ferramentas na interface de chat, downloads de modelos e onde ficam os logs e os backups.',
          '**Ollama:** os recursos em nuvem podem ser desativados com `OLLAMA_NO_CLOUD=1` ou `disable_ollama_cloud` em `server.json` ([FAQ do Ollama](https://docs.ollama.com/faq)). Revise as configurações equivalentes de cada outra ferramenta que adicionar.',
          '**Dados pessoais no seu próprio sistema:** históricos de chat, logs de prompts e registros de uso podem conter dados pessoais. Normalmente é preciso definir quem pode lê-los (o Open WebUI tem uma configuração que impede administradores de abrir os chats de outros usuários), por quanto tempo são mantidos, onde ficam os backups e como um pedido de exclusão é tratado.',
          '**Direito:** a auto-hospedagem muda quem opera o tratamento; por si só ela não decide se a legislação de proteção de dados, como a LGPD no Brasil ou o GDPR na UE, é cumprida. Regras sobre dados de funcionários, participação de representantes dos trabalhadores e contratos com operadores dependem do seu país e da sua empresa.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Esta seção traz informações gerais e não constitui aconselhamento jurídico. Consulte seu encarregado de proteção de dados (DPO) ou um advogado antes de tratar dados pessoais.',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: 'Como operar e atualizar o servidor?',
        content: [
          '**Fixe versões e atualize de propósito.** Os projetos citados aqui lançam versões com frequência (veja as datas de lançamento acima). Fixe as tags das imagens de contêiner, leia as notas de versão e teste uma atualização em uma cópia antes que ela chegue aos seus colegas.',
          '**Faça backup do que você não pode baixar de novo.** Os pesos dos modelos podem ser baixados novamente; guarde cópias da sua configuração, do banco de dados do gateway (PostgreSQL no LiteLLM; arquivo SQLite ou PostgreSQL no Open WebUI) e da configuração do proxy. A documentação do Open WebUI desaconselha SQLite em armazenamento de rede ([documentação de escalonamento](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**Trocar de modelo:** carregue o novo modelo em uma segunda instância, teste-o e então altere o upstream do proxy. Não presuma que um servidor em execução troca de modelo sem indisponibilidade, a menos que a documentação diga isso.',
          '**Kubernetes é opcional.** Docker Compose em um host basta para começar. O guia de produção do LiteLLM descreve um worker por pod caso você use Kubernetes ([guia de produção](https://docs.litellm.ai/docs/proxy/prod)).',
          '**Não publique endpoints de saúde.** O `/health` do llama-server é público por projeto; mantenha-o na rede interna e faça o proxy responder 404 para ele.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: 'Erros comuns de configuração',
        items: [
          'Definir `OLLAMA_HOST=0.0.0.0` em um host com endereço IP público, o que publica uma API sem login.',
          'Confiar apenas no `--api-key` do vLLM enquanto `/invocations`, `/pooling`, `/tokenize` e `/metrics` continuam acessíveis.',
          'Deixar a primeira conta do Open WebUI sem dono, de modo que o primeiro visitante vire administrador.',
          'Dimensionar pelo número de pessoas em vez de gerações simultâneas e depois aumentar `OLLAMA_NUM_PARALLEL` até o contexto não caber mais na VRAM.',
          'Uma única chave de API compartilhada por todos, sem registro de requisições, de modo que ninguém pode ser distinguido nem revogado.',
          'Registrar prompts completos sem prazo de retenção e esquecer que os logs são dados pessoais.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Ollama tem autenticação integrada?',
            a: 'O FAQ do Ollama documenta a escuta em 127.0.0.1:11434 e a exposição por meio de um proxy, mas nenhuma opção de chave de API ou login. Mantenha a porta fechada para a rede e coloque Open WebUI, LiteLLM ou um proxy reverso com autenticação na frente ([FAQ do Ollama](https://docs.ollama.com/faq)).',
          },
          {
            q: 'O --api-key do vLLM protege todos os endpoints?',
            a: 'Não. Segundo o guia de segurança do vLLM, a chave cobre apenas caminhos sob /v1, /v2, /inference e /cohere. /invocations, /pooling, /classify, /score, /rerank, /tokenize, /detokenize e /metrics não exigem chave. Use um proxy reverso que encaminhe somente os endpoints de que seus usuários precisam ([guia de segurança do vLLM](https://docs.vllm.ai/en/latest/usage/security/)).',
          },
          {
            q: 'Quantos usuários uma GPU atende?',
            a: 'Não há um número fixo. Depende do modelo, da quantização, do tamanho do contexto, da memória da GPU e de quantas pessoas geram no mesmo instante. Meça seus próprios prompts com concorrência crescente e escolha a menor configuração que cumpra sua meta de latência.',
          },
          {
            q: 'Uma equipe deve usar Ollama, llama-server ou vLLM?',
            a: 'O Ollama é o mais simples de gerenciar para poucos usuários simultâneos. O llama-server oferece controle explícito de slots e seu próprio --api-key para um modelo GGUF. O vLLM cita serviço de alto desempenho como recurso, mas seu --api-key deixa vários endpoints abertos, então precisa de um proxy na frente. Os três devem escutar em localhost ou em uma rede privada.',
          },
          {
            q: 'Uma empresa pode usar o Open WebUI?',
            a: 'O Open WebUI usa licença própria. A cláusula 4 proíbe alterar ou remover a marca "Open WebUI", a menos que a implantação tenha no máximo 50 usuários finais em qualquer período móvel de 30 dias, você tenha permissão por escrito ou uma licença empresarial. Leia a [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) e consulte um advogado em caso de dúvida.',
          },
          {
            q: 'Como acompanho o uso por pessoa?',
            a: 'Use o proxy LiteLLM com uma chave virtual por pessoa ou equipe; ele registra os gastos por chave, usuário e equipe e precisa de PostgreSQL ([chaves virtuais](https://docs.litellm.ai/docs/proxy/virtual_keys)). Sem um gateway, vLLM e llama-server exportam métricas em nível de servidor, não o uso por pessoa.',
          },
          {
            q: 'Preciso de Kubernetes para um servidor de equipe?',
            a: 'Não. Um único host com GPU, Docker Compose, um proxy reverso e um gateway bastam para começar. Considere Kubernetes apenas quando precisar de vários hosts e implantações automatizadas.',
          },
          {
            q: 'Um servidor LLM local de equipe está em conformidade com a LGPD?',
            a: 'A auto-hospedagem muda quem opera o tratamento, mas a conformidade depende da sua configuração, dos logs, da retenção, dos contratos e da base legal. Ela não é automática. Estas são informações gerais, não aconselhamento jurídico; consulte seu encarregado de proteção de dados ou um advogado.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhores interfaces para LLMs locais](/pt/local-llms/best-local-llm-frontends) — Interfaces de chat para colocar na frente de um motor',
          '[Quanta VRAM um LLM local precisa](/pt/local-llms/how-much-vram-local-llm) — Dimensionamento de memória de modelos e contexto',
          '[LLM local privado para dados sensíveis](/pt/local-llms/private-local-llm-sensitive-data) — Tratamento de dados quando os prompts são sensíveis',
          '[Conformidade empresarial com LLMs locais](/pt/local-llms/enterprise-compliance-local-llms) — Aspectos regulatórios para implantações em empresas',
          '[Escalar LLMs locais na empresa](/pt/local-llms/scaling-local-llms-enterprise) — Redundância e implantações com vários hosts',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[FAQ do Ollama](https://docs.ollama.com/faq) — endereço de escuta, proxy, ajustes de concorrência, recursos em nuvem',
          '[Tamanho do contexto no Ollama](https://docs.ollama.com/context-length) — contexto padrão por VRAM',
          '[Guia de segurança do vLLM](https://docs.vllm.ai/en/latest/usage/security/) — limites da chave de API, proxy reverso, nota sobre multi-inquilino',
          '[README do servidor llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key, --parallel, --metrics, /health',
          '[Papéis do Open WebUI](https://docs.openwebui.com/features/authentication-access/rbac/roles) — primeira conta, papel padrão',
          '[Documentação de SSO do Open WebUI](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC, OAuth, cabeçalho confiável',
          '[Guia de escalonamento do Open WebUI](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite, PostgreSQL, Redis, armazenamento compartilhado',
          '[LICENSE do Open WebUI](https://github.com/open-webui/open-webui/blob/main/LICENSE) — cláusula de marca',
          '[Chaves virtuais do LiteLLM](https://docs.litellm.ai/docs/proxy/virtual_keys) — chaves, acompanhamento de gastos, requisito de PostgreSQL',
          '[Guia de produção do LiteLLM](https://docs.litellm.ai/docs/proxy/prod) — chave mestra, PostgreSQL, Redis, workers',
          '[LICENSE do LiteLLM](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT e diretório enterprise',
          '[Módulo proxy do nginx](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering e timeouts',
          '[Versões do Ollama](https://github.com/ollama/ollama/releases) — v0.40.22, 5 de dez. de 2026',
          '[Versões do vLLM](https://github.com/vllm-project/vllm/releases) — 0.35.0, 8 de dez. de 2026',
          '[Versões do llama.cpp](https://github.com/ggml-org/llama.cpp/releases) — b13171, 11 de dez. de 2026',
          '[Versões do Open WebUI](https://github.com/open-webui/open-webui/releases) — v0.14.0, 7 de dez. de 2026',
          '[Versões do LiteLLM](https://github.com/BerriAI/litellm/releases) — v1.113.2, 11 de dez. de 2026',
          '[Versões do nginx](https://github.com/nginx/nginx/releases) — 1.31.11, 9 de dez. de 2026',
          '[Versões do Prometheus](https://github.com/prometheus/prometheus/releases) — v3.17.0, 11 de dez. de 2026',
          '[Versões do Grafana](https://github.com/grafana/grafana/releases) — v13.4.0, 8 de dez. de 2026',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    designSkin: 'hub',
    theme: 'Privacy & Business',
    title: '팀을 위한 로컬 LLM 서버: 공유 설정, 접근 제어, 보안',
    heroImage: '/images/local-llm-setup-for-teams-overview-hero-ko.webp',
    seoTitle: '팀용 로컬 LLM 서버: 설정, 접근 제어, 보안 가이드',
    intro: '**팀이 함께 쓰는 LLM 서버에는 localhost 또는 사설 네트워크에서만 수신하는 엔진, 모든 요청을 인증하는 게이트웨이, 그 외에는 아무것도 열지 않는 방화벽이 필요합니다.** Ollama FAQ에는 내장 인증이 문서화되어 있지 않고, vLLM의 `--api-key`는 일부 엔드포인트만 보호합니다. 따라서 보안 계층은 직접 구축해야 합니다. 이 가이드는 모든 규모의 팀을 위해 접근 제어, 리버스 프록시, GPU 공유, 규모 산정, 개인정보 보호를 다룹니다.',
    metaDescription: '로컬 LLM 서버를 팀이 함께 쓰는 방법. Ollama, vLLM, llama-server, Open WebUI, LiteLLM, 리버스 프록시, API 키, GPU 규모 산정을 다룹니다.',
    publishDate: '2026-04-05',
    dateModified: '2026-12-11',
    leadAnswerBlock: '**팀이 함께 쓰는 LLM 서버에는 localhost 또는 사설 네트워크에서만 수신하는 엔진, 모든 요청을 인증하는 게이트웨이, 그 외에는 아무것도 열지 않는 방화벽이 필요합니다.** Ollama FAQ에는 내장 인증이 문서화되어 있지 않고, vLLM의 `--api-key`는 일부 엔드포인트만 보호합니다.',
    audience: '동료를 위해 공유 로컬 LLM 서버를 운영하는 엔지니어와 IT 팀',
    readTime: '11분 읽기',
    educationalLevel: 'Advanced',
    primaryTerm: '팀 배포',
    targetKeywords: [
      '팀 로컬 llm 서버',
      '중소기업 llm 서버',
      '사내 llm 구축',
      'llm 서버 요구 사항',
      '자체 호스팅 llm 팀',
    ],
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: '어떤 포트와 엔드포인트를 절대 노출하면 안 됩니까?',
        anchor: '#security',
      },
      {
        label: '팀 공유 구성에는 어떤 구성 요소가 필요합니까?',
        anchor: '#architecture',
      },
      {
        label: '인증과 사용자별 접근 제어는 어떻게 추가합니까?',
        anchor: '#auth',
      },
      {
        label: 'localhost에서만 수신하는 엔진은 어떻게 시작합니까?',
        anchor: '#launch',
      },
      {
        label: 'TLS와 엔드포인트 허용 목록을 위해 nginx를 앞단에 어떻게 두십니까?',
        anchor: '#proxy',
      },
      {
        label: 'GPU 공유와 동시성은 어떻게 동작합니까?',
        anchor: '#concurrency',
      },
      {
        label: '팀용 하드웨어 규모는 어떻게 산정합니까?',
        anchor: '#sizing',
      },
      {
        label: '사용량은 어떻게 추적하고 비용은 어떻게 배분합니까?',
        anchor: '#metering',
      },
      {
        label: '자체 호스팅은 개인정보 보호와 GDPR에 어떤 영향을 줍니까?',
        anchor: '#privacy',
      },
      {
        label: '서버는 어떻게 운영하고 업데이트합니까?',
        anchor: '#operations',
      },
      {
        label: '흔한 설정 실수',
        anchor: '#mistakes',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '팀이 공유하는 로컬 LLM 서버는 localhost 또는 사설 네트워크에서만 수신하고, 요청을 인증하는 게이트웨이를 접근 가능한 유일한 진입점으로 두는 것이 바람직합니다.',
          },
          {
            type: 'plain-terms',
            text: 'AI 엔진을 뒷방에 있는 GPU가 달린 기계라고 생각해 보십시오. 이 기계에는 자체 접수처가 없으므로 직접 만들어야 합니다. 누가 요청하는지 확인하는 게이트웨이, 다른 사람을 막는 방화벽, 각자의 사용량을 보여 주는 모니터입니다.',
          },
        ],
        items: [
          '**엔진 포트는 절대 노출하지 마십시오.** Ollama(11434), vLLM, llama-server는 `127.0.0.1` 또는 사설 인터페이스에서 수신해야 하며, 접근 가능한 것은 프록시 포트(443)뿐이어야 합니다.',
          '**Ollama:** FAQ에는 내장 인증이 문서화되어 있지 않으며, 기본적으로 `127.0.0.1:11434`에 바인딩됩니다. 앞단에 Open WebUI나 LiteLLM 같은 게이트웨이를 두십시오.',
          '**vLLM:** `--api-key`는 `/v1`, `/v2`, `/inference`, `/cohere` 경로만 보호합니다. `/invocations`, `/pooling`, `/score`, `/tokenize`, `/metrics`는 열려 있습니다(vLLM 보안 가이드).',
          '**llama-server:** `--api-key`는 여러 키를 받지만 `/health`는 공개입니다.',
          '**사람별 계정:** Open WebUI(역할, 그룹, OIDC 싱글 사인온). **사람별 API 키와 예산:** LiteLLM 프록시(PostgreSQL 필요).',
          '**동시성은 메모리 문제입니다.** Ollama에서는 병렬 요청이 컨텍스트 메모리를 병렬 요청 수만큼 늘립니다.',
          '**인원수가 아니라 동시 생성 수로 규모를 산정하고,** 직접 사용하는 프롬프트로 측정하십시오. 여기서는 GPU당 사용자 수를 제시하지 않습니다.',
          '**개인정보 보호:** 자체 호스팅은 모델을 운영하는 주체를 바꿀 뿐, 로그와 채팅 기록에 개인 데이터가 포함되는지 여부를 바꾸지 않습니다. 이는 법률 자문이 아닙니다.',
        ],
      },
      security: {
        id: 'security',
        title: '어떤 포트와 엔드포인트를 절대 노출하면 안 됩니까?',
        content: [
          '**규칙 1: GPU와 통신하는 모든 것은 신뢰하는 네트워크 밖에서 접근할 수 없어야 합니다.** Ollama, vLLM, llama-server의 포트는 `127.0.0.1` 또는 사설 인터페이스에 바인딩하고, 방화벽에서는 프록시 포트만 여십시오.',
          '**Ollama:** 기본적으로 `127.0.0.1:11434`에 바인딩되며, `OLLAMA_HOST`로 바인딩 주소를 바꿀 수 있습니다([Ollama FAQ](https://docs.ollama.com/faq)). FAQ에는 nginx 같은 프록시 뒤에서 노출하는 방법이 나와 있지만 API 키나 로그인 옵션은 문서화되어 있지 않습니다. 따라서 접근 가능한 Ollama 포트는 접속할 수 있는 누구에게나 열려 있다고 간주하십시오. `OLLAMA_HOST=0.0.0.0`은 호스트의 모든 인터페이스에 API를 공개합니다.',
          '**vLLM:** `--api-key`(또는 `VLLM_API_KEY`)는 `/v1`, `/v2`, `/inference`, `/cohere` 아래의 경로만 인증합니다. [vLLM 보안 가이드](https://docs.vllm.ai/en/latest/usage/security/)에 따르면 `/invocations`, `/pooling`, `/classify`, `/score`, `/rerank`, `/tokenize`, `/detokenize`, `/metrics`는 키가 필요 없으며, `/invocations`는 `/v1`과 같은 추론을 제공합니다. 가이드는 사용자에게 필요한 엔드포인트만 허용하는 리버스 프록시를 권장합니다.',
          '**llama-server:** 기본적으로 `127.0.0.1`에서 수신합니다. `--api-key`는 쉼표로 구분한 키 목록을 받고, `--api-key-file`은 파일에서 키를 읽습니다. `/health`는 공개입니다([llama.cpp 서버 README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**Open WebUI:** 새 인스턴스에서 처음 만든 계정은 자동으로 관리자가 되므로, 인스턴스에 접근할 수 있게 되기 전에 직접 만드십시오. 신규 가입자는 `DEFAULT_USER_ROLE`에 지정된 역할을 받으며, 문서에는 기본값이 `pending`으로 나와 있습니다([Open WebUI 역할](https://docs.openwebui.com/features/authentication-access/rbac/roles)).',
        ],
        callouts: [
          {
            type: 'warning',
            text: '공개한 모든 포트는 공격 표면입니다. 설정 후 네트워크 밖의 컴퓨터에서 443 포트만 응답하는지 확인하십시오. vLLM 보안 가이드에 따르면 분산 추론 포트(torch.distributed, KV 캐시 전송)는 신뢰할 수 있는 호스트에서만 접근할 수 있어야 합니다.',
          },
        ],
      },
      architecture: {
        id: 'architecture',
        title: '팀 공유 구성에는 어떤 구성 요소가 필요합니까?',
        content: [
          '**교체 가능한 네 개의 계층:** GPU 호스트의 추론 엔진, 인증을 담당하는 게이트웨이 또는 리버스 프록시, 비기술 직원을 위한 선택적 채팅 프런트엔드, 그리고 지표와 로그입니다. 버전과 릴리스 날짜는 각 프로젝트의 GitHub Releases 페이지를 따랐습니다.',
          '**Ollama**(v0.40.22, 2026. 12. 5.)는 소수의 동시 사용자를 위한 간단한 모델 관리에 적합합니다. **llama-server**(llama.cpp 빌드 b13171, 2026. 12. 11.)는 슬롯을 명시적으로 제어하는 단일 GGUF 모델과 자체 `--api-key`에 적합합니다. **vLLM**(0.35.0, 2026. 12. 8.)은 README에서 높은 처리량의 서빙을 특징으로 제시합니다.',
          '**멀티 테넌트 주의:** vLLM은 하나의 서버 프로세스를 공유하는 테넌트를 격리하지 않습니다. 요청은 함께 스케줄링되고 캐시를 공유합니다([vLLM 보안 가이드](https://docs.vllm.ai/en/latest/usage/security/)). 팀을 분리해야 한다면 게이트웨이 뒤에서 팀마다 인스턴스를 하나씩 실행하십시오.',
        ],
        columns: [
          '도구',
          '기본 수신 주소',
          '내장 인증',
          '팀 관련 설정',
        ],
        rows: [
          {
            '도구': 'Ollama v0.40.22 (2026. 12. 5.)',
            '기본 수신 주소': '127.0.0.1:11434',
            '내장 인증': 'FAQ에 문서화되지 않음',
            '팀 관련 설정': 'OLLAMA_NUM_PARALLEL, OLLAMA_MAX_QUEUE',
          },
          {
            '도구': 'llama-server (b13171, 2026. 12. 11.)',
            '기본 수신 주소': '127.0.0.1',
            '내장 인증': '--api-key(/health는 공개)',
            '팀 관련 설정': '--parallel(슬롯)',
          },
          {
            '도구': 'vLLM 0.35.0 (2026. 12. 8.)',
            '기본 수신 주소': '--host로 지정',
            '내장 인증': '--api-key, /v1 경로만',
            '팀 관련 설정': '테넌트당 인스턴스 하나',
          },
        ],
      },
      auth: {
        id: 'auth',
        title: '인증과 사용자별 접근 제어는 어떻게 추가합니까?',
        content: [
          '**옵션 A: 어떤 엔진 앞에든 Open WebUI 두기(사람별 계정).** Open WebUI v0.14.0(2026. 12. 7.)에는 시스템 역할 `admin`, `user`, `pending`, 권한이 있는 그룹, LDAP, 한 번에 하나의 OIDC 제공자를 지원하는 OAuth/OIDC 싱글 사인온이 있습니다([SSO 문서](https://docs.openwebui.com/features/authentication-access/auth/sso)). Ollama에는 `OLLAMA_BASE_URL`로 연결합니다. 기본적으로 데이터를 SQLite에 저장하며, 문서는 로컬 SSD의 단일 복제본이라면 문제없다고 설명합니다. 복제본이 여러 개이면 PostgreSQL, Redis, 공유 파일 저장소가 필요합니다([확장 문서](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**옵션 B: LiteLLM 프록시(사람별 API 키와 예산).** LiteLLM v1.113.2(2026. 12. 11.)는 `/key/generate`로 가상 키를 발급하고 키, 사용자, 팀별 지출을 추적합니다. PostgreSQL 데이터베이스와 `sk-`로 시작하는 마스터 키가 필요합니다([가상 키](https://docs.litellm.ai/docs/proxy/virtual_keys), [프로덕션 가이드](https://docs.litellm.ai/docs/proxy/prod)). `enterprise/` 디렉터리 밖의 코드는 MIT 라이선스이고, 해당 디렉터리에는 별도 라이선스가 있습니다([LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE)).',
          '**옵션 C: 공유 `--api-key` 하나와 프록시(최소 구성).** vLLM과 llama-server가 문서화한 것은 API 키이며, 사용자 계정, 그룹, 싱글 사인온이 아닙니다. 키가 개인을 식별하는 것은 사람마다 키를 하나씩 발급하고 어떤 키가 각 요청을 보냈는지 기록할 때뿐입니다.',
          '**Open WebUI 라이선스 확인:** 자체 라이선스로 배포됩니다. 4조는 "Open WebUI" 브랜딩을 변경, 제거, 대체하는 것을 금지합니다. 다만 임의의 30일 기간 동안 최종 사용자가 50명 이하인 배포, 서면 허가를 받은 경우, 또는 엔터프라이즈 라이선스를 보유한 경우는 예외입니다([LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)). 브랜딩을 바꾸기 전에 읽어 보십시오. 이는 법률 자문이 아닙니다.',
        ],
      },
      launch: {
        id: 'launch',
        title: 'localhost에서만 수신하는 엔진은 어떻게 시작합니까?',
        content: [
          '**vLLM 예시입니다.** 명령은 API 키를 사용해 localhost에서 서버를 시작하고, 준비될 때까지 기다린 뒤, 키 없는 요청이 거부되고 `/metrics`는 키로 보호되지 않음을 보여 줍니다. 실행하기 전에 `MODEL_ID`를 GPU 메모리에 들어가는 실제 모델 ID로 설정하십시오.',
          '**Ollama와 llama-server:** 기본 바인딩 주소를 유지하고, 게이트웨이(Open WebUI 또는 LiteLLM)를 같은 호스트에서 실행하거나 사설 네트워크로 엔진에 접속하게 하십시오. 엔진이 별도의 GPU 호스트에서 실행된다면 그 호스트의 사설 주소에 바인딩하고, 방화벽에서는 게이트웨이의 IP만 허용하십시오.',
        ],
        codeBlock: '# Preconditions: vLLM is installed on a GPU host; choose a model that fits your GPU memory.\nexport MODEL_ID="org/model-name"          # replace with a real Hugging Face model ID\nexport VLLM_API_KEY="$(openssl rand -hex 32)"   # store the value in your secret manager\n\n# Listen on localhost only; the API key is read from VLLM_API_KEY.\nvllm serve "$MODEL_ID" --host 127.0.0.1 --port 8000 &\n\n# Wait until the model is loaded (this can take minutes).\nuntil curl -sf -H "Authorization: Bearer $VLLM_API_KEY" http://127.0.0.1:8000/v1/models >/dev/null; do sleep 5; done\necho "server is up"\n\n# Without the key this request should be rejected:\ncurl -s -i http://127.0.0.1:8000/v1/models | head -n 1\n\n# /metrics is NOT covered by --api-key (vLLM security guide); this works without a key:\ncurl -s http://127.0.0.1:8000/metrics | head -n 3',
        codeLanguage: 'bash',
      },
      proxy: {
        id: 'proxy',
        title: 'TLS와 엔드포인트 허용 목록을 위해 nginx를 앞단에 어떻게 두십니까?',
        content: [
          '**목표:** TLS, 요청 속도 제한, 그리고 vLLM의 `--api-key`가 다루는 경로인 `/v1/`만 전달하는 허용 목록입니다. 나머지는 모두 404를 반환합니다. `proxy_buffering`을 끄면 스트리밍되는 토큰이 도착하는 대로 전달됩니다([nginx proxy 모듈](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)). nginx 1.31.11은 2026. 12. 9.에 릴리스되었습니다.',
          '아래 파일은 템플릿입니다. 서버 이름과 인증서 경로를 바꾸고, 속도 제한과 타임아웃은 자신의 부하에 맞게 조정하십시오. Prometheus는 이 공개 서버를 거치지 않고 `127.0.0.1:8000` 또는 사설 주소에서 직접 `/metrics`를 수집해야 합니다.',
        ],
        codeBlock: '# File: /etc/nginx/conf.d/llm.conf (loaded inside nginx\'s http block)\n# Preconditions: vLLM listens on 127.0.0.1:8000 and was started with an API key;\n# a TLS certificate exists; replace server_name and the certificate paths.\nlimit_req_zone $binary_remote_addr zone=llm_per_ip:10m rate=2r/s;   # example value: tune it\n\nserver {\n    listen 443 ssl;\n    server_name llm.example.com;\n    ssl_certificate     /etc/ssl/llm/fullchain.pem;\n    ssl_certificate_key /etc/ssl/llm/privkey.pem;\n\n    # Forward only the OpenAI-compatible paths; vLLM\'s API key covers /v1.\n    location /v1/ {\n        limit_req zone=llm_per_ip burst=20 nodelay;   # example values: tune them\n        proxy_pass http://127.0.0.1:8000;\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_buffering off;        # pass streamed tokens on as they arrive\n        proxy_read_timeout 300s;    # long generations; adjust\n    }\n\n    # Everything else (/invocations, /pooling, /metrics, /tokenize, ...) is not forwarded.\n    location / { return 404; }\n}',
        codeLanguage: 'nginx',
      },
      concurrency: {
        id: 'concurrency',
        title: 'GPU 공유와 동시성은 어떻게 동작합니까?',
        content: [
          '**Ollama:** `OLLAMA_NUM_PARALLEL`은 로드된 모델당 병렬 요청 수를 정합니다. FAQ에 따르면 Metal의 MLX 외 백엔드는 기본값이 1입니다. 병렬 요청은 컨텍스트 크기를 병렬 요청 수만큼 늘립니다. 예를 들어 2K 컨텍스트에 병렬 요청 4개이면 8K가 되어 더 많은 메모리가 필요합니다. `OLLAMA_MAX_QUEUE`(기본값 512)는 대기 요청 수를 제한하며, 초과하면 Ollama가 503을 응답합니다. `OLLAMA_MAX_LOADED_MODELS`의 기본값은 GPU 수의 3배입니다([Ollama FAQ](https://docs.ollama.com/faq)).',
          '**다중 GPU:** Ollama는 모델이 GPU 하나에 들어가면 그 GPU에 로드하고, 그렇지 않으면 모든 GPU에 분산합니다. 기본 컨텍스트는 VRAM이 24 GiB 미만이면 4k, 24~48 GiB이면 32k, 48 GiB 이상이면 256k입니다. 문서는 에이전트와 코딩 도구에는 최소 64000토큰을 권장합니다([컨텍스트 길이](https://docs.ollama.com/context-length)).',
          '**llama-server:** `--parallel`은 슬롯 수를 정하며(기본값: 자동), 연속 배치 처리는 기본적으로 활성화되어 있습니다([README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)).',
          '**워크로드당 모델 하나:** 두 모델이 메모리에 함께 들어가지 않으면 Ollama는 두 번째 모델을 로드할 수 있을 때까지 요청을 대기열에 둡니다. 혼합 워크로드에서는 부하가 큰 워크로드마다 전용 GPU나 인스턴스를 배정하십시오.',
        ],
      },
      sizing: {
        id: 'sizing',
        title: '팀용 하드웨어 규모는 어떻게 산정합니까?',
        content: [
          '**1단계: 사람이 아니라 동시 생성 수를 세십시오.** 동료 열 명이 같은 1초 안에 프롬프트 열 개를 보내는 경우는 드뭅니다. 구매하기 전에 일주일 동안 실제 사용량을 기록하십시오(아래 사용량 측정 참조).',
          '**2단계: 메모리는 가중치와 병렬 요청별 컨텍스트 캐시의 합입니다.** 후보 모델을 로드하고 `ollama ps`를 확인하십시오. 크기, CPU/GPU 분배, 사용 중인 컨텍스트가 표시되며 목표는 100% GPU입니다. [로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm)을 참조하십시오.',
          '**3단계: 직접 쓰는 프롬프트로 측정하십시오.** 실제 프롬프트 샘플을 동시 실행 수를 늘려 가며 재생하고, 첫 토큰까지의 시간, 스트림당 초당 토큰 수, 가장 느린 5% 요청을 기록하십시오. 측정한 피크에서 지연 시간 목표를 충족하는 가장 작은 구성을 선택하십시오. PromptQuorum은 모델, 양자화, 컨텍스트 길이, GPU, 프롬프트 구성에 따라 달라지므로 GPU당 사용자 수를 공개하지 않습니다.',
          '**4단계: 비용.** 월 비용 = 하드웨어 가격 ÷ 사용 개월 수 + 평균 소비 전력(kW) × 시간 × kWh당 전기 요금 + 관리 시간. 측정한 토큰 수를 클라우드 제공업체의 현재 가격표에 적용해 비교하십시오. 최신 견적을 사용하십시오. 가격은 변합니다.',
          '**5단계: 이중화.** GPU 호스트 하나는 단일 장애 지점입니다. 중단 비용이 하드웨어 비용을 정당화할 때 프록시 뒤에 두 번째 인스턴스(nginx `upstream` 블록)를 추가하십시오.',
        ],
      },
      metering: {
        id: 'metering',
        title: '사용량은 어떻게 추적하고 비용은 어떻게 배분합니까?',
        content: [
          '**수치의 출처:** vLLM은 `/metrics`에서 Prometheus 지표를 제공하는데, 보안 가이드는 이를 인증이 없는 엔드포인트로 분류하므로 내부 네트워크에서만 수집하십시오. llama-server는 `--metrics`로 시작했을 때만 지표를 제공합니다. LiteLLM은 키, 사용자, 팀별 지출을 기록합니다. Prometheus v3.17.0(2026. 12. 11.)이 수집하고 Grafana v13.4.0(2026. 12. 8.)이 시각화합니다.',
          '**쇼백과 차지백:** 쇼백은 청구 없이 개인이나 부서별 사용량을 보고하고, 차지백은 이를 청구합니다. 보고서를 만들기 전에 정책을 정하십시오.',
          '**알림 대상:** 대기열 길이, 요청 오류, 첫 토큰까지의 시간, GPU 메모리. 알림 임계값은 규모 산정 단계에서 직접 측정한 값에서 정합니다.',
          '**로그는 간결하게:** 비용 배분에는 키별 집계만으로 충분합니다. 프롬프트 전체를 기록하는 것은 별개의 결정이며 개인정보 보호에 영향을 줍니다(다음 섹션).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '자체 호스팅은 개인정보 보호와 GDPR에 어떤 영향을 줍니까?',
        content: [
          '**메커니즘:** 자체 호스팅 엔진에서는 프롬프트가 클라우드 AI 제공업체가 아니라 동료의 기기에서 자사 네트워크를 거쳐 자사 서버로 전달됩니다. 데이터가 관리 범위를 벗어나는지는 여전히 사용자가 활성화하는 다른 모든 구성 요소에 달려 있습니다. 클라우드 모델 옵션, 채팅 프런트엔드의 웹 검색이나 도구 플러그인, 모델 다운로드, 로그와 백업의 저장 위치가 그것입니다.',
          '**Ollama:** 클라우드 기능은 `OLLAMA_NO_CLOUD=1` 또는 `server.json`의 `disable_ollama_cloud`로 끌 수 있습니다([Ollama FAQ](https://docs.ollama.com/faq)). 추가하는 다른 모든 도구에도 이에 해당하는 설정이 있는지 확인하십시오.',
          '**자체 시스템 안의 개인 데이터:** 채팅 기록, 프롬프트 로그, 사용 기록에는 개인 데이터가 포함될 수 있습니다. 보통 누가 열람할 수 있는지(Open WebUI에는 관리자가 다른 사용자의 채팅을 열지 못하게 하는 설정이 있습니다), 얼마나 보관하는지, 어디에 백업하는지, 삭제 요청을 어떻게 처리하는지를 정해야 합니다.',
          '**법률:** 자체 호스팅은 처리를 운영하는 주체를 바꿀 뿐이며, 그것만으로 개인정보 보호법(PIPA)이나 EU GDPR 같은 데이터 보호법을 충족하는지가 정해지지는 않습니다. 직원 데이터 규정, 근로자 대표의 참여, 처리 위탁 계약은 국가와 회사에 따라 다릅니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '이 섹션은 일반적인 정보이며 법률 자문이 아닙니다. 개인 데이터를 처리하기 전에 개인정보 보호 책임자나 변호사와 상담하십시오.',
          },
        ],
      },
      operations: {
        id: 'operations',
        title: '서버는 어떻게 운영하고 업데이트합니까?',
        content: [
          '**버전을 고정하고 의도적으로 업데이트하십시오.** 여기서 언급한 프로젝트는 릴리스가 잦은 편입니다(위의 릴리스 날짜 참조). 컨테이너 이미지 태그를 고정하고, 릴리스 노트를 읽고, 동료에게 적용하기 전에 사본으로 업그레이드를 테스트하십시오.',
          '**다시 내려받을 수 없는 것을 백업하십시오.** 모델 가중치는 다시 받을 수 있습니다. 설정, 게이트웨이 데이터베이스(LiteLLM은 PostgreSQL, Open WebUI는 SQLite 파일 또는 PostgreSQL), 프록시 설정의 사본을 보관하십시오. Open WebUI 문서는 네트워크 스토리지의 SQLite를 경고합니다([확장 문서](https://docs.openwebui.com/getting-started/advanced-topics/scaling)).',
          '**모델 교체:** 새 모델을 두 번째 인스턴스에 로드해 테스트한 뒤 프록시의 업스트림을 바꾸십시오. 문서에 명시되어 있지 않다면, 실행 중인 서버가 다운타임 없이 모델을 교체할 수 있다고 가정하지 마십시오.',
          '**Kubernetes는 선택 사항입니다.** 시작할 때는 호스트 하나의 Docker Compose로 충분합니다. LiteLLM의 프로덕션 가이드는 Kubernetes를 쓸 때 파드당 워커 하나를 설명합니다([프로덕션 가이드](https://docs.litellm.ai/docs/proxy/prod)).',
          '**상태 확인 엔드포인트를 공개하지 마십시오.** llama-server의 `/health`는 설계상 공개입니다. 내부 네트워크에만 두고 프록시가 404를 반환하게 하십시오.',
        ],
      },
      mistakes: {
        id: 'mistakes',
        title: '흔한 설정 실수',
        items: [
          '공인 IP 주소가 있는 호스트에 `OLLAMA_HOST=0.0.0.0`을 설정해 로그인이 없는 API를 공개하는 것.',
          '`/invocations`, `/pooling`, `/tokenize`, `/metrics`에 접근할 수 있는 상태에서 vLLM `--api-key`만 믿는 것.',
          '첫 Open WebUI 계정을 만들지 않고 두어 첫 방문자가 관리자가 되는 것.',
          '동시 생성 수가 아니라 인원수로 규모를 산정한 뒤, 컨텍스트가 VRAM에 맞지 않을 때까지 `OLLAMA_NUM_PARALLEL`을 올리는 것.',
          '요청 로그 없이 모두가 API 키 하나를 공유해 아무도 구분하거나 폐기할 수 없는 것.',
          '보관 기간 없이 프롬프트 전체를 기록하고 로그가 개인 데이터라는 점을 잊는 것.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama에는 내장 인증이 있습니까?',
            a: 'Ollama FAQ는 127.0.0.1:11434 바인딩과 프록시를 통한 노출 방법을 문서화하고 있지만 API 키나 로그인 옵션은 문서화하지 않습니다. 포트는 네트워크에 닫아 두고, 앞단에 Open WebUI, LiteLLM 또는 인증이 있는 리버스 프록시를 두십시오([Ollama FAQ](https://docs.ollama.com/faq)).',
          },
          {
            q: 'vLLM의 --api-key는 모든 엔드포인트를 보호합니까?',
            a: '아니요. vLLM 보안 가이드에 따르면 키는 /v1, /v2, /inference, /cohere 아래의 경로만 다룹니다. /invocations, /pooling, /classify, /score, /rerank, /tokenize, /detokenize, /metrics는 키가 필요 없습니다. 사용자에게 필요한 엔드포인트만 전달하는 리버스 프록시를 사용하십시오([vLLM 보안 가이드](https://docs.vllm.ai/en/latest/usage/security/)).',
          },
          {
            q: 'GPU 하나로 몇 명까지 서비스할 수 있습니까?',
            a: '정해진 수치는 없습니다. 모델, 양자화, 컨텍스트 길이, GPU 메모리, 같은 순간에 생성하는 사람 수에 따라 달라집니다. 동시 실행 수를 늘려 가며 직접 쓰는 프롬프트로 측정하고, 지연 시간 목표를 충족하는 가장 작은 구성을 선택하십시오.',
          },
          {
            q: '팀은 Ollama, llama-server, vLLM 중 무엇을 써야 합니까?',
            a: 'Ollama는 소수의 동시 사용자에게는 관리가 가장 간단합니다. llama-server는 단일 GGUF 모델에 대해 슬롯을 명시적으로 제어할 수 있고 자체 --api-key가 있습니다. vLLM은 높은 처리량의 서빙을 특징으로 제시하지만 --api-key로는 여러 엔드포인트가 열려 있으므로 앞단에 프록시가 필요합니다. 세 가지 모두 localhost 또는 사설 네트워크에서 수신해야 합니다.',
          },
          {
            q: '기업에서 Open WebUI를 사용할 수 있습니까?',
            a: 'Open WebUI는 자체 라이선스를 사용합니다. 4조는 임의의 30일 기간 동안 최종 사용자가 50명 이하인 배포, 서면 허가 또는 엔터프라이즈 라이선스가 있는 경우를 제외하고 "Open WebUI" 브랜딩의 변경이나 제거를 금지합니다. [LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE)를 읽고 확실하지 않으면 변호사와 상담하십시오.',
          },
          {
            q: '사람별 사용량은 어떻게 추적합니까?',
            a: '사람이나 팀마다 가상 키 하나를 쓰는 LiteLLM 프록시를 사용하십시오. 키, 사용자, 팀별 지출을 추적하며 PostgreSQL이 필요합니다([가상 키](https://docs.litellm.ai/docs/proxy/virtual_keys)). 게이트웨이가 없으면 vLLM과 llama-server는 서버 수준의 지표만 내보내며 사람별 사용량은 제공하지 않습니다.',
          },
          {
            q: '팀 서버에 Kubernetes가 필요합니까?',
            a: '아니요. GPU 호스트 하나에 Docker Compose, 리버스 프록시, 게이트웨이가 있으면 시작하기에 충분합니다. 여러 호스트와 자동화된 롤아웃이 필요해질 때에만 Kubernetes를 고려하십시오.',
          },
          {
            q: '팀용 로컬 LLM 서버는 GDPR을 준수합니까?',
            a: '자체 호스팅은 처리를 운영하는 주체를 바꾸지만, 준수 여부는 설정, 로그, 보관 기간, 계약, 법적 근거에 달려 있으며 자동으로 충족되지 않습니다. 이는 일반적인 정보이며 법률 자문이 아닙니다. 개인정보 보호 책임자나 변호사와 상담하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[로컬 LLM용 최고의 프런트엔드](/ko/local-llms/best-local-llm-frontends) — 엔진 앞단에 둘 수 있는 채팅 인터페이스',
          '[로컬 LLM에 필요한 VRAM](/ko/local-llms/how-much-vram-local-llm) — 모델과 컨텍스트의 메모리 규모 산정',
          '[민감한 데이터를 위한 프라이빗 로컬 LLM](/ko/local-llms/private-local-llm-sensitive-data) — 프롬프트가 민감할 때의 데이터 처리',
          '[로컬 LLM의 기업 컴플라이언스](/ko/local-llms/enterprise-compliance-local-llms) — 기업 배포를 위한 규제 관점',
          '[기업에서 로컬 LLM 확장하기](/ko/local-llms/scaling-local-llms-enterprise) — 이중화와 멀티 호스트 배포',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Ollama FAQ](https://docs.ollama.com/faq) — 바인딩 주소, 프록시, 동시성 설정, 클라우드 기능',
          '[Ollama 컨텍스트 길이](https://docs.ollama.com/context-length) — VRAM별 기본 컨텍스트',
          '[vLLM 보안 가이드](https://docs.vllm.ai/en/latest/usage/security/) — API 키의 한계, 리버스 프록시, 멀티 테넌트 주의',
          '[llama.cpp 서버 README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — --api-key, --parallel, --metrics, /health',
          '[Open WebUI 역할](https://docs.openwebui.com/features/authentication-access/rbac/roles) — 첫 계정, 기본 역할',
          '[Open WebUI SSO 문서](https://docs.openwebui.com/features/authentication-access/auth/sso) — OIDC, OAuth, 신뢰 헤더',
          '[Open WebUI 확장 가이드](https://docs.openwebui.com/getting-started/advanced-topics/scaling) — SQLite, PostgreSQL, Redis, 공유 스토리지',
          '[Open WebUI LICENSE](https://github.com/open-webui/open-webui/blob/main/LICENSE) — 브랜딩 조항',
          '[LiteLLM 가상 키](https://docs.litellm.ai/docs/proxy/virtual_keys) — 키, 지출 추적, PostgreSQL 요구 사항',
          '[LiteLLM 프로덕션 가이드](https://docs.litellm.ai/docs/proxy/prod) — 마스터 키, PostgreSQL, Redis, 워커',
          '[LiteLLM LICENSE](https://github.com/BerriAI/litellm/blob/main/LICENSE) — MIT 및 enterprise 디렉터리',
          '[nginx proxy 모듈](https://nginx.org/en/docs/http/ngx_http_proxy_module.html) — proxy_buffering과 타임아웃',
          '[Ollama 릴리스](https://github.com/ollama/ollama/releases) — v0.40.22, 2026. 12. 5.',
          '[vLLM 릴리스](https://github.com/vllm-project/vllm/releases) — 0.35.0, 2026. 12. 8.',
          '[llama.cpp 릴리스](https://github.com/ggml-org/llama.cpp/releases) — b13171, 2026. 12. 11.',
          '[Open WebUI 릴리스](https://github.com/open-webui/open-webui/releases) — v0.14.0, 2026. 12. 7.',
          '[LiteLLM 릴리스](https://github.com/BerriAI/litellm/releases) — v1.113.2, 2026. 12. 11.',
          '[nginx 릴리스](https://github.com/nginx/nginx/releases) — 1.31.11, 2026. 12. 9.',
          '[Prometheus 릴리스](https://github.com/prometheus/prometheus/releases) — v3.17.0, 2026. 12. 11.',
          '[Grafana 릴리스](https://github.com/grafana/grafana/releases) — v13.4.0, 2026. 12. 8.',
        ],
      },
    },
  },
};
