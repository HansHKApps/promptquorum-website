// Slug: xinference-llama-qwen-chatglm-mistral

import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-en.webp',
    title: 'Xinference: Run Llama 3, Qwen, ChatGLM & Mistral Locally 2026',
    seoTitle: 'Xinference 2026: Llama 3, Qwen, ChatGLM & Mistral Setup',
    intro: 'Xinference (Xorbits Inference) is an open-source server that runs Llama 3, Qwen, GLM-4 (ChatGLM), Mistral and many other model families behind one OpenAI-compatible API. Compared with Ollama, it targets setups that need several model types (chat, embedding, rerank) and can spread them across GPUs or machines. This guide covers model names, installation, login, launch commands and how Xinference compares with Ollama and vLLM. It refers to Xinference 5.0.0, released December 5, 2026.',
    metaDescription: 'Xinference serves Llama 3, Qwen, GLM-4 and Mistral. pip install, then xinference launch, and you get an OpenAI-compatible API at localhost:9997.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    audience: 'Developers and ML engineers who need a multi-model local inference server that handles Llama 3, Qwen, ChatGLM, Mistral, and embedding models through one unified OpenAI-compatible API',
    primaryTerm: 'Xinference supported models',
    targetKeywords: [
      'xinference supported models',
      'xinference llama 3 qwen chatglm mistral',
      'xinference setup guide 2026',
      'xinference vs ollama',
      'run multiple LLMs locally xinference',
      'xinference openai compatible api',
    ],
    current_models_mentioned: [
      'Llama 3.1 8B Instruct',
      'Llama 3.3 70B Instruct',
      'Qwen3 8B',
      'Qwen2.5 72B Instruct',
      'GLM-4 9B',
      'Mistral 7B Instruct v0.3',
      'Mixtral 8x7B Instruct',
    ],
    current_hardware_mentioned: ['Apple Silicon', 'NVIDIA CUDA GPU', 'CPU'],
    last_full_refresh: '2026-12-13',
    leadAnswerBlock: '**Install Xinference with `pip install "xinference[all]"`, start it with `xinference-local`, then run `xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`.** The server listens on localhost:9997 and offers an OpenAI-compatible API. Login is switched on by default since version 3.0.',
    quickAnswerTop: {
      en: {
        question: 'What models does Xinference support?',
        answer: 'Xinference ships built-in definitions for more than 100 LLM families, including Llama 3.1 and 3.3, Qwen2.5 and Qwen3, GLM-4, Mistral 7B and Mixtral, plus embedding, rerank, image and audio models. Each one is started with `xinference launch` and served through an API at localhost:9997/v1.',
        bullets: [
          'Install: `pip install "xinference[all]"` (Python 3.10 or newer)',
          'Start: `xinference-local`, then open http://localhost:9997',
          'Launch: `xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API: `http://localhost:9997/v1` for OpenAI-style clients',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Key Takeaways',
        isTldr: true,
        items: [
          '**One server, several model types:** chat, embedding and rerank models share the endpoint localhost:9997/v1.',
          '**Short install path:** `pip install "xinference[all]"`, then `xinference-local` starts the server and web console.',
          '**Login is on by default:** create the first admin with the setup token from the server log, or set `XINFERENCE_AUTH_ADVANCED=false` for a private local test.',
          '**Choose the engine per model:** `llama.cpp` for GGUF files on CPU or GPU, `transformers` for full weights, `vllm` for Linux with NVIDIA GPUs.',
          '**Names differ from brand names:** ChatGLM-style GLM-4 is `glm4-chat`, Qwen3 is `qwen3`, Llama 3.3 is `llama-3.3-instruct` (70B only).',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'What Xinference Is and How It Works',
        content: 'Xinference ([github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)) is an open-source model serving framework maintained by Xorbits. You pick a model by name, Xinference downloads the weights from Hugging Face or ModelScope, starts the chosen engine and exposes an API. The latest release is 5.0.0 from December 5, 2026.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference is an open-source inference server that runs Llama 3, Qwen, GLM-4, Mistral and other model families behind one OpenAI-compatible API.' },
          { type: 'plain-terms', text: 'Think of Xinference as a switchboard for models on your own machine. You name the model, it downloads and starts it, and your app talks to it much like it would talk to the OpenAI API.' },
        ],
        items: [
          '**Built-in catalog:** you refer to models by name, such as `llama-3.1-instruct`, `qwen3` or `glm4-chat`, instead of managing file paths.',
          '**Several engines:** Transformers, llama.cpp, vLLM, SGLang, MLX (Apple Silicon) and TensorRT-LLM; which ones work depends on your hardware.',
          '**Several models at once:** for example a chat model plus an embedding model for RAG, if memory allows.',
          '**Web console:** at localhost:9997 you can launch, inspect and stop models.',
          '**Cluster mode:** one `xinference-supervisor` and several `xinference-worker` processes spread models across machines.',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: 'Supported Models: Llama 3, Qwen, GLM-4, Mistral',
        content: 'The table lists common choices with the registered name, the value for `--size-in-billions` and the download size of the Q4_K_M GGUF file that the llama.cpp engine fetches (GLM-4 uses Q4_K). Memory use is higher than the file size because context needs extra room.',
        columns: ['Model', 'Registered name', '-s value', 'Q4 GGUF size', 'Typical use'],
        rows: [
          { Model: 'Llama 3.1 8B', 'Registered name': 'llama-3.1-instruct', '-s value': '8', 'Q4 GGUF size': '4.9 GB', 'Typical use': 'General English chat' },
          { Model: 'Llama 3.3 70B', 'Registered name': 'llama-3.3-instruct', '-s value': '70', 'Q4 GGUF size': '42.5 GB', 'Typical use': 'Larger general model' },
          { Model: 'Qwen3 8B', 'Registered name': 'qwen3', '-s value': '8', 'Q4 GGUF size': '5.0 GB', 'Typical use': 'Chat, reasoning, tools' },
          { Model: 'Qwen2.5 7B', 'Registered name': 'qwen2.5-instruct', '-s value': '7', 'Q4 GGUF size': '4.7 GB', 'Typical use': 'Multilingual and coding' },
          { Model: 'Qwen2.5 72B', 'Registered name': 'qwen2.5-instruct', '-s value': '72', 'Q4 GGUF size': '44 GB', 'Typical use': 'Larger multilingual model' },
          { Model: 'GLM-4 9B', 'Registered name': 'glm4-chat', '-s value': '9', 'Q4 GGUF size': '6.3 GB', 'Typical use': 'Chinese and English chat' },
          { Model: 'Mistral 7B v0.3', 'Registered name': 'mistral-instruct-v0.3', '-s value': '7', 'Q4 GGUF size': '4.4 GB', 'Typical use': 'Small general model' },
          { Model: 'Mixtral 8x7B', 'Registered name': 'mixtral-instruct-v0.1', '-s value': '46_7', 'Q4 GGUF size': '26.4 GB', 'Typical use': 'Mixture-of-experts chat' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference has built-in definitions for Llama 3.1 and 3.3, Qwen2.5 and Qwen3, GLM-4, Mistral 7B and Mixtral, each started with one `xinference launch` command.' },
          { type: 'plain-terms', text: 'VRAM is the memory on your graphics card. A 4.9 GB model file needs a card with clearly more than 4.9 GB free. If it does not fit, pick a smaller model or let llama.cpp run on the CPU, which is slower.' },
        ],
        faqs: [
          { q: 'Does Xinference support Llama 3.3?', a: 'Yes, as `llama-3.3-instruct` in the 70B size. There is no Llama 3.3 8B; for an 8B Llama use `llama-3.1-instruct` with `--size-in-billions 8`.' },
          { q: 'Does Xinference support Qwen?', a: 'Yes. `qwen2.5-instruct` covers sizes from 0.5B to 72B, and `qwen3` includes an 8B model. The built-in catalog also lists newer Qwen releases.' },
          { q: 'Does Xinference support ChatGLM?', a: 'The current catalog registers GLM-4 9B as `glm4-chat` (vision: `glm-4v`) and lists newer GLM releases. Older guides that use the name `chatglm4` do not match the current catalog.' },
          { q: 'Does Xinference support Mistral?', a: 'Yes. `mistral-instruct-v0.3` is the 7B model and `mixtral-instruct-v0.1` is Mixtral 8x7B, whose size value is `46_7`.' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'Install Xinference and Start the Server',
        content: 'Xinference 5.0.0 needs Python 3.10 or newer. The `[all]` extra pulls in the common engines; vLLM is installed only on Linux. A plain `pip install xinference` also works: by default Xinference installs engine packages into a separate environment when you first launch a model. Official one-line installers and Docker images exist as well.',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: 'On first start no model weights are downloaded. Login is enabled by default: the web console asks for the setup token printed in the server log and lets you create the admin account. To skip login for a private test on your own computer, set the environment variable shown above; never do that on a server others can reach.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Install Xinference with `pip install "xinference[all]"` and start it with `xinference-local`; the web console opens at http://localhost:9997.' },
        ],
        faqs: [
          { q: 'Does Xinference need a GPU?', a: 'No. The llama.cpp engine runs GGUF models on the CPU. It is slower than a GPU but works without one.' },
          { q: 'How do I update Xinference?', a: 'Run `pip install --upgrade xinference` and read the release notes on GitHub first, especially for clusters.' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'Launch Llama 3, Qwen, GLM-4 and Mistral',
        content: '`xinference launch` starts a registered model. `-n` is the model name, `-en` the engine (required for LLMs), `-s` the size, `-f` the weight format and `-q` the quantization. With login enabled, run `xinference login` first or add `--api-key`. Meta and some Mistral weights on Hugging Face require you to accept their licence and use an access token. Each model has its own licence; check it before commercial use.',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Start a model with `xinference launch -n <name> -en <engine> -s <size>`; after the download it is available at localhost:9997/v1.' },
        ],
        faqs: [
          { q: 'How do I list the models Xinference supports?', a: 'Run `xinference registrations -t LLM` for language models, or browse the launch page in the web console. `xinference list` shows the models that are running.' },
          { q: 'Can I run two models at the same time?', a: 'Yes. Launch each model with its own `--model-uid`. All running models must fit into your memory together.' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'Use the OpenAI-Compatible API',
        content: 'Point an OpenAI client at `http://localhost:9997/v1` and pass the model UID as `model`. With login enabled, use an API key created in the web console; with login disabled, any non-empty string works for the Python client.',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Set base_url to http://localhost:9997/v1 and use the model UID as the model name in any OpenAI-style client.' },
          { type: 'plain-terms', text: 'An OpenAI-compatible API means your code keeps its structure. You change the base URL, the key and the model name, and the same request reaches a model on your own computer.' },
        ],
        faqs: [
          { q: 'Does Xinference support streaming responses?', a: 'Yes. Set `stream=True` in the `chat.completions.create` call.' },
          { q: 'Can I use LangChain with Xinference?', a: 'Yes. `ChatOpenAI` from `langchain_openai` works with `base_url="http://localhost:9997/v1"`, your API key and the model UID.' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference vs Ollama vs vLLM: When to Pick Each',
        content: 'All three serve open-weight models over an OpenAI-style API. They differ mainly in how many model types they manage and how much setup they need.',
        columns: [
          'Criterion',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            Criterion: 'Best fit',
            Xinference: 'Several model types on one server',
            Ollama: 'Simple local chat and API',
            vLLM: 'High-throughput GPU serving',
          },
          {
            Criterion: 'Without a GPU',
            Xinference: 'Yes, with llama.cpp',
            Ollama: 'Yes',
            vLLM: 'Mainly built for GPUs',
          },
          {
            Criterion: 'Several models at once',
            Xinference: 'Yes, if memory allows',
            Ollama: 'Yes, if memory allows',
            vLLM: 'One base model per server',
          },
          {
            Criterion: 'Embeddings and rerank',
            Xinference: 'Both',
            Ollama: 'Embeddings; no rerank endpoint found',
            vLLM: 'Both',
          },
          {
            Criterion: 'Built-in interface',
            Xinference: 'Web console',
            Ollama: 'Desktop app (macOS, Windows)',
            vLLM: 'No built-in chat UI documented',
          },
          {
            Criterion: 'GLM-4 9B',
            Xinference: 'Built in as glm4-chat',
            Ollama: 'In the model library',
            vLLM: 'Supported architecture',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Pick Xinference when one server should manage chat, embedding and rerank models; pick Ollama for the shortest path to local chat; pick vLLM to serve one model to many users.' },
        ],
        faqs: [
          { q: 'Is Xinference harder to set up than Ollama?', a: 'Somewhat. Ollama installs as one application. Xinference needs Python, its installer script or Docker, and asks you to set up a login by default.' },
          { q: 'Can Xinference replace vLLM?', a: 'It can use vLLM as an engine and adds a model catalog, web console and login on top. If you only serve one model, running vLLM directly is the simpler stack.' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'What is Xinference?', a: 'Xinference (Xorbits Inference) is an open-source model serving framework that runs language, embedding, rerank, image and audio models on your own hardware behind an API.' },
          { q: 'Which Xinference version is current?', a: 'Version 5.0.0, released on December 5, 2026. PromptQuorum has not tested this release; commands here follow its source code and documentation.' },
          { q: 'How does Xinference download model weights?', a: 'On the first launch of a model it downloads from Hugging Face or ModelScope (`XINFERENCE_MODEL_SRC=modelscope`) and caches the files under `XINFERENCE_HOME`.' },
          { q: 'Does Xinference work on Windows?', a: 'Yes, with Python 3.10 or newer. The vLLM engine needs Linux; on Windows use llama.cpp or Transformers.' },
          { q: 'Can I use Xinference for RAG?', a: 'Yes. Launch an embedding model such as `bge-base-en-v1.5` next to your chat model, and a reranker if you want better ordering of results.' },
          { q: 'Can I run Xinference with Docker?', a: 'Yes. The image `xprobe/xinference` is published on Docker Hub with a tag per version; map container port 9997 and add `--gpus all` for NVIDIA GPUs.' },
          { q: 'Does Xinference support reranking and tool calling?', a: 'Yes. Rerank models are served at `/v1/rerank`, and catalog models marked with tool support, such as `llama-3.1-instruct` or `glm4-chat`, accept tool definitions.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Xinference releases on GitHub](https://github.com/xorbitsai/inference/releases): version 5.0.0 and release date',
          '[Installation guide](https://inference.readthedocs.io/en/latest/getting_started/installation.html): install paths and engines',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html): launch commands, API, cluster mode',
          '[Authentication system](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html): login, setup token, API keys',
          '[Ollama FAQ](https://docs.ollama.com/faq): loading several models',
          '[vLLM pooling models](https://docs.vllm.ai/en/latest/models/pooling_models/): embedding and rerank endpoints',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Llama.cpp vs Ollama vs vLLM: which inference engine](/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[How to install Ollama](/local-llms/how-to-install-ollama)',
          '[Qwen local deployment guide](/local-llms/qwen-local-deployment-guide-2026)',
          '[OpenAI-compatible API for local LLMs](/local-llms/local-llm-openai-compatible-api)',
          '[Local LLM developer stack](/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-es.webp',
    title: 'Xinference: ejecutar Llama 3, Qwen, ChatGLM y Mistral localmente 2026',
    seoTitle: 'Xinference 2026: Llama 3 y Qwen Locales, API OpenAI',
    intro: 'Xinference (Xorbits Inference) es un servidor de código abierto que ejecuta Llama 3, Qwen, GLM-4 (ChatGLM), Mistral y muchas otras familias de modelos detrás de una API compatible con OpenAI. Frente a Ollama, apunta a instalaciones que necesitan varios tipos de modelo (chat, embeddings, reranking) y repartirlos entre GPU o equipos. Esta guía explica los nombres de modelo, la instalación, el inicio de sesión, los comandos de lanzamiento y la comparación con Ollama y vLLM. Se basa en Xinference 5.0.0, publicado el 5 de diciembre de 2026.',
    metaDescription: 'Xinference sirve Llama 3, Qwen, GLM-4 y Mistral. Instala con pip, lanza con xinference launch y usa una API compatible con OpenAI en localhost:9997.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    audience: 'Desarrolladores e ingenieros de ML que necesitan un servidor de inferencia multi-modelo local que gestione Llama 3, Qwen, ChatGLM, Mistral y modelos de embeddings a través de una API compatible con OpenAI unificada',
    primaryTerm: 'modelos compatibles con Xinference',
    targetKeywords: [
      'modelos compatibles xinference',
      'xinference llama 3 qwen chatglm mistral',
      'guía configuración xinference 2026',
      'xinference vs ollama',
      'ejecutar múltiples llm localmente xinference',
      'xinference api compatible openai',
    ],
    leadAnswerBlock: '**Instala Xinference con `pip install "xinference[all]"`, inícialo con `xinference-local` y ejecuta `xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`.** El servidor escucha en localhost:9997 y ofrece una API compatible con OpenAI. Desde la versión 3.0 el inicio de sesión viene activado.',
    quickAnswerTop: {
      es: {
        question: '¿Qué modelos admite Xinference?',
        answer: 'Xinference incluye definiciones para más de 100 familias de LLM, entre ellas Llama 3.1 y 3.3, Qwen2.5 y Qwen3, GLM-4, Mistral 7B y Mixtral, además de modelos de embeddings, reranking, imagen y audio. Cada uno se inicia con `xinference launch` y se sirve mediante una API en localhost:9997/v1.',
        bullets: [
          'Instalación: `pip install "xinference[all]"` (Python 3.10 o posterior)',
          'Arranque: `xinference-local` y abre http://localhost:9997',
          'Lanzamiento: `xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API: `http://localhost:9997/v1` para clientes tipo OpenAI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        items: [
          '**Un servidor, varios tipos de modelo:** chat, embeddings y reranking comparten el endpoint localhost:9997/v1.',
          '**Instalación corta:** `pip install "xinference[all]"` y después `xinference-local` arranca el servidor y la consola web.',
          '**Inicio de sesión activado:** crea el primer administrador con el token del registro del servidor o define `XINFERENCE_AUTH_ADVANCED=false` para una prueba privada.',
          '**Elige el motor por modelo:** `llama.cpp` para archivos GGUF en CPU o GPU, `transformers` para pesos completos, `vllm` para Linux con GPU NVIDIA.',
          '**Los nombres registrados difieren:** GLM-4 de la serie ChatGLM es `glm4-chat`, Qwen3 es `qwen3` y Llama 3.3 es `llama-3.3-instruct` (solo 70B).',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'Qué es Xinference y cómo funciona',
        content: 'Xinference ([github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)) es un framework de código abierto para servir modelos, mantenido por Xorbits. Eliges un modelo por su nombre, Xinference descarga los pesos de Hugging Face o ModelScope, arranca el motor elegido y expone una API. La versión más reciente es la 5.0.0, del 5 de diciembre de 2026.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference es un servidor de inferencia de código abierto que ejecuta Llama 3, Qwen, GLM-4, Mistral y otras familias detrás de una API compatible con OpenAI.' },
          { type: 'plain-terms', text: 'Piensa en Xinference como una centralita para los modelos de tu propio equipo. Dices el nombre, lo descarga y lo arranca, y tu aplicación habla con él casi como con la API de OpenAI.' },
        ],
        items: [
          '**Catálogo integrado:** usas nombres como `llama-3.1-instruct`, `qwen3` o `glm4-chat` en lugar de gestionar rutas de archivos.',
          '**Varios motores:** Transformers, llama.cpp, vLLM, SGLang, MLX (Apple Silicon) y TensorRT-LLM; cuáles funcionan depende del hardware.',
          '**Varios modelos a la vez:** por ejemplo un modelo de chat y otro de embeddings para RAG, si la memoria lo permite.',
          '**Consola web:** en localhost:9997 puedes lanzar, revisar y detener modelos.',
          '**Modo clúster:** un `xinference-supervisor` y varios `xinference-worker` reparten modelos entre equipos.',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: 'Modelos compatibles: Llama 3, Qwen, GLM-4, Mistral',
        content: 'La tabla reúne opciones habituales con su nombre registrado, el valor para `--size-in-billions` y el tamaño de descarga del archivo GGUF Q4_K_M que obtiene el motor llama.cpp (GLM-4 usa Q4_K). El consumo de memoria supera el tamaño del archivo porque el contexto necesita espacio adicional.',
        columns: ['Modelo', 'Nombre registrado', 'Valor -s', 'Tamaño GGUF Q4', 'Uso habitual'],
        rows: [
          { Modelo: 'Llama 3.1 8B', 'Nombre registrado': 'llama-3.1-instruct', 'Valor -s': '8', 'Tamaño GGUF Q4': '4.9 GB', 'Uso habitual': 'Chat general en inglés' },
          { Modelo: 'Llama 3.3 70B', 'Nombre registrado': 'llama-3.3-instruct', 'Valor -s': '70', 'Tamaño GGUF Q4': '42.5 GB', 'Uso habitual': 'Modelo general más grande' },
          { Modelo: 'Qwen3 8B', 'Nombre registrado': 'qwen3', 'Valor -s': '8', 'Tamaño GGUF Q4': '5.0 GB', 'Uso habitual': 'Chat, razonamiento, herramientas' },
          { Modelo: 'Qwen2.5 7B', 'Nombre registrado': 'qwen2.5-instruct', 'Valor -s': '7', 'Tamaño GGUF Q4': '4.7 GB', 'Uso habitual': 'Varios idiomas y código' },
          { Modelo: 'Qwen2.5 72B', 'Nombre registrado': 'qwen2.5-instruct', 'Valor -s': '72', 'Tamaño GGUF Q4': '44 GB', 'Uso habitual': 'Modelo multilingüe más grande' },
          { Modelo: 'GLM-4 9B', 'Nombre registrado': 'glm4-chat', 'Valor -s': '9', 'Tamaño GGUF Q4': '6.3 GB', 'Uso habitual': 'Chat en chino e inglés' },
          { Modelo: 'Mistral 7B v0.3', 'Nombre registrado': 'mistral-instruct-v0.3', 'Valor -s': '7', 'Tamaño GGUF Q4': '4.4 GB', 'Uso habitual': 'Modelo general pequeño' },
          { Modelo: 'Mixtral 8x7B', 'Nombre registrado': 'mixtral-instruct-v0.1', 'Valor -s': '46_7', 'Tamaño GGUF Q4': '26.4 GB', 'Uso habitual': 'Chat con mezcla de expertos' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference incluye definiciones para Llama 3.1 y 3.3, Qwen2.5 y Qwen3, GLM-4, Mistral 7B y Mixtral, cada uno con un comando `xinference launch`.' },
          { type: 'plain-terms', text: 'La VRAM es la memoria de tu tarjeta gráfica. Un archivo de 4.9 GB necesita bastante más de 4.9 GB libres. Si no cabe, elige un modelo menor o deja que llama.cpp use la CPU, que es más lenta.' },
        ],
        faqs: [
          { q: '¿Xinference admite Llama 3.3?', a: 'Sí, como `llama-3.3-instruct` en tamaño 70B. No existe Llama 3.3 8B; para un Llama 8B usa `llama-3.1-instruct` con `--size-in-billions 8`.' },
          { q: '¿Xinference admite Qwen?', a: 'Sí. `qwen2.5-instruct` cubre tamaños de 0.5B a 72B y `qwen3` incluye un modelo 8B. El catálogo también incluye versiones de Qwen más recientes.' },
          { q: '¿Xinference admite ChatGLM?', a: 'El catálogo actual registra GLM-4 9B como `glm4-chat` (visión: `glm-4v`) y versiones GLM más recientes. Las guías antiguas que usan `chatglm4` no coinciden con el catálogo actual.' },
          { q: '¿Xinference admite Mistral?', a: 'Sí. `mistral-instruct-v0.3` es el modelo 7B y `mixtral-instruct-v0.1` es Mixtral 8x7B, con valor de tamaño `46_7`.' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'Instalar Xinference y arrancar el servidor',
        content: 'Xinference 5.0.0 requiere Python 3.10 o posterior. El extra `[all]` trae los motores habituales; vLLM solo se instala en Linux. También sirve `pip install xinference`: por defecto, Xinference instala los paquetes del motor en un entorno aparte al lanzar un modelo por primera vez. Existen además instaladores oficiales e imágenes Docker.',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: 'En el primer arranque no se descargan pesos. El inicio de sesión viene activado: la consola web pide el token que aparece en el registro del servidor y te deja crear la cuenta de administrador. Para una prueba privada en tu equipo puedes definir la variable de entorno mostrada arriba; no lo hagas en un servidor accesible a otros.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Instala Xinference con `pip install "xinference[all]"` e inícialo con `xinference-local`; la consola web se abre en http://localhost:9997.' },
        ],
        faqs: [
          { q: '¿Xinference necesita GPU?', a: 'No. El motor llama.cpp ejecuta modelos GGUF en la CPU. Es más lento que con GPU, pero funciona sin ella.' },
          { q: '¿Cómo actualizo Xinference?', a: 'Ejecuta `pip install --upgrade xinference` y lee antes las notas de versión en GitHub, sobre todo si usas clúster.' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'Lanzar Llama 3, Qwen, GLM-4 y Mistral',
        content: '`xinference launch` inicia un modelo registrado. `-n` es el nombre, `-en` el motor (obligatorio en LLM), `-s` el tamaño, `-f` el formato de pesos y `-q` la cuantización. Con el inicio de sesión activado, ejecuta antes `xinference login` o añade `--api-key`. Los pesos de Meta y algunos de Mistral en Hugging Face exigen aceptar su licencia y usar un token de acceso. Cada modelo tiene su propia licencia; revísala antes de un uso comercial.',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Inicia un modelo con `xinference launch -n <nombre> -en <motor> -s <tamaño>`; tras la descarga queda disponible en localhost:9997/v1.' },
        ],
        faqs: [
          { q: '¿Cómo veo los modelos compatibles?', a: 'Ejecuta `xinference registrations -t LLM` para los modelos de lenguaje o revisa la página de lanzamiento en la consola web. `xinference list` muestra los que están en marcha.' },
          { q: '¿Puedo ejecutar dos modelos a la vez?', a: 'Sí. Lanza cada uno con su propio `--model-uid`. Todos deben caber juntos en la memoria.' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'Usar la API compatible con OpenAI',
        content: 'Apunta un cliente de OpenAI a `http://localhost:9997/v1` y pasa el UID del modelo como `model`. Con inicio de sesión, usa una clave API creada en la consola web; sin él, el cliente de Python acepta cualquier cadena no vacía.',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Define base_url como http://localhost:9997/v1 y usa el UID del modelo como nombre en cualquier cliente tipo OpenAI.' },
          { type: 'plain-terms', text: 'Una API compatible con OpenAI permite conservar la estructura de tu código. Cambias la URL base, la clave y el nombre del modelo, y la petición llega a un modelo en tu equipo.' },
        ],
        faqs: [
          { q: '¿Xinference admite respuestas en streaming?', a: 'Sí. Define `stream=True` en la llamada `chat.completions.create`.' },
          { q: '¿Puedo usar LangChain con Xinference?', a: 'Sí. `ChatOpenAI` de `langchain_openai` funciona con `base_url="http://localhost:9997/v1"`, tu clave API y el UID del modelo.' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference, Ollama o vLLM: cuándo elegir cada uno',
        content: 'Los tres sirven modelos de pesos abiertos con una API tipo OpenAI. Se diferencian sobre todo en cuántos tipos de modelo gestionan y cuánta configuración piden.',
        columns: [
          'Criterio',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            Criterio: 'Encaja mejor en',
            Xinference: 'Varios tipos de modelo en un servidor',
            Ollama: 'Chat local y API sencillos',
            vLLM: 'Servicio GPU de alto rendimiento',
          },
          {
            Criterio: 'Sin GPU',
            Xinference: 'Sí, con llama.cpp',
            Ollama: 'Sí',
            vLLM: 'Pensado sobre todo para GPU',
          },
          {
            Criterio: 'Varios modelos a la vez',
            Xinference: 'Sí, si hay memoria',
            Ollama: 'Sí, si hay memoria',
            vLLM: 'Un modelo base por servidor',
          },
          {
            Criterio: 'Embeddings y reranking',
            Xinference: 'Ambos',
            Ollama: 'Embeddings; sin endpoint de rerank hallado',
            vLLM: 'Ambos',
          },
          {
            Criterio: 'Interfaz incluida',
            Xinference: 'Consola web',
            Ollama: 'App de escritorio (macOS, Windows)',
            vLLM: 'Sin interfaz de chat documentada',
          },
          {
            Criterio: 'GLM-4 9B',
            Xinference: 'Incluido como glm4-chat',
            Ollama: 'En la biblioteca de modelos',
            vLLM: 'Arquitectura compatible',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Elige Xinference si un servidor debe gestionar modelos de chat, embeddings y reranking; Ollama para el camino más corto al chat local; vLLM para servir un modelo a muchos usuarios.' },
        ],
        faqs: [
          { q: '¿Es Xinference más difícil de configurar que Ollama?', a: 'Algo más. Ollama se instala como una sola aplicación. Xinference necesita Python, su script de instalación o Docker, y por defecto pide configurar el inicio de sesión.' },
          { q: '¿Puede Xinference sustituir a vLLM?', a: 'Puede usar vLLM como motor y añade catálogo, consola web e inicio de sesión. Si solo sirves un modelo, usar vLLM directamente es más sencillo.' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Qué es Xinference?', a: 'Xinference (Xorbits Inference) es un framework de código abierto que ejecuta modelos de lenguaje, embeddings, reranking, imagen y audio en tu hardware detrás de una API.' },
          { q: '¿Cuál es la versión actual de Xinference?', a: 'La 5.0.0, publicada el 5 de diciembre de 2026. PromptQuorum no ha probado esta versión; los comandos siguen su código fuente y documentación.' },
          { q: '¿Cómo descarga Xinference los pesos?', a: 'Al lanzar un modelo por primera vez los descarga de Hugging Face o ModelScope (`XINFERENCE_MODEL_SRC=modelscope`) y los guarda en `XINFERENCE_HOME`.' },
          { q: '¿Xinference funciona en Windows?', a: 'Sí, con Python 3.10 o posterior. El motor vLLM necesita Linux; en Windows usa llama.cpp o Transformers.' },
          { q: '¿Puedo usar Xinference para RAG?', a: 'Sí. Lanza un modelo de embeddings como `bge-base-en-v1.5` junto al de chat y, si quieres ordenar mejor los resultados, un reranker.' },
          { q: '¿Puedo ejecutar Xinference con Docker?', a: 'Sí. La imagen `xprobe/xinference` está en Docker Hub con una etiqueta por versión; publica el puerto 9997 del contenedor y añade `--gpus all` para GPU NVIDIA.' },
          { q: '¿Xinference admite reranking y llamadas a herramientas?', a: 'Sí. Los modelos de rerank se sirven en `/v1/rerank` y los modelos del catálogo con soporte de herramientas, como `llama-3.1-instruct` o `glm4-chat`, aceptan definiciones de herramientas.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Versiones de Xinference en GitHub](https://github.com/xorbitsai/inference/releases): versión 5.0.0 y fecha',
          '[Guía de instalación](https://inference.readthedocs.io/en/latest/getting_started/installation.html): vías de instalación y motores',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html): lanzamiento, API y clúster',
          '[Autenticación](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html): inicio de sesión, token y claves API',
          '[FAQ de Ollama](https://docs.ollama.com/faq): carga de varios modelos',
          '[Modelos pooling de vLLM](https://docs.vllm.ai/en/latest/models/pooling_models/): endpoints de embeddings y rerank',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Llama.cpp, Ollama o vLLM: qué motor de inferencia](/es/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama)',
          '[Guía de despliegue local de Qwen](/es/local-llms/qwen-local-deployment-guide-2026)',
          '[API compatible con OpenAI para LLM locales](/es/local-llms/local-llm-openai-compatible-api)',
          '[Stack de desarrollo para LLM locales](/es/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-ar.webp',
    title: '⁨Xinference⁩: تشغيل ⁨Llama 3⁩ و⁨Qwen⁩ و⁨ChatGLM⁩ و⁨Mistral⁩ محليًا ⁨2026⁩',
    seoTitle: '⁨Xinference⁩: ⁨Llama 3⁩ و⁨Qwen⁩ و⁨ChatGLM⁩ و⁨Mistral⁩ محليًا',
    intro: 'Xinference (Xorbits Inference) خادم مفتوح المصدر يشغّل Llama 3 وQwen وGLM-4 (ChatGLM) وMistral وعائلات نماذج كثيرة أخرى خلف API متوافقة مع OpenAI. مقارنةً بـ Ollama، يستهدف البيئات التي تحتاج عدة أنواع من النماذج (محادثة وembeddings وreranking) موزعة على وحدات GPU أو أجهزة. يغطي هذا الدليل أسماء النماذج والتثبيت وتسجيل الدخول وأوامر التشغيل والمقارنة مع Ollama وvLLM، ويستند إلى Xinference 5.0.0 الصادر في 5 ديسمبر 2026.',
    metaDescription: 'يقدّم Xinference نماذج Llama 3 وQwen وGLM-4 وMistral. ثبّته بـ pip وشغّل xinference launch لتحصل على API متوافقة مع OpenAI على localhost:9997.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10 دقائق قراءة',
    educationalLevel: 'Intermediate',
    audience: 'المطورون ومهندسو التعلم الآلي الذين يحتاجون خادم استدلال محليًا متعدد النماذج يدير Llama 3 وQwen وChatGLM وMistral ونماذج embeddings عبر واجهة API موحّدة متوافقة مع OpenAI',
    primaryTerm: 'النماذج المدعومة في Xinference',
    targetKeywords: [
      'النماذج المدعومة في xinference',
      'xinference llama 3 qwen chatglm mistral',
      'دليل إعداد xinference 2026',
      'xinference مقابل ollama',
      'تشغيل عدة llm محليًا xinference',
      'xinference واجهة api متوافقة مع openai',
    ],
    leadAnswerBlock: '**ثبّت Xinference بالأمر `pip install "xinference[all]"` وشغّله بـ `xinference-local` ثم نفّذ `xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`.** يستمع الخادم على localhost:9997 ويوفر API متوافقة مع OpenAI. تسجيل الدخول مفعّل افتراضيًا منذ الإصدار 3.0.',
    quickAnswerTop: {
      ar: {
        question: 'ما النماذج التي يدعمها Xinference؟',
        answer: 'يتضمن Xinference تعريفات لأكثر من 100 عائلة LLM، منها Llama 3.1 و3.3 وQwen2.5 وQwen3 وGLM-4 وMistral 7B وMixtral، إضافةً إلى نماذج embeddings وreranking والصور والصوت. يُشغَّل كل منها بالأمر `xinference launch` ويُقدَّم عبر API على localhost:9997/v1.',
        bullets: [
          'التثبيت: `pip install "xinference[all]"` (Python 3.10 أو أحدث)',
          'التشغيل: `xinference-local` ثم افتح http://localhost:9997',
          'إطلاق نموذج: `xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'الواجهة البرمجية: `http://localhost:9997/v1` لعملاء بنمط OpenAI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        items: [
          '**خادم واحد وعدة أنواع من النماذج:** تتشارك نماذج المحادثة وembeddings وreranking المسار localhost:9997/v1.',
          '**تثبيت قصير:** `pip install "xinference[all]"` ثم يشغّل `xinference-local` الخادم ولوحة الويب.',
          '**تسجيل الدخول مفعّل:** أنشئ أول مسؤول برمز الإعداد من سجل الخادم، أو اضبط `XINFERENCE_AUTH_ADVANCED=false` لتجربة خاصة.',
          '**اختر المحرك لكل نموذج:** `llama.cpp` لملفات GGUF على CPU أو GPU، و`transformers` للأوزان الكاملة، و`vllm` على Linux مع GPU من NVIDIA.',
          '**الأسماء المسجلة مختلفة:** نموذج GLM-4 من سلسلة ChatGLM اسمه `glm4-chat`، وQwen3 اسمه `qwen3`، وLlama 3.3 اسمه `llama-3.3-instruct` (بحجم 70B فقط).',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'ما هو Xinference وكيف يعمل',
        content: 'Xinference ([github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)) إطار مفتوح المصدر لتقديم النماذج تطوره Xorbits. تختار النموذج باسمه، فينزّل Xinference الأوزان من Hugging Face أو ModelScope ويشغّل المحرك المختار ويعرض API. أحدث إصدار هو 5.0.0 بتاريخ 5 ديسمبر 2026.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference خادم استدلال مفتوح المصدر يشغّل Llama 3 وQwen وGLM-4 وMistral وعائلات أخرى خلف API متوافقة مع OpenAI.' },
          { type: 'plain-terms', text: 'تخيّل Xinference كلوحة تحويل للنماذج على جهازك. تذكر اسم النموذج فينزّله ويشغّله، ويتخاطب تطبيقك معه تقريبًا كما يتخاطب مع API الخاصة بـ OpenAI.' },
        ],
        items: [
          '**كتالوج مدمج:** تشير إلى النماذج بأسمائها مثل `llama-3.1-instruct` و`qwen3` و`glm4-chat` بدلًا من إدارة مسارات الملفات.',
          '**عدة محركات:** Transformers وllama.cpp وvLLM وSGLang وMLX (Apple Silicon) وTensorRT-LLM، ويتوقف ما يعمل منها على العتاد.',
          '**عدة نماذج معًا:** مثل نموذج محادثة ونموذج embeddings لـ RAG إن سمحت الذاكرة.',
          '**لوحة ويب:** على localhost:9997 تطلق النماذج وتفحصها وتوقفها.',
          '**وضع العنقود:** يوزّع `xinference-supervisor` وعدة عمليات `xinference-worker` النماذج على عدة أجهزة.',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: 'النماذج المدعومة: Llama 3 وQwen وGLM-4 وMistral',
        content: 'يعرض الجدول خيارات شائعة مع الاسم المسجل وقيمة `--size-in-billions` وحجم ملف GGUF بصيغة Q4_K_M الذي ينزّله محرك llama.cpp (يستخدم GLM-4 صيغة Q4_K). استهلاك الذاكرة أكبر من حجم الملف لأن السياق يحتاج مساحة إضافية.',
        columns: ['النموذج', 'الاسم المسجل', 'قيمة -s', 'حجم GGUF Q4', 'الاستخدام'],
        rows: [
          { 'النموذج': 'Llama 3.1 8B', 'الاسم المسجل': 'llama-3.1-instruct', 'قيمة -s': '8', 'حجم GGUF Q4': '4.9 GB', 'الاستخدام': 'محادثة عامة بالإنجليزية' },
          { 'النموذج': 'Llama 3.3 70B', 'الاسم المسجل': 'llama-3.3-instruct', 'قيمة -s': '70', 'حجم GGUF Q4': '42.5 GB', 'الاستخدام': 'نموذج عام أكبر' },
          { 'النموذج': 'Qwen3 8B', 'الاسم المسجل': 'qwen3', 'قيمة -s': '8', 'حجم GGUF Q4': '5.0 GB', 'الاستخدام': 'محادثة واستدلال وأدوات' },
          { 'النموذج': 'Qwen2.5 7B', 'الاسم المسجل': 'qwen2.5-instruct', 'قيمة -s': '7', 'حجم GGUF Q4': '4.7 GB', 'الاستخدام': 'لغات متعددة وبرمجة' },
          { 'النموذج': 'Qwen2.5 72B', 'الاسم المسجل': 'qwen2.5-instruct', 'قيمة -s': '72', 'حجم GGUF Q4': '44 GB', 'الاستخدام': 'نموذج متعدد اللغات أكبر' },
          { 'النموذج': 'GLM-4 9B', 'الاسم المسجل': 'glm4-chat', 'قيمة -s': '9', 'حجم GGUF Q4': '6.3 GB', 'الاستخدام': 'محادثة بالصينية والإنجليزية' },
          { 'النموذج': 'Mistral 7B v0.3', 'الاسم المسجل': 'mistral-instruct-v0.3', 'قيمة -s': '7', 'حجم GGUF Q4': '4.4 GB', 'الاستخدام': 'نموذج عام صغير' },
          { 'النموذج': 'Mixtral 8x7B', 'الاسم المسجل': 'mixtral-instruct-v0.1', 'قيمة -s': '46_7', 'حجم GGUF Q4': '26.4 GB', 'الاستخدام': 'محادثة بخليط الخبراء' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'يتضمن Xinference تعريفات لـ Llama 3.1 و3.3 وQwen2.5 وQwen3 وGLM-4 وMistral 7B وMixtral، ويُطلَق كل منها بأمر `xinference launch` واحد.' },
          { type: 'plain-terms', text: 'VRAM هي ذاكرة بطاقة الرسوميات. يحتاج ملف نموذج بحجم 4.9 GB إلى مساحة حرة أكبر بوضوح من 4.9 GB. إن لم يتسع فاختر نموذجًا أصغر أو دع llama.cpp يعمل على CPU وهو أبطأ.' },
        ],
        faqs: [
          { q: 'هل يدعم Xinference نموذج Llama 3.3؟', a: 'نعم، باسم `llama-3.3-instruct` بحجم 70B. لا يوجد Llama 3.3 8B؛ ولنموذج Llama بحجم 8B استخدم `llama-3.1-instruct` مع `--size-in-billions 8`.' },
          { q: 'هل يدعم Xinference نماذج Qwen؟', a: 'نعم. يغطي `qwen2.5-instruct` الأحجام من 0.5B إلى 72B ويتضمن `qwen3` نموذج 8B. كما يسرد الكتالوج إصدارات Qwen أحدث.' },
          { q: 'هل يدعم Xinference نموذج ChatGLM؟', a: 'يسجّل الكتالوج الحالي GLM-4 9B باسم `glm4-chat` (للرؤية: `glm-4v`) ويسرد إصدارات GLM أحدث. الأدلة القديمة التي تستخدم `chatglm4` لا تطابق الكتالوج الحالي.' },
          { q: 'هل يدعم Xinference نماذج Mistral؟', a: 'نعم. `mistral-instruct-v0.3` هو نموذج 7B و`mixtral-instruct-v0.1` هو Mixtral 8x7B وقيمة حجمه `46_7`.' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'تثبيت Xinference وتشغيل الخادم',
        content: 'يتطلب Xinference 5.0.0 إصدار Python 3.10 أو أحدث. يجلب الخيار `[all]` المحركات الشائعة، ولا يُثبَّت vLLM إلا على Linux. يعمل أيضًا `pip install xinference`، إذ يثبّت Xinference افتراضيًا حزم المحرك في بيئة منفصلة عند أول تشغيل لنموذج. وتتوفر سكربتات تثبيت رسمية وصور Docker.',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: 'لا تُنزَّل أي أوزان عند التشغيل الأول. تسجيل الدخول مفعّل: تطلب لوحة الويب رمز الإعداد الظاهر في سجل الخادم وتتيح إنشاء حساب المسؤول. لتجربة خاصة على جهازك يمكنك ضبط متغير البيئة المبين أعلاه، ولا تفعل ذلك أبدًا على خادم يصل إليه آخرون.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'ثبّت Xinference بالأمر `pip install "xinference[all]"` وشغّله بـ `xinference-local`، فتُفتح لوحة الويب على http://localhost:9997.' },
        ],
        faqs: [
          { q: 'هل يحتاج Xinference إلى GPU؟', a: 'لا. يشغّل محرك llama.cpp نماذج GGUF على CPU. يكون أبطأ من GPU لكنه يعمل بدونها.' },
          { q: 'كيف أحدّث Xinference؟', a: 'نفّذ `pip install --upgrade xinference` بعد قراءة ملاحظات الإصدار على GitHub، خصوصًا في وضع العنقود.' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'تشغيل Llama 3 وQwen وGLM-4 وMistral',
        content: 'يشغّل `xinference launch` نموذجًا مسجلًا. `-n` اسم النموذج، و`-en` المحرك (إلزامي لنماذج LLM)، و`-s` الحجم، و`-f` صيغة الأوزان، و`-q` التكميم. مع تفعيل تسجيل الدخول نفّذ `xinference login` أولًا أو أضف `--api-key`. تتطلب أوزان Meta وبعض أوزان Mistral على Hugging Face قبول الترخيص واستخدام رمز وصول. لكل نموذج ترخيصه الخاص؛ تحقق منه قبل الاستخدام التجاري.',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: 'شغّل نموذجًا بالأمر `xinference launch -n <name> -en <engine> -s <size>`، وبعد التنزيل يصبح متاحًا على localhost:9997/v1.' },
        ],
        faqs: [
          { q: 'كيف أعرض النماذج المدعومة؟', a: 'نفّذ `xinference registrations -t LLM` لنماذج اللغة أو تصفّح صفحة الإطلاق في لوحة الويب. ويعرض `xinference list` النماذج العاملة.' },
          { q: 'هل يمكن تشغيل نموذجين معًا؟', a: 'نعم. أطلق كل نموذج بـ `--model-uid` خاص به، ويجب أن تتسع الذاكرة لها جميعًا معًا.' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'استخدام API المتوافقة مع OpenAI',
        content: 'وجّه عميل OpenAI إلى `http://localhost:9997/v1` ومرّر معرّف النموذج UID في `model`. مع تسجيل الدخول استخدم مفتاح API تنشئه في لوحة الويب، وبدونه يقبل عميل Python أي نص غير فارغ.',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'اضبط base_url على http://localhost:9997/v1 واستخدم معرّف النموذج اسمًا له في أي عميل بنمط OpenAI.' },
          { type: 'plain-terms', text: 'تعني API المتوافقة مع OpenAI أن بنية الكود تبقى كما هي. تغيّر عنوان الأساس والمفتاح واسم النموذج فيصل الطلب نفسه إلى نموذج على جهازك.' },
        ],
        faqs: [
          { q: 'هل يدعم Xinference الردود المتدفقة؟', a: 'نعم. اضبط `stream=True` في استدعاء `chat.completions.create`.' },
          { q: 'هل يمكن استخدام LangChain مع Xinference؟', a: 'نعم. يعمل `ChatOpenAI` من `langchain_openai` مع `base_url="http://localhost:9997/v1"` ومفتاح API ومعرّف النموذج.' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference أم Ollama أم vLLM: متى تختار كلًا منها',
        content: 'تقدّم الأدوات الثلاث نماذج مفتوحة الأوزان عبر API بنمط OpenAI. وتختلف أساسًا في عدد أنواع النماذج التي تديرها ومقدار الإعداد المطلوب.',
        columns: [
          'المعيار',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            'المعيار': 'الأنسب لـ',
            Xinference: 'عدة أنواع نماذج على خادم واحد',
            Ollama: 'محادثة وAPI محلية بسيطة',
            vLLM: 'تقديم عالي الإنتاجية على GPU',
          },
          {
            'المعيار': 'دون GPU',
            Xinference: 'نعم، عبر llama.cpp',
            Ollama: 'نعم',
            vLLM: 'مصمم أساسًا لـ GPU',
          },
          {
            'المعيار': 'عدة نماذج معًا',
            Xinference: 'نعم إن سمحت الذاكرة',
            Ollama: 'نعم إن سمحت الذاكرة',
            vLLM: 'نموذج أساسي واحد لكل خادم',
          },
          {
            'المعيار': 'Embeddings وreranking',
            Xinference: 'كلاهما',
            Ollama: 'Embeddings؛ لم نجد مسار rerank',
            vLLM: 'كلاهما',
          },
          {
            'المعيار': 'واجهة مدمجة',
            Xinference: 'لوحة ويب',
            Ollama: 'تطبيق مكتبي (macOS وWindows)',
            vLLM: 'لا واجهة محادثة موثقة',
          },
          {
            'المعيار': 'GLM-4 9B',
            Xinference: 'مدمج باسم glm4-chat',
            Ollama: 'في مكتبة النماذج',
            vLLM: 'معمارية مدعومة',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'اختر Xinference إن كان على خادم واحد إدارة نماذج المحادثة وembeddings وreranking، وOllama لأقصر طريق إلى محادثة محلية، وvLLM لتقديم نموذج واحد لمستخدمين كثيرين.' },
        ],
        faqs: [
          { q: 'هل إعداد Xinference أصعب من Ollama؟', a: 'قليلًا. يُثبَّت Ollama كتطبيق واحد، بينما يحتاج Xinference إلى Python أو سكربت التثبيت أو Docker ويطلب إعداد تسجيل دخول افتراضيًا.' },
          { q: 'هل يحل Xinference محل vLLM؟', a: 'يمكنه استخدام vLLM محركًا ويضيف كتالوجًا ولوحة ويب وتسجيل دخول. إن كنت تقدّم نموذجًا واحدًا فاستخدام vLLM مباشرة أبسط.' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'ما هو Xinference؟', a: 'Xinference (Xorbits Inference) إطار مفتوح المصدر يشغّل نماذج اللغة وembeddings وreranking والصور والصوت على عتادك خلف API.' },
          { q: 'ما الإصدار الحالي من Xinference؟', a: 'الإصدار 5.0.0 الصادر في 5 ديسمبر 2026. لم تختبر PromptQuorum هذا الإصدار؛ الأوامر هنا تتبع الكود المصدري والوثائق.' },
          { q: 'كيف ينزّل Xinference أوزان النماذج؟', a: 'عند أول تشغيل لنموذج ينزّلها من Hugging Face أو ModelScope (`XINFERENCE_MODEL_SRC=modelscope`) ويخزنها تحت `XINFERENCE_HOME`.' },
          { q: 'هل يعمل Xinference على Windows؟', a: 'نعم، مع Python 3.10 أو أحدث. يحتاج محرك vLLM إلى Linux، وعلى Windows استخدم llama.cpp أو Transformers.' },
          { q: 'هل يمكن استخدام Xinference في RAG؟', a: 'نعم. شغّل نموذج embeddings مثل `bge-base-en-v1.5` إلى جانب نموذج المحادثة، وأضف reranker لترتيب أفضل للنتائج.' },
          { q: 'هل يمكن تشغيل Xinference عبر Docker؟', a: 'نعم. صورة `xprobe/xinference` منشورة على Docker Hub بوسم لكل إصدار؛ انشر منفذ الحاوية 9997 وأضف `--gpus all` لوحدات NVIDIA.' },
          { q: 'هل يدعم Xinference إعادة الترتيب واستدعاء الأدوات؟', a: 'نعم. تُقدَّم نماذج rerank على `/v1/rerank`، وتقبل نماذج الكتالوج الداعمة للأدوات مثل `llama-3.1-instruct` و`glm4-chat` تعريفات الأدوات.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[إصدارات Xinference على GitHub](https://github.com/xorbitsai/inference/releases): الإصدار 5.0.0 وتاريخه',
          '[دليل التثبيت](https://inference.readthedocs.io/en/latest/getting_started/installation.html): طرق التثبيت والمحركات',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html): أوامر التشغيل وAPI والعنقود',
          '[نظام المصادقة](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html): تسجيل الدخول ورمز الإعداد ومفاتيح API',
          '[أسئلة Ollama الشائعة](https://docs.ollama.com/faq): تحميل عدة نماذج',
          '[نماذج pooling في vLLM](https://docs.vllm.ai/en/latest/models/pooling_models/): مسارات embeddings وrerank',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[Llama.cpp أم Ollama أم vLLM: أي محرك استدلال](/ar/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama)',
          '[دليل نشر Qwen محليًا](/ar/local-llms/qwen-local-deployment-guide-2026)',
          '[API متوافقة مع OpenAI لنماذج LLM المحلية](/ar/local-llms/local-llm-openai-compatible-api)',
          '[حزمة المطوّر لنماذج LLM المحلية](/ar/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-pt.webp',
    title: 'Xinference: executar Llama 3, Qwen, ChatGLM e Mistral localmente 2026',
    seoTitle: 'Xinference 2026: Llama 3, Qwen, ChatGLM e Mistral local',
    intro: 'O Xinference (Xorbits Inference) é um servidor de código aberto que roda Llama 3, Qwen, GLM-4 (ChatGLM), Mistral e muitas outras famílias de modelos por trás de uma API compatível com OpenAI. Em comparação com o Ollama, atende instalações que precisam de vários tipos de modelo (chat, embeddings, reranking) distribuídos entre GPUs ou máquinas. Este guia cobre nomes de modelos, instalação, login, comandos de lançamento e a comparação com Ollama e vLLM. Ele se refere ao Xinference 5.0.0, lançado em 5 de dezembro de 2026.',
    metaDescription: 'O Xinference serve Llama 3, Qwen, GLM-4 e Mistral. Instale com pip, use xinference launch e acesse a API compatível com OpenAI em localhost:9997.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    audience: 'Desenvolvedores e engenheiros de ML que precisam de um servidor de inferência multi-modelo local que gerencie Llama 3, Qwen, ChatGLM, Mistral e modelos de embeddings via uma API compatível com OpenAI unificada',
    primaryTerm: 'modelos compatíveis com Xinference',
    targetKeywords: [
      'modelos compatíveis xinference',
      'xinference llama 3 qwen chatglm mistral',
      'xinference vs ollama',
      'xinference api compatível openai',
    ],
    leadAnswerBlock: '**Instale o Xinference com `pip install "xinference[all]"`, inicie com `xinference-local` e execute `xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`.** O servidor escuta em localhost:9997 com API compatível com OpenAI. O login vem ativado por padrão desde a versão 3.0.',
    quickAnswerTop: {
      pt: {
        question: 'Quais modelos o Xinference suporta?',
        answer: 'O Xinference traz definições para mais de 100 famílias de LLM, entre elas Llama 3.1 e 3.3, Qwen2.5 e Qwen3, GLM-4, Mistral 7B e Mixtral, além de modelos de embeddings, reranking, imagem e áudio. Cada um é iniciado com `xinference launch` e servido por uma API em localhost:9997/v1.',
        bullets: [
          'Instalação: `pip install "xinference[all]"` (Python 3.10 ou mais recente)',
          'Início: `xinference-local` e abra http://localhost:9997',
          'Lançamento: `xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API: `http://localhost:9997/v1` para clientes no padrão OpenAI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        items: [
          '**Um servidor, vários tipos de modelo:** chat, embeddings e reranking compartilham o endpoint localhost:9997/v1.',
          '**Instalação curta:** `pip install "xinference[all]"` e depois `xinference-local` sobe o servidor e o console web.',
          '**Login ativado por padrão:** crie o primeiro administrador com o token do log do servidor ou defina `XINFERENCE_AUTH_ADVANCED=false` para um teste privado.',
          '**Escolha o motor por modelo:** `llama.cpp` para arquivos GGUF em CPU ou GPU, `transformers` para pesos completos, `vllm` para Linux com GPU NVIDIA.',
          '**Os nomes registrados são diferentes:** o GLM-4 da linha ChatGLM é `glm4-chat`, o Qwen3 é `qwen3` e o Llama 3.3 é `llama-3.3-instruct` (só 70B).',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'O que é o Xinference e como funciona',
        content: 'O Xinference ([github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)) é um framework de código aberto para servir modelos, mantido pela Xorbits. Você escolhe o modelo pelo nome, o Xinference baixa os pesos do Hugging Face ou do ModelScope, inicia o motor escolhido e expõe uma API. A versão mais recente é a 5.0.0, de 5 de dezembro de 2026.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'O Xinference é um servidor de inferência de código aberto que roda Llama 3, Qwen, GLM-4, Mistral e outras famílias por trás de uma API compatível com OpenAI.' },
          { type: 'plain-terms', text: 'Pense no Xinference como uma central para os modelos do seu próprio computador. Você informa o nome, ele baixa e inicia o modelo, e seu app conversa com ele quase como com a API da OpenAI.' },
        ],
        items: [
          '**Catálogo embutido:** você usa nomes como `llama-3.1-instruct`, `qwen3` ou `glm4-chat` em vez de gerenciar caminhos de arquivos.',
          '**Vários motores:** Transformers, llama.cpp, vLLM, SGLang, MLX (Apple Silicon) e TensorRT-LLM; o que funciona depende do hardware.',
          '**Vários modelos ao mesmo tempo:** por exemplo um modelo de chat e um de embeddings para RAG, se a memória permitir.',
          '**Console web:** em localhost:9997 você inicia, inspeciona e encerra modelos.',
          '**Modo cluster:** um `xinference-supervisor` e vários `xinference-worker` distribuem modelos entre máquinas.',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: 'Modelos suportados: Llama 3, Qwen, GLM-4, Mistral',
        content: 'A tabela reúne opções comuns com o nome registrado, o valor para `--size-in-billions` e o tamanho do arquivo GGUF Q4_K_M que o motor llama.cpp baixa (o GLM-4 usa Q4_K). O uso de memória é maior que o arquivo, porque o contexto precisa de espaço extra.',
        columns: ['Modelo', 'Nome registrado', 'Valor -s', 'Tamanho GGUF Q4', 'Uso comum'],
        rows: [
          { Modelo: 'Llama 3.1 8B', 'Nome registrado': 'llama-3.1-instruct', 'Valor -s': '8', 'Tamanho GGUF Q4': '4.9 GB', 'Uso comum': 'Chat geral em inglês' },
          { Modelo: 'Llama 3.3 70B', 'Nome registrado': 'llama-3.3-instruct', 'Valor -s': '70', 'Tamanho GGUF Q4': '42.5 GB', 'Uso comum': 'Modelo geral maior' },
          { Modelo: 'Qwen3 8B', 'Nome registrado': 'qwen3', 'Valor -s': '8', 'Tamanho GGUF Q4': '5.0 GB', 'Uso comum': 'Chat, raciocínio, ferramentas' },
          { Modelo: 'Qwen2.5 7B', 'Nome registrado': 'qwen2.5-instruct', 'Valor -s': '7', 'Tamanho GGUF Q4': '4.7 GB', 'Uso comum': 'Vários idiomas e código' },
          { Modelo: 'Qwen2.5 72B', 'Nome registrado': 'qwen2.5-instruct', 'Valor -s': '72', 'Tamanho GGUF Q4': '44 GB', 'Uso comum': 'Modelo multilíngue maior' },
          { Modelo: 'GLM-4 9B', 'Nome registrado': 'glm4-chat', 'Valor -s': '9', 'Tamanho GGUF Q4': '6.3 GB', 'Uso comum': 'Chat em chinês e inglês' },
          { Modelo: 'Mistral 7B v0.3', 'Nome registrado': 'mistral-instruct-v0.3', 'Valor -s': '7', 'Tamanho GGUF Q4': '4.4 GB', 'Uso comum': 'Modelo geral pequeno' },
          { Modelo: 'Mixtral 8x7B', 'Nome registrado': 'mixtral-instruct-v0.1', 'Valor -s': '46_7', 'Tamanho GGUF Q4': '26.4 GB', 'Uso comum': 'Chat com mistura de especialistas' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'O Xinference inclui definições para Llama 3.1 e 3.3, Qwen2.5 e Qwen3, GLM-4, Mistral 7B e Mixtral, cada um iniciado com um comando `xinference launch`.' },
          { type: 'plain-terms', text: 'VRAM é a memória da sua placa de vídeo. Um arquivo de 4.9 GB precisa de bem mais de 4.9 GB livres. Se não couber, escolha um modelo menor ou deixe o llama.cpp usar a CPU, que é mais lenta.' },
        ],
        faqs: [
          { q: 'O Xinference suporta o Llama 3.3?', a: 'Sim, como `llama-3.3-instruct` no tamanho 70B. Não existe Llama 3.3 8B; para um Llama 8B use `llama-3.1-instruct` com `--size-in-billions 8`.' },
          { q: 'O Xinference suporta o Qwen?', a: 'Sim. `qwen2.5-instruct` vai de 0.5B a 72B e `qwen3` inclui um modelo 8B. O catálogo também traz versões mais novas do Qwen.' },
          { q: 'O Xinference suporta o ChatGLM?', a: 'O catálogo atual registra o GLM-4 9B como `glm4-chat` (visão: `glm-4v`) e versões GLM mais novas. Guias antigos que usam o nome `chatglm4` não batem com o catálogo atual.' },
          { q: 'O Xinference suporta o Mistral?', a: 'Sim. `mistral-instruct-v0.3` é o modelo 7B e `mixtral-instruct-v0.1` é o Mixtral 8x7B, com valor de tamanho `46_7`.' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'Instalar o Xinference e iniciar o servidor',
        content: 'O Xinference 5.0.0 exige Python 3.10 ou mais recente. O extra `[all]` traz os motores comuns; o vLLM só é instalado no Linux. `pip install xinference` também funciona: por padrão, o Xinference instala os pacotes do motor em um ambiente separado no primeiro lançamento de um modelo. Há ainda instaladores oficiais e imagens Docker.',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: 'Na primeira inicialização nenhum peso é baixado. O login vem ativado: o console web pede o token exibido no log do servidor e permite criar a conta de administrador. Para um teste privado no seu computador você pode definir a variável mostrada acima; nunca faça isso em um servidor que outros acessam.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Instale o Xinference com `pip install "xinference[all]"` e inicie com `xinference-local`; o console web abre em http://localhost:9997.' },
        ],
        faqs: [
          { q: 'O Xinference precisa de GPU?', a: 'Não. O motor llama.cpp roda modelos GGUF na CPU. É mais lento que com GPU, mas funciona sem ela.' },
          { q: 'Como atualizo o Xinference?', a: 'Execute `pip install --upgrade xinference` e leia antes as notas de versão no GitHub, principalmente em cluster.' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'Iniciar Llama 3, Qwen, GLM-4 e Mistral',
        content: '`xinference launch` inicia um modelo registrado. `-n` é o nome, `-en` o motor (obrigatório para LLM), `-s` o tamanho, `-f` o formato dos pesos e `-q` a quantização. Com o login ativado, execute antes `xinference login` ou acrescente `--api-key`. Os pesos da Meta e alguns da Mistral no Hugging Face exigem aceitar a licença e usar um token de acesso. Cada modelo tem sua própria licença; verifique-a antes do uso comercial.',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Inicie um modelo com `xinference launch -n <nome> -en <motor> -s <tamanho>`; após o download ele fica em localhost:9997/v1.' },
        ],
        faqs: [
          { q: 'Como listo os modelos suportados?', a: 'Execute `xinference registrations -t LLM` para os modelos de linguagem ou veja a página de lançamento no console web. `xinference list` mostra os que estão rodando.' },
          { q: 'Posso rodar dois modelos ao mesmo tempo?', a: 'Sim. Inicie cada um com seu próprio `--model-uid`. Todos precisam caber juntos na memória.' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'Usar a API compatível com OpenAI',
        content: 'Aponte um cliente OpenAI para `http://localhost:9997/v1` e passe o UID do modelo em `model`. Com login ativado, use uma chave de API criada no console web; sem login, o cliente Python aceita qualquer texto não vazio.',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Defina base_url como http://localhost:9997/v1 e use o UID do modelo como nome em qualquer cliente no padrão OpenAI.' },
          { type: 'plain-terms', text: 'Uma API compatível com OpenAI mantém a estrutura do seu código. Você muda a URL base, a chave e o nome do modelo, e a mesma requisição chega a um modelo no seu computador.' },
        ],
        faqs: [
          { q: 'O Xinference suporta respostas em streaming?', a: 'Sim. Defina `stream=True` na chamada `chat.completions.create`.' },
          { q: 'Posso usar LangChain com o Xinference?', a: 'Sim. `ChatOpenAI` do `langchain_openai` funciona com `base_url="http://localhost:9997/v1"`, sua chave de API e o UID do modelo.' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference, Ollama ou vLLM: quando usar cada um',
        content: 'Os três servem modelos de pesos abertos por uma API no padrão OpenAI. A diferença principal está em quantos tipos de modelo gerenciam e quanta configuração pedem.',
        columns: [
          'Critério',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            Critério: 'Indicado para',
            Xinference: 'Vários tipos de modelo em um servidor',
            Ollama: 'Chat local e API simples',
            vLLM: 'Serviço em GPU de alta vazão',
          },
          {
            Critério: 'Sem GPU',
            Xinference: 'Sim, com llama.cpp',
            Ollama: 'Sim',
            vLLM: 'Feito principalmente para GPU',
          },
          {
            Critério: 'Vários modelos juntos',
            Xinference: 'Sim, se houver memória',
            Ollama: 'Sim, se houver memória',
            vLLM: 'Um modelo base por servidor',
          },
          {
            Critério: 'Embeddings e reranking',
            Xinference: 'Ambos',
            Ollama: 'Embeddings; sem endpoint de rerank achado',
            vLLM: 'Ambos',
          },
          {
            Critério: 'Interface incluída',
            Xinference: 'Console web',
            Ollama: 'App de desktop (macOS, Windows)',
            vLLM: 'Sem interface de chat documentada',
          },
          {
            Critério: 'GLM-4 9B',
            Xinference: 'Incluído como glm4-chat',
            Ollama: 'Na biblioteca de modelos',
            vLLM: 'Arquitetura suportada',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Escolha o Xinference se um servidor deve gerenciar modelos de chat, embeddings e reranking; o Ollama para o caminho mais curto até um chat local; o vLLM para servir um modelo a muitos usuários.' },
        ],
        faqs: [
          { q: 'O Xinference é mais difícil de configurar que o Ollama?', a: 'Um pouco. O Ollama é instalado como um único aplicativo. O Xinference precisa de Python, do script de instalação ou de Docker e pede login por padrão.' },
          { q: 'O Xinference pode substituir o vLLM?', a: 'Ele pode usar o vLLM como motor e acrescenta catálogo, console web e login. Para servir um único modelo, usar o vLLM direto é mais simples.' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O que é o Xinference?', a: 'O Xinference (Xorbits Inference) é um framework de código aberto que roda modelos de linguagem, embeddings, reranking, imagem e áudio no seu hardware por trás de uma API.' },
          { q: 'Qual é a versão atual do Xinference?', a: 'A 5.0.0, lançada em 5 de dezembro de 2026. A PromptQuorum não testou esta versão; os comandos seguem o código-fonte e a documentação.' },
          { q: 'Como o Xinference baixa os pesos?', a: 'No primeiro lançamento de um modelo, do Hugging Face ou do ModelScope (`XINFERENCE_MODEL_SRC=modelscope`), com cache em `XINFERENCE_HOME`.' },
          { q: 'O Xinference funciona no Windows?', a: 'Sim, com Python 3.10 ou mais recente. O motor vLLM precisa de Linux; no Windows use llama.cpp ou Transformers.' },
          { q: 'Posso usar o Xinference para RAG?', a: 'Sim. Inicie um modelo de embeddings como `bge-base-en-v1.5` junto ao de chat e, para ordenar melhor os resultados, um reranker.' },
          { q: 'Posso rodar o Xinference com Docker?', a: 'Sim. A imagem `xprobe/xinference` está no Docker Hub com uma tag por versão; publique a porta 9997 do contêiner e acrescente `--gpus all` para GPUs NVIDIA.' },
          { q: 'O Xinference suporta reranking e chamada de ferramentas?', a: 'Sim. Modelos de rerank respondem em `/v1/rerank`, e modelos do catálogo com suporte a ferramentas, como `llama-3.1-instruct` ou `glm4-chat`, aceitam definições de ferramentas.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Versões do Xinference no GitHub](https://github.com/xorbitsai/inference/releases): versão 5.0.0 e data',
          '[Guia de instalação](https://inference.readthedocs.io/en/latest/getting_started/installation.html): formas de instalar e motores',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html): lançamento, API e cluster',
          '[Autenticação](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html): login, token e chaves de API',
          '[FAQ do Ollama](https://docs.ollama.com/faq): vários modelos carregados',
          '[Modelos pooling do vLLM](https://docs.vllm.ai/en/latest/models/pooling_models/): endpoints de embeddings e rerank',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Llama.cpp, Ollama ou vLLM: qual motor de inferência](/pt/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama)',
          '[Guia de implantação local do Qwen](/pt/local-llms/qwen-local-deployment-guide-2026)',
          '[API compatível com OpenAI para LLMs locais](/pt/local-llms/local-llm-openai-compatible-api)',
          '[Stack de desenvolvimento para LLMs locais](/pt/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-de.webp',
    title: 'Xinference: Llama 3, Qwen, ChatGLM & Mistral lokal ausführen 2026',
    seoTitle: 'Xinference 2026: Llama 3, Qwen, ChatGLM & Mistral lokal',
    intro: 'Xinference (Xorbits Inference) ist ein Open-Source-Server, der Llama 3, Qwen, GLM-4 (ChatGLM), Mistral und viele weitere Modellfamilien hinter einer OpenAI-kompatiblen API betreibt. Im Vergleich zu Ollama richtet er sich an Setups, die mehrere Modelltypen (Chat, Embedding, Rerank) brauchen und sie über GPUs oder Rechner verteilen wollen. Dieser Leitfaden behandelt Modellnamen, Installation, Anmeldung, Startbefehle und den Vergleich mit Ollama und vLLM. Er bezieht sich auf Xinference 5.0.0 vom 5. Dezember 2026.',
    metaDescription: 'Xinference stellt Llama 3, Qwen, GLM-4 und Mistral bereit. Mit pip installieren, per xinference launch starten: OpenAI-API auf localhost:9997.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    audience: 'Entwickler und ML-Ingenieure, die einen Multi-Modell-Inferenz-Server für Llama 3, Qwen, ChatGLM, Mistral und Embedding-Modelle über eine einheitliche OpenAI-kompatible API benötigen',
    primaryTerm: 'Xinference unterstützte Modelle',
    targetKeywords: [
      'xinference unterstützte modelle',
      'xinference llama 3 qwen chatglm mistral',
      'xinference einrichten 2026',
      'xinference vs ollama',
      'mehrere llms lokal xinference',
      'xinference openai kompatible api',
    ],
    leadAnswerBlock: '**Installieren Sie Xinference mit `pip install "xinference[all]"`, starten Sie `xinference-local` und führen Sie dann `xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M` aus.** Der Server lauscht auf localhost:9997 und bietet eine OpenAI-kompatible API. Die Anmeldung ist seit Version 3.0 standardmäßig aktiv.',
    quickAnswerTop: {
      de: {
        question: 'Welche Modelle unterstützt Xinference?',
        answer: 'Xinference bringt Definitionen für mehr als 100 LLM-Familien mit, darunter Llama 3.1 und 3.3, Qwen2.5 und Qwen3, GLM-4, Mistral 7B und Mixtral, außerdem Embedding-, Rerank-, Bild- und Audiomodelle. Jedes Modell wird mit `xinference launch` gestartet und über eine API unter localhost:9997/v1 bereitgestellt.',
        bullets: [
          'Installation: `pip install "xinference[all]"` (Python 3.10 oder neuer)',
          'Start: `xinference-local`, dann http://localhost:9997 öffnen',
          'Modell starten: `xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API: `http://localhost:9997/v1` für Clients im OpenAI-Stil',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        items: [
          '**Ein Server, mehrere Modelltypen:** Chat-, Embedding- und Rerank-Modelle teilen sich den Endpunkt localhost:9997/v1.',
          '**Kurzer Installationsweg:** `pip install "xinference[all]"`, danach startet `xinference-local` den Server samt Weboberfläche.',
          '**Anmeldung ist voreingestellt:** Legen Sie den ersten Admin mit dem Setup-Token aus dem Serverlog an oder setzen Sie für einen privaten Test `XINFERENCE_AUTH_ADVANCED=false`.',
          '**Engine je Modell wählen:** `llama.cpp` für GGUF-Dateien auf CPU oder GPU, `transformers` für volle Gewichte, `vllm` für Linux mit NVIDIA-GPUs.',
          '**Registrierte Namen weichen ab:** GLM-4 aus der ChatGLM-Reihe heißt `glm4-chat`, Qwen3 heißt `qwen3`, Llama 3.3 heißt `llama-3.3-instruct` (nur 70B).',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'Was Xinference ist und wie es funktioniert',
        content: 'Xinference ([github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)) ist ein Open-Source-Framework zum Bereitstellen von Modellen, gepflegt von Xorbits. Sie wählen ein Modell per Name, Xinference lädt die Gewichte von Hugging Face oder ModelScope, startet die gewählte Engine und stellt eine API bereit. Die neueste Version ist 5.0.0 vom 5. Dezember 2026.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference ist ein Open-Source-Inferenzserver, der Llama 3, Qwen, GLM-4, Mistral und weitere Modellfamilien hinter einer OpenAI-kompatiblen API betreibt.' },
          { type: 'plain-terms', text: 'Stellen Sie sich Xinference als Schaltzentrale für Modelle auf Ihrem eigenen Rechner vor. Sie nennen das Modell, es wird geladen und gestartet, und Ihre App spricht damit fast wie mit der OpenAI-API.' },
        ],
        items: [
          '**Eingebauter Katalog:** Sie sprechen Modelle per Name an, etwa `llama-3.1-instruct`, `qwen3` oder `glm4-chat`, statt Dateipfade zu verwalten.',
          '**Mehrere Engines:** Transformers, llama.cpp, vLLM, SGLang, MLX (Apple Silicon) und TensorRT-LLM; welche laufen, hängt von der Hardware ab.',
          '**Mehrere Modelle gleichzeitig:** zum Beispiel ein Chatmodell und ein Embedding-Modell für RAG, sofern der Speicher reicht.',
          '**Weboberfläche:** Unter localhost:9997 starten, prüfen und stoppen Sie Modelle.',
          '**Clusterbetrieb:** Ein `xinference-supervisor` und mehrere `xinference-worker` verteilen Modelle auf mehrere Rechner.',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: 'Unterstützte Modelle: Llama 3, Qwen, GLM-4, Mistral',
        content: 'Die Tabelle nennt gängige Modelle mit registriertem Namen, dem Wert für `--size-in-billions` und der Downloadgröße der Q4_K_M-GGUF-Datei, die die llama.cpp-Engine lädt (GLM-4 nutzt Q4_K). Der Speicherbedarf liegt über der Dateigröße, weil der Kontext zusätzlichen Platz braucht.',
        columns: ['Modell', 'Registrierter Name', '-s-Wert', 'Q4-GGUF-Größe', 'Typischer Einsatz'],
        rows: [
          { Modell: 'Llama 3.1 8B', 'Registrierter Name': 'llama-3.1-instruct', '-s-Wert': '8', 'Q4-GGUF-Größe': '4,9 GB', 'Typischer Einsatz': 'Allgemeiner Chat auf Englisch' },
          { Modell: 'Llama 3.3 70B', 'Registrierter Name': 'llama-3.3-instruct', '-s-Wert': '70', 'Q4-GGUF-Größe': '42,5 GB', 'Typischer Einsatz': 'Größeres Allzweckmodell' },
          { Modell: 'Qwen3 8B', 'Registrierter Name': 'qwen3', '-s-Wert': '8', 'Q4-GGUF-Größe': '5,0 GB', 'Typischer Einsatz': 'Chat, Reasoning, Tools' },
          { Modell: 'Qwen2.5 7B', 'Registrierter Name': 'qwen2.5-instruct', '-s-Wert': '7', 'Q4-GGUF-Größe': '4,7 GB', 'Typischer Einsatz': 'Mehrsprachig und Code' },
          { Modell: 'Qwen2.5 72B', 'Registrierter Name': 'qwen2.5-instruct', '-s-Wert': '72', 'Q4-GGUF-Größe': '44 GB', 'Typischer Einsatz': 'Größeres mehrsprachiges Modell' },
          { Modell: 'GLM-4 9B', 'Registrierter Name': 'glm4-chat', '-s-Wert': '9', 'Q4-GGUF-Größe': '6,3 GB', 'Typischer Einsatz': 'Chat auf Chinesisch und Englisch' },
          { Modell: 'Mistral 7B v0.3', 'Registrierter Name': 'mistral-instruct-v0.3', '-s-Wert': '7', 'Q4-GGUF-Größe': '4,4 GB', 'Typischer Einsatz': 'Kleines Allzweckmodell' },
          { Modell: 'Mixtral 8x7B', 'Registrierter Name': 'mixtral-instruct-v0.1', '-s-Wert': '46_7', 'Q4-GGUF-Größe': '26,4 GB', 'Typischer Einsatz': 'Mixture-of-Experts-Chat' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference enthält Definitionen für Llama 3.1 und 3.3, Qwen2.5 und Qwen3, GLM-4, Mistral 7B und Mixtral, jeweils mit einem `xinference launch`-Befehl startbar.' },
          { type: 'plain-terms', text: 'VRAM ist der Speicher Ihrer Grafikkarte. Eine 4,9 GB große Modelldatei braucht deutlich mehr als 4,9 GB freien Speicher. Passt sie nicht, wählen Sie ein kleineres Modell oder lassen llama.cpp auf der CPU rechnen, was langsamer ist.' },
        ],
        faqs: [
          { q: 'Unterstützt Xinference Llama 3.3?', a: 'Ja, als `llama-3.3-instruct` in der Größe 70B. Ein Llama 3.3 8B gibt es nicht; für ein 8B-Llama nehmen Sie `llama-3.1-instruct` mit `--size-in-billions 8`.' },
          { q: 'Unterstützt Xinference Qwen?', a: 'Ja. `qwen2.5-instruct` deckt Größen von 0,5B bis 72B ab, und `qwen3` enthält ein 8B-Modell. Der Katalog führt auch neuere Qwen-Versionen.' },
          { q: 'Unterstützt Xinference ChatGLM?', a: 'Der aktuelle Katalog führt GLM-4 9B als `glm4-chat` (Vision: `glm-4v`) sowie neuere GLM-Versionen. Ältere Anleitungen mit dem Namen `chatglm4` passen nicht zum aktuellen Katalog.' },
          { q: 'Unterstützt Xinference Mistral?', a: 'Ja. `mistral-instruct-v0.3` ist das 7B-Modell, `mixtral-instruct-v0.1` ist Mixtral 8x7B mit dem Größenwert `46_7`.' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'Xinference installieren und den Server starten',
        content: 'Xinference 5.0.0 benötigt Python 3.10 oder neuer. Das Extra `[all]` bringt die gängigen Engines mit; vLLM wird nur unter Linux installiert. Auch `pip install xinference` funktioniert: Standardmäßig installiert Xinference die Engine-Pakete beim ersten Modellstart in eine eigene Umgebung. Zusätzlich gibt es offizielle Installationsskripte und Docker-Images.',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: 'Beim ersten Start werden keine Modellgewichte geladen. Die Anmeldung ist voreingestellt: Die Weboberfläche fragt nach dem Setup-Token aus dem Serverlog und lässt Sie das Admin-Konto anlegen. Für einen privaten Test am eigenen Rechner können Sie die oben gezeigte Umgebungsvariable setzen; tun Sie das nie auf einem Server, den andere erreichen.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Installieren Sie Xinference mit `pip install "xinference[all]"` und starten Sie es mit `xinference-local`; die Weboberfläche öffnet unter http://localhost:9997.' },
        ],
        faqs: [
          { q: 'Braucht Xinference eine GPU?', a: 'Nein. Die llama.cpp-Engine führt GGUF-Modelle auf der CPU aus. Das ist langsamer als mit GPU, funktioniert aber ohne.' },
          { q: 'Wie aktualisiere ich Xinference?', a: 'Führen Sie `pip install --upgrade xinference` aus und lesen Sie vorher die Release Notes auf GitHub, besonders bei Clustern.' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'Llama 3, Qwen, GLM-4 und Mistral starten',
        content: '`xinference launch` startet ein registriertes Modell. `-n` ist der Modellname, `-en` die Engine (bei LLMs Pflicht), `-s` die Größe, `-f` das Gewichtsformat und `-q` die Quantisierung. Bei aktiver Anmeldung führen Sie zuerst `xinference login` aus oder ergänzen `--api-key`. Für die Gewichte von Meta und einige von Mistral auf Hugging Face müssen Sie die Lizenz akzeptieren und ein Zugriffstoken nutzen. Jedes Modell hat eine eigene Lizenz; prüfen Sie diese vor kommerzieller Nutzung.',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Starten Sie ein Modell mit `xinference launch -n <name> -en <engine> -s <größe>`; nach dem Download steht es unter localhost:9997/v1 bereit.' },
        ],
        faqs: [
          { q: 'Wie liste ich die unterstützten Modelle auf?', a: 'Mit `xinference registrations -t LLM` sehen Sie die Sprachmodelle, alternativ die Startseite in der Weboberfläche. `xinference list` zeigt die laufenden Modelle.' },
          { q: 'Kann ich zwei Modelle gleichzeitig betreiben?', a: 'Ja. Starten Sie jedes Modell mit eigener `--model-uid`. Alle laufenden Modelle müssen gemeinsam in den Speicher passen.' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'Die OpenAI-kompatible API verwenden',
        content: 'Richten Sie einen OpenAI-Client auf `http://localhost:9997/v1` und übergeben Sie die Modell-UID als `model`. Bei aktiver Anmeldung nutzen Sie einen in der Weboberfläche erzeugten API-Schlüssel; ohne Anmeldung genügt beim Python-Client eine beliebige nicht leere Zeichenkette.',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Setzen Sie base_url auf http://localhost:9997/v1 und verwenden Sie die Modell-UID als Modellnamen in jedem Client im OpenAI-Stil.' },
          { type: 'plain-terms', text: 'OpenAI-kompatibel heißt, dass Ihr Code seine Struktur behält. Sie ändern Basis-URL, Schlüssel und Modellnamen, und dieselbe Anfrage erreicht ein Modell auf Ihrem eigenen Rechner.' },
        ],
        faqs: [
          { q: 'Unterstützt Xinference Streaming-Antworten?', a: 'Ja. Setzen Sie `stream=True` im Aufruf von `chat.completions.create`.' },
          { q: 'Kann ich LangChain mit Xinference nutzen?', a: 'Ja. `ChatOpenAI` aus `langchain_openai` funktioniert mit `base_url="http://localhost:9997/v1"`, Ihrem API-Schlüssel und der Modell-UID.' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference, Ollama oder vLLM: wann was passt',
        content: 'Alle drei stellen Open-Weight-Modelle über eine API im OpenAI-Stil bereit. Sie unterscheiden sich vor allem darin, wie viele Modelltypen sie verwalten und wie viel Einrichtung sie brauchen.',
        columns: [
          'Kriterium',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            Kriterium: 'Passt für',
            Xinference: 'Mehrere Modelltypen auf einem Server',
            Ollama: 'Einfacher lokaler Chat und API',
            vLLM: 'GPU-Serving mit hohem Durchsatz',
          },
          {
            Kriterium: 'Ohne GPU',
            Xinference: 'Ja, mit llama.cpp',
            Ollama: 'Ja',
            vLLM: 'Vor allem für GPUs gebaut',
          },
          {
            Kriterium: 'Mehrere Modelle zugleich',
            Xinference: 'Ja, wenn der Speicher reicht',
            Ollama: 'Ja, wenn der Speicher reicht',
            vLLM: 'Ein Basismodell je Server',
          },
          {
            Kriterium: 'Embeddings und Rerank',
            Xinference: 'Beides',
            Ollama: 'Embeddings; kein Rerank-Endpunkt gefunden',
            vLLM: 'Beides',
          },
          {
            Kriterium: 'Eingebaute Oberfläche',
            Xinference: 'Weboberfläche',
            Ollama: 'Desktop-App (macOS, Windows)',
            vLLM: 'Keine eigene Chat-UI dokumentiert',
          },
          {
            Kriterium: 'GLM-4 9B',
            Xinference: 'Eingebaut als glm4-chat',
            Ollama: 'In der Modellbibliothek',
            vLLM: 'Unterstützte Architektur',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference passt, wenn ein Server Chat-, Embedding- und Rerank-Modelle verwalten soll; Ollama für den kürzesten Weg zum lokalen Chat; vLLM, um ein Modell für viele Nutzer bereitzustellen.' },
        ],
        faqs: [
          { q: 'Ist Xinference schwerer einzurichten als Ollama?', a: 'Etwas. Ollama wird als eine Anwendung installiert. Xinference braucht Python, das Installationsskript oder Docker und verlangt standardmäßig eine Anmeldung.' },
          { q: 'Kann Xinference vLLM ersetzen?', a: 'Es kann vLLM als Engine nutzen und ergänzt Modellkatalog, Weboberfläche und Anmeldung. Wenn Sie nur ein Modell bereitstellen, ist vLLM direkt der einfachere Stack.' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Was ist Xinference?', a: 'Xinference (Xorbits Inference) ist ein Open-Source-Framework, das Sprach-, Embedding-, Rerank-, Bild- und Audiomodelle auf eigener Hardware hinter einer API betreibt.' },
          { q: 'Welche Xinference-Version ist aktuell?', a: 'Version 5.0.0 vom 5. Dezember 2026. PromptQuorum hat diese Version nicht getestet; die Befehle folgen Quellcode und Dokumentation.' },
          { q: 'Wie lädt Xinference Modellgewichte?', a: 'Beim ersten Start eines Modells lädt es sie von Hugging Face oder ModelScope (`XINFERENCE_MODEL_SRC=modelscope`) und speichert sie unter `XINFERENCE_HOME`.' },
          { q: 'Läuft Xinference unter Windows?', a: 'Ja, mit Python 3.10 oder neuer. Die vLLM-Engine benötigt Linux; unter Windows nutzen Sie llama.cpp oder Transformers.' },
          { q: 'Kann ich Xinference für RAG verwenden?', a: 'Ja. Starten Sie neben dem Chatmodell ein Embedding-Modell wie `bge-base-en-v1.5` und auf Wunsch einen Reranker für eine bessere Trefferreihenfolge.' },
          { q: 'Kann ich Xinference mit Docker betreiben?', a: 'Ja. Das Image `xprobe/xinference` liegt mit einem Tag je Version auf Docker Hub; geben Sie Containerport 9997 frei und ergänzen Sie `--gpus all` für NVIDIA-GPUs.' },
          { q: 'Unterstützt Xinference Reranking und Tool Calling?', a: 'Ja. Rerank-Modelle laufen unter `/v1/rerank`, und Katalogmodelle mit Tool-Unterstützung wie `llama-3.1-instruct` oder `glm4-chat` nehmen Tool-Definitionen an.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Xinference-Releases auf GitHub](https://github.com/xorbitsai/inference/releases): Version 5.0.0 und Datum',
          '[Installationsanleitung](https://inference.readthedocs.io/en/latest/getting_started/installation.html): Installationswege und Engines',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html): Startbefehle, API, Cluster',
          '[Authentifizierung](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html): Anmeldung, Setup-Token, API-Schlüssel',
          '[Ollama-FAQ](https://docs.ollama.com/faq): mehrere Modelle laden',
          '[vLLM Pooling-Modelle](https://docs.vllm.ai/en/latest/models/pooling_models/): Embedding- und Rerank-Endpunkte',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Llama.cpp, Ollama oder vLLM: welche Inferenz-Engine](/de/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama)',
          '[Qwen lokal bereitstellen](/de/local-llms/qwen-local-deployment-guide-2026)',
          '[OpenAI-kompatible API für lokale LLMs](/de/local-llms/local-llm-openai-compatible-api)',
          '[Entwickler-Stack für lokale LLMs](/de/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-fr.webp',
    title: 'Xinference : exécuter Llama 3, Qwen, ChatGLM & Mistral localement 2026',
    seoTitle: 'Xinference 2026 : Llama 3, Qwen, ChatGLM et Mistral en local',
    intro: 'Xinference (Xorbits Inference) est un serveur open source qui exécute Llama 3, Qwen, GLM-4 (ChatGLM), Mistral et de nombreuses autres familles derrière une API compatible OpenAI. Face à Ollama, il vise les installations qui ont besoin de plusieurs types de modèles (chat, embeddings, reranking) répartis sur des GPU ou des machines. Ce guide couvre les noms de modèles, l\'installation, la connexion, les commandes de lancement et la comparaison avec Ollama et vLLM. Il porte sur Xinference 5.0.0, publié le 5 décembre 2026.',
    metaDescription: 'Xinference sert Llama 3, Qwen, GLM-4 et Mistral en local. pip install puis xinference launch : une API compatible OpenAI sur localhost:9997.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate',
    audience: 'Développeurs et ingénieurs ML ayant besoin d\'un serveur d\'inférence multi-modèle local gérant Llama 3, Qwen, ChatGLM, Mistral et modèles d\'embeddings via une API compatible OpenAI unifiée',
    primaryTerm: 'modèles supportés Xinference',
    targetKeywords: [
      'modèles supportés xinference',
      'xinference llama 3 qwen chatglm mistral',
      'guide configuration xinference 2026',
      'xinference vs ollama',
      'exécuter plusieurs llm localement xinference',
      'xinference api compatible openai',
    ],
    leadAnswerBlock: '**Installez Xinference avec `pip install "xinference[all]"`, démarrez-le avec `xinference-local`, puis lancez `xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`.** Le serveur écoute sur localhost:9997 avec une API compatible OpenAI. La connexion est activée par défaut depuis la version 3.0.',
    quickAnswerTop: {
      fr: {
        question: 'Quels modèles Xinference prend-il en charge ?',
        answer: 'Xinference intègre des définitions pour plus de 100 familles de LLM, dont Llama 3.1 et 3.3, Qwen2.5 et Qwen3, GLM-4, Mistral 7B et Mixtral, ainsi que des modèles d\'embeddings, de reranking, d\'image et audio. Chacun se lance avec `xinference launch` et répond via une API sur localhost:9997/v1.',
        bullets: [
          'Installation : `pip install "xinference[all]"` (Python 3.10 ou plus récent)',
          'Démarrage : `xinference-local`, puis ouvrez http://localhost:9997',
          'Lancement : `xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API : `http://localhost:9997/v1` pour les clients de type OpenAI',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        items: [
          '**Un serveur, plusieurs types de modèles :** chat, embeddings et reranking partagent le point d\'accès localhost:9997/v1.',
          '**Installation courte :** `pip install "xinference[all]"`, puis `xinference-local` démarre le serveur et la console web.',
          '**Connexion activée par défaut :** créez le premier administrateur avec le jeton affiché dans le journal, ou définissez `XINFERENCE_AUTH_ADVANCED=false` pour un essai privé.',
          '**Un moteur par modèle :** `llama.cpp` pour les fichiers GGUF sur CPU ou GPU, `transformers` pour les poids complets, `vllm` sous Linux avec GPU NVIDIA.',
          '**Les noms enregistrés diffèrent :** GLM-4 (série ChatGLM) s\'appelle `glm4-chat`, Qwen3 `qwen3`, et Llama 3.3 `llama-3.3-instruct` (70B seulement).',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'Ce qu\'est Xinference et son fonctionnement',
        content: 'Xinference ([github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)) est un framework open source de service de modèles, maintenu par Xorbits. Vous choisissez un modèle par son nom, Xinference télécharge les poids depuis Hugging Face ou ModelScope, démarre le moteur choisi et expose une API. La dernière version est la 5.0.0 du 5 décembre 2026.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference est un serveur d\'inférence open source qui exécute Llama 3, Qwen, GLM-4, Mistral et d\'autres familles derrière une API compatible OpenAI.' },
          { type: 'plain-terms', text: 'Voyez Xinference comme un standard téléphonique pour les modèles de votre machine. Vous donnez le nom, il télécharge et démarre le modèle, et votre application lui parle presque comme à l\'API OpenAI.' },
        ],
        items: [
          '**Catalogue intégré :** des noms comme `llama-3.1-instruct`, `qwen3` ou `glm4-chat` remplacent la gestion des fichiers.',
          '**Plusieurs moteurs :** Transformers, llama.cpp, vLLM, SGLang, MLX (Apple Silicon) et TensorRT-LLM, selon votre matériel.',
          '**Plusieurs modèles à la fois :** par exemple un modèle de chat et un modèle d\'embeddings pour le RAG, si la mémoire suffit.',
          '**Console web :** sur localhost:9997, vous lancez, inspectez et arrêtez les modèles.',
          '**Mode cluster :** un `xinference-supervisor` et plusieurs `xinference-worker` répartissent les modèles entre machines.',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: 'Modèles pris en charge : Llama 3, Qwen, GLM-4, Mistral',
        content: 'Le tableau donne les choix courants avec leur nom enregistré, la valeur de `--size-in-billions` et la taille du fichier GGUF Q4_K_M que télécharge le moteur llama.cpp (GLM-4 utilise Q4_K). La mémoire utilisée dépasse la taille du fichier, car le contexte demande de la place.',
        columns: ['Modèle', 'Nom enregistré', 'Valeur -s', 'Taille GGUF Q4', 'Usage courant'],
        rows: [
          { Modèle: 'Llama 3.1 8B', 'Nom enregistré': 'llama-3.1-instruct', 'Valeur -s': '8', 'Taille GGUF Q4': '4.9 GB', 'Usage courant': 'Chat général en anglais' },
          { Modèle: 'Llama 3.3 70B', 'Nom enregistré': 'llama-3.3-instruct', 'Valeur -s': '70', 'Taille GGUF Q4': '42.5 GB', 'Usage courant': 'Modèle généraliste plus grand' },
          { Modèle: 'Qwen3 8B', 'Nom enregistré': 'qwen3', 'Valeur -s': '8', 'Taille GGUF Q4': '5.0 GB', 'Usage courant': 'Chat, raisonnement, outils' },
          { Modèle: 'Qwen2.5 7B', 'Nom enregistré': 'qwen2.5-instruct', 'Valeur -s': '7', 'Taille GGUF Q4': '4.7 GB', 'Usage courant': 'Multilingue et code' },
          { Modèle: 'Qwen2.5 72B', 'Nom enregistré': 'qwen2.5-instruct', 'Valeur -s': '72', 'Taille GGUF Q4': '44 GB', 'Usage courant': 'Grand modèle multilingue' },
          { Modèle: 'GLM-4 9B', 'Nom enregistré': 'glm4-chat', 'Valeur -s': '9', 'Taille GGUF Q4': '6.3 GB', 'Usage courant': 'Chat en chinois et anglais' },
          { Modèle: 'Mistral 7B v0.3', 'Nom enregistré': 'mistral-instruct-v0.3', 'Valeur -s': '7', 'Taille GGUF Q4': '4.4 GB', 'Usage courant': 'Petit modèle généraliste' },
          { Modèle: 'Mixtral 8x7B', 'Nom enregistré': 'mixtral-instruct-v0.1', 'Valeur -s': '46_7', 'Taille GGUF Q4': '26.4 GB', 'Usage courant': 'Chat à mélange d\'experts' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference intègre des définitions pour Llama 3.1 et 3.3, Qwen2.5 et Qwen3, GLM-4, Mistral 7B et Mixtral, chacun lancé avec une commande `xinference launch`.' },
          { type: 'plain-terms', text: 'La VRAM est la mémoire de votre carte graphique. Un fichier de 4.9 GB demande nettement plus de 4.9 GB libres. S\'il ne tient pas, prenez un modèle plus petit ou laissez llama.cpp utiliser le CPU, plus lent.' },
        ],
        faqs: [
          { q: 'Xinference prend-il en charge Llama 3.3 ?', a: 'Oui, sous `llama-3.3-instruct` en 70B. Il n\'existe pas de Llama 3.3 8B ; pour un Llama 8B, utilisez `llama-3.1-instruct` avec `--size-in-billions 8`.' },
          { q: 'Xinference prend-il en charge Qwen ?', a: 'Oui. `qwen2.5-instruct` couvre 0.5B à 72B et `qwen3` propose un modèle 8B. Le catalogue liste aussi des versions Qwen plus récentes.' },
          { q: 'Xinference prend-il en charge ChatGLM ?', a: 'Le catalogue actuel enregistre GLM-4 9B sous `glm4-chat` (vision : `glm-4v`) et des versions GLM plus récentes. Les anciens guides qui emploient `chatglm4` ne correspondent plus au catalogue.' },
          { q: 'Xinference prend-il en charge Mistral ?', a: 'Oui. `mistral-instruct-v0.3` est le modèle 7B et `mixtral-instruct-v0.1` est Mixtral 8x7B, avec la valeur de taille `46_7`.' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'Installer Xinference et démarrer le serveur',
        content: 'Xinference 5.0.0 exige Python 3.10 ou plus récent. L\'extra `[all]` installe les moteurs courants ; vLLM seulement sous Linux. `pip install xinference` fonctionne aussi : par défaut, Xinference installe les paquets du moteur dans un environnement séparé au premier lancement d\'un modèle. Des scripts d\'installation et des images Docker officiels existent.',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: 'Au premier démarrage, aucun poids n\'est téléchargé. La connexion est activée : la console web demande le jeton affiché dans le journal du serveur et vous fait créer le compte administrateur. Pour un essai privé sur votre ordinateur, vous pouvez définir la variable ci-dessus ; ne le faites jamais sur un serveur accessible à d\'autres.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Installez Xinference avec `pip install "xinference[all]"` et démarrez-le avec `xinference-local` ; la console web s\'ouvre sur http://localhost:9997.' },
        ],
        faqs: [
          { q: 'Faut-il un GPU pour Xinference ?', a: 'Non. Le moteur llama.cpp exécute les modèles GGUF sur CPU. C\'est plus lent qu\'avec un GPU, mais cela fonctionne sans.' },
          { q: 'Comment mettre à jour Xinference ?', a: 'Lancez `pip install --upgrade xinference` après avoir lu les notes de version sur GitHub, surtout en cluster.' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'Lancer Llama 3, Qwen, GLM-4 et Mistral',
        content: '`xinference launch` démarre un modèle enregistré. `-n` est le nom, `-en` le moteur (obligatoire pour un LLM), `-s` la taille, `-f` le format des poids et `-q` la quantification. Avec la connexion activée, lancez d\'abord `xinference login` ou ajoutez `--api-key`. Les poids Meta et certains poids Mistral sur Hugging Face exigent d\'accepter la licence et d\'utiliser un jeton d\'accès. Chaque modèle a sa propre licence ; vérifiez-la avant tout usage commercial.',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Démarrez un modèle avec `xinference launch -n <nom> -en <moteur> -s <taille>` ; après le téléchargement, il répond sur localhost:9997/v1.' },
        ],
        faqs: [
          { q: 'Comment lister les modèles pris en charge ?', a: 'Lancez `xinference registrations -t LLM` pour les modèles de langage, ou parcourez la page de lancement de la console web. `xinference list` affiche les modèles actifs.' },
          { q: 'Puis-je faire tourner deux modèles à la fois ?', a: 'Oui. Lancez chacun avec son propre `--model-uid`. Tous doivent tenir ensemble en mémoire.' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'Utiliser l\'API compatible OpenAI',
        content: 'Pointez un client OpenAI vers `http://localhost:9997/v1` et passez l\'UID du modèle comme `model`. Avec la connexion activée, utilisez une clé API créée dans la console web ; sinon le client Python accepte toute chaîne non vide.',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Définissez base_url sur http://localhost:9997/v1 et utilisez l\'UID du modèle comme nom dans tout client de type OpenAI.' },
          { type: 'plain-terms', text: 'Une API compatible OpenAI conserve la structure de votre code. Vous changez l\'URL de base, la clé et le nom du modèle, et la requête atteint un modèle sur votre ordinateur.' },
        ],
        faqs: [
          { q: 'Xinference gère-t-il le streaming ?', a: 'Oui. Définissez `stream=True` dans l\'appel `chat.completions.create`.' },
          { q: 'Puis-je utiliser LangChain avec Xinference ?', a: 'Oui. `ChatOpenAI` de `langchain_openai` fonctionne avec `base_url="http://localhost:9997/v1"`, votre clé API et l\'UID du modèle.' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference, Ollama ou vLLM : lequel choisir',
        content: 'Les trois servent des modèles à poids ouverts via une API de type OpenAI. Ils diffèrent surtout par le nombre de types de modèles gérés et l\'effort de configuration.',
        columns: [
          'Critère',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            Critère: 'Usage adapté',
            Xinference: 'Plusieurs types de modèles sur un serveur',
            Ollama: 'Chat et API locaux simples',
            vLLM: 'Service GPU à haut débit',
          },
          {
            Critère: 'Sans GPU',
            Xinference: 'Oui, avec llama.cpp',
            Ollama: 'Oui',
            vLLM: 'Conçu surtout pour les GPU',
          },
          {
            Critère: 'Plusieurs modèles à la fois',
            Xinference: 'Oui, si la mémoire suffit',
            Ollama: 'Oui, si la mémoire suffit',
            vLLM: 'Un modèle de base par serveur',
          },
          {
            Critère: 'Embeddings et reranking',
            Xinference: 'Les deux',
            Ollama: 'Embeddings ; pas d\'API rerank trouvée',
            vLLM: 'Les deux',
          },
          {
            Critère: 'Interface intégrée',
            Xinference: 'Console web',
            Ollama: 'Application (macOS, Windows)',
            vLLM: 'Aucune interface de chat documentée',
          },
          {
            Critère: 'GLM-4 9B',
            Xinference: 'Intégré sous glm4-chat',
            Ollama: 'Dans la bibliothèque',
            vLLM: 'Architecture prise en charge',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Choisissez Xinference si un serveur doit gérer chat, embeddings et reranking ; Ollama pour le chemin le plus court vers un chat local ; vLLM pour servir un modèle à de nombreux utilisateurs.' },
        ],
        faqs: [
          { q: 'Xinference est-il plus difficile à installer qu\'Ollama ?', a: 'Un peu. Ollama s\'installe comme une seule application. Xinference demande Python, son script d\'installation ou Docker, et configure une connexion par défaut.' },
          { q: 'Xinference peut-il remplacer vLLM ?', a: 'Il peut utiliser vLLM comme moteur et ajoute catalogue, console web et connexion. Pour un seul modèle, utiliser vLLM directement reste plus simple.' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'Qu\'est-ce que Xinference ?', a: 'Xinference (Xorbits Inference) est un framework open source qui exécute des modèles de langage, d\'embeddings, de reranking, d\'image et audio sur votre matériel derrière une API.' },
          { q: 'Quelle est la version actuelle de Xinference ?', a: 'La 5.0.0, publiée le 5 décembre 2026. PromptQuorum n\'a pas testé cette version ; les commandes suivent son code source et sa documentation.' },
          { q: 'Comment Xinference télécharge-t-il les poids ?', a: 'Au premier lancement d\'un modèle, depuis Hugging Face ou ModelScope (`XINFERENCE_MODEL_SRC=modelscope`), avec un cache dans `XINFERENCE_HOME`.' },
          { q: 'Xinference fonctionne-t-il sous Windows ?', a: 'Oui, avec Python 3.10 ou plus récent. Le moteur vLLM exige Linux ; sous Windows, utilisez llama.cpp ou Transformers.' },
          { q: 'Puis-je utiliser Xinference pour du RAG ?', a: 'Oui. Lancez un modèle d\'embeddings comme `bge-base-en-v1.5` à côté du modèle de chat et, pour mieux classer les résultats, un reranker.' },
          { q: 'Puis-je exécuter Xinference avec Docker ?', a: 'Oui. L\'image `xprobe/xinference` est sur Docker Hub avec une étiquette par version ; publiez le port 9997 du conteneur et ajoutez `--gpus all` pour les GPU NVIDIA.' },
          { q: 'Xinference gère-t-il le reranking et l\'appel d\'outils ?', a: 'Oui. Les modèles de rerank répondent sur `/v1/rerank`, et les modèles du catalogue avec gestion des outils, comme `llama-3.1-instruct` ou `glm4-chat`, acceptent des définitions d\'outils.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Versions de Xinference sur GitHub](https://github.com/xorbitsai/inference/releases) : version 5.0.0 et date',
          '[Guide d\'installation](https://inference.readthedocs.io/en/latest/getting_started/installation.html) : méthodes et moteurs',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html) : lancement, API, cluster',
          '[Authentification](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html) : connexion, jeton, clés API',
          '[FAQ Ollama](https://docs.ollama.com/faq) : chargement de plusieurs modèles',
          '[Modèles pooling de vLLM](https://docs.vllm.ai/en/latest/models/pooling_models/) : embeddings et rerank',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Articles connexes',
        items: [
          '[Llama.cpp, Ollama ou vLLM : quel moteur d\'inférence](/fr/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[Comment installer Ollama](/fr/local-llms/how-to-install-ollama)',
          '[Déployer Qwen en local](/fr/local-llms/qwen-local-deployment-guide-2026)',
          '[API compatible OpenAI pour LLM locaux](/fr/local-llms/local-llm-openai-compatible-api)',
          '[La stack développeur pour LLM locaux](/fr/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-ja.webp',
    title: 'Xinference：Llama 3・Qwen・ChatGLM・Mistralをローカルで実行する2026年版ガイド',
    seoTitle: 'Xinference 2026：Llama 3・Qwen・ChatGLM・Mistralをローカル実行',
    intro: 'Xinference（Xorbits Inference）は、Llama 3、Qwen、GLM-4（ChatGLM）、Mistralなど多くのモデルファミリーをOpenAI互換APIで提供するオープンソースのサーバーです。Ollamaと比べると、チャット、Embedding、Rerankといった複数の種類のモデルをGPUや複数台に分けて動かす構成向けです。このガイドではモデル名、インストール、ログイン、起動コマンド、Ollama・vLLMとの違いを解説します。対象は2026年12月5日公開のXinference 5.0.0です。',
    metaDescription: 'XinferenceでLlama 3、Qwen、GLM-4、Mistralを実行。pip installとxinference launchで、localhost:9997のOpenAI互換APIが使えます。',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    audience: 'Llama 3、Qwen、ChatGLM、Mistral、Embeddingモデルを統一OpenAI互換APIで提供するマルチモデルローカル推論サーバーを必要とする開発者・MLエンジニア',
    primaryTerm: 'Xinferenceサポートモデル',
    targetKeywords: [
      'xinferenceサポートモデル',
      'xinference llama 3 qwen chatglm mistral',
      'xinference セットアップ 2026',
      'xinference vs ollama',
      '複数llmローカル実行 xinference',
      'xinference openai互換api',
    ],
    leadAnswerBlock: '**`pip install "xinference[all]"`でインストールし、`xinference-local`で起動してから`xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`を実行します。** サーバーはlocalhost:9997でOpenAI互換APIを提供します。バージョン3.0以降、ログインは初期状態で有効です。',
    quickAnswerTop: {
      ja: {
        question: 'Xinferenceはどのモデルに対応していますか？',
        answer: 'XinferenceにはLlama 3.1・3.3、Qwen2.5・Qwen3、GLM-4、Mistral 7B、Mixtralなど100以上のLLMファミリーの定義が組み込まれ、Embedding、Rerank、画像、音声のモデルもあります。いずれも`xinference launch`で起動し、localhost:9997/v1のAPIで利用します。',
        bullets: [
          'インストール：`pip install "xinference[all]"`（Python 3.10以降）',
          '起動：`xinference-local`の後、http://localhost:9997 を開く',
          'モデル起動：`xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API：OpenAI形式のクライアントは`http://localhost:9997/v1`',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        items: [
          '**1台のサーバーで複数種類のモデル：** チャット、Embedding、Rerankが同じlocalhost:9997/v1を使います。',
          '**導入手順が短い：** `pip install "xinference[all]"`の後、`xinference-local`でサーバーとWeb画面が起動します。',
          '**ログインは初期状態で有効：** サーバーログのセットアップトークンで最初の管理者を作るか、手元の試用では`XINFERENCE_AUTH_ADVANCED=false`を設定します。',
          '**モデルごとにエンジンを選択：** GGUFは`llama.cpp`（CPU・GPU）、フル精度は`transformers`、LinuxとNVIDIA GPUなら`vllm`です。',
          '**登録名に注意：** ChatGLM系のGLM-4は`glm4-chat`、Qwen3は`qwen3`、Llama 3.3は`llama-3.3-instruct`（70Bのみ）です。',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'Xinferenceとは何か、その仕組み',
        content: 'Xinference（[github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)）はXorbitsが開発するオープンソースのモデル提供フレームワークです。モデルを名前で指定すると、Hugging FaceまたはModelScopeから重みを取得し、選んだエンジンを起動してAPIを公開します。最新版は2026年12月5日の5.0.0です。',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinferenceは、Llama 3、Qwen、GLM-4、MistralなどをOpenAI互換APIで動かすオープンソースの推論サーバーです。' },
          { type: 'plain-terms', text: 'Xinferenceは、手元のマシンにあるモデルの交換台のようなものです。名前を指定すれば取得して起動し、アプリはOpenAI APIとほぼ同じ形で話しかけられます。' },
        ],
        items: [
          '**組み込みカタログ：** ファイルパスを管理せず、`llama-3.1-instruct`、`qwen3`、`glm4-chat`などの名前で指定します。',
          '**複数のエンジン：** Transformers、llama.cpp、vLLM、SGLang、MLX（Apple Silicon）、TensorRT-LLM。使えるものはハードウェア次第です。',
          '**複数モデルの同時実行：** メモリが足りれば、チャットモデルとRAG用Embeddingモデルを併用できます。',
          '**Web画面：** localhost:9997でモデルの起動、確認、停止ができます。',
          '**クラスター構成：** `xinference-supervisor`と複数の`xinference-worker`でモデルを複数台に分散します。',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: '対応モデル：Llama 3、Qwen、GLM-4、Mistral',
        content: '表は代表的なモデルの登録名、`--size-in-billions`の値、llama.cppエンジンが取得するQ4_K_M GGUFファイルのサイズです（GLM-4はQ4_K）。コンテキスト分の余裕が必要なため、使用メモリはファイルサイズより大きくなります。',
        columns: ['モデル', '登録名', '-sの値', 'Q4 GGUFサイズ', '主な用途'],
        rows: [
          { 'モデル': 'Llama 3.1 8B', '登録名': 'llama-3.1-instruct', '-sの値': '8', 'Q4 GGUFサイズ': '4.9 GB', '主な用途': '英語の汎用チャット' },
          { 'モデル': 'Llama 3.3 70B', '登録名': 'llama-3.3-instruct', '-sの値': '70', 'Q4 GGUFサイズ': '42.5 GB', '主な用途': '大型の汎用モデル' },
          { 'モデル': 'Qwen3 8B', '登録名': 'qwen3', '-sの値': '8', 'Q4 GGUFサイズ': '5.0 GB', '主な用途': 'チャット・推論・ツール' },
          { 'モデル': 'Qwen2.5 7B', '登録名': 'qwen2.5-instruct', '-sの値': '7', 'Q4 GGUFサイズ': '4.7 GB', '主な用途': '多言語とコーディング' },
          { 'モデル': 'Qwen2.5 72B', '登録名': 'qwen2.5-instruct', '-sの値': '72', 'Q4 GGUFサイズ': '44 GB', '主な用途': '大型の多言語モデル' },
          { 'モデル': 'GLM-4 9B', '登録名': 'glm4-chat', '-sの値': '9', 'Q4 GGUFサイズ': '6.3 GB', '主な用途': '中国語と英語のチャット' },
          { 'モデル': 'Mistral 7B v0.3', '登録名': 'mistral-instruct-v0.3', '-sの値': '7', 'Q4 GGUFサイズ': '4.4 GB', '主な用途': '小型の汎用モデル' },
          { 'モデル': 'Mixtral 8x7B', '登録名': 'mixtral-instruct-v0.1', '-sの値': '46_7', 'Q4 GGUFサイズ': '26.4 GB', '主な用途': 'MoE型チャット' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'XinferenceにはLlama 3.1・3.3、Qwen2.5・Qwen3、GLM-4、Mistral 7B、Mixtralの定義があり、それぞれ`xinference launch`で起動できます。' },
          { type: 'plain-terms', text: 'VRAMはグラフィックカードのメモリです。4.9 GBのモデルには、4.9 GBより十分大きい空きが必要です。入らない場合は小さいモデルを選ぶか、速度は落ちますがllama.cppをCPUで動かします。' },
        ],
        faqs: [
          { q: 'XinferenceはLlama 3.3に対応していますか？', a: 'はい、70Bの`llama-3.3-instruct`として対応しています。Llama 3.3の8Bは存在しないため、8Bは`llama-3.1-instruct`を`--size-in-billions 8`で使います。' },
          { q: 'XinferenceはQwenに対応していますか？', a: 'はい。`qwen2.5-instruct`は0.5Bから72Bまで、`qwen3`には8Bがあります。より新しいQwenもカタログに含まれます。' },
          { q: 'XinferenceはChatGLMに対応していますか？', a: '現在のカタログはGLM-4 9Bを`glm4-chat`（画像対応は`glm-4v`）として登録し、より新しいGLMも掲載しています。`chatglm4`という名前を使う古い手順は現行カタログと一致しません。' },
          { q: 'XinferenceはMistralに対応していますか？', a: 'はい。7Bは`mistral-instruct-v0.3`、Mixtral 8x7Bは`mixtral-instruct-v0.1`で、サイズ指定は`46_7`です。' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'インストールとサーバーの起動',
        content: 'Xinference 5.0.0にはPython 3.10以降が必要です。`[all]`で主要エンジンが入り、vLLMはLinuxのみです。`pip install xinference`でも使えます。初期設定では、モデルを最初に起動するときにエンジンのパッケージを専用環境へ導入します。公式のインストールスクリプトとDockerイメージもあります。',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: '初回起動ではモデルの重みは取得しません。ログインは有効です。Web画面でサーバーログのセットアップトークンを入力し、管理者アカウントを作成します。自分のPCだけの試用なら上の環境変数で無効化できますが、他の人がアクセスできるサーバーでは使わないでください。',
        snippetBlocks: [
          { type: 'one-sentence', text: '`pip install "xinference[all]"`でインストールし、`xinference-local`で起動するとhttp://localhost:9997にWeb画面が開きます。' },
        ],
        faqs: [
          { q: 'XinferenceにGPUは必要ですか？', a: 'いいえ。llama.cppエンジンでGGUFモデルをCPU実行できます。GPUより遅くなりますが動作します。' },
          { q: 'Xinferenceの更新方法は？', a: 'GitHubのリリースノートを確認してから`pip install --upgrade xinference`を実行します。クラスター構成では特に注意してください。' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'Llama 3、Qwen、GLM-4、Mistralを起動する',
        content: '`xinference launch`で登録済みモデルを起動します。`-n`はモデル名、`-en`はエンジン（LLMでは必須）、`-s`はサイズ、`-f`は重みの形式、`-q`は量子化です。ログインが有効な場合は先に`xinference login`を実行するか`--api-key`を付けます。Hugging Face上のMetaの重みと一部のMistralの重みは、ライセンス同意とアクセストークンが必要です。モデルごとにライセンスが異なるため、商用利用の前に確認してください。',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: '`xinference launch -n <name> -en <engine> -s <size>`で起動すると、ダウンロード後にlocalhost:9997/v1で利用できます。' },
        ],
        faqs: [
          { q: '対応モデルの一覧はどう確認しますか？', a: '言語モデルは`xinference registrations -t LLM`、またはWeb画面の起動ページで確認します。実行中のモデルは`xinference list`で表示します。' },
          { q: '2つのモデルを同時に動かせますか？', a: 'はい。それぞれに`--model-uid`を付けて起動します。すべてのモデルが同時にメモリに収まる必要があります。' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'OpenAI互換APIを使う',
        content: 'OpenAIクライアントの接続先を`http://localhost:9997/v1`にし、`model`にモデルUIDを渡します。ログインが有効ならWeb画面で作成したAPIキーを使い、無効ならPythonクライアントには任意の空でない文字列を指定します。',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'base_urlをhttp://localhost:9997/v1にし、モデル名にモデルUIDを指定すればOpenAI形式のクライアントが接続できます。' },
          { type: 'plain-terms', text: 'OpenAI互換とは、コードの構造を変えずに済むことです。接続先、キー、モデル名を変えるだけで、同じリクエストが自分のPCのモデルに届きます。' },
        ],
        faqs: [
          { q: 'ストリーミング応答に対応していますか？', a: 'はい。`chat.completions.create`で`stream=True`を指定します。' },
          { q: 'LangChainと併用できますか？', a: 'はい。`langchain_openai`の`ChatOpenAI`に`base_url="http://localhost:9997/v1"`、APIキー、モデルUIDを指定します。' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference・Ollama・vLLMの使い分け',
        content: '3つともOpenAI形式のAPIでオープンウェイトモデルを提供します。主な違いは、管理できるモデルの種類と設定の手間です。',
        columns: [
          '項目',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            '項目': '向いている用途',
            Xinference: '複数種類のモデルを1台で管理',
            Ollama: '手軽なローカルチャットとAPI',
            vLLM: '高スループットのGPU提供',
          },
          {
            '項目': 'GPUなし',
            Xinference: '可（llama.cpp）',
            Ollama: '可',
            vLLM: '主にGPU向け',
          },
          {
            '項目': '複数モデル同時実行',
            Xinference: 'メモリ次第で可',
            Ollama: 'メモリ次第で可',
            vLLM: '1サーバーに基本モデル1つ',
          },
          {
            '項目': 'EmbeddingとRerank',
            Xinference: '両方対応',
            Ollama: 'Embedding。Rerank APIは未確認',
            vLLM: '両方対応',
          },
          {
            '項目': '内蔵の画面',
            Xinference: 'Web画面',
            Ollama: 'デスクトップアプリ（macOS・Windows）',
            vLLM: '内蔵チャット画面の記載なし',
          },
          {
            '項目': 'GLM-4 9B',
            Xinference: 'glm4-chatとして内蔵',
            Ollama: 'モデルライブラリに掲載',
            vLLM: '対応アーキテクチャ',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'チャット、Embedding、Rerankを1台で管理するならXinference、手軽なローカルチャットならOllama、1つのモデルを多人数に提供するならvLLMを選びます。' },
        ],
        faqs: [
          { q: 'XinferenceはOllamaより設定が難しいですか？', a: '少し難しいです。Ollamaはアプリ1つで導入できますが、XinferenceはPython、インストールスクリプト、またはDockerが必要で、初期状態でログイン設定を求めます。' },
          { q: 'XinferenceはvLLMの代わりになりますか？', a: 'vLLMをエンジンとして使い、モデルカタログ、Web画面、ログインを追加できます。提供するモデルが1つだけなら、vLLMを直接使うほうが単純です。' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: 'よくある質問',
        faqs: [
          { q: 'Xinferenceとは何ですか？', a: 'Xinference（Xorbits Inference）は、言語、Embedding、Rerank、画像、音声のモデルを自分のハードウェアで動かし、APIで提供するオープンソースのフレームワークです。' },
          { q: '現在のバージョンは何ですか？', a: '2026年12月5日公開の5.0.0です。PromptQuorumはこのバージョンを試していません。コマンドはソースコードと公式ドキュメントに基づきます。' },
          { q: 'モデルの重みはどう取得されますか？', a: '初回起動時にHugging FaceまたはModelScope（`XINFERENCE_MODEL_SRC=modelscope`）から取得し、`XINFERENCE_HOME`に保存します。' },
          { q: 'Windowsで動きますか？', a: 'はい、Python 3.10以降が必要です。vLLMエンジンはLinux専用なので、Windowsではllama.cppかTransformersを使います。' },
          { q: 'RAGに使えますか？', a: 'はい。チャットモデルと一緒に`bge-base-en-v1.5`などのEmbeddingモデルを起動し、必要ならRerankerで結果の順位を改善します。' },
          { q: 'Dockerで実行できますか？', a: 'はい。`xprobe/xinference`イメージがDocker Hubでバージョンごとのタグ付きで公開されています。コンテナの9997番ポートを公開し、NVIDIA GPUには`--gpus all`を付けます。' },
          { q: 'Rerankやツール呼び出しに対応していますか？', a: 'はい。Rerankモデルは`/v1/rerank`で利用でき、`llama-3.1-instruct`や`glm4-chat`などツール対応のモデルはツール定義を受け付けます。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[GitHubのXinferenceリリース](https://github.com/xorbitsai/inference/releases)：5.0.0と公開日',
          '[インストールガイド](https://inference.readthedocs.io/en/latest/getting_started/installation.html)：導入方法とエンジン',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html)：起動、API、クラスター',
          '[認証システム](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html)：ログイン、トークン、APIキー',
          '[OllamaのFAQ](https://docs.ollama.com/faq)：複数モデルの読み込み',
          '[vLLMのPoolingモデル](https://docs.vllm.ai/en/latest/models/pooling_models/)：EmbeddingとRerank',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Llama.cpp・Ollama・vLLMの推論エンジン比較](/ja/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama)',
          '[Qwenのローカル導入ガイド](/ja/local-llms/qwen-local-deployment-guide-2026)',
          '[ローカルLLMのOpenAI互換API](/ja/local-llms/local-llm-openai-compatible-api)',
          '[ローカルLLM開発スタック](/ja/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-zh.webp',
    title: 'Xinference：本地运行Llama 3、Qwen、ChatGLM与Mistral — 2026年完整指南',
    seoTitle: 'Xinference 2026：本地运行Llama 3、Qwen、ChatGLM与Mistral',
    intro: 'Xinference（Xorbits Inference）是一个开源服务器，通过OpenAI兼容API运行Llama 3、Qwen、GLM-4（ChatGLM）、Mistral等多种模型系列。与Ollama相比，它更适合需要同时使用多类模型（对话、Embedding、Rerank），并分布到多块GPU或多台机器的场景。本指南介绍模型名称、安装、登录、启动命令，以及与Ollama和vLLM的区别。内容基于2026年12月5日发布的Xinference 5.0.0。',
    metaDescription: 'Xinference可运行Llama 3、Qwen、GLM-4和Mistral。pip install安装，xinference launch启动模型，即可在localhost:9997使用OpenAI兼容API。',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate',
    audience: '需要通过统一OpenAI兼容API提供Llama 3、Qwen、ChatGLM、Mistral和Embedding模型的多模型本地推理服务器的开发者和机器学习工程师',
    primaryTerm: 'Xinference支持的模型',
    targetKeywords: [
      'xinference支持的模型',
      'xinference llama 3 qwen chatglm mistral',
      'xinference部署指南2026',
      'xinference与ollama对比',
      '本地运行多个llm xinference',
      'xinference openai兼容api',
    ],
    leadAnswerBlock: '**用`pip install "xinference[all]"`安装，运行`xinference-local`启动服务，再执行`xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`。** 服务监听localhost:9997并提供OpenAI兼容API。自3.0版起默认开启登录认证。',
    quickAnswerTop: {
      zh: {
        question: 'Xinference支持哪些模型？',
        answer: 'Xinference内置100多个LLM系列的定义，包括Llama 3.1和3.3、Qwen2.5和Qwen3、GLM-4、Mistral 7B和Mixtral，还有Embedding、Rerank、图像和音频模型。均用`xinference launch`启动，通过localhost:9997/v1的API调用。',
        bullets: [
          '安装：`pip install "xinference[all]"`（Python 3.10或更高）',
          '启动：运行`xinference-local`，打开 http://localhost:9997',
          '启动模型：`xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API：OpenAI风格客户端使用`http://localhost:9997/v1`',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        items: [
          '**一个服务，多类模型：** 对话、Embedding和Rerank模型共用localhost:9997/v1。',
          '**安装简短：** `pip install "xinference[all]"`后，`xinference-local`即可启动服务和Web界面。',
          '**默认开启登录：** 用服务日志中的设置令牌创建首个管理员；仅本机试用可设置`XINFERENCE_AUTH_ADVANCED=false`。',
          '**按模型选引擎：** `llama.cpp`在CPU或GPU上运行GGUF，`transformers`运行完整权重，`vllm`用于Linux加NVIDIA GPU。',
          '**注册名称不同：** ChatGLM系列的GLM-4是`glm4-chat`，Qwen3是`qwen3`，Llama 3.3是`llama-3.3-instruct`（仅70B）。',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'Xinference是什么以及如何工作',
        content: 'Xinference（[github.com/xorbitsai/inference](https://github.com/xorbitsai/inference)）是由Xorbits维护的开源模型服务框架。按名称选择模型后，它从Hugging Face或ModelScope下载权重，启动所选引擎并开放API。最新版本是2026年12月5日发布的5.0.0。',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference是一个开源推理服务器，通过OpenAI兼容API运行Llama 3、Qwen、GLM-4、Mistral等模型系列。' },
          { type: 'plain-terms', text: '可以把Xinference看作本机模型的总机。报出模型名称，它就下载并启动，应用调用方式与调用OpenAI API基本相同。' },
        ],
        items: [
          '**内置模型目录：** 用`llama-3.1-instruct`、`qwen3`、`glm4-chat`等名称指定模型，无需管理文件路径。',
          '**多种引擎：** Transformers、llama.cpp、vLLM、SGLang、MLX（Apple Silicon）和TensorRT-LLM，可用项取决于硬件。',
          '**同时运行多个模型：** 内存足够时，可让对话模型与用于RAG的Embedding模型并行。',
          '**Web界面：** 在localhost:9997启动、查看和停止模型。',
          '**集群模式：** 一个`xinference-supervisor`加多个`xinference-worker`，把模型分布到多台机器。',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: '支持的模型：Llama 3、Qwen、GLM-4、Mistral',
        content: '下表列出常用模型的注册名称、`--size-in-billions`取值，以及llama.cpp引擎下载的Q4_K_M GGUF文件大小（GLM-4为Q4_K）。上下文还要占用内存，因此实际用量高于文件大小。',
        columns: ['模型', '注册名称', '-s取值', 'Q4 GGUF大小', '常见用途'],
        rows: [
          { '模型': 'Llama 3.1 8B', '注册名称': 'llama-3.1-instruct', '-s取值': '8', 'Q4 GGUF大小': '4.9 GB', '常见用途': '英文通用对话' },
          { '模型': 'Llama 3.3 70B', '注册名称': 'llama-3.3-instruct', '-s取值': '70', 'Q4 GGUF大小': '42.5 GB', '常见用途': '更大的通用模型' },
          { '模型': 'Qwen3 8B', '注册名称': 'qwen3', '-s取值': '8', 'Q4 GGUF大小': '5.0 GB', '常见用途': '对话、推理、工具调用' },
          { '模型': 'Qwen2.5 7B', '注册名称': 'qwen2.5-instruct', '-s取值': '7', 'Q4 GGUF大小': '4.7 GB', '常见用途': '多语言与编程' },
          { '模型': 'Qwen2.5 72B', '注册名称': 'qwen2.5-instruct', '-s取值': '72', 'Q4 GGUF大小': '44 GB', '常见用途': '更大的多语言模型' },
          { '模型': 'GLM-4 9B', '注册名称': 'glm4-chat', '-s取值': '9', 'Q4 GGUF大小': '6.3 GB', '常见用途': '中英文对话' },
          { '模型': 'Mistral 7B v0.3', '注册名称': 'mistral-instruct-v0.3', '-s取值': '7', 'Q4 GGUF大小': '4.4 GB', '常见用途': '小型通用模型' },
          { '模型': 'Mixtral 8x7B', '注册名称': 'mixtral-instruct-v0.1', '-s取值': '46_7', 'Q4 GGUF大小': '26.4 GB', '常见用途': '混合专家对话' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference内置Llama 3.1和3.3、Qwen2.5和Qwen3、GLM-4、Mistral 7B与Mixtral的定义，各用一条`xinference launch`命令启动。' },
          { type: 'plain-terms', text: 'VRAM是显卡的显存。4.9 GB的模型文件需要明显多于4.9 GB的空闲显存。放不下就换小模型，或让llama.cpp用CPU运行（速度较慢）。' },
        ],
        faqs: [
          { q: 'Xinference支持Llama 3.3吗？', a: '支持，名称为`llama-3.3-instruct`，仅70B。Llama 3.3没有8B版本；需要8B请用`llama-3.1-instruct`并设`--size-in-billions 8`。' },
          { q: 'Xinference支持Qwen吗？', a: '支持。`qwen2.5-instruct`覆盖0.5B到72B，`qwen3`包含8B模型，目录中还有更新的Qwen版本。' },
          { q: 'Xinference支持ChatGLM吗？', a: '当前目录把GLM-4 9B注册为`glm4-chat`（视觉版为`glm-4v`），并收录更新的GLM版本。使用`chatglm4`名称的旧教程与当前目录不一致。' },
          { q: 'Xinference支持Mistral吗？', a: '支持。`mistral-instruct-v0.3`是7B模型，`mixtral-instruct-v0.1`是Mixtral 8x7B，尺寸取值为`46_7`。' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: '安装Xinference并启动服务',
        content: 'Xinference 5.0.0需要Python 3.10或更高版本。`[all]`会装上常用引擎，vLLM仅在Linux上安装。直接`pip install xinference`也可以：默认情况下，首次启动模型时会把引擎依赖装进独立环境。另有官方安装脚本和Docker镜像。',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: '首次启动不会下载模型权重。登录默认开启：Web界面要求输入服务日志中显示的设置令牌，然后创建管理员账号。仅在自己电脑上试用时，可设置上面的环境变量关闭认证；切勿在他人可访问的服务器上这样做。',
        snippetBlocks: [
          { type: 'one-sentence', text: '用`pip install "xinference[all]"`安装，运行`xinference-local`启动，Web界面位于http://localhost:9997。' },
        ],
        faqs: [
          { q: 'Xinference需要GPU吗？', a: '不需要。llama.cpp引擎可在CPU上运行GGUF模型，速度比GPU慢，但能用。' },
          { q: '如何升级Xinference？', a: '先阅读GitHub发布说明，再运行`pip install --upgrade xinference`，集群部署尤其要注意。' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: '启动Llama 3、Qwen、GLM-4和Mistral',
        content: '`xinference launch`启动已注册模型：`-n`是模型名，`-en`是引擎（LLM必填），`-s`是尺寸，`-f`是权重格式，`-q`是量化。开启认证时先执行`xinference login`，或加`--api-key`。Hugging Face上Meta及部分Mistral权重需要接受许可并使用访问令牌。每个模型有各自的许可证，商用前请核对。',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: '用`xinference launch -n <name> -en <engine> -s <size>`启动模型，下载完成后即可在localhost:9997/v1调用。' },
        ],
        faqs: [
          { q: '如何列出支持的模型？', a: '运行`xinference registrations -t LLM`查看语言模型，或在Web界面的启动页浏览。`xinference list`显示正在运行的模型。' },
          { q: '能同时运行两个模型吗？', a: '可以。用不同的`--model-uid`分别启动，所有模型需能同时放进内存。' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: '使用OpenAI兼容API',
        content: '把OpenAI客户端指向`http://localhost:9997/v1`，在`model`中传入模型UID。开启认证时使用Web界面创建的API密钥；关闭认证时，Python客户端可填任意非空字符串。',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: '把base_url设为http://localhost:9997/v1，以模型UID作为模型名，任何OpenAI风格客户端即可连接。' },
          { type: 'plain-terms', text: 'OpenAI兼容意味着代码结构不变。改掉基础地址、密钥和模型名，同样的请求就发给本机模型。' },
        ],
        faqs: [
          { q: '支持流式响应吗？', a: '支持。在`chat.completions.create`中设置`stream=True`。' },
          { q: '能与LangChain一起用吗？', a: '可以。`langchain_openai`的`ChatOpenAI`配合`base_url="http://localhost:9997/v1"`、API密钥和模型UID即可。' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference、Ollama与vLLM怎么选',
        content: '三者都通过OpenAI风格API提供开放权重模型，主要区别在于能管理的模型类型和配置工作量。',
        columns: [
          '对比项',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            '对比项': '适合场景',
            Xinference: '一台服务管理多类模型',
            Ollama: '简单的本地对话和API',
            vLLM: '高吞吐GPU服务',
          },
          {
            '对比项': '无GPU',
            Xinference: '可以（llama.cpp）',
            Ollama: '可以',
            vLLM: '主要面向GPU',
          },
          {
            '对比项': '同时运行多模型',
            Xinference: '内存足够即可',
            Ollama: '内存足够即可',
            vLLM: '每个服务一个基础模型',
          },
          {
            '对比项': 'Embedding与Rerank',
            Xinference: '都支持',
            Ollama: '支持Embedding；未见Rerank接口',
            vLLM: '都支持',
          },
          {
            '对比项': '内置界面',
            Xinference: 'Web界面',
            Ollama: '桌面应用（macOS、Windows）',
            vLLM: '文档未见内置对话界面',
          },
          {
            '对比项': 'GLM-4 9B',
            Xinference: '内置为glm4-chat',
            Ollama: '模型库中提供',
            vLLM: '支持该架构',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '需要一台服务管理对话、Embedding和Rerank模型选Xinference；想最快用上本地对话选Ollama；把单个模型提供给大量用户选vLLM。' },
        ],
        faqs: [
          { q: 'Xinference比Ollama难配置吗？', a: '稍难。Ollama装一个应用即可；Xinference需要Python、安装脚本或Docker，并默认要求设置登录。' },
          { q: 'Xinference能替代vLLM吗？', a: '它可以用vLLM作引擎，并增加模型目录、Web界面和登录。若只提供一个模型，直接用vLLM更简单。' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: '常见问题',
        faqs: [
          { q: '什么是Xinference？', a: 'Xinference（Xorbits Inference）是开源模型服务框架，在自己的硬件上运行语言、Embedding、Rerank、图像和音频模型，并通过API提供服务。' },
          { q: '当前版本是多少？', a: '2026年12月5日发布的5.0.0。PromptQuorum尚未测试该版本，本文命令依据其源代码和官方文档。' },
          { q: '模型权重如何下载？', a: '首次启动模型时从Hugging Face或ModelScope（`XINFERENCE_MODEL_SRC=modelscope`）下载，缓存在`XINFERENCE_HOME`下。' },
          { q: 'Xinference能在Windows上运行吗？', a: '可以，需要Python 3.10或更高。vLLM引擎仅支持Linux，Windows上请用llama.cpp或Transformers。' },
          { q: '能用Xinference做RAG吗？', a: '能。在对话模型旁启动`bge-base-en-v1.5`等Embedding模型，需要更好的排序时再加Reranker。' },
          { q: '能用Docker运行吗？', a: '能。Docker Hub上的`xprobe/xinference`镜像按版本打标签；映射容器的9997端口，NVIDIA GPU加`--gpus all`。' },
          { q: '支持Rerank和工具调用吗？', a: '支持。Rerank模型通过`/v1/rerank`提供，目录中标注支持工具的模型（如`llama-3.1-instruct`、`glm4-chat`）可接收工具定义。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[GitHub上的Xinference发布页](https://github.com/xorbitsai/inference/releases)：5.0.0及发布日期',
          '[安装指南](https://inference.readthedocs.io/en/latest/getting_started/installation.html)：安装方式与引擎',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html)：启动命令、API、集群',
          '[认证系统](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html)：登录、令牌、API密钥',
          '[Ollama常见问题](https://docs.ollama.com/faq)：加载多个模型',
          '[vLLM Pooling模型](https://docs.vllm.ai/en/latest/models/pooling_models/)：Embedding与Rerank接口',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Llama.cpp、Ollama与vLLM推理引擎对比](/zh/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[如何安装Ollama](/zh/local-llms/how-to-install-ollama)',
          '[Qwen本地部署指南](/zh/local-llms/qwen-local-deployment-guide-2026)',
          '[本地LLM的OpenAI兼容API](/zh/local-llms/local-llm-openai-compatible-api)',
          '[本地LLM开发者技术栈](/zh/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    heroImage: '/images/xinference-llama-qwen-chatglm-mistral-overview-hero-ko.webp',
    title: 'Xinference: Llama 3, Qwen, ChatGLM & Mistral 로컬 실행 가이드 2026',
    seoTitle: 'Xinference 2026: Llama 3, Qwen, ChatGLM & Mistral 설정 방법',
    intro: 'Xinference(Xorbits Inference)는 Llama 3, Qwen, GLM-4(ChatGLM), Mistral 등 여러 모델 패밀리를 OpenAI 호환 API로 제공하는 오픈소스 서버입니다. Ollama와 비교하면 채팅, 임베딩, 리랭크처럼 여러 종류의 모델을 GPU나 여러 대의 컴퓨터에 나눠 운영하는 환경에 맞습니다. 이 가이드는 모델 이름, 설치, 로그인, 실행 명령, Ollama·vLLM과의 차이를 다룹니다. 기준 버전은 2026년 12월 5일에 공개된 Xinference 5.0.0입니다.',
    metaDescription: 'Xinference로 Llama 3, Qwen, GLM-4, Mistral 실행. pip 설치 후 xinference launch로 localhost:9997 OpenAI 호환 API를 씁니다.',
    publishDate: '2026-05-23',
    dateModified: '2026-12-13',
    readTime: '10분 분량',
    educationalLevel: 'Intermediate',
    audience: 'Llama 3, Qwen, ChatGLM, Mistral 및 임베딩 모델을 단일 OpenAI 호환 API로 처리하는 멀티 모델 로컬 추론 서버가 필요한 개발자 및 ML 엔지니어',
    primaryTerm: 'Xinference 지원 모델',
    targetKeywords: [
      'xinference 지원 모델',
      'xinference llama 3 qwen chatglm mistral',
      'xinference 설정 가이드 2026',
      'xinference vs ollama',
      'xinference 로컬 LLM 다중 실행',
      'xinference openai 호환 api',
    ],
    leadAnswerBlock: '**`pip install "xinference[all]"`로 설치하고 `xinference-local`로 서버를 시작한 뒤 `xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M`을 실행합니다.** 서버는 localhost:9997에서 OpenAI 호환 API를 제공합니다. 3.0 버전부터 로그인이 기본으로 켜져 있습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Xinference는 어떤 모델을 지원합니까?',
        answer: 'Xinference에는 Llama 3.1·3.3, Qwen2.5·Qwen3, GLM-4, Mistral 7B, Mixtral 등 100개 이상의 LLM 패밀리 정의가 내장되어 있고 임베딩, 리랭크, 이미지, 오디오 모델도 있습니다. 모두 `xinference launch`로 실행하며 localhost:9997/v1 API로 사용합니다.',
        bullets: [
          '설치: `pip install "xinference[all]"` (Python 3.10 이상)',
          '시작: `xinference-local` 실행 후 http://localhost:9997 접속',
          '모델 실행: `xinference launch -n qwen3 -en transformers -s 8 -f pytorch`',
          'API: OpenAI 방식 클라이언트는 `http://localhost:9997/v1` 사용',
        ],
        updatedDate: '2026-12-13',
      },
    },
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: '핵심 요약',
        isTldr: true,
        items: [
          '**서버 하나로 여러 종류의 모델:** 채팅, 임베딩, 리랭크 모델이 localhost:9997/v1을 함께 씁니다.',
          '**짧은 설치 과정:** `pip install "xinference[all]"` 후 `xinference-local`이 서버와 웹 콘솔을 시작합니다.',
          '**로그인은 기본 활성화:** 서버 로그의 설정 토큰으로 첫 관리자를 만들거나, 개인 테스트라면 `XINFERENCE_AUTH_ADVANCED=false`를 설정합니다.',
          '**모델별 엔진 선택:** GGUF는 `llama.cpp`(CPU·GPU), 전체 가중치는 `transformers`, Linux와 NVIDIA GPU에는 `vllm`을 씁니다.',
          '**등록 이름 주의:** ChatGLM 계열 GLM-4는 `glm4-chat`, Qwen3는 `qwen3`, Llama 3.3은 `llama-3.3-instruct`(70B만)입니다.',
        ],
      },
      whatIs: {
        id: 'what-is-xinference',
        title: 'Xinference란 무엇이며 어떻게 동작합니까',
        content: 'Xinference([github.com/xorbitsai/inference](https://github.com/xorbitsai/inference))는 Xorbits가 관리하는 오픈소스 모델 서빙 프레임워크입니다. 모델을 이름으로 고르면 Hugging Face 또는 ModelScope에서 가중치를 받고, 선택한 엔진을 실행해 API를 제공합니다. 최신 버전은 2026년 12월 5일의 5.0.0입니다.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference는 Llama 3, Qwen, GLM-4, Mistral 등의 모델 패밀리를 OpenAI 호환 API로 실행하는 오픈소스 추론 서버입니다.' },
          { type: 'plain-terms', text: 'Xinference는 내 컴퓨터에 있는 모델의 교환대라고 생각하면 됩니다. 이름을 말하면 받아서 실행하고, 앱은 OpenAI API를 쓰듯이 거의 그대로 호출합니다.' },
        ],
        items: [
          '**내장 카탈로그:** 파일 경로 대신 `llama-3.1-instruct`, `qwen3`, `glm4-chat` 같은 이름으로 모델을 지정합니다.',
          '**여러 엔진:** Transformers, llama.cpp, vLLM, SGLang, MLX(Apple Silicon), TensorRT-LLM을 지원하며 사용 가능 여부는 하드웨어에 따라 다릅니다.',
          '**여러 모델 동시 실행:** 메모리가 충분하면 채팅 모델과 RAG용 임베딩 모델을 함께 띄울 수 있습니다.',
          '**웹 콘솔:** localhost:9997에서 모델을 실행, 확인, 중지합니다.',
          '**클러스터 모드:** `xinference-supervisor` 하나와 여러 `xinference-worker`로 모델을 여러 대에 분산합니다.',
        ],
      },
      supportedModels: {
        id: 'supported-model-families',
        title: '지원 모델: Llama 3, Qwen, GLM-4, Mistral',
        content: '표는 자주 쓰는 모델의 등록 이름, `--size-in-billions` 값, llama.cpp 엔진이 내려받는 Q4_K_M GGUF 파일 크기입니다(GLM-4는 Q4_K). 컨텍스트에도 공간이 필요하므로 실제 메모리 사용량은 파일 크기보다 큽니다.',
        columns: ['모델', '등록 이름', '-s 값', 'Q4 GGUF 크기', '주요 용도'],
        rows: [
          { '모델': 'Llama 3.1 8B', '등록 이름': 'llama-3.1-instruct', '-s 값': '8', 'Q4 GGUF 크기': '4.9 GB', '주요 용도': '영어 범용 채팅' },
          { '모델': 'Llama 3.3 70B', '등록 이름': 'llama-3.3-instruct', '-s 값': '70', 'Q4 GGUF 크기': '42.5 GB', '주요 용도': '더 큰 범용 모델' },
          { '모델': 'Qwen3 8B', '등록 이름': 'qwen3', '-s 값': '8', 'Q4 GGUF 크기': '5.0 GB', '주요 용도': '채팅·추론·도구 호출' },
          { '모델': 'Qwen2.5 7B', '등록 이름': 'qwen2.5-instruct', '-s 값': '7', 'Q4 GGUF 크기': '4.7 GB', '주요 용도': '다국어와 코딩' },
          { '모델': 'Qwen2.5 72B', '등록 이름': 'qwen2.5-instruct', '-s 값': '72', 'Q4 GGUF 크기': '44 GB', '주요 용도': '더 큰 다국어 모델' },
          { '모델': 'GLM-4 9B', '등록 이름': 'glm4-chat', '-s 값': '9', 'Q4 GGUF 크기': '6.3 GB', '주요 용도': '중국어·영어 채팅' },
          { '모델': 'Mistral 7B v0.3', '등록 이름': 'mistral-instruct-v0.3', '-s 값': '7', 'Q4 GGUF 크기': '4.4 GB', '주요 용도': '작은 범용 모델' },
          { '모델': 'Mixtral 8x7B', '등록 이름': 'mixtral-instruct-v0.1', '-s 값': '46_7', 'Q4 GGUF 크기': '26.4 GB', '주요 용도': '전문가 혼합 채팅' },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: 'Xinference에는 Llama 3.1·3.3, Qwen2.5·Qwen3, GLM-4, Mistral 7B, Mixtral 정의가 있으며 각각 `xinference launch` 명령 하나로 실행합니다.' },
          { type: 'plain-terms', text: 'VRAM은 그래픽카드의 메모리입니다. 4.9 GB 모델 파일에는 4.9 GB보다 넉넉한 여유 공간이 필요합니다. 들어가지 않으면 더 작은 모델을 고르거나 llama.cpp를 CPU에서 실행하십시오(속도는 느립니다).' },
        ],
        faqs: [
          { q: 'Xinference는 Llama 3.3을 지원합니까?', a: '지원합니다. 70B `llama-3.3-instruct`입니다. Llama 3.3 8B는 없으므로 8B는 `llama-3.1-instruct`에 `--size-in-billions 8`을 사용하십시오.' },
          { q: 'Xinference는 Qwen을 지원합니까?', a: '지원합니다. `qwen2.5-instruct`는 0.5B부터 72B까지, `qwen3`에는 8B 모델이 있습니다. 더 새로운 Qwen도 카탈로그에 있습니다.' },
          { q: 'Xinference는 ChatGLM을 지원합니까?', a: '현재 카탈로그는 GLM-4 9B를 `glm4-chat`(비전은 `glm-4v`)으로 등록하고 더 새로운 GLM도 제공합니다. `chatglm4` 이름을 쓰는 예전 안내는 현재 카탈로그와 맞지 않습니다.' },
          { q: 'Xinference는 Mistral을 지원합니까?', a: '지원합니다. 7B는 `mistral-instruct-v0.3`, Mixtral 8x7B는 `mixtral-instruct-v0.1`이며 크기 값은 `46_7`입니다.' },
        ],
      },
      install: {
        id: 'install-xinference',
        title: 'Xinference 설치와 서버 시작',
        content: 'Xinference 5.0.0에는 Python 3.10 이상이 필요합니다. `[all]`은 주요 엔진을 함께 설치하며 vLLM은 Linux에서만 설치됩니다. `pip install xinference`만으로도 됩니다. 기본 설정에서는 모델을 처음 실행할 때 엔진 패키지를 별도 환경에 설치합니다. 공식 설치 스크립트와 Docker 이미지도 있습니다.',
        codeBlock: `# Full install (engines included; vLLM on Linux only)
pip install "xinference[all]"

# Smaller install
pip install xinference

# Private local test only: uncomment to turn off login
# export XINFERENCE_AUTH_ADVANCED=false

# Start server and web console at http://localhost:9997
xinference-local

# LAN access: only with login enabled
# xinference-local --host 0.0.0.0 --port 9997`,
        codeLanguage: 'bash',
        note: '처음 시작할 때는 모델 가중치를 받지 않습니다. 로그인이 켜져 있어 웹 콘솔에서 서버 로그의 설정 토큰을 입력하고 관리자 계정을 만듭니다. 내 컴퓨터에서만 시험할 때는 위의 환경 변수로 끌 수 있지만, 다른 사람이 접속할 수 있는 서버에서는 끄지 마십시오.',
        snippetBlocks: [
          { type: 'one-sentence', text: '`pip install "xinference[all]"`로 설치하고 `xinference-local`로 시작하면 http://localhost:9997에서 웹 콘솔이 열립니다.' },
        ],
        faqs: [
          { q: 'Xinference에 GPU가 필요합니까?', a: '필요하지 않습니다. llama.cpp 엔진으로 GGUF 모델을 CPU에서 실행할 수 있습니다. GPU보다 느립니다.' },
          { q: 'Xinference는 어떻게 업데이트합니까?', a: 'GitHub 릴리스 노트를 먼저 확인한 뒤 `pip install --upgrade xinference`를 실행하십시오. 클러스터에서는 특히 주의가 필요합니다.' },
        ],
      },
      launchModels: {
        id: 'launch-models',
        title: 'Llama 3, Qwen, GLM-4, Mistral 실행하기',
        content: '`xinference launch`는 등록된 모델을 실행합니다. `-n`은 모델 이름, `-en`은 엔진(LLM 필수), `-s`는 크기, `-f`는 가중치 형식, `-q`는 양자화입니다. 로그인이 켜져 있으면 먼저 `xinference login`을 실행하거나 `--api-key`를 붙입니다. Hugging Face의 Meta 가중치와 일부 Mistral 가중치는 라이선스 동의와 액세스 토큰이 필요합니다. 모델마다 라이선스가 다르므로 상업적 사용 전에 확인하십시오.',
        codeBlock: `# With login enabled: xinference login -e http://localhost:9997 --username <user> --password <password>

# Llama 3.1 8B, GGUF via llama.cpp (CPU or GPU)
xinference launch -n llama-3.1-instruct -en llama.cpp -s 8 -f ggufv2 -q Q4_K_M --model-uid llama-3.1

# Llama 3.3 70B
xinference launch -n llama-3.3-instruct -en llama.cpp -s 70 -f ggufv2 -q Q4_K_M

# Qwen3 8B, full weights (needs far more memory than Q4)
xinference launch -n qwen3 -en transformers -s 8 -f pytorch

# GLM-4 9B
xinference launch -n glm4-chat -en transformers -s 9 -f pytorch

# Mistral 7B v0.3
xinference launch -n mistral-instruct-v0.3 -en llama.cpp -s 7 -f ggufv2 -q Q4_K_M

# Mixtral 8x7B, AWQ 4-bit with vLLM (Linux, NVIDIA GPU)
xinference launch -n mixtral-instruct-v0.1 -en vllm -s 46_7 -f awq -q Int4

# Embedding model
xinference launch -n bge-base-en-v1.5 --model-type embedding -en sentence_transformers`,
        codeLanguage: 'bash',
        snippetBlocks: [
          { type: 'one-sentence', text: '`xinference launch -n <name> -en <engine> -s <size>`로 모델을 실행하면 다운로드 후 localhost:9997/v1에서 쓸 수 있습니다.' },
        ],
        faqs: [
          { q: '지원 모델 목록은 어떻게 봅니까?', a: '언어 모델은 `xinference registrations -t LLM` 또는 웹 콘솔의 실행 페이지에서 확인합니다. 실행 중인 모델은 `xinference list`로 봅니다.' },
          { q: '두 모델을 동시에 실행할 수 있습니까?', a: '가능합니다. 각각 다른 `--model-uid`로 실행하며, 모든 모델이 함께 메모리에 들어가야 합니다.' },
        ],
      },
      apiUsage: {
        id: 'openai-compatible-api',
        title: 'OpenAI 호환 API 사용하기',
        content: 'OpenAI 클라이언트를 `http://localhost:9997/v1`로 지정하고 `model`에 모델 UID를 넘깁니다. 로그인이 켜져 있으면 웹 콘솔에서 만든 API 키를, 꺼져 있으면 Python 클라이언트에 비어 있지 않은 아무 문자열을 사용합니다.',
        codeBlock: `import os
from openai import OpenAI

client = OpenAI(
    base_url="http://localhost:9997/v1",
    api_key=os.environ.get("XINFERENCE_API_KEY", "not-required"),
)

response = client.chat.completions.create(
    model="llama-3.1",  # the model UID
    messages=[{"role": "user", "content": "Explain RAG in three bullet points."}],
)
print(response.choices[0].message.content)

embedding = client.embeddings.create(
    model="bge-base-en-v1.5",
    input="Local LLMs keep prompts on your own hardware.",
)
print(embedding.data[0].embedding[:5])`,
        codeLanguage: 'python',
        snippetBlocks: [
          { type: 'one-sentence', text: 'base_url을 http://localhost:9997/v1로 설정하고 모델 이름에 모델 UID를 쓰면 OpenAI 방식 클라이언트가 연결됩니다.' },
          { type: 'plain-terms', text: 'OpenAI 호환이란 코드 구조를 그대로 둘 수 있다는 뜻입니다. 기본 URL, 키, 모델 이름만 바꾸면 같은 요청이 내 컴퓨터의 모델로 갑니다.' },
        ],
        faqs: [
          { q: '스트리밍 응답을 지원합니까?', a: '지원합니다. `chat.completions.create` 호출에 `stream=True`를 설정하십시오.' },
          { q: 'LangChain과 함께 쓸 수 있습니까?', a: '가능합니다. `langchain_openai`의 `ChatOpenAI`에 `base_url="http://localhost:9997/v1"`, API 키, 모델 UID를 지정합니다.' },
        ],
      },
      vsAlternatives: {
        id: 'xinference-vs-ollama-vllm',
        title: 'Xinference, Ollama, vLLM 중 무엇을 고를까',
        content: '세 도구 모두 OpenAI 방식 API로 오픈 웨이트 모델을 제공합니다. 관리할 수 있는 모델 종류와 설정 부담이 주로 다릅니다.',
        columns: [
          '기준',
          '[Xinference](https://github.com/xorbitsai/inference)',
          '[Ollama](https://ollama.com)',
          '[vLLM](https://github.com/vllm-project/vllm)',
        ],
        rows: [
          {
            '기준': '적합한 용도',
            Xinference: '서버 하나에 여러 종류의 모델',
            Ollama: '간단한 로컬 채팅과 API',
            vLLM: '높은 처리량의 GPU 서빙',
          },
          {
            '기준': 'GPU 없이',
            Xinference: '가능(llama.cpp)',
            Ollama: '가능',
            vLLM: '주로 GPU용',
          },
          {
            '기준': '여러 모델 동시 실행',
            Xinference: '메모리가 되면 가능',
            Ollama: '메모리가 되면 가능',
            vLLM: '서버당 기본 모델 하나',
          },
          {
            '기준': '임베딩과 리랭크',
            Xinference: '둘 다 지원',
            Ollama: '임베딩; 리랭크 API는 확인 못 함',
            vLLM: '둘 다 지원',
          },
          {
            '기준': '내장 화면',
            Xinference: '웹 콘솔',
            Ollama: '데스크톱 앱(macOS, Windows)',
            vLLM: '내장 채팅 화면 문서 없음',
          },
          {
            '기준': 'GLM-4 9B',
            Xinference: 'glm4-chat으로 내장',
            Ollama: '모델 라이브러리에 있음',
            vLLM: '지원 아키텍처',
          },
        ],
        snippetBlocks: [
          { type: 'one-sentence', text: '채팅, 임베딩, 리랭크 모델을 서버 하나로 관리하려면 Xinference, 로컬 채팅을 가장 빨리 시작하려면 Ollama, 모델 하나를 많은 사용자에게 제공하려면 vLLM을 고르십시오.' },
        ],
        faqs: [
          { q: 'Xinference는 Ollama보다 설정이 어렵습니까?', a: '조금 더 어렵습니다. Ollama는 앱 하나를 설치하면 되지만 Xinference는 Python, 설치 스크립트 또는 Docker가 필요하고 기본적으로 로그인 설정을 요구합니다.' },
          { q: 'Xinference가 vLLM을 대체할 수 있습니까?', a: 'vLLM을 엔진으로 쓰면서 모델 카탈로그, 웹 콘솔, 로그인을 더합니다. 모델 하나만 제공한다면 vLLM을 직접 쓰는 편이 단순합니다.' },
        ],
      },
      faqs: {
        id: 'faqs',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'Xinference란 무엇입니까?', a: 'Xinference(Xorbits Inference)는 언어, 임베딩, 리랭크, 이미지, 오디오 모델을 자체 하드웨어에서 실행해 API로 제공하는 오픈소스 프레임워크입니다.' },
          { q: '현재 버전은 무엇입니까?', a: '2026년 12월 5일에 공개된 5.0.0입니다. PromptQuorum은 이 버전을 테스트하지 않았으며, 명령은 소스 코드와 공식 문서를 따릅니다.' },
          { q: '모델 가중치는 어떻게 다운로드합니까?', a: '모델을 처음 실행할 때 Hugging Face 또는 ModelScope(`XINFERENCE_MODEL_SRC=modelscope`)에서 받아 `XINFERENCE_HOME`에 저장합니다.' },
          { q: 'Windows에서 동작합니까?', a: 'Python 3.10 이상에서 동작합니다. vLLM 엔진은 Linux가 필요하므로 Windows에서는 llama.cpp나 Transformers를 사용하십시오.' },
          { q: 'Xinference를 RAG에 쓸 수 있습니까?', a: '가능합니다. 채팅 모델과 함께 `bge-base-en-v1.5` 같은 임베딩 모델을 실행하고, 결과 순서를 개선하려면 리랭커를 추가하십시오.' },
          { q: 'Docker로 실행할 수 있습니까?', a: '가능합니다. `xprobe/xinference` 이미지가 Docker Hub에 버전별 태그로 있습니다. 컨테이너 9997 포트를 열고 NVIDIA GPU에는 `--gpus all`을 추가하십시오.' },
          { q: '리랭킹과 도구 호출을 지원합니까?', a: '지원합니다. 리랭크 모델은 `/v1/rerank`에서 제공되며, `llama-3.1-instruct`, `glm4-chat`처럼 도구를 지원하는 모델은 도구 정의를 받습니다.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub의 Xinference 릴리스](https://github.com/xorbitsai/inference/releases): 5.0.0과 공개일',
          '[설치 안내](https://inference.readthedocs.io/en/latest/getting_started/installation.html): 설치 방법과 엔진',
          '[Using Xinference](https://inference.readthedocs.io/en/latest/getting_started/using_xinference.html): 실행 명령, API, 클러스터',
          '[인증 시스템](https://inference.readthedocs.io/en/latest/user_guide/auth_system.html): 로그인, 설정 토큰, API 키',
          '[Ollama FAQ](https://docs.ollama.com/faq): 여러 모델 로드',
          '[vLLM Pooling 모델](https://docs.vllm.ai/en/latest/models/pooling_models/): 임베딩과 리랭크',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[Llama.cpp, Ollama, vLLM 추론 엔진 비교](/ko/local-llms/llamacpp-vs-ollama-vs-vllm)',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama)',
          '[Qwen 로컬 배포 가이드](/ko/local-llms/qwen-local-deployment-guide-2026)',
          '[로컬 LLM OpenAI 호환 API](/ko/local-llms/local-llm-openai-compatible-api)',
          '[로컬 LLM 개발자 스택](/ko/local-llms/local-llm-developer-stack)',
        ],
      },
    },
  },
}
