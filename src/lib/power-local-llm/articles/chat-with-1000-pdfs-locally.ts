// Power Local LLM — Chat With 1000+ PDFs Locally: Scaling RAG Beyond Toy Examples
// Slug: chat-with-1000-pdfs-locally
// Complete localization: EN, DE, FR, JA, ZH, ES, KO, PT, AR

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-en.webp',
    title: 'Chat With 1000+ PDFs Locally: Scaling RAG Beyond Toy Examples',
    seoTitle: 'Chat With 1000+ PDFs Locally 2026: Scaling Local RAG Architecture',
    intro: 'A decision guide for personal document collections of 1,000 to 10,000+ files: research libraries, legal archives, internal wikis. It compares four local setups (AnythingLLM, LlamaIndex, Ollama with ChromaDB, Ollama with Qdrant), explains hybrid search, reranking and metadata filtering, and shows how to estimate storage and test retrieval quality on your own files.',
    metaDescription: 'Scale local RAG to 1,000-10,000+ PDFs: compare AnythingLLM, LlamaIndex, ChromaDB and Qdrant, add hybrid search and reranking, and estimate vector storage.',
    twitterDescription: 'Chat with thousands of PDFs on your own machine: which stack to pick, when to add hybrid search and a reranker, and how much storage the vectors need.',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: 'Power users, researchers, lawyers and developers with personal document collections of 1,000-10,000+ files whose default RAG settings no longer return the right passages.',
    readTime: '14 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'local RAG at scale',
    targetKeywords: [
      'chat with 1000 pdfs locally',
      'local rag scaling',
      'rag for thousands of documents',
      'hierarchical retrieval local',
      'hybrid search bm25 vector local',
      'local rag 10000 documents',
    ],
    leadAnswerBlock: '**To chat with more than 1,000 PDFs locally, improve retrieval before you buy hardware: (1) hybrid search (BM25 keyword search plus vectors), (2) a reranker over the top candidates, (3) metadata filters that narrow the search, and for very large collections (4) a summary index above the chunk index. As a rule of thumb, start with AnythingLLM up to about 1,000 documents, LlamaIndex for 1,000-5,000, your own Ollama + ChromaDB script for 5,000-10,000, and Ollama + Qdrant beyond that.**',
    quickAnswerTop: {
      en: {
        question: 'How do I build a local RAG system that handles 1,000 to 10,000+ PDFs?',
        answer: 'Pick the setup by collection size. These tiers are our rule of thumb, not benchmark results: AnythingLLM (up to about 1,000 documents), LlamaIndex with a summary index (1,000-5,000), Ollama + ChromaDB with your own keyword search and reranker (5,000-10,000), Ollama + Qdrant with hybrid queries and metadata filters (10,000+). The usual problem at scale is retrieval quality: more documents mean more passages that look similar to your question. Hybrid search, reranking and metadata filtering address that.',
        bullets: [
          'Choose the simplest setup that handles your document count',
          'Raw vectors are small: 100,000 chunks at 768 dimensions are about 300 MB before index overhead',
          'Indexing time depends on your hardware and PDFs: time a batch of 100 files and multiply',
          'Add hybrid search when exact terms such as case numbers or part numbers get missed',
          'A reranker helps when the right document is found but the wrong passage is quoted',
          'Scanned PDFs need OCR before any of this works',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Why Default RAG Breaks Past 1,000 Documents',
        anchor: '#why-defaults-break',
      },
      {
        label: 'Architecture Decision Tree',
        anchor: '#decision-tree',
      },
      {
        label: 'Architecture Comparison Table',
        anchor: '#architecture-comparison',
      },
      {
        label: 'Option 1: AnythingLLM Tuned (100-1k docs)',
        anchor: '#option-anythingllm',
      },
      {
        label: 'Option 2: LlamaIndex Local (1k-5k docs)',
        anchor: '#option-llamaindex',
      },
      {
        label: 'Option 3: Ollama + ChromaDB Custom (5k-10k docs)',
        anchor: '#option-chromadb',
      },
      {
        label: 'Option 4: Ollama + Qdrant Production (10k+ docs)',
        anchor: '#option-qdrant',
      },
      {
        label: 'Hybrid Search: BM25 + Vector',
        anchor: '#hybrid-search',
      },
      {
        label: 'Reranking: The Top-N Refinement Pass',
        anchor: '#reranking',
      },
      {
        label: 'Metadata Filtering for Large Collections',
        anchor: '#metadata-filtering',
      },
      {
        label: 'Hierarchical Retrieval Patterns',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: 'How to Benchmark Your Own Collection',
        anchor: '#benchmarks',
      },
      {
        label: 'Storage Sizing and Hardware Requirements',
        anchor: '#storage-hardware',
      },
      {
        label: 'Incremental Indexing and Deduplication',
        anchor: '#incremental-indexing',
      },
      {
        label: 'Monitoring RAG Quality at Scale',
        anchor: '#monitoring',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Related Reading',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**The main problem at scale is finding the right passage:** more documents mean more near-matches that crowd out the one you need.',
          '**Pick by collection size (rule of thumb):** AnythingLLM up to about 1,000 documents; LlamaIndex for 1,000-5,000; Ollama + ChromaDB for 5,000-10,000; Ollama + Qdrant for 10,000+.',
          '**Three upgrades to try, in order:** hybrid search (BM25 + vector), a reranker over the top candidates, metadata filtering.',
          '**Vector storage is modest:** 100,000 chunks with 768-dimensional embeddings are about 300 MB of raw vectors. Text, index structures and backups add to that.',
          '**Measure indexing time yourself:** it varies widely with GPU, CPU, PDF layout and OCR. Index 100 files first.',
          '**Changing the embedding model means re-indexing everything.** Test your embedder on a sample before you index 10,000 documents.',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: 'Why Default RAG Breaks Past 1,000 Documents',
        content: '**A setup that works on 20 PDFs can give weak answers on 5,000, even when nothing is broken.** The index now holds many passages that look alike, and default settings pass only a handful of them to the model.',
        items: [
          '**Near-duplicates crowd the results:** thousands of similar contracts or papers compete for the same few slots.',
          '**Vector search alone can miss exact terms:** embeddings are weak at telling apart identifiers such as "Section 230(c)(1)" and "Section 9". Keyword search (BM25) matches them literally.',
          '**Few context snippets:** AnythingLLM, for example, sends 4 snippets per query by default. If the best passage ranks 12th, the model never sees it.',
          '**No metadata filtering:** a question about one author or one year still searches every chunk.',
          '**Chunks that cut ideas apart:** very small chunks or very little overlap split clauses and arguments across boundaries.',
          '**Mixed embeddings:** vectors from two different embedding models are not comparable. Keep one model per index.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'There is no fixed chunk count at which retrieval fails. It depends on how similar your documents are, how you phrase questions and which settings you use. Test with your own questions (see the monitoring section).',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Architecture Decision Tree: Pick by Corpus Size First',
        content: '**Choose the simplest setup that handles your document count.** Adding a reranker or metadata filters later is manageable; moving to a different vector store means re-indexing.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'The simplest way to chat with up to about 1,000 PDFs locally is AnythingLLM Desktop with a local model through Ollama: no code, drag and drop, with an optional reranking setting.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as four sizes. A desktop app for a few hundred to a thousand files. A short Python script with LlamaIndex for a few thousand. Your own script with a vector database plus keyword search above that. A dedicated database server (Qdrant) when you pass ten thousand.',
          },
        ],
        items: [
          '**Up to about 1,000 documents:** AnythingLLM Desktop. No code. See [the step-by-step guide](/power-local-llm/local-rag-on-your-pdfs-step-by-step).',
          '**1,000-5,000:** LlamaIndex with a DocumentSummaryIndex and a VectorStoreIndex, Ollama for the model and embeddings.',
          '**5,000-10,000:** your own Python stack with Ollama, ChromaDB, a BM25 index (for example [Tantivy](https://github.com/quickwit-oss/tantivy)) and the BGE-reranker-v2-m3 reranker.',
          '**10,000+:** Ollama + [Qdrant](https://qdrant.tech/documentation/) with dense and sparse vectors, payload filters and a reranker.',
          '**Several users:** put Open WebUI or a small FastAPI service in front. You then also need accounts, access rules and rate limits.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If your collection grows quickly, consider starting one tier higher so you do not have to move your data later.',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: 'Architecture Comparison Table',
        content: '**The four setups differ mainly in how much you build yourself.** Document ranges are editorial rules of thumb. Features come from each project\'s code and documentation. All five projects named here (AnythingLLM, LlamaIndex, ChromaDB, Qdrant, Ollama) had repository activity within the three months before this page was last updated.',
        columns: [
          'Setup',
          'Effort',
          'Hybrid search',
          'Reranking',
          'Rough fit',
        ],
        rows: [
          {
            Setup: 'AnythingLLM',
            Effort: 'No code',
            'Hybrid search': 'No built-in option found',
            Reranking: 'Built-in option (LanceDB)',
            'Rough fit': 'Up to ~1,000 docs',
          },
          {
            Setup: 'LlamaIndex',
            Effort: 'Short Python script',
            'Hybrid search': 'Via retriever add-ons',
            Reranking: 'Via add-ons',
            'Rough fit': '1,000-5,000',
          },
          {
            Setup: 'Ollama + ChromaDB',
            Effort: 'Your own Python stack',
            'Hybrid search': 'Add your own BM25',
            Reranking: 'Add your own',
            'Rough fit': '5,000-10,000',
          },
          {
            Setup: 'Ollama + Qdrant',
            Effort: 'Python + Docker',
            'Hybrid search': 'Built in (sparse + dense)',
            Reranking: 'Add your own',
            'Rough fit': '10,000+',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: 'Option 1: AnythingLLM Tuned (100-1,000 docs)',
        content: '**The easiest option: a desktop app that reads PDF, DOCX and Markdown files, stores vectors in LanceDB and works with Ollama.** Its latest release when checked was [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases) (December 11, 2026).',
        items: [
          '**Model:** for example Qwen3 8B through Ollama (`ollama pull qwen3:8b`, about 5 GB download). With much more memory, `qwen3:30b` (about 19 GB) is an option.',
          '**Embedder:** the built-in default is all-MiniLM-L6-v2, a small model. Try `nomic-embed-text` through Ollama and compare on your own questions.',
          '**Reranking:** in the workspace\'s vector database settings, switch the search preference to the accuracy-optimized (reranking) option. It is slower, and it works with the default LanceDB store.',
          '**Chunking:** set in the text splitter settings. The size is counted in characters, and the default overlap is small (20). Try a larger overlap such as 200 before indexing everything.',
          '**Context snippets:** raise the default of 4 to 6-8 if answers miss information.',
          '**Separate workspaces** for unrelated material (papers, contracts, notes) keep unrelated passages out of the results.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'We found no built-in keyword (BM25) hybrid search in AnythingLLM. If searches for exact identifiers keep failing with reranking switched on, that is a reason to move to a stack with hybrid search.',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: 'Option 2: LlamaIndex Local (1,000-5,000 docs)',
        content: '**LlamaIndex lets you build summary-first retrieval and query routing in a short Python script, with Ollama running the models on your machine.**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**Install:** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama`, then `ollama pull qwen3:8b` and `ollama pull nomic-embed-text`.',
          '**Summary index:** DocumentSummaryIndex writes a summary per document at index time, so retrieval can pick documents first and passages second. This uses the language model on every document and takes a long time on large collections.',
          '**Query routing:** RouterQueryEngine can send overview questions to the summary index and detail questions to the chunk index.',
          '**Sentence-window retrieval:** returns a matching sentence together with the sentences around it, useful for legal and academic text.',
          '**Persistence:** `index.storage_context.persist(persist_dir=...)` saves an index so you do not rebuild it on each start.',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: 'Option 3: Custom Ollama + ChromaDB (5,000-10,000 docs)',
        content: '**With your own stack you control each retrieval step: ChromaDB for vectors and metadata, a separate keyword index and a reranker.**',
        items: [
          '**Parts:** Ollama, ChromaDB, a BM25 index such as Tantivy, and [BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) (Apache 2.0, weights about 2.3 GB).',
          '**Hybrid retrieval:** Chroma\'s documentation describes its built-in hybrid Search API as a Chroma Cloud feature, so for a local setup run BM25 separately and merge the two result lists yourself.',
          '**Metadata:** store `source_filename`, `page_number`, `document_type`, `author` and `year` with each chunk, then filter with `where={"document_type": "contract"}`.',
          '**Batching:** embed and insert chunks in batches. A GPU speeds up both embedding and reranking considerably.',
          '**Backup:** local Chroma writes to a directory. Stop the process, then copy it.',
          '**Older tutorials** often use Whoosh for BM25. Its [original repository](https://github.com/mchaput/whoosh) has had no update since January 3, 2024, so we suggest an actively maintained library.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Add the reranker as a separate step you can switch off, then compare answers with and without it on your test questions. That shows whether the extra latency is worth it for your files.',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: 'Option 4: Ollama + Qdrant (10,000+ docs)',
        content: '**Qdrant is a vector database server that handles dense vectors, sparse (keyword-style) vectors and metadata filters in one query.** It runs in Docker on your own machine: `docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`.',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**Hybrid queries:** store a dense and a sparse vector per chunk and fuse the two result lists with Reciprocal Rank Fusion.',
          '**BM25-style scoring:** enable the IDF modifier on the sparse vector and create the sparse vectors with a BM25 encoder, for example through FastEmbed.',
          '**Payload indexes:** create them for the fields you filter on, such as `author`, `year` and `document_type`.',
          '**Two levels:** a second collection with one summary vector per document lets you pick documents first.',
          '**Security:** a fresh Qdrant instance has no authentication. Keep the port bound to localhost or set an API key.',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: 'Hybrid Search: BM25 + Vector Beats Either Alone',
        content: '**Hybrid search runs a keyword search and a vector search and merges the results.** Keyword search finds exact terms; vector search finds the same idea in different words.',
        items: [
          '**Where vectors struggle:** rare identifiers such as "RFC 9110 section 7.4" or a contract number.',
          '**Where BM25 struggles:** paraphrases. "How do we cancel?" shares no words with a section titled "Termination procedures".',
          '**Reciprocal Rank Fusion (RRF):** give each chunk the score `1/(k+rank_dense) + 1/(k+rank_bm25)`, with k often set to 60, and sort.',
          '**A starting recipe:** about 25 results from each method, merge, rerank, send the best 6-8 to the model.',
          '**Cost:** a second index to build and keep in sync, unless your database stores both.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant, Weaviate and LanceDB document built-in hybrid search. With a local ChromaDB setup, plan to add the keyword side yourself.',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: 'Reranking: The Top-N Refinement Pass',
        content: '**A reranker reads the question and each candidate passage together and re-orders the candidates.** It typically helps when the right document is retrieved but the wrong passage ends up on top.',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3):** multilingual, Apache 2.0, about 2.3 GB of weights.',
          '**Why it can rank better:** embeddings encode question and passage separately; a cross-encoder scores them as a pair.',
          '**Placement:** after retrieval, before the language model. Rerank 25-50 candidates and keep 6-8.',
          '**Alternatives:** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2) runs locally too. Hosted services such as Cohere Rerank send your text to the provider.',
          '**Latency:** reranking adds time to every question, much more on a CPU than on a GPU. Measure it on your machine.',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: 'Metadata Filtering: Pre-Narrow the Search Space',
        content: '**Metadata filters narrow the search before passages are compared.** If you know the year, author or document type, there is no reason to search everything else.',
        items: [
          '**Fields to store at index time:** `source_filename`, `page_number`, `document_type`, `author`, `year`, `language`, plus your own such as `case_number` or `project_id`.',
          '**Example:** "What did the 2024 Q3 board minutes say about pricing?" Filter on `document_type`, `year` and `quarter`, then search.',
          '**Support:** Qdrant, Weaviate, ChromaDB and LanceDB all support filtered search.',
          '**Automatic extraction:** a local model can pull dates, parties or case numbers from each document during indexing. Spot-check the results.',
          '**Caveat:** a filter on wrong metadata hides the right answer, so keep a way to search without filters.',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: 'Hierarchical Retrieval: Summary First, Chunks Second',
        content: '**Hierarchical retrieval keeps one index of document summaries and one of chunks.** It first finds the likely documents, then searches passages inside them.',
        items: [
          '**Summaries:** a local model writes a short summary per document at index time. This is usually the slowest part of indexing.',
          '**Two steps:** search summaries, take the top few documents, then search their chunks.',
          '**Helps most with** questions that span documents, such as "compare how these papers handle X".',
          '**Trade-off:** extra indexing time and an extra step per question; if the summary misses a topic, the detail can be missed.',
          '**In LlamaIndex:** DocumentSummaryIndex together with RouterQueryEngine.',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'How to Benchmark Your Own Collection',
        content: '**We publish no speed or accuracy figures for these setups, because results depend heavily on your PDFs and hardware.** You can get your own numbers in an afternoon. The table shows the one figure you can calculate in advance: raw vector size.',
        items: [
          '**Assumptions:** about 10 chunks per document, 768 dimensions, 4 bytes per value (3,072 bytes per vector). Index structures, stored text and metadata come on top.',
          '**Indexing:** time the ingest of 100 typical files, then multiply.',
          '**Query time:** run 30 real questions and note the typical and the slowest response. Time retrieval and answer generation separately.',
          '**Quality:** for each question, check whether the correct passage appears among the retrieved chunks.',
          '**Compare one change at a time:** reranker on or off, chunk size, embedder.',
        ],
        columns: [
          'Documents',
          'Chunks (assumed)',
          'Raw vectors',
        ],
        rows: [
          {
            Documents: '100',
            'Chunks (assumed)': '1,000',
            'Raw vectors': 'about 3 MB',
          },
          {
            Documents: '1,000',
            'Chunks (assumed)': '10,000',
            'Raw vectors': 'about 31 MB',
          },
          {
            Documents: '10,000',
            'Chunks (assumed)': '100,000',
            'Raw vectors': 'about 307 MB',
          },
          {
            Documents: '50,000',
            'Chunks (assumed)': '500,000',
            'Raw vectors': 'about 1.5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: 'Storage Sizing and Hardware Requirements',
        content: '**Vectors are rarely the thing that fills your disk or memory; the language model and the original PDFs are usually larger.**',
        items: [
          '**Estimate:** chunks × dimensions × 4 bytes for the raw vectors. Qdrant’s [capacity planning guide](https://qdrant.tech/documentation/capacity-planning/) adds the search index, ID tracking and about 20% headroom on top.',
          '**Model memory:** Qwen3 8B is about a 5 GB download in Ollama and needs more than that in use, depending on context length.',
          '**RAM:** 16 GB is a workable starting point for a few thousand documents with an 8B model; 32 GB gives more headroom.',
          '**GPU or Apple Silicon:** speeds up the initial embedding run and answer generation. CPU-only works but is slow.',
          '**Disk:** an SSD is strongly recommended. Leave room for the originals, extracted text, indexes and a backup.',
          '**Scans:** OCR can take longer than embedding. Run it once and keep the text.',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: 'Incremental Indexing and Deduplication',
        content: '**Adding 100 new PDFs to a 10,000-document index should not require re-indexing all 10,000.** Every architecture in this guide supports incremental adds; the trickier problem is detecting and deduplicating near-duplicate documents, which silently double-count chunks and confuse retrieval.',
        items: [
          '**Hash-based exact dedup at ingest:** SHA-256 the raw file bytes. Skip files whose hash is already in the index. Cheap, catches identical files but misses near-duplicates (different OCR passes of the same scan, format conversions).',
          '**Content-hash dedup:** SHA-256 the extracted plain text after stripping whitespace. Catches the same document in different file formats.',
          '**MinHash for near-duplicates:** for legal and academic corpora where multiple drafts of the same document accumulate, compute a MinHash signature (~128 bytes per document) and skip files within a Jaccard similarity threshold of an existing entry.',
          '**Document IDs are forever:** never reuse a document ID after deletion. Vector stores often retain orphaned vectors briefly; reusing IDs causes silent confusion. Use UUIDs or hash-based IDs.',
          '**Re-embedding on embedder change:** every architecture forces a full re-index when you change the embedding model. Plan an embedder choice you will commit to for at least a year before indexing 10,000 documents.',
          '**Deletes:** ChromaDB and Qdrant support point deletion by ID. LanceDB requires a compaction pass to reclaim disk space — schedule weekly if you delete more than ~5% of the corpus per month.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'The most common silent failure in long-running personal RAG systems is duplicate ingest: the same paper added in two different formats, or the same wiki page exported twice. Symptoms include "the model keeps quoting the same chunk three times" and "synthesis queries get oddly repetitive." Add content-hash dedup before you cross 1,000 documents.',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: 'Monitoring RAG Quality at Scale',
        content: '**A 10,000-document RAG system silently degrades over time as you add documents, swap models, and discover edge cases. The fix is a small evaluation harness — 30-50 hand-curated query/answer pairs — re-run on every meaningful change.** Five minutes of evaluation prevents weeks of confused chasing.',
        items: [
          '**Build a small golden set:** 30-50 queries you know the right answer to, drawn from real use. Include fact recall (5-10), synthesis (5-10), cross-document (5-10), edge cases (5-10), and known-miss queries (5-10) where the answer is not in the corpus.',
          '**Track three metrics per query:** retrieval recall (did the right chunk appear in top-K?), generation faithfulness (does the answer match the chunk?), and refusal rate (does the system correctly say "not in corpus" for known-miss queries?).',
          '**Re-run on every meaningful change:** new ingest batches, embedder changes, chunk-size changes, prompt tweaks. Diff results against the previous run; flag any query whose retrieval recall or answer changed.',
          '**Trulens or RAGAS** for automated eval frameworks. Both run locally and integrate with LlamaIndex. Manual scoring of 30-50 queries is also fine and often more accurate.',
          '**Latency:** note typical and slowest query times over time. If they rise sharply, check free memory, index settings and whether reranking is receiving more candidates than before.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'At what document count do default RAG settings break?',
            a: 'There is no fixed number. Problems appear when many passages look similar to your question and only a few are passed to the model, which can happen with a few hundred near-identical contracts or only after many thousands of varied papers. Keep a list of test questions and watch for wrong passages. Then try a larger number of context snippets, reranking, hybrid search and metadata filters.',
          },
          {
            q: 'Should I use hybrid search (BM25 + vector)?',
            a: 'Usually yes, if your questions include exact terms such as names, statute numbers or product codes. Vector search handles paraphrases, BM25 handles literal matches, and Reciprocal Rank Fusion merges the two lists. Qdrant, Weaviate and LanceDB document built-in hybrid search; with a local ChromaDB setup you add the keyword index yourself.',
          },
          {
            q: 'How much storage does 1,000 PDFs need after embedding?',
            a: 'With the assumption of about 10,000 chunks for 1,000 documents and 768-dimensional embeddings, raw vectors take about 31 MB. Index structures, stored text, metadata and a keyword index add to that, and your original PDFs are usually far larger. Calculate your own figure as chunks × dimensions × 4 bytes.',
          },
          {
            q: 'Does reranking help at scale?',
            a: 'It often does, especially when the right document is found but the wrong passage is quoted. A reranker such as BGE-reranker-v2-m3 re-orders the top 25-50 candidates before they reach the model. It adds time to each question, so compare answers and response times with it on and off.',
          },
          {
            q: 'How do I handle duplicate or near-duplicate documents?',
            a: 'Three-layer dedup: SHA-256 of raw file bytes (catches identical files), SHA-256 of extracted plain text after whitespace normalization (catches different file formats of the same content), and MinHash signatures with a Jaccard threshold of ~0.85 (catches near-duplicates such as multiple drafts or OCR variants). Run all three at ingest before embedding. The most common symptom of skipped dedup is "synthesis queries get oddly repetitive" — the same chunk is stored three times under three IDs, so the LLM sees it three times in context.',
          },
          {
            q: 'Can I add documents incrementally without re-indexing all?',
            a: 'Yes, every architecture in this guide supports incremental adds. ChromaDB and Qdrant accept new chunks via simple insert calls; LanceDB appends to its append-only files; LlamaIndex wraps any of these. The exception is changing the embedding model — that forces a full re-index because mixing embeddings from two model versions in one index degrades retrieval silently. Choose your embedder before you cross 5,000 documents and commit to it for at least a year.',
          },
          {
            q: 'Should I use metadata filtering for large collections?',
            a: 'Yes, if you can store reliable metadata. Filtering by author, year or document type removes irrelevant material before the search. Add the fields at index time, because adding them later usually means processing the files again.',
          },
          {
            q: 'How do I monitor RAG quality at scale?',
            a: 'Build a small golden set — 30-50 hand-curated query/answer pairs covering fact recall, synthesis, cross-document, edge cases, and known-miss queries — and re-run it on every meaningful change (new ingest, embedder swap, chunk-size change, prompt tweak). Track retrieval recall (did the right chunk appear in top-K?), generation faithfulness (does the answer match the chunk?), and refusal rate (does the system say "not in corpus" when it should?). Trulens and RAGAS automate this; manual scoring of 30 queries is also fine and often more accurate.',
          },
          {
            q: 'What hardware do I need for 10,000 documents?',
            a: 'As a practical starting point: 32 GB of RAM, an SSD with plenty of free space and, ideally, a GPU with 8 GB or more of VRAM or an Apple Silicon Mac with 32 GB of unified memory. This is a recommendation, not a hard minimum. The GPU matters mostly for the initial indexing run and for answer speed.',
          },
          {
            q: 'Can I serve multi-user RAG locally?',
            a: 'Yes. Put Open WebUI in front, or wrap your own stack in a small FastAPI service. With several users you need accounts, access rules so people only see their documents, and rate limits. Test the access rules before adding confidential files, and load-test with the number of users you expect.',
          },
          {
            q: 'Does keeping the documents local make this GDPR-compliant?',
            a: 'Not by itself. Running the model and the index on your own hardware avoids sending document text to a cloud AI provider, but if the files contain personal data you still need a legal basis, access control, a deletion process (including vectors and backups) and documentation. Check telemetry settings and any online features of the tools you use, and ask a data protection professional about your case. This is not legal advice.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Quivr Review](/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — background on Quivr; its [repository](https://github.com/The-Vibe-Company/quivr) now describes an engine for search and alerts over incoming documents.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI: Best Local RAG in 2026](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — base context for choosing the desktop RAG platform before scaling.',
          '[Best Embedding Models for Local RAG in 2026](/power-local-llm/best-embedding-models-local-rag-2026) — embedder choice is the single most consequential decision before indexing 10,000 documents.',
          '[Local RAG for Private Business Data](/power-local-llm/local-rag-for-private-business-data) — natural escalation when personal-scale RAG meets enterprise compliance requirements.',
          '[RAGFlow: Deep Document Understanding & Citations](/power-local-llm/ragflow-document-understanding-rag-review) — for collections dominated by scanned contracts and tables, not plain text, RAGFlow\'s layout-aware parsing is worth the heavier setup.',
          '[Build Local RAG on Your PDFs in 30 Minutes (Ollama + AnythingLLM)](/power-local-llm/local-rag-on-your-pdfs-step-by-step) — the entry-level setup before you hit the scaling cliff.',
          '[RAG Explained: How to Ground AI Answers in Real Data (2026)](/prompt-engineering/rag-explained) — concept authority on what RAG is and why each retrieval component matters.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — hardware sizing reference for 10,000+ document corpora.',
          '[Power Local LLM Hub](/power-local-llm) — full guide library for the cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chat With 1000+ PDFs Locally: Scaling RAG Beyond Toy Examples',
      description: 'Decision guide for scaling local RAG from 1,000 to 10,000+ PDFs: four setups compared, plus hybrid search, reranking, metadata filtering and hierarchical retrieval.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'Local RAG',
        },
        {
          '@type': 'Thing',
          name: 'Hybrid search',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'Reranking',
        },
        {
          '@type': 'Thing',
          name: 'Hierarchical retrieval',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Chat With 1000+ PDFs Locally: Scaling RAG Beyond Toy Examples',
          item: 'https://www.promptquorum.com/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-de.webp',
    title: '1000+ PDFs lokal chatten: RAG-Skalierung über Demo-Beispiele',
    seoTitle: '1000 PDFs lokal durchsuchen: privates RAG ohne Cloud',
    intro: 'Entscheidungshilfe für private Dokumentensammlungen mit 1.000 bis über 10.000 Dateien: Forschungsbibliotheken, Rechtsarchive, interne Wikis. Verglichen werden vier lokale Setups (AnythingLLM, LlamaIndex, Ollama mit ChromaDB, Ollama mit Qdrant). Dazu erfahren Sie, was Hybrid-Suche, Reranking und Metadatenfilter leisten, wie Sie den Speicherbedarf schätzen und die Trefferqualität an eigenen Dateien prüfen.',
    metaDescription: 'Lokales RAG für 1.000 bis 10.000+ PDFs: AnythingLLM, LlamaIndex, ChromaDB und Qdrant im Vergleich, mit Hybrid-Suche, Reranking und Speicherbedarf.',
    twitterDescription: 'Tausende PDFs auf dem eigenen Rechner befragen: welches Setup passt, wann Hybrid-Suche und Reranker helfen und wie viel Speicher die Vektoren brauchen.',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: 'Poweruser, Forschende, Juristen und Entwickler mit 1.000 bis über 10.000 Dateien, bei denen die RAG-Standardeinstellungen nicht mehr die richtigen Textstellen liefern.',
    readTime: '14 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'lokales RAG im großen Maßstab',
    targetKeywords: [
      'chat with 1000 pdfs locally',
      'local rag scaling',
      'rag for thousands of documents',
      'hierarchical retrieval local',
      'hybrid search bm25 vector local',
      'local rag 10000 documents',
    ],
    leadAnswerBlock: '**Wer mehr als 1.000 PDFs lokal befragen will, verbessert zuerst die Suche und kauft erst dann Hardware: (1) Hybrid-Suche (BM25-Stichwortsuche plus Vektoren), (2) ein Reranker für die besten Kandidaten, (3) Metadatenfilter, die den Suchraum eingrenzen, und bei sehr großen Sammlungen (4) ein Zusammenfassungsindex über dem Chunk-Index. Als Faustregel gilt: AnythingLLM bis etwa 1.000 Dokumente, LlamaIndex für 1.000–5.000, ein eigenes Skript mit Ollama + ChromaDB für 5.000–10.000, darüber Ollama + Qdrant.**',
    quickAnswerTop: {
      de: {
        question: 'Wie baue ich ein lokales RAG-System für 1.000 bis über 10.000 PDFs?',
        answer: 'Wählen Sie das Setup nach der Größe der Sammlung. Die Stufen sind unsere Faustregel, keine Messergebnisse: AnythingLLM (bis etwa 1.000 Dokumente), LlamaIndex mit Zusammenfassungsindex (1.000–5.000), Ollama + ChromaDB mit eigener Stichwortsuche und Reranker (5.000–10.000), Ollama + Qdrant mit Hybrid-Abfragen und Metadatenfiltern (ab 10.000). Das übliche Problem bei großen Beständen ist die Trefferqualität: Mehr Dokumente bedeuten mehr Passagen, die Ihrer Frage ähnlich sehen. Dagegen helfen Hybrid-Suche, Reranking und Metadatenfilter.',
        bullets: [
          'Nehmen Sie das einfachste Setup, das Ihre Dokumentzahl bewältigt',
          'Reine Vektoren sind klein: 100.000 Chunks mit 768 Dimensionen belegen etwa 300 MB ohne Index-Overhead',
          'Die Indexierungszeit hängt von Hardware und PDFs ab: 100 Dateien stoppen und hochrechnen',
          'Hybrid-Suche lohnt sich, wenn exakte Begriffe wie Aktenzeichen oder Teilenummern nicht gefunden werden',
          'Ein Reranker hilft, wenn das richtige Dokument gefunden, aber die falsche Stelle zitiert wird',
          'Gescannte PDFs brauchen zuerst eine Texterkennung (OCR)',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Wichtigste Erkenntnisse',
        anchor: '#key-takeaways',
      },
      {
        label: 'Warum Standard-RAG über 1.000 Dokumente hinaus scheitert',
        anchor: '#why-defaults-break',
      },
      {
        label: 'Architektur-Entscheidungsbaum',
        anchor: '#decision-tree',
      },
      {
        label: 'Architektur-Vergleichstabelle',
        anchor: '#architecture-comparison',
      },
      {
        label: 'Option 1: AnythingLLM optimiert (100-1k Dokumente)',
        anchor: '#option-anythingllm',
      },
      {
        label: 'Option 2: LlamaIndex lokal (1k-5k Dokumente)',
        anchor: '#option-llamaindex',
      },
      {
        label: 'Option 3: Ollama + ChromaDB benutzerdefiniert (5k-10k Dokumente)',
        anchor: '#option-chromadb',
      },
      {
        label: 'Option 4: Ollama + Qdrant Produktion (10k+ Dokumente)',
        anchor: '#option-qdrant',
      },
      {
        label: 'Hybrid-Suche: BM25 + Vektor',
        anchor: '#hybrid-search',
      },
      {
        label: 'Reranking: Der Top-N-Verfeinerungspass',
        anchor: '#reranking',
      },
      {
        label: 'Metadaten-Filterung für große Sammlungen',
        anchor: '#metadata-filtering',
      },
      {
        label: 'Hierarchisches Abrufen von Mustern',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: 'Die eigene Sammlung testen',
        anchor: '#benchmarks',
      },
      {
        label: 'Speichergröße und Hardware-Anforderungen',
        anchor: '#storage-hardware',
      },
      {
        label: 'Inkrementelle Indexierung und Deduplizierung',
        anchor: '#incremental-indexing',
      },
      {
        label: 'Überwachung der RAG-Qualität im großen Maßstab',
        anchor: '#monitoring',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Literatur',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Das Hauptproblem bei großen Beständen ist, die richtige Stelle zu finden:** Mehr Dokumente bedeuten mehr Beinahe-Treffer, die die gesuchte Passage verdrängen.',
          '**Auswahl nach Sammlungsgröße (Faustregel):** AnythingLLM bis etwa 1.000 Dokumente; LlamaIndex für 1.000–5.000; Ollama + ChromaDB für 5.000–10.000; Ollama + Qdrant ab 10.000.',
          '**Drei Verbesserungen, in dieser Reihenfolge:** Hybrid-Suche (BM25 + Vektor), Reranker für die besten Kandidaten, Metadatenfilter.',
          '**Vektoren brauchen wenig Platz:** 100.000 Chunks mit 768-dimensionalen Embeddings sind rund 300 MB Rohdaten. Text, Indexstrukturen und Backups kommen dazu.',
          '**Messen Sie die Indexierungszeit selbst:** Sie schwankt stark je nach GPU, CPU, PDF-Layout und OCR. Indexieren Sie zuerst 100 Dateien.',
          '**Ein Wechsel des Embedding-Modells heißt: alles neu indexieren.** Testen Sie das Modell an einer Stichprobe, bevor Sie 10.000 Dokumente indexieren.',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: 'Warum Standard-RAG über 1.000 Dokumente hinaus scheitert',
        content: '**Ein Setup, das mit 20 PDFs funktioniert, kann bei 5.000 schwache Antworten liefern, ohne dass etwas kaputt ist.** Der Index enthält nun viele ähnlich klingende Passagen, und die Standardeinstellungen reichen nur wenige davon an das Modell weiter.',
        items: [
          '**Ähnliche Texte verdrängen sich:** Tausende vergleichbare Verträge oder Paper konkurrieren um dieselben wenigen Plätze.',
          '**Reine Vektorsuche kann exakte Begriffe verfehlen:** Embeddings unterscheiden Kennungen wie „Section 230(c)(1)“ und „Section 9“ schlecht. Die Stichwortsuche (BM25) gleicht sie wörtlich ab.',
          '**Wenige Kontext-Ausschnitte:** AnythingLLM sendet beispielsweise standardmäßig 4 Ausschnitte pro Anfrage. Steht die beste Passage auf Platz 12, sieht das Modell sie nie.',
          '**Keine Metadatenfilter:** Auch eine Frage zu einem Autor oder Jahr durchsucht jeden Chunk.',
          '**Zerschnittene Zusammenhänge:** Sehr kleine Chunks oder kaum Überlappung trennen Klauseln und Argumente.',
          '**Gemischte Embeddings:** Vektoren aus zwei verschiedenen Modellen sind nicht vergleichbar. Pro Index nur ein Modell.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Es gibt keine feste Chunk-Zahl, ab der die Suche versagt. Das hängt davon ab, wie ähnlich Ihre Dokumente sind, wie Sie fragen und welche Einstellungen Sie nutzen. Testen Sie mit eigenen Fragen (siehe Abschnitt zur Qualitätsüberwachung).',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Architektur-Entscheidungsbaum: Zuerst nach Bestandsgröße wählen',
        content: '**Nehmen Sie das einfachste Setup, das Ihre Dokumentzahl bewältigt.** Reranker oder Metadatenfilter lassen sich später ergänzen; ein Wechsel der Vektordatenbank bedeutet neu indexieren.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Am einfachsten befragen Sie bis zu etwa 1.000 PDFs lokal mit AnythingLLM Desktop und einem lokalen Modell über Ollama: ohne Code, per Drag-and-drop, mit optionalem Reranking.',
          },
          {
            type: 'plain-terms',
            text: 'Stellen Sie sich vier Größen vor. Eine Desktop-App für einige Hundert bis tausend Dateien. Ein kurzes Python-Skript mit LlamaIndex für einige Tausend. Darüber ein eigenes Skript mit Vektordatenbank plus Stichwortsuche. Ab zehntausend ein eigener Datenbankserver (Qdrant).',
          },
        ],
        items: [
          '**Bis etwa 1.000 Dokumente:** AnythingLLM Desktop, ohne Code. Siehe [Schritt-für-Schritt-Anleitung](/de/power-local-llm/local-rag-on-your-pdfs-step-by-step).',
          '**1.000–5.000:** LlamaIndex mit DocumentSummaryIndex und VectorStoreIndex, Ollama für Modell und Embeddings.',
          '**5.000–10.000:** eigener Python-Stack mit Ollama, ChromaDB, einem BM25-Index (z. B. [Tantivy](https://github.com/quickwit-oss/tantivy)) und dem Reranker BGE-reranker-v2-m3.',
          '**Ab 10.000:** Ollama + [Qdrant](https://qdrant.tech/documentation/) mit Dense- und Sparse-Vektoren, Payload-Filtern und Reranker.',
          '**Mehrere Nutzer:** Open WebUI oder einen kleinen FastAPI-Dienst davorschalten. Dann brauchen Sie auch Konten, Zugriffsregeln und Rate-Limits.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Wächst Ihre Sammlung schnell, beginnen Sie eine Stufe höher, damit Sie die Daten später nicht umziehen müssen.',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: 'Architektur-Vergleichstabelle',
        content: '**Die vier Setups unterscheiden sich vor allem darin, wie viel Sie selbst bauen.** Die Dokumentbereiche sind redaktionelle Faustregeln, die Funktionen stammen aus Code und Dokumentation der Projekte. Alle fünf genannten Projekte (AnythingLLM, LlamaIndex, ChromaDB, Qdrant, Ollama) zeigten in den drei Monaten vor der letzten Aktualisierung dieser Seite Aktivität im Repository.',
        columns: [
          'Setup',
          'Aufwand',
          'Hybrid-Suche',
          'Reranking',
          'Passt etwa für',
        ],
        rows: [
          {
            Setup: 'AnythingLLM',
            Aufwand: 'Ohne Code',
            'Hybrid-Suche': 'Keine integrierte Option gefunden',
            Reranking: 'Integrierte Option (LanceDB)',
            'Passt etwa für': 'bis ~1.000 Dok.',
          },
          {
            Setup: 'LlamaIndex',
            Aufwand: 'Kurzes Python-Skript',
            'Hybrid-Suche': 'Über Retriever-Add-ons',
            Reranking: 'Über Add-ons',
            'Passt etwa für': '1.000–5.000',
          },
          {
            Setup: 'Ollama + ChromaDB',
            Aufwand: 'Eigener Python-Stack',
            'Hybrid-Suche': 'BM25 selbst ergänzen',
            Reranking: 'Selbst ergänzen',
            'Passt etwa für': '5.000–10.000',
          },
          {
            Setup: 'Ollama + Qdrant',
            Aufwand: 'Python + Docker',
            'Hybrid-Suche': 'Integriert (Sparse + Dense)',
            Reranking: 'Selbst ergänzen',
            'Passt etwa für': 'ab 10.000',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: 'Option 1: AnythingLLM optimiert (100-1.000 Dokumente)',
        content: '**Die einfachste Option: eine Desktop-App, die PDF-, DOCX- und Markdown-Dateien liest, Vektoren in LanceDB speichert und mit Ollama arbeitet.** Die neueste Version bei unserer Prüfung war [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases) (11. Dezember 2026).',
        items: [
          '**Modell:** zum Beispiel Qwen3 8B über Ollama (`ollama pull qwen3:8b`, etwa 5 GB Download). Mit deutlich mehr Speicher kommt `qwen3:30b` (etwa 19 GB) infrage.',
          '**Embedding-Modell:** Voreingestellt ist das kleine all-MiniLM-L6-v2. Probieren Sie `nomic-embed-text` über Ollama und vergleichen Sie mit eigenen Fragen.',
          '**Reranking:** In den Vektordatenbank-Einstellungen des Workspace die genauigkeitsoptimierte Suche (mit Reranking) wählen. Sie ist langsamer und funktioniert mit dem Standardspeicher LanceDB.',
          '**Chunking:** in den Text-Splitter-Einstellungen. Die Größe wird in Zeichen gezählt, die voreingestellte Überlappung ist klein (20). Testen Sie vor der Gesamtindexierung eine größere, etwa 200.',
          '**Kontext-Ausschnitte:** den Standardwert 4 auf 6–8 erhöhen, wenn Antworten Informationen auslassen.',
          '**Getrennte Workspaces** für unterschiedliches Material (Paper, Verträge, Notizen) halten Unpassendes aus den Treffern.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Eine integrierte BM25-Hybrid-Suche haben wir in AnythingLLM nicht gefunden. Scheitern Suchen nach exakten Kennungen auch mit Reranking, spricht das für einen Stack mit Hybrid-Suche.',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: 'Option 2: LlamaIndex lokal (1.000-5.000 Dokumente)',
        content: '**Mit LlamaIndex bauen Sie in einem kurzen Python-Skript eine Suche über Zusammenfassungen und Query-Routing; Ollama führt die Modelle auf Ihrem Rechner aus.**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**Installation:** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama`, dann `ollama pull qwen3:8b` und `ollama pull nomic-embed-text`.',
          '**Zusammenfassungsindex:** DocumentSummaryIndex erstellt beim Indexieren je Dokument eine Zusammenfassung, sodass erst Dokumente und dann Passagen ausgewählt werden. Das beansprucht das Sprachmodell für jedes Dokument und dauert bei großen Beständen lange.',
          '**Query-Routing:** RouterQueryEngine kann Überblicksfragen an den Zusammenfassungsindex und Detailfragen an den Chunk-Index leiten.',
          '**Sentence-Window-Retrieval:** liefert den passenden Satz mit den umliegenden Sätzen, nützlich für juristische und wissenschaftliche Texte.',
          '**Speichern:** `index.storage_context.persist(persist_dir=...)` sichert den Index, sodass er nicht bei jedem Start neu entsteht.',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: 'Option 3: Benutzerdefiniert Ollama + ChromaDB (5.000-10.000 Dokumente)',
        content: '**Mit einem eigenen Stack steuern Sie jeden Suchschritt: ChromaDB für Vektoren und Metadaten, ein separater Stichwortindex und ein Reranker.**',
        items: [
          '**Bausteine:** Ollama, ChromaDB, ein BM25-Index wie Tantivy und [BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) (Apache 2.0, Gewichte etwa 2,3 GB).',
          '**Hybrid-Suche:** Laut Chroma-Dokumentation ist die integrierte Hybrid-Such-API eine Funktion von Chroma Cloud. Lokal führen Sie BM25 separat aus und mischen die beiden Trefferlisten selbst.',
          '**Metadaten:** `source_filename`, `page_number`, `document_type`, `author` und `year` je Chunk speichern, dann mit `where={"document_type": "contract"}` filtern.',
          '**Batches:** Chunks gebündelt einbetten und einfügen. Eine GPU beschleunigt Embedding und Reranking deutlich.',
          '**Backup:** Das lokale Chroma schreibt in ein Verzeichnis. Prozess stoppen, dann kopieren.',
          '**Ältere Anleitungen** nutzen oft Whoosh für BM25. Das [ursprüngliche Repository](https://github.com/mchaput/whoosh) wurde seit dem 3. Januar 2024 nicht aktualisiert, daher empfehlen wir eine aktiv gepflegte Bibliothek.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Bauen Sie den Reranker als abschaltbaren Schritt ein und vergleichen Sie die Antworten auf Ihre Testfragen mit und ohne. So sehen Sie, ob sich die zusätzliche Wartezeit für Ihre Dateien lohnt.',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: 'Option 4: Ollama + Qdrant (10.000+ Dokumente)',
        content: '**Qdrant ist ein Vektordatenbankserver, der Dense-Vektoren, Sparse-Vektoren (stichwortartig) und Metadatenfilter in einer Abfrage verarbeitet.** Er läuft per Docker auf Ihrem Rechner: `docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`.',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**Hybrid-Abfragen:** je Chunk einen Dense- und einen Sparse-Vektor speichern und beide Trefferlisten per Reciprocal Rank Fusion zusammenführen.',
          '**BM25-Bewertung:** den IDF-Modifier am Sparse-Vektor aktivieren und die Sparse-Vektoren mit einem BM25-Encoder erzeugen, etwa über FastEmbed.',
          '**Payload-Indizes:** für alle Filterfelder anlegen, z. B. `author`, `year` und `document_type`.',
          '**Zwei Ebenen:** Eine zweite Collection mit einem Zusammenfassungsvektor je Dokument wählt zuerst Dokumente aus.',
          '**Sicherheit:** Eine neue Qdrant-Instanz hat keine Authentifizierung. Binden Sie den Port an localhost oder setzen Sie einen API-Key.',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: 'Hybrid-Suche: BM25 + Vektor schlägt eine alleine',
        content: '**Die Hybrid-Suche führt eine Stichwortsuche und eine Vektorsuche aus und mischt die Ergebnisse.** Die Stichwortsuche findet exakte Begriffe, die Vektorsuche denselben Gedanken in anderen Worten.',
        items: [
          '**Schwäche der Vektoren:** seltene Kennungen wie „RFC 9110 section 7.4“ oder eine Vertragsnummer.',
          '**Schwäche von BM25:** Umschreibungen. „Wie kündigen wir?“ teilt kein Wort mit einem Abschnitt namens „Vertragsbeendigung“.',
          '**Reciprocal Rank Fusion (RRF):** Jeder Chunk erhält `1/(k+rank_dense) + 1/(k+rank_bm25)`, oft mit k = 60; dann sortieren.',
          '**Startrezept:** je Verfahren etwa 25 Treffer, zusammenführen, reranken, die besten 6–8 an das Modell geben.',
          '**Aufwand:** ein zweiter Index, der aufgebaut und synchron gehalten werden muss, sofern die Datenbank nicht beides speichert.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant, Weaviate und LanceDB dokumentieren eine integrierte Hybrid-Suche. Bei einem lokalen ChromaDB-Setup ergänzen Sie die Stichwortsuche selbst.',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: 'Reranking: Der Top-N-Verfeinerungspass',
        content: '**Ein Reranker liest Frage und Kandidatenpassage gemeinsam und sortiert die Kandidaten neu.** Er hilft typischerweise, wenn das richtige Dokument gefunden wird, aber die falsche Stelle oben steht.',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3):** mehrsprachig, Apache 2.0, etwa 2,3 GB Gewichte.',
          '**Warum er besser sortieren kann:** Embeddings kodieren Frage und Passage getrennt, ein Cross-Encoder bewertet das Paar.',
          '**Position:** nach der Suche, vor dem Sprachmodell. 25–50 Kandidaten neu sortieren, 6–8 behalten.',
          '**Alternativen:** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2) läuft ebenfalls lokal. Gehostete Dienste wie Cohere Rerank übertragen Ihren Text an den Anbieter.',
          '**Latenz:** Reranking verlängert jede Anfrage, auf der CPU viel stärker als auf der GPU. Messen Sie auf Ihrem Rechner.',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: 'Metadaten-Filterung: Verengen Sie vorher den Suchraum',
        content: '**Metadatenfilter grenzen die Suche ein, bevor Passagen verglichen werden.** Wenn Jahr, Autor oder Dokumenttyp bekannt sind, muss der Rest nicht durchsucht werden.',
        items: [
          '**Beim Indexieren speichern:** `source_filename`, `page_number`, `document_type`, `author`, `year`, `language` sowie eigene Felder wie `case_number` oder `project_id`.',
          '**Beispiel:** „Was stand im Vorstandsprotokoll Q3 2024 zur Preisgestaltung?“ Nach `document_type`, `year` und `quarter` filtern, dann suchen.',
          '**Unterstützung:** Qdrant, Weaviate, ChromaDB und LanceDB können gefiltert suchen.',
          '**Automatische Extraktion:** Ein lokales Modell kann beim Indexieren Daten, Parteien oder Aktenzeichen auslesen. Prüfen Sie Stichproben.',
          '**Einschränkung:** Falsche Metadaten verstecken die richtige Antwort. Lassen Sie auch eine Suche ohne Filter zu.',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: 'Hierarchischer Abruf: Summary zuerst, Chunks zweiter',
        content: '**Die hierarchische Suche führt einen Index mit Dokumentzusammenfassungen und einen mit Chunks.** Zuerst werden passende Dokumente gefunden, dann darin die Passagen.',
        items: [
          '**Zusammenfassungen:** Ein lokales Modell schreibt beim Indexieren je Dokument eine kurze Zusammenfassung. Das ist meist der langsamste Teil.',
          '**Zwei Schritte:** Zusammenfassungen durchsuchen, die besten Dokumente nehmen, dann deren Chunks durchsuchen.',
          '**Am nützlichsten** bei dokumentübergreifenden Fragen wie „Vergleiche, wie diese Paper X behandeln“.',
          '**Nachteil:** mehr Indexierungszeit und ein zusätzlicher Schritt pro Frage; fehlt ein Thema in der Zusammenfassung, kann das Detail verloren gehen.',
          '**In LlamaIndex:** DocumentSummaryIndex zusammen mit RouterQueryEngine.',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'So testen Sie Ihre eigene Sammlung',
        content: '**Wir veröffentlichen für diese Setups keine Geschwindigkeits- oder Genauigkeitswerte, weil die Ergebnisse stark von Ihren PDFs und Ihrer Hardware abhängen.** Eigene Zahlen erhalten Sie an einem Nachmittag. Die Tabelle zeigt den Wert, den man vorab berechnen kann: die rohe Vektorgröße.',
        items: [
          '**Annahmen:** rund 10 Chunks je Dokument, 768 Dimensionen, 4 Byte je Wert (3.072 Byte je Vektor). Indexstrukturen, Text und Metadaten kommen hinzu.',
          '**Indexierung:** Zeit für 100 typische Dateien messen und hochrechnen.',
          '**Antwortzeit:** 30 echte Fragen stellen, typische und langsamste Antwort notieren. Suche und Antworterzeugung getrennt messen.',
          '**Qualität:** je Frage prüfen, ob die richtige Passage unter den gefundenen Chunks ist.',
          '**Immer nur eine Sache ändern:** Reranker an oder aus, Chunk-Größe, Embedding-Modell.',
        ],
        columns: [
          'Dokumente',
          'Chunks (Annahme)',
          'Rohe Vektoren',
        ],
        rows: [
          {
            Dokumente: '100',
            'Chunks (Annahme)': '1.000',
            'Rohe Vektoren': 'etwa 3 MB',
          },
          {
            Dokumente: '1.000',
            'Chunks (Annahme)': '10.000',
            'Rohe Vektoren': 'etwa 31 MB',
          },
          {
            Dokumente: '10.000',
            'Chunks (Annahme)': '100.000',
            'Rohe Vektoren': 'etwa 307 MB',
          },
          {
            Dokumente: '50.000',
            'Chunks (Annahme)': '500.000',
            'Rohe Vektoren': 'etwa 1,5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: 'Speichergröße und Hardware-Anforderungen',
        content: '**Vektoren füllen selten Festplatte oder Arbeitsspeicher; Sprachmodell und Original-PDFs sind meist größer.**',
        items: [
          '**Schätzung:** Chunks × Dimensionen × 4 Byte für die rohen Vektoren. Der [Qdrant-Leitfaden zur Kapazitätsplanung](https://qdrant.tech/documentation/capacity-planning/) rechnet Suchindex, ID-Verwaltung und rund 20 % Reserve hinzu.',
          '**Modellspeicher:** Qwen3 8B ist in Ollama ein Download von etwa 5 GB und braucht im Betrieb je nach Kontextlänge mehr.',
          '**RAM:** 16 GB sind ein brauchbarer Einstieg für einige Tausend Dokumente mit einem 8B-Modell, 32 GB geben mehr Reserve.',
          '**GPU oder Apple Silicon:** beschleunigt die erste Indexierung und die Antworten. Nur mit CPU geht es, aber langsam.',
          '**Festplatte:** SSD dringend empfohlen. Platz für Originale, extrahierten Text, Indizes und ein Backup einplanen.',
          '**Scans:** OCR kann länger dauern als das Embedding. Einmal ausführen und den Text aufbewahren.',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: 'Inkrementelle Indexierung und Deduplizierung',
        content: '**100 neue PDFs zu einem 10.000-Dokument-Index hinzufügen sollte nicht eine komplette Neuindexierung aller 10.000 erfordern.** Jede Architektur in diesem Leitfaden unterstützt inkrementelle Adds; das kniffligere Problem ist das Erkennen und Deduplizieren von Quasi-Duplikat-Dokumenten, die stillschweigend Chunks doppel-zählen und Abruf verwirren.',
        items: [
          '**Hash-basierte exakte Dedup bei Ingest:** SHA-256 der rohen Datei-Bytes. Dateien überspringen, deren Hash bereits im Index ist. Billig, erfasst identische Dateien, aber verfehlt Quasi-Duplikate (verschiedene OCR-Passes vom gleichen Scan, Format-Konversionen).',
          '**Content-Hash-Dedup:** SHA-256 des extrahierten Klartextes nach Whitespace-Normalisierung. Erfasst das gleiche Dokument in verschiedenen Dateiformaten.',
          '**MinHash für Quasi-Duplikate:** für Rechts- und akademische Bestände, wo mehrere Entwürfe des gleichen Dokuments sich ansammeln, berechnen Sie eine MinHash-Signatur (~128 Bytes pro Dokument) und überspringen Sie Dateien innerhalb eines Jaccard-Ähnlichkeits-Schwellwerts eines vorhandenen Eintrags.',
          '**Dokument-IDs sind für immer:** niemals eine Dokument-ID nach Löschen wiederverwenden. Vektor-Stores halten oft verwaiste Vektoren kurz; ID-Wiederverwendung verursacht stillschweigende Verwirrung. Verwenden Sie UUIDs oder Hash-basierte IDs.',
          '**Re-Embedding bei Embedding-Modell-Wechsel:** jede Architektur erzwingt eine komplette Neuindexierung, wenn Sie das Embedding-Modell wechseln. Planen Sie eine Embedding-Wahl, zu der Sie sich für mindestens ein Jahr vor Indexierung von 10.000 Dokumenten verpflichten.',
          '**Löscht:** ChromaDB und Qdrant unterstützen Punkt-Löschung nach ID. LanceDB erfordert einen Kompaktions-Pass zum Freigeben von Speicherplatz – planen Sie wöchentlich, wenn Sie mehr als ~5% des Bestands pro Monat löschen.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Der häufigste stille Fehler in langfristigen persönlichen RAG-Systemen ist doppelter Ingest: das gleiche Papier in zwei verschiedenen Formaten hinzugefügt, oder die gleiche Wiki-Seite zweimal exportiert. Symptome include „das Modell zitiert ständig den gleichen Chunk dreimal" und „Synthese-Abfragen werden sonderbar repetitiv". Fügen Sie Content-Hash-Dedup hinzu, bevor Sie 1.000 Dokumente übersteigen.',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: 'Überwachung der RAG-Qualität im großen Maßstab',
        content: '**Ein 10.000-Dokument-RAG-System verschlechtert sich stillschweigend über Zeit, wenn Sie Dokumente hinzufügen, Modelle tauschen und Grenzfälle entdecken. Der Fix ist ein kleines Evaluierungs-Geschirr – 30-50 Hand-kuratierte Abfrage/Antwort-Paare – das bei jeder bedeutsamen Änderung wieder läuft.** Fünf Minuten Evaluierung verhindert Wochen verwirrtes Jagen.',
        items: [
          '**Bauen Sie einen kleinen Gold-Set:** 30-50 Abfragen, zu denen Sie die richtige Antwort kennen, gezogen aus echter Nutzung. Schließen Sie Faktenabruf (5-10), Synthese (5-10), Cross-Dokument (5-10), Grenzfälle (5-10) und bekannte-Miss-Abfragen (5-10) ein, wo die Antwort nicht im Bestand ist.',
          '**Verfolgen Sie drei Metriken pro Abfrage:** Abruf-Genauigkeit (erschien der richtige Chunk in Top-K?), Generierungs-Treue (passt die Antwort zum Chunk?) und Verweigerungs-Rate (sagt das System richtig „nicht im Bestand" für bekannte-Miss-Abfragen?).',
          '**Laufen Sie auf jede bedeutsame Änderung erneut:** neue Ingest-Batches, Embedding-Modell-Tausch, Chunk-Größen-Tausch, Prompt-Tweaks. Unterschied-Ergebnisse gegen den vorherigen Lauf; flaggen Sie jede Abfrage, deren Abruf-Genauigkeit oder Antwort sich änderte.',
          '**Trulens oder RAGAS** für automatisierte Eval-Frameworks. Beide laufen lokal und integrieren mit LlamaIndex. Manuelle Bewertung von 30-50 Abfragen ist auch fein und oft genauer.',
          '**Latenz:** Notieren Sie über die Zeit typische und längste Antwortzeiten. Steigen sie deutlich, prüfen Sie freien Arbeitsspeicher, Indexeinstellungen und ob der Reranker mehr Kandidaten als früher erhält.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Bei welcher Dokumentanzahl scheitern Standard-RAG-Einstellungen?',
            a: 'Eine feste Zahl gibt es nicht. Probleme entstehen, wenn viele Passagen Ihrer Frage ähneln und nur wenige an das Modell gehen. Das kann bei einigen Hundert fast identischen Verträgen passieren oder erst bei vielen Tausend unterschiedlichen Papern. Führen Sie eine Liste von Testfragen und achten Sie auf falsche Fundstellen. Probieren Sie dann mehr Kontext-Ausschnitte, Reranking, Hybrid-Suche und Metadatenfilter.',
          },
          {
            q: 'Sollte ich Hybrid-Suche (BM25 + Vektor) verwenden?',
            a: 'Meist ja, wenn Ihre Fragen exakte Begriffe wie Namen, Paragrafen oder Produktcodes enthalten. Die Vektorsuche erfasst Umschreibungen, BM25 wörtliche Treffer, und Reciprocal Rank Fusion führt beide Listen zusammen. Qdrant, Weaviate und LanceDB dokumentieren eine integrierte Hybrid-Suche; lokal mit ChromaDB ergänzen Sie den Stichwortindex selbst.',
          },
          {
            q: 'Wie viel Speicher benötigen 1.000 PDFs nach Embedding?',
            a: 'Bei angenommenen 10.000 Chunks für 1.000 Dokumente und 768-dimensionalen Embeddings belegen die rohen Vektoren etwa 31 MB. Indexstrukturen, Text, Metadaten und ein Stichwortindex kommen dazu, und die Original-PDFs sind meist weit größer. Rechnen Sie selbst: Chunks × Dimensionen × 4 Byte.',
          },
          {
            q: 'Hilft Reranking im großen Maßstab?',
            a: 'Oft ja, besonders wenn das richtige Dokument gefunden, aber die falsche Stelle zitiert wird. Ein Reranker wie BGE-reranker-v2-m3 sortiert die besten 25–50 Kandidaten neu, bevor sie ans Modell gehen. Das kostet pro Frage Zeit, vergleichen Sie also Antworten und Antwortzeiten mit und ohne.',
          },
          {
            q: 'Wie gehe ich mit Duplikat- oder Quasi-Duplikat-Dokumenten um?',
            a: 'Dreistufige Dedup: SHA-256 von rohen Datei-Bytes (erfasst identische Dateien), SHA-256 von extrahiertem Klartext nach Whitespace-Normalisierung (erfasst verschiedene Dateiformate des gleichen Inhalts) und MinHash-Signaturen mit Jaccard-Schwellwert von ~0,85 (erfasst Quasi-Duplikate wie mehrere Entwürfe oder OCR-Varianten). Laufen Sie alle drei beim Ingest vorher Embedding. Das häufigste Symptom von übersprungener Dedup ist „Synthese-Abfragen werden sonderbar repetitiv" – der gleiche Chunk ist dreimal unter drei IDs gespeichert, daher sieht ihn der LLM dreimal im Kontext.',
          },
          {
            q: 'Kann ich Dokumente inkrementell hinzufügen, ohne alles neu zu indexieren?',
            a: 'Ja, jede Architektur in diesem Leitfaden unterstützt inkrementelle Adds. ChromaDB und Qdrant akzeptieren neue Chunks über einfache Insert-Aufrufe; LanceDB hängt an seine Append-Only-Dateien an; LlamaIndex umhüllt eines davon. Die Ausnahme ist das Wechsel des Embedding-Modells – das erzwingt eine komplette Neuindexierung, weil das Mischen von Embeddings von zwei Modell-Versionen in einem Index Abruf stillschweigend verschlechtert. Wählen Sie Ihr Embedding-Modell, bevor Sie 5.000 Dokumenten übersteigen und verpflichten Sie sich dafür für mindestens ein Jahr.',
          },
          {
            q: 'Sollte ich Metadaten-Filterung für große Sammlungen verwenden?',
            a: 'Ja, sofern Sie verlässliche Metadaten speichern können. Filter nach Autor, Jahr oder Dokumenttyp entfernen Unpassendes vor der Suche. Legen Sie die Felder beim Indexieren an, denn nachträglich müssen die Dateien meist erneut verarbeitet werden.',
          },
          {
            q: 'Wie überwache ich RAG-Qualität im großen Maßstab?',
            a: 'Bauen Sie einen kleinen Gold-Set – 30-50 Hand-kuratierte Abfrage/Antwort-Paare, die Faktenabruf, Synthese, Cross-Dokument, Grenzfälle und bekannte-Miss-Abfragen abdecken – und laufen Sie ihn auf jede bedeutsame Änderung erneut (neuer Ingest, Embedding-Modell-Tausch, Chunk-Größe-Tausch, Prompt-Tweak). Verfolgen Sie Abruf-Genauigkeit (erschien der richtige Chunk in Top-K?), Generierungs-Treue (passt die Antwort zum Chunk?) und Verweigerungs-Rate (sagt das System „nicht im Bestand", wenn es sollte?). Trulens und RAGAS automatisieren dies; manuelle Bewertung von 30 Abfragen ist auch fein und oft genauer.',
          },
          {
            q: 'Welche Hardware benötige ich für 10.000 Dokumente?',
            a: 'Als praktischer Ausgangspunkt: 32 GB RAM, eine SSD mit reichlich freiem Platz und möglichst eine GPU mit mindestens 8 GB VRAM oder ein Apple-Silicon-Mac mit 32 GB Unified Memory. Das ist eine Empfehlung, kein hartes Minimum. Die GPU zählt vor allem bei der ersten Indexierung und beim Antworttempo.',
          },
          {
            q: 'Kann ich Multi-User-RAG lokal bedienen?',
            a: 'Ja. Schalten Sie Open WebUI davor oder verpacken Sie Ihren Stack in einen kleinen FastAPI-Dienst. Bei mehreren Nutzern brauchen Sie Konten, Zugriffsregeln, damit jeder nur seine Dokumente sieht, und Rate-Limits. Testen Sie die Zugriffsregeln, bevor vertrauliche Dateien hinzukommen, und machen Sie einen Lasttest mit der erwarteten Nutzerzahl.',
          },
          {
            q: 'Ist das DSGVO-konform, wenn die Dokumente lokal bleiben?',
            a: 'Nicht automatisch. Wenn Modell und Index auf eigener Hardware laufen, wird der Dokumenttext nicht an einen Cloud-KI-Anbieter geschickt. Enthalten die Dateien personenbezogene Daten, brauchen Sie trotzdem eine Rechtsgrundlage, Zugriffskontrolle, ein Löschkonzept (auch für Vektoren und Backups) und eine Dokumentation. Prüfen Sie Telemetrie-Einstellungen und Online-Funktionen der Werkzeuge und lassen Sie Ihren Fall datenschutzrechtlich beurteilen. Dies ist keine Rechtsberatung.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[Quivr im Test](/de/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Hintergrund zu Quivr; das [Repository](https://github.com/The-Vibe-Company/quivr) beschreibt inzwischen eine Engine für Suche und Benachrichtigungen über eingehende Dokumente.',
          '[AnythingLLM vs. PrivateGPT vs. Open WebUI: Best Local RAG in 2026](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) – Basis-Kontext zum Wählen der Desktop-RAG-Plattform vor Skalierung.',
          '[Best Embedding Models for Local RAG in 2026](/de/power-local-llm/best-embedding-models-local-rag-2026) – Embedding-Wahl ist die einzelne wichtigste Entscheidung vor Indexierung von 10.000 Dokumenten.',
          '[Local RAG for Private Business Data](/de/power-local-llm/local-rag-for-private-business-data) – natürliche Eskalation, wenn persönliche-Skalen-RAG Enterprise-Compliance-Anforderungen trifft.',
          '[RAGFlow: Tiefes Dokumentenverständnis & Zitate](/de/power-local-llm/ragflow-document-understanding-rag-review) – für Sammlungen aus gescannten Verträgen und Tabellen statt reinem Text lohnt sich RAGFlows layoutbewusstes Parsing trotz aufwändigerem Setup.',
          '[Build Local RAG on Your PDFs in 30 Minutes (Ollama + AnythingLLM)](/de/power-local-llm/local-rag-on-your-pdfs-step-by-step) – das Eintritts-Level-Setup, bevor Sie die Skalierungs-Klippe treffen.',
          '[RAG Explained: How to Ground AI Answers in Real Data (2026)](/de/prompt-engineering/rag-explained) – Konzept-Autorität auf was RAG ist und warum jede Abruf-Komponente zählt.',
          '[Local LLM Hardware Guide](/de/local-llms/local-llm-hardware-guide) – Hardware-Großen-Referenz für 10.000+ Dokument-Bestände.',
          '[Power Local LLM Hub](/de/power-local-llm) – vollständiger Leitfaden-Bibliothek für den Cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '1000+ PDFs lokal chatten: RAG-Skalierung über Demo-Beispiele',
      description: 'Entscheidungshilfe zur Skalierung von lokalem RAG auf 1.000 bis 10.000+ PDFs: vier Setups im Vergleich sowie Hybrid-Suche, Reranking, Metadatenfilter und hierarchische Suche.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/de/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'Lokales RAG',
        },
        {
          '@type': 'Thing',
          name: 'Hybrid-Suche',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'Reranking',
        },
        {
          '@type': 'Thing',
          name: 'Hierarchischer Abruf',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Startseite',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '1000+ PDFs lokal chatten: RAG-Skalierung über Demo-Beispiele',
          item: 'https://www.promptquorum.com/de/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-fr.webp',
    title: 'Discuter avec 1000+ fichiers PDF en local : Évolution du RAG au-delà des démos',
    seoTitle: 'Discuter avec 1000 PDF en local : RAG privé sans cloud',
    intro: 'Un guide de choix pour les collections personnelles de 1 000 à plus de 10 000 fichiers : bibliothèques de recherche, archives juridiques, wikis internes. Il compare quatre configurations locales (AnythingLLM, LlamaIndex, Ollama avec ChromaDB, Ollama avec Qdrant), explique la recherche hybride, le reranking et le filtrage par métadonnées, et montre comment estimer le stockage et tester la qualité sur vos propres fichiers.',
    metaDescription: 'RAG local sur 1 000 à 10 000+ PDF : comparez AnythingLLM, LlamaIndex, ChromaDB et Qdrant, ajoutez recherche hybride et reranking, estimez le stockage.',
    twitterDescription: 'Interroger des milliers de PDF sur votre machine : quelle configuration choisir, quand ajouter recherche hybride et reranker, et quel stockage prévoir.',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: 'Utilisateurs avancés, chercheurs, juristes et développeurs avec 1 000 à plus de 10 000 fichiers, pour qui les réglages RAG par défaut ne remontent plus les bons passages.',
    readTime: '14 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'RAG local à grande échelle',
    targetKeywords: [
      'chat with 1000 pdfs locally',
      'local rag scaling',
      'rag for thousands of documents',
      'hierarchical retrieval local',
      'hybrid search bm25 vector local',
      'local rag 10000 documents',
    ],
    leadAnswerBlock: '**Pour interroger plus de 1 000 PDF en local, améliorez la recherche avant d\'acheter du matériel : (1) la recherche hybride (mots-clés BM25 et vecteurs), (2) un reranker sur les meilleurs candidats, (3) des filtres de métadonnées et, pour les très grandes collections, (4) un index de résumés au-dessus de l\'index de chunks. En règle générale : AnythingLLM jusqu\'à environ 1 000 documents, LlamaIndex de 1 000 à 5 000, votre propre script Ollama + ChromaDB de 5 000 à 10 000, puis Ollama + Qdrant au-delà.**',
    quickAnswerTop: {
      fr: {
        question: 'Comment construire un RAG local pour 1 000 à plus de 10 000 PDF ?',
        answer: 'Choisissez selon la taille de la collection. Ces paliers sont une règle empirique de notre part, pas des résultats de mesure : AnythingLLM (jusqu\'à environ 1 000 documents), LlamaIndex avec index de résumés (1 000 à 5 000), Ollama + ChromaDB avec votre recherche par mots-clés et un reranker (5 000 à 10 000), Ollama + Qdrant avec requêtes hybrides et filtres (au-delà). À grande échelle, le problème habituel est la qualité de la recherche : plus il y a de documents, plus de passages ressemblent à votre question.',
        bullets: [
          'Prenez la configuration la plus simple adaptée à votre volume',
          'Les vecteurs bruts sont petits : 100 000 chunks en 768 dimensions pèsent environ 300 Mo hors index',
          'Le temps d\'indexation dépend du matériel et des PDF : chronométrez 100 fichiers et extrapolez',
          'Ajoutez la recherche hybride si des références exactes sont manquées',
          'Un reranker aide quand le bon document est trouvé mais le mauvais passage cité',
          'Les PDF scannés exigent d\'abord une reconnaissance de caractères (OCR)',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Pourquoi le RAG standard échoue au-delà de 1.000 documents',
        anchor: '#why-defaults-break',
      },
      {
        label: 'Arborescence décisionnelle',
        anchor: '#decision-tree',
      },
      {
        label: 'Tableau comparatif des architectures',
        anchor: '#architecture-comparison',
      },
      {
        label: 'Option 1 : AnythingLLM ajusté (100-1k docs)',
        anchor: '#option-anythingllm',
      },
      {
        label: 'Option 2 : LlamaIndex local (1k-5k docs)',
        anchor: '#option-llamaindex',
      },
      {
        label: 'Option 3 : Ollama + ChromaDB personnalisé (5k-10k docs)',
        anchor: '#option-chromadb',
      },
      {
        label: 'Option 4 : Ollama + Qdrant production (10k+ docs)',
        anchor: '#option-qdrant',
      },
      {
        label: 'Recherche hybride : BM25 + Vecteur',
        anchor: '#hybrid-search',
      },
      {
        label: 'Reranking : Le passage de raffinement Top-N',
        anchor: '#reranking',
      },
      {
        label: 'Filtrage par métadonnées pour grandes collections',
        anchor: '#metadata-filtering',
      },
      {
        label: 'Motifs de récupération hiérarchique',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: 'Tester votre propre collection',
        anchor: '#benchmarks',
      },
      {
        label: 'Dimensionnement du stockage et configuration matérielle',
        anchor: '#storage-hardware',
      },
      {
        label: 'Indexation incrémentale et déduplication',
        anchor: '#incremental-indexing',
      },
      {
        label: 'Surveillance de la qualité RAG à grande échelle',
        anchor: '#monitoring',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Lectures complémentaires',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**La difficulté principale à grande échelle est de trouver le bon passage :** plus de documents, c\'est plus de quasi-correspondances.',
          '**Choix selon la taille (règle empirique) :** AnythingLLM jusqu\'à environ 1 000 documents ; LlamaIndex de 1 000 à 5 000 ; Ollama + ChromaDB de 5 000 à 10 000 ; Ollama + Qdrant au-delà.',
          '**Trois améliorations, dans l\'ordre :** recherche hybride (BM25 + vecteurs), reranker, filtres de métadonnées.',
          '**Les vecteurs prennent peu de place :** 100 000 chunks en 768 dimensions représentent environ 300 Mo bruts, hors texte, index et sauvegardes.',
          '**Mesurez vous-même l\'indexation :** elle varie fortement selon le GPU, le CPU, la mise en page et l\'OCR. Commencez par 100 fichiers.',
          '**Changer de modèle d\'embedding impose de tout réindexer.** Testez-le sur un échantillon avant d\'indexer 10 000 documents.',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: 'Pourquoi le RAG standard échoue au-delà de 1.000 documents',
        content: '**Une configuration qui fonctionne sur 20 PDF peut donner des réponses faibles sur 5 000 sans que rien ne soit cassé.** L\'index contient alors beaucoup de passages semblables, et les réglages par défaut n\'en transmettent que quelques-uns au modèle.',
        items: [
          '**Les textes proches se concurrencent :** des milliers de contrats ou d\'articles similaires visent les mêmes places.',
          '**La recherche vectorielle seule peut rater des termes exacts :** les embeddings distinguent mal « Section 230(c)(1) » de « Section 9 ». La recherche par mots-clés (BM25) les compare littéralement.',
          '**Peu d\'extraits en contexte :** AnythingLLM, par exemple, en envoie 4 par défaut. Si le meilleur passage est 12e, le modèle ne le voit jamais.',
          '**Pas de filtrage :** une question sur un auteur ou une année parcourt quand même tous les chunks.',
          '**Idées coupées :** des chunks très petits ou sans chevauchement séparent clauses et raisonnements.',
          '**Embeddings mélangés :** les vecteurs de deux modèles différents ne sont pas comparables. Un seul modèle par index.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Il n\'existe pas de nombre fixe de chunks à partir duquel la recherche échoue. Cela dépend de la similarité de vos documents, de vos questions et de vos réglages. Testez avec vos propres questions (voir la section sur le suivi de la qualité).',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Arborescence décisionnelle : Choisissez d\'abord par taille du corpus',
        content: '**Choisissez la configuration la plus simple adaptée à votre volume.** Ajouter un reranker ou des filtres plus tard reste faisable ; changer de base vectorielle impose de réindexer.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La façon la plus simple d\'interroger jusqu\'à environ 1 000 PDF en local est AnythingLLM Desktop avec un modèle local via Ollama : sans code, par glisser-déposer, avec un reranking en option.',
          },
          {
            type: 'plain-terms',
            text: 'Imaginez quatre tailles. Une application de bureau pour quelques centaines à un millier de fichiers. Un court script Python avec LlamaIndex pour quelques milliers. Au-dessus, votre propre script avec base vectorielle et recherche par mots-clés. Passé dix mille, un serveur de base de données dédié (Qdrant).',
          },
        ],
        items: [
          '**Jusqu\'à environ 1 000 documents :** AnythingLLM Desktop, sans code. Voir [le guide pas à pas](/fr/power-local-llm/local-rag-on-your-pdfs-step-by-step).',
          '**1 000 à 5 000 :** LlamaIndex avec DocumentSummaryIndex et VectorStoreIndex, Ollama pour le modèle et les embeddings.',
          '**5 000 à 10 000 :** votre propre pile Python avec Ollama, ChromaDB, un index BM25 (par exemple [Tantivy](https://github.com/quickwit-oss/tantivy)) et le reranker BGE-reranker-v2-m3.',
          '**Plus de 10 000 :** Ollama + [Qdrant](https://qdrant.tech/documentation/) avec vecteurs denses et creux, filtres et reranker.',
          '**Plusieurs utilisateurs :** placez Open WebUI ou un petit service FastAPI devant, avec comptes, droits d\'accès et limitation de débit.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si votre collection grossit vite, commencez un palier plus haut pour éviter une migration.',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: 'Tableau comparatif des architectures',
        content: '**Les quatre configurations diffèrent surtout par ce que vous devez construire.** Les plages de documents sont des règles empiriques de la rédaction ; les fonctions proviennent du code et de la documentation des projets. Les cinq projets cités (AnythingLLM, LlamaIndex, ChromaDB, Qdrant, Ollama) ont connu une activité sur leur dépôt dans les trois mois précédant la dernière mise à jour de cette page.',
        columns: [
          'Configuration',
          'Effort',
          'Recherche hybride',
          'Reranking',
          'Adapté à',
        ],
        rows: [
          {
            Configuration: 'AnythingLLM',
            Effort: 'Sans code',
            'Recherche hybride': 'Aucune option intégrée trouvée',
            Reranking: 'Option intégrée (LanceDB)',
            'Adapté à': '~1 000 docs max',
          },
          {
            Configuration: 'LlamaIndex',
            Effort: 'Court script Python',
            'Recherche hybride': 'Via des extensions',
            Reranking: 'Via des extensions',
            'Adapté à': '1 000-5 000',
          },
          {
            Configuration: 'Ollama + ChromaDB',
            Effort: 'Pile Python maison',
            'Recherche hybride': 'BM25 à ajouter',
            Reranking: 'À ajouter',
            'Adapté à': '5 000-10 000',
          },
          {
            Configuration: 'Ollama + Qdrant',
            Effort: 'Python + Docker',
            'Recherche hybride': 'Intégrée (creux + dense)',
            Reranking: 'À ajouter',
            'Adapté à': '10 000+',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: 'Option 1 : AnythingLLM ajusté (100-1.000 documents)',
        content: '**L\'option la plus simple : une application de bureau qui lit les PDF, DOCX et Markdown, stocke les vecteurs dans LanceDB et fonctionne avec Ollama.** La dernière version lors de notre vérification était la [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases) (11 décembre 2026).',
        items: [
          '**Modèle :** par exemple Qwen3 8B via Ollama (`ollama pull qwen3:8b`, environ 5 Go). Avec beaucoup plus de mémoire, `qwen3:30b` (environ 19 Go) est possible.',
          '**Embedder :** le modèle par défaut est all-MiniLM-L6-v2, de petite taille. Essayez `nomic-embed-text` via Ollama et comparez sur vos questions.',
          '**Reranking :** dans les réglages de base vectorielle de l\'espace de travail, choisissez la recherche optimisée pour la précision (avec reranking). Plus lente, elle fonctionne avec LanceDB, le stockage par défaut.',
          '**Découpage :** dans les réglages du text splitter. La taille est comptée en caractères et le chevauchement par défaut est faible (20). Essayez par exemple 200 avant de tout indexer.',
          '**Extraits en contexte :** passez de 4 à 6-8 si des informations manquent.',
          '**Des espaces de travail séparés** (articles, contrats, notes) écartent les passages hors sujet.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Nous n\'avons pas trouvé de recherche hybride BM25 intégrée dans AnythingLLM. Si les recherches de références exactes échouent même avec le reranking, passez à une pile avec recherche hybride.',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: 'Option 2 : LlamaIndex local (1.000-5.000 documents)',
        content: '**LlamaIndex permet de construire en un court script Python une recherche par résumés et un routage des requêtes, les modèles tournant sur votre machine via Ollama.**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**Installation :** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama`, puis `ollama pull qwen3:8b` et `ollama pull nomic-embed-text`.',
          '**Index de résumés :** DocumentSummaryIndex rédige un résumé par document à l\'indexation, pour choisir d\'abord les documents puis les passages. Le modèle traite chaque document, ce qui est long sur de gros volumes.',
          '**Routage :** RouterQueryEngine peut envoyer les questions générales aux résumés et les questions précises aux chunks.',
          '**Fenêtre de phrases :** renvoie la phrase trouvée avec ses voisines, utile en droit et en recherche.',
          '**Persistance :** `index.storage_context.persist(persist_dir=...)` enregistre l\'index pour ne pas le reconstruire.',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: 'Option 3 : Ollama + ChromaDB personnalisé (5.000-10.000 documents)',
        content: '**Avec votre propre pile, vous contrôlez chaque étape : ChromaDB pour les vecteurs et métadonnées, un index par mots-clés séparé et un reranker.**',
        items: [
          '**Composants :** Ollama, ChromaDB, un index BM25 comme Tantivy et [BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) (Apache 2.0, poids d\'environ 2.3 Go).',
          '**Recherche hybride :** la documentation de Chroma présente son API de recherche hybride comme une fonction de Chroma Cloud. En local, lancez BM25 à part et fusionnez les deux listes.',
          '**Métadonnées :** enregistrez `source_filename`, `page_number`, `document_type`, `author`, `year`, puis filtrez avec `where={"document_type": "contract"}`.',
          '**Lots :** calculez les embeddings et insérez par lots. Un GPU accélère nettement embedding et reranking.',
          '**Sauvegarde :** Chroma en local écrit dans un dossier. Arrêtez le processus puis copiez-le.',
          '**Les anciens tutoriels** utilisent souvent Whoosh. Son [dépôt d\'origine](https://github.com/mchaput/whoosh) n\'a pas été mis à jour depuis le 3 janvier 2024 ; préférez une bibliothèque maintenue.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Faites du reranker une étape désactivable et comparez les réponses avec et sans sur vos questions de test : vous saurez si l\'attente supplémentaire se justifie.',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: 'Option 4 : Ollama + Qdrant (10.000+ documents)',
        content: '**Qdrant est un serveur de base vectorielle qui traite vecteurs denses, vecteurs creux (type mots-clés) et filtres en une seule requête.** Il tourne dans Docker sur votre machine : `docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`.',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**Requêtes hybrides :** un vecteur dense et un creux par chunk, fusionnés par Reciprocal Rank Fusion.',
          '**Score type BM25 :** activez le modificateur IDF sur le vecteur creux et générez ces vecteurs avec un encodeur BM25, par exemple via FastEmbed.',
          '**Index de payload :** créez-les pour les champs filtrés (`author`, `year`, `document_type`).',
          '**Deux niveaux :** une seconde collection avec un vecteur de résumé par document sélectionne d\'abord les documents.',
          '**Sécurité :** une instance neuve n\'a pas d\'authentification. Limitez le port à localhost ou définissez une clé d\'API.',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: 'Recherche hybride : BM25 + Vecteur beau l\'un seul',
        content: '**La recherche hybride combine une recherche par mots-clés et une recherche vectorielle.** La première trouve les termes exacts, la seconde la même idée formulée autrement.',
        items: [
          '**Limite des vecteurs :** les références rares comme « RFC 9110 section 7.4 » ou un numéro de contrat.',
          '**Limite de BM25 :** les paraphrases. « Comment annuler ? » ne partage aucun mot avec une section « Procédures de résiliation ».',
          '**Reciprocal Rank Fusion (RRF) :** chaque chunk reçoit `1/(k+rank_dense) + 1/(k+rank_bm25)`, avec souvent k = 60, puis on trie.',
          '**Recette de départ :** environ 25 résultats par méthode, fusion, reranking, les 6 à 8 meilleurs au modèle.',
          '**Coût :** un second index à maintenir, sauf si la base stocke les deux.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant, Weaviate et LanceDB documentent une recherche hybride intégrée. Avec ChromaDB en local, prévoyez d\'ajouter la partie mots-clés.',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: 'Reranking : Le passage raffinement Top-N',
        content: '**Un reranker lit ensemble la question et chaque passage candidat, puis reclasse les candidats.** Il aide surtout quand le bon document est trouvé mais que le mauvais passage arrive en tête.',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) :** multilingue, Apache 2.0, environ 2.3 Go de poids.',
          '**Pourquoi il classe mieux :** les embeddings encodent question et passage séparément ; un cross-encoder note la paire.',
          '**Emplacement :** après la recherche, avant le modèle. Reclassez 25 à 50 candidats, gardez-en 6 à 8.',
          '**Alternatives :** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2) tourne aussi en local. Les services hébergés comme Cohere Rerank envoient votre texte au fournisseur.',
          '**Latence :** il ajoute du temps à chaque question, bien plus sur CPU que sur GPU. Mesurez chez vous.',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: 'Filtrage métadonnées : Rétrécissez avant espace recherche',
        content: '**Les filtres de métadonnées réduisent la recherche avant la comparaison des passages.** Si l\'année, l\'auteur ou le type sont connus, inutile de parcourir le reste.',
        items: [
          '**À enregistrer à l\'indexation :** `source_filename`, `page_number`, `document_type`, `author`, `year`, `language`, plus vos champs comme `case_number` ou `project_id`.',
          '**Exemple :** « Que disait le compte rendu du conseil du T3 2024 sur les prix ? » Filtrez sur `document_type`, `year`, `quarter`, puis cherchez.',
          '**Prise en charge :** Qdrant, Weaviate, ChromaDB et LanceDB proposent la recherche filtrée.',
          '**Extraction automatique :** un modèle local peut extraire dates, parties ou numéros de dossier. Vérifiez par sondage.',
          '**Attention :** une métadonnée fausse masque la bonne réponse ; gardez la possibilité de chercher sans filtre.',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: 'Motifs récupération hiérarchique',
        content: '**La recherche hiérarchique maintient un index de résumés et un index de chunks.** Elle trouve d\'abord les documents probables, puis les passages.',
        items: [
          '**Résumés :** un modèle local en rédige un court par document. C\'est souvent l\'étape la plus lente.',
          '**Deux étapes :** chercher dans les résumés, retenir quelques documents, puis chercher dans leurs chunks.',
          '**Surtout utile** pour les questions transversales, par exemple « comparez la façon dont ces articles traitent X ».',
          '**Contrepartie :** indexation plus longue et une étape de plus ; un sujet absent du résumé peut faire manquer un détail.',
          '**Dans LlamaIndex :** DocumentSummaryIndex avec RouterQueryEngine.',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Comment tester votre propre collection',
        content: '**Nous ne publions pas de chiffres de vitesse ou de précision pour ces configurations, car ils dépendent fortement de vos PDF et de votre matériel.** Vous pouvez obtenir les vôtres en un après-midi. Le tableau montre la seule valeur calculable à l\'avance : la taille brute des vecteurs.',
        items: [
          '**Hypothèses :** environ 10 chunks par document, 768 dimensions, 4 octets par valeur (3 072 octets par vecteur). Index, texte et métadonnées s\'ajoutent.',
          '**Indexation :** chronométrez 100 fichiers typiques et extrapolez.',
          '**Temps de réponse :** posez 30 vraies questions, notez la réponse typique et la plus lente, en séparant recherche et génération.',
          '**Qualité :** vérifiez pour chaque question que le bon passage figure parmi les chunks retrouvés.',
          '**Un changement à la fois :** reranker, taille des chunks, embedder.',
        ],
        columns: [
          'Documents',
          'Chunks (hypothèse)',
          'Vecteurs bruts',
        ],
        rows: [
          {
            Documents: '100',
            'Chunks (hypothèse)': '1 000',
            'Vecteurs bruts': 'environ 3 Mo',
          },
          {
            Documents: '1 000',
            'Chunks (hypothèse)': '10 000',
            'Vecteurs bruts': 'environ 31 Mo',
          },
          {
            Documents: '10 000',
            'Chunks (hypothèse)': '100 000',
            'Vecteurs bruts': 'environ 307 Mo',
          },
          {
            Documents: '50 000',
            'Chunks (hypothèse)': '500 000',
            'Vecteurs bruts': 'environ 1.5 Go',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: 'Dimensionnement stockage et configuration matérielle',
        content: '**Les vecteurs remplissent rarement le disque ou la mémoire ; le modèle de langage et les PDF d\'origine sont généralement plus gros.**',
        items: [
          '**Estimation :** chunks × dimensions × 4 octets pour les vecteurs bruts. Le [guide de dimensionnement de Qdrant](https://qdrant.tech/documentation/capacity-planning/) y ajoute l’index de recherche, le suivi des identifiants et environ 20 % de marge.',
          '**Modèle :** Qwen3 8B représente environ 5 Go dans Ollama et demande davantage à l\'usage selon le contexte.',
          '**RAM :** 16 Go suffisent pour démarrer avec quelques milliers de documents et un modèle 8B ; 32 Go donnent de la marge.',
          '**GPU ou Apple Silicon :** accélère l\'indexation initiale et les réponses. Le CPU seul fonctionne, lentement.',
          '**Disque :** un SSD est vivement recommandé, avec de la place pour les originaux, le texte, les index et une sauvegarde.',
          '**Scans :** l\'OCR peut être plus long que l\'embedding. Faites-le une fois et conservez le texte.',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: 'Indexation incrémentale et déduplication',
        content: '**Ajouter 100 nouveaux PDF index 10.000-document ne devrait forcer ré-indexation tous 10.000.** Chaque architecture ce guide supporte adds incrémentales ; problème plus raide dupe-proche détection déduplication, qui silencieusement double-compte chunks confondent récupération.',
        items: [
          '**Hash-basée dupe exacte ingest** : SHA-256 octets fichier brut. Passer fichiers hash déjà index. Bon marché, attrape fichiers identiques, manque quasi-dupes (passes OCR différentes même scan, conversions format).',
          '**Dupe content-hash** : SHA-256 texte plain extrait après normalisation whitespace. Attrape même document formats fichier différents.',
          '**MinHash quasi-dupes** : corpus juridique académique où versions multiples même document s\'accumulent, calculez MinHash signature (~128 bytes document) passez fichiers threshold similarité Jaccard existant entrée.',
          '**IDs document à jamais** : jamais ré-utilisez ID document après suppression. Vector stores souvent ré maintiennent briefly ; ré-utilisation IDs causes confusion silencieuse. Utilisez UUIDs ou IDs hash-basés.',
          '**Re-embedding changement embedder** : chaque architecture force ré-indexation complète changez embedding modèle. Planifiez choix embedder vos commit avant indexation 10.000 documents.',
          '**Efface** : ChromaDB et Qdrant supportent suppression point par ID. LanceDB demande pass compaction reclaim disk space – planifiez hebdomadaire si vous supprimez plus ~5% corpus par mois.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Erreur silencieuse la plus commune systèmes RAG personnels long-terme est ingest dupliqué : même papier ajouté deux formats différents, ou même wiki page exportée fois. Symptômes incluent « modèle cite constamment même chunk trois fois » et « requêtes synthèse deviennent bizarrement répétitives ». Ajoutez content-hash dedup avant dépasser 1.000 documents.',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: 'Surveillance qualité RAG grande échelle',
        content: '**Système RAG 10.000-document silencieusement se dégrade temps ajoutez documents, swappez modèles, découvrez cas limites. Fix petit harness évaluation – 30-50 paires requête/réponse hand-curated – ré-exécuté chaque changement significatif.** Cinq minutes évaluation prévient semaines chasse confuse.',
        items: [
          '**Construisez petit ensemble or** : 30-50 requêtes vous connaissez réponse correcte, dessinées usage réel. Incluez fact recall (5-10), synthèse (5-10), cross-document (5-10), cas limites (5-10), requêtes known-miss (5-10) où réponse pas corpus.',
          '**Suivez trois métriques par requête** : précision récupération (chunk correct apparaissait top-K?), fidélité génération (réponse match chunk?), taux refus (système dit correctement « pas corpus » requêtes known-miss?).',
          '**Ré-exécutez chaque changement significatif** : nouveaux ingest batches, swaps embedder, chunk-size changes, tweaks prompt. Diffez résultats vs. run précédent ; flagez requête dont récupération précision ou réponse changea.',
          '**Trulens ou RAGAS** frameworks eval automatisés. Tous deux fonctionne local intègrent LlamaIndex. Scoring manuel 30-50 requêtes aussi fien souvent plus précis.',
          '**Latence :** suivez les temps de réponse typiques et les plus longs. S\'ils augmentent nettement, vérifiez la mémoire libre, les réglages de l\'index et le nombre de candidats transmis au reranker.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'À quel nombre de documents les paramètres RAG standard échouent-ils?',
            a: 'Il n\'y a pas de chiffre fixe. Les problèmes apparaissent quand de nombreux passages ressemblent à la question et que peu sont transmis au modèle : avec quelques centaines de contrats quasi identiques, ou seulement après des milliers d\'articles variés. Tenez une liste de questions de test, puis essayez plus d\'extraits, le reranking, la recherche hybride et les filtres.',
          },
          {
            q: 'Dois-je utiliser recherche hybride (BM25 + Vecteur)?',
            a: 'En général oui, si vos questions contiennent des termes exacts (noms, articles de loi, références produit). Les vecteurs gèrent les paraphrases, BM25 les correspondances littérales, et la Reciprocal Rank Fusion combine les deux. Qdrant, Weaviate et LanceDB documentent une recherche hybride intégrée ; avec ChromaDB en local, ajoutez vous-même l\'index de mots-clés.',
          },
          {
            q: 'Quel stockage demandent 1.000 PDF après embedding?',
            a: 'En supposant environ 10 000 chunks pour 1 000 documents et des embeddings à 768 dimensions, les vecteurs bruts occupent environ 31 Mo. Index, texte, métadonnées et index de mots-clés s\'ajoutent, et les PDF d\'origine sont généralement bien plus lourds. Calcul : chunks × dimensions × 4 octets.',
          },
          {
            q: 'Le reranking aide-t-il grande échelle?',
            a: 'Souvent, surtout quand le bon document est trouvé mais que le mauvais passage est cité. Un reranker comme BGE-reranker-v2-m3 reclasse les 25 à 50 meilleurs candidats. Il allonge chaque question : comparez réponses et délais avec et sans.',
          },
          {
            q: 'Comment je gère documents dupliqués ou quasi-dupliqués?',
            a: 'Trois-couche dedup : SHA-256 octets fichier brut (attrape fichiers identiques), SHA-256 texte plain extrait après normalisation whitespace (attrape différents formats du même contenu), et MinHash signatures avec Jaccard threshold ~0.85 (attrape quasi-dupes comme versions multiples ou variantes OCR). Exécutez toutes trois ingest avant embedding. Symptôme plus courant dedup sauté est « requêtes synthèse deviennent bizarrement répétitives » – même chunk stocké trois fois sous trois IDs, donc LLM voit trois fois contexte.',
          },
          {
            q: 'Puis-je ajouter documents incremental sans ré-indexer tout?',
            a: 'Oui, chaque architecture ce guide supporte adds incremental. ChromaDB et Qdrant acceptent chunks nouveaux appels insert simple ; LanceDB ajoute ses fichiers append-only ; LlamaIndex enveloppe un d\'eux. Exception est changement embedding modèle – force ré-indexation complète car mélanger embeddings deux versions modèle une index dégrade silencieusement. Choisissez embedder avant dépasser 5.000 documents et vos commit pour mininum un an.',
          },
          {
            q: 'Dois-je utiliser filtrage métadonnées grandes collections?',
            a: 'Oui, si vos métadonnées sont fiables. Filtrer par auteur, année ou type écarte le contenu inutile avant la recherche. Ajoutez les champs à l\'indexation, car les ajouter ensuite impose généralement de retraiter les fichiers.',
          },
          {
            q: 'Comment je surveille qualité RAG grande échelle?',
            a: 'Construisez petit ensemble or – 30-50 paires requête/réponse hand-curated couvrant fact recall, synthèse, cross-document, cas limites, requêtes known-miss – et ré-exécutez chaque changement significatif (nouveau ingest, embedder swap, chunk-size change, prompt tweak). Suivez précision récupération (chunk correct apparaissait top-K?), fidélité génération (réponse match chunk?), taux refus (système dit « pas corpus » quand il devrait?). Trulens et RAGAS automatisent ceci ; scoring manuel 30 requêtes aussi fien souvent plus précis.',
          },
          {
            q: 'Quel matériel demande 10.000 documents?',
            a: 'Comme point de départ : 32 Go de RAM, un SSD avec beaucoup d\'espace libre et idéalement un GPU de 8 Go de VRAM ou plus, ou un Mac Apple Silicon avec 32 Go de mémoire unifiée. C\'est une recommandation, pas un minimum strict. Le GPU compte surtout pour l\'indexation initiale et la vitesse de réponse.',
          },
          {
            q: 'Puis-je servir multi-user RAG localement?',
            a: 'Oui. Placez Open WebUI devant ou encapsulez votre pile dans un petit service FastAPI. À plusieurs, il faut des comptes, des droits pour que chacun ne voie que ses documents et une limitation de débit. Testez ces droits avant d\'ajouter des fichiers confidentiels, et faites un test de charge.',
          },
          {
            q: 'Garder les documents en local suffit-il pour être conforme au RGPD ?',
            a: 'Non, pas à lui seul. Faire tourner le modèle et l\'index sur votre matériel évite d\'envoyer le texte à un fournisseur d\'IA dans le cloud, mais si les fichiers contiennent des données personnelles, il faut toujours une base légale, un contrôle d\'accès, un processus de suppression (vecteurs et sauvegardes compris) et une documentation. La CNIL publie des recommandations sur l\'IA. Vérifiez la télémétrie et les fonctions en ligne de vos outils et consultez un spécialiste. Ceci n\'est pas un conseil juridique.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Test de Quivr](/fr/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — contexte sur Quivr ; son [dépôt](https://github.com/The-Vibe-Company/quivr) décrit désormais un moteur de recherche et d\'alertes sur les documents entrants.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI : Meilleur RAG local en 2026](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) – contexte base pour choisir plateforme RAG desktop avant évolution.',
          '[Meilleurs modèles embedding pour RAG local en 2026](/fr/power-local-llm/best-embedding-models-local-rag-2026) – choix embedder décision seule plus importante avant indexation 10.000 documents.',
          '[RAG local pour données business privées](/fr/power-local-llm/local-rag-for-private-business-data) – escalade naturelle quand RAG scale-personnel rencontre exigences compliance enterprise.',
          '[RAGFlow : compréhension approfondie des documents et citations](/fr/power-local-llm/ragflow-document-understanding-rag-review) – pour des collections dominées par des contrats scannés et des tableaux plutôt que du texte brut, l\'analyse sensible à la mise en page de RAGFlow vaut l\'installation plus lourde.',
          '[Construisez RAG local sur vos PDF en 30 minutes (Ollama + AnythingLLM)](/fr/power-local-llm/local-rag-on-your-pdfs-step-by-step) – setup level-entrée avant vous hittez falaise évolution.',
          '[RAG Expliqué : Ancrez réponses IA dans données réelles (2026)](/fr/prompt-engineering/rag-explained) – autorité concept sur RAG est et pourquoi chaque composant récupération compte.',
          '[Guide matériel LLM local](/fr/local-llms/local-llm-hardware-guide) – référence dimensionnement matériel corpus 10.000+ documents.',
          '[Centre Power Local LLM](/fr/power-local-llm) – bibliothèque guide complète cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Discuter avec 1000+ fichiers PDF en local : Évolution du RAG au-delà des démos',
      description: 'Guide pour passer un RAG local de 1 000 à plus de 10 000 PDF : quatre configurations comparées, recherche hybride, reranking, filtres de métadonnées et recherche hiérarchique.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/fr/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'RAG local',
        },
        {
          '@type': 'Thing',
          name: 'Recherche hybride',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'Reranking',
        },
        {
          '@type': 'Thing',
          name: 'Récupération hiérarchique',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Accueil',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Discuter avec 1000+ fichiers PDF en local : Évolution du RAG au-delà des démos',
          item: 'https://www.promptquorum.com/fr/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-ja.webp',
    title: '1000+ PDFをローカルでチャット: プロダクションレベルのRAG構築',
    seoTitle: '1000+ PDFをローカルチャット: RAGスケーリングアーキテクチャ2026',
    intro: '1,000〜10,000件以上の個人文書コレクション（研究資料、法務アーカイブ、社内Wiki）向けの選定ガイドです。4つのローカル構成（AnythingLLM、LlamaIndex、Ollama＋ChromaDB、Ollama＋Qdrant）を比較し、ハイブリッド検索・リランキング・メタデータ絞り込みを解説します。必要な容量の見積もり方と、自分のファイルで検索精度を確かめる方法も紹介します。',
    metaDescription: '1,000〜10,000件超のPDFをローカルRAGで扱う方法。AnythingLLM・LlamaIndex・ChromaDB・Qdrantを比較し、ハイブリッド検索と容量の目安を解説します。',
    twitterDescription: '数千件のPDFを手元のPCで検索。どの構成を選ぶか、ハイブリッド検索とリランカーをいつ入れるか、ベクトルの容量はどれくらいかを解説します。',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: '1,000〜10,000件以上のファイルを持ち、RAGの初期設定では正しい箇所が見つからなくなったパワーユーザー、研究者、法務担当者、開発者。',
    readTime: '14分で読める',
    educationalLevel: 'Advanced',
    primaryTerm: '大規模ローカルRAG',
    targetKeywords: [
      'chat with 1000 pdfs locally',
      'local rag scaling',
      'rag for thousands of documents',
      'hierarchical retrieval local',
      'hybrid search bm25 vector local',
      'local rag 10000 documents',
    ],
    leadAnswerBlock: '**1,000件を超えるPDFをローカルで扱うには、ハードウェアを買う前に検索を改善します。(1) ハイブリッド検索（BM25のキーワード検索＋ベクトル検索）、(2) 上位候補のリランキング、(3) メタデータによる絞り込み、非常に大規模な場合は (4) チャンク索引の上に置く要約索引です。目安として、約1,000件まではAnythingLLM、1,000〜5,000件はLlamaIndex、5,000〜10,000件はOllama＋ChromaDBの自作スクリプト、それ以上はOllama＋Qdrantです。**',
    quickAnswerTop: {
      ja: {
        question: '1,000〜10,000件以上のPDFに対応するローカルRAGはどう作りますか？',
        answer: 'コレクションの規模で選びます。以下の区分は測定結果ではなく当サイトの目安です。AnythingLLM（約1,000件まで）、要約索引付きLlamaIndex（1,000〜5,000件）、独自のキーワード検索とリランカーを加えたOllama＋ChromaDB（5,000〜10,000件）、ハイブリッドクエリとメタデータ絞り込みを使うOllama＋Qdrant（10,000件以上）。大規模化で起きやすい問題は検索精度です。文書が増えるほど、質問に似た箇所も増えます。',
        bullets: [
          '件数に対応できる最もシンプルな構成を選びます',
          '生のベクトルは小さく、768次元で10万チャンクなら索引を除き約300 MBです',
          '索引作成時間はPCとPDFで変わるため、100件で計測して見積もります',
          '型番や事件番号などが拾えないときはハイブリッド検索を追加します',
          '正しい文書なのに違う箇所を引用する場合はリランカーが有効です',
          'スキャンPDFは先にOCRが必要です',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: '1,000ドキュメント超でデフォルトRAGが失敗する理由',
        anchor: '#why-defaults-break',
      },
      {
        label: 'アーキテクチャ選択フロー',
        anchor: '#decision-tree',
      },
      {
        label: 'アーキテクチャ比較表',
        anchor: '#architecture-comparison',
      },
      {
        label: 'オプション1：AnythingLLM調整版（100~1kドキュメント）',
        anchor: '#option-anythingllm',
      },
      {
        label: 'オプション2：LlamaIndexローカル（1k~5kドキュメント）',
        anchor: '#option-llamaindex',
      },
      {
        label: 'オプション3：Ollama+ChromaDBカスタム（5k~10kドキュメント）',
        anchor: '#option-chromadb',
      },
      {
        label: 'オプション4：Ollama+Qdrantプロダクション（10k+ドキュメント）',
        anchor: '#option-qdrant',
      },
      {
        label: 'ハイブリッド検索：BM25 + ベクトル',
        anchor: '#hybrid-search',
      },
      {
        label: 'リランキング：Top-N精緻化パス',
        anchor: '#reranking',
      },
      {
        label: '大規模コレクション向けメタデータフィルタリング',
        anchor: '#metadata-filtering',
      },
      {
        label: '階層検索パターン',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: '自分のコレクションを検証する方法',
        anchor: '#benchmarks',
      },
      {
        label: 'ストレージサイジングとハードウェア要件',
        anchor: '#storage-hardware',
      },
      {
        label: 'インクリメンタルインデックス化と重複除去',
        anchor: '#incremental-indexing',
      },
      {
        label: '大規模RAG品質監視',
        anchor: '#monitoring',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連資料',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**大規模化の主な課題は正しい箇所を見つけることです。** 文書が増えるほど似た候補が増えます。',
          '**規模で選ぶ（目安）：** 約1,000件まではAnythingLLM、1,000〜5,000件はLlamaIndex、5,000〜10,000件はOllama＋ChromaDB、10,000件以上はOllama＋Qdrant。',
          '**改善は次の順で：** ハイブリッド検索（BM25＋ベクトル）、リランカー、メタデータ絞り込み。',
          '**ベクトルの容量は小さめです：** 768次元の埋め込み10万チャンクで約300 MB。本文、索引、バックアップは別途必要です。',
          '**索引作成時間は実測してください：** GPU、CPU、レイアウト、OCRで大きく変わります。まず100件で試します。',
          '**埋め込みモデルを変えると全件の再索引が必要です。** 1万件を処理する前にサンプルで確認します。',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: '1,000ドキュメント超でデフォルトRAGが失敗する理由',
        content: '**20件で動いた構成でも、5,000件では何も壊れていないのに回答が弱くなることがあります。** 索引に似た箇所が大量に入り、初期設定ではそのうち数件しかモデルに渡らないためです。',
        items: [
          '**似た文書が候補を奪い合う：** 数千の類似した契約書や論文が少ない枠を争います。',
          '**ベクトル検索だけでは厳密な語を逃すことがある：** 「Section 230(c)(1)」と「Section 9」のような識別子の区別が苦手です。BM25は文字どおりに照合します。',
          '**渡す抜粋が少ない：** たとえばAnythingLLMは初期設定で4件です。最適な箇所が12位なら、モデルには届きません。',
          '**絞り込みがない：** 特定の著者や年の質問でも全チャンクを検索します。',
          '**文脈が分断される：** チャンクが小さすぎたり重複が少なすぎたりすると、条項や論旨が切れます。',
          '**埋め込みの混在：** 異なるモデルのベクトルは比較できません。1つの索引には1モデルです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '検索が破綻するチャンク数に固定の値はありません。文書の似かた、質問の仕方、設定によります。自分の質問で検証してください（品質モニタリングの節を参照）。',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'アーキテクチャ選択フロー：規模で選ぶ',
        content: '**件数に対応できる最もシンプルな構成を選びます。** リランカーや絞り込みは後から追加できますが、ベクトルDBの変更には再索引が必要です。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '約1,000件までのPDFをローカルで扱う最も簡単な方法は、AnythingLLM DesktopとOllamaのローカルモデルの組み合わせです。コード不要で、ドラッグ＆ドロップでき、リランキングも選べます。',
          },
          {
            type: 'plain-terms',
            text: '4つのサイズで考えます。数百〜千件ならデスクトップアプリ。数千件ならLlamaIndexの短いPythonスクリプト。さらに多ければベクトルDBとキーワード検索を組み合わせた自作スクリプト。1万件を超えたら専用のDBサーバー（Qdrant）です。',
          },
        ],
        items: [
          '**約1,000件まで：** AnythingLLM Desktop（コード不要）。[手順ガイド](/ja/power-local-llm/local-rag-on-your-pdfs-step-by-step)を参照してください。',
          '**1,000〜5,000件：** DocumentSummaryIndexとVectorStoreIndexを使うLlamaIndex。モデルと埋め込みはOllama。',
          '**5,000〜10,000件：** Ollama、ChromaDB、BM25索引（例：[Tantivy](https://github.com/quickwit-oss/tantivy)）、リランカーBGE-reranker-v2-m3を組み合わせた自作Python構成。',
          '**10,000件以上：** Ollama＋[Qdrant](https://qdrant.tech/documentation/)。密・疎ベクトル、ペイロード絞り込み、リランカー。',
          '**複数ユーザー：** Open WebUIか小さなFastAPIサービスを前段に置き、アカウント、権限、レート制限を設定します。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'コレクションが急速に増えるなら、後の移行を避けるために一段上の構成から始めるのも手です。',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: 'アーキテクチャ比較表',
        content: '**4構成の主な違いは、自分で作る範囲の広さです。** 件数の区分は編集部の目安で、機能は各プロジェクトのコードと文書に基づきます。ここで挙げる5プロジェクト（AnythingLLM、LlamaIndex、ChromaDB、Qdrant、Ollama）はいずれも、本ページの最終更新前3か月以内にリポジトリの更新がありました。',
        columns: [
          '構成',
          '手間',
          'ハイブリッド検索',
          'リランキング',
          '目安の規模',
        ],
        rows: [
          {
            '構成': 'AnythingLLM',
            '手間': 'コード不要',
            'ハイブリッド検索': '内蔵機能は未確認',
            'リランキング': '内蔵オプション（LanceDB）',
            '目安の規模': '約1,000件まで',
          },
          {
            '構成': 'LlamaIndex',
            '手間': '短いPython',
            'ハイブリッド検索': '追加モジュールで対応',
            'リランキング': '追加モジュールで対応',
            '目安の規模': '1,000〜5,000',
          },
          {
            '構成': 'Ollama + ChromaDB',
            '手間': '自作Python構成',
            'ハイブリッド検索': 'BM25を追加',
            'リランキング': '自分で追加',
            '目安の規模': '5,000〜10,000',
          },
          {
            '構成': 'Ollama + Qdrant',
            '手間': 'Python＋Docker',
            'ハイブリッド検索': '内蔵（疎＋密）',
            'リランキング': '自分で追加',
            '目安の規模': '10,000以上',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: 'オプション1：AnythingLLM調整版（100~1,000ドキュメント）',
        content: '**最も手軽な選択肢です。PDF、DOCX、Markdownを読み込み、ベクトルをLanceDBに保存し、Ollamaと連携するデスクトップアプリです。** 確認時点の最新版は[v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases)（2026年12月11日）です。',
        items: [
          '**モデル：** 例としてOllamaのQwen3 8B（`ollama pull qwen3:8b`、約5 GB）。メモリに十分な余裕があれば`qwen3:30b`（約19 GB）も選べます。',
          '**埋め込み：** 初期設定は小型のall-MiniLM-L6-v2です。Ollamaの`nomic-embed-text`を試し、自分の質問で比較してください。',
          '**リランキング：** ワークスペースのベクトルDB設定で、精度優先（リランキングあり）の検索を選びます。遅くなりますが、標準のLanceDBで利用できます。',
          '**チャンク分割：** テキスト分割の設定で行います。サイズは文字数で、初期の重複は20と小さめです。全件索引の前に200などを試してください。',
          '**抜粋数：** 情報が抜ける場合は初期値4を6〜8に増やします。',
          '**ワークスペースの分離：** 論文、契約書、メモを分けると、無関係な箇所が混ざりません。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLMには内蔵のBM25ハイブリッド検索を確認できませんでした。リランキングを有効にしても識別子の検索に失敗するなら、ハイブリッド検索のある構成への移行を検討してください。',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: 'オプション2：LlamaIndexローカル（1,000~5,000ドキュメント）',
        content: '**LlamaIndexなら、短いPythonスクリプトで要約ベースの検索とクエリ振り分けを作れます。モデルはOllamaで手元のPC上で動かします。**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**インストール：** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama`の後、`ollama pull qwen3:8b`と`ollama pull nomic-embed-text`。',
          '**要約索引：** DocumentSummaryIndexは索引作成時に文書ごとの要約を作り、まず文書、次に箇所を選べます。全文書でLLMを使うため、大量の場合は時間がかかります。',
          '**クエリ振り分け：** RouterQueryEngineで概要の質問は要約索引へ、細部の質問はチャンク索引へ送れます。',
          '**文ウィンドウ検索：** 一致した文と前後の文を返します。法律文書や論文に便利です。',
          '**永続化：** `index.storage_context.persist(persist_dir=...)`で保存でき、毎回の再構築が不要です。',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: 'オプション3：Ollama+ChromaDB カスタム（5,000~10,000ドキュメント）',
        content: '**自作構成では検索の各段階を制御できます。ベクトルとメタデータはChromaDB、キーワード索引は別に用意し、リランカーを加えます。**',
        items: [
          '**部品：** Ollama、ChromaDB、TantivyなどのBM25索引、[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3)（Apache 2.0、重み約2.3 GB）。',
          '**ハイブリッド検索：** Chromaの公式文書では、内蔵のハイブリッド検索APIはChroma Cloudの機能とされています。ローカルではBM25を別に実行し、2つの結果を自分で統合します。',
          '**メタデータ：** `source_filename`、`page_number`、`document_type`、`author`、`year`を保存し、`where={"document_type": "contract"}`で絞り込みます。',
          '**バッチ処理：** 埋め込みと登録はまとめて行います。GPUがあると埋め込みもリランキングも大幅に速くなります。',
          '**バックアップ：** ローカルのChromaはディレクトリに書き込みます。停止してからコピーします。',
          '**古い解説記事**はBM25にWhooshをよく使いますが、[元のリポジトリ](https://github.com/mchaput/whoosh)は2024年1月3日以降更新がないため、保守されているライブラリを推奨します。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'リランカーはオン・オフできる独立した処理にして、テスト質問の回答を比べてください。追加の待ち時間に見合うかが分かります。',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: 'オプション4：Ollama+Qdrant（10,000+ ドキュメント）',
        content: '**Qdrantは、密ベクトル、疎（キーワード型）ベクトル、メタデータ絞り込みを1回のクエリで扱うベクトルDBサーバーです。** DockerでPC上に起動できます：`docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`。',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**ハイブリッドクエリ：** チャンクごとに密・疎ベクトルを保存し、Reciprocal Rank Fusionで統合します。',
          '**BM25型のスコア：** 疎ベクトルでIDF修飾子を有効にし、FastEmbedなどのBM25エンコーダーでベクトルを作ります。',
          '**ペイロード索引：** `author`、`year`、`document_type`など絞り込む項目に作成します。',
          '**2階層：** 文書ごとの要約ベクトルを入れた別コレクションで、先に文書を選べます。',
          '**セキュリティ：** 初期状態では認証がありません。ポートをlocalhostに限定するか、APIキーを設定してください。',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: 'ハイブリッド検索：BM25 + ベクトル両方が単独より優秀',
        content: '**ハイブリッド検索はキーワード検索とベクトル検索を実行して結果を統合します。** 前者は厳密な語を、後者は言い換えられた同じ内容を見つけます。',
        items: [
          '**ベクトルが苦手な例：** 「RFC 9110 section 7.4」や契約番号のような珍しい識別子。',
          '**BM25が苦手な例：** 言い換え。「解約するには？」は「契約終了の手続き」という見出しと語が一致しません。',
          '**Reciprocal Rank Fusion（RRF）：** 各チャンクに`1/(k+rank_dense) + 1/(k+rank_bm25)`を与えて並べ替えます。kは60がよく使われます。',
          '**最初の設定例：** 各方式で約25件を取得し、統合、リランキングして上位6〜8件をモデルに渡します。',
          '**コスト：** DBが両方を保存できない場合、2つ目の索引の維持が必要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant、Weaviate、LanceDBは内蔵ハイブリッド検索を文書化しています。ローカルのChromaDBではキーワード側を自分で追加します。',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: 'リランキング：Top-N 精緻化パス',
        content: '**リランカーは質問と候補の箇所を一緒に読み、順位を付け直します。** 正しい文書は取れているのに違う箇所が上位に来る場合に効果が出やすいです。',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3)：** 多言語対応、Apache 2.0、重み約2.3 GB。',
          '**精度が上がりうる理由：** 埋め込みは質問と本文を別々に符号化しますが、クロスエンコーダーは組で評価します。',
          '**配置：** 検索の後、LLMの前。25〜50件を並べ替え、6〜8件を残します。',
          '**代替：** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2)もローカルで動きます。Cohere Rerankのようなクラウドサービスは本文を事業者に送信します。',
          '**遅延：** 質問ごとに時間が増え、特にCPUでは顕著です。手元で計測してください。',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: '大規模コレクション向けメタデータフィルタリング',
        content: '**メタデータ絞り込みは、本文を比較する前に検索範囲を狭めます。** 年、著者、種類が分かっていれば、他を探す必要はありません。',
        items: [
          '**索引作成時に保存する項目：** `source_filename`、`page_number`、`document_type`、`author`、`year`、`language`、および`case_number`や`project_id`などの独自項目。',
          '**例：** 「2024年第3四半期の取締役会議事録は価格について何と述べたか」。`document_type`、`year`、`quarter`で絞ってから検索します。',
          '**対応：** Qdrant、Weaviate、ChromaDB、LanceDBはいずれも絞り込み検索に対応します。',
          '**自動抽出：** ローカルモデルで日付、当事者、事件番号を抽出できます。抜き取り確認をしてください。',
          '**注意：** メタデータが誤ると正解が隠れます。絞り込みなしの検索も残してください。',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: '階層検索パターン',
        content: '**階層型検索は、文書要約の索引とチャンクの索引を持ちます。** まず該当しそうな文書を探し、その中の箇所を検索します。',
        items: [
          '**要約：** 索引作成時にローカルモデルが文書ごとの短い要約を書きます。多くの場合、最も時間がかかる工程です。',
          '**2段階：** 要約を検索して上位の文書を選び、そのチャンクを検索します。',
          '**特に有効なのは**「これらの論文のXの扱いを比較して」のような文書横断の質問です。',
          '**代償：** 索引作成時間と検索の工程が増えます。要約に含まれない話題は見落とす可能性があります。',
          '**LlamaIndexでは：** DocumentSummaryIndexとRouterQueryEngineを使います。',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: '自分のコレクションを検証する方法',
        content: '**これらの構成の速度や精度の数値は掲載しません。結果はPDFとハードウェアに大きく左右されるためです。** 自分の数値は半日ほどで取れます。表は事前に計算できる唯一の値、生ベクトルの容量です。',
        items: [
          '**前提：** 1文書あたり約10チャンク、768次元、1値4バイト（1ベクトル3,072バイト）。索引構造、本文、メタデータは別途です。',
          '**索引作成：** 典型的な100件の取り込み時間を計り、掛け算します。',
          '**応答時間：** 実際の質問30件で、通常と最も遅い応答を記録します。検索と回答生成は分けて計ります。',
          '**精度：** 質問ごとに、正しい箇所が取得結果に含まれるかを確認します。',
          '**変更は一度に一つ：** リランカーの有無、チャンクサイズ、埋め込みモデル。',
        ],
        columns: [
          '文書数',
          'チャンク数（仮定）',
          '生ベクトル容量',
        ],
        rows: [
          {
            '文書数': '100',
            'チャンク数（仮定）': '1,000',
            '生ベクトル容量': '約3 MB',
          },
          {
            '文書数': '1,000',
            'チャンク数（仮定）': '10,000',
            '生ベクトル容量': '約31 MB',
          },
          {
            '文書数': '10,000',
            'チャンク数（仮定）': '100,000',
            '生ベクトル容量': '約307 MB',
          },
          {
            '文書数': '50,000',
            'チャンク数（仮定）': '500,000',
            '生ベクトル容量': '約1.5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: 'ストレージサイジングとハードウェア要件',
        content: '**ディスクやメモリを圧迫するのは通常ベクトルではありません。言語モデルと元のPDFのほうが大きいのが一般的です。**',
        items: [
          '**見積もり：** 生ベクトルはチャンク数×次元数×4バイトです。[Qdrantの容量設計ガイド](https://qdrant.tech/documentation/capacity-planning/)は、これに検索索引、ID管理、約20%の余裕を加えています。',
          '**モデル：** Qwen3 8BはOllamaで約5 GBのダウンロードで、実行時はコンテキスト長に応じてさらに必要です。',
          '**RAM：** 数千件と8Bモデルなら16 GBで始められ、32 GBなら余裕があります。',
          '**GPUまたはApple Silicon：** 初回の埋め込みと回答生成が速くなります。CPUのみでも動きますが低速です。',
          '**ディスク：** SSDを強く推奨します。原本、抽出テキスト、索引、バックアップの空きを確保してください。',
          '**スキャン：** OCRは埋め込みより時間がかかることがあります。一度実行してテキストを保存します。',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: 'インクリメンタルインデックス化と重複除去',
        content: '**10,000ドキュメント索引に100新 PDF 追加は、10,000すべての再インデックス強制すべきではありません。** このガイドのすべてのアーキテクチャが incremental adds サポート; より難しい問題は近傍重複ドキュメント検出・除去で、silent double-count chunks、検索混乱。',
        items: [
          '**Ingest 時 Hash ベース exact dedup** : raw ファイルバイト SHA-256。Hash 既に索引済みファイル skip。廉価、identical ファイル catch、near-dupe miss（OCR 異パス same scan、format conversion）。',
          '**Content-hash dedup** : whitespace 正規化後 extracted plain テキスト SHA-256。異 file format 同コンテンツ catch。',
          '**MinHash near-dupe 向け** : legal/academic コーパス multiple draft same doc accumulate で MinHash signature（~128 bytes/doc）計算、既存 Jaccard 閾値 ~0.85 内 skip。',
          '**Document ID は永遠** : 削除後 doc ID 再利用禁止。Vector store はしばしば orphaned ベクトル短期保持; ID 再利用は silent confusion 原因。UUID または hash ベース ID 利用。',
          '**Embedder 変更時 re-embedding** : すべてのアーキテクチャで embedder 変更時完全再インデックス force。2 model 版 embeddings mix は silent 検索劣化。10,000ドキュメント索引前に embedder 選択・commit 少なくも1年。',
          '**削除** : ChromaDB と Qdrant は ID point 削除サポート。LanceDB は compaction pass 要 disk reclaim – 月あたり corpus >~5% 削除で週単位計画。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '長期実行 personal RAG システムの最も一般的 silent 失敗は duplicate ingest : 同一論文 2 format で追加、または同一 wiki ページ 2回 export。症状「モデル同じチャンク 3回ずっと引用」と「syntheses がおかしく repetitive」。1,000ドキュメント超前に content-hash dedup 追加。',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: '大規模RAG品質監視',
        content: '**10,000ドキュメント RAG システムはドキュメント追加、モデル swap、edge case 発見で長期にわたり silent 劣化。Fix は小さい評価harness – 30~50 hand-curated query/answer pair – 重要変更ごとに再実行。** 5分評価は週の confused chasing 防止。',
        items: [
          '**小規模 golden set 構築** : 30~50 問い、正解を知ってる、実使用から抽出。Fact recall（5~10）、syntheses（5~10）、cross-document（5~10）、edge case（5~10）、known-miss query（5~10、答え corpus 外）含む。',
          '**問い当たり3メトリック追跡** : retrieval recall（正しいチャンク top-K に現れた?）、generation faithfulness（回答は chunk マッチ?）、refusal rate（system 「corpus 外」正しく言った?）。',
          '**重要変更ごと再実行** : 新 ingest batch、embedder swap、chunk-size change、prompt tweak。結果を前回と diff; retrieval recall または answer 変わった問い flag。',
          '**Trulens または RAGAS** for automated eval frameworks。両方 local 実行、LlamaIndex integrate。30~50 問い manual scoring も fine、しばしば正確。',
          '**応答時間：** 通常の応答時間と最も遅い応答時間を継続して記録します。大きく伸びた場合は、空きメモリ、索引の設定、リランカーに渡す候補数の増加を確認してください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'デフォルトRAG設定はドキュメント何個で限界?',
            a: '決まった件数はありません。質問に似た箇所が多く、モデルに渡るのが少数のときに問題が起きます。ほぼ同じ契約書が数百件で起きることもあれば、多様な論文が数千件を超えてからのこともあります。テスト質問を用意し、抜粋数の増加、リランキング、ハイブリッド検索、絞り込みを試してください。',
          },
          {
            q: 'ハイブリッド検索（BM25+ベクトル）使うべき?',
            a: '氏名、条文番号、製品コードなど厳密な語を含む質問があるなら、多くの場合は有効です。ベクトル検索は言い換えに、BM25は文字一致に強く、Reciprocal Rank Fusionで統合します。Qdrant、Weaviate、LanceDBは内蔵ハイブリッド検索を文書化しています。ローカルのChromaDBではキーワード索引を自分で追加します。',
          },
          {
            q: '1,000 PDF embedding 後いくらストレージ要?',
            a: '1,000件で約10,000チャンク、768次元と仮定すると、生ベクトルは約31 MBです。索引構造、本文、メタデータ、キーワード索引が加わり、元のPDFは通常これよりずっと大きくなります。計算式はチャンク数×次元数×4バイトです。',
          },
          {
            q: 'リランキングは大規模で役立つ?',
            a: '多くの場合は効果があります。特に正しい文書なのに違う箇所が引用される場合です。BGE-reranker-v2-m3などが上位25〜50件を並べ替えます。時間が増えるため、有無で回答と応答時間を比較してください。',
          },
          {
            q: '重複・近傍重複 doc どう処理?',
            a: '三層 dedup : raw file bytes SHA-256（identical ファイル catch）、extract plain text SHA-256 whitespace 後（異 file format same 内容）、MinHash +Jaccard ~0.85（近傍 dupe like multiple draft / OCR variant）。embedding 前 ingest ですべて実行。skip 症状「synthese が bizarrely repetitive」– same chunk 3回 stored で LLM 見る 3回。',
          },
          {
            q: 'すべて再索引なしドキュメント追加可能?',
            a: 'はい、このガイド全アーキテクチャ incremental add サポート。ChromaDB/Qdrant は simple insert call; LanceDB は append-only file; LlamaIndex は wrap。例外は embedder 変更 – 完全再索引 force（2 model 版 mix silent 検索劣化）。5,000ドキュメント超前に embedder 選択・最低1年 commit。',
          },
          {
            q: '大規模コレクション向けメタデータフィルタリング使う?',
            a: '信頼できるメタデータがあれば使うべきです。著者、年、種類で絞ると無関係な資料を事前に除けます。後から追加すると再処理が必要になりがちなので、索引作成時に付けてください。',
          },
          {
            q: '大規模 RAG 品質監視する?',
            a: 'golden set 構築 – 30~50 hand-curate query/answer pair 正解知ってる、real usage 由来 – 重要変更（新 ingest、embedder swap、chunk change、prompt tweak）ごと再実行。Retrieval recall（正しいチャンク top-K?）、generation faithfulness（answer match chunk?）、refusal rate（system 「not corpus」言った?）追跡。Trulens/RAGAS は automate; manual 30 question 評価も fine、しばしば正確。',
          },
          {
            q: '10,000ドキュメント向けハードウェア何必要?',
            a: '実用的な出発点は、RAM 32 GB、空きに余裕のあるSSD、できればVRAM 8 GB以上のGPUか、ユニファイドメモリ32 GBのApple Silicon Macです。これは推奨であり、厳密な最低要件ではありません。GPUは主に初回の索引作成と回答速度に効きます。',
          },
          {
            q: '複数ユーザー RAG ローカルホスト可能?',
            a: 'できます。Open WebUIを前段に置くか、自作構成を小さなFastAPIサービスにします。複数人の場合はアカウント、自分の文書だけを閲覧できる権限、レート制限が必要です。機密ファイルを入れる前に権限を確認し、想定人数で負荷試験をしてください。',
          },
          {
            q: '文書をローカルに置けばGDPRや個人情報保護法に準拠できますか？',
            a: 'それだけでは準拠になりません。モデルと索引を自社のハードウェアで動かせば文書本文をクラウドAI事業者に送らずに済みますが、個人データを含む場合は、適法な根拠、アクセス管理、削除手順（ベクトルとバックアップを含む）、記録が引き続き必要です。ツールのテレメトリやオンライン機能を確認し、専門家に相談してください。これは法的助言ではありません。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          '[Quivrレビュー](/ja/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivrの背景情報。現在の[リポジトリ](https://github.com/The-Vibe-Company/quivr)は、受信文書の検索とアラートを行うエンジンと説明しています。',
          '[AnythingLLM vs PrivateGPT vs Open WebUI : 2026年ベストローカルRAG](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) – スケーリング前に desktop RAG platform 選択のベース文脈。',
          '[2026年ローカルRAGベスト埋め込みモデル](/ja/power-local-llm/best-embedding-models-local-rag-2026) – Embedder 選択は10,000ドキュメント索引前の最単独重要決定。',
          '[Private ビジネスデータ向けローカルRAG](/ja/power-local-llm/local-rag-for-private-business-data) – personal-scale RAG がenterprise compliance 要件に出会う自然エスカレーション。',
          '[RAGFlow：深い文書理解と引用](/ja/power-local-llm/ragflow-document-understanding-rag-review) – スキャン契約書や表が中心のコレクションでは、プレーンテキストと違いRAGFlowのレイアウト認識解析がセットアップの重さに見合う価値を持つ。',
          '[30分で PDF にローカルRAG 構築（Ollama+AnythingLLM）](/ja/power-local-llm/local-rag-on-your-pdfs-step-by-step) – スケーリング cliff 前の entry-level setup。',
          '[RAG 説明 : AI 回答を real data で ground する（2026）](/ja/prompt-engineering/rag-explained) – RAG とはなぜ各検索コンポーネントが matter かの概念権威。',
          '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) – 10,000+ ドキュメント corpus 向けハードウェアサイズ参照。',
          '[Power Local LLM Hub](/ja/power-local-llm) – クラスタ向け完全ガイドライブラリ。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '1000+ PDFをローカルでチャット: プロダクションレベルのRAG構築',
      description: 'ローカルRAGを1,000件から10,000件超のPDFへ拡張する選定ガイド。4構成の比較と、ハイブリッド検索、リランキング、メタデータ絞り込み、階層型検索を解説します。',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/ja/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'ローカルRAG',
        },
        {
          '@type': 'Thing',
          name: 'ハイブリッド検索',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'リランキング',
        },
        {
          '@type': 'Thing',
          name: '階層検索',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'ホーム',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '1000+ PDFをローカルでチャット: プロダクションレベルのRAG構築',
          item: 'https://www.promptquorum.com/ja/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-zh.webp',
    title: '本地处理1000+ PDF: 构建生产级RAG系统',
    seoTitle: '本地RAG扩展指南: 处理10000+文档的架构决策',
    intro: '面向拥有 1,000 到 10,000 份以上个人文档（研究资料库、法律档案、内部 Wiki）用户的选型指南。比较四种本地方案（AnythingLLM、LlamaIndex、Ollama＋ChromaDB、Ollama＋Qdrant），讲解混合搜索、重排序和元数据过滤，并说明如何估算存储空间、用自己的文件检验检索质量。',
    metaDescription: '用本地 RAG 处理 1,000 到 10,000+ 份 PDF：比较 AnythingLLM、LlamaIndex、ChromaDB 和 Qdrant，加入混合搜索与重排序，并估算向量存储。',
    twitterDescription: '在自己的电脑上与数千份 PDF 对话：该选哪套方案、何时加混合搜索和重排序器、向量需要多少空间。',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: '拥有 1,000 到 10,000 份以上文件、默认 RAG 设置已找不到正确段落的高级用户、研究人员、律师和开发者。',
    readTime: '阅读约14分钟',
    educationalLevel: 'Advanced',
    primaryTerm: '本地RAG扩展',
    targetKeywords: [
      '本地处理1000个PDF',
      '本地RAG扩展',
      '大规模文档RAG',
      '分层检索本地',
      '混合搜索BM25向量本地',
      '10000文档本地RAG',
    ],
    leadAnswerBlock: '**要在本地处理 1,000 份以上 PDF，应先改进检索再考虑升级硬件：(1) 混合搜索（BM25 关键词加向量），(2) 对最佳候选做重排序，(3) 用元数据过滤缩小范围，超大资料库还可 (4) 在分块索引之上建摘要索引。经验法则：约 1,000 份以内用 AnythingLLM，1,000–5,000 份用 LlamaIndex，5,000–10,000 份用 Ollama＋ChromaDB 自建脚本，更多则用 Ollama＋Qdrant。**',
    quickAnswerTop: {
      zh: {
        question: '如何搭建能处理 1,000 到 10,000+ 份 PDF 的本地 RAG？',
        answer: '按资料库规模选择。以下分档是我们的经验法则，并非实测结果：AnythingLLM（约 1,000 份以内）、带摘要索引的 LlamaIndex（1,000–5,000 份）、自带关键词搜索和重排序器的 Ollama＋ChromaDB（5,000–10,000 份）、使用混合查询和元数据过滤的 Ollama＋Qdrant（10,000 份以上）。规模变大后常见的问题是检索质量：文档越多，与问题相似的段落也越多。',
        bullets: [
          '选择能应付你文档数量的最简单方案',
          '原始向量很小：10 万个 768 维分块约 300 MB（不含索引开销）',
          '建索引时间取决于硬件和 PDF：先给 100 个文件计时再推算',
          '案号、型号等精确词汇搜不到时，加混合搜索',
          '找对了文档却引错段落时，重排序器有帮助',
          '扫描版 PDF 需要先做 OCR',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '为什么默认RAG在超过1000个文档后会失效',
        anchor: '#why-defaults-break',
      },
      {
        label: '架构决策树',
        anchor: '#decision-tree',
      },
      {
        label: '架构对比表',
        anchor: '#architecture-comparison',
      },
      {
        label: '方案一：AnythingLLM 调优版（100-1k 文档）',
        anchor: '#option-anythingllm',
      },
      {
        label: '方案二：LlamaIndex 本地部署（1k-5k 文档）',
        anchor: '#option-llamaindex',
      },
      {
        label: '方案三：Ollama + ChromaDB 自定义方案（5k-10k 文档）',
        anchor: '#option-chromadb',
      },
      {
        label: '方案四：Ollama + Qdrant 生产级方案（10k+ 文档）',
        anchor: '#option-qdrant',
      },
      {
        label: '混合搜索：BM25 + 向量',
        anchor: '#hybrid-search',
      },
      {
        label: '重排序：Top-N 精炼阶段',
        anchor: '#reranking',
      },
      {
        label: '元数据过滤：应对大规模文档集',
        anchor: '#metadata-filtering',
      },
      {
        label: '分层检索模式',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: '如何测试你自己的资料库',
        anchor: '#benchmarks',
      },
      {
        label: '存储规划与硬件要求',
        anchor: '#storage-hardware',
      },
      {
        label: '增量索引与去重',
        anchor: '#incremental-indexing',
      },
      {
        label: '大规模RAG质量监控',
        anchor: '#monitoring',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '延伸阅读',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**规模变大后的主要难题是找到正确段落：** 文档越多，相似结果越多。',
          '**按规模选择（经验法则）：** 约 1,000 份以内用 AnythingLLM；1,000–5,000 用 LlamaIndex；5,000–10,000 用 Ollama＋ChromaDB；10,000 以上用 Ollama＋Qdrant。',
          '**依次尝试三项改进：** 混合搜索（BM25＋向量）、重排序器、元数据过滤。',
          '**向量占用不大：** 10 万个 768 维分块约 300 MB，另需存放文本、索引和备份。',
          '**建索引时间要自己实测：** 受 GPU、CPU、版式和 OCR 影响很大。先试 100 个文件。',
          '**更换嵌入模型就要全部重建索引。** 处理 1 万份文档之前先用样本测试。',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: '为什么默认RAG在大规模下失效',
        content: '**在 20 份 PDF 上好用的方案，到了 5,000 份可能回答变差，而系统并没有坏。** 索引里有大量相似段落，默认设置只把其中少数几段交给模型。',
        items: [
          '**相似文本互相挤占：** 数千份类似的合同或论文争夺少数名额。',
          '**纯向量搜索可能漏掉精确词汇：** 嵌入难以区分“Section 230(c)(1)”和“Section 9”这类标识符，BM25 则按字面匹配。',
          '**上下文片段太少：** 例如 AnythingLLM 默认每次只发送 4 段。如果最佳段落排第 12，模型永远看不到。',
          '**没有元数据过滤：** 只问某位作者或某一年，也要搜遍所有分块。',
          '**语义被切断：** 分块过小或重叠过少，会把条款和论证拆开。',
          '**嵌入混用：** 不同模型的向量无法比较。一个索引只用一个模型。',
        ],
        callouts: [
          {
            type: 'note',
            text: '并不存在一个固定的分块数量会让检索失效。它取决于文档的相似程度、提问方式和设置。请用自己的问题测试（见质量监控一节）。',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: '架构决策树：先按语料库大小选择',
        content: '**选择能应付你文档数量的最简单方案。** 以后再加重排序器或过滤并不难；更换向量数据库则要重建索引。',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '在本地处理约 1,000 份以内 PDF 最简单的方法是 AnythingLLM Desktop 搭配 Ollama 本地模型：无需代码，拖放即可，并可开启重排序。',
          },
          {
            type: 'plain-terms',
            text: '可以分成四档。几百到一千份：桌面应用。几千份：用 LlamaIndex 写一个简短的 Python 脚本。再多：自建脚本，向量数据库加关键词搜索。超过一万份：专门的数据库服务器（Qdrant）。',
          },
        ],
        items: [
          '**约 1,000 份以内：** AnythingLLM Desktop，无需代码。参见[分步指南](/zh/power-local-llm/local-rag-on-your-pdfs-step-by-step)。',
          '**1,000–5,000 份：** LlamaIndex 使用 DocumentSummaryIndex 和 VectorStoreIndex，模型和嵌入由 Ollama 提供。',
          '**5,000–10,000 份：** 自建 Python 方案：Ollama、ChromaDB、BM25 索引（如 [Tantivy](https://github.com/quickwit-oss/tantivy)）和 BGE-reranker-v2-m3 重排序器。',
          '**10,000 份以上：** Ollama＋[Qdrant](https://qdrant.tech/documentation/)，稠密与稀疏向量、过滤和重排序器。',
          '**多用户：** 前面加 Open WebUI 或小型 FastAPI 服务，并配置账号、权限和限流。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果资料库增长很快，可以直接从高一档开始，省去以后的迁移。',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: '架构对比表',
        content: '**四种方案的主要区别在于需要自己搭建多少东西。** 文档数量区间是编辑部的经验法则，功能信息来自各项目的代码和文档。这里提到的五个项目（AnythingLLM、LlamaIndex、ChromaDB、Qdrant、Ollama）在本页最后更新前的三个月内代码仓库均有活动。',
        columns: [
          '方案',
          '工作量',
          '混合搜索',
          '重排序',
          '大致适用',
        ],
        rows: [
          {
            '方案': 'AnythingLLM',
            '工作量': '无需代码',
            '混合搜索': '未发现内置选项',
            '重排序': '内置选项（LanceDB）',
            '大致适用': '约1,000份以内',
          },
          {
            '方案': 'LlamaIndex',
            '工作量': '简短 Python 脚本',
            '混合搜索': '通过扩展实现',
            '重排序': '通过扩展实现',
            '大致适用': '1,000–5,000',
          },
          {
            '方案': 'Ollama + ChromaDB',
            '工作量': '自建 Python 方案',
            '混合搜索': '自行添加 BM25',
            '重排序': '自行添加',
            '大致适用': '5,000–10,000',
          },
          {
            '方案': 'Ollama + Qdrant',
            '工作量': 'Python＋Docker',
            '混合搜索': '内置（稀疏＋稠密）',
            '重排序': '自行添加',
            '大致适用': '10,000以上',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: '方案一：AnythingLLM 调优版（100-1,000 文档）',
        content: '**最省事的选择：一款可读取 PDF、DOCX、Markdown，把向量存入 LanceDB 并与 Ollama 配合的桌面应用。** 我们核查时的最新版本是 [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases)（2026年12月11日）。',
        items: [
          '**模型：** 例如 Ollama 的 Qwen3 8B（`ollama pull qwen3:8b`，下载约 5 GB）。内存充裕时可选 `qwen3:30b`（约 19 GB）。',
          '**嵌入模型：** 默认是较小的 all-MiniLM-L6-v2。可试用 Ollama 的 `nomic-embed-text`，用自己的问题比较。',
          '**重排序：** 在工作区的向量数据库设置里选择精度优先（带重排序）的搜索方式。速度较慢，适用于默认的 LanceDB。',
          '**分块：** 在文本分割设置中调整。大小按字符计算，默认重叠很小（20）。全量索引前可试试 200。',
          '**上下文片段数：** 回答遗漏信息时，把默认的 4 提高到 6–8。',
          '**分开工作区：** 论文、合同、笔记分开存放，避免无关内容混入。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '我们没有在 AnythingLLM 中发现内置的 BM25 混合搜索。如果开启重排序后精确标识符仍然搜不到，就该换用支持混合搜索的方案。',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: '方案二：LlamaIndex 本地部署（1,000-5,000 文档）',
        content: '**用 LlamaIndex，一个简短的 Python 脚本即可实现摘要优先检索和查询路由，模型由 Ollama 在本机运行。**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**安装：** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama`，然后 `ollama pull qwen3:8b` 和 `ollama pull nomic-embed-text`。',
          '**摘要索引：** DocumentSummaryIndex 在建索引时为每份文档生成摘要，先选文档再选段落。每份文档都要调用模型，大资料库耗时很长。',
          '**查询路由：** RouterQueryEngine 可把概览类问题发给摘要索引，细节问题发给分块索引。',
          '**句子窗口检索：** 返回匹配句及其前后句，适合法律和学术文本。',
          '**持久化：** `index.storage_context.persist(persist_dir=...)` 保存索引，避免每次重建。',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: '方案三：Ollama + ChromaDB 自定义方案（5,000-10,000 文档）',
        content: '**自建方案让你控制每个检索环节：ChromaDB 存向量和元数据，另建关键词索引，再加重排序器。**',
        items: [
          '**组件：** Ollama、ChromaDB、Tantivy 之类的 BM25 索引，以及 [BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3)（Apache 2.0，权重约 2.3 GB）。',
          '**混合检索：** Chroma 文档将其内置混合搜索 API 列为 Chroma Cloud 功能，本地部署需单独运行 BM25 并自行合并两份结果。',
          '**元数据：** 为每个分块保存 `source_filename`、`page_number`、`document_type`、`author`、`year`，再用 `where={"document_type": "contract"}` 过滤。',
          '**批处理：** 分批嵌入和写入。GPU 能明显加快嵌入和重排序。',
          '**备份：** 本地 Chroma 写入一个目录，停止进程后复制即可。',
          '**旧教程**常用 Whoosh 做 BM25。其[原始仓库](https://github.com/mchaput/whoosh)自 2024年1月3日起未再更新，建议选用仍在维护的库。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '把重排序器做成可开关的独立步骤，用测试问题比较开关前后的回答，就能判断多出的等待是否值得。',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: '方案四：Ollama + Qdrant 生产级方案（10,000+ 文档）',
        content: '**Qdrant 是向量数据库服务器，可在一次查询中处理稠密向量、稀疏（关键词式）向量和元数据过滤。** 用 Docker 在本机运行：`docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`。',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**混合查询：** 每个分块存稠密和稀疏向量，用 Reciprocal Rank Fusion 合并结果。',
          '**BM25 式打分：** 在稀疏向量上启用 IDF 修饰符，并用 BM25 编码器（如 FastEmbed）生成稀疏向量。',
          '**Payload 索引：** 为要过滤的字段（`author`、`year`、`document_type`）创建索引。',
          '**两层结构：** 另建一个每份文档一个摘要向量的集合，先挑文档。',
          '**安全：** 新装的 Qdrant 没有身份验证。请把端口绑定到 localhost 或设置 API 密钥。',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: '混合搜索：BM25+向量组合',
        content: '**混合搜索同时执行关键词搜索和向量搜索，再合并结果。** 前者找精确词汇，后者找换了说法的同一意思。',
        items: [
          '**向量的短板：** “RFC 9110 section 7.4”或合同编号这类生僻标识符。',
          '**BM25 的短板：** 改写。“怎么取消？”与标题“合同终止流程”没有相同的词。',
          '**Reciprocal Rank Fusion（RRF）：** 每个分块得分 `1/(k+rank_dense) + 1/(k+rank_bm25)`，k 常取 60，然后排序。',
          '**起步配方：** 两种方法各取约 25 条，合并、重排序，把最好的 6–8 条交给模型。',
          '**代价：** 需要维护第二个索引，除非数据库能同时存两者。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant、Weaviate 和 LanceDB 的文档都提供内置混合搜索。本地 ChromaDB 需要自行补上关键词部分。',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: '重排序：Top-N 精炼阶段',
        content: '**重排序器把问题和每个候选段落放在一起阅读，重新排序。** 当文档找对了、但错误段落排在前面时，它通常最有用。',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3)：** 多语言，Apache 2.0，权重约 2.3 GB。',
          '**为何能排得更准：** 嵌入模型分别编码问题和段落，交叉编码器则成对打分。',
          '**位置：** 检索之后、大模型之前。重排 25–50 条，保留 6–8 条。',
          '**替代：** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2) 也能本地运行。Cohere Rerank 等托管服务会把文本发送给服务商。',
          '**延迟：** 每次提问都会变慢，CPU 上尤其明显。请在自己机器上测量。',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: '元数据过滤：预先缩小搜索空间',
        content: '**元数据过滤在比较段落之前就缩小搜索范围。** 知道年份、作者或类型，就不必搜索其他内容。',
        items: [
          '**建索引时保存：** `source_filename`、`page_number`、`document_type`、`author`、`year`、`language`，以及 `case_number`、`project_id` 等自定义字段。',
          '**示例：** “2024 年第三季度董事会纪要对定价说了什么？”先按 `document_type`、`year`、`quarter` 过滤再搜索。',
          '**支持情况：** Qdrant、Weaviate、ChromaDB、LanceDB 都支持过滤搜索。',
          '**自动提取：** 本地模型可在建索引时提取日期、当事人或案号，需抽查。',
          '**注意：** 元数据错了会把正确答案挡住，请保留不过滤的搜索方式。',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: '分层检索：先摘要，再chunk',
        content: '**分层检索维护一个文档摘要索引和一个分块索引。** 先找可能相关的文档，再在其中找段落。',
        items: [
          '**摘要：** 本地模型在建索引时为每份文档写简短摘要，通常是最慢的环节。',
          '**两步：** 搜摘要，取前几份文档，再搜它们的分块。',
          '**最有帮助的是**跨文档问题，例如“比较这些论文如何处理 X”。',
          '**代价：** 建索引更久、查询多一步；摘要里没提到的主题可能漏掉细节。',
          '**在 LlamaIndex 中：** DocumentSummaryIndex 配合 RouterQueryEngine。',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: '如何测试你自己的资料库',
        content: '**我们不发布这些方案的速度或准确率数据，因为结果很大程度取决于你的 PDF 和硬件。** 半天就能测出你自己的数据。下表是唯一可以事先计算的值：原始向量大小。',
        items: [
          '**假设：** 每份文档约 10 个分块，768 维，每个数值 4 字节（每个向量 3,072 字节）。索引结构、文本和元数据另计。',
          '**建索引：** 给 100 个典型文件计时再推算。',
          '**响应时间：** 提 30 个真实问题，记录一般和最慢的响应，检索与生成分开计时。',
          '**质量：** 逐题检查正确段落是否在检索结果中。',
          '**一次只改一项：** 重排序器开关、分块大小、嵌入模型。',
        ],
        columns: [
          '文档数',
          '分块数（假设）',
          '原始向量',
        ],
        rows: [
          {
            '文档数': '100',
            '分块数（假设）': '1,000',
            '原始向量': '约 3 MB',
          },
          {
            '文档数': '1,000',
            '分块数（假设）': '10,000',
            '原始向量': '约 31 MB',
          },
          {
            '文档数': '10,000',
            '分块数（假设）': '100,000',
            '原始向量': '约 307 MB',
          },
          {
            '文档数': '50,000',
            '分块数（假设）': '500,000',
            '原始向量': '约 1.5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: '存储规划与硬件要求',
        content: '**占满磁盘或内存的通常不是向量；语言模型和原始 PDF 一般更大。**',
        items: [
          '**估算：** 原始向量为分块数×维度×4 字节。[Qdrant 容量规划指南](https://qdrant.tech/documentation/capacity-planning/)还要加上搜索索引、ID 跟踪和约 20% 的余量。',
          '**模型：** Qwen3 8B 在 Ollama 中下载约 5 GB，运行时按上下文长度需要更多。',
          '**内存：** 数千份文档加 8B 模型，16 GB 可以起步，32 GB 更从容。',
          '**GPU 或 Apple Silicon：** 加快首次嵌入和回答生成。仅用 CPU 也能跑，但慢。',
          '**磁盘：** 强烈建议 SSD，并为原件、提取文本、索引和备份留空间。',
          '**扫描件：** OCR 可能比嵌入更耗时。做一次并保存文本。',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: '增量索引与去重',
        content: '**向一个10000文档的索引新增100个PDF，不应该需要重新索引全部10000个。** 本文涉及的每种架构都支持增量新增；更棘手的问题是检测并去重近似重复文档——它们会悄悄让chunk计数翻倍并扰乱检索。',
        items: [
          '**基于哈希的精确去重（导入时）：** 对原始文件字节做SHA-256。跳过哈希已存在于索引中的文件。成本很低，能捕捉完全相同的文件，但漏掉近似重复（同一份扫描件的不同OCR结果、格式转换等）。',
          '**内容哈希去重：** 对去除空白后提取的纯文本做SHA-256。能捕捉同一文档的不同文件格式版本。',
          '**用MinHash处理近似重复：** 对于同一文档多个草稿不断累积的法律和学术语料库，计算MinHash签名（每份文档约128字节），跳过与已有条目Jaccard相似度超过阈值的文件。',
          '**文档ID永久有效：** 删除后永远不要复用文档ID。向量存储库常常会短暂保留孤立向量；复用ID会造成隐性混乱。使用UUID或基于哈希的ID。',
          '**更换embedding模型需要重新embedding：** 每种架构在你更换embedding模型时都要求完全重新索引。在索引10000个文档之前，选一个至少能坚持一年不变的embedder。',
          '**删除：** ChromaDB和Qdrant支持按ID逐点删除。LanceDB需要一次压缩（compaction）才能回收磁盘空间——如果你每月删除超过约5%的语料库，建议每周排一次压缩任务。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '长期运行的个人RAG系统中最常见的隐性故障是重复导入：同一篇论文以两种不同格式被加入两次，或同一个wiki页面被导出了两次。症状包括"模型反复引用同一个chunk三次"和"综合类查询的回答莫名重复"。在语料库超过1000个文档之前就加上内容哈希去重。',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: '大规模RAG质量监控',
        content: '**一个10000文档规模的RAG系统，会随着你不断新增文档、更换模型、发现边界情况而悄悄退化。修复方法是搭建一个小型评估集——30-50个人工标注的查询/答案对——在每次有意义的改动后重新跑一遍。** 5分钟的评估能省下数周的排查困惑。',
        items: [
          '**建立一个小型黄金集合：** 30-50条你已知正确答案的查询，来自真实使用场景。涵盖事实检索（5-10条）、综合类（5-10条）、跨文档（5-10条）、边界情况（5-10条），以及答案不在语料库中的已知漏检查询（5-10条）。',
          '**为每条查询追踪三个指标：** 检索召回率（正确的chunk是否出现在top-K中？）、生成忠实度（答案是否与chunk内容相符？）、拒答率（对已知漏检查询，系统是否正确回答"语料库中没有"？）。',
          '**在每次有意义的改动后重新运行：** 新的导入批次、更换embedding模型、调整chunk大小、修改提示词。将结果与上一次运行做差异对比，标记出检索召回率或答案发生变化的查询。',
          '**Trulens或RAGAS**可用于自动化评估框架，两者都能本地运行并与LlamaIndex集成。人工评估30-50条查询同样可行，往往还更准确。',
          '**延迟：** 持续记录一般和最慢的查询时间。如果明显上升，请检查可用内存、索引设置，以及送入重排序器的候选数是否增加。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '默认RAG设置在多少文档规模时会失效？',
            a: '没有固定数字。当很多段落都像你的问题、而只有少数几段交给模型时就会出问题：几百份几乎相同的合同就可能发生，内容多样的论文可能要到数千份。准备一组测试问题，然后尝试增加上下文片段、重排序、混合搜索和过滤。',
          },
          {
            q: '我应该使用混合搜索（BM25 + 向量）吗？',
            a: '如果问题里包含姓名、法条号、产品编号等精确词汇，通常应该用。向量搜索应对改写，BM25 应对字面匹配，Reciprocal Rank Fusion 合并两者。Qdrant、Weaviate、LanceDB 提供内置混合搜索；本地 ChromaDB 需自行加关键词索引。',
          },
          {
            q: '1000个PDF在embedding后需要多少存储空间？',
            a: '假设 1,000 份文档约 10,000 个分块、嵌入 768 维，原始向量约 31 MB。另需索引结构、文本、元数据和关键词索引，原始 PDF 通常大得多。计算方法：分块数×维度×4 字节。',
          },
          {
            q: 'Reranking在规模扩大后有帮助吗？',
            a: '常常有效，尤其是找对文档却引错段落时。BGE-reranker-v2-m3 之类的重排序器会在交给模型前重排前 25–50 条。它会增加耗时，请比较开关前后的回答和响应时间。',
          },
          {
            q: '我该如何处理重复或近似重复的文档？',
            a: '三层去重：对原始文件字节做SHA-256（捕捉完全相同的文件）、对空白归一化后提取的纯文本做SHA-256（捕捉同一内容的不同文件格式）、用Jaccard阈值约0.85的MinHash签名（捕捉多份草稿或OCR变体这类近似重复）。在embedding之前，这三层都要在导入阶段跑一遍。跳过去重最常见的症状是"综合类查询的回答莫名重复"——同一个chunk以三个不同ID存了三份，LLM在上下文里看到了三次。',
          },
          {
            q: '我可以增量添加文档而不用全部重新索引吗？',
            a: '可以，本文涉及的每种架构都支持增量新增。ChromaDB和Qdrant通过简单的insert调用接受新chunk；LanceDB追加写入其只追加文件；LlamaIndex对这些做了封装。唯一的例外是更换embedding模型——那会强制完全重新索引，因为在同一个索引里混用两个模型版本的embedding会悄悄降低检索质量。在语料库超过5000个文档之前就选好embedder，并至少坚持使用一年。',
          },
          {
            q: '大规模文档集应该使用元数据过滤吗？',
            a: '只要能保存可靠的元数据，就应该用。按作者、年份或类型过滤可在搜索前排除无关内容。应在建索引时添加字段，事后补加通常要重新处理文件。',
          },
          {
            q: '我该如何监控大规模RAG的质量？',
            a: '建立一个小型黄金集合——30-50条人工标注的查询/答案对，涵盖事实检索、综合类、跨文档、边界情况和已知漏检查询——并在每次有意义的改动后（新的导入、更换embedder、调整chunk大小、修改提示词）重新运行。追踪检索召回率（正确的chunk是否出现在top-K中？）、生成忠实度（答案是否与chunk内容相符？）和拒答率（该说"语料库中没有"的时候系统是否这样说？）。Trulens和RAGAS可以自动化这个过程；人工评估30条查询同样可行，往往还更准确。',
          },
          {
            q: '处理10000个文档需要什么硬件？',
            a: '实用的起点：32 GB 内存、空间充足的 SSD，最好有 8 GB 以上显存的 GPU，或 32 GB 统一内存的 Apple Silicon Mac。这是建议而非硬性下限。GPU 主要影响首次建索引和回答速度。',
          },
          {
            q: '我可以在本地部署多用户RAG吗？',
            a: '可以。前面加 Open WebUI，或把自建方案封装成小型 FastAPI 服务。多用户需要账号、让每人只能看到自己文档的权限以及限流。放入机密文件前先测试权限，并按预期人数做压力测试。',
          },
          {
            q: '文档保存在本地就符合 GDPR 或个人信息保护法了吗？',
            a: '仅此并不足够。模型和索引运行在自己的硬件上，可以避免把文档内容发送给云端 AI 服务商；但如果文件含个人信息，仍需要合法依据、访问控制、删除流程（包括向量和备份）以及相应记录。请检查所用工具的遥测和在线功能，并就具体情况咨询专业人士。本内容不构成法律建议。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Quivr 评测](/zh/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr 背景介绍；其[代码仓库](https://github.com/The-Vibe-Company/quivr)现在描述的是一个对新进文档做搜索和提醒的引擎。',
          '[AnythingLLM vs PrivateGPT vs Open WebUI：2026年本地RAG选型](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 在扩展之前，先了解如何选择桌面端RAG平台的基础背景。',
          '[2026年本地RAG最佳Embedding模型](/zh/power-local-llm/best-embedding-models-local-rag-2026) — 在索引10000个文档之前，embedder的选择是最关键的一步决策。',
          '[面向私有企业数据的本地RAG](/zh/power-local-llm/local-rag-for-private-business-data) — 当个人规模的RAG遇上企业合规要求时的自然升级路径。',
          '[RAGFlow：深度文档理解与引用](/zh/power-local-llm/ragflow-document-understanding-rag-review) — 对于以扫描合同和表格为主而非纯文本的文档集合,RAGFlow的版面感知解析值得更重的部署成本。',
          '[30分钟在你的PDF上搭建本地RAG（Ollama + AnythingLLM）](/zh/power-local-llm/local-rag-on-your-pdfs-step-by-step) — 触及扩展悬崖之前的入门级搭建方案。',
          '[RAG详解：如何让AI答案扎根于真实数据（2026）](/zh/prompt-engineering/rag-explained) — 关于RAG本质及各个检索组件为何重要的概念性权威解读。',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — 面向10000+文档语料库的硬件选型参考。',
          '[本地强力LLM中心](/zh/power-local-llm) — 该系列的完整指南库。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '本地处理1000+ PDF: 构建生产级RAG系统',
      description: '将本地 RAG 从 1,000 份扩展到 10,000 份以上 PDF 的选型指南：四种方案比较，以及混合搜索、重排序、元数据过滤和分层检索。',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/zh/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.promptquorum.com/logo.svg',
        },
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: '检索增强生成（RAG）',
        },
        {
          '@type': 'Thing',
          name: '本地RAG',
        },
        {
          '@type': 'Thing',
          name: '混合搜索',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'Reranking',
        },
        {
          '@type': 'Thing',
          name: '分层检索',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: '本地大语言模型',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '本地处理1000+ PDF: 构建生产级RAG系统',
          item: 'https://www.promptquorum.com/zh/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-es.webp',
    title: 'Chatea con 1000+ PDFs en local: RAG a escala más allá de los ejemplos de prueba',
    seoTitle: 'Chatea con 1000 PDFs en local 2026: RAG a gran escala',
    intro: 'Guía de decisión para colecciones personales de 1.000 a más de 10.000 archivos: bibliotecas de investigación, archivos legales, wikis internas. Compara cuatro configuraciones locales (AnythingLLM, LlamaIndex, Ollama con ChromaDB, Ollama con Qdrant), explica la búsqueda híbrida, el reranking y los filtros por metadatos, y muestra cómo estimar el almacenamiento y probar la calidad con tus propios archivos.',
    metaDescription: 'RAG local para 1.000 a 10.000+ PDF: compara AnythingLLM, LlamaIndex, ChromaDB y Qdrant, añade búsqueda híbrida y reranking y calcula el almacenamiento.',
    twitterDescription: 'Consulta miles de PDF en tu propio equipo: qué configuración elegir, cuándo añadir búsqueda híbrida y reranker, y cuánto espacio ocupan los vectores.',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: 'Usuarios avanzados, investigadores, abogados y desarrolladores con 1.000 a más de 10.000 archivos cuyos ajustes RAG predeterminados ya no devuelven los pasajes correctos.',
    readTime: '14 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'RAG local a escala',
    targetKeywords: [
      'chatear con 1000 pdfs en local',
      'escalado rag local',
      'rag para miles de documentos',
      'recuperación jerárquica local',
      'búsqueda híbrida bm25 vector local',
      'rag local 10000 documentos',
    ],
    leadAnswerBlock: '**Para consultar más de 1.000 PDF en local, mejora la búsqueda antes de comprar hardware: (1) búsqueda híbrida (palabras clave BM25 más vectores), (2) un reranker sobre los mejores candidatos, (3) filtros por metadatos y, en colecciones muy grandes, (4) un índice de resúmenes sobre el de fragmentos. Como regla orientativa: AnythingLLM hasta unos 1.000 documentos, LlamaIndex de 1.000 a 5.000, tu propio script con Ollama + ChromaDB de 5.000 a 10.000, y Ollama + Qdrant a partir de ahí.**',
    quickAnswerTop: {
      es: {
        question: '¿Cómo monto un RAG local para 1.000 a más de 10.000 PDF?',
        answer: 'Elige según el tamaño de la colección. Estos niveles son una regla orientativa nuestra, no resultados de pruebas: AnythingLLM (hasta unos 1.000 documentos), LlamaIndex con índice de resúmenes (1.000 a 5.000), Ollama + ChromaDB con tu propia búsqueda por palabras clave y reranker (5.000 a 10.000), Ollama + Qdrant con consultas híbridas y filtros (más de 10.000). A gran escala el problema habitual es la calidad de recuperación: con más documentos hay más pasajes parecidos a tu pregunta.',
        bullets: [
          'Elige la configuración más simple que soporte tu número de documentos',
          'Los vectores en bruto son pequeños: 100.000 fragmentos de 768 dimensiones ocupan unos 300 MB sin contar el índice',
          'El tiempo de indexación depende del equipo y de los PDF: cronometra 100 archivos y extrapola',
          'Añade búsqueda híbrida si se pierden referencias exactas',
          'Un reranker ayuda cuando se encuentra el documento correcto pero se cita el pasaje equivocado',
          'Los PDF escaneados necesitan OCR antes de todo',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Por qué el RAG predeterminado falla con más de 1.000 documentos',
        anchor: '#why-defaults-break',
      },
      {
        label: 'Árbol de decisión de arquitectura',
        anchor: '#decision-tree',
      },
      {
        label: 'Tabla comparativa de arquitecturas',
        anchor: '#architecture-comparison',
      },
      {
        label: 'Opción 1: AnythingLLM ajustado (100-1k docs)',
        anchor: '#option-anythingllm',
      },
      {
        label: 'Opción 2: LlamaIndex local (1k-5k docs)',
        anchor: '#option-llamaindex',
      },
      {
        label: 'Opción 3: Ollama + ChromaDB personalizado (5k-10k docs)',
        anchor: '#option-chromadb',
      },
      {
        label: 'Opción 4: Ollama + Qdrant producción (10k+ docs)',
        anchor: '#option-qdrant',
      },
      {
        label: 'Búsqueda híbrida: BM25 + Vector',
        anchor: '#hybrid-search',
      },
      {
        label: 'Reranking: El paso de refinamiento Top-N',
        anchor: '#reranking',
      },
      {
        label: 'Filtrado de metadatos para colecciones grandes',
        anchor: '#metadata-filtering',
      },
      {
        label: 'Patrones de recuperación jerárquica',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: 'Cómo evaluar tu propia colección',
        anchor: '#benchmarks',
      },
      {
        label: 'Tamaño de almacenamiento y requisitos de hardware',
        anchor: '#storage-hardware',
      },
      {
        label: 'Indexación incremental y deduplicación',
        anchor: '#incremental-indexing',
      },
      {
        label: 'Supervisión de la calidad RAG a escala',
        anchor: '#monitoring',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: '#faq',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**El principal problema a gran escala es encontrar el pasaje correcto:** más documentos significan más coincidencias parecidas.',
          '**Elige por tamaño (regla orientativa):** AnythingLLM hasta unos 1.000 documentos; LlamaIndex de 1.000 a 5.000; Ollama + ChromaDB de 5.000 a 10.000; Ollama + Qdrant a partir de 10.000.',
          '**Tres mejoras, en este orden:** búsqueda híbrida (BM25 + vectores), reranker, filtros por metadatos.',
          '**Los vectores ocupan poco:** 100.000 fragmentos con embeddings de 768 dimensiones son unos 300 MB, sin contar texto, índices ni copias.',
          '**Mide tú la indexación:** varía mucho según GPU, CPU, diseño del PDF y OCR. Empieza con 100 archivos.',
          '**Cambiar de modelo de embeddings obliga a reindexar todo.** Pruébalo con una muestra antes de indexar 10.000 documentos.',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: 'Por qué el RAG predeterminado falla con más de 1.000 documentos',
        content: '**Una configuración que funciona con 20 PDF puede dar respuestas flojas con 5.000 sin que nada esté roto.** El índice contiene muchos pasajes parecidos y los ajustes predeterminados solo entregan unos pocos al modelo.',
        items: [
          '**Los textos parecidos compiten:** miles de contratos o artículos similares se disputan los mismos puestos.',
          '**La búsqueda vectorial sola puede fallar con términos exactos:** los embeddings distinguen mal «Section 230(c)(1)» de «Section 9». BM25 los compara literalmente.',
          '**Pocos fragmentos de contexto:** AnythingLLM, por ejemplo, envía 4 por defecto. Si el mejor pasaje queda en el puesto 12, el modelo nunca lo ve.',
          '**Sin filtros:** una pregunta sobre un autor o un año recorre igualmente todo.',
          '**Ideas cortadas:** fragmentos muy pequeños o sin solapamiento separan cláusulas y argumentos.',
          '**Embeddings mezclados:** los vectores de dos modelos distintos no son comparables. Un modelo por índice.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No existe un número fijo de fragmentos a partir del cual la búsqueda falle. Depende de lo parecidos que sean tus documentos, de cómo preguntes y de tus ajustes. Prueba con tus propias preguntas (consulta la sección de monitorización).',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Árbol de decisión de arquitectura: elige primero por tamaño del corpus',
        content: '**Elige la configuración más simple que soporte tu volumen.** Añadir un reranker o filtros después es asumible; cambiar de base vectorial obliga a reindexar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'La forma más sencilla de consultar hasta unos 1.000 PDF en local es AnythingLLM Desktop con un modelo local en Ollama: sin código, arrastrando archivos y con reranking opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Piensa en cuatro tallas. Una aplicación de escritorio para unos cientos o mil archivos. Un script corto de Python con LlamaIndex para unos miles. Por encima, tu propio script con base vectorial y búsqueda por palabras clave. A partir de diez mil, un servidor de base de datos dedicado (Qdrant).',
          },
        ],
        items: [
          '**Hasta unos 1.000 documentos:** AnythingLLM Desktop, sin código. Consulta [la guía paso a paso](/es/power-local-llm/local-rag-on-your-pdfs-step-by-step).',
          '**1.000 a 5.000:** LlamaIndex con DocumentSummaryIndex y VectorStoreIndex, y Ollama para el modelo y los embeddings.',
          '**5.000 a 10.000:** tu propia pila en Python con Ollama, ChromaDB, un índice BM25 (por ejemplo [Tantivy](https://github.com/quickwit-oss/tantivy)) y el reranker BGE-reranker-v2-m3.',
          '**Más de 10.000:** Ollama + [Qdrant](https://qdrant.tech/documentation/) con vectores densos y dispersos, filtros y reranker.',
          '**Varios usuarios:** pon delante Open WebUI o un pequeño servicio FastAPI, con cuentas, permisos y límites de uso.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si tu colección crece rápido, empieza un nivel por encima para no tener que migrar.',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: 'Tabla comparativa de arquitecturas',
        content: '**Las cuatro configuraciones se diferencian sobre todo en cuánto tienes que construir.** Los rangos de documentos son reglas orientativas de la redacción; las funciones salen del código y la documentación de cada proyecto. Los cinco proyectos citados (AnythingLLM, LlamaIndex, ChromaDB, Qdrant, Ollama) tuvieron actividad en su repositorio en los tres meses anteriores a la última actualización de esta página.',
        columns: [
          'Configuración',
          'Esfuerzo',
          'Búsqueda híbrida',
          'Reranking',
          'Encaja para',
        ],
        rows: [
          {
            'Configuración': 'AnythingLLM',
            Esfuerzo: 'Sin código',
            'Búsqueda híbrida': 'No hallamos opción integrada',
            Reranking: 'Opción integrada (LanceDB)',
            'Encaja para': 'Hasta ~1.000 docs',
          },
          {
            'Configuración': 'LlamaIndex',
            Esfuerzo: 'Script corto en Python',
            'Búsqueda híbrida': 'Con complementos',
            Reranking: 'Con complementos',
            'Encaja para': '1.000-5.000',
          },
          {
            'Configuración': 'Ollama + ChromaDB',
            Esfuerzo: 'Pila propia en Python',
            'Búsqueda híbrida': 'Añadir BM25',
            Reranking: 'Añadir',
            'Encaja para': '5.000-10.000',
          },
          {
            'Configuración': 'Ollama + Qdrant',
            Esfuerzo: 'Python + Docker',
            'Búsqueda híbrida': 'Integrada (dispersa + densa)',
            Reranking: 'Añadir',
            'Encaja para': '10.000+',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: 'Opción 1: AnythingLLM ajustado (100-1.000 docs)',
        content: '**La opción más fácil: una aplicación de escritorio que lee PDF, DOCX y Markdown, guarda vectores en LanceDB y funciona con Ollama.** La versión más reciente cuando lo comprobamos era [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases) (11 de diciembre de 2026).',
        items: [
          '**Modelo:** por ejemplo Qwen3 8B con Ollama (`ollama pull qwen3:8b`, unos 5 GB). Con mucha más memoria, `qwen3:30b` (unos 19 GB) es una opción.',
          '**Embeddings:** el predeterminado es all-MiniLM-L6-v2, un modelo pequeño. Prueba `nomic-embed-text` en Ollama y compara con tus preguntas.',
          '**Reranking:** en los ajustes de base vectorial del espacio de trabajo, elige la búsqueda optimizada para precisión (con reranking). Es más lenta y funciona con LanceDB, el almacén predeterminado.',
          '**Fragmentación:** en los ajustes del divisor de texto. El tamaño se cuenta en caracteres y el solapamiento predeterminado es pequeño (20). Prueba por ejemplo 200 antes de indexarlo todo.',
          '**Fragmentos de contexto:** sube de 4 a 6-8 si faltan datos en las respuestas.',
          '**Espacios de trabajo separados** (artículos, contratos, notas) evitan resultados ajenos al tema.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'No encontramos búsqueda híbrida BM25 integrada en AnythingLLM. Si las búsquedas de referencias exactas siguen fallando con el reranking activado, conviene pasar a una pila con búsqueda híbrida.',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: 'Opción 2: LlamaIndex local (1.000-5.000 docs)',
        content: '**LlamaIndex permite crear en un script corto de Python una recuperación por resúmenes y un enrutado de consultas, con Ollama ejecutando los modelos en tu equipo.**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**Instalación:** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama`, luego `ollama pull qwen3:8b` y `ollama pull nomic-embed-text`.',
          '**Índice de resúmenes:** DocumentSummaryIndex crea un resumen por documento al indexar, para elegir primero documentos y después pasajes. Usa el modelo en cada documento y tarda mucho en colecciones grandes.',
          '**Enrutado:** RouterQueryEngine puede enviar las preguntas generales a los resúmenes y las concretas a los fragmentos.',
          '**Ventana de oraciones:** devuelve la oración encontrada con las de alrededor, útil en textos legales y académicos.',
          '**Persistencia:** `index.storage_context.persist(persist_dir=...)` guarda el índice para no reconstruirlo.',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: 'Opción 3: Ollama + ChromaDB personalizado (5.000-10.000 docs)',
        content: '**Con una pila propia controlas cada paso: ChromaDB para vectores y metadatos, un índice de palabras clave aparte y un reranker.**',
        items: [
          '**Piezas:** Ollama, ChromaDB, un índice BM25 como Tantivy y [BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) (Apache 2.0, pesos de unos 2.3 GB).',
          '**Búsqueda híbrida:** la documentación de Chroma describe su API de búsqueda híbrida como una función de Chroma Cloud. En local, ejecuta BM25 aparte y fusiona las dos listas.',
          '**Metadatos:** guarda `source_filename`, `page_number`, `document_type`, `author` y `year`, y filtra con `where={"document_type": "contract"}`.',
          '**Lotes:** genera embeddings e inserta por lotes. Una GPU acelera mucho embeddings y reranking.',
          '**Copia de seguridad:** Chroma local escribe en una carpeta. Detén el proceso y cópiala.',
          '**Los tutoriales antiguos** suelen usar Whoosh. Su [repositorio original](https://github.com/mchaput/whoosh) no se actualiza desde el 3 de enero de 2024, así que recomendamos una biblioteca mantenida.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Haz del reranker un paso que puedas desactivar y compara las respuestas con y sin él en tus preguntas de prueba: sabrás si la espera adicional compensa.',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: 'Opción 4: Ollama + Qdrant (10.000+ docs)',
        content: '**Qdrant es un servidor de base vectorial que gestiona vectores densos, dispersos (tipo palabra clave) y filtros en una sola consulta.** Se ejecuta con Docker en tu equipo: `docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`.',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**Consultas híbridas:** un vector denso y otro disperso por fragmento, fusionados con Reciprocal Rank Fusion.',
          '**Puntuación tipo BM25:** activa el modificador IDF en el vector disperso y genera esos vectores con un codificador BM25, por ejemplo con FastEmbed.',
          '**Índices de payload:** créalos para los campos que filtres (`author`, `year`, `document_type`).',
          '**Dos niveles:** una segunda colección con un vector resumen por documento selecciona primero los documentos.',
          '**Seguridad:** una instancia nueva no tiene autenticación. Limita el puerto a localhost o define una clave de API.',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: 'Búsqueda híbrida: BM25 + Vector supera a cualquiera de los dos por separado',
        content: '**La búsqueda híbrida combina una búsqueda por palabras clave y otra vectorial.** La primera halla términos exactos; la segunda, la misma idea con otras palabras.',
        items: [
          '**Donde fallan los vectores:** referencias raras como «RFC 9110 section 7.4» o un número de contrato.',
          '**Donde falla BM25:** las paráfrasis. «¿Cómo cancelamos?» no comparte palabras con «Procedimientos de rescisión».',
          '**Reciprocal Rank Fusion (RRF):** cada fragmento recibe `1/(k+rank_dense) + 1/(k+rank_bm25)`, a menudo con k = 60, y se ordena.',
          '**Receta inicial:** unos 25 resultados de cada método, fusionar, reordenar y enviar los 6-8 mejores al modelo.',
          '**Coste:** un segundo índice que mantener, salvo que la base guarde ambos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant, Weaviate y LanceDB documentan búsqueda híbrida integrada. Con ChromaDB en local, tendrás que añadir la parte de palabras clave.',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: 'Reranking: El paso de refinamiento Top-N',
        content: '**Un reranker lee juntos la pregunta y cada pasaje candidato y los reordena.** Ayuda sobre todo cuando se encuentra el documento correcto pero queda arriba el pasaje equivocado.',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3):** multilingüe, Apache 2.0, unos 2.3 GB de pesos.',
          '**Por qué puede ordenar mejor:** los embeddings codifican pregunta y pasaje por separado; un cross-encoder puntúa el par.',
          '**Ubicación:** tras la búsqueda y antes del modelo. Reordena 25-50 candidatos y conserva 6-8.',
          '**Alternativas:** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2) también funciona en local. Servicios alojados como Cohere Rerank envían tu texto al proveedor.',
          '**Latencia:** añade tiempo a cada pregunta, mucho más en CPU que en GPU. Mídelo en tu equipo.',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: 'Filtrado de metadatos: Pre-reduce el espacio de búsqueda',
        content: '**Los filtros por metadatos acotan la búsqueda antes de comparar pasajes.** Si conoces el año, el autor o el tipo, no hace falta buscar en lo demás.',
        items: [
          '**Guarda al indexar:** `source_filename`, `page_number`, `document_type`, `author`, `year`, `language` y campos propios como `case_number` o `project_id`.',
          '**Ejemplo:** «¿Qué decían las actas del consejo del tercer trimestre de 2024 sobre precios?» Filtra por `document_type`, `year` y `quarter` y luego busca.',
          '**Compatibilidad:** Qdrant, Weaviate, ChromaDB y LanceDB permiten búsquedas filtradas.',
          '**Extracción automática:** un modelo local puede extraer fechas, partes o números de expediente. Revisa una muestra.',
          '**Ojo:** un metadato erróneo oculta la respuesta correcta; permite buscar sin filtros.',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: 'Recuperación jerárquica: resumen primero, chunks después',
        content: '**La recuperación jerárquica mantiene un índice de resúmenes y otro de fragmentos.** Primero localiza los documentos probables y luego los pasajes.',
        items: [
          '**Resúmenes:** un modelo local escribe uno breve por documento. Suele ser la parte más lenta.',
          '**Dos pasos:** buscar en los resúmenes, tomar unos pocos documentos y buscar en sus fragmentos.',
          '**Ayuda sobre todo** en preguntas que cruzan documentos, como «compara cómo tratan X estos artículos».',
          '**Contrapartida:** más tiempo de indexación y un paso extra; si el resumen omite un tema, puede perderse el detalle.',
          '**En LlamaIndex:** DocumentSummaryIndex junto con RouterQueryEngine.',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Cómo evaluar tu propia colección',
        content: '**No publicamos cifras de velocidad ni de precisión para estas configuraciones, porque dependen mucho de tus PDF y de tu hardware.** Puedes obtener las tuyas en una tarde. La tabla muestra lo único calculable de antemano: el tamaño bruto de los vectores.',
        items: [
          '**Supuestos:** unos 10 fragmentos por documento, 768 dimensiones, 4 bytes por valor (3.072 bytes por vector). Aparte van índices, texto y metadatos.',
          '**Indexación:** cronometra 100 archivos típicos y extrapola.',
          '**Tiempo de respuesta:** haz 30 preguntas reales y anota la respuesta típica y la más lenta, separando búsqueda y generación.',
          '**Calidad:** comprueba en cada pregunta si el pasaje correcto aparece entre los recuperados.',
          '**Cambia una cosa cada vez:** reranker, tamaño de fragmento, modelo de embeddings.',
        ],
        columns: [
          'Documentos',
          'Fragmentos (supuesto)',
          'Vectores en bruto',
        ],
        rows: [
          {
            Documentos: '100',
            'Fragmentos (supuesto)': '1.000',
            'Vectores en bruto': 'unos 3 MB',
          },
          {
            Documentos: '1.000',
            'Fragmentos (supuesto)': '10.000',
            'Vectores en bruto': 'unos 31 MB',
          },
          {
            Documentos: '10.000',
            'Fragmentos (supuesto)': '100.000',
            'Vectores en bruto': 'unos 307 MB',
          },
          {
            Documentos: '50.000',
            'Fragmentos (supuesto)': '500.000',
            'Vectores en bruto': 'unos 1.5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: 'Dimensionamiento de almacenamiento y requisitos de hardware',
        content: '**Los vectores rara vez llenan el disco o la memoria; el modelo de lenguaje y los PDF originales suelen ocupar más.**',
        items: [
          '**Estimación:** fragmentos × dimensiones × 4 bytes para los vectores en bruto. La [guía de capacidad de Qdrant](https://qdrant.tech/documentation/capacity-planning/) añade el índice de búsqueda, el registro de identificadores y un margen de en torno al 20 %.',
          '**Modelo:** Qwen3 8B son unos 5 GB de descarga en Ollama y en uso necesita más según el contexto.',
          '**RAM:** 16 GB sirven para empezar con unos miles de documentos y un modelo 8B; 32 GB dan más margen.',
          '**GPU o Apple Silicon:** acelera la indexación inicial y las respuestas. Solo con CPU funciona, pero lento.',
          '**Disco:** muy recomendable un SSD, con espacio para originales, texto, índices y una copia.',
          '**Escaneos:** el OCR puede tardar más que los embeddings. Hazlo una vez y guarda el texto.',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: 'Indexación incremental y deduplicación',
        content: '**Añadir 100 nuevos PDFs a un índice de 10.000 documentos no debería requerir reindexar todos los 10.000.** Todas las arquitecturas de esta guía soportan adiciones incrementales; el problema más difícil es detectar y deduplicar documentos casi duplicados, que cuentan chunks doble de forma silenciosa y confunden la recuperación.',
        items: [
          '**Dedup exacto basado en hash en ingest:** SHA-256 de los bytes brutos del archivo. Omite archivos cuyo hash ya está en el índice. Barato, captura archivos idénticos pero pierde casi-duplicados (diferentes pasadas OCR del mismo escaneo, conversiones de formato).',
          '**Dedup por hash de contenido:** SHA-256 del texto plano extraído tras eliminar espacios en blanco. Captura el mismo documento en diferentes formatos de archivo.',
          '**MinHash para casi-duplicados:** para corpus legales y académicos donde se acumulan múltiples borradores del mismo documento, calcula una firma MinHash (~128 bytes por documento) y omite archivos dentro de un umbral de similitud Jaccard de una entrada existente.',
          '**Los IDs de documento son permanentes:** nunca reutilices un ID de documento después de eliminarlo. Los vector stores a menudo retienen vectores huérfanos brevemente; reutilizar IDs causa confusión silenciosa. Usa UUIDs o IDs basados en hash.',
          '**Re-embedding al cambiar el embedder:** todas las arquitecturas fuerzan una reindexación completa cuando cambias el modelo de embedding. Planifica una elección de embedder a la que te comprometas durante al menos un año antes de indexar 10.000 documentos.',
          '**Eliminaciones:** ChromaDB y Qdrant soportan la eliminación de puntos por ID. LanceDB requiere un paso de compactación para recuperar espacio en disco — planifícalo semanalmente si eliminas más de ~5% del corpus por mes.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'El fallo silencioso más común en sistemas RAG personales de larga duración es el ingest duplicado: el mismo artículo añadido en dos formatos diferentes, o la misma página wiki exportada dos veces. Los síntomas incluyen "el modelo sigue citando el mismo chunk tres veces" y "las consultas de síntesis se vuelven extrañamente repetitivas". Añade dedup por hash de contenido antes de superar los 1.000 documentos.',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: 'Supervisión de la calidad RAG a escala',
        content: '**Un sistema RAG de 10.000 documentos se degrada silenciosamente con el tiempo a medida que añades documentos, cambias modelos y descubres casos límite. La solución es un pequeño arnés de evaluación — 30-50 pares consulta/respuesta cuidadosamente seleccionados — que se vuelve a ejecutar en cada cambio significativo.** Cinco minutos de evaluación previenen semanas de búsqueda confusa.',
        items: [
          '**Construye un conjunto dorado pequeño:** 30-50 consultas para las que conoces la respuesta correcta, extraídas de uso real. Incluye recuperación de hechos (5-10), síntesis (5-10), entre documentos (5-10), casos límite (5-10) y consultas de miss conocido (5-10) donde la respuesta no está en el corpus.',
          '**Rastrea tres métricas por consulta:** recall de recuperación (¿apareció el chunk correcto en el top-K?), fidelidad de generación (¿la respuesta coincide con el chunk?) y tasa de rechazo (¿el sistema dice correctamente "no está en el corpus" para consultas de miss conocido?).',
          '**Vuelve a ejecutar en cada cambio significativo:** nuevos lotes de ingest, cambios de embedder, cambios de tamaño de chunk, ajustes de prompt. Compara los resultados con la ejecución anterior; marca cualquier consulta cuyo recall de recuperación o respuesta haya cambiado.',
          '**Trulens o RAGAS** para frameworks de evaluación automatizada. Ambos se ejecutan localmente e integran con LlamaIndex. La puntuación manual de 30-50 consultas también es válida y a menudo más precisa.',
          '**Latencia:** anota con el tiempo las respuestas típicas y las más lentas. Si suben mucho, revisa la memoria libre, los ajustes del índice y si el reranker recibe más candidatos que antes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿A qué número de documentos fallan los ajustes predeterminados de RAG?',
            a: 'No hay una cifra fija. Los problemas aparecen cuando muchos pasajes se parecen a tu pregunta y solo unos pocos llegan al modelo: puede pasar con unos cientos de contratos casi idénticos o solo tras miles de artículos variados. Mantén una lista de preguntas de prueba y prueba más fragmentos de contexto, reranking, búsqueda híbrida y filtros.',
          },
          {
            q: '¿Debería usar búsqueda híbrida (BM25 + vector)?',
            a: 'Normalmente sí, si tus preguntas incluyen términos exactos como nombres, artículos legales o códigos de producto. Los vectores cubren paráfrasis, BM25 coincidencias literales y Reciprocal Rank Fusion une ambas listas. Qdrant, Weaviate y LanceDB documentan búsqueda híbrida integrada; con ChromaDB en local añades tú el índice de palabras clave.',
          },
          {
            q: '¿Cuánto almacenamiento necesitan 1.000 PDFs después de generar los embeddings?',
            a: 'Suponiendo unos 10.000 fragmentos para 1.000 documentos y embeddings de 768 dimensiones, los vectores en bruto ocupan unos 31 MB. Hay que sumar índices, texto, metadatos y el índice de palabras clave, y los PDF originales suelen pesar mucho más. Calcula: fragmentos × dimensiones × 4 bytes.',
          },
          {
            q: '¿Ayuda el reranking a escala?',
            a: 'A menudo sí, sobre todo cuando se encuentra el documento correcto pero se cita el pasaje equivocado. Un reranker como BGE-reranker-v2-m3 reordena los 25-50 mejores candidatos. Añade tiempo a cada pregunta, así que compara respuestas y tiempos con y sin él.',
          },
          {
            q: '¿Cómo gestiono documentos duplicados o casi duplicados?',
            a: 'Dedup en tres capas: SHA-256 de los bytes brutos del archivo (captura archivos idénticos), SHA-256 del texto plano extraído tras normalizar espacios en blanco (captura diferentes formatos de archivo del mismo contenido) y firmas MinHash con un umbral Jaccard de ~0,85 (captura casi-duplicados como múltiples borradores o variantes OCR). Ejecuta los tres en el ingest antes del embedding. El síntoma más común de dedup omitido es "las consultas de síntesis se vuelven extrañamente repetitivas" — el mismo chunk está almacenado tres veces bajo tres IDs, por lo que el LLM lo ve tres veces en el contexto.',
          },
          {
            q: '¿Puedo añadir documentos de forma incremental sin reindexar todo?',
            a: 'Sí, todas las arquitecturas de esta guía soportan adiciones incrementales. ChromaDB y Qdrant aceptan nuevos chunks mediante llamadas de inserción simples; LanceDB agrega a sus archivos append-only; LlamaIndex envuelve cualquiera de ellos. La excepción es cambiar el modelo de embedding — eso fuerza una reindexación completa porque mezclar embeddings de dos versiones de modelo en un índice degrada la recuperación silenciosamente. Elige tu embedder antes de superar los 5.000 documentos y comprométete con él durante al menos un año.',
          },
          {
            q: '¿Debería usar filtrado de metadatos para colecciones grandes?',
            a: 'Sí, si puedes guardar metadatos fiables. Filtrar por autor, año o tipo descarta material irrelevante antes de buscar. Añade los campos al indexar, porque hacerlo después suele obligar a procesar los archivos de nuevo.',
          },
          {
            q: '¿Cómo superviso la calidad RAG a escala?',
            a: 'Construye un conjunto dorado pequeño — 30-50 pares consulta/respuesta cuidadosamente seleccionados que cubran recuperación de hechos, síntesis, entre documentos, casos límite y consultas de miss conocido — y vuelve a ejecutarlo en cada cambio significativo (nuevo ingest, cambio de embedder, cambio de tamaño de chunk, ajuste de prompt). Rastrea el recall de recuperación (¿apareció el chunk correcto en top-K?), la fidelidad de generación (¿la respuesta coincide con el chunk?) y la tasa de rechazo (¿el sistema dice "no está en el corpus" cuando debería?). Trulens y RAGAS automatizan esto; la puntuación manual de 30 consultas también es válida y a menudo más precisa.',
          },
          {
            q: '¿Qué hardware necesito para 10.000 documentos?',
            a: 'Como punto de partida práctico: 32 GB de RAM, un SSD con bastante espacio libre y, a ser posible, una GPU con 8 GB de VRAM o más, o un Mac Apple Silicon con 32 GB de memoria unificada. Es una recomendación, no un mínimo estricto. La GPU importa sobre todo en la indexación inicial y en la velocidad de respuesta.',
          },
          {
            q: '¿Puedo servir RAG multi-usuario de forma local?',
            a: 'Sí. Pon Open WebUI delante o envuelve tu pila en un pequeño servicio FastAPI. Con varios usuarios necesitas cuentas, permisos para que cada uno vea solo sus documentos y límites de uso. Prueba los permisos antes de añadir archivos confidenciales y haz pruebas de carga.',
          },
          {
            q: '¿Mantener los documentos en local basta para cumplir el RGPD?',
            a: 'No por sí solo. Ejecutar el modelo y el índice en tu hardware evita enviar el texto a un proveedor de IA en la nube, pero si los archivos contienen datos personales sigues necesitando base legal, control de acceso, un proceso de borrado (incluidos vectores y copias) y documentación. Revisa la telemetría y las funciones en línea de las herramientas y consulta a un especialista en protección de datos. Esto no es asesoramiento legal.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Análisis de Quivr](/es/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — contexto sobre Quivr; su [repositorio](https://github.com/The-Vibe-Company/quivr) describe ahora un motor de búsqueda y alertas sobre documentos entrantes.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI: El mejor RAG local en 2026](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — contexto base para elegir la plataforma RAG de escritorio antes de escalar.',
          '[Los mejores modelos de embedding para RAG local en 2026](/es/power-local-llm/best-embedding-models-local-rag-2026) — la elección del embedder es la decisión individual más importante antes de indexar 10.000 documentos.',
          '[RAG local para datos empresariales privados](/es/power-local-llm/local-rag-for-private-business-data) — escalada natural cuando el RAG a escala personal se encuentra con requisitos de cumplimiento empresarial.',
          '[RAGFlow: comprensión profunda de documentos y citas](/es/power-local-llm/ragflow-document-understanding-rag-review) — para colecciones dominadas por contratos escaneados y tablas en lugar de texto plano, el análisis sensible al diseño de RAGFlow vale la instalación más pesada.',
          '[Construye RAG local en tus PDFs en 30 minutos (Ollama + AnythingLLM)](/es/power-local-llm/local-rag-on-your-pdfs-step-by-step) — la configuración de nivel básico antes de llegar al precipicio de escalado.',
          '[RAG explicado: Cómo anclar las respuestas de la IA en datos reales (2026)](/es/prompt-engineering/rag-explained) — autoridad conceptual sobre qué es RAG y por qué importa cada componente de recuperación.',
          '[Guía de hardware para LLM local](/es/local-llms/local-llm-hardware-guide) — referencia de dimensionamiento de hardware para corpus de 10.000+ documentos.',
          '[Hub Power Local LLM](/es/power-local-llm) — biblioteca completa de guías del clúster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Chatea con 1000+ PDFs en local: RAG a escala más allá de los ejemplos de prueba',
      description: 'Guía para escalar un RAG local de 1.000 a más de 10.000 PDF: cuatro configuraciones comparadas, búsqueda híbrida, reranking, filtros por metadatos y recuperación jerárquica.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/es/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'RAG local',
        },
        {
          '@type': 'Thing',
          name: 'Búsqueda híbrida',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'Reranking',
        },
        {
          '@type': 'Thing',
          name: 'Recuperación jerárquica',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Chatea con 1000+ PDFs en local: RAG a escala más allá de los ejemplos de prueba',
          item: 'https://www.promptquorum.com/es/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-ko.webp',
    title: '로컬에서 PDF 1,000개와 채팅하기: 테스트 예제를 넘어선 규모의 RAG',
    seoTitle: '로컬에서 PDF 1,000개와 채팅 2026: 대규모 RAG',
    intro: '1,000개에서 10,000개 이상의 개인 문서(연구 자료, 법률 기록, 사내 위키)를 가진 사용자를 위한 선택 가이드입니다. 네 가지 로컬 구성(AnythingLLM, LlamaIndex, Ollama+ChromaDB, Ollama+Qdrant)을 비교하고 하이브리드 검색, 리랭킹, 메타데이터 필터링을 설명합니다. 저장 공간을 추정하고 자신의 파일로 검색 품질을 확인하는 방법도 다룹니다.',
    metaDescription: '1,000~10,000개 이상 PDF를 로컬 RAG로 처리하는 방법: AnythingLLM, LlamaIndex, ChromaDB, Qdrant 비교, 하이브리드 검색과 벡터 저장 공간 추정.',
    twitterDescription: '내 컴퓨터에서 PDF 수천 개와 대화하기: 어떤 구성을 고를지, 하이브리드 검색과 리랭커를 언제 넣을지, 벡터 용량은 얼마인지 정리했습니다.',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: '1,000~10,000개 이상의 파일을 보유하고 RAG 기본 설정으로는 올바른 구절을 찾지 못하게 된 고급 사용자, 연구자, 법률가, 개발자.',
    readTime: '14분 읽기',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 대규모 RAG',
    targetKeywords: [
      '로컬에서 PDF 1000개와 채팅',
      '로컬 RAG 확장',
      '수천 개 문서를 위한 RAG',
      '로컬 계층적 검색',
      '로컬 BM25 벡터 하이브리드 검색',
      '로컬 RAG 10000개 문서',
    ],
    leadAnswerBlock: '**PDF 1,000개 이상을 로컬에서 다루려면 하드웨어를 사기 전에 검색부터 개선해야 합니다. (1) 하이브리드 검색(BM25 키워드+벡터), (2) 상위 후보 리랭킹, (3) 메타데이터 필터, 아주 큰 모음이라면 (4) 청크 색인 위의 요약 색인입니다. 경험칙으로 약 1,000개까지는 AnythingLLM, 1,000~5,000개는 LlamaIndex, 5,000~10,000개는 Ollama+ChromaDB 자체 스크립트, 그 이상은 Ollama+Qdrant가 적합합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'PDF 1,000~10,000개 이상을 처리하는 로컬 RAG는 어떻게 만듭니까?',
        answer: '문서 규모에 따라 고릅니다. 아래 구간은 측정 결과가 아니라 저희의 경험칙입니다. AnythingLLM(약 1,000개까지), 요약 색인을 쓰는 LlamaIndex(1,000~5,000개), 키워드 검색과 리랭커를 직접 붙인 Ollama+ChromaDB(5,000~10,000개), 하이브리드 질의와 필터를 쓰는 Ollama+Qdrant(10,000개 이상). 규모가 커질 때 흔한 문제는 검색 품질입니다. 문서가 많을수록 질문과 비슷한 구절도 늘어납니다.',
        bullets: [
          '문서 수를 감당하는 가장 단순한 구성을 고르십시오',
          '원시 벡터는 작습니다. 768차원 청크 10만 개는 색인 제외 약 300 MB입니다',
          '색인 시간은 하드웨어와 PDF에 따라 다르므로 100개를 재서 추산하십시오',
          '사건 번호나 부품 번호가 검색되지 않으면 하이브리드 검색을 추가하십시오',
          '문서는 맞는데 구절이 틀리면 리랭커가 도움이 됩니다',
          '스캔 PDF는 먼저 OCR이 필요합니다',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: '핵심 요점',
        anchor: '#key-takeaways',
      },
      {
        label: '1,000개 이상의 문서에서 기본 RAG가 실패하는 이유',
        anchor: '#why-defaults-break',
      },
      {
        label: '아키텍처 결정 트리',
        anchor: '#decision-tree',
      },
      {
        label: '아키텍처 비교 표',
        anchor: '#architecture-comparison',
      },
      {
        label: '옵션 1: 조정된 AnythingLLM (100–1k개 문서)',
        anchor: '#option-anythingllm',
      },
      {
        label: '옵션 2: 로컬 LlamaIndex (1k–5k개 문서)',
        anchor: '#option-llamaindex',
      },
      {
        label: '옵션 3: 맞춤형 Ollama + ChromaDB (5k–10k개 문서)',
        anchor: '#option-chromadb',
      },
      {
        label: '옵션 4: 프로덕션 Ollama + Qdrant (10k+ 문서)',
        anchor: '#option-qdrant',
      },
      {
        label: '하이브리드 검색: BM25 + 벡터',
        anchor: '#hybrid-search',
      },
      {
        label: '재랭킹: 상위 N 정제 단계',
        anchor: '#reranking',
      },
      {
        label: '대형 컬렉션을 위한 메타데이터 필터링',
        anchor: '#metadata-filtering',
      },
      {
        label: '계층적 검색 패턴',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: '내 문서 모음 테스트하는 방법',
        anchor: '#benchmarks',
      },
      {
        label: '저장소 크기 및 하드웨어 요구사항',
        anchor: '#storage-hardware',
      },
      {
        label: '증분 인덱싱 및 중복 제거',
        anchor: '#incremental-indexing',
      },
      {
        label: '규모에서의 RAG 품질 모니터링',
        anchor: '#monitoring',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 읽기',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**규모가 커지면 가장 어려운 것은 올바른 구절 찾기입니다.** 문서가 많을수록 비슷한 결과가 늘어납니다.',
          '**규모별 선택(경험칙):** 약 1,000개까지 AnythingLLM, 1,000~5,000개 LlamaIndex, 5,000~10,000개 Ollama+ChromaDB, 10,000개 이상 Ollama+Qdrant.',
          '**개선 순서:** 하이브리드 검색(BM25+벡터), 리랭커, 메타데이터 필터링.',
          '**벡터 용량은 크지 않습니다:** 768차원 청크 10만 개가 약 300 MB이며, 텍스트·색인·백업은 별도입니다.',
          '**색인 시간은 직접 재십시오:** GPU, CPU, 레이아웃, OCR에 따라 크게 다릅니다. 먼저 100개로 시험하십시오.',
          '**임베딩 모델을 바꾸면 전부 다시 색인해야 합니다.** 10,000개를 색인하기 전에 표본으로 확인하십시오.',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: '1,000개 이상의 문서에서 기본 RAG가 실패하는 이유',
        content: '**PDF 20개에서 잘 되던 구성이 5,000개에서는 고장 없이도 답이 나빠질 수 있습니다.** 색인에 비슷한 구절이 많아지는데 기본 설정은 그중 몇 개만 모델에 전달하기 때문입니다.',
        items: [
          '**비슷한 글끼리 경쟁합니다:** 유사한 계약서나 논문 수천 개가 몇 안 되는 자리를 다툽니다.',
          '**벡터 검색만으로는 정확한 용어를 놓칠 수 있습니다:** "Section 230(c)(1)"과 "Section 9" 같은 식별자를 잘 구분하지 못합니다. BM25는 글자 그대로 대조합니다.',
          '**컨텍스트 조각이 적습니다:** 예를 들어 AnythingLLM은 기본적으로 4개를 보냅니다. 가장 좋은 구절이 12위라면 모델은 보지 못합니다.',
          '**필터가 없습니다:** 특정 저자나 연도에 대한 질문도 전체를 검색합니다.',
          '**맥락이 잘립니다:** 청크가 너무 작거나 겹침이 적으면 조항과 논지가 끊깁니다.',
          '**임베딩 혼용:** 서로 다른 모델의 벡터는 비교할 수 없습니다. 색인 하나에 모델 하나만 쓰십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '검색이 실패하는 고정된 청크 수는 없습니다. 문서의 유사성, 질문 방식, 설정에 따라 다릅니다. 직접 만든 질문으로 시험하십시오(품질 모니터링 항목 참조).',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: '아키텍처 결정 트리: 먼저 코퍼스 크기에 따라 선택',
        content: '**문서 수를 감당하는 가장 단순한 구성을 고르십시오.** 리랭커나 필터는 나중에 추가할 수 있지만, 벡터 DB를 바꾸면 다시 색인해야 합니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'PDF 약 1,000개까지 로컬에서 대화하는 가장 간단한 방법은 AnythingLLM Desktop과 Ollama 로컬 모델 조합으로, 코드 없이 끌어다 놓으면 되고 리랭킹도 선택할 수 있습니다.',
          },
          {
            type: 'plain-terms',
            text: '네 가지 크기로 생각하면 됩니다. 수백~천 개는 데스크톱 앱, 수천 개는 LlamaIndex를 쓴 짧은 Python 스크립트, 그 이상은 벡터 DB와 키워드 검색을 결합한 자체 스크립트, 만 개를 넘으면 전용 DB 서버(Qdrant)입니다.',
          },
        ],
        items: [
          '**약 1,000개까지:** AnythingLLM Desktop, 코드 불필요. [단계별 가이드](/ko/power-local-llm/local-rag-on-your-pdfs-step-by-step)를 참고하십시오.',
          '**1,000~5,000개:** DocumentSummaryIndex와 VectorStoreIndex를 쓰는 LlamaIndex, 모델과 임베딩은 Ollama.',
          '**5,000~10,000개:** Ollama, ChromaDB, BM25 색인(예: [Tantivy](https://github.com/quickwit-oss/tantivy)), BGE-reranker-v2-m3 리랭커로 구성한 자체 Python 스택.',
          '**10,000개 이상:** Ollama+[Qdrant](https://qdrant.tech/documentation/), 밀집·희소 벡터, 페이로드 필터, 리랭커.',
          '**여러 사용자:** Open WebUI나 작은 FastAPI 서비스를 앞에 두고 계정, 접근 권한, 요청 제한을 설정하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '문서가 빠르게 늘어난다면 나중에 이전하지 않도록 한 단계 위에서 시작하는 것이 좋습니다.',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: '아키텍처 비교 표',
        content: '**네 구성의 차이는 주로 직접 만들어야 하는 범위입니다.** 문서 수 구간은 편집부의 경험칙이고, 기능 정보는 각 프로젝트의 코드와 문서에서 확인했습니다. 여기 언급한 다섯 프로젝트(AnythingLLM, LlamaIndex, ChromaDB, Qdrant, Ollama)는 모두 이 페이지의 최종 업데이트 전 3개월 안에 저장소 활동이 있었습니다.',
        columns: [
          '구성',
          '작업량',
          '하이브리드 검색',
          '리랭킹',
          '적합 규모',
        ],
        rows: [
          {
            '구성': 'AnythingLLM',
            '작업량': '코드 불필요',
            '하이브리드 검색': '내장 옵션 확인 안 됨',
            '리랭킹': '내장 옵션(LanceDB)',
            '적합 규모': '약 1,000개까지',
          },
          {
            '구성': 'LlamaIndex',
            '작업량': '짧은 Python 스크립트',
            '하이브리드 검색': '확장 모듈로 가능',
            '리랭킹': '확장 모듈로 가능',
            '적합 규모': '1,000~5,000',
          },
          {
            '구성': 'Ollama + ChromaDB',
            '작업량': '자체 Python 스택',
            '하이브리드 검색': 'BM25 직접 추가',
            '리랭킹': '직접 추가',
            '적합 규모': '5,000~10,000',
          },
          {
            '구성': 'Ollama + Qdrant',
            '작업량': 'Python+Docker',
            '하이브리드 검색': '내장(희소+밀집)',
            '리랭킹': '직접 추가',
            '적합 규모': '10,000 이상',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: '옵션 1: 조정된 AnythingLLM (100–1,000개 문서)',
        content: '**가장 쉬운 선택지입니다. PDF, DOCX, Markdown을 읽고 벡터를 LanceDB에 저장하며 Ollama와 연동되는 데스크톱 앱입니다.** 확인 시점의 최신 버전은 [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases)(2026년 12월 11일)입니다.',
        items: [
          '**모델:** 예를 들어 Ollama의 Qwen3 8B(`ollama pull qwen3:8b`, 약 5 GB). 메모리가 훨씬 넉넉하면 `qwen3:30b`(약 19 GB)도 가능합니다.',
          '**임베딩:** 기본값은 소형 모델 all-MiniLM-L6-v2입니다. Ollama의 `nomic-embed-text`를 써 보고 자신의 질문으로 비교하십시오.',
          '**리랭킹:** 워크스페이스의 벡터 DB 설정에서 정확도 우선(리랭킹) 검색을 선택합니다. 더 느리며 기본 저장소인 LanceDB에서 작동합니다.',
          '**청크 분할:** 텍스트 분할 설정에서 합니다. 크기는 글자 수 기준이고 기본 겹침은 20으로 작습니다. 전체 색인 전에 200 정도를 시험하십시오.',
          '**컨텍스트 조각 수:** 답에 정보가 빠지면 기본값 4를 6~8로 늘리십시오.',
          '**워크스페이스 분리:** 논문, 계약서, 메모를 나누면 무관한 구절이 섞이지 않습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLM에서 내장 BM25 하이브리드 검색은 확인하지 못했습니다. 리랭킹을 켜도 정확한 식별자 검색이 계속 실패하면 하이브리드 검색이 있는 구성으로 옮길 만합니다.',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: '옵션 2: 로컬 LlamaIndex (1,000–5,000개 문서)',
        content: '**LlamaIndex를 쓰면 짧은 Python 스크립트로 요약 우선 검색과 질의 라우팅을 만들 수 있고, 모델은 Ollama가 내 컴퓨터에서 실행합니다.**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**설치:** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama` 후 `ollama pull qwen3:8b`와 `ollama pull nomic-embed-text`.',
          '**요약 색인:** DocumentSummaryIndex는 색인할 때 문서별 요약을 만들어 문서를 먼저, 구절을 다음에 고릅니다. 모든 문서에 모델을 쓰므로 대량일 때 오래 걸립니다.',
          '**질의 라우팅:** RouterQueryEngine은 개요 질문은 요약 색인으로, 세부 질문은 청크 색인으로 보냅니다.',
          '**문장 윈도 검색:** 일치한 문장과 앞뒤 문장을 반환하며 법률·학술 문서에 유용합니다.',
          '**저장:** `index.storage_context.persist(persist_dir=...)`로 색인을 저장해 다시 만들지 않습니다.',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: '옵션 3: 맞춤형 Ollama + ChromaDB (5,000–10,000개 문서)',
        content: '**자체 스택은 검색의 각 단계를 직접 제어합니다. 벡터와 메타데이터는 ChromaDB, 키워드 색인은 별도, 그리고 리랭커를 둡니다.**',
        items: [
          '**구성 요소:** Ollama, ChromaDB, Tantivy 같은 BM25 색인, [BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3)(Apache 2.0, 가중치 약 2.3 GB).',
          '**하이브리드 검색:** Chroma 문서는 내장 하이브리드 검색 API를 Chroma Cloud 기능으로 설명합니다. 로컬에서는 BM25를 따로 돌리고 두 결과를 직접 합치십시오.',
          '**메타데이터:** `source_filename`, `page_number`, `document_type`, `author`, `year`를 저장하고 `where={"document_type": "contract"}`로 필터링합니다.',
          '**일괄 처리:** 임베딩과 삽입은 묶어서 합니다. GPU는 임베딩과 리랭킹을 크게 앞당깁니다.',
          '**백업:** 로컬 Chroma는 디렉터리에 저장합니다. 프로세스를 멈추고 복사하십시오.',
          '**오래된 튜토리얼**은 BM25에 Whoosh를 자주 씁니다. [원본 저장소](https://github.com/mchaput/whoosh)가 2024년 1월 3일 이후 업데이트되지 않았으므로 유지보수되는 라이브러리를 권합니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '리랭커는 끌 수 있는 별도 단계로 만들고 테스트 질문의 답을 켠 상태와 끈 상태로 비교하십시오. 늘어난 대기 시간이 값어치를 하는지 알 수 있습니다.',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: '옵션 4: Ollama + Qdrant (10,000개+ 문서)',
        content: '**Qdrant는 밀집 벡터, 희소(키워드형) 벡터, 메타데이터 필터를 한 번의 질의로 처리하는 벡터 DB 서버입니다.** Docker로 내 컴퓨터에서 실행합니다: `docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`.',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**하이브리드 질의:** 청크마다 밀집·희소 벡터를 저장하고 Reciprocal Rank Fusion으로 합칩니다.',
          '**BM25 방식 점수:** 희소 벡터에 IDF 수정자를 켜고 FastEmbed 같은 BM25 인코더로 벡터를 만듭니다.',
          '**페이로드 색인:** `author`, `year`, `document_type`처럼 필터링할 필드에 만듭니다.',
          '**2단계:** 문서마다 요약 벡터 하나를 담은 별도 컬렉션으로 문서를 먼저 고릅니다.',
          '**보안:** 새로 설치한 Qdrant에는 인증이 없습니다. 포트를 localhost로 제한하거나 API 키를 설정하십시오.',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: '하이브리드 검색: BM25 + 벡터가 둘 중 어느 것보다 뛰어납니다',
        content: '**하이브리드 검색은 키워드 검색과 벡터 검색을 함께 실행해 결과를 합칩니다.** 전자는 정확한 용어를, 후자는 다른 표현의 같은 뜻을 찾습니다.',
        items: [
          '**벡터의 약점:** "RFC 9110 section 7.4"나 계약 번호 같은 드문 식별자.',
          '**BM25의 약점:** 바꿔 말하기. "어떻게 해지하나요?"는 "계약 종료 절차"라는 제목과 겹치는 단어가 없습니다.',
          '**Reciprocal Rank Fusion(RRF):** 각 청크에 `1/(k+rank_dense) + 1/(k+rank_bm25)` 점수를 주고 정렬합니다. k는 보통 60입니다.',
          '**시작 설정:** 방식별 약 25개를 가져와 합치고 리랭킹한 뒤 상위 6~8개를 모델에 보냅니다.',
          '**비용:** DB가 둘 다 저장하지 못하면 색인을 하나 더 관리해야 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant, Weaviate, LanceDB는 문서에서 내장 하이브리드 검색을 제공합니다. 로컬 ChromaDB는 키워드 부분을 직접 추가해야 합니다.',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: '재랭킹: 상위 N 정제 단계',
        content: '**리랭커는 질문과 후보 구절을 함께 읽고 순위를 다시 매깁니다.** 문서는 맞게 찾았는데 엉뚱한 구절이 위에 올 때 주로 도움이 됩니다.',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3):** 다국어, Apache 2.0, 가중치 약 2.3 GB.',
          '**더 잘 정렬할 수 있는 이유:** 임베딩은 질문과 구절을 따로 인코딩하지만 크로스 인코더는 쌍으로 평가합니다.',
          '**위치:** 검색 뒤, 언어 모델 앞. 25~50개를 재정렬해 6~8개를 남깁니다.',
          '**대안:** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2)도 로컬에서 실행됩니다. Cohere Rerank 같은 호스팅 서비스는 텍스트를 업체로 전송합니다.',
          '**지연:** 질문마다 시간이 늘며 CPU에서 훨씬 큽니다. 직접 측정하십시오.',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: '메타데이터 필터링: 검색 공간을 사전 축소',
        content: '**메타데이터 필터는 구절을 비교하기 전에 검색 범위를 좁힙니다.** 연도, 저자, 유형을 안다면 나머지를 검색할 필요가 없습니다.',
        items: [
          '**색인할 때 저장:** `source_filename`, `page_number`, `document_type`, `author`, `year`, `language`와 `case_number`, `project_id` 같은 자체 필드.',
          '**예:** "2024년 3분기 이사회 의사록은 가격에 대해 뭐라고 했나?" `document_type`, `year`, `quarter`로 거른 뒤 검색합니다.',
          '**지원:** Qdrant, Weaviate, ChromaDB, LanceDB 모두 필터 검색을 지원합니다.',
          '**자동 추출:** 로컬 모델이 날짜, 당사자, 사건 번호를 뽑을 수 있습니다. 표본 확인을 하십시오.',
          '**주의:** 메타데이터가 틀리면 정답이 숨겨집니다. 필터 없는 검색도 남겨 두십시오.',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: '계층적 검색: 먼저 요약, 그 다음 청크',
        content: '**계층형 검색은 문서 요약 색인과 청크 색인을 둡니다.** 먼저 관련 문서를 찾고 그 안에서 구절을 찾습니다.',
        items: [
          '**요약:** 색인할 때 로컬 모델이 문서마다 짧은 요약을 씁니다. 보통 가장 느린 단계입니다.',
          '**두 단계:** 요약을 검색해 상위 문서를 고른 뒤 그 청크를 검색합니다.',
          '**특히 유용한 경우:** "이 논문들이 X를 어떻게 다루는지 비교해 줘" 같은 여러 문서에 걸친 질문.',
          '**대가:** 색인 시간과 단계가 늘고, 요약에 없는 주제는 세부 내용을 놓칠 수 있습니다.',
          '**LlamaIndex에서는:** DocumentSummaryIndex와 RouterQueryEngine을 씁니다.',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: '내 문서 모음 테스트하는 방법',
        content: '**결과가 PDF와 하드웨어에 크게 좌우되므로 이 구성들의 속도나 정확도 수치는 싣지 않습니다.** 자신의 수치는 반나절이면 얻을 수 있습니다. 표는 미리 계산할 수 있는 값인 원시 벡터 크기를 보여 줍니다.',
        items: [
          '**가정:** 문서당 약 10개 청크, 768차원, 값당 4바이트(벡터당 3,072바이트). 색인 구조, 텍스트, 메타데이터는 별도입니다.',
          '**색인:** 일반적인 파일 100개의 처리 시간을 재서 곱합니다.',
          '**응답 시간:** 실제 질문 30개로 보통 응답과 가장 느린 응답을 기록하고, 검색과 생성을 나눠 잽니다.',
          '**품질:** 질문마다 정답 구절이 검색 결과에 있는지 확인합니다.',
          '**한 번에 하나만 변경:** 리랭커 사용 여부, 청크 크기, 임베딩 모델.',
        ],
        columns: [
          '문서 수',
          '청크 수(가정)',
          '원시 벡터',
        ],
        rows: [
          {
            '문서 수': '100',
            '청크 수(가정)': '1,000',
            '원시 벡터': '약 3 MB',
          },
          {
            '문서 수': '1,000',
            '청크 수(가정)': '10,000',
            '원시 벡터': '약 31 MB',
          },
          {
            '문서 수': '10,000',
            '청크 수(가정)': '100,000',
            '원시 벡터': '약 307 MB',
          },
          {
            '문서 수': '50,000',
            '청크 수(가정)': '500,000',
            '원시 벡터': '약 1.5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: '저장소 크기 및 하드웨어 요구사항',
        content: '**디스크나 메모리를 채우는 것은 대개 벡터가 아닙니다. 언어 모델과 원본 PDF가 보통 더 큽니다.**',
        items: [
          '**추정:** 원시 벡터는 청크 수×차원×4바이트입니다. [Qdrant 용량 계획 가이드](https://qdrant.tech/documentation/capacity-planning/)는 여기에 검색 색인, ID 관리, 약 20%의 여유분을 더합니다.',
          '**모델:** Qwen3 8B는 Ollama에서 약 5 GB를 내려받으며, 실행 시에는 컨텍스트 길이에 따라 더 필요합니다.',
          '**RAM:** 문서 수천 개와 8B 모델이면 16 GB로 시작할 수 있고, 32 GB면 여유가 있습니다.',
          '**GPU 또는 Apple Silicon:** 첫 임베딩과 답변 생성이 빨라집니다. CPU만으로도 되지만 느립니다.',
          '**디스크:** SSD를 강력히 권합니다. 원본, 추출 텍스트, 색인, 백업 공간을 남겨 두십시오.',
          '**스캔본:** OCR이 임베딩보다 오래 걸릴 수 있습니다. 한 번 실행하고 텍스트를 보관하십시오.',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: '증분 인덱싱 및 중복 제거',
        content: '**10,000개 문서 인덱스에 100개의 새 PDF를 추가하는 것이 전체 10,000개를 재인덱싱하도록 요구해서는 안 됩니다.** 이 가이드의 모든 아키텍처는 증분 추가를 지원합니다. 더 어려운 문제는 조용히 두 배의 청크를 세고 검색을 혼란시키는 거의 중복된 문서를 감지하고 중복 제거하는 것입니다.',
        items: [
          '**수집 시 정확한 해시 기반 중복 제거:** 원시 파일 바이트의 SHA-256. 해시가 이미 인덱스에 있는 파일을 건너뜁니다. 저렴하고, 동일한 파일을 잡지만 거의 중복(동일한 스캔의 다른 OCR 패스, 형식 변환)을 놓칩니다.',
          '**콘텐츠 해시 중복 제거:** 공백을 제거한 후 추출된 일반 텍스트의 SHA-256. 다른 파일 형식의 동일한 문서를 잡습니다.',
          '**거의 중복을 위한 MinHash:** 동일한 문서의 여러 초안이 쌓이는 법적, 학문적 코퍼스의 경우 MinHash 서명(~128 바이트/문서)을 계산하고 기존 항목의 Jaccard 유사도 임계값 내에 있는 파일을 건너뜁니다.',
          '**문서 ID는 영구적입니다:** 삭제 후 문서 ID를 재사용하지 마십시오. 벡터 스토어는 종종 잠시 고아 벡터를 유지합니다. ID 재사용은 조용한 혼란을 야기합니다. UUID 또는 해시 기반 ID를 사용하십시오.',
          '**임베더 변경 시 재임베딩:** 모든 아키텍처는 임베딩 모델을 변경할 때 완전한 재인덱싱을 강제합니다. 10,000개 문서를 인덱싱하기 전에 최소 1년 동안 약정할 임베더 선택을 계획하십시오.',
          '**삭제:** ChromaDB와 Qdrant는 ID별 포인트 삭제를 지원합니다. LanceDB는 디스크 공간을 회수하기 위한 압축 단계가 필요합니다 — 월별로 코퍼스의 ~5% 이상을 삭제하는 경우 주간 일정을 잡으십시오.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '장기 실행 개인 RAG 시스템에서 가장 흔한 조용한 실패는 중복 수집입니다: 두 가지 다른 형식으로 추가된 동일한 기사, 또는 두 번 내보낸 동일한 위키 페이지. 증상에는 "모델이 같은 청크를 계속 세 번 인용한다"와 "합성 쿼리가 이상하게 반복적이 된다"가 포함됩니다. 1,000개 문서를 초과하기 전에 콘텐츠 해시 중복 제거를 추가하십시오.',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: '규모에서의 RAG 품질 모니터링',
        content: '**10,000개 문서 RAG 시스템은 문서를 추가하고, 모델을 변경하고, 엣지 케이스를 발견하면서 시간이 지남에 따라 조용히 저하됩니다. 해결책은 소형 평가 하네스입니다 — 신중하게 선택된 30–50개의 쿼리/응답 쌍 — 각 중요한 변경 시 재실행됩니다.** 5분의 평가가 몇 주의 혼란스러운 검색을 방지합니다.',
        items: [
          '**소형 골든 세트 구축:** 올바른 답을 알고 있는 실제 사용에서 추출한 30–50개의 쿼리. 팩트 검색(5–10개), 합성(5–10개), 교차 문서(5–10개), 엣지 케이스(5–10개), 코퍼스에 없는 쿼리에 대한 알려진 미스(5–10개)를 포함하십시오.',
          '**쿼리당 세 가지 지표 추적:** 검색 재현율(올바른 청크가 top-K에 나타났습니까?), 생성 충실도(응답이 청크와 일치합니까?), 거부율(시스템이 알려진 미스 쿼리에 대해 "코퍼스에 없습니다"를 올바르게 말합니까?).',
          '**각 중요한 변경 시 재실행:** 새 수집 배치, 임베더 변경, 청크 크기 변경, 프롬프트 조정. 이전 실행과 결과를 비교합니다. 검색 재현율이나 응답이 변경된 쿼리를 표시합니다.',
          '**자동화된 평가 프레임워크로 Trulens 또는 RAGAS.** 둘 다 로컬로 실행되고 LlamaIndex와 통합됩니다. 30–50개 쿼리의 수동 점수 매기기도 유효하며 종종 더 정확합니다.',
          '**지연 시간:** 보통 응답 시간과 가장 느린 응답 시간을 꾸준히 기록하십시오. 크게 늘면 여유 메모리, 색인 설정, 리랭커에 전달되는 후보 수가 늘었는지 확인하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'RAG 기본 설정은 몇 개의 문서에서 실패합니까?',
            a: '정해진 숫자는 없습니다. 질문과 비슷한 구절이 많은데 일부만 모델에 전달될 때 문제가 생깁니다. 거의 같은 계약서 수백 개에서 생길 수도, 다양한 논문 수천 개를 넘어서야 생길 수도 있습니다. 테스트 질문을 준비하고 컨텍스트 조각 늘리기, 리랭킹, 하이브리드 검색, 필터를 시험하십시오.',
          },
          {
            q: '하이브리드 검색(BM25 + 벡터)을 사용해야 합니까?',
            a: '질문에 이름, 법 조항 번호, 제품 코드 같은 정확한 용어가 있다면 대개 그렇습니다. 벡터 검색은 바꿔 말한 표현에, BM25는 글자 일치에 강하며 Reciprocal Rank Fusion으로 합칩니다. Qdrant, Weaviate, LanceDB는 내장 하이브리드 검색을 제공하고, 로컬 ChromaDB는 키워드 색인을 직접 추가해야 합니다.',
          },
          {
            q: '임베딩 생성 후 1,000개 PDF에 얼마나 많은 저장소가 필요합니까?',
            a: '문서 1,000개가 약 10,000개 청크이고 임베딩이 768차원이라고 가정하면 원시 벡터는 약 31 MB입니다. 색인 구조, 텍스트, 메타데이터, 키워드 색인이 더해지며 원본 PDF는 보통 훨씬 큽니다. 계산식은 청크 수×차원×4바이트입니다.',
          },
          {
            q: '재랭킹이 규모에서 도움이 됩니까?',
            a: '대체로 도움이 되며, 특히 문서는 맞는데 인용 구절이 틀릴 때 그렇습니다. BGE-reranker-v2-m3 같은 리랭커가 상위 25~50개를 다시 정렬합니다. 시간이 늘어나므로 켠 경우와 끈 경우의 답과 응답 시간을 비교하십시오.',
          },
          {
            q: '중복 또는 거의 중복된 문서를 어떻게 처리합니까?',
            a: '세 레이어에서 중복 제거: 원시 파일 바이트의 SHA-256(동일한 파일을 잡음), 공백을 정규화한 후 추출된 일반 텍스트의 SHA-256(다른 형식의 동일한 콘텐츠를 잡음), ~0.85 Jaccard 임계값의 MinHash 서명(여러 초안이나 OCR 변형 같은 거의 중복을 잡음). 임베딩 전에 수집 시 세 가지 모두 실행합니다. 누락된 중복 제거의 가장 흔한 증상은 "합성 쿼리가 이상하게 반복적이 된다" — 동일한 청크가 세 개의 ID 아래에 세 번 저장되어 LLM이 컨텍스트에서 세 번 봅니다.',
          },
          {
            q: '전체를 재인덱싱하지 않고 증분으로 문서를 추가할 수 있습니까?',
            a: '예, 이 가이드의 모든 아키텍처는 증분 추가를 지원합니다. ChromaDB와 Qdrant는 간단한 삽입 호출로 새 청크를 수락합니다; LanceDB는 추가 전용 파일에 추가합니다; LlamaIndex는 그 중 어느 것이든 감쌉니다. 예외는 임베딩 모델 변경입니다 — 하나의 인덱스에 두 모델 버전의 임베딩을 혼합하면 검색이 조용히 저하되기 때문에 완전한 재인덱싱을 강제합니다. 5,000개 문서를 초과하기 전에 임베더를 선택하고 최소 1년 동안 그것에 약정하십시오.',
          },
          {
            q: '대형 컬렉션에 메타데이터 필터링을 사용해야 합니까?',
            a: '신뢰할 수 있는 메타데이터가 있다면 쓰는 것이 좋습니다. 저자, 연도, 유형으로 거르면 검색 전에 무관한 자료가 빠집니다. 나중에 추가하면 대개 다시 처리해야 하므로 색인할 때 넣으십시오.',
          },
          {
            q: '규모에서 RAG 품질을 어떻게 모니터링합니까?',
            a: '소형 골든 세트를 구축하십시오 — 팩트 검색, 합성, 교차 문서, 엣지 케이스, 알려진 미스 쿼리를 커버하는 실제 사용에서 신중하게 선택된 30–50개의 쿼리/응답 쌍 — 각 중요한 변경(새 수집, 임베더 변경, 청크 크기 변경, 프롬프트 조정) 시 재실행합니다. 검색 재현율(올바른 청크가 top-K에 나타났습니까?), 생성 충실도(응답이 청크와 일치합니까?), 거부율(시스템이 "코퍼스에 없습니다"라고 해야 할 때 말합니까?)을 추적합니다. Trulens와 RAGAS가 이것을 자동화합니다. 30개 쿼리의 수동 점수 매기기도 유효하며 종종 더 정확합니다.',
          },
          {
            q: '10,000개 문서에는 어떤 하드웨어가 필요합니까?',
            a: '현실적인 출발점은 RAM 32 GB, 여유 공간이 넉넉한 SSD, 가능하면 VRAM 8 GB 이상의 GPU 또는 통합 메모리 32 GB의 Apple Silicon Mac입니다. 권장 사항이지 엄격한 최소 요건은 아닙니다. GPU는 주로 첫 색인과 답변 속도에 영향을 줍니다.',
          },
          {
            q: '로컬에서 멀티 사용자 RAG를 서빙할 수 있습니까?',
            a: '가능합니다. Open WebUI를 앞에 두거나 자체 스택을 작은 FastAPI 서비스로 감쌉니다. 사용자가 여럿이면 계정, 각자 자기 문서만 보는 접근 권한, 요청 제한이 필요합니다. 기밀 파일을 넣기 전에 권한을 시험하고 예상 인원으로 부하 테스트를 하십시오.',
          },
          {
            q: '문서를 로컬에 두면 GDPR이나 개인정보 보호법을 준수하는 것입니까?',
            a: '그것만으로는 아닙니다. 모델과 색인을 자체 하드웨어에서 실행하면 문서 내용을 클라우드 AI 업체에 보내지 않아도 되지만, 파일에 개인정보가 있다면 적법한 처리 근거, 접근 통제, 삭제 절차(벡터와 백업 포함), 기록이 여전히 필요합니다. 사용하는 도구의 원격 측정과 온라인 기능을 확인하고 전문가와 상담하십시오. 법률 자문이 아닙니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[Quivr 리뷰](/ko/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr 배경 설명. 현재 [저장소](https://github.com/The-Vibe-Company/quivr)는 들어오는 문서를 검색하고 알림을 보내는 엔진이라고 설명합니다.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI: 2026년 최고의 로컬 RAG](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 확장하기 전에 데스크톱 RAG 플랫폼을 선택하기 위한 기본 컨텍스트.',
          '[2026년 로컬 RAG를 위한 최고의 임베딩 모델](/ko/power-local-llm/best-embedding-models-local-rag-2026) — 임베더 선택은 10,000개 문서를 인덱싱하기 전에 가장 중요한 단일 결정입니다.',
          '[프라이빗 기업 데이터를 위한 로컬 RAG](/ko/power-local-llm/local-rag-for-private-business-data) — 개인 규모 RAG가 기업 규정 준수 요구사항을 만날 때의 자연스러운 확장.',
          '[RAGFlow: 깊이 있는 문서 이해와 인용](/ko/power-local-llm/ragflow-document-understanding-rag-review) — 순수 텍스트가 아닌 스캔 계약서와 표가 주를 이루는 컬렉션이라면, RAGFlow의 레이아웃 인식 분석은 더 무거운 설치를 감수할 가치가 있습니다.',
          '[30분에 PDF에서 로컬 RAG 구축하기 (Ollama + AnythingLLM)](/ko/power-local-llm/local-rag-on-your-pdfs-step-by-step) — 확장 절벽에 도달하기 전의 기본 수준 설정.',
          '[RAG 설명: AI 응답을 실제 데이터에 고정하는 방법 (2026)](/ko/prompt-engineering/rag-explained) — RAG가 무엇인지와 각 검색 구성요소가 중요한 이유에 대한 개념적 기초.',
          '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — 10,000개+ 문서 코퍼스를 위한 하드웨어 크기 조정 참조.',
          '[Power Local LLM 허브](/ko/power-local-llm) — 클러스터 가이드의 전체 라이브러리.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '로컬에서 PDF 1,000개와 채팅하기: 테스트 예제를 넘어선 규모의 RAG',
      description: '로컬 RAG를 PDF 1,000개에서 10,000개 이상으로 확장하는 선택 가이드: 네 가지 구성 비교, 하이브리드 검색, 리랭킹, 메타데이터 필터링, 계층형 검색.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/ko/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: '로컬 RAG',
        },
        {
          '@type': 'Thing',
          name: '하이브리드 검색',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: '재랭킹',
        },
        {
          '@type': 'Thing',
          name: '계층적 검색',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '로컬에서 PDF 1,000개와 채팅하기: 테스트 예제를 넘어선 규모의 RAG',
          item: 'https://www.promptquorum.com/ko/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-pt.webp',
    title: 'Converse com 1000+ PDFs localmente: RAG em escala além dos exemplos de teste',
    seoTitle: 'Converse com 1000 PDFs localmente 2026: RAG em grande escala',
    intro: 'Guia de decisão para coleções pessoais de 1.000 a mais de 10.000 arquivos: bibliotecas de pesquisa, arquivos jurídicos, wikis internas. Compara quatro configurações locais (AnythingLLM, LlamaIndex, Ollama com ChromaDB, Ollama com Qdrant), explica busca híbrida, reranking e filtros por metadados e mostra como estimar o armazenamento e testar a qualidade com seus próprios arquivos.',
    metaDescription: 'RAG local para 1.000 a 10.000+ PDFs: compare AnythingLLM, LlamaIndex, ChromaDB e Qdrant, use busca híbrida e reranking e estime o armazenamento.',
    twitterDescription: 'Converse com milhares de PDFs no seu computador: qual configuração escolher, quando usar busca híbrida e reranker e quanto espaço os vetores ocupam.',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: 'Usuários avançados, pesquisadores, advogados e desenvolvedores com 1.000 a mais de 10.000 arquivos cujas configurações padrão de RAG já não trazem os trechos certos.',
    readTime: '14 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'RAG local em escala',
    targetKeywords: [
      'conversar com 1000 pdfs localmente',
      'escalonamento rag local',
      'rag para milhares de documentos',
      'recuperação hierárquica local',
      'busca híbrida bm25 vetor local',
      'rag local 10000 documentos',
    ],
    leadAnswerBlock: '**Para conversar com mais de 1.000 PDFs localmente, melhore a busca antes de comprar hardware: (1) busca híbrida (palavras-chave BM25 mais vetores), (2) um reranker sobre os melhores candidatos, (3) filtros por metadados e, em coleções muito grandes, (4) um índice de resumos acima do índice de trechos. Como regra prática: AnythingLLM até cerca de 1.000 documentos, LlamaIndex de 1.000 a 5.000, seu próprio script com Ollama + ChromaDB de 5.000 a 10.000 e Ollama + Qdrant acima disso.**',
    quickAnswerTop: {
      pt: {
        question: 'Como montar um RAG local para 1.000 a mais de 10.000 PDFs?',
        answer: 'Escolha pelo tamanho da coleção. Estas faixas são uma regra prática nossa, não resultados de testes: AnythingLLM (até cerca de 1.000 documentos), LlamaIndex com índice de resumos (1.000 a 5.000), Ollama + ChromaDB com busca por palavras-chave própria e reranker (5.000 a 10.000), Ollama + Qdrant com consultas híbridas e filtros (acima de 10.000). Em grande escala, o problema comum é a qualidade da recuperação: mais documentos significam mais trechos parecidos com a sua pergunta.',
        bullets: [
          'Escolha a configuração mais simples que aguente o seu volume',
          'Vetores brutos são pequenos: 100.000 trechos de 768 dimensões ocupam cerca de 300 MB sem o índice',
          'O tempo de indexação depende do hardware e dos PDFs: cronometre 100 arquivos e extrapole',
          'Use busca híbrida quando referências exatas não forem encontradas',
          'Um reranker ajuda quando o documento certo é achado, mas o trecho citado é o errado',
          'PDFs digitalizados precisam de OCR antes de tudo',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'Principais destaques',
        anchor: '#key-takeaways',
      },
      {
        label: 'Por que o RAG padrão falha com mais de 1.000 documentos',
        anchor: '#why-defaults-break',
      },
      {
        label: 'Árvore de decisão de arquitetura',
        anchor: '#decision-tree',
      },
      {
        label: 'Tabela comparativa de arquiteturas',
        anchor: '#architecture-comparison',
      },
      {
        label: 'Opção 1: AnythingLLM ajustado (100–1k docs)',
        anchor: '#option-anythingllm',
      },
      {
        label: 'Opção 2: LlamaIndex local (1k–5k docs)',
        anchor: '#option-llamaindex',
      },
      {
        label: 'Opção 3: Ollama + ChromaDB personalizado (5k–10k docs)',
        anchor: '#option-chromadb',
      },
      {
        label: 'Opção 4: Ollama + Qdrant produção (10k+ docs)',
        anchor: '#option-qdrant',
      },
      {
        label: 'Busca híbrida: BM25 + Vetor',
        anchor: '#hybrid-search',
      },
      {
        label: 'Reranking: a etapa de refinamento Top-N',
        anchor: '#reranking',
      },
      {
        label: 'Filtragem de metadados para coleções grandes',
        anchor: '#metadata-filtering',
      },
      {
        label: 'Padrões de recuperação hierárquica',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: 'Como avaliar sua própria coleção',
        anchor: '#benchmarks',
      },
      {
        label: 'Dimensionamento de armazenamento e requisitos de hardware',
        anchor: '#storage-hardware',
      },
      {
        label: 'Indexação incremental e deduplicação',
        anchor: '#incremental-indexing',
      },
      {
        label: 'Monitoramento da qualidade RAG em escala',
        anchor: '#monitoring',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Leituras relacionadas',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O principal problema em grande escala é achar o trecho certo:** mais documentos significam mais resultados parecidos.',
          '**Escolha pelo tamanho (regra prática):** AnythingLLM até cerca de 1.000 documentos; LlamaIndex de 1.000 a 5.000; Ollama + ChromaDB de 5.000 a 10.000; Ollama + Qdrant acima de 10.000.',
          '**Três melhorias, nesta ordem:** busca híbrida (BM25 + vetores), reranker, filtros por metadados.',
          '**Vetores ocupam pouco:** 100.000 trechos com embeddings de 768 dimensões dão cerca de 300 MB, fora texto, índices e backups.',
          '**Meça a indexação você mesmo:** ela varia muito com GPU, CPU, layout do PDF e OCR. Comece com 100 arquivos.',
          '**Trocar o modelo de embedding exige reindexar tudo.** Teste em uma amostra antes de indexar 10.000 documentos.',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: 'Por que o RAG padrão falha com mais de 1.000 documentos',
        content: '**Uma configuração que funciona com 20 PDFs pode dar respostas fracas com 5.000 sem que nada esteja quebrado.** O índice passa a ter muitos trechos parecidos, e as configurações padrão entregam só alguns ao modelo.',
        items: [
          '**Textos parecidos competem:** milhares de contratos ou artigos semelhantes disputam as mesmas posições.',
          '**Só vetores podem errar termos exatos:** embeddings distinguem mal "Section 230(c)(1)" de "Section 9". O BM25 compara literalmente.',
          '**Poucos trechos de contexto:** o AnythingLLM, por exemplo, envia 4 por padrão. Se o melhor está em 12º, o modelo nunca o vê.',
          '**Sem filtros:** uma pergunta sobre um autor ou ano ainda varre tudo.',
          '**Ideias cortadas:** trechos muito pequenos ou sem sobreposição separam cláusulas e argumentos.',
          '**Embeddings misturados:** vetores de modelos diferentes não são comparáveis. Use um modelo por índice.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não existe um número fixo de trechos a partir do qual a busca falha. Depende de quão parecidos são os documentos, de como você pergunta e das configurações. Teste com suas perguntas (veja a seção de monitoramento).',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'Árvore de decisão de arquitetura: escolha primeiro pelo tamanho do corpus',
        content: '**Escolha a configuração mais simples que aguente o seu volume.** Adicionar reranker ou filtros depois é viável; trocar de banco vetorial exige reindexar.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O jeito mais simples de conversar com até cerca de 1.000 PDFs localmente é o AnythingLLM Desktop com um modelo local via Ollama: sem código, arrastando arquivos e com reranking opcional.',
          },
          {
            type: 'plain-terms',
            text: 'Pense em quatro tamanhos. Um app de desktop para algumas centenas ou mil arquivos. Um script curto em Python com LlamaIndex para alguns milhares. Acima disso, seu próprio script com banco vetorial e busca por palavras-chave. Passando de dez mil, um servidor de banco dedicado (Qdrant).',
          },
        ],
        items: [
          '**Até cerca de 1.000 documentos:** AnythingLLM Desktop, sem código. Veja [o guia passo a passo](/pt/power-local-llm/local-rag-on-your-pdfs-step-by-step).',
          '**1.000 a 5.000:** LlamaIndex com DocumentSummaryIndex e VectorStoreIndex, Ollama para o modelo e os embeddings.',
          '**5.000 a 10.000:** sua própria stack em Python com Ollama, ChromaDB, um índice BM25 (por exemplo [Tantivy](https://github.com/quickwit-oss/tantivy)) e o reranker BGE-reranker-v2-m3.',
          '**Mais de 10.000:** Ollama + [Qdrant](https://qdrant.tech/documentation/) com vetores densos e esparsos, filtros e reranker.',
          '**Vários usuários:** coloque o Open WebUI ou um pequeno serviço FastAPI na frente, com contas, permissões e limite de requisições.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se a coleção cresce rápido, comece um nível acima para não precisar migrar depois.',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: 'Tabela comparativa de arquiteturas',
        content: '**As quatro configurações diferem principalmente em quanto você precisa construir.** As faixas de documentos são regras práticas editoriais; os recursos vêm do código e da documentação de cada projeto. Os cinco projetos citados (AnythingLLM, LlamaIndex, ChromaDB, Qdrant, Ollama) tiveram atividade no repositório nos três meses anteriores à última atualização desta página.',
        columns: [
          'Configuração',
          'Esforço',
          'Busca híbrida',
          'Reranking',
          'Indicado para',
        ],
        rows: [
          {
            'Configuração': 'AnythingLLM',
            'Esforço': 'Sem código',
            'Busca híbrida': 'Não achamos opção nativa',
            Reranking: 'Opção nativa (LanceDB)',
            'Indicado para': 'Até ~1.000 docs',
          },
          {
            'Configuração': 'LlamaIndex',
            'Esforço': 'Script curto em Python',
            'Busca híbrida': 'Via complementos',
            Reranking: 'Via complementos',
            'Indicado para': '1.000-5.000',
          },
          {
            'Configuração': 'Ollama + ChromaDB',
            'Esforço': 'Stack própria em Python',
            'Busca híbrida': 'Adicionar BM25',
            Reranking: 'Adicionar',
            'Indicado para': '5.000-10.000',
          },
          {
            'Configuração': 'Ollama + Qdrant',
            'Esforço': 'Python + Docker',
            'Busca híbrida': 'Nativa (esparsa + densa)',
            Reranking: 'Adicionar',
            'Indicado para': '10.000+',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: 'Opção 1: AnythingLLM ajustado (100–1.000 docs)',
        content: '**A opção mais fácil: um app de desktop que lê PDF, DOCX e Markdown, guarda vetores no LanceDB e funciona com o Ollama.** A versão mais recente na nossa verificação era a [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases) (11 de dezembro de 2026).',
        items: [
          '**Modelo:** por exemplo Qwen3 8B via Ollama (`ollama pull qwen3:8b`, cerca de 5 GB). Com muito mais memória, `qwen3:30b` (cerca de 19 GB) é uma opção.',
          '**Embeddings:** o padrão é o all-MiniLM-L6-v2, um modelo pequeno. Teste o `nomic-embed-text` via Ollama e compare com suas perguntas.',
          '**Reranking:** nas configurações de banco vetorial do workspace, escolha a busca otimizada para precisão (com reranking). É mais lenta e funciona com o LanceDB padrão.',
          '**Divisão em trechos:** nas configurações do divisor de texto. O tamanho é contado em caracteres e a sobreposição padrão é pequena (20). Teste algo como 200 antes de indexar tudo.',
          '**Trechos de contexto:** aumente de 4 para 6-8 se faltarem informações.',
          '**Workspaces separados** (artigos, contratos, notas) evitam resultados fora do assunto.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Não encontramos busca híbrida BM25 nativa no AnythingLLM. Se buscas por referências exatas continuarem falhando com reranking ligado, vale migrar para uma stack com busca híbrida.',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: 'Opção 2: LlamaIndex local (1.000–5.000 docs)',
        content: '**O LlamaIndex permite criar em um script curto de Python a recuperação por resumos e o roteamento de consultas, com o Ollama rodando os modelos na sua máquina.**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**Instalação:** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama`, depois `ollama pull qwen3:8b` e `ollama pull nomic-embed-text`.',
          '**Índice de resumos:** o DocumentSummaryIndex gera um resumo por documento na indexação, para escolher primeiro documentos e depois trechos. Usa o modelo em cada documento e demora em coleções grandes.',
          '**Roteamento:** o RouterQueryEngine pode enviar perguntas gerais aos resumos e perguntas específicas aos trechos.',
          '**Janela de sentenças:** retorna a frase encontrada com as vizinhas, útil em textos jurídicos e acadêmicos.',
          '**Persistência:** `index.storage_context.persist(persist_dir=...)` salva o índice para não recriá-lo.',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: 'Opção 3: Ollama + ChromaDB personalizado (5.000–10.000 docs)',
        content: '**Com uma stack própria você controla cada etapa: ChromaDB para vetores e metadados, um índice de palavras-chave separado e um reranker.**',
        items: [
          '**Peças:** Ollama, ChromaDB, um índice BM25 como o Tantivy e o [BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) (Apache 2.0, pesos de cerca de 2.3 GB).',
          '**Busca híbrida:** a documentação do Chroma descreve a API de busca híbrida como recurso do Chroma Cloud. Localmente, rode o BM25 à parte e una as duas listas.',
          '**Metadados:** salve `source_filename`, `page_number`, `document_type`, `author` e `year` e filtre com `where={"document_type": "contract"}`.',
          '**Lotes:** gere embeddings e insira em lotes. Uma GPU acelera bastante embeddings e reranking.',
          '**Backup:** o Chroma local grava em uma pasta. Pare o processo e copie.',
          '**Tutoriais antigos** costumam usar o Whoosh. O [repositório original](https://github.com/mchaput/whoosh) não é atualizado desde 3 de janeiro de 2024, por isso sugerimos uma biblioteca mantida.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Faça do reranker uma etapa que possa ser desligada e compare as respostas com e sem ele nas suas perguntas de teste: assim você vê se a espera extra compensa.',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: 'Opção 4: Ollama + Qdrant (10.000+ docs)',
        content: '**O Qdrant é um servidor de banco vetorial que trata vetores densos, esparsos (tipo palavra-chave) e filtros em uma única consulta.** Ele roda em Docker na sua máquina: `docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`.',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**Consultas híbridas:** um vetor denso e um esparso por trecho, unidos com Reciprocal Rank Fusion.',
          '**Pontuação tipo BM25:** ative o modificador IDF no vetor esparso e gere esses vetores com um codificador BM25, por exemplo via FastEmbed.',
          '**Índices de payload:** crie para os campos filtrados (`author`, `year`, `document_type`).',
          '**Dois níveis:** uma segunda coleção com um vetor de resumo por documento seleciona primeiro os documentos.',
          '**Segurança:** uma instância nova não tem autenticação. Restrinja a porta ao localhost ou defina uma chave de API.',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: 'Busca híbrida: BM25 + Vetor supera cada um separadamente',
        content: '**A busca híbrida combina busca por palavras-chave e busca vetorial.** A primeira acha termos exatos; a segunda, a mesma ideia com outras palavras.',
        items: [
          '**Onde vetores falham:** referências raras como "RFC 9110 section 7.4" ou um número de contrato.',
          '**Onde o BM25 falha:** paráfrases. "Como cancelamos?" não compartilha palavras com "Procedimentos de rescisão".',
          '**Reciprocal Rank Fusion (RRF):** cada trecho recebe `1/(k+rank_dense) + 1/(k+rank_bm25)`, em geral com k = 60, e se ordena.',
          '**Receita inicial:** cerca de 25 resultados de cada método, unir, reordenar e enviar os 6-8 melhores ao modelo.',
          '**Custo:** um segundo índice para manter, a menos que o banco guarde os dois.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Qdrant, Weaviate e LanceDB documentam busca híbrida nativa. Com ChromaDB local, você precisa adicionar a parte de palavras-chave.',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: 'Reranking: a etapa de refinamento Top-N',
        content: '**Um reranker lê a pergunta junto com cada trecho candidato e reordena a lista.** Ajuda principalmente quando o documento certo é achado, mas o trecho errado fica no topo.',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3):** multilíngue, Apache 2.0, cerca de 2.3 GB de pesos.',
          '**Por que pode ordenar melhor:** embeddings codificam pergunta e trecho separadamente; um cross-encoder avalia o par.',
          '**Posição:** depois da busca e antes do modelo. Reordene 25-50 candidatos e fique com 6-8.',
          '**Alternativas:** o [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2) também roda localmente. Serviços hospedados como o Cohere Rerank enviam seu texto ao fornecedor.',
          '**Latência:** acrescenta tempo a cada pergunta, muito mais na CPU que na GPU. Meça no seu computador.',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: 'Filtragem de metadados: pré-reduza o espaço de busca',
        content: '**Filtros por metadados reduzem a busca antes de comparar trechos.** Se você sabe o ano, autor ou tipo, não precisa procurar no resto.',
        items: [
          '**Salve na indexação:** `source_filename`, `page_number`, `document_type`, `author`, `year`, `language` e campos próprios como `case_number` ou `project_id`.',
          '**Exemplo:** "O que a ata do conselho do 3º trimestre de 2024 dizia sobre preços?" Filtre por `document_type`, `year` e `quarter` e então busque.',
          '**Suporte:** Qdrant, Weaviate, ChromaDB e LanceDB oferecem busca filtrada.',
          '**Extração automática:** um modelo local pode extrair datas, partes ou números de processo. Confira uma amostra.',
          '**Atenção:** um metadado errado esconde a resposta certa; permita buscar sem filtros.',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: 'Recuperação hierárquica: resumo primeiro, chunks depois',
        content: '**A recuperação hierárquica mantém um índice de resumos e outro de trechos.** Primeiro acha os documentos prováveis, depois os trechos.',
        items: [
          '**Resumos:** um modelo local escreve um resumo curto por documento. Costuma ser a parte mais lenta.',
          '**Duas etapas:** buscar nos resumos, pegar alguns documentos e buscar nos trechos deles.',
          '**Ajuda mais** em perguntas que cruzam documentos, como "compare como estes artigos tratam X".',
          '**Contrapartida:** mais tempo de indexação e uma etapa a mais; se o resumo omitir um tema, o detalhe pode se perder.',
          '**No LlamaIndex:** DocumentSummaryIndex com RouterQueryEngine.',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Como avaliar sua própria coleção',
        content: '**Não publicamos números de velocidade ou precisão para essas configurações, porque dependem muito dos seus PDFs e do seu hardware.** Você consegue os seus em uma tarde. A tabela mostra o que dá para calcular antes: o tamanho bruto dos vetores.',
        items: [
          '**Suposições:** cerca de 10 trechos por documento, 768 dimensões, 4 bytes por valor (3.072 bytes por vetor). Índices, texto e metadados vêm além disso.',
          '**Indexação:** cronometre 100 arquivos típicos e extrapole.',
          '**Tempo de resposta:** faça 30 perguntas reais e anote a resposta típica e a mais lenta, separando busca e geração.',
          '**Qualidade:** verifique em cada pergunta se o trecho certo aparece entre os recuperados.',
          '**Mude uma coisa por vez:** reranker, tamanho do trecho, modelo de embedding.',
        ],
        columns: [
          'Documentos',
          'Trechos (suposição)',
          'Vetores brutos',
        ],
        rows: [
          {
            Documentos: '100',
            'Trechos (suposição)': '1.000',
            'Vetores brutos': 'cerca de 3 MB',
          },
          {
            Documentos: '1.000',
            'Trechos (suposição)': '10.000',
            'Vetores brutos': 'cerca de 31 MB',
          },
          {
            Documentos: '10.000',
            'Trechos (suposição)': '100.000',
            'Vetores brutos': 'cerca de 307 MB',
          },
          {
            Documentos: '50.000',
            'Trechos (suposição)': '500.000',
            'Vetores brutos': 'cerca de 1.5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: 'Dimensionamento de armazenamento e requisitos de hardware',
        content: '**Vetores raramente enchem o disco ou a memória; o modelo de linguagem e os PDFs originais costumam ser maiores.**',
        items: [
          '**Estimativa:** trechos × dimensões × 4 bytes para os vetores brutos. O [guia de capacidade do Qdrant](https://qdrant.tech/documentation/capacity-planning/) soma o índice de busca, o controle de IDs e cerca de 20% de folga.',
          '**Modelo:** o Qwen3 8B é um download de cerca de 5 GB no Ollama e usa mais conforme o contexto.',
          '**RAM:** 16 GB são um começo viável para alguns milhares de documentos com um modelo 8B; 32 GB dão mais folga.',
          '**GPU ou Apple Silicon:** acelera a indexação inicial e as respostas. Só CPU funciona, mas devagar.',
          '**Disco:** SSD fortemente recomendado, com espaço para originais, texto, índices e um backup.',
          '**Digitalizações:** o OCR pode demorar mais que os embeddings. Faça uma vez e guarde o texto.',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: 'Indexação incremental e deduplicação',
        content: '**Adicionar 100 novos PDFs a um índice de 10.000 documentos não deve exigir reindexar todos os 10.000.** Todas as arquiteturas deste guia suportam adições incrementais; o problema mais difícil é detectar e deduplicar documentos quase duplicados, que contam chunks em dobro silenciosamente e confundem a recuperação.',
        items: [
          '**Dedup exato baseado em hash no ingest:** SHA-256 dos bytes brutos do arquivo. Pule arquivos cujo hash já está no índice. Barato, captura arquivos idênticos mas perde quase-duplicados (diferentes passagens OCR do mesmo escaneamento, conversões de formato).',
          '**Dedup por hash de conteúdo:** SHA-256 do texto simples extraído após remover espaços em branco. Captura o mesmo documento em diferentes formatos de arquivo.',
          '**MinHash para quase-duplicados:** para corpus jurídicos e acadêmicos onde múltiplos rascunhos do mesmo documento se acumulam, calcule uma assinatura MinHash (~128 bytes por documento) e pule arquivos dentro de um limiar de similaridade Jaccard de uma entrada existente.',
          '**Os IDs de documento são permanentes:** nunca reutilize um ID de documento após excluí-lo. Os vector stores frequentemente retêm vetores órfãos brevemente; reutilizar IDs causa confusão silenciosa. Use UUIDs ou IDs baseados em hash.',
          '**Re-embedding ao trocar o embedder:** todas as arquiteturas forçam uma reindexação completa quando você troca o modelo de embedding. Planeje uma escolha de embedder à qual você se comprometa por pelo menos um ano antes de indexar 10.000 documentos.',
          '**Exclusões:** ChromaDB e Qdrant suportam a exclusão de pontos por ID. LanceDB requer uma etapa de compactação para recuperar espaço em disco — planeje isso semanalmente se você excluir mais de ~5% do corpus por mês.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'A falha silenciosa mais comum em sistemas RAG pessoais de longa duração é o ingest duplicado: o mesmo artigo adicionado em dois formatos diferentes, ou a mesma página wiki exportada duas vezes. Os sintomas incluem "o modelo continua citando o mesmo chunk três vezes" e "as consultas de síntese ficam estranhamente repetitivas". Adicione dedup por hash de conteúdo antes de ultrapassar 1.000 documentos.',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: 'Monitoramento da qualidade RAG em escala',
        content: '**Um sistema RAG de 10.000 documentos se degrada silenciosamente ao longo do tempo à medida que você adiciona documentos, troca modelos e descobre casos extremos. A solução é um pequeno conjunto de avaliação — 30–50 pares consulta/resposta cuidadosamente selecionados — que é re-executado a cada mudança significativa.** Cinco minutos de avaliação previnem semanas de busca confusa.',
        items: [
          '**Construa um conjunto dourado pequeno:** 30–50 consultas para as quais você conhece a resposta correta, extraídas de uso real. Inclua recuperação de fatos (5–10), síntese (5–10), entre documentos (5–10), casos extremos (5–10) e consultas de miss conhecido (5–10) onde a resposta não está no corpus.',
          '**Rastreie três métricas por consulta:** recall de recuperação (o chunk correto apareceu no top-K?), fidelidade de geração (a resposta corresponde ao chunk?) e taxa de rejeição (o sistema diz corretamente "não está no corpus" para consultas de miss conhecido?).',
          '**Re-execute a cada mudança significativa:** novos lotes de ingest, trocas de embedder, mudanças de tamanho de chunk, ajustes de prompt. Compare os resultados com a execução anterior; marque qualquer consulta cujo recall de recuperação ou resposta mudou.',
          '**Trulens ou RAGAS** para frameworks de avaliação automatizada. Ambos rodam localmente e se integram com LlamaIndex. A pontuação manual de 30–50 consultas também é válida e frequentemente mais precisa.',
          '**Latência:** acompanhe os tempos de resposta típicos e os mais lentos. Se subirem muito, verifique a memória livre, as configurações do índice e se o reranker está recebendo mais candidatos que antes.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Em quantos documentos as configurações padrão de RAG falham?',
            a: 'Não há um número fixo. Os problemas surgem quando muitos trechos se parecem com a pergunta e poucos chegam ao modelo: pode ocorrer com algumas centenas de contratos quase iguais ou só depois de milhares de artigos variados. Mantenha perguntas de teste e experimente mais trechos de contexto, reranking, busca híbrida e filtros.',
          },
          {
            q: 'Devo usar busca híbrida (BM25 + vetor)?',
            a: 'Geralmente sim, se as perguntas têm termos exatos como nomes, artigos de lei ou códigos de produto. Vetores lidam com paráfrases, o BM25 com correspondências literais, e a Reciprocal Rank Fusion une as listas. Qdrant, Weaviate e LanceDB documentam busca híbrida nativa; com ChromaDB local você adiciona o índice de palavras-chave.',
          },
          {
            q: 'Quanto armazenamento precisam 1.000 PDFs após gerar os embeddings?',
            a: 'Supondo cerca de 10.000 trechos para 1.000 documentos e embeddings de 768 dimensões, os vetores brutos ocupam cerca de 31 MB. Some índices, texto, metadados e o índice de palavras-chave; os PDFs originais costumam ser muito maiores. Calcule: trechos × dimensões × 4 bytes.',
          },
          {
            q: 'O reranking ajuda em escala?',
            a: 'Muitas vezes sim, principalmente quando o documento certo é achado, mas o trecho citado é o errado. Um reranker como o BGE-reranker-v2-m3 reordena os 25-50 melhores candidatos. Ele adiciona tempo, então compare respostas e tempos com e sem.',
          },
          {
            q: 'Como gerencio documentos duplicados ou quase-duplicados?',
            a: 'Dedup em três camadas: SHA-256 dos bytes brutos do arquivo (captura arquivos idênticos), SHA-256 do texto simples extraído após normalizar espaços em branco (captura diferentes formatos de arquivo do mesmo conteúdo) e assinaturas MinHash com um limiar Jaccard de ~0,85 (captura quase-duplicados como múltiplos rascunhos ou variantes OCR). Execute os três no ingest antes do embedding. O sintoma mais comum de dedup omitido é "as consultas de síntese ficam estranhamente repetitivas" — o mesmo chunk está armazenado três vezes sob três IDs, então o LLM o vê três vezes no contexto.',
          },
          {
            q: 'Posso adicionar documentos de forma incremental sem reindexar tudo?',
            a: 'Sim, todas as arquiteturas deste guia suportam adições incrementais. ChromaDB e Qdrant aceitam novos chunks via chamadas de inserção simples; LanceDB agrega aos seus arquivos append-only; LlamaIndex envolve qualquer um deles. A exceção é trocar o modelo de embedding — isso força uma reindexação completa porque misturar embeddings de duas versões de modelo em um índice degrada silenciosamente a recuperação. Escolha seu embedder antes de ultrapassar 5.000 documentos e comprometa-se com ele por pelo menos um ano.',
          },
          {
            q: 'Devo usar filtragem de metadados para coleções grandes?',
            a: 'Sim, se você tiver metadados confiáveis. Filtrar por autor, ano ou tipo elimina material irrelevante antes da busca. Adicione os campos na indexação, pois fazer depois geralmente exige reprocessar os arquivos.',
          },
          {
            q: 'Como monitoro a qualidade RAG em escala?',
            a: 'Construa um conjunto dourado pequeno — 30–50 pares consulta/resposta cuidadosamente selecionados que cobrem recuperação de fatos, síntese, entre documentos, casos extremos e consultas de miss conhecido — e re-execute-o a cada mudança significativa (novo ingest, troca de embedder, mudança de tamanho de chunk, ajuste de prompt). Rastreie o recall de recuperação (o chunk correto apareceu no top-K?), a fidelidade de geração (a resposta corresponde ao chunk?) e a taxa de rejeição (o sistema diz "não está no corpus" quando deveria?). Trulens e RAGAS automatizam isso; a pontuação manual de 30 consultas também é válida e frequentemente mais precisa.',
          },
          {
            q: 'Qual hardware preciso para 10.000 documentos?',
            a: 'Como ponto de partida: 32 GB de RAM, um SSD com bastante espaço livre e, de preferência, uma GPU com 8 GB de VRAM ou mais, ou um Mac Apple Silicon com 32 GB de memória unificada. É uma recomendação, não um mínimo rígido. A GPU pesa mais na indexação inicial e na velocidade das respostas.',
          },
          {
            q: 'Posso servir RAG multiusuário localmente?',
            a: 'Sim. Coloque o Open WebUI na frente ou envolva sua stack em um pequeno serviço FastAPI. Com vários usuários, você precisa de contas, permissões para cada um ver só seus documentos e limite de requisições. Teste as permissões antes de adicionar arquivos confidenciais e faça um teste de carga.',
          },
          {
            q: 'Manter os documentos localmente já atende à LGPD?',
            a: 'Não por si só. Rodar o modelo e o índice no seu hardware evita enviar o texto a um provedor de IA na nuvem, mas, se os arquivos têm dados pessoais, ainda são necessários base legal, controle de acesso, processo de exclusão (inclusive vetores e backups) e documentação. Verifique a telemetria e os recursos online das ferramentas e consulte um especialista em proteção de dados. Isto não é aconselhamento jurídico.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do Quivr](/pt/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — contexto sobre o Quivr; o [repositório](https://github.com/The-Vibe-Company/quivr) hoje descreve um mecanismo de busca e alertas sobre documentos recebidos.',
          '[AnythingLLM vs PrivateGPT vs Open WebUI: O melhor RAG local em 2026](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — contexto base para escolher a plataforma RAG de desktop antes de escalar.',
          '[Os melhores modelos de embedding para RAG local em 2026](/pt/power-local-llm/best-embedding-models-local-rag-2026) — a escolha do embedder é a decisão individual mais importante antes de indexar 10.000 documentos.',
          '[RAG local para dados empresariais privados](/pt/power-local-llm/local-rag-for-private-business-data) — escalonamento natural quando o RAG em escala pessoal encontra requisitos de conformidade empresarial.',
          '[RAGFlow: compreensão profunda de documentos e citações](/pt/power-local-llm/ragflow-document-understanding-rag-review) — para coleções dominadas por contratos escaneados e tabelas em vez de texto simples, a análise sensível ao layout do RAGFlow compensa a instalação mais pesada.',
          '[Construa RAG local nos seus PDFs em 30 minutos (Ollama + AnythingLLM)](/pt/power-local-llm/local-rag-on-your-pdfs-step-by-step) — a configuração de nível básico antes de atingir o penhasco de escalonamento.',
          '[RAG explicado: Como ancorar as respostas da IA em dados reais (2026)](/pt/prompt-engineering/rag-explained) — autoridade conceitual sobre o que é RAG e por que cada componente de recuperação importa.',
          '[Guia de hardware para LLM local](/pt/local-llms/local-llm-hardware-guide) — referência de dimensionamento de hardware para corpus de 10.000+ documentos.',
          '[Hub Power Local LLM](/pt/power-local-llm) — biblioteca completa de guias do cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Converse com 1000+ PDFs localmente: RAG em escala além dos exemplos de teste',
      description: 'Guia para escalar um RAG local de 1.000 a mais de 10.000 PDFs: quatro configurações comparadas, busca híbrida, reranking, filtros por metadados e recuperação hierárquica.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/pt/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'RAG local',
        },
        {
          '@type': 'Thing',
          name: 'Busca híbrida',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'Reranking',
        },
        {
          '@type': 'Thing',
          name: 'Recuperação hierárquica',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Início',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Converse com 1000+ PDFs localmente: RAG em escala além dos exemplos de teste',
          item: 'https://www.promptquorum.com/pt/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/chat-with-1000-pdfs-locally-overview-hero-ar.webp',
    title: 'محادثة مع ⁨1000⁩+ ملف ⁨PDF⁩ محلياً: ⁨RAG⁩ على نطاق واسع يتجاوز نماذج الاختبار',
    seoTitle: 'محادثة مع ⁨1000⁩ ملف ⁨PDF⁩ محلياً: ⁨RAG⁩ على نطاق واسع',
    intro: 'دليل اختيار لمجموعات المستندات الشخصية التي تضم من 1,000 إلى أكثر من 10,000 ملف: مكتبات بحثية وأرشيفات قانونية ومواقع ويكي داخلية. يقارن أربعة إعدادات محلية (AnythingLLM وLlamaIndex وOllama مع ChromaDB وOllama مع Qdrant)، ويشرح البحث الهجين وإعادة الترتيب والتصفية بالبيانات الوصفية، ويبيّن كيف تقدّر مساحة التخزين وتختبر جودة النتائج على ملفاتك.',
    metaDescription: 'RAG محلي لأكثر من 1,000 ملف PDF: مقارنة AnythingLLM وLlamaIndex وChromaDB وQdrant مع البحث الهجين وإعادة الترتيب وتقدير التخزين.',
    twitterDescription: 'حادِث آلاف ملفات PDF على جهازك: أي إعداد تختار، ومتى تضيف البحث الهجين ومعيد الترتيب، وكم تحتاج المتجهات من مساحة.',
    current_models_mentioned: [
      'Qwen3 8B',
      'Qwen3-30B-A3B',
      'nomic-embed-text-v1.5',
      'BGE-M3',
      'BGE-reranker-v2-m3',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      '32 GB system RAM',
      '8 GB VRAM GPU',
    ],
    audience: 'المستخدمون المتقدمون والباحثون والمحامون والمطورون الذين لديهم من 1,000 إلى أكثر من 10,000 ملف ولم تعد إعدادات RAG الافتراضية تعيد المقاطع الصحيحة.',
    readTime: '14 دقيقة قراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'RAG محلي على نطاق واسع',
    targetKeywords: [
      'محادثة مع 1000 ملف pdf محلياً',
      'توسيع rag محلي',
      'rag لآلاف المستندات',
      'استرجاع هرمي محلي',
      'بحث هجين bm25 vector محلي',
      'rag محلي 10000 مستند',
    ],
    leadAnswerBlock: '**للتعامل محلياً مع أكثر من 1,000 ملف PDF، حسّن البحث قبل شراء العتاد: (1) البحث الهجين (كلمات مفتاحية BM25 مع المتجهات)، (2) معيد ترتيب لأفضل المرشحين، (3) مرشحات البيانات الوصفية، وللمجموعات الضخمة جداً (4) فهرس ملخصات فوق فهرس المقاطع. كقاعدة تقريبية: AnythingLLM حتى نحو 1,000 مستند، وLlamaIndex من 1,000 إلى 5,000، وسكربتك الخاص بـ Ollama + ChromaDB من 5,000 إلى 10,000، ثم Ollama + Qdrant لما فوق ذلك.**',
    quickAnswerTop: {
      ar: {
        question: 'كيف أبني نظام RAG محلياً يتعامل مع 1,000 إلى أكثر من 10,000 ملف PDF؟',
        answer: 'اختر حسب حجم المجموعة. هذه الفئات قاعدة تقريبية من جانبنا وليست نتائج قياس: AnythingLLM (حتى نحو 1,000 مستند)، وLlamaIndex مع فهرس ملخصات (1,000 إلى 5,000)، وOllama + ChromaDB مع بحث بالكلمات المفتاحية ومعيد ترتيب تضيفهما بنفسك (5,000 إلى 10,000)، وOllama + Qdrant مع استعلامات هجينة ومرشحات (أكثر من 10,000). المشكلة المعتادة مع الحجم الكبير هي جودة الاسترجاع: كلما زادت المستندات زادت المقاطع المشابهة لسؤالك.',
        bullets: [
          'اختر أبسط إعداد يستوعب عدد مستنداتك',
          'المتجهات الخام صغيرة: 100,000 مقطع بأبعاد 768 تشغل نحو 300 MB دون الفهرس',
          'زمن الفهرسة يعتمد على العتاد والملفات: قِس 100 ملف ثم قدّر الباقي',
          'أضف البحث الهجين إذا لم تُعثر على المصطلحات الدقيقة مثل أرقام القضايا',
          'يفيد معيد الترتيب عندما يُعثر على المستند الصحيح ويُقتبس المقطع الخطأ',
          'ملفات PDF الممسوحة ضوئياً تحتاج إلى OCR أولاً',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'لماذا تفشل إعدادات RAG الافتراضية مع أكثر من 1,000 مستند',
        anchor: '#why-defaults-break',
      },
      {
        label: 'شجرة قرار المعمارية',
        anchor: '#decision-tree',
      },
      {
        label: 'جدول مقارنة المعماريات',
        anchor: '#architecture-comparison',
      },
      {
        label: 'الخيار 1: AnythingLLM محسَّن (100–1,000 مستند)',
        anchor: '#option-anythingllm',
      },
      {
        label: 'الخيار 2: LlamaIndex محلي (1,000–5,000 مستند)',
        anchor: '#option-llamaindex',
      },
      {
        label: 'الخيار 3: Ollama + ChromaDB مخصص (5,000–10,000 مستند)',
        anchor: '#option-chromadb',
      },
      {
        label: 'الخيار 4: Ollama + Qdrant للإنتاج (10,000+ مستند)',
        anchor: '#option-qdrant',
      },
      {
        label: 'البحث الهجين: BM25 + متجه',
        anchor: '#hybrid-search',
      },
      {
        label: 'إعادة الترتيب: خطوة تنقية أفضل N',
        anchor: '#reranking',
      },
      {
        label: 'تصفية بيانات الوصف للمجموعات الكبيرة',
        anchor: '#metadata-filtering',
      },
      {
        label: 'أنماط الاسترجاع الهرمي',
        anchor: '#hierarchical-retrieval',
      },
      {
        label: 'كيف تختبر مجموعتك الخاصة',
        anchor: '#benchmarks',
      },
      {
        label: 'حجم التخزين ومتطلبات الأجهزة',
        anchor: '#storage-hardware',
      },
      {
        label: 'الفهرسة التدريجية وإزالة التكرار',
        anchor: '#incremental-indexing',
      },
      {
        label: 'مراقبة جودة RAG على نطاق واسع',
        anchor: '#monitoring',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**المشكلة الأساسية مع الحجم الكبير هي إيجاد المقطع الصحيح:** المزيد من المستندات يعني المزيد من النتائج المتشابهة.',
          '**اختر حسب الحجم (قاعدة تقريبية):** AnythingLLM حتى نحو 1,000 مستند؛ LlamaIndex من 1,000 إلى 5,000؛ Ollama + ChromaDB من 5,000 إلى 10,000؛ Ollama + Qdrant فوق 10,000.',
          '**ثلاثة تحسينات بالترتيب:** البحث الهجين (BM25 + المتجهات)، ثم معيد الترتيب، ثم تصفية البيانات الوصفية.',
          '**المتجهات لا تشغل كثيراً:** 100,000 مقطع بأبعاد 768 نحو 300 MB، عدا النص والفهارس والنسخ الاحتياطية.',
          '**قِس زمن الفهرسة بنفسك:** يختلف كثيراً حسب GPU وCPU وتخطيط الملف وOCR. ابدأ بـ 100 ملف.',
          '**تغيير نموذج التضمين يعني إعادة فهرسة كل شيء.** اختبره على عينة قبل فهرسة 10,000 مستند.',
        ],
      },
      whyDefaultsBreak: {
        id: 'why-defaults-break',
        title: 'لماذا تفشل إعدادات RAG الافتراضية مع أكثر من 1,000 مستند',
        content: '**الإعداد الذي ينجح مع 20 ملفاً قد يعطي إجابات ضعيفة مع 5,000 ملف دون أن يتعطل شيء.** فالفهرس يضم حينها مقاطع كثيرة متشابهة، ولا تمرر الإعدادات الافتراضية إلى النموذج إلا القليل منها.',
        items: [
          '**النصوص المتشابهة تتزاحم:** آلاف العقود أو الأبحاث المتقاربة تتنافس على أماكن قليلة.',
          '**البحث المتجهي وحده قد يخطئ المصطلحات الدقيقة:** يصعب عليه التمييز بين "Section 230(c)(1)" و"Section 9"، بينما يطابقها BM25 حرفياً.',
          '**مقاطع سياق قليلة:** يرسل AnythingLLM مثلاً 4 مقاطع افتراضياً. إذا كان أفضل مقطع في المرتبة 12 فلن يراه النموذج.',
          '**غياب التصفية:** سؤال عن مؤلف أو سنة بعينها يبحث رغم ذلك في كل شيء.',
          '**أفكار مقطوعة:** المقاطع الصغيرة جداً أو قليلة التداخل تفصل البنود والحجج.',
          '**خلط التضمينات:** متجهات نموذجين مختلفين لا تُقارن. استخدم نموذجاً واحداً لكل فهرس.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لا يوجد عدد ثابت من المقاطع يفشل بعده الاسترجاع. يعتمد ذلك على تشابه مستنداتك وطريقة سؤالك وإعداداتك. اختبر بأسئلتك الخاصة (انظر قسم مراقبة الجودة).',
          },
        ],
      },
      decisionTree: {
        id: 'decision-tree',
        title: 'شجرة قرار المعمارية: اختر أولاً حسب حجم المجموعة',
        content: '**اختر أبسط إعداد يستوعب عدد مستنداتك.** يمكن إضافة معيد ترتيب أو مرشحات لاحقاً، أما تغيير قاعدة المتجهات فيتطلب إعادة الفهرسة.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'أبسط طريقة لمحادثة نحو 1,000 ملف PDF محلياً هي AnythingLLM Desktop مع نموذج محلي عبر Ollama: دون برمجة، بالسحب والإفلات، مع خيار إعادة الترتيب.',
          },
          {
            type: 'plain-terms',
            text: 'تخيّل أربعة أحجام. تطبيق مكتبي لبضع مئات إلى ألف ملف. سكربت Python قصير مع LlamaIndex لبضعة آلاف. وفوق ذلك سكربتك الخاص مع قاعدة متجهات وبحث بالكلمات المفتاحية. وبعد عشرة آلاف خادم قاعدة بيانات مخصص (Qdrant).',
          },
        ],
        items: [
          '**حتى نحو 1,000 مستند:** AnythingLLM Desktop دون برمجة. انظر [الدليل خطوة بخطوة](/ar/power-local-llm/local-rag-on-your-pdfs-step-by-step).',
          '**1,000 إلى 5,000:** LlamaIndex مع DocumentSummaryIndex وVectorStoreIndex، وOllama للنموذج والتضمينات.',
          '**5,000 إلى 10,000:** حزمة Python خاصة بك مع Ollama وChromaDB وفهرس BM25 (مثل [Tantivy](https://github.com/quickwit-oss/tantivy)) ومعيد الترتيب BGE-reranker-v2-m3.',
          '**أكثر من 10,000:** Ollama + [Qdrant](https://qdrant.tech/documentation/) مع متجهات كثيفة ومتناثرة ومرشحات ومعيد ترتيب.',
          '**عدة مستخدمين:** ضع Open WebUI أو خدمة FastAPI صغيرة في المقدمة، مع حسابات وصلاحيات وحدود للطلبات.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إذا كانت مجموعتك تنمو بسرعة، فابدأ بمستوى أعلى لتتجنب نقل البيانات لاحقاً.',
          },
        ],
      },
      architectureComparison: {
        id: 'architecture-comparison',
        title: 'جدول مقارنة المعماريات',
        content: '**تختلف الإعدادات الأربعة أساساً في مقدار ما تبنيه بنفسك.** نطاقات المستندات قواعد تقريبية تحريرية، أما الميزات فمأخوذة من شيفرة كل مشروع ووثائقه. المشاريع الخمسة المذكورة (AnythingLLM وLlamaIndex وChromaDB وQdrant وOllama) شهدت مستودعاتها نشاطاً خلال الأشهر الثلاثة السابقة لآخر تحديث لهذه الصفحة.',
        columns: [
          'الإعداد',
          'الجهد',
          'البحث الهجين',
          'إعادة الترتيب',
          'مناسب لـ',
        ],
        rows: [
          {
            'الإعداد': 'AnythingLLM',
            'الجهد': 'دون برمجة',
            'البحث الهجين': 'لم نجد خياراً مدمجاً',
            'إعادة الترتيب': 'خيار مدمج (LanceDB)',
            'مناسب لـ': 'حتى ~1,000',
          },
          {
            'الإعداد': 'LlamaIndex',
            'الجهد': 'سكربت Python قصير',
            'البحث الهجين': 'عبر إضافات',
            'إعادة الترتيب': 'عبر إضافات',
            'مناسب لـ': '1,000-5,000',
          },
          {
            'الإعداد': 'Ollama + ChromaDB',
            'الجهد': 'حزمة Python خاصة',
            'البحث الهجين': 'تضيف BM25 بنفسك',
            'إعادة الترتيب': 'تضيفها بنفسك',
            'مناسب لـ': '5,000-10,000',
          },
          {
            'الإعداد': 'Ollama + Qdrant',
            'الجهد': 'Python + Docker',
            'البحث الهجين': 'مدمج (متناثر + كثيف)',
            'إعادة الترتيب': 'تضيفها بنفسك',
            'مناسب لـ': '10,000+',
          },
        ],
      },
      optionAnythingLLM: {
        id: 'option-anythingllm',
        title: 'الخيار 1: AnythingLLM محسَّن (100–1,000 مستند)',
        content: '**الخيار الأسهل: تطبيق مكتبي يقرأ ملفات PDF وDOCX وMarkdown ويخزن المتجهات في LanceDB ويعمل مع Ollama.** أحدث إصدار وقت تحققنا هو [v1.21.0](https://github.com/Mintplex-Labs/anything-llm/releases) (11 ديسمبر 2026).',
        items: [
          '**النموذج:** مثلاً Qwen3 8B عبر Ollama (`ollama pull qwen3:8b`، نحو 5 GB). ومع ذاكرة أكبر بكثير يمكن استخدام `qwen3:30b` (نحو 19 GB).',
          '**التضمين:** الافتراضي هو all-MiniLM-L6-v2 وهو نموذج صغير. جرّب `nomic-embed-text` عبر Ollama وقارن بأسئلتك.',
          '**إعادة الترتيب:** في إعدادات قاعدة المتجهات لمساحة العمل اختر البحث المحسّن للدقة (مع إعادة الترتيب). هو أبطأ ويعمل مع LanceDB الافتراضية.',
          '**التقطيع:** من إعدادات مقسّم النص. الحجم يُحسب بالأحرف، والتداخل الافتراضي صغير (20). جرّب مثلاً 200 قبل فهرسة كل شيء.',
          '**مقاطع السياق:** ارفعها من 4 إلى 6-8 إذا نقصت المعلومات في الإجابات.',
          '**مساحات عمل منفصلة** (أبحاث، عقود، ملاحظات) تبعد المقاطع غير المتصلة بالموضوع.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'لم نجد في AnythingLLM بحثاً هجيناً مدمجاً بـ BM25. إذا استمر فشل البحث عن المعرّفات الدقيقة مع تفعيل إعادة الترتيب، فانتقل إلى حزمة تدعم البحث الهجين.',
          },
        ],
      },
      optionLlamaIndex: {
        id: 'option-llamaindex',
        title: 'الخيار 2: LlamaIndex محلي (1,000–5,000 مستند)',
        content: '**يتيح LlamaIndex بسكربت Python قصير استرجاعاً يبدأ بالملخصات وتوجيهاً للاستعلامات، بينما يشغّل Ollama النماذج على جهازك.**',
        codeBlock: '# Minimal local RAG with LlamaIndex: summary index + chunk index\nfrom llama_index.core import VectorStoreIndex, DocumentSummaryIndex, SimpleDirectoryReader\nfrom llama_index.embeddings.ollama import OllamaEmbedding\nfrom llama_index.llms.ollama import Ollama\nfrom llama_index.core import Settings\n\nSettings.llm = Ollama(model="qwen3:8b", request_timeout=120)\nSettings.embed_model = OllamaEmbedding(model_name="nomic-embed-text")\nSettings.chunk_size = 1000\nSettings.chunk_overlap = 200\n\ndocs = SimpleDirectoryReader("./pdfs").load_data()\n\n# Summary index (slow: calls the LLM per document) + chunk index\nsummary_index = DocumentSummaryIndex.from_documents(docs)\nchunk_index = VectorStoreIndex.from_documents(docs)\n\nsummary_index.storage_context.persist("./storage/summary")\nchunk_index.storage_context.persist("./storage/chunks")\n\n# Query the chunk index\nresponse = chunk_index.as_query_engine(similarity_top_k=8).query(\n    "What sample size did Smith et al. use?"\n)\nprint(response)',
        codeLanguage: 'python',
        items: [
          '**التثبيت:** `pip install llama-index llama-index-llms-ollama llama-index-embeddings-ollama` ثم `ollama pull qwen3:8b` و`ollama pull nomic-embed-text`.',
          '**فهرس الملخصات:** ينشئ DocumentSummaryIndex ملخصاً لكل مستند عند الفهرسة فتُختار المستندات أولاً ثم المقاطع. يستخدم النموذج مع كل مستند، لذا يستغرق وقتاً طويلاً مع المجموعات الكبيرة.',
          '**توجيه الاستعلامات:** يمكن لـ RouterQueryEngine إرسال الأسئلة العامة إلى الملخصات والتفصيلية إلى المقاطع.',
          '**نافذة الجمل:** تعيد الجملة المطابقة مع ما حولها، وتفيد في النصوص القانونية والأكاديمية.',
          '**الحفظ:** `index.storage_context.persist(persist_dir=...)` يحفظ الفهرس كي لا تعيد بناءه.',
        ],
      },
      optionChromaDB: {
        id: 'option-chromadb',
        title: 'الخيار 3: Ollama + ChromaDB مخصص (5,000–10,000 مستند)',
        content: '**مع حزمة خاصة تتحكم في كل خطوة: ChromaDB للمتجهات والبيانات الوصفية، وفهرس كلمات مفتاحية منفصل، ومعيد ترتيب.**',
        items: [
          '**المكونات:** Ollama وChromaDB وفهرس BM25 مثل Tantivy و[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3) (رخصة Apache 2.0، الأوزان نحو 2.3 GB).',
          '**البحث الهجين:** تصف وثائق Chroma واجهة البحث الهجين المدمجة بأنها ميزة في Chroma Cloud. محلياً شغّل BM25 منفصلاً وادمج القائمتين بنفسك.',
          '**البيانات الوصفية:** خزّن `source_filename` و`page_number` و`document_type` و`author` و`year` ثم صفِّ باستخدام `where={"document_type": "contract"}`.',
          '**الدفعات:** أنشئ التضمينات وأدخلها على دفعات. يسرّع GPU التضمين وإعادة الترتيب كثيراً.',
          '**النسخ الاحتياطي:** يكتب Chroma المحلي في مجلد. أوقف العملية ثم انسخه.',
          '**الشروح القديمة** تستخدم Whoosh غالباً. لم يُحدَّث [مستودعه الأصلي](https://github.com/mchaput/whoosh) منذ 3 يناير 2024، لذا نقترح مكتبة تُصان بانتظام.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'اجعل معيد الترتيب خطوة يمكن إيقافها، وقارن الإجابات على أسئلة الاختبار معه ومن دونه لتعرف إن كان وقت الانتظار الإضافي مجدياً.',
          },
        ],
      },
      optionQdrant: {
        id: 'option-qdrant',
        title: 'الخيار 4: Ollama + Qdrant (10,000+ مستند)',
        content: '**Qdrant خادم قاعدة متجهات يعالج المتجهات الكثيفة والمتناثرة (الشبيهة بالكلمات المفتاحية) ومرشحات البيانات الوصفية في استعلام واحد.** يعمل عبر Docker على جهازك: `docker run -p 127.0.0.1:6333:6333 -v "$(pwd)/qdrant_storage:/qdrant/storage" qdrant/qdrant`.',
        codeBlock: '# Qdrant: dense + sparse (BM25) vectors, fused with RRF, filtered by metadata\nfrom qdrant_client import QdrantClient, models\n\nclient = QdrantClient(url="http://localhost:6333")\n\nclient.create_collection(\n    collection_name="docs",\n    vectors_config={\n        "dense": models.VectorParams(size=768, distance=models.Distance.COSINE),\n    },\n    sparse_vectors_config={\n        "bm25": models.SparseVectorParams(modifier=models.Modifier.IDF),\n    },\n)\n\nonly_contracts = models.Filter(\n    must=[models.FieldCondition(key="document_type",\n                                match=models.MatchValue(value="contract"))]\n)\n\n# dense_vec: from your embedding model; sparse_vec: models.SparseVector from a BM25 encoder\nresults = client.query_points(\n    collection_name="docs",\n    prefetch=[\n        models.Prefetch(query=sparse_vec, using="bm25", filter=only_contracts, limit=25),\n        models.Prefetch(query=dense_vec, using="dense", filter=only_contracts, limit=25),\n    ],\n    query=models.FusionQuery(fusion=models.Fusion.RRF),\n    limit=50,  # then rerank\n)',
        codeLanguage: 'python',
        items: [
          '**الاستعلامات الهجينة:** متجه كثيف وآخر متناثر لكل مقطع، تُدمج نتائجهما بطريقة Reciprocal Rank Fusion.',
          '**تقييم على نمط BM25:** فعّل معدّل IDF على المتجه المتناثر وأنشئ المتجهات بمرمّز BM25، مثلاً عبر FastEmbed.',
          '**فهارس الحمولة:** أنشئها للحقول التي تصفّي بها مثل `author` و`year` و`document_type`.',
          '**مستويان:** مجموعة ثانية فيها متجه ملخص لكل مستند تختار المستندات أولاً.',
          '**الأمان:** النسخة الجديدة من Qdrant بلا مصادقة. اقصر المنفذ على localhost أو عيّن مفتاح API.',
        ],
      },
      hybridSearch: {
        id: 'hybrid-search',
        title: 'البحث الهجين: BM25 + متجه يتفوق على أيٍّ منهما منفرداً',
        content: '**يجمع البحث الهجين بين البحث بالكلمات المفتاحية والبحث المتجهي.** الأول يجد المصطلحات الدقيقة، والثاني يجد الفكرة نفسها بصياغة مختلفة.',
        items: [
          '**ضعف المتجهات:** المعرّفات النادرة مثل "RFC 9110 section 7.4" أو رقم عقد.',
          '**ضعف BM25:** إعادة الصياغة. سؤال "كيف نلغي؟" لا يشترك في أي كلمة مع عنوان "إجراءات إنهاء العقد".',
          '**Reciprocal Rank Fusion (RRF):** يُمنح كل مقطع الدرجة `1/(k+rank_dense) + 1/(k+rank_bm25)`، وغالباً k = 60، ثم يُرتَّب.',
          '**وصفة للبدء:** نحو 25 نتيجة من كل طريقة، ثم الدمج وإعادة الترتيب وإرسال أفضل 6-8 إلى النموذج.',
          '**الكلفة:** فهرس ثانٍ تصونه، ما لم تخزّن قاعدة البيانات الاثنين.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'توثق Qdrant وWeaviate وLanceDB بحثاً هجيناً مدمجاً. أما مع ChromaDB محلياً فعليك إضافة جانب الكلمات المفتاحية.',
          },
        ],
      },
      reranking: {
        id: 'reranking',
        title: 'إعادة الترتيب: خطوة تنقية أفضل N',
        content: '**يقرأ معيد الترتيب السؤال مع كل مقطع مرشح ثم يعيد ترتيب المرشحين.** يفيد عادةً عندما يُعثر على المستند الصحيح لكن يتصدر المقطع الخطأ.',
        items: [
          '**[BGE-reranker-v2-m3](https://huggingface.co/BAAI/bge-reranker-v2-m3):** متعدد اللغات، رخصة Apache 2.0، الأوزان نحو 2.3 GB.',
          '**لماذا قد يرتب أفضل:** التضمينات ترمّز السؤال والمقطع منفصلين، أما cross-encoder فيقيّمهما معاً.',
          '**موضعه:** بعد الاسترجاع وقبل النموذج. أعد ترتيب 25-50 مرشحاً واحتفظ بـ 6-8.',
          '**بدائل:** [mxbai-rerank-base-v2](https://huggingface.co/mixedbread-ai/mxbai-rerank-base-v2) يعمل محلياً أيضاً. الخدمات المستضافة مثل Cohere Rerank ترسل نصك إلى المزوّد.',
          '**التأخير:** يضيف وقتاً لكل سؤال، وأكثر بكثير على CPU منه على GPU. قِسه على جهازك.',
        ],
      },
      metadataFiltering: {
        id: 'metadata-filtering',
        title: 'تصفية بيانات الوصف: تقليص نطاق البحث مسبقاً',
        content: '**تضيّق مرشحات البيانات الوصفية نطاق البحث قبل مقارنة المقاطع.** إذا عرفت السنة أو المؤلف أو النوع فلا داعي للبحث في الباقي.',
        items: [
          '**خزّن عند الفهرسة:** `source_filename` و`page_number` و`document_type` و`author` و`year` و`language` وحقولك مثل `case_number` أو `project_id`.',
          '**مثال:** "ماذا قال محضر مجلس الإدارة للربع الثالث 2024 عن الأسعار؟" صفِّ حسب `document_type` و`year` و`quarter` ثم ابحث.',
          '**الدعم:** تدعم Qdrant وWeaviate وChromaDB وLanceDB البحث المصفّى.',
          '**الاستخراج الآلي:** يستطيع نموذج محلي استخراج التواريخ والأطراف وأرقام القضايا. راجع عينة منها.',
          '**تنبيه:** البيانات الوصفية الخاطئة تحجب الإجابة الصحيحة، فأبقِ خيار البحث دون مرشحات.',
        ],
      },
      hierarchicalRetrieval: {
        id: 'hierarchical-retrieval',
        title: 'الاسترجاع الهرمي: الملخص أولاً، المقاطع لاحقاً',
        content: '**يحتفظ الاسترجاع الهرمي بفهرس لملخصات المستندات وآخر للمقاطع.** يجد المستندات المرجحة أولاً ثم المقاطع داخلها.',
        items: [
          '**الملخصات:** يكتب نموذج محلي ملخصاً قصيراً لكل مستند عند الفهرسة، وهي عادةً أبطأ مرحلة.',
          '**خطوتان:** البحث في الملخصات، ثم اختيار أفضل المستندات والبحث في مقاطعها.',
          '**أكثر فائدة** في الأسئلة العابرة للمستندات مثل "قارن كيف تتناول هذه الأبحاث X".',
          '**المقابل:** وقت فهرسة أطول وخطوة إضافية؛ وإذا أغفل الملخص موضوعاً فقد تضيع التفاصيل.',
          '**في LlamaIndex:** DocumentSummaryIndex مع RouterQueryEngine.',
        ],
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'كيف تختبر مجموعتك الخاصة',
        content: '**لا ننشر أرقام سرعة أو دقة لهذه الإعدادات لأن النتائج تعتمد كثيراً على ملفاتك وعتادك.** يمكنك الحصول على أرقامك في نصف يوم. يعرض الجدول القيمة التي يمكن حسابها مسبقاً: حجم المتجهات الخام.',
        items: [
          '**الافتراضات:** نحو 10 مقاطع لكل مستند، و768 بُعداً، و4 بايت لكل قيمة (3,072 بايت لكل متجه). الفهارس والنص والبيانات الوصفية إضافية.',
          '**الفهرسة:** قِس زمن 100 ملف نموذجي ثم اضرب.',
          '**زمن الاستجابة:** اطرح 30 سؤالاً حقيقياً وسجّل الاستجابة المعتادة والأبطأ، مع فصل البحث عن التوليد.',
          '**الجودة:** تحقق في كل سؤال من ظهور المقطع الصحيح ضمن المسترجَع.',
          '**غيّر شيئاً واحداً كل مرة:** معيد الترتيب، أو حجم المقطع، أو نموذج التضمين.',
        ],
        columns: [
          'المستندات',
          'المقاطع (افتراض)',
          'المتجهات الخام',
        ],
        rows: [
          {
            'المستندات': '100',
            'المقاطع (افتراض)': '1,000',
            'المتجهات الخام': 'نحو 3 MB',
          },
          {
            'المستندات': '1,000',
            'المقاطع (افتراض)': '10,000',
            'المتجهات الخام': 'نحو 31 MB',
          },
          {
            'المستندات': '10,000',
            'المقاطع (افتراض)': '100,000',
            'المتجهات الخام': 'نحو 307 MB',
          },
          {
            'المستندات': '50,000',
            'المقاطع (افتراض)': '500,000',
            'المتجهات الخام': 'نحو 1.5 GB',
          },
        ],
      },
      storageHardware: {
        id: 'storage-hardware',
        title: 'تحديد حجم التخزين ومتطلبات الأجهزة',
        content: '**نادراً ما تملأ المتجهات القرص أو الذاكرة؛ فنموذج اللغة وملفات PDF الأصلية أكبر عادةً.**',
        items: [
          '**التقدير:** المقاطع × الأبعاد × 4 بايت للمتجهات الخام. ويضيف [دليل تخطيط السعة في Qdrant](https://qdrant.tech/documentation/capacity-planning/) إليها فهرس البحث وتتبع المعرّفات وهامشاً بنحو 20%.',
          '**النموذج:** تنزيل Qwen3 8B في Ollama نحو 5 GB، ويحتاج أكثر عند التشغيل حسب طول السياق.',
          '**الذاكرة:** تكفي 16 GB للبدء ببضعة آلاف من المستندات ونموذج 8B، و32 GB تمنح هامشاً أوسع.',
          '**GPU أو Apple Silicon:** يسرّع الفهرسة الأولى والإجابات. يعمل CPU وحده لكن ببطء.',
          '**القرص:** يُنصح بشدة بقرص SSD مع مساحة للأصول والنص المستخرج والفهارس ونسخة احتياطية.',
          '**المسح الضوئي:** قد يستغرق OCR وقتاً أطول من التضمين. نفّذه مرة واحتفظ بالنص.',
        ],
      },
      incrementalIndexing: {
        id: 'incremental-indexing',
        title: 'الفهرسة التدريجية وإزالة التكرار',
        content: '**إضافة 100 ملف PDF جديد لفهرس من 10,000 مستند يجب ألا تتطلب إعادة فهرسة جميع الـ 10,000.** جميع المعماريات في هذا الدليل تدعم الإضافات التدريجية؛ المشكلة الأصعب هي كشف المستندات المكررة تقريباً وإزالتها، التي تُضاعف المقاطع بصمت وتُربك الاسترجاع.',
        items: [
          '**إزالة التكرار الدقيق القائم على التجزئة عند الاستيعاب:** SHA-256 لبايتات الملف الخام. تخطَّ الملفات التي تجزئتها موجودة بالفعل في الفهرس. رخيص، يلتقط الملفات المتطابقة لكن يُفوِّت شبه المكررة (مسحات ضوئية OCR مختلفة لنفس المستند، تحويلات الصيغ).',
          '**إزالة التكرار بتجزئة المحتوى:** SHA-256 للنص الخام المستخرج بعد حذف المسافات البيضاء. يلتقط نفس المستند بصيغ ملفات مختلفة.',
          '**MinHash لشبه المكررات:** للمجموعات القانونية والأكاديمية حيث تتراكم مسودات متعددة لنفس المستند، احسب بصمة MinHash (~128 بايت لكل مستند) وتخطَّ الملفات ضمن حد تشابه Jaccard لمدخل موجود.',
          '**معرّفات المستندات دائمة:** لا تعيد استخدام معرّف مستند بعد حذفه. كثيراً ما تحتفظ مخازن المتجهات بمتجهات يتيمة لفترة وجيزة؛ إعادة استخدام المعرّفات يُسبب ارتباكاً صامتاً. استخدم UUID أو معرّفات قائمة على التجزئة.',
          '**إعادة التضمين عند تغيير أداة التضمين:** جميع المعماريات تُجبر على إعادة فهرسة كاملة عند تغيير نموذج التضمين. خطط لاختيار أداة تضمين تلتزم بها لمدة سنة على الأقل قبل فهرسة 10,000 مستند.',
          '**الحذف:** ChromaDB وQdrant يدعمان حذف النقاط بالمعرّف. LanceDB يتطلب خطوة ضغط لاستعادة مساحة القرص — خطط لها أسبوعياً إذا حذفت أكثر من ~5% من المجموعة شهرياً.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'أكثر الأعطال صمتاً في أنظمة RAG الشخصية طويلة الأمد هو الاستيعاب المكرر: نفس المقال مضاف بصيغتين مختلفتين، أو نفس صفحة الويكي مُصدَّرة مرتين. الأعراض تشمل "النموذج يستمر في الاستشهاد بنفس المقطع ثلاث مرات" و"استعلامات التوليف تصبح غريبة التكرار بشكل لافت". أضف إزالة التكرار بتجزئة المحتوى قبل تجاوز 1,000 مستند.',
          },
        ],
      },
      monitoring: {
        id: 'monitoring',
        title: 'مراقبة جودة RAG على نطاق واسع',
        content: '**نظام RAG من 10,000 مستند يتراجع بصمت مع الوقت مع إضافة مستندات وتغيير النماذج واكتشاف الحالات الحدية. الحل هو منصة تقييم صغيرة — 30–50 زوجاً استعلام/إجابة مختاراً بعناية — تُعاد تشغيلها عند كل تغيير مهم.** خمس دقائق من التقييم تمنع أسابيع من البحث المحيّر.',
        items: [
          '**بناء مجموعة ذهبية صغيرة:** 30–50 استعلاماً تعرف الإجابة الصحيحة لها، مستخرجة من الاستخدام الفعلي. تشمل: استرجاع حقائق (5–10)، توليف (5–10)، عبر مستندات (5–10)، حالات حدية (5–10)، واستعلامات فقدان معروف (5–10) حيث الإجابة غير موجودة في المجموعة.',
          '**تتبع ثلاثة مقاييس لكل استعلام:** استرجاع الاسترجاع (هل ظهر المقطع الصحيح في أفضل K?)، دقة التوليد (هل الإجابة تطابق المقطع?)، ومعدل الرفض (هل يقول النظام بشكل صحيح "غير موجود في المجموعة" لاستعلامات الفقدان المعروف?).',
          '**أعِد التشغيل عند كل تغيير مهم:** دفعات استيعاب جديدة، تغييرات أداة التضمين، تغييرات حجم المقطع، تعديلات الكلمة التوجيهية. قارن النتائج بالتشغيل السابق؛ ضَع علامة على أي استعلام تغير فيه استرجاع الاسترجاع أو الإجابة.',
          '**Trulens أو RAGAS** لأطر التقييم الآلي. كلاهما يعمل محلياً ويتكامل مع LlamaIndex. التقييم اليدوي لـ 30–50 استعلاماً صالح أيضاً وغالباً أدق.',
          '**زمن الاستجابة:** سجّل مع الوقت أزمنة الاستعلام المعتادة والأبطأ. وإذا ارتفعت بوضوح فافحص الذاكرة المتاحة وإعدادات الفهرس وعدد المرشحين المرسلين إلى معيد الترتيب.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'عند أي عدد من المستندات تفشل إعدادات RAG الافتراضية؟',
            a: 'لا يوجد عدد ثابت. تظهر المشكلات عندما تشبه مقاطع كثيرة سؤالك ولا يصل إلى النموذج إلا القليل منها، وقد يحدث ذلك مع بضع مئات من العقود المتطابقة تقريباً أو بعد آلاف الأبحاث المتنوعة فقط. أعدّ أسئلة اختبار ثم جرّب زيادة مقاطع السياق وإعادة الترتيب والبحث الهجين والمرشحات.',
          },
          {
            q: 'هل يجب أن أستخدم البحث الهجين (BM25 + متجه)؟',
            a: 'غالباً نعم إذا تضمنت أسئلتك مصطلحات دقيقة كالأسماء وأرقام المواد ورموز المنتجات. المتجهات تعالج إعادة الصياغة، وBM25 المطابقة الحرفية، وReciprocal Rank Fusion تدمج القائمتين. توثق Qdrant وWeaviate وLanceDB بحثاً هجيناً مدمجاً، ومع ChromaDB محلياً تضيف فهرس الكلمات بنفسك.',
          },
          {
            q: 'كم مساحة تخزين تحتاج 1,000 ملف PDF بعد إنشاء التضمينات؟',
            a: 'بافتراض نحو 10,000 مقطع لكل 1,000 مستند وتضمينات بأبعاد 768، تشغل المتجهات الخام نحو 31 MB. تضاف إليها الفهارس والنص والبيانات الوصفية وفهرس الكلمات، أما ملفات PDF الأصلية فأكبر بكثير عادةً. الحساب: المقاطع × الأبعاد × 4 بايت.',
          },
          {
            q: 'هل تُفيد إعادة الترتيب على النطاق الواسع؟',
            a: 'في أحيان كثيرة، خاصة عندما يُعثر على المستند الصحيح ويُقتبس المقطع الخطأ. يعيد معيد ترتيب مثل BGE-reranker-v2-m3 ترتيب أفضل 25-50 مرشحاً. وهو يضيف وقتاً، فقارن الإجابات وأزمنة الاستجابة معه ومن دونه.',
          },
          {
            q: 'كيف أتعامل مع المستندات المكررة أو شبه المكررة؟',
            a: 'إزالة التكرار على ثلاث طبقات: SHA-256 لبايتات الملف الخام (يلتقط الملفات المتطابقة)، SHA-256 للنص الخام المستخرج بعد تطبيع المسافات البيضاء (يلتقط صيغ ملفات مختلفة بنفس المحتوى) وبصمات MinHash بحد Jaccard ~0.85 (يلتقط شبه المكررات كمسودات متعددة أو نسخ OCR مختلفة). شغّل الثلاثة في الاستيعاب قبل التضمين. أكثر أعراض إزالة التكرار المهملة شيوعاً هو "استعلامات التوليف تصبح غريبة التكرار بشكل لافت" — نفس المقطع مخزَّن ثلاث مرات تحت ثلاثة معرّفات، لذا يراه النموذج ثلاث مرات في السياق.',
          },
          {
            q: 'هل يمكنني إضافة مستندات بشكل تدريجي بدون إعادة فهرسة كل شيء؟',
            a: 'نعم، جميع المعماريات في هذا الدليل تدعم الإضافات التدريجية. ChromaDB وQdrant يقبلان مقاطع جديدة عبر استدعاءات إدراج بسيطة؛ LanceDB يُضيف إلى ملفاته الإلحاقية فقط؛ LlamaIndex يُغلّف أياً منهما. الاستثناء هو تغيير نموذج التضمين — ذلك يُجبر على إعادة فهرسة كاملة لأن خلط تضمينات من إصدارين مختلفين من النموذج في فهرس يُدهوِر الاسترجاع بصمت. اختر أداة التضمين قبل تجاوز 5,000 مستند والتزم بها لمدة سنة على الأقل.',
          },
          {
            q: 'هل يجب أن أستخدم تصفية بيانات الوصف للمجموعات الكبيرة؟',
            a: 'نعم إذا كانت لديك بيانات وصفية موثوقة. التصفية حسب المؤلف أو السنة أو النوع تستبعد ما لا صلة له قبل البحث. أضف الحقول عند الفهرسة، لأن إضافتها لاحقاً تتطلب غالباً إعادة معالجة الملفات.',
          },
          {
            q: 'كيف أراقب جودة RAG على النطاق الواسع؟',
            a: 'ابنِ مجموعة ذهبية صغيرة — 30–50 زوجاً استعلام/إجابة مختاراً بعناية يغطي استرجاع الحقائق والتوليف والمتعدد المستندات والحالات الحدية واستعلامات الفقدان المعروف — وأعِد تشغيلها عند كل تغيير مهم (استيعاب جديد، تغيير أداة التضمين، تغيير حجم المقطع، تعديل الكلمة التوجيهية). تتبع استرجاع الاسترجاع (هل ظهر المقطع الصحيح في أفضل K?)، دقة التوليد (هل الإجابة تطابق المقطع?) ومعدل الرفض (هل يقول النظام "غير موجود في المجموعة" عند الحاجة?). Trulens وRAGAS يُؤتمتان هذا؛ التقييم اليدوي لـ 30 استعلاماً صالح أيضاً وغالباً أدق.',
          },
          {
            q: 'ما الأجهزة التي أحتاجها لـ 10,000 مستند؟',
            a: 'نقطة بداية عملية: ذاكرة 32 GB، وقرص SSD بمساحة حرة وافرة، ويفضّل GPU بذاكرة 8 GB أو أكثر أو جهاز Apple Silicon بذاكرة موحدة 32 GB. هذه توصية وليست حداً أدنى صارماً. يؤثر GPU أساساً في الفهرسة الأولى وسرعة الإجابة.',
          },
          {
            q: 'هل يمكنني تشغيل RAG متعدد المستخدمين محلياً؟',
            a: 'نعم. ضع Open WebUI في المقدمة أو غلّف حزمتك بخدمة FastAPI صغيرة. مع عدة مستخدمين تحتاج إلى حسابات وصلاحيات تجعل كل شخص يرى مستنداته فقط وحدود للطلبات. اختبر الصلاحيات قبل إضافة ملفات سرية، وأجرِ اختبار تحمّل بالعدد المتوقع.',
          },
          {
            q: 'هل يكفي إبقاء المستندات محلياً للامتثال لـ GDPR أو لأنظمة حماية البيانات؟',
            a: 'لا يكفي ذلك وحده. تشغيل النموذج والفهرس على عتادك يجنّبك إرسال نص المستندات إلى مزوّد ذكاء اصطناعي سحابي، لكن إذا احتوت الملفات على بيانات شخصية فما زلت بحاجة إلى أساس قانوني وضبط للوصول وإجراء للحذف (يشمل المتجهات والنسخ الاحتياطية) وتوثيق. راجع إعدادات القياس عن بُعد والميزات المتصلة بالإنترنت في أدواتك واستشر مختصاً. هذه ليست استشارة قانونية.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Quivr](/ar/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — خلفية عن Quivr؛ ويصف [مستودعه](https://github.com/The-Vibe-Company/quivr) الآن محركاً للبحث والتنبيهات في المستندات الواردة.',
          '[AnythingLLM مقابل PrivateGPT مقابل Open WebUI: أفضل RAG محلي في 2026](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — السياق الأساسي لاختيار منصة RAG لسطح المكتب قبل التوسع.',
          '[أفضل نماذج التضمين لـ RAG المحلي في 2026](/ar/power-local-llm/best-embedding-models-local-rag-2026) — اختيار أداة التضمين هو القرار الفردي الأهم قبل فهرسة 10,000 مستند.',
          '[RAG محلي للبيانات التجارية الخاصة](/ar/power-local-llm/local-rag-for-private-business-data) — التوسع الطبيعي حين يلتقي RAG على نطاق شخصي بمتطلبات امتثال مؤسسية.',
          '[RAGFlow: فهم عميق للمستندات واستشهادات موثوقة](/ar/power-local-llm/ragflow-document-understanding-rag-review) — لمجموعات تهيمن عليها العقود الممسوحة ضوئيًا والجداول بدلًا من النص العادي، يستحق تحليل RAGFlow الواعي بالتخطيط إعدادًا أثقل.',
          '[بناء RAG محلي على ملفات PDF الخاصة بك في 30 دقيقة (Ollama + AnythingLLM)](/ar/power-local-llm/local-rag-on-your-pdfs-step-by-step) — إعداد المستوى الأساسي قبل الوصول إلى منحدر التوسع.',
          '[RAG موضَّح: كيف تُثبّت إجابات الذكاء الاصطناعي في بيانات حقيقية (2026)](/ar/prompt-engineering/rag-explained) — المرجع المفاهيمي حول ما هو RAG ولماذا يهمّ كل مكون استرجاع.',
          '[دليل أجهزة نموذج اللغة المحلي](/ar/local-llms/local-llm-hardware-guide) — مرجع تحديد حجم الأجهزة لمجموعات 10,000+ مستند.',
          '[مركز Power Local LLM](/ar/power-local-llm) — المكتبة الكاملة لأدلة هذا التجمع.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'محادثة مع 1000+ ملف PDF محلياً: RAG على نطاق واسع يتجاوز نماذج الاختبار',
      description: 'دليل لتوسيع RAG المحلي من 1,000 إلى أكثر من 10,000 ملف PDF: مقارنة أربعة إعدادات، والبحث الهجين وإعادة الترتيب وتصفية البيانات الوصفية والاسترجاع الهرمي.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-11',
      url: 'https://www.promptquorum.com/ar/power-local-llm/chat-with-1000-pdfs-locally',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      proficiencyLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'Retrieval-augmented generation',
        },
        {
          '@type': 'Thing',
          name: 'RAG محلي',
        },
        {
          '@type': 'Thing',
          name: 'بحث هجين',
        },
        {
          '@type': 'Thing',
          name: 'BM25',
        },
        {
          '@type': 'Thing',
          name: 'إعادة ترتيب',
        },
        {
          '@type': 'Thing',
          name: 'استرجاع هرمي',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LlamaIndex',
        },
        {
          '@type': 'Thing',
          name: 'ChromaDB',
        },
        {
          '@type': 'Thing',
          name: 'Qdrant',
        },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'الرئيسية',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'محادثة مع 1000+ ملف PDF محلياً: RAG على نطاق واسع يتجاوز نماذج الاختبار',
          item: 'https://www.promptquorum.com/ar/power-local-llm/chat-with-1000-pdfs-locally',
        },
      ],
    },
  },
}
