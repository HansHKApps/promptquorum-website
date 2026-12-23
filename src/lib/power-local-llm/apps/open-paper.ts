// Local AI App Directory — Open Paper (layer: hosted AI research-paper reading, annotation, and
// literature-review workspace; open-source codebase, cloud-only AI, not self-hosting-optimized)
// Added 2026-11-18 at the owner's request. No maker outreach — independent PromptQuorum entry; no
// founder-review badge. NOT hands-on tested.
// Sources read 2026-12-23 (first read 2026-11-18):
// - openpaper.ai (homepage: the product itself is behind sign-in, so feature detail comes from the
//   marketing pages below, not the app shell);
// - openpaper.ai/pricing (Base: $0/month; Researcher: $12/month, marked "Recommended"; Teams is now a
//   per-seat plan with a "Set up a team" button and NO price amount shown — the earlier "TBD / Coming
//   Soon" wording is gone. Limits Base / Researcher / Teams per seat: uploads 10 / 500 / 1,500; storage
//   200 MB / 3 GB / 10 GB; chat credits per week 5,000 / 150,000 / 300,000; audio per week 5 / 100 / 150;
//   projects 2 ["Coming Soon" in the Base card] / 100 / 300; data tables 2 / 50 / 75; annotations with no
//   stated limit);
// - openpaper.ai/privacy (dated 2025-05-15; operator "Khoj Inc.", 1111B S Governors Ave #6322, Dover, DE
//   19904; "we transfer the data to the United States and process it there"; no retention periods);
// - openpaper.ai/terms (now exists, dated 2026-12-04: Khoj Inc "a Delaware corporation" at the same Dover
//   address; Delaware governing law and binding AAA arbitration in Delaware; §2.1 "requires a monthly
//   subscription fee" (conflicts with the free Base plan); §4.2 user responsible for lawful upload rights
//   incl. institutional/publisher license terms; §4.3 maker states it does not use user content to train
//   AI models and uses providers under commercial API terms that prohibit training — maker's own
//   statement, not verified);
// - openpaper.ai/about (founders also built Khoj; "we decided not to optimize heavily on the self-hosting
//   experience this time around"; first version June 2025);
// - github.com/khoj-ai/openpaper (AGPL-3.0, 539 stars, 83 forks, 1 open issue; README: hosted service,
//   "isn't optimized for self-hosting"; features list unchanged: cited AI assistant, Projects, data
//   tables with CSV export, open-access discovery, Zotero import/sync, audio overviews);
// - api.github.com/repos/khoj-ai/openpaper and /commits/master (latest commit b3ecfe25, authored
//   2026-12-11T21:41:50Z; pushed_at 2026-12-11T22:14:50Z; no Releases, no Tags);
// - DEVELOPMENT.md and server/.env.example (smart / medium (optional) / lite model tiers as
//   provider:model; Gemini, OpenAI and Anthropic keys; any other provider through an OpenAI Responses API
//   base URL; E2B sandbox key; S3-compatible storage; no mention of Ollama or local models. The older
//   "every provider initializes at startup" wording is no longer in the file);
// - client/package.json and server/pyproject.toml (both version 0.1.0 — the only version signal).
// Notes:
// - locality 'cloud': hosted service; every AI feature calls cloud providers per DEVELOPMENT.md and
//   .env.example; no Ollama/local-model path documented. 'cloud' (not 'hybrid') reflects actual use.
// - engine 'external': Open Paper runs no inference of its own.
// - price 'freemium': Base $0/month with real feature access; Researcher $12/month; Teams per seat,
//   price amount not shown on the pricing page.
// - worksWith null, hardware null: hosted web app; Zotero sync is covered in the review body.
// - interfaces/platforms: web only. installEffort 'hosted'.
// - hqCountry 'US': the privacy policy and the terms both name Khoj Inc at a Dover, Delaware address
//   (the terms call it a Delaware corporation) and the data is processed in the United States; source
//   stays the privacy policy URL.
// Last upstream update: 2026-12-11 (latest commit on the GitHub `master` branch; no Releases or Tags
// exist) → NOT stale (12 days before the 2026-12-23 reading).

import type { ToolRecord } from './types'

