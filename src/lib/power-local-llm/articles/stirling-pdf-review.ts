// Stirling PDF Review: open-core PDF toolkit for desktop, browser and self-hosting
// Slug: stirling-pdf-review
// SOURCE: started from an external research package (app_research.py, 2026-11-16); refreshed 2026-12-23 from the maker's pricing, download, docs, privacy-policy,
// terms and GitHub pages (release v3.6.2 published 2026-12-18; latest main commit 2026-12-21) plus public coverage. Prose is PromptQuorum editorial.
// Not hands-on tested by PromptQuorum. Stale-project warning is OFF (last upstream update 2026-12-21).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "heroImage": "/images/stirling-pdf-review-hero-en.webp",
    "title": "Stirling PDF Review: Open-Core PDF Toolkit for Desktop and Self-Hosting",
    "seoTitle": "Stirling PDF Review: Features, Installation, Privacy",
    "intro": "Stirling PDF is a PDF toolkit that runs as a desktop app, in a browser through the maker's cloud, on a self-hosted server or as an API. This review summarises what the maker and public sources say. PromptQuorum has not tested the app.",
    "metaDescription": "Review of Stirling PDF, an open-core PDF editor for desktop, browser or self-hosting: plans, license limits, install options and maker privacy claims.",
    "audience": "Individuals who want a local PDF editor, and IT or dev teams that need self-hosted PDF automation and API processing.",
    "readTime": "5 min",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stirling PDF review",
    "targetKeywords": [
      "Stirling PDF review",
      "is Stirling PDF free",
      "self-hosted PDF editor",
      "open source PDF editor",
      "Stirling PDF Docker",
      "Adobe Acrobat alternative"
    ],
    "leadAnswerBlock": "Stirling PDF is an open-core PDF toolkit from Stirling PDF Inc. that edits, converts, OCRs and redacts PDFs. It runs as a desktop app, in a browser or on a self-hosted server. GitHub lists release 3.6.2, published on 18 December 2026.",
    "quickAnswerTop": {
      "question": "What is Stirling PDF?",
      "answer": "Stirling PDF is an open-core PDF toolkit that edits, converts, OCRs, redacts and batch-processes PDFs, as a desktop app, in a browser, on a self-hosted server or through an API.",
      "bullets": [
        "License: MIT with exceptions; eight directories fall under the separate Stirling PDF User License.",
        "Price: per the maker's pricing page, Free is $0 per month, Team is $1 per user per month, shown with “Yearly billing”, and Enterprise is by quote.",
        "Platforms: Windows, macOS, Linux, browser (Stirling Cloud), Docker, Kubernetes, manual .jar server.",
        "Not tested by PromptQuorum."
      ]
    },
    "toc": [
      {
        "label": "TL;DR",
        "anchor": "tldr"
      },
      {
        "label": "Overview",
        "anchor": "overview"
      },
      {
        "label": "How to get it",
        "anchor": "get-it"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Features",
        "anchor": "features"
      },
      {
        "label": "Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who should use it",
        "anchor": "who-should-use"
      },
      {
        "label": "Open questions",
        "anchor": "could-not-verify"
      },
      {
        "label": "Alternatives",
        "anchor": "alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDF is an open-core PDF toolkit that edits, converts, OCRs, redacts and batch-processes PDFs, as a desktop app, in a browser, on a self-hosted server or through an API."
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDF is a PDF toolkit that runs as a desktop app, in a browser, on a self-hosted server or as an API."
          }
        ],
        "items": [
          "**Stirling PDF is an open-core PDF toolkit.** GitHub lists release 3.6.2 (18 December 2026), and the latest commit on the main branch dates from 21 December 2026.",
          "It runs as a desktop app on Windows, macOS and Linux, in a browser through the maker's Stirling Cloud, or as a self-hosted server via Docker, Kubernetes or a .jar.",
          "Per the maker's pricing page, read on 23 December 2026, Free costs $0 per month with 1,000 automation credits, Team costs $1 per user per month, shown with “Yearly billing” (the page's structured data also lists $10 per user per year), with 2,500 credits, and Enterprise is by quote. Tools you run by hand in the editor use no credits, per the same page.",
          "The MIT license has exceptions: eight directories fall under the separate Stirling PDF User License, which, per its own text, permits production use only with a valid User License and allows internal trial, evaluation or minimal use without a paid subscription.",
          "Per the maker's documentation, the desktop app's Local Only mode runs tools on your device. Stirling Cloud sends server tools such as OCR to the maker's servers, and the AI features use Anthropic (Claude) models and Voyage AI embeddings, which receive prompts and text excerpts but not whole files.",
          "PromptQuorum has not tested the app."
        ]
      },
      "overview": {
        "id": "overview",
        "title": "Overview",
        "content": [
          "**Stirling PDF is a PDF editor and document-processing platform that you can run on a desktop, on your own server or in a browser through the maker's cloud.** The maker is Stirling PDF Inc., which calls itself a U.S. company in its [privacy policy](https://www.stirling.com/legal/privacy-policy).",
          "The maker's [home page](https://www.stirling.com/) and [pricing page](https://www.stirling.com/pricing), read on 23 December 2026, list 100+ PDF tools, including 48 format conversions. The [README](https://github.com/Stirling-Tools/Stirling-PDF) says 50+, so the tool count differs between the maker's own pages. The home page also states 46M+ downloads, a maker claim without independent confirmation.",
          "Beyond the editor, the maker describes pipelines that run the same steps on every incoming document, a REST API, an MCP server, connections to S3, SFTP, Slack, Teams and webhooks, and an AI assistant. The project is described as open-core: the README links to Server Plan and Enterprise offerings.",
          "Independent coverage is mixed. [Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/) (Craig Donaldson, 18 September 2026) published a positive review that says the text editor is in an Alpha phase and that Acrobat “still has an edge” for people who edit PDF content often. XDA Developers published a first-person piece, “I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it” (Yash Patel, 5 November 2025), in which the writer says they left for BentoPDF after concerns about a cookie banner, analytics cookies and a “tracking pixel” that, according to the article, were on by default and later made optional. [Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/), a hosting provider, writes that Stirling PDF previously shipped an analytics feature that was on by default and that it was later made configurable. PromptQuorum has not verified these claims; the maker's privacy policy and documentation are the primary sources.",
          "This review is not hands-on. It summarises the maker's pages and public sources, and maker statements are attributed as such."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "How to get Stirling PDF",
        "content": [
          "**You can install Stirling PDF with a native desktop installer, a single Docker command, Helm or a manual .jar, or open it in the browser through Stirling Cloud.** The [download page](https://www.stirling.com/download) and the [desktop install guide](https://docs.stirlingpdf.com/Desktop/Install/) list the options, and the [GitHub v3.6.2 release](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2) carries the installer files.",
          "The README Quick Start for a server is `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`, followed by opening http://localhost:8080. The [Docker guide](https://docs.stirlingpdf.com/Server/Install/Docker/) says opening that address starts the setup wizard."
        ],
        "columns": [
          "Platform",
          "How to get it"
        ],
        "rows": [
          {
            "Platform": "Windows",
            "How to get it": "x64 .msi, ARM64 setup .exe or winget"
          },
          {
            "Platform": "macOS",
            "How to get it": "Universal .dmg or Homebrew cask"
          },
          {
            "Platform": "Linux",
            "How to get it": "x86_64 .deb, .rpm or .AppImage, or AUR package"
          },
          {
            "Platform": "Docker",
            "How to get it": "One command from the README, shown above"
          },
          {
            "Platform": "Kubernetes",
            "How to get it": "Helm, per the [Kubernetes guide](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)"
          },
          {
            "Platform": "Browser (Stirling Cloud)",
            "How to get it": "Sign up on the maker's site, nothing to install"
          },
          {
            "Platform": "Bare metal / any OS with Java",
            "How to get it": "Server .jar; the [JAR guide](https://docs.stirlingpdf.com/Server/Install/JAR/) names Java 25"
          }
        ],
        "note": "PromptQuorum found no App Store or Google Play link on the download page read on 23 December 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requirements",
        "content": [
          "**The maker's install guides, read on 23 December 2026, state operating systems, memory suggestions for Docker and the Java version for the .jar.** They state no CPU, GPU or disk minimums."
        ],
        "columns": [
          "Item",
          "What the docs say"
        ],
        "rows": [
          {
            "Item": "Windows",
            "What the docs say": "Windows 10 or 11 (desktop app)"
          },
          {
            "Item": "macOS",
            "What the docs say": "macOS 12 Monterey or later, Apple silicon or Intel"
          },
          {
            "Item": "Linux",
            "What the docs say": "x86_64 packages in the GitHub release"
          },
          {
            "Item": "Docker memory",
            "What the docs say": "Suggested 2 GB ultra-lite, 4 GB latest, 6 GB latest-fat"
          },
          {
            "Item": "Docker architectures",
            "What the docs say": "amd64 and arm64"
          },
          {
            "Item": "Java (.jar server)",
            "What the docs say": "Java 25"
          },
          {
            "Item": "GPU",
            "What the docs say": "Not stated"
          },
          {
            "Item": "Disk",
            "What the docs say": "Not stated"
          }
        ],
        "note": "The Docker guide says the ultra-lite image has no OCR and that the latest-fat image adds an AI engine that stays off until turned on. Contabo, a hosting provider that sells VPS plans, describes the backend as a persistent Java process that uses memory even when idle. Check the maker's documentation before deploying on small hardware."
      },
      "features": {
        "id": "features",
        "title": "Features",
        "content": [
          "**The maker lists a broad toolset plus automation and API features.** All items below are maker claims from pages read on 23 December 2026; PromptQuorum has not tested them."
        ],
        "items": [
          "100+ PDF tools on the maker's home and pricing pages (the README says 50+): edit, merge, split, sign, redact, convert, OCR, compress, including 48 format conversions.",
          "Pipelines that run the same steps on every incoming document, with sources and destinations such as S3, SFTP, FTP and network shares, a run log that exports to CSV and a Review queue for failed or held documents.",
          "REST API for nearly all tools, plus an MCP server.",
          "AI assistant that answers questions about the files in your workspace and runs tools from plain-language requests; the docs also list a math auditor, a PDF comment agent and PDF creation from a prompt.",
          "SSO and auditing, described as “Enterprise-grade” in the README. Per the pricing page, OAuth2 or OIDC single sign-on is on every plan; SAML 2.0 single sign-on, audit logging, SCIM provisioning and air-gapped deployment are listed under Enterprise.",
          "Interface in 40+ languages per the README; the GitHub repository holds 43 locale folders.",
          "OCR: per the Docker guide, the standard images include Tesseract and OCRmyPDF. In the desktop app, OCR usually needs Stirling Cloud or a server, per the docs.",
          "Per Pocket-lint, the text editor was in an Alpha phase at the time of its review (18 September 2026)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy",
        "content": [
          "**Per the maker's documentation, where your documents are processed depends on how you run the app.** In the desktop app's Local Only mode every tool runs on your computer and nothing is uploaded; tools its built-in engine cannot run show a cloud badge and ask you to sign in to Stirling Cloud or connect to a server. The docs list OCR, Auto Rotate and PDF to CBR among the tools that usually need Cloud or a server ([where your tools run](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)).",
          "On Stirling Cloud, the docs say viewing and rearranging pages happen in your browser, while server tools such as compress, OCR, convert and watermark are sent to Stirling's servers, processed and returned ([Files and privacy](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)). On a self-hosted server, the pricing page says files are processed on your own infrastructure and a server can run with no internet connection.",
          "The AI features are not local by default. Per the [privacy policy](https://www.stirling.com/legal/privacy-policy) (last updated 26 November 2026), the classification, extraction, redaction-assist and Stirling Assistant features use models from Anthropic, which receives prompts and queries, and Voyage AI, which receives extracted text excerpts to create embeddings when retrieval features are on. The policy says no complete customer files are transmitted to any AI provider and that neither provider uses the data to train models; it also says prompts, queries and excerpts may contain personal data. The AI assistant is not available in the desktop Local Only mode. On a self-hosted server, AI is off until an admin sets it up; the [model provider docs](https://docs.stirlingpdf.com/Server/AI/Model-Providers/) list Anthropic, OpenAI, Ollama and custom OpenAI-compatible endpoints, and say that pointing both the language and the embedding model at local endpoints keeps model traffic on your own network.",
          "On telemetry, the [analytics page](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/) says a self-hosted server can send anonymous usage data to PostHog (EU servers) when analytics are on, never document contents. The browser sends events to PostHog and a Scarf pixel only after the user accepts the consent banner, the setup wizard asks the first admin, and `system.enableAnalytics: false` turns everything off. Per the privacy policy, paid self-hosted deployments transmit license-validation and usage-metering data (process counts, file sizes, file hashes) that never includes file content or file names. XDA and Contabo report that analytics were on by default in the past; PromptQuorum has not reviewed the code.",
          "On accounts, the download page says the desktop app works offline and local tools need no account, and the first-launch screen offers “Continue without signing in” for Local Only mode. Stirling Cloud, the AI assistant and paid plans need an account; the privacy policy says account identifiers and billing details are required to provide an account or a paid plan."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who should use it",
        "items": [
          "**It suits people who want PDFs processed on their own hardware.**",
          "People who want to edit PDFs locally instead of uploading them to online converters.",
          "IT and dev teams that want a self-hosted PDF API or batch pipelines on Docker or Kubernetes.",
          "Users who want a desktop PDF editor with redaction and signing tools; the maker offers a Free plan, and tools run by hand use no credits per its [pricing page](https://www.stirling.com/pricing). OCR in the desktop app usually needs Stirling Cloud or a server."
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "Open Questions",
        "items": [
          "**Some decision-relevant points remain open after PromptQuorum read the maker's pages on 23 December 2026.**",
          "Credits and terms: the pricing page says one credit covers a file on Stirling Cloud and one unit per 25 pages or 5 MB on your own server. PromptQuorum did not test how credits are counted per tool, and did not read the EULA & Commercial Terms that, per the maker's Terms of Service, carry the prices, meters and plan definitions.",
          "Full licensing: the LICENSE assigns eight directories (app/proprietary, app/saas, engine/, four paths under frontend/src/editor and frontend/src/processor) to the Stirling PDF User License. PromptQuorum read that text but did not map which features sit in those directories. Anyone who needs a purely open-source license for all components should read the LICENSE and ask the maker.",
          "System requirements: the docs read state no CPU, GPU or disk minimums.",
          "AI features: the privacy policy and docs name Anthropic and Voyage AI for the cloud AI. PromptQuorum did not test what the assistant sends in practice or how good its output is; the statement that no complete customer files are transmitted is the maker's.",
          "Telemetry in the current version: PromptQuorum read the maker's documentation but did not inspect the code or the network traffic.",
          "The “46M+ downloads” figure on the home page is a maker claim without independent confirmation.",
          "The XDA article's claims about the cookie banner, analytics cookies and tracking pixel are the writer's own account and were not independently verified.",
          "Headquarters: the privacy policy gives a San Francisco mailing address and calls the maker a U.S. company."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Alternatives",
        "content": [
          "**The sources name three alternatives, but PromptQuorum has not compared them hands-on.** The notes below only restate what the sources say."
        ],
        "columns": [
          "Alternative",
          "What the sources say"
        ],
        "rows": [
          {
            "Alternative": "BentoPDF",
            "What the sources say": "Self-hosted PDF toolkit compared directly with Stirling PDF in a [Contabo article](https://contabo.com/blog/bentopdf-vs-stirling-pdf/). Contabo, a hosting provider, writes that BentoPDF processes files inside the browser, while Stirling PDF processes them on a server."
          },
          {
            "Alternative": "Adobe Acrobat",
            "What the sources say": "Commercial PDF editor that a Pocket-lint reviewer wrote of replacing with Stirling PDF; Pocket-lint also writes that Acrobat “still has an edge” for people who edit PDF content often."
          },
          {
            "Alternative": "PDFsam Basic",
            "What the sources say": "Desktop tool for Windows, macOS and Linux. Its [product page](https://pdfsam.org/pdfsam-basic/) lists six tools, says everything runs locally and names the AGPL license; the page read on 23 December 2026 does not mention OCR."
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Is Stirling PDF free?",
            "a": "Per the maker's [pricing page](https://www.stirling.com/pricing), read on 23 December 2026, the Free plan costs $0 per month and includes 1,000 automation credits, for 1 user on Stirling Cloud or up to 5 users on your own server. Whether Free covers production use depends on the Stirling PDF User License terms (see the license answer below). Team costs $1 per user per month, shown with “Yearly billing” (the page's structured data also lists $10 per user per year), and Enterprise is by quote. Tools you run by hand in the editor use no credits; automations, pipelines, AI, the API and MCP do. The project is open-core and the MIT license has exceptions."
          },
          {
            "q": "Is it really open source?",
            "a": "The LICENSE is MIT, but it states that eight directories (app/proprietary, app/saas, engine/, four paths under frontend/src/editor, and frontend/src/processor) have separate licenses. PromptQuorum read the text in those directories on 23 December 2026: it is the Stirling PDF User License, which says production use is permitted only with a valid User License and allows internal trial, evaluation or minimal use without a paid subscription. The README calls the project open-core."
          },
          {
            "q": "How do I install it quickly?",
            "a": "Run the Docker command from the README, then open http://localhost:8080; the Docker guide says opening that address starts the setup wizard. For the desktop app, the download page offers Windows and macOS installers and a Linux install guide, and the GitHub v3.6.2 release also ships .msi, setup .exe, .dmg, .deb, .rpm and .AppImage files. The desktop install guide lists winget and Homebrew packages."
          },
          {
            "q": "Do my files leave my machine?",
            "a": "It depends on the mode, per the maker's documentation. In the desktop app's Local Only mode tools run on your computer and nothing is uploaded, but some tools need Stirling Cloud or a server. On Stirling Cloud, server tools are sent to the maker's servers. On a self-hosted server, files are processed on your infrastructure. With Stirling Cloud AI, the AI tools send prompts and text excerpts, not whole files, to Anthropic and Voyage AI; the docs describe local models for a self-hosted AI engine."
          },
          {
            "q": "Which platforms are supported?",
            "a": "Windows 10 or 11, macOS 12 or later and Linux desktop apps (x86_64 packages in the GitHub release), plus Docker, Kubernetes (Helm) and a manual .jar server setup. The browser UI is served by the self-hosted server, and Stirling Cloud runs in the browser."
          },
          {
            "q": "Does Stirling PDF work offline?",
            "a": "Per the download page, the desktop app runs the editor and most tools on your computer, works offline and needs no account for local tools. The docs add that OCR, Auto Rotate and a few other tools usually need Stirling Cloud or a server, and that the AI assistant is not available in Local Only mode. The pricing page says a self-hosted server can run with no internet connection."
          },
          {
            "q": "How much memory does the Docker image need?",
            "a": "The Docker guide suggests 2 GB for the ultra-lite image (no OCR), 4 GB for the default latest image and 6 GB or more for latest-fat, which bundles an AI engine that stays off until turned on. The .jar route needs Java 25, per the JAR guide. The docs read state no CPU, GPU or disk minimums."
          },
          {
            "q": "Which OCR languages come with the Docker image?",
            "a": "Per the OCR languages guide, the standard Docker images include English, German, French, Portuguese and Simplified Chinese, and the ultra-lite image has no OCR and, per the Docker guide, no CJK fonts for Office conversions. Other languages need a Tesseract language pack, either downloaded in the app settings or mounted as a volume at /usr/share/tessdata, for example jpn.traineddata for Japanese or kor.traineddata for Korean from the tesseract-ocr/tessdata repository."
          },
          {
            "q": "In which languages is the interface available?",
            "a": "The README says 40+ languages. The GitHub repository holds 43 locale folders, including de-DE, es-ES, fr-FR, ja-JP, ko-KR, pt-BR, zh-CN and ar-AR (read on 23 December 2026). PromptQuorum did not check how complete each translation is."
          },
          {
            "q": "Is Stirling PDF safe to use?",
            "a": "PromptQuorum has not tested the app or audited its code, so this page makes no safety claim. The maker says documents are not uploaded in Local Only mode or on a self-hosted server, the code is public on GitHub, and its privacy policy says it does not sell personal information. XDA and Contabo report that analytics were on by default in the past; the current docs say browser analytics need the user's consent and server analytics can be switched off with a setting."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "**Judging by release and commit dates, Stirling PDF looks like a well-maintained option for local, browser or self-hosted PDF work, with open questions about licensing and the cloud-based AI features.** It has many installer formats, an API and active development (release 3.6.2 on 18 December 2026, latest commit on the main branch on 21 December 2026).",
          "Before relying on it, read the LICENSE, check the pricing page for current terms, decide which connection mode you will use and check how the AI features handle data. PromptQuorum has not tested the app, so this verdict rests on the maker's statements and public sources."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Stirling PDF website](https://www.stirling.com)",
          "[Download page](https://www.stirling.com/download)",
          "[Pricing page](https://www.stirling.com/pricing)",
          "[Privacy policy](https://www.stirling.com/legal/privacy-policy)",
          "[Terms of Service](https://www.stirling.com/terms-conditions)",
          "[Documentation: desktop install](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[Documentation: where your tools run](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[Documentation: Docker install](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[Documentation: JAR install](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[Documentation: OCR languages](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[Documentation: analytics and telemetry](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[Documentation: Stirling Cloud files and privacy](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[GitHub repository and README](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[GitHub release v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License (app/proprietary)](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Pocket-lint review](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo: BentoPDF vs Stirling PDF](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)",
          "[XDA Developers: replaced Stirling PDF](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Docling Review](/power-local-llm/docling-review) — an open-source document parsing library, from the same directory category.",
          "[OpenDataLoader PDF Review](/power-local-llm/opendataloader-pdf-review) — an open-source PDF parser, from the same directory category.",
          "[Local PDF Parsers Compared](/power-local-llm/local-pdf-parsers-compared) — a generated table of documented capabilities for PDF tools, Stirling PDF included.",
          "[The Complete Local LLM Software Directory](/directory) — the directory entry for Stirling PDF and related tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "Stirling PDF im Überblick: Open-Core-PDF-Toolkit für Desktop und Self-Hosting",
    "seoTitle": "Stirling PDF Überblick: Preise, Datenschutz, Installation",
    "intro": "Stirling PDF ist ein PDF-Toolkit, das als Desktop-App, im Browser über die Cloud des Herstellers, auf einem selbst gehosteten Server oder als API läuft. Dieser Überblick fasst zusammen, was der Hersteller und öffentliche Quellen sagen. PromptQuorum hat die App nicht getestet.",
    "metaDescription": "Überblick über Stirling PDF (StirlingPDF), den Open-Core-PDF-Editor für Desktop, Browser oder Server: Tarife, Lizenzgrenzen, Installation, Datenschutz.",
    "audience": "Privatpersonen, die einen lokalen PDF-Editor suchen, sowie IT- und Entwicklerteams, die selbst gehostete PDF-Automatisierung und API-Verarbeitung benötigen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stirling PDF Überblick",
    "targetKeywords": [
      "Stirling PDF Überblick",
      "Stirling PDF deutsch",
      "selbst gehosteter PDF-Editor",
      "Open-Source-PDF-Editor",
      "Stirling PDF Docker",
      "Adobe-Acrobat-Alternative"
    ],
    "leadAnswerBlock": "Stirling PDF ist ein Open-Core-PDF-Toolkit von Stirling PDF Inc., das PDFs bearbeitet, konvertiert, per OCR erkennt und schwärzt. Es läuft als Desktop-App, im Browser oder auf einem selbst gehosteten Server. GitHub listet Release 3.6.2 vom 18. Dezember 2026.",
    "quickAnswerTop": {
      "question": "Was ist Stirling PDF?",
      "answer": "Stirling PDF ist ein Open-Core-PDF-Toolkit, das PDFs bearbeitet, konvertiert, per OCR erkennt, schwärzt und stapelweise verarbeitet, als Desktop-App, im Browser, auf einem selbst gehosteten Server oder über eine API.",
      "bullets": [
        "Lizenz: MIT mit Ausnahmen; acht Verzeichnisse fallen unter die separate Stirling PDF User License.",
        "Preis: Laut Preisseite des Herstellers kostet Free 0 $ pro Monat, Team 1 $ pro Nutzer und Monat, angezeigt mit „Yearly billing“, Enterprise gibt es auf Anfrage.",
        "Plattformen: Windows, macOS, Linux, Browser (Stirling Cloud), Docker, Kubernetes, manueller .jar-Server.",
        "Nicht von PromptQuorum getestet."
      ]
    },
    "toc": [
      {
        "label": "Zusammenfassung",
        "anchor": "tldr"
      },
      {
        "label": "Überblick",
        "anchor": "overview"
      },
      {
        "label": "Bezugsquellen",
        "anchor": "get-it"
      },
      {
        "label": "Anforderungen",
        "anchor": "requirements"
      },
      {
        "label": "Funktionen",
        "anchor": "features"
      },
      {
        "label": "Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen geeignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Offene Fragen",
        "anchor": "could-not-verify"
      },
      {
        "label": "Alternativen",
        "anchor": "alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDF ist ein Open-Core-PDF-Toolkit, das PDFs bearbeitet, konvertiert, per OCR erkennt, schwärzt und stapelweise verarbeitet, als Desktop-App, im Browser, auf einem selbst gehosteten Server oder über eine API."
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDF ist ein PDF-Toolkit, das als Desktop-App, im Browser, auf einem selbst gehosteten Server oder als API läuft."
          }
        ],
        "items": [
          "**Stirling PDF ist ein Open-Core-PDF-Toolkit.** GitHub listet Release 3.6.2 (18. Dezember 2026); der jüngste Commit im Hauptzweig stammt vom 21. Dezember 2026.",
          "Es läuft als Desktop-App unter Windows, macOS und Linux, im Browser über die Stirling Cloud des Herstellers oder als selbst gehosteter Server per Docker, Kubernetes oder .jar.",
          "Laut Preisseite des Herstellers, gelesen am 23. Dezember 2026, kostet Free 0 $ pro Monat mit 1.000 Automatisierungs-Credits, Team 1 $ pro Nutzer und Monat, angezeigt mit „Yearly billing“ (die strukturierten Daten der Seite nennen außerdem 10 $ pro Nutzer und Jahr), mit 2.500 Credits, Enterprise gibt es auf Anfrage. Werkzeuge, die Sie von Hand im Editor ausführen, verbrauchen laut derselben Seite keine Credits.",
          "Die MIT-Lizenz hat Ausnahmen: Acht Verzeichnisse fallen unter die separate Stirling PDF User License. Diese erlaubt laut ihrem eigenen Text den Produktivbetrieb nur mit einer gültigen User License und gestattet interne Tests, Evaluierung oder minimale Nutzung ohne kostenpflichtiges Abonnement.",
          "Laut Dokumentation des Herstellers führt der Local-Only-Modus der Desktop-App Werkzeuge auf Ihrem Gerät aus. Die Stirling Cloud sendet Server-Werkzeuge wie OCR an die Server des Herstellers, und die KI-Funktionen nutzen Modelle von Anthropic (Claude) und Voyage-AI-Embeddings, die Prompts und Textauszüge erhalten, aber keine vollständigen Dateien.",
          "PromptQuorum hat die App nicht getestet."
        ]
      },
      "overview": {
        "id": "overview",
        "title": "Überblick",
        "content": [
          "**Stirling PDF ist ein PDF-Editor und eine Plattform zur Dokumentenverarbeitung, die Sie auf einem Desktop, auf einem eigenen Server oder im Browser über die Cloud des Herstellers betreiben können.** Hersteller ist Stirling PDF Inc., das sich in seiner [Datenschutzerklärung](https://www.stirling.com/legal/privacy-policy) als US-Unternehmen bezeichnet.",
          "Die [Startseite](https://www.stirling.com/) und die [Preisseite](https://www.stirling.com/pricing) des Herstellers, gelesen am 23. Dezember 2026, nennen mehr als 100 PDF-Werkzeuge, darunter 48 Formatkonvertierungen. Die [README](https://github.com/Stirling-Tools/Stirling-PDF) nennt mehr als 50, die Werkzeugzahl weicht also zwischen den eigenen Seiten des Herstellers ab. Die Startseite nennt außerdem mehr als 46 Mio. Downloads, eine Herstellerangabe ohne unabhängige Bestätigung.",
          "Über den Editor hinaus beschreibt der Hersteller Pipelines, die dieselben Schritte auf jedes eingehende Dokument anwenden, eine REST-API, einen MCP-Server, Anbindungen an S3, SFTP, Slack, Teams und Webhooks sowie einen KI-Assistenten. Das Projekt wird als Open Core beschrieben: Die README verweist auf Server-Plan- und Enterprise-Angebote.",
          "Die unabhängige Berichterstattung ist gemischt. [Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/) (Craig Donaldson, 18. September 2026) veröffentlichte eine positive Besprechung, die den Texteditor in einer Alpha-Phase nennt und feststellt, dass Acrobat für Personen, die PDF-Inhalte häufig bearbeiten, „still has an edge“ habe. XDA Developers veröffentlichte einen Erfahrungsbericht, „I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it“ (Yash Patel, 5. November 2025), in dem der Autor schreibt, er sei zu BentoPDF gewechselt, weil er sich an einem Cookie-Banner, Analyse-Cookies und einem „tracking pixel“ gestört habe, die laut Artikel standardmäßig aktiv waren und später optional wurden. [Contabo](https://contabo.com/blog/de/bentopdf-oder-stirling-pdf/), ein Hosting-Anbieter, schreibt, Stirling PDF habe früher eine standardmäßig aktivierte Analytics-Funktion enthalten, die später konfigurierbar wurde. PromptQuorum hat diese Angaben nicht überprüft; die Datenschutzerklärung und die Dokumentation des Herstellers sind die Primärquellen.",
          "Dieser Überblick beruht nicht auf praktischen Tests. Er fasst die Seiten des Herstellers und öffentliche Quellen zusammen; Aussagen des Herstellers sind als solche gekennzeichnet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "So erhalten Sie Stirling PDF",
        "content": [
          "**Sie können Stirling PDF mit einem nativen Desktop-Installer, einem einzelnen Docker-Befehl, Helm oder einer manuellen .jar installieren oder es über die Stirling Cloud im Browser öffnen.** Die [Download-Seite](https://www.stirling.com/download) und die [Installationsanleitung für die Desktop-App](https://docs.stirlingpdf.com/Desktop/Install/) nennen die Optionen, und das [GitHub-Release v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2) enthält die Installationsdateien.",
          "Der Schnellstart der README für einen Server lautet `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`, danach rufen Sie http://localhost:8080 auf. Laut [Docker-Anleitung](https://docs.stirlingpdf.com/Server/Install/Docker/) startet der Einrichtungsassistent, wenn Sie diese Adresse öffnen."
        ],
        "columns": [
          "Plattform",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Plattform": "Windows",
            "Bezugsquelle": "x64-.msi, ARM64-Setup-.exe oder winget"
          },
          {
            "Plattform": "macOS",
            "Bezugsquelle": "Universelle .dmg oder Homebrew-Cask"
          },
          {
            "Plattform": "Linux",
            "Bezugsquelle": "x86_64-.deb, -.rpm oder -.AppImage, oder AUR-Paket"
          },
          {
            "Plattform": "Docker",
            "Bezugsquelle": "Ein Befehl aus der README, siehe oben"
          },
          {
            "Plattform": "Kubernetes",
            "Bezugsquelle": "Helm laut [Kubernetes-Anleitung](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)"
          },
          {
            "Plattform": "Browser (Stirling Cloud)",
            "Bezugsquelle": "Auf der Herstellerseite registrieren, keine Installation"
          },
          {
            "Plattform": "Bare Metal / jedes OS mit Java",
            "Bezugsquelle": "Server-.jar; die [JAR-Anleitung](https://docs.stirlingpdf.com/Server/Install/JAR/) nennt Java 25"
          }
        ],
        "note": "PromptQuorum fand auf der am 23. Dezember 2026 gelesenen Download-Seite keinen Link zum App Store oder zu Google Play."
      },
      "requirements": {
        "id": "requirements",
        "title": "Anforderungen",
        "content": [
          "**Die am 23. Dezember 2026 gelesenen Installationsanleitungen des Herstellers nennen Betriebssysteme, Speicherempfehlungen für Docker und die Java-Version für die .jar.** CPU-, GPU- oder Festplatten-Mindestwerte nennen sie nicht."
        ],
        "columns": [
          "Punkt",
          "Aussage der Dokumentation"
        ],
        "rows": [
          {
            "Punkt": "Windows",
            "Aussage der Dokumentation": "Windows 10 oder 11 (Desktop-App)"
          },
          {
            "Punkt": "macOS",
            "Aussage der Dokumentation": "macOS 12 Monterey oder neuer, Apple Silicon oder Intel"
          },
          {
            "Punkt": "Linux",
            "Aussage der Dokumentation": "x86_64-Pakete im GitHub-Release"
          },
          {
            "Punkt": "Docker-Arbeitsspeicher",
            "Aussage der Dokumentation": "Empfohlen 2 GB ultra-lite, 4 GB latest, 6 GB latest-fat"
          },
          {
            "Punkt": "Docker-Architekturen",
            "Aussage der Dokumentation": "amd64 und arm64"
          },
          {
            "Punkt": "Java (.jar-Server)",
            "Aussage der Dokumentation": "Java 25"
          },
          {
            "Punkt": "GPU",
            "Aussage der Dokumentation": "Nicht angegeben"
          },
          {
            "Punkt": "Festplatte",
            "Aussage der Dokumentation": "Nicht angegeben"
          }
        ],
        "note": "Laut Docker-Anleitung hat das ultra-lite-Image kein OCR, und das latest-fat-Image ergänzt eine KI-Engine, die ausgeschaltet bleibt, bis man sie einschaltet. Contabo, ein Hosting-Anbieter mit VPS-Angebot, beschreibt das Backend als dauerhaft laufenden Java-Prozess, der auch im Leerlauf Arbeitsspeicher belegt. Prüfen Sie die Dokumentation des Herstellers, bevor Sie es auf kleiner Hardware einsetzen."
      },
      "features": {
        "id": "features",
        "title": "Funktionen",
        "content": [
          "**Der Hersteller nennt einen breiten Werkzeugumfang sowie Automatisierungs- und API-Funktionen.** Alle folgenden Punkte sind Herstellerangaben von am 23. Dezember 2026 gelesenen Seiten; PromptQuorum hat sie nicht getestet."
        ],
        "items": [
          "Mehr als 100 PDF-Werkzeuge laut Start- und Preisseite des Herstellers (die README nennt mehr als 50): bearbeiten, zusammenführen, teilen, signieren, schwärzen, konvertieren, OCR, komprimieren, darunter 48 Formatkonvertierungen.",
          "Pipelines, die dieselben Schritte auf jedes eingehende Dokument anwenden, mit Quellen und Zielen wie S3, SFTP, FTP und Netzlaufwerken, einem als CSV exportierbaren Ausführungsprotokoll und einer Prüfwarteschlange (Review) für fehlgeschlagene oder angehaltene Dokumente.",
          "REST-API für nahezu alle Werkzeuge sowie ein MCP-Server.",
          "KI-Assistent, der Fragen zu den Dateien in Ihrem Arbeitsbereich beantwortet und Werkzeuge nach Anweisungen in normaler Sprache ausführt; die Dokumentation nennt außerdem einen Rechenprüfer, einen PDF-Kommentar-Agenten und das Erstellen von PDFs aus einem Prompt.",
          "SSO und Auditing, in der README als „Enterprise-grade“ beschrieben. Laut Preisseite ist OAuth2- bzw. OIDC-Single-Sign-on in jedem Tarif enthalten; SAML-2.0-Single-Sign-on, Audit-Protokolle, SCIM-Provisionierung und Air-Gap-Betrieb stehen unter Enterprise.",
          "Oberfläche in mehr als 40 Sprachen laut README; das GitHub-Repository enthält 43 Sprachordner.",
          "OCR: Laut Docker-Anleitung enthalten die Standard-Images Tesseract und OCRmyPDF. In der Desktop-App braucht OCR laut Dokumentation meist die Stirling Cloud oder einen Server.",
          "Laut Pocket-lint befand sich der Texteditor zum Zeitpunkt der Besprechung (18. September 2026) in einer Alpha-Phase."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz",
        "content": [
          "**Laut Dokumentation des Herstellers hängt es von der Betriebsart ab, wo Ihre Dokumente verarbeitet werden.** Im Local-Only-Modus der Desktop-App läuft jedes Werkzeug auf Ihrem Computer, und nichts wird hochgeladen; Werkzeuge, die die eingebaute Engine nicht ausführen kann, zeigen ein Cloud-Symbol und verlangen die Anmeldung bei der Stirling Cloud oder die Verbindung zu einem Server. Die Dokumentation nennt OCR, Auto Rotate und PDF zu CBR unter den Werkzeugen, die meist die Cloud oder einen Server brauchen ([Wo Werkzeuge laufen](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)).",
          "Laut Dokumentation geschieht in der Stirling Cloud das Ansehen und Umordnen von Seiten im Browser, während Server-Werkzeuge wie Komprimieren, OCR, Konvertieren und Wasserzeichen an die Server von Stirling gesendet, dort verarbeitet und zurückgegeben werden ([Dateien und Datenschutz](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)). Bei einem selbst gehosteten Server werden die Dateien laut Preisseite auf Ihrer eigenen Infrastruktur verarbeitet, und der Server kann ohne Internetverbindung laufen.",
          "Die KI-Funktionen sind standardmäßig nicht lokal. Laut [Datenschutzerklärung](https://www.stirling.com/legal/privacy-policy) (zuletzt aktualisiert am 26. November 2026) nutzen die Funktionen Klassifizierung, Extraktion, Schwärzungshilfe und Stirling Assistant Modelle von Anthropic, das Prompts und Anfragen erhält, und von Voyage AI, das extrahierte Textauszüge zur Erzeugung von Embeddings erhält, wenn Retrieval-Funktionen aktiv sind. Die Erklärung besagt, dass keine vollständigen Kundendateien an einen KI-Anbieter übertragen werden und dass keiner der beiden Anbieter die Daten zum Training von Modellen nutzt; sie besagt außerdem, dass Prompts, Anfragen und Auszüge personenbezogene Daten enthalten können. Der KI-Assistent ist im Local-Only-Modus der Desktop-App nicht verfügbar. Auf einem selbst gehosteten Server ist KI ausgeschaltet, bis ein Administrator sie einrichtet; die [Dokumentation zu Modellanbietern](https://docs.stirlingpdf.com/Server/AI/Model-Providers/) nennt Anthropic, OpenAI, Ollama und eigene OpenAI-kompatible Endpunkte und besagt, dass der Modellverkehr in Ihrem Netzwerk bleibt, wenn Sprach- und Embedding-Modell auf lokale Endpunkte zeigen.",
          "Zur Telemetrie sagt die [Analytics-Seite](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/), dass ein selbst gehosteter Server bei aktivierter Analyse anonyme Nutzungsdaten an PostHog (EU-Server) senden kann, niemals Dokumentinhalte. Der Browser sendet Ereignisse an PostHog und ein Scarf-Pixel erst, nachdem der Nutzer das Einwilligungsbanner akzeptiert hat; der Einrichtungsassistent fragt den ersten Administrator, und `system.enableAnalytics: false` schaltet alles ab. Laut Datenschutzerklärung übertragen kostenpflichtige selbst gehostete Installationen Lizenzprüfungs- und Nutzungsmessdaten (Prozessanzahl, Dateigrößen, Datei-Hashes), die nie Dateiinhalte oder Dateinamen enthalten. XDA und Contabo berichten, dass die Analyse früher standardmäßig aktiv war; PromptQuorum hat den Code nicht geprüft.",
          "Zu Konten sagt die Download-Seite, die Desktop-App funktioniere offline und lokale Werkzeuge bräuchten kein Konto; der Startbildschirm bietet „Continue without signing in“ für den Local-Only-Modus an. Die Stirling Cloud, der KI-Assistent und kostenpflichtige Tarife brauchen ein Konto; laut Datenschutzerklärung sind Kontokennungen und Abrechnungsdaten erforderlich, um ein Konto oder einen kostenpflichtigen Tarif bereitzustellen."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen geeignet",
        "items": [
          "**Es eignet sich für Menschen, die PDFs auf eigener Hardware verarbeiten möchten.**",
          "Menschen, die PDFs lokal bearbeiten möchten, statt sie bei Online-Konvertern hochzuladen.",
          "IT- und Entwicklerteams, die eine selbst gehostete PDF-API oder Batch-Pipelines unter Docker oder Kubernetes wollen.",
          "Nutzer, die einen Desktop-PDF-Editor mit Schwärzen und Signieren suchen; der Hersteller bietet einen Free-Tarif, und von Hand ausgeführte Werkzeuge verbrauchen laut [Preisseite](https://www.stirling.com/pricing) keine Credits. OCR braucht in der Desktop-App meist die Stirling Cloud oder einen Server."
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "Offene Fragen",
        "items": [
          "**Einige entscheidungsrelevante Punkte bleiben offen, nachdem PromptQuorum die Seiten des Herstellers am 23. Dezember 2026 gelesen hat.**",
          "Credits und Bedingungen: Laut Preisseite deckt ein Credit in der Stirling Cloud eine Datei ab und auf einem eigenen Server eine Einheit pro 25 Seiten oder 5 MB. PromptQuorum hat nicht getestet, wie Credits je Werkzeug gezählt werden, und die EULA & Commercial Terms nicht gelesen, die laut den Nutzungsbedingungen des Herstellers Preise, Messgrößen und Tarifdefinitionen enthalten.",
          "Vollständige Lizenzierung: Die LICENSE ordnet acht Verzeichnisse (app/proprietary, app/saas, engine/, vier Pfade unter frontend/src/editor sowie frontend/src/processor) der Stirling PDF User License zu. PromptQuorum hat diesen Text gelesen, aber nicht zugeordnet, welche Funktionen in diesen Verzeichnissen liegen. Wer für alle Komponenten eine rein quelloffene Lizenz braucht, sollte die LICENSE lesen und beim Hersteller nachfragen.",
          "Systemanforderungen: Die gelesene Dokumentation nennt keine CPU-, GPU- oder Festplatten-Mindestwerte.",
          "KI-Funktionen: Datenschutzerklärung und Dokumentation nennen für die Cloud-KI Anthropic und Voyage AI. PromptQuorum hat nicht getestet, was der Assistent in der Praxis sendet oder wie gut seine Ergebnisse sind; die Aussage, dass keine vollständigen Kundendateien übertragen werden, stammt vom Hersteller.",
          "Telemetrie in der aktuellen Version: PromptQuorum hat die Dokumentation des Herstellers gelesen, aber weder den Code noch den Netzwerkverkehr untersucht.",
          "Die Angabe „mehr als 46 Mio. Downloads“ auf der Startseite ist eine Herstellerangabe ohne unabhängige Bestätigung.",
          "Die Aussagen des XDA-Artikels zu Cookie-Banner, Analyse-Cookies und Tracking-Pixel sind die eigene Schilderung des Autors und wurden nicht unabhängig überprüft.",
          "Firmensitz: Die Datenschutzerklärung nennt eine Postadresse in San Francisco und bezeichnet den Hersteller als US-Unternehmen."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Alternativen",
        "content": [
          "**Die Quellen nennen drei Alternativen, doch PromptQuorum hat sie nicht praktisch verglichen.** Die folgenden Hinweise geben nur wieder, was die Quellen sagen."
        ],
        "columns": [
          "Alternative",
          "Aussage der Quellen"
        ],
        "rows": [
          {
            "Alternative": "BentoPDF",
            "Aussage der Quellen": "Selbst gehostetes PDF-Toolkit, das in einem [Contabo-Artikel](https://contabo.com/blog/de/bentopdf-oder-stirling-pdf/) direkt mit Stirling PDF verglichen wird. Contabo, ein Hosting-Anbieter, schreibt, BentoPDF verarbeite Dateien im Browser, Stirling PDF dagegen auf einem Server."
          },
          {
            "Alternative": "Adobe Acrobat",
            "Aussage der Quellen": "Kommerzieller PDF-Editor, den ein Pocket-lint-Rezensent nach eigener Aussage durch Stirling PDF ersetzt hat; Pocket-lint schreibt außerdem, Acrobat habe für Personen, die PDF-Inhalte häufig bearbeiten, „still has an edge“."
          },
          {
            "Alternative": "PDFsam Basic",
            "Aussage der Quellen": "Desktop-Werkzeug für Windows, macOS und Linux. Die [Produktseite](https://pdfsam.org/pdfsam-basic/) nennt sechs Werkzeuge, sagt, alles laufe lokal, und nennt die AGPL-Lizenz; OCR erwähnt die am 23. Dezember 2026 gelesene Seite nicht."
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Ist Stirling PDF kostenlos?",
            "a": "Laut [Preisseite](https://www.stirling.com/pricing) des Herstellers, gelesen am 23. Dezember 2026, kostet der Free-Tarif 0 $ pro Monat und enthält 1.000 Automatisierungs-Credits, für 1 Nutzer in der Stirling Cloud oder bis zu 5 Nutzer auf Ihrem eigenen Server. Ob Free den Produktivbetrieb abdeckt, hängt von den Bedingungen der Stirling PDF User License ab (siehe die Lizenzantwort unten). Team kostet 1 $ pro Nutzer und Monat, angezeigt mit „Yearly billing“ (die strukturierten Daten der Seite nennen außerdem 10 $ pro Nutzer und Jahr), Enterprise gibt es auf Anfrage. Werkzeuge, die Sie von Hand im Editor ausführen, verbrauchen keine Credits; Automatisierungen, Pipelines, KI, API und MCP schon. Das Projekt ist Open Core, und die MIT-Lizenz hat Ausnahmen."
          },
          {
            "q": "Ist es wirklich Open Source?",
            "a": "Die LICENSE ist MIT, legt aber fest, dass acht Verzeichnisse (app/proprietary, app/saas, engine/, vier Pfade unter frontend/src/editor sowie frontend/src/processor) eigene Lizenzen haben. PromptQuorum hat den Text in diesen Verzeichnissen am 23. Dezember 2026 gelesen: Es ist die Stirling PDF User License, die den Produktivbetrieb nur mit einer gültigen User License erlaubt und interne Tests, Evaluierung oder minimale Nutzung ohne kostenpflichtiges Abonnement gestattet. Die README nennt das Projekt Open Core."
          },
          {
            "q": "Wie installiere ich es schnell?",
            "a": "Führen Sie den Docker-Befehl aus der README aus und öffnen Sie dann http://localhost:8080; laut Docker-Anleitung startet der Einrichtungsassistent, wenn Sie diese Adresse öffnen. Für die Desktop-App bietet die Download-Seite Installer für Windows und macOS sowie eine Linux-Anleitung, und das GitHub-Release v3.6.2 enthält außerdem .msi-, Setup-.exe-, .dmg-, .deb-, .rpm- und .AppImage-Dateien. Die Installationsanleitung der Desktop-App nennt winget- und Homebrew-Pakete."
          },
          {
            "q": "Verlassen meine Dateien meinen Rechner?",
            "a": "Laut Dokumentation des Herstellers kommt es auf die Betriebsart an. Im Local-Only-Modus der Desktop-App laufen die Werkzeuge auf Ihrem Computer und nichts wird hochgeladen, einige Werkzeuge brauchen aber die Stirling Cloud oder einen Server. In der Stirling Cloud werden Server-Werkzeuge an die Server des Herstellers gesendet. Auf einem selbst gehosteten Server werden Dateien auf Ihrer Infrastruktur verarbeitet. Bei der Cloud-KI senden die KI-Werkzeuge Prompts und Textauszüge, keine vollständigen Dateien, an Anthropic und Voyage AI; für eine selbst gehostete KI-Engine beschreibt die Dokumentation lokale Modelle."
          },
          {
            "q": "Welche Plattformen werden unterstützt?",
            "a": "Desktop-Apps für Windows 10 oder 11, macOS 12 oder neuer und Linux (x86_64-Pakete im GitHub-Release) sowie Docker, Kubernetes (Helm) und eine manuelle .jar-Server-Einrichtung. Die Browser-Oberfläche liefert der selbst gehostete Server, und die Stirling Cloud läuft im Browser."
          },
          {
            "q": "Funktioniert Stirling PDF offline?",
            "a": "Laut Download-Seite führt die Desktop-App den Editor und die meisten Werkzeuge auf Ihrem Computer aus, funktioniert offline und braucht für lokale Werkzeuge kein Konto. Die Dokumentation ergänzt, dass OCR, Auto Rotate und einige weitere Werkzeuge meist die Stirling Cloud oder einen Server brauchen und dass der KI-Assistent im Local-Only-Modus nicht verfügbar ist. Laut Preisseite kann ein selbst gehosteter Server ohne Internetverbindung laufen."
          },
          {
            "q": "Wie viel Arbeitsspeicher braucht das Docker-Image?",
            "a": "Die Docker-Anleitung empfiehlt 2 GB für das ultra-lite-Image (ohne OCR), 4 GB für das Standard-Image latest und 6 GB oder mehr für latest-fat, das eine KI-Engine mitbringt, die ausgeschaltet bleibt, bis man sie einschaltet. Der .jar-Weg braucht laut JAR-Anleitung Java 25. Die gelesene Dokumentation nennt keine CPU-, GPU- oder Festplatten-Mindestwerte."
          },
          {
            "q": "Welche OCR-Sprachen bringt das Docker-Image mit?",
            "a": "Laut Anleitung zu den OCR-Sprachen enthalten die Standard-Docker-Images Englisch, Deutsch, Französisch, Portugiesisch und vereinfachtes Chinesisch, das ultra-lite-Image hat kein OCR und laut Docker-Anleitung auch keine CJK-Schriften für Office-Konvertierungen. Andere Sprachen brauchen ein Tesseract-Sprachpaket, entweder in den App-Einstellungen heruntergeladen oder als Volume unter /usr/share/tessdata eingebunden, zum Beispiel jpn.traineddata für Japanisch oder kor.traineddata für Koreanisch aus dem Repository tesseract-ocr/tessdata."
          },
          {
            "q": "Hat Stirling PDF eine deutsche Oberfläche?",
            "a": "Die README nennt mehr als 40 Sprachen. Das GitHub-Repository enthält 43 Sprachordner, darunter de-DE, es-ES, fr-FR, ja-JP, ko-KR, pt-BR, zh-CN und ar-AR (gelesen am 23. Dezember 2026). Ein Sprachordner de-DE ist vorhanden; ob die Oberfläche vollständig auf Deutsch läuft, hat PromptQuorum nicht geprüft."
          },
          {
            "q": "Ist Stirling PDF sicher in der Anwendung?",
            "a": "PromptQuorum hat die App nicht getestet und den Code nicht geprüft; diese Seite trifft deshalb keine Sicherheitsaussage. Der Hersteller sagt, Dokumente würden im Local-Only-Modus und auf einem selbst gehosteten Server nicht hochgeladen, der Code sei öffentlich auf GitHub einsehbar, und seine Datenschutzerklärung besagt, dass er keine personenbezogenen Daten verkauft. XDA und Contabo berichten, die Analyse sei früher standardmäßig aktiv gewesen; laut aktueller Dokumentation braucht die Browser-Analyse die Einwilligung des Nutzers, und die Server-Analyse lässt sich per Einstellung abschalten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "**Nach den Release- und Commit-Daten wirkt Stirling PDF wie eine gut gepflegte Option für lokale, browserbasierte oder selbst gehostete PDF-Arbeit, mit offenen Fragen zur Lizenzierung und zu den cloudbasierten KI-Funktionen.** Es bietet viele Installationsformate, eine API und aktive Entwicklung (Release 3.6.2 am 18. Dezember 2026, jüngster Commit im Hauptzweig am 21. Dezember 2026).",
          "Bevor Sie sich darauf verlassen, lesen Sie die LICENSE, sehen Sie auf der Preisseite die aktuellen Bedingungen ein, entscheiden Sie, welche Betriebsart Sie nutzen, und prüfen Sie, wie die KI-Funktionen mit Daten umgehen. PromptQuorum hat die App nicht getestet; dieses Fazit beruht daher auf Aussagen des Herstellers und öffentlichen Quellen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Stirling PDF](https://www.stirling.com)",
          "[Download-Seite](https://www.stirling.com/download)",
          "[Preisseite](https://www.stirling.com/pricing)",
          "[Datenschutzerklärung](https://www.stirling.com/legal/privacy-policy)",
          "[Nutzungsbedingungen](https://www.stirling.com/terms-conditions)",
          "[Dokumentation: Desktop-Installation](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[Dokumentation: Wo Werkzeuge laufen](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[Dokumentation: Docker-Installation](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[Dokumentation: JAR-Installation](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[Dokumentation: OCR-Sprachen](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[Dokumentation: Analytics und Telemetrie](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[Dokumentation: Stirling Cloud, Dateien und Datenschutz](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[GitHub-Repository und README](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[GitHub-Release v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License (app/proprietary)](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Pocket-lint-Besprechung](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo: BentoPDF vs. Stirling PDF](https://contabo.com/blog/de/bentopdf-oder-stirling-pdf/)",
          "[XDA Developers: Stirling PDF ersetzt](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Docling Review](/de/power-local-llm/docling-review) — eine quelloffene Bibliothek zum Parsen von Dokumenten, aus derselben Verzeichniskategorie.",
          "[OpenDataLoader PDF Review](/de/power-local-llm/opendataloader-pdf-review) — ein quelloffener PDF-Parser, aus derselben Verzeichniskategorie.",
          "[Lokale PDF-Parser im Vergleich](/de/power-local-llm/local-pdf-parsers-compared) — eine erzeugte Tabelle dokumentierter Fähigkeiten von PDF-Werkzeugen, darunter Stirling PDF.",
          "[Das vollständige Verzeichnis für lokale LLM-Software](/de/directory) — der Verzeichniseintrag für Stirling PDF und verwandte Tools."
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-de.webp"
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "Avis sur Stirling PDF : boîte à outils PDF open-core pour poste et auto-hébergement",
    "seoTitle": "Avis Stirling PDF : fonctions, installation, vie privée",
    "intro": "Stirling PDF est une boîte à outils PDF qui fonctionne comme application de bureau, dans un navigateur via le cloud de l'éditeur, sur un serveur auto-hébergé ou comme API. Cet avis résume ce que disent l'éditeur et des sources publiques. PromptQuorum n'a pas testé l'application.",
    "metaDescription": "Avis sur Stirling PDF, éditeur PDF open-core pour poste, navigateur ou auto-hébergement : offres, limites de licence, installation et vie privée.",
    "audience": "Particuliers qui veulent un éditeur PDF local, et équipes informatiques ou de développement qui ont besoin d'une automatisation PDF auto-hébergée et d'un traitement par API.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Stirling PDF",
    "targetKeywords": [
      "avis Stirling PDF",
      "Stirling PDF gratuit",
      "éditeur PDF auto-hébergé",
      "éditeur PDF open source",
      "Stirling PDF Docker",
      "alternative à Adobe Acrobat"
    ],
    "leadAnswerBlock": "Stirling PDF est une boîte à outils PDF open-core de Stirling PDF Inc. qui modifie, convertit, passe à l'OCR et caviarde des PDF. Elle fonctionne comme application de bureau, dans un navigateur ou sur un serveur auto-hébergé. GitHub indique la version 3.6.2, publiée le 18 décembre 2026.",
    "quickAnswerTop": {
      "question": "Qu'est-ce que Stirling PDF ?",
      "answer": "Stirling PDF est une boîte à outils PDF open-core qui modifie, convertit, passe à l'OCR, caviarde et traite par lots des PDF, comme application de bureau, dans un navigateur, sur un serveur auto-hébergé ou via une API.",
      "bullets": [
        "Licence : MIT avec exceptions ; huit répertoires relèvent de la Stirling PDF User License distincte.",
        "Prix : selon la page tarifaire de l'éditeur, Free coûte 0 $ par mois, Team 1 $ par utilisateur et par mois, affiché avec « Yearly billing », Enterprise sur devis.",
        "Plateformes : Windows, macOS, Linux, navigateur (Stirling Cloud), Docker, Kubernetes, serveur .jar manuel.",
        "Non testé par PromptQuorum."
      ]
    },
    "toc": [
      {
        "label": "Points clés",
        "anchor": "tldr"
      },
      {
        "label": "Présentation",
        "anchor": "overview"
      },
      {
        "label": "Comment l'obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Prérequis",
        "anchor": "requirements"
      },
      {
        "label": "Fonctionnalités",
        "anchor": "features"
      },
      {
        "label": "Vie privée",
        "anchor": "privacy"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Questions ouvertes",
        "anchor": "could-not-verify"
      },
      {
        "label": "Alternatives",
        "anchor": "alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDF est une boîte à outils PDF open-core qui modifie, convertit, passe à l'OCR, caviarde et traite par lots des PDF, comme application de bureau, dans un navigateur, sur un serveur auto-hébergé ou via une API."
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDF est une boîte à outils PDF qui fonctionne comme application de bureau, dans un navigateur, sur un serveur auto-hébergé ou comme API."
          }
        ],
        "items": [
          "**Stirling PDF est une boîte à outils PDF open-core.** GitHub indique la version 3.6.2 (18 décembre 2026), et le dernier commit sur la branche principale date du 21 décembre 2026.",
          "Elle fonctionne comme application de bureau sous Windows, macOS et Linux, dans un navigateur via Stirling Cloud, le cloud de l'éditeur, ou comme serveur auto-hébergé via Docker, Kubernetes ou un fichier .jar.",
          "Selon la page tarifaire de l'éditeur, lue le 23 décembre 2026, Free coûte 0 $ par mois avec 1 000 crédits d'automatisation, Team coûte 1 $ par utilisateur et par mois, affiché avec « Yearly billing » (les données structurées de la page indiquent aussi 10 $ par utilisateur et par an), avec 2 500 crédits, et Enterprise est sur devis. Les outils lancés à la main dans l'éditeur n'utilisent aucun crédit, selon la même page.",
          "La licence MIT comporte des exceptions : huit répertoires relèvent de la Stirling PDF User License distincte, qui, d'après son propre texte, n'autorise l'usage en production qu'avec une User License valide et permet l'essai interne, l'évaluation ou un usage minimal sans abonnement payant.",
          "Selon la documentation de l'éditeur, le mode Local Only de l'application de bureau exécute les outils sur votre appareil. Stirling Cloud envoie les outils serveur, comme l'OCR, aux serveurs de l'éditeur, et les fonctions d'IA utilisent des modèles d'Anthropic (Claude) et des embeddings de Voyage AI, qui reçoivent des prompts et des extraits de texte, mais pas des fichiers entiers.",
          "PromptQuorum n'a pas testé l'application."
        ]
      },
      "overview": {
        "id": "overview",
        "title": "Présentation",
        "content": [
          "**Stirling PDF est un éditeur PDF et une plateforme de traitement de documents que vous pouvez exécuter sur un poste, sur votre propre serveur ou dans un navigateur via le cloud de l'éditeur.** L'éditeur est Stirling PDF Inc., qui se présente comme une société américaine dans sa [politique de confidentialité](https://www.stirling.com/legal/privacy-policy).",
          "La [page d'accueil](https://www.stirling.com/) et la [page tarifaire](https://www.stirling.com/pricing) de l'éditeur, lues le 23 décembre 2026, annoncent plus de 100 outils PDF, dont 48 conversions de format. Le [README](https://github.com/Stirling-Tools/Stirling-PDF) parle de plus de 50, le nombre d'outils diffère donc d'une page de l'éditeur à l'autre. La page d'accueil annonce aussi plus de 46 millions de téléchargements, une affirmation de l'éditeur sans confirmation indépendante.",
          "Au-delà de l'éditeur, l'éditeur décrit des pipelines qui appliquent les mêmes étapes à chaque document entrant, une API REST, un serveur MCP, des connexions vers S3, SFTP, Slack, Teams et des webhooks, ainsi qu'un assistant d'IA. Le projet est décrit comme open-core : le README renvoie vers les offres Server Plan et Enterprise.",
          "La couverture indépendante est partagée. [Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/) (Craig Donaldson, 18 septembre 2026) a publié un test positif qui indique que l'éditeur de texte est en phase Alpha et qu'Acrobat « still has an edge » pour ceux qui modifient souvent le contenu des PDF. XDA Developers a publié un témoignage à la première personne, « I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it » (Yash Patel, 5 novembre 2025), dans lequel l'auteur dit être passé à BentoPDF à cause d'une bannière de cookies, de cookies d'analyse et d'un « tracking pixel » qui, selon l'article, étaient actifs par défaut puis devenus optionnels. [Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/), un hébergeur, écrit que Stirling PDF intégrait auparavant une fonction d'analyse activée par défaut, rendue ensuite configurable. PromptQuorum n'a pas vérifié ces affirmations ; la politique de confidentialité et la documentation de l'éditeur sont les sources primaires.",
          "Cet avis ne repose pas sur des tests pratiques. Il résume les pages de l'éditeur et des sources publiques, et les déclarations de l'éditeur sont attribuées comme telles."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Comment obtenir Stirling PDF",
        "content": [
          "**Vous pouvez installer Stirling PDF avec un installateur de bureau natif, une seule commande Docker, Helm ou un .jar manuel, ou l'ouvrir dans le navigateur via Stirling Cloud.** La [page de téléchargement](https://www.stirling.com/download) et le [guide d'installation du bureau](https://docs.stirlingpdf.com/Desktop/Install/) listent les options, et la [version GitHub v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2) contient les fichiers d'installation.",
          "Le démarrage rapide du README pour un serveur est `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`, suivi de l'ouverture de http://localhost:8080. Selon le [guide Docker](https://docs.stirlingpdf.com/Server/Install/Docker/), l'ouverture de cette adresse lance l'assistant de configuration."
        ],
        "columns": [
          "Plateforme",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Plateforme": "Windows",
            "Comment l'obtenir": ".msi x64, installateur .exe ARM64 ou winget"
          },
          {
            "Plateforme": "macOS",
            "Comment l'obtenir": ".dmg universel ou cask Homebrew"
          },
          {
            "Plateforme": "Linux",
            "Comment l'obtenir": ".deb, .rpm ou .AppImage x86_64, ou paquet AUR"
          },
          {
            "Plateforme": "Docker",
            "Comment l'obtenir": "Une commande du README, indiquée ci-dessus"
          },
          {
            "Plateforme": "Kubernetes",
            "Comment l'obtenir": "Helm, selon le [guide Kubernetes](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)"
          },
          {
            "Plateforme": "Navigateur (Stirling Cloud)",
            "Comment l'obtenir": "Inscription sur le site de l'éditeur, rien à installer"
          },
          {
            "Plateforme": "Sans conteneur / tout OS avec Java",
            "Comment l'obtenir": ".jar serveur ; le [guide JAR](https://docs.stirlingpdf.com/Server/Install/JAR/) cite Java 25"
          }
        ],
        "note": "PromptQuorum n'a trouvé aucun lien vers l'App Store ou Google Play sur la page de téléchargement lue le 23 décembre 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Prérequis",
        "content": [
          "**Les guides d'installation de l'éditeur, lus le 23 décembre 2026, indiquent les systèmes d'exploitation, des suggestions de mémoire pour Docker et la version de Java pour le .jar.** Ils n'indiquent aucun minimum de CPU, de GPU ni de disque."
        ],
        "columns": [
          "Élément",
          "Selon la documentation"
        ],
        "rows": [
          {
            "Élément": "Windows",
            "Selon la documentation": "Windows 10 ou 11 (application de bureau)"
          },
          {
            "Élément": "macOS",
            "Selon la documentation": "macOS 12 Monterey ou ultérieur, Apple silicon ou Intel"
          },
          {
            "Élément": "Linux",
            "Selon la documentation": "Paquets x86_64 dans la version GitHub"
          },
          {
            "Élément": "Mémoire Docker",
            "Selon la documentation": "Suggérée : 2 Go ultra-lite, 4 Go latest, 6 Go latest-fat"
          },
          {
            "Élément": "Architectures Docker",
            "Selon la documentation": "amd64 et arm64"
          },
          {
            "Élément": "Java (serveur .jar)",
            "Selon la documentation": "Java 25"
          },
          {
            "Élément": "GPU",
            "Selon la documentation": "Non indiqué"
          },
          {
            "Élément": "Disque",
            "Selon la documentation": "Non indiqué"
          }
        ],
        "note": "Selon le guide Docker, l'image ultra-lite n'a pas d'OCR et l'image latest-fat ajoute un moteur d'IA qui reste désactivé tant qu'on ne l'active pas. Contabo, un hébergeur qui vend des VPS, décrit le backend comme un processus Java persistant qui occupe de la mémoire même au repos. Consultez la documentation de l'éditeur avant un déploiement sur du petit matériel."
      },
      "features": {
        "id": "features",
        "title": "Fonctionnalités",
        "content": [
          "**L'éditeur annonce un large éventail d'outils ainsi que des fonctions d'automatisation et d'API.** Tous les éléments ci-dessous sont des affirmations de l'éditeur tirées de pages lues le 23 décembre 2026 ; PromptQuorum ne les a pas testées."
        ],
        "items": [
          "Plus de 100 outils PDF sur la page d'accueil et la page tarifaire de l'éditeur (le README parle de plus de 50) : modifier, fusionner, diviser, signer, caviarder, convertir, OCR, compresser, dont 48 conversions de format.",
          "Pipelines qui appliquent les mêmes étapes à chaque document entrant, avec des sources et des destinations comme S3, SFTP, FTP et partages réseau, un journal d'exécution exportable en CSV et une file de révision pour les documents en échec ou en attente.",
          "API REST pour presque tous les outils, plus un serveur MCP.",
          "Assistant d'IA qui répond à des questions sur les fichiers de votre espace de travail et lance des outils à partir de demandes en langage courant ; la documentation cite aussi un vérificateur de calculs, un agent de commentaires PDF et la création de PDF à partir d'un prompt.",
          "SSO et audit, décrits comme « Enterprise-grade » dans le README. Selon la page tarifaire, l'authentification unique OAuth2 ou OIDC est incluse dans chaque offre ; l'authentification unique SAML 2.0, la journalisation d'audit, le provisionnement SCIM et le déploiement isolé du réseau (air-gapped) figurent sous Enterprise.",
          "Interface en plus de 40 langues selon le README ; le dépôt GitHub contient 43 dossiers de langue.",
          "OCR : selon le guide Docker, les images standard incluent Tesseract et OCRmyPDF. Dans l'application de bureau, l'OCR nécessite en général Stirling Cloud ou un serveur, selon la documentation.",
          "Selon Pocket-lint, l'éditeur de texte était en phase Alpha au moment de son test (18 septembre 2026)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Vie privée",
        "content": [
          "**Selon la documentation de l'éditeur, l'endroit où vos documents sont traités dépend de la façon dont vous exécutez l'application.** Dans le mode Local Only de l'application de bureau, chaque outil s'exécute sur votre ordinateur et rien n'est envoyé ; les outils que son moteur intégré ne peut pas exécuter affichent un badge cloud et demandent de se connecter à Stirling Cloud ou à un serveur. La documentation cite l'OCR, Auto Rotate et PDF to CBR parmi les outils qui nécessitent en général le cloud ou un serveur ([où s'exécutent les outils](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)).",
          "Sur Stirling Cloud, la documentation indique que l'affichage et le réarrangement des pages se font dans votre navigateur, tandis que les outils serveur comme la compression, l'OCR, la conversion et le filigrane sont envoyés aux serveurs de Stirling, traités puis renvoyés ([Fichiers et confidentialité](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)). Sur un serveur auto-hébergé, la page tarifaire indique que les fichiers sont traités sur votre propre infrastructure et qu'un serveur peut fonctionner sans connexion internet.",
          "Les fonctions d'IA ne sont pas locales par défaut. Selon la [politique de confidentialité](https://www.stirling.com/legal/privacy-policy) (dernière mise à jour le 26 novembre 2026), les fonctions de classification, d'extraction, d'aide au caviardage et Stirling Assistant utilisent des modèles d'Anthropic, qui reçoit les prompts et les requêtes, et de Voyage AI, qui reçoit des extraits de texte pour créer des embeddings lorsque les fonctions de recherche sont activées. La politique indique qu'aucun fichier client complet n'est transmis à un fournisseur d'IA et qu'aucun des deux fournisseurs n'utilise les données pour entraîner des modèles ; elle précise aussi que les prompts, les requêtes et les extraits peuvent contenir des données personnelles. L'assistant d'IA n'est pas disponible dans le mode Local Only du bureau. Sur un serveur auto-hébergé, l'IA est désactivée tant qu'un administrateur ne la configure pas ; la [documentation des fournisseurs de modèles](https://docs.stirlingpdf.com/Server/AI/Model-Providers/) cite Anthropic, OpenAI, Ollama et des points d'accès personnalisés compatibles OpenAI, et indique que pointer le modèle de langage et le modèle d'embedding vers des points d'accès locaux garde le trafic des modèles sur votre réseau.",
          "Sur la télémétrie, la [page d'analyse](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/) indique qu'un serveur auto-hébergé peut envoyer des données d'usage anonymes à PostHog (serveurs de l'UE) lorsque l'analyse est activée, jamais le contenu des documents. Le navigateur envoie des événements à PostHog et un pixel Scarf seulement après acceptation de la bannière de consentement, l'assistant de configuration interroge le premier administrateur, et `system.enableAnalytics: false` désactive tout. Selon la politique de confidentialité, les déploiements auto-hébergés payants transmettent des données de validation de licence et de mesure d'usage (nombre de processus, tailles de fichiers, empreintes de fichiers) qui n'incluent jamais le contenu ni les noms des fichiers. XDA et Contabo rapportent que l'analyse était activée par défaut par le passé ; PromptQuorum n'a pas examiné le code.",
          "Pour les comptes, la page de téléchargement indique que l'application de bureau fonctionne hors ligne et que les outils locaux n'exigent aucun compte, et l'écran du premier lancement propose « Continue without signing in » pour le mode Local Only. Stirling Cloud, l'assistant d'IA et les offres payantes exigent un compte ; selon la politique de confidentialité, des identifiants de compte et des informations de facturation sont nécessaires pour fournir un compte ou une offre payante."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Elle convient à ceux qui veulent traiter leurs PDF sur leur propre matériel.**",
          "Les personnes qui veulent modifier des PDF en local plutôt que de les envoyer à des convertisseurs en ligne.",
          "Les équipes informatiques et de développement qui veulent une API PDF auto-hébergée ou des pipelines par lots sous Docker ou Kubernetes.",
          "Les utilisateurs qui veulent un éditeur PDF de bureau avec outils de caviardage et de signature ; l'éditeur propose une offre Free, et les outils lancés à la main n'utilisent aucun crédit selon sa [page tarifaire](https://www.stirling.com/pricing). L'OCR dans l'application de bureau nécessite en général Stirling Cloud ou un serveur."
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "Questions ouvertes",
        "items": [
          "**Quelques points utiles à la décision restent ouverts après la lecture des pages de l'éditeur par PromptQuorum le 23 décembre 2026.**",
          "Crédits et conditions : selon la page tarifaire, un crédit couvre un fichier sur Stirling Cloud et une unité par tranche de 25 pages ou 5 Mo sur votre propre serveur. PromptQuorum n'a pas testé le décompte des crédits par outil et n'a pas lu l'EULA & Commercial Terms qui, selon les conditions d'utilisation de l'éditeur, contiennent les prix, les compteurs et les définitions des offres.",
          "Licence complète : le LICENSE rattache huit répertoires (app/proprietary, app/saas, engine/, quatre chemins sous frontend/src/editor et frontend/src/processor) à la Stirling PDF User License. PromptQuorum a lu ce texte mais n'a pas établi quelles fonctions se trouvent dans ces répertoires. Qui a besoin d'une licence purement open source pour tous les composants doit lire le LICENSE et interroger l'éditeur.",
          "Configuration requise : la documentation lue n'indique aucun minimum de CPU, de GPU ni de disque.",
          "Fonctions d'IA : la politique de confidentialité et la documentation citent Anthropic et Voyage AI pour l'IA dans le cloud. PromptQuorum n'a pas testé ce que l'assistant envoie en pratique ni la qualité de ses résultats ; l'affirmation selon laquelle aucun fichier client complet n'est transmis vient de l'éditeur.",
          "Télémétrie dans la version actuelle : PromptQuorum a lu la documentation de l'éditeur mais n'a examiné ni le code ni le trafic réseau.",
          "Le chiffre de plus de 46 millions de téléchargements sur la page d'accueil est une affirmation de l'éditeur sans confirmation indépendante.",
          "Les affirmations de l'article de XDA sur la bannière de cookies, les cookies d'analyse et le pixel de suivi sont le récit de l'auteur et n'ont pas été vérifiées de manière indépendante.",
          "Siège : la politique de confidentialité indique une adresse postale à San Francisco et présente l'éditeur comme une société américaine."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Alternatives",
        "content": [
          "**Les sources citent trois alternatives, mais PromptQuorum ne les a pas comparées en pratique.** Les notes ci-dessous se limitent à reprendre ce que disent les sources."
        ],
        "columns": [
          "Alternative",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Alternative": "BentoPDF",
            "Ce que disent les sources": "Boîte à outils PDF auto-hébergée comparée directement à Stirling PDF dans un [article de Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/). Contabo, un hébergeur, écrit que BentoPDF traite les fichiers dans le navigateur, tandis que Stirling PDF les traite sur un serveur."
          },
          {
            "Alternative": "Adobe Acrobat",
            "Ce que disent les sources": "Éditeur PDF commercial qu'un testeur de Pocket-lint écrit avoir remplacé par Stirling PDF ; Pocket-lint écrit aussi qu'Acrobat « still has an edge » pour ceux qui modifient souvent le contenu des PDF."
          },
          {
            "Alternative": "PDFsam Basic",
            "Ce que disent les sources": "Outil de bureau pour Windows, macOS et Linux. Sa [page produit](https://pdfsam.org/pdfsam-basic/) liste six outils, indique que tout s'exécute en local et cite la licence AGPL ; la page lue le 23 décembre 2026 ne mentionne pas l'OCR."
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Stirling PDF est-il gratuit ?",
            "a": "Selon la [page tarifaire](https://www.stirling.com/pricing) de l'éditeur, lue le 23 décembre 2026, l'offre Free coûte 0 $ par mois et inclut 1 000 crédits d'automatisation, pour 1 utilisateur sur Stirling Cloud ou jusqu'à 5 utilisateurs sur votre propre serveur. Savoir si Free couvre l'usage en production dépend des termes de la Stirling PDF User License (voir la réponse sur la licence ci-dessous). Team coûte 1 $ par utilisateur et par mois, affiché avec « Yearly billing » (les données structurées de la page indiquent aussi 10 $ par utilisateur et par an), et Enterprise est sur devis. Les outils lancés à la main dans l'éditeur n'utilisent aucun crédit ; les automatisations, les pipelines, l'IA, l'API et MCP en utilisent. Le projet est open-core et la licence MIT comporte des exceptions."
          },
          {
            "q": "Est-il vraiment open source ?",
            "a": "Le LICENSE est MIT, mais il précise que huit répertoires (app/proprietary, app/saas, engine/, quatre chemins sous frontend/src/editor et frontend/src/processor) ont des licences distinctes. PromptQuorum a lu le texte de ces répertoires le 23 décembre 2026 : il s'agit de la Stirling PDF User License, qui indique que l'usage en production n'est permis qu'avec une User License valide et autorise l'essai interne, l'évaluation ou un usage minimal sans abonnement payant. Le README qualifie le projet d'open-core."
          },
          {
            "q": "Comment l'installer rapidement ?",
            "a": "Lancez la commande Docker du README, puis ouvrez http://localhost:8080 ; selon le guide Docker, l'ouverture de cette adresse lance l'assistant de configuration. Pour l'application de bureau, la page de téléchargement propose des installateurs Windows et macOS et un guide d'installation Linux, et la version GitHub v3.6.2 fournit aussi des fichiers .msi, .exe, .dmg, .deb, .rpm et .AppImage. Le guide d'installation du bureau cite des paquets winget et Homebrew."
          },
          {
            "q": "Mes fichiers quittent-ils mon ordinateur ?",
            "a": "Cela dépend du mode, selon la documentation de l'éditeur. Dans le mode Local Only de l'application de bureau, les outils s'exécutent sur votre ordinateur et rien n'est envoyé, mais certains outils exigent Stirling Cloud ou un serveur. Sur Stirling Cloud, les outils serveur sont envoyés aux serveurs de l'éditeur. Sur un serveur auto-hébergé, les fichiers sont traités sur votre infrastructure. Avec l'IA de Stirling Cloud, les outils d'IA envoient des prompts et des extraits de texte, pas des fichiers entiers, à Anthropic et à Voyage AI ; la documentation décrit des modèles locaux pour un moteur d'IA auto-hébergé."
          },
          {
            "q": "Quelles plateformes sont prises en charge ?",
            "a": "Applications de bureau pour Windows 10 ou 11, macOS 12 ou ultérieur et Linux (paquets x86_64 dans la version GitHub), ainsi que Docker, Kubernetes (Helm) et une installation manuelle de serveur .jar. L'interface web est servie par le serveur auto-hébergé, et Stirling Cloud fonctionne dans le navigateur."
          },
          {
            "q": "Stirling PDF fonctionne-t-il hors ligne ?",
            "a": "Selon la page de téléchargement, l'application de bureau exécute l'éditeur et la plupart des outils sur votre ordinateur, fonctionne hors ligne et n'exige aucun compte pour les outils locaux. La documentation ajoute que l'OCR, Auto Rotate et quelques autres outils nécessitent en général Stirling Cloud ou un serveur, et que l'assistant d'IA n'est pas disponible en mode Local Only. La page tarifaire indique qu'un serveur auto-hébergé peut fonctionner sans connexion internet."
          },
          {
            "q": "De combien de mémoire l'image Docker a-t-elle besoin ?",
            "a": "Le guide Docker suggère 2 Go pour l'image ultra-lite (sans OCR), 4 Go pour l'image latest par défaut et 6 Go ou plus pour latest-fat, qui embarque un moteur d'IA désactivé tant qu'on ne l'active pas. La voie .jar exige Java 25, selon le guide JAR. La documentation lue n'indique aucun minimum de CPU, de GPU ni de disque."
          },
          {
            "q": "Quelles langues d'OCR sont fournies avec l'image Docker ?",
            "a": "Selon le guide des langues d'OCR, les images Docker standard incluent l'anglais, l'allemand, le français, le portugais et le chinois simplifié, et l'image ultra-lite n'a pas d'OCR ni, selon le guide Docker, de polices CJK pour les conversions Office. Les autres langues demandent un pack de langue Tesseract, téléchargé dans les paramètres de l'application ou monté comme volume dans /usr/share/tessdata, par exemple jpn.traineddata pour le japonais ou kor.traineddata pour le coréen, depuis le dépôt tesseract-ocr/tessdata."
          },
          {
            "q": "Dans quelles langues l'interface est-elle disponible ?",
            "a": "Le README annonce plus de 40 langues. Le dépôt GitHub contient 43 dossiers de langue, dont de-DE, es-ES, fr-FR, ja-JP, ko-KR, pt-BR, zh-CN et ar-AR (lu le 23 décembre 2026). Un dossier de langue fr-FR est présent ; PromptQuorum n'a pas vérifié si l'interface est entièrement disponible en français."
          },
          {
            "q": "Stirling PDF est-il sûr à utiliser ?",
            "a": "PromptQuorum n'a pas testé l'application ni audité son code, cette page ne formule donc aucune affirmation de sécurité. L'éditeur indique que les documents ne sont pas envoyés dans le mode Local Only ni sur un serveur auto-hébergé, que le code est public sur GitHub, et sa politique de confidentialité dit qu'il ne vend pas d'informations personnelles. XDA et Contabo rapportent que l'analyse était activée par défaut par le passé ; selon la documentation actuelle, l'analyse du navigateur exige le consentement de l'utilisateur et l'analyse du serveur peut être désactivée par un paramètre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "**D'après les dates de version et de commit, Stirling PDF semble une option bien entretenue pour un travail PDF local, dans le navigateur ou auto-hébergé, avec des questions ouvertes sur la licence et sur les fonctions d'IA dans le cloud.** Elle offre de nombreux formats d'installation, une API et un développement actif (version 3.6.2 le 18 décembre 2026, dernier commit sur la branche principale le 21 décembre 2026).",
          "Avant de vous y fier, lisez le LICENSE, consultez la page tarifaire pour les conditions en vigueur, choisissez le mode de connexion que vous utiliserez et vérifiez comment les fonctions d'IA traitent les données. PromptQuorum n'a pas testé l'application, ce verdict repose donc sur les déclarations de l'éditeur et sur des sources publiques."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Stirling PDF](https://www.stirling.com)",
          "[Page de téléchargement](https://www.stirling.com/download)",
          "[Page tarifaire](https://www.stirling.com/pricing)",
          "[Politique de confidentialité](https://www.stirling.com/legal/privacy-policy)",
          "[Conditions d'utilisation](https://www.stirling.com/terms-conditions)",
          "[Documentation : installation du bureau](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[Documentation : où s'exécutent les outils](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[Documentation : installation Docker](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[Documentation : installation JAR](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[Documentation : langues d'OCR](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[Documentation : analyse et télémétrie](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[Documentation : fichiers et confidentialité de Stirling Cloud](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[Dépôt GitHub et README](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[Version GitHub v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License (app/proprietary)](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Test de Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo : BentoPDF contre Stirling PDF](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)",
          "[XDA Developers : Stirling PDF remplacé](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis sur Docling](/fr/power-local-llm/docling-review) — une bibliothèque open source d'analyse de documents, de la même catégorie du répertoire.",
          "[Avis sur OpenDataLoader PDF](/fr/power-local-llm/opendataloader-pdf-review) — un analyseur PDF open source, de la même catégorie du répertoire.",
          "[Analyseurs PDF locaux comparés](/fr/power-local-llm/local-pdf-parsers-compared) — un tableau généré des capacités documentées d'outils PDF, dont Stirling PDF.",
          "[Le répertoire complet des logiciels de LLM locaux](/fr/directory) — la fiche de Stirling PDF et des outils associés dans le répertoire."
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-fr.webp"
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "Stirling PDFレビュー：デスクトップとセルフホストで使えるオープンコアのPDFツールキット",
    "seoTitle": "Stirling PDFレビュー：機能・導入・プライバシー",
    "intro": "Stirling PDFは、デスクトップアプリ、開発元クラウド経由のブラウザ、セルフホストサーバー、APIとして使えるPDFツールキットです。このレビューは、開発元と公開情報の記述をまとめたものです。PromptQuorumはこのアプリをテストしていません。",
    "metaDescription": "オープンコアのPDFエディタStirling PDFのレビュー。デスクトップ、ブラウザ、セルフホストで使えます。料金、ライセンスの制限、導入方法、プライバシーを解説します。",
    "audience": "ローカルで使えるPDFエディタを求める個人、およびセルフホストのPDF自動化とAPI処理を必要とするITチーム・開発チーム。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stirling PDF レビュー",
    "targetKeywords": [
      "Stirling PDF レビュー",
      "Stirling PDF 無料",
      "セルフホスト PDF エディタ",
      "オープンソース PDF エディタ",
      "Stirling PDF Docker",
      "Adobe Acrobat 代替"
    ],
    "leadAnswerBlock": "Stirling PDFは、Stirling PDF Inc.が提供するオープンコアのPDFツールキットで、PDFの編集、変換、OCR、墨消しができます。デスクトップアプリ、ブラウザ、セルフホストサーバーで動作します。GitHubの最新リリースは2026年12月18日公開の3.6.2です。",
    "quickAnswerTop": {
      "question": "Stirling PDFとは何ですか？",
      "answer": "Stirling PDFは、PDFの編集、変換、OCR、墨消し、一括処理ができるオープンコアのPDFツールキットで、デスクトップアプリ、ブラウザ、セルフホストサーバー、APIとして使えます。",
      "bullets": [
        "ライセンス：例外付きのMIT。8つのディレクトリは別のStirling PDF User Licenseの対象です。",
        "価格：開発元の料金ページによると、Freeは月額0ドル、Teamは1ユーザーあたり月額1ドルで「Yearly billing」と併記され、Enterpriseは見積もりです。",
        "プラットフォーム：Windows、macOS、Linux、ブラウザ（Stirling Cloud）、Docker、Kubernetes、手動の.jarサーバー。",
        "PromptQuorumによるテストは行っていません。"
      ]
    },
    "toc": [
      {
        "label": "重要ポイント",
        "anchor": "tldr"
      },
      {
        "label": "概要",
        "anchor": "overview"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "機能",
        "anchor": "features"
      },
      {
        "label": "プライバシー",
        "anchor": "privacy"
      },
      {
        "label": "おすすめの対象",
        "anchor": "who-should-use"
      },
      {
        "label": "未解決の点",
        "anchor": "could-not-verify"
      },
      {
        "label": "代替ツール",
        "anchor": "alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDFは、PDFの編集、変換、OCR、墨消し、一括処理ができるオープンコアのPDFツールキットで、デスクトップアプリ、ブラウザ、セルフホストサーバー、APIとして使えます。"
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDFは、デスクトップアプリ、ブラウザ、セルフホストサーバー、APIとして使えるPDFツールキットです。"
          }
        ],
        "items": [
          "**Stirling PDFはオープンコアのPDFツールキットです。**GitHubの最新リリースは3.6.2（2026年12月18日）で、メインブランチの最新コミットは2026年12月21日です。",
          "Windows、macOS、Linuxのデスクトップアプリとして、開発元のStirling Cloud経由のブラウザで、またはDocker、Kubernetes、.jarによるセルフホストサーバーとして動作します。",
          "2026年12月23日に読み取った開発元の料金ページによると、Freeは月額0ドルで自動化クレジット1,000、Teamは1ユーザーあたり月額1ドルで「Yearly billing」と併記され（同ページの構造化データには1ユーザーあたり年額10ドルも記載）、クレジット2,500、Enterpriseは見積もりです。同ページによると、エディタで手動実行するツールにはクレジットを使いません。",
          "MITライセンスには例外があります。8つのディレクトリは別のStirling PDF User Licenseの対象で、その本文によれば、本番利用には有効なUser Licenseが必要ですが、社内での試用、評価、最小限の利用は有料サブスクリプションなしで認められています。",
          "開発元のドキュメントによると、デスクトップアプリのLocal Onlyモードではツールがお使いの端末上で動きます。Stirling CloudはOCRなどのサーバーツールを開発元のサーバーに送信し、AI機能はAnthropic（Claude）のモデルとVoyage AIの埋め込みを使います。これらはプロンプトとテキストの抜粋を受け取りますが、ファイル全体は受け取りません。",
          "PromptQuorumはこのアプリをテストしていません。"
        ]
      },
      "overview": {
        "id": "overview",
        "title": "概要",
        "content": [
          "**Stirling PDFは、デスクトップ、自前のサーバー、または開発元クラウド経由のブラウザで運用できるPDFエディタ兼ドキュメント処理プラットフォームです。**開発元はStirling PDF Inc.で、[プライバシーポリシー](https://www.stirling.com/legal/privacy-policy)では米国の企業と称しています。",
          "開発元の[ホームページ](https://www.stirling.com/)と[料金ページ](https://www.stirling.com/pricing)（2026年12月23日に読み取り）は、48種類の形式変換を含む100以上のPDFツールを掲げています。[README](https://github.com/Stirling-Tools/Stirling-PDF)は50以上としており、ツール数は開発元自身のページ間で異なります。ホームページは4,600万回以上のダウンロードも掲げていますが、これは開発元の主張で、第三者による裏付けはありません。",
          "開発元は、エディタのほかに、受信した文書ごとに同じ処理を実行するパイプライン、REST API、MCPサーバー、S3・SFTP・Slack・Teams・Webhookとの連携、AIアシスタントを挙げています。プロジェクトはオープンコアと説明されており、READMEはServer PlanとEnterpriseの提供へのリンクを載せています。",
          "第三者の評価は分かれます。[Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)（Craig Donaldson、2026年9月18日）は肯定的なレビューを公開し、テキストエディタはAlpha段階であること、PDFの内容を頻繁に編集する人にはAcrobatが「still has an edge」であることを述べています。XDA Developersは一人称の記事「I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it」（Yash Patel、2025年11月5日）を公開し、筆者はCookieバナー、分析用Cookie、「tracking pixel」への懸念からBentoPDFに乗り換えたと書いています。記事によれば、これらは初期状態で有効で、のちに任意になりました。ホスティング事業者の[Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)は、Stirling PDFには以前、初期状態で有効な分析機能があり、のちに設定可能になったと書いています。PromptQuorumはこれらの記述を確認していません。一次情報は開発元のプライバシーポリシーとドキュメントです。",
          "このレビューは実機テストに基づくものではありません。開発元のページと公開情報をまとめたもので、開発元の記述はその旨を明記しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Stirling PDFの入手方法",
        "content": [
          "**Stirling PDFは、ネイティブのデスクトップインストーラー、Dockerコマンド1行、Helm、手動の.jarでインストールするか、Stirling Cloud経由でブラウザから開けます。**[ダウンロードページ](https://www.stirling.com/download)と[デスクトップのインストールガイド](https://docs.stirlingpdf.com/Desktop/Install/)に選択肢が載っており、[GitHubのv3.6.2リリース](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)にインストーラーファイルがあります。",
          "READMEのサーバー向けクイックスタートは`docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`で、その後http://localhost:8080を開きます。[Dockerガイド](https://docs.stirlingpdf.com/Server/Install/Docker/)によると、そのアドレスを開くとセットアップウィザードが始まります。"
        ],
        "columns": [
          "プラットフォーム",
          "入手方法"
        ],
        "rows": [
          {
            "プラットフォーム": "Windows",
            "入手方法": "x64の.msi、ARM64のセットアップ.exe、またはwinget"
          },
          {
            "プラットフォーム": "macOS",
            "入手方法": "ユニバーサル.dmgまたはHomebrew cask"
          },
          {
            "プラットフォーム": "Linux",
            "入手方法": "x86_64の.deb・.rpm・.AppImage、またはAURパッケージ"
          },
          {
            "プラットフォーム": "Docker",
            "入手方法": "READMEの1コマンド（上記）"
          },
          {
            "プラットフォーム": "Kubernetes",
            "入手方法": "[Kubernetesガイド](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)のHelm"
          },
          {
            "プラットフォーム": "ブラウザ（Stirling Cloud）",
            "入手方法": "開発元サイトで登録、インストール不要"
          },
          {
            "プラットフォーム": "ベアメタル／Java搭載の任意のOS",
            "入手方法": "サーバー.jar。[JARガイド](https://docs.stirlingpdf.com/Server/Install/JAR/)はJava 25"
          }
        ],
        "note": "2026年12月23日に読み取ったダウンロードページには、App StoreやGoogle Playへのリンクは見つかりませんでした。"
      },
      "requirements": {
        "id": "requirements",
        "title": "動作要件",
        "content": [
          "**2026年12月23日に読み取った開発元のインストールガイドには、対応OS、Dockerの推奨メモリ、.jarに必要なJavaのバージョンが記載されています。**CPU、GPU、ディスクの最小要件は記載されていません。"
        ],
        "columns": [
          "項目",
          "ドキュメントの記載"
        ],
        "rows": [
          {
            "項目": "Windows",
            "ドキュメントの記載": "Windows 10または11（デスクトップアプリ）"
          },
          {
            "項目": "macOS",
            "ドキュメントの記載": "macOS 12 Monterey以降、Apple siliconまたはIntel"
          },
          {
            "項目": "Linux",
            "ドキュメントの記載": "GitHubリリースのx86_64パッケージ"
          },
          {
            "項目": "Dockerのメモリ",
            "ドキュメントの記載": "推奨：ultra-lite 2 GB、latest 4 GB、latest-fat 6 GB"
          },
          {
            "項目": "Dockerのアーキテクチャ",
            "ドキュメントの記載": "amd64とarm64"
          },
          {
            "項目": "Java（.jarサーバー）",
            "ドキュメントの記載": "Java 25"
          },
          {
            "項目": "GPU",
            "ドキュメントの記載": "記載なし"
          },
          {
            "項目": "ディスク",
            "ドキュメントの記載": "記載なし"
          }
        ],
        "note": "Dockerガイドによると、ultra-liteイメージにはOCRがなく、latest-fatイメージは有効化するまで停止したままのAIエンジンを同梱します。VPSを販売するホスティング事業者のContaboは、バックエンドを、待機中でもメモリを使い続けるJavaプロセスと説明しています。小規模なハードウェアに導入する前に、開発元のドキュメントを確認してください。"
      },
      "features": {
        "id": "features",
        "title": "機能",
        "content": [
          "**開発元は、幅広いツールに加えて自動化とAPIの機能を挙げています。**以下はすべて2026年12月23日に読み取ったページにある開発元の主張で、PromptQuorumはテストしていません。"
        ],
        "items": [
          "開発元のホームページと料金ページに100以上のPDFツール（READMEは50以上）：編集、結合、分割、署名、墨消し、変換、OCR、圧縮など。48種類の形式変換を含みます。",
          "受信した文書ごとに同じ手順を実行するパイプライン。S3、SFTP、FTP、ネットワーク共有などを入出力に指定でき、CSVに書き出せる実行ログと、失敗または保留の文書用のレビューキューがあります。",
          "ほぼすべてのツールに対応するREST API、およびMCPサーバー。",
          "ワークスペース内のファイルについての質問に答え、自然な言葉の依頼からツールを実行するAIアシスタント。ドキュメントには、計算監査、PDFコメントエージェント、プロンプトからのPDF作成も載っています。",
          "SSOと監査。READMEでは「Enterprise-grade」とされています。料金ページによると、OAuth2またはOIDCのシングルサインオンはすべてのプランに含まれ、SAML 2.0シングルサインオン、監査ログ、SCIMプロビジョニング、エアギャップ環境への導入はEnterpriseに記載されています。",
          "READMEによるとインターフェースは40以上の言語に対応。GitHubリポジトリには43のロケールフォルダがあります。",
          "OCR：Dockerガイドによると、標準イメージにはTesseractとOCRmyPDFが含まれます。デスクトップアプリでは、ドキュメントによればOCRは通常Stirling Cloudかサーバーが必要です。",
          "Pocket-lintによると、レビュー時点（2026年9月18日）でテキストエディタはAlpha段階でした。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー",
        "content": [
          "**開発元のドキュメントによると、文書がどこで処理されるかは、アプリの実行方法によって決まります。**デスクトップアプリのLocal Onlyモードでは、すべてのツールがお使いのコンピューター上で動き、何もアップロードされません。内蔵エンジンで実行できないツールにはクラウドのバッジが付き、Stirling Cloudへのサインインかサーバーへの接続を求められます。ドキュメントは、OCR、Auto Rotate、PDF to CBRを、通常はクラウドかサーバーが必要なツールとして挙げています（[ツールの実行場所](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)）。",
          "Stirling Cloudについて、ドキュメントは、ページの表示と並べ替えはブラウザ内で行われ、圧縮、OCR、変換、透かしなどのサーバーツールはStirlingのサーバーに送信されて処理され、結果が返されると説明しています（[ファイルとプライバシー](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)）。セルフホストサーバーについては、料金ページが、ファイルは自前のインフラで処理され、サーバーはインターネットに接続しなくても動かせるとしています。",
          "AI機能は初期状態ではローカルではありません。[プライバシーポリシー](https://www.stirling.com/legal/privacy-policy)（最終更新2026年11月26日）によると、分類、抽出、墨消し支援、Stirling Assistantの各機能は、プロンプトとクエリを受け取るAnthropicと、検索機能が有効なときに埋め込みを作るために抽出したテキストの抜粋を受け取るVoyage AIのモデルを使います。同ポリシーは、顧客のファイル全体はどのAI提供元にも送信されないこと、どちらの提供元もデータをモデルの学習に使わないことを述べるとともに、プロンプト、クエリ、抜粋に個人データが含まれる場合があるとしています。AIアシスタントはデスクトップのLocal Onlyモードでは使えません。セルフホストサーバーでは、管理者が設定するまでAIはオフです。[モデルプロバイダーのドキュメント](https://docs.stirlingpdf.com/Server/AI/Model-Providers/)はAnthropic、OpenAI、Ollama、OpenAI互換のカスタムエンドポイントを挙げ、言語モデルと埋め込みモデルの両方をローカルのエンドポイントに向ければ、モデルの通信は自社ネットワーク内にとどまると述べています。",
          "テレメトリについて、[分析のページ](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)は、分析が有効な場合、セルフホストサーバーは匿名の利用データをPostHog（EUサーバー）に送ることがあり、文書の内容は送らないと述べています。ブラウザはユーザーが同意バナーを承諾した後にのみPostHogへイベントを、Scarfピクセルを送ります。セットアップウィザードは最初の管理者に尋ね、`system.enableAnalytics: false`ですべてオフになります。プライバシーポリシーによると、有料のセルフホスト環境はライセンス検証と利用量計測のデータ（プロセス数、ファイルサイズ、ファイルのハッシュ）を送信しますが、ファイルの内容やファイル名は含みません。XDAとContaboは、過去に分析が初期状態で有効だったと報じています。PromptQuorumはコードを確認していません。",
          "アカウントについて、ダウンロードページは、デスクトップアプリはオフラインで動作し、ローカルのツールにアカウントは不要だと述べています。初回起動画面にはLocal Onlyモード用の「Continue without signing in」があります。Stirling Cloud、AIアシスタント、有料プランにはアカウントが必要で、プライバシーポリシーによると、アカウントまたは有料プランの提供にはアカウント識別子と請求情報が必要です。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "おすすめの対象",
        "items": [
          "**自分のハードウェア上でPDFを処理したい人に向いています。**",
          "PDFをオンライン変換サービスにアップロードせず、ローカルで編集したい人。",
          "DockerやKubernetes上でセルフホストのPDF APIやバッチパイプラインを使いたいITチーム・開発チーム。",
          "墨消しや署名のツールを備えたデスクトップPDFエディタを求める人。開発元はFreeプランを提供しており、[料金ページ](https://www.stirling.com/pricing)によると手動で実行するツールにクレジットは使いません。デスクトップアプリでのOCRは通常、Stirling Cloudかサーバーが必要です。"
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "未解決の点",
        "items": [
          "**PromptQuorumが2026年12月23日に開発元のページを読んだ後も、判断に関わる点がいくつか未解決です。**",
          "クレジットと規約：料金ページによると、1クレジットはStirling Cloudでは1ファイル、自前のサーバーでは25ページまたは5 MBごとに1単位に相当します。PromptQuorumは、ツールごとのクレジットの数え方を試しておらず、開発元の利用規約によれば価格、メーター、プラン定義が載っているEULA & Commercial Termsも読んでいません。",
          "ライセンスの全体像：LICENSEは8つのディレクトリ（app/proprietary、app/saas、engine/、frontend/src/editor配下の4パス、frontend/src/processor）をStirling PDF User Licenseの対象としています。PromptQuorumはその本文を読みましたが、どの機能がそれらのディレクトリにあるかは対応づけていません。すべてのコンポーネントで純粋なオープンソースライセンスが必要な場合は、LICENSEを読み、開発元に問い合わせてください。",
          "システム要件：読み取ったドキュメントには、CPU、GPU、ディスクの最小要件の記載がありません。",
          "AI機能：プライバシーポリシーとドキュメントは、クラウドのAIとしてAnthropicとVoyage AIを挙げています。PromptQuorumは、アシスタントが実際に何を送信するか、出力の質がどうかを試していません。顧客のファイル全体は送信されないという記述は開発元のものです。",
          "現行バージョンのテレメトリ：PromptQuorumは開発元のドキュメントを読みましたが、コードやネットワーク通信は調べていません。",
          "ホームページの「4,600万回以上のダウンロード」は、第三者による裏付けのない開発元の主張です。",
          "XDAの記事にあるCookieバナー、分析用Cookie、トラッキングピクセルに関する記述は筆者自身の体験談で、独自には確認していません。",
          "本社所在地：プライバシーポリシーはサンフランシスコの郵送先住所を記載し、開発元を米国の企業としています。"
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "代替ツール",
        "content": [
          "**情報源は3つの代替ツールを挙げていますが、PromptQuorumは実機で比較していません。**以下は情報源の記述をそのまま紹介するものです。"
        ],
        "columns": [
          "代替ツール",
          "情報源の記載"
        ],
        "rows": [
          {
            "代替ツール": "BentoPDF",
            "情報源の記載": "[Contaboの記事](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)でStirling PDFと直接比較されているセルフホスト型のPDFツールキット。ホスティング事業者のContaboは、BentoPDFはファイルをブラウザ内で処理し、Stirling PDFはサーバー上で処理すると書いています。"
          },
          {
            "代替ツール": "Adobe Acrobat",
            "情報源の記載": "Pocket-lintのレビュアーがStirling PDFに置き換えたと書いている商用PDFエディタ。Pocket-lintは、PDFの内容を頻繁に編集する人にはAcrobatが「still has an edge」とも書いています。"
          },
          {
            "代替ツール": "PDFsam Basic",
            "情報源の記載": "Windows、macOS、Linux向けのデスクトップツール。[製品ページ](https://pdfsam.org/pdfsam-basic/)は6つのツールを挙げ、すべてローカルで動作するとし、AGPLライセンスを明記しています。2026年12月23日に読み取ったページには、OCRについての記載がありません。"
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Stirling PDFは無料ですか？",
            "a": "2026年12月23日に読み取った開発元の[料金ページ](https://www.stirling.com/pricing)によると、Freeプランは月額0ドルで、自動化クレジット1,000が含まれ、Stirling Cloudでは1ユーザー、自前のサーバーでは最大5ユーザーまで使えます。Freeが本番利用を含むかどうかは、Stirling PDF User Licenseの条件によります（下のライセンスの回答を参照）。Teamは1ユーザーあたり月額1ドルで「Yearly billing」と併記され（同ページの構造化データには1ユーザーあたり年額10ドルも記載）、Enterpriseは見積もりです。エディタで手動実行するツールにはクレジットを使わず、自動化、パイプライン、AI、API、MCPは使います。プロジェクトはオープンコアで、MITライセンスには例外があります。"
          },
          {
            "q": "本当にオープンソースですか？",
            "a": "LICENSEはMITですが、8つのディレクトリ（app/proprietary、app/saas、engine/、frontend/src/editor配下の4パス、frontend/src/processor）には別のライセンスがあると明記しています。PromptQuorumは2026年12月23日にそれらのディレクトリの本文を読みました。それはStirling PDF User Licenseで、本番利用には有効なUser Licenseが必要であり、社内での試用、評価、最小限の利用は有料サブスクリプションなしで認められるとしています。READMEはプロジェクトをオープンコアと呼んでいます。"
          },
          {
            "q": "手早くインストールするには？",
            "a": "READMEのDockerコマンドを実行してhttp://localhost:8080を開きます。Dockerガイドによると、そのアドレスを開くとセットアップウィザードが始まります。デスクトップアプリは、ダウンロードページにWindowsとmacOSのインストーラーとLinuxのインストールガイドがあり、GitHubのv3.6.2リリースには.msi、セットアップ.exe、.dmg、.deb、.rpm、.AppImageのファイルもあります。デスクトップのインストールガイドにはwingetとHomebrewのパッケージが載っています。"
          },
          {
            "q": "ファイルは自分のマシンの外に出ますか？",
            "a": "開発元のドキュメントによると、モードによって異なります。デスクトップアプリのLocal Onlyモードではツールがお使いのコンピューター上で動き、何もアップロードされませんが、Stirling Cloudやサーバーが必要なツールもあります。Stirling Cloudでは、サーバーツールが開発元のサーバーに送信されます。セルフホストサーバーでは、ファイルは自前のインフラで処理されます。Stirling CloudのAIでは、AIツールがプロンプトとテキストの抜粋（ファイル全体ではありません）をAnthropicとVoyage AIに送ります。セルフホストのAIエンジンについては、ドキュメントがローカルモデルを説明しています。"
          },
          {
            "q": "対応プラットフォームは？",
            "a": "Windows 10または11、macOS 12以降、Linux（GitHubリリースのx86_64パッケージ）のデスクトップアプリに加え、Docker、Kubernetes（Helm）、手動の.jarサーバー構成です。ブラウザのUIはセルフホストサーバーが提供し、Stirling Cloudはブラウザで動きます。"
          },
          {
            "q": "Stirling PDFはオフラインで動きますか？",
            "a": "ダウンロードページによると、デスクトップアプリはエディタとほとんどのツールをお使いのコンピューター上で実行し、オフラインで動作し、ローカルのツールにアカウントは不要です。ドキュメントによると、OCR、Auto Rotateなど一部のツールは通常Stirling Cloudかサーバーが必要で、AIアシスタントはLocal Onlyモードでは使えません。料金ページによると、セルフホストサーバーはインターネットに接続しなくても動かせます。"
          },
          {
            "q": "Dockerイメージにはどれくらいのメモリが必要ですか？",
            "a": "Dockerガイドは、ultra-liteイメージ（OCRなし）に2 GB、既定のlatestイメージに4 GB、有効化するまで停止したままのAIエンジンを同梱するlatest-fatに6 GB以上を推奨しています。.jarで動かす場合は、JARガイドによるとJava 25が必要です。読み取ったドキュメントには、CPU、GPU、ディスクの最小要件の記載がありません。"
          },
          {
            "q": "日本語のPDFをOCRするには？",
            "a": "OCR言語のガイドによると、標準のDockerイメージには英語、ドイツ語、フランス語、ポルトガル語、簡体字中国語が含まれ、日本語は含まれません。日本語のPDFをOCRするには、tesseract-ocr/tessdataリポジトリのjpn.traineddataなどのTesseract言語パックを、アプリの設定からダウンロードするか、/usr/share/tessdataにボリュームとしてマウントして追加します。ultra-liteイメージにはOCRがなく、Dockerガイドによると、Office変換用のCJKフォントも含まれません。"
          },
          {
            "q": "インターフェースの日本語ロケールはありますか？",
            "a": "READMEは40以上の言語としています。GitHubリポジトリには、ja-JPを含む43のロケールフォルダがあります（2026年12月23日に読み取り）。ja-JPのロケールフォルダはありますが、インターフェースが日本語で完全に使えるかどうかは、PromptQuorumは確認していません。"
          },
          {
            "q": "Stirling PDFは安全に使えますか？",
            "a": "PromptQuorumはアプリをテストしておらず、コードも監査していないため、このページは安全性についての主張をしません。開発元は、Local Onlyモードやセルフホストサーバーでは文書はアップロードされないこと、コードはGitHubで公開されていることを述べ、プライバシーポリシーでは個人情報を販売しないとしています。XDAとContaboは、過去に分析が初期状態で有効だったと報じています。現行のドキュメントによると、ブラウザの分析はユーザーの同意が必要で、サーバーの分析は設定でオフにできます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "**リリースとコミットの日付から見ると、Stirling PDFは、ローカル、ブラウザ、セルフホストでのPDF作業向けによく保守された選択肢に見えますが、ライセンスとクラウドのAI機能には未解決の点があります。**インストール形式が多く、APIがあり、開発も活発です（2026年12月18日にリリース3.6.2、2026年12月21日にメインブランチの最新コミット）。",
          "利用を決める前に、LICENSEを読み、料金ページで最新の条件を確認し、どの接続モードで使うかを決め、AI機能がデータをどう扱うかを確認してください。PromptQuorumはアプリをテストしていないため、この総評は開発元の記述と公開情報に基づいています。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Stirling PDF公式サイト](https://www.stirling.com)",
          "[ダウンロードページ](https://www.stirling.com/download)",
          "[料金ページ](https://www.stirling.com/pricing)",
          "[プライバシーポリシー](https://www.stirling.com/legal/privacy-policy)",
          "[利用規約](https://www.stirling.com/terms-conditions)",
          "[ドキュメント：デスクトップのインストール](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[ドキュメント：ツールの実行場所](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[ドキュメント：Dockerのインストール](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[ドキュメント：JARのインストール](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[ドキュメント：OCR言語](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[ドキュメント：分析とテレメトリ](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[ドキュメント：Stirling Cloudのファイルとプライバシー](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[GitHubリポジトリとREADME](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[GitHubリリースv3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License（app/proprietary）](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Pocket-lintのレビュー](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo：BentoPDFとStirling PDFの比較](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)",
          "[XDA Developers：Stirling PDFからの乗り換え](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Doclingレビュー](/ja/power-local-llm/docling-review) — 同じディレクトリカテゴリのオープンソースのドキュメント解析ライブラリ。",
          "[OpenDataLoader PDFレビュー](/ja/power-local-llm/opendataloader-pdf-review) — 同じディレクトリカテゴリのオープンソースのPDFパーサー。",
          "[ローカルPDFパーサー比較](/ja/power-local-llm/local-pdf-parsers-compared) — Stirling PDFを含むPDFツールの文書化された機能を並べた自動生成の表。",
          "[ローカルLLMソフトウェア完全ディレクトリ](/ja/directory) — Stirling PDFと関連ツールのディレクトリ項目。"
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-ja.webp"
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "Stirling PDF 评测：面向桌面和自托管的开放核心 PDF 工具包",
    "seoTitle": "Stirling PDF 评测：功能、安装与隐私说明",
    "intro": "Stirling PDF 是一款 PDF 工具包，可作为桌面应用、通过开发方云端在浏览器中使用、部署为自托管服务器，或作为 API 调用。本评测汇总开发方和公开来源的说法。PromptQuorum 未测试该应用。",
    "metaDescription": "Stirling PDF 评测：这是一款开放核心的 PDF 编辑器，可在桌面、浏览器或自托管环境使用。本文梳理套餐、许可证限制、安装方式，以及开发方对隐私的说法。",
    "audience": "想要本地 PDF 编辑器的个人用户，以及需要自托管 PDF 自动化和 API 处理的 IT 或开发团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stirling PDF 评测",
    "targetKeywords": [
      "Stirling PDF 评测",
      "Stirling PDF 免费吗",
      "自托管 PDF 编辑器",
      "开源 PDF 编辑器",
      "Stirling PDF Docker",
      "Adobe Acrobat 替代品"
    ],
    "leadAnswerBlock": "Stirling PDF 是 Stirling PDF Inc. 推出的开放核心 PDF 工具包，可编辑、转换、OCR 和涂黑 PDF。它可作为桌面应用、在浏览器中或在自托管服务器上运行。GitHub 列出的最新版本为 3.6.2，发布于 2026年12月18日。",
    "quickAnswerTop": {
      "question": "什么是 Stirling PDF？",
      "answer": "Stirling PDF 是开放核心的 PDF 工具包，可编辑、转换、OCR、涂黑并批量处理 PDF，可作为桌面应用、在浏览器中、在自托管服务器上或通过 API 使用。",
      "bullets": [
        "许可证：带例外的 MIT；八个目录适用单独的 Stirling PDF User License。",
        "价格：据开发方定价页，Free 为每月 0 美元，Team 为每用户每月 1 美元，页面标注“Yearly billing”，Enterprise 需询价。",
        "平台：Windows、macOS、Linux、浏览器（Stirling Cloud）、Docker、Kubernetes、手动 .jar 服务器。",
        "PromptQuorum 未测试。"
      ]
    },
    "toc": [
      {
        "label": "核心要点",
        "anchor": "tldr"
      },
      {
        "label": "概述",
        "anchor": "overview"
      },
      {
        "label": "如何获取",
        "anchor": "get-it"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "功能",
        "anchor": "features"
      },
      {
        "label": "隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人使用",
        "anchor": "who-should-use"
      },
      {
        "label": "待解答的问题",
        "anchor": "could-not-verify"
      },
      {
        "label": "替代品",
        "anchor": "alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDF 是开放核心的 PDF 工具包，可编辑、转换、OCR、涂黑并批量处理 PDF，可作为桌面应用、在浏览器中、在自托管服务器上或通过 API 使用。"
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDF 是一款 PDF 工具包，可作为桌面应用、在浏览器中、在自托管服务器上或作为 API 使用。"
          }
        ],
        "items": [
          "**Stirling PDF 是开放核心的 PDF 工具包。** GitHub 列出的最新版本为 3.6.2（2026年12月18日），主分支最近一次提交是 2026年12月21日。",
          "它可作为 Windows、macOS 和 Linux 桌面应用运行，可通过开发方的 Stirling Cloud 在浏览器中使用，也可通过 Docker、Kubernetes 或 .jar 部署为自托管服务器。",
          "据开发方定价页（2026年12月23日阅读），Free 为每月 0 美元，含 1,000 个自动化额度；Team 为每用户每月 1 美元，页面标注“Yearly billing”（该页结构化数据还列出每用户每年 10 美元），含 2,500 个额度；Enterprise 需询价。同一页面称，在编辑器中手动运行的工具不消耗额度。",
          "MIT 许可证有例外：八个目录适用单独的 Stirling PDF User License。按其自身文本，生产使用须持有有效的 User License，内部试用、评估或少量使用则无需付费订阅。",
          "据开发方文档，桌面应用的 Local Only 模式在你的设备上运行工具。Stirling Cloud 会把 OCR 等服务器工具发送到开发方服务器，AI 功能使用 Anthropic（Claude）模型和 Voyage AI 嵌入，它们接收提示词和文本摘录，但不接收完整文件。",
          "PromptQuorum 未测试该应用。"
        ]
      },
      "overview": {
        "id": "overview",
        "title": "概述",
        "content": [
          "**Stirling PDF 是一个 PDF 编辑与文档处理平台，可在桌面、你自己的服务器上运行，或通过开发方云端在浏览器中使用。** 开发方为 Stirling PDF Inc.，其[隐私政策](https://www.stirling.com/legal/privacy-policy)中自称是一家美国公司。",
          "开发方的[首页](https://www.stirling.com/)和[定价页](https://www.stirling.com/pricing)（2026年12月23日阅读）列出 100 多种 PDF 工具，其中包括 48 种格式转换。[README](https://github.com/Stirling-Tools/Stirling-PDF) 写的是 50 多种，因此开发方自己的页面之间工具数量不一致。首页还标出 4,600 万次以上下载，这是开发方的说法，没有独立证实。",
          "除编辑器外，开发方还介绍了对每份传入文档执行相同步骤的流水线、REST API、MCP 服务器、与 S3、SFTP、Slack、Teams 和 Webhook 的连接，以及 AI 助手。该项目被描述为开放核心：README 链接到 Server Plan 和 Enterprise 方案。",
          "独立评价褒贬不一。[Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)（Craig Donaldson，2026年9月18日）发表了一篇正面评测，称文本编辑器处于 Alpha 阶段，并称对经常编辑 PDF 内容的人来说 Acrobat “still has an edge”。XDA Developers 发表了一篇第一人称文章 “I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it”（Yash Patel，2025年11月5日），作者写道，自己因 Cookie 横幅、分析 Cookie 和 “tracking pixel” 而转用 BentoPDF；据文章所述，这些功能默认开启，后来改为可选。托管服务商 [Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/) 写道，Stirling PDF 以前带有默认开启的分析功能，后来改为可配置。PromptQuorum 未核实这些说法；开发方的隐私政策和文档才是一手来源。",
          "本评测不是上手实测。它汇总了开发方页面和公开来源，开发方的陈述均已注明出处。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Stirling PDF",
        "content": [
          "**你可以用原生桌面安装程序、一条 Docker 命令、Helm 或手动 .jar 安装 Stirling PDF，也可以通过 Stirling Cloud 在浏览器中打开。** [下载页](https://www.stirling.com/download)和[桌面安装指南](https://docs.stirlingpdf.com/Desktop/Install/)列出了这些选项，[GitHub v3.6.2 发布页](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)提供安装文件。",
          "README 中服务器的快速开始命令是 `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`，然后打开 http://localhost:8080。据 [Docker 指南](https://docs.stirlingpdf.com/Server/Install/Docker/)，打开该地址会启动设置向导。"
        ],
        "columns": [
          "平台",
          "获取方式"
        ],
        "rows": [
          {
            "平台": "Windows",
            "获取方式": "x64 .msi、ARM64 安装 .exe 或 winget"
          },
          {
            "平台": "macOS",
            "获取方式": "通用 .dmg 或 Homebrew cask"
          },
          {
            "平台": "Linux",
            "获取方式": "x86_64 .deb、.rpm 或 .AppImage，或 AUR 包"
          },
          {
            "平台": "Docker",
            "获取方式": "README 中的一条命令，见上文"
          },
          {
            "平台": "Kubernetes",
            "获取方式": "Helm，见 [Kubernetes 指南](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)"
          },
          {
            "平台": "浏览器（Stirling Cloud）",
            "获取方式": "在开发方网站注册，无需安装"
          },
          {
            "平台": "裸机 / 任何装有 Java 的系统",
            "获取方式": "服务器 .jar；[JAR 指南](https://docs.stirlingpdf.com/Server/Install/JAR/)写明 Java 25"
          }
        ],
        "note": "PromptQuorum 在 2026年12月23日阅读的下载页上没有找到 App Store 或 Google Play 的链接。"
      },
      "requirements": {
        "id": "requirements",
        "title": "系统要求",
        "content": [
          "**2026年12月23日阅读的开发方安装指南写明了操作系统、Docker 的内存建议和 .jar 所需的 Java 版本。** 其中没有写 CPU、GPU 或磁盘的最低要求。"
        ],
        "columns": [
          "项目",
          "文档所述"
        ],
        "rows": [
          {
            "项目": "Windows",
            "文档所述": "Windows 10 或 11（桌面应用）"
          },
          {
            "项目": "macOS",
            "文档所述": "macOS 12 Monterey 或更高，Apple 芯片或 Intel"
          },
          {
            "项目": "Linux",
            "文档所述": "GitHub 发布页的 x86_64 安装包"
          },
          {
            "项目": "Docker 内存",
            "文档所述": "建议：ultra-lite 2 GB，latest 4 GB，latest-fat 6 GB"
          },
          {
            "项目": "Docker 架构",
            "文档所述": "amd64 和 arm64"
          },
          {
            "项目": "Java（.jar 服务器）",
            "文档所述": "Java 25"
          },
          {
            "项目": "GPU",
            "文档所述": "未说明"
          },
          {
            "项目": "磁盘",
            "文档所述": "未说明"
          }
        ],
        "note": "据 Docker 指南，ultra-lite 镜像没有 OCR，latest-fat 镜像额外带有一个在手动开启前保持关闭的 AI 引擎。出售 VPS 的托管服务商 Contabo 把后端描述为常驻的 Java 进程，即使空闲也占用内存。在小型硬件上部署前，请查阅开发方文档。"
      },
      "features": {
        "id": "features",
        "title": "功能",
        "content": [
          "**开发方列出了丰富的工具集，以及自动化和 API 功能。** 以下各项均为 2026年12月23日阅读的页面上的开发方说法，PromptQuorum 未测试。"
        ],
        "items": [
          "开发方首页和定价页列出 100 多种 PDF 工具（README 写的是 50 多种）：编辑、合并、拆分、签名、涂黑、转换、OCR、压缩，其中包括 48 种格式转换。",
          "对每份传入文档执行相同步骤的流水线，来源和目标包括 S3、SFTP、FTP 和网络共享，运行日志可导出为 CSV，并有针对失败或暂停文档的审核队列。",
          "几乎所有工具都提供 REST API，另有 MCP 服务器。",
          "AI 助手可回答有关工作区文件的问题，并按日常语言的请求运行工具；文档还列出了数学审核器、PDF 批注代理，以及根据提示词创建 PDF。",
          "SSO 与审计，README 称之为 “Enterprise-grade”。据定价页，OAuth2 或 OIDC 单点登录包含在每个方案中；SAML 2.0 单点登录、审计日志、SCIM 预配和物理隔离（air-gapped）部署列在 Enterprise 下。",
          "据 README，界面支持 40 多种语言；GitHub 仓库中有 43 个语言文件夹。",
          "OCR：据 Docker 指南，标准镜像包含 Tesseract 和 OCRmyPDF。在桌面应用中，据文档，OCR 通常需要 Stirling Cloud 或服务器。",
          "据 Pocket-lint，其评测时（2026年9月18日）文本编辑器处于 Alpha 阶段。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私",
        "content": [
          "**据开发方文档，文档在哪里处理取决于你如何运行该应用。** 在桌面应用的 Local Only 模式下，所有工具都在你的电脑上运行，不会上传任何内容；内置引擎无法运行的工具会显示云端标记，并要求登录 Stirling Cloud 或连接服务器。文档把 OCR、Auto Rotate 和 PDF to CBR 列为通常需要云端或服务器的工具（[工具在哪里运行](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)）。",
          "在 Stirling Cloud 上，文档称查看和重排页面在浏览器中完成，而压缩、OCR、转换和水印等服务器工具会发送到 Stirling 的服务器处理后返回（[文件与隐私](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)）。对于自托管服务器，定价页称文件在你自己的基础设施上处理，服务器可在无网络连接时运行。",
          "AI 功能默认并非本地运行。据[隐私政策](https://www.stirling.com/legal/privacy-policy)（最后更新于 2026年11月26日），分类、提取、涂黑辅助和 Stirling Assistant 功能使用 Anthropic 的模型（接收提示词和查询）以及 Voyage AI 的模型（在检索功能开启时接收提取的文本摘录以生成嵌入）。该政策称不会向任何 AI 提供方传输完整的客户文件，两家提供方也不会用这些数据训练模型；同时称提示词、查询和摘录可能含有个人数据。AI 助手在桌面 Local Only 模式下不可用。在自托管服务器上，AI 默认关闭，需管理员设置；[模型提供方文档](https://docs.stirlingpdf.com/Server/AI/Model-Providers/)列出 Anthropic、OpenAI、Ollama 和自定义的 OpenAI 兼容端点，并称把语言模型和嵌入模型都指向本地端点，模型流量就会留在你自己的网络内。",
          "关于遥测，[分析页面](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)称，开启分析后自托管服务器可向 PostHog（欧盟服务器）发送匿名使用数据，绝不包含文档内容。浏览器仅在用户接受同意横幅后才向 PostHog 发送事件和 Scarf 像素，设置向导会询问第一位管理员，`system.enableAnalytics: false` 可全部关闭。据隐私政策，付费自托管部署会传输许可证验证和用量计量数据（进程数、文件大小、文件哈希），其中不含文件内容或文件名。XDA 和 Contabo 报告称，过去分析默认开启；PromptQuorum 未审查代码。",
          "关于账户，下载页称桌面应用可离线运行，本地工具无需账户，首次启动界面为 Local Only 模式提供 “Continue without signing in”。Stirling Cloud、AI 助手和付费方案需要账户；据隐私政策，提供账户或付费方案需要账户标识和账单信息。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人使用",
        "items": [
          "**适合希望在自己的硬件上处理 PDF 的人。**",
          "希望在本地编辑 PDF、而不是上传到在线转换器的人。",
          "希望在 Docker 或 Kubernetes 上使用自托管 PDF API 或批处理流水线的 IT 和开发团队。",
          "需要带涂黑和签名工具的桌面 PDF 编辑器的用户；开发方提供 Free 方案，据其[定价页](https://www.stirling.com/pricing)，手动运行的工具不消耗额度。桌面应用中的 OCR 通常需要 Stirling Cloud 或服务器。"
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "待解答的问题",
        "items": [
          "**PromptQuorum 在 2026年12月23日阅读开发方页面后，仍有几个与决策相关的问题没有答案。**",
          "额度与条款：据定价页，1 个额度在 Stirling Cloud 上对应 1 个文件，在你自己的服务器上对应每 25 页或 5 MB 为 1 个单位。PromptQuorum 未测试各工具的额度如何计算，也未阅读 EULA & Commercial Terms；据开发方服务条款，价格、计量方式和方案定义载于其中。",
          "完整许可：LICENSE 把八个目录（app/proprietary、app/saas、engine/、frontend/src/editor 下的四个路径以及 frontend/src/processor）划归 Stirling PDF User License。PromptQuorum 读过该文本，但没有梳理这些目录中包含哪些功能。需要所有组件都采用纯开源许可的人，应阅读 LICENSE 并询问开发方。",
          "系统要求：所读文档没有写 CPU、GPU 或磁盘的最低要求。",
          "AI 功能：隐私政策和文档把 Anthropic 和 Voyage AI 列为云端 AI 的提供方。PromptQuorum 未测试助手实际发送了什么，也未测试其输出质量；不传输完整客户文件的说法来自开发方。",
          "当前版本的遥测：PromptQuorum 阅读了开发方文档，但未检查代码或网络流量。",
          "首页的 “4,600 万次以上下载” 是开发方的说法，没有独立证实。",
          "XDA 文章中关于 Cookie 横幅、分析 Cookie 和跟踪像素的说法是作者本人的叙述，未经独立核实。",
          "总部：隐私政策给出了旧金山的邮寄地址，并称开发方为美国公司。"
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "替代品",
        "content": [
          "**来源提到了三种替代品，但 PromptQuorum 没有亲自对比。** 以下说明只转述来源的说法。"
        ],
        "columns": [
          "替代品",
          "来源所述"
        ],
        "rows": [
          {
            "替代品": "BentoPDF",
            "来源所述": "在 [Contabo 的文章](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)中与 Stirling PDF 直接对比的自托管 PDF 工具包。托管服务商 Contabo 写道，BentoPDF 在浏览器内处理文件，而 Stirling PDF 在服务器上处理。"
          },
          {
            "替代品": "Adobe Acrobat",
            "来源所述": "商业 PDF 编辑器；Pocket-lint 的评测者写道，自己已用 Stirling PDF 取代它；Pocket-lint 还写道，对经常编辑 PDF 内容的人来说 Acrobat “still has an edge”。"
          },
          {
            "替代品": "PDFsam Basic",
            "来源所述": "适用于 Windows、macOS 和 Linux 的桌面工具。其[产品页](https://pdfsam.org/pdfsam-basic/)列出六种工具，称一切在本地运行，并注明 AGPL 许可证；2026年12月23日阅读的页面未提及 OCR。"
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Stirling PDF 免费吗？",
            "a": "据开发方[定价页](https://www.stirling.com/pricing)（2026年12月23日阅读），Free 方案每月 0 美元，含 1,000 个自动化额度，在 Stirling Cloud 上限 1 个用户，在你自己的服务器上最多 5 个用户。Free 是否涵盖生产使用，取决于 Stirling PDF User License 的条款（见下方许可证回答）。Team 为每用户每月 1 美元，页面标注“Yearly billing”（该页结构化数据还列出每用户每年 10 美元），Enterprise 需询价。在编辑器中手动运行的工具不消耗额度；自动化、流水线、AI、API 和 MCP 会消耗。该项目是开放核心，MIT 许可证有例外。"
          },
          {
            "q": "它真的是开源的吗？",
            "a": "LICENSE 是 MIT，但声明八个目录（app/proprietary、app/saas、engine/、frontend/src/editor 下的四个路径以及 frontend/src/processor）有单独的许可证。PromptQuorum 在 2026年12月23日阅读了这些目录中的文本：那是 Stirling PDF User License，称生产使用只有持有有效的 User License 才被允许，内部试用、评估或少量使用则无需付费订阅。README 称该项目为开放核心。"
          },
          {
            "q": "如何快速安装？",
            "a": "运行 README 中的 Docker 命令，然后打开 http://localhost:8080；据 Docker 指南，打开该地址会启动设置向导。桌面应用方面，下载页提供 Windows 和 macOS 安装程序以及 Linux 安装指南，GitHub v3.6.2 发布页还提供 .msi、安装 .exe、.dmg、.deb、.rpm 和 .AppImage 文件。桌面安装指南列出了 winget 和 Homebrew 软件包。"
          },
          {
            "q": "我的文件会离开我的电脑吗？",
            "a": "据开发方文档，取决于模式。在桌面应用的 Local Only 模式下，工具在你的电脑上运行，不会上传任何内容，但部分工具需要 Stirling Cloud 或服务器。在 Stirling Cloud 上，服务器工具会发送到开发方的服务器。在自托管服务器上，文件在你自己的基础设施上处理。使用 Stirling Cloud AI 时，AI 工具会把提示词和文本摘录（而非完整文件）发送给 Anthropic 和 Voyage AI；对于自托管的 AI 引擎，文档介绍了本地模型。"
          },
          {
            "q": "支持哪些平台？",
            "a": "Windows 10 或 11、macOS 12 或更高版本和 Linux 桌面应用（GitHub 发布页的 x86_64 安装包），以及 Docker、Kubernetes（Helm）和手动 .jar 服务器部署。浏览器界面由自托管服务器提供，Stirling Cloud 在浏览器中运行。"
          },
          {
            "q": "Stirling PDF 能离线使用吗？",
            "a": "据下载页，桌面应用在你的电脑上运行编辑器和大多数工具，可离线工作，本地工具无需账户。文档补充说，OCR、Auto Rotate 和其他少数工具通常需要 Stirling Cloud 或服务器，AI 助手在 Local Only 模式下不可用。定价页称自托管服务器可在无网络连接时运行。"
          },
          {
            "q": "Docker 镜像需要多少内存？",
            "a": "Docker 指南建议 ultra-lite 镜像（无 OCR）使用 2 GB，默认的 latest 镜像使用 4 GB，latest-fat 使用 6 GB 或更多，后者自带一个在手动开启前保持关闭的 AI 引擎。据 JAR 指南，.jar 方式需要 Java 25。所读文档没有写 CPU、GPU 或磁盘的最低要求。"
          },
          {
            "q": "Docker 镜像自带哪些 OCR 语言？",
            "a": "据 OCR 语言指南，标准 Docker 镜像包含英语、德语、法语、葡萄牙语和简体中文，ultra-lite 镜像没有 OCR，据 Docker 指南也没有用于 Office 转换的 CJK 字体。其他语言需要 Tesseract 语言包，可在应用设置中下载，或作为卷挂载到 /usr/share/tessdata，例如来自 tesseract-ocr/tessdata 仓库的日语 jpn.traineddata 或韩语 kor.traineddata。"
          },
          {
            "q": "界面有哪些语言？",
            "a": "README 称支持 40 多种语言。GitHub 仓库中有 43 个语言文件夹，包括 de-DE、es-ES、fr-FR、ja-JP、ko-KR、pt-BR、zh-CN 和 ar-AR（2026年12月23日阅读）。存在 zh-CN 语言文件夹；界面是否完整提供简体中文，PromptQuorum 未核对。"
          },
          {
            "q": "Stirling PDF 使用起来安全吗？",
            "a": "PromptQuorum 未测试该应用，也未审计其代码，因此本页不作安全性断言。开发方称，在 Local Only 模式下和自托管服务器上文档不会被上传，代码公开在 GitHub 上，其隐私政策称不出售个人信息。XDA 和 Contabo 报告称过去分析默认开启；据当前文档，浏览器端分析需要用户同意，服务器端分析可通过设置关闭。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "**从发布和提交日期看，Stirling PDF 看起来是一个维护良好的选择，适用于本地、浏览器或自托管的 PDF 工作，但许可证和基于云端的 AI 功能仍有待解答的问题。** 它提供多种安装形式、API 和活跃的开发（2026年12月18日发布 3.6.2，主分支最近一次提交在 2026年12月21日）。",
          "在依赖它之前，请阅读 LICENSE，到定价页查看当前条款，确定要使用的连接模式，并核实 AI 功能如何处理数据。PromptQuorum 未测试该应用，因此本结论基于开发方的陈述和公开来源。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Stirling PDF 官网](https://www.stirling.com)",
          "[下载页](https://www.stirling.com/download)",
          "[定价页](https://www.stirling.com/pricing)",
          "[隐私政策](https://www.stirling.com/legal/privacy-policy)",
          "[服务条款](https://www.stirling.com/terms-conditions)",
          "[文档：桌面安装](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[文档：工具在哪里运行](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[文档：Docker 安装](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[文档：JAR 安装](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[文档：OCR 语言](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[文档：分析与遥测](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[文档：Stirling Cloud 文件与隐私](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[GitHub 仓库与 README](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[GitHub 发布 v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License（app/proprietary）](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Pocket-lint 评测](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo：BentoPDF 对比 Stirling PDF](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)",
          "[XDA Developers：弃用 Stirling PDF](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Docling 评测](/zh/power-local-llm/docling-review) — 一款开源文档解析库，来自同一目录分类。",
          "[OpenDataLoader PDF 评测](/zh/power-local-llm/opendataloader-pdf-review) — 一款开源 PDF 解析器，来自同一目录分类。",
          "[本地 PDF 解析器对比](/zh/power-local-llm/local-pdf-parsers-compared) — 一份自动生成的表格，列出包括 Stirling PDF 在内的 PDF 工具的文档化功能。",
          "[完整本地 LLM 软件目录](/zh/directory) — Stirling PDF 及相关工具的目录条目。"
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-zh.webp"
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "Reseña de Stirling PDF: kit de herramientas PDF open-core para escritorio y autoalojamiento",
    "seoTitle": "Reseña de Stirling PDF: funciones, instalación, privacidad",
    "intro": "Stirling PDF es un kit de herramientas PDF que funciona como aplicación de escritorio, en el navegador mediante la nube del fabricante, en un servidor autoalojado o como API. Esta reseña resume lo que dicen el fabricante y fuentes públicas. PromptQuorum no ha probado la aplicación.",
    "metaDescription": "Reseña de Stirling PDF, editor PDF open-core para escritorio, navegador o autoalojamiento: planes, límites de licencia, instalación y privacidad.",
    "audience": "Particulares que quieren un editor PDF local, y equipos de TI o desarrollo que necesitan automatización PDF autoalojada y procesamiento por API.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de Stirling PDF",
    "targetKeywords": [
      "reseña Stirling PDF",
      "Stirling PDF gratis",
      "editor PDF autoalojado",
      "editor PDF de código abierto",
      "Stirling PDF Docker",
      "alternativa a Adobe Acrobat"
    ],
    "leadAnswerBlock": "Stirling PDF es un kit de herramientas PDF open-core de Stirling PDF Inc. que edita, convierte, aplica OCR y censura PDF. Funciona como aplicación de escritorio, en el navegador o en un servidor autoalojado. GitHub indica la versión 3.6.2, publicada el 18 de diciembre de 2026.",
    "quickAnswerTop": {
      "question": "¿Qué es Stirling PDF?",
      "answer": "Stirling PDF es un kit de herramientas PDF open-core que edita, convierte, aplica OCR, censura y procesa PDF por lotes, como aplicación de escritorio, en el navegador, en un servidor autoalojado o mediante una API.",
      "bullets": [
        "Licencia: MIT con excepciones; ocho directorios se rigen por la Stirling PDF User License independiente.",
        "Precio: según la página de precios del fabricante, Free cuesta 0 $ al mes, Team 1 $ por usuario al mes, mostrado con “Yearly billing”, y Enterprise es a consultar.",
        "Plataformas: Windows, macOS, Linux, navegador (Stirling Cloud), Docker, Kubernetes, servidor .jar manual.",
        "No probado por PromptQuorum."
      ]
    },
    "toc": [
      {
        "label": "Puntos clave",
        "anchor": "tldr"
      },
      {
        "label": "Resumen",
        "anchor": "overview"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Funciones",
        "anchor": "features"
      },
      {
        "label": "Privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Quién debería usarlo",
        "anchor": "who-should-use"
      },
      {
        "label": "Preguntas abiertas",
        "anchor": "could-not-verify"
      },
      {
        "label": "Alternativas",
        "anchor": "alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDF es un kit de herramientas PDF open-core que edita, convierte, aplica OCR, censura y procesa PDF por lotes, como aplicación de escritorio, en el navegador, en un servidor autoalojado o mediante una API."
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDF es un kit de herramientas PDF que funciona como aplicación de escritorio, en el navegador, en un servidor autoalojado o como API."
          }
        ],
        "items": [
          "**Stirling PDF es un kit de herramientas PDF open-core.** GitHub indica la versión 3.6.2 (18 de diciembre de 2026), y el último commit de la rama principal es del 21 de diciembre de 2026.",
          "Funciona como aplicación de escritorio en Windows, macOS y Linux, en el navegador mediante Stirling Cloud, la nube del fabricante, o como servidor autoalojado con Docker, Kubernetes o un .jar.",
          "Según la página de precios del fabricante, leída el 23 de diciembre de 2026, Free cuesta 0 $ al mes con 1.000 créditos de automatización, Team cuesta 1 $ por usuario al mes, mostrado con “Yearly billing” (los datos estructurados de la página también indican 10 $ por usuario al año), con 2.500 créditos, y Enterprise es a consultar. Las herramientas que ejecutas a mano en el editor no usan créditos, según la misma página.",
          "La licencia MIT tiene excepciones: ocho directorios se rigen por la Stirling PDF User License independiente, que, según su propio texto, permite el uso en producción solo con una User License válida y permite la prueba interna, la evaluación o un uso mínimo sin suscripción de pago.",
          "Según la documentación del fabricante, el modo Local Only de la aplicación de escritorio ejecuta las herramientas en tu dispositivo. Stirling Cloud envía las herramientas de servidor, como el OCR, a los servidores del fabricante, y las funciones de IA usan modelos de Anthropic (Claude) y embeddings de Voyage AI, que reciben prompts y extractos de texto, pero no archivos completos.",
          "PromptQuorum no ha probado la aplicación."
        ]
      },
      "overview": {
        "id": "overview",
        "title": "Resumen",
        "content": [
          "**Stirling PDF es un editor de PDF y plataforma de procesamiento de documentos que puedes ejecutar en un equipo de escritorio, en tu propio servidor o en el navegador mediante la nube del fabricante.** El fabricante es Stirling PDF Inc., que en su [política de privacidad](https://www.stirling.com/legal/privacy-policy) se describe como una empresa estadounidense.",
          "La [página de inicio](https://www.stirling.com/) y la [página de precios](https://www.stirling.com/pricing) del fabricante, leídas el 23 de diciembre de 2026, indican más de 100 herramientas PDF, incluidas 48 conversiones de formato. El [README](https://github.com/Stirling-Tools/Stirling-PDF) habla de más de 50, así que el número de herramientas difiere entre las propias páginas del fabricante. La página de inicio también indica más de 46 millones de descargas, una afirmación del fabricante sin confirmación independiente.",
          "Además del editor, el fabricante describe pipelines que aplican los mismos pasos a cada documento entrante, una API REST, un servidor MCP, conexiones con S3, SFTP, Slack, Teams y webhooks, y un asistente de IA. El proyecto se describe como open-core: el README enlaza con las ofertas Server Plan y Enterprise.",
          "La cobertura independiente es mixta. [Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/) (Craig Donaldson, 18 de septiembre de 2026) publicó una reseña positiva que indica que el editor de texto está en fase Alpha y que Acrobat “still has an edge” para quien edita contenido PDF con frecuencia. XDA Developers publicó un artículo en primera persona, “I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it” (Yash Patel, 5 de noviembre de 2025), en el que el autor dice que se pasó a BentoPDF por un banner de cookies, cookies de analítica y un “tracking pixel” que, según el artículo, estaban activos por defecto y luego pasaron a ser opcionales. [Contabo](https://contabo.com/blog/es/bentopdf-frente-a-stirling-pdf/), un proveedor de alojamiento, escribe que Stirling PDF incluía antes una función de analítica activada por defecto y que después se hizo configurable. PromptQuorum no ha verificado estas afirmaciones; la política de privacidad y la documentación del fabricante son las fuentes primarias.",
          "Esta reseña no se basa en pruebas prácticas. Resume las páginas del fabricante y fuentes públicas, y las declaraciones del fabricante se atribuyen como tales."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Stirling PDF",
        "content": [
          "**Puedes instalar Stirling PDF con un instalador de escritorio nativo, un único comando de Docker, Helm o un .jar manual, o abrirlo en el navegador mediante Stirling Cloud.** La [página de descarga](https://www.stirling.com/download) y la [guía de instalación de escritorio](https://docs.stirlingpdf.com/Desktop/Install/) enumeran las opciones, y la [versión v3.6.2 de GitHub](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2) incluye los archivos de instalación.",
          "El inicio rápido del README para un servidor es `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`, seguido de abrir http://localhost:8080. Según la [guía de Docker](https://docs.stirlingpdf.com/Server/Install/Docker/), abrir esa dirección inicia el asistente de configuración."
        ],
        "columns": [
          "Plataforma",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Plataforma": "Windows",
            "Cómo obtenerlo": ".msi x64, instalador .exe ARM64 o winget"
          },
          {
            "Plataforma": "macOS",
            "Cómo obtenerlo": ".dmg universal o cask de Homebrew"
          },
          {
            "Plataforma": "Linux",
            "Cómo obtenerlo": ".deb, .rpm o .AppImage x86_64, o paquete AUR"
          },
          {
            "Plataforma": "Docker",
            "Cómo obtenerlo": "Un comando del README, mostrado arriba"
          },
          {
            "Plataforma": "Kubernetes",
            "Cómo obtenerlo": "Helm, según la [guía de Kubernetes](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)"
          },
          {
            "Plataforma": "Navegador (Stirling Cloud)",
            "Cómo obtenerlo": "Registro en el sitio del fabricante, sin instalar"
          },
          {
            "Plataforma": "Sin contenedor / cualquier SO con Java",
            "Cómo obtenerlo": ".jar de servidor; la [guía JAR](https://docs.stirlingpdf.com/Server/Install/JAR/) cita Java 25"
          }
        ],
        "note": "PromptQuorum no encontró ningún enlace a App Store ni a Google Play en la página de descarga leída el 23 de diciembre de 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**Las guías de instalación del fabricante, leídas el 23 de diciembre de 2026, indican los sistemas operativos, sugerencias de memoria para Docker y la versión de Java para el .jar.** No indican mínimos de CPU, GPU ni disco."
        ],
        "columns": [
          "Elemento",
          "Según la documentación"
        ],
        "rows": [
          {
            "Elemento": "Windows",
            "Según la documentación": "Windows 10 u 11 (aplicación de escritorio)"
          },
          {
            "Elemento": "macOS",
            "Según la documentación": "macOS 12 Monterey o posterior, Apple silicon o Intel"
          },
          {
            "Elemento": "Linux",
            "Según la documentación": "Paquetes x86_64 en la versión de GitHub"
          },
          {
            "Elemento": "Memoria de Docker",
            "Según la documentación": "Sugerida: 2 GB ultra-lite, 4 GB latest, 6 GB latest-fat"
          },
          {
            "Elemento": "Arquitecturas de Docker",
            "Según la documentación": "amd64 y arm64"
          },
          {
            "Elemento": "Java (servidor .jar)",
            "Según la documentación": "Java 25"
          },
          {
            "Elemento": "GPU",
            "Según la documentación": "No indicado"
          },
          {
            "Elemento": "Disco",
            "Según la documentación": "No indicado"
          }
        ],
        "note": "Según la guía de Docker, la imagen ultra-lite no tiene OCR y la imagen latest-fat añade un motor de IA que sigue desactivado hasta que se activa. Contabo, un proveedor de alojamiento que vende VPS, describe el backend como un proceso Java persistente que usa memoria incluso en reposo. Consulta la documentación del fabricante antes de desplegarlo en hardware pequeño."
      },
      "features": {
        "id": "features",
        "title": "Funciones",
        "content": [
          "**El fabricante indica un amplio conjunto de herramientas más funciones de automatización y API.** Todos los puntos siguientes son afirmaciones del fabricante de páginas leídas el 23 de diciembre de 2026; PromptQuorum no las ha probado."
        ],
        "items": [
          "Más de 100 herramientas PDF en la página de inicio y la de precios del fabricante (el README habla de más de 50): editar, combinar, dividir, firmar, censurar, convertir, OCR, comprimir, incluidas 48 conversiones de formato.",
          "Pipelines que aplican los mismos pasos a cada documento entrante, con orígenes y destinos como S3, SFTP, FTP y recursos de red, un registro de ejecuciones exportable a CSV y una cola de revisión para documentos fallidos o retenidos.",
          "API REST para casi todas las herramientas, más un servidor MCP.",
          "Asistente de IA que responde preguntas sobre los archivos de tu espacio de trabajo y ejecuta herramientas a partir de peticiones en lenguaje natural; la documentación también enumera un auditor de cálculos, un agente de comentarios PDF y la creación de PDF a partir de un prompt.",
          "SSO y auditoría, descritos como “Enterprise-grade” en el README. Según la página de precios, el inicio de sesión único OAuth2 u OIDC está en todos los planes; el inicio de sesión único SAML 2.0, el registro de auditoría, el aprovisionamiento SCIM y el despliegue aislado de la red (air-gapped) figuran en Enterprise.",
          "Interfaz en más de 40 idiomas según el README; el repositorio de GitHub contiene 43 carpetas de idioma.",
          "OCR: según la guía de Docker, las imágenes estándar incluyen Tesseract y OCRmyPDF. En la aplicación de escritorio, el OCR suele requerir Stirling Cloud o un servidor, según la documentación.",
          "Según Pocket-lint, el editor de texto estaba en fase Alpha cuando hizo su reseña (18 de septiembre de 2026)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad",
        "content": [
          "**Según la documentación del fabricante, dónde se procesan tus documentos depende de cómo ejecutes la aplicación.** En el modo Local Only de la aplicación de escritorio, todas las herramientas se ejecutan en tu equipo y no se sube nada; las herramientas que su motor integrado no puede ejecutar muestran una insignia de nube y piden iniciar sesión en Stirling Cloud o conectarse a un servidor. La documentación cita el OCR, Auto Rotate y PDF to CBR entre las herramientas que suelen requerir la nube o un servidor ([dónde se ejecutan las herramientas](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)).",
          "En Stirling Cloud, la documentación dice que ver y reordenar páginas ocurre en tu navegador, mientras que las herramientas de servidor, como comprimir, OCR, convertir y marca de agua, se envían a los servidores de Stirling, se procesan y se devuelven ([Archivos y privacidad](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)). En un servidor autoalojado, la página de precios dice que los archivos se procesan en tu propia infraestructura y que un servidor puede funcionar sin conexión a internet.",
          "Las funciones de IA no son locales por defecto. Según la [política de privacidad](https://www.stirling.com/legal/privacy-policy) (última actualización: 26 de noviembre de 2026), las funciones de clasificación, extracción, ayuda a la censura y Stirling Assistant usan modelos de Anthropic, que recibe prompts y consultas, y de Voyage AI, que recibe extractos de texto para crear embeddings cuando las funciones de recuperación están activas. La política dice que no se transmiten archivos completos de clientes a ningún proveedor de IA y que ninguno de los dos proveedores usa los datos para entrenar modelos; también dice que los prompts, las consultas y los extractos pueden contener datos personales. El asistente de IA no está disponible en el modo Local Only de escritorio. En un servidor autoalojado, la IA está desactivada hasta que un administrador la configura; la [documentación de proveedores de modelos](https://docs.stirlingpdf.com/Server/AI/Model-Providers/) cita Anthropic, OpenAI, Ollama y endpoints personalizados compatibles con OpenAI, y dice que apuntar el modelo de lenguaje y el de embeddings a endpoints locales mantiene el tráfico de los modelos en tu propia red.",
          "Sobre la telemetría, la [página de analítica](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/) dice que un servidor autoalojado puede enviar datos de uso anónimos a PostHog (servidores de la UE) cuando la analítica está activa, nunca el contenido de los documentos. El navegador envía eventos a PostHog y un píxel de Scarf solo después de que el usuario acepte el banner de consentimiento, el asistente de configuración pregunta al primer administrador, y `system.enableAnalytics: false` lo desactiva todo. Según la política de privacidad, las instalaciones autoalojadas de pago transmiten datos de validación de licencia y medición de uso (número de procesos, tamaños de archivo, hashes de archivo) que nunca incluyen el contenido ni los nombres de los archivos. XDA y Contabo informan de que la analítica estaba activada por defecto en el pasado; PromptQuorum no ha revisado el código.",
          "Sobre las cuentas, la página de descarga dice que la aplicación de escritorio funciona sin conexión y que las herramientas locales no necesitan cuenta, y la pantalla del primer inicio ofrece “Continue without signing in” para el modo Local Only. Stirling Cloud, el asistente de IA y los planes de pago necesitan una cuenta; según la política de privacidad, se requieren identificadores de cuenta y datos de facturación para proporcionar una cuenta o un plan de pago."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Quién debería usarlo",
        "items": [
          "**Es adecuado para quien quiere procesar PDF en su propio hardware.**",
          "Personas que quieren editar PDF en local en lugar de subirlos a conversores en línea.",
          "Equipos de TI y desarrollo que quieren una API PDF autoalojada o pipelines por lotes en Docker o Kubernetes.",
          "Usuarios que quieren un editor PDF de escritorio con herramientas de censura y firma; el fabricante ofrece un plan Free, y las herramientas ejecutadas a mano no usan créditos según su [página de precios](https://www.stirling.com/pricing). El OCR en la aplicación de escritorio suele requerir Stirling Cloud o un servidor."
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "Preguntas abiertas",
        "items": [
          "**Algunos puntos relevantes para decidir siguen abiertos después de que PromptQuorum leyera las páginas del fabricante el 23 de diciembre de 2026.**",
          "Créditos y condiciones: según la página de precios, un crédito cubre un archivo en Stirling Cloud y una unidad por cada 25 páginas o 5 MB en tu propio servidor. PromptQuorum no probó cómo se cuentan los créditos por herramienta y no leyó el EULA & Commercial Terms que, según las condiciones de servicio del fabricante, contienen los precios, los contadores y las definiciones de los planes.",
          "Licencia completa: el LICENSE asigna ocho directorios (app/proprietary, app/saas, engine/, cuatro rutas bajo frontend/src/editor y frontend/src/processor) a la Stirling PDF User License. PromptQuorum leyó ese texto pero no determinó qué funciones están en esos directorios. Quien necesite una licencia puramente de código abierto para todos los componentes debe leer el LICENSE y consultar al fabricante.",
          "Requisitos del sistema: la documentación leída no indica mínimos de CPU, GPU ni disco.",
          "Funciones de IA: la política de privacidad y la documentación citan a Anthropic y Voyage AI para la IA en la nube. PromptQuorum no probó qué envía el asistente en la práctica ni la calidad de sus resultados; la afirmación de que no se transmiten archivos completos de clientes es del fabricante.",
          "Telemetría en la versión actual: PromptQuorum leyó la documentación del fabricante pero no inspeccionó el código ni el tráfico de red.",
          "La cifra de “más de 46 millones de descargas” de la página de inicio es una afirmación del fabricante sin confirmación independiente.",
          "Las afirmaciones del artículo de XDA sobre el banner de cookies, las cookies de analítica y el píxel de seguimiento son el relato del propio autor y no se verificaron de forma independiente.",
          "Sede: la política de privacidad da una dirección postal en San Francisco y describe al fabricante como una empresa estadounidense."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Alternativas",
        "content": [
          "**Las fuentes citan tres alternativas, pero PromptQuorum no las ha comparado en la práctica.** Las notas siguientes solo repiten lo que dicen las fuentes."
        ],
        "columns": [
          "Alternativa",
          "Qué indican las fuentes"
        ],
        "rows": [
          {
            "Alternativa": "BentoPDF",
            "Qué indican las fuentes": "Kit de herramientas PDF autoalojado comparado directamente con Stirling PDF en un [artículo de Contabo](https://contabo.com/blog/es/bentopdf-frente-a-stirling-pdf/). Contabo, un proveedor de alojamiento, escribe que BentoPDF procesa los archivos dentro del navegador, mientras que Stirling PDF los procesa en un servidor."
          },
          {
            "Alternativa": "Adobe Acrobat",
            "Qué indican las fuentes": "Editor PDF comercial que un revisor de Pocket-lint escribe haber sustituido por Stirling PDF; Pocket-lint escribe además que Acrobat “still has an edge” para quien edita contenido PDF con frecuencia."
          },
          {
            "Alternativa": "PDFsam Basic",
            "Qué indican las fuentes": "Herramienta de escritorio para Windows, macOS y Linux. Su [página de producto](https://pdfsam.org/pdfsam-basic/) enumera seis herramientas, dice que todo se ejecuta en local y cita la licencia AGPL; la página leída el 23 de diciembre de 2026 no menciona el OCR."
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Stirling PDF?",
            "a": "Según la [página de precios](https://www.stirling.com/pricing) del fabricante, leída el 23 de diciembre de 2026, el plan Free cuesta 0 $ al mes e incluye 1.000 créditos de automatización, para 1 usuario en Stirling Cloud o hasta 5 usuarios en tu propio servidor. Si Free cubre el uso en producción depende de los términos de la Stirling PDF User License (consulta la respuesta sobre la licencia más abajo). Team cuesta 1 $ por usuario al mes, mostrado con “Yearly billing” (los datos estructurados de la página también indican 10 $ por usuario al año), y Enterprise es a consultar. Las herramientas que ejecutas a mano en el editor no usan créditos; las automatizaciones, los pipelines, la IA, la API y MCP sí. El proyecto es open-core y la licencia MIT tiene excepciones."
          },
          {
            "q": "¿Es realmente de código abierto?",
            "a": "El LICENSE es MIT, pero indica que ocho directorios (app/proprietary, app/saas, engine/, cuatro rutas bajo frontend/src/editor y frontend/src/processor) tienen licencias independientes. PromptQuorum leyó el texto de esos directorios el 23 de diciembre de 2026: es la Stirling PDF User License, que dice que el uso en producción solo se permite con una User License válida y permite la prueba interna, la evaluación o un uso mínimo sin suscripción de pago. El README califica el proyecto de open-core."
          },
          {
            "q": "¿Cómo lo instalo rápidamente?",
            "a": "Ejecuta el comando de Docker del README y abre http://localhost:8080; según la guía de Docker, abrir esa dirección inicia el asistente de configuración. Para la aplicación de escritorio, la página de descarga ofrece instaladores para Windows y macOS y una guía de instalación para Linux, y la versión v3.6.2 de GitHub también incluye archivos .msi, .exe, .dmg, .deb, .rpm y .AppImage. La guía de instalación de escritorio cita paquetes de winget y Homebrew."
          },
          {
            "q": "¿Salen mis archivos de mi equipo?",
            "a": "Depende del modo, según la documentación del fabricante. En el modo Local Only de la aplicación de escritorio, las herramientas se ejecutan en tu equipo y no se sube nada, pero algunas herramientas necesitan Stirling Cloud o un servidor. En Stirling Cloud, las herramientas de servidor se envían a los servidores del fabricante. En un servidor autoalojado, los archivos se procesan en tu infraestructura. Con la IA de Stirling Cloud, las herramientas de IA envían prompts y extractos de texto, no archivos completos, a Anthropic y Voyage AI; la documentación describe modelos locales para un motor de IA autoalojado."
          },
          {
            "q": "¿Qué plataformas son compatibles?",
            "a": "Aplicaciones de escritorio para Windows 10 u 11, macOS 12 o posterior y Linux (paquetes x86_64 en la versión de GitHub), además de Docker, Kubernetes (Helm) y una instalación manual de servidor .jar. La interfaz del navegador la sirve el servidor autoalojado, y Stirling Cloud funciona en el navegador."
          },
          {
            "q": "¿Funciona Stirling PDF sin conexión?",
            "a": "Según la página de descarga, la aplicación de escritorio ejecuta el editor y la mayoría de las herramientas en tu equipo, funciona sin conexión y no necesita cuenta para las herramientas locales. La documentación añade que el OCR, Auto Rotate y algunas otras herramientas suelen requerir Stirling Cloud o un servidor, y que el asistente de IA no está disponible en el modo Local Only. La página de precios dice que un servidor autoalojado puede funcionar sin conexión a internet."
          },
          {
            "q": "¿Cuánta memoria necesita la imagen de Docker?",
            "a": "La guía de Docker sugiere 2 GB para la imagen ultra-lite (sin OCR), 4 GB para la imagen latest por defecto y 6 GB o más para latest-fat, que incluye un motor de IA desactivado hasta que se activa. La vía .jar requiere Java 25, según la guía JAR. La documentación leída no indica mínimos de CPU, GPU ni disco."
          },
          {
            "q": "¿Qué idiomas de OCR trae la imagen de Docker?",
            "a": "Según la guía de idiomas de OCR, las imágenes estándar de Docker incluyen inglés, alemán, francés, portugués y chino simplificado, y la imagen ultra-lite no tiene OCR ni, según la guía de Docker, fuentes CJK para las conversiones de Office. Los demás idiomas necesitan un paquete de idioma de Tesseract, descargado en los ajustes de la aplicación o montado como volumen en /usr/share/tessdata, por ejemplo jpn.traineddata para japonés o kor.traineddata para coreano, del repositorio tesseract-ocr/tessdata."
          },
          {
            "q": "¿Tiene Stirling PDF una interfaz en español?",
            "a": "El README habla de más de 40 idiomas. El repositorio de GitHub contiene 43 carpetas de idioma, entre ellas de-DE, es-ES, fr-FR, ja-JP, ko-KR, pt-BR, zh-CN y ar-AR (leído el 23 de diciembre de 2026). Existe una carpeta de idioma es-ES; PromptQuorum no comprobó si la interfaz está completa en español."
          },
          {
            "q": "¿Es seguro usar Stirling PDF?",
            "a": "PromptQuorum no ha probado la aplicación ni auditado su código, así que esta página no hace ninguna afirmación de seguridad. El fabricante dice que los documentos no se suben en el modo Local Only ni en un servidor autoalojado, que el código es público en GitHub, y su política de privacidad dice que no vende información personal. XDA y Contabo informan de que la analítica estaba activada por defecto en el pasado; según la documentación actual, la analítica del navegador necesita el consentimiento del usuario y la del servidor se puede desactivar con un ajuste."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "**A juzgar por las fechas de versión y de commit, Stirling PDF parece una opción bien mantenida para el trabajo con PDF local, en el navegador o autoalojado, con preguntas abiertas sobre la licencia y las funciones de IA en la nube.** Ofrece muchos formatos de instalación, una API y desarrollo activo (versión 3.6.2 el 18 de diciembre de 2026, último commit de la rama principal el 21 de diciembre de 2026).",
          "Antes de depender de ella, lee el LICENSE, consulta la página de precios para ver las condiciones vigentes, decide qué modo de conexión usarás y comprueba cómo tratan los datos las funciones de IA. PromptQuorum no ha probado la aplicación, así que este veredicto se basa en las declaraciones del fabricante y en fuentes públicas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Stirling PDF](https://www.stirling.com)",
          "[Página de descarga](https://www.stirling.com/download)",
          "[Página de precios](https://www.stirling.com/pricing)",
          "[Política de privacidad](https://www.stirling.com/legal/privacy-policy)",
          "[Condiciones de servicio](https://www.stirling.com/terms-conditions)",
          "[Documentación: instalación de escritorio](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[Documentación: dónde se ejecutan las herramientas](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[Documentación: instalación con Docker](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[Documentación: instalación con JAR](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[Documentación: idiomas de OCR](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[Documentación: analítica y telemetría](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[Documentación: archivos y privacidad de Stirling Cloud](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[Repositorio de GitHub y README](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[Versión v3.6.2 de GitHub](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License (app/proprietary)](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Reseña de Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo: BentoPDF frente a Stirling PDF](https://contabo.com/blog/es/bentopdf-frente-a-stirling-pdf/)",
          "[XDA Developers: sustituir Stirling PDF](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Docling](/es/power-local-llm/docling-review) — una biblioteca de código abierto para analizar documentos, de la misma categoría del directorio.",
          "[Reseña de OpenDataLoader PDF](/es/power-local-llm/opendataloader-pdf-review) — un analizador de PDF de código abierto, de la misma categoría del directorio.",
          "[Analizadores de PDF locales comparados](/es/power-local-llm/local-pdf-parsers-compared) — una tabla generada de capacidades documentadas de herramientas PDF, incluida Stirling PDF.",
          "[El directorio completo de software de LLM local](/es/directory) — la entrada del directorio para Stirling PDF y herramientas relacionadas."
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-es.webp"
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "Análise do Stirling PDF: kit PDF open-core para desktop e hospedagem própria",
    "seoTitle": "Análise do Stirling PDF: recursos, instalação, privacidade",
    "intro": "O Stirling PDF é um kit de ferramentas de PDF que roda como aplicativo de desktop, no navegador pela nuvem do fabricante, em um servidor próprio ou como API. Esta análise resume o que o fabricante e fontes públicas dizem. A PromptQuorum não testou o aplicativo.",
    "metaDescription": "Análise do Stirling PDF, editor de PDF open-core para desktop, navegador ou hospedagem própria: planos, limites de licença, instalação e privacidade.",
    "audience": "Pessoas que querem um editor de PDF local e equipes de TI ou desenvolvimento que precisam de automação de PDF em servidor próprio e processamento por API.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Stirling PDF",
    "targetKeywords": [
      "análise Stirling PDF",
      "Stirling PDF é gratuito",
      "editor de PDF em servidor próprio",
      "editor de PDF de código aberto",
      "Stirling PDF Docker",
      "alternativa ao Adobe Acrobat"
    ],
    "leadAnswerBlock": "O Stirling PDF é um kit de PDF open-core da Stirling PDF Inc. que edita, converte, aplica OCR e oculta dados sensíveis. Roda como aplicativo de desktop, no navegador ou em servidor próprio. O GitHub lista a versão 3.6.2, publicada em 18 de dezembro de 2026.",
    "quickAnswerTop": {
      "question": "O que é o Stirling PDF?",
      "answer": "O Stirling PDF é um kit de ferramentas de PDF open-core que edita, converte, aplica OCR, oculta dados sensíveis e processa PDFs em lote, como aplicativo de desktop, no navegador, em servidor próprio ou por API.",
      "bullets": [
        "Licença: MIT com exceções; oito diretórios seguem a Stirling PDF User License separada.",
        "Preço: segundo a página de preços do fabricante, o Free custa US$ 0 por mês, o Team US$ 1 por usuário por mês, exibido com “Yearly billing”, e o Enterprise é sob consulta.",
        "Plataformas: Windows, macOS, Linux, navegador (Stirling Cloud), Docker, Kubernetes, servidor .jar manual.",
        "Não testado pela PromptQuorum."
      ]
    },
    "toc": [
      {
        "label": "Pontos principais",
        "anchor": "tldr"
      },
      {
        "label": "Visão geral",
        "anchor": "overview"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Recursos",
        "anchor": "features"
      },
      {
        "label": "Privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é indicado",
        "anchor": "who-should-use"
      },
      {
        "label": "Questões em aberto",
        "anchor": "could-not-verify"
      },
      {
        "label": "Alternativas",
        "anchor": "alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Stirling PDF é um kit de ferramentas de PDF open-core que edita, converte, aplica OCR, oculta dados sensíveis e processa PDFs em lote, como aplicativo de desktop, no navegador, em servidor próprio ou por API."
          },
          {
            "type": "plain-terms",
            "text": "O Stirling PDF é um kit de ferramentas de PDF que roda como aplicativo de desktop, no navegador, em servidor próprio ou como API."
          }
        ],
        "items": [
          "**O Stirling PDF é um kit de ferramentas de PDF open-core.** O GitHub lista a versão 3.6.2 (18 de dezembro de 2026), e o último commit da branch principal é de 21 de dezembro de 2026.",
          "Roda como aplicativo de desktop no Windows, macOS e Linux, no navegador pelo Stirling Cloud, a nuvem do fabricante, ou como servidor próprio via Docker, Kubernetes ou .jar.",
          "Segundo a página de preços do fabricante, lida em 23 de dezembro de 2026, o Free custa US$ 0 por mês com 1.000 créditos de automação, o Team custa US$ 1 por usuário por mês, exibido com “Yearly billing” (os dados estruturados da página também indicam US$ 10 por usuário por ano), com 2.500 créditos, e o Enterprise é sob consulta. Ferramentas executadas manualmente no editor não usam créditos, segundo a mesma página.",
          "A licença MIT tem exceções: oito diretórios seguem a Stirling PDF User License separada, que, conforme o próprio texto, permite uso em produção apenas com uma User License válida e permite teste interno, avaliação ou uso mínimo sem assinatura paga.",
          "Segundo a documentação do fabricante, o modo Local Only do aplicativo de desktop executa as ferramentas no seu dispositivo. O Stirling Cloud envia ferramentas de servidor, como o OCR, aos servidores do fabricante, e os recursos de IA usam modelos da Anthropic (Claude) e embeddings da Voyage AI, que recebem prompts e trechos de texto, mas não arquivos inteiros.",
          "A PromptQuorum não testou o aplicativo."
        ]
      },
      "overview": {
        "id": "overview",
        "title": "Visão geral",
        "content": [
          "**O Stirling PDF é um editor de PDF e plataforma de processamento de documentos que você pode executar em um desktop, no seu próprio servidor ou no navegador pela nuvem do fabricante.** O fabricante é a Stirling PDF Inc., que se descreve como uma empresa dos EUA em sua [política de privacidade](https://www.stirling.com/legal/privacy-policy).",
          "A [página inicial](https://www.stirling.com/) e a [página de preços](https://www.stirling.com/pricing) do fabricante, lidas em 23 de dezembro de 2026, listam mais de 100 ferramentas de PDF, incluindo 48 conversões de formato. O [README](https://github.com/Stirling-Tools/Stirling-PDF) fala em mais de 50, então a contagem de ferramentas difere entre as próprias páginas do fabricante. A página inicial também informa mais de 46 milhões de downloads, uma afirmação do fabricante sem confirmação independente.",
          "Além do editor, o fabricante descreve pipelines que aplicam as mesmas etapas a cada documento recebido, uma API REST, um servidor MCP, conexões com S3, SFTP, Slack, Teams e webhooks, e um assistente de IA. O projeto é descrito como open-core: o README aponta para as ofertas Server Plan e Enterprise.",
          "A cobertura independente é mista. O [Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/) (Craig Donaldson, 18 de setembro de 2026) publicou uma análise positiva que diz que o editor de texto está em fase Alpha e que o Acrobat “still has an edge” para quem edita conteúdo de PDF com frequência. O XDA Developers publicou um relato em primeira pessoa, “I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it” (Yash Patel, 5 de novembro de 2025), em que o autor diz ter migrado para o BentoPDF por causa de um banner de cookies, cookies de análise e um “tracking pixel” que, segundo o artigo, vinham ativados por padrão e depois passaram a ser opcionais. A [Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/), provedora de hospedagem, escreve que o Stirling PDF trazia antes um recurso de análise ativado por padrão e que depois ele passou a ser configurável. A PromptQuorum não verificou essas afirmações; a política de privacidade e a documentação do fabricante são as fontes primárias.",
          "Esta análise não se baseia em testes práticos. Ela resume as páginas do fabricante e fontes públicas, e as declarações do fabricante são atribuídas como tal."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Stirling PDF",
        "content": [
          "**Você pode instalar o Stirling PDF com um instalador de desktop nativo, um único comando do Docker, o Helm ou um .jar manual, ou abri-lo no navegador pelo Stirling Cloud.** A [página de download](https://www.stirling.com/download) e o [guia de instalação do desktop](https://docs.stirlingpdf.com/Desktop/Install/) listam as opções, e a [versão v3.6.2 do GitHub](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2) traz os arquivos de instalação.",
          "O início rápido do README para um servidor é `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf`, seguido de abrir http://localhost:8080. Segundo o [guia do Docker](https://docs.stirlingpdf.com/Server/Install/Docker/), abrir esse endereço inicia o assistente de configuração."
        ],
        "columns": [
          "Plataforma",
          "Como obter"
        ],
        "rows": [
          {
            "Plataforma": "Windows",
            "Como obter": ".msi x64, instalador .exe ARM64 ou winget"
          },
          {
            "Plataforma": "macOS",
            "Como obter": ".dmg universal ou cask do Homebrew"
          },
          {
            "Plataforma": "Linux",
            "Como obter": ".deb, .rpm ou .AppImage x86_64, ou pacote AUR"
          },
          {
            "Plataforma": "Docker",
            "Como obter": "Um comando do README, mostrado acima"
          },
          {
            "Plataforma": "Kubernetes",
            "Como obter": "Helm, conforme o [guia do Kubernetes](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)"
          },
          {
            "Plataforma": "Navegador (Stirling Cloud)",
            "Como obter": "Cadastro no site do fabricante, sem instalar"
          },
          {
            "Plataforma": "Sem contêiner / qualquer SO com Java",
            "Como obter": ".jar de servidor; o [guia JAR](https://docs.stirlingpdf.com/Server/Install/JAR/) cita o Java 25"
          }
        ],
        "note": "A PromptQuorum não encontrou link para a App Store nem para o Google Play na página de download lida em 23 de dezembro de 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "Requisitos",
        "content": [
          "**Os guias de instalação do fabricante, lidos em 23 de dezembro de 2026, informam sistemas operacionais, sugestões de memória para o Docker e a versão do Java para o .jar.** Eles não informam mínimos de CPU, GPU ou disco."
        ],
        "columns": [
          "Item",
          "O que a documentação diz"
        ],
        "rows": [
          {
            "Item": "Windows",
            "O que a documentação diz": "Windows 10 ou 11 (aplicativo de desktop)"
          },
          {
            "Item": "macOS",
            "O que a documentação diz": "macOS 12 Monterey ou posterior, Apple silicon ou Intel"
          },
          {
            "Item": "Linux",
            "O que a documentação diz": "Pacotes x86_64 na versão do GitHub"
          },
          {
            "Item": "Memória do Docker",
            "O que a documentação diz": "Sugerida: 2 GB ultra-lite, 4 GB latest, 6 GB latest-fat"
          },
          {
            "Item": "Arquiteturas do Docker",
            "O que a documentação diz": "amd64 e arm64"
          },
          {
            "Item": "Java (servidor .jar)",
            "O que a documentação diz": "Java 25"
          },
          {
            "Item": "GPU",
            "O que a documentação diz": "Não informado"
          },
          {
            "Item": "Disco",
            "O que a documentação diz": "Não informado"
          }
        ],
        "note": "Segundo o guia do Docker, a imagem ultra-lite não tem OCR e a imagem latest-fat acrescenta um mecanismo de IA que fica desligado até ser ativado. A Contabo, provedora de hospedagem que vende VPS, descreve o backend como um processo Java persistente que usa memória mesmo ocioso. Consulte a documentação do fabricante antes de implantar em hardware pequeno."
      },
      "features": {
        "id": "features",
        "title": "Recursos",
        "content": [
          "**O fabricante lista um amplo conjunto de ferramentas, além de recursos de automação e API.** Todos os itens abaixo são afirmações do fabricante em páginas lidas em 23 de dezembro de 2026; a PromptQuorum não os testou."
        ],
        "items": [
          "Mais de 100 ferramentas de PDF nas páginas inicial e de preços do fabricante (o README fala em mais de 50): editar, mesclar, dividir, assinar, ocultar dados sensíveis, converter, OCR, comprimir, incluindo 48 conversões de formato.",
          "Pipelines que aplicam as mesmas etapas a cada documento recebido, com origens e destinos como S3, SFTP, FTP e pastas de rede, um registro de execuções exportável em CSV e uma fila de revisão para documentos com falha ou retidos.",
          "API REST para quase todas as ferramentas, além de um servidor MCP.",
          "Assistente de IA que responde a perguntas sobre os arquivos do seu espaço de trabalho e executa ferramentas a partir de pedidos em linguagem natural; a documentação também lista um auditor de cálculos, um agente de comentários em PDF e a criação de PDFs a partir de um prompt.",
          "SSO e auditoria, descritos como “Enterprise-grade” no README. Segundo a página de preços, o login único OAuth2 ou OIDC está em todos os planos; o login único SAML 2.0, o registro de auditoria, o provisionamento SCIM e a implantação isolada da rede (air-gapped) aparecem no Enterprise.",
          "Interface em mais de 40 idiomas segundo o README; o repositório do GitHub contém 43 pastas de idioma.",
          "OCR: segundo o guia do Docker, as imagens padrão incluem Tesseract e OCRmyPDF. No aplicativo de desktop, o OCR geralmente exige o Stirling Cloud ou um servidor, segundo a documentação.",
          "Segundo o Pocket-lint, o editor de texto estava em fase Alpha na época da análise (18 de setembro de 2026)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade",
        "content": [
          "**Segundo a documentação do fabricante, onde seus documentos são processados depende de como você executa o aplicativo.** No modo Local Only do aplicativo de desktop, todas as ferramentas rodam no seu computador e nada é enviado; as ferramentas que seu mecanismo integrado não consegue executar mostram um selo de nuvem e pedem login no Stirling Cloud ou conexão com um servidor. A documentação cita OCR, Auto Rotate e PDF to CBR entre as ferramentas que geralmente exigem a nuvem ou um servidor ([onde as ferramentas rodam](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)).",
          "No Stirling Cloud, a documentação diz que visualizar e reorganizar páginas acontece no seu navegador, enquanto ferramentas de servidor como comprimir, OCR, converter e marca d'água são enviadas aos servidores da Stirling, processadas e devolvidas ([Arquivos e privacidade](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)). Em um servidor próprio, a página de preços diz que os arquivos são processados na sua própria infraestrutura e que um servidor pode funcionar sem conexão com a internet.",
          "Os recursos de IA não são locais por padrão. Segundo a [política de privacidade](https://www.stirling.com/legal/privacy-policy) (última atualização em 26 de novembro de 2026), os recursos de classificação, extração, auxílio à ocultação de dados e Stirling Assistant usam modelos da Anthropic, que recebe prompts e consultas, e da Voyage AI, que recebe trechos de texto extraídos para criar embeddings quando os recursos de recuperação estão ativos. A política diz que nenhum arquivo completo de cliente é transmitido a um provedor de IA e que nenhum dos dois provedores usa os dados para treinar modelos; diz também que prompts, consultas e trechos podem conter dados pessoais. O assistente de IA não está disponível no modo Local Only do desktop. Em um servidor próprio, a IA fica desligada até que um administrador a configure; a [documentação de provedores de modelos](https://docs.stirlingpdf.com/Server/AI/Model-Providers/) cita Anthropic, OpenAI, Ollama e endpoints personalizados compatíveis com OpenAI, e diz que apontar o modelo de linguagem e o de embeddings para endpoints locais mantém o tráfego dos modelos na sua rede.",
          "Sobre telemetria, a [página de análise](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/) diz que um servidor próprio pode enviar dados de uso anônimos ao PostHog (servidores da UE) quando a análise está ativa, nunca o conteúdo dos documentos. O navegador envia eventos ao PostHog e um pixel do Scarf só depois que o usuário aceita o banner de consentimento, o assistente de configuração pergunta ao primeiro administrador, e `system.enableAnalytics: false` desliga tudo. Segundo a política de privacidade, instalações pagas em servidor próprio transmitem dados de validação de licença e medição de uso (contagem de processos, tamanhos de arquivo, hashes de arquivo) que nunca incluem o conteúdo nem os nomes dos arquivos. XDA e Contabo relatam que a análise estava ativada por padrão no passado; a PromptQuorum não revisou o código.",
          "Sobre contas, a página de download diz que o aplicativo de desktop funciona offline e que as ferramentas locais não exigem conta, e a tela do primeiro uso oferece “Continue without signing in” para o modo Local Only. O Stirling Cloud, o assistente de IA e os planos pagos exigem uma conta; segundo a política de privacidade, identificadores de conta e dados de cobrança são necessários para fornecer uma conta ou um plano pago."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é indicado",
        "items": [
          "**É indicado para quem quer processar PDFs no próprio hardware.**",
          "Pessoas que querem editar PDFs localmente em vez de enviá-los a conversores online.",
          "Equipes de TI e desenvolvimento que querem uma API de PDF própria ou pipelines em lote no Docker ou Kubernetes.",
          "Usuários que querem um editor de PDF de desktop com ferramentas de ocultação de dados e assinatura; o fabricante oferece um plano Free, e as ferramentas executadas manualmente não usam créditos, segundo a [página de preços](https://www.stirling.com/pricing). O OCR no aplicativo de desktop geralmente exige o Stirling Cloud ou um servidor."
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "Questões em aberto",
        "items": [
          "**Alguns pontos relevantes para a decisão continuam em aberto depois que a PromptQuorum leu as páginas do fabricante em 23 de dezembro de 2026.**",
          "Créditos e termos: segundo a página de preços, um crédito cobre um arquivo no Stirling Cloud e uma unidade por 25 páginas ou 5 MB no seu próprio servidor. A PromptQuorum não testou como os créditos são contados por ferramenta e não leu o EULA & Commercial Terms que, segundo os Termos de Serviço do fabricante, trazem os preços, os medidores e as definições dos planos.",
          "Licenciamento completo: o LICENSE atribui oito diretórios (app/proprietary, app/saas, engine/, quatro caminhos em frontend/src/editor e frontend/src/processor) à Stirling PDF User License. A PromptQuorum leu esse texto, mas não mapeou quais recursos estão nesses diretórios. Quem precisa de uma licença puramente de código aberto para todos os componentes deve ler o LICENSE e consultar o fabricante.",
          "Requisitos de sistema: a documentação lida não informa mínimos de CPU, GPU ou disco.",
          "Recursos de IA: a política de privacidade e a documentação citam a Anthropic e a Voyage AI para a IA na nuvem. A PromptQuorum não testou o que o assistente envia na prática nem a qualidade dos resultados; a afirmação de que nenhum arquivo completo de cliente é transmitido é do fabricante.",
          "Telemetria na versão atual: a PromptQuorum leu a documentação do fabricante, mas não inspecionou o código nem o tráfego de rede.",
          "O número de “mais de 46 milhões de downloads” na página inicial é uma afirmação do fabricante sem confirmação independente.",
          "As afirmações do artigo do XDA sobre o banner de cookies, os cookies de análise e o pixel de rastreamento são o relato do próprio autor e não foram verificadas de forma independente.",
          "Sede: a política de privacidade informa um endereço postal em San Francisco e descreve o fabricante como uma empresa dos EUA."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "Alternativas",
        "content": [
          "**As fontes citam três alternativas, mas a PromptQuorum não as comparou na prática.** As notas abaixo apenas repetem o que as fontes dizem."
        ],
        "columns": [
          "Alternativa",
          "O que as fontes dizem"
        ],
        "rows": [
          {
            "Alternativa": "BentoPDF",
            "O que as fontes dizem": "Kit de ferramentas de PDF em servidor próprio comparado diretamente com o Stirling PDF em um [artigo da Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/). A Contabo, provedora de hospedagem, escreve que o BentoPDF processa os arquivos dentro do navegador, enquanto o Stirling PDF os processa em um servidor."
          },
          {
            "Alternativa": "Adobe Acrobat",
            "O que as fontes dizem": "Editor de PDF comercial que um revisor do Pocket-lint escreve ter substituído pelo Stirling PDF; o Pocket-lint também escreve que o Acrobat “still has an edge” para quem edita conteúdo de PDF com frequência."
          },
          {
            "Alternativa": "PDFsam Basic",
            "O que as fontes dizem": "Ferramenta de desktop para Windows, macOS e Linux. Sua [página de produto](https://pdfsam.org/pdfsam-basic/) lista seis ferramentas, diz que tudo roda localmente e cita a licença AGPL; a página lida em 23 de dezembro de 2026 não menciona OCR."
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Stirling PDF é gratuito?",
            "a": "Segundo a [página de preços](https://www.stirling.com/pricing) do fabricante, lida em 23 de dezembro de 2026, o plano Free custa US$ 0 por mês e inclui 1.000 créditos de automação, para 1 usuário no Stirling Cloud ou até 5 usuários no seu próprio servidor. Se o Free cobre o uso em produção depende dos termos da Stirling PDF User License (veja a resposta sobre a licença abaixo). O Team custa US$ 1 por usuário por mês, exibido com “Yearly billing” (os dados estruturados da página também indicam US$ 10 por usuário por ano), e o Enterprise é sob consulta. Ferramentas executadas manualmente no editor não usam créditos; automações, pipelines, IA, API e MCP usam. O projeto é open-core e a licença MIT tem exceções."
          },
          {
            "q": "É realmente de código aberto?",
            "a": "O LICENSE é MIT, mas informa que oito diretórios (app/proprietary, app/saas, engine/, quatro caminhos em frontend/src/editor e frontend/src/processor) têm licenças separadas. A PromptQuorum leu o texto desses diretórios em 23 de dezembro de 2026: é a Stirling PDF User License, que diz que o uso em produção só é permitido com uma User License válida e permite teste interno, avaliação ou uso mínimo sem assinatura paga. O README chama o projeto de open-core."
          },
          {
            "q": "Como instalo rapidamente?",
            "a": "Execute o comando do Docker do README e abra http://localhost:8080; segundo o guia do Docker, abrir esse endereço inicia o assistente de configuração. Para o aplicativo de desktop, a página de download oferece instaladores para Windows e macOS e um guia de instalação para Linux, e a versão v3.6.2 do GitHub também traz arquivos .msi, .exe, .dmg, .deb, .rpm e .AppImage. O guia de instalação do desktop cita pacotes do winget e do Homebrew."
          },
          {
            "q": "Meus arquivos saem do meu computador?",
            "a": "Depende do modo, segundo a documentação do fabricante. No modo Local Only do aplicativo de desktop, as ferramentas rodam no seu computador e nada é enviado, mas algumas ferramentas exigem o Stirling Cloud ou um servidor. No Stirling Cloud, as ferramentas de servidor são enviadas aos servidores do fabricante. Em um servidor próprio, os arquivos são processados na sua infraestrutura. Com a IA do Stirling Cloud, as ferramentas de IA enviam prompts e trechos de texto, não arquivos inteiros, à Anthropic e à Voyage AI; a documentação descreve modelos locais para um mecanismo de IA em servidor próprio."
          },
          {
            "q": "Quais plataformas são compatíveis?",
            "a": "Aplicativos de desktop para Windows 10 ou 11, macOS 12 ou posterior e Linux (pacotes x86_64 na versão do GitHub), além de Docker, Kubernetes (Helm) e uma instalação manual de servidor .jar. A interface do navegador é servida pelo servidor próprio, e o Stirling Cloud roda no navegador."
          },
          {
            "q": "O Stirling PDF funciona offline?",
            "a": "Segundo a página de download, o aplicativo de desktop executa o editor e a maioria das ferramentas no seu computador, funciona offline e não exige conta para as ferramentas locais. A documentação acrescenta que OCR, Auto Rotate e algumas outras ferramentas geralmente exigem o Stirling Cloud ou um servidor, e que o assistente de IA não está disponível no modo Local Only. A página de preços diz que um servidor próprio pode funcionar sem conexão com a internet."
          },
          {
            "q": "Quanta memória a imagem do Docker precisa?",
            "a": "O guia do Docker sugere 2 GB para a imagem ultra-lite (sem OCR), 4 GB para a imagem latest padrão e 6 GB ou mais para a latest-fat, que traz um mecanismo de IA desligado até ser ativado. O caminho .jar exige o Java 25, segundo o guia JAR. A documentação lida não informa mínimos de CPU, GPU ou disco."
          },
          {
            "q": "Quais idiomas de OCR vêm na imagem do Docker?",
            "a": "Segundo o guia de idiomas de OCR, as imagens padrão do Docker incluem inglês, alemão, francês, português e chinês simplificado, e a imagem ultra-lite não tem OCR nem, segundo o guia do Docker, fontes CJK para conversões do Office. Outros idiomas precisam de um pacote de idioma do Tesseract, baixado nas configurações do aplicativo ou montado como volume em /usr/share/tessdata, por exemplo jpn.traineddata para japonês ou kor.traineddata para coreano, do repositório tesseract-ocr/tessdata."
          },
          {
            "q": "O Stirling PDF tem interface em português?",
            "a": "O README fala em mais de 40 idiomas. O repositório do GitHub contém 43 pastas de idioma, incluindo de-DE, es-ES, fr-FR, ja-JP, ko-KR, pt-BR, zh-CN e ar-AR (lido em 23 de dezembro de 2026). Existe uma pasta de idioma pt-BR; a PromptQuorum não verificou se a interface está completa em português do Brasil."
          },
          {
            "q": "O Stirling PDF é seguro para usar?",
            "a": "A PromptQuorum não testou o aplicativo nem auditou seu código, então esta página não faz nenhuma afirmação de segurança. O fabricante diz que os documentos não são enviados no modo Local Only nem em um servidor próprio, que o código é público no GitHub, e sua política de privacidade diz que ele não vende informações pessoais. XDA e Contabo relatam que a análise estava ativada por padrão no passado; segundo a documentação atual, a análise no navegador precisa do consentimento do usuário e a do servidor pode ser desligada por uma configuração."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "**Pelas datas de versão e de commit, o Stirling PDF parece uma opção bem mantida para trabalho com PDF local, no navegador ou em servidor próprio, com questões em aberto sobre a licença e os recursos de IA na nuvem.** Ele oferece muitos formatos de instalação, uma API e desenvolvimento ativo (versão 3.6.2 em 18 de dezembro de 2026, último commit da branch principal em 21 de dezembro de 2026).",
          "Antes de depender dele, leia o LICENSE, consulte a página de preços para ver as condições atuais, decida qual modo de conexão você usará e verifique como os recursos de IA tratam os dados. A PromptQuorum não testou o aplicativo, então este veredito se baseia nas declarações do fabricante e em fontes públicas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Stirling PDF](https://www.stirling.com)",
          "[Página de download](https://www.stirling.com/download)",
          "[Página de preços](https://www.stirling.com/pricing)",
          "[Política de privacidade](https://www.stirling.com/legal/privacy-policy)",
          "[Termos de Serviço](https://www.stirling.com/terms-conditions)",
          "[Documentação: instalação do desktop](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[Documentação: onde as ferramentas rodam](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[Documentação: instalação com Docker](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[Documentação: instalação com JAR](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[Documentação: idiomas de OCR](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[Documentação: análise e telemetria](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[Documentação: arquivos e privacidade do Stirling Cloud](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[Repositório do GitHub e README](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[Versão v3.6.2 do GitHub](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License (app/proprietary)](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Análise do Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo: BentoPDF vs Stirling PDF](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)",
          "[XDA Developers: substituir o Stirling PDF](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Docling](/pt/power-local-llm/docling-review) — uma biblioteca de código aberto para análise de documentos, da mesma categoria do diretório.",
          "[Análise do OpenDataLoader PDF](/pt/power-local-llm/opendataloader-pdf-review) — um parser de PDF de código aberto, da mesma categoria do diretório.",
          "[Analisadores de PDF locais comparados](/pt/power-local-llm/local-pdf-parsers-compared) — uma tabela gerada de capacidades documentadas de ferramentas de PDF, incluindo o Stirling PDF.",
          "[O diretório completo de software para LLMs locais](/pt/directory) — a entrada do diretório para o Stirling PDF e ferramentas relacionadas."
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-pt.webp"
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "مراجعة Stirling PDF: مجموعة أدوات PDF مفتوحة النواة لسطح المكتب والاستضافة الذاتية",
    "seoTitle": "مراجعة Stirling PDF: المزايا والتثبيت والخصوصية",
    "intro": "Stirling PDF مجموعة أدوات PDF تعمل كتطبيق لسطح المكتب، أو في المتصفح عبر سحابة المطوِّر، أو على خادم مستضاف ذاتياً، أو كواجهة API. تلخّص هذه المراجعة ما تقوله الجهة المطوِّرة والمصادر العامة. لم تختبر PromptQuorum التطبيق.",
    "metaDescription": "مراجعة Stirling PDF، محرر PDF مفتوح النواة لسطح المكتب أو المتصفح أو الاستضافة الذاتية: الخطط وحدود الترخيص وخيارات التثبيت والخصوصية.",
    "audience": "الأفراد الذين يريدون محرر PDF محلياً، وفرق تقنية المعلومات والتطوير التي تحتاج إلى أتمتة PDF مستضافة ذاتياً ومعالجة عبر API.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Stirling PDF",
    "targetKeywords": [
      "مراجعة Stirling PDF",
      "هل Stirling PDF مجاني",
      "محرر PDF مستضاف ذاتياً",
      "محرر PDF مفتوح المصدر",
      "Stirling PDF Docker",
      "بديل Adobe Acrobat"
    ],
    "leadAnswerBlock": "Stirling PDF مجموعة أدوات PDF مفتوحة النواة من شركة Stirling PDF Inc.، تحرّر ملفات PDF وتحوّلها وتطبّق عليها OCR وتحجب بياناتها. تعمل كتطبيق لسطح المكتب أو في المتصفح أو على خادم مستضاف ذاتياً. يسرد GitHub الإصدار 3.6.2 المنشور في 18 ديسمبر 2026.",
    "quickAnswerTop": {
      "question": "ما هو Stirling PDF؟",
      "answer": "Stirling PDF مجموعة أدوات PDF مفتوحة النواة تحرّر ملفات PDF وتحوّلها وتطبّق عليها OCR وتحجب بياناتها وتعالجها دفعة واحدة، كتطبيق لسطح المكتب أو في المتصفح أو على خادم مستضاف ذاتياً أو عبر API.",
      "bullets": [
        "الترخيص: MIT مع استثناءات؛ ثمانية مجلدات تخضع لترخيص Stirling PDF User License المنفصل.",
        "السعر: وفق صفحة الأسعار لدى المطوِّر، خطة Free بسعر 0 دولار شهرياً، وخطة Team بسعر 1 دولار لكل مستخدم شهرياً، معروضاً مع “Yearly billing”، وخطة Enterprise بحسب طلب عرض سعر.",
        "المنصات: Windows وmacOS وLinux والمتصفح (Stirling Cloud) وDocker وKubernetes وخادم .jar يدوي.",
        "لم تختبره PromptQuorum."
      ]
    },
    "toc": [
      {
        "label": "ملخص سريع",
        "anchor": "tldr"
      },
      {
        "label": "نظرة عامة",
        "anchor": "overview"
      },
      {
        "label": "طرق الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "الميزات",
        "anchor": "features"
      },
      {
        "label": "الخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "أسئلة مفتوحة",
        "anchor": "could-not-verify"
      },
      {
        "label": "البدائل",
        "anchor": "alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "ملخص سريع",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDF مجموعة أدوات PDF مفتوحة النواة تحرّر ملفات PDF وتحوّلها وتطبّق عليها OCR وتحجب بياناتها وتعالجها دفعة واحدة، كتطبيق لسطح المكتب أو في المتصفح أو على خادم مستضاف ذاتياً أو عبر API."
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDF مجموعة أدوات PDF تعمل كتطبيق لسطح المكتب أو في المتصفح أو على خادم مستضاف ذاتياً أو كواجهة API."
          }
        ],
        "items": [
          "**Stirling PDF مجموعة أدوات PDF مفتوحة النواة.** يسرد GitHub الإصدار 3.6.2 (18 ديسمبر 2026)، وآخر commit على الفرع الرئيسي بتاريخ 21 ديسمبر 2026.",
          "تعمل كتطبيق لسطح المكتب على Windows وmacOS وLinux، أو في المتصفح عبر Stirling Cloud التابعة للمطوِّر، أو كخادم مستضاف ذاتياً عبر Docker أو Kubernetes أو ملف .jar.",
          "وفق صفحة الأسعار لدى المطوِّر المقروءة في 23 ديسمبر 2026، تكلّف خطة Free ‏0 دولار شهرياً مع 1,000 رصيد أتمتة، وتكلّف خطة Team ‏1 دولار لكل مستخدم شهرياً، معروضاً مع “Yearly billing” (وتذكر البيانات المنظمة في الصفحة أيضاً 10 دولارات لكل مستخدم سنوياً)، مع 2,500 رصيد، وخطة Enterprise بحسب طلب عرض سعر. وتقول الصفحة نفسها إن الأدوات التي تشغّلها يدوياً في المحرر لا تستهلك رصيداً.",
          "لترخيص MIT استثناءات: ثمانية مجلدات تخضع لترخيص Stirling PDF User License المنفصل، الذي يسمح بحسب نصه بالاستخدام في الإنتاج فقط بترخيص User License ساري، ويسمح بالتجربة الداخلية أو التقييم أو الاستخدام المحدود جداً دون اشتراك مدفوع.",
          "وفق وثائق المطوِّر، يشغّل وضع Local Only في تطبيق سطح المكتب الأدوات على جهازك. وترسل Stirling Cloud أدوات الخادم مثل OCR إلى خوادم المطوِّر، وتستخدم ميزات الذكاء الاصطناعي نماذج Anthropic (Claude) وتضمينات Voyage AI، وتتلقى هاتان الجهتان الأوامر النصية ومقتطفات من النص دون الملفات كاملة.",
          "لم تختبر PromptQuorum التطبيق."
        ]
      },
      "overview": {
        "id": "overview",
        "title": "نظرة عامة",
        "content": [
          "**Stirling PDF محرر PDF ومنصة لمعالجة المستندات يمكنك تشغيلها على سطح المكتب أو على خادمك الخاص أو في المتصفح عبر سحابة المطوِّر.** الجهة المطوِّرة هي Stirling PDF Inc.، وتصف نفسها في [سياسة الخصوصية](https://www.stirling.com/legal/privacy-policy) بأنها شركة أمريكية.",
          "تسرد [الصفحة الرئيسية](https://www.stirling.com/) و[صفحة الأسعار](https://www.stirling.com/pricing) لدى المطوِّر، المقروءتان في 23 ديسمبر 2026، أكثر من 100 أداة PDF، منها 48 تحويلاً بين الصيغ. أما [README](https://github.com/Stirling-Tools/Stirling-PDF) فيذكر أكثر من 50، فعدد الأدوات يختلف بين صفحات المطوِّر نفسها. وتذكر الصفحة الرئيسية كذلك أكثر من 46 مليون تنزيل، وهو ادعاء من المطوِّر دون تأكيد مستقل.",
          "إلى جانب المحرر، يصف المطوِّر خطوط معالجة (pipelines) تطبّق الخطوات نفسها على كل مستند وارد، وواجهة REST API، وخادم MCP، وربطاً مع S3 وSFTP وSlack وTeams وwebhooks، ومساعداً بالذكاء الاصطناعي. ويوصف المشروع بأنه مفتوح النواة: يربط README بعروض Server Plan وEnterprise.",
          "التغطية المستقلة متباينة. نشر [Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/) (Craig Donaldson، 18 سبتمبر 2026) مراجعة إيجابية تقول إن محرر النصوص في مرحلة Alpha وإن Acrobat “still has an edge” لمن يحرّرون محتوى PDF باستمرار. ونشر XDA Developers مقالاً بصيغة المتكلم بعنوان “I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it” (Yash Patel، 5 نوفمبر 2025)، يكتب فيه الكاتب أنه انتقل إلى BentoPDF بسبب قلقه من شريط ملفات تعريف الارتباط وملفات التحليلات و“tracking pixel”، وكانت وفق المقال مفعّلة افتراضياً ثم أصبحت اختيارية. وتكتب [Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)، وهي مزوّد استضافة، أن Stirling PDF كان يتضمن سابقاً ميزة تحليلات مفعّلة افتراضياً ثم أصبحت قابلة للضبط. لم تتحقق PromptQuorum من هذه الادعاءات؛ فسياسة الخصوصية ووثائق المطوِّر هما المصدران الأوليان.",
          "هذه المراجعة ليست قائمة على اختبار عملي. فهي تلخّص صفحات المطوِّر ومصادر عامة، وتُنسب أقوال المطوِّر إليه صراحة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول على Stirling PDF",
        "content": [
          "**يمكنك تثبيت Stirling PDF بمثبّت أصلي لسطح المكتب أو بأمر Docker واحد أو Helm أو ملف .jar يدوي، أو فتحه في المتصفح عبر Stirling Cloud.** تسرد [صفحة التنزيل](https://www.stirling.com/download) و[دليل تثبيت سطح المكتب](https://docs.stirlingpdf.com/Desktop/Install/) الخيارات، وتتضمن [نسخة GitHub v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2) ملفات التثبيت.",
          "البدء السريع للخادم في README هو `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf` ثم فتح http://localhost:8080. ووفق [دليل Docker](https://docs.stirlingpdf.com/Server/Install/Docker/) يبدأ معالج الإعداد عند فتح هذا العنوان."
        ],
        "columns": [
          "المنصة",
          "طريقة الحصول عليه"
        ],
        "rows": [
          {
            "المنصة": "Windows",
            "طريقة الحصول عليه": "‏.msi لـ x64 أو مثبّت .exe لـ ARM64 أو winget"
          },
          {
            "المنصة": "macOS",
            "طريقة الحصول عليه": "‏.dmg شامل أو Homebrew cask"
          },
          {
            "المنصة": "Linux",
            "طريقة الحصول عليه": "‏.deb أو .rpm أو .AppImage لـ x86_64، أو حزمة AUR"
          },
          {
            "المنصة": "Docker",
            "طريقة الحصول عليه": "أمر واحد من README، كما هو أعلاه"
          },
          {
            "المنصة": "Kubernetes",
            "طريقة الحصول عليه": "Helm، وفق [دليل Kubernetes](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)"
          },
          {
            "المنصة": "المتصفح (Stirling Cloud)",
            "طريقة الحصول عليه": "التسجيل في موقع المطوِّر دون تثبيت"
          },
          {
            "المنصة": "خادم مباشر / أي نظام فيه Java",
            "طريقة الحصول عليه": "ملف .jar للخادم؛ [دليل JAR](https://docs.stirlingpdf.com/Server/Install/JAR/) يذكر Java 25"
          }
        ],
        "note": "لم تجد PromptQuorum رابطاً إلى App Store أو Google Play في صفحة التنزيل المقروءة في 23 ديسمبر 2026."
      },
      "requirements": {
        "id": "requirements",
        "title": "المتطلبات",
        "content": [
          "**تذكر أدلة التثبيت لدى المطوِّر، المقروءة في 23 ديسمبر 2026، أنظمة التشغيل وتوصيات الذاكرة لـ Docker وإصدار Java لملف .jar.** ولا تذكر حدوداً دنيا للمعالج أو وحدة الرسوميات أو القرص."
        ],
        "columns": [
          "البند",
          "ما تذكره الوثائق"
        ],
        "rows": [
          {
            "البند": "Windows",
            "ما تذكره الوثائق": "Windows 10 أو 11 (تطبيق سطح المكتب)"
          },
          {
            "البند": "macOS",
            "ما تذكره الوثائق": "macOS 12 Monterey أو أحدث، Apple silicon أو Intel"
          },
          {
            "البند": "Linux",
            "ما تذكره الوثائق": "حزم x86_64 في إصدار GitHub"
          },
          {
            "البند": "ذاكرة Docker",
            "ما تذكره الوثائق": "مقترح: 2 GB ultra-lite، و4 GB latest، و6 GB latest-fat"
          },
          {
            "البند": "معماريات Docker",
            "ما تذكره الوثائق": "amd64 وarm64"
          },
          {
            "البند": "Java (خادم .jar)",
            "ما تذكره الوثائق": "Java 25"
          },
          {
            "البند": "وحدة الرسوميات",
            "ما تذكره الوثائق": "غير مذكورة"
          },
          {
            "البند": "القرص",
            "ما تذكره الوثائق": "غير مذكور"
          }
        ],
        "note": "وفق دليل Docker، لا تتضمن صورة ultra-lite ميزة OCR، وتضيف صورة latest-fat محرك ذكاء اصطناعي يبقى متوقفاً حتى تشغّله. وتصف Contabo، وهي مزوّد استضافة يبيع خوادم VPS، الواجهة الخلفية بأنها عملية Java دائمة تستهلك ذاكرة حتى في وضع الخمول. راجع وثائق المطوِّر قبل النشر على عتاد صغير."
      },
      "features": {
        "id": "features",
        "title": "الميزات",
        "content": [
          "**يسرد المطوِّر مجموعة واسعة من الأدوات إضافةً إلى ميزات الأتمتة وواجهة API.** كل ما يلي ادعاءات من المطوِّر في صفحات مقروءة في 23 ديسمبر 2026، ولم تختبرها PromptQuorum."
        ],
        "items": [
          "أكثر من 100 أداة PDF في الصفحتين الرئيسية والأسعار لدى المطوِّر (يذكر README أكثر من 50): تحرير ودمج وتقسيم وتوقيع وحجب بيانات وتحويل وOCR وضغط، منها 48 تحويلاً بين الصيغ.",
          "خطوط معالجة تطبّق الخطوات نفسها على كل مستند وارد، بمصادر ووجهات مثل S3 وSFTP وFTP ومجلدات الشبكة، وسجل تشغيل يمكن تصديره بصيغة CSV، وطابور مراجعة للمستندات الفاشلة أو الموقوفة.",
          "واجهة REST API لجميع الأدوات تقريباً، إضافةً إلى خادم MCP.",
          "مساعد بالذكاء الاصطناعي يجيب عن أسئلة حول الملفات في مساحة عملك ويشغّل الأدوات من طلبات بلغة عادية؛ وتسرد الوثائق أيضاً مدقّقاً حسابياً ووكيلاً لتعليقات PDF وإنشاء ملفات PDF من أمر نصي.",
          "تسجيل دخول موحّد (SSO) وتدقيق، يوصفان في README بأنهما “Enterprise-grade”. وفق صفحة الأسعار، يتوفر تسجيل الدخول الموحّد عبر OAuth2 أو OIDC في كل الخطط، ويُسرد تسجيل الدخول الموحّد عبر SAML 2.0 وسجلات التدقيق وتوفير SCIM والنشر المعزول عن الشبكة (air-gapped) ضمن Enterprise.",
          "واجهة بأكثر من 40 لغة وفق README؛ ويضم مستودع GitHub 43 مجلد لغات.",
          "OCR: وفق دليل Docker تتضمن الصور القياسية Tesseract وOCRmyPDF. وفي تطبيق سطح المكتب، يحتاج OCR عادةً إلى Stirling Cloud أو خادم بحسب الوثائق.",
          "وفق Pocket-lint، كان محرر النصوص في مرحلة Alpha وقت مراجعته (18 سبتمبر 2026)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية",
        "content": [
          "**وفق وثائق المطوِّر، يعتمد مكان معالجة مستنداتك على طريقة تشغيلك للتطبيق.** في وضع Local Only في تطبيق سطح المكتب تعمل كل الأدوات على حاسوبك ولا يُرفع شيء؛ أما الأدوات التي لا يستطيع محركه المدمج تشغيلها فتحمل شارة سحابة وتطلب تسجيل الدخول إلى Stirling Cloud أو الاتصال بخادم. وتذكر الوثائق OCR وAuto Rotate وPDF to CBR ضمن الأدوات التي تحتاج عادةً إلى السحابة أو خادم ([أين تعمل الأدوات](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)).",
          "في Stirling Cloud، تقول الوثائق إن عرض الصفحات وإعادة ترتيبها يجريان في متصفحك، بينما تُرسل أدوات الخادم مثل الضغط وOCR والتحويل والعلامة المائية إلى خوادم Stirling وتُعالَج ثم تُعاد ([الملفات والخصوصية](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)). وعلى خادم مستضاف ذاتياً، تقول صفحة الأسعار إن الملفات تُعالَج على بنيتك التحتية وإن الخادم يمكن أن يعمل دون اتصال بالإنترنت.",
          "ميزات الذكاء الاصطناعي ليست محلية افتراضياً. وفق [سياسة الخصوصية](https://www.stirling.com/legal/privacy-policy) (آخر تحديث 26 نوفمبر 2026)، تستخدم ميزات التصنيف والاستخراج ومساعدة حجب البيانات وStirling Assistant نماذج من Anthropic التي تتلقى الأوامر النصية والاستعلامات، ومن Voyage AI التي تتلقى مقتطفات نصية مستخرجة لإنشاء التضمينات عند تفعيل ميزات الاسترجاع. وتقول السياسة إنه لا تُرسل ملفات العملاء كاملة إلى أي مزوّد ذكاء اصطناعي وإن أياً من المزوّدين لا يستخدم البيانات لتدريب النماذج؛ وتقول أيضاً إن الأوامر النصية والاستعلامات والمقتطفات قد تحتوي بيانات شخصية. ولا يتوفر مساعد الذكاء الاصطناعي في وضع Local Only على سطح المكتب. وعلى الخادم المستضاف ذاتياً يبقى الذكاء الاصطناعي متوقفاً حتى يعدّه مسؤول؛ وتسرد [وثائق مزوّدي النماذج](https://docs.stirlingpdf.com/Server/AI/Model-Providers/) كلاً من Anthropic وOpenAI وOllama ونقاط نهاية مخصصة متوافقة مع OpenAI، وتقول إن توجيه نموذج اللغة ونموذج التضمين معاً إلى نقاط نهاية محلية يُبقي حركة بيانات النماذج داخل شبكتك.",
          "في ما يخص القياس عن بُعد، تقول [صفحة التحليلات](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/) إن الخادم المستضاف ذاتياً قد يرسل بيانات استخدام مجهولة إلى PostHog (خوادم الاتحاد الأوروبي) عند تفعيل التحليلات، ولا يرسل محتوى المستندات أبداً. ويرسل المتصفح أحداثاً إلى PostHog وبكسل Scarf فقط بعد قبول المستخدم شريط الموافقة، ويسأل معالج الإعداد أول مسؤول، ويوقف `system.enableAnalytics: false` كل ذلك. وفق سياسة الخصوصية، ترسل عمليات النشر المدفوعة المستضافة ذاتياً بيانات التحقق من الترخيص وقياس الاستخدام (عدد العمليات وأحجام الملفات وبصمات الملفات) التي لا تتضمن أبداً محتوى الملفات أو أسماءها. وتفيد XDA وContabo بأن التحليلات كانت مفعّلة افتراضياً في الماضي؛ ولم تراجع PromptQuorum الشيفرة.",
          "في ما يخص الحسابات، تقول صفحة التنزيل إن تطبيق سطح المكتب يعمل دون اتصال وإن الأدوات المحلية لا تحتاج إلى حساب، وتعرض شاشة التشغيل الأول “Continue without signing in” لوضع Local Only. وتحتاج Stirling Cloud ومساعد الذكاء الاصطناعي والخطط المدفوعة إلى حساب؛ ووفق سياسة الخصوصية، فإن معرّفات الحساب وبيانات الفوترة مطلوبة لتوفير حساب أو خطة مدفوعة."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**يناسب من يريدون معالجة ملفات PDF على عتادهم الخاص.**",
          "من يريدون تحرير ملفات PDF محلياً بدل رفعها إلى محوّلات على الإنترنت.",
          "فرق تقنية المعلومات والتطوير التي تريد واجهة PDF API مستضافة ذاتياً أو خطوط معالجة دفعية على Docker أو Kubernetes.",
          "المستخدمون الذين يريدون محرر PDF لسطح المكتب مع أدوات حجب البيانات والتوقيع؛ يقدّم المطوِّر خطة Free، والأدوات المشغّلة يدوياً لا تستهلك رصيداً وفق [صفحة الأسعار](https://www.stirling.com/pricing). ويحتاج OCR في تطبيق سطح المكتب عادةً إلى Stirling Cloud أو خادم."
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "أسئلة مفتوحة",
        "items": [
          "**تبقى بعض النقاط المؤثرة في القرار مفتوحة بعد قراءة PromptQuorum لصفحات المطوِّر في 23 ديسمبر 2026.**",
          "الأرصدة والشروط: تقول صفحة الأسعار إن رصيداً واحداً يغطي ملفاً واحداً في Stirling Cloud ووحدة واحدة لكل 25 صفحة أو 5 MB على خادمك الخاص. لم تختبر PromptQuorum كيفية احتساب الأرصدة لكل أداة، ولم تقرأ EULA & Commercial Terms التي تتضمن الأسعار ووحدات القياس وتعريفات الخطط وفق شروط الخدمة لدى المطوِّر.",
          "الترخيص الكامل: يسند ملف LICENSE ثمانية مجلدات (app/proprietary وapp/saas وengine/ وأربعة مسارات تحت frontend/src/editor وfrontend/src/processor) إلى Stirling PDF User License. قرأت PromptQuorum ذلك النص لكنها لم تحدد أي الميزات توجد في تلك المجلدات. من يحتاج إلى ترخيص مفتوح المصدر بالكامل لكل المكونات عليه قراءة LICENSE وسؤال المطوِّر.",
          "متطلبات النظام: لا تذكر الوثائق المقروءة حدوداً دنيا للمعالج أو وحدة الرسوميات أو القرص.",
          "ميزات الذكاء الاصطناعي: تذكر سياسة الخصوصية والوثائق Anthropic وVoyage AI للذكاء الاصطناعي السحابي. لم تختبر PromptQuorum ما يرسله المساعد فعلياً ولا جودة مخرجاته؛ والقول إن ملفات العملاء الكاملة لا تُرسل هو قول المطوِّر.",
          "القياس عن بُعد في الإصدار الحالي: قرأت PromptQuorum وثائق المطوِّر لكنها لم تفحص الشيفرة ولا حركة الشبكة.",
          "رقم “أكثر من 46 مليون تنزيل” في الصفحة الرئيسية ادعاء من المطوِّر دون تأكيد مستقل.",
          "ما ورد في مقال XDA عن شريط ملفات تعريف الارتباط وملفات التحليلات وبكسل التتبع هو رواية الكاتب نفسه ولم يُتحقق منه بشكل مستقل.",
          "المقر: تذكر سياسة الخصوصية عنواناً بريدياً في سان فرانسيسكو وتصف المطوِّر بأنه شركة أمريكية."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "البدائل",
        "content": [
          "**تذكر المصادر ثلاثة بدائل، لكن PromptQuorum لم تقارنها عملياً.** تكتفي الملاحظات أدناه بإعادة ما تقوله المصادر."
        ],
        "columns": [
          "البديل",
          "ما تذكره المصادر"
        ],
        "rows": [
          {
            "البديل": "BentoPDF",
            "ما تذكره المصادر": "مجموعة أدوات PDF مستضافة ذاتياً قورنت مباشرةً بـ Stirling PDF في [مقال لدى Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/). تكتب Contabo، وهي مزوّد استضافة، أن BentoPDF يعالج الملفات داخل المتصفح بينما يعالجها Stirling PDF على خادم."
          },
          {
            "البديل": "Adobe Acrobat",
            "ما تذكره المصادر": "محرر PDF تجاري يكتب مراجع في Pocket-lint أنه استبدله بـ Stirling PDF؛ ويكتب Pocket-lint أيضاً أن Acrobat “still has an edge” لمن يحرّرون محتوى PDF باستمرار."
          },
          {
            "البديل": "PDFsam Basic",
            "ما تذكره المصادر": "أداة لسطح المكتب على Windows وmacOS وLinux. تسرد [صفحة المنتج](https://pdfsam.org/pdfsam-basic/) ست أدوات وتقول إن كل شيء يعمل محلياً وتذكر ترخيص AGPL؛ ولا تذكر الصفحة المقروءة في 23 ديسمبر 2026 OCR."
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Stirling PDF مجاني؟",
            "a": "وفق [صفحة الأسعار](https://www.stirling.com/pricing) لدى المطوِّر المقروءة في 23 ديسمبر 2026، تكلّف خطة Free ‏0 دولار شهرياً وتتضمن 1,000 رصيد أتمتة، لمستخدم واحد على Stirling Cloud أو حتى 5 مستخدمين على خادمك الخاص. ويتوقف ما إذا كانت Free تغطي الاستخدام في الإنتاج على شروط Stirling PDF User License (انظر إجابة الترخيص أدناه). وتكلّف خطة Team ‏1 دولار لكل مستخدم شهرياً، معروضاً مع “Yearly billing” (وتذكر البيانات المنظمة في الصفحة أيضاً 10 دولارات لكل مستخدم سنوياً)، وخطة Enterprise بحسب طلب عرض سعر. الأدوات التي تشغّلها يدوياً في المحرر لا تستهلك رصيداً؛ أما الأتمتة وخطوط المعالجة والذكاء الاصطناعي وAPI وMCP فتستهلك. المشروع مفتوح النواة ولترخيص MIT استثناءات."
          },
          {
            "q": "هل هو مفتوح المصدر فعلاً؟",
            "a": "ملف LICENSE بترخيص MIT، لكنه ينص على أن ثمانية مجلدات (app/proprietary وapp/saas وengine/ وأربعة مسارات تحت frontend/src/editor وfrontend/src/processor) لها تراخيص منفصلة. قرأت PromptQuorum النص في تلك المجلدات في 23 ديسمبر 2026: إنه Stirling PDF User License الذي ينص على أن الاستخدام في الإنتاج مسموح فقط بترخيص User License ساري، ويسمح بالتجربة الداخلية أو التقييم أو الاستخدام المحدود جداً دون اشتراك مدفوع. ويصف README المشروع بأنه مفتوح النواة."
          },
          {
            "q": "كيف أثبّته بسرعة؟",
            "a": "شغّل أمر Docker من README ثم افتح http://localhost:8080؛ ووفق دليل Docker يبدأ معالج الإعداد عند فتح هذا العنوان. أما لتطبيق سطح المكتب، فتوفر صفحة التنزيل مثبّتات لـ Windows وmacOS ودليل تثبيت لـ Linux، كما تتضمن نسخة GitHub v3.6.2 ملفات .msi و.exe و.dmg و.deb و.rpm و.AppImage. ويذكر دليل تثبيت سطح المكتب حزم winget وHomebrew."
          },
          {
            "q": "هل تغادر ملفاتي جهازي؟",
            "a": "يعتمد ذلك على الوضع وفق وثائق المطوِّر. في وضع Local Only في تطبيق سطح المكتب تعمل الأدوات على حاسوبك ولا يُرفع شيء، لكن بعض الأدوات تحتاج إلى Stirling Cloud أو خادم. وفي Stirling Cloud تُرسل أدوات الخادم إلى خوادم المطوِّر. وعلى خادم مستضاف ذاتياً تُعالَج الملفات على بنيتك التحتية. ومع ذكاء Stirling Cloud الاصطناعي، ترسل أدوات الذكاء الاصطناعي أوامر نصية ومقتطفات من النص، لا ملفات كاملة، إلى Anthropic وVoyage AI؛ وتصف الوثائق نماذج محلية لمحرك ذكاء اصطناعي مستضاف ذاتياً."
          },
          {
            "q": "ما المنصات المدعومة؟",
            "a": "تطبيقات سطح المكتب لنظام Windows 10 أو 11 وmacOS 12 أو أحدث وLinux (حزم x86_64 في إصدار GitHub)، إضافةً إلى Docker وKubernetes (Helm) وإعداد خادم .jar يدوي. وتُقدَّم واجهة المتصفح من الخادم المستضاف ذاتياً، وتعمل Stirling Cloud في المتصفح."
          },
          {
            "q": "هل يعمل Stirling PDF دون اتصال بالإنترنت؟",
            "a": "وفق صفحة التنزيل، يشغّل تطبيق سطح المكتب المحرر ومعظم الأدوات على حاسوبك ويعمل دون اتصال ولا يحتاج إلى حساب للأدوات المحلية. وتضيف الوثائق أن OCR وAuto Rotate وبعض الأدوات الأخرى تحتاج عادةً إلى Stirling Cloud أو خادم، وأن مساعد الذكاء الاصطناعي غير متاح في وضع Local Only. وتقول صفحة الأسعار إن الخادم المستضاف ذاتياً يمكن أن يعمل دون اتصال بالإنترنت."
          },
          {
            "q": "كم ذاكرة تحتاج صورة Docker؟",
            "a": "يقترح دليل Docker ‏2 GB لصورة ultra-lite (دون OCR)، و4 GB لصورة latest الافتراضية، و6 GB أو أكثر لـ latest-fat التي تضم محرك ذكاء اصطناعي يبقى متوقفاً حتى تشغّله. ويحتاج مسار .jar إلى Java 25 وفق دليل JAR. ولا تذكر الوثائق المقروءة حدوداً دنيا للمعالج أو وحدة الرسوميات أو القرص."
          },
          {
            "q": "ما لغات OCR التي تأتي مع صورة Docker؟",
            "a": "وفق دليل لغات OCR، تتضمن صور Docker القياسية الإنجليزية والألمانية والفرنسية والبرتغالية والصينية المبسطة، ولا تتضمن صورة ultra-lite ميزة OCR ولا، وفق دليل Docker، خطوط CJK لتحويلات Office. وتحتاج اللغات الأخرى إلى حزمة لغة Tesseract، تُنزَّل من إعدادات التطبيق أو تُركَّب كمجلد (volume) في /usr/share/tessdata، مثل jpn.traineddata لليابانية أو kor.traineddata للكورية من مستودع tesseract-ocr/tessdata."
          },
          {
            "q": "بأي لغات تتوفر الواجهة؟",
            "a": "يذكر README أكثر من 40 لغة. ويضم مستودع GitHub 43 مجلد لغات، منها de-DE وes-ES وfr-FR وja-JP وko-KR وpt-BR وzh-CN وar-AR (مقروء في 23 ديسمبر 2026). يوجد مجلد لغة ar-AR؛ ولم تفحص PromptQuorum ما إذا كانت الواجهة متاحة بالكامل بالعربية."
          },
          {
            "q": "هل استخدام Stirling PDF آمن؟",
            "a": "لم تختبر PromptQuorum التطبيق ولم تدقّق شيفرته، لذلك لا تقدّم هذه الصفحة أي ادعاء بشأن الأمان. يقول المطوِّر إن المستندات لا تُرفع في وضع Local Only ولا على خادم مستضاف ذاتياً، وإن الشيفرة علنية على GitHub، وتقول سياسة الخصوصية لديه إنه لا يبيع المعلومات الشخصية. وتفيد XDA وContabo بأن التحليلات كانت مفعّلة افتراضياً في الماضي؛ ووفق الوثائق الحالية، تحتاج تحليلات المتصفح إلى موافقة المستخدم ويمكن إيقاف تحليلات الخادم بإعداد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "**انطلاقاً من تواريخ الإصدار والـ commit، يبدو Stirling PDF خياراً جيد الصيانة للعمل على ملفات PDF محلياً أو في المتصفح أو على خادم مستضاف ذاتياً، مع أسئلة مفتوحة بشأن الترخيص وميزات الذكاء الاصطناعي السحابية.** يوفّر صيغ تثبيت كثيرة وواجهة API وتطويراً نشطاً (الإصدار 3.6.2 في 18 ديسمبر 2026، وآخر commit على الفرع الرئيسي في 21 ديسمبر 2026).",
          "قبل الاعتماد عليه، اقرأ LICENSE وراجع صفحة الأسعار لمعرفة الشروط الحالية وحدّد وضع الاتصال الذي ستستخدمه وتحقق من كيفية تعامل ميزات الذكاء الاصطناعي مع البيانات. لم تختبر PromptQuorum التطبيق، لذا تستند هذه الخلاصة إلى أقوال المطوِّر ومصادر عامة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Stirling PDF](https://www.stirling.com)",
          "[صفحة التنزيل](https://www.stirling.com/download)",
          "[صفحة الأسعار](https://www.stirling.com/pricing)",
          "[سياسة الخصوصية](https://www.stirling.com/legal/privacy-policy)",
          "[شروط الخدمة](https://www.stirling.com/terms-conditions)",
          "[الوثائق: تثبيت سطح المكتب](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[الوثائق: أين تعمل الأدوات](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[الوثائق: التثبيت عبر Docker](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[الوثائق: التثبيت عبر JAR](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[الوثائق: لغات OCR](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[الوثائق: التحليلات والقياس عن بُعد](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[الوثائق: ملفات Stirling Cloud والخصوصية](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[مستودع GitHub وREADME](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[إصدار GitHub v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License (app/proprietary)](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[مراجعة Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo: BentoPDF مقابل Stirling PDF](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)",
          "[XDA Developers: الاستغناء عن Stirling PDF](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Docling](/ar/power-local-llm/docling-review) — مكتبة مفتوحة المصدر لتحليل المستندات، من فئة الدليل نفسها.",
          "[مراجعة OpenDataLoader PDF](/ar/power-local-llm/opendataloader-pdf-review) — محلل PDF مفتوح المصدر، من فئة الدليل نفسها.",
          "[مقارنة محلّلات PDF المحلية](/ar/power-local-llm/local-pdf-parsers-compared) — جدول مُنشأ آلياً لقدرات أدوات PDF الموثقة، ومنها Stirling PDF.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي الكامل](/ar/directory) — إدراج Stirling PDF والأدوات ذات الصلة في الدليل."
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-ar.webp"
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-11-16",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "RAG & Document Chat",
    "title": "Stirling PDF 리뷰: 데스크톱과 셀프 호스팅용 오픈코어 PDF 툴킷",
    "seoTitle": "Stirling PDF 리뷰: 기능, 설치, 개인정보",
    "intro": "Stirling PDF는 데스크톱 앱, 제작사 클라우드를 통한 브라우저, 셀프 호스팅 서버, API로 쓸 수 있는 PDF 툴킷입니다. 이 리뷰는 제작사와 공개 자료의 설명을 정리한 것입니다. PromptQuorum은 이 앱을 테스트하지 않았습니다.",
    "metaDescription": "오픈코어 PDF 편집기 Stirling PDF 리뷰입니다. 데스크톱, 브라우저, 셀프 호스팅 사용 방식과 요금제, 라이선스 제한, 개인정보에 관한 제작사 설명을 정리했습니다.",
    "audience": "로컬에서 쓸 PDF 편집기를 찾는 개인, 그리고 셀프 호스팅 PDF 자동화와 API 처리가 필요한 IT·개발 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Stirling PDF 리뷰",
    "targetKeywords": [
      "Stirling PDF 리뷰",
      "Stirling PDF 무료",
      "Stirling PDF 사용법",
      "셀프 호스팅 PDF 편집기",
      "오픈소스 PDF 편집기",
      "Stirling PDF Docker"
    ],
    "leadAnswerBlock": "Stirling PDF는 Stirling PDF Inc.가 만든 오픈코어 PDF 툴킷으로, PDF를 편집, 변환, OCR, 가림 처리합니다. 데스크톱 앱, 브라우저, 셀프 호스팅 서버에서 실행됩니다. GitHub의 최신 릴리스는 2026년 12월 18일에 공개된 3.6.2입니다.",
    "quickAnswerTop": {
      "question": "Stirling PDF란 무엇입니까?",
      "answer": "Stirling PDF는 PDF를 편집, 변환, OCR, 가림 처리, 일괄 처리하는 오픈코어 PDF 툴킷으로, 데스크톱 앱, 브라우저, 셀프 호스팅 서버, API로 쓸 수 있습니다.",
      "bullets": [
        "라이선스: 예외가 있는 MIT. 8개 디렉터리는 별도의 Stirling PDF User License를 따릅니다.",
        "가격: 제작사 요금 페이지에 따르면 Free는 월 0달러, Team은 사용자당 월 1달러로 “Yearly billing”과 함께 표시되고, Enterprise는 견적 문의입니다.",
        "플랫폼: Windows, macOS, Linux, 브라우저(Stirling Cloud), Docker, Kubernetes, 수동 .jar 서버.",
        "PromptQuorum은 테스트하지 않았습니다."
      ]
    },
    "toc": [
      {
        "label": "핵심 내용",
        "anchor": "tldr"
      },
      {
        "label": "개요",
        "anchor": "overview"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "기능",
        "anchor": "features"
      },
      {
        "label": "개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "남은 질문",
        "anchor": "could-not-verify"
      },
      {
        "label": "대안",
        "anchor": "alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Stirling PDF는 PDF를 편집, 변환, OCR, 가림 처리, 일괄 처리하는 오픈코어 PDF 툴킷으로, 데스크톱 앱, 브라우저, 셀프 호스팅 서버, API로 쓸 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "Stirling PDF는 데스크톱 앱, 브라우저, 셀프 호스팅 서버, API로 쓸 수 있는 PDF 툴킷입니다."
          }
        ],
        "items": [
          "**Stirling PDF는 오픈코어 PDF 툴킷입니다.** GitHub의 최신 릴리스는 3.6.2(2026년 12월 18일)이며, 메인 브랜치의 마지막 커밋은 2026년 12월 21일입니다.",
          "Windows, macOS, Linux 데스크톱 앱으로, 제작사의 Stirling Cloud를 통한 브라우저에서, 또는 Docker, Kubernetes, .jar를 이용한 셀프 호스팅 서버로 실행됩니다.",
          "2026년 12월 23일에 읽은 제작사 요금 페이지에 따르면 Free는 월 0달러에 자동화 크레딧 1,000개, Team은 사용자당 월 1달러로 “Yearly billing”과 함께 표시되며(같은 페이지의 구조화 데이터에는 사용자당 연 10달러도 있음) 크레딧 2,500개, Enterprise는 견적 문의입니다. 같은 페이지에 따르면 편집기에서 직접 실행하는 도구는 크레딧을 쓰지 않습니다.",
          "MIT 라이선스에는 예외가 있습니다. 8개 디렉터리는 별도의 Stirling PDF User License를 따르며, 이 라이선스 본문에 따르면 운영 환경 사용에는 유효한 User License가 필요하고, 내부 시험, 평가, 최소한의 사용은 유료 구독 없이 허용됩니다.",
          "제작사 문서에 따르면 데스크톱 앱의 Local Only 모드는 도구를 사용자의 기기에서 실행합니다. Stirling Cloud는 OCR 같은 서버 도구를 제작사 서버로 보내며, AI 기능은 Anthropic(Claude) 모델과 Voyage AI 임베딩을 사용합니다. 이들은 프롬프트와 텍스트 발췌를 받지만 파일 전체는 받지 않습니다.",
          "PromptQuorum은 이 앱을 테스트하지 않았습니다."
        ]
      },
      "overview": {
        "id": "overview",
        "title": "개요",
        "content": [
          "**Stirling PDF는 데스크톱, 자체 서버, 또는 제작사 클라우드를 통한 브라우저에서 운영할 수 있는 PDF 편집기이자 문서 처리 플랫폼입니다.** 제작사는 Stirling PDF Inc.이며, [개인정보 처리방침](https://www.stirling.com/legal/privacy-policy)에서 스스로를 미국 기업이라고 밝히고 있습니다.",
          "제작사의 [홈페이지](https://www.stirling.com/)와 [요금 페이지](https://www.stirling.com/pricing)(2026년 12월 23일에 읽음)는 48가지 형식 변환을 포함해 100개 이상의 PDF 도구를 내세웁니다. [README](https://github.com/Stirling-Tools/Stirling-PDF)는 50개 이상이라고 해서, 도구 수가 제작사 페이지마다 다릅니다. 홈페이지는 4,600만 회 이상의 다운로드도 내세우지만, 이는 제작사의 주장이며 독립적으로 확인된 바 없습니다.",
          "제작사는 편집기 외에도 들어오는 모든 문서에 같은 단계를 적용하는 파이프라인, REST API, MCP 서버, S3·SFTP·Slack·Teams·웹훅 연동, AI 어시스턴트를 설명합니다. 프로젝트는 오픈코어로 설명되며, README는 Server Plan과 Enterprise 상품으로 연결됩니다.",
          "독립적인 평가는 엇갈립니다. [Pocket-lint](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)(Craig Donaldson, 2026년 9월 18일)는 긍정적인 리뷰를 게재했으며, 텍스트 편집기가 Alpha 단계이고 PDF 내용을 자주 편집하는 사람에게는 Acrobat이 “still has an edge”라고 썼습니다. XDA Developers는 1인칭 글 “I ditched Stirling PDF for this self-hosted PDF toolkit, and I don't regret it”(Yash Patel, 2025년 11월 5일)을 게재했으며, 글쓴이는 쿠키 배너, 분석 쿠키, “tracking pixel”에 대한 우려로 BentoPDF로 옮겼다고 씁니다. 기사에 따르면 이들은 기본으로 켜져 있다가 나중에 선택 사항이 되었습니다. 호스팅 업체 [Contabo](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)는 Stirling PDF에 예전에는 기본으로 켜진 분석 기능이 있었고 나중에 설정할 수 있게 되었다고 씁니다. PromptQuorum은 이 주장들을 확인하지 않았으며, 1차 출처는 제작사의 개인정보 처리방침과 문서입니다.",
          "이 리뷰는 직접 사용해 본 결과가 아닙니다. 제작사 페이지와 공개 자료를 정리한 것이며, 제작사의 진술은 그렇게 표시했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Stirling PDF를 받는 방법",
        "content": [
          "**Stirling PDF는 네이티브 데스크톱 설치 프로그램, Docker 명령 한 줄, Helm, 수동 .jar로 설치하거나 Stirling Cloud를 통해 브라우저에서 열 수 있습니다.** [다운로드 페이지](https://www.stirling.com/download)와 [데스크톱 설치 가이드](https://docs.stirlingpdf.com/Desktop/Install/)에 선택지가 나와 있으며, [GitHub v3.6.2 릴리스](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)에 설치 파일이 있습니다.",
          "README의 서버용 빠른 시작은 `docker run -p 8080:8080 docker.stirlingpdf.com/stirlingtools/stirling-pdf` 실행 후 http://localhost:8080을 여는 것입니다. [Docker 가이드](https://docs.stirlingpdf.com/Server/Install/Docker/)에 따르면 해당 주소를 열면 설정 마법사가 시작됩니다."
        ],
        "columns": [
          "플랫폼",
          "받는 방법"
        ],
        "rows": [
          {
            "플랫폼": "Windows",
            "받는 방법": "x64 .msi, ARM64 설치 .exe 또는 winget"
          },
          {
            "플랫폼": "macOS",
            "받는 방법": "유니버설 .dmg 또는 Homebrew cask"
          },
          {
            "플랫폼": "Linux",
            "받는 방법": "x86_64 .deb, .rpm, .AppImage 또는 AUR 패키지"
          },
          {
            "플랫폼": "Docker",
            "받는 방법": "위에 나온 README의 명령 한 줄"
          },
          {
            "플랫폼": "Kubernetes",
            "받는 방법": "[Kubernetes 가이드](https://docs.stirlingpdf.com/Server/Install/Kubernetes/)의 Helm"
          },
          {
            "플랫폼": "브라우저(Stirling Cloud)",
            "받는 방법": "제작사 사이트에서 가입, 설치 불필요"
          },
          {
            "플랫폼": "베어메탈 / Java가 있는 모든 OS",
            "받는 방법": "서버 .jar. [JAR 가이드](https://docs.stirlingpdf.com/Server/Install/JAR/)는 Java 25"
          }
        ],
        "note": "PromptQuorum은 2026년 12월 23일에 읽은 다운로드 페이지에서 App Store나 Google Play 링크를 찾지 못했습니다."
      },
      "requirements": {
        "id": "requirements",
        "title": "요구 사항",
        "content": [
          "**2026년 12월 23일에 읽은 제작사 설치 가이드에는 지원 운영체제, Docker 권장 메모리, .jar에 필요한 Java 버전이 나와 있습니다.** CPU, GPU, 디스크 최소 사양은 나와 있지 않습니다."
        ],
        "columns": [
          "항목",
          "문서에 나온 내용"
        ],
        "rows": [
          {
            "항목": "Windows",
            "문서에 나온 내용": "Windows 10 또는 11(데스크톱 앱)"
          },
          {
            "항목": "macOS",
            "문서에 나온 내용": "macOS 12 Monterey 이상, Apple silicon 또는 Intel"
          },
          {
            "항목": "Linux",
            "문서에 나온 내용": "GitHub 릴리스의 x86_64 패키지"
          },
          {
            "항목": "Docker 메모리",
            "문서에 나온 내용": "권장: ultra-lite 2 GB, latest 4 GB, latest-fat 6 GB"
          },
          {
            "항목": "Docker 아키텍처",
            "문서에 나온 내용": "amd64와 arm64"
          },
          {
            "항목": "Java(.jar 서버)",
            "문서에 나온 내용": "Java 25"
          },
          {
            "항목": "GPU",
            "문서에 나온 내용": "명시 없음"
          },
          {
            "항목": "디스크",
            "문서에 나온 내용": "명시 없음"
          }
        ],
        "note": "Docker 가이드에 따르면 ultra-lite 이미지에는 OCR이 없고, latest-fat 이미지에는 켜기 전까지 꺼져 있는 AI 엔진이 추가됩니다. VPS를 파는 호스팅 업체 Contabo는 백엔드를 유휴 상태에서도 메모리를 쓰는 상주 Java 프로세스로 설명합니다. 소형 하드웨어에 배포하기 전에 제작사 문서를 확인하십시오."
      },
      "features": {
        "id": "features",
        "title": "기능",
        "content": [
          "**제작사는 폭넓은 도구 세트와 자동화, API 기능을 내세웁니다.** 아래 항목은 모두 2026년 12월 23일에 읽은 페이지에 있는 제작사의 주장이며, PromptQuorum은 테스트하지 않았습니다."
        ],
        "items": [
          "제작사 홈페이지와 요금 페이지의 100개 이상 PDF 도구(README는 50개 이상): 편집, 병합, 분할, 서명, 가림 처리, 변환, OCR, 압축 등이며 48가지 형식 변환을 포함합니다.",
          "들어오는 모든 문서에 같은 단계를 적용하는 파이프라인. S3, SFTP, FTP, 네트워크 공유 등을 입출력으로 지정할 수 있고, CSV로 내보낼 수 있는 실행 로그와 실패하거나 보류된 문서용 검토 대기열이 있습니다.",
          "거의 모든 도구를 위한 REST API와 MCP 서버.",
          "작업 공간의 파일에 대한 질문에 답하고 일상 언어 요청으로 도구를 실행하는 AI 어시스턴트. 문서에는 계산 감사, PDF 댓글 에이전트, 프롬프트로 PDF 만들기도 나와 있습니다.",
          "SSO와 감사. README는 “Enterprise-grade”라고 설명합니다. 요금 페이지에 따르면 OAuth2 또는 OIDC 싱글 사인온은 모든 플랜에 포함되고, SAML 2.0 싱글 사인온, 감사 로그, SCIM 프로비저닝, 망 분리(air-gapped) 배포는 Enterprise에 나와 있습니다.",
          "README에 따르면 인터페이스는 40개 이상의 언어를 지원하며, GitHub 저장소에는 43개의 로케일 폴더가 있습니다.",
          "OCR: Docker 가이드에 따르면 표준 이미지에는 Tesseract와 OCRmyPDF가 포함됩니다. 데스크톱 앱에서는 문서에 따르면 OCR에 보통 Stirling Cloud나 서버가 필요합니다.",
          "Pocket-lint에 따르면 리뷰 시점(2026년 9월 18일)에 텍스트 편집기는 Alpha 단계였습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보",
        "content": [
          "**제작사 문서에 따르면 문서가 어디서 처리되는지는 앱을 어떻게 실행하느냐에 따라 달라집니다.** 데스크톱 앱의 Local Only 모드에서는 모든 도구가 사용자의 컴퓨터에서 실행되며 아무것도 업로드되지 않습니다. 내장 엔진으로 실행할 수 없는 도구에는 클라우드 배지가 표시되고 Stirling Cloud 로그인이나 서버 연결을 요구합니다. 문서는 OCR, Auto Rotate, PDF to CBR를 보통 클라우드나 서버가 필요한 도구로 꼽습니다([도구가 실행되는 위치](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)).",
          "Stirling Cloud에 대해 문서는 페이지 보기와 재정렬은 브라우저에서 이루어지고, 압축, OCR, 변환, 워터마크 같은 서버 도구는 Stirling 서버로 보내져 처리된 뒤 돌아온다고 설명합니다([파일과 개인정보](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)). 셀프 호스팅 서버에 대해 요금 페이지는 파일이 자체 인프라에서 처리되며 서버는 인터넷 연결 없이도 실행할 수 있다고 합니다.",
          "AI 기능은 기본적으로 로컬이 아닙니다. [개인정보 처리방침](https://www.stirling.com/legal/privacy-policy)(최종 업데이트 2026년 11월 26일)에 따르면 분류, 추출, 가림 처리 보조, Stirling Assistant 기능은 프롬프트와 질의를 받는 Anthropic의 모델과, 검색 기능이 켜져 있을 때 임베딩을 만들기 위해 추출한 텍스트 발췌를 받는 Voyage AI의 모델을 사용합니다. 처리방침은 고객 파일 전체가 어떤 AI 제공업체에도 전송되지 않으며 두 제공업체 모두 데이터를 모델 학습에 쓰지 않는다고 밝히는 한편, 프롬프트, 질의, 발췌에 개인 데이터가 포함될 수 있다고도 밝힙니다. AI 어시스턴트는 데스크톱 Local Only 모드에서 쓸 수 없습니다. 셀프 호스팅 서버에서는 관리자가 설정하기 전까지 AI가 꺼져 있으며, [모델 제공자 문서](https://docs.stirlingpdf.com/Server/AI/Model-Providers/)는 Anthropic, OpenAI, Ollama, OpenAI 호환 사용자 지정 엔드포인트를 꼽고, 언어 모델과 임베딩 모델을 모두 로컬 엔드포인트로 지정하면 모델 트래픽이 자체 네트워크에 머문다고 설명합니다.",
          "텔레메트리에 대해 [분석 페이지](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)는 분석이 켜져 있으면 셀프 호스팅 서버가 익명 사용 데이터를 PostHog(EU 서버)로 보낼 수 있으며 문서 내용은 보내지 않는다고 설명합니다. 브라우저는 사용자가 동의 배너를 수락한 뒤에만 PostHog로 이벤트와 Scarf 픽셀을 보내고, 설정 마법사는 첫 관리자에게 묻고, `system.enableAnalytics: false`로 모두 끌 수 있습니다. 개인정보 처리방침에 따르면 유료 셀프 호스팅 배포는 라이선스 검증과 사용량 측정 데이터(프로세스 수, 파일 크기, 파일 해시)를 전송하며, 여기에는 파일 내용이나 파일 이름이 포함되지 않습니다. XDA와 Contabo는 과거에 분석이 기본으로 켜져 있었다고 보도합니다. PromptQuorum은 코드를 검토하지 않았습니다.",
          "계정에 대해 다운로드 페이지는 데스크톱 앱이 오프라인에서 작동하며 로컬 도구에는 계정이 필요 없다고 설명하고, 첫 실행 화면에는 Local Only 모드용 “Continue without signing in”이 있습니다. Stirling Cloud, AI 어시스턴트, 유료 플랜에는 계정이 필요하며, 개인정보 처리방침에 따르면 계정이나 유료 플랜을 제공하려면 계정 식별자와 결제 정보가 필요합니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**자신의 하드웨어에서 PDF를 처리하고 싶은 사람에게 맞습니다.**",
          "PDF를 온라인 변환기에 업로드하는 대신 로컬에서 편집하려는 사람.",
          "Docker나 Kubernetes에서 셀프 호스팅 PDF API나 일괄 처리 파이프라인을 원하는 IT·개발 팀.",
          "가림 처리와 서명 도구가 있는 데스크톱 PDF 편집기를 찾는 사용자. 제작사는 Free 플랜을 제공하며, [요금 페이지](https://www.stirling.com/pricing)에 따르면 직접 실행하는 도구는 크레딧을 쓰지 않습니다. 데스크톱 앱의 OCR에는 보통 Stirling Cloud나 서버가 필요합니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "could-not-verify",
        "title": "남은 질문",
        "items": [
          "**PromptQuorum이 2026년 12월 23일에 제작사 페이지를 읽은 뒤에도 판단에 중요한 몇 가지가 남아 있습니다.**",
          "크레딧과 약관: 요금 페이지에 따르면 크레딧 1개는 Stirling Cloud에서는 파일 1개, 자체 서버에서는 25페이지 또는 5 MB당 1단위에 해당합니다. PromptQuorum은 도구별 크레딧 계산 방식을 테스트하지 않았고, 제작사 이용약관에 따르면 가격, 측정 단위, 플랜 정의가 담긴 EULA & Commercial Terms를 읽지 않았습니다.",
          "라이선스 전체: LICENSE는 8개 디렉터리(app/proprietary, app/saas, engine/, frontend/src/editor 아래 경로 4개, frontend/src/processor)를 Stirling PDF User License에 배정합니다. PromptQuorum은 그 본문을 읽었지만 어떤 기능이 그 디렉터리에 있는지는 대응시키지 않았습니다. 모든 구성 요소에 순수한 오픈소스 라이선스가 필요한 경우 LICENSE를 읽고 제작사에 문의하십시오.",
          "시스템 요구 사항: 읽은 문서에는 CPU, GPU, 디스크 최소 사양이 나와 있지 않습니다.",
          "AI 기능: 개인정보 처리방침과 문서는 클라우드 AI로 Anthropic과 Voyage AI를 꼽습니다. PromptQuorum은 어시스턴트가 실제로 무엇을 전송하는지, 결과의 품질이 어떤지 테스트하지 않았습니다. 고객 파일 전체가 전송되지 않는다는 진술은 제작사의 것입니다.",
          "현재 버전의 텔레메트리: PromptQuorum은 제작사 문서를 읽었지만 코드나 네트워크 트래픽은 조사하지 않았습니다.",
          "홈페이지의 “4,600만 회 이상 다운로드”는 독립적으로 확인되지 않은 제작사의 주장입니다.",
          "XDA 기사의 쿠키 배너, 분석 쿠키, 추적 픽셀에 관한 내용은 글쓴이 본인의 경험담이며 독립적으로 확인하지 않았습니다.",
          "본사 소재지: 개인정보 처리방침은 샌프란시스코의 우편 주소를 적고 제작사를 미국 기업이라고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "alternatives",
        "title": "대안",
        "content": [
          "**출처는 대안 세 가지를 꼽지만 PromptQuorum은 직접 비교하지 않았습니다.** 아래 내용은 출처가 말하는 바를 옮긴 것에 불과합니다."
        ],
        "columns": [
          "대안",
          "출처에 나온 내용"
        ],
        "rows": [
          {
            "대안": "BentoPDF",
            "출처에 나온 내용": "[Contabo 기사](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)에서 Stirling PDF와 직접 비교된 셀프 호스팅 PDF 툴킷. 호스팅 업체 Contabo는 BentoPDF는 파일을 브라우저 안에서 처리하고 Stirling PDF는 서버에서 처리한다고 씁니다."
          },
          {
            "대안": "Adobe Acrobat",
            "출처에 나온 내용": "Pocket-lint 리뷰어가 Stirling PDF로 대체했다고 쓴 상용 PDF 편집기. Pocket-lint는 PDF 내용을 자주 편집하는 사람에게는 Acrobat이 “still has an edge”라고도 씁니다."
          },
          {
            "대안": "PDFsam Basic",
            "출처에 나온 내용": "Windows, macOS, Linux용 데스크톱 도구. [제품 페이지](https://pdfsam.org/pdfsam-basic/)는 도구 여섯 가지를 꼽고, 모두 로컬에서 실행된다고 하며 AGPL 라이선스를 밝힙니다. 2026년 12월 23일에 읽은 페이지는 OCR을 언급하지 않습니다."
          }
        ],
        "itemHeadings": true
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Stirling PDF는 무료입니까?",
            "a": "2026년 12월 23일에 읽은 제작사 [요금 페이지](https://www.stirling.com/pricing)에 따르면 Free 플랜은 월 0달러이며 자동화 크레딧 1,000개가 포함되고, Stirling Cloud에서는 1명, 자체 서버에서는 최대 5명이 쓸 수 있습니다. Free가 프로덕션 사용을 포함하는지는 Stirling PDF User License 조건에 따라 달라집니다(아래 라이선스 답변 참조). Team은 사용자당 월 1달러로 “Yearly billing”과 함께 표시되며(같은 페이지의 구조화 데이터에는 사용자당 연 10달러도 있음), Enterprise는 견적 문의입니다. 편집기에서 직접 실행하는 도구는 크레딧을 쓰지 않으며, 자동화, 파이프라인, AI, API, MCP는 크레딧을 씁니다. 프로젝트는 오픈코어이고 MIT 라이선스에는 예외가 있습니다."
          },
          {
            "q": "정말 오픈소스입니까?",
            "a": "LICENSE는 MIT이지만 8개 디렉터리(app/proprietary, app/saas, engine/, frontend/src/editor 아래 경로 4개, frontend/src/processor)에는 별도 라이선스가 있다고 밝힙니다. PromptQuorum은 2026년 12월 23일에 그 디렉터리들의 본문을 읽었습니다. 이는 Stirling PDF User License이며, 운영 환경 사용에는 유효한 User License가 필요하고 내부 시험, 평가, 최소한의 사용은 유료 구독 없이 허용된다고 합니다. README는 이 프로젝트를 오픈코어라고 부릅니다."
          },
          {
            "q": "빨리 설치하려면 어떻게 합니까?",
            "a": "README의 Docker 명령을 실행한 뒤 http://localhost:8080을 여십시오. Docker 가이드에 따르면 해당 주소를 열면 설정 마법사가 시작됩니다. 데스크톱 앱은 다운로드 페이지에 Windows와 macOS 설치 프로그램과 Linux 설치 가이드가 있고, GitHub v3.6.2 릴리스에도 .msi, 설치 .exe, .dmg, .deb, .rpm, .AppImage 파일이 있습니다. 데스크톱 설치 가이드에는 winget과 Homebrew 패키지가 나와 있습니다."
          },
          {
            "q": "내 파일이 내 컴퓨터 밖으로 나갑니까?",
            "a": "제작사 문서에 따르면 모드에 따라 다릅니다. 데스크톱 앱의 Local Only 모드에서는 도구가 사용자의 컴퓨터에서 실행되며 아무것도 업로드되지 않지만, 일부 도구는 Stirling Cloud나 서버가 필요합니다. Stirling Cloud에서는 서버 도구가 제작사 서버로 전송됩니다. 셀프 호스팅 서버에서는 파일이 자체 인프라에서 처리됩니다. Stirling Cloud AI에서는 AI 도구가 프롬프트와 텍스트 발췌(파일 전체는 아님)를 Anthropic과 Voyage AI로 보내며, 셀프 호스팅 AI 엔진에는 문서가 로컬 모델을 설명합니다."
          },
          {
            "q": "어떤 플랫폼을 지원합니까?",
            "a": "Windows 10 또는 11, macOS 12 이상, Linux(GitHub 릴리스의 x86_64 패키지) 데스크톱 앱과 Docker, Kubernetes(Helm), 수동 .jar 서버 설정입니다. 브라우저 UI는 셀프 호스팅 서버가 제공하며, Stirling Cloud는 브라우저에서 실행됩니다."
          },
          {
            "q": "Stirling PDF는 오프라인에서 작동합니까?",
            "a": "다운로드 페이지에 따르면 데스크톱 앱은 편집기와 대부분의 도구를 사용자의 컴퓨터에서 실행하고, 오프라인에서 작동하며, 로컬 도구에는 계정이 필요 없습니다. 문서에 따르면 OCR, Auto Rotate 등 일부 도구는 보통 Stirling Cloud나 서버가 필요하고, AI 어시스턴트는 Local Only 모드에서 쓸 수 없습니다. 요금 페이지에 따르면 셀프 호스팅 서버는 인터넷 연결 없이도 실행할 수 있습니다."
          },
          {
            "q": "Docker 이미지에는 메모리가 얼마나 필요합니까?",
            "a": "Docker 가이드는 ultra-lite 이미지(OCR 없음)에 2 GB, 기본 latest 이미지에 4 GB, 켜기 전까지 꺼져 있는 AI 엔진을 포함한 latest-fat에 6 GB 이상을 권장합니다. .jar 방식에는 JAR 가이드에 따라 Java 25가 필요합니다. 읽은 문서에는 CPU, GPU, 디스크 최소 사양이 나와 있지 않습니다."
          },
          {
            "q": "한국어 PDF를 OCR하려면 어떻게 합니까?",
            "a": "OCR 언어 가이드에 따르면 표준 Docker 이미지에는 영어, 독일어, 프랑스어, 포르투갈어, 중국어 간체가 포함되며 한국어는 포함되지 않습니다. 한국어 PDF를 OCR하려면 tesseract-ocr/tessdata 저장소의 kor.traineddata 같은 Tesseract 언어 팩을 앱 설정에서 내려받거나 /usr/share/tessdata에 볼륨으로 마운트해 추가해야 합니다. ultra-lite 이미지에는 OCR이 없고, Docker 가이드에 따르면 Office 변환용 CJK 글꼴도 없습니다."
          },
          {
            "q": "인터페이스에 한국어 로케일이 있습니까?",
            "a": "README는 40개 이상의 언어를 지원한다고 합니다. GitHub 저장소에는 ko-KR을 포함한 43개의 로케일 폴더가 있습니다(2026년 12월 23일에 읽음). ko-KR 로케일 폴더는 있지만, 인터페이스가 한국어로 완전히 제공되는지는 PromptQuorum이 확인하지 않았습니다."
          },
          {
            "q": "Stirling PDF를 안전하게 쓸 수 있습니까?",
            "a": "PromptQuorum은 앱을 테스트하거나 코드를 감사하지 않았으므로 이 페이지는 안전성에 대한 주장을 하지 않습니다. 제작사는 Local Only 모드와 셀프 호스팅 서버에서는 문서가 업로드되지 않으며 코드가 GitHub에 공개되어 있다고 밝히고, 개인정보 처리방침에서는 개인 정보를 판매하지 않는다고 합니다. XDA와 Contabo는 과거에 분석이 기본으로 켜져 있었다고 보도합니다. 현재 문서에 따르면 브라우저 분석에는 사용자 동의가 필요하고 서버 분석은 설정으로 끌 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "**릴리스와 커밋 날짜로 보면 Stirling PDF는 로컬, 브라우저, 셀프 호스팅 PDF 작업에 잘 관리되는 선택지로 보이지만, 라이선스와 클라우드 기반 AI 기능에는 남은 질문이 있습니다.** 설치 형식이 다양하고 API가 있으며 개발이 활발합니다(2026년 12월 18일 릴리스 3.6.2, 2026년 12월 21일 메인 브랜치 마지막 커밋).",
          "의존하기 전에 LICENSE를 읽고, 요금 페이지에서 현재 조건을 확인하고, 어떤 연결 모드를 쓸지 정하고, AI 기능이 데이터를 어떻게 다루는지 확인하십시오. PromptQuorum은 앱을 테스트하지 않았으므로 이 결론은 제작사의 진술과 공개 자료에 근거합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Stirling PDF 웹사이트](https://www.stirling.com)",
          "[다운로드 페이지](https://www.stirling.com/download)",
          "[요금 페이지](https://www.stirling.com/pricing)",
          "[개인정보 처리방침](https://www.stirling.com/legal/privacy-policy)",
          "[이용약관](https://www.stirling.com/terms-conditions)",
          "[문서: 데스크톱 설치](https://docs.stirlingpdf.com/Desktop/Install/)",
          "[문서: 도구가 실행되는 위치](https://docs.stirlingpdf.com/Desktop/Where-Tools-Run/)",
          "[문서: Docker 설치](https://docs.stirlingpdf.com/Server/Install/Docker/)",
          "[문서: JAR 설치](https://docs.stirlingpdf.com/Server/Install/JAR/)",
          "[문서: OCR 언어](https://docs.stirlingpdf.com/Server/Operations/OCR-Languages/)",
          "[문서: 분석과 텔레메트리](https://docs.stirlingpdf.com/Server/Analytics-and-Telemetry/)",
          "[문서: Stirling Cloud 파일과 개인정보](https://docs.stirlingpdf.com/Cloud/Files-and-Privacy/)",
          "[GitHub 저장소와 README](https://github.com/Stirling-Tools/Stirling-PDF)",
          "[GitHub 릴리스 v3.6.2](https://github.com/Stirling-Tools/Stirling-PDF/releases/tag/v3.6.2)",
          "[LICENSE](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/LICENSE)",
          "[Stirling PDF User License(app/proprietary)](https://github.com/Stirling-Tools/Stirling-PDF/blob/HEAD/app/proprietary/LICENSE)",
          "[Pocket-lint 리뷰](https://www.pocket-lint.com/i-replaced-adobe-acrobat-with-free-pdf-editor/)",
          "[Contabo: BentoPDF 대 Stirling PDF](https://contabo.com/blog/bentopdf-vs-stirling-pdf/)",
          "[XDA Developers: Stirling PDF에서 갈아타기](https://www.xda-developers.com/replaced-stirling-pdf-with-this-self-hosted-pdf-toolkit/)",
          "[PDFsam Basic](https://pdfsam.org/pdfsam-basic/)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Docling 리뷰](/ko/power-local-llm/docling-review) — 같은 디렉터리 카테고리의 오픈소스 문서 파싱 라이브러리입니다.",
          "[OpenDataLoader PDF 리뷰](/ko/power-local-llm/opendataloader-pdf-review) — 같은 디렉터리 카테고리의 오픈소스 PDF 파서입니다.",
          "[로컬 PDF 파서 비교](/ko/power-local-llm/local-pdf-parsers-compared) — Stirling PDF를 포함한 PDF 도구의 문서화된 기능을 모은 자동 생성 표입니다.",
          "[로컬 LLM 소프트웨어 전체 디렉터리](/ko/directory) — Stirling PDF와 관련 도구의 디렉터리 항목입니다."
        ]
      }
    },
    "heroImage": "/images/stirling-pdf-review-hero-ko.webp"
  },
}
