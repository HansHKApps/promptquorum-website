import type { ListCopy, ListSpec } from '../list-spec'
import { copy as de } from './best-local-rag-frameworks-for-linux/de'
import { copy as fr } from './best-local-rag-frameworks-for-linux/fr'
import { copy as ja } from './best-local-rag-frameworks-for-linux/ja'
import { copy as zh } from './best-local-rag-frameworks-for-linux/zh'
import { copy as es } from './best-local-rag-frameworks-for-linux/es'
import { copy as pt } from './best-local-rag-frameworks-for-linux/pt'
import { copy as ar } from './best-local-rag-frameworks-for-linux/ar'
import { copy as ko } from './best-local-rag-frameworks-for-linux/ko'

// Sub-list of best-local-rag-tools (cluster local-llms, URL /local-llms/best-local-rag-tools): "which RAG framework should I install on Linux?"
// RAG frameworks = libraries, engines and servers you build on or run yourself. Ready-made apps belong to the local AI apps for Linux list.
// Picks chosen for Linux: CPU architecture, Docker and hardware needs, install route (AUR, Flatpak, Snap, Nix, uv, Docker Compose, install script); each checked on the maker's own page on 2026-12-26.
// RAGFlow's review is in the EDIT group of src/data/seo-holdout.json (not a hold page); this page only links to it.
export const en: ListCopy = {
  title: 'Best Local RAG Frameworks for Linux: 9 Picks to Install and Build On',
  seoTitle: 'Best Local RAG Frameworks for Linux: 9 Picks to Install',
  metaDescription: 'Nine RAG frameworks for Linux: lilbee, PrivateGPT, DocsGPT, RAGFlow, Dify and more, with install route, Docker need, CPU architecture and licence.',
  twitterDescription: 'Which RAG framework should you install on Linux? Nine picks sorted by install route, Docker need, hardware and CPU architecture, with facts from each maker’s own page.',
  intro: 'Nine tools cover the main ways to build question answering over your own files on Linux: {app:ragleap-core}, {app:lilbee}, {app:privategpt}, {app:docsgpt}, {app:ragflow}, {app:dify}, {app:maxkb}, {app:onyx} and {app:cocoindex}. This list is for RAG frameworks, which means libraries, engines and servers you build on or run yourself; for a ready-made app, use the [local AI apps for Linux list](/power-local-llm/best-local-ai-apps-for-linux). The wider [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide compares chat apps, frameworks and vector databases for any computer. Install routes come from each maker’s page, and the table at the end lists all {N} Linux tools in the directory that are tagged as RAG frameworks.',
  audience: 'Linux users who want to build or run retrieval over their own documents with models on their own machine or server',
  readTime: '8 min read',
  primaryTerm: 'local RAG frameworks for Linux',
  targetKeywords: ['rag framework linux', 'local rag linux', 'rag ubuntu', 'open source rag framework linux', 'self hosted rag linux', 'private rag linux ollama', 'ragflow linux', 'dify linux docker'],
  leadAnswerBlock: '**Start with lilbee if you want retrieval from one Linux install, with PrivateGPT if you already run Ollama, or with RAGFlow, Dify, MaxKB or Onyx if you want a self-hosted server.** Check first which CPU architecture the maker lists and whether Docker is required.',
  quickAnswer: {
    question: 'What is the best local RAG framework for Linux?',
    answer: 'It depends on whether you want a program, a library or a server. lilbee is the one-install pick for x86_64, PrivateGPT installs with uv on top of a model server such as Ollama, DocsGPT runs in Docker, RAGFlow, Dify, MaxKB and Onyx are self-hosted servers, and CocoIndex is the Python library to build on.',
    bullets: [
      'One install on x86_64 Linux: lilbee. uv plus your own model server: PrivateGPT.',
      'A Docker-based document-answer server: DocsGPT. Servers started with Docker Compose: RAGFlow and Dify.',
      'A knowledge-base server with a single docker run command: MaxKB. A team search assistant with an install script: Onyx.',
      'A Python library that keeps an index current: CocoIndex, which lists glibc 2.28 or newer on x86_64 or arm64.',
      'A finished app rather than a framework: see the [local AI apps for Linux list](/power-local-llm/best-local-ai-apps-for-linux).',
    ],
  },
  tldr: {
    title: 'TL;DR',
    one: 'Nine Linux RAG tools are picked by install route, CPU architecture, Docker and hardware needs and how much you want to code, with install facts read from each maker’s own page.',
    plain: 'RAG (retrieval-augmented generation) means a model answers from passages found in your own files instead of from memory alone. A framework is the toolkit that cuts files into passages, indexes them and hands the best ones to a model. “Local” means the model and the index run on your own machine or server; several tools can also call online models, so check the Runs column.',
    items: [
      'One install with many Linux routes: {app:lilbee}. uv plus your own model server: {app:privategpt}. A Docker-based server: {app:docsgpt}.',
      'Servers you deploy with Docker: {app:ragflow}, {app:dify}, {app:maxkb} and {app:onyx}. A Python library that follows changing files: {app:cocoindex}.',
      'Architecture: {app:lilbee} lists Linux builds for x86_64 only, and {app:cocoindex} lists x86_64 and arm64.',
      'Hardware: {app:ragflow} recommends 4 CPU cores, 16 GB of RAM and 50 GB of free disk, and {app:dify} lists at least 2 CPU cores and 4 GiB of RAM.',
      'A finished app rather than a framework has its own list: see the [local AI apps for Linux list](/power-local-llm/best-local-ai-apps-for-linux).', 'A Docker Engine server with approval-gated assistants: {app:ragleap-core}.',
    ],
  },
  which: {
    title: 'Pick by Install Route and by Program, Library or Server',
    text: '**Decide first whether you want a program, a library or a server you deploy for others, then check the CPU architecture, Docker and hardware needs.** This page covers Linux only; the [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide has the full spread, and each line below names the tool to try first.',
    items: [
      '**Retrieval from one install on x86_64:** {app:lilbee}. **uv plus your own model server such as Ollama:** {app:privategpt}.',
      '**A Docker-based document-answer server:** {app:docsgpt}. **Deep document parsing on a Docker host with spare resources:** {app:ragflow}.',
      '**Workflows and a knowledge base in one server:** {app:dify}. **A knowledge-base server with one docker run command:** {app:maxkb}. **Search across a team’s connected apps:** {app:onyx}.',
      '**You write Python and your files change often:** {app:cocoindex}.',
      '**A finished app instead of a framework:** the [local AI apps for Linux list](/power-local-llm/best-local-ai-apps-for-linux). **Another computer:** the [Mac](/power-local-llm/best-local-rag-frameworks-for-mac) and [Windows](/power-local-llm/best-local-rag-frameworks-for-windows) framework lists.', '**Referenced document answers plus approved actions on a Docker host:** {app:ragleap-core}.',
    ],
  },
  picks: [
    {
      slug: 'lilbee',
      role: 'One Executable With Retrieval Built In, With Many Linux Install Routes',
      bestFor: 'Retrieval from one install',
      why: '**lilbee is a free, MIT-licensed local search engine over your files that runs its own models and answers with citations from a single executable.** [The maker’s site](https://lilbee.sh) lists Linux installs through the AUR, Flatpak, Snap, Nix, Docker, Homebrew, an install script and a standalone binary, and offers CUDA builds for NVIDIA cards and ROCm builds for AMD cards.',
      skip: 'Skip it if you run Linux on arm64, because [the maker’s site](https://lilbee.sh) lists Linux builds for x86_64 only. The site also says the ROCm pack needs the NUMA library, offers separate compatibility builds for CPUs without AVX2, and says every release is a pre-release.',
    },
    {
      slug: 'privategpt',
      role: 'uv-Installed API Layer on Your Own Model Server',
      bestFor: 'uv install, Ollama setup',
      why: '**PrivateGPT is an Apache-2.0 API layer for applications on local models, with retrieval and citations among its listed features.** Its [README](https://github.com/zylon-ai/private-gpt) gives a Linux install with uv and Python 3.11, says you need a running OpenAI-compatible model server with Ollama as the easiest start, and serves a web interface on localhost.',
      skip: 'Skip it if you want one program that also runs the model: [the README](https://github.com/zylon-ai/private-gpt) says PrivateGPT does not run models itself and connects to a server you set up. Its Ollama example also pulls a large chat model and an embedding model, so check your disk space first.',
    },
    {
      slug: 'docsgpt',
      role: 'Docker-Based Document Answers Installed With One Command',
      bestFor: 'Docker server, cited answers',
      why: '**DocsGPT is an MIT-licensed, self-hosted tool for document answers with citations and agents.** Its [README](https://github.com/arc53/DocsGPT) gives a one-line install script for macOS and Linux that checks for Docker, adds a docsgpt command and starts it, then asks who should be able to reach it and which model to use; the README lists local models through Ollama, vLLM and other OpenAI-compatible servers.',
      skip: 'Skip it if you do not want the Docker route: the one-command installer needs Docker (the [maker’s homepage](https://www.docsgpt.cloud) says “One command, Docker required”), while the [pip install page](https://docs.docsgpt.cloud/Deploying/Pip-Install) lists Python 3.12 or newer plus your own PostgreSQL and Redis instead. The homepage also lists paid cloud, managed and on-premises options next to the free self-hosted edition, and the directory lists DocsGPT as freemium.',
    },
    {
      slug: 'ragflow',
      role: 'Document-Understanding RAG Server Run With Docker Compose',
      bestFor: 'Deep document parsing, Docker host',
      why: '**RAGFlow is an Apache-2.0 server for document understanding in RAG that you run with Docker.** Its [README](https://github.com/infiniflow/ragflow) lists Docker 24.0.0 or newer and Docker Compose v2.26.1 or newer, and says that if you use Elasticsearch you set vm.max_map_count to at least 262144 on the Docker host.',
      skip: 'Skip it if you want a small install: the README gives a recommended starting configuration of 4 CPU cores, 16 GB of RAM and 50 GB of free disk, and says local models and other optional components may need more. It does not mention Ollama; after sign-in you add a chat model, an embedding model and a reranker with a model name, service address and API key.',
    },
    {
      slug: 'dify',
      role: 'Workflow and Knowledge-Base Platform Started With Docker Compose',
      bestFor: 'Workflows with a knowledge base',
      why: '**Dify is a workflow and agent platform with a knowledge-base feature, released under the Dify Open Source License.** Its [README](https://github.com/langgenius/dify) describes that licence as based on Apache 2.0 with additional conditions, lists at least 2 CPU cores and 4 GiB of RAM plus a running Docker daemon, Docker Compose v2.35.0 or newer and OpenSSL, and starts the stack with Docker Compose.',
      skip: 'Skip it if you need a standard open-source licence: the README says the licence has additional conditions and does not list them, so read the terms before you build on it. The README also names no operating system and does not mention Ollama, and the directory lists Dify as freemium.',
    },
    {
      slug: 'maxkb',
      role: 'Knowledge-Base Server Started With One Docker Command',
      bestFor: 'One docker run, knowledge base',
      why: '**MaxKB is a GPL-3.0 platform that turns documents, images and tables into a private, queryable knowledge base.** Its [README](https://github.com/1Panel-dev/MaxKB) describes RAG pipelines with automated parsing, chunking and vectorization, installs with a single docker run command that serves a web interface on port 8080, and states no operating system or hardware requirements.',
      skip: 'Skip it if a GPLv3 licence does not suit your project, because [the README](https://github.com/1Panel-dev/MaxKB) names the GNU General Public License version 3. The README lists default admin credentials, so change them before anyone else can reach port 8080, and its text does not name the local model runtimes it supports.',
    },
    {
      slug: 'onyx',
      role: 'Team Search and RAG Assistant With an Install Script',
      bestFor: 'Team search over connected apps',
      why: '**Onyx is a self-hosted knowledge layer for teams, and its Community Edition is available under the MIT licence.** The [README](https://github.com/onyx-dot-app/onyx) shows a one-line install script, lists Docker and Kubernetes deployments, offers a Standard mode and a lighter Lite mode that needs under 1 GB of memory but, according to the README, cannot index documents, and says it supports self-hosted model providers such as Ollama, LiteLLM and vLLM.',
      skip: 'Skip it if you want only open-source features: the README describes an Enterprise Edition with extra features next to the MIT-licensed Community Edition. It gives no memory figure for Standard mode and names no operating system, and the directory lists Onyx as freemium.',
    },
    {
      slug: 'cocoindex',
      role: 'Keeps the Index Current as Your Files Change',
      bestFor: 'Indexes that follow changing files',
      why: '**CocoIndex is an Apache-2.0 Python framework for incremental indexing: it reprocesses only the inputs that changed, so an index of your documents stays current.** [The install page](https://cocoindex.io/docs/getting_started/installation) lists Python 3.11 to 3.13 and Linux on x86_64 or arm64 with glibc 2.28 or newer, and the [README](https://github.com/cocoindex-io/cocoindex) shows a retrieval pipeline over PDFs with a vector index.',
      skip: 'Skip it if you want a finished question-answering tool: it prepares and updates the index, and the README’s example list includes a PDF-to-RAG-index pipeline and a code-embedding example that uses sentence-transformers, not a bundled chat model. [The homepage](https://cocoindex.io) also mentions a paid Plus offering next to the open-source framework, and the directory lists it as freemium.',
    },
    { slug: 'ragleap-core', role: 'Server for Document Answers With Approval-Gated Assistants', bestFor: 'Referenced answers plus actions',
      why: '**RagLeap Core is an MIT-licensed server you host yourself that, according to its README, answers from your own documents and refers to the source file.** The [README](https://github.com/ragleap/ragleap-core) lists hybrid search, assistants whose actions wait for your approval, a local Ollama option and the retrieval engine as the ragleap-rag Python package.',
      skip: 'Skip it if you want an install the maker has verified on a Linux desktop: it needs Docker Engine, and the README says Linux desktops have not been verified yet. The default setup uses a cloud model, so choose Ollama if text should stay on your server.' },
  ],
  table: {
    title: 'Comparison of the 9 Picks',
    text: 'Read across a row to compare one tool, or down a column to compare one fact. Click a name to open its PromptQuorum review. All facts in the table come from the directory records.',
  },
  how: {
    title: 'Choose by CPU Architecture, Docker and Hardware Needs, Install Route and Where the Model Runs',
    items: [
      '**Check the CPU architecture first.** The [lilbee site](https://lilbee.sh) lists Linux builds for x86_64 only, and the [CocoIndex install page](https://cocoindex.io/docs/getting_started/installation) lists x86_64 and arm64 with glibc 2.28 or newer; for the server-style picks, check the maker’s image or package list for your architecture.',
      '**Check Docker and hardware.** The [RAGFlow README](https://github.com/infiniflow/ragflow) lists Docker 24.0.0 and Compose v2.26.1 or newer with a recommended 4 CPU cores, 16 GB of RAM and 50 GB of free disk, the [Dify README](https://github.com/langgenius/dify) lists 2 CPU cores, 4 GiB of RAM and Compose v2.35.0 or newer, and DocsGPT’s one-command installer requires Docker, while its pip install lists Python 3.12 or newer with your own PostgreSQL and Redis.',
      '**Pick the install route you will actually keep up.** lilbee lists the AUR, Flatpak, Snap, Nix, Docker, Homebrew, a script and a binary, PrivateGPT installs with uv, MaxKB with one docker run command, Onyx with an install script, and CocoIndex with pip.',
      '**Decide where the model runs.** PrivateGPT needs a running OpenAI-compatible model server such as Ollama, DocsGPT and Onyx list Ollama, vLLM and other servers, RAGFlow and Dify have you add model providers, and the Runs column shows Local or Hybrid.',
      '**Plan for the extras a maker’s page names.** RAGFlow’s README sets vm.max_map_count for Elasticsearch, lilbee’s ROCm pack needs the NUMA library, and lilbee downloads a CUDA engine pack when it finds a usable NVIDIA driver.',
      '**Test on your own files.** PromptQuorum did not run or benchmark these tools, so index a small folder first and compare the answers with the source passages.',
    ],
  },
  all: {
    title: 'All {N} Linux RAG Frameworks in the Directory',
    text: 'This table lists every tool with a PromptQuorum review that is tagged RAG frameworks and whose record lists Linux under platforms, plus PrivateGPT, LangChain and RAGFlow, which the directory files under other tags. It also contains self-hosted platforms and apps where the setup is Docker or a desktop installer rather than a library, so read the Runs column and the review. The records, not PromptQuorum tests, give platform and licence, and the table fills itself from the directory, so new tools appear without a manual edit.',
  },
  method: {
    title: 'How We Chose',
    content: [
      'Price, licence, platforms, where the work runs and the last update date are stored once, in each tool’s directory record. This page reads them from there, so it cannot disagree with the tool’s review. A licence named here covers the software itself; the models and embedding files you use with it carry their own licences.',
      'The picks follow each maker’s install page, README or homepage, linked in the picks, including the CPU architecture, Docker, hardware and kernel-setting limits they state. Where a maker’s page names no operating system, the pick says so instead of guessing. PromptQuorum did not run or benchmark these tools for this list, so it makes no claim about answer quality or speed.',
      'A tool is only listed with its own PromptQuorum review. Tools with no dated update are shown without a date, never as “no update”.',
    ],
  },
  mistakes: {
    title: 'Common Mistakes',
    items: [
      '**Choosing a framework when you need an app.** The tools here are built to be installed, deployed and coded against; if you want a window where you drop files and ask questions, use the [local AI apps for Linux list](/power-local-llm/best-local-ai-apps-for-linux).',
      '**Running an install script you have not read.** lilbee, DocsGPT and Onyx each give a one-line command that downloads a script and runs it in a shell, and PrivateGPT’s README does the same for uv; open the script address first, or use a package route such as the AUR, Flatpak or Nix routes that [lilbee’s site](https://lilbee.sh) lists.',
      '**Forgetting the host setting for Elasticsearch.** [RAGFlow’s README](https://github.com/infiniflow/ragflow) says to set vm.max_map_count to at least 262144 on the Docker host if you use Elasticsearch, so set it before you start the containers.',
      '**Leaving the default admin login in place.** [MaxKB’s README](https://github.com/1Panel-dev/MaxKB) lists default admin credentials, so change them before the web interface on port 8080 is reachable from other machines.',
      '**Starting PrivateGPT before the model server.** [Its README](https://github.com/zylon-ai/private-gpt) says it needs a running OpenAI-compatible server, so start Ollama or another server first and point PrivateGPT at it.',
      '**Indexing folders you should not index.** A framework reads whatever folder you point it at, including client documents and personal notes, and DocsGPT’s start command asks who should be able to reach it according to its [README](https://github.com/arc53/DocsGPT); answer that on purpose, keep the index on your own machine and check access before you share it. This page is general information, not security or legal advice.',
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    faqs: [
      { q: 'What is the best local RAG framework for Linux?', a: 'It depends on whether you want a program, a library or a server. lilbee is the one-install pick for x86_64, PrivateGPT installs with uv on top of a model server such as Ollama, DocsGPT runs in Docker, RAGFlow, Dify, MaxKB and Onyx are self-hosted servers, and CocoIndex is the Python library to build on. The picks above give the reason for each.' },
      { q: 'Do these frameworks run on arm64 Linux?', a: 'The makers answer differently. lilbee lists Linux builds for x86_64 only, and CocoIndex lists x86_64 or arm64 with glibc 2.28 or newer. For the server-style picks, check the maker’s image or package list for your architecture before you plan on it.' },
      { q: 'Do I need Docker on Linux for a RAG framework?', a: 'DocsGPT’s one-command installer requires Docker, and a pip install is also documented (Python 3.12 or newer plus your own PostgreSQL and Redis). RAGFlow lists Docker 24.0.0 or newer and Compose v2.26.1 or newer, Dify lists a running Docker daemon and Compose v2.35.0 or newer, MaxKB installs with a docker run command, and Onyx lists Docker and Kubernetes deployments. lilbee, PrivateGPT and CocoIndex list installs without a container, and lilbee also offers Docker images. RagLeap Core needs Docker Engine on Linux.' },
      { q: 'How much hardware do these servers need?', a: 'RAGFlow’s README recommends a starting configuration of 4 CPU cores, 16 GB of RAM and 50 GB of free disk, Dify’s README lists at least 2 CPU cores and 4 GiB of RAM, and Onyx’s README says its Lite mode needs under 1 GB of memory but does not index documents. Local models need resources on top of that, as RAGFlow’s README notes.' },
      { q: 'What is the difference between a RAG framework and a vector database?', a: 'A framework loads files, splits them, creates embeddings, retrieves passages and calls a model, while a vector database stores the embeddings and finds the closest ones. [LangChain’s RAG page](https://docs.langchain.com/oss/python/langchain/rag) describes a vector store as the part that persists document chunks and their embeddings. The [Best Local RAG Tools](/local-llms/best-local-rag-tools) guide compares vector databases.' },
      { q: 'Can these tools use local models on Linux?', a: 'Yes, in different ways. lilbee runs models itself with CUDA or ROCm builds, PrivateGPT and DocsGPT connect to a model server such as Ollama, Onyx lists Ollama, LiteLLM and vLLM, and RAGFlow and Dify have you add model providers. The Runs column shows Local or Hybrid, and a Hybrid tool can also call online models.' },
      { q: 'Which of these RAG frameworks are free?', a: 'lilbee, PrivateGPT and RAGFlow are listed as free, and DocsGPT, Dify, MaxKB, Onyx and CocoIndex as freemium; DocsGPT, Onyx and CocoIndex mention paid or enterprise options on their own pages. A hosted model provider can charge for its own API, so check which model you connect. RagLeap Core is listed as free too.' },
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
      '[Best Local RAG Frameworks for Mac](/power-local-llm/best-local-rag-frameworks-for-mac) and [for Windows](/power-local-llm/best-local-rag-frameworks-for-windows): the sibling lists for the other computers.',
      '[Best Local AI Apps for Linux](/power-local-llm/best-local-ai-apps-for-linux) and [Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag): finished apps instead of frameworks.',
      '[Best Local Embedding Models for RAG](/power-local-llm/best-embedding-models-local-rag): choosing the embedding model that every framework above needs.',
    ],
  },
  breadcrumbHome: 'Home',
  aboutTerms: ['Retrieval-augmented generation', 'Linux', 'Python'],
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
  slug: 'best-local-rag-frameworks-for-linux',
  theme: 'RAG & Document Chat',
  publishDate: '2026-12-26',
  nextRefreshDue: '2027-06-26',
  parentSlug: 'best-local-rag-tools',
  roundup: { cats: ['rag-frameworks'], plat: 'linux', include: ['privategpt', 'langchain', 'ragflow'], exclude: ['longmemory', 'vane', 'surfsense'] },
  guideSlug: 'local-llm-knowledge-retrieval-compared',
  copy: { en, de, fr, ja, zh, es, pt, ar, ko },
}
