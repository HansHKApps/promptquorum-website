// Power Local LLM — Build Local RAG on Your PDFs in 30 Minutes (Tutorial)
// Slug: local-rag-on-your-pdfs-step-by-step
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-11',
    last_full_refresh: '2026-12-11',
    next_refresh_due: '2027-06-11',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-en.webp',
    title: 'Build Local RAG on Your PDFs in 30 Minutes (Ollama + AnythingLLM)',
    seoTitle: 'Local RAG on Your PDFs 2026: Step-by-Step Setup',
    intro:
      'A step-by-step guide to a personal RAG system on a 16 GB RAM laptop. Stack: Ollama, Qwen3 8B, AnythingLLM, nomic-embed-text. Plan about 30 minutes from installation to chatting with your own PDFs.',
    metaDescription:
      'Build a local RAG chat for your PDFs in about 30 minutes: install Ollama and AnythingLLM, pick an embedder, set chunking, fix common failures.',
    twitterDescription:
      'Chat with your own PDFs on your laptop in about 30 minutes: Ollama, Qwen3 8B, AnythingLLM and nomic-embed-text, step by step.',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['16 GB RAM laptop', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: 'Developers and power users who want a working personal RAG system on their own laptop, without depending on a cloud API.',
    readTime: '12 min read',
    educationalLevel: 'Beginner',
    primaryTerm: 'local RAG on PDFs',
    targetKeywords: [
      'local rag pdfs tutorial',
      'ollama anythingllm rag',
      'chat with pdfs locally',
      'local rag setup 30 minutes',
      'private rag on laptop',
    ],
    leadAnswerBlock:
      '**Install Ollama, pull Qwen3 8B, install AnythingLLM, point it at Ollama, switch the embedding model to nomic-embed-text, add your PDFs to a workspace and ask questions. On a 16 GB RAM laptop, plan about 30 minutes; the model download is usually the longest step.**',
    quickAnswerTop: {
      en: {
        question: 'How do I build a local RAG system on my PDFs in 30 minutes?',
        answer:
          'Install Ollama (3 min), pull Qwen3 8B (about 7 min at 100 Mbps), install AnythingLLM (4 min), connect it to Ollama and switch the embedder to nomic-embed-text (3 min), add your PDFs (5 min), test queries (5 min) and set chunking (2 min). That is about 30 minutes on a 16 GB RAM laptop; the times are estimates and depend on your connection and hardware. With local providers selected, chats run without a cloud API.',
        bullets: [
          'Stack: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          'Hardware floor: 16 GB RAM, 20 GB free disk, modern CPU (any Apple Silicon, Ryzen 5000+, Intel 11th-gen+)',
          'Internet is needed for the app and model downloads; with local providers, the answers are generated on your own machine',
          'Works on macOS 14+, Windows 10 22H2+ or later, and Linux',
          'No code, no Python, no vector database setup — AnythingLLM ships LanceDB built-in',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'What You Will Build', anchor: '#stack-overview' },
      { label: 'Prerequisites', anchor: '#prerequisites' },
      { label: 'Step 1: Install Ollama (3 min)', anchor: '#step-1-install-ollama' },
      { label: 'Step 2: Pull Qwen3 8B (7 min)', anchor: '#step-2-pull-model' },
      { label: 'Step 3: Install AnythingLLM (4 min)', anchor: '#step-3-install-anythingllm' },
      { label: 'Step 4: Configure Embedding Model (3 min)', anchor: '#step-4-configure-embedding' },
      { label: 'Step 5: Upload First PDFs (5 min)', anchor: '#step-5-upload-pdfs' },
      { label: 'Step 6: Test Queries (5 min)', anchor: '#step-6-test-queries' },
      { label: 'Step 7: Tune Chunk Size (2 min)', anchor: '#step-7-tune-chunks' },
      { label: 'Sample Queries and Expected Answers', anchor: '#sample-queries' },
      { label: 'Troubleshooting', anchor: '#troubleshooting' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Stack:** Ollama runs the LLM, AnythingLLM owns the UI + vector store, Qwen3 8B Q4_K_M answers, nomic-embed-text-v1.5 retrieves.',
          '**Time:** about 30 minutes in total (estimate). The longest single step is usually the 5.2 GB model download: about 7 minutes at 100 Mbps, about 14 minutes at 50 Mbps.',
          '**Hardware:** 16 GB RAM is the practical floor. 8 GB works only with Phi-4 Mini and small document sets — see the alternative model section.',
          '**Privacy:** With Ollama, the built-in vector store and a local embedder, your PDFs and prompts are processed on your machine. AnythingLLM sends anonymous usage telemetry by default; you can turn it off under Privacy in the settings.',
          '**No code:** Zero Python, zero terminal beyond the two Ollama commands. AnythingLLM is a desktop app with drag-and-drop document import.',
          '**Change the default embedder:** AnythingLLM starts with all-MiniLM-L6-v2, a small model trained mainly on English. Step 4 switches to nomic-embed-text-v1.5.',
          '**Raise the chunk overlap:** AnythingLLM counts chunks in characters, with a documented default of 1,000 characters and 20 overlap. For PDFs, 200 overlap is a reasonable starting point. See Step 7.',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: 'What You Will Build',
        content:
          '**A self-contained desktop RAG system: a chat window where you drop PDFs and ask questions about them.** Four open-source pieces, all free, all running on your laptop:',
        items: [
          '**Ollama** — local LLM runtime. Manages model files, exposes an OpenAI-compatible API on localhost:11434. Provides the answer model.',
          '**Qwen3 8B (Q4_K_M)** — an 8B-parameter chat model from the Qwen team at Alibaba, quantized to a 5.2 GB download. It writes the answers.',
          '**AnythingLLM Desktop** — the interface, vector store and RAG pipeline. It ships LanceDB built in, reads PDF, DOCX, TXT, Markdown and EPUB files, and can use Ollama as its LLM provider. This guide was checked against the v1.21.0 documentation.',
          '**nomic-embed-text-v1.5** — the embedding model, a 274 MB download with 768-dimensional vectors, run through Ollama.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A local RAG system is four pieces — a runtime (Ollama), an answer model (Qwen3 8B), a UI plus vector store (AnythingLLM) and an embedding model (nomic-embed-text-v1.5) — connected on one machine, with no cloud model API needed.',
          },
          {
            type: 'plain-terms',
            text: 'Add a PDF, ask a question, get an answer with its source passages. The four pieces split the work: Ollama runs the models, Qwen3 8B writes the answer, AnythingLLM handles chunks and vectors, and nomic-embed-text-v1.5 turns text into the vectors used for retrieval. All four are free to download.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'AnythingLLM also includes its own local model runtime and a built-in embedder, so it works without Ollama. This guide uses Ollama for both: you set that up in Step 4.',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'What You Need Before You Start',
        content:
          '**A computer with 16 GB RAM, 20 GB free disk, an internet connection for the downloads, and about 30 minutes.** Ollama needs macOS 14 or newer, Windows 10 22H2 or newer, or Linux. AnythingLLM Desktop 1.21.0 needs macOS 13.3 or newer.',
        items: [
          '**RAM:** 16 GB is the practical floor for Qwen3 8B Q4 + AnythingLLM + your usual desktop apps. 8 GB works with Phi-4 Mini Q4 instead — see Step 2 alternatives.',
          '**Disk:** 20 GB free leaves headroom. Qwen3 8B is a 5.2 GB download, the embedding model 274 MB, plus both apps and the vector data for your documents.',
          '**Network:** the 5.2 GB model takes about 7 minutes at 100 Mbps, 14 minutes at 50 Mbps and 28 minutes at 25 Mbps.',
          '**Permissions:** Ollama on Windows installs without administrator rights. On macOS it may ask once to add the `ollama` command to your PATH; the Linux install script uses sudo.',
          '**Documents ready:** 5–20 PDFs to start. Anything larger works, but a small set is faster to test retrieval quality on.',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: 'Step 1: Install Ollama (3 min)',
        content:
          '**Download the Ollama installer for your OS from ollama.com/download and run it. The installer adds the `ollama` CLI to PATH and starts a background service.** No configuration choices to make.',
        items: [
          '**macOS:** download the `.dmg`, drag Ollama to Applications, launch once to install the CLI helper. The menu bar shows a llama icon when the service is running.',
          '**Windows:** download the `.exe`, run it, accept the defaults. Ollama runs as a background service after install — no separate launch needed.',
          '**Linux:** one-line install: `curl -fsSL https://ollama.com/install.sh | sh`. The script registers a systemd unit; start with `sudo systemctl start ollama`.',
          '**Verify:** open a terminal and run `ollama --version`. You should see a version string. If the command is not found, restart the terminal so it picks up the updated PATH.',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: 'If `ollama --version` works but later steps fail with "connection refused on localhost:11434", the background service did not auto-start. macOS: launch the app from Applications. Linux: `sudo systemctl start ollama`. Windows: open the Ollama tray icon.',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: 'Step 2: Pull Qwen3 8B (7 min)',
        content:
          '**Run `ollama pull qwen3:8b` in a terminal. This downloads the quantized 5.2 GB model and registers it with Ollama.** On a typical home connection this is the longest single step.',
        items: [
          '**Download size:** 5.2 GB (Q4_K_M). Expect about 7 minutes at 100 Mbps, 14 minutes at 50 Mbps and 28 minutes at 25 Mbps.',
          '**Watch progress:** Ollama prints a percentage and rate. The download resumes if it gets interrupted — re-run the same command.',
          '**Smoke-test the model:** after the pull finishes, run `ollama run qwen3:8b` and ask "What is 2+2?". Confirm you get a reasonable answer. Type `/bye` to exit.',
          '**Lower-RAM alternative:** with 8 GB RAM, run `ollama pull phi4-mini` (Phi-4 Mini, 2.5 GB download) and select that model in Step 4. Expect weaker answers on long documents.',
        ],
        codeBlock:
          '# Recommended for 16 GB RAM\nollama pull qwen3:8b\n\n# Alternative for 8 GB RAM\nollama pull phi4-mini\n\n# Quick smoke test (type /bye to exit)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Already have other Ollama models? `ollama list` shows them all. You can keep multiple models installed and switch between them in AnythingLLM\'s workspace settings.',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: 'Step 3: Install AnythingLLM Desktop (4 min)',
        content:
          '**Download AnythingLLM Desktop from [anythingllm.com](https://anythingllm.com), run the installer and open the app.** The desktop app needs no account for local use.',
        items: [
          '**macOS:** download the `.dmg`, drag AnythingLLM to Applications, launch. macOS may ask you to confirm the app is from a recognized developer; click "Open" in System Settings → Privacy if prompted.',
          '**Windows:** download the `.exe` installer and install for the current user only; the AnythingLLM docs advise against installing for all users. If Windows SmartScreen warns you, check that the file came from the official site before you continue.',
          '**Linux:** use the [official installer script](https://docs.anythingllm.com/installation-desktop/linux): `curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh`, then `chmod +x installer.sh` and `./installer.sh`. It downloads the AppImage and offers to create the AppArmor rule that Ubuntu needs.',
          '**First run:** follow the setup screens. When asked for an LLM provider you can pick Ollama right away, or change it later in the settings (Step 4).',
          '**Workspace creation:** when prompted, name the first workspace something descriptive ("research-papers", "contracts", "personal-notes"). Each workspace gets its own document collection and embedding store.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLM can pre-select its own built-in model provider. Check that the LLM provider is set to Ollama and `qwen3:8b` before you judge the answers.',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: 'Step 4: Wire AnythingLLM to Ollama and Switch the Embedder (3 min)',
        content:
          '**Open AnythingLLM Settings → LLM Preference. Pick "Ollama" as the provider, set the URL to `http://127.0.0.1:11434`, and select `qwen3:8b` from the model dropdown. Save. Then go to Embedding Preference and switch from the default to `nomic-embed-text` via Ollama.**',
        items: [
          '**LLM Preference panel:** Provider = Ollama, Endpoint = `http://127.0.0.1:11434`, Model = `qwen3:8b`. Click "Save Changes". A green checkmark confirms the connection.',
          '**Embedding Preference panel:** the default is the AnythingLLM built-in embedder (all-MiniLM-L6-v2). Run `ollama pull nomic-embed-text` in your terminal first (274 MB), then set the provider to Ollama, select `nomic-embed-text:latest` and save.',
          '**Re-embed warning:** if you already added documents under the old embedder, AnythingLLM will prompt you to re-embed them. On a fresh install you have no documents yet, so the prompt does not appear.',
          '**Vector DB:** leave at the default (LanceDB). It is local, file-backed, and needs zero configuration. Switch only if you specifically need PGVector or Qdrant.',
        ],
        codeBlock:
          '# Run this in your terminal before opening the Embedding Preference panel\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Why nomic-embed-text-v1.5? It is openly licensed (Apache 2.0), runs through Ollama and accepts longer input than the small default model. For alternatives, see the [embedding model comparison](/power-local-llm/best-embedding-models-local-rag).',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: 'Step 5: Upload Your First PDFs (5 min)',
        content:
          '**Open the document manager for your workspace, upload 5–20 PDFs, move them to the workspace and click "Save and Embed".** AnythingLLM extracts the text, splits it into chunks, embeds each chunk through Ollama and stores the vectors in LanceDB. Files dropped straight into the chat window are attached as full text instead of being embedded.',
        items: [
          '**Supported formats:** PDF, DOCX, TXT, MD, EPUB and web links. If a PDF has no text at all, AnythingLLM tries its built-in OCR; for poor scans, run your own OCR first (see troubleshooting).',
          '**Speed:** parsing and embedding time depends on your hardware, the page count and whether OCR runs. Start with a few files and check the results before you add a large folder.',
          '**RAM during embedding:** Ollama loads the embedding model (~274 MB) on first request and keeps it cached. Subsequent embeds reuse the cache.',
          '**"Move to Workspace":** after upload, AnythingLLM places documents in a "limbo" pool. You must explicitly click "Move to Workspace" → "Save and Embed" to make them queryable. This two-step flow is intentional — it lets you preview before paying the embedding cost.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Scanned PDFs can carry a garbled text layer. The file looks fine on screen, but the extracted text is nonsense, and then retrieval fails. Run `pdftotext file.pdf -` (from poppler-utils) to see what the text layer really contains.',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: 'Step 6: Test Queries (5 min)',
        content:
          '**Type a question in the workspace chat. AnythingLLM embeds the question, retrieves the best-matching chunks from LanceDB, adds them to the prompt, sends it to Ollama and shows the answer.** How long this takes depends on your hardware and the model.',
        items: [
          '**Start with a fact-recall query:** "What does [specific term from one of your PDFs] mean?" — this tests retrieval grounding. The answer should cite the PDF and quote the exact phrasing.',
          '**Then a synthesis query:** "Summarize the main argument of [author/document title]." — this tests how well the model integrates multiple chunks.',
          '**Then a comparison query** (only if your PDFs contain comparable content): "Compare how [doc A] and [doc B] handle [topic]." — this tests cross-document retrieval.',
          '**Inspect citations:** AnythingLLM shows the source chunks beneath each answer. Click them to verify the model is grounding on the right passages. If the citations are off-topic, retrieval is broken — see Step 7.',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: 'Step 7: Tune Chunk Size (2 min)',
        content:
          '**Open Settings → AI Providers → Text Splitter & Chunking. Keep Text Chunk Size at 1000, raise Text Chunk Overlap from 20 to 200, and save. Then remove your documents from the workspace and embed them again.** Both values are in characters, not tokens.',
        items: [
          '**Why more overlap:** a sentence that is cut at a chunk boundary is then more likely to appear in full in one of the two chunks. A chunk of 1,000 characters is roughly 250 tokens of English text.',
          '**Re-embedding:** new splitting settings apply only to documents embedded after the change. Existing documents keep their old chunks until you remove and embed them again.',
          '**Max Context Snippets:** in the workspace settings under Vector Database; the default is 4. Try 6–8 if answers miss details, or 2–3 if unrelated chunks distract the model.',
          '**Prompt template:** AnythingLLM exposes the system prompt under Workspace → Chat Settings → Prompt. The default is fine; tune only if you have a specific failure mode.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Test before and after: ask the same 5 questions and compare. Change one setting at a time. The [AnythingLLM text splitting docs](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting) explain both values.',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: 'What Should the Answers Actually Look Like?',
        content:
          '**A correctly-tuned local RAG system answers fact-recall questions verbatim from the source, synthesizes when asked, and cites the chunks it used.** Three example queries on a research-paper workspace, with what a healthy system returns:',
        rows: [
          {
            'Query type': 'Fact recall',
            'Example': 'What sample size did Smith et al. 2024 use?',
            'Healthy answer pattern': 'Direct quote from the methods section + citation to the chunk',
            'Failure pattern': 'Generic answer ("typically researchers use 100–500 participants") with no quote',
          },
          {
            'Query type': 'Synthesis',
            'Example': 'Summarize the main contribution of this paper.',
            'Healthy answer pattern': '3–5 sentences pulling from abstract + conclusion chunks',
            'Failure pattern': 'Restates the title or quotes one sentence from the abstract',
          },
          {
            'Query type': 'Cross-document',
            'Example': 'How do Smith and Jones disagree on chunk overlap?',
            'Healthy answer pattern': 'Quotes from both papers with explicit attribution',
            'Failure pattern': 'Cites only one paper, or invents a disagreement that is not in the chunks',
          },
        ],
        columns: ['Query type', 'Example', 'Healthy answer pattern', 'Failure pattern'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A healthy local RAG answer quotes the source chunk verbatim for fact recall, synthesises across chunks for summary questions, and cites the specific chunk IDs it used — generic answers without quotes signal a retrieval problem, not a model problem.',
          },
          {
            type: 'plain-terms',
            text: 'If the answer reads like "typically researchers use 100-500 participants" instead of "Smith et al. used 287 participants (Methods, p.4)", retrieval is broken and the model is winging it from training data. Fix retrieval first (chunk size, embedder, similarity threshold) before changing the answer model.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Use these three query patterns as your test set after every retrieval-config change. If fact-recall still misses but synthesis works, your chunks are too coarse. If synthesis misses but fact-recall works, your top-k is too low. The pattern of what fails tells you which knob to turn.',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-en.svg',
        imageCaption: '3 RAG query types: Fact Recall (direct quote + citation = healthy; generic answer = broken retrieval), Synthesis (3–5 sentences from abstract + conclusion = healthy), Cross-Document (quotes from both papers = healthy; cites one or invents = broken). Green = healthy, red = fix retrieval first.',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: 'When Something Breaks: Six Common Failure Modes and Fixes',
        content:
          '**Most failures fall into one of six categories. Match the symptom to the row, apply the fix.**',
        rows: [
          {
            'Symptom': 'AnythingLLM shows "Cannot connect to Ollama"',
            'Likely cause': 'Ollama service not running, or wrong endpoint',
            'Fix': 'Run `ollama serve` (or restart the app/service). Confirm endpoint is `http://127.0.0.1:11434`, not `localhost:11434` on Windows where the alias sometimes fails.',
          },
          {
            'Symptom': 'Model pull stalls at 0% or 99%',
            'Likely cause': 'CDN edge issue or disk full',
            'Fix': 'Cancel with Ctrl+C, run `df -h` to confirm disk space, then re-run the same `ollama pull` — Ollama resumes from the last byte.',
          },
          {
            'Symptom': 'Embedding step appears to hang',
            'Likely cause': 'Ollama loading the embedding model for the first time',
            'Fix': 'Wait a minute: the first request has to load the model into memory. If nothing happens, check that Ollama is running.',
          },
          {
            'Symptom': 'Retrieval returns chunks unrelated to the query',
            'Likely cause': 'Weak match between question and chunks: default embedder, little overlap',
            'Fix': 'Apply Step 4 (nomic-embed-text) and Step 7 (overlap 200), then remove and re-embed the documents.',
          },
          {
            'Symptom': 'Answers are short, generic, or refuse to engage with the source',
            'Likely cause': 'A different LLM is still selected, or too little context is retrieved',
            'Fix': 'Confirm LLM Preference shows `qwen3:8b`. Bump top-K from 4 to 6.',
          },
          {
            'Symptom': 'Scanned-image PDFs upload but produce empty chunks',
            'Likely cause': 'The PDF is a scan and the built-in OCR failed or produced poor text',
            'Fix': 'Run OCR yourself with [OCRmyPDF](https://ocrmypdf.readthedocs.io): `ocrmypdf input.pdf output.pdf`. Then upload the new file.',
          },
        ],
        columns: ['Symptom', 'Likely cause', 'Fix'],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'What if Ollama fails to install?',
            a: 'Check the system requirements first: Ollama needs macOS 14 or newer or Windows 10 22H2 or newer. Download only from [ollama.com/download](https://ollama.com/download). On Linux the install script needs sudo; without it, follow the [manual install instructions](https://docs.ollama.com/linux).',
          },
          {
            q: 'Why is the embedding step slow?',
            a: 'The first embed of a session is slow because Ollama has to load the embedding model into memory. Later runs are faster. If it stays very slow, close other apps to free RAM, and check whether OCR is running on scanned files.',
          },
          {
            q: 'How many PDFs can I upload at once?',
            a: 'You can select many files at once. How many work well depends on your RAM, disk and patience during parsing, so add them in batches. For large collections, see the guide on [chatting with 1000 PDFs locally](/power-local-llm/chat-with-1000-pdfs-locally).',
          },
          {
            q: 'Can I use this for password-protected PDFs?',
            a: 'Remove the password first, for example with `qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf` (qpdf is free), then upload the new file. AnythingLLM stores the extracted text on your disk, so delete the unprotected copy and protect the storage folder if the content is sensitive.',
          },
          {
            q: 'What if my retrieval returns wrong chunks?',
            a: 'Try these in order: switch to nomic-embed-text (Step 4), raise the chunk overlap to 200 and re-embed (Step 7), then raise Max Context Snippets from 4 to 6. If results are still off, clean up the documents, for example by removing repeated headers or splitting very long PDFs into chapters.',
          },
          {
            q: 'Should I use a different model than Qwen3 8B?',
            a: 'Qwen3 8B is a sensible starting point for 16 GB of RAM. With 8 GB, use Phi-4 Mini (2.5 GB download). With 24 GB or more, you can try a larger model such as `qwen3:14b`. For non-English documents, test a multilingual embedding model too, because the embedder decides which passages are found.',
          },
          {
            q: 'How do I update the model later?',
            a: 'Run `ollama pull qwen3:8b` again to get the latest build, then restart AnythingLLM so it re-detects the model version. To switch to a different model entirely, run `ollama pull <new-model>` then change the LLM Preference dropdown in AnythingLLM Settings — no re-embedding needed because embeddings depend only on the embedder, not the answer model.',
          },
          {
            q: 'Can I move this to a different computer?',
            a: 'Yes. Ollama models are in `~/.ollama/models` on macOS, `%USERPROFILE%\\.ollama\\models` on Windows and usually `/usr/share/ollama/.ollama/models` on Linux with the system service. AnythingLLM Desktop data is in `~/Library/Application Support/anythingllm-desktop/storage` (macOS), `%APPDATA%\\anythingllm-desktop\\storage` (Windows) or `~/.config/anythingllm-desktop/storage` (Linux). Close both apps, copy the folders and install the same app versions on the new machine.',
          },
          {
            q: 'Does this work if my PDFs are scanned images?',
            a: 'Often yes. AnythingLLM tries its built-in OCR when a PDF contains no text. If the result is poor, or the file has a broken text layer, process it first with `ocrmypdf --force-ocr input.pdf output.pdf` ([OCRmyPDF](https://ocrmypdf.readthedocs.io) is open source and uses Tesseract; add languages with `-l eng+deu`).',
          },
          {
            q: 'How do I back up my document database?',
            a: 'Close AnythingLLM and copy its storage folder to a backup drive: `~/Library/Application Support/anythingllm-desktop/storage` on macOS, `%APPDATA%\\anythingllm-desktop\\storage` on Windows, `~/.config/anythingllm-desktop/storage` on Linux. It holds the parsed documents, the vector database and the app database with your chats. Since version 1.21.0 you can also move this folder under Settings → Admin → General Settings.',
          },
          {
            q: 'Why is my local PDF RAG not working or ignoring my document?',
            a: 'Check four things. 1) The file is embedded in the workspace, not only attached to one chat. 2) The extracted text is readable; scans can produce nonsense. 3) The document similarity threshold in the workspace settings is not too strict (try a lower value). 4) The embedder matches your language: the built-in default is trained mainly on English. After changing the embedder or chunk settings, embed the documents again.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI: Best Local RAG](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — for readers who want to evaluate alternatives before committing to AnythingLLM.',
          '[Best Embedding Models for Local RAG in 2026](/power-local-llm/best-embedding-models-local-rag) — for readers wanting better retrieval than nomic-embed-text.',
          '[Best Local AI Apps With Built-In RAG: 3 Picks to Chat With Your Files](/power-local-llm/local-ai-app-with-built-in-rag) — for readers who realize they want even simpler than AnythingLLM.',
          '[RAG Explained: How to Ground AI Answers in Real Data (2026)](/prompt-engineering/rag-explained) — concept authority on what RAG is and why each component matters.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — hardware sizing reference if you are choosing the laptop, not just the software.',
          '[Power Local LLM Hub](/power-local-llm) — full guide library for the cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'headline': 'Build Local RAG on Your PDFs in 30 Minutes (Ollama + AnythingLLM)',
      'description':
        'Build a local RAG chat for your PDFs in about 30 minutes: install Ollama and AnythingLLM, pick an embedder, set chunking, fix common failures.',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'url': 'https://www.promptquorum.com/about',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'Local RAG' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'Build Local RAG on Your PDFs in 30 Minutes',
          'item': 'https://www.promptquorum.com/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-de.webp',
    title: 'Lokales RAG auf deinen PDFs in 30 Minuten (Ollama + AnythingLLM)',
    seoTitle: 'Ollama + PDF: Lokales RAG mit AnythingLLM 2026',
    intro:
      'Eine Schritt-für-Schritt-Anleitung zu einem persönlichen RAG-System auf einem Laptop mit 16 GB RAM. Stack: Ollama, Qwen3 8B, AnythingLLM, nomic-embed-text. Plane etwa 30 Minuten von der Installation bis zum Chat mit deinen PDFs ein.',
    metaDescription:
      'Chatte in etwa 30 Minuten lokal mit deinen PDFs: Ollama und AnythingLLM installieren, Embedder wählen, Chunking einstellen, typische Fehler beheben.',
    twitterDescription:
      'In etwa 30 Minuten auf dem Laptop mit eigenen PDFs chatten: Ollama, Qwen3 8B, AnythingLLM und nomic-embed-text, Schritt für Schritt.',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['16 GB RAM Laptop', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: 'Entwickler und Power User, die ein funktionsfähiges persönliches RAG-System auf ihrem Laptop benötigen, ohne auf eine Cloud-API angewiesen zu sein.',
    readTime: '12 Min. Lesezeit',
    educationalLevel: 'Beginner',
    primaryTerm: 'lokales RAG auf PDFs',
    targetKeywords: [
      'lokales rag pdf tutorial',
      'ollama anythingllm rag',
      'chat mit pdfs lokal',
      'lokales rag setup 30 minuten',
      'privates rag auf laptop',
    ],
    leadAnswerBlock:
      '**Installiere Ollama, lade Qwen3 8B, installiere AnythingLLM, verbinde es mit Ollama, wechsle das Embedding-Modell zu nomic-embed-text, füge deine PDFs einem Workspace hinzu und stelle Fragen. Plane auf einem Laptop mit 16 GB RAM etwa 30 Minuten ein; meist dauert der Modell-Download am längsten.**',
    quickAnswerTop: {
      de: {
        question: 'Wie baue ich ein lokales RAG-System für meine PDFs in 30 Minuten?',
        answer:
          'Ollama installieren (3 Min.), Qwen3 8B laden (ca. 7 Min. bei 100 Mbit/s), AnythingLLM installieren (4 Min.), mit Ollama verbinden und den Embedder auf nomic-embed-text umstellen (3 Min.), PDFs hinzufügen (5 Min.), Testfragen stellen (5 Min.) und das Chunking einstellen (2 Min.). Das sind etwa 30 Minuten auf einem Laptop mit 16 GB RAM; die Zeiten sind Schätzungen und hängen von Leitung und Hardware ab. Mit lokalen Anbietern läuft der Chat ohne Cloud-API.',
        bullets: [
          'Stack: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          'Hardware-Minimum: 16 GB RAM, 20 GB freier Speicher, moderner CPU (jede Apple Silicon, Ryzen 5000+, Intel 11. Gen+)',
          'Internet brauchst du für die Downloads von App und Modellen; mit lokalen Anbietern entstehen die Antworten auf deinem Rechner',
          'Läuft unter macOS 14+, Windows 10 22H2 oder neuer und Linux',
          'Kein Code, kein Python, keine Vector-Database-Einrichtung — AnythingLLM bringt LanceDB eingebaut mit',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Was du bauen wirst', anchor: '#stack-overview' },
      { label: 'Voraussetzungen', anchor: '#prerequisites' },
      { label: 'Schritt 1: Ollama installieren (3 Min.)', anchor: '#step-1-install-ollama' },
      { label: 'Schritt 2: Qwen3 8B ziehen (7 Min.)', anchor: '#step-2-pull-model' },
      { label: 'Schritt 3: AnythingLLM installieren (4 Min.)', anchor: '#step-3-install-anythingllm' },
      { label: 'Schritt 4: Embedding-Modell konfigurieren (3 Min.)', anchor: '#step-4-configure-embedding' },
      { label: 'Schritt 5: Erste PDFs hochladen (5 Min.)', anchor: '#step-5-upload-pdfs' },
      { label: 'Schritt 6: Queries testen (5 Min.)', anchor: '#step-6-test-queries' },
      { label: 'Schritt 7: Chunk-Größe abstimmen (2 Min.)', anchor: '#step-7-tune-chunks' },
      { label: 'Beispiel-Queries und erwartete Antworten', anchor: '#sample-queries' },
      { label: 'Fehlerbehebung', anchor: '#troubleshooting' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Weiterführende Literatur', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Stack:** Ollama führt das LLM aus, AnythingLLM besitzt die UI + Vector Store, Qwen3 8B Q4_K_M antwortet, nomic-embed-text-v1.5 ruft ab.',
          '**Zeit:** insgesamt etwa 30 Minuten (Schätzung). Am längsten dauert meist der Download des 5,2-GB-Modells: ca. 7 Minuten bei 100 Mbit/s, ca. 14 Minuten bei 50 Mbit/s.',
          '**Hardware:** 16 GB RAM ist die praktische Untergrenze. 8 GB funktioniert nur mit Phi-4 Mini und kleinen Dokumentmengen — siehe den Abschnitt Alternative Modelle.',
          '**Datenschutz:** Mit Ollama, dem integrierten Vektorspeicher und einem lokalen Embedder werden deine PDFs und Eingaben auf deinem Rechner verarbeitet. AnythingLLM sendet standardmäßig anonyme Nutzungs-Telemetrie; du kannst sie in den Einstellungen unter Privacy abschalten.',
          '**Kein Code:** Null Python, null Terminal außer die zwei Ollama-Befehle. AnythingLLM ist eine Desktop-App mit Drag-and-Drop-Dokumentimport.',
          '**Standard-Embedder wechseln:** AnythingLLM startet mit all-MiniLM-L6-v2, einem kleinen, vor allem auf Englisch trainierten Modell. Schritt 4 stellt auf nomic-embed-text-v1.5 um.',
          '**Chunk-Überlappung erhöhen:** AnythingLLM misst Chunks in Zeichen; dokumentierter Standard sind 1.000 Zeichen mit 20 Zeichen Überlappung. Für PDFs ist eine Überlappung von 200 ein vernünftiger Startwert. Siehe Schritt 7.',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: 'Was du bauen wirst',
        content:
          '**Ein eigenständiges Desktop-RAG-System: ein Chat-Fenster, in das du PDFs ziehst und Fragen dazu stellst.** Vier Open-Source-Komponenten, alle kostenlos, alle auf deinem Laptop:',
        items: [
          '**Ollama** — lokale LLM-Laufzeit. Verwaltet Model-Dateien, stellt eine OpenAI-kompatible API auf localhost:11434 bereit. Liefert das Antwortmodell.',
          '**Qwen3 8B (Q4_K_M)** — ein Chat-Modell mit 8 Milliarden Parametern vom Qwen-Team bei Alibaba, quantisiert als 5,2-GB-Download. Es schreibt die Antworten.',
          '**AnythingLLM Desktop** — Oberfläche, Vektorspeicher und RAG-Pipeline. LanceDB ist eingebaut, es liest PDF, DOCX, TXT, Markdown und EPUB und kann Ollama als LLM-Anbieter nutzen. Diese Anleitung wurde mit der Dokumentation zu v1.21.0 abgeglichen.',
          '**nomic-embed-text-v1.5** — das Embedding-Modell, 274 MB Download, Vektoren mit 768 Dimensionen, läuft über Ollama.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ein lokales RAG-System besteht aus vier Teilen — Laufzeit (Ollama), Antwortmodell (Qwen3 8B), Oberfläche mit Vektorspeicher (AnythingLLM) und Embedding-Modell (nomic-embed-text-v1.5) — auf einem Rechner verbunden, ohne dass eine Cloud-Modell-API nötig ist.',
          },
          {
            type: 'plain-terms',
            text: 'PDF hinzufügen, Frage stellen, Antwort mit Quellstellen erhalten. Die vier Bausteine teilen sich die Arbeit: Ollama führt die Modelle aus, Qwen3 8B schreibt die Antwort, AnythingLLM verwaltet Chunks und Vektoren, nomic-embed-text-v1.5 wandelt Text in die Vektoren für die Suche um. Alle vier kann man kostenlos herunterladen.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'AnythingLLM bringt auch eine eigene lokale Modell-Laufzeit und einen eingebauten Embedder mit und funktioniert ohne Ollama. Diese Anleitung nutzt Ollama für beides; das richtest du in Schritt 4 ein.',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Was du vor dem Start brauchst',
        content:
          '**Ein Rechner mit 16 GB RAM, 20 GB freiem Speicher, Internet für die Downloads und etwa 30 Minuten.** Ollama braucht macOS 14 oder neuer, Windows 10 22H2 oder neuer oder Linux. AnythingLLM Desktop 1.21.0 braucht macOS 13.3 oder neuer.',
        items: [
          '**RAM:** 16 GB ist die praktische Untergrenze für Qwen3 8B Q4 + AnythingLLM + deine üblichen Desktop-Apps. 8 GB funktioniert mit Phi-4 Mini Q4 stattdessen — siehe Schritt-2-Alternativen.',
          '**Speicherplatz:** 20 GB frei lassen Reserve. Qwen3 8B ist ein 5,2-GB-Download, das Embedding-Modell 274 MB, dazu beide Apps und die Vektordaten deiner Dokumente.',
          '**Netzwerk:** Das 5,2-GB-Modell dauert ca. 7 Minuten bei 100 Mbit/s, 14 Minuten bei 50 Mbit/s und 28 Minuten bei 25 Mbit/s.',
          '**Berechtigungen:** Ollama installiert sich unter Windows ohne Administratorrechte. Unter macOS fragt es eventuell einmal, ob der Befehl `ollama` in den PATH aufgenommen werden darf; das Linux-Installationsskript nutzt sudo.',
          '**Dokumente bereit:** 5–20 PDFs zum Starten. Alles Größere funktioniert, aber eine kleine Menge ist schneller zum Testen der Abruf-Qualität.',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: 'Schritt 1: Ollama installieren (3 Min.)',
        content:
          '**Lade das Ollama-Installationsprogramm für dein OS von ollama.com/download herunter und führe es aus. Das Installationsprogramm fügt die `ollama`-CLI zu PATH hinzu und startet einen Hintergrund-Service.** Es gibt keine Konfigurationswahlmöglichkeiten.',
        items: [
          '**macOS:** lade die `.dmg` herunter, ziehe Ollama in Programme, starte es einmal um den CLI-Helper zu installieren. Die Menüleiste zeigt ein Lama-Icon wenn der Service läuft.',
          '**Windows:** lade die `.exe` herunter, führe sie aus, akzeptiere die Standardeinstellungen. Ollama läuft als Hintergrund-Service nach der Installation — kein separater Start benötigt.',
          '**Linux:** Einzeiler-Installation: `curl -fsSL https://ollama.com/install.sh | sh`. Das Skript registriert eine systemd-Unit; starten mit `sudo systemctl start ollama`.',
          '**Überprüfen:** Öffne ein Terminal und führe `ollama --version` aus. Du solltest eine Versionsnummer sehen. Falls der Befehl nicht gefunden wird, starte das Terminal neu, damit es den aktualisierten PATH aufgreift.',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: 'Falls `ollama --version` funktioniert, aber spätere Schritte mit "Verbindung abgelehnt auf localhost:11434" fehlschlagen, wurde der Hintergrund-Service nicht auto-gestartet. macOS: starte die App aus Programme. Linux: `sudo systemctl start ollama`. Windows: öffne das Ollama-Tray-Icon.',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: 'Schritt 2: Qwen3 8B ziehen (7 Min.)',
        content:
          '**Führe `ollama pull qwen3:8b` im Terminal aus. Das lädt das quantisierte Modell (5,2 GB) und registriert es in Ollama.** Bei einem normalen Heimanschluss ist das der längste Einzelschritt.',
        items: [
          '**Downloadgröße:** 5,2 GB (Q4_K_M). Rechne mit ca. 7 Minuten bei 100 Mbit/s, 14 Minuten bei 50 Mbit/s und 28 Minuten bei 25 Mbit/s.',
          '**Fortschritt beobachten:** Ollama druckt einen Prozentsatz und eine Rate. Der Download wird fortgesetzt, wenn er unterbrochen wird — führe denselben Befehl erneut aus.',
          '**Smoke-Test des Modells:** Nach dem Download-Abschluss, führe `ollama run qwen3:8b` aus und frage "Was ist 2+2?". Bestätige, dass du eine angemessene Antwort bekommst. Gib `/bye` ein um zu beenden.',
          '**Alternative bei wenig RAM:** Mit 8 GB RAM führe `ollama pull phi4-mini` aus (Phi-4 Mini, 2,5 GB Download) und wähle dieses Modell in Schritt 4. Bei langen Dokumenten sind die Antworten schwächer.',
        ],
        codeBlock:
          '# Empfohlen für 16 GB RAM\nollama pull qwen3:8b\n\n# Alternative für 8 GB RAM\nollama pull phi4-mini\n\n# Schneller Smoke-Test (gib /bye ein zum Beenden)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Hast du bereits andere Ollama-Modelle? `ollama list` zeigt sie alle. Du kannst mehrere Modelle installiert behalten und zwischen ihnen in AnythingLLMs Workspace-Einstellungen wechseln.',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: 'Schritt 3: AnythingLLM Desktop installieren (4 Min.)',
        content:
          '**Lade AnythingLLM Desktop von [anythingllm.com](https://anythingllm.com), führe das Installationsprogramm aus und öffne die App.** Für die lokale Nutzung braucht die Desktop-App kein Konto.',
        items: [
          '**macOS:** lade die `.dmg` herunter, ziehe AnythingLLM in Programme, starten. macOS könnte dich auffordern, zu bestätigen, dass die App von einem bekannten Entwickler ist; klicke "Öffnen" in Systemeinstellungen → Datenschutz, falls aufgefordert.',
          '**Windows:** den `.exe`-Installer laden und nur für den aktuellen Benutzer installieren; die AnythingLLM-Dokumentation rät von der Installation für alle Benutzer ab. Warnt Windows SmartScreen, prüfe vor dem Fortfahren, dass die Datei von der offiziellen Seite stammt.',
          '**Linux:** nutze das [offizielle Installationsskript](https://docs.anythingllm.com/installation-desktop/linux): `curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh`, dann `chmod +x installer.sh` und `./installer.sh`. Es lädt das AppImage und bietet an, die unter Ubuntu nötige AppArmor-Regel anzulegen.',
          '**Erster Start:** folge den Einrichtungsbildschirmen. Als LLM-Anbieter kannst du gleich Ollama wählen oder das später in den Einstellungen ändern (Schritt 4).',
          '**Workspace-Erstellung:** Wenn aufgefordert, benenne deinen ersten Workspace aussagekräftig ("Forschungspapiere", "Verträge", "Persönliche Notizen"). Jeder Workspace bekommt seine eigene Dokumentsammlung und Embedding-Store.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLM kann den eigenen eingebauten Modellanbieter vorauswählen. Prüfe, dass als LLM-Anbieter Ollama mit `qwen3:8b` eingestellt ist, bevor du die Antworten bewertest.',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: 'Schritt 4: AnythingLLM mit Ollama verbinden und den Embedder wechseln (3 Min.)',
        content:
          '**Öffne AnythingLLM Einstellungen → LLM-Präferenz. Wähle "Ollama" als Provider, stelle die URL auf `http://127.0.0.1:11434` und wähle `qwen3:8b` aus dem Model-Dropdown. Speichern. Dann gehe zu Embedding-Präferenz und wechsle vom Standard zu `nomic-embed-text` via Ollama.**',
        items: [
          '**LLM-Präferenz-Panel:** Provider = Ollama, Endpoint = `http://127.0.0.1:11434`, Model = `qwen3:8b`. Klicke "Änderungen speichern". Ein grünes Häkchen bestätigt die Verbindung.',
          '**Bereich Embedding Preference:** Standard ist der eingebaute Embedder von AnythingLLM (all-MiniLM-L6-v2). Führe zuerst `ollama pull nomic-embed-text` im Terminal aus (274 MB), stelle dann den Anbieter auf Ollama, wähle `nomic-embed-text:latest` und speichere.',
          '**Re-Embedding-Warnung:** Falls du bereits Dokumente mit dem alten Embedder hinzugefügt hast, wird AnythingLLM dich auffordern, sie erneut zu embedden. Bei einer Neuinstallation hast du noch keine Dokumente, also wird die Aufforderung nicht angezeigt.',
          '**Vector DB:** auf Standard belassen (LanceDB). Es ist lokal, datei-gestützt und braucht keine Konfiguration. Wechsle nur wenn du speziell PGVector oder Qdrant brauchst.',
        ],
        codeBlock:
          '# Führe dies in deinem Terminal aus, bevor du das Embedding-Präferenz-Panel öffnest\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Warum nomic-embed-text-v1.5? Es ist offen lizenziert (Apache 2.0), läuft über Ollama und verarbeitet längere Eingaben als das kleine Standardmodell. Alternativen findest du im [Vergleich der Embedding-Modelle](/de/power-local-llm/best-embedding-models-local-rag).',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: 'Schritt 5: Deine ersten PDFs hochladen (5 Min.)',
        content:
          '**Öffne die Dokumentverwaltung deines Workspace, lade 5–20 PDFs hoch, verschiebe sie in den Workspace und klicke auf „Save and Embed“.** AnythingLLM extrahiert den Text, zerlegt ihn in Chunks, erzeugt über Ollama die Embeddings und speichert die Vektoren in LanceDB. Dateien, die du direkt ins Chatfenster ziehst, werden als Volltext angehängt statt eingebettet.',
        items: [
          '**Formate:** PDF, DOCX, TXT, MD, EPUB und Weblinks. Enthält ein PDF gar keinen Text, versucht AnythingLLM die eingebaute Texterkennung (OCR); bei schlechten Scans führe vorher eigenes OCR aus (siehe Fehlerbehebung).',
          '**Dauer:** Parsen und Einbetten hängen von Hardware, Seitenzahl und OCR ab. Beginne mit wenigen Dateien und prüfe die Ergebnisse, bevor du einen großen Ordner hinzufügst.',
          '**RAM während des Embeddens:** Ollama lädt das Embedding-Modell (~274 MB) beim ersten Request und hält es gecacht. Nachfolgende Embeds verwenden den Cache wieder.',
          '**"In Workspace verschieben":** Nach dem Upload platziert AnythingLLM Dokumente in einem "Limbo"-Pool. Du musst explizit "In Workspace verschieben" → "Speichern und Embedden" klicken um sie abfragbar zu machen. Dieser zwei-Schritt-Fluss ist absichtlich — er lässt dich eine Vorschau machen, bevor du die Embedding-Kosten zahlst.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Gescannte PDFs können eine fehlerhafte Textebene haben. Auf dem Bildschirm sieht die Datei gut aus, der extrahierte Text ist aber Unsinn, und die Suche scheitert. Mit `pdftotext file.pdf -` (aus poppler-utils) siehst du, was wirklich in der Textebene steht.',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: 'Schritt 6: Queries testen (5 Min.)',
        content:
          '**Stelle im Workspace-Chat eine Frage. AnythingLLM bettet die Frage ein, holt die passendsten Chunks aus LanceDB, fügt sie in den Prompt ein, schickt ihn an Ollama und zeigt die Antwort.** Wie lange das dauert, hängt von Hardware und Modell ab.',
        items: [
          '**Starten mit einer Fakten-Abruf-Query:** "Was bedeutet [spezifischer Term aus einem deiner PDFs]?" — das testet Abruf-Fundierung. Die Antwort sollte die PDF zitieren und die exakte Phrasing anführen.',
          '**Dann eine Synthese-Query:** "Fasse das Hauptargument von [Autor/Dokumenttitel] zusammen." — das testet wie gut das Modell mehrere Chunks integriert.',
          '**Dann eine Vergleichs-Query** (nur wenn deine PDFs vergleichbaren Inhalt enthalten): "Vergleiche wie [doc A] und [doc B] [Thema] behandeln." — das testet Document-übergreifenden Abruf.',
          '**Quellenangaben überprüfen:** AnythingLLM zeigt die Quell-Chunks unter jeder Antwort. Klicke sie um zu überprüfen, dass das Modell auf den richtigen Passagen gründet. Falls die Quellenangaben irrelevant sind, ist Abruf kaputt — siehe Schritt 7.',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: 'Schritt 7: Chunk-Größe abstimmen (2 Min.)',
        content:
          '**Öffne Settings → AI Providers → Text Splitter & Chunking. Lass Text Chunk Size auf 1000, erhöhe Text Chunk Overlap von 20 auf 200 und speichere. Entferne dann die Dokumente aus dem Workspace und bette sie neu ein.** Beide Werte zählen Zeichen, nicht Tokens.',
        items: [
          '**Warum mehr Überlappung:** Ein an der Chunk-Grenze zerschnittener Satz steht dann eher vollständig in einem der beiden Chunks. 1.000 Zeichen entsprechen bei englischem Text grob 250 Tokens.',
          '**Neu einbetten:** Neue Einstellungen gelten nur für Dokumente, die danach eingebettet werden. Vorhandene behalten ihre alten Chunks, bis du sie entfernst und neu einbettest.',
          '**Max Context Snippets:** in den Workspace-Einstellungen unter Vector Database, Standard ist 4. Probiere 6–8, wenn Details fehlen, oder 2–3, wenn unpassende Chunks das Modell ablenken.',
          '**Prompt-Vorlage:** AnythingLLM zeigt den Systemprompt unter Workspace → Chat-Einstellungen → Prompt. Der Standard ist gut; stimme nur ab falls du einen spezifischen Fehlermodus hast.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Teste vorher und nachher mit denselben 5 Fragen und ändere nur eine Einstellung auf einmal. Die [AnythingLLM-Dokumentation zum Text-Splitting](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting) erklärt beide Werte.',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: 'Wie sollten die Antworten tatsächlich aussehen?',
        content:
          '**Ein richtig abgestimmtes lokales RAG-System antwortet auf Fakten-Abruf-Fragen wörtlich aus der Quelle, synthetisiert wenn aufgefordert und zitiert die Chunks die es verwendet.** Drei Beispiel-Queries auf einem Forschungspapier-Workspace mit dem was ein gesundes System zurückgibt:',
        rows: [
          {
            'Query-Typ': 'Fakten-Abruf',
            'Beispiel': 'Welche Stichprobengröße verwendete Smith et al. 2024?',
            'Gesundes Antwortnuster': 'Direktes Zitat aus dem Methoden-Abschnitt + Quellenangabe zum Chunk',
            'Fehlermuster': 'Generische Antwort ("üblicherweise verwenden Forscher 100–500 Teilnehmer") ohne Zitat',
          },
          {
            'Query-Typ': 'Synthese',
            'Beispiel': 'Fasse den Hauptbeitrag dieses Papers zusammen.',
            'Gesundes Antwortnuster': '3–5 Sätze aus Abstract + Conclusion-Chunks',
            'Fehlermuster': 'Wiederholt den Titel oder zitiert einen Satz aus dem Abstract',
          },
          {
            'Query-Typ': 'Document-übergreifend',
            'Beispiel': 'Wie widersprechen Smith und Jones sich bei Chunk-Überlappung?',
            'Gesundes Antwortnuster': 'Zitate aus beiden Papers mit expliziter Zuschreibung',
            'Fehlermuster': 'Zitiert nur ein Paper oder erfindet einen Widerspruch der nicht in den Chunks ist',
          },
        ],
        columns: ['Query-Typ', 'Beispiel', 'Gesundes Antwortnuster', 'Fehlermuster'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Eine gesunde lokale RAG-Antwort zitiert den Quell-Chunk wörtlich für Fakten-Abruf, synthetisiert über Chunks für Zusammenfassungs-Fragen und zitiert die spezifischen Chunk-IDs die es verwendet — generische Antworten ohne Zitate signalisieren ein Abruf-Problem, nicht ein Modell-Problem.',
          },
          {
            type: 'plain-terms',
            text: 'Falls die Antwort wie "üblicherweise verwenden Forscher 100-500 Teilnehmer" statt "Smith et al. verwendeten 287 Teilnehmer (Methoden, S.4)" klingt, ist Abruf kaputt und das Modell wingt es aus Trainingsdaten. Behebe zuerst Abruf (Chunk-Größe, Embedder, Ähnlichkeits-Schwelle) bevor du das Antwortmodell wechselst.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Verwende diese drei Query-Muster als dein Test-Set nach jeder Abruf-Konfigurations-Änderung. Falls Fakten-Abruf immer noch verfehlt aber Synthese funktioniert, sind deine Chunks zu grob. Falls Synthese verfehlt aber Fakten-Abruf funktioniert, ist dein Top-k zu niedrig. Das Muster was verfehlt sagt dir welcher Knopf zu drehen ist.',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-de.svg',
        imageCaption: '3 RAG-Abfragetypen: Faktenabfrage (direktes Zitat + Quelle = gesund), Synthese (3–5 Sätze aus Abstract + Fazit = gesund), Dokumentübergreifend (Zitate aus beiden Papieren = gesund). Grün = gesund, Rot = Abruf defekt — zuerst Retrieval beheben.',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: 'Wenn etwas kaputt geht: Sechs häufige Fehlermodi und Fixes',
        content:
          '**Die meisten Fehler fallen in eine von sechs Kategorien. Ordne das Symptom der Zeile zu, wende den Fix an.**',
        rows: [
          {
            'Symptom': 'AnythingLLM zeigt "Kann keine Verbindung zu Ollama herstellen"',
            'Wahrscheinliche Ursache': 'Ollama-Service läuft nicht oder falscher Endpoint',
            'Fix': 'Führe `ollama serve` aus (oder starte die App/den Service neu). Bestätige Endpoint ist `http://127.0.0.1:11434` nicht `localhost:11434` auf Windows wo der Alias manchmal fehlschlägt.',
          },
          {
            'Symptom': 'Model-Download hält bei 0% oder 99% an',
            'Wahrscheinliche Ursache': 'CDN-Edge-Problem oder Disk voll',
            'Fix': 'Abbrechen mit Ctrl+C, führe `df -h` aus um Disk-Platz zu bestätigen, dann führe denselben `ollama pull` erneut aus — Ollama nimmt vom letzten Byte wieder auf.',
          },
          {
            'Symptom': 'Embedding-Schritt erscheint zu hängen',
            'Wahrscheinliche Ursache': 'Ollama lädt das Embedding-Modell zum ersten Mal',
            'Fix': 'Eine Minute warten: Beim ersten Aufruf muss das Modell in den Speicher geladen werden. Passiert nichts, prüfe, ob Ollama läuft.',
          },
          {
            'Symptom': 'Abruf gibt Chunks zurück die unrelevant zur Query sind',
            'Wahrscheinliche Ursache': 'Frage und Chunks passen schlecht: Standard-Embedder, wenig Überlappung',
            'Fix': 'Schritt 4 (nomic-embed-text) und Schritt 7 (Überlappung 200) anwenden, dann Dokumente entfernen und neu einbetten.',
          },
          {
            'Symptom': 'Antworten sind kurz, generisch oder weigern sich mit der Quelle zu engagieren',
            'Wahrscheinliche Ursache': 'Noch ein anderes LLM ausgewählt oder zu wenig Kontext abgerufen',
            'Fix': 'Bestätige LLM-Präferenz zeigt `qwen3:8b`. Erhöhe Top-K von 4 auf 6.',
          },
          {
            'Symptom': 'Eingescannte-Bild-PDFs laden hoch, aber produzieren leere Chunks',
            'Wahrscheinliche Ursache': 'Das PDF ist ein Scan, und das eingebaute OCR scheiterte oder lieferte schlechten Text',
            'Fix': 'OCR selbst ausführen mit [OCRmyPDF](https://ocrmypdf.readthedocs.io): `ocrmypdf input.pdf output.pdf`. Dann die neue Datei hochladen.',
          },
        ],
        columns: ['Symptom', 'Wahrscheinliche Ursache', 'Fix'],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Im DACH-Kontext: Datenschutz und Sicherheitsstandards',
        content:
          'Ein lokales RAG-System kann den Datenschutz erleichtern, weil Dokumente nicht an einen Cloud-KI-Anbieter gehen. Es macht eine Verarbeitung aber nicht automatisch DSGVO-konform. Dies ist keine Rechtsberatung.',
        items: [
          '**DSGVO:** Auch bei lokaler Verarbeitung bleibst du für personenbezogene Daten verantwortlich, etwa für Rechtsgrundlage, Zugriffsschutz, Löschfristen und das Verzeichnis der Verarbeitungstätigkeiten (Art. 30).',
          '**IT-Sicherheit (BSI-Grundschutz):** Lokal zu arbeiten ersetzt kein Sicherheitskonzept. Kläre Verschlüsselung, Updates, Backups und Zugriffsrechte, und schalte die Telemetrie ab, wenn deine Vorgaben das verlangen.',
          '**Für den Mittelstand:** Für Verträge, Rechnungen oder Support-Dokumente ist ein Test auf einem einzelnen Rechner ein günstiger Einstieg, da die Software kostenlos ist. Hardware und Betrieb kosten trotzdem Geld und Zeit.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was wenn Ollama nicht installiert wird?',
            a: 'Prüfe zuerst die Systemanforderungen: Ollama braucht macOS 14 oder neuer bzw. Windows 10 22H2 oder neuer. Lade nur von [ollama.com/download](https://ollama.com/download). Unter Linux braucht das Installationsskript sudo; ohne sudo folge der [Anleitung zur manuellen Installation](https://docs.ollama.com/linux).',
          },
          {
            q: 'Warum ist der Embedding-Schritt langsam?',
            a: 'Das erste Einbetten einer Sitzung ist langsam, weil Ollama das Embedding-Modell erst in den Speicher laden muss. Danach geht es schneller. Bleibt es sehr langsam, schließe andere Programme, um RAM freizugeben, und prüfe, ob bei Scans gerade OCR läuft.',
          },
          {
            q: 'Wie viele PDFs kann ich auf einmal hochladen?',
            a: 'Du kannst viele Dateien auf einmal auswählen. Wie viele gut funktionieren, hängt von RAM, Speicherplatz und Parse-Dauer ab, also füge sie in Paketen hinzu. Für große Sammlungen siehe die Anleitung [mit 1000 PDFs lokal chatten](/de/power-local-llm/chat-with-1000-pdfs-locally).',
          },
          {
            q: 'Kann ich das für passwortgeschützte PDFs verwenden?',
            a: 'Entferne zuerst das Passwort, zum Beispiel mit `qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf` (qpdf ist kostenlos), und lade die neue Datei hoch. AnythingLLM speichert den extrahierten Text auf deiner Festplatte; lösche daher die ungeschützte Kopie und sichere den Speicherordner, wenn der Inhalt sensibel ist.',
          },
          {
            q: 'Was wenn mein Abruf falsche Chunks zurückgibt?',
            a: 'In dieser Reihenfolge: auf nomic-embed-text wechseln (Schritt 4), Überlappung auf 200 erhöhen und neu einbetten (Schritt 7), dann Max Context Snippets von 4 auf 6 erhöhen. Passt es immer noch nicht, bereinige die Dokumente, etwa indem du wiederholte Kopfzeilen entfernst oder sehr lange PDFs in Kapitel teilst.',
          },
          {
            q: 'Sollte ich ein anderes Modell als Qwen3 8B verwenden?',
            a: 'Qwen3 8B ist ein vernünftiger Start bei 16 GB RAM. Mit 8 GB nimm Phi-4 Mini (2,5 GB Download). Mit 24 GB oder mehr kannst du ein größeres Modell wie `qwen3:14b` probieren. Bei nicht-englischen Dokumenten teste auch ein mehrsprachiges Embedding-Modell, denn der Embedder entscheidet, welche Stellen gefunden werden.',
          },
          {
            q: 'Wie aktualisiere ich das Modell später?',
            a: 'Führe `ollama pull qwen3:8b` erneut aus um den neuesten Build zu erhalten, dann starte AnythingLLM neu damit es die Model-Version neu-erkennt. Um zu einem anderen Modell ganz zu wechseln, führe `ollama pull <neues-modell>` aus dann ändere das LLM-Präferenz-Dropdown in AnythingLLM-Einstellungen — kein Re-Embedding benötigt, weil Embeddings nur auf dem Embedder abhängen, nicht auf dem Antwortmodell.',
          },
          {
            q: 'Kann ich das auf einen anderen Computer verschieben?',
            a: 'Ja. Ollama-Modelle liegen unter macOS in `~/.ollama/models`, unter Windows in `%USERPROFILE%\\.ollama\\models` und unter Linux mit Systemdienst meist in `/usr/share/ollama/.ollama/models`. Die Daten von AnythingLLM Desktop liegen in `~/Library/Application Support/anythingllm-desktop/storage` (macOS), `%APPDATA%\\anythingllm-desktop\\storage` (Windows) oder `~/.config/anythingllm-desktop/storage` (Linux). Schließe beide Apps, kopiere die Ordner und installiere auf dem neuen Rechner dieselben Versionen.',
          },
          {
            q: 'Funktioniert das falls meine PDFs eingescannte Bilder sind?',
            a: 'Oft ja. AnythingLLM versucht die eingebaute Texterkennung, wenn ein PDF keinen Text enthält. Ist das Ergebnis schlecht oder die Textebene defekt, bearbeite die Datei vorher mit `ocrmypdf --force-ocr input.pdf output.pdf` ([OCRmyPDF](https://ocrmypdf.readthedocs.io) ist Open Source und nutzt Tesseract; Sprachen ergänzt du mit `-l eng+deu`).',
          },
          {
            q: 'Wie sichere ich meine Dokumentdatenbank?',
            a: 'Schließe AnythingLLM und kopiere den Speicherordner auf ein Backup-Laufwerk: `~/Library/Application Support/anythingllm-desktop/storage` unter macOS, `%APPDATA%\\anythingllm-desktop\\storage` unter Windows, `~/.config/anythingllm-desktop/storage` unter Linux. Er enthält die geparsten Dokumente, die Vektordatenbank und die App-Datenbank mit deinen Chats. Seit Version 1.21.0 kannst du den Ordner auch unter Settings → Admin → General Settings verschieben.',
          },
          {
            q: 'Muss ich bei der Verwendung von AnythingLLM die DSGVO beachten?',
            a: 'Ja, wenn deine PDFs personenbezogene Daten enthalten. Läuft alles lokal, entfällt für das Modell in der Regel ein externer Auftragsverarbeiter, deine übrigen Pflichten nach der DSGVO bleiben aber bestehen. Prüfe deinen konkreten Fall mit deinem Datenschutzbeauftragten oder einer Rechtsberatung.',
          },
          {
            q: 'Ist AnythingLLM für den deutschen Mittelstand geeignet?',
            a: 'Das kann gut passen, wenn sensible Dokumente nicht an Cloud-Anbieter gehen sollen und jemand Updates, Backups und Zugriffsrechte betreut. Die Software ist Open Source; Hardware, Betrieb und die rechtliche Prüfung musst du selbst einplanen.',
          },
          {
            q: 'Warum funktioniert mein lokales PDF-RAG nicht oder ignoriert mein Dokument?',
            a: 'Prüfe vier Dinge. 1) Die Datei ist im Workspace eingebettet und nicht nur an einen Chat angehängt. 2) Der extrahierte Text ist lesbar; Scans können Unsinn liefern. 3) Der Schwellenwert für die Dokumentähnlichkeit in den Workspace-Einstellungen ist nicht zu streng (probiere einen niedrigeren). 4) Der Embedder passt zu deiner Sprache: Der eingebaute Standard ist vor allem auf Englisch trainiert. Nach einem Wechsel von Embedder oder Chunk-Einstellungen neu einbetten.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI: Best Local RAG](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — für Leser, die Alternativen evaluieren wollen bevor sie sich auf AnythingLLM festlegen.',
          '[Best Embedding Models for Local RAG in 2026](/de/power-local-llm/best-embedding-models-local-rag) — für Leser, die besseren Abruf als nomic-embed-text wollen.',
          '[Beste lokale KI-Apps mit integriertem RAG: 3 Empfehlungen zum Chatten mit Ihren Dateien](/de/power-local-llm/local-ai-app-with-built-in-rag) — für Leser, die merken, dass sie noch einfacher als AnythingLLM wollen.',
          '[RAG Explained: How to Ground AI Answers in Real Data (2026)](/de/prompt-engineering/rag-explained) — Konzept-Autorität auf was RAG ist und warum jede Komponente wichtig ist.',
          '[Local LLM Hardware Guide](/de/local-llms/local-llm-hardware-guide) — Hardware-Sizing-Referenz falls du den Laptop wählst, nicht nur die Software.',
          '[Power Local LLM Hub](/de/power-local-llm) — volle Guide-Bibliothek für den Cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/de/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': 'Lokales RAG auf deinen PDFs in 30 Minuten (Ollama + AnythingLLM)',
      'description':
        'Chatte in etwa 30 Minuten lokal mit deinen PDFs: Ollama und AnythingLLM installieren, Embedder wählen, Chunking einstellen, typische Fehler beheben.',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'url': 'https://www.promptquorum.com/about',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'Local RAG' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Startseite',
          'item': 'https://www.promptquorum.com/de',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/de/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'Lokales RAG auf deinen PDFs in 30 Minuten',
          'item': 'https://www.promptquorum.com/de/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-fr.webp',
    title: 'Construire un RAG local sur vos PDFs en 30 minutes (Ollama + AnythingLLM)',
    seoTitle: 'RAG local sur vos PDF 2026 : configuration pas à pas',
    intro:
      'Un guide pas à pas pour monter un RAG personnel sur un portable avec 16 GB de RAM. Composants : Ollama, Qwen3 8B, AnythingLLM, nomic-embed-text. Comptez environ 30 minutes de l’installation à la discussion avec vos PDF.',
    metaDescription:
      'Discutez avec vos PDF en local en environ 30 minutes : installer Ollama et AnythingLLM, choisir l’embedder, régler le découpage, corriger les pannes.',
    twitterDescription:
      'Discutez avec vos PDF sur votre portable en environ 30 minutes : Ollama, Qwen3 8B, AnythingLLM et nomic-embed-text, étape par étape.',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['Portable 16 GB RAM', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: 'Développeurs et utilisateurs avancés qui souhaitent un système RAG personnel fonctionnel sur leur portable, sans dépendre d\'une API cloud.',
    readTime: '11 min de lecture',
    educationalLevel: 'Beginner',
    primaryTerm: 'RAG local sur PDFs',
    targetKeywords: [
      'rag local pdf tutoriel',
      'ollama anythingllm rag',
      'chat avec pdfs localement',
      'rag local setup 30 minutes',
      'rag privé sur ordinateur portable',
    ],
    leadAnswerBlock:
      '**Installez Ollama, téléchargez Qwen3 8B, installez AnythingLLM, connectez-le à Ollama, passez le modèle d’embedding à nomic-embed-text, ajoutez vos PDF à un espace de travail et posez vos questions. Sur un portable avec 16 GB de RAM, comptez environ 30 minutes ; le téléchargement du modèle est en général l’étape la plus longue.**',
    quickAnswerTop: {
      fr: {
        question: 'Comment construire un système RAG local pour mes PDFs en 30 minutes?',
        answer:
          'Installez Ollama (3 min), téléchargez Qwen3 8B (environ 7 min à 100 Mbit/s), installez AnythingLLM (4 min), connectez-le à Ollama et passez l’embedder sur nomic-embed-text (3 min), ajoutez vos PDF (5 min), testez des questions (5 min) et réglez le découpage (2 min). Soit environ 30 minutes sur un portable avec 16 GB de RAM ; ces durées sont des estimations qui dépendent de votre connexion et de votre matériel. Avec des fournisseurs locaux, la discussion fonctionne sans API cloud.',
        bullets: [
          'Stack: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          'Matériel minimum: 16 Go RAM, 20 Go disque libre, CPU moderne (Apple Silicon, Ryzen 5000+, Intel 11e gén+)',
          'Internet sert à télécharger les applications et les modèles ; avec des fournisseurs locaux, les réponses sont générées sur votre machine',
          'Fonctionne sur macOS 14+, Windows 10 22H2 ou plus récent, et Linux',
          'Pas de code, pas Python, pas de configuration de base de données vectorielle — AnythingLLM inclut LanceDB',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Ce que vous construirez', anchor: '#stack-overview' },
      { label: 'Prérequis', anchor: '#prerequisites' },
      { label: 'Étape 1: Installer Ollama (3 min)', anchor: '#step-1-install-ollama' },
      { label: 'Étape 2: Télécharger Qwen3 8B (7 min)', anchor: '#step-2-pull-model' },
      { label: 'Étape 3: Installer AnythingLLM (4 min)', anchor: '#step-3-install-anythingllm' },
      { label: 'Étape 4: Configurer le modèle d\'embedding (3 min)', anchor: '#step-4-configure-embedding' },
      { label: 'Étape 5: Charger les premiers PDFs (5 min)', anchor: '#step-5-upload-pdfs' },
      { label: 'Étape 6: Tester les requêtes (5 min)', anchor: '#step-6-test-queries' },
      { label: 'Étape 7: Ajuster la taille des chunks (2 min)', anchor: '#step-7-tune-chunks' },
      { label: 'Exemples de requêtes et réponses attendues', anchor: '#sample-queries' },
      { label: 'Dépannage', anchor: '#troubleshooting' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lectures complémentaires', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Stack:** Ollama exécute le LLM, AnythingLLM gère l\'interface + magasin vectoriel, Qwen3 8B Q4_K_M répond, nomic-embed-text-v1.5 récupère.',
          '**Durée :** environ 30 minutes au total (estimation). L’étape la plus longue est en général le téléchargement du modèle de 5.2 GB : environ 7 minutes à 100 Mbit/s, 14 minutes à 50 Mbit/s.',
          '**Matériel:** 16 Go RAM est le minimum pratique. 8 Go fonctionne uniquement avec Phi-4 Mini et petits ensembles de documents.',
          '**Confidentialité :** avec Ollama, la base vectorielle intégrée et un embedder local, vos PDF et vos requêtes sont traités sur votre machine. AnythingLLM envoie par défaut une télémétrie d’usage anonyme ; vous pouvez la désactiver dans les réglages, rubrique Privacy.',
          '**Pas de code:** Zéro Python, zéro terminal sauf deux commandes Ollama. AnythingLLM est une app de bureau avec import par glisser-déposer.',
          '**Changez l’embedder par défaut :** AnythingLLM démarre avec all-MiniLM-L6-v2, un petit modèle entraîné surtout sur l’anglais. L’étape 4 passe à nomic-embed-text-v1.5.',
          '**Augmentez le chevauchement :** AnythingLLM mesure les fragments en caractères ; la valeur par défaut documentée est de 1000 caractères avec 20 de chevauchement. Pour des PDF, 200 est un bon point de départ. Voir l’étape 7.',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: 'Ce que vous construirez',
        content:
          '**Un système RAG autonome: une fenêtre de chat où vous glissez des PDFs et posez des questions.** Quatre composants open source, tous gratuits, tous sur votre portable:',
        items: [
          '**Ollama** — runtime LLM local. Gère les fichiers modèles, expose une API compatible OpenAI sur localhost:11434. Fournit le modèle réponse.',
          '**Qwen3 8B (Q4_K_M)** — un modèle de conversation de 8 milliards de paramètres de l’équipe Qwen d’Alibaba, quantifié en un téléchargement de 5.2 GB. Il rédige les réponses.',
          '**AnythingLLM Desktop** — l’interface, la base vectorielle et la chaîne RAG. LanceDB est intégré ; il lit les fichiers PDF, DOCX, TXT, Markdown et EPUB et peut utiliser Ollama comme fournisseur LLM. Ce guide a été vérifié avec la documentation de la v1.21.0.',
          '**nomic-embed-text-v1.5** — le modèle d’embedding, 274 MB à télécharger, vecteurs à 768 dimensions, exécuté par Ollama.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un système RAG local réunit quatre pièces — un moteur (Ollama), un modèle de réponse (Qwen3 8B), une interface avec base vectorielle (AnythingLLM) et un modèle d’embedding (nomic-embed-text-v1.5) — sur une même machine, sans API de modèle en cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Ajoutez un PDF, posez une question, obtenez une réponse avec les passages sources. Les quatre briques se partagent le travail : Ollama exécute les modèles, Qwen3 8B rédige, AnythingLLM gère les fragments et les vecteurs, nomic-embed-text-v1.5 transforme le texte en vecteurs pour la recherche. Les quatre se téléchargent gratuitement.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'AnythingLLM inclut aussi son propre moteur de modèles local et un embedder intégré, et peut donc fonctionner sans Ollama. Ce guide utilise Ollama pour les deux ; vous le configurez à l’étape 4.',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Ce dont vous avez besoin avant de commencer',
        content:
          '**Un ordinateur avec 16 GB de RAM, 20 GB d’espace libre, une connexion pour les téléchargements et environ 30 minutes.** Ollama exige macOS 14 ou plus récent, Windows 10 22H2 ou plus récent, ou Linux. AnythingLLM Desktop 1.21.0 exige macOS 13.3 ou plus récent.',
        items: [
          '**RAM:** 16 Go est le minimum pratique pour Qwen3 8B Q4 + AnythingLLM + vos apps habituelles. 8 Go fonctionne avec Phi-4 Mini Q4 — voir alternatives étape 2.',
          '**Disque :** 20 GB libres laissent de la marge. Qwen3 8B pèse 5.2 GB, le modèle d’embedding 274 MB, sans compter les deux applications et les données vectorielles.',
          '**Réseau :** le modèle de 5.2 GB prend environ 7 minutes à 100 Mbit/s, 14 minutes à 50 Mbit/s et 28 minutes à 25 Mbit/s.',
          '**Droits :** sous Windows, Ollama s’installe sans droits administrateur. Sous macOS, il peut demander une fois à ajouter la commande `ollama` au PATH ; le script Linux utilise sudo.',
          '**Documents prêts:** 5–20 PDFs pour commencer. Plus grand fonctionne, mais petit ensemble plus rapide pour tester la qualité.',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: 'Étape 1: Installer Ollama (3 min)',
        content:
          '**Téléchargez l\'installeur Ollama pour votre OS depuis ollama.com/download et exécutez-le. L\'installeur ajoute la CLI `ollama` à PATH et démarre un service de fond.** Aucun choix de configuration.',
        items: [
          '**macOS:** téléchargez le `.dmg`, glissez Ollama dans Applications, lancez une fois pour installer le helper CLI. La barre de menu affiche l\'icône lama quand le service tourne.',
          '**Windows:** téléchargez l\'`.exe`, exécutez-le, acceptez les défauts. Ollama s\'exécute en service de fond après installation — aucun lancement séparé requis.',
          '**Linux:** installation une ligne: `curl -fsSL https://ollama.com/install.sh | sh`. Le script enregistre une unité systemd; démarrez avec `sudo systemctl start ollama`.',
          '**Vérifier:** ouvrez un terminal et exécutez `ollama --version`. Vous devriez voir une version. Si commande non trouvée, redémarrez terminal pour PATH mis à jour.',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: 'Si `ollama --version` fonctionne mais étapes ultérieures échouent avec "connexion refusée sur localhost:11434", le service de fond n\'a pas démarré auto. macOS: lancez l\'app depuis Applications. Linux: `sudo systemctl start ollama`. Windows: ouvrez l\'icône plateau Ollama.',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: 'Étape 2: Télécharger Qwen3 8B (7 min)',
        content:
          '**Exécutez `ollama pull qwen3:8b` dans un terminal. Cela télécharge le modèle quantifié de 5.2 GB et l’enregistre dans Ollama.** Avec une connexion domestique courante, c’est l’étape la plus longue.',
        items: [
          '**Taille :** 5.2 GB (Q4_K_M). Comptez environ 7 minutes à 100 Mbit/s, 14 minutes à 50 Mbit/s et 28 minutes à 25 Mbit/s.',
          '**Regarder progression:** Ollama affiche pourcentage et débit. Le téléchargement reprend s\'il est interrompu — réexécutez la même commande.',
          '**Test rapide du modèle:** après téléchargement, exécutez `ollama run qwen3:8b` et demandez "Qu\'est-ce que 2+2?". Confirmez bonne réponse. Tapez `/bye` pour quitter.',
          '**Avec moins de RAM :** avec 8 GB, exécutez `ollama pull phi4-mini` (Phi-4 Mini, 2.5 GB) et sélectionnez ce modèle à l’étape 4. Les réponses seront moins bonnes sur les longs documents.',
        ],
        codeBlock:
          '# Recommandé pour 16 GB RAM\nollama pull qwen3:8b\n\n# Alternative pour 8 GB RAM\nollama pull phi4-mini\n\n# Test rapide (tapez /bye pour quitter)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Vous avez déjà d\'autres modèles Ollama? `ollama list` les affiche tous. Vous pouvez garder plusieurs modèles installés et basculer entre eux dans les paramètres espace de travail AnythingLLM.',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: 'Étape 3: Installer AnythingLLM Desktop (4 min)',
        content:
          '**Téléchargez AnythingLLM Desktop sur [anythingllm.com](https://anythingllm.com), lancez l’installateur et ouvrez l’application.** Aucun compte n’est nécessaire pour un usage local.',
        items: [
          '**macOS:** téléchargez le `.dmg`, glissez AnythingLLM dans Applications, lancez. macOS peut vous demander de confirmer app d\'éditeur connu; cliquez "Ouvrir" dans Paramètres système → Confidentialité si demandé.',
          '**Windows :** téléchargez le fichier `.exe` et installez pour l’utilisateur actuel seulement ; la documentation d’AnythingLLM déconseille l’installation pour tous les utilisateurs. Si Windows SmartScreen vous avertit, vérifiez que le fichier vient bien du site officiel avant de continuer.',
          '**Linux :** utilisez le [script d’installation officiel](https://docs.anythingllm.com/installation-desktop/linux) : `curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh`, puis `chmod +x installer.sh` et `./installer.sh`. Il télécharge l’AppImage et propose de créer la règle AppArmor nécessaire sous Ubuntu.',
          '**Premier lancement :** suivez les écrans de configuration. Vous pouvez choisir Ollama comme fournisseur LLM tout de suite ou le faire plus tard dans les réglages (étape 4).',
          '**Création espace de travail:** quand invité, nommez votre premier espace de travail de façon descriptive ("articles-recherche", "contrats", "notes-perso"). Chaque espace a sa propre collection et magasin d\'embeddings.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLM peut présélectionner son propre fournisseur de modèle intégré. Vérifiez que le fournisseur LLM est bien Ollama avec `qwen3:8b` avant de juger les réponses.',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: 'Étape 4: Connecter AnythingLLM à Ollama et changer l\'embedder (3 min)',
        content:
          '**Ouvrez Paramètres AnythingLLM → Préférence LLM. Choisissez "Ollama" comme fournisseur, définissez URL à `http://127.0.0.1:11434` et sélectionnez `qwen3:8b` du menu déroulant. Sauvegardez. Puis allez à Préférence embedding et passez du défaut à `nomic-embed-text` via Ollama.**',
        items: [
          '**Panneau Préférence LLM:** Fournisseur = Ollama, Point d\'entrée = `http://127.0.0.1:11434`, Modèle = `qwen3:8b`. Cliquez "Sauvegarder modifications". Une coche verte confirme la connexion.',
          '**Panneau Embedding Preference :** par défaut, c’est l’embedder intégré d’AnythingLLM (all-MiniLM-L6-v2). Exécutez d’abord `ollama pull nomic-embed-text` dans le terminal (274 MB), puis choisissez Ollama comme fournisseur, sélectionnez `nomic-embed-text:latest` et enregistrez.',
          '**Avertissement re-embedding:** si vous avez déjà ajouté documents sous ancien embedder, AnythingLLM vous invitera à les re-embedder. Sur installation vierge, pas de documents donc pas d\'invite.',
          '**BD vecteur:** laissez au défaut (LanceDB). Elle est locale, fichier-sauvegardée, zéro config. Changez seulement si vous avez besoin spécifiquement PGVector ou Qdrant.',
        ],
        codeBlock:
          '# Exécutez ceci dans terminal avant ouvrir panneau Préférence embedding\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Pourquoi nomic-embed-text-v1.5 ? Sa licence est ouverte (Apache 2.0), il tourne avec Ollama et accepte des entrées plus longues que le petit modèle par défaut. Pour d’autres choix, voir le [comparatif des modèles d’embedding](/fr/power-local-llm/best-embedding-models-local-rag).',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: 'Étape 5: Charger vos premiers PDFs (5 min)',
        content:
          '**Ouvrez le gestionnaire de documents de votre espace de travail, importez 5 à 20 PDF, déplacez-les dans l’espace et cliquez sur « Save and Embed ».** AnythingLLM extrait le texte, le découpe, calcule les embeddings via Ollama et enregistre les vecteurs dans LanceDB. Les fichiers glissés directement dans la fenêtre de discussion sont joints en texte intégral au lieu d’être indexés.',
        items: [
          '**Formats :** PDF, DOCX, TXT, MD, EPUB et liens web. Si un PDF ne contient aucun texte, AnythingLLM tente son OCR intégré ; pour un scan de mauvaise qualité, passez d’abord votre propre OCR (voir le dépannage).',
          '**Durée :** l’analyse et l’indexation dépendent du matériel, du nombre de pages et de l’OCR. Commencez par quelques fichiers et vérifiez les résultats avant d’ajouter un gros dossier.',
          '**RAM pendant embedding:** Ollama charge le modèle embedding (~280 Mo) sur première requête et le cache. Embeddings suivants réutilisent le cache.',
          '**"Déplacer vers espace de travail":** après upload, AnythingLLM place documents dans pool "limbe". Vous devez explicitement cliquer "Déplacer vers espace de travail" → "Sauvegarder et embedder" pour les rendre interrogeables. Ce flux deux-étapes est intentionnel — ça vous laisse prévisualiser avant coût embedding.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Un PDF scanné peut contenir une couche de texte abîmée : il s’affiche correctement, mais le texte extrait est illisible et la recherche échoue. La commande `pdftotext file.pdf -` (poppler-utils) montre ce que contient réellement cette couche.',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: 'Étape 6: Tester les requêtes (5 min)',
        content:
          '**Posez une question dans l’espace de travail. AnythingLLM l’encode, récupère les fragments les plus proches dans LanceDB, les ajoute au prompt, l’envoie à Ollama et affiche la réponse.** La durée dépend de votre matériel et du modèle.',
        items: [
          '**Commencez avec requête fact-recall:** "Que signifie [terme spécifique d\'un de vos PDFs]?" — teste fondement récupération. Réponse devrait citer le PDF et guillemeter la phrasing exacte.',
          '**Puis requête synthèse:** "Résumez l\'argument principal de [auteur/titre document]." — teste comment bien modèle intègre chunks multiples.',
          '**Puis requête comparaison** (seulement si PDFs contiennent contenu comparable): "Comparez comment [doc A] et [doc B] traitent [sujet]." — teste récupération cross-document.',
          '**Inspecter citations:** AnythingLLM affiche chunks source sous chaque réponse. Cliquez-les pour vérifier modèle fonde sur passages droits. Si citations hors-sujet, récupération est cassée — voir étape 7.',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: 'Étape 7: Ajuster la taille des chunks (2 min)',
        content:
          '**Ouvrez Settings → AI Providers → Text Splitter & Chunking. Gardez Text Chunk Size à 1000, passez Text Chunk Overlap de 20 à 200 et enregistrez. Retirez ensuite vos documents de l’espace et indexez-les à nouveau.** Les deux valeurs sont en caractères, pas en tokens.',
        items: [
          '**Pourquoi plus de chevauchement :** une phrase coupée à la limite d’un fragment a plus de chances d’apparaître en entier dans l’un des deux. 1000 caractères représentent environ 250 tokens en anglais.',
          '**Réindexation :** les nouveaux réglages ne s’appliquent qu’aux documents indexés ensuite. Les autres gardent leurs anciens fragments jusqu’à ce que vous les retiriez et réindexiez.',
          '**Max Context Snippets :** dans les réglages de l’espace, rubrique Vector Database ; 4 par défaut. Essayez 6 à 8 si des détails manquent, ou 2 à 3 si des fragments hors sujet perturbent le modèle.',
          '**Template de prompt:** AnythingLLM expose le systemprompt sous Espace de travail → Paramètres chat → Prompt. Le défaut va bien; ajustez seulement si vous avez mode défaut spécifique.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Posez les mêmes 5 questions avant et après, et ne changez qu’un réglage à la fois. La [documentation d’AnythingLLM sur le découpage](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting) explique les deux valeurs.',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: 'À quoi les réponses devraient ressembler?',
        content:
          '**Un système RAG local correctement réglé répond requêtes fact-recall mot-pour-mot de la source, synthétise quand invité et cite les chunks qu\'il utilise.** Trois exemples sur espace de travail articles-recherche avec quoi un système sain retourne:',
        rows: [
          {
            'Type requête': 'Fait-recall',
            'Exemple': 'Quelle taille d\'échantillon Smith et al. 2024 ont utilisé?',
            'Pattern réponse saine': 'Citation directe section méthodes + citation au chunk',
            'Pattern défaillance': 'Réponse générique ("typiquement chercheurs utilisent 100–500 participants") sans citation',
          },
          {
            'Type requête': 'Synthèse',
            'Exemple': 'Résumez la contribution principale de cet article.',
            'Pattern réponse saine': '3–5 phrases tirant des chunks abstract + conclusion',
            'Pattern défaillance': 'Reprend le titre ou cite une phrase de l\'abstract',
          },
          {
            'Type requête': 'Cross-document',
            'Exemple': 'Comment Smith et Jones se désaccordent sur chevauchement chunk?',
            'Pattern réponse saine': 'Citations des deux articles avec attribution explicite',
            'Pattern défaillance': 'Cite seulement un article, ou invente désaccord pas dans chunks',
          },
        ],
        columns: ['Type requête', 'Exemple', 'Pattern réponse saine', 'Pattern défaillance'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Une réponse RAG local saine cite le chunk source mot-pour-mot pour fait-recall, synthétise cross-chunk pour questions résumé et cite les IDs chunk spécifiques qu\'il utilise — réponses génériques sans guillemets signalent problème récupération, pas problème modèle.',
          },
          {
            type: 'plain-terms',
            text: 'Si réponse lit comme "typiquement chercheurs utilisent 100-500 participants" au lieu "Smith et al. utilisaient 287 participants (Méthodes, p.4)", la récupération est cassée et modèle invente à partir données entraînement. Réparez récupération d\'abord (taille chunk, embedder, seuil similarité) avant de changer le modèle réponse.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Utilisez ces trois patterns requête comme votre test-set après chaque changement config récupération. Si fact-recall encore rate mais synthèse marche, chunks trop grossiers. Si synthèse rate mais fact-recall marche, top-k trop bas. Le pattern échoue dit quel bouton tourner.',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-fr.svg',
        imageCaption: '3 types de requêtes RAG : Rappel de faits (citation directe + source = sain), Synthèse (3–5 phrases de l\'abstract + conclusion = sain), Croisement docs (citations des deux articles = sain). Vert = sain, rouge = récupération défectueuse.',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: 'Quand quelque chose casse: Six modes défaillance courants et fixes',
        content:
          '**La plupart défaillances tombent dans une de six catégories. Associez symptôme à la ligne, appliquez le fix.**',
        rows: [
          {
            'Symptôme': 'AnythingLLM affiche "Ne peut pas se connecter à Ollama"',
            'Cause probable': 'Service Ollama pas en cours, ou endpoint incorrect',
            'Fix': 'Exécutez `ollama serve` (ou redémarrez l\'app/service). Confirmez endpoint est `http://127.0.0.1:11434` pas `localhost:11434` sur Windows où alias échoue parfois.',
          },
          {
            'Symptôme': 'Téléchargement modèle bloque à 0% ou 99%',
            'Cause probable': 'Problème CDN edge ou disque plein',
            'Fix': 'Annulez avec Ctrl+C, exécutez `df -h` pour confirmer espace disque, puis réexécutez même `ollama pull` — Ollama reprend depuis dernier octet.',
          },
          {
            'Symptôme': 'Étape embedding semble faire suspendre',
            'Cause probable': 'Ollama charge modèle embedding pour première fois',
            'Fix': 'Patientez une minute : au premier appel, le modèle doit être chargé en mémoire. S’il ne se passe rien, vérifiez qu’Ollama fonctionne.',
          },
          {
            'Symptôme': 'Récupération retourne chunks non-relatifs à requête',
            'Cause probable': 'Mauvaise correspondance : embedder par défaut, peu de chevauchement',
            'Fix': 'Appliquez l’étape 4 (nomic-embed-text) et l’étape 7 (chevauchement 200), puis retirez et réindexez les documents.',
          },
          {
            'Symptôme': 'Réponses sont courtes, génériques, ou refusent engager source',
            'Cause probable': 'Un autre LLM est encore sélectionné, ou trop peu de contexte est récupéré',
            'Fix': 'Confirmez préférence LLM affiche `qwen3:8b`. Augmentez top-K de 4 à 6.',
          },
          {
            'Symptôme': 'PDFs image-scannée upload mais produisent chunks vides',
            'Cause probable': 'Le PDF est un scan et l’OCR intégré a échoué ou donné un texte médiocre',
            'Fix': 'Lancez l’OCR vous-même avec [OCRmyPDF](https://ocrmypdf.readthedocs.io) : `ocrmypdf input.pdf output.pdf`, puis importez le nouveau fichier.',
          },
        ],
        columns: ['Symptôme', 'Cause probable', 'Fix'],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Considérations pour les utilisateurs francophones',
        content:
          'Un RAG local peut faciliter la protection des données, car les documents ne partent pas chez un fournisseur d’IA en cloud. Il ne rend pas pour autant un traitement conforme au RGPD. Ceci n’est pas un conseil juridique.',
        items: [
          '**CNIL et données sensibles :** consultez les recommandations de la [CNIL](https://www.cnil.fr) sur l’IA ; exécuter le modèle en local ne dispense pas de les appliquer.',
          '**RGPD, article 32 (sécurité du traitement) :** une installation locale vous laisse la charge du chiffrement, des mises à jour, des sauvegardes et des droits d’accès. Désactivez la télémétrie si vos règles l’exigent.',
          '**Secteurs réglementés :** finance, santé, droit ou secteur public doivent vérifier leurs obligations avec leur délégué à la protection des données avant d’y verser des documents réels.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Que faire si Ollama ne s\'installe pas?',
            a: 'Vérifiez d’abord la configuration requise : Ollama exige macOS 14 ou plus récent, ou Windows 10 22H2 ou plus récent. Téléchargez uniquement depuis [ollama.com/download](https://ollama.com/download). Sous Linux, le script a besoin de sudo ; sinon, suivez [l’installation manuelle](https://docs.ollama.com/linux).',
          },
          {
            q: 'Pourquoi l\'étape embedding est lente?',
            a: 'La première indexation d’une session est lente parce qu’Ollama doit charger le modèle d’embedding en mémoire. Les suivantes sont plus rapides. Si la lenteur persiste, fermez d’autres applications pour libérer de la RAM et vérifiez si l’OCR tourne sur des scans.',
          },
          {
            q: 'Combien de PDFs puis-je charger à la fois?',
            a: 'Vous pouvez sélectionner de nombreux fichiers à la fois. La limite pratique dépend de la RAM, du disque et du temps d’analyse : ajoutez-les par lots. Pour de grandes collections, voir le guide [discuter avec 1000 PDF en local](/fr/power-local-llm/chat-with-1000-pdfs-locally).',
          },
          {
            q: 'Puis-je utiliser ceci pour PDFs protégés par mot de passe?',
            a: 'Retirez d’abord le mot de passe, par exemple avec `qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf` (qpdf est gratuit), puis importez le nouveau fichier. AnythingLLM enregistre le texte extrait sur votre disque : supprimez la copie non protégée et protégez le dossier de stockage si le contenu est sensible.',
          },
          {
            q: 'Que faire si ma récupération retourne mauvais chunks?',
            a: 'Dans cet ordre : passer à nomic-embed-text (étape 4), porter le chevauchement à 200 et réindexer (étape 7), puis passer Max Context Snippets de 4 à 6. Si cela ne suffit pas, nettoyez les documents, par exemple en supprimant les en-têtes répétés ou en découpant les très longs PDF par chapitre.',
          },
          {
            q: 'Devrais-je utiliser un modèle différent de Qwen3 8B?',
            a: 'Qwen3 8B est un point de départ raisonnable avec 16 GB de RAM. Avec 8 GB, prenez Phi-4 Mini (2.5 GB). Avec 24 GB ou plus, essayez un modèle plus grand comme `qwen3:14b`. Pour des documents non anglais, testez aussi un modèle d’embedding multilingue, car c’est lui qui détermine les passages trouvés.',
          },
          {
            q: 'Comment mets-à-jour le modèle après?',
            a: 'Exécutez `ollama pull qwen3:8b` à nouveau pour obtenir latest build, puis redémarrez AnythingLLM pour qu\'il re-détecte la version modèle. Pour basculer à modèle différent entièrement, exécutez `ollama pull <nouveau-modèle>` puis changez menu-déroulant Préférence LLM dans paramètres AnythingLLM — aucun re-embedding requis parce que embeddings dépendent seulement d\'embedder, pas du modèle réponse.',
          },
          {
            q: 'Puis-je déplacer ceci à un ordinateur différent?',
            a: 'Oui. Les modèles Ollama sont dans `~/.ollama/models` sous macOS, `%USERPROFILE%\\.ollama\\models` sous Windows et en général `/usr/share/ollama/.ollama/models` sous Linux avec le service système. Les données d’AnythingLLM Desktop sont dans `~/Library/Application Support/anythingllm-desktop/storage` (macOS), `%APPDATA%\\anythingllm-desktop\\storage` (Windows) ou `~/.config/anythingllm-desktop/storage` (Linux). Fermez les deux applications, copiez les dossiers et installez les mêmes versions sur la nouvelle machine.',
          },
          {
            q: 'Cela fonctionne si mes PDFs sont images scannées?',
            a: 'Souvent oui. AnythingLLM tente son OCR intégré lorsqu’un PDF ne contient pas de texte. Si le résultat est médiocre ou la couche de texte abîmée, traitez d’abord le fichier avec `ocrmypdf --force-ocr input.pdf output.pdf` ([OCRmyPDF](https://ocrmypdf.readthedocs.io) est open source et s’appuie sur Tesseract ; ajoutez des langues avec `-l eng+fra`).',
          },
          {
            q: 'Comment sauvegarde-je ma base de données documents?',
            a: 'Fermez AnythingLLM et copiez son dossier de stockage sur un disque de sauvegarde : `~/Library/Application Support/anythingllm-desktop/storage` sous macOS, `%APPDATA%\\anythingllm-desktop\\storage` sous Windows, `~/.config/anythingllm-desktop/storage` sous Linux. Il contient les documents analysés, la base vectorielle et la base de l’application avec vos discussions. Depuis la version 1.21.0, vous pouvez aussi déplacer ce dossier dans Settings → Admin → General Settings.',
          },
          {
            q: 'Pourquoi mon RAG local ne fonctionne-t-il pas ou ignore-t-il mon PDF ?',
            a: 'Vérifiez quatre points. 1) Le fichier est indexé dans l’espace de travail, pas seulement joint à une discussion. 2) Le texte extrait est lisible ; un scan peut produire n’importe quoi. 3) Le seuil de similarité des documents, dans les réglages de l’espace, n’est pas trop strict (essayez plus bas). 4) L’embedder convient à votre langue : celui par défaut est entraîné surtout sur l’anglais. Après un changement d’embedder ou de découpage, réindexez.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI: Meilleur RAG local](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — pour lecteurs voulant évaluer alternatives avant de s\'engager à AnythingLLM.',
          '[Meilleurs modèles d\'embedding pour RAG local 2026](/fr/power-local-llm/best-embedding-models-local-rag) — pour lecteurs voulant meilleure récupération que nomic-embed-text.',
          '[Meilleures applications d’IA locale avec RAG intégré : 3 choix pour discuter avec vos fichiers](/fr/power-local-llm/local-ai-app-with-built-in-rag) — pour lecteurs réalisant ils veulent encore plus simple que AnythingLLM.',
          '[RAG expliqué: Fonder réponses IA sur données réelles (2026)](/fr/prompt-engineering/rag-explained) — autorité concept sur quoi est RAG et pourquoi chaque composant importe.',
          '[Guide matériel LLM local](/fr/local-llms/local-llm-hardware-guide) — référence hardware-sizing si vous choisissez l\'ordinateur portable, pas juste software.',
          '[Hub Power Local LLM](/fr/power-local-llm) — bibliothèque guide complète pour le cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/fr/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': 'Construire un RAG local sur vos PDFs en 30 minutes (Ollama + AnythingLLM)',
      'description':
        'Discutez avec vos PDF en local en environ 30 minutes : installer Ollama et AnythingLLM, choisir l’embedder, régler le découpage, corriger les pannes.',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'url': 'https://www.promptquorum.com/about',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'Local RAG' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Accueil',
          'item': 'https://www.promptquorum.com/fr',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/fr/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'Construire un RAG local sur vos PDFs en 30 minutes',
          'item': 'https://www.promptquorum.com/fr/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-ja.webp',
    title: '30分でローカルRAGシステムを構築: Ollama + AnythingLLM',
    seoTitle: 'AnythingLLM + Ollama インストール：PDFのローカルRAG構築',
    intro:
      '16GB RAMのノートPCに個人用RAGを構築する手順ガイドです。構成はOllama、Qwen3 8B、AnythingLLM、nomic-embed-text。インストールからPDFと対話するまで、約30分が目安です。',
    metaDescription:
      '約30分でPDFと対話できるローカルRAGを構築。OllamaとAnythingLLMのインストール、埋め込みモデルの設定、チャンク調整、よくある不具合の直し方。',
    twitterDescription:
      '約30分でノートPC上のPDFと対話。Ollama、Qwen3 8B、AnythingLLM、nomic-embed-textの手順を順に解説します。',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['16GB RAM ノートパソコン', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: 'クラウド API に依存せず、ノートパソコン上で動作するパーソナルRAGシステムが必要な開発者とパワーユーザー。',
    readTime: '12分で読める',
    educationalLevel: 'Beginner',
    primaryTerm: 'ローカル PDF RAG',
    targetKeywords: [
      'ローカル rag pdf チュートリアル',
      'ollama anythingllm rag',
      'pdf とローカルチャット',
      'ローカル rag 30分セットアップ',
      'ノートパソコン上のプライベートRAG',
    ],
    leadAnswerBlock:
      '**Ollamaをインストールし、Qwen3 8Bを取得し、AnythingLLMを入れてOllamaに接続し、埋め込みモデルをnomic-embed-textに変え、PDFをワークスペースに追加して質問します。16GB RAMのノートPCで約30分が目安で、通常はモデルのダウンロードが一番長くかかります。**',
    quickAnswerTop: {
      ja: {
        question: '30 分で PDF 用のローカル RAG システムを構築するにはどうすればよいですか?',
        answer:
          'Ollamaのインストール(3分)、Qwen3 8Bのダウンロード(100 Mbpsで約7分)、AnythingLLMのインストール(4分)、Ollamaへの接続とembedderのnomic-embed-textへの切り替え(3分)、PDFの追加(5分)、テスト質問(5分)、チャンク設定(2分)で、16GB RAMのノートPCなら合計約30分です。時間は目安で、回線とハードウェアによって変わります。ローカルのプロバイダーを選べば、クラウドAPIなしでチャットできます。',
        bullets: [
          'スタック: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          'ハードウェア最小要件: 16GB RAM、20GB ディスク空き容量、最新 CPU (Apple Silicon、Ryzen 5000+、Intel 11世代+)',
          'アプリとモデルのダウンロードにはインターネットが必要です。ローカルのプロバイダーなら回答は手元のPCで生成されます',
          'macOS 14以降、Windows 10 22H2以降、Linuxで動作します',
          'コードなし、Python なし、ベクトルデータベース設定なし — AnythingLLM に LanceDB が組み込まれている',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: '構築するもの', anchor: '#stack-overview' },
      { label: '前提条件', anchor: '#prerequisites' },
      { label: 'ステップ 1: Ollama をインストール (3 分)', anchor: '#step-1-install-ollama' },
      { label: 'ステップ 2: Qwen3 8B をプル (7 分)', anchor: '#step-2-pull-model' },
      { label: 'ステップ 3: AnythingLLM をインストール (4 分)', anchor: '#step-3-install-anythingllm' },
      { label: 'ステップ 4: Embedding モデルを設定 (3 分)', anchor: '#step-4-configure-embedding' },
      { label: 'ステップ 5: 最初の PDF をアップロード (5 分)', anchor: '#step-5-upload-pdfs' },
      { label: 'ステップ 6: クエリをテスト (5 分)', anchor: '#step-6-test-queries' },
      { label: 'ステップ 7: Chunk サイズを調整 (2 分)', anchor: '#step-7-tune-chunks' },
      { label: 'サンプルクエリと予想される回答', anchor: '#sample-queries' },
      { label: 'トラブルシューティング', anchor: '#troubleshooting' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '関連資料', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**スタック:** Ollama が LLM を実行、AnythingLLM が UI + ベクトルストアを管理、Qwen3 8B Q4_K_M が回答、nomic-embed-text-v1.5 が取得。',
          '**所要時間:** 合計約30分(目安)。一番長いのは通常5.2 GBのモデルのダウンロードで、100 Mbpsで約7分、50 Mbpsで約14分です。',
          '**ハードウェア:** 16GB RAM が実用的な最小値。8GB は Phi-4 Mini と小規模データセットのみ対応。',
          '**プライバシー:** Ollama、内蔵のベクトルDB、ローカルのembedderを使う場合、PDFと質問は手元のPCで処理されます。AnythingLLMは標準で匿名の利用状況テレメトリを送信します。設定のPrivacyで無効にできます。',
          '**コードなし:** Python なし、terminal コマンドは 2 つの Ollama コマンドのみ。AnythingLLM はドラッグ＆ドロップ式 desktop app。',
          '**標準のembedderを変更:** AnythingLLMの初期設定はall-MiniLM-L6-v2という小型モデルで、主に英語で学習されています。ステップ4でnomic-embed-text-v1.5に切り替えます。',
          '**チャンクの重なりを増やす:** AnythingLLMはチャンクを文字数で数え、ドキュメント上の標準は1000文字・重なり20文字です。PDFでは重なり200が出発点として妥当です。ステップ7を参照してください。',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: '構築するもの',
        content:
          '**自己完結型 desktop RAG システム: PDF をドラッグして質問するチャットウィンドウ。** 4 つのオープンソースコンポーネント、すべて無料、全てノートパソコンで実行:',
        items: [
          '**Ollama** — ローカル LLM ランタイム。Model ファイルを管理、localhost:11434 で OpenAI 互換 API を公開。Answer model を提供。',
          '**Qwen3 8B (Q4_K_M)** — AlibabaのQwenチームによる80億パラメータのチャットモデル。量子化版のダウンロードは5.2 GBです。回答を書く役割です。',
          '**AnythingLLM Desktop** — 画面、ベクトルDB、RAGの処理をまとめたアプリ。LanceDBを内蔵し、PDF、DOCX、TXT、Markdown、EPUBを読み込め、LLMプロバイダーとしてOllamaを使えます。本ガイドはv1.21.0のドキュメントで確認しています。',
          '**nomic-embed-text-v1.5** — 埋め込みモデル。ダウンロードは274 MB、768次元ベクトルで、Ollamaで実行します。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'ローカルRAGは、実行環境(Ollama)、回答モデル(Qwen3 8B)、画面とベクトルDB(AnythingLLM)、埋め込みモデル(nomic-embed-text-v1.5)の4つを1台のPCでつないだもので、クラウドのモデルAPIは不要です。',
          },
          {
            type: 'plain-terms',
            text: 'PDFを追加して質問すると、根拠の箇所つきで回答が返ります。役割は4つです。Ollamaがモデルを実行し、Qwen3 8Bが回答を書き、AnythingLLMがチャンクとベクトルを管理し、nomic-embed-text-v1.5が文章を検索用のベクトルに変換します。4つとも無料でダウンロードできます。',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'AnythingLLMには独自のローカルモデル実行環境と内蔵embedderもあり、Ollamaなしでも動きます。本ガイドでは両方にOllamaを使い、ステップ4で設定します。',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: '開始前に必要なもの',
        content:
          '**16GB RAM、空き容量20GBのPC、ダウンロード用のネット接続、約30分が必要です。** OllamaはmacOS 14以降、Windows 10 22H2以降、またはLinuxが必要です。AnythingLLM Desktop 1.21.0はmacOS 13.3以降が必要です。',
        items: [
          '**RAM:** 16GB は Qwen3 8B Q4 + AnythingLLM + 通常の desktop app の実用最小値。8GB は Phi-4 Mini Q4 で動作 — ステップ 2 の代替を参照。',
          '**ディスク:** 空き20GBあれば余裕があります。Qwen3 8Bは5.2 GB、埋め込みモデルは274 MBで、ほかに2つのアプリと文書のベクトルデータが必要です。',
          '**回線:** 5.2 GBのモデルは100 Mbpsで約7分、50 Mbpsで約14分、25 Mbpsで約28分です。',
          '**権限:** WindowsのOllamaは管理者権限なしでインストールできます。macOSでは`ollama`コマンドをPATHに追加する許可を一度求められることがあります。Linuxのインストールスクリプトはsudoを使います。',
          '**ドキュメント準備:** 開始に 5–20 PDF。より大きいセットも動作、小セットで取得品質テストが高速。',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: 'ステップ 1: Ollama をインストール (3 分)',
        content:
          '**ollama.com/download から OS 用 Ollama installer をダウンロード、実行。Installer が `ollama` CLI を PATH に追加、バックグラウンドサービス開始。** 設定選択肢なし。',
        items: [
          '**macOS:** `.dmg` をダウンロード、Ollama を Applications にドラッグ、1 回起動して CLI helper をインストール。Service が実行中はメニューバーに llama icon。',
          '**Windows:** `.exe` をダウンロード、実行、デフォルト受け入れ。Ollama はインストール後にバックグラウンドサービスで実行 — 別途起動不要。',
          '**Linux:** 1 行インストール: `curl -fsSL https://ollama.com/install.sh | sh`。Script が systemd unit を登録；`sudo systemctl start ollama` で開始。',
          '**確認:** Terminal を開き `ollama --version` 実行。Version 文字列が表示されるはず。Command not found ならば Terminal を再起動して PATH を更新。',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: '`ollama --version` は成功するがその後のステップで "localhost:11434 接続拒否" エラーが出る場合、バックグラウンドサービスが自動起動していません。macOS: Applications から app 起動。Linux: `sudo systemctl start ollama`。Windows: Ollama tray icon を開く。',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: 'ステップ 2: Qwen3 8B をプル (7 分)',
        content:
          '**ターミナルで`ollama pull qwen3:8b`を実行します。量子化済みの5.2 GBのモデルがダウンロードされ、Ollamaに登録されます。** 一般的な家庭回線では、これが一番長いステップです。',
        items: [
          '**ダウンロードサイズ:** 5.2 GB (Q4_K_M)。100 Mbpsで約7分、50 Mbpsで約14分、25 Mbpsで約28分です。',
          '**進捗を見る:** Ollama がパーセンテージとレートを表示。ダウンロードが中断されても再実行で再開 — `ollama list` で確認。',
          '**Model の smoke test:** ダウンロード完了後、`ollama run qwen3:8b` 実行、"2+2 は?" と聞く。妥当な回答を確認。`/bye` で終了。',
          '**RAMが少ない場合:** 8GBなら`ollama pull phi4-mini`(Phi-4 Mini、2.5 GB)を実行し、ステップ4でそのモデルを選びます。長い文書では回答の質が下がります。',
        ],
        codeBlock:
          '# 16GB RAM 推奨\nollama pull qwen3:8b\n\n# 8GB RAM 代替\nollama pull phi4-mini\n\n# Quick smoke test (終了: /bye)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'すでに他の Ollama model がある? `ollama list` で全て表示。複数 model をインストール維持、AnythingLLM workspace 設定で切り替え可能。',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: 'ステップ 3: AnythingLLM Desktop をインストール (4 分)',
        content:
          '**[anythingllm.com](https://anythingllm.com)からAnythingLLM Desktopをダウンロードし、インストーラーを実行してアプリを開きます。** ローカルで使うだけならアカウントは不要です。',
        items: [
          '**macOS:** `.dmg` をダウンロード、AnythingLLM を Applications にドラッグ、起動。macOS がアプリ開発者確認を要求する場合、システム設定 → プライバシー で "開く" をクリック。',
          '**Windows:** `.exe`インストーラーを使い、現在のユーザーのみにインストールします。AnythingLLMのドキュメントは全ユーザー向けのインストールを推奨していません。Windows SmartScreenの警告が出たら、公式サイトのファイルか確認してから進んでください。',
          '**Linux:** [公式インストールスクリプト](https://docs.anythingllm.com/installation-desktop/linux)を使います。`curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh`のあと、`chmod +x installer.sh`と`./installer.sh`を実行します。AppImageを取得し、Ubuntuで必要なAppArmorルールの作成も案内されます。',
          '**初回起動:** 画面の案内に従います。LLMプロバイダーは最初にOllamaを選んでも、後から設定で変更してもかまいません(ステップ4)。',
          '**Workspace 作成:** プロンプト時、最初の workspace に説明的な名前を付ける ("研究論文"、"契約"、"個人メモ")。各 workspace が独自の document collection と embedding store を持つ。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLMは内蔵のモデルプロバイダーを初期選択することがあります。回答を評価する前に、LLMプロバイダーがOllamaの`qwen3:8b`になっているか確認してください。',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: 'ステップ 4: AnythingLLM を Ollama に接続、embedder を変更 (3 分)',
        content:
          '**AnythingLLM 設定 → LLM 選好 を開く。Provider に "Ollama" 選択、URL を `http://127.0.0.1:11434` に設定、Model dropdown から `qwen3:8b` を選択。保存。次に Embedding 選好 を開き、デフォルトから `nomic-embed-text` (via Ollama) に変更。**',
        items: [
          '**LLM 選好 panel:** Provider = Ollama、Endpoint = `http://127.0.0.1:11434`、Model = `qwen3:8b`。"変更を保存" クリック。緑の checkmark が接続確認。',
          '**Embedding Preference画面:** 標準はAnythingLLM内蔵のembedder(all-MiniLM-L6-v2)です。先にターミナルで`ollama pull nomic-embed-text`(274 MB)を実行し、プロバイダーをOllamaにして`nomic-embed-text:latest`を選び、保存します。',
          '**Re-embedding 警告:** 旧 embedder で既に document を追加していれば、AnythingLLM が re-embed を促す。新規インストールならば document がないので prompt なし。',
          '**ベクトル DB:** デフォルト (LanceDB) のまま。ローカル、ファイルバック、ゼロ config。PGVector や Qdrant が特に必要な場合のみ変更。',
        ],
        codeBlock:
          '# Embedding 選好 panel を開く前に Terminal で実行\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'nomic-embed-text-v1.5を使う理由は、オープンなライセンス(Apache 2.0)で、Ollamaで動き、標準の小型モデルより長い入力を扱えることです。他の候補は[埋め込みモデル比較](/ja/power-local-llm/best-embedding-models-local-rag)をご覧ください。',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: 'ステップ 5: 最初の PDF をアップロード (5 分)',
        content:
          '**ワークスペースの文書管理画面を開き、PDFを5〜20件アップロードしてワークスペースに移動し、「Save and Embed」をクリックします。** AnythingLLMがテキストを抽出してチャンクに分割し、Ollamaで埋め込みを作成してLanceDBに保存します。チャット欄に直接ドロップしたファイルは、埋め込みではなく全文として添付されます。',
        items: [
          '**対応形式:** PDF、DOCX、TXT、MD、EPUB、Webリンク。テキストがまったくないPDFは内蔵OCRが試されます。画質の悪いスキャンは、先に自分でOCRをかけてください(トラブルシューティング参照)。',
          '**処理時間:** 解析と埋め込みの時間はハードウェア、ページ数、OCRの有無で変わります。まず少数のファイルで結果を確認してから、大きなフォルダーを追加してください。',
          '**Embedding 中 RAM:** Ollama が embedding model (~280MB) を最初の request で load、cache 維持。以降の embed は cache 再利用。',
          '**"Workspace に移動":** Upload 後、AnythingLLM が document を "limbo" pool に配置。明示的に "Workspace に移動" → "保存して embedding" をクリック時のみクエリ可能に。このニステップは意図的 — embedding コスト前に preview 可能。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'スキャンしたPDFはテキスト層が壊れていることがあります。画面では正常に見えても抽出結果が意味不明になり、検索に失敗します。`pdftotext file.pdf -`(poppler-utils)で実際の中身を確認できます。',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: 'ステップ 6: クエリをテスト (5 分)',
        content:
          '**ワークスペースのチャットに質問を入力します。AnythingLLMは質問をベクトル化し、LanceDBから最も近いチャンクを取り出してプロンプトに加え、Ollamaに送って回答を表示します。** 所要時間はハードウェアとモデルによります。',
        items: [
          '**Fact-recall query で開始:** "あなたの PDF の [特定用語] とは?" — 取得 grounding をテスト。回答は PDF を引用し正確な phrasing を例示すべき。',
          '**次に synthesis query:** "[著者/document title] の主論を要約。" — model が複数 chunk を統合する能力をテスト。',
          '**次に comparison query** (PDF に比較可能 content がある場合): "[doc A] と [doc B] は [topic] をどう扱う?" — cross-document 取得をテスト。',
          '**引用を検査:** AnythingLLM は各回答の下に source chunk を表示。クリックして、model が正しい passage から根拠を取ったか確認。引用が off-topic なら、取得が broken — ステップ 7 参照。',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: 'ステップ 7: Chunk サイズを調整 (2 分)',
        content:
          '**Settings → AI Providers → Text Splitter & Chunkingを開き、Text Chunk Sizeは1000のまま、Text Chunk Overlapを20から200に上げて保存します。次に文書をワークスペースから外し、もう一度埋め込みます。** どちらの値もトークンではなく文字数です。',
        items: [
          '**重なりを増やす理由:** チャンクの境目で切れた文が、どちらかのチャンクに丸ごと残りやすくなります。英語の1000文字はおよそ250トークンです。',
          '**再埋め込み:** 新しい分割設定は、変更後に埋め込んだ文書にだけ適用されます。既存の文書は一度外して埋め込み直すまで古いチャンクのままです。',
          '**Max Context Snippets:** ワークスペース設定のVector Databaseにあり、標準は4です。細部が抜けるなら6〜8、無関係なチャンクに引きずられるなら2〜3を試してください。',
          '**Prompt template:** AnythingLLM は system prompt を Workspace → Chat 設定 → Prompt で公開。デフォルト OK；specific failure mode がある場合のみ tune。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '変更の前後で同じ5つの質問をして比べ、設定は一度に1つだけ変えてください。両方の値は[AnythingLLMのテキスト分割ドキュメント](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting)で説明されています。',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: 'サンプルクエリと期待される回答',
        content:
          '**正しく調整されたローカル RAG システムは fact-recall を source から逐語的に回答、求められれば synthesis、使用した chunk を引用。** 研究論文 workspace での 3 つの例と健全なシステム が返すもの:',
        rows: [
          {
            'Query 型': 'Fact-recall',
            'Example': 'Smith et al. 2024 は何のサンプルサイズを使用した?',
            '健全な回答パターン': 'Methods section からの直接引用 + chunk への引用',
            '失敗パターン': '引用なしの generic 回答 ("通常、研究者は 100–500 人の参加者")',
          },
          {
            'Query 型': 'Synthesis',
            'Example': 'この論文の主要な貢献を要約。',
            '健全な回答パターン': 'Abstract + Conclusion chunk から 3–5 文',
            '失敗パターン': 'Title 反復または abstract から 1 文引用のみ',
          },
          {
            'Query 型': 'Cross-document',
            'Example': 'Smith と Jones は chunk overlap をどう異なる見方する?',
            '健全な回答パターン': '両論文からの引用、明示的帰属',
            '失敗パターン': '1 論文のみ引用、または chunk にない disagreement を発明',
          },
        ],
        columns: ['Query 型', 'Example', '健全な回答パターン', '失敗パターン'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '健全なローカル RAG 回答は fact-recall で source chunk を逐語引用、summary query で chunk を跨ぐ synthesis、使用した chunk ID を引用 — 引用なしの generic 回答は model problem でなく取得 problem を合図。',
          },
          {
            type: 'plain-terms',
            text: '回答が "通常、研究者は 100-500 人の参加者" 的に聞こえ、"Smith et al. 287 人を使用 (Methods p.4)" でなければ、取得が broken、model が training data から guessing。取得を先に修理 (chunk size、embedder、similarity threshold)、model を変更する前に。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'この 3 query pattern を各 retrieval config 変更後のテストセットとして使用。Fact-recall が still misses だが synthesis 機能すれば chunks が粗い。Synthesis は miss だが fact-recall 機能すれば top-k が低い。Fail パターンがどの knob を回すかを伝える。',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-ja.svg',
        imageCaption: '3つのRAGクエリタイプ: 事実確認(直接引用+出典=正常)、合成(概要+結論から3–5文=正常)、文書横断(両論文から引用=正常)。緑=正常、赤=検索障害 — 回答モデルではなく検索を先に修正。',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: '何か壊れた時: 6 つの一般的な failure mode と fix',
        content:
          '**ほぼ全て failure が 6 カテゴリに該当。Symptom を行に match、fix を apply。**',
        rows: [
          {
            'Symptom': 'AnythingLLM が "Ollama に接続できません" を表示',
            '推定される原因': 'Ollama service が実行していない、または endpoint 不正',
            'Fix': '`ollama serve` を実行 (または app/service を再起動)。Endpoint が `http://127.0.0.1:11434` であり `localhost:11434` でないことを確認 (Windows で alias が時々失敗)。',
          },
          {
            'Symptom': 'Model pull が 0% または 99% で stall',
            '推定される原因': 'CDN edge issue または disk full',
            'Fix': 'Ctrl+C で cancel、`df -h` で disk space 確認、同じ `ollama pull` を再実行 — Ollama が last byte から resume。',
          },
          {
            'Symptom': 'Embedding step が hang している風',
            '推定される原因': 'Ollama が embedding model を初回 load',
            'Fix': '1分ほど待ちます。最初のリクエストではモデルをメモリに読み込む必要があります。変化がなければOllamaが起動しているか確認してください。',
          },
          {
            'Symptom': '取得が query に無関係な chunk を返す',
            '推定される原因': '質問とチャンクの一致が弱い(標準embedder、重なりが少ない)',
            'Fix': 'ステップ4(nomic-embed-text)とステップ7(重なり200)を適用し、文書を外して埋め込み直します。',
          },
          {
            'Symptom': '回答が短い、generic、source との engagement を拒否',
            '推定される原因': '別のLLMが選ばれたまま、または取得する文脈が少なすぎる',
            'Fix': 'LLM 選好が `qwen3:8b` を表示するか確認。Top-K を 4 から 6 に増加。',
          },
          {
            'Symptom': 'Scanned-image PDF は upload するが empty chunk を produce',
            '推定される原因': 'スキャンPDFで、内蔵OCRが失敗したか精度が低い',
            'Fix': '[OCRmyPDF](https://ocrmypdf.readthedocs.io)で自分でOCRをかけます(`ocrmypdf input.pdf output.pdf`)。その後、新しいファイルをアップロードします。',
          },
        ],
        columns: ['Symptom', '推定される原因', 'Fix'],
      },
      regionalContext: {
        id: 'regional-context',
        title: '日本ユーザーのための活用ポイント',
        content:
          'ローカルRAGは文書をクラウドのAI事業者に送らないため、データ保護に役立つ場合があります。ただし、それだけで法令やガイドラインへの適合が保証されるわけではありません。本記事は法的助言ではありません。',
        items: [
          '**社内ガバナンス:** 経済産業省などのAI関連ガイドラインや社内規程を確認してください。ローカル実行は要件の一部を満たしやすくするだけです。',
          '**個人情報の扱い:** 手元で処理しても、利用目的、アクセス制御、削除などの責任は残ります。必要に応じてテレメトリを無効にしてください。',
          '**導入の進め方:** まず機密情報を含まない文書を使い、1台のPCで試すのがおすすめです。ソフトウェアは無料ですが、ハードウェアと運用の手間はかかります。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ollama のインストールが失敗する場合は?',
            a: 'まず動作要件を確認してください。OllamaはmacOS 14以降、またはWindows 10 22H2以降が必要です。ダウンロードは[ollama.com/download](https://ollama.com/download)からのみ行ってください。Linuxのインストールスクリプトはsudoが必要です。使えない場合は[手動インストール手順](https://docs.ollama.com/linux)に従ってください。',
          },
          {
            q: 'Embedding step が遅い理由は?',
            a: '起動後の最初の埋め込みは、Ollamaが埋め込みモデルをメモリに読み込むため遅くなります。2回目以降は速くなります。ずっと遅い場合は、他のアプリを閉じてRAMを空け、スキャンファイルでOCRが動いていないか確認してください。',
          },
          {
            q: 'いくつの PDF を一度に upload できる?',
            a: '多数のファイルを一度に選択できます。快適に扱える数はRAM、ディスク、解析時間によるので、分けて追加してください。大量の場合は[1000件のPDFとローカルでチャットする方法](/ja/power-local-llm/chat-with-1000-pdfs-locally)をご覧ください。',
          },
          {
            q: 'Password-protected PDF に使用可能?',
            a: '先にパスワードを解除します。たとえば`qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf`(qpdfは無料)を実行し、新しいファイルをアップロードします。AnythingLLMは抽出したテキストをディスクに保存するので、機密性が高い場合は解除済みのコピーを削除し、保存フォルダーを保護してください。',
          },
          {
            q: '取得が wrong chunk を返す場合は?',
            a: '順に試してください。nomic-embed-textに切り替え(ステップ4)、重なりを200にして埋め込み直し(ステップ7)、Max Context Snippetsを4から6に上げます。それでも合わない場合は、繰り返しのヘッダーを削る、長いPDFを章ごとに分けるなど文書を整えてください。',
          },
          {
            q: 'Qwen3 8B 以外のモデルを使うべき?',
            a: '16GB RAMならQwen3 8Bが妥当な出発点です。8GBならPhi-4 Mini(2.5 GB)を使ってください。24GB以上なら`qwen3:14b`のような大きいモデルも試せます。日本語の文書では多言語対応の埋め込みモデルも試してください。どの箇所が見つかるかはembedderで決まります。',
          },
          {
            q: '後でモデルを update する方法は?',
            a: '`ollama pull qwen3:8b` を再実行 latest build 取得、AnythingLLM を再起動して model version を re-detect。Completely different model に switch するには、`ollama pull <new-model>` 実行、AnythingLLM setting の LLM 選好 dropdown を変更 — re-embedding 不要 (embedding は model でなく embedder に依存)。',
          },
          {
            q: '別のコンピュータに移動可能?',
            a: 'はい。Ollamaのモデルは、macOSでは`~/.ollama/models`、Windowsでは`%USERPROFILE%\\.ollama\\models`、Linuxのシステムサービスでは通常`/usr/share/ollama/.ollama/models`にあります。AnythingLLM Desktopのデータは`~/Library/Application Support/anythingllm-desktop/storage`(macOS)、`%APPDATA%\\anythingllm-desktop\\storage`(Windows)、`~/.config/anythingllm-desktop/storage`(Linux)です。両方のアプリを終了してフォルダーをコピーし、新しいPCに同じバージョンを入れてください。',
          },
          {
            q: 'PDF が scanned image の場合は?',
            a: '多くの場合は使えます。PDFにテキストがないと、AnythingLLMは内蔵OCRを試します。結果が悪い場合やテキスト層が壊れている場合は、先に`ocrmypdf --force-ocr input.pdf output.pdf`で処理してください([OCRmyPDF](https://ocrmypdf.readthedocs.io)はオープンソースでTesseractを使います。日本語は`-l jpn+eng`で指定します)。',
          },
          {
            q: 'Document database をバックアップする方法は?',
            a: 'AnythingLLMを終了し、保存先フォルダーをバックアップ用ドライブにコピーします。macOSは`~/Library/Application Support/anythingllm-desktop/storage`、Windowsは`%APPDATA%\\anythingllm-desktop\\storage`、Linuxは`~/.config/anythingllm-desktop/storage`です。解析済み文書、ベクトルDB、チャット履歴を含むアプリのDBが入っています。バージョン1.21.0以降は、Settings → Admin → General Settingsで保存先を変更することもできます。',
          },
          {
            q: 'ローカルRAGがPDFを無視する、うまく動かないのはなぜですか？',
            a: '4点を確認してください。1) ファイルがチャットへの添付だけでなく、ワークスペースに埋め込まれていること。2) 抽出されたテキストが読めること(スキャンは文字化けすることがあります)。3) ワークスペース設定の文書類似度のしきい値が厳しすぎないこと(低めを試してください)。4) embedderが言語に合っていること(標準モデルは主に英語で学習されています)。embedderやチャンク設定を変えたら、埋め込み直してください。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI: 最高のローカル RAG](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — AnythingLLM に commit する前に代替を評価したいリーダー向け。',
          '[2026 ローカル RAG の最高 Embedding モデル](/ja/power-local-llm/best-embedding-models-local-rag) — nomic-embed-text より優秀な取得を望むリーダー向け。',
          '[内蔵RAG対応のローカルAIアプリおすすめ3選：ファイルとチャット（ベクトルDB不要）](/ja/power-local-llm/local-ai-app-with-built-in-rag) — AnythingLLM より even simpler を実現したいリーダー向け。',
          '[RAG 説明: リアルデータに基づいた AI 回答 (2026)](/ja/prompt-engineering/rag-explained) — RAG とは何か、なぜ各 component が重要かの concept authority。',
          '[ローカル LLM ハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) — ノートパソコンだけでなく hardware も選択中のリーダー向けの sizing reference。',
          '[Power Local LLM Hub](/ja/power-local-llm) — cluster 用の complete guide library。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/ja/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': '30分でローカルRAGシステムを構築: Ollama + AnythingLLM',
      'description':
        '約30分でPDFと対話できるローカルRAGを構築。OllamaとAnythingLLMのインストール、埋め込みモデルの設定、チャンク調整、よくある不具合の直し方。',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'ローカル RAG' },
      ],
      'speakable': {
        '@type': 'SpeakableSpecification',
        'cssSelector': ['.article-intro', '#key-takeaways'],
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'ホーム',
          'item': 'https://www.promptquorum.com/ja',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/ja/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': '30分でローカルRAGシステムを構築',
          'item': 'https://www.promptquorum.com/ja/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-zh.webp',
    title: '30分钟在本地PDF上构建RAG系统（Ollama + AnythingLLM）',
    seoTitle: '30分钟本地PDF RAG系统 2026：Ollama + AnythingLLM',
    intro:
      '在16 GB内存笔记本上搭建个人RAG的分步教程。组件：Ollama、Qwen3 8B、AnythingLLM、nomic-embed-text。从安装到与自己的PDF对话，大约需要30分钟。',
    metaDescription:
      '约30分钟搭建能和PDF对话的本地RAG：安装Ollama与AnythingLLM、选择嵌入模型、设置分块，并解决常见故障。',
    twitterDescription:
      '约30分钟在笔记本上和自己的PDF对话：Ollama、Qwen3 8B、AnythingLLM、nomic-embed-text分步教程。',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['16 GB内存笔记本', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: '希望在自己笔记本上搭建可用个人RAG系统、无需依赖云端API的开发者和高级用户。',
    readTime: '约12分钟阅读',
    educationalLevel: 'Beginner',
    primaryTerm: '本地PDF RAG系统',
    targetKeywords: [
      '本地rag pdf教程',
      'ollama anythingllm rag',
      '本地与pdf对话',
      '本地rag 30分钟搭建',
      '笔记本私有rag',
    ],
    leadAnswerBlock:
      '**安装Ollama，下载Qwen3 8B，安装AnythingLLM并连接到Ollama，把嵌入模型换成nomic-embed-text，将PDF加入工作区后提问。在16 GB内存的笔记本上约需30分钟，通常模型下载耗时最长。**',
    quickAnswerTop: {
      zh: {
        question: '如何在30分钟内为我的PDF构建本地RAG系统？',
        answer:
          '安装Ollama（3分钟）、下载Qwen3 8B（100 Mbps下约7分钟）、安装AnythingLLM（4分钟）、连接Ollama并把嵌入模型换成nomic-embed-text（3分钟）、添加PDF（5分钟）、测试提问（5分钟）、设置分块（2分钟）。在16 GB内存的笔记本上合计约30分钟；这些时间是估计值，取决于网速和硬件。选用本地提供方时，对话不需要云端API。',
        bullets: [
          '技术栈：Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          '硬件最低要求：16 GB内存、20 GB可用磁盘、现代CPU（任意Apple Silicon、Ryzen 5000+、Intel 11代+）',
          '下载应用和模型需要联网；使用本地提供方时，回答在你的电脑上生成',
          '支持 macOS 14+、Windows 10 22H2 及以上版本和 Linux',
          '无需编写代码、无需Python、无需配置向量数据库——AnythingLLM内置LanceDB',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: '要点总结', anchor: '#key-takeaways' },
      { label: '你将构建什么', anchor: '#stack-overview' },
      { label: '开始前的准备', anchor: '#prerequisites' },
      { label: '第1步：安装 Ollama（3分钟）', anchor: '#step-1-install-ollama' },
      { label: '第2步：拉取 Qwen3 8B（7分钟）', anchor: '#step-2-pull-model' },
      { label: '第3步：安装 AnythingLLM Desktop（4分钟）', anchor: '#step-3-install-anythingllm' },
      { label: '第4步：配置嵌入模型（3分钟）', anchor: '#step-4-configure-embedding' },
      { label: '第5步：上传第一批 PDF（5分钟）', anchor: '#step-5-upload-pdfs' },
      { label: '第6步：测试查询（5分钟）', anchor: '#step-6-test-queries' },
      { label: '第7步：调整分块大小（2分钟）', anchor: '#step-7-tune-chunks' },
      { label: '示例查询与预期回答格式', anchor: '#sample-queries' },
      { label: '故障排查', anchor: '#troubleshooting' },
      { label: '常见问题', anchor: '#faq' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**技术栈：** Ollama 运行 LLM，AnythingLLM 提供界面和向量存储，Qwen3 8B Q4_K_M 负责回答，nomic-embed-text-v1.5 负责检索。',
          '**时间：** 总计约30分钟（估计）。最耗时的通常是下载5.2 GB的模型：100 Mbps约7分钟，50 Mbps约14分钟。',
          '**硬件：** 16 GB内存是实际最低门槛。8 GB内存仅在使用 Phi-4 Mini 且文档量较小时可用——参见备选模型说明。',
          '**隐私：** 使用Ollama、内置向量库和本地嵌入模型时，PDF和提问都在你的电脑上处理。AnythingLLM默认发送匿名使用遥测，可在设置的Privacy中关闭。',
          '**无需编码：** 除两条 Ollama 命令外，零 Python、零终端操作。AnythingLLM 是带拖拽文档导入功能的桌面应用。',
          '**更换默认嵌入模型：** AnythingLLM默认使用all-MiniLM-L6-v2，这是一个主要用英文训练的小模型。第4步换成nomic-embed-text-v1.5。',
          '**增大分块重叠：** AnythingLLM按字符计算分块，文档中的默认值是1000字符、重叠20。处理PDF时，把重叠设为200是合理的起点。见第7步。',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: '你将构建什么',
        content:
          '**一个独立的桌面RAG系统：一个可拖入PDF并提问的对话窗口。** 四个开源组件，全部免费，全部运行在你的笔记本上：',
        items: [
          '**Ollama** — 本地LLM运行时。管理模型文件，在localhost:11434暴露OpenAI兼容API。提供回答模型。',
          '**Qwen3 8B（Q4_K_M）** — 阿里巴巴通义千问团队的80亿参数对话模型，量化版下载大小为5.2 GB，负责生成回答。',
          '**AnythingLLM Desktop** — 界面、向量库和RAG流程一体。内置LanceDB，可读取PDF、DOCX、TXT、Markdown和EPUB，并能用Ollama作为LLM提供方。本教程依据v1.21.0的文档核对。',
          '**nomic-embed-text-v1.5** — 嵌入模型，下载大小274 MB，768维向量，通过Ollama运行。',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '本地RAG由四部分组成——运行时（Ollama）、回答模型（Qwen3 8B）、界面与向量库（AnythingLLM）和嵌入模型（nomic-embed-text-v1.5）——在同一台电脑上连接，不需要云端模型API。',
          },
          {
            type: 'plain-terms',
            text: '添加PDF、提出问题，就能得到附带来源段落的回答。四个组件分工明确：Ollama运行模型，Qwen3 8B撰写回答，AnythingLLM管理分块和向量，nomic-embed-text-v1.5把文本变成检索用的向量。四者都可免费下载。',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'AnythingLLM自带本地模型运行环境和内置嵌入模型，不装Ollama也能用。本教程两者都用Ollama，在第4步设置。',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: '开始前的准备',
        content:
          '**需要一台16 GB内存、20 GB可用空间的电脑，下载用的网络，以及约30分钟。** Ollama要求macOS 14及以上、Windows 10 22H2及以上或Linux。AnythingLLM Desktop 1.21.0要求macOS 13.3及以上。',
        items: [
          '**内存：** 16 GB是 Qwen3 8B Q4 + AnythingLLM + 日常桌面应用同时运行的实际最低门槛。8 GB内存可使用 Phi-4 Mini Q4 替代——参见第2步备选方案。',
          '**磁盘：** 留出20 GB较为宽裕。Qwen3 8B下载5.2 GB，嵌入模型274 MB，另外还有两个应用和文档的向量数据。',
          '**网络：** 5.2 GB的模型在100 Mbps下约7分钟，50 Mbps约14分钟，25 Mbps约28分钟。',
          '**权限：** Windows上安装Ollama无需管理员权限。macOS上可能会请求一次权限，把`ollama`命令加入PATH；Linux安装脚本需要sudo。',
          '**准备文档：** 准备5–20个PDF开始测试。数量更多也可以，但小集合更便于快速验证检索质量。',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: '第1步：安装 Ollama（3分钟）',
        content:
          '**从 ollama.com/download 下载对应操作系统的 Ollama 安装包并运行。安装程序会将`ollama`命令添加至PATH并启动后台服务。** 无需进行任何配置选择。',
        items: [
          '**macOS：** 下载`.dmg`，将 Ollama 拖入"应用程序"，首次启动以安装CLI助手。服务运行时菜单栏会显示羊驼图标。',
          '**Windows：** 下载`.exe`，运行后接受默认设置。安装后 Ollama 以后台服务形式运行——无需单独启动。',
          '**Linux：** 一行安装命令：`curl -fsSL https://ollama.com/install.sh | sh`。脚本会注册systemd单元；执行`sudo systemctl start ollama`启动。',
          '**验证：** 打开终端，运行`ollama --version`，应看到版本号字符串。若提示命令未找到，请重启终端以加载更新后的PATH。',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: '若`ollama --version`正常但后续步骤提示"localhost:11434连接被拒绝"，说明后台服务未自动启动。macOS：从"应用程序"启动该应用。Linux：`sudo systemctl start ollama`。Windows：点击 Ollama 托盘图标。',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: '第2步：拉取 Qwen3 8B（7分钟）',
        content:
          '**在终端运行`ollama pull qwen3:8b`，下载5.2 GB的量化模型并注册到Ollama。** 在普通家庭宽带下，这是最耗时的一步。',
        items: [
          '**下载大小：** 5.2 GB（Q4_K_M）。100 Mbps约7分钟，50 Mbps约14分钟，25 Mbps约28分钟。',
          '**查看进度：** Ollama会打印进度百分比和速率。下载中断后可重新运行同一命令——Ollama会从上次中断处续传。',
          '**冒烟测试：** 下载完成后，运行`ollama run qwen3:8b`，询问"2+2等于多少？"，确认得到合理回答。输入`/bye`退出。',
          '**内存较小时：** 8 GB内存可运行`ollama pull phi4-mini`（Phi-4 Mini，2.5 GB），并在第4步选择该模型。处理长文档时回答质量会差一些。',
        ],
        codeBlock:
          '# 推荐用于16 GB内存\nollama pull qwen3:8b\n\n# 8 GB内存备选方案\nollama pull phi4-mini\n\n# 快速冒烟测试（输入/bye退出）\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: '已安装了其他 Ollama 模型？`ollama list`可查看所有已安装模型。你可以同时保留多个模型，并在 AnythingLLM 工作区设置中随时切换。',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: '第3步：安装 AnythingLLM Desktop（4分钟）',
        content:
          '**从[anythingllm.com](https://anythingllm.com)下载AnythingLLM Desktop，运行安装程序并打开应用。** 本地使用无需账号。',
        items: [
          '**macOS：** 下载`.dmg`，将 AnythingLLM 拖入"应用程序"，启动。若 macOS 提示确认开发者身份，在"系统设置→隐私与安全性"中点击"仍要打开"。',
          '**Windows：** 下载`.exe`安装包，只为当前用户安装；AnythingLLM文档不建议为所有用户安装。如果Windows SmartScreen弹出警告，请先确认文件来自官网。',
          '**Linux：** 使用[官方安装脚本](https://docs.anythingllm.com/installation-desktop/linux)：先运行`curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh`，再运行`chmod +x installer.sh`和`./installer.sh`。脚本会下载AppImage，并询问是否创建Ubuntu所需的AppArmor规则。',
          '**首次启动：** 按提示完成设置。LLM提供方可以一开始就选Ollama，也可以之后在设置中修改（第4步）。',
          '**创建工作区：** 提示时，为第一个工作区起一个有意义的名称（如"研究论文"、"合同文件"、"个人笔记"）。每个工作区有独立的文档集合和向量存储。',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLM可能预选它自带的模型提供方。评价回答质量之前，请确认LLM提供方是Ollama且模型为`qwen3:8b`。',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: '第4步：连接 AnythingLLM 至 Ollama 并切换嵌入模型（3分钟）',
        content:
          '**打开 AnythingLLM 设置→LLM偏好。选择"Ollama"作为提供者，URL设为`http://127.0.0.1:11434`，从模型下拉列表选择`qwen3:8b`，保存。然后进入嵌入偏好，通过 Ollama 将嵌入器从默认切换为`nomic-embed-text`。**',
        items: [
          '**LLM偏好面板：** 提供者=Ollama，端点=`http://127.0.0.1:11434`，模型=`qwen3:8b`。点击"保存更改"，绿色对勾表示连接成功。',
          '**Embedding Preference面板：** 默认是AnythingLLM内置嵌入模型（all-MiniLM-L6-v2）。先在终端运行`ollama pull nomic-embed-text`（274 MB），再把提供方设为Ollama，选择`nomic-embed-text:latest`并保存。',
          '**重新嵌入提示：** 若之前已在旧嵌入器下添加了文档，AnythingLLM 会提示重新嵌入。全新安装时尚无文档，不会出现此提示。',
          '**向量数据库：** 保持默认（LanceDB）。它是本地、基于文件的，无需任何配置。仅在明确需要 PGVector 或 Qdrant 时才切换。',
        ],
        codeBlock:
          '# 打开嵌入偏好面板前，先在终端运行此命令\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: '为什么选nomic-embed-text-v1.5？它采用开放许可（Apache 2.0），可通过Ollama运行，能处理比默认小模型更长的输入。其他选择见[嵌入模型对比](/zh/power-local-llm/best-embedding-models-local-rag)。',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: '第5步：上传第一批 PDF（5分钟）',
        content:
          '**打开工作区的文档管理器，上传5–20个PDF，移到工作区后点击“Save and Embed”。** AnythingLLM提取文本、分块、通过Ollama生成向量并存入LanceDB。直接拖进聊天框的文件会作为全文附加，而不会做嵌入。',
        items: [
          '**支持格式：** PDF、DOCX、TXT、MD、EPUB和网页链接。如果PDF完全没有文字，AnythingLLM会尝试内置OCR；扫描质量差时请先自行OCR（见故障排查）。',
          '**耗时：** 解析和嵌入时间取决于硬件、页数以及是否运行OCR。先用少量文件检查效果，再添加大文件夹。',
          '**向量化过程中的内存：** Ollama在首次请求时加载嵌入模型（约274 MB）并保持缓存。后续向量化会复用缓存。',
          '**"移入工作区"：** 上传后，AnythingLLM 将文档放置在"等待区"。必须明确点击"移入工作区"→"保存并向量化"才能使其可查询。这个两步流程是故意设计的——允许你在触发向量化之前预览文档。',
        ],
        callouts: [
          {
            type: 'warning',
            text: '扫描版PDF的文字层可能是乱的：屏幕上看着正常，提取出来却是乱码，检索也就失败了。用`pdftotext file.pdf -`（poppler-utils）可以查看文字层的实际内容。',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: '第6步：测试查询（5分钟）',
        content:
          '**在工作区聊天框输入问题。AnythingLLM把问题向量化，从LanceDB取出最匹配的分块，加入提示词发给Ollama，然后显示回答。** 耗时取决于硬件和模型。',
        items: [
          '**先测试事实召回查询：** "PDF中[某个具体术语]是什么意思？"——测试检索的有效性。回答应引用PDF并准确摘录相关文本。',
          '**再测试综合查询：** "总结[作者/文档标题]的主要论点。"——测试模型整合多个分块的能力。',
          '**最后测试跨文档查询**（仅在你的PDF包含可比较内容时）："比较[文档A]和[文档B]对[主题]的处理方式。"——测试跨文档检索能力。',
          '**检查引用来源：** AnythingLLM 在每条回答下方显示来源分块。点击以验证模型是否基于正确段落作答。若引用内容无关，说明检索存在问题——参见第7步。',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: '第7步：调整分块大小（2分钟）',
        content:
          '**打开 Settings → AI Providers → Text Splitter & Chunking。Text Chunk Size保持1000，把Text Chunk Overlap从20改为200并保存。然后把文档从工作区移除，重新嵌入。** 两个数值的单位都是字符，不是token。',
        items: [
          '**为什么增加重叠：** 在分块边界被切开的句子，更可能完整地出现在其中一个分块里。1000个英文字符约等于250个token。',
          '**重新嵌入：** 新的分块设置只对之后嵌入的文档生效。已有文档要移除后重新嵌入才会改变。',
          '**Max Context Snippets：** 位于工作区设置的Vector Database中，默认为4。回答缺细节时试6–8，无关分块干扰模型时试2–3。',
          '**提示词模板：** AnythingLLM 在工作区→对话设置→提示词下提供系统提示词。默认即可；仅在出现特定失败模式时才调整。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '修改前后问同样的5个问题做对比，每次只改一项。两个参数的说明见[AnythingLLM分块文档](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting)。',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: '回答实际应该是什么样的？',
        content:
          '**一个调校良好的本地RAG系统对事实召回问题会逐字引用来源，对综合问题会整合多个分块，并引用所用分块。** 以下是研究论文工作区的三类示例查询及健康系统的预期回答：',
        rows: [
          {
            '查询类型': '事实召回',
            '示例': 'Smith等人2024年的样本量是多少？',
            '健康回答模式': '直接引用方法章节原文 + 分块来源引用',
            '故障模式': '泛泛作答（"研究人员通常使用100–500名参与者"），无原文引用',
          },
          {
            '查询类型': '综合',
            '示例': '总结这篇论文的主要贡献。',
            '健康回答模式': '从摘要和结论分块提取的3–5句话',
            '故障模式': '只是复述标题或引用摘要中的一句话',
          },
          {
            '查询类型': '跨文档',
            '示例': 'Smith和Jones在分块重叠问题上有何分歧？',
            '健康回答模式': '引用两篇论文的内容并明确标注来源',
            '故障模式': '只引用一篇论文，或捏造一个分块中不存在的分歧',
          },
        ],
        columns: ['查询类型', '示例', '健康回答模式', '故障模式'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '健康的本地RAG回答对事实召回问题会逐字引用来源分块，对摘要问题会跨分块综合，并引用所用的具体分块ID——没有引用的泛泛回答说明检索存在问题，而非模型问题。',
          },
          {
            type: 'plain-terms',
            text: '如果回答是"研究人员通常使用100-500名参与者"而非"Smith等人使用了287名参与者（方法部分，第4页）"，说明检索已失效，模型在依靠训练数据作答。先修复检索（分块大小、嵌入器、相似度阈值），再考虑更换回答模型。',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '每次调整检索配置后，用这三类查询模式作为测试集。若事实召回仍然失败但综合可以，说明分块粒度太粗。若综合失败但事实召回正常，说明Top-k太低。失败的模式告诉你该调哪个参数。',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-zh.svg',
        imageCaption: '3种RAG查询类型: 事实检索(直接引用+来源=正常)、综合归纳(摘要+结论3–5句=正常)、跨文档(两篇论文引用+明确来源=正常)。绿色=正常，红色=检索故障 — 先修复检索再改模型。',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: '出现问题时：六种常见故障模式及解决方法',
        content:
          '**大多数故障属于以下六类之一。根据症状匹配对应行，按解决方法操作。**',
        rows: [
          {
            '症状': 'AnythingLLM 显示"无法连接到 Ollama"',
            '可能原因': 'Ollama 服务未运行，或端点设置错误',
            '修复方法': '运行`ollama serve`（或重启应用/服务）。确认端点为`http://127.0.0.1:11434`，Windows上`localhost:11434`别名有时失效。',
          },
          {
            '症状': '模型拉取卡在0%或99%',
            '可能原因': 'CDN边缘节点问题或磁盘已满',
            '修复方法': '用Ctrl+C取消，运行`df -h`确认磁盘空间，再重新运行同一`ollama pull`命令——Ollama会从上次中断字节处续传。',
          },
          {
            '症状': '向量化步骤看起来卡住了',
            '可能原因': 'Ollama 正在首次加载嵌入模型',
            '修复方法': '等一分钟：第一次请求需要把模型载入内存。如果一直没反应，请确认Ollama正在运行。',
          },
          {
            '症状': '检索返回与查询无关的分块',
            '可能原因': '问题与分块匹配差：默认嵌入模型、重叠太少',
            '修复方法': '执行第4步（nomic-embed-text）和第7步（重叠200），移除文档后重新嵌入。',
          },
          {
            '症状': '回答简短、泛泛，或拒绝基于来源作答',
            '可能原因': '仍选着其他LLM，或检索到的上下文太少',
            '修复方法': '确认LLM偏好显示的是`qwen3:8b`。将Top-K从4调高至6。',
          },
          {
            '症状': '扫描图片PDF上传成功但产生空分块',
            '可能原因': 'PDF是扫描件，内置OCR失败或识别质量差',
            '修复方法': '用[OCRmyPDF](https://ocrmypdf.readthedocs.io)自行识别：`ocrmypdf input.pdf output.pdf`，然后上传新文件。',
          },
        ],
        columns: ['症状', '可能原因', '修复方法'],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ollama 安装失败怎么办？',
            a: '先确认系统要求：Ollama需要macOS 14及以上，或Windows 10 22H2及以上。只从[ollama.com/download](https://ollama.com/download)下载。Linux安装脚本需要sudo；没有sudo时按[手动安装说明](https://docs.ollama.com/linux)操作。',
          },
          {
            q: '为什么向量化步骤这么慢？',
            a: '每次会话的第一次嵌入较慢，因为Ollama要先把嵌入模型载入内存，之后会快一些。如果一直很慢，请关闭其他应用释放内存，并检查扫描文件是否正在做OCR。',
          },
          {
            q: '一次可以上传多少个PDF？',
            a: '可以一次选很多文件。实际能处理多少取决于内存、磁盘和解析时间，建议分批添加。文档量很大时请看[本地与1000个PDF对话](/zh/power-local-llm/chat-with-1000-pdfs-locally)。',
          },
          {
            q: '能处理密码保护的PDF吗？',
            a: '先去掉密码，例如运行`qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf`（qpdf免费），再上传新文件。AnythingLLM会把提取出的文本保存在磁盘上，内容敏感时请删除无密码的副本并保护好存储文件夹。',
          },
          {
            q: '检索返回错误分块怎么办？',
            a: '按顺序尝试：换成nomic-embed-text（第4步），把重叠提高到200并重新嵌入（第7步），再把Max Context Snippets从4提高到6。仍然不准时，请清理文档，例如删除重复页眉，或把很长的PDF按章节拆分。',
          },
          {
            q: '应该使用 Qwen3 8B 以外的模型吗？',
            a: '16 GB内存用Qwen3 8B是合理的起点。8 GB请用Phi-4 Mini（2.5 GB）。24 GB及以上可以试`qwen3:14b`等更大的模型。中文文档建议同时测试多语言嵌入模型，因为能找到哪些段落由嵌入模型决定。',
          },
          {
            q: '以后如何更新模型？',
            a: '再次运行`ollama pull qwen3:8b`获取最新版本，然后重启 AnythingLLM 使其重新检测模型版本。若要完全切换到其他模型，运行`ollama pull <新模型>`，再在 AnythingLLM 设置中更改LLM偏好下拉选项——无需重新向量化，因为向量只依赖嵌入器而非回答模型。',
          },
          {
            q: '可以迁移到另一台电脑吗？',
            a: '可以。Ollama模型在macOS上位于`~/.ollama/models`，Windows上位于`%USERPROFILE%\\.ollama\\models`，Linux系统服务通常在`/usr/share/ollama/.ollama/models`。AnythingLLM Desktop的数据位于`~/Library/Application Support/anythingllm-desktop/storage`（macOS）、`%APPDATA%\\anythingllm-desktop\\storage`（Windows）或`~/.config/anythingllm-desktop/storage`（Linux）。关闭两个应用，复制文件夹，并在新电脑上安装相同版本。',
          },
          {
            q: '如果我的PDF是扫描图片怎么办？',
            a: '多数情况下可以。当PDF不含文字时，AnythingLLM会尝试内置OCR。如果识别效果差或文字层损坏，先用`ocrmypdf --force-ocr input.pdf output.pdf`处理（[OCRmyPDF](https://ocrmypdf.readthedocs.io)是开源工具，基于Tesseract；中文用`-l chi_sim+eng`）。',
          },
          {
            q: '如何备份我的文档数据库？',
            a: '关闭AnythingLLM，把存储文件夹复制到备份盘：macOS为`~/Library/Application Support/anythingllm-desktop/storage`，Windows为`%APPDATA%\\anythingllm-desktop\\storage`，Linux为`~/.config/anythingllm-desktop/storage`。里面有解析后的文档、向量库和包含聊天记录的应用数据库。从1.21.0版起，还可以在 Settings → Admin → General Settings 中更改数据存放位置。',
          },
          {
            q: '为什么我的本地RAG读不到PDF内容或不起作用？',
            a: '检查四点。1）文件已嵌入工作区，而不只是附加到某次聊天。2）提取出的文字可读，扫描件可能是乱码。3）工作区设置里的文档相似度阈值没有过严（试试调低）。4）嵌入模型适合你的语言：默认模型主要用英文训练。更换嵌入模型或分块设置后要重新嵌入。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI：最佳本地RAG对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — 适合在确定使用 AnythingLLM 之前想评估其他选项的读者。',
          '[2026年本地RAG最佳嵌入模型](/zh/power-local-llm/best-embedding-models-local-rag) — 适合想获得比 nomic-embed-text 更好检索效果的读者。',
          '[内置RAG的本地AI应用推荐：3款可与文件聊天的应用（无需向量数据库）](/zh/power-local-llm/local-ai-app-with-built-in-rag) — 适合意识到自己想要比 AnythingLLM 更简单方案的读者。',
          '[RAG解析：如何让AI回答基于真实数据（2026）](/zh/prompt-engineering/rag-explained) — RAG概念权威解析，涵盖RAG是什么以及每个组件的作用。',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — 硬件规格参考，适合还在选购笔记本而非只是选软件的读者。',
          '[Power Local LLM 资源中心](/zh/power-local-llm) — 本专题的完整指南库。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/zh/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': '30分钟在本地PDF上构建RAG系统（Ollama + AnythingLLM）',
      'description':
        '约30分钟搭建能和PDF对话的本地RAG：安装Ollama与AnythingLLM、选择嵌入模型、设置分块，并解决常见故障。',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
        'url': 'https://www.promptquorum.com/about',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
        'logo': {
          '@type': 'ImageObject',
          'url': 'https://www.promptquorum.com/logo.svg',
        },
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'Local RAG' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': '主页',
          'item': 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': '30分钟构建本地PDF RAG系统',
          'item': 'https://www.promptquorum.com/zh/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-es.webp',
    title: 'Crea un RAG local en tus PDFs en 30 minutos (Ollama + AnythingLLM)',
    seoTitle: 'RAG local en PDFs 2026: configuración paso a paso',
    intro:
      'Guía paso a paso para montar un sistema RAG personal en un portátil con 16 GB de RAM. Componentes: Ollama, Qwen3 8B, AnythingLLM, nomic-embed-text. Calcula unos 30 minutos desde la instalación hasta chatear con tus PDF.',
    metaDescription:
      'Chatea con tus PDF en local en unos 30 minutos: instala Ollama y AnythingLLM, elige el embedder, ajusta los fragmentos y corrige fallos comunes.',
    twitterDescription:
      'Chatea con tus PDF en tu portátil en unos 30 minutos: Ollama, Qwen3 8B, AnythingLLM y nomic-embed-text, paso a paso.',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['portátil con 16 GB de RAM', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: 'Desarrolladores y usuarios avanzados que quieren un sistema RAG personal funcional en su propio portátil, sin depender de una API en la nube.',
    readTime: '12 min de lectura',
    educationalLevel: 'Beginner',
    primaryTerm: 'RAG local en PDFs',
    targetKeywords: [
      'rag local pdf tutorial',
      'ollama anythingllm rag',
      'chat con pdfs localmente',
      'rag local configuración 30 minutos',
      'rag privado en portátil',
    ],
    leadAnswerBlock:
      '**Instala Ollama, descarga Qwen3 8B, instala AnythingLLM, conéctalo a Ollama, cambia el modelo de embeddings a nomic-embed-text, añade tus PDF a un espacio de trabajo y pregunta. En un portátil con 16 GB de RAM, calcula unos 30 minutos; la descarga del modelo suele ser el paso más largo.**',
    quickAnswerTop: {
      es: {
        question: '¿Cómo construyo un sistema RAG local para mis PDFs en 30 minutos?',
        answer:
          'Instala Ollama (3 min), descarga Qwen3 8B (unos 7 min a 100 Mbps), instala AnythingLLM (4 min), conéctalo a Ollama y cambia el embedder a nomic-embed-text (3 min), añade tus PDF (5 min), prueba preguntas (5 min) y ajusta los fragmentos (2 min). Son unos 30 minutos en un portátil con 16 GB de RAM; los tiempos son estimaciones y dependen de tu conexión y tu equipo. Con proveedores locales, el chat funciona sin API en la nube.',
        bullets: [
          'Stack: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          'Requisito mínimo de hardware: 16 GB de RAM, 20 GB de disco libre, CPU moderno (cualquier Apple Silicon, Ryzen 5000+, Intel 11.ª gen+)',
          'Necesitas internet para descargar las apps y los modelos; con proveedores locales, las respuestas se generan en tu equipo',
          'Funciona en macOS 14+, Windows 10 22H2 o posterior y Linux',
          'Sin código, sin Python, sin configuración de base de datos vectorial: AnythingLLM incluye LanceDB integrado',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Qué vas a construir', anchor: '#stack-overview' },
      { label: 'Requisitos previos', anchor: '#prerequisites' },
      { label: 'Paso 1: Instalar Ollama (3 min)', anchor: '#step-1-install-ollama' },
      { label: 'Paso 2: Descargar Qwen3 8B (7 min)', anchor: '#step-2-pull-model' },
      { label: 'Paso 3: Instalar AnythingLLM (4 min)', anchor: '#step-3-install-anythingllm' },
      { label: 'Paso 4: Configurar el modelo de embedding (3 min)', anchor: '#step-4-configure-embedding' },
      { label: 'Paso 5: Subir los primeros PDFs (5 min)', anchor: '#step-5-upload-pdfs' },
      { label: 'Paso 6: Probar queries (5 min)', anchor: '#step-6-test-queries' },
      { label: 'Paso 7: Ajustar el tamaño de los chunks (2 min)', anchor: '#step-7-tune-chunks' },
      { label: 'Queries de ejemplo y respuestas esperadas', anchor: '#sample-queries' },
      { label: 'Solución de problemas', anchor: '#troubleshooting' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Stack:** Ollama ejecuta el LLM, AnythingLLM gestiona la interfaz + el almacén vectorial, Qwen3 8B Q4_K_M responde y nomic-embed-text-v1.5 recupera.',
          '**Tiempo:** unos 30 minutos en total (estimación). El paso más largo suele ser la descarga del modelo de 5.2 GB: unos 7 minutos a 100 Mbps y 14 a 50 Mbps.',
          '**Hardware:** 16 GB de RAM es el mínimo práctico. Con 8 GB solo funciona Phi-4 Mini y conjuntos de documentos pequeños; consulta la sección de modelos alternativos.',
          '**Privacidad:** con Ollama, la base vectorial integrada y un embedder local, tus PDF y preguntas se procesan en tu equipo. AnythingLLM envía telemetría de uso anónima por defecto; puedes desactivarla en los ajustes, en Privacy.',
          '**Sin código:** Cero Python, cero terminal más allá de los dos comandos de Ollama. AnythingLLM es una aplicación de escritorio con importación de documentos por arrastrar y soltar.',
          '**Cambia el embedder por defecto:** AnythingLLM empieza con all-MiniLM-L6-v2, un modelo pequeño entrenado sobre todo en inglés. El paso 4 cambia a nomic-embed-text-v1.5.',
          '**Sube el solapamiento:** AnythingLLM mide los fragmentos en caracteres; el valor por defecto documentado es 1000 con 20 de solapamiento. Para PDF, 200 es un buen punto de partida. Consulta el paso 7.',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: 'Qué vas a construir',
        content:
          '**Un sistema RAG de escritorio autocontenido: una ventana de chat donde arrastras PDFs y haces preguntas sobre ellos.** Cuatro piezas de código abierto, todas gratuitas y todas ejecutándose en tu portátil:',
        items: [
          '**Ollama** — runtime local de LLM. Gestiona los archivos del modelo y expone una API compatible con OpenAI en localhost:11434. Proporciona el modelo de respuesta.',
          '**Qwen3 8B (Q4_K_M)** — un modelo de chat de 8000 millones de parámetros del equipo Qwen de Alibaba, cuantizado en una descarga de 5.2 GB. Es el que redacta las respuestas.',
          '**AnythingLLM Desktop** — la interfaz, la base vectorial y el flujo RAG. Incluye LanceDB, lee PDF, DOCX, TXT, Markdown y EPUB y puede usar Ollama como proveedor LLM. Esta guía se contrastó con la documentación de la v1.21.0.',
          '**nomic-embed-text-v1.5** — el modelo de embeddings, una descarga de 274 MB con vectores de 768 dimensiones, ejecutado con Ollama.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Un sistema RAG local son cuatro piezas —un runtime (Ollama), un modelo de respuesta (Qwen3 8B), una interfaz con almacén vectorial (AnythingLLM) y un modelo de embeddings (nomic-embed-text-v1.5)— conectadas en un mismo equipo, sin necesidad de una API de modelos en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Añade un PDF, haz una pregunta y recibe una respuesta con los pasajes de origen. Las cuatro piezas se reparten el trabajo: Ollama ejecuta los modelos, Qwen3 8B redacta, AnythingLLM gestiona fragmentos y vectores, y nomic-embed-text-v1.5 convierte el texto en los vectores para la búsqueda. Las cuatro se descargan gratis.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'AnythingLLM también incluye su propio motor local de modelos y un embedder integrado, así que funciona sin Ollama. Esta guía usa Ollama para ambos; lo configuras en el paso 4.',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'Lo que necesitas antes de empezar',
        content:
          '**Un equipo con 16 GB de RAM, 20 GB libres, conexión para las descargas y unos 30 minutos.** Ollama necesita macOS 14 o posterior, Windows 10 22H2 o posterior, o Linux. AnythingLLM Desktop 1.21.0 necesita macOS 13.3 o posterior.',
        items: [
          '**RAM:** 16 GB es el mínimo práctico para Qwen3 8B Q4 + AnythingLLM + tus aplicaciones de escritorio habituales. Con 8 GB funciona Phi-4 Mini Q4 en su lugar; consulta las alternativas del Paso 2.',
          '**Disco:** 20 GB libres dejan margen. Qwen3 8B ocupa 5.2 GB, el modelo de embeddings 274 MB, más las dos apps y los datos vectoriales de tus documentos.',
          '**Red:** el modelo de 5.2 GB tarda unos 7 minutos a 100 Mbps, 14 a 50 Mbps y 28 a 25 Mbps.',
          '**Permisos:** en Windows, Ollama se instala sin permisos de administrador. En macOS puede pedir una vez permiso para añadir el comando `ollama` al PATH; el script de Linux usa sudo.',
          '**Documentos listos:** 5–20 PDFs para empezar. Cantidades mayores también funcionan, pero un conjunto pequeño permite probar la calidad de recuperación más rápido.',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: 'Paso 1: Instalar Ollama (3 min)',
        content:
          '**Descarga el instalador de Ollama para tu sistema operativo desde ollama.com/download y ejecútalo. El instalador añade la CLI `ollama` al PATH e inicia un servicio en segundo plano.** No hay opciones de configuración que elegir.',
        items: [
          '**macOS:** descarga el `.dmg`, arrastra Ollama a Aplicaciones, ábrelo una vez para instalar el helper de CLI. El icono de llama aparece en la barra de menú cuando el servicio está en ejecución.',
          '**Windows:** descarga el `.exe`, ejecútalo y acepta los valores predeterminados. Ollama se ejecuta como servicio en segundo plano tras la instalación; no se necesita un lanzamiento adicional.',
          '**Linux:** instalación en una línea: `curl -fsSL https://ollama.com/install.sh | sh`. El script registra una unidad systemd; iníciala con `sudo systemctl start ollama`.',
          '**Verificar:** abre un terminal y ejecuta `ollama --version`. Deberías ver una cadena de versión. Si el comando no se encuentra, reinicia el terminal para que cargue el PATH actualizado.',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: 'Si `ollama --version` funciona pero los pasos posteriores fallan con "conexión rechazada en localhost:11434", el servicio en segundo plano no se inició automáticamente. macOS: abre la aplicación desde Aplicaciones. Linux: `sudo systemctl start ollama`. Windows: abre el icono de Ollama en la bandeja del sistema.',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: 'Paso 2: Descargar Qwen3 8B (7 min)',
        content:
          '**Ejecuta `ollama pull qwen3:8b` en una terminal. Descarga el modelo cuantizado de 5.2 GB y lo registra en Ollama.** Con una conexión doméstica normal es el paso más largo.',
        items: [
          '**Tamaño:** 5.2 GB (Q4_K_M). Calcula unos 7 minutos a 100 Mbps, 14 a 50 Mbps y 28 a 25 Mbps.',
          '**Ver el progreso:** Ollama imprime un porcentaje y la velocidad. La descarga se reanuda si se interrumpe; vuelve a ejecutar el mismo comando.',
          '**Prueba rápida del modelo:** tras completar la descarga, ejecuta `ollama run qwen3:8b` y pregunta "¿Cuánto es 2+2?". Confirma que obtienes una respuesta razonable. Escribe `/bye` para salir.',
          '**Alternativa con poca RAM:** con 8 GB, ejecuta `ollama pull phi4-mini` (Phi-4 Mini, 2.5 GB) y selecciona ese modelo en el paso 4. Las respuestas serán peores con documentos largos.',
        ],
        codeBlock:
          '# Recomendado para 16 GB de RAM\nollama pull qwen3:8b\n\n# Alternativa para 8 GB de RAM\nollama pull phi4-mini\n\n# Prueba rápida (escribe /bye para salir)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: '¿Ya tienes otros modelos de Ollama? `ollama list` los muestra todos. Puedes mantener varios modelos instalados y cambiar entre ellos en la configuración del workspace de AnythingLLM.',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: 'Paso 3: Instalar AnythingLLM Desktop (4 min)',
        content:
          '**Descarga AnythingLLM Desktop desde [anythingllm.com](https://anythingllm.com), ejecuta el instalador y abre la app.** Para usarla en local no necesitas cuenta.',
        items: [
          '**macOS:** descarga el `.dmg`, arrastra AnythingLLM a Aplicaciones y ábrelo. macOS puede pedirte que confirmes que la aplicación es de un desarrollador reconocido; haz clic en "Abrir" en Configuración del sistema → Privacidad si se solicita.',
          '**Windows:** descarga el instalador `.exe` e instala solo para el usuario actual; la documentación de AnythingLLM desaconseja instalar para todos los usuarios. Si Windows SmartScreen te avisa, comprueba que el archivo viene del sitio oficial antes de continuar.',
          '**Linux:** usa el [script de instalación oficial](https://docs.anythingllm.com/installation-desktop/linux): `curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh`, luego `chmod +x installer.sh` y `./installer.sh`. Descarga el AppImage y ofrece crear la regla AppArmor que Ubuntu necesita.',
          '**Primer arranque:** sigue las pantallas de configuración. Puedes elegir Ollama como proveedor LLM desde el principio o cambiarlo después en los ajustes (paso 4).',
          '**Creación del workspace:** cuando se solicite, asigna al primer workspace un nombre descriptivo ("artículos-investigación", "contratos", "notas-personales"). Cada workspace tiene su propia colección de documentos y almacén de embeddings.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLM puede preseleccionar su propio proveedor de modelos integrado. Comprueba que el proveedor LLM es Ollama con `qwen3:8b` antes de juzgar las respuestas.',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: 'Paso 4: Conectar AnythingLLM a Ollama y cambiar el embedder (3 min)',
        content:
          '**Abre Configuración de AnythingLLM → Preferencia de LLM. Elige "Ollama" como proveedor, establece la URL en `http://127.0.0.1:11434` y selecciona `qwen3:8b` en el menú desplegable de modelos. Guarda. Luego ve a Preferencia de embedding y cambia del predeterminado a `nomic-embed-text` a través de Ollama.**',
        items: [
          '**Panel de Preferencia de LLM:** Proveedor = Ollama, Endpoint = `http://127.0.0.1:11434`, Modelo = `qwen3:8b`. Haz clic en "Guardar cambios". Una marca de verificación verde confirma la conexión.',
          '**Panel Embedding Preference:** por defecto usa el embedder integrado de AnythingLLM (all-MiniLM-L6-v2). Ejecuta antes `ollama pull nomic-embed-text` en la terminal (274 MB), elige Ollama como proveedor, selecciona `nomic-embed-text:latest` y guarda.',
          '**Aviso de re-embedding:** si ya añadiste documentos con el embedder anterior, AnythingLLM te pedirá que los vuelvas a procesar. En una instalación nueva no hay documentos, por lo que el aviso no aparece.',
          '**Base de datos vectorial:** déjala en el valor predeterminado (LanceDB). Es local, respaldada por archivos y no necesita configuración. Cámbiala solo si necesitas específicamente PGVector o Qdrant.',
        ],
        codeBlock:
          '# Ejecuta esto en tu terminal antes de abrir el panel de Preferencia de embedding\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: '¿Por qué nomic-embed-text-v1.5? Tiene licencia abierta (Apache 2.0), funciona con Ollama y admite entradas más largas que el modelo pequeño por defecto. Para otras opciones, consulta la [comparativa de modelos de embeddings](/es/power-local-llm/best-embedding-models-local-rag).',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: 'Paso 5: Subir los primeros PDFs (5 min)',
        content:
          '**Abre el gestor de documentos de tu espacio de trabajo, sube de 5 a 20 PDF, muévelos al espacio y haz clic en "Save and Embed".** AnythingLLM extrae el texto, lo divide en fragmentos, genera los embeddings con Ollama y guarda los vectores en LanceDB. Los archivos que arrastras directamente al chat se adjuntan como texto completo en lugar de indexarse.',
        items: [
          '**Formatos:** PDF, DOCX, TXT, MD, EPUB y enlaces web. Si un PDF no tiene nada de texto, AnythingLLM prueba su OCR integrado; con escaneos malos, pasa antes tu propio OCR (ver solución de problemas).',
          '**Duración:** el análisis y la indexación dependen del equipo, del número de páginas y del OCR. Empieza con pocos archivos y revisa los resultados antes de añadir una carpeta grande.',
          '**RAM durante el embedding:** Ollama carga el modelo de embedding (~274 MB) en la primera solicitud y lo mantiene en caché. Los embeddings posteriores reutilizan la caché.',
          '**"Mover al workspace":** tras la subida, AnythingLLM coloca los documentos en un pool "en espera". Debes hacer clic explícitamente en "Mover al workspace" → "Guardar y procesar" para que sean consultables. Este flujo de dos pasos es intencional: permite previsualizar antes de asumir el coste del embedding.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Un PDF escaneado puede tener una capa de texto defectuosa: se ve bien en pantalla, pero el texto extraído no tiene sentido y la búsqueda falla. Con `pdftotext file.pdf -` (poppler-utils) ves lo que contiene realmente.',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: 'Paso 6: Probar queries (5 min)',
        content:
          '**Escribe una pregunta en el chat del espacio de trabajo. AnythingLLM la convierte en un vector, recupera los fragmentos más parecidos de LanceDB, los añade al prompt, lo envía a Ollama y muestra la respuesta.** Lo que tarda depende de tu equipo y del modelo.',
        items: [
          '**Empieza con una query de recuperación de hechos:** "¿Qué significa [término específico de uno de tus PDFs]?" Esto prueba el anclaje de la recuperación. La respuesta debe citar el PDF y reproducir la phrasing exacta.',
          '**Luego una query de síntesis:** "Resume el argumento principal de [autor/título del documento]." Esto prueba qué tan bien integra el modelo varios chunks.',
          '**Luego una query de comparación** (solo si tus PDFs contienen contenido comparable): "Compara cómo [doc A] y [doc B] tratan [tema]." Esto prueba la recuperación entre documentos.',
          '**Inspecciona las citas:** AnythingLLM muestra los chunks fuente debajo de cada respuesta. Haz clic en ellos para verificar que el modelo se basa en los pasajes correctos. Si las citas son irrelevantes, la recuperación está rota; consulta el Paso 7.',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: 'Paso 7: Ajustar el tamaño de los chunks (2 min)',
        content:
          '**Abre Settings → AI Providers → Text Splitter & Chunking. Deja Text Chunk Size en 1000, sube Text Chunk Overlap de 20 a 200 y guarda. Después quita los documentos del espacio y vuelve a indexarlos.** Ambos valores son caracteres, no tokens.',
        items: [
          '**Por qué más solapamiento:** una frase cortada en el límite de un fragmento tiene más probabilidades de aparecer entera en uno de los dos. 1000 caracteres son unos 250 tokens en inglés.',
          '**Reindexar:** los ajustes nuevos solo se aplican a documentos indexados después. Los anteriores conservan sus fragmentos hasta que los quites y los indexes de nuevo.',
          '**Max Context Snippets:** en los ajustes del espacio, en Vector Database; por defecto 4. Prueba 6–8 si faltan detalles, o 2–3 si fragmentos irrelevantes distraen al modelo.',
          '**Plantilla de prompt:** AnythingLLM expone el system prompt en Workspace → Configuración de chat → Prompt. El predeterminado está bien; ajústalo solo si tienes un fallo concreto que resolver.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Haz las mismas 5 preguntas antes y después, y cambia un solo ajuste cada vez. La [documentación de AnythingLLM sobre fragmentación](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting) explica ambos valores.',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: '¿Cómo deben ser las respuestas realmente?',
        content:
          '**Un sistema RAG local correctamente ajustado responde las queries de recuperación de hechos con citas textuales de la fuente, sintetiza cuando se le pide y cita los chunks que utilizó.** Tres queries de ejemplo en un workspace de artículos de investigación, con lo que devuelve un sistema saludable:',
        rows: [
          {
            'Tipo de query': 'Recuperación de hechos',
            'Ejemplo': '¿Qué tamaño de muestra utilizaron Smith et al. 2024?',
            'Patrón de respuesta saludable': 'Cita directa de la sección de métodos + referencia al chunk',
            'Patrón de fallo': 'Respuesta genérica ("los investigadores suelen usar 100–500 participantes") sin cita',
          },
          {
            'Tipo de query': 'Síntesis',
            'Ejemplo': 'Resume la contribución principal de este artículo.',
            'Patrón de respuesta saludable': '3–5 oraciones extraídas de los chunks del abstract y la conclusión',
            'Patrón de fallo': 'Repite el título o cita una sola oración del abstract',
          },
          {
            'Tipo de query': 'Entre documentos',
            'Ejemplo': '¿En qué difieren Smith y Jones sobre la superposición de chunks?',
            'Patrón de respuesta saludable': 'Citas de ambos artículos con atribución explícita',
            'Patrón de fallo': 'Cita solo un artículo o inventa una discrepancia que no está en los chunks',
          },
        ],
        columns: ['Tipo de query', 'Ejemplo', 'Patrón de respuesta saludable', 'Patrón de fallo'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Una respuesta RAG local saludable cita el chunk fuente de forma literal para la recuperación de hechos, sintetiza entre chunks para preguntas de resumen y cita los IDs de chunk específicos que utilizó; las respuestas genéricas sin citas señalan un problema de recuperación, no un problema del modelo.',
          },
          {
            type: 'plain-terms',
            text: 'Si la respuesta dice "los investigadores suelen usar 100–500 participantes" en lugar de "Smith et al. usaron 287 participantes (Métodos, p. 4)", la recuperación está rota y el modelo está improvisando con sus datos de entrenamiento. Arregla la recuperación primero (tamaño de chunk, embedder, umbral de similitud) antes de cambiar el modelo de respuesta.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Usa estos tres patrones de query como tu conjunto de prueba tras cada cambio en la configuración de recuperación. Si la recuperación de hechos falla pero la síntesis funciona, tus chunks son demasiado grandes. Si la síntesis falla pero la recuperación de hechos funciona, tu top-k es demasiado bajo. El patrón de lo que falla te dice qué parámetro ajustar.',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-es.svg',
        imageCaption: '3 tipos de query RAG: Recuperación de hechos (cita directa + referencia = saludable; respuesta genérica = recuperación rota), Síntesis (3–5 oraciones del abstract + conclusión = saludable), Entre documentos (citas de ambos artículos = saludable; cita solo uno o inventa = roto). Verde = saludable, rojo = arregla primero la recuperación.',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: 'Cuando algo falla: seis modos de fallo comunes y soluciones',
        content:
          '**La mayoría de los fallos entran en una de estas seis categorías. Identifica el síntoma en la fila correspondiente y aplica la solución.**',
        rows: [
          {
            'Síntoma': 'AnythingLLM muestra "No se puede conectar a Ollama"',
            'Causa probable': 'El servicio de Ollama no está en ejecución o el endpoint es incorrecto',
            'Solución': 'Ejecuta `ollama serve` (o reinicia la aplicación/servicio). Confirma que el endpoint es `http://127.0.0.1:11434`, no `localhost:11434` (en Windows el alias a veces falla).',
          },
          {
            'Síntoma': 'La descarga del modelo se detiene al 0% o al 99%',
            'Causa probable': 'Problema con el edge de CDN o disco lleno',
            'Solución': 'Cancela con Ctrl+C, ejecuta `df -h` para confirmar el espacio en disco y vuelve a ejecutar el mismo `ollama pull`; Ollama reanuda desde el último byte.',
          },
          {
            'Síntoma': 'El paso de embedding parece colgado',
            'Causa probable': 'Ollama está cargando el modelo de embedding por primera vez',
            'Solución': 'Espera un minuto: la primera petición tiene que cargar el modelo en memoria. Si no pasa nada, comprueba que Ollama está en marcha.',
          },
          {
            'Síntoma': 'La recuperación devuelve chunks no relacionados con la query',
            'Causa probable': 'Mala coincidencia: embedder por defecto y poco solapamiento',
            'Solución': 'Aplica el paso 4 (nomic-embed-text) y el paso 7 (solapamiento 200), quita los documentos y vuelve a indexarlos.',
          },
          {
            'Síntoma': 'Las respuestas son cortas, genéricas o se niegan a trabajar con la fuente',
            'Causa probable': 'Sigue seleccionado otro LLM o se recupera muy poco contexto',
            'Solución': 'Confirma que la Preferencia de LLM muestra `qwen3:8b`. Sube el top-K de 4 a 6.',
          },
          {
            'Síntoma': 'Los PDFs de imagen escaneada se suben pero producen chunks vacíos',
            'Causa probable': 'El PDF es un escaneo y el OCR integrado falló o dio un texto pobre',
            'Solución': 'Ejecuta tú el OCR con [OCRmyPDF](https://ocrmypdf.readthedocs.io): `ocrmypdf input.pdf output.pdf`. Luego sube el archivo nuevo.',
          },
        ],
        columns: ['Síntoma', 'Causa probable', 'Solución'],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Contexto regional: privacidad de datos en España y Latinoamérica',
        content:
          'Un RAG local puede facilitar la protección de datos porque los documentos no van a un proveedor de IA en la nube, pero no hace que un tratamiento cumpla la ley por sí solo. Esto no es asesoramiento legal.',
        items: [
          '**RGPD y leyes latinoamericanas:** aunque proceses en local, sigues siendo responsable de los datos personales (base legal, seguridad, plazos de borrado). Las normas varían según el país.',
          '**Sectores regulados:** en finanzas, salud, derecho o sector público, revisa tus obligaciones y la configuración, incluida la telemetría, antes de cargar documentos reales.',
          '**Cómo empezar:** haz una prueba con documentos sin datos sensibles en un solo equipo. El software es gratuito; el hardware, las copias de seguridad y el mantenimiento corren de tu cuenta.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué pasa si Ollama no se instala?',
            a: 'Revisa primero los requisitos: Ollama necesita macOS 14 o posterior, o Windows 10 22H2 o posterior. Descarga solo desde [ollama.com/download](https://ollama.com/download). En Linux el script necesita sudo; si no lo tienes, sigue la [instalación manual](https://docs.ollama.com/linux).',
          },
          {
            q: '¿Por qué el paso de embedding es lento?',
            a: 'La primera indexación de la sesión es lenta porque Ollama tiene que cargar el modelo de embeddings en memoria. Después va más rápido. Si sigue muy lenta, cierra otras apps para liberar RAM y comprueba si se está ejecutando OCR sobre escaneos.',
          },
          {
            q: '¿Cuántos PDFs puedo subir a la vez?',
            a: 'Puedes seleccionar muchos archivos a la vez. Cuántos van bien depende de la RAM, el disco y el tiempo de análisis, así que añádelos por tandas. Para colecciones grandes, consulta la guía para [chatear con 1000 PDF en local](/es/power-local-llm/chat-with-1000-pdfs-locally).',
          },
          {
            q: '¿Puedo usar esto con PDFs protegidos con contraseña?',
            a: 'Quita primero la contraseña, por ejemplo con `qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf` (qpdf es gratuito), y sube el archivo nuevo. AnythingLLM guarda el texto extraído en tu disco, así que borra la copia sin protección y protege la carpeta de almacenamiento si el contenido es sensible.',
          },
          {
            q: '¿Qué hago si la recuperación devuelve chunks incorrectos?',
            a: 'En este orden: cambia a nomic-embed-text (paso 4), sube el solapamiento a 200 y reindexa (paso 7) y después sube Max Context Snippets de 4 a 6. Si aún falla, limpia los documentos, por ejemplo quitando encabezados repetidos o dividiendo PDF muy largos por capítulos.',
          },
          {
            q: '¿Debería usar un modelo diferente a Qwen3 8B?',
            a: 'Qwen3 8B es un buen punto de partida con 16 GB de RAM. Con 8 GB, usa Phi-4 Mini (2.5 GB). Con 24 GB o más puedes probar un modelo mayor como `qwen3:14b`. Con documentos que no estén en inglés, prueba también un modelo de embeddings multilingüe, porque el embedder decide qué pasajes se encuentran.',
          },
          {
            q: '¿Cómo actualizo el modelo más adelante?',
            a: 'Ejecuta de nuevo `ollama pull qwen3:8b` para obtener la última versión y reinicia AnythingLLM para que detecte de nuevo la versión del modelo. Para cambiar a un modelo diferente por completo, ejecuta `ollama pull <nuevo-modelo>` y luego cambia el menú desplegable de Preferencia de LLM en la Configuración de AnythingLLM. No es necesario volver a procesar los embeddings porque estos dependen únicamente del embedder, no del modelo de respuesta.',
          },
          {
            q: '¿Puedo moverlo a otro equipo?',
            a: 'Sí. Los modelos de Ollama están en `~/.ollama/models` en macOS, `%USERPROFILE%\\.ollama\\models` en Windows y normalmente `/usr/share/ollama/.ollama/models` en Linux con el servicio del sistema. Los datos de AnythingLLM Desktop están en `~/Library/Application Support/anythingllm-desktop/storage` (macOS), `%APPDATA%\\anythingllm-desktop\\storage` (Windows) o `~/.config/anythingllm-desktop/storage` (Linux). Cierra ambas apps, copia las carpetas e instala las mismas versiones en el equipo nuevo.',
          },
          {
            q: '¿Funciona si mis PDFs son imágenes escaneadas?',
            a: 'A menudo sí. AnythingLLM prueba su OCR integrado cuando un PDF no contiene texto. Si el resultado es pobre o la capa de texto está dañada, procesa antes el archivo con `ocrmypdf --force-ocr input.pdf output.pdf` ([OCRmyPDF](https://ocrmypdf.readthedocs.io) es de código abierto y usa Tesseract; añade idiomas con `-l eng+spa`).',
          },
          {
            q: '¿Cómo hago una copia de seguridad de mi base de datos de documentos?',
            a: 'Cierra AnythingLLM y copia su carpeta de almacenamiento a un disco de copia de seguridad: `~/Library/Application Support/anythingllm-desktop/storage` en macOS, `%APPDATA%\\anythingllm-desktop\\storage` en Windows, `~/.config/anythingllm-desktop/storage` en Linux. Contiene los documentos procesados, la base vectorial y la base de datos de la app con tus chats. Desde la versión 1.21.0 también puedes mover la carpeta en Settings → Admin → General Settings.',
          },
          {
            q: '¿Por qué mi RAG local no funciona o ignora mi PDF?',
            a: 'Comprueba cuatro cosas. 1) El archivo está indexado en el espacio de trabajo, no solo adjunto a un chat. 2) El texto extraído se puede leer; los escaneos pueden dar basura. 3) El umbral de similitud de documentos en los ajustes del espacio no es demasiado estricto (prueba uno más bajo). 4) El embedder sirve para tu idioma: el predeterminado está entrenado sobre todo en inglés. Si cambias el embedder o los fragmentos, vuelve a indexar.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI: Mejor RAG local](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — para lectores que quieren evaluar alternativas antes de comprometerse con AnythingLLM.',
          '[Mejores modelos de embedding para RAG local en 2026](/es/power-local-llm/best-embedding-models-local-rag) — para lectores que quieren mejor recuperación que nomic-embed-text.',
          '[Mejores apps de IA local con RAG integrado: 3 opciones para chatear con tus archivos](/es/power-local-llm/local-ai-app-with-built-in-rag) — para lectores que buscan algo todavía más sencillo que AnythingLLM.',
          '[RAG explicado: cómo fundamentar las respuestas de IA en datos reales (2026)](/es/prompt-engineering/rag-explained) — autoridad conceptual sobre qué es RAG y por qué importa cada componente.',
          '[Guía de hardware para LLM local](/es/local-llms/local-llm-hardware-guide) — referencia de dimensionamiento de hardware si estás eligiendo el portátil, no solo el software.',
          '[Hub Power Local LLM](/es/power-local-llm) — biblioteca completa de guías del cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/es/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': 'Crea un RAG local en tus PDFs en 30 minutos (Ollama + AnythingLLM)',
      'description':
        'Chatea con tus PDF en local en unos 30 minutos: instala Ollama y AnythingLLM, elige el embedder, ajusta los fragmentos y corrige fallos comunes.',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'RAG local' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Inicio',
          'item': 'https://www.promptquorum.com/es',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/es/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'Crea un RAG local en tus PDFs en 30 minutos',
          'item': 'https://www.promptquorum.com/es/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-ko.webp',
    title: '30분 만에 PDF에 로컬 RAG 구축하기 (Ollama + AnythingLLM)',
    seoTitle: 'Ollama RAG 구축: PDF 로컬 RAG 단계별 가이드',
    intro:
      'RAM 16GB 노트북에 개인용 RAG를 구축하는 단계별 안내입니다. 구성은 Ollama, Qwen3 8B, AnythingLLM, nomic-embed-text입니다. 설치부터 내 PDF와 대화하기까지 약 30분을 예상하십시오.',
    metaDescription:
      '약 30분 만에 PDF와 대화하는 로컬 RAG를 구축합니다. Ollama와 AnythingLLM 설치, 임베딩 모델 선택, 청크 설정, 자주 생기는 문제 해결.',
    twitterDescription:
      '약 30분 만에 노트북에서 내 PDF와 대화하기: Ollama, Qwen3 8B, AnythingLLM, nomic-embed-text 단계별 안내.',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['16GB RAM 노트북', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: '클라우드 API에 의존하지 않고 자신의 노트북에서 개인 RAG 시스템을 구축하고자 하는 개발자 및 고급 사용자.',
    readTime: '12분 분량',
    educationalLevel: 'Beginner',
    primaryTerm: 'PDF 로컬 RAG',
    targetKeywords: [
      '로컬 rag pdf 튜토리얼',
      'ollama anythingllm rag 설정',
      'pdf 로컬 채팅 방법',
      '로컬 rag 30분 설정',
      '프라이빗 rag 노트북',
    ],
    leadAnswerBlock:
      '**Ollama를 설치하고 Qwen3 8B를 내려받은 뒤, AnythingLLM을 설치해 Ollama에 연결하고, 임베딩 모델을 nomic-embed-text로 바꾸고, PDF를 워크스페이스에 추가해 질문하십시오. RAM 16GB 노트북에서 약 30분이 걸리며, 보통 모델 다운로드가 가장 오래 걸립니다.**',
    quickAnswerTop: {
      ko: {
        question: '30분 안에 내 PDF용 로컬 RAG 시스템을 어떻게 구축합니까?',
        answer:
          'Ollama 설치(3분), Qwen3 8B 다운로드(100 Mbps에서 약 7분), AnythingLLM 설치(4분), Ollama 연결 및 임베더를 nomic-embed-text로 변경(3분), PDF 추가(5분), 테스트 질문(5분), 청크 설정(2분) 순서입니다. RAM 16GB 노트북에서 총 30분 정도 걸리며, 시간은 추정치이고 회선과 하드웨어에 따라 달라집니다. 로컬 제공자를 선택하면 클라우드 API 없이 대화할 수 있습니다.',
        bullets: [
          '스택: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          '최소 하드웨어 요구 사항: RAM 16GB, 디스크 여유 공간 20GB, 최신 CPU(Apple Silicon, Ryzen 5000+, Intel 11세대+ 모두 해당)',
          '앱과 모델 다운로드에는 인터넷이 필요합니다. 로컬 제공자를 사용하면 답변은 내 컴퓨터에서 생성됩니다',
          'macOS 14 이상, Windows 10 22H2 이상, Linux에서 작동합니다',
          '코드 없음, Python 없음, 벡터 데이터베이스 설정 없음: AnythingLLM에 LanceDB가 내장되어 있습니다.',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '구축할 것', anchor: '#stack-overview' },
      { label: '사전 준비 사항', anchor: '#prerequisites' },
      { label: '1단계: Ollama 설치 (3분)', anchor: '#step-1-install-ollama' },
      { label: '2단계: Qwen3 8B 다운로드 (7분)', anchor: '#step-2-pull-model' },
      { label: '3단계: AnythingLLM 설치 (4분)', anchor: '#step-3-install-anythingllm' },
      { label: '4단계: 임베딩 모델 설정 (3분)', anchor: '#step-4-configure-embedding' },
      { label: '5단계: 첫 번째 PDF 업로드 (5분)', anchor: '#step-5-upload-pdfs' },
      { label: '6단계: 쿼리 테스트 (5분)', anchor: '#step-6-test-queries' },
      { label: '7단계: 청크 크기 조정 (2분)', anchor: '#step-7-tune-chunks' },
      { label: '예시 쿼리 및 예상 응답', anchor: '#sample-queries' },
      { label: '문제 해결', anchor: '#troubleshooting' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '관련 자료', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**스택:** Ollama가 LLM을 실행하고, AnythingLLM이 인터페이스와 벡터 저장소를 관리하며, Qwen3 8B Q4_K_M이 응답하고 nomic-embed-text-v1.5가 검색을 담당합니다.',
          '**시간:** 총 약 30분(추정). 가장 오래 걸리는 단계는 보통 5.2 GB 모델 다운로드로, 100 Mbps에서 약 7분, 50 Mbps에서 약 14분입니다.',
          '**하드웨어:** RAM 16GB가 최소 실용 사양입니다. 8GB에서는 Phi-4 Mini와 소규모 문서 세트만 작동합니다. 대안 모델 섹션을 참조하십시오.',
          '**프라이버시:** Ollama, 내장 벡터 저장소, 로컬 임베더를 사용하면 PDF와 질문은 내 컴퓨터에서 처리됩니다. AnythingLLM은 기본적으로 익명 사용 통계(텔레메트리)를 전송하며, 설정의 Privacy에서 끌 수 있습니다.',
          '**코드 없음:** Python 없음, Ollama의 두 가지 명령 외에는 터미널도 없음. AnythingLLM은 드래그 앤 드롭 문서 가져오기를 갖춘 데스크톱 앱입니다.',
          '**기본 임베더 변경:** AnythingLLM의 기본값은 주로 영어로 학습된 소형 모델 all-MiniLM-L6-v2입니다. 4단계에서 nomic-embed-text-v1.5로 바꿉니다.',
          '**청크 겹침 늘리기:** AnythingLLM은 청크를 문자 수로 계산하며, 문서상 기본값은 1000자와 겹침 20자입니다. PDF에는 겹침 200이 적절한 출발점입니다. 7단계를 참고하십시오.',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: '구축할 것',
        content:
          '**자급자족형 데스크톱 RAG 시스템: PDF를 드래그하고 질문할 수 있는 채팅 창입니다.** 오픈소스 네 가지 구성 요소, 모두 무료이며 노트북에서 실행됩니다:',
        items: [
          '**Ollama** — 로컬 LLM 런타임. 모델 파일을 관리하고 localhost:11434에서 OpenAI 호환 API를 노출합니다. 응답 모델을 제공합니다.',
          '**Qwen3 8B (Q4_K_M)** — Alibaba Qwen 팀의 80억 파라미터 대화 모델로, 양자화 버전의 다운로드 크기는 5.2 GB입니다. 답변을 작성합니다.',
          '**AnythingLLM Desktop** — 인터페이스, 벡터 저장소, RAG 파이프라인을 담당합니다. LanceDB가 내장되어 있고 PDF, DOCX, TXT, Markdown, EPUB을 읽으며 Ollama를 LLM 제공자로 쓸 수 있습니다. 이 가이드는 v1.21.0 문서를 기준으로 확인했습니다.',
          '**nomic-embed-text-v1.5** — 임베딩 모델입니다. 다운로드 274 MB, 768차원 벡터이며 Ollama로 실행합니다.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '로컬 RAG는 런타임(Ollama), 응답 모델(Qwen3 8B), 인터페이스와 벡터 저장소(AnythingLLM), 임베딩 모델(nomic-embed-text-v1.5) 네 가지를 한 컴퓨터에서 연결한 것으로, 클라우드 모델 API가 필요하지 않습니다.',
          },
          {
            type: 'plain-terms',
            text: 'PDF를 추가하고 질문하면 출처 구절과 함께 답변을 받습니다. 네 구성 요소가 일을 나눕니다. Ollama는 모델을 실행하고, Qwen3 8B는 답변을 쓰고, AnythingLLM은 청크와 벡터를 관리하며, nomic-embed-text-v1.5는 텍스트를 검색용 벡터로 바꿉니다. 네 가지 모두 무료로 내려받을 수 있습니다.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'AnythingLLM에는 자체 로컬 모델 실행 환경과 내장 임베더도 있어 Ollama 없이도 작동합니다. 이 가이드는 둘 다 Ollama를 사용하며 4단계에서 설정합니다.',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: '시작 전 필요한 것',
        content:
          '**RAM 16GB, 여유 공간 20GB의 컴퓨터, 다운로드용 인터넷, 약 30분이 필요합니다.** Ollama는 macOS 14 이상, Windows 10 22H2 이상 또는 Linux가 필요합니다. AnythingLLM Desktop 1.21.0은 macOS 13.3 이상이 필요합니다.',
        items: [
          '**RAM:** 16GB는 Qwen3 8B Q4 + AnythingLLM + 일반 데스크톱 앱을 위한 최소 실용 사양입니다. 8GB의 경우 대신 Phi-4 Mini Q4를 사용하십시오. 2단계의 대안을 참조하십시오.',
          '**디스크:** 여유 공간 20GB면 넉넉합니다. Qwen3 8B는 5.2 GB, 임베딩 모델은 274 MB이며, 두 앱과 문서의 벡터 데이터 공간도 필요합니다.',
          '**네트워크:** 5.2 GB 모델은 100 Mbps에서 약 7분, 50 Mbps에서 약 14분, 25 Mbps에서 약 28분 걸립니다.',
          '**권한:** Windows에서 Ollama는 관리자 권한 없이 설치됩니다. macOS에서는 `ollama` 명령을 PATH에 추가하기 위해 한 번 권한을 요청할 수 있고, Linux 설치 스크립트는 sudo를 사용합니다.',
          '**문서 준비:** 시작을 위해 5~20개의 PDF를 준비하십시오. 더 많은 수량도 작동하지만, 소규모 세트로 검색 품질을 더 빠르게 테스트할 수 있습니다.',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: '1단계: Ollama 설치 (3분)',
        content:
          '**ollama.com/download에서 운영 체제용 Ollama 설치 파일을 다운로드하여 실행하십시오. 설치 프로그램이 `ollama` CLI를 PATH에 추가하고 백그라운드 서비스를 시작합니다.** 선택할 설정 옵션이 없습니다.',
        items: [
          '**macOS:** `.dmg`를 다운로드하고, Ollama를 응용 프로그램으로 드래그한 후, CLI 헬퍼를 설치하기 위해 한 번 여십시오. 서비스가 실행 중일 때 메뉴 막대에 라마 아이콘이 나타납니다.',
          '**Windows:** `.exe`를 다운로드하고 실행하여 기본값을 수락하십시오. Ollama는 설치 후 백그라운드 서비스로 실행됩니다. 추가 실행이 필요하지 않습니다.',
          '**Linux:** 한 줄 설치: `curl -fsSL https://ollama.com/install.sh | sh`. 스크립트가 systemd 유닛을 등록합니다. `sudo systemctl start ollama`로 시작하십시오.',
          '**확인:** 터미널을 열고 `ollama --version`을 실행하십시오. 버전 문자열이 표시되어야 합니다. 명령을 찾을 수 없는 경우 터미널을 재시작하여 업데이트된 PATH를 로드하십시오.',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: '`ollama --version`은 작동하지만 이후 단계에서 "localhost:11434에서 연결 거부됨" 오류가 발생하면 백그라운드 서비스가 자동으로 시작되지 않은 것입니다. macOS: 응용 프로그램에서 앱을 여십시오. Linux: `sudo systemctl start ollama`. Windows: 시스템 트레이에서 Ollama 아이콘을 여십시오.',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: '2단계: Qwen3 8B 다운로드 (7분)',
        content:
          '**터미널에서 `ollama pull qwen3:8b`를 실행합니다. 양자화된 5.2 GB 모델을 내려받아 Ollama에 등록합니다.** 일반적인 가정용 회선에서는 가장 오래 걸리는 단계입니다.',
        items: [
          '**다운로드 크기:** 5.2 GB (Q4_K_M). 100 Mbps에서 약 7분, 50 Mbps에서 약 14분, 25 Mbps에서 약 28분입니다.',
          '**진행 상황 확인:** Ollama가 퍼센트와 속도를 출력합니다. 중단되면 다운로드가 재개됩니다. 동일한 명령을 다시 실행하십시오.',
          '**빠른 모델 테스트:** 다운로드 완료 후 `ollama run qwen3:8b`을 실행하고 "2+2는 얼마입니까?"라고 질문하십시오. 합리적인 응답이 반환되는지 확인하십시오. `/bye`를 입력하여 종료하십시오.',
          '**RAM이 적은 경우:** 8GB라면 `ollama pull phi4-mini`(Phi-4 Mini, 2.5 GB)를 실행하고 4단계에서 이 모델을 선택하십시오. 긴 문서에서는 답변 품질이 떨어집니다.',
        ],
        codeBlock:
          '# 16GB RAM 권장\nollama pull qwen3:8b\n\n# 8GB RAM 대안\nollama pull phi4-mini\n\n# 빠른 테스트 (/bye를 입력하여 종료)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: '이미 다른 Ollama 모델이 있습니까? `ollama list`로 모두 확인하십시오. 여러 모델을 설치된 상태로 유지하고 AnythingLLM 워크스페이스 설정에서 전환할 수 있습니다.',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: '3단계: AnythingLLM Desktop 설치 (4분)',
        content:
          '**[anythingllm.com](https://anythingllm.com)에서 AnythingLLM Desktop을 내려받아 설치한 후 앱을 엽니다.** 로컬 사용에는 계정이 필요하지 않습니다.',
        items: [
          '**macOS:** `.dmg`를 다운로드하고, AnythingLLM을 응용 프로그램으로 드래그하여 여십시오. macOS에서 앱이 인정된 개발자의 것인지 확인을 요청할 수 있습니다. 요청 시 시스템 설정 → 개인 정보 보호에서 "열기"를 클릭하십시오.',
          '**Windows:** `.exe` 설치 파일을 받아 현재 사용자용으로만 설치합니다. AnythingLLM 문서는 모든 사용자용 설치를 권장하지 않습니다. Windows SmartScreen 경고가 나오면 공식 사이트에서 받은 파일인지 확인한 후 진행하십시오.',
          '**Linux:** [공식 설치 스크립트](https://docs.anythingllm.com/installation-desktop/linux)를 사용합니다. `curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh` 실행 후 `chmod +x installer.sh`와 `./installer.sh`를 실행합니다. AppImage를 내려받고 Ubuntu에 필요한 AppArmor 규칙 생성을 안내합니다.',
          '**첫 실행:** 설정 화면을 따라갑니다. LLM 제공자는 처음에 Ollama를 선택해도 되고 나중에 설정에서 바꿔도 됩니다(4단계).',
          '**워크스페이스 생성:** 요청 시 첫 번째 워크스페이스에 설명적인 이름("연구-논문", "계약서", "개인-메모")을 지정하십시오. 각 워크스페이스에는 자체 문서 컬렉션과 임베딩 저장소가 있습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'AnythingLLM은 자체 내장 모델 제공자를 미리 선택해 둘 수 있습니다. 답변 품질을 판단하기 전에 LLM 제공자가 Ollama의 `qwen3:8b`인지 확인하십시오.',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: '4단계: AnythingLLM을 Ollama에 연결하고 임베더 변경 (3분)',
        content:
          '**AnythingLLM 설정 → LLM 기본 설정을 여십시오. 제공자로 "Ollama"를 선택하고, URL을 `http://127.0.0.1:11434`으로 설정하고, 모델 드롭다운에서 `qwen3:8b`을 선택하십시오. 저장하십시오. 그런 다음 임베딩 기본 설정으로 이동하여 기본값에서 Ollama를 통한 `nomic-embed-text`로 변경하십시오.**',
        items: [
          '**LLM 기본 설정 패널:** 제공자 = Ollama, 엔드포인트 = `http://127.0.0.1:11434`, 모델 = `qwen3:8b`. "변경 사항 저장"을 클릭하십시오. 녹색 체크 표시가 연결을 확인합니다.',
          '**Embedding Preference 패널:** 기본값은 AnythingLLM 내장 임베더(all-MiniLM-L6-v2)입니다. 먼저 터미널에서 `ollama pull nomic-embed-text`(274 MB)를 실행한 뒤 제공자를 Ollama로 바꾸고 `nomic-embed-text:latest`를 선택해 저장합니다.',
          '**재임베딩 경고:** 이전 임베더로 이미 문서를 추가한 경우 AnythingLLM이 재처리를 요청합니다. 새 설치에는 문서가 없으므로 경고가 나타나지 않습니다.',
          '**벡터 데이터베이스:** 기본값(LanceDB)으로 유지하십시오. 로컬, 파일 기반이며 설정이 필요 없습니다. PGVector 또는 Qdrant가 특별히 필요한 경우에만 변경하십시오.',
        ],
        codeBlock:
          '# 임베딩 기본 설정 패널을 열기 전에 터미널에서 실행하십시오\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'nomic-embed-text-v1.5를 쓰는 이유는 개방형 라이선스(Apache 2.0)이고, Ollama에서 실행되며, 기본 소형 모델보다 긴 입력을 처리하기 때문입니다. 다른 선택지는 [임베딩 모델 비교](/ko/power-local-llm/best-embedding-models-local-rag)를 참고하십시오.',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: '5단계: 첫 번째 PDF 업로드 (5분)',
        content:
          '**워크스페이스의 문서 관리 창을 열고 PDF 5~20개를 업로드한 뒤 워크스페이스로 옮기고 "Save and Embed"를 클릭합니다.** AnythingLLM이 텍스트를 추출해 청크로 나누고 Ollama로 임베딩을 만들어 LanceDB에 저장합니다. 채팅창에 바로 끌어다 놓은 파일은 임베딩되지 않고 전체 텍스트로 첨부됩니다.',
        items: [
          '**지원 형식:** PDF, DOCX, TXT, MD, EPUB, 웹 링크. PDF에 텍스트가 전혀 없으면 AnythingLLM이 내장 OCR을 시도합니다. 스캔 품질이 나쁘면 먼저 직접 OCR을 실행하십시오(문제 해결 참고).',
          '**소요 시간:** 분석과 임베딩 시간은 하드웨어, 쪽수, OCR 실행 여부에 따라 다릅니다. 파일 몇 개로 결과를 확인한 후 큰 폴더를 추가하십시오.',
          '**임베딩 중 RAM:** Ollama는 첫 번째 요청 시 임베딩 모델(약 280MB)을 RAM에 로드하고 캐시를 유지합니다. 이후 임베딩은 캐시를 재사용합니다.',
          '**"워크스페이스로 이동":** 업로드 후 AnythingLLM은 문서를 "대기" 풀에 배치합니다. 쿼리 가능하게 하려면 "워크스페이스로 이동" → "저장 및 처리"를 명시적으로 클릭해야 합니다. 이 2단계 흐름은 의도적입니다. 임베딩 비용을 발생시키기 전에 미리 볼 수 있습니다.',
        ],
        callouts: [
          {
            type: 'warning',
            text: '스캔한 PDF는 텍스트 층이 깨져 있을 수 있습니다. 화면에서는 정상이지만 추출한 텍스트가 엉망이면 검색이 실패합니다. `pdftotext file.pdf -`(poppler-utils)로 실제 내용을 확인할 수 있습니다.',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: '6단계: 쿼리 테스트 (5분)',
        content:
          '**워크스페이스 채팅에 질문을 입력합니다. AnythingLLM은 질문을 벡터로 바꾸고 LanceDB에서 가장 잘 맞는 청크를 찾아 프롬프트에 넣은 뒤 Ollama에 보내 답변을 표시합니다.** 소요 시간은 하드웨어와 모델에 따라 다릅니다.',
        items: [
          '**팩트 검색 쿼리로 시작하십시오:** "PDF 중 하나에서 [특정 용어]는 무엇을 의미합니까?" 이것은 검색 앵커링을 테스트합니다. 응답이 PDF를 인용하고 정확한 표현을 재현해야 합니다.',
          '**그런 다음 종합 쿼리:** "[문서 저자/제목]의 주요 주장을 요약하십시오." 이것은 모델이 여러 청크를 얼마나 잘 통합하는지 테스트합니다.',
          '**그런 다음 비교 쿼리**(PDF에 비교 가능한 콘텐츠가 있는 경우에만): "[문서 A]와 [문서 B]가 [주제]를 어떻게 다르게 다루는지 비교하십시오." 이것은 문서 간 검색을 테스트합니다.',
          '**인용 확인:** AnythingLLM은 각 응답 아래에 소스 청크를 표시합니다. 클릭하여 모델이 올바른 구절을 기반으로 하는지 확인하십시오. 인용이 무관련한 경우 검색이 손상된 것입니다. 7단계를 참조하십시오.',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: '7단계: 청크 크기 조정 (2분)',
        content:
          '**Settings → AI Providers → Text Splitter & Chunking을 엽니다. Text Chunk Size는 1000으로 두고 Text Chunk Overlap을 20에서 200으로 올린 후 저장합니다. 그런 다음 문서를 워크스페이스에서 제거하고 다시 임베딩합니다.** 두 값 모두 토큰이 아니라 문자 수입니다.',
        items: [
          '**겹침을 늘리는 이유:** 청크 경계에서 잘린 문장이 둘 중 한 청크에 온전히 남을 가능성이 커집니다. 영어 1000자는 약 250토큰입니다.',
          '**재임베딩:** 새 분할 설정은 이후에 임베딩하는 문서에만 적용됩니다. 기존 문서는 제거 후 다시 임베딩해야 바뀝니다.',
          '**Max Context Snippets:** 워크스페이스 설정의 Vector Database에 있으며 기본값은 4입니다. 세부 내용이 빠지면 6~8, 관련 없는 청크가 방해하면 2~3을 시도하십시오.',
          '**프롬프트 템플릿:** AnythingLLM은 워크스페이스 → 채팅 설정 → 프롬프트에서 시스템 프롬프트를 노출합니다. 기본값은 괜찮습니다. 해결할 구체적인 실패가 있을 때만 조정하십시오.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '변경 전후에 같은 질문 5개로 비교하고 한 번에 한 가지 설정만 바꾸십시오. 두 값은 [AnythingLLM 텍스트 분할 문서](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting)에 설명되어 있습니다.',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: '실제 응답은 어떻게 보여야 합니까?',
        content:
          '**올바르게 조정된 로컬 RAG 시스템은 팩트 검색 쿼리에 소스에서의 직접 인용으로 응답하고, 요청 시 종합하며, 사용한 청크를 인용합니다.** 연구 논문 워크스페이스에서의 세 가지 예시 쿼리와 정상적인 시스템이 반환하는 것:',
        rows: [
          {
            '쿼리 유형': '팩트 검색',
            '예시': 'Smith et al. 2024는 어떤 샘플 크기를 사용했습니까?',
            '정상 응답 패턴': '방법론 섹션의 직접 인용 + 청크 참조',
            '실패 패턴': '인용 없는 일반 응답("연구자들은 보통 100~500명의 참가자를 사용합니다")',
          },
          {
            '쿼리 유형': '종합',
            '예시': '이 논문의 주요 기여를 요약하십시오.',
            '정상 응답 패턴': '초록 및 결론 청크에서 추출한 3~5문장',
            '실패 패턴': '제목만 반복하거나 초록의 한 문장만 인용',
          },
          {
            '쿼리 유형': '문서 간',
            '예시': 'Smith와 Jones는 청크 오버랩에 대해 어떻게 다릅니까?',
            '정상 응답 패턴': '명시적 귀속으로 두 논문의 인용',
            '실패 패턴': '한 논문만 인용하거나 청크에 없는 불일치를 꾸며냄',
          },
        ],
        columns: ['쿼리 유형', '예시', '정상 응답 패턴', '실패 패턴'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '정상적인 로컬 RAG 응답은 팩트 검색에 소스 청크를 문자 그대로 인용하고, 요약 질문에 청크 간 종합을 하며, 사용한 특정 청크 ID를 인용합니다. 인용 없는 일반 응답은 모델 문제가 아닌 검색 문제를 나타냅니다.',
          },
          {
            type: 'plain-terms',
            text: '응답이 "연구자들은 보통 100~500명의 참가자를 사용합니다" 대신 "Smith et al.은 287명의 참가자를 사용했습니다(방법론, 4쪽)"라고 말해야 합니다. 그렇지 않으면 검색이 손상된 것이며 모델이 학습 데이터로 즉흥적으로 답하고 있는 것입니다. 응답 모델을 변경하기 전에 먼저 검색을 수정하십시오(청크 크기, 임베더, 유사도 임계값).',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: '이 세 가지 쿼리 패턴을 검색 설정 변경 후마다 테스트 세트로 사용하십시오. 팩트 검색은 실패하지만 종합이 작동하면 청크가 너무 큽니다. 종합이 실패하지만 팩트 검색이 작동하면 top-k가 너무 낮습니다. 실패 패턴이 어떤 매개변수를 조정해야 할지 알려줍니다.',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-en.svg',
        imageCaption: '3가지 RAG 쿼리 유형: 팩트 검색(직접 인용 + 참조 = 정상, 일반 응답 = 검색 손상), 종합(초록 + 결론에서 3~5문장 = 정상), 문서 간(두 논문 인용 = 정상, 하나만 인용하거나 꾸며냄 = 손상). 녹색 = 정상, 빨간색 = 먼저 검색 수정.',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: '문제가 발생했을 때: 여섯 가지 일반적인 실패 모드와 해결책',
        content:
          '**대부분의 실패는 이 여섯 가지 범주 중 하나에 해당합니다. 해당 행에서 증상을 파악하고 해결책을 적용하십시오.**',
        rows: [
          {
            '증상': 'AnythingLLM에 "Ollama에 연결할 수 없음" 표시',
            '가능한 원인': 'Ollama 서비스가 실행 중이지 않거나 엔드포인트가 잘못됨',
            '해결책': '`ollama serve`를 실행하십시오(또는 앱/서비스를 재시작하십시오). 엔드포인트가 `localhost:11434`가 아닌 `http://127.0.0.1:11434`인지 확인하십시오(Windows에서 별칭이 가끔 실패함).',
          },
          {
            '증상': '모델 다운로드가 0% 또는 99%에서 멈춤',
            '가능한 원인': 'CDN 엣지 문제 또는 디스크 가득 참',
            '해결책': 'Ctrl+C로 취소하고, `df -h`로 디스크 공간을 확인하고, 동일한 `ollama pull`을 다시 실행하십시오. Ollama가 마지막 바이트에서 재개합니다.',
          },
          {
            '증상': '임베딩 단계가 멈춘 것처럼 보임',
            '가능한 원인': 'Ollama가 처음으로 임베딩 모델을 로드하는 중',
            '해결책': '1분 정도 기다립니다. 첫 요청에서는 모델을 메모리에 올려야 합니다. 반응이 없으면 Ollama가 실행 중인지 확인하십시오.',
          },
          {
            '증상': '검색이 쿼리와 관련 없는 청크를 반환',
            '가능한 원인': '질문과 청크의 일치가 약함: 기본 임베더, 적은 겹침',
            '해결책': '4단계(nomic-embed-text)와 7단계(겹침 200)를 적용한 뒤 문서를 제거하고 다시 임베딩합니다.',
          },
          {
            '증상': '응답이 짧거나, 일반적이거나, 소스 작업을 거부',
            '가능한 원인': '다른 LLM이 선택되어 있거나 가져오는 문맥이 너무 적음',
            '해결책': 'LLM 기본 설정에 `qwen3:8b`이 표시되는지 확인하십시오. top-K를 4에서 6으로 올리십시오.',
          },
          {
            '증상': '스캔된 이미지 PDF가 업로드되지만 빈 청크 생성',
            '가능한 원인': '스캔 PDF인데 내장 OCR이 실패했거나 품질이 낮음',
            '해결책': '[OCRmyPDF](https://ocrmypdf.readthedocs.io)로 직접 OCR을 실행합니다: `ocrmypdf input.pdf output.pdf`. 그런 다음 새 파일을 업로드합니다.',
          },
        ],
        columns: ['증상', '가능한 원인', '해결책'],
      },
      regionalContext: {
        id: 'regional-context',
        title: '지역 컨텍스트: 한국의 데이터 프라이버시',
        content:
          '로컬 RAG는 문서를 클라우드 AI 업체에 보내지 않으므로 개인정보 보호에 도움이 될 수 있습니다. 그러나 그것만으로 법 준수가 보장되지는 않습니다. 이 글은 법률 자문이 아닙니다.',
        items: [
          '**개인정보 보호법(PIPA):** 로컬에서 처리해도 처리 근거, 접근 통제, 파기 등 개인정보 처리자의 의무는 그대로 남습니다.',
          '**규제 산업:** 금융, 의료, 법률, 공공 부문은 실제 문서를 넣기 전에 해당 규정과 텔레메트리를 포함한 설정을 검토하십시오.',
          '**시작 방법:** 민감 정보가 없는 문서로 컴퓨터 한 대에서 먼저 시험하십시오. 소프트웨어는 무료이지만 하드웨어와 운영에는 비용과 시간이 듭니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama가 설치되지 않으면 어떻게 합니까?',
            a: '먼저 시스템 요구 사항을 확인하십시오. Ollama는 macOS 14 이상 또는 Windows 10 22H2 이상이 필요합니다. [ollama.com/download](https://ollama.com/download)에서만 내려받으십시오. Linux 설치 스크립트에는 sudo가 필요하며, 없으면 [수동 설치 안내](https://docs.ollama.com/linux)를 따르십시오.',
          },
          {
            q: '임베딩 단계가 왜 느립니까?',
            a: '세션의 첫 임베딩은 Ollama가 임베딩 모델을 메모리에 올려야 해서 느립니다. 이후에는 빨라집니다. 계속 느리면 다른 앱을 닫아 RAM을 확보하고, 스캔 파일에서 OCR이 실행 중인지 확인하십시오.',
          },
          {
            q: '한 번에 몇 개의 PDF를 업로드할 수 있습니까?',
            a: '여러 파일을 한 번에 선택할 수 있습니다. 원활하게 처리되는 수는 RAM, 디스크, 분석 시간에 따라 다르므로 나눠서 추가하십시오. 대량 문서는 [PDF 1000개와 로컬에서 대화하기](/ko/power-local-llm/chat-with-1000-pdfs-locally)를 참고하십시오.',
          },
          {
            q: '비밀번호 보호된 PDF와 함께 사용할 수 있습니까?',
            a: '먼저 암호를 해제합니다. 예를 들어 `qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf`(qpdf는 무료)를 실행한 뒤 새 파일을 업로드하십시오. AnythingLLM은 추출한 텍스트를 디스크에 저장하므로, 민감한 내용이면 암호 없는 사본을 삭제하고 저장 폴더를 보호하십시오.',
          },
          {
            q: '검색이 잘못된 청크를 반환하면 어떻게 합니까?',
            a: '순서대로 시도하십시오. nomic-embed-text로 변경(4단계), 겹침을 200으로 올리고 재임베딩(7단계), 그다음 Max Context Snippets를 4에서 6으로 올립니다. 그래도 맞지 않으면 반복되는 머리글을 지우거나 긴 PDF를 장별로 나누는 등 문서를 정리하십시오.',
          },
          {
            q: 'Qwen3 8B 외에 다른 모델을 사용해야 합니까?',
            a: 'RAM 16GB에는 Qwen3 8B가 적절한 출발점입니다. 8GB라면 Phi-4 Mini(2.5 GB)를 사용하십시오. 24GB 이상이면 `qwen3:14b` 같은 더 큰 모델도 시도할 수 있습니다. 한국어 문서는 다국어 임베딩 모델도 시험해 보십시오. 어떤 구절이 검색될지는 임베더가 결정합니다.',
          },
          {
            q: '나중에 모델을 어떻게 업데이트합니까?',
            a: '`ollama pull qwen3:8b`을 다시 실행하여 최신 버전을 가져오고 AnythingLLM을 재시작하여 모델 버전을 다시 감지하게 하십시오. 완전히 다른 모델로 전환하려면 `ollama pull <새-모델>`을 실행하고 AnythingLLM 설정의 LLM 기본 설정 드롭다운을 변경하십시오. 임베딩은 임베더에만 의존하고 응답 모델에는 의존하지 않으므로 재처리가 필요하지 않습니다.',
          },
          {
            q: '다른 기기로 이동할 수 있습니까?',
            a: '가능합니다. Ollama 모델은 macOS에서는 `~/.ollama/models`, Windows에서는 `%USERPROFILE%\\.ollama\\models`, Linux 시스템 서비스에서는 보통 `/usr/share/ollama/.ollama/models`에 있습니다. AnythingLLM Desktop 데이터는 `~/Library/Application Support/anythingllm-desktop/storage`(macOS), `%APPDATA%\\anythingllm-desktop\\storage`(Windows), `~/.config/anythingllm-desktop/storage`(Linux)에 있습니다. 두 앱을 종료하고 폴더를 복사한 뒤 새 컴퓨터에 같은 버전을 설치하십시오.',
          },
          {
            q: 'PDF가 스캔된 이미지인 경우 작동합니까?',
            a: '대부분 가능합니다. PDF에 텍스트가 없으면 AnythingLLM이 내장 OCR을 시도합니다. 결과가 나쁘거나 텍스트 층이 손상된 경우에는 먼저 `ocrmypdf --force-ocr input.pdf output.pdf`로 처리하십시오([OCRmyPDF](https://ocrmypdf.readthedocs.io)는 Tesseract 기반 오픈 소스이며, 한국어는 `-l kor+eng`로 지정합니다).',
          },
          {
            q: '문서 데이터베이스를 어떻게 백업합니까?',
            a: 'AnythingLLM을 종료하고 저장 폴더를 백업 드라이브에 복사합니다. macOS는 `~/Library/Application Support/anythingllm-desktop/storage`, Windows는 `%APPDATA%\\anythingllm-desktop\\storage`, Linux는 `~/.config/anythingllm-desktop/storage`입니다. 분석된 문서, 벡터 데이터베이스, 대화 기록이 담긴 앱 데이터베이스가 들어 있습니다. 1.21.0 버전부터는 Settings → Admin → General Settings에서 폴더 위치를 옮길 수도 있습니다.',
          },
          {
            q: '로컬 RAG가 작동하지 않거나 PDF를 무시하는 이유는 무엇입니까?',
            a: '네 가지를 확인하십시오. 1) 파일이 채팅에 첨부만 된 것이 아니라 워크스페이스에 임베딩되었는지. 2) 추출된 텍스트가 읽을 수 있는지(스캔본은 깨질 수 있습니다). 3) 워크스페이스 설정의 문서 유사도 임계값이 너무 엄격하지 않은지(더 낮춰 보십시오). 4) 임베더가 사용 언어에 맞는지(기본 모델은 주로 영어로 학습되었습니다). 임베더나 청크 설정을 바꾼 뒤에는 다시 임베딩하십시오.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 자료',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI: 최고의 로컬 RAG](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — AnythingLLM을 선택하기 전에 대안을 평가하려는 독자를 위해.',
          '[2026년 로컬 RAG를 위한 최고의 임베딩 모델](/ko/power-local-llm/best-embedding-models-local-rag) — nomic-embed-text보다 나은 검색을 원하는 독자를 위해.',
          '[내장 RAG 로컬 AI 앱 추천 3선: 벡터 DB 없이 파일과 대화하기](/ko/power-local-llm/local-ai-app-with-built-in-rag) — AnythingLLM보다 더 간단한 것을 찾는 독자를 위해.',
          '[RAG 설명: 실제 데이터로 AI 응답 기반 세우기 (2026)](/ko/prompt-engineering/rag-explained) — RAG가 무엇인지, 왜 각 구성 요소가 중요한지에 대한 개념적 권위.',
          '[년 로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — 소프트웨어만이 아닌 노트북을 선택하는 경우를 위한 하드웨어 크기 조정 참조.',
          '[Power Local LLM 허브](/ko/power-local-llm) — 클러스터의 전체 가이드 라이브러리.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/ko/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': '30분 만에 PDF에 로컬 RAG 구축하기 (Ollama + AnythingLLM)',
      'description':
        '약 30분 만에 PDF와 대화하는 로컬 RAG를 구축합니다. Ollama와 AnythingLLM 설치, 임베딩 모델 선택, 청크 설정, 자주 생기는 문제 해결.',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'inLanguage': 'ko',
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': '로컬 RAG' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': '홈',
          'item': 'https://www.promptquorum.com/ko',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/ko/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': '30분 만에 PDF에 로컬 RAG 구축하기',
          'item': 'https://www.promptquorum.com/ko/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-pt.webp',
    title: 'Crie um RAG local nos seus PDFs em 30 minutos (Ollama + AnythingLLM)',
    seoTitle: 'RAG local em PDFs 2026: configuração passo a passo',
    intro:
      'Um guia passo a passo para montar um RAG pessoal em um notebook com 16 GB de RAM. Componentes: Ollama, Qwen3 8B, AnythingLLM, nomic-embed-text. Reserve cerca de 30 minutos da instalação até conversar com seus PDFs.',
    metaDescription:
      'Converse com seus PDFs localmente em cerca de 30 minutos: instale Ollama e AnythingLLM, escolha o embedder, ajuste os chunks e resolva falhas comuns.',
    twitterDescription:
      'Converse com seus PDFs no notebook em cerca de 30 minutos: Ollama, Qwen3 8B, AnythingLLM e nomic-embed-text, passo a passo.',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['notebook com 16 GB de RAM', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: 'Desenvolvedores e usuários avançados que querem um sistema RAG pessoal funcional no próprio notebook, sem depender de uma API na nuvem.',
    readTime: '12 min de leitura',
    educationalLevel: 'Beginner',
    primaryTerm: 'RAG local em PDFs',
    targetKeywords: [
      'rag local pdf tutorial',
      'ollama anythingllm rag',
      'conversar com pdfs localmente',
      'rag local configuração 30 minutos',
      'rag privado no notebook',
    ],
    leadAnswerBlock:
      '**Instale o Ollama, baixe o Qwen3 8B, instale o AnythingLLM, conecte-o ao Ollama, troque o modelo de embeddings para nomic-embed-text, adicione seus PDFs a um workspace e pergunte. Em um notebook com 16 GB de RAM, reserve cerca de 30 minutos; o download do modelo costuma ser a etapa mais longa.**',
    quickAnswerTop: {
      pt: {
        question: 'Como construo um sistema RAG local para meus PDFs em 30 minutos?',
        answer:
          'Instale o Ollama (3 min), baixe o Qwen3 8B (cerca de 7 min a 100 Mbps), instale o AnythingLLM (4 min), conecte-o ao Ollama e troque o embedder para nomic-embed-text (3 min), adicione seus PDFs (5 min), teste perguntas (5 min) e ajuste os chunks (2 min). São cerca de 30 minutos em um notebook com 16 GB de RAM; os tempos são estimativas e dependem da sua conexão e do hardware. Com provedores locais, o chat funciona sem API na nuvem.',
        bullets: [
          'Stack: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          'Requisito mínimo de hardware: 16 GB de RAM, 20 GB de disco livre, CPU moderna (qualquer Apple Silicon, Ryzen 5000+, Intel 11ª geração+)',
          'A internet é necessária para baixar os apps e modelos; com provedores locais, as respostas são geradas no seu computador',
          'Funciona no macOS 14+, Windows 10 22H2 ou mais recente e Linux',
          'Sem código, sem Python, sem configuração de banco de dados vetorial: o AnythingLLM já inclui o LanceDB integrado',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'O que você vai construir', anchor: '#stack-overview' },
      { label: 'Pré-requisitos', anchor: '#prerequisites' },
      { label: 'Passo 1: Instalar o Ollama (3 min)', anchor: '#step-1-install-ollama' },
      { label: 'Passo 2: Baixar o Qwen3 8B (7 min)', anchor: '#step-2-pull-model' },
      { label: 'Passo 3: Instalar o AnythingLLM (4 min)', anchor: '#step-3-install-anythingllm' },
      { label: 'Passo 4: Configurar o modelo de embedding (3 min)', anchor: '#step-4-configure-embedding' },
      { label: 'Passo 5: Enviar os primeiros PDFs (5 min)', anchor: '#step-5-upload-pdfs' },
      { label: 'Passo 6: Testar consultas (5 min)', anchor: '#step-6-test-queries' },
      { label: 'Passo 7: Ajustar o tamanho dos chunks (2 min)', anchor: '#step-7-tune-chunks' },
      { label: 'Consultas de exemplo e respostas esperadas', anchor: '#sample-queries' },
      { label: 'Solução de problemas', anchor: '#troubleshooting' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Leituras relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Stack:** o Ollama executa o LLM, o AnythingLLM gerencia a interface + o repositório vetorial, o Qwen3 8B Q4_K_M responde e o nomic-embed-text-v1.5 recupera.',
          '**Tempo:** cerca de 30 minutos no total (estimativa). A etapa mais longa costuma ser o download do modelo de 5.2 GB: cerca de 7 minutos a 100 Mbps e 14 a 50 Mbps.',
          '**Hardware:** 16 GB de RAM é o mínimo prático. Com 8 GB só funciona o Phi-4 Mini e conjuntos de documentos pequenos; consulte a seção de modelos alternativos.',
          '**Privacidade:** com Ollama, o banco vetorial integrado e um embedder local, seus PDFs e perguntas são processados no seu computador. O AnythingLLM envia telemetria de uso anônima por padrão; você pode desativá-la nas configurações, em Privacy.',
          '**Sem código:** Zero Python, zero terminal além dos dois comandos do Ollama. O AnythingLLM é um aplicativo de desktop com importação de documentos por arrastar e soltar.',
          '**Troque o embedder padrão:** o AnythingLLM começa com o all-MiniLM-L6-v2, um modelo pequeno treinado principalmente em inglês. A etapa 4 muda para o nomic-embed-text-v1.5.',
          '**Aumente a sobreposição:** o AnythingLLM mede os chunks em caracteres; o padrão documentado é 1000 com 20 de sobreposição. Para PDFs, 200 é um bom ponto de partida. Veja a etapa 7.',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: 'O que você vai construir',
        content:
          '**Um sistema RAG de desktop autocontido: uma janela de chat onde você arrasta PDFs e faz perguntas sobre eles.** Quatro peças de código aberto, todas gratuitas e todas rodando no seu notebook:',
        items: [
          '**Ollama** — runtime local de LLM. Gerencia os arquivos do modelo e expõe uma API compatível com OpenAI em localhost:11434. Fornece o modelo de resposta.',
          '**Qwen3 8B (Q4_K_M)** — um modelo de chat com 8 bilhões de parâmetros da equipe Qwen, da Alibaba, quantizado em um download de 5.2 GB. É ele que escreve as respostas.',
          '**AnythingLLM Desktop** — a interface, o banco vetorial e o pipeline RAG. Traz o LanceDB embutido, lê PDF, DOCX, TXT, Markdown e EPUB e pode usar o Ollama como provedor de LLM. Este guia foi conferido com a documentação da v1.21.0.',
          '**nomic-embed-text-v1.5** — o modelo de embeddings, um download de 274 MB com vetores de 768 dimensões, executado pelo Ollama.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Um sistema RAG local são quatro peças — um runtime (Ollama), um modelo de resposta (Qwen3 8B), uma interface com banco vetorial (AnythingLLM) e um modelo de embeddings (nomic-embed-text-v1.5) — conectadas no mesmo computador, sem precisar de API de modelo na nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Adicione um PDF, faça uma pergunta e receba uma resposta com os trechos de origem. As quatro peças dividem o trabalho: o Ollama executa os modelos, o Qwen3 8B escreve, o AnythingLLM cuida dos chunks e vetores, e o nomic-embed-text-v1.5 transforma texto nos vetores usados na busca. As quatro podem ser baixadas de graça.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'O AnythingLLM também inclui um motor local de modelos próprio e um embedder embutido, então funciona sem o Ollama. Este guia usa o Ollama para os dois; você configura isso na etapa 4.',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'O que você precisa antes de começar',
        content:
          '**Um computador com 16 GB de RAM, 20 GB livres, internet para os downloads e cerca de 30 minutos.** O Ollama exige macOS 14 ou mais recente, Windows 10 22H2 ou mais recente, ou Linux. O AnythingLLM Desktop 1.21.0 exige macOS 13.3 ou mais recente.',
        items: [
          '**RAM:** 16 GB é o mínimo prático para Qwen3 8B Q4 + AnythingLLM + seus aplicativos de desktop habituais. Com 8 GB funciona o Phi-4 Mini Q4 no lugar; consulte as alternativas do Passo 2.',
          '**Disco:** 20 GB livres dão folga. O Qwen3 8B tem 5.2 GB, o modelo de embeddings 274 MB, além dos dois apps e dos dados vetoriais dos documentos.',
          '**Rede:** o modelo de 5.2 GB leva cerca de 7 minutos a 100 Mbps, 14 a 50 Mbps e 28 a 25 Mbps.',
          '**Permissões:** no Windows, o Ollama instala sem direitos de administrador. No macOS, pode pedir uma vez para adicionar o comando `ollama` ao PATH; o script do Linux usa sudo.',
          '**Documentos prontos:** 5–20 PDFs para começar. Quantidades maiores também funcionam, mas um conjunto pequeno permite testar a qualidade da recuperação mais rápido.',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: 'Passo 1: Instalar o Ollama (3 min)',
        content:
          '**Baixe o instalador do Ollama para o seu sistema operacional em ollama.com/download e execute-o. O instalador adiciona a CLI `ollama` ao PATH e inicia um serviço em segundo plano.** Não há opções de configuração para escolher.',
        items: [
          '**macOS:** baixe o `.dmg`, arraste o Ollama para Aplicativos, abra-o uma vez para instalar o auxiliar de CLI. O ícone de lhama aparece na barra de menus quando o serviço está em execução.',
          '**Windows:** baixe o `.exe`, execute-o e aceite os valores padrão. O Ollama roda como serviço em segundo plano após a instalação; nenhum lançamento adicional é necessário.',
          '**Linux:** instalação em uma linha: `curl -fsSL https://ollama.com/install.sh | sh`. O script registra uma unidade systemd; inicie-a com `sudo systemctl start ollama`.',
          '**Verificar:** abra um terminal e execute `ollama --version`. Você deve ver uma string de versão. Se o comando não for encontrado, reinicie o terminal para que ele carregue o PATH atualizado.',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: 'Se `ollama --version` funciona mas as etapas posteriores falham com "conexão recusada em localhost:11434", o serviço em segundo plano não iniciou automaticamente. macOS: abra o aplicativo a partir de Aplicativos. Linux: `sudo systemctl start ollama`. Windows: abra o ícone do Ollama na bandeja do sistema.',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: 'Passo 2: Baixar o Qwen3 8B (7 min)',
        content:
          '**Execute `ollama pull qwen3:8b` no terminal. Isso baixa o modelo quantizado de 5.2 GB e o registra no Ollama.** Em uma conexão doméstica comum, é a etapa mais longa.',
        items: [
          '**Tamanho:** 5.2 GB (Q4_K_M). Espere cerca de 7 minutos a 100 Mbps, 14 a 50 Mbps e 28 a 25 Mbps.',
          '**Ver o progresso:** o Ollama imprime uma porcentagem e a velocidade. O download é retomado se for interrompido; execute o mesmo comando novamente.',
          '**Teste rápido do modelo:** após concluir o download, execute `ollama run qwen3:8b` e pergunte "Quanto é 2+2?". Confirme que você obtém uma resposta razoável. Digite `/bye` para sair.',
          '**Alternativa com pouca RAM:** com 8 GB, rode `ollama pull phi4-mini` (Phi-4 Mini, 2.5 GB) e selecione esse modelo na etapa 4. As respostas ficam mais fracas em documentos longos.',
        ],
        codeBlock:
          '# Recomendado para 16 GB de RAM\nollama pull qwen3:8b\n\n# Alternativa para 8 GB de RAM\nollama pull phi4-mini\n\n# Teste rápido (digite /bye para sair)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Já tem outros modelos do Ollama? `ollama list` mostra todos. Você pode manter vários modelos instalados e alternar entre eles na configuração do workspace do AnythingLLM.',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: 'Passo 3: Instalar o AnythingLLM Desktop (4 min)',
        content:
          '**Baixe o AnythingLLM Desktop em [anythingllm.com](https://anythingllm.com), execute o instalador e abra o app.** Para uso local não é preciso conta.',
        items: [
          '**macOS:** baixe o `.dmg`, arraste o AnythingLLM para Aplicativos e abra-o. O macOS pode pedir que você confirme que o aplicativo é de um desenvolvedor reconhecido; clique em "Abrir" em Configurações do sistema → Privacidade se solicitado.',
          '**Windows:** baixe o instalador `.exe` e instale apenas para o usuário atual; a documentação do AnythingLLM desaconselha instalar para todos os usuários. Se o Windows SmartScreen avisar, confirme que o arquivo veio do site oficial antes de continuar.',
          '**Linux:** use o [script oficial de instalação](https://docs.anythingllm.com/installation-desktop/linux): `curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh`, depois `chmod +x installer.sh` e `./installer.sh`. Ele baixa o AppImage e oferece criar a regra do AppArmor de que o Ubuntu precisa.',
          '**Primeira execução:** siga as telas de configuração. Você pode escolher o Ollama como provedor de LLM já no começo ou mudar depois nas configurações (etapa 4).',
          '**Criação do workspace:** quando solicitado, dê ao primeiro workspace um nome descritivo ("artigos-pesquisa", "contratos", "notas-pessoais"). Cada workspace tem sua própria coleção de documentos e repositório de embeddings.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'O AnythingLLM pode pré-selecionar o próprio provedor de modelos embutido. Confira se o provedor de LLM é o Ollama com `qwen3:8b` antes de avaliar as respostas.',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: 'Passo 4: Conectar o AnythingLLM ao Ollama e trocar o embedder (3 min)',
        content:
          '**Abra Configurações do AnythingLLM → Preferência de LLM. Escolha "Ollama" como provedor, defina a URL como `http://127.0.0.1:11434` e selecione `qwen3:8b` no menu suspenso de modelos. Salve. Depois vá em Preferência de embedding e troque do padrão para `nomic-embed-text` através do Ollama.**',
        items: [
          '**Painel de Preferência de LLM:** Provedor = Ollama, Endpoint = `http://127.0.0.1:11434`, Modelo = `qwen3:8b`. Clique em "Salvar alterações". Uma marca de verificação verde confirma a conexão.',
          '**Painel Embedding Preference:** o padrão é o embedder embutido do AnythingLLM (all-MiniLM-L6-v2). Antes, rode `ollama pull nomic-embed-text` no terminal (274 MB), escolha Ollama como provedor, selecione `nomic-embed-text:latest` e salve.',
          '**Aviso de re-embedding:** se você já adicionou documentos com o embedder anterior, o AnythingLLM pedirá que você os reprocesse. Em uma instalação nova não há documentos, então o aviso não aparece.',
          '**Banco de dados vetorial:** deixe no valor padrão (LanceDB). É local, baseado em arquivos e não precisa de configuração. Troque-o apenas se você precisar especificamente de PGVector ou Qdrant.',
        ],
        codeBlock:
          '# Execute isto no seu terminal antes de abrir o painel de Preferência de embedding\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'Por que o nomic-embed-text-v1.5? Tem licença aberta (Apache 2.0), roda no Ollama e aceita entradas mais longas que o pequeno modelo padrão. Para alternativas, veja a [comparação de modelos de embeddings](/pt/power-local-llm/best-embedding-models-local-rag).',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: 'Passo 5: Enviar os primeiros PDFs (5 min)',
        content:
          '**Abra o gerenciador de documentos do seu workspace, envie de 5 a 20 PDFs, mova-os para o workspace e clique em "Save and Embed".** O AnythingLLM extrai o texto, divide em chunks, gera os embeddings pelo Ollama e guarda os vetores no LanceDB. Arquivos arrastados direto para o chat são anexados como texto completo em vez de indexados.',
        items: [
          '**Formatos:** PDF, DOCX, TXT, MD, EPUB e links da web. Se um PDF não tiver texto nenhum, o AnythingLLM tenta o OCR embutido; com digitalizações ruins, faça seu próprio OCR antes (veja a solução de problemas).',
          '**Duração:** a análise e a indexação dependem do hardware, do número de páginas e do OCR. Comece com poucos arquivos e confira os resultados antes de adicionar uma pasta grande.',
          '**RAM durante o embedding:** o Ollama carrega o modelo de embedding (~274 MB) na primeira solicitação e o mantém em cache. Os embeddings posteriores reutilizam o cache.',
          '**"Mover para o workspace":** após o envio, o AnythingLLM coloca os documentos em um pool "em espera". Você deve clicar explicitamente em "Mover para o workspace" → "Salvar e processar" para que eles fiquem consultáveis. Esse fluxo de duas etapas é intencional: permite pré-visualizar antes de assumir o custo do embedding.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'Um PDF digitalizado pode ter uma camada de texto com defeito: parece normal na tela, mas o texto extraído não faz sentido e a busca falha. O comando `pdftotext file.pdf -` (poppler-utils) mostra o que a camada realmente contém.',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: 'Passo 6: Testar consultas (5 min)',
        content:
          '**Digite uma pergunta no chat do workspace. O AnythingLLM converte a pergunta em vetor, busca os chunks mais parecidos no LanceDB, coloca-os no prompt, envia ao Ollama e mostra a resposta.** O tempo depende do seu hardware e do modelo.',
        items: [
          '**Comece com uma consulta de recuperação de fatos:** "O que significa [termo específico de um dos seus PDFs]?" Isso testa a ancoragem da recuperação. A resposta deve citar o PDF e reproduzir o fraseado exato.',
          '**Depois uma consulta de síntese:** "Resuma o argumento principal de [autor/título do documento]." Isso testa o quão bem o modelo integra vários chunks.',
          '**Depois uma consulta de comparação** (somente se seus PDFs contiverem conteúdo comparável): "Compare como [doc A] e [doc B] tratam [tema]." Isso testa a recuperação entre documentos.',
          '**Inspecione as citações:** o AnythingLLM mostra os chunks de origem abaixo de cada resposta. Clique neles para verificar se o modelo se baseia nos trechos corretos. Se as citações forem irrelevantes, a recuperação está quebrada; consulte o Passo 7.',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: 'Passo 7: Ajustar o tamanho dos chunks (2 min)',
        content:
          '**Abra Settings → AI Providers → Text Splitter & Chunking. Mantenha Text Chunk Size em 1000, aumente Text Chunk Overlap de 20 para 200 e salve. Depois remova os documentos do workspace e indexe de novo.** Os dois valores são caracteres, não tokens.',
        items: [
          '**Por que mais sobreposição:** uma frase cortada no limite de um chunk tem mais chance de aparecer inteira em um dos dois. 1000 caracteres são cerca de 250 tokens em inglês.',
          '**Reindexação:** as novas configurações valem só para documentos indexados depois. Os antigos mantêm os chunks até você removê-los e indexar de novo.',
          '**Max Context Snippets:** nas configurações do workspace, em Vector Database; o padrão é 4. Tente 6–8 se faltarem detalhes, ou 2–3 se trechos irrelevantes atrapalharem o modelo.',
          '**Template de prompt:** o AnythingLLM expõe o system prompt em Workspace → Configurações de chat → Prompt. O padrão serve; ajuste-o apenas se você tiver uma falha concreta a resolver.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Faça as mesmas 5 perguntas antes e depois e mude uma configuração por vez. A [documentação do AnythingLLM sobre divisão de texto](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting) explica os dois valores.',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: 'Como as respostas devem realmente ser?',
        content:
          '**Um sistema RAG local corretamente ajustado responde as consultas de recuperação de fatos com citações textuais da fonte, sintetiza quando solicitado e cita os chunks que utilizou.** Três consultas de exemplo em um workspace de artigos de pesquisa, com o que um sistema saudável retorna:',
        rows: [
          {
            'Tipo de consulta': 'Recuperação de fatos',
            'Exemplo': 'Qual tamanho de amostra Smith et al. 2024 utilizaram?',
            'Padrão de resposta saudável': 'Citação direta da seção de métodos + referência ao chunk',
            'Padrão de falha': 'Resposta genérica ("os pesquisadores costumam usar 100–500 participantes") sem citação',
          },
          {
            'Tipo de consulta': 'Síntese',
            'Exemplo': 'Resuma a contribuição principal deste artigo.',
            'Padrão de resposta saudável': '3–5 frases extraídas dos chunks do resumo e da conclusão',
            'Padrão de falha': 'Repete o título ou cita uma única frase do resumo',
          },
          {
            'Tipo de consulta': 'Entre documentos',
            'Exemplo': 'Em que Smith e Jones diferem sobre a sobreposição de chunks?',
            'Padrão de resposta saudável': 'Citações de ambos os artigos com atribuição explícita',
            'Padrão de falha': 'Cita apenas um artigo ou inventa uma divergência que não está nos chunks',
          },
        ],
        columns: ['Tipo de consulta', 'Exemplo', 'Padrão de resposta saudável', 'Padrão de falha'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Uma resposta RAG local saudável cita o chunk de origem de forma literal para a recuperação de fatos, sintetiza entre chunks para perguntas de resumo e cita os IDs de chunk específicos que utilizou; respostas genéricas sem citações sinalizam um problema de recuperação, não um problema do modelo.',
          },
          {
            type: 'plain-terms',
            text: 'Se a resposta diz "os pesquisadores costumam usar 100–500 participantes" em vez de "Smith et al. usaram 287 participantes (Métodos, p. 4)", a recuperação está quebrada e o modelo está improvisando com seus dados de treinamento. Conserte a recuperação primeiro (tamanho de chunk, embedder, limiar de similaridade) antes de trocar o modelo de resposta.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Use estes três padrões de consulta como seu conjunto de teste após cada mudança na configuração de recuperação. Se a recuperação de fatos falha mas a síntese funciona, seus chunks são grandes demais. Se a síntese falha mas a recuperação de fatos funciona, seu top-k é baixo demais. O padrão do que falha diz qual parâmetro ajustar.',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-en.svg',
        imageCaption: '3 tipos de consulta RAG: Recuperação de fatos (citação direta + referência = saudável; resposta genérica = recuperação quebrada), Síntese (3–5 frases do resumo + conclusão = saudável), Entre documentos (citações de ambos os artigos = saudável; cita só um ou inventa = quebrado). Verde = saudável, vermelho = conserte a recuperação primeiro.',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: 'Quando algo falha: seis modos de falha comuns e soluções',
        content:
          '**A maioria das falhas se encaixa em uma destas seis categorias. Identifique o sintoma na linha correspondente e aplique a solução.**',
        rows: [
          {
            'Sintoma': 'O AnythingLLM mostra "Não é possível conectar ao Ollama"',
            'Causa provável': 'O serviço do Ollama não está em execução ou o endpoint está incorreto',
            'Solução': 'Execute `ollama serve` (ou reinicie o aplicativo/serviço). Confirme que o endpoint é `http://127.0.0.1:11434`, não `localhost:11434` (no Windows o alias às vezes falha).',
          },
          {
            'Sintoma': 'O download do modelo para em 0% ou em 99%',
            'Causa provável': 'Problema com o edge da CDN ou disco cheio',
            'Solução': 'Cancele com Ctrl+C, execute `df -h` para confirmar o espaço em disco e execute o mesmo `ollama pull` novamente; o Ollama retoma a partir do último byte.',
          },
          {
            'Sintoma': 'A etapa de embedding parece travada',
            'Causa provável': 'O Ollama está carregando o modelo de embedding pela primeira vez',
            'Solução': 'Espere um minuto: a primeira requisição precisa carregar o modelo na memória. Se nada acontecer, confira se o Ollama está rodando.',
          },
          {
            'Sintoma': 'A recuperação retorna chunks não relacionados à consulta',
            'Causa provável': 'Correspondência fraca: embedder padrão e pouca sobreposição',
            'Solução': 'Aplique a etapa 4 (nomic-embed-text) e a etapa 7 (sobreposição 200), remova os documentos e indexe de novo.',
          },
          {
            'Sintoma': 'As respostas são curtas, genéricas ou se recusam a trabalhar com a fonte',
            'Causa provável': 'Outro LLM ainda está selecionado ou pouco contexto é recuperado',
            'Solução': 'Confirme que a Preferência de LLM mostra `qwen3:8b`. Aumente o top-K de 4 para 6.',
          },
          {
            'Sintoma': 'PDFs de imagem digitalizada são enviados mas produzem chunks vazios',
            'Causa provável': 'O PDF é digitalizado e o OCR embutido falhou ou gerou texto ruim',
            'Solução': 'Faça o OCR você mesmo com o [OCRmyPDF](https://ocrmypdf.readthedocs.io): `ocrmypdf input.pdf output.pdf`. Depois envie o novo arquivo.',
          },
        ],
        columns: ['Sintoma', 'Causa provável', 'Solução'],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'Contexto regional: privacidade de dados no Brasil e em Portugal',
        content:
          'Um RAG local pode ajudar na proteção de dados porque os documentos não vão para um provedor de IA na nuvem, mas isso não garante conformidade por si só. Isto não é aconselhamento jurídico.',
        items: [
          '**LGPD e RGPD:** mesmo processando localmente, você continua responsável pelos dados pessoais (base legal, segurança, prazo de exclusão), no Brasil pela LGPD e em Portugal pelo RGPD.',
          '**Setores regulados:** em finanças, saúde, direito ou setor público, revise suas obrigações e as configurações, inclusive a telemetria, antes de carregar documentos reais.',
          '**Como começar:** faça um teste em um único computador com documentos sem dados sensíveis. O software é gratuito; hardware, backups e manutenção ficam por sua conta.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O que faço se o Ollama não instalar?',
            a: 'Confira primeiro os requisitos: o Ollama exige macOS 14 ou mais recente, ou Windows 10 22H2 ou mais recente. Baixe só em [ollama.com/download](https://ollama.com/download). No Linux o script precisa de sudo; sem ele, siga a [instalação manual](https://docs.ollama.com/linux).',
          },
          {
            q: 'Por que a etapa de embedding é lenta?',
            a: 'A primeira indexação da sessão é lenta porque o Ollama precisa carregar o modelo de embeddings na memória. Depois fica mais rápida. Se continuar muito lenta, feche outros apps para liberar RAM e veja se há OCR rodando em arquivos digitalizados.',
          },
          {
            q: 'Quantos PDFs posso enviar de uma vez?',
            a: 'Você pode selecionar muitos arquivos de uma vez. Quantos funcionam bem depende da RAM, do disco e do tempo de análise, então adicione em lotes. Para coleções grandes, veja o guia de [chat com 1000 PDFs localmente](/pt/power-local-llm/chat-with-1000-pdfs-locally).',
          },
          {
            q: 'Posso usar isto com PDFs protegidos por senha?',
            a: 'Remova a senha primeiro, por exemplo com `qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf` (o qpdf é gratuito), e envie o novo arquivo. O AnythingLLM guarda o texto extraído no seu disco, então apague a cópia sem proteção e proteja a pasta de armazenamento se o conteúdo for sensível.',
          },
          {
            q: 'O que faço se a recuperação retornar chunks incorretos?',
            a: 'Nesta ordem: troque para nomic-embed-text (etapa 4), aumente a sobreposição para 200 e reindexe (etapa 7) e depois aumente Max Context Snippets de 4 para 6. Se ainda falhar, limpe os documentos, por exemplo removendo cabeçalhos repetidos ou dividindo PDFs muito longos em capítulos.',
          },
          {
            q: 'Devo usar um modelo diferente do Qwen3 8B?',
            a: 'O Qwen3 8B é um bom começo com 16 GB de RAM. Com 8 GB, use o Phi-4 Mini (2.5 GB). Com 24 GB ou mais, dá para testar um modelo maior como `qwen3:14b`. Para documentos que não sejam em inglês, teste também um modelo de embeddings multilíngue, porque é o embedder que decide quais trechos são encontrados.',
          },
          {
            q: 'Como atualizo o modelo mais tarde?',
            a: 'Execute novamente `ollama pull qwen3:8b` para obter a última versão e reinicie o AnythingLLM para que ele detecte novamente a versão do modelo. Para trocar por um modelo completamente diferente, execute `ollama pull <novo-modelo>` e depois mude o menu suspenso de Preferência de LLM nas Configurações do AnythingLLM. Não é necessário reprocessar os embeddings, pois eles dependem apenas do embedder, não do modelo de resposta.',
          },
          {
            q: 'Posso movê-lo para outro computador?',
            a: 'Sim. Os modelos do Ollama ficam em `~/.ollama/models` no macOS, `%USERPROFILE%\\.ollama\\models` no Windows e normalmente em `/usr/share/ollama/.ollama/models` no Linux com o serviço do sistema. Os dados do AnythingLLM Desktop ficam em `~/Library/Application Support/anythingllm-desktop/storage` (macOS), `%APPDATA%\\anythingllm-desktop\\storage` (Windows) ou `~/.config/anythingllm-desktop/storage` (Linux). Feche os dois apps, copie as pastas e instale as mesmas versões no computador novo.',
          },
          {
            q: 'Funciona se meus PDFs forem imagens digitalizadas?',
            a: 'Muitas vezes, sim. O AnythingLLM tenta o OCR embutido quando um PDF não tem texto. Se o resultado for ruim ou a camada de texto estiver quebrada, processe o arquivo antes com `ocrmypdf --force-ocr input.pdf output.pdf` (o [OCRmyPDF](https://ocrmypdf.readthedocs.io) é de código aberto e usa o Tesseract; adicione idiomas com `-l eng+por`).',
          },
          {
            q: 'Como faço backup do meu banco de dados de documentos?',
            a: 'Feche o AnythingLLM e copie a pasta de armazenamento para um disco de backup: `~/Library/Application Support/anythingllm-desktop/storage` no macOS, `%APPDATA%\\anythingllm-desktop\\storage` no Windows, `~/.config/anythingllm-desktop/storage` no Linux. Ela contém os documentos processados, o banco vetorial e o banco do app com suas conversas. Desde a versão 1.21.0, você também pode mover a pasta em Settings → Admin → General Settings.',
          },
          {
            q: 'Por que meu RAG local não funciona ou ignora meu PDF?',
            a: 'Confira quatro pontos. 1) O arquivo está indexado no workspace, não só anexado a um chat. 2) O texto extraído é legível; digitalizações podem gerar lixo. 3) O limite de similaridade dos documentos nas configurações do workspace não está rígido demais (tente um valor menor). 4) O embedder serve para o seu idioma: o padrão é treinado principalmente em inglês. Depois de mudar o embedder ou os chunks, indexe de novo.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI: o melhor RAG local](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — para leitores que querem avaliar alternativas antes de se comprometer com o AnythingLLM.',
          '[Melhores modelos de embedding para RAG local em 2026](/pt/power-local-llm/best-embedding-models-local-rag) — para leitores que querem melhor recuperação que o nomic-embed-text.',
          '[Melhores apps de IA local com RAG integrado: 3 opções para conversar com seus arquivos](/pt/power-local-llm/local-ai-app-with-built-in-rag) — para leitores que buscam algo ainda mais simples que o AnythingLLM.',
          '[RAG explicado: como fundamentar as respostas de IA em dados reais (2026)](/pt/prompt-engineering/rag-explained) — autoridade conceitual sobre o que é RAG e por que cada componente importa.',
          '[Guia de hardware para LLM local](/pt/local-llms/local-llm-hardware-guide) — referência de dimensionamento de hardware se você está escolhendo o notebook, não só o software.',
          '[Hub Power Local LLM](/pt/power-local-llm) — biblioteca completa de guias do cluster.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/pt/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': 'Crie um RAG local nos seus PDFs em 30 minutos (Ollama + AnythingLLM)',
      'description':
        'Converse com seus PDFs localmente em cerca de 30 minutos: instale Ollama e AnythingLLM, escolha o embedder, ajuste os chunks e resolva falhas comuns.',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'RAG local' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Início',
          'item': 'https://www.promptquorum.com/pt',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/pt/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'Crie um RAG local nos seus PDFs em 30 minutos',
          'item': 'https://www.promptquorum.com/pt/power-local-llm/local-rag-on-your-pdfs-step-by-step',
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
    heroImage: '/images/local-rag-on-your-pdfs-step-by-step-overview-hero-ar.webp',
    title: 'ابنِ نظام ⁨RAG⁩ محليًا على ملفات ⁨PDF⁩ الخاصة بك في ⁨30⁩ دقيقة (⁨Ollama + AnythingLLM⁩)',
    seoTitle: '⁨RAG⁩ محلي على ملفات ⁨PDF 2026⁩: إعداد خطوة بخطوة',
    intro:
      'دليل خطوة بخطوة لبناء نظام RAG شخصي على حاسوب محمول بذاكرة 16 GB. المكوّنات: Ollama وQwen3 8B وAnythingLLM وnomic-embed-text. خصّص نحو 30 دقيقة من التثبيت حتى المحادثة مع ملفاتك.',
    metaDescription:
      'تحدّث مع ملفات PDF محليًا خلال 30 دقيقة تقريبًا: ثبّت Ollama وAnythingLLM، واختر نموذج التضمين، واضبط التقسيم، وعالج الأعطال الشائعة.',
    twitterDescription:
      'تحدّث مع ملفات PDF على حاسوبك المحمول خلال 30 دقيقة تقريبًا: Ollama وQwen3 8B وAnythingLLM وnomic-embed-text خطوة بخطوة.',
    current_models_mentioned: ['Qwen3 8B', 'nomic-embed-text-v1.5', 'Phi-4 Mini'],
    current_hardware_mentioned: ['حاسوب محمول بذاكرة 16 غيغابايت', 'Apple M1', 'Apple M3', 'Intel Core Ultra 5', 'AMD Ryzen 7 7700'],
    audience: 'المطوّرون والمستخدمون المتقدمون الذين يريدون نظام RAG شخصيًا عاملًا على حاسوبهم المحمول، دون الاعتماد على واجهة برمجة تطبيقات سحابية.',
    readTime: '12 دقيقة للقراءة',
    educationalLevel: 'Beginner',
    primaryTerm: 'RAG محلي على ملفات PDF',
    targetKeywords: [
      'دليل rag محلي pdf',
      'ollama anythingllm rag',
      'محادثة ملفات pdf محليًا',
      'إعداد rag محلي 30 دقيقة',
      'rag خاص على حاسوب محمول',
    ],
    leadAnswerBlock:
      '**ثبّت Ollama، ونزّل Qwen3 8B، وثبّت AnythingLLM واربطه بـ Ollama، وغيّر نموذج التضمين إلى nomic-embed-text، وأضف ملفات PDF إلى مساحة عمل ثم اسأل. على حاسوب محمول بذاكرة 16 GB خصّص نحو 30 دقيقة، وعادةً ما يكون تنزيل النموذج أطول خطوة.**',
    quickAnswerTop: {
      ar: {
        question: 'كيف أبني نظام RAG محليًا لملفات PDF الخاصة بي في 30 دقيقة؟',
        answer:
          'ثبّت Ollama (3 دقائق)، ونزّل Qwen3 8B (نحو 7 دقائق بسرعة 100 Mbps)، وثبّت AnythingLLM (4 دقائق)، واربطه بـ Ollama وغيّر نموذج التضمين إلى nomic-embed-text (3 دقائق)، وأضف ملفات PDF (5 دقائق)، وجرّب الأسئلة (5 دقائق)، واضبط التقسيم (دقيقتان). المجموع نحو 30 دقيقة على حاسوب محمول بذاكرة 16 GB، وهي تقديرات تعتمد على اتصالك وعتادك. مع المزوّدين المحليين تعمل المحادثة دون أي API سحابي.',
        bullets: [
          'الحزمة: Ollama + Qwen3 8B Q4_K_M + AnythingLLM + nomic-embed-text-v1.5',
          'الحد الأدنى لمتطلبات الأجهزة: 16 غيغابايت ذاكرة، و20 غيغابايت قرص حر، ومعالج حديث (أي Apple Silicon، أو Ryzen 5000+، أو Intel الجيل 11+)',
          'تحتاج إلى الإنترنت لتنزيل التطبيقين والنماذج؛ ومع المزوّدين المحليين تُولَّد الإجابات على جهازك',
          'يعمل على macOS 14 فأحدث، وWindows 10 22H2 فأحدث، وLinux',
          'دون كود، ودون Python، ودون إعداد قاعدة بيانات متجهات: يتضمن AnythingLLM قاعدة LanceDB مدمجة',
        ],
        updatedDate: '2026-12-11',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'ما الذي ستبنيه', anchor: '#stack-overview' },
      { label: 'المتطلبات المسبقة', anchor: '#prerequisites' },
      { label: 'الخطوة 1: تثبيت Ollama (3 دقائق)', anchor: '#step-1-install-ollama' },
      { label: 'الخطوة 2: تنزيل Qwen3 8B (7 دقائق)', anchor: '#step-2-pull-model' },
      { label: 'الخطوة 3: تثبيت AnythingLLM (4 دقائق)', anchor: '#step-3-install-anythingllm' },
      { label: 'الخطوة 4: إعداد نموذج التضمين (3 دقائق)', anchor: '#step-4-configure-embedding' },
      { label: 'الخطوة 5: رفع أول ملفات PDF (5 دقائق)', anchor: '#step-5-upload-pdfs' },
      { label: 'الخطوة 6: اختبار الاستعلامات (5 دقائق)', anchor: '#step-6-test-queries' },
      { label: 'الخطوة 7: ضبط حجم المقاطع (دقيقتان)', anchor: '#step-7-tune-chunks' },
      { label: 'استعلامات نموذجية وردود متوقعة', anchor: '#sample-queries' },
      { label: 'حل المشكلات', anchor: '#troubleshooting' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'قراءات ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**الحزمة:** يشغّل Ollama نموذج LLM، ويدير AnythingLLM الواجهة + مخزن المتجهات، ويجيب Qwen3 8B Q4_K_M، ويسترجع nomic-embed-text-v1.5.',
          '**الوقت:** نحو 30 دقيقة إجمالًا (تقدير). أطول خطوة عادةً هي تنزيل النموذج بحجم 5.2 GB: نحو 7 دقائق بسرعة 100 Mbps و14 دقيقة بسرعة 50 Mbps.',
          '**الأجهزة:** 16 غيغابايت ذاكرة هي الحد الأدنى العملي. وبذاكرة 8 غيغابايت يعمل فقط Phi-4 Mini ومجموعات مستندات صغيرة؛ راجع قسم النماذج البديلة.',
          '**الخصوصية:** مع Ollama وقاعدة المتجهات المدمجة ونموذج تضمين محلي، تُعالَج ملفاتك وأسئلتك على جهازك. يرسل AnythingLLM بيانات استخدام مجهولة الهوية افتراضيًا، ويمكنك إيقافها من قسم Privacy في الإعدادات.',
          '**دون كود:** صفر Python، وصفر طرفية عدا أمري Ollama. وAnythingLLM تطبيق سطح مكتب باستيراد المستندات بالسحب والإفلات.',
          '**غيّر نموذج التضمين الافتراضي:** يبدأ AnythingLLM بنموذج all-MiniLM-L6-v2 الصغير المدرَّب أساسًا على الإنجليزية. تنتقل الخطوة 4 إلى nomic-embed-text-v1.5.',
          '**زد تداخل المقاطع:** يقيس AnythingLLM المقاطع بعدد الأحرف، والقيمة الافتراضية الموثّقة 1000 حرف بتداخل 20. لملفات PDF يُعدّ تداخل 200 نقطة بداية معقولة. راجع الخطوة 7.',
        ],
      },
      stackOverview: {
        id: 'stack-overview',
        title: 'ما الذي ستبنيه',
        content:
          '**نظام RAG سطح مكتب مكتفٍ ذاتيًا: نافذة محادثة تسحب إليها ملفات PDF وتطرح أسئلة عنها.** أربع قطع مفتوحة المصدر، كلها مجانية وكلها تعمل على حاسوبك المحمول:',
        items: [
          '**Ollama** — بيئة تشغيل LLM محلية. تدير ملفات النموذج وتعرض واجهة برمجة تطبيقات متوافقة مع OpenAI على localhost:11434. وتوفّر نموذج الإجابة.',
          '**Qwen3 8B (Q4_K_M)** — نموذج محادثة بثمانية مليارات معامل من فريق Qwen في Alibaba، بنسخة مكمّمة حجم تنزيلها 5.2 GB. وهو الذي يكتب الإجابات.',
          '**AnythingLLM Desktop** — الواجهة وقاعدة المتجهات ومسار RAG. يضم LanceDB، ويقرأ ملفات PDF وDOCX وTXT وMarkdown وEPUB، ويمكنه استخدام Ollama مزوّدًا للنموذج. روجع هذا الدليل على توثيق الإصدار v1.21.0.',
          '**nomic-embed-text-v1.5** — نموذج التضمين، حجم تنزيله 274 MB بمتجهات من 768 بُعدًا، ويعمل عبر Ollama.',
        ],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يتكوّن نظام RAG المحلي من أربع قطع — بيئة تشغيل (Ollama)، ونموذج إجابة (Qwen3 8B)، وواجهة مع قاعدة متجهات (AnythingLLM)، ونموذج تضمين (nomic-embed-text-v1.5) — مترابطة على جهاز واحد دون الحاجة إلى API نموذج سحابي.',
          },
          {
            type: 'plain-terms',
            text: 'أضف ملف PDF واطرح سؤالًا لتحصل على إجابة مع المقاطع المصدر. تتقاسم المكوّنات الأربعة العمل: Ollama يشغّل النماذج، وQwen3 8B يكتب الإجابة، وAnythingLLM يدير المقاطع والمتجهات، وnomic-embed-text-v1.5 يحوّل النص إلى متجهات للبحث. يمكن تنزيل الأربعة مجانًا.',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'يتضمن AnythingLLM أيضًا بيئة تشغيل نماذج محلية خاصة به ونموذج تضمين مدمجًا، فيعمل دون Ollama. يستخدم هذا الدليل Ollama للاثنين، وتضبط ذلك في الخطوة 4.',
          },
        ],
      },
      prerequisites: {
        id: 'prerequisites',
        title: 'ما تحتاجه قبل البدء',
        content:
          '**حاسوب بذاكرة 16 GB ومساحة حرة 20 GB واتصال للتنزيل ونحو 30 دقيقة.** يتطلب Ollama نظام macOS 14 فأحدث أو Windows 10 22H2 فأحدث أو Linux. ويتطلب AnythingLLM Desktop 1.21.0 نظام macOS 13.3 فأحدث.',
        items: [
          '**الذاكرة:** 16 غيغابايت هي الحد الأدنى العملي لـ Qwen3 8B Q4 + AnythingLLM + تطبيقات سطح مكتبك المعتادة. وبذاكرة 8 غيغابايت يعمل Phi-4 Mini Q4 بدلًا منه؛ راجع بدائل الخطوة 2.',
          '**القرص:** 20 GB حرة تترك هامشًا كافيًا. حجم Qwen3 8B هو 5.2 GB ونموذج التضمين 274 MB، إضافة إلى التطبيقين وبيانات المتجهات.',
          '**الشبكة:** يستغرق النموذج بحجم 5.2 GB نحو 7 دقائق بسرعة 100 Mbps و14 دقيقة بسرعة 50 Mbps و28 دقيقة بسرعة 25 Mbps.',
          '**الصلاحيات:** يثبَّت Ollama على Windows دون صلاحيات المدير. على macOS قد يطلب الإذن مرة لإضافة الأمر `ollama` إلى PATH، ويستخدم سكربت Linux الأمر sudo.',
          '**مستندات جاهزة:** 5–20 ملف PDF للبدء. والكميات الأكبر تعمل أيضًا، لكن مجموعة صغيرة تتيح اختبار جودة الاسترجاع أسرع.',
        ],
      },
      step1InstallOllama: {
        id: 'step-1-install-ollama',
        title: 'الخطوة 1: تثبيت Ollama (3 دقائق)',
        content:
          '**نزّل مُثبِّت Ollama لنظام تشغيلك من ollama.com/download وشغّله. يضيف المُثبِّت واجهة الأوامر `ollama` إلى مسار PATH ويبدأ خدمة في الخلفية.** لا توجد خيارات إعداد لاختيارها.',
        items: [
          '**macOS:** نزّل ملف `.dmg`، واسحب Ollama إلى التطبيقات، وافتحه مرة لتثبيت مُساعد واجهة الأوامر. تظهر أيقونة اللاما في شريط القوائم عند تشغيل الخدمة.',
          '**Windows:** نزّل ملف `.exe`، وشغّله واقبل القيم الافتراضية. يعمل Ollama كخدمة في الخلفية بعد التثبيت؛ ولا يلزم تشغيل إضافي.',
          '**Linux:** تثبيت بسطر واحد: `curl -fsSL https://ollama.com/install.sh | sh`. يسجّل السكربت وحدة systemd؛ ابدأها بـ `sudo systemctl start ollama`.',
          '**التحقق:** افتح طرفية ونفّذ `ollama --version`. يجب أن ترى سلسلة إصدار. وإذا لم يُعثَر على الأمر، فأعد تشغيل الطرفية كي تحمّل مسار PATH المحدَّث.',
        ],
        codeBlock: 'ollama --version\n# ollama version is 0.40.x',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'warning',
            text: 'إذا عمل `ollama --version` لكن فشلت الخطوات اللاحقة برسالة "رُفض الاتصال على localhost:11434"، فإن خدمة الخلفية لم تبدأ تلقائيًا. macOS: افتح التطبيق من التطبيقات. Linux: `sudo systemctl start ollama`. Windows: افتح أيقونة Ollama في علبة النظام.',
          },
        ],
      },
      step2PullModel: {
        id: 'step-2-pull-model',
        title: 'الخطوة 2: تنزيل Qwen3 8B (7 دقائق)',
        content:
          '**نفّذ `ollama pull qwen3:8b` في الطرفية. ينزّل هذا النموذج المكمّم بحجم 5.2 GB ويسجّله في Ollama.** على اتصال منزلي عادي تكون هذه أطول خطوة.',
        items: [
          '**حجم التنزيل:** 5.2 GB (Q4_K_M). توقّع نحو 7 دقائق بسرعة 100 Mbps و14 دقيقة بسرعة 50 Mbps و28 دقيقة بسرعة 25 Mbps.',
          '**عرض التقدّم:** يطبع Ollama نسبة مئوية والسرعة. ويُستأنف التنزيل إذا انقطع؛ نفّذ الأمر نفسه مجددًا.',
          '**اختبار سريع للنموذج:** بعد اكتمال التنزيل، نفّذ `ollama run qwen3:8b` واسأل "كم يساوي 2+2؟". تأكّد من أنك تحصل على إجابة معقولة. اكتب `/bye` للخروج.',
          '**بديل للذاكرة الأقل:** مع 8 GB نفّذ `ollama pull phi4-mini` (Phi-4 Mini بحجم 2.5 GB) واختر هذا النموذج في الخطوة 4. ستكون الإجابات أضعف مع المستندات الطويلة.',
        ],
        codeBlock:
          '# موصى به لذاكرة 16 غيغابايت\nollama pull qwen3:8b\n\n# بديل لذاكرة 8 غيغابايت\nollama pull phi4-mini\n\n# اختبار سريع (اكتب /bye للخروج)\nollama run qwen3:8b',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'هل لديك نماذج Ollama أخرى بالفعل؟ يعرضها `ollama list` جميعًا. يمكنك إبقاء عدة نماذج مثبّتة والتبديل بينها في إعدادات مساحة عمل AnythingLLM.',
          },
        ],
      },
      step3InstallAnythingLlm: {
        id: 'step-3-install-anythingllm',
        title: 'الخطوة 3: تثبيت AnythingLLM Desktop (4 دقائق)',
        content:
          '**نزّل AnythingLLM Desktop من [anythingllm.com](https://anythingllm.com)، وشغّل المثبّت وافتح التطبيق.** لا تحتاج إلى حساب للاستخدام المحلي.',
        items: [
          '**macOS:** نزّل ملف `.dmg`، واسحب AnythingLLM إلى التطبيقات وافتحه. قد يطلب macOS تأكيد أن التطبيق من مطوّر معروف؛ انقر "فتح" في إعدادات النظام ← الخصوصية إذا طُلب.',
          '**Windows:** نزّل ملف `.exe` وثبّته للمستخدم الحالي فقط؛ إذ ينصح توثيق AnythingLLM بعدم التثبيت لجميع المستخدمين. إذا ظهر تحذير Windows SmartScreen فتأكد من أن الملف من الموقع الرسمي قبل المتابعة.',
          '**Linux:** استخدم [سكربت التثبيت الرسمي](https://docs.anythingllm.com/installation-desktop/linux): `curl -fsSL https://cdn.anythingllm.com/latest/installer.sh -o installer.sh` ثم `chmod +x installer.sh` ثم `./installer.sh`. ينزّل ملف AppImage ويعرض إنشاء قاعدة AppArmor التي يحتاجها Ubuntu.',
          '**التشغيل الأول:** اتبع شاشات الإعداد. يمكنك اختيار Ollama مزوّدًا للنموذج فورًا أو تغييره لاحقًا من الإعدادات (الخطوة 4).',
          '**إنشاء مساحة العمل:** عند الطلب، امنح أول مساحة عمل اسمًا وصفيًا ("مقالات-بحثية"، "عقود"، "ملاحظات-شخصية"). لكل مساحة عمل مجموعتها الخاصة من المستندات ومخزن تضمينات.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'قد يحدّد AnythingLLM مزوّد النماذج المدمج مسبقًا. تأكد من أن المزوّد هو Ollama مع `qwen3:8b` قبل الحكم على الإجابات.',
          },
        ],
      },
      step4ConfigureEmbedding: {
        id: 'step-4-configure-embedding',
        title: 'الخطوة 4: ربط AnythingLLM بـ Ollama وتبديل المُضمِّن (3 دقائق)',
        content:
          '**افتح إعدادات AnythingLLM ← تفضيل LLM. اختر "Ollama" كمزود، واضبط الرابط على `http://127.0.0.1:11434`، واختر `qwen3:8b` من قائمة النماذج. احفظ. ثم انتقل إلى تفضيل التضمين وبدّل من الافتراضي إلى `nomic-embed-text` عبر Ollama.**',
        items: [
          '**لوحة تفضيل LLM:** المزود = Ollama، ونقطة النهاية = `http://127.0.0.1:11434`، والنموذج = `qwen3:8b`. انقر "حفظ التغييرات". وتؤكّد علامة خضراء الاتصال.',
          '**لوحة Embedding Preference:** الافتراضي هو نموذج التضمين المدمج في AnythingLLM (all-MiniLM-L6-v2). نفّذ أولًا `ollama pull nomic-embed-text` في الطرفية (274 MB)، ثم اجعل المزوّد Ollama واختر `nomic-embed-text:latest` واحفظ.',
          '**إشعار إعادة التضمين:** إذا كنت قد أضفت مستندات بالمُضمِّن السابق، فسيطلب AnythingLLM إعادة معالجتها. وفي التثبيت الجديد لا توجد مستندات، فلا يظهر الإشعار.',
          '**قاعدة بيانات المتجهات:** اتركها على القيمة الافتراضية (LanceDB). إنها محلية، ومدعومة بالملفات، ولا تحتاج إعدادًا. بدّلها فقط إذا احتجت تحديدًا إلى PGVector أو Qdrant.',
        ],
        codeBlock:
          '# نفّذ هذا في طرفيتك قبل فتح لوحة تفضيل التضمين\nollama pull nomic-embed-text',
        codeLanguage: 'bash',
        callouts: [
          {
            type: 'tip',
            text: 'لماذا nomic-embed-text-v1.5؟ رخصته مفتوحة (Apache 2.0)، ويعمل عبر Ollama، ويقبل مدخلات أطول من النموذج الافتراضي الصغير. للبدائل راجع [مقارنة نماذج التضمين](/ar/power-local-llm/best-embedding-models-local-rag).',
          },
        ],
      },
      step5UploadPdfs: {
        id: 'step-5-upload-pdfs',
        title: 'الخطوة 5: رفع أول ملفات PDF (5 دقائق)',
        content:
          '**افتح مدير المستندات في مساحة العمل، وارفع من 5 إلى 20 ملف PDF، وانقلها إلى المساحة ثم انقر "Save and Embed".** يستخرج AnythingLLM النص ويقسّمه إلى مقاطع وينشئ التضمينات عبر Ollama ويخزّن المتجهات في LanceDB. أما الملفات التي تسحبها مباشرة إلى نافذة المحادثة فتُرفق بنصها الكامل دون تضمين.',
        items: [
          '**الصيغ المدعومة:** PDF وDOCX وTXT وMD وEPUB وروابط الويب. إذا خلا ملف PDF من أي نص، يجرّب AnythingLLM التعرّف الضوئي المدمج (OCR)؛ وللمسح الرديء نفّذ OCR بنفسك أولًا (راجع استكشاف الأعطال).',
          '**المدة:** يعتمد التحليل والتضمين على العتاد وعدد الصفحات وتشغيل OCR. ابدأ بملفات قليلة وتحقق من النتائج قبل إضافة مجلد كبير.',
          '**الذاكرة أثناء التضمين:** يحمّل Ollama نموذج التضمين (~280 ميغابايت) عند أول طلب ويحفظه مؤقتًا. وتعيد التضمينات اللاحقة استخدام الذاكرة المؤقتة.',
          '**"النقل إلى مساحة العمل":** بعد الرفع، يضع AnythingLLM المستندات في تجمّع "قيد الانتظار". يجب أن تنقر صراحةً "النقل إلى مساحة العمل" ← "حفظ ومعالجة" كي تصبح قابلة للاستعلام. وهذا التدفق ذو الخطوتين مقصود: يتيح المعاينة قبل تحمّل تكلفة التضمين.',
        ],
        callouts: [
          {
            type: 'warning',
            text: 'قد تحتوي ملفات PDF الممسوحة ضوئيًا على طبقة نص معطوبة: تبدو سليمة على الشاشة لكن النص المستخرج بلا معنى فيفشل البحث. يعرض الأمر `pdftotext file.pdf -` (من poppler-utils) ما تحتويه الطبقة فعلًا.',
          },
        ],
      },
      step6TestQueries: {
        id: 'step-6-test-queries',
        title: 'الخطوة 6: اختبار الاستعلامات (5 دقائق)',
        content:
          '**اكتب سؤالًا في محادثة مساحة العمل. يحوّل AnythingLLM السؤال إلى متجه، ويسترجع أقرب المقاطع من LanceDB، ويضيفها إلى الموجّه، ويرسله إلى Ollama ثم يعرض الإجابة.** وتعتمد المدة على العتاد والنموذج.',
        items: [
          '**ابدأ باستعلام استرجاع حقائق:** "ماذا يعني [مصطلح محدد من أحد ملفات PDF لديك]؟" يختبر هذا تأسيس الاسترجاع. يجب أن تستشهد الإجابة بملف PDF وتعيد الصياغة بدقة.',
          '**ثم استعلام تركيب:** "لخّص الحجة الرئيسية لـ [المؤلف/عنوان المستند]." يختبر هذا مدى جودة دمج النموذج لعدة مقاطع.',
          '**ثم استعلام مقارنة** (فقط إذا احتوت ملفات PDF لديك على محتوى قابل للمقارنة): "قارن كيف يعالج [المستند أ] و[المستند ب] [الموضوع]." يختبر هذا الاسترجاع بين المستندات.',
          '**افحص الاستشهادات:** يعرض AnythingLLM مقاطع المصدر أسفل كل إجابة. انقر عليها للتحقق من أن النموذج يستند إلى المقاطع الصحيحة. وإذا كانت الاستشهادات غير ذات صلة، فالاسترجاع معطّل؛ راجع الخطوة 7.',
        ],
      },
      step7TuneChunks: {
        id: 'step-7-tune-chunks',
        title: 'الخطوة 7: ضبط حجم المقاطع (دقيقتان)',
        content:
          '**افتح Settings → AI Providers → Text Splitter & Chunking. اترك Text Chunk Size عند 1000، وارفع Text Chunk Overlap من 20 إلى 200 واحفظ. ثم أزل المستندات من مساحة العمل وأعد تضمينها.** القيمتان بعدد الأحرف لا بعدد الرموز (tokens).',
        items: [
          '**لماذا تداخل أكبر:** الجملة المقطوعة عند حدّ المقطع يصبح ظهورها كاملة في أحد المقطعين أرجح. 1000 حرف إنجليزي تعادل نحو 250 رمزًا.',
          '**إعادة التضمين:** تسري إعدادات التقسيم الجديدة على المستندات المضمَّنة بعد التغيير فقط. تحتفظ القديمة بمقاطعها حتى تزيلها وتعيد تضمينها.',
          '**Max Context Snippets:** في إعدادات مساحة العمل ضمن Vector Database، والافتراضي 4. جرّب 6–8 إذا غابت التفاصيل، أو 2–3 إذا شتّتت المقاطع غير ذات الصلة النموذج.',
          '**قالب المطالبة:** يعرض AnythingLLM مطالبة النظام في مساحة العمل ← إعدادات المحادثة ← المطالبة. الافتراضي مناسب؛ اضبطه فقط إذا كان لديك خلل محدد لحلّه.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'اطرح الأسئلة الخمسة نفسها قبل التغيير وبعده، وغيّر إعدادًا واحدًا في كل مرة. يشرح [توثيق تقسيم النص في AnythingLLM](https://docs.anythingllm.com/setup/embedder-configuration/text-splitting) القيمتين.',
          },
        ],
      },
      sampleQueries: {
        id: 'sample-queries',
        title: 'كيف يجب أن تبدو الإجابات فعلًا؟',
        content:
          '**نظام RAG محلي مضبوط بشكل صحيح يجيب استعلامات استرجاع الحقائق باستشهادات حرفية من المصدر، ويركّب عند الطلب، ويستشهد بالمقاطع التي استخدمها.** ثلاثة استعلامات نموذجية في مساحة عمل مقالات بحثية، مع ما يعيده نظام سليم:',
        rows: [
          {
            'نوع الاستعلام': 'استرجاع حقائق',
            'مثال': 'ما حجم العينة الذي استخدمه Smith et al. 2024؟',
            'نمط الإجابة السليمة': 'اقتباس مباشر من قسم المنهجية + إشارة إلى المقطع',
            'نمط الفشل': 'إجابة عامة ("يستخدم الباحثون عادةً 100–500 مشارك") دون استشهاد',
          },
          {
            'نوع الاستعلام': 'تركيب',
            'مثال': 'لخّص المساهمة الرئيسية لهذا المقال.',
            'نمط الإجابة السليمة': '3–5 جمل مستخرجة من مقاطع الملخص والخاتمة',
            'نمط الفشل': 'يكرّر العنوان أو يقتبس جملة واحدة من الملخص',
          },
          {
            'نوع الاستعلام': 'بين المستندات',
            'مثال': 'فيمَ يختلف Smith وJones حول تداخل المقاطع؟',
            'نمط الإجابة السليمة': 'استشهادات من كلا المقالين بإسناد صريح',
            'نمط الفشل': 'يستشهد بمقال واحد فقط أو يختلق تباينًا غير موجود في المقاطع',
          },
        ],
        columns: ['نوع الاستعلام', 'مثال', 'نمط الإجابة السليمة', 'نمط الفشل'],
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'إجابة RAG محلية سليمة تستشهد بمقطع المصدر حرفيًا لاسترجاع الحقائق، وتركّب بين المقاطع لأسئلة التلخيص، وتستشهد بمعرّفات المقاطع المحددة التي استخدمتها؛ والإجابات العامة دون استشهادات تشير إلى مشكلة استرجاع، لا مشكلة نموذج.',
          },
          {
            type: 'plain-terms',
            text: 'إذا قالت الإجابة "يستخدم الباحثون عادةً 100–500 مشارك" بدل "استخدم Smith et al. 287 مشاركًا (المنهجية، ص 4)"، فالاسترجاع معطّل والنموذج يرتجل من بيانات تدريبه. أصلِح الاسترجاع أولًا (حجم المقطع، والمُضمِّن، وعتبة التشابه) قبل تبديل نموذج الإجابة.',
          },
        ],
        callouts: [
          {
            type: 'tip',
            text: 'استخدم أنماط الاستعلام الثلاثة هذه كمجموعة اختبارك بعد كل تغيير في إعداد الاسترجاع. إذا فشل استرجاع الحقائق ونجح التركيب، فمقاطعك كبيرة جدًا. وإذا فشل التركيب ونجح استرجاع الحقائق، فقيمة top-k لديك منخفضة جدًا. ونمط ما يفشل يخبرك بأي معامل تضبطه.',
          },
        ],
        image: '/images/local-rag-on-your-pdfs-step-by-step-query-types-en.svg',
        imageCaption: '3 أنواع استعلام RAG: استرجاع حقائق (اقتباس مباشر + إشارة = سليم؛ إجابة عامة = استرجاع معطّل)، تركيب (3–5 جمل من الملخص + الخاتمة = سليم)، بين المستندات (استشهادات من كلا المقالين = سليم؛ يستشهد بواحد فقط أو يختلق = معطّل). الأخضر = سليم، الأحمر = أصلِح الاسترجاع أولًا.',
      },
      troubleshooting: {
        id: 'troubleshooting',
        itemHeadings: true,
        title: 'عندما يفشل شيء ما: ستة أوضاع فشل شائعة وحلولها',
        content:
          '**تندرج معظم حالات الفشل في إحدى هذه الفئات الست. حدّد العَرَض في الصف المقابل وطبّق الحل.**',
        rows: [
          {
            'العَرَض': 'يعرض AnythingLLM "تعذّر الاتصال بـ Ollama"',
            'السبب المحتمل': 'خدمة Ollama غير عاملة أو نقطة النهاية خاطئة',
            'الحل': 'نفّذ `ollama serve` (أو أعد تشغيل التطبيق/الخدمة). تأكّد من أن نقطة النهاية هي `http://127.0.0.1:11434`، لا `localhost:11434` (على Windows يفشل الاسم المستعار أحيانًا).',
          },
          {
            'العَرَض': 'يتوقف تنزيل النموذج عند 0% أو 99%',
            'السبب المحتمل': 'مشكلة في حافة شبكة التوصيل أو امتلاء القرص',
            'الحل': 'ألغِ بـ Ctrl+C، ونفّذ `df -h` للتأكد من مساحة القرص، وأعد تنفيذ `ollama pull` نفسه؛ يستأنف Ollama من آخر بايت.',
          },
          {
            'العَرَض': 'تبدو خطوة التضمين معلّقة',
            'السبب المحتمل': 'يحمّل Ollama نموذج التضمين لأول مرة',
            'الحل': 'انتظر دقيقة: يحتاج الطلب الأول إلى تحميل النموذج في الذاكرة. إن لم يحدث شيء فتأكد من أن Ollama يعمل.',
          },
          {
            'العَرَض': 'يعيد الاسترجاع مقاطع غير متصلة بالاستعلام',
            'السبب المحتمل': 'تطابق ضعيف: نموذج التضمين الافتراضي وتداخل قليل',
            'الحل': 'طبّق الخطوة 4 (nomic-embed-text) والخطوة 7 (تداخل 200)، ثم أزل المستندات وأعد تضمينها.',
          },
          {
            'العَرَض': 'الإجابات قصيرة أو عامة أو ترفض العمل مع المصدر',
            'السبب المحتمل': 'نموذج آخر ما زال محددًا، أو السياق المسترجع قليل جدًا',
            'الحل': 'تأكّد من أن تفضيل LLM يعرض `qwen3:8b`. ارفع top-K من 4 إلى 6.',
          },
          {
            'العَرَض': 'ملفات PDF المصوَّرة الممسوحة تُرفَع لكنها تنتج مقاطع فارغة',
            'السبب المحتمل': 'الملف ممسوح ضوئيًا وفشل OCR المدمج أو أنتج نصًا رديئًا',
            'الحل': 'نفّذ OCR بنفسك باستخدام [OCRmyPDF](https://ocrmypdf.readthedocs.io): `ocrmypdf input.pdf output.pdf`، ثم ارفع الملف الجديد.',
          },
        ],
        columns: ['العَرَض', 'السبب المحتمل', 'الحل'],
      },
      regionalContext: {
        id: 'regional-context',
        title: 'السياق الإقليمي: خصوصية البيانات في الخليج والشرق الأوسط',
        content:
          'قد يسهّل نظام RAG المحلي حماية البيانات لأن المستندات لا تُرسل إلى مزوّد ذكاء اصطناعي سحابي، لكنه لا يضمن الامتثال بمفرده. هذا ليس استشارة قانونية.',
        items: [
          '**أنظمة حماية البيانات:** حتى مع المعالجة المحلية تبقى مسؤولًا عن البيانات الشخصية، مثلًا بموجب نظام حماية البيانات الشخصية في السعودية أو القوانين المماثلة في دول المنطقة.',
          '**القطاعات المنظَّمة:** في المالية والصحة والقانون والقطاع العام، راجع التزاماتك وإعداداتك، ومنها بيانات الاستخدام المرسلة، قبل تحميل مستندات حقيقية.',
          '**كيف تبدأ:** جرّب على جهاز واحد بمستندات لا تحتوي بيانات حساسة. البرنامج مجاني، لكن العتاد والنسخ الاحتياطي والصيانة تكلّف وقتًا ومالًا.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ماذا أفعل إذا لم يُثبَّت Ollama؟',
            a: 'تحقق أولًا من المتطلبات: يحتاج Ollama إلى macOS 14 فأحدث أو Windows 10 22H2 فأحدث. نزّل من [ollama.com/download](https://ollama.com/download) فقط. على Linux يحتاج السكربت إلى sudo، وإن لم يتوفر فاتبع [تعليمات التثبيت اليدوي](https://docs.ollama.com/linux).',
          },
          {
            q: 'لماذا خطوة التضمين بطيئة؟',
            a: 'التضمين الأول في الجلسة بطيء لأن Ollama يحتاج إلى تحميل نموذج التضمين في الذاكرة، ثم يصبح أسرع. إذا استمر البطء فأغلق تطبيقات أخرى لتحرير الذاكرة، وتحقق من أن OCR لا يعمل على ملفات ممسوحة.',
          },
          {
            q: 'كم ملف PDF يمكنني رفعه دفعة واحدة؟',
            a: 'يمكنك تحديد ملفات كثيرة دفعة واحدة. يعتمد العدد العملي على الذاكرة والقرص ووقت التحليل، لذا أضفها على دفعات. للمجموعات الكبيرة راجع دليل [المحادثة مع 1000 ملف PDF محليًا](/ar/power-local-llm/chat-with-1000-pdfs-locally).',
          },
          {
            q: 'هل يمكنني استخدام هذا مع ملفات PDF المحمية بكلمة مرور؟',
            a: 'أزل كلمة المرور أولًا، مثلًا بالأمر `qpdf --password=YOURPASSWORD --decrypt input.pdf output.pdf` (أداة qpdf مجانية)، ثم ارفع الملف الجديد. يخزّن AnythingLLM النص المستخرج على قرصك، لذا احذف النسخة غير المحمية واحمِ مجلد التخزين إذا كان المحتوى حساسًا.',
          },
          {
            q: 'ماذا أفعل إذا أعاد الاسترجاع مقاطع خاطئة؟',
            a: 'بالترتيب: انتقل إلى nomic-embed-text (الخطوة 4)، وارفع التداخل إلى 200 وأعد التضمين (الخطوة 7)، ثم ارفع Max Context Snippets من 4 إلى 6. إن بقيت المشكلة فنظّف المستندات، مثلًا بحذف الترويسات المتكررة أو تقسيم الملفات الطويلة إلى فصول.',
          },
          {
            q: 'هل ينبغي أن أستخدم نموذجًا غير Qwen3 8B؟',
            a: 'Qwen3 8B نقطة بداية معقولة مع ذاكرة 16 GB. مع 8 GB استخدم Phi-4 Mini (2.5 GB). ومع 24 GB فأكثر يمكنك تجربة نموذج أكبر مثل `qwen3:14b`. للمستندات العربية جرّب أيضًا نموذج تضمين متعدد اللغات، لأن نموذج التضمين هو الذي يحدد المقاطع التي يُعثر عليها.',
          },
          {
            q: 'كيف أحدّث النموذج لاحقًا؟',
            a: 'نفّذ `ollama pull qwen3:8b` مجددًا للحصول على أحدث إصدار وأعد تشغيل AnythingLLM كي يكتشف إصدار النموذج من جديد. وللتبديل إلى نموذج مختلف تمامًا، نفّذ `ollama pull <النموذج-الجديد>` ثم غيّر قائمة تفضيل LLM في إعدادات AnythingLLM. ولا حاجة لإعادة معالجة التضمينات لأنها تعتمد على المُضمِّن فقط، لا على نموذج الإجابة.',
          },
          {
            q: 'هل يمكنني نقله إلى جهاز آخر؟',
            a: 'نعم. توجد نماذج Ollama في `~/.ollama/models` على macOS، و`%USERPROFILE%\\.ollama\\models` على Windows، وعادةً `/usr/share/ollama/.ollama/models` على Linux مع خدمة النظام. وبيانات AnythingLLM Desktop في `~/Library/Application Support/anythingllm-desktop/storage` (macOS) أو `%APPDATA%\\anythingllm-desktop\\storage` (Windows) أو `~/.config/anythingllm-desktop/storage` (Linux). أغلق التطبيقين وانسخ المجلدات وثبّت الإصدارات نفسها على الجهاز الجديد.',
          },
          {
            q: 'هل يعمل إذا كانت ملفات PDF لديّ صورًا ممسوحة ضوئيًا؟',
            a: 'غالبًا نعم. يجرّب AnythingLLM التعرّف الضوئي المدمج عندما يخلو ملف PDF من النص. إذا كانت النتيجة رديئة أو طبقة النص معطوبة فعالج الملف أولًا بالأمر `ocrmypdf --force-ocr input.pdf output.pdf` ([OCRmyPDF](https://ocrmypdf.readthedocs.io) مفتوح المصدر ويعتمد على Tesseract؛ وللعربية استخدم `-l ara+eng`).',
          },
          {
            q: 'كيف أنسخ قاعدة بيانات مستنداتي احتياطيًا؟',
            a: 'أغلق AnythingLLM وانسخ مجلد التخزين إلى قرص احتياطي: `~/Library/Application Support/anythingllm-desktop/storage` على macOS، و`%APPDATA%\\anythingllm-desktop\\storage` على Windows، و`~/.config/anythingllm-desktop/storage` على Linux. يحتوي على المستندات المعالجة وقاعدة المتجهات وقاعدة بيانات التطبيق مع محادثاتك. ومنذ الإصدار 1.21.0 يمكنك أيضًا نقل المجلد من Settings → Admin → General Settings.',
          },
          {
            q: 'لماذا لا يعمل RAG المحلي أو يتجاهل ملف PDF؟',
            a: 'تحقق من أربعة أمور. 1) أن الملف مضمَّن في مساحة العمل وليس مرفقًا بمحادثة فقط. 2) أن النص المستخرج مقروء، فالملفات الممسوحة قد تنتج نصًا بلا معنى. 3) أن حدّ تشابه المستندات في إعدادات المساحة ليس صارمًا جدًا (جرّب قيمة أقل). 4) أن نموذج التضمين يناسب لغتك، فالافتراضي مدرَّب أساسًا على الإنجليزية. بعد تغيير النموذج أو إعدادات التقسيم أعد التضمين.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[AnythingLLM مقابل PrivateGPT مقابل Open WebUI: أفضل RAG محلي](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — للقرّاء الذين يريدون تقييم البدائل قبل الالتزام بـ AnythingLLM.',
          '[أفضل نماذج التضمين لـ RAG المحلي في 2026](/ar/power-local-llm/best-embedding-models-local-rag) — للقرّاء الذين يريدون استرجاعًا أفضل من nomic-embed-text.',
          '[أفضل تطبيقات الذكاء الاصطناعي المحلي مع ⁨RAG⁩ مدمج: 3 اختيارات للدردشة مع ملفاتك (بلا Python)](/ar/power-local-llm/local-ai-app-with-built-in-rag) — للقرّاء الباحثين عن شيء أبسط من AnythingLLM.',
          '[شرح RAG: كيف تؤسّس إجابات الذكاء الاصطناعي على بيانات حقيقية (2026)](/ar/prompt-engineering/rag-explained) — مرجع مفاهيمي حول ما هو RAG ولماذا يهم كل مكوّن.',
          '[دليل الأجهزة لنماذج LLM المحلية](/ar/local-llms/local-llm-hardware-guide) — مرجع تحديد حجم الأجهزة إذا كنت تختار الحاسوب المحمول، لا البرمجيات فقط.',
          '[مركز Power Local LLM](/ar/power-local-llm) — المكتبة الكاملة لأدلة المجموعة.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      'url': 'https://www.promptquorum.com/ar/power-local-llm/local-rag-on-your-pdfs-step-by-step',
      'headline': 'ابنِ نظام RAG محليًا على ملفات PDF الخاصة بك في 30 دقيقة (Ollama + AnythingLLM)',
      'description':
        'تحدّث مع ملفات PDF محليًا خلال 30 دقيقة تقريبًا: ثبّت Ollama وAnythingLLM، واختر نموذج التضمين، واضبط التقسيم، وعالج الأعطال الشائعة.',
      'datePublished': '2026-05-07',
      'dateModified': '2026-12-11',
      'author': {
        '@type': 'Person',
        'name': 'Hans Kuepper',
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'PromptQuorum',
        'url': 'https://www.promptquorum.com',
      },
      'proficiencyLevel': 'Beginner',
      'about': [
        { '@type': 'Thing', 'name': 'Ollama' },
        { '@type': 'Thing', 'name': 'AnythingLLM' },
        { '@type': 'Thing', 'name': 'Qwen3 8B' },
        { '@type': 'Thing', 'name': 'nomic-embed-text' },
        { '@type': 'Thing', 'name': 'Retrieval-augmented generation' },
        { '@type': 'Thing', 'name': 'RAG local' },
      ],
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'الرئيسية',
          'item': 'https://www.promptquorum.com/ar',
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Power Local LLM',
          'item': 'https://www.promptquorum.com/ar/power-local-llm',
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': 'ابنِ نظام RAG محليًا على ملفات PDF الخاصة بك في 30 دقيقة',
          'item': 'https://www.promptquorum.com/ar/power-local-llm/local-rag-on-your-pdfs-step-by-step',
        },
      ],
    },
  },
}
