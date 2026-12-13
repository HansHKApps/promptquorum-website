import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-en.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: 'Python developers evaluating an embedded vector database and RAG library instead of running a standalone vector database plus a separate orchestration framework',
    primaryTerm: 'txtai',
    title: 'txtai Review: The Embedded Vector Database That Skips the Server',
    seoTitle: 'txtai Review: Embedded Vector DB, No Server Needed',
    intro: 'Most RAG stacks wire together three separate pieces: a vector database running as its own service, an embedding pipeline, and a framework to orchestrate LLM calls. txtai collapses all three into one Python package that runs in-process, with no server to deploy.',
    metaDescription: 'txtai is a free, open-source (Apache 2.0) Python library combining an embedded vector database, RAG pipelines, and LLM workflows in one importable package — no separate server required.',
    readTime: '12 min read',
    targetKeywords: [
      'txtai review',
      'txtai vs chroma',
      'embedded vector database python',
      'txtai tutorial',
      'txtai vs qdrant',
      'in-process vector database',
    ],
    leadAnswerBlock: 'txtai is a free, open-source (Apache 2.0) Python library that combines a vector database, semantic search, RAG pipelines, and LLM workflows in a single package — it runs embedded in your application process, like SQLite, instead of requiring a separate database server.',
    quickAnswerTop: {
      en: {
        question: 'Does txtai require a separate database server?',
        answer: 'No. txtai runs its vector index inside your Python process, the way SQLite embeds in an application. By default that is a Faiss index held by your program and written to disk with `embeddings.save()`. A SQLite content store is added when you set `content=True`.',
        bullets: [
          'pip install txtai — one package, no Docker or server process',
          'Default ANN backend: Faiss; alternatives include HNSW, Annoy, pgvector and Milvus Lite',
          'Content storage is opt-in: `content=True` stores text in SQLite by default',
          'Apache 2.0 license, maintained by NeuML (creator David Mezzetti)',
          `${starsFor('en')('txtai')} GitHub stars`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'What Is txtai?', anchor: 'what-is-txtai' },
      { label: 'How Does the Embedded Architecture Work?', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai vs. a Standalone Vector Database', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'Does txtai Support RAG and Agents?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'Which LLMs Work With txtai?', anchor: 'which-llms-work-with-txtai' },
      { label: 'How Do You Set Up txtai?', anchor: 'how-do-you-set-up-txtai' },
      { label: 'Who Should Use txtai?', anchor: 'who-should-use-txtai' },
      { label: 'txtai vs. Alternatives', anchor: 'txtai-vs-alternatives' },
      { label: 'Common Mistakes', anchor: 'common-mistakes' },
      { label: 'FAQ', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR — txtai in 2026',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai is a free, open-source (Apache 2.0) Python library that bundles a vector database, semantic search, RAG pipelines, and LLM orchestration into one embedded package with no separate server process.' },
          { type: 'plain-terms', text: 'Instead of running Chroma or Qdrant as a background service and wiring a separate framework on top, you `pip install txtai` and get the vector store, the search, and the RAG plumbing inside your own Python program — the way SQLite lives inside an app instead of running as its own database server.' },
        ],
        items: [
          'Apache 2.0 license, free and open source, no separate paid tier for the library itself',
          'Embedded by default: a Faiss vector index in your process, plus optional SQLite content storage, saved as local files',
          'One package covers vector search, RAG, agents, and multi-model workflows — not vector storage alone',
          'Built on Hugging Face Transformers, Sentence Transformers, and FastAPI; requires Python 3.11+',
          'Supports both local LLMs (Hugging Face, llama.cpp, Ollama, vLLM) and API-based models (OpenAI, Claude, AWS Bedrock via LiteLLM)',
          'Maintained by NeuML (creator David Mezzetti); a hosted txtai.cloud offering is still being built',
        ],
        callouts: [
          { type: 'note', text: 'txtai trades the horizontal scalability of a dedicated vector database service for zero deployment overhead. That trade makes sense for single-node applications and prototyping — not for datasets that need to shard across machines.' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'What Is txtai?',
        content: 'txtai is an open-source Python framework (Apache 2.0 license, github.com/neuml/txtai) for semantic search, LLM orchestration, and language model workflows, built and maintained by NeuML. Its core component is an embeddings database — described in its own documentation as a union of vector indexes (dense and sparse), graph networks, and relational databases in a single object.',
        items: [
          'Vector search: dense and sparse embeddings, SQL filtering, topic modeling, graph analysis, and multimodal indexing (text, documents, audio, images, video) in one index',
          'Pipelines: pre-built wrappers around language models for question-answering, summarization, translation, transcription, and text labeling',
          'Workflows: chain multiple pipelines together into a single processing job, from a simple two-step script to a multi-model batch process',
          'Agents: autonomous agents that combine embeddings, pipelines, and workflows; built on smolagents by default, with Pydantic AI as an optional backend',
          'APIs and bindings: a REST/FastAPI service plus a Model Context Protocol (MCP) server, with client bindings for JavaScript, Java, Rust, and Go',
          'Over 70 example notebooks covering the framework end to end, maintained alongside the core library',
        ],
        note: 'NeuML also offers paid AI consulting services built around the txtai stack and is developing a separate hosted product, txtai.cloud, which is not yet launched. The open-source library itself carries no license fee or usage cap. The newest release is v9.15.0, dated 23 November 2026. The repository was last updated on 12 December 2026.',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'How Does txtai\'s Embedded Architecture Work?',
        content: '**txtai\'s `Embeddings` object holds the vector index directly in your Python process and saves it to local files, instead of talking to a separate database service.** By default the index uses Faiss. Content storage is off until you set `content=True`, which adds a local SQLite database. This is the same embed-in-the-app model SQLite uses, unlike a client/server database such as PostgreSQL.',
        items: [
          'ANN backend (`backend` config): defaults to Faiss; HNSW, Annoy, and pgvector are supported as swappable alternatives without changing the rest of the code',
          'Content storage (`content` config): defaults to SQLite when enabled; supports DuckDB or a client/server database via a connection URL for teams that outgrow a single file',
          'Object storage: optional binary storage for images or arbitrary pickled objects, layered on top of the same embeddings index',
          'Persistence: `embeddings.save(path)` writes the index and database to disk as a portable directory; `embeddings.load(path)` reopens it in a new process with no import/export step',
          'No server process to start, monitor, or patch — the index lives and dies with your application process, the same as an in-memory or file-backed cache would',
        ],
        note: 'This is the load-bearing design decision behind everything else in this review: txtai is not a thin client for a database running elsewhere. The database is the library.',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'How Is txtai Different From a Standalone Vector Database?',
        content: '**Qdrant, Weaviate, and Milvus normally run as their own service — a container or managed endpoint your application connects to over a network.** txtai runs inside the calling process instead, the way SQLite differs from PostgreSQL: no connection string, no separate process to keep alive, no network hop between your code and the index.',
        subsections: [
          {
            title: 'What you gain by embedding the database',
            content: 'Zero infrastructure to provision — no Docker container, no managed cloud endpoint, no connection pooling. Deployment is copying a directory. For single-node applications, CLI tools, desktop apps, or prototypes, this removes an entire operational surface (uptime, auth, network latency) that a standalone vector database introduces even at small scale.',
          },
          {
            title: 'What you give up',
            content: 'A standalone vector database service can be queried by many independent processes at once, scaled horizontally across machines, and managed with dedicated ops tooling (backups, replicas, access control) separate from any one application\'s lifecycle. An embedded index is scoped to the process that opened it — concurrent writers from multiple processes are not the default use case, and very large collections that need to shard across nodes outgrow a single-file index.',
          },
        ],
        callouts: [
          { type: 'note', text: 'Chroma also supports an embedded mode. txtai is embedded by default too, but other processes can reach it through its REST or MCP API, which you then run as a service.' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'Does txtai Support RAG and AI Agents?',
        content: 'Yes — retrieval-augmented generation and autonomous agents are core, first-class use cases in txtai, not add-ons bolted onto a vector store.',
        items: [
          'RAG: the `RAG` pipeline pairs an `Embeddings` index with an LLM, retrieves relevant passages for a query and generates an answer; it can also return references to the source text. Context can come from web and SQL sources as well',
          'Agents: agents connect embeddings, pipelines, workflows and other agents to work through multi-step tasks; they use smolagents by default (Pydantic AI optional) and accept `agents.md` and `skill.md` files. Install with `pip install "txtai[agent]"`',
          'Workflows: pipelines chain together into linear or branching jobs — for example, extract text, chunk it, embed it, then summarize each chunk — without hand-rolling the glue code',
          'Knowledge graphs: LLM-driven entity extraction can build a semantic graph over an embeddings index, layering relationship analysis on top of plain similarity search',
        ],
        note: 'RAG in txtai is one pipeline among several. If your project only needs "search my documents and ask an LLM about them," txtai is a heavier surface to learn than a dedicated document-chat tool — but the same package also covers agents and multi-model workflows if the project grows into those.',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'Which LLMs Can You Use With txtai?',
        content: '**txtai supports both local models and API-based models through the same `LLM` and `RAG` pipeline interfaces — switching between them is a configuration change, not a code rewrite.**',
        rows: [
          { 'Path': 'Hugging Face Transformers', 'Type': 'Local', 'Notes': 'Any causal LM on the Hugging Face Hub or a local path' },
          { 'Path': 'llama.cpp', 'Type': 'Local', 'Notes': 'GGUF-format quantized models, CPU or GPU' },
          { 'Path': 'Ollama', 'Type': 'Local', 'Notes': 'Via LiteLLM (`ollama/model`) or Ollama\'s OpenAI-compatible API' },
          { 'Path': 'vLLM', 'Type': 'Local / self-hosted', 'Notes': 'Via its OpenAI-compatible API' },
          { 'Path': 'LiteLLM', 'Type': 'API', 'Notes': 'Routes to OpenAI, Anthropic Claude, AWS Bedrock, and others' },
        ],
        columns: ['Path', 'Type', 'Notes'],
        note: 'The txtai RAG quickstart example loads a Hugging Face model by path string (for example `Qwen/Qwen3-0.6B`) directly into the `RAG` pipeline alongside the embeddings index — no separate LLM server is required unless you choose to run one for throughput reasons.',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: 'How Do You Set Up txtai?',
        content: 'Getting a working semantic search index running takes one `pip install` and a few lines of Python — there is no container to configure first.',
        numberedItems: [
          'Install Python 3.11 or later, then install the package: `pip install txtai`. Use `pip install "txtai[pipeline-data]"` if you also need document extraction (PDF, DOCX, HTML) for RAG.',
          'Create an embeddings index in a Python script: `import txtai` then `embeddings = txtai.Embeddings()`.',
          'Index a list of documents: `embeddings.index(["Correct", "Not what we hoped"])`. `index` builds a new index and replaces any previous one; use `embeddings.upsert()` to add or update entries.',
          'Run a semantic search: `embeddings.search("positive", 1)` returns the closest matches by meaning, not keyword overlap.',
          'Persist the index for reuse: `embeddings.save("index_path")` writes it to disk; reopen it later with `embeddings.load("index_path")` — no re-indexing needed between runs.',
          'For a web API instead of an embedded script, define a minimal `app.yml` with an `embeddings.path` model, then serve it: `CONFIG=app.yml uvicorn "txtai.api:app"` and query it over HTTP with `curl`. The API server needs `pip install "txtai[api]"`.',
        ],
        codeBlock: `import txtai

# Create an embeddings index (defaults to Faiss + local storage)
embeddings = txtai.Embeddings()

# Index text — each string becomes a searchable entry
embeddings.index(["Correct", "Not what we hoped"])

# Semantic search — finds meaning, not just keyword matches
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — index 0 ("Correct") is the closest match

# Persist to disk for reuse across process restarts
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'Does the minimal txtai example need a GPU?', a: 'No. The default embeddings model (`sentence-transformers/all-MiniLM-L6-v2`) and the Faiss ANN backend both run on CPU. A GPU speeds up embedding generation and LLM inference at larger scale but is not required to follow this setup.' },
          { q: 'How do I add retrieval-augmented generation to this setup?', a: 'Create the index with `txtai.Embeddings(content=True)` so the pipeline can read the stored text, then pass it to `txtai.RAG(embeddings, "model-name")` with a prompt `template` containing `{question}` and `{context}`, and call `rag("your question")`.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'Who Should Use txtai?',
        content: '**Use txtai if you want one Python dependency for search, RAG, and agents with zero infrastructure to run — avoid it if you need a horizontally scalable vector store serving many independent applications.**',
        subsections: [
          {
            title: 'Use txtai if',
            list: [
              'You are building a single-node Python application, CLI tool, or desktop app and want vector search without deploying a database service',
              'You want RAG, agents, and multi-model workflows available from the same package instead of combining a vector database with a separate orchestration framework',
              'Your index fits on one machine; how many vectors that is depends on dimension, index settings and available RAM',
              'You are prototyping and want to defer the "which vector database service do we deploy" decision until the project proves out',
            ],
          },
          {
            title: 'Avoid txtai if',
            list: [
              'You need a vector store queried concurrently by many independent services or applications at once — that is a client/server database\'s job, not an embedded one',
              'Your collection needs to shard across multiple machines because it exceeds what a single node can hold in memory or on disk',
              'You want a visual, no-code workflow builder — txtai is a code-first Python library with no drag-and-drop canvas',
              'You need managed-service guarantees (SLA, dedicated ops tooling, access control separate from your application) that only a hosted vector database vendor provides today',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: 'Final verdict: pick txtai when the constraint is "one Python app, one machine, minimal ops." Pick a standalone vector database (Qdrant, Weaviate, Milvus) when the constraint is "many services need to query the same index, at scale, from day one."' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai vs. Chroma, Qdrant, and LlamaIndex',
        content: 'These four solve overlapping but distinct problems: txtai and Chroma both ship a vector store, Qdrant is a dedicated database service, and LlamaIndex is an orchestration framework with a simple default store that is usually paired with an external one.',
        columns: ['Tool', 'Architecture', 'Deployment', 'License', 'Best For'],
        rows: [
          { 'Tool': '[txtai](https://github.com/neuml/txtai)', 'Architecture': 'Embedded vector DB + RAG/agents', 'Deployment': 'In-process, no server', 'License': 'Apache 2.0', 'Best For': 'Single-package Python RAG & agents' },
          { 'Tool': '[Chroma](https://www.trychroma.com)', 'Architecture': 'Vector database', 'Deployment': 'Embedded or server mode', 'License': 'Apache 2.0', 'Best For': 'Simple prototyping vector store' },
          { 'Tool': '[Qdrant](https://qdrant.tech)', 'Architecture': 'Vector database', 'Deployment': 'Server (Docker/cloud)', 'License': 'Apache 2.0', 'Best For': 'Scaled, multi-client production search' },
          { 'Tool': '[LlamaIndex](https://llamaindex.ai)', 'Architecture': 'RAG/orchestration framework', 'Deployment': 'Default in-memory or external store', 'License': 'MIT', 'Best For': 'Data connectors atop any vector DB' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes When Evaluating txtai',
        content: 'These mistakes come from applying assumptions about server-based vector databases to a library with a fundamentally different deployment model.',
        subsections: [
          {
            title: 'Mistake 1: Expecting txtai to scale like a hosted vector database out of the box',
            content: 'An embedded index is bound to the process and machine that opened it. If many application instances must query one shared, growing index, you need a shared setup: run the txtai API server, or use client/server backends such as pgvector for vectors and `content: client` for content. A dedicated vector database service is the other option.',
          },
          {
            title: 'Mistake 2: Treating txtai as "just" a vector database',
            content: 'Evaluating txtai only on ANN search quality misses most of what the package does. Pipelines, workflows, agents, and knowledge graph construction are core modules, not bolt-ons — a fair comparison also weighs those against separately assembling a vector database plus LangChain, LlamaIndex, or a similar framework.',
          },
          {
            title: 'Mistake 3: Assuming NeuML sells a hosted version today',
            content: 'The open-source library carries no license fee. NeuML offers paid consulting around the txtai stack and, per its own documentation, is developing a separate hosted product called txtai.cloud — but that offering is not a shipped, priced product to evaluate.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'Is txtai free to use?', a: 'Yes. txtai is open source under the Apache 2.0 license with no usage cap or license fee for the library itself. NeuML, the company that maintains it, sells paid AI consulting services and is separately developing a hosted product called txtai.cloud, which is not yet launched.' },
          { q: 'Does txtai require running a separate database server?', a: 'No. txtai runs its vector index inside your Python process. By default that is a Faiss index you save to local files; setting `content=True` adds a SQLite store. There is no server process to deploy unless you choose to run the txtai API.' },
          { q: 'What ANN backends does txtai support besides Faiss?', a: 'Faiss is the default. Others include HNSW, Annoy, pgvector, sqlite-vec, Milvus Lite, GGML, NumPy, Torch, RaBitQ, turbovec and zvec, set with the `backend` setting. Several need the `txtai[ann]` extra.' },
          { q: 'How is txtai different from Chroma?', a: 'Both can run embedded. txtai also bundles RAG pipelines, agents and multi-model workflows in the same package, and can be served over a REST or MCP API.' },
          { q: 'How is txtai different from Qdrant?', a: 'Qdrant is a dedicated vector database service designed to run as its own process (via Docker or a managed cloud endpoint) and be queried by many clients at once. txtai runs embedded inside a single application process, trading that concurrency and horizontal scale for zero deployment overhead.' },
          { q: 'Does txtai support retrieval-augmented generation (RAG)?', a: 'Yes. The `RAG` pipeline combines an `Embeddings` index with a local or API-based LLM, retrieves relevant passages and generates an answer, optionally with references to the source text. The context can also come from web and SQL sources.' },
          { q: 'Can txtai use local LLMs instead of a cloud API?', a: 'Yes. txtai loads models through Hugging Face Transformers, llama.cpp (GGUF format), Ollama, or vLLM for fully local inference, or routes to OpenAI, Anthropic Claude, or AWS Bedrock via LiteLLM when an API-based model is preferred — the same `LLM`/`RAG` pipeline interface covers both.' },
          { q: 'Does txtai support AI agents?', a: 'Yes. txtai agents connect embeddings, pipelines and workflows to work through multi-step tasks. They run on smolagents by default, with Pydantic AI as an optional backend, and support `agents.md` and `skill.md`.' },
          { q: 'What license is txtai released under?', a: 'Apache License 2.0, which permits commercial use, modification, and redistribution without a royalty, the same permissive license used by Chroma and Qdrant.' },
          { q: 'Who maintains txtai?', a: 'txtai is developed and maintained by NeuML, a company founded by David Mezzetti. NeuML offers paid AI consulting services around the txtai stack alongside maintaining the open-source library.' },
          { q: 'Can txtai handle large datasets that do not fit on one machine?', a: 'Not in the default embedded mode, where the index lives on one machine. txtai has an API cluster component that splits an index into shards, but that means running API servers. For large shared collections a dedicated vector database is usually the simpler choice.' },
          { q: 'Is txtai a good choice for a first RAG prototype?', a: 'Yes, for a Python developer specifically — the entire stack (index, RAG pipeline, and optionally an LLM) installs with one `pip install txtai` and runs in a single script, with no database container to stand up before writing the first line of application logic.' },
          { q: 'How do you load PDF or Office files into txtai and get citations?', a: 'Install `pip install "txtai[pipeline-data]"`, extract and split the files with the `Textractor` pipeline, and index the chunks with `Embeddings(content=True)`. The vector model is set with `path`, so you choose your own embedding model. The `RAG` pipeline can return the reference of the passage it used.' },
          { q: 'Does txtai support hybrid search and SQL queries?', a: 'Yes. `Embeddings(hybrid=True)` combines a sparse keyword index with the dense vector index. With `content=True` you can also query with SQL, for example `select id, text, score from txtai where similar(\'query\')`, and filter on stored fields.' },
          { q: 'Can txtai work offline, without calling a third-party API?', a: 'Yes, with local models. Embedding and LLM models are downloaded from the Hugging Face Hub on first use, or loaded from a local folder. After that, indexing and search can run on your own machine; text goes to an outside provider only if you configure an API model.' },
          { q: 'Can you use txtai for tests and CI?', a: 'Yes. Build an index inside the test with `Embeddings().index(data)` and skip `save`, so there is no database service to start. Pin the model and cache the download in CI to keep runs repeatable.' },
          { q: 'How do you deploy an application built on txtai?', a: 'Ship it as part of your Python app, or serve it: the REST API runs with `uvicorn "txtai.api:app"`, an MCP server is available, and NeuML publishes CPU and GPU Docker images. The txtai documentation also covers container orchestration and serverless setups.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[neuml/txtai on GitHub](https://github.com/neuml/txtai) — source repository, README and release history, Apache 2.0.',
          '[txtai documentation](https://neuml.github.io/txtai) — configuration reference for embeddings, pipelines, workflows, agents and the API/MCP server.',
          '[txtai example notebooks](https://neuml.github.io/txtai/examples) — more than 70 notebooks on search, RAG, agents and workflows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local Embedding Models for RAG in 2026](/power-local-llm/best-embedding-models-local-rag-2026) — choosing the embedding model txtai indexes with.',
          '[Best RAG Tools for Business Documents](/power-local-llm/best-rag-tools-for-business-documents-2026) — document-chat platforms compared for readers who want a UI instead of a library.',
          '[Local LLM Software Directory](/directory) — the full catalog of local AI tools this article belongs to.',
          '[Best Vector Database 2026: Qdrant vs Pinecone vs Weaviate vs Chroma](/local-llms/best-vector-database) — standalone vector database services for when an embedded index does not fit.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-de.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: 'Python-Entwickler, die eine eingebettete Vektordatenbank mit RAG-Bibliothek prüfen, statt eine separate Vektordatenbank plus ein eigenes Orchestrierungs-Framework zu betreiben',
    primaryTerm: 'txtai',
    title: 'txtai-Rezension: Vektordatenbank ohne separaten Server (Apache 2.0)',
    seoTitle: 'txtai-Rezension: Eingebettete Vektordatenbank, kein Server',
    intro: 'Die meisten RAG-Stacks bestehen aus drei getrennten Bausteinen: einer Vektordatenbank als eigenem Dienst, einer Embedding-Pipeline und einem Framework zur Orchestrierung der LLM-Aufrufe. txtai vereint alle drei in einem Python-Paket, das im selben Prozess läuft — ohne separaten Server.',
    metaDescription: 'txtai ist eine kostenlose Open-Source-Python-Bibliothek (Apache 2.0), die eingebettete Vektordatenbank, RAG-Pipelines und LLM-Workflows in einem Paket vereint — ohne separaten Server.',
    readTime: '12 Min. Lesezeit',
    targetKeywords: [
      'txtai Test',
      'txtai vs Chroma',
      'eingebettete Vektordatenbank Python',
      'txtai Tutorial',
      'txtai vs Qdrant',
      'In-Process Vektordatenbank',
    ],
    leadAnswerBlock: 'txtai ist eine kostenlose, quelloffene (Apache 2.0) Python-Bibliothek, die Vektordatenbank, semantische Suche, RAG-Pipelines und LLM-Workflows in einem Paket vereint — sie läuft eingebettet im eigenen Prozess, wie SQLite, statt einen separaten Datenbankserver zu benötigen.',
    quickAnswerTop: {
      de: {
        question: 'Braucht txtai einen separaten Datenbankserver?',
        answer: 'Nein. txtai führt den Vektorindex im eigenen Python-Prozess aus, so wie SQLite in eine Anwendung eingebettet ist. Standardmäßig ist das ein Faiss-Index im Programm, den `embeddings.save()` auf die Festplatte schreibt. Ein SQLite-Inhaltsspeicher kommt mit `content=True` hinzu.',
        bullets: [
          'pip install txtai — ein Paket, kein Docker und kein Serverprozess',
          'Standard-ANN-Backend: Faiss; Alternativen sind u. a. HNSW, Annoy, pgvector und Milvus Lite',
          'Inhaltsspeicher ist optional: `content=True` legt Texte standardmäßig in SQLite ab',
          'Apache-2.0-Lizenz, gepflegt von NeuML (Gründer David Mezzetti)',
          `${starsFor('de')('txtai')} GitHub-Stars`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: 'tldr' },
      { label: 'Was ist txtai?', anchor: 'what-is-txtai' },
      { label: 'Wie funktioniert die eingebettete Architektur?', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai vs. eigenständige Vektordatenbank', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'Unterstützt txtai RAG und Agenten?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'Welche LLMs funktionieren mit txtai?', anchor: 'which-llms-work-with-txtai' },
      { label: 'Wie richtet man txtai ein?', anchor: 'how-do-you-set-up-txtai' },
      { label: 'Für wen eignet sich txtai?', anchor: 'who-should-use-txtai' },
      { label: 'txtai vs. Alternativen', anchor: 'txtai-vs-alternatives' },
      { label: 'Häufige Fehler', anchor: 'common-mistakes' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung — txtai im Jahr 2026',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai ist eine kostenlose, quelloffene (Apache 2.0) Python-Bibliothek, die Vektordatenbank, semantische Suche, RAG-Pipelines und LLM-Orchestrierung in einem eingebetteten Paket ohne separaten Serverprozess vereint.' },
          { type: 'plain-terms', text: 'Statt Chroma oder Qdrant als Hintergrunddienst zu betreiben und ein separates Framework darüberzulegen, installiert man txtai per pip und erhält Vektorspeicher, Suche und RAG-Logik direkt im eigenen Python-Programm — so wie SQLite in einer App steckt, statt als eigener Datenbankserver zu laufen.' },
        ],
        items: [
          'Apache-2.0-Lizenz, kostenlos und quelloffen, keine separate Bezahlstufe für die Bibliothek selbst',
          'Standardmäßig eingebettet: Faiss-Vektorindex im eigenen Prozess, optional SQLite-Inhaltsspeicher, gesichert als lokale Dateien',
          'Ein Paket deckt Vektorsuche, RAG, Agenten und Multi-Modell-Workflows ab — nicht nur Vektorspeicherung',
          'Basiert auf Hugging Face Transformers, Sentence Transformers und FastAPI; benötigt Python 3.11+',
          'Unterstützt sowohl lokale LLMs (Hugging Face, llama.cpp, Ollama, vLLM) als auch API-Modelle (OpenAI, Claude, AWS Bedrock via LiteLLM)',
          'Gepflegt von NeuML (Gründer David Mezzetti); ein gehostetes Angebot namens txtai.cloud ist noch im Aufbau',
        ],
        callouts: [
          { type: 'note', text: 'txtai tauscht die horizontale Skalierbarkeit eines dedizierten Vektordatenbank-Dienstes gegen null Deployment-Aufwand. Das lohnt sich für Single-Node-Anwendungen und Prototypen — nicht für Datensätze, die über mehrere Maschinen verteilt werden müssen.' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'Was ist txtai?',
        content: 'txtai ist ein quelloffenes Python-Framework (Apache-2.0-Lizenz, github.com/neuml/txtai) für semantische Suche, LLM-Orchestrierung und Sprachmodell-Workflows, entwickelt und gepflegt von NeuML. Kernkomponente ist eine Embeddings-Datenbank — laut eigener Dokumentation eine Vereinigung aus Vektorindizes (dicht und dünn besetzt), Graphnetzwerken und relationalen Datenbanken in einem Objekt.',
        items: [
          'Vektorsuche: dichte und dünn besetzte Embeddings, SQL-Filterung, Themenmodellierung, Graphanalyse und multimodale Indizierung (Text, Dokumente, Audio, Bilder, Video) in einem Index',
          'Pipelines: vorgefertigte Wrapper um Sprachmodelle für Frage-Antwort, Zusammenfassung, Übersetzung, Transkription und Textklassifizierung',
          'Workflows: mehrere Pipelines zu einem einzigen Verarbeitungsjob verketten, vom einfachen Zweischritt-Skript bis zum Multi-Modell-Batchprozess',
          'Agenten: autonome Agenten, die Embeddings, Pipelines und Workflows kombinieren; standardmäßig auf smolagents, optional mit Pydantic AI',
          'APIs und Bindings: ein REST-/FastAPI-Dienst plus ein Model-Context-Protocol-Server (MCP), mit Client-Bindings für JavaScript, Java, Rust und Go',
          'Über 70 Beispiel-Notebooks, die das Framework von Anfang bis Ende abdecken, gepflegt zusammen mit der Kernbibliothek',
        ],
        note: 'NeuML bietet zudem bezahlte KI-Beratung rund um den txtai-Stack an und entwickelt ein separates gehostetes Produkt namens txtai.cloud, das noch nicht gestartet ist. Die Open-Source-Bibliothek selbst hat keine Lizenzgebühr und keine Nutzungsgrenze. Neueste Version: v9.15.0, veröffentlicht am 23. November 2026. Letzte Aktualisierung des Repositorys: 12. Dezember 2026.',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'Wie funktioniert die eingebettete Architektur von txtai?',
        content: '**Das `Embeddings`-Objekt von txtai hält den Vektorindex direkt im eigenen Python-Prozess und speichert ihn in lokalen Dateien, statt mit einem separaten Datenbankdienst zu kommunizieren.** Standardmäßig nutzt der Index Faiss. Der Inhaltsspeicher ist aus, bis man `content=True` setzt; dann kommt eine lokale SQLite-Datenbank hinzu. Das ist dasselbe Einbettungsprinzip wie bei SQLite, anders als bei einer Client-Server-Datenbank wie PostgreSQL.',
        items: [
          'ANN-Backend (`backend`-Konfiguration): standardmäßig Faiss; HNSW, Annoy und pgvector sind austauschbare Alternativen, ohne den restlichen Code zu ändern',
          'Inhaltsspeicher (`content`-Konfiguration): standardmäßig SQLite, wenn aktiviert; unterstützt DuckDB oder eine Client-Server-Datenbank über eine Connection-URL für Teams, die eine einzelne Datei überwachsen',
          'Objektspeicher: optionale Binärspeicherung für Bilder oder beliebige gepickelte Objekte, aufgesetzt auf demselben Embeddings-Index',
          'Persistenz: `embeddings.save(path)` schreibt Index und Datenbank als portables Verzeichnis auf die Festplatte; `embeddings.load(path)` öffnet es in einem neuen Prozess wieder — ohne Import-/Export-Schritt',
          'Kein Serverprozess zu starten, überwachen oder patchen — der Index lebt und stirbt mit dem eigenen Anwendungsprozess, genau wie ein In-Memory- oder dateibasierter Cache',
        ],
        note: 'Das ist die tragende Design-Entscheidung hinter allem anderen in dieser Rezension: txtai ist kein schlanker Client für eine anderswo laufende Datenbank. Die Datenbank ist die Bibliothek selbst.',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'Wie unterscheidet sich txtai von einer eigenständigen Vektordatenbank?',
        content: '**Qdrant, Weaviate und Milvus laufen normalerweise als eigener Dienst — ein Container oder Managed-Endpoint, mit dem sich die Anwendung über das Netzwerk verbindet.** txtai läuft stattdessen im aufrufenden Prozess, ähnlich wie SQLite sich von PostgreSQL unterscheidet: kein Connection-String, kein separater Prozess am Leben zu halten, kein Netzwerk-Hop zwischen Code und Index.',
        subsections: [
          {
            title: 'Was man durch die eingebettete Datenbank gewinnt',
            content: 'Keine Infrastruktur zu provisionieren — kein Docker-Container, kein Managed-Cloud-Endpoint, kein Connection-Pooling. Deployment bedeutet, ein Verzeichnis zu kopieren. Für Single-Node-Anwendungen, CLI-Tools, Desktop-Apps oder Prototypen entfällt damit eine ganze operative Fläche (Uptime, Auth, Netzwerklatenz), die eine eigenständige Vektordatenbank selbst im Kleinen mitbringt.',
          },
          {
            title: 'Was man dafür aufgibt',
            content: 'Ein eigenständiger Vektordatenbank-Dienst lässt sich von vielen unabhängigen Prozessen gleichzeitig abfragen, horizontal über mehrere Maschinen skalieren und mit dediziertem Ops-Tooling (Backups, Replikate, Zugriffskontrolle) getrennt vom Lebenszyklus einer einzelnen Anwendung verwalten. Ein eingebetteter Index ist an den Prozess gebunden, der ihn geöffnet hat — gleichzeitige Schreibzugriffe aus mehreren Prozessen sind nicht der Standardfall, und sehr große Sammlungen, die über mehrere Knoten verteilt werden müssen, wachsen einem Single-File-Index über den Kopf.',
          },
        ],
        callouts: [
          { type: 'note', text: 'Auch Chroma bietet einen eingebetteten Modus. txtai ist ebenfalls standardmäßig eingebettet, andere Prozesse erreichen es aber über die REST- oder MCP-API, die man dann als Dienst betreibt.' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'Unterstützt txtai RAG und KI-Agenten?',
        content: 'Ja — Retrieval-Augmented Generation und autonome Agenten sind zentrale, vollwertige Anwendungsfälle in txtai, keine nachträglich angeflanschten Zusatzfunktionen.',
        items: [
          'RAG: Die `RAG`-Pipeline verbindet einen `Embeddings`-Index mit einem LLM, ruft relevante Textpassagen ab und generiert eine Antwort; auf Wunsch liefert sie Verweise auf den Quelltext mit. Der Kontext kann auch aus Web- und SQL-Quellen stammen',
          'Agenten: Sie verbinden Embeddings, Pipelines, Workflows und andere Agenten für mehrstufige Aufgaben; standardmäßig auf smolagents (Pydantic AI optional), mit Unterstützung für `agents.md` und `skill.md`. Installation: `pip install "txtai[agent]"`',
          'Workflows: Pipelines lassen sich zu linearen oder verzweigten Jobs verketten — zum Beispiel Text extrahieren, in Abschnitte teilen, einbetten, dann jeden Abschnitt zusammenfassen — ohne Klebe-Code von Hand zu schreiben',
          'Wissensgraphen: LLM-gestützte Entitätsextraktion kann einen semantischen Graphen über einem Embeddings-Index aufbauen und so Beziehungsanalyse zur reinen Ähnlichkeitssuche hinzufügen',
        ],
        note: 'RAG ist in txtai eine Pipeline unter mehreren. Wer nur „meine Dokumente durchsuchen und ein LLM dazu befragen" braucht, bekommt mit txtai eine größere Lernfläche als mit einem dedizierten Dokumenten-Chat-Tool — dasselbe Paket deckt aber auch Agenten und Multi-Modell-Workflows ab, falls das Projekt darüber hinauswächst.',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'Welche LLMs lassen sich mit txtai nutzen?',
        content: '**txtai unterstützt lokale und API-basierte Modelle über dieselben `LLM`- und `RAG`-Pipeline-Schnittstellen — der Wechsel zwischen beiden ist eine Konfigurationsänderung, kein Code-Umbau.**',
        rows: [
          { 'Pfad': 'Hugging Face Transformers', 'Typ': 'Lokal', 'Hinweis': 'Jedes Causal-LM aus dem Hugging Face Hub oder lokalem Pfad' },
          { 'Pfad': 'llama.cpp', 'Typ': 'Lokal', 'Hinweis': 'Quantisierte GGUF-Modelle, CPU oder GPU' },
          { 'Pfad': 'Ollama', 'Typ': 'Lokal', 'Hinweis': 'Über LiteLLM (`ollama/model`) oder die OpenAI-kompatible API' },
          { 'Pfad': 'vLLM', 'Typ': 'Lokal / selbst gehostet', 'Hinweis': 'Über die OpenAI-kompatible API' },
          { 'Pfad': 'LiteLLM', 'Typ': 'API', 'Hinweis': 'Leitet zu OpenAI, Anthropic Claude, AWS Bedrock u.a. weiter' },
        ],
        columns: ['Pfad', 'Typ', 'Hinweis'],
        note: 'Das txtai-RAG-Quickstart-Beispiel lädt ein Hugging-Face-Modell per Pfadangabe (etwa `Qwen/Qwen3-0.6B`) direkt in die `RAG`-Pipeline neben dem Embeddings-Index — ein separater LLM-Server ist nicht erforderlich, außer man betreibt aus Durchsatzgründen bewusst einen.',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: 'Wie richtet man txtai ein?',
        content: 'Ein funktionierender semantischer Suchindex braucht ein `pip install` und wenige Zeilen Python — kein Container muss vorher konfiguriert werden.',
        numberedItems: [
          'Python 3.11 oder neuer installieren, dann das Paket installieren: `pip install txtai`. Für Dokumentenextraktion (PDF, DOCX, HTML) bei RAG: `pip install "txtai[pipeline-data]"`.',
          'Einen Embeddings-Index in einem Python-Skript anlegen: `import txtai`, dann `embeddings = txtai.Embeddings()`.',
          'Eine Liste von Dokumenten indizieren: `embeddings.index(["Correct", "Not what we hoped"])`. `index` baut den Index neu auf und ersetzt den bisherigen; zum Ergänzen oder Ändern dient `embeddings.upsert()`.',
          'Eine semantische Suche ausführen: `embeddings.search("positive", 1)` liefert die inhaltlich nächsten Treffer, nicht die mit den meisten übereinstimmenden Schlüsselwörtern.',
          'Den Index für die Wiederverwendung speichern: `embeddings.save("index_path")` schreibt ihn auf die Festplatte; später mit `embeddings.load("index_path")` wieder öffnen — kein erneutes Indizieren zwischen Läufen nötig.',
          'Für eine Web-API statt eines eingebetteten Skripts: eine minimale `app.yml` mit einem `embeddings.path`-Modell definieren, dann bereitstellen: `CONFIG=app.yml uvicorn "txtai.api:app"` und per `curl` über HTTP abfragen. Für den API-Server ist `pip install "txtai[api]"` nötig.',
        ],
        codeBlock: `import txtai

# Embeddings-Index anlegen (standardmäßig Faiss + lokale Speicherung)
embeddings = txtai.Embeddings()

# Text indizieren — jeder String wird ein durchsuchbarer Eintrag
embeddings.index(["Correct", "Not what we hoped"])

# Semantische Suche — findet Bedeutung, nicht nur Schlüsselwort-Treffer
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — Index 0 ("Correct") ist der nächste Treffer

# Auf Festplatte speichern für Wiederverwendung nach Prozess-Neustart
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'Braucht das minimale txtai-Beispiel eine GPU?', a: 'Nein. Das Standard-Embeddings-Modell (`sentence-transformers/all-MiniLM-L6-v2`) und das Faiss-ANN-Backend laufen beide auf der CPU. Eine GPU beschleunigt Embedding-Generierung und LLM-Inferenz bei größerem Umfang, ist für dieses Setup aber nicht erforderlich.' },
          { q: 'Wie fügt man diesem Setup Retrieval-Augmented Generation hinzu?', a: 'Den Index mit `txtai.Embeddings(content=True)` anlegen, damit die Pipeline die gespeicherten Texte lesen kann. Dann `txtai.RAG(embeddings, "model-name")` mit einem Prompt-`template` aus `{question}` und `{context}` erstellen und `rag("Ihre Frage")` aufrufen.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'Für wen eignet sich txtai?',
        content: '**txtai nutzen, wenn eine einzige Python-Abhängigkeit für Suche, RAG und Agenten ohne Infrastruktur-Aufwand gewünscht ist — meiden, wenn ein horizontal skalierbarer Vektorspeicher für viele unabhängige Anwendungen benötigt wird.**',
        subsections: [
          {
            title: 'txtai nutzen, wenn',
            list: [
              'Eine Single-Node-Python-Anwendung, ein CLI-Tool oder eine Desktop-App entsteht und Vektorsuche ohne Datenbank-Deployment gewünscht ist',
              'RAG, Agenten und Multi-Modell-Workflows aus einem Paket kommen sollen, statt eine Vektordatenbank mit einem separaten Orchestrierungs-Framework zu kombinieren',
              'Der Index passt auf eine Maschine; wie viele Vektoren das sind, hängt von Dimension, Indexeinstellungen und verfügbarem RAM ab',
              'Prototyping im Vordergrund steht und die Entscheidung „welcher Vektordatenbank-Dienst" bis zum Projekterfolg aufgeschoben werden soll',
            ],
          },
          {
            title: 'txtai meiden, wenn',
            list: [
              'Ein Vektorspeicher benötigt wird, der von vielen unabhängigen Diensten oder Anwendungen gleichzeitig abgefragt wird — das ist die Aufgabe einer Client-Server-Datenbank, nicht einer eingebetteten',
              'Die Sammlung über mehrere Maschinen verteilt werden muss, weil sie den Arbeitsspeicher oder Festplattenplatz eines einzelnen Knotens übersteigt',
              'Ein visueller No-Code-Workflow-Builder gewünscht ist — txtai ist eine code-first Python-Bibliothek ohne Drag-and-drop-Oberfläche',
              'Managed-Service-Garantien (SLA, dediziertes Ops-Tooling, Zugriffskontrolle getrennt von der eigenen Anwendung) nötig sind, die heute nur ein gehosteter Vektordatenbank-Anbieter liefert',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: 'Fazit: txtai wählen, wenn die Randbedingung „eine Python-Anwendung, eine Maschine, minimaler Betriebsaufwand" lautet. Eine eigenständige Vektordatenbank (Qdrant, Weaviate, Milvus) wählen, wenn viele Dienste von Anfang an denselben Index im großen Maßstab abfragen müssen.' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai vs. Chroma, Qdrant und LlamaIndex',
        content: 'Diese vier lösen überlappende, aber unterschiedliche Probleme: txtai und Chroma bringen beide einen Vektorspeicher mit, Qdrant ist ein dedizierter Datenbankdienst, und LlamaIndex ist ein Orchestrierungs-Framework mit einfachem Standardspeicher, das meist mit einem externen kombiniert wird.',
        columns: ['Tool', 'Architektur', 'Deployment', 'Lizenz', 'Am besten für'],
        rows: [
          { 'Tool': '[txtai](https://github.com/neuml/txtai)', 'Architektur': 'Eingebettete Vektor-DB + RAG/Agenten', 'Deployment': 'In-Process, kein Server', 'Lizenz': 'Apache 2.0', 'Am besten für': 'Ein Python-Paket für RAG & Agenten' },
          { 'Tool': '[Chroma](https://www.trychroma.com)', 'Architektur': 'Vektordatenbank', 'Deployment': 'Eingebettet oder Server-Modus', 'Lizenz': 'Apache 2.0', 'Am besten für': 'Einfacher Prototyp-Vektorspeicher' },
          { 'Tool': '[Qdrant](https://qdrant.tech)', 'Architektur': 'Vektordatenbank', 'Deployment': 'Server (Docker/Cloud)', 'Lizenz': 'Apache 2.0', 'Am besten für': 'Skalierte Produktionssuche für viele Clients' },
          { 'Tool': '[LlamaIndex](https://llamaindex.ai)', 'Architektur': 'RAG-/Orchestrierungs-Framework', 'Deployment': 'Standardspeicher im RAM oder extern', 'Lizenz': 'MIT', 'Am besten für': 'Datenanbindung auf jeder Vektor-DB' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei der Bewertung von txtai',
        content: 'Diese Fehler entstehen, wenn Annahmen über serverbasierte Vektordatenbanken auf eine Bibliothek mit grundlegend anderem Deployment-Modell übertragen werden.',
        subsections: [
          {
            title: 'Fehler 1: Erwarten, dass txtai von Haus aus wie eine gehostete Vektordatenbank skaliert',
            content: 'Ein eingebetteter Index ist an den Prozess und die Maschine gebunden, die ihn geöffnet haben. Sollen viele Anwendungsinstanzen denselben wachsenden Index abfragen, braucht es ein geteiltes Setup: den txtai-API-Server oder Client-Server-Backends wie pgvector für Vektoren und `content: client` für Inhalte. Die Alternative ist ein dedizierter Vektordatenbank-Dienst.',
          },
          {
            title: 'Fehler 2: txtai „nur" als Vektordatenbank behandeln',
            content: 'Wer txtai allein anhand der ANN-Suchqualität bewertet, übersieht den größten Teil des Pakets. Pipelines, Workflows, Agenten und Wissensgraph-Aufbau sind Kernmodule, keine Zusatzfunktionen — ein fairer Vergleich stellt sie auch dem separaten Zusammenstellen einer Vektordatenbank plus LangChain, LlamaIndex oder einem ähnlichen Framework gegenüber.',
          },
          {
            title: 'Fehler 3: Annehmen, NeuML verkaufe bereits eine gehostete Version',
            content: 'Die Open-Source-Bibliothek verlangt keine Lizenzgebühr. NeuML bietet bezahlte Beratung rund um den txtai-Stack an und entwickelt laut eigener Dokumentation ein separates gehostetes Produkt namens txtai.cloud — das ist aber noch kein fertiges, bepreistes Produkt zur Bewertung.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          { q: 'Ist txtai kostenlos nutzbar?', a: 'Ja. txtai ist quelloffen unter der Apache-2.0-Lizenz, ohne Nutzungsgrenze oder Lizenzgebühr für die Bibliothek selbst. NeuML, das Unternehmen dahinter, verkauft bezahlte KI-Beratung und entwickelt separat ein gehostetes Produkt namens txtai.cloud, das noch nicht gestartet ist.' },
          { q: 'Braucht txtai einen separaten Datenbankserver?', a: 'Nein. txtai führt den Vektorindex im eigenen Python-Prozess aus. Standardmäßig ist das ein Faiss-Index, den man in lokale Dateien speichert; `content=True` ergänzt einen SQLite-Speicher. Ein Serverprozess ist nur nötig, wenn man die txtai-API betreiben will.' },
          { q: 'Welche ANN-Backends unterstützt txtai außer Faiss?', a: 'Faiss ist der Standard. Weitere sind u. a. HNSW, Annoy, pgvector, sqlite-vec, Milvus Lite, GGML, NumPy, Torch, RaBitQ, turbovec und zvec, wählbar über `backend`. Einige benötigen das Extra `txtai[ann]`.' },
          { q: 'Wie unterscheidet sich txtai von Chroma?', a: 'Beide lassen sich eingebettet betreiben. txtai bündelt zusätzlich RAG-Pipelines, Agenten und Multi-Modell-Workflows im selben Paket und kann über eine REST- oder MCP-API bereitgestellt werden.' },
          { q: 'Wie unterscheidet sich txtai von Qdrant?', a: 'Qdrant ist ein dedizierter Vektordatenbank-Dienst, der als eigener Prozess (über Docker oder einen Managed-Cloud-Endpoint) läuft und von vielen Clients gleichzeitig abgefragt wird. txtai läuft eingebettet in einem einzigen Anwendungsprozess und tauscht diese Nebenläufigkeit und horizontale Skalierung gegen null Deployment-Aufwand.' },
          { q: 'Unterstützt txtai Retrieval-Augmented Generation (RAG)?', a: 'Ja. Die `RAG`-Pipeline kombiniert einen `Embeddings`-Index mit einem lokalen oder API-basierten LLM, ruft relevante Passagen ab und generiert eine Antwort, optional mit Verweisen auf den Quelltext. Der Kontext kann auch aus Web- und SQL-Quellen kommen.' },
          { q: 'Kann txtai lokale LLMs statt einer Cloud-API nutzen?', a: 'Ja. txtai lädt Modelle über Hugging Face Transformers, llama.cpp (GGUF-Format), Ollama oder vLLM für vollständig lokale Inferenz, oder leitet über LiteLLM an OpenAI, Anthropic Claude oder AWS Bedrock weiter, wenn ein API-Modell bevorzugt wird — dieselbe `LLM`-/`RAG`-Pipeline-Schnittstelle deckt beides ab.' },
          { q: 'Unterstützt txtai KI-Agenten?', a: 'Ja. txtai-Agenten verbinden Embeddings, Pipelines und Workflows für mehrstufige Aufgaben. Sie laufen standardmäßig auf smolagents, optional mit Pydantic AI, und unterstützen `agents.md` und `skill.md`.' },
          { q: 'Unter welcher Lizenz steht txtai?', a: 'Apache License 2.0, die kommerzielle Nutzung, Veränderung und Weitergabe ohne Lizenzgebühr erlaubt — dieselbe permissive Lizenz, die auch Chroma und Qdrant verwenden.' },
          { q: 'Wer pflegt txtai?', a: 'txtai wird von NeuML entwickelt und gepflegt, einem Unternehmen, das von David Mezzetti gegründet wurde. NeuML bietet neben der Pflege der Open-Source-Bibliothek bezahlte KI-Beratung rund um den txtai-Stack an.' },
          { q: 'Kann txtai große Datensätze verarbeiten, die nicht auf eine Maschine passen?', a: 'Nicht im eingebetteten Standardmodus, in dem der Index auf einer Maschine liegt. txtai hat eine API-Cluster-Komponente, die einen Index in Shards aufteilt, dafür müssen aber API-Server laufen. Für große gemeinsame Sammlungen ist eine dedizierte Vektordatenbank meist einfacher.' },
          { q: 'Ist txtai eine gute Wahl für einen ersten RAG-Prototyp?', a: 'Ja, speziell für Python-Entwickler — der gesamte Stack (Index, RAG-Pipeline und optional ein LLM) installiert sich mit einem `pip install txtai` und läuft in einem einzigen Skript, ohne dass vor der ersten Zeile Anwendungslogik ein Datenbank-Container aufgesetzt werden muss.' },
          { q: 'Ist txtai für den deutschen Mittelstand als Self-Hosting-Lösung geeignet?', a: 'Für ein Python-Team, das ohnehin selbst hostet, kann es passen: Index und Dokumente liegen als lokale Dateien auf dem eigenen System, und Inhalte gehen nur dann an externe Anbieter, wenn eine externe API konfiguriert ist (Modelle werden beim ersten Start von Hugging Face geladen). Das kann die datenschutzrechtliche Bewertung vereinfachen. Für Teams ohne Python-Kenntnisse ist ein Tool mit grafischer Oberfläche meist praktikabler. Dies ist keine Rechtsberatung; lassen Sie den konkreten Fall von einem Datenschutzbeauftragten oder einer Kanzlei prüfen.' },
          { q: 'Wie lädt man PDF- oder Office-Dateien in txtai und erhält Quellenangaben?', a: '`pip install "txtai[pipeline-data]"` installieren, Dateien mit der `Textractor`-Pipeline auslesen und aufteilen und die Abschnitte mit `Embeddings(content=True)` indizieren. Das Embedding-Modell legt man über `path` selbst fest. Die `RAG`-Pipeline kann die Referenz der genutzten Passage zurückgeben.' },
          { q: 'Unterstützt txtai hybride Suche und SQL-Abfragen?', a: 'Ja. `Embeddings(hybrid=True)` kombiniert einen Stichwortindex (sparse) mit dem dichten Vektorindex. Mit `content=True` sind auch SQL-Abfragen möglich, etwa `select id, text, score from txtai where similar(\'query\')`, samt Filtern auf gespeicherte Felder.' },
          { q: 'Läuft txtai offline, ohne API eines Drittanbieters?', a: 'Ja, mit lokalen Modellen. Embedding- und LLM-Modelle werden beim ersten Gebrauch vom Hugging Face Hub geladen oder aus einem lokalen Ordner gelesen. Danach können Indizierung und Suche auf dem eigenen Rechner laufen; Text geht nur an externe Anbieter, wenn man ein API-Modell einstellt.' },
          { q: 'Eignet sich txtai für Tests und CI?', a: 'Ja. Im Test mit `Embeddings().index(data)` einen Index bauen und auf `save` verzichten, so muss kein Datenbankdienst starten. Modellversion festlegen und den Download im CI zwischenspeichern, damit Läufe wiederholbar bleiben.' },
          { q: 'Wie stellt man eine Anwendung mit txtai bereit?', a: 'Entweder als Teil der Python-App ausliefern oder als Dienst: Die REST-API läuft mit `uvicorn "txtai.api:app"`, ein MCP-Server steht zur Verfügung, und NeuML veröffentlicht Docker-Images für CPU und GPU. Die Dokumentation behandelt auch Container-Orchestrierung und Serverless.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[neuml/txtai auf GitHub](https://github.com/neuml/txtai) — Quell-Repository, README und Release-Historie, Apache 2.0.',
          '[txtai-Dokumentation](https://neuml.github.io/txtai) — Konfigurationsreferenz für Embeddings, Pipelines, Workflows, Agenten und API-/MCP-Server.',
          '[txtai-Beispiel-Notebooks](https://neuml.github.io/txtai/examples) — über 70 Notebooks zu Suche, RAG, Agenten und Workflows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste lokale Embedding-Modelle für RAG 2026](/de/power-local-llm/best-embedding-models-local-rag-2026) — das Embedding-Modell wählen, mit dem txtai indiziert.',
          '[Beste RAG-Tools für Geschäftsdokumente](/de/power-local-llm/best-rag-tools-for-business-documents-2026) — Dokumenten-Chat-Plattformen für Leser, die eine Oberfläche statt einer Bibliothek wollen.',
          '[Local-LLM-Software-Verzeichnis](/de/directory) — der vollständige Katalog lokaler KI-Tools, zu dem dieser Artikel gehört.',
          '[Beste Vektordatenbank 2026: Qdrant vs Pinecone vs Weaviate vs Chroma](/de/local-llms/best-vector-database) — eigenständige Vektordatenbank-Dienste, falls ein eingebetteter Index nicht ausreicht.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-fr.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: 'Développeurs Python évaluant une base vectorielle embarquée et une bibliothèque RAG plutôt que d\'exploiter une base vectorielle séparée avec un framework d\'orchestration à part',
    primaryTerm: 'txtai',
    title: 'txtai: la base vectorielle embarquée, sans serveur à déployer (guide)',
    seoTitle: 'txtai: base vectorielle embarquée, sans serveur',
    intro: 'La plupart des architectures RAG assemblent trois briques distinctes : une base vectorielle exécutée comme service, un pipeline d\'embeddings et un framework pour orchestrer les appels au LLM. txtai réunit les trois dans un seul paquet Python qui s\'exécute dans le même processus, sans serveur à déployer.',
    metaDescription: 'txtai est une bibliothèque Python open source (Apache 2.0) qui combine base vectorielle embarquée, pipelines RAG et workflows LLM en un seul paquet, sans serveur séparé.',
    readTime: '12 min de lecture',
    targetKeywords: [
      'txtai avis',
      'txtai vs chroma',
      'base vectorielle embarquée python',
      'txtai tutoriel',
      'txtai vs qdrant',
      'base vectorielle in-process',
    ],
    leadAnswerBlock: 'txtai est une bibliothèque Python gratuite et open source (Apache 2.0) qui combine base vectorielle, recherche sémantique, pipelines RAG et workflows LLM en un seul paquet — elle s\'exécute directement dans le processus de l\'application, comme SQLite, sans nécessiter de serveur de base de données séparé.',
    quickAnswerTop: {
      fr: {
        question: 'txtai nécessite-t-il un serveur de base de données séparé ?',
        answer: 'Non. txtai exécute son index vectoriel dans votre processus Python, comme SQLite s’intègre à une application. Par défaut, c’est un index Faiss tenu par votre programme et écrit sur disque avec `embeddings.save()`. Un stockage de contenu SQLite s’ajoute avec `content=True`.',
        bullets: [
          'pip install txtai — un seul paquet, ni Docker ni processus serveur',
          'Backend ANN par défaut : Faiss ; autres choix, dont HNSW, Annoy, pgvector et Milvus Lite',
          'Stockage du contenu optionnel : `content=True` enregistre le texte dans SQLite par défaut',
          'Licence Apache 2.0, maintenu par NeuML (créateur David Mezzetti)',
          `${starsFor('fr')('txtai')} étoiles GitHub`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'En bref', anchor: 'tldr' },
      { label: 'Qu\'est-ce que txtai ?', anchor: 'what-is-txtai' },
      { label: 'Comment fonctionne l\'architecture embarquée ?', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai face à une base vectorielle autonome', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'txtai prend-il en charge RAG et les agents ?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'Quels LLM fonctionnent avec txtai ?', anchor: 'which-llms-work-with-txtai' },
      { label: 'Comment installer txtai ?', anchor: 'how-do-you-set-up-txtai' },
      { label: 'Pour qui txtai est-il fait ?', anchor: 'who-should-use-txtai' },
      { label: 'txtai face aux alternatives', anchor: 'txtai-vs-alternatives' },
      { label: 'Erreurs fréquentes', anchor: 'common-mistakes' },
      { label: 'Questions fréquentes', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'En bref — txtai en 2026',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai est une bibliothèque Python gratuite et open source (Apache 2.0) qui réunit base vectorielle, recherche sémantique, pipelines RAG et orchestration LLM dans un seul paquet embarqué, sans serveur séparé.' },
          { type: 'plain-terms', text: 'Plutôt que de faire tourner Chroma ou Qdrant comme service en arrière-plan et d\'y ajouter un framework séparé, on installe txtai via pip et on obtient le stockage vectoriel, la recherche et la logique RAG directement dans son propre programme Python — comme SQLite qui vit dans une application au lieu de tourner comme son propre serveur de base de données.' },
        ],
        items: [
          'Licence Apache 2.0, gratuite et open source, aucun palier payant séparé pour la bibliothèque elle-même',
          'Embarqué par défaut : index Faiss dans votre processus, stockage SQLite optionnel, enregistrés en fichiers locaux',
          'Un seul paquet couvre recherche vectorielle, RAG, agents et workflows multi-modèles — pas seulement le stockage vectoriel',
          'Construit sur Hugging Face Transformers, Sentence Transformers et FastAPI ; nécessite Python 3.11+',
          'Prend en charge les LLM locaux (Hugging Face, llama.cpp, Ollama, vLLM) et les modèles par API (OpenAI, Claude, AWS Bedrock via LiteLLM)',
          'Maintenu par NeuML (créateur David Mezzetti) ; une offre hébergée txtai.cloud est encore en construction',
        ],
        callouts: [
          { type: 'note', text: 'txtai échange la scalabilité horizontale d\'un service de base vectorielle dédié contre une charge de déploiement nulle. Ce compromis convient aux applications mono-nœud et aux prototypes — pas aux jeux de données à répartir sur plusieurs machines.' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'Qu\'est-ce que txtai ?',
        content: 'txtai est un framework Python open source (licence Apache 2.0, github.com/neuml/txtai) pour la recherche sémantique, l\'orchestration de LLM et les workflows de modèles de langage, développé et maintenu par NeuML. Son composant central est une base d\'embeddings — décrite par sa propre documentation comme une union d\'index vectoriels (denses et épars), de réseaux de graphes et de bases de données relationnelles en un seul objet.',
        items: [
          'Recherche vectorielle : embeddings denses et épars, filtrage SQL, modélisation de sujets, analyse de graphes et indexation multimodale (texte, documents, audio, images, vidéo) dans un seul index',
          'Pipelines : wrappers prêts à l\'emploi autour de modèles de langage pour la question-réponse, le résumé, la traduction, la transcription et l\'étiquetage de texte',
          'Workflows : enchaîner plusieurs pipelines en un seul job de traitement, d\'un script simple en deux étapes à un traitement par lots multi-modèles',
          'Agents : agents autonomes combinant embeddings, pipelines et workflows ; fondés sur smolagents par défaut, avec Pydantic AI en option',
          'API et bindings : un service REST/FastAPI plus un serveur Model Context Protocol (MCP), avec des bindings clients pour JavaScript, Java, Rust et Go',
          'Plus de 70 notebooks d\'exemple couvrant le framework de bout en bout, maintenus aux côtés de la bibliothèque principale',
        ],
        note: 'NeuML propose aussi des services de conseil en IA payants autour de txtai et développe un produit hébergé séparé, txtai.cloud, pas encore lancé. La bibliothèque open source elle-même ne comporte ni frais de licence ni plafond d\'usage. Version la plus récente : v9.15.0, publiée le 23 novembre 2026. Dernière mise à jour du dépôt : 12 décembre 2026.',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'Comment fonctionne l\'architecture embarquée de txtai ?',
        content: '**L’objet `Embeddings` de txtai tient l’index vectoriel directement dans votre processus Python et l’enregistre dans des fichiers locaux, au lieu de dialoguer avec un service de base de données séparé.** Par défaut, l’index utilise Faiss. Le stockage du contenu reste désactivé tant que vous n’avez pas défini `content=True`, qui ajoute une base SQLite locale. C’est le même principe d’intégration que SQLite, à la différence d’une base client/serveur comme PostgreSQL.',
        items: [
          'Backend ANN (configuration `backend`) : Faiss par défaut ; HNSW, Annoy et pgvector sont pris en charge comme alternatives interchangeables sans modifier le reste du code',
          'Stockage de contenu (configuration `content`) : SQLite par défaut si activé ; prend en charge DuckDB ou une base de données client/serveur via une URL de connexion pour les équipes qui dépassent un simple fichier',
          'Stockage d\'objets : stockage binaire optionnel pour des images ou des objets picklés arbitraires, superposé au même index d\'embeddings',
          'Persistance : `embeddings.save(path)` écrit l\'index et la base sur disque sous forme de répertoire portable ; `embeddings.load(path)` le rouvre dans un nouveau processus sans étape d\'import/export',
          'Aucun processus serveur à démarrer, surveiller ou corriger — l\'index vit et meurt avec le processus applicatif, exactement comme un cache en mémoire ou basé sur fichier',
        ],
        note: 'C\'est la décision d\'architecture centrale derrière tout le reste de cet avis : txtai n\'est pas un client léger pour une base de données exécutée ailleurs. La base de données, c\'est la bibliothèque elle-même.',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'En quoi txtai diffère-t-il d\'une base vectorielle autonome ?',
        content: '**Qdrant, Weaviate et Milvus s\'exécutent normalement comme leur propre service — un conteneur ou un point de terminaison géré auquel l\'application se connecte via le réseau.** txtai s\'exécute au contraire dans le processus appelant, à l\'image de la différence entre SQLite et PostgreSQL : pas de chaîne de connexion, pas de processus séparé à maintenir en vie, pas de saut réseau entre le code et l\'index.',
        subsections: [
          {
            title: 'Ce que l\'on gagne en embarquant la base de données',
            content: 'Aucune infrastructure à provisionner — pas de conteneur Docker, pas de point de terminaison cloud géré, pas de pool de connexions. Le déploiement consiste à copier un répertoire. Pour les applications mono-nœud, les outils en ligne de commande, les applications de bureau ou les prototypes, cela supprime toute une surface opérationnelle (disponibilité, authentification, latence réseau) qu\'une base vectorielle autonome introduit même à petite échelle.',
          },
          {
            title: 'Ce que l\'on perd en échange',
            content: 'Un service de base vectorielle autonome peut être interrogé simultanément par de nombreux processus indépendants, mis à l\'échelle horizontalement sur plusieurs machines, et géré avec des outils d\'exploitation dédiés (sauvegardes, répliques, contrôle d\'accès) séparés du cycle de vie d\'une application donnée. Un index embarqué est limité au processus qui l\'a ouvert — les écritures concurrentes depuis plusieurs processus ne sont pas le cas d\'usage par défaut, et les très grandes collections à répartir sur plusieurs nœuds dépassent les capacités d\'un index à fichier unique.',
          },
        ],
        callouts: [
          { type: 'note', text: 'Chroma propose aussi un mode embarqué. txtai est lui aussi embarqué par défaut, mais d’autres processus peuvent l’interroger via son API REST ou MCP, que vous exécutez alors comme un service.' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'txtai prend-il en charge le RAG et les agents IA ?',
        content: 'Oui — la génération augmentée par récupération (RAG) et les agents autonomes sont des cas d\'usage centraux de txtai, pas des extensions ajoutées à une base vectorielle.',
        items: [
          'RAG : le pipeline `RAG` associe un index `Embeddings` à un LLM, récupère les passages pertinents et génère une réponse ; il peut aussi renvoyer les références du texte source. Le contexte peut provenir du web et de SQL',
          'Agents : ils relient embeddings, pipelines, workflows et autres agents pour des tâches en plusieurs étapes ; smolagents par défaut (Pydantic AI en option), prise en charge de `agents.md` et `skill.md`. Installation : `pip install "txtai[agent]"`',
          'Workflows : les pipelines s\'enchaînent en jobs linéaires ou ramifiés — par exemple extraire un texte, le découper, l\'embarquer, puis résumer chaque section — sans coder à la main la logique de liaison',
          'Graphes de connaissances : l\'extraction d\'entités pilotée par LLM peut construire un graphe sémantique au-dessus d\'un index d\'embeddings, ajoutant une analyse de relations à la simple recherche par similarité',
        ],
        note: 'Le RAG n\'est qu\'un pipeline parmi d\'autres dans txtai. Pour un besoin strictement limité à « rechercher dans mes documents et interroger un LLM à ce sujet », txtai représente une surface d\'apprentissage plus large qu\'un outil de chat documentaire dédié — mais le même paquet couvre aussi les agents et les workflows multi-modèles si le projet évolue dans cette direction.',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'Quels LLM peut-on utiliser avec txtai ?',
        content: '**txtai prend en charge les modèles locaux et les modèles par API via les mêmes interfaces de pipeline `LLM` et `RAG` — passer de l\'un à l\'autre est un changement de configuration, pas une réécriture de code.**',
        rows: [
          { 'Voie': 'Hugging Face Transformers', 'Type': 'Local', 'Remarque': 'Tout LLM causal du Hugging Face Hub ou un chemin local' },
          { 'Voie': 'llama.cpp', 'Type': 'Local', 'Remarque': 'Modèles quantifiés au format GGUF, CPU ou GPU' },
          { 'Voie': 'Ollama', 'Type': 'Local', 'Remarque': 'Via LiteLLM (`ollama/model`) ou son API compatible OpenAI' },
          { 'Voie': 'vLLM', 'Type': 'Local / auto-hébergé', 'Remarque': 'Via son API compatible OpenAI' },
          { 'Voie': 'LiteLLM', 'Type': 'API', 'Remarque': 'Route vers OpenAI, Anthropic Claude, AWS Bedrock, etc.' },
        ],
        columns: ['Voie', 'Type', 'Remarque'],
        note: 'L\'exemple de démarrage rapide RAG de txtai charge un modèle Hugging Face par son chemin (par exemple `Qwen/Qwen3-0.6B`) directement dans le pipeline `RAG` aux côtés de l\'index d\'embeddings — aucun serveur LLM séparé n\'est requis, sauf choix délibéré pour des raisons de débit.',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: 'Comment installer txtai ?',
        content: 'Obtenir un index de recherche sémantique fonctionnel prend un `pip install` et quelques lignes de Python — aucun conteneur à configurer au préalable.',
        numberedItems: [
          'Installer Python 3.11 ou une version ultérieure, puis le paquet : `pip install txtai`. Utiliser `pip install "txtai[pipeline-data]"` si l\'extraction de documents (PDF, DOCX, HTML) est aussi nécessaire pour le RAG.',
          'Créer un index d\'embeddings dans un script Python : `import txtai` puis `embeddings = txtai.Embeddings()`.',
          'Indexer une liste de documents : `embeddings.index(["Correct", "Not what we hoped"])`. `index` construit un nouvel index et remplace le précédent ; utilisez `embeddings.upsert()` pour ajouter ou modifier des entrées.',
          'Effectuer une recherche sémantique : `embeddings.search("positive", 1)` renvoie les résultats les plus proches par sens, pas par simple présence de mots-clés.',
          'Persister l\'index pour le réutiliser : `embeddings.save("index_path")` l\'écrit sur disque ; le rouvrir ensuite avec `embeddings.load("index_path")` — aucune réindexation nécessaire entre deux exécutions.',
          'Pour une API web plutôt qu\'un script embarqué : définir un `app.yml` minimal avec un modèle `embeddings.path`, puis le servir : `CONFIG=app.yml uvicorn "txtai.api:app"` et l\'interroger en HTTP avec `curl`. Le serveur d’API nécessite `pip install "txtai[api]"`.',
        ],
        codeBlock: `import txtai

# Créer un index d'embeddings (Faiss + stockage local par défaut)
embeddings = txtai.Embeddings()

# Indexer du texte — chaque chaîne devient une entrée interrogeable
embeddings.index(["Correct", "Not what we hoped"])

# Recherche sémantique — trouve le sens, pas seulement les mots-clés
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — l'index 0 ("Correct") est le plus proche

# Persister sur disque pour réutilisation après redémarrage du processus
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'L\'exemple minimal de txtai nécessite-t-il un GPU ?', a: 'Non. Le modèle d\'embeddings par défaut (`sentence-transformers/all-MiniLM-L6-v2`) et le backend ANN Faiss tournent tous deux sur CPU. Un GPU accélère la génération d\'embeddings et l\'inférence LLM à plus grande échelle, mais n\'est pas requis pour suivre cette installation.' },
          { q: 'Comment ajouter la génération augmentée par récupération à cette installation ?', a: 'Créez l’index avec `txtai.Embeddings(content=True)` pour que le pipeline puisse lire le texte stocké, puis passez-le à `txtai.RAG(embeddings, "model-name")` avec un `template` contenant `{question}` et `{context}`, et appelez `rag("votre question")`.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'Pour qui txtai est-il fait ?',
        content: '**Utiliser txtai pour une seule dépendance Python couvrant recherche, RAG et agents sans infrastructure à exploiter — l\'éviter s\'il faut un stockage vectoriel scalable horizontalement pour de nombreuses applications indépendantes.**',
        subsections: [
          {
            title: 'Utiliser txtai si',
            list: [
              'Une application Python mono-nœud, un outil en ligne de commande ou une application de bureau est en cours de construction, avec un besoin de recherche vectorielle sans déployer de service de base de données',
              'RAG, agents et workflows multi-modèles doivent venir d\'un seul paquet, plutôt que de combiner une base vectorielle avec un framework d\'orchestration séparé',
              'Votre index tient sur une seule machine ; le nombre de vecteurs dépend de la dimension, des réglages d’index et de la RAM disponible',
              'Le prototypage est la priorité et la décision « quel service de base vectorielle déployer » peut être repoussée jusqu\'à validation du projet',
            ],
          },
          {
            title: 'Éviter txtai si',
            list: [
              'Un stockage vectoriel doit être interrogé simultanément par de nombreux services ou applications indépendants — c\'est le rôle d\'une base de données client/serveur, pas d\'une base embarquée',
              'La collection doit être répartie sur plusieurs machines car elle dépasse ce qu\'un seul nœud peut contenir en mémoire ou sur disque',
              'Un constructeur de workflows visuel, sans code, est recherché — txtai est une bibliothèque Python code-first, sans interface glisser-déposer',
              'Des garanties de service géré (SLA, outillage d\'exploitation dédié, contrôle d\'accès séparé de l\'application) sont nécessaires — seul un fournisseur de base vectorielle hébergée les propose aujourd\'hui',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: 'Verdict : choisir txtai quand la contrainte est « une application Python, une machine, un minimum d\'exploitation ». Choisir une base vectorielle autonome (Qdrant, Weaviate, Milvus) quand la contrainte est « plusieurs services doivent interroger le même index, à grande échelle, dès le premier jour ».' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai face à Chroma, Qdrant et LlamaIndex',
        content: 'Ces quatre outils résolvent des problèmes proches mais distincts : txtai et Chroma embarquent un magasin vectoriel, Qdrant est un service de base de données dédié, et LlamaIndex est un framework d’orchestration doté d’un magasin simple par défaut, généralement associé à un magasin externe.',
        columns: ['Outil', 'Architecture', 'Déploiement', 'Licence', 'Idéal pour'],
        rows: [
          { 'Outil': '[txtai](https://github.com/neuml/txtai)', 'Architecture': 'Base vectorielle embarquée + RAG/agents', 'Déploiement': 'In-process, sans serveur', 'Licence': 'Apache 2.0', 'Idéal pour': 'RAG et agents Python en un paquet' },
          { 'Outil': '[Chroma](https://www.trychroma.com)', 'Architecture': 'Base vectorielle', 'Déploiement': 'Mode embarqué ou serveur', 'Licence': 'Apache 2.0', 'Idéal pour': 'Stockage vectoriel de prototypage simple' },
          { 'Outil': '[Qdrant](https://qdrant.tech)', 'Architecture': 'Base vectorielle', 'Déploiement': 'Serveur (Docker/cloud)', 'Licence': 'Apache 2.0', 'Idéal pour': 'Recherche multi-clients en production' },
          { 'Outil': '[LlamaIndex](https://llamaindex.ai)', 'Architecture': 'Framework RAG/orchestration', 'Déploiement': 'Magasin en mémoire par défaut ou externe', 'Licence': 'MIT', 'Idéal pour': 'Connecteurs de données sur toute base vectorielle' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs fréquentes en évaluant txtai',
        content: 'Ces erreurs viennent d\'appliquer des hypothèses conçues pour les bases vectorielles serveur à une bibliothèque au modèle de déploiement fondamentalement différent.',
        subsections: [
          {
            title: 'Erreur 1 : s\'attendre à ce que txtai s\'échelle comme une base vectorielle hébergée d\'origine',
            content: 'Un index embarqué est lié au processus et à la machine qui l’ont ouvert. Si plusieurs instances doivent interroger un même index en croissance, il faut un dispositif partagé : le serveur d’API txtai, ou des backends client/serveur comme pgvector pour les vecteurs et `content: client` pour le contenu. L’autre option est une base vectorielle dédiée.',
          },
          {
            title: 'Erreur 2 : traiter txtai comme « juste » une base vectorielle',
            content: 'Évaluer txtai uniquement sur la qualité de la recherche ANN passe à côté de l\'essentiel du paquet. Pipelines, workflows, agents et construction de graphes de connaissances sont des modules centraux, pas des ajouts — une comparaison équitable les met aussi en balance avec l\'assemblage séparé d\'une base vectorielle plus LangChain, LlamaIndex ou un framework similaire.',
          },
          {
            title: 'Erreur 3 : supposer que NeuML vend déjà une version hébergée',
            content: 'La bibliothèque open source ne comporte aucun frais de licence. NeuML propose du conseil payant autour du stack txtai et développe, selon sa propre documentation, un produit hébergé séparé appelé txtai.cloud — mais cette offre n’est pas encore un produit livré et tarifé à évaluer.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          { q: 'txtai est-il gratuit ?', a: 'Oui. txtai est open source sous licence Apache 2.0, sans plafond d\'usage ni frais de licence pour la bibliothèque elle-même. NeuML, l\'entreprise qui la maintient, vend du conseil en IA payant et développe séparément un produit hébergé appelé txtai.cloud, pas encore lancé.' },
          { q: 'txtai nécessite-t-il un serveur de base de données séparé ?', a: 'Non. txtai exécute son index vectoriel dans votre processus Python. Par défaut, c’est un index Faiss que vous enregistrez dans des fichiers locaux ; `content=True` ajoute un stockage SQLite. Aucun serveur n’est à déployer, sauf si vous choisissez d’exécuter l’API txtai.' },
          { q: 'Quels backends ANN txtai prend-il en charge en dehors de Faiss ?', a: 'Faiss est le backend par défaut. Il y a aussi HNSW, Annoy, pgvector, sqlite-vec, Milvus Lite, GGML, NumPy, Torch, RaBitQ, turbovec et zvec, au choix via `backend`. Plusieurs demandent l’extra `txtai[ann]`.' },
          { q: 'En quoi txtai diffère-t-il de Chroma ?', a: 'Les deux peuvent fonctionner en mode embarqué. txtai réunit en plus des pipelines RAG, des agents et des workflows multi-modèles, et peut être servi via une API REST ou MCP.' },
          { q: 'En quoi txtai diffère-t-il de Qdrant ?', a: 'Qdrant est un service de base vectorielle dédié conçu pour tourner comme son propre processus (via Docker ou un point de terminaison cloud géré) et être interrogé par de nombreux clients à la fois. txtai s\'exécute embarqué dans un unique processus applicatif, échangeant cette concurrence et cette scalabilité horizontale contre une charge de déploiement nulle.' },
          { q: 'txtai prend-il en charge la génération augmentée par récupération (RAG) ?', a: 'Oui. Le pipeline `RAG` combine un index `Embeddings` avec un LLM local ou par API, récupère les passages pertinents et génère une réponse, avec en option les références du texte source. Le contexte peut aussi venir du web ou de SQL.' },
          { q: 'txtai peut-il utiliser des LLM locaux au lieu d\'une API cloud ?', a: 'Oui. txtai charge des modèles via Hugging Face Transformers, llama.cpp (format GGUF), Ollama ou vLLM pour une inférence entièrement locale, ou route vers OpenAI, Anthropic Claude ou AWS Bedrock via LiteLLM quand un modèle par API est préféré — la même interface de pipeline `LLM`/`RAG` couvre les deux cas.' },
          { q: 'txtai prend-il en charge les agents IA ?', a: 'Oui. Les agents txtai relient embeddings, pipelines et workflows pour des tâches en plusieurs étapes. Ils reposent sur smolagents par défaut, avec Pydantic AI en option, et prennent en charge `agents.md` et `skill.md`.' },
          { q: 'Sous quelle licence txtai est-il publié ?', a: 'Apache License 2.0, qui autorise l\'usage commercial, la modification et la redistribution sans redevance — la même licence permissive utilisée par Chroma et Qdrant.' },
          { q: 'Qui maintient txtai ?', a: 'txtai est développé et maintenu par NeuML, une entreprise fondée par David Mezzetti. NeuML propose du conseil en IA payant autour du stack txtai en plus de maintenir la bibliothèque open source.' },
          { q: 'txtai peut-il gérer de grands jeux de données ne tenant pas sur une seule machine ?', a: 'Pas en mode embarqué par défaut, où l’index réside sur une seule machine. txtai dispose d’un composant de cluster d’API qui répartit un index en shards, mais il faut alors exécuter des serveurs d’API. Pour de grandes collections partagées, une base vectorielle dédiée est souvent plus simple.' },
          { q: 'txtai est-il un bon choix pour un premier prototype RAG ?', a: 'Oui, spécifiquement pour un développeur Python — l\'ensemble du stack (index, pipeline RAG et éventuellement un LLM) s\'installe avec un seul `pip install txtai` et s\'exécute dans un script unique, sans conteneur de base de données à monter avant la première ligne de logique applicative.' },
          { q: 'Comment charger des fichiers PDF ou Office dans txtai avec des citations ?', a: 'Installez `pip install "txtai[pipeline-data]"`, extrayez et découpez les fichiers avec le pipeline `Textractor`, puis indexez les extraits avec `Embeddings(content=True)`. Vous choisissez votre modèle d’embedding avec `path`. Le pipeline `RAG` peut renvoyer la référence du passage utilisé.' },
          { q: 'txtai, base de données vectorielle en Python : recherche hybride et SQL ?', a: 'Oui. `Embeddings(hybrid=True)` combine un index par mots-clés (sparse) et l’index vectoriel dense. Avec `content=True`, vous pouvez interroger en SQL, par exemple `select id, text, score from txtai where similar(\'query\')`, et filtrer les champs stockés.' },
          { q: 'txtai fonctionne-t-il hors ligne, sans API tierce ?', a: 'Oui, avec des modèles locaux. Les modèles d’embedding et les LLM sont téléchargés depuis le Hugging Face Hub à la première utilisation, ou chargés depuis un dossier local. Ensuite, indexation et recherche peuvent tourner sur votre machine ; le texte ne part chez un fournisseur externe que si vous configurez un modèle par API.' },
          { q: 'Peut-on utiliser txtai pour les tests et la CI ?', a: 'Oui. Construisez l’index dans le test avec `Embeddings().index(data)` sans appeler `save` : aucun service de base de données à démarrer. Figez le modèle et mettez son téléchargement en cache dans la CI pour des exécutions reproductibles.' },
          { q: 'Comment déployer une application basée sur txtai ?', a: 'Livrez-le avec votre application Python, ou exposez-le : l’API REST se lance avec `uvicorn "txtai.api:app"`, un serveur MCP est disponible et NeuML publie des images Docker CPU et GPU. La documentation couvre aussi l’orchestration de conteneurs et le serverless.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[neuml/txtai sur GitHub](https://github.com/neuml/txtai) — dépôt source, README et historique des versions, Apache 2.0.',
          '[Documentation txtai](https://neuml.github.io/txtai) — référence de configuration des embeddings, pipelines, workflows, agents et serveur API/MCP.',
          '[Notebooks d’exemples txtai](https://neuml.github.io/txtai/examples) — plus de 70 notebooks : recherche, RAG, agents et workflows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Meilleurs modèles d\'embedding local pour le RAG en 2026](/fr/power-local-llm/best-embedding-models-local-rag-2026) — choisir le modèle d\'embedding avec lequel txtai indexe.',
          '[Meilleurs outils RAG pour documents professionnels](/fr/power-local-llm/best-rag-tools-for-business-documents-2026) — plateformes de chat documentaire comparées pour les lecteurs qui préfèrent une interface à une bibliothèque.',
          '[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d\'IA locale dont fait partie cet article.',
          '[Meilleure base vectorielle 2026 : Qdrant vs Pinecone vs Weaviate vs Chroma](/fr/local-llms/best-vector-database) — services de bases vectorielles autonomes pour quand un index embarqué ne suffit pas.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-es.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: 'Desarrolladores Python que evalúan una base de datos vectorial embebida con biblioteca RAG en lugar de operar una base de datos vectorial separada más un framework de orquestación aparte',
    primaryTerm: 'txtai',
    title: 'txtai: la base de datos vectorial embebida que no necesita servidor',
    seoTitle: 'txtai: base vectorial embebida, sin servidor',
    intro: 'La mayoría de las pilas RAG combinan tres piezas separadas: una base de datos vectorial como servicio propio, un pipeline de embeddings y un framework para orquestar las llamadas al LLM. txtai reúne las tres en un solo paquete Python que corre en el mismo proceso, sin servidor que desplegar.',
    metaDescription: 'txtai es una biblioteca Python de código abierto (Apache 2.0) que combina base de datos vectorial embebida, pipelines RAG y flujos de trabajo LLM en un solo paquete, sin servidor separado.',
    readTime: '12 min de lectura',
    targetKeywords: [
      'txtai reseña',
      'txtai vs chroma',
      'base de datos vectorial embebida python',
      'txtai tutorial',
      'txtai vs qdrant',
      'base de datos vectorial in-process',
    ],
    leadAnswerBlock: 'txtai es una biblioteca Python gratuita y de código abierto (Apache 2.0) que combina base de datos vectorial, búsqueda semántica, pipelines RAG y flujos de trabajo LLM en un solo paquete — se ejecuta embebida dentro del proceso de la aplicación, como SQLite, en lugar de requerir un servidor de base de datos separado.',
    quickAnswerTop: {
      es: {
        question: '¿txtai necesita un servidor de base de datos separado?',
        answer: 'No. txtai ejecuta su índice vectorial dentro de tu proceso de Python, igual que SQLite se integra en una aplicación. Por defecto es un índice Faiss que mantiene tu programa y que `embeddings.save()` escribe en disco. Con `content=True` se añade un almacén de contenido SQLite.',
        bullets: [
          'pip install txtai — un solo paquete, sin Docker ni proceso servidor',
          'Backend ANN por defecto: Faiss; otras opciones son HNSW, Annoy, pgvector y Milvus Lite',
          'Almacenar contenido es opcional: `content=True` guarda el texto en SQLite por defecto',
          'Licencia Apache 2.0, mantenido por NeuML (creador David Mezzetti)',
          `${starsFor('es')('txtai')} estrellas en GitHub`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumen', anchor: 'tldr' },
      { label: '¿Qué es txtai?', anchor: 'what-is-txtai' },
      { label: '¿Cómo funciona la arquitectura embebida?', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai frente a una base de datos vectorial independiente', anchor: 'txtai-vs-standalone-vector-database' },
      { label: '¿txtai soporta RAG y agentes?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: '¿Qué LLM funcionan con txtai?', anchor: 'which-llms-work-with-txtai' },
      { label: '¿Cómo se configura txtai?', anchor: 'how-do-you-set-up-txtai' },
      { label: '¿Para quién es txtai?', anchor: 'who-should-use-txtai' },
      { label: 'txtai frente a alternativas', anchor: 'txtai-vs-alternatives' },
      { label: 'Errores comunes', anchor: 'common-mistakes' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumen — txtai en 2026',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai es una biblioteca Python gratuita y de código abierto (Apache 2.0) que reúne base de datos vectorial, búsqueda semántica, pipelines RAG y orquestación de LLM en un paquete embebido, sin servidor separado.' },
          { type: 'plain-terms', text: 'En vez de ejecutar Chroma o Qdrant como servicio en segundo plano y añadir un framework aparte, se instala txtai con pip y se obtiene el almacén vectorial, la búsqueda y la lógica RAG dentro del propio programa Python — igual que SQLite vive dentro de una aplicación en lugar de correr como su propio servidor de base de datos.' },
        ],
        items: [
          'Licencia Apache 2.0, gratuita y de código abierto, sin nivel de pago separado para la biblioteca en sí',
          'Embebido por defecto: índice Faiss en tu proceso y SQLite opcional para el contenido, guardados como archivos locales',
          'Un solo paquete cubre búsqueda vectorial, RAG, agentes y flujos multimodelo — no solo almacenamiento vectorial',
          'Construida sobre Hugging Face Transformers, Sentence Transformers y FastAPI; requiere Python 3.11+',
          'Soporta tanto LLM locales (Hugging Face, llama.cpp, Ollama, vLLM) como modelos por API (OpenAI, Claude, AWS Bedrock vía LiteLLM)',
          'Mantenido por NeuML (creador David Mezzetti); la oferta alojada txtai.cloud todavía está en construcción',
        ],
        callouts: [
          { type: 'note', text: 'txtai cambia la escalabilidad horizontal de un servicio de base de datos vectorial dedicado por cero sobrecarga de despliegue. Ese cambio tiene sentido para aplicaciones de un solo nodo y prototipos, no para conjuntos de datos que deban repartirse entre varias máquinas.' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: '¿Qué es txtai?',
        content: 'txtai es un framework Python de código abierto (licencia Apache 2.0, github.com/neuml/txtai) para búsqueda semántica, orquestación de LLM y flujos de trabajo de modelos de lenguaje, construido y mantenido por NeuML. Su componente central es una base de datos de embeddings — descrita en su propia documentación como una unión de índices vectoriales (densos y dispersos), redes de grafos y bases de datos relacionales en un solo objeto.',
        items: [
          'Búsqueda vectorial: embeddings densos y dispersos, filtrado SQL, modelado de temas, análisis de grafos e indexación multimodal (texto, documentos, audio, imágenes, video) en un solo índice',
          'Pipelines: envoltorios preconstruidos alrededor de modelos de lenguaje para preguntas y respuestas, resumen, traducción, transcripción y etiquetado de texto',
          'Flujos de trabajo: encadenar varios pipelines en un único proceso, desde un script simple de dos pasos hasta un proceso por lotes multimodelo',
          'Agentes: agentes autónomos que combinan embeddings, pipelines y workflows; usan smolagents por defecto, con Pydantic AI como opción',
          'API y bindings: un servicio REST/FastAPI más un servidor Model Context Protocol (MCP), con bindings de cliente para JavaScript, Java, Rust y Go',
          'Más de 70 notebooks de ejemplo que cubren el framework de principio a fin, mantenidos junto con la biblioteca principal',
        ],
        note: 'NeuML también ofrece servicios de consultoría de IA de pago en torno a la pila txtai y está desarrollando un producto alojado independiente, txtai.cloud, que todavía no se ha lanzado. La biblioteca de código abierto en sí no tiene costo de licencia ni límite de uso. Versión más reciente: v9.15.0, publicada el 23 de noviembre de 2026. El repositorio se actualizó por última vez el 12 de diciembre de 2026.',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: '¿Cómo funciona la arquitectura embebida de txtai?',
        content: '**El objeto `Embeddings` de txtai mantiene el índice vectorial dentro de tu proceso de Python y lo guarda en archivos locales, sin hablar con un servicio de base de datos aparte.** Por defecto el índice usa Faiss. El almacenamiento de contenido está desactivado hasta que defines `content=True`, que añade una base SQLite local. Es el mismo modelo embebido de SQLite, a diferencia de una base cliente/servidor como PostgreSQL.',
        items: [
          'Backend ANN (configuración `backend`): Faiss por defecto; HNSW, Annoy y pgvector están soportados como alternativas intercambiables sin cambiar el resto del código',
          'Almacenamiento de contenido (configuración `content`): SQLite por defecto cuando está habilitado; soporta DuckDB o una base de datos cliente/servidor mediante una URL de conexión para equipos que superan un solo archivo',
          'Almacenamiento de objetos: almacenamiento binario opcional para imágenes u objetos serializados arbitrarios, sobre el mismo índice de embeddings',
          'Persistencia: `embeddings.save(path)` escribe el índice y la base de datos en disco como un directorio portable; `embeddings.load(path)` lo reabre en un nuevo proceso sin pasos de importación/exportación',
          'Ningún proceso servidor que iniciar, monitorear o parchear — el índice vive y muere con el propio proceso de la aplicación, igual que una caché en memoria o basada en archivo',
        ],
        note: 'Esta es la decisión de diseño que sostiene todo lo demás en esta reseña: txtai no es un cliente ligero para una base de datos que corre en otro lugar. La base de datos es la biblioteca misma.',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: '¿En qué se diferencia txtai de una base de datos vectorial independiente?',
        content: '**Qdrant, Weaviate y Milvus normalmente corren como servicio propio — un contenedor o un endpoint gestionado al que la aplicación se conecta por red.** txtai, en cambio, corre dentro del proceso que lo llama, de forma similar a como SQLite se diferencia de PostgreSQL: sin cadena de conexión, sin un proceso separado que mantener vivo, sin salto de red entre el código y el índice.',
        subsections: [
          {
            title: 'Lo que se gana al embeber la base de datos',
            content: 'Cero infraestructura que aprovisionar — sin contenedor Docker, sin endpoint gestionado en la nube, sin pool de conexiones. Desplegar es copiar un directorio. Para aplicaciones de un solo nodo, herramientas de línea de comandos, aplicaciones de escritorio o prototipos, esto elimina toda una superficie operativa (disponibilidad, autenticación, latencia de red) que una base de datos vectorial independiente introduce incluso a pequeña escala.',
          },
          {
            title: 'Lo que se pierde a cambio',
            content: 'Un servicio de base de datos vectorial independiente puede ser consultado simultáneamente por muchos procesos independientes, escalarse horizontalmente entre máquinas y gestionarse con herramientas de operaciones dedicadas (copias de seguridad, réplicas, control de acceso) separadas del ciclo de vida de una sola aplicación. Un índice embebido está limitado al proceso que lo abrió — las escrituras concurrentes desde varios procesos no son el caso de uso por defecto, y las colecciones muy grandes que necesitan repartirse entre nodos superan lo que un índice de archivo único puede manejar.',
          },
        ],
        callouts: [
          { type: 'note', text: 'Chroma también tiene modo embebido. txtai es embebido por defecto, pero otros procesos pueden acceder a él mediante su API REST o MCP, que entonces ejecutas como servicio.' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: '¿txtai soporta RAG y agentes de IA?',
        content: 'Sí — la generación aumentada por recuperación (RAG) y los agentes autónomos son casos de uso centrales en txtai, no funciones añadidas a un almacén vectorial.',
        items: [
          'RAG: el pipeline `RAG` une un índice `Embeddings` con un LLM, recupera los pasajes relevantes y genera una respuesta; también puede devolver referencias al texto fuente. El contexto puede venir además de la web o de SQL',
          'Agentes: conectan embeddings, pipelines, workflows y otros agentes para tareas de varios pasos; usan smolagents por defecto (Pydantic AI opcional) y admiten `agents.md` y `skill.md`. Instalación: `pip install "txtai[agent]"`',
          'Flujos de trabajo: los pipelines se encadenan en procesos lineales o ramificados — por ejemplo, extraer texto, dividirlo en fragmentos, generar embeddings y luego resumir cada fragmento — sin escribir a mano el código de conexión',
          'Grafos de conocimiento: la extracción de entidades impulsada por LLM puede construir un grafo semántico sobre un índice de embeddings, añadiendo análisis de relaciones a la búsqueda por similitud simple',
        ],
        note: 'El RAG es un pipeline más entre varios en txtai. Si un proyecto solo necesita "buscar en mis documentos y preguntarle a un LLM al respecto", txtai supone una superficie de aprendizaje mayor que una herramienta de chat documental dedicada — pero el mismo paquete también cubre agentes y flujos multimodelo si el proyecto crece hacia allí.',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: '¿Qué LLM se pueden usar con txtai?',
        content: '**txtai soporta modelos locales y modelos basados en API a través de las mismas interfaces de pipeline `LLM` y `RAG` — cambiar entre ellos es un cambio de configuración, no una reescritura de código.**',
        rows: [
          { 'Vía': 'Hugging Face Transformers', 'Tipo': 'Local', 'Nota': 'Cualquier LLM causal del Hugging Face Hub o una ruta local' },
          { 'Vía': 'llama.cpp', 'Tipo': 'Local', 'Nota': 'Modelos cuantizados en formato GGUF, CPU o GPU' },
          { 'Vía': 'Ollama', 'Tipo': 'Local', 'Nota': 'Vía LiteLLM (`ollama/model`) o su API compatible con OpenAI' },
          { 'Vía': 'vLLM', 'Tipo': 'Local / autoalojado', 'Nota': 'Vía su API compatible con OpenAI' },
          { 'Vía': 'LiteLLM', 'Tipo': 'API', 'Nota': 'Enruta a OpenAI, Anthropic Claude, AWS Bedrock y otros' },
        ],
        columns: ['Vía', 'Tipo', 'Nota'],
        note: 'El ejemplo de inicio rápido RAG de txtai carga un modelo de Hugging Face por ruta (por ejemplo `Qwen/Qwen3-0.6B`) directamente en el pipeline `RAG` junto al índice de embeddings — no se requiere un servidor LLM separado salvo que se elija operar uno por razones de rendimiento.',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: '¿Cómo se configura txtai?',
        content: 'Tener un índice de búsqueda semántica funcionando toma un `pip install` y unas pocas líneas de Python — no hay contenedor que configurar antes.',
        numberedItems: [
          'Instalar Python 3.11 o posterior y luego el paquete: `pip install txtai`. Usar `pip install "txtai[pipeline-data]"` si también se necesita extracción de documentos (PDF, DOCX, HTML) para RAG.',
          'Crear un índice de embeddings en un script Python: `import txtai` y luego `embeddings = txtai.Embeddings()`.',
          'Indexa una lista de documentos: `embeddings.index(["Correct", "Not what we hoped"])`. `index` crea un índice nuevo y reemplaza el anterior; usa `embeddings.upsert()` para añadir o actualizar entradas.',
          'Ejecutar una búsqueda semántica: `embeddings.search("positive", 1)` devuelve las coincidencias más cercanas por significado, no por coincidencia de palabras clave.',
          'Persistir el índice para reutilizarlo: `embeddings.save("index_path")` lo escribe en disco; reabrirlo después con `embeddings.load("index_path")` — sin necesidad de reindexar entre ejecuciones.',
          'Para una API web en lugar de un script embebido: definir un `app.yml` mínimo con un modelo `embeddings.path`, y servirlo: `CONFIG=app.yml uvicorn "txtai.api:app"` y consultarlo por HTTP con `curl`. El servidor de API necesita `pip install "txtai[api]"`.',
        ],
        codeBlock: `import txtai

# Crear un índice de embeddings (Faiss + almacenamiento local por defecto)
embeddings = txtai.Embeddings()

# Indexar texto — cada cadena se convierte en una entrada buscable
embeddings.index(["Correct", "Not what we hoped"])

# Búsqueda semántica — encuentra significado, no solo palabras clave
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — el índice 0 ("Correct") es el más cercano

# Persistir en disco para reutilizar tras reiniciar el proceso
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: '¿El ejemplo mínimo de txtai necesita GPU?', a: 'No. El modelo de embeddings por defecto (`sentence-transformers/all-MiniLM-L6-v2`) y el backend ANN Faiss corren ambos en CPU. Una GPU acelera la generación de embeddings y la inferencia LLM a mayor escala, pero no es necesaria para seguir esta configuración.' },
          { q: '¿Cómo se añade generación aumentada por recuperación a esta configuración?', a: 'Crea el índice con `txtai.Embeddings(content=True)` para que el pipeline pueda leer el texto guardado, pásalo a `txtai.RAG(embeddings, "model-name")` con un `template` que incluya `{question}` y `{context}`, y llama a `rag("tu pregunta")`.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: '¿Para quién es txtai?',
        content: '**Usar txtai cuando se quiere una sola dependencia Python para búsqueda, RAG y agentes sin infraestructura que operar — evitarlo cuando se necesita un almacén vectorial escalable horizontalmente para muchas aplicaciones independientes.**',
        subsections: [
          {
            title: 'Usar txtai si',
            list: [
              'Se está construyendo una aplicación Python de un solo nodo, una herramienta de línea de comandos o una aplicación de escritorio y se quiere búsqueda vectorial sin desplegar un servicio de base de datos',
              'RAG, agentes y flujos multimodelo deben venir de un solo paquete, en lugar de combinar una base de datos vectorial con un framework de orquestación separado',
              'Tu índice cabe en una sola máquina; cuántos vectores son depende de la dimensión, la configuración del índice y la RAM disponible',
              'El prototipado es la prioridad y la decisión de "qué servicio de base de datos vectorial desplegar" puede posponerse hasta validar el proyecto',
            ],
          },
          {
            title: 'Evitar txtai si',
            list: [
              'Se necesita un almacén vectorial consultado simultáneamente por muchos servicios o aplicaciones independientes — esa es la función de una base de datos cliente/servidor, no de una embebida',
              'La colección debe repartirse entre varias máquinas porque supera lo que un solo nodo puede contener en memoria o disco',
              'Se busca un constructor de flujos de trabajo visual y sin código — txtai es una biblioteca Python code-first, sin lienzo de arrastrar y soltar',
              'Se necesitan garantías de servicio gestionado (SLA, herramientas de operaciones dedicadas, control de acceso separado de la aplicación) que hoy solo ofrece un proveedor de base de datos vectorial alojada',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: 'Veredicto: elegir txtai cuando la restricción es "una aplicación Python, una máquina, mínima operación". Elegir una base de datos vectorial independiente (Qdrant, Weaviate, Milvus) cuando la restricción es "muchos servicios deben consultar el mismo índice, a escala, desde el primer día".' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai frente a Chroma, Qdrant y LlamaIndex',
        content: 'Estas cuatro herramientas resuelven problemas parecidos pero distintos: txtai y Chroma traen un almacén vectorial, Qdrant es un servicio de base de datos dedicado y LlamaIndex es un framework de orquestación con un almacén sencillo por defecto que suele combinarse con uno externo.',
        columns: ['Herramienta', 'Arquitectura', 'Despliegue', 'Licencia', 'Ideal para'],
        rows: [
          { 'Herramienta': '[txtai](https://github.com/neuml/txtai)', 'Arquitectura': 'BD vectorial embebida + RAG/agentes', 'Despliegue': 'In-process, sin servidor', 'Licencia': 'Apache 2.0', 'Ideal para': 'RAG y agentes Python en un paquete' },
          { 'Herramienta': '[Chroma](https://www.trychroma.com)', 'Arquitectura': 'Base de datos vectorial', 'Despliegue': 'Modo embebido o servidor', 'Licencia': 'Apache 2.0', 'Ideal para': 'Almacén vectorial de prototipado simple' },
          { 'Herramienta': '[Qdrant](https://qdrant.tech)', 'Arquitectura': 'Base de datos vectorial', 'Despliegue': 'Servidor (Docker/nube)', 'Licencia': 'Apache 2.0', 'Ideal para': 'Búsqueda de producción multi-cliente' },
          { 'Herramienta': '[LlamaIndex](https://llamaindex.ai)', 'Arquitectura': 'Framework RAG/orquestación', 'Despliegue': 'Almacén en memoria por defecto o externo', 'Licencia': 'MIT', 'Ideal para': 'Conectores de datos sobre cualquier BD vectorial' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes al evaluar txtai',
        content: 'Estos errores vienen de aplicar suposiciones sobre bases de datos vectoriales basadas en servidor a una biblioteca con un modelo de despliegue fundamentalmente distinto.',
        subsections: [
          {
            title: 'Error 1: esperar que txtai escale como una base de datos vectorial alojada de fábrica',
            content: 'Un índice embebido está ligado al proceso y a la máquina que lo abrieron. Si muchas instancias deben consultar un mismo índice que crece, necesitas un montaje compartido: el servidor de API de txtai, o backends cliente/servidor como pgvector para vectores y `content: client` para el contenido. La otra opción es una base vectorial dedicada.',
          },
          {
            title: 'Error 2: tratar a txtai como "solo" una base de datos vectorial',
            content: 'Evaluar txtai únicamente por la calidad de la búsqueda ANN pasa por alto la mayor parte de lo que ofrece el paquete. Pipelines, flujos de trabajo, agentes y construcción de grafos de conocimiento son módulos centrales, no añadidos — una comparación justa también los sopesa frente a montar por separado una base de datos vectorial más LangChain, LlamaIndex u otro framework similar.',
          },
          {
            title: 'Error 3: asumir que NeuML ya vende una versión alojada',
            content: 'La biblioteca de código abierto no tiene coste de licencia. NeuML ofrece consultoría de pago en torno a la pila txtai y, según su propia documentación, está desarrollando un producto alojado independiente llamado txtai.cloud — pero esa oferta todavía no es un producto entregado y con precio listo para evaluar.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          { q: '¿Es gratis usar txtai?', a: 'Sí. txtai es de código abierto bajo la licencia Apache 2.0, sin límite de uso ni coste de licencia para la biblioteca en sí. NeuML, la empresa que la mantiene, vende consultoría de IA de pago y desarrolla por separado un producto alojado llamado txtai.cloud, que todavía no se ha lanzado.' },
          { q: '¿txtai necesita un servidor de base de datos separado?', a: 'No. txtai ejecuta su índice vectorial dentro de tu proceso de Python. Por defecto es un índice Faiss que guardas en archivos locales; `content=True` añade un almacén SQLite. No hay servidor que desplegar salvo que decidas ejecutar la API de txtai.' },
          { q: '¿Qué backends ANN soporta txtai además de Faiss?', a: 'Faiss es el predeterminado. También hay HNSW, Annoy, pgvector, sqlite-vec, Milvus Lite, GGML, NumPy, Torch, RaBitQ, turbovec y zvec, que se eligen con `backend`. Varios requieren el extra `txtai[ann]`.' },
          { q: '¿En qué se diferencia txtai de Chroma?', a: 'Ambos pueden funcionar en modo embebido. Además, txtai incluye pipelines de RAG, agentes y workflows multimodelo en el mismo paquete, y puede servirse mediante una API REST o MCP.' },
          { q: '¿En qué se diferencia txtai de Qdrant?', a: 'Qdrant es un servicio de base de datos vectorial dedicado, diseñado para correr como proceso propio (vía Docker o un endpoint gestionado en la nube) y ser consultado por muchos clientes a la vez. txtai corre embebido dentro de un único proceso de aplicación, cambiando esa concurrencia y escalado horizontal por cero sobrecarga de despliegue.' },
          { q: '¿txtai soporta generación aumentada por recuperación (RAG)?', a: 'Sí. El pipeline `RAG` combina un índice `Embeddings` con un LLM local o por API, recupera los pasajes relevantes y genera una respuesta, opcionalmente con referencias al texto fuente. El contexto también puede venir de la web o de SQL.' },
          { q: '¿Puede txtai usar LLM locales en lugar de una API en la nube?', a: 'Sí. txtai carga modelos vía Hugging Face Transformers, llama.cpp (formato GGUF), Ollama o vLLM para inferencia totalmente local, o enruta a OpenAI, Anthropic Claude o AWS Bedrock vía LiteLLM cuando se prefiere un modelo por API — la misma interfaz de pipeline `LLM`/`RAG` cubre ambos casos.' },
          { q: '¿txtai soporta agentes de IA?', a: 'Sí. Los agentes de txtai conectan embeddings, pipelines y workflows para tareas de varios pasos. Usan smolagents por defecto, con Pydantic AI como opción, y admiten `agents.md` y `skill.md`.' },
          { q: '¿Bajo qué licencia se publica txtai?', a: 'Apache License 2.0, que permite uso comercial, modificación y redistribución sin regalías — la misma licencia permisiva que usan Chroma y Qdrant.' },
          { q: '¿Quién mantiene txtai?', a: 'txtai es desarrollado y mantenido por NeuML, una empresa fundada por David Mezzetti. NeuML ofrece consultoría de IA de pago en torno a la pila txtai además de mantener la biblioteca de código abierto.' },
          { q: '¿Puede txtai manejar grandes conjuntos de datos que no caben en una sola máquina?', a: 'No en el modo embebido por defecto, donde el índice vive en una sola máquina. txtai tiene un componente de clúster de API que divide un índice en shards, pero implica ejecutar servidores de API. Para grandes colecciones compartidas suele ser más sencilla una base vectorial dedicada.' },
          { q: '¿Es txtai una buena opción para un primer prototipo RAG?', a: 'Sí, especialmente para un desarrollador Python — toda la pila (índice, pipeline RAG y opcionalmente un LLM) se instala con un solo `pip install txtai` y corre en un único script, sin contenedor de base de datos que levantar antes de escribir la primera línea de lógica de aplicación.' },
          { q: '¿Cómo cargo archivos PDF u Office en txtai y obtengo citas?', a: 'Instala `pip install "txtai[pipeline-data]"`, extrae y divide los archivos con el pipeline `Textractor` e indexa los fragmentos con `Embeddings(content=True)`. Tú eliges el modelo de embeddings con `path`. El pipeline `RAG` puede devolver la referencia del pasaje utilizado.' },
          { q: '¿txtai admite búsqueda híbrida y consultas SQL?', a: 'Sí. `Embeddings(hybrid=True)` combina un índice por palabras clave (sparse) con el índice vectorial denso. Con `content=True` también puedes consultar con SQL, por ejemplo `select id, text, score from txtai where similar(\'query\')`, y filtrar campos guardados.' },
          { q: '¿Funciona txtai sin conexión, sin API de terceros?', a: 'Sí, con modelos locales. Los modelos de embeddings y LLM se descargan del Hugging Face Hub en el primer uso o se cargan desde una carpeta local. Después, la indexación y la búsqueda pueden ejecutarse en tu equipo; el texto solo sale a un proveedor externo si configuras un modelo por API.' },
          { q: '¿Se puede usar txtai en pruebas y CI?', a: 'Sí. Construye el índice dentro de la prueba con `Embeddings().index(data)` y no llames a `save`: no hay servicio de base de datos que arrancar. Fija el modelo y guarda su descarga en caché en CI para que las ejecuciones sean reproducibles.' },
          { q: '¿Cómo se despliega una aplicación hecha con txtai?', a: 'Distribúyelo dentro de tu aplicación Python o sírvelo: la API REST se ejecuta con `uvicorn "txtai.api:app"`, hay un servidor MCP y NeuML publica imágenes Docker para CPU y GPU. La documentación cubre también orquestación de contenedores y entornos serverless.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[neuml/txtai en GitHub](https://github.com/neuml/txtai) — repositorio, README e historial de versiones, Apache 2.0.',
          '[Documentación de txtai](https://neuml.github.io/txtai) — referencia de configuración de embeddings, pipelines, workflows, agentes y servidor API/MCP.',
          '[Notebooks de ejemplo de txtai](https://neuml.github.io/txtai/examples) — más de 70 notebooks sobre búsqueda, RAG, agentes y workflows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores modelos de embedding local para RAG en 2026](/es/power-local-llm/best-embedding-models-local-rag-2026) — elegir el modelo de embedding con el que txtai indexa.',
          '[Mejores herramientas RAG para documentos empresariales](/es/power-local-llm/best-rag-tools-for-business-documents-2026) — plataformas de chat documental comparadas para lectores que prefieren una interfaz a una biblioteca.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local al que pertenece este artículo.',
          '[Mejor base de datos vectorial 2026: Qdrant vs Pinecone vs Weaviate vs Chroma](/es/local-llms/best-vector-database) — servicios de bases de datos vectoriales independientes para cuando un índice embebido no basta.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-pt.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: 'Desenvolvedores Python avaliando um banco de dados vetorial embutido com biblioteca RAG em vez de operar um banco de dados vetorial separado mais um framework de orquestração à parte',
    primaryTerm: 'txtai',
    title: 'txtai: o banco de dados vetorial embutido que dispensa servidor',
    seoTitle: 'txtai: banco vetorial embutido, sem servidor',
    intro: 'A maioria das stacks RAG combina três peças separadas: um banco de dados vetorial rodando como serviço próprio, um pipeline de embeddings e um framework para orquestrar as chamadas ao LLM. O txtai reúne as três em um único pacote Python que roda no mesmo processo, sem servidor para implantar.',
    metaDescription: 'txtai é uma biblioteca Python de código aberto (Apache 2.0) que combina banco de dados vetorial embutido, pipelines RAG e workflows de LLM em um único pacote, sem servidor separado.',
    readTime: '12 min de leitura',
    targetKeywords: [
      'txtai análise',
      'txtai vs chroma',
      'banco de dados vetorial embutido python',
      'txtai tutorial',
      'txtai vs qdrant',
      'banco de dados vetorial in-process',
    ],
    leadAnswerBlock: 'txtai é uma biblioteca Python gratuita e de código aberto (Apache 2.0) que combina banco de dados vetorial, busca semântica, pipelines RAG e workflows de LLM em um único pacote — ela roda embutida dentro do processo da aplicação, como o SQLite, em vez de exigir um servidor de banco de dados separado.',
    quickAnswerTop: {
      pt: {
        question: 'O txtai exige um servidor de banco de dados separado?',
        answer: 'Não. O txtai executa o índice vetorial dentro do seu processo Python, assim como o SQLite é embutido em um aplicativo. Por padrão é um índice Faiss mantido pelo seu programa e gravado em disco com `embeddings.save()`. Um armazenamento de conteúdo em SQLite é adicionado com `content=True`.',
        bullets: [
          'pip install txtai — um único pacote, sem Docker nem processo servidor',
          'Backend ANN padrão: Faiss; outras opções incluem HNSW, Annoy, pgvector e Milvus Lite',
          'Armazenar conteúdo é opcional: `content=True` grava o texto em SQLite por padrão',
          'Licença Apache 2.0, mantido pela NeuML (criador David Mezzetti)',
          `${starsFor('pt')('txtai')} estrelas no GitHub`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'Resumo', anchor: 'tldr' },
      { label: 'O que é o txtai?', anchor: 'what-is-txtai' },
      { label: 'Como funciona a arquitetura embutida?', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai vs. um banco de dados vetorial independente', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'O txtai suporta RAG e agentes?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'Quais LLMs funcionam com o txtai?', anchor: 'which-llms-work-with-txtai' },
      { label: 'Como configurar o txtai?', anchor: 'how-do-you-set-up-txtai' },
      { label: 'Para quem o txtai é indicado?', anchor: 'who-should-use-txtai' },
      { label: 'txtai vs. alternativas', anchor: 'txtai-vs-alternatives' },
      { label: 'Erros comuns', anchor: 'common-mistakes' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Resumo — txtai em 2026',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai é uma biblioteca Python gratuita e de código aberto (Apache 2.0) que reúne banco de dados vetorial, busca semântica, pipelines RAG e orquestração de LLM em um pacote embutido, sem servidor separado.' },
          { type: 'plain-terms', text: 'Em vez de rodar o Chroma ou o Qdrant como serviço em segundo plano e adicionar um framework separado por cima, você instala o txtai com pip e obtém o armazenamento vetorial, a busca e a lógica de RAG dentro do próprio programa Python — do mesmo jeito que o SQLite vive dentro de um app em vez de rodar como seu próprio servidor de banco de dados.' },
        ],
        items: [
          'Licença Apache 2.0, gratuita e de código aberto, sem camada paga separada para a biblioteca em si',
          'Embutido por padrão: índice Faiss no seu processo e SQLite opcional para o conteúdo, salvos como arquivos locais',
          'Um único pacote cobre busca vetorial, RAG, agentes e workflows multimodelo — não apenas armazenamento vetorial',
          'Construído sobre Hugging Face Transformers, Sentence Transformers e FastAPI; requer Python 3.11+',
          'Suporta tanto LLMs locais (Hugging Face, llama.cpp, Ollama, vLLM) quanto modelos por API (OpenAI, Claude, AWS Bedrock via LiteLLM)',
          'Mantido pela NeuML (criador David Mezzetti); a oferta hospedada txtai.cloud ainda está em construção',
        ],
        callouts: [
          { type: 'note', text: 'O txtai troca a escalabilidade horizontal de um serviço de banco de dados vetorial dedicado por zero sobrecarga de implantação. Essa troca faz sentido para aplicações de nó único e prototipagem — não para conjuntos de dados que precisam ser distribuídos entre várias máquinas.' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'O que é o txtai?',
        content: 'txtai é um framework Python de código aberto (licença Apache 2.0, github.com/neuml/txtai) para busca semântica, orquestração de LLM e workflows de modelos de linguagem, construído e mantido pela NeuML. Seu componente central é um banco de dados de embeddings — descrito na própria documentação como uma união de índices vetoriais (densos e esparsos), redes de grafos e bancos de dados relacionais em um único objeto.',
        items: [
          'Busca vetorial: embeddings densos e esparsos, filtragem SQL, modelagem de tópicos, análise de grafos e indexação multimodal (texto, documentos, áudio, imagens, vídeo) em um único índice',
          'Pipelines: wrappers prontos em torno de modelos de linguagem para perguntas e respostas, resumo, tradução, transcrição e rotulagem de texto',
          'Workflows: encadeiam vários pipelines em um único job de processamento, de um script simples de dois passos a um processo em lote multimodelo',
          'Agentes: agentes autônomos que combinam embeddings, pipelines e workflows; usam smolagents por padrão, com Pydantic AI como opção',
          'APIs e bindings: um serviço REST/FastAPI mais um servidor Model Context Protocol (MCP), com bindings de cliente para JavaScript, Java, Rust e Go',
          'Mais de 70 notebooks de exemplo cobrindo o framework de ponta a ponta, mantidos junto com a biblioteca principal',
        ],
        note: 'A NeuML também oferece serviços de consultoria de IA pagos em torno da stack txtai e está desenvolvendo um produto hospedado separado, o txtai.cloud, ainda não lançado. A biblioteca de código aberto em si não tem custo de licença nem limite de uso. Versão mais recente: v9.15.0, publicada em 23 de novembro de 2026. O repositório foi atualizado pela última vez em 12 de dezembro de 2026.',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'Como funciona a arquitetura embutida do txtai?',
        content: '**O objeto `Embeddings` do txtai mantém o índice vetorial dentro do seu processo Python e o salva em arquivos locais, sem conversar com um serviço de banco de dados separado.** Por padrão o índice usa Faiss. O armazenamento de conteúdo fica desligado até você definir `content=True`, que adiciona um banco SQLite local. É o mesmo modelo embutido do SQLite, diferente de um banco cliente/servidor como o PostgreSQL.',
        items: [
          'Backend ANN (configuração `backend`): Faiss por padrão; HNSW, Annoy e pgvector são suportados como alternativas intercambiáveis sem alterar o restante do código',
          'Armazenamento de conteúdo (configuração `content`): SQLite por padrão quando habilitado; suporta DuckDB ou um banco de dados cliente/servidor via URL de conexão para equipes que ultrapassam um único arquivo',
          'Armazenamento de objetos: armazenamento binário opcional para imagens ou objetos serializados (pickle) arbitrários, sobre o mesmo índice de embeddings',
          'Persistência: `embeddings.save(path)` grava o índice e o banco em disco como um diretório portátil; `embeddings.load(path)` o reabre em um novo processo sem etapa de importação/exportação',
          'Nenhum processo servidor para iniciar, monitorar ou corrigir — o índice vive e morre com o próprio processo da aplicação, assim como um cache em memória ou baseado em arquivo',
        ],
        note: 'Esta é a decisão de arquitetura que sustenta tudo o mais nesta análise: o txtai não é um cliente leve para um banco de dados rodando em outro lugar. O banco de dados é a própria biblioteca.',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'Em que o txtai é diferente de um banco de dados vetorial independente?',
        content: '**Qdrant, Weaviate e Milvus normalmente rodam como serviço próprio — um contêiner ou endpoint gerenciado ao qual sua aplicação se conecta pela rede.** O txtai, em vez disso, roda dentro do processo que o chama, de forma parecida com a diferença entre SQLite e PostgreSQL: sem string de conexão, sem processo separado para manter vivo, sem salto de rede entre o código e o índice.',
        subsections: [
          {
            title: 'O que se ganha ao embutir o banco de dados',
            content: 'Zero infraestrutura para provisionar — sem contêiner Docker, sem endpoint gerenciado na nuvem, sem pool de conexões. Implantar é copiar um diretório. Para aplicações de nó único, ferramentas de linha de comando, apps desktop ou protótipos, isso remove toda uma superfície operacional (disponibilidade, autenticação, latência de rede) que um banco de dados vetorial independente introduz mesmo em pequena escala.',
          },
          {
            title: 'O que se abre mão em troca',
            content: 'Um serviço de banco de dados vetorial independente pode ser consultado simultaneamente por muitos processos independentes, escalado horizontalmente entre máquinas e gerenciado com ferramentas de operações dedicadas (backups, réplicas, controle de acesso) separadas do ciclo de vida de qualquer aplicação específica. Um índice embutido fica restrito ao processo que o abriu — gravações concorrentes de múltiplos processos não são o caso de uso padrão, e coleções muito grandes que precisam ser distribuídas entre nós superam o que um índice de arquivo único comporta.',
          },
        ],
        callouts: [
          { type: 'note', text: 'O Chroma também tem modo embutido. O txtai é embutido por padrão, mas outros processos podem acessá-lo pela API REST ou MCP, que você então executa como serviço.' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'O txtai suporta RAG e agentes de IA?',
        content: 'Sim — geração aumentada por recuperação (RAG) e agentes autônomos são casos de uso centrais no txtai, não recursos anexados a um armazenamento vetorial.',
        items: [
          'RAG: o pipeline `RAG` une um índice `Embeddings` a um LLM, recupera os trechos relevantes e gera uma resposta; também pode devolver referências ao texto de origem. O contexto pode vir ainda da web ou de SQL',
          'Agentes: conectam embeddings, pipelines, workflows e outros agentes em tarefas de várias etapas; usam smolagents por padrão (Pydantic AI opcional) e aceitam `agents.md` e `skill.md`. Instalação: `pip install "txtai[agent]"`',
          'Workflows: os pipelines se encadeiam em jobs lineares ou ramificados — por exemplo, extrair texto, dividi-lo em blocos, gerar embeddings e depois resumir cada bloco — sem escrever manualmente o código de ligação',
          'Grafos de conhecimento: a extração de entidades guiada por LLM pode construir um grafo semântico sobre um índice de embeddings, somando análise de relações à busca por similaridade simples',
        ],
        note: 'O RAG é um pipeline entre vários no txtai. Se um projeto precisa apenas "buscar nos meus documentos e perguntar a um LLM sobre eles", o txtai representa uma superfície de aprendizado maior do que uma ferramenta dedicada de chat com documentos — mas o mesmo pacote também cobre agentes e workflows multimodelo caso o projeto cresça nessa direção.',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'Quais LLMs funcionam com o txtai?',
        content: '**O txtai suporta modelos locais e modelos baseados em API pelas mesmas interfaces de pipeline `LLM` e `RAG` — alternar entre eles é uma mudança de configuração, não uma reescrita de código.**',
        rows: [
          { 'Caminho': 'Hugging Face Transformers', 'Tipo': 'Local', 'Nota': 'Qualquer LLM causal do Hugging Face Hub ou um caminho local' },
          { 'Caminho': 'llama.cpp', 'Tipo': 'Local', 'Nota': 'Modelos quantizados em formato GGUF, CPU ou GPU' },
          { 'Caminho': 'Ollama', 'Tipo': 'Local', 'Nota': 'Via LiteLLM (`ollama/model`) ou sua API compatível com OpenAI' },
          { 'Caminho': 'vLLM', 'Tipo': 'Local / autogerenciado', 'Nota': 'Via sua API compatível com OpenAI' },
          { 'Caminho': 'LiteLLM', 'Tipo': 'API', 'Nota': 'Roteia para OpenAI, Anthropic Claude, AWS Bedrock e outros' },
        ],
        columns: ['Caminho', 'Tipo', 'Nota'],
        note: 'O exemplo de início rápido de RAG do txtai carrega um modelo Hugging Face pelo caminho (por exemplo, `Qwen/Qwen3-0.6B`) diretamente no pipeline `RAG` junto ao índice de embeddings — nenhum servidor de LLM separado é necessário, a menos que se opte por rodar um por motivos de throughput.',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: 'Como configurar o txtai?',
        content: 'Ter um índice de busca semântica funcionando leva um `pip install` e algumas linhas de Python — não há contêiner para configurar antes.',
        numberedItems: [
          'Instalar Python 3.11 ou posterior, depois o pacote: `pip install txtai`. Use `pip install "txtai[pipeline-data]"` se também precisar de extração de documentos (PDF, DOCX, HTML) para RAG.',
          'Criar um índice de embeddings em um script Python: `import txtai`, depois `embeddings = txtai.Embeddings()`.',
          'Indexe uma lista de documentos: `embeddings.index(["Correct", "Not what we hoped"])`. `index` cria um índice novo e substitui o anterior; use `embeddings.upsert()` para adicionar ou atualizar entradas.',
          'Executar uma busca semântica: `embeddings.search("positive", 1)` retorna as correspondências mais próximas por significado, não por sobreposição de palavras-chave.',
          'Persistir o índice para reutilização: `embeddings.save("index_path")` grava em disco; reabrir depois com `embeddings.load("index_path")` — sem necessidade de reindexar entre execuções.',
          'Para uma API web em vez de um script embutido: definir um `app.yml` mínimo com um modelo `embeddings.path`, depois servir: `CONFIG=app.yml uvicorn "txtai.api:app"` e consultar via HTTP com `curl`. O servidor de API exige `pip install "txtai[api]"`.',
        ],
        codeBlock: `import txtai

# Criar um índice de embeddings (Faiss + armazenamento local por padrão)
embeddings = txtai.Embeddings()

# Indexar texto — cada string vira uma entrada pesquisável
embeddings.index(["Correct", "Not what we hoped"])

# Busca semântica — encontra significado, não só palavras-chave
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — o índice 0 ("Correct") é o mais próximo

# Persistir em disco para reutilização após reiniciar o processo
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'O exemplo mínimo do txtai precisa de GPU?', a: 'Não. O modelo de embeddings padrão (`sentence-transformers/all-MiniLM-L6-v2`) e o backend ANN Faiss rodam ambos em CPU. Uma GPU acelera a geração de embeddings e a inferência de LLM em maior escala, mas não é necessária para seguir esta configuração.' },
          { q: 'Como adicionar geração aumentada por recuperação a esta configuração?', a: 'Crie o índice com `txtai.Embeddings(content=True)` para o pipeline ler o texto armazenado, passe-o para `txtai.RAG(embeddings, "model-name")` com um `template` que contenha `{question}` e `{context}`, e chame `rag("sua pergunta")`.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'Para quem o txtai é indicado?',
        content: '**Use o txtai quando quiser uma única dependência Python para busca, RAG e agentes sem infraestrutura para operar — evite quando precisar de um armazenamento vetorial escalável horizontalmente para muitas aplicações independentes.**',
        subsections: [
          {
            title: 'Use o txtai se',
            list: [
              'Você está construindo uma aplicação Python de nó único, uma ferramenta de linha de comando ou um app desktop e quer busca vetorial sem implantar um serviço de banco de dados',
              'RAG, agentes e workflows multimodelo devem vir de um único pacote, em vez de combinar um banco de dados vetorial com um framework de orquestração separado',
              'Seu índice cabe em uma única máquina; quantos vetores são depende da dimensão, das configurações do índice e da RAM disponível',
              'Prototipagem é a prioridade e a decisão de "qual serviço de banco de dados vetorial implantar" pode ser adiada até o projeto se provar',
            ],
          },
          {
            title: 'Evite o txtai se',
            list: [
              'Você precisa de um armazenamento vetorial consultado simultaneamente por muitos serviços ou aplicações independentes — essa é a função de um banco de dados cliente/servidor, não de um embutido',
              'Sua coleção precisa ser distribuída entre várias máquinas porque excede o que um único nó comporta em memória ou disco',
              'Você quer um construtor de workflows visual, sem código — o txtai é uma biblioteca Python code-first, sem tela de arrastar e soltar',
              'Você precisa de garantias de serviço gerenciado (SLA, ferramentas de operações dedicadas, controle de acesso separado da aplicação) que hoje só um provedor de banco de dados vetorial hospedado oferece',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: 'Veredito: escolha o txtai quando a restrição for "uma aplicação Python, uma máquina, operação mínima". Escolha um banco de dados vetorial independente (Qdrant, Weaviate, Milvus) quando a restrição for "muitos serviços precisam consultar o mesmo índice, em escala, desde o primeiro dia".' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai vs. Chroma, Qdrant e LlamaIndex',
        content: 'Essas quatro ferramentas resolvem problemas parecidos, mas diferentes: txtai e Chroma trazem um armazenamento vetorial, o Qdrant é um serviço de banco de dados dedicado e o LlamaIndex é um framework de orquestração com um armazenamento simples por padrão, geralmente combinado com um externo.',
        columns: ['Ferramenta', 'Arquitetura', 'Implantação', 'Licença', 'Ideal para'],
        rows: [
          { 'Ferramenta': '[txtai](https://github.com/neuml/txtai)', 'Arquitetura': 'BD vetorial embutido + RAG/agentes', 'Implantação': 'In-process, sem servidor', 'Licença': 'Apache 2.0', 'Ideal para': 'RAG e agentes Python em um pacote' },
          { 'Ferramenta': '[Chroma](https://www.trychroma.com)', 'Arquitetura': 'Banco de dados vetorial', 'Implantação': 'Modo embutido ou servidor', 'Licença': 'Apache 2.0', 'Ideal para': 'Armazenamento vetorial de prototipagem simples' },
          { 'Ferramenta': '[Qdrant](https://qdrant.tech)', 'Arquitetura': 'Banco de dados vetorial', 'Implantação': 'Servidor (Docker/nuvem)', 'Licença': 'Apache 2.0', 'Ideal para': 'Busca de produção multi-cliente' },
          { 'Ferramenta': '[LlamaIndex](https://llamaindex.ai)', 'Arquitetura': 'Framework RAG/orquestração', 'Implantação': 'Armazenamento em memória ou externo', 'Licença': 'MIT', 'Ideal para': 'Conectores de dados sobre qualquer BD vetorial' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns ao avaliar o txtai',
        content: 'Esses erros vêm de aplicar suposições sobre bancos de dados vetoriais baseados em servidor a uma biblioteca com um modelo de implantação fundamentalmente diferente.',
        subsections: [
          {
            title: 'Erro 1: esperar que o txtai escale como um banco de dados vetorial hospedado de fábrica',
            content: 'Um índice embutido fica preso ao processo e à máquina que o abriram. Se muitas instâncias precisam consultar o mesmo índice em crescimento, é preciso um arranjo compartilhado: o servidor de API do txtai, ou backends cliente/servidor como pgvector para vetores e `content: client` para conteúdo. A outra opção é um banco vetorial dedicado.',
          },
          {
            title: 'Erro 2: tratar o txtai como "apenas" um banco de dados vetorial',
            content: 'Avaliar o txtai só pela qualidade da busca ANN ignora a maior parte do que o pacote oferece. Pipelines, workflows, agentes e construção de grafos de conhecimento são módulos centrais, não adicionais — uma comparação justa também os pesa contra montar separadamente um banco de dados vetorial mais LangChain, LlamaIndex ou framework semelhante.',
          },
          {
            title: 'Erro 3: presumir que a NeuML já vende uma versão hospedada',
            content: 'A biblioteca de código aberto não tem custo de licença. A NeuML oferece consultoria paga em torno da stack txtai e, segundo sua própria documentação, está desenvolvendo um produto hospedado separado chamado txtai.cloud — mas essa oferta ainda não é um produto entregue e precificado para avaliar.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          { q: 'O txtai é gratuito?', a: 'Sim. O txtai é de código aberto sob a licença Apache 2.0, sem limite de uso nem custo de licença para a biblioteca em si. A NeuML, empresa que o mantém, vende consultoria de IA paga e desenvolve separadamente um produto hospedado chamado txtai.cloud, ainda não lançado.' },
          { q: 'O txtai exige um servidor de banco de dados separado?', a: 'Não. O txtai executa o índice vetorial dentro do seu processo Python. Por padrão é um índice Faiss que você salva em arquivos locais; `content=True` adiciona um armazenamento SQLite. Não há servidor para implantar, a menos que você decida rodar a API do txtai.' },
          { q: 'Quais backends ANN o txtai suporta além do Faiss?', a: 'O Faiss é o padrão. Há também HNSW, Annoy, pgvector, sqlite-vec, Milvus Lite, GGML, NumPy, Torch, RaBitQ, turbovec e zvec, escolhidos em `backend`. Vários exigem o extra `txtai[ann]`.' },
          { q: 'Em que o txtai é diferente do Chroma?', a: 'Os dois podem rodar em modo embutido. O txtai também reúne pipelines de RAG, agentes e workflows com vários modelos no mesmo pacote e pode ser servido por uma API REST ou MCP.' },
          { q: 'Em que o txtai é diferente do Qdrant?', a: 'O Qdrant é um serviço de banco de dados vetorial dedicado, projetado para rodar como processo próprio (via Docker ou endpoint gerenciado na nuvem) e ser consultado por muitos clientes ao mesmo tempo. O txtai roda embutido dentro de um único processo de aplicação, trocando essa concorrência e escala horizontal por zero sobrecarga de implantação.' },
          { q: 'O txtai suporta geração aumentada por recuperação (RAG)?', a: 'Sim. O pipeline `RAG` combina um índice `Embeddings` com um LLM local ou via API, recupera os trechos relevantes e gera uma resposta, com referências opcionais ao texto de origem. O contexto também pode vir da web ou de SQL.' },
          { q: 'O txtai pode usar LLMs locais em vez de uma API na nuvem?', a: 'Sim. O txtai carrega modelos via Hugging Face Transformers, llama.cpp (formato GGUF), Ollama ou vLLM para inferência totalmente local, ou roteia para OpenAI, Anthropic Claude ou AWS Bedrock via LiteLLM quando um modelo por API é preferido — a mesma interface de pipeline `LLM`/`RAG` cobre os dois casos.' },
          { q: 'O txtai suporta agentes de IA?', a: 'Sim. Os agentes do txtai conectam embeddings, pipelines e workflows em tarefas de várias etapas. Usam smolagents por padrão, com Pydantic AI como opção, e aceitam `agents.md` e `skill.md`.' },
          { q: 'Sob qual licença o txtai é distribuído?', a: 'Apache License 2.0, que permite uso comercial, modificação e redistribuição sem royalties — a mesma licença permissiva usada por Chroma e Qdrant.' },
          { q: 'Quem mantém o txtai?', a: 'O txtai é desenvolvido e mantido pela NeuML, empresa fundada por David Mezzetti. Além de manter a biblioteca de código aberto, a NeuML oferece consultoria de IA paga em torno da stack txtai.' },
          { q: 'O txtai consegue lidar com grandes conjuntos de dados que não cabem em uma máquina?', a: 'Não no modo embutido padrão, em que o índice fica em uma única máquina. O txtai tem um componente de cluster de API que divide o índice em shards, mas isso exige rodar servidores de API. Para grandes coleções compartilhadas, um banco vetorial dedicado costuma ser mais simples.' },
          { q: 'O txtai é uma boa escolha para um primeiro protótipo de RAG?', a: 'Sim, especialmente para um desenvolvedor Python — toda a stack (índice, pipeline RAG e, opcionalmente, um LLM) se instala com um único `pip install txtai` e roda em um único script, sem contêiner de banco de dados para levantar antes da primeira linha de lógica de aplicação.' },
          { q: 'Como carregar arquivos PDF ou Office no txtai e obter citações?', a: 'Instale `pip install "txtai[pipeline-data]"`, extraia e divida os arquivos com o pipeline `Textractor` e indexe os trechos com `Embeddings(content=True)`. Você escolhe o modelo de embeddings com `path`. O pipeline `RAG` pode devolver a referência do trecho usado.' },
          { q: 'O txtai oferece busca híbrida e consultas SQL?', a: 'Sim. `Embeddings(hybrid=True)` combina um índice por palavras-chave (sparse) com o índice vetorial denso. Com `content=True` também é possível consultar com SQL, por exemplo `select id, text, score from txtai where similar(\'query\')`, e filtrar campos armazenados.' },
          { q: 'O txtai funciona offline, sem API de terceiros?', a: 'Sim, com modelos locais. Os modelos de embeddings e LLM são baixados do Hugging Face Hub no primeiro uso ou carregados de uma pasta local. Depois, indexação e busca podem rodar na sua máquina; o texto só vai a um provedor externo se você configurar um modelo via API.' },
          { q: 'Dá para usar o txtai em testes e CI?', a: 'Sim. Crie o índice dentro do teste com `Embeddings().index(data)` sem chamar `save`, sem precisar subir um serviço de banco de dados. Fixe o modelo e guarde o download em cache no CI para manter as execuções reproduzíveis.' },
          { q: 'Como implantar um aplicativo feito com txtai?', a: 'Entregue-o junto com seu app Python ou sirva-o: a API REST roda com `uvicorn "txtai.api:app"`, há um servidor MCP e a NeuML publica imagens Docker para CPU e GPU. A documentação também cobre orquestração de contêineres e serverless.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[neuml/txtai no GitHub](https://github.com/neuml/txtai) — repositório, README e histórico de versões, Apache 2.0.',
          '[Documentação do txtai](https://neuml.github.io/txtai) — referência de configuração de embeddings, pipelines, workflows, agentes e servidor API/MCP.',
          '[Notebooks de exemplo do txtai](https://neuml.github.io/txtai/examples) — mais de 70 notebooks sobre busca, RAG, agentes e workflows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhores modelos de embedding local para RAG em 2026](/pt/power-local-llm/best-embedding-models-local-rag-2026) — escolhendo o modelo de embedding com o qual o txtai indexa.',
          '[Melhores ferramentas de RAG para documentos empresariais](/pt/power-local-llm/best-rag-tools-for-business-documents-2026) — plataformas de chat com documentos comparadas para quem prefere uma interface a uma biblioteca.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local ao qual este artigo pertence.',
          '[Melhor banco de dados vetorial 2026: Qdrant vs Pinecone vs Weaviate vs Chroma](/pt/local-llms/best-vector-database) — serviços de bancos de dados vetoriais independentes para quando um índice embutido não é suficiente.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-ja.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: '独立したベクトルデータベースと別のオーケストレーションフレームワークを組み合わせる代わりに、組み込み型ベクトルデータベース兼RAGライブラリを検討しているPython開発者',
    primaryTerm: 'txtai',
    title: 'txtai比較:サーバー不要の組み込みベクトルDB（Apache 2.0）',
    seoTitle: 'txtaiレビュー:サーバー不要の組み込みベクトルDB',
    intro: '多くのRAG構成は、独立したサービスとして動くベクトルデータベース、埋め込みパイプライン、LLM呼び出しを制御するフレームワークという3つの要素を組み合わせて作られる。txtaiはこの3つを1つのPythonパッケージにまとめ、別サーバーを立てずに同一プロセス内で動作させる。',
    metaDescription: 'txtaiはベクトルDB・RAGパイプライン・LLMワークフローを1パッケージに統合した無料のオープンソースPythonライブラリ（Apache 2.0）。別サーバー不要で動作する。',
    readTime: '12分で読了',
    targetKeywords: [
      'txtai レビュー',
      'txtai vs chroma',
      '組み込み ベクトルデータベース python',
      'txtai チュートリアル',
      'txtai vs qdrant',
      'in-process ベクトルデータベース',
    ],
    leadAnswerBlock: 'txtaiは、ベクトルデータベース、セマンティック検索、RAGパイプライン、LLMワークフローを1つのパッケージにまとめた無料・オープンソース（Apache 2.0）のPythonライブラリで、SQLiteのようにアプリケーションプロセス内に組み込まれて動作し、別のデータベースサーバーを必要としない。',
    quickAnswerTop: {
      ja: {
        question: 'txtaiは別のデータベースサーバーが必要ですか?',
        answer: 'いいえ。SQLiteがアプリに組み込まれるのと同じように、txtaiはベクトルインデックスをPythonプロセス内で動かします。既定ではプログラムが保持するFaissインデックスで、`embeddings.save()`でディスクに書き出します。`content=True`を指定するとSQLiteのコンテンツ保存が加わります。',
        bullets: [
          'pip install txtai — Docker もサーバープロセスも不要な単一パッケージ',
          '既定のANNバックエンドはFaiss。HNSW、Annoy、pgvector、Milvus Liteなども選択可能',
          'コンテンツ保存は任意で、`content=True`で本文をSQLiteに保存(既定)',
          'Apache 2.0ライセンス、NeuML(創業者David Mezzetti)が保守',
          `GitHubスター${starsFor('ja')('txtai')}`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'まとめ', anchor: 'tldr' },
      { label: 'txtaiとは何か?', anchor: 'what-is-txtai' },
      { label: '組み込みアーキテクチャの仕組み', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai vs 独立型ベクトルデータベース', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'txtaiはRAGとエージェントに対応しているか?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'txtaiで使えるLLMは?', anchor: 'which-llms-work-with-txtai' },
      { label: 'txtaiのセットアップ方法', anchor: 'how-do-you-set-up-txtai' },
      { label: 'txtaiはどんな人に向いているか?', anchor: 'who-should-use-txtai' },
      { label: 'txtai vs 代替ツール', anchor: 'txtai-vs-alternatives' },
      { label: 'よくある誤解', anchor: 'common-mistakes' },
      { label: 'よくある質問', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'まとめ — 2026年のtxtai',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtaiは、ベクトルデータベース、セマンティック検索、RAGパイプライン、LLMオーケストレーションを別サーバー不要の1パッケージにまとめた無料・オープンソース(Apache 2.0)のPythonライブラリである。' },
          { type: 'plain-terms', text: 'ChromaやQdrantをバックグラウンドサービスとして動かし別フレームワークを組み合わせる代わりに、txtaiをpipでインストールすれば、ベクトルストア・検索・RAGロジックが自分のPythonプログラム内にそのまま入る。SQLiteが独立したデータベースサーバーではなくアプリ内で動くのと同じ考え方だ。' },
        ],
        items: [
          'Apache 2.0ライセンス、無料でオープンソース。ライブラリ自体に有料プランはない',
          '既定で組み込み型:プロセス内のFaissインデックスと任意のSQLiteコンテンツ保存をローカルファイルに保存',
          'ベクトル検索だけでなく、RAG、エージェント、マルチモデルワークフローを1パッケージでカバー',
          'Hugging Face Transformers、Sentence Transformers、FastAPIを基盤に構築。Python 3.11以上が必要',
          'ローカルLLM(Hugging Face、llama.cpp、Ollama、vLLM)とAPIベースモデル(OpenAI、Claude、AWS Bedrock、LiteLLM経由)の両方に対応',
          'NeuML(創業者David Mezzetti)が保守。ホスト型サービスtxtai.cloudは構築中です',
        ],
        callouts: [
          { type: 'note', text: 'txtaiは専用ベクトルDBサービスが持つ水平スケーラビリティと引き換えに、デプロイの手間をゼロにしている。シングルノードのアプリケーションやプロトタイピングには適するが、複数マシンへの分散が必要なデータセットには向かない。' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'txtaiとは何か?',
        content: 'txtaiは、セマンティック検索、LLMオーケストレーション、言語モデルワークフローのためのオープンソースPythonフレームワーク(Apache 2.0ライセンス、github.com/neuml/txtai)で、NeuMLが開発・保守している。中核となるのはembeddingsデータベースで、公式ドキュメントではベクトルインデックス(密・疎)、グラフネットワーク、リレーショナルデータベースを1つのオブジェクトに統合したものと説明されている。',
        items: [
          'ベクトル検索:密・疎の埋め込み、SQLフィルタリング、トピックモデリング、グラフ解析、マルチモーダルインデックス(テキスト、文書、音声、画像、動画)を1つのインデックスで実現',
          'パイプライン:質問応答、要約、翻訳、文字起こし、テキスト分類向けの言語モデルのラッパーが用意されている',
          'ワークフロー:複数のパイプラインを1つの処理ジョブに連結。シンプルな2ステップスクリプトからマルチモデルのバッチ処理まで対応',
          'エージェント:埋め込み・パイプライン・ワークフローを組み合わせる自律エージェント。既定はsmolagentsで、Pydantic AIも選択可能',
          'APIとバインディング:REST/FastAPIサービスに加えてModel Context Protocol(MCP)サーバーを提供。JavaScript、Java、Rust、Go向けクライアントバインディングもある',
          '70以上のサンプルノートブックがフレームワーク全体を網羅し、コアライブラリと並行して保守されている',
        ],
        note: 'NeuMLはtxtaiスタックを軸にした有料AIコンサルティングも提供しており、まだ提供開始前のホスト型製品txtai.cloudも別途開発している。オープンソースライブラリ自体にライセンス料や利用上限はない。最新版はv9.15.0(2026年11月23日公開)、リポジトリの最終更新は2026年12月12日です。',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'txtaiの組み込みアーキテクチャはどう動くのか?',
        content: '**txtaiの`Embeddings`オブジェクトは、ベクトルインデックスをPythonプロセス内に保持してローカルファイルに保存し、別のデータベースサービスとは通信しません。** 既定のインデックスはFaissです。コンテンツ保存は`content=True`を指定するまで無効で、指定するとローカルのSQLiteが加わります。PostgreSQLのようなクライアント・サーバー型ではなく、SQLiteと同じ組み込み方式です。',
        items: [
          'ANNバックエンド(`backend`設定):デフォルトはFaiss。HNSW、Annoy、pgvectorは他のコードを変更せずに切り替えられる代替バックエンドとして利用可能',
          'コンテンツストレージ(`content`設定):有効化時のデフォルトはSQLite。1ファイルの規模を超えるチームには接続URL経由のDuckDBまたはクライアント/サーバー型データベースも選択できる',
          'オブジェクトストレージ:同じembeddingsインデックス上に構築される、画像や任意のpickleオブジェクト向けのオプションのバイナリストレージ',
          '永続化:`embeddings.save(path)`でインデックスとデータベースを可搬なディレクトリとしてディスクに書き出し、`embeddings.load(path)`で新しいプロセスからインポート/エクスポート不要で再度開ける',
          '起動・監視・パッチ適用が必要なサーバープロセスは存在しない — インデックスはインメモリキャッシュやファイルベースのキャッシュと同様、自アプリケーションプロセスの生存期間と一致する',
        ],
        note: 'これが、このレビュー全体の土台となる設計判断だ。txtaiは他所で動くデータベースへの薄いクライアントではない。データベースそのものがライブラリなのだ。',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'txtaiは独立型ベクトルデータベースとどう違うのか?',
        content: '**Qdrant、Weaviate、Milvusは通常、独自のサービス — コンテナやマネージドエンドポイント — として動き、アプリケーションはネットワーク経由で接続する。** txtaiは代わりに呼び出し元のプロセス内で動作する。SQLiteとPostgreSQLの違いに近く、接続文字列も不要、生かし続ける別プロセスも不要、コードとインデックス間のネットワークホップも発生しない。',
        subsections: [
          {
            title: '組み込み型で得られるもの',
            content: '構築すべきインフラがゼロになる — Dockerコンテナもマネージドクラウドエンドポイントもコネクションプーリングも不要。デプロイはディレクトリのコピーで完結する。シングルノードのアプリケーション、CLIツール、デスクトップアプリ、プロトタイプにとって、独立型ベクトルデータベースが小規模でも持ち込む運用面(稼働監視、認証、ネットワーク遅延)を丸ごと取り除ける。',
          },
          {
            title: '引き換えに失うもの',
            content: '独立型ベクトルデータベースサービスは、多数の独立したプロセスから同時に問い合わせられ、複数マシンに水平スケールでき、個々のアプリケーションのライフサイクルとは切り離された専用の運用ツール(バックアップ、レプリカ、アクセス制御)で管理できる。組み込み型インデックスは開いたプロセスに紐づいており、複数プロセスからの同時書き込みはデフォルトの想定用途ではなく、複数ノードへの分散が必要な非常に大きなコレクションは単一ファイルのインデックスの限界を超える。',
          },
        ],
        callouts: [
          { type: 'note', text: 'Chromaにも組み込みモードがあります。txtaiも既定は組み込み型ですが、REST APIやMCP APIをサービスとして動かせば、他のプロセスから利用できます。' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'txtaiはRAGとAIエージェントに対応しているか?',
        content: 'はい — Retrieval-Augmented Generation(RAG)と自律エージェントは、ベクトルストアに後付けされた機能ではなく、txtaiの中核的なユースケースである。',
        items: [
          'RAG:`RAG`パイプラインは`Embeddings`インデックスとLLMを組み合わせ、関連箇所を取得して回答を生成します。出典テキストへの参照を返すこともできます。WebやSQLもコンテキストの取得元になります',
          'エージェント:埋め込み・パイプライン・ワークフロー・他のエージェントをつなぎ、多段階のタスクを進めます。既定はsmolagents(Pydantic AIは任意)で、`agents.md`と`skill.md`に対応。`pip install "txtai[agent]"`で導入します',
          'ワークフロー:テキスト抽出、チャンク分割、埋め込み、各チャンクの要約といった処理を、つなぎのコードを手書きすることなく線形または分岐したジョブとして連結できる',
          'ナレッジグラフ:LLMによるエンティティ抽出でembeddingsインデックス上にセマンティックグラフを構築し、単純な類似検索に関係性分析を加えられる',
        ],
        note: 'txtaiにおいてRAGは複数あるパイプラインの1つに過ぎない。「自分の文書を検索してLLMに質問する」だけが目的なら、txtaiは専用のドキュメントチャットツールより学習コストが大きい。ただしプロジェクトがエージェントやマルチモデルワークフローへ拡大した場合も同じパッケージでカバーできる。',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'txtaiで使えるLLMは?',
        content: '**txtaiは`LLM`と`RAG`という同じパイプラインインターフェースでローカルモデルとAPIベースモデルの両方に対応する — 切り替えはコードの書き直しではなく設定変更で済む。**',
        rows: [
          { '方式': 'Hugging Face Transformers', 'タイプ': 'ローカル', '備考': 'Hugging Face Hub上または任意のローカルパスのCausal LM' },
          { '方式': 'llama.cpp', 'タイプ': 'ローカル', '備考': 'GGUF形式の量子化モデル、CPUまたはGPU' },
          { '方式': 'Ollama', 'タイプ': 'ローカル', '備考': 'LiteLLM(`ollama/model`)またはOpenAI互換API経由' },
          { '方式': 'vLLM', 'タイプ': 'ローカル/セルフホスト', '備考': 'OpenAI互換API経由' },
          { '方式': 'LiteLLM', 'タイプ': 'API', '備考': 'OpenAI、Anthropic Claude、AWS Bedrockなどへルーティング' },
        ],
        columns: ['方式', 'タイプ', '備考'],
        note: 'txtaiのRAGクイックスタート例は、Hugging Faceモデルをパス文字列(例:`Qwen/Qwen3-0.6B`)で指定し、embeddingsインデックスと並べて`RAG`パイプラインに直接読み込む。スループットを重視して意図的に運用する場合を除き、別のLLMサーバーは不要だ。',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: 'txtaiのセットアップ方法は?',
        content: 'セマンティック検索インデックスを動かすには、`pip install`と数行のPythonコードだけで十分だ。事前にコンテナを設定する必要はない。',
        numberedItems: [
          'Python 3.11以上をインストールし、パッケージをインストールする:`pip install txtai`。RAG用に文書抽出(PDF、DOCX、HTML)も必要なら`pip install "txtai[pipeline-data]"`を使う。',
          'Pythonスクリプトでembeddingsインデックスを作成する:`import txtai`のあと`embeddings = txtai.Embeddings()`。',
          '文書のリストをインデックス化します:`embeddings.index(["Correct", "Not what we hoped"])`。`index`は新しいインデックスを作り、以前のものを置き換えます。追加や更新には`embeddings.upsert()`を使います。',
          'セマンティック検索を実行する:`embeddings.search("positive", 1)`はキーワードの一致ではなく意味的に最も近い結果を返す。',
          'インデックスを永続化して再利用する:`embeddings.save("index_path")`でディスクに書き出し、後で`embeddings.load("index_path")`で開き直せば実行間の再インデックスは不要。',
          '組み込みスクリプトではなくWeb APIとして使う場合:`embeddings.path`モデルを指定した最小限の`app.yml`を定義し、`CONFIG=app.yml uvicorn "txtai.api:app"`で提供、`curl`でHTTP経由に問い合わせる。 APIサーバーには`pip install "txtai[api]"`が必要です。',
        ],
        codeBlock: `import txtai

# embeddingsインデックスを作成(デフォルトはFaiss + ローカルストレージ)
embeddings = txtai.Embeddings()

# テキストをインデックス化 — 各文字列が検索可能なエントリになる
embeddings.index(["Correct", "Not what we hoped"])

# セマンティック検索 — キーワード一致ではなく意味を検索
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — インデックス0("Correct")が最も近い

# プロセス再起動後も使えるようディスクに保存
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'txtaiの最小構成例にGPUは必要か?', a: '不要。デフォルトの埋め込みモデル(`sentence-transformers/all-MiniLM-L6-v2`)とFaiss ANNバックエンドはどちらもCPUで動作する。大規模になると埋め込み生成やLLM推論をGPUで高速化できるが、このセットアップを試すだけなら不要だ。' },
          { q: 'このセットアップにRetrieval-Augmented Generationを追加するには?', a: '保存した本文をパイプラインが読めるように`txtai.Embeddings(content=True)`でインデックスを作り、`{question}`と`{context}`を含む`template`を指定した`txtai.RAG(embeddings, "model-name")`に渡して、`rag("質問")`を呼び出します。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'txtaiはどんな人に向いているか?',
        content: '**検索・RAG・エージェントをインフラなしで1つのPython依存関係にまとめたい場合はtxtaiを使う。多数の独立アプリケーションから水平スケール可能なベクトルストアが必要な場合は避けるべきだ。**',
        subsections: [
          {
            title: 'txtaiが向いているケース',
            list: [
              'シングルノードのPythonアプリケーション、CLIツール、デスクトップアプリを構築中で、データベースサービスをデプロイせずにベクトル検索を使いたい',
              'ベクトルデータベースと別のオーケストレーションフレームワークを組み合わせるのではなく、RAG・エージェント・マルチモデルワークフローを1つのパッケージから得たい',
              'インデックスが1台のマシンに収まる場合(収まるベクトル数は次元数・インデックス設定・RAM容量によります)',
              'プロトタイピングが優先で、「どのベクトルデータベースサービスをデプロイするか」の決定をプロジェクトの成否が見えるまで先送りしたい',
            ],
          },
          {
            title: 'txtaiを避けるべきケース',
            list: [
              '多数の独立したサービスやアプリケーションから同時に問い合わせるベクトルストアが必要 — それはクライアント/サーバー型データベースの仕事であり、組み込み型ではない',
              '1台のノードのメモリまたはディスク容量を超えるため、複数マシンにコレクションを分散させる必要がある',
              'ビジュアルでノーコードのワークフロービルダーが欲しい — txtaiはドラッグ&ドロップのキャンバスを持たないコードファーストのPythonライブラリだ',
              'マネージドサービスとしての保証(SLA、専用運用ツール、アプリケーションから独立したアクセス制御)が必要で、現状それはホスト型ベクトルデータベースベンダーしか提供していない',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: '結論:「1つのPythonアプリ、1台のマシン、最小限の運用」という制約ならtxtaiを選ぶ。「初日から多数のサービスが同じインデックスを大規模に問い合わせる」という制約なら独立型ベクトルデータベース(Qdrant、Weaviate、Milvus)を選ぶ。' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai vs Chroma、Qdrant、LlamaIndex',
        content: 'この4つは重なりつつも異なる課題を解決します。txtaiとChromaはベクトルストアを内蔵し、Qdrantは専用のデータベースサービス、LlamaIndexは簡易な既定ストアを持つオーケストレーションフレームワークで、通常は外部ストアと組み合わせます。',
        columns: ['ツール', 'アーキテクチャ', 'デプロイ', 'ライセンス', '最適な用途'],
        rows: [
          { 'ツール': '[txtai](https://github.com/neuml/txtai)', 'アーキテクチャ': '組み込みベクトルDB+RAG/エージェント', 'デプロイ': 'In-process、サーバー不要', 'ライセンス': 'Apache 2.0', '最適な用途': '1パッケージで完結するPython製RAG/エージェント' },
          { 'ツール': '[Chroma](https://www.trychroma.com)', 'アーキテクチャ': 'ベクトルデータベース', 'デプロイ': '組み込みまたはサーバーモード', 'ライセンス': 'Apache 2.0', '最適な用途': 'シンプルなプロトタイプ用ベクトルストア' },
          { 'ツール': '[Qdrant](https://qdrant.tech)', 'アーキテクチャ': 'ベクトルデータベース', 'デプロイ': 'サーバー(Docker/クラウド)', 'ライセンス': 'Apache 2.0', '最適な用途': '大規模・マルチクライアント本番検索' },
          { 'ツール': '[LlamaIndex](https://llamaindex.ai)', 'アーキテクチャ': 'RAG/オーケストレーションフレームワーク', 'デプロイ': '既定はメモリ内、外部ストアも可', 'ライセンス': 'MIT', '最適な用途': '任意のベクトルDB上のデータコネクタ' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'txtaiを評価する際のよくある誤解',
        content: 'これらの誤解は、サーバー型ベクトルデータベースを前提とした思い込みを、根本的に異なるデプロイモデルを持つライブラリにそのまま当てはめることから生じる。',
        subsections: [
          {
            title: '誤解1:txtaiが最初からホスト型ベクトルデータベースのようにスケールすると期待する',
            content: '組み込みインデックスは、開いたプロセスとマシンに縛られます。多数のインスタンスが増え続ける1つのインデックスを参照するなら、共有構成が必要です。txtaiのAPIサーバーを動かすか、ベクトルにpgvector、コンテンツに`content: client`といったクライアント・サーバー型を使います。専用のベクトルデータベースも選択肢です。',
          },
          {
            title: '誤解2:txtaiを「単なる」ベクトルデータベースとして扱う',
            content: 'ANN検索の品質だけでtxtaiを評価すると、このパッケージが提供するものの大半を見落とすことになる。パイプライン、ワークフロー、エージェント、ナレッジグラフ構築は付属機能ではなく中核モジュールであり、公平な比較では、ベクトルデータベースとLangChainやLlamaIndexなど別フレームワークを組み合わせた構成とも比較検討すべきだ。',
          },
          {
            title: '誤解3:NeuMLがすでにホスト型バージョンを販売していると思い込む',
            content: 'オープンソースライブラリ自体にライセンス費用はない。NeuMLはtxtaiスタックを軸にした有料コンサルティングを提供し、公式ドキュメントによればtxtai.cloudという別のホスト型製品も開発中だが、まだ開発中であり、評価対象となる価格の付いた完成製品ではない。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          { q: 'txtaiは無料で使えますか?', a: 'はい。txtaiはApache 2.0ライセンスのオープンソースで、ライブラリ自体に利用上限やライセンス費用はありません。保守元のNeuMLは有料AIコンサルティングを提供しており、まだ提供開始前のホスト型製品txtai.cloudも別途開発しています。' },
          { q: 'txtaiは別のデータベースサーバーが必要ですか?', a: 'いいえ。txtaiはベクトルインデックスをPythonプロセス内で動かします。既定はFaissインデックスをローカルファイルに保存する形で、`content=True`でSQLiteの保存が加わります。txtai APIを動かす場合を除き、サーバーを立てる必要はありません。' },
          { q: 'txtaiがFaiss以外に対応しているANNバックエンドは?', a: '既定はFaissです。ほかにHNSW、Annoy、pgvector、sqlite-vec、Milvus Lite、GGML、NumPy、Torch、RaBitQ、turbovec、zvecがあり、`backend`で指定します。一部は`txtai[ann]`が必要です。' },
          { q: 'txtaiはChromaとどう違いますか?', a: 'どちらも組み込みで動かせます。txtaiはさらにRAGパイプライン、エージェント、マルチモデルのワークフローを同じパッケージに含み、REST APIやMCPで公開もできます。' },
          { q: 'txtaiはQdrantとどう違いますか?', a: 'Qdrantは、独自プロセス(Docker経由またはマネージドクラウドエンドポイント)として動き、多数のクライアントから同時に問い合わせられるよう設計された専用ベクトルデータベースサービスです。txtaiは単一のアプリケーションプロセス内に組み込まれて動作し、その並行性と水平スケールをデプロイの手間ゼロと引き換えにしています。' },
          { q: 'txtaiはRetrieval-Augmented Generation(RAG)に対応していますか?', a: 'はい。`RAG`パイプラインは`Embeddings`インデックスとローカルまたはAPIのLLMを組み合わせ、関連箇所を取得して回答を生成し、必要なら出典テキストへの参照も返します。WebやSQLもコンテキストにできます。' },
          { q: 'txtaiはクラウドAPIの代わりにローカルLLMを使えますか?', a: 'はい。txtaiはHugging Face Transformers、llama.cpp(GGUF形式)、Ollama、vLLM経由で完全にローカルな推論を行うモデルを読み込めるほか、APIベースのモデルを使いたい場合はLiteLLM経由でOpenAI、Anthropic Claude、AWS Bedrockにルーティングできます。同じ`LLM`/`RAG`パイプラインインターフェースが両方をカバーします。' },
          { q: 'txtaiはAIエージェントに対応していますか?', a: 'はい。txtaiのエージェントは埋め込み・パイプライン・ワークフローをつなぎ、多段階のタスクを進めます。既定はsmolagentsでPydantic AIも選べ、`agents.md`と`skill.md`に対応します。' },
          { q: 'txtaiはどのライセンスで公開されていますか?', a: 'Apache License 2.0で、ロイヤリティなしでの商用利用、改変、再配布が認められています。ChromaやQdrantと同じ寛容なライセンスです。' },
          { q: 'txtaiは誰が保守していますか?', a: 'txtaiはNeuMLが開発・保守しています。NeuMLはDavid Mezzettiが創業した企業で、オープンソースライブラリの保守に加えてtxtaiスタックを軸にした有料AIコンサルティングも提供しています。' },
          { q: 'txtaiは1台のマシンに収まらない大規模データセットを扱えますか?', a: '既定の組み込みモードではインデックスは1台のマシンにあるため扱えません。インデックスをシャードに分割するAPIクラスター機能はありますが、APIサーバーの運用が必要です。大規模な共有コレクションには専用のベクトルデータベースの方が通常は簡単です。' },
          { q: '最初のRAGプロトタイプにtxtaiは良い選択ですか?', a: 'はい、特にPython開発者にとっては良い選択です。インデックス、RAGパイプライン、必要に応じてLLMまで含めたスタック全体が`pip install txtai`一つでインストールでき、アプリケーションロジックの最初の1行を書く前にデータベースコンテナを立てる必要もなく、単一のスクリプトで動作します。' },
          { q: 'PDFやOfficeファイルをtxtaiに取り込み、出典を得るには?', a: '`pip install "txtai[pipeline-data]"`を導入し、`Textractor`パイプラインでファイルを抽出・分割して、`Embeddings(content=True)`でインデックス化します。埋め込みモデルは`path`で自分で選べます。`RAG`パイプラインは利用した箇所の参照を返せます。' },
          { q: 'txtaiはハイブリッド検索やSQLクエリに対応していますか?', a: 'はい。`Embeddings(hybrid=True)`はキーワード(sparse)インデックスと密ベクトルインデックスを併用します。`content=True`なら`select id, text, score from txtai where similar(\'query\')`のようなSQL検索や、保存した項目での絞り込みもできます。' },
          { q: 'txtaiは第三者のAPIなしでオフラインで使えますか?', a: 'はい、ローカルモデルを使う場合です。埋め込みモデルとLLMは初回にHugging Face Hubから取得するか、ローカルフォルダから読み込みます。その後はインデックス作成と検索を自分のマシンで実行でき、APIモデルを設定しない限り本文は外部事業者に送られません。' },
          { q: 'txtaiはテストやCIで使えますか?', a: 'はい。テスト内で`Embeddings().index(data)`によりインデックスを作り、`save`を呼ばなければ、起動すべきデータベースサービスはありません。モデルを固定し、ダウンロードをCIでキャッシュすると再現性が保てます。' },
          { q: 'txtaiを使ったアプリはどう配備しますか?', a: 'Pythonアプリに同梱するか、サービスとして公開します。REST APIは`uvicorn "txtai.api:app"`で起動でき、MCPサーバーもあり、NeuMLはCPU版とGPU版のDockerイメージを公開しています。公式ドキュメントはコンテナオーケストレーションやサーバーレスも扱っています。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[GitHubのneuml/txtai](https://github.com/neuml/txtai) — ソースリポジトリ、README、リリース履歴(Apache 2.0)。',
          '[txtai公式ドキュメント](https://neuml.github.io/txtai) — 埋め込み、パイプライン、ワークフロー、エージェント、API/MCPサーバーの設定リファレンス。',
          '[txtaiのサンプルノートブック](https://neuml.github.io/txtai/examples) — 検索、RAG、エージェント、ワークフローの70以上のノートブック。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[2026年版 ローカルRAG向け埋め込みモデル比較](/ja/power-local-llm/best-embedding-models-local-rag-2026) — txtaiがインデックス化する埋め込みモデルの選び方。',
          '[ビジネス文書向けRAGツール比較](/ja/power-local-llm/best-rag-tools-for-business-documents-2026) — ライブラリではなくUIを求める読者向けのドキュメントチャットプラットフォーム比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — 本記事が属するローカルAIツールの全カタログ。',
          '[2026年版 ベストベクトルデータベース:Qdrant vs Pinecone vs Weaviate vs Chroma](/ja/local-llms/best-vector-database) — 組み込み型インデックスでは対応できない場合の独立型ベクトルデータベースサービス。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-zh.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: '希望使用嵌入式向量数据库加RAG库、而非单独部署向量数据库并搭配独立编排框架的Python开发者',
    primaryTerm: 'txtai',
    title: 'txtai 评测:无需服务器的嵌入式向量数据库（Apache 2.0）',
    seoTitle: 'txtai:嵌入式向量数据库，无需部署服务器',
    intro: '大多数RAG技术栈由三个独立部分组成:作为独立服务运行的向量数据库、一个嵌入(embedding)处理流水线,以及编排LLM调用的框架。txtai将这三者合并为一个Python包,在同一进程内运行,无需部署单独的服务器。',
    metaDescription: 'txtai是一个免费开源的Python库(Apache 2.0),将嵌入式向量数据库、RAG流水线与LLM工作流整合在一个包中,无需单独部署服务器。',
    readTime: '12分钟阅读',
    targetKeywords: [
      'txtai 评测',
      'txtai vs chroma',
      '嵌入式向量数据库 python',
      'txtai 教程',
      'txtai vs qdrant',
      'in-process 向量数据库',
    ],
    leadAnswerBlock: 'txtai是一个免费开源(Apache 2.0)的Python库,将向量数据库、语义搜索、RAG流水线和LLM工作流整合在一个包中——它像SQLite一样嵌入在应用进程内运行,而不需要单独的数据库服务器。',
    quickAnswerTop: {
      zh: {
        question: 'txtai需要单独部署数据库服务器吗?',
        answer: '不需要。txtai把向量索引运行在你的Python进程内,就像SQLite嵌入在应用中一样。默认是由程序持有的Faiss索引,用`embeddings.save()`写入磁盘。设置`content=True`后会增加SQLite内容存储。',
        bullets: [
          'pip install txtai——单个包,无需Docker或服务器进程',
          '默认ANN后端为Faiss;另有HNSW、Annoy、pgvector、Milvus Lite等可选',
          '内容存储需手动开启:`content=True`默认将文本存入SQLite',
          'Apache 2.0许可证,由NeuML(创始人David Mezzetti)维护',
          `GitHub星标${starsFor('zh')('txtai')}`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '摘要', anchor: 'tldr' },
      { label: 'txtai是什么?', anchor: 'what-is-txtai' },
      { label: '嵌入式架构如何运作?', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai与独立向量数据库对比', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'txtai支持RAG和智能体吗?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'txtai支持哪些LLM?', anchor: 'which-llms-work-with-txtai' },
      { label: '如何搭建txtai?', anchor: 'how-do-you-set-up-txtai' },
      { label: 'txtai适合谁使用?', anchor: 'who-should-use-txtai' },
      { label: 'txtai与其他方案对比', anchor: 'txtai-vs-alternatives' },
      { label: '常见误区', anchor: 'common-mistakes' },
      { label: '常见问题', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '摘要——2026年的txtai',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai是一个免费开源(Apache 2.0)的Python库,将向量数据库、语义搜索、RAG流水线和LLM编排整合进一个嵌入式包中,无需单独的服务器进程。' },
          { type: 'plain-terms', text: '不必把Chroma或Qdrant当作后台服务运行、再在上面套一个独立框架,只需通过pip安装txtai,就能在自己的Python程序内直接获得向量存储、搜索和RAG逻辑——就像SQLite内嵌在应用中,而不是作为独立数据库服务器运行一样。' },
        ],
        items: [
          'Apache 2.0许可证,免费开源,库本身没有单独的付费层级',
          '默认嵌入式:进程内的Faiss向量索引,可选SQLite内容存储,保存为本地文件',
          '一个包即可覆盖向量搜索、RAG、智能体和多模型工作流——不仅仅是向量存储',
          '基于Hugging Face Transformers、Sentence Transformers和FastAPI构建;需要Python 3.11及以上版本',
          '同时支持本地LLM(Hugging Face、llama.cpp、Ollama、vLLM)和基于API的模型(通过LiteLLM接入OpenAI、Claude、AWS Bedrock)',
          '由NeuML(创始人David Mezzetti)维护;托管服务txtai.cloud仍在建设中',
        ],
        callouts: [
          { type: 'note', text: 'txtai用专用向量数据库服务的水平扩展能力,换来了零部署开销。这种取舍适合单机应用和原型开发,不适合需要跨多台机器分片的数据集。' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'txtai是什么?',
        content: 'txtai是一个开源Python框架(Apache 2.0许可证,github.com/neuml/txtai),用于语义搜索、LLM编排和语言模型工作流,由NeuML构建和维护。其核心组件是embeddings数据库——官方文档将其描述为向量索引(密集与稀疏)、图网络和关系型数据库统一在一个对象中。',
        items: [
          '向量搜索:密集与稀疏嵌入、SQL过滤、主题建模、图分析,以及文本、文档、音频、图像、视频在同一索引中的多模态索引',
          '流水线(Pipelines):围绕语言模型预置的封装,用于问答、摘要、翻译、转录和文本标注',
          '工作流(Workflows):将多个流水线串联为单个处理任务,从简单的两步脚本到多模型批处理均可',
          '智能体:组合嵌入、流水线和工作流的自主智能体;默认基于smolagents,可选Pydantic AI后端',
          'API与绑定:提供REST/FastAPI服务及Model Context Protocol(MCP)服务器,并有JavaScript、Java、Rust、Go的客户端绑定',
          '70多个示例notebook,完整覆盖该框架的各项功能,与核心库同步维护',
        ],
        note: 'NeuML还围绕txtai技术栈提供付费AI咨询服务,并正在开发一个独立的托管产品txtai.cloud(尚未正式推出)。开源库本身没有许可费用,也没有使用上限。最新版本为v9.15.0(2026年11月23日发布),仓库最近一次更新为2026年12月12日。',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'txtai的嵌入式架构如何运作?',
        content: '**txtai的`Embeddings`对象把向量索引直接放在你的Python进程中,并保存为本地文件,无需连接独立的数据库服务。** 索引默认使用Faiss。内容存储默认关闭,设置`content=True`后才会增加本地SQLite数据库。这与SQLite的嵌入式模式相同,不同于PostgreSQL这类客户端/服务器数据库。',
        items: [
          'ANN后端(`backend`配置):默认为Faiss;HNSW、Annoy和pgvector作为可互换的替代方案受支持,无需更改其余代码',
          '内容存储(`content`配置):启用时默认为SQLite;对于超出单个文件规模的团队,支持通过连接URL使用DuckDB或客户端/服务器数据库',
          '对象存储:在同一个embeddings索引之上,提供针对图像或任意pickle对象的可选二进制存储',
          '持久化:`embeddings.save(path)`将索引和数据库写入磁盘,形成可移植的目录;`embeddings.load(path)`可在新进程中重新打开,无需导入/导出步骤',
          '没有需要启动、监控或打补丁的服务器进程——索引与应用进程共存亡,与内存缓存或基于文件的缓存一样',
        ],
        note: '这是支撑本文其余内容的核心设计决策:txtai不是连接到别处运行的数据库的瘦客户端,数据库就是这个库本身。',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'txtai与独立向量数据库有何不同?',
        content: '**Qdrant、Weaviate和Milvus通常作为独立服务运行——一个容器或托管端点,应用程序通过网络与之连接。** txtai则在调用进程内部运行,类似SQLite与PostgreSQL的区别:无需连接字符串,无需维护单独存活的进程,代码与索引之间也没有网络跳转。',
        subsections: [
          {
            title: '嵌入式带来的收益',
            content: '无需置备任何基础设施——不需要Docker容器、托管云端点或连接池。部署就是复制一个目录。对于单机应用、命令行工具、桌面应用或原型,这消除了独立向量数据库即使在小规模下也会引入的整套运维负担(可用性、鉴权、网络延迟)。',
          },
          {
            title: '为此放弃的部分',
            content: '独立的向量数据库服务可被多个独立进程同时查询,可跨多台机器水平扩展,并可用专门的运维工具(备份、副本、访问控制)进行管理,与任何单一应用的生命周期分离。嵌入式索引局限于打开它的那个进程——来自多个进程的并发写入不是默认用例,而需要跨节点分片的超大数据集也会超出单文件索引的承载能力。',
          },
        ],
        callouts: [
          { type: 'note', text: 'Chroma同样支持嵌入模式。txtai默认也是嵌入式的,但其他进程可以通过它的REST或MCP API访问,此时需要把API作为服务运行。' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'txtai支持RAG和AI智能体吗?',
        content: '支持——检索增强生成(RAG)和自主智能体是txtai的核心用例,而非附加在向量存储之上的功能。',
        items: [
          'RAG:`RAG`流水线将`Embeddings`索引与LLM组合,检索相关段落并生成回答;也可返回原文引用。上下文还可以来自网页和SQL',
          '智能体:连接嵌入、流水线、工作流和其他智能体来完成多步任务;默认使用smolagents(可选Pydantic AI),支持`agents.md`和`skill.md`。安装:`pip install "txtai[agent]"`',
          '工作流:多个流水线可以串联成线性或分支的任务——例如提取文本、分块、生成嵌入,再对每个块进行摘要——无需手写胶水代码',
          '知识图谱:LLM驱动的实体抽取可以在embeddings索引之上构建语义图谱,在简单相似度搜索之上叠加关系分析',
        ],
        note: '在txtai中,RAG只是众多流水线之一。如果一个项目只需要"检索我的文档并向LLM提问",txtai需要学习的内容会比专用的文档聊天工具更多——但同一个包也覆盖了智能体和多模型工作流,可支撑项目未来向那个方向扩展。',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'txtai可以使用哪些LLM?',
        content: '**txtai通过相同的`LLM`和`RAG`流水线接口同时支持本地模型和基于API的模型——两者之间的切换只是配置更改,而非重写代码。**',
        rows: [
          { '路径': 'Hugging Face Transformers', '类型': '本地', '说明': 'Hugging Face Hub上或本地路径的任意因果语言模型' },
          { '路径': 'llama.cpp', '类型': '本地', '说明': 'GGUF格式量化模型,支持CPU或GPU' },
          { '路径': 'Ollama', '类型': '本地', '说明': '经LiteLLM(`ollama/model`)或OpenAI兼容API' },
          { '路径': 'vLLM', '类型': '本地/自托管', '说明': '经其OpenAI兼容API' },
          { '路径': 'LiteLLM', '类型': 'API', '说明': '路由至OpenAI、Anthropic Claude、AWS Bedrock等' },
        ],
        columns: ['路径', '类型', '说明'],
        note: 'txtai的RAG快速入门示例通过路径字符串(例如`Qwen/Qwen3-0.6B`)加载Hugging Face模型,直接与embeddings索引一起接入`RAG`流水线——除非出于吞吐量考虑而特意运行单独的LLM服务器,否则并不需要它。',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: '如何搭建txtai?',
        content: '搭建一个可用的语义搜索索引只需一次`pip install`和几行Python代码——无需先配置容器。',
        numberedItems: [
          '安装Python 3.11或更高版本,然后安装包:`pip install txtai`。如果RAG还需要文档提取(PDF、DOCX、HTML),使用`pip install "txtai[pipeline-data]"`。',
          '在Python脚本中创建embeddings索引:先`import txtai`,再执行`embeddings = txtai.Embeddings()`。',
          '为文档列表建立索引:`embeddings.index(["Correct", "Not what we hoped"])`。`index`会新建索引并替换旧索引;追加或更新请使用`embeddings.upsert()`。',
          '执行语义搜索:`embeddings.search("positive", 1)`按含义而非关键词重合度返回最接近的结果。',
          '持久化索引以便复用:`embeddings.save("index_path")`将其写入磁盘;之后用`embeddings.load("index_path")`重新打开——两次运行之间无需重新建立索引。',
          '若需要Web API而非嵌入式脚本:定义一个最简的`app.yml`,指定`embeddings.path`模型,然后运行`CONFIG=app.yml uvicorn "txtai.api:app"`提供服务,再用`curl`通过HTTP查询。 API服务需要先执行`pip install "txtai[api]"`。',
        ],
        codeBlock: `import txtai

# 创建embeddings索引(默认使用Faiss + 本地存储)
embeddings = txtai.Embeddings()

# 为文本建立索引——每个字符串都成为一个可搜索的条目
embeddings.index(["Correct", "Not what we hoped"])

# 语义搜索——按含义查找,而不仅是关键词匹配
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] —— 索引0("Correct")是最接近的结果

# 持久化到磁盘,以便进程重启后复用
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'txtai的最小示例需要GPU吗?', a: '不需要。默认的嵌入模型(`sentence-transformers/all-MiniLM-L6-v2`)和Faiss ANN后端都可以在CPU上运行。GPU可以在更大规模下加速嵌入生成和LLM推理,但完成本文的搭建示例并不需要。' },
          { q: '如何在此基础上添加检索增强生成?', a: '用`txtai.Embeddings(content=True)`建立索引,使流水线能读取存储的文本,然后传给带有`{question}`和`{context}`的`template`的`txtai.RAG(embeddings, "model-name")`,再调用`rag("你的问题")`。' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'txtai适合谁使用?',
        content: '**如果希望用单一Python依赖零基础设施地实现搜索、RAG和智能体,就使用txtai;如果需要为多个独立应用提供水平扩展的向量存储,则应避免使用。**',
        subsections: [
          {
            title: '适合使用txtai的情况',
            list: [
              '正在构建单机Python应用、命令行工具或桌面应用,希望在不部署数据库服务的前提下实现向量搜索',
              '希望RAG、智能体和多模型工作流来自同一个包,而不是把向量数据库与独立编排框架组合在一起',
              '你的索引能放在一台机器上;能容纳多少向量取决于维度、索引设置和可用内存',
              '当前以原型开发为主,希望把"部署哪种向量数据库服务"的决定推迟到项目得到验证之后',
            ],
          },
          {
            title: '应避免使用txtai的情况',
            list: [
              '需要一个可被多个独立服务或应用同时查询的向量存储——这是客户端/服务器型数据库的职责,而非嵌入式数据库',
              '数据集合必须跨多台机器分片,因为它超出了单个节点的内存或磁盘容量',
              '希望使用可视化、无代码的工作流构建器——txtai是代码优先的Python库,没有拖放式画布',
              '需要托管服务级别的保障(SLA、专用运维工具、与应用分离的访问控制)——目前只有托管向量数据库供应商能提供',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: '结论:当约束条件是"一个Python应用、一台机器、最少的运维"时选择txtai;当约束条件是"从第一天起就要有多个服务大规模查询同一索引"时,选择独立向量数据库(Qdrant、Weaviate、Milvus)。' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai对比Chroma、Qdrant和LlamaIndex',
        content: '这四款解决的问题有重叠但不同:txtai和Chroma自带向量存储,Qdrant是专用数据库服务,LlamaIndex是带简单默认存储的编排框架,通常搭配外部存储使用。',
        columns: ['工具', '架构', '部署方式', '许可证', '最适合'],
        rows: [
          { '工具': '[txtai](https://github.com/neuml/txtai)', '架构': '嵌入式向量数据库+RAG/智能体', '部署方式': 'In-process,无需服务器', '许可证': 'Apache 2.0', '最适合': '单包完成的Python RAG与智能体' },
          { '工具': '[Chroma](https://www.trychroma.com)', '架构': '向量数据库', '部署方式': '嵌入式或服务器模式', '许可证': 'Apache 2.0', '最适合': '简单的原型向量存储' },
          { '工具': '[Qdrant](https://qdrant.tech)', '架构': '向量数据库', '部署方式': '服务器(Docker/云)', '许可证': 'Apache 2.0', '最适合': '大规模多客户端生产搜索' },
          { '工具': '[LlamaIndex](https://llamaindex.ai)', '架构': 'RAG/编排框架', '部署方式': '默认内存存储或外部存储', '许可证': 'MIT', '最适合': '在任意向量数据库上的数据连接器' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '评估txtai时的常见误区',
        content: '这些误区源于把针对服务器型向量数据库的假设,套用到一个部署模式截然不同的库上。',
        subsections: [
          {
            title: '误区1:期望txtai开箱即用地像托管向量数据库一样扩展',
            content: '嵌入式索引绑定在打开它的进程和机器上。如果许多应用实例要查询同一个不断增长的索引,就需要共享方案:运行txtai API服务,或使用客户端/服务器后端,例如向量用pgvector、内容用`content: client`。另一种选择是专用向量数据库服务。',
          },
          {
            title: '误区2:把txtai"仅仅"当作向量数据库看待',
            content: '只根据ANN搜索质量评估txtai,会忽略这个包所提供功能的大部分。流水线、工作流、智能体和知识图谱构建都是核心模块,而非附加功能——公平的比较也应把它们与单独组装一个向量数据库加上LangChain、LlamaIndex或类似框架的方案放在一起权衡。',
          },
          {
            title: '误区3:以为NeuML现在就在出售托管版本',
            content: '这个开源库本身没有许可费用。NeuML围绕txtai技术栈提供付费咨询,并且根据其官方文档,正在开发一个名为txtai.cloud的独立托管产品——但该产品仍在开发中,还不是一个可供评估的、已定价发布的成品。',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          { q: 'txtai免费使用吗?', a: '是的。txtai以Apache 2.0许可证开源,库本身没有使用上限或许可费用。维护方NeuML出售付费AI咨询服务,并另行开发了一个名为txtai.cloud的托管产品(尚未正式推出)。' },
          { q: 'txtai需要单独部署数据库服务器吗?', a: '不需要。txtai在你的Python进程内运行向量索引。默认是保存到本地文件的Faiss索引,`content=True`会增加SQLite存储。除非你选择运行txtai API,否则无需部署服务器。' },
          { q: '除Faiss外,txtai还支持哪些ANN后端?', a: '默认是Faiss。另有HNSW、Annoy、pgvector、sqlite-vec、Milvus Lite、GGML、NumPy、Torch、RaBitQ、turbovec和zvec,通过`backend`设置。部分需要安装`txtai[ann]`。' },
          { q: 'txtai与Chroma有何不同?', a: '两者都可以嵌入式运行。txtai还在同一个包中提供RAG流水线、智能体和多模型工作流,并可通过REST或MCP API对外提供服务。' },
          { q: 'txtai与Qdrant有何不同?', a: 'Qdrant是一个专用向量数据库服务,设计为以独立进程(通过Docker或托管云端点)运行,并可被多个客户端同时查询。txtai则嵌入在单一应用进程内运行,用这种并发性和水平扩展能力换取零部署开销。' },
          { q: 'txtai支持检索增强生成(RAG)吗?', a: '支持。`RAG`流水线将`Embeddings`索引与本地或API型LLM结合,检索相关段落并生成回答,可选返回原文引用。上下文也可以来自网页和SQL。' },
          { q: 'txtai可以使用本地LLM而不是云端API吗?', a: '可以。txtai可以通过Hugging Face Transformers、llama.cpp(GGUF格式)、Ollama或vLLM加载模型,实现完全本地推理;如果偏好基于API的模型,也可以通过LiteLLM路由到OpenAI、Anthropic Claude或AWS Bedrock——同一套`LLM`/`RAG`流水线接口覆盖这两种情况。' },
          { q: 'txtai支持AI智能体吗?', a: '支持。txtai智能体连接嵌入、流水线和工作流,完成多步任务。默认基于smolagents,可选Pydantic AI,并支持`agents.md`和`skill.md`。' },
          { q: 'txtai以什么许可证发布?', a: 'Apache License 2.0,允许商业使用、修改和再分发且无需支付版税——与Chroma和Qdrant采用的是同一种宽松许可证。' },
          { q: 'txtai由谁维护?', a: 'txtai由NeuML开发和维护,该公司由David Mezzetti创立。除了维护开源库外,NeuML还围绕txtai技术栈提供付费AI咨询服务。' },
          { q: 'txtai能处理单台机器容纳不下的大型数据集吗?', a: '默认嵌入模式下不行,因为索引位于单台机器上。txtai有可将索引分片的API集群组件,但需要运行API服务器。对于大型共享数据集,专用向量数据库通常更简单。' },
          { q: 'txtai适合作为第一个RAG原型的选择吗?', a: '是的,尤其对Python开发者而言——整个技术栈(索引、RAG流水线,以及可选的LLM)只需一次`pip install txtai`即可安装,并在单个脚本中运行,在写下第一行应用逻辑之前都无需搭建数据库容器。' },
          { q: '如何把PDF或Office文件导入txtai并获得引用?', a: '安装`pip install "txtai[pipeline-data]"`,用`Textractor`流水线提取并切分文件,再用`Embeddings(content=True)`为片段建立索引。嵌入模型由你通过`path`指定。`RAG`流水线可以返回所用段落的引用。' },
          { q: 'txtai支持混合检索和SQL查询吗?', a: '支持。`Embeddings(hybrid=True)`同时使用关键词(sparse)索引和稠密向量索引。开启`content=True`后还能用SQL查询,例如`select id, text, score from txtai where similar(\'query\')`,并按存储字段过滤。' },
          { q: 'txtai能否离线运行、不调用第三方API?', a: '可以,使用本地模型即可。嵌入模型和LLM在首次使用时从Hugging Face Hub下载,或从本地目录加载。之后索引和检索可在自己的机器上运行;只有配置了API模型时,文本才会发送给外部服务商。' },
          { q: 'txtai适合测试和CI吗?', a: '适合。在测试中用`Embeddings().index(data)`建立索引且不调用`save`,就不需要启动任何数据库服务。固定模型版本并在CI中缓存下载,可让运行结果保持可复现。' },
          { q: '基于txtai的应用如何部署?', a: '可以随Python应用一起发布,也可以作为服务运行:REST API用`uvicorn "txtai.api:app"`启动,另有MCP服务器,NeuML还发布CPU和GPU的Docker镜像。官方文档还介绍了容器编排和无服务器部署。' },
        ],
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[GitHub上的neuml/txtai](https://github.com/neuml/txtai) — 源码仓库、README与发布历史,Apache 2.0。',
          '[txtai官方文档](https://neuml.github.io/txtai) — 嵌入、流水线、工作流、智能体及API/MCP服务器的配置参考。',
          '[txtai示例笔记本](https://neuml.github.io/txtai/examples) — 70多个涵盖检索、RAG、智能体和工作流的笔记本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[2026年最佳本地RAG嵌入模型](/zh/power-local-llm/best-embedding-models-local-rag-2026) — 选择txtai用于索引的嵌入模型。',
          '[面向商业文档的最佳RAG工具](/zh/power-local-llm/best-rag-tools-for-business-documents-2026) — 为希望使用界面而非库的读者比较文档聊天平台。',
          '[本地LLM软件目录](/zh/directory) — 本文所属的本地AI工具完整目录。',
          '[2026年最佳向量数据库:Qdrant对比Pinecone、Weaviate与Chroma](/zh/local-llms/best-vector-database) — 当嵌入式索引无法满足需求时的独立向量数据库服务。',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-ko.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: '독립된 벡터 데이터베이스와 별도 오케스트레이션 프레임워크를 조합하는 대신, 임베디드 벡터 데이터베이스 겸 RAG 라이브러리를 검토하는 Python 개발자',
    primaryTerm: 'txtai',
    title: 'txtai 리뷰: 서버 없는 임베디드 벡터 DB (Apache 2.0)',
    seoTitle: 'txtai: 서버 불필요한 임베디드 벡터 DB',
    intro: '대부분의 RAG 스택은 독립 서비스로 실행되는 벡터 데이터베이스, 임베딩 파이프라인, LLM 호출을 조율하는 프레임워크라는 세 가지 요소를 조합한다. txtai는 이 세 가지를 하나의 Python 패키지로 통합해 별도 서버 없이 같은 프로세스 안에서 실행한다.',
    metaDescription: 'txtai는 임베디드 벡터 데이터베이스, RAG 파이프라인, LLM 워크플로를 하나로 통합한 무료 오픈소스 Python 라이브러리(Apache 2.0)로, 별도 서버가 필요 없다.',
    readTime: '12분 읽기',
    targetKeywords: [
      'txtai 리뷰',
      'txtai vs chroma',
      '임베디드 벡터 데이터베이스 python',
      'txtai 튜토리얼',
      'txtai vs qdrant',
      'in-process 벡터 데이터베이스',
    ],
    leadAnswerBlock: 'txtai는 벡터 데이터베이스, 시맨틱 검색, RAG 파이프라인, LLM 워크플로를 하나의 패키지로 결합한 무료 오픈소스(Apache 2.0) Python 라이브러리다. SQLite처럼 애플리케이션 프로세스 안에 내장되어 실행되며, 별도의 데이터베이스 서버가 필요 없다.',
    quickAnswerTop: {
      ko: {
        question: 'txtai는 별도 데이터베이스 서버가 필요한가?',
        answer: '아니다. SQLite가 애플리케이션에 내장되듯 txtai는 벡터 인덱스를 Python 프로세스 안에서 실행한다. 기본값은 프로그램이 보유하는 Faiss 인덱스이며 `embeddings.save()`로 디스크에 기록한다. `content=True`를 지정하면 SQLite 콘텐츠 저장소가 추가된다.',
        bullets: [
          'pip install txtai — Docker나 서버 프로세스 없이 패키지 하나로 끝',
          '기본 ANN 백엔드는 Faiss이며 HNSW, Annoy, pgvector, Milvus Lite 등도 선택 가능',
          '콘텐츠 저장은 선택 사항: `content=True`이면 기본적으로 SQLite에 텍스트를 저장',
          'Apache 2.0 라이선스, NeuML(창립자 David Mezzetti)이 유지관리',
          `GitHub 스타 ${starsFor('ko')('txtai')}`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: '요약', anchor: 'tldr' },
      { label: 'txtai란 무엇인가?', anchor: 'what-is-txtai' },
      { label: '임베디드 아키텍처는 어떻게 작동하는가?', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai와 독립형 벡터 데이터베이스 비교', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'txtai는 RAG와 에이전트를 지원하는가?', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'txtai에서 사용 가능한 LLM은?', anchor: 'which-llms-work-with-txtai' },
      { label: 'txtai는 어떻게 설정하는가?', anchor: 'how-do-you-set-up-txtai' },
      { label: 'txtai는 누구에게 적합한가?', anchor: 'who-should-use-txtai' },
      { label: 'txtai와 대안 비교', anchor: 'txtai-vs-alternatives' },
      { label: '흔한 오해', anchor: 'common-mistakes' },
      { label: '자주 묻는 질문', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '요약 — 2026년의 txtai',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai는 벡터 데이터베이스, 시맨틱 검색, RAG 파이프라인, LLM 오케스트레이션을 별도 서버 없는 하나의 임베디드 패키지로 통합한 무료 오픈소스(Apache 2.0) Python 라이브러리다.' },
          { type: 'plain-terms', text: 'Chroma나 Qdrant를 백그라운드 서비스로 실행하고 그 위에 별도 프레임워크를 얹는 대신, pip로 txtai를 설치하면 벡터 저장소·검색·RAG 로직이 자신의 Python 프로그램 안에 그대로 들어온다. SQLite가 독립된 데이터베이스 서버가 아니라 애플리케이션 안에 사는 것과 같은 방식이다.' },
        ],
        items: [
          'Apache 2.0 라이선스, 무료 오픈소스, 라이브러리 자체에는 별도 유료 등급이 없음',
          '기본이 임베디드: 프로세스 안의 Faiss 벡터 인덱스와 선택형 SQLite 콘텐츠 저장소를 로컬 파일로 저장',
          '패키지 하나로 벡터 검색, RAG, 에이전트, 멀티모델 워크플로를 모두 커버 — 벡터 저장만이 아님',
          'Hugging Face Transformers, Sentence Transformers, FastAPI 위에 구축; Python 3.11 이상 필요',
          '로컬 LLM(Hugging Face, llama.cpp, Ollama, vLLM)과 API 기반 모델(LiteLLM 경유 OpenAI, Claude, AWS Bedrock) 모두 지원',
          'NeuML(창립자 David Mezzetti)이 유지관리하며, 호스팅 서비스 txtai.cloud는 아직 구축 중',
        ],
        callouts: [
          { type: 'note', text: 'txtai는 전용 벡터 데이터베이스 서비스가 가진 수평 확장성을 배포 부담 제로와 맞바꾼다. 단일 노드 애플리케이션과 프로토타이핑에는 적합하지만, 여러 머신에 분산해야 하는 데이터셋에는 맞지 않는다.' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'txtai란 무엇인가?',
        content: 'txtai는 시맨틱 검색, LLM 오케스트레이션, 언어 모델 워크플로를 위한 오픈소스 Python 프레임워크(Apache 2.0 라이선스, github.com/neuml/txtai)로, NeuML이 개발하고 유지관리한다. 핵심 구성 요소는 embeddings 데이터베이스로, 공식 문서는 이를 벡터 인덱스(밀집형·희소형), 그래프 네트워크, 관계형 데이터베이스를 하나의 객체로 통합한 것으로 설명한다.',
        items: [
          '벡터 검색: 밀집형·희소형 임베딩, SQL 필터링, 토픽 모델링, 그래프 분석, 텍스트·문서·오디오·이미지·비디오의 멀티모달 인덱싱을 하나의 인덱스에서 처리',
          '파이프라인: 질의응답, 요약, 번역, 전사, 텍스트 라벨링을 위한 언어 모델 사전 구축 래퍼',
          '워크플로: 여러 파이프라인을 하나의 처리 작업으로 연결 — 간단한 2단계 스크립트부터 멀티모델 배치 작업까지',
          '에이전트: 임베딩, 파이프라인, 워크플로를 결합하는 자율 에이전트. 기본은 smolagents이며 Pydantic AI도 선택 가능',
          'API 및 바인딩: REST/FastAPI 서비스와 Model Context Protocol(MCP) 서버 제공, JavaScript·Java·Rust·Go용 클라이언트 바인딩 포함',
          '프레임워크 전체를 다루는 예제 노트북 70개 이상, 핵심 라이브러리와 함께 유지관리됨',
        ],
        note: 'NeuML은 txtai 스택을 중심으로 유료 AI 컨설팅 서비스도 제공하며, 아직 개발 중인 별도 호스팅 제품 txtai.cloud도 개발하고 있다. 오픈소스 라이브러리 자체는 라이선스 비용이나 사용 한도가 없다. 최신 릴리스는 2026년 11월 23일 공개된 v9.15.0이며, 저장소는 2026년 12월 12일에 마지막으로 갱신되었다.',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'txtai의 임베디드 아키텍처는 어떻게 작동하는가?',
        content: '**txtai의 `Embeddings` 객체는 벡터 인덱스를 Python 프로세스 안에 보관하고 로컬 파일로 저장하며, 별도의 데이터베이스 서비스와 통신하지 않는다.** 기본 인덱스는 Faiss다. 콘텐츠 저장은 `content=True`를 지정하기 전까지 꺼져 있으며, 지정하면 로컬 SQLite가 추가된다. PostgreSQL 같은 클라이언트/서버형이 아니라 SQLite와 같은 내장 방식이다.',
        items: [
          'ANN 백엔드(`backend` 설정): 기본값은 Faiss; HNSW, Annoy, pgvector는 나머지 코드를 바꾸지 않고 교체 가능한 대안으로 지원됨',
          '콘텐츠 저장소(`content` 설정): 활성화 시 기본값은 SQLite; 단일 파일 규모를 넘어서는 팀을 위해 연결 URL을 통한 DuckDB나 클라이언트/서버 데이터베이스도 지원',
          '객체 저장소: 동일한 embeddings 인덱스 위에 계층화된, 이미지나 임의의 pickle 객체를 위한 선택적 바이너리 저장소',
          '영속화: `embeddings.save(path)`는 인덱스와 데이터베이스를 이동 가능한 디렉터리 형태로 디스크에 기록하고, `embeddings.load(path)`는 임포트/익스포트 단계 없이 새 프로세스에서 이를 다시 연다',
          '시작·모니터링·패치가 필요한 서버 프로세스가 없다 — 인덱스는 인메모리 캐시나 파일 기반 캐시와 마찬가지로 애플리케이션 프로세스와 생사를 함께한다',
        ],
        note: '이것이 이 리뷰의 나머지 모든 내용을 떠받치는 핵심 설계 결정이다. txtai는 다른 곳에서 실행되는 데이터베이스에 접속하는 얇은 클라이언트가 아니다. 데이터베이스 자체가 이 라이브러리다.',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'txtai는 독립형 벡터 데이터베이스와 어떻게 다른가?',
        content: '**Qdrant, Weaviate, Milvus는 보통 자체 서비스 — 컨테이너나 관리형 엔드포인트 — 로 실행되며, 애플리케이션은 네트워크를 통해 여기에 연결한다.** 반면 txtai는 호출하는 프로세스 안에서 실행된다. SQLite와 PostgreSQL의 차이와 비슷하다: 연결 문자열도, 계속 살려둬야 할 별도 프로세스도, 코드와 인덱스 사이의 네트워크 홉도 없다.',
        subsections: [
          {
            title: '데이터베이스를 내장해서 얻는 것',
            content: '프로비저닝할 인프라가 전혀 없다 — Docker 컨테이너도, 관리형 클라우드 엔드포인트도, 커넥션 풀링도 필요 없다. 배포는 디렉터리를 복사하는 것으로 끝난다. 단일 노드 애플리케이션, CLI 도구, 데스크톱 앱, 프로토타입에서는 독립형 벡터 데이터베이스가 소규모라도 끌고 오는 운영 부담(가동시간, 인증, 네트워크 지연) 전체가 사라진다.',
          },
          {
            title: '대신 포기하는 것',
            content: '독립형 벡터 데이터베이스 서비스는 여러 독립 프로세스에서 동시에 조회할 수 있고, 여러 머신에 수평으로 확장할 수 있으며, 특정 애플리케이션의 생명주기와 분리된 전용 운영 도구(백업, 복제본, 접근 제어)로 관리할 수 있다. 임베디드 인덱스는 그것을 연 프로세스에 한정된다 — 여러 프로세스에서의 동시 쓰기는 기본 사용 사례가 아니며, 여러 노드로 분산해야 할 정도로 거대한 컬렉션은 단일 파일 인덱스가 감당할 수 있는 범위를 넘어선다.',
          },
        ],
        callouts: [
          { type: 'note', text: 'Chroma도 임베디드 모드를 지원한다. txtai 역시 기본은 임베디드지만, REST나 MCP API를 서비스로 실행하면 다른 프로세스에서도 접근할 수 있다.' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'txtai는 RAG와 AI 에이전트를 지원하는가?',
        content: '그렇다 — 검색 증강 생성(RAG)과 자율 에이전트는 벡터 저장소에 덧붙인 부가 기능이 아니라 txtai의 핵심 사용 사례다.',
        items: [
          'RAG: `RAG` 파이프라인은 `Embeddings` 인덱스와 LLM을 결합해 관련 구절을 검색하고 답을 생성하며, 원문 참조를 함께 돌려줄 수도 있다. 컨텍스트는 웹과 SQL에서도 가져올 수 있다',
          '에이전트: 임베딩, 파이프라인, 워크플로, 다른 에이전트를 연결해 여러 단계 작업을 처리한다. 기본은 smolagents(Pydantic AI 선택 가능)이고 `agents.md`와 `skill.md`를 지원한다. 설치: `pip install "txtai[agent]"`',
          '워크플로: 텍스트 추출, 청크 분할, 임베딩 생성, 각 청크 요약 같은 파이프라인을 선형 또는 분기 작업으로 연결할 수 있으며, 연결 코드를 직접 작성할 필요가 없다',
          '지식 그래프: LLM 기반 개체 추출로 embeddings 인덱스 위에 시맨틱 그래프를 구축해 단순 유사도 검색에 관계 분석을 더할 수 있다',
        ],
        note: 'txtai에서 RAG는 여러 파이프라인 중 하나일 뿐이다. "내 문서를 검색해서 LLM에 질문한다"가 목적의 전부라면 txtai는 전용 문서 챗 도구보다 배워야 할 범위가 넓다 — 하지만 프로젝트가 에이전트와 멀티모델 워크플로로 확장될 경우 같은 패키지가 그것도 그대로 감당한다.',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'txtai에서 사용할 수 있는 LLM은?',
        content: '**txtai는 동일한 `LLM`과 `RAG` 파이프라인 인터페이스로 로컬 모델과 API 기반 모델을 모두 지원한다 — 둘 사이를 전환하는 것은 코드 재작성이 아니라 설정 변경이다.**',
        rows: [
          { '경로': 'Hugging Face Transformers', '유형': '로컬', '비고': 'Hugging Face Hub 또는 로컬 경로의 모든 causal LM' },
          { '경로': 'llama.cpp', '유형': '로컬', '비고': 'GGUF 형식 양자화 모델, CPU 또는 GPU' },
          { '경로': 'Ollama', '유형': '로컬', '비고': 'LiteLLM(`ollama/model`) 또는 OpenAI 호환 API 사용' },
          { '경로': 'vLLM', '유형': '로컬/자체 호스팅', '비고': 'OpenAI 호환 API 사용' },
          { '경로': 'LiteLLM', '유형': 'API', '비고': 'OpenAI, Anthropic Claude, AWS Bedrock 등으로 라우팅' },
        ],
        columns: ['경로', '유형', '비고'],
        note: 'txtai의 RAG 퀵스타트 예제는 경로 문자열(예: `Qwen/Qwen3-0.6B`)로 Hugging Face 모델을 embeddings 인덱스와 함께 `RAG` 파이프라인에 바로 로드한다 — 처리량 때문에 의도적으로 별도 서버를 운영하는 경우가 아니라면 별도 LLM 서버는 필요 없다.',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: 'txtai는 어떻게 설정하는가?',
        content: '작동하는 시맨틱 검색 인덱스를 만드는 데는 `pip install`과 몇 줄의 Python 코드면 충분하다 — 미리 설정할 컨테이너가 없다.',
        numberedItems: [
          'Python 3.11 이상을 설치한 뒤 패키지를 설치한다: `pip install txtai`. RAG를 위해 문서 추출(PDF, DOCX, HTML)도 필요하면 `pip install "txtai[pipeline-data]"`를 사용한다.',
          'Python 스크립트에서 embeddings 인덱스를 생성한다: `import txtai` 다음 `embeddings = txtai.Embeddings()`.',
          '문서 목록을 인덱싱한다: `embeddings.index(["Correct", "Not what we hoped"])`. `index`는 새 인덱스를 만들어 기존 것을 대체한다. 추가나 갱신에는 `embeddings.upsert()`를 사용한다.',
          '시맨틱 검색을 실행한다: `embeddings.search("positive", 1)`은 키워드 일치가 아니라 의미상 가장 가까운 결과를 반환한다.',
          '재사용을 위해 인덱스를 영속화한다: `embeddings.save("index_path")`로 디스크에 기록하고, 이후 `embeddings.load("index_path")`로 다시 연다 — 실행 사이에 재인덱싱이 필요 없다.',
          '임베디드 스크립트 대신 웹 API가 필요하면: `embeddings.path` 모델을 지정한 최소한의 `app.yml`을 정의하고 `CONFIG=app.yml uvicorn "txtai.api:app"`으로 서비스한 뒤 `curl`로 HTTP를 통해 조회한다. API 서버에는 `pip install "txtai[api]"`가 필요하다.',
        ],
        codeBlock: `import txtai

# embeddings 인덱스 생성 (기본값: Faiss + 로컬 저장소)
embeddings = txtai.Embeddings()

# 텍스트 인덱싱 — 각 문자열이 검색 가능한 항목이 됨
embeddings.index(["Correct", "Not what we hoped"])

# 시맨틱 검색 — 키워드가 아니라 의미로 찾음
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — 인덱스 0("Correct")이 가장 가까운 결과

# 프로세스 재시작 후 재사용을 위해 디스크에 저장
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'txtai의 최소 예제에 GPU가 필요한가?', a: '필요 없다. 기본 임베딩 모델(`sentence-transformers/all-MiniLM-L6-v2`)과 Faiss ANN 백엔드 모두 CPU에서 실행된다. GPU는 더 큰 규모에서 임베딩 생성과 LLM 추론을 가속하지만, 이 설정을 따라 하는 데는 필요하지 않다.' },
          { q: '이 설정에 검색 증강 생성을 추가하려면?', a: '파이프라인이 저장된 텍스트를 읽을 수 있도록 `txtai.Embeddings(content=True)`로 인덱스를 만들고, `{question}`과 `{context}`가 포함된 `template`을 지정한 `txtai.RAG(embeddings, "model-name")`에 전달한 뒤 `rag("질문")`을 호출한다.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'txtai는 누구에게 적합한가?',
        content: '**검색, RAG, 에이전트를 인프라 없이 하나의 Python 의존성으로 처리하고 싶다면 txtai를 사용하라 — 많은 독립 애플리케이션을 위해 수평으로 확장 가능한 벡터 저장소가 필요하다면 피하라.**',
        subsections: [
          {
            title: 'txtai를 사용해야 하는 경우',
            list: [
              '단일 노드 Python 애플리케이션, CLI 도구, 데스크톱 앱을 만들고 있으며 데이터베이스 서비스를 배포하지 않고 벡터 검색을 사용하고 싶을 때',
              '벡터 데이터베이스와 별도 오케스트레이션 프레임워크를 조합하는 대신, RAG·에이전트·멀티모델 워크플로를 한 패키지에서 가져오고 싶을 때',
              '인덱스가 한 대의 머신에 들어가는 경우. 담을 수 있는 벡터 수는 차원, 인덱스 설정, 사용 가능한 RAM에 따라 다르다',
              '프로토타이핑이 우선이며 "어떤 벡터 데이터베이스 서비스를 배포할지"에 대한 결정을 프로젝트가 검증될 때까지 미루고 싶을 때',
            ],
          },
          {
            title: 'txtai를 피해야 하는 경우',
            list: [
              '여러 독립 서비스나 애플리케이션이 동시에 조회하는 벡터 저장소가 필요할 때 — 이는 임베디드가 아니라 클라이언트/서버 데이터베이스의 역할이다',
              '단일 노드가 메모리나 디스크에 담을 수 있는 범위를 넘어서서 컬렉션을 여러 머신에 분산해야 할 때',
              '시각적이고 코드가 필요 없는 워크플로 빌더를 원할 때 — txtai는 드래그 앤 드롭 캔버스가 없는 코드 우선 Python 라이브러리다',
              'SLA, 전용 운영 도구, 애플리케이션과 분리된 접근 제어 같은 관리형 서비스 수준의 보장이 필요할 때 — 현재는 호스팅형 벡터 데이터베이스 공급업체만 이를 제공한다',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: '결론: 제약 조건이 "Python 애플리케이션 하나, 머신 하나, 최소한의 운영"이라면 txtai를 선택하라. 제약 조건이 "여러 서비스가 첫날부터 대규모로 같은 인덱스를 조회해야 한다"라면 독립형 벡터 데이터베이스(Qdrant, Weaviate, Milvus)를 선택하라.' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai vs Chroma, Qdrant, LlamaIndex',
        content: '네 도구는 겹치면서도 서로 다른 문제를 푼다. txtai와 Chroma는 벡터 저장소를 내장하고, Qdrant는 전용 데이터베이스 서비스이며, LlamaIndex는 간단한 기본 저장소를 갖춘 오케스트레이션 프레임워크로 보통 외부 저장소와 함께 쓴다.',
        columns: ['도구', '아키텍처', '배포', '라이선스', '최적 용도'],
        rows: [
          { '도구': '[txtai](https://github.com/neuml/txtai)', '아키텍처': '임베디드 벡터 DB + RAG/에이전트', '배포': 'In-process, 서버 불필요', '라이선스': 'Apache 2.0', '최적 용도': '단일 패키지 Python RAG·에이전트' },
          { '도구': '[Chroma](https://www.trychroma.com)', '아키텍처': '벡터 데이터베이스', '배포': '임베디드 또는 서버 모드', '라이선스': 'Apache 2.0', '최적 용도': '간단한 프로토타입용 벡터 저장소' },
          { '도구': '[Qdrant](https://qdrant.tech)', '아키텍처': '벡터 데이터베이스', '배포': '서버(Docker/클라우드)', '라이선스': 'Apache 2.0', '최적 용도': '대규모 다중 클라이언트 프로덕션 검색' },
          { '도구': '[LlamaIndex](https://llamaindex.ai)', '아키텍처': 'RAG/오케스트레이션 프레임워크', '배포': '기본 메모리 저장소 또는 외부 저장소', '라이선스': 'MIT', '최적 용도': '모든 벡터 DB 위의 데이터 커넥터' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'txtai를 평가할 때 흔한 오해',
        content: '이런 오해는 서버 기반 벡터 데이터베이스에 대한 가정을 근본적으로 다른 배포 모델을 가진 라이브러리에 그대로 적용하는 데서 비롯된다.',
        subsections: [
          {
            title: '오해 1: txtai가 기본 상태로 호스팅형 벡터 데이터베이스처럼 확장될 것이라 기대하기',
            content: '임베디드 인덱스는 이를 연 프로세스와 머신에 묶인다. 여러 인스턴스가 계속 커지는 하나의 인덱스를 조회해야 한다면 공유 구성이 필요하다. txtai API 서버를 실행하거나, 벡터에는 pgvector, 콘텐츠에는 `content: client` 같은 클라이언트/서버 백엔드를 쓴다. 전용 벡터 데이터베이스 서비스도 선택지다.',
          },
          {
            title: '오해 2: txtai를 "그저" 벡터 데이터베이스로 취급하기',
            content: 'ANN 검색 품질만으로 txtai를 평가하면 이 패키지가 제공하는 것의 대부분을 놓치게 된다. 파이프라인, 워크플로, 에이전트, 지식 그래프 구축은 부가 기능이 아니라 핵심 모듈이다 — 공정한 비교라면 벡터 데이터베이스에 LangChain, LlamaIndex 같은 프레임워크를 별도로 조합한 구성과도 견줘봐야 한다.',
          },
          {
            title: '오해 3: NeuML이 이미 호스팅 버전을 판매하고 있다고 가정하기',
            content: '오픈소스 라이브러리 자체에는 라이선스 비용이 없다. NeuML은 txtai 스택을 중심으로 유료 컨설팅을 제공하며, 자체 문서에 따르면 txtai.cloud라는 별도 호스팅 제품도 개발 중이다 — 하지만 그 제품은 아직 개발 중이며, 평가할 수 있는 완성되고 가격이 매겨진 제품이 아니다.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          { q: 'txtai는 무료인가?', a: '그렇다. txtai는 Apache 2.0 라이선스로 오픈소스화되어 있으며, 라이브러리 자체에는 사용 한도나 라이선스 비용이 없다. 유지관리사인 NeuML은 유료 AI 컨설팅을 판매하며, 아직 개발 중인 txtai.cloud라는 호스팅 제품도 별도로 개발하고 있다.' },
          { q: 'txtai는 별도 데이터베이스 서버가 필요한가?', a: '아니다. txtai는 벡터 인덱스를 Python 프로세스 안에서 실행한다. 기본값은 로컬 파일로 저장하는 Faiss 인덱스이고 `content=True`로 SQLite 저장소를 추가한다. txtai API를 직접 운영하지 않는 한 배포할 서버는 없다.' },
          { q: 'txtai가 Faiss 외에 지원하는 ANN 백엔드는?', a: '기본값은 Faiss다. 그 밖에 HNSW, Annoy, pgvector, sqlite-vec, Milvus Lite, GGML, NumPy, Torch, RaBitQ, turbovec, zvec를 `backend`로 지정할 수 있다. 일부는 `txtai[ann]` 설치가 필요하다.' },
          { q: 'txtai는 Chroma와 어떻게 다른가?', a: '둘 다 임베디드로 실행할 수 있다. txtai는 여기에 RAG 파이프라인, 에이전트, 멀티 모델 워크플로를 한 패키지에 담고 있으며 REST나 MCP API로 제공할 수도 있다.' },
          { q: 'txtai는 Qdrant와 어떻게 다른가?', a: 'Qdrant는 자체 프로세스(Docker 또는 관리형 클라우드 엔드포인트를 통해)로 실행되고 여러 클라이언트가 동시에 조회하도록 설계된 전용 벡터 데이터베이스 서비스다. txtai는 단일 애플리케이션 프로세스 안에 임베디드로 실행되며, 그 동시성과 수평 확장성을 배포 부담 제로와 맞바꾼다.' },
          { q: 'txtai는 검색 증강 생성(RAG)을 지원하는가?', a: '그렇다. `RAG` 파이프라인은 `Embeddings` 인덱스와 로컬 또는 API LLM을 결합해 관련 구절을 검색하고 답을 생성하며, 원하면 원문 참조도 돌려준다. 컨텍스트는 웹과 SQL에서도 가져올 수 있다.' },
          { q: 'txtai는 클라우드 API 대신 로컬 LLM을 사용할 수 있는가?', a: '그렇다. txtai는 Hugging Face Transformers, llama.cpp(GGUF 형식), Ollama, vLLM을 통해 완전히 로컬에서 실행되는 모델을 로드할 수 있고, API 기반 모델을 선호할 경우 LiteLLM을 통해 OpenAI, Anthropic Claude, AWS Bedrock으로 라우팅할 수 있다 — 동일한 `LLM`/`RAG` 파이프라인 인터페이스가 두 경우 모두를 다룬다.' },
          { q: 'txtai는 AI 에이전트를 지원하는가?', a: '그렇다. txtai 에이전트는 임베딩, 파이프라인, 워크플로를 연결해 여러 단계 작업을 처리한다. 기본은 smolagents이고 Pydantic AI를 선택할 수 있으며 `agents.md`와 `skill.md`를 지원한다.' },
          { q: 'txtai는 어떤 라이선스로 배포되는가?', a: 'Apache License 2.0으로, 로열티 없이 상업적 사용, 수정, 재배포를 허용한다 — Chroma와 Qdrant가 사용하는 것과 같은 관대한 라이선스다.' },
          { q: 'txtai는 누가 유지관리하는가?', a: 'txtai는 David Mezzetti가 설립한 회사인 NeuML이 개발하고 유지관리한다. NeuML은 오픈소스 라이브러리를 유지관리하는 것과 별도로 txtai 스택을 중심으로 유료 AI 컨설팅 서비스도 제공한다.' },
          { q: 'txtai는 한 머신에 들어가지 않는 대규모 데이터셋을 처리할 수 있는가?', a: '기본 임베디드 모드에서는 인덱스가 한 대의 머신에 있으므로 불가능하다. 인덱스를 샤드로 나누는 API 클러스터 구성 요소가 있지만 API 서버를 운영해야 한다. 대규모 공유 데이터라면 전용 벡터 데이터베이스가 대체로 더 간단하다.' },
          { q: 'txtai는 첫 번째 RAG 프로토타입에 좋은 선택인가?', a: '그렇다, 특히 Python 개발자에게는 그렇다 — 인덱스, RAG 파이프라인, 필요하면 LLM까지 포함한 전체 스택을 `pip install txtai` 한 번으로 설치할 수 있고, 애플리케이션 로직 첫 줄을 쓰기 전에 데이터베이스 컨테이너를 세울 필요 없이 단일 스크립트로 실행된다.' },
          { q: 'PDF나 Office 파일을 txtai에 넣고 출처를 받으려면?', a: '`pip install "txtai[pipeline-data]"`를 설치하고 `Textractor` 파이프라인으로 파일을 추출·분할한 뒤 `Embeddings(content=True)`로 조각을 인덱싱한다. 임베딩 모델은 `path`로 직접 고른다. `RAG` 파이프라인은 사용한 구절의 참조를 돌려줄 수 있다.' },
          { q: 'txtai는 하이브리드 검색과 SQL 쿼리를 지원하나?', a: '그렇다. `Embeddings(hybrid=True)`는 키워드(sparse) 인덱스와 밀집 벡터 인덱스를 함께 쓴다. `content=True`이면 `select id, text, score from txtai where similar(\'query\')` 같은 SQL 조회와 저장 필드 필터링도 가능하다.' },
          { q: '벡터 DB를 직접 호스팅하는 운영 부담 없이, 오프라인으로 쓸 수 있나?', a: '로컬 모델을 쓰면 가능하다. 임베딩 모델과 LLM은 처음 사용할 때 Hugging Face Hub에서 내려받거나 로컬 폴더에서 불러온다. 이후 인덱싱과 검색은 자체 머신에서 실행되며, API 모델을 설정할 때만 텍스트가 외부 업체로 전송된다. 별도의 데이터베이스 서버는 필요 없다.' },
          { q: 'txtai를 테스트와 CI에 쓸 수 있나?', a: '그렇다. 테스트 안에서 `Embeddings().index(data)`로 인덱스를 만들고 `save`를 생략하면 시작할 데이터베이스 서비스가 없다. 모델을 고정하고 CI에서 다운로드를 캐시하면 실행 결과를 재현하기 쉽다.' },
          { q: 'txtai 기반 애플리케이션은 어떻게 배포하나?', a: 'Python 앱에 포함해 배포하거나 서비스로 실행한다. REST API는 `uvicorn "txtai.api:app"`로 띄우고, MCP 서버도 제공되며, NeuML은 CPU와 GPU용 Docker 이미지를 배포한다. 공식 문서는 컨테이너 오케스트레이션과 서버리스도 다룬다.' },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub의 neuml/txtai](https://github.com/neuml/txtai) — 소스 저장소, README, 릴리스 이력(Apache 2.0).',
          '[txtai 공식 문서](https://neuml.github.io/txtai) — 임베딩, 파이프라인, 워크플로, 에이전트, API/MCP 서버 설정 참고.',
          '[txtai 예제 노트북](https://neuml.github.io/txtai/examples) — 검색, RAG, 에이전트, 워크플로를 다루는 70개 이상의 노트북.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[2026년 최고의 로컬 RAG 임베딩 모델](/ko/power-local-llm/best-embedding-models-local-rag-2026) — txtai가 인덱싱에 사용할 임베딩 모델 선택하기.',
          '[비즈니스 문서를 위한 최고의 RAG 도구](/ko/power-local-llm/best-rag-tools-for-business-documents-2026) — 라이브러리 대신 UI를 원하는 독자를 위한 문서 챗 플랫폼 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 이 글이 속한 로컬 AI 도구 전체 카탈로그.',
          '[2026년 최고의 벡터 데이터베이스: Qdrant vs Pinecone vs Weaviate vs Chroma](/ko/local-llms/best-vector-database) — 임베디드 인덱스로 부족할 때를 위한 독립형 벡터 데이터베이스 서비스.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/txtai-embedded-vector-database-review-hero-ar.webp',
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-13',
    publishDate: '2026-09-02',
    dateModified: '2026-12-13',
    educationalLevel: 'Advanced',
    audience: 'مطورو Python الذين يقيّمون قاعدة بيانات متجهية مضمّنة مع مكتبة RAG بدلاً من تشغيل قاعدة بيانات متجهية منفصلة مع إطار عمل تنسيق مستقل',
    primaryTerm: 'txtai',
    title: 'مراجعة txtai: قاعدة بيانات متجهية مضمّنة بلا خادم (Apache 2.0)',
    seoTitle: 'txtai: قاعدة بيانات متجهية مضمّنة دون خادم',
    intro: 'تجمع معظم أنظمة RAG بين ثلاثة عناصر منفصلة: قاعدة بيانات متجهية تعمل كخدمة مستقلة، وخط أنابيب للتضمينات (embeddings)، وإطار عمل لتنسيق استدعاءات نموذج اللغة الكبير. تدمج txtai هذه العناصر الثلاثة في حزمة Python واحدة تعمل ضمن العملية نفسها، دون الحاجة إلى خادم منفصل.',
    metaDescription: 'txtai مكتبة Python مفتوحة المصدر ومجانية (Apache 2.0) تجمع قاعدة بيانات متجهية مضمّنة وخطوط أنابيب RAG وسير عمل نماذج اللغة الكبيرة في حزمة واحدة، دون خادم منفصل.',
    readTime: '12 دقيقة قراءة',
    targetKeywords: [
      'مراجعة txtai',
      'txtai مقابل chroma',
      'قاعدة بيانات متجهية مضمّنة python',
      'شرح txtai',
      'txtai مقابل qdrant',
      'قاعدة بيانات متجهية in-process',
    ],
    leadAnswerBlock: 'txtai مكتبة Python مجانية ومفتوحة المصدر (Apache 2.0) تجمع بين قاعدة بيانات متجهية والبحث الدلالي وخطوط أنابيب RAG وسير عمل نماذج اللغة الكبيرة في حزمة واحدة — تعمل مضمّنة داخل عملية التطبيق، تماماً مثل SQLite، بدلاً من الحاجة إلى خادم قاعدة بيانات منفصل.',
    quickAnswerTop: {
      ar: {
        question: 'هل تحتاج txtai إلى خادم قاعدة بيانات منفصل؟',
        answer: 'لا. تشغّل txtai فهرس المتجهات داخل عملية Python لديك، كما يُدمج SQLite داخل التطبيق. افتراضياً هو فهرس Faiss يحتفظ به برنامجك ويُكتب على القرص عبر `embeddings.save()`. ويُضاف مخزن محتوى SQLite عند ضبط `content=True`.',
        bullets: [
          'pip install txtai — حزمة واحدة فقط، دون Docker أو عملية خادم',
          'خلفية ANN الافتراضية هي Faiss، وتشمل البدائل HNSW وAnnoy وpgvector وMilvus Lite',
          'تخزين المحتوى اختياري: مع `content=True` يُحفظ النص في SQLite افتراضياً',
          'ترخيص Apache 2.0، تصونه شركة NeuML (المؤسس David Mezzetti)',
          `${starsFor('ar')('txtai')} نجمة على GitHub`,
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      { label: 'الخلاصة', anchor: 'tldr' },
      { label: 'ما هي txtai؟', anchor: 'what-is-txtai' },
      { label: 'كيف تعمل البنية المضمّنة؟', anchor: 'how-does-txtai-embedded-architecture-work' },
      { label: 'txtai مقابل قاعدة بيانات متجهية مستقلة', anchor: 'txtai-vs-standalone-vector-database' },
      { label: 'هل تدعم txtai تقنية RAG والوكلاء؟', anchor: 'does-txtai-support-rag-and-agents' },
      { label: 'ما نماذج اللغة الكبيرة التي تعمل مع txtai؟', anchor: 'which-llms-work-with-txtai' },
      { label: 'كيف تُعِدّ txtai؟', anchor: 'how-do-you-set-up-txtai' },
      { label: 'لمن تناسب txtai؟', anchor: 'who-should-use-txtai' },
      { label: 'txtai مقابل البدائل', anchor: 'txtai-vs-alternatives' },
      { label: 'أخطاء شائعة', anchor: 'common-mistakes' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'الخلاصة — txtai في 2026',
        isTldr: true,
        snippetBlocks: [
          { type: 'one-sentence', text: 'txtai مكتبة Python مجانية ومفتوحة المصدر (Apache 2.0) تجمع قاعدة بيانات متجهية وبحثاً دلالياً وخطوط أنابيب RAG وتنسيق نماذج اللغة الكبيرة في حزمة مضمّنة واحدة، دون خادم منفصل.' },
          { type: 'plain-terms', text: 'بدلاً من تشغيل Chroma أو Qdrant كخدمة في الخلفية وإضافة إطار عمل منفصل فوقها، يكفي تثبيت txtai عبر pip للحصول على مخزن المتجهات والبحث ومنطق RAG داخل برنامج Python نفسه — تماماً كما تعيش SQLite داخل التطبيق بدلاً من العمل كخادم قاعدة بيانات مستقل.' },
        ],
        items: [
          'ترخيص Apache 2.0، مجاني ومفتوح المصدر، ولا توجد فئة مدفوعة منفصلة للمكتبة نفسها',
          'مضمّنة افتراضياً: فهرس Faiss داخل عمليتك، وتخزين محتوى SQLite اختياري، وتُحفظ كملفات محلية',
          'حزمة واحدة تغطي البحث المتجهي وRAG والوكلاء وسير العمل متعدد النماذج — وليس تخزين المتجهات فقط',
          'مبنية على Hugging Face Transformers وSentence Transformers وFastAPI؛ تتطلب Python 3.11 أو أحدث',
          'تدعم كلاً من نماذج اللغة المحلية (Hugging Face وllama.cpp وOllama وvLLM) والنماذج المعتمدة على واجهة برمجة تطبيقات (OpenAI وClaude وAWS Bedrock عبر LiteLLM)',
          'تصونها NeuML (المؤسس David Mezzetti)، وخدمة الاستضافة txtai.cloud لا تزال قيد البناء',
        ],
        callouts: [
          { type: 'note', text: 'تستبدل txtai قابلية التوسع الأفقي التي تتمتع بها خدمة قاعدة بيانات متجهية مخصصة بانعدام أي عبء نشر. هذه المقايضة منطقية للتطبيقات ذات العقدة الواحدة والنماذج الأولية — وليس لمجموعات البيانات التي تحتاج إلى التوزع على عدة أجهزة.' },
        ],
      },
      overview: {
        id: 'what-is-txtai',
        title: 'ما هي txtai؟',
        content: 'txtai إطار عمل Python مفتوح المصدر (ترخيص Apache 2.0، github.com/neuml/txtai) للبحث الدلالي وتنسيق نماذج اللغة الكبيرة وسير عمل نماذج اللغة، بناه وتصونه NeuML. المكوّن الأساسي فيه هو قاعدة بيانات embeddings، ويصفها التوثيق الرسمي بأنها اتحاد بين فهارس متجهية (كثيفة ومتفرقة) وشبكات رسوم بيانية وقواعد بيانات علائقية ضمن كائن واحد.',
        items: [
          'البحث المتجهي: تضمينات كثيفة ومتفرقة، وتصفية بلغة SQL، ونمذجة المواضيع، وتحليل الرسوم البيانية، وفهرسة متعددة الوسائط (نص، مستندات، صوت، صور، فيديو) ضمن فهرس واحد',
          'خطوط الأنابيب: أغلفة جاهزة حول نماذج اللغة لأداء مهام الإجابة عن الأسئلة والتلخيص والترجمة والنسخ الصوتي ووسم النصوص',
          'سير العمل: ربط عدة خطوط أنابيب في مهمة معالجة واحدة، من نص برمجي بسيط بخطوتين إلى معالجة دفعية متعددة النماذج',
          'الوكلاء: وكلاء مستقلون يجمعون التضمينات وخطوط المعالجة وسير العمل، مبنيون على smolagents افتراضياً مع Pydantic AI خياراً',
          'واجهات برمجة التطبيقات والروابط: خدمة REST/FastAPI إضافة إلى خادم Model Context Protocol (MCP)، مع روابط عميل للغات JavaScript وJava وRust وGo',
          'أكثر من 70 دفتر ملاحظات توضيحي يغطي إطار العمل بالكامل، ويُصان جنباً إلى جنب مع المكتبة الأساسية',
        ],
        note: 'تقدّم NeuML أيضاً خدمات استشارية مدفوعة في الذكاء الاصطناعي حول منظومة txtai، وتعمل على تطوير منتج استضافة منفصل باسم txtai.cloud لم يُطلق بعد. أما المكتبة مفتوحة المصدر نفسها فلا تحمل أي رسوم ترخيص أو حد للاستخدام. أحدث إصدار هو v9.15.0 المنشور في 23 نوفمبر 2026، وآخر تحديث للمستودع في 12 ديسمبر 2026.',
      },
      architecture: {
        id: 'how-does-txtai-embedded-architecture-work',
        title: 'كيف تعمل البنية المضمّنة في txtai؟',
        content: '**يحتفظ كائن `Embeddings` في txtai بفهرس المتجهات داخل عملية Python لديك ويحفظه في ملفات محلية، بدل التواصل مع خدمة قاعدة بيانات منفصلة.** يستخدم الفهرس Faiss افتراضياً. يظل تخزين المحتوى معطلاً حتى تضبط `content=True`، فتُضاف قاعدة SQLite محلية. وهو نموذج الدمج نفسه في SQLite، بخلاف قواعد العميل/الخادم مثل PostgreSQL.',
        items: [
          'محرك ANN (إعداد `backend`): الافتراضي هو Faiss؛ وتُدعم HNSW وAnnoy وpgvector كبدائل قابلة للاستبدال دون تغيير باقي الكود',
          'تخزين المحتوى (إعداد `content`): الافتراضي عند التفعيل هو SQLite؛ ويُدعم أيضاً DuckDB أو قاعدة بيانات عميل/خادم عبر رابط اتصال للفرق التي تتجاوز ملفاً واحداً',
          'تخزين الكائنات: تخزين ثنائي اختياري للصور أو الكائنات المسلسلة (pickle) العشوائية، مبني فوق فهرس embeddings نفسه',
          'الاستمرارية: تكتب `embeddings.save(path)` الفهرس وقاعدة البيانات على القرص كدليل قابل للنقل، وتعيد `embeddings.load(path)` فتحه في عملية جديدة دون خطوة استيراد/تصدير',
          'لا توجد عملية خادم يجب تشغيلها أو مراقبتها أو تصحيحها — يعيش الفهرس ويزول مع عملية التطبيق نفسها، تماماً كما تفعل ذاكرة تخزين مؤقت في الذاكرة أو قائمة على الملفات',
        ],
        note: 'هذا هو القرار التصميمي الجوهري الذي يستند إليه كل ما تبقى في هذه المراجعة: txtai ليست عميلاً خفيفاً لقاعدة بيانات تعمل في مكان آخر. قاعدة البيانات هي المكتبة نفسها.',
      },
      differentiation: {
        id: 'txtai-vs-standalone-vector-database',
        title: 'ما الفرق بين txtai وقاعدة بيانات متجهية مستقلة؟',
        content: '**تعمل Qdrant وWeaviate وMilvus عادةً كخدمة مستقلة — حاوية أو نقطة نهاية مُدارة يتصل بها التطبيق عبر الشبكة.** أما txtai فتعمل داخل العملية المستدعية نفسها، بشكل يشبه الفرق بين SQLite وPostgreSQL: لا سلسلة اتصال، ولا عملية منفصلة يجب إبقاؤها حية، ولا قفزة شبكية بين الكود والفهرس.',
        subsections: [
          {
            title: 'ما تكسبه من تضمين قاعدة البيانات',
            content: 'لا توجد بنية تحتية يجب توفيرها — لا حاوية Docker، ولا نقطة نهاية سحابية مُدارة، ولا تجميع اتصالات. يتلخّص النشر في نسخ دليل واحد. بالنسبة للتطبيقات ذات العقدة الواحدة وأدوات سطر الأوامر وتطبيقات سطح المكتب والنماذج الأولية، يزيل هذا سطحاً تشغيلياً كاملاً (وقت التشغيل، المصادقة، زمن استجابة الشبكة) تفرضه قاعدة بيانات متجهية مستقلة حتى على نطاق صغير.',
          },
          {
            title: 'ما تتنازل عنه مقابل ذلك',
            content: 'يمكن الاستعلام عن خدمة قاعدة بيانات متجهية مستقلة من عمليات مستقلة متعددة في الوقت نفسه، وتوسيعها أفقياً عبر عدة أجهزة، وإدارتها بأدوات تشغيلية مخصصة (نسخ احتياطية، نسخ متماثلة، ضبط صلاحيات الوصول) منفصلة عن دورة حياة أي تطبيق بعينه. أما الفهرس المضمّن فيقتصر على العملية التي فتحته — والكتابة المتزامنة من عمليات متعددة ليست حالة الاستخدام الافتراضية، والمجموعات الضخمة جداً التي تحتاج إلى التوزع عبر عُقد متعددة تتجاوز ما يمكن أن يتحمّله فهرس ذو ملف واحد.',
          },
        ],
        callouts: [
          { type: 'note', text: 'تدعم Chroma أيضاً وضعاً مضمّناً. وtxtai مضمّنة افتراضياً كذلك، لكن يمكن لعمليات أخرى الوصول إليها عبر واجهة REST أو MCP التي تشغّلها عندئذ كخدمة.' },
        ],
      },
      ragAgents: {
        id: 'does-txtai-support-rag-and-agents',
        title: 'هل تدعم txtai تقنية RAG والوكلاء الذكيين؟',
        content: 'نعم — يُعد التوليد المعزز بالاسترجاع (RAG) والوكلاء المستقلون من حالات الاستخدام الأساسية في txtai، وليسا ميزات مُضافة فوق مخزن متجهات.',
        items: [
          'RAG: يربط خط `RAG` فهرس `Embeddings` بنموذج لغوي، ويسترجع المقاطع ذات الصلة ويولّد إجابة، ويمكنه أيضاً إرجاع مراجع إلى النص المصدر. ويمكن أن يأتي السياق من الويب وSQL',
          'الوكلاء: تربط التضمينات وخطوط المعالجة وسير العمل ووكلاء آخرين لإنجاز مهام متعددة الخطوات، وتستخدم smolagents افتراضياً (Pydantic AI اختياري) وتدعم `agents.md` و`skill.md`. التثبيت: `pip install "txtai[agent]"`',
          'سير العمل: يمكن ربط خطوط الأنابيب في مهام خطية أو متفرعة — مثل استخراج نص وتقسيمه إلى أجزاء وتضمينه ثم تلخيص كل جزء — دون كتابة كود الربط يدوياً',
          'رسوم المعرفة البيانية: يمكن لاستخراج الكيانات المدفوع بنموذج اللغة الكبير بناء رسم بياني دلالي فوق فهرس embeddings، ما يضيف تحليل العلاقات إلى البحث بالتشابه البسيط',
        ],
        note: 'تُعد تقنية RAG واحدة من عدة خطوط أنابيب في txtai. إذا كان المشروع يحتاج فقط إلى "البحث في مستنداتي وسؤال نموذج لغة كبير عنها"، فإن txtai تمثل نطاق تعلّم أوسع من أداة مخصصة للمحادثة مع المستندات — لكن الحزمة نفسها تغطي أيضاً الوكلاء وسير العمل متعدد النماذج إذا توسّع المشروع في ذلك الاتجاه.',
      },
      llmIntegration: {
        id: 'which-llms-work-with-txtai',
        title: 'ما نماذج اللغة الكبيرة التي يمكن استخدامها مع txtai؟',
        content: '**تدعم txtai النماذج المحلية والنماذج المعتمدة على واجهة برمجة التطبيقات عبر واجهتَي خط الأنابيب نفسيهما `LLM` و`RAG` — والتبديل بينهما تغيير في الإعدادات وليس إعادة كتابة للكود.**',
        rows: [
          { 'المسار': 'Hugging Face Transformers', 'النوع': 'محلي', 'ملاحظة': 'أي نموذج لغة سببي من Hugging Face Hub أو مسار محلي' },
          { 'المسار': 'llama.cpp', 'النوع': 'محلي', 'ملاحظة': 'نماذج مكمَّمة بصيغة GGUF، على المعالج أو بطاقة الرسوميات' },
          { 'المسار': 'Ollama', 'النوع': 'محلي', 'ملاحظة': 'عبر LiteLLM (`ollama/model`) أو واجهته المتوافقة مع OpenAI' },
          { 'المسار': 'vLLM', 'النوع': 'محلي / مُستضاف ذاتياً', 'ملاحظة': 'عبر واجهته المتوافقة مع OpenAI' },
          { 'المسار': 'LiteLLM', 'النوع': 'واجهة برمجة تطبيقات', 'ملاحظة': 'يوجّه إلى OpenAI وAnthropic Claude وAWS Bedrock وغيرها' },
        ],
        columns: ['المسار', 'النوع', 'ملاحظة'],
        note: 'يحمّل مثال البدء السريع لـ RAG في txtai نموذج Hugging Face عبر مسار نصي (مثل `Qwen/Qwen3-0.6B`) مباشرة في خط أنابيب `RAG` إلى جانب فهرس embeddings — ولا حاجة إلى خادم نموذج لغة منفصل ما لم يُختَر تشغيل واحد لأسباب متعلقة بالإنتاجية.',
      },
      setupGuide: {
        id: 'how-do-you-set-up-txtai',
        title: 'كيف تُعِدّ txtai؟',
        content: 'يتطلب تشغيل فهرس بحث دلالي عاملاً أمرَ `pip install` وبضعة أسطر من Python — دون حاوية يجب إعدادها مسبقاً.',
        numberedItems: [
          'ثبِّت Python 3.11 أو أحدث، ثم ثبِّت الحزمة: `pip install txtai`. استخدم `pip install "txtai[pipeline-data]"` إذا احتجت أيضاً إلى استخراج المستندات (PDF وDOCX وHTML) لتقنية RAG.',
          'أنشئ فهرس embeddings في نص Python برمجي: `import txtai` ثم `embeddings = txtai.Embeddings()`.',
          'فهرِس قائمة مستندات: `embeddings.index(["Correct", "Not what we hoped"])`. يبني `index` فهرساً جديداً ويستبدل السابق، ولإضافة المدخلات أو تحديثها استخدم `embeddings.upsert()`.',
          'نفِّذ بحثاً دلالياً: تُعيد `embeddings.search("positive", 1)` أقرب النتائج من حيث المعنى، وليس من حيث تطابق الكلمات المفتاحية.',
          'اجعل الفهرس دائماً لإعادة استخدامه: تكتب `embeddings.save("index_path")` الفهرس على القرص؛ وأعِد فتحه لاحقاً بـ `embeddings.load("index_path")` — دون الحاجة إلى إعادة الفهرسة بين مرات التشغيل.',
          'لواجهة برمجة تطبيقات عبر الويب بدلاً من نص برمجي مضمّن: عرّف ملف `app.yml` بسيطاً يحدد نموذج `embeddings.path`، ثم شغّله بالأمر `CONFIG=app.yml uvicorn "txtai.api:app"` واستعلم عنه عبر HTTP باستخدام `curl`. يتطلب خادم الواجهة `pip install "txtai[api]"`.',
        ],
        codeBlock: `import txtai

# إنشاء فهرس embeddings (الافتراضي: Faiss + تخزين محلي)
embeddings = txtai.Embeddings()

# فهرسة النص — يصبح كل سلسلة نصية عنصراً قابلاً للبحث
embeddings.index(["Correct", "Not what we hoped"])

# بحث دلالي — يجد المعنى وليس مجرد تطابق الكلمات المفتاحية
results = embeddings.search("positive", 1)
print(results)  # [(0, 0.298...)] — الفهرس 0 ("Correct") هو الأقرب

# الحفظ على القرص لإعادة الاستخدام بعد إعادة تشغيل العملية
embeddings.save("index_path")`,
        codeLanguage: 'python',
        faqs: [
          { q: 'هل يحتاج المثال الأدنى لـ txtai إلى بطاقة رسوميات؟', a: 'لا. يعمل كل من نموذج التضمين الافتراضي (`sentence-transformers/all-MiniLM-L6-v2`) ومحرك ANN من نوع Faiss على المعالج المركزي. تُسرّع بطاقة الرسوميات توليد التضمينات واستدلال نموذج اللغة الكبير في نطاق أوسع، لكنها ليست ضرورية لتنفيذ هذا الإعداد.' },
          { q: 'كيف تضيف التوليد المعزز بالاسترجاع إلى هذا الإعداد؟', a: 'أنشئ الفهرس بالأمر `txtai.Embeddings(content=True)` ليتمكن الخط من قراءة النص المخزّن، ثم مرّره إلى `txtai.RAG(embeddings, "model-name")` مع `template` يتضمن `{question}` و`{context}`، ثم استدعِ `rag("سؤالك")`.' },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use-txtai',
        title: 'لمن تناسب txtai؟',
        content: '**استخدم txtai إذا أردت اعتمادية Python واحدة للبحث وRAG والوكلاء دون بنية تحتية يجب تشغيلها — وتجنّبها إذا احتجت إلى مخزن متجهات قابل للتوسع أفقياً لخدمة تطبيقات مستقلة كثيرة.**',
        subsections: [
          {
            title: 'استخدم txtai إذا',
            list: [
              'كنت تبني تطبيق Python ذا عقدة واحدة، أو أداة سطر أوامر، أو تطبيق سطح مكتب، وتريد بحثاً متجهياً دون نشر خدمة قاعدة بيانات',
              'أردت أن يأتي RAG والوكلاء وسير العمل متعدد النماذج من حزمة واحدة، بدلاً من الجمع بين قاعدة بيانات متجهية وإطار عمل تنسيق منفصل',
              'يتسع جهاز واحد لفهرسك، وعدد المتجهات الممكن يعتمد على الأبعاد وإعدادات الفهرس والذاكرة المتاحة',
              'كانت الأولوية للنموذج الأولي، ويمكن تأجيل قرار "أي خدمة قاعدة بيانات متجهية يجب نشرها" حتى يثبت المشروع جدواه',
            ],
          },
          {
            title: 'تجنّب txtai إذا',
            list: [
              'احتجت إلى مخزن متجهات يُستعلم عنه في الوقت نفسه من خدمات أو تطبيقات مستقلة كثيرة — تلك مهمة قاعدة بيانات عميل/خادم وليست مضمّنة',
              'وجب توزيع مجموعتك عبر عدة أجهزة لأنها تتجاوز ما يمكن أن تحمله عقدة واحدة في الذاكرة أو على القرص',
              'أردت أداة إنشاء سير عمل مرئية بلا كود — فـ txtai مكتبة Python أولويتها الكود، دون لوحة سحب وإفلات',
              'احتجت إلى ضمانات خدمة مُدارة (اتفاقية مستوى خدمة، أدوات تشغيلية مخصصة، ضبط صلاحيات وصول منفصل عن التطبيق) لا يوفرها اليوم سوى مزوّد قاعدة بيانات متجهية مُستضافة',
            ],
          },
        ],
        callouts: [
          { type: 'note', text: 'الخلاصة النهائية: اختر txtai عندما يكون القيد "تطبيق Python واحد، جهاز واحد، أقل تشغيل ممكن". واختر قاعدة بيانات متجهية مستقلة (Qdrant أو Weaviate أو Milvus) عندما يكون القيد "خدمات كثيرة يجب أن تستعلم عن الفهرس نفسه، على نطاق واسع، منذ اليوم الأول".' },
        ],
      },
      comparisonTable: {
        id: 'txtai-vs-alternatives',
        title: 'txtai مقابل Chroma وQdrant وLlamaIndex',
        content: 'تحل هذه الأدوات الأربع مشكلات متداخلة لكنها مختلفة: تتضمن txtai وChroma مخزناً للمتجهات، وQdrant خدمة قاعدة بيانات مخصصة، وLlamaIndex إطار تنسيق بمخزن افتراضي بسيط يُقرن عادةً بمخزن خارجي.',
        columns: ['الأداة', 'البنية', 'النشر', 'الترخيص', 'الأنسب لـ'],
        rows: [
          { 'الأداة': '[txtai](https://github.com/neuml/txtai)', 'البنية': 'قاعدة بيانات متجهية مضمّنة + RAG/وكلاء', 'النشر': 'In-process، دون خادم', 'الترخيص': 'Apache 2.0', 'الأنسب لـ': 'RAG ووكلاء Python في حزمة واحدة' },
          { 'الأداة': '[Chroma](https://www.trychroma.com)', 'البنية': 'قاعدة بيانات متجهية', 'النشر': 'وضع مضمّن أو خادم', 'الترخيص': 'Apache 2.0', 'الأنسب لـ': 'مخزن متجهات بسيط للنماذج الأولية' },
          { 'الأداة': '[Qdrant](https://qdrant.tech)', 'البنية': 'قاعدة بيانات متجهية', 'النشر': 'خادم (Docker/سحابة)', 'الترخيص': 'Apache 2.0', 'الأنسب لـ': 'بحث إنتاجي متعدد العملاء وواسع النطاق' },
          { 'الأداة': '[LlamaIndex](https://llamaindex.ai)', 'البنية': 'إطار عمل RAG/تنسيق', 'النشر': 'مخزن في الذاكرة أو خارجي', 'الترخيص': 'MIT', 'الأنسب لـ': 'موصلات بيانات فوق أي قاعدة بيانات متجهية' },
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة عند تقييم txtai',
        content: 'تنشأ هذه الأخطاء من تطبيق افتراضات خاصة بقواعد البيانات المتجهية القائمة على الخادم على مكتبة ذات نموذج نشر مختلف جوهرياً.',
        subsections: [
          {
            title: 'الخطأ الأول: توقع أن تتوسع txtai كقاعدة بيانات متجهية مُستضافة بشكل افتراضي',
            content: 'يرتبط الفهرس المضمّن بالعملية والجهاز اللذين فتحاه. إذا احتاجت نسخ كثيرة من التطبيق إلى الاستعلام عن فهرس واحد متنامٍ، فأنت بحاجة إلى إعداد مشترك: خادم واجهة txtai، أو خلفيات عميل/خادم مثل pgvector للمتجهات و`content: client` للمحتوى. والخيار الآخر قاعدة متجهات مخصصة.',
          },
          {
            title: 'الخطأ الثاني: التعامل مع txtai باعتبارها "مجرد" قاعدة بيانات متجهية',
            content: 'يؤدي تقييم txtai بناءً على جودة بحث ANN وحدها إلى إغفال معظم ما تقدّمه الحزمة. تُعد خطوط الأنابيب وسير العمل والوكلاء وبناء رسوم المعرفة البيانية وحدات أساسية لا إضافات — والمقارنة العادلة تزنها أيضاً مقابل تجميع قاعدة بيانات متجهية بشكل منفصل مع LangChain أو LlamaIndex أو إطار عمل مشابه.',
          },
          {
            title: 'الخطأ الثالث: افتراض أن NeuML تبيع بالفعل نسخة مُستضافة',
            content: 'لا تحمل المكتبة مفتوحة المصدر أي رسوم ترخيص. تقدّم NeuML استشارات مدفوعة حول منظومة txtai، وتعمل وفق توثيقها الرسمي على تطوير منتج استضافة منفصل باسم txtai.cloud — لكن هذا المنتج لا يزال قيد التطوير، وليس منتجاً جاهزاً ومسعّراً يمكن تقييمه.',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          { q: 'هل txtai مجانية الاستخدام؟', a: 'نعم. txtai مفتوحة المصدر بترخيص Apache 2.0 دون حد للاستخدام أو رسوم ترخيص للمكتبة نفسها. تبيع NeuML، الشركة التي تصونها، استشارات مدفوعة في الذكاء الاصطناعي، وتطوّر بشكل منفصل منتج استضافة باسم txtai.cloud لم يُطلق بعد.' },
          { q: 'هل تحتاج txtai إلى خادم قاعدة بيانات منفصل؟', a: 'لا. تشغّل txtai فهرس المتجهات داخل عملية Python لديك. افتراضياً هو فهرس Faiss تحفظه في ملفات محلية، ويضيف `content=True` مخزن SQLite. ولا خادم تنشره ما لم تختر تشغيل واجهة txtai.' },
          { q: 'ما محركات ANN التي تدعمها txtai إلى جانب Faiss؟', a: 'Faiss هي الافتراضية، وهناك أيضاً HNSW وAnnoy وpgvector وsqlite-vec وMilvus Lite وGGML وNumPy وTorch وRaBitQ وturbovec وzvec عبر الإعداد `backend`. ويتطلب بعضها `txtai[ann]`.' },
          { q: 'ما الفرق بين txtai وChroma؟', a: 'كلتاهما تعمل مضمّنة. وتجمع txtai أيضاً خطوط RAG والوكلاء وسير العمل متعدد النماذج في الحزمة نفسها، ويمكن تقديمها عبر واجهة REST أو MCP.' },
          { q: 'ما الفرق بين txtai وQdrant؟', a: 'Qdrant خدمة قاعدة بيانات متجهية مخصصة، مصممة للعمل كعملية مستقلة (عبر Docker أو نقطة نهاية سحابية مُدارة) ولاستقبال استعلامات من عملاء كثيرين في الوقت نفسه. تعمل txtai مضمّنة داخل عملية تطبيق واحدة، مستبدلة تلك التزامنية والتوسع الأفقي بانعدام أي عبء نشر.' },
          { q: 'هل تدعم txtai التوليد المعزز بالاسترجاع (RAG)؟', a: 'نعم. يجمع خط `RAG` فهرس `Embeddings` مع نموذج لغوي محلي أو عبر API، ويسترجع المقاطع ذات الصلة ويولّد إجابة، مع مراجع اختيارية إلى النص المصدر. ويمكن أن يأتي السياق من الويب أو SQL.' },
          { q: 'هل يمكن لـ txtai استخدام نماذج لغة محلية بدلاً من واجهة برمجة تطبيقات سحابية؟', a: 'نعم. تحمّل txtai النماذج عبر Hugging Face Transformers وllama.cpp (بصيغة GGUF) وOllama أو vLLM لاستدلال محلي بالكامل، أو توجّه عبر LiteLLM إلى OpenAI أو Anthropic Claude أو AWS Bedrock عند تفضيل نموذج معتمد على واجهة برمجة تطبيقات — وتغطي واجهة خط الأنابيب نفسها `LLM`/`RAG` كلتا الحالتين.' },
          { q: 'هل تدعم txtai الوكلاء الذكيين؟', a: 'نعم. تربط وكلاء txtai التضمينات وخطوط المعالجة وسير العمل لمهام متعددة الخطوات. وتعمل على smolagents افتراضياً مع Pydantic AI خياراً، وتدعم `agents.md` و`skill.md`.' },
          { q: 'بأي ترخيص تُنشر txtai؟', a: 'ترخيص Apache 2.0، الذي يسمح بالاستخدام التجاري والتعديل وإعادة التوزيع دون أي إتاوات — وهو نفس الترخيص المتساهل الذي تستخدمه Chroma وQdrant.' },
          { q: 'من يصون txtai؟', a: 'تطوّر txtai وتصونها شركة NeuML، التي أسسها David Mezzetti. تقدّم NeuML، إلى جانب صيانة المكتبة مفتوحة المصدر، استشارات مدفوعة في الذكاء الاصطناعي حول منظومة txtai.' },
          { q: 'هل يمكن لـ txtai التعامل مع مجموعات بيانات ضخمة لا تسع على جهاز واحد؟', a: 'ليس في الوضع المضمّن الافتراضي، حيث يقيم الفهرس على جهاز واحد. لدى txtai مكوّن تجميع للواجهة يقسّم الفهرس إلى أجزاء (shards)، لكنه يتطلب تشغيل خوادم الواجهة. وللمجموعات الكبيرة المشتركة تكون قاعدة المتجهات المخصصة أبسط عادةً.' },
          { q: 'هل txtai خيار جيد لأول نموذج أولي لـ RAG؟', a: 'نعم، خصوصاً لمطور Python — إذ تُثبَّت المنظومة بأكملها (الفهرس، وخط أنابيب RAG، ونموذج لغة كبير اختيارياً) بأمر واحد `pip install txtai` وتعمل ضمن نص برمجي واحد، دون الحاجة إلى إعداد حاوية قاعدة بيانات قبل كتابة أول سطر من منطق التطبيق.' },
          { q: 'كيف أحمّل ملفات PDF أو Office في txtai وأحصل على الاستشهادات؟', a: 'ثبّت `pip install "txtai[pipeline-data]"`، واستخرج الملفات وقسّمها بخط `Textractor`، ثم فهرِس المقاطع بـ `Embeddings(content=True)`. وتختار نموذج التضمين بنفسك عبر `path`. ويمكن لخط `RAG` إرجاع مرجع المقطع المستخدم.' },
          { q: 'txtai كقاعدة بيانات متجهية بلغة Python: هل تدعم البحث الهجين وSQL؟', a: 'نعم. يجمع `Embeddings(hybrid=True)` بين فهرس الكلمات المفتاحية (sparse) وفهرس المتجهات الكثيف. ومع `content=True` يمكنك الاستعلام بـ SQL، مثل `select id, text, score from txtai where similar(\'query\')`، والتصفية على الحقول المخزنة.' },
          { q: 'هل تعمل txtai دون اتصال ودون واجهة طرف ثالث؟', a: 'نعم، مع النماذج المحلية. تُنزَّل نماذج التضمين والنماذج اللغوية من Hugging Face Hub عند أول استخدام أو تُحمَّل من مجلد محلي. بعد ذلك يمكن للفهرسة والبحث العمل على جهازك، ولا يُرسل النص إلى مزوّد خارجي إلا إذا ضبطت نموذجاً عبر API.' },
          { q: 'هل يمكن استخدام txtai في الاختبارات وCI؟', a: 'نعم. ابنِ الفهرس داخل الاختبار بـ `Embeddings().index(data)` دون استدعاء `save`، فلا توجد خدمة قاعدة بيانات لتشغيلها. ثبّت النموذج وخزّن تنزيله مؤقتاً في CI لتبقى النتائج قابلة للتكرار.' },
          { q: 'كيف أنشر تطبيقاً مبنياً على txtai؟', a: 'انشرها ضمن تطبيق Python أو قدّمها كخدمة: تعمل واجهة REST بالأمر `uvicorn "txtai.api:app"`، ويتوفر خادم MCP، وتنشر NeuML صور Docker للمعالج والبطاقة الرسومية. ويغطي التوثيق أيضاً تنسيق الحاويات والتشغيل دون خوادم.' },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[neuml/txtai على GitHub](https://github.com/neuml/txtai) — المستودع وملف README وسجل الإصدارات، بترخيص Apache 2.0.',
          '[توثيق txtai](https://neuml.github.io/txtai) — مرجع إعدادات التضمينات وخطوط المعالجة وسير العمل والوكلاء وخادم API/MCP.',
          '[دفاتر أمثلة txtai](https://neuml.github.io/txtai/examples) — أكثر من 70 دفتراً في البحث وRAG والوكلاء وسير العمل.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مواد ذات صلة',
        items: [
          '[أفضل نماذج التضمين المحلية لـ RAG في 2026](/ar/power-local-llm/best-embedding-models-local-rag-2026) — اختيار نموذج التضمين الذي تفهرس به txtai.',
          '[أفضل أدوات RAG لمستندات الأعمال](/ar/power-local-llm/best-rag-tools-for-business-documents-2026) — مقارنة منصات المحادثة مع المستندات لمن يفضل واجهة مستخدم بدلاً من مكتبة.',
          '[دليل برمجيات نماذج اللغة المحلية](/ar/directory) — الكتالوج الكامل لأدوات الذكاء الاصطناعي المحلي الذي ينتمي إليه هذا المقال.',
          '[أفضل قاعدة بيانات متجهية 2026: Qdrant مقابل Pinecone مقابل Weaviate مقابل Chroma](/ar/local-llms/best-vector-database) — خدمات قواعد بيانات متجهية مستقلة عندما لا يكفي الفهرس المضمّن.',
        ],
      },
    },
  },
}
