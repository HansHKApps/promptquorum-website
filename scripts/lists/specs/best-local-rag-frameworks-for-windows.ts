import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-rag-frameworks-for-windows/de'
import { copy as fr } from './best-local-rag-frameworks-for-windows/fr'
import { copy as ja } from './best-local-rag-frameworks-for-windows/ja'
import { copy as zh } from './best-local-rag-frameworks-for-windows/zh'
import { copy as es } from './best-local-rag-frameworks-for-windows/es'
import { copy as pt } from './best-local-rag-frameworks-for-windows/pt'
import { copy as ar } from './best-local-rag-frameworks-for-windows/ar'
import { copy as ko } from './best-local-rag-frameworks-for-windows/ko'

// Sub-list of best-local-rag-tools (cluster local-llms, URL /local-llms/best-local-rag-tools): "which RAG framework should I install on Windows?"
// RAG frameworks = libraries, engines and servers you build on or run yourself. Ready-made chat apps belong to the chat-with-documents list for Windows.
// Picks chosen for Windows: install route (Scoop/PowerShell, uv, pip, Docker Desktop, WSL 2), Python version, container needs; each checked on the maker's own page on 2026-12-26.
export const en: ListCopy = {
  title: 'Best Local RAG Frameworks for Windows: 9 Picks to Install and Build On',
  seoTitle: 'Best Local RAG Frameworks for Windows: 9 Picks to Install',
  metaDescription: 'Nine RAG frameworks for Windows: lilbee, PrivateGPT, DocsGPT, OpenRAG, txtai and more, with install route, WSL or Docker need, Python version and licence.',
  twitterDescription: 'Which RAG framework should you install on Windows? Nine picks sorted by install route, WSL or Docker need and Python version, with facts from each maker’s own page.',
  intro: 'Nine tools cover the main ways to build question answering over your own files on Windows: {app:ragleap-core}, {app:lilbee}, {app:privategpt}, {app:docsgpt}, {app:openrag}, {app:txtai}, {app:cocoindex}, {app:vespa} and {app:haystack}. This list is for RAG frameworks, which means libraries, engines and servers you build on or run yourself; for a ready-made app that chats with your files, use the [chat-with-documents list for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows). The wider [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide compares chat apps, frameworks and vector databases for any computer. Install routes come from each maker’s page, and the table at the end lists all {N} Windows tools in the directory that are tagged as RAG frameworks.',
  audience: 'Windows users who want to build or run retrieval over their own documents with models on their own PC',
  readTime: '8 min read',
  primaryTerm: 'local RAG frameworks for Windows',
  targetKeywords: ['rag framework windows', 'local rag windows', 'rag windows 11', 'open source rag framework windows', 'local rag python windows', 'private rag windows ollama', 'privategpt windows', 'docsgpt windows'],
  leadAnswerBlock: '**Start with lilbee if you want retrieval from one Windows install, with DocsGPT if you want a Docker-based server, or with PrivateGPT if you already run Ollama.** Check first whether the install needs WSL or Docker and which Python version the maker lists.',
  quickAnswer: {
    question: 'What is the best local RAG framework for Windows?',
    answer: 'It depends on how you want to install it. lilbee is the one-install pick, DocsGPT installs with a PowerShell script and runs in Docker, PrivateGPT installs with uv on top of a model server such as Ollama, OpenRAG needs WSL 2, and txtai, CocoIndex and Haystack are the Python libraries to build on.',
    bullets: [
      'One install with Scoop or PowerShell: lilbee. A Docker-based server with a PowerShell installer: DocsGPT.',
      'uv plus your own model server: PrivateGPT. A bundled platform that needs WSL 2 and Docker Desktop: OpenRAG.',
      'Python libraries to code against: txtai, CocoIndex and Haystack.',
      'A search engine under your retrieval, run in Docker Desktop or Podman Desktop: Vespa, whose guide names Windows 10 Pro.',
      'A finished app rather than a framework: see the [chat-with-documents list for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Windows RAG tools are picked by install route, WSL and Docker needs, Python version and how much you want to code, with install facts read from each maker’s own page.',
    plain: 'RAG (retrieval-augmented generation) means a model answers from passages found in your own files instead of from memory alone. A framework is the toolkit that cuts files into passages, indexes them and hands the best ones to a model. “Local” means the model and the index run on your own PC; several tools can also call online models, so check the Runs column.',
    items: [
      'One install with Scoop or PowerShell: {app:lilbee}. A Docker-based server: {app:docsgpt}. uv plus your own model server: {app:privategpt}.',
      'A bundled platform that needs WSL 2 and Docker Desktop: {app:openrag}. A search engine in Docker Desktop or Podman Desktop: {app:vespa}.',
      'Python libraries to build on: {app:txtai}, {app:cocoindex} and {app:haystack}.',
      'Windows is named by the makers of {app:ragleap-core}, {app:lilbee}, {app:privategpt}, {app:docsgpt}, {app:openrag}, {app:txtai}, {app:cocoindex} and {app:vespa}; the {app:haystack} install page names no operating system.',
      'A finished app rather than a framework has its own list: see the [chat-with-documents list for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows).', 'A Docker Desktop server on WSL 2 with approval-gated assistants: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Pick by Install Route and by How Much You Want to Code',
    text: '**Decide first whether you want a finished tool or a library, then check the install route, WSL or Docker need and Python version.** This page covers Windows only; the [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide has the full spread, and each line below names the tool to try first.',
    items: [
      '**Retrieval from one install, with no container engine listed:** {app:lilbee}. **A Docker-based server with a PowerShell installer:** {app:docsgpt}.',
      '**uv plus your own model server such as Ollama:** {app:privategpt}. **A bundled platform, if you accept WSL 2 and Docker Desktop:** {app:openrag}.',
      '**You write Python and want local models:** {app:txtai} or {app:haystack}. **Your files change often and the index has to follow:** {app:cocoindex}.',
      '**A search engine under your retrieval:** {app:vespa}, on the Windows 10 Pro setup its guide names.',
      '**A finished app instead of a framework:** the [chat-with-documents list for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and the [search apps for Windows](/power-local-llm/best-local-ai-search-apps-for-windows). **Another computer:** the [Mac](/power-local-llm/best-local-rag-frameworks-for-mac) and [Linux](/power-local-llm/best-local-rag-frameworks-for-linux) framework lists.', '**Referenced document answers plus approved actions, if you accept Docker Desktop and WSL 2:** {app:ragleap-core}.',
    ],
  },
  picks: [
    {
      slug: 'lilbee',
      role: 'One Executable With Retrieval Built In, Installed With Scoop or PowerShell',
      bestFor: 'Retrieval from one install',
      why: '**lilbee is a free, MIT-licensed local search engine over your files that runs its own models and answers with citations from a single executable.** [The maker’s site](https://lilbee.sh) lists a Windows install with Scoop, a PowerShell install script and a direct download, says the default Windows build uses Vulkan, and says Scoop installs the CUDA build when an NVIDIA driver is present and that the older-CPU CUDA build (`lilbee-compat-cuda`) needs NVIDIA driver 551.61 or newer.',
      skip: 'Skip it if you need a code-signed installer, because [the maker’s site](https://lilbee.sh) says the Windows build is not code-signed and SmartScreen may warn the first time. The same site lists only x86_64 for Windows, offers separate compatibility builds for older CPUs, and says every release is a pre-release.',
    },
    {
      slug: 'privategpt',
      role: 'uv-Installed API Layer on Your Own Model Server',
      bestFor: 'uv install, Ollama setup',
      why: '**PrivateGPT is an Apache-2.0 API layer for applications on local models, with retrieval and citations among its listed features.** Its [README](https://github.com/zylon-ai/private-gpt) gives Windows steps in PowerShell, which install uv and then PrivateGPT with Python 3.11, says you need a running OpenAI-compatible model server with Ollama as the easiest start, and serves a web interface on localhost.',
      skip: 'Skip it if you want one program that also runs the model: [the README](https://github.com/zylon-ai/private-gpt) says PrivateGPT does not run models itself and connects to a server you set up. Its Ollama example also pulls a large chat model and an embedding model, so check your disk space first.',
    },
    {
      slug: 'docsgpt',
      role: 'Docker-Based Document Answers Installed With PowerShell',
      bestFor: 'Docker server, cited answers',
      why: '**DocsGPT is an MIT-licensed, self-hosted tool for document answers with citations and agents.** Its [README](https://github.com/arc53/DocsGPT) gives a PowerShell install script for Windows that checks for Docker, adds a docsgpt command and starts it, then asks who should be able to reach it and which model to use; the README lists local models through Ollama, vLLM and other OpenAI-compatible servers.',
      skip: 'Skip it if you do not want the Docker route: the one-command installer needs Docker (the [maker’s homepage](https://www.docsgpt.cloud) says “One command, Docker required”), while the [pip install page](https://docs.docsgpt.cloud/Deploying/Pip-Install) lists Python 3.12 or newer plus your own PostgreSQL and Redis instead. The README links to Docker’s engine install page rather than naming Docker Desktop. The homepage also lists paid cloud, managed and on-premises options next to the free self-hosted edition, and the directory lists DocsGPT as freemium.',
    },
    {
      slug: 'openrag',
      role: 'Bundled RAG Platform That Needs WSL 2 and Docker Desktop',
      bestFor: 'Bundled Langflow, OpenSearch, Docling',
      why: '**OpenRAG is an Apache-2.0 platform that bundles Langflow, Docling and OpenSearch into one package for searching and chatting with your documents.** The [quickstart](https://docs.openr.ag/quickstart) says Microsoft Windows requires the Windows Subsystem for Linux, and the [Windows guide](https://docs.openr.ag/install-windows) lists WSL 2 with Ubuntu and Docker Desktop with WSL integration turned on.',
      skip: 'Skip it if you want to avoid WSL or plan to install it inside a Windows virtual machine, because [the Windows guide](https://docs.openr.ag/install-windows) says OpenRAG is not compatible with nested virtualization. The quickstart lists Python 3.13 and uv and uses an OpenAI key, and neither it nor the [README](https://github.com/langflow-ai/openrag) mentions Ollama, so read the installation methods before you plan on local models.',
    },
    {
      slug: 'txtai',
      role: 'All-in-One Library, With a Windows Build-Tools Note',
      bestFor: 'Local embeddings plus pipelines',
      why: '**txtai is an Apache-2.0 Python library you install with pip, and its README says you can run it locally with llama.cpp and with models loaded from the Hugging Face Hub or a local folder.** [Its install page](https://neuml.github.io/txtai/install/) lists Python 3.11 or newer, recommends a virtual environment and says optional dependencies need the C++ Build Tools.',
      skip: 'Skip it if you want the smallest install: [the install page](https://neuml.github.io/txtai/install/) says the default install adds PyTorch with GPU support and describes a CPU-only variant, and the README points to a lightweight minimal installation.',
    },
    {
      slug: 'cocoindex',
      role: 'Keeps the Index Current as Your Files Change',
      bestFor: 'Indexes that follow changing files',
      why: '**CocoIndex is an Apache-2.0 Python framework for incremental indexing: it reprocesses only the inputs that changed, so an index of your documents stays current.** [The install page](https://cocoindex.io/docs/getting_started/installation) lists Python 3.11 to 3.13 and Windows 10 or newer on x86_64, and the [README](https://github.com/cocoindex-io/cocoindex) shows a retrieval pipeline over PDFs with a vector index.',
      skip: 'Skip it if you want a finished question-answering tool: it prepares and updates the index, and the README’s example list includes a PDF-to-RAG-index pipeline and a code-embedding example that uses sentence-transformers, not a bundled chat model. [The homepage](https://cocoindex.io) also mentions a paid Plus offering next to the open-source framework, and the directory lists it as freemium.',
    },
    {
      slug: 'vespa',
      role: 'Search Engine Run in Docker Desktop or Podman Desktop',
      bestFor: 'Hybrid search under your RAG',
      why: '**Vespa is an Apache-2.0 search and vector platform that, according to [its homepage](https://vespa.ai), combines keyword, vector and structured search in a single query.** [The local guide](https://docs.vespa.ai/en/basics/deploy-an-application-local.html) lists Windows 10 Pro on x86_64 or arm64, needs Docker Desktop or Podman Desktop with an engine running and at least 4 GB of RAM dedicated to it, and sends Windows users without Homebrew to its CLI page to download the Vespa command-line client.',
      skip: 'Skip it if you run Windows 10 Home or Windows 11 and want a documented path: [the local guide](https://docs.vespa.ai/en/basics/deploy-an-application-local.html) names only Windows 10 Pro. Vespa is also a server you deploy an application to, so a container engine has to be running first.',
    },
    {
      slug: 'haystack',
      role: 'Pipeline Library for pip, uv or conda',
      bestFor: 'Composable pipelines, Apache licence',
      why: '**Haystack is an Apache-2.0 Python framework from deepset for search and RAG applications.** [Its install page](https://docs.haystack.deepset.ai/docs/installation) lists pip, uv and conda-forge installs, [PyPI](https://pypi.org/project/haystack-ai/) lists it as OS independent and requires Python 3.11 or newer, and the [README](https://github.com/deepset-ai/haystack) names local models among its integrations and Docker images as an install method.',
      skip: 'Skip it if you want guidance written for Windows: [the install page](https://docs.haystack.deepset.ai/docs/installation) names no operating system. The same page says optional dependencies are not installed by default, and a missing one raises an ImportError that names the package to add.',
    },
    { slug: 'ragleap-core', role: 'Server for Document Answers With Approval-Gated Assistants', bestFor: 'Referenced answers plus actions',
      why: '**RagLeap Core is an MIT-licensed server you host yourself that, according to its README, answers from your own documents and refers to the source file.** The [README](https://github.com/ragleap/ragleap-core) lists hybrid search, assistants whose actions wait for your approval, a local Ollama option and the retrieval engine as the ragleap-rag Python package.',
      skip: 'Skip it if you do not want Docker: on Windows the README asks for Docker Desktop with WSL 2 and Git for Windows, and says the installer has been run on two Windows machines so far. Choose Ollama at setup if text should stay on your PC.' },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one tool, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts in the table come from the directory records.',
  },
  how: {
    title: 'Choose by Install Route, WSL and Docker Needs, Python Version and Where the Model Runs',
    items: [
      '**Check how it installs on Windows first.** The [lilbee site](https://lilbee.sh) lists Scoop, a PowerShell script and a direct download, the [PrivateGPT README](https://github.com/zylon-ai/private-gpt) uses uv in PowerShell, the [DocsGPT README](https://github.com/arc53/DocsGPT) uses a PowerShell script that checks for Docker, and the [OpenRAG quickstart](https://docs.openr.ag/quickstart) requires WSL.',
      '**Check whether you need Docker or WSL.** DocsGPT’s one-command installer requires Docker (a pip install is also documented), OpenRAG needs WSL 2 with Docker Desktop, and Vespa needs Docker Desktop or Podman Desktop with at least 4 GB of RAM; the install pages of lilbee, PrivateGPT, txtai, CocoIndex and Haystack list pip, uv, Scoop or a download instead. RagLeap Core needs Docker Desktop with WSL 2.',
      '**Check the Python version.** txtai and Haystack list Python 3.11 or newer, CocoIndex lists 3.11 to 3.13, PrivateGPT’s command passes Python 3.11 to uv and OpenRAG’s quickstart lists Python 3.13, so keep each project in its own virtual environment.',
      '**Decide where the model runs.** PrivateGPT needs a running OpenAI-compatible model server such as Ollama, DocsGPT lists local models through Ollama, vLLM and other OpenAI-compatible servers, OpenRAG’s quickstart uses an OpenAI key, and the Runs column shows Local or Hybrid.',
      '**Plan for the extras an install page names.** txtai’s optional dependencies need the C++ Build Tools, and lilbee’s older-CPU CUDA build needs NVIDIA driver 551.61 or newer, while its Windows build is not code-signed, so SmartScreen may warn the first time.',
      '**Test on your own files.** PromptQuorum did not run or benchmark these tools, so index a small folder first and compare the answers with the source passages.',
    ],
  },
  all: {
    title: 'All {N} Windows RAG Frameworks in the Directory',
    text: 'This table lists every tool with a PromptQuorum review that is tagged RAG frameworks and whose record lists Windows under platforms, plus PrivateGPT and LangChain, which the directory files under other tags. It also contains self-hosted platforms and apps where the setup is Docker or a desktop installer rather than a library, so read the Runs column and the review. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new tools appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each tool’s directory record. This page reads them from there, so it cannot disagree with the tool’s review. A licence named here covers the software itself; the models and embedding files you use with it carry their own licences.',
      'The picks follow each maker’s install page, README or PyPI listing, linked in the picks, including the Windows edition, WSL, Python and container limits they state. Where a maker’s page names no operating system, the pick says so instead of guessing. PromptQuorum did not run or benchmark these tools for this list, so it makes no claim about answer quality or speed.',
      'A tool is only listed with its own PromptQuorum review. Tools with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing a framework when you need an app.** The tools here are built to be installed and coded against; if you want a window where you drop files and ask questions, use the [chat-with-documents list for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows).',
      '**Running an install script you have not read.** lilbee, DocsGPT and the uv step in PrivateGPT’s README each give a PowerShell command that downloads and runs a script; open the script address in a browser first, or use the Scoop route that [lilbee’s site](https://lilbee.sh) lists.',
      '**Installing OpenRAG without WSL 2.** The [quickstart](https://docs.openr.ag/quickstart) says Windows requires WSL, and the [Windows guide](https://docs.openr.ag/install-windows) says OpenRAG is not compatible with nested virtualization, so do not install it inside a Windows virtual machine.',
      '**Starting PrivateGPT before the model server.** [Its README](https://github.com/zylon-ai/private-gpt) says it needs a running OpenAI-compatible server, so start Ollama or another server first and point PrivateGPT at it.',
      '**Starting with an old Python.** The libraries list Python 3.11 or newer, so check your version inside the virtual environment before you install anything.',
      '**Indexing folders you should not index.** A framework reads whatever folder you point it at, including client documents and personal notes, and DocsGPT’s start command asks who should be able to reach it according to its [README](https://github.com/arc53/DocsGPT); answer that on purpose, keep the index on your own PC and check access before you share it. This page is general information, not security or legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local RAG framework for Windows?', a: 'It depends on how you want to install it and how much you want to code. lilbee is the one-install pick, DocsGPT installs with a PowerShell script and runs in Docker, PrivateGPT installs with uv on top of a model server such as Ollama, and txtai, CocoIndex and Haystack are the Python libraries to build on. The picks above give the reason for each.' },
      { q: 'Do I need WSL on Windows for a RAG framework?', a: 'Of these nine picks, OpenRAG and RagLeap Core are the ones whose makers name WSL. OpenRAG’s quickstart says Windows requires it, its Windows guide lists WSL 2 with Ubuntu and Docker Desktop, and RagLeap Core’s README says Docker Desktop needs WSL 2. The maker pages of the other picks give Windows routes with Scoop, PowerShell, uv, pip or Docker instead.' },
      { q: 'Do I need Docker on Windows for a RAG framework?', a: 'DocsGPT’s one-command installer requires Docker, and a pip install is also documented (Python 3.12 or newer plus your own PostgreSQL and Redis). OpenRAG needs Docker Desktop with WSL integration, and Vespa needs Docker Desktop or Podman Desktop running with at least 4 GB of RAM. lilbee, PrivateGPT, txtai, CocoIndex and Haystack list non-container installs, and Haystack also describes Docker images as an option. RagLeap Core needs Docker Desktop with WSL 2.' },
      { q: 'Which Python version do RAG libraries need on Windows?', a: 'txtai says 3.11+, Haystack lists 3.11 or newer on PyPI, CocoIndex lists 3.11 to 3.13, PrivateGPT’s README installs with Python 3.11, and OpenRAG’s quickstart lists 3.13. Use a separate virtual environment for each project so the versions do not clash.' },
      { q: 'What is the difference between a RAG framework and a vector database?', a: 'A framework loads files, splits them, creates embeddings, retrieves passages and calls a model, while a vector database stores the embeddings and finds the closest ones. [LangChain’s RAG page](https://docs.langchain.com/oss/python/langchain/rag) describes a vector store as the part that persists document chunks and their embeddings. Vespa sits between the two, and the [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide compares vector databases.' },
      { q: 'Can these tools use local models on Windows?', a: 'Yes, in different ways. txtai’s README names llama.cpp, lilbee runs models itself and lists Vulkan and CUDA builds for Windows, PrivateGPT and DocsGPT connect to a model server such as Ollama, and OpenRAG’s quickstart uses an OpenAI key. The Runs column shows Local or Hybrid, and a Hybrid tool can also call online models.' },
      { q: 'Which of these RAG frameworks are free?', a: 'lilbee, PrivateGPT, OpenRAG, txtai, Vespa and Haystack are listed as free, and DocsGPT and CocoIndex as freemium because their makers mention paid options. A hosted model provider can charge for its own API, and OpenRAG’s quickstart uses an OpenAI key, so check which model you connect. RagLeap Core is listed as free too.' },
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
      '[Best Local RAG Frameworks for Mac](/power-local-llm/best-local-rag-frameworks-for-mac) and [for Linux](/power-local-llm/best-local-rag-frameworks-for-linux): the sibling lists for the other computers.',
      '[Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and [Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): finished apps instead of frameworks.',
      '[Best Local AI Search Apps for Windows](/power-local-llm/best-local-ai-search-apps-for-windows): search over your files, mail and notes without writing code.',
      '[Best Local Embedding Models for RAG](/power-local-llm/best-embedding-models-local-rag): choosing the embedding model that every framework above needs.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Retrieval-augmented generation', 'Microsoft Windows', 'Python'],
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
  slug: 'best-local-rag-frameworks-for-windows',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-rag-tools',
  roundup: { cats: ['rag-frameworks'], plat: 'win', include: ['privategpt', 'langchain'], exclude: ['longmemory', 'vane', 'surfsense'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
