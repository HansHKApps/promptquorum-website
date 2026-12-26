// Power Local LLM — AnythingLLM vs PrivateGPT vs Open WebUI: Best Local RAG in 2026
// Slug: anythingllm-vs-privategpt-vs-openwebui-rag
// All 9 locales authored (en/de/fr/ja/zh/es/pt/ar/ko).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { buildOgImageObject } from '@/lib/imageObjectSchema';

const OG_SLUG = 'anythingllm-vs-privategpt-vs-openwebui-rag';

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM vs PrivateGPT vs Open WebUI: Local RAG (2026)',
    seoTitle: 'AnythingLLM vs Open WebUI vs PrivateGPT: Local RAG 2026',
    intro:
      'AnythingLLM, PrivateGPT and Open WebUI all let you ask questions about your own documents with local models, but they are different kinds of software. This comparison is based on each project\'s README, documentation and license, read on 26 December 2026. We have not installed or benchmarked these tools for this page, so it gives no speed or accuracy figures.',
    metaDescription:
      'AnythingLLM, PrivateGPT and Open WebUI compared for local document chat: what each one is, how it installs, its license, citations, embedding models and users.',
    twitterDescription:
      'AnythingLLM, PrivateGPT or Open WebUI? A documentation-based comparison of license, install, citations and multi-user support.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      'Readers choosing a self-hosted tool for chatting with their own documents.',
    readTime: '5 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'local RAG platform',
    targetKeywords: [
      'anythingllm vs privategpt',
      'open webui rag',
      'best local rag 2026',
      'self-hosted rag comparison',
      'privategpt rag',
      'anythingllm scaling',
    ],
    leadAnswerBlock:
      '**Our editorial pick: AnythingLLM for a ready-made desktop app for document chat, Open WebUI for a shared web platform with roles and groups, and PrivateGPT if you want an API to build your own application on.** These picks rest on documented features, not on our own tests.',
    quickAnswerTop: {
      en: {
        question: 'Which self-hosted RAG tool should you pick: AnythingLLM, PrivateGPT or Open WebUI?',
        answer: 'It depends on what you need. **AnythingLLM** is a desktop and Docker app built around document workspaces. **Open WebUI** is a web platform for many users. **PrivateGPT** is an API layer that needs a separate model server.',
        bullets: [
          'AnythingLLM: MIT license, desktop app for Mac, Windows and Linux, source citations; multi-user only in the Docker version.',
          'Open WebUI: installs with pip or Docker, has roles, groups and permissions, and optional hybrid search with reranking.',
          'PrivateGPT: Apache 2.0 API that connects to an OpenAI-compatible server such as Ollama, llama.cpp or vLLM.',
          'Changing the embedding model means indexing your documents again.',
        ],
        updatedDate: '2026-08-27',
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
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: 'Citations',
        anchor: '#citations',
      },
      {
        label: 'Embedding Models',
        anchor: '#embedding-flexibility',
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
          '**AnythingLLM** is an MIT-licensed app for document chat with a desktop version and a Docker version.',
          '**PrivateGPT** is now an API layer: it does not run models itself and ships a workbench UI for testing.',
          '**Open WebUI** is a self-hosted web platform with knowledge bases, citations and role-based access control.',
          '**Licenses differ:** Open WebUI uses its own license, which requires keeping the Open WebUI branding, with exceptions.',
          '**No benchmark here:** we did not measure speed, accuracy or scaling limits for these tools.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'How do AnythingLLM, PrivateGPT and Open WebUI compare?',
        columns: [
          'Feature',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            Feature: 'What it is',
            AnythingLLM: 'Desktop and Docker app',
            PrivateGPT: 'API layer with a test UI',
            'Open WebUI': 'Self-hosted web platform',
          },
          {
            Feature: 'License',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            Feature: 'Install',
            AnythingLLM: 'Desktop installer or Docker',
            PrivateGPT: 'Homebrew or uv',
            'Open WebUI': 'pip or Docker',
          },
          {
            Feature: 'Model runtime',
            AnythingLLM: 'Local or cloud providers',
            PrivateGPT: 'Needs a separate server',
            'Open WebUI': 'Ollama or compatible API',
          },
          {
            Feature: 'Citations',
            AnythingLLM: 'Yes',
            PrivateGPT: 'Yes',
            'Open WebUI': 'Yes',
          },
          {
            Feature: 'Multi-user',
            AnythingLLM: 'Docker version only',
            PrivateGPT: 'Not covered in the README',
            'Open WebUI': 'Roles, groups, permissions',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Which One Should You Pick?',
        content: 'These are editorial picks based on documented features.',
        items: [
          '**Choose AnythingLLM** if you want to install a desktop app and start adding documents, or need a Docker instance with several users.',
          '**Choose Open WebUI** if several people should share one web interface and you need roles and groups.',
          '**Choose PrivateGPT** if you are a developer who wants retrieval with citations behind an API and will build your own front end.',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) by Mintplex Labs is MIT-licensed. Its README lists desktop apps for Mac, Windows and Linux, drag-and-drop uploads with source citations, a built-in embedder by default and LanceDB as the default vector database, with PGVector, Qdrant, Weaviate, Milvus and others as options. Multi-user accounts and permissions are in the Docker version only. It collects anonymous usage telemetry, which you can switch off under Privacy in the app or with `DISABLE_TELEMETRY=true`.',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt) is Apache 2.0 licensed. Its README describes an API layer following the Claude API model, with file ingestion, retrieval with citations and MCP connectors. It does not run models itself: you point it at an OpenAI-compatible server such as Ollama, llama.cpp or vLLM. The built-in workbench at `/ui` is meant for demos and testing; the API is the product.',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui) installs with pip or Docker and is built to run offline. Uploaded files and knowledge bases are answered with citations back to the file. Admins can turn on hybrid search (BM25 plus vectors with reranking), which is off by default. Access is managed with roles, permissions and groups. The [license](https://github.com/open-webui/open-webui/blob/main/LICENSE) forbids removing Open WebUI branding, except for deployments with 50 or fewer users in 30 days, or with written permission or an enterprise license.',
      },
      citations: {
        id: 'citations',
        title: 'Citations',
        content: 'All three document source citations: AnythingLLM in its chat interface, PrivateGPT in its retrieval API, and Open WebUI for uploaded files and knowledge bases. A citation shows which passage was used; it does not prove the answer is right, so open the source for anything important.',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: 'Embedding Models',
        content: 'AnythingLLM uses a built-in embedder by default and can use Ollama or LM Studio instead. PrivateGPT takes embeddings from an OpenAI-compatible endpoint you choose. Open WebUI defaults to `sentence-transformers/all-MiniLM-L6-v2` and can use Ollama, OpenAI or Azure OpenAI; its [documentation](https://docs.openwebui.com/features/knowledge/document-settings) says to re-index after changing the model, because vectors from different models do not mix.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which is best for document chat?',
            a: 'There is no single best one. Our editorial pick is AnythingLLM for a desktop app, Open WebUI for a shared web platform and PrivateGPT for developers who need an API.',
          },
          {
            q: 'Which is easiest to install?',
            a: 'AnythingLLM offers a desktop installer. Open WebUI installs with pip or one Docker command. PrivateGPT installs with Homebrew or uv and also needs a running model server.',
          },
          {
            q: 'Can they run offline?',
            a: 'Yes, when you use local models and local embeddings. Downloads of the apps and models need a connection first, and some features can call outside services if you enable them.',
          },
          {
            q: 'Are they free?',
            a: 'The source is available at no cost. AnythingLLM is MIT, PrivateGPT is Apache 2.0, and Open WebUI has its own license with a branding condition. Check the license before commercial use.',
          },
          {
            q: 'Do they cite sources?',
            a: 'Yes, all three document citations. Check the cited passage before relying on an answer.',
          },
          {
            q: 'What happens if I change the embedding model?',
            a: 'Index your documents again, because old vectors do not match the new model.',
          },
          {
            q: 'Does AnythingLLM send telemetry?',
            a: 'It collects anonymous usage data through PostHog. You can disable it in the Privacy settings or with `DISABLE_TELEMETRY=true`.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Langflow Review 2026: The IBM-Owned Alternative to Flowise](/power-local-llm/langflow-visual-ai-orchestration-review) — a visual RAG/agent builder with dedicated Astra DB and vector store components.',
          '[Quivr Review: The Former "Second Brain" Is Now a Search Engine](/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr V2 is an MIT-licensed, self-hosted engine for document search and alerts, not a chat app.',
          '[Local RAG on Your PDFs Step by Step](/power-local-llm/local-rag-on-your-pdfs-step-by-step) — practical walkthrough once you have picked a platform.',
          '[Best Embedding Models for Local RAG 2026](/power-local-llm/best-embedding-models-local-rag) — the deeper technical layer behind retrieval quality.',
          '[Chat With 1,000 PDFs Locally](/power-local-llm/chat-with-1000-pdfs-locally) — for large document collections.',
          '[llama.cpp Explained: The Engine Powering Ollama (2026)](/power-local-llm/llama-cpp-explained) — the local inference engine several of these RAG tools connect to under the hood.',
          '[Local AI Apps With Built-In RAG](/power-local-llm/local-ai-app-with-built-in-rag) — the simpler beginner-friendly tier (LM Studio, Jan, AnythingLLM desktop) for readers who realise they want simpler.',
          '[RAG Explained: How to Ground AI Answers in Real Data (2026)](/prompt-engineering/rag-explained) — the concept layer for retrieval-augmented generation.',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — sizing GPU and RAM for RAG workloads.',
          '[Power Local LLM Hub](/power-local-llm) — full guide library.',
          '[AnythingLLM vs PrivateGPT vs OpenWebUI (Português)](/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag) — versão em português deste guia',
          '[Flowise Review: Visual LangChain Builder Is Shutting Down](/power-local-llm/flowise-ai-visual-workflow-builder-review) — what the shutdown means if you are evaluating Flowise for RAG or agent prototyping.',
          '[Dify Review: Open-Source LLMOps Platform](/power-local-llm/dify-ai-workflow-builder-review) — an all-in-one workflow builder, RAG pipeline, and agent framework, and how its license differs from plain Apache 2.0.',
          '[h2oGPT Review: Features, Setup, and Archived Status](/power-local-llm/h2ogpt-review) — a similarly feature-heavy RAG and document-chat tool from H2O.ai, now archived; a case study in checking maintenance status before you build on a tool.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM vs PrivateGPT vs Open WebUI: Lokales RAG (2026)',
    seoTitle: 'AnythingLLM vs Open WebUI vs PrivateGPT: Lokales RAG 2026',
    intro:
      'Mit AnythingLLM, PrivateGPT und Open WebUI können Sie Fragen zu eigenen Dokumenten an lokale Modelle stellen, doch es handelt sich um verschiedene Arten von Software. Dieser Vergleich beruht auf README, Dokumentation und Lizenz der Projekte, gelesen am 26. Dezember 2026. Für diese Seite haben wir die Werkzeuge weder installiert noch gemessen, daher nennt sie keine Geschwindigkeits- oder Genauigkeitswerte.',
    metaDescription:
      'AnythingLLM, PrivateGPT und Open WebUI für den lokalen Dokumenten-Chat im Vergleich: Art, Installation, Lizenz, Quellenangaben, Einbettungsmodelle und Nutzer.',
    twitterDescription:
      'AnythingLLM, PrivateGPT oder Open WebUI? Ein Vergleich anhand der Dokumentation: Lizenz, Installation, Quellen und Mehrbenutzerbetrieb.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      'Leser, die ein selbst gehostetes Werkzeug für den Chat mit eigenen Dokumenten auswählen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Advanced',
    primaryTerm: 'lokale RAG-Plattform',
    targetKeywords: [
      'anythingllm vs privategpt',
      'open webui rag',
      'beste lokale rag 2026',
      'selbstgehosteter rag-vergleich',
      'privategpt rag',
      'anythingllm skalierung',
    ],
    leadAnswerBlock:
      '**Unsere redaktionelle Wahl: AnythingLLM als fertige Desktop-App für den Dokumenten-Chat, Open WebUI als gemeinsame Web-Plattform mit Rollen und Gruppen und PrivateGPT, wenn Sie eine API für eine eigene Anwendung möchten.** Die Empfehlungen stützen sich auf dokumentierte Funktionen, nicht auf eigene Tests.',
    quickAnswerTop: {
      de: {
        question: 'Welches selbst gehostete RAG-Werkzeug passt: AnythingLLM, PrivateGPT oder Open WebUI?',
        answer: 'Das hängt vom Bedarf ab. **AnythingLLM** ist eine Desktop- und Docker-App rund um Dokumenten-Arbeitsbereiche. **Open WebUI** ist eine Web-Plattform für viele Nutzer. **PrivateGPT** ist eine API-Schicht, die einen separaten Modellserver braucht.',
        bullets: [
          'AnythingLLM: MIT-Lizenz, Desktop-App für Mac, Windows und Linux, Quellenangaben; Mehrbenutzerbetrieb nur in der Docker-Version.',
          'Open WebUI: Installation per pip oder Docker, Rollen, Gruppen und Rechte, optional hybride Suche mit Reranking.',
          'PrivateGPT: API unter Apache 2.0, die sich mit einem OpenAI-kompatiblen Server wie Ollama, llama.cpp oder vLLM verbindet.',
          'Wer das Einbettungsmodell wechselt, muss die Dokumente neu indexieren.',
        ],
        updatedDate: '2026-08-27',
      },
    },
    toc: [
      {
        label: 'Kernpunkte',
        anchor: '#key-takeaways',
      },
      {
        label: 'Vergleichstabelle',
        anchor: '#comparison-table',
      },
      {
        label: 'Welches sollten Sie wählen?',
        anchor: '#which-one',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: 'Quellenangaben',
        anchor: '#citations',
      },
      {
        label: 'Einbettungsmodelle',
        anchor: '#embedding-flexibility',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM** ist eine App unter MIT-Lizenz für den Dokumenten-Chat, als Desktop- und Docker-Version.',
          '**PrivateGPT** ist heute eine API-Schicht: Es führt selbst keine Modelle aus und bringt eine Test-Oberfläche mit.',
          '**Open WebUI** ist eine selbst gehostete Web-Plattform mit Wissensdatenbanken, Quellenangaben und rollenbasierter Zugriffskontrolle.',
          '**Die Lizenzen unterscheiden sich:** Open WebUI nutzt eine eigene Lizenz, die mit Ausnahmen den Erhalt des Open-WebUI-Brandings verlangt.',
          '**Kein Benchmark:** Geschwindigkeit, Genauigkeit und Skalierungsgrenzen haben wir nicht gemessen.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Wie unterscheiden sich AnythingLLM, PrivateGPT und Open WebUI?',
        columns: [
          'Merkmal',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            Merkmal: 'Art',
            AnythingLLM: 'Desktop- und Docker-App',
            PrivateGPT: 'API-Schicht mit Test-UI',
            'Open WebUI': 'Selbst gehostete Web-Plattform',
          },
          {
            Merkmal: 'Lizenz',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            Merkmal: 'Installation',
            AnythingLLM: 'Desktop-Installer oder Docker',
            PrivateGPT: 'Homebrew oder uv',
            'Open WebUI': 'pip oder Docker',
          },
          {
            Merkmal: 'Modell-Laufzeit',
            AnythingLLM: 'Lokale oder Cloud-Anbieter',
            PrivateGPT: 'Braucht separaten Server',
            'Open WebUI': 'Ollama oder kompatible API',
          },
          {
            Merkmal: 'Quellenangaben',
            AnythingLLM: 'Ja',
            PrivateGPT: 'Ja',
            'Open WebUI': 'Ja',
          },
          {
            Merkmal: 'Mehrbenutzer',
            AnythingLLM: 'Nur Docker-Version',
            PrivateGPT: 'Im README nicht beschrieben',
            'Open WebUI': 'Rollen, Gruppen, Rechte',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Welches sollten Sie wählen?',
        content: 'Redaktionelle Empfehlungen auf Grundlage dokumentierter Funktionen.',
        items: [
          '**Wählen Sie AnythingLLM**, wenn Sie eine Desktop-App installieren und gleich Dokumente hinzufügen möchten oder eine Docker-Instanz für mehrere Nutzer brauchen.',
          '**Wählen Sie Open WebUI**, wenn mehrere Personen eine Weboberfläche teilen sollen und Sie Rollen und Gruppen brauchen.',
          '**Wählen Sie PrivateGPT**, wenn Sie als Entwickler Retrieval mit Quellenangaben hinter einer API wollen und die Oberfläche selbst bauen.',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) von Mintplex Labs steht unter der MIT-Lizenz. Das README nennt Desktop-Apps für Mac, Windows und Linux, Uploads per Drag-and-drop mit Quellenangaben, standardmäßig einen eingebauten Embedder und LanceDB als Vektordatenbank, alternativ PGVector, Qdrant, Weaviate, Milvus und andere. Mehrbenutzerkonten und Rechte gibt es nur in der Docker-Version. Die App erhebt anonyme Nutzungsdaten, die Sie unter Privacy in der App oder mit `DISABLE_TELEMETRY=true` abschalten können.',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt) steht unter Apache 2.0. Laut README ist es eine API-Schicht nach dem Vorbild der Claude API mit Dateiimport, Retrieval mit Quellenangaben und MCP-Konnektoren. Es führt selbst keine Modelle aus: Sie verbinden es mit einem OpenAI-kompatiblen Server wie Ollama, llama.cpp oder vLLM. Die Oberfläche unter `/ui` ist für Demos und Tests gedacht; das Produkt ist die API.',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui) wird per pip oder Docker installiert und ist für den Offline-Betrieb ausgelegt. Antworten zu hochgeladenen Dateien und Wissensdatenbanken verweisen auf die Datei. Admins können die hybride Suche (BM25 plus Vektoren mit Reranking) einschalten, die standardmäßig aus ist. Der Zugriff wird über Rollen, Rechte und Gruppen gesteuert. Die [Lizenz](https://github.com/open-webui/open-webui/blob/main/LICENSE) verbietet das Entfernen des Open-WebUI-Brandings, außer bei höchstens 50 Endnutzern innerhalb von 30 Tagen, mit schriftlicher Genehmigung oder Enterprise-Lizenz.',
      },
      citations: {
        id: 'citations',
        title: 'Quellenangaben',
        content: 'Alle drei dokumentieren Quellenangaben: AnythingLLM in der Chat-Oberfläche, PrivateGPT in der Retrieval-API und Open WebUI für hochgeladene Dateien und Wissensdatenbanken. Eine Quellenangabe zeigt die verwendete Passage, beweist aber nicht die Richtigkeit der Antwort. Prüfen Sie bei Wichtigem die Quelle.',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: 'Einbettungsmodelle',
        content: 'AnythingLLM nutzt standardmäßig einen eingebauten Embedder und kann stattdessen Ollama oder LM Studio verwenden. PrivateGPT bezieht Einbettungen von einem OpenAI-kompatiblen Endpunkt Ihrer Wahl. Open WebUI verwendet standardmäßig `sentence-transformers/all-MiniLM-L6-v2` und unterstützt auch Ollama, OpenAI oder Azure OpenAI; laut [Dokumentation](https://docs.openwebui.com/features/knowledge/document-settings) ist nach einem Modellwechsel neu zu indexieren, weil sich Vektoren verschiedener Modelle nicht mischen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Was ist am besten für den Dokumenten-Chat?',
            a: 'Ein generell bestes Werkzeug gibt es nicht. Unsere redaktionelle Wahl: AnythingLLM als Desktop-App, Open WebUI als gemeinsame Web-Plattform, PrivateGPT für Entwickler, die eine API brauchen.',
          },
          {
            q: 'Was lässt sich am einfachsten installieren?',
            a: 'AnythingLLM bietet einen Desktop-Installer. Open WebUI wird per pip oder mit einem Docker-Befehl installiert. PrivateGPT wird per Homebrew oder uv installiert und braucht zusätzlich einen laufenden Modellserver.',
          },
          {
            q: 'Funktionieren sie offline?',
            a: 'Ja, mit lokalen Modellen und lokalen Einbettungen. Für den Download von Apps und Modellen ist vorher eine Verbindung nötig, und manche Funktionen rufen externe Dienste auf, wenn Sie sie aktivieren.',
          },
          {
            q: 'Sind sie kostenlos?',
            a: 'Der Quellcode ist kostenlos verfügbar. AnythingLLM steht unter MIT, PrivateGPT unter Apache 2.0, Open WebUI hat eine eigene Lizenz mit Branding-Bedingung. Prüfen Sie die Lizenz vor kommerzieller Nutzung.',
          },
          {
            q: 'Geben sie Quellen an?',
            a: 'Ja, alle drei dokumentieren Quellenangaben. Prüfen Sie die zitierte Passage, bevor Sie sich auf eine Antwort verlassen.',
          },
          {
            q: 'Was passiert beim Wechsel des Einbettungsmodells?',
            a: 'Indexieren Sie Ihre Dokumente neu, denn alte Vektoren passen nicht zum neuen Modell.',
          },
          {
            q: 'Sendet AnythingLLM Telemetrie?',
            a: 'Die App erhebt anonyme Nutzungsdaten über PostHog. Sie können das in den Datenschutzeinstellungen oder mit `DISABLE_TELEMETRY=true` abschalten.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Literatur',
        items: [
          '[Langflow 2026: Visueller LangChain-Builder unter IBM, MIT-Lizenz](/de/power-local-llm/langflow-visual-ai-orchestration-review) — ein visueller RAG-/Agenten-Builder mit eigenen Astra-DB- und Vektordatenbank-Komponenten.',
          '[Quivr-Rezension: Aus dem „Second Brain“ wurde eine Suchmaschine](/de/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr V2 ist eine selbst gehostete Engine mit MIT-Lizenz für Dokumentsuche und Alerts, keine Chat-App.',
          '[Lokale RAG für Ihre PDFs Schritt für Schritt](/de/power-local-llm/local-rag-on-your-pdfs-step-by-step) — praktische Anleitung, sobald Sie eine Plattform gewählt haben.',
          '[Beste Einbettungsmodelle für lokale RAG 2026](/de/power-local-llm/best-embedding-models-local-rag) — die tiefere technische Schicht hinter Abrufqualität.',
          '[Chat mit 1.000 PDFs lokal](/de/power-local-llm/chat-with-1000-pdfs-locally) — für große Dokumentbestände.',
          '[Lokale AI-Apps mit eingebauter RAG](/de/power-local-llm/local-ai-app-with-built-in-rag) — die einfachere anfängerfreundliche Ebene (LM Studio, Jan, AnythingLLM Desktop) für Leser, die erkennen, dass sie Einfacheres wünschen.',
          '[RAG erklärt: Wie Sie AI-Antworten in echten Daten verankern (2026)](/de/prompt-engineering/rag-explained) — die Konzept-Ebene für Retrieval-Augmented Generation.',
          '[Lokale LLM Hardware-Guide](/de/local-llms/local-llm-hardware-guide) — GPU und RAM für RAG-Workloads dimensionieren.',
          '[Power Local LLM Hub](/de/power-local-llm) — vollständige Guide-Bibliothek.',
          '[Flowise Test: Visueller LangChain-Builder wird eingestellt](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) — was die Einstellung bedeutet, falls Sie Flowise für RAG- oder Agenten-Prototyping evaluieren.',
          '[Dify im Test: Open-Source-LLMOps-Plattform](/de/power-local-llm/dify-ai-workflow-builder-review) — Workflow-Builder, RAG-Pipeline und Agenten-Framework in einem, plus wie sich die Lizenz von reinem Apache 2.0 unterscheidet.',
          '[h2oGPT im Test: Funktionen, Setup und Archiv-Status](/de/power-local-llm/h2ogpt-review) — ein ähnlich funktionsreiches RAG- und Dokumenten-Chat-Tool von H2O.ai, inzwischen archiviert; ein Fallbeispiel dafür, den Pflegestatus zu prüfen, bevor man auf einem Tool aufbaut.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM vs PrivateGPT vs Open WebUI : RAG local (2026)',
    seoTitle: 'AnythingLLM vs Open WebUI vs PrivateGPT : RAG local 2026',
    intro:
      'AnythingLLM, PrivateGPT et Open WebUI permettent d’interroger vos propres documents avec des modèles locaux, mais ce sont des logiciels de nature différente. Ce comparatif s’appuie sur le README, la documentation et la licence de chaque projet, consultés le 26 décembre 2026. Nous n’avons ni installé ni mesuré ces outils pour cette page ; elle ne donne donc aucun chiffre de vitesse ou de précision.',
    metaDescription:
      'AnythingLLM, PrivateGPT et Open WebUI comparés pour le chat documentaire local : nature, installation, licence, citations, modèles d’embedding et utilisateurs.',
    twitterDescription:
      'AnythingLLM, PrivateGPT ou Open WebUI ? Comparatif fondé sur la documentation : licence, installation, citations et multi-utilisateur.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      'Lecteurs qui choisissent un outil auto-hébergé pour dialoguer avec leurs propres documents.',
    readTime: '5 min de lecture',
    educationalLevel: 'Advanced',
    primaryTerm: 'plateforme RAG locale',
    targetKeywords: [
      'anythingllm vs privategpt',
      'open webui rag',
      'meilleure rag locale 2026',
      'comparaison rag autohébergée',
      'privategpt rag',
      'scalabilité anythingllm',
    ],
    leadAnswerBlock:
      '**Notre choix éditorial : AnythingLLM comme application de bureau prête à l’emploi pour le chat documentaire, Open WebUI comme plateforme web partagée avec rôles et groupes, et PrivateGPT si vous voulez une API pour votre propre application.** Ces choix reposent sur les fonctions documentées, pas sur des tests de notre part.',
    quickAnswerTop: {
      fr: {
        question: 'Quel outil RAG auto-hébergé choisir : AnythingLLM, PrivateGPT ou Open WebUI ?',
        answer: 'Cela dépend du besoin. **AnythingLLM** est une application de bureau et Docker organisée autour d’espaces de travail documentaires. **Open WebUI** est une plateforme web pour plusieurs utilisateurs. **PrivateGPT** est une couche API qui nécessite un serveur de modèles distinct.',
        bullets: [
          'AnythingLLM : licence MIT, application pour Mac, Windows et Linux, citations des sources ; multi-utilisateur uniquement en version Docker.',
          'Open WebUI : installation par pip ou Docker, rôles, groupes et permissions, recherche hybride avec reclassement en option.',
          'PrivateGPT : API sous Apache 2.0 reliée à un serveur compatible OpenAI tel qu’Ollama, llama.cpp ou vLLM.',
          'Changer de modèle d’embedding impose de réindexer les documents.',
        ],
        updatedDate: '2026-08-27',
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
        label: 'Lequel choisir ?',
        anchor: '#which-one',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: 'Citations',
        anchor: '#citations',
      },
      {
        label: 'Modèles d’embedding',
        anchor: '#embedding-flexibility',
      },
      {
        label: 'FAQ',
        anchor: '#faq',
      },
      {
        label: 'À lire aussi',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM** est une application de chat documentaire sous licence MIT, en version bureau et Docker.',
          '**PrivateGPT** est désormais une couche API : elle n’exécute pas elle-même les modèles et fournit une interface de test.',
          '**Open WebUI** est une plateforme web auto-hébergée avec bases de connaissances, citations et contrôle d’accès par rôles.',
          '**Les licences diffèrent :** Open WebUI a sa propre licence, qui impose de conserver la marque Open WebUI, sauf exceptions.',
          '**Pas de benchmark :** nous n’avons mesuré ni vitesse, ni précision, ni limites de montée en charge.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comment se comparent AnythingLLM, PrivateGPT et Open WebUI ?',
        columns: [
          'Critère',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            'Critère': 'Nature',
            AnythingLLM: 'Application bureau et Docker',
            PrivateGPT: 'Couche API avec UI de test',
            'Open WebUI': 'Plateforme web auto-hébergée',
          },
          {
            'Critère': 'Licence',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            'Critère': 'Installation',
            AnythingLLM: 'Installeur bureau ou Docker',
            PrivateGPT: 'Homebrew ou uv',
            'Open WebUI': 'pip ou Docker',
          },
          {
            'Critère': 'Exécution des modèles',
            AnythingLLM: 'Fournisseurs locaux ou cloud',
            PrivateGPT: 'Serveur distinct requis',
            'Open WebUI': 'Ollama ou API compatible',
          },
          {
            'Critère': 'Citations',
            AnythingLLM: 'Oui',
            PrivateGPT: 'Oui',
            'Open WebUI': 'Oui',
          },
          {
            'Critère': 'Multi-utilisateur',
            AnythingLLM: 'Version Docker seulement',
            PrivateGPT: 'Non décrit dans le README',
            'Open WebUI': 'Rôles, groupes, permissions',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Lequel choisir ?',
        content: 'Choix éditoriaux fondés sur les fonctions documentées.',
        items: [
          '**Choisissez AnythingLLM** pour installer une application de bureau et ajouter tout de suite des documents, ou pour une instance Docker à plusieurs utilisateurs.',
          '**Choisissez Open WebUI** si plusieurs personnes doivent partager une interface web avec des rôles et des groupes.',
          '**Choisissez PrivateGPT** si vous développez et voulez une recherche avec citations derrière une API, avec votre propre interface.',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm), de Mintplex Labs, est sous licence MIT. Son README annonce des applications pour Mac, Windows et Linux, l’import par glisser-déposer avec citations des sources, un moteur d’embedding intégré par défaut et LanceDB comme base vectorielle, avec PGVector, Qdrant, Weaviate, Milvus et d’autres en option. Les comptes multiples et les permissions n’existent qu’en version Docker. L’application collecte une télémétrie anonyme, désactivable dans la section Privacy ou avec `DISABLE_TELEMETRY=true`.',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt) est sous Apache 2.0. Son README décrit une couche API sur le modèle de l’API Claude, avec ingestion de fichiers, recherche avec citations et connecteurs MCP. Elle n’exécute pas de modèles : vous la reliez à un serveur compatible OpenAI comme Ollama, llama.cpp ou vLLM. L’interface `/ui` sert aux démonstrations et aux essais ; le produit est l’API.',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui) s’installe par pip ou Docker et est conçu pour fonctionner hors ligne. Les réponses sur les fichiers et bases de connaissances renvoient au fichier. Les administrateurs peuvent activer la recherche hybride (BM25 et vecteurs avec reclassement), désactivée par défaut. L’accès se gère par rôles, permissions et groupes. La [licence](https://github.com/open-webui/open-webui/blob/main/LICENSE) interdit de retirer la marque Open WebUI, sauf pour 50 utilisateurs ou moins sur 30 jours, avec autorisation écrite ou licence entreprise.',
      },
      citations: {
        id: 'citations',
        title: 'Citations',
        content: 'Les trois documentent les citations : AnythingLLM dans son interface de chat, PrivateGPT dans son API de recherche et Open WebUI pour les fichiers et bases de connaissances. Une citation montre le passage utilisé, sans prouver que la réponse est juste : vérifiez la source pour tout sujet important.',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: 'Modèles d’embedding',
        content: 'AnythingLLM utilise par défaut un moteur intégré et peut passer à Ollama ou LM Studio. PrivateGPT obtient ses embeddings d’un point d’accès compatible OpenAI de votre choix. Open WebUI utilise par défaut `sentence-transformers/all-MiniLM-L6-v2` et accepte Ollama, OpenAI ou Azure OpenAI ; sa [documentation](https://docs.openwebui.com/features/knowledge/document-settings) demande de réindexer après un changement de modèle, car les vecteurs de modèles différents ne se mélangent pas.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Lequel est le meilleur pour le chat documentaire ?',
            a: 'Il n’y a pas de meilleur outil universel. Notre choix éditorial : AnythingLLM comme application de bureau, Open WebUI comme plateforme partagée, PrivateGPT pour les développeurs qui veulent une API.',
          },
          {
            q: 'Lequel s’installe le plus facilement ?',
            a: 'AnythingLLM propose un installeur de bureau. Open WebUI s’installe par pip ou une commande Docker. PrivateGPT s’installe avec Homebrew ou uv et requiert en plus un serveur de modèles actif.',
          },
          {
            q: 'Fonctionnent-ils hors ligne ?',
            a: 'Oui, avec des modèles et des embeddings locaux. Il faut d’abord télécharger applications et modèles, et certaines fonctions appellent des services externes si vous les activez.',
          },
          {
            q: 'Sont-ils gratuits ?',
            a: 'Le code source est disponible sans frais. AnythingLLM est sous MIT, PrivateGPT sous Apache 2.0, Open WebUI a sa propre licence avec une condition de marque. Vérifiez la licence avant un usage commercial.',
          },
          {
            q: 'Citent-ils leurs sources ?',
            a: 'Oui, les trois documentent des citations. Vérifiez le passage cité avant de vous fier à une réponse.',
          },
          {
            q: 'Que se passe-t-il si je change de modèle d’embedding ?',
            a: 'Réindexez vos documents, car les anciens vecteurs ne correspondent pas au nouveau modèle.',
          },
          {
            q: 'AnythingLLM envoie-t-il de la télémétrie ?',
            a: 'Il collecte des données d’usage anonymes via PostHog. Vous pouvez désactiver cela dans les réglages de confidentialité ou avec `DISABLE_TELEMETRY=true`.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          '[Langflow en 2026 : guide du constructeur visuel LangChain racheté par IBM](/fr/power-local-llm/langflow-visual-ai-orchestration-review) — un constructeur visuel de RAG/agents avec des composants dédiés Astra DB et bases vectorielles.',
          '[Avis Quivr : l\'ancien « second cerveau » est devenu un moteur](/fr/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr V2 est un moteur auto-hébergé sous licence MIT pour la recherche et les alertes documentaires, et non une appli de chat.',
          '[RAG locale sur vos PDFs pas à pas](/fr/power-local-llm/local-rag-on-your-pdfs-step-by-step) — walkthrough pratique une fois que vous avez choisi une plateforme.',
          '[Meilleurs modèles d\'embedding pour RAG locale 2026](/fr/power-local-llm/best-embedding-models-local-rag) — la couche technique plus profonde derrière la qualité d\'extraction.',
          '[Chat avec 1 000 PDFs localement](/fr/power-local-llm/chat-with-1000-pdfs-locally) — pour les grandes collections de documents.',
          '[Apps AI locales avec RAG intégrée](/fr/power-local-llm/local-ai-app-with-built-in-rag) — le tier plus simple et amical pour débutants (LM Studio, Jan, AnythingLLM desktop) pour lecteurs réalisant qu\'ils veulent plus simple.',
          '[RAG Expliquée : Comment baser les réponses AI dans les vraies données (2026)](/fr/prompt-engineering/rag-explained) — la couche concept pour retrieval-augmented generation.',
          '[Guide Hardware LLM Local](/fr/local-llms/local-llm-hardware-guide) — dimensionner GPU et RAM pour workloads RAG.',
          '[Hub Power Local LLM](/fr/power-local-llm) — bibliothèque complète de guides.',
          '[Flowise : le constructeur visuel LangChain ferme](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) — ce que la fermeture signifie si vous évaluez Flowise pour prototyper du RAG ou des agents.',
          '[Avis Dify : plateforme LLMOps open source](/fr/power-local-llm/dify-ai-workflow-builder-review) — constructeur de workflows, pipeline RAG et framework d\'agents réunis, et en quoi sa licence diffère d\'Apache 2.0 pur.',
          '[h2oGPT en 2026 : fonctionnalités, installation et statut archivé](/fr/power-local-llm/h2ogpt-review) — un outil de RAG et de chat documentaire tout aussi riche en fonctionnalités, signé H2O.ai, désormais archivé ; un cas d\'école pour vérifier le statut de maintenance avant de construire sur un outil.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM・PrivateGPT・Open WebUI比較：ローカルRAG（2026年）',
    seoTitle: 'AnythingLLM・Open WebUI・PrivateGPT比較：ローカルRAG 2026',
    intro:
      'AnythingLLM、PrivateGPT、Open WebUIはいずれもローカルモデルに自分の文書について質問できますが、ソフトウェアの種類が異なります。本比較は各プロジェクトのREADME、ドキュメント、ライセンス（2026年12月26日閲覧）に基づきます。このページのために各ツールを導入・測定してはいないため、速度や精度の数値は掲載していません。',
    metaDescription:
      'ローカル文書チャット向けのAnythingLLM、PrivateGPT、Open WebUIを比較。種類、導入方法、ライセンス、出典表示、埋め込みモデル、利用者管理を整理します。',
    twitterDescription:
      'AnythingLLM、PrivateGPT、Open WebUIのどれを選ぶか。ライセンス、導入、出典表示、複数ユーザー対応を公式資料で比較。',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      '自分の文書とチャットするためのセルフホスト型ツールを選ぶ読者。',
    readTime: '約5分で読めます',
    educationalLevel: 'Advanced',
    primaryTerm: 'ローカルRAGプラットフォーム',
    targetKeywords: [
      'anythingllm vs privategpt',
      'open webui rag',
      'best local rag 2026',
      'self-hosted rag comparison',
      'privategpt rag',
      'anythingllm scaling',
    ],
    leadAnswerBlock:
      '**編集部の選定：文書チャット用の既製デスクトップアプリならAnythingLLM、役割とグループを持つ共有Web基盤ならOpen WebUI、独自アプリ向けのAPIが必要ならPrivateGPT。** この選定は公開されている機能に基づくもので、当サイトのテスト結果ではありません。',
    quickAnswerTop: {
      ja: {
        question: 'セルフホスト型のRAGツールはAnythingLLM、PrivateGPT、Open WebUIのどれを選ぶべきですか？',
        answer: '用途によります。**AnythingLLM**は文書ワークスペースを中心としたデスクトップ／Dockerアプリ、**Open WebUI**は複数ユーザー向けのWeb基盤、**PrivateGPT**は別途モデルサーバーが必要なAPIレイヤーです。',
        bullets: [
          'AnythingLLM：MITライセンス、Mac・Windows・Linux向けアプリ、出典表示。複数ユーザーはDocker版のみ。',
          'Open WebUI：pipまたはDockerで導入。役割・グループ・権限管理と、任意のハイブリッド検索（再ランキング付き）。',
          'PrivateGPT：Apache 2.0のAPI。Ollama、llama.cpp、vLLMなどOpenAI互換サーバーに接続。',
          '埋め込みモデルを変えると、文書の再インデックスが必要です。',
        ],
        updatedDate: '2026-08-27',
      },
    },
    toc: [
      {
        label: '要点',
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
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: '出典表示',
        anchor: '#citations',
      },
      {
        label: '埋め込みモデル',
        anchor: '#embedding-flexibility',
      },
      {
        label: 'よくある質問',
        anchor: '#faq',
      },
      {
        label: '関連記事',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM**はMITライセンスの文書チャットアプリで、デスクトップ版とDocker版があります。',
          '**PrivateGPT**は現在APIレイヤーで、自身ではモデルを実行せず、テスト用UIが付属します。',
          '**Open WebUI**はナレッジベース、出典表示、役割ベースのアクセス制御を備えたセルフホスト型Web基盤です。',
          '**ライセンスが異なります：**Open WebUIは独自ライセンスで、例外を除きOpen WebUIのブランド表示の維持が必要です。',
          '**ベンチマークはありません：**速度、精度、規模の限界は測定していません。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'AnythingLLM、PrivateGPT、Open WebUIはどう違いますか？',
        columns: [
          '項目',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            '項目': '種類',
            AnythingLLM: 'デスクトップ／Dockerアプリ',
            PrivateGPT: 'テストUI付きAPIレイヤー',
            'Open WebUI': 'セルフホスト型Web基盤',
          },
          {
            '項目': 'ライセンス',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            '項目': '導入',
            AnythingLLM: 'インストーラーまたはDocker',
            PrivateGPT: 'Homebrewまたはuv',
            'Open WebUI': 'pipまたはDocker',
          },
          {
            '項目': 'モデル実行',
            AnythingLLM: 'ローカル／クラウドの提供元',
            PrivateGPT: '別途サーバーが必要',
            'Open WebUI': 'OllamaまたはAPI互換',
          },
          {
            '項目': '出典表示',
            AnythingLLM: 'あり',
            PrivateGPT: 'あり',
            'Open WebUI': 'あり',
          },
          {
            '項目': '複数ユーザー',
            AnythingLLM: 'Docker版のみ',
            PrivateGPT: 'READMEに記載なし',
            'Open WebUI': '役割・グループ・権限',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'どれを選ぶか',
        content: '公開機能に基づく編集部の選定です。',
        items: [
          '**AnythingLLM**：デスクトップアプリを入れてすぐ文書を追加したい場合や、複数ユーザー向けのDocker環境が必要な場合。',
          '**Open WebUI**：複数人で1つのWeb画面を共有し、役割やグループで管理したい場合。',
          '**PrivateGPT**：開発者として出典付き検索をAPIで利用し、画面は自作したい場合。',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: 'Mintplex Labsの[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)はMITライセンスです。READMEによると、Mac・Windows・Linux向けアプリ、ドラッグ＆ドロップのアップロードと出典表示、標準の内蔵埋め込み機能、標準ベクトルDBのLanceDB（PGVector、Qdrant、Weaviate、Milvusなども選択可）があります。複数ユーザーと権限管理はDocker版のみです。匿名の利用テレメトリを収集しますが、アプリのPrivacy設定または`DISABLE_TELEMETRY=true`で無効にできます。',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt)はApache 2.0です。READMEではClaude APIの形式に沿ったAPIレイヤーとされ、ファイル取り込み、出典付き検索、MCPコネクタを備えます。モデルは自身で実行せず、Ollama、llama.cpp、vLLMなどのOpenAI互換サーバーに接続します。`/ui`の画面はデモと検証用で、製品の中心はAPIです。',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui)はpipまたはDockerで導入し、オフラインで動くよう設計されています。アップロードしたファイルやナレッジベースへの回答にはファイルの出典が付きます。管理者はハイブリッド検索（BM25とベクトル検索に再ランキング）を有効にできます（初期設定はオフ）。アクセスは役割・権限・グループで管理します。[ライセンス](https://github.com/open-webui/open-webui/blob/main/LICENSE)はOpen WebUIのブランド削除を禁じています。ただし30日間の利用者が50人以下の場合、書面の許可がある場合、エンタープライズライセンスがある場合は例外です。',
      },
      citations: {
        id: 'citations',
        title: '出典表示',
        content: '3つとも出典表示を公式に説明しています。AnythingLLMはチャット画面、PrivateGPTは検索API、Open WebUIはファイルとナレッジベースで対応します。出典は使われた箇所を示すもので、回答の正しさを保証しません。重要な内容は原文を確認してください。',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: '埋め込みモデル',
        content: 'AnythingLLMは標準で内蔵の埋め込み機能を使い、OllamaやLM Studioにも切り替えられます。PrivateGPTは指定したOpenAI互換エンドポイントから埋め込みを取得します。Open WebUIの標準は`sentence-transformers/all-MiniLM-L6-v2`で、Ollama、OpenAI、Azure OpenAIも使えます。[公式ドキュメント](https://docs.openwebui.com/features/knowledge/document-settings)は、異なるモデルのベクトルは混在できないため、モデル変更後の再インデックスを求めています。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '文書チャットにはどれが最適ですか？',
            a: 'どの用途にも最適な1つはありません。編集部の選定は、デスクトップアプリならAnythingLLM、共有Web基盤ならOpen WebUI、APIが必要な開発者にはPrivateGPTです。',
          },
          {
            q: '導入が簡単なのはどれですか？',
            a: 'AnythingLLMはデスクトップ用インストーラーがあります。Open WebUIはpipまたはDockerコマンドで導入します。PrivateGPTはHomebrewかuvで導入し、別にモデルサーバーの起動も必要です。',
          },
          {
            q: 'オフラインで使えますか？',
            a: 'ローカルモデルとローカル埋め込みなら使えます。事前にアプリとモデルのダウンロードが必要で、有効にすると外部サービスに接続する機能もあります。',
          },
          {
            q: '無料ですか？',
            a: 'ソースは無料で公開されています。AnythingLLMはMIT、PrivateGPTはApache 2.0、Open WebUIはブランドに関する条件がある独自ライセンスです。商用利用の前に確認してください。',
          },
          {
            q: '出典は表示されますか？',
            a: 'はい、3つとも出典表示を説明しています。回答を信頼する前に引用箇所を確認してください。',
          },
          {
            q: '埋め込みモデルを変えるとどうなりますか？',
            a: '古いベクトルは新しいモデルと合わないため、文書を再インデックスしてください。',
          },
          {
            q: 'AnythingLLMはテレメトリを送信しますか？',
            a: 'PostHogで匿名の利用データを収集します。プライバシー設定または`DISABLE_TELEMETRY=true`で無効にできます。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連読書',
        items: [
          '[Langflow 2026：LangChain可視化ビルダー（MITライセンス・IBM傘下）](/ja/power-local-llm/langflow-visual-ai-orchestration-review) — Astra DBなど専用のベクトルデータベースコンポーネントを備えた、ビジュアルなRAG/エージェントビルダー。',
          '[Quivrレビュー：「セカンドブレイン」は検索エンジンに](/ja/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr V2はチャットアプリではなく、MITライセンスの自前ホスト型の文書検索・アラートエンジンです。',
          '[ローカルLLMでObsidianを使用する方法 - 5つのステップ](/ja/power-local-llm/local-llm-with-obsidian) — 知識管理向けのローカルRAGの実際の例。',
          '[Ollamaのインストール方法：ローカルオープンソースLLM実行](/ja/local-llms/how-to-install-ollama) — Open WebUI、AnythingLLM、PrivateGPTすべてで使用するLLMランタイムのセットアップガイド。',
          'LM StudioでローカルLLMをファインチューン：完全ガイド — AnythingLLMやPrivateGPTで使用する小さいモデルを適応させる方法。',
          '[LocalコンテキストウィンドウおよびLLM トークンの説明](/ja/prompt-engineering/context-windows-explained-why-ai-forgets) — なぜコンテキストサイズが RAG精度（特にマルチホップクエリ）に影響するのか。',
          '[Flowiseレビュー：ビジュアルLangChainビルダーがサービス終了へ](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review) — RAGやエージェントのプロトタイピングでFlowiseを検討している場合にサービス終了が意味すること。',
          '[Dify レビュー：OSSのLLMOpsプラットフォーム](/ja/power-local-llm/dify-ai-workflow-builder-review) — ワークフロービルダー、RAGパイプライン、エージェントフレームワークを統合し、ライセンスが純粋なApache 2.0とどう違うかを解説。',
          '[h2oGPTレビュー：機能・セットアップ・アーカイブ状況](/ja/power-local-llm/h2ogpt-review) — H2O.ai製の同様に機能が豊富なRAG・文書チャットツールで、現在はアーカイブ済み。ツールを導入する前に保守状況を確認すべき好例。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AnythingLLM・PrivateGPT・Open WebUI比較：ローカルRAG（2026年）',
      description: 'ローカル文書チャット向けのAnythingLLM、PrivateGPT、Open WebUIを比較。種類、導入方法、ライセンス、出典表示、埋め込みモデル、利用者管理を整理します。',
      image: buildOgImageObject(OG_SLUG, 'ja'),
      author: { '@type': 'Organization', name: 'PromptQuorum' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-07',
      dateModified: '2026-12-13',
      inLanguage: 'ja',
      url: '/ja/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag',
      'proficiencyLevel': 'Advanced',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'AnythingLLM' },
        { '@type': 'Thing', name: 'PrivateGPT' },
        { '@type': 'Thing', name: 'Open WebUI' },
        { '@type': 'Thing', name: 'RAG（検索拡張生成）' },
        { '@type': 'Thing', name: 'ローカルLLM' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LanceDB' },
        { '@type': 'SoftwareApplication', name: 'Qdrant' },
        { '@type': 'SoftwareApplication', name: 'ChromaDB' },
        { '@type': 'SoftwareApplication', name: 'Llama 3.3' },
      ],
      educationalLevel: 'Advanced',
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM、PrivateGPT 与 Open WebUI 对比：本地 RAG（2026）',
    seoTitle: 'AnythingLLM 对比 Open WebUI 与 PrivateGPT：本地 RAG 2026',
    intro: 'AnythingLLM、PrivateGPT 和 Open WebUI 都能让本地模型回答关于您自己文档的问题，但它们是不同类型的软件。本对比基于各项目的 README、文档和许可证（2026年12月26日查阅）。本页未安装或测量这些工具，因此不给出任何速度或准确率数据。',
    metaDescription: '对比用于本地文档问答的 AnythingLLM、PrivateGPT 和 Open WebUI：产品类型、安装方式、许可证、引用来源、嵌入模型和用户管理。',
    twitterDescription: 'AnythingLLM、PrivateGPT 还是 Open WebUI？依据官方资料对比许可证、安装、引用和多用户支持。',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience: '正在为自己的文档挑选自托管问答工具的读者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Advanced',
    primaryTerm: '本地RAG平台',
    targetKeywords: ['anythingllm vs privategpt', 'open webui rag', 'best local rag 2026', 'self-hosted rag comparison', 'privategpt rag', 'anythingllm scaling'],
    leadAnswerBlock: '**编辑推荐：想要开箱即用的文档问答桌面应用选 AnythingLLM，需要带角色和群组的共享网页平台选 Open WebUI，想用 API 构建自己的应用选 PrivateGPT。** 推荐依据是官方记录的功能，而非我们的测试。',
    quickAnswerTop: {
      zh: {
        question: '自托管 RAG 工具应选 AnythingLLM、PrivateGPT 还是 Open WebUI？',
        answer: '取决于需求。**AnythingLLM** 是以文档工作区为核心的桌面和 Docker 应用；**Open WebUI** 是面向多用户的网页平台；**PrivateGPT** 是需要另配模型服务器的 API 层。',
        bullets: [
          'AnythingLLM：MIT 许可证，提供 Mac、Windows、Linux 应用，支持引用来源；多用户仅限 Docker 版。',
          'Open WebUI：用 pip 或 Docker 安装，支持角色、群组和权限，可选带重排序的混合检索。',
          'PrivateGPT：Apache 2.0 的 API，连接 Ollama、llama.cpp、vLLM 等兼容 OpenAI 的服务器。',
          '更换嵌入模型后需要重新索引文档。',
        ],
        updatedDate: '2026-08-27',
      },
    },
    toc: [
      {
        label: '核心要点',
        anchor: '#key-takeaways',
      },
      {
        label: '比较表',
        anchor: '#comparison-table',
      },
      {
        label: '应该选择哪个',
        anchor: '#which-one',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: '引用来源',
        anchor: '#citations',
      },
      {
        label: '嵌入模型',
        anchor: '#embedding-flexibility',
      },
      {
        label: '常见问题',
        anchor: '#faq',
      },
      {
        label: '相关阅读',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM** 是 MIT 许可的文档问答应用，有桌面版和 Docker 版。',
          '**PrivateGPT** 现在是 API 层：本身不运行模型，附带一个用于测试的界面。',
          '**Open WebUI** 是自托管网页平台，提供知识库、引用来源和基于角色的访问控制。',
          '**许可证不同：**Open WebUI 使用自有许可证，除例外情形外必须保留 Open WebUI 品牌标识。',
          '**没有基准测试：**我们未测量这些工具的速度、准确率或规模上限。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'AnythingLLM、PrivateGPT 和 Open WebUI 有何区别？',
        columns: [
          '项目',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            '项目': '类型',
            AnythingLLM: '桌面和 Docker 应用',
            PrivateGPT: '带测试界面的 API 层',
            'Open WebUI': '自托管网页平台',
          },
          {
            '项目': '许可证',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            '项目': '安装',
            AnythingLLM: '桌面安装包或 Docker',
            PrivateGPT: 'Homebrew 或 uv',
            'Open WebUI': 'pip 或 Docker',
          },
          {
            '项目': '模型运行',
            AnythingLLM: '本地或云端提供方',
            PrivateGPT: '需要单独的服务器',
            'Open WebUI': 'Ollama 或兼容 API',
          },
          {
            '项目': '引用来源',
            AnythingLLM: '支持',
            PrivateGPT: '支持',
            'Open WebUI': '支持',
          },
          {
            '项目': '多用户',
            AnythingLLM: '仅 Docker 版',
            PrivateGPT: 'README 未说明',
            'Open WebUI': '角色、群组、权限',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '应该选择哪个',
        content: '以下为依据官方功能说明的编辑推荐。',
        items: [
          '**选 AnythingLLM**：想装一个桌面应用立即添加文档，或需要多人使用的 Docker 实例。',
          '**选 Open WebUI**：多人共享一个网页界面，并需要角色和群组管理。',
          '**选 PrivateGPT**：您是开发者，需要通过 API 提供带引用的检索，并自建界面。',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: 'Mintplex Labs 的 [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) 采用 MIT 许可证。README 列出 Mac、Windows、Linux 桌面应用、拖放上传并带引用来源、默认内置嵌入器、默认向量数据库 LanceDB（也可选 PGVector、Qdrant、Weaviate、Milvus 等）。多用户账户和权限仅在 Docker 版中提供。它会收集匿名使用遥测数据，可在应用的 Privacy 设置中或用 `DISABLE_TELEMETRY=true` 关闭。',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt) 采用 Apache 2.0 许可证。README 将其描述为遵循 Claude API 模型的 API 层，支持文件导入、带引用的检索和 MCP 连接器。它不自行运行模型，而是连接 Ollama、llama.cpp、vLLM 等兼容 OpenAI 的服务器。`/ui` 界面用于演示和测试，真正的产品是 API。',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui) 用 pip 或 Docker 安装，设计为可离线运行。针对上传文件和知识库的回答会引用对应文件。管理员可开启混合检索（BM25 加向量检索并重排序），默认关闭。访问由角色、权限和群组控制。其[许可证](https://github.com/open-webui/open-webui/blob/main/LICENSE)禁止移除 Open WebUI 品牌标识，但 30 天内最终用户不超过 50 人、获得书面许可或持有企业许可证的情形除外。',
      },
      citations: {
        id: 'citations',
        title: '引用来源',
        content: '三者都记录了引用来源功能：AnythingLLM 在聊天界面中，PrivateGPT 在检索 API 中，Open WebUI 用于上传文件和知识库。引用只说明用到了哪段内容，并不证明回答正确，重要内容请查看原文。',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: '嵌入模型',
        content: 'AnythingLLM 默认使用内置嵌入器，也可改用 Ollama 或 LM Studio。PrivateGPT 从您指定的兼容 OpenAI 的端点获取嵌入。Open WebUI 默认使用 `sentence-transformers/all-MiniLM-L6-v2`，也支持 Ollama、OpenAI 或 Azure OpenAI；其[文档](https://docs.openwebui.com/features/knowledge/document-settings)要求更换模型后重新索引，因为不同模型的向量无法混用。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '哪个最适合文档问答？',
            a: '没有适合所有情况的唯一答案。编辑推荐：桌面应用选 AnythingLLM，共享网页平台选 Open WebUI，需要 API 的开发者选 PrivateGPT。',
          },
          {
            q: '哪个安装最简单？',
            a: 'AnythingLLM 提供桌面安装包。Open WebUI 用 pip 或一条 Docker 命令安装。PrivateGPT 用 Homebrew 或 uv 安装，还需要运行中的模型服务器。',
          },
          {
            q: '能离线使用吗？',
            a: '使用本地模型和本地嵌入时可以。需先联网下载应用和模型，部分功能启用后会访问外部服务。',
          },
          {
            q: '是免费的吗？',
            a: '源代码可免费获取。AnythingLLM 为 MIT，PrivateGPT 为 Apache 2.0，Open WebUI 为带品牌条件的自有许可证。商用前请核对许可证。',
          },
          {
            q: '会引用来源吗？',
            a: '会，三者都记录了引用功能。依赖答案前请核对引用段落。',
          },
          {
            q: '更换嵌入模型会怎样？',
            a: '旧向量与新模型不匹配，请重新索引文档。',
          },
          {
            q: 'AnythingLLM 会发送遥测数据吗？',
            a: '它通过 PostHog 收集匿名使用数据，可在隐私设置中或用 `DISABLE_TELEMETRY=true` 关闭。',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
        ],
      },
    },
    schema: { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'AnythingLLM、PrivateGPT 与 Open WebUI 对比：本地 RAG（2026）', description: '对比用于本地文档问答的 AnythingLLM、PrivateGPT 和 Open WebUI：产品类型、安装方式、许可证、引用来源、嵌入模型和用户管理。', image: buildOgImageObject(OG_SLUG, 'zh'), author: { '@type': 'Organization', name: 'PromptQuorum' }, publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' }, datePublished: '2026-05-07', dateModified: '2026-12-13', inLanguage: 'zh', url: '/zh/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag', speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.article-intro', '.key-takeaways'] }, about: [{ '@type': 'Thing', name: 'AnythingLLM' }, { '@type': 'Thing', name: 'PrivateGPT' }, { '@type': 'Thing', name: 'Open WebUI' }, { '@type': 'Thing', name: 'RAG（检索增强生成）' }, { '@type': 'Thing', name: '本地LLM' }], mentions: [{ '@type': 'SoftwareApplication', name: 'Ollama' }, { '@type': 'SoftwareApplication', name: 'LanceDB' }, { '@type': 'SoftwareApplication', name: 'Qdrant' }, { '@type': 'SoftwareApplication', name: 'ChromaDB' }, { '@type': 'SoftwareApplication', name: 'Llama 3.3' }], educationalLevel: 'Advanced' },
  },
  es: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM vs PrivateGPT vs Open WebUI: RAG local (2026)',
    seoTitle: 'AnythingLLM vs Open WebUI vs PrivateGPT: RAG local 2026',
    intro:
      'AnythingLLM, PrivateGPT y Open WebUI permiten preguntar sobre tus propios documentos con modelos locales, pero son tipos de software distintos. Esta comparativa se basa en el README, la documentación y la licencia de cada proyecto, consultados el 26 de diciembre de 2026. Para esta página no hemos instalado ni medido estas herramientas, así que no da cifras de velocidad ni de precisión.',
    metaDescription:
      'AnythingLLM, PrivateGPT y Open WebUI comparados para chatear con documentos en local: qué son, instalación, licencia, citas, embeddings y usuarios.',
    twitterDescription:
      '¿AnythingLLM, PrivateGPT u Open WebUI? Comparativa basada en la documentación: licencia, instalación, citas y multiusuario.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      'Lectores que eligen una herramienta autoalojada para chatear con sus propios documentos.',
    readTime: '5 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'plataforma RAG local',
    targetKeywords: [
      'anythingllm vs privategpt',
      'open webui rag',
      'mejor rag local 2026',
      'comparativa rag autoalojado',
      'privategpt rag',
      'escalabilidad anythingllm',
    ],
    leadAnswerBlock:
      '**Nuestra elección editorial: AnythingLLM como app de escritorio lista para chatear con documentos, Open WebUI como plataforma web compartida con roles y grupos, y PrivateGPT si quieres una API para tu propia aplicación.** Estas elecciones se basan en funciones documentadas, no en pruebas nuestras.',
    quickAnswerTop: {
      es: {
        question: '¿Qué herramienta RAG autoalojada elegir: AnythingLLM, PrivateGPT u Open WebUI?',
        answer: 'Depende de lo que necesites. **AnythingLLM** es una app de escritorio y Docker organizada en espacios de trabajo documentales. **Open WebUI** es una plataforma web para varios usuarios. **PrivateGPT** es una capa de API que necesita un servidor de modelos aparte.',
        bullets: [
          'AnythingLLM: licencia MIT, app para Mac, Windows y Linux, citas de fuentes; multiusuario solo en la versión Docker.',
          'Open WebUI: se instala con pip o Docker, tiene roles, grupos y permisos, y búsqueda híbrida opcional con reordenación.',
          'PrivateGPT: API con Apache 2.0 que se conecta a un servidor compatible con OpenAI como Ollama, llama.cpp o vLLM.',
          'Cambiar de modelo de embeddings obliga a indexar de nuevo los documentos.',
        ],
        updatedDate: '2026-08-27',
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
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: 'Citas',
        anchor: '#citations',
      },
      {
        label: 'Modelos de embeddings',
        anchor: '#embedding-flexibility',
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
          '**AnythingLLM** es una app con licencia MIT para chatear con documentos, en versión de escritorio y Docker.',
          '**PrivateGPT** es hoy una capa de API: no ejecuta modelos por sí misma e incluye una interfaz de pruebas.',
          '**Open WebUI** es una plataforma web autoalojada con bases de conocimiento, citas y control de acceso por roles.',
          '**Las licencias difieren:** Open WebUI usa su propia licencia, que exige mantener la marca Open WebUI, con excepciones.',
          '**Sin benchmark:** no hemos medido velocidad, precisión ni límites de escalado.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '¿En qué se diferencian AnythingLLM, PrivateGPT y Open WebUI?',
        columns: [
          'Característica',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            'Característica': 'Qué es',
            AnythingLLM: 'App de escritorio y Docker',
            PrivateGPT: 'Capa de API con UI de prueba',
            'Open WebUI': 'Plataforma web autoalojada',
          },
          {
            'Característica': 'Licencia',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            'Característica': 'Instalación',
            AnythingLLM: 'Instalador de escritorio o Docker',
            PrivateGPT: 'Homebrew o uv',
            'Open WebUI': 'pip o Docker',
          },
          {
            'Característica': 'Ejecución de modelos',
            AnythingLLM: 'Proveedores locales o en la nube',
            PrivateGPT: 'Requiere un servidor aparte',
            'Open WebUI': 'Ollama o API compatible',
          },
          {
            'Característica': 'Citas',
            AnythingLLM: 'Sí',
            PrivateGPT: 'Sí',
            'Open WebUI': 'Sí',
          },
          {
            'Característica': 'Multiusuario',
            AnythingLLM: 'Solo versión Docker',
            PrivateGPT: 'No descrito en el README',
            'Open WebUI': 'Roles, grupos, permisos',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '¿Cuál elegir?',
        content: 'Elecciones editoriales basadas en funciones documentadas.',
        items: [
          '**Elige AnythingLLM** si quieres instalar una app de escritorio y añadir documentos enseguida, o necesitas una instancia Docker con varios usuarios.',
          '**Elige Open WebUI** si varias personas van a compartir una interfaz web y necesitas roles y grupos.',
          '**Elige PrivateGPT** si eres desarrollador y quieres recuperación con citas detrás de una API, con tu propia interfaz.',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm), de Mintplex Labs, tiene licencia MIT. Su README indica apps para Mac, Windows y Linux, subida de archivos arrastrando con citas de las fuentes, un generador de embeddings integrado por defecto y LanceDB como base vectorial, con PGVector, Qdrant, Weaviate, Milvus y otras como opciones. Las cuentas multiusuario y los permisos solo están en la versión Docker. Recoge telemetría anónima de uso, que puedes desactivar en Privacy dentro de la app o con `DISABLE_TELEMETRY=true`.',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt) tiene licencia Apache 2.0. Su README describe una capa de API que sigue el modelo de la API de Claude, con ingesta de archivos, recuperación con citas y conectores MCP. No ejecuta modelos: se conecta a un servidor compatible con OpenAI como Ollama, llama.cpp o vLLM. La interfaz en `/ui` sirve para demos y pruebas; el producto es la API.',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui) se instala con pip o Docker y está pensado para funcionar sin conexión. Las respuestas sobre archivos y bases de conocimiento citan el archivo. Los administradores pueden activar la búsqueda híbrida (BM25 y vectores con reordenación), desactivada por defecto. El acceso se gestiona con roles, permisos y grupos. La [licencia](https://github.com/open-webui/open-webui/blob/main/LICENSE) prohíbe quitar la marca Open WebUI, salvo con 50 usuarios o menos en 30 días, con permiso escrito o licencia empresarial.',
      },
      citations: {
        id: 'citations',
        title: 'Citas',
        content: 'Los tres documentan citas de fuentes: AnythingLLM en su interfaz de chat, PrivateGPT en su API de recuperación y Open WebUI para archivos y bases de conocimiento. Una cita muestra el fragmento usado, pero no prueba que la respuesta sea correcta: revisa la fuente en lo importante.',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: 'Modelos de embeddings',
        content: 'AnythingLLM usa por defecto un generador integrado y puede usar Ollama o LM Studio. PrivateGPT toma los embeddings de un punto de acceso compatible con OpenAI que elijas. Open WebUI usa por defecto `sentence-transformers/all-MiniLM-L6-v2` y admite Ollama, OpenAI o Azure OpenAI; su [documentación](https://docs.openwebui.com/features/knowledge/document-settings) indica que hay que reindexar al cambiar de modelo, porque los vectores de modelos distintos no se mezclan.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cuál es el mejor para chatear con documentos?',
            a: 'No hay uno mejor para todo. Nuestra elección editorial: AnythingLLM como app de escritorio, Open WebUI como plataforma web compartida y PrivateGPT para desarrolladores que necesiten una API.',
          },
          {
            q: '¿Cuál es más fácil de instalar?',
            a: 'AnythingLLM ofrece un instalador de escritorio. Open WebUI se instala con pip o un comando de Docker. PrivateGPT se instala con Homebrew o uv y además necesita un servidor de modelos en marcha.',
          },
          {
            q: '¿Funcionan sin conexión?',
            a: 'Sí, con modelos y embeddings locales. Antes hay que descargar las apps y los modelos, y algunas funciones llaman a servicios externos si las activas.',
          },
          {
            q: '¿Son gratuitos?',
            a: 'El código fuente está disponible sin coste. AnythingLLM usa MIT, PrivateGPT Apache 2.0 y Open WebUI su propia licencia con una condición de marca. Revisa la licencia antes de un uso comercial.',
          },
          {
            q: '¿Citan las fuentes?',
            a: 'Sí, los tres documentan citas. Comprueba el fragmento citado antes de fiarte de una respuesta.',
          },
          {
            q: '¿Qué pasa si cambio de modelo de embeddings?',
            a: 'Vuelve a indexar tus documentos, porque los vectores antiguos no corresponden al nuevo modelo.',
          },
          {
            q: '¿Envía telemetría AnythingLLM?',
            a: 'Recoge datos de uso anónimos con PostHog. Puedes desactivarlo en los ajustes de privacidad o con `DISABLE_TELEMETRY=true`.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Langflow en 2026: constructor visual de LangChain con licencia MIT (ahora de IBM)](/es/power-local-llm/langflow-visual-ai-orchestration-review) — un constructor visual de RAG/agentes con componentes propios de Astra DB y bases vectoriales.',
          '[Reseña de Quivr: el antiguo «segundo cerebro» es un buscador](/es/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr V2 es un motor autoalojado con licencia MIT para búsqueda y alertas de documentos, no una app de chat.',
          '[RAG local con tus PDFs paso a paso](/es/power-local-llm/local-rag-on-your-pdfs-step-by-step) — guía práctica una vez que hayas elegido una plataforma.',
          '[Los mejores modelos de embedding para RAG local en 2026](/es/power-local-llm/best-embedding-models-local-rag) — la capa técnica más profunda detrás de la calidad de recuperación.',
          '[Chatea con 1.000 PDFs de forma local](/es/power-local-llm/chat-with-1000-pdfs-locally) — para grandes colecciones de documentos.',
          '[Aplicaciones de IA local con RAG integrado](/es/power-local-llm/local-ai-app-with-built-in-rag) — el nivel más sencillo y amigable para principiantes (LM Studio, Jan, AnythingLLM de escritorio) para quienes descubren que quieren algo más simple.',
          '[RAG explicado: cómo anclar las respuestas de IA en datos reales (2026)](/es/prompt-engineering/rag-explained) — la capa conceptual para la generación aumentada por recuperación.',
          '[Guía de hardware para LLM locales](/es/local-llms/local-llm-hardware-guide) — cómo dimensionar la GPU y la RAM para cargas de trabajo RAG.',
          '[Hub de Power Local LLM](/es/power-local-llm) — biblioteca completa de guías.',
          '[Reseña de Flowise: el constructor visual de LangChain cierra](/es/power-local-llm/flowise-ai-visual-workflow-builder-review) — qué significa el cierre si estás evaluando Flowise para prototipar RAG o agentes.',
          '[Reseña de Dify: plataforma LLMOps open source](/es/power-local-llm/dify-ai-workflow-builder-review) — constructor de workflows, pipeline RAG y framework de agentes en uno, y en qué se diferencia su licencia de la Apache 2.0 pura.',
          '[h2oGPT en 2026: funciones, instalación y estado archivado](/es/power-local-llm/h2ogpt-review) — una herramienta de RAG y chat documental igual de completa, de H2O.ai, ahora archivada; un caso práctico para revisar el estado de mantenimiento antes de construir sobre una herramienta.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AnythingLLM vs PrivateGPT vs Open WebUI: RAG local (2026)',
      description: 'AnythingLLM, PrivateGPT y Open WebUI comparados para chatear con documentos en local: qué son, instalación, licencia, citas, embeddings y usuarios.',
      image: buildOgImageObject(OG_SLUG, 'es'),
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-07',
      dateModified: '2026-12-13',
      inLanguage: 'es',
      url: 'https://www.promptquorum.com/es/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag',
      'proficiencyLevel': 'Advanced',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'AnythingLLM' },
        { '@type': 'Thing', name: 'PrivateGPT' },
        { '@type': 'Thing', name: 'Open WebUI' },
        { '@type': 'Thing', name: 'RAG (generación aumentada por recuperación)' },
        { '@type': 'Thing', name: 'LLM local' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LanceDB' },
        { '@type': 'SoftwareApplication', name: 'Qdrant' },
        { '@type': 'SoftwareApplication', name: 'ChromaDB' },
        { '@type': 'SoftwareApplication', name: 'Llama 3.3' },
      ],
      educationalLevel: 'Advanced',
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM vs PrivateGPT vs Open WebUI: RAG local (2026)',
    seoTitle: 'AnythingLLM vs Open WebUI vs PrivateGPT: RAG local 2026',
    intro:
      'AnythingLLM, PrivateGPT e Open WebUI permitem perguntar sobre seus próprios documentos com modelos locais, mas são tipos diferentes de software. Esta comparação se baseia no README, na documentação e na licença de cada projeto, lidos em 26 de dezembro de 2026. Para esta página não instalamos nem medimos essas ferramentas, por isso ela não traz números de velocidade ou precisão.',
    metaDescription:
      'AnythingLLM, PrivateGPT e Open WebUI comparados para chat local com documentos: o que são, instalação, licença, citações, embeddings e usuários.',
    twitterDescription:
      'AnythingLLM, PrivateGPT ou Open WebUI? Comparação baseada na documentação: licença, instalação, citações e multiusuário.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      'Leitores que escolhem uma ferramenta auto-hospedada para conversar com seus próprios documentos.',
    readTime: '5 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'plataforma RAG local',
    targetKeywords: [
      'anythingllm vs privategpt',
      'open webui rag',
      'melhor rag local 2026',
      'comparativo rag auto-hospedado',
      'privategpt rag',
      'escalabilidade anythingllm',
    ],
    leadAnswerBlock:
      '**Nossa escolha editorial: AnythingLLM como aplicativo de desktop pronto para chat com documentos, Open WebUI como plataforma web compartilhada com funções e grupos e PrivateGPT se você quer uma API para sua própria aplicação.** Essas escolhas se baseiam em recursos documentados, não em testes nossos.',
    quickAnswerTop: {
      pt: {
        question: 'Qual ferramenta RAG auto-hospedada escolher: AnythingLLM, PrivateGPT ou Open WebUI?',
        answer: 'Depende da necessidade. **AnythingLLM** é um aplicativo de desktop e Docker organizado em espaços de trabalho de documentos. **Open WebUI** é uma plataforma web para vários usuários. **PrivateGPT** é uma camada de API que precisa de um servidor de modelos separado.',
        bullets: [
          'AnythingLLM: licença MIT, app para Mac, Windows e Linux, citações de fontes; multiusuário só na versão Docker.',
          'Open WebUI: instala com pip ou Docker, tem funções, grupos e permissões e busca híbrida opcional com reordenação.',
          'PrivateGPT: API sob Apache 2.0 que se conecta a um servidor compatível com OpenAI, como Ollama, llama.cpp ou vLLM.',
          'Trocar o modelo de embeddings exige indexar os documentos novamente.',
        ],
        updatedDate: '2026-08-27',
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
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: 'Citações',
        anchor: '#citations',
      },
      {
        label: 'Modelos de embeddings',
        anchor: '#embedding-flexibility',
      },
      {
        label: 'Perguntas frequentes',
        anchor: '#faq',
      },
      {
        label: 'Leitura relacionada',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM** é um app sob licença MIT para chat com documentos, em versão desktop e Docker.',
          '**PrivateGPT** hoje é uma camada de API: não executa modelos por conta própria e traz uma interface de testes.',
          '**Open WebUI** é uma plataforma web auto-hospedada com bases de conhecimento, citações e controle de acesso por funções.',
          '**As licenças diferem:** o Open WebUI usa licença própria, que exige manter a marca Open WebUI, com exceções.',
          '**Sem benchmark:** não medimos velocidade, precisão nem limites de escala.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Como se comparam AnythingLLM, PrivateGPT e Open WebUI?',
        columns: [
          'Recurso',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            Recurso: 'O que é',
            AnythingLLM: 'App de desktop e Docker',
            PrivateGPT: 'Camada de API com UI de teste',
            'Open WebUI': 'Plataforma web auto-hospedada',
          },
          {
            Recurso: 'Licença',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            Recurso: 'Instalação',
            AnythingLLM: 'Instalador de desktop ou Docker',
            PrivateGPT: 'Homebrew ou uv',
            'Open WebUI': 'pip ou Docker',
          },
          {
            Recurso: 'Execução de modelos',
            AnythingLLM: 'Provedores locais ou na nuvem',
            PrivateGPT: 'Exige servidor separado',
            'Open WebUI': 'Ollama ou API compatível',
          },
          {
            Recurso: 'Citações',
            AnythingLLM: 'Sim',
            PrivateGPT: 'Sim',
            'Open WebUI': 'Sim',
          },
          {
            Recurso: 'Multiusuário',
            AnythingLLM: 'Só na versão Docker',
            PrivateGPT: 'Não descrito no README',
            'Open WebUI': 'Funções, grupos, permissões',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'Qual escolher?',
        content: 'Escolhas editoriais baseadas em recursos documentados.',
        items: [
          '**Escolha AnythingLLM** se quer instalar um app de desktop e adicionar documentos logo, ou precisa de uma instância Docker com vários usuários.',
          '**Escolha Open WebUI** se várias pessoas vão compartilhar uma interface web e você precisa de funções e grupos.',
          '**Escolha PrivateGPT** se você é desenvolvedor e quer recuperação com citações atrás de uma API, com interface própria.',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm), da Mintplex Labs, tem licença MIT. O README lista apps para Mac, Windows e Linux, envio de arquivos por arrastar e soltar com citação das fontes, um gerador de embeddings embutido por padrão e LanceDB como banco vetorial, com PGVector, Qdrant, Weaviate, Milvus e outros como opções. Contas de vários usuários e permissões só existem na versão Docker. Ele coleta telemetria anônima de uso, que você pode desativar em Privacy no app ou com `DISABLE_TELEMETRY=true`.',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt) tem licença Apache 2.0. O README descreve uma camada de API no modelo da API do Claude, com ingestão de arquivos, recuperação com citações e conectores MCP. Ele não executa modelos: conecta-se a um servidor compatível com OpenAI, como Ollama, llama.cpp ou vLLM. A interface em `/ui` serve para demonstrações e testes; o produto é a API.',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui) é instalado com pip ou Docker e foi feito para funcionar offline. As respostas sobre arquivos e bases de conhecimento citam o arquivo. Administradores podem ativar a busca híbrida (BM25 e vetores com reordenação), desligada por padrão. O acesso é controlado por funções, permissões e grupos. A [licença](https://github.com/open-webui/open-webui/blob/main/LICENSE) proíbe remover a marca Open WebUI, exceto com até 50 usuários em 30 dias, com permissão escrita ou licença empresarial.',
      },
      citations: {
        id: 'citations',
        title: 'Citações',
        content: 'Os três documentam citações de fontes: AnythingLLM na interface de chat, PrivateGPT na API de recuperação e Open WebUI para arquivos e bases de conhecimento. Uma citação mostra o trecho usado, mas não prova que a resposta está certa: confira a fonte no que for importante.',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: 'Modelos de embeddings',
        content: 'AnythingLLM usa por padrão um gerador embutido e pode usar Ollama ou LM Studio. PrivateGPT obtém os embeddings de um endpoint compatível com OpenAI à sua escolha. Open WebUI usa por padrão `sentence-transformers/all-MiniLM-L6-v2` e aceita Ollama, OpenAI ou Azure OpenAI; a [documentação](https://docs.openwebui.com/features/knowledge/document-settings) diz para reindexar após trocar de modelo, porque vetores de modelos diferentes não se misturam.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Qual é o melhor para chat com documentos?',
            a: 'Não há um melhor para tudo. Nossa escolha editorial: AnythingLLM como app de desktop, Open WebUI como plataforma web compartilhada e PrivateGPT para desenvolvedores que precisam de uma API.',
          },
          {
            q: 'Qual é o mais fácil de instalar?',
            a: 'AnythingLLM tem instalador de desktop. Open WebUI instala com pip ou um comando Docker. PrivateGPT instala com Homebrew ou uv e ainda precisa de um servidor de modelos em execução.',
          },
          {
            q: 'Eles funcionam offline?',
            a: 'Sim, com modelos e embeddings locais. Antes é preciso baixar apps e modelos, e alguns recursos chamam serviços externos se você os ativar.',
          },
          {
            q: 'São gratuitos?',
            a: 'O código-fonte está disponível sem custo. AnythingLLM usa MIT, PrivateGPT usa Apache 2.0 e Open WebUI tem licença própria com condição de marca. Confira a licença antes de usar comercialmente.',
          },
          {
            q: 'Eles citam as fontes?',
            a: 'Sim, os três documentam citações. Confira o trecho citado antes de confiar em uma resposta.',
          },
          {
            q: 'O que acontece se eu trocar o modelo de embeddings?',
            a: 'Indexe os documentos novamente, pois os vetores antigos não correspondem ao novo modelo.',
          },
          {
            q: 'O AnythingLLM envia telemetria?',
            a: 'Ele coleta dados anônimos de uso pelo PostHog. Você pode desativar nas configurações de privacidade ou com `DISABLE_TELEMETRY=true`.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Langflow em 2026: construtor visual de agentes de IA agora da IBM](/pt/power-local-llm/langflow-visual-ai-orchestration-review) — um construtor visual de RAG/agentes com componentes próprios de Astra DB e bancos vetoriais.',
          '[Análise do Quivr: o antigo “segundo cérebro” virou um motor](/pt/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — o Quivr V2 é um motor auto-hospedado, sob licença MIT, de busca e alertas de documentos, não um app de chat.',
          '[RAG local com seus PDFs passo a passo](/pt/power-local-llm/local-rag-on-your-pdfs-step-by-step) — guia prático depois que você escolher uma plataforma.',
          '[Os melhores modelos de embedding para RAG local em 2026](/pt/power-local-llm/best-embedding-models-local-rag) — a camada técnica mais profunda por trás da qualidade de recuperação.',
          '[Converse com 1.000 PDFs localmente](/pt/power-local-llm/chat-with-1000-pdfs-locally) — para grandes coleções de documentos.',
          '[Aplicações de IA local com RAG integrado](/pt/power-local-llm/local-ai-app-with-built-in-rag) — o nível mais simples e amigável para iniciantes (LM Studio, Jan, AnythingLLM de desktop) para quem descobre que quer algo mais simples.',
          '[RAG explicado: como ancorar as respostas de IA em dados reais (2026)](/pt/prompt-engineering/rag-explained) — a camada conceitual para a geração aumentada por recuperação.',
          '[Guia de hardware para LLMs locais](/pt/local-llms/local-llm-hardware-guide) — como dimensionar a GPU e a RAM para cargas de trabalho RAG.',
          '[Hub de Power Local LLM](/pt/power-local-llm) — biblioteca completa de guias.',
          '[Avaliação do Flowise: o construtor visual de LangChain está fechando](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review) — o que o encerramento significa se você está avaliando o Flowise para prototipar RAG ou agentes.',
          '[Análise do Dify: plataforma LLMOps open source](/pt/power-local-llm/dify-ai-workflow-builder-review) — construtor de workflows, pipeline RAG e framework de agentes reunidos, e como sua licença difere da Apache 2.0 pura.',
          '[h2oGPT em 2026: recursos, instalação e status arquivado](/pt/power-local-llm/h2ogpt-review) — uma ferramenta de RAG e chat documental igualmente completa, da H2O.ai, agora arquivada; um estudo de caso sobre checar o status de manutenção antes de construir sobre uma ferramenta.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AnythingLLM vs PrivateGPT vs Open WebUI: RAG local (2026)',
      description: 'AnythingLLM, PrivateGPT e Open WebUI comparados para chat local com documentos: o que são, instalação, licença, citações, embeddings e usuários.',
      image: buildOgImageObject(OG_SLUG, 'pt'),
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-07',
      dateModified: '2026-12-13',
      inLanguage: 'pt-BR',
      url: 'https://www.promptquorum.com/pt/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag',
      'proficiencyLevel': 'Advanced',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'AnythingLLM' },
        { '@type': 'Thing', name: 'PrivateGPT' },
        { '@type': 'Thing', name: 'Open WebUI' },
        { '@type': 'Thing', name: 'RAG (geração aumentada por recuperação)' },
        { '@type': 'Thing', name: 'LLM local' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LanceDB' },
        { '@type': 'SoftwareApplication', name: 'Qdrant' },
        { '@type': 'SoftwareApplication', name: 'ChromaDB' },
        { '@type': 'SoftwareApplication', name: 'Llama 3.3' },
      ],
      educationalLevel: 'Advanced',
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM وPrivateGPT وOpen WebUI: مقارنة RAG محلي (2026)',
    seoTitle: 'AnythingLLM وOpen WebUI وPrivateGPT: RAG محلي 2026',
    intro:
      'تتيح AnythingLLM وPrivateGPT وOpen WebUI طرح أسئلة عن مستنداتك باستخدام نماذج محلية، لكنها أنواع مختلفة من البرمجيات. تستند هذه المقارنة إلى ملف README والتوثيق والترخيص لكل مشروع، كما قرأناها في 26 ديسمبر 2026. لم نثبّت هذه الأدوات ولم نقِسها لأجل هذه الصفحة، لذلك لا تذكر أي أرقام للسرعة أو الدقة.',
    metaDescription:
      'مقارنة AnythingLLM وPrivateGPT وOpen WebUI للدردشة المحلية مع المستندات: طبيعة كل أداة والتثبيت والترخيص والاستشهادات ونماذج التضمين والمستخدمون.',
    twitterDescription:
      'AnythingLLM أم PrivateGPT أم Open WebUI؟ مقارنة قائمة على التوثيق: الترخيص والتثبيت والاستشهادات ودعم المستخدمين.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      'قرّاء يختارون أداة مستضافة ذاتياً للدردشة مع مستنداتهم.',
    readTime: 'قراءة 5 دقائق',
    educationalLevel: 'Advanced',
    primaryTerm: 'منصة RAG المحلية',
    targetKeywords: [
      'anythingllm مقابل privategpt',
      'open webui rag',
      'أفضل rag محلي 2026',
      'مقارنة rag ذاتي الاستضافة',
      'معايير أداء privategpt',
      'قابلية توسع anythingllm',
    ],
    leadAnswerBlock:
      '**اختيارنا التحريري: AnythingLLM كتطبيق سطح مكتب جاهز للدردشة مع المستندات، وOpen WebUI كمنصة ويب مشتركة بأدوار ومجموعات، وPrivateGPT إذا أردت واجهة برمجية لتطبيقك الخاص.** تستند هذه الاختيارات إلى الميزات الموثقة، لا إلى اختبارات أجريناها.',
    quickAnswerTop: {
      ar: {
        question: 'أي أداة RAG مستضافة ذاتياً تختار: AnythingLLM أم PrivateGPT أم Open WebUI؟',
        answer: 'يعتمد ذلك على حاجتك. **AnythingLLM** تطبيق لسطح المكتب وDocker يقوم على مساحات عمل للمستندات. **Open WebUI** منصة ويب لعدة مستخدمين. **PrivateGPT** طبقة واجهة برمجية تحتاج إلى خادم نماذج منفصل.',
        bullets: [
          'AnythingLLM: ترخيص MIT وتطبيق لأنظمة Mac وWindows وLinux مع استشهادات بالمصادر؛ تعدد المستخدمين في نسخة Docker فقط.',
          'Open WebUI: يثبَّت عبر pip أو Docker، وفيه أدوار ومجموعات وصلاحيات وبحث هجين اختياري مع إعادة ترتيب.',
          'PrivateGPT: واجهة برمجية بترخيص Apache 2.0 تتصل بخادم متوافق مع OpenAI مثل Ollama أو llama.cpp أو vLLM.',
          'تغيير نموذج التضمين يستلزم إعادة فهرسة المستندات.',
        ],
        updatedDate: '2026-08-27',
      },
    },
    toc: [
      {
        label: 'أهم النقاط',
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
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: 'الاستشهادات',
        anchor: '#citations',
      },
      {
        label: 'نماذج التضمين',
        anchor: '#embedding-flexibility',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: '#faq',
      },
      {
        label: 'مقالات ذات صلة',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM** تطبيق للدردشة مع المستندات بترخيص MIT، بنسخة لسطح المكتب وأخرى عبر Docker.',
          '**PrivateGPT** أصبح طبقة واجهة برمجية: لا يشغّل النماذج بنفسه ويأتي بواجهة للتجربة.',
          '**Open WebUI** منصة ويب مستضافة ذاتياً بقواعد معرفة واستشهادات وتحكم في الوصول حسب الأدوار.',
          '**التراخيص مختلفة:** يستخدم Open WebUI ترخيصاً خاصاً يشترط، مع استثناءات، الإبقاء على علامة Open WebUI.',
          '**لا توجد قياسات:** لم نقِس السرعة أو الدقة أو حدود التوسع.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'ما الفرق بين AnythingLLM وPrivateGPT وOpen WebUI؟',
        columns: [
          'الميزة',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            'الميزة': 'النوع',
            AnythingLLM: 'تطبيق سطح مكتب وDocker',
            PrivateGPT: 'طبقة API بواجهة تجريبية',
            'Open WebUI': 'منصة ويب مستضافة ذاتياً',
          },
          {
            'الميزة': 'الترخيص',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            'الميزة': 'التثبيت',
            AnythingLLM: 'مثبّت سطح المكتب أو Docker',
            PrivateGPT: 'Homebrew أو uv',
            'Open WebUI': 'pip أو Docker',
          },
          {
            'الميزة': 'تشغيل النماذج',
            AnythingLLM: 'مزودون محليون أو سحابيون',
            PrivateGPT: 'يحتاج خادماً منفصلاً',
            'Open WebUI': 'Ollama أو API متوافقة',
          },
          {
            'الميزة': 'الاستشهادات',
            AnythingLLM: 'نعم',
            PrivateGPT: 'نعم',
            'Open WebUI': 'نعم',
          },
          {
            'الميزة': 'تعدد المستخدمين',
            AnythingLLM: 'نسخة Docker فقط',
            PrivateGPT: 'غير موصوف في README',
            'Open WebUI': 'أدوار ومجموعات وصلاحيات',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: 'أيها تختار؟',
        content: 'اختيارات تحريرية مبنية على الميزات الموثقة.',
        items: [
          '**اختر AnythingLLM** إذا أردت تثبيت تطبيق سطح مكتب وإضافة المستندات فوراً، أو احتجت نسخة Docker لعدة مستخدمين.',
          '**اختر Open WebUI** إذا كان عدة أشخاص سيتشاركون واجهة ويب وتحتاج إلى أدوار ومجموعات.',
          '**اختر PrivateGPT** إذا كنت مطوراً وتريد استرجاعاً مع استشهادات خلف واجهة برمجية، وبواجهة من صنعك.',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: '[AnythingLLM](https://github.com/Mintplex-Labs/anything-llm) من Mintplex Labs مرخّص بموجب MIT. يذكر ملف README تطبيقات لأنظمة Mac وWindows وLinux، ورفع الملفات بالسحب والإفلات مع استشهادات بالمصادر، وأداة تضمين مدمجة افتراضياً، وقاعدة المتجهات LanceDB افتراضياً مع خيارات مثل PGVector وQdrant وWeaviate وMilvus. حسابات المستخدمين المتعددين والصلاحيات متاحة في نسخة Docker فقط. ويجمع بيانات استخدام مجهولة يمكنك إيقافها من إعدادات Privacy في التطبيق أو عبر `DISABLE_TELEMETRY=true`.',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt) مرخّص بموجب Apache 2.0. يصفه ملف README بأنه طبقة واجهة برمجية على نمط Claude API، مع استيعاب الملفات والاسترجاع مع استشهادات وموصلات MCP. لا يشغّل النماذج بنفسه، بل تربطه بخادم متوافق مع OpenAI مثل Ollama أو llama.cpp أو vLLM. الواجهة على `/ui` للعرض والتجربة، أما المنتج فهو الواجهة البرمجية.',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: 'يثبَّت [Open WebUI](https://github.com/open-webui/open-webui) عبر pip أو Docker وقد صُمم ليعمل دون اتصال. تأتي الإجابات عن الملفات المرفوعة وقواعد المعرفة مع استشهاد بالملف. يستطيع المشرفون تفعيل البحث الهجين (BM25 مع المتجهات وإعادة الترتيب)، وهو معطّل افتراضياً. يدار الوصول بالأدوار والصلاحيات والمجموعات. ويمنع [الترخيص](https://github.com/open-webui/open-webui/blob/main/LICENSE) إزالة علامة Open WebUI، إلا في نشر لا يتجاوز 50 مستخدماً خلال 30 يوماً، أو بإذن كتابي، أو بترخيص مؤسسي.',
      },
      citations: {
        id: 'citations',
        title: 'الاستشهادات',
        content: 'توثّق الأدوات الثلاث الاستشهاد بالمصادر: AnythingLLM في واجهة الدردشة، وPrivateGPT في واجهة الاسترجاع البرمجية، وOpen WebUI للملفات وقواعد المعرفة. يبيّن الاستشهاد المقطع المستخدم لكنه لا يثبت صحة الإجابة، فراجع المصدر في الأمور المهمة.',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: 'نماذج التضمين',
        content: 'يستخدم AnythingLLM أداة تضمين مدمجة افتراضياً ويمكنه استخدام Ollama أو LM Studio. ويأخذ PrivateGPT التضمينات من نقطة وصول متوافقة مع OpenAI تختارها. أما Open WebUI فالافتراضي فيه `sentence-transformers/all-MiniLM-L6-v2` ويدعم Ollama وOpenAI وAzure OpenAI؛ ويطلب [توثيقه](https://docs.openwebui.com/features/knowledge/document-settings) إعادة الفهرسة بعد تغيير النموذج لأن متجهات النماذج المختلفة لا تختلط.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما الأفضل للدردشة مع المستندات؟',
            a: 'لا توجد أداة هي الأفضل في كل الحالات. اختيارنا التحريري: AnythingLLM كتطبيق سطح مكتب، وOpen WebUI كمنصة ويب مشتركة، وPrivateGPT للمطورين الذين يحتاجون واجهة برمجية.',
          },
          {
            q: 'أيها أسهل تثبيتاً؟',
            a: 'يوفر AnythingLLM مثبّتاً لسطح المكتب. يثبَّت Open WebUI عبر pip أو أمر Docker واحد. ويثبَّت PrivateGPT عبر Homebrew أو uv ويحتاج أيضاً إلى خادم نماذج قيد التشغيل.',
          },
          {
            q: 'هل تعمل دون اتصال؟',
            a: 'نعم مع نماذج وتضمينات محلية. يلزم أولاً تنزيل التطبيقات والنماذج، وبعض الميزات تتصل بخدمات خارجية إذا فعّلتها.',
          },
          {
            q: 'هل هي مجانية؟',
            a: 'الشيفرة المصدرية متاحة دون مقابل. AnythingLLM بترخيص MIT، وPrivateGPT بترخيص Apache 2.0، وOpen WebUI بترخيص خاص يتضمن شرطاً للعلامة. راجع الترخيص قبل الاستخدام التجاري.',
          },
          {
            q: 'هل تستشهد بالمصادر؟',
            a: 'نعم، توثّق الثلاث الاستشهادات. تحقق من المقطع المستشهد به قبل الاعتماد على الإجابة.',
          },
          {
            q: 'ماذا يحدث إذا غيّرت نموذج التضمين؟',
            a: 'أعد فهرسة مستنداتك لأن المتجهات القديمة لا تطابق النموذج الجديد.',
          },
          {
            q: 'هل يرسل AnythingLLM بيانات قياس عن بعد؟',
            a: 'يجمع بيانات استخدام مجهولة عبر PostHog. يمكنك إيقاف ذلك من إعدادات الخصوصية أو عبر `DISABLE_TELEMETRY=true`.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Langflow في 2026: أداة بصرية مفتوحة المصدر أصبحت ملكًا لـ IBM](/ar/power-local-llm/langflow-visual-ai-orchestration-review) — أداة بصرية لبناء RAG والوكلاء تضم مكونات مخصصة لـ Astra DB وقواعد البيانات المتجهية.',
          '[مراجعة Quivr: "الدماغ الثاني" صار محرك بحث وتنبيهات](/ar/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr V2 محرك مستضاف ذاتيًا برخصة MIT للبحث في المستندات والتنبيهات، وليس تطبيق دردشة.',
          '[RAG محلي مع ملفات PDF خطوة بخطوة](/ar/power-local-llm/local-rag-on-your-pdfs-step-by-step) — دليل عملي بعد اختيار منصة.',
          '[أفضل نماذج التضمين لـRAG المحلي في 2026](/ar/power-local-llm/best-embedding-models-local-rag) — الطبقة التقنية الأعمق خلف جودة الاسترجاع.',
          '[تحدّث مع 1.000 ملف PDF محليًا](/ar/power-local-llm/chat-with-1000-pdfs-locally) — لمجموعات المستندات الكبيرة.',
          '[تطبيقات الذكاء الاصطناعي المحلية مع RAG مدمج](/ar/power-local-llm/local-ai-app-with-built-in-rag) — المستوى الأبسط والأكثر ملاءمة للمبتدئين (تطبيق LM Studio وJan وAnythingLLM لسطح المكتب) لمن يكتشفون أنهم يريدون شيئًا أبسط.',
          '[شرح RAG: كيف تُرسِّخ ردود الذكاء الاصطناعي في بيانات حقيقية (2026)](/ar/prompt-engineering/rag-explained) — الطبقة المفاهيمية للتوليد المعزَّز بالاسترجاع.',
          '[دليل أجهزة LLM المحلية](/ar/local-llms/local-llm-hardware-guide) — كيفية تحديد حجم GPU والذاكرة العشوائية لأعباء عمل RAG.',
          '[مركز Power Local LLM](/ar/power-local-llm) — المكتبة الكاملة للأدلة.',
          '[مراجعة Flowise: أداة بناء LangChain المرئية تُغلق](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review) — ماذا يعني الإغلاق إذا كنت تُقيّم Flowise لبناء نماذج أولية لـ RAG أو الوكلاء.',
          '[مراجعة Dify: منصة LLMOps مفتوحة المصدر](/ar/power-local-llm/dify-ai-workflow-builder-review) — أداة بناء سير عمل وخط أنابيب RAG وإطار عمل وكلاء في منصة واحدة، وكيف تختلف رخصتها عن Apache 2.0 الخالصة.',
          '[مراجعة h2oGPT: الميزات والإعداد وحالة الأرشفة](/ar/power-local-llm/h2ogpt-review) — أداة RAG ودردشة على المستندات غنية بالميزات بنفس القدر من H2O.ai، أصبحت الآن مؤرشفة؛ مثال عملي على أهمية التحقق من حالة الصيانة قبل البناء على أداة ما.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AnythingLLM وPrivateGPT وOpen WebUI: مقارنة RAG محلي (2026)',
      description: 'مقارنة AnythingLLM وPrivateGPT وOpen WebUI للدردشة المحلية مع المستندات: طبيعة كل أداة والتثبيت والترخيص والاستشهادات ونماذج التضمين والمستخدمون.',
      image: buildOgImageObject(OG_SLUG, 'ar'),
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-07',
      dateModified: '2026-12-13',
      inLanguage: 'ar',
      url: 'https://www.promptquorum.com/ar/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag',
      'proficiencyLevel': 'Advanced',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'AnythingLLM' },
        { '@type': 'Thing', name: 'PrivateGPT' },
        { '@type': 'Thing', name: 'Open WebUI' },
        { '@type': 'Thing', name: 'RAG (التوليد المعزَّز بالاسترجاع)' },
        { '@type': 'Thing', name: 'نموذج لغوي كبير محلي' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LanceDB' },
        { '@type': 'SoftwareApplication', name: 'Qdrant' },
        { '@type': 'SoftwareApplication', name: 'ChromaDB' },
        { '@type': 'SoftwareApplication', name: 'Llama 3.3' },
      ],
      educationalLevel: 'Advanced',
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-07',
    dateModified: '2026-12-13',
    last_full_refresh: '2026-08-27',
    next_refresh_due: '2027-02-27',
    designSkin: 'hub',
    theme: 'RAG & Document Chat',
    title: 'AnythingLLM vs PrivateGPT vs Open WebUI: 로컬 RAG (2026)',
    seoTitle: 'AnythingLLM vs Open WebUI vs PrivateGPT: 로컬 RAG 2026',
    intro:
      'AnythingLLM, PrivateGPT, Open WebUI는 모두 로컬 모델로 내 문서에 대해 질문할 수 있게 해 주지만 소프트웨어의 종류가 다릅니다. 이 비교는 각 프로젝트의 README, 문서, 라이선스(2026년 12월 26일 확인)를 근거로 합니다. 이 페이지를 위해 도구를 설치하거나 측정하지 않았으므로 속도나 정확도 수치는 제시하지 않습니다.',
    metaDescription:
      '로컬 문서 채팅용 AnythingLLM, PrivateGPT, Open WebUI 비교: 제품 유형, 설치, 라이선스, 출처 인용, 임베딩 모델, 사용자 관리.',
    twitterDescription:
      'AnythingLLM, PrivateGPT, Open WebUI 중 무엇을 고를까? 라이선스, 설치, 인용, 다중 사용자 지원을 공식 자료로 비교.',
    current_models_mentioned: [
      'all-MiniLM-L6-v2',
      'mxbai-embed-large',
    ],
    current_hardware_mentioned: [
    ],
    audience:
      '자신의 문서와 대화할 셀프 호스팅 도구를 고르는 독자.',
    readTime: '읽는 데 약 5분',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 RAG 플랫폼',
    targetKeywords: [
      'anythingllm vs privategpt',
      'open webui rag',
      '로컬 rag 플랫폼 2026',
      '셀프 호스팅 rag 비교',
      'privategpt 벤치마크',
      'anythingllm 확장성',
    ],
    leadAnswerBlock:
      '**편집부 추천: 문서 채팅용 완성형 데스크톱 앱은 AnythingLLM, 역할과 그룹이 있는 공유 웹 플랫폼은 Open WebUI, 직접 만드는 앱용 API가 필요하면 PrivateGPT.** 이 추천은 문서화된 기능에 근거하며 자체 테스트 결과가 아닙니다.',
    quickAnswerTop: {
      ko: {
        question: '셀프 호스팅 RAG 도구로 AnythingLLM, PrivateGPT, Open WebUI 중 무엇을 골라야 하나요?',
        answer: '필요에 따라 다릅니다. **AnythingLLM**은 문서 워크스페이스 중심의 데스크톱·Docker 앱, **Open WebUI**는 여러 사용자를 위한 웹 플랫폼, **PrivateGPT**는 별도의 모델 서버가 필요한 API 계층입니다.',
        bullets: [
          'AnythingLLM: MIT 라이선스, Mac·Windows·Linux 앱, 출처 인용. 다중 사용자는 Docker 버전만 지원.',
          'Open WebUI: pip 또는 Docker 설치, 역할·그룹·권한, 선택 가능한 재순위 하이브리드 검색.',
          'PrivateGPT: Ollama, llama.cpp, vLLM 같은 OpenAI 호환 서버에 연결하는 Apache 2.0 API.',
          '임베딩 모델을 바꾸면 문서를 다시 색인해야 합니다.',
        ],
        updatedDate: '2026-08-27',
      },
    },
    toc: [
      {
        label: '핵심 요약',
        anchor: '#key-takeaways',
      },
      {
        label: '비교 표',
        anchor: '#comparison-table',
      },
      {
        label: '무엇을 선택할까',
        anchor: '#which-one',
      },
      {
        label: 'AnythingLLM',
        anchor: '#anythingllm',
      },
      {
        label: 'PrivateGPT',
        anchor: '#privategpt',
      },
      {
        label: 'Open WebUI',
        anchor: '#open-webui',
      },
      {
        label: '출처 인용',
        anchor: '#citations',
      },
      {
        label: '임베딩 모델',
        anchor: '#embedding-flexibility',
      },
      {
        label: '자주 묻는 질문',
        anchor: '#faq',
      },
      {
        label: '관련 글',
        anchor: '#related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**AnythingLLM**은 MIT 라이선스의 문서 채팅 앱으로 데스크톱 버전과 Docker 버전이 있습니다.',
          '**PrivateGPT**는 이제 API 계층입니다. 모델을 직접 실행하지 않으며 테스트용 UI를 함께 제공합니다.',
          '**Open WebUI**는 지식 베이스, 인용, 역할 기반 접근 제어를 갖춘 셀프 호스팅 웹 플랫폼입니다.',
          '**라이선스가 다릅니다:** Open WebUI는 자체 라이선스를 쓰며 예외를 제외하고 Open WebUI 브랜드 유지를 요구합니다.',
          '**벤치마크 없음:** 속도, 정확도, 확장 한계는 측정하지 않았습니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'AnythingLLM, PrivateGPT, Open WebUI는 어떻게 다른가요?',
        columns: [
          '항목',
          '[AnythingLLM](https://anythingllm.com)',
          '[PrivateGPT](https://github.com/zylon-ai/private-gpt)',
          '[Open WebUI](https://openwebui.com)',
        ],
        rows: [
          {
            '항목': '유형',
            AnythingLLM: '데스크톱·Docker 앱',
            PrivateGPT: '테스트 UI가 있는 API 계층',
            'Open WebUI': '셀프 호스팅 웹 플랫폼',
          },
          {
            '항목': '라이선스',
            AnythingLLM: 'MIT',
            PrivateGPT: 'Apache 2.0',
            'Open WebUI': 'Open WebUI License',
          },
          {
            '항목': '설치',
            AnythingLLM: '데스크톱 설치 파일 또는 Docker',
            PrivateGPT: 'Homebrew 또는 uv',
            'Open WebUI': 'pip 또는 Docker',
          },
          {
            '항목': '모델 실행',
            AnythingLLM: '로컬 또는 클라우드 제공자',
            PrivateGPT: '별도 서버 필요',
            'Open WebUI': 'Ollama 또는 호환 API',
          },
          {
            '항목': '출처 인용',
            AnythingLLM: '지원',
            PrivateGPT: '지원',
            'Open WebUI': '지원',
          },
          {
            '항목': '다중 사용자',
            AnythingLLM: 'Docker 버전만',
            PrivateGPT: 'README에 설명 없음',
            'Open WebUI': '역할, 그룹, 권한',
          },
        ],
      },
      whichOne: {
        id: 'which-one',
        title: '무엇을 선택할까',
        content: '문서화된 기능에 근거한 편집부 추천입니다.',
        items: [
          '**AnythingLLM**: 데스크톱 앱을 설치해 바로 문서를 추가하거나, 여러 사용자가 쓰는 Docker 인스턴스가 필요할 때.',
          '**Open WebUI**: 여러 사람이 하나의 웹 화면을 공유하고 역할과 그룹이 필요할 때.',
          '**PrivateGPT**: 개발자로서 인용이 있는 검색을 API로 쓰고 화면은 직접 만들 때.',
        ],
      },
      anythingllmDeep: {
        id: 'anythingllm',
        title: 'AnythingLLM',
        content: 'Mintplex Labs의 [AnythingLLM](https://github.com/Mintplex-Labs/anything-llm)은 MIT 라이선스입니다. README에는 Mac·Windows·Linux 데스크톱 앱, 드래그 앤 드롭 업로드와 출처 인용, 기본 내장 임베더, 기본 벡터 DB인 LanceDB(PGVector, Qdrant, Weaviate, Milvus 등 선택 가능)가 나와 있습니다. 다중 사용자 계정과 권한은 Docker 버전에만 있습니다. 익명 사용 원격 측정을 수집하며, 앱의 Privacy 설정이나 `DISABLE_TELEMETRY=true`로 끌 수 있습니다.',
      },
      privategptDeep: {
        id: 'privategpt',
        title: 'PrivateGPT',
        content: '[PrivateGPT](https://github.com/zylon-ai/private-gpt)는 Apache 2.0 라이선스입니다. README는 Claude API 방식을 따르는 API 계층으로 설명하며 파일 수집, 인용이 있는 검색, MCP 커넥터를 제공합니다. 모델을 직접 실행하지 않고 Ollama, llama.cpp, vLLM 같은 OpenAI 호환 서버에 연결합니다. `/ui` 화면은 데모와 시험용이며 제품의 핵심은 API입니다.',
      },
      openwebuiDeep: {
        id: 'open-webui',
        title: 'Open WebUI',
        content: '[Open WebUI](https://github.com/open-webui/open-webui)는 pip 또는 Docker로 설치하며 오프라인 실행을 염두에 두고 만들어졌습니다. 업로드한 파일과 지식 베이스에 대한 답변에는 파일 인용이 붙습니다. 관리자는 하이브리드 검색(BM25와 벡터 검색 후 재순위)을 켤 수 있으며 기본값은 꺼짐입니다. 접근은 역할, 권한, 그룹으로 관리합니다. [라이선스](https://github.com/open-webui/open-webui/blob/main/LICENSE)는 Open WebUI 브랜드 제거를 금지하되, 30일 동안 최종 사용자가 50명 이하이거나 서면 허가 또는 엔터프라이즈 라이선스가 있으면 예외입니다.',
      },
      citations: {
        id: 'citations',
        title: '출처 인용',
        content: '세 도구 모두 출처 인용을 문서화하고 있습니다. AnythingLLM은 채팅 화면, PrivateGPT는 검색 API, Open WebUI는 업로드 파일과 지식 베이스에서 지원합니다. 인용은 사용한 부분을 보여 줄 뿐 답이 맞다는 증거는 아니므로 중요한 내용은 원문을 확인하세요.',
      },
      embeddingFlexibility: {
        id: 'embedding-flexibility',
        title: '임베딩 모델',
        content: 'AnythingLLM은 기본으로 내장 임베더를 쓰며 Ollama나 LM Studio로 바꿀 수 있습니다. PrivateGPT는 지정한 OpenAI 호환 엔드포인트에서 임베딩을 받습니다. Open WebUI의 기본값은 `sentence-transformers/all-MiniLM-L6-v2`이고 Ollama, OpenAI, Azure OpenAI도 지원합니다. [문서](https://docs.openwebui.com/features/knowledge/document-settings)는 서로 다른 모델의 벡터는 섞을 수 없으므로 모델을 바꾸면 다시 색인하라고 안내합니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '문서 채팅에는 무엇이 가장 좋나요?',
            a: '모든 경우에 가장 좋은 도구는 없습니다. 편집부 추천은 데스크톱 앱은 AnythingLLM, 공유 웹 플랫폼은 Open WebUI, API가 필요한 개발자는 PrivateGPT입니다.',
          },
          {
            q: '설치가 가장 쉬운 것은?',
            a: 'AnythingLLM은 데스크톱 설치 파일을 제공합니다. Open WebUI는 pip 또는 Docker 명령으로 설치합니다. PrivateGPT는 Homebrew나 uv로 설치하며 모델 서버도 실행해야 합니다.',
          },
          {
            q: '오프라인에서 사용할 수 있나요?',
            a: '로컬 모델과 로컬 임베딩을 쓰면 가능합니다. 앱과 모델은 먼저 내려받아야 하며, 일부 기능은 켜면 외부 서비스에 접속합니다.',
          },
          {
            q: '무료인가요?',
            a: '소스 코드는 무료로 공개되어 있습니다. AnythingLLM은 MIT, PrivateGPT는 Apache 2.0, Open WebUI는 브랜드 조건이 있는 자체 라이선스입니다. 상업적 이용 전에 확인하세요.',
          },
          {
            q: '출처를 인용하나요?',
            a: '네, 세 도구 모두 인용을 문서화합니다. 답을 믿기 전에 인용된 부분을 확인하세요.',
          },
          {
            q: '임베딩 모델을 바꾸면 어떻게 되나요?',
            a: '이전 벡터는 새 모델과 맞지 않으므로 문서를 다시 색인하세요.',
          },
          {
            q: 'AnythingLLM은 원격 측정을 보내나요?',
            a: 'PostHog로 익명 사용 데이터를 수집합니다. 개인정보 설정이나 `DISABLE_TELEMETRY=true`로 끌 수 있습니다.',
          },
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[2026 Langflow 리뷰: MIT 라이선스 오픈소스, 이제는 IBM 소유](/ko/power-local-llm/langflow-visual-ai-orchestration-review) — Astra DB 등 전용 벡터 데이터베이스 컴포넌트를 갖춘 시각적 RAG/에이전트 빌더.',
          '[Quivr 리뷰: "세컨드 브레인"은 이제 검색 엔진입니다](/ko/power-local-llm/quivr-self-hosted-knowledge-assistant-review) — Quivr V2는 채팅 앱이 아니라 MIT 라이선스의 자체 호스팅 문서 검색·알림 엔진입니다.',
          '[PDF 파일로 로컬 RAG 단계별 가이드](/ko/power-local-llm/local-rag-on-your-pdfs-step-by-step) — 플랫폼 선택 후 실용적인 가이드.',
          '[2026년 로컬 RAG를 위한 최고의 임베딩 모델](/ko/power-local-llm/best-embedding-models-local-rag) — 검색 품질 뒤의 더 깊은 기술 레이어.',
          '[로컬에서 1,000개의 PDF와 채팅하기](/ko/power-local-llm/chat-with-1000-pdfs-locally) — 대량의 문서를 다룰 때.',
          '[내장 RAG가 있는 로컬 AI 앱](/ko/power-local-llm/local-ai-app-with-built-in-rag) — 더 간단한 것을 원하는 것을 발견한 분들을 위한 가장 쉽고 초보자 친화적인 레이어 (LM Studio, Jan, AnythingLLM 데스크톱).',
          '[RAG 설명: AI 응답을 실제 데이터에 고정하는 방법 (2026)](/ko/prompt-engineering/rag-explained) — 검색 증강 생성을 위한 개념적 레이어.',
          '[년 로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — RAG 워크로드를 위한 GPU 및 RAM 크기 조정 방법.',
          '[Power Local LLM 허브](/ko/power-local-llm) — 전체 가이드 라이브러리.',
          '[Flowise 리뷰: 비주얼 LangChain 빌더 서비스 종료](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review) — RAG나 에이전트 프로토타이핑에 Flowise를 검토 중이라면 서비스 종료가 의미하는 것.',
          '[Dify 리뷰: 오픈소스 LLMOps 플랫폼](/ko/power-local-llm/dify-ai-workflow-builder-review) — 워크플로 빌더, RAG 파이프라인, 에이전트 프레임워크를 하나로 통합했으며, 라이선스가 순수 Apache 2.0과 어떻게 다른지 설명합니다.',
          '[h2oGPT 리뷰: 기능, 설치, 아카이브 상태](/ko/power-local-llm/h2ogpt-review) — H2O.ai가 만든, 비슷하게 기능이 풍부한 RAG·문서 채팅 도구로 현재는 아카이브된 상태입니다. 도구를 기반으로 무언가를 구축하기 전에 유지 관리 상태를 확인해야 하는 사례입니다.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'AnythingLLM vs PrivateGPT vs Open WebUI: 로컬 RAG (2026)',
      description: '로컬 문서 채팅용 AnythingLLM, PrivateGPT, Open WebUI 비교: 제품 유형, 설치, 라이선스, 출처 인용, 임베딩 모델, 사용자 관리.',
      image: buildOgImageObject(OG_SLUG, 'ko'),
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      datePublished: '2026-05-07',
      dateModified: '2026-12-13',
      inLanguage: 'ko',
      url: 'https://www.promptquorum.com/ko/power-local-llm/anythingllm-vs-privategpt-vs-openwebui-rag',
      'proficiencyLevel': 'Advanced',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.article-intro', '.key-takeaways'],
      },
      about: [
        { '@type': 'Thing', name: 'AnythingLLM' },
        { '@type': 'Thing', name: 'PrivateGPT' },
        { '@type': 'Thing', name: 'Open WebUI' },
        { '@type': 'Thing', name: 'RAG (검색 증강 생성)' },
        { '@type': 'Thing', name: '로컬 LLM' },
      ],
      mentions: [
        { '@type': 'SoftwareApplication', name: 'Ollama' },
        { '@type': 'SoftwareApplication', name: 'LanceDB' },
        { '@type': 'SoftwareApplication', name: 'Qdrant' },
        { '@type': 'SoftwareApplication', name: 'ChromaDB' },
        { '@type': 'SoftwareApplication', name: 'Llama 3.3' },
      ],
      educationalLevel: 'Advanced',
    },
  },
}
