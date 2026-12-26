// Power Local LLM — Best Local AI Apps With Built-In RAG (chat with your files, no vector database or Python)
// Slug: local-ai-app-with-built-in-rag
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).
// Desk comparison from official docs and source code; no hands-on test claims.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { buildOgImageObject } from '@/lib/imageObjectSchema';
import { authorPerson } from '@/lib/author'

const OG_SLUG = 'local-ai-app-with-built-in-rag';

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    originalSource: 'none',
    nugget: 'none-found',
    theme: 'Easiest Desktop Apps',
    title: 'Best Local AI Apps With Built-In RAG: 3 Picks to Chat With Your Files',
    seoTitle: 'Best Built-In RAG Apps: Chat With PDFs Locally, No Python',
    metaDescription: 'Best local AI apps with built-in RAG: AnythingLLM, LM Studio and Jan compared on file types, OCR, privacy and licenses. Chat with your PDFs, no Python.',
    twitterDescription: 'AnythingLLM, LM Studio and Jan can all chat with your documents on your own computer. File types, OCR, telemetry and licenses compared.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    audience: 'Beginners and knowledge workers who want to chat with PDFs, contracts and notes locally without setting up a vector database, embedding pipeline or Python environment.',
    readTime: '8 min read',
    educationalLevel: 'Beginner',
    primaryTerm: 'local AI app with built-in RAG',
    targetKeywords: [
      'local ai chat with pdf',
      'built-in rag app',
      'lm studio rag',
      'jan ai rag',
      'anythingllm built-in rag',
      'chat with pdf offline',
    ],
    leadAnswerBlock: '**AnythingLLM, LM Studio and Jan are local AI apps with built-in RAG: with a local model, you can chat with your PDFs on your own computer, no vector database or Python to set up. AnythingLLM reads the most file types, including scanned PDFs.**',
    quickAnswerTop: {
      en: {
        question: 'Which local AI app has built-in RAG for chatting with PDFs?',
        answer: 'Pick AnythingLLM for the widest file support, scanned PDFs and reusable workspaces. Pick LM Studio for a quick question about a PDF, Word or text file. Pick Jan if you want an open-source app where you can adjust chunk size and the number of retrieved passages. All three process documents locally when you use a local model.',
        bullets: [
          'AnythingLLM: MIT license, built-in OCR, workspaces that keep documents across chats',
          'LM Studio: proprietary, attach PDF, DOCX or TXT directly to a chat',
          'Jan: Apache 2.0, attachments built in, adjustable retrieval settings',
          'Test every app with questions about your own documents and verify the cited passage',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Key Takeaways',
        anchor: '#key-takeaways',
      },
      {
        label: 'Comparison Table',
        anchor: '#comparison-table',
      },
      {
        label: 'Which One Should You Pick?',
        anchor: '#which-one',
      },
      {
        label: 'How This Comparison Was Made',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan',
        anchor: '#jan',
      },
      {
        label: 'Questions to Test With',
        anchor: '#test-questions',
      },
      {
        label: 'Checking Citations',
        anchor: '#citations',
      },
      {
        label: 'Large Documents',
        anchor: '#large-files',
      },
      {
        label: 'When to Outgrow Built-In RAG',
        anchor: '#outgrow',
      },
      {
        label: 'FAQ',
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
        items: [
          '**AnythingLLM** reads PDF, Office files, EPUB, text, web pages, audio and images, and runs OCR on PDFs that contain no text.',
          '**LM Studio** needs very little setup: attach a PDF, DOCX or TXT file to a chat. Short documents go to the model in full, long ones are searched with RAG.',
          '**Jan** has document attachments built in, reads PDF, Office files, CSV and HTML, and lets you change chunk size, overlap and Top-K.',
          '**Privacy differs:** LM Studio states it has no telemetry, Jan asks before collecting analytics, AnythingLLM collects anonymous usage events that you can switch off.',
          '**Local does not mean compliant:** processing files on your own computer helps, but it does not by itself satisfy GDPR, HIPAA or professional secrecy rules.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'How Do AnythingLLM, LM Studio and Jan Compare in 2026?',
        content: 'The table summarizes what each project documents or ships in its source code. It is not a speed or accuracy benchmark.',
        columns: [
          'App',
          'File types',
          'Scanned PDFs',
          'License',
          'Usage data',
        ],
        rows: [
          {
            App: '[AnythingLLM](https://anythingllm.com)',
            'File types': 'PDF, DOCX, PPTX, XLSX, EPUB, TXT, MD, more',
            'Scanned PDFs': 'Built-in OCR',
            License: 'MIT',
            'Usage data': 'Anonymous, opt-out',
          },
          {
            App: '[LM Studio](https://lmstudio.ai)',
            'File types': 'PDF, DOCX, TXT',
            'Scanned PDFs': 'No OCR documented',
            License: 'Proprietary',
            'Usage data': 'No telemetry (vendor)',
          },
          {
            App: '[Jan](https://jan.ai)',
            'File types': 'PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, MD',
            'Scanned PDFs': 'No OCR (not supported yet, per Jan\'s parser)',
            License: 'Apache 2.0',
            'Usage data': 'Analytics opt-in',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Latest upstream releases: AnythingLLM 1.21.0 on December 11, 2026; LM Studio 0.4.32 on December 19, 2026; Jan 0.8.8 on October 28, 2026.',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Which One Should You Pick?',
        content: [
          '**Choose by file type first, then by how often you reuse the same documents.**',
          '**More picks for one device:** each platform has its own list: [Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and [Best Local Chat With Documents Apps for Android](/power-local-llm/best-local-chat-with-documents-apps-for-android).',
        ],
        columns: [
          'Your situation',
          'Pick',
        ],
        rows: [
          {
            'Your situation': 'One PDF and a quick question',
            Pick: 'LM Studio',
          },
          {
            'Your situation': 'A folder of documents you query again and again',
            Pick: 'AnythingLLM',
          },
          {
            'Your situation': 'Scanned PDFs or photos of pages',
            Pick: 'AnythingLLM',
          },
          {
            'Your situation': 'EPUB books, web pages or audio recordings',
            Pick: 'AnythingLLM',
          },
          {
            'Your situation': 'Spreadsheets in an app with opt-in analytics',
            Pick: 'Jan',
          },
          {
            'Your situation': 'You want to tune chunk size and Top-K inside a chat app',
            Pick: 'Jan',
          },
          {
            'Your situation': 'Your rules require open-source software',
            Pick: 'Jan or AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: 'How This Comparison Was Made',
        content: '**This is a desk comparison, not a hands-on test.** We read the official documentation, privacy pages and public source code of the three projects. We did not measure speed, memory use or answer accuracy, so this page gives no scores for them.',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM: The Widest File Support',
        content: '**AnythingLLM organizes documents into workspaces, so the same files stay available across conversations.** You can either attach a file to one thread (full text) or embed it into the workspace (RAG).',
        items: [
          '**Install:** desktop app for macOS, Windows and Linux from [anythingllm.com](https://anythingllm.com).',
          '**File types:** PDF, DOCX, PPTX, XLSX, ODT, ODP, EPUB, TXT, MD, HTML, CSV, JSON, MBOX, images, and audio or video files that are transcribed to text.',
          '**Scanned PDFs:** if a PDF has no text, AnythingLLM runs OCR on it. The OCR language defaults to English.',
          '**Embedding model:** the built-in default is all-MiniLM-L6-v2, which its model list labels as English. You can switch to other built-in models, including a multilingual one, or to Ollama, LM Studio, LocalAI or cloud providers. Switching means embedding your documents again.',
          '**Retrieval:** by default 4 text snippets are passed to the model, with chunks of 1,000 characters.',
          '**Usage data:** anonymous telemetry is on by default. Turn it off under Privacy in the app settings.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Create one workspace per project. An embedded document is available to every thread in that workspace, and in multi-user Docker setups to every user with access to it.',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio: Attach a File and Ask',
        content: '**In LM Studio you attach a document to a chat and ask.** According to the [LM Studio documentation](https://lmstudio.ai/docs/app/basics/rag), a file that fits into the model context is added in full; a very long one is searched with RAG.',
        items: [
          '**Install:** desktop app for macOS, Windows and Linux from [lmstudio.ai](https://lmstudio.ai).',
          '**File types:** the documentation lists .pdf, .docx and .txt. Convert spreadsheets or e-books first.',
          '**Scope:** attachments belong to the chat session where you added them.',
          '**Asking well:** the documentation advises putting as much context as possible into your question, which helps retrieval find the right passage.',
          '**Privacy:** the [privacy policy](https://lmstudio.ai/app-privacy) says the app has no telemetry and that local chats and documents are not transmitted. Update checks and model searches do contact the company servers.',
          '**Cloud option:** LM Studio also offers paid cloud services. If you use them, your prompts and attached files are sent for processing.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The company also released LM Studio Bionic, a separate agent app. This section is about the LM Studio desktop app.',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan: Open Source With Adjustable Retrieval',
        content: '**Jan includes document attachments in the app; you do not need to install a separate extension.** Short files are added to the chat in full, longer ones are split into chunks and embedded locally.',
        items: [
          '**Install:** desktop app for macOS, Windows and Linux from [jan.ai](https://jan.ai).',
          '**File types:** the document parser handles PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, Markdown and other text files.',
          '**File size:** the default limit is 100 MB per document and can be raised to 200 MB.',
          '**Retrieval settings:** defaults are chunks of 512 characters, 64 characters overlap and Top-K 3. All three can be changed.',
          '**Embedding model:** if none is set, Jan falls back to all-MiniLM-L6-v2 and downloads it if it is missing.',
          '**Usage data:** according to Jan’s [privacy page](https://docs.jan.ai/desktop/privacy), nothing is collected until you agree.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'If Jan misses facts in a long document, raise Top-K or the chunk size and ask again. More retrieved text needs a larger context window.',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: 'Which Questions Show Whether Document Chat Works?',
        content: '**Run the same five questions in each app on a document you know well.** The answers tell you more than any general ranking.',
        columns: [
          'Check',
          'Ask',
          'A good answer',
        ],
        rows: [
          {
            Check: 'Single fact',
            Ask: 'What is the notice period in this contract?',
            'A good answer': 'Gives the number and the clause',
          },
          {
            Check: 'Exact wording',
            Ask: 'Quote the sentence about termination.',
            'A good answer': 'Matches the file word for word',
          },
          {
            Check: 'Two places',
            Ask: 'Which sections mention both A and B?',
            'A good answer': 'Names every section',
          },
          {
            Check: 'Contradiction',
            Ask: 'Does the document contradict itself on price?',
            'A good answer': 'Shows both passages',
          },
          {
            Check: 'Missing fact',
            Ask: 'Ask for something the file does not contain.',
            'A good answer': 'Says it is not in the document',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: 'How Do You Check the Citations?',
        content: '**Treat a citation as a pointer to check, not as proof.** Retrieval can pick the wrong passage, and a local model can misread the right one.',
        items: [
          '**Open the passage:** AnythingLLM shows source citations with its answers. Open them and read the text.',
          '**Search the original:** if an app names only a file, search that file for the quoted words.',
          '**Watch for full-text mode:** when a short file is added in full, there may be no separate retrieved passage to inspect.',
          '**High-stakes use:** have a person verify every legal, medical or financial statement against the source.',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: 'What Happens With Large Documents?',
        content: '**All three switch to or offer retrieval when a document is too large for the model context.** None of the sources we read states a reliable maximum number of documents, so treat any such number with caution.',
        items: [
          '**AnythingLLM:** if an attachment would exceed the context window, the app offers to embed it instead.',
          '**LM Studio:** very long documents are handled with RAG automatically.',
          '**Jan:** in Auto mode, a file is inlined only if it stays below 75% of the model context; otherwise it is embedded.',
          '**Summaries are harder:** retrieval returns a few passages, so "summarize the whole book" can miss most of it. Summarize chapter by chapter.',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: 'When Should You Outgrow Built-In RAG?',
        content: '**Move to a server setup when several people need the same documents or you need control the desktop apps do not give.**',
        items: [
          '**Team access:** AnythingLLM multi-user support and permissions are available in the Docker version.',
          '**Custom chunking:** for semantic or hierarchical chunking, build a pipeline with LlamaIndex or LangChain.',
          '**One search across many sources:** use a shared vector database such as Qdrant or PostgreSQL with pgvector.',
          '**An API for your own software:** run a server product such as AnythingLLM in Docker or Open WebUI.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which desktop tool can index PDFs and spreadsheets for local AI?',
            a: 'AnythingLLM reads PDF and XLSX files, and Jan reads PDF, XLSX and CSV. LM Studio’s documentation lists only PDF, DOCX and TXT for chat attachments. Check results on large tables carefully, because splitting a table into chunks can separate values from their column headers.',
          },
          {
            q: 'Can these apps read scanned PDFs?',
            a: 'AnythingLLM runs OCR automatically when a PDF contains no text. We found no OCR step documented for LM Studio, and Jan’s document parser says OCR is not supported yet, so add a text layer first with a tool such as OCRmyPDF.',
          },
          {
            q: 'Does built-in RAG work offline?',
            a: 'Yes, after you have downloaded the app, a chat model and, where needed, an embedding model or OCR language data. Model downloads, update checks and web page import need a connection.',
          },
          {
            q: 'Do my documents leave my computer?',
            a: 'With a local model and local embedder, document processing happens on your machine. It changes if you connect a cloud model, a cloud embedder or cloud services. Usage statistics are a separate matter: check each app’s privacy setting.',
          },
          {
            q: 'Can I use them for sensitive medical or legal records?',
            a: 'Local processing reduces who can see the data, but it does not make your use compliant with GDPR, HIPAA or professional secrecy duties. You still need disk encryption, access control, a retention rule and, for organizations, approval from your data protection officer. This is not legal advice.',
          },
          {
            q: 'How many documents can I load?',
            a: 'We did not find a fixed maximum in the sources we read. The practical limit depends on your memory, disk space, embedding model and document length. Add files in batches and test retrieval as you go.',
          },
          {
            q: 'Where does AnythingLLM store my documents?',
            a: 'The desktop app uses ~/Library/Application Support/anythingllm-desktop/storage on macOS, %APPDATA%\\anythingllm-desktop\\storage on Windows and ~/.config/anythingllm-desktop/storage on Linux, according to its documentation.',
          },
          {
            q: 'Do the answers cite their sources?',
            a: 'AnythingLLM shows source citations in the chat. Jan’s retrieval setting limits how many citations are returned. LM Studio’s document chat page does not describe a citation feature, so ask the model to quote the passage and check it.',
          },
          {
            q: 'Can I change the embedding model?',
            a: 'In AnythingLLM yes, in the settings, followed by re-embedding your documents. Jan uses a local embedding model; if none is set, it falls back to all-MiniLM-L6-v2 and downloads it if it is missing. LM Studio’s document chat page does not describe a way to choose one.',
          },
          {
            q: 'Are these apps free?',
            a: 'AnythingLLM (MIT) and Jan (Apache 2.0) are open source. LM Studio is proprietary; its terms permit personal and internal business use and say some features may be paid.',
          },
          {
            q: 'Which local apps for chatting with documents run on Mac, Windows or Android?',
            a: 'This page compares three desktop apps. For one device, each platform has its own list, including apps that run on a phone: [Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows) and [Best Local Chat With Documents Apps for Android](/power-local-llm/best-local-chat-with-documents-apps-for-android). Each list shows which apps support your operating system and file types.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag): server-style RAG tools compared.',
          '[Local RAG on your PDFs, step by step](/power-local-llm/local-rag-on-your-pdfs-step-by-step): the Ollama and AnythingLLM tutorial.',
          '[Best embedding models for local RAG](/power-local-llm/best-embedding-models-local-rag): when retrieval quality matters.',
          '[LM Studio vs Jan vs GPT4All](/power-local-llm/lm-studio-vs-jan-vs-gpt4all): the apps beyond document chat.',
          '[Chat with 1,000+ PDFs locally](/power-local-llm/chat-with-1000-pdfs-locally): for large libraries.',
          '[RAG explained](/prompt-engineering/rag-explained): how retrieval works.',
          '[Best Local Chat With Documents Apps for Mac](/power-local-llm/best-local-chat-with-documents-apps-for-mac): a separate list for asking your files on a Mac.',
          '[Best Local Chat With Documents Apps for Windows](/power-local-llm/best-local-chat-with-documents-apps-for-windows): a separate list for asking your files on a PC.',
          '[Best Local Chat With Documents Apps for Android](/power-local-llm/best-local-chat-with-documents-apps-for-android): a separate list for asking your files on a phone.',
          '[Local Knowledge & Retrieval Tools Compared](/power-local-llm/local-llm-knowledge-retrieval-compared): the guide that compares document chat apps, RAG frameworks and search backends.',
          '[Best Local RAG Tools](/local-llms/best-local-rag-tools): a list of local RAG tools, from chat apps to frameworks and search backends.',
          '[Power Local LLM hub](/power-local-llm): all guides.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[file types in the AnythingLLM source code](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[AnythingLLM web page import in the source code](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[AnythingLLM OCR loader in the source code](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[AnythingLLM workspace defaults in the source code (number of snippets)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[AnythingLLM text splitter defaults in the source code (chunk size)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[AnythingLLM documentation on attaching and embedding documents](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[AnythingLLM README, including telemetry](https://github.com/Mintplex-Labs/anything-llm)',
          '[AnythingLLM storage locations](https://docs.anythingllm.com/installation-desktop/storage)',
          '[LM Studio documentation on chatting with documents](https://lmstudio.ai/docs/app/basics/rag)',
          '[LM Studio privacy policy](https://lmstudio.ai/app-privacy)',
          '[LM Studio terms](https://lmstudio.ai/app-terms)',
          '[LM Studio changelog](https://lmstudio.ai/changelog/lmstudio)',
          '[Jan document settings in the source code](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[Jan license file](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan document parser in the source code](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[Jan llama.cpp extension in the source code (fallback embedding model)](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[Jan privacy page](https://docs.jan.ai/desktop/privacy)',
          '[Jan releases](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Best Local AI Apps With Built-In RAG: 3 Picks to Chat With Your Files',
      description: 'AnythingLLM, LM Studio and Jan compared on built-in document chat: file types, OCR, privacy and licenses, based on official documentation and source code.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'en'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan (local AI app)',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: 'Local document chat',
        },
        {
          '@type': 'Thing',
          name: 'Built-in RAG',
        },
      ],
      inLanguage: 'en',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Local AI desktop apps with built-in RAG',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: 'Document chat with workspaces, built-in OCR and a wide range of file types. MIT license.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'Attach PDF, DOCX or TXT files to a chat; long documents are searched with RAG. Proprietary.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: 'Built-in document attachments with adjustable retrieval settings. Apache 2.0.',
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
          name: 'Best Local AI Apps With Built-In RAG',
          item: 'https://www.promptquorum.com/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: 'Beste lokale KI-Apps mit integriertem RAG: 3 Empfehlungen zum Chatten mit Ihren Dateien',
    seoTitle: 'Beste RAG-Apps: PDFs lokal chatten, ohne Vektor-DB',
    metaDescription: 'Beste lokale KI-Apps mit integriertem RAG: AnythingLLM, LM Studio und Jan im Vergleich bei Dateiformaten, OCR, Datenschutz und Lizenz. Ohne Python.',
    twitterDescription: 'AnythingLLM, LM Studio und Jan chatten mit Ihren Dokumenten auf dem eigenen Rechner. Dateiformate, OCR, Telemetrie und Lizenzen im Vergleich.',
    readTime: '8 Min. Lesezeit',
    educationalLevel: 'Beginner',
    primaryTerm: 'Lokale KI-App mit integriertem RAG',
    leadAnswerBlock: '**AnythingLLM, LM Studio und Jan sind lokale KI-Apps mit integriertem RAG: Mit einem lokalen Modell können Sie auf Ihrem eigenen Rechner mit Ihren PDFs chatten, ohne eine Vektordatenbank oder Python einzurichten. AnythingLLM liest von den dreien die meisten Dateitypen, auch gescannte PDFs.**',
    quickAnswerTop: {
      de: {
        question: 'Welche lokale KI-App hat integriertes RAG zum Chatten mit PDFs?',
        answer: 'Wählen Sie AnythingLLM für die breiteste Formatunterstützung, gescannte PDFs und wiederverwendbare Arbeitsbereiche. Wählen Sie LM Studio für eine schnelle Frage zu einer PDF-, Word- oder Textdatei. Wählen Sie Jan, wenn Sie eine Open-Source-App wollen, in der sich Chunk-Größe und Zahl der abgerufenen Passagen einstellen lassen. Mit lokalem Modell verarbeiten alle drei die Dokumente lokal.',
        bullets: [
          'AnythingLLM: MIT-Lizenz, integrierte OCR, Arbeitsbereiche behalten Dokumente über Chats hinweg',
          'LM Studio: proprietär, PDF, DOCX oder TXT direkt an den Chat anhängen',
          'Jan: Apache 2.0, Anhänge eingebaut, Abruf-Einstellungen anpassbar',
          'Testen Sie jede App mit Fragen zu eigenen Dokumenten und prüfen Sie die zitierte Stelle',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Zusammenfassung',
        anchor: '#key-takeaways',
      },
      {
        label: 'Vergleichstabelle',
        anchor: '#comparison-table',
      },
      {
        label: 'Welche App passt?',
        anchor: '#which-one',
      },
      {
        label: 'So entstand der Vergleich',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan',
        anchor: '#jan',
      },
      {
        label: 'Testfragen',
        anchor: '#test-questions',
      },
      {
        label: 'Zitate prüfen',
        anchor: '#citations',
      },
      {
        label: 'Große Dokumente',
        anchor: '#large-files',
      },
      {
        label: 'Wann integriertes RAG nicht reicht',
        anchor: '#outgrow',
      },
      {
        label: 'FAQ',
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
        items: [
          '**AnythingLLM** liest PDF, Office-Dateien, EPUB, Text, Webseiten, Audio und Bilder und führt bei PDFs ohne Text eine OCR aus.',
          '**LM Studio** braucht sehr wenig Einrichtung: PDF, DOCX oder TXT an den Chat anhängen. Kurze Dokumente gehen vollständig an das Modell, lange werden per RAG durchsucht.',
          '**Jan** hat Dokumentanhänge eingebaut, liest PDF, Office-Dateien, CSV und HTML und lässt Chunk-Größe, Überlappung und Top-K ändern.',
          '**Beim Datenschutz gibt es Unterschiede:** LM Studio gibt an, keine Telemetrie zu haben, Jan fragt vor der Erfassung, AnythingLLM sammelt anonyme Nutzungsereignisse, die sich abschalten lassen.',
          '**Lokal heißt nicht automatisch DSGVO-konform:** Die Verarbeitung auf dem eigenen Rechner hilft, erfüllt aber allein weder die DSGVO noch Berufsgeheimnispflichten.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Wie unterscheiden sich AnythingLLM, LM Studio und Jan 2026?',
        content: 'Die Tabelle fasst zusammen, was die Projekte dokumentieren oder im Quellcode ausliefern. Sie ist kein Benchmark für Tempo oder Genauigkeit.',
        columns: [
          'App',
          'Dateiformate',
          'Gescannte PDFs',
          'Lizenz',
          'Nutzungsdaten',
        ],
        rows: [
          {
            App: '[AnythingLLM](https://anythingllm.com)',
            Dateiformate: 'PDF, DOCX, PPTX, XLSX, EPUB, TXT, MD u. a.',
            'Gescannte PDFs': 'OCR integriert',
            Lizenz: 'MIT',
            Nutzungsdaten: 'Anonym, abschaltbar',
          },
          {
            App: '[LM Studio](https://lmstudio.ai)',
            Dateiformate: 'PDF, DOCX, TXT',
            'Gescannte PDFs': 'Keine OCR dokumentiert',
            Lizenz: 'Proprietär',
            Nutzungsdaten: 'Keine Telemetrie (Anbieter)',
          },
          {
            App: '[Jan](https://jan.ai)',
            Dateiformate: 'PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, MD',
            'Gescannte PDFs': 'Keine OCR (laut Jan-Parser noch nicht unterstützt)',
            Lizenz: 'Apache 2.0',
            Nutzungsdaten: 'Analyse nur mit Zustimmung',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Letzte Veröffentlichungen: AnythingLLM 1.21.0 am 11. Dezember 2026; LM Studio 0.4.32 am 19. Dezember 2026; Jan 0.8.8 am 28. Oktober 2026.',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Welche sollten Sie wählen?',
        content: [
          '**Entscheiden Sie zuerst nach Dateiformat, dann danach, wie oft Sie dieselben Dokumente nutzen.**',
          '**Mehr Auswahl für ein Gerät:** Für jede Plattform gibt es eine eigene Liste: [Beste lokale Apps zum Chatten mit Dokumenten für den Mac](/de/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Beste lokale Apps zum Chatten mit Dokumenten für Windows](/de/power-local-llm/best-local-chat-with-documents-apps-for-windows) und [Beste lokale Apps zum Chatten mit Dokumenten für Android](/de/power-local-llm/best-local-chat-with-documents-apps-for-android).',
        ],
        columns: [
          'Ihre Situation',
          'Empfehlung',
        ],
        rows: [
          {
            'Ihre Situation': 'Eine PDF und eine kurze Frage',
            Empfehlung: 'LM Studio',
          },
          {
            'Ihre Situation': 'Ein Ordner, den Sie immer wieder befragen',
            Empfehlung: 'AnythingLLM',
          },
          {
            'Ihre Situation': 'Gescannte PDFs oder fotografierte Seiten',
            Empfehlung: 'AnythingLLM',
          },
          {
            'Ihre Situation': 'EPUB-Bücher, Webseiten oder Tonaufnahmen',
            Empfehlung: 'AnythingLLM',
          },
          {
            'Ihre Situation': 'Tabellen in einer App mit Opt-in-Analyse',
            Empfehlung: 'Jan',
          },
          {
            'Ihre Situation': 'Chunk-Größe und Top-K in einer Chat-App einstellen',
            Empfehlung: 'Jan',
          },
          {
            'Ihre Situation': 'Ihre Vorgaben verlangen Open Source',
            Empfehlung: 'Jan oder AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: 'So entstand dieser Vergleich',
        content: '**Dies ist ein Vergleich nach Aktenlage, kein Praxistest.** Wir haben die offizielle Dokumentation, die Datenschutzseiten und den öffentlichen Quellcode der drei Projekte gelesen. Tempo, Speicherbedarf und Antwortgenauigkeit haben wir nicht gemessen, deshalb vergibt diese Seite dafür keine Noten.',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM: Die breiteste Formatunterstützung',
        content: '**AnythingLLM ordnet Dokumente in Arbeitsbereiche, sodass dieselben Dateien in mehreren Unterhaltungen verfügbar bleiben.** Sie können eine Datei an einen Thread anhängen (Volltext) oder in den Arbeitsbereich einbetten (RAG).',
        items: [
          '**Installation:** Desktop-App für macOS, Windows und Linux von [anythingllm.com](https://anythingllm.com).',
          '**Dateiformate:** PDF, DOCX, PPTX, XLSX, ODT, ODP, EPUB, TXT, MD, HTML, CSV, JSON, MBOX, Bilder sowie Audio- und Videodateien, die transkribiert werden.',
          '**Gescannte PDFs:** Enthält eine PDF keinen Text, führt AnythingLLM eine OCR aus. Voreingestellte OCR-Sprache ist Englisch; bei deutschen Scans das Ergebnis prüfen.',
          '**Embedding-Modell:** Standard ist das eingebaute all-MiniLM-L6-v2, in der Modellliste als englisch gekennzeichnet. Für deutsche Texte können Sie auf ein mehrsprachiges Modell wechseln, auch Ollama, LM Studio, LocalAI oder Cloud-Anbieter sind möglich. Danach müssen die Dokumente neu eingebettet werden.',
          '**Abruf:** Standardmäßig erhält das Modell 4 Textausschnitte, die Chunks sind 1.000 Zeichen lang.',
          '**Nutzungsdaten:** Anonyme Telemetrie ist voreingestellt aktiv und lässt sich in den Einstellungen unter Privacy abschalten.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Legen Sie pro Projekt einen Arbeitsbereich an. Ein eingebettetes Dokument ist in jedem Thread des Bereichs verfügbar, im Mehrbenutzerbetrieb mit Docker auch für alle Berechtigten.',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio: Datei anhängen und fragen',
        content: '**In LM Studio hängen Sie ein Dokument an den Chat an und fragen.** Laut [LM-Studio-Dokumentation](https://lmstudio.ai/docs/app/basics/rag) wird eine Datei, die in den Kontext passt, vollständig übergeben; eine sehr lange wird per RAG durchsucht.',
        items: [
          '**Installation:** Desktop-App für macOS, Windows und Linux von [lmstudio.ai](https://lmstudio.ai).',
          '**Dateiformate:** Die Dokumentation nennt .pdf, .docx und .txt. Tabellen und E-Books vorher umwandeln.',
          '**Geltungsbereich:** Anhänge gehören zu der Chat-Sitzung, in der Sie sie hinzugefügt haben.',
          '**Gut fragen:** Die Dokumentation rät, möglichst viel Kontext in die Frage zu packen, damit der Abruf die richtige Stelle findet.',
          '**Datenschutz:** Laut [Datenschutzerklärung](https://lmstudio.ai/app-privacy) hat die App keine Telemetrie, lokale Chats und Dokumente werden nicht übertragen. Update-Prüfung und Modellsuche kontaktieren die Server des Anbieters.',
          '**Cloud-Option:** LM Studio bietet auch kostenpflichtige Cloud-Dienste an. Wenn Sie diese nutzen, werden Eingaben und angehängte Dateien zur Verarbeitung übertragen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Der Anbieter hat außerdem LM Studio Bionic veröffentlicht, eine separate Agenten-App. Dieser Abschnitt behandelt die Desktop-App LM Studio.',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan: Open Source mit einstellbarem Abruf',
        content: '**Jan bringt Dokumentanhänge in der App mit; eine separate Erweiterung müssen Sie nicht installieren.** Kurze Dateien gehen vollständig in den Chat, längere werden zerlegt und lokal eingebettet.',
        items: [
          '**Installation:** Desktop-App für macOS, Windows und Linux von [jan.ai](https://jan.ai).',
          '**Dateiformate:** Der Dokument-Parser verarbeitet PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, Markdown und weitere Textdateien.',
          '**Dateigröße:** Standardlimit 100 MB je Dokument, erhöhbar auf 200 MB.',
          '**Abruf-Einstellungen:** Voreingestellt sind 512 Zeichen je Chunk, 64 Zeichen Überlappung und Top-K 3. Alle drei Werte sind änderbar.',
          '**Embedding-Modell:** Ist keines gewählt, greift Jan auf all-MiniLM-L6-v2 zurück und lädt es herunter, falls es fehlt.',
          '**Nutzungsdaten:** Laut Jans [Datenschutzseite](https://docs.jan.ai/desktop/privacy) wird nichts erfasst, bevor Sie zustimmen.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Übersieht Jan Fakten in einem langen Dokument, erhöhen Sie Top-K oder die Chunk-Größe. Mehr abgerufener Text braucht ein größeres Kontextfenster.',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: 'Welche Fragen zeigen, ob der Dokumenten-Chat funktioniert?',
        content: '**Stellen Sie in jeder App dieselben fünf Fragen zu einem Dokument, das Sie gut kennen.** Das sagt mehr aus als jede allgemeine Rangliste.',
        columns: [
          'Prüfung',
          'Frage',
          'Gute Antwort',
        ],
        rows: [
          {
            'Prüfung': 'Einzelfakt',
            Frage: 'Wie lang ist die Kündigungsfrist?',
            'Gute Antwort': 'Nennt Zahl und Klausel',
          },
          {
            'Prüfung': 'Wortlaut',
            Frage: 'Zitiere den Satz zur Kündigung.',
            'Gute Antwort': 'Stimmt wörtlich mit der Datei überein',
          },
          {
            'Prüfung': 'Zwei Stellen',
            Frage: 'Welche Abschnitte nennen A und B?',
            'Gute Antwort': 'Nennt alle Abschnitte',
          },
          {
            'Prüfung': 'Widerspruch',
            Frage: 'Widerspricht sich das Dokument beim Preis?',
            'Gute Antwort': 'Zeigt beide Stellen',
          },
          {
            'Prüfung': 'Fehlender Fakt',
            Frage: 'Fragen Sie nach etwas, das nicht darin steht.',
            'Gute Antwort': 'Sagt, dass es nicht im Dokument steht',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: 'Wie prüfen Sie die Zitate?',
        content: '**Ein Zitat ist ein Hinweis zum Nachprüfen, kein Beweis.** Der Abruf kann die falsche Stelle wählen, und ein lokales Modell kann die richtige falsch lesen.',
        items: [
          '**Stelle öffnen:** AnythingLLM zeigt Quellenangaben zu den Antworten. Öffnen und nachlesen.',
          '**Im Original suchen:** Nennt eine App nur die Datei, suchen Sie darin nach den zitierten Wörtern.',
          '**Volltextmodus beachten:** Wird eine kurze Datei vollständig übergeben, gibt es unter Umständen keine einzelne abgerufene Stelle.',
          '**Bei wichtigen Entscheidungen:** Jede rechtliche, medizinische oder finanzielle Aussage von einem Menschen an der Quelle prüfen lassen.',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: 'Was passiert bei großen Dokumenten?',
        content: '**Alle drei nutzen Abruf oder bieten ihn an, wenn ein Dokument nicht in den Kontext passt.** Keine der gelesenen Quellen nennt eine verlässliche Höchstzahl an Dokumenten.',
        items: [
          '**AnythingLLM:** Würde ein Anhang das Kontextfenster sprengen, bietet die App an, ihn einzubetten.',
          '**LM Studio:** Sehr lange Dokumente werden automatisch per RAG verarbeitet.',
          '**Jan:** Im Auto-Modus wird eine Datei nur direkt eingefügt, wenn sie unter 75 % des Modellkontexts bleibt, sonst wird sie eingebettet.',
          '**Zusammenfassungen sind schwieriger:** Der Abruf liefert nur einige Passagen. Fassen Sie lange Bücher kapitelweise zusammen.',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: 'Wann reicht integriertes RAG nicht mehr?',
        content: '**Wechseln Sie auf eine Serverlösung, wenn mehrere Personen dieselben Dokumente brauchen oder Ihnen die Kontrolle der Desktop-Apps nicht reicht.**',
        items: [
          '**Teamzugriff:** Mehrbenutzerbetrieb und Berechtigungen gibt es bei AnythingLLM in der Docker-Version.',
          '**Eigenes Chunking:** Für semantisches oder hierarchisches Chunking eine Pipeline mit LlamaIndex oder LangChain bauen.',
          '**Eine Suche über viele Quellen:** Eine gemeinsame Vektordatenbank wie Qdrant oder PostgreSQL mit pgvector nutzen.',
          '**API für eigene Software:** Ein Serverprodukt wie AnythingLLM in Docker oder Open WebUI betreiben.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welches Desktop-Tool indexiert PDFs und Tabellen für lokale KI?',
            a: 'AnythingLLM liest PDF und XLSX, Jan liest PDF, XLSX und CSV. Die Dokumentation von LM Studio nennt für Chat-Anhänge nur PDF, DOCX und TXT. Prüfen Sie Ergebnisse aus großen Tabellen genau, denn beim Zerlegen können Werte von ihren Spaltenüberschriften getrennt werden.',
          },
          {
            q: 'Können diese Apps gescannte PDFs lesen?',
            a: 'AnythingLLM führt automatisch eine OCR aus, wenn eine PDF keinen Text enthält. Für LM Studio haben wir keine dokumentierte OCR gefunden, und der Dokument-Parser von Jan meldet, dass OCR noch nicht unterstützt wird. Ergänzen Sie dort vorher eine Textebene, etwa mit OCRmyPDF.',
          },
          {
            q: 'Funktioniert integriertes RAG offline?',
            a: 'Ja, nachdem App, Chat-Modell und gegebenenfalls Embedding-Modell oder OCR-Sprachdaten heruntergeladen sind. Modell-Downloads, Update-Prüfungen und der Import von Webseiten brauchen eine Verbindung.',
          },
          {
            q: 'Verlassen meine Dokumente den Rechner?',
            a: 'Mit lokalem Modell und lokalem Embedder werden die Dokumente auf Ihrem Gerät verarbeitet. Das ändert sich, wenn Sie ein Cloud-Modell, einen Cloud-Embedder oder Cloud-Dienste verbinden. Nutzungsstatistiken sind ein eigenes Thema: Prüfen Sie die Datenschutzeinstellung jeder App.',
          },
          {
            q: 'Kann ich damit sensible Medizin- oder Rechtsunterlagen verarbeiten?',
            a: 'Lokale Verarbeitung verringert den Kreis derer, die Zugriff haben, macht Ihre Nutzung aber nicht automatisch konform mit DSGVO, HIPAA oder Berufsgeheimnispflichten. Sie brauchen weiterhin Festplattenverschlüsselung, Zugriffskontrolle, Löschregeln und in Organisationen die Freigabe durch den Datenschutzbeauftragten. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Wie viele Dokumente kann ich laden?',
            a: 'In den gelesenen Quellen haben wir keine feste Obergrenze gefunden. Praktisch begrenzen Arbeitsspeicher, Plattenplatz, Embedding-Modell und Dokumentlänge. Fügen Sie Dateien schrittweise hinzu und testen Sie den Abruf.',
          },
          {
            q: 'Wo speichert AnythingLLM meine Dokumente?',
            a: 'Laut Dokumentation nutzt die Desktop-App ~/Library/Application Support/anythingllm-desktop/storage unter macOS, %APPDATA%\\anythingllm-desktop\\storage unter Windows und ~/.config/anythingllm-desktop/storage unter Linux.',
          },
          {
            q: 'Nennen die Antworten ihre Quellen?',
            a: 'AnythingLLM zeigt Quellenangaben im Chat. Bei Jan begrenzt eine Abruf-Einstellung die Zahl der zurückgegebenen Zitate. Die Seite von LM Studio zum Dokumenten-Chat beschreibt keine Zitierfunktion; lassen Sie das Modell die Stelle zitieren und prüfen Sie sie.',
          },
          {
            q: 'Kann ich das Embedding-Modell wechseln?',
            a: 'In AnythingLLM ja, in den Einstellungen, danach müssen die Dokumente neu eingebettet werden. Jan nutzt ein lokales Embedding-Modell; ist keines gewählt, greift es auf all-MiniLM-L6-v2 zurück und lädt es herunter, falls es fehlt. Die LM-Studio-Seite zum Dokumenten-Chat beschreibt keine Auswahl.',
          },
          {
            q: 'Sind die Apps kostenlos?',
            a: 'AnythingLLM (MIT) und Jan (Apache 2.0) sind Open Source. LM Studio ist proprietär; die Bedingungen erlauben private und interne geschäftliche Nutzung und weisen darauf hin, dass einzelne Funktionen kostenpflichtig sein können.',
          },
          {
            q: 'Muss ich bei der Verwendung dieser Apps die DSGVO beachten?',
            a: 'Ja, sobald Sie personenbezogene Daten verarbeiten und die Nutzung nicht rein privat ist. Lokale Verarbeitung kann eine Auftragsverarbeitung durch Cloud-Anbieter vermeiden, ersetzt aber weder Rechtsgrundlage noch technische und organisatorische Maßnahmen, Löschkonzept oder Betroffenenrechte. Lassen Sie den Einsatz vom Datenschutzbeauftragten prüfen. Dies ist keine Rechtsberatung.',
          },
          {
            q: 'Eignet sich AnythingLLM für den Mittelstand?',
            a: 'Für einzelne Arbeitsplätze reicht die Desktop-App; für gemeinsame Nutzung gibt es Mehrbenutzerbetrieb in der Docker-Version. Ob das Ihren Sicherheitsvorgaben, etwa nach BSI IT-Grundschutz, genügt, hängt von Ihrem Betrieb und Ihrer Konfiguration ab und muss intern geprüft werden.',
          },
          {
            q: 'Welche lokalen Apps zum Chatten mit Dokumenten laufen auf Mac, Windows oder Android?',
            a: 'Diese Seite vergleicht drei Desktop-Apps. Für ein bestimmtes Gerät gibt es je Plattform eine eigene Liste, auch mit Apps für das Handy: [Beste lokale Apps zum Chatten mit Dokumenten für den Mac](/de/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Beste lokale Apps zum Chatten mit Dokumenten für Windows](/de/power-local-llm/best-local-chat-with-documents-apps-for-windows) und [Beste lokale Apps zum Chatten mit Dokumenten für Android](/de/power-local-llm/best-local-chat-with-documents-apps-for-android). In jeder Liste sehen Sie, welche Apps Ihr Betriebssystem und Ihre Dateiformate unterstützen.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/de/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag): serverartige RAG-Tools im Vergleich.',
          '[Lokales RAG für Ihre PDFs Schritt für Schritt](/de/power-local-llm/local-rag-on-your-pdfs-step-by-step): Anleitung mit Ollama und AnythingLLM.',
          '[Embedding-Modelle für lokales RAG](/de/power-local-llm/best-embedding-models-local-rag): wenn die Trefferqualität zählt.',
          '[LM Studio vs Jan vs GPT4All](/de/power-local-llm/lm-studio-vs-jan-vs-gpt4all): die Apps jenseits des Dokumenten-Chats.',
          '[Mit 1.000+ PDFs lokal chatten](/de/power-local-llm/chat-with-1000-pdfs-locally): für große Bibliotheken.',
          '[RAG erklärt](/de/prompt-engineering/rag-explained): wie Abruf funktioniert.',
          '[Beste lokale Apps zum Chatten mit Dokumenten für den Mac](/de/power-local-llm/best-local-chat-with-documents-apps-for-mac): eine eigene Liste, um Dateien auf dem Mac zu befragen.',
          '[Beste lokale Apps zum Chatten mit Dokumenten für Windows](/de/power-local-llm/best-local-chat-with-documents-apps-for-windows): eine eigene Liste, um Dateien am PC zu befragen.',
          '[Beste lokale Apps zum Chatten mit Dokumenten für Android](/de/power-local-llm/best-local-chat-with-documents-apps-for-android): eine eigene Liste, um Dateien auf dem Handy zu befragen.',
          '[Lokale Wissens- und Retrieval-Tools im Vergleich](/de/power-local-llm/local-llm-knowledge-retrieval-compared): der Leitfaden, der Dokumenten-Chat-Apps, RAG-Frameworks und Such-Backends vergleicht.',
          '[Beste lokale RAG-Tools](/de/local-llms/best-local-rag-tools): eine Liste lokaler RAG-Tools, von Chat-Apps über Frameworks bis zu Such-Backends.',
          '[Power Local LLM Hub](/de/power-local-llm): alle Anleitungen.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dateiformate im Quellcode von AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[AnythingLLM: Webseiten-Import im Quellcode](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[AnythingLLM: OCR-Loader im Quellcode](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[AnythingLLM: Standardwerte des Workspace im Quellcode (Anzahl der Textausschnitte)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[AnythingLLM: Standardwerte des Text-Splitters im Quellcode (Chunk-Größe)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[AnythingLLM-Dokumentation zum Anhängen und Einbetten](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[AnythingLLM-README inklusive Telemetrie](https://github.com/Mintplex-Labs/anything-llm)',
          '[Speicherorte von AnythingLLM](https://docs.anythingllm.com/installation-desktop/storage)',
          '[LM-Studio-Dokumentation zum Chat mit Dokumenten](https://lmstudio.ai/docs/app/basics/rag)',
          '[Datenschutzerklärung von LM Studio](https://lmstudio.ai/app-privacy)',
          '[Nutzungsbedingungen von LM Studio](https://lmstudio.ai/app-terms)',
          '[Änderungsprotokoll von LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[Dokument-Einstellungen im Quellcode von Jan](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[Lizenzdatei von Jan](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Dokument-Parser im Quellcode von Jan](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[llama.cpp-Erweiterung im Quellcode von Jan (Fallback-Embedding-Modell)](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[Datenschutzseite von Jan](https://docs.jan.ai/desktop/privacy)',
          '[Jan-Releases](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Beste lokale KI-Apps mit integriertem RAG: 3 Empfehlungen zum Chatten mit Ihren Dateien',
      description: 'AnythingLLM, LM Studio und Jan im Vergleich beim integrierten Dokumenten-Chat: Dateiformate, OCR, Datenschutz und Lizenzen, laut Dokumentation und Quellcode.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/de/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'de'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan (lokale KI-App)',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: 'Lokaler Dokumenten-Chat',
        },
        {
          '@type': 'Thing',
          name: 'Integriertes RAG',
        },
      ],
      inLanguage: 'de',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Lokale KI-Desktop-Apps mit integriertem RAG',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: 'Dokumenten-Chat mit Arbeitsbereichen, integrierter OCR und vielen Dateiformaten. MIT-Lizenz.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'PDF, DOCX oder TXT an den Chat anhängen; lange Dokumente werden per RAG durchsucht. Proprietär.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: 'Eingebaute Dokumentanhänge mit einstellbarem Abruf. Apache 2.0.',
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
          item: 'https://www.promptquorum.com/de',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/de/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Beste lokale KI-Apps mit integriertem RAG',
          item: 'https://www.promptquorum.com/de/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: 'Meilleures applications d’IA locale avec RAG intégré : 3 choix pour discuter avec vos fichiers',
    seoTitle: 'Meilleures applis avec RAG intégré : chat PDF en local',
    metaDescription: 'Meilleures applications d’IA locale avec RAG intégré : AnythingLLM, LM Studio et Jan comparés (formats, OCR, confidentialité, licences). Sans Python.',
    twitterDescription: 'AnythingLLM, LM Studio et Jan discutent avec vos documents sur votre ordinateur. Formats, OCR, télémétrie et licences comparés.',
    readTime: '8 min de lecture',
    educationalLevel: 'Beginner',
    primaryTerm: 'Application IA locale avec RAG intégré',
    leadAnswerBlock: '**AnythingLLM, LM Studio et Jan sont des applications d’IA locale avec RAG intégré : avec un modèle local, vous pouvez discuter avec vos PDF sur votre ordinateur, sans configurer de base vectorielle ni Python. AnythingLLM lit le plus de formats, y compris les PDF scannés.**',
    quickAnswerTop: {
      fr: {
        question: 'Quelle application IA locale intègre le RAG pour discuter avec des PDF ?',
        answer: 'Choisissez AnythingLLM pour la plus large prise en charge des formats, les PDF scannés et des espaces de travail réutilisables. Choisissez LM Studio pour une question rapide sur un fichier PDF, Word ou texte. Choisissez Jan si vous voulez une application open source où régler la taille des fragments et le nombre de passages récupérés. Avec un modèle local, les trois traitent les documents localement.',
        bullets: [
          'AnythingLLM : licence MIT, OCR intégré, espaces de travail qui conservent les documents',
          'LM Studio : propriétaire, PDF, DOCX ou TXT joints directement à la conversation',
          'Jan : Apache 2.0, pièces jointes intégrées, réglages de récupération modifiables',
          'Testez chaque application sur vos propres documents et vérifiez le passage cité',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Points clés',
        anchor: '#key-takeaways',
      },
      {
        label: 'Tableau comparatif',
        anchor: '#comparison-table',
      },
      {
        label: 'Laquelle choisir ?',
        anchor: '#which-one',
      },
      {
        label: 'Méthode de comparaison',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan',
        anchor: '#jan',
      },
      {
        label: 'Questions de test',
        anchor: '#test-questions',
      },
      {
        label: 'Vérifier les citations',
        anchor: '#citations',
      },
      {
        label: 'Gros documents',
        anchor: '#large-files',
      },
      {
        label: 'Quand passer à plus grand',
        anchor: '#outgrow',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'À lire aussi',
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
        items: [
          '**AnythingLLM** lit PDF, fichiers bureautiques, EPUB, texte, pages web, audio et images, et lance un OCR sur les PDF sans texte.',
          '**LM Studio** demande très peu de réglages : joignez un PDF, DOCX ou TXT. Les documents courts sont transmis en entier, les longs sont explorés par RAG.',
          '**Jan** intègre les pièces jointes, lit PDF, fichiers bureautiques, CSV et HTML, et permet de modifier taille des fragments, chevauchement et Top-K.',
          '**La confidentialité diffère :** LM Studio déclare n’avoir aucune télémétrie, Jan demande votre accord avant toute analyse, AnythingLLM collecte des événements anonymes désactivables.',
          '**Local ne veut pas dire conforme :** traiter les fichiers sur votre ordinateur aide, mais ne suffit pas à respecter le RGPD ni le secret professionnel.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comment se comparent AnythingLLM, LM Studio et Jan en 2026 ?',
        content: 'Le tableau résume ce que chaque projet documente ou livre dans son code source. Ce n’est pas un test de vitesse ni de précision.',
        columns: [
          'Application',
          'Formats',
          'PDF scannés',
          'Licence',
          'Données d’usage',
        ],
        rows: [
          {
            Application: '[AnythingLLM](https://anythingllm.com)',
            Formats: 'PDF, DOCX, PPTX, XLSX, EPUB, TXT, MD, etc.',
            'PDF scannés': 'OCR intégré',
            Licence: 'MIT',
            'Données d’usage': 'Anonymes, désactivables',
          },
          {
            Application: '[LM Studio](https://lmstudio.ai)',
            Formats: 'PDF, DOCX, TXT',
            'PDF scannés': 'Aucun OCR documenté',
            Licence: 'Propriétaire',
            'Données d’usage': 'Pas de télémétrie (éditeur)',
          },
          {
            Application: '[Jan](https://jan.ai)',
            Formats: 'PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, MD',
            'PDF scannés': 'Pas d’OCR (pas encore géré, selon l’analyseur de Jan)',
            Licence: 'Apache 2.0',
            'Données d’usage': 'Analyse sur accord',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dernières versions : AnythingLLM 1.21.0 le 11 décembre 2026 ; LM Studio 0.4.32 le 19 décembre 2026 ; Jan 0.8.8 le 28 octobre 2026.',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Laquelle choisir ?',
        content: [
          '**Choisissez d’abord selon le format des fichiers, puis selon la fréquence de réutilisation.**',
          '**Plus de choix pour un appareil :** chaque plateforme a sa propre liste : [Meilleures applis locales pour discuter avec ses documents sur Mac](/fr/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Meilleures applis locales pour discuter avec ses documents sur Windows](/fr/power-local-llm/best-local-chat-with-documents-apps-for-windows) et [Meilleures applis locales pour discuter avec ses documents sur Android](/fr/power-local-llm/best-local-chat-with-documents-apps-for-android).',
        ],
        columns: [
          'Votre situation',
          'Choix',
        ],
        rows: [
          {
            'Votre situation': 'Un PDF et une question rapide',
            Choix: 'LM Studio',
          },
          {
            'Votre situation': 'Un dossier interrogé régulièrement',
            Choix: 'AnythingLLM',
          },
          {
            'Votre situation': 'PDF scannés ou pages photographiées',
            Choix: 'AnythingLLM',
          },
          {
            'Votre situation': 'Livres EPUB, pages web ou enregistrements',
            Choix: 'AnythingLLM',
          },
          {
            'Votre situation': 'Tableurs dans une appli à analyse sur accord',
            Choix: 'Jan',
          },
          {
            'Votre situation': 'Régler fragments et Top-K dans une appli de chat',
            Choix: 'Jan',
          },
          {
            'Votre situation': 'L’open source est obligatoire',
            Choix: 'Jan ou AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: 'Comment cette comparaison a été réalisée',
        content: '**Il s’agit d’une comparaison sur documents, pas d’un essai pratique.** Nous avons lu la documentation officielle, les pages de confidentialité et le code source public des trois projets. Nous n’avons mesuré ni la vitesse, ni la mémoire, ni la précision : cette page ne donne donc aucune note sur ces points.',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM : le plus large choix de formats',
        content: '**AnythingLLM range les documents dans des espaces de travail, disponibles d’une conversation à l’autre.** Vous pouvez joindre un fichier à un fil (texte intégral) ou l’intégrer à l’espace (RAG).',
        items: [
          '**Installation :** application pour macOS, Windows et Linux sur [anythingllm.com](https://anythingllm.com).',
          '**Formats :** PDF, DOCX, PPTX, XLSX, ODT, ODP, EPUB, TXT, MD, HTML, CSV, JSON, MBOX, images, ainsi que fichiers audio et vidéo transcrits.',
          '**PDF scannés :** si un PDF ne contient pas de texte, AnythingLLM lance un OCR. La langue par défaut est l’anglais ; vérifiez le résultat sur un document français.',
          '**Modèle d’embedding :** par défaut all-MiniLM-L6-v2, indiqué comme anglais dans la liste des modèles. Vous pouvez choisir un modèle multilingue, Ollama, LM Studio, LocalAI ou un service cloud, puis réintégrer vos documents.',
          '**Récupération :** 4 extraits par défaut, avec des fragments de 1 000 caractères.',
          '**Données d’usage :** la télémétrie anonyme est activée par défaut et se désactive dans les réglages, rubrique Privacy.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Créez un espace de travail par projet. Un document intégré est accessible dans tous les fils de cet espace et, en mode multi-utilisateur avec Docker, à toutes les personnes autorisées.',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio : joindre un fichier et demander',
        content: '**Dans LM Studio, vous joignez un document à la conversation puis posez votre question.** Selon la [documentation de LM Studio](https://lmstudio.ai/docs/app/basics/rag), un fichier qui tient dans le contexte est ajouté en entier ; un très long fichier est traité par RAG.',
        items: [
          '**Installation :** application pour macOS, Windows et Linux sur [lmstudio.ai](https://lmstudio.ai).',
          '**Formats :** la documentation cite .pdf, .docx et .txt. Convertissez d’abord tableurs et livres numériques.',
          '**Portée :** les pièces jointes appartiennent à la session où vous les avez ajoutées.',
          '**Bien interroger :** la documentation conseille de donner le plus de contexte possible dans la question.',
          '**Confidentialité :** la [politique de confidentialité](https://lmstudio.ai/app-privacy) indique qu’il n’y a pas de télémétrie et que les conversations et documents locaux ne sont pas transmis. La recherche de mises à jour et de modèles contacte toutefois les serveurs de l’éditeur.',
          '**Option cloud :** LM Studio propose aussi des services cloud payants. Si vous les utilisez, vos requêtes et fichiers joints sont envoyés pour traitement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'L’éditeur a aussi publié LM Studio Bionic, une application d’agent distincte. Cette section concerne l’application de bureau LM Studio.',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan : open source et récupération réglable',
        content: '**Jan intègre les pièces jointes dans l’application ; aucune extension séparée n’est à installer.** Les fichiers courts sont ajoutés en entier, les plus longs sont découpés et indexés localement.',
        items: [
          '**Installation :** application pour macOS, Windows et Linux sur [jan.ai](https://jan.ai).',
          '**Formats :** PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, Markdown et autres fichiers texte.',
          '**Taille :** 100 MB par document par défaut, jusqu’à 200 MB.',
          '**Récupération :** par défaut des fragments de 512 caractères, 64 de chevauchement et Top-K 3, tous modifiables.',
          '**Modèle d’embedding :** si aucun n’est défini, Jan se rabat sur all-MiniLM-L6-v2 et le télécharge s’il manque.',
          '**Données d’usage :** selon la [page de confidentialité](https://docs.jan.ai/desktop/privacy) de Jan, rien n’est collecté sans votre accord.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si Jan manque des informations dans un long document, augmentez Top-K ou la taille des fragments. Plus de texte récupéré exige une fenêtre de contexte plus grande.',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: 'Quelles questions montrent que la discussion avec documents fonctionne ?',
        content: '**Posez les cinq mêmes questions dans chaque application sur un document que vous connaissez bien.**',
        columns: [
          'Contrôle',
          'Question',
          'Bonne réponse',
        ],
        rows: [
          {
            'Contrôle': 'Fait isolé',
            Question: 'Quel est le préavis de ce contrat ?',
            'Bonne réponse': 'Donne le chiffre et la clause',
          },
          {
            'Contrôle': 'Texte exact',
            Question: 'Cite la phrase sur la résiliation.',
            'Bonne réponse': 'Reprend le fichier mot pour mot',
          },
          {
            'Contrôle': 'Deux endroits',
            Question: 'Quelles sections mentionnent A et B ?',
            'Bonne réponse': 'Cite toutes les sections',
          },
          {
            'Contrôle': 'Contradiction',
            Question: 'Le document se contredit-il sur le prix ?',
            'Bonne réponse': 'Montre les deux passages',
          },
          {
            'Contrôle': 'Fait absent',
            Question: 'Demandez une information absente du fichier.',
            'Bonne réponse': 'Indique qu’elle n’y figure pas',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: 'Comment vérifier les citations ?',
        content: '**Une citation est une piste à vérifier, pas une preuve.** La récupération peut choisir le mauvais passage, et un modèle local peut mal lire le bon.',
        items: [
          '**Ouvrir le passage :** AnythingLLM affiche les sources de ses réponses. Ouvrez-les et lisez.',
          '**Chercher dans l’original :** si une application ne nomme que le fichier, cherchez-y les mots cités.',
          '**Mode texte intégral :** quand un fichier court est ajouté en entier, il n’y a pas forcément de passage récupéré à examiner.',
          '**Enjeux élevés :** faites vérifier par une personne toute affirmation juridique, médicale ou financière.',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: 'Que se passe-t-il avec les gros documents ?',
        content: '**Les trois utilisent ou proposent la récupération quand un document dépasse le contexte du modèle.** Aucune des sources consultées n’indique un nombre maximal fiable de documents.',
        items: [
          '**AnythingLLM :** si une pièce jointe dépasse le contexte, l’application propose de l’intégrer.',
          '**LM Studio :** les très longs documents passent automatiquement par le RAG.',
          '**Jan :** en mode Auto, un fichier n’est inséré directement que sous 75 % du contexte ; sinon il est indexé.',
          '**Les résumés sont plus difficiles :** la récupération ne renvoie que quelques passages. Résumez chapitre par chapitre.',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: 'Quand le RAG intégré ne suffit-il plus ?',
        content: '**Passez à un serveur quand plusieurs personnes partagent les mêmes documents ou quand il vous faut plus de contrôle.**',
        items: [
          '**Travail en équipe :** chez AnythingLLM, le multi-utilisateur et les permissions sont dans la version Docker.',
          '**Découpage sur mesure :** construisez un pipeline avec LlamaIndex ou LangChain.',
          '**Recherche sur plusieurs sources :** utilisez une base vectorielle commune comme Qdrant ou PostgreSQL avec pgvector.',
          '**API pour vos logiciels :** exécutez AnythingLLM sous Docker ou Open WebUI.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quel outil de bureau indexe PDF et tableurs pour une IA locale ?',
            a: 'AnythingLLM lit les PDF et XLSX, Jan les PDF, XLSX et CSV. La documentation de LM Studio ne cite que PDF, DOCX et TXT pour les pièces jointes. Vérifiez bien les réponses sur de grands tableaux, car le découpage peut séparer les valeurs de leurs en-têtes.',
          },
          {
            q: 'Ces applications lisent-elles les PDF scannés ?',
            a: 'AnythingLLM lance automatiquement un OCR quand un PDF ne contient pas de texte. Nous n’avons trouvé aucun OCR documenté pour LM Studio, et l’analyseur de documents de Jan indique que l’OCR n’est pas encore pris en charge : ajoutez d’abord une couche de texte, par exemple avec OCRmyPDF.',
          },
          {
            q: 'Le RAG intégré fonctionne-t-il hors ligne ?',
            a: 'Oui, une fois téléchargés l’application, un modèle de chat et, si nécessaire, un modèle d’embedding ou les données OCR. Les téléchargements, les mises à jour et l’import de pages web nécessitent une connexion.',
          },
          {
            q: 'Mes documents quittent-ils mon ordinateur ?',
            a: 'Avec un modèle et un embedder locaux, le traitement se fait sur votre machine. Ce n’est plus le cas si vous connectez un modèle ou un service cloud. Les statistiques d’usage sont une question distincte : vérifiez les réglages de chaque application.',
          },
          {
            q: 'Puis-je les utiliser pour des dossiers médicaux ou juridiques sensibles ?',
            a: 'Le traitement local réduit le nombre d’acteurs ayant accès aux données, mais ne rend pas votre usage conforme au RGPD, à HIPAA ou au secret professionnel. Il faut aussi chiffrer le disque, contrôler les accès, fixer une durée de conservation et, en entreprise, obtenir l’accord du délégué à la protection des données. La CNIL publie des recommandations sur l’IA. Ceci n’est pas un conseil juridique.',
          },
          {
            q: 'Combien de documents puis-je charger ?',
            a: 'Nous n’avons trouvé aucun maximum fixe dans les sources consultées. La limite dépend de la mémoire, du disque, du modèle d’embedding et de la longueur des documents. Ajoutez les fichiers par lots et testez.',
          },
          {
            q: 'Où AnythingLLM stocke-t-il mes documents ?',
            a: 'Selon sa documentation, dans ~/Library/Application Support/anythingllm-desktop/storage sur macOS, %APPDATA%\\anythingllm-desktop\\storage sur Windows et ~/.config/anythingllm-desktop/storage sur Linux.',
          },
          {
            q: 'Les réponses citent-elles leurs sources ?',
            a: 'AnythingLLM affiche les sources dans la conversation. Chez Jan, un réglage limite le nombre de citations renvoyées. La page de LM Studio sur les documents ne décrit pas de fonction de citation : demandez au modèle de citer le passage, puis vérifiez.',
          },
          {
            q: 'Puis-je changer de modèle d’embedding ?',
            a: 'Oui dans AnythingLLM, puis il faut réintégrer les documents. Jan utilise un modèle d’embedding local ; si aucun n’est défini, il se rabat sur all-MiniLM-L6-v2 et le télécharge s’il manque. La page de LM Studio sur les documents ne décrit pas ce choix.',
          },
          {
            q: 'Ces applications sont-elles gratuites ?',
            a: 'AnythingLLM (MIT) et Jan (Apache 2.0) sont open source. LM Studio est propriétaire ; ses conditions autorisent l’usage personnel et professionnel interne et précisent que certaines fonctions peuvent être payantes.',
          },
          {
            q: 'Quelles applications locales pour discuter avec ses documents fonctionnent sur Mac, Windows ou Android ?',
            a: 'Cette page compare trois applications de bureau. Pour un appareil précis, chaque plateforme a sa propre liste, avec aussi des applications pour téléphone : [Meilleures applis locales pour discuter avec ses documents sur Mac](/fr/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Meilleures applis locales pour discuter avec ses documents sur Windows](/fr/power-local-llm/best-local-chat-with-documents-apps-for-windows) et [Meilleures applis locales pour discuter avec ses documents sur Android](/fr/power-local-llm/best-local-chat-with-documents-apps-for-android). Chaque liste montre quelles applications prennent en charge votre système et vos formats de fichiers.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[AnythingLLM, PrivateGPT et Open WebUI](/fr/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) : les outils RAG côté serveur.',
          '[RAG local sur vos PDF, pas à pas](/fr/power-local-llm/local-rag-on-your-pdfs-step-by-step) : le tutoriel Ollama et AnythingLLM.',
          '[Modèles d’embedding pour le RAG local](/fr/power-local-llm/best-embedding-models-local-rag) : pour améliorer la récupération.',
          '[LM Studio, Jan et GPT4All](/fr/power-local-llm/lm-studio-vs-jan-vs-gpt4all) : les applications au-delà des documents.',
          '[Discuter avec plus de 1 000 PDF](/fr/power-local-llm/chat-with-1000-pdfs-locally) : pour les grandes bibliothèques.',
          '[Le RAG expliqué](/fr/prompt-engineering/rag-explained) : comment fonctionne la récupération.',
          '[Meilleures applis locales pour discuter avec ses documents sur Mac](/fr/power-local-llm/best-local-chat-with-documents-apps-for-mac) : une liste distincte pour interroger ses fichiers sur un Mac.',
          '[Meilleures applis locales pour discuter avec ses documents sur Windows](/fr/power-local-llm/best-local-chat-with-documents-apps-for-windows) : une liste distincte pour interroger ses fichiers sur un PC.',
          '[Meilleures applis locales pour discuter avec ses documents sur Android](/fr/power-local-llm/best-local-chat-with-documents-apps-for-android) : une liste distincte pour interroger ses fichiers sur un téléphone.',
          '[Outils locaux de connaissance et de recherche comparés](/fr/power-local-llm/local-llm-knowledge-retrieval-compared) : le guide qui compare les applications de chat avec documents, les frameworks RAG et les moteurs de recherche.',
          '[Meilleurs outils de RAG local](/fr/local-llms/best-local-rag-tools) : une liste d’outils de RAG local, des applis de chat aux frameworks et aux moteurs de recherche.',
          '[Hub Power Local LLM](/fr/power-local-llm) : tous les guides.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[formats dans le code source d’AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[import de pages web dans le code source d’AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[chargeur OCR dans le code source d’AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[valeurs par défaut des espaces de travail dans le code source d’AnythingLLM (nombre d’extraits)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[valeurs par défaut du découpage de texte dans le code source d’AnythingLLM (taille des fragments)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[documentation AnythingLLM sur les pièces jointes et l’intégration](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[README d’AnythingLLM, télémétrie comprise](https://github.com/Mintplex-Labs/anything-llm)',
          '[emplacements de stockage d’AnythingLLM](https://docs.anythingllm.com/installation-desktop/storage)',
          '[documentation LM Studio sur les documents](https://lmstudio.ai/docs/app/basics/rag)',
          '[politique de confidentialité de LM Studio](https://lmstudio.ai/app-privacy)',
          '[conditions d’utilisation de LM Studio](https://lmstudio.ai/app-terms)',
          '[journal des modifications de LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[réglages documents dans le code source de Jan](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[fichier de licence de Jan](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[analyseur de documents dans le code source de Jan](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[extension llama.cpp dans le code source de Jan (modèle d’embedding de repli)](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[page de confidentialité de Jan](https://docs.jan.ai/desktop/privacy)',
          '[versions de Jan](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Meilleures applications d’IA locale avec RAG intégré : 3 choix pour discuter avec vos fichiers',
      description: 'AnythingLLM, LM Studio et Jan comparés sur la discussion avec documents : formats, OCR, confidentialité et licences, d’après la documentation et le code source.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/fr/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'fr'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan (application IA locale)',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: 'Chat documents locaux',
        },
        {
          '@type': 'Thing',
          name: 'RAG intégré',
        },
      ],
      inLanguage: 'fr',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Applications IA locales de bureau avec RAG intégré',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: 'Discussion avec documents, espaces de travail, OCR intégré et nombreux formats. Licence MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'Joindre PDF, DOCX ou TXT ; les longs documents passent par le RAG. Propriétaire.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: 'Pièces jointes intégrées avec récupération réglable. Apache 2.0.',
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
          item: 'https://www.promptquorum.com/fr/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Meilleures applications d’IA locale avec RAG intégré',
          item: 'https://www.promptquorum.com/fr/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: '内蔵RAG対応のローカルAIアプリおすすめ3選：ファイルとチャット（ベクトルDB不要）',
    seoTitle: '内蔵RAGアプリおすすめ3選：ローカルでPDFチャット',
    metaDescription: '内蔵RAG対応のローカルAIアプリおすすめ3選。AnythingLLM、Jan、LM Studioを対応形式・OCR・プライバシー・ライセンスで比較。PDFとチャット、Python不要です。',
    twitterDescription: 'AnythingLLM、Jan、LM StudioはPC上で文書とチャットできます。対応形式、OCR、利用データ、ライセンスを比較します。',
    readTime: '8分で読める',
    educationalLevel: 'Beginner',
    primaryTerm: '内蔵RAG対応ローカルAIアプリ',
    leadAnswerBlock: '**AnythingLLM、LM Studio、Janは内蔵RAGを備えたローカルAIアプリで、ローカルモデルを使えばベクトルDBやPythonを準備せずに、手元のPCでPDFとチャットできます。AnythingLLMは対応形式が最も広く、スキャンPDFも読めます。**',
    quickAnswerTop: {
      ja: {
        question: 'PDFとチャットできるRAG内蔵のローカルAIアプリはどれですか？',
        answer: '対応形式の広さ、スキャンPDF、繰り返し使えるワークスペースが必要ならAnythingLLM。PDFやWord、テキストについてすぐ質問したいならLM Studio。チャンクサイズや取得件数を調整できるオープンソースアプリがよければJanです。ローカルモデルを使う場合、3つとも文書はローカルで処理されます。',
        bullets: [
          'AnythingLLM：MITライセンス、OCR内蔵、文書を保持するワークスペース',
          'LM Studio：プロプライエタリ。PDF・DOCX・TXTをチャットに直接添付',
          'Jan：Apache 2.0、添付機能を内蔵、検索設定を変更可能',
          '自分の文書で試し、引用された箇所を必ず確認する',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: '重要ポイント',
        anchor: '#key-takeaways',
      },
      {
        label: '比較表',
        anchor: '#comparison-table',
      },
      {
        label: 'どれを選ぶか',
        anchor: '#which-one',
      },
      {
        label: '比較の方法',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan RAG',
        anchor: '#jan',
      },
      {
        label: '確認用の質問',
        anchor: '#test-questions',
      },
      {
        label: '引用の確認',
        anchor: '#citations',
      },
      {
        label: '大きな文書',
        anchor: '#large-files',
      },
      {
        label: '内蔵RAGの限界',
        anchor: '#outgrow',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連資料',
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
        items: [
          '**AnythingLLM**はPDF、Officeファイル、EPUB、テキスト、Webページ、音声、画像に対応し、文字情報のないPDFにはOCRをかけます。',
          '**LM Studio**は準備がほとんど要りません。短い文書は全文がモデルに渡り、長い文書はRAGで検索されます。',
          '**Jan**は文書添付を内蔵し、PDF、Office、CSV、HTMLを読めます。チャンクサイズ、オーバーラップ、Top-Kを変更できます。',
          '**データの扱いは異なります：** LM Studioはテレメトリなしと表明、Janは収集前に同意を求め、AnythingLLMは匿名の利用イベントを収集します（無効化可能）。',
          '**ローカル処理＝法令遵守ではありません：** 手元で処理することは助けになりますが、それだけで個人情報保護法や守秘義務を満たすわけではありません。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'AnythingLLM・LM Studio・Jan の違い（2026）',
        content: '各プロジェクトのドキュメントとソースコードに基づくまとめです。速度や精度のベンチマークではありません。',
        columns: [
          'アプリ',
          '対応形式',
          'スキャンPDF',
          'ライセンス',
          '利用データ',
        ],
        rows: [
          {
            'アプリ': '[AnythingLLM](https://anythingllm.com)',
            '対応形式': 'PDF, DOCX, PPTX, XLSX, EPUB, TXT, MD ほか',
            'スキャンPDF': 'OCR内蔵',
            'ライセンス': 'MIT',
            '利用データ': '匿名・停止可能',
          },
          {
            'アプリ': '[LM Studio](https://lmstudio.ai)',
            '対応形式': 'PDF, DOCX, TXT',
            'スキャンPDF': 'OCRの記載なし',
            'ライセンス': 'プロプライエタリ',
            '利用データ': 'テレメトリなし（公称）',
          },
          {
            'アプリ': '[Jan](https://jan.ai)',
            '対応形式': 'PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, MD',
            'スキャンPDF': 'OCR未対応（Janのパーサーによる）',
            'ライセンス': 'Apache 2.0',
            '利用データ': '分析は同意制',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '最新リリース：AnythingLLM 1.21.0（2026年12月11日）、LM Studio 0.4.32（2026年12月19日）、Jan 0.8.8（2026年10月28日）。',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'どれを選ぶべきか',
        content: [
          '**まずファイル形式で、次に同じ文書を何度使うかで選びます。**',
          '**端末別のリスト：** Mac、Windows、Androidにはそれぞれ専用リストがあります。[Mac向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-mac)、[Windows向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-windows)、[Android向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-android)。',
        ],
        columns: [
          '状況',
          'おすすめ',
        ],
        rows: [
          {
            '状況': 'PDF1つに今すぐ質問したい',
            'おすすめ': 'LM Studio',
          },
          {
            '状況': '同じフォルダを何度も検索する',
            'おすすめ': 'AnythingLLM',
          },
          {
            '状況': 'スキャンPDFやページの写真',
            'おすすめ': 'AnythingLLM',
          },
          {
            '状況': 'EPUB、Webページ、音声',
            'おすすめ': 'AnythingLLM',
          },
          {
            '状況': '表計算を読み、分析は同意制がよい',
            'おすすめ': 'Jan',
          },
          {
            '状況': 'チャンクサイズとTop-Kを調整したい',
            'おすすめ': 'Jan',
          },
          {
            '状況': 'オープンソースが必須',
            'おすすめ': 'Jan または AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: 'この比較の方法',
        content: '**これは実機テストではなく、資料に基づく比較です。** 3つのプロジェクトの公式ドキュメント、プライバシーページ、公開ソースコードを確認しました。速度、メモリ使用量、回答精度は測定していないため、点数は付けていません。',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM：対応形式が最も広い',
        content: '**AnythingLLMは文書をワークスペースで管理し、複数の会話で同じファイルを使えます。** スレッドに添付（全文）するか、ワークスペースに埋め込む（RAG）かを選べます。',
        items: [
          '**インストール：** [anythingllm.com](https://anythingllm.com)からmacOS・Windows・Linux向けのデスクトップ版を入手します。',
          '**対応形式：** PDF、DOCX、PPTX、XLSX、ODT、ODP、EPUB、TXT、MD、HTML、CSV、JSON、MBOX、画像、文字起こしされる音声・動画。',
          '**スキャンPDF：** 文字がないPDFにはOCRを実行します。既定のOCR言語は英語のため、日本語の結果は確認してください。',
          '**埋め込みモデル：** 既定はall-MiniLM-L6-v2で、モデル一覧では英語向けとされています。多言語モデル、Ollama、LM Studio、LocalAI、クラウドに変更でき、変更後は再埋め込みが必要です。',
          '**検索：** 既定で4件の抜粋をモデルに渡し、チャンクは1,000文字です。',
          '**利用データ：** 匿名テレメトリは既定で有効です。設定のPrivacyで停止できます。',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'プロジェクトごとにワークスペースを作りましょう。埋め込んだ文書は全スレッドで使え、Docker版のマルチユーザー環境では権限のある全員が利用できます。',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio：添付して質問するだけ',
        content: '**LM Studioは文書をチャットに添付して質問するだけです。** [公式ドキュメント](https://lmstudio.ai/docs/app/basics/rag)によると、コンテキストに収まるファイルは全文が追加され、非常に長いファイルはRAGで処理されます。',
        items: [
          '**インストール：** [lmstudio.ai](https://lmstudio.ai)からmacOS・Windows・Linux版を入手します。',
          '**対応形式：** ドキュメントに記載があるのは.pdf、.docx、.txtです。',
          '**範囲：** 添付は追加したチャットに属します。',
          '**質問のコツ：** 質問にできるだけ文脈を含めるよう推奨されています。',
          '**プライバシー：** [プライバシーポリシー](https://lmstudio.ai/app-privacy)では、テレメトリはなく、ローカルのチャットや文書は送信されないとされています。更新確認やモデル検索では同社サーバーに接続します。',
          '**クラウド：** 有料のクラウドサービスもあり、利用する場合はプロンプトと添付ファイルが送信されます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '同社は別アプリのエージェント「LM Studio Bionic」も公開しています。ここではデスクトップ版LM Studioを扱います。',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan RAG：調整できるオープンソース',
        content: '**Janは文書添付を内蔵しており、別の拡張機能を入れる必要はありません。** 短いファイルは全文がチャットに入り、長いものは分割してローカルで埋め込まれます。',
        items: [
          '**インストール：** [jan.ai](https://jan.ai)からmacOS・Windows・Linux版を入手します。',
          '**対応形式：** PDF、DOCX、PPTX、XLSX、CSV、HTML、TXT、Markdownなど。',
          '**サイズ上限：** 既定は1文書100 MB、最大200 MB。',
          '**検索設定：** 既定はチャンク512文字、重なり64文字、Top-K 3で、すべて変更できます。',
          '**埋め込みモデル：** 未設定の場合、Janはall-MiniLM-L6-v2を代わりに使い、未取得ならダウンロードします。',
          '**利用データ：** [プライバシーページ](https://docs.jan.ai/desktop/privacy)によると、同意するまで何も収集されません。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '長い文書で情報が漏れる場合は、Top-Kかチャンクサイズを増やします。取得量を増やすと大きなコンテキストが必要です。',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: '文書チャットが機能するか確認する質問',
        content: '**内容をよく知っている文書で、各アプリに同じ5つの質問をします。**',
        columns: [
          '確認項目',
          '質問例',
          '良い回答',
        ],
        rows: [
          {
            '確認項目': '単一の事実',
            '質問例': 'この契約の解約予告期間は？',
            '良い回答': '数値と条項を示す',
          },
          {
            '確認項目': '正確な引用',
            '質問例': '解約に関する文を引用して。',
            '良い回答': '原文と一字一句同じ',
          },
          {
            '確認項目': '複数箇所',
            '質問例': 'AとBの両方を扱う章は？',
            '良い回答': 'すべての章を挙げる',
          },
          {
            '確認項目': '矛盾',
            '質問例': '価格の記述に矛盾はある？',
            '良い回答': '両方の箇所を示す',
          },
          {
            '確認項目': '存在しない情報',
            '質問例': '文書にないことを聞く。',
            '良い回答': '記載がないと答える',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: '引用はどう確認するか',
        content: '**引用は確認すべき手がかりであり、証拠ではありません。** 検索が誤った箇所を選ぶことも、モデルが正しい箇所を読み違えることもあります。',
        items: [
          '**箇所を開く：** AnythingLLMは回答の出典を表示します。開いて読んでください。',
          '**原本を検索：** ファイル名しか示されない場合は、引用された語句を原本で検索します。',
          '**全文モード：** 短いファイルが全文で渡る場合、確認できる抜粋がないことがあります。',
          '**重要な用途：** 法律・医療・金融に関する内容は人が原典で確認します。',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: '大きな文書はどうなるか',
        content: '**文書がコンテキストに収まらない場合、3つとも検索方式を使うか提案します。** 確認した資料には、信頼できる最大文書数の記載はありませんでした。',
        items: [
          '**AnythingLLM：** 添付がコンテキストを超える場合、埋め込みを提案します。',
          '**LM Studio：** 非常に長い文書は自動的にRAGになります。',
          '**Jan：** Autoモードではコンテキストの75％未満なら全文、超える場合は埋め込みます。',
          '**要約は苦手：** 検索で得られるのは一部の抜粋です。章ごとに要約してください。',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: '内蔵RAGでは足りなくなるとき',
        content: '**複数人で同じ文書を使う場合や、より細かい制御が必要な場合はサーバー構成に移ります。**',
        items: [
          '**チーム利用：** AnythingLLMのマルチユーザーと権限管理はDocker版です。',
          '**独自のチャンク分割：** LlamaIndexやLangChainで構築します。',
          '**複数ソースの横断検索：** Qdrantやpgvectorなどの共通ベクトルDBを使います。',
          '**API利用：** Docker版AnythingLLMやOpen WebUIを運用します。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'PDFと表計算ファイルを索引化できるデスクトップツールは？',
            a: 'AnythingLLMはPDFとXLSX、JanはPDF、XLSX、CSVに対応します。LM Studioのドキュメントに記載された添付形式はPDF、DOCX、TXTのみです。大きな表は分割で見出しと値が離れることがあるため、結果を確認してください。',
          },
          {
            q: 'スキャンしたPDFは読めますか？',
            a: 'AnythingLLMは文字がないPDFに自動でOCRを実行します。LM StudioにはOCRの記載が見当たらず、Janの文書解析はOCRが未対応と表示します。OCRmyPDFなどで先にテキスト層を追加してください。',
          },
          {
            q: 'オフラインで使えますか？',
            a: 'はい。アプリ、チャットモデル、必要に応じて埋め込みモデルやOCRデータをダウンロードした後は使えます。ダウンロード、更新確認、Webページの取り込みには接続が必要です。',
          },
          {
            q: '文書はPCの外に送られますか？',
            a: 'ローカルモデルとローカル埋め込みを使う場合、処理はPC内です。クラウドのモデルやサービスを接続すると変わります。利用統計は別の話なので、各アプリの設定を確認してください。',
          },
          {
            q: '医療や法務の機密文書に使えますか？',
            a: 'ローカル処理はデータに触れる相手を減らしますが、それだけで個人情報保護法や守秘義務、HIPAAへの対応にはなりません。ディスク暗号化、アクセス管理、保存期間のルール、組織では担当部門の承認が必要です。これは法的助言ではありません。',
          },
          {
            q: '何件の文書を読み込めますか？',
            a: '確認した資料に固定の上限はありませんでした。メモリ、ディスク、埋め込みモデル、文書の長さに左右されます。少しずつ追加して検索結果を確かめてください。',
          },
          {
            q: 'AnythingLLMの文書はどこに保存されますか？',
            a: '公式ドキュメントによると、macOSは~/Library/Application Support/anythingllm-desktop/storage、Windowsは%APPDATA%\\anythingllm-desktop\\storage、Linuxは~/.config/anythingllm-desktop/storageです。',
          },
          {
            q: '回答に出典は付きますか？',
            a: 'AnythingLLMはチャット内に出典を表示します。Janには返す引用数を制限する設定があります。LM Studioの文書チャットの説明には引用機能の記載がないため、該当箇所を引用させて確認してください。',
          },
          {
            q: '埋め込みモデルは変更できますか？',
            a: 'AnythingLLMは変更できますが、文書の再埋め込みが必要です。Janはローカルの埋め込みモデルを使い、未設定の場合はall-MiniLM-L6-v2を代わりに使って、未取得ならダウンロードします。LM Studioの文書チャットの説明には選択方法がありません。',
          },
          {
            q: '無料で使えますか？',
            a: 'AnythingLLM（MIT）とJan（Apache 2.0）はオープンソースです。LM Studioはプロプライエタリで、利用規約は個人利用と社内業務利用を認め、一部機能は有料の場合があるとしています。',
          },
          {
            q: 'Mac・Windows・Androidで使える、文書とチャットできるローカルアプリは？',
            a: 'このページではデスクトップアプリ3つを比較しています。端末ごとに選ぶ場合は、プラットフォーム別の専用リストがあり、スマホ向けアプリも含まれます：[Mac向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-mac)、[Windows向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-windows)、[Android向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-android)。対応OSやファイル形式は各リストで確認できます。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連資料',
        items: [
          '[AnythingLLM・PrivateGPT・Open WebUI比較](/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag)：サーバー型のRAGツール。',
          '[PDF向けローカルRAGの構築手順](/ja/power-local-llm/local-rag-on-your-pdfs-step-by-step)：OllamaとAnythingLLMのチュートリアル。',
          '[ローカルRAG向け埋め込みモデル](/ja/power-local-llm/best-embedding-models-local-rag)：検索品質を高めたい場合。',
          '[LM Studio・Jan・GPT4All比較](/ja/power-local-llm/lm-studio-vs-jan-vs-gpt4all)：文書チャット以外の比較。',
          '[1,000件以上のPDFとローカルでチャット](/ja/power-local-llm/chat-with-1000-pdfs-locally)：大規模な文書向け。',
          '[RAGの解説](/ja/prompt-engineering/rag-explained)：検索拡張の仕組み。',
          '[Mac向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-mac)：Macでファイルに質問するための別リスト。',
          '[Windows向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-windows)：PCでファイルに質問するための別リスト。',
          '[Android向けローカルAIドキュメントチャットアプリおすすめ8選](/ja/power-local-llm/best-local-chat-with-documents-apps-for-android)：スマホでファイルに質問するための別リスト。',
          '[ローカル知識・検索ツール比較](/ja/power-local-llm/local-llm-knowledge-retrieval-compared)：文書チャットアプリ、RAGフレームワーク、検索バックエンドを比べるガイド。',
          '[ローカルRAGツールおすすめ10選](/ja/local-llms/best-local-rag-tools)：チャットアプリからフレームワーク、検索バックエンドまで扱うローカルRAGツールのリスト。',
          '[Power Local LLMハブ](/ja/power-local-llm)：すべてのガイド。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[AnythingLLMのソースコード（対応形式）](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[AnythingLLMのソースコード（Webページの取り込み）](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[AnythingLLMのソースコード（OCRローダー）](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[AnythingLLMのソースコード（ワークスペースの既定値・抜粋の件数）](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[AnythingLLMのソースコード（テキスト分割の既定値・チャンクサイズ）](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[AnythingLLMドキュメント：添付と埋め込み](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[AnythingLLMのREADME（テレメトリを含む）](https://github.com/Mintplex-Labs/anything-llm)',
          '[AnythingLLMの保存場所](https://docs.anythingllm.com/installation-desktop/storage)',
          '[LM Studioドキュメント：文書とのチャット](https://lmstudio.ai/docs/app/basics/rag)',
          '[LM Studioのプライバシーポリシー](https://lmstudio.ai/app-privacy)',
          '[LM Studioの利用規約](https://lmstudio.ai/app-terms)',
          '[LM Studioの変更履歴](https://lmstudio.ai/changelog/lmstudio)',
          '[Janのソースコード（文書設定）](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[Janのライセンスファイル](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Janのソースコード（文書パーサー）](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[Janのソースコード（llama.cpp拡張・予備の埋め込みモデル）](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[Janのプライバシーページ](https://docs.jan.ai/desktop/privacy)',
          '[Janのリリース](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '内蔵RAG対応のローカルAIアプリおすすめ3選：ファイルとチャット（ベクトルDB不要）',
      description: 'AnythingLLM、LM Studio、Janの内蔵文書チャットを、公式ドキュメントとソースコードに基づき対応形式・OCR・プライバシー・ライセンスで比較します。',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/ja/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'ja'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan（ローカル AI アプリ）',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: 'ローカル ドキュメント チャット',
        },
        {
          '@type': 'Thing',
          name: '内蔵 RAG',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      inLanguage: 'ja',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'RAG内蔵のローカルAIデスクトップアプリ',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: 'ワークスペース、内蔵OCR、幅広い形式に対応する文書チャット。MITライセンス。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'PDF・DOCX・TXTをチャットに添付。長い文書はRAGで検索。プロプライエタリ。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: '検索設定を調整できる文書添付を内蔵。Apache 2.0。',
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
          item: 'https://www.promptquorum.com/ja/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '内蔵RAG対応のローカルAIアプリおすすめ3選',
          item: 'https://www.promptquorum.com/ja/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: '内置RAG的本地AI应用推荐：3款可与文件聊天的应用（无需向量数据库）',
    seoTitle: '内置RAG应用推荐3款：本地与PDF对话，无需向量数据库',
    metaDescription: '推荐3款内置RAG的本地AI应用：从文件格式、OCR、隐私和许可证对比AnythingLLM、LM Studio与Jan。在自己的电脑上与PDF对话，无需Python。',
    twitterDescription: 'AnythingLLM、LM Studio和Jan都能在本机与文档对话。对比文件格式、OCR、使用数据和许可证。',
    readTime: '阅读约8分钟',
    educationalLevel: 'Beginner',
    primaryTerm: '内置RAG的本地AI应用',
    leadAnswerBlock: '**AnythingLLM、LM Studio和Jan是内置RAG的本地AI应用：使用本地模型时，无需配置向量数据库或Python，即可在自己的电脑上与PDF对话。AnythingLLM支持的格式最多，也能读取扫描版PDF。**',
    quickAnswerTop: {
      zh: {
        question: '哪款本地AI应用内置RAG，可以与PDF对话？',
        answer: '需要最广的格式支持、扫描版PDF和可复用的工作区，选AnythingLLM。想快速询问一个PDF、Word或文本文件，选LM Studio。想要可调整分块大小和检索段落数的开源应用，选Jan。使用本地模型时，三款都在本机处理文档。',
        bullets: [
          'AnythingLLM：MIT许可证，内置OCR，工作区长期保存文档',
          'LM Studio：专有软件，PDF、DOCX、TXT直接附到对话',
          'Jan：Apache 2.0，内置附件功能，检索参数可调',
          '用自己的文档测试，并核对引用的原文',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '对比表',
        anchor: '#comparison-table',
      },
      {
        label: '该选哪一个',
        anchor: '#which-one',
      },
      {
        label: '对比方法',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan',
        anchor: '#jan',
      },
      {
        label: '测试问题',
        anchor: '#test-questions',
      },
      {
        label: '核对引用',
        anchor: '#citations',
      },
      {
        label: '大型文档',
        anchor: '#large-files',
      },
      {
        label: '何时升级方案',
        anchor: '#outgrow',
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
        label: '资料来源',
        anchor: '#sources',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM**可读取PDF、Office文件、EPUB、文本、网页、音频和图片，对没有文字层的PDF执行OCR。',
          '**LM Studio**几乎无需设置：短文档全文交给模型，长文档用RAG检索。',
          '**Jan**内置文档附件，支持PDF、Office、CSV和HTML，可修改分块大小、重叠量和Top-K。',
          '**数据处理方式不同：** LM Studio声明没有遥测，Jan收集前征求同意，AnythingLLM收集可关闭的匿名使用事件。',
          '**本地不等于合规：** 在本机处理有帮助，但仅凭这一点并不满足数据保护法规或保密义务。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '2026年AnythingLLM、LM Studio与Jan有何区别？',
        content: '下表总结各项目文档和源代码中的内容，并非速度或准确率测试。',
        columns: [
          '应用',
          '文件格式',
          '扫描版PDF',
          '许可证',
          '使用数据',
        ],
        rows: [
          {
            '应用': '[AnythingLLM](https://anythingllm.com)',
            '文件格式': 'PDF、DOCX、PPTX、XLSX、EPUB、TXT、MD等',
            '扫描版PDF': '内置OCR',
            '许可证': 'MIT',
            '使用数据': '匿名，可关闭',
          },
          {
            '应用': '[LM Studio](https://lmstudio.ai)',
            '文件格式': 'PDF、DOCX、TXT',
            '扫描版PDF': '文档未提及OCR',
            '许可证': '专有',
            '使用数据': '无遥测（厂商声明）',
          },
          {
            '应用': '[Jan](https://jan.ai)',
            '文件格式': 'PDF、DOCX、PPTX、XLSX、CSV、HTML、TXT、MD',
            '扫描版PDF': '暂不支持OCR（据Jan解析器）',
            '许可证': 'Apache 2.0',
            '使用数据': '分析需同意',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '最新版本发布日期：AnythingLLM 1.21.0为2026年12月11日；LM Studio 0.4.32为2026年12月19日；Jan 0.8.8为2026年10月28日。',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '应该选哪一个？',
        content: [
          '**先看文件格式，再看是否反复使用同一批文档。**',
          '**按设备查看更多推荐：** Mac、Windows和安卓各有一份专门的列表：[Mac 本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-mac)、[Windows 本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-windows)和[安卓本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-android)。',
        ],
        columns: [
          '你的情况',
          '推荐',
        ],
        rows: [
          {
            '你的情况': '一个PDF，想快速提问',
            '推荐': 'LM Studio',
          },
          {
            '你的情况': '需要反复查询的文件夹',
            '推荐': 'AnythingLLM',
          },
          {
            '你的情况': '扫描版PDF或页面照片',
            '推荐': 'AnythingLLM',
          },
          {
            '你的情况': 'EPUB电子书、网页或录音',
            '推荐': 'AnythingLLM',
          },
          {
            '你的情况': '读表格且希望分析需同意',
            '推荐': 'Jan',
          },
          {
            '你的情况': '想调整分块和Top-K',
            '推荐': 'Jan',
          },
          {
            '你的情况': '必须使用开源软件',
            '推荐': 'Jan 或 AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: '本次对比的方法',
        content: '**这是基于资料的对比，不是实机测试。** 我们阅读了三个项目的官方文档、隐私页面和公开源代码。没有测量速度、内存占用或回答准确率，因此本页不给这些项目打分。',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM：格式支持最广',
        content: '**AnythingLLM用工作区管理文档，同一批文件可在多个对话中使用。** 你可以把文件附到某个会话（全文），或嵌入工作区（RAG）。',
        items: [
          '**安装：** 从[anythingllm.com](https://anythingllm.com)下载macOS、Windows或Linux桌面版。',
          '**格式：** PDF、DOCX、PPTX、XLSX、ODT、ODP、EPUB、TXT、MD、HTML、CSV、JSON、MBOX、图片，以及可转写的音频和视频。',
          '**扫描版PDF：** 若PDF没有文字，会执行OCR。OCR默认语言是英语，中文结果请核对。',
          '**嵌入模型：** 默认all-MiniLM-L6-v2，模型列表标注为英语。中文资料可换用多语言模型，也可用Ollama、LM Studio、LocalAI或云服务；更换后需重新嵌入。',
          '**检索：** 默认向模型提供4个片段，分块为1,000字符。',
          '**使用数据：** 匿名遥测默认开启，可在设置的Privacy中关闭。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '每个项目建一个工作区。嵌入的文档对该工作区的所有会话可见，在Docker多用户模式下对所有有权限的用户可见。',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio：附上文件即可提问',
        content: '**在LM Studio中把文档附到对话即可提问。** 根据[官方文档](https://lmstudio.ai/docs/app/basics/rag)，能放进模型上下文的文件会全文加入，很长的文件则用RAG处理。',
        items: [
          '**安装：** 从[lmstudio.ai](https://lmstudio.ai)下载macOS、Windows或Linux版。',
          '**格式：** 文档列出.pdf、.docx和.txt。表格和电子书需先转换。',
          '**范围：** 附件属于添加它的那个对话。',
          '**提问技巧：** 官方建议在问题中提供尽可能多的上下文。',
          '**隐私：** [隐私政策](https://lmstudio.ai/app-privacy)称应用没有遥测，本地对话和文档不会传输。检查更新和搜索模型会连接公司服务器。',
          '**云服务：** LM Studio也提供付费云服务；使用时，提示词和附件会发送到云端处理。',
        ],
        callouts: [
          {
            type: 'note',
            text: '该公司还发布了独立的智能体应用LM Studio Bionic。本节讨论的是LM Studio桌面应用。',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan：可调检索的开源应用',
        content: '**Jan内置文档附件功能，无需另装扩展。** 短文件全文加入对话，较长的文件会分块并在本地嵌入。',
        items: [
          '**安装：** 从[jan.ai](https://jan.ai)下载macOS、Windows或Linux版。',
          '**格式：** PDF、DOCX、PPTX、XLSX、CSV、HTML、TXT、Markdown及其他文本文件。',
          '**大小限制：** 默认单个文档100 MB，最高可调到200 MB。',
          '**检索参数：** 默认分块512字符、重叠64字符、Top-K 3，均可修改。',
          '**嵌入模型：** 未设置时，Jan会改用all-MiniLM-L6-v2，若尚未下载则会下载。',
          '**使用数据：** 根据Jan的[隐私页面](https://docs.jan.ai/desktop/privacy)，未经同意不收集任何数据。',
        ],
        callouts: [
          {
            type: 'tip',
            text: '如果Jan遗漏长文档中的信息，请调高Top-K或分块大小。检索文本越多，需要的上下文窗口越大。',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: '用哪些问题检验文档对话？',
        content: '**选一份你熟悉的文档，在每款应用中问同样的五个问题。**',
        columns: [
          '检查项',
          '提问',
          '合格回答',
        ],
        rows: [
          {
            '检查项': '单一事实',
            '提问': '合同的提前通知期是多久？',
            '合格回答': '给出数字和条款',
          },
          {
            '检查项': '原文引用',
            '提问': '引用关于解约的那句话。',
            '合格回答': '与原文逐字一致',
          },
          {
            '检查项': '多处信息',
            '提问': '哪些章节同时提到A和B？',
            '合格回答': '列出全部章节',
          },
          {
            '检查项': '矛盾检查',
            '提问': '文档中的价格是否自相矛盾？',
            '合格回答': '展示两处原文',
          },
          {
            '检查项': '不存在的信息',
            '提问': '问一个文件中没有的内容。',
            '合格回答': '说明文档未提及',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: '如何核对引用？',
        content: '**引用只是核查线索，不是证据。** 检索可能选错段落，本地模型也可能读错正确的段落。',
        items: [
          '**打开原文段落：** AnythingLLM会显示回答来源，请打开阅读。',
          '**在原件中搜索：** 若应用只给出文件名，请在原件中搜索引用的词句。',
          '**注意全文模式：** 短文件全文加入时，可能没有单独的检索段落可查。',
          '**高风险用途：** 法律、医疗、财务内容须由人对照原文核实。',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: '大型文档会怎样处理？',
        content: '**当文档超出上下文时，三款应用都会使用或提供检索方式。** 我们查阅的资料中没有可靠的文档数量上限。',
        items: [
          '**AnythingLLM：** 附件超出上下文窗口时，会提示改为嵌入。',
          '**LM Studio：** 很长的文档自动使用RAG。',
          '**Jan：** Auto模式下，低于上下文75%的文件直接插入，否则做嵌入。',
          '**总结较难：** 检索只返回少量段落，请分章节总结。',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: '何时需要超越内置RAG？',
        content: '**当多人需要同一批文档，或需要更细的控制时，改用服务器方案。**',
        items: [
          '**团队访问：** AnythingLLM的多用户和权限功能在Docker版中。',
          '**自定义分块：** 用LlamaIndex或LangChain搭建流程。',
          '**跨来源检索：** 使用Qdrant或PostgreSQL加pgvector等统一向量库。',
          '**给自有软件提供API：** 运行Docker版AnythingLLM或Open WebUI。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '哪款桌面工具能为本地AI索引PDF和表格？',
            a: 'AnythingLLM支持PDF和XLSX，Jan支持PDF、XLSX和CSV。LM Studio文档中列出的附件格式只有PDF、DOCX和TXT。大表格分块后数值可能与表头分离，请仔细核对。',
          },
          {
            q: '能读取扫描版PDF吗？',
            a: '当PDF没有文字时，AnythingLLM会自动执行OCR。我们未在LM Studio文档中发现OCR，Jan的解析代码则提示暂不支持OCR，请先用OCRmyPDF等工具添加文字层。',
          },
          {
            q: '可以离线使用吗？',
            a: '可以，前提是已下载应用、对话模型，以及需要时的嵌入模型或OCR语言数据。下载、检查更新和导入网页需要联网。',
          },
          {
            q: '文档会离开我的电脑吗？',
            a: '使用本地模型和本地嵌入时，处理在本机完成。若连接云端模型或服务则不同。使用统计是另一回事，请检查各应用的隐私设置。',
          },
          {
            q: '能用于敏感的医疗或法律文件吗？',
            a: '本地处理减少了能接触数据的一方，但并不意味着符合《个人信息保护法》《数据安全法》、HIPAA或保密义务。仍需磁盘加密、访问控制、保存期限规则，机构还需合规部门批准。本文不构成法律意见。',
          },
          {
            q: '能加载多少文档？',
            a: '查阅的资料中没有固定上限，取决于内存、磁盘、嵌入模型和文档长度。建议分批添加并测试检索效果。',
          },
          {
            q: 'AnythingLLM把文档存在哪里？',
            a: '据官方文档：macOS为~/Library/Application Support/anythingllm-desktop/storage，Windows为%APPDATA%\\anythingllm-desktop\\storage，Linux为~/.config/anythingllm-desktop/storage。',
          },
          {
            q: '回答会标注来源吗？',
            a: 'AnythingLLM在对话中显示来源。Jan有限制返回引用数量的设置。LM Studio的文档对话页面未描述引用功能，可让模型引用原文后自行核对。',
          },
          {
            q: '能更换嵌入模型吗？',
            a: 'AnythingLLM可以，之后需重新嵌入文档。Jan使用本地嵌入模型；未设置时会改用all-MiniLM-L6-v2，若尚未下载则会下载。LM Studio的相关页面未说明如何选择。',
          },
          {
            q: '这些应用免费吗？',
            a: 'AnythingLLM（MIT）和Jan（Apache 2.0）是开源软件。LM Studio是专有软件；条款允许个人和企业内部使用，并说明部分功能可能收费。',
          },
          {
            q: '哪些本地文档对话应用可在Mac、Windows或安卓上使用？',
            a: '本页对比3款桌面应用。如果想按设备挑选，每个平台都有自己的列表，其中也有手机应用：[Mac 本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-mac)、[Windows 本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-windows)和[安卓本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-android)。可在各列表中查看应用支持的操作系统和文件格式。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[AnythingLLM、PrivateGPT与Open WebUI对比](/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag)：服务器型RAG工具。',
          '[分步搭建PDF本地RAG](/zh/power-local-llm/local-rag-on-your-pdfs-step-by-step)：Ollama与AnythingLLM教程。',
          '[本地RAG的嵌入模型](/zh/power-local-llm/best-embedding-models-local-rag)：提升检索质量。',
          '[LM Studio、Jan与GPT4All对比](/zh/power-local-llm/lm-studio-vs-jan-vs-gpt4all)：文档对话之外的比较。',
          '[本地与1,000多个PDF对话](/zh/power-local-llm/chat-with-1000-pdfs-locally)：面向大型资料库。',
          '[RAG原理](/zh/prompt-engineering/rag-explained)：检索如何工作。',
          '[Mac 本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-mac)：另一份专门用于在Mac上向文件提问的列表。',
          '[Windows 本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-windows)：另一份专门用于在电脑上向文件提问的列表。',
          '[安卓本地 AI 文档对话应用推荐](/zh/power-local-llm/best-local-chat-with-documents-apps-for-android)：另一份专门用于在手机上向文件提问的列表。',
          '[本地知识与检索工具对比](/zh/power-local-llm/local-llm-knowledge-retrieval-compared)：对比文档对话应用、RAG框架和搜索后端的指南。',
          '[本地RAG工具推荐](/zh/local-llms/best-local-rag-tools)：涵盖聊天应用、框架和搜索后端的本地RAG工具列表。',
          '[Power Local LLM专题](/zh/power-local-llm)：全部指南。',
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[AnythingLLM源代码中的文件格式](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[AnythingLLM源代码中的网页导入](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[AnythingLLM源代码中的OCR加载器](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[AnythingLLM源代码中的工作区默认值（片段数量）](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[AnythingLLM源代码中的文本切分默认值（分块大小）](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[AnythingLLM文档：附加与嵌入](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[AnythingLLM README（含遥测说明）](https://github.com/Mintplex-Labs/anything-llm)',
          '[AnythingLLM存储位置](https://docs.anythingllm.com/installation-desktop/storage)',
          '[LM Studio文档：与文档对话](https://lmstudio.ai/docs/app/basics/rag)',
          '[LM Studio隐私政策](https://lmstudio.ai/app-privacy)',
          '[LM Studio使用条款](https://lmstudio.ai/app-terms)',
          '[LM Studio更新日志](https://lmstudio.ai/changelog/lmstudio)',
          '[Jan源代码中的文档设置](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[Jan许可证文件](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan源代码中的文档解析器](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[Jan源代码中的llama.cpp扩展（备用嵌入模型）](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[Jan隐私页面](https://docs.jan.ai/desktop/privacy)',
          '[Jan版本发布](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '内置RAG的本地AI应用推荐：3款可与文件聊天的应用（无需向量数据库）',
      description: '依据官方文档和源代码，从文件格式、OCR、隐私和许可证对比AnythingLLM、LM Studio和Jan的内置文档对话。',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/zh/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'zh'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan（本地AI应用）',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: '本地文档聊天',
        },
        {
          '@type': 'Thing',
          name: '内置RAG',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      inLanguage: 'zh',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '内置RAG的本地AI桌面应用',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: '带工作区和内置OCR、支持多种格式的文档对话。MIT许可证。',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: '把PDF、DOCX或TXT附到对话，长文档用RAG检索。专有软件。',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: '内置文档附件，检索参数可调。Apache 2.0。',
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
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/zh/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '内置RAG的本地AI应用推荐',
          item: 'https://www.promptquorum.com/zh/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: 'Mejores apps de IA local con RAG integrado: 3 opciones para chatear con tus archivos',
    seoTitle: 'Mejores apps con RAG integrado: chatea con tus PDFs',
    metaDescription: 'Mejores apps de IA local con RAG integrado: AnythingLLM, LM Studio y Jan comparados en formatos, OCR, privacidad y licencias. Chatea con PDFs sin Python.',
    twitterDescription: 'AnythingLLM, LM Studio y Jan chatean con tus documentos en tu propio equipo. Formatos, OCR, telemetría y licencias comparados.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    audience: 'Principiantes y profesionales que quieren chatear con PDFs, contratos y notas en local sin configurar una base vectorial ni Python.',
    readTime: '8 min de lectura',
    educationalLevel: 'Beginner',
    primaryTerm: 'app de IA local con RAG integrado',
    targetKeywords: [
      'ia local chat con pdf',
      'app rag integrado',
      'lm studio rag',
      'jan extension documentos',
      'anythingllm rag integrado',
      'chat pdf sin internet',
    ],
    leadAnswerBlock: '**AnythingLLM, LM Studio y Jan son apps de IA local con RAG integrado: con un modelo local puedes chatear con tus PDFs en tu propio equipo, sin configurar una base de datos vectorial ni Python. AnythingLLM lee más formatos, incluidos PDFs escaneados.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué app de IA local tiene RAG integrado para chatear con PDFs?',
        answer: 'Elige AnythingLLM si necesitas más formatos, PDFs escaneados y espacios de trabajo reutilizables. Elige LM Studio para una pregunta rápida sobre un PDF, Word o archivo de texto. Elige Jan si quieres una app de código abierto en la que ajustar el tamaño de fragmento y el número de pasajes recuperados. Con un modelo local, las tres procesan los documentos en local.',
        bullets: [
          'AnythingLLM: licencia MIT, OCR integrado, espacios de trabajo que conservan documentos',
          'LM Studio: propietario, adjunta PDF, DOCX o TXT directamente al chat',
          'Jan: Apache 2.0, adjuntos integrados, ajustes de recuperación modificables',
          'Prueba cada app con tus documentos y verifica el pasaje citado',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Puntos clave',
        anchor: '#key-takeaways',
      },
      {
        label: 'Tabla comparativa',
        anchor: '#comparison-table',
      },
      {
        label: '¿Cuál elegir?',
        anchor: '#which-one',
      },
      {
        label: 'Cómo se hizo la comparación',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan',
        anchor: '#jan',
      },
      {
        label: 'Preguntas de prueba',
        anchor: '#test-questions',
      },
      {
        label: 'Verificar citas',
        anchor: '#citations',
      },
      {
        label: 'Documentos grandes',
        anchor: '#large-files',
      },
      {
        label: 'Cuándo dar el salto',
        anchor: '#outgrow',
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
        items: [
          '**AnythingLLM** lee PDF, archivos de Office, EPUB, texto, páginas web, audio e imágenes, y aplica OCR a los PDFs sin texto.',
          '**LM Studio** requiere muy poca configuración: adjunta un PDF, DOCX o TXT. Los documentos cortos se envían completos y los largos se consultan con RAG.',
          '**Jan** incluye adjuntos, lee PDF, Office, CSV y HTML, y permite cambiar tamaño de fragmento, solapamiento y Top-K.',
          '**La privacidad varía:** LM Studio declara no tener telemetría, Jan pide permiso antes de recopilar analíticas y AnythingLLM recopila eventos anónimos que puedes desactivar.',
          '**Local no significa conforme:** procesar archivos en tu equipo ayuda, pero por sí solo no cumple el RGPD ni el secreto profesional.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '¿En qué se diferencian AnythingLLM, LM Studio y Jan en 2026?',
        content: 'La tabla resume lo que cada proyecto documenta o incluye en su código. No es una prueba de velocidad ni de precisión.',
        columns: [
          'App',
          'Formatos',
          'PDFs escaneados',
          'Licencia',
          'Datos de uso',
        ],
        rows: [
          {
            App: '[AnythingLLM](https://anythingllm.com)',
            Formatos: 'PDF, DOCX, PPTX, XLSX, EPUB, TXT, MD y más',
            'PDFs escaneados': 'OCR integrado',
            Licencia: 'MIT',
            'Datos de uso': 'Anónimos, desactivables',
          },
          {
            App: '[LM Studio](https://lmstudio.ai)',
            Formatos: 'PDF, DOCX, TXT',
            'PDFs escaneados': 'Sin OCR documentado',
            Licencia: 'Propietaria',
            'Datos de uso': 'Sin telemetría (fabricante)',
          },
          {
            App: '[Jan](https://jan.ai)',
            Formatos: 'PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, MD',
            'PDFs escaneados': 'Sin OCR (aún no compatible, según el analizador de Jan)',
            Licencia: 'Apache 2.0',
            'Datos de uso': 'Analíticas opcionales',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Últimas versiones: AnythingLLM 1.21.0 el 11 de diciembre de 2026; LM Studio 0.4.32 el 19 de diciembre de 2026; Jan 0.8.8 el 28 de octubre de 2026.',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '¿Cuál deberías elegir?',
        content: [
          '**Decide primero por el formato de archivo y después por la frecuencia con que reutilizas los documentos.**',
          '**Más opciones para un dispositivo:** cada plataforma tiene su propia lista: [Mejores apps locales para chatear con documentos en Mac](/es/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Mejores apps locales para chatear con documentos en Windows](/es/power-local-llm/best-local-chat-with-documents-apps-for-windows) y [Mejores apps locales para chatear con documentos en Android](/es/power-local-llm/best-local-chat-with-documents-apps-for-android).',
        ],
        columns: [
          'Tu situación',
          'Elige',
        ],
        rows: [
          {
            'Tu situación': 'Un PDF y una pregunta rápida',
            Elige: 'LM Studio',
          },
          {
            'Tu situación': 'Una carpeta que consultas una y otra vez',
            Elige: 'AnythingLLM',
          },
          {
            'Tu situación': 'PDFs escaneados o fotos de páginas',
            Elige: 'AnythingLLM',
          },
          {
            'Tu situación': 'Libros EPUB, páginas web o audios',
            Elige: 'AnythingLLM',
          },
          {
            'Tu situación': 'Hojas de cálculo con analíticas opcionales',
            Elige: 'Jan',
          },
          {
            'Tu situación': 'Ajustar fragmentos y Top-K en una app de chat',
            Elige: 'Jan',
          },
          {
            'Tu situación': 'Exigen software de código abierto',
            Elige: 'Jan o AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: 'Cómo se hizo esta comparación',
        content: '**Es una comparación documental, no una prueba práctica.** Leímos la documentación oficial, las páginas de privacidad y el código público de los tres proyectos. No medimos velocidad, memoria ni precisión, así que esta página no puntúa esos aspectos.',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM: la mayor variedad de formatos',
        content: '**AnythingLLM organiza los documentos en espacios de trabajo, disponibles en varias conversaciones.** Puedes adjuntar un archivo a un hilo (texto completo) o incrustarlo en el espacio (RAG).',
        items: [
          '**Instalación:** app para macOS, Windows y Linux en [anythingllm.com](https://anythingllm.com).',
          '**Formatos:** PDF, DOCX, PPTX, XLSX, ODT, ODP, EPUB, TXT, MD, HTML, CSV, JSON, MBOX, imágenes y archivos de audio o vídeo que se transcriben.',
          '**PDFs escaneados:** si un PDF no tiene texto, aplica OCR. El idioma predeterminado es el inglés; revisa el resultado en documentos en español.',
          '**Modelo de embeddings:** por defecto all-MiniLM-L6-v2, marcado como inglés en su lista. Puedes elegir un modelo multilingüe, Ollama, LM Studio, LocalAI o un proveedor en la nube, y volver a incrustar tus documentos.',
          '**Recuperación:** 4 fragmentos por defecto, de 1.000 caracteres.',
          '**Datos de uso:** la telemetría anónima viene activada y se desactiva en los ajustes, en Privacy.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Crea un espacio por proyecto. Un documento incrustado está disponible en todos los hilos del espacio y, en modo multiusuario con Docker, para todos los usuarios con acceso.',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio: adjuntar y preguntar',
        content: '**En LM Studio adjuntas un documento al chat y preguntas.** Según la [documentación de LM Studio](https://lmstudio.ai/docs/app/basics/rag), un archivo que cabe en el contexto se añade completo; uno muy largo se consulta con RAG.',
        items: [
          '**Instalación:** app para macOS, Windows y Linux en [lmstudio.ai](https://lmstudio.ai).',
          '**Formatos:** la documentación indica .pdf, .docx y .txt. Convierte antes hojas de cálculo y libros electrónicos.',
          '**Alcance:** los adjuntos pertenecen a la sesión de chat donde los añadiste.',
          '**Preguntar bien:** la documentación recomienda dar todo el contexto posible en la pregunta.',
          '**Privacidad:** la [política de privacidad](https://lmstudio.ai/app-privacy) dice que no hay telemetría y que los chats y documentos locales no se transmiten. La búsqueda de actualizaciones y modelos sí contacta con los servidores de la empresa.',
          '**Opción en la nube:** LM Studio también ofrece servicios de pago en la nube. Si los usas, tus mensajes y adjuntos se envían para procesarse.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La empresa también ha lanzado LM Studio Bionic, una app de agentes independiente. Esta sección trata la app de escritorio LM Studio.',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan: código abierto con recuperación ajustable',
        content: '**Jan incluye los adjuntos de documentos; no hace falta instalar una extensión aparte.** Los archivos cortos se añaden completos y los largos se dividen e indexan en local.',
        items: [
          '**Instalación:** app para macOS, Windows y Linux en [jan.ai](https://jan.ai).',
          '**Formatos:** PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, Markdown y otros archivos de texto.',
          '**Tamaño:** 100 MB por documento por defecto, ampliable a 200 MB.',
          '**Recuperación:** por defecto fragmentos de 512 caracteres, 64 de solapamiento y Top-K 3, todos modificables.',
          '**Modelo de embeddings:** si no hay ninguno, Jan recurre a all-MiniLM-L6-v2 y lo descarga si falta.',
          '**Datos de uso:** según la [página de privacidad](https://docs.jan.ai/desktop/privacy) de Jan, no se recopila nada hasta que aceptes.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Si Jan pasa por alto datos de un documento largo, sube Top-K o el tamaño de fragmento. Recuperar más texto exige una ventana de contexto mayor.',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: '¿Qué preguntas demuestran que el chat con documentos funciona?',
        content: '**Haz las mismas cinco preguntas en cada app sobre un documento que conozcas bien.**',
        columns: [
          'Control',
          'Pregunta',
          'Buena respuesta',
        ],
        rows: [
          {
            Control: 'Dato único',
            Pregunta: '¿Cuál es el plazo de preaviso del contrato?',
            'Buena respuesta': 'Da la cifra y la cláusula',
          },
          {
            Control: 'Texto exacto',
            Pregunta: 'Cita la frase sobre la rescisión.',
            'Buena respuesta': 'Coincide palabra por palabra',
          },
          {
            Control: 'Dos lugares',
            Pregunta: '¿Qué secciones mencionan A y B?',
            'Buena respuesta': 'Nombra todas las secciones',
          },
          {
            Control: 'Contradicción',
            Pregunta: '¿Se contradice el documento sobre el precio?',
            'Buena respuesta': 'Muestra ambos pasajes',
          },
          {
            Control: 'Dato ausente',
            Pregunta: 'Pide algo que el archivo no contiene.',
            'Buena respuesta': 'Dice que no está en el documento',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: '¿Cómo se verifican las citas?',
        content: '**Una cita es una pista que hay que comprobar, no una prueba.** La recuperación puede elegir el pasaje equivocado y un modelo local puede leer mal el correcto.',
        items: [
          '**Abre el pasaje:** AnythingLLM muestra las fuentes de sus respuestas. Ábrelas y léelas.',
          '**Busca en el original:** si una app solo nombra el archivo, busca en él las palabras citadas.',
          '**Modo de texto completo:** cuando un archivo corto se añade entero, puede no haber un pasaje recuperado que revisar.',
          '**Casos sensibles:** que una persona compruebe toda afirmación legal, médica o financiera.',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: '¿Qué pasa con los documentos grandes?',
        content: '**Las tres usan u ofrecen recuperación cuando un documento no cabe en el contexto.** Ninguna de las fuentes consultadas da un máximo fiable de documentos.',
        items: [
          '**AnythingLLM:** si un adjunto supera el contexto, la app ofrece incrustarlo.',
          '**LM Studio:** los documentos muy largos pasan automáticamente por RAG.',
          '**Jan:** en modo Auto, un archivo solo se inserta directamente si queda por debajo del 75 % del contexto; si no, se indexa.',
          '**Resumir es más difícil:** la recuperación devuelve pocos pasajes. Resume capítulo por capítulo.',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: '¿Cuándo se queda corto el RAG integrado?',
        content: '**Pasa a un servidor cuando varias personas necesiten los mismos documentos o requieras más control.**',
        items: [
          '**Equipos:** en AnythingLLM, el multiusuario y los permisos están en la versión Docker.',
          '**Fragmentación propia:** crea un flujo con LlamaIndex o LangChain.',
          '**Búsqueda en muchas fuentes:** usa una base vectorial común como Qdrant o PostgreSQL con pgvector.',
          '**API para tu software:** ejecuta AnythingLLM en Docker u Open WebUI.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué herramienta de escritorio indexa PDFs y hojas de cálculo para IA local?',
            a: 'AnythingLLM lee PDF y XLSX, y Jan lee PDF, XLSX y CSV. La documentación de LM Studio solo indica PDF, DOCX y TXT para adjuntos. Revisa bien las respuestas sobre tablas grandes, porque al fragmentarlas los valores pueden separarse de sus encabezados.',
          },
          {
            q: '¿Pueden leer PDFs escaneados?',
            a: 'AnythingLLM aplica OCR automáticamente cuando un PDF no tiene texto. No encontramos OCR documentado en LM Studio, y el analizador de documentos de Jan indica que el OCR aún no es compatible: añade antes una capa de texto, por ejemplo con OCRmyPDF.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Sí, una vez descargados la app, un modelo de chat y, si hace falta, el modelo de embeddings o los datos de OCR. Descargas, actualizaciones e importación de páginas web requieren conexión.',
          },
          {
            q: '¿Salen mis documentos del equipo?',
            a: 'Con modelo y embeddings locales, el procesamiento ocurre en tu equipo. Cambia si conectas un modelo o servicio en la nube. Las estadísticas de uso son otro asunto: revisa los ajustes de cada app.',
          },
          {
            q: '¿Puedo usarlas con historiales médicos o documentos legales sensibles?',
            a: 'El procesamiento local reduce quién puede ver los datos, pero no hace que tu uso cumpla el RGPD, HIPAA ni el secreto profesional. Necesitas además cifrado de disco, control de acceso, plazos de conservación y, en organizaciones, el visto bueno del delegado de protección de datos. Esto no es asesoramiento legal.',
          },
          {
            q: '¿Cuántos documentos puedo cargar?',
            a: 'No encontramos un máximo fijo en las fuentes consultadas. Depende de la memoria, el disco, el modelo de embeddings y la longitud. Añade archivos por lotes y prueba la recuperación.',
          },
          {
            q: '¿Dónde guarda AnythingLLM mis documentos?',
            a: 'Según su documentación, en ~/Library/Application Support/anythingllm-desktop/storage en macOS, %APPDATA%\\anythingllm-desktop\\storage en Windows y ~/.config/anythingllm-desktop/storage en Linux.',
          },
          {
            q: '¿Las respuestas citan sus fuentes?',
            a: 'AnythingLLM muestra las fuentes en el chat. En Jan, un ajuste limita cuántas citas se devuelven. La página de LM Studio sobre documentos no describe una función de citas: pide al modelo que cite el pasaje y compruébalo.',
          },
          {
            q: '¿Puedo cambiar el modelo de embeddings?',
            a: 'En AnythingLLM sí, y después hay que volver a incrustar los documentos. Jan usa un modelo de embeddings local; si no hay ninguno, recurre a all-MiniLM-L6-v2 y lo descarga si falta. La página de LM Studio sobre documentos no describe esa opción.',
          },
          {
            q: '¿Son gratuitas?',
            a: 'AnythingLLM (MIT) y Jan (Apache 2.0) son de código abierto. LM Studio es propietario; sus términos permiten uso personal y empresarial interno e indican que algunas funciones pueden ser de pago.',
          },
          {
            q: '¿Qué apps locales para chatear con documentos funcionan en Mac, Windows o Android?',
            a: 'Esta página compara tres apps de escritorio. Para un dispositivo concreto, cada plataforma tiene su propia lista, que incluye apps para el móvil: [Mejores apps locales para chatear con documentos en Mac](/es/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Mejores apps locales para chatear con documentos en Windows](/es/power-local-llm/best-local-chat-with-documents-apps-for-windows) y [Mejores apps locales para chatear con documentos en Android](/es/power-local-llm/best-local-chat-with-documents-apps-for-android). En cada lista verás qué apps admiten tu sistema operativo y tus formatos de archivo.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag): herramientas RAG tipo servidor.',
          '[RAG local con tus PDFs paso a paso](/es/power-local-llm/local-rag-on-your-pdfs-step-by-step): tutorial con Ollama y AnythingLLM.',
          '[Modelos de embeddings para RAG local](/es/power-local-llm/best-embedding-models-local-rag): para mejorar la recuperación.',
          '[LM Studio vs Jan vs GPT4All](/es/power-local-llm/lm-studio-vs-jan-vs-gpt4all): las apps más allá de los documentos.',
          '[Chatear con más de 1.000 PDFs](/es/power-local-llm/chat-with-1000-pdfs-locally): para bibliotecas grandes.',
          '[RAG explicado](/es/prompt-engineering/rag-explained): cómo funciona la recuperación.',
          '[Mejores apps locales para chatear con documentos en Mac](/es/power-local-llm/best-local-chat-with-documents-apps-for-mac): una lista aparte para consultar tus archivos en el Mac.',
          '[Mejores apps locales para chatear con documentos en Windows](/es/power-local-llm/best-local-chat-with-documents-apps-for-windows): una lista aparte para consultar tus archivos en el PC.',
          '[Mejores apps locales para chatear con documentos en Android](/es/power-local-llm/best-local-chat-with-documents-apps-for-android): una lista aparte para consultar tus archivos en el móvil.',
          '[Herramientas locales de recuperación comparadas](/es/power-local-llm/local-llm-knowledge-retrieval-compared): la guía que compara apps de chat con documentos, frameworks RAG y backends de búsqueda.',
          '[Mejores herramientas de RAG local](/es/local-llms/best-local-rag-tools): una lista de herramientas de RAG local, desde apps de chat hasta frameworks y backends de búsqueda.',
          '[Hub Power Local LLM](/es/power-local-llm): todas las guías.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[formatos en el código de AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[importación de páginas web en el código de AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[cargador de OCR en el código de AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[valores por defecto del espacio de trabajo en el código de AnythingLLM (número de fragmentos)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[valores por defecto del divisor de texto en el código de AnythingLLM (tamaño de fragmento)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[documentación de AnythingLLM sobre adjuntar e incrustar](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[README de AnythingLLM, con telemetría](https://github.com/Mintplex-Labs/anything-llm)',
          '[ubicaciones de almacenamiento de AnythingLLM](https://docs.anythingllm.com/installation-desktop/storage)',
          '[documentación de LM Studio sobre documentos](https://lmstudio.ai/docs/app/basics/rag)',
          '[política de privacidad de LM Studio](https://lmstudio.ai/app-privacy)',
          '[términos de LM Studio](https://lmstudio.ai/app-terms)',
          '[registro de cambios de LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[ajustes de documentos en el código de Jan](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[archivo de licencia de Jan](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[analizador de documentos en el código de Jan](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[extensión llama.cpp en el código de Jan (modelo de embeddings de respaldo)](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[página de privacidad de Jan](https://docs.jan.ai/desktop/privacy)',
          '[versiones de Jan](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mejores apps de IA local con RAG integrado: 3 opciones para chatear con tus archivos',
      description: 'AnythingLLM, LM Studio y Jan comparados en chat con documentos: formatos, OCR, privacidad y licencias, según la documentación oficial y el código.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/es/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'es'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan (app de IA local)',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: 'Chat local con documentos',
        },
        {
          '@type': 'Thing',
          name: 'RAG integrado',
        },
      ],
      inLanguage: 'es',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Apps de escritorio de IA local con RAG integrado',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: 'Chat con documentos, espacios de trabajo, OCR integrado y muchos formatos. Licencia MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'Adjunta PDF, DOCX o TXT; los documentos largos se consultan con RAG. Propietario.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: 'Adjuntos integrados con recuperación ajustable. Apache 2.0.',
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
          item: 'https://www.promptquorum.com/es/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Mejores apps de IA local con RAG integrado',
          item: 'https://www.promptquorum.com/es/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: 'Melhores apps de IA local com RAG integrado: 3 opções para conversar com seus arquivos',
    seoTitle: 'Melhores apps com RAG integrado: converse com seus PDFs',
    metaDescription: 'Melhores apps de IA local com RAG integrado: AnythingLLM, LM Studio e Jan comparados em formatos, OCR, privacidade e licenças. Chat com PDFs sem Python.',
    twitterDescription: 'AnythingLLM, LM Studio e Jan conversam com seus documentos no seu próprio computador. Formatos, OCR, telemetria e licenças comparados.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    audience: 'Iniciantes e profissionais que querem conversar com PDFs, contratos e notas localmente sem configurar banco vetorial nem Python.',
    readTime: '8 min de leitura',
    educationalLevel: 'Beginner',
    primaryTerm: 'app de IA local com RAG integrado',
    targetKeywords: [
      'ia local chat com pdf',
      'app rag integrado',
      'lm studio rag',
      'jan extensao documentos',
      'anythingllm rag integrado',
      'chat pdf sem internet',
    ],
    leadAnswerBlock: '**AnythingLLM, LM Studio e Jan são apps de IA local com RAG integrado: com um modelo local, você pode conversar com seus PDFs no próprio computador, sem configurar um banco de dados vetorial nem Python. O AnythingLLM lê mais formatos, inclusive PDFs digitalizados.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual app de IA local tem RAG integrado para conversar com PDFs?',
        answer: 'Escolha o AnythingLLM para ter mais formatos, PDFs digitalizados e espaços de trabalho reutilizáveis. Escolha o LM Studio para uma pergunta rápida sobre um PDF, Word ou arquivo de texto. Escolha o Jan se quiser um app de código aberto em que dá para ajustar o tamanho dos trechos e quantos são recuperados. Com um modelo local, os três processam os documentos localmente.',
        bullets: [
          'AnythingLLM: licença MIT, OCR integrado, espaços de trabalho que guardam documentos',
          'LM Studio: proprietário, anexe PDF, DOCX ou TXT direto no chat',
          'Jan: Apache 2.0, anexos integrados, ajustes de recuperação editáveis',
          'Teste cada app com seus documentos e confira o trecho citado',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'Pontos principais',
        anchor: '#key-takeaways',
      },
      {
        label: 'Tabela comparativa',
        anchor: '#comparison-table',
      },
      {
        label: 'Qual escolher?',
        anchor: '#which-one',
      },
      {
        label: 'Como a comparação foi feita',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan',
        anchor: '#jan',
      },
      {
        label: 'Perguntas de teste',
        anchor: '#test-questions',
      },
      {
        label: 'Conferir citações',
        anchor: '#citations',
      },
      {
        label: 'Documentos grandes',
        anchor: '#large-files',
      },
      {
        label: 'Quando ir além',
        anchor: '#outgrow',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Leitura relacionada',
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
        items: [
          '**AnythingLLM** lê PDF, arquivos do Office, EPUB, texto, páginas web, áudio e imagens, e aplica OCR em PDFs sem texto.',
          '**LM Studio** exige pouquíssima configuração: anexe um PDF, DOCX ou TXT. Documentos curtos vão inteiros ao modelo; os longos são consultados com RAG.',
          '**Jan** já vem com anexos, lê PDF, Office, CSV e HTML e permite mudar tamanho do trecho, sobreposição e Top-K.',
          '**A privacidade varia:** o LM Studio declara não ter telemetria, o Jan pede permissão antes de coletar dados e o AnythingLLM coleta eventos anônimos que podem ser desativados.',
          '**Local não significa conforme:** processar arquivos no seu computador ajuda, mas sozinho não atende à LGPD nem ao sigilo profissional.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Quais as diferenças entre AnythingLLM, LM Studio e Jan em 2026?',
        content: 'A tabela resume o que cada projeto documenta ou traz no código-fonte. Não é um teste de velocidade nem de precisão.',
        columns: [
          'App',
          'Formatos',
          'PDFs digitalizados',
          'Licença',
          'Dados de uso',
        ],
        rows: [
          {
            App: '[AnythingLLM](https://anythingllm.com)',
            Formatos: 'PDF, DOCX, PPTX, XLSX, EPUB, TXT, MD e mais',
            'PDFs digitalizados': 'OCR integrado',
            'Licença': 'MIT',
            'Dados de uso': 'Anônimos, desativáveis',
          },
          {
            App: '[LM Studio](https://lmstudio.ai)',
            Formatos: 'PDF, DOCX, TXT',
            'PDFs digitalizados': 'Sem OCR documentado',
            'Licença': 'Proprietária',
            'Dados de uso': 'Sem telemetria (fabricante)',
          },
          {
            App: '[Jan](https://jan.ai)',
            Formatos: 'PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, MD',
            'PDFs digitalizados': 'Sem OCR (ainda não suportado, segundo o leitor do Jan)',
            'Licença': 'Apache 2.0',
            'Dados de uso': 'Análise opcional',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'Últimas versões: AnythingLLM 1.21.0 em 11 de dezembro de 2026; LM Studio 0.4.32 em 19 de dezembro de 2026; Jan 0.8.8 em 28 de outubro de 2026.',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Qual você deve escolher?',
        content: [
          '**Decida primeiro pelo formato do arquivo e depois pela frequência com que reutiliza os documentos.**',
          '**Mais opções para um dispositivo:** cada plataforma tem sua própria lista: [Melhores apps locais para conversar com documentos no Mac](/pt/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Melhores apps locais para conversar com documentos no Windows](/pt/power-local-llm/best-local-chat-with-documents-apps-for-windows) e [Melhores apps locais para conversar com documentos no Android](/pt/power-local-llm/best-local-chat-with-documents-apps-for-android).',
        ],
        columns: [
          'Sua situação',
          'Escolha',
        ],
        rows: [
          {
            'Sua situação': 'Um PDF e uma pergunta rápida',
            Escolha: 'LM Studio',
          },
          {
            'Sua situação': 'Uma pasta que você consulta várias vezes',
            Escolha: 'AnythingLLM',
          },
          {
            'Sua situação': 'PDFs digitalizados ou fotos de páginas',
            Escolha: 'AnythingLLM',
          },
          {
            'Sua situação': 'Livros EPUB, páginas web ou áudios',
            Escolha: 'AnythingLLM',
          },
          {
            'Sua situação': 'Planilhas em app com análise opcional',
            Escolha: 'Jan',
          },
          {
            'Sua situação': 'Ajustar trechos e Top-K em um app de chat',
            Escolha: 'Jan',
          },
          {
            'Sua situação': 'Exigência de código aberto',
            Escolha: 'Jan ou AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: 'Como esta comparação foi feita',
        content: '**É uma comparação documental, não um teste prático.** Lemos a documentação oficial, as páginas de privacidade e o código público dos três projetos. Não medimos velocidade, memória nem precisão, por isso esta página não dá notas nesses pontos.',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM: a maior variedade de formatos',
        content: '**O AnythingLLM organiza documentos em espaços de trabalho, disponíveis em várias conversas.** Você pode anexar um arquivo a uma conversa (texto completo) ou incorporá-lo ao espaço (RAG).',
        items: [
          '**Instalação:** app para macOS, Windows e Linux em [anythingllm.com](https://anythingllm.com).',
          '**Formatos:** PDF, DOCX, PPTX, XLSX, ODT, ODP, EPUB, TXT, MD, HTML, CSV, JSON, MBOX, imagens e arquivos de áudio ou vídeo que são transcritos.',
          '**PDFs digitalizados:** se o PDF não tem texto, o app aplica OCR. O idioma padrão é o inglês; confira o resultado em documentos em português.',
          '**Modelo de embeddings:** o padrão é all-MiniLM-L6-v2, marcado como inglês na lista. Você pode escolher um modelo multilíngue, Ollama, LM Studio, LocalAI ou um provedor em nuvem, e então reincorporar os documentos.',
          '**Recuperação:** 4 trechos por padrão, com 1.000 caracteres.',
          '**Dados de uso:** a telemetria anônima vem ativada e pode ser desligada nas configurações, em Privacy.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Crie um espaço por projeto. Um documento incorporado fica disponível em todas as conversas do espaço e, no modo multiusuário com Docker, para todos com acesso.',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio: anexar e perguntar',
        content: '**No LM Studio você anexa um documento ao chat e pergunta.** Segundo a [documentação do LM Studio](https://lmstudio.ai/docs/app/basics/rag), um arquivo que cabe no contexto é incluído inteiro; um muito longo é consultado com RAG.',
        items: [
          '**Instalação:** app para macOS, Windows e Linux em [lmstudio.ai](https://lmstudio.ai).',
          '**Formatos:** a documentação lista .pdf, .docx e .txt. Converta antes planilhas e e-books.',
          '**Alcance:** os anexos pertencem à sessão de chat em que foram adicionados.',
          '**Perguntar bem:** a documentação recomenda colocar o máximo de contexto na pergunta.',
          '**Privacidade:** a [política de privacidade](https://lmstudio.ai/app-privacy) diz que não há telemetria e que conversas e documentos locais não são transmitidos. A busca por atualizações e modelos contata os servidores da empresa.',
          '**Opção em nuvem:** o LM Studio também oferece serviços pagos em nuvem. Se você usá-los, prompts e anexos são enviados para processamento.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A empresa também lançou o LM Studio Bionic, um app de agentes separado. Esta seção trata do app de desktop LM Studio.',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan: código aberto com recuperação ajustável',
        content: '**O Jan já inclui anexos de documentos; não é preciso instalar extensão à parte.** Arquivos curtos entram inteiros no chat; os longos são divididos e indexados localmente.',
        items: [
          '**Instalação:** app para macOS, Windows e Linux em [jan.ai](https://jan.ai).',
          '**Formatos:** PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, Markdown e outros arquivos de texto.',
          '**Tamanho:** 100 MB por documento por padrão, até 200 MB.',
          '**Recuperação:** por padrão trechos de 512 caracteres, 64 de sobreposição e Top-K 3, todos editáveis.',
          '**Modelo de embeddings:** se nenhum estiver definido, o Jan recorre ao all-MiniLM-L6-v2 e o baixa se estiver ausente.',
          '**Dados de uso:** segundo a [página de privacidade](https://docs.jan.ai/desktop/privacy) do Jan, nada é coletado sem sua permissão.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'Se o Jan deixar passar informações de um documento longo, aumente o Top-K ou o tamanho do trecho. Mais texto recuperado exige uma janela de contexto maior.',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: 'Quais perguntas mostram se o chat com documentos funciona?',
        content: '**Faça as mesmas cinco perguntas em cada app sobre um documento que você conhece bem.**',
        columns: [
          'Teste',
          'Pergunta',
          'Boa resposta',
        ],
        rows: [
          {
            Teste: 'Fato único',
            Pergunta: 'Qual é o aviso prévio deste contrato?',
            'Boa resposta': 'Informa o número e a cláusula',
          },
          {
            Teste: 'Texto exato',
            Pergunta: 'Cite a frase sobre rescisão.',
            'Boa resposta': 'Bate palavra por palavra',
          },
          {
            Teste: 'Dois lugares',
            Pergunta: 'Quais seções citam A e B?',
            'Boa resposta': 'Lista todas as seções',
          },
          {
            Teste: 'Contradição',
            Pergunta: 'O documento se contradiz sobre o preço?',
            'Boa resposta': 'Mostra os dois trechos',
          },
          {
            Teste: 'Dado ausente',
            Pergunta: 'Peça algo que o arquivo não contém.',
            'Boa resposta': 'Diz que não está no documento',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: 'Como conferir as citações?',
        content: '**Uma citação é uma pista a verificar, não uma prova.** A recuperação pode escolher o trecho errado, e um modelo local pode ler mal o certo.',
        items: [
          '**Abra o trecho:** o AnythingLLM mostra as fontes das respostas. Abra e leia.',
          '**Busque no original:** se o app só citar o arquivo, procure nele as palavras citadas.',
          '**Modo de texto completo:** quando um arquivo curto entra inteiro, pode não haver trecho recuperado para conferir.',
          '**Casos sensíveis:** peça que uma pessoa verifique qualquer afirmação jurídica, médica ou financeira.',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: 'O que acontece com documentos grandes?',
        content: '**Os três usam ou oferecem recuperação quando o documento não cabe no contexto.** Nenhuma das fontes consultadas informa um máximo confiável de documentos.',
        items: [
          '**AnythingLLM:** se um anexo ultrapassa o contexto, o app oferece incorporá-lo.',
          '**LM Studio:** documentos muito longos passam automaticamente por RAG.',
          '**Jan:** no modo Auto, o arquivo só é inserido direto se ficar abaixo de 75% do contexto; senão é indexado.',
          '**Resumos são mais difíceis:** a recuperação traz poucos trechos. Resuma capítulo por capítulo.',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: 'Quando o RAG integrado não basta?',
        content: '**Migre para um servidor quando várias pessoas precisarem dos mesmos documentos ou quando precisar de mais controle.**',
        items: [
          '**Equipes:** no AnythingLLM, multiusuário e permissões estão na versão Docker.',
          '**Divisão personalizada:** monte um fluxo com LlamaIndex ou LangChain.',
          '**Busca em várias fontes:** use um banco vetorial comum, como Qdrant ou PostgreSQL com pgvector.',
          '**API para seu software:** rode AnythingLLM no Docker ou Open WebUI.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual ferramenta de desktop indexa PDFs e planilhas para IA local?',
            a: 'O AnythingLLM lê PDF e XLSX, e o Jan lê PDF, XLSX e CSV. A documentação do LM Studio lista apenas PDF, DOCX e TXT para anexos. Confira bem respostas sobre tabelas grandes, pois a divisão pode separar valores dos cabeçalhos.',
          },
          {
            q: 'Eles leem PDFs digitalizados?',
            a: 'O AnythingLLM aplica OCR automaticamente quando o PDF não tem texto. Não encontramos OCR documentado no LM Studio, e o leitor de documentos do Jan indica que o OCR ainda não é suportado: adicione antes uma camada de texto, por exemplo com OCRmyPDF.',
          },
          {
            q: 'O RAG integrado funciona offline?',
            a: 'Sim, depois de baixados o app, um modelo de chat e, quando necessário, o modelo de embeddings ou os dados de OCR. Downloads, atualizações e importação de páginas web precisam de conexão.',
          },
          {
            q: 'Meus documentos saem do computador?',
            a: 'Com modelo e embeddings locais, o processamento acontece na sua máquina. Isso muda se você conectar um modelo ou serviço em nuvem. Estatísticas de uso são outra questão: confira as configurações de cada app.',
          },
          {
            q: 'Posso usar com prontuários médicos ou documentos jurídicos sensíveis?',
            a: 'O processamento local reduz quem pode ver os dados, mas não torna seu uso conforme com a LGPD, HIPAA ou o sigilo profissional. Você ainda precisa de criptografia de disco, controle de acesso, prazo de retenção e, em empresas, o aval do encarregado de dados. Isto não é aconselhamento jurídico.',
          },
          {
            q: 'Quantos documentos posso carregar?',
            a: 'Não encontramos um máximo fixo nas fontes consultadas. Depende de memória, disco, modelo de embeddings e tamanho dos documentos. Adicione em lotes e teste a recuperação.',
          },
          {
            q: 'Onde o AnythingLLM guarda meus documentos?',
            a: 'Segundo a documentação, em ~/Library/Application Support/anythingllm-desktop/storage no macOS, %APPDATA%\\anythingllm-desktop\\storage no Windows e ~/.config/anythingllm-desktop/storage no Linux.',
          },
          {
            q: 'As respostas citam as fontes?',
            a: 'O AnythingLLM mostra as fontes no chat. No Jan, um ajuste limita quantas citações são retornadas. A página do LM Studio sobre documentos não descreve um recurso de citação: peça ao modelo que cite o trecho e confira.',
          },
          {
            q: 'Posso trocar o modelo de embeddings?',
            a: 'No AnythingLLM sim, e depois é preciso reincorporar os documentos. O Jan usa um modelo de embeddings local; se nenhum estiver definido, recorre ao all-MiniLM-L6-v2 e o baixa se estiver ausente. A página do LM Studio sobre documentos não descreve essa opção.',
          },
          {
            q: 'Esses apps são gratuitos?',
            a: 'AnythingLLM (MIT) e Jan (Apache 2.0) são de código aberto. O LM Studio é proprietário; seus termos permitem uso pessoal e empresarial interno e dizem que alguns recursos podem ser pagos.',
          },
          {
            q: 'Quais apps locais para conversar com documentos funcionam no Mac, no Windows ou no Android?',
            a: 'Esta página compara três apps de desktop. Para um dispositivo específico, cada plataforma tem sua própria lista, que inclui apps para celular: [Melhores apps locais para conversar com documentos no Mac](/pt/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Melhores apps locais para conversar com documentos no Windows](/pt/power-local-llm/best-local-chat-with-documents-apps-for-windows) e [Melhores apps locais para conversar com documentos no Android](/pt/power-local-llm/best-local-chat-with-documents-apps-for-android). Em cada lista você vê quais apps aceitam seu sistema e seus formatos de arquivo.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[AnythingLLM vs PrivateGPT vs Open WebUI](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag): ferramentas RAG do tipo servidor.',
          '[RAG local nos seus PDFs passo a passo](/pt/power-local-llm/local-rag-on-your-pdfs-step-by-step): tutorial com Ollama e AnythingLLM.',
          '[Modelos de embeddings para RAG local](/pt/power-local-llm/best-embedding-models-local-rag): para melhorar a recuperação.',
          '[LM Studio vs Jan vs GPT4All](/pt/power-local-llm/lm-studio-vs-jan-vs-gpt4all): os apps além dos documentos.',
          '[Converse com mais de 1.000 PDFs](/pt/power-local-llm/chat-with-1000-pdfs-locally): para acervos grandes.',
          '[RAG explicado](/pt/prompt-engineering/rag-explained): como funciona a recuperação.',
          '[Melhores apps locais para conversar com documentos no Mac](/pt/power-local-llm/best-local-chat-with-documents-apps-for-mac): uma lista à parte para consultar seus arquivos no Mac.',
          '[Melhores apps locais para conversar com documentos no Windows](/pt/power-local-llm/best-local-chat-with-documents-apps-for-windows): uma lista à parte para consultar seus arquivos no PC.',
          '[Melhores apps locais para conversar com documentos no Android](/pt/power-local-llm/best-local-chat-with-documents-apps-for-android): uma lista à parte para consultar seus arquivos no celular.',
          '[Ferramentas locais de conhecimento e recuperação comparadas](/pt/power-local-llm/local-llm-knowledge-retrieval-compared): o guia que compara apps de chat com documentos, frameworks RAG e backends de busca.',
          '[Melhores ferramentas de RAG local](/pt/local-llms/best-local-rag-tools): uma lista de ferramentas de RAG local, de apps de chat a frameworks e backends de busca.',
          '[Hub Power Local LLM](/pt/power-local-llm): todos os guias.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[formatos no código do AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[importação de páginas web no código do AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[carregador de OCR no código do AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[padrões do workspace no código do AnythingLLM (número de trechos)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[padrões do divisor de texto no código do AnythingLLM (tamanho do trecho)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[documentação do AnythingLLM sobre anexar e incorporar](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[README do AnythingLLM, com telemetria](https://github.com/Mintplex-Labs/anything-llm)',
          '[locais de armazenamento do AnythingLLM](https://docs.anythingllm.com/installation-desktop/storage)',
          '[documentação do LM Studio sobre documentos](https://lmstudio.ai/docs/app/basics/rag)',
          '[política de privacidade do LM Studio](https://lmstudio.ai/app-privacy)',
          '[termos do LM Studio](https://lmstudio.ai/app-terms)',
          '[histórico de versões do LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[ajustes de documentos no código do Jan](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[arquivo de licença do Jan](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[leitor de documentos no código do Jan](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[extensão llama.cpp no código do Jan (modelo de embeddings reserva)](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[página de privacidade do Jan](https://docs.jan.ai/desktop/privacy)',
          '[versões do Jan](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Melhores apps de IA local com RAG integrado: 3 opções para conversar com seus arquivos',
      description: 'AnythingLLM, LM Studio e Jan comparados no chat com documentos: formatos, OCR, privacidade e licenças, com base na documentação oficial e no código.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/pt/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'pt'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan (app de IA local)',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: 'Chat local com documentos',
        },
        {
          '@type': 'Thing',
          name: 'RAG integrado',
        },
      ],
      inLanguage: 'pt-BR',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Apps de desktop de IA local com RAG integrado',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: 'Chat com documentos, espaços de trabalho, OCR integrado e muitos formatos. Licença MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'Anexe PDF, DOCX ou TXT; documentos longos são consultados com RAG. Proprietário.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: 'Anexos integrados com recuperação ajustável. Apache 2.0.',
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
          item: 'https://www.promptquorum.com/pt/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Melhores apps de IA local com RAG integrado',
          item: 'https://www.promptquorum.com/pt/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: 'أفضل تطبيقات الذكاء الاصطناعي المحلي مع ⁨RAG⁩ مدمج: 3 اختيارات للدردشة مع ملفاتك (بلا Python)',
    seoTitle: 'أفضل تطبيقات RAG المدمج: دردشة مع PDF محليًا بلا Python',
    metaDescription: 'أفضل تطبيقات الذكاء الاصطناعي المحلي مع RAG مدمج: مقارنة AnythingLLM وLM Studio وJan في صيغ الملفات والتعرف الضوئي والخصوصية والتراخيص. بلا Python.',
    twitterDescription: 'تتيح AnythingLLM وLM Studio وJan الدردشة مع مستنداتك على جهازك. مقارنة الصيغ والتعرف الضوئي وبيانات الاستخدام والتراخيص.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    audience: 'المبتدئون والموظفون الذين يريدون الدردشة محلياً مع ملفات PDF والعقود والملاحظات دون إعداد قاعدة بيانات متجهية أو Python.',
    readTime: '8 دقائق للقراءة',
    educationalLevel: 'Beginner',
    primaryTerm: 'تطبيق ذكاء اصطناعي محلي مع RAG مدمج',
    targetKeywords: [
      'ذكاء اصطناعي محلي دردشة مع pdf',
      'تطبيق rag مدمج',
      'lm studio rag عربي',
      'jan مستندات محلية',
      'anythingllm rag محلي',
      'دردشة pdf بدون اتصال',
    ],
    leadAnswerBlock: '**AnythingLLM وLM Studio وJan تطبيقات للذكاء الاصطناعي المحلي مع RAG مدمج: مع نموذج محلي يمكنك الدردشة مع ملفات PDF على جهازك دون إعداد قاعدة بيانات متجهية أو Python. يقرأ AnythingLLM أكبر عدد من الصيغ، ومنها ملفات PDF الممسوحة ضوئياً.**',
    quickAnswerTop: {
      ar: {
        question: 'أي تطبيق ذكاء اصطناعي محلي يتضمن RAG مدمجاً للدردشة مع ملفات PDF؟',
        answer: 'اختر AnythingLLM لأوسع دعم للصيغ وللملفات الممسوحة ضوئياً ولمساحات عمل قابلة لإعادة الاستخدام. اختر LM Studio لسؤال سريع عن ملف PDF أو Word أو نصي. اختر Jan إن أردت تطبيقاً مفتوح المصدر تضبط فيه حجم المقاطع وعدد الفقرات المسترجعة. ومع نموذج محلي تعالج الثلاثة المستندات محلياً.',
        bullets: [
          'AnythingLLM: ترخيص MIT، وOCR مدمج، ومساحات عمل تحتفظ بالمستندات',
          'LM Studio: برنامج مملوك، ترفق PDF أو DOCX أو TXT بالمحادثة مباشرة',
          'Jan: ترخيص Apache 2.0، المرفقات مدمجة، وإعدادات الاسترجاع قابلة للتعديل',
          'اختبر كل تطبيق بمستنداتك وتحقق من الفقرة المستشهد بها',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: 'النقاط الرئيسية',
        anchor: '#key-takeaways',
      },
      {
        label: 'جدول المقارنة',
        anchor: '#comparison-table',
      },
      {
        label: 'أيها تختار؟',
        anchor: '#which-one',
      },
      {
        label: 'كيف أُعدّت المقارنة',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan',
        anchor: '#jan',
      },
      {
        label: 'أسئلة للاختبار',
        anchor: '#test-questions',
      },
      {
        label: 'التحقق من الاستشهادات',
        anchor: '#citations',
      },
      {
        label: 'المستندات الكبيرة',
        anchor: '#large-files',
      },
      {
        label: 'متى لا يكفي RAG المدمج',
        anchor: '#outgrow',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'قراءة ذات صلة',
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
        items: [
          '**AnythingLLM** يقرأ PDF وملفات Office وEPUB والنصوص وصفحات الويب والصوت والصور، ويشغّل OCR على ملفات PDF الخالية من النص.',
          '**LM Studio** يحتاج إلى إعداد قليل جداً: المستندات القصيرة تُرسل كاملة إلى النموذج والطويلة يُبحث فيها عبر RAG.',
          '**Jan** يتضمن إرفاق المستندات، ويقرأ PDF وOffice وCSV وHTML، ويتيح تغيير حجم المقطع والتداخل وTop-K.',
          '**الخصوصية تختلف:** يصرّح LM Studio بأنه بلا قياس عن بُعد، ويطلب Jan موافقتك قبل جمع التحليلات، ويجمع AnythingLLM أحداث استخدام مجهولة يمكنك إيقافها.',
          '**المحلي لا يعني الامتثال:** المعالجة على جهازك مفيدة، لكنها وحدها لا تستوفي أنظمة حماية البيانات أو واجبات السرية المهنية.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'كيف تختلف AnythingLLM وLM Studio وJan في 2026؟',
        content: 'يلخّص الجدول ما توثقه المشاريع أو تتضمنه شيفرتها المصدرية، وليس اختباراً للسرعة أو الدقة.',
        columns: [
          'التطبيق',
          'صيغ الملفات',
          'PDF ممسوح ضوئياً',
          'الترخيص',
          'بيانات الاستخدام',
        ],
        rows: [
          {
            'التطبيق': '[AnythingLLM](https://anythingllm.com)',
            'صيغ الملفات': 'PDF وDOCX وPPTX وXLSX وEPUB وTXT وMD وغيرها',
            'PDF ممسوح ضوئياً': 'OCR مدمج',
            'الترخيص': 'MIT',
            'بيانات الاستخدام': 'مجهولة ويمكن إيقافها',
          },
          {
            'التطبيق': '[LM Studio](https://lmstudio.ai)',
            'صيغ الملفات': 'PDF وDOCX وTXT',
            'PDF ممسوح ضوئياً': 'لا OCR موثقاً',
            'الترخيص': 'مملوك',
            'بيانات الاستخدام': 'بلا قياس عن بُعد (حسب الشركة)',
          },
          {
            'التطبيق': '[Jan](https://jan.ai)',
            'صيغ الملفات': 'PDF وDOCX وPPTX وXLSX وCSV وHTML وTXT وMD',
            'PDF ممسوح ضوئياً': 'لا OCR (غير مدعوم بعد وفق محلل Jan)',
            'الترخيص': 'Apache 2.0',
            'بيانات الاستخدام': 'التحليلات بالموافقة',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: 'أحدث الإصدارات: AnythingLLM 1.21.0 في 11 ديسمبر 2026، وLM Studio 0.4.32 في 19 ديسمبر 2026، وJan 0.8.8 في 28 أكتوبر 2026.',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'أيها ينبغي أن تختار؟',
        content: [
          '**اختر أولاً حسب صيغة الملف، ثم حسب تكرار استخدامك للمستندات نفسها.**',
          '**اختيارات أكثر لكل جهاز:** لكل منصة قائمة مستقلة: [أفضل تطبيقات الدردشة المحلية مع المستندات على Mac](/ar/power-local-llm/best-local-chat-with-documents-apps-for-mac)، و[أفضل تطبيقات الدردشة المحلية مع المستندات على Windows](/ar/power-local-llm/best-local-chat-with-documents-apps-for-windows)، و[أفضل تطبيقات الدردشة المحلية مع المستندات على أندرويد](/ar/power-local-llm/best-local-chat-with-documents-apps-for-android).',
        ],
        columns: [
          'حالتك',
          'الاختيار',
        ],
        rows: [
          {
            'حالتك': 'ملف PDF واحد وسؤال سريع',
            'الاختيار': 'LM Studio',
          },
          {
            'حالتك': 'مجلد تستعلم عنه مراراً',
            'الاختيار': 'AnythingLLM',
          },
          {
            'حالتك': 'ملفات ممسوحة ضوئياً أو صور صفحات',
            'الاختيار': 'AnythingLLM',
          },
          {
            'حالتك': 'كتب EPUB أو صفحات ويب أو تسجيلات',
            'الاختيار': 'AnythingLLM',
          },
          {
            'حالتك': 'جداول في تطبيق تحليلاته بالموافقة',
            'الاختيار': 'Jan',
          },
          {
            'حالتك': 'ضبط حجم المقاطع وTop-K',
            'الاختيار': 'Jan',
          },
          {
            'حالتك': 'المصدر المفتوح شرط إلزامي',
            'الاختيار': 'Jan أو AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: 'كيف أُعدّت هذه المقارنة',
        content: '**هذه مقارنة مكتبية وليست تجربة عملية.** قرأنا الوثائق الرسمية وصفحات الخصوصية والشيفرة المصدرية العامة للمشاريع الثلاثة. لم نقس السرعة أو استهلاك الذاكرة أو دقة الإجابات، لذلك لا تمنح هذه الصفحة درجات لها.',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM: أوسع دعم للصيغ',
        content: '**ينظّم AnythingLLM المستندات في مساحات عمل تبقى متاحة عبر المحادثات.** يمكنك إرفاق ملف بمحادثة واحدة (النص كاملاً) أو تضمينه في مساحة العمل (RAG).',
        items: [
          '**التثبيت:** تطبيق لأنظمة macOS وWindows وLinux من [anythingllm.com](https://anythingllm.com).',
          '**الصيغ:** PDF وDOCX وPPTX وXLSX وODT وODP وEPUB وTXT وMD وHTML وCSV وJSON وMBOX والصور وملفات الصوت والفيديو التي تُحوّل إلى نص.',
          '**الملفات الممسوحة:** إذا خلا ملف PDF من النص يشغّل التطبيق OCR. اللغة الافتراضية هي الإنجليزية، فراجع النتائج في المستندات العربية.',
          '**نموذج التضمين:** الافتراضي all-MiniLM-L6-v2 ومصنّف في قائمة النماذج للإنجليزية. يمكنك اختيار نموذج متعدد اللغات أو Ollama أو LM Studio أو LocalAI أو مزود سحابي، ثم إعادة تضمين المستندات.',
          '**الاسترجاع:** تُمرَّر 4 مقتطفات افتراضياً، وحجم المقطع 1000 حرف.',
          '**بيانات الاستخدام:** القياس المجهول عن بُعد مفعّل افتراضياً، ويمكن إيقافه من قسم Privacy في الإعدادات.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'أنشئ مساحة عمل لكل مشروع. المستند المضمَّن متاح لكل المحادثات في المساحة، وفي وضع تعدد المستخدمين عبر Docker لكل من يملك صلاحية الوصول.',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio: أرفق الملف واسأل',
        content: '**في LM Studio ترفق المستند بالمحادثة ثم تسأل.** وفقاً [لوثائق LM Studio](https://lmstudio.ai/docs/app/basics/rag)، يُضاف الملف كاملاً إذا اتسع له سياق النموذج، أما الطويل جداً فيُعالج عبر RAG.',
        items: [
          '**التثبيت:** تطبيق لأنظمة macOS وWindows وLinux من [lmstudio.ai](https://lmstudio.ai).',
          '**الصيغ:** تذكر الوثائق ‎.pdf و‎.docx و‎.txt فقط.',
          '**النطاق:** المرفقات تخص المحادثة التي أضفتها فيها.',
          '**صياغة السؤال:** تنصح الوثائق بتضمين أكبر قدر من السياق في السؤال.',
          '**الخصوصية:** تقول [سياسة الخصوصية](https://lmstudio.ai/app-privacy) إن التطبيق بلا قياس عن بُعد وإن المحادثات والمستندات المحلية لا تُرسل. لكن فحص التحديثات والبحث عن النماذج يتصلان بخوادم الشركة.',
          '**الخيار السحابي:** يقدم LM Studio أيضاً خدمات سحابية مدفوعة، وعند استخدامها تُرسل أوامرك ومرفقاتك للمعالجة.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'أطلقت الشركة كذلك LM Studio Bionic، وهو تطبيق وكيل منفصل. هذا القسم عن تطبيق LM Studio لسطح المكتب.',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan: مفتوح المصدر مع استرجاع قابل للضبط',
        content: '**يتضمن Jan إرفاق المستندات ضمن التطبيق دون الحاجة إلى إضافة منفصلة.** تُضاف الملفات القصيرة كاملة، وتُقسّم الأطول وتُضمَّن محلياً.',
        items: [
          '**التثبيت:** تطبيق لأنظمة macOS وWindows وLinux من [jan.ai](https://jan.ai).',
          '**الصيغ:** PDF وDOCX وPPTX وXLSX وCSV وHTML وTXT وMarkdown وملفات نصية أخرى.',
          '**الحجم:** الحد الافتراضي 100 MB للمستند ويمكن رفعه إلى 200 MB.',
          '**الاسترجاع:** الافتراضي مقاطع من 512 حرفاً وتداخل 64 حرفاً وTop-K 3، وكلها قابلة للتغيير.',
          '**نموذج التضمين:** إن لم يُحدَّد نموذج، يلجأ Jan إلى all-MiniLM-L6-v2 ويُنزّله إذا لم يكن موجودًا.',
          '**بيانات الاستخدام:** وفق [صفحة الخصوصية](https://docs.jan.ai/desktop/privacy) لا يُجمع شيء قبل موافقتك.',
        ],
        callouts: [
          {
            type: 'tip',
            text: 'إذا فاتت Jan معلومات في مستند طويل فارفع Top-K أو حجم المقطع. النص المسترجع الأكبر يتطلب نافذة سياق أوسع.',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: 'ما الأسئلة التي تكشف إن كانت الدردشة مع المستندات تعمل؟',
        content: '**اطرح الأسئلة الخمسة نفسها في كل تطبيق على مستند تعرفه جيداً.**',
        columns: [
          'الفحص',
          'السؤال',
          'الإجابة الجيدة',
        ],
        rows: [
          {
            'الفحص': 'معلومة مفردة',
            'السؤال': 'ما مهلة الإشعار في هذا العقد؟',
            'الإجابة الجيدة': 'تذكر الرقم والبند',
          },
          {
            'الفحص': 'نص حرفي',
            'السؤال': 'اقتبس الجملة الخاصة بإنهاء العقد.',
            'الإجابة الجيدة': 'تطابق الملف حرفياً',
          },
          {
            'الفحص': 'موضعان',
            'السؤال': 'أي الأقسام تذكر أ و ب معاً؟',
            'الإجابة الجيدة': 'تسمّي كل الأقسام',
          },
          {
            'الفحص': 'تناقض',
            'السؤال': 'هل يتناقض المستند بشأن السعر؟',
            'الإجابة الجيدة': 'تعرض الفقرتين',
          },
          {
            'الفحص': 'معلومة غائبة',
            'السؤال': 'اسأل عن شيء لا يحتويه الملف.',
            'الإجابة الجيدة': 'تقول إنه غير موجود',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: 'كيف تتحقق من الاستشهادات؟',
        content: '**الاستشهاد دليل يحتاج إلى فحص وليس برهاناً.** قد يختار الاسترجاع فقرة خاطئة، وقد يسيء النموذج المحلي قراءة الصحيحة.',
        items: [
          '**افتح الفقرة:** يعرض AnythingLLM مصادر إجاباته، فافتحها واقرأها.',
          '**ابحث في الأصل:** إن ذكر التطبيق اسم الملف فقط فابحث فيه عن الكلمات المقتبسة.',
          '**وضع النص الكامل:** عند إضافة ملف قصير كاملاً قد لا توجد فقرة مسترجعة لفحصها.',
          '**الحالات الحساسة:** ينبغي أن يتحقق إنسان من كل معلومة قانونية أو طبية أو مالية.',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: 'ماذا يحدث مع المستندات الكبيرة؟',
        content: '**تستخدم التطبيقات الثلاثة الاسترجاع أو تعرضه عندما يتجاوز المستند سياق النموذج.** ولم نجد في المصادر حداً أقصى موثوقاً لعدد المستندات.',
        items: [
          '**AnythingLLM:** إذا تجاوز المرفق نافذة السياق يعرض التطبيق تضمينه.',
          '**LM Studio:** تُعالج المستندات الطويلة جداً عبر RAG تلقائياً.',
          '**Jan:** في الوضع التلقائي يُدرج الملف مباشرة إذا كان دون 75% من السياق، وإلا يُضمَّن.',
          '**التلخيص أصعب:** يعيد الاسترجاع فقرات قليلة، فلخّص فصلاً بعد فصل.',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: 'متى تتجاوز RAG المدمج؟',
        content: '**انتقل إلى إعداد على خادم عندما يحتاج عدة أشخاص إلى المستندات نفسها أو تحتاج إلى تحكم أكبر.**',
        items: [
          '**الفرق:** تعدد المستخدمين والصلاحيات في AnythingLLM متاحان في نسخة Docker.',
          '**تقسيم مخصص:** ابنِ مساراً باستخدام LlamaIndex أو LangChain.',
          '**بحث عبر مصادر متعددة:** استخدم قاعدة متجهية موحدة مثل Qdrant أو PostgreSQL مع pgvector.',
          '**واجهة برمجية لبرامجك:** شغّل AnythingLLM على Docker أو Open WebUI.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما أداة سطح المكتب التي تفهرس PDF والجداول لذكاء اصطناعي محلي؟',
            a: 'يقرأ AnythingLLM ملفات PDF وXLSX، ويقرأ Jan ملفات PDF وXLSX وCSV. أما وثائق LM Studio فتذكر PDF وDOCX وTXT فقط. راجع نتائج الجداول الكبيرة بعناية لأن التقسيم قد يفصل القيم عن عناوين الأعمدة.',
          },
          {
            q: 'هل تقرأ ملفات PDF الممسوحة ضوئياً؟',
            a: 'يشغّل AnythingLLM تلقائياً OCR عند خلو الملف من النص. لم نجد OCR موثقاً في LM Studio، ويذكر محلل المستندات لدى Jan أن OCR غير مدعوم بعد، فأضف طبقة نصية أولاً بأداة مثل OCRmyPDF.',
          },
          {
            q: 'هل يعمل RAG المدمج دون اتصال؟',
            a: 'نعم، بعد تنزيل التطبيق ونموذج الدردشة وعند الحاجة نموذج التضمين أو بيانات OCR. أما التنزيل وفحص التحديثات واستيراد صفحات الويب فتحتاج إلى اتصال.',
          },
          {
            q: 'هل تغادر مستنداتي جهازي؟',
            a: 'مع نموذج وتضمين محليين تتم المعالجة على جهازك. ويتغير ذلك إذا ربطت نموذجاً أو خدمة سحابية. أما إحصاءات الاستخدام فمسألة مستقلة، فراجع إعدادات كل تطبيق.',
          },
          {
            q: 'هل يمكن استخدامها مع سجلات طبية أو قانونية حساسة؟',
            a: 'المعالجة المحلية تقلل من يمكنه الاطلاع على البيانات، لكنها لا تجعل استخدامك ممتثلاً لنظام حماية البيانات الشخصية أو GDPR أو HIPAA أو السرية المهنية. ما زلت تحتاج إلى تشفير القرص وضبط الوصول ومدة للاحتفاظ، وفي المؤسسات إلى موافقة مسؤول حماية البيانات. هذه ليست استشارة قانونية.',
          },
          {
            q: 'كم مستنداً يمكنني تحميله؟',
            a: 'لم نجد حداً ثابتاً في المصادر التي قرأناها. يعتمد ذلك على الذاكرة والقرص ونموذج التضمين وطول المستندات. أضف الملفات على دفعات واختبر الاسترجاع.',
          },
          {
            q: 'أين يخزن AnythingLLM مستنداتي؟',
            a: 'وفق وثائقه: ‎~/Library/Application Support/anythingllm-desktop/storage على macOS، و‎%APPDATA%\\anythingllm-desktop\\storage على Windows، و‎~/.config/anythingllm-desktop/storage على Linux.',
          },
          {
            q: 'هل تذكر الإجابات مصادرها؟',
            a: 'يعرض AnythingLLM المصادر في المحادثة. وفي Jan إعداد يحدد عدد الاستشهادات المعادة. ولا تصف صفحة LM Studio الخاصة بالمستندات ميزة استشهاد، فاطلب من النموذج اقتباس الفقرة ثم تحقق منها.',
          },
          {
            q: 'هل يمكنني تغيير نموذج التضمين؟',
            a: 'نعم في AnythingLLM، ثم يجب إعادة تضمين المستندات. ويستخدم Jan نموذج تضمين محليًا؛ وإن لم يُحدَّد نموذج يلجأ إلى all-MiniLM-L6-v2 ويُنزّله إذا لم يكن موجودًا. ولا تصف صفحة LM Studio طريقة للاختيار.',
          },
          {
            q: 'هل هذه التطبيقات مجانية؟',
            a: 'AnythingLLM (MIT) وJan (Apache 2.0) مفتوحا المصدر. أما LM Studio فمملوك، وتسمح شروطه بالاستخدام الشخصي والداخلي في العمل وتذكر أن بعض الميزات قد تكون مدفوعة.',
          },
          {
            q: 'ما التطبيقات المحلية للدردشة مع المستندات التي تعمل على Mac أو Windows أو أندرويد؟',
            a: 'تقارن هذه الصفحة ثلاثة تطبيقات لسطح المكتب. لجهاز بعينه توجد لكل منصة قائمة مستقلة، تشمل تطبيقات للهاتف: [أفضل تطبيقات الدردشة المحلية مع المستندات على Mac](/ar/power-local-llm/best-local-chat-with-documents-apps-for-mac)، و[أفضل تطبيقات الدردشة المحلية مع المستندات على Windows](/ar/power-local-llm/best-local-chat-with-documents-apps-for-windows)، و[أفضل تطبيقات الدردشة المحلية مع المستندات على أندرويد](/ar/power-local-llm/best-local-chat-with-documents-apps-for-android). ستجد في كل قائمة التطبيقات التي تدعم نظام التشغيل وصيغ الملفات لديك.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مقارنة AnythingLLM وPrivateGPT وOpen WebUI](/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag): أدوات RAG على الخادم.',
          '[RAG محلي لملفات PDF خطوة بخطوة](/ar/power-local-llm/local-rag-on-your-pdfs-step-by-step): دليل Ollama وAnythingLLM.',
          '[نماذج التضمين لـRAG المحلي](/ar/power-local-llm/best-embedding-models-local-rag): لتحسين الاسترجاع.',
          '[LM Studio مقابل Jan مقابل GPT4All](/ar/power-local-llm/lm-studio-vs-jan-vs-gpt4all): مقارنة أوسع للتطبيقات.',
          '[الدردشة مع أكثر من 1000 ملف PDF](/ar/power-local-llm/chat-with-1000-pdfs-locally): للمكتبات الكبيرة.',
          '[شرح RAG](/ar/prompt-engineering/rag-explained): كيف يعمل الاسترجاع.',
          '[أفضل تطبيقات الدردشة المحلية مع المستندات على Mac](/ar/power-local-llm/best-local-chat-with-documents-apps-for-mac): قائمة مستقلة للاستفسار عن ملفاتك على جهاز Mac.',
          '[أفضل تطبيقات الدردشة المحلية مع المستندات على Windows](/ar/power-local-llm/best-local-chat-with-documents-apps-for-windows): قائمة مستقلة للاستفسار عن ملفاتك على الحاسوب.',
          '[أفضل تطبيقات الدردشة المحلية مع المستندات على أندرويد](/ar/power-local-llm/best-local-chat-with-documents-apps-for-android): قائمة مستقلة للاستفسار عن ملفاتك على الهاتف.',
          '[مقارنة أدوات المعرفة والاسترجاع المحلية](/ar/power-local-llm/local-llm-knowledge-retrieval-compared): الدليل الذي يقارن تطبيقات الدردشة مع المستندات وأطر RAG وخلفيات البحث.',
          '[أفضل أدوات RAG المحلية](/ar/local-llms/best-local-rag-tools): قائمة بأدوات RAG المحلية، من تطبيقات الدردشة إلى الأطر وخلفيات البحث.',
          '[مركز Power Local LLM](/ar/power-local-llm): كل الأدلة.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[صيغ الملفات في شيفرة AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[استيراد صفحات الويب في شيفرة AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[محمّل OCR في شيفرة AnythingLLM](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[القيم الافتراضية لمساحة العمل في شيفرة AnythingLLM (عدد المقتطفات)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[القيم الافتراضية لمقسّم النص في شيفرة AnythingLLM (حجم المقطع)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[وثائق AnythingLLM حول الإرفاق والتضمين](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[ملف README لـAnythingLLM ويشمل القياس عن بُعد](https://github.com/Mintplex-Labs/anything-llm)',
          '[مواقع التخزين في AnythingLLM](https://docs.anythingllm.com/installation-desktop/storage)',
          '[وثائق LM Studio حول الدردشة مع المستندات](https://lmstudio.ai/docs/app/basics/rag)',
          '[سياسة خصوصية LM Studio](https://lmstudio.ai/app-privacy)',
          '[شروط استخدام LM Studio](https://lmstudio.ai/app-terms)',
          '[سجل تغييرات LM Studio](https://lmstudio.ai/changelog/lmstudio)',
          '[إعدادات المستندات في شيفرة Jan](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[ملف ترخيص Jan](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[محلل المستندات في شيفرة Jan](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[امتداد llama.cpp في شيفرة Jan (نموذج التضمين الاحتياطي)](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[صفحة خصوصية Jan](https://docs.jan.ai/desktop/privacy)',
          '[إصدارات Jan](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'أفضل تطبيقات الذكاء الاصطناعي المحلي مع ⁨RAG⁩ مدمج: 3 اختيارات للدردشة مع ملفاتك (بلا Python)',
      description: 'مقارنة الدردشة المدمجة مع المستندات في AnythingLLM وLM Studio وJan: الصيغ وOCR والخصوصية والتراخيص، استناداً إلى الوثائق الرسمية والشيفرة المصدرية.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      url: 'https://www.promptquorum.com/ar/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'ar'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan (تطبيق ذكاء اصطناعي محلي)',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: 'دردشة محلية مع المستندات',
        },
        {
          '@type': 'Thing',
          name: 'RAG مدمج',
        },
      ],
      inLanguage: 'ar',
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'تطبيقات ذكاء اصطناعي محلي لسطح المكتب مع RAG مدمج',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: 'دردشة مع المستندات بمساحات عمل وOCR مدمج وصيغ كثيرة. ترخيص MIT.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'أرفق PDF أو DOCX أو TXT، وتُبحث المستندات الطويلة عبر RAG. برنامج مملوك.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: 'إرفاق مدمج للمستندات مع إعدادات استرجاع قابلة للضبط. Apache 2.0.',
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
          item: 'https://www.promptquorum.com/ar/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'أفضل تطبيقات الذكاء الاصطناعي المحلي مع ⁨RAG⁩ مدمج',
          item: 'https://www.promptquorum.com/ar/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-26',
    last_full_refresh: '2026-12-26',
    next_refresh_due: '2027-06-26',
    designSkin: 'hub',
    theme: 'Easiest Desktop Apps',
    title: '내장 RAG 로컬 AI 앱 추천 3선: 벡터 DB 없이 파일과 대화하기',
    seoTitle: '내장 RAG 앱 추천 3선: 벡터 DB 없이 PDF 채팅',
    metaDescription: '내장 RAG 로컬 AI 앱 3선: AnythingLLM, LM Studio, Jan의 지원 형식, OCR, 개인정보, 라이선스를 비교합니다. Python 없이 PDF와 대화합니다.',
    twitterDescription: 'AnythingLLM, LM Studio, Jan은 내 PC에서 문서와 대화할 수 있습니다. 지원 형식, OCR, 사용 데이터, 라이선스를 비교합니다.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
    ],
    current_hardware_mentioned: [],
    audience: '벡터 DB나 Python 설정 없이 PDF, 계약서, 메모와 로컬에서 대화하려는 초보자와 실무자.',
    readTime: '8분 읽기',
    educationalLevel: 'Beginner',
    primaryTerm: '내장 RAG 로컬 AI 앱',
    targetKeywords: [
      '로컬 ai pdf 채팅',
      '내장 rag 앱',
      'lm studio rag 사용법',
      'jan 문서 확장',
      'anythingllm rag 설정',
      '오프라인 pdf 채팅',
    ],
    leadAnswerBlock: '**AnythingLLM, LM Studio, Jan은 내장 RAG를 갖춘 로컬 AI 앱입니다. 로컬 모델을 쓰면 벡터 데이터베이스나 Python 설정 없이 내 컴퓨터에서 PDF와 대화할 수 있습니다. AnythingLLM은 지원 형식이 가장 많고 스캔 PDF도 읽습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'PDF와 대화할 수 있는 RAG 내장 로컬 AI 앱은 무엇입니까?',
        answer: '가장 많은 형식, 스캔 PDF, 재사용 가능한 워크스페이스가 필요하면 AnythingLLM을, PDF·Word·텍스트 파일에 빠르게 질문하려면 LM Studio를, 청크 크기와 검색 구절 수를 조절할 수 있는 오픈 소스 앱을 원하면 Jan을 선택하십시오. 로컬 모델을 쓰면 세 앱 모두 문서를 로컬에서 처리합니다.',
        bullets: [
          'AnythingLLM: MIT 라이선스, 내장 OCR, 문서를 유지하는 워크스페이스',
          'LM Studio: 독점 소프트웨어, PDF·DOCX·TXT를 채팅에 바로 첨부',
          'Jan: Apache 2.0, 첨부 기능 내장, 검색 설정 조절 가능',
          '본인 문서로 시험하고 인용된 구절을 확인하십시오',
        ],
        updatedDate: '2026-12-26',
      },
    },
    toc: [
      {
        label: '핵심 내용',
        anchor: '#key-takeaways',
      },
      {
        label: '비교표',
        anchor: '#comparison-table',
      },
      {
        label: '어떤 앱을 고를까',
        anchor: '#which-one',
      },
      {
        label: '비교 방법',
        anchor: '#how-compared',
      },
      {
        label: 'AnythingLLM 사용법',
        anchor: '#anythingllm',
      },
      {
        label: 'LM Studio RAG',
        anchor: '#lm-studio',
      },
      {
        label: 'Jan RAG',
        anchor: '#jan',
      },
      {
        label: '시험용 질문',
        anchor: '#test-questions',
      },
      {
        label: '인용 확인',
        anchor: '#citations',
      },
      {
        label: '대용량 문서',
        anchor: '#large-files',
      },
      {
        label: '내장 RAG의 한계',
        anchor: '#outgrow',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 읽기',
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
        items: [
          '**AnythingLLM**은 PDF, Office 파일, EPUB, 텍스트, 웹페이지, 오디오, 이미지를 읽고 텍스트가 없는 PDF에는 OCR을 실행합니다.',
          '**LM Studio**는 설정이 거의 필요 없습니다. 짧은 문서는 전체가 모델에 전달되고 긴 문서는 RAG로 검색합니다.',
          '**Jan**은 문서 첨부를 내장하고 PDF, Office, CSV, HTML을 읽으며 청크 크기, 중첩, Top-K를 바꿀 수 있습니다.',
          '**개인정보 처리 방식이 다릅니다:** LM Studio는 텔레메트리가 없다고 밝히고, Jan은 수집 전에 동의를 구하며, AnythingLLM은 끌 수 있는 익명 사용 이벤트를 수집합니다.',
          '**로컬이 곧 법규 준수는 아닙니다:** 내 PC에서 처리하면 도움이 되지만 그것만으로 개인정보 보호법이나 비밀유지 의무를 충족하지는 않습니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '2026년 AnythingLLM, LM Studio, Jan은 어떻게 다릅니까?',
        content: '각 프로젝트의 문서와 소스 코드에 있는 내용을 정리한 표이며, 속도나 정확도 벤치마크가 아닙니다.',
        columns: [
          '앱',
          '지원 형식',
          '스캔 PDF',
          '라이선스',
          '사용 데이터',
        ],
        rows: [
          {
            '앱': '[AnythingLLM](https://anythingllm.com)',
            '지원 형식': 'PDF, DOCX, PPTX, XLSX, EPUB, TXT, MD 등',
            '스캔 PDF': 'OCR 내장',
            '라이선스': 'MIT',
            '사용 데이터': '익명, 끄기 가능',
          },
          {
            '앱': '[LM Studio](https://lmstudio.ai)',
            '지원 형식': 'PDF, DOCX, TXT',
            '스캔 PDF': 'OCR 설명 없음',
            '라이선스': '독점',
            '사용 데이터': '텔레메트리 없음(회사 발표)',
          },
          {
            '앱': '[Jan](https://jan.ai)',
            '지원 형식': 'PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, MD',
            '스캔 PDF': 'OCR 미지원(Jan 파서 기준 아직 미지원)',
            '라이선스': 'Apache 2.0',
            '사용 데이터': '분석은 동의 시',
          },
        ],
        callouts: [
          {
            type: 'note',
            text: '최신 릴리스: AnythingLLM 1.21.0(2026년 12월 11일), LM Studio 0.4.32(2026년 12월 19일), Jan 0.8.8(2026년 10월 28일).',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '어떤 앱을 선택해야 합니까?',
        content: [
          '**먼저 파일 형식으로, 다음으로 같은 문서를 얼마나 자주 쓰는지로 고르십시오.**',
          '**기기별 추가 목록:** 플랫폼마다 별도 목록이 있습니다. [Mac용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Windows용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-windows), [안드로이드용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-android).',
        ],
        columns: [
          '상황',
          '추천',
        ],
        rows: [
          {
            '상황': 'PDF 하나에 빠르게 질문',
            '추천': 'LM Studio',
          },
          {
            '상황': '반복해서 조회하는 문서 폴더',
            '추천': 'AnythingLLM',
          },
          {
            '상황': '스캔 PDF나 페이지 사진',
            '추천': 'AnythingLLM',
          },
          {
            '상황': 'EPUB, 웹페이지, 녹음 파일',
            '추천': 'AnythingLLM',
          },
          {
            '상황': '스프레드시트와 동의 기반 분석',
            '추천': 'Jan',
          },
          {
            '상황': '청크 크기와 Top-K 조절',
            '추천': 'Jan',
          },
          {
            '상황': '오픈 소스가 필수',
            '추천': 'Jan 또는 AnythingLLM',
          },
        ],
      },
      howWeTested: {
        id: 'how-compared',
        title: '이 비교의 방법',
        content: '**실제 사용 테스트가 아닌 자료 기반 비교입니다.** 세 프로젝트의 공식 문서, 개인정보 페이지, 공개 소스 코드를 확인했습니다. 속도, 메모리 사용량, 답변 정확도는 측정하지 않았으므로 점수를 매기지 않습니다.',
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM: 가장 폭넓은 형식 지원',
        content: '**AnythingLLM은 문서를 워크스페이스로 관리해 여러 대화에서 같은 파일을 쓸 수 있습니다.** 파일을 한 스레드에 첨부(전체 텍스트)하거나 워크스페이스에 임베딩(RAG)할 수 있습니다.',
        items: [
          '**설치:** [anythingllm.com](https://anythingllm.com)에서 macOS, Windows, Linux용 데스크톱 앱을 내려받습니다.',
          '**지원 형식:** PDF, DOCX, PPTX, XLSX, ODT, ODP, EPUB, TXT, MD, HTML, CSV, JSON, MBOX, 이미지, 텍스트로 변환되는 오디오·비디오.',
          '**스캔 PDF:** PDF에 텍스트가 없으면 OCR을 실행합니다. 기본 OCR 언어는 영어이므로 한국어 결과는 확인하십시오.',
          '**임베딩 모델:** 기본값은 all-MiniLM-L6-v2이며 모델 목록에 영어용으로 표시되어 있습니다. 다국어 모델, Ollama, LM Studio, LocalAI, 클라우드로 바꿀 수 있고 바꾼 뒤에는 다시 임베딩해야 합니다.',
          '**검색:** 기본적으로 4개의 조각을 모델에 전달하며 청크는 1,000자입니다.',
          '**사용 데이터:** 익명 텔레메트리가 기본으로 켜져 있으며 설정의 Privacy에서 끌 수 있습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '프로젝트마다 워크스페이스를 만드십시오. 임베딩한 문서는 해당 워크스페이스의 모든 스레드에서, Docker 다중 사용자 환경에서는 권한이 있는 모든 사용자가 쓸 수 있습니다.',
          },
        ],
      },
      lmStudioDeep: {
        id: 'lm-studio',
        title: 'LM Studio RAG: 첨부하고 질문하기',
        content: '**LM Studio에서는 문서를 채팅에 첨부하고 질문하면 됩니다.** [LM Studio 문서](https://lmstudio.ai/docs/app/basics/rag)에 따르면 컨텍스트에 들어가는 파일은 전체가 추가되고, 매우 긴 파일은 RAG로 처리합니다.',
        items: [
          '**설치:** [lmstudio.ai](https://lmstudio.ai)에서 macOS, Windows, Linux용을 내려받습니다.',
          '**지원 형식:** 문서에는 .pdf, .docx, .txt가 명시되어 있습니다.',
          '**범위:** 첨부 파일은 추가한 채팅 세션에 속합니다.',
          '**질문 요령:** 질문에 가능한 한 많은 맥락을 담으라고 안내합니다.',
          '**개인정보:** [개인정보 처리방침](https://lmstudio.ai/app-privacy)은 텔레메트리가 없고 로컬 대화와 문서는 전송되지 않는다고 밝힙니다. 업데이트 확인과 모델 검색은 회사 서버에 접속합니다.',
          '**클라우드 옵션:** 유료 클라우드 서비스도 있으며, 사용하면 프롬프트와 첨부 파일이 전송됩니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '회사는 별도의 에이전트 앱인 LM Studio Bionic도 출시했습니다. 이 절은 LM Studio 데스크톱 앱을 다룹니다.',
          },
        ],
      },
      janDeep: {
        id: 'jan',
        title: 'Jan RAG: 검색 설정을 조절하는 오픈 소스',
        content: '**Jan은 문서 첨부 기능을 내장하고 있어 별도 확장 기능을 설치할 필요가 없습니다.** 짧은 파일은 전체가 채팅에 들어가고 긴 파일은 나누어 로컬에서 임베딩합니다.',
        items: [
          '**설치:** [jan.ai](https://jan.ai)에서 macOS, Windows, Linux용을 내려받습니다.',
          '**지원 형식:** PDF, DOCX, PPTX, XLSX, CSV, HTML, TXT, Markdown 등.',
          '**파일 크기:** 기본 한도는 문서당 100 MB이며 200 MB까지 올릴 수 있습니다.',
          '**검색 설정:** 기본값은 청크 512자, 중첩 64자, Top-K 3이며 모두 변경할 수 있습니다.',
          '**임베딩 모델:** 설정이 없으면 Jan은 all-MiniLM-L6-v2를 대체로 사용하며, 없으면 내려받습니다.',
          '**사용 데이터:** Jan의 [개인정보 페이지](https://docs.jan.ai/desktop/privacy)에 따르면 동의하기 전에는 아무것도 수집하지 않습니다.',
        ],
        callouts: [
          {
            type: 'tip',
            text: '긴 문서에서 내용을 놓치면 Top-K나 청크 크기를 늘리십시오. 검색 텍스트가 많을수록 더 큰 컨텍스트가 필요합니다.',
          },
        ],
      },
      sampleQueries: {
        id: 'test-questions',
        title: '문서 채팅이 제대로 작동하는지 어떻게 확인합니까?',
        content: '**잘 아는 문서로 각 앱에 같은 다섯 가지 질문을 하십시오.**',
        columns: [
          '확인 항목',
          '질문',
          '좋은 답변',
        ],
        rows: [
          {
            '확인 항목': '단일 사실',
            '질문': '이 계약의 해지 통보 기간은?',
            '좋은 답변': '숫자와 조항을 제시',
          },
          {
            '확인 항목': '원문 인용',
            '질문': '해지에 관한 문장을 인용해 줘.',
            '좋은 답변': '원문과 정확히 일치',
          },
          {
            '확인 항목': '두 곳 연결',
            '질문': 'A와 B를 모두 언급한 절은?',
            '좋은 답변': '모든 절을 제시',
          },
          {
            '확인 항목': '모순 확인',
            '질문': '가격에 관해 모순이 있어?',
            '좋은 답변': '두 구절을 모두 제시',
          },
          {
            '확인 항목': '없는 정보',
            '질문': '문서에 없는 내용을 묻기',
            '좋은 답변': '문서에 없다고 답함',
          },
        ],
      },
      citations: {
        id: 'citations',
        title: '인용은 어떻게 확인합니까?',
        content: '**인용은 확인해야 할 단서이지 증거가 아닙니다.** 검색이 틀린 구절을 고를 수 있고, 로컬 모델이 맞는 구절을 잘못 읽을 수도 있습니다.',
        items: [
          '**구절 열기:** AnythingLLM은 답변의 출처를 표시합니다. 열어서 읽으십시오.',
          '**원본 검색:** 파일명만 알려 주면 인용된 단어를 원본에서 검색하십시오.',
          '**전체 텍스트 모드:** 짧은 파일이 전체로 전달되면 확인할 개별 구절이 없을 수 있습니다.',
          '**중요한 용도:** 법률·의료·재무 내용은 사람이 원문과 대조해야 합니다.',
        ],
      },
      largeFiles: {
        id: 'large-files',
        title: '대용량 문서는 어떻게 처리됩니까?',
        content: '**문서가 컨텍스트에 들어가지 않으면 세 앱 모두 검색 방식을 사용하거나 제안합니다.** 확인한 자료에는 신뢰할 만한 최대 문서 수가 없었습니다.',
        items: [
          '**AnythingLLM:** 첨부가 컨텍스트를 초과하면 임베딩을 제안합니다.',
          '**LM Studio:** 매우 긴 문서는 자동으로 RAG를 사용합니다.',
          '**Jan:** Auto 모드에서는 컨텍스트의 75% 미만일 때만 직접 넣고, 그 이상이면 임베딩합니다.',
          '**요약은 더 어렵습니다:** 검색은 몇 개 구절만 가져오므로 장별로 요약하십시오.',
        ],
      },
      outgrow: {
        id: 'outgrow',
        title: '언제 내장 RAG를 넘어서야 합니까?',
        content: '**여러 사람이 같은 문서를 써야 하거나 더 세밀한 제어가 필요하면 서버 구성으로 옮기십시오.**',
        items: [
          '**팀 사용:** AnythingLLM의 다중 사용자와 권한 기능은 Docker 버전에 있습니다.',
          '**맞춤 청킹:** LlamaIndex나 LangChain으로 구성합니다.',
          '**여러 출처 통합 검색:** Qdrant나 pgvector 같은 공용 벡터 DB를 사용합니다.',
          '**자체 소프트웨어용 API:** Docker의 AnythingLLM이나 Open WebUI를 운영합니다.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'PDF와 스프레드시트를 색인하는 데스크톱 도구는 무엇입니까?',
            a: 'AnythingLLM은 PDF와 XLSX를, Jan은 PDF, XLSX, CSV를 읽습니다. LM Studio 문서에 나온 첨부 형식은 PDF, DOCX, TXT뿐입니다. 큰 표는 나뉘면서 값과 열 제목이 분리될 수 있으니 확인하십시오.',
          },
          {
            q: '스캔 PDF를 읽을 수 있습니까?',
            a: 'AnythingLLM은 PDF에 텍스트가 없으면 자동으로 OCR을 실행합니다. LM Studio에서는 문서화된 OCR을 확인하지 못했고, Jan의 문서 파서는 OCR이 아직 지원되지 않는다고 표시하므로 OCRmyPDF 등으로 먼저 텍스트 레이어를 추가하십시오.',
          },
          {
            q: '오프라인에서 작동합니까?',
            a: '예. 앱, 채팅 모델, 필요한 경우 임베딩 모델이나 OCR 언어 데이터를 내려받은 뒤에는 작동합니다. 다운로드, 업데이트 확인, 웹페이지 가져오기에는 연결이 필요합니다.',
          },
          {
            q: '문서가 내 컴퓨터 밖으로 나갑니까?',
            a: '로컬 모델과 로컬 임베더를 쓰면 처리는 내 PC에서 이루어집니다. 클라우드 모델이나 서비스를 연결하면 달라집니다. 사용 통계는 별개이므로 각 앱의 설정을 확인하십시오.',
          },
          {
            q: '민감한 의료·법률 문서에 사용할 수 있습니까?',
            a: '로컬 처리는 데이터에 접근하는 주체를 줄이지만, 그것만으로 개인정보 보호법, HIPAA, 비밀유지 의무를 충족하지는 않습니다. 디스크 암호화, 접근 통제, 보관 기간 규칙이 필요하고 조직에서는 개인정보 보호책임자의 승인이 필요합니다. 법률 자문이 아닙니다.',
          },
          {
            q: '문서를 몇 개까지 넣을 수 있습니까?',
            a: '확인한 자료에는 고정된 상한이 없었습니다. 메모리, 디스크, 임베딩 모델, 문서 길이에 따라 다릅니다. 나누어 추가하면서 검색 결과를 시험하십시오.',
          },
          {
            q: 'AnythingLLM은 문서를 어디에 저장합니까?',
            a: '공식 문서에 따르면 macOS는 ~/Library/Application Support/anythingllm-desktop/storage, Windows는 %APPDATA%\\anythingllm-desktop\\storage, Linux는 ~/.config/anythingllm-desktop/storage입니다.',
          },
          {
            q: '답변에 출처가 표시됩니까?',
            a: 'AnythingLLM은 채팅에 출처를 표시합니다. Jan에는 반환하는 인용 수를 제한하는 설정이 있습니다. LM Studio의 문서 채팅 안내에는 인용 기능 설명이 없으므로 해당 구절을 인용하게 한 뒤 확인하십시오.',
          },
          {
            q: '임베딩 모델을 바꿀 수 있습니까?',
            a: 'AnythingLLM에서는 가능하며 이후 문서를 다시 임베딩해야 합니다. Jan은 로컬 임베딩 모델을 사용하며, 설정이 없으면 all-MiniLM-L6-v2를 대체로 사용하고 없으면 내려받습니다. LM Studio의 문서 채팅 안내에는 선택 방법이 없습니다.',
          },
          {
            q: '무료입니까?',
            a: 'AnythingLLM(MIT)과 Jan(Apache 2.0)은 오픈 소스입니다. LM Studio는 독점 소프트웨어이며, 약관은 개인 및 사내 업무 사용을 허용하고 일부 기능은 유료일 수 있다고 안내합니다.',
          },
          {
            q: 'Mac, Windows, 안드로이드에서 쓸 수 있는 로컬 문서 채팅 앱은 무엇입니까?',
            a: '이 페이지는 데스크톱 앱 3개를 비교합니다. 특정 기기에 맞춰 고르려면 플랫폼마다 별도 목록이 있으며, 휴대폰용 앱도 포함됩니다: [Mac용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-mac), [Windows용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-windows), [안드로이드용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-android). 각 목록에서 지원하는 운영체제와 파일 형식을 확인할 수 있습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽기',
        items: [
          '[AnythingLLM, PrivateGPT, Open WebUI 비교](/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag): 서버형 RAG 도구.',
          '[PDF 로컬 RAG 단계별 구축](/ko/power-local-llm/local-rag-on-your-pdfs-step-by-step): Ollama와 AnythingLLM 튜토리얼.',
          '[로컬 RAG용 임베딩 모델](/ko/power-local-llm/best-embedding-models-local-rag): 검색 품질을 높일 때.',
          '[LM Studio, Jan, GPT4All 비교](/ko/power-local-llm/lm-studio-vs-jan-vs-gpt4all): 문서 채팅 외의 비교.',
          '[1,000개 이상의 PDF와 로컬 채팅](/ko/power-local-llm/chat-with-1000-pdfs-locally): 대규모 자료용.',
          '[RAG 설명](/ko/prompt-engineering/rag-explained): 검색 증강의 원리.',
          '[Mac용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-mac): Mac에서 내 파일에 질문하는 별도 목록.',
          '[Windows용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-windows): PC에서 내 파일에 질문하는 별도 목록.',
          '[안드로이드용 로컬 문서 채팅 앱 추천 8선](/ko/power-local-llm/best-local-chat-with-documents-apps-for-android): 폰에서 내 파일에 질문하는 별도 목록.',
          '[로컬 지식·검색 도구 비교](/ko/power-local-llm/local-llm-knowledge-retrieval-compared): 문서 채팅 앱, RAG 프레임워크, 검색 백엔드를 비교하는 가이드.',
          '[로컬 RAG 도구 추천 10선](/ko/local-llms/best-local-rag-tools): 채팅 앱부터 프레임워크, 검색 백엔드까지 다루는 로컬 RAG 도구 목록.',
          '[Power Local LLM 허브](/ko/power-local-llm): 전체 가이드.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[AnythingLLM 소스 코드의 지원 형식](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/utils/constants.js)',
          '[AnythingLLM 소스 코드의 웹페이지 가져오기](https://github.com/Mintplex-Labs/anything-llm/blob/master/collector/processLink/index.js)',
          '[AnythingLLM 소스 코드의 OCR 로더](https://github.com/Mintplex-Labs/anything-llm/tree/master/collector/utils/OCRLoader)',
          '[AnythingLLM 소스 코드의 워크스페이스 기본값(조각 수)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/models/workspace.js)',
          '[AnythingLLM 소스 코드의 텍스트 분할 기본값(청크 크기)](https://github.com/Mintplex-Labs/anything-llm/blob/master/server/utils/TextSplitter/index.js)',
          '[AnythingLLM 문서: 첨부와 임베딩](https://docs.anythingllm.com/chatting-with-documents/introduction)',
          '[AnythingLLM README(텔레메트리 포함)](https://github.com/Mintplex-Labs/anything-llm)',
          '[AnythingLLM 저장 위치](https://docs.anythingllm.com/installation-desktop/storage)',
          '[LM Studio 문서: 문서와 채팅](https://lmstudio.ai/docs/app/basics/rag)',
          '[LM Studio 개인정보 처리방침](https://lmstudio.ai/app-privacy)',
          '[LM Studio 이용 약관](https://lmstudio.ai/app-terms)',
          '[LM Studio 변경 기록](https://lmstudio.ai/changelog/lmstudio)',
          '[Jan 소스 코드의 문서 설정](https://github.com/janhq/jan/blob/main/extensions/rag-extension/package.json)',
          '[Jan 라이선스 파일](https://github.com/janhq/jan/blob/main/LICENSE)',
          '[Jan 소스 코드의 문서 파서](https://github.com/janhq/jan/blob/main/src-tauri/plugins/tauri-plugin-rag/src/parser.rs)',
          '[Jan 소스 코드의 llama.cpp 확장(대체 임베딩 모델)](https://github.com/janhq/jan/blob/main/extensions/llamacpp-extension/src/index.ts)',
          '[Jan 개인정보 페이지](https://docs.jan.ai/desktop/privacy)',
          '[Jan 릴리스](https://github.com/janhq/jan/releases)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '내장 RAG 로컬 AI 앱 추천 3선: 벡터 DB 없이 파일과 대화하기',
      description: '공식 문서와 소스 코드를 바탕으로 AnythingLLM, LM Studio, Jan의 내장 문서 채팅을 지원 형식, OCR, 개인정보, 라이선스로 비교합니다.',
      datePublished: '2026-05-07',
      dateModified: '2026-12-26',
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/power-local-llm/local-ai-app-with-built-in-rag',
      image: buildOgImageObject(OG_SLUG, 'ko'),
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
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'Thing',
          name: 'AnythingLLM',
        },
        {
          '@type': 'Thing',
          name: 'LM Studio',
        },
        {
          '@type': 'Thing',
          name: 'Jan (로컬 AI 앱)',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
        {
          '@type': 'Thing',
          name: '로컬 문서 채팅',
        },
        {
          '@type': 'Thing',
          name: '내장 RAG',
        },
      ],
    },
    itemListSchema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'RAG 내장 로컬 AI 데스크톱 앱',
      numberOfItems: 3,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'AnythingLLM',
          description: '워크스페이스, 내장 OCR, 다양한 형식을 지원하는 문서 채팅. MIT 라이선스.',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'LM Studio',
          description: 'PDF, DOCX, TXT를 채팅에 첨부하고 긴 문서는 RAG로 검색. 독점.',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Jan',
          description: '검색 설정을 조절할 수 있는 문서 첨부 내장. Apache 2.0.',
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
          item: 'https://www.promptquorum.com/ko',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/ko/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: '내장 RAG 로컬 AI 앱 추천 3선',
          item: 'https://www.promptquorum.com/ko/power-local-llm/local-ai-app-with-built-in-rag',
        },
      ],
    },
  },
}
