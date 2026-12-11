// Slug: headless-local-llms
// Cluster: local-llms
// Freshness: semi_annual — refreshed 2026-12-11 (Ollama, llama-server, vLLM setup, security of exposed ports); next_refresh_due 2027-06-11

import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Headless Local LLMs in 2026: Run Ollama, llama.cpp and vLLM as an API Server Safely',
    heroImage: '/images/headless-local-llms-overview-hero-en.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Headless Local LLM Server: Ollama, llama.cpp, vLLM',
    intro: 'A headless local LLM is a model that runs as a background service and is reached over an HTTP API instead of a chat window. This guide shows how to start Ollama, llama.cpp (llama-server) and vLLM that way, with flags and service files taken from each project\'s documentation. It also covers what the documentation says about network exposure: which defaults bind to localhost, which API-key options exist and what they do not protect.',
    metaDescription: 'Run a local LLM as an API server: Ollama, llama.cpp llama-server and vLLM setup, systemd and Docker examples, API keys and safe network exposure.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**A headless local LLM runs as a background service and answers over an HTTP API, with no chat interface. Ollama, llama.cpp (llama-server) and vLLM each expose an OpenAI-compatible API. Bind it to 127.0.0.1 and put a reverse proxy with authentication and HTTPS in front before anyone else on a network can reach it.**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '10 min read',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: 'Key takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'What headless means',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama, llama-server and vLLM compared',
        anchor: '#engines',
      },
      {
        label: 'Ollama headless',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-server headless',
        anchor: '#llama-server',
      },
      {
        label: 'vLLM headless',
        anchor: '#vllm-headless',
      },
      {
        label: 'Securing the API',
        anchor: '#security',
      },
      {
        label: 'Running it as a service',
        anchor: '#production',
      },
      {
        label: 'Common mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Common questions',
        anchor: '#faq',
      },
      {
        label: 'Related reading',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A headless local LLM is a model served over an HTTP API, with no chat window, that other programs call from Python, Node.js or curl; Ollama, llama-server and vLLM are three common ways to run one.',
          },
          {
            type: 'plain-terms',
            text: 'Headless means the model runs quietly in the background and your own programs talk to it, the way a website talks to its database. The main thing to get right is access: keep the server on your own machine unless you have added authentication and encryption in front of it.',
          },
        ],
        items: [
          'Headless means no chat UI: the model is served over an HTTP API. **Ollama**, **llama.cpp** (`llama-server`) and **vLLM** each provide an OpenAI-compatible endpoint under `/v1`.',
          '**Ollama:** `ollama serve` binds 127.0.0.1 port 11434 by default; change it with the `OLLAMA_HOST` environment variable.',
          '**llama-server:** `--host` defaults to 127.0.0.1; `--api-key` turns on key checking, but the `/health` endpoint stays public.',
          '**vLLM:** `vllm serve <model>`; its docs warn that `--api-key` only protects some path prefixes, so do not rely on it alone.',
          '**Security:** none of these servers should face the internet directly. Keep them on 127.0.0.1, restrict ports with a firewall, and use a reverse proxy with authentication and HTTPS for remote access.',
          '**Choosing:** Ollama is the simplest to run; llama-server is a single binary for GGUF models; vLLM is built for serving many concurrent requests on GPUs. We have not benchmarked them against each other.',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: 'What does headless mean for a local LLM?',
        content: [
          '**Headless means the model runs as a service with no graphical interface; programs talk to it through an API instead of a person typing into a window.** The three servers below all speak an OpenAI-compatible HTTP API, so existing OpenAI client libraries can usually point at them by changing the base URL.',
          'Typical uses are scripts and batch jobs, internal tools, and applications on a server without a screen. The trade-off is that you manage the process yourself: logs, restarts, memory limits and access control.',
          'Where your data goes depends on the setup: a model served on your own hardware keeps prompts on that machine and the network path between it and its clients, while pointing a client at a cloud API sends them to that provider.',
        ],
      },
      engines: {
        id: 'engines',
        title: 'How do Ollama, llama-server and vLLM compare for headless use?',
        content: '**All three can serve a model over an OpenAI-compatible API; they differ in defaults, authentication options and target hardware.** Versions and dates are the newer of the latest GitHub release and last push, read from the GitHub API on 2026-12-11.',
        columns: [
          'Server',
          'Default bind',
          'API key option',
          'Licence',
          'Version · last update',
        ],
        rows: [
          {
            Server: '[Ollama](https://ollama.com)',
            'Default bind': '127.0.0.1:11434',
            'API key option': 'None documented; use a proxy',
            Licence: 'MIT',
            'Version · last update': 'v0.40.22 · 2026-12-11',
          },
          {
            Server: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'Default bind': '127.0.0.1 (--host)',
            'API key option': '--api-key / --api-key-file',
            Licence: 'MIT',
            'Version · last update': 'v1.1.1 · 2026-12-11',
          },
          {
            Server: '[vLLM](https://github.com/vllm-project/vllm)',
            'Default bind': 'Set --host explicitly',
            'API key option': '--api-key (some paths only)',
            Licence: 'Apache-2.0',
            'Version · last update': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: 'Sources: each project\'s documentation and repository (see Sources). The table describes defaults in the documentation we read; check the docs for your installed version. We did not benchmark the three servers.',
      },
      ollama: {
        id: 'ollama-headless',
        title: 'How do you run Ollama headless?',
        content: '**`ollama serve` starts the API with no interface; by default it listens on 127.0.0.1 port 11434.** The Ollama FAQ says the bind address is changed with the `OLLAMA_HOST` environment variable. The OpenAI client needs a non-empty key string, but Ollama does not check it.',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'On Linux the installer creates a systemd service; set environment variables with `systemctl edit ollama.service`, then `systemctl daemon-reload` and `systemctl restart ollama` (Ollama FAQ).',
          'Per the FAQ, `OLLAMA_NUM_PARALLEL` sets parallel requests per model (more parallel requests need more memory) and `OLLAMA_MAX_QUEUE` sets how many requests wait before further ones are rejected (default 512).',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: 'How do you run llama.cpp as a headless server?',
        content: '**`llama-server` is the HTTP server that ships with llama.cpp; it serves GGUF models and an OpenAI-compatible API.** Its README lists `--host` (default 127.0.0.1), `--port`, `--api-key`, `--api-key-file`, `-np` for parallel slots and `-hf` to download a model from Hugging Face. We pass `--port` explicitly, so the example does not depend on the default.',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'The README says `/health` is public and does not check the API key, so a key does not hide that endpoint.',
          '`--metrics` enables a Prometheus-compatible endpoint (off by default); `--slots` monitoring is on by default per the README, so keep the port private.',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: 'How do you run vLLM headless?',
        content: '**`vllm serve <model>` starts vLLM\'s OpenAI-compatible server.** It needs a supported GPU and downloads the model from Hugging Face unless you point it at a local path. The example sets `--host` and `--port` explicitly and uses `--gpu-memory-utilization` to cap the share of GPU memory vLLM may use.',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'vLLM\'s documentation warns that `--api-key` (or `VLLM_API_KEY`) only authenticates endpoints under `/v1`, `/v2`, `/inference` and `/cohere`; other endpoints, such as `/invocations`, are not covered, so it recommends a reverse proxy.',
          'For Docker, the vLLM docs mount the Hugging Face cache and publish port 8000; we bind the published port to 127.0.0.1.',
        ],
      },
      security: {
        id: 'security',
        title: 'How do you secure a headless LLM API?',
        content: '**Treat the API as unauthenticated unless you have added a layer yourself: anyone who can reach the port can use your GPU and read what the model is sent.** The default setups above listen on localhost; the risk starts when you change the bind address or publish a Docker port.',
        items: [
          '**Stay on loopback.** Keep `127.0.0.1` for local clients. Docker `-p 11434:11434` publishes on all interfaces; use `-p 127.0.0.1:11434:11434` instead.',
          '**Do not set `OLLAMA_HOST=0.0.0.0` without a firewall.** It exposes an API that has no key check to your whole network.',
          '**Use a reverse proxy for remote access.** Terminate HTTPS and require authentication there; the Ollama FAQ describes an nginx proxy for Ollama, and vLLM\'s docs recommend one.',
          '**Limit what else is reachable.** Restrict ports with a firewall, keep monitoring endpoints private, and keep multi-node vLLM traffic on an isolated network (vLLM security guide).',
        ],
      },
      production: {
        id: 'production',
        title: 'How do you run it as a managed service?',
        content: '**Use systemd or Docker so the server starts at boot and restarts after a crash.** The first block below shows the Ollama systemd override and a Docker command, the second a minimal nginx server block that adds HTTPS and basic authentication in front of a loopback-only server.',
        items: [
          'Watch GPU memory (`nvidia-smi`) and the server logs (`journalctl -u ollama`, `docker logs`).',
          'Set explicit limits: `OLLAMA_NUM_PARALLEL` and `OLLAMA_MAX_QUEUE` for Ollama, `-np` and `-c` for llama-server, `--gpu-memory-utilization` for vLLM.',
          'Add a health check against a cheap endpoint such as llama-server\'s `/health`; Ollama and vLLM expose their own model-list endpoints.',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common mistakes with headless deployments',
        items: [
          '**Publishing a port to the network without authentication.** Check `ss -tlnp` or `docker ps` for ports bound to 0.0.0.0.',
          '**Relying on `--api-key` as the only protection.** For llama-server `/health` stays public, and for vLLM some endpoints are not covered.',
          '**Running two servers on one GPU.** They compete for the same VRAM; give each its own GPU or run one at a time.',
          '**Copying a model name between tools.** Ollama tags (`llama3.2:3b`), GGUF repositories and Hugging Face IDs are different names for different formats.',
          '**Skipping limits.** Parallel requests and context size both consume memory; set them deliberately.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Common questions about headless deployments',
        faqs: [
          {
            q: 'Is it safe to expose a local LLM API to the internet?',
            a: 'Not directly. Ollama has no documented API-key option, llama-server\'s `/health` is public and vLLM\'s `--api-key` does not cover every endpoint. Keep the server on 127.0.0.1 and put a reverse proxy with authentication and HTTPS in front.',
          },
          {
            q: 'Can Ollama and vLLM run on the same GPU at the same time?',
            a: 'They both allocate GPU memory, so they compete for it. Use separate GPUs, or run one server at a time.',
          },
          {
            q: 'How many concurrent users can Ollama handle?',
            a: 'It depends on memory and settings. The Ollama FAQ says parallel requests per model are set with `OLLAMA_NUM_PARALLEL` (more parallel requests need more memory) and excess requests queue up to `OLLAMA_MAX_QUEUE`. We have not measured a user count.',
          },
          {
            q: 'Which server should I use for a team?',
            a: 'Start with the one that fits your hardware and file format: Ollama for simple setup, llama-server for GGUF models, vLLM for GPU serving of many concurrent requests. Test with your own load before choosing.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related reading',
        items: [
          '[How to Install Ollama](/local-llms/how-to-install-ollama) — Ollama setup.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — engine comparison.',
          '[Local LLM OpenAI-Compatible API](/local-llms/local-llm-openai-compatible-api) — API documentation.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — hardware requirements.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST, concurrency and queue settings, nginx proxy.',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — systemd service and override file.',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Docker run commands.',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — Options, defaults, /health and metrics.',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — Warning on which endpoints --api-key covers.',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Docker image and run examples.',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — Network isolation and multi-node traffic.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'LLM locales headless en 2026: ejecutar Ollama, llama.cpp y vLLM como servidor de API con seguridad',
    heroImage: '/images/headless-local-llms-overview-hero-es.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Servidor LLM local headless: Ollama, llama.cpp, vLLM',
    intro: 'Un LLM local headless es un modelo que se ejecuta como servicio en segundo plano y al que se accede mediante una API HTTP en lugar de una ventana de chat. Esta guía muestra cómo iniciar Ollama, llama.cpp (llama-server) y vLLM de ese modo, con opciones y archivos de servicio tomados de la documentación de cada proyecto. También recoge lo que dice la documentación sobre la exposición en red: qué valores por defecto solo escuchan en localhost, qué opciones de clave de API existen y qué no protegen.',
    metaDescription: 'Ejecuta un LLM local como servidor de API: Ollama, llama.cpp llama-server y vLLM, con systemd, Docker, claves de API y exposición segura en red.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Un LLM local headless se ejecuta como servicio en segundo plano y responde mediante una API HTTP, sin interfaz de chat. Ollama, llama.cpp (llama-server) y vLLM ofrecen cada uno una API compatible con OpenAI. Enlázalo a 127.0.0.1 y pon delante un proxy inverso con autenticación y HTTPS antes de que otros en la red puedan acceder.**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Qué significa headless',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama, llama-server y vLLM comparados',
        anchor: '#engines',
      },
      {
        label: 'Ollama headless',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-server headless',
        anchor: '#llama-server',
      },
      {
        label: 'vLLM headless',
        anchor: '#vllm-headless',
      },
      {
        label: 'Proteger la API',
        anchor: '#security',
      },
      {
        label: 'Ejecutarlo como servicio',
        anchor: '#production',
      },
      {
        label: 'Errores comunes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Fuentes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un LLM local headless es un modelo servido mediante una API HTTP, sin ventana de chat, al que otros programas llaman desde Python, Node.js o curl; Ollama, llama-server y vLLM son tres formas habituales de ejecutarlo.',
          },
          {
            type: 'plain-terms',
            text: 'Headless significa que el modelo funciona en silencio en segundo plano y tus propios programas hablan con él, como un sitio web con su base de datos. Lo importante es el acceso: mantén el servidor en tu propia máquina salvo que hayas añadido autenticación y cifrado por delante.',
          },
        ],
        items: [
          'Headless significa sin interfaz de chat: el modelo se sirve mediante una API HTTP. **Ollama**, **llama.cpp** (`llama-server`) y **vLLM** ofrecen cada uno un endpoint compatible con OpenAI bajo `/v1`.',
          '**Ollama:** `ollama serve` escucha por defecto en 127.0.0.1, puerto 11434; cámbialo con la variable de entorno `OLLAMA_HOST`.',
          '**llama-server:** `--host` es 127.0.0.1 por defecto; `--api-key` activa la comprobación de clave, pero el endpoint `/health` sigue siendo público.',
          '**vLLM:** `vllm serve <modelo>`; su documentación advierte de que `--api-key` solo protege algunos prefijos de ruta, así que no confíes solo en ella.',
          '**Seguridad:** ninguno de estos servidores debe dar directamente a internet. Mantenlos en 127.0.0.1, restringe puertos con un cortafuegos y usa un proxy inverso con autenticación y HTTPS para el acceso remoto.',
          '**Elegir:** Ollama es el más sencillo de ejecutar; llama-server es un único binario para modelos GGUF; vLLM está pensado para atender muchas peticiones simultáneas en GPU. No los hemos comparado con mediciones.',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: '¿Qué significa headless en un LLM local?',
        content: [
          '**Headless significa que el modelo se ejecuta como servicio sin interfaz gráfica; los programas hablan con él mediante una API en lugar de una persona escribiendo en una ventana.** Los tres servidores siguientes usan una API HTTP compatible con OpenAI, por lo que las bibliotecas cliente de OpenAI suelen apuntar a ellos cambiando la URL base.',
          'Los usos típicos son scripts y trabajos por lotes, herramientas internas y aplicaciones en un servidor sin pantalla. A cambio, gestionas tú el proceso: registros, reinicios, límites de memoria y control de acceso.',
          'A dónde van tus datos depende de la configuración: un modelo servido en tu hardware mantiene los prompts en esa máquina y en el camino de red hasta sus clientes, mientras que apuntar un cliente a una API en la nube los envía a ese proveedor.',
        ],
      },
      engines: {
        id: 'engines',
        title: '¿Cómo se comparan Ollama, llama-server y vLLM en uso headless?',
        content: '**Los tres pueden servir un modelo mediante una API compatible con OpenAI; difieren en valores por defecto, autenticación y hardware objetivo.** Las versiones y fechas son lo más reciente entre la última release de GitHub y el último push, leído en la API de GitHub el 2026-12-11.',
        columns: [
          'Servidor',
          'Enlace por defecto',
          'Opción de clave API',
          'Licencia',
          'Versión · última actualización',
        ],
        rows: [
          {
            Servidor: '[Ollama](https://ollama.com)',
            'Enlace por defecto': '127.0.0.1:11434',
            'Opción de clave API': 'Ninguna documentada; usa proxy',
            Licencia: 'MIT',
            'Versión · última actualización': 'v0.40.22 · 2026-12-11',
          },
          {
            Servidor: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'Enlace por defecto': '127.0.0.1 (--host)',
            'Opción de clave API': '--api-key / --api-key-file',
            Licencia: 'MIT',
            'Versión · última actualización': 'v1.1.1 · 2026-12-11',
          },
          {
            Servidor: '[vLLM](https://github.com/vllm-project/vllm)',
            'Enlace por defecto': 'Define --host explícitamente',
            'Opción de clave API': '--api-key (solo algunas rutas)',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: 'Fuentes: documentación y repositorio de cada proyecto (ver Fuentes). La tabla describe los valores por defecto según la documentación que leímos; consulta la documentación de tu versión instalada. No medimos los tres servidores.',
      },
      ollama: {
        id: 'ollama-headless',
        title: '¿Cómo se ejecuta Ollama en modo headless?',
        content: '**`ollama serve` inicia la API sin interfaz; por defecto escucha en 127.0.0.1, puerto 11434.** Según las preguntas frecuentes de Ollama, la dirección de enlace se cambia con la variable de entorno `OLLAMA_HOST`. El cliente de OpenAI necesita una clave no vacía, pero Ollama no la comprueba.',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'En Linux el instalador crea un servicio systemd; define variables de entorno con `systemctl edit ollama.service` y luego `systemctl daemon-reload` y `systemctl restart ollama` (FAQ de Ollama).',
          'Según la FAQ, `OLLAMA_NUM_PARALLEL` fija las peticiones paralelas por modelo (más paralelismo necesita más memoria) y `OLLAMA_MAX_QUEUE` cuántas peticiones esperan antes de rechazar más (por defecto 512).',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: '¿Cómo se ejecuta llama.cpp como servidor headless?',
        content: '**`llama-server` es el servidor HTTP incluido en llama.cpp; sirve modelos GGUF y una API compatible con OpenAI.** Su README enumera `--host` (por defecto 127.0.0.1), `--port`, `--api-key`, `--api-key-file`, `-np` para slots paralelos y `-hf` para descargar un modelo de Hugging Face. Indicamos `--port` explícitamente para que el ejemplo no dependa del valor por defecto.',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'El README indica que `/health` es público y no comprueba la clave de API, así que una clave no oculta ese endpoint.',
          '`--metrics` activa un endpoint compatible con Prometheus (desactivado por defecto); según el README, la monitorización `--slots` está activada por defecto, así que mantén el puerto privado.',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: '¿Cómo se ejecuta vLLM en modo headless?',
        content: '**`vllm serve <modelo>` inicia el servidor compatible con OpenAI de vLLM.** Necesita una GPU compatible y descarga el modelo de Hugging Face salvo que indiques una ruta local. El ejemplo fija `--host` y `--port` explícitamente y usa `--gpu-memory-utilization` para limitar la parte de memoria de GPU que vLLM puede usar.',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'La documentación de vLLM advierte de que `--api-key` (o `VLLM_API_KEY`) solo autentica los endpoints bajo `/v1`, `/v2`, `/inference` y `/cohere`; otros, como `/invocations`, no quedan cubiertos, por lo que recomienda un proxy inverso.',
          'Con Docker, la documentación de vLLM monta la caché de Hugging Face y publica el puerto 8000; nosotros enlazamos el puerto publicado a 127.0.0.1.',
        ],
      },
      security: {
        id: 'security',
        title: '¿Cómo se protege una API de LLM headless?',
        content: '**Trata la API como no autenticada salvo que hayas añadido tú una capa: quien alcance el puerto puede usar tu GPU y leer lo que se envía al modelo.** Las configuraciones anteriores escuchan en localhost; el riesgo empieza al cambiar la dirección de enlace o publicar un puerto de Docker.',
        items: [
          '**Quédate en loopback.** Usa `127.0.0.1` para clientes locales. Docker `-p 11434:11434` publica en todas las interfaces; usa `-p 127.0.0.1:11434:11434`.',
          '**No definas `OLLAMA_HOST=0.0.0.0` sin cortafuegos.** Expone a toda tu red una API sin comprobación de clave.',
          '**Usa un proxy inverso para el acceso remoto.** Termina allí el HTTPS y exige autenticación; las FAQ de Ollama describen un proxy nginx y la documentación de vLLM recomienda uno.',
          '**Limita lo demás que sea accesible.** Restringe puertos con un cortafuegos, mantén privados los endpoints de monitorización y el tráfico multinodo de vLLM en una red aislada (guía de seguridad de vLLM).',
        ],
      },
      production: {
        id: 'production',
        title: '¿Cómo se ejecuta como servicio gestionado?',
        content: '**Usa systemd o Docker para que el servidor arranque con el sistema y se reinicie tras un fallo.** El primer bloque muestra el override de systemd para Ollama y un comando Docker; el segundo, un bloque nginx mínimo que añade HTTPS y autenticación básica delante de un servidor que solo escucha en loopback.',
        items: [
          'Vigila la memoria de GPU (`nvidia-smi`) y los registros del servidor (`journalctl -u ollama`, `docker logs`).',
          'Define límites explícitos: `OLLAMA_NUM_PARALLEL` y `OLLAMA_MAX_QUEUE` en Ollama, `-np` y `-c` en llama-server, `--gpu-memory-utilization` en vLLM.',
          'Añade una comprobación de estado contra un endpoint barato como `/health` de llama-server; Ollama y vLLM ofrecen sus propios endpoints de lista de modelos.',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes en despliegues headless',
        items: [
          '**Publicar un puerto en la red sin autenticación.** Comprueba con `ss -tlnp` o `docker ps` los puertos enlazados a 0.0.0.0.',
          '**Confiar solo en `--api-key`.** En llama-server `/health` sigue siendo público y en vLLM algunos endpoints no quedan cubiertos.',
          '**Dos servidores en una GPU.** Compiten por la misma VRAM; da a cada uno su GPU o ejecuta uno cada vez.',
          '**Copiar el nombre de un modelo entre herramientas.** Las etiquetas de Ollama (`llama3.2:3b`), los repositorios GGUF y los ID de Hugging Face son nombres distintos para formatos distintos.',
          '**Omitir límites.** Las peticiones paralelas y el tamaño de contexto consumen memoria; fíjalos a propósito.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes sobre despliegues headless',
        faqs: [
          {
            q: '¿Es seguro exponer una API de LLM local a internet?',
            a: 'No directamente. Ollama no tiene una opción de clave de API documentada, `/health` de llama-server es público y `--api-key` de vLLM no cubre todos los endpoints. Mantén el servidor en 127.0.0.1 y pon delante un proxy inverso con autenticación y HTTPS.',
          },
          {
            q: '¿Pueden Ollama y vLLM ejecutarse a la vez en la misma GPU?',
            a: 'Ambos reservan memoria de GPU, así que compiten por ella. Usa GPU separadas o ejecuta un servidor cada vez.',
          },
          {
            q: '¿Cuántos usuarios simultáneos admite Ollama?',
            a: 'Depende de la memoria y la configuración. Según las FAQ de Ollama, `OLLAMA_NUM_PARALLEL` fija las peticiones paralelas por modelo (más paralelismo necesita más memoria) y las excedentes esperan hasta `OLLAMA_MAX_QUEUE`. No hemos medido un número de usuarios.',
          },
          {
            q: '¿Qué servidor debo usar para un equipo?',
            a: 'Empieza por el que encaje con tu hardware y formato de archivo: Ollama para una instalación sencilla, llama-server para modelos GGUF, vLLM para servir en GPU muchas peticiones simultáneas. Prueba con tu propia carga antes de decidir.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) — configuración de Ollama.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/es/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — comparación de motores.',
          '[API compatible con OpenAI para LLM locales](/es/local-llms/local-llm-openai-compatible-api) — documentación de la API.',
          '[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) — requisitos de hardware.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST, concurrencia y cola, proxy nginx.',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — Servicio systemd y archivo override.',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Comandos Docker.',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — Opciones, valores por defecto, /health y métricas.',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — Advertencia sobre qué endpoints cubre --api-key.',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Imagen Docker y ejemplos.',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — Aislamiento de red y tráfico multinodo.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'نماذج LLM المحلية بلا واجهة في 2026: تشغيل Ollama وllama.cpp وvLLM كخادم API بأمان',
    heroImage: '/images/headless-local-llms-overview-hero-ar.webp',
    dateModified: '2026-12-11',
    seoTitle: 'خادم LLM محلي بلا واجهة: Ollama وllama.cpp وvLLM',
    intro: 'نموذج LLM المحلي بلا واجهة (headless) هو نموذج يعمل كخدمة في الخلفية ويُتعامل معه عبر واجهة HTTP برمجية بدل نافذة دردشة. يوضح هذا الدليل كيفية تشغيل Ollama وllama.cpp (llama-server) وvLLM بهذه الطريقة، بالخيارات وملفات الخدمة المأخوذة من وثائق كل مشروع. ويتناول أيضًا ما تقوله الوثائق عن التعرّض للشبكة: أي القيم الافتراضية تستمع إلى localhost فقط، وما خيارات مفتاح API المتاحة، وما الذي لا تحميه.',
    metaDescription: 'شغّل LLM محليًا كخادم API: إعداد Ollama وllama-server وvLLM مع أمثلة systemd وDocker ومفاتيح API وطرق آمنة لفتح الشبكة.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**يعمل LLM المحلي بلا واجهة كخدمة في الخلفية ويجيب عبر واجهة HTTP برمجية دون واجهة دردشة. يوفّر كلٌّ من Ollama وllama.cpp (llama-server) وvLLM واجهة متوافقة مع OpenAI. اربطه بالعنوان 127.0.0.1 وضع أمامه وكيلًا عكسيًا بمصادقة وHTTPS قبل أن يتمكن آخرون على الشبكة من الوصول إليه.**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: 'أهم النقاط',
        anchor: '#key-takeaways',
      },
      {
        label: 'ماذا يعني بلا واجهة',
        anchor: '#what-is-headless',
      },
      {
        label: 'مقارنة Ollama وllama-server وvLLM',
        anchor: '#engines',
      },
      {
        label: 'تشغيل Ollama بلا واجهة',
        anchor: '#ollama-headless',
      },
      {
        label: 'تشغيل llama-server بلا واجهة',
        anchor: '#llama-server',
      },
      {
        label: 'تشغيل vLLM بلا واجهة',
        anchor: '#vllm-headless',
      },
      {
        label: 'حماية الواجهة البرمجية',
        anchor: '#security',
      },
      {
        label: 'التشغيل كخدمة',
        anchor: '#production',
      },
      {
        label: 'أخطاء شائعة',
        anchor: '#common-mistakes',
      },
      {
        label: 'أسئلة شائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
      {
        label: 'المصادر',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'LLM المحلي بلا واجهة هو نموذج يُقدَّم عبر واجهة HTTP برمجية دون نافذة دردشة وتستدعيه برامج أخرى من Python أو Node.js أو curl؛ وOllama وllama-server وvLLM ثلاث طرق شائعة لتشغيله.',
          },
          {
            type: 'plain-terms',
            text: 'يعني «بلا واجهة» أن النموذج يعمل بصمت في الخلفية وتتحدث إليه برامجك، كما يتحدث موقع ويب إلى قاعدة بياناته. الأهم هو التحكم بالوصول: أبقِ الخادم على جهازك ما لم تضع أمامه مصادقة وتشفيرًا.',
          },
        ],
        items: [
          'بلا واجهة تعني دون واجهة دردشة: يُقدَّم النموذج عبر واجهة HTTP برمجية. يوفّر **Ollama** و**llama.cpp** (`llama-server`) و**vLLM** نقطة وصول متوافقة مع OpenAI تحت `/v1`.',
          '**Ollama:** يرتبط `ollama serve` افتراضيًا بالعنوان 127.0.0.1 والمنفذ 11434؛ غيّره عبر متغير البيئة `OLLAMA_HOST`.',
          '**llama-server:** القيمة الافتراضية لـ `--host` هي 127.0.0.1؛ ويُفعّل `--api-key` التحقق من المفتاح، لكن نقطة `/health` تبقى عامة.',
          '**vLLM:** `vllm serve <النموذج>`؛ وتحذّر وثائقه من أن `--api-key` يحمي بعض بادئات المسارات فقط، فلا تعتمد عليه وحده.',
          '**الأمان:** لا ينبغي أن يواجه أي من هذه الخوادم الإنترنت مباشرة. أبقِها على 127.0.0.1، وقيّد المنافذ بجدار حماية، واستخدم وكيلًا عكسيًا بمصادقة وHTTPS للوصول عن بُعد.',
          '**الاختيار:** Ollama هو الأبسط تشغيلًا؛ وllama-server ملف تنفيذي واحد لنماذج GGUF؛ وvLLM مصمم لخدمة طلبات متزامنة كثيرة على وحدات GPU. لم نقارن بينها بقياسات.',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: 'ماذا يعني «بلا واجهة» في LLM محلي؟',
        content: [
          '**يعني أن النموذج يعمل كخدمة دون واجهة رسومية؛ تتحدث إليه البرامج عبر واجهة برمجية بدل أن يكتب شخص في نافذة.** تقدّم الخوادم الثلاثة أدناه جميعها واجهة HTTP متوافقة مع OpenAI، لذا يمكن عادةً توجيه مكتبات عملاء OpenAI الحالية إليها بتغيير عنوان URL الأساسي فقط.',
          'الاستخدامات المعتادة هي السكربتات والمهام الدفعية والأدوات الداخلية والتطبيقات على خادم بلا شاشة. والمقابل أنك تدير العملية بنفسك: السجلات وإعادة التشغيل وحدود الذاكرة والتحكم بالوصول.',
          'وجهة بياناتك تعتمد على الإعداد: النموذج المُقدَّم على عتادك يُبقي الأوامر على ذلك الجهاز وعلى مسار الشبكة إلى عملائه، بينما توجيه عميل إلى واجهة سحابية يرسلها إلى ذلك المزوّد.',
        ],
      },
      engines: {
        id: 'engines',
        title: 'كيف تقارَن Ollama وllama-server وvLLM في التشغيل بلا واجهة؟',
        content: '**يستطيع الثلاثة تقديم نموذج عبر واجهة متوافقة مع OpenAI؛ وتختلف في القيم الافتراضية وخيارات المصادقة والعتاد المستهدف.** الإصدارات والتواريخ هي الأحدث بين آخر إصدار على GitHub وآخر دفع، وقد قُرئت من واجهة GitHub البرمجية في 2026-12-11.',
        columns: [
          'الخادم',
          'الربط الافتراضي',
          'خيار مفتاح API',
          'الترخيص',
          'الإصدار · آخر تحديث',
        ],
        rows: [
          {
            'الخادم': '[Ollama](https://ollama.com)',
            'الربط الافتراضي': '127.0.0.1:11434',
            'خيار مفتاح API': 'غير موثّق؛ استخدم وكيلًا',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': 'v0.40.22 · 2026-12-11',
          },
          {
            'الخادم': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'الربط الافتراضي': '127.0.0.1 (--host)',
            'خيار مفتاح API': '--api-key / --api-key-file',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': 'v1.1.1 · 2026-12-11',
          },
          {
            'الخادم': '[vLLM](https://github.com/vllm-project/vllm)',
            'الربط الافتراضي': 'حدّد --host صراحةً',
            'خيار مفتاح API': '--api-key (بعض المسارات فقط)',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: 'المصادر: وثائق كل مشروع ومستودعه (انظر المصادر). يصف الجدول القيم الافتراضية بحسب الوثائق التي قرأناها؛ راجع وثائق إصدارك المثبّت. لم نقِس أداء الخوادم الثلاثة.',
      },
      ollama: {
        id: 'ollama-headless',
        title: 'كيف تشغّل Ollama بلا واجهة؟',
        content: '**يبدأ `ollama serve` الواجهة البرمجية دون واجهة مستخدم؛ وتستمع افتراضيًا إلى 127.0.0.1 والمنفذ 11434.** بحسب أسئلة Ollama الشائعة يُغيَّر عنوان الربط بمتغير البيئة `OLLAMA_HOST`. يتطلب عميل OpenAI سلسلة مفتاح غير فارغة لكن Ollama لا يتحقق منها.',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'على Linux ينشئ المُثبّت خدمة systemd؛ اضبط متغيرات البيئة بالأمر `systemctl edit ollama.service` ثم `systemctl daemon-reload` و`systemctl restart ollama` (أسئلة Ollama الشائعة).',
          'بحسب الأسئلة الشائعة يحدد `OLLAMA_NUM_PARALLEL` الطلبات المتوازية لكل نموذج (مزيد من التوازي يحتاج مزيدًا من الذاكرة) ويحدد `OLLAMA_MAX_QUEUE` عدد الطلبات المنتظرة قبل رفض ما بعدها (الافتراضي 512).',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: 'كيف تشغّل llama.cpp كخادم بلا واجهة؟',
        content: '**`llama-server` هو خادم HTTP المرفق مع llama.cpp؛ يقدّم نماذج GGUF وواجهة متوافقة مع OpenAI.** يذكر ملف README الخيارات `--host` (الافتراضي 127.0.0.1) و`--port` و`--api-key` و`--api-key-file` و`-np` للفتحات المتوازية و`-hf` لتنزيل نموذج من Hugging Face. نمرّر `--port` صراحةً كي لا يعتمد المثال على القيمة الافتراضية.',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'يذكر README أن `/health` عامة ولا تتحقق من مفتاح API، فلا يُخفي المفتاح هذه النقطة.',
          'يفعّل `--metrics` نقطة متوافقة مع Prometheus (معطّلة افتراضيًا)؛ وبحسب README فإن مراقبة `--slots` مفعّلة افتراضيًا، لذا أبقِ المنفذ خاصًا.',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: 'كيف تشغّل vLLM بلا واجهة؟',
        content: '**يبدأ `vllm serve <النموذج>` خادم vLLM المتوافق مع OpenAI.** يحتاج إلى وحدة GPU مدعومة وينزّل النموذج من Hugging Face ما لم تحدد مسارًا محليًا. يضبط المثال `--host` و`--port` صراحةً ويستخدم `--gpu-memory-utilization` لتحديد نسبة ذاكرة GPU التي يجوز لـ vLLM استخدامها.',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'تحذّر وثائق vLLM من أن `--api-key` (أو `VLLM_API_KEY`) لا يصادق إلا على نقاط الوصول تحت `/v1` و`/v2` و`/inference` و`/cohere`؛ أما غيرها مثل `/invocations` فغير مشمولة، ولذلك توصي بوكيل عكسي.',
          'مع Docker تربط وثائق vLLM ذاكرة Hugging Face المؤقتة وتنشر المنفذ 8000؛ ونحن نربط المنفذ المنشور بالعنوان 127.0.0.1.',
        ],
      },
      security: {
        id: 'security',
        title: 'كيف تحمي واجهة LLM برمجية بلا واجهة؟',
        content: '**اعتبر الواجهة بلا مصادقة ما لم تضف طبقة بنفسك: كل من يصل إلى المنفذ يستطيع استخدام GPU لديك وقراءة ما يُرسل إلى النموذج.** تستمع الإعدادات الافتراضية أعلاه إلى localhost؛ ويبدأ الخطر عندما تغيّر عنوان الربط أو تنشر منفذ Docker.',
        items: [
          '**ابقَ على عنوان الحلقة المحلية.** استخدم `127.0.0.1` للعملاء المحليين. الأمر `-p 11434:11434` في Docker ينشر على كل الواجهات؛ استخدم `-p 127.0.0.1:11434:11434`.',
          '**لا تضبط `OLLAMA_HOST=0.0.0.0` دون جدار حماية.** فهذا يكشف لشبكتك كلها واجهة بلا تحقق من المفتاح.',
          '**استخدم وكيلًا عكسيًا للوصول عن بُعد.** أنهِ HTTPS هناك واشترط المصادقة؛ تصف أسئلة Ollama الشائعة وكيل nginx وتوصي وثائق vLLM بوكيل.',
          '**قيّد ما عدا ذلك مما يمكن الوصول إليه.** قيّد المنافذ بجدار حماية، وأبقِ نقاط المراقبة خاصة، واحتفظ بحركة vLLM متعددة العقد في شبكة معزولة (دليل أمان vLLM).',
        ],
      },
      production: {
        id: 'production',
        title: 'كيف تشغّله كخدمة مُدارة؟',
        content: '**استخدم systemd أو Docker ليبدأ الخادم عند الإقلاع ويُعاد تشغيله بعد أي انهيار.** تُظهر الكتلة الأولى تجاوز systemd لـ Ollama وأمر Docker، والثانية كتلة nginx بسيطة تضيف HTTPS ومصادقة أساسية أمام خادم يستمع إلى الحلقة المحلية فقط.',
        items: [
          'راقب ذاكرة GPU (`nvidia-smi`) وسجلات الخادم (`journalctl -u ollama` و`docker logs`).',
          'حدّد حدودًا صريحة: `OLLAMA_NUM_PARALLEL` و`OLLAMA_MAX_QUEUE` في Ollama، و`-np` و`-c` في llama-server، و`--gpu-memory-utilization` في vLLM.',
          'أضف فحص صحة على نقطة خفيفة مثل `/health` في llama-server؛ ويوفّر Ollama وvLLM نقاطهما الخاصة لقائمة النماذج.',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة في النشر بلا واجهة',
        items: [
          '**نشر منفذ على الشبكة دون مصادقة.** افحص بالأمر `ss -tlnp` أو `docker ps` المنافذ المربوطة بـ 0.0.0.0.',
          '**الاعتماد على `--api-key` كحماية وحيدة.** في llama-server تبقى `/health` عامة، وفي vLLM بعض النقاط غير مشمولة.',
          '**تشغيل خادمين على GPU واحدة.** يتنافسان على ذاكرة VRAM نفسها؛ امنح كلًا منهما GPU خاصة أو شغّل واحدًا في كل مرة.',
          '**نسخ اسم نموذج بين الأدوات.** وسوم Ollama (`llama3.2:3b`) ومستودعات GGUF ومعرّفات Hugging Face أسماء مختلفة لصيغ مختلفة.',
          '**إهمال الحدود.** الطلبات المتوازية وحجم السياق يستهلكان الذاكرة؛ اضبطهما عن قصد.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'أسئلة شائعة حول النشر بلا واجهة',
        faqs: [
          {
            q: 'هل من الآمن كشف واجهة LLM محلي على الإنترنت؟',
            a: 'ليس مباشرة. لا يملك Ollama خيار مفتاح API موثّقًا، و`/health` في llama-server عامة، و`--api-key` في vLLM لا يغطي كل النقاط. أبقِ الخادم على 127.0.0.1 وضع أمامه وكيلًا عكسيًا بمصادقة وHTTPS.',
          },
          {
            q: 'هل يمكن تشغيل Ollama وvLLM معًا على GPU واحدة؟',
            a: 'كلاهما يحجز ذاكرة GPU، فيتنافسان عليها. استخدم وحدات GPU منفصلة أو شغّل خادمًا واحدًا في كل مرة.',
          },
          {
            q: 'كم مستخدمًا متزامنًا يتحمل Ollama؟',
            a: 'يعتمد على الذاكرة والإعدادات. بحسب أسئلة Ollama الشائعة يحدد `OLLAMA_NUM_PARALLEL` الطلبات المتوازية لكل نموذج (مزيد من التوازي يحتاج مزيدًا من الذاكرة) وتنتظر الطلبات الزائدة حتى `OLLAMA_MAX_QUEUE`. لم نقِس عددًا للمستخدمين.',
          },
          {
            q: 'أي خادم أستخدم لفريق؟',
            a: 'ابدأ بما يناسب عتادك وصيغة ملفاتك: Ollama لإعداد بسيط، وllama-server لنماذج GGUF، وvLLM لخدمة طلبات متزامنة كثيرة على GPU. اختبر بحملك الخاص قبل أن تقرر.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) — إعداد Ollama.',
          '[Text-Generation-WebUI مقابل vLLM مقابل llama.cpp](/ar/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — مقارنة المحركات.',
          '[واجهة OpenAI المتوافقة للنماذج المحلية](/ar/local-llms/local-llm-openai-compatible-api) — وثائق الواجهة البرمجية.',
          '[دليل عتاد النماذج المحلية](/ar/local-llms/local-llm-hardware-guide) — متطلبات العتاد.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST وإعدادات التزامن والطابور ووكيل nginx.',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — خدمة systemd وملف التجاوز.',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — أوامر Docker.',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — الخيارات والقيم الافتراضية و/health والمقاييس.',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — تحذير حول النقاط التي يغطيها --api-key.',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — صورة Docker وأمثلة التشغيل.',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — عزل الشبكة وحركة العقد المتعددة.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'LLMs locais headless em 2026: executar Ollama, llama.cpp e vLLM como servidor de API com segurança',
    heroImage: '/images/headless-local-llms-overview-hero-pt.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Servidor de LLM local headless: Ollama, llama.cpp, vLLM',
    intro: 'Um LLM local headless é um modelo que roda como serviço em segundo plano e é acessado por uma API HTTP em vez de uma janela de chat. Este guia mostra como iniciar Ollama, llama.cpp (llama-server) e vLLM dessa forma, com opções e arquivos de serviço retirados da documentação de cada projeto. Ele também traz o que a documentação diz sobre exposição na rede: quais padrões escutam só em localhost, quais opções de chave de API existem e o que elas não protegem.',
    metaDescription: 'Execute um LLM local como servidor de API: Ollama, llama.cpp llama-server e vLLM, com systemd, Docker, chaves de API e exposição segura na rede.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Um LLM local headless roda como serviço em segundo plano e responde por uma API HTTP, sem interface de chat. Ollama, llama.cpp (llama-server) e vLLM oferecem, cada um, uma API compatível com a OpenAI. Associe-o a 127.0.0.1 e coloque na frente um proxy reverso com autenticação e HTTPS antes que outros na rede possam acessá-lo.**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'O que headless significa',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama, llama-server e vLLM comparados',
        anchor: '#engines',
      },
      {
        label: 'Ollama headless',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-server headless',
        anchor: '#llama-server',
      },
      {
        label: 'vLLM headless',
        anchor: '#vllm-headless',
      },
      {
        label: 'Protegendo a API',
        anchor: '#security',
      },
      {
        label: 'Executando como serviço',
        anchor: '#production',
      },
      {
        label: 'Erros comuns',
        anchor: '#common-mistakes',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
      {
        label: 'Fontes',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Um LLM local headless é um modelo servido por uma API HTTP, sem janela de chat, que outros programas chamam a partir de Python, Node.js ou curl; Ollama, llama-server e vLLM são três formas comuns de executar um.',
          },
          {
            type: 'plain-terms',
            text: 'Headless significa que o modelo roda em silêncio em segundo plano e seus próprios programas conversam com ele, como um site com seu banco de dados. O ponto principal é o acesso: mantenha o servidor na sua própria máquina, a menos que tenha colocado autenticação e criptografia na frente.',
          },
        ],
        items: [
          'Headless significa sem interface de chat: o modelo é servido por uma API HTTP. **Ollama**, **llama.cpp** (`llama-server`) e **vLLM** oferecem, cada um, um endpoint compatível com a OpenAI em `/v1`.',
          '**Ollama:** `ollama serve` escuta por padrão em 127.0.0.1, porta 11434; altere com a variável de ambiente `OLLAMA_HOST`.',
          '**llama-server:** `--host` é 127.0.0.1 por padrão; `--api-key` ativa a verificação de chave, mas o endpoint `/health` continua público.',
          '**vLLM:** `vllm serve <modelo>`; a documentação avisa que `--api-key` só protege alguns prefixos de caminho, então não dependa só dela.',
          '**Segurança:** nenhum desses servidores deve ficar direto na internet. Mantenha-os em 127.0.0.1, restrinja portas com firewall e use um proxy reverso com autenticação e HTTPS para acesso remoto.',
          '**Escolha:** o Ollama é o mais simples de executar; o llama-server é um único binário para modelos GGUF; o vLLM foi feito para atender muitas requisições simultâneas em GPUs. Não os comparamos com medições.',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: 'O que significa headless em um LLM local?',
        content: [
          '**Headless significa que o modelo roda como serviço sem interface gráfica; programas falam com ele por uma API em vez de uma pessoa digitar numa janela.** Os três servidores abaixo oferecem uma API HTTP compatível com a OpenAI, então as bibliotecas cliente da OpenAI costumam funcionar apenas trocando a URL base.',
          'Usos típicos são scripts e tarefas em lote, ferramentas internas e aplicações em servidor sem tela. Em troca, você gerencia o processo: logs, reinícios, limites de memória e controle de acesso.',
          'Para onde seus dados vão depende da configuração: um modelo servido no seu hardware mantém os prompts naquela máquina e no caminho de rede até seus clientes, enquanto apontar um cliente para uma API em nuvem os envia a esse provedor.',
        ],
      },
      engines: {
        id: 'engines',
        title: 'Como Ollama, llama-server e vLLM se comparam no uso headless?',
        content: '**Os três podem servir um modelo por uma API compatível com a OpenAI; diferem em padrões, autenticação e hardware-alvo.** Versões e datas são o mais recente entre o último release no GitHub e o último push, lidos na API do GitHub em 2026-12-11.',
        columns: [
          'Servidor',
          'Associação padrão',
          'Opção de chave API',
          'Licença',
          'Versão · última atualização',
        ],
        rows: [
          {
            Servidor: '[Ollama](https://ollama.com)',
            'Associação padrão': '127.0.0.1:11434',
            'Opção de chave API': 'Nenhuma documentada; use proxy',
            'Licença': 'MIT',
            'Versão · última atualização': 'v0.40.22 · 2026-12-11',
          },
          {
            Servidor: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'Associação padrão': '127.0.0.1 (--host)',
            'Opção de chave API': '--api-key / --api-key-file',
            'Licença': 'MIT',
            'Versão · última atualização': 'v1.1.1 · 2026-12-11',
          },
          {
            Servidor: '[vLLM](https://github.com/vllm-project/vllm)',
            'Associação padrão': 'Defina --host explicitamente',
            'Opção de chave API': '--api-key (só alguns caminhos)',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: 'Fontes: documentação e repositório de cada projeto (veja Fontes). A tabela descreve os padrões segundo a documentação que lemos; confira a documentação da sua versão instalada. Não medimos os três servidores.',
      },
      ollama: {
        id: 'ollama-headless',
        title: 'Como executar o Ollama em modo headless?',
        content: '**`ollama serve` inicia a API sem interface; por padrão ela escuta em 127.0.0.1, porta 11434.** Segundo o FAQ do Ollama, o endereço de associação muda com a variável de ambiente `OLLAMA_HOST`. O cliente da OpenAI exige uma chave não vazia, mas o Ollama não a verifica.',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'No Linux o instalador cria um serviço systemd; defina variáveis com `systemctl edit ollama.service`, depois `systemctl daemon-reload` e `systemctl restart ollama` (FAQ do Ollama).',
          'Segundo o FAQ, `OLLAMA_NUM_PARALLEL` define as requisições paralelas por modelo (mais paralelismo exige mais memória) e `OLLAMA_MAX_QUEUE` quantas requisições esperam antes de as demais serem rejeitadas (padrão 512).',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: 'Como executar o llama.cpp como servidor headless?',
        content: '**`llama-server` é o servidor HTTP que acompanha o llama.cpp; serve modelos GGUF e uma API compatível com a OpenAI.** O README lista `--host` (padrão 127.0.0.1), `--port`, `--api-key`, `--api-key-file`, `-np` para slots paralelos e `-hf` para baixar um modelo do Hugging Face. Passamos `--port` explicitamente para o exemplo não depender do padrão.',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'O README diz que `/health` é público e não verifica a chave de API, então uma chave não oculta esse endpoint.',
          '`--metrics` ativa um endpoint compatível com Prometheus (desativado por padrão); segundo o README, o monitoramento `--slots` vem ativado por padrão, então mantenha a porta privada.',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: 'Como executar o vLLM em modo headless?',
        content: '**`vllm serve <modelo>` inicia o servidor compatível com a OpenAI do vLLM.** Precisa de uma GPU compatível e baixa o modelo do Hugging Face, a menos que você indique um caminho local. O exemplo define `--host` e `--port` explicitamente e usa `--gpu-memory-utilization` para limitar a fração da memória da GPU que o vLLM pode usar.',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'A documentação do vLLM avisa que `--api-key` (ou `VLLM_API_KEY`) só autentica endpoints em `/v1`, `/v2`, `/inference` e `/cohere`; outros, como `/invocations`, não são cobertos, e por isso recomenda um proxy reverso.',
          'Com Docker, a documentação do vLLM monta o cache do Hugging Face e publica a porta 8000; nós associamos a porta publicada a 127.0.0.1.',
        ],
      },
      security: {
        id: 'security',
        title: 'Como proteger uma API de LLM headless?',
        content: '**Trate a API como não autenticada, a menos que você mesmo tenha adicionado uma camada: quem alcançar a porta pode usar sua GPU e ler o que é enviado ao modelo.** As configurações acima escutam em localhost; o risco começa quando você muda o endereço de associação ou publica uma porta do Docker.',
        items: [
          '**Fique no loopback.** Use `127.0.0.1` para clientes locais. Docker `-p 11434:11434` publica em todas as interfaces; use `-p 127.0.0.1:11434:11434`.',
          '**Não defina `OLLAMA_HOST=0.0.0.0` sem firewall.** Isso expõe a toda a sua rede uma API sem verificação de chave.',
          '**Use um proxy reverso para acesso remoto.** Encerre o HTTPS ali e exija autenticação; o FAQ do Ollama descreve um proxy nginx e a documentação do vLLM recomenda um.',
          '**Limite o que mais fica acessível.** Restrinja portas com firewall, mantenha privados os endpoints de monitoramento e o tráfego multinó do vLLM numa rede isolada (guia de segurança do vLLM).',
        ],
      },
      production: {
        id: 'production',
        title: 'Como executar como serviço gerenciado?',
        content: '**Use systemd ou Docker para o servidor iniciar no boot e reiniciar após uma falha.** O primeiro bloco mostra o override do systemd para o Ollama e um comando Docker; o segundo, um bloco nginx mínimo que adiciona HTTPS e autenticação básica na frente de um servidor que só escuta em loopback.',
        items: [
          'Acompanhe a memória da GPU (`nvidia-smi`) e os logs do servidor (`journalctl -u ollama`, `docker logs`).',
          'Defina limites explícitos: `OLLAMA_NUM_PARALLEL` e `OLLAMA_MAX_QUEUE` no Ollama, `-np` e `-c` no llama-server, `--gpu-memory-utilization` no vLLM.',
          'Adicione uma verificação de saúde em um endpoint barato, como o `/health` do llama-server; Ollama e vLLM expõem seus próprios endpoints de lista de modelos.',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns em implantações headless',
        items: [
          '**Publicar uma porta na rede sem autenticação.** Verifique com `ss -tlnp` ou `docker ps` portas associadas a 0.0.0.0.',
          '**Confiar só em `--api-key`.** No llama-server `/health` continua público e no vLLM alguns endpoints não são cobertos.',
          '**Dois servidores em uma GPU.** Eles disputam a mesma VRAM; dê uma GPU a cada um ou execute um por vez.',
          '**Copiar o nome de um modelo entre ferramentas.** Tags do Ollama (`llama3.2:3b`), repositórios GGUF e IDs do Hugging Face são nomes diferentes para formatos diferentes.',
          '**Pular os limites.** Requisições paralelas e tamanho de contexto consomem memória; defina-os de propósito.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes sobre implantações headless',
        faqs: [
          {
            q: 'É seguro expor uma API de LLM local na internet?',
            a: 'Não diretamente. O Ollama não tem opção de chave de API documentada, o `/health` do llama-server é público e o `--api-key` do vLLM não cobre todos os endpoints. Mantenha o servidor em 127.0.0.1 e coloque na frente um proxy reverso com autenticação e HTTPS.',
          },
          {
            q: 'Ollama e vLLM podem rodar ao mesmo tempo na mesma GPU?',
            a: 'Ambos alocam memória da GPU e disputam por ela. Use GPUs separadas ou execute um servidor por vez.',
          },
          {
            q: 'Quantos usuários simultâneos o Ollama aguenta?',
            a: 'Depende da memória e das configurações. Segundo o FAQ do Ollama, `OLLAMA_NUM_PARALLEL` define as requisições paralelas por modelo (mais paralelismo exige mais memória) e as excedentes esperam até `OLLAMA_MAX_QUEUE`. Não medimos um número de usuários.',
          },
          {
            q: 'Qual servidor devo usar para uma equipe?',
            a: 'Comece pelo que combina com seu hardware e formato de arquivo: Ollama para configuração simples, llama-server para modelos GGUF, vLLM para servir em GPU muitas requisições simultâneas. Teste com sua própria carga antes de decidir.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) — configuração do Ollama.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/pt/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — comparação de motores.',
          '[API compatível com OpenAI para LLMs locais](/pt/local-llms/local-llm-openai-compatible-api) — documentação da API.',
          '[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) — requisitos de hardware.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST, concorrência e fila, proxy nginx.',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — Serviço systemd e arquivo override.',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Comandos Docker.',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — Opções, padrões, /health e métricas.',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — Aviso sobre quais endpoints --api-key cobre.',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Imagem Docker e exemplos.',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — Isolamento de rede e tráfego multinó.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Headless-LLMs lokal 2026: Ollama, llama.cpp und vLLM sicher als API-Server betreiben',
    heroImage: '/images/headless-local-llms-overview-hero-de.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Headless lokaler LLM-Server: Ollama, llama.cpp, vLLM',
    intro: 'Ein Headless-LLM ist ein lokales Modell, das als Hintergrunddienst läuft und über eine HTTP-API statt über ein Chatfenster angesprochen wird. Dieser Leitfaden zeigt, wie Sie Ollama, llama.cpp (llama-server) und vLLM so starten, mit Optionen und Dienstdateien aus der Dokumentation des jeweiligen Projekts. Außerdem steht hier, was die Dokumentation zur Netzwerkfreigabe sagt: welche Standards nur an localhost binden, welche API-Key-Optionen es gibt und was sie nicht abdecken.',
    metaDescription: 'Lokales LLM als API-Server betreiben: Ollama, llama.cpp llama-server und vLLM, mit systemd- und Docker-Beispielen, API-Keys und sicherer Netzwerkfreigabe.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Ein Headless-LLM läuft als Hintergrunddienst und antwortet über eine HTTP-API, ohne Chatoberfläche. Ollama, llama.cpp (llama-server) und vLLM bieten jeweils eine OpenAI-kompatible API. Binden Sie sie an 127.0.0.1 und setzen Sie einen Reverse-Proxy mit Authentifizierung und HTTPS davor, bevor andere im Netzwerk darauf zugreifen können.**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: 'Das Wichtigste',
        anchor: '#key-takeaways',
      },
      {
        label: 'Was Headless bedeutet',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama, llama-server und vLLM im Vergleich',
        anchor: '#engines',
      },
      {
        label: 'Ollama headless',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-server headless',
        anchor: '#llama-server',
      },
      {
        label: 'vLLM headless',
        anchor: '#vllm-headless',
      },
      {
        label: 'Die API absichern',
        anchor: '#security',
      },
      {
        label: 'Als Dienst betreiben',
        anchor: '#production',
      },
      {
        label: 'Häufige Fehler',
        anchor: '#common-mistakes',
      },
      {
        label: 'Häufige Fragen',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: '#related-reading',
      },
      {
        label: 'Quellen',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ein Headless-LLM ist ein Modell, das über eine HTTP-API ohne Chatfenster bereitgestellt wird und das andere Programme aus Python, Node.js oder curl aufrufen; Ollama, llama-server und vLLM sind drei verbreitete Wege, eines zu betreiben.',
          },
          {
            type: 'plain-terms',
            text: 'Headless heißt: Das Modell läuft still im Hintergrund, und Ihre eigenen Programme sprechen mit ihm, wie eine Website mit ihrer Datenbank. Entscheidend ist der Zugriffsschutz: Lassen Sie den Server auf Ihrem eigenen Rechner, solange Sie nicht Authentifizierung und Verschlüsselung davorgesetzt haben.',
          },
        ],
        items: [
          'Headless heißt: keine Chatoberfläche, das Modell wird über eine HTTP-API bereitgestellt. **Ollama**, **llama.cpp** (`llama-server`) und **vLLM** bieten jeweils einen OpenAI-kompatiblen Endpunkt unter `/v1`.',
          '**Ollama:** `ollama serve` bindet standardmäßig an 127.0.0.1, Port 11434; die Adresse ändern Sie mit der Umgebungsvariable `OLLAMA_HOST`.',
          '**llama-server:** `--host` steht standardmäßig auf 127.0.0.1; `--api-key` aktiviert die Schlüsselprüfung, der Endpunkt `/health` bleibt aber öffentlich.',
          '**vLLM:** `vllm serve <Modell>`; laut Dokumentation schützt `--api-key` nur bestimmte Pfadpräfixe, verlassen Sie sich also nicht allein darauf.',
          '**Sicherheit:** Keiner dieser Server sollte direkt im Internet stehen. Bleiben Sie bei 127.0.0.1, beschränken Sie Ports per Firewall und nutzen Sie für Fernzugriff einen Reverse-Proxy mit Authentifizierung und HTTPS.',
          '**Auswahl:** Ollama ist am einfachsten zu betreiben; llama-server ist eine einzelne Binärdatei für GGUF-Modelle; vLLM ist für viele gleichzeitige Anfragen auf GPUs gebaut. Wir haben sie nicht gegeneinander gemessen.',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: 'Was bedeutet Headless bei einem lokalen LLM?',
        content: [
          '**Headless heißt: Das Modell läuft als Dienst ohne grafische Oberfläche; Programme sprechen es über eine API an, statt dass ein Mensch in ein Fenster tippt.** Die drei Server unten bieten alle eine OpenAI-kompatible HTTP-API, daher lassen sich vorhandene OpenAI-Clientbibliotheken meist durch Ändern der Basis-URL darauf richten.',
          'Typische Einsatzfälle sind Skripte und Batch-Jobs, interne Werkzeuge und Anwendungen auf einem Server ohne Bildschirm. Dafür verwalten Sie den Prozess selbst: Logs, Neustarts, Speichergrenzen und Zugriffskontrolle.',
          'Wohin Ihre Daten gehen, hängt vom Aufbau ab: Ein Modell auf eigener Hardware hält Prompts auf diesem Rechner und auf dem Netzwerkweg zu seinen Clients; richten Sie einen Client auf eine Cloud-API, gehen sie an diesen Anbieter.',
        ],
      },
      engines: {
        id: 'engines',
        title: 'Wie unterscheiden sich Ollama, llama-server und vLLM im Headless-Betrieb?',
        content: '**Alle drei können ein Modell über eine OpenAI-kompatible API bereitstellen; sie unterscheiden sich bei Standardwerten, Authentifizierung und Zielhardware.** Versionen und Daten sind jeweils das neuere von letztem GitHub-Release und letztem Push, am 2026-12-11 über die GitHub-API gelesen.',
        columns: [
          'Server',
          'Standard-Bindung',
          'API-Key-Option',
          'Lizenz',
          'Version · letztes Update',
        ],
        rows: [
          {
            Server: '[Ollama](https://ollama.com)',
            'Standard-Bindung': '127.0.0.1:11434',
            'API-Key-Option': 'Keine dokumentiert; Proxy nutzen',
            Lizenz: 'MIT',
            'Version · letztes Update': 'v0.40.22 · 2026-12-11',
          },
          {
            Server: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'Standard-Bindung': '127.0.0.1 (--host)',
            'API-Key-Option': '--api-key / --api-key-file',
            Lizenz: 'MIT',
            'Version · letztes Update': 'v1.1.1 · 2026-12-11',
          },
          {
            Server: '[vLLM](https://github.com/vllm-project/vllm)',
            'Standard-Bindung': '--host explizit setzen',
            'API-Key-Option': '--api-key (nur einige Pfade)',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: 'Quellen: Dokumentation und Repository des jeweiligen Projekts (siehe Quellen). Die Tabelle beschreibt Standardwerte laut gelesener Dokumentation; prüfen Sie die Doku Ihrer installierten Version. Wir haben die drei Server nicht gemessen.',
      },
      ollama: {
        id: 'ollama-headless',
        title: 'Wie betreibt man Ollama headless?',
        content: '**`ollama serve` startet die API ohne Oberfläche; standardmäßig lauscht sie auf 127.0.0.1, Port 11434.** Laut Ollama-FAQ ändern Sie die Bindeadresse mit der Umgebungsvariable `OLLAMA_HOST`. Der OpenAI-Client braucht einen nicht leeren Schlüssel-String, Ollama prüft ihn aber nicht.',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'Unter Linux legt der Installer einen systemd-Dienst an; Umgebungsvariablen setzen Sie mit `systemctl edit ollama.service`, danach `systemctl daemon-reload` und `systemctl restart ollama` (Ollama-FAQ).',
          'Laut FAQ legt `OLLAMA_NUM_PARALLEL` die parallelen Anfragen pro Modell fest (mehr Parallelität braucht mehr Speicher) und `OLLAMA_MAX_QUEUE`, wie viele Anfragen warten, bevor weitere abgelehnt werden (Standard 512).',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: 'Wie betreibt man llama.cpp als Headless-Server?',
        content: '**`llama-server` ist der HTTP-Server von llama.cpp; er stellt GGUF-Modelle und eine OpenAI-kompatible API bereit.** Seine README nennt `--host` (Standard 127.0.0.1), `--port`, `--api-key`, `--api-key-file`, `-np` für parallele Slots und `-hf` zum Laden eines Modells von Hugging Face. Wir setzen `--port` ausdrücklich, damit das Beispiel nicht vom Standard abhängt.',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'Laut README ist `/health` öffentlich und prüft den API-Key nicht; ein Schlüssel verbirgt diesen Endpunkt also nicht.',
          '`--metrics` aktiviert einen Prometheus-kompatiblen Endpunkt (standardmäßig aus); das `--slots`-Monitoring ist laut README standardmäßig an, halten Sie den Port daher privat.',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: 'Wie betreibt man vLLM headless?',
        content: '**`vllm serve <Modell>` startet den OpenAI-kompatiblen Server von vLLM.** Er braucht eine unterstützte GPU und lädt das Modell von Hugging Face, sofern Sie keinen lokalen Pfad angeben. Das Beispiel setzt `--host` und `--port` ausdrücklich und begrenzt mit `--gpu-memory-utilization` den GPU-Speicheranteil, den vLLM nutzen darf.',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'Die vLLM-Dokumentation warnt, dass `--api-key` (oder `VLLM_API_KEY`) nur Endpunkte unter `/v1`, `/v2`, `/inference` und `/cohere` authentifiziert; andere, etwa `/invocations`, sind nicht abgedeckt, daher empfiehlt sie einen Reverse-Proxy.',
          'Für Docker mounten die vLLM-Docs den Hugging-Face-Cache und veröffentlichen Port 8000; wir binden den veröffentlichten Port an 127.0.0.1.',
        ],
      },
      security: {
        id: 'security',
        title: 'Wie sichert man eine Headless-LLM-API ab?',
        content: '**Behandeln Sie die API als nicht authentifiziert, solange Sie nicht selbst eine Schicht ergänzt haben: Wer den Port erreicht, kann Ihre GPU nutzen und lesen, was an das Modell gesendet wird.** Die obigen Standard-Setups lauschen auf localhost; das Risiko beginnt, wenn Sie die Bindeadresse ändern oder einen Docker-Port veröffentlichen.',
        items: [
          '**Bleiben Sie auf Loopback.** Nutzen Sie `127.0.0.1` für lokale Clients. Docker `-p 11434:11434` veröffentlicht auf allen Schnittstellen; verwenden Sie stattdessen `-p 127.0.0.1:11434:11434`.',
          '**Setzen Sie `OLLAMA_HOST=0.0.0.0` nicht ohne Firewall.** Damit steht eine API ohne Schlüsselprüfung Ihrem ganzen Netzwerk offen.',
          '**Nutzen Sie für Fernzugriff einen Reverse-Proxy.** Beenden Sie dort HTTPS und verlangen Sie Authentifizierung; die Ollama-FAQ beschreibt einen nginx-Proxy, und die vLLM-Docs empfehlen einen.',
          '**Begrenzen Sie, was sonst erreichbar ist.** Beschränken Sie Ports per Firewall, halten Sie Monitoring-Endpunkte privat und den Multi-Node-Verkehr von vLLM in einem isolierten Netz (vLLM-Sicherheitsleitfaden).',
        ],
      },
      production: {
        id: 'production',
        title: 'Wie betreibt man den Server als verwalteten Dienst?',
        content: '**Nutzen Sie systemd oder Docker, damit der Server beim Booten startet und nach einem Absturz neu anläuft.** Der erste Block zeigt das systemd-Override für Ollama und einen Docker-Befehl, der zweite einen minimalen nginx-Serverblock, der HTTPS und Basic-Authentifizierung vor einen nur auf Loopback lauschenden Server setzt.',
        items: [
          'Beobachten Sie GPU-Speicher (`nvidia-smi`) und Server-Logs (`journalctl -u ollama`, `docker logs`).',
          'Setzen Sie ausdrückliche Grenzen: `OLLAMA_NUM_PARALLEL` und `OLLAMA_MAX_QUEUE` bei Ollama, `-np` und `-c` bei llama-server, `--gpu-memory-utilization` bei vLLM.',
          'Ergänzen Sie einen Health-Check gegen einen günstigen Endpunkt wie `/health` bei llama-server; Ollama und vLLM bieten eigene Endpunkte zur Modellliste.',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei Headless-Deployments',
        items: [
          '**Einen Port ohne Authentifizierung ins Netzwerk veröffentlichen.** Prüfen Sie mit `ss -tlnp` oder `docker ps` auf an 0.0.0.0 gebundene Ports.',
          '**`--api-key` als einzigen Schutz verwenden.** Bei llama-server bleibt `/health` öffentlich, bei vLLM sind einige Endpunkte nicht abgedeckt.',
          '**Zwei Server auf einer GPU.** Sie konkurrieren um denselben VRAM; geben Sie jedem eine eigene GPU oder betreiben Sie nur einen.',
          '**Modellnamen zwischen Werkzeugen kopieren.** Ollama-Tags (`llama3.2:3b`), GGUF-Repositories und Hugging-Face-IDs sind verschiedene Namen für verschiedene Formate.',
          '**Grenzen auslassen.** Parallele Anfragen und Kontextgröße verbrauchen beide Speicher; legen Sie sie bewusst fest.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufige Fragen zu Headless-Deployments',
        faqs: [
          {
            q: 'Ist es sicher, eine lokale LLM-API ins Internet zu stellen?',
            a: 'Nicht direkt. Ollama hat keine dokumentierte API-Key-Option, `/health` von llama-server ist öffentlich und `--api-key` bei vLLM deckt nicht jeden Endpunkt ab. Lassen Sie den Server auf 127.0.0.1 und setzen Sie einen Reverse-Proxy mit Authentifizierung und HTTPS davor.',
          },
          {
            q: 'Können Ollama und vLLM gleichzeitig auf derselben GPU laufen?',
            a: 'Beide belegen GPU-Speicher und konkurrieren darum. Nutzen Sie getrennte GPUs oder betreiben Sie jeweils nur einen Server.',
          },
          {
            q: 'Wie viele gleichzeitige Nutzer verträgt Ollama?',
            a: 'Das hängt von Speicher und Einstellungen ab. Laut Ollama-FAQ legt `OLLAMA_NUM_PARALLEL` die parallelen Anfragen pro Modell fest (mehr Parallelität braucht mehr Speicher), überzählige Anfragen warten bis `OLLAMA_MAX_QUEUE`. Eine Nutzerzahl haben wir nicht gemessen.',
          },
          {
            q: 'Welchen Server sollte ich für ein Team wählen?',
            a: 'Beginnen Sie mit dem, der zu Ihrer Hardware und Ihrem Dateiformat passt: Ollama für einfache Einrichtung, llama-server für GGUF-Modelle, vLLM für GPU-Betrieb mit vielen gleichzeitigen Anfragen. Testen Sie vor der Entscheidung mit Ihrer eigenen Last.',
          },
          {
            q: 'Was bedeutet das für den Datenschutz (DSGVO)?',
            a: 'Ein Server auf eigener Hardware hält Prompts auf Ihrer Infrastruktur, solange kein Client eine Cloud-API anspricht. Ob Ihr Betrieb DSGVO-Pflichten erfüllt (Zugriffskontrolle, Protokollierung, Auftragsverarbeitung), hängt vom Gesamtaufbau ab; das ist keine Rechtsberatung, im Zweifel fragen Sie Ihre Datenschutzbeauftragten.',
          },
          {
            q: 'Reicht das für den Einsatz im Mittelstand?',
            a: 'Für interne Werkzeuge kleiner Teams kann ein einzelner Server genügen. Planen Sie Zugriffskontrolle, Updates und Monitoring ein und testen Sie die erwartete Last, bevor Sie Mitarbeitende darauf verweisen.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) — Einrichtung von Ollama.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/de/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — Engine-Vergleich.',
          '[OpenAI-kompatible API für lokale LLMs](/de/local-llms/local-llm-openai-compatible-api) — API-Dokumentation.',
          '[Hardware-Leitfaden für lokale LLMs](/de/local-llms/local-llm-hardware-guide) — Hardware-Anforderungen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST, Parallelität und Warteschlange, nginx-Proxy.',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — systemd-Dienst und Override-Datei.',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Docker-Befehle.',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — Optionen, Standardwerte, /health und Metriken.',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — Warnung, welche Endpunkte --api-key abdeckt.',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Docker-Image und Beispiele.',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — Netzwerkisolation und Multi-Node-Verkehr.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'LLM locaux headless en 2026 : exécuter Ollama, llama.cpp et vLLM comme serveur d\'API en sécurité',
    heroImage: '/images/headless-local-llms-overview-hero-fr.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Serveur LLM local headless : Ollama, llama.cpp, vLLM',
    intro: 'Un LLM local headless est un modèle qui tourne comme service en arrière-plan et auquel on accède par une API HTTP plutôt que par une fenêtre de chat. Ce guide montre comment démarrer Ollama, llama.cpp (llama-server) et vLLM ainsi, avec des options et fichiers de service tirés de la documentation de chaque projet. Il rappelle aussi ce que dit la documentation sur l\'exposition réseau : quelles valeurs par défaut n\'écoutent que sur localhost, quelles options de clé d\'API existent et ce qu\'elles ne protègent pas.',
    metaDescription: 'Exécutez un LLM local comme serveur d\'API : Ollama, llama.cpp llama-server et vLLM, avec exemples systemd et Docker, clés d\'API et exposition réseau sûre.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Un LLM local headless tourne comme service en arrière-plan et répond via une API HTTP, sans interface de chat. Ollama, llama.cpp (llama-server) et vLLM proposent chacun une API compatible OpenAI. Liez-le à 127.0.0.1 et placez devant un proxy inverse avec authentification et HTTPS avant que d\'autres sur le réseau puissent l\'atteindre.**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Ce que signifie headless',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama, llama-server et vLLM comparés',
        anchor: '#engines',
      },
      {
        label: 'Ollama en headless',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-server en headless',
        anchor: '#llama-server',
      },
      {
        label: 'vLLM en headless',
        anchor: '#vllm-headless',
      },
      {
        label: 'Sécuriser l\'API',
        anchor: '#security',
      },
      {
        label: 'L\'exécuter comme service',
        anchor: '#production',
      },
      {
        label: 'Erreurs courantes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Questions fréquentes',
        anchor: '#faq',
      },
      {
        label: 'Lectures associées',
        anchor: '#related-reading',
      },
      {
        label: 'Sources',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un LLM local headless est un modèle servi par une API HTTP, sans fenêtre de chat, que d\'autres programmes appellent depuis Python, Node.js ou curl ; Ollama, llama-server et vLLM sont trois façons courantes d\'en exécuter un.',
          },
          {
            type: 'plain-terms',
            text: 'Headless signifie que le modèle tourne discrètement en arrière-plan et que vos propres programmes lui parlent, comme un site web à sa base de données. L\'essentiel est l\'accès : gardez le serveur sur votre machine tant que vous n\'avez pas ajouté authentification et chiffrement devant.',
          },
        ],
        items: [
          'Headless signifie sans interface de chat : le modèle est servi via une API HTTP. **Ollama**, **llama.cpp** (`llama-server`) et **vLLM** fournissent chacun un point d\'accès compatible OpenAI sous `/v1`.',
          '**Ollama :** `ollama serve` écoute par défaut sur 127.0.0.1, port 11434 ; changez-le avec la variable d\'environnement `OLLAMA_HOST`.',
          '**llama-server :** `--host` vaut 127.0.0.1 par défaut ; `--api-key` active la vérification de clé, mais le point `/health` reste public.',
          '**vLLM :** `vllm serve <modèle>` ; sa documentation avertit que `--api-key` ne protège que certains préfixes de chemin, ne vous y fiez donc pas seul.',
          '**Sécurité :** aucun de ces serveurs ne doit être exposé directement sur Internet. Restez sur 127.0.0.1, limitez les ports par un pare-feu et utilisez un proxy inverse avec authentification et HTTPS pour l\'accès distant.',
          '**Choisir :** Ollama est le plus simple à exécuter ; llama-server est un binaire unique pour les modèles GGUF ; vLLM est conçu pour servir de nombreuses requêtes simultanées sur GPU. Nous ne les avons pas comparés par des mesures.',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: 'Que signifie headless pour un LLM local ?',
        content: [
          '**Headless signifie que le modèle tourne comme service sans interface graphique ; des programmes lui parlent via une API au lieu d\'une personne qui tape dans une fenêtre.** Les trois serveurs ci-dessous exposent une API HTTP compatible OpenAI, ce qui permet souvent de pointer les bibliothèques clientes OpenAI existantes vers eux en changeant l\'URL de base.',
          'Les usages typiques sont les scripts et traitements par lots, les outils internes et les applications sur un serveur sans écran. En contrepartie, vous gérez le processus : journaux, redémarrages, limites mémoire et contrôle d\'accès.',
          'La destination de vos données dépend de la configuration : un modèle servi sur votre matériel garde les prompts sur cette machine et sur le chemin réseau vers ses clients, alors qu\'un client pointé vers une API cloud les envoie à ce fournisseur.',
        ],
      },
      engines: {
        id: 'engines',
        title: 'Comment Ollama, llama-server et vLLM se comparent-ils en headless ?',
        content: '**Les trois peuvent servir un modèle via une API compatible OpenAI ; ils diffèrent par leurs valeurs par défaut, leur authentification et leur matériel cible.** Versions et dates correspondent au plus récent entre la dernière release GitHub et le dernier push, lus via l\'API GitHub le 2026-12-11.',
        columns: [
          'Serveur',
          'Liaison par défaut',
          'Option de clé API',
          'Licence',
          'Version · dernière mise à jour',
        ],
        rows: [
          {
            Serveur: '[Ollama](https://ollama.com)',
            'Liaison par défaut': '127.0.0.1:11434',
            'Option de clé API': 'Aucune documentée ; proxy',
            Licence: 'MIT',
            'Version · dernière mise à jour': 'v0.40.22 · 2026-12-11',
          },
          {
            Serveur: '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            'Liaison par défaut': '127.0.0.1 (--host)',
            'Option de clé API': '--api-key / --api-key-file',
            Licence: 'MIT',
            'Version · dernière mise à jour': 'v1.1.1 · 2026-12-11',
          },
          {
            Serveur: '[vLLM](https://github.com/vllm-project/vllm)',
            'Liaison par défaut': 'Définir --host explicitement',
            'Option de clé API': '--api-key (certains chemins)',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: 'Sources : documentation et dépôt de chaque projet (voir Sources). Le tableau décrit les valeurs par défaut selon la documentation lue ; vérifiez celle de votre version installée. Nous n\'avons pas mesuré les trois serveurs.',
      },
      ollama: {
        id: 'ollama-headless',
        title: 'Comment exécuter Ollama en headless ?',
        content: '**`ollama serve` démarre l\'API sans interface ; par défaut elle écoute sur 127.0.0.1, port 11434.** Selon la FAQ d\'Ollama, l\'adresse de liaison se change avec la variable d\'environnement `OLLAMA_HOST`. Le client OpenAI exige une clé non vide, mais Ollama ne la vérifie pas.',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'Sous Linux, l\'installateur crée un service systemd ; définissez les variables avec `systemctl edit ollama.service`, puis `systemctl daemon-reload` et `systemctl restart ollama` (FAQ Ollama).',
          'D\'après la FAQ, `OLLAMA_NUM_PARALLEL` fixe les requêtes parallèles par modèle (plus de parallélisme demande plus de mémoire) et `OLLAMA_MAX_QUEUE` le nombre de requêtes en attente avant rejet (512 par défaut).',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: 'Comment exécuter llama.cpp comme serveur headless ?',
        content: '**`llama-server` est le serveur HTTP livré avec llama.cpp ; il sert des modèles GGUF et une API compatible OpenAI.** Son README liste `--host` (127.0.0.1 par défaut), `--port`, `--api-key`, `--api-key-file`, `-np` pour les slots parallèles et `-hf` pour télécharger un modèle depuis Hugging Face. Nous passons `--port` explicitement pour que l\'exemple ne dépende pas de la valeur par défaut.',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'Le README indique que `/health` est public et ne vérifie pas la clé d\'API : une clé ne masque donc pas ce point d\'accès.',
          '`--metrics` active un point compatible Prometheus (désactivé par défaut) ; selon le README, la supervision `--slots` est activée par défaut, gardez donc le port privé.',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: 'Comment exécuter vLLM en headless ?',
        content: '**`vllm serve <modèle>` démarre le serveur compatible OpenAI de vLLM.** Il demande un GPU pris en charge et télécharge le modèle depuis Hugging Face sauf si vous indiquez un chemin local. L\'exemple fixe `--host` et `--port` explicitement et utilise `--gpu-memory-utilization` pour plafonner la part de mémoire GPU utilisable par vLLM.',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'La documentation de vLLM avertit que `--api-key` (ou `VLLM_API_KEY`) n\'authentifie que les points sous `/v1`, `/v2`, `/inference` et `/cohere` ; d\'autres, comme `/invocations`, ne sont pas couverts, d\'où sa recommandation d\'un proxy inverse.',
          'Avec Docker, la documentation de vLLM monte le cache Hugging Face et publie le port 8000 ; nous lions le port publié à 127.0.0.1.',
        ],
      },
      security: {
        id: 'security',
        title: 'Comment sécuriser une API de LLM headless ?',
        content: '**Considérez l\'API comme non authentifiée tant que vous n\'avez pas ajouté vous-même une couche : quiconque atteint le port peut utiliser votre GPU et lire ce qui est envoyé au modèle.** Les configurations ci-dessus écoutent sur localhost ; le risque commence quand vous changez l\'adresse de liaison ou publiez un port Docker.',
        items: [
          '**Restez sur la boucle locale.** Gardez `127.0.0.1` pour les clients locaux. Docker `-p 11434:11434` publie sur toutes les interfaces ; utilisez `-p 127.0.0.1:11434:11434`.',
          '**Ne définissez pas `OLLAMA_HOST=0.0.0.0` sans pare-feu.** Cela expose à tout votre réseau une API sans vérification de clé.',
          '**Utilisez un proxy inverse pour l\'accès distant.** Terminez-y le HTTPS et exigez une authentification ; la FAQ d\'Ollama décrit un proxy nginx et la documentation de vLLM en recommande un.',
          '**Limitez ce qui est accessible par ailleurs.** Restreignez les ports par un pare-feu, gardez privés les points de supervision et le trafic multi-nœuds de vLLM sur un réseau isolé (guide de sécurité vLLM).',
        ],
      },
      production: {
        id: 'production',
        title: 'Comment l\'exécuter comme service géré ?',
        content: '**Utilisez systemd ou Docker pour que le serveur démarre au boot et redémarre après un plantage.** Le premier bloc montre l\'override systemd d\'Ollama et une commande Docker ; le second un bloc nginx minimal qui ajoute HTTPS et authentification basique devant un serveur n\'écoutant que sur la boucle locale.',
        items: [
          'Surveillez la mémoire GPU (`nvidia-smi`) et les journaux du serveur (`journalctl -u ollama`, `docker logs`).',
          'Fixez des limites explicites : `OLLAMA_NUM_PARALLEL` et `OLLAMA_MAX_QUEUE` pour Ollama, `-np` et `-c` pour llama-server, `--gpu-memory-utilization` pour vLLM.',
          'Ajoutez un contrôle de santé sur un point peu coûteux comme `/health` de llama-server ; Ollama et vLLM exposent leurs propres points de liste de modèles.',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes des déploiements headless',
        items: [
          '**Publier un port sur le réseau sans authentification.** Vérifiez avec `ss -tlnp` ou `docker ps` les ports liés à 0.0.0.0.',
          '**Se reposer sur `--api-key` comme seule protection.** Pour llama-server, `/health` reste public ; pour vLLM, certains points ne sont pas couverts.',
          '**Deux serveurs sur un seul GPU.** Ils se disputent la même VRAM ; donnez un GPU à chacun ou n\'en lancez qu\'un.',
          '**Copier un nom de modèle d\'un outil à l\'autre.** Les tags Ollama (`llama3.2:3b`), les dépôts GGUF et les ID Hugging Face sont des noms différents pour des formats différents.',
          '**Omettre les limites.** Requêtes parallèles et taille de contexte consomment de la mémoire ; fixez-les délibérément.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes sur les déploiements headless',
        faqs: [
          {
            q: 'Est-il sûr d\'exposer une API de LLM local sur Internet ?',
            a: 'Pas directement. Ollama n\'a pas d\'option de clé d\'API documentée, `/health` de llama-server est public et `--api-key` de vLLM ne couvre pas tous les points d\'accès. Gardez le serveur sur 127.0.0.1 et placez devant un proxy inverse avec authentification et HTTPS.',
          },
          {
            q: 'Ollama et vLLM peuvent-ils tourner en même temps sur le même GPU ?',
            a: 'Tous deux réservent de la mémoire GPU et se la disputent. Utilisez des GPU séparés ou n\'exécutez qu\'un serveur à la fois.',
          },
          {
            q: 'Combien d\'utilisateurs simultanés Ollama gère-t-il ?',
            a: 'Cela dépend de la mémoire et des réglages. Selon la FAQ d\'Ollama, `OLLAMA_NUM_PARALLEL` fixe les requêtes parallèles par modèle (plus de parallélisme demande plus de mémoire) et les requêtes excédentaires attendent jusqu\'à `OLLAMA_MAX_QUEUE`. Nous n\'avons pas mesuré de nombre d\'utilisateurs.',
          },
          {
            q: 'Quel serveur choisir pour une équipe ?',
            a: 'Commencez par celui qui correspond à votre matériel et à votre format de fichier : Ollama pour une installation simple, llama-server pour les modèles GGUF, vLLM pour servir sur GPU de nombreuses requêtes simultanées. Testez avec votre propre charge avant de décider.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Comment installer Ollama](/fr/local-llms/how-to-install-ollama) — installation d\'Ollama.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/fr/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — comparaison des moteurs.',
          '[API compatible OpenAI pour LLM locaux](/fr/local-llms/local-llm-openai-compatible-api) — documentation de l\'API.',
          '[Guide matériel pour LLM locaux](/fr/local-llms/local-llm-hardware-guide) — besoins matériels.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST, concurrence et file d\'attente, proxy nginx.',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — Service systemd et fichier override.',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Commandes Docker.',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — Options, valeurs par défaut, /health et métriques.',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — Avertissement sur les points couverts par --api-key.',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Image Docker et exemples.',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — Isolation réseau et trafic multi-nœuds.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: '2026年のヘッドレスローカルLLM：Ollama・llama.cpp・vLLMを安全にAPIサーバー化する',
    heroImage: '/images/headless-local-llms-overview-hero-ja.webp',
    dateModified: '2026-12-11',
    seoTitle: 'ヘッドレスLLM：Ollama・llama.cpp・vLLM',
    intro: 'ヘッドレスのローカルLLMとは、チャット画面ではなくHTTP APIで呼び出す、バックグラウンドサービスとして動くモデルです。このガイドでは、各プロジェクトのドキュメントにあるオプションとサービスファイルを基に、Ollama、llama.cpp（llama-server）、vLLMをこの形で起動する方法を示します。ネットワーク公開についてドキュメントが述べる内容も扱います。どの既定値がlocalhostのみを待ち受けるか、どのAPIキー設定があり、何を保護しないかです。',
    metaDescription: 'ローカルLLMをAPIサーバーとして運用：Ollama、llama-server、vLLMの設定、systemdとDockerの例、APIキーと安全なネットワーク公開を解説します。',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**ヘッドレスのローカルLLMは、チャット画面を持たずバックグラウンドサービスとして動き、HTTP APIで応答します。Ollama、llama.cpp（llama-server）、vLLMはいずれもOpenAI互換APIを提供します。ネットワーク上の他者が到達できるようにする前に、127.0.0.1に限定し、認証とHTTPSを備えたリバースプロキシを前段に置いてください。**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '読了目安 10分',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: '要点',
        anchor: '#key-takeaways',
      },
      {
        label: 'ヘッドレスとは',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama・llama-server・vLLMの比較',
        anchor: '#engines',
      },
      {
        label: 'Ollamaをヘッドレスで動かす',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-serverをヘッドレスで動かす',
        anchor: '#llama-server',
      },
      {
        label: 'vLLMをヘッドレスで動かす',
        anchor: '#vllm-headless',
      },
      {
        label: 'APIを保護する',
        anchor: '#security',
      },
      {
        label: 'サービスとして運用する',
        anchor: '#production',
      },
      {
        label: 'よくある間違い',
        anchor: '#common-mistakes',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
      {
        label: '出典',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ヘッドレスのローカルLLMは、チャット画面を持たずHTTP APIで提供され、PythonやNode.js、curlなど他のプログラムから呼び出されるモデルです。Ollama、llama-server、vLLMは代表的な3つの実行方法です。',
          },
          {
            type: 'plain-terms',
            text: 'ヘッドレスとは、モデルが静かにバックグラウンドで動き、ウェブサイトがデータベースと通信するように自分のプログラムが話しかける形です。要はアクセス管理です。認証と暗号化を前段に用意するまで、サーバーは自分のマシン上にとどめてください。',
          },
        ],
        items: [
          'ヘッドレスはチャットUIなしで、モデルをHTTP APIで提供することです。**Ollama**、**llama.cpp**（`llama-server`）、**vLLM**はそれぞれ`/v1`配下にOpenAI互換のエンドポイントを提供します。',
          '**Ollama：** `ollama serve`は既定で127.0.0.1のポート11434を待ち受けます。変更は環境変数`OLLAMA_HOST`で行います。',
          '**llama-server：** `--host`の既定は127.0.0.1です。`--api-key`でキー検査が有効になりますが、`/health`は公開のままです。',
          '**vLLM：** `vllm serve <モデル>`で起動します。ドキュメントは、`--api-key`が保護するのは一部のパスのみなので、これだけに頼らないよう警告しています。',
          '**セキュリティ：** これらのサーバーをインターネットに直接公開しないでください。127.0.0.1にとどめ、ファイアウォールでポートを制限し、リモートアクセスには認証とHTTPSを備えたリバースプロキシを使います。',
          '**選び方：** Ollamaは最も手軽に動かせます。llama-serverはGGUFモデル向けの単一バイナリです。vLLMはGPUで多数の同時リクエストを処理するために作られています。3つを測定で比較してはいません。',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: 'ローカルLLMにおけるヘッドレスとは？',
        content: [
          '**ヘッドレスとは、モデルがグラフィカルな画面なしにサービスとして動き、人がウィンドウに入力する代わりにプログラムがAPI経由で話しかける形です。** 以下の3つのサーバーはいずれもOpenAI互換のHTTP APIを提供するため、既存のOpenAIクライアントライブラリは、通常ベースURLを変えるだけで接続できます。',
          '典型的な用途は、スクリプトやバッチ処理、社内ツール、画面のないサーバー上のアプリケーションです。その代わり、ログ、再起動、メモリ上限、アクセス制御といったプロセス管理は自分で行います。',
          'データの行き先は構成によります。自分のハードウェアで提供するモデルなら、プロンプトはそのマシンとクライアントまでのネットワーク経路にとどまります。クラウドAPIにクライアントを向ければ、そのプロバイダーに送られます。',
        ],
      },
      engines: {
        id: 'engines',
        title: 'ヘッドレス運用でOllama、llama-server、vLLMはどう違う？',
        content: '**3つともOpenAI互換APIでモデルを提供できますが、既定値、認証の選択肢、想定ハードウェアが異なります。** バージョンと日付は、GitHubの最新リリースと最終プッシュのうち新しい方で、2026-12-11にGitHub APIで取得しました。',
        columns: [
          'サーバー',
          '既定のバインド',
          'APIキー設定',
          'ライセンス',
          'バージョン · 最終更新',
        ],
        rows: [
          {
            'サーバー': '[Ollama](https://ollama.com)',
            '既定のバインド': '127.0.0.1:11434',
            'APIキー設定': '記載なし。プロキシを使用',
            'ライセンス': 'MIT',
            'バージョン · 最終更新': 'v0.40.22 · 2026-12-11',
          },
          {
            'サーバー': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            '既定のバインド': '127.0.0.1（--host）',
            'APIキー設定': '--api-key / --api-key-file',
            'ライセンス': 'MIT',
            'バージョン · 最終更新': 'v1.1.1 · 2026-12-11',
          },
          {
            'サーバー': '[vLLM](https://github.com/vllm-project/vllm)',
            '既定のバインド': '--hostを明示して指定',
            'APIキー設定': '--api-key（一部のパスのみ）',
            'ライセンス': 'Apache-2.0',
            'バージョン · 最終更新': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: '出典：各プロジェクトのドキュメントとリポジトリ（出典欄を参照）。表は読んだドキュメントに基づく既定値です。導入済みのバージョンのドキュメントで確認してください。3つのサーバーの性能は測定していません。',
      },
      ollama: {
        id: 'ollama-headless',
        title: 'Ollamaをヘッドレスで動かすには？',
        content: '**`ollama serve`はUIなしでAPIを起動し、既定では127.0.0.1のポート11434を待ち受けます。** OllamaのFAQによると、バインドアドレスは環境変数`OLLAMA_HOST`で変更します。OpenAIクライアントは空でないキー文字列を要求しますが、Ollamaはそれを検証しません。',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'Linuxではインストーラーがsystemdサービスを作成します。環境変数は`systemctl edit ollama.service`で設定し、その後`systemctl daemon-reload`と`systemctl restart ollama`を実行します（OllamaのFAQ）。',
          'FAQによると、`OLLAMA_NUM_PARALLEL`はモデルごとの並列リクエスト数（並列を増やすとメモリも増える）、`OLLAMA_MAX_QUEUE`は拒否前に待機できるリクエスト数（既定512）を設定します。',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: 'llama.cppをヘッドレスサーバーとして動かすには？',
        content: '**`llama-server`はllama.cppに付属するHTTPサーバーで、GGUFモデルとOpenAI互換APIを提供します。** READMEには`--host`（既定127.0.0.1）、`--port`、`--api-key`、`--api-key-file`、並列スロット用の`-np`、Hugging Faceからモデルを取得する`-hf`が載っています。例では既定値に依存しないよう`--port`を明示しています。',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'READMEによると`/health`は公開でAPIキーを確認しないため、キーを設定してもこのエンドポイントは隠れません。',
          '`--metrics`はPrometheus互換のエンドポイントを有効にします（既定は無効）。READMEによると`--slots`の監視は既定で有効なので、ポートは非公開にしてください。',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: 'vLLMをヘッドレスで動かすには？',
        content: '**`vllm serve <モデル>`でvLLMのOpenAI互換サーバーが起動します。** 対応GPUが必要で、ローカルパスを指定しない限りHugging Faceからモデルを取得します。例では`--host`と`--port`を明示し、`--gpu-memory-utilization`でvLLMが使えるGPUメモリの割合を制限しています。',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'vLLMのドキュメントは、`--api-key`（または`VLLM_API_KEY`）が認証するのは`/v1`、`/v2`、`/inference`、`/cohere`配下のエンドポイントのみで、`/invocations`などは対象外だと警告し、リバースプロキシを推奨しています。',
          'Dockerでは、vLLMのドキュメントはHugging Faceのキャッシュをマウントしてポート8000を公開します。ここでは公開ポートを127.0.0.1に限定しています。',
        ],
      },
      security: {
        id: 'security',
        title: 'ヘッドレスLLMのAPIを保護するには？',
        content: '**自分で保護層を追加していない限り、APIは認証なしとして扱ってください。ポートに到達できる人は誰でもGPUを使え、モデルに送られた内容を読めます。** 上記の既定の構成はlocalhostで待ち受けます。リスクはバインドアドレスを変更したり、Dockerのポートを公開したりしたときに始まります。',
        items: [
          '**ループバックにとどめる。** ローカルのクライアントには`127.0.0.1`を使います。Dockerの`-p 11434:11434`はすべてのインターフェースで公開されるため、`-p 127.0.0.1:11434:11434`を使ってください。',
          '**ファイアウォールなしで`OLLAMA_HOST=0.0.0.0`を設定しない。** キー検査のないAPIがネットワーク全体に公開されます。',
          '**リモートアクセスにはリバースプロキシを使う。** そこでHTTPSを終端し認証を要求します。OllamaのFAQにはnginxプロキシの例があり、vLLMのドキュメントもプロキシを推奨しています。',
          '**ほかに到達できるものを制限する。** ファイアウォールでポートを制限し、監視用エンドポイントは非公開にし、vLLMのマルチノード通信は隔離したネットワークに置きます（vLLMのセキュリティガイド）。',
        ],
      },
      production: {
        id: 'production',
        title: 'マネージドサービスとして運用するには？',
        content: '**systemdまたはDockerを使い、起動時の自動開始とクラッシュ後の再起動を設定します。** 1つ目のブロックはOllamaのsystemdオーバーライドとDockerコマンド、2つ目はループバックのみで待ち受けるサーバーの前にHTTPSとBasic認証を置く最小限のnginx設定です。',
        items: [
          'GPUメモリ（`nvidia-smi`）とサーバーのログ（`journalctl -u ollama`、`docker logs`）を監視します。',
          '上限を明示します。Ollamaでは`OLLAMA_NUM_PARALLEL`と`OLLAMA_MAX_QUEUE`、llama-serverでは`-np`と`-c`、vLLMでは`--gpu-memory-utilization`です。',
          'llama-serverの`/health`のような軽いエンドポイントでヘルスチェックを追加します。OllamaとvLLMにはそれぞれモデル一覧のエンドポイントがあります。',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ヘッドレス運用でよくある間違い',
        items: [
          '**認証なしでポートをネットワークに公開する。** `ss -tlnp`や`docker ps`で0.0.0.0にバインドされたポートを確認してください。',
          '**`--api-key`だけを防御にする。** llama-serverでは`/health`が公開のままで、vLLMでは一部のエンドポイントが対象外です。',
          '**1枚のGPUで2つのサーバーを動かす。** 同じVRAMを奪い合います。それぞれ別のGPUを割り当てるか、1つずつ動かしてください。',
          '**ツール間でモデル名をそのまま使い回す。** Ollamaのタグ（`llama3.2:3b`）、GGUFリポジトリ、Hugging Face IDは、別の形式を指す別の名前です。',
          '**上限を設定しない。** 並列リクエストとコンテキストサイズはどちらもメモリを消費するため、意図して設定してください。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'ヘッドレス運用のよくある質問',
        faqs: [
          {
            q: 'ローカルLLMのAPIをインターネットに公開しても安全ですか？',
            a: '直接の公開はおすすめできません。Ollamaには文書化されたAPIキー設定がなく、llama-serverの`/health`は公開で、vLLMの`--api-key`は全エンドポイントをカバーしません。サーバーは127.0.0.1にとどめ、認証とHTTPSを備えたリバースプロキシを前段に置いてください。',
          },
          {
            q: 'OllamaとvLLMを同じGPUで同時に動かせますか？',
            a: 'どちらもGPUメモリを確保するため、奪い合いになります。GPUを分けるか、一度に1つのサーバーだけ動かしてください。',
          },
          {
            q: 'Ollamaは同時に何人まで対応できますか？',
            a: 'メモリと設定によります。OllamaのFAQによると、`OLLAMA_NUM_PARALLEL`がモデルごとの並列リクエスト数（並列を増やすとメモリも増える）を決め、超過分は`OLLAMA_MAX_QUEUE`まで待機します。ユーザー数は測定していません。',
          },
          {
            q: 'チームにはどのサーバーを使うべきですか？',
            a: 'ハードウェアとファイル形式に合うものから始めてください。手軽さならOllama、GGUFモデルならllama-server、GPUで多数の同時リクエストを処理するならvLLMです。決める前に自分の負荷で試してください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) — Ollamaのセットアップ。',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/ja/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — エンジン比較。',
          '[ローカルLLMのOpenAI互換API](/ja/local-llms/local-llm-openai-compatible-api) — APIの解説。',
          '[ローカルLLMのハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) — 必要なハードウェア。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST、並列数とキュー、nginxプロキシ。',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — systemdサービスとオーバーライドファイル。',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Dockerの実行コマンド。',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — オプション、既定値、/healthとメトリクス。',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — --api-keyが対象とするエンドポイントの警告。',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Dockerイメージと実行例。',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — ネットワーク分離とマルチノード通信。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: '2026年无头本地LLM：安全地把Ollama、llama.cpp和vLLM作为API服务运行',
    heroImage: '/images/headless-local-llms-overview-hero-zh.webp',
    dateModified: '2026-12-11',
    seoTitle: '无头本地LLM服务器：Ollama、llama.cpp、vLLM',
    intro: '无头（headless）本地LLM是指作为后台服务运行、通过HTTP API而不是聊天窗口访问的模型。本指南依据各项目文档中的选项和服务文件，介绍如何以这种方式启动Ollama、llama.cpp（llama-server）和vLLM。同时说明文档对网络暴露的描述：哪些默认值只监听localhost，有哪些API密钥选项，以及它们不保护什么。',
    metaDescription: '把本地LLM作为API服务器运行：Ollama、llama-server和vLLM的配置、systemd与Docker示例、API密钥以及安全的网络暴露方式。',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**无头本地LLM作为后台服务运行，通过HTTP API响应，没有聊天界面。Ollama、llama.cpp（llama-server）和vLLM都提供OpenAI兼容的API。在网络中其他人能够访问之前，请将其绑定到127.0.0.1，并在前面加上带认证和HTTPS的反向代理。**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: '要点',
        anchor: '#key-takeaways',
      },
      {
        label: '什么是无头',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama、llama-server与vLLM对比',
        anchor: '#engines',
      },
      {
        label: 'Ollama无头运行',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-server无头运行',
        anchor: '#llama-server',
      },
      {
        label: 'vLLM无头运行',
        anchor: '#vllm-headless',
      },
      {
        label: '保护API',
        anchor: '#security',
      },
      {
        label: '作为服务运行',
        anchor: '#production',
      },
      {
        label: '常见错误',
        anchor: '#common-mistakes',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
      {
        label: '来源',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '无头本地LLM是通过HTTP API提供、没有聊天窗口的模型，其他程序可从Python、Node.js或curl调用；Ollama、llama-server和vLLM是三种常见的运行方式。',
          },
          {
            type: 'plain-terms',
            text: '无头意味着模型在后台安静运行，由你自己的程序与它通信，就像网站与数据库通信一样。关键在于访问控制：在前面加上认证和加密之前，请让服务器只留在自己的机器上。',
          },
        ],
        items: [
          '无头指没有聊天界面，模型通过HTTP API提供服务。**Ollama**、**llama.cpp**（`llama-server`）和**vLLM**都在`/v1`下提供OpenAI兼容的端点。',
          '**Ollama：** `ollama serve`默认绑定127.0.0.1的11434端口；用环境变量`OLLAMA_HOST`修改。',
          '**llama-server：** `--host`默认是127.0.0.1；`--api-key`开启密钥检查，但`/health`端点仍然公开。',
          '**vLLM：** `vllm serve <模型>`；其文档警告`--api-key`只保护部分路径前缀，不要只依赖它。',
          '**安全：** 这些服务器都不应直接暴露在互联网上。保持在127.0.0.1，用防火墙限制端口，远程访问请使用带认证和HTTPS的反向代理。',
          '**选择：** Ollama运行最简单；llama-server是面向GGUF模型的单个可执行文件；vLLM为在GPU上处理大量并发请求而设计。我们没有对三者做对比测试。',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: '本地LLM的“无头”是什么意思？',
        content: [
          '**无头是指模型作为没有图形界面的服务运行，由程序通过API与之通信，而不是由人在窗口中输入。** 下面三种服务器都提供OpenAI兼容的HTTP API，因此现有的OpenAI客户端库通常只需更改基础URL即可连接。',
          '典型用途包括脚本和批处理任务、内部工具，以及在没有屏幕的服务器上运行的应用。代价是你需要自己管理进程：日志、重启、内存限制和访问控制。',
          '数据去向取决于部署方式：在自己硬件上提供的模型，提示词只留在该机器及其到客户端的网络路径上；如果把客户端指向云端API，则会发送给该提供商。',
        ],
      },
      engines: {
        id: 'engines',
        title: '无头使用时Ollama、llama-server和vLLM有何不同？',
        content: '**三者都能通过OpenAI兼容API提供模型；区别在于默认值、认证选项和目标硬件。** 版本和日期取GitHub最新发布与最近一次推送中较新者，于2026-12-11从GitHub API读取。',
        columns: [
          '服务器',
          '默认绑定',
          'API密钥选项',
          '许可证',
          '版本 · 最近更新',
        ],
        rows: [
          {
            '服务器': '[Ollama](https://ollama.com)',
            '默认绑定': '127.0.0.1:11434',
            'API密钥选项': '文档未提供；使用代理',
            '许可证': 'MIT',
            '版本 · 最近更新': 'v0.40.22 · 2026-12-11',
          },
          {
            '服务器': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            '默认绑定': '127.0.0.1（--host）',
            'API密钥选项': '--api-key / --api-key-file',
            '许可证': 'MIT',
            '版本 · 最近更新': 'v1.1.1 · 2026-12-11',
          },
          {
            '服务器': '[vLLM](https://github.com/vllm-project/vllm)',
            '默认绑定': '请显式设置--host',
            'API密钥选项': '--api-key（仅部分路径）',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: '来源：各项目的文档和仓库（见来源）。表中为我们所读文档中的默认值；请查阅你所安装版本的文档。我们没有测量这三个服务器。',
      },
      ollama: {
        id: 'ollama-headless',
        title: '如何以无头方式运行Ollama？',
        content: '**`ollama serve`启动没有界面的API；默认监听127.0.0.1的11434端口。** 根据Ollama FAQ，绑定地址通过环境变量`OLLAMA_HOST`修改。OpenAI客户端要求密钥字符串非空，但Ollama不会校验。',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          '在Linux上，安装程序会创建systemd服务；用`systemctl edit ollama.service`设置环境变量，然后执行`systemctl daemon-reload`和`systemctl restart ollama`（Ollama FAQ）。',
          '据FAQ，`OLLAMA_NUM_PARALLEL`设置每个模型的并行请求数（并行越多占用内存越多），`OLLAMA_MAX_QUEUE`设置拒绝后续请求前可排队的请求数（默认512）。',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: '如何把llama.cpp作为无头服务器运行？',
        content: '**`llama-server`是llama.cpp自带的HTTP服务器，提供GGUF模型和OpenAI兼容API。** 其README列出了`--host`（默认127.0.0.1）、`--port`、`--api-key`、`--api-key-file`、用于并行槽位的`-np`，以及从Hugging Face下载模型的`-hf`。示例中显式传入`--port`，不依赖默认值。',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'README说明`/health`是公开的，不检查API密钥，所以设置密钥并不会隐藏该端点。',
          '`--metrics`启用与Prometheus兼容的端点（默认关闭）；README说明`--slots`监控默认开启，因此请让端口保持私有。',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: '如何以无头方式运行vLLM？',
        content: '**`vllm serve <模型>`启动vLLM的OpenAI兼容服务器。** 它需要受支持的GPU，除非指定本地路径，否则会从Hugging Face下载模型。示例显式设置了`--host`和`--port`，并用`--gpu-memory-utilization`限制vLLM可使用的GPU显存比例。',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'vLLM文档警告，`--api-key`（或`VLLM_API_KEY`）只认证`/v1`、`/v2`、`/inference`和`/cohere`下的端点；`/invocations`等其他端点不在保护范围内，因此建议使用反向代理。',
          '使用Docker时，vLLM文档挂载Hugging Face缓存并发布8000端口；我们把发布的端口绑定到127.0.0.1。',
        ],
      },
      security: {
        id: 'security',
        title: '如何保护无头LLM的API？',
        content: '**除非你自己加了一层保护，否则请把API视为未认证：能访问该端口的人都可以使用你的GPU，并读取发送给模型的内容。** 上述默认配置监听localhost；风险始于你修改绑定地址或发布Docker端口之时。',
        items: [
          '**保持在回环地址。** 本地客户端使用`127.0.0.1`。Docker的`-p 11434:11434`会在所有接口上发布；请改用`-p 127.0.0.1:11434:11434`。',
          '**没有防火墙时不要设置`OLLAMA_HOST=0.0.0.0`。** 这会把一个没有密钥检查的API暴露给整个网络。',
          '**远程访问使用反向代理。** 在代理处终止HTTPS并要求认证；Ollama FAQ介绍了nginx代理，vLLM文档也推荐使用代理。',
          '**限制其他可访问的内容。** 用防火墙限制端口，保持监控端点私有，并把vLLM的多节点流量放在隔离网络中（vLLM安全指南）。',
        ],
      },
      production: {
        id: 'production',
        title: '如何作为受管服务运行？',
        content: '**使用systemd或Docker，让服务器开机启动并在崩溃后重启。** 第一个代码块展示Ollama的systemd覆盖配置和一条Docker命令，第二个是一份最小的nginx配置，在仅监听回环地址的服务器前加上HTTPS和基本认证。',
        items: [
          '监控GPU显存（`nvidia-smi`）和服务器日志（`journalctl -u ollama`、`docker logs`）。',
          '明确设置限制：Ollama用`OLLAMA_NUM_PARALLEL`和`OLLAMA_MAX_QUEUE`，llama-server用`-np`和`-c`，vLLM用`--gpu-memory-utilization`。',
          '对开销小的端点做健康检查，例如llama-server的`/health`；Ollama和vLLM各有自己的模型列表端点。',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '无头部署的常见错误',
        items: [
          '**未经认证就把端口发布到网络。** 用`ss -tlnp`或`docker ps`检查是否有端口绑定到0.0.0.0。',
          '**只依赖`--api-key`作为保护。** llama-server的`/health`仍然公开，vLLM的部分端点不在保护范围内。',
          '**在一块GPU上运行两个服务器。** 它们会争用同一块显存；给每个分配独立GPU，或一次只运行一个。',
          '**在不同工具间照搬模型名称。** Ollama标签（`llama3.2:3b`）、GGUF仓库和Hugging Face ID是针对不同格式的不同名称。',
          '**不设限制。** 并行请求数和上下文长度都会占用内存，请有意识地设置。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '无头部署常见问题',
        faqs: [
          {
            q: '把本地LLM的API暴露到互联网安全吗？',
            a: '不建议直接暴露。Ollama没有文档记载的API密钥选项，llama-server的`/health`是公开的，vLLM的`--api-key`并未覆盖所有端点。请让服务器保持在127.0.0.1，并在前面加上带认证和HTTPS的反向代理。',
          },
          {
            q: 'Ollama和vLLM能同时在同一块GPU上运行吗？',
            a: '两者都会占用GPU显存，因此会争用。请使用不同的GPU，或一次只运行一个服务器。',
          },
          {
            q: 'Ollama能支持多少并发用户？',
            a: '取决于内存和设置。根据Ollama FAQ，`OLLAMA_NUM_PARALLEL`设置每个模型的并行请求数（并行越多占用内存越多），超出的请求会排队，上限为`OLLAMA_MAX_QUEUE`。我们没有测量过用户数量。',
          },
          {
            q: '团队应该选哪个服务器？',
            a: '先选与你的硬件和文件格式相符的：想简单上手用Ollama，GGUF模型用llama-server，在GPU上处理大量并发请求用vLLM。决定前请用自己的负载测试。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[如何安装Ollama](/zh/local-llms/how-to-install-ollama) — Ollama的安装配置。',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/zh/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — 引擎对比。',
          '[本地LLM的OpenAI兼容API](/zh/local-llms/local-llm-openai-compatible-api) — API文档。',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — 硬件要求。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST、并发与队列设置、nginx代理。',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — systemd服务与覆盖文件。',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Docker运行命令。',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — 选项、默认值、/health与指标。',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — 关于--api-key覆盖哪些端点的警告。',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Docker镜像与运行示例。',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — 网络隔离与多节点流量。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: '2026년 헤드리스 로컬 LLM: Ollama, llama.cpp, vLLM을 안전하게 API 서버로 운영하기',
    heroImage: '/images/headless-local-llms-overview-hero-ko.webp',
    dateModified: '2026-12-11',
    seoTitle: '헤드리스 로컬 LLM: Ollama, llama.cpp, vLLM',
    intro: '헤드리스 로컬 LLM은 채팅 창이 아니라 HTTP API로 접근하는, 백그라운드 서비스로 실행되는 모델입니다. 이 가이드는 각 프로젝트 문서에 나온 옵션과 서비스 파일을 바탕으로 Ollama, llama.cpp(llama-server), vLLM을 이런 방식으로 시작하는 방법을 보여 드립니다. 네트워크 노출에 대해 문서가 말하는 내용도 다룹니다. 어떤 기본값이 localhost에서만 수신하는지, 어떤 API 키 옵션이 있고 무엇을 보호하지 않는지입니다.',
    metaDescription: '로컬 LLM을 API 서버로 운영하기: Ollama, llama-server, vLLM 설정, systemd와 Docker 예제, API 키, 안전한 네트워크 노출 방법을 설명합니다.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**헤드리스 로컬 LLM은 채팅 인터페이스 없이 백그라운드 서비스로 실행되며 HTTP API로 응답합니다. Ollama, llama.cpp(llama-server), vLLM은 모두 OpenAI 호환 API를 제공합니다. 네트워크의 다른 사용자가 접근하기 전에 127.0.0.1에 바인딩하고, 인증과 HTTPS를 갖춘 리버스 프록시를 앞에 두십시오.**',
    audience: 'Developers and admins running local LLMs as a service on their own hardware',
    readTime: '10분 읽기',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'headless LLM',
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: '헤드리스란?',
        anchor: '#what-is-headless',
      },
      {
        label: 'Ollama, llama-server, vLLM 비교',
        anchor: '#engines',
      },
      {
        label: 'Ollama 헤드리스',
        anchor: '#ollama-headless',
      },
      {
        label: 'llama-server 헤드리스',
        anchor: '#llama-server',
      },
      {
        label: 'vLLM 헤드리스',
        anchor: '#vllm-headless',
      },
      {
        label: 'API 보호하기',
        anchor: '#security',
      },
      {
        label: '서비스로 운영하기',
        anchor: '#production',
      },
      {
        label: '흔한 실수',
        anchor: '#common-mistakes',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
      {
        label: '출처',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '헤드리스 로컬 LLM은 채팅 창 없이 HTTP API로 제공되며 Python, Node.js, curl 같은 다른 프로그램이 호출하는 모델입니다. Ollama, llama-server, vLLM은 이를 실행하는 대표적인 세 가지 방법입니다.',
          },
          {
            type: 'plain-terms',
            text: '헤드리스란 모델이 조용히 백그라운드에서 실행되고, 웹사이트가 데이터베이스와 통신하듯 직접 만든 프로그램이 모델과 통신하는 방식입니다. 핵심은 접근 관리입니다. 인증과 암호화를 앞에 두기 전에는 서버를 자신의 컴퓨터 안에 두십시오.',
          },
        ],
        items: [
          '헤드리스는 채팅 UI 없이 모델을 HTTP API로 제공하는 방식입니다. **Ollama**, **llama.cpp**(`llama-server`), **vLLM**은 모두 `/v1` 아래에 OpenAI 호환 엔드포인트를 제공합니다.',
          '**Ollama:** `ollama serve`는 기본적으로 127.0.0.1의 11434 포트에서 수신합니다. 환경 변수 `OLLAMA_HOST`로 바꿉니다.',
          '**llama-server:** `--host` 기본값은 127.0.0.1입니다. `--api-key`로 키 검사를 켤 수 있지만 `/health` 엔드포인트는 공개 상태로 남습니다.',
          '**vLLM:** `vllm serve <모델>`로 실행합니다. 문서는 `--api-key`가 일부 경로 접두사만 보호한다고 경고하므로 이것만 믿지 마십시오.',
          '**보안:** 이 서버들을 인터넷에 직접 노출하지 마십시오. 127.0.0.1에 두고, 방화벽으로 포트를 제한하며, 원격 접속에는 인증과 HTTPS를 갖춘 리버스 프록시를 사용하십시오.',
          '**선택:** Ollama는 실행이 가장 간단하고, llama-server는 GGUF 모델용 단일 바이너리이며, vLLM은 GPU에서 많은 동시 요청을 처리하도록 만들어졌습니다. 세 가지를 측정으로 비교하지는 않았습니다.',
        ],
      },
      whatIsHeadless: {
        id: 'what-is-headless',
        title: '로컬 LLM에서 헤드리스란 무엇인가요?',
        content: [
          '**헤드리스란 모델이 그래픽 인터페이스 없이 서비스로 실행되고, 사람이 창에 입력하는 대신 프로그램이 API로 통신하는 방식입니다.** 아래 세 서버는 모두 OpenAI 호환 HTTP API를 제공하므로, 기존 OpenAI 클라이언트 라이브러리는 대개 기본 URL만 바꾸면 연결할 수 있습니다.',
          '대표적인 용도는 스크립트와 배치 작업, 내부 도구, 화면 없는 서버의 애플리케이션입니다. 대신 로그, 재시작, 메모리 제한, 접근 제어 같은 프로세스 관리는 직접 해야 합니다.',
          '데이터가 어디로 가는지는 구성에 따라 다릅니다. 자신의 하드웨어에서 제공하는 모델은 프롬프트가 그 컴퓨터와 클라이언트까지의 네트워크 경로에 머물고, 클라이언트를 클라우드 API로 향하게 하면 해당 제공업체로 전송됩니다.',
        ],
      },
      engines: {
        id: 'engines',
        title: '헤드리스 사용 시 Ollama, llama-server, vLLM은 어떻게 다른가요?',
        content: '**세 가지 모두 OpenAI 호환 API로 모델을 제공할 수 있으며, 기본값, 인증 옵션, 대상 하드웨어가 다릅니다.** 버전과 날짜는 GitHub 최신 릴리스와 마지막 푸시 중 더 최근 것으로, 2026-12-11에 GitHub API에서 읽었습니다.',
        columns: [
          '서버',
          '기본 바인딩',
          'API 키 옵션',
          '라이선스',
          '버전 · 마지막 업데이트',
        ],
        rows: [
          {
            '서버': '[Ollama](https://ollama.com)',
            '기본 바인딩': '127.0.0.1:11434',
            'API 키 옵션': '문서에 없음, 프록시 사용',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': 'v0.40.22 · 2026-12-11',
          },
          {
            '서버': '[llama.cpp](https://github.com/ggml-org/llama.cpp)',
            '기본 바인딩': '127.0.0.1 (--host)',
            'API 키 옵션': '--api-key / --api-key-file',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': 'v1.1.1 · 2026-12-11',
          },
          {
            '서버': '[vLLM](https://github.com/vllm-project/vllm)',
            '기본 바인딩': '--host를 명시적으로 지정',
            'API 키 옵션': '--api-key (일부 경로만)',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v0.35.0 · 2026-12-11',
          },
        ],
        note: '출처: 각 프로젝트의 문서와 저장소(출처 참조). 표는 읽은 문서 기준의 기본값입니다. 설치한 버전의 문서를 확인하십시오. 세 서버의 성능은 측정하지 않았습니다.',
      },
      ollama: {
        id: 'ollama-headless',
        title: 'Ollama를 헤드리스로 실행하려면?',
        content: '**`ollama serve`는 UI 없이 API를 시작하며, 기본적으로 127.0.0.1의 11434 포트에서 수신합니다.** Ollama FAQ에 따르면 바인드 주소는 환경 변수 `OLLAMA_HOST`로 바꿉니다. OpenAI 클라이언트는 비어 있지 않은 키 문자열을 요구하지만 Ollama는 이를 검사하지 않습니다.',
        codeBlock: '# --- Shell ---\n# Skip "ollama serve" if the Ollama app or the systemd service already runs\n# (a second "ollama serve" fails with "address already in use")\nollama serve &\nollama pull llama3.2:3b\n\n# Call the OpenAI-compatible endpoint\ncurl http://127.0.0.1:11434/v1/chat/completions \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model": "llama3.2:3b", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# --- Python file (client.py), after: pip install openai ---\n# The key must be a non-empty string but is not checked by Ollama\nfrom openai import OpenAI\nclient = OpenAI(base_url="http://127.0.0.1:11434/v1", api_key="ollama")\nr = client.chat.completions.create(model="llama3.2:3b",\n    messages=[{"role": "user", "content": "Hello"}])\nprint(r.choices[0].message.content)',
        codeLanguage: 'text',
        items: [
          'Linux에서는 설치 프로그램이 systemd 서비스를 만듭니다. `systemctl edit ollama.service`로 환경 변수를 설정한 뒤 `systemctl daemon-reload`와 `systemctl restart ollama`를 실행합니다(Ollama FAQ).',
          'FAQ에 따르면 `OLLAMA_NUM_PARALLEL`은 모델당 병렬 요청 수(병렬이 늘면 메모리도 더 필요)를, `OLLAMA_MAX_QUEUE`는 이후 요청을 거부하기 전에 대기할 수 있는 요청 수(기본 512)를 정합니다.',
        ],
      },
      llamaServer: {
        id: 'llama-server',
        title: 'llama.cpp를 헤드리스 서버로 실행하려면?',
        content: '**`llama-server`는 llama.cpp에 포함된 HTTP 서버로, GGUF 모델과 OpenAI 호환 API를 제공합니다.** README에는 `--host`(기본 127.0.0.1), `--port`, `--api-key`, `--api-key-file`, 병렬 슬롯용 `-np`, Hugging Face에서 모델을 받는 `-hf`가 나와 있습니다. 예제는 기본값에 의존하지 않도록 `--port`를 명시합니다.',
        codeBlock: '# Serve a GGUF model from Hugging Face; listens on 127.0.0.1 unless --host says otherwise\nexport LLAMA_API_KEY="$(openssl rand -hex 24)"\nllama-server -hf ggml-org/gemma-3-1b-it-GGUF \\\n  --host 127.0.0.1 --port 8080 \\\n  --api-key "$LLAMA_API_KEY" \\\n  -np 2 -c 8192\n\n# Call it (OpenAI-compatible API); /health is public and needs no key\ncurl http://127.0.0.1:8080/v1/chat/completions \\\n  -H "Authorization: Bearer $LLAMA_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"messages": [{"role": "user", "content": "Hello"}]}\'\ncurl http://127.0.0.1:8080/health',
        codeLanguage: 'bash',
        items: [
          'README에 따르면 `/health`는 공개이며 API 키를 검사하지 않으므로, 키를 설정해도 이 엔드포인트는 가려지지 않습니다.',
          '`--metrics`는 Prometheus 호환 엔드포인트를 켭니다(기본 꺼짐). README에 따르면 `--slots` 모니터링은 기본으로 켜져 있으므로 포트를 비공개로 유지하십시오.',
        ],
      },
      vllm: {
        id: 'vllm-headless',
        title: 'vLLM을 헤드리스로 실행하려면?',
        content: '**`vllm serve <모델>`은 vLLM의 OpenAI 호환 서버를 시작합니다.** 지원되는 GPU가 필요하며, 로컬 경로를 지정하지 않으면 Hugging Face에서 모델을 내려받습니다. 예제는 `--host`와 `--port`를 명시하고, `--gpu-memory-utilization`으로 vLLM이 사용할 GPU 메모리 비율을 제한합니다.',
        codeBlock: '# Install and serve (needs a supported GPU; the model is downloaded from Hugging Face)\npip install vllm\nexport VLLM_API_KEY="$(openssl rand -hex 24)"\nvllm serve Qwen/Qwen3-8B --host 127.0.0.1 --port 8000 \\\n  --api-key "$VLLM_API_KEY" --gpu-memory-utilization 0.90\n\n# Call it\ncurl http://127.0.0.1:8000/v1/chat/completions \\\n  -H "Authorization: Bearer $VLLM_API_KEY" -H "Content-Type: application/json" \\\n  -d \'{"model": "Qwen/Qwen3-8B", "messages": [{"role": "user", "content": "Hello"}]}\'\n\n# Docker variant: arguments after the image name go to vllm serve\ndocker run --rm --gpus all -v ~/.cache/huggingface:/root/.cache/huggingface \\\n  -p 127.0.0.1:8000:8000 vllm/vllm-openai:latest Qwen/Qwen3-8B --api-key "$VLLM_API_KEY"',
        codeLanguage: 'bash',
        items: [
          'vLLM 문서는 `--api-key`(또는 `VLLM_API_KEY`)가 `/v1`, `/v2`, `/inference`, `/cohere` 아래 엔드포인트만 인증하며 `/invocations` 같은 다른 엔드포인트는 포함되지 않는다고 경고하고, 리버스 프록시를 권장합니다.',
          'Docker에서는 vLLM 문서가 Hugging Face 캐시를 마운트하고 8000 포트를 게시합니다. 여기서는 게시한 포트를 127.0.0.1에 바인딩합니다.',
        ],
      },
      security: {
        id: 'security',
        title: '헤드리스 LLM API를 어떻게 보호하나요?',
        content: '**직접 보호 계층을 추가하지 않았다면 API를 인증이 없는 것으로 취급하십시오. 포트에 접근할 수 있는 누구나 GPU를 사용할 수 있고 모델에 보낸 내용을 읽을 수 있습니다.** 위의 기본 구성은 localhost에서 수신합니다. 바인드 주소를 바꾸거나 Docker 포트를 게시할 때 위험이 시작됩니다.',
        items: [
          '**루프백에 머무르십시오.** 로컬 클라이언트에는 `127.0.0.1`을 사용합니다. Docker `-p 11434:11434`는 모든 인터페이스에 게시하므로 `-p 127.0.0.1:11434:11434`를 사용하십시오.',
          '**방화벽 없이 `OLLAMA_HOST=0.0.0.0`을 설정하지 마십시오.** 키 검사가 없는 API가 네트워크 전체에 노출됩니다.',
          '**원격 접속에는 리버스 프록시를 사용하십시오.** 그곳에서 HTTPS를 종료하고 인증을 요구합니다. Ollama FAQ는 nginx 프록시를 설명하고 vLLM 문서도 프록시를 권장합니다.',
          '**그 밖에 접근 가능한 것을 제한하십시오.** 방화벽으로 포트를 제한하고, 모니터링 엔드포인트는 비공개로 두며, vLLM 멀티 노드 트래픽은 격리된 네트워크에 두십시오(vLLM 보안 가이드).',
        ],
      },
      production: {
        id: 'production',
        title: '관리되는 서비스로 실행하려면?',
        content: '**systemd 또는 Docker를 사용해 부팅 시 서버가 시작되고 충돌 후 재시작되게 하십시오.** 첫 번째 블록은 Ollama의 systemd 오버라이드와 Docker 명령이고, 두 번째는 루프백에서만 수신하는 서버 앞에 HTTPS와 기본 인증을 두는 최소한의 nginx 설정입니다.',
        items: [
          'GPU 메모리(`nvidia-smi`)와 서버 로그(`journalctl -u ollama`, `docker logs`)를 확인하십시오.',
          '제한을 명시하십시오. Ollama는 `OLLAMA_NUM_PARALLEL`과 `OLLAMA_MAX_QUEUE`, llama-server는 `-np`와 `-c`, vLLM은 `--gpu-memory-utilization`입니다.',
          'llama-server의 `/health`처럼 부담이 적은 엔드포인트로 상태 검사를 추가하십시오. Ollama와 vLLM은 각자의 모델 목록 엔드포인트를 제공합니다.',
        ],
        codeBlock: '# --- Shell: Linux service installed by the Ollama installer: add settings with an override\nsudo systemctl edit ollama.service\n# In the editor that opens, paste these lines (this is a systemd file, not shell):\n#   [Service]\n#   Environment="OLLAMA_HOST=127.0.0.1:11434"\n#   Environment="OLLAMA_NUM_PARALLEL=2"\n#   Environment="OLLAMA_MAX_QUEUE=512"\nsudo systemctl daemon-reload\nsudo systemctl restart ollama\n\n# --- Shell: or run Ollama in Docker, published on the local machine only (NVIDIA GPU, container toolkit installed)\ndocker run -d --gpus=all -v ollama:/root/.ollama \\\n  -p 127.0.0.1:11434:11434 --name ollama ollama/ollama\n\n# --- nginx config file (not shell), e.g. /etc/nginx/conf.d/llm.conf ---\n# Reverse proxy in front of a loopback-only model server (HTTPS and authentication belong here)\n# Example nginx server block; certificate paths and the htpasswd file are yours to create\nserver {\n  listen 443 ssl;\n  server_name llm.example.com;\n  ssl_certificate     /etc/ssl/llm.example.com.pem;\n  ssl_certificate_key /etc/ssl/llm.example.com.key;\n  auth_basic "LLM API";\n  auth_basic_user_file /etc/nginx/llm.htpasswd;\n  location / {\n    proxy_pass http://127.0.0.1:11434;\n    proxy_set_header Host localhost:11434;\n    proxy_read_timeout 300s;\n    proxy_buffering off;   # keeps streamed tokens flowing\n  }\n}',
        codeLanguage: 'text',
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '헤드리스 배포의 흔한 실수',
        items: [
          '**인증 없이 포트를 네트워크에 게시한다.** `ss -tlnp` 또는 `docker ps`로 0.0.0.0에 바인딩된 포트를 확인하십시오.',
          '**`--api-key`만 믿는다.** llama-server는 `/health`가 공개로 남고, vLLM은 일부 엔드포인트가 포함되지 않습니다.',
          '**GPU 하나에서 서버 두 개를 실행한다.** 같은 VRAM을 두고 경쟁합니다. 각각 GPU를 따로 주거나 한 번에 하나만 실행하십시오.',
          '**도구 사이에서 모델 이름을 그대로 복사한다.** Ollama 태그(`llama3.2:3b`), GGUF 저장소, Hugging Face ID는 서로 다른 형식을 가리키는 다른 이름입니다.',
          '**제한을 두지 않는다.** 병렬 요청과 컨텍스트 크기는 모두 메모리를 사용하므로 의도적으로 설정하십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '헤드리스 배포에 대한 자주 묻는 질문',
        faqs: [
          {
            q: '로컬 LLM API를 인터넷에 노출해도 안전한가요?',
            a: '직접 노출은 권하지 않습니다. Ollama에는 문서화된 API 키 옵션이 없고, llama-server의 `/health`는 공개이며, vLLM의 `--api-key`는 모든 엔드포인트를 포함하지 않습니다. 서버를 127.0.0.1에 두고 인증과 HTTPS를 갖춘 리버스 프록시를 앞에 두십시오.',
          },
          {
            q: 'Ollama와 vLLM을 같은 GPU에서 동시에 실행할 수 있나요?',
            a: '둘 다 GPU 메모리를 할당하므로 서로 경쟁합니다. GPU를 분리하거나 한 번에 하나의 서버만 실행하십시오.',
          },
          {
            q: 'Ollama는 동시 사용자를 몇 명까지 처리하나요?',
            a: '메모리와 설정에 따라 다릅니다. Ollama FAQ에 따르면 `OLLAMA_NUM_PARALLEL`이 모델당 병렬 요청 수(병렬이 늘면 메모리도 더 필요)를 정하고, 초과 요청은 `OLLAMA_MAX_QUEUE`까지 대기합니다. 사용자 수는 측정하지 않았습니다.',
          },
          {
            q: '팀에는 어떤 서버를 써야 하나요?',
            a: '하드웨어와 파일 형식에 맞는 것부터 시작하십시오. 간단한 설정은 Ollama, GGUF 모델은 llama-server, GPU에서 많은 동시 요청을 처리하려면 vLLM입니다. 결정하기 전에 자신의 부하로 시험하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) — Ollama 설정.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/ko/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — 엔진 비교.',
          '[로컬 LLM의 OpenAI 호환 API](/ko/local-llms/local-llm-openai-compatible-api) — API 문서.',
          '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — 하드웨어 요구 사항.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Ollama. FAQ: exposing Ollama, concurrency and queue settings. [github.com/ollama/ollama/blob/main/docs/faq.mdx](https://github.com/ollama/ollama/blob/main/docs/faq.mdx) — OLLAMA_HOST, 동시성과 큐 설정, nginx 프록시.',
          'Ollama. Linux guide: systemd service and overrides. [github.com/ollama/ollama/blob/main/docs/linux.mdx](https://github.com/ollama/ollama/blob/main/docs/linux.mdx) — systemd 서비스와 오버라이드 파일.',
          'Ollama. Docker guide. [github.com/ollama/ollama/blob/main/docs/docker.mdx](https://github.com/ollama/ollama/blob/main/docs/docker.mdx) — Docker 실행 명령.',
          'llama.cpp. llama-server README: options and endpoints. [github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md) — 옵션, 기본값, /health와 메트릭.',
          'vLLM. OpenAI-compatible server (API key limits). [github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md](https://github.com/vllm-project/vllm/blob/main/docs/serving/online_serving/openai_compatible_server.md) — --api-key가 포함하는 엔드포인트에 대한 경고.',
          'vLLM. Using Docker. [github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md](https://github.com/vllm-project/vllm/blob/main/docs/deployment/docker.md) — Docker 이미지와 실행 예제.',
          'vLLM. Security guide. [github.com/vllm-project/vllm/blob/main/docs/usage/security.md](https://github.com/vllm-project/vllm/blob/main/docs/usage/security.md) — 네트워크 격리와 멀티 노드 트래픽.',
        ],
      },
    },
  },
};
