// OpenDataLoader PDF Review: Open-Source PDF Parser for RAG
// Slug: opendataloader-pdf-review
// Companions (same sub-segment, ocr-document-parsing): xberg-review, docling-review. Related pipeline framework: cocoindex-review. Roundup: local-pdf-parsers-compared.
// Refresh 2026-12-22: facts read against opendataloader.org (home, /dataloader, docs: hybrid-mode, ai-safety, benchmark, roadmap, quick-start-python),
// github.com/opendataloader-project/opendataloader-pdf (README, LICENSE, release v2.7.0 of 2026-12-17, workflows), the separate Accessure repo
// (auto-tagging moved there in v2.6.0), PyPI (opendataloader-pdf 2.7.0), Haystack docs, Nutrient's bench write-up and Korean press (Byline Network, Money Today).
// No hands-on testing. All 9 locales in this file (geo-translation: APPLIED). No regional/compliance section (not a compliance article).
// UNVERIFIED and stated as such: telemetry, Docker image, MCP install route (not on PyPI), enterprise price, operating-system support matrix,
// which legal entity maintains the core, whether the Hancom SDK "Data Loader API" is the announced Hancom Data Loader. Benchmarks are the project's own and hybrid-mode only.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'

// Star counts come from the directory tile (GEO_WRITING_GUIDELINES.md Rule 49) -- never type them into a string.
const st = {
  en: starsFor('en'),
  de: starsFor('de'),
  fr: starsFor('fr'),
  ja: starsFor('ja'),
  zh: starsFor('zh'),
  es: starsFor('es'),
  pt: starsFor('pt'),
  ar: starsFor('ar'),
  ko: starsFor('ko'),
}

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-en.webp',
    title: 'OpenDataLoader PDF Review: Open-Source PDF Parser for RAG',
    seoTitle: 'OpenDataLoader PDF Review: Open-Source PDF Parser',
    intro: 'OpenDataLoader PDF is an open-source parser that turns PDF files into structured data for RAG and LLM pipelines. It is a library and command-line tool, not a desktop app and not a hosted service. This review is based on [opendataloader.org](https://opendataloader.org), the [GitHub repository](https://github.com/opendataloader-project/opendataloader-pdf) and PyPI, read on 22 December 2026; PromptQuorum has not installed or run it.',
    metaDescription: 'OpenDataLoader PDF review (also written Open Data Loader): Apache 2.0 parser with bounding boxes, Java 11+, local by default per its README.',
    twitterDescription: 'OpenDataLoader PDF review: an open-source PDF parser for RAG. What runs locally, what hybrid mode changes, what needs Java, and what the sources leave open.',
    audience: 'Developers who build RAG or LLM pipelines over PDFs and want to know what OpenDataLoader PDF outputs, what it needs to run, how local it really is and which claims are the vendor\'s own.',
    readTime: '7 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenDataLoader PDF review',
    targetKeywords: [
      'opendataloader pdf review',
      'opendataloader pdf install',
      'opendataloader pdf hybrid mode',
      'pdf parser for rag',
      'pdf to markdown for llm',
      'opendataloader vs docling',
      'opendataloader pdf github',
      'open source pdf parser bounding boxes',
      'opendataloader',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF (version 2.7.0) is an Apache 2.0 open-source parser that converts PDFs into JSON with bounding boxes, Markdown and HTML for RAG pipelines.** It needs Java 11 or newer and a terminal, so it is a developer tool, not an app.',
    quickAnswerTop: {
      en: {
        question: 'Does OpenDataLoader PDF send my PDFs to a cloud service?',
        answer: 'Not in its default mode: the README says it processes files "100% locally" with no API calls and no data transmission. These are the maker\'s statements; PromptQuorum has not inspected network traffic or the code, and telemetry is not documented. Hybrid mode, which adds OCR and better table handling, uses a separate backend that you can point at a remote address, and then your pages go wherever you point it.',
        bullets: [
          'Input: PDF files only; Word, Excel and PowerPoint files are not processed.',
          'Output: Markdown, JSON with bounding boxes and heading levels, HTML, or an annotated PDF.',
          'Repository: ' + st.en('opendataloader-pdf') + ' GitHub stars.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'Quick Answer', anchor: 'quick-answer' },
      { label: 'What Is OpenDataLoader PDF?', anchor: 'what-is-opendataloader-pdf' },
      { label: 'Get It', anchor: 'get-it' },
      { label: 'Local and Hybrid Data Flow', anchor: 'privacy' },
      { label: 'Features Confirmed by the Sources', anchor: 'key-features' },
      { label: 'Benchmarks: The Vendor\'s Claims', anchor: 'benchmarks' },
      { label: 'Licence and Pricing', anchor: 'pricing' },
      { label: 'Who Should Use It', anchor: 'who-should-use' },
      { label: 'What We Could Not Verify', anchor: 'who-should-not-use' },
      { label: 'Competitors and Alternatives', anchor: 'vs-alternatives' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Verdict', anchor: 'verdict' },
      { label: 'Sources', anchor: 'sources' },
      { label: 'Related Reading', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenDataLoader PDF reads a PDF and returns its text, tables, headings and element positions as structured data that a RAG pipeline or a language model can use.',
          },
          {
            type: 'plain-terms',
            text: 'You run it from Python, Node.js, Java or the command line on a PDF, and it writes a Markdown or JSON file that keeps headings, tables and reading order instead of a flat block of text.',
          },
        ],
        items: [
          'Maintenance: the latest release, 2.7.0, was published on 17 December 2026, the same day as the last repository update (read on 22 December 2026), so no stale-project warning applies.',
          'Scope: a parsing library for developers, limited to PDF input; the accessibility auto-tagging that older versions included now lives in a separate project, Accessure.',
          'Cost: the open-source tools are free under Apache 2.0; an enterprise tier exists with custom pricing and no published price list.',
          'Benchmarks: the "#1" ranking is the project\'s own, and it holds only for hybrid mode.',
          'Unverified: telemetry, Docker packaging and the operating-system list are not stated by the project.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the project website, the GitHub repository, PyPI and the project\'s documentation, read on 22 December 2026. PromptQuorum has not tested OpenDataLoader PDF, so speed, accuracy and memory use are not assessed here.',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'What Is OpenDataLoader PDF?',
        content: [
          '**OpenDataLoader PDF turns PDFs into AI-ready data: Markdown for chunking, JSON with bounding boxes for source citations, HTML, or an annotated PDF.** It reads headings, tables, lists and reading order, and the JSON keeps heading levels, fonts and the position of each element. It ships as a library with Python, Node.js and Java SDKs and a command-line tool.',
          'The maker is the GitHub organisation opendataloader-project, and the site footer reads "© 2026 OpenDataLoader". The homepage says the accessibility work was developed with Hancom and with Dual Lab, which the homepage describes as a veraPDF developer; it does not say that Hancom makes the parser. The sources do not name which legal entity maintains the project. A separate enterprise product, Hancom Data Loader, is listed as "Coming Soon" in the README and is not part of the open-source core.',
          'Since version 2.6.0 the accessibility auto-tagging is no longer part of this package: the release notes say the tagged-PDF output moved to a separate project, [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure), which is Apache 2.0 and whose README says it is developed by Hancom with Dual Lab. The core README names no company; Korean press reports from 12 March 2026 ([Byline Network](https://byline.network/2026/03/12-553/), [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)) describe Hancom as the company that released OpenDataLoader PDF 2.0, which this review treats as press-reported, not as a statement by the project.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**OpenDataLoader PDF is installed from a package manager after a Java runtime is in place.** There is no desktop installer and no store listing.',
        ],
        columns: ['Option', 'How to get it'],
        rows: [
          { 'Option': 'Python (pip)', 'How to get it': '`pip install -U opendataloader-pdf` ([PyPI](https://pypi.org/project/opendataloader-pdf/))' },
          { 'Option': 'Node.js', 'How to get it': '`@opendataloader/pdf` on npm, per the [Node.js quick start](https://opendataloader.org/docs/quick-start-nodejs)' },
          { 'Option': 'Java (Maven)', 'How to get it': '`org.opendataloader:opendataloader-pdf-core` ([quick start](https://opendataloader.org/docs/quick-start-java))' },
          { 'Option': 'Hybrid mode', 'How to get it': '`pip install "opendataloader-pdf[hybrid]"`' },
          { 'Option': 'CLI archive', 'How to get it': '`opendataloader-pdf-cli-2.7.0.zip` on [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)' },
          { 'Option': 'Website', 'How to get it': '[opendataloader.org](https://opendataloader.org)' },
          { 'Option': 'Privacy policy', 'How to get it': '[Privacy policy](https://accounts.hancom.com/policy/privacy/current/en), linked from the site footer' },
          { 'Option': 'Source code', 'How to get it': '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)' },
        ],
        note: 'Version read: 2.7.0, published on 17 December 2026, which is also the date of the last upstream update (source: [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)). A terminal and a developer environment are required: Java 11 or newer must be on the PATH (check with `java -version`) and Python 3.11 or newer is needed for the pip route, which the README, PyPI and the Python quick start all state. The project publishes no operating-system list; PyPI marks the package as OS independent. The README says the first model download in hybrid mode can take minutes, and the privacy-policy page needs JavaScript to display.',
      },
      privacy: {
        id: 'privacy',
        title: 'Local and Hybrid Data Flow',
        content: [
          '**In its default mode the parser runs on your machine: the README says "100% locally", "No API calls, no data transmission", and the [product page](https://opendataloader.org/dataloader) says "No API keys, no cloud".** No GPU is required, and no RAM figure is published.',
          'Hybrid mode adds OCR, formula and chart handling and better table accuracy by sending hard pages to an AI backend. The Python HybridServer helper listens on 127.0.0.1 per the README, while the hybrid-mode docs list a default bind address of 0.0.0.0 for the standalone server, so set `--host` yourself; picture descriptions use a local SmolVLM-256M model, and the `--hybrid-url` option accepts any address. If you point it at a remote server, your pages are sent there and the "no cloud" statement no longer describes your setup.',
          'According to the [hybrid-mode documentation](https://opendataloader.org/docs/hybrid-mode), without the `--hybrid` option every page is parsed by the local Java engine and nothing leaves the machine. The only backend listed as available is `docling-fast`, which runs a local docling-serve; Hancom, Azure and Google backends are listed as planned. For air-gapped use the page advises pre-installing the dependencies while online.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the maker\'s statements, not audit results. PromptQuorum has not inspected network traffic or the code.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Every item below comes from the website, the README or PyPI; none has been tested here.**',
        ],
        items: [
          '**Layout analysis.** The XY-Cut++ algorithm recovers reading order; tables are extracted including merged cells.',
          '**Citations.** Every element in the JSON carries a bounding box, so an answer can point back to a place on the page.',
          '**OCR.** Available in hybrid mode only; the engine is EasyOCR by default, with RapidOCR, Tesseract, Apple Vision (macOS only), NVIDIA Nemotron (Linux x86_64 with CUDA) and an automatic choice as alternatives. The project claims 80+ languages without a per-engine breakdown.',
          '**OCR language codes.** In hybrid mode the OCR language is set with `--ocr-lang`; the README lists EasyOCR codes such as `ko`, `ja`, `ch_sim`, `ch_tra`, `de`, `fr` and `ar`, other codes for RapidOCR and Tesseract, and advises comparing engines on your own representative pages.',
          '**AI-safety filtering.** The project\'s AI-safety page describes filters that remove hidden or off-page content before text reaches a model and says some are on by default. Per the [CLI reference](https://opendataloader.org/docs/reference/cli-options), `--content-safety-off` disables them, `--filter-hidden-text` is off by default, and `--sanitize` (which replaces emails, phone numbers, IPs, credit cards and URLs with placeholders) is opt-in.',
          '**LangChain.** The `langchain-opendataloader-pdf` package provides an `OpenDataLoaderPDFLoader`, and a [RAG integration guide](https://opendataloader.org/docs/rag-integration) is published.',
          '**Other integrations.** The [Haystack documentation](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) lists an `OpenDataLoaderConverter` in the `opendataloader-pdf-haystack` package, and the project\'s GitHub organisation hosts `opendataloader-pdf-llamaindex`; both need Java 11 or newer.',
          '**Existing PDF tags.** The core can read the tags of PDFs that are already tagged (`--use-struct-tree`); the result depends on the quality of those tags. Creating tags and PDF/UA export belong to the separate Accessure project, whose site says tagging and validation do not guarantee conformance with PDF/UA, WCAG or EN 301 549.',
        ],
        note: 'The repository also holds an MCP server folder (`python/opendataloader-pdf-mcp`) whose README says `pip install opendataloader-pdf-mcp`, but PyPI had no package of that name on 22 December 2026, so this review confirms no install route.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks: The Vendor\'s Claims',
        content: [
          '**The "#1 in benchmarks" claim on the homepage and in the README comes from the project\'s own opendataloader-bench, and it applies to hybrid mode only.** The method is described on the [benchmark page](https://opendataloader.org/docs/benchmark); PromptQuorum has not reproduced any figure.',
        ],
        items: [
          'Overall score: 0.907 in hybrid mode against 0.831 without it.',
          'Table accuracy (TEDS): 0.928 in hybrid mode against 0.489 without it.',
          'Heading detection: Docling 0.824, hybrid 0.821, non-hybrid 0.739, so the claim does not hold in every category.',
          'Speed per page: Nutrient 0.008 seconds, OpenDataLoader locally 0.015, hybrid 0.463; the README FAQ also says "60+ pages per second".',
          'Corpus and scoring: the README says the benchmark uses 200 real-world PDFs and that its speed was measured on an Apple M4; per the [description by Nutrient](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/), a vendor of a competing product, table accuracy (TEDS) is scored on only 42 of the 200 documents and heading structure on 107.',
          'Third-party run: Nutrient, which sells a competing product, published its own run of the benchmark on an Apple M3 Ultra with other versions and reported different figures; PromptQuorum has not reproduced either set.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Licence and Pricing',
        content: [
          '**The code is licensed under Apache 2.0, per the repository\'s [LICENSE file](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE); releases before 2.0 were under MPL 2.0.** The homepage lists the open-source tools as free.',
          'The homepage lists an enterprise tier at "Custom pricing" built on the Hancom Semantix Engine (OCR, layout, tables, charts, formulas and image captioning) and says the price depends on document volume and deployment. Accessure has its own enterprise tier with PDF/UA export, validation and a remediation tool; requests go through the [contact page](https://opendataloader.org/contact).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**RAG builders** who need structured Markdown or JSON with positions from PDFs they already hold.',
          '**Teams with a Java runtime** who accept installing a JDK before a Python package.',
          '**Accessibility teams** who want to read existing PDF tags with the core, or to evaluate the separate Accessure project for tagging and veraPDF-based checks.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Accuracy and speed.** All figures are the project\'s; none were measured by PromptQuorum.',
          '**Telemetry.** No statement was found, so none is assumed either way.',
          '**Docker.** The [product page](https://opendataloader.org/dataloader) shows a container route, but the README does not and no image was found.',
          '**Operating systems.** No support list is published; most CI workflows in the repository run on Ubuntu, and one smoke-test workflow also runs on Windows and macOS.',
          '**Other file types.** Word, Excel, PowerPoint and image input are not processed by the core; the README still labels Hancom Data Loader "Coming Soon".',
          '**Maintainer.** The core README names no company; the Accessure README and Korean press name Hancom, but the project does not say which legal entity maintains the core.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            'App': '[Xberg](/power-local-llm/xberg-review)',
            'Platforms': 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Rust engine that also reads Office files, audio and URLs; OpenDataLoader PDF reads PDFs only',
          },
          {
            'App': '[CocoIndex](/power-local-llm/cocoindex-review)',
            'Platforms': 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Pipeline framework that keeps an index current; it needs a parser such as this one and does not replace it',
          },
          {
            'App': '[Unstructured](/power-local-llm/unstructured-review)',
            'Platforms': 'Mac, Windows, Linux',
            'Price / license': 'Free library / Apache 2.0; paid cloud API optional',
            'Key difference': 'Python ETL library that reads PDF, DOCX, PPTX, HTML, emails and images into JSON elements; OpenDataLoader PDF reads PDFs only',
          },
          {
            'App': '[Nutrient](/power-local-llm/nutrient-review)',
            'Platforms': 'iOS, Android, Mac, Windows, Linux, Web',
            'Price / license': 'Paid / commercial',
            'Key difference': 'Commercial, closed-source PDF SDK for editing, signing, OCR and data extraction; OpenDataLoader PDF is Apache 2.0',
          },
          {
            'App': '[Docling](/power-local-llm/docling-review)',
            'Platforms': 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Python toolkit that also reads DOCX and PPTX; its docling-serve can be the hybrid backend here',
          },
        ],
        note: 'Docling and Nutrient appear in the project\'s own benchmark table, which is the only comparison this review relies on. Confirm each tool\'s current price, license and platforms on its own listing before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can I use it without writing Python?',
            a: 'Yes. The pip package installs a command-line tool, and Node.js and Java SDKs exist, but all routes need Java 11 or newer on the machine.',
          },
          {
            q: 'Why is every call slow when I loop over files?',
            a: 'The README says each `convert()` call starts a JVM process, so it recommends passing many files or a folder in one call.',
          },
          {
            q: 'Does it work on scanned PDFs?',
            a: 'Only through hybrid mode, which runs OCR; the default mode does not.',
          },
          {
            q: 'Is Hancom Data Loader the same product?',
            a: 'The README presents it as a separate enterprise product, still labelled "Coming Soon", planned to read DOCX, XLSX, PPTX, HWP and images with a target of the second or third quarter of 2026. Hancom\'s SDK site has a "Data Loader API" page that converts HWP and PDF files into structured data; PromptQuorum has not checked whether it is the same product, or its availability or price.',
          },
          {
            q: 'How do I add it to a LangChain pipeline?',
            a: 'Install `langchain-opendataloader-pdf` and use its `OpenDataLoaderPDFLoader`, as described in the README. Packages for LlamaIndex (`opendataloader-pdf-llamaindex`) and Haystack (`opendataloader-pdf-haystack`) also exist; PromptQuorum has not run any of them.',
          },
          {
            q: 'What happened to the PDF auto-tagging feature?',
            a: 'Version 2.6.0 moved the tagged-PDF output to OpenDataLoader Accessure, a separate Apache 2.0 project; its site says tagging and validation do not guarantee conformance with PDF/UA, WCAG, EN 301 549 or any accessibility law.',
          },
          {
            q: 'How do I read scanned Korean, Japanese or Chinese PDFs?',
            a: 'Per the README, digital PDFs work out of the box, while scanned ones need hybrid mode with `--force-ocr` and `--ocr-lang`, for example `"ko,en"`; EasyOCR codes include `ko`, `ja`, `ch_sim` and `ch_tra`, and the README advises comparing engines on your own pages. PromptQuorum has not tested recognition quality.',
          },
          {
            q: 'Where is the OpenDataLoader PDF GitHub repository?',
            a: 'The core parser, SDKs and command-line tool live in [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf); auto-tagging lives in the separate [Accessure repository](https://github.com/opendataloader-project/opendataloader-pdf-accessure), and the Python package is published on PyPI as opendataloader-pdf.',
          },
          {
            q: 'Which open-source PDF parser returns text with bounding boxes?',
            a: 'The JSON output of OpenDataLoader PDF gives every element a bounding box, per its README, and the output of [Docling](/power-local-llm/docling-review) also carries element positions, per its documentation; both are open source. PromptQuorum has not measured the accuracy of the boxes, so this lists options and does not rank them.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenDataLoader PDF is an actively released, Apache 2.0 way to get structured Markdown and JSON with positions out of PDFs, and its default mode is documented as fully local. Against that, it needs Java before pip, reads only PDFs, ranks first in a benchmark the project wrote itself and only in hybrid mode, leaves telemetry and its maintainer unstated, and has not been tested by PromptQuorum. It suits developers who feed PDFs into RAG and accept a terminal setup; for files beyond PDF, compare [Xberg](/power-local-llm/xberg-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[OpenDataLoader website](https://opendataloader.org) — product overview, benchmarks and enterprise tier, read 22 December 2026.',
          '[OpenDataLoader PDF on GitHub](https://github.com/opendataloader-project/opendataloader-pdf) — README, license, release 2.7.0 and repository activity, read 22 December 2026.',
          '[opendataloader-pdf on PyPI](https://pypi.org/project/opendataloader-pdf/) — package version 2.7.0 and Python requirement, read 22 December 2026.',
          '[Python quick start](https://opendataloader.org/docs/quick-start-python) — install steps and the Python version it states, read 22 December 2026.',
          '[Benchmark methodology](https://opendataloader.org/docs/benchmark) — how the project\'s own scores are produced, read 22 December 2026.',
          '[Hybrid-mode documentation](https://opendataloader.org/docs/hybrid-mode) — backends, data flow and offline advice, read 22 December 2026.',
          '[OpenDataLoader Accessure on GitHub](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — README of the separate tagged-PDF project, read 22 December 2026.',
          '[OpenDataLoaderConverter in the Haystack documentation](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — package name and local processing, read 22 December 2026.',
          '[Byline Network](https://byline.network/2026/03/12-553/) and [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — Korean press reports of 12 March 2026 on Hancom\'s release of version 2.0, read 22 December 2026.',
          '[Nutrient: the opendataloader-bench benchmark](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — corpus, scoring and a competing vendor\'s own run, read 22 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Xberg Review](/power-local-llm/xberg-review) — a document-intelligence engine for many file types.',
          '[CocoIndex Review](/power-local-llm/cocoindex-review) — a framework that keeps RAG indexes current.',
          '[Docling Review](/power-local-llm/docling-review) — an open-source document parser that appears here as a hybrid-mode backend.',
          '[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared) — Docling, Marker, MinerU and OpenDataLoader PDF side by side.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenDataLoader PDF Review: Open-Source PDF Parser for RAG',
      description: 'OpenDataLoader PDF review: an Apache 2.0 PDF parser for RAG pipelines with JSON, Markdown and bounding boxes. Install requirements, local and hybrid data flow, vendor benchmarks and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'en',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers evaluating an open-source PDF parser for RAG and LLM pipelines',
      },
      about: [
        { '@type': 'Thing', name: 'OpenDataLoader PDF' },
        { '@type': 'Thing', name: 'PDF parsing' },
        { '@type': 'Thing', name: 'Retrieval-augmented generation' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/opendataloader-pdf-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'OpenDataLoader PDF Review', item: 'https://www.promptquorum.com/power-local-llm/opendataloader-pdf-review' },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-de.webp',
    title: 'OpenDataLoader-PDF-Rezension: quelloffener PDF-Parser für RAG',
    seoTitle: 'OpenDataLoader-PDF-Rezension: Quelloffener PDF-Parser',
    intro: 'OpenDataLoader PDF ist ein Open-Source-Parser, der PDF-Dateien in strukturierte Daten für RAG- und LLM-Pipelines umwandelt. Es ist eine Bibliothek und ein Kommandozeilenwerkzeug, keine Desktop-App und kein gehosteter Dienst. Diese Rezension stützt sich auf [opendataloader.org](https://opendataloader.org), das [GitHub-Repository](https://github.com/opendataloader-project/opendataloader-pdf) und PyPI, gelesen am 22. Dezember 2026; PromptQuorum hat das Tool weder installiert noch ausgeführt.',
    metaDescription: 'OpenDataLoader-PDF-Rezension: PDF-Parser (Apache 2.0) für RAG. Braucht Java 11+; Standardmodus laut README lokal. Benchmarks vom Hersteller.',
    twitterDescription: 'OpenDataLoader-PDF-Rezension: ein quelloffener PDF-Parser für RAG. Was lokal läuft, was der Hybridmodus ändert, was Java braucht und was die Quellen offenlassen.',
    audience: 'Entwickler, die RAG- oder LLM-Pipelines über PDFs bauen und wissen möchten, was OpenDataLoader PDF ausgibt, was es zum Laufen braucht, wie lokal es tatsächlich ist und welche Aussagen vom Hersteller selbst stammen.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenDataLoader PDF Rezension',
    targetKeywords: [
      'opendataloader pdf rezension',
      'opendataloader pdf installieren',
      'opendataloader pdf hybridmodus',
      'pdf parser für rag',
      'pdf in markdown umwandeln für llm',
      'opendataloader vs docling',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF (Version 2.7.0) ist ein quelloffener Parser unter Apache 2.0, der PDFs für RAG-Pipelines in JSON mit Bounding-Boxen, Markdown und HTML umwandelt.** Es setzt Java 11 oder neuer und ein Terminal voraus und ist daher ein Entwicklerwerkzeug, keine App.',
    quickAnswerTop: {
      de: {
        question: 'Sendet OpenDataLoader PDF meine PDFs an einen Cloud-Dienst?',
        answer: 'Im Standardmodus nicht: Laut README verarbeitet es Dateien „100 % lokal“, ohne API-Aufrufe und ohne Datenübertragung. Das sind Herstellerangaben; PromptQuorum hat weder Netzwerkverkehr noch Code geprüft, und Telemetrie ist nicht dokumentiert. Der Hybridmodus, der OCR und eine bessere Tabellenverarbeitung ergänzt, nutzt ein separates Backend, das Sie auf eine entfernte Adresse richten können; dann gehen Ihre Seiten dorthin, wohin Sie es richten.',
        bullets: [
          'Eingabe: nur PDF-Dateien; Word-, Excel- und PowerPoint-Dateien werden nicht verarbeitet.',
          'Ausgabe: Markdown, JSON mit Bounding-Boxen und Überschriftenebenen, HTML oder eine annotierte PDF.',
          'Repository: ' + st.de('opendataloader-pdf') + ' GitHub-Sterne.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Was ist OpenDataLoader PDF?',
        anchor: 'what-is-opendataloader-pdf',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Lokaler und hybrider Datenfluss',
        anchor: 'privacy',
      },
      {
        label: 'Von den Quellen bestätigte Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Benchmarks: Angaben des Herstellers',
        anchor: 'benchmarks',
      },
      {
        label: 'Lizenz und Preis',
        anchor: 'pricing',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht überprüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterführende Artikel',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenDataLoader PDF liest eine PDF und gibt Text, Tabellen, Überschriften und Elementpositionen als strukturierte Daten zurück, die eine RAG-Pipeline oder ein Sprachmodell weiterverarbeiten kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie starten es aus Python, Node.js, Java oder von der Kommandozeile auf einer PDF und erhalten eine Markdown- oder JSON-Datei, die Überschriften, Tabellen und Lesereihenfolge erhält, statt nur einen flachen Textblock zu liefern.',
          },
        ],
        items: [
          'Wartung: Die neueste Version 2.7.0 erschien am 17. Dezember 2026, am selben Tag wie das letzte Update des Repositorys (gelesen am 22. Dezember 2026); eine Warnung vor einem verwaisten Projekt gilt daher nicht.',
          'Umfang: eine Parsing-Bibliothek für Entwickler, beschränkt auf PDF-Eingaben; die automatische Barrierefreiheits-Auszeichnung älterer Versionen liegt jetzt in einem eigenen Projekt namens Accessure.',
          'Kosten: Die Open-Source-Werkzeuge sind unter Apache 2.0 kostenlos; es gibt eine Enterprise-Stufe mit individueller Preisgestaltung und ohne veröffentlichte Preisliste.',
          'Benchmarks: Das Ranking „#1“ stammt vom Projekt selbst und gilt nur für den Hybridmodus.',
          'Nicht überprüft: Telemetrie, Docker-Paketierung und die Liste der Betriebssysteme nennt das Projekt nicht.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die Projekt-Website, das GitHub-Repository, PyPI und die Dokumentation des Projekts, gelesen am 22. Dezember 2026. PromptQuorum hat OpenDataLoader PDF nicht getestet; Geschwindigkeit, Genauigkeit und Speicherbedarf werden hier daher nicht bewertet.',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'Was ist OpenDataLoader PDF?',
        content: [
          '**OpenDataLoader PDF wandelt PDFs in KI-taugliche Daten um: Markdown zum Aufteilen in Chunks, JSON mit Bounding-Boxen für Quellenangaben, HTML oder eine annotierte PDF.** Es liest Überschriften, Tabellen, Listen und Lesereihenfolge, und das JSON enthält Überschriftenebenen, Schriftarten und die Position jedes Elements. Es wird als Bibliothek mit Python-, Node.js- und Java-SDKs sowie als Kommandozeilenwerkzeug ausgeliefert.',
          'Hersteller ist die GitHub-Organisation opendataloader-project, und die Fußzeile der Website lautet „© 2026 OpenDataLoader“. Laut Startseite wurde die Barrierefreiheitsfunktion gemeinsam mit Hancom und mit Dual Lab entwickelt, das die Startseite als Entwickler von veraPDF bezeichnet; dass Hancom den Parser herstellt, steht dort nicht. Die Quellen nennen nicht, welche juristische Person das Projekt betreibt. Ein separates Enterprise-Produkt, Hancom Data Loader, ist laut README als „Coming Soon“ aufgeführt und nicht Teil des quelloffenen Kerns.',
          'Seit Version 2.6.0 gehört die automatische Auszeichnung für Barrierefreiheit nicht mehr zu diesem Paket: Laut Release-Notes wurde die Ausgabe getaggter PDFs in ein eigenes Projekt verschoben, [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure), das unter Apache 2.0 steht und dessen README als Entwickler Hancom zusammen mit Dual Lab nennt. Das README des Kerns nennt kein Unternehmen; koreanische Presseberichte vom 12. März 2026 ([Byline Network](https://byline.network/2026/03/12-553/), [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)) beschreiben Hancom als das Unternehmen, das OpenDataLoader PDF 2.0 veröffentlicht hat; diese Rezension behandelt das als Pressebericht, nicht als Aussage des Projekts.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**OpenDataLoader PDF wird über einen Paketmanager installiert, sobald eine Java-Laufzeit vorhanden ist.** Es gibt keinen Desktop-Installer und keinen Store-Eintrag.',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Python (pip)',
            Bezug: '`pip install -U opendataloader-pdf` ([PyPI](https://pypi.org/project/opendataloader-pdf/))',
          },
          {
            Option: 'Node.js',
            Bezug: '`@opendataloader/pdf` auf npm, laut [Node.js-Schnellstart](https://opendataloader.org/docs/quick-start-nodejs)',
          },
          {
            Option: 'Java (Maven)',
            Bezug: '`org.opendataloader:opendataloader-pdf-core` ([Schnellstart](https://opendataloader.org/docs/quick-start-java))',
          },
          {
            Option: 'Hybridmodus',
            Bezug: '`pip install "opendataloader-pdf[hybrid]"`',
          },
          {
            Option: 'CLI-Archiv',
            Bezug: '`opendataloader-pdf-cli-2.7.0.zip` auf [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)',
          },
          {
            Option: 'Website',
            Bezug: '[opendataloader.org](https://opendataloader.org)',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: '[Datenschutzerklärung](https://accounts.hancom.com/policy/privacy/current/en), in der Fußzeile verlinkt',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)',
          },
        ],
        note: 'Gelesene Version: 2.7.0, veröffentlicht am 17. Dezember 2026, zugleich das Datum des letzten Upstream-Updates (Quelle: [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)). Ein Terminal und eine Entwicklungsumgebung sind nötig: Java 11 oder neuer muss im PATH liegen (Prüfung mit `java -version`), und für den pip-Weg wird Python 3.11 oder neuer benötigt, wie README, PyPI und die Python-Schnellstartseite übereinstimmend angeben. Das Projekt veröffentlicht keine Liste unterstützter Betriebssysteme; PyPI stuft das Paket als betriebssystemunabhängig ein. Laut README kann der erste Modell-Download im Hybridmodus Minuten dauern, und die Seite der Datenschutzerklärung braucht JavaScript zur Anzeige.',
      },
      privacy: {
        id: 'privacy',
        title: 'Lokaler und hybrider Datenfluss',
        content: [
          '**Im Standardmodus läuft der Parser auf Ihrem Rechner: Laut README „100% locally“ und „No API calls, no data transmission“, und die [Produktseite](https://opendataloader.org/dataloader) nennt „No API keys, no cloud“.** Eine GPU ist nicht nötig, und eine RAM-Angabe wird nicht veröffentlicht.',
          'Der Hybridmodus ergänzt OCR, Formel- und Diagrammverarbeitung sowie eine genauere Tabellenerkennung, indem er schwierige Seiten an ein KI-Backend sendet. Der Python-Helfer HybridServer lauscht laut README auf 127.0.0.1, die Dokumentation nennt für den eigenständigen Server dagegen 0.0.0.0 als Standard-Bindeadresse; setzen Sie `--host` daher selbst. Bildbeschreibungen nutzen ein lokales SmolVLM-256M-Modell, und die Option `--hybrid-url` akzeptiert jede Adresse. Richten Sie sie auf einen entfernten Server, werden Ihre Seiten dorthin gesendet, und die Aussage „no cloud“ beschreibt Ihre Einrichtung nicht mehr.',
          'Laut der [Dokumentation zum Hybridmodus](https://opendataloader.org/docs/hybrid-mode) wird ohne die Option `--hybrid` jede Seite von der lokalen Java-Engine verarbeitet, und nichts verlässt den Rechner. Als einziges Backend ist `docling-fast` als verfügbar gelistet, das einen lokalen docling-serve nutzt; Backends von Hancom, Azure und Google stehen als geplant. Für abgeschottete Umgebungen rät die Seite, die Abhängigkeiten vorab bei bestehender Internetverbindung zu installieren.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Code untersucht.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Alle folgenden Punkte stammen von der Website, dem README oder PyPI; keiner wurde hier getestet.**',
        ],
        items: [
          '**Layoutanalyse.** Der Algorithmus XY-Cut++ ermittelt die Lesereihenfolge; Tabellen werden einschließlich verbundener Zellen extrahiert.',
          '**Quellenangaben.** Jedes Element im JSON trägt eine Bounding-Box, sodass eine Antwort auf eine Stelle auf der Seite zurückverweisen kann.',
          '**OCR.** Nur im Hybridmodus verfügbar; Standard-Engine ist EasyOCR, Alternativen sind RapidOCR, Tesseract, Apple Vision (nur macOS), NVIDIA Nemotron (Linux x86_64 mit CUDA) und eine automatische Auswahl. Das Projekt nennt über 80 Sprachen, ohne Aufschlüsselung nach Engine.',
          '**OCR-Sprachcodes.** Im Hybridmodus wird die OCR-Sprache mit `--ocr-lang` gesetzt; das README nennt EasyOCR-Codes wie `ko`, `ja`, `ch_sim`, `ch_tra`, `de`, `fr` und `ar`, andere Codes für RapidOCR und Tesseract und rät, die Engines an eigenen repräsentativen Seiten zu vergleichen.',
          '**KI-Sicherheitsfilter.** Die KI-Sicherheitsseite des Projekts beschreibt Filter, die versteckte oder außerhalb der Seite liegende Inhalte entfernen, bevor Text ein Modell erreicht, und nennt einige davon standardmäßig aktiv. Laut [CLI-Referenz](https://opendataloader.org/docs/reference/cli-options) schaltet `--content-safety-off` sie ab, `--filter-hidden-text` ist standardmäßig aus, und `--sanitize` (ersetzt E-Mail-Adressen, Telefonnummern, IPs, Kreditkartennummern und URLs durch Platzhalter) ist optional.',
          '**LangChain.** Das Paket `langchain-opendataloader-pdf` stellt einen `OpenDataLoaderPDFLoader` bereit, und es gibt einen veröffentlichten [RAG-Integrationsleitfaden](https://opendataloader.org/docs/rag-integration).',
          '**Weitere Integrationen.** Die [Haystack-Dokumentation](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) führt einen `OpenDataLoaderConverter` im Paket `opendataloader-pdf-haystack`, und die GitHub-Organisation des Projekts hostet `opendataloader-pdf-llamaindex`; beide benötigen Java 11 oder neuer.',
          '**Vorhandene PDF-Tags.** Der Kern kann die Tags bereits getaggter PDFs lesen (`--use-struct-tree`); das Ergebnis hängt von der Qualität dieser Tags ab. Das Erzeugen von Tags und der PDF/UA-Export gehören zum separaten Projekt Accessure, dessen Website sagt, dass Tagging und Validierung keine Konformität mit PDF/UA, WCAG oder EN 301 549 garantieren.',
        ],
        note: 'Das Repository enthält außerdem einen MCP-Server-Ordner (`python/opendataloader-pdf-mcp`), dessen README `pip install opendataloader-pdf-mcp` nennt; auf PyPI gab es am 22. Dezember 2026 jedoch kein Paket dieses Namens, daher bestätigt diese Rezension keinen Installationsweg.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks: Angaben des Herstellers',
        content: [
          '**Die Aussage „#1 in benchmarks“ auf der Startseite und im README stammt aus dem projekteigenen opendataloader-bench und gilt nur für den Hybridmodus.** Das Verfahren ist auf der [Benchmark-Seite](https://opendataloader.org/docs/benchmark) beschrieben; PromptQuorum hat keine der Zahlen nachgemessen.',
        ],
        items: [
          'Gesamtwert: 0,907 im Hybridmodus gegenüber 0,831 ohne ihn.',
          'Tabellengenauigkeit (TEDS): 0,928 im Hybridmodus gegenüber 0,489 ohne ihn.',
          'Überschrifterkennung: Docling 0,824, Hybrid 0,821, ohne Hybrid 0,739; die Aussage gilt also nicht in jeder Kategorie.',
          'Geschwindigkeit pro Seite: Nutrient 0,008 Sekunden, OpenDataLoader lokal 0,015, Hybrid 0,463; die FAQ im README nennt außerdem „60+ pages per second“.',
          'Korpus und Wertung: Laut README nutzt der Benchmark 200 reale PDFs, und die Geschwindigkeit wurde auf einem Apple M4 gemessen; laut der [Beschreibung von Nutrient](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/), einem Anbieter eines Konkurrenzprodukts, wird die Tabellengenauigkeit (TEDS) nur an 42 der 200 Dokumente bewertet und die Überschriftenstruktur an 107.',
          'Durchlauf durch Dritte: Nutrient, das ein Konkurrenzprodukt verkauft, hat einen eigenen Lauf des Benchmarks auf einem Apple M3 Ultra mit anderen Versionen veröffentlicht und abweichende Werte gemeldet; PromptQuorum hat keinen der beiden Wertesätze nachgemessen.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Lizenz und Preis',
        content: [
          '**Der Code steht unter Apache 2.0, laut [LICENSE-Datei](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE) des Repositorys; Versionen vor 2.0 standen unter MPL 2.0.** Die Startseite führt die Open-Source-Werkzeuge als kostenlos.',
          'Die Startseite nennt eine Enterprise-Stufe mit „Custom pricing“ auf Basis der Hancom Semantix Engine (OCR, Layout, Tabellen, Diagramme, Formeln und Bildbeschreibungen) und sagt, der Preis hänge von Dokumentenmenge und Bereitstellung ab. Accessure hat eine eigene Enterprise-Stufe mit PDF/UA-Export, Validierung und einem Werkzeug zur Nachbearbeitung; Anfragen laufen über die [Kontaktseite](https://opendataloader.org/contact).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**RAG-Entwickler**, die aus bereits vorhandenen PDFs strukturiertes Markdown oder JSON mit Positionen benötigen.',
          '**Teams mit Java-Laufzeit**, die es akzeptieren, vor einem Python-Paket ein JDK zu installieren.',
          '**Barrierefreiheits-Teams**, die vorhandene PDF-Tags mit dem Kern lesen oder das separate Projekt Accessure für Tagging und veraPDF-basierte Prüfungen bewerten möchten.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Genauigkeit und Geschwindigkeit.** Alle Zahlen stammen vom Projekt; PromptQuorum hat keine davon gemessen.',
          '**Telemetrie.** Es wurde keine Aussage gefunden, daher wird in keine Richtung etwas angenommen.',
          '**Docker.** Die [Produktseite](https://opendataloader.org/dataloader) zeigt einen Container-Weg, das README dagegen nicht, und es wurde kein Image gefunden.',
          '**Betriebssysteme.** Eine Support-Liste wird nicht veröffentlicht; die meisten CI-Workflows im Repository laufen auf Ubuntu, ein Smoke-Test-Workflow läuft zusätzlich auf Windows und macOS.',
          '**Andere Dateitypen.** Word-, Excel-, PowerPoint- und Bildeingaben verarbeitet der Kern nicht; das README bezeichnet Hancom Data Loader weiterhin als „Coming Soon“.',
          '**Maintainer.** Das README des Kerns nennt kein Unternehmen; das README von Accessure und koreanische Presseberichte nennen Hancom, doch das Projekt sagt nicht, welche juristische Person den Kern pflegt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[Xberg](/de/power-local-llm/xberg-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Rust-Engine, die auch Office-Dateien, Audio und URLs liest; OpenDataLoader PDF liest nur PDFs',
          },
          {
            App: '[CocoIndex](/de/power-local-llm/cocoindex-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            Hauptunterschied: 'Pipeline-Framework, das einen Index aktuell hält; es braucht einen Parser wie diesen und ersetzt ihn nicht',
          },
          {
            App: '[Unstructured](/de/power-local-llm/unstructured-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlose Bibliothek / Apache 2.0; optionale kostenpflichtige Cloud-API',
            Hauptunterschied: 'Python-ETL-Bibliothek, die PDF, DOCX, PPTX, HTML, E-Mails und Bilder in JSON-Elemente zerlegt; OpenDataLoader PDF liest nur PDFs',
          },
          {
            App: '[Nutrient](/de/power-local-llm/nutrient-review)',
            Plattformen: 'iOS, Android, Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Kostenpflichtig / kommerziell',
            Hauptunterschied: 'Kommerzielles, quelltextgeschlossenes PDF-SDK für Bearbeitung, Signierung, OCR und Datenextraktion; OpenDataLoader PDF steht unter Apache 2.0',
          },
          {
            App: '[Docling](/de/power-local-llm/docling-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Python-Toolkit, das auch DOCX und PPTX liest; sein docling-serve kann hier als Hybrid-Backend dienen',
          },
        ],
        note: 'Docling und Nutrient erscheinen in der projekteigenen Benchmark-Tabelle, dem einzigen Vergleich, auf den sich diese Rezension stützt. Prüfen Sie vor der Wahl aktuellen Preis, Lizenz und Plattformen jedes Tools in seinem eigenen Eintrag.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Kann ich es nutzen, ohne Python zu schreiben?',
            a: 'Ja. Das pip-Paket installiert ein Kommandozeilenwerkzeug, und es gibt Node.js- und Java-SDKs; alle Wege setzen jedoch Java 11 oder neuer auf dem Rechner voraus.',
          },
          {
            q: 'Warum ist jeder Aufruf langsam, wenn ich Dateien in einer Schleife verarbeite?',
            a: 'Laut README startet jeder `convert()`-Aufruf einen JVM-Prozess; es empfiehlt daher, viele Dateien oder einen Ordner in einem einzigen Aufruf zu übergeben.',
          },
          {
            q: 'Funktioniert es mit gescannten PDFs?',
            a: 'Nur über den Hybridmodus, der OCR ausführt; der Standardmodus tut das nicht.',
          },
          {
            q: 'Ist Hancom Data Loader dasselbe Produkt?',
            a: 'Das README stellt es als eigenes Enterprise-Produkt dar, das weiterhin als „Coming Soon“ geführt wird und DOCX, XLSX, PPTX, HWP und Bilder lesen soll; als Ziel nannte es das zweite oder dritte Quartal 2026. Auf der SDK-Seite von Hancom gibt es eine Seite „Data Loader API“, die HWP- und PDF-Dateien in strukturierte Daten umwandelt; PromptQuorum hat nicht geprüft, ob es dasselbe Produkt ist, und auch nicht dessen Verfügbarkeit oder Preis.',
          },
          {
            q: 'Wie binde ich es in eine LangChain-Pipeline ein?',
            a: 'Installieren Sie `langchain-opendataloader-pdf` und nutzen Sie den `OpenDataLoaderPDFLoader`, wie im README beschrieben. Pakete für LlamaIndex (`opendataloader-pdf-llamaindex`) und Haystack (`opendataloader-pdf-haystack`) gibt es ebenfalls; PromptQuorum hat keines davon ausgeführt.',
          },
          {
            q: 'Was ist aus der automatischen PDF-Auszeichnung geworden?',
            a: 'Version 2.6.0 hat die Ausgabe getaggter PDFs in OpenDataLoader Accessure verschoben, ein separates Apache-2.0-Projekt; laut dessen Website garantieren Tagging und Validierung keine Konformität mit PDF/UA, WCAG, EN 301 549 oder einem Barrierefreiheitsgesetz.',
          },
          {
            q: 'Wie lese ich gescannte koreanische, japanische oder chinesische PDFs?',
            a: 'Laut README funktionieren digitale PDFs ohne Zusatz, gescannte brauchen den Hybridmodus mit `--force-ocr` und `--ocr-lang`, zum Beispiel `"ko,en"`; EasyOCR-Codes sind unter anderem `ko`, `ja`, `ch_sim` und `ch_tra`, und das README rät, die Engines an eigenen Seiten zu vergleichen. PromptQuorum hat die Erkennungsqualität nicht getestet.',
          },
          {
            q: 'Wo liegt das GitHub-Repository von OpenDataLoader PDF?',
            a: 'Der Kernparser mit SDKs und CLI liegt in [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf); die automatische Auszeichnung für Barrierefreiheit steckt im separaten [Accessure-Repository](https://github.com/opendataloader-project/opendataloader-pdf-accessure), und das Python-Paket erscheint auf PyPI als opendataloader-pdf.',
          },
          {
            q: 'Welcher Open-Source-PDF-Parser liefert Text mit Bounding-Boxen?',
            a: 'Die JSON-Ausgabe von OpenDataLoader PDF gibt laut README jedem Element eine Bounding-Box, und auch die Ausgabe von [Docling](/de/power-local-llm/docling-review) trägt laut Dokumentation Elementpositionen; beide sind Open Source. PromptQuorum hat die Genauigkeit der Boxen nicht gemessen, daher ist das eine Auswahl und keine Rangliste.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'OpenDataLoader PDF ist ein aktiv veröffentlichter Weg unter Apache 2.0, aus PDFs strukturiertes Markdown und JSON mit Positionen zu gewinnen, und sein Standardmodus ist als vollständig lokal dokumentiert. Dagegen verlangt es Java vor pip, liest nur PDFs, liegt in einem vom Projekt selbst geschriebenen Benchmark nur im Hybridmodus auf Platz eins, lässt Telemetrie und Betreiber offen und wurde von PromptQuorum nicht getestet. Es passt zu Entwicklern, die PDFs in RAG einspeisen und ein Terminal-Setup akzeptieren; für Dateien jenseits von PDF lohnt der Vergleich mit [Xberg](/de/power-local-llm/xberg-review).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[OpenDataLoader-Website](https://opendataloader.org) — Produktüberblick, Benchmarks und Enterprise-Stufe, gelesen am 22. Dezember 2026.',
          '[OpenDataLoader PDF auf GitHub](https://github.com/opendataloader-project/opendataloader-pdf) — README, Lizenz, Version 2.7.0 und Repository-Aktivität, gelesen am 22. Dezember 2026.',
          '[opendataloader-pdf auf PyPI](https://pypi.org/project/opendataloader-pdf/) — Paketversion 2.7.0 und Python-Anforderung, gelesen am 22. Dezember 2026.',
          '[Python-Schnellstart](https://opendataloader.org/docs/quick-start-python) — Installationsschritte und die genannte Python-Version, gelesen am 22. Dezember 2026.',
          '[Benchmark-Methodik](https://opendataloader.org/docs/benchmark) — wie die projekteigenen Werte entstehen, gelesen am 22. Dezember 2026.',
          '[Dokumentation zum Hybridmodus](https://opendataloader.org/docs/hybrid-mode) — Backends, Datenfluss und Hinweise zum Offline-Betrieb, gelesen am 22. Dezember 2026.',
          '[OpenDataLoader Accessure auf GitHub](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — README des separaten Projekts für getaggte PDFs, gelesen am 22. Dezember 2026.',
          '[OpenDataLoaderConverter in der Haystack-Dokumentation](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — Paketname und lokale Verarbeitung, gelesen am 22. Dezember 2026.',
          '[Byline Network](https://byline.network/2026/03/12-553/) und [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — koreanische Presseberichte vom 12. März 2026 zur Veröffentlichung von Version 2.0 durch Hancom, gelesen am 22. Dezember 2026.',
          '[Nutrient: der Benchmark opendataloader-bench](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — Korpus, Wertung und eigener Lauf eines Anbieters von Konkurrenzprodukten, gelesen am 22. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Xberg-Rezension](/de/power-local-llm/xberg-review) — eine Dokumentenintelligenz-Engine für viele Dateitypen.',
          '[CocoIndex-Rezension](/de/power-local-llm/cocoindex-review) — ein Framework, das RAG-Indizes aktuell hält.',
          '[Docling im Test](/de/power-local-llm/docling-review) — ein Open-Source-Dokumentenparser, der hier als Hybrid-Backend auftaucht.',
          '[Lokale PDF-Parser im Vergleich](/de/power-local-llm/local-pdf-parsers-compared) — Docling, Marker, MinerU und OpenDataLoader PDF nebeneinander.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenDataLoader-PDF-Rezension: quelloffener PDF-Parser für RAG',
      description: 'OpenDataLoader-PDF-Rezension: ein PDF-Parser unter Apache 2.0 für RAG-Pipelines mit JSON, Markdown und Bounding-Boxen. Installationsvoraussetzungen, lokaler und hybrider Datenfluss, Herstellerbenchmarks und was die Quellen offenlassen.',
      url: 'https://www.promptquorum.com/de/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'de',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Entwickler, die einen quelloffenen PDF-Parser für RAG- und LLM-Pipelines bewerten',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'OpenDataLoader PDF',
        },
        {
          '@type': 'Thing',
          name: 'PDF-Parsing',
        },
        {
          '@type': 'Thing',
          name: 'Retrieval-Augmented Generation',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/de/power-local-llm/opendataloader-pdf-review',
      },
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
          item: 'https://www.promptquorum.com/de/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'OpenDataLoader-PDF-Rezension',
          item: 'https://www.promptquorum.com/de/power-local-llm/opendataloader-pdf-review',
        },
      ],
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-fr.webp',
    title: 'Avis sur OpenDataLoader PDF : parseur PDF open source pour RAG',
    seoTitle: 'Avis sur OpenDataLoader PDF : parseur PDF open source',
    intro: 'OpenDataLoader PDF est un parseur open source qui transforme des fichiers PDF en données structurées pour les pipelines RAG et LLM. C’est une bibliothèque et un outil en ligne de commande, pas une application de bureau ni un service hébergé. Cet avis s’appuie sur [opendataloader.org](https://opendataloader.org), le [dépôt GitHub](https://github.com/opendataloader-project/opendataloader-pdf) et PyPI, lus le 22 décembre 2026 ; PromptQuorum ne l’a ni installé ni exécuté.',
    metaDescription: 'Avis sur OpenDataLoader PDF : parseur Apache 2.0 pour RAG, sortie JSON. Java 11+ requis ; mode par défaut local selon le README. Benchmarks de l’éditeur.',
    twitterDescription: 'Avis sur OpenDataLoader PDF : un parseur PDF open source pour RAG. Ce qui tourne en local, ce que change le mode hybride, ce qui exige Java et ce que les sources laissent ouvert.',
    audience: 'Développeurs qui construisent des pipelines RAG ou LLM sur des PDF et veulent savoir ce que produit OpenDataLoader PDF, ce qu’il faut pour l’exécuter, à quel point il est réellement local et quelles affirmations viennent de l’éditeur lui-même.',
    readTime: '7 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'avis OpenDataLoader PDF',
    targetKeywords: [
      'avis opendataloader pdf',
      'installer opendataloader pdf',
      'opendataloader pdf mode hybride',
      'parseur pdf pour rag',
      'convertir pdf en markdown pour llm',
      'opendataloader vs docling',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF (version 2.7.0) est un parseur open source Apache 2.0 qui convertit des PDF en JSON avec zones englobantes, en Markdown et en HTML pour les pipelines RAG.** Il exige Java 11 ou plus récent et un terminal : c’est un outil de développeur, pas une application.',
    quickAnswerTop: {
      fr: {
        question: 'OpenDataLoader PDF envoie-t-il mes PDF vers un service cloud ?',
        answer: 'Pas dans son mode par défaut : le README indique qu’il traite les fichiers « 100 % en local », sans appel d’API ni transmission de données. Ce sont des déclarations de l’éditeur ; PromptQuorum n’a inspecté ni le trafic réseau ni le code, et la télémétrie n’est pas documentée. Le mode hybride, qui ajoute l’OCR et un meilleur traitement des tableaux, utilise un serveur distinct que vous pouvez pointer vers une adresse distante ; vos pages partent alors là où vous le dirigez.',
        bullets: [
          'Entrée : fichiers PDF uniquement ; les fichiers Word, Excel et PowerPoint ne sont pas traités.',
          'Sortie : Markdown, JSON avec zones englobantes et niveaux de titre, HTML ou PDF annoté.',
          'Dépôt : ' + st.fr('opendataloader-pdf') + ' étoiles GitHub.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Qu’est-ce qu’OpenDataLoader PDF ?',
        anchor: 'what-is-opendataloader-pdf',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données local et hybride',
        anchor: 'privacy',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Benchmarks : les affirmations de l’éditeur',
        anchor: 'benchmarks',
      },
      {
        label: 'Licence et prix',
        anchor: 'pricing',
      },
      {
        label: 'À qui s’adresse l’outil',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenDataLoader PDF lit un PDF et renvoie son texte, ses tableaux, ses titres et la position de ses éléments sous forme de données structurées qu’un pipeline RAG ou un modèle de langage peut exploiter.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’exécutez depuis Python, Node.js, Java ou la ligne de commande sur un PDF, et il écrit un fichier Markdown ou JSON qui conserve les titres, les tableaux et l’ordre de lecture au lieu d’un bloc de texte à plat.',
          },
        ],
        items: [
          'Maintenance : la dernière version, 2.7.0, a été publiée le 17 décembre 2026, le jour de la dernière mise à jour du dépôt (lu le 22 décembre 2026) ; aucun avertissement de projet abandonné ne s’applique.',
          'Périmètre : une bibliothèque d’analyse pour développeurs, limitée aux PDF en entrée ; le balisage automatique pour l’accessibilité des anciennes versions relève désormais d’un projet distinct, Accessure.',
          'Coût : les outils open source sont gratuits sous Apache 2.0 ; une offre entreprise existe, à tarification sur mesure et sans grille de prix publiée.',
          'Benchmarks : le classement « n° 1 » est celui du projet lui-même, et il ne vaut que pour le mode hybride.',
          'Non vérifié : la télémétrie, le packaging Docker et la liste des systèmes d’exploitation ne sont pas indiqués par le projet.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet avis s’appuie sur le site du projet, le dépôt GitHub, PyPI et la documentation du projet, lus le 22 décembre 2026. PromptQuorum n’a pas testé OpenDataLoader PDF : la vitesse, la précision et la consommation de mémoire ne sont donc pas évaluées ici.',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'Qu’est-ce qu’OpenDataLoader PDF ?',
        content: [
          '**OpenDataLoader PDF transforme des PDF en données prêtes pour l’IA : du Markdown pour le découpage en segments, du JSON avec zones englobantes pour citer les sources, du HTML ou un PDF annoté.** Il lit les titres, les tableaux, les listes et l’ordre de lecture, et le JSON conserve les niveaux de titre, les polices et la position de chaque élément. Il est livré sous forme de bibliothèque avec des SDK Python, Node.js et Java, et d’outil en ligne de commande.',
          'L’éditeur est l’organisation GitHub opendataloader-project, et le pied de page du site indique « © 2026 OpenDataLoader ». La page d’accueil précise que le travail sur l’accessibilité a été mené avec Hancom et avec Dual Lab, que la page décrit comme un développeur de veraPDF ; elle ne dit pas que Hancom édite le parseur. Les sources ne nomment pas l’entité juridique qui maintient le projet. Un produit entreprise distinct, Hancom Data Loader, est annoncé comme « Coming Soon » dans le README et ne fait pas partie du noyau open source.',
          'Depuis la version 2.6.0, le balisage automatique pour l’accessibilité ne fait plus partie de ce paquet : selon les notes de version, la sortie de PDF balisés a été déplacée vers un projet distinct, [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure), sous licence Apache 2.0, dont le README indique qu’il est développé par Hancom avec Dual Lab. Le README du noyau ne nomme aucune entreprise ; des articles de presse coréens du 12 mars 2026 ([Byline Network](https://byline.network/2026/03/12-553/), [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)) présentent Hancom comme l’entreprise qui a publié OpenDataLoader PDF 2.0, ce que cet avis traite comme un compte rendu de presse et non comme une déclaration du projet.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**OpenDataLoader PDF s’installe depuis un gestionnaire de paquets, une fois un environnement d’exécution Java en place.** Il n’existe ni installateur de bureau ni fiche dans une boutique d’applications.',
        ],
        columns: [
          'Option',
          "Comment l’obtenir",
        ],
        rows: [
          {
            Option: 'Python (pip)',
            "Comment l’obtenir": '`pip install -U opendataloader-pdf` ([PyPI](https://pypi.org/project/opendataloader-pdf/))',
          },
          {
            Option: 'Node.js',
            "Comment l’obtenir": '`@opendataloader/pdf` sur npm ([démarrage](https://opendataloader.org/docs/quick-start-nodejs))',
          },
          {
            Option: 'Java (Maven)',
            "Comment l’obtenir": '`org.opendataloader:opendataloader-pdf-core` ([démarrage](https://opendataloader.org/docs/quick-start-java))',
          },
          {
            Option: 'Mode hybride',
            "Comment l’obtenir": '`pip install "opendataloader-pdf[hybrid]"`',
          },
          {
            Option: 'Archive CLI',
            "Comment l’obtenir": '`opendataloader-pdf-cli-2.7.0.zip` sur [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)',
          },
          {
            Option: 'Site web',
            "Comment l’obtenir": '[opendataloader.org](https://opendataloader.org)',
          },
          {
            Option: 'Politique de confidentialité',
            "Comment l’obtenir": '[Politique de confidentialité](https://accounts.hancom.com/policy/privacy/current/en), liée depuis le pied de page',
          },
          {
            Option: 'Code source',
            "Comment l’obtenir": '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)',
          },
        ],
        note: 'Version lue : 2.7.0, publiée le 17 décembre 2026, qui est aussi la date de la dernière mise à jour en amont (source : [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)). Il faut un terminal et un environnement de développement : Java 11 ou plus récent doit figurer dans le PATH (à vérifier avec `java -version`) et Python 3.11 ou plus récent est requis pour la voie pip, ce que le README, PyPI et le guide de démarrage Python indiquent tous. Le projet ne publie pas de liste de systèmes d’exploitation ; PyPI signale le paquet comme indépendant du système. Selon le README, le premier téléchargement de modèle en mode hybride peut prendre plusieurs minutes, et la page de la politique de confidentialité exige JavaScript pour s’afficher.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données local et hybride',
        content: [
          '**Dans son mode par défaut, le parseur s’exécute sur votre machine : le README indique « 100% locally » et « No API calls, no data transmission », et la [page produit](https://opendataloader.org/dataloader) « No API keys, no cloud ».** Aucun GPU n’est requis, et aucune valeur de RAM n’est publiée.',
          'Le mode hybride ajoute l’OCR, le traitement des formules et des graphiques et une meilleure précision sur les tableaux, en envoyant les pages difficiles à un serveur d’IA. L’assistant Python HybridServer écoute sur 127.0.0.1 d’après le README, alors que la documentation indique 0.0.0.0 comme adresse d’écoute par défaut du serveur autonome : réglez donc `--host` vous-même. Les descriptions d’images utilisent un modèle SmolVLM-256M local, et l’option `--hybrid-url` accepte n’importe quelle adresse. Si vous la dirigez vers un serveur distant, vos pages lui sont envoyées et l’affirmation « no cloud » ne décrit plus votre configuration.',
          'D’après la [documentation du mode hybride](https://opendataloader.org/docs/hybrid-mode), sans l’option `--hybrid`, chaque page est traitée par le moteur Java local et rien ne quitte la machine. Le seul backend indiqué comme disponible est `docling-fast`, qui utilise un docling-serve local ; les backends de Hancom, d’Azure et de Google sont indiqués comme prévus. Pour un environnement isolé du réseau, la page conseille d’installer les dépendances à l’avance, tant que la connexion est disponible.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations de l’éditeur, pas des résultats d’audit. PromptQuorum n’a inspecté ni le trafic réseau ni le code.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Tous les éléments ci-dessous proviennent du site, du README ou de PyPI ; aucun n’a été testé ici.**',
        ],
        items: [
          '**Analyse de mise en page.** L’algorithme XY-Cut++ reconstitue l’ordre de lecture ; les tableaux sont extraits, cellules fusionnées comprises.',
          '**Citations.** Chaque élément du JSON porte une zone englobante, de sorte qu’une réponse peut renvoyer à un emplacement précis de la page.',
          '**OCR.** Disponible uniquement en mode hybride ; le moteur par défaut est EasyOCR, avec RapidOCR, Tesseract, Apple Vision (macOS uniquement), NVIDIA Nemotron (Linux x86_64 avec CUDA) et un choix automatique comme alternatives. Le projet annonce plus de 80 langues, sans détail par moteur.',
          '**Codes de langue pour l’OCR.** En mode hybride, la langue d’OCR se règle avec `--ocr-lang` ; le README cite des codes EasyOCR comme `ko`, `ja`, `ch_sim`, `ch_tra`, `de`, `fr` et `ar`, d’autres codes pour RapidOCR et Tesseract, et conseille de comparer les moteurs sur vos propres pages représentatives.',
          '**Filtrage de sécurité IA.** La page de sécurité IA du projet décrit des filtres qui retirent le contenu caché ou hors page avant que le texte n’atteigne un modèle, et indique que certains sont actifs par défaut. D’après la [référence de la CLI](https://opendataloader.org/docs/reference/cli-options), `--content-safety-off` les désactive, `--filter-hidden-text` est désactivé par défaut et `--sanitize` (qui remplace e-mails, numéros de téléphone, IP, cartes bancaires et URL par des marqueurs) est facultatif.',
          '**LangChain.** Le paquet `langchain-opendataloader-pdf` fournit un `OpenDataLoaderPDFLoader`, et un [guide d’intégration RAG](https://opendataloader.org/docs/rag-integration) est publié.',
          '**Autres intégrations.** La [documentation de Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) cite un `OpenDataLoaderConverter` dans le paquet `opendataloader-pdf-haystack`, et l’organisation GitHub du projet héberge `opendataloader-pdf-llamaindex` ; les deux exigent Java 11 ou plus récent.',
          '**Balises déjà présentes.** Le noyau peut lire les balises de PDF déjà balisés (`--use-struct-tree`) ; le résultat dépend de leur qualité. La création de balises et l’export PDF/UA relèvent du projet distinct Accessure, dont le site précise que le balisage et la validation ne garantissent pas la conformité à PDF/UA, au WCAG ou à EN 301 549.',
        ],
        note: 'Le dépôt contient aussi un dossier de serveur MCP (`python/opendataloader-pdf-mcp`) dont le README indique `pip install opendataloader-pdf-mcp` ; PyPI ne proposait toutefois aucun paquet de ce nom le 22 décembre 2026, et cet avis ne confirme donc aucune voie d’installation.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks : les affirmations de l’éditeur',
        content: [
          '**L’affirmation « #1 in benchmarks » de la page d’accueil et du README provient de l’opendataloader-bench du projet lui-même, et elle ne vaut que pour le mode hybride.** La méthode est décrite sur la [page des benchmarks](https://opendataloader.org/docs/benchmark) ; PromptQuorum n’a reproduit aucun chiffre.',
        ],
        items: [
          'Score global : 0,907 en mode hybride contre 0,831 sans.',
          'Précision des tableaux (TEDS) : 0,928 en mode hybride contre 0,489 sans.',
          'Détection des titres : Docling 0,824, hybride 0,821, non hybride 0,739 ; l’affirmation ne vaut donc pas dans toutes les catégories.',
          'Vitesse par page : Nutrient 0,008 seconde, OpenDataLoader en local 0,015, hybride 0,463 ; la FAQ du README indique aussi « 60+ pages per second ».',
          'Corpus et notation : d’après le README, le benchmark porte sur 200 PDF réels et la vitesse a été mesurée sur un Apple M4 ; selon la [description de Nutrient](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/), éditeur d’un produit concurrent, la précision des tableaux (TEDS) n’est notée que sur 42 des 200 documents et la structure des titres sur 107.',
          'Exécution par un tiers : Nutrient, qui vend un produit concurrent, a publié sa propre exécution du benchmark sur un Apple M3 Ultra avec d’autres versions et indique des chiffres différents ; PromptQuorum n’a reproduit aucun des deux jeux de chiffres.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Licence et prix',
        content: [
          '**Le code est placé sous licence Apache 2.0, d’après le [fichier LICENSE](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE) du dépôt ; les versions antérieures à 2.0 étaient sous MPL 2.0.** La page d’accueil présente les outils open source comme gratuits.',
          'La page d’accueil mentionne une offre entreprise « Custom pricing » fondée sur le Hancom Semantix Engine (OCR, mise en page, tableaux, graphiques, formules et légendes d’images) et indique que le prix dépend du volume de documents et du déploiement. Accessure a sa propre offre entreprise, avec export PDF/UA, validation et un outil de correction ; les demandes passent par la [page de contact](https://opendataloader.org/contact).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui s’adresse l’outil',
        items: [
          '**Les concepteurs de RAG** qui ont besoin de Markdown ou de JSON structuré avec positions à partir de PDF qu’ils possèdent déjà.',
          '**Les équipes disposant d’un environnement Java**, qui acceptent d’installer un JDK avant un paquet Python.',
          '**Les équipes accessibilité** qui veulent lire les balises de PDF existants avec le noyau, ou évaluer le projet distinct Accessure pour le balisage et les contrôles fondés sur veraPDF.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Précision et vitesse.** Tous les chiffres sont ceux du projet ; PromptQuorum n’en a mesuré aucun.',
          '**Télémétrie.** Aucune déclaration n’a été trouvée, donc rien n’est supposé dans un sens ou dans l’autre.',
          '**Docker.** La [page produit](https://opendataloader.org/dataloader) montre une voie par conteneur, mais pas le README, et aucune image n’a été trouvée.',
          '**Systèmes d’exploitation.** Aucune liste de prise en charge n’est publiée ; la plupart des workflows CI du dépôt s’exécutent sous Ubuntu, et un workflow de test de fumée tourne aussi sous Windows et macOS.',
          '**Autres types de fichiers.** Le noyau ne traite ni Word, ni Excel, ni PowerPoint, ni les images ; le README classe toujours Hancom Data Loader comme « Coming Soon ».',
          '**Mainteneur.** Le README du noyau ne nomme aucune entreprise ; le README d’Accessure et la presse coréenne nomment Hancom, mais le projet n’indique pas quelle entité juridique maintient le noyau.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Appli',
          'Plateformes',
          'Prix / licence',
          'Différence clé',
        ],
        rows: [
          {
            Appli: '[Xberg](/fr/power-local-llm/xberg-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Moteur en Rust qui lit aussi les fichiers Office, l’audio et les URL ; OpenDataLoader PDF ne lit que des PDF',
          },
          {
            Appli: '[CocoIndex](/fr/power-local-llm/cocoindex-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Framework de pipelines qui garde un index à jour ; il a besoin d’un parseur comme celui-ci et ne le remplace pas',
          },
          {
            Appli: '[Unstructured](/fr/power-local-llm/unstructured-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Bibliothèque gratuite / Apache 2.0 ; API cloud payante en option',
            'Différence clé': 'Bibliothèque ETL Python qui lit PDF, DOCX, PPTX, HTML, e-mails et images en éléments JSON ; OpenDataLoader PDF ne lit que des PDF',
          },
          {
            Appli: '[Nutrient](/fr/power-local-llm/nutrient-review)',
            Plateformes: 'iOS, Android, Mac, Windows, Linux, Web',
            'Prix / licence': 'Payant / commercial',
            'Différence clé': 'SDK PDF commercial et propriétaire pour l’édition, la signature, l’OCR et l’extraction de données ; OpenDataLoader PDF est sous Apache 2.0',
          },
          {
            Appli: '[Docling](/fr/power-local-llm/docling-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Boîte à outils Python qui lit aussi DOCX et PPTX ; son docling-serve peut servir de backend hybride ici',
          },
        ],
        note: 'Docling et Nutrient figurent dans le tableau de benchmarks du projet lui-même, seule comparaison sur laquelle cet avis s’appuie. Vérifiez le prix, la licence et les plateformes actuels de chaque outil sur sa propre fiche avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Puis-je l’utiliser sans écrire de Python ?',
            a: 'Oui. Le paquet pip installe un outil en ligne de commande, et des SDK Node.js et Java existent, mais toutes les voies exigent Java 11 ou plus récent sur la machine.',
          },
          {
            q: 'Pourquoi chaque appel est-il lent quand je traite des fichiers en boucle ?',
            a: 'D’après le README, chaque appel à `convert()` démarre un processus JVM ; il recommande donc de passer plusieurs fichiers ou un dossier en un seul appel.',
          },
          {
            q: 'Fonctionne-t-il sur des PDF numérisés ?',
            a: 'Uniquement via le mode hybride, qui exécute l’OCR ; le mode par défaut ne le fait pas.',
          },
          {
            q: 'Hancom Data Loader est-il le même produit ?',
            a: 'Le README le présente comme un produit entreprise distinct, toujours indiqué « Coming Soon », prévu pour lire DOCX, XLSX, PPTX, HWP et des images, avec un objectif au deuxième ou troisième trimestre 2026. Le site SDK de Hancom propose une page « Data Loader API » qui convertit des fichiers HWP et PDF en données structurées ; PromptQuorum n’a pas vérifié s’il s’agit du même produit, ni sa disponibilité ou son prix.',
          },
          {
            q: 'Comment l’ajouter à un pipeline LangChain ?',
            a: 'Installez `langchain-opendataloader-pdf` et utilisez son `OpenDataLoaderPDFLoader`, comme décrit dans le README. Des paquets pour LlamaIndex (`opendataloader-pdf-llamaindex`) et Haystack (`opendataloader-pdf-haystack`) existent aussi ; PromptQuorum n’en a exécuté aucun.',
          },
          {
            q: 'Que devient le balisage automatique des PDF ?',
            a: 'La version 2.6.0 a déplacé la sortie de PDF balisés vers OpenDataLoader Accessure, un projet distinct sous Apache 2.0 ; d’après son site, le balisage et la validation ne garantissent pas la conformité à PDF/UA, au WCAG, à EN 301 549 ni à une loi sur l’accessibilité.',
          },
          {
            q: 'Comment lire des PDF numérisés en coréen, japonais ou chinois ?',
            a: 'D’après le README, les PDF numériques fonctionnent d’emblée, alors que les PDF numérisés exigent le mode hybride avec `--force-ocr` et `--ocr-lang`, par exemple `"ko,en"` ; les codes EasyOCR incluent `ko`, `ja`, `ch_sim` et `ch_tra`, et le README conseille de comparer les moteurs sur vos propres pages. PromptQuorum n’a pas testé la qualité de reconnaissance.',
          },
          {
            q: 'Où se trouve le dépôt GitHub d’OpenDataLoader PDF ?',
            a: 'Le parseur du noyau, les SDK et la CLI se trouvent dans [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf) ; le balisage automatique pour l’accessibilité vit dans le [dépôt Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure) distinct, et le paquet Python est publié sur PyPI sous le nom opendataloader-pdf.',
          },
          {
            q: 'Quel parseur PDF open source renvoie du texte avec des zones englobantes ?',
            a: 'Le JSON d’OpenDataLoader PDF attache une zone englobante à chaque élément, d’après son README, et la sortie de [Docling](/fr/power-local-llm/docling-review) porte aussi la position des éléments, d’après sa documentation ; les deux sont open source. PromptQuorum n’a pas mesuré la précision des zones : c’est une liste d’options, pas un classement.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenDataLoader PDF est un moyen régulièrement mis à jour, sous licence Apache 2.0, d’extraire des PDF du Markdown et du JSON structurés avec positions, et son mode par défaut est documenté comme entièrement local. En contrepartie, il exige Java avant pip, ne lit que des PDF, arrive en tête d’un benchmark écrit par le projet lui-même et seulement en mode hybride, laisse la télémétrie et son mainteneur non précisés, et n’a pas été testé par PromptQuorum. Il convient aux développeurs qui alimentent un RAG avec des PDF et acceptent une installation en terminal ; pour des fichiers autres que des PDF, comparez [Xberg](/fr/power-local-llm/xberg-review).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site d’OpenDataLoader](https://opendataloader.org) — présentation du produit, benchmarks et offre entreprise, lu le 22 décembre 2026.',
          '[OpenDataLoader PDF sur GitHub](https://github.com/opendataloader-project/opendataloader-pdf) — README, licence, version 2.7.0 et activité du dépôt, lu le 22 décembre 2026.',
          '[opendataloader-pdf sur PyPI](https://pypi.org/project/opendataloader-pdf/) — version 2.7.0 du paquet et version de Python requise, lu le 22 décembre 2026.',
          '[Guide de démarrage Python](https://opendataloader.org/docs/quick-start-python) — étapes d’installation et version de Python qu’il indique, lu le 22 décembre 2026.',
          '[Méthodologie des benchmarks](https://opendataloader.org/docs/benchmark) — comment sont produits les scores du projet lui-même, lu le 22 décembre 2026.',
          '[Documentation du mode hybride](https://opendataloader.org/docs/hybrid-mode) — backends, flux de données et conseils hors ligne, lu le 22 décembre 2026.',
          '[OpenDataLoader Accessure sur GitHub](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — README du projet distinct pour les PDF balisés, lu le 22 décembre 2026.',
          '[OpenDataLoaderConverter dans la documentation de Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — nom du paquet et traitement local, lu le 22 décembre 2026.',
          '[Byline Network](https://byline.network/2026/03/12-553/) et [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — articles de presse coréens du 12 mars 2026 sur la publication de la version 2.0 par Hancom, lus le 22 décembre 2026.',
          '[Nutrient : le benchmark opendataloader-bench](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — corpus, notation et exécution propre d’un éditeur concurrent, lu le 22 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Xberg](/fr/power-local-llm/xberg-review) — un moteur d’intelligence documentaire pour de nombreux types de fichiers.',
          '[Test de CocoIndex](/fr/power-local-llm/cocoindex-review) — un framework qui garde les index RAG à jour.',
          '[Test de Docling](/fr/power-local-llm/docling-review) — un parseur de documents open source qui apparaît ici comme backend du mode hybride.',
          '[Analyseurs PDF locaux comparés](/fr/power-local-llm/local-pdf-parsers-compared) — Docling, Marker, MinerU et OpenDataLoader PDF côte à côte.',
          '[Annuaire des logiciels de LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Avis sur OpenDataLoader PDF : parseur PDF open source pour RAG',
      description: 'Avis sur OpenDataLoader PDF : un parseur PDF Apache 2.0 pour pipelines RAG, avec JSON, Markdown et zones englobantes. Prérequis d’installation, flux de données local et hybride, benchmarks de l’éditeur et ce que les sources laissent non confirmé.',
      url: 'https://www.promptquorum.com/fr/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'fr',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Développeurs qui évaluent un parseur PDF open source pour des pipelines RAG et LLM',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'OpenDataLoader PDF',
        },
        {
          '@type': 'Thing',
          name: 'Analyse de PDF',
        },
        {
          '@type': 'Thing',
          name: 'Génération augmentée par récupération',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/fr/power-local-llm/opendataloader-pdf-review',
      },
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
          name: 'Avis sur OpenDataLoader PDF',
          item: 'https://www.promptquorum.com/fr/power-local-llm/opendataloader-pdf-review',
        },
      ],
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-ja.webp',
    title: 'OpenDataLoader PDFレビュー：RAG向けオープンソースPDFパーサー',
    seoTitle: 'OpenDataLoader PDFレビュー：PDFパーサー',
    intro: 'OpenDataLoader PDFは、PDFファイルをRAGやLLMパイプライン向けの構造化データに変換するオープンソースのパーサーです。ライブラリとコマンドラインツールであり、デスクトップアプリでもホスト型サービスでもありません。本レビューは[opendataloader.org](https://opendataloader.org)、[GitHubリポジトリ](https://github.com/opendataloader-project/opendataloader-pdf)、PyPIを2026年12月22日に読み取った内容に基づいています。PromptQuorumはインストールも実行もしていません。',
    metaDescription: 'OpenDataLoader PDFのレビュー。Apache 2.0のPDFパーサー。Java 11以上が必要。READMEではデフォルトモードはローカル動作。ベンチマークは提供元の数値。',
    twitterDescription: 'OpenDataLoader PDFレビュー：RAG向けのオープンソースPDFパーサー。ローカルで動く部分、ハイブリッドモードで変わる点、Javaが必要な理由、情報源が確認していない点。',
    audience: 'PDFを対象にRAGやLLMのパイプラインを構築していて、OpenDataLoader PDFの出力内容、動作に必要なもの、実際どこまでローカルなのか、どの主張が提供元自身のものなのかを知りたい開発者。',
    readTime: '7分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenDataLoader PDFレビュー',
    targetKeywords: [
      'opendataloader pdf レビュー',
      'opendataloader pdf インストール',
      'opendataloader pdf ハイブリッドモード',
      'rag pdf パーサー',
      'pdf markdown 変換 llm',
      'opendataloader docling 違い',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF（バージョン2.7.0）は、PDFをバウンディングボックス付きのJSON、Markdown、HTMLに変換してRAGパイプラインで使えるようにする、Apache 2.0のオープンソースパーサーです。** Java 11以上とターミナルが必要で、アプリではなく開発者向けのツールです。',
    quickAnswerTop: {
      ja: {
        question: 'OpenDataLoader PDFは、PDFをクラウドサービスに送信しますか？',
        answer: 'デフォルトモードでは送信しません。READMEは、APIコールもデータ送信もなく「100% locally」で処理すると述べています。これは提供元の説明です。PromptQuorumはネットワーク通信もコードも検査しておらず、テレメトリについての記載もありません。OCRと表処理を強化するハイブリッドモードは別のバックエンドを使い、そのアドレスはリモートに向けられるため、その場合はページが指定した先に送られます。',
        bullets: [
          '入力：PDFファイルのみ。Word、Excel、PowerPointのファイルは処理されません。',
          '出力：Markdown、バウンディングボックスと見出しレベル付きのJSON、HTML、または注釈付きPDF。',
          'リポジトリ：GitHubスター' + st.ja('opendataloader-pdf') + '。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'クイックアンサー', anchor: 'quick-answer' },
      { label: 'OpenDataLoader PDFとは', anchor: 'what-is-opendataloader-pdf' },
      { label: '入手方法', anchor: 'get-it' },
      { label: 'ローカルとハイブリッドのデータの流れ', anchor: 'privacy' },
      { label: '情報源で確認できた機能', anchor: 'key-features' },
      { label: 'ベンチマーク：提供元の主張', anchor: 'benchmarks' },
      { label: 'ライセンスと価格', anchor: 'pricing' },
      { label: 'おすすめできる人', anchor: 'who-should-use' },
      { label: '確認できなかった点', anchor: 'who-should-not-use' },
      { label: '競合・代替アプリ', anchor: 'vs-alternatives' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '総評', anchor: 'verdict' },
      { label: '情報源', anchor: 'sources' },
      { label: '関連記事', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenDataLoader PDFはPDFを読み取り、テキスト、表、見出し、要素の位置を、RAGパイプラインや言語モデルが使える構造化データとして返します。',
          },
          {
            type: 'plain-terms',
            text: 'Python、Node.js、Java、またはコマンドラインからPDFに対して実行すると、単なるテキストの塊ではなく、見出し、表、読み取り順序を保ったMarkdownまたはJSONファイルが出力されます。',
          },
        ],
        items: [
          '保守状況：最新リリース2.7.0は2026年12月17日に公開され、リポジトリの最終更新も同日です（2026年12月22日に読み取り）。放置プロジェクトの警告は該当しません。',
          '範囲：開発者向けのパースライブラリで、入力はPDFのみです。以前のバージョンにあったアクセシビリティ用の自動タグ付けは、別プロジェクトのAccessureに移りました。',
          '費用：オープンソースのツールはApache 2.0で無料です。エンタープライズ版は個別見積もりで、価格表は公開されていません。',
          'ベンチマーク：「#1」という順位はプロジェクト自身のもので、ハイブリッドモードでのみ成り立ちます。',
          '未確認：テレメトリ、Dockerでの提供、対応オペレーティングシステムの一覧は、プロジェクトが明記していません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本レビューは、プロジェクトのウェブサイト、GitHubリポジトリ、PyPI、プロジェクトのドキュメントを2026年12月22日に読み取った内容に基づいています。PromptQuorumはOpenDataLoader PDFを試していないため、速度、精度、メモリ使用量は評価していません。',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'OpenDataLoader PDFとは',
        content: [
          '**OpenDataLoader PDFは、PDFをAI向けのデータに変換します。チャンク分割用のMarkdown、出典表示用のバウンディングボックス付きJSON、HTML、または注釈付きPDFです。** 見出し、表、リスト、読み取り順序を認識し、JSONには見出しレベル、フォント、各要素の位置が保持されます。Python、Node.js、JavaのSDKとコマンドラインツールを備えたライブラリとして提供されています。',
          '開発元はGitHub組織のopendataloader-projectで、サイトのフッターには「© 2026 OpenDataLoader」とあります。ホームページによると、アクセシビリティ関連の作業はHancomおよびDual Labとともに進められたもの（ホームページはDual LabをveraPDFの開発者の一つと説明しています）ですが、Hancomがパーサーを作っているとは書かれていません。どの法人がプロジェクトを保守しているかは、情報源に記載がありません。別のエンタープライズ製品Hancom Data LoaderはREADMEで「Coming Soon」と表示されており、オープンソースの中核には含まれません。',
          'バージョン2.6.0以降、アクセシビリティ用の自動タグ付けはこのパッケージに含まれません。リリースノートによると、タグ付きPDFの出力は別プロジェクトの[OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure)に移されました。AccessureのライセンスはApache 2.0で、READMEはHancomがDual Labとともに開発していると記しています。中核部分のREADMEには企業名が書かれていません。2026年3月12日の韓国メディアの報道（[Byline Network](https://byline.network/2026/03/12-553/)、[Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)）は、HancomをOpenDataLoader PDF 2.0の公開元と伝えていますが、本レビューはこれをプロジェクト自身の表明ではなく報道として扱います。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**OpenDataLoader PDFは、Javaランタイムを用意したうえで、パッケージマネージャーからインストールします。** デスクトップ用のインストーラーも、ストアの掲載もありません。',
        ],
        columns: ['項目', '入手方法'],
        rows: [
          { '項目': 'Python（pip）', '入手方法': '`pip install -U opendataloader-pdf`（[PyPI](https://pypi.org/project/opendataloader-pdf/)）' },
          { '項目': 'Node.js', '入手方法': 'npmの`@opendataloader/pdf`（[Node.jsクイックスタート](https://opendataloader.org/docs/quick-start-nodejs)による）' },
          { '項目': 'Java（Maven）', '入手方法': '`org.opendataloader:opendataloader-pdf-core`（[Javaクイックスタート](https://opendataloader.org/docs/quick-start-java)による）' },
          { '項目': 'ハイブリッドモード', '入手方法': '`pip install "opendataloader-pdf[hybrid]"`' },
          { '項目': 'CLIアーカイブ', '入手方法': '[GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)の`opendataloader-pdf-cli-2.7.0.zip`' },
          { '項目': '公式サイト', '入手方法': '[opendataloader.org](https://opendataloader.org)' },
          { '項目': 'プライバシーポリシー', '入手方法': 'サイトのフッターからリンクされた[プライバシーポリシー](https://accounts.hancom.com/policy/privacy/current/en)。表示にはJavaScriptが必要です' },
          { '項目': 'ソースコード', '入手方法': '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)' },
        ],
        note: '読み取ったバージョン：2.7.0（2026年12月17日公開）。これは上流の最終更新日でもあります（出典：[GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)）。ターミナルと開発環境が必要です。Java 11以上をPATHに通しておく必要があり（`java -version`で確認）、pipを使う場合はPython 3.11以上が必要です。これはREADME、PyPI、Pythonクイックスタートのいずれにも記載されています。プロジェクトはオペレーティングシステムの一覧を公表しておらず、PyPIはこのパッケージをOS非依存と分類しています。READMEによると、ハイブリッドモードで最初にモデルをダウンロードするには数分かかることがあります。',
      },
      privacy: {
        id: 'privacy',
        title: 'ローカルとハイブリッドのデータの流れ',
        content: [
          '**デフォルトモードでは、パーサーは自分のマシン上で動作します。READMEは「100% locally」「No API calls, no data transmission」と述べ、[製品ページ](https://opendataloader.org/dataloader)は「No API keys, no cloud」と述べています。** GPUは不要で、RAMの目安は公表されていません。',
          'ハイブリッドモードは、難しいページをAIバックエンドに送ることで、OCR、数式とグラフの処理、表の精度を高めます。READMEによると、PythonのHybridServerヘルパーは127.0.0.1で待ち受けますが、ドキュメントでは単体のサーバーの既定のバインドアドレスは0.0.0.0とされているため、`--host`は自分で指定してください。画像の説明にはローカルのSmolVLM-256Mモデルが使われ、`--hybrid-url`オプションには任意のアドレスを指定できます。リモートのサーバーを指定すると、ページがそこへ送られ、「クラウド不使用」という記述はお使いの構成には当てはまらなくなります。',
          '[ハイブリッドモードのドキュメント](https://opendataloader.org/docs/hybrid-mode)によると、`--hybrid`オプションを付けない場合、すべてのページがローカルのJavaエンジンで処理され、データがマシンの外に出ることはありません。利用可能と記載されているバックエンドは、ローカルのdocling-serveを使う`docling-fast`のみで、Hancom、Azure、Googleのバックエンドは計画中とされています。エアギャップ環境については、接続できるうちに依存関係を事前にインストールするよう案内されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらは提供元の説明であり、監査結果ではありません。PromptQuorumはネットワーク通信もコードも検査していません。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**以下はすべてウェブサイト、README、PyPIの記載によるもので、ここでは試していません。**',
        ],
        items: [
          '**レイアウト解析。** XY-Cut++アルゴリズムで読み取り順序を復元し、結合セルを含む表を抽出します。',
          '**出典表示。** JSONの各要素にバウンディングボックスが付くため、回答をページ上の位置に結び付けられます。',
          '**OCR。** ハイブリッドモードのみで利用でき、エンジンは初期設定でEasyOCRです。代替としてRapidOCR、Tesseract、Apple Vision（macOSのみ）、NVIDIA Nemotron（CUDA対応のLinux x86_64）、自動選択があります。プロジェクトは80以上の言語に対応すると述べていますが、エンジンごとの内訳はありません。',
          '**OCRの言語コード。** ハイブリッドモードでは`--ocr-lang`でOCRの言語を指定します。READMEにはEasyOCRのコードとして`ko`、`ja`、`ch_sim`、`ch_tra`、`de`、`fr`、`ar`などが挙げられ、RapidOCRとTesseractには別のコードがあります。また、代表的な自分のページでエンジンを比較するよう勧めています。',
          '**AIセーフティのフィルター。** プロジェクトのAIセーフティのページには、隠しテキストやページ外のコンテンツがモデルに届く前に取り除くフィルターが説明され、一部は初期状態で有効とされています。[CLIリファレンス](https://opendataloader.org/docs/reference/cli-options)によると、`--content-safety-off`でそれらを無効にでき、`--filter-hidden-text`は初期状態でオフ、`--sanitize`（メールアドレス、電話番号、IP、クレジットカード番号、URLをプレースホルダーに置き換える）はオプションです。',
          '**LangChain。** `langchain-opendataloader-pdf`パッケージが`OpenDataLoaderPDFLoader`を提供し、[RAG連携ガイド](https://opendataloader.org/docs/rag-integration)も公開されています。',
          '**そのほかの連携。** [Haystackのドキュメント](https://docs.haystack.deepset.ai/docs/opendataloaderconverter)には、パッケージ`opendataloader-pdf-haystack`の`OpenDataLoaderConverter`が掲載されており、プロジェクトのGitHub組織は`opendataloader-pdf-llamaindex`を公開しています。どちらもJava 11以上が必要です。',
          '**既存のPDFタグ。** 中核部分は、すでにタグが付いたPDFのタグを読み取れます（`--use-struct-tree`）。結果はそのタグの品質に左右されます。タグの作成とPDF/UAエクスポートは別プロジェクトのAccessureの役割で、そのサイトは、タグ付けと検証がPDF/UA、WCAG、EN 301 549への適合を保証するものではないと述べています。',
        ],
        note: 'リポジトリにはMCPサーバーのフォルダー（`python/opendataloader-pdf-mcp`）もあり、そのREADMEは`pip install opendataloader-pdf-mcp`を案内しています。しかし2026年12月22日時点でPyPIにその名前のパッケージはなく、本レビューはインストール方法を確認していません。',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'ベンチマーク：提供元の主張',
        content: [
          '**ホームページとREADMEにある「#1 in benchmarks」という主張は、プロジェクト自身のopendataloader-benchによるもので、ハイブリッドモードにのみ当てはまります。** 手法は[ベンチマークのページ](https://opendataloader.org/docs/benchmark)に説明されており、PromptQuorumはどの数値も再現していません。',
        ],
        items: [
          '総合スコア：ハイブリッドモードで0.907、ハイブリッドなしで0.831。',
          '表の精度（TEDS）：ハイブリッドモードで0.928、ハイブリッドなしで0.489。',
          '見出しの検出：Docling 0.824、ハイブリッド0.821、非ハイブリッド0.739で、すべてのカテゴリーで主張が成り立つわけではありません。',
          '1ページあたりの速度：Nutrientが0.008秒、OpenDataLoaderのローカルが0.015秒、ハイブリッドが0.463秒。READMEのFAQには「60+ pages per second」とも記載されています。',
          'コーパスと採点：READMEによると、ベンチマークは実世界のPDF 200件を使い、速度はApple M4で測定されています。競合製品のベンダーであるNutrientの[説明](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/)によると、表の精度（TEDS）は200件のうち42件、見出し構造は107件でのみ採点されます。',
          '第三者による実行：競合製品を販売するNutrientは、Apple M3 Ultraで別のバージョンを使って自社でベンチマークを実行した結果を公開し、異なる数値を報告しています。PromptQuorumはどちらの数値も再現していません。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'ライセンスと価格',
        content: [
          '**コードはApache 2.0でライセンスされています（リポジトリの[LICENSEファイル](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE)による）。2.0より前のリリースはMPL 2.0でした。** ホームページはオープンソースのツールを無料としています。',
          'ホームページには、Hancom Semantix Engine（OCR、レイアウト、表、グラフ、数式、画像キャプション）に基づく「Custom pricing」のエンタープライズ版が掲載され、価格は文書量と導入形態によると書かれています。Accessureには別のエンタープライズ版があり、PDF/UAエクスポート、検証、修正ツールが含まれます。問い合わせは[お問い合わせページ](https://opendataloader.org/contact)から行います。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'おすすめできる人',
        items: [
          '**RAGを構築する方** で、手元にあるPDFから、位置情報付きの構造化されたMarkdownやJSONが必要な方。',
          '**Javaランタイムを使えるチーム** で、Pythonパッケージの前にJDKをインストールすることを受け入れられる方。',
          '**アクセシビリティ担当のチーム** で、既存PDFのタグを中核部分で読み取りたい方、またはタグ付けとveraPDFによる確認のために別プロジェクトのAccessureを評価したい方。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**精度と速度。** 数値はすべてプロジェクト自身のもので、PromptQuorumは測定していません。',
          '**テレメトリ。** 記載が見つからなかったため、どちらとも想定していません。',
          '**Docker。** [製品ページ](https://opendataloader.org/dataloader)にはコンテナでの利用が示されていますが、READMEにはなく、イメージも見つかりませんでした。',
          '**オペレーティングシステム。** 対応一覧は公表されておらず、リポジトリのCIワークフローの大半はUbuntuで動作し、スモークテストの1つはWindowsとmacOSでも動作します。',
          '**ほかのファイル形式。** Word、Excel、PowerPoint、画像の入力は中核部分では処理されません。READMEはHancom Data Loaderを引き続き「Coming Soon」としています。',
          '**保守主体。** 中核部分のREADMEには企業名がありません。AccessureのREADMEと韓国メディアはHancomを挙げていますが、中核部分をどの法人が保守しているかはプロジェクトに記載がありません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合・代替アプリ',
        columns: ['アプリ', '対応環境', '価格／ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Xberg](/ja/power-local-llm/xberg-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'Officeファイル、音声、URLも読み取れるRustエンジン。OpenDataLoader PDFが読み取るのはPDFのみ',
          },
          {
            'アプリ': '[CocoIndex](/ja/power-local-llm/cocoindex-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache 2.0',
            '主な違い': 'インデックスを最新に保つパイプラインフレームワーク。本ツールのようなパーサーが必要で、代わりにはならない',
          },
          {
            'アプリ': '[Unstructured](/ja/power-local-llm/unstructured-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料ライブラリ／Apache 2.0。有料クラウドAPIは任意',
            '主な違い': 'PDF・DOCX・PPTX・HTML・メール・画像をJSON要素に読み込むPython ETLライブラリ。OpenDataLoader PDFが読み取るのはPDFのみ',
          },
          {
            'アプリ': '[Nutrient](/ja/power-local-llm/nutrient-review)',
            '対応環境': 'iOS、Android、Mac、Windows、Linux、Web',
            '価格／ライセンス': '有料／商用',
            '主な違い': '商用のクローズドソースPDF SDK。編集・署名・OCR・データ抽出に対応。OpenDataLoader PDFはApache 2.0',
          },
          {
            'アプリ': '[Docling](/ja/power-local-llm/docling-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／MIT',
            '主な違い': 'DOCXやPPTXも読めるPythonツールキット。そのdocling-serveがここではハイブリッドのバックエンドになり得る',
          },
        ],
        note: 'DoclingとNutrientはプロジェクト自身のベンチマーク表に登場しており、本レビューが頼る比較はそれだけです。選ぶ前に、各ツールの最新の価格、ライセンス、対応環境をそれぞれの掲載ページで確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Pythonを書かずに使えますか？',
            a: 'はい。pipのパッケージにコマンドラインツールが含まれ、Node.jsとJavaのSDKもありますが、どの方法でもマシンにJava 11以上が必要です。',
          },
          {
            q: 'ファイルをループで処理すると、毎回遅いのはなぜですか？',
            a: 'READMEによると、`convert()`を呼ぶたびにJVMプロセスが起動するため、複数のファイルやフォルダーを1回の呼び出しで渡すことを勧めています。',
          },
          {
            q: 'スキャンしたPDFにも使えますか？',
            a: 'OCRを実行するハイブリッドモードでのみ対応します。デフォルトモードでは対応しません。',
          },
          {
            q: 'Hancom Data Loaderは同じ製品ですか？',
            a: 'READMEは、DOCX、XLSX、PPTX、HWP、画像を読み取る予定の別のエンタープライズ製品として紹介し、いまも「Coming Soon」とし、2026年の第2四半期または第3四半期を目標としています。HancomのSDKサイトには、HWPとPDFを構造化データに変換する「Data Loader API」のページがありますが、同じ製品かどうか、また提供状況や価格はPromptQuorumでは確認していません。',
          },
          {
            q: 'LangChainのパイプラインに追加するにはどうすればよいですか？',
            a: '`langchain-opendataloader-pdf`をインストールし、READMEに記載の`OpenDataLoaderPDFLoader`を使います。LlamaIndex用（`opendataloader-pdf-llamaindex`）とHaystack用（`opendataloader-pdf-haystack`）のパッケージもありますが、PromptQuorumはどれも実行していません。',
          },
          {
            q: 'PDFの自動タグ付けはどうなりましたか？',
            a: 'バージョン2.6.0で、タグ付きPDFの出力は別のApache 2.0プロジェクトであるOpenDataLoader Accessureに移されました。同サイトによると、タグ付けと検証はPDF/UA、WCAG、EN 301 549、その他のアクセシビリティ関連法への適合を保証するものではありません。',
          },
          {
            q: 'スキャンした日本語PDFはどう読み取りますか？',
            a: 'READMEによると、デジタルPDFはそのまま処理できますが、スキャンしたPDFはハイブリッドモードで`--force-ocr`と`--ocr-lang`を指定する必要があります。READMEは韓国語の例として`--ocr-lang "ko,en"`を示しており、日本語ではEasyOCRのコード`ja`（RapidOCRでは`japan`）を同じ形式で指定する想定です。[ZennのDoclingのOCR検証記事](https://zenn.dev/data_and_ai/articles/e06e47eb702fd5)（2025年8月1日公開、著者nan77）は、日本語PDFに画像として含まれる表の認識で、EasyOCR、Tesseract、RapidOCRのいずれも十分な精度を発揮できなかったと報告していますが、これはDoclingを対象にした第三者の検証であり、OpenDataLoaderの測定ではありません。READMEどおり自分のページでエンジンを比較してください。PromptQuorumは認識品質を試していません。',
          },
          {
            q: 'OpenDataLoader PDFのGitHubリポジトリはどこですか？',
            a: '中核のパーサー、SDK、CLIは[opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)にあります。アクセシビリティ用の自動タグ付けは別の[Accessureリポジトリ](https://github.com/opendataloader-project/opendataloader-pdf-accessure)にあり、PythonパッケージはPyPIにopendataloader-pdfとして公開されています。',
          },
          {
            q: 'バウンディングボックス付きでテキストを返すオープンソースのPDFパーサーはどれですか？',
            a: 'OpenDataLoader PDFのJSON出力は、READMEによると各要素にバウンディングボックスを付けます。[Docling](/ja/power-local-llm/docling-review)の出力にも、そのドキュメントによると要素の位置情報が含まれ、どちらもオープンソースです。PromptQuorumはボックスの精度を測定していないため、これは候補の一覧であり順位付けではありません。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'OpenDataLoader PDFは、活発にリリースされているApache 2.0の手段で、PDFから位置情報付きの構造化されたMarkdownとJSONを取り出せ、デフォルトモードは完全にローカルと記載されています。一方で、pipの前にJavaが必要で、読み取れるのはPDFのみ、順位はプロジェクト自身が作ったベンチマークでのもので、しかもハイブリッドモードに限られます。テレメトリと保守元は明記されておらず、PromptQuorumは試していません。PDFをRAGに取り込み、ターミナルでのセットアップを受け入れられる開発者に向いています。PDF以外のファイルを扱うなら[Xberg](/ja/power-local-llm/xberg-review)と比較してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[OpenDataLoaderウェブサイト](https://opendataloader.org) — 製品概要、ベンチマーク、エンタープライズ版（2026年12月22日に読み取り）。',
          '[GitHubのOpenDataLoader PDF](https://github.com/opendataloader-project/opendataloader-pdf) — README、ライセンス、リリース2.7.0、リポジトリの活動状況（2026年12月22日に読み取り）。',
          '[PyPIのopendataloader-pdf](https://pypi.org/project/opendataloader-pdf/) — パッケージのバージョン2.7.0とPythonの要件（2026年12月22日に読み取り）。',
          '[Pythonクイックスタート](https://opendataloader.org/docs/quick-start-python) — インストール手順と記載されているPythonのバージョン（2026年12月22日に読み取り）。',
          '[ベンチマークの手法](https://opendataloader.org/docs/benchmark) — プロジェクト自身のスコアの算出方法（2026年12月22日に読み取り）。',
          '[ハイブリッドモードのドキュメント](https://opendataloader.org/docs/hybrid-mode) — バックエンド、データの流れ、オフライン利用の注意（2026年12月22日に読み取り）。',
          '[GitHubのOpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — タグ付きPDFを扱う別プロジェクトのREADME（2026年12月22日に読み取り）。',
          '[HaystackドキュメントのOpenDataLoaderConverter](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — パッケージ名とローカル処理（2026年12月22日に読み取り）。',
          '[Byline Network](https://byline.network/2026/03/12-553/)と[Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — Hancomによるバージョン2.0公開を伝える2026年3月12日の韓国メディアの報道（2026年12月22日に読み取り）。',
          '[Nutrient：opendataloader-benchベンチマーク](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — コーパス、採点、競合ベンダー自身の実行（2026年12月22日に読み取り）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Xbergレビュー](/ja/power-local-llm/xberg-review) — 多くのファイル形式に対応するドキュメントインテリジェンスエンジン。',
          '[CocoIndexレビュー](/ja/power-local-llm/cocoindex-review) — RAGのインデックスを最新に保つフレームワーク。',
          '[Doclingレビュー](/ja/power-local-llm/docling-review) — このページでハイブリッドモードのバックエンドとして登場するオープンソースの文書パーサー。',
          '[ローカルPDFパーサー比較](/ja/power-local-llm/local-pdf-parsers-compared) — Docling、Marker、MinerU、OpenDataLoader PDFの比較。',
          '[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenDataLoader PDFレビュー：RAG向けオープンソースPDFパーサー',
      description: 'OpenDataLoader PDFのレビュー。JSON、Markdown、バウンディングボックスを出力するRAGパイプライン向けApache 2.0のPDFパーサー。導入の要件、ローカルとハイブリッドのデータの流れ、提供元のベンチマーク、情報源が確認していない点を解説します。',
      url: 'https://www.promptquorum.com/ja/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'ja',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'RAGやLLMのパイプライン向けにオープンソースのPDFパーサーを検討している開発者',
      },
      about: [
        { '@type': 'Thing', name: 'OpenDataLoader PDF' },
        { '@type': 'Thing', name: 'PDFパース' },
        { '@type': 'Thing', name: '検索拡張生成（RAG）' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ja/power-local-llm/opendataloader-pdf-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ja/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'OpenDataLoader PDFレビュー', item: 'https://www.promptquorum.com/ja/power-local-llm/opendataloader-pdf-review' },
      ],
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-zh.webp',
    title: 'OpenDataLoader PDF 评测：面向 RAG 的开源 PDF 解析器',
    seoTitle: 'OpenDataLoader PDF 评测：PDF 解析器',
    intro: 'OpenDataLoader PDF 是一款开源解析器，可把 PDF 文件转换为面向 RAG 和 LLM 流水线的结构化数据。它是库和命令行工具，不是桌面应用，也不是托管服务。本评测依据 [opendataloader.org](https://opendataloader.org)、[GitHub 仓库](https://github.com/opendataloader-project/opendataloader-pdf)和 PyPI，读取日期为 2026 年 12 月 22 日；PromptQuorum 没有安装或运行过它。',
    metaDescription: 'OpenDataLoader PDF 评测：Apache 2.0 开源 PDF 解析器，输出 JSON 和 Markdown。需要 Java 11 及以上；据 README，默认模式本地运行。基准测试数据来自开发方。',
    twitterDescription: 'OpenDataLoader PDF 评测：面向 RAG 的开源 PDF 解析器。哪些部分在本地运行，混合模式带来什么变化，为何需要 Java，资料又留下了哪些未知。',
    audience: '为 PDF 构建 RAG 或 LLM 管道，并想了解 OpenDataLoader PDF 输出什么、运行需要什么、实际有多少环节在本地完成，以及哪些说法出自开发方自己的开发者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenDataLoader PDF 评测',
    targetKeywords: [
      'opendataloader pdf 评测',
      'opendataloader pdf 安装',
      'opendataloader pdf 混合模式',
      'rag pdf 解析器',
      'pdf 转 markdown llm',
      'opendataloader 对比 docling',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF（版本 2.7.0）是一个 Apache 2.0 开源解析器，可把 PDF 转换为带边界框的 JSON、Markdown 和 HTML，供 RAG 管道使用。** 它需要 Java 11 或更高版本和终端，是开发者工具，不是应用。',
    quickAnswerTop: {
      zh: {
        question: 'OpenDataLoader PDF 会把我的 PDF 发送到云服务吗？',
        answer: '默认模式下不会：README 称它“100% locally”处理文件，没有 API 调用，也没有数据传输。这些是开发方的说法；PromptQuorum 没有检查过网络流量或代码，遥测情况也没有文档说明。增加 OCR 和更好表格处理的混合模式使用一个单独的后端，该后端可以指向远程地址，此时页面会被发送到你所指定的地方。',
        bullets: [
          '输入：仅限 PDF 文件；不处理 Word、Excel 和 PowerPoint 文件。',
          '输出：Markdown、带边界框和标题层级的 JSON、HTML，或带注释的 PDF。',
          '仓库：GitHub 星标 ' + st.zh('opendataloader-pdf') + '。',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '快速回答', anchor: 'quick-answer' },
      { label: 'OpenDataLoader PDF 是什么？', anchor: 'what-is-opendataloader-pdf' },
      { label: '获取方式', anchor: 'get-it' },
      { label: '本地与混合模式的数据流向', anchor: 'privacy' },
      { label: '资料证实的功能', anchor: 'key-features' },
      { label: '基准测试：开发方的说法', anchor: 'benchmarks' },
      { label: '许可证与价格', anchor: 'pricing' },
      { label: '适合谁使用', anchor: 'who-should-use' },
      { label: '我们无法核实的内容', anchor: 'who-should-not-use' },
      { label: '竞品与替代方案', anchor: 'vs-alternatives' },
      { label: '常见问题', anchor: 'faq' },
      { label: '结论', anchor: 'verdict' },
      { label: '资料来源', anchor: 'sources' },
      { label: '相关阅读', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenDataLoader PDF 读取 PDF，并把其中的文本、表格、标题和元素位置以结构化数据的形式返回，供 RAG 管道或语言模型使用。',
          },
          {
            type: 'plain-terms',
            text: '你可以通过 Python、Node.js、Java 或命令行对 PDF 运行它，它会写出一个 Markdown 或 JSON 文件，保留标题、表格和阅读顺序，而不是一整块纯文本。',
          },
        ],
        items: [
          '维护情况：最新版本 2.7.0 于 2026 年 12 月 17 日发布，仓库最后更新也在同一天（2026 年 12 月 22 日读取），因此不适用项目已停更的警告。',
          '范围：面向开发者的解析库，输入仅限 PDF；旧版本带有的无障碍自动标记功能现已移到独立项目 Accessure。',
          '费用：开源工具在 Apache 2.0 下免费；另有企业版，价格需单独洽谈，未公布价目表。',
          '基准测试：“#1”的排名是项目自己的说法，且仅适用于混合模式。',
          '未核实：遥测、Docker 打包和支持的操作系统列表，项目均未说明。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据项目网站、GitHub 仓库、PyPI 和项目文档，读取日期为 2026 年 12 月 22 日。PromptQuorum 没有测试过 OpenDataLoader PDF，因此这里不评估速度、准确率和内存占用。',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'OpenDataLoader PDF 是什么？',
        content: [
          '**OpenDataLoader PDF 把 PDF 转换为面向 AI 的数据：用于分块的 Markdown、用于标注来源的带边界框 JSON、HTML，或带注释的 PDF。** 它能识别标题、表格、列表和阅读顺序，JSON 中保留标题层级、字体以及每个元素的位置。它以库的形式提供，带有 Python、Node.js 和 Java SDK 以及一个命令行工具。',
          '开发方是 GitHub 组织 opendataloader-project，网站页脚写着“© 2026 OpenDataLoader”。主页称无障碍方面的工作是与 Hancom 以及 Dual Lab（主页称其为 veraPDF 的开发者之一）一起完成的；它并没有说解析器由 Hancom 制作。资料没有说明由哪个法律实体维护该项目。另一款企业产品 Hancom Data Loader 在 README 中标注为“Coming Soon”，不属于开源核心。',
          '自 2.6.0 版起，无障碍自动标记不再属于这个软件包：根据发布说明，带标签 PDF 的输出已移到独立项目 [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure)，该项目采用 Apache 2.0 许可，其 README 称由 Hancom 与 Dual Lab 共同开发。核心部分的 README 没有提到任何公司；2026 年 3 月 12 日的韩国媒体报道（[Byline Network](https://byline.network/2026/03/12-553/)、[Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)）称 Hancom 是 OpenDataLoader PDF 2.0 的发布方，本评测将其视为媒体报道，而非项目自己的声明。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**OpenDataLoader PDF 需要先装好 Java 运行时，再通过包管理器安装。** 没有桌面安装程序，也没有应用商店页面。',
        ],
        columns: ['选项', '获取方式'],
        rows: [
          { '选项': 'Python（pip）', '获取方式': '`pip install -U opendataloader-pdf`（[PyPI](https://pypi.org/project/opendataloader-pdf/)）' },
          { '选项': 'Node.js', '获取方式': 'npm 上的 `@opendataloader/pdf`，参见 [Node.js 快速入门](https://opendataloader.org/docs/quick-start-nodejs)' },
          { '选项': 'Java（Maven）', '获取方式': '`org.opendataloader:opendataloader-pdf-core`，参见 [Java 快速入门](https://opendataloader.org/docs/quick-start-java)' },
          { '选项': '混合模式', '获取方式': '`pip install "opendataloader-pdf[hybrid]"`' },
          { '选项': '命令行压缩包', '获取方式': '[GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0) 上的 `opendataloader-pdf-cli-2.7.0.zip`' },
          { '选项': '官方网站', '获取方式': '[opendataloader.org](https://opendataloader.org)' },
          { '选项': '隐私政策', '获取方式': '网站页脚链接的[隐私政策](https://accounts.hancom.com/policy/privacy/current/en)；该页面需要 JavaScript 才能显示' },
          { '选项': '源代码', '获取方式': '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)' },
        ],
        note: '读取的版本：2.7.0，于 2026 年 12 月 17 日发布，这也是上游最近一次更新的日期（来源：[GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)）。需要终端和开发环境：Java 11 或更高版本必须在 PATH 中（用 `java -version` 检查），pip 方式需要 Python 3.11 或更高版本，README、PyPI 和 Python 快速入门页面的说法一致。项目没有公布操作系统清单；PyPI 把该软件包标注为与操作系统无关。README 称混合模式下首次下载模型可能需要几分钟。',
      },
      privacy: {
        id: 'privacy',
        title: '本地与混合模式的数据流向',
        content: [
          '**默认模式下，解析器在你自己的机器上运行：README 写着“100% locally”和“No API calls, no data transmission”，[产品页面](https://opendataloader.org/dataloader)写着“No API keys, no cloud”。** 不需要 GPU，也没有公布内存需求。',
          '混合模式把难处理的页面发送给 AI 后端，从而增加 OCR、公式和图表处理，并提高表格准确率。按 README 所述，Python 的 HybridServer 辅助类监听 127.0.0.1，而文档给出的独立服务器默认绑定地址是 0.0.0.0，因此请自行设置 `--host`。图片描述使用本地的 SmolVLM-256M 模型，`--hybrid-url` 选项可以接受任意地址。如果你把它指向远程服务器，页面就会发送到那里，“无云”的说法就不再适用于你的配置。',
          '根据[混合模式文档](https://opendataloader.org/docs/hybrid-mode)，不加 `--hybrid` 选项时，每一页都由本地 Java 引擎处理，数据不会离开本机。文档中标为可用的后端只有 `docling-fast`（使用本地 docling-serve）；Hancom、Azure 和 Google 的后端标为计划中。对于隔离网络的环境，该页建议在联网时预先安装依赖。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是开发方的说法，不是审计结果。PromptQuorum 没有检查过网络流量或代码。',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '资料证实的功能',
        content: [
          '**以下各项均来自网站、README 或 PyPI，这里没有一项经过测试。**',
        ],
        items: [
          '**版面分析。** XY-Cut++ 算法用于还原阅读顺序；表格提取包含合并单元格。',
          '**来源标注。** JSON 中的每个元素都带有边界框，因此答案可以指回页面上的某个位置。',
          '**OCR。** 仅在混合模式下可用；默认引擎是 EasyOCR，备选包括 RapidOCR、Tesseract、Apple Vision（仅 macOS）、NVIDIA Nemotron（带 CUDA 的 Linux x86_64）以及自动选择。项目称支持 80 多种语言，但没有按引擎给出细分。',
          '**OCR 语言代码。** 在混合模式下用 `--ocr-lang` 设置 OCR 语言；README 列出了 EasyOCR 的代码，如 `ko`、`ja`、`ch_sim`、`ch_tra`、`de`、`fr`、`ar`，RapidOCR 和 Tesseract 另有各自的代码，并建议用自己有代表性的页面比较各引擎。',
          '**AI 安全过滤。** 项目的 AI 安全页面介绍了在文本到达模型之前移除隐藏内容或页面之外内容的过滤器，并称其中一部分默认开启。按 [CLI 参考](https://opendataloader.org/docs/reference/cli-options)所述，`--content-safety-off` 可将其关闭，`--filter-hidden-text` 默认关闭，`--sanitize`（把邮箱、电话号码、IP、信用卡号和网址替换为占位符）为可选项。',
          '**LangChain。** `langchain-opendataloader-pdf` 包提供 `OpenDataLoaderPDFLoader`，并且发布了 [RAG 集成指南](https://opendataloader.org/docs/rag-integration)。',
          '**其他集成。** [Haystack 文档](https://docs.haystack.deepset.ai/docs/opendataloaderconverter)列出了软件包 `opendataloader-pdf-haystack` 中的 `OpenDataLoaderConverter`，项目的 GitHub 组织还托管 `opendataloader-pdf-llamaindex`；两者都需要 Java 11 或更高版本。',
          '**已有的 PDF 标签。** 核心部分可以读取已带标签的 PDF 的标签（`--use-struct-tree`），结果取决于这些标签的质量。创建标签和 PDF/UA 导出属于独立项目 Accessure，其网站称标记和验证不保证符合 PDF/UA、WCAG 或 EN 301 549。',
        ],
        note: '仓库里还有一个 MCP 服务器文件夹（`python/opendataloader-pdf-mcp`），其 README 给出 `pip install opendataloader-pdf-mcp`；但 2026 年 12 月 22 日 PyPI 上没有这个名称的软件包，因此本评测不确认任何安装途径。',
      },
      benchmarks: {
        id: 'benchmarks',
        title: '基准测试：开发方的说法',
        content: [
          '**主页和 README 中的“#1 in benchmarks”出自项目自己的 opendataloader-bench，且仅适用于混合模式。** 测试方法在[基准测试页面](https://opendataloader.org/docs/benchmark)中说明；PromptQuorum 没有复现其中任何数字。',
        ],
        items: [
          '总分：混合模式 0.907，不使用混合模式 0.831。',
          '表格准确率（TEDS）：混合模式 0.928，不使用混合模式 0.489。',
          '标题检测：Docling 0.824，混合模式 0.821，非混合模式 0.739，因此这一说法并非在每个类别中都成立。',
          '每页速度：Nutrient 0.008 秒，OpenDataLoader 本地模式 0.015 秒，混合模式 0.463 秒；README 的 FAQ 还写着“60+ pages per second”。',
          '语料与评分：README 称基准测试使用 200 份真实 PDF，速度在 Apple M4 上测得；竞品厂商 Nutrient 的[说明](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/)称，表格准确率（TEDS）只在 200 份文档中的 42 份上评分，标题结构只在 107 份上评分。',
          '第三方运行：销售竞品的 Nutrient 在 Apple M3 Ultra 上用其他版本自行运行了该基准并发布结果，报告的数字有所不同；PromptQuorum 没有复现任何一组数字。',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '许可证与价格',
        content: [
          '**代码采用 Apache 2.0 许可，依据仓库的 [LICENSE 文件](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE)；2.0 之前的版本采用 MPL 2.0。** 主页把开源工具列为免费。',
          '主页列出了基于 Hancom Semantix Engine（OCR、版面、表格、图表、公式和图片说明）的企业版，标注为“Custom pricing”，并称价格取决于文档量和部署方式。Accessure 有自己的企业版，含 PDF/UA 导出、验证和修复工具；咨询请通过[联系页面](https://opendataloader.org/contact)。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**构建 RAG 的人**：需要从手头已有的 PDF 中获得带位置信息的结构化 Markdown 或 JSON。',
          '**有 Java 运行时的团队**：能接受在安装 Python 包之前先装一个 JDK。',
          '**无障碍团队**：想用核心部分读取现有 PDF 的标签，或想评估独立项目 Accessure 用于标记和基于 veraPDF 的检查。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**准确率和速度。** 所有数字都出自项目自己，PromptQuorum 没有测量过。',
          '**遥测。** 没有找到相关说明，因此两种情况都不作假设。',
          '**Docker。** [产品页面](https://opendataloader.org/dataloader)展示了容器方式，但 README 没有，也没有找到镜像。',
          '**操作系统。** 没有公布支持清单；仓库中大多数 CI 工作流在 Ubuntu 上运行，一个冒烟测试工作流还会在 Windows 和 macOS 上运行。',
          '**其他文件类型。** 核心部分不处理 Word、Excel、PowerPoint 和图片输入；README 仍把 Hancom Data Loader 标为“Coming Soon”。',
          '**维护方。** 核心部分的 README 没有提到任何公司；Accessure 的 README 和韩国媒体提到 Hancom，但项目没有说明由哪个法律主体维护核心部分。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可', '主要区别'],
        rows: [
          {
            '应用': '[Xberg](/zh/power-local-llm/xberg-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': 'Rust 引擎，还能读取 Office 文件、音频和网址；OpenDataLoader PDF 只读取 PDF',
          },
          {
            '应用': '[CocoIndex](/zh/power-local-llm/cocoindex-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / Apache 2.0',
            '主要区别': '让索引保持最新的管道框架；它需要像本工具这样的解析器，不能取代解析器',
          },
          {
            '应用': '[Unstructured](/zh/power-local-llm/unstructured-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费库 / Apache 2.0；云 API 为可选付费',
            '主要区别': 'Python ETL 库，将 PDF、DOCX、PPTX、HTML、电子邮件和图片读取为 JSON 元素；OpenDataLoader PDF 只读取 PDF',
          },
          {
            '应用': '[Nutrient](/zh/power-local-llm/nutrient-review)',
            '平台': 'iOS、Android、Mac、Windows、Linux、Web',
            '价格 / 许可': '付费 / 商业',
            '主要区别': '商业闭源 PDF SDK，用于编辑、签名、OCR 和数据提取；OpenDataLoader PDF 采用 Apache 2.0',
          },
          {
            '应用': '[Docling](/zh/power-local-llm/docling-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': 'Python 工具包，也能读取 DOCX 和 PPTX；其 docling-serve 可在此充当混合模式后端',
          },
        ],
        note: 'Docling 和 Nutrient 出现在项目自己的基准测试表中，这是本评测依赖的唯一对比。选择前，请在各工具自己的页面上确认其当前价格、许可证和支持平台。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '不写 Python 也能使用吗？',
            a: '可以。pip 包会安装一个命令行工具，另有 Node.js 和 Java SDK，但所有方式都要求机器上装有 Java 11 或更高版本。',
          },
          {
            q: '循环处理多个文件时，为什么每次调用都很慢？',
            a: 'README 称每次 `convert()` 调用都会启动一个 JVM 进程，因此建议在一次调用中传入多个文件或一个文件夹。',
          },
          {
            q: '能处理扫描版 PDF 吗？',
            a: '只能通过运行 OCR 的混合模式；默认模式不支持。',
          },
          {
            q: 'Hancom Data Loader 是同一款产品吗？',
            a: 'README 把它描述为一款独立的企业产品，仍标为“Coming Soon”，计划读取 DOCX、XLSX、PPTX、HWP 和图片，目标是 2026 年第二或第三季度。Hancom 的 SDK 网站有一个“Data Loader API”页面，可把 HWP 和 PDF 文件转换为结构化数据；PromptQuorum 没有核实它是否为同一产品，也没有核实其可用性或价格。',
          },
          {
            q: '如何把它加入 LangChain 管道？',
            a: '安装 `langchain-opendataloader-pdf`，使用其中的 `OpenDataLoaderPDFLoader`，如 README 所述。LlamaIndex（`opendataloader-pdf-llamaindex`）和 Haystack（`opendataloader-pdf-haystack`）也有对应软件包；PromptQuorum 没有运行过其中任何一个。',
          },
          {
            q: '自动标记 PDF 的功能现在怎么样了？',
            a: '2.6.0 版把带标签 PDF 的输出移到了 OpenDataLoader Accessure，这是一个独立的 Apache 2.0 项目；按其网站所述，标记和验证不保证符合 PDF/UA、WCAG、EN 301 549 或任何无障碍法规。',
          },
          {
            q: '如何读取扫描版的韩文、日文或中文 PDF？',
            a: '按 README 所述，数字版 PDF 开箱即用，扫描版需要混合模式并使用 `--force-ocr` 和 `--ocr-lang`，例如 `"ko,en"`；EasyOCR 的代码包括 `ko`、`ja`、`ch_sim` 和 `ch_tra`，README 建议用自己的页面比较各引擎。PromptQuorum 没有测试识别质量。',
          },
          {
            q: 'OpenDataLoader PDF 的 GitHub 仓库在哪里？',
            a: '核心解析器、SDK 和命令行工具在 [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)；无障碍自动标记位于独立的 [Accessure 仓库](https://github.com/opendataloader-project/opendataloader-pdf-accessure)，Python 包以 opendataloader-pdf 的名称发布在 PyPI 上。',
          },
          {
            q: '哪款开源 PDF 解析器能返回带边界框的文本？',
            a: '按 README 所述，OpenDataLoader PDF 的 JSON 输出为每个元素附带边界框；按文档所述，[Docling](/zh/power-local-llm/docling-review) 的输出也带有元素位置，两者都是开源的。PromptQuorum 没有测量边界框的准确度，因此这里只是列出选项，并非排名。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'OpenDataLoader PDF 是一个发布活跃、采用 Apache 2.0 的方案，可从 PDF 中提取带位置信息的结构化 Markdown 和 JSON，其默认模式在文档中被描述为完全本地运行。但另一方面，它在 pip 之前需要先装 Java，只读取 PDF，排名第一出自项目自己编写的基准测试且仅限混合模式，遥测和维护方均未说明，PromptQuorum 也没有测试过。它适合把 PDF 送入 RAG 并能接受终端配置的开发者；如果需要处理 PDF 以外的文件，请对比 [Xberg](/zh/power-local-llm/xberg-review)。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[OpenDataLoader 网站](https://opendataloader.org) — 产品概览、基准测试和企业版，读取于 2026 年 12 月 22 日。',
          '[GitHub 上的 OpenDataLoader PDF](https://github.com/opendataloader-project/opendataloader-pdf) — README、许可证、2.7.0 版本和仓库活跃度，读取于 2026 年 12 月 22 日。',
          '[PyPI 上的 opendataloader-pdf](https://pypi.org/project/opendataloader-pdf/) — 包版本 2.7.0 和 Python 要求，读取于 2026 年 12 月 22 日。',
          '[Python 快速入门](https://opendataloader.org/docs/quick-start-python) — 安装步骤及其所写的 Python 版本，读取于 2026 年 12 月 22 日。',
          '[基准测试方法](https://opendataloader.org/docs/benchmark) — 项目自己的分数如何得出，读取于 2026 年 12 月 22 日。',
          '[混合模式文档](https://opendataloader.org/docs/hybrid-mode) — 后端、数据流和离线使用建议，读取于 2026 年 12 月 22 日。',
          '[GitHub 上的 OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — 处理带标签 PDF 的独立项目的 README，读取于 2026 年 12 月 22 日。',
          '[Haystack 文档中的 OpenDataLoaderConverter](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — 软件包名称和本地处理，读取于 2026 年 12 月 22 日。',
          '[Byline Network](https://byline.network/2026/03/12-553/) 和 [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — 2026 年 3 月 12 日韩国媒体关于 Hancom 发布 2.0 版的报道，读取于 2026 年 12 月 22 日。',
          '[Nutrient：opendataloader-bench 基准测试](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — 语料、评分，以及竞品厂商自己的运行，读取于 2026 年 12 月 22 日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Xberg 评测](/zh/power-local-llm/xberg-review) — 支持多种文件类型的文档智能引擎。',
          '[CocoIndex 评测](/zh/power-local-llm/cocoindex-review) — 让 RAG 索引保持最新的框架。',
          '[Docling 评测](/zh/power-local-llm/docling-review) — 在本文中作为混合模式后端出现的开源文档解析器。',
          '[本地 PDF 解析器对比](/zh/power-local-llm/local-pdf-parsers-compared) — Docling、Marker、MinerU 与 OpenDataLoader PDF 并排比较。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenDataLoader PDF 评测：面向 RAG 的开源 PDF 解析器',
      description: 'OpenDataLoader PDF 评测：面向 RAG 管道的 Apache 2.0 PDF 解析器，输出 JSON、Markdown 和边界框。涵盖安装要求、本地与混合模式的数据流向、开发方的基准测试，以及资料未能证实的内容。',
      url: 'https://www.promptquorum.com/zh/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'zh',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: '正在为 RAG 和 LLM 管道评估开源 PDF 解析器的开发者',
      },
      about: [
        { '@type': 'Thing', name: 'OpenDataLoader PDF' },
        { '@type': 'Thing', name: 'PDF 解析' },
        { '@type': 'Thing', name: '检索增强生成' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/zh/power-local-llm/opendataloader-pdf-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首页', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/zh/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'OpenDataLoader PDF 评测', item: 'https://www.promptquorum.com/zh/power-local-llm/opendataloader-pdf-review' },
      ],
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-es.webp',
    title: 'Reseña de OpenDataLoader PDF: parser de PDF de código abierto para RAG',
    seoTitle: 'Reseña de OpenDataLoader PDF: parser de PDF abierto',
    intro: 'OpenDataLoader PDF es un analizador de código abierto que convierte archivos PDF en datos estructurados para pipelines de RAG y LLM. Es una biblioteca y una herramienta de línea de comandos, no una aplicación de escritorio ni un servicio alojado. Esta reseña se basa en [opendataloader.org](https://opendataloader.org), el [repositorio de GitHub](https://github.com/opendataloader-project/opendataloader-pdf) y PyPI, leídos el 22 de diciembre de 2026; PromptQuorum no lo ha instalado ni ejecutado.',
    metaDescription: 'Reseña de OpenDataLoader PDF: parser Apache 2.0 para RAG. Requiere Java 11+; según el README, el modo predeterminado es local. Benchmarks del fabricante.',
    twitterDescription: 'Reseña de OpenDataLoader PDF: un parser de PDF de código abierto para RAG. Qué se ejecuta en local, qué cambia el modo híbrido, qué requiere Java y qué dejan abierto las fuentes.',
    audience: 'Desarrolladores que crean pipelines de RAG o de LLM sobre PDF y quieren saber qué genera OpenDataLoader PDF, qué necesita para funcionar, cuán local es en realidad y qué afirmaciones son del propio fabricante.',
    readTime: '7 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de OpenDataLoader PDF',
    targetKeywords: [
      'reseña opendataloader pdf',
      'instalar opendataloader pdf',
      'opendataloader pdf modo híbrido',
      'parser de pdf para rag',
      'pdf a markdown para llm',
      'opendataloader vs docling',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF (versión 2.7.0) es un parser de código abierto (Apache 2.0) que convierte PDF en JSON con cuadros delimitadores, Markdown y HTML para pipelines de RAG.** Necesita Java 11 o posterior y un terminal, así que es una herramienta para desarrolladores, no una app.',
    quickAnswerTop: {
      es: {
        question: '¿OpenDataLoader PDF envía mis PDF a un servicio en la nube?',
        answer: 'No en su modo predeterminado: el README dice que procesa los archivos "100% en local", sin llamadas a la API ni transmisión de datos. Son afirmaciones del fabricante; PromptQuorum no ha inspeccionado el tráfico de red ni el código, y la telemetría no está documentada. El modo híbrido, que añade OCR y un mejor manejo de tablas, usa un backend aparte al que puedes apuntar a una dirección remota; en ese caso tus páginas van adonde lo indiques.',
        bullets: [
          'Entrada: solo archivos PDF; los archivos de Word, Excel y PowerPoint no se procesan.',
          'Salida: Markdown, JSON con cuadros delimitadores y niveles de encabezado, HTML o un PDF anotado.',
          'Repositorio: ' + st.es('opendataloader-pdf') + ' estrellas en GitHub.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: '¿Qué es OpenDataLoader PDF?',
        anchor: 'what-is-opendataloader-pdf',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Flujo de datos local e híbrido',
        anchor: 'privacy',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Benchmarks: las afirmaciones del fabricante',
        anchor: 'benchmarks',
      },
      {
        label: 'Licencia y precio',
        anchor: 'pricing',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenDataLoader PDF lee un PDF y devuelve su texto, tablas, encabezados y posiciones de elementos como datos estructurados que un pipeline de RAG o un modelo de lenguaje pueden aprovechar.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas desde Python, Node.js, Java o la línea de comandos sobre un PDF y genera un archivo Markdown o JSON que conserva encabezados, tablas y orden de lectura en lugar de un bloque de texto plano.',
          },
        ],
        items: [
          'Mantenimiento: la última versión, 2.7.0, se publicó el 17 de diciembre de 2026, el mismo día de la última actualización del repositorio (leído el 22 de diciembre de 2026), así que no se aplica ninguna advertencia de proyecto abandonado.',
          'Alcance: una biblioteca de análisis para desarrolladores, limitada a PDF de entrada; el etiquetado automático de accesibilidad de versiones anteriores ahora vive en un proyecto aparte, Accessure.',
          'Coste: las herramientas de código abierto son gratuitas con Apache 2.0; existe un nivel empresarial con precio a medida y sin tarifa publicada.',
          'Benchmarks: el puesto "n.º 1" es del propio proyecto y solo vale para el modo híbrido.',
          'Sin verificar: el proyecto no indica nada sobre telemetría, empaquetado en Docker ni lista de sistemas operativos.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio web del proyecto, el repositorio de GitHub, PyPI y la documentación del proyecto, leídos el 22 de diciembre de 2026. PromptQuorum no ha probado OpenDataLoader PDF, así que aquí no se evalúan la velocidad, la precisión ni el uso de memoria.',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: '¿Qué es OpenDataLoader PDF?',
        content: [
          '**OpenDataLoader PDF convierte PDF en datos listos para la IA: Markdown para dividir en fragmentos, JSON con cuadros delimitadores para citar fuentes, HTML o un PDF anotado.** Lee encabezados, tablas, listas y orden de lectura, y el JSON conserva los niveles de encabezado, las fuentes tipográficas y la posición de cada elemento. Se distribuye como biblioteca con SDK para Python, Node.js y Java y como herramienta de línea de comandos.',
          'El fabricante es la organización de GitHub opendataloader-project, y el pie del sitio dice "© 2026 OpenDataLoader". La página de inicio afirma que el trabajo de accesibilidad se desarrolló con Hancom y con Dual Lab, que la página describe como desarrolladora de veraPDF; no dice que Hancom fabrique el parser. Las fuentes no indican qué entidad jurídica mantiene el proyecto. Un producto empresarial aparte, Hancom Data Loader, figura en el README como "Coming Soon" y no forma parte del núcleo de código abierto.',
          'Desde la versión 2.6.0, el etiquetado automático de accesibilidad ya no forma parte de este paquete: según las notas de la versión, la salida de PDF etiquetados pasó a un proyecto aparte, [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure), con licencia Apache 2.0 y cuyo README dice que lo desarrolla Hancom junto con Dual Lab. El README del núcleo no nombra ninguna empresa; informes de prensa coreana del 12 de marzo de 2026 ([Byline Network](https://byline.network/2026/03/12-553/), [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)) describen a Hancom como la empresa que publicó OpenDataLoader PDF 2.0, algo que esta reseña trata como información de prensa y no como una declaración del proyecto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**OpenDataLoader PDF se instala desde un gestor de paquetes una vez que hay un entorno de ejecución de Java.** No hay instalador de escritorio ni ficha en una tienda de apps.',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Python (pip)',
            'Cómo conseguirlo': '`pip install -U opendataloader-pdf` ([PyPI](https://pypi.org/project/opendataloader-pdf/))',
          },
          {
            'Opción': 'Node.js',
            'Cómo conseguirlo': '`@opendataloader/pdf` en npm ([inicio rápido](https://opendataloader.org/docs/quick-start-nodejs))',
          },
          {
            'Opción': 'Java (Maven)',
            'Cómo conseguirlo': '`org.opendataloader:opendataloader-pdf-core` ([inicio rápido](https://opendataloader.org/docs/quick-start-java))',
          },
          {
            'Opción': 'Modo híbrido',
            'Cómo conseguirlo': '`pip install "opendataloader-pdf[hybrid]"`',
          },
          {
            'Opción': 'Archivo de la CLI',
            'Cómo conseguirlo': '`opendataloader-pdf-cli-2.7.0.zip` en [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[opendataloader.org](https://opendataloader.org)',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo conseguirlo': '[Política de privacidad](https://accounts.hancom.com/policy/privacy/current/en), enlazada desde el pie del sitio',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)',
          },
        ],
        note: 'Versión leída: 2.7.0, publicada el 17 de diciembre de 2026, que es también la fecha de la última actualización del proyecto (fuente: [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)). Hacen falta un terminal y un entorno de desarrollo: Java 11 o posterior debe estar en el PATH (compruébalo con `java -version`) y para la vía pip se necesita Python 3.11 o posterior, como indican por igual el README, PyPI y la guía de inicio de Python. El proyecto no publica una lista de sistemas operativos; PyPI marca el paquete como independiente del sistema. Según el README, la primera descarga del modelo en modo híbrido puede tardar minutos, y la página de la política de privacidad necesita JavaScript para mostrarse.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos local e híbrido',
        content: [
          '**En su modo predeterminado el parser se ejecuta en tu equipo: el README dice "100% locally" y "No API calls, no data transmission", y la [página del producto](https://opendataloader.org/dataloader) dice "No API keys, no cloud".** No hace falta GPU y no se publica ninguna cifra de RAM.',
          'El modo híbrido añade OCR, tratamiento de fórmulas y gráficos y mayor precisión en las tablas enviando las páginas difíciles a un backend de IA. Según el README, el asistente HybridServer de Python escucha en 127.0.0.1, mientras que la documentación indica 0.0.0.0 como dirección de enlace predeterminada del servidor independiente, así que fija `--host` tú mismo. Las descripciones de imágenes usan un modelo local SmolVLM-256M y la opción `--hybrid-url` acepta cualquier dirección. Si apuntas a un servidor remoto, tus páginas se envían allí y la frase "sin nube" ya no describe tu configuración.',
          'Según la [documentación del modo híbrido](https://opendataloader.org/docs/hybrid-mode), sin la opción `--hybrid` cada página la procesa el motor local de Java y nada sale del equipo. El único backend marcado como disponible es `docling-fast`, que usa un docling-serve local; los backends de Hancom, Azure y Google figuran como planificados. Para entornos aislados de la red, la página aconseja instalar las dependencias de antemano mientras haya conexión.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del fabricante, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada elemento de la lista procede del sitio web, del README o de PyPI; ninguno se ha probado aquí.**',
        ],
        items: [
          '**Análisis de diseño.** El algoritmo XY-Cut++ recupera el orden de lectura; las tablas se extraen, incluidas las celdas combinadas.',
          '**Citas.** Cada elemento del JSON lleva un cuadro delimitador, de modo que una respuesta puede remitir a un lugar de la página.',
          '**OCR.** Disponible solo en modo híbrido; el motor es EasyOCR por defecto, con RapidOCR, Tesseract, Apple Vision (solo macOS), NVIDIA Nemotron (Linux x86_64 con CUDA) y una selección automática como alternativas. El proyecto afirma admitir más de 80 idiomas, sin desglose por motor.',
          '**Códigos de idioma del OCR.** En modo híbrido el idioma del OCR se fija con `--ocr-lang`; el README cita códigos de EasyOCR como `ko`, `ja`, `ch_sim`, `ch_tra`, `de`, `fr` y `ar`, otros códigos para RapidOCR y Tesseract, y aconseja comparar los motores con tus propias páginas representativas.',
          '**Filtrado de seguridad para IA.** La página de seguridad para IA del proyecto describe filtros que eliminan el contenido oculto o situado fuera de la página antes de que el texto llegue a un modelo, y dice que algunos están activos por defecto. Según la [referencia de la CLI](https://opendataloader.org/docs/reference/cli-options), `--content-safety-off` los desactiva, `--filter-hidden-text` está desactivado por defecto y `--sanitize` (sustituye correos, teléfonos, IP, tarjetas de crédito y URL por marcadores) es opcional.',
          '**LangChain.** El paquete `langchain-opendataloader-pdf` ofrece un `OpenDataLoaderPDFLoader` y hay publicada una [guía de integración con RAG](https://opendataloader.org/docs/rag-integration).',
          '**Otras integraciones.** La [documentación de Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) incluye un `OpenDataLoaderConverter` en el paquete `opendataloader-pdf-haystack`, y la organización de GitHub del proyecto aloja `opendataloader-pdf-llamaindex`; ambos requieren Java 11 o posterior.',
          '**Etiquetas ya existentes.** El núcleo puede leer las etiquetas de PDF que ya están etiquetados (`--use-struct-tree`); el resultado depende de la calidad de esas etiquetas. Crear etiquetas y exportar a PDF/UA corresponde al proyecto aparte Accessure, cuyo sitio indica que el etiquetado y la validación no garantizan la conformidad con PDF/UA, WCAG ni EN 301 549.',
        ],
        note: 'El repositorio también incluye una carpeta con un servidor MCP (`python/opendataloader-pdf-mcp`) cuyo README indica `pip install opendataloader-pdf-mcp`; sin embargo, PyPI no tenía ningún paquete con ese nombre el 22 de diciembre de 2026, así que esta reseña no confirma ninguna vía de instalación.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks: las afirmaciones del fabricante',
        content: [
          '**La afirmación "#1 in benchmarks" de la página de inicio y del README procede de opendataloader-bench, el benchmark del propio proyecto, y vale solo para el modo híbrido.** El método se describe en la [página del benchmark](https://opendataloader.org/docs/benchmark); PromptQuorum no ha reproducido ninguna cifra.',
        ],
        items: [
          'Puntuación global: 0,907 en modo híbrido frente a 0,831 sin él.',
          'Precisión en tablas (TEDS): 0,928 en modo híbrido frente a 0,489 sin él.',
          'Detección de encabezados: Docling 0,824, híbrido 0,821, no híbrido 0,739, así que la afirmación no se cumple en todas las categorías.',
          'Velocidad por página: Nutrient 0,008 segundos, OpenDataLoader en local 0,015, híbrido 0,463; las preguntas frecuentes del README también dicen "60+ pages per second".',
          'Corpus y puntuación: según el README, el benchmark usa 200 PDF reales y la velocidad se midió en un Apple M4; según la [descripción de Nutrient](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/), fabricante de un producto competidor, la precisión de tablas (TEDS) se puntúa solo en 42 de los 200 documentos y la estructura de títulos en 107.',
          'Ejecución por un tercero: Nutrient, que vende un producto competidor, publicó su propia ejecución del benchmark en un Apple M3 Ultra con otras versiones y comunicó cifras distintas; PromptQuorum no ha reproducido ninguno de los dos conjuntos.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Licencia y precio',
        content: [
          '**El código tiene licencia Apache 2.0, según el [archivo LICENSE](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE) del repositorio; las versiones anteriores a la 2.0 usaban MPL 2.0.** La página de inicio presenta las herramientas de código abierto como gratuitas.',
          'La página de inicio menciona un nivel empresarial con «Custom pricing» basado en el Hancom Semantix Engine (OCR, diseño, tablas, gráficos, fórmulas y descripción de imágenes) y dice que el precio depende del volumen de documentos y del despliegue. Accessure tiene su propio nivel empresarial con exportación PDF/UA, validación y una herramienta de corrección; las consultas van por la [página de contacto](https://opendataloader.org/contact).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Quienes construyen RAG** y necesitan Markdown o JSON estructurado con posiciones a partir de PDF que ya tienen.',
          '**Equipos con un entorno de Java** que aceptan instalar un JDK antes de un paquete de Python.',
          '**Equipos de accesibilidad** que quieren leer las etiquetas de PDF existentes con el núcleo, o evaluar el proyecto aparte Accessure para etiquetar y comprobar con veraPDF.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Precisión y velocidad.** Todas las cifras son del proyecto; PromptQuorum no midió ninguna.',
          '**Telemetría.** No se encontró ninguna declaración, así que no se da por sentado nada en ningún sentido.',
          '**Docker.** La [página del producto](https://opendataloader.org/dataloader) muestra una vía con contenedor, pero el README no y no se encontró ninguna imagen.',
          '**Sistemas operativos.** No se publica una lista de compatibilidad; la mayoría de los flujos de CI del repositorio se ejecutan en Ubuntu y un flujo de pruebas de humo también corre en Windows y macOS.',
          '**Otros tipos de archivo.** El núcleo no procesa entradas Word, Excel, PowerPoint ni imágenes; el README sigue etiquetando Hancom Data Loader como «Coming Soon».',
          '**Mantenedor.** El README del núcleo no nombra ninguna empresa; el README de Accessure y la prensa coreana nombran a Hancom, pero el proyecto no dice qué entidad jurídica mantiene el núcleo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            App: '[Xberg](/es/power-local-llm/xberg-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Motor en Rust que además lee archivos de Office, audio y URL; OpenDataLoader PDF solo lee PDF',
          },
          {
            App: '[CocoIndex](/es/power-local-llm/cocoindex-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia principal': 'Framework de pipelines que mantiene un índice al día; necesita un parser como este y no lo sustituye',
          },
          {
            App: '[Unstructured](/es/power-local-llm/unstructured-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Biblioteca gratis / Apache 2.0; API en la nube de pago opcional',
            'Diferencia principal': 'Biblioteca ETL de Python que lee PDF, DOCX, PPTX, HTML, correos e imágenes y los convierte en elementos JSON; OpenDataLoader PDF solo lee PDF',
          },
          {
            App: '[Nutrient](/es/power-local-llm/nutrient-review)',
            Plataformas: 'iOS, Android, Mac, Windows, Linux, Web',
            'Precio / licencia': 'De pago / comercial',
            'Diferencia principal': 'SDK PDF comercial y de código cerrado para edición, firma, OCR y extracción de datos; OpenDataLoader PDF usa Apache 2.0',
          },
          {
            App: '[Docling](/es/power-local-llm/docling-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Kit de herramientas en Python que también lee DOCX y PPTX; su docling-serve puede ser aquí el backend híbrido',
          },
        ],
        note: 'Docling y Nutrient aparecen en la tabla de benchmarks del propio proyecto, que es la única comparación en la que se apoya esta reseña. Confirma el precio, la licencia y las plataformas actuales de cada herramienta en su propia ficha antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo usarlo sin escribir Python?',
            a: 'Sí. El paquete de pip instala una herramienta de línea de comandos y existen SDK para Node.js y Java, pero todas las vías necesitan Java 11 o posterior en el equipo.',
          },
          {
            q: '¿Por qué cada llamada va lenta cuando recorro archivos en un bucle?',
            a: 'El README dice que cada llamada a `convert()` inicia un proceso de JVM, por lo que recomienda pasar muchos archivos o una carpeta en una sola llamada.',
          },
          {
            q: '¿Funciona con PDF escaneados?',
            a: 'Solo mediante el modo híbrido, que ejecuta OCR; el modo predeterminado no lo hace.',
          },
          {
            q: '¿Hancom Data Loader es el mismo producto?',
            a: 'El README lo presenta como un producto empresarial aparte, todavía marcado «Coming Soon», previsto para leer DOCX, XLSX, PPTX, HWP e imágenes, con un objetivo del segundo o tercer trimestre de 2026. El sitio de SDK de Hancom tiene una página «Data Loader API» que convierte archivos HWP y PDF en datos estructurados; PromptQuorum no ha comprobado si es el mismo producto, ni su disponibilidad o precio.',
          },
          {
            q: '¿Cómo lo añado a un pipeline de LangChain?',
            a: 'Instala `langchain-opendataloader-pdf` y usa su `OpenDataLoaderPDFLoader`, como describe el README. También existen paquetes para LlamaIndex (`opendataloader-pdf-llamaindex`) y Haystack (`opendataloader-pdf-haystack`); PromptQuorum no ha ejecutado ninguno.',
          },
          {
            q: '¿Qué pasó con el etiquetado automático de PDF?',
            a: 'La versión 2.6.0 trasladó la salida de PDF etiquetados a OpenDataLoader Accessure, un proyecto aparte con Apache 2.0; según su sitio, el etiquetado y la validación no garantizan la conformidad con PDF/UA, WCAG, EN 301 549 ni con ninguna ley de accesibilidad.',
          },
          {
            q: '¿Cómo leo PDF escaneados en coreano, japonés o chino?',
            a: 'Según el README, los PDF digitales funcionan sin más, mientras que los escaneados necesitan el modo híbrido con `--force-ocr` y `--ocr-lang`, por ejemplo `"ko,en"`; los códigos de EasyOCR incluyen `ko`, `ja`, `ch_sim` y `ch_tra`, y el README aconseja comparar los motores con tus propias páginas. PromptQuorum no ha probado la calidad del reconocimiento.',
          },
          {
            q: '¿Dónde está el repositorio de GitHub de OpenDataLoader PDF?',
            a: 'El analizador del núcleo, los SDK y la CLI están en [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf); el etiquetado automático de accesibilidad está en el [repositorio de Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure), aparte, y el paquete de Python se publica en PyPI como opendataloader-pdf.',
          },
          {
            q: '¿Qué analizador de PDF de código abierto devuelve texto con cuadros delimitadores?',
            a: 'El JSON de OpenDataLoader PDF asigna un cuadro delimitador a cada elemento, según su README, y la salida de [Docling](/es/power-local-llm/docling-review) también incluye la posición de los elementos, según su documentación; ambos son de código abierto. PromptQuorum no ha medido la precisión de los cuadros, así que esto es una lista de opciones y no una clasificación.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'OpenDataLoader PDF es una forma Apache 2.0, con versiones publicadas de manera activa, de obtener Markdown y JSON estructurados con posiciones a partir de PDF, y su modo predeterminado está documentado como totalmente local. En contra, necesita Java antes que pip, solo lee PDF, queda primero en un benchmark escrito por el propio proyecto y solo en modo híbrido, no declara la telemetría ni quién lo mantiene, y PromptQuorum no lo ha probado. Encaja con desarrolladores que alimentan RAG con PDF y aceptan una configuración por terminal; para archivos que no sean PDF, compara [Xberg](/es/power-local-llm/xberg-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio web de OpenDataLoader](https://opendataloader.org) — resumen del producto, benchmarks y nivel empresarial, leído el 22 de diciembre de 2026.',
          '[OpenDataLoader PDF en GitHub](https://github.com/opendataloader-project/opendataloader-pdf) — README, licencia, versión 2.7.0 y actividad del repositorio, leído el 22 de diciembre de 2026.',
          '[opendataloader-pdf en PyPI](https://pypi.org/project/opendataloader-pdf/) — versión 2.7.0 del paquete y requisito de Python, leído el 22 de diciembre de 2026.',
          '[Inicio rápido de Python](https://opendataloader.org/docs/quick-start-python) — pasos de instalación y la versión de Python que indica, leído el 22 de diciembre de 2026.',
          '[Metodología del benchmark](https://opendataloader.org/docs/benchmark) — cómo se obtienen las puntuaciones del propio proyecto, leído el 22 de diciembre de 2026.',
          '[Documentación del modo híbrido](https://opendataloader.org/docs/hybrid-mode) — backends, flujo de datos y consejos para uso sin conexión, leído el 22 de diciembre de 2026.',
          '[OpenDataLoader Accessure en GitHub](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — README del proyecto aparte para PDF etiquetados, leído el 22 de diciembre de 2026.',
          '[OpenDataLoaderConverter en la documentación de Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — nombre del paquete y procesamiento local, leído el 22 de diciembre de 2026.',
          '[Byline Network](https://byline.network/2026/03/12-553/) y [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — informes de prensa coreana del 12 de marzo de 2026 sobre la publicación de la versión 2.0 por Hancom, leídos el 22 de diciembre de 2026.',
          '[Nutrient: el benchmark opendataloader-bench](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — corpus, puntuación y ejecución propia de un proveedor competidor, leído el 22 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Xberg](/es/power-local-llm/xberg-review) — un motor de inteligencia documental para muchos tipos de archivo.',
          '[Reseña de CocoIndex](/es/power-local-llm/cocoindex-review) — un framework que mantiene al día los índices de RAG.',
          '[Reseña de Docling](/es/power-local-llm/docling-review) — un analizador de documentos de código abierto que aparece aquí como backend del modo híbrido.',
          '[Analizadores de PDF locales comparados](/es/power-local-llm/local-pdf-parsers-compared) — Docling, Marker, MinerU y OpenDataLoader PDF lado a lado.',
          '[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA locales.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Reseña de OpenDataLoader PDF: parser de PDF de código abierto para RAG',
      description: 'Reseña de OpenDataLoader PDF: un parser de PDF Apache 2.0 para pipelines de RAG con JSON, Markdown y cuadros delimitadores. Requisitos de instalación, flujo de datos local e híbrido, benchmarks del fabricante y lo que las fuentes dejan sin confirmar.',
      url: 'https://www.promptquorum.com/es/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'es',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Desarrolladores que evalúan un parser de PDF de código abierto para pipelines de RAG y de LLM',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'OpenDataLoader PDF',
        },
        {
          '@type': 'Thing',
          name: 'Análisis de PDF',
        },
        {
          '@type': 'Thing',
          name: 'Generación aumentada por recuperación (RAG)',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/es/power-local-llm/opendataloader-pdf-review',
      },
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
          name: 'Reseña de OpenDataLoader PDF',
          item: 'https://www.promptquorum.com/es/power-local-llm/opendataloader-pdf-review',
        },
      ],
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-pt.webp',
    title: 'Análise do OpenDataLoader PDF: parser de PDF de código aberto para RAG',
    seoTitle: 'Análise do OpenDataLoader PDF: parser de PDF aberto',
    intro: 'OpenDataLoader PDF é um analisador de código aberto que converte arquivos PDF em dados estruturados para pipelines de RAG e LLM. É uma biblioteca e uma ferramenta de linha de comando, não um aplicativo de desktop nem um serviço hospedado. Esta análise se baseia em [opendataloader.org](https://opendataloader.org), no [repositório do GitHub](https://github.com/opendataloader-project/opendataloader-pdf) e no PyPI, lidos em 22 de dezembro de 2026; o PromptQuorum não o instalou nem o executou.',
    metaDescription: 'Análise do OpenDataLoader PDF: parser Apache 2.0 para RAG com JSON. Exige Java 11+; segundo o README, o modo padrão é local. Benchmarks do fabricante.',
    twitterDescription: 'Análise do OpenDataLoader PDF: um parser de PDF de código aberto para RAG. O que roda localmente, o que o modo híbrido muda, o que exige Java e o que as fontes deixam em aberto.',
    audience: 'Desenvolvedores que criam pipelines de RAG ou de LLM sobre PDFs e querem saber o que o OpenDataLoader PDF gera, o que ele precisa para rodar, o quanto ele é realmente local e quais afirmações são do próprio fabricante.',
    readTime: '7 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'análise do OpenDataLoader PDF',
    targetKeywords: [
      'análise opendataloader pdf',
      'instalar opendataloader pdf',
      'opendataloader pdf modo híbrido',
      'parser de pdf para rag',
      'pdf para markdown para llm',
      'opendataloader vs docling',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O OpenDataLoader PDF (versão 2.7.0) é um parser de código aberto (Apache 2.0) que converte PDFs em JSON com caixas delimitadoras, Markdown e HTML para pipelines de RAG.** Ele exige Java 11 ou superior e um terminal, então é uma ferramenta para desenvolvedores, não um aplicativo.',
    quickAnswerTop: {
      pt: {
        question: 'O OpenDataLoader PDF envia meus PDFs para um serviço na nuvem?',
        answer: 'Não no modo padrão: o README diz que ele processa os arquivos "100% localmente", sem chamadas de API e sem transmissão de dados. São afirmações do fabricante; o PromptQuorum não inspecionou o tráfego de rede nem o código, e a telemetria não está documentada. O modo híbrido, que acrescenta OCR e um tratamento melhor de tabelas, usa um backend separado que você pode apontar para um endereço remoto; nesse caso, suas páginas vão para onde você apontar.',
        bullets: [
          'Entrada: apenas arquivos PDF; arquivos do Word, Excel e PowerPoint não são processados.',
          'Saída: Markdown, JSON com caixas delimitadoras e níveis de título, HTML ou um PDF anotado.',
          'Repositório: ' + st.pt('opendataloader-pdf') + ' estrelas no GitHub.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'O que é o OpenDataLoader PDF?',
        anchor: 'what-is-opendataloader-pdf',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados local e híbrido',
        anchor: 'privacy',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Benchmarks: as afirmações do fabricante',
        anchor: 'benchmarks',
      },
      {
        label: 'Licença e preço',
        anchor: 'pricing',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O OpenDataLoader PDF lê um PDF e devolve seu texto, tabelas, títulos e posições dos elementos como dados estruturados que um pipeline de RAG ou um modelo de linguagem podem usar.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa a partir de Python, Node.js, Java ou da linha de comando sobre um PDF, e ele grava um arquivo Markdown ou JSON que mantém títulos, tabelas e ordem de leitura em vez de um bloco de texto corrido.',
          },
        ],
        items: [
          'Manutenção: a versão mais recente, 2.7.0, foi publicada em 17 de dezembro de 2026, no mesmo dia da última atualização do repositório (lido em 22 de dezembro de 2026); portanto não se aplica nenhum aviso de projeto abandonado.',
          'Escopo: uma biblioteca de análise para desenvolvedores, limitada a PDFs de entrada; a marcação automática de acessibilidade das versões anteriores agora fica em um projeto separado, o Accessure.',
          'Custo: as ferramentas de código aberto são gratuitas sob Apache 2.0; existe um nível empresarial com preço sob consulta e sem tabela de preços publicada.',
          'Benchmarks: o primeiro lugar ("#1") é do próprio projeto e vale apenas para o modo híbrido.',
          'Não verificado: o projeto não informa nada sobre telemetria, empacotamento em Docker nem a lista de sistemas operacionais.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site do projeto, no repositório do GitHub, no PyPI e na documentação do projeto, lidos em 22 de dezembro de 2026. O PromptQuorum não testou o OpenDataLoader PDF, então velocidade, precisão e uso de memória não são avaliados aqui.',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'O que é o OpenDataLoader PDF?',
        content: [
          '**O OpenDataLoader PDF transforma PDFs em dados prontos para IA: Markdown para dividir em trechos, JSON com caixas delimitadoras para citar fontes, HTML ou um PDF anotado.** Ele lê títulos, tabelas, listas e ordem de leitura, e o JSON mantém os níveis de título, as fontes tipográficas e a posição de cada elemento. É distribuído como biblioteca, com SDKs para Python, Node.js e Java, e como ferramenta de linha de comando.',
          'O fabricante é a organização do GitHub opendataloader-project, e o rodapé do site diz "© 2026 OpenDataLoader". A página inicial diz que o trabalho de acessibilidade foi desenvolvido com a Hancom e com a Dual Lab, que a página descreve como desenvolvedora do veraPDF; ela não diz que a Hancom fabrica o parser. As fontes não informam qual entidade jurídica mantém o projeto. Um produto empresarial separado, o Hancom Data Loader, aparece no README como "Coming Soon" e não faz parte do núcleo de código aberto.',
          'Desde a versão 2.6.0, a marcação automática de acessibilidade não faz mais parte deste pacote: segundo as notas de versão, a saída de PDFs marcados passou para um projeto separado, o [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure), sob Apache 2.0, cujo README diz que é desenvolvido pela Hancom com a Dual Lab. O README do núcleo não cita nenhuma empresa; reportagens da imprensa coreana de 12 de março de 2026 ([Byline Network](https://byline.network/2026/03/12-553/), [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)) descrevem a Hancom como a empresa que lançou o OpenDataLoader PDF 2.0, o que esta análise trata como relato da imprensa e não como declaração do projeto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O OpenDataLoader PDF é instalado a partir de um gerenciador de pacotes depois que um ambiente de execução do Java está instalado.** Não há instalador de desktop nem página em loja de aplicativos.',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Python (pip)',
            'Como obter': '`pip install -U opendataloader-pdf` ([PyPI](https://pypi.org/project/opendataloader-pdf/))',
          },
          {
            'Opção': 'Node.js',
            'Como obter': '`@opendataloader/pdf` no npm ([início rápido](https://opendataloader.org/docs/quick-start-nodejs))',
          },
          {
            'Opção': 'Java (Maven)',
            'Como obter': '`org.opendataloader:opendataloader-pdf-core` ([início rápido](https://opendataloader.org/docs/quick-start-java))',
          },
          {
            'Opção': 'Modo híbrido',
            'Como obter': '`pip install "opendataloader-pdf[hybrid]"`',
          },
          {
            'Opção': 'Arquivo da CLI',
            'Como obter': '`opendataloader-pdf-cli-2.7.0.zip` no [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[opendataloader.org](https://opendataloader.org)',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': '[Política de privacidade](https://accounts.hancom.com/policy/privacy/current/en), com link no rodapé do site',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)',
          },
        ],
        note: 'Versão lida: 2.7.0, publicada em 17 de dezembro de 2026, que também é a data da última atualização do projeto (fonte: [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)). São necessários um terminal e um ambiente de desenvolvimento: o Java 11 ou mais recente precisa estar no PATH (confira com `java -version`) e o Python 3.11 ou mais recente é exigido para o caminho via pip, como indicam o README, o PyPI e o guia de início rápido do Python. O projeto não publica uma lista de sistemas operacionais; o PyPI marca o pacote como independente de sistema. Segundo o README, o primeiro download do modelo no modo híbrido pode levar minutos, e a página da política de privacidade precisa de JavaScript para ser exibida.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados local e híbrido',
        content: [
          '**No modo padrão, o parser roda na sua máquina: o README diz "100% locally", "No API calls, no data transmission", e a [página do produto](https://opendataloader.org/dataloader) diz "No API keys, no cloud".** Não é necessária GPU, e nenhum valor de RAM é divulgado.',
          'O modo híbrido acrescenta OCR, tratamento de fórmulas e gráficos e maior precisão em tabelas, enviando as páginas difíceis para um backend de IA. Segundo o README, o auxiliar HybridServer do Python escuta em 127.0.0.1, enquanto a documentação indica 0.0.0.0 como endereço de escuta padrão do servidor independente; por isso defina `--host` você mesmo. As descrições de imagens usam um modelo local SmolVLM-256M e a opção `--hybrid-url` aceita qualquer endereço. Se você apontar para um servidor remoto, suas páginas são enviadas para lá e a frase "sem nuvem" deixa de descrever a sua configuração.',
          'Segundo a [documentação do modo híbrido](https://opendataloader.org/docs/hybrid-mode), sem a opção `--hybrid` cada página é processada pelo mecanismo Java local e nada sai da máquina. O único backend listado como disponível é o `docling-fast`, que usa um docling-serve local; os backends da Hancom, do Azure e do Google constam como planejados. Para ambientes isolados da rede, a página recomenda instalar as dependências antes, enquanto houver conexão.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do fabricante, não resultados de auditoria. O PromptQuorum não inspecionou o tráfego de rede nem o código.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item abaixo vem do site, do README ou do PyPI; nenhum foi testado aqui.**',
        ],
        items: [
          '**Análise de layout.** O algoritmo XY-Cut++ recupera a ordem de leitura; as tabelas são extraídas, inclusive com células mescladas.',
          '**Citações.** Cada elemento do JSON traz uma caixa delimitadora, de modo que uma resposta pode apontar de volta para um lugar da página.',
          '**OCR.** Disponível apenas no modo híbrido; o mecanismo padrão é o EasyOCR, com RapidOCR, Tesseract, Apple Vision (somente macOS), NVIDIA Nemotron (Linux x86_64 com CUDA) e uma escolha automática como alternativas. O projeto afirma suportar mais de 80 idiomas, sem detalhamento por mecanismo.',
          '**Códigos de idioma do OCR.** No modo híbrido, o idioma do OCR é definido com `--ocr-lang`; o README cita códigos do EasyOCR como `ko`, `ja`, `ch_sim`, `ch_tra`, `de`, `fr` e `ar`, outros códigos para RapidOCR e Tesseract, e recomenda comparar os mecanismos com suas próprias páginas representativas.',
          '**Filtragem de segurança para IA.** A página de segurança para IA do projeto descreve filtros que removem conteúdo oculto ou fora da página antes de o texto chegar a um modelo e diz que alguns ficam ativos por padrão. Segundo a [referência da CLI](https://opendataloader.org/docs/reference/cli-options), `--content-safety-off` os desliga, `--filter-hidden-text` vem desligado por padrão e `--sanitize` (troca e-mails, telefones, IPs, cartões de crédito e URLs por marcadores) é opcional.',
          '**LangChain.** O pacote `langchain-opendataloader-pdf` fornece um `OpenDataLoaderPDFLoader`, e há um [guia de integração com RAG](https://opendataloader.org/docs/rag-integration) publicado.',
          '**Outras integrações.** A [documentação do Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) lista um `OpenDataLoaderConverter` no pacote `opendataloader-pdf-haystack`, e a organização do projeto no GitHub hospeda o `opendataloader-pdf-llamaindex`; ambos exigem Java 11 ou mais recente.',
          '**Marcações já existentes.** O núcleo consegue ler as marcações de PDFs que já estão marcados (`--use-struct-tree`); o resultado depende da qualidade dessas marcações. Criar marcações e exportar para PDF/UA cabe ao projeto separado Accessure, cujo site diz que a marcação e a validação não garantem conformidade com PDF/UA, WCAG ou EN 301 549.',
        ],
        note: 'O repositório também tem uma pasta com um servidor MCP (`python/opendataloader-pdf-mcp`) cujo README indica `pip install opendataloader-pdf-mcp`; porém o PyPI não tinha nenhum pacote com esse nome em 22 de dezembro de 2026, então esta análise não confirma nenhum caminho de instalação.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'Benchmarks: as afirmações do fabricante',
        content: [
          '**A afirmação "#1 in benchmarks" da página inicial e do README vem do opendataloader-bench, o benchmark do próprio projeto, e vale apenas para o modo híbrido.** O método é descrito na [página do benchmark](https://opendataloader.org/docs/benchmark); o PromptQuorum não reproduziu nenhum número.',
        ],
        items: [
          'Pontuação geral: 0,907 no modo híbrido contra 0,831 sem ele.',
          'Precisão em tabelas (TEDS): 0,928 no modo híbrido contra 0,489 sem ele.',
          'Detecção de títulos: Docling 0,824, híbrido 0,821, não híbrido 0,739, então a afirmação não vale para todas as categorias.',
          'Velocidade por página: Nutrient 0,008 segundo, OpenDataLoader local 0,015, híbrido 0,463; o FAQ do README também diz "60+ pages per second".',
          'Corpus e pontuação: segundo o README, o benchmark usa 200 PDFs reais e a velocidade foi medida em um Apple M4; segundo a [descrição da Nutrient](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/), fabricante de um produto concorrente, a precisão de tabelas (TEDS) é pontuada em apenas 42 dos 200 documentos e a estrutura de títulos em 107.',
          'Execução por terceiros: a Nutrient, que vende um produto concorrente, publicou a própria execução do benchmark em um Apple M3 Ultra com outras versões e informou números diferentes; o PromptQuorum não reproduziu nenhum dos dois conjuntos.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'Licença e preço',
        content: [
          '**O código é licenciado sob Apache 2.0, segundo o [arquivo LICENSE](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE) do repositório; as versões anteriores à 2.0 usavam MPL 2.0.** A página inicial apresenta as ferramentas de código aberto como gratuitas.',
          'A página inicial menciona um nível empresarial com "Custom pricing" baseado no Hancom Semantix Engine (OCR, layout, tabelas, gráficos, fórmulas e descrição de imagens) e diz que o preço depende do volume de documentos e da implantação. O Accessure tem seu próprio nível empresarial, com exportação PDF/UA, validação e uma ferramenta de correção; os pedidos passam pela [página de contato](https://opendataloader.org/contact).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Quem constrói RAG** e precisa de Markdown ou JSON estruturado com posições a partir de PDFs que já possui.',
          '**Equipes com um ambiente Java** que aceitam instalar um JDK antes de um pacote Python.',
          '**Equipes de acessibilidade** que querem ler as marcações de PDFs existentes com o núcleo ou avaliar o projeto separado Accessure para marcação e verificações baseadas no veraPDF.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Precisão e velocidade.** Todos os números são do projeto; nenhum foi medido pelo PromptQuorum.',
          '**Telemetria.** Nenhuma declaração foi encontrada, então nada é presumido em nenhum sentido.',
          '**Docker.** A [página do produto](https://opendataloader.org/dataloader) mostra uma via com contêiner, mas o README não mostra e nenhuma imagem foi encontrada.',
          '**Sistemas operacionais.** Não há lista de suporte publicada; a maioria dos fluxos de CI do repositório roda no Ubuntu, e um fluxo de teste rápido também roda no Windows e no macOS.',
          '**Outros tipos de arquivo.** O núcleo não processa entradas Word, Excel, PowerPoint nem imagens; o README ainda marca o Hancom Data Loader como "Coming Soon".',
          '**Mantenedor.** O README do núcleo não cita nenhuma empresa; o README do Accessure e a imprensa coreana citam a Hancom, mas o projeto não diz qual entidade jurídica mantém o núcleo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: '[Xberg](/pt/power-local-llm/xberg-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Motor em Rust que também lê arquivos do Office, áudio e URLs; o OpenDataLoader PDF lê apenas PDFs',
          },
          {
            App: '[CocoIndex](/pt/power-local-llm/cocoindex-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Framework de pipelines que mantém um índice atualizado; precisa de um parser como este e não o substitui',
          },
          {
            App: '[Unstructured](/pt/power-local-llm/unstructured-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Biblioteca grátis / Apache 2.0; API em nuvem paga opcional',
            'Diferença principal': 'Biblioteca ETL Python que lê PDF, DOCX, PPTX, HTML, e-mails e imagens como elementos JSON; o OpenDataLoader PDF lê apenas PDFs',
          },
          {
            App: '[Nutrient](/pt/power-local-llm/nutrient-review)',
            Plataformas: 'iOS, Android, Mac, Windows, Linux, Web',
            'Preço / licença': 'Pago / comercial',
            'Diferença principal': 'SDK PDF comercial e de código fechado para edição, assinatura, OCR e extração de dados; o OpenDataLoader PDF usa Apache 2.0',
          },
          {
            App: '[Docling](/pt/power-local-llm/docling-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Kit de ferramentas em Python que também lê DOCX e PPTX; seu docling-serve pode ser aqui o backend híbrido',
          },
        ],
        note: 'Docling e Nutrient aparecem na tabela de benchmarks do próprio projeto, que é a única comparação em que esta análise se apoia. Confirme o preço, a licença e as plataformas atuais de cada ferramenta na página dela antes de escolher.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Posso usá-lo sem escrever Python?',
            a: 'Sim. O pacote do pip instala uma ferramenta de linha de comando, e existem SDKs para Node.js e Java, mas todas as vias exigem Java 11 ou superior na máquina.',
          },
          {
            q: 'Por que cada chamada fica lenta quando percorro arquivos em um laço?',
            a: 'O README diz que cada chamada a `convert()` inicia um processo da JVM, por isso recomenda passar vários arquivos ou uma pasta em uma única chamada.',
          },
          {
            q: 'Funciona com PDFs escaneados?',
            a: 'Somente pelo modo híbrido, que executa OCR; o modo padrão não faz isso.',
          },
          {
            q: 'O Hancom Data Loader é o mesmo produto?',
            a: 'O README o apresenta como um produto empresarial separado, ainda marcado como "Coming Soon", previsto para ler DOCX, XLSX, PPTX, HWP e imagens, com meta para o segundo ou terceiro trimestre de 2026. O site de SDK da Hancom tem uma página "Data Loader API" que converte arquivos HWP e PDF em dados estruturados; o PromptQuorum não verificou se é o mesmo produto, nem sua disponibilidade ou preço.',
          },
          {
            q: 'Como o adiciono a um pipeline do LangChain?',
            a: 'Instale `langchain-opendataloader-pdf` e use o `OpenDataLoaderPDFLoader`, como descreve o README. Também existem pacotes para LlamaIndex (`opendataloader-pdf-llamaindex`) e Haystack (`opendataloader-pdf-haystack`); o PromptQuorum não executou nenhum deles.',
          },
          {
            q: 'O que aconteceu com a marcação automática de PDF?',
            a: 'A versão 2.6.0 moveu a saída de PDFs marcados para o OpenDataLoader Accessure, um projeto separado sob Apache 2.0; segundo o site dele, a marcação e a validação não garantem conformidade com PDF/UA, WCAG, EN 301 549 nem com qualquer lei de acessibilidade.',
          },
          {
            q: 'Como leio PDFs digitalizados em coreano, japonês ou chinês?',
            a: 'Segundo o README, PDFs digitais funcionam de imediato, enquanto os digitalizados exigem o modo híbrido com `--force-ocr` e `--ocr-lang`, por exemplo `"ko,en"`; os códigos do EasyOCR incluem `ko`, `ja`, `ch_sim` e `ch_tra`, e o README recomenda comparar os mecanismos com suas próprias páginas. O PromptQuorum não testou a qualidade do reconhecimento.',
          },
          {
            q: 'Onde fica o repositório do OpenDataLoader PDF no GitHub?',
            a: 'O analisador do núcleo, os SDKs e a CLI ficam em [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf); a marcação automática de acessibilidade está no [repositório do Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure), separado, e o pacote Python é publicado no PyPI como opendataloader-pdf.',
          },
          {
            q: 'Qual analisador de PDF de código aberto devolve texto com caixas delimitadoras?',
            a: 'O JSON do OpenDataLoader PDF atribui uma caixa delimitadora a cada elemento, segundo o README, e a saída do [Docling](/pt/power-local-llm/docling-review) também traz a posição dos elementos, segundo a documentação; ambos são de código aberto. O PromptQuorum não mediu a precisão das caixas, então isto é uma lista de opções e não um ranking.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O OpenDataLoader PDF é uma forma Apache 2.0, com versões lançadas de maneira ativa, de obter Markdown e JSON estruturados com posições a partir de PDFs, e seu modo padrão está documentado como totalmente local. Em contrapartida, ele exige Java antes do pip, lê apenas PDFs, fica em primeiro lugar em um benchmark escrito pelo próprio projeto e só no modo híbrido, não declara a telemetria nem quem o mantém, e não foi testado pelo PromptQuorum. Serve para desenvolvedores que alimentam RAG com PDFs e aceitam uma configuração por terminal; para arquivos além de PDF, compare o [Xberg](/pt/power-local-llm/xberg-review).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do OpenDataLoader](https://opendataloader.org) — visão geral do produto, benchmarks e nível empresarial, lido em 22 de dezembro de 2026.',
          '[OpenDataLoader PDF no GitHub](https://github.com/opendataloader-project/opendataloader-pdf) — README, licença, versão 2.7.0 e atividade do repositório, lido em 22 de dezembro de 2026.',
          '[opendataloader-pdf no PyPI](https://pypi.org/project/opendataloader-pdf/) — versão 2.7.0 do pacote e requisito de Python, lido em 22 de dezembro de 2026.',
          '[Início rápido do Python](https://opendataloader.org/docs/quick-start-python) — passos de instalação e a versão de Python que ele indica, lido em 22 de dezembro de 2026.',
          '[Metodologia do benchmark](https://opendataloader.org/docs/benchmark) — como as pontuações do próprio projeto são produzidas, lido em 22 de dezembro de 2026.',
          '[Documentação do modo híbrido](https://opendataloader.org/docs/hybrid-mode) — backends, fluxo de dados e orientações para uso offline, lido em 22 de dezembro de 2026.',
          '[OpenDataLoader Accessure no GitHub](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — README do projeto separado para PDFs marcados, lido em 22 de dezembro de 2026.',
          '[OpenDataLoaderConverter na documentação do Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — nome do pacote e processamento local, lido em 22 de dezembro de 2026.',
          '[Byline Network](https://byline.network/2026/03/12-553/) e [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — reportagens da imprensa coreana de 12 de março de 2026 sobre o lançamento da versão 2.0 pela Hancom, lidas em 22 de dezembro de 2026.',
          '[Nutrient: o benchmark opendataloader-bench](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — corpus, pontuação e execução própria de um fornecedor concorrente, lido em 22 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Xberg](/pt/power-local-llm/xberg-review) — um mecanismo de inteligência documental para muitos tipos de arquivo.',
          '[Análise do CocoIndex](/pt/power-local-llm/cocoindex-review) — um framework que mantém atualizados os índices de RAG.',
          '[Análise do Docling](/pt/power-local-llm/docling-review) — um analisador de documentos de código aberto que aparece aqui como backend do modo híbrido.',
          '[Analisadores de PDF locais comparados](/pt/power-local-llm/local-pdf-parsers-compared) — Docling, Marker, MinerU e OpenDataLoader PDF lado a lado.',
          '[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Análise do OpenDataLoader PDF: parser de PDF de código aberto para RAG',
      description: 'Análise do OpenDataLoader PDF: um parser de PDF Apache 2.0 para pipelines de RAG com JSON, Markdown e caixas delimitadoras. Requisitos de instalação, fluxo de dados local e híbrido, benchmarks do fabricante e o que as fontes deixam sem confirmação.',
      url: 'https://www.promptquorum.com/pt/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'pt-BR',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Desenvolvedores que avaliam um parser de PDF de código aberto para pipelines de RAG e de LLM',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'OpenDataLoader PDF',
        },
        {
          '@type': 'Thing',
          name: 'Análise de PDF',
        },
        {
          '@type': 'Thing',
          name: 'Geração aumentada por recuperação (RAG)',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/pt/power-local-llm/opendataloader-pdf-review',
      },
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
          name: 'Análise do OpenDataLoader PDF',
          item: 'https://www.promptquorum.com/pt/power-local-llm/opendataloader-pdf-review',
        },
      ],
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-ar.webp',
    title: 'مراجعة OpenDataLoader PDF: محلّل PDF مفتوح المصدر لـ RAG',
    seoTitle: 'مراجعة OpenDataLoader PDF: محلّل PDF مفتوح المصدر',
    intro: 'OpenDataLoader PDF محلّل مفتوح المصدر يحوّل ملفات PDF إلى بيانات منظمة لخطوط RAG وLLM. وهو مكتبة وأداة سطر أوامر، وليس تطبيق سطح مكتب ولا خدمة مستضافة. تستند هذه المراجعة إلى [opendataloader.org](https://opendataloader.org) و[مستودع GitHub](https://github.com/opendataloader-project/opendataloader-pdf) وPyPI، وقد قُرئت في 22 ديسمبر 2026؛ ولم تثبّته PromptQuorum ولم تشغّله.',
    metaDescription: 'مراجعة OpenDataLoader PDF: محلّل PDF بترخيص Apache 2.0 لـ RAG. يحتاج Java 11+؛ وفق README يعمل الوضع الافتراضي محليًا. القياسات من المطوّر.',
    twitterDescription: 'مراجعة OpenDataLoader PDF: محلّل PDF مفتوح المصدر لـ RAG. ما يعمل محليًا، وما يغيّره الوضع الهجين، وما يحتاج إلى Java، وما تتركه المصادر مفتوحًا.',
    audience: 'مطورون يبنون خطوط RAG أو LLM فوق ملفات PDF ويريدون معرفة ما يخرجه OpenDataLoader PDF، وما يحتاجه للعمل، ومدى محليته فعلًا، وأي الادعاءات من المشروع نفسه.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة OpenDataLoader PDF',
    targetKeywords: [
      'مراجعة opendataloader pdf',
      'تثبيت opendataloader pdf',
      'الوضع الهجين opendataloader pdf',
      'محلل pdf لـ rag',
      'تحويل pdf إلى markdown لـ llm',
      'opendataloader مقابل docling',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF (الإصدار 2.7.0) محلّل مفتوح المصدر بترخيص Apache 2.0 يحوّل ملفات PDF إلى JSON مع مربعات إحاطة وMarkdown وHTML لخطوط RAG.** يحتاج إلى Java 11 أو أحدث وإلى طرفية، لذا فهو أداة للمطورين وليس تطبيقًا.',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل OpenDataLoader PDF ملفات PDF الخاصة بي إلى خدمة سحابية؟',
        answer: 'ليس في وضعه الافتراضي: يقول README إنه يعالج الملفات "100% محليًا" دون استدعاءات API ودون نقل بيانات. هذه تصريحات الجهة المطوِّرة؛ ولم تفحص PromptQuorum حركة الشبكة ولا الشيفرة، كما أن القياس عن بُعد غير موثّق. أما الوضع الهجين، الذي يضيف OCR ومعالجة أفضل للجداول، فيستخدم خلفية منفصلة يمكنك توجيهها إلى عنوان بعيد، وعندها تذهب صفحاتك إلى حيث توجّهها.',
        bullets: [
          'المدخلات: ملفات PDF فقط؛ ولا تُعالَج ملفات Word وExcel وPowerPoint.',
          'المخرجات: Markdown، أو JSON مع مربعات الإحاطة ومستويات العناوين، أو HTML، أو ملف PDF موضَّح بتعليقات.',
          'المستودع: ' + st.ar('opendataloader-pdf') + ' نجمة على GitHub.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: 'إجابة سريعة', anchor: 'quick-answer' },
      { label: 'ما هو OpenDataLoader PDF؟', anchor: 'what-is-opendataloader-pdf' },
      { label: 'كيف تحصل عليه', anchor: 'get-it' },
      { label: 'تدفق البيانات المحلي والهجين', anchor: 'privacy' },
      { label: 'الميزات التي أكدتها المصادر', anchor: 'key-features' },
      { label: 'القياسات: ادعاءات المطوّر', anchor: 'benchmarks' },
      { label: 'الترخيص والتسعير', anchor: 'pricing' },
      { label: 'لمن يناسب', anchor: 'who-should-use' },
      { label: 'ما لم نتمكن من التحقق منه', anchor: 'who-should-not-use' },
      { label: 'المنافسون والبدائل', anchor: 'vs-alternatives' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'الخلاصة', anchor: 'verdict' },
      { label: 'المصادر', anchor: 'sources' },
      { label: 'قراءات ذات صلة', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يقرأ OpenDataLoader PDF ملف PDF ويعيد نصه وجداوله وعناوينه ومواضع عناصره كبيانات منظمة يمكن لخط RAG أو لنموذج لغوي استخدامها.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله من Python أو Node.js أو Java أو سطر الأوامر على ملف PDF، فيكتب ملف Markdown أو JSON يحافظ على العناوين والجداول وترتيب القراءة بدل كتلة نص مسطحة.',
          },
        ],
        items: [
          'الصيانة: صدر أحدث إصدار، 2.7.0، في 17 ديسمبر 2026، وهو اليوم نفسه لآخر تحديث للمستودع (قُرئ في 22 ديسمبر 2026)، فلا ينطبق تحذير المشروع المهجور.',
          'النطاق: مكتبة تحليل للمطورين، تقتصر مدخلاتها على PDF؛ أما الوسم التلقائي لإمكانية الوصول الذي كان في الإصدارات الأقدم فقد انتقل إلى مشروع منفصل اسمه Accessure.',
          'التكلفة: الأدوات المفتوحة المصدر مجانية بموجب Apache 2.0؛ وتوجد فئة للمؤسسات بتسعير حسب الطلب وبلا قائمة أسعار منشورة.',
          'القياسات: ترتيب "#1" يخص المشروع نفسه، ويصح في الوضع الهجين فقط.',
          'غير متحقق منه: القياس عن بُعد وحزمة Docker وقائمة أنظمة التشغيل لا يذكرها المشروع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى موقع المشروع ومستودع GitHub وPyPI ووثائق المشروع، وقد قُرئت في 22 ديسمبر 2026. لم تختبر PromptQuorum أداة OpenDataLoader PDF، لذا لا تُقيَّم هنا السرعة ولا الدقة ولا استهلاك الذاكرة.',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'ما هو OpenDataLoader PDF؟',
        content: [
          '**يحوّل OpenDataLoader PDF ملفات PDF إلى بيانات جاهزة للذكاء الاصطناعي: Markdown للتقسيم، وJSON مع مربعات إحاطة للاستشهاد بالمصادر، وHTML، أو ملف PDF موضَّح بتعليقات.** يقرأ العناوين والجداول والقوائم وترتيب القراءة، ويحتفظ JSON بمستويات العناوين والخطوط وموضع كل عنصر. ويأتي كمكتبة مع حزم SDK لـ Python وNode.js وJava وأداة سطر أوامر.',
          'الجهة المطوِّرة هي منظمة GitHub باسم opendataloader-project، ويرد في تذييل الموقع "© 2026 OpenDataLoader". وتقول الصفحة الرئيسية إن عمل إمكانية الوصول طُوّر مع Hancom ومع Dual Lab التي تصفها الصفحة الرئيسية بأنها من مطوّري veraPDF؛ ولا تقول إن Hancom هي التي تصنع المحلّل. ولا تسمّي المصادر الكيان القانوني الذي يصون المشروع. أما المنتج المؤسسي المنفصل Hancom Data Loader فمدرج في README بعبارة "قريبًا" وليس جزءًا من النواة مفتوحة المصدر.',
          'منذ الإصدار 2.6.0 لم يعد الوسم التلقائي لإمكانية الوصول جزءًا من هذه الحزمة: فبحسب ملاحظات الإصدار انتقل إخراج ملفات PDF الموسومة إلى مشروع منفصل هو [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure)، وهو بترخيص Apache 2.0 وينص ملف README الخاص به على أن Hancom تطوّره مع Dual Lab. أما README الخاص بالنواة فلا يذكر أي شركة؛ وتصف تقارير صحفية كورية بتاريخ 12 مارس 2026 ([Byline Network](https://byline.network/2026/03/12-553/) و[Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766)) شركة Hancom بأنها التي أصدرت OpenDataLoader PDF 2.0، وتتعامل هذه المراجعة مع ذلك على أنه تقرير صحفي لا بيان من المشروع.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت OpenDataLoader PDF من مدير حزم بعد توفر بيئة تشغيل Java.** لا يوجد مثبّت لسطح المكتب ولا صفحة في متجر تطبيقات.',
        ],
        columns: ['الخيار', 'مصدر الحصول عليه'],
        rows: [
          { 'الخيار': 'Python (pip)', 'مصدر الحصول عليه': '`pip install -U opendataloader-pdf` ([PyPI](https://pypi.org/project/opendataloader-pdf/))' },
          { 'الخيار': 'Node.js', 'مصدر الحصول عليه': '`@opendataloader/pdf` على npm، وفق [البدء السريع لـ Node.js](https://opendataloader.org/docs/quick-start-nodejs)' },
          { 'الخيار': 'Java (Maven)', 'مصدر الحصول عليه': '`org.opendataloader:opendataloader-pdf-core` ([البدء السريع](https://opendataloader.org/docs/quick-start-java))' },
          { 'الخيار': 'الوضع الهجين', 'مصدر الحصول عليه': '`pip install "opendataloader-pdf[hybrid]"`' },
          { 'الخيار': 'أرشيف CLI', 'مصدر الحصول عليه': '`opendataloader-pdf-cli-2.7.0.zip` على [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)' },
          { 'الخيار': 'الموقع الرسمي', 'مصدر الحصول عليه': '[opendataloader.org](https://opendataloader.org)' },
          { 'الخيار': 'سياسة الخصوصية', 'مصدر الحصول عليه': '[سياسة الخصوصية](https://accounts.hancom.com/policy/privacy/current/en)، المرتبطة من تذييل الموقع' },
          { 'الخيار': 'الشيفرة المصدرية', 'مصدر الحصول عليه': '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)' },
        ],
        note: 'الإصدار المقروء: 2.7.0، نُشر في 17 ديسمبر 2026، وهو أيضًا تاريخ آخر تحديث للمشروع (المصدر: [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)). يلزم طرفية وبيئة تطوير: يجب أن يكون Java 11 أو أحدث في PATH (تحقق بالأمر `java -version`)، ويلزم Python 3.11 أو أحدث لمسار pip، كما يذكر README وPyPI ودليل البدء السريع لـ Python على حد سواء. لا ينشر المشروع قائمة بأنظمة التشغيل؛ ويصنّف PyPI الحزمة على أنها مستقلة عن نظام التشغيل. يقول README إن أول تنزيل للنموذج في الوضع الهجين قد يستغرق دقائق، وإن صفحة سياسة الخصوصية تحتاج إلى JavaScript لتُعرض.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات المحلي والهجين',
        content: [
          '**في وضعه الافتراضي يعمل المحلّل على جهازك: يقول README "100% locally" و"No API calls, no data transmission"، وتقول [صفحة المنتج](https://opendataloader.org/dataloader) "No API keys, no cloud".** لا يلزم GPU، ولا يُنشر رقم لـ RAM.',
          'يضيف الوضع الهجين OCR ومعالجة المعادلات والمخططات ودقة أفضل للجداول بإرسال الصفحات الصعبة إلى خلفية ذكاء اصطناعي. بحسب README تستمع أداة HybridServer المساعدة في Python على 127.0.0.1، بينما تذكر الوثائق 0.0.0.0 عنوان ربط افتراضيًا للخادم المستقل، لذا حدّد `--host` بنفسك. ووصف الصور يستخدم نموذج SmolVLM-256M محليًا، والخيار `--hybrid-url` يقبل أي عنوان. وإذا وجّهته إلى خادم بعيد فستُرسل صفحاتك إليه، ولن تصف عبارة "لا سحابة" إعدادك.',
          'بحسب [وثائق الوضع الهجين](https://opendataloader.org/docs/hybrid-mode)، فإن كل صفحة من دون الخيار `--hybrid` يعالجها محرك Java المحلي ولا يغادر شيء الجهاز. والواجهة الخلفية الوحيدة المدرجة على أنها متاحة هي `docling-fast` التي تستخدم docling-serve محليًا، أما واجهات Hancom وAzure وGoogle فمدرجة على أنها مخطط لها. وللبيئات المعزولة عن الشبكة توصي الصفحة بتثبيت الاعتماديات مسبقًا أثناء توفر الاتصال.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات الجهة المطوِّرة وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة ولا الشيفرة.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: 'الميزات التي أكدتها المصادر',
        content: [
          '**كل بند أدناه مأخوذ من الموقع أو README أو PyPI؛ ولم يُختبر أي منها هنا.**',
        ],
        items: [
          '**تحليل التخطيط.** تستعيد خوارزمية XY-Cut++ ترتيب القراءة؛ وتُستخرج الجداول بما فيها الخلايا المدموجة.',
          '**الاستشهادات.** يحمل كل عنصر في JSON مربع إحاطة، فيمكن لإجابة ما أن تشير إلى موضع في الصفحة.',
          '**OCR.** متاح في الوضع الهجين فقط؛ والمحرك الافتراضي EasyOCR، ومن البدائل RapidOCR وTesseract وApple Vision (على macOS فقط) وNVIDIA Nemotron (على Linux x86_64 مع CUDA) واختيار تلقائي. ويزعم المشروع دعم أكثر من 80 لغة دون تفصيل لكل محرك.',
          '**رموز لغات OCR.** في الوضع الهجين تُحدَّد لغة OCR بالخيار `--ocr-lang`؛ ويذكر README رموز EasyOCR مثل `ko` و`ja` و`ch_sim` و`ch_tra` و`de` و`fr` و`ar`، ورموزًا أخرى لـ RapidOCR وTesseract، وينصح بمقارنة المحركات على صفحات تمثّل عملك.',
          '**مرشحات أمان الذكاء الاصطناعي.** تصف صفحة أمان الذكاء الاصطناعي في المشروع مرشحات تزيل المحتوى المخفي أو الواقع خارج الصفحة قبل وصول النص إلى نموذج، وتذكر أن بعضها يعمل افتراضيًا. وبحسب [مرجع واجهة سطر الأوامر](https://opendataloader.org/docs/reference/cli-options) يعطّلها الخيار `--content-safety-off`، والخيار `--filter-hidden-text` متوقف افتراضيًا، أما `--sanitize` (يستبدل عناوين البريد وأرقام الهاتف وعناوين IP وبطاقات الائتمان والروابط بعلامات نائبة) فاختياري.',
          '**LangChain.** توفّر الحزمة `langchain-opendataloader-pdf` محمّلًا باسم `OpenDataLoaderPDFLoader`، ويوجد [دليل تكامل RAG](https://opendataloader.org/docs/rag-integration) منشور.',
          '**تكاملات أخرى.** تدرج [وثائق Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) المكوّن `OpenDataLoaderConverter` في الحزمة `opendataloader-pdf-haystack`، وتستضيف مؤسسة المشروع على GitHub الحزمة `opendataloader-pdf-llamaindex`؛ وكلتاهما تحتاج إلى Java 11 أو أحدث.',
          '**الوسوم الموجودة أصلًا.** تستطيع النواة قراءة وسوم ملفات PDF الموسومة مسبقًا (`--use-struct-tree`)، وتتوقف النتيجة على جودة تلك الوسوم. أما إنشاء الوسوم وتصدير PDF/UA فيتبعان مشروع Accessure المنفصل، الذي يذكر موقعه أن الوسم والتحقق لا يضمنان الامتثال لـ PDF/UA أو WCAG أو EN 301 549.',
        ],
        note: 'يحتوي المستودع أيضًا على مجلد لخادم MCP (`python/opendataloader-pdf-mcp`) يذكر README الخاص به الأمر `pip install opendataloader-pdf-mcp`؛ لكن PyPI لم تكن فيه حزمة بهذا الاسم في 22 ديسمبر 2026، لذلك لا تؤكد هذه المراجعة أي طريقة تثبيت.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: 'القياسات: ادعاءات المطوّر',
        content: [
          '**ادعاء "#1 in benchmarks" على الصفحة الرئيسية وفي README مصدره opendataloader-bench الخاص بالمشروع نفسه، وينطبق على الوضع الهجين فقط.** وتُوصف المنهجية في [صفحة القياس](https://opendataloader.org/docs/benchmark)؛ ولم تعِد PromptQuorum إنتاج أي رقم.',
        ],
        items: [
          'الدرجة الإجمالية: 0.907 في الوضع الهجين مقابل 0.831 بدونه.',
          'دقة الجداول (TEDS): 0.928 في الوضع الهجين مقابل 0.489 بدونه.',
          'اكتشاف العناوين: Docling 0.824، والوضع الهجين 0.821، وغير الهجين 0.739، فالادعاء لا يصح في كل فئة.',
          'السرعة لكل صفحة: Nutrient 0.008 ثانية، وOpenDataLoader محليًا 0.015، والوضع الهجين 0.463؛ ويقول قسم الأسئلة الشائعة في README أيضًا "60+ pages per second".',
          'المجموعة وطريقة التقييم: يذكر README أن الاختبار يستخدم 200 ملف PDF من الواقع وأن السرعة قيست على Apple M4؛ وتذكر [وصف Nutrient](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/)، وهي شركة تبيع منتجًا منافسًا، أن دقة الجداول (TEDS) تُقيَّم على 42 فقط من أصل 200 مستند، وبنية العناوين على 107.',
          'تشغيل من طرف ثالث: نشرت Nutrient، التي تبيع منتجًا منافسًا، نتيجة تشغيلها الخاص للاختبار على Apple M3 Ultra بإصدارات أخرى وأبلغت عن أرقام مختلفة؛ ولم تعِد PromptQuorum إنتاج أي من المجموعتين.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: 'الترخيص والتسعير',
        content: [
          '**الشيفرة مرخّصة بموجب Apache 2.0 بحسب [ملف LICENSE](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE) في المستودع؛ أما الإصدارات السابقة للإصدار 2.0 فكانت بترخيص MPL 2.0.** وتعرض الصفحة الرئيسية الأدوات المفتوحة المصدر على أنها مجانية.',
          'تذكر الصفحة الرئيسية فئة للمؤسسات بـ«Custom pricing» مبنية على Hancom Semantix Engine (OCR والتخطيط والجداول والمخططات والمعادلات ووصف الصور)، وتقول إن السعر يعتمد على حجم المستندات وطريقة النشر. ولدى Accessure فئة مؤسسات خاصة به تتضمن تصدير PDF/UA والتحقق وأداة إصلاح؛ وتُرسل الطلبات عبر [صفحة التواصل](https://opendataloader.org/contact).',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**بُناة RAG** الذين يحتاجون Markdown أو JSON منظمًا مع المواضع من ملفات PDF التي يملكونها بالفعل.',
          '**الفرق التي لديها بيئة Java** وتقبل تثبيت JDK قبل حزمة Python.',
          '**فرق إمكانية الوصول** التي تريد قراءة وسوم ملفات PDF الموجودة بالنواة، أو تقييم مشروع Accessure المنفصل للوسم والفحص المعتمد على veraPDF.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الدقة والسرعة.** كل الأرقام من المشروع؛ ولم تقِس PromptQuorum أيًّا منها.',
          '**القياس عن بُعد.** لم يُعثر على أي تصريح، فلا يُفترض شيء في أي اتجاه.',
          '**Docker.** تعرض [صفحة المنتج](https://opendataloader.org/dataloader) مسار حاوية، لكن README لا يذكره ولم يُعثر على صورة.',
          '**أنظمة التشغيل.** لا تُنشر قائمة دعم؛ ومعظم مسارات CI في المستودع تعمل على Ubuntu، ويعمل مسار اختبار سريع واحد أيضًا على Windows وmacOS.',
          '**أنواع الملفات الأخرى.** لا تعالج النواة مدخلات Word وExcel وPowerPoint والصور؛ ولا يزال README يصنّف Hancom Data Loader على أنه «Coming Soon».',
          '**الجهة المسؤولة عن الصيانة.** لا يذكر README الخاص بالنواة أي شركة؛ ويذكر README الخاص بـ Accessure والصحافة الكورية شركة Hancom، لكن المشروع لا يبيّن أي كيان قانوني يصون النواة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الرئيسي'],
        rows: [
          {
            'التطبيق': '[Xberg](/ar/power-local-llm/xberg-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'محرك Rust يقرأ أيضًا ملفات Office والصوت وعناوين URL؛ بينما يقرأ OpenDataLoader PDF ملفات PDF فقط',
          },
          {
            'التطبيق': '[CocoIndex](/ar/power-local-llm/cocoindex-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'إطار خطوط معالجة يُبقي الفهرس محدّثًا؛ ويحتاج إلى محلّل مثل هذا ولا يحل محله',
          },
          {
            'التطبيق': '[Unstructured](/ar/power-local-llm/unstructured-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مكتبة مجانية / Apache 2.0؛ واجهة سحابية مدفوعة اختيارية',
            'الفرق الرئيسي': 'مكتبة Python ETL تقرأ PDF وDOCX وPPTX وHTML والبريد الإلكتروني والصور إلى عناصر JSON؛ بينما يقرأ OpenDataLoader PDF ملفات PDF فقط',
          },
          {
            'التطبيق': '[Nutrient](/ar/power-local-llm/nutrient-review)',
            'المنصات': 'iOS وAndroid وMac وWindows وLinux وWeb',
            'السعر / الترخيص': 'مدفوع / تجاري',
            'الفرق الرئيسي': 'SDK PDF تجاري مغلق المصدر للتحرير والتوقيع وOCR واستخراج البيانات؛ أما OpenDataLoader PDF فبترخيص Apache 2.0',
          },
          {
            'التطبيق': '[Docling](/ar/power-local-llm/docling-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'حزمة أدوات بلغة Python تقرأ DOCX وPPTX أيضًا؛ ويمكن لـ docling-serve فيها أن يكون الواجهة الخلفية الهجينة هنا',
          },
        ],
        note: 'يظهر Docling وNutrient في جدول القياس الخاص بالمشروع، وهو المقارنة الوحيدة التي تعتمد عليها هذه المراجعة. تأكد من السعر والترخيص والمنصات الحالية لكل أداة في صفحتها الخاصة قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني استخدامه دون كتابة Python؟',
            a: 'نعم. تثبّت حزمة pip أداة سطر أوامر، وتوجد حزم SDK لـ Node.js وJava، لكن كل المسارات تتطلب Java 11 أو أحدث على الجهاز.',
          },
          {
            q: 'لماذا يكون كل استدعاء بطيئًا عند المرور على الملفات في حلقة؟',
            a: 'يقول README إن كل استدعاء لـ `convert()` يبدأ عملية JVM، لذا يوصي بتمرير ملفات كثيرة أو مجلد كامل في استدعاء واحد.',
          },
          {
            q: 'هل يعمل مع ملفات PDF الممسوحة ضوئيًا؟',
            a: 'عبر الوضع الهجين فقط، الذي يشغّل OCR؛ ولا يفعل الوضع الافتراضي ذلك.',
          },
          {
            q: 'هل Hancom Data Loader هو المنتج نفسه؟',
            a: 'يعرضه README منتجًا منفصلًا للمؤسسات لا يزال موسومًا «Coming Soon»، ومخططًا أن يقرأ DOCX وXLSX وPPTX وHWP والصور، بهدف الربع الثاني أو الثالث من 2026. ولدى موقع SDK التابع لـ Hancom صفحة «Data Loader API» تحوّل ملفات HWP وPDF إلى بيانات منظمة؛ ولم تتحقق PromptQuorum من كونه المنتج نفسه ولا من توفره أو سعره.',
          },
          {
            q: 'كيف أضيفه إلى خط LangChain؟',
            a: 'ثبّت `langchain-opendataloader-pdf` واستخدم `OpenDataLoaderPDFLoader` كما يصف README. وتوجد أيضًا حزم لـ LlamaIndex (`opendataloader-pdf-llamaindex`) وHaystack (`opendataloader-pdf-haystack`)؛ ولم تشغّل PromptQuorum أيًّا منها.',
          },
          {
            q: 'ماذا حدث للوسم التلقائي لملفات PDF؟',
            a: 'نقل الإصدار 2.6.0 إخراج ملفات PDF الموسومة إلى OpenDataLoader Accessure، وهو مشروع منفصل بترخيص Apache 2.0؛ وبحسب موقعه فإن الوسم والتحقق لا يضمنان الامتثال لـ PDF/UA أو WCAG أو EN 301 549 أو أي قانون لإمكانية الوصول.',
          },
          {
            q: 'كيف أقرأ ملفات PDF الممسوحة ضوئيًا بالكورية أو اليابانية أو الصينية؟',
            a: 'بحسب README تعمل ملفات PDF الرقمية مباشرة، أما الممسوحة ضوئيًا فتحتاج إلى الوضع الهجين مع `--force-ocr` و`--ocr-lang`، مثل `"ko,en"`؛ ومن رموز EasyOCR الرمز `ko` و`ja` و`ch_sim` و`ch_tra`، وينصح README بمقارنة المحركات على صفحاتك. لم تختبر PromptQuorum جودة التعرّف.',
          },
          {
            q: 'أين يوجد مستودع OpenDataLoader PDF على GitHub؟',
            a: 'يوجد محلّل النواة وحزم SDK وأداة سطر الأوامر في [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)؛ أما الوسم التلقائي لإمكانية الوصول ففي [مستودع Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure) المنفصل، وتُنشر حزمة Python على PyPI باسم opendataloader-pdf.',
          },
          {
            q: 'أي محلّل PDF مفتوح المصدر يعيد النص مع مربعات إحاطة؟',
            a: 'يمنح إخراج JSON في OpenDataLoader PDF كل عنصر مربع إحاطة بحسب README، ويحمل إخراج [Docling](/ar/power-local-llm/docling-review) مواضع العناصر أيضًا بحسب وثائقه؛ وكلاهما مفتوح المصدر. لم تقِس PromptQuorum دقة المربعات، لذا فهذه قائمة خيارات وليست ترتيبًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'OpenDataLoader PDF طريقة تصدر إصداراتها بنشاط وبترخيص Apache 2.0 للحصول على Markdown وJSON منظمين مع المواضع من ملفات PDF، ويُوثَّق وضعه الافتراضي بأنه محلي بالكامل. في المقابل، يحتاج إلى Java قبل pip، ويقرأ ملفات PDF فقط، ويحتل المرتبة الأولى في قياس كتبه المشروع بنفسه وفي الوضع الهجين فقط، ويترك القياس عن بُعد وجهة الصيانة دون تصريح، ولم تختبره PromptQuorum. يناسب المطورين الذين يغذّون RAG بملفات PDF ويقبلون إعدادًا عبر الطرفية؛ أما للملفات غير PDF فقارن مع [Xberg](/ar/power-local-llm/xberg-review).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع OpenDataLoader](https://opendataloader.org) — نظرة عامة على المنتج والقياسات والفئة المؤسسية، قُرئ في 22 ديسمبر 2026.',
          '[OpenDataLoader PDF على GitHub](https://github.com/opendataloader-project/opendataloader-pdf) — README والترخيص والإصدار 2.7.0 ونشاط المستودع، قُرئ في 22 ديسمبر 2026.',
          '[opendataloader-pdf على PyPI](https://pypi.org/project/opendataloader-pdf/) — إصدار الحزمة 2.7.0 ومتطلب Python، قُرئ في 22 ديسمبر 2026.',
          '[البدء السريع لـ Python](https://opendataloader.org/docs/quick-start-python) — خطوات التثبيت وإصدار Python الذي تذكره، قُرئ في 22 ديسمبر 2026.',
          '[منهجية القياس](https://opendataloader.org/docs/benchmark) — كيف تُنتَج درجات المشروع الخاصة، قُرئ في 22 ديسمبر 2026.',
          '[وثائق الوضع الهجين](https://opendataloader.org/docs/hybrid-mode) — الواجهات الخلفية وتدفق البيانات ونصائح العمل دون اتصال، قُرئ في 22 ديسمبر 2026.',
          '[OpenDataLoader Accessure على GitHub](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — README المشروع المنفصل الخاص بملفات PDF الموسومة، قُرئ في 22 ديسمبر 2026.',
          '[OpenDataLoaderConverter في وثائق Haystack](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — اسم الحزمة والمعالجة المحلية، قُرئ في 22 ديسمبر 2026.',
          '[Byline Network](https://byline.network/2026/03/12-553/) و[Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — تقارير صحفية كورية بتاريخ 12 مارس 2026 عن إصدار Hancom للنسخة 2.0، قُرئت في 22 ديسمبر 2026.',
          '[Nutrient: اختبار opendataloader-bench](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — المجموعة وطريقة التقييم وتشغيل خاص من شركة منافسة، قُرئ في 22 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Xberg](/ar/power-local-llm/xberg-review) — محرك لفهم المستندات يدعم أنواع ملفات كثيرة.',
          '[مراجعة CocoIndex](/ar/power-local-llm/cocoindex-review) — إطار يُبقي فهارس RAG محدّثة.',
          '[مراجعة Docling](/ar/power-local-llm/docling-review) — محلل مستندات مفتوح المصدر يظهر هنا بوصفه واجهة خلفية للوضع الهجين.',
          '[مقارنة محلّلات PDF المحلية](/ar/power-local-llm/local-pdf-parsers-compared) — Docling وMarker وMinerU وOpenDataLoader PDF جنبًا إلى جنب.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'مراجعة OpenDataLoader PDF: محلّل PDF مفتوح المصدر لـ RAG',
      description: 'مراجعة OpenDataLoader PDF: محلّل PDF بترخيص Apache 2.0 لخطوط RAG بمخرجات JSON وMarkdown ومربعات إحاطة. متطلبات التثبيت، وتدفق البيانات المحلي والهجين، وقياسات المطوّر، وما تتركه المصادر غير مؤكد.',
      url: 'https://www.promptquorum.com/ar/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'ar',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'مطورون يقيّمون محلّل PDF مفتوح المصدر لخطوط RAG وLLM',
      },
      about: [
        { '@type': 'Thing', name: 'OpenDataLoader PDF' },
        { '@type': 'Thing', name: 'تحليل ملفات PDF' },
        { '@type': 'Thing', name: 'التوليد المعزز بالاسترجاع (RAG)' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ar/power-local-llm/opendataloader-pdf-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ar/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'مراجعة OpenDataLoader PDF', item: 'https://www.promptquorum.com/ar/power-local-llm/opendataloader-pdf-review' },
      ],
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-11-15',
    dateModified: '2026-12-22',
    next_refresh_due: '2027-06-22',
    theme: 'RAG & Document Chat',
    heroImage: '/images/opendataloader-pdf-review-hero-ko.webp',
    title: 'OpenDataLoader PDF 리뷰: RAG를 위한 오픈소스 PDF 파서',
    seoTitle: 'OpenDataLoader PDF 리뷰: 오픈소스 PDF 파서',
    intro: 'OpenDataLoader PDF는 PDF 파일을 RAG와 LLM 파이프라인용 구조화 데이터로 변환하는 오픈소스 파서입니다. 라이브러리이자 명령줄 도구이며, 데스크톱 앱도 호스팅 서비스도 아닙니다. 이 리뷰는 [opendataloader.org](https://opendataloader.org), [GitHub 저장소](https://github.com/opendataloader-project/opendataloader-pdf), PyPI를 2026년 12월 22일에 읽은 내용에 기반하며, PromptQuorum은 설치하거나 실행하지 않았습니다.',
    metaDescription: 'OpenDataLoader PDF 리뷰: JSON 출력 Apache 2.0 PDF 파서. Java 11 이상 필요, README 기준 기본 모드는 로컬 실행. 벤치마크는 개발 측 수치입니다.',
    twitterDescription: 'OpenDataLoader PDF 리뷰: RAG를 위한 오픈소스 PDF 파서. 로컬에서 실행되는 범위, 하이브리드 모드가 바꾸는 점, Java가 필요한 이유, 출처가 남겨 둔 내용.',
    audience: 'PDF를 대상으로 RAG나 LLM 파이프라인을 구축하면서, OpenDataLoader PDF가 무엇을 출력하는지, 실행에 무엇이 필요한지, 실제로 얼마나 로컬에서 처리되는지, 어떤 주장이 개발 측 자체 주장인지 알고 싶은 개발자.',
    readTime: '7분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenDataLoader PDF 리뷰',
    targetKeywords: [
      'opendataloader pdf 리뷰',
      'opendataloader pdf 설치',
      'opendataloader pdf 하이브리드 모드',
      'rag pdf 파서',
      'pdf markdown 변환 llm',
      'opendataloader vs docling',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenDataLoader PDF(버전 2.7.0)는 PDF를 경계 상자가 포함된 JSON, Markdown, HTML로 변환해 RAG 파이프라인에서 쓸 수 있게 하는 Apache 2.0 오픈소스 파서입니다.** Java 11 이상과 터미널이 필요하므로 앱이 아니라 개발자용 도구입니다.',
    quickAnswerTop: {
      ko: {
        question: 'OpenDataLoader PDF는 내 PDF를 클라우드 서비스로 보냅니까?',
        answer: '기본 모드에서는 보내지 않습니다. README는 API 호출과 데이터 전송 없이 "100% locally" 처리한다고 밝힙니다. 이는 개발 측의 설명이며, PromptQuorum은 네트워크 트래픽이나 코드를 검사하지 않았고 텔레메트리는 문서화되어 있지 않습니다. OCR과 표 처리를 강화하는 하이브리드 모드는 별도의 백엔드를 사용하며, 이 백엔드는 원격 주소로 지정할 수 있어 그 경우 페이지가 지정한 곳으로 전송됩니다.',
        bullets: [
          '입력: PDF 파일만 해당하며, Word, Excel, PowerPoint 파일은 처리되지 않습니다.',
          '출력: Markdown, 경계 상자와 제목 수준이 포함된 JSON, HTML 또는 주석이 달린 PDF.',
          '저장소: GitHub 스타 ' + st.ko('opendataloader-pdf') + '.',
        ],
        updatedDate: '2026-12-22',
      },
    },
    toc: [
      { label: '빠른 답변', anchor: 'quick-answer' },
      { label: 'OpenDataLoader PDF란?', anchor: 'what-is-opendataloader-pdf' },
      { label: '설치 방법', anchor: 'get-it' },
      { label: '로컬 및 하이브리드 데이터 흐름', anchor: 'privacy' },
      { label: '출처가 확인한 기능', anchor: 'key-features' },
      { label: '벤치마크: 개발 측의 주장', anchor: 'benchmarks' },
      { label: '라이선스와 가격', anchor: 'pricing' },
      { label: '이런 분께 적합합니다', anchor: 'who-should-use' },
      { label: '확인하지 못한 내용', anchor: 'who-should-not-use' },
      { label: '경쟁 앱과 대안', anchor: 'vs-alternatives' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '총평', anchor: 'verdict' },
      { label: '출처', anchor: 'sources' },
      { label: '관련 글', anchor: 'related-reading' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'OpenDataLoader PDF는 PDF를 읽어 텍스트, 표, 제목, 요소 위치를 RAG 파이프라인이나 언어 모델이 쓸 수 있는 구조화 데이터로 반환합니다.',
          },
          {
            type: 'plain-terms',
            text: 'Python, Node.js, Java 또는 명령줄에서 PDF에 대해 실행하면, 평평한 텍스트 덩어리 대신 제목, 표, 읽기 순서를 유지한 Markdown 또는 JSON 파일을 생성합니다.',
          },
        ],
        items: [
          '유지 관리: 최신 릴리스 2.7.0은 2026년 12월 17일에 나왔고 저장소의 마지막 업데이트도 같은 날입니다(2026년 12월 22일에 읽음). 따라서 방치 프로젝트 경고는 해당되지 않습니다.',
          '범위: 개발자를 위한 파싱 라이브러리로, 입력은 PDF로 한정됩니다. 이전 버전에 있던 접근성 자동 태깅은 이제 별도 프로젝트인 Accessure로 옮겨졌습니다.',
          '비용: 오픈소스 도구는 Apache 2.0으로 무료이며, 가격표가 공개되지 않은 맞춤 견적 방식의 엔터프라이즈 등급이 있습니다.',
          '벤치마크: "#1" 순위는 프로젝트 자체 주장이며 하이브리드 모드에서만 성립합니다.',
          '미확인: 텔레메트리, Docker 패키징, 운영체제 목록은 프로젝트가 밝히지 않았습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 프로젝트 웹사이트, GitHub 저장소, PyPI, 프로젝트 문서를 2026년 12월 22일에 읽은 내용에 기반합니다. PromptQuorum은 OpenDataLoader PDF를 테스트하지 않았으므로 속도, 정확도, 메모리 사용량은 여기서 평가하지 않습니다.',
          },
        ],
      },
      overview: {
        id: 'what-is-opendataloader-pdf',
        title: 'OpenDataLoader PDF란?',
        content: [
          '**OpenDataLoader PDF는 PDF를 AI에 쓸 수 있는 데이터로 변환합니다. 청킹용 Markdown, 출처 표시용 경계 상자 포함 JSON, HTML, 또는 주석이 달린 PDF입니다.** 제목, 표, 목록, 읽기 순서를 인식하며, JSON에는 제목 수준, 글꼴, 각 요소의 위치가 유지됩니다. Python, Node.js, Java SDK와 명령줄 도구를 갖춘 라이브러리로 제공됩니다.',
          '개발 주체는 GitHub 조직 opendataloader-project이며, 사이트 하단에는 "© 2026 OpenDataLoader"라고 적혀 있습니다. 홈페이지는 접근성 관련 작업이 Hancom, 그리고 홈페이지가 veraPDF 개발자 중 하나로 설명하는 Dual Lab과 함께 개발되었다고 하지만, 파서를 Hancom이 만든다고는 하지 않습니다. 어느 법인이 프로젝트를 유지 관리하는지는 출처에 나와 있지 않습니다. 별도의 엔터프라이즈 제품 Hancom Data Loader는 README에서 "Coming Soon"으로 표시되어 있으며 오픈소스 핵심에는 포함되지 않습니다.',
          '버전 2.6.0부터 접근성 자동 태깅은 이 패키지에 포함되지 않습니다. 릴리스 노트에 따르면 태그가 있는 PDF 출력은 별도 프로젝트인 [OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure)로 옮겨졌으며, 이 프로젝트는 Apache 2.0 라이선스이고 README는 Hancom이 Dual Lab과 함께 개발한다고 밝힙니다. 핵심 부분의 README에는 회사 이름이 없습니다. 2026년 3월 12일자 국내 언론 보도([Byline Network](https://byline.network/2026/03/12-553/), [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766))는 한글과컴퓨터(Hancom)가 OpenDataLoader PDF 2.0을 공개했다고 전하며, 이 리뷰는 이를 프로젝트 자체의 발표가 아니라 언론 보도로 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**OpenDataLoader PDF는 Java 런타임을 준비한 뒤 패키지 관리자로 설치합니다.** 데스크톱 설치 프로그램도, 스토어 등록도 없습니다.',
        ],
        columns: ['옵션', '입수 방법'],
        rows: [
          { '옵션': 'Python(pip)', '입수 방법': '`pip install -U opendataloader-pdf` ([PyPI](https://pypi.org/project/opendataloader-pdf/))' },
          { '옵션': 'Node.js', '입수 방법': 'npm의 `@opendataloader/pdf`, [Node.js 퀵스타트](https://opendataloader.org/docs/quick-start-nodejs) 기준' },
          { '옵션': 'Java(Maven)', '입수 방법': '`org.opendataloader:opendataloader-pdf-core`, [Java 퀵스타트](https://opendataloader.org/docs/quick-start-java) 기준' },
          { '옵션': '하이브리드 모드', '입수 방법': '`pip install "opendataloader-pdf[hybrid]"`' },
          { '옵션': 'CLI 아카이브', '입수 방법': '[GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases/tag/v2.7.0)의 `opendataloader-pdf-cli-2.7.0.zip`' },
          { '옵션': '웹사이트', '입수 방법': '[opendataloader.org](https://opendataloader.org)' },
          { '옵션': '개인정보 처리방침', '입수 방법': '사이트 하단에 링크된 [개인정보 처리방침](https://accounts.hancom.com/policy/privacy/current/en); 표시하려면 JavaScript가 필요합니다' },
          { '옵션': '소스 코드', '입수 방법': '[github.com/opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)' },
        ],
        note: '읽은 버전: 2.7.0, 2026년 12월 17일 공개이며, 이는 업스트림의 마지막 업데이트 날짜이기도 합니다(출처: [GitHub Releases](https://github.com/opendataloader-project/opendataloader-pdf/releases)). 터미널과 개발 환경이 필요합니다. Java 11 이상이 PATH에 있어야 하고(`java -version`으로 확인), pip 경로에는 Python 3.11 이상이 필요하며 README, PyPI, Python 빠른 시작 페이지가 모두 같은 내용을 밝힙니다. 프로젝트는 운영체제 목록을 공개하지 않으며, PyPI는 이 패키지를 운영체제 독립으로 분류합니다. README에 따르면 하이브리드 모드에서 처음 모델을 내려받는 데 몇 분이 걸릴 수 있습니다.',
      },
      privacy: {
        id: 'privacy',
        title: '로컬 및 하이브리드 데이터 흐름',
        content: [
          '**기본 모드에서 파서는 사용자의 기기에서 실행됩니다. README는 "100% locally", "No API calls, no data transmission"이라고 밝히고, [제품 페이지](https://opendataloader.org/dataloader)는 "No API keys, no cloud"라고 밝힙니다.** GPU는 필요하지 않으며 RAM 사양은 공개되어 있지 않습니다.',
          '하이브리드 모드는 어려운 페이지를 AI 백엔드로 보내 OCR, 수식과 차트 처리, 표 정확도를 높입니다. README에 따르면 Python의 HybridServer 도우미는 127.0.0.1에서 수신하지만, 문서는 독립 실행 서버의 기본 바인드 주소를 0.0.0.0으로 적고 있으므로 `--host`를 직접 지정하십시오. 이미지 설명에는 로컬 SmolVLM-256M 모델이 쓰이고, `--hybrid-url` 옵션은 어떤 주소든 받습니다. 원격 서버를 지정하면 페이지가 그곳으로 전송되며, "클라우드 없음"이라는 설명은 더 이상 사용자의 구성에 해당하지 않습니다.',
          '[하이브리드 모드 문서](https://opendataloader.org/docs/hybrid-mode)에 따르면 `--hybrid` 옵션을 쓰지 않으면 모든 페이지를 로컬 Java 엔진이 처리하고 데이터는 기기 밖으로 나가지 않습니다. 사용 가능으로 표시된 백엔드는 로컬 docling-serve를 쓰는 `docling-fast`뿐이고, Hancom, Azure, Google 백엔드는 예정으로 표시되어 있습니다. 망 분리 환경에서는 연결이 되는 동안 의존성을 미리 설치하라고 안내합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 개발 측의 설명이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽이나 코드를 검사하지 않았습니다.',
          },
        ],
      },
      features: {
        id: 'key-features',
        title: '출처가 확인한 기능',
        content: [
          '**아래 항목은 모두 웹사이트, README 또는 PyPI에 나온 내용이며, 여기서는 하나도 테스트하지 않았습니다.**',
        ],
        items: [
          '**레이아웃 분석.** XY-Cut++ 알고리즘으로 읽기 순서를 복원하며, 표는 병합된 셀을 포함해 추출됩니다.',
          '**출처 표시.** JSON의 모든 요소에 경계 상자가 있어, 답변이 페이지의 특정 위치를 가리킬 수 있습니다.',
          '**OCR.** 하이브리드 모드에서만 사용할 수 있으며, 기본 엔진은 EasyOCR이고 대안으로 RapidOCR, Tesseract, Apple Vision(macOS 전용), NVIDIA Nemotron(CUDA가 있는 Linux x86_64), 자동 선택이 있습니다. 프로젝트는 80개 이상의 언어를 지원한다고 하지만 엔진별 내역은 없습니다.',
          '**OCR 언어 코드.** 하이브리드 모드에서는 `--ocr-lang`으로 OCR 언어를 지정합니다. README는 EasyOCR 코드로 `ko`, `ja`, `ch_sim`, `ch_tra`, `de`, `fr`, `ar` 등을 들고, RapidOCR와 Tesseract에는 다른 코드를 쓰며, 대표적인 자신의 페이지로 엔진을 비교하라고 권합니다.',
          '**AI 안전 필터.** 프로젝트의 AI 안전 페이지는 숨겨진 콘텐츠나 페이지 밖 콘텐츠가 모델에 닿기 전에 걸러 내는 필터를 설명하며 일부는 기본으로 켜져 있다고 합니다. [CLI 레퍼런스](https://opendataloader.org/docs/reference/cli-options)에 따르면 `--content-safety-off`로 이를 끌 수 있고, `--filter-hidden-text`는 기본값이 꺼짐이며, `--sanitize`(이메일, 전화번호, IP, 신용카드 번호, URL을 자리표시자로 바꿈)는 선택 사항입니다.',
          '**LangChain.** `langchain-opendataloader-pdf` 패키지가 `OpenDataLoaderPDFLoader`를 제공하며, [RAG 통합 가이드](https://opendataloader.org/docs/rag-integration)도 공개되어 있습니다.',
          '**기타 연동.** [Haystack 문서](https://docs.haystack.deepset.ai/docs/opendataloaderconverter)는 `opendataloader-pdf-haystack` 패키지의 `OpenDataLoaderConverter`를 소개하고, 프로젝트의 GitHub 조직은 `opendataloader-pdf-llamaindex`를 호스팅합니다. 둘 다 Java 11 이상이 필요합니다.',
          '**기존 PDF 태그.** 핵심 부분은 이미 태그가 있는 PDF의 태그를 읽을 수 있으며(`--use-struct-tree`), 결과는 그 태그의 품질에 달려 있습니다. 태그 생성과 PDF/UA 내보내기는 별도 프로젝트인 Accessure의 몫이며, 이 사이트는 태깅과 검증이 PDF/UA, WCAG, EN 301 549 준수를 보장하지 않는다고 밝힙니다.',
        ],
        note: '저장소에는 MCP 서버 폴더(`python/opendataloader-pdf-mcp`)도 있고 그 README는 `pip install opendataloader-pdf-mcp`를 안내하지만, 2026년 12월 22일 기준 PyPI에는 그 이름의 패키지가 없어 이 리뷰는 설치 경로를 확인하지 않습니다.',
      },
      benchmarks: {
        id: 'benchmarks',
        title: '벤치마크: 개발 측의 주장',
        content: [
          '**홈페이지와 README의 "#1 in benchmarks" 주장은 프로젝트 자체의 opendataloader-bench에서 나온 것이며, 하이브리드 모드에만 적용됩니다.** 방법은 [벤치마크 페이지](https://opendataloader.org/docs/benchmark)에 설명되어 있으며, PromptQuorum은 어떤 수치도 재현하지 않았습니다.',
        ],
        items: [
          '전체 점수: 하이브리드 모드 0.907, 하이브리드 없이 0.831.',
          '표 정확도(TEDS): 하이브리드 모드 0.928, 하이브리드 없이 0.489.',
          '제목 감지: Docling 0.824, 하이브리드 0.821, 비하이브리드 0.739로, 모든 범주에서 이 주장이 성립하는 것은 아닙니다.',
          '페이지당 속도: Nutrient 0.008초, OpenDataLoader 로컬 0.015초, 하이브리드 0.463초이며, README FAQ에는 "60+ pages per second"라고도 적혀 있습니다.',
          '코퍼스와 채점: README에 따르면 벤치마크는 실제 PDF 200건을 쓰고 속도는 Apple M4에서 측정되었습니다. 경쟁 제품을 파는 Nutrient의 [설명](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/)에 따르면 표 정확도(TEDS)는 200건 중 42건, 제목 구조는 107건에서만 채점됩니다.',
          '제3자의 실행: 경쟁 제품을 판매하는 Nutrient는 Apple M3 Ultra에서 다른 버전으로 자체 실행한 벤치마크 결과를 공개하며 다른 수치를 보고했습니다. PromptQuorum은 어느 쪽 수치도 재현하지 않았습니다.',
        ],
      },
      pricing: {
        id: 'pricing',
        title: '라이선스와 가격',
        content: [
          '**코드는 저장소의 [LICENSE 파일](https://github.com/opendataloader-project/opendataloader-pdf/blob/main/LICENSE)에 따라 Apache 2.0으로 배포되며, 2.0 이전 릴리스는 MPL 2.0이었습니다.** 홈페이지는 오픈소스 도구를 무료로 표시합니다.',
          '홈페이지에는 Hancom Semantix Engine(OCR, 레이아웃, 표, 차트, 수식, 이미지 설명)을 기반으로 한 "Custom pricing" 엔터프라이즈 등급이 나와 있고, 가격은 문서량과 배포 방식에 따라 달라진다고 합니다. Accessure에는 PDF/UA 내보내기, 검증, 수정 도구를 포함한 별도의 엔터프라이즈 등급이 있으며, 문의는 [문의 페이지](https://opendataloader.org/contact)를 통해 합니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 적합합니다',
        items: [
          '**RAG를 구축하는 분** 중 이미 가지고 있는 PDF에서 위치 정보가 있는 구조화된 Markdown 또는 JSON이 필요한 분.',
          '**Java 런타임을 쓸 수 있는 팀** 중 Python 패키지 전에 JDK를 설치하는 것을 받아들일 수 있는 팀.',
          '**접근성 담당 팀** 중 핵심 부분으로 기존 PDF의 태그를 읽으려는 팀, 또는 태깅과 veraPDF 기반 점검을 위해 별도 프로젝트 Accessure를 평가하려는 팀.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 내용',
        items: [
          '**정확도와 속도.** 모든 수치는 프로젝트 자체의 것이며, PromptQuorum이 측정한 것은 없습니다.',
          '**텔레메트리.** 관련 설명을 찾지 못했으므로 어느 쪽도 가정하지 않습니다.',
          '**Docker.** [제품 페이지](https://opendataloader.org/dataloader)에는 컨테이너 방식이 나오지만 README에는 없고 이미지도 찾지 못했습니다.',
          '**운영체제.** 지원 목록이 공개되어 있지 않습니다. 저장소의 CI 워크플로 대부분은 Ubuntu에서 실행되고, 스모크 테스트 워크플로 하나는 Windows와 macOS에서도 실행됩니다.',
          '**다른 파일 형식.** Word, Excel, PowerPoint, 이미지 입력은 핵심 부분에서 처리되지 않으며, README는 Hancom Data Loader를 여전히 "Coming Soon"으로 표시합니다.',
          '**유지 관리 주체.** 핵심 부분의 README에는 회사 이름이 없습니다. Accessure의 README와 국내 언론은 Hancom을 언급하지만, 핵심 부분을 어느 법인이 유지 관리하는지는 프로젝트가 밝히지 않았습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '핵심 차이'],
        rows: [
          {
            '앱': '[Xberg](/ko/power-local-llm/xberg-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'Office 파일, 오디오, URL도 읽는 Rust 엔진. OpenDataLoader PDF는 PDF만 읽음',
          },
          {
            '앱': '[CocoIndex](/ko/power-local-llm/cocoindex-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '핵심 차이': '인덱스를 최신으로 유지하는 파이프라인 프레임워크. 이 도구 같은 파서가 필요하며 대체하지 않음',
          },
          {
            '앱': '[Unstructured](/ko/power-local-llm/unstructured-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 라이브러리 / Apache 2.0. 유료 클라우드 API는 선택',
            '핵심 차이': 'PDF·DOCX·PPTX·HTML·이메일·이미지를 JSON 요소로 읽는 Python ETL 라이브러리. OpenDataLoader PDF는 PDF만 읽음',
          },
          {
            '앱': '[Nutrient](/ko/power-local-llm/nutrient-review)',
            '플랫폼': 'iOS, Android, Mac, Windows, Linux, Web',
            '가격 / 라이선스': '유료 / 상용',
            '핵심 차이': '상용 비공개 소스 PDF SDK로 편집·서명·OCR·데이터 추출 지원. OpenDataLoader PDF는 Apache 2.0',
          },
          {
            '앱': '[Docling](/ko/power-local-llm/docling-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'DOCX와 PPTX도 읽는 Python 툴킷. 이 도구의 하이브리드 백엔드로 docling-serve를 쓸 수 있음',
          },
        ],
        note: 'Docling과 Nutrient는 프로젝트 자체의 벤치마크 표에 나오며, 이 리뷰가 의존하는 비교는 그것뿐입니다. 선택하기 전에 각 도구의 최신 가격, 라이선스, 지원 플랫폼을 해당 페이지에서 확인하세요.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Python을 작성하지 않고도 쓸 수 있습니까?',
            a: '예. pip 패키지가 명령줄 도구를 설치하고 Node.js와 Java SDK도 있지만, 어느 방식이든 기기에 Java 11 이상이 필요합니다.',
          },
          {
            q: '파일을 반복문으로 처리하면 호출마다 느린 이유는 무엇입니까?',
            a: 'README에 따르면 `convert()`를 호출할 때마다 JVM 프로세스가 시작되므로, 여러 파일이나 폴더를 한 번의 호출로 전달하기를 권장합니다.',
          },
          {
            q: '스캔한 PDF에서도 작동합니까?',
            a: 'OCR을 실행하는 하이브리드 모드를 통해서만 가능하며, 기본 모드는 지원하지 않습니다.',
          },
          {
            q: 'Hancom Data Loader는 같은 제품입니까?',
            a: 'README는 이를 DOCX, XLSX, PPTX, HWP, 이미지를 읽을 예정인 별도의 엔터프라이즈 제품으로 소개하며 지금도 "Coming Soon"으로 표시하고 2026년 2분기 또는 3분기를 목표로 했습니다. Hancom SDK 사이트에는 HWP와 PDF 문서를 구조화 데이터로 변환하는 "데이터 로더 API" 페이지가 있지만, 같은 제품인지, 제공 여부와 가격이 어떤지는 PromptQuorum이 확인하지 않았습니다.',
          },
          {
            q: 'LangChain 파이프라인에는 어떻게 추가합니까?',
            a: '`langchain-opendataloader-pdf`를 설치하고 README에 설명된 `OpenDataLoaderPDFLoader`를 사용하면 됩니다. LlamaIndex용(`opendataloader-pdf-llamaindex`)과 Haystack용(`opendataloader-pdf-haystack`) 패키지도 있으나 PromptQuorum은 어느 것도 실행하지 않았습니다.',
          },
          {
            q: 'PDF 자동 태깅 기능은 어떻게 되었습니까?',
            a: '버전 2.6.0에서 태그가 있는 PDF 출력이 별도의 Apache 2.0 프로젝트인 OpenDataLoader Accessure로 옮겨졌습니다. 해당 사이트에 따르면 태깅과 검증은 PDF/UA, WCAG, EN 301 549 또는 어떤 접근성 법규의 준수도 보장하지 않습니다.',
          },
          {
            q: '스캔한 한국어 PDF는 어떻게 읽습니까?',
            a: 'README에 따르면 디지털 PDF는 바로 처리되지만, 스캔한 PDF는 하이브리드 모드에서 `--force-ocr`와 `--ocr-lang "ko,en"`을 지정해야 합니다. 코드는 엔진마다 달라서 EasyOCR는 `ko`, RapidOCR는 `korean`, Tesseract는 `kor`입니다. README는 대표적인 자신의 페이지로 엔진을 비교하라고 권하며, PromptQuorum은 인식 품질을 테스트하지 않았습니다.',
          },
          {
            q: 'OpenDataLoader PDF의 GitHub 저장소는 어디에 있습니까?',
            a: '핵심 파서, SDK, CLI는 [opendataloader-project/opendataloader-pdf](https://github.com/opendataloader-project/opendataloader-pdf)에 있고, 접근성 자동 태깅은 별도의 [Accessure 저장소](https://github.com/opendataloader-project/opendataloader-pdf-accessure)에 있으며, Python 패키지는 PyPI에 opendataloader-pdf라는 이름으로 게시됩니다.',
          },
          {
            q: '경계 상자가 포함된 텍스트를 돌려주는 오픈소스 PDF 파서는 무엇입니까?',
            a: 'README에 따르면 OpenDataLoader PDF의 JSON 출력은 모든 요소에 경계 상자를 붙이며, [Docling](/ko/power-local-llm/docling-review)의 출력도 문서에 따르면 요소 위치를 담고 있고 둘 다 오픈소스입니다. PromptQuorum은 경계 상자의 정확도를 측정하지 않았으므로 이는 선택지 목록이지 순위가 아닙니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'OpenDataLoader PDF는 활발하게 릴리스되는 Apache 2.0 방식으로, PDF에서 위치 정보가 있는 구조화된 Markdown과 JSON을 얻을 수 있고 기본 모드는 완전히 로컬이라고 문서화되어 있습니다. 반면 pip 전에 Java가 필요하고, PDF만 읽으며, 1위라는 순위는 프로젝트가 직접 만든 벤치마크에서 하이브리드 모드에 한해서만 나왔고, 텔레메트리와 유지 관리 주체는 밝혀져 있지 않으며, PromptQuorum이 테스트하지도 않았습니다. PDF를 RAG에 투입하고 터미널 설정을 받아들일 수 있는 개발자에게 적합하며, PDF 이외의 파일이 필요하다면 [Xberg](/ko/power-local-llm/xberg-review)를 비교해 보십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[OpenDataLoader 웹사이트](https://opendataloader.org) — 제품 개요, 벤치마크, 엔터프라이즈 등급(2026년 12월 22일에 읽음).',
          '[GitHub의 OpenDataLoader PDF](https://github.com/opendataloader-project/opendataloader-pdf) — README, 라이선스, 릴리스 2.7.0, 저장소 활동(2026년 12월 22일에 읽음).',
          '[PyPI의 opendataloader-pdf](https://pypi.org/project/opendataloader-pdf/) — 패키지 버전 2.7.0와 Python 요구 사항(2026년 12월 22일에 읽음).',
          '[Python 퀵스타트](https://opendataloader.org/docs/quick-start-python) — 설치 절차와 해당 페이지가 명시한 Python 버전(2026년 12월 22일에 읽음).',
          '[벤치마크 방법론](https://opendataloader.org/docs/benchmark) — 프로젝트 자체 점수를 산출하는 방법(2026년 12월 22일에 읽음).',
          '[하이브리드 모드 문서](https://opendataloader.org/docs/hybrid-mode) — 백엔드, 데이터 흐름, 오프라인 사용 안내(2026년 12월 22일에 읽음).',
          '[GitHub의 OpenDataLoader Accessure](https://github.com/opendataloader-project/opendataloader-pdf-accessure) — 태그가 있는 PDF를 다루는 별도 프로젝트의 README(2026년 12월 22일에 읽음).',
          '[Haystack 문서의 OpenDataLoaderConverter](https://docs.haystack.deepset.ai/docs/opendataloaderconverter) — 패키지 이름과 로컬 처리(2026년 12월 22일에 읽음).',
          '[Byline Network](https://byline.network/2026/03/12-553/)와 [Money Today](https://www.mt.co.kr/stock/2026/03/12/2026031210029674766) — Hancom의 2.0 버전 공개를 전한 2026년 3월 12일자 국내 언론 보도(2026년 12월 22일에 읽음).',
          '[Nutrient: opendataloader-bench 벤치마크](https://www.nutrient.io/blog/pdf-extraction-benchmark-opendataloader-bench/) — 코퍼스, 채점, 경쟁 업체의 자체 실행(2026년 12월 22일에 읽음).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Xberg 리뷰](/ko/power-local-llm/xberg-review) — 다양한 파일 형식을 위한 문서 인텔리전스 엔진.',
          '[CocoIndex 리뷰](/ko/power-local-llm/cocoindex-review) — RAG 인덱스를 최신으로 유지하는 프레임워크.',
          '[Docling 리뷰](/ko/power-local-llm/docling-review) — 이 글에서 하이브리드 모드의 백엔드로 등장하는 오픈소스 문서 파서.',
          '[로컬 PDF 파서 비교](/ko/power-local-llm/local-pdf-parsers-compared) — Docling, Marker, MinerU, OpenDataLoader PDF 비교.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenDataLoader PDF 리뷰: RAG를 위한 오픈소스 PDF 파서',
      description: 'OpenDataLoader PDF 리뷰: JSON, Markdown, 경계 상자를 출력하는 RAG 파이프라인용 Apache 2.0 PDF 파서. 설치 요구 사항, 로컬 및 하이브리드 데이터 흐름, 개발 측 벤치마크, 출처가 확인하지 못한 내용을 다룹니다.',
      url: 'https://www.promptquorum.com/ko/power-local-llm/opendataloader-pdf-review',
      inLanguage: 'ko',
      datePublished: '2026-11-15',
      dateModified: '2026-12-22',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'RAG와 LLM 파이프라인용 오픈소스 PDF 파서를 검토하는 개발자',
      },
      about: [
        { '@type': 'Thing', name: 'OpenDataLoader PDF' },
        { '@type': 'Thing', name: 'PDF 파싱' },
        { '@type': 'Thing', name: '검색 증강 생성(RAG)' },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/ko/power-local-llm/opendataloader-pdf-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/ko/power-local-llm' },
        { '@type': 'ListItem', position: 3, name: 'OpenDataLoader PDF 리뷰', item: 'https://www.promptquorum.com/ko/power-local-llm/opendataloader-pdf-review' },
      ],
    },
  },
}
