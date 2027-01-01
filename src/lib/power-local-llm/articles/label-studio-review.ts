// Label Studio Review: self-hosted data labeling and the local-model block
// Slug: label-studio-review
// Companion to: labelme-review, kiln-review, llama-factory-review
// Sources (all read 2026-12-25, no hands-on testing): labelstud.io guides (install, ml, security, signup, edition comparison), GitHub repository,
// README, releases 1.23.1 and 1.23.2, security advisories, tagged 1.23.2 source, ML backend examples, HumanSignal pricing, privacy policy and customer agreement.
// No founder-review badge. Last upstream update 2026-12-22 (last substantive commit; release 1.23.2 on 2026-09-29) => no stale warning.
// USD prices are vendor-billed SaaS prices (Starter Cloud); non-EN blocks carry the fallback note.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    originalSource: "https://labelstud.io",
    nugget: {
      angle: "one free tool for five data types",
      fact: "The Apache-2.0 Community Edition labels audio, text, images, video and time series on your own server.",
      sourceUrl: "https://github.com/HumanSignal/label-studio",
      readDate: "2027-01-01"
    },
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-en.webp",
    title: "Label Studio Review: One Free Tool for Five Data Types",
    seoTitle: "Label Studio Review: One Free Tool for Five Data Types",
    intro: "Label Studio is an open-source, self-hosted data labeling web app from [HumanSignal](https://labelstud.io), used to annotate images, text, audio, video and time series for machine learning. It can ask a model for draft labels through a separate server, the ML backend.",
    metaDescription: "Label Studio’s free Community Edition labels images, text, audio, video and time series on your own server. Setup, hardware, local models and fixes.",
    twitterDescription: "Label Studio review: one free, self-hosted tool for images, text, audio, video and time series, with setup steps, local model connection and common fixes.",
    audience: "People who want to label training data on their own computer or server, and want to know what to set before connecting a local model.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Label Studio review",
    targetKeywords: [
      "label studio review",
      "label studio local llm",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio self-hosted",
      "label studio telemetry",
      "label studio community vs enterprise"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**One free, self-hosted app labels images, text, audio, video and time series: Label Studio’s Apache-2.0 Community Edition runs on your own machine.** For local pre-labeling, note that since 1.23.1 it blocks model servers on localhost or a private network until you set ML_BLOCK_LOCAL_IP=false.",
    quickAnswerTop: {
      en: {
        question: "Can Label Studio pre-label data with a local AI model?",
        answer: "Yes, through an ML backend: a separate server that runs the model and returns draft labels for a person to check. The same free app covers images, text, audio, video and time series; you run the example backends yourself.",
        bullets: [
          "Install with pip, a single Docker command or Homebrew, then use it in the browser.",
          "The maker asks for at least 8 GB of RAM and recommends 16 GB.",
          "Exports include JSON, COCO and Pascal VOC.",
          "Draft labels can also be imported as a file, without any model server."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Label Studio?",
        anchor: "what-is-label-studio"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Label Studio",
        anchor: "setup"
      },
      {
        label: "Requirements",
        anchor: "requirements"
      },
      {
        label: "Connecting a Local Model",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "data-flow"
      },
      {
        label: "Editions and Price",
        anchor: "editions"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "When It Is Not a Good Fit",
        anchor: "who-should-not-use"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studio is an open-source web app you host yourself to label data for machine learning."
          },
          {
            type: "plain-terms",
            text: "You start it on your computer, open it in the browser, and mark up pictures, text or sound so that a model can learn from them."
          }
        ],
        items: [
          "License and price: the Community Edition is Apache-2.0 and free; the paid editions are Starter Cloud and Enterprise.",
          "Maintenance: version 1.23.2 was released on 29 September 2026 and the repository had a code fix on 22 December 2026.",
          "Teams: the Community Edition has no user roles.",
          "Maker: HumanSignal, Inc., San Francisco."
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on documentation and source code read on 25 December 2026. PromptQuorum has not installed, run or benchmarked Label Studio."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Label Studio",
        content: "**Check three defaults before real data goes in: the local-network block, the reporting switches and the version you install.**",
        items: [
          "What a quick install does not show: a model server on your own machine is refused until you change a setting (see [Connecting a Local Model](#local-models)).",
          "Known problem: the project published [security advisories](https://github.com/HumanSignal/label-studio/security/advisories) in late September, one rated critical (stored cross-site scripting), with fixes in 1.23.1 and 1.23.2. Run 1.23.2 or later.",
          "Be careful: per the security guide and the 1.23.2 source code, usage statistics and error reports are on by default (see [Data Flow and Privacy](#data-flow)).",
          "Alternatives: [Labelme](/power-local-llm/labelme-review) for one person annotating images on a desktop; Label Studio fits when you need several data types in one place."
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "What Is Label Studio?",
        content: [
          "**Label Studio is a data labeling tool that runs as a web server: you define a labeling screen, import files and mark them up.** Its README lists audio, text, images, video, HTML and time series, with import from files or cloud storage and a REST API.",
          "Screens are configured with templates or your own XML-based setup, and one instance can hold several projects and several user accounts. The code is on [GitHub](https://github.com/HumanSignal/label-studio)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Label Studio has no desktop installer: you install it as a package or container and open it at localhost port 8080.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "pip",
            "How to get it": "pip install label-studio, then run label-studio"
          },
          {
            Option: "Docker",
            "How to get it": "[heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio) image, one docker run command"
          },
          {
            Option: "Homebrew",
            "How to get it": "brew install humansignal/tap/label-studio"
          },
          {
            Option: "Hosted",
            "How to get it": "Starter Cloud trial via [HumanSignal pricing](https://humansignal.com/pricing/)"
          },
          {
            Option: "Website",
            "How to get it": "[labelstud.io](https://labelstud.io)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            Option: "Source code",
            "How to get it": "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "Version 1.23.2 is the latest tagged release; its downloads are a Python wheel and a source archive. Anyone upgrading a pip install should read its [release notes](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2): older versions saved a secret key in a file other local users could read, and the notes say to replace it."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Label Studio",
        content: [
          "**Install, create an account, then build one project.**"
        ],
        numberedItems: [
          "Install with `pip install label-studio` (Python 3.10 or later), or run `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`.",
          "With pip, start the server with `label-studio`; decide on the reporting variables first (see [Data Flow and Privacy](#data-flow)).",
          "Open `http://localhost:8080` and sign up.",
          "Create a project, import your files and pick a labeling template or write your own setup.",
          "Label a few tasks, then export them and check the file in your training code."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**Plan for 8 GB of RAM at the least and disk space that grows with your data.**"
        ],
        columns: [
          "Item",
          "What the sources say"
        ],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "Linux, Windows or macOS"
          },
          {
            Item: "Memory",
            "What the sources say": "8 GB minimum, 16 GB recommended"
          },
          {
            Item: "Disk",
            "What the sources say": "2.3 GB per 1M tasks (SQLite); 50 GB for production"
          },
          {
            Item: "Python",
            "What the sources say": "3.10 or later (README and PyPI)"
          },
          {
            Item: "Database",
            "What the sources say": "SQLite 3.35+ or PostgreSQL 14+"
          },
          {
            Item: "Browser",
            "What the sources say": "Tested with the latest Google Chrome"
          }
        ],
        note: "The installation guide still names Python 3.6 and 3.8 in places; follow the 3.10 requirement of the package. No GPU requirement is stated for Label Studio itself; a model backend has its own needs."
      },
      localModels: {
        id: "local-models",
        title: "Connecting a Local Model",
        content: [
          "**Since release 1.23.1, ML_BLOCK_LOCAL_IP is true by default, so an ML backend on localhost or a private network is blocked.** The [1.23.1 release notes](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1) say to set it to false, or to adjust the blocked address ranges, if your backend runs locally.",
          "The [ML integration guide](https://labelstud.io/guide/ml) still shows http://localhost:9090 as the example backend address, and we found no mention of the setting on that page. For a pip install on macOS or Linux, the variable can be set when you start the server:"
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**Language models.** The [llm_interactive example](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive) accepts OpenAI, Azure or [Ollama](/power-local-llm/ollama-review) as provider; choose Ollama to keep prompts on your own hardware.",
          "**Image segmentation.** A SAM 2 example exists; its README, in a note dated August 2024, says SAM 2 runs only on a GPU.",
          "**Other examples.** The [backend repository](https://github.com/HumanSignal/label-studio-ml-backend) also lists OCR, speech recognition, object detection and named-entity models, most started with Docker Compose."
        ],
        callouts: [
          {
            type: "warning",
            text: "Turning the block off removes a protection against server-side request forgery. Do it only where you trust every user who can add a model address."
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Usage Examples",
        content: [
          "**Typical jobs in the free edition:**"
        ],
        items: [
          "**Mixed data in one place:** text, image, audio, video and time-series projects on one server.",
          "**Import draft labels:** load fixed pre-annotations as data, without any model server.",
          "**Live pre-labeling:** connect an ML backend and correct its suggestions.",
          "**Export:** JSON, CSV, COCO, YOLO, Pascal VOC XML, CoNLL2003 and spaCy are among the documented formats."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        content: [
          "**These come from the documentation’s troubleshooting and start pages.**"
        ],
        items: [
          "**Port 8080 already taken.** Start with `label-studio start --port 9001`.",
          "**Blank project page.** A host set without `http://` or `https://` can cause it.",
          "**ML backend shows as Disconnected.** Check it with `curl -X GET http://localhost:9090/health` and read its logs.",
          "**Predictions not visible.** Enable “Use predictions to pre-label tasks” under Settings, Annotation.",
          "**Backend cannot read your files.** The assets must be reachable by URL from the backend."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Data Flow and Privacy",
        content: [
          "**Your projects and files are stored on the machine or server that runs Label Studio, but the open-source build also reports outward by default.**",
          "The [security guide](https://labelstud.io/guide/security) says it collects usage statistics such as page visits, number of annotations and data types used in your labeling setups. Setting COLLECT_ANALYTICS to False turns this off.",
          "Separately, the settings file in the 1.23.2 source carries a default [Sentry](https://sentry.io) address for error reports from the server and the browser, with the send_default_pii option on, which lets Sentry's library attach user-related request data. In the code we read, an empty SENTRY_DSN and FRONTEND_SENTRY_DSN leaves it unset. The server also checks PyPI for a newer version unless LATEST_VERSION_CHECK is false."
        ],
        callouts: [
          {
            type: "note",
            text: "HumanSignal's privacy policy, dated 27 August 2019, names error-reporting providers among its service providers."
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "Editions and Price",
        content: [
          "**The free Community Edition covers labeling; team management is what the paid editions add.**"
        ],
        columns: [
          "Edition",
          "Price",
          "What differs"
        ],
        rows: [
          {
            Edition: "Community",
            Price: "Free, Apache-2.0",
            "What differs": "No roles, task assignment or review workflow"
          },
          {
            Edition: "Starter Cloud",
            Price: "From $99 a month",
            "What differs": "Hosted; roles, assignment; up to 12 users"
          },
          {
            Edition: "Enterprise",
            Price: "On request",
            "What differs": "Adds SSO, activity logs, dashboards"
          }
        ],
        note: "The pricing page lists Starter Cloud at $99 per month plus $49 per month for each additional user, read on 25 December 2026. The [edition comparison](https://labelstud.io/guide/label_studio_compare) also marks built-in LLM pre-labeling as a paid feature; the ML backend route is available in all three."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers and data scientists** who are comfortable with a terminal or Docker and want one tool for several data types.",
          "**Small projects** where everyone may see everything.",
          "**Teams that keep data in-house** and will set the reporting variables before importing it."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "When It Is Not a Good Fit",
        items: [
          "**You want a double-click desktop app.** Label Studio runs as a web server that you start with pip, Docker or Homebrew.",
          "**You need roles or review queues for free.** The Community Edition has neither.",
          "**Your data must not trigger any outbound report.** Set the reporting variables before you import anything."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[Labelme](/power-local-llm/labelme-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "GPL-3.0 package; paid app",
            "Key difference": "Desktop image annotation for one user"
          },
          {
            App: "[Kiln](/power-local-llm/kiln-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free app; MIT library",
            "Key difference": "Evals and synthetic data for LLMs"
          },
          {
            App: "[LLaMA-Factory](/power-local-llm/llama-factory-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Fine-tunes models once data is labeled"
          }
        ],
        note: "Only Labelme is an annotation tool like Label Studio; the other two cover neighbouring steps."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need a model server to use pre-annotations?",
            a: "No. The documentation says that if you only want to load fixed pre-annotations, you can import them as data instead of running an ML backend."
          },
          {
            q: "Can I install it on a machine without internet access?",
            a: "The installation guide describes saving the Docker image on a connected computer, copying the archive across and loading it on the offline one."
          },
          {
            q: "Can several people label in the free edition?",
            a: "Yes. Accounts are stored on your server. Set LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK to true if only invited people should be able to register."
          },
          {
            q: "Does the free edition train a model automatically while I label?",
            a: "The guide says automated active learning loops are an Enterprise feature; in the Community Edition you sort tasks and fetch predictions by hand."
          },
          {
            q: "Where do I report a problem?",
            a: "The documentation points to GitHub issues and the community Slack; a support portal comes with the paid editions."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Label Studio is a mature, actively maintained choice for labeling mixed data on your own server, with a free edition under Apache-2.0. Before using it with sensitive data or a local model, run 1.23.2 or later, decide on the reporting variables, and set the local-network option knowingly. Teams that need roles or review queues should price the paid editions first."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Label Studio website](https://labelstud.io) and [installation guide](https://labelstud.io/guide/install.html) — install routes and requirements, read 25 December 2026.",
          "[GitHub repository](https://github.com/HumanSignal/label-studio) — README, license, releases 1.23.1 and 1.23.2, security advisories and tagged source code.",
          "[ML integration guide](https://labelstud.io/guide/ml) and [ML backend examples](https://github.com/HumanSignal/label-studio-ml-backend) — model connection.",
          "[Security guide](https://labelstud.io/guide/security), [signup guide](https://labelstud.io/guide/signup) and [edition comparison](https://labelstud.io/guide/label_studio_compare).",
          "[HumanSignal pricing](https://humansignal.com/pricing/), [privacy policy](https://humansignal.com/legal/privacy-policy) and [customer agreement](https://humansignal.com/legal/customer-agreement) — prices, data handling and company address.",
          "[Troubleshooting](https://labelstud.io/guide/troubleshooting), [start options](https://labelstud.io/guide/start) and [export formats](https://labelstud.io/guide/export) — setup, ports and fixes."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Labelme Review](/power-local-llm/labelme-review) — desktop image annotation with offline AI drafting.",
          "[Kiln Review](/power-local-llm/kiln-review) — evals and synthetic data on your own computer.",
          "[LLaMA-Factory Review](/power-local-llm/llama-factory-review) — fine-tuning after labeling.",
          "[Ollama Review](/power-local-llm/ollama-review) — a local model runner that the LLM backend example can use.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      author: authorRef(),
      headline: "Label Studio Review: One Free Tool for Five Data Types",
      description: "Label Studio’s free Community Edition labels images, text, audio, video and time series on your own server. Setup, hardware, local models and fixes.",
      url: "https://www.promptquorum.com/power-local-llm/label-studio-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Developers and data scientists labeling training data"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Label Studio",
          url: "https://labelstud.io",
          softwareVersion: "1.23.2",
          operatingSystem: "macOS, Windows, Linux",
          applicationCategory: "DeveloperApplication",
          license: "https://www.apache.org/licenses/LICENSE-2.0"
        },
        {
          "@type": "Thing",
          name: "Data labeling"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/label-studio-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Label Studio Review",
          item: "https://www.promptquorum.com/power-local-llm/label-studio-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-de.webp",
    title: "Label-Studio-Rezension: ein Tool für fünf Datentypen",
    seoTitle: "Label-Studio-Rezension: kostenlos für fünf Datentypen",
    intro: "Label Studio ist eine quelloffene, selbst gehostete Web-App zum Daten-Labeling von [HumanSignal](https://labelstud.io), mit der Sie Bilder, Text, Audio, Video und Zeitreihen für maschinelles Lernen annotieren. Über einen separaten Server, das ML-Backend, kann sie ein Modell um Label-Entwürfe bitten.",
    metaDescription: "Die kostenlose Community Edition von Label Studio labelt Bilder, Text, Audio, Video und Zeitreihen auf eigenem Server. Einrichtung und Fehlerhilfe.",
    twitterDescription: "Label-Studio-Rezension: ein kostenloses, selbst gehostetes Tool für Bilder, Text, Audio, Video und Zeitreihen, mit Einrichtung und lokalen Modellen.",
    audience: "Menschen, die Trainingsdaten auf dem eigenen Rechner oder Server labeln und wissen wollen, was vor dem Anschluss eines lokalen Modells einzustellen ist.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Label Studio Test",
    targetKeywords: [
      "label studio test",
      "label studio lokale ki",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio selbst hosten",
      "label studio telemetrie",
      "label studio community vs enterprise"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Eine kostenlose, selbst gehostete App labelt Bilder, Text, Audio, Video und Zeitreihen: Die Community Edition von Label Studio (Apache-2.0) läuft auf Ihrem eigenen Rechner.** Für lokales Vorlabeln gilt: Seit 1.23.1 werden Modellserver auf localhost oder im privaten Netz blockiert, bis Sie ML_BLOCK_LOCAL_IP=false setzen.",
    quickAnswerTop: {
      de: {
        question: "Kann Label Studio Daten mit einer lokalen KI vorlabeln?",
        answer: "Ja, über ein ML-Backend: einen separaten Server, der das Modell ausführt und Label-Entwürfe zur Prüfung zurückgibt. Dieselbe kostenlose App deckt Bilder, Text, Audio, Video und Zeitreihen ab; die Beispiel-Backends betreiben Sie selbst.",
        bullets: [
          "Installation mit pip, einem einzigen Docker-Befehl oder Homebrew; bedient wird es im Browser.",
          "Der Hersteller verlangt mindestens 8 GB RAM und empfiehlt 16 GB.",
          "Exportiert wird unter anderem als JSON, COCO und Pascal VOC.",
          "Label-Entwürfe lassen sich auch als Datei importieren, ganz ohne Modellserver."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Label Studio?",
        anchor: "what-is-label-studio"
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it"
      },
      {
        label: "Label Studio einrichten",
        anchor: "setup"
      },
      {
        label: "Anforderungen",
        anchor: "requirements"
      },
      {
        label: "Ein lokales Modell anschließen",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "data-flow"
      },
      {
        label: "Editionen und Preis",
        anchor: "editions"
      },
      {
        label: "Für wen es sich eignet",
        anchor: "who-should-use"
      },
      {
        label: "Wann es nicht passt",
        anchor: "who-should-not-use"
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studio ist eine quelloffene Web-App, die Sie selbst hosten, um Daten für maschinelles Lernen zu labeln."
          },
          {
            type: "plain-terms",
            text: "Sie starten es auf Ihrem Computer, öffnen es im Browser und markieren Bilder, Texte oder Töne, damit ein Modell daraus lernen kann."
          }
        ],
        items: [
          "Lizenz und Preis: Die Community Edition steht unter Apache-2.0 und ist kostenlos; bezahlt sind Starter Cloud und Enterprise.",
          "Pflege: Version 1.23.2 erschien am 29. September 2026, und das Repository hatte am 22. Dezember 2026 einen Code-Fix.",
          "Teams: Die Community Edition kennt keine Benutzerrollen.",
          "Hersteller: HumanSignal, Inc., San Francisco."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension beruht auf Dokumentation und Quellcode, gelesen am 25. Dezember 2026. PromptQuorum hat Label Studio weder installiert noch ausgeführt oder gemessen."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Label Studio installieren",
        content: "**Prüfen Sie drei Voreinstellungen, bevor echte Daten hineinkommen: die Sperre für das lokale Netz, die Meldeschalter und die installierte Version.**",
        items: [
          "Was die schnelle Installation nicht zeigt: Ein Modellserver auf Ihrem eigenen Rechner wird abgelehnt, bis Sie eine Einstellung ändern (siehe [Ein lokales Modell anschließen](#local-models)).",
          "Bekanntes Problem: Das Projekt hat Ende September [Sicherheitshinweise](https://github.com/HumanSignal/label-studio/security/advisories) veröffentlicht, einen davon als kritisch eingestuft (gespeichertes Cross-Site-Scripting), mit Korrekturen in 1.23.1 und 1.23.2. Nutzen Sie 1.23.2 oder neuer.",
          "Vorsicht: Laut Sicherheitsanleitung und Quellcode 1.23.2 sind Nutzungsstatistik und Fehlerberichte ab Werk eingeschaltet (siehe [Datenfluss und Datenschutz](#data-flow)).",
          "Alternativen: [Labelme](/de/power-local-llm/labelme-review), wenn eine Person am Desktop Bilder annotiert; Label Studio passt, wenn Sie mehrere Datenarten an einem Ort brauchen."
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "Was ist Label Studio?",
        content: [
          "**Label Studio ist ein Werkzeug zum Daten-Labeling, das als Webserver läuft: Sie legen eine Label-Oberfläche fest, importieren Dateien und markieren sie.** Die README nennt Audio, Text, Bilder, Video, HTML und Zeitreihen, mit Import aus Dateien oder Cloudspeicher und einer REST-API.",
          "Die Oberflächen werden mit Vorlagen oder einer eigenen XML-basierten Konfiguration eingerichtet, und eine Instanz fasst mehrere Projekte und Benutzerkonten. Der Code liegt auf [GitHub](https://github.com/HumanSignal/label-studio)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Label Studio hat keinen Desktop-Installer: Sie installieren es als Paket oder Container und öffnen es auf localhost, Port 8080.**"
        ],
        columns: [
          "Option",
          "Bezug"
        ],
        rows: [
          {
            Option: "pip",
            Bezug: "pip install label-studio, dann label-studio starten"
          },
          {
            Option: "Docker",
            Bezug: "Image [heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio), ein docker-run-Befehl"
          },
          {
            Option: "Homebrew",
            Bezug: "brew install humansignal/tap/label-studio"
          },
          {
            Option: "Gehostet",
            Bezug: "Starter-Cloud-Test über die [Preisseite](https://humansignal.com/pricing/)"
          },
          {
            Option: "Website",
            Bezug: "[labelstud.io](https://labelstud.io)"
          },
          {
            Option: "Datenschutzerklärung",
            Bezug: "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            Option: "Quellcode",
            Bezug: "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "Version 1.23.2 ist das neueste getaggte Release; zum Download stehen ein Python-Wheel und ein Quellarchiv. Wer eine pip-Installation aktualisiert, sollte die [Release Notes](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2) lesen: Ältere Versionen speicherten einen geheimen Schlüssel in einer Datei, die andere lokale Nutzer lesen konnten; laut Hinweisen sollte er ersetzt werden."
      },
      setup: {
        id: "setup",
        title: "Label Studio einrichten",
        content: [
          "**Installieren, Konto anlegen, dann ein Projekt aufbauen.**"
        ],
        numberedItems: [
          "Installieren Sie mit `pip install label-studio` (Python 3.10 oder neuer) oder starten Sie `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`.",
          "Bei pip starten Sie den Server mit `label-studio`; entscheiden Sie vorher über die Reporting-Variablen (siehe [Datenfluss und Datenschutz](#data-flow)).",
          "Öffnen Sie `http://localhost:8080` und registrieren Sie sich.",
          "Legen Sie ein Projekt an, importieren Sie Dateien und wählen Sie eine Vorlage oder schreiben Sie eine eigene Konfiguration.",
          "Labeln Sie einige Aufgaben, exportieren Sie sie und prüfen Sie die Datei in Ihrem Trainingscode."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**Rechnen Sie mit mindestens 8 GB RAM und Speicherplatz, der mit Ihren Daten wächst.**"
        ],
        columns: [
          "Punkt",
          "Angaben der Quellen"
        ],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Angaben der Quellen": "Linux, Windows oder macOS"
          },
          {
            Punkt: "Arbeitsspeicher",
            "Angaben der Quellen": "mindestens 8 GB, 16 GB empfohlen"
          },
          {
            Punkt: "Festplatte",
            "Angaben der Quellen": "2,3 GB je 1 Mio. Aufgaben (SQLite); 50 GB produktiv"
          },
          {
            Punkt: "Python",
            "Angaben der Quellen": "3.10 oder neuer (README und PyPI)"
          },
          {
            Punkt: "Datenbank",
            "Angaben der Quellen": "SQLite 3.35+ oder PostgreSQL 14+"
          },
          {
            Punkt: "Browser",
            "Angaben der Quellen": "Getestet mit aktuellem Google Chrome"
          }
        ],
        note: "Die Installationsanleitung nennt stellenweise noch Python 3.6 und 3.8; maßgeblich ist die Paketanforderung 3.10. Eine GPU wird für Label Studio selbst nicht verlangt; ein Modell-Backend hat eigene Anforderungen."
      },
      localModels: {
        id: "local-models",
        title: "Ein lokales Modell anschließen",
        content: [
          "**Seit Version 1.23.1 ist ML_BLOCK_LOCAL_IP standardmäßig true, ein ML-Backend auf localhost oder im privaten Netz wird also blockiert.** Die [Release Notes zu 1.23.1](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1) raten, den Wert auf false zu setzen oder die gesperrten Adressbereiche anzupassen, wenn Ihr Backend lokal läuft.",
          "Die [ML-Anleitung](https://labelstud.io/guide/ml) zeigt weiterhin http://localhost:9090 als Beispieladresse, und auf dieser Seite haben wir keinen Hinweis auf die Einstellung gefunden. Bei einer pip-Installation unter macOS oder Linux lässt sich die Variable beim Start setzen:"
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**Sprachmodelle.** Das [Beispiel llm_interactive](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive) akzeptiert OpenAI, Azure oder [Ollama](/de/power-local-llm/ollama-review) als Anbieter; mit Ollama bleiben die Prompts auf Ihrer Hardware.",
          "**Bildsegmentierung.** Es gibt ein SAM-2-Beispiel; laut README, in einem Hinweis vom August 2024, läuft SAM 2 nur auf einer GPU.",
          "**Weitere Beispiele.** Das [Backend-Repository](https://github.com/HumanSignal/label-studio-ml-backend) führt auch OCR, Spracherkennung, Objekterkennung und Entitätenerkennung auf, meist per Docker Compose gestartet."
        ],
        callouts: [
          {
            type: "warning",
            text: "Wer die Sperre abschaltet, entfernt einen Schutz gegen Server-Side Request Forgery. Tun Sie das nur, wenn Sie allen Nutzern vertrauen, die eine Modelladresse eintragen dürfen."
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Anwendungsbeispiele",
        content: [
          "**Typische Aufgaben in der kostenlosen Edition:**"
        ],
        items: [
          "**Gemischte Daten an einem Ort:** Projekte für Text, Bild, Audio, Video und Zeitreihen auf einem Server.",
          "**Label-Entwürfe importieren:** feste Vorannotationen als Daten laden, ohne Modellserver.",
          "**Live-Vorlabeln:** ein ML-Backend verbinden und seine Vorschläge korrigieren.",
          "**Export:** JSON, CSV, COCO, YOLO, Pascal VOC XML, CoNLL2003 und spaCy gehören zu den dokumentierten Formaten."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        content: [
          "**Diese Punkte stammen aus den Fehlerhinweisen und Startseiten der Doku.**"
        ],
        items: [
          "**Port 8080 ist belegt.** Mit `label-studio start --port 9001` starten.",
          "**Leere Projektseite.** Ein Host ohne `http://` oder `https://` kann die Ursache sein.",
          "**ML-Backend gilt als getrennt.** Mit `curl -X GET http://localhost:9090/health` prüfen und die Logs lesen.",
          "**Vorhersagen fehlen.** Unter Settings, Annotation „Use predictions to pre-label tasks“ aktivieren.",
          "**Das Backend kann Dateien nicht lesen.** Die Assets müssen für das Backend per URL erreichbar sein."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Projekte und Dateien liegen auf dem Rechner oder Server, der Label Studio ausführt, doch die Open-Source-Version meldet ab Werk auch nach außen.**",
          "Laut [Sicherheitsanleitung](https://labelstud.io/guide/security) werden Nutzungsstatistiken erhoben, etwa Seitenaufrufe, Zahl der Annotationen und in Ihren Konfigurationen verwendete Datenarten. COLLECT_ANALYTICS auf False schaltet das ab.",
          "Davon getrennt enthält die Einstellungsdatei im Quellcode 1.23.2 eine voreingestellte [Sentry](https://sentry.io)-Adresse für Fehlerberichte von Server und Browser, mit aktivierter Option send_default_pii, die der Sentry-Bibliothek erlaubt, nutzerbezogene Anfragedaten anzuhängen. Nach dem gelesenen Code bleibt sie bei leerem SENTRY_DSN und FRONTEND_SENTRY_DSN ungesetzt. Außerdem fragt der Server bei PyPI nach neuen Versionen, sofern LATEST_VERSION_CHECK nicht false ist."
        ],
        callouts: [
          {
            type: "note",
            text: "Die Datenschutzerklärung von HumanSignal, datiert auf den 27. August 2019, nennt Anbieter für Fehlerberichte unter den Dienstleistern."
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "Editionen und Preis",
        content: [
          "**Die kostenlose Community Edition deckt das Labeln ab; die Teamverwaltung ist das, was die Bezahleditionen hinzufügen.**"
        ],
        columns: [
          "Edition",
          "Preis",
          "Unterschied"
        ],
        rows: [
          {
            Edition: "Community",
            Preis: "Kostenlos, Apache-2.0",
            Unterschied: "Ohne Rollen, Zuweisung und Prüfablauf"
          },
          {
            Edition: "Starter Cloud",
            Preis: "ab 99 $ im Monat",
            Unterschied: "Gehostet; Rollen, Zuweisung; bis 12 Nutzer"
          },
          {
            Edition: "Enterprise",
            Preis: "auf Anfrage",
            Unterschied: "Zusätzlich SSO, Protokolle, Dashboards"
          }
        ],
        note: "Die Preisseite nennt für Starter Cloud 99 $ pro Monat plus 49 $ pro Monat je weiterem Nutzer, gelesen am 25. Dezember 2026. Preise in US-Dollar; die Preise in Deutschland können abweichen. Der [Editionsvergleich](https://labelstud.io/guide/label_studio_compare) führt auch das integrierte LLM-Vorlabeln als Bezahlfunktion; der Weg über ein ML-Backend steht in allen drei Editionen offen."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es sich eignet",
        items: [
          "**Entwickler und Data Scientists**, die mit Terminal oder Docker umgehen können und ein Werkzeug für mehrere Datenarten suchen.",
          "**Kleine Projekte**, in denen alle alles sehen dürfen.",
          "**Teams, die Daten im Haus halten** und die Meldevariablen vor dem Import setzen."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Wann es nicht passt",
        items: [
          "**Sie wollen eine Desktop-App per Doppelklick.** Label Studio läuft als Webserver, den Sie per pip, Docker oder Homebrew starten.",
          "**Sie brauchen kostenlos Rollen oder Prüfschlangen.** Die Community Edition hat beides nicht.",
          "**Ihre Daten dürfen keinerlei Meldung nach außen auslösen.** Setzen Sie die Reporting-Variablen, bevor Sie etwas importieren."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[Labelme](/de/power-local-llm/labelme-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "GPL-3.0-Paket; bezahlte App",
            "Wesentlicher Unterschied": "Desktop-Bildannotation für eine Person"
          },
          {
            App: "[Kiln](/de/power-local-llm/kiln-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Freie App; MIT-Bibliothek",
            "Wesentlicher Unterschied": "Evals und synthetische Daten für LLMs"
          },
          {
            App: "[LLaMA-Factory](/de/power-local-llm/llama-factory-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "Feintuning, sobald Daten gelabelt sind"
          }
        ],
        note: "Nur Labelme ist ein Annotationswerkzeug wie Label Studio; die anderen beiden decken benachbarte Schritte ab."
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Brauche ich für Vorannotationen einen Modellserver?",
            a: "Nein. Laut Dokumentation können Sie feste Vorannotationen auch als Daten importieren, statt ein ML-Backend zu betreiben."
          },
          {
            q: "Lässt es sich auf einem Rechner ohne Internet installieren?",
            a: "Die Installationsanleitung beschreibt, das Docker-Image auf einem verbundenen Rechner zu speichern, das Archiv zu übertragen und auf dem Offline-Rechner zu laden."
          },
          {
            q: "Können in der freien Edition mehrere Personen labeln?",
            a: "Ja. Die Konten liegen auf Ihrem Server. Setzen Sie LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK auf true, wenn sich nur Eingeladene registrieren sollen."
          },
          {
            q: "Trainiert die freie Edition beim Labeln automatisch ein Modell?",
            a: "Laut Anleitung sind automatische Active-Learning-Schleifen eine Enterprise-Funktion; in der Community Edition sortieren Sie Aufgaben und holen Vorhersagen manuell."
          },
          {
            q: "Wo melde ich ein Problem?",
            a: "Die Dokumentation verweist auf GitHub-Issues und den Community-Slack; ein Support-Portal gehört zu den Bezahleditionen."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Label Studio ist eine ausgereifte, aktiv gepflegte Wahl, um gemischte Daten auf dem eigenen Server zu labeln, mit einer kostenlosen Edition unter Apache-2.0. Bevor Sie es mit sensiblen Daten oder einem lokalen Modell nutzen, installieren Sie 1.23.2 oder neuer, entscheiden Sie über die Meldevariablen und setzen Sie die Option für das lokale Netz bewusst. Teams, die Rollen oder Prüfschlangen brauchen, sollten zuerst die Bezahleditionen kalkulieren."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Label-Studio-Website](https://labelstud.io) und [Installationsanleitung](https://labelstud.io/guide/install.html) — Installationswege und Anforderungen, gelesen am 25. Dezember 2026.",
          "[GitHub-Repository](https://github.com/HumanSignal/label-studio) — README, Lizenz, Releases 1.23.1 und 1.23.2, Sicherheitshinweise und getaggter Quellcode.",
          "[ML-Anleitung](https://labelstud.io/guide/ml) und [ML-Backend-Beispiele](https://github.com/HumanSignal/label-studio-ml-backend) — Anbindung von Modellen.",
          "[Sicherheitsanleitung](https://labelstud.io/guide/security), [Registrierungsanleitung](https://labelstud.io/guide/signup) und [Editionsvergleich](https://labelstud.io/guide/label_studio_compare).",
          "[Preisseite](https://humansignal.com/pricing/), [Datenschutzerklärung](https://humansignal.com/legal/privacy-policy) und [Kundenvertrag](https://humansignal.com/legal/customer-agreement) — Preise, Datenumgang und Firmenanschrift.",
          "[Troubleshooting](https://labelstud.io/guide/troubleshooting), [Startoptionen](https://labelstud.io/guide/start) und [Exportformate](https://labelstud.io/guide/export) — Einrichtung, Ports und Lösungen."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[Labelme-Test](/de/power-local-llm/labelme-review) — Desktop-Bildannotation mit Offline-KI-Entwürfen.",
          "[Kiln-Test](/de/power-local-llm/kiln-review) — Evals und synthetische Daten auf dem eigenen Rechner.",
          "[LLaMA-Factory-Test](/de/power-local-llm/llama-factory-review) — Feintuning nach dem Labeln.",
          "[Ollama-Test](/de/power-local-llm/ollama-review) — ein lokaler Modell-Runner, den das LLM-Backend-Beispiel nutzen kann.",
          "[Verzeichnis lokaler KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-fr.webp",
    title: "Avis Label Studio : un outil gratuit, cinq types de données",
    seoTitle: "Avis Label Studio : gratuit pour cinq types de données",
    intro: "Label Studio est une application web d'annotation de données, open source et auto-hébergée, de [HumanSignal](https://labelstud.io), pour annoter images, texte, audio, vidéo et séries temporelles destinés à l'apprentissage automatique. Elle peut demander des brouillons d'étiquettes à un modèle via un serveur séparé, le backend ML.",
    metaDescription: "L’édition Community gratuite de Label Studio annote images, texte, audio, vidéo et séries temporelles sur votre serveur. Installation et dépannage.",
    twitterDescription: "Avis Label Studio : un outil gratuit et auto-hébergé pour images, texte, audio, vidéo et séries temporelles, avec installation et modèles locaux.",
    audience: "Les personnes qui annotent des données d'entraînement sur leur ordinateur ou serveur et veulent savoir quoi régler avant de brancher un modèle local.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test Label Studio",
    targetKeywords: [
      "test label studio",
      "label studio ia locale",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio auto-hébergé",
      "label studio télémétrie",
      "label studio community ou enterprise"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Une application gratuite et auto-hébergée annote images, texte, audio, vidéo et séries temporelles : l’édition Community de Label Studio (Apache-2.0) tourne sur votre machine.** Pour la préannotation locale, sachez que depuis la 1.23.1 elle bloque les serveurs de modèle sur localhost ou un réseau privé tant que vous ne définissez pas ML_BLOCK_LOCAL_IP=false.",
    quickAnswerTop: {
      fr: {
        question: "Label Studio peut-il préannoter avec une IA locale ?",
        answer: "Oui, via un backend ML : un serveur séparé qui exécute le modèle et renvoie des étiquettes provisoires à vérifier. La même application gratuite couvre images, texte, audio, vidéo et séries temporelles ; vous hébergez vous-même les backends d’exemple.",
        bullets: [
          "Installation avec pip, une seule commande Docker ou Homebrew, puis utilisation dans le navigateur.",
          "L'éditeur demande au moins 8 Go de RAM et en recommande 16.",
          "Les exports comprennent JSON, COCO et Pascal VOC.",
          "Des préannotations peuvent aussi être importées en fichier, sans serveur de modèle."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d'installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce que Label Studio ?",
        anchor: "what-is-label-studio"
      },
      {
        label: "Où l'obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer et configurer Label Studio",
        anchor: "setup"
      },
      {
        label: "Configuration requise",
        anchor: "requirements"
      },
      {
        label: "Brancher un modèle local",
        anchor: "local-models"
      },
      {
        label: "Exemples d’utilisation",
        anchor: "usage"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et vie privée",
        anchor: "data-flow"
      },
      {
        label: "Éditions et prix",
        anchor: "editions"
      },
      {
        label: "À qui il convient",
        anchor: "who-should-use"
      },
      {
        label: "Quand il ne convient pas",
        anchor: "who-should-not-use"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Pour aller plus loin",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studio est une application web open source que vous hébergez pour annoter des données d'apprentissage automatique."
          },
          {
            type: "plain-terms",
            text: "Vous le lancez sur votre ordinateur, l'ouvrez dans le navigateur et marquez images, textes ou sons pour qu'un modèle puisse en apprendre."
          }
        ],
        items: [
          "Licence et prix : la Community Edition est sous Apache-2.0 et gratuite ; les éditions payantes sont Starter Cloud et Enterprise.",
          "Maintenance : la version 1.23.2 est sortie le 29 septembre 2026 et le dépôt a reçu un correctif le 22 décembre 2026.",
          "Équipes : la Community Edition n'a pas de rôles utilisateur.",
          "Éditeur : HumanSignal, Inc., San Francisco."
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis repose sur la documentation et le code source consultés le 25 décembre 2026. PromptQuorum n'a ni installé, ni exécuté, ni mesuré Label Studio."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer Label Studio",
        content: "**Vérifiez trois réglages par défaut avant d'y mettre de vraies données : le blocage du réseau local, les remontées d'informations et la version installée.**",
        items: [
          "Ce qu'une installation rapide ne montre pas : un serveur de modèle sur votre machine est refusé tant qu'un réglage n'est pas modifié (voir [Brancher un modèle local](#local-models)).",
          "Problème connu : le projet a publié fin septembre des [avis de sécurité](https://github.com/HumanSignal/label-studio/security/advisories), dont un classé critique (cross-site scripting stocké), corrigés en 1.23.1 et 1.23.2. Utilisez la 1.23.2 ou plus récente.",
          "Prudence : selon le guide de sécurité et le code 1.23.2, statistiques d'usage et rapports d'erreurs sont activés d'origine (voir [Flux de données et vie privée](#data-flow)).",
          "Alternatives : [Labelme](/fr/power-local-llm/labelme-review) pour une personne qui annote des images sur ordinateur ; Label Studio convient quand plusieurs types de données doivent cohabiter."
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "Qu'est-ce que Label Studio ?",
        content: [
          "**Label Studio est un outil d'annotation qui fonctionne comme un serveur web : vous définissez un écran d'annotation, importez des fichiers et les marquez.** Le README cite l'audio, le texte, les images, la vidéo, le HTML et les séries temporelles, avec import depuis des fichiers ou un stockage cloud et une API REST.",
          "Les écrans se configurent avec des modèles prêts à l'emploi ou votre propre configuration XML, et une instance héberge plusieurs projets et comptes. Le code est sur [GitHub](https://github.com/HumanSignal/label-studio)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l'obtenir",
        content: [
          "**Label Studio n'a pas d'installateur de bureau : on l'installe comme paquet ou conteneur et on l'ouvre sur localhost, port 8080.**"
        ],
        columns: [
          "Option",
          "Obtention"
        ],
        rows: [
          {
            Option: "pip",
            Obtention: "pip install label-studio, puis lancer label-studio"
          },
          {
            Option: "Docker",
            Obtention: "Image [heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio), une commande docker run"
          },
          {
            Option: "Homebrew",
            Obtention: "brew install humansignal/tap/label-studio"
          },
          {
            Option: "Hébergé",
            Obtention: "Essai Starter Cloud via la [page des prix](https://humansignal.com/pricing/)"
          },
          {
            Option: "Site web",
            Obtention: "[labelstud.io](https://labelstud.io)"
          },
          {
            Option: "Politique de confidentialité",
            Obtention: "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            Option: "Code source",
            Obtention: "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "La version 1.23.2 est la dernière publiée ; elle propose un wheel Python et une archive source. Avant de mettre à jour une installation pip, lisez ses [notes de version](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2) : les anciennes versions enregistraient une clé secrète dans un fichier lisible par d'autres utilisateurs locaux, et les notes conseillent de la remplacer."
      },
      setup: {
        id: "setup",
        title: "Installer et configurer Label Studio",
        content: [
          "**Installez, créez un compte, puis montez un projet.**"
        ],
        numberedItems: [
          "Installez avec `pip install label-studio` (Python 3.10 ou plus) ou lancez `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`.",
          "Avec pip, démarrez le serveur avec `label-studio` ; décidez d’abord des variables de signalement (voir [Flux de données et confidentialité](#data-flow)).",
          "Ouvrez `http://localhost:8080` et inscrivez-vous.",
          "Créez un projet, importez vos fichiers et choisissez un modèle d’annotation ou écrivez le vôtre.",
          "Annotez quelques tâches, exportez-les et vérifiez le fichier dans votre code d’entraînement."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Configuration requise",
        content: [
          "**Comptez au moins 8 Go de RAM et un espace disque qui grandit avec vos données.**"
        ],
        columns: [
          "Élément",
          "Ce que disent les sources"
        ],
        rows: [
          {
            "Élément": "Système",
            "Ce que disent les sources": "Linux, Windows ou macOS"
          },
          {
            "Élément": "Mémoire",
            "Ce que disent les sources": "8 Go minimum, 16 Go recommandés"
          },
          {
            "Élément": "Disque",
            "Ce que disent les sources": "2,3 Go par million de tâches (SQLite) ; 50 Go en prod."
          },
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.10 ou plus (README et PyPI)"
          },
          {
            "Élément": "Base de données",
            "Ce que disent les sources": "SQLite 3.35+ ou PostgreSQL 14+"
          },
          {
            "Élément": "Navigateur",
            "Ce que disent les sources": "Testé avec la dernière version de Google Chrome"
          }
        ],
        note: "Le guide d'installation cite encore par endroits Python 3.6 et 3.8 ; suivez l'exigence 3.10 du paquet. Aucun GPU n'est demandé pour Label Studio lui-même ; un backend de modèle a ses propres besoins."
      },
      localModels: {
        id: "local-models",
        title: "Brancher un modèle local",
        content: [
          "**Depuis la version 1.23.1, ML_BLOCK_LOCAL_IP vaut true par défaut : un backend ML sur localhost ou un réseau privé est bloqué.** Les [notes de version 1.23.1](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1) indiquent de le passer à false, ou d'ajuster les plages d'adresses bloquées, si votre backend est local.",
          "Le [guide d'intégration ML](https://labelstud.io/guide/ml) montre toujours http://localhost:9090 comme adresse d'exemple, et nous n'avons trouvé aucune mention du réglage sur cette page. Avec pip sous macOS ou Linux, la variable peut être définie au lancement :"
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**Modèles de langage.** L'[exemple llm_interactive](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive) accepte OpenAI, Azure ou [Ollama](/fr/power-local-llm/ollama-review) comme fournisseur ; avec Ollama, les prompts restent sur votre matériel.",
          "**Segmentation d'images.** Un exemple SAM 2 existe ; son README indique, dans une note d'août 2024, que SAM 2 ne fonctionne que sur GPU.",
          "**Autres exemples.** Le [dépôt des backends](https://github.com/HumanSignal/label-studio-ml-backend) propose aussi OCR, reconnaissance vocale, détection d'objets et entités nommées, le plus souvent lancés avec Docker Compose."
        ],
        callouts: [
          {
            type: "warning",
            text: "Désactiver ce blocage retire une protection contre la falsification de requêtes côté serveur (SSRF). Ne le faites que si vous faites confiance à tous ceux qui peuvent ajouter une adresse de modèle."
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemples d’utilisation",
        content: [
          "**Usages courants de l’édition gratuite :**"
        ],
        items: [
          "**Données mêlées au même endroit :** projets texte, image, audio, vidéo et séries temporelles sur un serveur.",
          "**Importer des étiquettes provisoires :** chargez des préannotations fixes, sans serveur de modèle.",
          "**Préannotation en direct :** connectez un backend ML et corrigez ses propositions.",
          "**Export :** JSON, CSV, COCO, YOLO, Pascal VOC XML, CoNLL2003 et spaCy font partie des formats documentés."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        content: [
          "**Ces points viennent des pages de dépannage et de démarrage de la documentation.**"
        ],
        items: [
          "**Port 8080 déjà pris.** Démarrez avec `label-studio start --port 9001`.",
          "**Page de projet blanche.** Un hôte indiqué sans `http://` ou `https://` peut en être la cause.",
          "**Backend ML « Disconnected ».** Vérifiez avec `curl -X GET http://localhost:9090/health` et lisez ses journaux.",
          "**Prédictions invisibles.** Activez « Use predictions to pre-label tasks » dans Settings, Annotation.",
          "**Le backend ne lit pas vos fichiers.** Les ressources doivent lui être accessibles par URL."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Flux de données et vie privée",
        content: [
          "**Vos projets et fichiers sont stockés sur la machine qui exécute Label Studio, mais la version open source envoie aussi des informations par défaut.**",
          "Le [guide de sécurité](https://labelstud.io/guide/security) indique la collecte de statistiques d'usage : visites de pages, nombre d'annotations, types de données de vos configurations. COLLECT_ANALYTICS à False la désactive.",
          "Séparément, le fichier de réglages du code 1.23.2 contient une adresse [Sentry](https://sentry.io) par défaut pour les rapports d'erreurs du serveur et du navigateur, avec l'option send_default_pii activée, qui autorise la bibliothèque Sentry à joindre des données de requête liées à l'utilisateur. D'après le code lu, des variables SENTRY_DSN et FRONTEND_SENTRY_DSN vides la laissent non définie. Le serveur vérifie aussi sur PyPI l'existence d'une nouvelle version, sauf si LATEST_VERSION_CHECK vaut false."
        ],
        callouts: [
          {
            type: "note",
            text: "La politique de confidentialité de HumanSignal, datée du 27 août 2019, cite des prestataires de rapports d'erreurs parmi ses fournisseurs de services."
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "Éditions et prix",
        content: [
          "**La Community Edition gratuite couvre l'annotation ; la gestion d'équipe est l'apport des éditions payantes.**"
        ],
        columns: [
          "Édition",
          "Prix",
          "Différences"
        ],
        rows: [
          {
            "Édition": "Community",
            Prix: "Gratuite, Apache-2.0",
            "Différences": "Ni rôles, ni attribution, ni relecture"
          },
          {
            "Édition": "Starter Cloud",
            Prix: "Dès 99 $ par mois",
            "Différences": "Hébergée ; rôles ; jusqu'à 12 utilisateurs"
          },
          {
            "Édition": "Enterprise",
            Prix: "Sur demande",
            "Différences": "Ajoute SSO, journaux, tableaux de bord"
          }
        ],
        note: "La page des prix indique pour Starter Cloud 99 $ par mois plus 49 $ par mois par utilisateur supplémentaire, lue le 25 décembre 2026. Prix en dollars US ; les prix en France peuvent varier. Le [comparatif des éditions](https://labelstud.io/guide/label_studio_compare) classe aussi la préannotation par LLM intégrée comme payante ; la voie du backend ML existe dans les trois."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui il convient",
        items: [
          "**Développeurs et data scientists** à l'aise avec le terminal ou Docker, qui veulent un seul outil pour plusieurs types de données.",
          "**Petits projets** où chacun peut tout voir.",
          "**Équipes qui gardent leurs données en interne** et règlent les variables de remontée avant l'import."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quand il ne convient pas",
        items: [
          "**Vous voulez une application de bureau en un double-clic.** Label Studio est un serveur web lancé avec pip, Docker ou Homebrew.",
          "**Il vous faut des rôles ou des files de relecture gratuits.** L’édition Community n’en a pas.",
          "**Vos données ne doivent déclencher aucun envoi.** Réglez les variables de signalement avant tout import."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[Labelme](/fr/power-local-llm/labelme-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Paquet GPL-3.0 ; app payante",
            "Différence principale": "Annotation d'images sur ordinateur, seul"
          },
          {
            Application: "[Kiln](/fr/power-local-llm/kiln-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "App gratuite ; bibliothèque MIT",
            "Différence principale": "Évaluations et données synthétiques pour LLM"
          },
          {
            Application: "[LLaMA-Factory](/fr/power-local-llm/llama-factory-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Affine les modèles une fois les données prêtes"
          }
        ],
        note: "Seul Labelme est un outil d'annotation comme Label Studio ; les deux autres couvrent des étapes voisines."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il un serveur de modèle pour des préannotations ?",
            a: "Non. La documentation indique que des préannotations fixes peuvent être importées comme données, sans exécuter de backend ML."
          },
          {
            q: "Peut-on l'installer sans accès à Internet ?",
            a: "Le guide d'installation décrit comment enregistrer l'image Docker sur un ordinateur connecté, copier l'archive et la charger sur la machine hors ligne."
          },
          {
            q: "Plusieurs personnes peuvent-elles annoter avec l'édition gratuite ?",
            a: "Oui. Les comptes sont stockés sur votre serveur. Mettez LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK à true pour n'autoriser que les invités à s'inscrire."
          },
          {
            q: "L'édition gratuite entraîne-t-elle un modèle automatiquement ?",
            a: "Selon le guide, les boucles d'apprentissage actif automatisées sont réservées à Enterprise ; en Community, vous triez les tâches et récupérez les prédictions à la main."
          },
          {
            q: "Où signaler un problème ?",
            a: "La documentation renvoie vers les issues GitHub et le Slack communautaire ; un portail d'assistance accompagne les éditions payantes."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Label Studio est un choix mûr et activement maintenu pour annoter des données variées sur son propre serveur, avec une édition gratuite sous Apache-2.0. Avant de l'utiliser avec des données sensibles ou un modèle local, installez la 1.23.2 ou plus récente, tranchez sur les variables de remontée et réglez en connaissance de cause l'option réseau local. Les équipes qui ont besoin de rôles ou de files de relecture doivent d'abord chiffrer les éditions payantes."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Label Studio](https://labelstud.io) et [guide d'installation](https://labelstud.io/guide/install.html) — modes d'installation et exigences, consultés le 25 décembre 2026.",
          "[Dépôt GitHub](https://github.com/HumanSignal/label-studio) — README, licence, versions 1.23.1 et 1.23.2, avis de sécurité et code source étiqueté.",
          "[Guide d'intégration ML](https://labelstud.io/guide/ml) et [exemples de backends](https://github.com/HumanSignal/label-studio-ml-backend) — connexion des modèles.",
          "[Guide de sécurité](https://labelstud.io/guide/security), [guide d'inscription](https://labelstud.io/guide/signup) et [comparatif des éditions](https://labelstud.io/guide/label_studio_compare).",
          "[Page des prix](https://humansignal.com/pricing/), [politique de confidentialité](https://humansignal.com/legal/privacy-policy) et [contrat client](https://humansignal.com/legal/customer-agreement) — prix, données et adresse de la société.",
          "[Dépannage](https://labelstud.io/guide/troubleshooting), [options de démarrage](https://labelstud.io/guide/start) et [formats d’export](https://labelstud.io/guide/export) — installation, ports et solutions."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Pour aller plus loin",
        items: [
          "[Test de Labelme](/fr/power-local-llm/labelme-review) — annotation d'images sur ordinateur avec IA hors ligne.",
          "[Test de Kiln](/fr/power-local-llm/kiln-review) — évaluations et données synthétiques sur votre machine.",
          "[Test de LLaMA-Factory](/fr/power-local-llm/llama-factory-review) — affinage après l'annotation.",
          "[Test d'Ollama](/fr/power-local-llm/ollama-review) — un moteur local utilisable par le backend LLM d'exemple.",
          "[Annuaire des logiciels d'IA locale](/fr/directory) — le catalogue complet des outils d'IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-es.webp",
    title: "Reseña de Label Studio: gratis para cinco tipos de datos",
    seoTitle: "Reseña de Label Studio: gratis para cinco tipos de datos",
    intro: "Label Studio es una aplicación web de etiquetado de datos, de código abierto y autoalojada, de [HumanSignal](https://labelstud.io), para anotar imágenes, texto, audio, vídeo y series temporales destinados al aprendizaje automático. Puede pedir borradores de etiquetas a un modelo mediante un servidor aparte, el backend de ML.",
    metaDescription: "La Community Edition gratuita de Label Studio etiqueta imágenes, texto, audio, vídeo y series temporales en tu servidor. Instalación y soluciones.",
    twitterDescription: "Reseña de Label Studio: una herramienta gratuita y autoalojada para imágenes, texto, audio, vídeo y series temporales, con instalación y modelos locales.",
    audience: "Quienes etiquetan datos de entrenamiento en su propio equipo o servidor y quieren saber qué ajustar antes de conectar un modelo local.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Label Studio",
    targetKeywords: [
      "label studio análisis",
      "label studio ia local",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio autoalojado",
      "label studio telemetría",
      "label studio community o enterprise"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Una app gratuita y autoalojada etiqueta imágenes, texto, audio, vídeo y series temporales: la Community Edition de Label Studio (Apache-2.0) se ejecuta en tu propio equipo.** Para el preetiquetado local, desde la 1.23.1 bloquea los servidores de modelos en localhost o redes privadas hasta que definas ML_BLOCK_LOCAL_IP=false.",
    quickAnswerTop: {
      es: {
        question: "¿Puede Label Studio preetiquetar con una IA local?",
        answer: "Sí, mediante un backend de ML: un servidor aparte que ejecuta el modelo y devuelve etiquetas provisionales para revisar. La misma app gratuita cubre imágenes, texto, audio, vídeo y series temporales; los backends de ejemplo los ejecutas tú.",
        bullets: [
          "Se instala con pip, un solo comando de Docker o Homebrew, y se usa en el navegador.",
          "El fabricante pide al menos 8 GB de RAM y recomienda 16 GB.",
          "Exporta, entre otros formatos, JSON, COCO y Pascal VOC.",
          "Las preanotaciones también se pueden importar como archivo, sin servidor de modelos."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Label Studio?",
        anchor: "what-is-label-studio"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo configurar Label Studio",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Conectar un modelo local",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage"
      },
      {
        label: "Errores comunes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "data-flow"
      },
      {
        label: "Ediciones y precio",
        anchor: "editions"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Cuándo no encaja",
        anchor: "who-should-not-use"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studio es una aplicación web de código abierto que alojas tú para etiquetar datos de aprendizaje automático."
          },
          {
            type: "plain-terms",
            text: "Lo arrancas en tu equipo, lo abres en el navegador y marcas imágenes, textos o sonidos para que un modelo aprenda de ellos."
          }
        ],
        items: [
          "Licencia y precio: la Community Edition es Apache-2.0 y gratuita; las ediciones de pago son Starter Cloud y Enterprise.",
          "Mantenimiento: la versión 1.23.2 salió el 29 de septiembre de 2026 y el repositorio tuvo una corrección de código el 22 de diciembre de 2026.",
          "Equipos: la Community Edition no tiene roles de usuario.",
          "Fabricante: HumanSignal, Inc., San Francisco."
        ],
        callouts: [
          {
            type: "note",
            text: "Este análisis se basa en documentación y código fuente consultados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Label Studio."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Label Studio",
        content: "**Revisa tres valores predeterminados antes de meter datos reales: el bloqueo de la red local, los envíos de información y la versión instalada.**",
        items: [
          "Lo que no muestra la instalación rápida: un servidor de modelos en tu equipo se rechaza hasta que cambies un ajuste (ver [Conectar un modelo local](#local-models)).",
          "Problema conocido: el proyecto publicó a finales de septiembre [avisos de seguridad](https://github.com/HumanSignal/label-studio/security/advisories), uno calificado como crítico (cross-site scripting almacenado), con correcciones en 1.23.1 y 1.23.2. Usa la 1.23.2 o posterior.",
          "Cuidado: según la guía de seguridad y el código 1.23.2, las estadísticas de uso y los informes de errores vienen activados (ver [Flujo de datos y privacidad](#data-flow)).",
          "Alternativas: [Labelme](/es/power-local-llm/labelme-review) si una sola persona anota imágenes en el escritorio; Label Studio encaja cuando necesitas varios tipos de datos en un mismo sitio."
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "¿Qué es Label Studio?",
        content: [
          "**Label Studio es una herramienta de etiquetado que funciona como servidor web: defines una pantalla de anotación, importas archivos y los marcas.** El README cita audio, texto, imágenes, vídeo, HTML y series temporales, con importación desde archivos o almacenamiento en la nube y una API REST.",
          "Las pantallas se configuran con plantillas o con tu propia configuración en XML, y una instancia admite varios proyectos y cuentas. El código está en [GitHub](https://github.com/HumanSignal/label-studio)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Label Studio no tiene instalador de escritorio: se instala como paquete o contenedor y se abre en localhost, puerto 8080.**"
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo"
        ],
        rows: [
          {
            "Opción": "pip",
            "Cómo obtenerlo": "pip install label-studio y ejecutar label-studio"
          },
          {
            "Opción": "Docker",
            "Cómo obtenerlo": "Imagen [heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio), un comando docker run"
          },
          {
            "Opción": "Homebrew",
            "Cómo obtenerlo": "brew install humansignal/tap/label-studio"
          },
          {
            "Opción": "Alojado",
            "Cómo obtenerlo": "Prueba de Starter Cloud en la [página de precios](https://humansignal.com/pricing/)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[labelstud.io](https://labelstud.io)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "La 1.23.2 es la última versión etiquetada; ofrece un wheel de Python y un archivo de código. Si actualizas una instalación con pip, lee sus [notas de versión](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2): las versiones anteriores guardaban una clave secreta en un archivo legible por otros usuarios locales, y las notas piden sustituirla."
      },
      setup: {
        id: "setup",
        title: "Cómo configurar Label Studio",
        content: [
          "**Instala, crea una cuenta y monta un proyecto.**"
        ],
        numberedItems: [
          "Instala con `pip install label-studio` (Python 3.10 o posterior) o ejecuta `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`.",
          "Con pip, arranca el servidor con `label-studio`; decide antes las variables de informes (ver [Flujo de datos y privacidad](#data-flow)).",
          "Abre `http://localhost:8080` y regístrate.",
          "Crea un proyecto, importa tus archivos y elige una plantilla o escribe tu propia configuración.",
          "Etiqueta algunas tareas, expórtalas y comprueba el archivo en tu código de entrenamiento."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Calcula al menos 8 GB de RAM y un disco que crezca con tus datos.**"
        ],
        columns: [
          "Elemento",
          "Lo que dicen las fuentes"
        ],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dicen las fuentes": "Linux, Windows o macOS"
          },
          {
            Elemento: "Memoria",
            "Lo que dicen las fuentes": "Mínimo 8 GB, recomendados 16 GB"
          },
          {
            Elemento: "Disco",
            "Lo que dicen las fuentes": "2.3 GB por millón de tareas (SQLite); 50 GB en producción"
          },
          {
            Elemento: "Python",
            "Lo que dicen las fuentes": "3.10 o posterior (README y PyPI)"
          },
          {
            Elemento: "Base de datos",
            "Lo que dicen las fuentes": "SQLite 3.35+ o PostgreSQL 14+"
          },
          {
            Elemento: "Navegador",
            "Lo que dicen las fuentes": "Probado con el último Google Chrome"
          }
        ],
        note: "La guía de instalación aún menciona Python 3.6 y 3.8 en algunos puntos; sigue el requisito 3.10 del paquete. No se indica GPU para Label Studio en sí; un backend de modelos tiene sus propias exigencias."
      },
      localModels: {
        id: "local-models",
        title: "Conectar un modelo local",
        content: [
          "**Desde la versión 1.23.1, ML_BLOCK_LOCAL_IP es true por defecto, así que un backend de ML en localhost o en una red privada queda bloqueado.** Las [notas de la 1.23.1](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1) indican ponerlo en false, o ajustar los rangos bloqueados, si tu backend es local.",
          "La [guía de integración de ML](https://labelstud.io/guide/ml) sigue mostrando http://localhost:9090 como dirección de ejemplo, y no encontramos ninguna mención del ajuste en esa página. Con pip en macOS o Linux, la variable puede definirse al arrancar:"
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**Modelos de lenguaje.** El [ejemplo llm_interactive](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive) admite OpenAI, Azure u [Ollama](/es/power-local-llm/ollama-review) como proveedor; con Ollama los prompts se quedan en tu hardware.",
          "**Segmentación de imágenes.** Hay un ejemplo de SAM 2; su README dice, en una nota de agosto de 2024, que SAM 2 solo funciona con GPU.",
          "**Otros ejemplos.** El [repositorio de backends](https://github.com/HumanSignal/label-studio-ml-backend) también incluye OCR, reconocimiento de voz, detección de objetos y entidades, casi siempre lanzados con Docker Compose."
        ],
        callouts: [
          {
            type: "warning",
            text: "Desactivar el bloqueo quita una protección contra la falsificación de peticiones del lado del servidor (SSRF). Hazlo solo si confías en todos los que pueden añadir una dirección de modelo."
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Ejemplos de uso",
        content: [
          "**Usos habituales en la edición gratuita:**"
        ],
        items: [
          "**Datos mixtos en un solo sitio:** proyectos de texto, imagen, audio, vídeo y series temporales en un servidor.",
          "**Importar etiquetas provisionales:** carga preanotaciones fijas, sin servidor de modelos.",
          "**Preetiquetado en vivo:** conecta un backend de ML y corrige sus propuestas.",
          "**Exportación:** JSON, CSV, COCO, YOLO, Pascal VOC XML, CoNLL2003 y spaCy figuran entre los formatos documentados."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores comunes",
        content: [
          "**Proceden de las páginas de solución de problemas y arranque de la documentación.**"
        ],
        items: [
          "**El puerto 8080 está ocupado.** Arranca con `label-studio start --port 9001`.",
          "**Página de proyecto en blanco.** Un host sin `http://` o `https://` puede causarlo.",
          "**El backend de ML aparece como desconectado.** Compruébalo con `curl -X GET http://localhost:9090/health` y revisa sus registros.",
          "**No se ven las predicciones.** Activa «Use predictions to pre-label tasks» en Settings, Annotation.",
          "**El backend no lee tus archivos.** Los recursos deben ser accesibles por URL para él."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Flujo de datos y privacidad",
        content: [
          "**Tus proyectos y archivos se guardan en el equipo que ejecuta Label Studio, pero la versión de código abierto también envía información por defecto.**",
          "La [guía de seguridad](https://labelstud.io/guide/security) indica que recoge estadísticas de uso, como visitas a páginas, número de anotaciones y tipos de datos de tus configuraciones. COLLECT_ANALYTICS en False lo desactiva.",
          "Aparte, el archivo de ajustes del código 1.23.2 trae una dirección de [Sentry](https://sentry.io) por defecto para informes de errores del servidor y del navegador, con la opción send_default_pii activada, que permite a la biblioteca de Sentry adjuntar datos de la petición relacionados con el usuario. Según el código leído, SENTRY_DSN y FRONTEND_SENTRY_DSN vacíos la dejan sin definir. El servidor además consulta en PyPI si hay una versión nueva, salvo que LATEST_VERSION_CHECK sea false."
        ],
        callouts: [
          {
            type: "note",
            text: "La política de privacidad de HumanSignal, fechada el 27 de agosto de 2019, incluye proveedores de informes de errores entre sus proveedores de servicios."
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "Ediciones y precio",
        content: [
          "**La Community Edition gratuita cubre el etiquetado; la gestión de equipos es lo que añaden las ediciones de pago.**"
        ],
        columns: [
          "Edición",
          "Precio",
          "Diferencias"
        ],
        rows: [
          {
            "Edición": "Community",
            Precio: "Gratis, Apache-2.0",
            Diferencias: "Sin roles, asignación ni revisión"
          },
          {
            "Edición": "Starter Cloud",
            Precio: "Desde $99 al mes",
            Diferencias: "Alojada; roles; hasta 12 usuarios"
          },
          {
            "Edición": "Enterprise",
            Precio: "Bajo consulta",
            Diferencias: "Añade SSO, registros y paneles"
          }
        ],
        note: "La página de precios indica para Starter Cloud $99 al mes más $49 al mes por cada usuario adicional, consultada el 25 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales. La [comparativa de ediciones](https://labelstud.io/guide/label_studio_compare) también marca el preetiquetado con LLM integrado como función de pago; la vía del backend de ML está en las tres."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores y científicos de datos** cómodos con la terminal o Docker que quieren una sola herramienta para varios tipos de datos.",
          "**Proyectos pequeños** en los que todos pueden ver todo.",
          "**Equipos que mantienen los datos en casa** y ajustan las variables de envío antes de importarlos."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Cuándo no encaja",
        items: [
          "**Quieres una app de escritorio de doble clic.** Label Studio funciona como servidor web que arrancas con pip, Docker o Homebrew.",
          "**Necesitas roles o colas de revisión gratis.** La Community Edition no los tiene.",
          "**Tus datos no deben generar ningún envío externo.** Ajusta las variables de informes antes de importar nada."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        rows: [
          {
            App: "[Labelme](/es/power-local-llm/labelme-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Paquete GPL-3.0; app de pago",
            "Diferencia clave": "Anotación de imágenes en escritorio, una persona"
          },
          {
            App: "[Kiln](/es/power-local-llm/kiln-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "App gratis; biblioteca MIT",
            "Diferencia clave": "Evaluaciones y datos sintéticos para LLM"
          },
          {
            App: "[LLaMA-Factory](/es/power-local-llm/llama-factory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Ajusta modelos cuando ya hay datos etiquetados"
          }
        ],
        note: "Solo Labelme es una herramienta de anotación como Label Studio; las otras dos cubren pasos cercanos."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito un servidor de modelos para usar preanotaciones?",
            a: "No. La documentación dice que las preanotaciones fijas se pueden importar como datos, sin ejecutar un backend de ML."
          },
          {
            q: "¿Se puede instalar en un equipo sin internet?",
            a: "La guía de instalación describe cómo guardar la imagen de Docker en un equipo conectado, copiar el archivo y cargarlo en el equipo sin conexión."
          },
          {
            q: "¿Pueden etiquetar varias personas en la edición gratuita?",
            a: "Sí. Las cuentas se guardan en tu servidor. Pon LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK en true si solo deben registrarse las personas invitadas."
          },
          {
            q: "¿La edición gratuita entrena un modelo automáticamente mientras etiqueto?",
            a: "Según la guía, los ciclos de aprendizaje activo automatizados son de Enterprise; en Community ordenas las tareas y pides las predicciones a mano."
          },
          {
            q: "¿Dónde informo de un problema?",
            a: "La documentación remite a las issues de GitHub y al Slack de la comunidad; las ediciones de pago incluyen un portal de soporte."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Label Studio es una opción madura y con mantenimiento activo para etiquetar datos variados en tu propio servidor, con una edición gratuita bajo Apache-2.0. Antes de usarlo con datos sensibles o con un modelo local, instala la 1.23.2 o posterior, decide sobre las variables de envío y ajusta a conciencia la opción de red local. Los equipos que necesiten roles o colas de revisión deberían calcular primero las ediciones de pago."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Label Studio](https://labelstud.io) y [guía de instalación](https://labelstud.io/guide/install.html) — formas de instalación y requisitos, consultados el 25 de diciembre de 2026.",
          "[Repositorio de GitHub](https://github.com/HumanSignal/label-studio) — README, licencia, versiones 1.23.1 y 1.23.2, avisos de seguridad y código etiquetado.",
          "[Guía de integración de ML](https://labelstud.io/guide/ml) y [ejemplos de backends](https://github.com/HumanSignal/label-studio-ml-backend) — conexión de modelos.",
          "[Guía de seguridad](https://labelstud.io/guide/security), [guía de registro](https://labelstud.io/guide/signup) y [comparativa de ediciones](https://labelstud.io/guide/label_studio_compare).",
          "[Página de precios](https://humansignal.com/pricing/), [política de privacidad](https://humansignal.com/legal/privacy-policy) y [contrato de cliente](https://humansignal.com/legal/customer-agreement) — precios, datos y dirección de la empresa.",
          "[Solución de problemas](https://labelstud.io/guide/troubleshooting), [opciones de arranque](https://labelstud.io/guide/start) y [formatos de exportación](https://labelstud.io/guide/export) — instalación, puertos y soluciones."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de Labelme](/es/power-local-llm/labelme-review) — anotación de imágenes en escritorio con IA sin conexión.",
          "[Análisis de Kiln](/es/power-local-llm/kiln-review) — evaluaciones y datos sintéticos en tu equipo.",
          "[Análisis de LLaMA-Factory](/es/power-local-llm/llama-factory-review) — ajuste fino después de etiquetar.",
          "[Análisis de Ollama](/es/power-local-llm/ollama-review) — un motor local que puede usar el backend LLM de ejemplo.",
          "[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-pt.webp",
    title: "Análise do Label Studio: grátis para cinco tipos de dados",
    seoTitle: "Análise do Label Studio: grátis para cinco tipos de dados",
    intro: "O Label Studio é um aplicativo web de rotulagem de dados, de código aberto e auto-hospedado, da [HumanSignal](https://labelstud.io), para anotar imagens, texto, áudio, vídeo e séries temporais usados em aprendizado de máquina. Ele pode pedir rascunhos de rótulos a um modelo por meio de um servidor separado, o backend de ML.",
    metaDescription: "A Community Edition gratuita do Label Studio rotula imagens, texto, áudio, vídeo e séries temporais no seu próprio servidor. Instalação e soluções.",
    twitterDescription: "Análise do Label Studio: uma ferramenta grátis e auto-hospedada para imagens, texto, áudio, vídeo e séries temporais, com instalação e modelos locais.",
    audience: "Quem rotula dados de treinamento no próprio computador ou servidor e quer saber o que ajustar antes de conectar um modelo local.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Label Studio",
    targetKeywords: [
      "label studio análise",
      "label studio ia local",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio auto-hospedado",
      "label studio telemetria",
      "label studio community ou enterprise"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Um app grátis e auto-hospedado rotula imagens, texto, áudio, vídeo e séries temporais: a Community Edition do Label Studio (Apache-2.0) roda na sua própria máquina.** Para a pré-rotulagem local, desde a 1.23.1 ele bloqueia servidores de modelo em localhost ou redes privadas até você definir ML_BLOCK_LOCAL_IP=false.",
    quickAnswerTop: {
      pt: {
        question: "O Label Studio consegue pré-rotular com uma IA local?",
        answer: "Sim, por um backend de ML: um servidor separado que roda o modelo e devolve rótulos provisórios para revisão. O mesmo app grátis cobre imagens, texto, áudio, vídeo e séries temporais; os backends de exemplo são executados por você.",
        bullets: [
          "Instalação com pip, um único comando Docker ou Homebrew; o uso é pelo navegador.",
          "O fabricante pede pelo menos 8 GB de RAM e recomenda 16 GB.",
          "Os formatos de exportação incluem JSON, COCO e Pascal VOC.",
          "Pré-anotações também podem ser importadas como arquivo, sem servidor de modelo."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Label Studio?",
        anchor: "what-is-label-studio"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como configurar o Label Studio",
        anchor: "setup"
      },
      {
        label: "Requisitos",
        anchor: "requirements"
      },
      {
        label: "Conectar um modelo local",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "data-flow"
      },
      {
        label: "Edições e preço",
        anchor: "editions"
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use"
      },
      {
        label: "Quando não serve",
        anchor: "who-should-not-use"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Label Studio é um aplicativo web de código aberto que você hospeda para rotular dados de aprendizado de máquina."
          },
          {
            type: "plain-terms",
            text: "Você o inicia no computador, abre no navegador e marca imagens, textos ou sons para que um modelo aprenda com eles."
          }
        ],
        items: [
          "Licença e preço: a Community Edition é Apache-2.0 e gratuita; as edições pagas são Starter Cloud e Enterprise.",
          "Manutenção: a versão 1.23.2 saiu em 29 de setembro de 2026 e o repositório teve uma correção de código em 22 de dezembro de 2026.",
          "Equipes: a Community Edition não tem papéis de usuário.",
          "Fabricante: HumanSignal, Inc., São Francisco."
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia em documentação e código-fonte lidos em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Label Studio."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Label Studio",
        content: "**Confira três padrões antes de colocar dados reais: o bloqueio da rede local, os envios de informações e a versão instalada.**",
        items: [
          "O que a instalação rápida não mostra: um servidor de modelo no seu computador é recusado até você mudar um ajuste (veja [Conectar um modelo local](#local-models)).",
          "Problema conhecido: o projeto publicou no fim de setembro [avisos de segurança](https://github.com/HumanSignal/label-studio/security/advisories), um deles classificado como crítico (cross-site scripting armazenado), com correções na 1.23.1 e na 1.23.2. Use a 1.23.2 ou mais nova.",
          "Atenção: segundo o guia de segurança e o código 1.23.2, estatísticas de uso e relatórios de erro vêm ligados (veja [Fluxo de dados e privacidade](#data-flow)).",
          "Alternativas: [Labelme](/pt/power-local-llm/labelme-review) para uma pessoa anotando imagens no desktop; o Label Studio faz sentido quando você precisa de vários tipos de dados no mesmo lugar."
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "O que é o Label Studio?",
        content: [
          "**O Label Studio é uma ferramenta de rotulagem que funciona como servidor web: você define uma tela de anotação, importa arquivos e os marca.** O README cita áudio, texto, imagens, vídeo, HTML e séries temporais, com importação de arquivos ou armazenamento em nuvem e uma API REST.",
          "As telas são configuradas com modelos prontos ou com sua própria configuração em XML, e uma instância comporta vários projetos e contas. O código está no [GitHub](https://github.com/HumanSignal/label-studio)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Label Studio não tem instalador de desktop: você o instala como pacote ou contêiner e abre em localhost, porta 8080.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "pip",
            "Como obter": "pip install label-studio e depois label-studio"
          },
          {
            "Opção": "Docker",
            "Como obter": "Imagem [heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio), um comando docker run"
          },
          {
            "Opção": "Homebrew",
            "Como obter": "brew install humansignal/tap/label-studio"
          },
          {
            "Opção": "Hospedado",
            "Como obter": "Teste do Starter Cloud na [página de preços](https://humansignal.com/pricing/)"
          },
          {
            "Opção": "Site",
            "Como obter": "[labelstud.io](https://labelstud.io)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "A 1.23.2 é a versão mais recente publicada; os downloads são um wheel de Python e um arquivo de código. Quem atualiza uma instalação via pip deve ler as [notas da versão](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2): versões antigas gravavam uma chave secreta em um arquivo que outros usuários locais podiam ler, e as notas pedem para trocá-la."
      },
      setup: {
        id: "setup",
        title: "Como configurar o Label Studio",
        content: [
          "**Instale, crie uma conta e monte um projeto.**"
        ],
        numberedItems: [
          "Instale com `pip install label-studio` (Python 3.10 ou superior) ou rode `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`.",
          "Com pip, inicie o servidor com `label-studio`; decida antes as variáveis de relatório (veja [Fluxo de dados e privacidade](#data-flow)).",
          "Abra `http://localhost:8080` e cadastre-se.",
          "Crie um projeto, importe os arquivos e escolha um modelo de rotulagem ou escreva o seu.",
          "Rotule algumas tarefas, exporte e confira o arquivo no seu código de treino."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**Planeje pelo menos 8 GB de RAM e um disco que cresça junto com os dados.**"
        ],
        columns: [
          "Item",
          "O que dizem as fontes"
        ],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "Linux, Windows ou macOS"
          },
          {
            Item: "Memória",
            "O que dizem as fontes": "Mínimo de 8 GB, 16 GB recomendados"
          },
          {
            Item: "Disco",
            "O que dizem as fontes": "2.3 GB por milhão de tarefas (SQLite); 50 GB em produção"
          },
          {
            Item: "Python",
            "O que dizem as fontes": "3.10 ou mais novo (README e PyPI)"
          },
          {
            Item: "Banco de dados",
            "O que dizem as fontes": "SQLite 3.35+ ou PostgreSQL 14+"
          },
          {
            Item: "Navegador",
            "O que dizem as fontes": "Testado com o Google Chrome mais recente"
          }
        ],
        note: "O guia de instalação ainda cita Python 3.6 e 3.8 em alguns pontos; siga a exigência 3.10 do pacote. Não há GPU exigida para o Label Studio em si; um backend de modelo tem as próprias necessidades."
      },
      localModels: {
        id: "local-models",
        title: "Conectar um modelo local",
        content: [
          "**Desde a versão 1.23.1, ML_BLOCK_LOCAL_IP é true por padrão, então um backend de ML em localhost ou em rede privada fica bloqueado.** As [notas da 1.23.1](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1) orientam definir false, ou ajustar as faixas bloqueadas, se o seu backend for local.",
          "O [guia de integração de ML](https://labelstud.io/guide/ml) continua mostrando http://localhost:9090 como endereço de exemplo, e não encontramos menção ao ajuste nessa página. Na instalação via pip no macOS ou Linux, a variável pode ser definida ao iniciar:"
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**Modelos de linguagem.** O [exemplo llm_interactive](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive) aceita OpenAI, Azure ou [Ollama](/pt/power-local-llm/ollama-review) como provedor; com o Ollama os prompts ficam no seu hardware.",
          "**Segmentação de imagens.** Há um exemplo de SAM 2; o README diz, em nota de agosto de 2024, que o SAM 2 só roda em GPU.",
          "**Outros exemplos.** O [repositório de backends](https://github.com/HumanSignal/label-studio-ml-backend) também traz OCR, reconhecimento de fala, detecção de objetos e entidades, quase sempre iniciados com Docker Compose."
        ],
        callouts: [
          {
            type: "warning",
            text: "Desligar o bloqueio remove uma proteção contra falsificação de requisições no servidor (SSRF). Faça isso apenas se confiar em todos que podem cadastrar um endereço de modelo."
          }
        ]
      },
      usage: {
        id: "usage",
        title: "Exemplos de uso",
        content: [
          "**Usos comuns na edição gratuita:**"
        ],
        items: [
          "**Dados mistos em um só lugar:** projetos de texto, imagem, áudio, vídeo e séries temporais em um servidor.",
          "**Importar rótulos provisórios:** carregue pré-anotações fixas, sem servidor de modelo.",
          "**Pré-rotulagem ao vivo:** conecte um backend de ML e corrija as sugestões.",
          "**Exportação:** JSON, CSV, COCO, YOLO, Pascal VOC XML, CoNLL2003 e spaCy estão entre os formatos documentados."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        content: [
          "**Vêm das páginas de solução de problemas e de inicialização da documentação.**"
        ],
        items: [
          "**A porta 8080 está ocupada.** Inicie com `label-studio start --port 9001`.",
          "**Página do projeto em branco.** Um host sem `http://` ou `https://` pode ser a causa.",
          "**Backend de ML aparece como desconectado.** Verifique com `curl -X GET http://localhost:9090/health` e leia os logs.",
          "**Previsões não aparecem.** Ative “Use predictions to pre-label tasks” em Settings, Annotation.",
          "**O backend não lê seus arquivos.** Os recursos precisam ser acessíveis por URL para ele."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Projetos e arquivos ficam no computador que executa o Label Studio, mas a versão de código aberto também envia informações por padrão.**",
          "O [guia de segurança](https://labelstud.io/guide/security) informa a coleta de estatísticas de uso, como visitas a páginas, número de anotações e tipos de dados das suas configurações. COLLECT_ANALYTICS em False desativa isso.",
          "Separadamente, o arquivo de configuração do código 1.23.2 traz um endereço padrão do [Sentry](https://sentry.io) para relatórios de erro do servidor e do navegador, com a opção send_default_pii ligada, que permite à biblioteca do Sentry anexar dados de requisição ligados ao usuário. Pelo código lido, SENTRY_DSN e FRONTEND_SENTRY_DSN vazios o deixam sem definição. O servidor também consulta o PyPI em busca de versão nova, salvo se LATEST_VERSION_CHECK for false."
        ],
        callouts: [
          {
            type: "note",
            text: "A política de privacidade da HumanSignal, datada de 27 de agosto de 2019, lista fornecedores de relatórios de erro entre os prestadores de serviço."
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "Edições e preço",
        content: [
          "**A Community Edition gratuita cobre a rotulagem; a gestão de equipe é o que as edições pagas acrescentam.**"
        ],
        columns: [
          "Edição",
          "Preço",
          "Diferenças"
        ],
        rows: [
          {
            "Edição": "Community",
            "Preço": "Grátis, Apache-2.0",
            "Diferenças": "Sem papéis, atribuição ou revisão"
          },
          {
            "Edição": "Starter Cloud",
            "Preço": "A partir de $99/mês",
            "Diferenças": "Hospedada; papéis; até 12 usuários"
          },
          {
            "Edição": "Enterprise",
            "Preço": "Sob consulta",
            "Diferenças": "Inclui SSO, registros e painéis"
          }
        ],
        note: "A página de preços lista o Starter Cloud a $99 por mês mais $49 por mês por usuário adicional, lida em 25 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação. A [comparação de edições](https://labelstud.io/guide/label_studio_compare) também marca a pré-rotulagem com LLM integrada como recurso pago; o caminho do backend de ML existe nas três."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Desenvolvedores e cientistas de dados** à vontade com terminal ou Docker que querem uma ferramenta para vários tipos de dados.",
          "**Projetos pequenos** em que todos podem ver tudo.",
          "**Equipes que mantêm os dados em casa** e ajustam as variáveis de envio antes de importar."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Quando não serve",
        items: [
          "**Você quer um app de desktop com duplo clique.** O Label Studio roda como servidor web iniciado por pip, Docker ou Homebrew.",
          "**Precisa de papéis ou filas de revisão de graça.** A Community Edition não os tem.",
          "**Seus dados não podem gerar nenhum envio externo.** Ajuste as variáveis de relatório antes de importar algo."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença principal"
        ],
        rows: [
          {
            App: "[Labelme](/pt/power-local-llm/labelme-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Pacote GPL-3.0; app pago",
            "Diferença principal": "Anotação de imagens no desktop, uma pessoa"
          },
          {
            App: "[Kiln](/pt/power-local-llm/kiln-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "App grátis; biblioteca MIT",
            "Diferença principal": "Avaliações e dados sintéticos para LLMs"
          },
          {
            App: "[LLaMA-Factory](/pt/power-local-llm/llama-factory-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Diferença principal": "Ajusta modelos depois dos dados rotulados"
          }
        ],
        note: "Só o Labelme é uma ferramenta de anotação como o Label Studio; as outras duas cobrem etapas vizinhas."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de um servidor de modelo para usar pré-anotações?",
            a: "Não. A documentação diz que pré-anotações fixas podem ser importadas como dados, sem executar um backend de ML."
          },
          {
            q: "Dá para instalar em uma máquina sem internet?",
            a: "O guia de instalação descreve salvar a imagem Docker em um computador conectado, copiar o arquivo e carregá-lo na máquina offline."
          },
          {
            q: "Várias pessoas podem rotular na edição gratuita?",
            a: "Sim. As contas ficam no seu servidor. Defina LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK como true se apenas convidados devem se cadastrar."
          },
          {
            q: "A edição gratuita treina um modelo automaticamente enquanto rotulo?",
            a: "Segundo o guia, os ciclos automatizados de aprendizado ativo são do Enterprise; na Community você ordena as tarefas e busca as previsões manualmente."
          },
          {
            q: "Onde relato um problema?",
            a: "A documentação indica as issues do GitHub e o Slack da comunidade; um portal de suporte acompanha as edições pagas."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Label Studio é uma opção madura e com manutenção ativa para rotular dados variados no próprio servidor, com edição gratuita sob Apache-2.0. Antes de usá-lo com dados sensíveis ou um modelo local, instale a 1.23.2 ou mais nova, decida sobre as variáveis de envio e ajuste com consciência a opção de rede local. Equipes que precisam de papéis ou filas de revisão devem orçar primeiro as edições pagas."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Label Studio](https://labelstud.io) e [guia de instalação](https://labelstud.io/guide/install.html) — formas de instalação e requisitos, lidos em 25 de dezembro de 2026.",
          "[Repositório no GitHub](https://github.com/HumanSignal/label-studio) — README, licença, versões 1.23.1 e 1.23.2, avisos de segurança e código marcado.",
          "[Guia de integração de ML](https://labelstud.io/guide/ml) e [exemplos de backend](https://github.com/HumanSignal/label-studio-ml-backend) — conexão de modelos.",
          "[Guia de segurança](https://labelstud.io/guide/security), [guia de cadastro](https://labelstud.io/guide/signup) e [comparação de edições](https://labelstud.io/guide/label_studio_compare).",
          "[Página de preços](https://humansignal.com/pricing/), [política de privacidade](https://humansignal.com/legal/privacy-policy) e [contrato de cliente](https://humansignal.com/legal/customer-agreement) — preços, dados e endereço da empresa.",
          "[Solução de problemas](https://labelstud.io/guide/troubleshooting), [opções de inicialização](https://labelstud.io/guide/start) e [formatos de exportação](https://labelstud.io/guide/export) — instalação, portas e correções."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do Labelme](/pt/power-local-llm/labelme-review) — anotação de imagens no desktop com IA offline.",
          "[Análise do Kiln](/pt/power-local-llm/kiln-review) — avaliações e dados sintéticos no seu computador.",
          "[Análise do LLaMA-Factory](/pt/power-local-llm/llama-factory-review) — ajuste fino depois da rotulagem.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um executor local que o backend LLM de exemplo pode usar.",
          "[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-ja.webp",
    title: "Label Studioレビュー：5種類を無料でラベル付け",
    seoTitle: "Label Studioレビュー：5種類を無料でラベル付け",
    intro: "Label Studioは[HumanSignal](https://labelstud.io)が開発する、オープンソースでセルフホスト型のデータラベリングWebアプリです。機械学習用の画像、テキスト、音声、動画、時系列に注釈を付けます。MLバックエンドという別のサーバーを通じて、モデルにラベルの下書きを作らせることもできます。本レビューは2026年12月25日に読んだ公式ドキュメント、GitHubリポジトリ、1.23.2のソースコード、HumanSignalの各ポリシーに基づきます。",
    metaDescription: "Label Studioの無料版は画像・テキスト・音声・動画・時系列を自分のサーバーでラベル付けできます。設定手順、必要環境、ローカルモデル接続と対処法。",
    twitterDescription: "Label Studioレビュー：画像・テキスト・音声・動画・時系列に対応する無料のセルフホスト型ツール。導入手順とローカルモデル接続も解説。",
    audience: "自分のPCやサーバーで学習データにラベルを付けたい人で、ローカルモデルをつなぐ前に何を設定すべきか知りたい人向けです。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Label Studio レビュー",
    targetKeywords: [
      "label studio レビュー",
      "label studio ローカルai",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio セルフホスト",
      "label studio テレメトリ",
      "label studio community enterprise 違い"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**画像・テキスト・音声・動画・時系列を1つの無料セルフホストアプリでラベル付けできます。Label StudioのCommunity Edition（Apache-2.0）は自分のマシンで動きます。** ローカルの事前ラベル付けでは、1.23.1以降 ML_BLOCK_LOCAL_IP=false を設定するまでlocalhostやプライベートネットワークのモデルサーバーがブロックされる点に注意してください。",
    quickAnswerTop: {
      ja: {
        question: "Label StudioはローカルAIで事前ラベル付けできますか？",
        answer: "はい。MLバックエンドという別サーバーでモデルを動かし、確認用の下書きラベルを返します。同じ無料アプリで画像・テキスト・音声・動画・時系列に対応し、サンプルのバックエンドは自分で運用します。",
        bullets: [
          "pip、Dockerの1コマンド、Homebrewで導入し、ブラウザーで使います。",
          "開発元はRAM 8 GB以上を必須、16 GBを推奨としています。",
          "JSON、COCO、Pascal VOCなどの形式で書き出せます。",
          "下書きのラベルはファイルとして取り込むこともでき、モデルサーバーは不要です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "すぐわかる回答",
        anchor: "quick-answer"
      },
      {
        label: "インストール前に",
        anchor: "before-you-install"
      },
      {
        label: "Label Studioとは",
        anchor: "what-is-label-studio"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Label Studioのセットアップ手順",
        anchor: "setup"
      },
      {
        label: "動作要件",
        anchor: "requirements"
      },
      {
        label: "ローカルモデルの接続",
        anchor: "local-models"
      },
      {
        label: "使用例",
        anchor: "usage"
      },
      {
        label: "よくあるつまずき",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "data-flow"
      },
      {
        label: "エディションと料金",
        anchor: "editions"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "向かないケース",
        anchor: "who-should-not-use"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "結論",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studioは、機械学習用データにラベルを付けるためのセルフホスト型オープンソースWebアプリです。"
          },
          {
            type: "plain-terms",
            text: "自分のPCで起動してブラウザーで開き、画像や文章や音声に印を付けて、モデルが学べるようにします。"
          }
        ],
        items: [
          "ライセンスと料金：Community EditionはApache-2.0で無料。有料版はStarter CloudとEnterpriseです。",
          "メンテナンス：バージョン1.23.2は2026年9月29日に公開され、リポジトリには2026年12月22日のコード修正があります。",
          "チーム：Community Editionにはユーザーの役割がありません。",
          "開発元：サンフランシスコのHumanSignal, Inc.です。"
        ],
        callouts: [
          {
            type: "note",
            text: "本レビューは2026年12月25日に読んだ文書とソースコードに基づきます。PromptQuorumはLabel Studioのインストール、実行、計測をしていません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Label Studioをインストールする前に",
        content: "**本番データを入れる前に、ローカルネットワークの遮断、情報送信の設定、導入するバージョンの3点を確認してください。**",
        items: [
          "手早い導入では気づきにくい点：自分のPC上のモデルサーバーは、設定を変えるまで拒否されます（[ローカルモデルの接続](#local-models)を参照）。",
          "既知の問題：9月下旬に[セキュリティ勧告](https://github.com/HumanSignal/label-studio/security/advisories)が公開され、1件は緊急（蓄積型クロスサイトスクリプティング）でした。1.23.1と1.23.2で修正済みです。1.23.2以降を使ってください。",
          "注意点：セキュリティガイドと1.23.2のソースコードによると、利用統計とエラー報告は初期状態で有効です（[データの流れとプライバシー](#data-flow)を参照）。",
          "代替：1人でデスクトップの画像注釈をするなら[Labelme](/ja/power-local-llm/labelme-review)。複数の種類のデータを1か所で扱うならLabel Studioが向きます。"
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "Label Studioとは",
        content: [
          "**Label StudioはWebサーバーとして動くラベリングツールです。注釈画面を定義し、ファイルを取り込んで印を付けます。** READMEには音声、テキスト、画像、動画、HTML、時系列が挙げられ、ファイルやクラウドストレージからの取り込みとREST APIも備えます。",
          "画面はテンプレートか独自のXML設定で構成し、1つの環境に複数のプロジェクトとアカウントを持てます。コードは[GitHub](https://github.com/HumanSignal/label-studio)で公開されています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**Label Studioにはデスクトップ用インストーラーがありません。パッケージかコンテナとして導入し、localhostの8080番ポートで開きます。**"
        ],
        columns: [
          "方法",
          "入手手順"
        ],
        rows: [
          {
            "方法": "pip",
            "入手手順": "pip install label-studio の後に label-studio を実行"
          },
          {
            "方法": "Docker",
            "入手手順": "[heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio)イメージをdocker run"
          },
          {
            "方法": "Homebrew",
            "入手手順": "brew install humansignal/tap/label-studio"
          },
          {
            "方法": "クラウド版",
            "入手手順": "[料金ページ](https://humansignal.com/pricing/)からStarter Cloudを試用"
          },
          {
            "方法": "公式サイト",
            "入手手順": "[labelstud.io](https://labelstud.io)"
          },
          {
            "方法": "プライバシーポリシー",
            "入手手順": "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            "方法": "ソースコード",
            "入手手順": "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "最新のタグ付きリリースは1.23.2で、配布物はPythonのwheelとソースアーカイブです。pip導入を更新する場合は[リリースノート](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2)を読んでください。旧版は秘密鍵を他のローカルユーザーが読めるファイルに保存しており、交換が案内されています。"
      },
      setup: {
        id: "setup",
        title: "Label Studioのセットアップ手順",
        content: [
          "**インストールし、アカウントを作り、プロジェクトを1つ組み立てます。**"
        ],
        numberedItems: [
          "`pip install label-studio`（Python 3.10以上）で入れるか、`docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest` を実行します。",
          "pipの場合は `label-studio` でサーバーを起動します。先にレポート関連の変数を決めてください（[データの流れとプライバシー](#data-flow)参照）。",
          "`http://localhost:8080` を開いて登録します。",
          "プロジェクトを作成し、ファイルを取り込み、テンプレートを選ぶか独自の設定を書きます。",
          "数件ラベル付けしてエクスポートし、学習コードでファイルを確認します。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "動作要件",
        content: [
          "**RAMは最低8 GB、ディスクはデータ量に応じて増える前提で用意してください。**"
        ],
        columns: [
          "項目",
          "出典の記載"
        ],
        rows: [
          {
            "項目": "OS",
            "出典の記載": "Linux、Windows、macOS"
          },
          {
            "項目": "メモリ",
            "出典の記載": "最低8 GB、推奨16 GB"
          },
          {
            "項目": "ディスク",
            "出典の記載": "SQLiteで100万タスク約2.3 GB。本番は50 GB推奨"
          },
          {
            "項目": "Python",
            "出典の記載": "3.10以降（READMEとPyPI）"
          },
          {
            "項目": "データベース",
            "出典の記載": "SQLite 3.35以降かPostgreSQL 14以降"
          },
          {
            "項目": "ブラウザー",
            "出典の記載": "最新のGoogle Chromeで検証"
          }
        ],
        note: "インストールガイドには一部でPython 3.6や3.8の記載が残っています。パッケージの要件である3.10に従ってください。Label Studio本体にGPU要件の記載はなく、モデルのバックエンドには別の要件があります。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルの接続",
        content: [
          "**バージョン1.23.1以降、ML_BLOCK_LOCAL_IPは初期値がtrueで、localhostやプライベートネットワーク上のMLバックエンドは遮断されます。** [1.23.1のリリースノート](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1)は、バックエンドがローカルにある場合はfalseにするか、遮断するアドレス範囲を調整するよう案内しています。",
          "[ML連携ガイド](https://labelstud.io/guide/ml)は現在も例のアドレスとしてhttp://localhost:9090を示していますが、そのページにこの設定の記載は見つかりませんでした。macOSやLinuxのpip導入なら起動時に変数を指定できます。"
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**言語モデル。** [llm_interactiveの例](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive)はOpenAI、Azure、[Ollama](/ja/power-local-llm/ollama-review)を指定できます。Ollamaならプロンプトは自分のハードウェアに留まります。",
          "**画像セグメンテーション。** SAM 2の例があり、READMEの2024年8月付の注記ではGPUでのみ動作するとされています。",
          "**その他の例。** [バックエンドのリポジトリ](https://github.com/HumanSignal/label-studio-ml-backend)にはOCR、音声認識、物体検出、固有表現の例もあり、多くはDocker Composeで起動します。"
        ],
        callouts: [
          {
            type: "warning",
            text: "この遮断を外すと、サーバーサイドリクエストフォージェリ（SSRF）への防御が1つなくなります。モデルのアドレスを登録できる全員を信頼できる場合に限ってください。"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用例",
        content: [
          "**無料版の主な使い方：**"
        ],
        items: [
          "**複数種類のデータを一か所で：** テキスト・画像・音声・動画・時系列のプロジェクトを1台のサーバーで。",
          "**下書きラベルの取り込み：** モデルサーバーなしで固定の事前アノテーションを読み込みます。",
          "**リアルタイムの事前ラベル付け：** MLバックエンドを接続し、提案を修正します。",
          "**エクスポート：** JSON、CSV、COCO、YOLO、Pascal VOC XML、CoNLL2003、spaCyなどが記載されています。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくあるつまずき",
        content: [
          "**ドキュメントのトラブルシューティングと起動ページに基づく項目です。**"
        ],
        items: [
          "**ポート8080が使用中。** `label-studio start --port 9001` で起動します。",
          "**プロジェクト画面が真っ白。** `http://` や `https://` のないホスト指定が原因のことがあります。",
          "**MLバックエンドがDisconnectedになる。** `curl -X GET http://localhost:9090/health` で確認し、ログを読みます。",
          "**予測が表示されない。** Settings の Annotation で「Use predictions to pre-label tasks」を有効にします。",
          "**バックエンドがファイルを読めない。** 素材はバックエンドからURLで参照できる必要があります。"
        ]
      },
      privacy: {
        id: "data-flow",
        title: "データの流れとプライバシー",
        content: [
          "**プロジェクトとファイルはLabel Studioを動かすPCやサーバーに保存されますが、オープンソース版は初期状態で外部への送信も行います。**",
          "[セキュリティガイド](https://labelstud.io/guide/security)によると、ページ閲覧数、注釈数、ラベル設定で使うデータ種類などの利用統計を収集します。COLLECT_ANALYTICSをFalseにすると停止できます。",
          "これとは別に、1.23.2の設定ファイルにはサーバーとブラウザーのエラー報告用の[Sentry](https://sentry.io)の宛先が初期値として入っており、send_default_piiが有効です。これはSentryのライブラリが利用者に関するリクエスト情報を添付することを許す設定です。確認したコードでは、SENTRY_DSNとFRONTEND_SENTRY_DSNを空にすると未設定になります。LATEST_VERSION_CHECKがfalseでない限り、PyPIで新版の確認も行います。"
        ],
        callouts: [
          {
            type: "note",
            text: "2019年8月27日付のHumanSignalのプライバシーポリシーは、サービス提供業者にエラー報告の事業者を含めています。"
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "エディションと料金",
        content: [
          "**無料のCommunity Editionでラベル付けはできます。有料版が加えるのはチーム管理です。**"
        ],
        columns: [
          "エディション",
          "料金",
          "違い"
        ],
        rows: [
          {
            "エディション": "Community",
            "料金": "無料、Apache-2.0",
            "違い": "役割、割り当て、レビュー機能なし"
          },
          {
            "エディション": "Starter Cloud",
            "料金": "月99ドルから",
            "違い": "クラウド版。役割あり、最大12人"
          },
          {
            "エディション": "Enterprise",
            "料金": "要問い合わせ",
            "違い": "SSO、操作ログ、ダッシュボード"
          }
        ],
        note: "料金ページはStarter Cloudを月99ドル、追加ユーザー1人につき月49ドルとしています（2026年12月25日確認）。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。[エディション比較](https://labelstud.io/guide/label_studio_compare)では組み込みのLLM事前ラベル付けも有料機能です。MLバックエンドを使う方法は3版すべてで利用できます。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "**ターミナルやDockerに慣れた開発者やデータサイエンティスト**で、複数の種類のデータを1つのツールで扱いたい人。",
          "**全員が全部を見てよい小規模なプロジェクト。**",
          "**データを社内に置くチーム**で、取り込み前に送信の変数を設定できるところ。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "向かないケース",
        items: [
          "**ダブルクリックで使うデスクトップアプリがほしい。** Label Studioはpip、Docker、Homebrewで起動するWebサーバーです。",
          "**無料でロールやレビュー待ち行列が必要。** Community Editionにはありません。",
          "**外部への送信が一切許されないデータ。** 取り込む前にレポート関連の変数を設定してください。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "料金 / ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[Labelme](/ja/power-local-llm/labelme-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金 / ライセンス": "GPL-3.0版と有料アプリ",
            "主な違い": "1人向けのデスクトップ画像注釈"
          },
          {
            "アプリ": "[Kiln](/ja/power-local-llm/kiln-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金 / ライセンス": "無料アプリ、MITライブラリ",
            "主な違い": "LLMの評価と合成データ"
          },
          {
            "アプリ": "[LLaMA-Factory](/ja/power-local-llm/llama-factory-review)",
            "対応OS": "Mac、Windows、Linux",
            "料金 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "ラベル付け後のファインチューニング"
          }
        ],
        note: "Label Studioと同じ注釈ツールはLabelmeだけで、他の2つは前後の工程を扱います。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "事前注釈にはモデルサーバーが必要ですか？",
            a: "いいえ。固定の事前注釈を読み込むだけなら、MLバックエンドを動かさずにデータとして取り込めるとドキュメントにあります。"
          },
          {
            q: "インターネットのないPCに導入できますか？",
            a: "インストールガイドは、接続されたPCでDockerイメージを保存し、アーカイブをコピーしてオフラインのPCで読み込む手順を説明しています。"
          },
          {
            q: "無料版で複数人がラベル付けできますか？",
            a: "できます。アカウントは自分のサーバーに保存されます。招待した人だけ登録させるにはLABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINKをtrueにします。"
          },
          {
            q: "無料版はラベル付け中に自動でモデルを学習しますか？",
            a: "ガイドによると自動の能動学習ループはEnterpriseの機能です。Community Editionではタスクの並べ替えと予測の取得を手動で行います。"
          },
          {
            q: "不具合はどこに報告しますか？",
            a: "ドキュメントはGitHubのissueとコミュニティのSlackを案内しています。サポートポータルは有料版に付きます。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "Label Studioは、複数の種類のデータを自分のサーバーでラベル付けするための、成熟していて保守も続く選択肢です。無料版はApache-2.0です。機密データやローカルモデルと使う前に、1.23.2以降を入れ、送信の変数を決め、ローカルネットワークの設定を理解したうえで変更してください。役割やレビューの仕組みが必要なチームは、先に有料版の費用を確認すべきです。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Label Studio公式サイト](https://labelstud.io)と[インストールガイド](https://labelstud.io/guide/install.html)：導入方法と要件。2026年12月25日確認。",
          "[GitHubリポジトリ](https://github.com/HumanSignal/label-studio)：README、ライセンス、1.23.1と1.23.2のリリース、セキュリティ勧告、タグ付きソースコード。",
          "[ML連携ガイド](https://labelstud.io/guide/ml)と[バックエンドの例](https://github.com/HumanSignal/label-studio-ml-backend)：モデル接続。",
          "[セキュリティガイド](https://labelstud.io/guide/security)、[登録ガイド](https://labelstud.io/guide/signup)、[エディション比較](https://labelstud.io/guide/label_studio_compare)。",
          "[料金ページ](https://humansignal.com/pricing/)、[プライバシーポリシー](https://humansignal.com/legal/privacy-policy)、[顧客契約](https://humansignal.com/legal/customer-agreement)：料金、データの扱い、会社所在地。",
          "[トラブルシューティング](https://labelstud.io/guide/troubleshooting)、[起動オプション](https://labelstud.io/guide/start)、[エクスポート形式](https://labelstud.io/guide/export) — 設定、ポート、対処法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Labelmeレビュー](/ja/power-local-llm/labelme-review)：オフラインAIの下書きを備えたデスクトップ画像注釈。",
          "[Kilnレビュー](/ja/power-local-llm/kiln-review)：自分のPCで行う評価と合成データ。",
          "[LLaMA-Factoryレビュー](/ja/power-local-llm/llama-factory-review)：ラベル付け後のファインチューニング。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review)：LLMバックエンドの例で使えるローカル実行環境。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-zh.webp",
    title: "Label Studio 评测：一款免费标注五类数据",
    seoTitle: "Label Studio 评测：一款免费标注五类数据",
    intro: "Label Studio 是 [HumanSignal](https://labelstud.io) 开发的开源、自托管数据标注网页应用，用于为机器学习标注图像、文本、音频、视频和时间序列。它可以通过一个独立服务器（ML 后端）让模型生成标签草稿。",
    metaDescription: "Label Studio 免费社区版可在自己的服务器上标注图像、文本、音频、视频和时间序列。提供安装步骤、硬件要求、本地模型连接和常见问题处理。",
    twitterDescription: "Label Studio 评测：一款免费、自托管的标注工具，支持图像、文本、音频、视频和时间序列，含安装步骤与本地模型连接。",
    audience: "想在自己的电脑或服务器上标注训练数据，并想在连接本地模型前了解需要设置什么的人。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Label Studio 评测",
    targetKeywords: [
      "label studio 评测",
      "label studio 本地ai",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio 自托管",
      "label studio 遥测",
      "label studio 社区版和企业版区别"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**一款免费的自托管应用即可标注图像、文本、音频、视频和时间序列：Label Studio 社区版（Apache-2.0）运行在你自己的机器上。** 做本地预标注时请注意：自 1.23.1 起，除非设置 ML_BLOCK_LOCAL_IP=false，否则会拦截 localhost 或私有网络上的模型服务器。",
    quickAnswerTop: {
      zh: {
        question: "Label Studio 能用本地 AI 做预标注吗？",
        answer: "可以，通过 ML 后端：一个运行模型并返回草稿标签供人检查的独立服务器。同一款免费应用覆盖图像、文本、音频、视频和时间序列，示例后端由你自行运行。",
        bullets: [
          "可用 pip、一条 Docker 命令或 Homebrew 安装，在浏览器中使用。",
          "开发方要求至少 8 GB 内存，推荐 16 GB。",
          "支持导出 JSON、COCO、Pascal VOC 等格式。",
          "预标注结果也可以作为文件导入，无需模型服务器。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装之前",
        anchor: "before-you-install"
      },
      {
        label: "Label Studio 是什么",
        anchor: "what-is-label-studio"
      },
      {
        label: "如何获取",
        anchor: "get-it"
      },
      {
        label: "如何设置 Label Studio",
        anchor: "setup"
      },
      {
        label: "系统要求",
        anchor: "requirements"
      },
      {
        label: "连接本地模型",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流与隐私",
        anchor: "data-flow"
      },
      {
        label: "版本与价格",
        anchor: "editions"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "不适合的情况",
        anchor: "who-should-not-use"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studio 是一款需自行托管的开源网页应用，用于为机器学习数据打标签。"
          },
          {
            type: "plain-terms",
            text: "在电脑上启动它，用浏览器打开，给图片、文字或声音做标记，让模型从中学习。"
          }
        ],
        items: [
          "许可与价格：社区版采用 Apache-2.0，免费；付费版本是 Starter Cloud 和 Enterprise。",
          "维护情况：1.23.2 版发布于 2026 年 9 月 29 日，仓库在 2026 年 12 月 22 日有代码修复。",
          "团队：社区版没有用户角色。",
          "开发方：位于旧金山的 HumanSignal, Inc.。"
        ],
        callouts: [
          {
            type: "note",
            text: "本评测依据 2026 年 12 月 25 日读取的文档和源代码。PromptQuorum 未安装、运行或测量过 Label Studio。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Label Studio 之前",
        content: "**放入真实数据前请检查三项默认值：本地网络拦截、数据上报开关，以及所安装的版本。**",
        items: [
          "快速安装看不出的问题：本机上的模型服务器会被拒绝，需要先改设置（见[连接本地模型](#local-models)）。",
          "已知问题：项目在 9 月下旬发布了[安全公告](https://github.com/HumanSignal/label-studio/security/advisories)，其中一项为严重级别（存储型跨站脚本），已在 1.23.1 和 1.23.2 中修复。请使用 1.23.2 或更新版本。",
          "需注意：根据安全指南和 1.23.2 源代码，使用统计和错误报告默认开启（见[数据流与隐私](#data-flow)）。",
          "替代方案：单人在桌面端标注图像可用 [Labelme](/zh/power-local-llm/labelme-review)；需要在一处处理多种数据时，Label Studio 更合适。"
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "Label Studio 是什么",
        content: [
          "**Label Studio 是以网页服务器形式运行的标注工具：先定义标注界面，再导入文件进行标记。** README 列出音频、文本、图像、视频、HTML 和时间序列，支持从文件或云存储导入，并提供 REST API。",
          "界面可用模板或自定义的 XML 配置，一个实例可容纳多个项目和多个账户。代码托管在 [GitHub](https://github.com/HumanSignal/label-studio)。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "如何获取",
        content: [
          "**Label Studio 没有桌面安装程序：以软件包或容器方式安装，然后在 localhost 的 8080 端口打开。**"
        ],
        columns: [
          "方式",
          "获取方法"
        ],
        rows: [
          {
            "方式": "pip",
            "获取方法": "pip install label-studio，然后运行 label-studio"
          },
          {
            "方式": "Docker",
            "获取方法": "[heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio) 镜像，一条 docker run 命令"
          },
          {
            "方式": "Homebrew",
            "获取方法": "brew install humansignal/tap/label-studio"
          },
          {
            "方式": "托管版",
            "获取方法": "在[价格页面](https://humansignal.com/pricing/)申请 Starter Cloud 试用"
          },
          {
            "方式": "官网",
            "获取方法": "[labelstud.io](https://labelstud.io)"
          },
          {
            "方式": "隐私政策",
            "获取方法": "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            "方式": "源代码",
            "获取方法": "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "最新的正式版本是 1.23.2，下载内容为 Python wheel 和源码包。用 pip 升级的用户应阅读其[发布说明](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2)：旧版本把密钥保存在其他本地用户可读取的文件中，说明建议更换该密钥。"
      },
      setup: {
        id: "setup",
        title: "如何设置 Label Studio",
        content: [
          "**安装、注册账号，然后建一个项目。**"
        ],
        numberedItems: [
          "用 `pip install label-studio` 安装（需 Python 3.10 及以上），或运行 `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`。",
          "pip 安装后用 `label-studio` 启动服务器；先决定上报变量（见[数据流与隐私](#data-flow)）。",
          "打开 `http://localhost:8080` 并注册。",
          "创建项目、导入文件，选择标注模板或自己编写配置。",
          "标注几个任务后导出，并在训练代码中检查文件。"
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "系统要求",
        content: [
          "**至少准备 8 GB 内存，磁盘空间会随数据增长。**"
        ],
        columns: [
          "项目",
          "来源说明"
        ],
        rows: [
          {
            "项目": "操作系统",
            "来源说明": "Linux、Windows 或 macOS"
          },
          {
            "项目": "内存",
            "来源说明": "最低 8 GB，推荐 16 GB"
          },
          {
            "项目": "磁盘",
            "来源说明": "SQLite 下每 100 万任务约 2.3 GB；生产环境建议 50 GB"
          },
          {
            "项目": "Python",
            "来源说明": "3.10 或更高（README 和 PyPI）"
          },
          {
            "项目": "数据库",
            "来源说明": "SQLite 3.35+ 或 PostgreSQL 14+"
          },
          {
            "项目": "浏览器",
            "来源说明": "使用最新版 Google Chrome 测试"
          }
        ],
        note: "安装指南中个别位置仍写着 Python 3.6 和 3.8，请以软件包要求的 3.10 为准。Label Studio 本身没有标明 GPU 要求；模型后端另有要求。"
      },
      localModels: {
        id: "local-models",
        title: "连接本地模型",
        content: [
          "**自 1.23.1 版起，ML_BLOCK_LOCAL_IP 默认为 true，位于 localhost 或私有网络的 ML 后端会被拦截。** [1.23.1 发布说明](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1)指出，如果后端在本地运行，应将其设为 false，或调整被拦截的地址范围。",
          "[ML 集成指南](https://labelstud.io/guide/ml)仍以 http://localhost:9090 作为示例地址，我们在该页面上没有找到对这项设置的说明。在 macOS 或 Linux 上用 pip 安装时，可以在启动时指定变量："
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**语言模型。** [llm_interactive 示例](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive)支持 OpenAI、Azure 或 [Ollama](/zh/power-local-llm/ollama-review)；选择 Ollama 时提示词留在自己的硬件上。",
          "**图像分割。** 提供 SAM 2 示例；其 README 在 2024 年 8 月的注记中称 SAM 2 仅能在 GPU 上运行。",
          "**其他示例。** [后端仓库](https://github.com/HumanSignal/label-studio-ml-backend)还列出 OCR、语音识别、目标检测和命名实体模型，多数用 Docker Compose 启动。"
        ],
        callouts: [
          {
            type: "warning",
            text: "关闭该拦截会去掉一项针对服务器端请求伪造（SSRF）的保护。只有当你信任所有能添加模型地址的用户时才应这样做。"
          }
        ]
      },
      usage: {
        id: "usage",
        title: "使用示例",
        content: [
          "**免费版的常见用法：**"
        ],
        items: [
          "**多种数据集中管理：** 一台服务器上放文本、图像、音频、视频和时间序列项目。",
          "**导入草稿标签：** 把固定的预标注当作数据导入，无需模型服务器。",
          "**实时预标注：** 接入 ML 后端并修正它的建议。",
          "**导出：** 文档列出的格式包括 JSON、CSV、COCO、YOLO、Pascal VOC XML、CoNLL2003 和 spaCy。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        content: [
          "**以下来自文档的故障排查和启动页面。**"
        ],
        items: [
          "**8080 端口被占用。** 用 `label-studio start --port 9001` 启动。",
          "**项目页面空白。** 主机地址缺少 `http://` 或 `https://` 可能导致此问题。",
          "**ML 后端显示已断开。** 用 `curl -X GET http://localhost:9090/health` 检查并查看日志。",
          "**看不到预测结果。** 在 Settings 的 Annotation 中启用“Use predictions to pre-label tasks”。",
          "**后端读不到文件。** 素材必须能让后端通过 URL 访问。"
        ]
      },
      privacy: {
        id: "data-flow",
        title: "数据流与隐私",
        content: [
          "**项目和文件保存在运行 Label Studio 的电脑或服务器上，但开源版默认也会向外发送信息。**",
          "[安全指南](https://labelstud.io/guide/security)说明它会收集使用统计，例如页面访问量、标注数量以及标注配置中使用的数据类型。将 COLLECT_ANALYTICS 设为 False 即可关闭。",
          "另外，1.23.2 源码的设置文件带有默认的 [Sentry](https://sentry.io) 地址，用于接收服务器和浏览器的错误报告，并开启了 send_default_pii 选项，这允许 Sentry 库附带与用户相关的请求数据。按所读代码，将 SENTRY_DSN 和 FRONTEND_SENTRY_DSN 置空即不设置该地址。除非 LATEST_VERSION_CHECK 为 false，服务器还会向 PyPI 检查新版本。"
        ],
        callouts: [
          {
            type: "note",
            text: "HumanSignal 的隐私政策（日期为 2019 年 8 月 27 日）将错误报告服务商列在服务提供商之中。"
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "版本与价格",
        content: [
          "**免费的社区版可完成标注；付费版本增加的主要是团队管理功能。**"
        ],
        columns: [
          "版本",
          "价格",
          "差异"
        ],
        rows: [
          {
            "版本": "Community",
            "价格": "免费，Apache-2.0",
            "差异": "无角色、任务分配和审核流程"
          },
          {
            "版本": "Starter Cloud",
            "价格": "每月 $99 起",
            "差异": "托管版；支持角色；最多 12 人"
          },
          {
            "版本": "Enterprise",
            "价格": "需询价",
            "差异": "另有 SSO、操作日志、仪表板"
          }
        ],
        note: "价格页面列出 Starter Cloud 每月 $99，每增加一名用户每月 $49（读取于 2026 年 12 月 25 日）。[版本对比](https://labelstud.io/guide/label_studio_compare)同时将内置的 LLM 预标注列为付费功能；通过 ML 后端的方式在三个版本中都可用。"
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "**熟悉终端或 Docker 的开发者和数据科学家**，希望用一个工具处理多种数据。",
          "**所有人都可查看全部内容的小型项目。**",
          "**数据留在内部的团队**，并会在导入前设置好上报变量。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "不适合的情况",
        items: [
          "**想要双击即用的桌面应用。** Label Studio 是用 pip、Docker 或 Homebrew 启动的网页服务器。",
          "**需要免费的角色或审核队列。** 社区版没有这两项。",
          "**数据不允许任何对外上报。** 导入数据前先设置上报相关变量。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可",
          "主要差异"
        ],
        rows: [
          {
            "应用": "[Labelme](/zh/power-local-llm/labelme-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "GPL-3.0 包；付费应用",
            "主要差异": "单人桌面图像标注"
          },
          {
            "应用": "[Kiln](/zh/power-local-llm/kiln-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费应用；MIT 库",
            "主要差异": "LLM 评测与合成数据"
          },
          {
            "应用": "[LLaMA-Factory](/zh/power-local-llm/llama-factory-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可": "免费 / Apache-2.0",
            "主要差异": "数据标注完成后微调模型"
          }
        ],
        note: "只有 Labelme 与 Label Studio 同属标注工具；另外两款覆盖相邻环节。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "使用预标注一定要模型服务器吗？",
            a: "不需要。文档说明，如果只是加载固定的预标注，可以直接作为数据导入，无需运行 ML 后端。"
          },
          {
            q: "能在没有网络的机器上安装吗？",
            a: "安装指南介绍了在联网电脑上保存 Docker 镜像、复制压缩包并在离线机器上载入的步骤。"
          },
          {
            q: "免费版能多人一起标注吗？",
            a: "可以。账户保存在你的服务器上。若只允许受邀者注册，请将 LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK 设为 true。"
          },
          {
            q: "免费版会在标注时自动训练模型吗？",
            a: "指南称自动化主动学习循环是企业版功能；社区版需要手动排序任务并获取预测。"
          },
          {
            q: "在哪里反馈问题？",
            a: "文档指向 GitHub issues 和社区 Slack；付费版本另有支持门户。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "要在自己的服务器上标注多种数据，Label Studio 是一个成熟且持续维护的选择，免费版采用 Apache-2.0。在处理敏感数据或连接本地模型之前，请安装 1.23.2 或更新版本，决定好上报变量，并在了解后果的情况下调整本地网络选项。需要角色或审核队列的团队应先核算付费版本的费用。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Label Studio 官网](https://labelstud.io)和[安装指南](https://labelstud.io/guide/install.html)：安装方式与要求，读取于 2026 年 12 月 25 日。",
          "[GitHub 仓库](https://github.com/HumanSignal/label-studio)：README、许可证、1.23.1 和 1.23.2 版本、安全公告和带标签的源码。",
          "[ML 集成指南](https://labelstud.io/guide/ml)和 [ML 后端示例](https://github.com/HumanSignal/label-studio-ml-backend)：模型连接。",
          "[安全指南](https://labelstud.io/guide/security)、[注册指南](https://labelstud.io/guide/signup)和[版本对比](https://labelstud.io/guide/label_studio_compare)。",
          "[价格页面](https://humansignal.com/pricing/)、[隐私政策](https://humansignal.com/legal/privacy-policy)和[客户协议](https://humansignal.com/legal/customer-agreement)：价格、数据处理和公司地址。",
          "[故障排查](https://labelstud.io/guide/troubleshooting)、[启动选项](https://labelstud.io/guide/start)和[导出格式](https://labelstud.io/guide/export)——安装、端口与解决办法。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[Labelme 评测](/zh/power-local-llm/labelme-review)：带离线 AI 草稿的桌面图像标注。",
          "[Kiln 评测](/zh/power-local-llm/kiln-review)：在自己电脑上做评测与合成数据。",
          "[LLaMA-Factory 评测](/zh/power-local-llm/llama-factory-review)：标注之后的微调。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review)：LLM 后端示例可使用的本地运行器。",
          "[本地 AI 软件目录](/zh/directory)：本地 AI 工具完整清单。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-ar.webp",
    title: "مراجعة Label Studio: أداة مجانية لخمسة أنواع بيانات",
    seoTitle: "مراجعة Label Studio: أداة مجانية لخمسة أنواع بيانات",
    intro: "Label Studio تطبيق ويب مفتوح المصدر وذاتي الاستضافة لوسم البيانات من [HumanSignal](https://labelstud.io)، يُستخدم للتعليق على الصور والنصوص والصوت والفيديو والسلاسل الزمنية لأغراض تعلم الآلة. ويمكنه طلب مسودات وسوم من نموذج عبر خادم منفصل يسمى خلفية ML.",
    metaDescription: "تسمح النسخة المجتمعية المجانية من Label Studio بوسم الصور والنصوص والصوت والفيديو والسلاسل الزمنية على خادمك. الإعداد وحل المشكلات.",
    twitterDescription: "مراجعة Label Studio: أداة مجانية ذاتية الاستضافة للصور والنصوص والصوت والفيديو والسلاسل الزمنية، مع خطوات الإعداد والنماذج المحلية.",
    audience: "من يسِمون بيانات التدريب على حاسوبهم أو خادمهم ويريدون معرفة ما يجب ضبطه قبل ربط نموذج محلي.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Label Studio",
    targetKeywords: [
      "مراجعة label studio",
      "label studio ذكاء اصطناعي محلي",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio استضافة ذاتية",
      "label studio القياس عن بعد",
      "label studio community مقابل enterprise"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**تطبيق مجاني واحد ذاتي الاستضافة يسم الصور والنصوص والصوت والفيديو والسلاسل الزمنية: النسخة المجتمعية من Label Studio ‏(Apache-2.0) تعمل على جهازك.** وللوسم الأولي المحلي، انتبه إلى أنه منذ 1.23.1 يحجب خوادم النماذج على localhost أو الشبكة الخاصة حتى تضبط ML_BLOCK_LOCAL_IP=false.",
    quickAnswerTop: {
      ar: {
        question: "هل يستطيع Label Studio إجراء وسم أولي بذكاء اصطناعي محلي؟",
        answer: "نعم، عبر خلفية تعلم آلي: خادم منفصل يشغّل النموذج ويعيد وسومًا مبدئية ليراجعها شخص. والتطبيق المجاني نفسه يغطي الصور والنصوص والصوت والفيديو والسلاسل الزمنية، وأنت تشغّل خلفيات الأمثلة بنفسك.",
        bullets: [
          "يُثبَّت عبر pip أو أمر Docker واحد أو Homebrew، ويُستخدم من المتصفح.",
          "تشترط الجهة المطوّرة 8 GB من الذاكرة على الأقل وتوصي بـ 16 GB.",
          "تشمل صيغ التصدير JSON وCOCO وPascal VOC.",
          "يمكن أيضًا استيراد الوسوم الأولية كملف دون أي خادم نماذج."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Label Studio؟",
        anchor: "what-is-label-studio"
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "طريقة إعداد Label Studio",
        anchor: "setup"
      },
      {
        label: "المتطلبات",
        anchor: "requirements"
      },
      {
        label: "ربط نموذج محلي",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "data-flow"
      },
      {
        label: "الإصدارات والسعر",
        anchor: "editions"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "متى لا يناسبك",
        anchor: "who-should-not-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studio تطبيق ويب مفتوح المصدر تستضيفه بنفسك لوسم بيانات تعلم الآلة."
          },
          {
            type: "plain-terms",
            text: "تشغّله على حاسوبك وتفتحه في المتصفح وتضع العلامات على الصور أو النصوص أو الأصوات كي يتعلم منها نموذج."
          }
        ],
        items: [
          "الترخيص والسعر: إصدار Community مرخّص بـ Apache-2.0 ومجاني، والإصداران المدفوعان هما Starter Cloud وEnterprise.",
          "الصيانة: صدر الإصدار 1.23.2 في 29 سبتمبر 2026 وشهد المستودع إصلاحًا برمجيًا في 22 ديسمبر 2026.",
          "الفرق: لا يوفّر إصدار Community أدوارًا للمستخدمين.",
          "الجهة المطوّرة: HumanSignal, Inc. في سان فرانسيسكو."
        ],
        callouts: [
          {
            type: "note",
            text: "تستند هذه المراجعة إلى وثائق وشيفرة مصدرية قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Label Studio أو تشغيله أو قياسه."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Label Studio",
        content: "**تحقق من ثلاثة إعدادات افتراضية قبل إدخال بيانات حقيقية: حجب الشبكة المحلية، ومفاتيح الإرسال، والإصدار المثبّت.**",
        items: [
          "ما لا يظهره التثبيت السريع: يُرفض خادم النماذج على جهازك إلى أن تغيّر إعدادًا (انظر [ربط نموذج محلي](#local-models)).",
          "مشكلة معروفة: نشر المشروع في أواخر سبتمبر [تنبيهات أمنية](https://github.com/HumanSignal/label-studio/security/advisories)، صُنّف أحدها حرجًا (برمجة عابرة للمواقع مخزّنة)، مع إصلاحات في 1.23.1 و1.23.2. استخدم 1.23.2 أو أحدث.",
          "تنبيه: بحسب دليل الأمان وشيفرة 1.23.2، إحصاءات الاستخدام وتقارير الأخطاء مفعّلة منذ البداية (انظر [تدفق البيانات والخصوصية](#data-flow)).",
          "البدائل: [Labelme](/ar/power-local-llm/labelme-review) لشخص واحد يعلّق على الصور من سطح المكتب؛ ويناسب Label Studio عندما تحتاج إلى عدة أنواع بيانات في مكان واحد."
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "ما هو Label Studio؟",
        content: [
          "**Label Studio أداة وسم تعمل كخادم ويب: تحدد شاشة التعليق، وتستورد الملفات، ثم تضع العلامات عليها.** يذكر ملف README الصوت والنص والصور والفيديو وHTML والسلاسل الزمنية، مع الاستيراد من الملفات أو التخزين السحابي وواجهة REST.",
          "تُضبط الشاشات بقوالب أو بإعداد XML خاص بك، وتستوعب النسخة الواحدة عدة مشاريع وحسابات. الشيفرة على [GitHub](https://github.com/HumanSignal/label-studio)."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**ليس لـ Label Studio مثبّت لسطح المكتب: تثبّته كحزمة أو حاوية وتفتحه على localhost بالمنفذ 8080.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول"
        ],
        rows: [
          {
            "الخيار": "pip",
            "طريقة الحصول": "pip install label-studio ثم شغّل label-studio"
          },
          {
            "الخيار": "Docker",
            "طريقة الحصول": "صورة [heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio) بأمر docker run واحد"
          },
          {
            "الخيار": "Homebrew",
            "طريقة الحصول": "brew install humansignal/tap/label-studio"
          },
          {
            "الخيار": "مستضاف",
            "طريقة الحصول": "تجربة Starter Cloud من [صفحة الأسعار](https://humansignal.com/pricing/)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[labelstud.io](https://labelstud.io)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "الإصدار 1.23.2 هو أحدث إصدار موسوم، وتتوفر له حزمة wheel وأرشيف الشيفرة. من يرقّي تثبيت pip فليقرأ [ملاحظات الإصدار](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2): كانت الإصدارات الأقدم تحفظ مفتاحًا سريًا في ملف يمكن لمستخدمين محليين آخرين قراءته، وتنصح الملاحظات باستبداله."
      },
      setup: {
        id: "setup",
        title: "طريقة إعداد Label Studio",
        content: [
          "**ثبّت، ثم أنشئ حسابًا، ثم ابنِ مشروعًا.**"
        ],
        numberedItems: [
          "ثبّت عبر `pip install label-studio` ‏(Python 3.10 أو أحدث) أو نفّذ `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`.",
          "مع pip شغّل الخادم بالأمر `label-studio`، وقرّر متغيرات التقارير أولًا (انظر [تدفق البيانات والخصوصية](#data-flow)).",
          "افتح `http://localhost:8080` وسجّل.",
          "أنشئ مشروعًا واستورد ملفاتك واختر قالب وسم أو اكتب إعدادك.",
          "سِم بعض المهام ثم صدّرها وافحص الملف في شيفرة التدريب."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**خطّط لذاكرة لا تقل عن 8 GB ومساحة قرص تزداد مع بياناتك.**"
        ],
        columns: [
          "البند",
          "ما تقوله المصادر"
        ],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "Linux أو Windows أو macOS"
          },
          {
            "البند": "الذاكرة",
            "ما تقوله المصادر": "8 GB حدًا أدنى، ويوصى بـ 16 GB"
          },
          {
            "البند": "القرص",
            "ما تقوله المصادر": "نحو 2.3 GB لكل مليون مهمة مع SQLite؛ 50 GB للإنتاج"
          },
          {
            "البند": "Python",
            "ما تقوله المصادر": "3.10 أو أحدث (README وPyPI)"
          },
          {
            "البند": "قاعدة البيانات",
            "ما تقوله المصادر": "SQLite 3.35+ أو PostgreSQL 14+"
          },
          {
            "البند": "المتصفح",
            "ما تقوله المصادر": "اختُبر على أحدث Google Chrome"
          }
        ],
        note: "ما زال دليل التثبيت يذكر Python 3.6 و3.8 في بعض المواضع؛ اتبع شرط الحزمة 3.10. لا يُذكر شرط GPU لـ Label Studio نفسه، ولخلفية النموذج متطلباتها الخاصة."
      },
      localModels: {
        id: "local-models",
        title: "ربط نموذج محلي",
        content: [
          "**منذ الإصدار 1.23.1 تكون قيمة ML_BLOCK_LOCAL_IP هي true افتراضيًا، فتُحجب خلفية ML على localhost أو على شبكة خاصة.** وتنص [ملاحظات الإصدار 1.23.1](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1) على ضبطها على false أو تعديل نطاقات العناوين المحجوبة إذا كانت خلفيتك محلية.",
          "ما زال [دليل دمج ML](https://labelstud.io/guide/ml) يعرض http://localhost:9090 عنوانًا للمثال، ولم نجد في تلك الصفحة ذكرًا للإعداد. ومع تثبيت pip على macOS أو Linux يمكن ضبط المتغير عند التشغيل:"
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**النماذج اللغوية.** يقبل [مثال llm_interactive](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive) OpenAI أو Azure أو [Ollama](/ar/power-local-llm/ollama-review) مزوّدًا؛ ومع Ollama تبقى الأوامر النصية على عتادك.",
          "**تجزئة الصور.** يوجد مثال لـ SAM 2، ويذكر ملفه README في ملاحظة مؤرخة بأغسطس 2024 أن SAM 2 يعمل على GPU فقط.",
          "**أمثلة أخرى.** يضم [مستودع الخلفيات](https://github.com/HumanSignal/label-studio-ml-backend) أيضًا OCR والتعرف على الكلام وكشف الأجسام وتمييز الكيانات، ويُشغَّل معظمها بـ Docker Compose."
        ],
        callouts: [
          {
            type: "warning",
            text: "إيقاف الحجب يزيل وسيلة حماية من تزوير الطلبات من جانب الخادم (SSRF). لا تفعل ذلك إلا إذا كنت تثق بكل من يستطيع إضافة عنوان نموذج."
          }
        ]
      },
      usage: {
        id: "usage",
        title: "أمثلة على الاستخدام",
        content: [
          "**استخدامات شائعة في النسخة المجانية:**"
        ],
        items: [
          "**بيانات متنوعة في مكان واحد:** مشاريع نص وصورة وصوت وفيديو وسلاسل زمنية على خادم واحد.",
          "**استيراد وسوم مبدئية:** حمّل وسومًا مسبقة ثابتة دون خادم نماذج.",
          "**الوسم الأولي المباشر:** صِل خلفية تعلم آلي وصحّح اقتراحاتها.",
          "**التصدير:** من الصيغ الموثقة JSON وCSV وCOCO وYOLO وPascal VOC XML وCoNLL2003 وspaCy."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        content: [
          "**هذه النقاط من صفحات استكشاف الأخطاء والتشغيل في التوثيق.**"
        ],
        items: [
          "**المنفذ 8080 مشغول.** شغّل بالأمر `label-studio start --port 9001`.",
          "**صفحة مشروع بيضاء.** قد يسببها عنوان مضيف دون `http://` أو `https://`.",
          "**تظهر الخلفية غير متصلة.** افحصها بالأمر `curl -X GET http://localhost:9090/health` واقرأ سجلاتها.",
          "**التنبؤات لا تظهر.** فعّل «Use predictions to pre-label tasks» في Settings ثم Annotation.",
          "**الخلفية لا تقرأ ملفاتك.** يجب أن تكون الملفات متاحة لها عبر عنوان URL."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**تُحفظ مشاريعك وملفاتك على الجهاز الذي يشغّل Label Studio، لكن النسخة مفتوحة المصدر ترسل بيانات إلى الخارج افتراضيًا أيضًا.**",
          "يذكر [دليل الأمان](https://labelstud.io/guide/security) أنه يجمع إحصاءات استخدام مثل زيارات الصفحات وعدد التعليقات وأنواع البيانات في إعدادات الوسم. ويوقف ضبط COLLECT_ANALYTICS على False ذلك.",
          "وبشكل منفصل يتضمن ملف الإعدادات في شيفرة 1.23.2 عنوان [Sentry](https://sentry.io) افتراضيًا لتقارير أخطاء الخادم والمتصفح، مع تفعيل خيار send_default_pii الذي يسمح لمكتبة Sentry بإرفاق بيانات طلبات متعلقة بالمستخدم. وبحسب الشيفرة التي قرأناها، فإن ترك SENTRY_DSN وFRONTEND_SENTRY_DSN فارغين يبقيه غير مضبوط. كما يتحقق الخادم من PyPI بحثًا عن إصدار أحدث ما لم تكن LATEST_VERSION_CHECK بقيمة false."
        ],
        callouts: [
          {
            type: "note",
            text: "وتذكر سياسة خصوصية HumanSignal، المؤرخة في 27 أغسطس 2019، مزوّدي تقارير الأخطاء ضمن مزوّدي الخدمات."
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "الإصدارات والسعر",
        content: [
          "**يغطي إصدار Community المجاني أعمال الوسم؛ أما ما تضيفه الإصدارات المدفوعة فهو إدارة الفرق.**"
        ],
        columns: [
          "الإصدار",
          "السعر",
          "الفروق"
        ],
        rows: [
          {
            "الإصدار": "Community",
            "السعر": "مجاني، Apache-2.0",
            "الفروق": "بلا أدوار أو إسناد أو مراجعة"
          },
          {
            "الإصدار": "Starter Cloud",
            "السعر": "من $99 شهريًا",
            "الفروق": "مستضاف؛ أدوار؛ حتى 12 مستخدمًا"
          },
          {
            "الإصدار": "Enterprise",
            "السعر": "عند الطلب",
            "الفروق": "يضيف SSO والسجلات ولوحات المتابعة"
          }
        ],
        note: "تذكر صفحة الأسعار Starter Cloud بسعر $99 شهريًا مع $49 شهريًا لكل مستخدم إضافي، وقد قُرئت في 25 ديسمبر 2026. وتصنّف [مقارنة الإصدارات](https://labelstud.io/guide/label_studio_compare) الوسم الأولي المدمج بنماذج LLM ضمن المزايا المدفوعة أيضًا، بينما يتوفر مسار خلفية ML في الإصدارات الثلاثة."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المطوّرون وعلماء البيانات** المرتاحون للطرفية أو Docker ويريدون أداة واحدة لعدة أنواع من البيانات.",
          "**المشاريع الصغيرة** التي يمكن للجميع فيها رؤية كل شيء.",
          "**الفرق التي تبقي بياناتها داخلها** وتضبط متغيرات الإرسال قبل الاستيراد."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "متى لا يناسبك",
        items: [
          "**تريد تطبيق سطح مكتب يعمل بنقرتين.** يعمل Label Studio خادم ويب تشغّله عبر pip أو Docker أو Homebrew.",
          "**تحتاج أدوارًا أو طوابير مراجعة مجانًا.** النسخة المجتمعية لا توفرها.",
          "**يجب ألا تُرسل بياناتك أي تقرير للخارج.** اضبط متغيرات التقارير قبل استيراد أي شيء."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[Labelme](/ar/power-local-llm/labelme-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "حزمة GPL-3.0؛ تطبيق مدفوع",
            "الفرق الرئيسي": "تعليق الصور من سطح المكتب لشخص واحد"
          },
          {
            "التطبيق": "[Kiln](/ar/power-local-llm/kiln-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "تطبيق مجاني؛ مكتبة MIT",
            "الفرق الرئيسي": "تقييمات وبيانات اصطناعية لنماذج LLM"
          },
          {
            "التطبيق": "[LLaMA-Factory](/ar/power-local-llm/llama-factory-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "ضبط النماذج بعد وسم البيانات"
          }
        ],
        note: "Labelme وحده أداة تعليق مثل Label Studio، والأداتان الأخريان تغطيان خطوتين مجاورتين."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى خادم نماذج لاستخدام الوسوم الأولية؟",
            a: "لا. تقول الوثائق إنه يمكن استيراد وسوم أولية ثابتة كبيانات دون تشغيل خلفية ML."
          },
          {
            q: "هل يمكن تثبيته على جهاز دون إنترنت؟",
            a: "يشرح دليل التثبيت حفظ صورة Docker على حاسوب متصل، ثم نسخ الأرشيف وتحميله على الجهاز غير المتصل."
          },
          {
            q: "هل يستطيع عدة أشخاص الوسم في الإصدار المجاني؟",
            a: "نعم. تُحفظ الحسابات على خادمك. اضبط LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK على true إذا أردت أن يسجّل المدعوون فقط."
          },
          {
            q: "هل يدرّب الإصدار المجاني نموذجًا تلقائيًا أثناء الوسم؟",
            a: "بحسب الدليل، حلقات التعلم النشط الآلية ميزة في Enterprise؛ وفي Community ترتّب المهام وتجلب التنبؤات يدويًا."
          },
          {
            q: "أين أبلّغ عن مشكلة؟",
            a: "تحيل الوثائق إلى قضايا GitHub وSlack المجتمع، ويأتي مع الإصدارات المدفوعة بوابة دعم."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "يعد Label Studio خيارًا ناضجًا تستمر صيانته لوسم أنواع متعددة من البيانات على خادمك، مع إصدار مجاني بترخيص Apache-2.0. قبل استخدامه مع بيانات حساسة أو نموذج محلي، ثبّت 1.23.2 أو أحدث، واحسم أمر متغيرات الإرسال، واضبط خيار الشبكة المحلية عن وعي. وعلى الفرق التي تحتاج إلى أدوار أو طوابير مراجعة أن تحسب كلفة الإصدارات المدفوعة أولًا."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Label Studio](https://labelstud.io) و[دليل التثبيت](https://labelstud.io/guide/install.html): طرق التثبيت والمتطلبات، قُرئا في 25 ديسمبر 2026.",
          "[مستودع GitHub](https://github.com/HumanSignal/label-studio): ملف README والترخيص والإصداران 1.23.1 و1.23.2 والتنبيهات الأمنية والشيفرة الموسومة.",
          "[دليل دمج ML](https://labelstud.io/guide/ml) و[أمثلة الخلفيات](https://github.com/HumanSignal/label-studio-ml-backend): ربط النماذج.",
          "[دليل الأمان](https://labelstud.io/guide/security) و[دليل التسجيل](https://labelstud.io/guide/signup) و[مقارنة الإصدارات](https://labelstud.io/guide/label_studio_compare).",
          "[صفحة الأسعار](https://humansignal.com/pricing/) و[سياسة الخصوصية](https://humansignal.com/legal/privacy-policy) و[اتفاقية العملاء](https://humansignal.com/legal/customer-agreement): الأسعار ومعالجة البيانات وعنوان الشركة.",
          "[استكشاف الأخطاء](https://labelstud.io/guide/troubleshooting) و[خيارات التشغيل](https://labelstud.io/guide/start) و[صيغ التصدير](https://labelstud.io/guide/export) — الإعداد والمنافذ والحلول."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة Labelme](/ar/power-local-llm/labelme-review): تعليق على الصور من سطح المكتب بمسودات ذكاء اصطناعي دون اتصال.",
          "[مراجعة Kiln](/ar/power-local-llm/kiln-review): تقييمات وبيانات اصطناعية على حاسوبك.",
          "[مراجعة LLaMA-Factory](/ar/power-local-llm/llama-factory-review): الضبط الدقيق بعد الوسم.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review): مشغّل محلي يمكن أن يستخدمه مثال خلفية LLM.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Productivity & Knowledge Tools",
    heroImage: "/images/label-studio-review-hero-ko.webp",
    title: "Label Studio 리뷰: 다섯 가지 데이터를 무료로 라벨링",
    seoTitle: "Label Studio 리뷰: 다섯 가지 데이터 무료 라벨링",
    intro: "Label Studio는 [HumanSignal](https://labelstud.io)이 만든 오픈소스 셀프 호스팅 데이터 라벨링 웹 앱입니다. 머신러닝용 이미지, 텍스트, 오디오, 비디오, 시계열에 주석을 답니다. ML 백엔드라는 별도 서버를 통해 모델에게 라벨 초안을 요청할 수 있습니다. 이 리뷰는 2026년 12월 25일에 읽은 공식 문서, GitHub 저장소, 1.23.2 소스 코드, HumanSignal 정책을 바탕으로 합니다.",
    metaDescription: "Label Studio 무료 커뮤니티 에디션은 이미지, 텍스트, 오디오, 비디오, 시계열을 내 서버에서 라벨링합니다. 설치, 사양, 로컬 모델, 문제 해결.",
    twitterDescription: "Label Studio 리뷰: 이미지, 텍스트, 오디오, 비디오, 시계열을 지원하는 무료 셀프 호스팅 도구. 설치 단계와 로컬 모델 연결.",
    audience: "자신의 컴퓨터나 서버에서 학습 데이터에 라벨을 달고, 로컬 모델을 연결하기 전에 무엇을 설정해야 하는지 알고 싶은 분들을 위한 글입니다.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Label Studio 리뷰",
    targetKeywords: [
      "label studio 리뷰",
      "label studio 로컬 ai",
      "label studio ml backend localhost",
      "label studio ollama",
      "label studio 셀프 호스팅",
      "label studio 텔레메트리",
      "label studio community enterprise 차이"
    ],
    current_models_mentioned: [
      "SAM 2"
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**무료 셀프 호스팅 앱 하나로 이미지, 텍스트, 오디오, 비디오, 시계열에 라벨을 붙입니다. Label Studio 커뮤니티 에디션(Apache-2.0)은 내 컴퓨터에서 실행됩니다.** 로컬 사전 라벨링 시에는 1.23.1부터 ML_BLOCK_LOCAL_IP=false를 설정하기 전까지 localhost나 사설망의 모델 서버가 차단된다는 점에 유의하십시오.",
    quickAnswerTop: {
      ko: {
        question: "Label Studio는 로컬 AI로 사전 라벨링을 할 수 있습니까?",
        answer: "네, ML 백엔드를 통해 가능합니다. 별도 서버가 모델을 실행해 사람이 확인할 초안 라벨을 돌려줍니다. 같은 무료 앱이 이미지, 텍스트, 오디오, 비디오, 시계열을 다루며 예제 백엔드는 직접 실행합니다.",
        bullets: [
          "pip, Docker 명령 한 줄 또는 Homebrew로 설치하고 브라우저에서 사용합니다.",
          "개발사는 RAM 8 GB 이상을 요구하고 16 GB를 권장합니다.",
          "JSON, COCO, Pascal VOC 등의 형식으로 내보낼 수 있습니다.",
          "사전 주석은 파일로 가져올 수도 있으며 모델 서버가 필요 없습니다."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치하기 전에",
        anchor: "before-you-install"
      },
      {
        label: "Label Studio란 무엇입니까",
        anchor: "what-is-label-studio"
      },
      {
        label: "받는 방법",
        anchor: "get-it"
      },
      {
        label: "Label Studio 설정 방법",
        anchor: "setup"
      },
      {
        label: "시스템 요구 사항",
        anchor: "requirements"
      },
      {
        label: "로컬 모델 연결",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "data-flow"
      },
      {
        label: "에디션과 가격",
        anchor: "editions"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "맞지 않는 경우",
        anchor: "who-should-not-use"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "결론",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "함께 읽기",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Label Studio는 머신러닝 데이터에 라벨을 달기 위해 직접 호스팅하는 오픈소스 웹 앱입니다."
          },
          {
            type: "plain-terms",
            text: "컴퓨터에서 실행한 뒤 브라우저로 열어, 모델이 배울 수 있도록 사진이나 글, 소리에 표시를 합니다."
          }
        ],
        items: [
          "라이선스와 가격: Community Edition은 Apache-2.0이며 무료입니다. 유료 에디션은 Starter Cloud와 Enterprise입니다.",
          "유지보수: 버전 1.23.2는 2026년 9월 29일에 출시되었고 저장소에는 2026년 12월 22일 코드 수정이 있었습니다.",
          "팀: Community Edition에는 사용자 역할이 없습니다.",
          "개발사: 샌프란시스코의 HumanSignal, Inc.입니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 2026년 12월 25일에 읽은 문서와 소스 코드를 바탕으로 합니다. PromptQuorum은 Label Studio를 설치, 실행, 측정하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Label Studio를 설치하기 전에",
        content: "**실제 데이터를 넣기 전에 로컬 네트워크 차단, 정보 전송 설정, 설치할 버전 세 가지 기본값을 확인하십시오.**",
        items: [
          "빠른 설치로는 드러나지 않는 점: 내 컴퓨터의 모델 서버는 설정을 바꾸기 전까지 거부됩니다([로컬 모델 연결](#local-models) 참고).",
          "알려진 문제: 9월 말에 [보안 권고](https://github.com/HumanSignal/label-studio/security/advisories)가 공개되었고, 그중 하나는 심각 등급(저장형 크로스 사이트 스크립팅)입니다. 1.23.1과 1.23.2에서 수정되었으므로 1.23.2 이상을 사용하십시오.",
          "주의: 보안 안내서와 1.23.2 소스 코드에 따르면 사용 통계와 오류 보고가 처음부터 켜져 있습니다([데이터 흐름과 개인정보](#data-flow) 참고).",
          "대안: 한 사람이 데스크톱에서 이미지를 주석 처리한다면 [Labelme](/ko/power-local-llm/labelme-review)가 있고, 여러 데이터 유형을 한곳에서 다뤄야 한다면 Label Studio가 맞습니다."
        ]
      },
      overview: {
        id: "what-is-label-studio",
        title: "Label Studio란 무엇입니까",
        content: [
          "**Label Studio는 웹 서버로 실행되는 라벨링 도구입니다. 주석 화면을 정의하고 파일을 가져와 표시합니다.** README에는 오디오, 텍스트, 이미지, 비디오, HTML, 시계열이 나열되어 있으며, 파일이나 클라우드 저장소에서 가져오기와 REST API를 지원합니다.",
          "화면은 템플릿이나 직접 작성한 XML 설정으로 구성하며, 하나의 인스턴스에 여러 프로젝트와 계정을 둘 수 있습니다. 코드는 [GitHub](https://github.com/HumanSignal/label-studio)에 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "받는 방법",
        content: [
          "**Label Studio에는 데스크톱 설치 프로그램이 없습니다. 패키지나 컨테이너로 설치해 localhost의 8080 포트에서 엽니다.**"
        ],
        columns: [
          "방법",
          "받는 절차"
        ],
        rows: [
          {
            "방법": "pip",
            "받는 절차": "pip install label-studio 후 label-studio 실행"
          },
          {
            "방법": "Docker",
            "받는 절차": "[heartexlabs/label-studio](https://hub.docker.com/r/heartexlabs/label-studio) 이미지를 docker run으로 실행"
          },
          {
            "방법": "Homebrew",
            "받는 절차": "brew install humansignal/tap/label-studio"
          },
          {
            "방법": "호스팅",
            "받는 절차": "[가격 페이지](https://humansignal.com/pricing/)에서 Starter Cloud 체험"
          },
          {
            "방법": "웹사이트",
            "받는 절차": "[labelstud.io](https://labelstud.io)"
          },
          {
            "방법": "개인정보 처리방침",
            "받는 절차": "[humansignal.com/legal/privacy-policy](https://humansignal.com/legal/privacy-policy)"
          },
          {
            "방법": "소스 코드",
            "받는 절차": "[HumanSignal/label-studio](https://github.com/HumanSignal/label-studio)"
          }
        ],
        note: "최신 태그 릴리스는 1.23.2이며 Python wheel과 소스 아카이브가 제공됩니다. pip 설치를 업그레이드한다면 [릴리스 노트](https://github.com/HumanSignal/label-studio/releases/tag/1.23.2)를 읽으십시오. 이전 버전은 비밀 키를 다른 로컬 사용자가 읽을 수 있는 파일에 저장했으며, 노트는 키 교체를 안내합니다."
      },
      setup: {
        id: "setup",
        title: "Label Studio 설정 방법",
        content: [
          "**설치하고 계정을 만든 뒤 프로젝트를 하나 구성합니다.**"
        ],
        numberedItems: [
          "`pip install label-studio`(Python 3.10 이상)로 설치하거나 `docker run -it -p 8080:8080 -v $(pwd)/mydata:/label-studio/data heartexlabs/label-studio:latest`를 실행합니다.",
          "pip 설치라면 `label-studio`로 서버를 시작합니다. 먼저 보고 변수를 정하십시오([데이터 흐름과 개인정보](#data-flow) 참고).",
          "`http://localhost:8080`을 열고 가입합니다.",
          "프로젝트를 만들고 파일을 가져온 뒤 라벨링 템플릿을 고르거나 직접 작성합니다.",
          "몇 건을 라벨링해 내보내고 학습 코드에서 파일을 확인합니다."
        ]
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "시스템 요구 사항",
        content: [
          "**RAM은 최소 8 GB, 디스크는 데이터가 늘어나는 만큼 준비하십시오.**"
        ],
        columns: [
          "항목",
          "출처의 설명"
        ],
        rows: [
          {
            "항목": "운영체제",
            "출처의 설명": "Linux, Windows, macOS"
          },
          {
            "항목": "메모리",
            "출처의 설명": "최소 8 GB, 권장 16 GB"
          },
          {
            "항목": "디스크",
            "출처의 설명": "SQLite 기준 100만 작업당 약 2.3 GB, 운영용 50 GB"
          },
          {
            "항목": "Python",
            "출처의 설명": "3.10 이상(README와 PyPI)"
          },
          {
            "항목": "데이터베이스",
            "출처의 설명": "SQLite 3.35+ 또는 PostgreSQL 14+"
          },
          {
            "항목": "브라우저",
            "출처의 설명": "최신 Google Chrome으로 검증"
          }
        ],
        note: "설치 안내서에는 일부에 Python 3.6과 3.8이 남아 있으므로 패키지 요구 사항인 3.10을 따르십시오. Label Studio 자체에는 GPU 요구 사항이 명시되어 있지 않으며, 모델 백엔드는 별도의 요구 사항이 있습니다."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 연결",
        content: [
          "**1.23.1 버전부터 ML_BLOCK_LOCAL_IP의 기본값은 true이므로, localhost나 사설망의 ML 백엔드는 차단됩니다.** [1.23.1 릴리스 노트](https://github.com/HumanSignal/label-studio/releases/tag/1.23.1)는 백엔드가 로컬에서 실행되면 false로 설정하거나 차단 주소 범위를 조정하라고 안내합니다.",
          "[ML 연동 안내서](https://labelstud.io/guide/ml)는 지금도 http://localhost:9090을 예시 주소로 보여 주는데, 해당 페이지에서는 이 설정에 대한 언급을 찾지 못했습니다. macOS나 Linux에서 pip로 설치했다면 시작할 때 변수를 지정할 수 있습니다."
        ],
        codeBlock: "ML_BLOCK_LOCAL_IP=false label-studio",
        codeLanguage: "bash",
        items: [
          "**언어 모델.** [llm_interactive 예제](https://github.com/HumanSignal/label-studio-ml-backend/tree/master/label_studio_ml/examples/llm_interactive)는 OpenAI, Azure 또는 [Ollama](/ko/power-local-llm/ollama-review)를 제공자로 받습니다. Ollama를 고르면 프롬프트가 자체 하드웨어에 남습니다.",
          "**이미지 분할.** SAM 2 예제가 있으며, README의 2024년 8월 주석에는 SAM 2가 GPU에서만 실행된다고 적혀 있습니다.",
          "**기타 예제.** [백엔드 저장소](https://github.com/HumanSignal/label-studio-ml-backend)에는 OCR, 음성 인식, 객체 탐지, 개체명 모델도 있으며 대부분 Docker Compose로 시작합니다."
        ],
        callouts: [
          {
            type: "warning",
            text: "이 차단을 끄면 서버 측 요청 위조(SSRF)에 대한 보호 장치 하나가 사라집니다. 모델 주소를 추가할 수 있는 모든 사용자를 신뢰할 때만 끄십시오."
          }
        ]
      },
      usage: {
        id: "usage",
        title: "사용 예시",
        content: [
          "**무료 에디션의 주요 쓰임:**"
        ],
        items: [
          "**여러 데이터를 한곳에:** 텍스트, 이미지, 오디오, 비디오, 시계열 프로젝트를 서버 하나에.",
          "**초안 라벨 가져오기:** 모델 서버 없이 고정된 사전 주석을 데이터로 불러옵니다.",
          "**실시간 사전 라벨링:** ML 백엔드를 연결하고 제안을 고칩니다.",
          "**내보내기:** 문서에는 JSON, CSV, COCO, YOLO, Pascal VOC XML, CoNLL2003, spaCy 등이 있습니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        content: [
          "**문서의 문제 해결과 시작 페이지에 나온 항목입니다.**"
        ],
        items: [
          "**8080 포트가 사용 중.** `label-studio start --port 9001`로 시작합니다.",
          "**프로젝트 화면이 비어 있음.** `http://`나 `https://` 없는 호스트 지정이 원인일 수 있습니다.",
          "**ML 백엔드가 Disconnected로 표시됨.** `curl -X GET http://localhost:9090/health`로 확인하고 로그를 봅니다.",
          "**예측이 보이지 않음.** Settings의 Annotation에서 “Use predictions to pre-label tasks”를 켭니다.",
          "**백엔드가 파일을 못 읽음.** 파일은 백엔드가 URL로 접근할 수 있어야 합니다."
        ]
      },
      privacy: {
        id: "data-flow",
        title: "데이터 흐름과 개인정보",
        content: [
          "**프로젝트와 파일은 Label Studio를 실행하는 컴퓨터나 서버에 저장되지만, 오픈소스판은 기본적으로 외부에도 정보를 보냅니다.**",
          "[보안 안내서](https://labelstud.io/guide/security)에 따르면 페이지 방문, 주석 수, 라벨 설정에 쓰인 데이터 유형 같은 사용 통계를 수집합니다. COLLECT_ANALYTICS를 False로 하면 꺼집니다.",
          "이와 별도로 1.23.2 소스의 설정 파일에는 서버와 브라우저의 오류 보고용 [Sentry](https://sentry.io) 주소가 기본값으로 들어 있고, send_default_pii 옵션이 켜져 있습니다. 이 옵션은 Sentry 라이브러리가 사용자 관련 요청 데이터를 첨부하도록 허용합니다. 읽은 코드에 따르면 SENTRY_DSN과 FRONTEND_SENTRY_DSN을 비워 두면 설정되지 않습니다. LATEST_VERSION_CHECK가 false가 아니면 PyPI에서 새 버전도 확인합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "2019년 8월 27일자 HumanSignal 개인정보 처리방침은 서비스 제공업체에 오류 보고 업체를 포함하고 있습니다."
          }
        ]
      },
      editions: {
        id: "editions",
        itemHeadings: true,
        title: "에디션과 가격",
        content: [
          "**무료 Community Edition으로 라벨링은 가능하며, 유료 에디션이 더하는 것은 팀 관리 기능입니다.**"
        ],
        columns: [
          "에디션",
          "가격",
          "차이"
        ],
        rows: [
          {
            "에디션": "Community",
            "가격": "무료, Apache-2.0",
            "차이": "역할, 할당, 검토 절차 없음"
          },
          {
            "에디션": "Starter Cloud",
            "가격": "월 $99부터",
            "차이": "호스팅형, 역할 지원, 최대 12명"
          },
          {
            "에디션": "Enterprise",
            "가격": "문의",
            "차이": "SSO, 활동 로그, 대시보드 추가"
          }
        ],
        note: "가격 페이지는 Starter Cloud를 월 $99, 추가 사용자 1명당 월 $49로 표시합니다(2026년 12월 25일 확인). 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. [에디션 비교](https://labelstud.io/guide/label_studio_compare)는 내장 LLM 사전 라벨링도 유료 기능으로 표시합니다. ML 백엔드 방식은 세 에디션 모두에서 쓸 수 있습니다."
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "**터미널이나 Docker에 익숙한 개발자와 데이터 과학자**로, 여러 데이터 유형을 한 도구로 다루려는 분.",
          "**모두가 모든 것을 봐도 되는 소규모 프로젝트.**",
          "**데이터를 내부에 두는 팀**으로, 가져오기 전에 전송 변수를 설정할 수 있는 곳."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "맞지 않는 경우",
        items: [
          "**더블 클릭하는 데스크톱 앱을 원한다면.** Label Studio는 pip, Docker, Homebrew로 실행하는 웹 서버입니다.",
          "**무료로 역할이나 검수 대기열이 필요하다면.** 커뮤니티 에디션에는 둘 다 없습니다.",
          "**어떤 외부 전송도 허용되지 않는 데이터라면.** 가져오기 전에 보고 관련 변수를 설정하십시오."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[Labelme](/ko/power-local-llm/labelme-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "GPL-3.0 패키지, 유료 앱",
            "주요 차이": "1인용 데스크톱 이미지 주석"
          },
          {
            "앱": "[Kiln](/ko/power-local-llm/kiln-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 앱, MIT 라이브러리",
            "주요 차이": "LLM 평가와 합성 데이터"
          },
          {
            "앱": "[LLaMA-Factory](/ko/power-local-llm/llama-factory-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "라벨링 후 모델 미세 조정"
          }
        ],
        note: "Label Studio 같은 주석 도구는 Labelme뿐이며, 나머지 둘은 인접 단계를 다룹니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "사전 주석을 쓰려면 모델 서버가 필요합니까?",
            a: "아닙니다. 문서에 따르면 고정된 사전 주석은 ML 백엔드 없이 데이터로 가져올 수 있습니다."
          },
          {
            q: "인터넷이 없는 컴퓨터에도 설치할 수 있습니까?",
            a: "설치 안내서는 연결된 컴퓨터에서 Docker 이미지를 저장한 뒤 압축 파일을 옮겨 오프라인 컴퓨터에서 불러오는 방법을 설명합니다."
          },
          {
            q: "무료판에서 여러 사람이 라벨을 달 수 있습니까?",
            a: "가능합니다. 계정은 자신의 서버에 저장됩니다. 초대받은 사람만 가입하게 하려면 LABEL_STUDIO_DISABLE_SIGNUP_WITHOUT_LINK를 true로 설정하십시오."
          },
          {
            q: "무료판은 라벨을 다는 동안 모델을 자동으로 학습합니까?",
            a: "안내서에 따르면 자동 능동 학습 루프는 Enterprise 기능입니다. Community Edition에서는 작업 정렬과 예측 가져오기를 직접 합니다."
          },
          {
            q: "문제는 어디에 신고합니까?",
            a: "문서는 GitHub 이슈와 커뮤니티 Slack을 안내합니다. 지원 포털은 유료 에디션에 포함됩니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Label Studio는 여러 유형의 데이터를 자체 서버에서 라벨링하기 위한 성숙하고 꾸준히 관리되는 선택지이며, 무료판은 Apache-2.0입니다. 민감한 데이터나 로컬 모델과 함께 쓰기 전에 1.23.2 이상을 설치하고, 전송 변수를 정하고, 로컬 네트워크 옵션을 이해한 상태에서 설정하십시오. 역할이나 검토 대기열이 필요한 팀은 유료 에디션 비용을 먼저 확인해야 합니다."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Label Studio 웹사이트](https://labelstud.io)와 [설치 안내서](https://labelstud.io/guide/install.html): 설치 방법과 요구 사항, 2026년 12월 25일 확인.",
          "[GitHub 저장소](https://github.com/HumanSignal/label-studio): README, 라이선스, 1.23.1과 1.23.2 릴리스, 보안 권고, 태그된 소스 코드.",
          "[ML 연동 안내서](https://labelstud.io/guide/ml)와 [ML 백엔드 예제](https://github.com/HumanSignal/label-studio-ml-backend): 모델 연결.",
          "[보안 안내서](https://labelstud.io/guide/security), [가입 안내서](https://labelstud.io/guide/signup), [에디션 비교](https://labelstud.io/guide/label_studio_compare).",
          "[가격 페이지](https://humansignal.com/pricing/), [개인정보 처리방침](https://humansignal.com/legal/privacy-policy), [고객 계약](https://humansignal.com/legal/customer-agreement): 가격, 데이터 처리, 회사 주소.",
          "[문제 해결](https://labelstud.io/guide/troubleshooting), [시작 옵션](https://labelstud.io/guide/start), [내보내기 형식](https://labelstud.io/guide/export) — 설치, 포트, 해결법."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[Labelme 리뷰](/ko/power-local-llm/labelme-review): 오프라인 AI 초안을 제공하는 데스크톱 이미지 주석.",
          "[Kiln 리뷰](/ko/power-local-llm/kiln-review): 내 컴퓨터에서 하는 평가와 합성 데이터.",
          "[LLaMA-Factory 리뷰](/ko/power-local-llm/llama-factory-review): 라벨링 이후의 미세 조정.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review): LLM 백엔드 예제에서 쓸 수 있는 로컬 실행기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
