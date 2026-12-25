// Power Local LLM — FeatureAppPost review: vLLM-Omni

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni Must Match Your vLLM Version: Check First',
    seoTitle: 'vLLM-Omni Must Match Your vLLM Version: Check First',
    intro: 'vLLM-Omni is an Apache-2.0 framework that extends vLLM to serve models that handle text, images, audio, video and robot actions. This review is based on the [project documentation](https://docs.vllm.ai/projects/vllm-omni/en/latest/), repository and releases, read on 25 December 2026; PromptQuorum has not installed or tested vLLM-Omni.',
    metaDescription: 'vLLM-Omni serves image, audio and video models, but it needs the matching vLLM release on Linux. Python version, GPU memory and alternatives.',
    twitterDescription: 'vLLM-Omni review: the version pairing, platform limits and hardware to plan for.',
    audience: 'Developers who want to serve local AI models for images, audio or video and need the setup limits first.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni Review',
    targetKeywords: [
      'vLLM-Omni review',
      'vLLM-Omni install',
      'vLLM-Omni requirements',
      'vLLM-Omni Windows',
      'vLLM omni modality',
      'multimodal model serving',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    originalSource: 'https://docs.vllm.ai/projects/vllm-omni/en/latest/',
    nugget: {
      angle: 'must match your vLLM version',
      fact: 'vLLM-Omni depends on the matching major and minor release of vLLM; the published wheels of release 0.34.0 pair with vLLM 0.34.0, on Linux and Python 3.12, with no native Windows support.',
      sourceUrl: 'https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**vLLM-Omni is a serving framework for your own GPUs, not a desktop app.** **Install it in a fresh environment with the matching vLLM release.**',
    quickAnswerTop: {
      en: {
        question: 'Which vLLM version does vLLM-Omni need?',
        answer: 'The one with the same major and minor number. The [quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) pairs vLLM 0.34.0 with vLLM-Omni 0.34.0 and warns that misaligned versions may not work as expected.',
        bullets: [
          'The quickstart lists Linux and Python 3.12.',
          'The GPU page says Windows is not natively supported.',
          'The main branch already targets vLLM 0.35.0.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install vLLM-Omni',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is vLLM-Omni?',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It and Who Should Not',
        anchor: 'who-should-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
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
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'vLLM-Omni adds multimodal and diffusion model serving to vLLM, with an OpenAI-compatible server.',
          },
          {
            type: 'plain-terms',
            text: 'It lets one server run models that make pictures, speech or video, as well as text.',
          },
        ],
        items: [
          'Current stable version: 0.34.0, released 22 November 2026; a 0.35.0 release candidate appeared on 12 December 2026.',
          'Last repository change seen: 25 December 2026.',
          'Licence: Apache 2.0, under the vLLM project.',
          'Platforms named in the docs include NVIDIA, AMD ROCm, Intel XPU and several NPUs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own documentation and repository; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install vLLM-Omni',
        content: '**Check these points before you choose it.**',
        items: [
          'Versions: keep vLLM and vLLM-Omni on the same major and minor release ([quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).',
          'Platform: Linux only in the [GPU guide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), with NVIDIA compute capability 7.5 or higher for CUDA.',
          'Memory: the docs say the Qwen3-Omni-30B example was verified on two H100 cards and needs significant GPU memory.',
          'Upgrades: release 0.34.0 requires vLLM Model Runner V2, so older custom deployment files can fail at startup.',
          'Telemetry: the underlying vLLM collects anonymous usage data by default; its [docs](https://docs.vllm.ai/en/stable/usage/usage_stats.html) name `VLLM_NO_USAGE_STATS=1` as the opt-out.',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: 'What Is vLLM-Omni?',
        content: [
          '**vLLM-Omni describes itself as a framework for omni-modality model inference and serving.** It covers Diffusion Transformers and other parallel generation models as well as autoregressive ones.',
          'The documentation lists omni models, text-to-speech, image and video diffusion, and robot-policy models.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Use a fresh virtual environment or the official Docker image.**',
        ],
        columns: [
          'Item',
          'Details',
        ],
        rows: [
          {
            Item: 'Website',
            Details: '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            Item: 'Source',
            Details: '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            Item: 'Install',
            Details: '`uv pip install vllm-omni==0.34.0`',
          },
          {
            Item: 'Docker',
            Details: '`vllm/vllm-omni:v0.34.0`',
          },
          {
            Item: 'Guide',
            Details: '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            Item: 'Price',
            Details: 'Free; Apache 2.0',
          },
        ],
        note: 'This needs a terminal and a supported GPU; there is no desktop installer. No privacy policy page was found for the project.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**The following comes from the project’s own sources; none of it was tested.**',
        ],
        items: [
          'OpenAI-compatible API server with image, audio, video and realtime endpoints.',
          'Streaming output and full-duplex realtime audio.',
          'Tensor, pipeline, data and expert parallelism.',
          'Disaggregated stages with connectors between them.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**Models and requests run on the servers you set up.** Model weights are downloaded from Hugging Face, and the Docker examples pass a Hugging Face token.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** teams serving multimodal models on Linux GPU servers.',
          '**Good fit:** developers who already run vLLM and want images or speech too.',
          '**Poor fit:** Windows laptops, Macs and people who only need text chat.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'App',
          'Where it differs',
        ],
        rows: [
          {
            App: '[vLLM](/power-local-llm/vllm-explained)',
            'Where it differs': 'The base engine, for text-focused serving.',
          },
          {
            App: '[SGLang](/power-local-llm/sglang-explained)',
            'Where it differs': 'A serving engine for language and vision-language models.',
          },
          {
            App: '[LMDeploy](/power-local-llm/lmdeploy-review)',
            'Where it differs': 'A deployment toolkit with its own engines.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against vLLM-Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can one server host several models?',
            a: 'The serving guide says each server instance hosts one model.',
          },
          {
            q: 'Which port does the example use?',
            a: 'The quickstart starts the server on port 8091 with the --omni flag.',
          },
          {
            q: 'Is there a nightly build?',
            a: 'Yes, nightly CUDA Docker images are built from the main branch.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'vLLM-Omni is worth a look if you already run vLLM and now need speech, image or video models. Pin both packages, plan for large GPU memory and read the breaking changes before each upgrade.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentation, read 25 December 2026.',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README and licence.',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versions and install steps.',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — platforms and requirements.',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — released 22 November 2026.',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — data collection by vLLM and opt-out.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[vLLM](/power-local-llm/vllm-explained) — The base engine, for text-focused serving.',
          '[SGLang](/power-local-llm/sglang-explained) — A serving engine for language and vision-language models.',
          '[LMDeploy](/power-local-llm/lmdeploy-review) — A deployment toolkit with its own engines.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'vLLM-Omni Must Match Your vLLM Version: Check First',
      description: 'vLLM-Omni serves image, audio and video models, but it needs the matching vLLM release on Linux. Python version, GPU memory and alternatives.',
      url: 'https://www.promptquorum.com/power-local-llm/vllm-omni-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      proficiencyLevel: 'Advanced',
      audience: {
        '@type': 'Audience',
        audienceType: 'Developers serving local multimodal AI models on their own GPUs',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'vLLM-Omni',
        },
        {
          '@type': 'Thing',
          name: 'vLLM',
        },
        {
          '@type': 'Thing',
          name: 'multimodal inference',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/vllm-omni-review',
      },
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
          name: 'vLLM-Omni Review',
          item: 'https://www.promptquorum.com/power-local-llm/vllm-omni-review',
        },
      ],
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni braucht die passende vLLM-Version: Vorab prüfen',
    seoTitle: 'vLLM-Omni braucht die passende vLLM-Version: Vorab prüfen',
    intro: 'vLLM-Omni ist ein Framework unter Apache 2.0, das vLLM um das Serving von Modellen für Text, Bild, Audio, Video und Roboteraktionen erweitert. Dieses Review stützt sich auf die [Projektdokumentation](https://docs.vllm.ai/projects/vllm-omni/en/latest/), Repository und Releases, gelesen am 25. Dezember 2026; PromptQuorum hat vLLM-Omni weder installiert noch getestet.',
    metaDescription: 'vLLM-Omni bedient Bild-, Audio- und Videomodelle, braucht aber die passende vLLM-Version unter Linux. Python, GPU-Speicher und Alternativen.',
    twitterDescription: 'vLLM-Omni-Review: Versionspaarung, Plattformgrenzen und Hardwarebedarf.',
    audience: 'Entwickler, die lokale KI-Modelle für Bild, Audio oder Video bereitstellen und vorab die Grenzen kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni Review',
    targetKeywords: [
      'vLLM-Omni Review',
      'vLLM-Omni installieren',
      'vLLM-Omni Anforderungen',
      'vLLM-Omni Windows',
      'vLLM Omni Multimodal',
      'multimodale Modelle bereitstellen',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**vLLM-Omni ist ein Serving-Framework für eigene GPUs, keine Desktop-App.** **Installieren Sie es in einer frischen Umgebung mit der passenden vLLM-Version.**',
    quickAnswerTop: {
      de: {
        question: 'Welche vLLM-Version braucht vLLM-Omni?',
        answer: 'Die mit gleicher Haupt- und Nebenversion. Der [Schnellstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) kombiniert vLLM 0.34.0 mit vLLM-Omni 0.34.0 und warnt, dass abweichende Versionen nicht wie erwartet laufen können.',
        bullets: [
          'Der Schnellstart nennt Linux und Python 3.12.',
          'Laut GPU-Seite wird Windows nicht nativ unterstützt.',
          'Der Hauptzweig zielt bereits auf vLLM 0.35.0.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist vLLM-Omni?',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: 'Bezug und Installation',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen es passt und für wen nicht',
        anchor: 'who-should-use',
      },
      {
        label: 'Wettbewerber und Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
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
        label: 'Weiterlesen',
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
            text: 'vLLM-Omni ergänzt vLLM um Serving für multimodale und Diffusionsmodelle mit OpenAI-kompatiblem Server.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Server kann damit Modelle ausführen, die neben Text auch Bilder, Sprache oder Video erzeugen.',
          },
        ],
        items: [
          'Aktuelle stabile Version: 0.34.0 vom 22. November 2026; am 12. Dezember 2026 erschien ein Release Candidate für 0.35.0.',
          'Letzte gesehene Repository-Änderung: 25. Dezember 2026.',
          'Lizenz: Apache 2.0, im vLLM-Projekt.',
          'Die Doku nennt NVIDIA, AMD ROCm, Intel XPU und mehrere NPUs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Dokumentation und Repository des Projekts; PromptQuorum hat nicht selbst getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        content: '**Prüfen Sie diese Punkte vor der Wahl.**',
        items: [
          'Versionen: Halten Sie vLLM und vLLM-Omni auf gleicher Haupt- und Nebenversion ([Schnellstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).',
          'Plattform: Laut [GPU-Anleitung](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) nur Linux, für CUDA mit NVIDIA Compute Capability 7.5 oder höher.',
          'Speicher: Laut Doku wurde das Beispiel mit Qwen3-Omni-30B auf zwei H100 geprüft und braucht viel GPU-Speicher.',
          'Updates: Version 0.34.0 verlangt vLLM Model Runner V2; ältere eigene Deployment-Dateien können beim Start scheitern.',
          'Telemetrie: Das zugrunde liegende vLLM erfasst standardmäßig anonyme Nutzungsdaten; die [Doku](https://docs.vllm.ai/en/stable/usage/usage_stats.html) nennt `VLLM_NO_USAGE_STATS=1` zum Abschalten.',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: 'Was ist vLLM-Omni?',
        content: [
          '**vLLM-Omni beschreibt sich als Framework für Inferenz und Serving von Omni-Modalitäts-Modellen.** Es deckt neben autoregressiven auch Diffusion-Transformer und andere parallel erzeugende Modelle ab.',
          'Die Dokumentation listet Omni-Modelle, Text-to-Speech, Bild- und Videodiffusion sowie Robot-Policy-Modelle.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Nutzen Sie eine frische virtuelle Umgebung oder das offizielle Docker-Image.**',
        ],
        columns: [
          'Punkt',
          'Angaben',
        ],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            Punkt: 'Quelle',
            Angaben: '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            Punkt: 'Installation',
            Angaben: '`uv pip install vllm-omni==0.34.0`',
          },
          {
            Punkt: 'Docker',
            Angaben: '`vllm/vllm-omni:v0.34.0`',
          },
          {
            Punkt: 'Anleitung',
            Angaben: '[Schnellstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; Apache 2.0',
          },
        ],
        note: 'Nötig sind ein Terminal und eine unterstützte GPU; einen Desktop-Installer gibt es nicht. Eine Datenschutzerklärung des Projekts fand sich nicht.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Das Folgende stammt aus den Quellen des Projekts; nichts davon wurde getestet.**',
        ],
        items: [
          'OpenAI-kompatibler API-Server mit Endpunkten für Bild, Audio, Video und Realtime.',
          'Streaming-Ausgabe und Full-Duplex-Audio in Echtzeit.',
          'Tensor-, Pipeline-, Daten- und Experten-Parallelität.',
          'Getrennte Stufen mit Verbindern dazwischen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Modelle und Anfragen laufen auf Ihren Servern.** Modellgewichte kommen von Hugging Face; die Docker-Beispiele übergeben ein Hugging-Face-Token.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Teams, die multimodale Modelle auf Linux-GPU-Servern bereitstellen.',
          '**Passt gut:** für Entwickler mit vLLM, die auch Bild oder Sprache brauchen.',
          '**Passt schlecht:** für Windows-Laptops, Macs und reinen Textchat.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: [
          'App',
          'Unterschied',
        ],
        rows: [
          {
            App: '[vLLM](/de/power-local-llm/vllm-explained)',
            Unterschied: 'Die Basis-Engine für textorientiertes Serving.',
          },
          {
            App: '[SGLang](/de/power-local-llm/sglang-explained)',
            Unterschied: 'Eine Serving-Engine für Sprach- und Vision-Language-Modelle.',
          },
          {
            App: '[LMDeploy](/de/power-local-llm/lmdeploy-review)',
            Unterschied: 'Ein Deployment-Toolkit mit eigenen Engines.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen vLLM-Omni getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann ein Server mehrere Modelle bedienen?',
            a: 'Laut Serving-Anleitung hostet jede Serverinstanz ein Modell.',
          },
          {
            q: 'Welchen Port nutzt das Beispiel?',
            a: 'Der Schnellstart startet den Server auf Port 8091 mit dem Flag --omni.',
          },
          {
            q: 'Gibt es Nightly-Builds?',
            a: 'Ja, Nightly-CUDA-Docker-Images werden aus dem Hauptzweig gebaut.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'vLLM-Omni lohnt sich, wenn Sie vLLM schon betreiben und nun Sprach-, Bild- oder Videomodelle brauchen. Pinnen Sie beide Pakete, planen Sie viel GPU-Speicher ein und lesen Sie vor Updates die Breaking Changes.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — Dokumentation, gelesen am 25. Dezember 2026.',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README und Lizenz.',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — Versionen und Installationsschritte.',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — Plattformen und Anforderungen.',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — veröffentlicht am 22. November 2026.',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — Datenerfassung von vLLM und Abschalten.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[vLLM](/de/power-local-llm/vllm-explained) — Die Basis-Engine für textorientiertes Serving.',
          '[SGLang](/de/power-local-llm/sglang-explained) — Eine Serving-Engine für Sprach- und Vision-Language-Modelle.',
          '[LMDeploy](/de/power-local-llm/lmdeploy-review) — Ein Deployment-Toolkit mit eigenen Engines.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni exige la même version de vLLM : à vérifier',
    seoTitle: 'vLLM-Omni exige la même version de vLLM : à vérifier',
    intro: 'vLLM-Omni est un framework sous Apache 2.0 qui étend vLLM au service de modèles traitant texte, images, audio, vidéo et actions de robot. Cet avis repose sur la [documentation du projet](https://docs.vllm.ai/projects/vllm-omni/en/latest/), son dépôt et ses versions, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé vLLM-Omni.',
    metaDescription: 'vLLM-Omni sert des modèles image, audio et vidéo, mais demande la version de vLLM assortie sous Linux. Python, mémoire GPU et solutions voisines.',
    twitterDescription: 'Avis vLLM-Omni : accord des versions, limites de plateforme et matériel à prévoir.',
    audience: 'Développeurs qui veulent servir des modèles d’IA locale pour l’image, l’audio ou la vidéo et connaître les limites.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni Avis',
    targetKeywords: [
      'avis vLLM-Omni',
      'installer vLLM-Omni',
      'vLLM-Omni prérequis',
      'vLLM-Omni Windows',
      'vLLM Omni multimodal',
      'servir des modèles multimodaux',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**vLLM-Omni est un framework de service pour vos GPU, pas une application de bureau.** **Installez-le dans un environnement neuf avec la version de vLLM correspondante.**',
    quickAnswerTop: {
      fr: {
        question: 'Quelle version de vLLM faut-il pour vLLM-Omni ?',
        answer: 'Celle qui a le même numéro majeur et mineur. Le [démarrage rapide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) associe vLLM 0.34.0 à vLLM-Omni 0.34.0 et avertit que des versions décalées peuvent mal fonctionner.',
        bullets: [
          'Le démarrage rapide indique Linux et Python 3.12.',
          'La page GPU précise que Windows n’est pas pris en charge nativement.',
          'La branche principale vise déjà vLLM 0.35.0.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que vLLM-Omni ?',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: 'Obtenir et installer',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui pas',
        anchor: 'who-should-use',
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
            text: 'vLLM-Omni ajoute à vLLM le service de modèles multimodaux et de diffusion, avec un serveur compatible OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Un serveur peut ainsi exécuter des modèles produisant des images, de la parole ou de la vidéo, en plus du texte.',
          },
        ],
        items: [
          'Version stable actuelle : 0.34.0, publiée le 22 novembre 2026 ; une préversion 0.35.0 est apparue le 12 décembre 2026.',
          'Dernier changement du dépôt vu le 25 décembre 2026.',
          'Licence : Apache 2.0, au sein du projet vLLM.',
          'La documentation cite NVIDIA, AMD ROCm, Intel XPU et plusieurs NPU.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur la documentation et le dépôt du projet ; aucun test pratique par PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        content: '**Vérifiez ces points avant de choisir.**',
        items: [
          'Versions : gardez vLLM et vLLM-Omni sur le même numéro majeur et mineur ([démarrage rapide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).',
          'Plateforme : Linux uniquement dans le [guide GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), avec une capacité de calcul NVIDIA 7.5 ou plus pour CUDA.',
          'Mémoire : la documentation dit avoir vérifié l’exemple Qwen3-Omni-30B sur deux H100 et qu’il demande beaucoup de mémoire GPU.',
          'Mises à jour : la version 0.34.0 exige vLLM Model Runner V2 ; d’anciens fichiers de déploiement peuvent échouer au démarrage.',
          'Télémétrie : le vLLM sous-jacent collecte des données anonymes par défaut ; sa [documentation](https://docs.vllm.ai/en/stable/usage/usage_stats.html) indique `VLLM_NO_USAGE_STATS=1` pour refuser.',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: 'Qu’est-ce que vLLM-Omni ?',
        content: [
          '**vLLM-Omni se présente comme un framework d’inférence et de service pour modèles omni-modaux.** Il couvre les Diffusion Transformers et autres modèles à génération parallèle en plus des modèles autorégressifs.',
          'La documentation liste des modèles omni, de synthèse vocale, de diffusion image et vidéo et de contrôle robotique.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir et installer',
        content: [
          '**Utilisez un environnement virtuel neuf ou l’image Docker officielle.**',
        ],
        columns: [
          'Élément',
          'Détails',
        ],
        rows: [
          {
            'Élément': 'Site web',
            'Détails': '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            'Élément': 'Source',
            'Détails': '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            'Élément': 'Installation',
            'Détails': '`uv pip install vllm-omni==0.34.0`',
          },
          {
            'Élément': 'Docker',
            'Détails': '`vllm/vllm-omni:v0.34.0`',
          },
          {
            'Élément': 'Guide',
            'Détails': '[Démarrage rapide](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            'Élément': 'Prix',
            'Détails': 'Gratuit ; Apache 2.0',
          },
        ],
        note: 'Il faut un terminal et un GPU pris en charge ; pas d’installateur de bureau. Aucune politique de confidentialité du projet n’a été trouvée.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les points suivants viennent des sources du projet ; aucun n’a été testé.**',
        ],
        items: [
          'Serveur API compatible OpenAI avec points d’accès image, audio, vidéo et temps réel.',
          'Sortie en flux et audio temps réel en duplex intégral.',
          'Parallélisme de tenseurs, de pipeline, de données et d’experts.',
          'Étapes désagrégées reliées par des connecteurs.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: '**Modèles et requêtes tournent sur vos serveurs.** Les poids viennent de Hugging Face, et les exemples Docker transmettent un jeton Hugging Face.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui pas',
        items: [
          '**Bon choix :** équipes servant des modèles multimodaux sur serveurs GPU Linux.',
          '**Bon choix :** utilisateurs de vLLM qui veulent aussi images ou parole.',
          '**Mauvais choix :** portables Windows, Mac et simple chat textuel.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Application',
          'Différence',
        ],
        rows: [
          {
            Application: '[vLLM](/fr/power-local-llm/vllm-explained)',
            'Différence': 'Le moteur de base, centré sur le texte.',
          },
          {
            Application: '[SGLang](/fr/power-local-llm/sglang-explained)',
            'Différence': 'Un moteur de service pour modèles de langage et de vision.',
          },
          {
            Application: '[LMDeploy](/fr/power-local-llm/lmdeploy-review)',
            'Différence': 'Une boîte à outils de déploiement avec ses moteurs.',
          },
        ],
        note: 'Fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à vLLM-Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Un serveur peut-il héberger plusieurs modèles ?',
            a: 'Selon le guide de service, chaque instance héberge un seul modèle.',
          },
          {
            q: 'Quel port utilise l’exemple ?',
            a: 'Le démarrage rapide lance le serveur sur le port 8091 avec l’option --omni.',
          },
          {
            q: 'Existe-t-il des versions nocturnes ?',
            a: 'Oui, des images Docker CUDA nocturnes sont construites depuis la branche principale.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'vLLM-Omni mérite un essai si vous exploitez déjà vLLM et avez besoin de parole, d’images ou de vidéo. Figez les deux paquets, prévoyez beaucoup de mémoire GPU et lisez les changements cassants avant chaque mise à jour.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentation, lue le 25 décembre 2026.',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README et licence.',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versions et étapes d’installation.',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — plateformes et prérequis.',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — publiée le 22 novembre 2026.',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — collecte de données par vLLM et refus.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[vLLM](/fr/power-local-llm/vllm-explained) — Le moteur de base, centré sur le texte.',
          '[SGLang](/fr/power-local-llm/sglang-explained) — Un moteur de service pour modèles de langage et de vision.',
          '[LMDeploy](/fr/power-local-llm/lmdeploy-review) — Une boîte à outils de déploiement avec ses moteurs.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni exige tu misma versión de vLLM: compruébalo',
    seoTitle: 'vLLM-Omni exige tu misma versión de vLLM: compruébalo',
    intro: 'vLLM-Omni es un framework con licencia Apache 2.0 que amplía vLLM para servir modelos de texto, imagen, audio, vídeo y acciones de robot. Esta reseña se basa en la [documentación del proyecto](https://docs.vllm.ai/projects/vllm-omni/en/latest/), repositorio y versiones, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado vLLM-Omni.',
    metaDescription: 'vLLM-Omni sirve modelos de imagen, audio y vídeo, pero exige la versión de vLLM correspondiente en Linux. Python, memoria de GPU y alternativas.',
    twitterDescription: 'Reseña de vLLM-Omni: emparejado de versiones, límites de plataforma y hardware.',
    audience: 'Desarrolladores que quieren servir modelos de IA local de imagen, audio o vídeo y conocer antes los límites.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni Reseña',
    targetKeywords: [
      'reseña vLLM-Omni',
      'instalar vLLM-Omni',
      'vLLM-Omni requisitos',
      'vLLM-Omni Windows',
      'vLLM Omni multimodal',
      'servir modelos multimodales',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**vLLM-Omni es un framework de inferencia para tus GPU, no una aplicación de escritorio.** **Instálalo en un entorno limpio con la versión de vLLM que le corresponde.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué versión de vLLM necesita vLLM-Omni?',
        answer: 'La que tenga el mismo número mayor y menor. El [inicio rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) combina vLLM 0.34.0 con vLLM-Omni 0.34.0 y avisa de que las versiones desalineadas pueden fallar.',
        bullets: [
          'El inicio rápido indica Linux y Python 3.12.',
          'La página de GPU dice que no hay soporte nativo para Windows.',
          'La rama principal ya apunta a vLLM 0.35.0.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es vLLM-Omni?',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es y para quién no',
        anchor: 'who-should-use',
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
            text: 'vLLM-Omni añade a vLLM el servicio de modelos multimodales y de difusión, con un servidor compatible con OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Un servidor puede ejecutar así modelos que generan imágenes, voz o vídeo además de texto.',
          },
        ],
        items: [
          'Versión estable actual: 0.34.0, publicada el 22 de noviembre de 2026; el 12 de diciembre de 2026 apareció una candidata 0.35.0.',
          'Último cambio visto en el repositorio: 25 de diciembre de 2026.',
          'Licencia: Apache 2.0, dentro del proyecto vLLM.',
          'La documentación cita NVIDIA, AMD ROCm, Intel XPU y varias NPU.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación y el repositorio del proyecto; PromptQuorum no lo ha probado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**Revisa estos puntos antes de elegirlo.**',
        items: [
          'Versiones: mantén vLLM y vLLM-Omni en el mismo número mayor y menor ([inicio rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).',
          'Plataforma: solo Linux en la [guía de GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), con capacidad de cómputo NVIDIA 7.5 o superior para CUDA.',
          'Memoria: la documentación dice que el ejemplo Qwen3-Omni-30B se verificó en dos H100 y necesita mucha memoria de GPU.',
          'Actualizaciones: la 0.34.0 exige vLLM Model Runner V2; archivos de despliegue antiguos pueden fallar al arrancar.',
          'Telemetría: el vLLM de base recoge datos anónimos por defecto; su [documentación](https://docs.vllm.ai/en/stable/usage/usage_stats.html) indica `VLLM_NO_USAGE_STATS=1` para evitarlo.',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: '¿Qué es vLLM-Omni?',
        content: [
          '**vLLM-Omni se define como un framework de inferencia y servicio para modelos omnimodales.** Cubre Diffusion Transformers y otros modelos de generación paralela además de los autorregresivos.',
          'La documentación enumera modelos omni, de texto a voz, de difusión de imagen y vídeo y de políticas robóticas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Usa un entorno virtual limpio o la imagen oficial de Docker.**',
        ],
        columns: [
          'Elemento',
          'Detalles',
        ],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            Elemento: 'Código',
            Detalles: '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            Elemento: 'Instalación',
            Detalles: '`uv pip install vllm-omni==0.34.0`',
          },
          {
            Elemento: 'Docker',
            Detalles: '`vllm/vllm-omni:v0.34.0`',
          },
          {
            Elemento: 'Guía',
            Detalles: '[Inicio rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis; Apache 2.0',
          },
        ],
        note: 'Hace falta un terminal y una GPU compatible; no hay instalador de escritorio. No se encontró política de privacidad del proyecto.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Lo siguiente sale de las fuentes del proyecto; nada de ello se ha probado.**',
        ],
        items: [
          'Servidor API compatible con OpenAI con rutas de imagen, audio, vídeo y tiempo real.',
          'Salida en streaming y audio en tiempo real en dúplex completo.',
          'Paralelismo de tensores, pipeline, datos y expertos.',
          'Etapas desagregadas unidas por conectores.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**Los modelos y las peticiones se ejecutan en tus servidores.** Los pesos vienen de Hugging Face, y los ejemplos de Docker pasan un token de Hugging Face.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** equipos que sirven modelos multimodales en servidores Linux con GPU.',
          '**Encaja:** quien ya usa vLLM y quiere también imagen o voz.',
          '**No encaja:** portátiles con Windows, Mac o un simple chat de texto.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Aplicación',
          'En qué se diferencia',
        ],
        rows: [
          {
            'Aplicación': '[vLLM](/es/power-local-llm/vllm-explained)',
            'En qué se diferencia': 'El motor base, centrado en texto.',
          },
          {
            'Aplicación': '[SGLang](/es/power-local-llm/sglang-explained)',
            'En qué se diferencia': 'Un motor de inferencia para modelos de lenguaje y visión.',
          },
          {
            'Aplicación': '[LMDeploy](/es/power-local-llm/lmdeploy-review)',
            'En qué se diferencia': 'Un conjunto de herramientas de despliegue con motores propios.',
          },
        ],
        note: 'Las funciones y licencias cambian; revisa cada proyecto. Ninguno se ha probado frente a vLLM-Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Un servidor puede alojar varios modelos?',
            a: 'Según la guía de servicio, cada instancia aloja un modelo.',
          },
          {
            q: '¿Qué puerto usa el ejemplo?',
            a: 'El inicio rápido arranca el servidor en el puerto 8091 con la opción --omni.',
          },
          {
            q: '¿Hay versiones nocturnas?',
            a: 'Sí, se crean imágenes Docker CUDA nocturnas desde la rama principal.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Merece la pena probar vLLM-Omni si ya usas vLLM y necesitas voz, imagen o vídeo. Fija ambos paquetes, prevé mucha memoria de GPU y lee los cambios incompatibles antes de actualizar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentación, leída el 25 de diciembre de 2026.',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README y licencia.',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versiones y pasos de instalación.',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — plataformas y requisitos.',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — publicada el 22 de noviembre de 2026.',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — recogida de datos de vLLM y cómo evitarla.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[vLLM](/es/power-local-llm/vllm-explained) — El motor base, centrado en texto.',
          '[SGLang](/es/power-local-llm/sglang-explained) — Un motor de inferencia para modelos de lenguaje y visión.',
          '[LMDeploy](/es/power-local-llm/lmdeploy-review) — Un conjunto de herramientas de despliegue con motores propios.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni exige a versão certa do vLLM: confira antes',
    seoTitle: 'vLLM-Omni exige a versão certa do vLLM: confira antes',
    intro: 'O vLLM-Omni é um framework sob Apache 2.0 que estende o vLLM para servir modelos de texto, imagem, áudio, vídeo e ações de robô. Esta análise se baseia na [documentação do projeto](https://docs.vllm.ai/projects/vllm-omni/en/latest/), no repositório e nas versões, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o vLLM-Omni.',
    metaDescription: 'O vLLM-Omni serve modelos de imagem, áudio e vídeo, mas exige a versão correspondente do vLLM no Linux. Python, memória de GPU e alternativas.',
    twitterDescription: 'Análise do vLLM-Omni: pareamento de versões, limites de plataforma e hardware.',
    audience: 'Desenvolvedores que querem servir modelos de IA local de imagem, áudio ou vídeo e conhecer os limites antes.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni Análise',
    targetKeywords: [
      'análise vLLM-Omni',
      'instalar vLLM-Omni',
      'vLLM-Omni requisitos',
      'vLLM-Omni Windows',
      'vLLM Omni multimodal',
      'servir modelos multimodais',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**O vLLM-Omni é um framework de inferência para as suas GPUs, não um app de desktop.** **Instale em um ambiente limpo com a versão correspondente do vLLM.**',
    quickAnswerTop: {
      pt: {
        question: 'De qual versão do vLLM o vLLM-Omni precisa?',
        answer: 'A que tem o mesmo número principal e secundário. O [início rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) combina vLLM 0.34.0 com vLLM-Omni 0.34.0 e avisa que versões desalinhadas podem não funcionar.',
        bullets: [
          'O início rápido indica Linux e Python 3.12.',
          'A página de GPU diz que não há suporte nativo a Windows.',
          'O ramo principal já mira o vLLM 0.35.0.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o vLLM-Omni?',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não',
        anchor: 'who-should-use',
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
            text: 'O vLLM-Omni acrescenta ao vLLM o serviço de modelos multimodais e de difusão, com servidor compatível com OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Um servidor passa a executar modelos que geram imagens, fala ou vídeo, além de texto.',
          },
        ],
        items: [
          'Versão estável atual: 0.34.0, lançada em 22 de novembro de 2026; em 12 de dezembro de 2026 saiu uma candidata 0.35.0.',
          'Última mudança vista no repositório: 25 de dezembro de 2026.',
          'Licença: Apache 2.0, no projeto vLLM.',
          'A documentação cita NVIDIA, AMD ROCm, Intel XPU e várias NPUs.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado na documentação e no repositório do projeto; a PromptQuorum não testou.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        content: '**Confira estes pontos antes de escolher.**',
        items: [
          'Versões: mantenha vLLM e vLLM-Omni no mesmo número principal e secundário ([início rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).',
          'Plataforma: apenas Linux no [guia de GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/), com capacidade de computação NVIDIA 7.5 ou superior para CUDA.',
          'Memória: a documentação diz que o exemplo Qwen3-Omni-30B foi verificado em duas H100 e exige muita memória de GPU.',
          'Atualizações: a 0.34.0 exige o vLLM Model Runner V2; arquivos de implantação antigos podem falhar na inicialização.',
          'Telemetria: o vLLM de base coleta dados anônimos por padrão; a [documentação](https://docs.vllm.ai/en/stable/usage/usage_stats.html) indica `VLLM_NO_USAGE_STATS=1` para desativar.',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: 'O que é o vLLM-Omni?',
        content: [
          '**O vLLM-Omni se descreve como um framework de inferência e serviço para modelos omnimodais.** Abrange Diffusion Transformers e outros modelos de geração paralela, além dos autorregressivos.',
          'A documentação lista modelos omni, de texto para fala, de difusão de imagem e vídeo e de políticas robóticas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Use um ambiente virtual limpo ou a imagem oficial do Docker.**',
        ],
        columns: [
          'Item',
          'Detalhes',
        ],
        rows: [
          {
            Item: 'Site',
            Detalhes: '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            Item: 'Instalação',
            Detalhes: '`uv pip install vllm-omni==0.34.0`',
          },
          {
            Item: 'Docker',
            Detalhes: '`vllm/vllm-omni:v0.34.0`',
          },
          {
            Item: 'Guia',
            Detalhes: '[Início rápido](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            Item: 'Preço',
            Detalhes: 'Grátis; Apache 2.0',
          },
        ],
        note: 'É preciso um terminal e uma GPU compatível; não há instalador de desktop. Não encontramos política de privacidade do projeto.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**O que segue vem das fontes do projeto; nada foi testado.**',
        ],
        items: [
          'Servidor de API compatível com OpenAI com rotas de imagem, áudio, vídeo e tempo real.',
          'Saída em streaming e áudio em tempo real em full-duplex.',
          'Paralelismo de tensores, pipeline, dados e especialistas.',
          'Estágios desagregados ligados por conectores.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**Modelos e solicitações rodam nos seus servidores.** Os pesos vêm do Hugging Face, e os exemplos de Docker passam um token do Hugging Face.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve bem:** equipes que servem modelos multimodais em servidores Linux com GPU.',
          '**Serve bem:** quem já usa vLLM e quer também imagem ou fala.',
          '**Serve mal:** notebooks Windows, Macs e um simples chat de texto.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Aplicativo',
          'Em que difere',
        ],
        rows: [
          {
            Aplicativo: '[vLLM](/pt/power-local-llm/vllm-explained)',
            'Em que difere': 'O motor de base, focado em texto.',
          },
          {
            Aplicativo: '[SGLang](/pt/power-local-llm/sglang-explained)',
            'Em que difere': 'Um motor de inferência para modelos de linguagem e visão.',
          },
          {
            Aplicativo: '[LMDeploy](/pt/power-local-llm/lmdeploy-review)',
            'Em que difere': 'Um kit de implantação com motores próprios.',
          },
        ],
        note: 'Recursos e licenças mudam; verifique cada projeto. Nenhum foi testado contra o vLLM-Omni.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Um servidor pode hospedar vários modelos?',
            a: 'Segundo o guia de serviço, cada instância hospeda um modelo.',
          },
          {
            q: 'Qual porta o exemplo usa?',
            a: 'O início rápido sobe o servidor na porta 8091 com a opção --omni.',
          },
          {
            q: 'Há builds noturnos?',
            a: 'Sim, imagens Docker CUDA noturnas são geradas do ramo principal.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Vale testar o vLLM-Omni se você já usa o vLLM e precisa de fala, imagem ou vídeo. Fixe os dois pacotes, preveja muita memória de GPU e leia as mudanças incompatíveis antes de atualizar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — documentação, lida em 25 de dezembro de 2026.',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README e licença.',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — versões e passos de instalação.',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — plataformas e requisitos.',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — lançada em 22 de novembro de 2026.',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — coleta de dados pelo vLLM e desativação.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[vLLM](/pt/power-local-llm/vllm-explained) — O motor de base, focado em texto.',
          '[SGLang](/pt/power-local-llm/sglang-explained) — Um motor de inferência para modelos de linguagem e visão.',
          '[LMDeploy](/pt/power-local-llm/lmdeploy-review) — Um kit de implantação com motores próprios.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-OmniはvLLMと同じ版が必要：導入前確認',
    seoTitle: 'vLLM-OmniはvLLMと同じ版が必要：導入前確認',
    intro: 'vLLM-Omniは、テキスト、画像、音声、動画、ロボット動作を扱うモデルの配信にvLLMを広げるApache 2.0のフレームワークです。本レビューは2026年12月25日に確認した[公式文書](https://docs.vllm.ai/projects/vllm-omni/en/latest/)、リポジトリ、リリースに基づいています。PromptQuorumはvLLM-Omniをインストールも検証もしていません。',
    metaDescription: 'vLLM-Omniは画像・音声・動画モデルを配信しますが、Linux上で対応するvLLMの版が必要です。Python、GPUメモリ、代替を整理します。',
    twitterDescription: 'vLLM-Omniレビュー：版の組み合わせ、対応環境、必要なハードウェア。',
    audience: '画像・音声・動画向けのローカルAIモデルを配信し、導入上の制限を先に知りたい開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni レビュー',
    targetKeywords: [
      'vLLM-Omni レビュー',
      'vLLM-Omni インストール',
      'vLLM-Omni 要件',
      'vLLM-Omni Windows',
      'vLLM マルチモーダル',
      'マルチモーダル推論',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**vLLM-Omniは自分のGPU向けの配信フレームワークで、デスクトップアプリではありません。** **新しい環境に、対応する版のvLLMと一緒に入れてください。**',
    quickAnswerTop: {
      ja: {
        question: 'vLLM-Omniにはどの版のvLLMが必要ですか？',
        answer: 'メジャーとマイナーの番号が同じ版です。[クイックスタート](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)はvLLM 0.34.0とvLLM-Omni 0.34.0を組み合わせ、版がずれると期待どおり動かない可能性があるとしています。',
        bullets: [
          'クイックスタートはLinuxとPython 3.12を挙げています。',
          'GPUの説明ではWindowsはネイティブ対応していません。',
          'mainブランチはすでにvLLM 0.35.0を対象にしています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'vLLM-Omniとは',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '出典で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人、向かない人',
        anchor: 'who-should-use',
      },
      {
        label: '競合と代替',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '結論',
        anchor: 'verdict',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'vLLM-OmniはvLLMにマルチモーダルと拡散モデルの配信を加え、OpenAI互換サーバーを備えます。',
          },
          {
            type: 'plain-terms',
            text: 'テキストだけでなく、画像や音声、動画を作るモデルも1つのサーバーで動かせます。',
          },
        ],
        items: [
          '安定版の最新は0.34.0（2026年11月22日公開）。2026年12月12日に0.35.0のリリース候補が出ています。',
          'リポジトリの最終更新は2026年12月25日に確認。',
          'ライセンス：Apache 2.0、vLLMプロジェクト内。',
          '文書はNVIDIA、AMD ROCm、Intel XPU、複数のNPUを挙げています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プロジェクトの公式文書とリポジトリに基づく記事で、PromptQuorumは実機検証をしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        content: '**選ぶ前に次の点を確認してください。**',
        items: [
          '版：vLLMとvLLM-Omniはメジャー・マイナーをそろえてください（[クイックスタート](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)）。',
          '対応環境：[GPUガイド](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)ではLinuxのみで、CUDAはNVIDIAの計算能力7.5以上です。',
          'メモリ：文書によるとQwen3-Omni-30Bの例はH100 2枚で確認され、大量のGPUメモリが必要です。',
          '更新：0.34.0はvLLM Model Runner V2が必須で、古い独自の設定ファイルは起動に失敗することがあります。',
          'テレメトリ：基盤のvLLMは初期状態で匿名の利用データを収集します。[文書](https://docs.vllm.ai/en/stable/usage/usage_stats.html)は`VLLM_NO_USAGE_STATS=1`で停止できるとしています。',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: 'vLLM-Omniとは',
        content: [
          '**vLLM-Omniはオムニモーダルモデルの推論と配信のためのフレームワークを名乗っています。** 自己回帰型に加え、Diffusion Transformerなどの並列生成モデルも対象です。',
          '文書にはオムニモデル、音声合成、画像・動画の拡散モデル、ロボット制御モデルが並びます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**新しい仮想環境か公式のDockerイメージを使ってください。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            '項目': 'ソース',
            '内容': '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            '項目': 'インストール',
            '内容': '`uv pip install vllm-omni==0.34.0`',
          },
          {
            '項目': 'Docker',
            '内容': '`vllm/vllm-omni:v0.34.0`',
          },
          {
            '項目': 'ガイド',
            '内容': '[クイックスタート](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            '項目': '価格',
            '内容': '無料（Apache 2.0）',
          },
        ],
        note: 'ターミナルと対応GPUが必要で、デスクトップ用インストーラーはありません。プロジェクトのプライバシーポリシーは見当たりませんでした。',
      },
      features: {
        id: 'key-features',
        title: '出典で確認できる機能',
        content: [
          '**以下はプロジェクトの資料に基づくもので、当サイトでは検証していません。**',
        ],
        items: [
          '画像・音声・動画・リアルタイムに対応するOpenAI互換APIサーバー。',
          'ストリーミング出力と全二重のリアルタイム音声。',
          'テンソル、パイプライン、データ、エキスパートの並列化。',
          'コネクタでつなぐ段階分離構成。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**モデルとリクエストは自分のサーバー上で処理されます。** 重みはHugging Faceから取得し、Dockerの例ではHugging Faceのトークンを渡します。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人、向かない人',
        items: [
          '**向いている：**Linux GPUサーバーでマルチモーダルを配信するチーム。',
          '**向いている：**vLLMを使っていて画像や音声も必要な開発者。',
          '**向かない：**WindowsノートやMac、テキストチャットだけの用途。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'アプリ',
          '違い',
        ],
        rows: [
          {
            'アプリ': '[vLLM](/ja/power-local-llm/vllm-explained)',
            '違い': 'テキスト中心の基盤エンジン。',
          },
          {
            'アプリ': '[SGLang](/ja/power-local-llm/sglang-explained)',
            '違い': '言語モデルと視覚言語モデル向けの配信エンジン。',
          },
          {
            'アプリ': '[LMDeploy](/ja/power-local-llm/lmdeploy-review)',
            '違い': '独自エンジンを持つ配備ツールキット。',
          },
        ],
        note: '機能やライセンスは変わるため、各プロジェクトで確認してください。vLLM-Omniとの比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '1台のサーバーで複数モデルを動かせますか？',
            a: '配信ガイドによると、1インスタンスにつき1モデルです。',
          },
          {
            q: '例ではどのポートを使いますか？',
            a: 'クイックスタートは--omniを付けてポート8091で起動します。',
          },
          {
            q: 'ナイトリー版はありますか？',
            a: 'はい。mainブランチから夜間ビルドのCUDA Dockerイメージが作られます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'すでにvLLMを運用していて音声、画像、動画のモデルが必要なら検討する価値があります。2つのパッケージの版を固定し、大きなGPUメモリを見込み、更新前に互換性のない変更を読んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — 公式文書（2026年12月25日確認）。',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — READMEとライセンス。',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — 版と導入手順。',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — 対応環境と要件。',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — 2026年11月22日公開。',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — vLLMのデータ収集と停止方法。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[vLLM](/ja/power-local-llm/vllm-explained) — テキスト中心の基盤エンジン。',
          '[SGLang](/ja/power-local-llm/sglang-explained) — 言語モデルと視覚言語モデル向けの配信エンジン。',
          '[LMDeploy](/ja/power-local-llm/lmdeploy-review) — 独自エンジンを持つ配備ツールキット。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni 需要匹配的 vLLM 版本：安装前确认',
    seoTitle: 'vLLM-Omni 需要匹配的 vLLM 版本：安装前确认',
    intro: 'vLLM-Omni 是采用 Apache 2.0 许可的框架，把 vLLM 扩展到文本、图像、音频、视频和机器人动作模型的服务。本评测依据 2026年12月25日查阅的[项目文档](https://docs.vllm.ai/projects/vllm-omni/en/latest/)、代码仓库和版本发布；PromptQuorum 未安装或测试过 vLLM-Omni。',
    metaDescription: 'vLLM-Omni 可服务图像、音频和视频模型，但需要在 Linux 上配合对应版本的 vLLM。本文梳理 Python 版本、显存需求、升级注意事项和可替代方案。',
    twitterDescription: 'vLLM-Omni 评测：版本配对、平台限制和硬件要求。',
    audience: '想部署图像、音频或视频类本地AI模型、需要先了解安装限制的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni 评测',
    targetKeywords: [
      'vLLM-Omni 评测',
      'vLLM-Omni 安装',
      'vLLM-Omni 要求',
      'vLLM-Omni Windows',
      'vLLM 多模态',
      '多模态模型服务',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**vLLM-Omni 是在自有 GPU 上使用的服务框架，不是桌面应用。** **请在全新环境中与对应版本的 vLLM 一起安装。**',
    quickAnswerTop: {
      zh: {
        question: 'vLLM-Omni 需要哪个版本的 vLLM？',
        answer: '主版本号和次版本号相同的版本。[快速开始](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)将 vLLM 0.34.0 与 vLLM-Omni 0.34.0 配对，并提示版本不一致时可能无法按预期运行。',
        bullets: [
          '快速开始列出 Linux 和 Python 3.12。',
          'GPU 页面称不原生支持 Windows。',
          '主分支已经面向 vLLM 0.35.0。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 vLLM-Omni？',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁，不适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '延伸阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'vLLM-Omni 为 vLLM 增加多模态和扩散模型服务，提供兼容 OpenAI 的服务器。',
          },
          {
            type: 'plain-terms',
            text: '一台服务器因此既能处理文本，也能运行生成图片、语音或视频的模型。',
          },
        ],
        items: [
          '当前稳定版：0.34.0，2026年11月22日发布；2026年12月12日出现 0.35.0 候选版。',
          '仓库最近一次改动见于 2026年12月25日。',
          '许可证：Apache 2.0，隶属 vLLM 项目。',
          '文档列出 NVIDIA、AMD ROCm、Intel XPU 和多种 NPU。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文依据项目文档和代码仓库撰写，PromptQuorum 未做实测。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        content: '**选择之前请先核对以下几点。**',
        items: [
          '版本：让 vLLM 与 vLLM-Omni 保持相同的主次版本号（[快速开始](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)）。',
          '平台：[GPU 指南](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)仅列出 Linux，CUDA 需要 NVIDIA 计算能力 7.5 及以上。',
          '显存：文档称 Qwen3-Omni-30B 示例在两块 H100 上验证过，需要大量显存。',
          '升级：0.34.0 要求 vLLM Model Runner V2，旧的自定义部署文件可能启动失败。',
          '遥测：底层的 vLLM 默认收集匿名使用数据；其[文档](https://docs.vllm.ai/en/stable/usage/usage_stats.html)给出 `VLLM_NO_USAGE_STATS=1` 用于关闭。',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: '什么是 vLLM-Omni？',
        content: [
          '**vLLM-Omni 自称是全模态模型的推理与服务框架。** 除自回归模型外，还覆盖 Diffusion Transformer 等并行生成模型。',
          '文档列出全模态模型、语音合成、图像与视频扩散以及机器人策略模型。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**使用全新的虚拟环境或官方 Docker 镜像。**',
        ],
        columns: [
          '项目',
          '详情',
        ],
        rows: [
          {
            '项目': '官网',
            '详情': '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            '项目': '源代码',
            '详情': '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            '项目': '安装',
            '详情': '`uv pip install vllm-omni==0.34.0`',
          },
          {
            '项目': 'Docker',
            '详情': '`vllm/vllm-omni:v0.34.0`',
          },
          {
            '项目': '指南',
            '详情': '[快速开始](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            '项目': '价格',
            '详情': '免费；Apache 2.0',
          },
        ],
        note: '需要终端和受支持的 GPU，没有桌面安装程序。未找到该项目的隐私政策页面。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容来自项目自身资料，本站均未测试。**',
        ],
        items: [
          '兼容 OpenAI 的 API 服务器，提供图像、音频、视频和实时接口。',
          '流式输出和全双工实时音频。',
          '张量、流水线、数据和专家并行。',
          '通过连接器串联的分离式阶段。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**模型和请求在你搭建的服务器上运行。** 权重从 Hugging Face 下载，Docker 示例中需要传入 Hugging Face 令牌。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁，不适合谁',
        items: [
          '**适合：**在 Linux GPU 服务器上提供多模态模型服务的团队。',
          '**适合：**已在用 vLLM、还需要图像或语音的开发者。',
          '**不适合：**Windows 笔记本、Mac，或只需要文字聊天。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '应用',
          '区别',
        ],
        rows: [
          {
            '应用': '[vLLM](/zh/power-local-llm/vllm-explained)',
            '区别': '以文本为主的基础引擎。',
          },
          {
            '应用': '[SGLang](/zh/power-local-llm/sglang-explained)',
            '区别': '面向语言与视觉语言模型的服务引擎。',
          },
          {
            '应用': '[LMDeploy](/zh/power-local-llm/lmdeploy-review)',
            '区别': '带自有引擎的部署工具包。',
          },
        ],
        note: '功能和许可证会变化，请以各项目为准。本站未将它们与 vLLM-Omni 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '一台服务器能托管多个模型吗？',
            a: '服务指南称每个服务实例只托管一个模型。',
          },
          {
            q: '示例使用哪个端口？',
            a: '快速开始用 --omni 参数在 8091 端口启动服务器。',
          },
          {
            q: '有每夜构建吗？',
            a: '有，每夜从主分支构建 CUDA Docker 镜像。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你已经在用 vLLM，现在又需要语音、图像或视频模型，值得看看 vLLM-Omni。固定两个包的版本，预留大量显存，升级前阅读不兼容变更。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — 项目文档，2026年12月25日查阅。',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README 与许可证。',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — 版本与安装步骤。',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — 平台与要求。',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — 2026年11月22日发布。',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — vLLM 的数据收集与关闭方法。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[vLLM](/zh/power-local-llm/vllm-explained) — 以文本为主的基础引擎。',
          '[SGLang](/zh/power-local-llm/sglang-explained) — 面向语言与视觉语言模型的服务引擎。',
          '[LMDeploy](/zh/power-local-llm/lmdeploy-review) — 带自有引擎的部署工具包。',
          '[本地AI软件目录](/zh/directory) — 本地AI工具完整目录。',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni يتطلب إصدار vLLM مطابقًا: تحقق قبل التثبيت',
    seoTitle: 'vLLM-Omni يتطلب إصدار vLLM مطابقًا: تحقق قبل التثبيت',
    intro: 'vLLM-Omni إطار عمل برخصة Apache 2.0 يوسّع vLLM لخدمة نماذج النص والصورة والصوت والفيديو وأفعال الروبوت. تستند هذه المراجعة إلى [وثائق المشروع](https://docs.vllm.ai/projects/vllm-omni/en/latest/) ومستودعه وإصداراته، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة vLLM-Omni ولم تختبرها.',
    metaDescription: 'يخدم vLLM-Omni نماذج الصورة والصوت والفيديو، لكنه يحتاج إلى إصدار vLLM المطابق على Linux. Python وذاكرة GPU والبدائل.',
    twitterDescription: 'مراجعة vLLM-Omni: توافق الإصدارات وقيود المنصة والعتاد المطلوب.',
    audience: 'المطورون الذين يريدون تشغيل نماذج ذكاء اصطناعي محلي للصورة أو الصوت أو الفيديو ومعرفة القيود أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni مراجعة',
    targetKeywords: [
      'مراجعة vLLM-Omni',
      'تثبيت vLLM-Omni',
      'متطلبات vLLM-Omni',
      'vLLM-Omni على Windows',
      'vLLM متعدد الوسائط',
      'خدمة النماذج متعددة الوسائط',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**vLLM-Omni إطار خدمة لمعالجاتك وليس تطبيق سطح مكتب.** **ثبّته في بيئة جديدة مع إصدار vLLM المطابق.**',
    quickAnswerTop: {
      ar: {
        question: 'أي إصدار من vLLM يحتاجه vLLM-Omni؟',
        answer: 'الإصدار الذي يطابق الرقمين الرئيسي والفرعي. يجمع [البدء السريع](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) بين vLLM 0.34.0 وvLLM-Omni 0.34.0 وينبّه إلى أن عدم التطابق قد يسبب خللًا.',
        bullets: [
          'يذكر البدء السريع Linux وPython 3.12.',
          'تقول صفحة GPU إن Windows غير مدعوم أصليًا.',
          'الفرع الرئيسي يستهدف vLLM 0.35.0 بالفعل.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو vLLM-Omni؟',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ميزات تؤكدها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب ولمن لا يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الخلاصة',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءات ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يضيف vLLM-Omni إلى vLLM خدمة النماذج متعددة الوسائط ونماذج الانتشار مع خادم متوافق مع OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'يتيح لخادم واحد تشغيل نماذج تنتج الصور أو الكلام أو الفيديو إلى جانب النص.',
          },
        ],
        items: [
          'الإصدار المستقر الحالي 0.34.0 بتاريخ 22 نوفمبر 2026، وظهر إصدار مرشح 0.35.0 في 12 ديسمبر 2026.',
          'آخر تغيير في المستودع رُصد في 25 ديسمبر 2026.',
          'الرخصة: Apache 2.0 ضمن مشروع vLLM.',
          'تذكر الوثائق NVIDIA وAMD ROCm وIntel XPU وعدة وحدات NPU.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يستند إلى وثائق المشروع ومستودعه، ولم تختبره PromptQuorum عمليًا.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        content: '**تحقق من هذه النقاط قبل الاختيار.**',
        items: [
          'الإصدارات: أبقِ vLLM وvLLM-Omni على الرقمين الرئيسي والفرعي نفسيهما ([البدء السريع](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).',
          'المنصة: Linux فقط في [دليل GPU](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)، مع قدرة حوسبة NVIDIA 7.5 أو أعلى لـ CUDA.',
          'الذاكرة: تقول الوثائق إن مثال Qwen3-Omni-30B جُرّب على بطاقتي H100 ويحتاج ذاكرة GPU كبيرة.',
          'الترقية: يتطلب 0.34.0 ‏vLLM Model Runner V2، وقد تفشل ملفات النشر المخصصة القديمة عند الإقلاع.',
          'القياسات عن بُعد: يجمع vLLM الأساسي بيانات استخدام مجهولة افتراضيًا، وتذكر [وثائقه](https://docs.vllm.ai/en/stable/usage/usage_stats.html) `VLLM_NO_USAGE_STATS=1` للإيقاف.',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: 'ما هو vLLM-Omni؟',
        content: [
          '**يصف vLLM-Omni نفسه بأنه إطار لاستدلال وخدمة النماذج متعددة الوسائط.** ويشمل محوّلات الانتشار ونماذج التوليد المتوازي الأخرى إلى جانب النماذج ذاتية الانحدار.',
          'تسرد الوثائق نماذج شاملة وتحويل النص إلى كلام وانتشار الصورة والفيديو ونماذج سياسات الروبوت.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**استخدم بيئة افتراضية جديدة أو صورة Docker الرسمية.**',
        ],
        columns: [
          'العنصر',
          'التفاصيل',
        ],
        rows: [
          {
            'العنصر': 'الموقع',
            'التفاصيل': '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            'العنصر': 'المصدر',
            'التفاصيل': '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            'العنصر': 'التثبيت',
            'التفاصيل': '`uv pip install vllm-omni==0.34.0`',
          },
          {
            'العنصر': 'Docker',
            'التفاصيل': '`vllm/vllm-omni:v0.34.0`',
          },
          {
            'العنصر': 'الدليل',
            'التفاصيل': '[البدء السريع](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            'العنصر': 'السعر',
            'التفاصيل': 'مجاني؛ Apache 2.0',
          },
        ],
        note: 'يحتاج إلى طرفية ومعالج رسوميات مدعوم، ولا يوجد مثبّت لسطح المكتب. ولم نعثر على صفحة سياسة خصوصية للمشروع.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**ما يلي مأخوذ من مصادر المشروع نفسه، ولم يُختبر أي منه.**',
        ],
        items: [
          'خادم API متوافق مع OpenAI بنقاط للصورة والصوت والفيديو والوقت الفعلي.',
          'إخراج متدفق وصوت فوري ثنائي الاتجاه.',
          'توازٍ على مستوى الموترات وخط المعالجة والبيانات والخبراء.',
          'مراحل منفصلة تربطها موصلات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**تعمل النماذج والطلبات على خوادمك.** تأتي الأوزان من Hugging Face، وتمرر أمثلة Docker رمز Hugging Face.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**مناسب:** للفرق التي تخدم نماذج متعددة الوسائط على خوادم Linux.',
          '**مناسب:** لمستخدمي vLLM الذين يريدون الصورة أو الكلام أيضًا.',
          '**غير مناسب:** لحواسيب Windows المحمولة وأجهزة Mac أو للدردشة النصية فقط.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'التطبيق',
          'وجه الاختلاف',
        ],
        rows: [
          {
            'التطبيق': '[vLLM](/ar/power-local-llm/vllm-explained)',
            'وجه الاختلاف': 'المحرك الأساسي الموجه للنص.',
          },
          {
            'التطبيق': '[SGLang](/ar/power-local-llm/sglang-explained)',
            'وجه الاختلاف': 'محرك خدمة لنماذج اللغة ونماذج الرؤية واللغة.',
          },
          {
            'التطبيق': '[LMDeploy](/ar/power-local-llm/lmdeploy-review)',
            'وجه الاختلاف': 'مجموعة أدوات نشر لها محركاتها.',
          },
        ],
        note: 'تتغير الميزات والتراخيص، فراجع كل مشروع. لم يُختبر أي منها مقارنةً بـ vLLM-Omni.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يستضيف خادم واحد عدة نماذج؟',
            a: 'وفق دليل الخدمة يستضيف كل خادم نموذجًا واحدًا.',
          },
          {
            q: 'أي منفذ يستخدمه المثال؟',
            a: 'يشغّل البدء السريع الخادم على المنفذ 8091 مع الخيار --omni.',
          },
          {
            q: 'هل توجد نسخ ليلية؟',
            a: 'نعم، تُبنى صور Docker ليلية لـ CUDA من الفرع الرئيسي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق vLLM-Omni التجربة إذا كنت تشغّل vLLM وتحتاج الآن إلى نماذج الكلام أو الصورة أو الفيديو. ثبّت إصداري الحزمتين وخطط لذاكرة GPU كبيرة واقرأ التغييرات الكاسرة قبل الترقية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — الوثائق، قُرئت في 25 ديسمبر 2026.',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — ملف README والرخصة.',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — الإصدارات وخطوات التثبيت.',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — المنصات والمتطلبات.',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — صدر في 22 نوفمبر 2026.',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — جمع البيانات في vLLM وطريقة الإيقاف.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[vLLM](/ar/power-local-llm/vllm-explained) — المحرك الأساسي الموجه للنص.',
          '[SGLang](/ar/power-local-llm/sglang-explained) — محرك خدمة لنماذج اللغة ونماذج الرؤية واللغة.',
          '[LMDeploy](/ar/power-local-llm/lmdeploy-review) — مجموعة أدوات نشر لها محركاتها.',
          '[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'vLLM-Omni는 vLLM 버전이 맞아야 합니다: 설치 전 확인',
    seoTitle: 'vLLM-Omni는 vLLM 버전이 맞아야 합니다: 설치 전 확인',
    intro: 'vLLM-Omni는 텍스트, 이미지, 음성, 영상, 로봇 동작 모델까지 서빙하도록 vLLM을 확장하는 Apache 2.0 프레임워크입니다. 이 리뷰는 2026년 12월 25일에 확인한 [프로젝트 문서](https://docs.vllm.ai/projects/vllm-omni/en/latest/), 저장소, 릴리스를 바탕으로 하며, PromptQuorum은 vLLM-Omni를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'vLLM-Omni는 이미지·음성·영상 모델을 서빙하지만 Linux에서 짝이 맞는 vLLM 버전이 필요합니다. Python 버전, GPU 메모리, 대안을 정리합니다.',
    twitterDescription: 'vLLM-Omni 리뷰: 버전 조합, 플랫폼 제한, 필요한 하드웨어.',
    audience: '이미지·음성·영상용 로컬 AI 모델을 서빙하며 설치 제한을 먼저 알아야 하는 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'vLLM-Omni 리뷰',
    targetKeywords: [
      'vLLM-Omni 리뷰',
      'vLLM-Omni 설치',
      'vLLM-Omni 요구 사양',
      'vLLM-Omni Windows',
      'vLLM 멀티모달',
      '멀티모달 모델 서빙',
    ],
    current_models_mentioned: [
      'Qwen3-Omni-30B',
      'Z-Image-Turbo',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'H100',
    ],
    leadAnswerBlock: '**vLLM-Omni는 직접 보유한 GPU용 서빙 프레임워크이며 데스크톱 앱이 아닙니다.** **새 환경에 짝이 맞는 vLLM과 함께 설치하십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'vLLM-Omni에는 어떤 vLLM 버전이 필요합니까?',
        answer: '주·부 버전 번호가 같은 버전입니다. [빠른 시작](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)은 vLLM 0.34.0과 vLLM-Omni 0.34.0을 짝짓고, 버전이 어긋나면 예상대로 동작하지 않을 수 있다고 경고합니다.',
        bullets: [
          '빠른 시작은 Linux와 Python 3.12를 명시합니다.',
          'GPU 문서는 Windows를 기본 지원하지 않는다고 밝힙니다.',
          'main 브랜치는 이미 vLLM 0.35.0을 대상으로 합니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: '설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'vLLM-Omni란 무엇입니까?',
        anchor: 'what-is-vllm-omni',
      },
      {
        label: '구하는 방법',
        anchor: 'get-it',
      },
      {
        label: '출처로 확인된 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 적합하지 않은 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '경쟁 도구와 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '결론',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '함께 읽기',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'vLLM-Omni는 vLLM에 멀티모달·확산 모델 서빙을 더하고 OpenAI 호환 서버를 제공합니다.',
          },
          {
            type: 'plain-terms',
            text: '한 서버에서 텍스트뿐 아니라 이미지, 음성, 영상을 만드는 모델도 실행할 수 있습니다.',
          },
        ],
        items: [
          '현재 안정 버전은 0.34.0(2026년 11월 22일 출시)이며, 2026년 12월 12일에 0.35.0 릴리스 후보가 나왔습니다.',
          '저장소의 마지막 변경은 2026년 12월 25일에 확인했습니다.',
          '라이선스: Apache 2.0, vLLM 프로젝트 소속.',
          '문서는 NVIDIA, AMD ROCm, Intel XPU, 여러 NPU를 명시합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 문서와 저장소를 바탕으로 한 글이며, PromptQuorum은 직접 시험하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인 사항',
        content: '**선택하기 전에 다음 사항을 확인하십시오.**',
        items: [
          '버전: vLLM과 vLLM-Omni의 주·부 버전을 같게 유지하십시오([빠른 시작](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)).',
          '플랫폼: [GPU 안내](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/)는 Linux만 명시하며 CUDA는 NVIDIA 연산 능력 7.5 이상입니다.',
          '메모리: 문서에 따르면 Qwen3-Omni-30B 예제는 H100 2장에서 확인했으며 GPU 메모리가 많이 필요합니다.',
          '업그레이드: 0.34.0은 vLLM Model Runner V2가 필수라 오래된 사용자 배포 파일은 시작에 실패할 수 있습니다.',
          '텔레메트리: 기반인 vLLM은 기본으로 익명 사용 데이터를 수집합니다. [문서](https://docs.vllm.ai/en/stable/usage/usage_stats.html)는 `VLLM_NO_USAGE_STATS=1`로 끄는 방법을 안내합니다.',
        ],
      },
      overview: {
        id: 'what-is-vllm-omni',
        title: 'vLLM-Omni란 무엇입니까?',
        content: [
          '**vLLM-Omni는 스스로를 옴니 모달리티 모델의 추론·서빙 프레임워크라고 설명합니다.** 자기회귀 모델 외에 Diffusion Transformer 같은 병렬 생성 모델도 다룹니다.',
          '문서에는 옴니 모델, 음성 합성, 이미지·영상 확산, 로봇 정책 모델이 나열되어 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**새 가상 환경이나 공식 Docker 이미지를 사용하십시오.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '내용': '[docs.vllm.ai/projects/vllm-omni](https://docs.vllm.ai/projects/vllm-omni/en/latest/)',
          },
          {
            '항목': '소스',
            '내용': '[github.com/vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni)',
          },
          {
            '항목': '설치',
            '내용': '`uv pip install vllm-omni==0.34.0`',
          },
          {
            '항목': 'Docker',
            '내용': '`vllm/vllm-omni:v0.34.0`',
          },
          {
            '항목': '안내',
            '내용': '[빠른 시작](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/)',
          },
          {
            '항목': '가격',
            '내용': '무료, Apache 2.0',
          },
        ],
        note: '터미널과 지원되는 GPU가 필요하며 데스크톱 설치 프로그램은 없습니다. 프로젝트의 개인정보처리방침 페이지를 찾지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 내용은 프로젝트 자체 자료에 근거하며, 직접 시험하지 않았습니다.**',
        ],
        items: [
          '이미지·음성·영상·실시간 엔드포인트를 갖춘 OpenAI 호환 API 서버.',
          '스트리밍 출력과 전이중 실시간 음성.',
          '텐서·파이프라인·데이터·전문가 병렬 처리.',
          '커넥터로 연결하는 분리형 단계 구성.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**모델과 요청은 직접 구성한 서버에서 처리됩니다.** 가중치는 Hugging Face에서 받으며 Docker 예제는 Hugging Face 토큰을 전달합니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 적합하지 않은 사용자',
        items: [
          '**적합:** Linux GPU 서버에서 멀티모달 모델을 서빙하는 팀.',
          '**적합:** 이미 vLLM을 쓰며 이미지나 음성도 필요한 개발자.',
          '**부적합:** Windows 노트북, Mac, 텍스트 채팅만 필요한 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '앱',
          '차이점',
        ],
        rows: [
          {
            '앱': '[vLLM](/ko/power-local-llm/vllm-explained)',
            '차이점': '텍스트 중심의 기본 엔진.',
          },
          {
            '앱': '[SGLang](/ko/power-local-llm/sglang-explained)',
            '차이점': '언어·비전 언어 모델용 서빙 엔진.',
          },
          {
            '앱': '[LMDeploy](/ko/power-local-llm/lmdeploy-review)',
            '차이점': '자체 엔진을 갖춘 배포 도구 모음.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으므로 각 프로젝트를 확인하십시오. vLLM-Omni와 비교 시험한 적은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '서버 하나에 여러 모델을 올릴 수 있습니까?',
            a: '서빙 안내에 따르면 서버 인스턴스마다 모델 하나를 호스팅합니다.',
          },
          {
            q: '예제는 어떤 포트를 씁니까?',
            a: '빠른 시작은 --omni 옵션으로 8091 포트에서 서버를 띄웁니다.',
          },
          {
            q: '나이틀리 빌드가 있습니까?',
            a: '네, main 브랜치에서 매일 CUDA Docker 이미지를 빌드합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '이미 vLLM을 운영하면서 음성, 이미지, 영상 모델이 필요하다면 살펴볼 만합니다. 두 패키지 버전을 고정하고 GPU 메모리를 넉넉히 잡고 업그레이드 전에 호환성 변경을 읽으십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[vLLM-Omni docs](https://docs.vllm.ai/projects/vllm-omni/en/latest/) — 프로젝트 문서, 2026년 12월 25일 확인.',
          '[vllm-project/vllm-omni](https://github.com/vllm-project/vllm-omni) — README와 라이선스.',
          '[Quickstart](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/quickstart/) — 버전과 설치 단계.',
          '[GPU installation](https://docs.vllm.ai/projects/vllm-omni/en/latest/getting_started/installation/gpu/) — 플랫폼과 요구 사항.',
          '[Release v0.34.0](https://github.com/vllm-project/vllm-omni/releases/tag/v0.34.0) — 2026년 11월 22일 출시.',
          '[vLLM usage stats](https://docs.vllm.ai/en/stable/usage/usage_stats.html) — vLLM의 데이터 수집과 해제 방법.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[vLLM](/ko/power-local-llm/vllm-explained) — 텍스트 중심의 기본 엔진.',
          '[SGLang](/ko/power-local-llm/sglang-explained) — 언어·비전 언어 모델용 서빙 엔진.',
          '[LMDeploy](/ko/power-local-llm/lmdeploy-review) — 자체 엔진을 갖춘 배포 도구 모음.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
