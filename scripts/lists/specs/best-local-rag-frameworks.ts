import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-rag-frameworks/de'
import { copy as fr } from './best-local-rag-frameworks/fr'
import { copy as ja } from './best-local-rag-frameworks/ja'
import { copy as zh } from './best-local-rag-frameworks/zh'
import { copy as es } from './best-local-rag-frameworks/es'
import { copy as pt } from './best-local-rag-frameworks/pt'
import { copy as ar } from './best-local-rag-frameworks/ar'
import { copy as ko } from './best-local-rag-frameworks/ko'
import { spec as mac } from './best-local-rag-frameworks-for-mac'

// All-platform main page over the Windows, Mac and Linux RAG framework lists: "which library or server should I build on?"
// Install facts per pick come from those lists, read on the makers' own pages on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local RAG Frameworks: 11 Libraries and Servers to Build On',
  seoTitle: 'Best Local RAG Frameworks: 11 Libraries and Servers',
  metaDescription: '11 RAG frameworks for building document search on your own machine: LlamaIndex, LangChain, Haystack, RAGFlow and more, by platform and licence.',
  twitterDescription: 'Eleven libraries, servers and engines for retrieval over your own documents, with platform, licence, runs and install facts from each maker’s pages.',
  intro: 'Eleven frameworks cover the main ways to build question answering over your own documents: {app:ragleap-core}, {app:llamaindex}, {app:langchain}, {app:haystack}, {app:txtai}, {app:privategpt}, {app:ragflow}, {app:lilbee}, {app:vespa}, {app:cocoindex} and {app:openrag}. These are libraries, servers and engines you build on or run yourself; for a finished app that chats with your files, use the [chat-with-documents apps](/power-local-llm/best-local-chat-with-documents-apps) list. Each computer also has its own list with install details: [Windows](/power-local-llm/best-local-rag-frameworks-for-windows), [Mac](/power-local-llm/best-local-rag-frameworks-for-mac) and [Linux](/power-local-llm/best-local-rag-frameworks-for-linux). The table at the end lists all {N} directory entries tagged as RAG frameworks.',
  audience: 'Developers who want to build or run retrieval over their own documents with models on their own hardware',
  readTime: '8 min read',
  primaryTerm: 'local RAG frameworks',
  targetKeywords: ['local rag framework', 'open source rag framework', 'rag framework self hosted', 'rag library python local', 'llamaindex vs haystack local', 'private rag framework ollama', 'self hosted rag server'],
  leadAnswerBlock: '**To write Python, start with LlamaIndex or Haystack. For a server to run yourself, look at RAGFlow or PrivateGPT.** Check the default model first: some frameworks start with a cloud provider until you set a local one.',
  quickAnswer: {
    question: 'What is the best local RAG framework?',
    answer: 'It depends on what you are building. LlamaIndex, Haystack and txtai are Python libraries, RAGFlow and OpenRAG are platforms you run with Docker, PrivateGPT is an API layer over your own model server, and lilbee is one executable.',
    bullets: [
      'Python libraries: LlamaIndex, Haystack and txtai; LangChain when retrieval is one part of a larger app.',
      'A server with document parsing: RAGFlow. An API layer on Ollama or similar: PrivateGPT.',
      'An index that follows changing files: CocoIndex. A search engine under your retrieval: Vespa.',
      'One install with models included: lilbee.',
      'A finished app instead: see [chat-with-documents apps](/power-local-llm/best-local-chat-with-documents-apps).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Eleven frameworks for retrieval over your own documents are picked by kind, install route, licence and where the work runs.',
    plain: 'RAG (retrieval-augmented generation) means a model answers from passages found in your own files instead of from memory alone. A framework is the toolkit that cuts files into passages, indexes them and hands the best ones to a model. “Local” means the model and the index run on your own hardware; several frameworks can also call online models, so check the Runs column.',
    items: [
      'Libraries you code against: {app:llamaindex}, {app:langchain}, {app:haystack}, {app:txtai} and {app:cocoindex}.',
      'Servers and platforms: {app:privategpt}, {app:ragflow} and {app:openrag}.',
      'Engines: {app:vespa} for search under your own application, {app:lilbee} for retrieval from one executable.',
      'Several picks are Hybrid, which means they can also use online models.', 'A self-hosted server with approval-gated assistants: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Which Framework Fits What You Are Building',
    text: 'Decide first whether you want a library, a server or an engine.',
    items: [
      'A Python script or service: {app:llamaindex}, {app:haystack}, {app:txtai} or {app:langchain}.',
      'A web server your team opens in a browser: {app:ragflow} or {app:openrag}.',
      'An API over a model server you already run: {app:privategpt}.',
      'Large or changing collections: {app:vespa} for search, {app:cocoindex} to keep the index current.', '**Document answers plus assistants that act after your approval:** {app:ragleap-core}.',
    ],
  },
  picks: [
    { slug: 'llamaindex', role: 'Python Library for Retrieval Over Your Documents', bestFor: 'Python with local model packages',
      why: '**LlamaIndex is an MIT-licensed Python library you install with pip and build retrieval over your own documents with.** [Its install page](https://developers.llamaindex.ai/python/framework/getting_started/installation/) gives a local setup with Ollama for the model and Hugging Face for embeddings, and [PyPI](https://pypi.org/project/llama-index/) lists Python 3.11 or newer.',
      skip: 'Skip it if you want an app with a window. The install page also says the default model and embedding model are OpenAI’s, so install and select local packages before you index private files.' },
    { slug: 'langchain', role: 'Broad Library Where Retrieval Is One Part', bestFor: 'Retrieval inside a larger app',
      why: '**LangChain is an MIT-licensed Python framework for LLM applications whose RAG page covers embeddings, vector stores and retrieval.** [The RAG page](https://docs.langchain.com/oss/python/langchain/rag) shows Ollama and Hugging Face embeddings and a Chroma store that saves data locally.',
      skip: 'Skip it if you want retrieval and local model support in one package: [the install page](https://docs.langchain.com/oss/python/langchain/install) says integrations are separate provider packages.' },
    { slug: 'haystack', role: 'Composable Pipelines Under Apache 2.0', bestFor: 'Pipelines you assemble yourself',
      why: '**Haystack is an Apache-2.0 Python framework from deepset for search and RAG applications.** [Its install page](https://docs.haystack.deepset.ai/docs/installation) lists pip, uv and conda-forge installs, and the [README](https://github.com/deepset-ai/haystack) names local models among its integrations and Docker images as an install method.',
      skip: 'Skip it if you want everything in one install: optional dependencies are not installed by default, and a missing one raises an error that names the package to add.' },
    { slug: 'txtai', role: 'All-in-One Library for Embeddings and Pipelines', bestFor: 'Local embeddings plus pipelines',
      why: '**txtai is an Apache-2.0 Python library, and its README says you can run it locally with llama.cpp and with models loaded from the Hugging Face Hub or a local folder.** [Its install page](https://neuml.github.io/txtai/install/) lists Python 3.11 or newer.',
      skip: 'Skip it if you want the smallest install: the default includes PyTorch, and the README points to a lightweight minimal installation.' },
    { slug: 'privategpt', role: 'API Layer on Your Own Model Server', bestFor: 'A server over Ollama',
      why: '**PrivateGPT is an Apache-2.0 API layer for applications on local models, with retrieval and citations among its features.** Its [README](https://github.com/zylon-ai/private-gpt) says you need a running OpenAI-compatible model server, with Ollama as the easiest start, and serves a web interface and API on localhost.',
      skip: 'Skip it if you want one program that also runs the model, or a library to import into your own script: it is a server that connects to a model server you set up.' },
    { slug: 'ragflow', role: 'Document-Parsing RAG Server on Docker Compose', bestFor: 'Deep document parsing',
      why: '**RAGFlow is an Apache-2.0 server for document understanding in RAG that you run with Docker.** Its [README](https://github.com/infiniflow/ragflow) lists Docker 24.0.0 or newer and Docker Compose v2.26.1 or newer.',
      skip: 'Skip it if you want a small install: the README recommends starting with 4 CPU cores, 16 GB of RAM and 50 GB of free disk. It does not mention Ollama; you add the models after sign-in.' },
    { slug: 'lilbee', role: 'One Executable With Retrieval and Models', bestFor: 'One install, cited answers',
      why: '**lilbee is a free, MIT-licensed local search engine over your files that runs its own models and answers with citations from a single executable.** The [README](https://github.com/tobocop2/lilbee) lists a terminal interface, a command line, an HTTP server, an MCP server and a Python library.',
      skip: 'Skip it on an Intel Mac or on Linux arm64, which have no listed build, or if you need signed installers: [the maker’s site](https://lilbee.sh) says the Mac and Windows builds are not signed.' },
    { slug: 'vespa', role: 'Search Engine Under Your Retrieval', bestFor: 'Hybrid search at scale',
      why: '**Vespa is an Apache-2.0 search and vector platform that, according to [its homepage](https://vespa.ai), combines keyword, vector and structured search in one query.** [The local guide](https://docs.vespa.ai/en/basics/deploy-an-application-local.html) needs Docker or Podman Desktop on a Mac or Windows 10 Pro with at least 4 GB of memory for the engine.',
      skip: 'Skip it if you want a pip install and a few lines of Python: Vespa is a server you deploy an application to.' },
    { slug: 'cocoindex', role: 'Keeps the Index Current as Files Change', bestFor: 'Changing document folders',
      why: '**CocoIndex is an Apache-2.0 Python framework for incremental indexing: it reprocesses only the inputs that changed.** [The install page](https://cocoindex.io/docs/getting_started/installation) lists Python 3.11 to 3.13 on macOS, Windows and Linux.',
      skip: 'Skip it if you want a finished question-answering tool: it prepares and updates the index. [The homepage](https://cocoindex.io) also mentions a paid Plus offering.' },
    { slug: 'openrag', role: 'Bundled Platform With Langflow and OpenSearch', bestFor: 'A ready-assembled stack',
      why: '**OpenRAG is an Apache-2.0 platform that bundles Langflow, Docling and OpenSearch for searching and chatting with your documents.** The [quickstart](https://docs.openr.ag/quickstart) lists Python 3.13 and uv, and Windows needs WSL 2.',
      skip: 'Skip it if you plan on local models without checking first: the quickstart uses an OpenAI key, and neither it nor the [README](https://github.com/langflow-ai/openrag) mentions Ollama.' },
    { slug: 'ragleap-core', role: 'Server for Document Answers With Approval-Gated Assistants', bestFor: 'Referenced answers plus actions',
      why: '**RagLeap Core is an MIT-licensed server you host yourself that, according to its README, answers from your own documents and refers to the source file.** The [README](https://github.com/ragleap/ragleap-core) lists hybrid search, assistants whose actions wait for your approval, a local Ollama option and the retrieval engine as the ragleap-rag Python package.',
      skip: 'Skip it if you want a desktop app with a chat window: it runs in Docker, and the README says the dashboard has no chat screen yet. The default setup uses a cloud model, so choose Ollama at setup if text should stay on your server.' },
  ],
  table: { title: 'The 11 Picks Side by Side', text: 'Platforms, price, licence and last update, read from each tool’s directory record.' },
  how: {
    title: 'How to Choose',
    items: [
      '**Library, server or engine.** A library goes inside your code; a server runs on its own; an engine stores and searches.',
      '**Default models.** Check which model and embedding model a framework uses out of the box before you index private files.',
      '**Install weight.** A pip install is light; Docker stacks need memory and disk.',
      '**Licence.** All eleven picks list MIT or Apache 2.0 for the framework; models carry their own licences.',
    ],
  },
  all: { title: 'All {N} RAG Frameworks in the Directory', text: 'Every reviewed entry tagged as a RAG framework. Entries with no recent update carry a warning.' },
  method: {
    title: 'How We Chose',
    content: [
      'A pick needs its own PromptQuorum review, a way to build or run retrieval over your own files and an upstream update within the last three months. Picks are editorial choices for different jobs, not a ranking by measurement. Price, licence, platforms and last update are read from each tool’s directory record.',
      'Install facts come from each maker’s install page, README or documentation, linked in the picks and read on 26 December 2026. PromptQuorum did not run or benchmark these tools for this list, so it makes no claim about answer quality or speed. RagLeap Core’s README was read on 2 January 2027.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing a framework when you need an app.** If you want to drop files into a window, use the [chat-with-documents apps](/power-local-llm/best-local-chat-with-documents-apps).',
      '**Leaving the default model provider in place.** Set a local model and embedding model before you index private files.',
      '**Mixing embedding models.** [LangChain’s RAG page](https://docs.langchain.com/oss/python/langchain/rag) says the same embedding model must be used for indexing and querying, so index again after a change.',
      '**Opening a server to the network without access control.** Check who can reach it before you share it. This page is general information, not security or legal advice.',
    ],
  },
  faq: {
    title: 'FAQ',
    faqs: [
      { q: 'What is the difference between a RAG framework and a vector database?', a: 'A framework loads and splits files, creates embeddings, retrieves passages and calls a model. A vector database stores the embeddings and finds the closest ones. The [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide compares vector databases.' },
      { q: 'Can these frameworks use local models?', a: 'LlamaIndex, LangChain, Haystack, txtai, PrivateGPT and lilbee describe local setups. For RAGFlow you enter the model service yourself, and OpenRAG’s quickstart uses an OpenAI key.' },
      { q: 'Which frameworks are free?', a: 'All picks are listed as free except CocoIndex, listed as freemium. A hosted model provider can charge for its own API.' },
      { q: 'Do I need Docker?', a: 'RAGFlow and Vespa run in containers, and OpenRAG’s Windows guide asks for Docker Desktop. The libraries install with pip. RagLeap Core runs with Docker as well.' },
      { q: 'Which operating system works best?', a: 'The libraries run on Windows, Mac and Linux. The platform lists show the install limits of each computer: [Windows](/power-local-llm/best-local-rag-frameworks-for-windows), [Mac](/power-local-llm/best-local-rag-frameworks-for-mac) and [Linux](/power-local-llm/best-local-rag-frameworks-for-linux).' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the tools on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each tool’s install page, README or documentation, linked in its pick, read on 26 December 2026. RagLeap Core’s README was read on 2 January 2027.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[RAG frameworks for Windows](/power-local-llm/best-local-rag-frameworks-for-windows), [for Mac](/power-local-llm/best-local-rag-frameworks-for-mac) and [for Linux](/power-local-llm/best-local-rag-frameworks-for-linux): the platform lists.',
      '[Best Local RAG Tools](/local-llms/best-local-rag-tools): chat apps, frameworks and vector databases.',
      '[Best Local Chat With Documents Apps](/power-local-llm/best-local-chat-with-documents-apps): finished apps instead of frameworks.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): retrieval tools side by side.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Retrieval-augmented generation', 'Python', 'Local AI'],
  labels: mac.copy.en.labels,
}

export const spec: ListSpec = {
  slug: 'best-local-rag-frameworks',
  theme: 'RAG & Document Chat',
  publishDate: '2027-01-01',
  nextRefreshDue: '2027-07-01',
  hero: true,
  parentSlug: 'best-local-rag-tools',
  roundup: { cats: ['rag-frameworks'], include: ['privategpt', 'langchain', 'ragflow'], exclude: ['longmemory', 'vane', 'surfsense'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
