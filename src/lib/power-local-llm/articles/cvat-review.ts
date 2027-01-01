// CVAT Review: self-hosted annotation and what the free edition leaves out
// Slug: cvat-review
// Companion to: label-studio-review, labelme-review, fiftyone-review
// Sources (all read 2026-12-25, no hands-on testing): GitHub README, releases, security advisories, v2.87.0 compose file and settings,
// docs.cvat.ai (installation, automatic annotation, AI models, analytics), cvat.ai pricing, privacy policy, terms and about page.
// No founder-review badge. Last upstream update 2026-12-24 (commit; release 2.87.0 on 2026-12-22) => no stale warning.
// USD prices are vendor-billed SaaS prices (CVAT Online); non-EN blocks carry the fallback note.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://www.cvat.ai",
    "nugget": {
      "angle": "Team Data Labeling",
      "fact": "The free MIT-licensed Community edition includes organizations, roles, task assignment and review for images, video, audio and 3D point clouds on your own server.",
      "sourceUrl": "https://github.com/cvat-ai/cvat",
      "readDate": "2027-01-01"
    },
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-en.webp",
    "title": "CVAT Review: Community Edition for Team Data Labeling",
    "seoTitle": "CVAT Review: Community Edition for Team Data Labeling",
    "intro": "CVAT is an open-source annotation platform for images, video, audio and 3D point clouds from [CVAT.ai](https://www.cvat.ai). Its free self-hosted edition is called CVAT Community. This review is based on the official documentation, the GitHub repository, the v2.87.0 configuration files and the maker's pricing and policy pages, read on 25 December 2026.",
    "metaDescription": "CVAT Community is free, MIT-licensed, self-hosted labeling for images, video, audio and 3D with roles and review. Setup and auto-labeling limits.",
    "twitterDescription": "CVAT review: free self-hosted team annotation, with setup steps, requirements and what auto-labeling the Community edition includes.",
    "audience": "Teams and developers who want to annotate computer vision data on their own server and need to know what the free edition leaves out.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cvat review",
    "targetKeywords": [
      "cvat review",
      "cvat self-hosted",
      "cvat community vs online",
      "cvat sam 2",
      "cvat auto annotation local",
      "cvat docker install",
      "cvat pricing"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community is free, MIT-licensed software you host yourself to label images, video, audio and 3D point clouds as a team, with roles, task assignment and review.** **Per its README, built-in SAM 2 and SAM 3 auto-labeling is not part of this edition, so check that the models you can deploy yourself are enough.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can CVAT auto-label images on my own server?",
        "answer": "Yes. You add its serverless component and deploy model functions with the Nuclio tool; a person then checks and corrects the results. CVAT Community is a free team labeling server for images, video, audio and 3D.",
        "bullets": [
          "It runs as a set of Docker containers and you use it in a browser.",
          "It handles images, video, audio and 3D point clouds.",
          "Models that run as hosted third-party services or as AI agents are not offered in the free edition.",
          "A hosted version with a free plan exists if you do not want to run a server."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is CVAT?",
        "anchor": "what-is-cvat"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up CVAT Community",
        "anchor": "setup"
      },
      {
        "label": "Hardware and Software Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Auto-Labeling",
        "anchor": "auto-labeling"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data and Privacy",
        "anchor": "data-flow"
      },
      {
        "label": "Editions and Price",
        "anchor": "editions"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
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
            "text": "CVAT is a web platform you host yourself to label visual and audio data for machine learning."
          },
          {
            "type": "plain-terms",
            "text": "You start it on a computer or server, open it in the browser, and draw boxes, masks or time ranges so that a model can learn from them."
          }
        ],
        "items": [
          "License and price: CVAT Community is MIT-licensed and free; CVAT Online and Enterprise are commercial.",
          "Maintenance: version 2.87.0 was released on 22 December 2026, and the main development branch had commits up to 29 December 2026.",
          "Teams: the free edition includes organizations, roles, task assignment and review.",
          "Maker: CVAT.ai Corporation, Wilmington, Delaware, United States."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested CVAT. This review rests on the official documentation, the repository, the v2.87.0 configuration files and the maker’s pricing and policy pages."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install CVAT",
        "content": [
          "**Check the model list, the version you clone and the security updates first.**"
        ],
        "items": [
          "The newest segmentation models are missing from the free edition (see [Auto-Labeling](#auto-labeling)).",
          "Watch the setup steps: cloning the default branch starts development images, not a release (see [Get It](#get-it)).",
          "Known problems: the project published [security advisories](https://github.com/cvat-ai/cvat/security/advisories) between October and December 2026, some rated high; the two newest are fixed in 2.87.0. Run that version or later.",
          "Be careful: some optional model functions use third-party assets with their own licences (see the FAQ).",
          "Alternatives: [Label Studio](/power-local-llm/label-studio-review) if you also label text; [Labelme](/power-local-llm/labelme-review) if one person annotates images on a desktop."
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "What Is CVAT?",
        "content": [
          "**CVAT (Computer Vision Annotation Tool) is a server application for drawing labels on data and managing the people who draw them.** You create projects, split them into tasks and jobs, assign them and review the results.",
          "The project began at Intel and became the independent company CVAT.ai in 2022, according to its [about page](https://www.cvat.ai/about). The code is on [GitHub](https://github.com/cvat-ai/cvat)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**CVAT Community has no desktop installer: you need Git, Docker Engine and Docker Compose, then you open it at localhost port 8080.**",
          "The official [installation guide](https://docs.cvat.ai/docs/administration/community/basics/installation/) clones the default branch, called develop. Its compose file uses images tagged dev unless you set CVAT_VERSION. Checking out a release tag avoids that, because the compose file at v2.87.0 defaults to v2.87.0:"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "How to get it": "Clone [cvat-ai/cvat](https://github.com/cvat-ai/cvat) and run docker compose"
          },
          {
            "Option": "Kubernetes",
            "How to get it": "Helm guide in the official documentation"
          },
          {
            "Option": "Hosted",
            "How to get it": "CVAT Online at [app.cvat.ai](https://app.cvat.ai)"
          },
          {
            "Option": "Website",
            "How to get it": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "Latest release: 2.87.0. The second command block line creates your admin account. The installation guide covers Linux, Windows 10 with WSL2 and macOS."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up CVAT Community",
        "numberedItems": [
          "Install Git, Docker Engine and Docker Compose, plus Google Chrome, the browser the installation guide supports.",
          "Clone the release tag: `git clone --branch v2.87.0 https://github.com/cvat-ai/cvat`, then `cd cvat`.",
          "If other computers need access, set `export CVAT_HOST=your-ip-or-domain` first.",
          "Start the containers with `docker compose up -d`.",
          "Create your admin account with the `createsuperuser` command shown in Get It.",
          "Open `localhost:8080` and create your first project."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware and Software Requirements",
        "items": [
          "**Software:** Git, Docker Engine and Docker Compose on Linux, Windows 10 with WSL2 or macOS.",
          "**RAM and GPU:** the project states no minimum for the server.",
          "**Disk:** the health check fails when free space gets too low; by default it expects at least 10% free.",
          "**GPU functions:** GPU auto-labeling needs the Nvidia Container Toolkit, and GPU memory limits how many functions run.",
          "**Browser:** Chrome per the installation guide; the README says Firefox may work with caveats and Safari is not supported."
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "Auto-Labeling: What the Free Edition Includes",
        "content": [
          "**In CVAT Community, models are added as Nuclio functions, small containers that run beside CVAT.** The [AI models page](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/) says functions from third-party services (Hugging Face, Roboflow) and CVAT AI agents are only in Online and Enterprise."
        ],
        "items": [
          "**Click-to-mask:** the repository ships functions for the first Segment Anything model (SAM) and for Inside-Outside Guidance.",
          "**Object detection:** face detection, Faster R-CNN, Mask R-CNN, RetinaNet and YOLO v7.",
          "**Tracking:** TransT. The SAM 2 Tracker is listed for Online and Enterprise only.",
          "**Your own model:** the documentation says a Nuclio function can be built from custom source code that fits CVAT's interface."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "The [auto-annotation install guide](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) warns that the Nuclio dashboard has no authentication. Do not open its port to the internet."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Team annotation.** Create a project, split it into tasks and jobs, assign annotators and send work to review.",
          "**Dataset export.** Export finished labels as COCO, YOLO, Pascal VOC, KITTI or another of the 20+ formats.",
          "**Scripting.** Use `cvat-sdk` or `cvat-cli` to create tasks from Python or a terminal."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Cloning the default branch.** It starts development images; check out a release tag.",
          "**Reaching CVAT from another machine without `CVAT_HOST`.** Set it to your IP or domain before starting.",
          "**Using Safari.** It is not supported.",
          "**Exposing the Nuclio dashboard.** It has no authentication."
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "Data Flow, Requirements and Privacy",
        "content": [
          "**The maker says CVAT Community runs entirely inside your own infrastructure and that no data leaves it.**",
          "Event logs and [analytics dashboards](https://docs.cvat.ai/docs/administration/community/advanced/analytics/) are part of your own deployment. A news feed that fetches content from docs.cvat.ai is off in the v2.87.0 settings unless you set CVAT_NEWS_ENABLED.",
          "The [privacy policy](https://www.cvat.ai/privacy), last updated 21 May 2025, covers the website and CVAT Online."
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "Editions and Price",
        "content": [
          "**The free edition covers annotation and team work; the paid plans add newer models, analytics and managed hosting.**"
        ],
        "columns": [
          "Edition",
          "Price",
          "What differs"
        ],
        "rows": [
          {
            "Edition": "Community",
            "Price": "Free, MIT",
            "What differs": "Self-hosted"
          },
          {
            "Edition": "Online Free",
            "Price": "$0",
            "What differs": "Hosted, with usage limits"
          },
          {
            "Edition": "Online Solo",
            "Price": "$33/month or $23 yearly",
            "What differs": "SAM 2 and 3, analytics"
          },
          {
            "Edition": "Online Team",
            "Price": "$33/user or $23 yearly",
            "What differs": "Shared workspace, SSO; 2 seats min."
          },
          {
            "Edition": "Enterprise",
            "Price": "On request",
            "What differs": "On your servers, support, SSO"
          }
        ],
        "note": "Monthly prices from the [pricing page](https://www.cvat.ai/pricing/cvat-online), read 25 December 2026; the lower figure is per month when billed yearly. The README also lists the quality control screen and advanced project analytics as paid features."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Computer vision teams** that need roles and review and want data on their own server.",
          "**Video and 3D annotators** who want tracking and point-cloud tools in one system.",
          "**Developers** who automate labeling through an API.",
          "**Less suited:** anyone who wants a double-click desktop app, or built-in SAM 2 without a paid plan."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Label Studio](/power-local-llm/label-studio-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Apache-2.0 / paid plans",
            "Key difference": "Also labels text; no roles when free"
          },
          {
            "App": "[Labelme](/power-local-llm/labelme-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "GPL-3.0 package; paid app",
            "Key difference": "Desktop image annotation"
          },
          {
            "App": "[FiftyOne](/power-local-llm/fiftyone-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Apache-2.0 / paid tier",
            "Key difference": "Inspects datasets; connects to CVAT"
          }
        ],
        "note": "CVAT, Label Studio and Labelme are annotation tools; FiftyOne mainly helps you examine datasets."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which export formats does CVAT support?",
            "a": "The README names more than 20, including CVAT XML, COCO, YOLO, Pascal VOC, KITTI and MOT."
          },
          {
            "q": "Can I script CVAT from Python?",
            "a": "Yes. The cvat-sdk and cvat-cli packages install with pip, and there is a REST API."
          },
          {
            "q": "Do I need a GPU for auto-labeling?",
            "a": "Not necessarily: the guide shows CPU deployment scripts. For GPU functions you need the Nvidia Container Toolkit, and GPU memory limits how many you can run."
          },
          {
            "q": "Is everything in the repository MIT-licensed?",
            "a": "The core is. The README says functions under /serverless may use third-party assets under other licences, including non-commercial ones."
          },
          {
            "q": "Does it work in Safari?",
            "a": "The README says Safari is not supported and that CVAT is mainly tested with Chrome and Edge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "CVAT Community is an actively maintained, team-capable annotation server under the MIT licence. Choose it if you want roles and review on your own hardware and can live with the models you deploy yourself. If SAM 2 is essential, price CVAT Online or Enterprise first, and start any self-hosted install from a release tag."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[CVAT README](https://github.com/cvat-ai/cvat#readme) and [releases](https://github.com/cvat-ai/cvat/releases): features, editions, install steps and versions, read 25 December 2026.",
          "[Installation guide](https://docs.cvat.ai/docs/administration/community/basics/installation/), [auto-annotation setup](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) and [AI models page](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/).",
          "[v2.87.0 compose file](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml) and [news settings](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py).",
          "[Security advisories](https://github.com/cvat-ai/cvat/security/advisories) and [analytics guide](https://docs.cvat.ai/docs/administration/community/advanced/analytics/).",
          "[Pricing](https://www.cvat.ai/pricing/cvat-online), [privacy policy](https://www.cvat.ai/privacy), [terms](https://www.cvat.ai/terms-of-service) and [about page](https://www.cvat.ai/about)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FiftyOne Review](/power-local-llm/fiftyone-review): inspect and curate the datasets you label.",
          "[Label Studio Review](/power-local-llm/label-studio-review): self-hosted labeling for mixed data.",
          "[Labelme Review](/power-local-llm/labelme-review): desktop image annotation.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "CVAT Review: Community Edition for Team Data Labeling",
      "description": "CVAT Community is free, MIT-licensed, self-hosted labeling for images, video, audio and 3D with roles and review. Setup and auto-labeling limits.",
      "url": "https://www.promptquorum.com/power-local-llm/cvat-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Computer vision teams and developers annotating training data"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "CVAT",
          "url": "https://www.cvat.ai",
          "softwareVersion": "2.87.0",
          "operatingSystem": "macOS, Windows, Linux",
          "applicationCategory": "DeveloperApplication",
          "license": "https://opensource.org/license/mit"
        },
        {
          "@type": "Thing",
          "name": "Data annotation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cvat-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "CVAT Review",
          "item": "https://www.promptquorum.com/power-local-llm/cvat-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-de.webp",
    "title": "CVAT Review: Community-Edition für Team-Annotation",
    "seoTitle": "CVAT Review: Community-Edition für Team-Annotation",
    "intro": "CVAT ist eine quelloffene Annotationsplattform für Bilder, Video, Audio und 3D-Punktwolken von [CVAT.ai](https://www.cvat.ai). Die kostenlose, selbst gehostete Edition heißt CVAT Community. Diese Rezension stützt sich auf die offizielle Dokumentation, das GitHub-Repository, die Konfigurationsdateien der Version 2.87.0 sowie die Preis- und Richtlinienseiten des Herstellers, gelesen am 25. Dezember 2026.",
    "metaDescription": "CVAT Community: kostenlose, MIT-lizenzierte, selbst gehostete Annotation für Bild, Video, Audio und 3D mit Rollen und Review. Einrichtung und Grenzen.",
    "twitterDescription": "CVAT Review: kostenlose selbst gehostete Team-Annotation mit Einrichtung, Anforderungen und Auto-Labeling der Community-Edition.",
    "audience": "Teams und Entwickler, die Computer-Vision-Daten auf dem eigenen Server annotieren und wissen müssen, was die Gratis-Edition weglässt.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cvat test",
    "targetKeywords": [
      "cvat test",
      "cvat selbst hosten",
      "cvat community vs online",
      "cvat sam 2",
      "cvat auto annotation lokal",
      "cvat docker installation",
      "cvat preise"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community ist kostenlose, MIT-lizenzierte Software zum Selbsthosten, mit der Teams Bilder, Videos, Audio und 3D-Punktwolken annotieren, mit Rollen, Aufgabenzuweisung und Review.** **Laut README gehört das eingebaute Auto-Labeling mit SAM 2 und SAM 3 nicht dazu; prüfen Sie, ob die selbst bereitstellbaren Modelle reichen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann CVAT Bilder auf dem eigenen Server automatisch labeln?",
        "answer": "Ja. Sie ergänzen die Serverless-Komponente und stellen Modellfunktionen mit dem Werkzeug Nuclio bereit; ein Mensch prüft und korrigiert die Ergebnisse. CVAT Community ist ein kostenloser Annotationsserver für Teams für Bild, Video, Audio und 3D.",
        "bullets": [
          "CVAT läuft als Gruppe von Docker-Containern und wird im Browser bedient.",
          "Es verarbeitet Bilder, Video, Audio und 3D-Punktwolken.",
          "Gehostete Drittanbieter-Modelle und KI-Agenten bietet die Gratis-Edition nicht.",
          "Wer keinen Server betreiben will, findet eine gehostete Version mit Gratis-Tarif."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist CVAT?",
        "anchor": "what-is-cvat"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "CVAT Community einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware- und Softwareanforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Auto-Labeling",
        "anchor": "auto-labeling"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Daten und Datenschutz",
        "anchor": "data-flow"
      },
      {
        "label": "Editionen und Preis",
        "anchor": "editions"
      },
      {
        "label": "Für wen es sich eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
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
        "label": "Weiterlesen",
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
            "text": "CVAT ist eine Web-Plattform zum Selbsthosten, mit der Sie Bild- und Audiodaten für maschinelles Lernen labeln."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten es auf einem Rechner oder Server, öffnen es im Browser und zeichnen Rahmen, Masken oder Zeitbereiche ein, aus denen ein Modell lernen kann."
          }
        ],
        "items": [
          "Lizenz und Preis: CVAT Community steht unter MIT-Lizenz und ist gratis; CVAT Online und Enterprise sind kommerziell.",
          "Pflege: Version 2.87.0 erschien am 22. Dezember 2026, und der Hauptentwicklungszweig hatte Commits bis zum 29. Dezember 2026.",
          "Teams: Die Gratis-Edition enthält Organisationen, Rollen, Aufgabenzuweisung und Review.",
          "Hersteller: CVAT.ai Corporation, Wilmington, Delaware, USA."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat CVAT nicht selbst praktisch getestet. Diese Rezension stützt sich auf Dokumentation, Repository, Konfigurationsdateien von v2.87.0 sowie Preis- und Richtlinienseiten des Anbieters."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von CVAT",
        "content": [
          "**Prüfen Sie zuerst die Modellliste, die geklonte Version und die Sicherheitsupdates.**"
        ],
        "items": [
          "Die neuesten Segmentierungsmodelle fehlen in der Gratis-Edition (siehe [Auto-Labeling](#auto-labeling)).",
          "Achten Sie bei den Schritten darauf: Wer den Standardzweig klont, startet Entwicklungs-Images statt eines Releases (siehe [Bezugsquelle](#get-it)).",
          "Bekannte Probleme: Zwischen Oktober und Dezember 2026 veröffentlichte das Projekt [Sicherheitshinweise](https://github.com/cvat-ai/cvat/security/advisories), einige mit der Einstufung hoch; die zwei neuesten sind in 2.87.0 behoben. Nutzen Sie mindestens diese Version.",
          "Vorsicht: Manche optionalen Modellfunktionen verwenden Drittinhalte mit eigenen Lizenzen (siehe FAQ).",
          "Alternativen: [Label Studio](/de/power-local-llm/label-studio-review), wenn Sie auch Text labeln; [Labelme](/de/power-local-llm/labelme-review), wenn eine Person Bilder am Desktop annotiert."
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "Was ist CVAT?",
        "content": [
          "**CVAT (Computer Vision Annotation Tool) ist eine Serveranwendung, mit der Sie Daten beschriften und die beteiligten Personen verwalten.** Sie legen Projekte an, teilen sie in Tasks und Jobs, weisen sie zu und prüfen die Ergebnisse.",
          "Laut [Über-uns-Seite](https://www.cvat.ai/about) begann das Projekt bei Intel und wurde 2022 zur eigenständigen Firma CVAT.ai. Der Code liegt auf [GitHub](https://github.com/cvat-ai/cvat)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**CVAT Community hat keinen Desktop-Installer: Sie brauchen Git, Docker Engine und Docker Compose und öffnen es dann unter localhost, Port 8080.**",
          "Die offizielle [Installationsanleitung](https://docs.cvat.ai/docs/administration/community/basics/installation/) klont den Standardzweig namens develop. Dessen Compose-Datei verwendet Images mit dem Tag dev, sofern CVAT_VERSION nicht gesetzt ist. Ein Release-Tag vermeidet das, denn die Compose-Datei bei v2.87.0 verwendet standardmäßig v2.87.0:"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "So erhalten Sie es": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat) klonen und docker compose starten"
          },
          {
            "Option": "Kubernetes",
            "So erhalten Sie es": "Helm-Anleitung in der offiziellen Dokumentation"
          },
          {
            "Option": "Gehostet",
            "So erhalten Sie es": "CVAT Online unter [app.cvat.ai](https://app.cvat.ai)"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "Neuestes Release: 2.87.0. Die letzte Befehlszeile legt Ihr Admin-Konto an. Die Anleitung behandelt Linux, Windows 10 mit WSL2 und macOS."
      },
      "setup": {
        "id": "setup",
        "title": "CVAT Community einrichten",
        "numberedItems": [
          "Git, Docker Engine und Docker Compose installieren, dazu Google Chrome, den laut Anleitung unterstützten Browser.",
          "Das Release-Tag klonen: `git clone --branch v2.87.0 https://github.com/cvat-ai/cvat`, dann `cd cvat`.",
          "Sollen andere Rechner zugreifen, vorher `export CVAT_HOST=ihre-ip-oder-domain` setzen.",
          "Container mit `docker compose up -d` starten.",
          "Das Admin-Konto mit dem `createsuperuser`-Befehl aus dem Abschnitt zum Bezug anlegen.",
          "`localhost:8080` öffnen und das erste Projekt anlegen."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware- und Softwareanforderungen",
        "items": [
          "**Software:** Git, Docker Engine und Docker Compose unter Linux, Windows 10 mit WSL2 oder macOS.",
          "**RAM und GPU:** Das Projekt nennt für den Server kein Minimum.",
          "**Speicherplatz:** Der Health-Check schlägt bei zu wenig freiem Platz fehl; voreingestellt werden mindestens 10 % erwartet.",
          "**GPU-Funktionen:** Auto-Labeling auf der GPU braucht das Nvidia Container Toolkit; der GPU-Speicher begrenzt die Zahl der Funktionen.",
          "**Browser:** Chrome laut Anleitung; laut README läuft Firefox eventuell mit Einschränkungen, Safari wird nicht unterstützt."
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "Auto-Labeling: Was die Gratis-Edition enthält",
        "content": [
          "**In CVAT Community werden Modelle als Nuclio-Funktionen ergänzt, kleine Container neben CVAT.** Laut [Seite zu KI-Modellen](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/) gibt es Funktionen von Drittdiensten (Hugging Face, Roboflow) und CVAT-KI-Agenten nur in Online und Enterprise."
        ],
        "items": [
          "**Maske per Klick:** Das Repository liefert Funktionen für das erste Segment-Anything-Modell (SAM) und für Inside-Outside Guidance.",
          "**Objekterkennung:** Gesichtserkennung, Faster R-CNN, Mask R-CNN, RetinaNet und YOLO v7.",
          "**Tracking:** TransT. Der SAM-2-Tracker ist nur für Online und Enterprise aufgeführt.",
          "**Eigenes Modell:** Laut Dokumentation lässt sich eine Nuclio-Funktion aus eigenem Quellcode bauen, der zur CVAT-Schnittstelle passt."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Die [Anleitung zur Auto-Annotation](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) warnt, dass das Nuclio-Dashboard keine Authentifizierung hat. Geben Sie seinen Port nicht ins Internet frei."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Team-Annotation.** Projekt anlegen, in Aufgaben und Jobs teilen, zuweisen und zur Prüfung geben.",
          "**Datensatzexport.** Fertige Labels als COCO, YOLO, Pascal VOC, KITTI oder in einem der über 20 Formate exportieren.",
          "**Skripting.** Mit `cvat-sdk` oder `cvat-cli` Aufgaben aus Python oder dem Terminal anlegen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Den Standard-Branch klonen.** Er startet Entwicklungs-Images; ein Release-Tag auschecken.",
          "**Zugriff von anderen Rechnern ohne `CVAT_HOST`.** Vor dem Start IP oder Domain setzen.",
          "**Safari verwenden.** Es wird nicht unterstützt.",
          "**Das Nuclio-Dashboard freigeben.** Es hat keine Authentifizierung."
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "Datenfluss, Anforderungen und Datenschutz",
        "content": [
          "**Laut Anbieter läuft CVAT Community vollständig in Ihrer eigenen Infrastruktur, und es verlassen sie keine Daten.**",
          "Ereignisprotokolle und [Analyse-Dashboards](https://docs.cvat.ai/docs/administration/community/advanced/analytics/) gehören zu Ihrer eigenen Installation. Ein Neuigkeiten-Feed, der Inhalte von docs.cvat.ai lädt, ist in den Einstellungen von v2.87.0 aus, solange CVAT_NEWS_ENABLED nicht gesetzt ist.",
          "Die [Datenschutzerklärung](https://www.cvat.ai/privacy), zuletzt am 21. Mai 2025 aktualisiert, gilt für die Website und CVAT Online."
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "Editionen und Preis",
        "content": [
          "**Die Gratis-Edition deckt Annotation und Teamarbeit ab; die Bezahltarife ergänzen neuere Modelle, Analysen und Hosting.**"
        ],
        "columns": [
          "Edition",
          "Preis",
          "Unterschied"
        ],
        "rows": [
          {
            "Edition": "Community",
            "Preis": "Gratis, MIT",
            "Unterschied": "Selbst gehostet"
          },
          {
            "Edition": "Online Free",
            "Preis": "0 $",
            "Unterschied": "Gehostet, mit Nutzungslimits"
          },
          {
            "Edition": "Online Solo",
            "Preis": "33 $/Monat oder 23 $ jährlich",
            "Unterschied": "SAM 2 und 3, Analysen"
          },
          {
            "Edition": "Online Team",
            "Preis": "33 $/Nutzer oder 23 $ jährlich",
            "Unterschied": "Gemeinsamer Bereich, SSO; ab 2"
          },
          {
            "Edition": "Enterprise",
            "Preis": "Auf Anfrage",
            "Unterschied": "Auf eigenen Servern, Support, SSO"
          }
        ],
        "note": "Preise in US-Dollar; die Preise in Deutschland können abweichen. Monatspreise laut [Preisseite](https://www.cvat.ai/pricing/cvat-online), gelesen am 25. Dezember 2026; der niedrigere Wert gilt pro Monat bei jährlicher Zahlung. Das README führt auch die Oberfläche zur Qualitätskontrolle und erweiterte Projektanalysen als kostenpflichtig."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es sich eignet",
        "items": [
          "**Computer-Vision-Teams**, die Rollen und Review brauchen und Daten auf dem eigenen Server halten wollen.",
          "**Video- und 3D-Annotatoren**, die Tracking und Punktwolken-Werkzeuge in einem System möchten.",
          "**Entwickler**, die das Labeling über eine API automatisieren.",
          "**Weniger geeignet:** wer eine Desktop-App per Doppelklick oder eingebautes SAM 2 ohne Bezahltarif will."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Label Studio](/de/power-local-llm/label-studio-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Apache-2.0 / Bezahltarife",
            "Hauptunterschied": "Labelt auch Text; gratis ohne Rollen"
          },
          {
            "App": "[Labelme](/de/power-local-llm/labelme-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "GPL-3.0-Paket; Bezahl-App",
            "Hauptunterschied": "Bildannotation am Desktop"
          },
          {
            "App": "[FiftyOne](/de/power-local-llm/fiftyone-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Apache-2.0 / Bezahlstufe",
            "Hauptunterschied": "Prüft Datensätze; verbindet CVAT"
          }
        ],
        "note": "CVAT, Label Studio und Labelme sind Annotationswerkzeuge; FiftyOne dient vor allem dem Untersuchen von Datensätzen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Welche Exportformate unterstützt CVAT?",
            "a": "Das README nennt mehr als 20, darunter CVAT XML, COCO, YOLO, Pascal VOC, KITTI und MOT."
          },
          {
            "q": "Kann ich CVAT mit Python steuern?",
            "a": "Ja. Die Pakete cvat-sdk und cvat-cli werden mit pip installiert, dazu gibt es eine REST-API."
          },
          {
            "q": "Brauche ich für das Auto-Labeling eine GPU?",
            "a": "Nicht unbedingt: Die Anleitung zeigt Skripte für den CPU-Betrieb. Für GPU-Funktionen brauchen Sie das Nvidia Container Toolkit, und der GPU-Speicher begrenzt die Anzahl."
          },
          {
            "q": "Steht alles im Repository unter MIT-Lizenz?",
            "a": "Der Kern ja. Laut README können Funktionen unter /serverless Drittinhalte unter anderen Lizenzen nutzen, auch nicht-kommerziellen."
          },
          {
            "q": "Läuft CVAT in Safari?",
            "a": "Laut README wird Safari nicht unterstützt; getestet wird CVAT vor allem mit Chrome und Edge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "CVAT Community ist ein aktiv gepflegter, teamfähiger Annotationsserver unter MIT-Lizenz. Er passt, wenn Sie Rollen und Review auf eigener Hardware wollen und mit selbst bereitgestellten Modellen auskommen. Ist SAM 2 unverzichtbar, prüfen Sie zuerst den Preis von CVAT Online oder Enterprise, und starten Sie jede eigene Installation von einem Release-Tag."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[CVAT-README](https://github.com/cvat-ai/cvat#readme) und [Releases](https://github.com/cvat-ai/cvat/releases): Funktionen, Editionen, Installationsschritte und Versionen, gelesen am 25. Dezember 2026.",
          "[Installationsanleitung](https://docs.cvat.ai/docs/administration/community/basics/installation/), [Einrichtung der Auto-Annotation](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) und [Seite zu KI-Modellen](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/).",
          "[Compose-Datei von v2.87.0](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml) und [Feed-Einstellungen](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py).",
          "[Sicherheitshinweise](https://github.com/cvat-ai/cvat/security/advisories) und [Analyse-Anleitung](https://docs.cvat.ai/docs/administration/community/advanced/analytics/).",
          "[Preise](https://www.cvat.ai/pricing/cvat-online), [Datenschutzerklärung](https://www.cvat.ai/privacy), [Nutzungsbedingungen](https://www.cvat.ai/terms-of-service) und [Über uns](https://www.cvat.ai/about)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[FiftyOne-Rezension](/de/power-local-llm/fiftyone-review): die gelabelten Datensätze prüfen und kuratieren.",
          "[Label-Studio-Rezension](/de/power-local-llm/label-studio-review): selbst gehostetes Labeling für gemischte Daten.",
          "[Labelme-Rezension](/de/power-local-llm/labelme-review): Bildannotation am Desktop.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-fr.webp",
    "title": "CVAT : avis, édition Community pour annoter en équipe",
    "seoTitle": "CVAT : avis, édition Community pour annoter en équipe",
    "intro": "CVAT est une plateforme d’annotation open source pour images, vidéo, audio et nuages de points 3D, éditée par [CVAT.ai](https://www.cvat.ai). Son édition gratuite et auto-hébergée s’appelle CVAT Community. Cet avis repose sur la documentation officielle, le dépôt GitHub, les fichiers de configuration de la version 2.87.0 et les pages de tarifs et de politiques de l’éditeur, consultés le 25 décembre 2026.",
    "metaDescription": "CVAT Community : annotation auto-hébergée gratuite sous licence MIT pour images, vidéo, audio et 3D, avec rôles et relecture. Installation et limites.",
    "twitterDescription": "Avis CVAT : annotation d’équipe gratuite et auto-hébergée, avec installation, prérequis et auto-annotation de l’édition Community.",
    "audience": "Équipes et développeurs qui veulent annoter des données de vision par ordinateur sur leur propre serveur et connaître les limites de l’édition gratuite.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis cvat",
    "targetKeywords": [
      "avis cvat",
      "cvat auto-hébergé",
      "cvat community vs online",
      "cvat sam 2",
      "cvat annotation automatique locale",
      "installer cvat docker",
      "prix cvat"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community est un logiciel gratuit sous licence MIT que vous hébergez pour annoter en équipe images, vidéos, audio et nuages de points 3D, avec rôles, attribution des tâches et relecture.** **Selon le README, l’auto-annotation intégrée avec SAM 2 et SAM 3 n’en fait pas partie ; vérifiez que les modèles que vous pouvez déployer suffisent.**",
    "quickAnswerTop": {
      "fr": {
        "question": "CVAT peut-il annoter automatiquement des images sur mon serveur ?",
        "answer": "Oui. Vous ajoutez son composant serverless et déployez des fonctions de modèle avec l’outil Nuclio ; une personne vérifie et corrige les résultats. CVAT Community est un serveur d’annotation d’équipe gratuit pour images, vidéo, audio et 3D.",
        "bullets": [
          "Il fonctionne sous forme de conteneurs Docker et s’utilise dans un navigateur.",
          "Il traite images, vidéo, audio et nuages de points 3D.",
          "L’édition gratuite ne propose ni modèles de services tiers hébergés ni agents d’IA.",
          "Une version hébergée avec offre gratuite existe si vous ne voulez pas gérer de serveur."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que CVAT ?",
        "anchor": "what-is-cvat"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Installer CVAT Community",
        "anchor": "setup"
      },
      {
        "label": "Prérequis matériels et logiciels",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Auto-annotation",
        "anchor": "auto-labeling"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Données et confidentialité",
        "anchor": "data-flow"
      },
      {
        "label": "Éditions et prix",
        "anchor": "editions"
      },
      {
        "label": "Pour qui",
        "anchor": "who-should-use"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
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
        "label": "À lire aussi",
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
            "text": "CVAT est une plateforme web que vous hébergez pour annoter des données visuelles et audio destinées à l’apprentissage automatique."
          },
          {
            "type": "plain-terms",
            "text": "Vous la lancez sur un ordinateur ou un serveur, l’ouvrez dans le navigateur et tracez des boîtes, des masques ou des plages temporelles dont un modèle apprendra."
          }
        ],
        "items": [
          "Licence et prix : CVAT Community est sous licence MIT et gratuite ; CVAT Online et Enterprise sont payants.",
          "Maintenance : la version 2.87.0 est sortie le 22 décembre 2026 et la branche de développement principale a reçu des commits jusqu’au 29 décembre 2026.",
          "Équipes : l’édition gratuite inclut organisations, rôles, attribution des tâches et relecture.",
          "Éditeur : CVAT.ai Corporation, Wilmington, Delaware, États-Unis."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas pris en main CVAT. Cet article s’appuie sur la documentation, le dépôt, les fichiers de configuration v2.87.0 et les pages tarifs et politiques de l’éditeur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer CVAT",
        "content": [
          "**Vérifiez d’abord la liste des modèles, la version clonée et les mises à jour de sécurité.**"
        ],
        "items": [
          "Les modèles de segmentation récents manquent dans l’édition gratuite (voir [Auto-annotation](#auto-labeling)).",
          "Attention aux étapes : cloner la branche par défaut lance des images de développement et non une version publiée (voir [Se le procurer](#get-it)).",
          "Problèmes connus : le projet a publié des [avis de sécurité](https://github.com/cvat-ai/cvat/security/advisories) entre octobre et décembre 2026, certains jugés élevés ; les deux plus récents sont corrigés dans la 2.87.0. Utilisez au moins cette version.",
          "Prudence : certaines fonctions de modèle facultatives utilisent des éléments tiers sous leurs propres licences (voir la FAQ).",
          "Alternatives : [Label Studio](/fr/power-local-llm/label-studio-review) si vous annotez aussi du texte ; [Labelme](/fr/power-local-llm/labelme-review) si une seule personne annote des images sur un ordinateur."
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "Qu’est-ce que CVAT ?",
        "content": [
          "**CVAT (Computer Vision Annotation Tool) est une application serveur pour annoter des données et gérer les personnes qui les annotent.** Vous créez des projets, les découpez en tâches, les attribuez et relisez les résultats.",
          "Selon sa [page À propos](https://www.cvat.ai/about), le projet est né chez Intel puis est devenu en 2022 la société indépendante CVAT.ai. Le code est sur [GitHub](https://github.com/cvat-ai/cvat)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**CVAT Community n’a pas d’installateur de bureau : il faut Git, Docker Engine et Docker Compose, puis l’ouvrir sur localhost, port 8080.**",
          "Le [guide d’installation](https://docs.cvat.ai/docs/administration/community/basics/installation/) officiel clone la branche par défaut, nommée develop. Son fichier compose utilise des images étiquetées dev tant que CVAT_VERSION n’est pas définie. Partir d’un tag de version l’évite, car le fichier compose de v2.87.0 utilise v2.87.0 par défaut :"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "Cloner [cvat-ai/cvat](https://github.com/cvat-ai/cvat) et lancer docker compose"
          },
          {
            "Option": "Kubernetes",
            "Comment l’obtenir": "Guide Helm dans la documentation officielle"
          },
          {
            "Option": "Hébergé",
            "Comment l’obtenir": "CVAT Online sur [app.cvat.ai](https://app.cvat.ai)"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "Dernière version : 2.87.0. La dernière ligne de commande crée votre compte administrateur. Le guide couvre Linux, Windows 10 avec WSL2 et macOS."
      },
      "setup": {
        "id": "setup",
        "title": "Installer CVAT Community",
        "numberedItems": [
          "Installez Git, Docker Engine et Docker Compose, ainsi que Google Chrome, le navigateur pris en charge par le guide.",
          "Clonez le tag de version : `git clone --branch v2.87.0 https://github.com/cvat-ai/cvat`, puis `cd cvat`.",
          "Pour un accès depuis d’autres machines, définissez d’abord `export CVAT_HOST=votre-ip-ou-domaine`.",
          "Démarrez les conteneurs avec `docker compose up -d`.",
          "Créez le compte administrateur avec la commande `createsuperuser` indiquée à la section d’obtention.",
          "Ouvrez `localhost:8080` et créez votre premier projet."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Prérequis matériels et logiciels",
        "items": [
          "**Logiciels :** Git, Docker Engine et Docker Compose sous Linux, Windows 10 avec WSL2 ou macOS.",
          "**RAM et GPU :** le projet n’indique aucun minimum pour le serveur.",
          "**Disque :** le contrôle de santé échoue si l’espace libre manque ; par défaut, au moins 10 % sont attendus.",
          "**Fonctions GPU :** l’auto-annotation sur GPU exige le Nvidia Container Toolkit ; la mémoire GPU limite le nombre de fonctions.",
          "**Navigateur :** Chrome selon le guide ; le README dit que Firefox peut fonctionner avec des réserves et que Safari n’est pas pris en charge."
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "Auto-annotation : ce que contient l’édition gratuite",
        "content": [
          "**Dans CVAT Community, les modèles s’ajoutent sous forme de fonctions Nuclio, de petits conteneurs à côté de CVAT.** La [page des modèles d’IA](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/) indique que les fonctions de services tiers (Hugging Face, Roboflow) et les agents d’IA CVAT sont réservés à Online et Enterprise."
        ],
        "items": [
          "**Masque en un clic :** le dépôt fournit des fonctions pour le premier modèle Segment Anything (SAM) et pour Inside-Outside Guidance.",
          "**Détection d’objets :** détection de visages, Faster R-CNN, Mask R-CNN, RetinaNet et YOLO v7.",
          "**Suivi :** TransT. Le SAM 2 Tracker n’est indiqué que pour Online et Enterprise.",
          "**Votre modèle :** selon la documentation, une fonction Nuclio peut être construite à partir de votre code s’il respecte l’interface de CVAT."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Le [guide d’installation de l’auto-annotation](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) avertit que le tableau de bord Nuclio n’a pas d’authentification. N’exposez pas son port sur internet."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Annotation en équipe.** Créez un projet, découpez-le en tâches et jobs, attribuez-les et envoyez en relecture.",
          "**Export de jeux de données.** Exportez en COCO, YOLO, Pascal VOC, KITTI ou un autre des 20+ formats.",
          "**Scripts.** Avec `cvat-sdk` ou `cvat-cli`, créez des tâches depuis Python ou un terminal."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Cloner la branche par défaut.** Elle lance des images de développement ; choisissez un tag de version.",
          "**Accéder depuis une autre machine sans `CVAT_HOST`.** Définissez l’IP ou le domaine avant de démarrer.",
          "**Utiliser Safari.** Il n’est pas pris en charge.",
          "**Exposer le tableau de bord Nuclio.** Il n’a pas d’authentification."
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "Flux de données, prérequis et confidentialité",
        "content": [
          "**Selon l’éditeur, CVAT Community fonctionne entièrement dans votre propre infrastructure et aucune donnée n’en sort.**",
          "Les journaux d’événements et les [tableaux d’analyse](https://docs.cvat.ai/docs/administration/community/advanced/analytics/) font partie de votre propre déploiement. Un fil d’actualités qui charge du contenu depuis docs.cvat.ai est désactivé dans les réglages de la v2.87.0 tant que CVAT_NEWS_ENABLED n’est pas défini.",
          "La [politique de confidentialité](https://www.cvat.ai/privacy), mise à jour le 21 mai 2025, couvre le site et CVAT Online."
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "Éditions et prix",
        "content": [
          "**L’édition gratuite couvre l’annotation et le travail d’équipe ; les offres payantes ajoutent des modèles récents, des analyses et l’hébergement.**"
        ],
        "columns": [
          "Édition",
          "Prix",
          "Différence"
        ],
        "rows": [
          {
            "Édition": "Community",
            "Prix": "Gratuit, MIT",
            "Différence": "Auto-hébergé"
          },
          {
            "Édition": "Online Free",
            "Prix": "0 $",
            "Différence": "Hébergé, avec limites d’usage"
          },
          {
            "Édition": "Online Solo",
            "Prix": "33 $/mois ou 23 $ à l’année",
            "Différence": "SAM 2 et 3, analyses"
          },
          {
            "Édition": "Online Team",
            "Prix": "33 $/pers. ou 23 $ à l’année",
            "Différence": "Espace partagé, SSO ; min. 2"
          },
          {
            "Édition": "Enterprise",
            "Prix": "Sur demande",
            "Différence": "Chez vous, support, SSO"
          }
        ],
        "note": "Prix en dollars US ; les prix en France peuvent varier. Tarifs mensuels de la [page des prix](https://www.cvat.ai/pricing/cvat-online), lus le 25 décembre 2026 ; le montant inférieur est mensuel en facturation annuelle. Le README classe aussi l’écran de contrôle qualité et les analyses de projet avancées parmi les fonctions payantes."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Pour qui",
        "items": [
          "**Équipes de vision par ordinateur** qui ont besoin de rôles et de relecture et veulent garder les données sur leur serveur.",
          "**Annotateurs vidéo et 3D** qui veulent suivi et nuages de points dans un seul système.",
          "**Développeurs** qui automatisent l’annotation par API.",
          "**Moins adapté :** à qui veut une application de bureau en un double-clic ou SAM 2 intégré sans formule payante."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "Application": "[Label Studio](/fr/power-local-llm/label-studio-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Apache-2.0 / offres payantes",
            "Différence clé": "Annote aussi le texte ; sans rôles"
          },
          {
            "Application": "[Labelme](/fr/power-local-llm/labelme-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Paquet GPL-3.0 ; app payante",
            "Différence clé": "Annotation d’images sur bureau"
          },
          {
            "Application": "[FiftyOne](/fr/power-local-llm/fiftyone-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Apache-2.0 / offre payante",
            "Différence clé": "Explore les jeux ; relié à CVAT"
          }
        ],
        "note": "CVAT, Label Studio et Labelme sont des outils d’annotation ; FiftyOne sert surtout à examiner des jeux de données."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quels formats d’export CVAT prend-il en charge ?",
            "a": "Le README en cite plus de 20, dont CVAT XML, COCO, YOLO, Pascal VOC, KITTI et MOT."
          },
          {
            "q": "Peut-on piloter CVAT en Python ?",
            "a": "Oui. Les paquets cvat-sdk et cvat-cli s’installent avec pip, et une API REST existe."
          },
          {
            "q": "Faut-il un GPU pour l’auto-annotation ?",
            "a": "Pas forcément : le guide montre des scripts de déploiement sur CPU. Les fonctions GPU exigent le Nvidia Container Toolkit, et la mémoire du GPU en limite le nombre."
          },
          {
            "q": "Tout le dépôt est-il sous licence MIT ?",
            "a": "Le cœur, oui. Selon le README, les fonctions de /serverless peuvent utiliser des éléments tiers sous d’autres licences, y compris non commerciales."
          },
          {
            "q": "Fonctionne-t-il dans Safari ?",
            "a": "Le README indique que Safari n’est pas pris en charge et que CVAT est surtout testé avec Chrome et Edge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "CVAT Community est un serveur d’annotation activement maintenu, adapté au travail d’équipe, sous licence MIT. Choisissez-le si vous voulez rôles et relecture sur votre matériel et si les modèles que vous déployez vous suffisent. Si SAM 2 est indispensable, chiffrez d’abord CVAT Online ou Enterprise, et partez toujours d’un tag de version pour une installation auto-hébergée."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README de CVAT](https://github.com/cvat-ai/cvat#readme) et [versions](https://github.com/cvat-ai/cvat/releases) : fonctions, éditions, installation et versions, lus le 25 décembre 2026.",
          "[Guide d’installation](https://docs.cvat.ai/docs/administration/community/basics/installation/), [mise en place de l’auto-annotation](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) et [page des modèles d’IA](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/).",
          "[Fichier compose de la v2.87.0](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml) et [réglages du fil d’actualités](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py).",
          "[Avis de sécurité](https://github.com/cvat-ai/cvat/security/advisories) et [guide d’analyse](https://docs.cvat.ai/docs/administration/community/advanced/analytics/).",
          "[Tarifs](https://www.cvat.ai/pricing/cvat-online), [politique de confidentialité](https://www.cvat.ai/privacy), [conditions](https://www.cvat.ai/terms-of-service) et [page À propos](https://www.cvat.ai/about)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis FiftyOne](/fr/power-local-llm/fiftyone-review) : examiner et trier les jeux de données annotés.",
          "[Avis Label Studio](/fr/power-local-llm/label-studio-review) : annotation auto-hébergée de données mixtes.",
          "[Avis Labelme](/fr/power-local-llm/labelme-review) : annotation d’images sur ordinateur.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-es.webp",
    "title": "CVAT: reseña, edición Community para anotar en equipo",
    "seoTitle": "CVAT: reseña, edición Community para anotar en equipo",
    "intro": "CVAT es una plataforma de anotación de código abierto para imágenes, vídeo, audio y nubes de puntos 3D de [CVAT.ai](https://www.cvat.ai). Su edición gratuita y autoalojada se llama CVAT Community. Este análisis se basa en la documentación oficial, el repositorio de GitHub, los archivos de configuración de la versión 2.87.0 y las páginas de precios y políticas del fabricante, leídos el 25 de diciembre de 2026.",
    "metaDescription": "CVAT Community: anotación autoalojada gratuita con licencia MIT para imagen, vídeo, audio y 3D, con roles y revisión. Instalación y límites.",
    "twitterDescription": "Reseña de CVAT: anotación en equipo gratuita y autoalojada, con instalación, requisitos y autoetiquetado de la edición Community.",
    "audience": "Equipos y desarrolladores que quieren anotar datos de visión artificial en su propio servidor y saber qué omite la edición gratuita.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cvat análisis",
    "targetKeywords": [
      "cvat análisis",
      "cvat autoalojado",
      "cvat community vs online",
      "cvat sam 2",
      "cvat autoetiquetado local",
      "instalar cvat docker",
      "precio cvat"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community es software gratuito con licencia MIT que alojas tú para anotar en equipo imágenes, vídeo, audio y nubes de puntos 3D, con roles, asignación de tareas y revisión.** **Según el README, el autoetiquetado integrado con SAM 2 y SAM 3 no forma parte de esta edición; comprueba que los modelos que puedas desplegar basten.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede CVAT autoetiquetar imágenes en mi propio servidor?",
        "answer": "Sí. Añades su componente serverless y despliegas funciones de modelo con la herramienta Nuclio; después una persona revisa y corrige los resultados. CVAT Community es un servidor de anotación en equipo gratuito para imagen, vídeo, audio y 3D.",
        "bullets": [
          "Funciona como un conjunto de contenedores Docker y se usa en el navegador.",
          "Trabaja con imágenes, vídeo, audio y nubes de puntos 3D.",
          "La edición gratuita no ofrece modelos de servicios externos alojados ni agentes de IA.",
          "Existe una versión alojada con plan gratuito si no quieres mantener un servidor."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es CVAT?",
        "anchor": "what-is-cvat"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar CVAT Community",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware y software",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Autoetiquetado",
        "anchor": "auto-labeling"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datos y privacidad",
        "anchor": "data-flow"
      },
      {
        "label": "Ediciones y precio",
        "anchor": "editions"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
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
            "text": "CVAT es una plataforma web que alojas tú para etiquetar datos visuales y de audio para aprendizaje automático."
          },
          {
            "type": "plain-terms",
            "text": "La arrancas en un ordenador o servidor, la abres en el navegador y dibujas cajas, máscaras o intervalos de tiempo para que un modelo aprenda de ellos."
          }
        ],
        "items": [
          "Licencia y precio: CVAT Community tiene licencia MIT y es gratis; CVAT Online y Enterprise son de pago.",
          "Mantenimiento: la versión 2.87.0 salió el 22 de diciembre de 2026 y la rama principal de desarrollo tuvo commits hasta el 29 de diciembre de 2026.",
          "Equipos: la edición gratuita incluye organizaciones, roles, asignación de tareas y revisión.",
          "Fabricante: CVAT.ai Corporation, Wilmington, Delaware, Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado CVAT de forma práctica. Esta reseña se basa en la documentación, el repositorio, los archivos de configuración de v2.87.0 y las páginas de precios y políticas del creador."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar CVAT",
        "content": [
          "**Comprueba primero la lista de modelos, la versión que clonas y las actualizaciones de seguridad.**"
        ],
        "items": [
          "Los modelos de segmentación más nuevos faltan en la edición gratuita (ver [Autoetiquetado](#auto-labeling)).",
          "Ojo con los pasos: clonar la rama por defecto arranca imágenes de desarrollo y no una versión publicada (ver [Cómo conseguirlo](#get-it)).",
          "Problemas conocidos: el proyecto publicó [avisos de seguridad](https://github.com/cvat-ai/cvat/security/advisories) entre octubre y diciembre de 2026, algunos calificados como altos; los dos más recientes están corregidos en 2.87.0. Usa esa versión o posterior.",
          "Cuidado: algunas funciones de modelo opcionales usan recursos de terceros con sus propias licencias (ver preguntas frecuentes).",
          "Alternativas: [Label Studio](/es/power-local-llm/label-studio-review) si también etiquetas texto; [Labelme](/es/power-local-llm/labelme-review) si una sola persona anota imágenes en un ordenador."
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "¿Qué es CVAT?",
        "content": [
          "**CVAT (Computer Vision Annotation Tool) es una aplicación de servidor para anotar datos y gestionar a quienes los anotan.** Creas proyectos, los divides en tareas y trabajos, los asignas y revisas los resultados.",
          "Según su [página de empresa](https://www.cvat.ai/about), el proyecto empezó en Intel y en 2022 pasó a ser la compañía independiente CVAT.ai. El código está en [GitHub](https://github.com/cvat-ai/cvat)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**CVAT Community no tiene instalador de escritorio: necesitas Git, Docker Engine y Docker Compose y luego lo abres en localhost, puerto 8080.**",
          "La [guía de instalación](https://docs.cvat.ai/docs/administration/community/basics/installation/) oficial clona la rama por defecto, llamada develop. Su archivo compose usa imágenes con la etiqueta dev salvo que definas CVAT_VERSION. Partir de una etiqueta de versión lo evita, porque el compose de v2.87.0 usa v2.87.0 por defecto:"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "Clonar [cvat-ai/cvat](https://github.com/cvat-ai/cvat) y ejecutar docker compose"
          },
          {
            "Opción": "Kubernetes",
            "Cómo obtenerlo": "Guía de Helm en la documentación oficial"
          },
          {
            "Opción": "Alojado",
            "Cómo obtenerlo": "CVAT Online en [app.cvat.ai](https://app.cvat.ai)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "Última versión: 2.87.0. La última línea de comandos crea tu cuenta de administrador. La guía cubre Linux, Windows 10 con WSL2 y macOS."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar CVAT Community",
        "numberedItems": [
          "Instala Git, Docker Engine y Docker Compose, además de Google Chrome, el navegador admitido por la guía.",
          "Clona el tag de la versión: `git clone --branch v2.87.0 https://github.com/cvat-ai/cvat` y luego `cd cvat`.",
          "Si otros equipos deben acceder, define antes `export CVAT_HOST=tu-ip-o-dominio`.",
          "Arranca los contenedores con `docker compose up -d`.",
          "Crea la cuenta de administrador con el comando `createsuperuser` del apartado de descarga.",
          "Abre `localhost:8080` y crea tu primer proyecto."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware y software",
        "items": [
          "**Software:** Git, Docker Engine y Docker Compose en Linux, Windows 10 con WSL2 o macOS.",
          "**RAM y GPU:** el proyecto no indica mínimo para el servidor.",
          "**Disco:** la comprobación de estado falla si queda poco espacio; por defecto exige al menos un 10 % libre.",
          "**Funciones GPU:** el autoetiquetado en GPU requiere Nvidia Container Toolkit; la memoria de la GPU limita cuántas funciones hay.",
          "**Navegador:** Chrome según la guía; el README dice que Firefox puede funcionar con salvedades y Safari no es compatible."
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "Autoetiquetado: qué incluye la edición gratuita",
        "content": [
          "**En CVAT Community los modelos se añaden como funciones de Nuclio, pequeños contenedores junto a CVAT.** La [página de modelos de IA](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/) indica que las funciones de servicios externos (Hugging Face, Roboflow) y los agentes de IA de CVAT solo están en Online y Enterprise."
        ],
        "items": [
          "**Máscara con un clic:** el repositorio incluye funciones para el primer modelo Segment Anything (SAM) y para Inside-Outside Guidance.",
          "**Detección de objetos:** detección de caras, Faster R-CNN, Mask R-CNN, RetinaNet y YOLO v7.",
          "**Seguimiento:** TransT. El SAM 2 Tracker solo figura para Online y Enterprise.",
          "**Tu propio modelo:** según la documentación, una función de Nuclio puede crearse a partir de código propio que encaje en la interfaz de CVAT."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "La [guía de autoanotación](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) advierte de que el panel de Nuclio no tiene autenticación. No expongas su puerto a internet."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Anotación en equipo.** Crea un proyecto, divídelo en tareas y trabajos, asígnalos y envíalos a revisión.",
          "**Exportar datos.** Exporta en COCO, YOLO, Pascal VOC, KITTI u otro de los más de 20 formatos.",
          "**Automatización.** Con `cvat-sdk` o `cvat-cli` crea tareas desde Python o la terminal."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Clonar la rama por defecto.** Arranca imágenes de desarrollo; usa un tag de versión.",
          "**Acceder desde otro equipo sin `CVAT_HOST`.** Define IP o dominio antes de arrancar.",
          "**Usar Safari.** No es compatible.",
          "**Exponer el panel de Nuclio.** No tiene autenticación."
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "Flujo de datos, requisitos y privacidad",
        "content": [
          "**El creador afirma que CVAT Community funciona por completo en tu propia infraestructura y que ningún dato sale de ella.**",
          "Los registros de eventos y los [paneles de analítica](https://docs.cvat.ai/docs/administration/community/advanced/analytics/) forman parte de tu propio despliegue. Un canal de novedades que descarga contenido de docs.cvat.ai está desactivado en los ajustes de v2.87.0 salvo que definas CVAT_NEWS_ENABLED.",
          "La [política de privacidad](https://www.cvat.ai/privacy), actualizada el 21 de mayo de 2025, cubre el sitio web y CVAT Online."
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "Ediciones y precio",
        "content": [
          "**La edición gratuita cubre la anotación y el trabajo en equipo; los planes de pago añaden modelos nuevos, analítica y alojamiento.**"
        ],
        "columns": [
          "Edición",
          "Precio",
          "Diferencia"
        ],
        "rows": [
          {
            "Edición": "Community",
            "Precio": "Gratis, MIT",
            "Diferencia": "Autoalojada"
          },
          {
            "Edición": "Online Free",
            "Precio": "0 $",
            "Diferencia": "Alojada, con límites de uso"
          },
          {
            "Edición": "Online Solo",
            "Precio": "33 $/mes o 23 $ anual",
            "Diferencia": "SAM 2 y 3, analítica"
          },
          {
            "Edición": "Online Team",
            "Precio": "33 $/usuario o 23 $ anual",
            "Diferencia": "Espacio común, SSO; mín. 2"
          },
          {
            "Edición": "Enterprise",
            "Precio": "A consultar",
            "Diferencia": "En tus servidores, soporte, SSO"
          }
        ],
        "note": "Los precios en tu país pueden variar según impuestos locales. Precios mensuales de la [página de precios](https://www.cvat.ai/pricing/cvat-online), leídos el 25 de diciembre de 2026; la cifra menor es por mes con pago anual. El README también incluye entre las funciones de pago la pantalla de control de calidad y la analítica avanzada de proyectos."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos de visión artificial** que necesitan roles y revisión y quieren los datos en su servidor.",
          "**Anotadores de vídeo y 3D** que quieren seguimiento y nubes de puntos en un solo sistema.",
          "**Desarrolladores** que automatizan el etiquetado mediante API.",
          "**Menos adecuado:** para quien quiera una app de escritorio de doble clic o SAM 2 integrado sin plan de pago."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "Aplicación": "[Label Studio](/es/power-local-llm/label-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Apache-2.0 / planes de pago",
            "Diferencia clave": "También texto; gratis sin roles"
          },
          {
            "Aplicación": "[Labelme](/es/power-local-llm/labelme-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Paquete GPL-3.0; app de pago",
            "Diferencia clave": "Anotación de imágenes de escritorio"
          },
          {
            "Aplicación": "[FiftyOne](/es/power-local-llm/fiftyone-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Apache-2.0 / plan de pago",
            "Diferencia clave": "Examina datos; conecta con CVAT"
          }
        ],
        "note": "CVAT, Label Studio y Labelme son herramientas de anotación; FiftyOne sirve sobre todo para examinar conjuntos de datos."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Qué formatos de exportación admite CVAT?",
            "a": "El README nombra más de 20, entre ellos CVAT XML, COCO, YOLO, Pascal VOC, KITTI y MOT."
          },
          {
            "q": "¿Puedo controlar CVAT con Python?",
            "a": "Sí. Los paquetes cvat-sdk y cvat-cli se instalan con pip y hay una API REST."
          },
          {
            "q": "¿Necesito una GPU para autoetiquetar?",
            "a": "No necesariamente: la guía muestra scripts de despliegue en CPU. Las funciones con GPU requieren Nvidia Container Toolkit y la memoria de la GPU limita cuántas puedes ejecutar."
          },
          {
            "q": "¿Todo el repositorio tiene licencia MIT?",
            "a": "El núcleo sí. Según el README, las funciones de /serverless pueden usar recursos de terceros con otras licencias, incluidas no comerciales."
          },
          {
            "q": "¿Funciona en Safari?",
            "a": "El README dice que Safari no está soportado y que CVAT se prueba sobre todo con Chrome y Edge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "CVAT Community es un servidor de anotación mantenido activamente, apto para equipos y con licencia MIT. Elígelo si quieres roles y revisión en tu propio hardware y te bastan los modelos que despliegas tú. Si SAM 2 es imprescindible, mira antes el precio de CVAT Online o Enterprise, y empieza cualquier instalación propia desde una etiqueta de versión."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de CVAT](https://github.com/cvat-ai/cvat#readme) y [versiones](https://github.com/cvat-ai/cvat/releases): funciones, ediciones, instalación y versiones, leídos el 25 de diciembre de 2026.",
          "[Guía de instalación](https://docs.cvat.ai/docs/administration/community/basics/installation/), [configuración de la autoanotación](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) y [página de modelos de IA](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/).",
          "[Archivo compose de v2.87.0](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml) y [ajustes del canal de novedades](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py).",
          "[Avisos de seguridad](https://github.com/cvat-ai/cvat/security/advisories) y [guía de analítica](https://docs.cvat.ai/docs/administration/community/advanced/analytics/).",
          "[Precios](https://www.cvat.ai/pricing/cvat-online), [política de privacidad](https://www.cvat.ai/privacy), [términos](https://www.cvat.ai/terms-of-service) y [página de empresa](https://www.cvat.ai/about)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de FiftyOne](/es/power-local-llm/fiftyone-review): examina y depura los datos que etiquetas.",
          "[Análisis de Label Studio](/es/power-local-llm/label-studio-review): etiquetado autoalojado de datos mixtos.",
          "[Análisis de Labelme](/es/power-local-llm/labelme-review): anotación de imágenes en el escritorio.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-pt.webp",
    "title": "CVAT: análise, edição Community para anotar em equipe",
    "seoTitle": "CVAT: análise, edição Community para anotar em equipe",
    "intro": "O CVAT é uma plataforma de anotação de código aberto para imagens, vídeo, áudio e nuvens de pontos 3D, da [CVAT.ai](https://www.cvat.ai). A edição gratuita e auto-hospedada se chama CVAT Community. Esta análise se baseia na documentação oficial, no repositório do GitHub, nos arquivos de configuração da versão 2.87.0 e nas páginas de preços e políticas do fabricante, lidos em 25 de dezembro de 2026.",
    "metaDescription": "CVAT Community: anotação auto-hospedada grátis, licença MIT, para imagem, vídeo, áudio e 3D, com papéis e revisão. Instalação e limites.",
    "twitterDescription": "Análise do CVAT: anotação em equipe grátis e auto-hospedada, com instalação, requisitos e autoanotação da edição Community.",
    "audience": "Equipes e desenvolvedores que querem anotar dados de visão computacional no próprio servidor e saber o que a edição gratuita deixa de fora.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cvat análise",
    "targetKeywords": [
      "cvat análise",
      "cvat auto-hospedado",
      "cvat community vs online",
      "cvat sam 2",
      "cvat rotulagem automática local",
      "instalar cvat docker",
      "preço cvat"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O CVAT Community é um software grátis, licença MIT, que você hospeda para anotar em equipe imagens, vídeos, áudio e nuvens de pontos 3D, com papéis, atribuição de tarefas e revisão.** **Segundo o README, a autoanotação embutida com SAM 2 e SAM 3 não faz parte desta edição; verifique se os modelos que você pode implantar bastam.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O CVAT rotula imagens automaticamente no meu servidor?",
        "answer": "Sim. Você adiciona o componente serverless e implanta funções de modelo com a ferramenta Nuclio; depois uma pessoa confere e corrige os resultados. O CVAT Community é um servidor de anotação em equipe grátis para imagem, vídeo, áudio e 3D.",
        "bullets": [
          "Roda como um conjunto de contêineres Docker e é usado no navegador.",
          "Trabalha com imagens, vídeo, áudio e nuvens de pontos 3D.",
          "A edição gratuita não oferece modelos de serviços externos hospedados nem agentes de IA.",
          "Há uma versão hospedada com plano gratuito para quem não quer manter um servidor."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o CVAT?",
        "anchor": "what-is-cvat"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o CVAT Community",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware e software",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Rotulagem automática",
        "anchor": "auto-labeling"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Dados e privacidade",
        "anchor": "data-flow"
      },
      {
        "label": "Edições e preço",
        "anchor": "editions"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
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
            "text": "O CVAT é uma plataforma web que você hospeda para rotular dados visuais e de áudio para aprendizado de máquina."
          },
          {
            "type": "plain-terms",
            "text": "Você o inicia em um computador ou servidor, abre no navegador e desenha caixas, máscaras ou intervalos de tempo para um modelo aprender com eles."
          }
        ],
        "items": [
          "Licença e preço: o CVAT Community tem licença MIT e é gratuito; CVAT Online e Enterprise são pagos.",
          "Manutenção: a versão 2.87.0 saiu em 22 de dezembro de 2026 e o ramo principal de desenvolvimento teve commits até 29 de dezembro de 2026.",
          "Equipes: a edição gratuita inclui organizações, funções, atribuição de tarefas e revisão.",
          "Fabricante: CVAT.ai Corporation, Wilmington, Delaware, Estados Unidos."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não fez testes práticos do CVAT. Esta análise se baseia na documentação, no repositório, nos arquivos de configuração da v2.87.0 e nas páginas de preços e políticas do desenvolvedor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o CVAT",
        "content": [
          "**Confira primeiro a lista de modelos, a versão que você clona e as atualizações de segurança.**"
        ],
        "items": [
          "Os modelos de segmentação mais novos faltam na edição gratuita (ver [Rotulagem automática](#auto-labeling)).",
          "Atenção aos passos: clonar a branch padrão inicia imagens de desenvolvimento, não uma versão publicada (ver [Como obter](#get-it)).",
          "Problemas conhecidos: o projeto publicou [avisos de segurança](https://github.com/cvat-ai/cvat/security/advisories) entre outubro e dezembro de 2026, alguns classificados como altos; os dois mais recentes foram corrigidos na 2.87.0. Use essa versão ou superior.",
          "Atenção: algumas funções de modelo opcionais usam recursos de terceiros com licenças próprias (ver perguntas frequentes).",
          "Alternativas: [Label Studio](/pt/power-local-llm/label-studio-review) se você também rotula texto; [Labelme](/pt/power-local-llm/labelme-review) se uma só pessoa anota imagens no computador."
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "O que é o CVAT?",
        "content": [
          "**CVAT (Computer Vision Annotation Tool) é um aplicativo de servidor para anotar dados e gerenciar quem os anota.** Você cria projetos, divide em tarefas e jobs, distribui e revisa os resultados.",
          "Segundo a [página sobre a empresa](https://www.cvat.ai/about), o projeto começou na Intel e em 2022 virou a empresa independente CVAT.ai. O código está no [GitHub](https://github.com/cvat-ai/cvat)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O CVAT Community não tem instalador de desktop: você precisa de Git, Docker Engine e Docker Compose e depois o abre em localhost, porta 8080.**",
          "O [guia de instalação](https://docs.cvat.ai/docs/administration/community/basics/installation/) oficial clona a branch padrão, chamada develop. O arquivo compose dela usa imagens com a tag dev, a menos que CVAT_VERSION seja definida. Partir de uma tag de versão evita isso, pois o compose da v2.87.0 usa v2.87.0 por padrão:"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker Compose",
            "Como obter": "Clonar [cvat-ai/cvat](https://github.com/cvat-ai/cvat) e rodar docker compose"
          },
          {
            "Opção": "Kubernetes",
            "Como obter": "Guia de Helm na documentação oficial"
          },
          {
            "Opção": "Hospedado",
            "Como obter": "CVAT Online em [app.cvat.ai](https://app.cvat.ai)"
          },
          {
            "Opção": "Site",
            "Como obter": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "Versão mais recente: 2.87.0. A última linha de comando cria sua conta de administrador. O guia cobre Linux, Windows 10 com WSL2 e macOS."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o CVAT Community",
        "numberedItems": [
          "Instale Git, Docker Engine e Docker Compose, além do Google Chrome, o navegador suportado pelo guia.",
          "Clone a tag de versão: `git clone --branch v2.87.0 https://github.com/cvat-ai/cvat` e depois `cd cvat`.",
          "Para acesso de outros computadores, defina antes `export CVAT_HOST=seu-ip-ou-dominio`.",
          "Inicie os contêineres com `docker compose up -d`.",
          "Crie a conta de administrador com o comando `createsuperuser` da seção de download.",
          "Abra `localhost:8080` e crie o primeiro projeto."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware e software",
        "items": [
          "**Software:** Git, Docker Engine e Docker Compose no Linux, Windows 10 com WSL2 ou macOS.",
          "**RAM e GPU:** o projeto não informa mínimo para o servidor.",
          "**Disco:** a verificação de saúde falha com pouco espaço; por padrão espera ao menos 10% livre.",
          "**Funções com GPU:** a autoanotação em GPU exige o Nvidia Container Toolkit; a memória da GPU limita a quantidade de funções.",
          "**Navegador:** Chrome segundo o guia; o README diz que o Firefox pode funcionar com ressalvas e o Safari não é suportado."
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "Rotulagem automática: o que a edição gratuita inclui",
        "content": [
          "**No CVAT Community os modelos são adicionados como funções Nuclio, pequenos contêineres ao lado do CVAT.** A [página de modelos de IA](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/) informa que funções de serviços externos (Hugging Face, Roboflow) e agentes de IA do CVAT só existem no Online e no Enterprise."
        ],
        "items": [
          "**Máscara com um clique:** o repositório traz funções para o primeiro modelo Segment Anything (SAM) e para Inside-Outside Guidance.",
          "**Detecção de objetos:** detecção de rostos, Faster R-CNN, Mask R-CNN, RetinaNet e YOLO v7.",
          "**Rastreamento:** TransT. O SAM 2 Tracker aparece apenas para Online e Enterprise.",
          "**Seu próprio modelo:** segundo a documentação, uma função Nuclio pode ser criada a partir de código próprio compatível com a interface do CVAT."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "O [guia de anotação automática](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) avisa que o painel do Nuclio não tem autenticação. Não exponha a porta dele à internet."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Anotação em equipe.** Crie um projeto, divida em tarefas e jobs, atribua e envie para revisão.",
          "**Exportar dados.** Exporte em COCO, YOLO, Pascal VOC, KITTI ou outro dos mais de 20 formatos.",
          "**Scripts.** Com `cvat-sdk` ou `cvat-cli`, crie tarefas em Python ou no terminal."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Clonar a branch padrão.** Ela sobe imagens de desenvolvimento; use uma tag de versão.",
          "**Acessar de outra máquina sem `CVAT_HOST`.** Defina IP ou domínio antes de iniciar.",
          "**Usar Safari.** Não é suportado.",
          "**Expor o painel do Nuclio.** Ele não tem autenticação."
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "Fluxo de dados, requisitos e privacidade",
        "content": [
          "**Segundo o desenvolvedor, o CVAT Community roda inteiramente na sua própria infraestrutura e nenhum dado sai dela.**",
          "Os registros de eventos e os [painéis de análise](https://docs.cvat.ai/docs/administration/community/advanced/analytics/) fazem parte da sua própria implantação. Um feed de novidades que busca conteúdo em docs.cvat.ai fica desligado nas configurações da v2.87.0 a menos que CVAT_NEWS_ENABLED seja definida.",
          "A [política de privacidade](https://www.cvat.ai/privacy), atualizada em 21 de maio de 2025, cobre o site e o CVAT Online."
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "Edições e preço",
        "content": [
          "**A edição gratuita cobre anotação e trabalho em equipe; os planos pagos acrescentam modelos novos, análises e hospedagem.**"
        ],
        "columns": [
          "Edição",
          "Preço",
          "Diferença"
        ],
        "rows": [
          {
            "Edição": "Community",
            "Preço": "Grátis, MIT",
            "Diferença": "Auto-hospedada"
          },
          {
            "Edição": "Online Free",
            "Preço": "US$ 0",
            "Diferença": "Hospedada, com limites de uso"
          },
          {
            "Edição": "Online Solo",
            "Preço": "US$ 33/mês ou 23 anual",
            "Diferença": "SAM 2 e 3, análises"
          },
          {
            "Edição": "Online Team",
            "Preço": "US$ 33/usuário ou 23 anual",
            "Diferença": "Espaço comum, SSO; mín. 2"
          },
          {
            "Edição": "Enterprise",
            "Preço": "Sob consulta",
            "Diferença": "Nos seus servidores, suporte, SSO"
          }
        ],
        "note": "Os preços no Brasil podem variar bastante devido a impostos de importação. Valores mensais da [página de preços](https://www.cvat.ai/pricing/cvat-online), lidos em 25 de dezembro de 2026; o valor menor é por mês no pagamento anual. O README também lista a tela de controle de qualidade e as análises avançadas de projeto como recursos pagos."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Equipes de visão computacional** que precisam de funções e revisão e querem os dados no próprio servidor.",
          "**Anotadores de vídeo e 3D** que querem rastreamento e nuvens de pontos em um só sistema.",
          "**Desenvolvedores** que automatizam a rotulagem por API.",
          "**Menos indicado:** para quem quer um app de desktop com duplo clique ou SAM 2 embutido sem plano pago."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Label Studio](/pt/power-local-llm/label-studio-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Apache-2.0 / planos pagos",
            "Principal diferença": "Também texto; grátis sem funções"
          },
          {
            "Aplicativo": "[Labelme](/pt/power-local-llm/labelme-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Pacote GPL-3.0; app pago",
            "Principal diferença": "Anotação de imagens no desktop"
          },
          {
            "Aplicativo": "[FiftyOne](/pt/power-local-llm/fiftyone-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Apache-2.0 / plano pago",
            "Principal diferença": "Examina dados; conecta ao CVAT"
          }
        ],
        "note": "CVAT, Label Studio e Labelme são ferramentas de anotação; o FiftyOne serve principalmente para examinar conjuntos de dados."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Quais formatos de exportação o CVAT aceita?",
            "a": "O README cita mais de 20, entre eles CVAT XML, COCO, YOLO, Pascal VOC, KITTI e MOT."
          },
          {
            "q": "Dá para controlar o CVAT com Python?",
            "a": "Sim. Os pacotes cvat-sdk e cvat-cli são instalados com pip, e há uma API REST."
          },
          {
            "q": "Preciso de GPU para a rotulagem automática?",
            "a": "Não necessariamente: o guia mostra scripts de implantação em CPU. Funções com GPU exigem o Nvidia Container Toolkit, e a memória da GPU limita quantas rodam."
          },
          {
            "q": "Tudo no repositório tem licença MIT?",
            "a": "O núcleo sim. Segundo o README, funções em /serverless podem usar recursos de terceiros com outras licenças, inclusive não comerciais."
          },
          {
            "q": "Funciona no Safari?",
            "a": "O README diz que o Safari não é suportado e que o CVAT é testado principalmente com Chrome e Edge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O CVAT Community é um servidor de anotação com manutenção ativa, pronto para equipes e sob licença MIT. Escolha-o se quiser funções e revisão no próprio hardware e se os modelos que você implanta bastarem. Se o SAM 2 for indispensável, veja antes o preço do CVAT Online ou Enterprise, e comece qualquer instalação própria a partir de uma tag de versão."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do CVAT](https://github.com/cvat-ai/cvat#readme) e [versões](https://github.com/cvat-ai/cvat/releases): recursos, edições, instalação e versões, lidos em 25 de dezembro de 2026.",
          "[Guia de instalação](https://docs.cvat.ai/docs/administration/community/basics/installation/), [configuração da anotação automática](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) e [página de modelos de IA](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/).",
          "[Arquivo compose da v2.87.0](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml) e [configurações do feed](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py).",
          "[Avisos de segurança](https://github.com/cvat-ai/cvat/security/advisories) e [guia de análise](https://docs.cvat.ai/docs/administration/community/advanced/analytics/).",
          "[Preços](https://www.cvat.ai/pricing/cvat-online), [política de privacidade](https://www.cvat.ai/privacy), [termos](https://www.cvat.ai/terms-of-service) e [página sobre a empresa](https://www.cvat.ai/about)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do FiftyOne](/pt/power-local-llm/fiftyone-review): examine e organize os dados que você rotula.",
          "[Análise do Label Studio](/pt/power-local-llm/label-studio-review): rotulagem auto-hospedada de dados mistos.",
          "[Análise do Labelme](/pt/power-local-llm/labelme-review): anotação de imagens no desktop.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-ja.webp",
    "title": "CVAT レビュー：チーム向けアノテーション",
    "seoTitle": "CVAT レビュー：チーム向けアノテーション",
    "intro": "CVATは[CVAT.ai](https://www.cvat.ai)が開発する、画像・動画・音声・3D点群向けのオープンソースのアノテーション基盤です。無料で自分で運用する版はCVAT Communityと呼ばれます。このレビューは公式ドキュメント、GitHubリポジトリ、バージョン2.87.0の設定ファイル、料金と各種ポリシーのページを2026年12月25日に読んで作成しました。",
    "metaDescription": "CVAT Community は画像・動画・音声・3D をチームでラベル付けできる無料の自己ホスト型（MIT）。役割とレビュー機能、導入手順と制限。",
    "twitterDescription": "CVAT レビュー：無料の自己ホスト型チームアノテーション。導入手順、要件、自動ラベル付けの範囲。",
    "audience": "自分のサーバーで画像データにアノテーションしたく、無料版に含まれない機能を知りたいチームと開発者。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CVAT レビュー",
    "targetKeywords": [
      "CVAT レビュー",
      "CVAT セルフホスト",
      "CVAT Community Online 違い",
      "CVAT SAM 2",
      "CVAT 自動アノテーション ローカル",
      "CVAT Docker インストール",
      "CVAT 料金"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community は MIT ライセンスの無料ソフトで、自分のサーバーに置き、画像・動画・音声・3D 点群をチームでアノテーションできます。役割、タスク割り当て、レビューも備えます。** **README によると SAM 2 と SAM 3 の組み込み自動ラベル付けは含まれないため、自分で配備できるモデルで足りるか確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "CVATは自分のサーバーで画像を自動ラベル付けできますか？",
        "answer": "できます。サーバーレス構成を追加し、Nuclioというツールでモデル関数を配置します。結果は人が確認して修正します。CVAT Community は画像・動画・音声・3D に対応する無料のチーム向けアノテーションサーバーです。",
        "bullets": [
          "Dockerコンテナ群として動き、ブラウザで操作します。",
          "画像、動画、音声、3D点群を扱えます。",
          "外部サービスのモデルやAIエージェントは無料版では使えません。",
          "サーバーを持ちたくない場合は、無料プランのあるホスト版があります。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "CVATとは",
        "anchor": "what-is-cvat"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "CVAT Community の設定手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア・ソフトウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "自動ラベル付け",
        "anchor": "auto-labeling"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データとプライバシー",
        "anchor": "data-flow"
      },
      {
        "label": "エディションと価格",
        "anchor": "editions"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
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
            "text": "CVATは、機械学習用の画像・音声データにラベルを付けるためのセルフホスト型Webプラットフォームです。"
          },
          {
            "type": "plain-terms",
            "text": "パソコンやサーバーで起動してブラウザで開き、モデルが学習できるように枠やマスク、時間範囲を描き込みます。"
          }
        ],
        "items": [
          "ライセンスと価格：CVAT CommunityはMITライセンスで無料、CVAT OnlineとEnterpriseは有料です。",
          "更新状況：2.87.0 は2026年12月22日に公開され、主要な開発ブランチには2026年12月29日までコミットがありました。",
          "チーム機能：無料版にも組織、ロール、タスク割り当て、レビューがあります。",
          "開発元：CVAT.ai Corporation（米国デラウェア州ウィルミントン）。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum は CVAT を実機で試していません。本記事は公式ドキュメント、リポジトリ、v2.87.0 の設定ファイル、開発元の料金・ポリシーページに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CVATを導入する前に",
        "content": [
          "**まずモデル一覧、取得するバージョン、セキュリティ更新を確認しましょう。**"
        ],
        "items": [
          "新しいセグメンテーションモデルは無料版にありません（[自動ラベル付け](#auto-labeling)を参照）。",
          "手順の注意点：既定ブランチを複製すると、リリース版ではなく開発版イメージが起動します（[入手方法](#get-it)を参照）。",
          "既知の問題：2026年10月から12月にかけて[セキュリティ勧告](https://github.com/cvat-ai/cvat/security/advisories)が公開され、深刻度highのものもあります。最新の2件は2.87.0で修正済みです。この版以降を使ってください。",
          "注意：任意のモデル関数の一部は、別ライセンスの第三者素材を使います（FAQを参照）。",
          "代替：テキストもラベル付けするなら[Label Studio](/ja/power-local-llm/label-studio-review)、1人でデスクトップ上で画像を扱うなら[Labelme](/ja/power-local-llm/labelme-review)。"
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "CVATとは",
        "content": [
          "**CVAT（Computer Vision Annotation Tool）は、データにラベルを付け、作業者を管理するサーバーアプリです。** プロジェクトを作り、タスクとジョブに分けて割り当て、結果をレビューします。",
          "[会社概要ページ](https://www.cvat.ai/about)によると、Intel社内で始まり、2022年に独立企業CVAT.aiになりました。コードは[GitHub](https://github.com/cvat-ai/cvat)にあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**CVAT Communityにはデスクトップ用インストーラーがありません。Git、Docker Engine、Docker Composeを用意し、localhostのポート8080で開きます。**",
          "公式の[インストールガイド](https://docs.cvat.ai/docs/administration/community/basics/installation/)は既定のdevelopブランチを複製します。そのcomposeファイルは、CVAT_VERSIONを指定しない限りdevタグのイメージを使います。v2.87.0のcomposeファイルは既定でv2.87.0を使うため、リリースタグから始めれば避けられます。"
        ],
        "columns": [
          "方法",
          "入手のしかた"
        ],
        "rows": [
          {
            "方法": "Docker Compose",
            "入手のしかた": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)を複製してdocker composeを実行"
          },
          {
            "方法": "Kubernetes",
            "入手のしかた": "公式ドキュメントのHelmガイド"
          },
          {
            "方法": "ホスト版",
            "入手のしかた": "[app.cvat.ai](https://app.cvat.ai)のCVAT Online"
          },
          {
            "方法": "公式サイト",
            "入手のしかた": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手のしかた": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "方法": "ソースコード",
            "入手のしかた": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "最新リリースは2.87.0です。コマンドの最終行で管理者アカウントを作ります。ガイドはLinux、WSL2を使うWindows 10、macOSを扱っています。"
      },
      "setup": {
        "id": "setup",
        "title": "CVAT Community の設定手順",
        "numberedItems": [
          "Git、Docker Engine、Docker Compose と、導入ガイドが対応する Google Chrome を入れます。",
          "リリースタグを取得します：`git clone --branch v2.87.0 https://github.com/cvat-ai/cvat`、続けて `cd cvat`。",
          "他のPCから使う場合は先に `export CVAT_HOST=IPまたはドメイン` を設定します。",
          "`docker compose up -d` でコンテナを起動します。",
          "入手方法の節にある `createsuperuser` コマンドで管理者を作成します。",
          "`localhost:8080` を開いて最初のプロジェクトを作ります。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア・ソフトウェア要件",
        "items": [
          "**ソフト：** Linux、WSL2 を使う Windows 10、macOS 上の Git、Docker Engine、Docker Compose。",
          "**RAM・GPU：** サーバーの最小値は示されていません。",
          "**ディスク：** 空きが少ないとヘルスチェックが失敗します。初期設定では10%以上の空きが必要です。",
          "**GPU 機能：** GPU 自動ラベル付けには Nvidia Container Toolkit が必要で、GPU メモリが関数数を制限します。",
          "**ブラウザ：** 導入ガイドは Chrome。README は Firefox は条件付き、Safari は非対応としています。"
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "自動ラベル付け：無料版に含まれるもの",
        "content": [
          "**CVAT Communityでは、CVATの横で動く小さなコンテナであるNuclio関数としてモデルを追加します。** [AIモデルのページ](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/)によると、外部サービス（Hugging Face、Roboflow）の関数とCVAT AIエージェントはOnlineとEnterprise限定です。"
        ],
        "items": [
          "**クリックでマスク：** 初代Segment Anything（SAM）とInside-Outside Guidanceの関数がリポジトリにあります。",
          "**物体検出：** 顔検出、Faster R-CNN、Mask R-CNN、RetinaNet、YOLO v7。",
          "**追跡：** TransT。SAM 2 TrackerはOnlineとEnterprise向けとされています。",
          "**独自モデル：** ドキュメントによると、CVATのインターフェースに合うコードならNuclio関数を自作できます。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "[自動アノテーション導入ガイド](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/)は、Nuclioのダッシュボードに認証がないと警告しています。そのポートをインターネットに公開しないでください。"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**チーム作業。** プロジェクトを作り、タスクとジョブに分けて割り当て、レビューに回します。",
          "**データ出力。** COCO、YOLO、Pascal VOC、KITTI など20以上の形式で書き出します。",
          "**スクリプト。** `cvat-sdk` や `cvat-cli` で Python や端末からタスクを作成します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**既定ブランチを取得する。** 開発版イメージが起動します。リリースタグを指定します。",
          "**`CVAT_HOST` なしで他PCから接続する。** 起動前に IP やドメインを設定します。",
          "**Safari を使う。** 非対応です。",
          "**Nuclio ダッシュボードを公開する。** 認証がありません。"
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "データの流れ、要件、プライバシー",
        "content": [
          "**開発元によると、CVAT Community はすべて自分の環境内で動作し、データは外部に出ません。**",
          "イベントログと[分析ダッシュボード](https://docs.cvat.ai/docs/administration/community/advanced/analytics/)は自分の環境の中にあります。docs.cvat.aiから内容を取得するお知らせ機能は、v2.87.0の設定ではCVAT_NEWS_ENABLEDを指定しない限り無効です。",
          "[プライバシーポリシー](https://www.cvat.ai/privacy)（2025年5月21日更新）は公式サイトとCVAT Onlineを対象としています。"
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "エディションと価格",
        "content": [
          "**無料版でアノテーションとチーム作業は可能です。有料プランは新しいモデル、分析、ホスティングを追加します。**"
        ],
        "columns": [
          "版",
          "価格",
          "違い"
        ],
        "rows": [
          {
            "版": "Community",
            "価格": "無料、MIT",
            "違い": "セルフホスト"
          },
          {
            "版": "Online Free",
            "価格": "0ドル",
            "違い": "ホスト型、利用上限あり"
          },
          {
            "版": "Online Solo",
            "価格": "月33ドル／年払い23ドル",
            "違い": "SAM 2・3、分析"
          },
          {
            "版": "Online Team",
            "価格": "1人33ドル／年払い23ドル",
            "違い": "共有ワークスペース、SSO、2席から"
          },
          {
            "版": "Enterprise",
            "価格": "要問い合わせ",
            "違い": "自社サーバー、サポート、SSO"
          }
        ],
        "note": "価格は米ドル表記です。日本での価格は地域や販売店によって異なります。[料金ページ](https://www.cvat.ai/pricing/cvat-online)の月額を2026年12月25日に確認しました。安い方は年払い時の月額です。READMEは品質管理画面と高度なプロジェクト分析も有料機能としています。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**コンピュータビジョンのチーム**で、ロールとレビューが必要で、データを自社サーバーに置きたい場合。",
          "**動画や3Dの作業者**で、追跡と点群の道具を一つにまとめたい場合。",
          "**開発者**で、APIでラベル付けを自動化したい場合。",
          "**向かない人：** ダブルクリックで動くデスクトップアプリや、有料プランなしで組み込み SAM 2 を求める場合。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Label Studio](/ja/power-local-llm/label-studio-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格／ライセンス": "Apache-2.0／有料プラン",
            "主な違い": "テキストも可。無料版はロールなし"
          },
          {
            "アプリ": "[Labelme](/ja/power-local-llm/labelme-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格／ライセンス": "GPL-3.0版と有料アプリ",
            "主な違い": "デスクトップの画像注釈"
          },
          {
            "アプリ": "[FiftyOne](/ja/power-local-llm/fiftyone-review)",
            "対応OS": "Mac, Windows, Linux",
            "価格／ライセンス": "Apache-2.0／有料版",
            "主な違い": "データ確認向き。CVATと連携"
          }
        ],
        "note": "CVAT、Label Studio、Labelmeは注釈ツールで、FiftyOneは主にデータセットの確認に使います。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "CVATはどの書き出し形式に対応していますか？",
            "a": "READMEはCVAT XML、COCO、YOLO、Pascal VOC、KITTI、MOTなど20以上を挙げています。"
          },
          {
            "q": "PythonからCVATを操作できますか？",
            "a": "できます。cvat-sdkとcvat-cliはpipで入り、REST APIもあります。"
          },
          {
            "q": "自動ラベル付けにGPUは必須ですか？",
            "a": "必須とは限りません。ガイドにはCPU用の配置スクリプトがあります。GPU関数にはNvidia Container Toolkitが必要で、GPUメモリが数の上限になります。"
          },
          {
            "q": "リポジトリのすべてがMITライセンスですか？",
            "a": "本体はMITです。READMEによると、/serverless以下の関数は非商用を含む別ライセンスの素材を使うことがあります。"
          },
          {
            "q": "Safariで使えますか？",
            "a": "READMEではSafariは非対応で、主にChromeとEdgeでテストしているとされています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "CVAT Communityは活発に保守されている、チーム向けのMITライセンスのアノテーションサーバーです。自分のハードウェアでロールとレビューを使い、自分で配置するモデルで足りるなら適しています。SAM 2が必須ならCVAT OnlineかEnterpriseの料金を先に確認し、自前で構築する場合はリリースタグから始めてください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[CVATのREADME](https://github.com/cvat-ai/cvat#readme)と[リリース](https://github.com/cvat-ai/cvat/releases)：機能、版、導入手順、バージョン。2026年12月25日に確認。",
          "[インストールガイド](https://docs.cvat.ai/docs/administration/community/basics/installation/)、[自動アノテーションの設定](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/)、[AIモデルのページ](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/)。",
          "[v2.87.0のcomposeファイル](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml)と[お知らせ機能の設定](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py)。",
          "[セキュリティ勧告](https://github.com/cvat-ai/cvat/security/advisories)と[分析ガイド](https://docs.cvat.ai/docs/administration/community/advanced/analytics/)。",
          "[料金](https://www.cvat.ai/pricing/cvat-online)、[プライバシーポリシー](https://www.cvat.ai/privacy)、[利用規約](https://www.cvat.ai/terms-of-service)、[会社概要](https://www.cvat.ai/about)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FiftyOneレビュー](/ja/power-local-llm/fiftyone-review)：ラベル付けしたデータの確認と整理。",
          "[Label Studioレビュー](/ja/power-local-llm/label-studio-review)：多様なデータのセルフホスト型ラベル付け。",
          "[Labelmeレビュー](/ja/power-local-llm/labelme-review)：デスクトップの画像注釈。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの全カタログ。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-zh.webp",
    "title": "CVAT 评测：团队数据标注社区版",
    "seoTitle": "CVAT 评测：团队数据标注社区版",
    "intro": "CVAT 是 [CVAT.ai](https://www.cvat.ai) 推出的开源标注平台，支持图像、视频、音频和 3D 点云。其免费自托管版本称为 CVAT Community。本评测依据官方文档、GitHub 仓库、2.87.0 版本的配置文件以及厂商的价格与政策页面，于 2026 年 12 月 25 日查阅。",
    "metaDescription": "CVAT Community 是免费、MIT 许可的自托管标注工具，支持图像、视频、音频和 3D，带角色与审核。介绍安装步骤与限制。",
    "twitterDescription": "CVAT 评测：免费自托管团队标注，含安装步骤、要求和社区版自动标注范围。",
    "audience": "想在自己服务器上标注计算机视觉数据、并需要了解免费版缺少什么的团队和开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CVAT 评测",
    "targetKeywords": [
      "CVAT 评测",
      "CVAT 自托管",
      "CVAT 社区版与在线版区别",
      "CVAT SAM 2",
      "CVAT 本地自动标注",
      "CVAT Docker 安装",
      "CVAT 价格"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community 是 MIT 许可的免费软件，自行托管即可团队标注图像、视频、音频和 3D 点云，并支持角色、任务分配和审核。** **据 README，内置的 SAM 2 和 SAM 3 自动标注不在该版本中，请确认你能自行部署的模型是否够用。**",
    "quickAnswerTop": {
      "zh": {
        "question": "CVAT 能在我自己的服务器上自动标注图像吗？",
        "answer": "可以。添加无服务器组件，并用 Nuclio 工具部署模型函数；结果需要人工检查和修改。CVAT Community 是支持图像、视频、音频和 3D 的免费团队标注服务器。",
        "bullets": [
          "它以一组 Docker 容器运行，通过浏览器使用。",
          "支持图像、视频、音频和 3D 点云。",
          "免费版不提供第三方托管模型或 AI 代理。",
          "如果不想维护服务器，还有带免费套餐的托管版本。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装之前",
        "anchor": "before-you-install"
      },
      {
        "label": "CVAT 是什么？",
        "anchor": "what-is-cvat"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "CVAT Community 安装步骤",
        "anchor": "setup"
      },
      {
        "label": "软硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "自动标注",
        "anchor": "auto-labeling"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据与隐私",
        "anchor": "data-flow"
      },
      {
        "label": "版本与价格",
        "anchor": "editions"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "同类与替代产品",
        "anchor": "vs-alternatives"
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
            "text": "CVAT 是一个自托管的网页平台，用于为机器学习标注视觉和音频数据。"
          },
          {
            "type": "plain-terms",
            "text": "在电脑或服务器上启动后用浏览器打开，画出框、掩码或时间区间，让模型从中学习。"
          }
        ],
        "items": [
          "许可与价格：CVAT 社区版采用 MIT 许可证且免费；CVAT Online 和 Enterprise 为商业版本。",
          "维护状况：2.87.0 版于 2026 年 12 月 22 日发布，主开发分支的提交持续到 2026 年 12 月 29 日。",
          "团队功能：免费版包含组织、角色、任务分配和审核。",
          "开发商：CVAT.ai Corporation，位于美国特拉华州威尔明顿。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有实际上手测试 CVAT。本文依据官方文档、代码仓库、v2.87.0 配置文件以及开发商的价格和政策页面撰写。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 CVAT 之前",
        "content": [
          "**请先核对模型清单、所克隆的版本和安全更新。**"
        ],
        "items": [
          "较新的分割模型在免费版中缺失（见[自动标注](#auto-labeling)）。",
          "步骤中需注意：克隆默认分支会启动开发版镜像，而不是正式版本（见[获取方式](#get-it)）。",
          "已知问题：项目在 2026 年 10 月至 12 月间发布了多条[安全公告](https://github.com/cvat-ai/cvat/security/advisories)，部分评级为高危；最新两条已在 2.87.0 中修复。请使用该版本或更新版本。",
          "注意：部分可选模型函数使用带有独立许可的第三方资源（见常见问题）。",
          "替代方案：若还要标注文本可选 [Label Studio](/zh/power-local-llm/label-studio-review)；单人桌面图像标注可选 [Labelme](/zh/power-local-llm/labelme-review)。"
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "CVAT 是什么？",
        "content": [
          "**CVAT（Computer Vision Annotation Tool）是一个用于标注数据并管理标注人员的服务器应用。** 您可以创建项目、拆分为任务和作业、分配并审核结果。",
          "据其[公司介绍页](https://www.cvat.ai/about)，该项目起源于 Intel，并于 2022 年成为独立公司 CVAT.ai。代码托管在 [GitHub](https://github.com/cvat-ai/cvat)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**CVAT 社区版没有桌面安装程序：需要 Git、Docker Engine 和 Docker Compose，然后在 localhost 的 8080 端口打开。**",
          "官方[安装指南](https://docs.cvat.ai/docs/administration/community/basics/installation/)克隆默认的 develop 分支。除非设置 CVAT_VERSION，该分支的 compose 文件使用标记为 dev 的镜像。v2.87.0 的 compose 文件默认使用 v2.87.0，因此从发布标签开始即可避免："
        ],
        "columns": [
          "方式",
          "如何获取"
        ],
        "rows": [
          {
            "方式": "Docker Compose",
            "如何获取": "克隆 [cvat-ai/cvat](https://github.com/cvat-ai/cvat) 并运行 docker compose"
          },
          {
            "方式": "Kubernetes",
            "如何获取": "官方文档中的 Helm 指南"
          },
          {
            "方式": "托管版",
            "如何获取": "[app.cvat.ai](https://app.cvat.ai) 上的 CVAT Online"
          },
          {
            "方式": "官网",
            "如何获取": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "方式": "隐私政策",
            "如何获取": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "方式": "源代码",
            "如何获取": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "最新版本为 2.87.0。最后一行命令用于创建管理员账户。指南涵盖 Linux、带 WSL2 的 Windows 10 和 macOS。"
      },
      "setup": {
        "id": "setup",
        "title": "CVAT Community 安装步骤",
        "numberedItems": [
          "安装 Git、Docker Engine、Docker Compose，以及安装指南支持的 Google Chrome。",
          "克隆发布标签：`git clone --branch v2.87.0 https://github.com/cvat-ai/cvat`，然后 `cd cvat`。",
          "如需其他电脑访问，先执行 `export CVAT_HOST=你的IP或域名`。",
          "用 `docker compose up -d` 启动容器。",
          "用获取方式一节中的 `createsuperuser` 命令创建管理员。",
          "打开 `localhost:8080`，创建第一个项目。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "软硬件要求",
        "items": [
          "**软件：** Linux、带 WSL2 的 Windows 10 或 macOS 上的 Git、Docker Engine 和 Docker Compose。",
          "**内存与 GPU：** 项目未给出服务器最低要求。",
          "**磁盘：** 空间不足时健康检查会失败，默认要求至少 10% 空闲。",
          "**GPU 功能：** GPU 自动标注需要 Nvidia Container Toolkit，显存限制可运行的函数数量。",
          "**浏览器：** 安装指南要求 Chrome；README 称 Firefox 可能有限制，不支持 Safari。"
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "自动标注：免费版包含什么",
        "content": [
          "**在 CVAT 社区版中，模型以 Nuclio 函数的形式添加，即与 CVAT 并行运行的小型容器。** [AI 模型页面](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/)说明，第三方服务函数（Hugging Face、Roboflow）和 CVAT AI 代理仅在 Online 和 Enterprise 中提供。"
        ],
        "items": [
          "**点击生成掩码：** 仓库提供初代 Segment Anything（SAM）和 Inside-Outside Guidance 的函数。",
          "**目标检测：** 人脸检测、Faster R-CNN、Mask R-CNN、RetinaNet 和 YOLO v7。",
          "**跟踪：** TransT。SAM 2 Tracker 仅列在 Online 和 Enterprise 中。",
          "**自有模型：** 文档称，只要符合 CVAT 接口，即可用自定义源代码构建 Nuclio 函数。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "[自动标注安装指南](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/)警告 Nuclio 控制面板没有身份验证。请勿将其端口暴露到互联网。"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**团队标注。** 创建项目，拆分为任务和作业，分配给标注员并提交审核。",
          "**导出数据集。** 以 COCO、YOLO、Pascal VOC、KITTI 等 20 多种格式导出。",
          "**脚本化。** 用 `cvat-sdk` 或 `cvat-cli` 在 Python 或终端创建任务。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**克隆默认分支。** 会启动开发版镜像，请检出发布标签。",
          "**不设 `CVAT_HOST` 就从别的机器访问。** 启动前设置 IP 或域名。",
          "**使用 Safari。** 不受支持。",
          "**暴露 Nuclio 控制台。** 它没有身份验证。"
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "数据流向、要求与隐私",
        "content": [
          "**厂商表示，CVAT 社区版完全运行在您自己的基础设施中，数据不会离开。**",
          "事件日志和[分析面板](https://docs.cvat.ai/docs/administration/community/advanced/analytics/)属于您自己的部署。从 docs.cvat.ai 拉取内容的动态推送，在 v2.87.0 设置中默认关闭，除非设置 CVAT_NEWS_ENABLED。",
          "[隐私政策](https://www.cvat.ai/privacy)最后更新于 2025 年 5 月 21 日，适用于官网和 CVAT Online。"
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "版本与价格",
        "content": [
          "**免费版涵盖标注和团队协作；付费套餐增加新模型、分析功能和托管。**"
        ],
        "columns": [
          "版本",
          "价格",
          "区别"
        ],
        "rows": [
          {
            "版本": "Community",
            "价格": "免费，MIT",
            "区别": "自托管"
          },
          {
            "版本": "Online Free",
            "价格": "0 美元",
            "区别": "托管，有用量限制"
          },
          {
            "版本": "Online Solo",
            "价格": "33 美元/月，年付 23",
            "区别": "SAM 2/3、分析"
          },
          {
            "版本": "Online Team",
            "价格": "33 美元/人，年付 23",
            "区别": "共享空间、SSO；至少 2 席"
          },
          {
            "版本": "Enterprise",
            "价格": "需询价",
            "区别": "自有服务器、支持、SSO"
          }
        ],
        "note": "月付价格取自[价格页面](https://www.cvat.ai/pricing/cvat-online)，2026 年 12 月 25 日查阅；较低的数字为年付时的每月价格。README 还将质量控制界面和高级项目分析列为付费功能。"
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "需要角色和审核、并希望数据留在自己服务器上的**计算机视觉团队**。",
          "希望在一个系统中使用跟踪和点云工具的**视频与 3D 标注员**。",
          "通过 API 自动化标注的**开发者**。",
          "**不太适合：** 想要双击即用的桌面应用，或不付费就要内置 SAM 2 的用户。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代产品",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Label Studio](/zh/power-local-llm/label-studio-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "Apache-2.0 / 付费套餐",
            "主要区别": "还能标注文本；免费版无角色"
          },
          {
            "应用": "[Labelme](/zh/power-local-llm/labelme-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "GPL-3.0 包；付费应用",
            "主要区别": "桌面图像标注"
          },
          {
            "应用": "[FiftyOne](/zh/power-local-llm/fiftyone-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可": "Apache-2.0 / 付费版",
            "主要区别": "检查数据集；可连接 CVAT"
          }
        ],
        "note": "CVAT、Label Studio 和 Labelme 是标注工具；FiftyOne 主要用于检查数据集。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "CVAT 支持哪些导出格式？",
            "a": "README 列出 20 多种，包括 CVAT XML、COCO、YOLO、Pascal VOC、KITTI 和 MOT。"
          },
          {
            "q": "可以用 Python 控制 CVAT 吗？",
            "a": "可以。cvat-sdk 和 cvat-cli 可用 pip 安装，另有 REST API。"
          },
          {
            "q": "自动标注必须用 GPU 吗？",
            "a": "不一定：指南提供了 CPU 部署脚本。GPU 函数需要 Nvidia Container Toolkit，显存决定可运行的数量。"
          },
          {
            "q": "仓库中的内容全部是 MIT 许可吗？",
            "a": "核心是。README 称 /serverless 下的函数可能使用其他许可的第三方资源，包括非商业许可。"
          },
          {
            "q": "能在 Safari 中使用吗？",
            "a": "README 表示不支持 Safari，CVAT 主要在 Chrome 和 Edge 上测试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "CVAT 社区版是一个维护活跃、适合团队、采用 MIT 许可的标注服务器。如果您想在自己的硬件上使用角色与审核，且自行部署的模型够用，它是合适的选择。如果必须使用 SAM 2，请先了解 CVAT Online 或 Enterprise 的价格，自托管安装请从发布标签开始。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[CVAT README](https://github.com/cvat-ai/cvat#readme) 与[版本发布](https://github.com/cvat-ai/cvat/releases)：功能、版本划分、安装步骤和版本号，2026 年 12 月 25 日查阅。",
          "[安装指南](https://docs.cvat.ai/docs/administration/community/basics/installation/)、[自动标注配置](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/)和 [AI 模型页面](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/)。",
          "[v2.87.0 compose 文件](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml)与[动态推送设置](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py)。",
          "[安全公告](https://github.com/cvat-ai/cvat/security/advisories)与[分析指南](https://docs.cvat.ai/docs/administration/community/advanced/analytics/)。",
          "[价格](https://www.cvat.ai/pricing/cvat-online)、[隐私政策](https://www.cvat.ai/privacy)、[服务条款](https://www.cvat.ai/terms-of-service)和[公司介绍](https://www.cvat.ai/about)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FiftyOne 评测](/zh/power-local-llm/fiftyone-review)：检查和整理标注好的数据集。",
          "[Label Studio 评测](/zh/power-local-llm/label-studio-review)：面向多类数据的自托管标注。",
          "[Labelme 评测](/zh/power-local-llm/labelme-review)：桌面图像标注。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整清单。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-ar.webp",
    "title": "مراجعة CVAT: إصدار المجتمع للترميز الجماعي",
    "seoTitle": "مراجعة CVAT: إصدار المجتمع للترميز الجماعي",
    "intro": "CVAT منصة وسم مفتوحة المصدر للصور والفيديو والصوت وسحب النقاط ثلاثية الأبعاد من [CVAT.ai](https://www.cvat.ai). وتُسمى نسختها المجانية ذاتية الاستضافة CVAT Community. تستند هذه المراجعة إلى التوثيق الرسمي ومستودع GitHub وملفات إعداد الإصدار 2.87.0 وصفحات الأسعار والسياسات لدى الشركة، وقد قُرئت في 25 ديسمبر 2026.",
    "metaDescription": "CVAT Community أداة ترميز مجانية برخصة MIT تستضيفها بنفسك للصور والفيديو والصوت و3D مع أدوار ومراجعة. التثبيت والحدود.",
    "twitterDescription": "مراجعة CVAT: ترميز جماعي مجاني ذاتي الاستضافة، مع خطوات التثبيت والمتطلبات والترميز التلقائي.",
    "audience": "الفرق والمطورون الذين يريدون وسم بيانات الرؤية الحاسوبية على خادمهم ومعرفة ما تغفله النسخة المجانية.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة CVAT",
    "targetKeywords": [
      "مراجعة CVAT",
      "CVAT ذاتي الاستضافة",
      "الفرق بين CVAT Community وOnline",
      "CVAT SAM 2",
      "وسم تلقائي محلي CVAT",
      "تثبيت CVAT بواسطة Docker",
      "سعر CVAT"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community برنامج مجاني برخصة MIT تستضيفه بنفسك لترميز الصور والفيديو والصوت وسحب النقاط ثلاثية الأبعاد جماعياً، مع أدوار وإسناد مهام ومراجعة.** **وفق README لا يشمل هذا الإصدار الترميز التلقائي المدمج بـ SAM 2 وSAM 3، فتحقق من كفاية النماذج التي يمكنك نشرها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع CVAT وسم الصور تلقائيًا على خادمي؟",
        "answer": "نعم. تضيف مكوّن serverless وتنشر دوال النماذج بأداة Nuclio، ثم يراجع شخص النتائج ويصححها. CVAT Community خادم ترميز جماعي مجاني للصور والفيديو والصوت و3D.",
        "bullets": [
          "يعمل كمجموعة من حاويات Docker ويُستخدم من المتصفح.",
          "يتعامل مع الصور والفيديو والصوت وسحب النقاط ثلاثية الأبعاد.",
          "لا توفر النسخة المجانية نماذج الخدمات الخارجية المستضافة ولا وكلاء الذكاء الاصطناعي.",
          "توجد نسخة مستضافة بخطة مجانية لمن لا يريد إدارة خادم."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو CVAT؟",
        "anchor": "what-is-cvat"
      },
      {
        "label": "طرق الحصول",
        "anchor": "get-it"
      },
      {
        "label": "إعداد CVAT Community",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد والبرمجيات",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الوسم التلقائي",
        "anchor": "auto-labeling"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "البيانات والخصوصية",
        "anchor": "data-flow"
      },
      {
        "label": "النسخ والأسعار",
        "anchor": "editions"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CVAT منصة ويب تستضيفها بنفسك لوسم البيانات المرئية والصوتية لأغراض تعلم الآلة."
          },
          {
            "type": "plain-terms",
            "text": "تشغّلها على حاسوب أو خادم وتفتحها في المتصفح وترسم مربعات أو أقنعة أو فترات زمنية ليتعلم منها النموذج."
          }
        ],
        "items": [
          "الترخيص والسعر: CVAT Community مرخّصة بترخيص MIT ومجانية؛ أما CVAT Online وEnterprise فتجاريتان.",
          "الصيانة: صدر الإصدار 2.87.0 في 22 ديسمبر 2026، وشهد فرع التطوير الرئيسي إيداعات حتى 29 ديسمبر 2026.",
          "الفرق: تشمل النسخة المجانية المؤسسات والأدوار وتوزيع المهام والمراجعة.",
          "الجهة المطورة: CVAT.ai Corporation، ويلمنغتون، ديلاوير، الولايات المتحدة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum أداة CVAT عملياً. تعتمد هذه المراجعة على الوثائق والمستودع وملفات إعداد v2.87.0 وصفحات الأسعار والسياسات للمطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت CVAT",
        "content": [
          "**تحقق أولًا من قائمة النماذج والإصدار الذي تنسخه وتحديثات الأمان.**"
        ],
        "items": [
          "أحدث نماذج التجزئة غائبة عن النسخة المجانية (انظر [الوسم التلقائي](#auto-labeling)).",
          "انتبه في الخطوات: نسخ الفرع الافتراضي يشغّل صور التطوير لا إصدارًا منشورًا (انظر [طرق الحصول](#get-it)).",
          "مشكلات معروفة: نشر المشروع [تنبيهات أمنية](https://github.com/cvat-ai/cvat/security/advisories) بين أكتوبر وديسمبر 2026، بعضها مصنف عالي الخطورة؛ وأحدث تنبيهين مُعالَجان في 2.87.0. استخدم هذا الإصدار أو أحدث.",
          "تنبّه: بعض دوال النماذج الاختيارية تستخدم موارد من أطراف أخرى بتراخيصها الخاصة (انظر الأسئلة الشائعة).",
          "بدائل: [Label Studio](/ar/power-local-llm/label-studio-review) إذا كنت تسم النصوص أيضًا؛ و[Labelme](/ar/power-local-llm/labelme-review) إذا كان شخص واحد يسم الصور على سطح المكتب."
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "ما هو CVAT؟",
        "content": [
          "**CVAT (Computer Vision Annotation Tool) تطبيق خادم لوسم البيانات وإدارة من يسمونها.** تنشئ المشاريع وتقسمها إلى مهام ووظائف وتوزعها وتراجع النتائج.",
          "وفق [صفحة التعريف](https://www.cvat.ai/about)، بدأ المشروع في Intel ثم أصبح في 2022 شركة مستقلة هي CVAT.ai. الشيفرة على [GitHub](https://github.com/cvat-ai/cvat)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طرق الحصول",
        "content": [
          "**لا يوجد مثبّت لسطح المكتب في CVAT Community: تحتاج إلى Git وDocker Engine وDocker Compose ثم تفتحه على localhost في المنفذ 8080.**",
          "ينسخ [دليل التثبيت](https://docs.cvat.ai/docs/administration/community/basics/installation/) الرسمي الفرع الافتراضي المسمى develop. ويستخدم ملف compose فيه صورًا موسومة بـ dev ما لم تضبط CVAT_VERSION. البدء من وسم إصدار يتجنب ذلك، لأن ملف compose في v2.87.0 يستخدم v2.87.0 افتراضيًا:"
        ],
        "columns": [
          "الخيار",
          "كيفية الحصول"
        ],
        "rows": [
          {
            "الخيار": "Docker Compose",
            "كيفية الحصول": "انسخ [cvat-ai/cvat](https://github.com/cvat-ai/cvat) وشغّل docker compose"
          },
          {
            "الخيار": "Kubernetes",
            "كيفية الحصول": "دليل Helm في التوثيق الرسمي"
          },
          {
            "الخيار": "مستضاف",
            "كيفية الحصول": "CVAT Online على [app.cvat.ai](https://app.cvat.ai)"
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيفية الحصول": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "أحدث إصدار: 2.87.0. ينشئ السطر الأخير من الأوامر حساب المسؤول. يغطي الدليل Linux وWindows 10 مع WSL2 وmacOS."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد CVAT Community",
        "numberedItems": [
          "ثبّت Git وDocker Engine وDocker Compose ومتصفح Google Chrome المدعوم في دليل التثبيت.",
          "انسخ وسم الإصدار: `git clone --branch v2.87.0 https://github.com/cvat-ai/cvat` ثم `cd cvat`.",
          "إذا احتاجت أجهزة أخرى للوصول فاضبط أولاً `export CVAT_HOST=عنوانك-أو-نطاقك`.",
          "شغّل الحاويات بأمر `docker compose up -d`.",
          "أنشئ حساب المدير بأمر `createsuperuser` المذكور في قسم الحصول على البرنامج.",
          "افتح `localhost:8080` وأنشئ أول مشروع."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد والبرمجيات",
        "items": [
          "**البرمجيات:** Git وDocker Engine وDocker Compose على Linux أو Windows 10 مع WSL2 أو macOS.",
          "**الذاكرة والرسوميات:** لا يذكر المشروع حداً أدنى للخادم.",
          "**القرص:** يفشل فحص السلامة عند قلة المساحة؛ ويتوقع افتراضياً 10% فارغة على الأقل.",
          "**وظائف GPU:** يتطلب الترميز التلقائي على GPU أداة Nvidia Container Toolkit، وتحد ذاكرة الرسوميات عدد الوظائف.",
          "**المتصفح:** Chrome وفق الدليل؛ ويقول README إن Firefox قد يعمل بقيود وإن Safari غير مدعوم."
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "الوسم التلقائي: ما تتضمنه النسخة المجانية",
        "content": [
          "**في CVAT Community تُضاف النماذج على هيئة دوال Nuclio، وهي حاويات صغيرة تعمل بجانب CVAT.** وتذكر [صفحة نماذج الذكاء الاصطناعي](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/) أن دوال الخدمات الخارجية (Hugging Face وRoboflow) ووكلاء CVAT متاحة في Online وEnterprise فقط."
        ],
        "items": [
          "**قناع بنقرة:** يتضمن المستودع دوال للنموذج الأول من Segment Anything (SAM) ولـ Inside-Outside Guidance.",
          "**كشف الأجسام:** كشف الوجوه وFaster R-CNN وMask R-CNN وRetinaNet وYOLO v7.",
          "**التتبع:** TransT. أما SAM 2 Tracker فمذكور لـ Online وEnterprise فقط.",
          "**نموذجك الخاص:** يقول التوثيق إن دالة Nuclio يمكن بناؤها من شيفرة خاصة تتوافق مع واجهة CVAT."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "يحذّر [دليل الوسم التلقائي](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) من أن لوحة Nuclio بلا مصادقة. لا تعرّض منفذها للإنترنت."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**الترميز الجماعي.** أنشئ مشروعاً وقسّمه إلى مهام وأعمال وأسندها وأرسلها للمراجعة.",
          "**تصدير البيانات.** صدّر بصيغ COCO أو YOLO أو Pascal VOC أو KITTI أو غيرها من أكثر من 20 صيغة.",
          "**البرمجة.** استخدم `cvat-sdk` أو `cvat-cli` لإنشاء المهام من Python أو الطرفية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**نسخ الفرع الافتراضي.** يشغّل صور التطوير؛ استخدم وسم إصدار.",
          "**الوصول من جهاز آخر دون `CVAT_HOST`.** اضبط العنوان أو النطاق قبل التشغيل.",
          "**استخدام Safari.** غير مدعوم.",
          "**كشف لوحة Nuclio.** لا تحوي مصادقة."
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "تدفق البيانات والمتطلبات والخصوصية",
        "content": [
          "**يقول المطوّر إن CVAT Community يعمل بالكامل داخل بنيتك التحتية وإن أي بيانات لا تغادرها.**",
          "سجلات الأحداث و[لوحات التحليلات](https://docs.cvat.ai/docs/administration/community/advanced/analytics/) جزء من نشرك الخاص. أما موجز الأخبار الذي يجلب محتوى من docs.cvat.ai فمعطل في إعدادات v2.87.0 ما لم تضبط CVAT_NEWS_ENABLED.",
          "تغطي [سياسة الخصوصية](https://www.cvat.ai/privacy)، المحدّثة في 21 مايو 2025، الموقع وCVAT Online."
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "النسخ والأسعار",
        "content": [
          "**تغطي النسخة المجانية الوسم والعمل الجماعي؛ وتضيف الخطط المدفوعة نماذج أحدث وتحليلات واستضافة.**"
        ],
        "columns": [
          "النسخة",
          "السعر",
          "الفرق"
        ],
        "rows": [
          {
            "النسخة": "Community",
            "السعر": "مجانية، MIT",
            "الفرق": "استضافة ذاتية"
          },
          {
            "النسخة": "Online Free",
            "السعر": "0 دولار",
            "الفرق": "مستضافة بحدود استخدام"
          },
          {
            "النسخة": "Online Solo",
            "السعر": "33 دولارًا شهريًا أو 23 سنويًا",
            "الفرق": "SAM 2 و3 وتحليلات"
          },
          {
            "النسخة": "Online Team",
            "السعر": "33 للمستخدم أو 23 سنويًا",
            "الفرق": "مساحة مشتركة وSSO؛ مقعدان"
          },
          {
            "النسخة": "Enterprise",
            "السعر": "عند الطلب",
            "الفرق": "على خوادمك مع دعم وSSO"
          }
        ],
        "note": "الأسعار بالدولار الأمريكي وقد تختلف الأسعار المحلية. الأسعار الشهرية من [صفحة الأسعار](https://www.cvat.ai/pricing/cvat-online) قُرئت في 25 ديسمبر 2026؛ والرقم الأدنى هو الشهري عند الدفع السنوي. ويدرج ملف README أيضًا شاشة ضبط الجودة وتحليلات المشاريع المتقدمة ضمن المزايا المدفوعة."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق الرؤية الحاسوبية** التي تحتاج أدوارًا ومراجعة وتريد بياناتها على خادمها.",
          "**مسؤولو وسم الفيديو والنماذج ثلاثية الأبعاد** الذين يريدون التتبع وسحب النقاط في نظام واحد.",
          "**المطورون** الذين يؤتمتون الوسم عبر واجهة برمجية.",
          "**أقل ملاءمة:** لمن يريد تطبيق سطح مكتب بنقرة مزدوجة أو SAM 2 مدمجاً دون خطة مدفوعة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Label Studio](/ar/power-local-llm/label-studio-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "Apache-2.0 / خطط مدفوعة",
            "الفرق الأساسي": "يسم النص؛ المجاني بلا أدوار"
          },
          {
            "التطبيق": "[Labelme](/ar/power-local-llm/labelme-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "حزمة GPL-3.0؛ تطبيق مدفوع",
            "الفرق الأساسي": "وسم الصور على سطح المكتب"
          },
          {
            "التطبيق": "[FiftyOne](/ar/power-local-llm/fiftyone-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "Apache-2.0 / فئة مدفوعة",
            "الفرق الأساسي": "يفحص البيانات ويتصل بـ CVAT"
          }
        ],
        "note": "CVAT وLabel Studio وLabelme أدوات وسم؛ أما FiftyOne فيُستخدم أساسًا لفحص مجموعات البيانات."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما صيغ التصدير التي يدعمها CVAT؟",
            "a": "يذكر ملف README أكثر من 20 صيغة، منها CVAT XML وCOCO وYOLO وPascal VOC وKITTI وMOT."
          },
          {
            "q": "هل يمكن التحكم في CVAT بلغة Python؟",
            "a": "نعم. تُثبَّت الحزمتان cvat-sdk وcvat-cli بواسطة pip، وهناك واجهة REST."
          },
          {
            "q": "هل أحتاج إلى معالج رسومي للوسم التلقائي؟",
            "a": "ليس بالضرورة: يعرض الدليل نصوص نشر على المعالج المركزي. وتتطلب دوال المعالج الرسومي Nvidia Container Toolkit وتحدّ ذاكرته عددها."
          },
          {
            "q": "هل كل ما في المستودع بترخيص MIT؟",
            "a": "النواة نعم. ووفق README قد تستخدم الدوال تحت /serverless موارد بتراخيص أخرى، منها غير التجارية."
          },
          {
            "q": "هل يعمل في Safari؟",
            "a": "يقول ملف README إن Safari غير مدعوم وإن CVAT يُختبر أساسًا مع Chrome وEdge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "CVAT Community خادم وسم تجري صيانته بنشاط ومناسب للفرق وبترخيص MIT. اختره إن أردت الأدوار والمراجعة على عتادك وكانت النماذج التي تنشرها بنفسك كافية. وإن كان SAM 2 ضروريًا فاطّلع أولًا على سعر CVAT Online أو Enterprise، وابدأ أي تثبيت ذاتي من وسم إصدار."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README الخاص بـ CVAT](https://github.com/cvat-ai/cvat#readme) و[الإصدارات](https://github.com/cvat-ai/cvat/releases): المزايا والنسخ وخطوات التثبيت وأرقام الإصدارات، قُرئت في 25 ديسمبر 2026.",
          "[دليل التثبيت](https://docs.cvat.ai/docs/administration/community/basics/installation/) و[إعداد الوسم التلقائي](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/) و[صفحة نماذج الذكاء الاصطناعي](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/).",
          "[ملف compose للإصدار v2.87.0](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml) و[إعدادات موجز الأخبار](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py).",
          "[التنبيهات الأمنية](https://github.com/cvat-ai/cvat/security/advisories) و[دليل التحليلات](https://docs.cvat.ai/docs/administration/community/advanced/analytics/).",
          "[الأسعار](https://www.cvat.ai/pricing/cvat-online) و[سياسة الخصوصية](https://www.cvat.ai/privacy) و[شروط الخدمة](https://www.cvat.ai/terms-of-service) و[صفحة التعريف](https://www.cvat.ai/about)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة FiftyOne](/ar/power-local-llm/fiftyone-review): فحص البيانات الموسومة وتنقيتها.",
          "[مراجعة Label Studio](/ar/power-local-llm/label-studio-review): وسم ذاتي الاستضافة لبيانات متنوعة.",
          "[مراجعة Labelme](/ar/power-local-llm/labelme-review): وسم الصور على سطح المكتب.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "heroImage": "/images/cvat-review-hero-ko.webp",
    "title": "CVAT 리뷰: 팀 라벨링용 커뮤니티 에디션",
    "seoTitle": "CVAT 리뷰: 팀 라벨링용 커뮤니티 에디션",
    "intro": "CVAT는 [CVAT.ai](https://www.cvat.ai)가 만든 이미지, 동영상, 오디오, 3D 포인트 클라우드용 오픈소스 어노테이션 플랫폼입니다. 무료 셀프 호스팅 버전은 CVAT Community라고 부릅니다. 이 리뷰는 공식 문서, GitHub 저장소, 2.87.0 버전 설정 파일, 가격 및 정책 페이지를 2026년 12월 25일에 읽고 작성했습니다.",
    "metaDescription": "CVAT Community는 이미지·비디오·오디오·3D를 팀이 라벨링하는 무료 MIT 자체 호스팅 도구입니다. 설치 방법과 제한을 정리했습니다.",
    "twitterDescription": "CVAT 리뷰: 무료 자체 호스팅 팀 라벨링. 설치 단계, 요구 사항, 자동 라벨링 범위.",
    "audience": "자체 서버에서 컴퓨터 비전 데이터를 라벨링하려 하며 무료판에 빠진 기능을 알아야 하는 팀과 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "CVAT 리뷰",
    "targetKeywords": [
      "CVAT 리뷰",
      "CVAT 셀프 호스팅",
      "CVAT Community Online 차이",
      "CVAT SAM 2",
      "CVAT 로컬 자동 라벨링",
      "CVAT Docker 설치",
      "CVAT 가격"
    ],
    "current_models_mentioned": [
      "SAM 2",
      "SAM 3",
      "YOLO v7"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**CVAT Community는 MIT 라이선스 무료 소프트웨어로, 직접 호스팅해 이미지·비디오·오디오·3D 포인트 클라우드를 팀이 라벨링하며 역할, 작업 배정, 검토를 지원합니다.** **README에 따르면 SAM 2·SAM 3 내장 자동 라벨링은 이 에디션에 없으므로, 직접 배포할 수 있는 모델로 충분한지 확인하세요.**",
    "quickAnswerTop": {
      "ko": {
        "question": "CVAT는 내 서버에서 이미지를 자동으로 라벨링할 수 있습니까?",
        "answer": "가능합니다. 서버리스 구성 요소를 추가하고 Nuclio 도구로 모델 함수를 배포하며, 결과는 사람이 확인하고 수정합니다. CVAT Community는 이미지·비디오·오디오·3D용 무료 팀 라벨링 서버입니다.",
        "bullets": [
          "Docker 컨테이너 묶음으로 실행되며 브라우저에서 사용합니다.",
          "이미지, 동영상, 오디오, 3D 포인트 클라우드를 다룹니다.",
          "외부 서비스 모델과 AI 에이전트는 무료판에서 제공되지 않습니다.",
          "서버를 운영하고 싶지 않다면 무료 요금제가 있는 호스팅 버전이 있습니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "CVAT란 무엇입니까?",
        "anchor": "what-is-cvat"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "CVAT Community 설정하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어·소프트웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "자동 라벨링",
        "anchor": "auto-labeling"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터와 개인정보",
        "anchor": "data-flow"
      },
      {
        "label": "에디션과 가격",
        "anchor": "editions"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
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
        "label": "함께 읽기",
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
            "text": "CVAT는 머신러닝용 시각·음성 데이터에 라벨을 붙이는 셀프 호스팅 웹 플랫폼입니다."
          },
          {
            "type": "plain-terms",
            "text": "컴퓨터나 서버에서 실행한 뒤 브라우저로 열고, 모델이 학습할 수 있도록 상자, 마스크, 시간 구간을 그립니다."
          }
        ],
        "items": [
          "라이선스와 가격: CVAT Community는 MIT 라이선스이며 무료이고, CVAT Online과 Enterprise는 상용입니다.",
          "유지 관리: 2.87.0은 2026년 12월 22일에 출시되었고 주 개발 브랜치에는 2026년 12월 29일까지 커밋이 있었습니다.",
          "팀 기능: 무료판에도 조직, 역할, 작업 할당, 검토 기능이 있습니다.",
          "개발사: CVAT.ai Corporation, 미국 델라웨어주 윌밍턴."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 CVAT를 직접 테스트하지 않았습니다. 이 리뷰는 공식 문서, 저장소, v2.87.0 설정 파일, 개발사의 가격·정책 페이지를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "CVAT 설치 전 확인할 점",
        "content": [
          "**먼저 모델 목록, 복제하는 버전, 보안 업데이트를 확인하십시오.**"
        ],
        "items": [
          "최신 분할 모델이 무료판에 없습니다([자동 라벨링](#auto-labeling) 참고).",
          "설치 단계에서 주의할 점: 기본 브랜치를 복제하면 정식 릴리스가 아닌 개발용 이미지가 실행됩니다([설치 방법](#get-it) 참고).",
          "알려진 문제: 2026년 10월부터 12월 사이에 [보안 권고](https://github.com/cvat-ai/cvat/security/advisories)가 공개되었고 일부는 높음 등급입니다. 최신 두 건은 2.87.0에서 수정되었으니 이 버전 이상을 사용하십시오.",
          "주의: 선택 모델 함수 일부는 별도 라이선스의 제3자 자원을 사용합니다(자주 묻는 질문 참고).",
          "대안: 텍스트도 라벨링한다면 [Label Studio](/ko/power-local-llm/label-studio-review), 한 사람이 데스크톱에서 이미지를 작업한다면 [Labelme](/ko/power-local-llm/labelme-review)."
        ]
      },
      "overview": {
        "id": "what-is-cvat",
        "title": "CVAT란 무엇입니까?",
        "content": [
          "**CVAT(Computer Vision Annotation Tool)는 데이터에 라벨을 붙이고 작업자를 관리하는 서버 애플리케이션입니다.** 프로젝트를 만들어 태스크와 작업으로 나누고, 배정하고, 결과를 검토합니다.",
          "[회사 소개 페이지](https://www.cvat.ai/about)에 따르면 Intel에서 시작해 2022년에 독립 회사 CVAT.ai가 되었습니다. 코드는 [GitHub](https://github.com/cvat-ai/cvat)에 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**CVAT Community에는 데스크톱 설치 프로그램이 없습니다. Git, Docker Engine, Docker Compose를 준비한 뒤 localhost 8080 포트에서 엽니다.**",
          "공식 [설치 가이드](https://docs.cvat.ai/docs/administration/community/basics/installation/)는 기본 브랜치인 develop을 복제합니다. 이 브랜치의 compose 파일은 CVAT_VERSION을 지정하지 않으면 dev 태그 이미지를 사용합니다. v2.87.0의 compose 파일은 기본값이 v2.87.0이므로 릴리스 태그에서 시작하면 피할 수 있습니다."
        ],
        "columns": [
          "방식",
          "받는 방법"
        ],
        "rows": [
          {
            "방식": "Docker Compose",
            "받는 방법": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)를 복제해 docker compose 실행"
          },
          {
            "방식": "Kubernetes",
            "받는 방법": "공식 문서의 Helm 가이드"
          },
          {
            "방식": "호스팅",
            "받는 방법": "[app.cvat.ai](https://app.cvat.ai)의 CVAT Online"
          },
          {
            "방식": "웹사이트",
            "받는 방법": "[cvat.ai](https://www.cvat.ai)"
          },
          {
            "방식": "개인정보 처리방침",
            "받는 방법": "[cvat.ai/privacy](https://www.cvat.ai/privacy)"
          },
          {
            "방식": "소스 코드",
            "받는 방법": "[cvat-ai/cvat](https://github.com/cvat-ai/cvat)"
          }
        ],
        "codeBlock": "git clone --branch v2.87.0 https://github.com/cvat-ai/cvat\ncd cvat\ndocker compose up -d\ndocker exec -it cvat_server bash -ic 'python3 ~/manage.py createsuperuser'",
        "codeLanguage": "bash",
        "note": "최신 릴리스는 2.87.0입니다. 명령의 마지막 줄은 관리자 계정을 만듭니다. 가이드는 Linux, WSL2를 쓰는 Windows 10, macOS를 다룹니다."
      },
      "setup": {
        "id": "setup",
        "title": "CVAT Community 설정하기",
        "numberedItems": [
          "Git, Docker Engine, Docker Compose와 설치 가이드가 지원하는 Google Chrome을 설치합니다.",
          "릴리스 태그를 복제합니다: `git clone --branch v2.87.0 https://github.com/cvat-ai/cvat` 후 `cd cvat`.",
          "다른 컴퓨터에서 접속하려면 먼저 `export CVAT_HOST=IP또는도메인`을 설정합니다.",
          "`docker compose up -d`로 컨테이너를 시작합니다.",
          "받기 섹션의 `createsuperuser` 명령으로 관리자 계정을 만듭니다.",
          "`localhost:8080`을 열고 첫 프로젝트를 만듭니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어·소프트웨어 요구 사항",
        "items": [
          "**소프트웨어:** Linux, WSL2를 쓰는 Windows 10, macOS의 Git, Docker Engine, Docker Compose.",
          "**RAM·GPU:** 서버 최소 사양은 명시되어 있지 않습니다.",
          "**디스크:** 여유 공간이 부족하면 상태 확인이 실패하며 기본값은 10% 이상입니다.",
          "**GPU 기능:** GPU 자동 라벨링에는 Nvidia Container Toolkit이 필요하고 GPU 메모리가 함수 수를 제한합니다.",
          "**브라우저:** 설치 가이드는 Chrome, README는 Firefox는 제약이 있고 Safari는 지원하지 않는다고 합니다."
        ]
      },
      "autoLabel": {
        "id": "auto-labeling",
        "title": "자동 라벨링: 무료판에 포함된 것",
        "content": [
          "**CVAT Community에서는 CVAT 옆에서 실행되는 작은 컨테이너인 Nuclio 함수로 모델을 추가합니다.** [AI 모델 페이지](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/)에 따르면 외부 서비스(Hugging Face, Roboflow) 함수와 CVAT AI 에이전트는 Online과 Enterprise에만 있습니다."
        ],
        "items": [
          "**클릭으로 마스크:** 저장소에 1세대 Segment Anything(SAM)과 Inside-Outside Guidance 함수가 있습니다.",
          "**객체 탐지:** 얼굴 탐지, Faster R-CNN, Mask R-CNN, RetinaNet, YOLO v7.",
          "**추적:** TransT. SAM 2 Tracker는 Online과 Enterprise용으로만 안내됩니다.",
          "**자체 모델:** 문서에 따르면 CVAT 인터페이스에 맞는 코드로 Nuclio 함수를 직접 만들 수 있습니다."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "[자동 어노테이션 설치 가이드](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/)는 Nuclio 대시보드에 인증이 없다고 경고합니다. 해당 포트를 인터넷에 열지 마십시오."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**팀 라벨링.** 프로젝트를 만들고 작업과 잡으로 나눠 배정한 뒤 검토로 보냅니다.",
          "**데이터 내보내기.** COCO, YOLO, Pascal VOC, KITTI 등 20가지 이상 형식으로 내보냅니다.",
          "**스크립트.** `cvat-sdk`나 `cvat-cli`로 Python이나 터미널에서 작업을 만듭니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**기본 브랜치 복제.** 개발 이미지가 실행됩니다. 릴리스 태그를 사용하세요.",
          "**`CVAT_HOST` 없이 다른 컴퓨터에서 접속.** 시작 전에 IP나 도메인을 설정하세요.",
          "**Safari 사용.** 지원되지 않습니다.",
          "**Nuclio 대시보드 노출.** 인증이 없습니다."
        ]
      },
      "privacy": {
        "id": "data-flow",
        "title": "데이터 흐름, 요구 사항, 개인정보",
        "content": [
          "**개발사에 따르면 CVAT Community는 전적으로 사용자의 인프라 안에서 실행되며 데이터가 밖으로 나가지 않습니다.**",
          "이벤트 로그와 [분석 대시보드](https://docs.cvat.ai/docs/administration/community/advanced/analytics/)는 사용자의 배포 환경 안에 있습니다. docs.cvat.ai에서 내용을 가져오는 소식 피드는 v2.87.0 설정에서 CVAT_NEWS_ENABLED를 지정하지 않으면 꺼져 있습니다.",
          "2025년 5월 21일에 갱신된 [개인정보 처리방침](https://www.cvat.ai/privacy)은 웹사이트와 CVAT Online에 적용됩니다."
        ]
      },
      "editions": {
        "id": "editions",
        "itemHeadings": true,
        "title": "에디션과 가격",
        "content": [
          "**무료판으로 어노테이션과 팀 작업이 가능하며, 유료 요금제는 최신 모델, 분석, 호스팅을 더합니다.**"
        ],
        "columns": [
          "에디션",
          "가격",
          "차이"
        ],
        "rows": [
          {
            "에디션": "Community",
            "가격": "무료, MIT",
            "차이": "셀프 호스팅"
          },
          {
            "에디션": "Online Free",
            "가격": "0달러",
            "차이": "호스팅, 사용 한도 있음"
          },
          {
            "에디션": "Online Solo",
            "가격": "월 33달러, 연간 23",
            "차이": "SAM 2·3, 분석"
          },
          {
            "에디션": "Online Team",
            "가격": "1인 33달러, 연간 23",
            "차이": "공유 작업공간, SSO, 최소 2석"
          },
          {
            "에디션": "Enterprise",
            "가격": "문의",
            "차이": "자체 서버, 지원, SSO"
          }
        ],
        "note": "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. [가격 페이지](https://www.cvat.ai/pricing/cvat-online)의 월 요금을 2026년 12월 25일에 확인했으며, 낮은 금액은 연간 결제 시의 월 요금입니다. README는 품질 관리 화면과 고급 프로젝트 분석도 유료 기능으로 안내합니다."
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "역할과 검토가 필요하고 데이터를 자체 서버에 두려는 **컴퓨터 비전 팀**.",
          "추적과 포인트 클라우드 도구를 한 시스템에서 쓰려는 **동영상·3D 작업자**.",
          "API로 라벨링을 자동화하는 **개발자**.",
          "**덜 맞는 경우:** 더블클릭 데스크톱 앱이나 유료 요금제 없이 내장 SAM 2를 원하는 경우."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Label Studio](/ko/power-local-llm/label-studio-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "Apache-2.0 / 유료 요금제",
            "주요 차이": "텍스트도 가능, 무료판 역할 없음"
          },
          {
            "앱": "[Labelme](/ko/power-local-llm/labelme-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "GPL-3.0 패키지, 유료 앱",
            "주요 차이": "데스크톱 이미지 주석"
          },
          {
            "앱": "[FiftyOne](/ko/power-local-llm/fiftyone-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "Apache-2.0 / 유료 등급",
            "주요 차이": "데이터셋 점검, CVAT 연동"
          }
        ],
        "note": "CVAT, Label Studio, Labelme는 어노테이션 도구이며 FiftyOne은 주로 데이터셋을 살펴보는 데 씁니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "CVAT는 어떤 내보내기 형식을 지원합니까?",
            "a": "README는 CVAT XML, COCO, YOLO, Pascal VOC, KITTI, MOT 등 20가지 이상을 안내합니다."
          },
          {
            "q": "Python으로 CVAT를 제어할 수 있습니까?",
            "a": "가능합니다. cvat-sdk와 cvat-cli는 pip로 설치하며 REST API도 있습니다."
          },
          {
            "q": "자동 라벨링에 GPU가 꼭 필요합니까?",
            "a": "반드시는 아닙니다. 가이드에 CPU 배포 스크립트가 있습니다. GPU 함수에는 Nvidia Container Toolkit이 필요하고 GPU 메모리가 개수를 제한합니다."
          },
          {
            "q": "저장소 전체가 MIT 라이선스입니까?",
            "a": "핵심은 MIT입니다. README에 따르면 /serverless의 함수는 비상업용을 포함한 다른 라이선스의 자원을 사용할 수 있습니다."
          },
          {
            "q": "Safari에서 사용할 수 있습니까?",
            "a": "README에 따르면 Safari는 지원하지 않으며 CVAT는 주로 Chrome과 Edge로 시험합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "CVAT Community는 활발히 유지보수되는 팀용 MIT 라이선스 어노테이션 서버입니다. 자체 하드웨어에서 역할과 검토 기능을 원하고 직접 배포하는 모델로 충분하다면 적합합니다. SAM 2가 꼭 필요하면 CVAT Online이나 Enterprise 가격을 먼저 확인하고, 직접 설치할 때는 릴리스 태그에서 시작하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[CVAT README](https://github.com/cvat-ai/cvat#readme)와 [릴리스](https://github.com/cvat-ai/cvat/releases): 기능, 에디션, 설치 단계, 버전. 2026년 12월 25일 확인.",
          "[설치 가이드](https://docs.cvat.ai/docs/administration/community/basics/installation/), [자동 어노테이션 설정](https://docs.cvat.ai/docs/administration/community/advanced/installation_automatic_annotation/), [AI 모델 페이지](https://docs.cvat.ai/docs/annotation/auto-annotation/ai-models/).",
          "[v2.87.0 compose 파일](https://github.com/cvat-ai/cvat/blob/v2.87.0/docker-compose.yml)과 [소식 피드 설정](https://github.com/cvat-ai/cvat/blob/v2.87.0/cvat/apps/growth/default_settings.py).",
          "[보안 권고](https://github.com/cvat-ai/cvat/security/advisories)와 [분석 가이드](https://docs.cvat.ai/docs/administration/community/advanced/analytics/).",
          "[가격](https://www.cvat.ai/pricing/cvat-online), [개인정보 처리방침](https://www.cvat.ai/privacy), [서비스 약관](https://www.cvat.ai/terms-of-service), [회사 소개](https://www.cvat.ai/about)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[FiftyOne 리뷰](/ko/power-local-llm/fiftyone-review): 라벨링한 데이터셋 점검과 정리.",
          "[Label Studio 리뷰](/ko/power-local-llm/label-studio-review): 다양한 데이터를 위한 셀프 호스팅 라벨링.",
          "[Labelme 리뷰](/ko/power-local-llm/labelme-review): 데스크톱 이미지 주석.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
