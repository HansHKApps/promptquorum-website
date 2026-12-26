// Slug: best-local-rag-tools
// Cluster: local-llms
// Freshness: semi_annual — refreshed 2026-12-26 (10 tools with licences and versions, runnable local code, security notes, which-tool guide); next_refresh_due 2027-06-26

import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    originalSource: 'none',
    nugget: 'none-found',
    theme: 'Tools & Interfaces',
    title: 'Best Local RAG Tools: 10 Picks for Chat Apps, Frameworks and Vector Databases',
    heroImage: '/images/best-local-rag-tools-overview-hero-en.webp',
    dateModified: '2026-12-26',
    seoTitle: 'Best Local RAG Tools: 10 Picks, Licences and Setup Code',
    intro: 'RAG (Retrieval-Augmented Generation) lets a local LLM answer questions about your own documents. This guide compares 10 open-source and source-available tools with their licences, current versions and last-update dates: chat apps with built-in RAG (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) and vector databases (Chroma, Qdrant, Weaviate, Milvus). It also gives local-model setup code that follows the current package layout and flags the ports and settings that expose a self-hosted RAG stack to your network.',
    metaDescription: 'Best local RAG tools: 10 picks compared, from Open WebUI and AnythingLLM to LlamaIndex, LangChain, Haystack and vector databases, with licences and code.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**For a simple local RAG, start with a chat app with built-in retrieval (Open WebUI or AnythingLLM). Use LlamaIndex, LangChain or Haystack for custom retrieval, with Chroma or Qdrant as vector database. Open WebUI\'s licence adds a branding condition above 50 end users in 30 days.**',
    audience: 'Developers and technical users setting up local document search with a local LLM',
    readTime: '12 min read',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'What Is RAG?',
        anchor: '#what-is-rag',
      },
      {
        label: 'Top 10 Local RAG Tools Compared',
        anchor: '#top-rag-tools',
      },
      {
        label: 'Which Tool Should You Pick?',
        anchor: '#which-tool',
      },
      {
        label: 'Open WebUI RAG',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: 'Vector Databases',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG vs Fine-Tuning',
        anchor: '#rag-vs-finetuning',
      },
      {
        label: 'Common Mistakes',
        anchor: '#common-mistakes',
      },
      {
        label: 'Common Questions',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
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
            text: 'Local RAG tools fall into three groups: chat apps with built-in retrieval (Open WebUI, AnythingLLM, RAGFlow), code frameworks (LlamaIndex, LangChain, Haystack) and vector databases (Chroma, Qdrant, Weaviate, Milvus).',
          },
          {
            type: 'plain-terms',
            text: 'RAG lets an AI model answer from files you give it instead of only from its training. If you just want to upload documents and ask questions, a chat app with built-in RAG is the simplest start; if you need custom search logic over many documents, a framework gives you more control.',
          },
        ],
        items: [
          'RAG means: split your documents into chunks, store them as embeddings, retrieve the chunks that match a question and let the model answer from them with sources.',
          '**Open WebUI** and **AnythingLLM** (MIT) are chat apps with built-in document upload; **RAGFlow** (Apache-2.0) focuses on document parsing and suggests a starting point of 4 CPU cores, 16 GB RAM and 50 GB disk.',
          '**LlamaIndex** (MIT), **LangChain** (MIT) and **Haystack** (Apache-2.0) are Python frameworks for custom RAG pipelines.',
          '**Chroma**, **Qdrant**, **Weaviate** and **Milvus** are vector databases; Chroma can run embedded in your Python process (Milvus also has an embedded Milvus Lite option, and Qdrant\'s Python client has a local mode), while Qdrant, Weaviate and Milvus are normally run as database servers.',
          '**Licences differ:** Open WebUI uses a BSD-3-based licence with a branding-preservation condition above 50 end users in 30 days; Weaviate is BSD-3-Clause, but code in its wl/ folder needs a commercial licence key.',
          '**Security:** a self-hosted chat UI or model server is reachable by anyone who can reach its port. Bind to 127.0.0.1 or put authentication and HTTPS in front before sharing.',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: 'What Is RAG (Retrieval-Augmented Generation)?',
        content: [
          '**RAG lets an LLM answer questions about your own documents without fine-tuning the model.** The technique was introduced by Lewis et al. (2020).',
          'The process: (1) load documents, (2) split them into chunks, (3) convert chunks to embeddings (numerical vectors), (4) store the embeddings in a vector database, (5) embed the question and retrieve the closest chunks, (6) pass chunks and question to the LLM, (7) the LLM answers from the chunks and can cite them.',
          'RAG fits when documents change often and you need source attribution, because updating the index does not require training. Where the data is processed depends on your setup: with a local embedding model and a local LLM, chunks and questions stay on the machine that runs them; with a cloud embedding or chat API, the text is sent to that provider.',
        ],
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'RAG pipeline: documents are uploaded, split into chunks, converted to embeddings and stored in a vector database; matching chunks are retrieved to generate a sourced answer.',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'Top 10 Local RAG Tools Compared',
        content: [
          '**These ten open-source and source-available projects cover the three layers of a local RAG stack.** Versions and last-update dates are the newer of the latest GitHub release and the last push, read from the GitHub API on 2026-12-26; all ten were updated within the last 3 months, so no staleness warning applies.',
        ],
        columns: [
          'Tool',
          'Type',
          'Best for',
          'Licence',
          'Version · last update',
        ],
        rows: [
          {
            Tool: '[Open WebUI](https://openwebui.com)',
            Type: 'Web app (Docker)',
            'Best for': 'Chat with file upload',
            Licence: 'Open WebUI License (BSD-3-based, branding clause)',
            'Version · last update': 'v0.14.3 · 2026-12-25',
          },
          {
            Tool: '[AnythingLLM](https://anythingllm.com)',
            Type: 'Desktop app / Docker',
            'Best for': 'Document chat, many LLM backends',
            Licence: 'MIT',
            'Version · last update': 'v1.21.0 · 2026-12-24',
          },
          {
            Tool: '[RAGFlow](https://ragflow.io)',
            Type: 'RAG engine (Docker Compose)',
            'Best for': 'Document parsing pipelines',
            Licence: 'Apache-2.0',
            'Version · last update': 'v1.1.0 · 2026-12-26',
          },
          {
            Tool: '[LlamaIndex](https://www.llamaindex.ai)',
            Type: 'Python framework',
            'Best for': 'Custom retrieval pipelines',
            Licence: 'MIT',
            'Version · last update': 'v0.14.26 · 2026-12-22',
          },
          {
            Tool: '[LangChain](https://www.langchain.com)',
            Type: 'Python framework',
            'Best for': 'Chains and agents',
            Licence: 'MIT',
            'Version · last update': '1.7.1 · 2026-12-26',
          },
          {
            Tool: '[Haystack](https://haystack.deepset.ai)',
            Type: 'Python framework',
            'Best for': 'Pipeline-based apps',
            Licence: 'Apache-2.0',
            'Version · last update': 'v3.6.0 · 2026-12-25',
          },
          {
            Tool: '[Chroma](https://www.trychroma.com)',
            Type: 'Vector DB (embedded)',
            'Best for': 'Small local projects',
            Licence: 'Apache-2.0',
            'Version · last update': 'v1.5.9 · 2026-12-25',
          },
          {
            Tool: '[Qdrant](https://qdrant.tech)',
            Type: 'Vector DB (server)',
            'Best for': 'Self-hosted vector search',
            Licence: 'Apache-2.0',
            'Version · last update': 'v1.21.0 · 2026-12-26',
          },
          {
            Tool: '[Weaviate](https://weaviate.io)',
            Type: 'Vector DB (server)',
            'Best for': 'Self-hosted or cloud search',
            Licence: 'BSD-3-Clause (wl/ folder: enterprise licence)',
            'Version · last update': 'v1.41.3 · 2026-12-24',
          },
          {
            Tool: '[Milvus](https://milvus.io)',
            Type: 'Vector DB (server)',
            'Best for': 'Self-hosted or cloud search',
            Licence: 'Apache-2.0',
            'Version · last update': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: 'Sources: each project\'s repository and LICENSE file (see Sources). Tools are listed by layer, not ranked. AnythingLLM is MIT per its README; Weaviate\'s README says most of its repository is BSD-3-Clause and files in its wl/ folder are only available under a commercial licence with a licence key. Milvus also has an embedded Milvus Lite option, and Qdrant\'s Python client has a local mode. A date can come from a push to the repository rather than from a release, so a project\'s last release can be older (for example, Chroma\'s last release, 1.5.9, is from May 2026).',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Which Local RAG Tool Should You Pick?',
        content: [
          '**Pick by what you want to do: ask questions about your files now, build your own retrieval code, or host a search backend.** A chat app and a framework are different layers, so choosing between Open WebUI and LlamaIndex is really a question about who does the setup: the app ships with upload and chat, while a framework gives you code to wire up yourself.',
          'Each platform also has its own list of RAG frameworks: [Best Local RAG Frameworks for Mac](/power-local-llm/best-local-rag-frameworks-for-mac), [Best Local RAG Frameworks for Windows](/power-local-llm/best-local-rag-frameworks-for-windows) and [Best Local RAG Frameworks for Linux](/power-local-llm/best-local-rag-frameworks-for-linux).',
        ],
        columns: [
          'Your goal',
          'Pick',
        ],
        rows: [
          {
            'Your goal': 'A web chat UI with accounts that you host in Docker',
            'Pick': 'Open WebUI',
          },
          {
            'Your goal': 'A desktop app for chatting with documents',
            'Pick': 'AnythingLLM',
          },
          {
            'Your goal': 'Scanned PDFs, layouts and tables',
            'Pick': 'RAGFlow',
          },
          {
            'Your goal': 'Your own retrieval code in Python',
            'Pick': 'LlamaIndex',
          },
          {
            'Your goal': 'Chains and agents around retrieval',
            'Pick': 'LangChain',
          },
          {
            'Your goal': 'Component-based search pipelines',
            'Pick': 'Haystack',
          },
          {
            'Your goal': 'A small project with vectors inside your Python process',
            'Pick': 'Chroma',
          },
          {
            'Your goal': 'A larger collection on a database server',
            'Pick': 'Qdrant, Weaviate or Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: 'How Do You Use Open WebUI RAG?',
        content: [
          '**Open WebUI is a self-hosted chat interface with document upload and knowledge collections.** It connects to Ollama and other OpenAI-compatible backends. The command below follows the project\'s Docker quick start and keeps the UI on localhost.',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**Licence:** Open WebUI\'s LICENSE is BSD-3-based and adds a condition that its branding must not be altered or removed, except for deployments with up to 50 end users in 30 days, with written permission, or other cases listed in the file. Read it before building a product on it.',
          '**Network:** when Open WebUI runs in Docker, the Open WebUI docs say Ollama on the host has to listen on 0.0.0.0 so the container can reach it. That makes Ollama reachable from your network without authentication, so restrict the port with a firewall.',
          '**Accounts:** the first account becomes the administrator and sign-up then turns off; new users stay pending until approved.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'What Is AnythingLLM?',
        content: [
          '**AnythingLLM is an MIT-licensed app for chatting with documents, available as a desktop app and as a Docker version.** Its README names LanceDB as the default vector database and lists Ollama, LM Studio, LocalAI and others as local model backends.',
        ],
        items: [
          'Multi-user support, custom roles and the embeddable chat widget are listed as Docker-version features in its README.',
          'Uploads (PDF, TXT, DOCX and others) are parsed by a separate collector service and answers show source citations.',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: 'How Do You Build RAG With LlamaIndex?',
        content: [
          '**LlamaIndex handles document loading, chunking, embedding and retrieval in Python.** LlamaIndex defaults to OpenAI models, so set the LLM and embedding model to local Ollama models as shown. The imports below resolve with the current packages; we have not benchmarked the answers.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'How Do You Build RAG With LangChain?',
        content: [
          '**LangChain provides splitters, embedding and chat-model integrations and vector-store connectors.** The classic RetrievalQA chain and the old `langchain.vectorstores` imports are not used here; this example uses the standalone integration packages. The imports resolve with the current packages; we have not benchmarked the answers.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Which Vector Database Fits Local RAG?',
        content: [
          '**Chroma** (Apache-2.0) can run inside your Python process, which suits small local projects. **Milvus** also offers Milvus Lite, a file-based local option (`pymilvus[milvus-lite]`), and Qdrant\'s Python client has a local mode for prototyping.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause; code in its wl/ folder needs a commercial licence key) and **Milvus** (Apache-2.0) are normally run as database servers you host yourself or use as a managed service; check each project\'s docs for sizing guidance.',
          'Start with the simplest option that fits your data volume; switching later means re-indexing, because embeddings from different models are not interchangeable.',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: 'Should You Use RAG or Fine-Tuning?',
        content: 'Use this framework:',
        items: [
          '**Use RAG if:** your documents change often, you need source attribution or you do not want to train a model.',
          '**Consider fine-tuning if:** the knowledge is stable and you want the model to adopt a style or domain behaviour; fine-tuning changes the model, RAG supplies context at question time.',
          '**Combining both** is possible: fine-tune for behaviour, add RAG for current facts.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Common Mistakes With Local RAG',
        items: [
          '**Leaving a chat UI or model server open to the network.** Bind to 127.0.0.1, or add authentication, HTTPS and a firewall before sharing.',
          '**Using the framework defaults.** LlamaIndex defaults to OpenAI models; without local models set, your text goes to a cloud API.',
          '**Mixing embedding models.** Chunks embedded with one model cannot be searched with another; re-index after changing it. `nomic-embed-text` is an English-focused option, `bge-m3` a multilingual one.',
          '**Judging chunk size in the wrong unit.** LangChain\'s text splitters count characters by default, LlamaIndex\'s SentenceSplitter counts tokens; check the unit your tool uses before copying a number, then start with a few hundred to about 1,000 and tune on your documents.',
          '**Not evaluating retrieval.** Test with questions whose answers you know and check that the retrieved chunks are the right ones.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Common Questions About Local RAG',
        faqs: [
          {
            q: 'What is the easiest local RAG tool?',
            a: 'A chat app with built-in retrieval: Open WebUI (Docker) or AnythingLLM (desktop app or Docker). Upload documents, connect a local model through Ollama, and ask questions.',
          },
          {
            q: 'How many documents can local RAG handle?',
            a: 'It depends on the vector database and your hardware. Chroma runs embedded in your process; Qdrant, Weaviate and Milvus are servers built for larger collections. Check each project\'s sizing documentation and test with your own data.',
          },
          {
            q: 'Can RAG work with scanned documents or images?',
            a: 'Only after the text is extracted. RAGFlow\'s README says its DeepDoc component does layout analysis, OCR and table recognition on CPU. For understanding images themselves, use a multimodal model.',
          },
          {
            q: 'Can I use cloud embeddings with a local LLM?',
            a: 'Yes, but your document chunks and questions are then sent to the embedding provider. For local processing, use a local embedding model such as one served by Ollama.',
          },
          {
            q: 'Is Open WebUI open source?',
            a: 'No, not in the strict sense: its source code is public under the Open WebUI License, a BSD-3-based licence that goes beyond plain BSD-3 with a branding-preservation condition for deployments above 50 end users in 30 days unless an exception applies. Read the LICENSE file for your use case.',
          },
          {
            q: 'Should I use Open WebUI or LlamaIndex for local RAG?',
            a: 'Use Open WebUI if you want a chat interface where you upload files and ask questions without writing code. Use LlamaIndex if you want to control loading, chunking and retrieval in Python. They are different layers, and a LlamaIndex pipeline can run behind your own app instead of a chat UI.',
          },
          {
            q: 'Which vector database works with LlamaIndex?',
            a: 'The LlamaIndex repository ships vector store integration packages for Chroma, Qdrant, Weaviate and Milvus, among others. For a small local project, start with Chroma, which can run inside your Python process; move to a server such as Qdrant, Weaviate or Milvus when the collection grows. Switching later means re-indexing.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Best Local LLM Frontends](/local-llms/best-local-llm-frontends) — chat interfaces such as Open WebUI.',
          '[How to Install Ollama](/local-llms/how-to-install-ollama) — setup for local models and embeddings.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — inference engines for RAG.',
          '[Local LLM OpenAI-Compatible API](/local-llms/local-llm-openai-compatible-api) — use local models via API in RAG pipelines.',
          '[LlamaIndex Review: Code-First RAG Framework](/power-local-llm/llamaindex-rag-framework-review) — architecture, LlamaCloud pricing and a code example.',
          '[Nosia](/power-local-llm/nosia-review) — Open-source assistant that answers from your own notes and documents and shows its sources; the Mac app runs the AI on the Mac, and Docker installs cover Linux, Windows and teams.',
          '[Morphik Core](/power-local-llm/morphik-core-review) — Source-available retrieval engine for documents, images and video that you can self-host with local models through Ollama.',
          '[RAG Assistant for Zotero](/power-local-llm/rag-assistant-for-zotero-review) — Desktop app that searches the PDFs in your Zotero library by meaning and keyword, with page-level passages and an optional local model.',
          '[AutoRAG](/power-local-llm/autorag-review) — Apache-2.0 search agent for your files, mail and chats with MCP; runs with Ollama or llama.cpp after configuration.',
          '[Best Local RAG Frameworks for Mac](/power-local-llm/best-local-rag-frameworks-for-mac) — a separate list of picks for Mac.',
          '[Best Local RAG Frameworks for Windows](/power-local-llm/best-local-rag-frameworks-for-windows) — a separate list of picks for Windows.',
          '[Best Local RAG Frameworks for Linux](/power-local-llm/best-local-rag-frameworks-for-linux) — a separate list of picks for Linux.',
          '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared) — the guide that compares document chat apps, RAG frameworks and search backends.',
          '[Best Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag) — desktop apps with built-in document chat: AnythingLLM, LM Studio and Jan compared.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker command, LICENSE terms, version v0.14.3.',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — First account is admin, new sign-ups stay pending, host Ollama must listen on 0.0.0.0 for Docker.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT licence, LanceDB default, desktop and Docker versions, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, DeepDoc parsing, suggested minimum hardware, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Local Ollama setup, MIT licence, v0.14.26.',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — Vector store integration packages for Chroma, Qdrant, Weaviate and Milvus.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT licence, langchain 1.7.1 release.',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — LangChain counts characters by default, LlamaIndex\'s SentenceSplitter counts tokens.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines and components, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.21.0.',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — local mode without a running server.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause, wl/ folder under a commercial licence key, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.8.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Original RAG paper.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Mejores herramientas de RAG local: 10 opciones para apps de chat, frameworks y bases vectoriales',
    heroImage: '/images/best-local-rag-tools-overview-hero-es.webp',
    dateModified: '2026-12-26',
    seoTitle: 'Mejores herramientas de RAG local: 10 opciones y licencias',
    intro: 'RAG (Retrieval-Augmented Generation) permite que un LLM local responda preguntas sobre tus propios documentos. Esta guía compara 10 herramientas de código abierto y de código disponible con sus licencias, versiones actuales y fechas de última actualización: aplicaciones de chat con RAG integrado (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) y bases de datos vectoriales (Chroma, Qdrant, Weaviate, Milvus). Incluye código para modelos locales con la estructura de paquetes actual y señala los puertos y ajustes que exponen una pila RAG autoalojada a tu red.',
    metaDescription: 'Mejores herramientas de RAG local: 10 opciones comparadas, de Open WebUI y AnythingLLM a LlamaIndex, Haystack y bases vectoriales, con licencias.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Para un RAG local sencillo, empieza con una app de chat con recuperación integrada (Open WebUI o AnythingLLM). Para recuperación a medida, usa LlamaIndex, LangChain o Haystack, con Chroma o Qdrant como base vectorial. La licencia de Open WebUI añade una condición de marca con más de 50 usuarios.**',
    audience: 'Desarrolladores y usuarios técnicos que configuran una búsqueda local de documentos con un LLM local',
    readTime: '12 min de lectura',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: '¿Qué es RAG?',
        anchor: '#what-is-rag',
      },
      {
        label: 'Las 10 mejores herramientas RAG locales comparadas',
        anchor: '#top-rag-tools',
      },
      {
        label: '¿Qué herramienta elegir?',
        anchor: '#which-tool',
      },
      {
        label: 'RAG en Open WebUI',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: 'Bases de datos vectoriales',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG o fine-tuning',
        anchor: '#rag-vs-finetuning',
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
            text: 'Las herramientas RAG locales se dividen en tres grupos: aplicaciones de chat con recuperación integrada (Open WebUI, AnythingLLM, RAGFlow), frameworks de código (LlamaIndex, LangChain, Haystack) y bases de datos vectoriales (Chroma, Qdrant, Weaviate, Milvus).',
          },
          {
            type: 'plain-terms',
            text: 'RAG permite que un modelo de IA responda a partir de archivos que le das, en lugar de solo de su entrenamiento. Si solo quieres subir documentos y hacer preguntas, una app de chat con RAG integrado es lo más sencillo; si necesitas lógica de búsqueda propia sobre muchos documentos, un framework da más control.',
          },
        ],
        items: [
          'RAG consiste en dividir tus documentos en fragmentos, guardarlos como embeddings, recuperar los que coinciden con una pregunta y dejar que el modelo responda con ellos citando fuentes.',
          '**Open WebUI** y **AnythingLLM** (MIT) son apps de chat con carga de documentos integrada; **RAGFlow** (Apache-2.0) se centra en el análisis de documentos y sugiere como punto de partida 4 núcleos de CPU, 16 GB de RAM y 50 GB de disco.',
          '**LlamaIndex** (MIT), **LangChain** (MIT) y **Haystack** (Apache-2.0) son frameworks de Python para pipelines RAG personalizados.',
          '**Chroma**, **Qdrant**, **Weaviate** y **Milvus** son bases de datos vectoriales; Chroma puede ejecutarse incrustada en tu proceso de Python (Milvus también tiene la opción incrustada Milvus Lite, y el cliente de Python de Qdrant tiene un modo local), mientras que Qdrant, Weaviate y Milvus se ejecutan normalmente como servidores de bases de datos.',
          '**Las licencias difieren:** Open WebUI usa una licencia basada en BSD-3 con una condición de conservación de marca por encima de 50 usuarios finales en 30 días; Weaviate es BSD-3-Clause, pero el código de su carpeta wl/ requiere una clave de licencia comercial.',
          '**Seguridad:** una interfaz de chat o un servidor de modelos autoalojado es accesible para cualquiera que alcance su puerto. Enlázalo a 127.0.0.1 o añade autenticación y HTTPS antes de compartirlo.',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: '¿Qué es RAG (Retrieval-Augmented Generation)?',
        content: [
          '**RAG permite que un LLM responda preguntas sobre tus propios documentos sin ajustar el modelo.** La técnica fue presentada por Lewis et al. (2020).',
          'El proceso: (1) cargar documentos, (2) dividirlos en fragmentos, (3) convertir los fragmentos en embeddings (vectores numéricos), (4) guardar los embeddings en una base de datos vectorial, (5) convertir la pregunta en embedding y recuperar los fragmentos más cercanos, (6) pasar fragmentos y pregunta al LLM, (7) el LLM responde a partir de los fragmentos y puede citarlos.',
          'RAG encaja cuando los documentos cambian a menudo y necesitas citar fuentes, porque actualizar el índice no exige entrenar. Dónde se procesan los datos depende de tu configuración: con un modelo de embeddings local y un LLM local, los fragmentos y las preguntas permanecen en la máquina que los procesa; con una API de embeddings o de chat en la nube, el texto se envía a ese proveedor.',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'Las 10 herramientas RAG locales comparadas',
        content: [
          '**Estos diez proyectos, de código abierto o disponible, cubren las tres capas de una pila RAG local.** Las versiones y fechas son la más reciente entre la última release de GitHub y el último push, leídas de la API de GitHub el 2026-12-26; los diez se actualizaron en los últimos 3 meses, por lo que no se aplica ninguna advertencia de abandono.',
        ],
        columns: [
          'Herramienta',
          'Tipo',
          'Ideal para',
          'Licencia',
          'Versión · última actualización',
        ],
        rows: [
          {
            Herramienta: '[Open WebUI](https://openwebui.com)',
            Tipo: 'App web (Docker)',
            'Ideal para': 'Chat con carga de archivos',
            Licencia: 'Open WebUI License (basada en BSD-3, cláusula de marca)',
            'Versión · última actualización': 'v0.14.3 · 2026-12-25',
          },
          {
            Herramienta: '[AnythingLLM](https://anythingllm.com)',
            Tipo: 'App de escritorio / Docker',
            'Ideal para': 'Chat con documentos, varios backends LLM',
            Licencia: 'MIT',
            'Versión · última actualización': 'v1.21.0 · 2026-12-24',
          },
          {
            Herramienta: '[RAGFlow](https://ragflow.io)',
            Tipo: 'Motor RAG (Docker Compose)',
            'Ideal para': 'Pipelines de análisis de documentos',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v1.1.0 · 2026-12-26',
          },
          {
            Herramienta: '[LlamaIndex](https://www.llamaindex.ai)',
            Tipo: 'Framework de Python',
            'Ideal para': 'Pipelines de recuperación a medida',
            Licencia: 'MIT',
            'Versión · última actualización': 'v0.14.26 · 2026-12-22',
          },
          {
            Herramienta: '[LangChain](https://www.langchain.com)',
            Tipo: 'Framework de Python',
            'Ideal para': 'Cadenas y agentes',
            Licencia: 'MIT',
            'Versión · última actualización': '1.7.1 · 2026-12-26',
          },
          {
            Herramienta: '[Haystack](https://haystack.deepset.ai)',
            Tipo: 'Framework de Python',
            'Ideal para': 'Apps basadas en pipelines',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v3.6.0 · 2026-12-25',
          },
          {
            Herramienta: '[Chroma](https://www.trychroma.com)',
            Tipo: 'BD vectorial (incrustada)',
            'Ideal para': 'Proyectos locales pequeños',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v1.5.9 · 2026-12-25',
          },
          {
            Herramienta: '[Qdrant](https://qdrant.tech)',
            Tipo: 'BD vectorial (servidor)',
            'Ideal para': 'Búsqueda vectorial autoalojada',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v1.21.0 · 2026-12-26',
          },
          {
            Herramienta: '[Weaviate](https://weaviate.io)',
            Tipo: 'BD vectorial (servidor)',
            'Ideal para': 'Autoalojada o en la nube',
            Licencia: 'BSD-3-Clause (carpeta wl/: licencia enterprise)',
            'Versión · última actualización': 'v1.41.3 · 2026-12-24',
          },
          {
            Herramienta: '[Milvus](https://milvus.io)',
            Tipo: 'BD vectorial (servidor)',
            'Ideal para': 'Autoalojada o en la nube',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: 'Fuentes: repositorio y archivo LICENSE de cada proyecto (ver Fuentes). Las herramientas se ordenan por capa, no por ranking. AnythingLLM es MIT según su README; el README de Weaviate indica que la mayor parte de su repositorio está bajo BSD-3-Clause y que los archivos de su carpeta wl/ solo están disponibles con una licencia comercial y una clave de licencia. Milvus también tiene la opción incrustada Milvus Lite, y el cliente de Python de Qdrant tiene un modo local. Una fecha puede proceder de un push al repositorio y no de una versión, así que la última versión de un proyecto puede ser más antigua (por ejemplo, la última versión de Chroma, 1.5.9, es de mayo de 2026).',
      },
      whichTool: {
        id: 'which-tool',
        title: '¿Qué herramienta de RAG local elegir?',
        content: [
          '**Elige según lo que quieras hacer: consultar tus archivos ya, escribir tu propio código de recuperación o alojar un backend de búsqueda.** Una app de chat y un framework son capas distintas, así que elegir entre Open WebUI y LlamaIndex es sobre todo decidir quién hace la configuración: la app trae subida de archivos y chat, mientras que un framework te da código que debes conectar tú.',
          'Cada plataforma tiene además su propia lista de frameworks RAG: [Mejores frameworks RAG locales para Mac](/es/power-local-llm/best-local-rag-frameworks-for-mac), [Mejores frameworks RAG locales para Windows](/es/power-local-llm/best-local-rag-frameworks-for-windows) y [Mejores frameworks RAG locales para Linux](/es/power-local-llm/best-local-rag-frameworks-for-linux).',
        ],
        columns: [
          'Tu objetivo',
          'Elección',
        ],
        rows: [
          {
            'Tu objetivo': 'Interfaz de chat web con cuentas, alojada en Docker',
            'Elección': 'Open WebUI',
          },
          {
            'Tu objetivo': 'App de escritorio para chatear con documentos',
            'Elección': 'AnythingLLM',
          },
          {
            'Tu objetivo': 'PDF escaneados, diseños y tablas',
            'Elección': 'RAGFlow',
          },
          {
            'Tu objetivo': 'Tu propio código de recuperación en Python',
            'Elección': 'LlamaIndex',
          },
          {
            'Tu objetivo': 'Cadenas y agentes alrededor de la recuperación',
            'Elección': 'LangChain',
          },
          {
            'Tu objetivo': 'Pipelines de búsqueda basados en componentes',
            'Elección': 'Haystack',
          },
          {
            'Tu objetivo': 'Proyecto pequeño, vectores dentro de tu proceso Python',
            'Elección': 'Chroma',
          },
          {
            'Tu objetivo': 'Colección grande en un servidor de base de datos',
            'Elección': 'Qdrant, Weaviate o Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: '¿Cómo se usa el RAG de Open WebUI?',
        content: [
          '**Open WebUI es una interfaz de chat autoalojada con carga de documentos y colecciones de conocimiento.** Se conecta a Ollama y a otros backends compatibles con OpenAI. El comando siguiente sigue el inicio rápido con Docker del proyecto y mantiene la interfaz en localhost.',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**Licencia:** la LICENSE de Open WebUI se basa en BSD-3 y añade la condición de no alterar ni eliminar su marca, salvo en despliegues de hasta 50 usuarios finales en 30 días, con permiso por escrito u otros casos indicados en el archivo. Léela antes de construir un producto sobre ella.',
          '**Red:** cuando Open WebUI se ejecuta en Docker, la documentación de Open WebUI indica que Ollama en el host debe escuchar en 0.0.0.0 para que el contenedor lo alcance. Eso hace que Ollama sea accesible desde tu red sin autenticación, así que restringe el puerto con un cortafuegos.',
          '**Cuentas:** la primera cuenta pasa a ser administradora y luego se desactiva el registro; los usuarios nuevos quedan pendientes hasta que se aprueban.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: '¿Qué es AnythingLLM?',
        content: [
          '**AnythingLLM es una app con licencia MIT para chatear con documentos, disponible como app de escritorio y como versión Docker.** Su README indica LanceDB como base vectorial predeterminada y menciona Ollama, LM Studio y LocalAI, entre otros, como backends de modelos locales.',
        ],
        items: [
          'Según su README, el soporte multiusuario, los roles personalizados y el widget de chat incrustable son funciones de la versión Docker.',
          'Los archivos subidos (PDF, TXT, DOCX y otros) los procesa un servicio colector independiente y las respuestas muestran citas de las fuentes.',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: '¿Cómo se construye RAG con LlamaIndex?',
        content: [
          '**LlamaIndex se encarga en Python de cargar, dividir, vectorizar y recuperar documentos.** LlamaIndex usa por defecto modelos de OpenAI, así que configura el LLM y el modelo de embeddings con modelos locales de Ollama como se muestra. Las importaciones siguientes funcionan con los paquetes actuales; no hemos medido la calidad de las respuestas.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: '¿Cómo se construye RAG con LangChain?',
        content: [
          '**LangChain ofrece divisores de texto, integraciones de modelos de embeddings y de chat, y conectores de almacenes vectoriales.** Aquí no se usan la cadena clásica RetrievalQA ni las antiguas importaciones `langchain.vectorstores`; el ejemplo usa los paquetes de integración independientes. Las importaciones funcionan con los paquetes actuales; no hemos medido la calidad de las respuestas.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: '¿Qué base de datos vectorial encaja con RAG local?',
        content: [
          '**Chroma** (Apache-2.0) puede ejecutarse dentro de tu proceso de Python, lo que sirve para proyectos locales pequeños. **Milvus** también ofrece Milvus Lite, una opción local basada en archivos (`pymilvus[milvus-lite]`), y el cliente de Python de Qdrant tiene un modo local para prototipos.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause; el código de su carpeta wl/ requiere una clave de licencia comercial) y **Milvus** (Apache-2.0) se ejecutan normalmente como servidores de bases de datos que alojas tú o usas como servicio gestionado; consulta la documentación de cada proyecto para dimensionar.',
          'Empieza con la opción más sencilla que encaje con tu volumen de datos; cambiar después implica reindexar, porque los embeddings de modelos distintos no son intercambiables.',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: '¿RAG o fine-tuning?',
        content: 'Una regla práctica:',
        items: [
          '**Usa RAG si:** tus documentos cambian a menudo, necesitas citar fuentes o no quieres entrenar un modelo.',
          '**Considera el fine-tuning si:** el conocimiento es estable y quieres que el modelo adopte un estilo o un comportamiento de dominio; el fine-tuning cambia el modelo, RAG aporta contexto en el momento de la pregunta.',
          '**Combinar ambos** es posible: fine-tuning para el comportamiento y RAG para datos actuales.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Errores comunes con RAG local',
        items: [
          '**Dejar una interfaz de chat o un servidor de modelos abierto a la red.** Enlázalo a 127.0.0.1 o añade autenticación, HTTPS y firewall antes de compartirlo.',
          '**Usar los valores predeterminados del framework.** LlamaIndex usa por defecto modelos de OpenAI; sin modelos locales configurados, tu texto se envía a una API en la nube.',
          '**Mezclar modelos de embeddings.** Los fragmentos vectorizados con un modelo no se pueden buscar con otro; reindexa tras cambiarlo. `nomic-embed-text` es una opción orientada al inglés, `bge-m3` una multilingüe.',
          '**Juzgar el tamaño de fragmento en la unidad equivocada.** Los divisores de texto de LangChain cuentan caracteres por defecto y el SentenceSplitter de LlamaIndex cuenta tokens; comprueba la unidad que usa tu herramienta antes de copiar una cifra y empieza con unos cientos hasta unos 1000; ajusta con tus documentos.',
          '**No evaluar la recuperación.** Prueba con preguntas cuya respuesta conoces y comprueba que los fragmentos recuperados sean los correctos.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Preguntas frecuentes sobre RAG local',
        faqs: [
          {
            q: '¿Cuál es la herramienta RAG local más fácil?',
            a: 'Una app de chat con recuperación integrada: Open WebUI (Docker) o AnythingLLM (app de escritorio o Docker). Sube documentos, conecta un modelo local mediante Ollama y haz preguntas.',
          },
          {
            q: '¿Cuántos documentos puede manejar un RAG local?',
            a: 'Depende de la base vectorial y de tu hardware. Chroma se ejecuta incrustada en tu proceso; Qdrant, Weaviate y Milvus son servidores pensados para colecciones mayores. Consulta la documentación de dimensionamiento de cada proyecto y prueba con tus propios datos.',
          },
          {
            q: '¿Puede RAG trabajar con documentos escaneados o imágenes?',
            a: 'Solo después de extraer el texto. El README de RAGFlow indica que su componente DeepDoc hace análisis de diseño, OCR y reconocimiento de tablas en CPU. Para entender las imágenes en sí, usa un modelo multimodal.',
          },
          {
            q: '¿Puedo usar embeddings en la nube con un LLM local?',
            a: 'Sí, pero entonces tus fragmentos de documentos y preguntas se envían al proveedor de embeddings. Para procesar en local, usa un modelo de embeddings local, por ejemplo servido con Ollama.',
          },
          {
            q: '¿Open WebUI es de código abierto?',
            a: 'No en sentido estricto: su código fuente es público bajo la Open WebUI License, una licencia basada en BSD-3 que va más allá del BSD-3 simple con una condición de conservación de marca en despliegues de más de 50 usuarios finales en 30 días salvo que se aplique una excepción. Lee el archivo LICENSE para tu caso de uso.',
          },
          {
            q: '¿Debo usar Open WebUI o LlamaIndex para RAG local?',
            a: 'Usa Open WebUI si quieres una interfaz de chat donde subir archivos y hacer preguntas sin escribir código. Usa LlamaIndex si quieres controlar en Python la carga, la división en fragmentos y la recuperación. Son capas distintas: un pipeline de LlamaIndex puede funcionar detrás de tu propia aplicación en lugar de una interfaz de chat.',
          },
          {
            q: '¿Qué base de datos vectorial funciona con LlamaIndex?',
            a: 'El repositorio de LlamaIndex incluye paquetes de integración con almacenes vectoriales, entre ellos Chroma, Qdrant, Weaviate y Milvus. Para un proyecto local pequeño, empieza con Chroma, que puede ejecutarse dentro de tu proceso de Python; pasa a un servidor como Qdrant, Weaviate o Milvus cuando la colección crezca. Cambiar más tarde implica reindexar.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Mejores interfaces para LLM locales](/es/local-llms/best-local-llm-frontends) — interfaces de chat como Open WebUI.',
          '[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama) — configuración para modelos locales y embeddings.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/es/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — motores de inferencia para RAG.',
          '[API compatible con OpenAI para LLM locales](/es/local-llms/local-llm-openai-compatible-api) — usa modelos locales por API en pipelines RAG.',
          '[Reseña de LlamaIndex: framework RAG centrado en código](/es/power-local-llm/llamaindex-rag-framework-review) — arquitectura, precios de LlamaCloud y un ejemplo de código.',
          '[Nosia](/es/power-local-llm/nosia-review) — Asistente de código abierto que responde a partir de tus notas y documentos y muestra sus fuentes; la app para Mac ejecuta la IA en el Mac, y las instalaciones con Docker cubren Linux, Windows y equipos.',
          '[Morphik Core](/es/power-local-llm/morphik-core-review) — Motor de recuperación con código disponible para documentos, imágenes y vídeo, autoalojable con modelos locales vía Ollama.',
          '[RAG Assistant for Zotero](/es/power-local-llm/rag-assistant-for-zotero-review) — App de escritorio que busca en los PDF de tu biblioteca de Zotero por significado y palabras clave, con pasajes por página y modelo local opcional.',
          '[AutoRAG](/es/power-local-llm/autorag-review) — Agente de búsqueda Apache-2.0 para archivos, correo y chats con MCP; con Ollama o llama.cpp tras configurarlo.',
          '[Mejores frameworks RAG locales para Mac](/es/power-local-llm/best-local-rag-frameworks-for-mac) — una lista aparte de opciones para Mac.',
          '[Mejores frameworks RAG locales para Windows](/es/power-local-llm/best-local-rag-frameworks-for-windows) — una lista aparte de opciones para Windows.',
          '[Mejores frameworks RAG locales para Linux](/es/power-local-llm/best-local-rag-frameworks-for-linux) — una lista aparte de opciones para Linux.',
          '[Herramientas locales de recuperación comparadas](/es/power-local-llm/local-llm-knowledge-retrieval-compared) — la guía que compara apps de chat con documentos, frameworks RAG y backends de búsqueda.',
          '[Mejores apps de IA local con RAG integrado](/es/power-local-llm/local-ai-app-with-built-in-rag) — apps de escritorio con chat integrado con documentos: AnythingLLM, LM Studio y Jan comparados.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Comando de Docker, términos de LICENSE, versión v0.14.3.',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — La primera cuenta es la de administrador, los registros nuevos quedan pendientes y Ollama en el host debe escuchar en 0.0.0.0 con Docker.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — Licencia MIT, LanceDB por defecto, versiones de escritorio y Docker, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, análisis con DeepDoc, hardware mínimo sugerido, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Configuración local con Ollama, licencia MIT, v0.14.26.',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — Paquetes de integración con almacenes vectoriales para Chroma, Qdrant, Weaviate y Milvus.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — Licencia MIT, release langchain 1.7.1.',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — LangChain cuenta caracteres por defecto; el SentenceSplitter de LlamaIndex cuenta tokens.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines y componentes, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.21.0.',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — modo local sin servidor en ejecución.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause, carpeta wl/ con clave de licencia comercial, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.8.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Artículo original de RAG.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'أفضل أدوات RAG المحلية: 10 اختيارات لتطبيقات الدردشة والأطر وقواعد البيانات المتجهية',
    heroImage: '/images/best-local-rag-tools-overview-hero-ar.webp',
    dateModified: '2026-12-26',
    seoTitle: 'أفضل أدوات RAG المحلية: 10 اختيارات مع التراخيص',
    intro: 'تتيح تقنية RAG (التوليد المعزَّز بالاسترجاع) لنموذج لغوي محلي أن يجيب عن أسئلة حول مستنداتك الخاصة. يقارن هذا الدليل 10 أدوات مفتوحة المصدر أو متاحة المصدر مع تراخيصها وإصداراتها الحالية وتواريخ آخر تحديث: تطبيقات دردشة بها RAG مدمج (Open WebUI وAnythingLLM وRAGFlow)، وأطر عمل (LlamaIndex وLangChain وHaystack)، وقواعد بيانات متجهية (Chroma وQdrant وWeaviate وMilvus). ويتضمن شيفرة لإعداد النماذج المحلية وفق بنية الحزم الحالية، ويشير إلى المنافذ والإعدادات التي تكشف بيئة RAG المستضافة ذاتيًا لشبكتك.',
    metaDescription: 'أفضل أدوات RAG المحلية: مقارنة 10 اختيارات من Open WebUI وAnythingLLM إلى LlamaIndex وLangChain وقواعد البيانات المتجهية مع التراخيص والأكواد.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**لإعداد RAG محلي بسيط، ابدأ بتطبيق دردشة يتضمن استرجاع المستندات (Open WebUI أو AnythingLLM). واستخدم LlamaIndex أو LangChain أو Haystack لمنطق استرجاع مخصص، مع Chroma أو Qdrant كقاعدة بيانات متجهية. يضيف ترخيص Open WebUI شرط الإبقاء على العلامة التجارية في عمليات النشر التي تتجاوز 50 مستخدمًا نهائيًا خلال 30 يومًا.**',
    audience: 'المطورون والمستخدمون التقنيون الذين يعدّون بحثًا محليًا في المستندات باستخدام نموذج لغوي محلي',
    readTime: '12 دقيقة للقراءة',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: 'أهم النقاط',
        anchor: '#key-takeaways',
      },
      {
        label: 'ما هي RAG؟',
        anchor: '#what-is-rag',
      },
      {
        label: 'مقارنة أفضل 10 أدوات RAG محلية',
        anchor: '#top-rag-tools',
      },
      {
        label: 'أي أداة تختار؟',
        anchor: '#which-tool',
      },
      {
        label: 'RAG في Open WebUI',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: 'قواعد البيانات المتجهية',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG أم الضبط الدقيق',
        anchor: '#rag-vs-finetuning',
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
            text: 'تنقسم أدوات RAG المحلية إلى ثلاث مجموعات: تطبيقات دردشة بها استرجاع مدمج (Open WebUI وAnythingLLM وRAGFlow)، وأطر برمجية (LlamaIndex وLangChain وHaystack)، وقواعد بيانات متجهية (Chroma وQdrant وWeaviate وMilvus).',
          },
          {
            type: 'plain-terms',
            text: 'تتيح RAG لنموذج الذكاء الاصطناعي الإجابة من الملفات التي تقدمها له بدل الاعتماد على تدريبه فقط. إذا أردت رفع مستندات وطرح أسئلة فحسب فأبسط بداية هي تطبيق دردشة به RAG مدمج؛ وإذا احتجت منطق بحث مخصصًا عبر مستندات كثيرة فإن الإطار البرمجي يمنحك تحكمًا أكبر.',
          },
        ],
        items: [
          'تعني RAG تقسيم مستنداتك إلى مقاطع وتخزينها كتضمينات واسترجاع المقاطع المطابقة للسؤال ليجيب النموذج منها مع ذكر المصادر.',
          '**Open WebUI** و**AnythingLLM** (MIT) تطبيقا دردشة برفع مستندات مدمج؛ و**RAGFlow** (Apache-2.0) يركز على تحليل المستندات ويقترح نقطة بداية من 4 أنوية معالج و16 GB ذاكرة و50 GB قرصًا.',
          '**LlamaIndex** (MIT) و**LangChain** (MIT) و**Haystack** (Apache-2.0) أطر Python لبناء خطوط RAG مخصصة.',
          '**Chroma** و**Qdrant** و**Weaviate** و**Milvus** قواعد بيانات متجهية؛ يمكن تشغيل Chroma مضمّنًا في عملية Python الخاصة بك (ولدى Milvus أيضًا خيار Milvus Lite المضمّن، ولعميل Python في Qdrant وضع محلي)، بينما تُشغَّل Qdrant وWeaviate وMilvus عادةً كخوادم قواعد بيانات.',
          '**التراخيص مختلفة:** يستخدم Open WebUI ترخيصًا مبنيًا على BSD-3 مع شرط الإبقاء على العلامة التجارية عند تجاوز 50 مستخدمًا نهائيًا خلال 30 يومًا؛ وWeaviate تحت BSD-3-Clause، لكن الشيفرة الموجودة في مجلد wl/ تتطلب مفتاح ترخيص تجاري.',
          '**الأمان:** واجهة دردشة أو خادم نماذج مستضاف ذاتيًا يستطيع أي شخص يصل إلى منفذه استخدامه. اربطه بـ 127.0.0.1 أو ضع أمامه مصادقة وHTTPS قبل المشاركة.',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: 'ما هي RAG (التوليد المعزَّز بالاسترجاع)؟',
        content: [
          '**تتيح RAG لنموذج لغوي الإجابة عن أسئلة حول مستنداتك دون ضبط النموذج بدقة.** قدّم هذه التقنية Lewis وآخرون (2020).',
          'الخطوات: (1) تحميل المستندات، (2) تقسيمها إلى مقاطع، (3) تحويل المقاطع إلى تضمينات (متجهات رقمية)، (4) تخزين التضمينات في قاعدة بيانات متجهية، (5) تحويل السؤال إلى تضمين واسترجاع أقرب المقاطع، (6) تمرير المقاطع والسؤال إلى النموذج، (7) يجيب النموذج من المقاطع ويمكنه الاستشهاد بها.',
          'تناسب RAG الحالات التي تتغير فيها المستندات كثيرًا وتحتاج فيها إلى ذكر المصادر، لأن تحديث الفهرس لا يتطلب تدريبًا. يعتمد مكان معالجة البيانات على إعدادك: مع نموذج تضمين محلي ونموذج لغوي محلي تبقى المقاطع والأسئلة على الجهاز الذي يعالجها؛ ومع واجهة تضمين أو دردشة سحابية يُرسل النص إلى ذلك المزوّد.',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'مقارنة أفضل 10 أدوات RAG محلية',
        content: [
          '**تغطي هذه المشاريع العشرة، مفتوحة أو متاحة المصدر، الطبقات الثلاث لحزمة RAG المحلية.** الإصدارات والتواريخ هي الأحدث بين آخر إصدار على GitHub وآخر دفع، وقد قُرئت من واجهة GitHub البرمجية في 2026-12-26؛ وقد حُدّثت جميعها خلال آخر 3 أشهر، فلا ينطبق تحذير التوقف عن الصيانة.',
        ],
        columns: [
          'الأداة',
          'النوع',
          'مناسبة لـ',
          'الترخيص',
          'الإصدار · آخر تحديث',
        ],
        rows: [
          {
            'الأداة': '[Open WebUI](https://openwebui.com)',
            'النوع': 'تطبيق ويب (Docker)',
            'مناسبة لـ': 'دردشة مع رفع الملفات',
            'الترخيص': 'Open WebUI License (مبني على BSD-3، بند العلامة التجارية)',
            'الإصدار · آخر تحديث': 'v0.14.3 · 2026-12-25',
          },
          {
            'الأداة': '[AnythingLLM](https://anythingllm.com)',
            'النوع': 'تطبيق سطح مكتب / Docker',
            'مناسبة لـ': 'دردشة مع المستندات وعدة خلفيات LLM',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': 'v1.21.0 · 2026-12-24',
          },
          {
            'الأداة': '[RAGFlow](https://ragflow.io)',
            'النوع': 'محرك RAG (Docker Compose)',
            'مناسبة لـ': 'خطوط تحليل المستندات',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v1.1.0 · 2026-12-26',
          },
          {
            'الأداة': '[LlamaIndex](https://www.llamaindex.ai)',
            'النوع': 'إطار Python',
            'مناسبة لـ': 'خطوط استرجاع مخصصة',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': 'v0.14.26 · 2026-12-22',
          },
          {
            'الأداة': '[LangChain](https://www.langchain.com)',
            'النوع': 'إطار Python',
            'مناسبة لـ': 'السلاسل والوكلاء',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': '1.7.1 · 2026-12-26',
          },
          {
            'الأداة': '[Haystack](https://haystack.deepset.ai)',
            'النوع': 'إطار Python',
            'مناسبة لـ': 'تطبيقات قائمة على الخطوط',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v3.6.0 · 2026-12-25',
          },
          {
            'الأداة': '[Chroma](https://www.trychroma.com)',
            'النوع': 'قاعدة متجهية (مضمّنة)',
            'مناسبة لـ': 'مشاريع محلية صغيرة',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v1.5.9 · 2026-12-25',
          },
          {
            'الأداة': '[Qdrant](https://qdrant.tech)',
            'النوع': 'قاعدة متجهية (خادم)',
            'مناسبة لـ': 'بحث متجهي مستضاف ذاتيًا',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v1.21.0 · 2026-12-26',
          },
          {
            'الأداة': '[Weaviate](https://weaviate.io)',
            'النوع': 'قاعدة متجهية (خادم)',
            'مناسبة لـ': 'مستضافة ذاتيًا أو سحابية',
            'الترخيص': 'BSD-3-Clause (مجلد wl/: ترخيص مؤسسي)',
            'الإصدار · آخر تحديث': 'v1.41.3 · 2026-12-24',
          },
          {
            'الأداة': '[Milvus](https://milvus.io)',
            'النوع': 'قاعدة متجهية (خادم)',
            'مناسبة لـ': 'مستضافة ذاتيًا أو سحابية',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: 'المصادر: مستودع كل مشروع وملف LICENSE الخاص به (انظر المصادر). الأدوات مرتبة بحسب الطبقة وليست ترتيبًا للأفضلية. AnythingLLM بترخيص MIT بحسب README؛ ويذكر README في Weaviate أن معظم المستودع تحت BSD-3-Clause وأن ملفات مجلد wl/ متاحة فقط بترخيص تجاري مع مفتاح ترخيص. ولدى Milvus أيضًا خيار Milvus Lite المضمّن، ولعميل Python في Qdrant وضع محلي. قد يأتي التاريخ من دفعة (push) إلى المستودع لا من إصدار، لذا قد يكون آخر إصدار للمشروع أقدم (مثلًا آخر إصدار لـ Chroma، وهو 1.5.9، يعود إلى مايو 2026).',
      },
      whichTool: {
        id: 'which-tool',
        title: 'أي أداة RAG محلية يجب أن تختار؟',
        content: [
          '**اختر بحسب ما تريد فعله: طرح أسئلة على ملفاتك الآن، أو كتابة شيفرة الاسترجاع بنفسك، أو استضافة خلفية بحث.** تطبيق الدردشة والإطار طبقتان مختلفتان، لذا فالمفاضلة بين Open WebUI وLlamaIndex هي في الأساس سؤال عمّن يتولى الإعداد: التطبيق يأتي بالرفع والدردشة، بينما يعطيك الإطار شيفرة تربطها بنفسك.',
          'ولكل منصة أيضًا قائمتها الخاصة بأطر RAG: [أفضل أطر RAG المحلية لجهاز Mac](/ar/power-local-llm/best-local-rag-frameworks-for-mac)، و[أفضل أطر RAG المحلية لنظام Windows](/ar/power-local-llm/best-local-rag-frameworks-for-windows)، و[أفضل أطر RAG المحلية لنظام Linux](/ar/power-local-llm/best-local-rag-frameworks-for-linux).',
        ],
        columns: [
          'هدفك',
          'الاختيار',
        ],
        rows: [
          {
            'هدفك': 'واجهة دردشة ويب بحسابات تستضيفها في Docker',
            'الاختيار': 'Open WebUI',
          },
          {
            'هدفك': 'تطبيق سطح مكتب للدردشة مع المستندات',
            'الاختيار': 'AnythingLLM',
          },
          {
            'هدفك': 'ملفات PDF الممسوحة والتخطيطات والجداول',
            'الاختيار': 'RAGFlow',
          },
          {
            'هدفك': 'شيفرة استرجاع خاصة بك بلغة Python',
            'الاختيار': 'LlamaIndex',
          },
          {
            'هدفك': 'سلاسل ووكلاء حول الاسترجاع',
            'الاختيار': 'LangChain',
          },
          {
            'هدفك': 'مسارات بحث قائمة على المكونات',
            'الاختيار': 'Haystack',
          },
          {
            'هدفك': 'مشروع صغير بمتجهات داخل عملية Python لديك',
            'الاختيار': 'Chroma',
          },
          {
            'هدفك': 'مجموعة أكبر على خادم قاعدة بيانات',
            'الاختيار': 'Qdrant أو Weaviate أو Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: 'كيف تستخدم RAG في Open WebUI؟',
        content: [
          '**Open WebUI واجهة دردشة مستضافة ذاتيًا مع رفع المستندات ومجموعات المعرفة.** تتصل بـ Ollama وبخلفيات أخرى متوافقة مع OpenAI. يتبع الأمر أدناه البدء السريع عبر Docker في المشروع ويُبقي الواجهة على localhost.',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**الترخيص:** ترخيص Open WebUI مبني على BSD-3 ويضيف شرط عدم تغيير علامته التجارية أو إزالتها، باستثناء عمليات النشر لما لا يزيد على 50 مستخدمًا نهائيًا خلال 30 يومًا أو بإذن كتابي أو في الحالات الأخرى المذكورة في الملف. اقرأه قبل بناء منتج عليه.',
          '**الشبكة:** عندما يعمل Open WebUI داخل Docker، تذكر وثائق Open WebUI أن Ollama على المضيف يجب أن يستمع على 0.0.0.0 كي تصل إليه الحاوية. وهذا يجعل Ollama متاحًا من شبكتك دون مصادقة، فقيّد المنفذ بجدار حماية.',
          '**الحسابات:** يصبح أول حساب هو المسؤول ثم يُغلق التسجيل؛ ويبقى المستخدمون الجدد معلقين حتى تتم الموافقة عليهم.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'ما هو AnythingLLM؟',
        content: [
          '**AnythingLLM تطبيق بترخيص MIT للدردشة مع المستندات، متاح كتطبيق سطح مكتب وكنسخة Docker.** يذكر README أن LanceDB هي قاعدة البيانات المتجهية الافتراضية، ويدرج Ollama وLM Studio وLocalAI وغيرها كخلفيات نماذج محلية.',
        ],
        items: [
          'بحسب README فإن دعم تعدد المستخدمين والأدوار المخصصة وأداة الدردشة القابلة للتضمين من ميزات نسخة Docker.',
          'تُعالج الملفات المرفوعة (PDF وTXT وDOCX وغيرها) بواسطة خدمة collector منفصلة، وتعرض الإجابات استشهادات بالمصادر.',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: 'كيف تبني RAG باستخدام LlamaIndex؟',
        content: [
          '**يتولى LlamaIndex في Python تحميل المستندات وتقسيمها وتضمينها واسترجاعها.** يستخدم LlamaIndex نماذج OpenAI افتراضيًا، لذا اضبط النموذج اللغوي ونموذج التضمين على نماذج Ollama المحلية كما هو موضح. تعمل عمليات الاستيراد أدناه مع الحزم الحالية؛ ولم نقِس جودة الإجابات.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'كيف تبني RAG باستخدام LangChain؟',
        content: [
          '**يوفر LangChain مقسّمات النصوص وتكاملات نماذج التضمين والدردشة وموصلات مخازن المتجهات.** لا تُستخدم هنا سلسلة RetrievalQA الكلاسيكية ولا عمليات الاستيراد القديمة `langchain.vectorstores`؛ بل يستخدم المثال حزم التكامل المستقلة. تعمل عمليات الاستيراد مع الحزم الحالية؛ ولم نقِس جودة الإجابات.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'أي قاعدة بيانات متجهية تناسب RAG المحلية؟',
        content: [
          '**Chroma** (Apache-2.0) يمكن تشغيلها داخل عملية Python الخاصة بك، وهذا يناسب المشاريع المحلية الصغيرة. كما يوفّر **Milvus** خيار Milvus Lite المحلي القائم على الملفات (`pymilvus[milvus-lite]`)، ويملك عميل Python في **Qdrant** وضعًا محليًا للنماذج الأولية.',
          '**Qdrant** (Apache-2.0) و**Weaviate** (BSD-3-Clause؛ الشيفرة الموجودة في مجلد wl/ تتطلب مفتاح ترخيص تجاري) و**Milvus** (Apache-2.0) تُشغَّل عادةً كخوادم قواعد بيانات تستضيفها بنفسك أو تستخدمها كخدمة مُدارة؛ راجع وثائق كل مشروع لتقدير الحجم.',
          'ابدأ بأبسط خيار يناسب حجم بياناتك؛ فالتبديل لاحقًا يعني إعادة الفهرسة لأن تضمينات النماذج المختلفة غير قابلة للتبادل.',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: 'هل تستخدم RAG أم الضبط الدقيق؟',
        content: 'قاعدة عملية:',
        items: [
          '**استخدم RAG إذا:** كانت مستنداتك تتغير كثيرًا، أو احتجت إلى ذكر المصادر، أو لم ترد تدريب نموذج.',
          '**فكّر في الضبط الدقيق إذا:** كانت المعرفة ثابتة وأردت أن يتبنى النموذج أسلوبًا أو سلوكًا خاصًا بالمجال؛ فالضبط الدقيق يغيّر النموذج، بينما تقدم RAG السياق وقت السؤال.',
          '**الجمع بين الاثنين** ممكن: ضبط دقيق للسلوك وRAG للحقائق الحديثة.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'أخطاء شائعة في RAG المحلية',
        items: [
          '**ترك واجهة الدردشة أو خادم النماذج مفتوحًا على الشبكة.** اربطه بـ 127.0.0.1 أو أضف مصادقة وHTTPS وجدار حماية قبل المشاركة.',
          '**الاكتفاء بالإعدادات الافتراضية للإطار.** يستخدم LlamaIndex نماذج OpenAI افتراضيًا؛ ودون ضبط نماذج محلية يُرسل نصك إلى واجهة سحابية.',
          '**خلط نماذج التضمين.** لا يمكن البحث بنموذج في مقاطع ضُمّنت بنموذج آخر؛ أعد الفهرسة بعد التغيير. `nomic-embed-text` خيار يركز على الإنجليزية، و`bge-m3` خيار متعدد اللغات.',
          '**تقدير حجم المقطع بالوحدة الخاطئة.** تعدّ مقسّمات النصوص في LangChain الأحرف افتراضيًا، ويعدّ SentenceSplitter في LlamaIndex الرموز؛ تحقق من الوحدة التي تستخدمها أداتك قبل نسخ أي رقم، ثم ابدأ من بضع مئات إلى نحو 1000 واضبط بحسب مستنداتك.',
          '**عدم تقييم الاسترجاع.** اختبر بأسئلة تعرف إجاباتها وتحقق من أن المقاطع المسترجعة صحيحة.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'أسئلة شائعة حول RAG المحلية',
        faqs: [
          {
            q: 'ما أسهل أداة RAG محلية؟',
            a: 'تطبيق دردشة باسترجاع مدمج: Open WebUI (Docker) أو AnythingLLM (تطبيق سطح مكتب أو Docker). ارفع المستندات واربط نموذجًا محليًا عبر Ollama واطرح أسئلتك.',
          },
          {
            q: 'كم مستندًا تستطيع RAG المحلية التعامل معه؟',
            a: 'يعتمد ذلك على قاعدة البيانات المتجهية وعتادك. يعمل Chroma مضمّنًا في عمليتك؛ أما Qdrant وWeaviate وMilvus فخوادم مصممة لمجموعات أكبر. راجع وثائق تقدير الحجم لكل مشروع واختبر ببياناتك.',
          },
          {
            q: 'هل تعمل RAG مع المستندات الممسوحة ضوئيًا أو الصور؟',
            a: 'بعد استخراج النص فقط. يذكر README الخاص بـ RAGFlow أن مكوّنه DeepDoc ينفذ تحليل التخطيط والتعرف الضوئي على الحروف والتعرف على الجداول على المعالج. ولفهم الصور نفسها استخدم نموذجًا متعدد الوسائط.',
          },
          {
            q: 'هل يمكنني استخدام تضمينات سحابية مع نموذج لغوي محلي؟',
            a: 'نعم، لكن عندها تُرسل مقاطع مستنداتك وأسئلتك إلى مزوّد التضمين. وللمعالجة محليًا استخدم نموذج تضمين محليًا، مثل نموذج يقدَّم عبر Ollama.',
          },
          {
            q: 'هل Open WebUI مفتوح المصدر؟',
            a: 'لا، ليس بالمعنى الدقيق: شيفرته المصدرية عامة بموجب Open WebUI License، وهو ترخيص مبني على BSD-3 يتجاوز BSD-3 البسيط بشرط الإبقاء على العلامة التجارية في عمليات النشر التي تتجاوز 50 مستخدمًا نهائيًا خلال 30 يومًا ما لم ينطبق استثناء. اقرأ ملف LICENSE لحالتك.',
          },
          {
            q: 'هل أستخدم Open WebUI أم LlamaIndex للـRAG المحلي؟',
            a: 'استخدم Open WebUI إذا أردت واجهة دردشة ترفع فيها الملفات وتطرح الأسئلة دون كتابة شيفرة. واستخدم LlamaIndex إذا أردت التحكم بالتحميل والتقسيم والاسترجاع في Python. هما طبقتان مختلفتان، ويمكن لمسار LlamaIndex أن يعمل خلف تطبيقك الخاص بدل واجهة الدردشة.',
          },
          {
            q: 'أي قاعدة بيانات متجهية تعمل مع LlamaIndex؟',
            a: 'يضم مستودع LlamaIndex حزم تكامل مع مخازن المتجهات، منها Chroma وQdrant وWeaviate وMilvus. للمشروع المحلي الصغير ابدأ بـChroma الذي يمكن تشغيله داخل عملية Python لديك، وانتقل إلى خادم مثل Qdrant أو Weaviate أو Milvus عندما تكبر المجموعة. التبديل لاحقًا يعني إعادة الفهرسة.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[أفضل واجهات النماذج اللغوية المحلية](/ar/local-llms/best-local-llm-frontends) — واجهات دردشة مثل Open WebUI.',
          '[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama) — الإعداد للنماذج المحلية والتضمينات.',
          '[Text-Generation-WebUI مقابل vLLM مقابل llama.cpp](/ar/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — محركات الاستدلال لـ RAG.',
          '[واجهة OpenAI المتوافقة للنماذج المحلية](/ar/local-llms/local-llm-openai-compatible-api) — استخدام النماذج المحلية عبر واجهة برمجية في خطوط RAG.',
          '[مراجعة LlamaIndex: إطار RAG يعتمد الشيفرة أولًا](/ar/power-local-llm/llamaindex-rag-framework-review) — البنية وأسعار LlamaCloud ومثال شيفرة.',
          '[Nosia](/ar/power-local-llm/nosia-review) — مساعد مفتوح المصدر يجيب انطلاقاً من ملاحظاتك ومستنداتك ويعرض مصادره؛ يشغّل تطبيق Mac الذكاء الاصطناعي على الجهاز، وتغطي تثبيتات Docker أنظمة Linux وWindows والفرق.',
          '[Morphik Core](/ar/power-local-llm/morphik-core-review) — محرك استرجاع متاح المصدر للمستندات والصور والفيديو، يمكن استضافته ذاتياً مع نماذج محلية عبر Ollama.',
          '[RAG Assistant for Zotero](/ar/power-local-llm/rag-assistant-for-zotero-review) — تطبيق مكتبي يبحث في ملفات PDF بمكتبة Zotero بالمعنى والكلمات المفتاحية مع مقاطع محددة الصفحات ونموذج محلي اختياري.',
          '[AutoRAG](/ar/power-local-llm/autorag-review) — وكيل بحث برخصة Apache-2.0 للملفات والبريد والمحادثات مع MCP، ويعمل مع Ollama أو llama.cpp بعد ضبطه.',
          '[أفضل أطر RAG المحلية لجهاز Mac](/ar/power-local-llm/best-local-rag-frameworks-for-mac) — قائمة مستقلة بالاختيارات لجهاز Mac.',
          '[أفضل أطر RAG المحلية لنظام Windows](/ar/power-local-llm/best-local-rag-frameworks-for-windows) — قائمة مستقلة بالاختيارات لنظام Windows.',
          '[أفضل أطر RAG المحلية لنظام Linux](/ar/power-local-llm/best-local-rag-frameworks-for-linux) — قائمة مستقلة بالاختيارات لنظام Linux.',
          '[مقارنة أدوات المعرفة والاسترجاع المحلية](/ar/power-local-llm/local-llm-knowledge-retrieval-compared) — الدليل الذي يقارن تطبيقات الدردشة مع المستندات وأطر RAG وخلفيات البحث.',
          '[أفضل تطبيقات الذكاء الاصطناعي المحلي مع ⁨RAG⁩ مدمج](/ar/power-local-llm/local-ai-app-with-built-in-rag) — تطبيقات لسطح المكتب مع دردشة مدمجة مع المستندات: مقارنة AnythingLLM وLM Studio وJan.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — أمر Docker وشروط LICENSE والإصدار v0.14.3.',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — الحساب الأول هو حساب المسؤول، وتبقى التسجيلات الجديدة معلقة، ويجب أن يستمع Ollama على المضيف إلى 0.0.0.0 عند استخدام Docker.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — ترخيص MIT وLanceDB افتراضيًا ونسختا سطح المكتب وDocker وv1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0 وتحليل DeepDoc والحد الأدنى المقترح للعتاد وv1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — إعداد Ollama المحلي وترخيص MIT وv0.14.26.',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — حزم التكامل مع مخازن المتجهات لـChroma وQdrant وWeaviate وMilvus.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — ترخيص MIT وإصدار langchain 1.7.1.',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — يعدّ LangChain الأحرف افتراضيًا، ويعدّ SentenceSplitter في LlamaIndex الرموز.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0 والخطوط والمكوّنات وv3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0 وv1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0 وv1.21.0.',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — وضع محلي دون خادم قيد التشغيل.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause، ومجلد wl/ بمفتاح ترخيص تجاري، وv1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0 وv3.0.8.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — الورقة الأصلية حول RAG.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Melhores ferramentas de RAG local: 10 opções para apps de chat, frameworks e bancos vetoriais',
    heroImage: '/images/best-local-rag-tools-overview-hero-pt.webp',
    dateModified: '2026-12-26',
    seoTitle: 'Melhores ferramentas de RAG local: 10 opções e licenças',
    intro: 'RAG (Retrieval-Augmented Generation) permite que um LLM local responda perguntas sobre os seus próprios documentos. Este guia compara 10 ferramentas de código aberto e de código disponível com licenças, versões atuais e datas da última atualização: apps de chat com RAG integrado (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) e bancos de dados vetoriais (Chroma, Qdrant, Weaviate, Milvus). Traz também código para modelos locais conforme a estrutura atual dos pacotes e aponta as portas e configurações que expõem uma pilha RAG hospedada por você à sua rede.',
    metaDescription: 'Melhores ferramentas de RAG local: 10 opções comparadas, do Open WebUI e AnythingLLM ao LlamaIndex, LangChain, Haystack e bancos vetoriais, com licenças.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Para um RAG local simples, comece com um app de chat com recuperação integrada (Open WebUI ou AnythingLLM). Para recuperação personalizada, use LlamaIndex, LangChain ou Haystack, com Chroma ou Qdrant como banco vetorial. A licença do Open WebUI exige manter a marca acima de 50 usuários finais em 30 dias.**',
    audience: 'Desenvolvedores e usuários técnicos que configuram uma busca local em documentos com um LLM local',
    readTime: '12 min de leitura',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'O que é RAG?',
        anchor: '#what-is-rag',
      },
      {
        label: 'As 10 ferramentas de RAG local comparadas',
        anchor: '#top-rag-tools',
      },
      {
        label: 'Qual ferramenta escolher?',
        anchor: '#which-tool',
      },
      {
        label: 'RAG no Open WebUI',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: 'Bancos de dados vetoriais',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG ou fine-tuning',
        anchor: '#rag-vs-finetuning',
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
            text: 'As ferramentas de RAG local se dividem em três grupos: apps de chat com recuperação integrada (Open WebUI, AnythingLLM, RAGFlow), frameworks de código (LlamaIndex, LangChain, Haystack) e bancos de dados vetoriais (Chroma, Qdrant, Weaviate, Milvus).',
          },
          {
            type: 'plain-terms',
            text: 'O RAG permite que um modelo de IA responda a partir de arquivos que você fornece, em vez de apenas do que aprendeu no treinamento. Se você só quer enviar documentos e fazer perguntas, um app de chat com RAG integrado é o começo mais simples; se precisa de lógica de busca própria sobre muitos documentos, um framework dá mais controle.',
          },
        ],
        items: [
          'RAG significa: dividir seus documentos em trechos, armazená-los como embeddings, recuperar os que combinam com a pergunta e deixar o modelo responder a partir deles, com fontes.',
          '**Open WebUI** e **AnythingLLM** (MIT) são apps de chat com envio de documentos integrado; o **RAGFlow** (Apache-2.0) foca na análise de documentos e sugere como ponto de partida 4 núcleos de CPU, 16 GB de RAM e 50 GB de disco.',
          '**LlamaIndex** (MIT), **LangChain** (MIT) e **Haystack** (Apache-2.0) são frameworks Python para pipelines de RAG sob medida.',
          '**Chroma**, **Qdrant**, **Weaviate** e **Milvus** são bancos vetoriais; o Chroma pode rodar embutido no seu processo Python (o Milvus também tem a opção embutida Milvus Lite, e o cliente Python do Qdrant tem um modo local), enquanto Qdrant, Weaviate e Milvus normalmente rodam como servidores de banco de dados.',
          '**As licenças diferem:** o Open WebUI usa uma licença baseada em BSD-3 com condição de preservação da marca acima de 50 usuários finais em 30 dias; o Weaviate é BSD-3-Clause, mas o código da pasta wl/ exige uma chave de licença comercial.',
          '**Segurança:** uma interface de chat ou servidor de modelos hospedado por você é acessível a quem alcançar a porta. Associe a 127.0.0.1 ou coloque autenticação e HTTPS na frente antes de compartilhar.',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: 'O que é RAG (Retrieval-Augmented Generation)?',
        content: [
          '**O RAG permite que um LLM responda perguntas sobre os seus próprios documentos sem ajustar o modelo.** A técnica foi apresentada por Lewis et al. (2020).',
          'O processo: (1) carregar os documentos, (2) dividi-los em trechos, (3) converter os trechos em embeddings (vetores numéricos), (4) armazenar os embeddings em um banco vetorial, (5) gerar o embedding da pergunta e recuperar os trechos mais próximos, (6) passar trechos e pergunta ao LLM, (7) o LLM responde a partir dos trechos e pode citá-los.',
          'O RAG é adequado quando os documentos mudam com frequência e você precisa citar fontes, pois atualizar o índice não exige treinamento. Onde os dados são processados depende da sua configuração: com um modelo de embeddings local e um LLM local, trechos e perguntas ficam na máquina que os processa; com uma API de embeddings ou de chat na nuvem, o texto é enviado a esse provedor.',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'As 10 ferramentas de RAG local comparadas',
        content: [
          '**Estes dez projetos, de código aberto ou disponível, cobrem as três camadas de uma pilha de RAG local.** Versões e datas são a mais recente entre a última release do GitHub e o último push, lidas na API do GitHub em 2026-12-26; os dez foram atualizados nos últimos 3 meses, então nenhum aviso de abandono se aplica.',
        ],
        columns: [
          'Ferramenta',
          'Tipo',
          'Indicada para',
          'Licença',
          'Versão · última atualização',
        ],
        rows: [
          {
            Ferramenta: '[Open WebUI](https://openwebui.com)',
            Tipo: 'App web (Docker)',
            'Indicada para': 'Chat com envio de arquivos',
            'Licença': 'Open WebUI License (baseada em BSD-3, cláusula de marca)',
            'Versão · última atualização': 'v0.14.3 · 2026-12-25',
          },
          {
            Ferramenta: '[AnythingLLM](https://anythingllm.com)',
            Tipo: 'App desktop / Docker',
            'Indicada para': 'Chat com documentos, vários backends de LLM',
            'Licença': 'MIT',
            'Versão · última atualização': 'v1.21.0 · 2026-12-24',
          },
          {
            Ferramenta: '[RAGFlow](https://ragflow.io)',
            Tipo: 'Motor de RAG (Docker Compose)',
            'Indicada para': 'Pipelines de análise de documentos',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v1.1.0 · 2026-12-26',
          },
          {
            Ferramenta: '[LlamaIndex](https://www.llamaindex.ai)',
            Tipo: 'Framework Python',
            'Indicada para': 'Pipelines de recuperação sob medida',
            'Licença': 'MIT',
            'Versão · última atualização': 'v0.14.26 · 2026-12-22',
          },
          {
            Ferramenta: '[LangChain](https://www.langchain.com)',
            Tipo: 'Framework Python',
            'Indicada para': 'Cadeias e agentes',
            'Licença': 'MIT',
            'Versão · última atualização': '1.7.1 · 2026-12-26',
          },
          {
            Ferramenta: '[Haystack](https://haystack.deepset.ai)',
            Tipo: 'Framework Python',
            'Indicada para': 'Apps baseados em pipelines',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v3.6.0 · 2026-12-25',
          },
          {
            Ferramenta: '[Chroma](https://www.trychroma.com)',
            Tipo: 'Banco vetorial (embutido)',
            'Indicada para': 'Projetos locais pequenos',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v1.5.9 · 2026-12-25',
          },
          {
            Ferramenta: '[Qdrant](https://qdrant.tech)',
            Tipo: 'Banco vetorial (servidor)',
            'Indicada para': 'Busca vetorial hospedada por você',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v1.21.0 · 2026-12-26',
          },
          {
            Ferramenta: '[Weaviate](https://weaviate.io)',
            Tipo: 'Banco vetorial (servidor)',
            'Indicada para': 'Hospedado por você ou nuvem',
            'Licença': 'BSD-3-Clause (pasta wl/: licença enterprise)',
            'Versão · última atualização': 'v1.41.3 · 2026-12-24',
          },
          {
            Ferramenta: '[Milvus](https://milvus.io)',
            Tipo: 'Banco vetorial (servidor)',
            'Indicada para': 'Hospedado por você ou nuvem',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: 'Fontes: repositório e arquivo LICENSE de cada projeto (veja Fontes). As ferramentas estão listadas por camada, sem ranking. O AnythingLLM é MIT segundo o README; o README do Weaviate diz que a maior parte do repositório está sob BSD-3-Clause e que os arquivos da pasta wl/ só estão disponíveis sob licença comercial com chave de licença. O Milvus também tem a opção embutida Milvus Lite, e o cliente Python do Qdrant tem um modo local. Uma data pode vir de um push no repositório e não de uma versão, então a última versão de um projeto pode ser mais antiga (por exemplo, a última versão do Chroma, 1.5.9, é de maio de 2026).',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Qual ferramenta de RAG local escolher?',
        content: [
          '**Escolha pelo que você quer fazer: consultar seus arquivos agora, escrever seu próprio código de recuperação ou hospedar um backend de busca.** Um app de chat e um framework são camadas diferentes, então escolher entre Open WebUI e LlamaIndex é principalmente decidir quem faz a configuração: o app já traz envio de arquivos e chat, enquanto um framework entrega código que você mesmo conecta.',
          'Cada plataforma também tem sua própria lista de frameworks RAG: [Melhores frameworks RAG locais para Mac](/pt/power-local-llm/best-local-rag-frameworks-for-mac), [Melhores frameworks RAG locais para Windows](/pt/power-local-llm/best-local-rag-frameworks-for-windows) e [Melhores frameworks RAG locais para Linux](/pt/power-local-llm/best-local-rag-frameworks-for-linux).',
        ],
        columns: [
          'Seu objetivo',
          'Escolha',
        ],
        rows: [
          {
            'Seu objetivo': 'Interface de chat web com contas, hospedada no Docker',
            'Escolha': 'Open WebUI',
          },
          {
            'Seu objetivo': 'App de desktop para conversar com documentos',
            'Escolha': 'AnythingLLM',
          },
          {
            'Seu objetivo': 'PDFs escaneados, layouts e tabelas',
            'Escolha': 'RAGFlow',
          },
          {
            'Seu objetivo': 'Seu próprio código de recuperação em Python',
            'Escolha': 'LlamaIndex',
          },
          {
            'Seu objetivo': 'Cadeias e agentes em torno da recuperação',
            'Escolha': 'LangChain',
          },
          {
            'Seu objetivo': 'Pipelines de busca baseados em componentes',
            'Escolha': 'Haystack',
          },
          {
            'Seu objetivo': 'Projeto pequeno, vetores dentro do seu processo Python',
            'Escolha': 'Chroma',
          },
          {
            'Seu objetivo': 'Coleção grande em um servidor de banco de dados',
            'Escolha': 'Qdrant, Weaviate ou Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: 'Como usar o RAG do Open WebUI?',
        content: [
          '**O Open WebUI é uma interface de chat hospedada por você, com envio de documentos e coleções de conhecimento.** Ele se conecta ao Ollama e a outros backends compatíveis com a OpenAI. O comando abaixo segue o início rápido com Docker do projeto e mantém a interface em localhost.',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**Licença:** a LICENSE do Open WebUI é baseada em BSD-3 e acrescenta a condição de não alterar nem remover a marca, exceto em implantações de até 50 usuários finais em 30 dias, com permissão por escrito ou nos demais casos listados no arquivo. Leia-a antes de construir um produto sobre ela.',
          '**Rede:** quando o Open WebUI roda no Docker, a documentação do Open WebUI diz que o Ollama no host precisa escutar em 0.0.0.0 para o contêiner alcançá-lo. Isso torna o Ollama acessível da sua rede sem autenticação, então restrinja a porta com firewall.',
          '**Contas:** a primeira conta vira administradora e o cadastro é desativado; novos usuários ficam pendentes até serem aprovados.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'O que é o AnythingLLM?',
        content: [
          '**O AnythingLLM é um app com licença MIT para conversar com documentos, disponível como app desktop e como versão Docker.** O README indica o LanceDB como banco vetorial padrão e cita Ollama, LM Studio e LocalAI, entre outros, como backends de modelos locais.',
        ],
        items: [
          'Segundo o README, o suporte a vários usuários, as funções personalizadas e o widget de chat incorporável são recursos da versão Docker.',
          'Os arquivos enviados (PDF, TXT, DOCX e outros) são processados por um serviço coletor separado e as respostas mostram citações das fontes.',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: 'Como construir RAG com o LlamaIndex?',
        content: [
          '**O LlamaIndex cuida, em Python, do carregamento, da divisão, dos embeddings e da recuperação de documentos.** O LlamaIndex usa modelos da OpenAI por padrão; configure o LLM e o modelo de embeddings com modelos locais do Ollama, como mostrado. As importações abaixo funcionam com os pacotes atuais; não medimos a qualidade das respostas.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'Como construir RAG com o LangChain?',
        content: [
          '**O LangChain oferece divisores de texto, integrações de modelos de embeddings e de chat e conectores de armazenamento vetorial.** A cadeia clássica RetrievalQA e as antigas importações `langchain.vectorstores` não são usadas aqui; o exemplo usa os pacotes de integração independentes. As importações funcionam com os pacotes atuais; não medimos a qualidade das respostas.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Qual banco vetorial combina com RAG local?',
        content: [
          '**Chroma** (Apache-2.0) pode rodar dentro do seu processo Python, o que serve para projetos locais pequenos. O **Milvus** também oferece o Milvus Lite, uma opção local baseada em arquivos (`pymilvus[milvus-lite]`), e o cliente Python do **Qdrant** tem um modo local para protótipos.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause; o código da pasta wl/ exige uma chave de licença comercial) e **Milvus** (Apache-2.0) normalmente rodam como servidores de banco de dados que você hospeda ou usa como serviço gerenciado; consulte a documentação de cada projeto para dimensionar.',
          'Comece pela opção mais simples que atenda ao seu volume de dados; trocar depois exige reindexar, pois embeddings de modelos diferentes não são intercambiáveis.',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: 'RAG ou fine-tuning?',
        content: 'Uma regra prática:',
        items: [
          '**Use RAG se:** seus documentos mudam com frequência, você precisa citar fontes ou não quer treinar um modelo.',
          '**Considere fine-tuning se:** o conhecimento é estável e você quer que o modelo adote um estilo ou comportamento de domínio; o fine-tuning altera o modelo, o RAG fornece contexto no momento da pergunta.',
          '**Combinar os dois** é possível: fine-tuning para o comportamento e RAG para fatos atuais.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erros comuns com RAG local',
        items: [
          '**Deixar uma interface de chat ou servidor de modelos aberto na rede.** Associe a 127.0.0.1 ou adicione autenticação, HTTPS e firewall antes de compartilhar.',
          '**Usar os padrões do framework.** O LlamaIndex usa modelos da OpenAI por padrão; sem modelos locais configurados, seu texto vai para uma API na nuvem.',
          '**Misturar modelos de embeddings.** Trechos vetorizados com um modelo não podem ser buscados com outro; reindexe após trocar. O `nomic-embed-text` é uma opção voltada ao inglês, o `bge-m3` uma multilíngue.',
          '**Avaliar o tamanho do trecho na unidade errada.** Os divisores de texto do LangChain contam caracteres por padrão e o SentenceSplitter do LlamaIndex conta tokens; confira a unidade da sua ferramenta antes de copiar um número e comece com algumas centenas até cerca de 1000, ajustando com seus documentos.',
          '**Não avaliar a recuperação.** Teste com perguntas cuja resposta você conhece e confira se os trechos recuperados são os certos.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Perguntas frequentes sobre RAG local',
        faqs: [
          {
            q: 'Qual é a ferramenta de RAG local mais fácil?',
            a: 'Um app de chat com recuperação integrada: Open WebUI (Docker) ou AnythingLLM (app desktop ou Docker). Envie documentos, conecte um modelo local pelo Ollama e faça perguntas.',
          },
          {
            q: 'Quantos documentos um RAG local aguenta?',
            a: 'Depende do banco vetorial e do seu hardware. O Chroma roda embutido no seu processo; Qdrant, Weaviate e Milvus são servidores feitos para coleções maiores. Consulte a documentação de dimensionamento de cada projeto e teste com seus próprios dados.',
          },
          {
            q: 'O RAG funciona com documentos escaneados ou imagens?',
            a: 'Somente depois de extrair o texto. O README do RAGFlow diz que o componente DeepDoc faz análise de layout, OCR e reconhecimento de tabelas na CPU. Para entender as imagens em si, use um modelo multimodal.',
          },
          {
            q: 'Posso usar embeddings na nuvem com um LLM local?',
            a: 'Sim, mas então seus trechos de documentos e perguntas são enviados ao provedor de embeddings. Para processar localmente, use um modelo de embeddings local, por exemplo servido pelo Ollama.',
          },
          {
            q: 'O Open WebUI é de código aberto?',
            a: 'Não, não no sentido estrito: o código-fonte é público sob a Open WebUI License, uma licença baseada em BSD-3 que vai além do BSD-3 simples, com condição de preservação da marca em implantações acima de 50 usuários finais em 30 dias, salvo exceção. Leia o arquivo LICENSE para o seu caso de uso.',
          },
          {
            q: 'Devo usar Open WebUI ou LlamaIndex para RAG local?',
            a: 'Use o Open WebUI se quiser uma interface de chat para enviar arquivos e fazer perguntas sem escrever código. Use o LlamaIndex se quiser controlar em Python o carregamento, a divisão em trechos e a recuperação. São camadas diferentes: um pipeline do LlamaIndex pode rodar por trás do seu próprio aplicativo em vez de uma interface de chat.',
          },
          {
            q: 'Qual banco de dados vetorial funciona com o LlamaIndex?',
            a: 'O repositório do LlamaIndex traz pacotes de integração com armazenamentos vetoriais, entre eles Chroma, Qdrant, Weaviate e Milvus. Para um projeto local pequeno, comece com o Chroma, que pode rodar dentro do seu processo Python; passe para um servidor como Qdrant, Weaviate ou Milvus quando a coleção crescer. Trocar depois exige reindexar.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Melhores interfaces para LLMs locais](/pt/local-llms/best-local-llm-frontends) — interfaces de chat como o Open WebUI.',
          '[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama) — configuração para modelos locais e embeddings.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/pt/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — motores de inferência para RAG.',
          '[API compatível com OpenAI para LLMs locais](/pt/local-llms/local-llm-openai-compatible-api) — use modelos locais por API em pipelines de RAG.',
          '[Análise do LlamaIndex: framework de RAG orientado a código](/pt/power-local-llm/llamaindex-rag-framework-review) — arquitetura, preços do LlamaCloud e exemplo de código.',
          '[Nosia](/pt/power-local-llm/nosia-review) — Assistente de código aberto que responde a partir das suas anotações e documentos e mostra as fontes; o app para Mac executa a IA no Mac, e instalações com Docker cobrem Linux, Windows e equipes.',
          '[Morphik Core](/pt/power-local-llm/morphik-core-review) — Motor de recuperação com código disponível para documentos, imagens e vídeo, auto-hospedável com modelos locais via Ollama.',
          '[RAG Assistant for Zotero](/pt/power-local-llm/rag-assistant-for-zotero-review) — App de desktop que busca nos PDFs da sua biblioteca do Zotero por significado e palavras-chave, com trechos por página e modelo local opcional.',
          '[AutoRAG](/pt/power-local-llm/autorag-review) — Agente de busca Apache-2.0 para arquivos, e-mails e conversas com MCP; com Ollama ou llama.cpp após configurar.',
          '[Melhores frameworks RAG locais para Mac](/pt/power-local-llm/best-local-rag-frameworks-for-mac) — uma lista à parte de opções para Mac.',
          '[Melhores frameworks RAG locais para Windows](/pt/power-local-llm/best-local-rag-frameworks-for-windows) — uma lista à parte de opções para Windows.',
          '[Melhores frameworks RAG locais para Linux](/pt/power-local-llm/best-local-rag-frameworks-for-linux) — uma lista à parte de opções para Linux.',
          '[Ferramentas locais de conhecimento e recuperação comparadas](/pt/power-local-llm/local-llm-knowledge-retrieval-compared) — o guia que compara apps de chat com documentos, frameworks RAG e backends de busca.',
          '[Melhores apps de IA local com RAG integrado](/pt/power-local-llm/local-ai-app-with-built-in-rag) — apps de desktop com chat integrado com documentos: AnythingLLM, LM Studio e Jan comparados.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Comando Docker, termos da LICENSE, versão v0.14.3.',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — A primeira conta é a de administrador, novos cadastros ficam pendentes e o Ollama no host precisa escutar em 0.0.0.0 com Docker.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — Licença MIT, LanceDB como padrão, versões desktop e Docker, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, análise DeepDoc, hardware mínimo sugerido, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Configuração local com Ollama, licença MIT, v0.14.26.',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — Pacotes de integração com armazenamentos vetoriais para Chroma, Qdrant, Weaviate e Milvus.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — Licença MIT, release langchain 1.7.1.',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — o LangChain conta caracteres por padrão; o SentenceSplitter do LlamaIndex conta tokens.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines e componentes, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.21.0.',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — modo local sem servidor em execução.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause, pasta wl/ com chave de licença comercial, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.8.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Artigo original sobre RAG.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Beste lokale RAG-Tools: 10 Empfehlungen für Chat-Apps, Frameworks und Vektordatenbanken',
    heroImage: '/images/best-local-rag-tools-overview-hero-de.webp',
    dateModified: '2026-12-26',
    seoTitle: 'Beste lokale RAG-Tools: 10 Empfehlungen, Lizenzen, Code',
    intro: 'RAG (Retrieval-Augmented Generation) lässt ein lokales LLM Fragen zu Ihren eigenen Dokumenten beantworten. Dieser Leitfaden vergleicht 10 Open-Source- und Source-Available-Tools mit Lizenzen, aktuellen Versionen und Datum des letzten Updates: Chat-Apps mit eingebautem RAG (Open WebUI, AnythingLLM, RAGFlow), Frameworks (LlamaIndex, LangChain, Haystack) und Vektordatenbanken (Chroma, Qdrant, Weaviate, Milvus). Dazu gibt es Setup-Code für lokale Modelle nach aktuellem Paketlayout und Hinweise auf Ports und Einstellungen, die einen selbst gehosteten RAG-Stack im Netzwerk erreichbar machen.',
    metaDescription: 'Beste lokale RAG-Tools: 10 Empfehlungen im Vergleich, von Open WebUI und AnythingLLM bis LlamaIndex, Haystack und Vektordatenbanken, mit Lizenzen.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Für ein einfaches lokales RAG beginnen Sie mit einer Chat-App mit eingebauter Dokumentensuche (Open WebUI oder AnythingLLM). Für individuelle Retrieval-Logik nutzen Sie LlamaIndex, LangChain oder Haystack, mit Chroma oder Qdrant als Vektordatenbank. Die Lizenz von Open WebUI enthält bei über 50 Nutzern eine Bedingung zum Erhalt des Brandings.**',
    audience: 'Entwickler und technisch versierte Nutzer, die eine lokale Dokumentensuche mit einem lokalen LLM einrichten',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: 'Wichtigste Erkenntnisse',
        anchor: '#key-takeaways',
      },
      {
        label: 'Was ist RAG?',
        anchor: '#what-is-rag',
      },
      {
        label: 'Die 10 lokalen RAG-Tools im Vergleich',
        anchor: '#top-rag-tools',
      },
      {
        label: 'Welches Tool wählen?',
        anchor: '#which-tool',
      },
      {
        label: 'RAG mit Open WebUI',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: 'Vektordatenbanken',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG oder Fine-Tuning',
        anchor: '#rag-vs-finetuning',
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
            text: 'Lokale RAG-Tools lassen sich in drei Gruppen einteilen: Chat-Apps mit eingebauter Suche (Open WebUI, AnythingLLM, RAGFlow), Code-Frameworks (LlamaIndex, LangChain, Haystack) und Vektordatenbanken (Chroma, Qdrant, Weaviate, Milvus).',
          },
          {
            type: 'plain-terms',
            text: 'Mit RAG beantwortet ein KI-Modell Fragen anhand von Dateien, die Sie ihm geben, statt nur aus seinem Training. Wenn Sie nur Dokumente hochladen und Fragen stellen möchten, ist eine Chat-App mit eingebautem RAG der einfachste Start; für eigene Suchlogik über viele Dokumente bietet ein Framework mehr Kontrolle.',
          },
        ],
        items: [
          'RAG heißt: Dokumente in Chunks zerlegen, als Embeddings speichern, zu einer Frage passende Chunks abrufen und das Modell daraus mit Quellenangabe antworten lassen.',
          '**Open WebUI** und **AnythingLLM** (MIT) sind Chat-Apps mit eingebautem Dokumenten-Upload; **RAGFlow** (Apache-2.0) konzentriert sich auf Dokumentenparsing und nennt als Ausgangspunkt 4 CPU-Kerne, 16 GB RAM und 50 GB Speicher.',
          '**LlamaIndex** (MIT), **LangChain** (MIT) und **Haystack** (Apache-2.0) sind Python-Frameworks für eigene RAG-Pipelines.',
          '**Chroma**, **Qdrant**, **Weaviate** und **Milvus** sind Vektordatenbanken; Chroma kann eingebettet in Ihrem Python-Prozess laufen (Milvus hat mit Milvus Lite ebenfalls eine eingebettete Option, und der Python-Client von Qdrant hat einen lokalen Modus), während Qdrant, Weaviate und Milvus normalerweise als Datenbankserver laufen.',
          '**Die Lizenzen unterscheiden sich:** Open WebUI nutzt eine BSD-3-basierte Lizenz mit Branding-Bedingung bei mehr als 50 Endnutzern in 30 Tagen; Weaviate steht unter BSD-3-Clause, doch Code im Ordner wl/ erfordert einen kommerziellen Lizenzschlüssel.',
          '**Sicherheit:** Eine selbst gehostete Chat-Oberfläche oder ein Modellserver ist für jeden erreichbar, der den Port erreicht. Binden Sie an 127.0.0.1 oder setzen Sie Authentifizierung und HTTPS davor, bevor Sie teilen.',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: 'Was ist RAG (Retrieval-Augmented Generation)?',
        content: [
          '**Mit RAG beantwortet ein LLM Fragen zu Ihren eigenen Dokumenten, ohne dass das Modell feinabgestimmt wird.** Die Technik wurde von Lewis et al. (2020) vorgestellt.',
          'Ablauf: (1) Dokumente laden, (2) in Chunks teilen, (3) Chunks in Embeddings (numerische Vektoren) umwandeln, (4) Embeddings in einer Vektordatenbank speichern, (5) die Frage einbetten und die nächstliegenden Chunks abrufen, (6) Chunks und Frage an das LLM übergeben, (7) das LLM antwortet aus den Chunks und kann sie zitieren.',
          'RAG passt, wenn sich Dokumente oft ändern und Sie Quellenangaben brauchen, denn das Aktualisieren des Index erfordert kein Training. Wo Daten verarbeitet werden, hängt von Ihrem Setup ab: Mit lokalem Embedding-Modell und lokalem LLM bleiben Chunks und Fragen auf dem Rechner, der sie verarbeitet; bei einer Cloud-Embedding- oder Chat-API wird der Text an diesen Anbieter gesendet.',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'Die 10 lokalen RAG-Tools im Vergleich',
        content: [
          '**Diese zehn Open-Source- und Source-Available-Projekte decken die drei Schichten eines lokalen RAG-Stacks ab.** Versionen und Update-Daten entsprechen dem jeweils neueren Wert aus letztem GitHub-Release und letztem Push, abgerufen über die GitHub-API am 2026-12-26; alle zehn wurden in den letzten 3 Monaten aktualisiert, daher gilt keine Veraltet-Warnung.',
        ],
        columns: [
          'Tool',
          'Typ',
          'Geeignet für',
          'Lizenz',
          'Version · letztes Update',
        ],
        rows: [
          {
            Tool: '[Open WebUI](https://openwebui.com)',
            Typ: 'Web-App (Docker)',
            'Geeignet für': 'Chat mit Datei-Upload',
            Lizenz: 'Open WebUI License (BSD-3-basiert, Branding-Klausel)',
            'Version · letztes Update': 'v0.14.3 · 2026-12-25',
          },
          {
            Tool: '[AnythingLLM](https://anythingllm.com)',
            Typ: 'Desktop-App / Docker',
            'Geeignet für': 'Dokumenten-Chat, viele LLM-Backends',
            Lizenz: 'MIT',
            'Version · letztes Update': 'v1.21.0 · 2026-12-24',
          },
          {
            Tool: '[RAGFlow](https://ragflow.io)',
            Typ: 'RAG-Engine (Docker Compose)',
            'Geeignet für': 'Pipelines zum Dokumentenparsing',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v1.1.0 · 2026-12-26',
          },
          {
            Tool: '[LlamaIndex](https://www.llamaindex.ai)',
            Typ: 'Python-Framework',
            'Geeignet für': 'Eigene Retrieval-Pipelines',
            Lizenz: 'MIT',
            'Version · letztes Update': 'v0.14.26 · 2026-12-22',
          },
          {
            Tool: '[LangChain](https://www.langchain.com)',
            Typ: 'Python-Framework',
            'Geeignet für': 'Ketten und Agenten',
            Lizenz: 'MIT',
            'Version · letztes Update': '1.7.1 · 2026-12-26',
          },
          {
            Tool: '[Haystack](https://haystack.deepset.ai)',
            Typ: 'Python-Framework',
            'Geeignet für': 'Pipeline-basierte Apps',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v3.6.0 · 2026-12-25',
          },
          {
            Tool: '[Chroma](https://www.trychroma.com)',
            Typ: 'Vektor-DB (eingebettet)',
            'Geeignet für': 'Kleine lokale Projekte',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v1.5.9 · 2026-12-25',
          },
          {
            Tool: '[Qdrant](https://qdrant.tech)',
            Typ: 'Vektor-DB (Server)',
            'Geeignet für': 'Selbst gehostete Vektorsuche',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v1.21.0 · 2026-12-26',
          },
          {
            Tool: '[Weaviate](https://weaviate.io)',
            Typ: 'Vektor-DB (Server)',
            'Geeignet für': 'Selbst gehostet oder Cloud',
            Lizenz: 'BSD-3-Clause (Ordner wl/: Enterprise-Lizenz)',
            'Version · letztes Update': 'v1.41.3 · 2026-12-24',
          },
          {
            Tool: '[Milvus](https://milvus.io)',
            Typ: 'Vektor-DB (Server)',
            'Geeignet für': 'Selbst gehostet oder Cloud',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: 'Quellen: Repository und LICENSE-Datei des jeweiligen Projekts (siehe Quellen). Die Tools sind nach Schicht sortiert, nicht bewertet. AnythingLLM ist laut README MIT; laut README von Weaviate steht der größte Teil des Repositorys unter BSD-3-Clause, die Dateien im Ordner wl/ gibt es nur unter einer kommerziellen Lizenz mit Lizenzschlüssel. Milvus hat mit Milvus Lite ebenfalls eine eingebettete Option, und der Python-Client von Qdrant hat einen lokalen Modus. Ein Datum kann von einem Push ins Repository statt von einem Release stammen, daher kann das letzte Release eines Projekts älter sein (zum Beispiel stammt das letzte Chroma-Release 1.5.9 vom Mai 2026).',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Welches lokale RAG-Tool sollten Sie wählen?',
        content: [
          '**Wählen Sie danach, was Sie vorhaben: jetzt Fragen zu Ihren Dateien stellen, eigenen Abruf-Code bauen oder ein Such-Backend betreiben.** Eine Chat-App und ein Framework sind verschiedene Schichten; die Wahl zwischen Open WebUI und LlamaIndex ist daher vor allem eine Frage, wer die Einrichtung übernimmt: Die App bringt Upload und Chat mit, ein Framework liefert Code, den Sie selbst zusammensetzen.',
          'Für jede Plattform gibt es außerdem eine eigene Liste zu RAG-Frameworks: [Beste lokale RAG-Frameworks für den Mac](/de/power-local-llm/best-local-rag-frameworks-for-mac), [Beste lokale RAG-Frameworks für Windows](/de/power-local-llm/best-local-rag-frameworks-for-windows) und [Beste lokale RAG-Frameworks für Linux](/de/power-local-llm/best-local-rag-frameworks-for-linux).',
        ],
        columns: [
          'Ihr Ziel',
          'Empfehlung',
        ],
        rows: [
          {
            'Ihr Ziel': 'Web-Chat-Oberfläche mit Konten, selbst in Docker gehostet',
            'Empfehlung': 'Open WebUI',
          },
          {
            'Ihr Ziel': 'Desktop-App zum Chatten mit Dokumenten',
            'Empfehlung': 'AnythingLLM',
          },
          {
            'Ihr Ziel': 'Gescannte PDFs, Layouts und Tabellen',
            'Empfehlung': 'RAGFlow',
          },
          {
            'Ihr Ziel': 'Eigener Abruf-Code in Python',
            'Empfehlung': 'LlamaIndex',
          },
          {
            'Ihr Ziel': 'Ketten und Agenten rund um den Abruf',
            'Empfehlung': 'LangChain',
          },
          {
            'Ihr Ziel': 'Komponentenbasierte Such-Pipelines',
            'Empfehlung': 'Haystack',
          },
          {
            'Ihr Ziel': 'Kleines Projekt, Vektoren im eigenen Python-Prozess',
            'Empfehlung': 'Chroma',
          },
          {
            'Ihr Ziel': 'Größere Sammlung auf einem Datenbankserver',
            'Empfehlung': 'Qdrant, Weaviate oder Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: 'Wie nutzt man RAG in Open WebUI?',
        content: [
          '**Open WebUI ist eine selbst gehostete Chat-Oberfläche mit Dokumenten-Upload und Wissenssammlungen.** Sie verbindet sich mit Ollama und anderen OpenAI-kompatiblen Backends. Der Befehl unten folgt dem Docker-Schnellstart des Projekts und hält die Oberfläche auf localhost.',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**Lizenz:** Die LICENSE von Open WebUI ist BSD-3-basiert und verlangt, dass das Branding nicht verändert oder entfernt wird, außer bei Deployments mit bis zu 50 Endnutzern in 30 Tagen, mit schriftlicher Erlaubnis oder in weiteren in der Datei genannten Fällen. Lesen Sie sie, bevor Sie ein Produkt darauf aufbauen.',
          '**Netzwerk:** Läuft Open WebUI in Docker, muss Ollama auf dem Host laut Open-WebUI-Dokumentation auf 0.0.0.0 lauschen, damit der Container es erreicht. Dann ist Ollama ohne Authentifizierung aus Ihrem Netzwerk erreichbar; beschränken Sie den Port per Firewall.',
          '**Konten:** Das erste Konto wird Administrator, danach wird die Registrierung deaktiviert; neue Nutzer bleiben ausstehend, bis sie freigegeben werden.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'Was ist AnythingLLM?',
        content: [
          '**AnythingLLM ist eine MIT-lizenzierte App zum Chatten mit Dokumenten, als Desktop-App und als Docker-Version erhältlich.** Laut README ist LanceDB die Standard-Vektordatenbank; als lokale Modell-Backends werden unter anderem Ollama, LM Studio und LocalAI genannt.',
        ],
        items: [
          'Mehrbenutzerbetrieb, eigene Rollen und das einbettbare Chat-Widget sind laut README Funktionen der Docker-Version.',
          'Uploads (PDF, TXT, DOCX und weitere) verarbeitet ein separater Collector-Dienst; Antworten zeigen Quellenangaben.',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: 'Wie baut man RAG mit LlamaIndex?',
        content: [
          '**LlamaIndex übernimmt in Python das Laden, Zerteilen, Einbetten und Abrufen von Dokumenten.** LlamaIndex nutzt standardmäßig OpenAI-Modelle; setzen Sie LLM und Embedding-Modell wie gezeigt auf lokale Ollama-Modelle. Die Imports unten stimmen mit dem aktuellen Paketlayout überein; die Antwortqualität haben wir nicht gemessen.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'Wie baut man RAG mit LangChain?',
        content: [
          '**LangChain bietet Splitter, Integrationen für Embedding- und Chat-Modelle sowie Vektorspeicher-Anbindungen.** Die klassische RetrievalQA-Kette und die alten `langchain.vectorstores`-Imports werden hier nicht verwendet; das Beispiel nutzt die eigenständigen Integrationspakete. Die Imports stimmen mit dem aktuellen Paketlayout überein; die Antwortqualität haben wir nicht gemessen.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Welche Vektordatenbank passt zu lokalem RAG?',
        content: [
          '**Chroma** (Apache-2.0) kann in Ihrem Python-Prozess laufen und eignet sich für kleine lokale Projekte. **Milvus** bietet mit Milvus Lite ebenfalls eine dateibasierte lokale Option (`pymilvus[milvus-lite]`), und der Python-Client von **Qdrant** hat einen lokalen Modus für Prototypen.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause; Code im Ordner wl/ erfordert einen kommerziellen Lizenzschlüssel) und **Milvus** (Apache-2.0) laufen normalerweise als Datenbankserver, die Sie selbst hosten oder als Managed Service nutzen; Hinweise zur Dimensionierung finden Sie in der Dokumentation des jeweiligen Projekts.',
          'Beginnen Sie mit der einfachsten Option, die zu Ihrem Datenvolumen passt; ein späterer Wechsel erfordert eine Neuindizierung, da Embeddings verschiedener Modelle nicht austauschbar sind.',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: 'RAG oder Fine-Tuning?',
        content: 'Als Faustregel:',
        items: [
          '**RAG, wenn:** sich Ihre Dokumente oft ändern, Sie Quellenangaben brauchen oder kein Modell trainieren möchten.',
          '**Fine-Tuning erwägen, wenn:** das Wissen stabil ist und das Modell einen Stil oder ein Domänenverhalten übernehmen soll; Fine-Tuning verändert das Modell, RAG liefert Kontext zur Fragezeit.',
          '**Beides zu kombinieren** ist möglich: Fine-Tuning für das Verhalten, RAG für aktuelle Fakten.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Häufige Fehler bei lokalem RAG',
        items: [
          '**Chat-Oberfläche oder Modellserver offen im Netzwerk lassen.** Binden Sie an 127.0.0.1 oder setzen Sie Authentifizierung, HTTPS und Firewall davor, bevor Sie teilen.',
          '**Framework-Standards übernehmen.** LlamaIndex nutzt standardmäßig OpenAI-Modelle; ohne gesetzte lokale Modelle geht Ihr Text an eine Cloud-API.',
          '**Embedding-Modelle mischen.** Mit einem Modell eingebettete Chunks lassen sich nicht mit einem anderen durchsuchen; indizieren Sie nach einem Wechsel neu. `nomic-embed-text` ist eine auf Englisch ausgerichtete Option, `bge-m3` eine mehrsprachige.',
          '**Die Chunk-Größe in der falschen Einheit beurteilen.** Die Text-Splitter von LangChain zählen standardmäßig Zeichen, der SentenceSplitter von LlamaIndex zählt Token; prüfen Sie die Einheit Ihres Tools, bevor Sie eine Zahl übernehmen, beginnen Sie dann mit einigen hundert bis etwa 1.000 und passen Sie an Ihre Dokumente an.',
          '**Das Retrieval nicht prüfen.** Testen Sie mit Fragen, deren Antwort Sie kennen, und kontrollieren Sie, ob die abgerufenen Chunks die richtigen sind.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Häufige Fragen zu lokalem RAG',
        faqs: [
          {
            q: 'Was ist das einfachste lokale RAG-Tool?',
            a: 'Eine Chat-App mit eingebauter Dokumentensuche: Open WebUI (Docker) oder AnythingLLM (Desktop-App oder Docker). Dokumente hochladen, ein lokales Modell über Ollama verbinden und Fragen stellen.',
          },
          {
            q: 'Wie viele Dokumente verkraftet lokales RAG?',
            a: 'Das hängt von der Vektordatenbank und Ihrer Hardware ab. Chroma läuft eingebettet in Ihrem Prozess; Qdrant, Weaviate und Milvus sind Server für größere Bestände. Prüfen Sie die Dimensionierungshinweise des jeweiligen Projekts und testen Sie mit Ihren eigenen Daten.',
          },
          {
            q: 'Funktioniert RAG mit gescannten Dokumenten oder Bildern?',
            a: 'Erst nach der Textextraktion. Laut README von RAGFlow führt dessen Komponente DeepDoc Layoutanalyse, OCR und Tabellenerkennung auf der CPU aus. Zum Verstehen der Bilder selbst brauchen Sie ein multimodales Modell.',
          },
          {
            q: 'Kann ich Cloud-Embeddings mit einem lokalen LLM nutzen?',
            a: 'Ja, dann werden Ihre Dokument-Chunks und Fragen aber an den Embedding-Anbieter gesendet. Für lokale Verarbeitung nutzen Sie ein lokales Embedding-Modell, etwa über Ollama.',
          },
          {
            q: 'Ist Open WebUI Open Source?',
            a: 'Nein, nicht im strengen Sinn: Der Quellcode ist öffentlich unter der Open WebUI License, einer BSD-3-basierten Lizenz, die über schlichtes BSD-3 hinausgeht und bei Deployments mit mehr als 50 Endnutzern in 30 Tagen eine Bedingung zum Erhalt des Brandings enthält, sofern keine Ausnahme greift. Lesen Sie die LICENSE-Datei für Ihren Anwendungsfall.',
          },
          {
            q: 'Sollte ich für lokales RAG Open WebUI oder LlamaIndex nutzen?',
            a: 'Nutzen Sie Open WebUI, wenn Sie eine Chat-Oberfläche möchten, in der Sie Dateien hochladen und Fragen stellen, ohne Code zu schreiben. Nutzen Sie LlamaIndex, wenn Sie Laden, Chunking und Abruf in Python selbst steuern wollen. Es sind verschiedene Schichten: Eine LlamaIndex-Pipeline kann hinter Ihrer eigenen Anwendung statt hinter einer Chat-Oberfläche laufen.',
          },
          {
            q: 'Welche Vektordatenbank funktioniert mit LlamaIndex?',
            a: 'Das LlamaIndex-Repository enthält Integrationspakete für Vektorspeicher, unter anderem für Chroma, Qdrant, Weaviate und Milvus. Für ein kleines lokales Projekt beginnen Sie mit Chroma, das im eigenen Python-Prozess laufen kann; wechseln Sie zu einem Server wie Qdrant, Weaviate oder Milvus, wenn die Sammlung wächst. Ein späterer Wechsel bedeutet eine Neuindizierung.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Beste lokale LLM-Oberflächen](/de/local-llms/best-local-llm-frontends) — Chat-Oberflächen wie Open WebUI.',
          '[Ollama installieren](/de/local-llms/how-to-install-ollama) — Einrichtung für lokale Modelle und Embeddings.',
          '[Text-Generation-WebUI vs. vLLM vs. llama.cpp](/de/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — Inferenz-Engines für RAG.',
          '[OpenAI-kompatible API für lokale LLMs](/de/local-llms/local-llm-openai-compatible-api) — lokale Modelle per API in RAG-Pipelines nutzen.',
          '[LlamaIndex-Rezension: Code-First-RAG-Framework](/de/power-local-llm/llamaindex-rag-framework-review) — Architektur, LlamaCloud-Preise und Codebeispiel.',
          '[Nosia](/de/power-local-llm/nosia-review) — Open-Source-Assistent, der aus Ihren eigenen Notizen und Dokumenten antwortet und seine Quellen zeigt; die Mac-App führt die KI auf dem Mac aus, Docker-Installationen decken Linux, Windows und Teams ab.',
          '[Morphik Core](/de/power-local-llm/morphik-core-review) — Retrieval-Engine mit einsehbarem Quellcode für Dokumente, Bilder und Videos, selbst hostbar mit lokalen Modellen über Ollama.',
          '[RAG Assistant for Zotero](/de/power-local-llm/rag-assistant-for-zotero-review) — Desktop-App, die PDFs Ihrer Zotero-Bibliothek nach Bedeutung und Stichwort durchsucht, mit Passagen samt Seitenzahl und optionalem lokalem Modell.',
          '[AutoRAG](/de/power-local-llm/autorag-review) — Suchagent unter Apache-2.0 für Dateien, Mails und Chats mit MCP; nach Konfiguration mit Ollama oder llama.cpp.',
          '[Beste lokale RAG-Frameworks für den Mac](/de/power-local-llm/best-local-rag-frameworks-for-mac) — eine eigene Liste mit Empfehlungen für den Mac.',
          '[Beste lokale RAG-Frameworks für Windows](/de/power-local-llm/best-local-rag-frameworks-for-windows) — eine eigene Liste mit Empfehlungen für Windows.',
          '[Beste lokale RAG-Frameworks für Linux](/de/power-local-llm/best-local-rag-frameworks-for-linux) — eine eigene Liste mit Empfehlungen für Linux.',
          '[Lokale Wissens- und Retrieval-Tools im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared) — der Leitfaden, der Dokumenten-Chat-Apps, RAG-Frameworks und Such-Backends vergleicht.',
          '[Beste lokale KI-Apps mit integriertem RAG](/de/power-local-llm/local-ai-app-with-built-in-rag) — Desktop-Apps mit eingebautem Dokumenten-Chat: AnythingLLM, LM Studio und Jan im Vergleich.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker-Befehl, LICENSE-Bedingungen, Version v0.14.3.',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — Das erste Konto ist Administrator, neue Registrierungen bleiben ausstehend, Ollama auf dem Host muss für Docker auf 0.0.0.0 lauschen.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT-Lizenz, LanceDB als Standard, Desktop- und Docker-Version, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, DeepDoc-Parsing, empfohlene Mindest-Hardware, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Lokales Ollama-Setup, MIT-Lizenz, v0.14.26.',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — Integrationspakete für Vektorspeicher: Chroma, Qdrant, Weaviate und Milvus.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT-Lizenz, Release langchain 1.7.1.',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — LangChain zählt standardmäßig Zeichen; der SentenceSplitter von LlamaIndex zählt Token.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, Pipelines und Komponenten, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.21.0.',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — lokaler Modus ohne laufenden Server.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause, Ordner wl/ mit kommerziellem Lizenzschlüssel, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.8.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Ursprüngliche RAG-Veröffentlichung.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Meilleurs outils de RAG local : 10 choix pour applis de chat, frameworks et bases vectorielles',
    heroImage: '/images/best-local-rag-tools-overview-hero-fr.webp',
    dateModified: '2026-12-26',
    seoTitle: 'Meilleurs outils de RAG local : 10 choix, licences, code',
    intro: 'Le RAG (Retrieval-Augmented Generation) permet à un LLM local de répondre à des questions sur vos propres documents. Ce guide compare 10 outils open source et source-available avec leurs licences, versions actuelles et dates de dernière mise à jour : applications de chat avec RAG intégré (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) et bases de données vectorielles (Chroma, Qdrant, Weaviate, Milvus). Il fournit du code pour modèles locaux selon la structure de paquets actuelle et signale les ports et réglages qui exposent une pile RAG auto-hébergée à votre réseau.',
    metaDescription: 'Meilleurs outils de RAG local : 10 choix comparés, d’Open WebUI et AnythingLLM à LlamaIndex, Haystack et aux bases vectorielles, avec licences et code.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Pour un RAG local simple, commencez par une application de chat avec recherche documentaire intégrée (Open WebUI ou AnythingLLM). Pour une récupération sur mesure, utilisez LlamaIndex, LangChain ou Haystack, avec Chroma ou Qdrant comme base vectorielle. La licence d\'Open WebUI ajoute une condition de marque au-delà de 50 utilisateurs.**',
    audience: 'Développeurs et utilisateurs techniques qui mettent en place une recherche locale dans leurs documents avec un LLM local',
    readTime: '12 min de lecture',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Qu\'est-ce que le RAG ?',
        anchor: '#what-is-rag',
      },
      {
        label: 'Les 10 outils RAG locaux comparés',
        anchor: '#top-rag-tools',
      },
      {
        label: 'Quel outil choisir ?',
        anchor: '#which-tool',
      },
      {
        label: 'Le RAG dans Open WebUI',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: 'Bases de données vectorielles',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG ou fine-tuning',
        anchor: '#rag-vs-finetuning',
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
            text: 'Les outils RAG locaux se répartissent en trois groupes : applications de chat avec récupération intégrée (Open WebUI, AnythingLLM, RAGFlow), frameworks de code (LlamaIndex, LangChain, Haystack) et bases de données vectorielles (Chroma, Qdrant, Weaviate, Milvus).',
          },
          {
            type: 'plain-terms',
            text: 'Le RAG permet à un modèle d\'IA de répondre à partir de fichiers que vous lui donnez, et non seulement de son entraînement. Pour simplement importer des documents et poser des questions, une application de chat avec RAG intégré est le point de départ le plus simple ; pour une logique de recherche sur mesure, un framework offre plus de contrôle.',
          },
        ],
        items: [
          'Le RAG consiste à découper vos documents en fragments, les stocker sous forme d\'embeddings, récupérer ceux qui correspondent à une question et laisser le modèle répondre à partir d\'eux en citant ses sources.',
          '**Open WebUI** et **AnythingLLM** (MIT) sont des applications de chat avec import de documents intégré ; **RAGFlow** (Apache-2.0) se concentre sur l\'analyse de documents et suggère comme point de départ 4 cœurs de CPU, 16 Go de RAM et 50 Go de disque.',
          '**LlamaIndex** (MIT), **LangChain** (MIT) et **Haystack** (Apache-2.0) sont des frameworks Python pour des pipelines RAG sur mesure.',
          '**Chroma**, **Qdrant**, **Weaviate** et **Milvus** sont des bases vectorielles ; Chroma peut s\'exécuter intégrée à votre processus Python (Milvus propose aussi l\'option intégrée Milvus Lite, et le client Python de Qdrant a un mode local), tandis que Qdrant, Weaviate et Milvus fonctionnent normalement comme serveurs de bases de données.',
          '**Les licences diffèrent :** Open WebUI utilise une licence dérivée de BSD-3 avec une condition de conservation de la marque au-delà de 50 utilisateurs finaux sur 30 jours ; Weaviate est sous BSD-3-Clause, mais le code du dossier wl/ exige une clé de licence commerciale.',
          '**Sécurité :** une interface de chat ou un serveur de modèles auto-hébergé est accessible à quiconque atteint son port. Liez-le à 127.0.0.1 ou placez authentification et HTTPS devant avant de partager.',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: 'Qu\'est-ce que le RAG (Retrieval-Augmented Generation) ?',
        content: [
          '**Le RAG permet à un LLM de répondre à des questions sur vos propres documents sans affiner le modèle.** La technique a été introduite par Lewis et al. (2020).',
          'Le processus : (1) charger les documents, (2) les découper en fragments, (3) convertir les fragments en embeddings (vecteurs numériques), (4) stocker les embeddings dans une base vectorielle, (5) vectoriser la question et récupérer les fragments les plus proches, (6) transmettre fragments et question au LLM, (7) le LLM répond à partir des fragments et peut les citer.',
          'Le RAG convient quand les documents changent souvent et que vous avez besoin de citer vos sources, car mettre à jour l\'index n\'exige pas d\'entraînement. Le lieu de traitement des données dépend de votre configuration : avec un modèle d\'embeddings local et un LLM local, fragments et questions restent sur la machine qui les traite ; avec une API d\'embeddings ou de chat dans le cloud, le texte est envoyé à ce fournisseur.',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'Les 10 outils RAG locaux comparés',
        content: [
          '**Ces dix projets, open source ou source-available, couvrent les trois couches d\'une pile RAG locale.** Les versions et dates correspondent à la plus récente entre la dernière release GitHub et le dernier push, lues via l\'API GitHub le 2026-12-26 ; les dix ont été mis à jour au cours des 3 derniers mois, aucun avertissement d\'abandon ne s\'applique donc.',
        ],
        columns: [
          'Outil',
          'Type',
          'Adapté à',
          'Licence',
          'Version · dernière mise à jour',
        ],
        rows: [
          {
            Outil: '[Open WebUI](https://openwebui.com)',
            Type: 'Application web (Docker)',
            'Adapté à': 'Chat avec import de fichiers',
            Licence: 'Open WebUI License (dérivée de BSD-3, clause de marque)',
            'Version · dernière mise à jour': 'v0.14.3 · 2026-12-25',
          },
          {
            Outil: '[AnythingLLM](https://anythingllm.com)',
            Type: 'Application de bureau / Docker',
            'Adapté à': 'Chat documentaire, nombreux backends LLM',
            Licence: 'MIT',
            'Version · dernière mise à jour': 'v1.21.0 · 2026-12-24',
          },
          {
            Outil: '[RAGFlow](https://ragflow.io)',
            Type: 'Moteur RAG (Docker Compose)',
            'Adapté à': 'Pipelines d\'analyse de documents',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v1.1.0 · 2026-12-26',
          },
          {
            Outil: '[LlamaIndex](https://www.llamaindex.ai)',
            Type: 'Framework Python',
            'Adapté à': 'Pipelines de récupération sur mesure',
            Licence: 'MIT',
            'Version · dernière mise à jour': 'v0.14.26 · 2026-12-22',
          },
          {
            Outil: '[LangChain](https://www.langchain.com)',
            Type: 'Framework Python',
            'Adapté à': 'Chaînes et agents',
            Licence: 'MIT',
            'Version · dernière mise à jour': '1.7.1 · 2026-12-26',
          },
          {
            Outil: '[Haystack](https://haystack.deepset.ai)',
            Type: 'Framework Python',
            'Adapté à': 'Applications par pipelines',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v3.6.0 · 2026-12-25',
          },
          {
            Outil: '[Chroma](https://www.trychroma.com)',
            Type: 'Base vectorielle (intégrée)',
            'Adapté à': 'Petits projets locaux',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v1.5.9 · 2026-12-25',
          },
          {
            Outil: '[Qdrant](https://qdrant.tech)',
            Type: 'Base vectorielle (serveur)',
            'Adapté à': 'Recherche vectorielle auto-hébergée',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v1.21.0 · 2026-12-26',
          },
          {
            Outil: '[Weaviate](https://weaviate.io)',
            Type: 'Base vectorielle (serveur)',
            'Adapté à': 'Auto-hébergée ou cloud',
            Licence: 'BSD-3-Clause (dossier wl/ : licence entreprise)',
            'Version · dernière mise à jour': 'v1.41.3 · 2026-12-24',
          },
          {
            Outil: '[Milvus](https://milvus.io)',
            Type: 'Base vectorielle (serveur)',
            'Adapté à': 'Auto-hébergée ou cloud',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: 'Sources : dépôt et fichier LICENSE de chaque projet (voir Sources). Les outils sont classés par couche, sans palmarès. AnythingLLM est sous MIT selon son README ; le README de Weaviate indique que la majeure partie du dépôt est sous BSD-3-Clause et que les fichiers du dossier wl/ ne sont disponibles que sous licence commerciale avec une clé de licence. Milvus propose aussi l\'option intégrée Milvus Lite, et le client Python de Qdrant a un mode local. Une date peut venir d\'un push dans le dépôt et non d\'une version ; la dernière version d\'un projet peut donc être plus ancienne (par exemple, la dernière version de Chroma, 1.5.9, date de mai 2026).',
      },
      whichTool: {
        id: 'which-tool',
        title: 'Quel outil de RAG local choisir ?',
        content: [
          '**Choisissez selon votre objectif : interroger vos fichiers tout de suite, écrire votre propre code de récupération ou héberger un moteur de recherche.** Une application de chat et un framework sont des couches différentes ; choisir entre Open WebUI et LlamaIndex revient donc surtout à décider qui fait la configuration : l’application fournit le téléversement et le chat, tandis qu’un framework vous donne du code à assembler vous-même.',
          'Chaque plateforme a aussi sa propre liste de frameworks RAG : [Meilleurs frameworks RAG locaux pour Mac](/fr/power-local-llm/best-local-rag-frameworks-for-mac), [Meilleurs frameworks RAG locaux pour Windows](/fr/power-local-llm/best-local-rag-frameworks-for-windows) et [Meilleurs frameworks RAG locaux pour Linux](/fr/power-local-llm/best-local-rag-frameworks-for-linux).',
        ],
        columns: [
          'Votre objectif',
          'Choix',
        ],
        rows: [
          {
            'Votre objectif': 'Interface de chat web avec comptes, hébergée dans Docker',
            'Choix': 'Open WebUI',
          },
          {
            'Votre objectif': 'Application de bureau pour discuter avec des documents',
            'Choix': 'AnythingLLM',
          },
          {
            'Votre objectif': 'PDF scannés, mises en page et tableaux',
            'Choix': 'RAGFlow',
          },
          {
            'Votre objectif': 'Votre propre code de récupération en Python',
            'Choix': 'LlamaIndex',
          },
          {
            'Votre objectif': 'Chaînes et agents autour de la récupération',
            'Choix': 'LangChain',
          },
          {
            'Votre objectif': 'Pipelines de recherche à base de composants',
            'Choix': 'Haystack',
          },
          {
            'Votre objectif': 'Petit projet, vecteurs dans votre processus Python',
            'Choix': 'Chroma',
          },
          {
            'Votre objectif': 'Grande collection sur un serveur de base de données',
            'Choix': 'Qdrant, Weaviate ou Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: 'Comment utiliser le RAG d\'Open WebUI ?',
        content: [
          '**Open WebUI est une interface de chat auto-hébergée avec import de documents et collections de connaissances.** Elle se connecte à Ollama et à d\'autres backends compatibles OpenAI. La commande ci-dessous suit le démarrage rapide Docker du projet et garde l\'interface sur localhost.',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**Licence :** la LICENSE d\'Open WebUI dérive de BSD-3 et ajoute la condition de ne pas modifier ni retirer sa marque, sauf pour les déploiements jusqu\'à 50 utilisateurs finaux sur 30 jours, avec autorisation écrite ou dans d\'autres cas listés dans le fichier. Lisez-la avant de bâtir un produit dessus.',
          '**Réseau :** quand Open WebUI s’exécute dans Docker, la documentation d’Open WebUI indique qu’Ollama sur l’hôte doit écouter sur 0.0.0.0 pour que le conteneur l’atteigne. Ollama devient alors accessible depuis votre réseau sans authentification : restreignez le port avec un pare-feu.',
          '**Comptes :** le premier compte devient administrateur puis l\'inscription se désactive ; les nouveaux utilisateurs restent en attente jusqu\'à approbation.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'Qu\'est-ce qu\'AnythingLLM ?',
        content: [
          '**AnythingLLM est une application sous licence MIT pour discuter avec des documents, disponible en application de bureau et en version Docker.** Son README indique LanceDB comme base vectorielle par défaut et cite notamment Ollama, LM Studio et LocalAI comme backends de modèles locaux.',
        ],
        items: [
          'Selon son README, le multi-utilisateur, les rôles personnalisés et le widget de chat intégrable sont des fonctions de la version Docker.',
          'Les fichiers importés (PDF, TXT, DOCX et autres) sont traités par un service collecteur distinct et les réponses affichent des citations de sources.',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: 'Comment construire du RAG avec LlamaIndex ?',
        content: [
          '**LlamaIndex gère en Python le chargement, le découpage, la vectorisation et la récupération des documents.** LlamaIndex utilise par défaut des modèles OpenAI ; configurez donc le LLM et le modèle d\'embeddings sur des modèles Ollama locaux comme indiqué. Les imports ci-dessous fonctionnent avec les paquets actuels ; nous n\'avons pas mesuré la qualité des réponses.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'Comment construire du RAG avec LangChain ?',
        content: [
          '**LangChain fournit des découpeurs de texte, des intégrations de modèles d\'embeddings et de chat, et des connecteurs de stockage vectoriel.** La chaîne classique RetrievalQA et les anciens imports `langchain.vectorstores` ne sont pas utilisés ici ; l\'exemple recourt aux paquets d\'intégration autonomes. Les imports fonctionnent avec les paquets actuels ; nous n\'avons pas mesuré la qualité des réponses.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Quelle base vectorielle pour un RAG local ?',
        content: [
          '**Chroma** (Apache-2.0) peut s\'exécuter dans votre processus Python, ce qui convient aux petits projets locaux. **Milvus** propose aussi Milvus Lite, une option locale basée sur des fichiers (`pymilvus[milvus-lite]`), et le client Python de **Qdrant** a un mode local pour le prototypage.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause ; le code du dossier wl/ exige une clé de licence commerciale) et **Milvus** (Apache-2.0) fonctionnent normalement comme serveurs de bases de données que vous hébergez ou utilisez en service géré ; consultez la documentation de chaque projet pour le dimensionnement.',
          'Commencez par l\'option la plus simple adaptée à votre volume de données ; changer plus tard impose de réindexer, car les embeddings de modèles différents ne sont pas interchangeables.',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: 'RAG ou fine-tuning ?',
        content: 'Une règle pratique :',
        items: [
          '**Choisissez le RAG si :** vos documents changent souvent, vous avez besoin de citer vos sources ou vous ne voulez pas entraîner de modèle.',
          '**Envisagez le fine-tuning si :** les connaissances sont stables et vous voulez que le modèle adopte un style ou un comportement de domaine ; le fine-tuning modifie le modèle, le RAG apporte du contexte au moment de la question.',
          '**Combiner les deux** est possible : fine-tuning pour le comportement, RAG pour les faits actuels.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'Erreurs courantes avec le RAG local',
        items: [
          '**Laisser une interface de chat ou un serveur de modèles ouvert sur le réseau.** Liez-le à 127.0.0.1 ou ajoutez authentification, HTTPS et pare-feu avant de partager.',
          '**Garder les valeurs par défaut du framework.** LlamaIndex utilise par défaut des modèles OpenAI ; sans modèles locaux configurés, votre texte part vers une API cloud.',
          '**Mélanger les modèles d\'embeddings.** Des fragments vectorisés avec un modèle ne se recherchent pas avec un autre ; réindexez après un changement. `nomic-embed-text` est une option orientée anglais, `bge-m3` une option multilingue.',
          '**Juger la taille des fragments dans la mauvaise unité.** Les découpeurs de texte de LangChain comptent des caractères par défaut, le SentenceSplitter de LlamaIndex compte des jetons ; vérifiez l\'unité de votre outil avant de recopier un chiffre, puis commencez entre quelques centaines et environ 1000 et ajustez sur vos documents.',
          '**Ne pas évaluer la récupération.** Testez avec des questions dont vous connaissez la réponse et vérifiez que les fragments récupérés sont les bons.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'Questions fréquentes sur le RAG local',
        faqs: [
          {
            q: 'Quel est l\'outil RAG local le plus simple ?',
            a: 'Une application de chat avec récupération intégrée : Open WebUI (Docker) ou AnythingLLM (application de bureau ou Docker). Importez des documents, connectez un modèle local via Ollama et posez vos questions.',
          },
          {
            q: 'Combien de documents un RAG local peut-il gérer ?',
            a: 'Cela dépend de la base vectorielle et de votre matériel. Chroma s\'exécute intégrée à votre processus ; Qdrant, Weaviate et Milvus sont des serveurs conçus pour de plus grandes collections. Consultez la documentation de dimensionnement de chaque projet et testez avec vos propres données.',
          },
          {
            q: 'Le RAG fonctionne-t-il avec des documents scannés ou des images ?',
            a: 'Seulement après extraction du texte. Le README de RAGFlow indique que son composant DeepDoc réalise analyse de mise en page, OCR et reconnaissance de tableaux sur CPU. Pour comprendre les images elles-mêmes, utilisez un modèle multimodal.',
          },
          {
            q: 'Puis-je utiliser des embeddings cloud avec un LLM local ?',
            a: 'Oui, mais vos fragments de documents et vos questions sont alors envoyés au fournisseur d\'embeddings. Pour un traitement local, utilisez un modèle d\'embeddings local, par exemple servi par Ollama.',
          },
          {
            q: 'Open WebUI est-il open source ?',
            a: 'Non, pas au sens strict : son code source est public sous l\'Open WebUI License, une licence dérivée de BSD-3 qui va au-delà du BSD-3 simple avec une condition de conservation de la marque pour les déploiements de plus de 50 utilisateurs finaux sur 30 jours, sauf exception. Lisez le fichier LICENSE pour votre cas d\'usage.',
          },
          {
            q: 'Faut-il utiliser Open WebUI ou LlamaIndex pour le RAG local ?',
            a: 'Utilisez Open WebUI si vous voulez une interface de chat où téléverser des fichiers et poser des questions sans écrire de code. Utilisez LlamaIndex si vous voulez contrôler en Python le chargement, le découpage et la récupération. Ce sont des couches différentes : un pipeline LlamaIndex peut fonctionner derrière votre propre application plutôt que derrière une interface de chat.',
          },
          {
            q: 'Quelle base vectorielle fonctionne avec LlamaIndex ?',
            a: 'Le dépôt LlamaIndex fournit des paquets d’intégration pour des magasins vectoriels, dont Chroma, Qdrant, Weaviate et Milvus. Pour un petit projet local, commencez par Chroma, qui peut tourner dans votre processus Python ; passez à un serveur comme Qdrant, Weaviate ou Milvus quand la collection grandit. Changer plus tard impose de réindexer.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Meilleures interfaces pour LLM locaux](/fr/local-llms/best-local-llm-frontends) — interfaces de chat comme Open WebUI.',
          '[Installer Ollama](/fr/local-llms/how-to-install-ollama) — mise en place pour modèles locaux et embeddings.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/fr/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — moteurs d\'inférence pour le RAG.',
          '[API compatible OpenAI pour LLM locaux](/fr/local-llms/local-llm-openai-compatible-api) — utiliser des modèles locaux par API dans des pipelines RAG.',
          '[Avis sur LlamaIndex : framework RAG orienté code](/fr/power-local-llm/llamaindex-rag-framework-review) — architecture, tarifs LlamaCloud et exemple de code.',
          '[Nosia](/fr/power-local-llm/nosia-review) — Assistant open source qui répond à partir de vos notes et documents et montre ses sources ; l\'application Mac exécute l\'IA sur le Mac, des installations Docker couvrent Linux, Windows et les équipes.',
          '[Morphik Core](/fr/power-local-llm/morphik-core-review) — Moteur de recherche documentaire à code source disponible pour documents, images et vidéos, auto-hébergeable avec Ollama.',
          '[RAG Assistant for Zotero](/fr/power-local-llm/rag-assistant-for-zotero-review) — Application de bureau qui cherche dans les PDF de votre bibliothèque Zotero par le sens et les mots-clés, avec passages paginés et modèle local facultatif.',
          '[AutoRAG](/fr/power-local-llm/autorag-review) — Agent de recherche Apache-2.0 pour fichiers, e-mails et messages avec MCP ; avec Ollama ou llama.cpp après réglage.',
          '[Meilleurs frameworks RAG locaux pour Mac](/fr/power-local-llm/best-local-rag-frameworks-for-mac) — une liste distincte de choix pour Mac.',
          '[Meilleurs frameworks RAG locaux pour Windows](/fr/power-local-llm/best-local-rag-frameworks-for-windows) — une liste distincte de choix pour Windows.',
          '[Meilleurs frameworks RAG locaux pour Linux](/fr/power-local-llm/best-local-rag-frameworks-for-linux) — une liste distincte de choix pour Linux.',
          '[Outils locaux de connaissance et de recherche comparés](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) — le guide qui compare les applications de chat avec documents, les frameworks RAG et les moteurs de recherche.',
          '[Meilleures applications d’IA locale avec RAG intégré](/fr/power-local-llm/local-ai-app-with-built-in-rag) — applications de bureau avec chat intégré sur documents : AnythingLLM, LM Studio et Jan comparés.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Commande Docker, conditions de la LICENSE, version v0.14.3.',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — Le premier compte est administrateur, les nouvelles inscriptions restent en attente, Ollama sur l’hôte doit écouter sur 0.0.0.0 avec Docker.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — Licence MIT, LanceDB par défaut, versions bureau et Docker, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, analyse DeepDoc, matériel minimal suggéré, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Configuration locale avec Ollama, licence MIT, v0.14.26.',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — Paquets d’intégration de magasins vectoriels pour Chroma, Qdrant, Weaviate et Milvus.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — Licence MIT, release langchain 1.7.1.',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — LangChain compte des caractères par défaut ; le SentenceSplitter de LlamaIndex compte des jetons.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines et composants, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.21.0.',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — mode local sans serveur en marche.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause, dossier wl/ avec clé de licence commerciale, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.8.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Article original sur le RAG.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'ローカルRAGツールおすすめ10選：チャットアプリ・フレームワーク・ベクトルDBを比較',
    dateModified: '2026-12-26',
    seoTitle: 'ローカルRAGツール比較・おすすめ10選：ライセンスとコード',
    intro: 'RAG（Retrieval-Augmented Generation）を使うと、ローカルLLMが自分のドキュメントについての質問に答えられます。このガイドでは、オープンソースおよびソースアベイラブルの10ツールをライセンス、現行バージョン、最終更新日とともに比較します。RAG内蔵のチャットアプリ（Open WebUI、AnythingLLM、RAGFlow）、フレームワーク（LlamaIndex、LangChain、Haystack）、ベクトルデータベース（Chroma、Qdrant、Weaviate、Milvus）が対象です。現在のパッケージ構成に沿ったローカルモデル用のコードと、セルフホストしたRAG環境がネットワークに公開されてしまうポートや設定の注意点も示します。',
    metaDescription: 'ローカルRAGツールのおすすめ10選を比較：Open WebUI、AnythingLLM、RAGFlow、LlamaIndex、LangChain、ベクトルDB。ライセンスとセットアップコード付き。',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**シンプルなローカルRAGなら、文書検索を内蔵したチャットアプリ（Open WebUIまたはAnythingLLM）から始めてください。独自の検索ロジックにはLlamaIndex、LangChain、Haystackを使い、ChromaまたはQdrantをベクトルDBとして組み合わせます。Open WebUIのライセンスには、30日間のエンドユーザーが50人を超える展開でブランド表示を維持する条件があります。**',
    audience: 'ローカルLLMでドキュメント検索を構築する開発者と技術に詳しいユーザー',
    readTime: '12分で読める',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: 'RAGとは',
        anchor: '#what-is-rag',
      },
      {
        label: 'ローカルRAGツール10選の比較',
        anchor: '#top-rag-tools',
      },
      {
        label: 'どのツールを選ぶか',
        anchor: '#which-tool',
      },
      {
        label: 'Open WebUIのRAG',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: 'ベクトルデータベース',
        anchor: '#vector-databases',
      },
      {
        label: 'RAGとファインチューニング',
        anchor: '#rag-vs-finetuning',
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
            text: 'ローカルRAGツールは、検索機能を内蔵したチャットアプリ（Open WebUI、AnythingLLM、RAGFlow）、コード用フレームワーク（LlamaIndex、LangChain、Haystack）、ベクトルデータベース（Chroma、Qdrant、Weaviate、Milvus）の3種類に分かれます。',
          },
          {
            type: 'plain-terms',
            text: 'RAGを使うと、AIモデルが学習内容だけでなく、あなたが渡したファイルをもとに答えられます。ドキュメントをアップロードして質問するだけなら、RAG内蔵のチャットアプリが最も簡単です。多数のドキュメントに対して独自の検索ロジックが必要なら、フレームワークのほうが細かく制御できます。',
          },
        ],
        items: [
          'RAGとは、ドキュメントをチャンクに分割し、埋め込みとして保存し、質問に合うチャンクを取り出して、そこから出典付きで回答させる仕組みです。',
          '**Open WebUI**と**AnythingLLM**（MIT）はドキュメントのアップロードを内蔵したチャットアプリです。**RAGFlow**（Apache-2.0）は文書解析に重点があり、出発点としてCPU 4コア、RAM 16 GB、ディスク50 GBを挙げています。',
          '**LlamaIndex**（MIT）、**LangChain**（MIT）、**Haystack**（Apache-2.0）は、独自のRAGパイプラインを組むためのPythonフレームワークです。',
          '**Chroma**、**Qdrant**、**Weaviate**、**Milvus**はベクトルデータベースです。ChromaはPythonプロセスに組み込んで動かせます（Milvusには組み込み型のMilvus Lite、QdrantのPythonクライアントにはローカルモードもあります）。一方、Qdrant、Weaviate、Milvusは通常、データベースサーバーとして動かします。',
          '**ライセンスは異なります。** Open WebUIはBSD-3ベースで、30日間のエンドユーザーが50人を超える場合にブランド表示の維持を条件とするライセンスです。WeaviateはBSD-3-Clauseですが、wl/フォルダ内のコードには商用ライセンスキーが必要です。',
          '**セキュリティ：** セルフホストしたチャットUIやモデルサーバーは、ポートに到達できる誰からでもアクセスできます。共有する前に、127.0.0.1にバインドするか、認証とHTTPSを前段に置いてください。',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: 'RAG（Retrieval-Augmented Generation）とは',
        content: [
          '**RAGを使うと、モデルをファインチューニングせずに、LLMが自分のドキュメントについての質問に答えられます。** この手法はLewisら（2020）によって提案されました。',
          '手順：(1)ドキュメントを読み込む、(2)チャンクに分割する、(3)チャンクを埋め込み（数値ベクトル）に変換する、(4)埋め込みをベクトルデータベースに保存する、(5)質問も埋め込みにして近いチャンクを取り出す、(6)チャンクと質問をLLMに渡す、(7)LLMがチャンクをもとに回答し、出典を示せる。',
          'ドキュメントが頻繁に変わり、出典の提示が必要な場合にRAGは向いています。インデックスの更新に学習が不要だからです。データがどこで処理されるかは構成によります。ローカルの埋め込みモデルとローカルLLMなら、チャンクと質問はそれらを実行するマシン上にとどまります。クラウドの埋め込みAPIやチャットAPIを使うと、テキストはそのプロバイダーに送信されます。',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'ローカルRAGツール10選の比較',
        content: [
          '**この10のオープンソースおよびソースアベイラブルのプロジェクトで、ローカルRAG環境の3つの層をカバーできます。** バージョンと日付は、GitHubの最新リリースと最終プッシュのうち新しいほうを、2026-12-26にGitHub APIから取得したものです。10件とも直近3か月以内に更新されているため、更新停止の警告は該当しません。',
        ],
        columns: [
          'ツール',
          '種類',
          '向いている用途',
          'ライセンス',
          'バージョン・最終更新',
        ],
        rows: [
          {
            'ツール': '[Open WebUI](https://openwebui.com)',
            '種類': 'Webアプリ（Docker）',
            '向いている用途': 'ファイル添付付きチャット',
            'ライセンス': 'Open WebUI License（BSD-3ベース、ブランド条項）',
            'バージョン・最終更新': 'v0.14.3 · 2026-12-25',
          },
          {
            'ツール': '[AnythingLLM](https://anythingllm.com)',
            '種類': 'デスクトップアプリ / Docker',
            '向いている用途': '文書チャット、多数のLLM対応',
            'ライセンス': 'MIT',
            'バージョン・最終更新': 'v1.21.0 · 2026-12-24',
          },
          {
            'ツール': '[RAGFlow](https://ragflow.io)',
            '種類': 'RAGエンジン（Docker Compose）',
            '向いている用途': '文書解析パイプライン',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v1.1.0 · 2026-12-26',
          },
          {
            'ツール': '[LlamaIndex](https://www.llamaindex.ai)',
            '種類': 'Pythonフレームワーク',
            '向いている用途': '独自の検索パイプライン',
            'ライセンス': 'MIT',
            'バージョン・最終更新': 'v0.14.26 · 2026-12-22',
          },
          {
            'ツール': '[LangChain](https://www.langchain.com)',
            '種類': 'Pythonフレームワーク',
            '向いている用途': 'チェーンとエージェント',
            'ライセンス': 'MIT',
            'バージョン・最終更新': '1.7.1 · 2026-12-26',
          },
          {
            'ツール': '[Haystack](https://haystack.deepset.ai)',
            '種類': 'Pythonフレームワーク',
            '向いている用途': 'パイプライン型アプリ',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v3.6.0 · 2026-12-25',
          },
          {
            'ツール': '[Chroma](https://www.trychroma.com)',
            '種類': 'ベクトルDB（組み込み型）',
            '向いている用途': '小規模なローカル用途',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v1.5.9 · 2026-12-25',
          },
          {
            'ツール': '[Qdrant](https://qdrant.tech)',
            '種類': 'ベクトルDB（サーバー型）',
            '向いている用途': 'セルフホストのベクトル検索',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v1.21.0 · 2026-12-26',
          },
          {
            'ツール': '[Weaviate](https://weaviate.io)',
            '種類': 'ベクトルDB（サーバー型）',
            '向いている用途': 'セルフホストまたはクラウド',
            'ライセンス': 'BSD-3-Clause（wl/フォルダ：エンタープライズライセンス）',
            'バージョン・最終更新': 'v1.41.3 · 2026-12-24',
          },
          {
            'ツール': '[Milvus](https://milvus.io)',
            '種類': 'ベクトルDB（サーバー型）',
            '向いている用途': 'セルフホストまたはクラウド',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: '出典：各プロジェクトのリポジトリとLICENSEファイル（出典欄を参照）。ツールは層ごとに並べており、順位付けではありません。AnythingLLMはREADMEによればMITです。WeaviateのREADMEには、リポジトリの大部分はBSD-3-Clauseで、wl/フォルダ内のファイルはライセンスキー付きの商用ライセンスでのみ提供されると記載されています。MilvusにはMilvus Liteという組み込み型の選択肢もあり、QdrantのPythonクライアントにはローカルモードがあります。日付はリリースではなくリポジトリへのpushに基づく場合があるため、プロジェクトの最新リリースはそれより古いことがあります（例：Chromaの最新リリース1.5.9は2026年5月です）。',
      },
      whichTool: {
        id: 'which-tool',
        title: 'どのローカルRAGツールを選ぶか',
        content: [
          '**目的で選びます。今すぐファイルに質問したいのか、自分で検索コードを組みたいのか、検索バックエンドを自前で運用したいのかです。** チャットアプリとフレームワークは別の層なので、Open WebUIとLlamaIndexのどちらにするかは、誰がセットアップを担うかの問題です。アプリはアップロードとチャットを備え、フレームワークは自分で組み合わせるコードを提供します。',
          'プラットフォームごとに、RAGフレームワーク専用のリストもあります。[Mac向けローカルRAGフレームワークおすすめ8選](/ja/power-local-llm/best-local-rag-frameworks-for-mac)、[Windows向けローカルRAGフレームワークのおすすめ8選](/ja/power-local-llm/best-local-rag-frameworks-for-windows)、[Linux向けローカルRAGフレームワークのおすすめ8選](/ja/power-local-llm/best-local-rag-frameworks-for-linux)。',
        ],
        columns: [
          '目的',
          '選ぶもの',
        ],
        rows: [
          {
            '目的': 'アカウント付きのWebチャット画面をDockerで運用',
            '選ぶもの': 'Open WebUI',
          },
          {
            '目的': '文書とチャットするデスクトップアプリ',
            '選ぶもの': 'AnythingLLM',
          },
          {
            '目的': 'スキャンPDF、レイアウト、表',
            '選ぶもの': 'RAGFlow',
          },
          {
            '目的': 'Pythonで自分の検索コードを書く',
            '選ぶもの': 'LlamaIndex',
          },
          {
            '目的': '検索まわりのチェーンやエージェント',
            '選ぶもの': 'LangChain',
          },
          {
            '目的': 'コンポーネントで組む検索パイプライン',
            '選ぶもの': 'Haystack',
          },
          {
            '目的': '小規模な用途でPythonプロセス内にベクトルを保存',
            '選ぶもの': 'Chroma',
          },
          {
            '目的': 'データベースサーバー上の大きなコレクション',
            '選ぶもの': 'Qdrant、WeaviateまたはMilvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: 'Open WebUIのRAGの使い方',
        content: [
          '**Open WebUIは、ドキュメントのアップロードとナレッジコレクションを備えたセルフホスト型のチャットUIです。** Ollamaやその他のOpenAI互換バックエンドに接続できます。下のコマンドはプロジェクトのDockerクイックスタートに沿っており、UIをlocalhostに限定します。',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**ライセンス：** Open WebUIのLICENSEはBSD-3ベースで、ブランドの変更・削除を禁じる条件が付いています。30日間のエンドユーザーが50人以下の展開、書面による許可がある場合、ファイルに記載されたその他の場合は除きます。製品の基盤にする前にお読みください。',
          '**ネットワーク：** Open WebUIをDockerで動かす場合、コンテナから到達できるよう、ホスト側のOllamaを0.0.0.0で待ち受けさせる必要があるとOpen WebUIのドキュメントに記載されています。その場合Ollamaは認証なしでネットワークから到達可能になるため、ファイアウォールでポートを制限してください。',
          '**アカウント：** 最初のアカウントが管理者になり、その後は新規登録がオフになります。新しいユーザーは承認されるまで保留状態です。',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLMとは',
        content: [
          '**AnythingLLMは、ドキュメントとチャットするためのMITライセンスのアプリで、デスクトップアプリとDocker版があります。** READMEではLanceDBがデフォルトのベクトルDBとされ、ローカルモデルのバックエンドとしてOllama、LM Studio、LocalAIなどが挙げられています。',
        ],
        items: [
          'READMEによると、マルチユーザー、カスタムロール、埋め込み可能なチャットウィジェットはDocker版の機能です。',
          'アップロードされたファイル（PDF、TXT、DOCXなど）は別のコレクターサービスが処理し、回答には出典の引用が表示されます。',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: 'LlamaIndexでRAGを構築するには',
        content: [
          '**LlamaIndexは、Pythonでドキュメントの読み込み、分割、埋め込み、検索を担います。** LlamaIndexはデフォルトでOpenAIのモデルを使うため、示したようにLLMと埋め込みモデルをローカルのOllamaモデルに設定してください。以下のインポートは現行パッケージで解決できます。回答の品質は測定していません。',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'LangChainでRAGを構築するには',
        content: [
          '**LangChainは、テキスト分割、埋め込み・チャットモデルの連携、ベクトルストアのコネクタを提供します。** ここでは従来のRetrievalQAチェーンや旧来の`langchain.vectorstores`のインポートは使わず、独立した連携パッケージを使います。インポートは現行パッケージで解決できます。回答の品質は測定していません。',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'ローカルRAGに合うベクトルデータベースは',
        content: [
          '**Chroma**（Apache-2.0）はPythonプロセス内で動かせるため、小規模なローカル用途に向きます。**Milvus**にもファイルベースのローカル選択肢であるMilvus Lite（`pymilvus[milvus-lite]`）があり、**Qdrant**のPythonクライアントにはプロトタイプ向けのローカルモードがあります。',
          '**Qdrant**（Apache-2.0）、**Weaviate**（BSD-3-Clause。wl/フォルダ内のコードには商用ライセンスキーが必要）、**Milvus**（Apache-2.0）は、通常は自分でホストするか、マネージドサービスとして使うデータベースサーバーとして動かします。規模の目安は各プロジェクトのドキュメントを確認してください。',
          'データ量に合う最も簡単な選択肢から始めてください。モデルの異なる埋め込みは互換性がないため、後から変更すると再インデックスが必要です。',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: 'RAGとファインチューニングのどちらを使うか',
        content: '目安は次のとおりです。',
        items: [
          '**RAGを選ぶ場合：** ドキュメントが頻繁に変わる、出典の提示が必要、モデルを学習させたくない。',
          '**ファインチューニングを検討する場合：** 知識が安定しており、モデルに文体や分野特有の振る舞いを身につけさせたい。ファインチューニングはモデル自体を変更し、RAGは質問時にコンテキストを与えます。',
          '**両方の組み合わせ**も可能です。振る舞いにはファインチューニング、最新の事実にはRAGを使います。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: 'ローカルRAGでよくある間違い',
        items: [
          '**チャットUIやモデルサーバーをネットワークに開けたままにする。** 共有する前に127.0.0.1にバインドするか、認証、HTTPS、ファイアウォールを追加してください。',
          '**フレームワークのデフォルトのまま使う。** LlamaIndexはデフォルトでOpenAIのモデルを使います。ローカルモデルを設定しないと、テキストがクラウドAPIに送られます。',
          '**埋め込みモデルを混在させる。** あるモデルで埋め込んだチャンクを別のモデルで検索することはできません。変更したら再インデックスしてください。`nomic-embed-text`は英語中心、`bge-m3`は多言語向けの選択肢です。',
          '**チャンクサイズを誤った単位で判断する。** LangChainのテキスト分割は既定では文字数、LlamaIndexのSentenceSplitterはトークン数で数えます。数値をそのまま流用する前に、使うツールの単位を確認してください。そのうえで数百から約1000程度で始め、自分のドキュメントで調整してください。',
          '**検索の質を評価しない。** 答えがわかっている質問で試し、取り出されたチャンクが正しいか確認してください。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: 'ローカルRAGに関するよくある質問',
        faqs: [
          {
            q: '最も簡単なローカルRAGツールは？',
            a: '検索機能を内蔵したチャットアプリ、つまりOpen WebUI（Docker）かAnythingLLM（デスクトップアプリまたはDocker）です。ドキュメントをアップロードし、Ollama経由でローカルモデルを接続して質問します。',
          },
          {
            q: 'ローカルRAGでどのくらいのドキュメントを扱えますか？',
            a: 'ベクトルデータベースとハードウェアによります。Chromaはプロセスに組み込んで動き、Qdrant、Weaviate、Milvusはより大きなコレクション向けのサーバーです。各プロジェクトの規模に関するドキュメントを確認し、自分のデータで試してください。',
          },
          {
            q: 'スキャン文書や画像でもRAGは使えますか？',
            a: 'テキストを抽出した後であれば使えます。RAGFlowのREADMEによると、DeepDocコンポーネントがCPUでレイアウト解析、OCR、表認識を行います。画像そのものを理解させるにはマルチモーダルモデルを使います。',
          },
          {
            q: 'クラウドの埋め込みをローカルLLMと併用できますか？',
            a: '可能ですが、その場合ドキュメントのチャンクと質問が埋め込みプロバイダーに送信されます。ローカルで処理するには、Ollamaなどで提供するローカルの埋め込みモデルを使ってください。',
          },
          {
            q: 'Open WebUIはオープンソースですか？',
            a: 'いいえ、厳密な意味ではそうではありません。ソースコードはOpen WebUI Licenseのもとで公開されています。これは通常のBSD-3を超える内容を持つBSD-3ベースのライセンスで、30日間のエンドユーザーが50人を超える展開では、例外に当たらない限りブランド表示の維持が条件です。ご自身の用途についてLICENSEファイルを確認してください。',
          },
          {
            q: 'ローカルRAGにはOpen WebUIとLlamaIndexのどちらを使うべきですか？',
            a: 'コードを書かずにファイルをアップロードして質問できるチャット画面が欲しい場合は、Open WebUIを使います。読み込み、チャンク分割、検索をPythonで自分で制御したい場合は、LlamaIndexを使います。両者は層が異なり、LlamaIndexのパイプラインはチャット画面ではなく自作アプリの裏側で動かすこともできます。',
          },
          {
            q: 'LlamaIndexで使えるベクトルデータベースは？',
            a: 'LlamaIndexのリポジトリには、Chroma、Qdrant、Weaviate、Milvusなどのベクトルストア連携パッケージが含まれています。小規模なローカルプロジェクトでは、Pythonプロセス内で動かせるChromaから始め、コレクションが大きくなったらQdrant、Weaviate、Milvusのようなサーバーに移行します。後で切り替える場合は再インデックスが必要です。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカルLLM向けフロントエンド比較](/ja/local-llms/best-local-llm-frontends) — Open WebUIなどのチャットUI。',
          '[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama) — ローカルモデルと埋め込みのセットアップ。',
          '[Text-Generation-WebUI・vLLM・llama.cppの比較](/ja/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — RAG向けの推論エンジン。',
          '[ローカルLLMのOpenAI互換API](/ja/local-llms/local-llm-openai-compatible-api) — RAGパイプラインでローカルモデルをAPI経由で使う。',
          '[LlamaIndexレビュー：コードファーストのRAGフレームワーク](/ja/power-local-llm/llamaindex-rag-framework-review) — アーキテクチャ、LlamaCloudの料金、コード例。',
          '[Nosia](/ja/power-local-llm/nosia-review) — 自分のノートや文書から回答し出典を示すオープンソースのアシスタント。MacアプリはAIをMac上で動かし、DockerでLinux・Windows・チームにも対応。',
          '[Morphik Core](/ja/power-local-llm/morphik-core-review) — 文書・画像・動画向けのソース公開型検索エンジン。Ollama経由のローカルモデルでセルフホストできます。',
          '[RAG Assistant for Zotero](/ja/power-local-llm/rag-assistant-for-zotero-review) — ZoteroのPDFを意味とキーワードで検索し、ページ番号つきの抜粋を示すデスクトップアプリ。ローカルモデルは任意。',
          '[AutoRAG](/ja/power-local-llm/autorag-review) — ファイル・メール・チャットを検索するApache-2.0のMCP対応エージェント。設定後はOllamaやllama.cppで動作。',
          '[Mac向けローカルRAGフレームワークおすすめ8選](/ja/power-local-llm/best-local-rag-frameworks-for-mac) — Mac向けの別リスト。',
          '[Windows向けローカルRAGフレームワークのおすすめ8選](/ja/power-local-llm/best-local-rag-frameworks-for-windows) — Windows向けの別リスト。',
          '[Linux向けローカルRAGフレームワークのおすすめ8選](/ja/power-local-llm/best-local-rag-frameworks-for-linux) — Linux向けの別リスト。',
          '[ローカル知識・検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared) — 文書チャットアプリ、RAGフレームワーク、検索バックエンドを比べるガイド。',
          '[内蔵RAG対応のローカルAIアプリおすすめ3選](/ja/power-local-llm/local-ai-app-with-built-in-rag) — ドキュメントチャットを内蔵したデスクトップアプリ：AnythingLLM、LM Studio、Janを比較。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Dockerコマンド、LICENSEの条件、バージョンv0.14.3。',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — 最初のアカウントが管理者になること、新規登録は承認待ちになること、Docker利用時にホストのOllamaを0.0.0.0で待ち受けさせる必要があること。',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MITライセンス、LanceDBがデフォルト、デスクトップ版とDocker版、v1.21.0。',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0、DeepDoc解析、推奨最小ハードウェア、v1.1.0。',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — ローカルのOllama設定、MITライセンス、v0.14.26。',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — Chroma、Qdrant、Weaviate、Milvus向けのベクトルストア連携パッケージ。',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MITライセンス、langchain 1.7.1のリリース。',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — LangChainは既定で文字数、LlamaIndexのSentenceSplitterはトークン数で数えます。',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0、パイプラインとコンポーネント、v3.6.0。',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0、v1.5.9。',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0、v1.21.0。',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — サーバーを起動せずに使えるローカルモード。',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause（wl/フォルダは商用ライセンスキー）、v1.41.3。',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0、v3.0.8。',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — RAGの原論文。',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: '本地RAG工具推荐：10款聊天应用、框架与向量数据库对比',
    dateModified: '2026-12-26',
    seoTitle: '本地RAG工具推荐：10个方案、许可证与部署代码',
    intro: 'RAG（检索增强生成）让本地大模型能够回答关于你自己文档的问题。本指南对比10个开源及源码可用工具，并列出许可证、当前版本和最近更新日期：内置RAG的聊天应用（Open WebUI、AnythingLLM、RAGFlow）、开发框架（LlamaIndex、LangChain、Haystack）以及向量数据库（Chroma、Qdrant、Weaviate、Milvus）。文中还提供符合当前软件包结构的本地模型代码，并指出会让自托管RAG环境暴露到网络中的端口和设置。',
    metaDescription: '本地RAG工具推荐，对比10个方案：Open WebUI、AnythingLLM、RAGFlow、LlamaIndex、LangChain、Haystack与向量数据库，含许可证与部署代码。',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**想搭建简单的本地RAG，可先选内置文档检索的聊天应用（Open WebUI或AnythingLLM）。需要自定义检索逻辑时使用LlamaIndex、LangChain或Haystack，并以Chroma或Qdrant作为向量数据库。Open WebUI的许可证对30天内终端用户超过50人的部署附加了保留品牌标识的条件。**',
    audience: '使用本地大模型搭建本地文档检索的开发者与技术型用户',
    readTime: '阅读约12分钟',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '什么是RAG？',
        anchor: '#what-is-rag',
      },
      {
        label: '10个本地RAG工具对比',
        anchor: '#top-rag-tools',
      },
      {
        label: '选哪个工具',
        anchor: '#which-tool',
      },
      {
        label: 'Open WebUI的RAG',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: '向量数据库',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG还是微调',
        anchor: '#rag-vs-finetuning',
      },
      {
        label: '常见误区',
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
            text: '本地RAG工具分为三类：内置检索的聊天应用（Open WebUI、AnythingLLM、RAGFlow）、代码框架（LlamaIndex、LangChain、Haystack）和向量数据库（Chroma、Qdrant、Weaviate、Milvus）。',
          },
          {
            type: 'plain-terms',
            text: 'RAG让AI模型依据你提供的文件作答，而不只依赖训练时学到的内容。如果只想上传文档并提问，内置RAG的聊天应用最简单；如果需要对大量文档做自定义检索，框架的可控性更高。',
          },
        ],
        items: [
          'RAG的流程是：把文档切分成片段，以嵌入向量形式存储，检索与问题匹配的片段，再让模型据此作答并给出来源。',
          '**Open WebUI**和**AnythingLLM**（MIT）是内置文档上传的聊天应用；**RAGFlow**（Apache-2.0）侧重文档解析，并建议起步配置为4个CPU核心、16 GB内存和50 GB磁盘。',
          '**LlamaIndex**（MIT）、**LangChain**（MIT）和**Haystack**（Apache-2.0）是用于构建自定义RAG流水线的Python框架。',
          '**Chroma**、**Qdrant**、**Weaviate**和**Milvus**是向量数据库；Chroma可嵌入你的Python进程运行（Milvus还有嵌入式的Milvus Lite选项，Qdrant的Python客户端也有本地模式），而Qdrant、Weaviate和Milvus通常以数据库服务器方式运行。',
          '**许可证各不相同：** Open WebUI使用基于BSD-3的许可证，30天内终端用户超过50人时需保留品牌标识；Weaviate采用BSD-3-Clause，但wl/文件夹中的代码需要商业许可证密钥。',
          '**安全：** 自托管的聊天界面或模型服务器，任何能访问其端口的人都可以访问。共享之前，请绑定到127.0.0.1，或在前面加上身份验证和HTTPS。',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: '什么是RAG（检索增强生成）？',
        content: [
          '**RAG让大模型无需微调就能回答关于你自己文档的问题。** 该技术由Lewis等人（2020）提出。',
          '流程：(1)加载文档，(2)切分为片段，(3)把片段转换为嵌入向量（数值向量），(4)把嵌入向量存入向量数据库，(5)将问题也转换为嵌入向量并检索最接近的片段，(6)把片段和问题交给大模型，(7)大模型依据片段作答，并可引用来源。',
          '当文档经常变化且需要标注来源时，适合使用RAG，因为更新索引不需要训练。数据在哪里处理取决于你的配置：使用本地嵌入模型和本地大模型时，片段和问题留在运行它们的机器上；使用云端嵌入或聊天API时，文本会发送给该服务商。',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: '10个本地RAG工具对比',
        content: [
          '**这十个开源及源码可用项目覆盖了本地RAG技术栈的三个层次。** 版本和日期取GitHub最新发布与最近一次推送中较新的一个，于2026-12-26从GitHub API读取；十个项目均在最近3个月内有更新，因此不适用停止维护警告。',
        ],
        columns: [
          '工具',
          '类型',
          '适用场景',
          '许可证',
          '版本 · 最近更新',
        ],
        rows: [
          {
            '工具': '[Open WebUI](https://openwebui.com)',
            '类型': 'Web应用（Docker）',
            '适用场景': '支持上传文件的聊天',
            '许可证': 'Open WebUI License（基于BSD-3，含品牌条款）',
            '版本 · 最近更新': 'v0.14.3 · 2026-12-25',
          },
          {
            '工具': '[AnythingLLM](https://anythingllm.com)',
            '类型': '桌面应用 / Docker',
            '适用场景': '文档聊天，支持多种LLM后端',
            '许可证': 'MIT',
            '版本 · 最近更新': 'v1.21.0 · 2026-12-24',
          },
          {
            '工具': '[RAGFlow](https://ragflow.io)',
            '类型': 'RAG引擎（Docker Compose）',
            '适用场景': '文档解析流水线',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v1.1.0 · 2026-12-26',
          },
          {
            '工具': '[LlamaIndex](https://www.llamaindex.ai)',
            '类型': 'Python框架',
            '适用场景': '自定义检索流水线',
            '许可证': 'MIT',
            '版本 · 最近更新': 'v0.14.26 · 2026-12-22',
          },
          {
            '工具': '[LangChain](https://www.langchain.com)',
            '类型': 'Python框架',
            '适用场景': '链与智能体',
            '许可证': 'MIT',
            '版本 · 最近更新': '1.7.1 · 2026-12-26',
          },
          {
            '工具': '[Haystack](https://haystack.deepset.ai)',
            '类型': 'Python框架',
            '适用场景': '基于流水线的应用',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v3.6.0 · 2026-12-25',
          },
          {
            '工具': '[Chroma](https://www.trychroma.com)',
            '类型': '向量数据库（嵌入式）',
            '适用场景': '小型本地项目',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v1.5.9 · 2026-12-25',
          },
          {
            '工具': '[Qdrant](https://qdrant.tech)',
            '类型': '向量数据库（服务器）',
            '适用场景': '自托管向量检索',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v1.21.0 · 2026-12-26',
          },
          {
            '工具': '[Weaviate](https://weaviate.io)',
            '类型': '向量数据库（服务器）',
            '适用场景': '自托管或云端',
            '许可证': 'BSD-3-Clause（wl/文件夹：企业许可证）',
            '版本 · 最近更新': 'v1.41.3 · 2026-12-24',
          },
          {
            '工具': '[Milvus](https://milvus.io)',
            '类型': '向量数据库（服务器）',
            '适用场景': '自托管或云端',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: '来源：各项目的仓库与LICENSE文件（见来源）。工具按层次列出，并非排名。AnythingLLM据其README为MIT；Weaviate的README说明，仓库的大部分采用BSD-3-Clause，wl/文件夹中的文件仅在带许可证密钥的商业许可下提供。Milvus还有嵌入式的Milvus Lite选项，Qdrant的Python客户端也有本地模式。日期可能来自对仓库的推送而非版本发布，因此项目的最新发布版本可能更早（例如，Chroma的最新发布版本1.5.9发布于2026年5月）。',
      },
      whichTool: {
        id: 'which-tool',
        title: '应该选哪个本地RAG工具？',
        content: [
          '**按你想做的事来选：马上向文件提问、自己编写检索代码，还是自建搜索后端。** 聊天应用与框架属于不同层，因此在Open WebUI和LlamaIndex之间选择，本质上是决定谁来完成配置：应用自带上传和聊天，框架则提供需要你自己组装的代码。',
          '每个平台还有各自的RAG框架列表：[Mac 本地 RAG 框架推荐](/zh/power-local-llm/best-local-rag-frameworks-for-mac)、[Windows 本地 RAG 框架推荐](/zh/power-local-llm/best-local-rag-frameworks-for-windows)和[Linux 本地 RAG 框架推荐](/zh/power-local-llm/best-local-rag-frameworks-for-linux)。',
        ],
        columns: [
          '你的目标',
          '推荐',
        ],
        rows: [
          {
            '你的目标': '在Docker中自建带账号的网页聊天界面',
            '推荐': 'Open WebUI',
          },
          {
            '你的目标': '与文档对话的桌面应用',
            '推荐': 'AnythingLLM',
          },
          {
            '你的目标': '扫描版PDF、版面和表格',
            '推荐': 'RAGFlow',
          },
          {
            '你的目标': '用Python编写自己的检索代码',
            '推荐': 'LlamaIndex',
          },
          {
            '你的目标': '围绕检索构建链和智能体',
            '推荐': 'LangChain',
          },
          {
            '你的目标': '基于组件的搜索管道',
            '推荐': 'Haystack',
          },
          {
            '你的目标': '小型项目，向量存放在Python进程内',
            '推荐': 'Chroma',
          },
          {
            '你的目标': '数据库服务器上的较大集合',
            '推荐': 'Qdrant、Weaviate或Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: '如何使用Open WebUI的RAG？',
        content: [
          '**Open WebUI是自托管的聊天界面，支持文档上传和知识库集合。** 它可连接Ollama及其他兼容OpenAI的后端。下面的命令遵循项目的Docker快速入门，并把界面限制在localhost。',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**许可证：** Open WebUI的LICENSE基于BSD-3，并附加条件：不得更改或移除其品牌标识，但30天内终端用户不超过50人的部署、取得书面许可或文件中列出的其他情形除外。在以其为基础构建产品之前请先阅读。',
          '**网络：** Open WebUI在Docker中运行时，Open WebUI文档指出，主机上的Ollama需要监听0.0.0.0，容器才能访问它。这会让Ollama无需认证即可从你的网络访问，因此请用防火墙限制该端口。',
          '**账户：** 第一个账户成为管理员，之后注册功能自动关闭；新用户在获批前处于待审状态。',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: '什么是AnythingLLM？',
        content: [
          '**AnythingLLM是采用MIT许可证的文档对话应用，提供桌面版和Docker版。** 其README将LanceDB列为默认向量数据库，并列出Ollama、LM Studio、LocalAI等作为本地模型后端。',
        ],
        items: [
          '据其README，多用户支持、自定义角色和可嵌入的聊天组件属于Docker版功能。',
          '上传的文件（PDF、TXT、DOCX等）由独立的collector服务解析，回答会显示来源引用。',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: '如何用LlamaIndex构建RAG？',
        content: [
          '**LlamaIndex在Python中负责文档加载、切分、嵌入和检索。** LlamaIndex默认使用OpenAI模型，因此请按示例把LLM和嵌入模型设置为本地Ollama模型。下面的导入在当前软件包中可以解析；我们没有评测回答质量。',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: '如何用LangChain构建RAG？',
        content: [
          '**LangChain提供文本切分器、嵌入与聊天模型集成以及向量库连接器。** 这里不使用经典的RetrievalQA链和旧的`langchain.vectorstores`导入，示例使用独立的集成包。导入在当前软件包中可以解析；我们没有评测回答质量。',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: '哪种向量数据库适合本地RAG？',
        content: [
          '**Chroma**（Apache-2.0）可以运行在你的Python进程内，适合小型本地项目。**Milvus**还提供基于文件的本地选项Milvus Lite（`pymilvus[milvus-lite]`），**Qdrant**的Python客户端也有适合原型开发的本地模式。',
          '**Qdrant**（Apache-2.0）、**Weaviate**（BSD-3-Clause；wl/文件夹中的代码需要商业许可证密钥）和**Milvus**（Apache-2.0）通常以数据库服务器方式运行，可自行托管或使用托管服务；容量规划请查阅各项目文档。',
          '从符合数据量的最简单方案开始；之后更换需要重新建立索引，因为不同模型生成的嵌入向量不能互换。',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: '该用RAG还是微调？',
        content: '一个经验判断：',
        items: [
          '**选择RAG：** 文档经常变化、需要标注来源，或不想训练模型。',
          '**考虑微调：** 知识相对稳定，并希望模型形成特定风格或领域行为；微调改变模型本身，RAG在提问时提供上下文。',
          '**两者结合**也可行：用微调塑造行为，用RAG提供最新事实。',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '本地RAG的常见误区',
        items: [
          '**让聊天界面或模型服务器对网络开放。** 共享之前，请绑定到127.0.0.1，或加上身份验证、HTTPS和防火墙。',
          '**直接使用框架默认值。** LlamaIndex默认使用OpenAI模型；不设置本地模型，文本就会发送到云端API。',
          '**混用嵌入模型。** 用一个模型生成嵌入的片段无法用另一个模型检索；更换后请重建索引。`nomic-embed-text`偏重英文，`bge-m3`支持多语言。',
          '**用错单位判断片段大小。** LangChain的文本切分器默认按字符计数，LlamaIndex的SentenceSplitter按token计数；套用别人给的数字之前，请先确认你所用工具的单位，再从几百到约1000起步，并根据自己的文档调整。',
          '**不评估检索效果。** 用你知道答案的问题测试，并检查检索到的片段是否正确。',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '关于本地RAG的常见问题',
        faqs: [
          {
            q: '最简单的本地RAG工具是什么？',
            a: '内置检索的聊天应用：Open WebUI（Docker）或AnythingLLM（桌面版或Docker）。上传文档，通过Ollama连接本地模型，然后提问即可。',
          },
          {
            q: '本地RAG能处理多少文档？',
            a: '取决于向量数据库和你的硬件。Chroma嵌入你的进程运行；Qdrant、Weaviate和Milvus是面向更大规模数据的服务器。请查阅各项目的容量规划文档，并用自己的数据测试。',
          },
          {
            q: 'RAG能处理扫描文档或图片吗？',
            a: '需要先提取文字。RAGFlow的README称其DeepDoc组件在CPU上完成版面分析、OCR和表格识别。若要理解图片本身，请使用多模态模型。',
          },
          {
            q: '可以把云端嵌入与本地大模型搭配使用吗？',
            a: '可以，但这样你的文档片段和问题会被发送给嵌入服务商。若要在本地处理，请使用本地嵌入模型，例如通过Ollama提供的模型。',
          },
          {
            q: 'Open WebUI是开源的吗？',
            a: '不是，严格来说并非如此：其源代码在Open WebUI License下公开，这是一份基于BSD-3的许可证，但在普通BSD-3之外增加了品牌标识保留条件，30天内终端用户超过50人的部署需保留品牌标识，除非适用例外。请根据你的用途阅读LICENSE文件。',
          },
          {
            q: '本地RAG该用Open WebUI还是LlamaIndex？',
            a: '如果想要一个无需写代码、可上传文件并提问的聊天界面，请用Open WebUI。如果想在Python中自己控制加载、分块和检索，请用LlamaIndex。两者属于不同层：LlamaIndex管道可以运行在你自己的应用背后，而不是聊天界面之后。',
          },
          {
            q: 'LlamaIndex可以搭配哪些向量数据库？',
            a: 'LlamaIndex仓库提供向量存储集成包，包括Chroma、Qdrant、Weaviate和Milvus等。小型本地项目可从能在Python进程内运行的Chroma开始；集合变大后再换成Qdrant、Weaviate或Milvus这类服务器。之后更换需要重新建立索引。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地LLM前端对比](/zh/local-llms/best-local-llm-frontends) — Open WebUI等聊天界面。',
          '[如何安装Ollama](/zh/local-llms/how-to-install-ollama) — 本地模型与嵌入的设置。',
          '[Text-Generation-WebUI、vLLM与llama.cpp对比](/zh/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — 用于RAG的推理引擎。',
          '[本地LLM的OpenAI兼容API](/zh/local-llms/local-llm-openai-compatible-api) — 在RAG流水线中通过API使用本地模型。',
          '[LlamaIndex评测：代码优先的RAG框架](/zh/power-local-llm/llamaindex-rag-framework-review) — 架构、LlamaCloud定价和代码示例。',
          '[Nosia](/zh/power-local-llm/nosia-review) — 根据你自己的笔记和文档作答并显示来源的开源助手；Mac 应用在 Mac 上运行 AI，Docker 安装覆盖 Linux、Windows 和团队。',
          '[Morphik Core](/zh/power-local-llm/morphik-core-review) — 面向文档、图像和视频的源码可见检索引擎，可通过 Ollama 使用本地模型自托管。',
          '[RAG Assistant for Zotero](/zh/power-local-llm/rag-assistant-for-zotero-review) — 按语义和关键词检索 Zotero 文库中 PDF 的桌面应用，给出带页码的段落，本地模型可选。',
          '[AutoRAG](/zh/power-local-llm/autorag-review) — Apache-2.0 检索代理，支持文件、邮件、聊天和 MCP；配置后可用 Ollama 或 llama.cpp。',
          '[Mac 本地 RAG 框架推荐](/zh/power-local-llm/best-local-rag-frameworks-for-mac) — 针对Mac的独立列表。',
          '[Windows 本地 RAG 框架推荐](/zh/power-local-llm/best-local-rag-frameworks-for-windows) — 针对Windows的独立列表。',
          '[Linux 本地 RAG 框架推荐](/zh/power-local-llm/best-local-rag-frameworks-for-linux) — 针对Linux的独立列表。',
          '[本地知识与检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared) — 对比文档对话应用、RAG框架和搜索后端的指南。',
          '[内置RAG的本地AI应用推荐](/zh/power-local-llm/local-ai-app-with-built-in-rag) — 内置文档聊天的桌面应用：AnythingLLM、LM Studio与Jan对比。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker命令、LICENSE条款、版本v0.14.3。',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — 第一个账户为管理员、新注册账户待批准、使用Docker时主机上的Ollama需监听0.0.0.0。',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT许可证、默认LanceDB、桌面版与Docker版、v1.21.0。',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0、DeepDoc解析、建议最低硬件、v1.1.0。',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — 本地Ollama配置、MIT许可证、v0.14.26。',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — 适用于Chroma、Qdrant、Weaviate和Milvus的向量存储集成包。',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT许可证、langchain 1.7.1发布。',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — LangChain默认按字符计数，LlamaIndex的SentenceSplitter按token计数。',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0、流水线与组件、v3.6.0。',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0、v1.5.9。',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0、v1.21.0。',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — 无需运行服务器的本地模式。',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause（wl/文件夹需商业许可证密钥）、v1.41.3。',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0、v3.0.8。',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — RAG原始论文。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-26',
    last_full_refresh: '2026-12-26',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: '로컬 RAG 도구 추천 10선: 채팅 앱, 프레임워크, 벡터 DB 비교',
    dateModified: '2026-12-26',
    seoTitle: '로컬 RAG 도구 추천 10선: 라이선스와 설정 코드',
    intro: 'RAG(검색 증강 생성)를 사용하면 로컬 LLM이 사용자의 문서에 대한 질문에 답할 수 있습니다. 이 가이드는 오픈소스 및 소스 공개 도구 10가지를 라이선스, 현재 버전, 마지막 업데이트 날짜와 함께 비교합니다. RAG가 내장된 채팅 앱(Open WebUI, AnythingLLM, RAGFlow), 프레임워크(LlamaIndex, LangChain, Haystack), 벡터 데이터베이스(Chroma, Qdrant, Weaviate, Milvus)를 다룹니다. 현재 패키지 구조에 맞춘 로컬 모델용 코드와, 셀프 호스팅한 RAG 환경을 네트워크에 노출시키는 포트와 설정도 안내합니다.',
    metaDescription: '로컬 RAG 도구 추천 10선 비교: Open WebUI, AnythingLLM, RAGFlow, LlamaIndex, LangChain, 벡터 DB. 라이선스와 설정 코드를 함께 정리했습니다.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**간단한 로컬 RAG를 구축하려면 문서 검색이 내장된 채팅 앱(Open WebUI 또는 AnythingLLM)으로 시작하십시오. 맞춤형 검색 로직이 필요하면 LlamaIndex, LangChain, Haystack을 쓰고 Chroma나 Qdrant를 벡터 DB로 사용합니다. Open WebUI 라이선스에는 30일간 최종 사용자가 50명을 넘는 배포에서 브랜딩을 유지해야 한다는 조건이 있습니다.**',
    audience: '로컬 LLM으로 로컬 문서 검색을 구축하는 개발자와 기술 사용자',
    readTime: '12분 읽기',
    educationalLevel: 'Intermediate to Advanced',
    primaryTerm: 'local RAG',
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: 'RAG란?',
        anchor: '#what-is-rag',
      },
      {
        label: '로컬 RAG 도구 10선 비교',
        anchor: '#top-rag-tools',
      },
      {
        label: '어떤 도구를 고를까',
        anchor: '#which-tool',
      },
      {
        label: 'Open WebUI의 RAG',
        anchor: '#open-webui-rag',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LlamaIndex',
        anchor: '#llamaindex',
      },
      {
        label: 'LangChain',
        anchor: '#langchain',
      },
      {
        label: '벡터 데이터베이스',
        anchor: '#vector-databases',
      },
      {
        label: 'RAG vs 파인튜닝',
        anchor: '#rag-vs-finetuning',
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
            text: '로컬 RAG 도구는 검색이 내장된 채팅 앱(Open WebUI, AnythingLLM, RAGFlow), 코드 프레임워크(LlamaIndex, LangChain, Haystack), 벡터 데이터베이스(Chroma, Qdrant, Weaviate, Milvus)의 세 그룹으로 나뉩니다.',
          },
          {
            type: 'plain-terms',
            text: 'RAG를 사용하면 AI 모델이 학습한 내용뿐 아니라 사용자가 제공한 파일을 바탕으로 답할 수 있습니다. 문서를 올리고 질문하기만 하면 된다면 RAG가 내장된 채팅 앱이 가장 쉽고, 많은 문서에 맞춤형 검색 로직이 필요하다면 프레임워크가 더 세밀한 제어를 제공합니다.',
          },
        ],
        items: [
          'RAG는 문서를 청크로 나누고 임베딩으로 저장한 뒤, 질문과 맞는 청크를 찾아 모델이 그 내용을 바탕으로 출처와 함께 답하게 하는 방식입니다.',
          '**Open WebUI**와 **AnythingLLM**(MIT)은 문서 업로드가 내장된 채팅 앱입니다. **RAGFlow**(Apache-2.0)는 문서 파싱에 중점을 두며 시작 사양으로 CPU 4코어, RAM 16 GB, 디스크 50 GB를 제시합니다.',
          '**LlamaIndex**(MIT), **LangChain**(MIT), **Haystack**(Apache-2.0)은 맞춤형 RAG 파이프라인을 만드는 Python 프레임워크입니다.',
          '**Chroma**, **Qdrant**, **Weaviate**, **Milvus**는 벡터 데이터베이스입니다. Chroma는 Python 프로세스 안에 내장해 실행할 수 있습니다(Milvus에는 내장형 Milvus Lite 옵션이, Qdrant의 Python 클라이언트에는 로컬 모드가 있습니다). Qdrant, Weaviate, Milvus는 보통 데이터베이스 서버로 실행합니다.',
          '**라이선스는 서로 다릅니다.** Open WebUI는 BSD-3 기반 라이선스이며 30일간 최종 사용자가 50명을 넘으면 브랜딩 유지 조건이 붙습니다. Weaviate는 BSD-3-Clause이지만 wl/ 폴더의 코드는 상용 라이선스 키가 필요합니다.',
          '**보안:** 셀프 호스팅한 채팅 UI나 모델 서버는 포트에 접근할 수 있는 누구나 사용할 수 있습니다. 공유하기 전에 127.0.0.1에 바인딩하거나 앞단에 인증과 HTTPS를 두십시오.',
        ],
      },
      whatIsRAG: {
        id: 'what-is-rag',
        title: 'RAG(검색 증강 생성)란?',
        content: [
          '**RAG는 모델을 파인튜닝하지 않고도 LLM이 사용자의 문서에 대한 질문에 답하게 합니다.** 이 기법은 Lewis 외(2020)가 제안했습니다.',
          '과정: (1) 문서를 불러오고, (2) 청크로 나누고, (3) 청크를 임베딩(수치 벡터)으로 변환하고, (4) 임베딩을 벡터 데이터베이스에 저장하고, (5) 질문도 임베딩으로 바꿔 가장 가까운 청크를 찾고, (6) 청크와 질문을 LLM에 전달하고, (7) LLM이 청크를 바탕으로 답하며 출처를 인용할 수 있습니다.',
          '문서가 자주 바뀌고 출처 표시가 필요할 때 RAG가 적합합니다. 인덱스를 갱신하는 데 학습이 필요하지 않기 때문입니다. 데이터가 어디서 처리되는지는 구성에 따라 다릅니다. 로컬 임베딩 모델과 로컬 LLM을 쓰면 청크와 질문은 이를 실행하는 기기에 머물고, 클라우드 임베딩 또는 채팅 API를 쓰면 텍스트가 해당 제공업체로 전송됩니다.',
        ],
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: '로컬 RAG 도구 10선 비교',
        content: [
          '**이 열 가지 오픈소스 및 소스 공개 프로젝트는 로컬 RAG 스택의 세 계층을 모두 다룹니다.** 버전과 날짜는 GitHub 최신 릴리스와 마지막 푸시 중 더 최근 것으로, 2026-12-26에 GitHub API에서 읽었습니다. 열 개 모두 최근 3개월 안에 업데이트되어 업데이트 중단 경고는 해당되지 않습니다.',
        ],
        columns: [
          '도구',
          '유형',
          '적합한 용도',
          '라이선스',
          '버전 · 마지막 업데이트',
        ],
        rows: [
          {
            '도구': '[Open WebUI](https://openwebui.com)',
            '유형': '웹 앱(Docker)',
            '적합한 용도': '파일 업로드가 있는 채팅',
            '라이선스': 'Open WebUI License (BSD-3 기반, 브랜딩 조항)',
            '버전 · 마지막 업데이트': 'v0.14.3 · 2026-12-25',
          },
          {
            '도구': '[AnythingLLM](https://anythingllm.com)',
            '유형': '데스크톱 앱 / Docker',
            '적합한 용도': '문서 채팅, 다양한 LLM 백엔드',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': 'v1.21.0 · 2026-12-24',
          },
          {
            '도구': '[RAGFlow](https://ragflow.io)',
            '유형': 'RAG 엔진(Docker Compose)',
            '적합한 용도': '문서 파싱 파이프라인',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v1.1.0 · 2026-12-26',
          },
          {
            '도구': '[LlamaIndex](https://www.llamaindex.ai)',
            '유형': 'Python 프레임워크',
            '적합한 용도': '맞춤형 검색 파이프라인',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': 'v0.14.26 · 2026-12-22',
          },
          {
            '도구': '[LangChain](https://www.langchain.com)',
            '유형': 'Python 프레임워크',
            '적합한 용도': '체인과 에이전트',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': '1.7.1 · 2026-12-26',
          },
          {
            '도구': '[Haystack](https://haystack.deepset.ai)',
            '유형': 'Python 프레임워크',
            '적합한 용도': '파이프라인 기반 앱',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v3.6.0 · 2026-12-25',
          },
          {
            '도구': '[Chroma](https://www.trychroma.com)',
            '유형': '벡터 DB(내장형)',
            '적합한 용도': '소규모 로컬 프로젝트',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v1.5.9 · 2026-12-25',
          },
          {
            '도구': '[Qdrant](https://qdrant.tech)',
            '유형': '벡터 DB(서버)',
            '적합한 용도': '셀프 호스팅 벡터 검색',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v1.21.0 · 2026-12-26',
          },
          {
            '도구': '[Weaviate](https://weaviate.io)',
            '유형': '벡터 DB(서버)',
            '적합한 용도': '셀프 호스팅 또는 클라우드',
            '라이선스': 'BSD-3-Clause(wl/ 폴더: 엔터프라이즈 라이선스)',
            '버전 · 마지막 업데이트': 'v1.41.3 · 2026-12-24',
          },
          {
            '도구': '[Milvus](https://milvus.io)',
            '유형': '벡터 DB(서버)',
            '적합한 용도': '셀프 호스팅 또는 클라우드',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v3.0.8 · 2026-12-26',
          },
        ],
        note: '출처: 각 프로젝트의 저장소와 LICENSE 파일(출처 항목 참조). 도구는 계층별로 나열한 것이며 순위가 아닙니다. AnythingLLM은 README 기준 MIT입니다. Weaviate의 README는 저장소 대부분이 BSD-3-Clause이며 wl/ 폴더의 파일은 라이선스 키가 필요한 상용 라이선스로만 제공된다고 밝힙니다. Milvus에도 내장형 Milvus Lite 옵션이 있으며, Qdrant의 Python 클라이언트에는 로컬 모드가 있습니다. 날짜는 릴리스가 아니라 저장소 push에서 올 수 있으므로 프로젝트의 마지막 릴리스는 더 오래되었을 수 있습니다(예: Chroma의 마지막 릴리스 1.5.9는 2026년 5월입니다).',
      },
      whichTool: {
        id: 'which-tool',
        title: '어떤 로컬 RAG 도구를 골라야 하나요?',
        content: [
          '**하려는 일에 따라 고르십시오. 지금 파일에 질문하기, 직접 검색 코드 만들기, 검색 백엔드 운영하기 중 무엇인지 정하면 됩니다.** 채팅 앱과 프레임워크는 서로 다른 계층이므로 Open WebUI와 LlamaIndex 중 하나를 고르는 일은 결국 누가 설정을 맡느냐의 문제입니다. 앱은 업로드와 채팅을 갖추고 있고, 프레임워크는 직접 조립할 코드를 제공합니다.',
          '플랫폼마다 RAG 프레임워크 별도 목록도 있습니다. [Mac용 로컬 RAG 프레임워크 추천](/ko/power-local-llm/best-local-rag-frameworks-for-mac), [Windows용 로컬 RAG 프레임워크 추천 8선](/ko/power-local-llm/best-local-rag-frameworks-for-windows), [Linux용 로컬 RAG 프레임워크 추천 8선](/ko/power-local-llm/best-local-rag-frameworks-for-linux).',
        ],
        columns: [
          '목표',
          '추천',
        ],
        rows: [
          {
            '목표': '계정이 있는 웹 채팅 화면을 Docker로 운영',
            '추천': 'Open WebUI',
          },
          {
            '목표': '문서와 대화하는 데스크톱 앱',
            '추천': 'AnythingLLM',
          },
          {
            '목표': '스캔 PDF, 레이아웃, 표',
            '추천': 'RAGFlow',
          },
          {
            '목표': 'Python으로 직접 검색 코드 작성',
            '추천': 'LlamaIndex',
          },
          {
            '목표': '검색 주변의 체인과 에이전트',
            '추천': 'LangChain',
          },
          {
            '목표': '컴포넌트로 구성하는 검색 파이프라인',
            '추천': 'Haystack',
          },
          {
            '목표': '소규모 프로젝트, Python 프로세스 안에 벡터 저장',
            '추천': 'Chroma',
          },
          {
            '목표': '데이터베이스 서버의 더 큰 컬렉션',
            '추천': 'Qdrant, Weaviate 또는 Milvus',
          },
        ],
      },
      openWebUIRAG: {
        id: 'open-webui-rag',
        title: 'Open WebUI의 RAG는 어떻게 사용하나요?',
        content: [
          '**Open WebUI는 문서 업로드와 지식 컬렉션을 갖춘 셀프 호스팅 채팅 인터페이스입니다.** Ollama 및 기타 OpenAI 호환 백엔드에 연결됩니다. 아래 명령은 프로젝트의 Docker 빠른 시작을 따르며 UI를 localhost에만 둡니다.',
        ],
        codeBlock: '# 1. Run Open WebUI (UI on http://localhost:3000, data kept in a Docker volume)\n# 127.0.0.1 keeps the UI reachable from this machine only; drop it only if you\n# intend to share the UI and have set up accounts, HTTPS and a firewall.\ndocker run -d -p 127.0.0.1:3000:8080 \\\n  --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data \\\n  -e WEBUI_SECRET_KEY="$(openssl rand -hex 32)" \\\n  --name open-webui --restart always \\\n  ghcr.io/open-webui/open-webui:main\n\n# 2. Open http://localhost:3000 and create the first account (it becomes the admin)\n# 3. Connect Ollama: Admin Settings > Connections (http://host.docker.internal:11434)\n# 4. Attach a file to a chat, or create a Knowledge collection and reference it in chat\n# 5. Ask a question; check the cited source chunks in the answer',
        codeLanguage: 'bash',
        items: [
          '**라이선스:** Open WebUI의 LICENSE는 BSD-3 기반이며 브랜딩을 변경하거나 제거하지 않아야 한다는 조건이 붙습니다. 30일간 최종 사용자 50명 이하의 배포, 서면 허가, 파일에 명시된 기타 경우는 예외입니다. 제품의 기반으로 삼기 전에 읽어 보십시오.',
          '**네트워크:** Open WebUI를 Docker에서 실행할 때는 컨테이너가 접근할 수 있도록 호스트의 Ollama가 0.0.0.0에서 수신해야 한다고 Open WebUI 문서에 나와 있습니다. 그러면 Ollama가 인증 없이 네트워크에서 접근 가능해지므로 방화벽으로 포트를 제한하십시오.',
          '**계정:** 첫 번째 계정이 관리자가 되고 이후 가입은 꺼집니다. 새 사용자는 승인될 때까지 대기 상태입니다.',
        ],
      },
      anythingllm: {
        id: 'anythingllm',
        title: 'AnythingLLM이란?',
        content: [
          '**AnythingLLM은 문서와 대화하는 MIT 라이선스 앱으로, 데스크톱 앱과 Docker 버전이 있습니다.** README는 LanceDB를 기본 벡터 DB로 명시하고 Ollama, LM Studio, LocalAI 등을 로컬 모델 백엔드로 나열합니다.',
        ],
        items: [
          'README에 따르면 다중 사용자 지원, 사용자 지정 역할, 삽입 가능한 채팅 위젯은 Docker 버전의 기능입니다.',
          '업로드한 파일(PDF, TXT, DOCX 등)은 별도의 collector 서비스가 처리하며 답변에는 출처 인용이 표시됩니다.',
        ],
      },
      llamaindex: {
        id: 'llamaindex',
        title: 'LlamaIndex로 RAG를 구축하려면?',
        content: [
          '**LlamaIndex는 Python에서 문서 로딩, 분할, 임베딩, 검색을 처리합니다.** LlamaIndex는 기본적으로 OpenAI 모델을 사용하므로 보여 드린 것처럼 LLM과 임베딩 모델을 로컬 Ollama 모델로 설정하십시오. 아래 import는 현재 패키지에서 확인됩니다. 답변 품질은 측정하지 않았습니다.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="qwen3.5:9b", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'LangChain으로 RAG를 구축하려면?',
        content: [
          '**LangChain은 텍스트 분할기, 임베딩·채팅 모델 연동, 벡터 스토어 커넥터를 제공합니다.** 여기서는 기존 RetrievalQA 체인과 예전 `langchain.vectorstores` import를 쓰지 않고, 독립된 연동 패키지를 사용합니다. import는 현재 패키지에서 확인됩니다. 답변 품질은 측정하지 않았습니다.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull qwen3.5:9b && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="qwen3.5:9b")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: '로컬 RAG에는 어떤 벡터 데이터베이스가 맞을까요?',
        content: [
          '**Chroma**(Apache-2.0)는 Python 프로세스 안에서 실행할 수 있어 소규모 로컬 프로젝트에 적합합니다. **Milvus**에도 파일 기반 로컬 옵션인 Milvus Lite(`pymilvus[milvus-lite]`)가 있으며, **Qdrant**의 Python 클라이언트에는 프로토타입용 로컬 모드가 있습니다.',
          '**Qdrant**(Apache-2.0), **Weaviate**(BSD-3-Clause, wl/ 폴더의 코드는 상용 라이선스 키가 필요합니다), **Milvus**(Apache-2.0)는 보통 직접 호스팅하거나 관리형 서비스로 쓰는 데이터베이스 서버로 실행합니다. 규모 산정은 각 프로젝트 문서를 확인하십시오.',
          '데이터 규모에 맞는 가장 단순한 선택지로 시작하십시오. 서로 다른 모델의 임베딩은 호환되지 않으므로 나중에 바꾸면 다시 인덱싱해야 합니다.',
        ],
      },
      ragVsFinetuning: {
        id: 'rag-vs-finetuning',
        title: 'RAG와 파인튜닝 중 무엇을 쓸까요?',
        content: '다음 기준을 참고하십시오.',
        items: [
          '**RAG를 선택할 때:** 문서가 자주 바뀌거나, 출처 표시가 필요하거나, 모델을 학습시키고 싶지 않을 때.',
          '**파인튜닝을 고려할 때:** 지식이 안정적이고 모델이 특정 문체나 도메인 동작을 따르기를 원할 때. 파인튜닝은 모델 자체를 바꾸고, RAG는 질문 시점에 맥락을 제공합니다.',
          '**둘을 함께 쓰는 것**도 가능합니다. 동작에는 파인튜닝, 최신 사실에는 RAG를 사용합니다.',
        ],
      },
      commonMistakes: {
        id: 'common-mistakes',
        title: '로컬 RAG의 흔한 실수',
        items: [
          '**채팅 UI나 모델 서버를 네트워크에 열어 둔다.** 공유하기 전에 127.0.0.1에 바인딩하거나 인증, HTTPS, 방화벽을 추가하십시오.',
          '**프레임워크 기본값을 그대로 쓴다.** LlamaIndex는 기본적으로 OpenAI 모델을 사용합니다. 로컬 모델을 설정하지 않으면 텍스트가 클라우드 API로 전송됩니다.',
          '**임베딩 모델을 섞어 쓴다.** 한 모델로 임베딩한 청크는 다른 모델로 검색할 수 없습니다. 바꾼 뒤에는 다시 인덱싱하십시오. `nomic-embed-text`는 영어 중심, `bge-m3`는 다국어 옵션입니다.',
          '**청크 크기를 잘못된 단위로 판단한다.** LangChain 텍스트 분할기는 기본적으로 문자 수, LlamaIndex의 SentenceSplitter는 토큰 수로 셉니다. 숫자를 그대로 가져다 쓰기 전에 사용하는 도구의 단위를 확인하십시오. 그런 다음 수백에서 1000 정도로 시작해 문서에 맞게 조정하십시오.',
          '**검색 품질을 평가하지 않는다.** 답을 아는 질문으로 시험하고 가져온 청크가 올바른지 확인하십시오.',
        ],
      },
      faqSection: {
        id: 'faq',
        title: '로컬 RAG에 대한 자주 묻는 질문',
        faqs: [
          {
            q: '가장 쉬운 로컬 RAG 도구는 무엇인가요?',
            a: '검색이 내장된 채팅 앱, 즉 Open WebUI(Docker) 또는 AnythingLLM(데스크톱 앱 또는 Docker)입니다. 문서를 올리고 Ollama로 로컬 모델을 연결한 뒤 질문하십시오.',
          },
          {
            q: '로컬 RAG는 몇 개의 문서까지 처리할 수 있나요?',
            a: '벡터 데이터베이스와 하드웨어에 따라 다릅니다. Chroma는 프로세스에 내장되어 실행되고, Qdrant, Weaviate, Milvus는 더 큰 컬렉션을 위한 서버입니다. 각 프로젝트의 규모 산정 문서를 확인하고 자신의 데이터로 시험하십시오.',
          },
          {
            q: '스캔한 문서나 이미지에서도 RAG가 되나요?',
            a: '텍스트를 추출한 뒤에야 가능합니다. RAGFlow README에 따르면 DeepDoc 구성 요소가 CPU에서 레이아웃 분석, OCR, 표 인식을 수행합니다. 이미지 자체를 이해하려면 멀티모달 모델을 사용하십시오.',
          },
          {
            q: '클라우드 임베딩을 로컬 LLM과 함께 쓸 수 있나요?',
            a: '가능하지만 문서 청크와 질문이 임베딩 제공업체로 전송됩니다. 로컬에서 처리하려면 Ollama 등으로 제공하는 로컬 임베딩 모델을 사용하십시오.',
          },
          {
            q: 'Open WebUI는 오픈소스인가요?',
            a: '아니요, 엄밀한 의미에서는 그렇지 않습니다. 소스 코드는 Open WebUI License로 공개되어 있습니다. 일반 BSD-3를 넘어서는 BSD-3 기반 라이선스이며, 30일간 최종 사용자가 50명을 넘는 배포에서는 예외에 해당하지 않는 한 브랜딩을 유지해야 합니다. 자신의 용도에 대해 LICENSE 파일을 읽어 보십시오.',
          },
          {
            q: '로컬 RAG에는 Open WebUI와 LlamaIndex 중 무엇을 써야 하나요?',
            a: '코드를 쓰지 않고 파일을 올려 질문할 수 있는 채팅 화면이 필요하면 Open WebUI를 쓰십시오. 로딩, 청크 분할, 검색을 Python에서 직접 제어하려면 LlamaIndex를 쓰십시오. 둘은 서로 다른 계층이며, LlamaIndex 파이프라인은 채팅 화면이 아니라 직접 만든 앱 뒤에서 실행할 수도 있습니다.',
          },
          {
            q: 'LlamaIndex와 함께 쓸 수 있는 벡터 데이터베이스는 무엇인가요?',
            a: 'LlamaIndex 저장소에는 Chroma, Qdrant, Weaviate, Milvus 등을 위한 벡터 저장소 연동 패키지가 들어 있습니다. 작은 로컬 프로젝트는 Python 프로세스 안에서 실행할 수 있는 Chroma로 시작하고, 컬렉션이 커지면 Qdrant, Weaviate, Milvus 같은 서버로 옮기십시오. 나중에 바꾸면 다시 색인해야 합니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[로컬 LLM 프런트엔드 비교](/ko/local-llms/best-local-llm-frontends) — Open WebUI 같은 채팅 인터페이스.',
          '[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama) — 로컬 모델과 임베딩 설정.',
          '[Text-Generation-WebUI vs vLLM vs llama.cpp](/ko/local-llms/text-generation-webui-vs-vllm-vs-llamacpp) — RAG용 추론 엔진.',
          '[로컬 LLM의 OpenAI 호환 API](/ko/local-llms/local-llm-openai-compatible-api) — RAG 파이프라인에서 API로 로컬 모델 사용.',
          '[LlamaIndex 리뷰: 코드 우선 RAG 프레임워크](/ko/power-local-llm/llamaindex-rag-framework-review) — 아키텍처, LlamaCloud 가격, 코드 예제.',
          '[Nosia](/ko/power-local-llm/nosia-review) — 내 노트와 문서를 바탕으로 답하고 출처를 보여 주는 오픈소스 어시스턴트. Mac 앱은 AI를 Mac에서 실행하고 Docker 설치로 Linux·Windows·팀도 지원.',
          '[Morphik Core](/ko/power-local-llm/morphik-core-review) — 문서·이미지·영상용 소스 공개 검색 엔진. Ollama의 로컬 모델로 직접 호스팅할 수 있습니다.',
          '[RAG Assistant for Zotero](/ko/power-local-llm/rag-assistant-for-zotero-review) — Zotero 서재의 PDF를 의미와 키워드로 검색해 페이지별 구절을 보여주는 데스크톱 앱. 로컬 모델은 선택 사항.',
          '[AutoRAG](/ko/power-local-llm/autorag-review) — 파일·메일·채팅을 검색하는 Apache-2.0 MCP 에이전트. 설정 후 Ollama나 llama.cpp로 실행.',
          '[Mac용 로컬 RAG 프레임워크 추천](/ko/power-local-llm/best-local-rag-frameworks-for-mac) — Mac용 별도 목록.',
          '[Windows용 로컬 RAG 프레임워크 추천 8선](/ko/power-local-llm/best-local-rag-frameworks-for-windows) — Windows용 별도 목록.',
          '[Linux용 로컬 RAG 프레임워크 추천 8선](/ko/power-local-llm/best-local-rag-frameworks-for-linux) — Linux용 별도 목록.',
          '[로컬 지식·검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared) — 문서 채팅 앱, RAG 프레임워크, 검색 백엔드를 비교하는 가이드.',
          '[내장 RAG 로컬 AI 앱 추천 3선](/ko/power-local-llm/local-ai-app-with-built-in-rag) — 문서 채팅을 내장한 데스크톱 앱: AnythingLLM, LM Studio, Jan 비교.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker 명령, LICENSE 조건, 버전 v0.14.3.',
          'Open WebUI. Quick start documentation. [docs.openwebui.com/getting-started/quick-start](https://docs.openwebui.com/getting-started/quick-start/) — 첫 계정이 관리자가 되는 것, 새 가입이 승인 대기 상태가 되는 것, Docker 사용 시 호스트의 Ollama가 0.0.0.0에서 수신해야 하는 것.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT 라이선스, 기본 LanceDB, 데스크톱·Docker 버전, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, DeepDoc 파싱, 권장 최소 하드웨어, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — 로컬 Ollama 설정, MIT 라이선스, v0.14.26.',
          'LlamaIndex. Vector store integrations. [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/tree/main/llama-index-integrations/vector_stores) — Chroma, Qdrant, Weaviate, Milvus용 벡터 저장소 연동 패키지.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT 라이선스, langchain 1.7.1 릴리스.',
          'LangChain and LlamaIndex. Text splitter source. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain/blob/master/libs/text-splitters/langchain_text_splitters/base.py), [github.com/run-llama/llama_index](https://github.com/run-llama/llama_index/blob/main/llama-index-core/llama_index/core/node_parser/text/sentence.py) — LangChain은 기본적으로 문자 수, LlamaIndex의 SentenceSplitter는 토큰 수로 셉니다.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, 파이프라인과 컴포넌트, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.21.0.',
          'Qdrant. Python client README. [github.com/qdrant/qdrant-client](https://github.com/qdrant/qdrant-client) — 서버를 실행하지 않고 쓰는 로컬 모드.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause, wl/ 폴더는 상용 라이선스 키, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.8.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — 원본 RAG 논문.',
        ],
      },
    },
  },
};
