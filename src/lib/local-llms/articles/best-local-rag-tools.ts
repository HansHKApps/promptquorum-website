// Slug: best-local-rag-tools
// Cluster: local-llms
// Freshness: semi_annual — refreshed 2026-12-11 (10 tools with licences and versions, runnable local code, security notes); next_refresh_due 2027-06-11

import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    next_refresh_due: '2027-06-11',
    last_full_refresh: '2026-12-11',
    designSkin: 'hub',
    theme: 'Tools & Interfaces',
    title: 'Best Local RAG Tools in 2026: Open WebUI, AnythingLLM, LlamaIndex, LangChain and Vector Databases',
    heroImage: '/images/best-local-rag-tools-overview-hero-en.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Best Local RAG Tools 2026: 10 Open-Source Options',
    intro: 'RAG (Retrieval-Augmented Generation) lets a local LLM answer questions about your own documents. This guide compares 10 open-source tools with their licences, current versions and last-update dates: chat apps with built-in RAG (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) and vector databases (Chroma, Qdrant, Weaviate, Milvus). It also gives local-model setup code that follows the current package layout and flags the ports and settings that expose a self-hosted RAG stack to your network.',
    metaDescription: 'Compare 10 open-source local RAG tools: Open WebUI, AnythingLLM, RAGFlow, LlamaIndex, LangChain and vector databases, with licences and setup code.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**For a local RAG setup with the least work, start with a chat app that has built-in document retrieval (Open WebUI or AnythingLLM); use LlamaIndex, LangChain or Haystack when you need custom retrieval logic, and pair them with a vector database such as Chroma or Qdrant. Check each licence before commercial use: Open WebUI\'s licence adds a branding condition for deployments above 50 users.**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**, **Qdrant**, **Weaviate** and **Milvus** are vector databases; Chroma can run embedded in your Python process, the others run as servers.',
          '**Licences differ:** Open WebUI uses a BSD-3-based licence with a branding-preservation condition above 50 end users in 30 days; Weaviate\'s repository is BSD-3-Clause and Weaviate License.',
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
          '**These ten open-source projects cover the three layers of a local RAG stack.** Versions and last-update dates are the newer of the latest GitHub release and the last push, read from the GitHub API on 2026-12-11; all ten were updated within the last 3 months, so no staleness warning applies.',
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
            'Version · last update': 'v0.14.0 · 2026-12-11',
          },
          {
            Tool: '[AnythingLLM](https://anythingllm.com)',
            Type: 'Desktop app / Docker',
            'Best for': 'Document chat, many LLM backends',
            Licence: 'MIT',
            'Version · last update': 'v1.21.0 · 2026-12-11',
          },
          {
            Tool: '[RAGFlow](https://ragflow.io)',
            Type: 'RAG engine (Docker Compose)',
            'Best for': 'Document parsing pipelines',
            Licence: 'Apache-2.0',
            'Version · last update': 'v1.1.0 · 2026-12-11',
          },
          {
            Tool: '[LlamaIndex](https://www.llamaindex.ai)',
            Type: 'Python framework',
            'Best for': 'Custom retrieval pipelines',
            Licence: 'MIT',
            'Version · last update': 'v0.14.26 · 2026-12-08',
          },
          {
            Tool: '[LangChain](https://www.langchain.com)',
            Type: 'Python framework',
            'Best for': 'Chains and agents',
            Licence: 'MIT',
            'Version · last update': '1.6.0 · 2026-12-11',
          },
          {
            Tool: '[Haystack](https://haystack.deepset.ai)',
            Type: 'Python framework',
            'Best for': 'Pipeline-based apps',
            Licence: 'Apache-2.0',
            'Version · last update': 'v3.6.0 · 2026-12-11',
          },
          {
            Tool: '[Chroma](https://www.trychroma.com)',
            Type: 'Vector DB (embedded)',
            'Best for': 'Small local projects',
            Licence: 'Apache-2.0',
            'Version · last update': 'v1.5.9 · 2026-12-04',
          },
          {
            Tool: '[Qdrant](https://qdrant.tech)',
            Type: 'Vector DB (server)',
            'Best for': 'Self-hosted vector search',
            Licence: 'Apache-2.0',
            'Version · last update': 'v1.20.3 · 2026-12-11',
          },
          {
            Tool: '[Weaviate](https://weaviate.io)',
            Type: 'Vector DB (server)',
            'Best for': 'Self-hosted or cloud search',
            Licence: 'BSD-3-Clause / Weaviate License',
            'Version · last update': 'v1.41.3 · 2026-12-11',
          },
          {
            Tool: '[Milvus](https://milvus.io)',
            Type: 'Vector DB (server)',
            'Best for': 'Self-hosted or cloud search',
            Licence: 'Apache-2.0',
            'Version · last update': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: 'Sources: each project\'s repository and LICENSE file (see Sources). Tools are listed by layer, not ranked. AnythingLLM is MIT per its README; Weaviate\'s LICENSE file states the repository is variously licensed under BSD-3-Clause or the Weaviate License.',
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
          '**Network:** on Linux with `--add-host=host.docker.internal:host-gateway`, Ollama may need to listen on 0.0.0.0 for the container to reach it (per the Open WebUI docs). That makes Ollama reachable from your network without authentication, so restrict the port with a firewall. On Docker Desktop this is usually not needed.',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'How Do You Build RAG With LangChain?',
        content: [
          '**LangChain provides splitters, embedding and chat-model integrations and vector-store connectors.** The classic RetrievalQA chain and the old `langchain.vectorstores` imports are not used here; this example uses the standalone integration packages. The imports resolve with the current packages; we have not benchmarked the answers.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Which Vector Database Fits Local RAG?',
        content: [
          '**Chroma** (Apache-2.0) can run inside your Python process, which suits small local projects.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause / Weaviate License) and **Milvus** (Apache-2.0) run as database servers you host yourself or use as a managed service; check each project\'s docs for sizing guidance.',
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
          '**Judging chunk size in the wrong unit.** LangChain\'s splitter counts characters, other tools count tokens; start with a few hundred to about 1,000 and tune on your documents.',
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
            a: 'Its source is public under the Open WebUI License, a BSD-3-based licence with a branding-preservation condition for deployments above 50 end users in 30 days unless an exception applies. Read the LICENSE file for your use case.',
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
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker command, LICENSE terms, version v0.14.0.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT licence, LanceDB default, desktop and Docker versions, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, DeepDoc parsing, suggested minimum hardware, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Local Ollama setup, MIT licence, v0.14.26.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT licence, langchain 1.6.0 release.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines and components, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.20.3.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.7.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Original RAG paper.',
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
    title: 'Mejores herramientas RAG locales en 2026: Open WebUI, AnythingLLM, LlamaIndex, LangChain y bases de datos vectoriales',
    heroImage: '/images/best-local-rag-tools-overview-hero-es.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Mejores herramientas RAG locales 2026: 10 opciones',
    intro: 'RAG (Retrieval-Augmented Generation) permite que un LLM local responda preguntas sobre tus propios documentos. Esta guía compara 10 herramientas de código abierto con sus licencias, versiones actuales y fechas de última actualización: aplicaciones de chat con RAG integrado (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) y bases de datos vectoriales (Chroma, Qdrant, Weaviate, Milvus). Incluye código para modelos locales con la estructura de paquetes actual y señala los puertos y ajustes que exponen una pila RAG autoalojada a tu red.',
    metaDescription: 'Compara 10 herramientas RAG locales de código abierto: Open WebUI, AnythingLLM, RAGFlow, LlamaIndex, LangChain y bases vectoriales, con licencias y código.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Para un RAG local con el menor esfuerzo, empieza con una aplicación de chat con recuperación de documentos integrada (Open WebUI o AnythingLLM); usa LlamaIndex, LangChain o Haystack cuando necesites lógica de recuperación propia, junto con una base vectorial como Chroma o Qdrant. Revisa cada licencia antes de un uso comercial: la licencia de Open WebUI añade una condición de marca para despliegues de más de 50 usuarios.**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**, **Qdrant**, **Weaviate** y **Milvus** son bases de datos vectoriales; Chroma puede ejecutarse incrustada en tu proceso de Python, las demás funcionan como servidores.',
          '**Las licencias difieren:** Open WebUI usa una licencia basada en BSD-3 con una condición de conservación de marca por encima de 50 usuarios finales en 30 días; el repositorio de Weaviate está bajo BSD-3-Clause y la Weaviate License.',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'Pipeline RAG: los documentos se suben, se dividen en fragmentos, se convierten en embeddings y se guardan en una base de datos vectorial; los fragmentos coincidentes se recuperan para generar una respuesta con fuentes.',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'Las 10 herramientas RAG locales comparadas',
        content: [
          '**Estos diez proyectos de código abierto cubren las tres capas de una pila RAG local.** Las versiones y fechas son la más reciente entre la última release de GitHub y el último push, leídas de la API de GitHub el 2026-12-11; los diez se actualizaron en los últimos 3 meses, por lo que no se aplica ninguna advertencia de abandono.',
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
            'Versión · última actualización': 'v0.14.0 · 2026-12-11',
          },
          {
            Herramienta: '[AnythingLLM](https://anythingllm.com)',
            Tipo: 'App de escritorio / Docker',
            'Ideal para': 'Chat con documentos, varios backends LLM',
            Licencia: 'MIT',
            'Versión · última actualización': 'v1.21.0 · 2026-12-11',
          },
          {
            Herramienta: '[RAGFlow](https://ragflow.io)',
            Tipo: 'Motor RAG (Docker Compose)',
            'Ideal para': 'Pipelines de análisis de documentos',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v1.1.0 · 2026-12-11',
          },
          {
            Herramienta: '[LlamaIndex](https://www.llamaindex.ai)',
            Tipo: 'Framework de Python',
            'Ideal para': 'Pipelines de recuperación a medida',
            Licencia: 'MIT',
            'Versión · última actualización': 'v0.14.26 · 2026-12-08',
          },
          {
            Herramienta: '[LangChain](https://www.langchain.com)',
            Tipo: 'Framework de Python',
            'Ideal para': 'Cadenas y agentes',
            Licencia: 'MIT',
            'Versión · última actualización': '1.6.0 · 2026-12-11',
          },
          {
            Herramienta: '[Haystack](https://haystack.deepset.ai)',
            Tipo: 'Framework de Python',
            'Ideal para': 'Apps basadas en pipelines',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v3.6.0 · 2026-12-11',
          },
          {
            Herramienta: '[Chroma](https://www.trychroma.com)',
            Tipo: 'BD vectorial (incrustada)',
            'Ideal para': 'Proyectos locales pequeños',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v1.5.9 · 2026-12-04',
          },
          {
            Herramienta: '[Qdrant](https://qdrant.tech)',
            Tipo: 'BD vectorial (servidor)',
            'Ideal para': 'Búsqueda vectorial autoalojada',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v1.20.3 · 2026-12-11',
          },
          {
            Herramienta: '[Weaviate](https://weaviate.io)',
            Tipo: 'BD vectorial (servidor)',
            'Ideal para': 'Autoalojada o en la nube',
            Licencia: 'BSD-3-Clause / Weaviate License',
            'Versión · última actualización': 'v1.41.3 · 2026-12-11',
          },
          {
            Herramienta: '[Milvus](https://milvus.io)',
            Tipo: 'BD vectorial (servidor)',
            'Ideal para': 'Autoalojada o en la nube',
            Licencia: 'Apache-2.0',
            'Versión · última actualización': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: 'Fuentes: repositorio y archivo LICENSE de cada proyecto (ver Fuentes). Las herramientas se ordenan por capa, no por ranking. AnythingLLM es MIT según su README; el archivo LICENSE de Weaviate indica que el repositorio tiene licencias variadas, BSD-3-Clause o Weaviate License.',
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
          '**Red:** en Linux con `--add-host=host.docker.internal:host-gateway`, puede que Ollama deba escuchar en 0.0.0.0 para que el contenedor lo alcance (según la documentación de Open WebUI). Eso hace que Ollama sea accesible desde tu red sin autenticación, así que restringe el puerto con un cortafuegos. En Docker Desktop normalmente no hace falta.',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: '¿Cómo se construye RAG con LangChain?',
        content: [
          '**LangChain ofrece divisores de texto, integraciones de modelos de embeddings y de chat, y conectores de almacenes vectoriales.** Aquí no se usan la cadena clásica RetrievalQA ni las antiguas importaciones `langchain.vectorstores`; el ejemplo usa los paquetes de integración independientes. Las importaciones funcionan con los paquetes actuales; no hemos medido la calidad de las respuestas.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: '¿Qué base de datos vectorial encaja con RAG local?',
        content: [
          '**Chroma** (Apache-2.0) puede ejecutarse dentro de tu proceso de Python, lo que sirve para proyectos locales pequeños.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause / Weaviate License) y **Milvus** (Apache-2.0) funcionan como servidores de bases de datos que alojas tú o usas como servicio gestionado; consulta la documentación de cada proyecto para dimensionar.',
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
          '**Juzgar el tamaño de fragmento en la unidad equivocada.** El divisor de LangChain cuenta caracteres, otras herramientas cuentan tokens; empieza con unos cientos hasta unos 1000 y ajusta con tus documentos.',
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
            a: 'Su código fuente es público bajo la Open WebUI License, una licencia basada en BSD-3 con una condición de conservación de marca en despliegues de más de 50 usuarios finales en 30 días salvo que se aplique una excepción. Lee el archivo LICENSE para tu caso de uso.',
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
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Comando de Docker, términos de LICENSE, versión v0.14.0.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — Licencia MIT, LanceDB por defecto, versiones de escritorio y Docker, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, análisis con DeepDoc, hardware mínimo sugerido, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Configuración local con Ollama, licencia MIT, v0.14.26.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — Licencia MIT, release langchain 1.6.0.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines y componentes, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.20.3.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.7.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Artículo original de RAG.',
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
    title: 'أفضل أدوات RAG المحلية في 2026: Open WebUI وAnythingLLM وLlamaIndex وLangChain وقواعد البيانات المتجهية',
    heroImage: '/images/best-local-rag-tools-overview-hero-ar.webp',
    dateModified: '2026-12-11',
    seoTitle: 'أدوات RAG المحلية 2026: 10 خيارات مفتوحة المصدر',
    intro: 'تتيح تقنية RAG (التوليد المعزَّز بالاسترجاع) لنموذج لغوي محلي أن يجيب عن أسئلة حول مستنداتك الخاصة. يقارن هذا الدليل 10 أدوات مفتوحة المصدر مع تراخيصها وإصداراتها الحالية وتواريخ آخر تحديث: تطبيقات دردشة بها RAG مدمج (Open WebUI وAnythingLLM وRAGFlow)، وأطر عمل (LlamaIndex وLangChain وHaystack)، وقواعد بيانات متجهية (Chroma وQdrant وWeaviate وMilvus). ويتضمن شيفرة لإعداد النماذج المحلية وفق بنية الحزم الحالية، ويشير إلى المنافذ والإعدادات التي تكشف بيئة RAG المستضافة ذاتيًا لشبكتك.',
    metaDescription: 'قارن 10 أدوات RAG محلية مفتوحة المصدر: Open WebUI وAnythingLLM وRAGFlow وLlamaIndex وLangChain وقواعد البيانات المتجهية مع التراخيص وشيفرة الإعداد.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**للبدء بـ RAG محلي بأقل جهد، ابدأ بتطبيق دردشة يتضمن استرجاع المستندات (Open WebUI أو AnythingLLM)؛ واستخدم LlamaIndex أو LangChain أو Haystack عندما تحتاج منطق استرجاع مخصصًا، مع قاعدة بيانات متجهية مثل Chroma أو Qdrant. راجع كل ترخيص قبل الاستخدام التجاري: يضيف ترخيص Open WebUI شرط الإبقاء على العلامة التجارية في عمليات النشر التي تتجاوز 50 مستخدمًا.**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma** و**Qdrant** و**Weaviate** و**Milvus** قواعد بيانات متجهية؛ يمكن تشغيل Chroma مضمّنًا في عملية Python الخاصة بك، وتعمل الأخريات كخوادم.',
          '**التراخيص مختلفة:** يستخدم Open WebUI ترخيصًا مبنيًا على BSD-3 مع شرط الإبقاء على العلامة التجارية عند تجاوز 50 مستخدمًا نهائيًا خلال 30 يومًا؛ ومستودع Weaviate تحت BSD-3-Clause وWeaviate License.',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'خط RAG: تُرفع المستندات وتُقسَّم إلى مقاطع وتُحوَّل إلى تضمينات وتُخزَّن في قاعدة بيانات متجهية؛ ثم تُسترجع المقاطع المطابقة لتوليد إجابة موثقة بالمصادر.',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'مقارنة أفضل 10 أدوات RAG محلية',
        content: [
          '**تغطي هذه المشاريع العشرة مفتوحة المصدر الطبقات الثلاث لحزمة RAG المحلية.** الإصدارات والتواريخ هي الأحدث بين آخر إصدار على GitHub وآخر دفع، وقد قُرئت من واجهة GitHub البرمجية في 2026-12-11؛ وقد حُدّثت جميعها خلال آخر 3 أشهر، فلا ينطبق تحذير التوقف عن الصيانة.',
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
            'الإصدار · آخر تحديث': 'v0.14.0 · 2026-12-11',
          },
          {
            'الأداة': '[AnythingLLM](https://anythingllm.com)',
            'النوع': 'تطبيق سطح مكتب / Docker',
            'مناسبة لـ': 'دردشة مع المستندات وعدة خلفيات LLM',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': 'v1.21.0 · 2026-12-11',
          },
          {
            'الأداة': '[RAGFlow](https://ragflow.io)',
            'النوع': 'محرك RAG (Docker Compose)',
            'مناسبة لـ': 'خطوط تحليل المستندات',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v1.1.0 · 2026-12-11',
          },
          {
            'الأداة': '[LlamaIndex](https://www.llamaindex.ai)',
            'النوع': 'إطار Python',
            'مناسبة لـ': 'خطوط استرجاع مخصصة',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': 'v0.14.26 · 2026-12-08',
          },
          {
            'الأداة': '[LangChain](https://www.langchain.com)',
            'النوع': 'إطار Python',
            'مناسبة لـ': 'السلاسل والوكلاء',
            'الترخيص': 'MIT',
            'الإصدار · آخر تحديث': '1.6.0 · 2026-12-11',
          },
          {
            'الأداة': '[Haystack](https://haystack.deepset.ai)',
            'النوع': 'إطار Python',
            'مناسبة لـ': 'تطبيقات قائمة على الخطوط',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v3.6.0 · 2026-12-11',
          },
          {
            'الأداة': '[Chroma](https://www.trychroma.com)',
            'النوع': 'قاعدة متجهية (مضمّنة)',
            'مناسبة لـ': 'مشاريع محلية صغيرة',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v1.5.9 · 2026-12-04',
          },
          {
            'الأداة': '[Qdrant](https://qdrant.tech)',
            'النوع': 'قاعدة متجهية (خادم)',
            'مناسبة لـ': 'بحث متجهي مستضاف ذاتيًا',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v1.20.3 · 2026-12-11',
          },
          {
            'الأداة': '[Weaviate](https://weaviate.io)',
            'النوع': 'قاعدة متجهية (خادم)',
            'مناسبة لـ': 'مستضافة ذاتيًا أو سحابية',
            'الترخيص': 'BSD-3-Clause / Weaviate License',
            'الإصدار · آخر تحديث': 'v1.41.3 · 2026-12-11',
          },
          {
            'الأداة': '[Milvus](https://milvus.io)',
            'النوع': 'قاعدة متجهية (خادم)',
            'مناسبة لـ': 'مستضافة ذاتيًا أو سحابية',
            'الترخيص': 'Apache-2.0',
            'الإصدار · آخر تحديث': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: 'المصادر: مستودع كل مشروع وملف LICENSE الخاص به (انظر المصادر). الأدوات مرتبة بحسب الطبقة وليست ترتيبًا للأفضلية. AnythingLLM بترخيص MIT بحسب README؛ ويذكر ملف LICENSE في Weaviate أن المستودع مرخّص بتراخيص متعددة، BSD-3-Clause أو Weaviate License.',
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
          '**الشبكة:** على Linux مع `--add-host=host.docker.internal:host-gateway` قد يحتاج Ollama إلى الاستماع على 0.0.0.0 كي تصل إليه الحاوية (بحسب وثائق Open WebUI). وهذا يجعل Ollama متاحًا من شبكتك دون مصادقة، فقيّد المنفذ بجدار حماية. على Docker Desktop لا يلزم ذلك عادةً.',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'كيف تبني RAG باستخدام LangChain؟',
        content: [
          '**يوفر LangChain مقسّمات النصوص وتكاملات نماذج التضمين والدردشة وموصلات مخازن المتجهات.** لا تُستخدم هنا سلسلة RetrievalQA الكلاسيكية ولا عمليات الاستيراد القديمة `langchain.vectorstores`؛ بل يستخدم المثال حزم التكامل المستقلة. تعمل عمليات الاستيراد مع الحزم الحالية؛ ولم نقِس جودة الإجابات.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'أي قاعدة بيانات متجهية تناسب RAG المحلية؟',
        content: [
          '**Chroma** (Apache-2.0) يمكن تشغيلها داخل عملية Python الخاصة بك، وهذا يناسب المشاريع المحلية الصغيرة.',
          '**Qdrant** (Apache-2.0) و**Weaviate** (BSD-3-Clause / Weaviate License) و**Milvus** (Apache-2.0) تعمل كخوادم قواعد بيانات تستضيفها بنفسك أو تستخدمها كخدمة مُدارة؛ راجع وثائق كل مشروع لتقدير الحجم.',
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
          '**تقدير حجم المقطع بالوحدة الخاطئة.** يعدّ مقسّم LangChain الأحرف، وتعدّ أدوات أخرى الرموز؛ ابدأ من بضع مئات إلى نحو 1000 ثم اضبط بحسب مستنداتك.',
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
            a: 'شيفرته المصدرية عامة بموجب Open WebUI License، وهو ترخيص مبني على BSD-3 مع شرط الإبقاء على العلامة التجارية في عمليات النشر التي تتجاوز 50 مستخدمًا نهائيًا خلال 30 يومًا ما لم ينطبق استثناء. اقرأ ملف LICENSE لحالتك.',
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
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — أمر Docker وشروط LICENSE والإصدار v0.14.0.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — ترخيص MIT وLanceDB افتراضيًا ونسختا سطح المكتب وDocker وv1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0 وتحليل DeepDoc والحد الأدنى المقترح للعتاد وv1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — إعداد Ollama المحلي وترخيص MIT وv0.14.26.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — ترخيص MIT وإصدار langchain 1.6.0.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0 والخطوط والمكوّنات وv3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0 وv1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0 وv1.20.3.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License وv1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0 وv3.0.7.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — الورقة الأصلية حول RAG.',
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
    title: 'Melhores ferramentas de RAG local em 2026: Open WebUI, AnythingLLM, LlamaIndex, LangChain e bancos de dados vetoriais',
    heroImage: '/images/best-local-rag-tools-overview-hero-pt.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Melhores ferramentas de RAG local 2026: 10 opções',
    intro: 'RAG (Retrieval-Augmented Generation) permite que um LLM local responda perguntas sobre os seus próprios documentos. Este guia compara 10 ferramentas de código aberto com licenças, versões atuais e datas da última atualização: apps de chat com RAG integrado (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) e bancos de dados vetoriais (Chroma, Qdrant, Weaviate, Milvus). Traz também código para modelos locais conforme a estrutura atual dos pacotes e aponta as portas e configurações que expõem uma pilha RAG hospedada por você à sua rede.',
    metaDescription: 'Compare 10 ferramentas de RAG local de código aberto: Open WebUI, AnythingLLM, RAGFlow, LlamaIndex, LangChain e bancos vetoriais, com licenças e código.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Para um RAG local com o menor esforço, comece com um app de chat com recuperação de documentos integrada (Open WebUI ou AnythingLLM); use LlamaIndex, LangChain ou Haystack quando precisar de lógica de recuperação própria, junto com um banco vetorial como Chroma ou Qdrant. Confira cada licença antes do uso comercial: a licença do Open WebUI acrescenta uma condição de marca para implantações acima de 50 usuários.**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**, **Qdrant**, **Weaviate** e **Milvus** são bancos vetoriais; o Chroma pode rodar embutido no seu processo Python, os outros rodam como servidores.',
          '**As licenças diferem:** o Open WebUI usa uma licença baseada em BSD-3 com condição de preservação da marca acima de 50 usuários finais em 30 dias; o repositório do Weaviate está sob BSD-3-Clause e Weaviate License.',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'Pipeline de RAG: os documentos são enviados, divididos em trechos, convertidos em embeddings e armazenados em um banco vetorial; os trechos correspondentes são recuperados para gerar uma resposta com fontes.',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'As 10 ferramentas de RAG local comparadas',
        content: [
          '**Estes dez projetos de código aberto cobrem as três camadas de uma pilha de RAG local.** Versões e datas são a mais recente entre a última release do GitHub e o último push, lidas na API do GitHub em 2026-12-11; os dez foram atualizados nos últimos 3 meses, então nenhum aviso de abandono se aplica.',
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
            'Versão · última atualização': 'v0.14.0 · 2026-12-11',
          },
          {
            Ferramenta: '[AnythingLLM](https://anythingllm.com)',
            Tipo: 'App desktop / Docker',
            'Indicada para': 'Chat com documentos, vários backends de LLM',
            'Licença': 'MIT',
            'Versão · última atualização': 'v1.21.0 · 2026-12-11',
          },
          {
            Ferramenta: '[RAGFlow](https://ragflow.io)',
            Tipo: 'Motor de RAG (Docker Compose)',
            'Indicada para': 'Pipelines de análise de documentos',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v1.1.0 · 2026-12-11',
          },
          {
            Ferramenta: '[LlamaIndex](https://www.llamaindex.ai)',
            Tipo: 'Framework Python',
            'Indicada para': 'Pipelines de recuperação sob medida',
            'Licença': 'MIT',
            'Versão · última atualização': 'v0.14.26 · 2026-12-08',
          },
          {
            Ferramenta: '[LangChain](https://www.langchain.com)',
            Tipo: 'Framework Python',
            'Indicada para': 'Cadeias e agentes',
            'Licença': 'MIT',
            'Versão · última atualização': '1.6.0 · 2026-12-11',
          },
          {
            Ferramenta: '[Haystack](https://haystack.deepset.ai)',
            Tipo: 'Framework Python',
            'Indicada para': 'Apps baseados em pipelines',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v3.6.0 · 2026-12-11',
          },
          {
            Ferramenta: '[Chroma](https://www.trychroma.com)',
            Tipo: 'Banco vetorial (embutido)',
            'Indicada para': 'Projetos locais pequenos',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v1.5.9 · 2026-12-04',
          },
          {
            Ferramenta: '[Qdrant](https://qdrant.tech)',
            Tipo: 'Banco vetorial (servidor)',
            'Indicada para': 'Busca vetorial hospedada por você',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v1.20.3 · 2026-12-11',
          },
          {
            Ferramenta: '[Weaviate](https://weaviate.io)',
            Tipo: 'Banco vetorial (servidor)',
            'Indicada para': 'Hospedado por você ou nuvem',
            'Licença': 'BSD-3-Clause / Weaviate License',
            'Versão · última atualização': 'v1.41.3 · 2026-12-11',
          },
          {
            Ferramenta: '[Milvus](https://milvus.io)',
            Tipo: 'Banco vetorial (servidor)',
            'Indicada para': 'Hospedado por você ou nuvem',
            'Licença': 'Apache-2.0',
            'Versão · última atualização': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: 'Fontes: repositório e arquivo LICENSE de cada projeto (veja Fontes). As ferramentas estão listadas por camada, sem ranking. O AnythingLLM é MIT segundo o README; o arquivo LICENSE do Weaviate informa que o repositório tem licenças variadas, BSD-3-Clause ou Weaviate License.',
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
          '**Rede:** no Linux com `--add-host=host.docker.internal:host-gateway`, o Ollama pode precisar escutar em 0.0.0.0 para o contêiner alcançá-lo (segundo a documentação do Open WebUI). Isso torna o Ollama acessível da sua rede sem autenticação, então restrinja a porta com firewall. No Docker Desktop isso normalmente não é necessário.',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'Como construir RAG com o LangChain?',
        content: [
          '**O LangChain oferece divisores de texto, integrações de modelos de embeddings e de chat e conectores de armazenamento vetorial.** A cadeia clássica RetrievalQA e as antigas importações `langchain.vectorstores` não são usadas aqui; o exemplo usa os pacotes de integração independentes. As importações funcionam com os pacotes atuais; não medimos a qualidade das respostas.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Qual banco vetorial combina com RAG local?',
        content: [
          '**Chroma** (Apache-2.0) pode rodar dentro do seu processo Python, o que serve para projetos locais pequenos.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause / Weaviate License) e **Milvus** (Apache-2.0) rodam como servidores de banco de dados que você hospeda ou usa como serviço gerenciado; consulte a documentação de cada projeto para dimensionar.',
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
          '**Avaliar o tamanho do trecho na unidade errada.** O divisor do LangChain conta caracteres, outras ferramentas contam tokens; comece com algumas centenas até cerca de 1000 e ajuste com seus documentos.',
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
            a: 'O código-fonte é público sob a Open WebUI License, uma licença baseada em BSD-3 com condição de preservação da marca em implantações acima de 50 usuários finais em 30 dias, salvo exceção. Leia o arquivo LICENSE para o seu caso de uso.',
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
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Comando Docker, termos da LICENSE, versão v0.14.0.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — Licença MIT, LanceDB como padrão, versões desktop e Docker, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, análise DeepDoc, hardware mínimo sugerido, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Configuração local com Ollama, licença MIT, v0.14.26.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — Licença MIT, release langchain 1.6.0.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines e componentes, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.20.3.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.7.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Artigo original sobre RAG.',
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
    title: 'Die besten lokalen RAG-Tools 2026: Open WebUI, AnythingLLM, LlamaIndex, LangChain und Vektordatenbanken',
    heroImage: '/images/best-local-rag-tools-overview-hero-de.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Beste lokale RAG-Tools 2026: 10 Open-Source-Optionen',
    intro: 'RAG (Retrieval-Augmented Generation) lässt ein lokales LLM Fragen zu Ihren eigenen Dokumenten beantworten. Dieser Leitfaden vergleicht 10 Open-Source-Tools mit Lizenzen, aktuellen Versionen und Datum des letzten Updates: Chat-Apps mit eingebautem RAG (Open WebUI, AnythingLLM, RAGFlow), Frameworks (LlamaIndex, LangChain, Haystack) und Vektordatenbanken (Chroma, Qdrant, Weaviate, Milvus). Dazu gibt es Setup-Code für lokale Modelle nach aktuellem Paketlayout und Hinweise auf Ports und Einstellungen, die einen selbst gehosteten RAG-Stack im Netzwerk erreichbar machen.',
    metaDescription: 'Zehn Open-Source-Tools für lokales RAG im Vergleich: Open WebUI, AnythingLLM, RAGFlow, LlamaIndex, LangChain und Vektordatenbanken mit Lizenzen und Code.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Für ein lokales RAG mit dem geringsten Aufwand beginnen Sie mit einer Chat-App mit eingebauter Dokumentensuche (Open WebUI oder AnythingLLM); LlamaIndex, LangChain oder Haystack nutzen Sie bei individueller Retrieval-Logik, kombiniert mit einer Vektordatenbank wie Chroma oder Qdrant. Prüfen Sie vor kommerzieller Nutzung jede Lizenz: Die Lizenz von Open WebUI enthält ab 50 Nutzern eine Bedingung zum Erhalt des Brandings.**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**, **Qdrant**, **Weaviate** und **Milvus** sind Vektordatenbanken; Chroma kann eingebettet in Ihrem Python-Prozess laufen, die anderen laufen als Server.',
          '**Die Lizenzen unterscheiden sich:** Open WebUI nutzt eine BSD-3-basierte Lizenz mit Branding-Bedingung ab 50 Endnutzern in 30 Tagen; das Weaviate-Repository steht unter BSD-3-Clause und der Weaviate License.',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'RAG-Pipeline: Dokumente werden hochgeladen, in Chunks geteilt, in Embeddings umgewandelt und in einer Vektordatenbank gespeichert; passende Chunks werden abgerufen, um eine Antwort mit Quellen zu erzeugen.',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'Die 10 lokalen RAG-Tools im Vergleich',
        content: [
          '**Diese zehn Open-Source-Projekte decken die drei Schichten eines lokalen RAG-Stacks ab.** Versionen und Update-Daten entsprechen dem jeweils neueren Wert aus letztem GitHub-Release und letztem Push, abgerufen über die GitHub-API am 2026-12-11; alle zehn wurden in den letzten 3 Monaten aktualisiert, daher gilt keine Veraltet-Warnung.',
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
            'Version · letztes Update': 'v0.14.0 · 2026-12-11',
          },
          {
            Tool: '[AnythingLLM](https://anythingllm.com)',
            Typ: 'Desktop-App / Docker',
            'Geeignet für': 'Dokumenten-Chat, viele LLM-Backends',
            Lizenz: 'MIT',
            'Version · letztes Update': 'v1.21.0 · 2026-12-11',
          },
          {
            Tool: '[RAGFlow](https://ragflow.io)',
            Typ: 'RAG-Engine (Docker Compose)',
            'Geeignet für': 'Pipelines zum Dokumentenparsing',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v1.1.0 · 2026-12-11',
          },
          {
            Tool: '[LlamaIndex](https://www.llamaindex.ai)',
            Typ: 'Python-Framework',
            'Geeignet für': 'Eigene Retrieval-Pipelines',
            Lizenz: 'MIT',
            'Version · letztes Update': 'v0.14.26 · 2026-12-08',
          },
          {
            Tool: '[LangChain](https://www.langchain.com)',
            Typ: 'Python-Framework',
            'Geeignet für': 'Ketten und Agenten',
            Lizenz: 'MIT',
            'Version · letztes Update': '1.6.0 · 2026-12-11',
          },
          {
            Tool: '[Haystack](https://haystack.deepset.ai)',
            Typ: 'Python-Framework',
            'Geeignet für': 'Pipeline-basierte Apps',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v3.6.0 · 2026-12-11',
          },
          {
            Tool: '[Chroma](https://www.trychroma.com)',
            Typ: 'Vektor-DB (eingebettet)',
            'Geeignet für': 'Kleine lokale Projekte',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v1.5.9 · 2026-12-04',
          },
          {
            Tool: '[Qdrant](https://qdrant.tech)',
            Typ: 'Vektor-DB (Server)',
            'Geeignet für': 'Selbst gehostete Vektorsuche',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v1.20.3 · 2026-12-11',
          },
          {
            Tool: '[Weaviate](https://weaviate.io)',
            Typ: 'Vektor-DB (Server)',
            'Geeignet für': 'Selbst gehostet oder Cloud',
            Lizenz: 'BSD-3-Clause / Weaviate License',
            'Version · letztes Update': 'v1.41.3 · 2026-12-11',
          },
          {
            Tool: '[Milvus](https://milvus.io)',
            Typ: 'Vektor-DB (Server)',
            'Geeignet für': 'Selbst gehostet oder Cloud',
            Lizenz: 'Apache-2.0',
            'Version · letztes Update': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: 'Quellen: Repository und LICENSE-Datei des jeweiligen Projekts (siehe Quellen). Die Tools sind nach Schicht sortiert, nicht bewertet. AnythingLLM ist laut README MIT; die LICENSE-Datei von Weaviate nennt BSD-3-Clause oder die Weaviate License je nach Teil des Repositorys.',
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
          '**Netzwerk:** Unter Linux mit `--add-host=host.docker.internal:host-gateway` muss Ollama laut Open-WebUI-Dokumentation ggf. auf 0.0.0.0 lauschen. Dann ist es ohne Authentifizierung aus Ihrem Netzwerk erreichbar; beschränken Sie den Port per Firewall. Unter Docker Desktop ist das meist nicht nötig.',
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
          '**LlamaIndex übernimmt in Python das Laden, Zerteilen, Einbetten und Abrufen von Dokumenten.** LlamaIndex nutzt standardmäßig OpenAI-Modelle; setzen Sie LLM und Embedding-Modell wie gezeigt auf lokale Ollama-Modelle. Die Imports unten funktionieren mit den aktuellen Paketen; die Antwortqualität haben wir nicht gemessen.',
        ],
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'Wie baut man RAG mit LangChain?',
        content: [
          '**LangChain bietet Splitter, Integrationen für Embedding- und Chat-Modelle sowie Vektorspeicher-Anbindungen.** Die klassische RetrievalQA-Kette und die alten `langchain.vectorstores`-Imports werden hier nicht verwendet; das Beispiel nutzt die eigenständigen Integrationspakete. Die Imports funktionieren mit den aktuellen Paketen; die Antwortqualität haben wir nicht gemessen.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Welche Vektordatenbank passt zu lokalem RAG?',
        content: [
          '**Chroma** (Apache-2.0) kann in Ihrem Python-Prozess laufen und eignet sich für kleine lokale Projekte.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause / Weaviate License) und **Milvus** (Apache-2.0) laufen als Datenbankserver, die Sie selbst hosten oder als Managed Service nutzen; Hinweise zur Dimensionierung finden Sie in der Dokumentation des jeweiligen Projekts.',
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
          '**Die Chunk-Größe in der falschen Einheit beurteilen.** Der Splitter von LangChain zählt Zeichen, andere Tools zählen Token; beginnen Sie mit einigen hundert bis etwa 1.000 und passen Sie an Ihre Dokumente an.',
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
            a: 'Der Quellcode ist öffentlich unter der Open WebUI License, einer BSD-3-basierten Lizenz mit Bedingung zum Erhalt des Brandings bei Deployments mit mehr als 50 Endnutzern in 30 Tagen, sofern keine Ausnahme greift. Lesen Sie die LICENSE-Datei für Ihren Anwendungsfall.',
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
          '[LlamaIndex im Test: Code-First-RAG-Framework](/de/power-local-llm/llamaindex-rag-framework-review) — Architektur, LlamaCloud-Preise und Codebeispiel.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker-Befehl, LICENSE-Bedingungen, Version v0.14.0.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT-Lizenz, LanceDB als Standard, Desktop- und Docker-Version, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, DeepDoc-Parsing, empfohlene Mindest-Hardware, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Lokales Ollama-Setup, MIT-Lizenz, v0.14.26.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT-Lizenz, Release langchain 1.6.0.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, Pipelines und Komponenten, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.20.3.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.7.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Ursprüngliche RAG-Veröffentlichung.',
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
    title: 'Meilleurs outils RAG locaux en 2026 : Open WebUI, AnythingLLM, LlamaIndex, LangChain et bases vectorielles',
    heroImage: '/images/best-local-rag-tools-overview-hero-fr.webp',
    dateModified: '2026-12-11',
    seoTitle: 'Meilleurs outils RAG locaux 2026 : 10 options open source',
    intro: 'Le RAG (Retrieval-Augmented Generation) permet à un LLM local de répondre à des questions sur vos propres documents. Ce guide compare 10 outils open source avec leurs licences, versions actuelles et dates de dernière mise à jour : applications de chat avec RAG intégré (Open WebUI, AnythingLLM, RAGFlow), frameworks (LlamaIndex, LangChain, Haystack) et bases de données vectorielles (Chroma, Qdrant, Weaviate, Milvus). Il fournit du code pour modèles locaux selon la structure de paquets actuelle et signale les ports et réglages qui exposent une pile RAG auto-hébergée à votre réseau.',
    metaDescription: 'Comparez 10 outils RAG locaux open source : Open WebUI, AnythingLLM, RAGFlow, LlamaIndex, LangChain et bases vectorielles, avec licences et code.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**Pour un RAG local avec le moins d\'effort, commencez par une application de chat dotée d\'une recherche documentaire intégrée (Open WebUI ou AnythingLLM) ; utilisez LlamaIndex, LangChain ou Haystack pour une logique de récupération sur mesure, associés à une base vectorielle comme Chroma ou Qdrant. Vérifiez chaque licence avant un usage commercial : celle d\'Open WebUI ajoute une condition de marque au-delà de 50 utilisateurs.**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**, **Qdrant**, **Weaviate** et **Milvus** sont des bases vectorielles ; Chroma peut s\'exécuter intégrée à votre processus Python, les autres fonctionnent comme serveurs.',
          '**Les licences diffèrent :** Open WebUI utilise une licence dérivée de BSD-3 avec une condition de conservation de la marque au-delà de 50 utilisateurs finaux sur 30 jours ; le dépôt de Weaviate est sous BSD-3-Clause et Weaviate License.',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'Pipeline RAG : les documents sont importés, découpés en fragments, convertis en embeddings et stockés dans une base vectorielle ; les fragments correspondants sont récupérés pour générer une réponse sourcée.',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'Les 10 outils RAG locaux comparés',
        content: [
          '**Ces dix projets open source couvrent les trois couches d\'une pile RAG locale.** Les versions et dates correspondent à la plus récente entre la dernière release GitHub et le dernier push, lues via l\'API GitHub le 2026-12-11 ; les dix ont été mis à jour au cours des 3 derniers mois, aucun avertissement d\'abandon ne s\'applique donc.',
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
            'Version · dernière mise à jour': 'v0.14.0 · 2026-12-11',
          },
          {
            Outil: '[AnythingLLM](https://anythingllm.com)',
            Type: 'Application de bureau / Docker',
            'Adapté à': 'Chat documentaire, nombreux backends LLM',
            Licence: 'MIT',
            'Version · dernière mise à jour': 'v1.21.0 · 2026-12-11',
          },
          {
            Outil: '[RAGFlow](https://ragflow.io)',
            Type: 'Moteur RAG (Docker Compose)',
            'Adapté à': 'Pipelines d\'analyse de documents',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v1.1.0 · 2026-12-11',
          },
          {
            Outil: '[LlamaIndex](https://www.llamaindex.ai)',
            Type: 'Framework Python',
            'Adapté à': 'Pipelines de récupération sur mesure',
            Licence: 'MIT',
            'Version · dernière mise à jour': 'v0.14.26 · 2026-12-08',
          },
          {
            Outil: '[LangChain](https://www.langchain.com)',
            Type: 'Framework Python',
            'Adapté à': 'Chaînes et agents',
            Licence: 'MIT',
            'Version · dernière mise à jour': '1.6.0 · 2026-12-11',
          },
          {
            Outil: '[Haystack](https://haystack.deepset.ai)',
            Type: 'Framework Python',
            'Adapté à': 'Applications par pipelines',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v3.6.0 · 2026-12-11',
          },
          {
            Outil: '[Chroma](https://www.trychroma.com)',
            Type: 'Base vectorielle (intégrée)',
            'Adapté à': 'Petits projets locaux',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v1.5.9 · 2026-12-04',
          },
          {
            Outil: '[Qdrant](https://qdrant.tech)',
            Type: 'Base vectorielle (serveur)',
            'Adapté à': 'Recherche vectorielle auto-hébergée',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v1.20.3 · 2026-12-11',
          },
          {
            Outil: '[Weaviate](https://weaviate.io)',
            Type: 'Base vectorielle (serveur)',
            'Adapté à': 'Auto-hébergée ou cloud',
            Licence: 'BSD-3-Clause / Weaviate License',
            'Version · dernière mise à jour': 'v1.41.3 · 2026-12-11',
          },
          {
            Outil: '[Milvus](https://milvus.io)',
            Type: 'Base vectorielle (serveur)',
            'Adapté à': 'Auto-hébergée ou cloud',
            Licence: 'Apache-2.0',
            'Version · dernière mise à jour': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: 'Sources : dépôt et fichier LICENSE de chaque projet (voir Sources). Les outils sont classés par couche, sans palmarès. AnythingLLM est sous MIT selon son README ; le fichier LICENSE de Weaviate indique que le dépôt est sous licences variées, BSD-3-Clause ou Weaviate License.',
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
          '**Réseau :** sous Linux avec `--add-host=host.docker.internal:host-gateway`, Ollama peut devoir écouter sur 0.0.0.0 pour que le conteneur l\'atteigne (selon la documentation d\'Open WebUI). Ollama devient alors accessible depuis votre réseau sans authentification : restreignez le port avec un pare-feu. Sous Docker Desktop, ce n\'est généralement pas nécessaire.',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'Comment construire du RAG avec LangChain ?',
        content: [
          '**LangChain fournit des découpeurs de texte, des intégrations de modèles d\'embeddings et de chat, et des connecteurs de stockage vectoriel.** La chaîne classique RetrievalQA et les anciens imports `langchain.vectorstores` ne sont pas utilisés ici ; l\'exemple recourt aux paquets d\'intégration autonomes. Les imports fonctionnent avec les paquets actuels ; nous n\'avons pas mesuré la qualité des réponses.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'Quelle base vectorielle pour un RAG local ?',
        content: [
          '**Chroma** (Apache-2.0) peut s\'exécuter dans votre processus Python, ce qui convient aux petits projets locaux.',
          '**Qdrant** (Apache-2.0), **Weaviate** (BSD-3-Clause / Weaviate License) et **Milvus** (Apache-2.0) fonctionnent comme serveurs de bases de données que vous hébergez ou utilisez en service géré ; consultez la documentation de chaque projet pour le dimensionnement.',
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
          '**Juger la taille des fragments dans la mauvaise unité.** Le découpeur de LangChain compte des caractères, d\'autres outils des jetons ; commencez entre quelques centaines et environ 1000 et ajustez sur vos documents.',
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
            a: 'Son code source est public sous l\'Open WebUI License, une licence dérivée de BSD-3 avec une condition de conservation de la marque pour les déploiements de plus de 50 utilisateurs finaux sur 30 jours, sauf exception. Lisez le fichier LICENSE pour votre cas d\'usage.',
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
          '[Test de LlamaIndex : framework RAG orienté code](/fr/power-local-llm/llamaindex-rag-framework-review) — architecture, tarifs LlamaCloud et exemple de code.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Commande Docker, conditions de la LICENSE, version v0.14.0.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — Licence MIT, LanceDB par défaut, versions bureau et Docker, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, analyse DeepDoc, matériel minimal suggéré, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — Configuration locale avec Ollama, licence MIT, v0.14.26.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — Licence MIT, release langchain 1.6.0.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, pipelines et composants, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.20.3.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.7.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — Article original sur le RAG.',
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
    title: '2026年版ローカルRAGツール比較：Open WebUI、AnythingLLM、LlamaIndex、LangChain、ベクトルDB',
    heroImage: '/images/best-local-rag-tools-overview-hero-ja.webp',
    dateModified: '2026-12-11',
    seoTitle: 'ローカルRAGツール比較2026：OSS 10選',
    intro: 'RAG（Retrieval-Augmented Generation）を使うと、ローカルLLMが自分のドキュメントについての質問に答えられます。このガイドでは、オープンソースの10ツールをライセンス、現行バージョン、最終更新日とともに比較します。RAG内蔵のチャットアプリ（Open WebUI、AnythingLLM、RAGFlow）、フレームワーク（LlamaIndex、LangChain、Haystack）、ベクトルデータベース（Chroma、Qdrant、Weaviate、Milvus）が対象です。現在のパッケージ構成に沿ったローカルモデル用のコードと、セルフホストしたRAG環境がネットワークに公開されてしまうポートや設定の注意点も示します。',
    metaDescription: 'オープンソースのローカルRAGツール10種を比較：Open WebUI、AnythingLLM、RAGFlow、LlamaIndex、LangChain、ベクトルDB。ライセンスとセットアップコード付き。',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**最小の手間でローカルRAGを始めるなら、文書検索を内蔵したチャットアプリ（Open WebUIまたはAnythingLLM）から始めてください。独自の検索ロジックが必要な場合はLlamaIndex、LangChain、Haystackを使い、ChromaやQdrantなどのベクトルDBと組み合わせます。商用利用の前に各ライセンスを確認してください。Open WebUIのライセンスには、ユーザー数が50人を超える展開でブランド表示を維持する条件があります。**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**、**Qdrant**、**Weaviate**、**Milvus**はベクトルデータベースです。ChromaはPythonプロセスに組み込んで動かせ、他はサーバーとして動作します。',
          '**ライセンスは異なります。** Open WebUIはBSD-3ベースで、30日間のエンドユーザーが50人を超える場合にブランド表示の維持を条件とするライセンスです。WeaviateのリポジトリはBSD-3-ClauseとWeaviate Licenseです。',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'RAGパイプライン：ドキュメントをアップロードし、チャンクに分割して埋め込みに変換し、ベクトルデータベースに保存します。一致したチャンクを取り出して、出典付きの回答を生成します。',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: 'ローカルRAGツール10選の比較',
        content: [
          '**この10のオープンソースプロジェクトで、ローカルRAG環境の3つの層をカバーできます。** バージョンと日付は、GitHubの最新リリースと最終プッシュのうち新しいほうを、2026-12-11にGitHub APIから取得したものです。10件とも直近3か月以内に更新されているため、更新停止の警告は該当しません。',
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
            'バージョン・最終更新': 'v0.14.0 · 2026-12-11',
          },
          {
            'ツール': '[AnythingLLM](https://anythingllm.com)',
            '種類': 'デスクトップアプリ / Docker',
            '向いている用途': '文書チャット、多数のLLM対応',
            'ライセンス': 'MIT',
            'バージョン・最終更新': 'v1.21.0 · 2026-12-11',
          },
          {
            'ツール': '[RAGFlow](https://ragflow.io)',
            '種類': 'RAGエンジン（Docker Compose）',
            '向いている用途': '文書解析パイプライン',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v1.1.0 · 2026-12-11',
          },
          {
            'ツール': '[LlamaIndex](https://www.llamaindex.ai)',
            '種類': 'Pythonフレームワーク',
            '向いている用途': '独自の検索パイプライン',
            'ライセンス': 'MIT',
            'バージョン・最終更新': 'v0.14.26 · 2026-12-08',
          },
          {
            'ツール': '[LangChain](https://www.langchain.com)',
            '種類': 'Pythonフレームワーク',
            '向いている用途': 'チェーンとエージェント',
            'ライセンス': 'MIT',
            'バージョン・最終更新': '1.6.0 · 2026-12-11',
          },
          {
            'ツール': '[Haystack](https://haystack.deepset.ai)',
            '種類': 'Pythonフレームワーク',
            '向いている用途': 'パイプライン型アプリ',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v3.6.0 · 2026-12-11',
          },
          {
            'ツール': '[Chroma](https://www.trychroma.com)',
            '種類': 'ベクトルDB（組み込み型）',
            '向いている用途': '小規模なローカル用途',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v1.5.9 · 2026-12-04',
          },
          {
            'ツール': '[Qdrant](https://qdrant.tech)',
            '種類': 'ベクトルDB（サーバー型）',
            '向いている用途': 'セルフホストのベクトル検索',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v1.20.3 · 2026-12-11',
          },
          {
            'ツール': '[Weaviate](https://weaviate.io)',
            '種類': 'ベクトルDB（サーバー型）',
            '向いている用途': 'セルフホストまたはクラウド',
            'ライセンス': 'BSD-3-Clause / Weaviate License',
            'バージョン・最終更新': 'v1.41.3 · 2026-12-11',
          },
          {
            'ツール': '[Milvus](https://milvus.io)',
            '種類': 'ベクトルDB（サーバー型）',
            '向いている用途': 'セルフホストまたはクラウド',
            'ライセンス': 'Apache-2.0',
            'バージョン・最終更新': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: '出典：各プロジェクトのリポジトリとLICENSEファイル（出典欄を参照）。ツールは層ごとに並べており、順位付けではありません。AnythingLLMはREADMEによればMITです。WeaviateのLICENSEファイルには、リポジトリがBSD-3-ClauseまたはWeaviate Licenseなど複数のライセンスで提供されていると記載されています。',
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
          '**ネットワーク：** `--add-host=host.docker.internal:host-gateway`を使うLinuxでは、コンテナから到達できるようにOllamaを0.0.0.0で待ち受けさせる必要がある場合があります（Open WebUIのドキュメントによる）。その場合Ollamaは認証なしでネットワークから到達可能になるため、ファイアウォールでポートを制限してください。Docker Desktopでは通常不要です。',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'LangChainでRAGを構築するには',
        content: [
          '**LangChainは、テキスト分割、埋め込み・チャットモデルの連携、ベクトルストアのコネクタを提供します。** ここでは従来のRetrievalQAチェーンや旧来の`langchain.vectorstores`のインポートは使わず、独立した連携パッケージを使います。インポートは現行パッケージで解決できます。回答の品質は測定していません。',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: 'ローカルRAGに合うベクトルデータベースは',
        content: [
          '**Chroma**（Apache-2.0）はPythonプロセス内で動かせるため、小規模なローカル用途に向きます。',
          '**Qdrant**（Apache-2.0）、**Weaviate**（BSD-3-Clause / Weaviate License）、**Milvus**（Apache-2.0）は、自分でホストするか、マネージドサービスとして使うデータベースサーバーです。規模の目安は各プロジェクトのドキュメントを確認してください。',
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
          '**チャンクサイズを誤った単位で判断する。** LangChainの分割は文字数、他のツールはトークン数で数えます。数百から約1000程度で始め、自分のドキュメントで調整してください。',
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
            a: 'ソースコードはOpen WebUI Licenseのもとで公開されています。これはBSD-3ベースのライセンスで、30日間のエンドユーザーが50人を超える展開では、例外に当たらない限りブランド表示の維持が条件です。ご自身の用途についてLICENSEファイルを確認してください。',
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
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Dockerコマンド、LICENSEの条件、バージョンv0.14.0。',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MITライセンス、LanceDBがデフォルト、デスクトップ版とDocker版、v1.21.0。',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0、DeepDoc解析、推奨最小ハードウェア、v1.1.0。',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — ローカルのOllama設定、MITライセンス、v0.14.26。',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MITライセンス、langchain 1.6.0のリリース。',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0、パイプラインとコンポーネント、v3.6.0。',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0、v1.5.9。',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0、v1.20.3。',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License、v1.41.3。',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0、v3.0.7。',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — RAGの原論文。',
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
    title: '2026年本地RAG工具对比：Open WebUI、AnythingLLM、LlamaIndex、LangChain与向量数据库',
    heroImage: '/images/best-local-rag-tools-overview-hero-zh.webp',
    dateModified: '2026-12-11',
    seoTitle: '本地RAG工具对比2026：10个开源方案与许可证',
    intro: 'RAG（检索增强生成）让本地大模型能够回答关于你自己文档的问题。本指南对比10个开源工具，并列出许可证、当前版本和最近更新日期：内置RAG的聊天应用（Open WebUI、AnythingLLM、RAGFlow）、开发框架（LlamaIndex、LangChain、Haystack）以及向量数据库（Chroma、Qdrant、Weaviate、Milvus）。文中还提供符合当前软件包结构的本地模型代码，并指出会让自托管RAG环境暴露到网络中的端口和设置。',
    metaDescription: '对比10个开源本地RAG工具：Open WebUI、AnythingLLM、RAGFlow、LlamaIndex、LangChain与向量数据库，含许可证与部署代码。',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**想用最少的工作量搭建本地RAG，可先选内置文档检索的聊天应用（Open WebUI或AnythingLLM）；需要自定义检索逻辑时使用LlamaIndex、LangChain或Haystack，并搭配Chroma或Qdrant等向量数据库。商用前请核对各自许可证：Open WebUI的许可证对超过50名用户的部署附加了保留品牌标识的条件。**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**、**Qdrant**、**Weaviate**和**Milvus**是向量数据库；Chroma可嵌入你的Python进程运行，其余以服务器方式运行。',
          '**许可证各不相同：** Open WebUI使用基于BSD-3的许可证，30天内终端用户超过50人时需保留品牌标识；Weaviate的仓库采用BSD-3-Clause与Weaviate License。',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'RAG流程：上传文档，切分为片段，转换为嵌入向量并存入向量数据库；检索到匹配的片段后生成带来源的回答。',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: '10个本地RAG工具对比',
        content: [
          '**这十个开源项目覆盖了本地RAG技术栈的三个层次。** 版本和日期取GitHub最新发布与最近一次推送中较新的一个，于2026-12-11从GitHub API读取；十个项目均在最近3个月内有更新，因此不适用停止维护警告。',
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
            '版本 · 最近更新': 'v0.14.0 · 2026-12-11',
          },
          {
            '工具': '[AnythingLLM](https://anythingllm.com)',
            '类型': '桌面应用 / Docker',
            '适用场景': '文档聊天，支持多种LLM后端',
            '许可证': 'MIT',
            '版本 · 最近更新': 'v1.21.0 · 2026-12-11',
          },
          {
            '工具': '[RAGFlow](https://ragflow.io)',
            '类型': 'RAG引擎（Docker Compose）',
            '适用场景': '文档解析流水线',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v1.1.0 · 2026-12-11',
          },
          {
            '工具': '[LlamaIndex](https://www.llamaindex.ai)',
            '类型': 'Python框架',
            '适用场景': '自定义检索流水线',
            '许可证': 'MIT',
            '版本 · 最近更新': 'v0.14.26 · 2026-12-08',
          },
          {
            '工具': '[LangChain](https://www.langchain.com)',
            '类型': 'Python框架',
            '适用场景': '链与智能体',
            '许可证': 'MIT',
            '版本 · 最近更新': '1.6.0 · 2026-12-11',
          },
          {
            '工具': '[Haystack](https://haystack.deepset.ai)',
            '类型': 'Python框架',
            '适用场景': '基于流水线的应用',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v3.6.0 · 2026-12-11',
          },
          {
            '工具': '[Chroma](https://www.trychroma.com)',
            '类型': '向量数据库（嵌入式）',
            '适用场景': '小型本地项目',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v1.5.9 · 2026-12-04',
          },
          {
            '工具': '[Qdrant](https://qdrant.tech)',
            '类型': '向量数据库（服务器）',
            '适用场景': '自托管向量检索',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v1.20.3 · 2026-12-11',
          },
          {
            '工具': '[Weaviate](https://weaviate.io)',
            '类型': '向量数据库（服务器）',
            '适用场景': '自托管或云端',
            '许可证': 'BSD-3-Clause / Weaviate License',
            '版本 · 最近更新': 'v1.41.3 · 2026-12-11',
          },
          {
            '工具': '[Milvus](https://milvus.io)',
            '类型': '向量数据库（服务器）',
            '适用场景': '自托管或云端',
            '许可证': 'Apache-2.0',
            '版本 · 最近更新': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: '来源：各项目的仓库与LICENSE文件（见来源）。工具按层次列出，并非排名。AnythingLLM据其README为MIT；Weaviate的LICENSE文件说明仓库分别采用BSD-3-Clause或Weaviate License等多种许可。',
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
          '**网络：** 在使用`--add-host=host.docker.internal:host-gateway`的Linux上，Ollama可能需要监听0.0.0.0，容器才能访问它（依据Open WebUI文档）。这会让Ollama无需认证即可从你的网络访问，因此请用防火墙限制该端口。在Docker Desktop上通常不需要。',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: '如何用LangChain构建RAG？',
        content: [
          '**LangChain提供文本切分器、嵌入与聊天模型集成以及向量库连接器。** 这里不使用经典的RetrievalQA链和旧的`langchain.vectorstores`导入，示例使用独立的集成包。导入在当前软件包中可以解析；我们没有评测回答质量。',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: '哪种向量数据库适合本地RAG？',
        content: [
          '**Chroma**（Apache-2.0）可以运行在你的Python进程内，适合小型本地项目。',
          '**Qdrant**（Apache-2.0）、**Weaviate**（BSD-3-Clause / Weaviate License）和**Milvus**（Apache-2.0）以数据库服务器方式运行，可自行托管或使用托管服务；容量规划请查阅各项目文档。',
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
          '**用错单位判断片段大小。** LangChain的切分器按字符计数，其他工具按token计数；可从几百到约1000起步，再根据自己的文档调整。',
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
            a: '其源代码在Open WebUI License下公开，这是一份基于BSD-3的许可证，30天内终端用户超过50人的部署需保留品牌标识，除非适用例外。请根据你的用途阅读LICENSE文件。',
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
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker命令、LICENSE条款、版本v0.14.0。',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT许可证、默认LanceDB、桌面版与Docker版、v1.21.0。',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0、DeepDoc解析、建议最低硬件、v1.1.0。',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — 本地Ollama配置、MIT许可证、v0.14.26。',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT许可证、langchain 1.6.0发布。',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0、流水线与组件、v3.6.0。',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0、v1.5.9。',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0、v1.20.3。',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License、v1.41.3。',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0、v3.0.7。',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — RAG原始论文。',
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
    title: '2026년 로컬 RAG 도구 비교: Open WebUI, AnythingLLM, LlamaIndex, LangChain, 벡터 DB',
    heroImage: '/images/best-local-rag-tools-overview-hero-ko.webp',
    dateModified: '2026-12-11',
    seoTitle: '로컬 RAG 도구 비교 2026: 오픈소스 10선 정리',
    intro: 'RAG(검색 증강 생성)를 사용하면 로컬 LLM이 사용자의 문서에 대한 질문에 답할 수 있습니다. 이 가이드는 오픈소스 도구 10가지를 라이선스, 현재 버전, 마지막 업데이트 날짜와 함께 비교합니다. RAG가 내장된 채팅 앱(Open WebUI, AnythingLLM, RAGFlow), 프레임워크(LlamaIndex, LangChain, Haystack), 벡터 데이터베이스(Chroma, Qdrant, Weaviate, Milvus)를 다룹니다. 현재 패키지 구조에 맞춘 로컬 모델용 코드와, 셀프 호스팅한 RAG 환경을 네트워크에 노출시키는 포트와 설정도 안내합니다.',
    metaDescription: '오픈소스 로컬 RAG 도구 10종 비교: Open WebUI, AnythingLLM, RAGFlow, LlamaIndex, LangChain, 벡터 DB. 라이선스와 설정 코드 포함.',
    publishDate: '2026-04-04',
    leadAnswerBlock: '**가장 적은 작업으로 로컬 RAG를 시작하려면 문서 검색이 내장된 채팅 앱(Open WebUI 또는 AnythingLLM)으로 시작하십시오. 맞춤형 검색 로직이 필요하면 LlamaIndex, LangChain, Haystack을 쓰고 Chroma나 Qdrant 같은 벡터 DB와 함께 사용합니다. 상업적으로 사용하기 전에 각 라이선스를 확인하십시오. Open WebUI 라이선스에는 사용자 50명을 넘는 배포에서 브랜딩을 유지해야 한다는 조건이 있습니다.**',
    audience: 'Beginners running their first local LLM on consumer hardware',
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
          '**Chroma**, **Qdrant**, **Weaviate**, **Milvus**는 벡터 데이터베이스입니다. Chroma는 Python 프로세스 안에 내장해 실행할 수 있고 나머지는 서버로 실행됩니다.',
          '**라이선스는 서로 다릅니다.** Open WebUI는 BSD-3 기반 라이선스이며 30일간 최종 사용자가 50명을 넘으면 브랜딩 유지 조건이 붙습니다. Weaviate 저장소는 BSD-3-Clause와 Weaviate License입니다.',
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
        image: '/images/best-local-rag-tools-pipeline-flow-en.svg',
        imageCaption: 'RAG 파이프라인: 문서를 업로드하고 청크로 나눠 임베딩으로 변환한 뒤 벡터 데이터베이스에 저장하고, 일치하는 청크를 찾아 출처가 있는 답변을 생성합니다.',
      },
      top8Tools: {
        id: 'top-rag-tools',
        title: '로컬 RAG 도구 10선 비교',
        content: [
          '**이 열 가지 오픈소스 프로젝트는 로컬 RAG 스택의 세 계층을 모두 다룹니다.** 버전과 날짜는 GitHub 최신 릴리스와 마지막 푸시 중 더 최근 것으로, 2026-12-11에 GitHub API에서 읽었습니다. 열 개 모두 최근 3개월 안에 업데이트되어 업데이트 중단 경고는 해당되지 않습니다.',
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
            '버전 · 마지막 업데이트': 'v0.14.0 · 2026-12-11',
          },
          {
            '도구': '[AnythingLLM](https://anythingllm.com)',
            '유형': '데스크톱 앱 / Docker',
            '적합한 용도': '문서 채팅, 다양한 LLM 백엔드',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': 'v1.21.0 · 2026-12-11',
          },
          {
            '도구': '[RAGFlow](https://ragflow.io)',
            '유형': 'RAG 엔진(Docker Compose)',
            '적합한 용도': '문서 파싱 파이프라인',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v1.1.0 · 2026-12-11',
          },
          {
            '도구': '[LlamaIndex](https://www.llamaindex.ai)',
            '유형': 'Python 프레임워크',
            '적합한 용도': '맞춤형 검색 파이프라인',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': 'v0.14.26 · 2026-12-08',
          },
          {
            '도구': '[LangChain](https://www.langchain.com)',
            '유형': 'Python 프레임워크',
            '적합한 용도': '체인과 에이전트',
            '라이선스': 'MIT',
            '버전 · 마지막 업데이트': '1.6.0 · 2026-12-11',
          },
          {
            '도구': '[Haystack](https://haystack.deepset.ai)',
            '유형': 'Python 프레임워크',
            '적합한 용도': '파이프라인 기반 앱',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v3.6.0 · 2026-12-11',
          },
          {
            '도구': '[Chroma](https://www.trychroma.com)',
            '유형': '벡터 DB(내장형)',
            '적합한 용도': '소규모 로컬 프로젝트',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v1.5.9 · 2026-12-04',
          },
          {
            '도구': '[Qdrant](https://qdrant.tech)',
            '유형': '벡터 DB(서버)',
            '적합한 용도': '셀프 호스팅 벡터 검색',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v1.20.3 · 2026-12-11',
          },
          {
            '도구': '[Weaviate](https://weaviate.io)',
            '유형': '벡터 DB(서버)',
            '적합한 용도': '셀프 호스팅 또는 클라우드',
            '라이선스': 'BSD-3-Clause / Weaviate License',
            '버전 · 마지막 업데이트': 'v1.41.3 · 2026-12-11',
          },
          {
            '도구': '[Milvus](https://milvus.io)',
            '유형': '벡터 DB(서버)',
            '적합한 용도': '셀프 호스팅 또는 클라우드',
            '라이선스': 'Apache-2.0',
            '버전 · 마지막 업데이트': 'v3.0.7 · 2026-12-11',
          },
        ],
        note: '출처: 각 프로젝트의 저장소와 LICENSE 파일(출처 항목 참조). 도구는 계층별로 나열한 것이며 순위가 아닙니다. AnythingLLM은 README 기준 MIT입니다. Weaviate의 LICENSE 파일은 저장소가 BSD-3-Clause 또는 Weaviate License 등 여러 라이선스로 제공된다고 밝힙니다.',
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
          '**네트워크:** `--add-host=host.docker.internal:host-gateway`를 사용하는 Linux에서는 컨테이너가 접근할 수 있도록 Ollama가 0.0.0.0에서 수신해야 할 수 있습니다(Open WebUI 문서 기준). 그러면 Ollama가 인증 없이 네트워크에서 접근 가능해지므로 방화벽으로 포트를 제한하십시오. Docker Desktop에서는 보통 필요하지 않습니다.',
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
        codeBlock: '# pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom llama_index.core import SimpleDirectoryReader, VectorStoreIndex, Settings\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.embeddings.ollama import OllamaEmbedding\n\n# Without these two lines LlamaIndex defaults to OpenAI models and asks for an API key\nSettings.llm = Ollama(model="llama3.1", request_timeout=360.0)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\n\ndocuments = SimpleDirectoryReader("./documents").load_data()\nindex = VectorStoreIndex.from_documents(documents)\nprint(index.as_query_engine().query("What does the document say about X?"))',
        codeLanguage: 'python',
      },
      langchain: {
        id: 'langchain',
        title: 'LangChain으로 RAG를 구축하려면?',
        content: [
          '**LangChain은 텍스트 분할기, 임베딩·채팅 모델 연동, 벡터 스토어 커넥터를 제공합니다.** 여기서는 기존 RetrievalQA 체인과 예전 `langchain.vectorstores` import를 쓰지 않고, 독립된 연동 패키지를 사용합니다. import는 현재 패키지에서 확인됩니다. 답변 품질은 측정하지 않았습니다.',
        ],
        codeBlock: '# pip install langchain-text-splitters langchain-ollama langchain-chroma\n# ollama pull llama3.1 && ollama pull nomic-embed-text\nfrom pathlib import Path\nfrom langchain_core.documents import Document\nfrom langchain_text_splitters import RecursiveCharacterTextSplitter\nfrom langchain_ollama import OllamaEmbeddings, ChatOllama\nfrom langchain_chroma import Chroma\n\n# Plain-text files only; use a document parser (for example Docling) for PDFs\ndocs = [Document(page_content=p.read_text(encoding="utf-8"), metadata={"source": str(p)})\n        for p in Path("./documents").glob("**/*.txt")]\n\n# chunk_size is measured in characters here, not tokens\nchunks = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=100).split_documents(docs)\nstore = Chroma.from_documents(chunks, OllamaEmbeddings(model="nomic-embed-text"),\n                              persist_directory="./chroma_db")\nretriever = store.as_retriever(search_kwargs={"k": 4})\n\nquestion = "What does the document say about X?"\ncontext = "\\n\\n".join(d.page_content for d in retriever.invoke(question))\nllm = ChatOllama(model="llama3.1")\nprint(llm.invoke(f"Answer only from this context:\\n\\n{context}\\n\\nQuestion: {question}").content)',
        codeLanguage: 'python',
      },
      vectors: {
        id: 'vector-databases',
        title: '로컬 RAG에는 어떤 벡터 데이터베이스가 맞을까요?',
        content: [
          '**Chroma**(Apache-2.0)는 Python 프로세스 안에서 실행할 수 있어 소규모 로컬 프로젝트에 적합합니다.',
          '**Qdrant**(Apache-2.0), **Weaviate**(BSD-3-Clause / Weaviate License), **Milvus**(Apache-2.0)는 직접 호스팅하거나 관리형 서비스로 쓰는 데이터베이스 서버입니다. 규모 산정은 각 프로젝트 문서를 확인하십시오.',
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
          '**청크 크기를 잘못된 단위로 판단한다.** LangChain 분할기는 문자 수, 다른 도구는 토큰 수로 셉니다. 수백에서 1000 정도로 시작해 문서에 맞게 조정하십시오.',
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
            a: '소스 코드는 Open WebUI License로 공개되어 있습니다. BSD-3 기반 라이선스이며 30일간 최종 사용자가 50명을 넘는 배포에서는 예외에 해당하지 않는 한 브랜딩을 유지해야 합니다. 자신의 용도에 대해 LICENSE 파일을 읽어 보십시오.',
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
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          'Open WebUI. Quick start and LICENSE. [github.com/open-webui/open-webui](https://github.com/open-webui/open-webui) — Docker 명령, LICENSE 조건, 버전 v0.14.0.',
          'Mintplex Labs. AnythingLLM README. [github.com/Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) — MIT 라이선스, 기본 LanceDB, 데스크톱·Docker 버전, v1.21.0.',
          'InfiniFlow. RAGFlow README. [github.com/infiniflow/ragflow](https://github.com/infiniflow/ragflow) — Apache-2.0, DeepDoc 파싱, 권장 최소 하드웨어, v1.1.0.',
          'LlamaIndex. Local starter example. [developers.llamaindex.ai/python/framework/getting_started/starter_example_local/](https://developers.llamaindex.ai/python/framework/getting_started/starter_example_local/) — 로컬 Ollama 설정, MIT 라이선스, v0.14.26.',
          'LangChain. Repository and releases. [github.com/langchain-ai/langchain](https://github.com/langchain-ai/langchain) — MIT 라이선스, langchain 1.6.0 릴리스.',
          'deepset. Haystack README. [github.com/deepset-ai/haystack](https://github.com/deepset-ai/haystack) — Apache-2.0, 파이프라인과 컴포넌트, v3.6.0.',
          'Chroma. Repository. [github.com/chroma-core/chroma](https://github.com/chroma-core/chroma) — Apache-2.0, v1.5.9.',
          'Qdrant. Repository. [github.com/qdrant/qdrant](https://github.com/qdrant/qdrant) — Apache-2.0, v1.20.3.',
          'Weaviate. Repository and LICENSE. [github.com/weaviate/weaviate](https://github.com/weaviate/weaviate) — BSD-3-Clause / Weaviate License, v1.41.3.',
          'Milvus. Repository. [github.com/milvus-io/milvus](https://github.com/milvus-io/milvus) — Apache-2.0, v3.0.7.',
          'Lewis et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. [arxiv.org/abs/2005.11401](https://arxiv.org/abs/2005.11401) — 원본 RAG 논문.',
        ],
      },
    },
  },
};
