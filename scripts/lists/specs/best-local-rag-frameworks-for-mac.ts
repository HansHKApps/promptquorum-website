import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-rag-frameworks-for-mac/de'
import { copy as fr } from './best-local-rag-frameworks-for-mac/fr'
import { copy as ja } from './best-local-rag-frameworks-for-mac/ja'
import { copy as zh } from './best-local-rag-frameworks-for-mac/zh'
import { copy as es } from './best-local-rag-frameworks-for-mac/es'
import { copy as pt } from './best-local-rag-frameworks-for-mac/pt'
import { copy as ar } from './best-local-rag-frameworks-for-mac/ar'
import { copy as ko } from './best-local-rag-frameworks-for-mac/ko'

// Sub-list of best-local-rag-tools (cluster local-llms, URL /local-llms/best-local-rag-tools): "which RAG framework should I install on a Mac?"
// RAG frameworks = libraries, engines and servers you build on or run yourself. Ready-made chat apps belong to the chat-with-documents list for Mac.
// Picks chosen for the Mac: chip (Apple silicon vs Intel), Python version, install route (Homebrew, pip/uv, Docker Desktop); each checked on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local RAG Frameworks for Mac: 9 Picks to Install and Build On',
  seoTitle: 'Best Local RAG Frameworks for Mac: 9 Picks to Install',
  metaDescription: 'Nine RAG frameworks for a Mac: lilbee, PrivateGPT, LlamaIndex, Haystack and more, with chip, Python version, install route and licence for each.',
  twitterDescription: 'Which RAG framework should you install on a Mac? Nine picks sorted by chip, Python version and install route, with install facts from each maker’s own page.',
  intro: 'Nine tools cover the main ways to build question answering over your own files on a Mac: {app:ragleap-core}, {app:lilbee}, {app:privategpt}, {app:llamaindex}, {app:haystack}, {app:txtai}, {app:cocoindex}, {app:vespa} and {app:langchain}. This list is for RAG frameworks, which means libraries, engines and servers you build on or run yourself; for a ready-made app that chats with your files, use the [chat-with-documents list for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac). The wider [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide compares chat apps, frameworks and vector databases for any computer. Install routes come from each maker’s page, and the table at the end lists all {N} Mac tools in the directory that are tagged as RAG frameworks.',
  audience: 'Mac users who want to build or run retrieval over their own documents with models on their own Mac',
  readTime: '8 min read',
  primaryTerm: 'local RAG frameworks for Mac',
  targetKeywords: ['rag framework mac', 'local rag mac', 'rag apple silicon', 'open source rag framework mac', 'local rag python mac', 'private rag mac ollama', 'llamaindex mac local', 'rag on macbook'],
  leadAnswerBlock: '**Start with lilbee if you have an Apple silicon Mac and want retrieval running from one install, or with LlamaIndex or Haystack if you will write Python.** Check the chip and Python version first: lilbee lists only Apple silicon, and the Python libraries list Python 3.11 or newer.',
  quickAnswer: {
    question: 'What is the best local RAG framework for a Mac?',
    answer: 'It depends on your chip and on whether you want to write code. lilbee is the one-install pick for Apple silicon, PrivateGPT installs with Homebrew and sits on a model server such as Ollama, and LlamaIndex, Haystack and txtai are the Python libraries to build on.',
    bullets: [
      'One install on an Apple silicon Mac: lilbee. A Homebrew install on top of your own model server: PrivateGPT.',
      'Python libraries to code against: LlamaIndex, Haystack and txtai; LangChain when retrieval is one part of a larger app.',
      'An index that follows changing files: CocoIndex. A search engine under your retrieval, run in Docker or Podman Desktop: Vespa.',
      'Intel Mac: the maker pages of CocoIndex and Vespa name x86_64 on macOS, while lilbee lists only Apple silicon.',
      'A finished app rather than a framework: see the [chat-with-documents list for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Mac RAG tools are picked by chip, install route, Python version and how much you want to code, with install facts read from each maker’s own page.',
    plain: 'RAG (retrieval-augmented generation) means a model answers from passages found in your own files instead of from memory alone. A framework is the toolkit that cuts files into passages, indexes them and hands the best ones to a model. “Local” means the model and the index run on your own Mac; several tools can also call online models, so check the Runs column.',
    items: [
      'One install on an Apple silicon Mac: {app:lilbee}. Homebrew plus your own model server: {app:privategpt}.',
      'Python libraries to build on: {app:llamaindex}, {app:haystack} and {app:txtai}. Retrieval inside a larger app: {app:langchain}.',
      'An index that follows changing files: {app:cocoindex}. A search engine run in Docker or Podman Desktop: {app:vespa}.',
      'An Intel Mac: {app:cocoindex} and {app:vespa} name x86_64 on macOS; {app:lilbee} lists only Apple silicon.',
      'A finished app rather than a framework has its own list: see the [chat-with-documents list for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac).', 'A Docker Desktop server with approval-gated assistants: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Pick by Chip and by How Much You Want to Code',
    text: '**Decide first whether you want a finished tool or a library, then check your chip and Python version.** This page covers the Mac only; the [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide has the full spread, and each line below names the tool to try first.',
    items: [
      '**Retrieval running from one install on an Apple silicon Mac:** {app:lilbee}. **A Homebrew install on top of your own model server:** {app:privategpt}.',
      '**You write Python and want local models:** {app:llamaindex}, {app:haystack} or {app:txtai}.',
      '**Your files change often and the index has to follow:** {app:cocoindex}. **A search engine under your retrieval:** {app:vespa}.',
      '**Retrieval is one part of a larger agent or app:** {app:langchain}.',
      '**An Intel Mac:** {app:cocoindex} and {app:vespa} name x86_64 on macOS; {app:lilbee} lists only an Apple silicon build.',
      '**A finished app instead of a framework:** the [chat-with-documents list for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and the [search apps for Mac](/power-local-llm/best-local-ai-search-apps-for-mac). **Another computer:** the [Windows](/power-local-llm/best-local-rag-frameworks-for-windows) and [Linux](/power-local-llm/best-local-rag-frameworks-for-linux) framework lists.', '**Referenced document answers plus approved actions in Docker Desktop:** {app:ragleap-core}.',
    ],
  },
  picks: [
    {
      slug: 'lilbee',
      role: 'One Executable With Retrieval Built In, for Apple Silicon',
      bestFor: 'Retrieval from one install',
      why: '**lilbee is a free, MIT-licensed local search engine over your files that runs its own models and answers with citations from a single executable.** [The maker’s site](https://lilbee.sh) lists a macOS build for Apple silicon, an install with Homebrew and Metal as the default GPU path on macOS, and its [README](https://github.com/tobocop2/lilbee) adds a terminal interface, a command line, an HTTP server, an MCP server and a Python library.',
      skip: 'Skip it if you have an Intel Mac, because [the maker’s site](https://lilbee.sh) lists only an Apple silicon build for macOS. The same site says the macOS build is unsigned and explains what to do if Gatekeeper blocks a browser download, and the README says its PyPI releases are pre-releases.',
    },
    {
      slug: 'privategpt',
      role: 'Homebrew-Installed API Layer on Your Own Model Server',
      bestFor: 'Homebrew install, Ollama setup',
      why: '**PrivateGPT is an Apache-2.0 API layer for applications on local models, with retrieval and citations among its listed features.** Its [README](https://github.com/zylon-ai/private-gpt) gives a Homebrew install for macOS, says you need a running OpenAI-compatible model server with Ollama as the easiest start, and serves a web interface and the API on localhost.',
      skip: 'Skip it if you want one program that also runs the model: [the README](https://github.com/zylon-ai/private-gpt) says PrivateGPT does not run models itself and connects to a server you set up. Skip it too if you want to import a library into your own script, because it is a server with an API.',
    },
    {
      slug: 'llamaindex',
      role: 'Python Library for Retrieval Over Your Own Documents',
      bestFor: 'Python code, local model packages',
      why: '**LlamaIndex is an MIT-licensed Python library that you install with pip and build retrieval over your own documents with.** [Its install page](https://developers.llamaindex.ai/python/framework/getting_started/installation/) gives pip commands, a starter bundle and a local setup with Ollama for the model and Hugging Face for embeddings, and [PyPI](https://pypi.org/project/llama-index/) lists Python 3.11 or newer.',
      skip: 'Skip it if you want an app with a window, because it is code-first. [The install page](https://developers.llamaindex.ai/python/framework/getting_started/installation/) also says the default model and embedding model are OpenAI’s and that an OpenAI key is expected, so install and select the local packages before you index private files; the page names no operating system.',
    },
    {
      slug: 'haystack',
      role: 'Pipeline Library for pip, uv or conda',
      bestFor: 'Composable pipelines, Apache licence',
      why: '**Haystack is an Apache-2.0 Python framework from deepset for search and RAG applications.** [Its install page](https://docs.haystack.deepset.ai/docs/installation) lists pip, uv and conda-forge installs, [PyPI](https://pypi.org/project/haystack-ai/) lists it as OS independent and requires Python 3.11 or newer, and the [README](https://github.com/deepset-ai/haystack) names local models among its integrations and Docker images as an install method.',
      skip: 'Skip it if you want everything in one install: [the install page](https://docs.haystack.deepset.ai/docs/installation) says optional dependencies are not installed by default, and a missing one raises an ImportError that names the package to add.',
    },
    {
      slug: 'txtai',
      role: 'All-in-One Library With Documented Mac Prerequisites',
      bestFor: 'Local embeddings plus pipelines',
      why: '**txtai is an Apache-2.0 Python library you install with pip, and its README says you can run it locally with llama.cpp and with models loaded from the Hugging Face Hub or a local folder.** [Its install page](https://neuml.github.io/txtai/install/) lists Python 3.11 or newer, says older Faiss versions need libomp on macOS and that the audio pipelines need PortAudio, both from Homebrew.',
      skip: 'Skip it if you want guidance written for Apple silicon, because [the install page](https://neuml.github.io/txtai/install/) does not mention it. The same page says the default install includes PyTorch, and the README points to a lightweight minimal installation if you want less.',
    },
    {
      slug: 'cocoindex',
      role: 'Keeps the Index Current as Your Files Change',
      bestFor: 'Indexes that follow changing files',
      why: '**CocoIndex is an Apache-2.0 Python framework for incremental indexing: it reprocesses only the inputs that changed, so an index of your documents stays current.** [The install page](https://cocoindex.io/docs/getting_started/installation) lists Python 3.11 to 3.13 and macOS 11.0 or newer on arm64 or 10.12 or newer on x86_64, and the [README](https://github.com/cocoindex-io/cocoindex) shows a retrieval pipeline over PDFs with a vector index.',
      skip: 'Skip it if you want a finished question-answering tool: it prepares and updates the index, and the README’s example list includes a PDF-to-RAG-index pipeline and a code-embedding example that uses sentence-transformers, not a bundled chat model. [The homepage](https://cocoindex.io) also mentions a paid Plus offering next to the open-source framework, and the directory lists it as freemium.',
    },
    {
      slug: 'vespa',
      role: 'Search Engine Run in Docker or Podman Desktop',
      bestFor: 'Hybrid search under your RAG',
      why: '**Vespa is an Apache-2.0 search and vector platform that, according to [its homepage](https://vespa.ai), combines keyword, vector and structured search in a single query.** [The local guide](https://docs.vespa.ai/en/basics/deploy-an-application-local.html) lists macOS on x86_64 or arm64, needs Docker Desktop or Podman Desktop running with at least 4 GB of memory for the container engine, and installs the Vespa command-line client with Homebrew.',
      skip: 'Skip it if you want a pip install and a few lines of Python: Vespa is a server you deploy an application to, and [the local guide](https://docs.vespa.ai/en/basics/deploy-an-application-local.html) needs a container engine running first.',
    },
    {
      slug: 'langchain',
      role: 'Broad Python Library Where Retrieval Is One Part',
      bestFor: 'Retrieval inside a larger app',
      why: '**LangChain is an MIT-licensed Python framework for LLM applications, and its RAG page covers embeddings, vector stores and retrieval.** [The install page](https://docs.langchain.com/oss/python/langchain/install) requires Python 3.11 or newer and installs with pip or uv, and [the RAG page](https://docs.langchain.com/oss/python/langchain/rag) shows Ollama and Hugging Face embeddings and a Chroma vector store that saves data locally.',
      skip: 'Skip it if you want one package that bundles retrieval and local model support: [the install page](https://docs.langchain.com/oss/python/langchain/install) says the integrations live in separate provider packages, and it names no operating system.',
    },
    { slug: 'ragleap-core', role: 'Server for Document Answers With Approval-Gated Assistants', bestFor: 'Referenced answers plus actions',
      why: '**RagLeap Core is an MIT-licensed server you host yourself that, according to its README, answers from your own documents and refers to the source file.** The [README](https://github.com/ragleap/ragleap-core) lists hybrid search, assistants whose actions wait for your approval, a local Ollama option and the retrieval engine as the ragleap-rag Python package.',
      skip: 'Skip it if you want a native Mac app or an install the maker has verified on a Mac: it needs Docker Desktop, and the README says macOS desktops have not been verified yet. Choose Ollama at setup if text should stay on your Mac.' },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one tool, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts in the table come from the directory records.',
  },
  how: {
    title: 'Choose by Chip, Python Version, Install Route and Where the Model Runs',
    items: [
      '**Check your chip first.** The [lilbee site](https://lilbee.sh) lists only an Apple silicon build for macOS, the [CocoIndex install page](https://cocoindex.io/docs/getting_started/installation) lists arm64 and x86_64, and the [Vespa local guide](https://docs.vespa.ai/en/basics/deploy-an-application-local.html) lists x86_64 or arm64.',
      '**Check the Python version.** LlamaIndex, Haystack, LangChain and txtai list Python 3.11 or newer, CocoIndex lists 3.11 to 3.13, and txtai’s install page recommends a virtual environment, a habit that suits the other libraries too.',
      '**Pick the install route you will actually keep up.** The libraries install with pip or uv, lilbee and PrivateGPT with Homebrew, and Vespa through Docker Desktop or Podman Desktop. RagLeap Core installs with a script and runs in Docker Desktop.',
      '**Decide where the model runs.** LlamaIndex’s default model setup is OpenAI’s and needs a key, PrivateGPT needs a running OpenAI-compatible model server such as Ollama, and the Runs column shows Local or Hybrid.',
      '**Plan for the extras an install page names.** txtai lists Homebrew packages for older Faiss builds and for audio pipelines, and Haystack leaves optional dependencies out until a feature needs them.',
      '**Test on your own files.** PromptQuorum did not run or benchmark these tools, so index a small folder first and compare the answers with the source passages.',
    ],
  },
  all: {
    title: 'All {N} Mac RAG Frameworks in the Directory',
    text: 'This table lists every tool with a PromptQuorum review that is tagged RAG frameworks and whose record lists Mac under platforms, plus PrivateGPT and LangChain, which the directory files under other tags. It also contains self-hosted platforms and apps where the setup is Docker or a desktop installer rather than a library, so read the Runs column and the review. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new tools appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each tool’s directory record. This page reads them from there, so it cannot disagree with the tool’s review. A licence named here covers the software itself; the models and embedding files you use with it carry their own licences.',
      'The picks follow each maker’s install page, README or PyPI listing, linked in the picks, including the chip, Python and container limits they state. Where a maker’s page names no operating system, the pick says so instead of guessing. PromptQuorum did not run or benchmark these tools for this list, so it makes no claim about answer quality or speed.',
      'A tool is only listed with its own PromptQuorum review. Tools with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing a framework when you need an app.** The tools here are built to be installed and coded against; if you want a window where you drop files and ask questions, use the [chat-with-documents list for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac).',
      '**Installing the Apple silicon build on an Intel Mac.** [lilbee’s site](https://lilbee.sh) lists only an Apple silicon build for macOS, so check your chip under About This Mac first.',
      '**Leaving the default model provider in place.** [LlamaIndex’s install page](https://developers.llamaindex.ai/python/framework/getting_started/installation/) says the default model and embedding model are OpenAI’s, so install the local packages and set your own model before you index private files.',
      '**Starting with an old Python.** The libraries list Python 3.11 or newer, so check your version inside the virtual environment before you install anything.',
      '**Mixing embedding models.** [LangChain’s RAG page](https://docs.langchain.com/oss/python/langchain/rag) warns that the same embedding model must be used for indexing and for querying, so index again after you change it.',
      '**Indexing folders you should not index.** A framework reads whatever folder you point it at, including client documents and personal notes, and PrivateGPT serves its interface on localhost according to its [README](https://github.com/zylon-ai/private-gpt); keep the index on your own Mac and check access before you share it. This page is general information, not security or legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local RAG framework for a Mac?', a: 'It depends on your chip and on how much you want to code. lilbee is the one-install pick for Apple silicon, PrivateGPT installs with Homebrew on top of a model server such as Ollama, and LlamaIndex, Haystack and txtai are the Python libraries to build on. The picks above give the reason for each.' },
      { q: 'Do these frameworks run on Apple silicon?', a: 'The makers answer differently. lilbee lists only an Apple silicon build, CocoIndex lists macOS 11.0 or newer on arm64, and Vespa’s local guide lists arm64 inside a container engine. LlamaIndex, Haystack, LangChain and txtai are Python packages whose install pages name no chip, so if a dependency fails to install, check that project’s issue tracker for your chip.' },
      { q: 'Do I need Docker on a Mac for a RAG framework?', a: 'Among these picks Vespa and RagLeap Core need a container engine. Vespa’s local guide asks for Docker Desktop or Podman Desktop running with at least 4 GB of memory. The other picks install with Homebrew, pip or uv, and Haystack and txtai also describe Docker as an option. RagLeap Core installs with a script and runs in Docker Desktop.' },
      { q: 'Which Python version do RAG libraries need on a Mac?', a: 'LlamaIndex, Haystack and LangChain list Python 3.11 or newer on PyPI or in their docs, txtai says 3.11+, CocoIndex lists 3.11 to 3.13, and PrivateGPT’s README installs with Python 3.11. Use a virtual environment so the project stays separate from other Python tools on your Mac.' },
      { q: 'What is the difference between a RAG framework and a vector database?', a: 'A framework loads files, splits them, creates embeddings, retrieves passages and calls a model, while a vector database stores the embeddings and finds the closest ones. [LangChain’s RAG page](https://docs.langchain.com/oss/python/langchain/rag) describes a vector store as the part that persists document chunks and their embeddings. Vespa sits between the two, and the [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide compares vector databases.' },
      { q: 'Can these tools use local models on a Mac?', a: 'Yes, in different ways. LlamaIndex’s install page shows Ollama and Hugging Face embeddings, txtai’s README names llama.cpp, LangChain’s RAG page shows Ollama embeddings, lilbee runs models through llama.cpp, and PrivateGPT connects to a model server you run. The Runs column shows Local or Hybrid, and a Hybrid tool can also call online models.' },
      { q: 'Which of these RAG frameworks are free?', a: 'lilbee, PrivateGPT, LlamaIndex, Haystack, txtai, Vespa and LangChain are listed as free, and CocoIndex as freemium because its maker mentions a paid Plus offering. A hosted model provider can charge for its own API, and LlamaIndex’s default setup uses OpenAI models, so check which model you connect. RagLeap Core is listed as free too.' },
      { q: 'Does PromptQuorum earn money from these links?', a: 'PromptQuorum has no affiliate relationship with the tools on this page at the time of writing, and no link here earns a commission.' },
    ],
  },
  sources: {
    title: 'Sources',
    items: [
      'Each tool’s install page, README, PyPI listing or documentation, linked from its pick and from its PromptQuorum review.',
      '[PromptQuorum local AI app directory](/directory): the records this page reads.',
    ],
  },
  related: {
    title: 'Related Reading',
    items: [
      '[Best Local RAG Frameworks](/power-local-llm/best-local-rag-frameworks): the main list of libraries and servers for all computers.',
      '[Local AI app directory](/directory): browse all local AI apps and filter by category.',
      '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares RAG tools, document chat, vector databases, notes and search side by side.',
      '[Best Local RAG Tools](/local-llms/best-local-rag-tools): the parent guide to chat apps, frameworks and vector databases on any computer.',
      '[Best Local RAG Frameworks for Windows](/power-local-llm/best-local-rag-frameworks-for-windows) and [for Linux](/power-local-llm/best-local-rag-frameworks-for-linux): the sibling lists for the other computers.',
      '[Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac) and [Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): finished apps instead of frameworks.',
      '[Best Local AI Search Apps for Mac](/power-local-llm/best-local-ai-search-apps-for-mac): search over your files, mail and notes without writing code.',
      '[Best Local Embedding Models for RAG](/power-local-llm/best-embedding-models-local-rag): choosing the embedding model that every framework above needs.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Retrieval-augmented generation', 'macOS', 'Python'],
  labels: {
    facts: 'Facts from the app record',
    price: 'Price',
    platforms: 'Platforms',
    licence: 'Licence',
    runs: 'Runs',
    lastUpdate: 'Last update',
    notDated: 'no dated update recorded',
    readReview: 'Read the review',
    selfHosted: 'Self-hosted',
    quietWarning: 'This app has had no update since {date}, so it may be unmaintained; check before relying on it.',
    colApp: 'Tool',
    colBestFor: 'Best for',
  },
}

export const spec: ListSpec = {
  slug: 'best-local-rag-frameworks-for-mac',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-rag-tools',
  roundup: { cats: ['rag-frameworks'], plat: 'mac', include: ['privategpt', 'langchain'], exclude: ['longmemory', 'vane', 'surfsense'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