export const app: ToolRecord = {
  slug: 'open-paper',
  name: 'Open Paper',
  categories: ['document-pdf-chat', 'search-deep-research'],
  interfaces: ['web'],
  locality: 'cloud', // hosted service; every AI feature calls cloud providers (Gemini, OpenAI, Anthropic) per DEVELOPMENT.md, no Ollama/local-model path documented
  platforms: ['web'],
  worksWith: null, // only cloud LLM provider keys are documented as server-side configuration, not a user-facing integration list; Zotero import/sync is covered in the review body
  engine: 'external',
  license: 'AGPL-3.0', // github.com/khoj-ai/openpaper license field, read 2026-12-23
  price: 'freemium', // openpaper.ai/pricing, read 2026-12-23: Base $0/month, Researcher $12/month, Teams per seat (price amount not shown)
  hardware: null, // hosted web app; no local inference, no device requirement
  stars: 539, // github.com/khoj-ai/openpaper, read 2026-12-23
  addedDate: '2026-11-18',
  status: 'listed',
  uses: ['docs'],
  url: 'openpaper.ai',
  storeLinks: {
    web: 'https://openpaper.ai',
    github: 'https://github.com/khoj-ai/openpaper',
  },
  installEffort: 'hosted',
  installEvidence: 'openpaper.ai, read 2026-12-23: the product is used entirely in the browser after signing in, with no download. The AGPL-3.0 source at github.com/khoj-ai/openpaper documents a Docker-based self-hosting path (S3-compatible storage, cloud model-provider keys and an E2B sandbox key, per DEVELOPMENT.md and server/.env.example), but the README states the project "isn\'t optimized for self-hosting" and is built primarily as a hosted service — terminal-setup tier for that path, not the one a newcomer is pointed to.',
  hqCountry: 'US',
  hqCountrySource: 'https://openpaper.ai/privacy',
  tagline: {
    en: 'Open-source (AGPL-3.0), hosted AI workspace for reading, annotating, and asking cited questions about research papers — free Base tier plus a $12/month Researcher plan; AI features call cloud model providers per the project\'s documents; no local-inference setup is documented',
    de: 'Quelloffener (AGPL-3.0), gehosteter KI-Arbeitsbereich zum Lesen, Annotieren und Stellen von Fragen mit Quellenangaben zu Forschungspapieren — kostenlose Basisstufe plus ein Researcher-Plan für 12 $/Monat; KI-Funktionen nutzen laut den Projektdokumenten Cloud-Modellanbieter; ein Setup für lokale Inferenz ist dort nicht dokumentiert',
    fr: 'Espace de travail IA hébergé et open source (AGPL-3.0) pour lire, annoter et poser des questions sourcées sur des articles de recherche — palier Base gratuit et plan Researcher à 12 $/mois ; les fonctions IA font appel à des fournisseurs de modèles cloud selon les documents du projet ; aucune installation d\'inférence locale n\'y est documentée',
    ja: 'オープンソース（AGPL-3.0）のホスト型AIワークスペースで、研究論文を読み、注釈を付け、引用付きで質問できる — 無料のBaseプランに加え月額12ドルのResearcherプランあり。AI機能はプロジェクトの資料ではクラウドのモデルプロバイダーを利用するとされており、ローカル推論のセットアップは記載されていない',
    zh: '开源（AGPL-3.0）的托管式AI工作区，用于阅读、注释并对研究论文进行带引用来源的提问 —— 提供免费的Base套餐和每月12美元的Researcher套餐；根据项目文档，AI 功能调用云端模型提供商；文档中没有记载本地推理的设置',
    es: 'Espacio de trabajo de IA alojado y de código abierto (AGPL-3.0) para leer, anotar y hacer preguntas con citas sobre artículos de investigación — plan Base gratuito más un plan Researcher de 12 $/mes; las funciones de IA recurren a proveedores de modelos en la nube según los documentos del proyecto; no se documenta ninguna configuración de inferencia local',
    pt: 'Espaço de trabalho de IA hospedado e de código aberto (AGPL-3.0) para ler, anotar e fazer perguntas com citações sobre artigos de pesquisa — plano Base gratuito mais um plano Researcher de US$ 12/mês; os recursos de IA usam provedores de modelos na nuvem segundo os documentos do projeto; nenhuma configuração de inferência local está documentada',
    ar: 'مساحة عمل ذكاء اصطناعي مستضافة ومفتوحة المصدر (AGPL-3.0) لقراءة الأوراق البحثية وتعليقها وطرح أسئلة مع الاستشهاد بالمصادر — خطة Base مجانية وخطة Researcher بسعر 12 دولارًا شهريًا؛ تستعين ميزات الذكاء الاصطناعي وفق مستندات المشروع بمزودي نماذج سحابيين، ولا يوثّق المشروع أي إعداد للاستدلال المحلي',
    ko: '오픈소스(AGPL-3.0) 호스팅형 AI 워크스페이스로, 연구 논문을 읽고 주석을 달고 출처가 표시된 답변으로 질문할 수 있음 — 무료 Base 플랜과 월 12달러 Researcher 플랜 제공. 프로젝트 문서에 따르면 AI 기능은 클라우드 모델 제공업체를 호출하며, 로컬 추론 설정은 문서에 나와 있지 않음',
  },
  reviewSlug: 'open-paper-review',
  // Comparison attributes (document-chat segment): read from openpaper.ai/pricing, openpaper.ai/about,
  // DEVELOPMENT.md, and github.com/khoj-ai/openpaper on 2026-12-23; a missing key means not stated there; localLlm: false means no local-inference setup is documented in those files, not a claim about every possible deployment.
  compare: { localLlm: false, multiFormat: false, citations: true, desktopApp: false, dockerDeploy: true },
  pqReview: {
    date: '2026-12-23',
    version: '0.1.0',
    versionSourceUrl: 'https://github.com/khoj-ai/openpaper/blob/master/client/package.json',
  },
  verdict: 'A fit for a researcher who wants one hosted workspace to read, annotate, and ask cited questions across a paper library, with Zotero sync and CSV-exportable data tables — weaker fit for anyone who needs local or offline inference, since the documents PromptQuorum read name only cloud AI providers and the project itself says it is not optimized for self-hosting.',
  lastVerifiedDate: '2026-12-23',
  lastUpstreamUpdate: '2026-12-11', // github.com/khoj-ai/openpaper, latest commit on master (no Releases/Tags exist), read 2026-12-23
  lastUpstreamUpdateSource: 'https://github.com/khoj-ai/openpaper/commits/master',
}
