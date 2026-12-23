// Power Local LLM — Local Multimodal AI Pipeline 2026: Voice + Vision + Text, All Offline
// Slug: local-multimodal-pipeline-voice-vision-text
// Category: Voice, Speech & Multimodal

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    last_full_refresh: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-en.webp',
    title: 'Local Multimodal AI Pipeline 2026: Combine Voice, Vision and Text Offline',
    seoTitle: 'Local Multimodal Pipeline 2026: Voice + Vision + Text',
    intro:
      'A local multimodal AI pipeline combines separate specialized models for each modality — whisper.cpp for voice input, Gemma 4 E4B or Qwen3-VL for image understanding, an Ollama LLM for text reasoning, and Piper TTS for voice output — orchestrated into a single coherent system that can run offline once the models are downloaded. This is an on-device alternative to cloud multimodal models such as OpenAI\'s GPT-4V and GPT-5.5: no single model understands everything, but the orchestrator routes each input type to the right model and combines the outputs. This guide shows how to build local multimodal pipeline capabilities from these open-source components — covering the architecture, component stack, hardware tiers, five practical use cases, and a Python async orchestrator that processes voice and vision inputs in parallel.',
    metaDescription:
      'Build an on-device alternative to GPT-4V in 2026: whisper.cpp, Gemma 4, Qwen3-VL, Ollama and Piper TTS, with sizes, hardware tiers and Python code.',
    twitterDescription:
      'Local multimodal AI in 2026: a GPT-4V-style alternative on your own hardware. Whisper STT + Gemma 4 / Qwen3-VL vision + Ollama LLM + Piper TTS, with listed model sizes, hardware tiers and Python code.',
    audience:
      'Developers building full multimodal local AI systems — combining voice, vision, and text processing into a single offline pipeline for document analysis, accessibility tools, meeting assistants, or visual Q&A.',
    readTime: '16 min read',
    educationalLevel: 'Advanced',
    primaryTerm: 'local multimodal AI pipeline',
    targetKeywords: [
      'local multimodal AI pipeline 2026',
      'whisper gemma qwen3-vl ollama piper',
      'offline multimodal AI',
      'voice vision text local AI',
      'local GPT-5.5 alternative',
      'gpt-4v alternative on-device',
      'gpt-4v alternatives that run fully on-device',
      'build multimodal AI offline',
      'local speech vision pipeline',
      'gemma whisper integration',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Gemma 4 E4B',
      'Gemma 4 31B',
      'Gemma 4 12B',
      'Qwen3-VL 8B',
      'Qwen3 8B',
      'Moondream 2',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060 12 GB',
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Pro 48 GB',
      'Apple M5 Max 128 GB',
    ],
    leadAnswerBlock:
      '**Listed model sizes add up to about 10 GB with Qwen3-VL 8B as the single vision and text model, or about 16 GB or more with separate models (vendor-listed sizes read on 23 December 2026, before context memory).** PromptQuorum did not measure GPU memory.',
    quickAnswerTop: {
      en: {
        question: 'How do you build a local multimodal AI pipeline with voice, vision, and text in 2026?',
        answer:
          'Combine four specialized models: whisper.cpp (voice → text), a vision-language model like Gemma 4 E4B or Qwen3-VL (image → text description), an Ollama LLM like Qwen3 8B (text → text reasoning), and Piper TTS (text → speech). A Python async orchestrator detects the input type and routes it to the right model, combining outputs into a coherent response. Summing the sizes listed by whisper.cpp and Ollama (read on 23 December 2026), separate models add up to about 16 GB or more (Ollama lists Gemma 4 E4B at 6.6–9.5 GB); Qwen3-VL 8B as one model for images and text brings it to about 10 GB. PromptQuorum did not measure VRAM.',
        bullets: [
          'Voice input: whisper.cpp (Metal on Mac, CUDA on NVIDIA) → text transcript.',
          'Image input: Gemma 4 E4B or Qwen3-VL 8B via Ollama → text description.',
          'Text reasoning: Ollama + Qwen3 8B → response text.',
          'Voice output: Piper TTS (CPU) → audio playback.',
          'Hardware by listed sizes: a 12 GB GPU fits the single-vision-model setup (about 10 GB); separate models (about 16 GB or more) need a 24 GB GPU or an Apple Silicon Mac with enough unified memory.',
          'Vision + LLM can share one Ollama instance (Qwen3-VL handles both).',
          'Sum of listed sizes for separate models: about 16 GB or more (Whisper large 3.9 GB + Gemma 4 E4B 6.6–9.5 GB + Qwen3 8B 5.2 GB) before context memory; Piper runs on the CPU.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Quick Facts', anchor: '#quick-facts' },
      { label: 'What Is a Multimodal AI Pipeline?', anchor: '#what-is-multimodal' },
      { label: 'Cost: Local Pipeline vs Cloud API Prices', anchor: '#cost-comparison' },
      { label: 'Architecture Overview', anchor: '#architecture' },
      { label: 'The Component Stack', anchor: '#component-stack' },
      { label: 'Hardware Tiers', anchor: '#hardware-tiers' },
      { label: 'Use Case 1: Voice-Controlled Document Analyzer', anchor: '#use-case-1' },
      { label: 'Use Case 2: Visual Q&A Assistant', anchor: '#use-case-2' },
      { label: 'Use Case 3: Meeting Transcription + Slide Analysis', anchor: '#use-case-3' },
      { label: 'Use Case 4: Local Accessibility Tool', anchor: '#use-case-4' },
      { label: 'Use Case 5: Security Camera Analysis', anchor: '#use-case-5' },
      { label: 'Building the Python Orchestrator', anchor: '#orchestrator' },
      { label: 'Performance Optimization', anchor: '#performance' },
      { label: 'Limitations', anchor: '#limitations' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**A local multimodal pipeline is four separate models orchestrated together — not a single model like GPT-5.5.** whisper.cpp handles voice, a VLM (Gemma 4 E4B or Qwen3-VL) handles images, an LLM handles text reasoning, and Piper handles speech output. The orchestrator routes inputs to the right model and combines outputs.',
          '**Qwen3-VL 8B can serve as both the VLM and the text LLM.** It accepts text and images in one model, which reduces the summed model sizes from about 16 GB or more (separate models) to about 10 GB (Whisper large 3.9 GB + Qwen3-VL 8B 6.2 GB). Qwen\'s model card lists "Text Understanding on par with pure LLMs"; PromptQuorum did not compare it with Qwen3 8B.',
          '**Hardware by listed sizes:** a 12 GB GPU (RTX 3060 or RTX 4070) fits the single-model setup; separate models (about 16 GB or more) need a 24 GB GPU such as an RTX 4090 or an Apple Silicon Mac with enough unified memory. Context memory comes on top.',
          '**Five practical use cases justify the complexity:** voice-controlled document analysis, visual Q&A with voice interaction, meeting transcription combined with slide analysis, local screen-reader accessibility tools, and local security camera analysis.',
          '**Async orchestration can shorten the wait.** STT and vision can run in parallel when both audio and image inputs are available — the text LLM waits for both, then generates a combined response.',
          '**Streaming LLM output to TTS can reduce perceived latency.** Start generating audio from the first completed sentence while the LLM is still writing the rest of the response.',
          '**This is not GPT-5.5.** Separate models produce "seams" — the vision model\'s description passes as text to the LLM, losing some cross-modal reasoning. Quality on complex multimodal tasks can be below large cloud models but may be adequate for structured document and clear photo tasks; test on your own material.',
          '**Set the spoken language.** whisper-cli uses English unless told otherwise (-l en is its default); pass -l ko, -l ja or -l de (or -l auto), use a multilingual model file such as ggml-small.bin rather than a .en file, and pick a Piper voice in the same language.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Quick Facts',
        items: [
          '**Summed sizes, separate models (approximate):** about 16 GB or more — Whisper large 3.9 GB (whisper.cpp README memory table) + Gemma 4 E4B 6.6–9.5 GB (the range Ollama lists for the gemma4:e4b tag; at 9.5 GB the sum is about 19 GB) + Qwen3 8B 5.2 GB (Ollama download sizes, read on 23 December 2026), before context memory. Piper runs on the CPU. PromptQuorum did not measure VRAM.',
          '**Simplified stack (approximate):** about 10 GB — Whisper large 3.9 GB + Qwen3-VL 8B 6.2 GB (about 7 GB with Whisper small at 0.85 GB). One vision model handles both image understanding and text reasoning.',
          '**Voice latency (rough estimate, not measured by PromptQuorum; Whisper small, RTX 4070):** ~200–500 ms STT, 500–1500 ms LLM first token.',
          '**Image processing latency (rough estimate; Gemma 4 E4B, RTX 4070):** ~2–5 seconds per image depending on resolution and prompt.',
          '**No real-time video:** the VLMs in this guide process still images, not continuous video streams. For video, extract frames at 1 FPS and process each (the Gemma 4 model card describes video input as sequences of frames).',
          '**Same Ollama instance for VLM + LLM:** Ollama can serve Qwen3-VL as both the vision model and the text model, saving VRAM.',
          '**Native audio is possible with some models:** the Gemma 4 E4B model card (Hugging Face) lists text, image and audio input, while Ollama\'s library lists text and image input for the gemma4 tags (read on 23 December 2026). PromptQuorum did not test audio input, so this guide keeps whisper.cpp for speech.',
          '**Licences (read on 23 December 2026; other components named in this guide have their own licences):** whisper.cpp MIT (GitHub), Gemma 4 E4B Apache 2.0 (Hugging Face model card), Qwen3 8B and Qwen3-VL 8B Apache 2.0 (Hugging Face model cards), Piper GPL-3.0. The original rhasspy/piper repository (MIT licence) is archived on GitHub; development continues in OHF-Voice/piper1-gpl (latest release v1.9.2, published 15 December 2026), which is GPL-3.0 — check that licence, and each Piper voice\'s own licence, before shipping Piper in a closed-source product.',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: 'What Is a Multimodal AI Pipeline?',
        content:
          'A multimodal AI system accepts multiple types of input (voice, images, text) and produces multiple types of output (text, speech). Cloud providers such as OpenAI offer hosted multimodal models; OpenAI\'s pricing page (read on 23 December 2026) lists text models such as GPT-5.5 next to separate realtime models that take audio and images.',
        items: [
          '**Cloud approach (hosted multimodal model):** one provider-hosted model takes several input types in one request, so cross-modal reasoning happens inside that model and your data goes to the provider.',
          '**Local approach (this guide):** separate specialized models for each modality, connected by an orchestrator. More modular and possibly cheaper to run, but it produces "seams" — vision model output is serialized to text before being passed to the LLM.',
          '**Why build local:** privacy (medical images, proprietary documents, confidential screenshots stay on your machine unless a component sends them elsewhere), no per-query API fees, offline use after the model download, customization (swap any component).',
          '**Modular advantage:** You can upgrade any one component independently. When a better local STT model ships, replace only the STT layer. When a better VLM ships, swap only the vision model — the rest of the pipeline is unchanged.',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: 'Cost: Local Pipeline vs Cloud API Prices',
        content:
          'A local pipeline has no per-token API fee; its costs are the hardware you buy and the electricity it uses. Whether it pays off depends on your query volume, the cloud model you would otherwise use and the hardware price you pay.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'A local pipeline has no per-token API fee, while OpenAI lists GPT-5.5 at $5.00 per 1M input tokens and $30.00 per 1M output tokens (read on 23 December 2026), which is about $42 a month for 3,000 queries of 1,000 input and 300 output tokens.',
          },
        ],
        columns: ['Item', 'OpenAI list price', 'Local'],
        rows: [
          { 'Item': 'GPT-5.5 text tokens', 'OpenAI list price': '$5.00 in / $30.00 out per 1M', 'Local': 'No per-token fee' },
          { 'Item': 'gpt-realtime-2.1 audio', 'OpenAI list price': '$32.00 in / $64.00 out per 1M', 'Local': 'whisper.cpp + Piper: no per-token fee' },
          { 'Item': 'gpt-realtime-2.1 image input', 'OpenAI list price': '$5.00 per 1M tokens', 'Local': 'VLM on your GPU: no per-token fee' },
          { 'Item': 'Example: 3,000 text queries', 'OpenAI list price': 'About $42 per month (GPT-5.5)', 'Local': 'Hardware + electricity' },
        ],
        note: 'Prices are OpenAI\'s list prices per 1 million tokens (standard tier, short context) from its pricing page, read on 23 December 2026. The example assumes 100 queries a day for 30 days with 1,000 input and 300 output tokens each: 3 million input tokens at $5.00 plus 0.9 million output tokens at $30.00 equals $42. The token counts are PromptQuorum\'s assumption, not a measurement; audio and image tokens, other providers and newer OpenAI models are priced differently. PromptQuorum did not research hardware prices for this guide.',
      },
      architecture: {
        id: 'architecture',
        title: 'Architecture Overview',
        content:
          'The local multimodal pipeline uses a router-orchestrator pattern: inputs are typed at the boundary, routed to the appropriate model, and the outputs are combined by the orchestrator before generating the final response.',
        items: [
          '**Input types:** Microphone audio (voice), camera or file image (vision), keyboard text (text).',
          '**Router logic:** Detect input type at the boundary. Audio → STT model. Image → VLM. Text → LLM directly. If both audio and image arrive together, process in parallel and combine.',
          '**Model registry:** Each input type maps to a handler function that calls the appropriate model and returns a text description/transcript.',
          '**Orchestrator:** Collects all model outputs, combines them into a single prompt for the text LLM, gets the LLM response, and routes it to TTS for voice output or to the screen as text.',
          '**Output types:** Voice response (Piper TTS), text on screen, or structured data (JSON) for integration with other systems.',
          '**Parallel processing:** STT and VLM can process simultaneously — an audio query about an image can have both processed in parallel, so the wait is roughly that of the slower step instead of the sum of both.',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: 'The Component Stack',
        content:
          'Full stack with listed model sizes and the role of each component.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'By the sizes read on 23 December 2026, the separate-model stack adds up to about 16 GB or more: Whisper large (3.9 GB) + Gemma 4 E4B (6.6–9.5 GB) + Qwen3 8B (5.2 GB); Piper TTS runs on the CPU.',
          },
          {
            type: 'plain-terms',
            text: 'You can cut the summed size to about 10 GB by using Qwen3-VL 8B (6.2 GB) as both the vision model and the text model — it handles photos and conversation in one model, while Whisper still does voice and Piper still does speech output.',
          },
        ],
        columns: ['Layer', 'Tool', 'Model', 'Listed size', 'Role'],
        rows: [
          {
            'Layer': 'STT',
            'Tool': 'whisper.cpp',
            'Model': 'Whisper large-v3',
            'Listed size': '3.9 GB',
            'Role': 'Voice → text transcript',
          },
          {
            'Layer': 'Vision',
            'Tool': 'Ollama',
            'Model': 'Gemma 4 E4B',
            'Listed size': '6.6–9.5 GB',
            'Role': 'Image → text description',
          },
          {
            'Layer': 'Reasoning',
            'Tool': 'Ollama',
            'Model': 'Qwen3 8B Q4',
            'Listed size': '5.2 GB',
            'Role': 'Text → text response',
          },
          {
            'Layer': 'TTS',
            'Tool': 'Piper',
            'Model': 'en_US-lessac-medium',
            'Listed size': 'CPU only',
            'Role': 'Text → voice output',
          },
          {
            'Layer': 'Total (separate models)',
            'Tool': '',
            'Model': '',
            'Listed size': '~16 GB or more',
            'Role': 'Full pipeline',
          },
        ],
        note: 'Sizes come from the whisper.cpp README memory table and the Ollama library download sizes, read on 23 December 2026. They are vendor-listed sizes added up, not measured VRAM; PromptQuorum did not measure VRAM. The Gemma 4 E4B range (6.6–9.5 GB) is the range Ollama lists for the gemma4:e4b tag; the total uses the 6.6 GB build as its low end.',
        callouts: [
          {
            type: 'tip',
            text: 'Use Qwen3-VL 8B instead of separate Gemma 4 E4B + Qwen3 8B to cut the summed size to about 10 GB. Qwen3-VL handles both image description and text reasoning in one model, eliminating the need for a separate VLM.',
          },
          {
            type: 'tip',
            text: 'Alternative VLM: [Qwen3-VL 8B](/power-local-llm/local-vision-models-llava-ollama-2026) (6.2 GB download on Ollama) — Qwen\'s model card lists OCR for 32 languages; compare it with Gemma 4 E4B on your own documents. Worth testing if you process Chinese, Japanese, or Korean documents.',
          },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: 'Hardware Tiers for Multimodal',
        content:
          'Five hardware configurations, ordered by capability and memory. The "Can Run" column applies the model sizes read on 23 December 2026 (see Quick Facts); PromptQuorum did not test these configurations.',
        columns: ['Tier', 'GPU', 'RAM', 'Can Run'],
        rows: [
          { 'Tier': 'Entry', 'GPU': 'RTX 3060 12 GB', 'RAM': '16 GB', 'Can Run': 'Whisper small + Qwen3-VL 8B (about 7 GB)' },
          { 'Tier': 'Mid', 'GPU': 'RTX 4070 12 GB', 'RAM': '32 GB', 'Can Run': 'Whisper large + Qwen3-VL 8B (about 10 GB)' },
          { 'Tier': 'High', 'GPU': 'RTX 4090 24 GB', 'RAM': '64 GB', 'Can Run': 'Separate stack (about 16 GB or more)' },
          { 'Tier': 'Apple Mid', 'GPU': 'M5 Pro', 'RAM': '48 GB unified', 'Can Run': 'Whisper large + Qwen3-VL 8B + Qwen3 8B (about 15 GB)' },
          { 'Tier': 'Apple High', 'GPU': 'M5 Max', 'RAM': '128 GB unified', 'Can Run': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: 'Sizes come from the whisper.cpp README memory table and the Ollama library download sizes (read on 23 December 2026); they are not measured VRAM, and context memory, the operating system and other apps come on top. At the Mid tier, separate models (Gemma 4 E4B + Qwen3 8B, about 16 GB or more) fit only by swapping models in and out; at High, Gemma 4 12B (7.7–8.0 GB download) + Qwen3 8B + Whisper large is an alternative; at Apple Mid, macOS and other apps use memory too; at Apple High, Gemma 4 31B is a 19–20 GB download, with memory to spare by listed sizes. Apple lists the M5 Pro with 24, 48 or 64 GB and the M5 Max with up to 128 GB of unified memory (apple.com MacBook Pro specifications, read on 23 December 2026).',
        callouts: [
          {
            type: 'tip',
            text: 'An M5 Max with 128 GB unified memory has room for Whisper large (3.9 GB), Gemma 4 31B (19–20 GB download) and Piper at the same time, by the listed sizes; PromptQuorum did not test it.',
          },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: 'Use Case 1: Voice-Controlled Document Analyzer',
        content:
          '**Speak a question about a document image; the pipeline transcribes your voice, processes the document visually, and reads the answer aloud.** This is the core use case for combining STT + VLM + LLM + TTS.',
        items: [
          '**Example:** Photograph an invoice and say "What is the total amount due and the payment deadline?"',
          '**Pipeline:** Whisper transcribes the question → image sent to Gemma 4 E4B or Qwen3-VL → VLM extracts invoice text and structure → LLM combines question + VLM output → Piper reads the answer aloud.',
          '**Prompt:** "Here is an image: [VLM description]. The user asks: [transcript]. Answer the question based on the image content."',
          '**Candidate VLMs:** Qwen3-VL 8B or Gemma 4 E4B for invoice/document OCR; compare them on your own invoices.',
          '**Privacy value:** medical records, legal documents and financial statements are processed on your own machine; whether any data leaves it depends on the components and settings you use, so check network activity.',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: 'Use Case 2: Visual Q&A Assistant',
        content:
          '**Point a camera at an object or scene, ask a question verbally, and receive a spoken answer.** This use case works like Google Lens with voice interaction, but runs on your own hardware.',
        items: [
          '**Applications:** Warehouse inventory (photograph a shelf, ask "How many units of SKU-4429 are present?"), field inspection (photograph machinery damage and ask what is visible; an AI answer is not a safety assessment, so have a qualified person decide whether it is safe to operate), accessibility (describe objects for visually impaired users).',
          '**Implementation:** Capture a camera frame (OpenCV `cv2.VideoCapture(0).read()`), save as JPEG, pass to VLM alongside the Whisper transcript.',
          '**Candidate models:** Gemma 4 E4B or Qwen3-VL 8B for general object/scene understanding.',
          '**Latency:** roughly 3–6 seconds for image capture + VLM processing + LLM + TTS on an RTX 4070 (rough estimate, not measured by PromptQuorum). Reduce it with a smaller VLM (Moondream 2 for simple object identification).',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: 'Use Case 3: Meeting Transcription + Slide Analysis',
        content:
          '**Run Whisper continuously during a meeting to build a transcript, while periodically capturing slide screenshots for VLM analysis. At the end, combine transcript + slide content for a local summary and action items — when no component uses a cloud service.**',
        items: [
          '**STT:** Run faster-whisper on audio chunks you collect yourself during the meeting; its transcribe function returns segments as a generator. Accumulate segments into a transcript buffer.',
          '**Vision:** Every time a new slide appears (detect via screen capture diff), capture a screenshot and pass to Gemma 4 E4B for description.',
          '**Combination:** At end of meeting (or on-demand), pass transcript + slide descriptions to Qwen3 8B: "Summarize this meeting and list action items. Here is the transcript: [...]. Here are the slide contents: [...]."',
          '**Output:** Voice-read summary (Piper TTS) + text file saved locally.',
          '**GDPR value:** when run as described, with no cloud component, the meeting processing stays on your machine and no audio, transcript or slides are sent to a cloud service. Whether this meets GDPR requirements in legal, medical, or corporate settings still depends on your lawful basis, retention policy, and other controls — consult your compliance team. Recording people in a meeting also requires their consent or another lawful basis under local law.',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: 'Use Case 4: Local Accessibility Tool',
        content:
          '**A local multimodal pipeline can serve as a screen reader and voice-controlled UI assistant for users with visual or motor impairments — running offline, so screen content is not sent to a cloud accessibility service as long as no component calls out.**',
        items: [
          '**Screen reader:** capture a screenshot every 2 seconds → Gemma 4 E4B describes what is on screen → Piper reads it aloud. Add voice commands (Whisper) to control what to describe next.',
          '**Voice navigation:** Whisper transcribes voice commands → LLM interprets intent → execute keyboard/mouse actions via pyautogui. No internet required.',
          '**Privacy benefit:** Users with disabilities often use accessibility tools in sensitive contexts (medical portals, financial accounts). A local tool keeps screen content on your machine as long as none of its components make network calls (verify this for your setup).',
          '**Low-connectivity use:** the pipeline can run without an internet connection once the models are downloaded, which can matter in hospitals, government buildings and areas with restricted internet.',
          '**Model choice for accessibility:** Moondream 2 (1.7 GB download on Ollama, 2K-token context window) for lighter screen descriptions; Gemma 4 E4B (6.6 GB download) for richer descriptions. PromptQuorum did not measure speed.',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: 'Use Case 5: Local Security Camera Analysis',
        content:
          '**Capture frames from an IP camera, run motion detection locally, and trigger VLM analysis only when movement is detected — without cloud camera services or third-party video storage.**',
        items: [
          '**Frame capture:** Use OpenCV to capture a frame every 5–10 seconds from an IP camera via RTSP (`cv2.VideoCapture("rtsp://camera-ip:554/stream")`). For USB cameras, use device index 0.',
          '**Motion detection:** Compute the diff between consecutive frames with `cv2.absdiff()`. Skip frames below the motion threshold — this avoids unnecessary VLM calls on static, empty scenes.',
          '**VLM analysis:** When motion is detected, send the frame to the VLM: "Describe what is happening. Is there a person? What are they doing?"',
          '**Alert output:** If the response indicates a person or anomaly, trigger a local desktop notification and a Piper TTS announcement ("Person detected at front door"). No cloud notification service required.',
          '**Privacy advantage:** according to Ring\'s plan page (read on 23 December 2026), motion-event videos from its doorbells and cameras are stored in the cloud for up to 180 days and a Ring subscription is required for that history ([ring.com](https://ring.com/protect-plans)). This setup keeps footage on your hardware, with no subscription and no third-party video storage by default. Filming public spaces, neighbours or employees can be unlawful (the GDPR household exemption generally does not cover it), so check local law and signage rules first.',
          '**VLM choice:** Moondream 2 (1.7 GB download on Ollama) for light frame descriptions, or Gemma 4 E4B (6.6 GB download) for richer scene descriptions; PromptQuorum did not measure per-frame speed.',
          '**Hardware note:** Apple lists the Mac mini with M6 at 4 W idle and 70 W maximum power consumption (Apple Support, read on 23 December 2026); PromptQuorum has not measured the draw of this stack.',
        ],
        callouts: [
          { type: 'warning', text: 'This is general information, not legal advice. Rules on recording people, cameras and voice or biometric data differ by country (for example GDPR in the EU, BIPA in Illinois, APPI in Japan, PIPL in China, PIPA in Korea); check your local recording and privacy rules and ask a qualified lawyer or your data protection officer. Do not use the vision model to identify named individuals from faces or voices without a lawful basis (GDPR Art. 9 covers biometric data processed to identify a person uniquely).' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'Building the Python Orchestrator',
        content:
          'An async Python orchestrator routes inputs to the right model and combines outputs. Using asyncio allows STT and vision processing to run in parallel. The commands follow the whisper.cpp and Piper documentation read on 23 December 2026; PromptQuorum did not run this script as part of this review. The script deletes each temporary recording and each Piper audio file after use; add your own retention rules if you log transcripts. The loop records the microphone continuously in 5-second windows: tell people nearby before you run it.',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: 'Performance Optimization',
        content:
          'Key optimizations to reduce latency on the full multimodal stack. Timing figures in this guide are rough estimates, not PromptQuorum measurements:',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'The two biggest optimizations are: (1) run STT and VLM in parallel using asyncio when both audio and image are available, and (2) stream LLM output to TTS sentence-by-sentence so audio starts before the LLM finishes.',
          },
          {
            type: 'plain-terms',
            text: 'With illustrative numbers (not measurements): without parallelism, the pipeline is STT (0.5s) → VLM (3s) → LLM (1s) → TTS (0.1s) = 4.6s total. With parallel STT + VLM, it becomes max(STT, VLM) (3s) → LLM (1s) → TTS (0.1s) = 4.1s. Add streaming TTS and the user hears audio at 3.5s instead of 4.6s.',
          },
        ],
        items: [
          '**Parallel STT + VLM:** use `asyncio.gather(transcribe_audio(), describe_image())` to run both simultaneously; the saving is at most the duration of the shorter step.',
          '**Keep models warm:** Ollama keeps a model loaded for 5 minutes after the last request by default and lets you change this with the keep_alive request parameter or the OLLAMA_KEEP_ALIVE variable (Ollama FAQ, read on 23 December 2026). whisper.cpp in stream mode stays loaded. Avoid reloading models between queries.',
          '**Stream LLM → TTS:** Detect sentence boundaries in the streaming LLM output (`.`, `!`, `?`). Pass each completed sentence to Piper while the LLM continues generating.',
          '**VRAM management:** if total VRAM is tight, unload the VLM after image processing by sending a request with keep_alive set to 0 (or run `ollama stop <model>`) before loading the text LLM (Ollama FAQ). Each swap adds a model-load delay. Do not use Ollama\'s delete endpoint for this: it removes the model from disk.',
          '**Use Qwen3-VL as combined VLM + LLM:** eliminates model switching overhead — one model handles both vision description and text reasoning. Qwen\'s model card lists "Text Understanding on par with pure LLMs"; compare it with Qwen3 8B on your own prompts.',
          '**Keep Piper loaded:** the Piper command line loads the voice model on every call, which the Piper documentation calls slow for repeated use and recommends the HTTP server instead (python3 -m piper_tts.http_server -m en_US-lessac-medium, port 5000). Pass each completed sentence to it as the LLM generates.',
          '**Record until silence:** a fixed recording window can cut a sentence off or add dead air. Record until the signal stays quiet for a short time instead, for example with the silencedetect filter in ffmpeg or a voice activity detection library, and handle an empty transcript without replying.',
          '**Set the language:** whisper-cli defaults to English (-l en); pass -l ja, -l ko, -l de or -l auto and use a multilingual model file (ggml-small.bin, not ggml-small.en.bin). whisper-cli also accepts --prompt with an initial prompt, which you can fill with domain terms. Choose a Piper voice in the answer language.',
          '**Clean the model output before speaking:** Markdown marks sound odd when read aloud, so ask the LLM for plain sentences and strip leftover symbols. Ollama returns a thinking model\'s reasoning in a separate field, and its think parameter set to false requests no thinking output, which can shorten the wait for the first spoken word (Ollama documentation, read on 23 December 2026).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Limitations',
        content:
          '**A local multimodal pipeline is not a single frontier cloud model such as GPT-5.5.** Knowing the gaps helps you design around them.',
        items: [
          '**Modality seams:** Vision output is serialized to text before passing to the text LLM. The LLM cannot reason directly about image features — it reasons about a text description of the image. This loses information for tasks requiring subtle visual reasoning.',
          '**No real-time video:** the local VLMs used here process single frames, not continuous video. For video, extract frames at 0.5–2 FPS and process them sequentially, so the setup cannot answer "what just happened in the last 5 seconds of this video."',
          '**VLM quality gap:** on complex infographics, handwritten text, ambiguous scenes and tasks needing broad world knowledge, local vision models (Gemma 4 E4B, Qwen3-VL 8B) can be less accurate than large cloud models. PromptQuorum did not benchmark them, so test on your own images.',
          '**VRAM pressure:** running separate models at the same time on one GPU needs careful memory management. The separate-model stack (about 16 GB by listed sizes) does not fit a 12 GB GPU, and a model that does not fit can fail with an out-of-memory (OOM) error.',
          '**Latency vs. cloud:** a local pipeline chains several model calls on your own hardware, while a cloud API handles them on the provider\'s servers. PromptQuorum did not benchmark either, so measure both with your own inputs.',
          '**Consistency:** local models can hallucinate in both vision descriptions and LLM responses; check outputs that matter.',
          '**Untrusted image and audio content:** OWASP lists multimodal prompt injection — an instruction hidden in an image that accompanies benign text — under LLM01:2025 Prompt Injection (read on 23 December 2026). Text in a photo or screenshot reaches the LLM as part of the vision description, so do not let the pipeline run commands from it (for example the pyautogui actions in use case 4) without a confirmation step.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          { q: 'What are the best GPT-4V alternatives that run fully on-device?', a: 'Open-weight vision-language models served through Ollama can stand in for OpenAI GPT-4V on your own hardware: Qwen3-VL 8B (6.2 GB download, 256K context) and Gemma 4 E4B (6.6–9.5 GB, 128K context) on 8–12 GB GPUs, and Gemma 4 31B (19–20 GB) or Qwen3-VL 32B (21 GB) on 24 GB cards or Apple Silicon with 32 GB+ unified memory (sizes from the Ollama library, read on 23 December 2026). They take an image and text in one request, so no cloud API is involved. On complex infographics, handwriting, or tasks needing broad world knowledge, accuracy can be lower than large cloud models — test on your own images. To add voice input and output, pair them with whisper.cpp and Piper as described in this guide.' },
          {
            q: 'Can I use a single model for both vision and text reasoning?',
            a: 'Yes. Qwen3-VL 8B handles both image understanding and text reasoning in one model — you can skip the separate Gemma 4 E4B + Qwen3 8B setup. By the listed sizes this cuts the total from about 16 GB to about 10 GB (with Whisper large) and removes one Ollama API call. Qwen\'s model card lists "Text Understanding on par with pure LLMs"; PromptQuorum did not compare it with a dedicated Qwen3 8B, so test both on your own prompts.',
          },
          {
            q: 'How do I handle video input in a local multimodal pipeline?',
            a: 'Extract frames from video using OpenCV (`cv2.VideoCapture`) and process each frame individually through the VLM. For a 1-minute video at 1 FPS, you get 60 frames; if each takes 2–5 seconds (a rough estimate, not a PromptQuorum measurement), the full video would take 2–5 minutes to analyze. For real-time video monitoring, process only 1 frame every 2–3 seconds and use motion detection to skip static frames. This approach looks at single frames; it does not track objects or temporal sequences across frames by itself.',
          },
          {
            q: 'What is the minimum GPU VRAM for the full multimodal stack?',
            a: 'Summing the sizes read on 23 December 2026, a shared-VRAM setup (all models loaded at once) with Whisper large (3.9 GB), Gemma 4 E4B (6.6–9.5 GB) and Qwen3 8B (5.2 GB) comes to about 16 GB or more before context memory (about 19 GB with the 9.5 GB variant). With Qwen3-VL 8B (6.2 GB) replacing both the VLM and the text LLM, Whisper large plus Qwen3-VL 8B is about 10 GB, and about 7 GB with Whisper small. On a 12 GB GPU (RTX 4070) that fits the combined approach; the separate-model stack needs a 24 GB GPU or model swapping. On an 8 GB GPU, use a smaller model or a more aggressive quantization and swap models in and out between vision and text queries. PromptQuorum did not measure VRAM.',
          },
          {
            q: 'Can the multimodal pipeline process PDFs?',
            a: 'Not directly — local VLMs accept image input, not PDF input. Convert PDF pages to images first using pdf2image (`pip install pdf2image`) or pypdfium2 (`pip install pypdfium2`). Then pass each page image to the VLM separately. For a 10-page PDF, you generate 10 separate image descriptions, then pass all descriptions to the text LLM for a combined analysis or summary. This is slower than native PDF support and can work on structured documents; check the results against the original pages.',
          },
          {
            q: 'Is the local multimodal pipeline GDPR compliant for medical or legal use?',
            a: 'A local multimodal pipeline that generates zero network traffic during operation reduces data-transfer risk, but GDPR/HIPAA compliance depends on lawful basis, DPIA, retention policy, and breach procedures—not just data location. To assess compliance: run Wireshark during operation to confirm zero outbound packets from the pipeline process. Log storage is critical — if your orchestrator stores conversation history or image files, those stores are subject to strict retention and access-control requirements. Use ephemeral in-memory storage or encrypted local storage with documented retention policies. For medical/legal use, consult your legal and compliance teams. This is general information, not legal advice; check the recording and privacy rules of your country.',
          },
          {
            q: 'Can I add web search to the multimodal pipeline?',
            a: 'Yes, but a web search sends the query text to the search service, so the pipeline is no longer fully offline. Add a search step between the orchestrator and the text LLM, using a search API of your choice or a local RAG system (AnythingLLM, PrivateGPT) to retrieve context before the LLM reasoning step. The LLM then reasons over the transcript + image description + search results combined. This adds the search time to the latency but enables answering current-events questions alongside visual analysis.',
          },
          {
            q: 'How much electricity does the full multimodal stack use running 24/7?',
            a: 'PromptQuorum did not measure this pipeline, so these are bounds from published figures read on 23 December 2026. Apple Support lists the Mac mini with M6 at 4 W idle and 70 W maximum, and the Mac mini with M5 Pro (64 GB configuration) at 6 W idle and 145 W maximum. NVIDIA lists a total graphics power of 200 W for the GeForce RTX 4070 and 450 W for the RTX 4090 (graphics card only). The US Energy Information Administration reports an average residential price of 18.64 cents per kWh for October 2026 (preliminary). Over 730 hours (a month), constant idle draw of 4 W costs about $0.54 and 6 W about $0.82; constant maximum draw would cost about $9.53 (70 W), $19.73 (145 W), $27.21 (200 W) or $61.23 (450 W). Real consumption lies between these bounds and depends on how often the pipeline runs; local electricity prices differ from the US average.',
          },
          {
            q: 'Can I use the pipeline with Japanese, Korean or German speech?',
            a: 'Yes, with matching settings. whisper-cli defaults to English, so pass -l ja, -l ko or -l de (or -l auto) and use a multilingual model file such as ggml-small.bin rather than a .en file (whisper.cpp command-line source, read on 23 December 2026). Piper\'s voice list includes ja_JP, ko_KR and de_DE voices, for example ja_JP-hi_fi_captain-medium, ko_KR-kss-medium and de_DE-thorsten voices (Piper VOICES.md and the rhasspy/piper-voices repository on Hugging Face, read on 23 December 2026). Qwen\'s model card for Qwen3-VL 8B lists OCR for 32 languages. PromptQuorum did not test recognition accuracy in these languages, so try your own recordings.',
          },
          {
            q: 'Does Gemma 4 take audio directly, so I can skip Whisper?',
            a: 'The Gemma 4 E4B model card on Hugging Face lists text, image and audio input with text output, while Ollama\'s library lists only text and image input for the gemma4 tags (both read on 23 December 2026). The Edge AI Engineering ebook (mjrovai.github.io, read on 23 December 2026) says that on the Raspberry Pi, llama.cpp can take audio input but Ollama cannot yet. PromptQuorum did not test audio input, so if Ollama is your runtime, keep whisper.cpp for speech recognition.',
          },
          {
            q: 'Is there an all-in-one alternative to wiring the pieces together?',
            a: 'LocalAI is one example: its repository README (MIT licence, read on 23 December 2026) describes one API for text, vision, speech to text and text to speech, with more than 80 backends. It is a separate server you have to install and secure, and PromptQuorum did not test it. The orchestrator in this guide instead calls whisper.cpp, Ollama and Piper directly, which keeps each component replaceable.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[whisper.cpp on GitHub](https://github.com/ggml-org/whisper.cpp) — STT component source, MIT licence and memory table (read on 23 December 2026).',
          '[faster-whisper on GitHub](https://github.com/SYSTRAN/faster-whisper) — Python STT alternative with a Silero VAD filter that skips audio without speech (read on 23 December 2026).',
          '[Gemma 4 in the Ollama library](https://ollama.com/library/gemma4) — download sizes and context windows (read on 23 December 2026).',
          '[Gemma 4 E4B model card on Hugging Face](https://huggingface.co/google/gemma-4-E4B-it) — licence, parameters and input types.',
          '[Qwen3-VL in the Ollama library](https://ollama.com/library/qwen3-vl) and [Qwen3-VL 8B model card](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — sizes, licence and OCR languages.',
          '[Qwen3 in the Ollama library](https://ollama.com/library/qwen3) and [Qwen3 8B model card](https://huggingface.co/Qwen/Qwen3-8B) — size, licence and thinking mode.',
          '[Ollama documentation](https://docs.ollama.com/faq) — keep_alive and unloading models; [thinking mode](https://docs.ollama.com/capabilities/thinking).',
          '[Piper TTS (piper1-gpl) on GitHub](https://github.com/OHF-Voice/piper1-gpl) — TTS component, [command-line interface](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md), [HTTP server](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md) and [voice list](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md); the archived original [rhasspy/piper](https://github.com/rhasspy/piper) carries an MIT licence (read on 23 December 2026).',
          '[Coqui TTS on GitHub](https://github.com/coqui-ai/TTS) — Alternative TTS with voice cloning support.',
          '[OpenAI API pricing](https://developers.openai.com/api/docs/pricing) — GPT-5.5 and realtime model list prices (read on 23 December 2026).',
          '[Apple Support: Mac mini power consumption](https://support.apple.com/en-us/103253) and [MacBook Pro specifications](https://www.apple.com/macbook-pro/specs/) — idle and maximum power, memory options.',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-family/) and [RTX 4090](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/) — total graphics power.',
          '[U.S. Energy Information Administration: Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — average residential electricity price.',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — multimodal injection risk.',
          '[Ring protect plans](https://ring.com/protect-plans) — where Ring stores motion-event videos.',
          '[Edge AI Engineering: Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — voice and image pipeline on a Raspberry Pi; audio input support in Ollama versus llama.cpp.',
          '[LocalAI on GitHub](https://github.com/mudler/LocalAI) — all-in-one local API server (MIT licence).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Local Speech-to-Text 2026: Whisper.cpp vs faster-whisper](/power-local-llm/local-whisper-stt-comparison) — STT component deep dive.',
          '[Local Vision Models 2026: LLaVA, Llama 3.2 Vision, and Ollama](/power-local-llm/local-vision-models-llava-ollama-2026) — Vision component deep dive.',
          '[Local TTS and Voice Cloning 2026](/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTS component deep dive.',
          '[Build a Fully Offline Voice Assistant in 2026](/power-local-llm/build-local-voice-assistant-2026) — The voice-only version (simpler, voice + LLM + TTS without vision).',
          '[Local LLM Hardware Guide](/local-llms/local-llm-hardware-guide) — Hardware selection for multi-model pipelines.',
          '[LLM Quantization Explained](/local-llms/llm-quantization-explained) — Fitting multiple models into limited VRAM via quantization.',
          '[pyVideoTrans Review](/power-local-llm/pyvideotrans-review) — a ready-made pipeline that chains speech recognition, subtitle translation, text-to-speech and video merging, with local or cloud engines; PromptQuorum has not tested it.',
        ],
      },
    },
  },

  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-de.webp',
    title: 'Lokale multimodale KI-Pipeline 2026: Sprache, Bild und Text offline kombinieren',
    seoTitle: 'Lokale multimodale Pipeline 2026: Sprache, Bild, Text',
    intro:
      'Eine lokale multimodale KI-Pipeline kombiniert separate, spezialisierte Modelle für jede Modalität — whisper.cpp für Spracheingabe, Gemma 4 E4B oder Qwen3-VL für Bildverständnis, ein Ollama-LLM für Textreasoning und Piper TTS für Sprachausgabe — zu einem System, das nach dem Download der Modelle offline laufen kann. Es ist eine On-Device-Alternative zu Cloud-Modellen mit Bild-, Sprach- und Textverarbeitung wie OpenAI GPT-4V und GPT-5.5: Kein einzelnes Modell versteht alles, aber der Orchestrator leitet jeden Eingabetyp an das passende Modell weiter und führt die Ausgaben zusammen. Dieser Leitfaden zeigt, wie Sie eine lokale multimodale Pipeline aus diesen Open-Source-Komponenten aufbauen — mit Architektur, Komponenten-Stack, Hardware-Stufen, fünf Anwendungsfällen und einem asynchronen Python-Orchestrator, der Sprach- und Bildeingaben parallel verarbeitet.',
    metaDescription:
      'On-Device-Alternative zu GPT-4V 2026 aufbauen: whisper.cpp, Gemma 4, Qwen3-VL, Ollama und Piper TTS, mit Modellgrößen, Hardware-Stufen und Python-Code.',
    twitterDescription:
      'Lokale multimodale KI 2026: eine GPT-4V-ähnliche Alternative auf eigener Hardware. Whisper STT + Gemma 4 / Qwen3-VL Vision + Ollama LLM + Piper TTS, mit Modellgrößen, Hardware-Stufen und Python-Code.',
    leadAnswerBlock:
      '**Gelistete Modellgrößen summieren sich auf etwa 10 GB mit Qwen3-VL 8B allein, mit getrennten Modellen auf etwa 16 GB oder mehr (Herstellerangaben, gelesen am 23. Dezember 2026).** PromptQuorum hat das nicht gemessen.',
    readTime: '18 Min. Lesezeit',
    educationalLevel: 'Advanced',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Eine lokale multimodale Pipeline besteht aus vier getrennten, gemeinsam orchestrierten Modellen — nicht aus einem Einzelmodell wie GPT-5.5.** whisper.cpp verarbeitet Sprache, ein VLM (Gemma 4 E4B oder Qwen3-VL) Bilder, ein LLM das Textreasoning und Piper die Sprachausgabe. Der Orchestrator leitet Eingaben an das richtige Modell weiter und führt die Ausgaben zusammen.',
          '**Qwen3-VL 8B kann VLM und Text-LLM zugleich sein.** Es nimmt Text und Bilder in einem Modell entgegen und senkt die summierten Modellgrößen von etwa 16 GB oder mehr (getrennte Modelle) auf etwa 10 GB (Whisper large 3,9 GB + Qwen3-VL 8B 6,2 GB). Laut Modellkarte von Qwen gilt „Text Understanding on par with pure LLMs“; PromptQuorum hat es nicht mit Qwen3 8B verglichen.',
          '**Hardware nach den angegebenen Größen:** Eine 12-GB-GPU (RTX 3060 oder RTX 4070) passt zum Ein-Modell-Aufbau; getrennte Modelle (etwa 16 GB oder mehr) brauchen eine 24-GB-GPU wie die RTX 4090 oder einen Apple-Silicon-Mac mit ausreichend Unified Memory. Der Kontextspeicher kommt hinzu.',
          '**Fünf praktische Anwendungsfälle rechtfertigen den Aufwand:** sprachgesteuerte Dokumentenanalyse, visuelle Fragen und Antworten mit Spracheingabe, Meeting-Transkription mit Folienanalyse, lokale Screenreader-Werkzeuge zur Barrierefreiheit und lokale Analyse von Überwachungskameras.',
          '**Asynchrone Orchestrierung kann die Wartezeit verkürzen.** STT und Bildanalyse laufen parallel, wenn Audio und Bild vorliegen — das Text-LLM wartet auf beide und erzeugt dann eine gemeinsame Antwort.',
          '**Das Streaming der LLM-Ausgabe an TTS kann die wahrgenommene Wartezeit verkürzen.** Die Audioausgabe beginnt mit dem ersten fertigen Satz, während das LLM den Rest noch schreibt.',
          '**Das ist nicht GPT-5.5.** Getrennte Modelle erzeugen „Nähte“: Die Beschreibung des Vision-Modells geht als Text an das LLM, wobei etwas modalitätsübergreifendes Reasoning verloren geht. Bei komplexen multimodalen Aufgaben kann die Qualität unter großen Cloud-Modellen liegen, bei strukturierten Dokumenten und klaren Fotos aber ausreichen; prüfen Sie das an Ihrem eigenen Material.',
          '**Sprache einstellen.** whisper-cli nutzt Englisch, solange nichts anderes angegeben ist (-l en ist der Standard); übergeben Sie -l de, -l ja oder -l ko (oder -l auto), nehmen Sie ein mehrsprachiges Modell wie ggml-small.bin statt einer .en-Datei und wählen Sie eine Piper-Stimme in derselben Sprache.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Kurzfakten',
        items: [
          '**Summierte Größen, getrennte Modelle (ungefähr):** etwa 16 GB oder mehr — Whisper large 3,9 GB (Speichertabelle in der whisper.cpp-README) + Gemma 4 E4B 6,6–9,5 GB (Spanne, die Ollama für den Tag gemma4:e4b listet; mit 9,5 GB liegt die Summe bei etwa 19 GB) + Qwen3 8B 5,2 GB (Download-Größen der Ollama-Bibliothek, gelesen am 23. Dezember 2026), ohne Kontextspeicher. Piper läuft auf der CPU. PromptQuorum hat den VRAM nicht gemessen.',
          '**Vereinfachter Stack (ungefähr):** etwa 10 GB — Whisper large 3,9 GB + Qwen3-VL 8B 6,2 GB (etwa 7 GB mit Whisper small bei 0,85 GB). Ein Vision-Modell übernimmt Bildverständnis und Textreasoning.',
          '**Sprach-Latenz (grobe Schätzung, nicht von PromptQuorum gemessen; Whisper small, RTX 4070):** ~200–500 ms STT, 500–1.500 ms bis zum ersten LLM-Token.',
          '**Latenz der Bildverarbeitung (grobe Schätzung; Gemma 4 E4B, RTX 4070):** ~2–5 Sekunden pro Bild, je nach Auflösung und Prompt.',
          '**Kein Echtzeit-Video:** Die VLMs in diesem Leitfaden verarbeiten Einzelbilder, keine fortlaufenden Videostreams. Für Video extrahieren Sie Frames mit 1 FPS und verarbeiten jeden einzeln (die Modellkarte von Gemma 4 beschreibt Video-Eingabe als Frame-Folgen).',
          '**Dieselbe Ollama-Instanz für VLM + LLM:** Ollama kann Qwen3-VL als Vision- und als Textmodell bereitstellen und so Speicher sparen.',
          '**Native Audio-Eingabe ist bei manchen Modellen möglich:** Die Modellkarte von Gemma 4 E4B (Hugging Face) nennt Text-, Bild- und Audio-Eingabe, die Ollama-Bibliothek nennt für die gemma4-Tags Text- und Bild-Eingabe (gelesen am 23. Dezember 2026). PromptQuorum hat die Audio-Eingabe nicht getestet, daher bleibt whisper.cpp in diesem Leitfaden für die Sprache zuständig.',
          '**Lizenzen (gelesen am 23. Dezember 2026; weitere in diesem Leitfaden genannte Komponenten haben eigene Lizenzen):** whisper.cpp MIT (GitHub), Gemma 4 E4B Apache 2.0 (Modellkarte auf Hugging Face), Qwen3 8B und Qwen3-VL 8B Apache 2.0 (Modellkarten auf Hugging Face), Piper GPL-3.0. Das ursprüngliche Repository rhasspy/piper (MIT-Lizenz) ist auf GitHub archiviert; die Entwicklung läuft in OHF-Voice/piper1-gpl weiter (neueste Version v1.9.2, veröffentlicht am 15. Dezember 2026), das unter GPL-3.0 steht — prüfen Sie diese Lizenz und die Lizenz jeder Piper-Stimme, bevor Sie Piper in einem Closed-Source-Produkt ausliefern.',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: 'Was ist eine multimodale KI-Pipeline?',
        content: 'Ein multimodales KI-System nimmt mehrere Eingabetypen (Sprache, Bilder, Text) entgegen und erzeugt mehrere Ausgabetypen (Text, Sprache). Cloud-Anbieter wie OpenAI bieten gehostete multimodale Modelle an; auf der Preisseite von OpenAI (gelesen am 23. Dezember 2026) stehen Textmodelle wie GPT-5.5 neben separaten Realtime-Modellen, die Audio und Bilder verarbeiten.',
        items: [
          '**Cloud-Ansatz (gehostetes multimodales Modell):** Ein vom Anbieter betriebenes Modell nimmt mehrere Eingabetypen in einer Anfrage entgegen; das modalitätsübergreifende Reasoning findet im Modell statt, und Ihre Daten gehen an den Anbieter.',
          '**Lokaler Ansatz (dieser Leitfaden):** Getrennte, spezialisierte Modelle für jede Modalität, verbunden durch einen Orchestrator. Modularer und möglicherweise günstiger im Betrieb, erzeugt aber „Nähte“ — die Ausgabe des Vision-Modells wird zu Text serialisiert, bevor sie das LLM erreicht.',
          '**Warum lokal aufbauen:** Datenschutz (medizinische Bilder, interne Dokumente und vertrauliche Screenshots bleiben auf Ihrem Rechner, sofern keine Komponente sie weiterleitet), keine Gebühren pro Anfrage, Offline-Nutzung nach dem Modell-Download, Anpassbarkeit (jede Komponente ist austauschbar).',
          '**Modularer Vorteil:** Sie können jede Komponente einzeln aktualisieren. Erscheint ein besseres lokales STT-Modell, ersetzen Sie nur die STT-Schicht; erscheint ein besseres VLM, tauschen Sie nur das Vision-Modell — der Rest der Pipeline bleibt unverändert.',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: 'Kosten: Lokale Pipeline vs. Cloud-API-Preise',
        content: 'Eine lokale Pipeline hat keine Gebühr pro Token; ihre Kosten sind die Hardware, die Sie kaufen, und der Strom, den sie verbraucht. Ob sich das lohnt, hängt von Ihrem Anfragevolumen, dem Cloud-Modell, das Sie sonst nutzen würden, und dem Hardwarepreis ab.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Eine lokale Pipeline hat keine Gebühr pro Token, während OpenAI GPT-5.5 mit 5,00 $ pro 1 Mio. Eingabe-Tokens und 30,00 $ pro 1 Mio. Ausgabe-Tokens listet (gelesen am 23. Dezember 2026) — das sind etwa 42 $ im Monat bei 3.000 Anfragen mit je 1.000 Eingabe- und 300 Ausgabe-Tokens.' },
        ],
        columns: ['Posten', 'OpenAI-Listenpreis', 'Lokal'],
        rows: [
          { 'Posten': 'GPT-5.5 Text-Tokens', 'OpenAI-Listenpreis': '5,00 $ Eingabe / 30,00 $ Ausgabe pro 1 Mio.', 'Lokal': 'Keine Gebühr pro Token' },
          { 'Posten': 'gpt-realtime-2.1 Audio', 'OpenAI-Listenpreis': '32,00 $ Eingabe / 64,00 $ Ausgabe pro 1 Mio.', 'Lokal': 'whisper.cpp + Piper: keine Gebühr pro Token' },
          { 'Posten': 'gpt-realtime-2.1 Bild-Eingabe', 'OpenAI-Listenpreis': '5,00 $ pro 1 Mio. Tokens', 'Lokal': 'VLM auf Ihrer GPU: keine Gebühr pro Token' },
          { 'Posten': 'Beispiel: 3.000 Textanfragen', 'OpenAI-Listenpreis': 'Etwa 42 $ pro Monat (GPT-5.5)', 'Lokal': 'Hardware + Strom' },
        ],
        note: 'Die Preise sind die Listenpreise von OpenAI pro 1 Million Tokens (Standardstufe, kurzer Kontext) von der Preisseite, gelesen am 23. Dezember 2026. Das Beispiel nimmt 100 Anfragen pro Tag über 30 Tage mit je 1.000 Eingabe- und 300 Ausgabe-Tokens an: 3 Millionen Eingabe-Tokens zu 5,00 $ plus 0,9 Millionen Ausgabe-Tokens zu 30,00 $ ergeben 42 $. Die Token-Zahlen sind eine Annahme von PromptQuorum, keine Messung; Audio- und Bild-Tokens, andere Anbieter und neuere OpenAI-Modelle werden anders berechnet. PromptQuorum hat für diesen Leitfaden keine Hardwarepreise recherchiert.',
      },
      architecture: {
        id: 'architecture',
        title: 'Architekturübersicht',
        content: 'Die lokale multimodale Pipeline verwendet ein Router-Orchestrator-Muster: Eingaben werden an der Grenze typisiert, an das entsprechende Modell weitergeleitet, und die Ausgaben werden vom Orchestrator kombiniert, bevor die endgültige Antwort generiert wird.',
        items: [
          '**Eingabetypen:** Mikrofon-Audio (Sprache), Kamera- oder Dateibild (Vision), Tastatur-Text (Text).',
          '**Router-Logik:** Eingabetyp an der Grenze erkennen. Audio → STT-Modell. Bild → VLM. Text → direkt zum LLM. Wenn Audio und Bild gemeinsam eintreffen, parallel verarbeiten und kombinieren.',
          '**Modell-Registry:** Jeder Eingabetyp wird einer Handler-Funktion zugeordnet, die das entsprechende Modell aufruft und eine Textbeschreibung/Transkript zurückgibt.',
          '**Orchestrator:** Sammelt alle Modellausgaben, kombiniert sie zu einem einzelnen Prompt für das Text-LLM, erhält die LLM-Antwort und leitet sie zur Sprachausgabe an TTS oder als Text auf den Bildschirm weiter.',
          '**Ausgabetypen:** Sprachantwort (Piper TTS), Text auf dem Bildschirm oder strukturierte Daten (JSON) zur Integration mit anderen Systemen.',
          '**Parallele Verarbeitung:** STT und VLM können gleichzeitig laufen — bei einer Sprachfrage zu einem Bild werden beide parallel verarbeitet, sodass die Wartezeit ungefähr der des langsameren Schritts entspricht statt der Summe beider.',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: 'Der Component-Stack',
        content: 'Vollständiger Stack mit gelisteten Modellgrößen und der Rolle jeder Komponente.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Nach den am 23. Dezember 2026 gelesenen Größen summiert sich der Stack mit getrennten Modellen auf etwa 16 GB oder mehr: Whisper large (3,9 GB) + Gemma 4 E4B (6,6–9,5 GB) + Qwen3 8B (5,2 GB); Piper TTS läuft auf der CPU.' },
          { type: 'plain-terms', text: 'Die summierte Größe sinkt auf etwa 10 GB, wenn Sie Qwen3-VL 8B (6,2 GB) als Vision- und Textmodell zugleich nutzen — es verarbeitet Fotos und Unterhaltung in einem Modell, während Whisper weiter die Sprache und Piper die Sprachausgabe übernimmt.' },
        ],
        columns: ['Schicht', 'Tool', 'Modell', 'Gelistete Größe', 'Rolle'],
        rows: [
          { 'Schicht': 'STT', 'Tool': 'whisper.cpp', 'Modell': 'Whisper large-v3', 'Gelistete Größe': '3,9 GB', 'Rolle': 'Sprache → Texttranskript' },
          { 'Schicht': 'Vision', 'Tool': 'Ollama', 'Modell': 'Gemma 4 E4B', 'Gelistete Größe': '6,6–9,5 GB', 'Rolle': 'Bild → Textbeschreibung' },
          { 'Schicht': 'Reasoning', 'Tool': 'Ollama', 'Modell': 'Qwen3 8B Q4', 'Gelistete Größe': '5,2 GB', 'Rolle': 'Text → Textantwort' },
          { 'Schicht': 'TTS', 'Tool': 'Piper', 'Modell': 'en_US-lessac-medium', 'Gelistete Größe': 'Nur CPU', 'Rolle': 'Text → Sprachausgabe' },
          { 'Schicht': 'Gesamt (getrennte Modelle)', 'Tool': '', 'Modell': '', 'Gelistete Größe': '~16 GB oder mehr', 'Rolle': 'Vollständige Pipeline' },
        ],
        note: 'Größen aus der Speichertabelle der whisper.cpp-README und den Download-Größen der Ollama-Bibliothek, gelesen am 23. Dezember 2026. Es sind vom Hersteller gelistete Größen, die addiert wurden, kein gemessener VRAM; PromptQuorum hat den VRAM nicht gemessen. Die Spanne für Gemma 4 E4B (6,6–9,5 GB) ist die Spanne, die Ollama für den Tag gemma4:e4b listet; die Gesamtsumme nutzt den 6,6-GB-Build als untere Grenze.',
        callouts: [
          { type: 'tip', text: 'Nutzen Sie Qwen3-VL 8B statt getrenntem Gemma 4 E4B + Qwen3 8B, um die summierte Größe auf etwa 10 GB zu senken. Qwen3-VL übernimmt Bildbeschreibung und Textreasoning in einem Modell, ein separates VLM entfällt.' },
          { type: 'tip', text: 'Alternatives VLM: [Qwen3-VL 8B](/de/power-local-llm/local-vision-models-llava-ollama-2026) (6,2 GB Download bei Ollama) — laut Modellkarte von Qwen mit OCR für 32 Sprachen; vergleichen Sie es mit Gemma 4 E4B an Ihren eigenen Dokumenten. Einen Versuch wert bei chinesischen, japanischen oder koreanischen Dokumenten.' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: 'Hardware-Tiers für Multimodal',
        content: 'Fünf Hardware-Konfigurationen, nach Leistungsfähigkeit und Speicher geordnet. Die Spalte „Kann ausführen“ wendet die am 23. Dezember 2026 gelesenen Modellgrößen an (siehe Kurzfakten); PromptQuorum hat diese Konfigurationen nicht getestet.',
        columns: ['Stufe', 'GPU', 'RAM', 'Kann ausführen'],
        rows: [
          { 'Stufe': 'Einsteiger', 'GPU': 'RTX 3060 12 GB', 'RAM': '16 GB', 'Kann ausführen': 'Whisper small + Qwen3-VL 8B (etwa 7 GB)' },
          { 'Stufe': 'Mittel', 'GPU': 'RTX 4070 12 GB', 'RAM': '32 GB', 'Kann ausführen': 'Whisper large + Qwen3-VL 8B (etwa 10 GB)' },
          { 'Stufe': 'Hoch', 'GPU': 'RTX 4090 24 GB', 'RAM': '64 GB', 'Kann ausführen': 'Getrennter Stack (etwa 16 GB oder mehr)' },
          { 'Stufe': 'Apple Mittel', 'GPU': 'M5 Pro', 'RAM': '48 GB Unified', 'Kann ausführen': 'Whisper large + Qwen3-VL 8B + Qwen3 8B (etwa 15 GB)' },
          { 'Stufe': 'Apple Hoch', 'GPU': 'M5 Max', 'RAM': '128 GB Unified', 'Kann ausführen': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: 'Die Größen stammen aus der Speichertabelle der whisper.cpp-README und den Download-Größen der Ollama-Bibliothek (gelesen am 23. Dezember 2026); sie sind kein gemessener VRAM, und Kontextspeicher, Betriebssystem und andere Apps kommen hinzu. Auf der Stufe „Mittel“ passen getrennte Modelle (Gemma 4 E4B + Qwen3 8B, etwa 16 GB oder mehr) nur durch Ein- und Auslagern; auf „Hoch“ passen alternativ Gemma 4 12B (7,7–8,0 GB Download) + Qwen3 8B + Whisper large; bei „Apple Mittel“ brauchen macOS und andere Apps ebenfalls Speicher; bei „Apple Hoch“ liegt Gemma 4 31B bei 19–20 GB Download, nach den angegebenen Größen mit reichlich Reserve. Apple nennt den M5 Pro mit 24, 48 oder 64 GB und den M5 Max mit bis zu 128 GB Unified Memory (apple.com, MacBook-Pro-Spezifikationen, gelesen am 23. Dezember 2026).',
        callouts: [
          { type: 'tip', text: 'Ein M5 Max mit 128 GB Unified Memory hat nach den angegebenen Größen Platz für Whisper large (3,9 GB), Gemma 4 31B (19–20 GB Download) und Piper gleichzeitig; PromptQuorum hat das nicht getestet.' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: 'Use Case 1: Sprachgesteuerter Dokumenten-Analysator',
        content: '**Sprechen Sie eine Frage zu einem Dokumentenbild aus; die Pipeline transkribiert Ihre Stimme, verarbeitet das Dokument visuell und liest die Antwort laut vor.**',
        items: [
          '**Beispiel:** Fotografieren Sie eine Rechnung und fragen Sie: „Wie hoch ist der fällige Gesamtbetrag und was ist die Zahlungsfrist?“',
          '**Pipeline:** Whisper transkribiert die Frage → Bild geht an Gemma 4 E4B oder Qwen3-VL → das VLM extrahiert Rechnungstext und Struktur → das LLM kombiniert Frage + VLM-Ausgabe → Piper liest die Antwort vor.',
          '**Prompt:** „Hier ist ein Bild: [VLM-Beschreibung]. Der Benutzer fragt: [Transkript]. Beantworten Sie die Frage anhand des Bildinhalts.“',
          '**Kandidaten-VLMs:** Qwen3-VL 8B oder Gemma 4 E4B für Rechnungs- und Dokument-OCR; vergleichen Sie sie an Ihren eigenen Rechnungen.',
          '**Datenschutzwert:** Arztunterlagen, Rechtsdokumente und Finanzauszüge werden auf Ihrem eigenen Rechner verarbeitet; ob Daten ihn verlassen, hängt von den Komponenten und Einstellungen ab, die Sie nutzen — prüfen Sie daher die Netzwerkaktivität.',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: 'Use Case 2: Visueller Q&A-Assistent',
        content: '**Richten Sie eine Kamera auf ein Objekt oder eine Szene, stellen Sie eine Frage verbal und erhalten Sie eine gesprochene Antwort.**',
        items: [
          '**Anwendungen:** Lagerbestand (ein Regal fotografieren und fragen „Wie viele Einheiten von SKU-4429 sind vorhanden?“), Vor-Ort-Inspektion (Maschinenschäden fotografieren und fragen, was zu sehen ist; eine KI-Antwort ist keine Sicherheitsbewertung — eine qualifizierte Person entscheidet, ob ein Betrieb sicher ist), Barrierefreiheit (Objekte für sehbeeinträchtigte Nutzer beschreiben).',
          '**Umsetzung:** Kamerabild aufnehmen (OpenCV `cv2.VideoCapture(0).read()`), als JPEG speichern und zusammen mit dem Whisper-Transkript an das VLM übergeben.',
          '**Kandidaten-Modelle:** Gemma 4 E4B oder Qwen3-VL 8B für allgemeines Objekt- und Szenenverständnis.',
          '**Latenz:** grob 3–6 Sekunden für Bildaufnahme + VLM + LLM + TTS auf einer RTX 4070 (grobe Schätzung, nicht von PromptQuorum gemessen). Mit einem kleineren VLM (Moondream 2 für einfache Objekterkennung) lässt sie sich senken.',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: 'Use Case 3: Meeting-Transkription + Folienanalyse',
        content: '**Führen Sie Whisper kontinuierlich während eines Meetings aus, um ein Transkript zu erstellen, während periodisch Folien-Screenshots für die VLM-Analyse aufgenommen werden. Am Ende werden Transkript + Folieninhalt für eine lokale Zusammenfassung kombiniert — sofern keine Komponente einen Cloud-Dienst nutzt.**',
        items: [
          '**STT:** Führen Sie faster-whisper auf Audio-Abschnitten aus, die Sie während des Meetings selbst sammeln; die Funktion transcribe liefert die Segmente als Generator. Sammeln Sie die Segmente in einem Transkriptpuffer.',
          '**Vision:** Sobald eine neue Folie erscheint (per Bildschirmaufnahme-Differenz erkannt), nehmen Sie einen Screenshot auf und übergeben ihn zur Beschreibung an Gemma 4 E4B.',
          '**Kombination:** Am Ende des Meetings (oder auf Abruf) übergeben Sie Transkript + Folienbeschreibungen an Qwen3 8B: „Fasse dieses Meeting zusammen und nenne die Aufgaben. Hier ist das Transkript: [...]. Hier sind die Folieninhalte: [...].“',
          '**Ausgabe:** vorgelesene Zusammenfassung (Piper TTS) + lokal gespeicherte Textdatei.',
          '**DSGVO-Wert:** Wird die Pipeline wie beschrieben ohne Cloud-Komponente betrieben, bleibt die Meeting-Verarbeitung auf Ihrem Rechner, und weder Audio noch Transkript oder Folien werden an einen Cloud-Dienst gesendet. Ob das die DSGVO-Anforderungen in rechtlichen, medizinischen oder betrieblichen Umgebungen erfüllt, hängt weiterhin von Rechtsgrundlage, Aufbewahrungsrichtlinie und weiteren Maßnahmen ab — sprechen Sie mit Ihrem Compliance-Team. Die Aufnahme von Personen in einer Besprechung erfordert zudem deren Einwilligung oder eine andere Rechtsgrundlage nach geltendem Recht.',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: 'Use Case 4: Lokales Zugänglichkeitstool',
        content: '**Eine lokale multimodale Pipeline kann als Screenreader und sprachgesteuerter UI-Assistent für Benutzer mit Seh- oder Motorikbeeinträchtigungen dienen — offline, sodass Bildschirminhalte nicht an einen Cloud-Zugänglichkeitsdienst gehen, solange keine Komponente nach außen verbindet.**',
        items: [
          '**Screenreader:** alle 2 Sekunden einen Screenshot aufnehmen → Gemma 4 E4B beschreibt den Bildschirminhalt → Piper liest ihn vor. Mit Sprachbefehlen (Whisper) steuern Sie, was als Nächstes beschrieben wird.',
          '**Sprachnavigation:** Whisper transkribiert Sprachbefehle → das LLM erkennt die Absicht → Tastatur- und Mausaktionen per pyautogui ausführen. Kein Internet erforderlich.',
          '**Datenschutzvorteil:** Menschen mit Behinderungen nutzen Zugänglichkeitswerkzeuge oft in sensiblen Zusammenhängen (Arztportale, Bankkonten). Ein lokales Werkzeug hält Bildschirminhalte auf Ihrem Rechner, solange keine seiner Komponenten Netzwerkverbindungen aufbaut (prüfen Sie das für Ihr Setup).',
          '**Einsatz bei schlechter Anbindung:** Die Pipeline kann nach dem Download der Modelle ohne Internetverbindung laufen, was in Krankenhäusern, Behörden und Gegenden mit eingeschränktem Internet wichtig sein kann.',
          '**Modellwahl für Barrierefreiheit:** Moondream 2 (1,7 GB Download bei Ollama, Kontextfenster von 2K Tokens) für leichtere Bildschirmbeschreibungen; Gemma 4 E4B (6,6 GB Download) für ausführlichere Beschreibungen. PromptQuorum hat die Geschwindigkeit nicht gemessen.',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: 'Use Case 5: Lokale Sicherheitskameraanalyse',
        content: '**Frames von einer IP-Kamera aufnehmen, Bewegungserkennung lokal durchführen und VLM-Analyse nur bei Bewegungserkennung auslösen — ohne Cloud-Kameradienste oder Drittanbieter-Videospeicherung.**',
        items: [
          '**Bildaufnahme:** Mit OpenCV alle 5–10 Sekunden ein Bild von einer IP-Kamera über RTSP holen (`cv2.VideoCapture("rtsp://camera-ip:554/stream")`). Bei USB-Kameras den Geräteindex 0 nutzen.',
          '**Bewegungserkennung:** Die Differenz aufeinanderfolgender Bilder mit `cv2.absdiff()` berechnen. Bilder unterhalb der Bewegungsschwelle überspringen — das vermeidet unnötige VLM-Aufrufe bei statischen, leeren Szenen.',
          '**VLM-Analyse:** Bei erkannter Bewegung das Bild an das VLM senden: „Beschreibe, was passiert. Ist eine Person zu sehen? Was tut sie?“',
          '**Alarmausgabe:** Deutet die Antwort auf eine Person oder Auffälligkeit hin, lösen Sie eine lokale Desktop-Benachrichtigung und eine Piper-TTS-Ansage aus („Person an der Haustür erkannt“). Kein Cloud-Benachrichtigungsdienst nötig.',
          '**Datenschutzvorteil:** Laut der Tarifseite von Ring (gelesen am 23. Dezember 2026) werden Bewegungsvideos der Türklingeln und Kameras bis zu 180 Tage in der Cloud gespeichert, und für diesen Verlauf ist ein Ring-Abo nötig ([ring.com](https://ring.com/protect-plans)). Dieses Setup hält Aufnahmen auf Ihrer Hardware, standardmäßig ohne Abo und ohne Videospeicherung bei Dritten. Das Filmen öffentlicher Bereiche, von Nachbarn oder Beschäftigten kann rechtswidrig sein (die Haushaltsausnahme der DSGVO greift hier in der Regel nicht); prüfen Sie daher zuerst das geltende Recht und die Kennzeichnungspflichten.',
          '**VLM-Wahl:** Moondream 2 (1,7 GB Download bei Ollama) für leichte Bildbeschreibungen oder Gemma 4 E4B (6,6 GB Download) für ausführlichere Szenenbeschreibungen; PromptQuorum hat die Geschwindigkeit pro Bild nicht gemessen.',
          '**Hardware-Hinweis:** Apple nennt für den Mac mini mit M6 4 W im Leerlauf und 70 W maximale Leistungsaufnahme (Apple Support, gelesen am 23. Dezember 2026); PromptQuorum hat die Leistungsaufnahme dieses Stacks nicht gemessen.',
        ],
        callouts: [
          { type: 'warning', text: 'Dies sind allgemeine Informationen, keine Rechtsberatung. Regeln zur Aufnahme von Personen, zu Kameras sowie zu Stimm- oder biometrischen Daten unterscheiden sich je nach Land (zum Beispiel DSGVO in der EU, BIPA in Illinois, APPI in Japan, PIPL in China, PIPA in Südkorea); prüfen Sie die Aufnahme- und Datenschutzregeln vor Ort und fragen Sie eine Rechtsanwältin, einen Rechtsanwalt oder Ihre Datenschutzbeauftragte bzw. Ihren Datenschutzbeauftragten. Nutzen Sie das Vision-Modell nicht, um namentlich benannte Personen anhand von Gesicht oder Stimme zu identifizieren, wenn keine Rechtsgrundlage besteht (Art. 9 DSGVO erfasst biometrische Daten, die verarbeitet werden, um eine Person eindeutig zu identifizieren).' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'Den Python-Orchestrator aufbauen',
        content: 'Ein asynchroner Python-Orchestrator leitet Eingaben an das richtige Modell weiter und führt die Ausgaben zusammen. Mit asyncio laufen STT und Bildverarbeitung parallel. Die Befehle folgen der Dokumentation von whisper.cpp und Piper, gelesen am 23. Dezember 2026; PromptQuorum hat dieses Skript im Rahmen dieser Rezension nicht ausgeführt. Das Skript löscht jede temporäre Aufnahme und jede Piper-Audiodatei nach der Nutzung; ergänzen Sie eigene Aufbewahrungsregeln, falls Sie Transkripte protokollieren. Die Schleife nimmt das Mikrofon fortlaufend in 5-Sekunden-Fenstern auf: Informieren Sie Anwesende, bevor Sie sie starten.',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: 'Performance-Optimierung',
        content: 'Wichtige Optimierungen zur Verkürzung der Wartezeit beim vollständigen multimodalen Stack. Zeitangaben in diesem Leitfaden sind grobe Schätzungen, keine Messungen von PromptQuorum:',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Die zwei größten Optimierungen: (1) STT und VLM mit asyncio parallel ausführen, wenn Audio und Bild vorliegen, und (2) die LLM-Ausgabe satzweise an TTS streamen, damit die Audioausgabe beginnt, bevor das LLM fertig ist.' },
          { type: 'plain-terms', text: 'Mit Beispielzahlen (keine Messungen): Ohne Parallelität ergibt sich STT (0,5 s) → VLM (3 s) → LLM (1 s) → TTS (0,1 s) = 4,6 s. Mit parallelem STT + VLM wird es max(STT, VLM) (3 s) → LLM (1 s) → TTS (0,1 s) = 4,1 s. Mit Streaming-TTS hören Nutzer das Audio nach 3,5 s statt nach 4,6 s.' },
        ],
        items: [
          '**Paralleles STT + VLM:** Mit `asyncio.gather(transcribe_audio(), describe_image())` laufen beide gleichzeitig; die Ersparnis beträgt höchstens die Dauer des kürzeren Schritts.',
          '**Modelle warm halten:** Ollama hält ein Modell standardmäßig 5 Minuten nach der letzten Anfrage geladen und lässt sich per keep_alive-Parameter oder Variable OLLAMA_KEEP_ALIVE anpassen (Ollama-FAQ, gelesen am 23. Dezember 2026). whisper.cpp im Stream-Modus bleibt geladen. Laden Sie Modelle nicht zwischen Anfragen neu.',
          '**LLM → TTS streamen:** Satzgrenzen (`.`, `!`, `?`) in der gestreamten LLM-Ausgabe erkennen. Jeden fertigen Satz an Piper übergeben, während das LLM weitergeneriert.',
          '**VRAM-Management:** Ist der VRAM knapp, entladen Sie das VLM nach der Bildverarbeitung mit einer Anfrage mit keep_alive 0 (oder `ollama stop <Modell>`), bevor das Text-LLM geladen wird (Ollama-FAQ). Jedes Auslagern kostet Ladezeit. Nutzen Sie dafür nicht den Delete-Endpunkt von Ollama: Er entfernt das Modell von der Festplatte.',
          '**Qwen3-VL als kombiniertes VLM + LLM nutzen:** erspart den Modellwechsel — ein Modell übernimmt Bildbeschreibung und Textreasoning. Laut Modellkarte von Qwen gilt „Text Understanding on par with pure LLMs“; vergleichen Sie es an Ihren eigenen Prompts mit Qwen3 8B.',
          '**Piper geladen halten:** Die Piper-Kommandozeile lädt das Stimmmodell bei jedem Aufruf neu, was die Piper-Dokumentation für wiederholte Nutzung als langsam bezeichnet; sie empfiehlt stattdessen den HTTP-Server (python3 -m piper_tts.http_server -m en_US-lessac-medium, Port 5000). Übergeben Sie ihm jeden fertigen Satz, während das LLM generiert.',
          '**Bis zur Stille aufnehmen:** Ein festes Aufnahmefenster kann einen Satz abschneiden oder Leerlauf erzeugen. Nehmen Sie stattdessen auf, bis das Signal kurz still bleibt, etwa mit dem Filter silencedetect in ffmpeg oder einer Bibliothek zur Sprachaktivitätserkennung, und beantworten Sie ein leeres Transkript nicht.',
          '**Sprache einstellen:** whisper-cli nutzt standardmäßig Englisch (-l en); übergeben Sie -l de, -l ja, -l ko oder -l auto und verwenden Sie eine mehrsprachige Modelldatei (ggml-small.bin, nicht ggml-small.en.bin). whisper-cli akzeptiert außerdem --prompt mit einem Anfangs-Prompt, den Sie mit Fachbegriffen füllen können. Wählen Sie eine Piper-Stimme in der Antwortsprache.',
          '**Modellausgabe vor dem Sprechen bereinigen:** Markdown-Zeichen klingen vorgelesen seltsam; bitten Sie das LLM um einfache Sätze und entfernen Sie übrig gebliebene Symbole. Ollama liefert das Reasoning eines Denkmodells in einem separaten Feld, und der Parameter think mit dem Wert false fordert keine Denkausgabe an, was die Wartezeit bis zum ersten gesprochenen Wort verkürzen kann (Ollama-Dokumentation, gelesen am 23. Dezember 2026).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Einschränkungen',
        content: '**Eine lokale multimodale Pipeline ist kein einzelnes Cloud-Spitzenmodell wie GPT-5.5.** Wer die Lücken kennt, kann sie gezielt umgehen.',
        items: [
          '**Modalitätsnähte:** Die Vision-Ausgabe wird zu Text serialisiert, bevor sie das Text-LLM erreicht. Das LLM kann nicht direkt über Bildmerkmale nachdenken — es denkt über eine Textbeschreibung des Bildes nach. Das kostet Information bei Aufgaben, die feines visuelles Reasoning verlangen.',
          '**Kein Echtzeit-Video:** Die hier genutzten lokalen VLMs verarbeiten Einzelbilder, kein fortlaufendes Video. Bei Video extrahieren Sie Frames mit 0,5–2 FPS und verarbeiten sie nacheinander; die Frage „Was ist in den letzten 5 Sekunden dieses Videos passiert?“ kann der Aufbau daher nicht beantworten.',
          '**Qualitätslücke beim VLM:** Bei komplexen Infografiken, Handschrift, mehrdeutigen Szenen und Aufgaben mit breitem Weltwissen können lokale Vision-Modelle (Gemma 4 E4B, Qwen3-VL 8B) weniger genau sein als große Cloud-Modelle. PromptQuorum hat sie nicht gebenchmarkt; testen Sie an Ihren eigenen Bildern.',
          '**VRAM-Druck:** Getrennte Modelle gleichzeitig auf einer GPU zu betreiben, erfordert sorgfältiges Speichermanagement. Der Stack mit getrennten Modellen (etwa 16 GB nach angegebenen Größen) passt nicht auf eine 12-GB-GPU, und ein Modell, das nicht passt, kann mit einem Out-of-Memory-Fehler (OOM) scheitern.',
          '**Latenz gegenüber der Cloud:** Eine lokale Pipeline verkettet mehrere Modellaufrufe auf Ihrer eigenen Hardware, während eine Cloud-API sie auf den Servern des Anbieters erledigt. PromptQuorum hat keines von beidem gebenchmarkt; messen Sie beides mit Ihren eigenen Eingaben.',
          '**Konsistenz:** Lokale Modelle können sowohl bei Bildbeschreibungen als auch bei LLM-Antworten halluzinieren; prüfen Sie Ausgaben, auf die es ankommt.',
          '**Nicht vertrauenswürdige Bild- und Audioinhalte:** OWASP führt multimodale Prompt Injection — eine im Bild versteckte Anweisung neben harmlosem Text — unter LLM01:2025 Prompt Injection (gelesen am 23. Dezember 2026). Text in einem Foto oder Screenshot erreicht das LLM als Teil der Bildbeschreibung; lassen Sie die Pipeline daraus keine Befehle ohne Bestätigungsschritt ausführen (etwa die pyautogui-Aktionen in Anwendungsfall 4).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Welche GPT-4V-Alternativen laufen vollständig auf dem eigenen Gerät?',
            a: 'Offene Vision-Sprachmodelle über Ollama können OpenAI GPT-4V auf eigener Hardware ersetzen: Qwen3-VL 8B (6,2 GB Download, 256K Kontext) und Gemma 4 E4B (6,6–9,5 GB, 128K Kontext) auf GPUs mit 8–12 GB sowie Gemma 4 31B (19–20 GB) oder Qwen3-VL 32B (21 GB) auf 24-GB-Karten oder Apple Silicon mit 32 GB+ Unified Memory (Größen aus der Ollama-Bibliothek, gelesen am 23. Dezember 2026). Sie verarbeiten Bild und Text in einer Anfrage, ganz ohne Cloud-API. Bei komplexen Infografiken, Handschrift oder Aufgaben mit breitem Weltwissen kann die Genauigkeit unter großen Cloud-Modellen liegen — testen Sie mit eigenen Bildern. Für Spracheingabe und -ausgabe ergänzen Sie whisper.cpp und Piper wie in diesem Leitfaden beschrieben.',
          },
          {
            q: 'Kann ich ein einzelnes Modell für Vision und Textreasoning nutzen?',
            a: 'Ja. Qwen3-VL 8B übernimmt Bildverständnis und Textreasoning in einem Modell — der getrennte Aufbau aus Gemma 4 E4B + Qwen3 8B entfällt. Nach den angegebenen Größen sinkt die Summe von etwa 16 GB auf etwa 10 GB (mit Whisper large), und ein Ollama-API-Aufruf entfällt. Laut Modellkarte von Qwen gilt „Text Understanding on par with pure LLMs“; PromptQuorum hat es nicht mit einem eigenständigen Qwen3 8B verglichen, testen Sie daher beide an Ihren eigenen Prompts.',
          },
          {
            q: 'Wie gehe ich in einer lokalen multimodalen Pipeline mit Video-Eingabe um?',
            a: 'Extrahieren Sie Frames aus dem Video mit OpenCV (`cv2.VideoCapture`) und verarbeiten Sie jeden Frame einzeln mit dem VLM. Bei 1 Minute Video mit 1 FPS ergeben sich 60 Frames; braucht jeder 2–5 Sekunden (grobe Schätzung, keine Messung von PromptQuorum), dauert die Analyse des ganzen Videos 2–5 Minuten. Für Echtzeit-Überwachung verarbeiten Sie nur alle 2–3 Sekunden einen Frame und überspringen statische Frames per Bewegungserkennung. Dieser Ansatz betrachtet Einzelbilder; Objekte oder zeitliche Abläufe über Frames hinweg verfolgt er von sich aus nicht.',
          },
          {
            q: 'Wie viel GPU-VRAM braucht der vollständige multimodale Stack mindestens?',
            a: 'Summiert man die am 23. Dezember 2026 gelesenen Größen, kommt ein Aufbau mit gemeinsamem VRAM (alle Modelle gleichzeitig geladen) aus Whisper large (3,9 GB), Gemma 4 E4B (6,6–9,5 GB) und Qwen3 8B (5,2 GB) auf etwa 16 GB oder mehr ohne Kontextspeicher (mit der 9,5-GB-Variante etwa 19 GB). Ersetzt Qwen3-VL 8B (6,2 GB) VLM und Text-LLM, sind Whisper large plus Qwen3-VL 8B etwa 10 GB, mit Whisper small etwa 7 GB. Auf einer 12-GB-GPU (RTX 4070) passt der kombinierte Ansatz; der Stack mit getrennten Modellen braucht eine 24-GB-GPU oder das Auslagern von Modellen. Auf einer 8-GB-GPU nutzen Sie ein kleineres Modell oder stärkere Quantisierung und wechseln zwischen Bild- und Textanfragen die Modelle. PromptQuorum hat den VRAM nicht gemessen.',
          },
          {
            q: 'Kann die multimodale Pipeline PDFs verarbeiten?',
            a: 'Nicht direkt — lokale VLMs nehmen Bilder entgegen, keine PDFs. Wandeln Sie PDF-Seiten zuerst mit pdf2image (`pip install pdf2image`) oder pypdfium2 (`pip install pypdfium2`) in Bilder um und geben Sie jede Seite einzeln an das VLM. Bei einem PDF mit 10 Seiten entstehen 10 Bildbeschreibungen, die Sie gemeinsam an das Text-LLM für Analyse oder Zusammenfassung übergeben. Das ist langsamer als native PDF-Unterstützung und kann bei strukturierten Dokumenten funktionieren; prüfen Sie die Ergebnisse an den Originalseiten.',
          },
          {
            q: 'Ist die lokale multimodale Pipeline DSGVO-konform für medizinische oder rechtliche Nutzung?',
            a: 'Eine lokale multimodale Pipeline ohne Netzwerkverkehr im Betrieb senkt das Risiko bei der Datenübermittlung, ob sie DSGVO-konform ist, hängt jedoch von Rechtsgrundlage, Datenschutz-Folgenabschätzung, Aufbewahrungsfristen und Verfahren bei Datenpannen ab – nicht nur vom Speicherort. Prüfen Sie mit Wireshark, dass der Pipeline-Prozess keine ausgehenden Pakete sendet. Speichert Ihr Orchestrator Gesprächsverläufe oder Bilddateien, unterliegen diese Speicher strengen Aufbewahrungs- und Zugriffsanforderungen; nutzen Sie flüchtigen Arbeitsspeicher oder verschlüsselten lokalen Speicher mit dokumentierten Fristen. Für medizinische oder rechtliche Nutzung ziehen Sie Ihre Rechts- und Compliance-Abteilung hinzu. Dies sind allgemeine Informationen und keine Rechtsberatung; prüfen Sie die Aufnahme- und Datenschutzregeln Ihres Landes.',
          },
          {
            q: 'Kann ich der multimodalen Pipeline eine Websuche hinzufügen?',
            a: 'Ja, aber eine Websuche sendet den Suchtext an den Suchdienst, die Pipeline ist dann nicht mehr vollständig offline. Fügen Sie zwischen Orchestrator und Text-LLM einen Suchschritt ein — mit einer Such-API Ihrer Wahl oder einem lokalen RAG-System (AnythingLLM, PrivateGPT) —, um Kontext vor dem Reasoning-Schritt zu holen. Das LLM argumentiert dann über Transkript + Bildbeschreibung + Suchergebnisse. Das verlängert die Wartezeit um die Suchdauer, erlaubt aber Fragen zu aktuellen Ereignissen neben der Bildanalyse.',
          },
          {
            q: 'Wie viel Strom verbraucht der vollständige multimodale Stack im Dauerbetrieb?',
            a: 'PromptQuorum hat diese Pipeline nicht gemessen; die folgenden Werte sind Grenzen aus veröffentlichten Angaben, gelesen am 23. Dezember 2026. Apple Support nennt für den Mac mini mit M6 4 W im Leerlauf und 70 W maximal, für den Mac mini mit M5 Pro (Konfiguration mit 64 GB) 6 W im Leerlauf und 145 W maximal. NVIDIA nennt eine Gesamtleistungsaufnahme der Grafikkarte von 200 W für die GeForce RTX 4070 und 450 W für die RTX 4090 (nur die Grafikkarte). Die US-Energiebehörde EIA meldet einen durchschnittlichen Haushaltspreis von 18,64 Cent pro kWh für Oktober 2026 (vorläufig). Über 730 Stunden (ein Monat) kosten 4 W im Dauerbetrieb im Leerlauf etwa 0,54 $ und 6 W etwa 0,82 $; ständige Höchstlast käme auf etwa 9,53 $ (70 W), 19,73 $ (145 W), 27,21 $ (200 W) oder 61,23 $ (450 W). Der tatsächliche Verbrauch liegt zwischen diesen Grenzen und hängt davon ab, wie oft die Pipeline läuft; Strompreise in Deutschland weichen vom US-Durchschnitt ab.',
          },
          {
            q: 'Kann ich die Pipeline mit japanischer, koreanischer oder deutscher Sprache nutzen?',
            a: 'Ja, mit passenden Einstellungen. whisper-cli nutzt standardmäßig Englisch; übergeben Sie daher -l ja, -l ko oder -l de (oder -l auto) und verwenden Sie eine mehrsprachige Modelldatei wie ggml-small.bin statt einer .en-Datei (Kommandozeilen-Quelltext von whisper.cpp, gelesen am 23. Dezember 2026). Die Stimmenliste von Piper enthält ja_JP-, ko_KR- und de_DE-Stimmen, zum Beispiel ja_JP-hi_fi_captain-medium, ko_KR-kss-medium und de_DE-thorsten-Stimmen (Piper VOICES.md und das Repository rhasspy/piper-voices auf Hugging Face, gelesen am 23. Dezember 2026). Die Modellkarte von Qwen3-VL 8B nennt OCR für 32 Sprachen. PromptQuorum hat die Erkennungsgenauigkeit in diesen Sprachen nicht getestet; probieren Sie eigene Aufnahmen aus.',
          },
          {
            q: 'Nimmt Gemma 4 Audio direkt entgegen, sodass ich Whisper weglassen kann?',
            a: 'Die Modellkarte von Gemma 4 E4B auf Hugging Face nennt Text-, Bild- und Audio-Eingabe mit Textausgabe, die Ollama-Bibliothek dagegen nur Text- und Bild-Eingabe für die gemma4-Tags (beides gelesen am 23. Dezember 2026). Das E-Book Edge AI Engineering (mjrovai.github.io, gelesen am 23. Dezember 2026) hält fest, dass Ollama auf dem Raspberry Pi noch keine Audio-Eingabe unterstützt, llama.cpp aber schon. PromptQuorum hat die Audio-Eingabe nicht getestet; ist Ollama Ihre Laufzeitumgebung, behalten Sie whisper.cpp für die Spracherkennung.',
          },
          {
            q: 'Gibt es eine Komplettlösung, statt die Teile selbst zu verbinden?',
            a: 'LocalAI ist ein Beispiel: Seine Repository-README (MIT-Lizenz, gelesen am 23. Dezember 2026) beschreibt eine API für Text, Vision, Sprache-zu-Text und Text-zu-Sprache mit mehr als 80 Backends. Es ist ein eigener Server, den Sie installieren und absichern müssen, und PromptQuorum hat ihn nicht getestet. Der Orchestrator in diesem Leitfaden ruft dagegen whisper.cpp, Ollama und Piper direkt auf, sodass jede Komponente austauschbar bleibt.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[whisper.cpp auf GitHub](https://github.com/ggml-org/whisper.cpp) — Quelle der STT-Komponente, MIT-Lizenz und Speichertabelle (gelesen am 23. Dezember 2026).',
          '[faster-whisper auf GitHub](https://github.com/SYSTRAN/faster-whisper) — Python-STT-Alternative mit einem Silero-VAD-Filter, der Abschnitte ohne Sprache überspringt (gelesen am 23. Dezember 2026).',
          '[Gemma 4 in der Ollama-Bibliothek](https://ollama.com/library/gemma4) — Download-Größen und Kontextfenster (gelesen am 23. Dezember 2026).',
          '[Modellkarte Gemma 4 E4B auf Hugging Face](https://huggingface.co/google/gemma-4-E4B-it) — Lizenz, Parameter und Eingabetypen.',
          '[Qwen3-VL in der Ollama-Bibliothek](https://ollama.com/library/qwen3-vl) und [Modellkarte Qwen3-VL 8B](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — Größen, Lizenz und OCR-Sprachen.',
          '[Qwen3 in der Ollama-Bibliothek](https://ollama.com/library/qwen3) und [Modellkarte Qwen3 8B](https://huggingface.co/Qwen/Qwen3-8B) — Größe, Lizenz und Denkmodus.',
          '[Ollama-Dokumentation](https://docs.ollama.com/faq) — keep_alive und Entladen von Modellen; [Denkmodus](https://docs.ollama.com/capabilities/thinking).',
          '[Piper TTS (piper1-gpl) auf GitHub](https://github.com/OHF-Voice/piper1-gpl) — TTS-Komponente, [Kommandozeile](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md), [HTTP-Server](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md) und [Stimmenliste](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md); das archivierte Original [rhasspy/piper](https://github.com/rhasspy/piper) steht unter MIT-Lizenz (gelesen am 23. Dezember 2026).',
          '[Coqui TTS auf GitHub](https://github.com/coqui-ai/TTS) — alternative TTS mit Unterstützung für Stimmklonen.',
          '[OpenAI API-Preise](https://developers.openai.com/api/docs/pricing) — Listenpreise für GPT-5.5 und Realtime-Modelle (gelesen am 23. Dezember 2026).',
          '[Apple Support: Leistungsaufnahme des Mac mini](https://support.apple.com/de-de/103253) und [MacBook-Pro-Spezifikationen](https://www.apple.com/de/macbook-pro/specs/) — Leerlauf- und Höchstleistung, Speicheroptionen.',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/de-de/geforce/graphics-cards/40-series/rtx-4070-family/) und [RTX 4090](https://www.nvidia.com/de-de/geforce/graphics-cards/40-series/rtx-4090/) — Gesamtleistungsaufnahme der Grafikkarte.',
          '[U.S. Energy Information Administration: Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — durchschnittlicher Strompreis für Haushalte.',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — Risiko multimodaler Prompt Injection.',
          '[Ring-Schutzpläne](https://ring.com/protect-plans) — wo Ring Bewegungsvideos speichert.',
          '[Edge AI Engineering: Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — Sprach- und Bild-Pipeline auf einem Raspberry Pi; Audio-Eingabe in Ollama im Vergleich zu llama.cpp.',
          '[LocalAI auf GitHub](https://github.com/mudler/LocalAI) — lokaler All-in-one-API-Server (MIT-Lizenz).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[Lokale Spracherkennung 2026: Whisper.cpp vs. faster-whisper](/de/power-local-llm/local-whisper-stt-comparison) — STT-Komponente im Detail.',
          '[Lokale Vision-Modelle 2026: LLaVA, Llama 3.2 Vision und Ollama](/de/power-local-llm/local-vision-models-llava-ollama-2026) — Vision-Komponente im Detail.',
          '[Lokales TTS und Voice Cloning 2026](/de/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTS-Komponente im Detail.',
          '[Vollständig offline: Sprachassistenten selbst entwickeln 2026](/de/power-local-llm/build-local-voice-assistant-2026) — Die reine Sprachversion (einfacher, ohne Vision).',
          '[Hardware-Guide für lokale LLMs](/de/local-llms/local-llm-hardware-guide) — Hardware-Auswahl für Multi-Modell-Pipelines.',
          '[LLM-Quantisierung erklärt](/de/local-llms/llm-quantization-explained) — Mehrere Modelle durch Quantisierung in begrenztem VRAM unterbringen.',
          '[pyVideoTrans Rezension](/de/power-local-llm/pyvideotrans-review) — eine fertige Pipeline, die Spracherkennung, Untertitelübersetzung, Text-zu-Sprache und Video-Zusammenführung verkettet, mit lokalen oder Cloud-Engines; PromptQuorum hat sie nicht getestet.',
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-fr.webp',
    title: 'Pipeline IA multimodale locale 2026 : combiner voix, vision et texte hors ligne',
    seoTitle: 'Pipeline multimodal local 2026 : voix, vision, texte',
    intro:
      'Un pipeline d\'IA multimodale locale combine des modèles spécialisés distincts pour chaque modalité — whisper.cpp pour l\'entrée vocale, Gemma 4 E4B ou Qwen3-VL pour la compréhension d\'images, un LLM Ollama pour le raisonnement textuel et Piper TTS pour la sortie vocale — orchestrés en un système qui peut fonctionner hors ligne une fois les modèles téléchargés. C\'est une alternative sur l\'appareil aux modèles multimodaux du cloud comme OpenAI GPT-4V et GPT-5.5 : aucun modèle unique ne comprend tout, mais l\'orchestrateur dirige chaque type d\'entrée vers le bon modèle et combine les sorties. Ce guide montre comment construire un pipeline multimodal local avec ces composants open source — architecture, pile de composants, niveaux de matériel, cinq cas d\'usage et un orchestrateur Python asynchrone qui traite en parallèle les entrées vocales et visuelles.',
    metaDescription:
      'Construire en 2026 une alternative locale à GPT-4V : whisper.cpp, Gemma 4, Qwen3-VL, Ollama et Piper TTS, avec tailles, niveaux de matériel et code Python.',
    twitterDescription:
      'IA multimodale locale en 2026 : une alternative de type GPT-4V sur votre propre matériel. Whisper STT + vision Gemma 4 / Qwen3-VL + LLM Ollama + Piper TTS, avec tailles de modèles, niveaux de matériel et code Python.',
    leadAnswerBlock:
      '**Les tailles de modèles listées s\'additionnent à environ 10 Go avec Qwen3-VL 8B comme modèle unique image et texte, ou à environ 16 Go ou plus avec des modèles séparés (tailles des éditeurs lues le 23 décembre 2026, sans contexte).** PromptQuorum n\'a pas mesuré la mémoire GPU.',
    readTime: '16 min de lecture',
    educationalLevel: 'Advanced',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Un pipeline multimodal local réunit quatre modèles distincts orchestrés ensemble — pas un modèle unique comme GPT-5.5.** whisper.cpp gère la voix, un VLM (Gemma 4 E4B ou Qwen3-VL) les images, un LLM le raisonnement textuel et Piper la sortie vocale. L\'orchestrateur dirige les entrées vers le bon modèle et combine les sorties.',
          '**Qwen3-VL 8B peut être à la fois le VLM et le LLM textuel.** Il accepte texte et images dans un seul modèle, ce qui ramène les tailles de modèles additionnées d\'environ 16 Go ou plus (modèles séparés) à environ 10 Go (Whisper large 3,9 Go + Qwen3-VL 8B 6,2 Go). La fiche du modèle de Qwen indique « Text Understanding on par with pure LLMs » ; PromptQuorum ne l\'a pas comparé à Qwen3 8B.',
          '**Matériel d\'après les tailles indiquées :** un GPU de 12 Go (RTX 3060 ou RTX 4070) convient à la configuration à modèle unique ; des modèles séparés (environ 16 Go ou plus) demandent un GPU de 24 Go comme la RTX 4090 ou un Mac Apple Silicon avec assez de mémoire unifiée. La mémoire de contexte s\'y ajoute.',
          '**Cinq cas d\'usage pratiques justifient la complexité :** analyse de documents par commande vocale, questions-réponses visuelles avec interaction vocale, transcription de réunions avec analyse des diapositives, outils locaux de lecture d\'écran pour l\'accessibilité et analyse locale de caméras de surveillance.',
          '**L\'orchestration asynchrone peut raccourcir l\'attente.** STT et vision peuvent tourner en parallèle quand l\'audio et l\'image sont disponibles — le LLM textuel attend les deux, puis génère une réponse combinée.',
          '**Diffuser la sortie du LLM vers le TTS peut réduire l\'attente perçue.** L\'audio démarre dès la première phrase terminée, pendant que le LLM écrit encore la suite.',
          '**Ce n\'est pas GPT-5.5.** Des modèles séparés créent des « coutures » : la description du modèle de vision passe en texte au LLM, ce qui perd une part du raisonnement entre modalités. Sur des tâches multimodales complexes, la qualité peut être inférieure à celle des grands modèles cloud, mais suffire pour des documents structurés et des photos nettes ; testez sur votre propre matériel.',
          '**Réglez la langue parlée.** whisper-cli utilise l\'anglais sauf indication contraire (-l en est la valeur par défaut) ; passez -l fr, -l ja ou -l ko (ou -l auto), utilisez un modèle multilingue comme ggml-small.bin plutôt qu\'un fichier .en et choisissez une voix Piper dans la même langue.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Faits rapides',
        items: [
          '**Tailles additionnées, modèles séparés (approximatif) :** environ 16 Go ou plus — Whisper large 3,9 Go (tableau de mémoire du README de whisper.cpp) + Gemma 4 E4B 6,6–9,5 Go (fourchette indiquée par Ollama pour le tag gemma4:e4b ; avec 9,5 Go, la somme atteint environ 19 Go) + Qwen3 8B 5,2 Go (tailles de téléchargement de la bibliothèque Ollama, lues le 23 décembre 2026), hors mémoire de contexte. Piper tourne sur le CPU. PromptQuorum n\'a pas mesuré la VRAM.',
          '**Pile simplifiée (approximatif) :** environ 10 Go — Whisper large 3,9 Go + Qwen3-VL 8B 6,2 Go (environ 7 Go avec Whisper small à 0,85 Go). Un seul modèle de vision gère la compréhension d\'images et le raisonnement textuel.',
          '**Latence vocale (estimation approximative, non mesurée par PromptQuorum ; Whisper small, RTX 4070) :** ~200–500 ms de STT, 500–1 500 ms jusqu\'au premier jeton du LLM.',
          '**Latence du traitement d\'image (estimation approximative ; Gemma 4 E4B, RTX 4070) :** ~2–5 secondes par image selon la résolution et le prompt.',
          '**Pas de vidéo en temps réel :** les VLM de ce guide traitent des images fixes, pas des flux vidéo continus. Pour la vidéo, extrayez des images à 1 FPS et traitez chacune (la fiche du modèle Gemma 4 décrit l\'entrée vidéo comme des séquences d\'images).',
          '**Même instance Ollama pour VLM + LLM :** Ollama peut servir Qwen3-VL comme modèle de vision et comme modèle textuel, ce qui économise de la mémoire.',
          '**L\'audio natif est possible avec certains modèles :** la fiche de Gemma 4 E4B (Hugging Face) indique des entrées texte, image et audio, tandis que la bibliothèque d\'Ollama indique des entrées texte et image pour les tags gemma4 (lu le 23 décembre 2026). PromptQuorum n\'a pas testé l\'entrée audio ; ce guide garde donc whisper.cpp pour la parole.',
          '**Licences (lues le 23 décembre 2026 ; les autres composants cités dans ce guide ont leurs propres licences) :** whisper.cpp MIT (GitHub), Gemma 4 E4B Apache 2.0 (fiche Hugging Face), Qwen3 8B et Qwen3-VL 8B Apache 2.0 (fiches Hugging Face), Piper GPL-3.0. Le dépôt d\'origine rhasspy/piper (licence MIT) est archivé sur GitHub ; le développement continue dans OHF-Voice/piper1-gpl (dernière version v1.9.2, publiée le 15 décembre 2026), qui est sous GPL-3.0 — vérifiez cette licence, ainsi que celle de chaque voix Piper, avant d\'intégrer Piper à un produit propriétaire.',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: 'Qu\'est-ce qu\'un pipeline IA multimodal ?',
        content: 'Un système d\'IA multimodale accepte plusieurs types d\'entrée (voix, images, texte) et produit plusieurs types de sortie (texte, parole). Des fournisseurs cloud comme OpenAI proposent des modèles multimodaux hébergés ; la page de tarifs d\'OpenAI (lue le 23 décembre 2026) liste des modèles de texte comme GPT-5.5 à côté de modèles realtime distincts qui traitent l\'audio et les images.',
        items: [
          '**Approche cloud (modèle multimodal hébergé) :** un modèle hébergé par le fournisseur reçoit plusieurs types d\'entrée dans une seule requête ; le raisonnement entre modalités se fait dans ce modèle, et vos données vont chez le fournisseur.',
          '**Approche locale (ce guide) :** des modèles spécialisés distincts pour chaque modalité, reliés par un orchestrateur. Plus modulaire et possiblement moins cher à exploiter, mais avec des « coutures » : la sortie du modèle de vision est convertie en texte avant d\'arriver au LLM.',
          '**Pourquoi construire en local :** confidentialité (images médicales, documents internes, captures d\'écran confidentielles restent sur votre machine tant qu\'aucun composant ne les envoie ailleurs), pas de frais par requête, usage hors ligne après le téléchargement des modèles, personnalisation (chaque composant est remplaçable).',
          '**Avantage modulaire :** vous pouvez mettre à jour chaque composant séparément. Quand un meilleur modèle STT local sort, remplacez seulement la couche STT ; quand un meilleur VLM sort, changez seulement le modèle de vision — le reste du pipeline ne change pas.',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: 'Coût : pipeline local et prix des API cloud',
        content: 'Un pipeline local n\'a pas de frais par jeton ; ses coûts sont le matériel que vous achetez et l\'électricité qu\'il consomme. L\'intérêt dépend de votre volume de requêtes, du modèle cloud que vous utiliseriez sinon et du prix du matériel.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Un pipeline local n\'a pas de frais par jeton, alors qu\'OpenAI liste GPT-5.5 à 5,00 $ par million de jetons en entrée et 30,00 $ par million de jetons en sortie (lu le 23 décembre 2026), soit environ 42 $ par mois pour 3 000 requêtes de 1 000 jetons en entrée et 300 en sortie.' },
        ],
        columns: ['Élément', 'Prix catalogue OpenAI', 'Local'],
        rows: [
          { 'Élément': 'Jetons texte GPT-5.5', 'Prix catalogue OpenAI': '5,00 $ entrée / 30,00 $ sortie par million', 'Local': 'Aucun frais par jeton' },
          { 'Élément': 'Audio gpt-realtime-2.1', 'Prix catalogue OpenAI': '32,00 $ entrée / 64,00 $ sortie par million', 'Local': 'whisper.cpp + Piper : aucun frais par jeton' },
          { 'Élément': 'Entrée image gpt-realtime-2.1', 'Prix catalogue OpenAI': '5,00 $ par million de jetons', 'Local': 'VLM sur votre GPU : aucun frais par jeton' },
          { 'Élément': 'Exemple : 3 000 requêtes texte', 'Prix catalogue OpenAI': 'Environ 42 $ par mois (GPT-5.5)', 'Local': 'Matériel + électricité' },
        ],
        note: 'Les prix sont les prix catalogue d\'OpenAI par million de jetons (niveau standard, contexte court) de sa page de tarifs, lue le 23 décembre 2026. L\'exemple suppose 100 requêtes par jour pendant 30 jours, avec 1 000 jetons en entrée et 300 en sortie chacune : 3 millions de jetons en entrée à 5,00 $ plus 0,9 million de jetons en sortie à 30,00 $ font 42 $. Les nombres de jetons sont une hypothèse de PromptQuorum, pas une mesure ; les jetons audio et image, les autres fournisseurs et les modèles OpenAI plus récents sont facturés autrement. PromptQuorum n\'a pas recherché de prix de matériel pour ce guide.',
      },
      architecture: {
        id: 'architecture',
        title: 'Vue d\'ensemble de l\'architecture',
        content: 'Le pipeline multimodal local utilise un pattern router-orchestrateur : les entrées sont typées à la frontière, routées vers le modèle approprié, et les sorties sont combinées par l\'orchestrateur avant de générer la réponse finale.',
        items: [
          '**Types d\'entrée :** Audio microphone (voix), image caméra ou fichier (vision), texte clavier (texte).',
          '**Logique de routage :** Détecter le type d\'entrée à la frontière. Audio → modèle STT. Image → VLM. Texte → LLM directement. Si audio et image arrivent ensemble, traiter en parallèle et combiner.',
          '**Registre de modèles :** Chaque type d\'entrée est mappé à une fonction handler qui appelle le modèle approprié et retourne une description texte/transcription.',
          '**Orchestrateur :** Collecte toutes les sorties de modèles, les combine en un seul prompt pour le LLM textuel, obtient la réponse LLM et la route vers TTS pour la sortie vocale ou vers l\'écran en texte.',
          '**Types de sortie :** Réponse vocale (Piper TTS), texte à l\'écran, ou données structurées (JSON) pour intégration avec d\'autres systèmes.',
          '**Traitement parallèle :** STT et VLM peuvent tourner en même temps — une question vocale sur une image peut avoir les deux traités en parallèle, si bien que l\'attente est à peu près celle de l\'étape la plus lente et non la somme des deux.',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: 'Le stack de composants',
        content: 'Pile complète avec les tailles de modèles listées et le rôle de chaque composant.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'D\'après les tailles lues le 23 décembre 2026, la pile à modèles séparés s\'additionne à environ 16 Go ou plus : Whisper large (3,9 Go) + Gemma 4 E4B (6,6–9,5 Go) + Qwen3 8B (5,2 Go) ; Piper TTS tourne sur le CPU.' },
          { type: 'plain-terms', text: 'Vous pouvez ramener la taille additionnée à environ 10 Go en utilisant Qwen3-VL 8B (6,2 Go) comme modèle de vision et de texte à la fois — il gère photos et conversation dans un seul modèle, tandis que Whisper traite toujours la voix et Piper la sortie vocale.' },
        ],
        columns: ['Couche', 'Outil', 'Modèle', 'Taille listée', 'Rôle'],
        rows: [
          { 'Couche': 'STT', 'Outil': 'whisper.cpp', 'Modèle': 'Whisper large-v3', 'Taille listée': '3,9 Go', 'Rôle': 'Voix → transcription texte' },
          { 'Couche': 'Vision', 'Outil': 'Ollama', 'Modèle': 'Gemma 4 E4B', 'Taille listée': '6,6–9,5 Go', 'Rôle': 'Image → description texte' },
          { 'Couche': 'Raisonnement', 'Outil': 'Ollama', 'Modèle': 'Qwen3 8B Q4', 'Taille listée': '5,2 Go', 'Rôle': 'Texte → réponse texte' },
          { 'Couche': 'TTS', 'Outil': 'Piper', 'Modèle': 'en_US-lessac-medium', 'Taille listée': 'CPU uniquement', 'Rôle': 'Texte → sortie vocale' },
          { 'Couche': 'Total (modèles séparés)', 'Outil': '', 'Modèle': '', 'Taille listée': '~16 Go ou plus', 'Rôle': 'Pipeline complet' },
        ],
        note: 'Tailles tirées du tableau de mémoire du README de whisper.cpp et des tailles de téléchargement de la bibliothèque Ollama, lues le 23 décembre 2026. Ce sont des tailles indiquées par les éditeurs et additionnées, pas de la VRAM mesurée ; PromptQuorum n\'a pas mesuré la VRAM. La fourchette de Gemma 4 E4B (6,6–9,5 Go) est celle qu\'Ollama indique pour le tag gemma4:e4b ; le total prend le build de 6,6 Go comme borne basse.',
        callouts: [
          { type: 'tip', text: 'Utilisez Qwen3-VL 8B à la place de Gemma 4 E4B + Qwen3 8B séparés pour ramener la taille additionnée à environ 10 Go. Qwen3-VL gère la description d\'images et le raisonnement textuel dans un seul modèle, sans VLM distinct.' },
          { type: 'tip', text: 'VLM alternatif : [Qwen3-VL 8B](/fr/power-local-llm/local-vision-models-llava-ollama-2026) (6,2 Go à télécharger sur Ollama) — la fiche de Qwen indique l\'OCR pour 32 langues ; comparez-le à Gemma 4 E4B sur vos propres documents. À essayer si vous traitez des documents en chinois, japonais ou coréen.' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: 'Niveaux matériels pour le multimodal',
        content: 'Cinq configurations matérielles, classées par capacité et mémoire. La colonne « Peut exécuter » applique les tailles de modèles lues le 23 décembre 2026 (voir Faits rapides) ; PromptQuorum n\'a pas testé ces configurations.',
        columns: ['Niveau', 'GPU', 'RAM', 'Peut exécuter'],
        rows: [
          { 'Niveau': 'Entrée de gamme', 'GPU': 'RTX 3060 12 Go', 'RAM': '16 Go', 'Peut exécuter': 'Whisper small + Qwen3-VL 8B (environ 7 Go)' },
          { 'Niveau': 'Milieu de gamme', 'GPU': 'RTX 4070 12 Go', 'RAM': '32 Go', 'Peut exécuter': 'Whisper large + Qwen3-VL 8B (environ 10 Go)' },
          { 'Niveau': 'Haut de gamme', 'GPU': 'RTX 4090 24 Go', 'RAM': '64 Go', 'Peut exécuter': 'Pile séparée (environ 16 Go ou plus)' },
          { 'Niveau': 'Apple milieu', 'GPU': 'M5 Pro', 'RAM': '48 Go unifiés', 'Peut exécuter': 'Whisper large + Qwen3-VL 8B + Qwen3 8B (environ 15 Go)' },
          { 'Niveau': 'Apple haut', 'GPU': 'M5 Max', 'RAM': '128 Go unifiés', 'Peut exécuter': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: 'Les tailles viennent du tableau de mémoire du README de whisper.cpp et des tailles de téléchargement de la bibliothèque Ollama (lues le 23 décembre 2026) ; ce n\'est pas de la VRAM mesurée, et la mémoire de contexte, le système d\'exploitation et les autres applications s\'y ajoutent. Au niveau « Milieu de gamme », des modèles séparés (Gemma 4 E4B + Qwen3 8B, environ 16 Go ou plus) ne tiennent qu\'en échangeant les modèles ; au niveau « Haut de gamme », une alternative est Gemma 4 12B (7,7–8,0 Go à télécharger) + Qwen3 8B + Whisper large ; au niveau « Apple milieu », macOS et les autres applications utilisent aussi de la mémoire ; au niveau « Apple haut », Gemma 4 31B pèse 19–20 Go à télécharger, avec de la marge d\'après les tailles indiquées. Apple indique le M5 Pro avec 24, 48 ou 64 Go et le M5 Max jusqu\'à 128 Go de mémoire unifiée (caractéristiques du MacBook Pro sur apple.com, lues le 23 décembre 2026).',
        callouts: [
          { type: 'tip', text: 'Un M5 Max avec 128 Go de mémoire unifiée a la place pour Whisper large (3,9 Go), Gemma 4 31B (19–20 Go à télécharger) et Piper en même temps, d\'après les tailles indiquées ; PromptQuorum ne l\'a pas testé.' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: 'Cas d\'usage 1 : Analyseur de documents par commande vocale',
        content: '**Posez une question sur un document image ; le pipeline transcrit votre voix, traite le document visuellement et lit la réponse à voix haute.**',
        items: [
          '**Exemple :** photographiez une facture et dites « Quel est le montant total dû et quelle est la date limite de paiement ? »',
          '**Pipeline :** Whisper transcrit la question → l\'image part vers Gemma 4 E4B ou Qwen3-VL → le VLM extrait le texte et la structure de la facture → le LLM combine question + sortie du VLM → Piper lit la réponse à voix haute.',
          '**Prompt :** « Voici une image : [description VLM]. L\'utilisateur demande : [transcription]. Répondez à la question d\'après le contenu de l\'image. »',
          '**VLM candidats :** Qwen3-VL 8B ou Gemma 4 E4B pour l\'OCR de factures et de documents ; comparez-les sur vos propres factures.',
          '**Intérêt pour la confidentialité :** dossiers médicaux, documents juridiques et relevés financiers sont traités sur votre propre machine ; que des données la quittent ou non dépend des composants et des réglages utilisés, donc vérifiez l\'activité réseau.',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: 'Cas d\'usage 2 : Assistant Q&A visuel',
        content: '**Pointez une caméra vers un objet ou une scène, posez une question verbalement et recevez une réponse vocale.**',
        items: [
          '**Applications :** inventaire d\'entrepôt (photographier une étagère et demander « Combien d\'unités du SKU-4429 sont présentes ? »), inspection sur site (photographier un dommage sur une machine et demander ce qui est visible ; une réponse d\'IA n\'est pas une évaluation de sécurité, c\'est une personne qualifiée qui décide si l\'utilisation est sûre), accessibilité (décrire des objets pour des utilisateurs malvoyants).',
          '**Mise en œuvre :** capturez une image de la caméra (OpenCV `cv2.VideoCapture(0).read()`), enregistrez-la en JPEG et passez-la au VLM avec la transcription de Whisper.',
          '**Modèles candidats :** Gemma 4 E4B ou Qwen3-VL 8B pour la compréhension générale d\'objets et de scènes.',
          '**Latence :** environ 3–6 secondes pour capture d\'image + VLM + LLM + TTS sur une RTX 4070 (estimation approximative, non mesurée par PromptQuorum). Un VLM plus petit (Moondream 2 pour l\'identification d\'objets simples) la réduit.',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: 'Cas d\'usage 3 : Transcription de réunion + Analyse de diapositives',
        content: '**Exécutez Whisper en continu pendant une réunion pour construire une transcription, tout en capturant périodiquement des captures d\'écran de diapositives pour analyse VLM. À la fin, combinez transcription + contenu des diapositives pour un résumé local — tant qu\'aucun composant n\'utilise de service cloud.**',
        items: [
          '**STT :** lancez faster-whisper sur des tranches audio que vous collectez vous-même pendant la réunion ; sa fonction transcribe renvoie les segments sous forme de générateur. Accumulez les segments dans un tampon de transcription.',
          '**Vision :** chaque fois qu\'une nouvelle diapositive apparaît (détectée par différence de capture d\'écran), prenez une capture et passez-la à Gemma 4 E4B pour description.',
          '**Combinaison :** à la fin de la réunion (ou à la demande), passez transcription + descriptions des diapositives à Qwen3 8B : « Résume cette réunion et liste les actions à mener. Voici la transcription : [...]. Voici le contenu des diapositives : [...]. »',
          '**Sortie :** résumé lu à voix haute (Piper TTS) + fichier texte enregistré en local.',
          '**Intérêt RGPD :** si le pipeline tourne comme décrit, sans composant cloud, le traitement de la réunion reste sur votre machine, et ni audio, ni transcription, ni diapositives ne sont envoyés à un service cloud. Que cela réponde aux exigences du RGPD en contexte juridique, médical ou en entreprise dépend toujours de votre base légale, de votre politique de conservation et d\'autres mesures — consultez votre équipe conformité. Enregistrer des personnes lors d\'une réunion exige aussi leur consentement ou une autre base légale selon le droit local.',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: 'Cas d\'usage 4 : Outil d\'accessibilité local',
        content: '**Un pipeline multimodal local peut servir de lecteur d\'écran et d\'assistant UI à commande vocale pour les utilisateurs ayant des déficiences visuelles ou motrices — fonctionnant hors ligne, de sorte que le contenu de l\'écran ne part pas vers un service d\'accessibilité cloud tant qu\'aucun composant n\'appelle l\'extérieur.**',
        items: [
          '**Lecteur d\'écran :** capture d\'écran toutes les 2 secondes → Gemma 4 E4B décrit ce qui est affiché → Piper le lit à voix haute. Ajoutez des commandes vocales (Whisper) pour choisir ce qu\'il faut décrire ensuite.',
          '**Navigation vocale :** Whisper transcrit les commandes vocales → le LLM interprète l\'intention → exécutez des actions clavier et souris avec pyautogui. Aucun accès à Internet requis.',
          '**Avantage pour la confidentialité :** les personnes en situation de handicap utilisent souvent des outils d\'accessibilité dans des contextes sensibles (portails médicaux, comptes bancaires). Un outil local garde le contenu de l\'écran sur votre machine tant qu\'aucun de ses composants n\'effectue d\'appel réseau (vérifiez-le pour votre configuration).',
          '**Usage avec une connexion limitée :** une fois les modèles téléchargés, le pipeline peut tourner sans connexion Internet, ce qui peut compter dans les hôpitaux, les bâtiments administratifs et les zones à Internet restreint.',
          '**Choix du modèle pour l\'accessibilité :** Moondream 2 (1,7 Go à télécharger sur Ollama, fenêtre de contexte de 2K jetons) pour des descriptions d\'écran plus légères ; Gemma 4 E4B (6,6 Go à télécharger) pour des descriptions plus riches. PromptQuorum n\'a pas mesuré la vitesse.',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: 'Cas d\'usage 5 : Analyse locale de caméra de sécurité',
        content: '**Capturer des images d\'une caméra IP, exécuter la détection de mouvement localement et déclencher l\'analyse VLM uniquement quand un mouvement est détecté — sans services de caméra cloud ni stockage vidéo tiers.**',
        items: [
          '**Capture d\'images :** utilisez OpenCV pour récupérer une image toutes les 5–10 secondes d\'une caméra IP via RTSP (`cv2.VideoCapture("rtsp://camera-ip:554/stream")`). Pour les caméras USB, utilisez l\'index d\'appareil 0.',
          '**Détection de mouvement :** calculez la différence entre images successives avec `cv2.absdiff()`. Ignorez les images sous le seuil de mouvement — cela évite des appels VLM inutiles sur des scènes statiques et vides.',
          '**Analyse VLM :** quand un mouvement est détecté, envoyez l\'image au VLM : « Décris ce qui se passe. Y a-t-il une personne ? Que fait-elle ? »',
          '**Alerte :** si la réponse indique une personne ou une anomalie, déclenchez une notification locale sur le bureau et une annonce Piper TTS (« Personne détectée à la porte d\'entrée »). Aucun service de notification cloud n\'est nécessaire.',
          '**Avantage pour la confidentialité :** selon la page des formules de Ring (lue le 23 décembre 2026), les vidéos d\'événements de mouvement de ses sonnettes et caméras sont stockées dans le cloud jusqu\'à 180 jours, et un abonnement Ring est requis pour cet historique ([ring.com](https://ring.com/protect-plans)). Cette configuration garde les enregistrements sur votre matériel, sans abonnement et sans stockage vidéo chez un tiers par défaut. Filmer des espaces publics, des voisins ou des salariés peut être illégal (l\'exemption domestique du RGPD ne s\'applique généralement pas), donc vérifiez d\'abord la loi locale et les règles d\'affichage.',
          '**Choix du VLM :** Moondream 2 (1,7 Go à télécharger sur Ollama) pour des descriptions d\'images légères, ou Gemma 4 E4B (6,6 Go à télécharger) pour des descriptions de scène plus riches ; PromptQuorum n\'a pas mesuré la vitesse par image.',
          '**Note matériel :** Apple indique pour le Mac mini avec M6 4 W au repos et 70 W de consommation maximale (Assistance Apple, lue le 23 décembre 2026) ; PromptQuorum n\'a pas mesuré la consommation de cette pile.',
        ],
        callouts: [
          { type: 'warning', text: 'Ce sont des informations générales, pas un conseil juridique. Les règles sur l\'enregistrement de personnes, les caméras et les données vocales ou biométriques varient selon les pays (par exemple le RGPD dans l\'UE, la BIPA dans l\'Illinois, l\'APPI au Japon, la PIPL en Chine, la PIPA en Corée du Sud) ; vérifiez les règles locales d\'enregistrement et de protection de la vie privée, et demandez conseil à un avocat ou à votre délégué à la protection des données. N\'utilisez pas le modèle de vision pour identifier des personnes nommées à partir de leur visage ou de leur voix sans base légale (l\'article 9 du RGPD couvre les données biométriques traitées pour identifier une personne de façon unique).' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'Construire l\'orchestrateur Python',
        content: 'Un orchestrateur Python asynchrone dirige les entrées vers le bon modèle et combine les sorties. Avec asyncio, STT et traitement d\'image tournent en parallèle. Les commandes suivent la documentation de whisper.cpp et de Piper lue le 23 décembre 2026 ; PromptQuorum n\'a pas exécuté ce script dans le cadre de cet avis. Le script supprime chaque enregistrement temporaire et chaque fichier audio de Piper après usage ; ajoutez vos propres règles de conservation si vous journalisez les transcriptions. La boucle enregistre le microphone en continu par fenêtres de 5 secondes : prévenez les personnes présentes avant de la lancer.',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: 'Optimisation des performances',
        content: 'Optimisations clés pour réduire la latence de la pile multimodale complète. Les durées de ce guide sont des estimations approximatives, pas des mesures de PromptQuorum :',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Les deux principales optimisations : (1) exécuter STT et VLM en parallèle avec asyncio quand l\'audio et l\'image sont disponibles, et (2) diffuser la sortie du LLM vers le TTS phrase par phrase pour que l\'audio démarre avant la fin du LLM.' },
          { type: 'plain-terms', text: 'Avec des chiffres illustratifs (pas des mesures) : sans parallélisme, le pipeline fait STT (0,5 s) → VLM (3 s) → LLM (1 s) → TTS (0,1 s) = 4,6 s. Avec STT + VLM en parallèle : max(STT, VLM) (3 s) → LLM (1 s) → TTS (0,1 s) = 4,1 s. Avec le TTS en streaming, l\'utilisateur entend l\'audio à 3,5 s au lieu de 4,6 s.' },
        ],
        items: [
          '**STT + VLM en parallèle :** utilisez `asyncio.gather(transcribe_audio(), describe_image())` pour lancer les deux simultanément ; le gain est au plus la durée de l\'étape la plus courte.',
          '**Garder les modèles chargés :** Ollama garde un modèle chargé 5 minutes après la dernière requête par défaut et permet de changer cela avec le paramètre keep_alive ou la variable OLLAMA_KEEP_ALIVE (FAQ d\'Ollama, lue le 23 décembre 2026). whisper.cpp en mode stream reste chargé. Évitez de recharger les modèles entre les requêtes.',
          '**Diffuser LLM → TTS :** détectez les fins de phrase (`.`, `!`, `?`) dans la sortie diffusée du LLM. Passez chaque phrase terminée à Piper pendant que le LLM continue de générer.',
          '**Gestion de la VRAM :** si la VRAM est juste, déchargez le VLM après le traitement de l\'image en envoyant une requête avec keep_alive à 0 (ou `ollama stop <modèle>`) avant de charger le LLM textuel (FAQ d\'Ollama). Chaque échange ajoute un délai de chargement. N\'utilisez pas pour cela le point d\'accès delete d\'Ollama : il supprime le modèle du disque.',
          '**Utiliser Qwen3-VL comme VLM + LLM combiné :** supprime le surcoût de changement de modèle — un modèle gère la description d\'image et le raisonnement textuel. La fiche de Qwen indique « Text Understanding on par with pure LLMs » ; comparez-le à Qwen3 8B sur vos propres prompts.',
          '**Garder Piper chargé :** la ligne de commande de Piper recharge la voix à chaque appel, ce que la documentation de Piper qualifie de lent pour un usage répété, et elle recommande plutôt le serveur HTTP (python3 -m piper_tts.http_server -m en_US-lessac-medium, port 5000). Passez-lui chaque phrase terminée pendant que le LLM génère.',
          '**Enregistrer jusqu\'au silence :** une fenêtre d\'enregistrement fixe peut couper une phrase ou ajouter du temps mort. Enregistrez plutôt jusqu\'à ce que le signal reste silencieux un court instant, par exemple avec le filtre silencedetect de ffmpeg ou une bibliothèque de détection d\'activité vocale, et ne répondez pas à une transcription vide.',
          '**Régler la langue :** whisper-cli utilise l\'anglais par défaut (-l en) ; passez -l fr, -l ja, -l ko ou -l auto et utilisez un fichier de modèle multilingue (ggml-small.bin, pas ggml-small.en.bin). whisper-cli accepte aussi --prompt avec une invite initiale, que vous pouvez remplir de termes de votre domaine. Choisissez une voix Piper dans la langue de la réponse.',
          '**Nettoyer la sortie du modèle avant de parler :** les marques Markdown sonnent étrangement à voix haute ; demandez au LLM des phrases simples et retirez les symboles restants. Ollama renvoie le raisonnement d\'un modèle à réflexion dans un champ séparé, et son paramètre think à false demande de ne pas produire de réflexion, ce qui peut raccourcir l\'attente avant le premier mot prononcé (documentation d\'Ollama, lue le 23 décembre 2026).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Limites',
        content: '**Un pipeline multimodal local n\'est pas un modèle cloud de pointe unique comme GPT-5.5.** Connaître les écarts aide à les contourner.',
        items: [
          '**Coutures entre modalités :** la sortie de vision est convertie en texte avant d\'arriver au LLM textuel. Le LLM ne peut pas raisonner directement sur les caractéristiques de l\'image — il raisonne sur une description textuelle. Cela fait perdre de l\'information pour les tâches demandant un raisonnement visuel fin.',
          '**Pas de vidéo en temps réel :** les VLM locaux utilisés ici traitent des images isolées, pas de la vidéo continue. Pour la vidéo, extrayez des images à 0,5–2 FPS et traitez-les l\'une après l\'autre ; la configuration ne peut donc pas répondre à « que s\'est-il passé dans les 5 dernières secondes de cette vidéo ? ».',
          '**Écart de qualité du VLM :** sur les infographies complexes, l\'écriture manuscrite, les scènes ambiguës et les tâches demandant de vastes connaissances générales, les modèles de vision locaux (Gemma 4 E4B, Qwen3-VL 8B) peuvent être moins précis que de grands modèles cloud. PromptQuorum ne les a pas évalués ; testez sur vos propres images.',
          '**Pression sur la VRAM :** faire tourner des modèles séparés en même temps sur un GPU demande une gestion soignée de la mémoire. La pile à modèles séparés (environ 16 Go d\'après les tailles indiquées) ne tient pas sur un GPU de 12 Go, et un modèle qui ne tient pas peut échouer avec une erreur de mémoire insuffisante (OOM).',
          '**Latence face au cloud :** un pipeline local enchaîne plusieurs appels de modèles sur votre propre matériel, tandis qu\'une API cloud les traite sur les serveurs du fournisseur. PromptQuorum n\'a mesuré aucune des deux options ; mesurez-les avec vos propres entrées.',
          '**Régularité :** les modèles locaux peuvent halluciner, aussi bien dans les descriptions d\'images que dans les réponses du LLM ; vérifiez les sorties qui comptent.',
          '**Contenu d\'image et d\'audio non fiable :** l\'OWASP range l\'injection de prompt multimodale — une instruction cachée dans une image accompagnant un texte anodin — sous LLM01:2025 Prompt Injection (lu le 23 décembre 2026). Le texte d\'une photo ou d\'une capture d\'écran atteint le LLM dans la description de l\'image ; ne laissez donc pas le pipeline exécuter des commandes qui en proviennent sans étape de confirmation (par exemple les actions pyautogui du cas d\'usage 4).',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquemment posées',
        faqs: [
          {
            q: 'Quelles alternatives à GPT-4V fonctionnent entièrement sur l\'appareil ?',
            a: 'Des modèles vision-langage à poids ouverts servis par Ollama peuvent remplacer OpenAI GPT-4V sur votre matériel : Qwen3-VL 8B (6,2 Go à télécharger, contexte 256K) et Gemma 4 E4B (6,6–9,5 Go, contexte 128K) sur des GPU de 8–12 Go, ainsi que Gemma 4 31B (19–20 Go) ou Qwen3-VL 32B (21 Go) sur des cartes de 24 Go ou un Apple Silicon avec 32 Go+ de mémoire unifiée (tailles de la bibliothèque Ollama, lues le 23 décembre 2026). Ils reçoivent une image et du texte dans une seule requête, sans API cloud. Sur les infographies complexes, l\'écriture manuscrite ou les tâches demandant de vastes connaissances générales, la précision peut être inférieure à celle de grands modèles cloud — testez sur vos propres images. Pour ajouter l\'entrée et la sortie vocales, associez-les à whisper.cpp et Piper comme décrit dans ce guide.',
          },
          {
            q: 'Puis-je utiliser un seul modèle pour la vision et le raisonnement textuel ?',
            a: 'Oui. Qwen3-VL 8B gère la compréhension d\'images et le raisonnement textuel dans un seul modèle — vous pouvez laisser de côté la configuration séparée Gemma 4 E4B + Qwen3 8B. D\'après les tailles indiquées, le total passe d\'environ 16 Go à environ 10 Go (avec Whisper large) et un appel à l\'API Ollama disparaît. La fiche de Qwen indique « Text Understanding on par with pure LLMs » ; PromptQuorum ne l\'a pas comparé à un Qwen3 8B dédié, testez donc les deux sur vos propres prompts.',
          },
          {
            q: 'Comment gérer l\'entrée vidéo dans un pipeline multimodal local ?',
            a: 'Extrayez les images de la vidéo avec OpenCV (`cv2.VideoCapture`) et traitez chaque image séparément avec le VLM. Pour une vidéo d\'1 minute à 1 FPS, vous obtenez 60 images ; si chacune demande 2–5 secondes (estimation approximative, pas une mesure de PromptQuorum), l\'analyse de toute la vidéo prend 2–5 minutes. Pour la surveillance en temps réel, ne traitez qu\'une image toutes les 2–3 secondes et utilisez la détection de mouvement pour ignorer les images statiques. Cette approche examine des images isolées ; elle ne suit pas à elle seule les objets ni les séquences dans le temps.',
          },
          {
            q: 'Quelle VRAM minimale faut-il pour la pile multimodale complète ?',
            a: 'En additionnant les tailles lues le 23 décembre 2026, une configuration à VRAM partagée (tous les modèles chargés en même temps) avec Whisper large (3,9 Go), Gemma 4 E4B (6,6–9,5 Go) et Qwen3 8B (5,2 Go) atteint environ 16 Go ou plus, hors mémoire de contexte (environ 19 Go avec la variante de 9,5 Go). Si Qwen3-VL 8B (6,2 Go) remplace le VLM et le LLM textuel, Whisper large plus Qwen3-VL 8B font environ 10 Go, et environ 7 Go avec Whisper small. Sur un GPU de 12 Go (RTX 4070), l\'approche combinée convient ; la pile à modèles séparés demande un GPU de 24 Go ou l\'échange de modèles. Sur un GPU de 8 Go, utilisez un modèle plus petit ou une quantification plus agressive et échangez les modèles entre requêtes d\'image et de texte. PromptQuorum n\'a pas mesuré la VRAM.',
          },
          {
            q: 'Le pipeline multimodal peut-il traiter des PDF ?',
            a: 'Pas directement — les VLM locaux acceptent des images, pas des PDF. Convertissez d\'abord les pages du PDF en images avec pdf2image (`pip install pdf2image`) ou pypdfium2 (`pip install pypdfium2`), puis passez chaque page au VLM séparément. Pour un PDF de 10 pages, vous obtenez 10 descriptions d\'images, que vous passez ensemble au LLM textuel pour une analyse ou un résumé. C\'est plus lent qu\'une prise en charge native des PDF et peut fonctionner pour des documents structurés ; comparez les résultats aux pages d\'origine.',
          },
          {
            q: 'Le pipeline multimodal local est-il conforme au RGPD pour un usage médical ou juridique ?',
            a: 'Un pipeline multimodal local sans trafic réseau en fonctionnement réduit le risque lié au transfert de données, mais la conformité au RGPD dépend de la base légale, de l\'analyse d\'impact (AIPD), de la durée de conservation et des procédures en cas de violation — pas seulement de l\'emplacement des données. Vérifiez avec Wireshark que le processus du pipeline n\'émet aucun paquet sortant. Si votre orchestrateur conserve l\'historique des conversations ou des images, ces stockages sont soumis à des exigences strictes de conservation et d\'accès ; utilisez une mémoire volatile ou un stockage local chiffré avec des durées documentées. Pour un usage médical ou juridique, consultez vos équipes juridique et conformité. Ce sont des informations générales, pas un conseil juridique ; vérifiez les règles d\'enregistrement et de protection des données de votre pays.',
          },
          {
            q: 'Puis-je ajouter une recherche web au pipeline multimodal ?',
            a: 'Oui, mais une recherche web envoie le texte de la requête au service de recherche : le pipeline n\'est alors plus entièrement hors ligne. Ajoutez une étape de recherche entre l\'orchestrateur et le LLM textuel, avec une API de recherche de votre choix ou un système RAG local (AnythingLLM, PrivateGPT), pour récupérer du contexte avant l\'étape de raisonnement. Le LLM raisonne alors sur la transcription + la description de l\'image + les résultats de recherche. Cela ajoute la durée de la recherche à l\'attente, mais permet de répondre à des questions d\'actualité en plus de l\'analyse d\'images.',
          },
          {
            q: 'Combien d\'électricité consomme la pile multimodale complète en fonctionnement continu ?',
            a: 'PromptQuorum n\'a pas mesuré ce pipeline ; ce sont donc des bornes tirées de chiffres publiés, lus le 23 décembre 2026. L\'assistance Apple indique pour le Mac mini avec M6 4 W au repos et 70 W au maximum, et pour le Mac mini avec M5 Pro (configuration de 64 Go) 6 W au repos et 145 W au maximum. NVIDIA indique une puissance graphique totale de 200 W pour la GeForce RTX 4070 et de 450 W pour la RTX 4090 (carte graphique seule). L\'Energy Information Administration des États-Unis donne un prix résidentiel moyen de 18,64 cents par kWh pour octobre 2026 (provisoire). Sur 730 heures (un mois), 4 W au repos en continu coûtent environ 0,54 $ et 6 W environ 0,82 $ ; un fonctionnement continu au maximum coûterait environ 9,53 $ (70 W), 19,73 $ (145 W), 27,21 $ (200 W) ou 61,23 $ (450 W). La consommation réelle se situe entre ces bornes et dépend de la fréquence d\'exécution du pipeline ; les prix de l\'électricité en France diffèrent de la moyenne américaine.',
          },
          {
            q: 'Puis-je utiliser le pipeline avec de la parole en japonais, coréen ou français ?',
            a: 'Oui, avec les bons réglages. whisper-cli utilise l\'anglais par défaut ; passez donc -l ja, -l ko ou -l fr (ou -l auto) et utilisez un fichier de modèle multilingue comme ggml-small.bin plutôt qu\'un fichier .en (code source de la ligne de commande de whisper.cpp, lu le 23 décembre 2026). La liste des voix de Piper comprend des voix ja_JP, ko_KR et fr_FR, par exemple ja_JP-hi_fi_captain-medium et ko_KR-kss-medium (Piper VOICES.md et dépôt rhasspy/piper-voices sur Hugging Face, lus le 23 décembre 2026). La fiche de Qwen3-VL 8B indique l\'OCR pour 32 langues. PromptQuorum n\'a pas testé la précision de reconnaissance dans ces langues ; essayez avec vos propres enregistrements.',
          },
          {
            q: 'Gemma 4 prend-il l\'audio directement, ce qui me permettrait de me passer de Whisper ?',
            a: 'La fiche de Gemma 4 E4B sur Hugging Face indique des entrées texte, image et audio avec sortie texte, alors que la bibliothèque d\'Ollama n\'indique que des entrées texte et image pour les tags gemma4 (les deux lues le 23 décembre 2026). Le livre numérique Edge AI Engineering (mjrovai.github.io, lu le 23 décembre 2026) précise qu\'Ollama ne prend pas encore en charge l\'entrée audio sur le Raspberry Pi, contrairement à llama.cpp. PromptQuorum n\'a pas testé l\'entrée audio ; si Ollama est votre environnement d\'exécution, gardez whisper.cpp pour la reconnaissance vocale.',
          },
          {
            q: 'Existe-t-il une solution tout-en-un plutôt que d\'assembler les éléments ?',
            a: 'LocalAI en est un exemple : le README de son dépôt (licence MIT, lu le 23 décembre 2026) décrit une API unique pour le texte, la vision, la reconnaissance vocale et la synthèse vocale, avec plus de 80 backends. C\'est un serveur distinct à installer et à sécuriser, et PromptQuorum ne l\'a pas testé. L\'orchestrateur de ce guide appelle au contraire directement whisper.cpp, Ollama et Piper, ce qui garde chaque composant remplaçable.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[whisper.cpp sur GitHub](https://github.com/ggml-org/whisper.cpp) — source du composant STT, licence MIT et tableau de mémoire (lu le 23 décembre 2026).',
          '[faster-whisper sur GitHub](https://github.com/SYSTRAN/faster-whisper) — alternative STT en Python avec un filtre VAD Silero qui ignore les passages sans parole (lu le 23 décembre 2026).',
          '[Gemma 4 dans la bibliothèque Ollama](https://ollama.com/library/gemma4) — tailles de téléchargement et fenêtres de contexte (lues le 23 décembre 2026).',
          '[Fiche du modèle Gemma 4 E4B sur Hugging Face](https://huggingface.co/google/gemma-4-E4B-it) — licence, paramètres et types d\'entrée.',
          '[Qwen3-VL dans la bibliothèque Ollama](https://ollama.com/library/qwen3-vl) et [fiche de Qwen3-VL 8B](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — tailles, licence et langues d\'OCR.',
          '[Qwen3 dans la bibliothèque Ollama](https://ollama.com/library/qwen3) et [fiche de Qwen3 8B](https://huggingface.co/Qwen/Qwen3-8B) — taille, licence et mode de réflexion.',
          '[Documentation d\'Ollama](https://docs.ollama.com/faq) — keep_alive et déchargement des modèles ; [mode de réflexion](https://docs.ollama.com/capabilities/thinking).',
          '[Piper TTS (piper1-gpl) sur GitHub](https://github.com/OHF-Voice/piper1-gpl) — composant TTS, [ligne de commande](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md), [serveur HTTP](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md) et [liste des voix](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md) ; l\'original archivé [rhasspy/piper](https://github.com/rhasspy/piper) est sous licence MIT (lu le 23 décembre 2026).',
          '[Coqui TTS sur GitHub](https://github.com/coqui-ai/TTS) — TTS alternatif avec clonage de voix.',
          '[Tarifs de l\'API OpenAI](https://developers.openai.com/api/docs/pricing) — prix catalogue de GPT-5.5 et des modèles realtime (lus le 23 décembre 2026).',
          '[Assistance Apple : consommation électrique du Mac mini](https://support.apple.com/fr-fr/103253) et [caractéristiques du MacBook Pro](https://www.apple.com/fr/macbook-pro/specs/) — puissance au repos et maximale, options de mémoire.',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/fr-fr/geforce/graphics-cards/40-series/rtx-4070-family/) et [RTX 4090](https://www.nvidia.com/fr-fr/geforce/graphics-cards/40-series/rtx-4090/) — puissance graphique totale.',
          '[U.S. Energy Information Administration : Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — prix résidentiel moyen de l\'électricité.',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — risque d\'injection de prompt multimodale.',
          '[Formules de protection Ring](https://ring.com/protect-plans) — où Ring stocke les vidéos d\'événements de mouvement.',
          '[Edge AI Engineering : Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — pipeline voix et image sur Raspberry Pi ; prise en charge de l\'entrée audio dans Ollama et dans llama.cpp.',
          '[LocalAI sur GitHub](https://github.com/mudler/LocalAI) — serveur d\'API local tout-en-un (licence MIT).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecture complémentaire',
        items: [
          '[Reconnaissance vocale locale 2026 : Whisper.cpp vs faster-whisper](/fr/power-local-llm/local-whisper-stt-comparison) — Analyse approfondie du composant STT.',
          '[Modèles de vision locaux 2026 : LLaVA, Llama 3.2 Vision et Ollama](/fr/power-local-llm/local-vision-models-llava-ollama-2026) — Analyse approfondie du composant vision.',
          '[TTS local et clonage vocal 2026](/fr/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Analyse approfondie du composant TTS.',
          '[Construire un assistant vocal entièrement hors ligne en 2026](/fr/power-local-llm/build-local-voice-assistant-2026) — La version voix uniquement (plus simple, sans vision).',
          '[Guide matériel pour LLMs locaux](/fr/local-llms/local-llm-hardware-guide) — Sélection du matériel pour les pipelines multi-modèles.',
          '[Quantification des LLM expliquée](/fr/local-llms/llm-quantization-explained) — Faire tenir plusieurs modèles dans une VRAM limitée grâce à la quantification.',
          '[Avis sur pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) — une chaîne prête à l\'emploi qui enchaîne reconnaissance vocale, traduction des sous-titres, synthèse vocale et fusion vidéo, avec des moteurs locaux ou cloud ; PromptQuorum ne l\'a pas testée.',
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-ja.webp',
    title: 'ローカルマルチモーダルAIパイプライン2026：音声・ビジョン・テキストモデルをオフラインで統合',
    seoTitle: 'ローカルマルチモーダルAI 2026：音声・画像・テキスト',
    intro:
      'ローカルマルチモーダルAIパイプラインは、モダリティごとに専門化した別々のモデルを組み合わせます。音声入力にはwhisper.cpp、画像理解にはGemma 4 E4BまたはQwen3-VL、テキスト推論にはOllamaのLLM、音声出力にはPiper TTSを使い、1つのシステムとしてオーケストレーションします。モデルをダウンロードした後はオフラインで動かせます。これはOpenAIのGPT-4VやGPT-5.5のようなクラウドのマルチモーダルモデルに対する、オンデバイスの代替手段です。1つのモデルがすべてを理解するわけではありませんが、オーケストレーターが入力の種類ごとに適切なモデルへ振り分け、出力を結合します。このガイドでは、これらのオープンソース部品でローカルマルチモーダルパイプラインを構築する方法を、アーキテクチャ、コンポーネントスタック、ハードウェア階層、5つのユースケース、音声と画像の入力を並列処理するPython非同期オーケストレーターまで含めて解説します。',
    metaDescription:
      '2026年版GPT-4Vのオンデバイス代替を構築：whisper.cpp、Gemma 4、Qwen3-VL、Ollama、Piper TTS。モデルサイズ、ハードウェア階層、Pythonコード付き。',
    twitterDescription:
      '2026年のローカルマルチモーダルAI：自分のハードウェアで動くGPT-4V風の代替。Whisper STT＋Gemma 4／Qwen3-VLビジョン＋Ollama LLM＋Piper TTS。モデルサイズ、ハードウェア階層、Pythonコード付き。',
    leadAnswerBlock:
      '**記載されたモデルサイズを合計すると、画像とテキストを1つのモデルで扱うQwen3-VL 8Bなら約10 GB、モデルを分ける場合は約16 GB以上になります（提供元が記載したサイズを2026年12月23日に読み取って合計、コンテキスト用メモリは含まない）。** PromptQuorumはGPUメモリを測定していません。',
    readTime: '18分で読める',
    educationalLevel: 'Advanced',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**ローカルマルチモーダルパイプラインは、4つの別々のモデルをまとめて動かす構成です。GPT-5.5のような単一モデルではありません。** whisper.cppが音声を、VLM（Gemma 4 E4BまたはQwen3-VL）が画像を、LLMがテキスト推論を、Piperが音声出力を担当します。オーケストレーターが入力を適切なモデルへ振り分け、出力を結合します。',
          '**Qwen3-VL 8Bは、VLMとテキストLLMの両方を1つで兼ねられます。** テキストと画像を1つのモデルで受け付けるため、モデルサイズの合計は約16 GB以上（別々のモデル）から約10 GB（Whisper large 3.9 GB＋Qwen3-VL 8B 6.2 GB）に下がります。Qwenのモデルカードには「Text Understanding on par with pure LLMs」とあります。PromptQuorumはQwen3 8Bとの比較をしていません。',
          '**記載サイズから見たハードウェア：** 12 GBのGPU（RTX 3060またはRTX 4070）は1モデル構成に収まります。別々のモデル（約16 GB以上）には、RTX 4090のような24 GBのGPU、または十分なユニファイドメモリを持つApple Silicon Macが必要です。コンテキスト用のメモリは別に必要です。',
          '**5つの実用的なユースケースが、この構成の手間に見合います：** 音声操作のドキュメント分析、音声対話付きのビジュアルQ&A、スライド分析を組み合わせた会議の文字起こし、ローカルのスクリーンリーダー（アクセシビリティ）ツール、ローカルの防犯カメラ分析です。',
          '**非同期オーケストレーションで待ち時間を短縮できる場合があります。** 音声と画像の両方があるときは、STTと画像解析を並列に実行できます。テキストLLMは両方を待ってから、まとめた応答を生成します。',
          '**LLMの出力をTTSへストリーミングすると、体感の待ち時間を短くできる場合があります。** LLMが残りを書いている間に、最初に完成した文から音声の生成を始めます。',
          '**これはGPT-5.5ではありません。** 別々のモデルには「継ぎ目」が生じます。ビジョンモデルの説明がテキストとしてLLMに渡るため、モダリティをまたぐ推論の一部が失われます。複雑なマルチモーダルタスクでは大型クラウドモデルより品質が下がることがありますが、構造化された文書や鮮明な写真なら足りる場合もあります。自分の素材で試してください。',
          '**話す言語を設定してください。** whisper-cliは指示がなければ英語を使います（-l enが既定値）。-l ja、-l ko、-l de（または-l auto）を指定し、.enファイルではなくggml-small.binのような多言語モデルを使い、同じ言語のPiper音声を選びます。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'クイックファクト',
        items: [
          '**サイズの合計、別々のモデル（概算）：** 約16 GB以上。Whisper large 3.9 GB（whisper.cpp READMEのメモリ表）＋Gemma 4 E4B 6.6〜9.5 GB（Ollamaがgemma4:e4bタグに記載する範囲。9.5 GBなら合計は約19 GB）＋Qwen3 8B 5.2 GB（Ollamaライブラリのダウンロードサイズ、2026年12月23日に読み取った）で、コンテキスト用メモリは含みません。PiperはCPUで動きます。PromptQuorumはVRAMを測定していません。',
          '**簡略化したスタック（概算）：** 約10 GB。Whisper large 3.9 GB＋Qwen3-VL 8B 6.2 GB（Whisper small 0.85 GBなら約7 GB）。1つのビジョンモデルが画像理解とテキスト推論を担当します。',
          '**音声レイテンシ（大まかな推定、PromptQuorumは測定していません。Whisper small、RTX 4070）：** STTは約200〜500 ms、LLMの最初のトークンまで500〜1,500 ms。',
          '**画像処理のレイテンシ（大まかな推定。Gemma 4 E4B、RTX 4070）：** 解像度とプロンプトによって、1枚あたり約2〜5秒。',
          '**リアルタイム動画は非対応：** このガイドのVLMは静止画を処理し、連続した動画ストリームは処理しません。動画の場合は1 FPSでフレームを抽出し、1枚ずつ処理します（Gemma 4のモデルカードは動画入力をフレームの並びとして説明しています）。',
          '**VLMとLLMで同じOllamaインスタンスを利用：** OllamaはQwen3-VLをビジョンモデルとテキストモデルの両方として提供でき、メモリを節約できます。',
          '**一部のモデルは音声をそのまま扱えます：** Gemma 4 E4Bのモデルカード（Hugging Face）にはテキスト・画像・音声の入力が記載されていますが、Ollamaのライブラリではgemma4のタグにテキストと画像の入力が記載されています（2026年12月23日に読み取った）。PromptQuorumは音声入力をテストしていないため、このガイドでは音声にwhisper.cppを使います。',
          '**ライセンス（2026年12月23日に読み取った。このガイドで挙げる他のコンポーネントには別のライセンスがあります）：** whisper.cpp MIT（GitHub）、Gemma 4 E4B Apache 2.0（Hugging Faceのモデルカード）、Qwen3 8BとQwen3-VL 8B Apache 2.0（Hugging Faceのモデルカード）、Piper GPL-3.0。元のrhasspy/piperリポジトリ（MITライセンス）はGitHubでアーカイブされており、開発はOHF-Voice/piper1-gplに移っています（最新リリースはv1.9.2、2026年12月15日公開）。こちらはGPL-3.0です。クローズドソース製品にPiperを組み込む前に、このライセンスと各Piper音声のライセンスを確認してください。',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: 'マルチモーダルAIパイプラインとは？',
        content: 'マルチモーダルAIシステムは、複数の種類の入力（音声、画像、テキスト）を受け付け、複数の種類の出力（テキスト、音声）を生成します。OpenAIなどのクラウド事業者はホスト型のマルチモーダルモデルを提供しています。OpenAIの料金ページ（2026年12月23日に読み取った）には、GPT-5.5のようなテキストモデルと並んで、音声と画像を扱う別のリアルタイムモデルが掲載されています。',
        items: [
          '**クラウド方式（ホスト型マルチモーダルモデル）：** 事業者が運用する1つのモデルが、1回のリクエストで複数の種類の入力を受け取ります。モダリティをまたぐ推論はそのモデルの内部で行われ、データは事業者に送られます。',
          '**ローカル方式（このガイド）：** モダリティごとに専門のモデルを用意し、オーケストレーターでつなぎます。モジュール構成で運用コストも抑えられる可能性がありますが、「継ぎ目」が生じます。ビジョンモデルの出力はテキストに変換されてからLLMに渡されます。',
          '**ローカルで構築する理由：** プライバシー（医療画像、社内文書、機密のスクリーンショットは、いずれかのコンポーネントが外部へ送らない限り自分のマシンに残ります）、リクエストごとのAPI料金がないこと、モデルのダウンロード後はオフラインで使えること、カスタマイズ性（どの部品も差し替え可能）です。',
          '**モジュール式の利点：** 各コンポーネントを個別に更新できます。より良いローカルSTTモデルが出たらSTT層だけを、より良いVLMが出たらビジョンモデルだけを差し替えます。パイプラインの他の部分は変わりません。',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: 'コスト：ローカルパイプラインとクラウドAPI価格',
        content: 'ローカルパイプラインにはトークン単位のAPI料金がありません。かかるのは、購入するハードウェアと消費する電気代です。元が取れるかどうかは、クエリ量、代わりに使うクラウドモデル、ハードウェアの価格で決まります。',
        snippetBlocks: [
          { type: 'one-sentence', text: 'ローカルパイプラインにはトークン単位のAPI料金がありませんが、OpenAIはGPT-5.5を入力100万トークンあたり5.00ドル、出力100万トークンあたり30.00ドルと掲載しています（2026年12月23日に読み取った）。入力1,000・出力300トークンのクエリ3,000件で月に約42ドルです。' },
        ],
        columns: ['項目', 'OpenAIの定価', 'ローカル'],
        rows: [
          { '項目': 'GPT-5.5のテキストトークン', 'OpenAIの定価': '入力5.00ドル／出力30.00ドル（100万あたり）', 'ローカル': 'トークン単位の料金なし' },
          { '項目': 'gpt-realtime-2.1の音声', 'OpenAIの定価': '入力32.00ドル／出力64.00ドル（100万あたり）', 'ローカル': 'whisper.cpp＋Piper：トークン単位の料金なし' },
          { '項目': 'gpt-realtime-2.1の画像入力', 'OpenAIの定価': '5.00ドル（100万トークンあたり）', 'ローカル': '自分のGPUのVLM：トークン単位の料金なし' },
          { '項目': '例：テキストクエリ3,000件', 'OpenAIの定価': '月に約42ドル（GPT-5.5）', 'ローカル': 'ハードウェア＋電気代' },
        ],
        note: '価格は、OpenAIの料金ページ（2026年12月23日に読み取った）に載っている100万トークンあたりの定価です（標準ティア、短いコンテキスト）。例は、1日100クエリを30日間、各クエリ入力1,000・出力300トークンと仮定しています。入力300万トークン×5.00ドルと、出力90万トークン×30.00ドルで、合計42ドルです。トークン数はPromptQuorumの仮定であり、測定値ではありません。音声・画像のトークン、他の事業者、OpenAIの新しいモデルは価格が異なります。PromptQuorumはこのガイドのためにハードウェア価格を調べていません。',
      },
      architecture: {
        id: 'architecture',
        title: 'アーキテクチャの概要',
        content: 'ローカルマルチモーダルパイプラインはルーター・オーケストレーターパターンを使用します：入力は境界でタイプ分けされ、適切なモデルにルーティングされ、最終応答を生成する前にオーケストレーターが出力を結合します。',
        items: [
          '**入力タイプ：** マイク音声（音声）、カメラまたはファイル画像（ビジョン）、キーボードテキスト（テキスト）。',
          '**ルーターロジック：** 境界で入力タイプを検出。音声 → STTモデル。画像 → VLM。テキスト → 直接LLM。音声と画像が同時に来た場合は並列処理して結合。',
          '**モデルレジストリ：** 各入力タイプは適切なモデルを呼び出してテキスト説明/転写を返すハンドラー関数にマッピングされます。',
          '**オーケストレーター：** 全モデル出力を収集し、テキストLLM用の単一プロンプトに結合し、LLM応答を取得し、音声出力のTTSまたは画面テキストにルーティングします。',
          '**出力タイプ：** 音声応答（Piper TTS）、画面上のテキスト、または他のシステムとの統合用構造化データ（JSON）。',
          '**並列処理：** STTとVLMは同時に処理できます。画像についての音声の質問なら、両方を並列に処理でき、待ち時間は両者の合計ではなく、遅いほうの処理にほぼ等しくなります。',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: 'コンポーネントスタック',
        content: '記載されたモデルサイズと各コンポーネントの役割を含む、スタック全体です。',
        snippetBlocks: [
          { type: 'one-sentence', text: '2026年12月23日に読み取ったサイズでは、別々のモデルを使うスタックの合計は約16 GB以上です。Whisper large（3.9 GB）＋Gemma 4 E4B（6.6〜9.5 GB）＋Qwen3 8B（5.2 GB）で、Piper TTSはCPUで動きます。' },
          { type: 'plain-terms', text: 'Qwen3-VL 8B（6.2 GB）をビジョンモデルとテキストモデルの両方に使えば、合計は約10 GBに下がります。写真と会話を1つのモデルで処理し、音声はWhisper、音声出力はPiperが引き続き担当します。' },
        ],
        columns: ['層', 'ツール', 'モデル', '記載サイズ', '役割'],
        rows: [
          { '層': 'STT', 'ツール': 'whisper.cpp', 'モデル': 'Whisper large-v3', '記載サイズ': '3.9 GB', '役割': '音声 → テキスト転写' },
          { '層': 'ビジョン', 'ツール': 'Ollama', 'モデル': 'Gemma 4 E4B', '記載サイズ': '6.6〜9.5 GB', '役割': '画像 → テキスト説明' },
          { '層': '推論', 'ツール': 'Ollama', 'モデル': 'Qwen3 8B Q4', '記載サイズ': '5.2 GB', '役割': 'テキスト → テキスト応答' },
          { '層': 'TTS', 'ツール': 'Piper', 'モデル': 'en_US-lessac-medium', '記載サイズ': 'CPUのみ', '役割': 'テキスト → 音声出力' },
          { '層': '合計（別々のモデル）', 'ツール': '', 'モデル': '', '記載サイズ': '約16 GB以上', '役割': 'パイプライン全体' },
        ],
        note: 'サイズは、whisper.cpp READMEのメモリ表とOllamaライブラリのダウンロードサイズ（2026年12月23日に読み取った）によるものです。提供元が記載したサイズを足し合わせたもので、実測のVRAMではなく、PromptQuorumはVRAMを測定していません。Gemma 4 E4Bの範囲（6.6〜9.5 GB）はOllamaがgemma4:e4bタグに記載する範囲で、合計の下限には6.6 GBのビルドを使っています。',
        callouts: [
          { type: 'tip', text: 'Gemma 4 E4BとQwen3 8Bを別々に使う代わりにQwen3-VL 8Bを使うと、サイズの合計を約10 GBに抑えられます。Qwen3-VLは画像の説明とテキスト推論を1つのモデルで担当するため、別のVLMは不要です。' },
          { type: 'tip', text: '代替のVLM：[Qwen3-VL 8B](/ja/power-local-llm/local-vision-models-llava-ollama-2026)（Ollamaで6.2 GBのダウンロード）。Qwenのモデルカードには32言語のOCRが記載されています。自分のドキュメントでGemma 4 E4Bと比べてください。中国語、日本語、韓国語のドキュメントを扱うなら試す価値があります。' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: 'マルチモーダル向けハードウェア階層',
        content: '能力とメモリの順に並べた5つのハードウェア構成です。「実行可能」の列は、2026年12月23日に読み取ったモデルサイズ（クイックファクト参照）を当てはめたものです。PromptQuorumはこれらの構成をテストしていません。',
        columns: ['ティア', 'GPU', 'RAM', '実行可能'],
        rows: [
          { 'ティア': 'エントリー', 'GPU': 'RTX 3060 12 GB', 'RAM': '16 GB', '実行可能': 'Whisper small＋Qwen3-VL 8B（約7 GB）' },
          { 'ティア': 'ミッド', 'GPU': 'RTX 4070 12 GB', 'RAM': '32 GB', '実行可能': 'Whisper large＋Qwen3-VL 8B（約10 GB）' },
          { 'ティア': 'ハイ', 'GPU': 'RTX 4090 24 GB', 'RAM': '64 GB', '実行可能': '別々のスタック（約16 GB以上）' },
          { 'ティア': 'Appleミッド', 'GPU': 'M5 Pro', 'RAM': '48 GB統合', '実行可能': 'Whisper large＋Qwen3-VL 8B＋Qwen3 8B（約15 GB）' },
          { 'ティア': 'Appleハイ', 'GPU': 'M5 Max', 'RAM': '128 GB統合', '実行可能': 'Whisper large＋Gemma 4 31B＋Qwen3 8B' },
        ],
        note: 'サイズは、whisper.cpp READMEのメモリ表とOllamaライブラリのダウンロードサイズ（2026年12月23日に読み取った）によるもので、実測のVRAMではありません。コンテキスト用メモリ、OS、他のアプリは別に必要です。「ミッド」ではGemma 4 E4B＋Qwen3 8Bを分ける構成（約16 GB以上）はモデルの入れ替えが前提、「ハイ」ではGemma 4 12B（ダウンロード7.7〜8.0 GB）＋Qwen3 8B＋Whisper largeも選べます。「Appleミッド」ではmacOSや他のアプリもメモリを使い、「Appleハイ」のGemma 4 31Bはダウンロード19〜20 GBで、記載サイズでは余裕があります。Appleは、M5 Proを24・48・64 GB、M5 Maxを最大128 GBのユニファイドメモリと記載しています（apple.com MacBook Proの仕様、2026年12月23日に読み取った）。',
        callouts: [
          { type: 'tip', text: '128 GBユニファイドメモリのM5 Maxなら、記載サイズでWhisper large（3.9 GB）、Gemma 4 31B（ダウンロード19〜20 GB）、Piperを同時に載せる余裕があります。PromptQuorumはテストしていません。' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: 'ユースケース1：音声制御ドキュメントアナライザー',
        content: '**ドキュメント画像について質問を話しかけると、パイプラインが音声を転写し、ドキュメントを視覚的に処理し、回答を読み上げます。**',
        items: [
          '**例：** 請求書を撮影して「合計金額と支払期限はいつですか？」と尋ねます。',
          '**パイプライン：** Whisperが質問を転写 → 画像をGemma 4 E4BまたはQwen3-VLに送信 → VLMが請求書のテキストと構造を抽出 → LLMが質問とVLMの出力を結合 → Piperが回答を読み上げます。',
          '**プロンプト：** 「こちらが画像です：[VLMの説明]。ユーザーの質問：[転写]。画像の内容に基づいて質問に答えてください。」',
          '**候補のVLM：** 請求書やドキュメントのOCRには、Qwen3-VL 8BまたはGemma 4 E4B。自分の請求書で比較してください。',
          '**プライバシー面の価値：** 診療記録、法的文書、財務諸表は自分のマシンで処理されます。データが外へ出るかどうかは使うコンポーネントと設定によるため、ネットワーク通信を確認してください。',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: 'ユースケース2：ビジュアルQ&Aアシスタント',
        content: '**カメラをオブジェクトやシーンに向け、口頭で質問し、音声回答を受け取ります。**',
        items: [
          '**用途：** 倉庫の在庫確認（棚を撮影して「SKU-4429は何個ありますか？」と尋ねる）、現場点検（機械の損傷を撮影して何が写っているか尋ねる。AIの回答は安全性の評価ではないため、運転しても安全かどうかは資格のある人が判断します）、アクセシビリティ（視覚障害のある方のために物体を説明する）。',
          '**実装：** カメラのフレームを取得し（OpenCVの`cv2.VideoCapture(0).read()`）、JPEGで保存して、Whisperの転写とともにVLMに渡します。',
          '**候補のモデル：** 一般的な物体・シーンの理解には、Gemma 4 E4BまたはQwen3-VL 8B。',
          '**レイテンシ：** RTX 4070で、画像取得＋VLM＋LLM＋TTSの合計が約3〜6秒（大まかな推定で、PromptQuorumは測定していません）。単純な物体識別なら、より小さいVLM（Moondream 2）で短縮できます。',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: 'ユースケース3：会議転写 + スライド分析',
        content: '**会議中継続してWhisperを実行して転写を構築しながら、定期的にスライドのスクリーンショットをVLM分析のために取得します。終了時に転写 + スライドコンテンツを組み合わせてローカルサマリーを作成 — どのコンポーネントもクラウドサービスを使わない場合です。**',
        items: [
          '**STT：** 会議中に自分で集めた音声の区切りに対してfaster-whisperを実行します（transcribe関数はセグメントをジェネレーターとして返します）。セグメントを転写バッファにためます。',
          '**ビジョン：** 新しいスライドが表示されたら（画面キャプチャの差分で検出）、スクリーンショットを撮ってGemma 4 E4Bに渡し、説明を得ます。',
          '**結合：** 会議の終了時（またはオンデマンド）に、転写とスライドの説明をQwen3 8Bに渡します：「この会議を要約し、アクション項目を挙げてください。転写：[...]。スライドの内容：[...]。」',
          '**出力：** 音声で読み上げる要約（Piper TTS）と、ローカルに保存するテキストファイル。',
          '**GDPR面の価値：** クラウドのコンポーネントを使わず、ここで説明した方法で動かす場合、会議の処理は自分のマシンの中で完結し、音声、転写、スライドはクラウドサービスに送られません。法務、医療、企業の場面でGDPRの要件を満たすかどうかは、法的根拠、保存方針、その他の対策によって決まります。コンプライアンス担当に相談してください。会議で人を録音するには、現地の法律に基づく本人の同意など別の法的根拠も必要です。',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: 'ユースケース4：ローカルアクセシビリティツール',
        content: '**ローカルマルチモーダルパイプラインは、視覚または運動障害のあるユーザー向けのスクリーンリーダーおよび音声制御UIアシスタントとして機能できます — オフラインで動作するため、どのコンポーネントも外部へ通信しない限り、画面の内容がクラウドのアクセシビリティサービスへ送られることはありません。**',
        items: [
          '**スクリーンリーダー：** 2秒ごとにスクリーンショットを撮る → Gemma 4 E4Bが画面の内容を説明する → Piperが読み上げます。音声コマンド（Whisper）を加えれば、次に何を説明するかを指示できます。',
          '**音声ナビゲーション：** Whisperが音声コマンドを転写 → LLMが意図を解釈 → pyautoguiでキーボードやマウスの操作を実行します。インターネットは不要です。',
          '**プライバシー面の利点：** 障害のある方は、医療ポータルや金融口座のような機微な場面でアクセシビリティツールを使うことが多くあります。ローカルのツールなら、どのコンポーネントもネットワーク通信をしない限り、画面の内容は自分のマシンに残ります（自分の環境で確かめてください）。',
          '**接続が限られる環境での利用：** モデルのダウンロード後は、インターネット接続なしでパイプラインを動かせます。病院、官公庁の建物、インターネットが制限された地域で役立つ場合があります。',
          '**アクセシビリティ用のモデル選び：** 軽めの画面説明にはMoondream 2（Ollamaで1.7 GBのダウンロード、2Kトークンのコンテキストウィンドウ）、より豊かな説明にはGemma 4 E4B（6.6 GBのダウンロード）。PromptQuorumは速度を測定していません。',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: 'ユースケース5：ローカルセキュリティカメラ分析',
        content: '**IPカメラからフレームを取得し、動作検出をローカルで実行し、動きが検出された場合にのみVLM分析をトリガーします — クラウドカメラサービスやサードパーティビデオストレージなしで。**',
        items: [
          '**フレーム取得：** OpenCVで、RTSP経由のIPカメラから5〜10秒ごとにフレームを取得します（`cv2.VideoCapture("rtsp://camera-ip:554/stream")`）。USBカメラならデバイス番号0を使います。',
          '**動き検出：** `cv2.absdiff()`で連続するフレームの差分を計算し、動きのしきい値を下回るフレームは飛ばします。静止した無人の場面でVLMを無駄に呼ばずに済みます。',
          '**VLM分析：** 動きを検出したら、フレームをVLMに送ります：「何が起きているか説明してください。人はいますか？ 何をしていますか？」',
          '**通知：** 応答が人や異常を示したら、ローカルのデスクトップ通知とPiper TTSの音声案内（「玄関に人を検知しました」）を出します。クラウドの通知サービスは不要です。',
          '**プライバシー面の利点：** Ringのプランページ（2026年12月23日に読み取った）によると、同社のドアベルやカメラの動き検知ビデオはクラウドに最長180日間保存され、その履歴にはRingの有料プランへの加入が必要です（[ring.com](https://ring.com/protect-plans)）。この構成では映像が自分のハードウェアに残り、既定では購読も第三者への映像保存もありません。公共の場所、近隣の人、従業員を撮影すると違法になる場合があります（GDPRの家庭内利用の例外は通常これに当てはまりません）。先に現地の法律と掲示の規則を確認してください。',
          '**VLMの選択：** 軽いフレーム説明にはMoondream 2（Ollamaで1.7 GBのダウンロード）、より豊かなシーン説明にはGemma 4 E4B（6.6 GBのダウンロード）。PromptQuorumはフレームごとの速度を測定していません。',
          '**ハードウェアの補足：** Appleは、M6搭載のMac miniをアイドル時4 W、最大70 Wの消費電力と記載しています（Appleサポート、2026年12月23日に読み取った）。PromptQuorumはこのスタックの消費電力を測定していません。',
        ],
        callouts: [
          { type: 'warning', text: 'これは一般的な情報であり、法的助言ではありません。人の録音、カメラ、音声・生体データに関するルールは国ごとに異なります（たとえばEUのGDPR、イリノイ州のBIPA、日本のAPPI、中国のPIPL、韓国のPIPA）。お住まいの地域の録音・プライバシーのルールを確認し、弁護士またはデータ保護責任者に相談してください。法的根拠がない限り、ビジョンモデルで顔や声から特定の個人を識別しないでください（GDPR第9条は、個人を一意に識別するために処理される生体データを対象とします）。' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'Pythonオーケストレーターの構築',
        content: '非同期のPythonオーケストレーターが、入力を適切なモデルへ振り分けて出力を結合します。asyncioを使うと、STTと画像処理を並列に実行できます。コマンドは、2026年12月23日に読み取ったwhisper.cppとPiperのドキュメントに沿っています。PromptQuorumは、このレビューの一環としてこのスクリプトを実行していません。このスクリプトは、使用後に一時的な録音とPiperの音声ファイルを削除します。文字起こしを記録する場合は、自分で保存期間のルールを追加してください。ループはマイクを5秒ごとの区間で連続して録音するため、実行前に周囲の人へ知らせてください。',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: 'パフォーマンス最適化',
        content: 'マルチモーダルスタック全体の待ち時間を減らす主な最適化です。このガイドの時間の数値は大まかな推定であり、PromptQuorumの測定値ではありません：',
        snippetBlocks: [
          { type: 'one-sentence', text: '大きな最適化は2つです。(1) 音声と画像の両方があるときは、asyncioでSTTとVLMを並列に実行する。(2) LLMの出力を文ごとにTTSへストリーミングし、LLMの完了前に音声を始める。' },
          { type: 'plain-terms', text: '例示の数値（測定値ではありません）：並列化しない場合は、STT（0.5秒）→ VLM（3秒）→ LLM（1秒）→ TTS（0.1秒）で合計4.6秒です。STTとVLMを並列にすると、max(STT, VLM)（3秒）→ LLM（1秒）→ TTS（0.1秒）で4.1秒になります。TTSのストリーミングを加えると、ユーザーは4.6秒ではなく3.5秒で音声を聞き始めます。' },
        ],
        items: [
          '**STTとVLMの並列実行：** `asyncio.gather(transcribe_audio(), describe_image())`で両方を同時に実行します。短いほうの処理時間が、短縮できる最大です。',
          '**モデルをメモリに置いたままにする：** Ollamaは既定で、最後のリクエストから5分間モデルを読み込んだままにします。変更にはkeep_aliveリクエストパラメータまたはOLLAMA_KEEP_ALIVE変数を使います（Ollama FAQ、2026年12月23日に読み取った）。ストリームモードのwhisper.cppは読み込まれたままです。クエリごとのモデル再読み込みは避けてください。',
          '**LLM → TTSのストリーミング：** ストリーミングされるLLM出力で文の区切り（`.`、`!`、`?`）を検出し、完成した文をLLMが生成を続ける間にPiperへ渡します。',
          '**VRAM管理：** VRAMに余裕がない場合は、画像処理のあとにkeep_aliveを0にしたリクエスト（または`ollama stop <モデル名>`）でVLMをアンロードしてから、テキストLLMを読み込みます（Ollama FAQ）。入れ替えのたびに読み込みの待ち時間が加わります。このためにOllamaのdeleteエンドポイントは使わないでください。モデルがディスクから削除されます。',
          '**Qwen3-VLをVLMとLLMの兼用にする：** モデル切り替えのオーバーヘッドがなくなります。1つのモデルが画像の説明とテキスト推論を担当します。Qwenのモデルカードには「Text Understanding on par with pure LLMs」とあります。自分のプロンプトでQwen3 8Bと比べてください。',
          '**Piperを読み込んだままにする：** Piperのコマンドラインは呼び出しのたびに音声モデルを読み込みます。Piperのドキュメントは、繰り返し使うには遅いとして、代わりにHTTPサーバー（python3 -m piper_tts.http_server -m en_US-lessac-medium、ポート5000）を勧めています。LLMが生成する間、完成した文を順に渡します。',
          '**無音まで録音する：** 固定の録音ウィンドウは、文を途中で切ったり、無音の時間を足したりすることがあります。代わりに、信号が短時間静かなままになるまで録音します。たとえばffmpegのsilencedetectフィルターや音声区間検出ライブラリを使い、転写が空のときは応答しないようにします。',
          '**言語を設定する：** whisper-cliは既定で英語（-l en）です。-l ja、-l ko、-l de、または-l autoを指定し、多言語のモデルファイル（ggml-small.bin、ggml-small.en.binではない）を使います。whisper-cliは初期プロンプトを渡す--promptも受け付けるので、専門用語を入れておけます。回答の言語に合うPiper音声を選びます。',
          '**読み上げる前にモデル出力を整える：** Markdownの記号は読み上げると不自然です。LLMには平易な文で答えるよう頼み、残った記号は取り除きます。Ollamaは思考モデルの推論を別のフィールドで返し、thinkパラメータをfalseにすると思考の出力を求めません。最初の音声が出るまでの待ち時間を短くできる場合があります（Ollamaのドキュメント、2026年12月23日に読み取った）。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '制限事項',
        content: '**ローカルのマルチモーダルパイプラインは、GPT-5.5のような単一の最先端クラウドモデルではありません。** 差を知っておくと、回避策を立てやすくなります。',
        items: [
          '**モダリティの継ぎ目：** ビジョンの出力はテキストに変換されてからテキストLLMに渡されます。LLMは画像の特徴を直接推論できず、画像のテキスト説明について推論します。微妙な視覚的推論が必要なタスクでは情報が失われます。',
          '**リアルタイム動画は非対応：** ここで使うローカルVLMは単一のフレームを処理し、連続した動画は処理しません。動画では0.5〜2 FPSでフレームを抽出して順に処理するため、「この動画の直近5秒に何が起きたか」には答えられません。',
          '**VLMの品質差：** 複雑なインフォグラフィック、手書き文字、あいまいな場面、幅広い一般知識が必要なタスクでは、ローカルのビジョンモデル（Gemma 4 E4B、Qwen3-VL 8B）は大型クラウドモデルより精度が低いことがあります。PromptQuorumはベンチマークしていません。自分の画像で試してください。',
          '**VRAMの圧迫：** 別々のモデルを1つのGPUで同時に動かすには、メモリの慎重な管理が必要です。別々のモデルのスタック（記載サイズで約16 GB）は12 GBのGPUに収まらず、収まらないモデルはメモリ不足（OOM）エラーで失敗することがあります。',
          '**クラウドとのレイテンシ比較：** ローカルパイプラインは自分のハードウェアで複数のモデル呼び出しをつなげますが、クラウドAPIは事業者のサーバーで処理します。PromptQuorumはどちらもベンチマークしていません。自分の入力で両方を測ってください。',
          '**一貫性：** ローカルモデルは、画像の説明でもLLMの応答でもハルシネーション（事実と異なる内容の生成）を起こすことがあります。重要な出力は確認してください。',
          '**信頼できない画像・音声のコンテンツ：** OWASPは、無害なテキストに添えた画像に隠した指示によるマルチモーダルなプロンプトインジェクションを、LLM01:2025 Prompt Injectionに含めています（2026年12月23日に読み取った）。写真やスクリーンショット内のテキストは、画像の説明の一部としてLLMに届きます。確認の手順なしに、そこから得たコマンド（ユースケース4のpyautogui操作など）を実行させないでください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '完全にデバイス上で動くGPT-4Vの代替には何がありますか？',
            a: 'Ollama経由で使えるオープンウェイトのビジョン言語モデルが、自分のハードウェア上でOpenAI GPT-4Vの代わりになります。8〜12 GBのGPUならQwen3-VL 8B（ダウンロード6.2 GB、256Kコンテキスト）とGemma 4 E4B（6.6〜9.5 GB、128Kコンテキスト）、24 GBのカードや32 GB以上のユニファイドメモリのApple SiliconならGemma 4 31B（19〜20 GB）やQwen3-VL 32B（21 GB）です（サイズはOllamaライブラリ、2026年12月23日に読み取った）。画像とテキストを1回のリクエストで処理でき、クラウドAPIは関与しません。複雑なインフォグラフィック、手書き文字、幅広い一般知識が必要なタスクでは、大型クラウドモデルより精度が低いことがあります。自分の画像で試してください。音声の入出力を加えるには、このガイドのとおりwhisper.cppとPiperを組み合わせます。',
          },
          {
            q: 'ビジョンとテキスト推論を1つのモデルで済ませられますか？',
            a: 'はい。Qwen3-VL 8Bは画像理解とテキスト推論を1つのモデルで担当するため、Gemma 4 E4BとQwen3 8Bを別々に使う構成は不要です。記載サイズでは、合計が約16 GBから約10 GB（Whisper largeを含む）に下がり、Ollama APIの呼び出しも1つ減ります。Qwenのモデルカードには「Text Understanding on par with pure LLMs」とあります。PromptQuorumは専用のQwen3 8Bとの比較をしていないため、自分のプロンプトで両方を試してください。',
          },
          {
            q: 'ローカルのマルチモーダルパイプラインで動画入力はどう扱いますか？',
            a: 'OpenCV（`cv2.VideoCapture`）で動画からフレームを抽出し、各フレームをVLMで個別に処理します。1分の動画を1 FPSで処理すると60フレームです。1フレームに2〜5秒かかるなら（大まかな推定で、PromptQuorumの測定値ではありません）、動画全体の分析に2〜5分かかります。リアルタイムの監視なら、2〜3秒に1フレームだけ処理し、動き検出で静止したフレームを飛ばします。この方法は単一のフレームを見るもので、フレームをまたぐ物体の追跡や時間的な流れは、それだけでは扱えません。',
          },
          {
            q: 'マルチモーダルスタック全体に必要なGPUのVRAMは最低どれくらいですか？',
            a: '2026年12月23日に読み取ったサイズを合計すると、VRAMを共有する構成（全モデルを同時に読み込む）は、Whisper large（3.9 GB）、Gemma 4 E4B（6.6〜9.5 GB）、Qwen3 8B（5.2 GB）で、コンテキスト用メモリを除いて約16 GB以上です（9.5 GBのバリアントなら約19 GB）。Qwen3-VL 8B（6.2 GB）がVLMとテキストLLMを兼ねるなら、Whisper largeとの合計で約10 GB、Whisper smallなら約7 GBです。12 GBのGPU（RTX 4070）には兼用の構成が収まります。別々のモデルのスタックには、24 GBのGPUまたはモデルの入れ替えが必要です。8 GBのGPUでは、小さいモデルやより強い量子化を使い、画像とテキストのクエリの間でモデルを入れ替えます。PromptQuorumはVRAMを測定していません。',
          },
          {
            q: 'マルチモーダルパイプラインでPDFを処理できますか？',
            a: '直接はできません。ローカルVLMは画像を受け付け、PDFは受け付けません。まずpdf2image（`pip install pdf2image`）またはpypdfium2（`pip install pypdfium2`）でPDFのページを画像に変換し、各ページ画像をVLMに個別に渡します。10ページのPDFなら10個の画像説明ができ、それらをまとめてテキストLLMに渡して分析や要約をします。ネイティブのPDF対応より遅く、構造化された文書ではうまくいく場合があります。結果は元のページと照合してください。',
          },
          {
            q: 'ローカルのマルチモーダルパイプラインは、医療や法務の用途でGDPRに準拠できますか？',
            a: '動作中にネットワーク通信が発生しないローカルのパイプラインは、データ転送のリスクを下げますが、GDPRに準拠するかどうかは、法的根拠、データ保護影響評価、保存期間、データ侵害時の手順によって決まり、データの置き場所だけでは決まりません。Wireshark（ネットワーク解析ツール）で、パイプラインのプロセスが外向きのパケットを送っていないか確かめてください。オーケストレーターが会話履歴や画像ファイルを保存する場合、その保存先には厳格な保存期間とアクセス管理の要件が適用されます。揮発性メモリか、保存期間を文書化した暗号化ローカルストレージを使ってください。医療・法務の用途では、法務・コンプライアンス部門に相談してください。これは一般的な情報であり、法的助言ではありません。お住まいの国の録音とプライバシーのルールを確認してください。',
          },
          {
            q: 'マルチモーダルパイプラインにウェブ検索を追加できますか？',
            a: 'はい。ただしウェブ検索はクエリのテキストを検索サービスに送るため、パイプラインは完全なオフラインではなくなります。オーケストレーターとテキストLLMの間に検索ステップを入れ、お好みの検索APIまたはローカルのRAGシステム（AnythingLLM、PrivateGPT）で、推論の前に文脈を取得します。LLMは、転写、画像の説明、検索結果を合わせて推論します。検索にかかる時間だけ待ち時間が増えますが、画像分析とあわせて最新の出来事についての質問に答えられます。',
          },
          {
            q: 'マルチモーダルスタック全体を24時間365日動かすと、電気はどれくらい使いますか？',
            a: 'PromptQuorumはこのパイプラインを測定していないため、以下は2026年12月23日に読み取った公開数値からの上限・下限です。Appleサポートは、M6搭載のMac miniをアイドル時4 W・最大70 W、M5 Pro搭載のMac mini（64 GB構成）をアイドル時6 W・最大145 Wと記載しています。NVIDIAは、GeForce RTX 4070の総グラフィックス電力を200 W、RTX 4090を450 Wと記載しています（グラフィックスカードのみ）。米国エネルギー情報局は、2026年10月の住宅用の平均価格を1 kWhあたり18.64セントと報告しています（暫定値）。730時間（1か月）で、アイドル時4 Wを続けた場合は約0.54ドル、6 Wは約0.82ドルです。最大消費電力を続けた場合は、約9.53ドル（70 W）、19.73ドル（145 W）、27.21ドル（200 W）、61.23ドル（450 W）になります。実際の消費はこの範囲の間で、パイプラインを動かす頻度によります。日本の電気料金は米国の平均と異なります。',
          },
          {
            q: '日本語、韓国語、ドイツ語の音声でパイプラインを使えますか？',
            a: 'はい。設定を合わせれば使えます。whisper-cliは既定で英語のため、-l ja、-l ko、-l de（または-l auto）を指定し、.enファイルではなくggml-small.binのような多言語のモデルファイルを使います（whisper.cppのコマンドラインのソース、2026年12月23日に読み取った）。Piperの音声一覧にはja_JP、ko_KR、de_DEの音声があり、たとえばja_JP-hi_fi_captain-medium、ko_KR-kss-medium、de_DE-thorstenの音声です（PiperのVOICES.mdとHugging Faceのrhasspy/piper-voicesリポジトリ、2026年12月23日に読み取った）。Qwen3-VL 8Bのモデルカードには32言語のOCRが記載されています。PromptQuorumはこれらの言語での認識精度をテストしていません。自分の録音で試してください。',
          },
          {
            q: 'Gemma 4は音声を直接受け付けるので、Whisperを省けますか？',
            a: 'Hugging FaceのGemma 4 E4Bのモデルカードには、テキスト・画像・音声の入力とテキスト出力が記載されていますが、Ollamaのライブラリではgemma4のタグにテキストと画像の入力しか記載されていません（どちらも2026年12月23日に読み取った）。電子書籍Edge AI Engineering（mjrovai.github.io、2026年12月23日に読み取った）は、Raspberry PiではOllamaがまだ音声入力に対応していないが、llama.cppは対応していると述べています。PromptQuorumは音声入力をテストしていません。ランタイムがOllamaなら、音声認識にはwhisper.cppを使い続けてください。',
          },
          {
            q: '部品を自分でつなぐ代わりに、オールインワンの選択肢はありますか？',
            a: 'LocalAIが一例です。リポジトリのREADME（MITライセンス、2026年12月23日に読み取った）には、テキスト、ビジョン、音声認識、音声合成を1つのAPIで扱い、80を超えるバックエンドに対応すると書かれています。別のサーバーとして自分でインストールし、保護する必要があり、PromptQuorumはテストしていません。このガイドのオーケストレーターは代わりにwhisper.cpp、Ollama、Piperを直接呼び出すため、各コンポーネントを差し替えやすいままです。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'ソース',
        items: [
          '[GitHubのwhisper.cpp](https://github.com/ggml-org/whisper.cpp) — STTコンポーネントのソース、MITライセンス、メモリ表（2026年12月23日に読み取った）。',
          '[GitHubのfaster-whisper](https://github.com/SYSTRAN/faster-whisper) — 音声のない部分を飛ばすSilero VADフィルターを備えたPython版STTの代替（2026年12月23日に読み取った）。',
          '[OllamaライブラリのGemma 4](https://ollama.com/library/gemma4) — ダウンロードサイズとコンテキストウィンドウ（2026年12月23日に読み取った）。',
          '[Hugging FaceのGemma 4 E4Bモデルカード](https://huggingface.co/google/gemma-4-E4B-it) — ライセンス、パラメータ、入力の種類。',
          '[OllamaライブラリのQwen3-VL](https://ollama.com/library/qwen3-vl)と[Qwen3-VL 8Bモデルカード](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — サイズ、ライセンス、OCR対応言語。',
          '[OllamaライブラリのQwen3](https://ollama.com/library/qwen3)と[Qwen3 8Bモデルカード](https://huggingface.co/Qwen/Qwen3-8B) — サイズ、ライセンス、思考モード。',
          '[Ollamaのドキュメント](https://docs.ollama.com/faq) — keep_aliveとモデルのアンロード、[思考モード](https://docs.ollama.com/capabilities/thinking)。',
          '[GitHubのPiper TTS（piper1-gpl）](https://github.com/OHF-Voice/piper1-gpl) — TTSコンポーネント、[コマンドライン](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md)、[HTTPサーバー](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md)、[音声一覧](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)。アーカイブされた元の[rhasspy/piper](https://github.com/rhasspy/piper)はMITライセンスです（2026年12月23日に読み取った）。',
          '[GitHubのCoqui TTS](https://github.com/coqui-ai/TTS) — 音声クローニング対応の代替TTS。',
          '[OpenAI APIの料金](https://developers.openai.com/api/docs/pricing) — GPT-5.5とリアルタイムモデルの定価（2026年12月23日に読み取った）。',
          '[Appleサポート：Mac miniの消費電力](https://support.apple.com/ja-jp/103253)と[MacBook Proの仕様](https://www.apple.com/jp/macbook-pro/specs/) — アイドル時と最大の電力、メモリの選択肢。',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/ja-jp/geforce/graphics-cards/40-series/rtx-4070-family/)と[RTX 4090](https://www.nvidia.com/ja-jp/geforce/graphics-cards/40-series/rtx-4090/) — 総グラフィックス電力。',
          '[米国エネルギー情報局：Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — 住宅用電気の平均価格。',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — マルチモーダルなプロンプトインジェクションのリスク。',
          '[Ringの保護プラン](https://ring.com/protect-plans) — Ringが動き検知ビデオを保存する場所。',
          '[Edge AI Engineering：Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — Raspberry Pi上の音声・画像パイプライン。Ollamaとllama.cppの音声入力対応の違い。',
          '[GitHubのLocalAI](https://github.com/mudler/LocalAI) — オールインワンのローカルAPIサーバー（MITライセンス）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ローカル音声認識2026：Whisper.cpp vs faster-whisper](/ja/power-local-llm/local-whisper-stt-comparison) — STTコンポーネントの詳細解説。',
          '[ローカルビジョンモデル2026：LLaVA、Llama 3.2 Vision、Ollama](/ja/power-local-llm/local-vision-models-llava-ollama-2026) — ビジョンコンポーネントの詳細解説。',
          '[ローカルTTSと音声クローニング2026](/ja/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTSコンポーネントの詳細解説。',
          '[2026年：完全オフライン音声アシスタントの構築](/ja/power-local-llm/build-local-voice-assistant-2026) — 音声のみのバージョン（ビジョンなし、よりシンプル）。',
          '[ローカルLLMハードウェアガイド](/ja/local-llms/local-llm-hardware-guide) — マルチモデルパイプライン向けハードウェア選択。',
          '[LLM量子化の解説](/ja/local-llms/llm-quantization-explained) — 量子化で限られたVRAMに複数のモデルを収める方法。',
          '[pyVideoTransレビュー](/ja/power-local-llm/pyvideotrans-review) — 音声認識、字幕翻訳、音声合成、動画の結合を一続きにした既成のパイプライン。ローカルまたはクラウドのエンジンを使います。PromptQuorumはテストしていません。',
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-zh.webp',
    title: '本地多模态AI流水线2026：离线整合语音、视觉与文本模型',
    seoTitle: '本地多模态AI流水线2026：语音+视觉+文本模型离线整合',
    intro:
      '本地多模态AI流水线把针对各模态的专用模型组合起来：语音输入用 whisper.cpp，图像理解用 Gemma 4 E4B 或 Qwen3-VL，文本推理用 Ollama 的大语言模型，语音输出用 Piper TTS，再由编排器串成一个系统，模型下载完成后可以离线运行。它是 OpenAI GPT-4V、GPT-5.5 这类云端多模态模型的设备端替代方案：没有哪个单一模型什么都懂，但编排器会把每种输入交给合适的模型，并合并输出。本指南介绍如何用这些开源组件搭建本地多模态流水线，内容包括架构、组件堆栈、硬件层级、五个实用场景，以及并行处理语音和图像输入的 Python 异步编排器。',
    metaDescription:
      '2026年搭建GPT-4V的设备端替代方案：whisper.cpp、Gemma 4、Qwen3-VL、Ollama 和 Piper TTS，附模型大小、硬件层级和 Python 代码。',
    twitterDescription:
      '2026年本地多模态AI：在自己的硬件上运行类似GPT-4V的方案。Whisper STT + Gemma 4 / Qwen3-VL 视觉 + Ollama 大语言模型 + Piper TTS，附模型大小、硬件层级和 Python 代码。',
    leadAnswerBlock:
      '**按列出的模型大小相加，语音、视觉和文本的本地流水线在用 Qwen3-VL 8B 同时处理图像和文本时约为 10 GB；若使用分开的模型，约为 16 GB 或更多（厂商列出的大小，读取于2026年12月23日，不含上下文内存）。** PromptQuorum 未测量 GPU 内存。',
    readTime: '阅读约18分钟',
    educationalLevel: 'Advanced',
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**本地多模态流水线由四个分开的模型协同编排而成，不是 GPT-5.5 那样的单一模型。** whisper.cpp 处理语音，视觉语言模型（Gemma 4 E4B 或 Qwen3-VL）处理图像，大语言模型负责文本推理，Piper 负责语音输出。编排器把输入交给合适的模型，并合并输出。',
          '**Qwen3-VL 8B 可以同时充当视觉语言模型和文本大语言模型。** 它在一个模型里接受文本和图像，使模型大小之和从约 16 GB 或更多（分开的模型）降到约 10 GB（Whisper large 3.9 GB + Qwen3-VL 8B 6.2 GB）。Qwen 的模型卡写明“Text Understanding on par with pure LLMs”；PromptQuorum 未将其与 Qwen3 8B 比较。',
          '**按列出的大小看硬件：** 12 GB 显卡（RTX 3060 或 RTX 4070）可放下单模型方案；分开的模型（约 16 GB 或更多）需要 RTX 4090 这类 24 GB 显卡，或统一内存足够的 Apple Silicon Mac。上下文所需内存另算。',
          '**五个实用场景值得投入这套复杂度：** 语音控制的文档分析、带语音交互的视觉问答、会议转录加幻灯片分析、本地读屏无障碍工具，以及本地安防摄像头分析。',
          '**异步编排可以缩短等待时间。** 同时有音频和图像输入时，语音识别和视觉分析可以并行，文本大语言模型等两者都完成后再生成合并的回答。',
          '**把大语言模型的输出流式传给 TTS，可以缩短感知到的等待时间。** 大语言模型还在写后面的内容时，就从第一个完整句子开始生成音频。',
          '**这不是 GPT-5.5。** 分开的模型会产生“接缝”：视觉模型的描述以文本形式交给大语言模型，会损失一部分跨模态推理。复杂的多模态任务上，质量可能低于大型云端模型，但对结构化文档和清晰照片可能够用；请用自己的素材测试。',
          '**设置说话的语言。** whisper-cli 在没有指定时使用英语（默认 -l en）；请传入 -l zh、-l ja、-l ko 或 -l auto，使用 ggml-small.bin 这类多语言模型文件而不是 .en 文件，并选择同一语言的 Piper 语音。',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '快速概览',
        items: [
          '**大小之和，分开的模型（约数）：** 约 16 GB 或更多，即 Whisper large 3.9 GB（whisper.cpp README 的内存表）+ Gemma 4 E4B 6.6–9.5 GB（Ollama 为 gemma4:e4b 标签列出的范围；按 9.5 GB 计，合计约 19 GB）+ Qwen3 8B 5.2 GB（Ollama 库的下载大小，读取于2026年12月23日），不含上下文内存。Piper 在 CPU 上运行。PromptQuorum 未测量显存。',
          '**简化堆栈（约数）：** 约 10 GB，即 Whisper large 3.9 GB + Qwen3-VL 8B 6.2 GB（用 0.85 GB 的 Whisper small 则约 7 GB）。一个视觉模型同时负责图像理解和文本推理。',
          '**语音延迟（粗略估计，非 PromptQuorum 实测；Whisper small，RTX 4070）：** 语音识别约 200–500 毫秒，大语言模型首个 token 500–1,500 毫秒。',
          '**图像处理延迟（粗略估计；Gemma 4 E4B，RTX 4070）：** 每张图约 2–5 秒，取决于分辨率和提示词。',
          '**不支持实时视频：** 本指南中的视觉语言模型处理静态图像，不处理连续视频流。处理视频时，以 1 FPS 抽取帧并逐帧处理（Gemma 4 模型卡把视频输入描述为帧序列）。',
          '**视觉语言模型和大语言模型共用同一个 Ollama 实例：** Ollama 可以让 Qwen3-VL 同时担任视觉模型和文本模型，从而节省内存。',
          '**部分模型支持原生音频：** Gemma 4 E4B 的模型卡（Hugging Face）列出文本、图像和音频输入，而 Ollama 库中 gemma4 标签列出的是文本和图像输入（读取于2026年12月23日）。PromptQuorum 未测试音频输入，因此本指南仍用 whisper.cpp 处理语音。',
          '**许可证（读取于2026年12月23日；本指南提到的其他组件有各自的许可证）：** whisper.cpp 为 MIT（GitHub），Gemma 4 E4B 为 Apache 2.0（Hugging Face 模型卡），Qwen3 8B 和 Qwen3-VL 8B 为 Apache 2.0（Hugging Face 模型卡），Piper 为 GPL-3.0。原 rhasspy/piper 仓库（MIT 许可证）已在 GitHub 归档，开发转到 OHF-Voice/piper1-gpl（最新版本 v1.9.2，发布于2026年12月15日），其许可证为 GPL-3.0。在闭源产品中使用 Piper 前，请查看该许可证以及各 Piper 语音自己的许可证。',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: '什么是多模态AI流水线？',
        content: '多模态AI系统接受多种输入（语音、图像、文本），并生成多种输出（文本、语音）。OpenAI 等云服务商提供托管的多模态模型；OpenAI 的价格页面（读取于2026年12月23日）列出了 GPT-5.5 这类文本模型，以及另外处理音频和图像的实时模型。',
        items: [
          '**云端方式（托管的多模态模型）：** 服务商运行的一个模型在一次请求中接收多种输入，跨模态推理在模型内部完成，你的数据会发送给服务商。',
          '**本地方式（本指南）：** 为每种模态配专用模型，由编排器连接。更模块化，运行成本也可能更低，但会有“接缝”：视觉模型的输出要先转成文本才能交给大语言模型。',
          '**为什么在本地搭建：** 隐私（医疗图像、内部文档和机密截图留在你的机器上，除非某个组件把它们发到别处），没有按请求计费的 API 费用，模型下载后可离线使用，可定制（任何组件都能替换）。',
          '**模块化的好处：** 每个组件都可以单独升级。出现更好的本地语音识别模型时只换 STT 层，出现更好的视觉语言模型时只换视觉模型，流水线的其余部分不变。',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: '成本：本地流水线与云端 API 价格',
        content: '本地流水线没有按 token 计费的 API 费用，成本是你购买的硬件和它消耗的电。是否划算取决于你的请求量、你原本会用的云端模型，以及硬件价格。',
        snippetBlocks: [
          { type: 'one-sentence', text: '本地流水线没有按 token 计费的 API 费用，而 OpenAI 列出的 GPT-5.5 价格是每 100 万输入 token 5.00 美元、每 100 万输出 token 30.00 美元（读取于2026年12月23日），3,000 次各含 1,000 输入、300 输出 token 的请求约为每月 42 美元。' },
        ],
        columns: ['项目', 'OpenAI 标价', '本地'],
        rows: [
          { '项目': 'GPT-5.5 文本 token', 'OpenAI 标价': '输入 5.00 美元 / 输出 30.00 美元（每 100 万）', '本地': '无按 token 计费' },
          { '项目': 'gpt-realtime-2.1 音频', 'OpenAI 标价': '输入 32.00 美元 / 输出 64.00 美元（每 100 万）', '本地': 'whisper.cpp + Piper：无按 token 计费' },
          { '项目': 'gpt-realtime-2.1 图像输入', 'OpenAI 标价': '5.00 美元（每 100 万 token）', '本地': '自己 GPU 上的视觉模型：无按 token 计费' },
          { '项目': '示例：3,000 次文本请求', 'OpenAI 标价': '约每月 42 美元（GPT-5.5）', '本地': '硬件 + 电费' },
        ],
        note: '价格取自 OpenAI 价格页面（读取于2026年12月23日）上每 100 万 token 的标价（标准档，短上下文）。示例假设 30 天、每天 100 次请求，每次 1,000 个输入 token 和 300 个输出 token：300 万输入 token 乘以 5.00 美元，加上 90 万输出 token 乘以 30.00 美元，合计 42 美元。token 数量是 PromptQuorum 的假设，不是实测；音频和图像 token、其他服务商以及 OpenAI 较新的模型定价不同。PromptQuorum 没有为本指南调研硬件价格。',
      },
      architecture: {
        id: 'architecture',
        title: '架构概述',
        content: '本地多模态流水线使用路由器-编排器模式：输入在边界处进行类型分类，路由到相应模型，输出由编排器组合后再生成最终响应。',
        items: [
          '**输入类型：** 麦克风音频（语音）、摄像头或文件图像（视觉）、键盘文本（文本）。',
          '**路由逻辑：** 在边界检测输入类型。音频 → STT模型。图像 → VLM。文本 → 直接到LLM。如果音频和图像同时到达，则并行处理并组合。',
          '**模型注册表：** 每种输入类型映射到一个处理函数，该函数调用相应模型并返回文本描述/转录。',
          '**编排器：** 收集所有模型输出，将其组合成文本LLM的单一提示词，获取LLM响应，并将其路由到TTS用于语音输出或显示为屏幕文本。',
          '**输出类型：** 语音响应（Piper TTS）、屏幕上的文本，或用于与其他系统集成的结构化数据（JSON）。',
          '**并行处理：** 语音识别和视觉语言模型可以同时处理。针对某张图像的语音提问，两者可并行处理，等待时间大致等于较慢的那一步，而不是两者之和。',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: '组件堆栈',
        content: '完整堆栈，包括列出的模型大小和各组件的作用。',
        snippetBlocks: [
          { type: 'one-sentence', text: '按2026年12月23日读取的大小，分开模型的堆栈合计约 16 GB 或更多：Whisper large（3.9 GB）+ Gemma 4 E4B（6.6–9.5 GB）+ Qwen3 8B（5.2 GB）；Piper TTS 在 CPU 上运行。' },
          { type: 'plain-terms', text: '如果用 Qwen3-VL 8B（6.2 GB）同时作为视觉模型和文本模型，合计可降到约 10 GB：它在一个模型里处理照片和对话，语音仍由 Whisper 负责，语音输出仍由 Piper 负责。' },
        ],
        columns: ['层', '工具', '模型', '列出的大小', '作用'],
        rows: [
          { '层': 'STT', '工具': 'whisper.cpp', '模型': 'Whisper large-v3', '列出的大小': '3.9 GB', '作用': '语音 → 文本转录' },
          { '层': '视觉', '工具': 'Ollama', '模型': 'Gemma 4 E4B', '列出的大小': '6.6–9.5 GB', '作用': '图像 → 文本描述' },
          { '层': '推理', '工具': 'Ollama', '模型': 'Qwen3 8B Q4', '列出的大小': '5.2 GB', '作用': '文本 → 文本回答' },
          { '层': 'TTS', '工具': 'Piper', '模型': 'en_US-lessac-medium', '列出的大小': '仅 CPU', '作用': '文本 → 语音输出' },
          { '层': '合计（分开的模型）', '工具': '', '模型': '', '列出的大小': '约 16 GB 或更多', '作用': '完整流水线' },
        ],
        note: '大小来自 whisper.cpp README 的内存表和 Ollama 库的下载大小，读取于2026年12月23日。这些是厂商列出的大小相加的结果，不是实测显存；PromptQuorum 未测量显存。Gemma 4 E4B 的范围（6.6–9.5 GB）是 Ollama 为 gemma4:e4b 标签列出的范围；合计的下限按 6.6 GB 的版本计算。',
        callouts: [
          { type: 'tip', text: '用 Qwen3-VL 8B 代替分开的 Gemma 4 E4B + Qwen3 8B，可把大小之和降到约 10 GB。Qwen3-VL 在一个模型里完成图像描述和文本推理，不再需要单独的视觉语言模型。' },
          { type: 'tip', text: '替代的视觉语言模型：[Qwen3-VL 8B](/zh/power-local-llm/local-vision-models-llava-ollama-2026)（Ollama 下载 6.2 GB）。Qwen 的模型卡列出 32 种语言的 OCR；请用自己的文档与 Gemma 4 E4B 对比。如果要处理中文、日文或韩文文档，值得一试。' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: '多模态硬件层级',
        content: '五种硬件配置，按能力和内存排序。“可运行”一列套用了2026年12月23日读取的模型大小（见快速概览）；PromptQuorum 未测试这些配置。',
        columns: ['层级', 'GPU', '内存', '可运行'],
        rows: [
          { '层级': '入门', 'GPU': 'RTX 3060 12 GB', '内存': '16 GB', '可运行': 'Whisper small + Qwen3-VL 8B（约 7 GB）' },
          { '层级': '中端', 'GPU': 'RTX 4070 12 GB', '内存': '32 GB', '可运行': 'Whisper large + Qwen3-VL 8B（约 10 GB）' },
          { '层级': '高端', 'GPU': 'RTX 4090 24 GB', '内存': '64 GB', '可运行': '分开的堆栈（约 16 GB 或更多）' },
          { '层级': 'Apple 中端', 'GPU': 'M5 Pro', '内存': '48 GB 统一内存', '可运行': 'Whisper large + Qwen3-VL 8B + Qwen3 8B（约 15 GB）' },
          { '层级': 'Apple 高端', 'GPU': 'M5 Max', '内存': '128 GB 统一内存', '可运行': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: '大小来自 whisper.cpp README 的内存表和 Ollama 库的下载大小（读取于2026年12月23日），不是实测显存；上下文内存、操作系统和其他应用另算。“中端”档中，分开的模型（Gemma 4 E4B + Qwen3 8B，约 16 GB 或更多）只能靠换入换出；“高端”档也可选 Gemma 4 12B（下载 7.7–8.0 GB）+ Qwen3 8B + Whisper large；“Apple 中端”档中 macOS 和其他应用也占用内存；“Apple 高端”档的 Gemma 4 31B 下载大小为 19–20 GB，按列出的大小还有富余。Apple 列出 M5 Pro 为 24、48 或 64 GB，M5 Max 最高 128 GB 统一内存（apple.com MacBook Pro 规格，读取于2026年12月23日）。',
        callouts: [
          { type: 'tip', text: '按列出的大小，128 GB 统一内存的 M5 Max 可同时容纳 Whisper large（3.9 GB）、Gemma 4 31B（下载 19–20 GB）和 Piper；PromptQuorum 未测试。' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: '用例1：语音控制文档分析器',
        content: '**对文档图像提出问题；流水线转录您的语音，视觉处理文档，并大声朗读答案。**',
        items: [
          '**示例：** 拍一张发票的照片，问：“应付总额是多少？付款截止日期是什么时候？”',
          '**流程：** Whisper 转录问题 → 图像发送给 Gemma 4 E4B 或 Qwen3-VL → 视觉语言模型提取发票文本和结构 → 大语言模型合并问题和视觉模型输出 → Piper 朗读回答。',
          '**提示词：** “这是一张图像：[视觉模型的描述]。用户提问：[转录文本]。请根据图像内容回答问题。”',
          '**候选视觉模型：** 发票和文档的 OCR 可选 Qwen3-VL 8B 或 Gemma 4 E4B；请用自己的发票对比。',
          '**隐私价值：** 病历、法律文件和财务报表在你自己的机器上处理；数据是否离开机器取决于你使用的组件和设置，因此请检查网络活动。',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: '用例2：视觉问答助手',
        content: '**将摄像头对准物体或场景，口头提问，接收语音回答。**',
        items: [
          '**应用：** 仓库盘点（拍摄货架并问“SKU-4429 有多少件？”）、现场检查（拍摄机器损伤并询问画面中有什么；AI 的回答不是安全评估，能否安全运行应由有资质的人判断）、无障碍（为视障用户描述物体）。',
          '**实现：** 抓取摄像头画面（OpenCV 的 `cv2.VideoCapture(0).read()`），保存为 JPEG，与 Whisper 的转录文本一起交给视觉语言模型。',
          '**候选模型：** 通用的物体和场景理解可选 Gemma 4 E4B 或 Qwen3-VL 8B。',
          '**延迟：** 在 RTX 4070 上，图像采集 + 视觉语言模型 + 大语言模型 + TTS 大约 3–6 秒（粗略估计，非 PromptQuorum 实测）。简单的物体识别可换用更小的视觉模型（Moondream 2）来缩短。',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: '用例3：会议转录 + 幻灯片分析',
        content: '**在会议期间持续运行Whisper以构建转录，同时定期捕获幻灯片截图进行VLM分析。结束时，将转录 + 幻灯片内容组合生成本地摘要 — 前提是没有任何组件使用云服务。**',
        items: [
          '**STT：** 对会议期间自己收集的音频片段运行 faster-whisper（其 transcribe 函数以生成器形式返回片段），把片段累积到转录缓冲区。',
          '**视觉：** 每当出现新幻灯片（通过屏幕截图差异检测），截取屏幕并交给 Gemma 4 E4B 描述。',
          '**合并：** 会议结束时（或按需），把转录文本和幻灯片描述交给 Qwen3 8B：“总结这次会议并列出行动项。转录文本：[...]。幻灯片内容：[...]。”',
          '**输出：** 语音朗读的摘要（Piper TTS）和保存在本地的文本文件。',
          '**GDPR 方面的价值：** 若按所述方式运行、不含云端组件，会议处理留在你的机器上，音频、转录文本和幻灯片都不会发送到云服务。在法律、医疗或企业场景中是否满足 GDPR 要求，仍取决于法律依据、保存政策和其他措施，请咨询合规团队。会议中录制他人还需要对方同意，或依据当地法律的其他法律依据。',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: '用例4：本地无障碍工具',
        content: '**本地多模态流水线可以作为屏幕阅读器和语音控制UI助手，为视觉或运动障碍用户服务 — 离线运行，只要没有任何组件向外联网，屏幕内容就不会发送到云端无障碍服务。**',
        items: [
          '**读屏：** 每 2 秒截一次屏 → Gemma 4 E4B 描述屏幕内容 → Piper 朗读。再加上语音指令（Whisper），可以控制接下来描述什么。',
          '**语音导航：** Whisper 转录语音指令 → 大语言模型理解意图 → 通过 pyautogui 执行键盘和鼠标操作。无需联网。',
          '**隐私方面的好处：** 残障用户常在敏感场景使用无障碍工具（医疗门户、金融账户）。只要工具的所有组件都不发起网络调用，本地工具就会把屏幕内容留在你的机器上（请在你的环境中核实）。',
          '**网络条件有限时的使用：** 模型下载后，流水线无需联网即可运行，这在医院、政府大楼和网络受限的地区可能有用。',
          '**无障碍场景的模型选择：** 较轻的屏幕描述可用 Moondream 2（Ollama 下载 1.7 GB，上下文窗口 2K token），更丰富的描述可用 Gemma 4 E4B（下载 6.6 GB）。PromptQuorum 未测量速度。',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: '用例5：本地安全摄像头分析',
        content: '**从IP摄像头捕获帧，在本地运行动作检测，仅在检测到移动时触发VLM分析 — 无需云端摄像头服务或第三方视频存储。**',
        items: [
          '**取帧：** 用 OpenCV 通过 RTSP 每 5–10 秒从 IP 摄像头取一帧（`cv2.VideoCapture("rtsp://camera-ip:554/stream")`）。USB 摄像头使用设备索引 0。',
          '**运动检测：** 用 `cv2.absdiff()` 计算相邻帧的差异，低于运动阈值的帧直接跳过，避免对静止的空场景无谓调用视觉语言模型。',
          '**视觉分析：** 检测到运动后，把画面发给视觉语言模型：“描述正在发生什么。有人吗？他们在做什么？”',
          '**告警输出：** 如果回答显示有人或异常，触发本地桌面通知和 Piper TTS 播报（“前门检测到有人”）。无需云端通知服务。',
          '**隐私方面的好处：** 据 Ring 的套餐页面（读取于2026年12月23日），其门铃和摄像头的移动事件视频在云端最多保存 180 天，查看这些历史需要订阅 Ring（[ring.com](https://ring.com/protect-plans)）。这套方案把录像留在你自己的硬件上，默认无需订阅，也不由第三方存储视频。拍摄公共区域、邻居或员工可能违法（GDPR 的家庭例外通常不适用），请先了解当地法律和标识规定。',
          '**视觉模型的选择：** 轻量的画面描述可用 Moondream 2（Ollama 下载 1.7 GB），更丰富的场景描述可用 Gemma 4 E4B（下载 6.6 GB）；PromptQuorum 未测量每帧速度。',
          '**硬件说明：** Apple 列出搭载 M6 的 Mac mini 空闲功耗 4 W、最大功耗 70 W（Apple 支持，读取于2026年12月23日）；PromptQuorum 未测量这套堆栈的功耗。',
        ],
        callouts: [
          { type: 'warning', text: '这是一般性信息，不构成法律建议。录制人员、摄像头以及语音或生物识别数据的规则因国家而异（例如欧盟的 GDPR、伊利诺伊州的 BIPA、日本的 APPI、中国的 PIPL、韩国的 PIPA）；请查看当地的录音和隐私规则，并咨询合格的律师或你的数据保护官。没有法律依据时，请勿用视觉模型根据面部或声音识别具名个人（GDPR 第 9 条涵盖为唯一识别个人而处理的生物识别数据）。' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: '构建Python编排器',
        content: '异步 Python 编排器把输入交给合适的模型并合并输出。使用 asyncio 可以让语音识别和图像处理并行运行。命令依据2026年12月23日读取的 whisper.cpp 和 Piper 文档；PromptQuorum 没有在本次点评中运行这个脚本。脚本在使用后会删除每个临时录音和每个 Piper 音频文件；如果记录转录文本，请自行补充保存期限规则。循环会以 5 秒为一段持续录制麦克风：运行前请告知在场的人。',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: '性能优化',
        content: '降低完整多模态堆栈延迟的关键优化。本指南中的时间数字是粗略估计，不是 PromptQuorum 的实测：',
        snippetBlocks: [
          { type: 'one-sentence', text: '两项最大的优化：(1) 同时有音频和图像时，用 asyncio 并行运行语音识别和视觉语言模型；(2) 按句把大语言模型的输出流式传给 TTS，让音频在大语言模型完成之前就开始。' },
          { type: 'plain-terms', text: '用示例数字说明（非实测）：不并行时，STT（0.5 秒）→ 视觉模型（3 秒）→ 大语言模型（1 秒）→ TTS（0.1 秒），共 4.6 秒。语音识别和视觉模型并行后，max(STT, 视觉)（3 秒）→ 大语言模型（1 秒）→ TTS（0.1 秒），共 4.1 秒。再加上流式 TTS，用户在 3.5 秒而不是 4.6 秒时就能听到音频。' },
        ],
        items: [
          '**并行语音识别 + 视觉：** 用 `asyncio.gather(transcribe_audio(), describe_image())` 同时运行两者；节省的时间最多等于较短那一步的耗时。',
          '**让模型保持加载：** Ollama 默认在最后一次请求后让模型保持加载 5 分钟，可通过 keep_alive 请求参数或 OLLAMA_KEEP_ALIVE 变量修改（Ollama FAQ，读取于2026年12月23日）。whisper.cpp 的流模式会一直保持加载。避免在请求之间重新加载模型。',
          '**大语言模型 → TTS 流式传输：** 在流式的大语言模型输出中检测句子边界（`.`、`!`、`?`），每完成一句就交给 Piper，同时大语言模型继续生成。',
          '**显存管理：** 显存紧张时，在图像处理后发送 keep_alive 设为 0 的请求（或运行 `ollama stop <模型名>`）卸载视觉语言模型，再加载文本大语言模型（Ollama FAQ）。每次换入换出都会增加加载等待。不要为此使用 Ollama 的删除接口：它会把模型从磁盘删除。',
          '**用 Qwen3-VL 同时作视觉语言模型和大语言模型：** 省去切换模型的开销，一个模型同时负责图像描述和文本推理。Qwen 的模型卡写明“Text Understanding on par with pure LLMs”；请用自己的提示词与 Qwen3 8B 对比。',
          '**让 Piper 保持加载：** Piper 命令行每次调用都会重新加载语音模型，Piper 文档认为这在重复使用时较慢，并建议改用 HTTP 服务器（python3 -m piper_tts.http_server -m en_US-lessac-medium，端口 5000）。大语言模型生成时，把每个完成的句子交给它。',
          '**录音到静音为止：** 固定的录音窗口可能把句子截断，或多出一段空白。改为录到信号安静一小段时间为止，例如用 ffmpeg 的 silencedetect 过滤器或语音活动检测库，并且在转录文本为空时不回应。',
          '**设置语言：** whisper-cli 默认英语（-l en）；传入 -l zh、-l ja、-l ko 或 -l auto，并使用多语言模型文件（ggml-small.bin，而不是 ggml-small.en.bin）。whisper-cli 还接受带初始提示词的 --prompt，可以填入专业术语。请选择与回答语言一致的 Piper 语音。',
          '**朗读前清理模型输出：** Markdown 符号朗读起来很奇怪，请要求大语言模型用简单的句子回答，并去掉残留符号。Ollama 会在单独的字段中返回思考型模型的推理内容，把 think 参数设为 false 即不请求思考输出，这可能缩短等到第一个朗读词的时间（Ollama 文档，读取于2026年12月23日）。',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '局限性',
        content: '**本地多模态流水线不是 GPT-5.5 这样的单一前沿云端模型。** 了解差距，有助于提前规划应对方式。',
        items: [
          '**模态之间的接缝：** 视觉输出先转成文本，才交给文本大语言模型。大语言模型无法直接推理图像特征，只能基于图像的文字描述推理。对需要细微视觉推理的任务，这会损失信息。',
          '**不支持实时视频：** 这里使用的本地视觉语言模型处理单帧，不处理连续视频。处理视频时要以 0.5–2 FPS 抽帧并依次处理，所以这套方案无法回答“这段视频最后 5 秒发生了什么”。',
          '**视觉语言模型的质量差距：** 在复杂信息图、手写文字、含义模糊的场景和需要广泛常识的任务上，本地视觉模型（Gemma 4 E4B、Qwen3-VL 8B）可能不如大型云端模型准确。PromptQuorum 未做基准测试，请用自己的图像测试。',
          '**显存压力：** 在一块 GPU 上同时运行多个分开的模型，需要仔细管理内存。分开模型的堆栈（按列出的大小约 16 GB）放不进 12 GB 显卡，放不下的模型可能因内存不足（OOM）报错而失败。',
          '**与云端的延迟对比：** 本地流水线在你自己的硬件上串联多次模型调用，而云端 API 在服务商的服务器上完成。PromptQuorum 没有对两者做基准测试，请用自己的输入分别测量。',
          '**一致性：** 本地模型在图像描述和大语言模型回答中都可能产生幻觉；重要的输出请核对。',
          '**不可信的图像和音频内容：** OWASP 把多模态提示词注入（隐藏在图像中、伴随无害文本的指令）列入 LLM01:2025 Prompt Injection（读取于2026年12月23日）。照片或截图中的文字会作为图像描述的一部分到达大语言模型，所以不要在没有确认步骤的情况下，让流水线执行由此得来的命令（例如场景4中的 pyautogui 操作）。',
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '有哪些完全在设备端运行的 GPT-4V 替代方案？',
            a: '通过 Ollama 提供的开放权重视觉语言模型，可以在你自己的硬件上替代 OpenAI GPT-4V：8–12 GB 显卡可用 Qwen3-VL 8B（下载 6.2 GB，256K 上下文）和 Gemma 4 E4B（6.6–9.5 GB，128K 上下文）；24 GB 显卡或 32 GB 以上统一内存的 Apple Silicon 可用 Gemma 4 31B（19–20 GB）或 Qwen3-VL 32B（21 GB）（大小取自 Ollama 库，读取于2026年12月23日）。它们在一次请求中处理图像和文本，不涉及云端 API。在复杂信息图、手写文字或需要广泛常识的任务上，准确度可能低于大型云端模型，请用自己的图像测试。要加入语音输入和输出，按本指南的方法搭配 whisper.cpp 和 Piper。',
          },
          {
            q: '能用一个模型同时处理视觉和文本推理吗？',
            a: '可以。Qwen3-VL 8B 在一个模型里完成图像理解和文本推理，因此可以不用分开的 Gemma 4 E4B + Qwen3 8B。按列出的大小，合计从约 16 GB 降到约 10 GB（含 Whisper large），并少一次 Ollama API 调用。Qwen 的模型卡写明“Text Understanding on par with pure LLMs”；PromptQuorum 未将其与专用的 Qwen3 8B 比较，请用自己的提示词测试两者。',
          },
          {
            q: '本地多模态流水线如何处理视频输入？',
            a: '用 OpenCV（`cv2.VideoCapture`）从视频中抽取帧，再用视觉语言模型逐帧处理。1 分钟的视频按 1 FPS 得到 60 帧；如果每帧需要 2–5 秒（粗略估计，非 PromptQuorum 实测），分析整段视频需要 2–5 分钟。做实时监控时，每 2–3 秒只处理一帧，并用运动检测跳过静止帧。这种方式查看的是单帧，本身不会跟踪跨帧的物体或时间序列。',
          },
          {
            q: '完整多模态堆栈至少需要多少 GPU 显存？',
            a: '把2026年12月23日读取的大小相加，共享显存的方案（所有模型同时加载）为 Whisper large（3.9 GB）、Gemma 4 E4B（6.6–9.5 GB）和 Qwen3 8B（5.2 GB），不含上下文内存约 16 GB 或更多（按 9.5 GB 的版本约 19 GB）。如果用 Qwen3-VL 8B（6.2 GB）同时替代视觉模型和文本大语言模型，加上 Whisper large 约 10 GB，用 Whisper small 约 7 GB。12 GB 显卡（RTX 4070）可放下合并方案；分开模型的堆栈需要 24 GB 显卡或模型换入换出。8 GB 显卡上请用更小的模型或更激进的量化，并在图像和文本请求之间切换模型。PromptQuorum 未测量显存。',
          },
          {
            q: '多模态流水线能处理 PDF 吗？',
            a: '不能直接处理，本地视觉语言模型接受的是图像，而不是 PDF。先用 pdf2image（`pip install pdf2image`）或 pypdfium2（`pip install pypdfium2`）把 PDF 页面转成图像，再把每一页图像单独交给视觉语言模型。10 页的 PDF 会得到 10 份图像描述，再一并交给文本大语言模型做综合分析或摘要。这比原生 PDF 支持慢，对结构化文档可能有效；请把结果与原页面核对。',
          },
          {
            q: '本地多模态流水线用于医疗或法律场景时符合 GDPR 吗？',
            a: '运行时没有网络流量的本地多模态流水线会降低数据传输风险，但是否符合 GDPR 取决于法律依据、数据保护影响评估、保存期限和数据泄露处理流程，而不只是数据存放位置。请用 Wireshark 确认流水线进程没有向外发送数据包。如果编排器保存对话历史或图像文件，这些存储适用严格的保存和访问控制要求；请使用易失性内存，或带有书面保存期限的加密本地存储。用于医疗或法律场景时，请咨询法律和合规团队。这是一般性信息，不构成法律建议；请查看你所在国家的录音和隐私规则。',
          },
          {
            q: '可以给多模态流水线加上网络搜索吗？',
            a: '可以，但网络搜索会把查询文本发给搜索服务，流水线就不再完全离线。在编排器和文本大语言模型之间加入搜索步骤，可使用你选择的搜索 API 或本地 RAG 系统（AnythingLLM、PrivateGPT），在推理前检索上下文。大语言模型会综合转录文本、图像描述和搜索结果进行推理。这会增加搜索所需的时间，但能在图像分析之外回答时事类问题。',
          },
          {
            q: '完整多模态堆栈全天候运行会消耗多少电？',
            a: 'PromptQuorum 没有测量过这条流水线，因此以下是根据2026年12月23日读取的公开数据得到的上下限。Apple 支持列出搭载 M6 的 Mac mini 空闲 4 W、最大 70 W，搭载 M5 Pro 的 Mac mini（64 GB 配置）空闲 6 W、最大 145 W。NVIDIA 列出 GeForce RTX 4070 的总显卡功耗为 200 W，RTX 4090 为 450 W（仅显卡）。美国能源信息署报告2026年10月美国居民平均电价为每千瓦时 18.64 美分（初步数据）。按 730 小时（一个月）计算，持续空闲 4 W 约 0.54 美元，6 W 约 0.82 美元；持续满载约为 9.53 美元（70 W）、19.73 美元（145 W）、27.21 美元（200 W）或 61.23 美元（450 W）。实际用电量介于这些上下限之间，取决于流水线运行的频率；中国的电价与美国平均值不同。',
          },
          {
            q: '流水线能用于日语、韩语或中文语音吗？',
            a: '可以，需要匹配的设置。whisper-cli 默认英语，所以请传入 -l zh、-l ja 或 -l ko（或 -l auto），并使用 ggml-small.bin 这类多语言模型文件，而不是 .en 文件（whisper.cpp 命令行源码，读取于2026年12月23日）。Piper 的语音列表包含 ja_JP、ko_KR 和 zh_CN 语音，例如 ja_JP-hi_fi_captain-medium 和 ko_KR-kss-medium（Piper VOICES.md 及 Hugging Face 上的 rhasspy/piper-voices 仓库，读取于2026年12月23日）。Qwen3-VL 8B 的模型卡列出 32 种语言的 OCR。PromptQuorum 未测试这些语言的识别准确度，请用自己的录音试试。',
          },
          {
            q: 'Gemma 4 能直接接收音频，是不是可以省掉 Whisper？',
            a: 'Hugging Face 上 Gemma 4 E4B 的模型卡列出文本、图像和音频输入以及文本输出，而 Ollama 库中 gemma4 标签只列出文本和图像输入（均读取于2026年12月23日）。电子书 Edge AI Engineering（mjrovai.github.io，读取于2026年12月23日）指出，Ollama 在 Raspberry Pi 上尚不支持音频输入，而 llama.cpp 支持。PromptQuorum 未测试音频输入；如果你的运行环境是 Ollama，语音识别请继续用 whisper.cpp。',
          },
          {
            q: '有没有一体化方案，省得自己把各部分接起来？',
            a: 'LocalAI 就是一例：其仓库 README（MIT 许可证，读取于2026年12月23日）介绍了一个统一 API，涵盖文本、视觉、语音转文字和文字转语音，支持 80 多个后端。它是需要你自己安装和加固的独立服务器，PromptQuorum 未测试。本指南的编排器则直接调用 whisper.cpp、Ollama 和 Piper，使每个组件都可以替换。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '资源',
        items: [
          '[GitHub 上的 whisper.cpp](https://github.com/ggml-org/whisper.cpp) — STT 组件来源、MIT 许可证和内存表（读取于2026年12月23日）。',
          '[GitHub 上的 faster-whisper](https://github.com/SYSTRAN/faster-whisper) — 带有 Silero VAD 过滤器（可跳过无语音部分）的 Python STT 替代方案（读取于2026年12月23日）。',
          '[Ollama 库中的 Gemma 4](https://ollama.com/library/gemma4) — 下载大小和上下文窗口（读取于2026年12月23日）。',
          '[Hugging Face 上的 Gemma 4 E4B 模型卡](https://huggingface.co/google/gemma-4-E4B-it) — 许可证、参数和输入类型。',
          '[Ollama 库中的 Qwen3-VL](https://ollama.com/library/qwen3-vl)和 [Qwen3-VL 8B 模型卡](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — 大小、许可证和 OCR 语言。',
          '[Ollama 库中的 Qwen3](https://ollama.com/library/qwen3)和 [Qwen3 8B 模型卡](https://huggingface.co/Qwen/Qwen3-8B) — 大小、许可证和思考模式。',
          '[Ollama 文档](https://docs.ollama.com/faq) — keep_alive 和卸载模型；[思考模式](https://docs.ollama.com/capabilities/thinking)。',
          '[GitHub 上的 Piper TTS（piper1-gpl）](https://github.com/OHF-Voice/piper1-gpl) — TTS 组件、[命令行](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md)、[HTTP 服务器](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md)和[语音列表](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)；已归档的原仓库 [rhasspy/piper](https://github.com/rhasspy/piper) 为 MIT 许可证（读取于2026年12月23日）。',
          '[GitHub 上的 Coqui TTS](https://github.com/coqui-ai/TTS) — 支持语音克隆的替代 TTS。',
          '[OpenAI API 价格](https://developers.openai.com/api/docs/pricing) — GPT-5.5 和实时模型的标价（读取于2026年12月23日）。',
          '[Apple 支持：Mac mini 功耗](https://support.apple.com/zh-cn/103253)和 [MacBook Pro 规格](https://www.apple.com/cn/macbook-pro/specs/) — 空闲和最大功耗、内存选项。',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/zh-cn/geforce/graphics-cards/40-series/rtx-4070-family/)和 [RTX 4090](https://www.nvidia.com/zh-cn/geforce/graphics-cards/40-series/rtx-4090/) — 总显卡功耗。',
          '[美国能源信息署：Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — 居民平均电价。',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — 多模态提示词注入风险。',
          '[Ring 保护套餐](https://ring.com/protect-plans) — Ring 存储移动事件视频的位置。',
          '[Edge AI Engineering：Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — Raspberry Pi 上的语音和图像流水线；Ollama 与 llama.cpp 对音频输入的支持差异。',
          '[GitHub 上的 LocalAI](https://github.com/mudler/LocalAI) — 一体化本地 API 服务器（MIT 许可证）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[本地语音识别2026：Whisper.cpp vs faster-whisper](/zh/power-local-llm/local-whisper-stt-comparison) — STT组件深度解析。',
          '[本地视觉模型2026：LLaVA、Llama 3.2 Vision和Ollama](/zh/power-local-llm/local-vision-models-llava-ollama-2026) — 视觉组件深度解析。',
          '[本地TTS与语音克隆2026](/zh/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTS组件深度解析。',
          '[2026年构建完全离线语音助手](/zh/power-local-llm/build-local-voice-assistant-2026) — 纯语音版本（更简单，无视觉）。',
          '[本地LLM硬件指南](/zh/local-llms/local-llm-hardware-guide) — 多模型流水线的硬件选择。',
          '[LLM 量化详解](/zh/local-llms/llm-quantization-explained) — 通过量化在有限显存中容纳多个模型。',
          '[pyVideoTrans点评](/zh/power-local-llm/pyvideotrans-review) — 现成的流程，把语音识别、字幕翻译、文本转语音和视频合成串联起来，可使用本地或云端引擎；PromptQuorum 没有测试过。',
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-es.webp',
    title: 'Pipeline multimodal de IA local 2026: combina voz, visión y texto sin conexión',
    seoTitle: 'Pipeline multimodal local 2026: voz + visión + texto',
    intro:
      'Un pipeline multimodal de IA local combina modelos especializados distintos para cada modalidad: whisper.cpp para la entrada de voz, Gemma 4 E4B o Qwen3-VL para entender imágenes, un LLM de Ollama para razonar con texto y Piper TTS para la salida de voz. Un orquestador los une en un sistema que puede funcionar sin conexión una vez descargados los modelos. Es una alternativa en el propio dispositivo a modelos multimodales en la nube como GPT-4V y GPT-5.5 de OpenAI: ningún modelo único lo entiende todo, pero el orquestador envía cada tipo de entrada al modelo adecuado y combina las salidas. Esta guía muestra cómo construir un pipeline multimodal local con estos componentes de código abierto: arquitectura, pila de componentes, niveles de hardware, cinco casos de uso y un orquestador asíncrono en Python que procesa en paralelo la voz y la imagen.',
    metaDescription:
      'Construye en 2026 una alternativa local a GPT-4V: whisper.cpp, Gemma 4, Qwen3-VL, Ollama y Piper TTS, con tamaños, niveles de hardware y código Python.',
    twitterDescription:
      'IA multimodal local en 2026: una alternativa tipo GPT-4V en tu propio hardware. Whisper STT + visión con Gemma 4 / Qwen3-VL + LLM de Ollama + Piper TTS, con tamaños de modelos, niveles de hardware y código Python.',
    readTime: '16 min de lectura',
    educationalLevel: 'Advanced',
    primaryTerm: 'pipeline multimodal de IA local',
    targetKeywords: [
      'pipeline multimodal IA local 2026',
      'whisper gemma qwen3-vl ollama piper',
      'IA multimodal sin conexión',
      'voz visión texto IA local',
      'alternativa local a GPT-5.5',
      'construir IA multimodal offline',
      'pipeline voz visión local',
      'integración gemma whisper',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Gemma 4 E4B',
      'Gemma 4 31B',
      'Gemma 4 12B',
      'Qwen3-VL 8B',
      'Qwen3 8B',
      'Moondream 2',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060 12 GB',
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Pro 48 GB',
      'Apple M5 Max 128 GB',
    ],
    leadAnswerBlock:
      '**Los tamaños de modelo indicados suman unos 10 GB con Qwen3-VL 8B como único modelo de imagen y texto, o unos 16 GB o más con modelos separados (tamaños de fabricantes leídos el 23 de diciembre de 2026, sin contexto).** PromptQuorum no midió la memoria de GPU.',
    quickAnswerTop: {
      es: {
        question: '¿Cómo construyes un pipeline multimodal de IA local con voz, visión y texto en 2026?',
        answer:
          'Combina cuatro modelos especializados: whisper.cpp (voz → texto), un modelo de visión y lenguaje como Gemma 4 E4B o Qwen3-VL (imagen → descripción en texto), un LLM de Ollama como Qwen3 8B (texto → razonamiento en texto) y Piper TTS (texto → voz). Un orquestador asíncrono en Python detecta el tipo de entrada, la envía al modelo adecuado y combina las salidas en una respuesta coherente. Sumando los tamaños que indican whisper.cpp y Ollama (leídos el 23 de diciembre de 2026), los modelos separados suman unos 16 GB o más (Ollama indica Gemma 4 E4B con 6,6–9,5 GB); con Qwen3-VL 8B como un solo modelo para imágenes y texto, unos 10 GB. PromptQuorum no midió la VRAM.',
        bullets: [
          'Entrada de voz: whisper.cpp (Metal en Mac, CUDA en NVIDIA) → transcripción de texto.',
          'Entrada de imagen: Gemma 4 E4B o Qwen3-VL 8B mediante Ollama → descripción en texto.',
          'Razonamiento con texto: Ollama + Qwen3 8B → texto de respuesta.',
          'Salida de voz: Piper TTS (CPU) → reproducción de audio.',
          'Hardware según los tamaños indicados: una GPU de 12 GB admite la configuración con un solo modelo de visión (unos 10 GB); los modelos separados (unos 16 GB o más) necesitan una GPU de 24 GB o un Mac con Apple Silicon con suficiente memoria unificada.',
          'La visión y el LLM pueden compartir una instancia de Ollama (Qwen3-VL se encarga de ambos).',
          'Suma de los tamaños indicados para modelos separados: unos 16 GB o más (Whisper large 3,9 GB + Gemma 4 E4B 6,6–9,5 GB + Qwen3 8B 5,2 GB) sin la memoria de contexto; Piper se ejecuta en la CPU.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Datos rápidos', anchor: '#quick-facts' },
      { label: '¿Qué es un pipeline multimodal?', anchor: '#what-is-multimodal' },
      { label: 'Costo: pipeline local vs precios de API en la nube', anchor: '#cost-comparison' },
      { label: 'Visión general de la arquitectura', anchor: '#architecture' },
      { label: 'El stack de componentes', anchor: '#component-stack' },
      { label: 'Niveles de hardware', anchor: '#hardware-tiers' },
      { label: 'Caso de uso 1: Analizador de documentos por voz', anchor: '#use-case-1' },
      { label: 'Caso de uso 2: Asistente de Q&A visual', anchor: '#use-case-2' },
      { label: 'Caso de uso 3: Transcripción de reunión + análisis de diapositivas', anchor: '#use-case-3' },
      { label: 'Caso de uso 4: Herramienta de accesibilidad local', anchor: '#use-case-4' },
      { label: 'Caso de uso 5: Análisis local de cámara de seguridad', anchor: '#use-case-5' },
      { label: 'Construyendo el orquestador Python', anchor: '#orchestrator' },
      { label: 'Optimización del rendimiento', anchor: '#performance' },
      { label: 'Limitaciones', anchor: '#limitations' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Lectura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Un pipeline multimodal local son cuatro modelos distintos orquestados juntos, no un modelo único como GPT-5.5.** whisper.cpp se ocupa de la voz, un VLM (Gemma 4 E4B o Qwen3-VL) de las imágenes, un LLM del razonamiento con texto y Piper de la salida de voz. El orquestador envía las entradas al modelo adecuado y combina las salidas.',
          '**Qwen3-VL 8B puede ser a la vez el VLM y el LLM de texto.** Acepta texto e imágenes en un solo modelo, lo que reduce la suma de tamaños de unos 16 GB o más (modelos separados) a unos 10 GB (Whisper large 3,9 GB + Qwen3-VL 8B 6,2 GB). La ficha del modelo de Qwen indica «Text Understanding on par with pure LLMs»; PromptQuorum no lo comparó con Qwen3 8B.',
          '**Hardware según los tamaños indicados:** una GPU de 12 GB (RTX 3060 o RTX 4070) admite la configuración con un solo modelo; los modelos separados (unos 16 GB o más) necesitan una GPU de 24 GB como la RTX 4090 o un Mac con Apple Silicon con suficiente memoria unificada. La memoria de contexto se suma.',
          '**Cinco casos de uso prácticos justifican la complejidad:** análisis de documentos por voz, preguntas y respuestas visuales con interacción por voz, transcripción de reuniones con análisis de diapositivas, herramientas locales de lectura de pantalla para accesibilidad y análisis local de cámaras de seguridad.',
          '**La orquestación asíncrona puede acortar la espera.** El reconocimiento de voz y la visión pueden ejecutarse en paralelo cuando hay audio e imagen; el LLM de texto espera a ambos y genera una respuesta combinada.',
          '**Enviar la salida del LLM al TTS en flujo puede reducir la espera percibida.** El audio empieza con la primera frase completa mientras el LLM sigue escribiendo el resto.',
          '**Esto no es GPT-5.5.** Los modelos separados generan «costuras»: la descripción del modelo de visión pasa como texto al LLM y se pierde parte del razonamiento entre modalidades. En tareas multimodales complejas la calidad puede quedar por debajo de los grandes modelos en la nube, pero puede bastar para documentos estructurados y fotos claras; pruébalo con tu propio material.',
          '**Configura el idioma hablado.** whisper-cli usa inglés salvo que se indique otra cosa (-l en es el valor predeterminado); pasa -l es, -l ja o -l ko (o -l auto), usa un modelo multilingüe como ggml-small.bin en lugar de un archivo .en y elige una voz de Piper en el mismo idioma.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Datos rápidos',
        items: [
          '**Tamaños sumados, modelos separados (aproximado):** unos 16 GB o más — Whisper large 3,9 GB (tabla de memoria del README de whisper.cpp) + Gemma 4 E4B 6,6–9,5 GB (intervalo que Ollama indica para la etiqueta gemma4:e4b; con 9,5 GB la suma llega a unos 19 GB) + Qwen3 8B 5,2 GB (tamaños de descarga de la biblioteca de Ollama, leídos el 23 de diciembre de 2026), sin la memoria de contexto. Piper se ejecuta en la CPU. PromptQuorum no midió la VRAM.',
          '**Pila simplificada (aproximado):** unos 10 GB — Whisper large 3,9 GB + Qwen3-VL 8B 6,2 GB (unos 7 GB con Whisper small de 0,85 GB). Un solo modelo de visión se encarga de entender imágenes y de razonar con texto.',
          '**Latencia de voz (estimación aproximada, no medida por PromptQuorum; Whisper small, RTX 4070):** ~200–500 ms de STT, 500–1.500 ms hasta el primer token del LLM.',
          '**Latencia del procesamiento de imágenes (estimación aproximada; Gemma 4 E4B, RTX 4070):** ~2–5 segundos por imagen según la resolución y el prompt.',
          '**Sin vídeo en tiempo real:** los VLM de esta guía procesan imágenes fijas, no flujos de vídeo continuos. Para vídeo, extrae fotogramas a 1 FPS y procesa cada uno (la ficha del modelo Gemma 4 describe la entrada de vídeo como secuencias de fotogramas).',
          '**Misma instancia de Ollama para VLM + LLM:** Ollama puede servir Qwen3-VL como modelo de visión y como modelo de texto, lo que ahorra memoria.',
          '**El audio nativo es posible con algunos modelos:** la ficha de Gemma 4 E4B (Hugging Face) indica entrada de texto, imagen y audio, mientras que la biblioteca de Ollama indica entrada de texto e imagen para las etiquetas de gemma4 (leído el 23 de diciembre de 2026). PromptQuorum no probó la entrada de audio, así que esta guía mantiene whisper.cpp para la voz.',
          '**Licencias (leídas el 23 de diciembre de 2026; otros componentes mencionados en esta guía tienen sus propias licencias):** whisper.cpp MIT (GitHub), Gemma 4 E4B Apache 2.0 (ficha en Hugging Face), Qwen3 8B y Qwen3-VL 8B Apache 2.0 (fichas en Hugging Face), Piper GPL-3.0. El repositorio original rhasspy/piper (licencia MIT) está archivado en GitHub; el desarrollo continúa en OHF-Voice/piper1-gpl (última versión v1.9.2, publicada el 15 de diciembre de 2026), que usa GPL-3.0. Revisa esa licencia y la de cada voz de Piper antes de incluir Piper en un producto de código cerrado.',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: '¿Qué es un pipeline multimodal de IA?',
        content: 'Un sistema de IA multimodal acepta varios tipos de entrada (voz, imágenes, texto) y produce varios tipos de salida (texto, voz). Proveedores en la nube como OpenAI ofrecen modelos multimodales alojados; la página de precios de OpenAI (leída el 23 de diciembre de 2026) lista modelos de texto como GPT-5.5 junto a modelos realtime distintos que procesan audio e imágenes.',
        items: [
          '**Enfoque en la nube (modelo multimodal alojado):** un modelo que opera el proveedor recibe varios tipos de entrada en una sola petición; el razonamiento entre modalidades ocurre dentro del modelo y tus datos van al proveedor.',
          '**Enfoque local (esta guía):** modelos especializados distintos para cada modalidad, conectados por un orquestador. Más modular y posiblemente más barato de operar, pero genera «costuras»: la salida del modelo de visión se convierte en texto antes de llegar al LLM.',
          '**Por qué construirlo en local:** privacidad (imágenes médicas, documentos internos y capturas confidenciales se quedan en tu máquina salvo que algún componente las envíe fuera), sin tarifas de API por consulta, uso sin conexión tras descargar los modelos, personalización (cualquier componente se puede sustituir).',
          '**Ventaja modular:** puedes actualizar cada componente por separado. Cuando salga un mejor modelo local de STT, cambia solo la capa de STT; cuando salga un mejor VLM, cambia solo el modelo de visión. El resto del pipeline no cambia.',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: 'Costo: pipeline local vs precios de API en la nube',
        content: 'Un pipeline local no tiene tarifa por token; sus costos son el hardware que compras y la electricidad que consume. Que compense depende de tu volumen de consultas, del modelo en la nube que usarías en su lugar y del precio del hardware.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Un pipeline local no tiene tarifa por token, mientras que OpenAI lista GPT-5.5 a 5,00 $ por millón de tokens de entrada y 30,00 $ por millón de tokens de salida (leído el 23 de diciembre de 2026), unos 42 $ al mes para 3.000 consultas de 1.000 tokens de entrada y 300 de salida.' },
        ],
        columns: ['Concepto', 'Precio de lista de OpenAI', 'Local'],
        rows: [
          { 'Concepto': 'Tokens de texto de GPT-5.5', 'Precio de lista de OpenAI': '5,00 $ entrada / 30,00 $ salida por millón', 'Local': 'Sin tarifa por token' },
          { 'Concepto': 'Audio de gpt-realtime-2.1', 'Precio de lista de OpenAI': '32,00 $ entrada / 64,00 $ salida por millón', 'Local': 'whisper.cpp + Piper: sin tarifa por token' },
          { 'Concepto': 'Entrada de imagen de gpt-realtime-2.1', 'Precio de lista de OpenAI': '5,00 $ por millón de tokens', 'Local': 'VLM en tu GPU: sin tarifa por token' },
          { 'Concepto': 'Ejemplo: 3.000 consultas de texto', 'Precio de lista de OpenAI': 'Unos 42 $ al mes (GPT-5.5)', 'Local': 'Hardware + electricidad' },
        ],
        note: 'Los precios son los de lista de OpenAI por millón de tokens (nivel estándar, contexto corto) de su página de precios, leída el 23 de diciembre de 2026. El ejemplo supone 100 consultas al día durante 30 días con 1.000 tokens de entrada y 300 de salida cada una: 3 millones de tokens de entrada a 5,00 $ más 0,9 millones de tokens de salida a 30,00 $ dan 42 $. Los números de tokens son una suposición de PromptQuorum, no una medición; los tokens de audio e imagen, otros proveedores y los modelos más nuevos de OpenAI tienen otros precios. PromptQuorum no investigó precios de hardware para esta guía.',
      },
      architecture: {
        id: 'architecture',
        title: 'Visión general de la arquitectura',
        content:
          'El pipeline multimodal local usa un patrón de router-orquestador: las entradas se tipifican en el límite, se dirigen al modelo apropiado, y las salidas se combinan por el orquestador antes de generar la respuesta final.',
        items: [
          '**Tipos de entrada:** Audio de micrófono (voz), imagen de cámara o archivo (visión), texto de teclado (texto).',
          '**Lógica del router:** Detecta el tipo de entrada en el límite. Audio → modelo STT. Imagen → VLM. Texto → LLM directamente. Si llegan tanto audio como imagen juntos, procesar en paralelo y combinar.',
          '**Registro de modelos:** Cada tipo de entrada se mapea a una función manejadora que llama al modelo apropiado y devuelve una descripción/transcripción de texto.',
          '**Orquestador:** Recoge todas las salidas de los modelos, las combina en un único prompt para el LLM de texto, obtiene la respuesta del LLM y la dirige al TTS para la salida de voz o a la pantalla como texto.',
          '**Tipos de salida:** Respuesta de voz (Piper TTS), texto en pantalla, o datos estructurados (JSON) para integración con otros sistemas.',
          '**Procesamiento en paralelo:** el STT y el VLM pueden procesar a la vez; una consulta de voz sobre una imagen puede tener ambos en paralelo, de modo que la espera es aproximadamente la del paso más lento y no la suma de los dos.',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: 'El stack de componentes',
        content: 'Pila completa con los tamaños de modelo indicados y el papel de cada componente.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Según los tamaños leídos el 23 de diciembre de 2026, la pila con modelos separados suma unos 16 GB o más: Whisper large (3,9 GB) + Gemma 4 E4B (6,6–9,5 GB) + Qwen3 8B (5,2 GB); Piper TTS se ejecuta en la CPU.' },
          { type: 'plain-terms', text: 'Puedes reducir la suma a unos 10 GB usando Qwen3-VL 8B (6,2 GB) como modelo de visión y de texto a la vez: gestiona fotos y conversación en un solo modelo, mientras Whisper sigue encargándose de la voz y Piper de la salida de voz.' },
        ],
        columns: ['Capa', 'Herramienta', 'Modelo', 'Tamaño indicado', 'Rol'],
        rows: [
          { 'Capa': 'STT', 'Herramienta': 'whisper.cpp', 'Modelo': 'Whisper large-v3', 'Tamaño indicado': '3,9 GB', 'Rol': 'Voz → transcripción de texto' },
          { 'Capa': 'Visión', 'Herramienta': 'Ollama', 'Modelo': 'Gemma 4 E4B', 'Tamaño indicado': '6,6–9,5 GB', 'Rol': 'Imagen → descripción en texto' },
          { 'Capa': 'Razonamiento', 'Herramienta': 'Ollama', 'Modelo': 'Qwen3 8B Q4', 'Tamaño indicado': '5,2 GB', 'Rol': 'Texto → respuesta en texto' },
          { 'Capa': 'TTS', 'Herramienta': 'Piper', 'Modelo': 'en_US-lessac-medium', 'Tamaño indicado': 'Solo CPU', 'Rol': 'Texto → salida de voz' },
          { 'Capa': 'Total (modelos separados)', 'Herramienta': '', 'Modelo': '', 'Tamaño indicado': '~16 GB o más', 'Rol': 'Pipeline completo' },
        ],
        note: 'Los tamaños proceden de la tabla de memoria del README de whisper.cpp y de los tamaños de descarga de la biblioteca de Ollama, leídos el 23 de diciembre de 2026. Son tamaños indicados por los fabricantes y sumados, no VRAM medida; PromptQuorum no midió la VRAM. El intervalo de Gemma 4 E4B (6,6–9,5 GB) es el que Ollama indica para la etiqueta gemma4:e4b; el total usa la compilación de 6,6 GB como límite inferior.',
        callouts: [
          { type: 'tip', text: 'Usa Qwen3-VL 8B en lugar de Gemma 4 E4B + Qwen3 8B por separado para reducir la suma de tamaños a unos 10 GB. Qwen3-VL gestiona la descripción de imágenes y el razonamiento con texto en un solo modelo, sin necesidad de un VLM aparte.' },
          { type: 'tip', text: 'VLM alternativo: [Qwen3-VL 8B](/es/power-local-llm/local-vision-models-llava-ollama-2026) (6,2 GB de descarga en Ollama). La ficha de Qwen indica OCR para 32 idiomas; compáralo con Gemma 4 E4B en tus propios documentos. Vale la pena probarlo si procesas documentos en chino, japonés o coreano.' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: 'Niveles de hardware para multimodal',
        content: 'Cinco configuraciones de hardware, ordenadas por capacidad y memoria. La columna «Puede ejecutar» aplica los tamaños de modelos leídos el 23 de diciembre de 2026 (véase Datos rápidos); PromptQuorum no probó estas configuraciones.',
        columns: ['Nivel', 'GPU', 'RAM', 'Puede ejecutar'],
        rows: [
          { 'Nivel': 'Básico', 'GPU': 'RTX 3060 12 GB', 'RAM': '16 GB', 'Puede ejecutar': 'Whisper small + Qwen3-VL 8B (unos 7 GB)' },
          { 'Nivel': 'Medio', 'GPU': 'RTX 4070 12 GB', 'RAM': '32 GB', 'Puede ejecutar': 'Whisper large + Qwen3-VL 8B (unos 10 GB)' },
          { 'Nivel': 'Alto', 'GPU': 'RTX 4090 24 GB', 'RAM': '64 GB', 'Puede ejecutar': 'Pila separada (unos 16 GB o más)' },
          { 'Nivel': 'Apple medio', 'GPU': 'M5 Pro', 'RAM': '48 GB unificada', 'Puede ejecutar': 'Whisper large + Qwen3-VL 8B + Qwen3 8B (unos 15 GB)' },
          { 'Nivel': 'Apple alto', 'GPU': 'M5 Max', 'RAM': '128 GB unificada', 'Puede ejecutar': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: 'Los tamaños proceden de la tabla de memoria del README de whisper.cpp y de los tamaños de descarga de la biblioteca de Ollama (leídos el 23 de diciembre de 2026); no son VRAM medida, y la memoria de contexto, el sistema operativo y otras apps se suman. En el nivel «Medio», los modelos separados (Gemma 4 E4B + Qwen3 8B, unos 16 GB o más) solo caben intercambiando modelos; en «Alto», una alternativa es Gemma 4 12B (7,7–8,0 GB de descarga) + Qwen3 8B + Whisper large; en «Apple medio», macOS y otras apps también usan memoria; en «Apple alto», Gemma 4 31B pesa 19–20 GB de descarga, con margen según los tamaños indicados. Apple indica el M5 Pro con 24, 48 o 64 GB y el M5 Max con hasta 128 GB de memoria unificada (especificaciones del MacBook Pro en apple.com, leídas el 23 de diciembre de 2026).',
        callouts: [
          { type: 'tip', text: 'Un M5 Max con 128 GB de memoria unificada tiene sitio para Whisper large (3,9 GB), Gemma 4 31B (19–20 GB de descarga) y Piper a la vez, según los tamaños indicados; PromptQuorum no lo probó.' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: 'Caso de uso 1: Analizador de documentos controlado por voz',
        content:
          '**Habla una pregunta sobre una imagen de documento; el pipeline transcribe tu voz, procesa el documento visualmente y lee la respuesta en voz alta.** Este es el caso de uso principal para combinar STT + VLM + LLM + TTS.',
        items: [
          '**Ejemplo:** fotografía una factura y di: «¿Cuál es el importe total a pagar y la fecha límite de pago?»',
          '**Pipeline:** Whisper transcribe la pregunta → la imagen se envía a Gemma 4 E4B o Qwen3-VL → el VLM extrae el texto y la estructura de la factura → el LLM combina la pregunta + la salida del VLM → Piper lee la respuesta en voz alta.',
          '**Prompt:** «Aquí hay una imagen: [descripción del VLM]. El usuario pregunta: [transcripción]. Responde a la pregunta según el contenido de la imagen.»',
          '**VLM candidatos:** Qwen3-VL 8B o Gemma 4 E4B para el OCR de facturas y documentos; compáralos con tus propias facturas.',
          '**Valor para la privacidad:** historiales médicos, documentos legales y extractos financieros se procesan en tu propia máquina; que algún dato salga de ella depende de los componentes y ajustes que uses, así que revisa la actividad de red.',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: 'Caso de uso 2: Asistente de Q&A visual',
        content:
          '**Apunta una cámara a un objeto o escena, haz una pregunta de forma verbal y recibe una respuesta hablada.** Este caso de uso funciona como Google Lens con interacción de voz, pero se ejecuta en tu propio hardware.',
        items: [
          '**Aplicaciones:** inventario de almacén (fotografía un estante y pregunta «¿Cuántas unidades de SKU-4429 hay?»), inspección de campo (fotografía daños en maquinaria y pregunta qué se ve; una respuesta de IA no es una evaluación de seguridad, así que una persona cualificada decide si es seguro operar), accesibilidad (describir objetos para personas con discapacidad visual).',
          '**Implementación:** captura un fotograma de la cámara (OpenCV `cv2.VideoCapture(0).read()`), guárdalo como JPEG y pásalo al VLM junto con la transcripción de Whisper.',
          '**Modelos candidatos:** Gemma 4 E4B o Qwen3-VL 8B para la comprensión general de objetos y escenas.',
          '**Latencia:** aproximadamente 3–6 segundos entre captura de imagen + VLM + LLM + TTS en una RTX 4070 (estimación aproximada, no medida por PromptQuorum). Se reduce con un VLM más pequeño (Moondream 2 para identificar objetos sencillos).',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: 'Caso de uso 3: Transcripción de reunión + análisis de diapositivas',
        content:
          '**Ejecuta Whisper continuamente durante una reunión para construir una transcripción, mientras capturas periódicamente capturas de pantalla de diapositivas para análisis con VLM. Al final, combina transcripción + contenido de diapositivas para un resumen local y puntos de acción — siempre que ningún componente use un servicio en la nube.**',
        items: [
          '**STT:** ejecuta faster-whisper sobre fragmentos de audio que tú mismo recoges durante la reunión; su función transcribe devuelve los segmentos como un generador. Acumula los segmentos en un búfer de transcripción.',
          '**Visión:** cada vez que aparezca una diapositiva nueva (detectada por diferencia en la captura de pantalla), captura la pantalla y pásala a Gemma 4 E4B para que la describa.',
          '**Combinación:** al final de la reunión (o bajo demanda), pasa la transcripción + las descripciones de las diapositivas a Qwen3 8B: «Resume esta reunión y enumera las tareas pendientes. Transcripción: [...]. Contenido de las diapositivas: [...].»',
          '**Salida:** resumen leído en voz alta (Piper TTS) + archivo de texto guardado en local.',
          '**Valor para el RGPD:** si se ejecuta como se describe, sin componentes en la nube, el procesamiento de la reunión se queda en tu máquina y no se envía audio, transcripción ni diapositivas a ningún servicio en la nube. Que esto cumpla los requisitos del RGPD en entornos legales, médicos o empresariales depende aún de tu base jurídica, tu política de conservación y otras medidas; consulta con tu equipo de cumplimiento. Grabar a personas en una reunión también exige su consentimiento u otra base jurídica según la ley local.',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: 'Caso de uso 4: Herramienta de accesibilidad local',
        content:
          '**Un pipeline multimodal local puede servir como lector de pantalla y asistente de UI controlado por voz para usuarios con discapacidades visuales o motoras — funcionando sin conexión, de modo que el contenido de la pantalla no se envía a un servicio de accesibilidad en la nube mientras ningún componente se conecte al exterior.**',
        items: [
          '**Lector de pantalla:** captura de pantalla cada 2 segundos → Gemma 4 E4B describe lo que hay en pantalla → Piper lo lee en voz alta. Añade comandos de voz (Whisper) para controlar qué describir a continuación.',
          '**Navegación por voz:** Whisper transcribe los comandos de voz → el LLM interpreta la intención → ejecuta acciones de teclado y ratón con pyautogui. No hace falta internet.',
          '**Ventaja para la privacidad:** las personas con discapacidad suelen usar herramientas de accesibilidad en contextos sensibles (portales médicos, cuentas financieras). Una herramienta local mantiene el contenido de la pantalla en tu máquina mientras ninguno de sus componentes haga llamadas de red (comprueba esto en tu configuración).',
          '**Uso con poca conectividad:** tras descargar los modelos, el pipeline puede funcionar sin conexión a internet, algo que puede importar en hospitales, edificios públicos y zonas con internet restringido.',
          '**Elección de modelo para accesibilidad:** Moondream 2 (1,7 GB de descarga en Ollama, ventana de contexto de 2K tokens) para descripciones de pantalla más ligeras; Gemma 4 E4B (6,6 GB de descarga) para descripciones más ricas. PromptQuorum no midió la velocidad.',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: 'Caso de uso 5: Análisis local de cámara de seguridad',
        content:
          '**Captura frames de una cámara IP, ejecuta detección de movimiento localmente y activa el análisis VLM solo cuando se detecta movimiento — sin servicios de cámara en la nube ni almacenamiento de video de terceros.**',
        items: [
          '**Captura de fotogramas:** usa OpenCV para capturar un fotograma cada 5–10 segundos de una cámara IP por RTSP (`cv2.VideoCapture("rtsp://camera-ip:554/stream")`). Para cámaras USB, usa el índice de dispositivo 0.',
          '**Detección de movimiento:** calcula la diferencia entre fotogramas consecutivos con `cv2.absdiff()`. Omite los fotogramas por debajo del umbral de movimiento; así evitas llamadas innecesarias al VLM en escenas estáticas y vacías.',
          '**Análisis con VLM:** cuando se detecta movimiento, envía el fotograma al VLM: «Describe qué está pasando. ¿Hay una persona? ¿Qué está haciendo?»',
          '**Aviso:** si la respuesta indica una persona o una anomalía, lanza una notificación local de escritorio y un aviso de Piper TTS («Persona detectada en la puerta principal»). No se necesita ningún servicio de notificaciones en la nube.',
          '**Ventaja para la privacidad:** según la página de planes de Ring (leída el 23 de diciembre de 2026), los vídeos de eventos de movimiento de sus timbres y cámaras se guardan en la nube hasta 180 días y se requiere una suscripción de Ring para ese historial ([ring.com](https://ring.com/protect-plans)). Esta configuración mantiene las grabaciones en tu hardware, sin suscripción y sin almacenamiento de vídeo de terceros por defecto. Grabar espacios públicos, vecinos o empleados puede ser ilegal (la exención doméstica del RGPD normalmente no lo cubre), así que revisa antes la ley local y las normas de señalización.',
          '**Elección del VLM:** Moondream 2 (1,7 GB de descarga en Ollama) para descripciones ligeras de fotogramas, o Gemma 4 E4B (6,6 GB de descarga) para descripciones de escena más ricas; PromptQuorum no midió la velocidad por fotograma.',
          '**Nota de hardware:** Apple indica para el Mac mini con M6 4 W en reposo y 70 W de consumo máximo (Soporte de Apple, leído el 23 de diciembre de 2026); PromptQuorum no midió el consumo de esta pila.',
        ],
        callouts: [
          { type: 'warning', text: 'Es información general, no asesoramiento jurídico. Las normas sobre grabar personas, cámaras y datos de voz o biométricos varían según el país (por ejemplo, el RGPD en la UE, la BIPA en Illinois, la APPI en Japón, la PIPL en China y la PIPA en Corea); revisa las normas locales de grabación y privacidad y consulta a un abogado o a tu delegado de protección de datos. No uses el modelo de visión para identificar a personas concretas por su rostro o su voz sin una base jurídica (el artículo 9 del RGPD cubre los datos biométricos tratados para identificar de forma única a una persona).' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'Construyendo el orquestador Python',
        content: 'Un orquestador asíncrono en Python envía las entradas al modelo adecuado y combina las salidas. Con asyncio, el STT y el procesamiento de imágenes pueden ejecutarse en paralelo. Los comandos siguen la documentación de whisper.cpp y Piper leída el 23 de diciembre de 2026; PromptQuorum no ejecutó este script como parte de esta reseña. El script borra cada grabación temporal y cada archivo de audio de Piper después de usarlos; añade tus propias reglas de conservación si registras transcripciones. El bucle graba el micrófono de forma continua en ventanas de 5 segundos: avisa a las personas presentes antes de ejecutarlo.',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: 'Optimización del rendimiento',
        content: 'Optimizaciones clave para reducir la latencia de la pila multimodal completa. Las cifras de tiempo de esta guía son estimaciones aproximadas, no mediciones de PromptQuorum:',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Las dos optimizaciones principales: (1) ejecutar STT y VLM en paralelo con asyncio cuando hay audio e imagen, y (2) enviar la salida del LLM al TTS frase a frase para que el audio empiece antes de que el LLM termine.' },
          { type: 'plain-terms', text: 'Con cifras ilustrativas (no mediciones): sin paralelismo, el pipeline es STT (0,5 s) → VLM (3 s) → LLM (1 s) → TTS (0,1 s) = 4,6 s. Con STT + VLM en paralelo es max(STT, VLM) (3 s) → LLM (1 s) → TTS (0,1 s) = 4,1 s. Con TTS en flujo, el usuario oye el audio a los 3,5 s en lugar de a los 4,6 s.' },
        ],
        items: [
          '**STT + VLM en paralelo:** usa `asyncio.gather(transcribe_audio(), describe_image())` para ejecutar ambos a la vez; el ahorro es como máximo la duración del paso más corto.',
          '**Mantén los modelos cargados:** Ollama mantiene un modelo cargado 5 minutos tras la última petición por defecto y permite cambiarlo con el parámetro keep_alive de la petición o la variable OLLAMA_KEEP_ALIVE (FAQ de Ollama, leída el 23 de diciembre de 2026). whisper.cpp en modo de flujo permanece cargado. Evita recargar modelos entre consultas.',
          '**Enviar LLM → TTS en flujo:** detecta los límites de frase (`.`, `!`, `?`) en la salida en flujo del LLM. Pasa cada frase completa a Piper mientras el LLM sigue generando.',
          '**Gestión de la VRAM:** si la VRAM va justa, descarga el VLM tras procesar la imagen con una petición con keep_alive en 0 (o ejecuta `ollama stop <modelo>`) antes de cargar el LLM de texto (FAQ de Ollama). Cada intercambio añade una espera de carga. No uses para esto el endpoint de borrado de Ollama: elimina el modelo del disco.',
          '**Usa Qwen3-VL como VLM + LLM combinado:** elimina el coste de cambiar de modelo; un solo modelo se encarga de la descripción de imágenes y del razonamiento con texto. La ficha de Qwen indica «Text Understanding on par with pure LLMs»; compáralo con Qwen3 8B en tus propios prompts.',
          '**Mantén Piper cargado:** la línea de comandos de Piper carga el modelo de voz en cada llamada, algo que la documentación de Piper califica de lento para uso repetido y para lo que recomienda el servidor HTTP (python3 -m piper_tts.http_server -m en_US-lessac-medium, puerto 5000). Pásale cada frase completa mientras el LLM genera.',
          '**Graba hasta el silencio:** una ventana de grabación fija puede cortar una frase o añadir tiempo muerto. Graba en cambio hasta que la señal permanezca en silencio un momento, por ejemplo con el filtro silencedetect de ffmpeg o una biblioteca de detección de actividad de voz, y no respondas si la transcripción está vacía.',
          '**Configura el idioma:** whisper-cli usa inglés por defecto (-l en); pasa -l es, -l ja, -l ko o -l auto y usa un archivo de modelo multilingüe (ggml-small.bin, no ggml-small.en.bin). whisper-cli también acepta --prompt con un prompt inicial, que puedes rellenar con términos de tu ámbito. Elige una voz de Piper en el idioma de la respuesta.',
          '**Limpia la salida del modelo antes de hablar:** las marcas de Markdown suenan raras al leerlas en voz alta; pide al LLM frases sencillas y elimina los símbolos sobrantes. Ollama devuelve el razonamiento de un modelo con pensamiento en un campo aparte, y su parámetro think en false pide que no se genere pensamiento, lo que puede acortar la espera hasta la primera palabra hablada (documentación de Ollama, leída el 23 de diciembre de 2026).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Limitaciones',
        content: '**Un pipeline multimodal local no es un único modelo puntero en la nube como GPT-5.5.** Conocer las diferencias ayuda a diseñar soluciones alternativas.',
        items: [
          '**Costuras entre modalidades:** la salida de visión se convierte en texto antes de pasar al LLM de texto. El LLM no puede razonar directamente sobre las características de la imagen; razona sobre una descripción en texto. Esto pierde información en tareas que exigen razonamiento visual sutil.',
          '**Sin vídeo en tiempo real:** los VLM locales usados aquí procesan fotogramas sueltos, no vídeo continuo. Para vídeo, extrae fotogramas a 0,5–2 FPS y procésalos uno tras otro, de modo que la configuración no puede responder a «qué pasó en los últimos 5 segundos de este vídeo».',
          '**Diferencia de calidad del VLM:** en infografías complejas, texto manuscrito, escenas ambiguas y tareas que exigen amplio conocimiento del mundo, los modelos de visión locales (Gemma 4 E4B, Qwen3-VL 8B) pueden ser menos precisos que los grandes modelos en la nube. PromptQuorum no los evaluó con pruebas comparativas; prueba con tus propias imágenes.',
          '**Presión sobre la VRAM:** ejecutar modelos separados a la vez en una GPU exige gestionar la memoria con cuidado. La pila con modelos separados (unos 16 GB según los tamaños indicados) no cabe en una GPU de 12 GB, y un modelo que no cabe puede fallar con un error de memoria insuficiente (OOM).',
          '**Latencia frente a la nube:** un pipeline local encadena varias llamadas a modelos en tu propio hardware, mientras que una API en la nube las resuelve en los servidores del proveedor. PromptQuorum no evaluó ninguna de las dos opciones; mide ambas con tus propias entradas.',
          '**Consistencia:** los modelos locales pueden alucinar tanto en las descripciones de imágenes como en las respuestas del LLM; verifica las salidas que importen.',
          '**Contenido de imagen y audio no fiable:** OWASP incluye la inyección de prompts multimodal (una instrucción oculta en una imagen que acompaña a un texto inocuo) en LLM01:2025 Prompt Injection (leído el 23 de diciembre de 2026). El texto de una foto o captura llega al LLM como parte de la descripción de la imagen, así que no dejes que el pipeline ejecute comandos derivados de él (por ejemplo, las acciones de pyautogui del caso de uso 4) sin un paso de confirmación.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué alternativas a GPT-4V funcionan por completo en el propio dispositivo?',
            a: 'Los modelos abiertos de visión y lenguaje servidos con Ollama pueden sustituir a OpenAI GPT-4V en tu propio hardware: Qwen3-VL 8B (6,2 GB de descarga, contexto de 256K) y Gemma 4 E4B (6,6–9,5 GB, contexto de 128K) en GPU de 8–12 GB, y Gemma 4 31B (19–20 GB) o Qwen3-VL 32B (21 GB) en tarjetas de 24 GB o Apple Silicon con 32 GB o más de memoria unificada (tamaños de la biblioteca de Ollama, leídos el 23 de diciembre de 2026). Procesan imagen y texto en una sola petición, sin API en la nube. En infografías complejas, escritura a mano o tareas que exigen amplio conocimiento del mundo, la precisión puede ser menor que la de los grandes modelos en la nube; prueba con tus propias imágenes. Para añadir entrada y salida de voz, combínalos con whisper.cpp y Piper como se describe en esta guía.',
          },
          {
            q: '¿Puedo usar un solo modelo para visión y razonamiento con texto?',
            a: 'Sí. Qwen3-VL 8B se encarga de entender imágenes y de razonar con texto en un solo modelo, así que puedes prescindir de la configuración separada de Gemma 4 E4B + Qwen3 8B. Según los tamaños indicados, el total baja de unos 16 GB a unos 10 GB (con Whisper large) y desaparece una llamada a la API de Ollama. La ficha de Qwen indica «Text Understanding on par with pure LLMs»; PromptQuorum no lo comparó con un Qwen3 8B dedicado, así que prueba ambos con tus propios prompts.',
          },
          {
            q: '¿Cómo gestiono la entrada de vídeo en un pipeline multimodal local?',
            a: 'Extrae fotogramas del vídeo con OpenCV (`cv2.VideoCapture`) y procesa cada fotograma por separado con el VLM. Para un vídeo de 1 minuto a 1 FPS obtienes 60 fotogramas; si cada uno tarda 2–5 segundos (estimación aproximada, no medida por PromptQuorum), analizar todo el vídeo llevaría 2–5 minutos. Para vigilancia en tiempo real, procesa solo un fotograma cada 2–3 segundos y usa detección de movimiento para omitir los estáticos. Este enfoque mira fotogramas sueltos; por sí solo no sigue objetos ni secuencias temporales entre fotogramas.',
          },
          {
            q: '¿Cuál es la VRAM mínima de GPU para la pila multimodal completa?',
            a: 'Sumando los tamaños leídos el 23 de diciembre de 2026, una configuración con VRAM compartida (todos los modelos cargados a la vez) con Whisper large (3,9 GB), Gemma 4 E4B (6,6–9,5 GB) y Qwen3 8B (5,2 GB) llega a unos 16 GB o más sin la memoria de contexto (unos 19 GB con la variante de 9,5 GB). Si Qwen3-VL 8B (6,2 GB) sustituye al VLM y al LLM de texto, Whisper large más Qwen3-VL 8B son unos 10 GB, y unos 7 GB con Whisper small. En una GPU de 12 GB (RTX 4070) cabe el enfoque combinado; la pila con modelos separados necesita una GPU de 24 GB o intercambiar modelos. En una GPU de 8 GB, usa un modelo más pequeño o una cuantización más agresiva e intercambia modelos entre consultas de imagen y de texto. PromptQuorum no midió la VRAM.',
          },
          {
            q: '¿Puede el pipeline multimodal procesar PDF?',
            a: 'No directamente: los VLM locales aceptan imágenes, no PDF. Convierte primero las páginas del PDF en imágenes con pdf2image (`pip install pdf2image`) o pypdfium2 (`pip install pypdfium2`) y pasa cada página al VLM por separado. Para un PDF de 10 páginas obtienes 10 descripciones de imagen, que pasas juntas al LLM de texto para un análisis o resumen combinado. Es más lento que la compatibilidad nativa con PDF y puede funcionar con documentos estructurados; compara los resultados con las páginas originales.',
          },
          {
            q: '¿Es el pipeline multimodal local conforme al RGPD para uso médico o legal?',
            a: 'Un pipeline multimodal local sin tráfico de red en funcionamiento reduce el riesgo de transferencia de datos, pero el cumplimiento del RGPD depende de la base jurídica, la evaluación de impacto, la política de conservación y los procedimientos ante brechas, no solo de dónde están los datos. Comprueba con Wireshark que el proceso del pipeline no envía paquetes hacia el exterior. Si tu orquestador guarda el historial de conversaciones o archivos de imagen, esos almacenes están sujetos a requisitos estrictos de conservación y control de acceso; usa memoria volátil o almacenamiento local cifrado con plazos documentados. Para uso médico o legal, consulta con tus equipos jurídico y de cumplimiento. Es información general, no asesoramiento jurídico; revisa las normas de grabación y privacidad de tu país.',
          },
          {
            q: '¿Puedo añadir búsqueda web al pipeline multimodal?',
            a: 'Sí, pero una búsqueda web envía el texto de la consulta al servicio de búsqueda, así que el pipeline deja de funcionar totalmente sin conexión. Añade un paso de búsqueda entre el orquestador y el LLM de texto, con una API de búsqueda a tu elección o un sistema RAG local (AnythingLLM, PrivateGPT), para recuperar contexto antes del paso de razonamiento. El LLM razona entonces sobre la transcripción + la descripción de la imagen + los resultados de búsqueda. Esto suma a la espera el tiempo de la búsqueda, pero permite responder preguntas de actualidad junto con el análisis de imágenes.',
          },
          {
            q: '¿Cuánta electricidad consume la pila multimodal completa funcionando 24/7?',
            a: 'PromptQuorum no midió este pipeline, así que estos son límites a partir de cifras publicadas, leídas el 23 de diciembre de 2026. Soporte de Apple indica para el Mac mini con M6 4 W en reposo y 70 W como máximo, y para el Mac mini con M5 Pro (configuración de 64 GB) 6 W en reposo y 145 W como máximo. NVIDIA indica una potencia gráfica total de 200 W para la GeForce RTX 4070 y de 450 W para la RTX 4090 (solo la tarjeta gráfica). La Administración de Información Energética de EE. UU. informa de un precio residencial medio de 18,64 centavos por kWh en octubre de 2026 (provisional). En 730 horas (un mes), 4 W en reposo constante cuestan unos 0,54 $ y 6 W unos 0,82 $; el consumo máximo constante costaría unos 9,53 $ (70 W), 19,73 $ (145 W), 27,21 $ (200 W) o 61,23 $ (450 W). El consumo real queda entre estos límites y depende de la frecuencia con la que se ejecute el pipeline; los precios de la electricidad en tu país difieren de la media de EE. UU.',
          },
          {
            q: '¿Puedo usar el pipeline con voz en español, japonés o coreano?',
            a: 'Sí, con los ajustes adecuados. whisper-cli usa inglés por defecto; pasa -l es, -l ja o -l ko (o -l auto) y usa un archivo de modelo multilingüe como ggml-small.bin en lugar de un archivo .en (código fuente de la línea de comandos de whisper.cpp, leído el 23 de diciembre de 2026). La lista de voces de Piper incluye voces es_ES, es_MX, ja_JP y ko_KR, por ejemplo ja_JP-hi_fi_captain-medium y ko_KR-kss-medium (VOICES.md de Piper y repositorio rhasspy/piper-voices en Hugging Face, leídos el 23 de diciembre de 2026). La ficha de Qwen3-VL 8B indica OCR para 32 idiomas. PromptQuorum no probó la precisión del reconocimiento en estos idiomas; prueba con tus propias grabaciones.',
          },
          {
            q: '¿Gemma 4 acepta audio directamente, de modo que pueda prescindir de Whisper?',
            a: 'La ficha de Gemma 4 E4B en Hugging Face indica entrada de texto, imagen y audio con salida de texto, mientras que la biblioteca de Ollama indica solo entrada de texto e imagen para las etiquetas de gemma4 (ambas leídas el 23 de diciembre de 2026). El libro electrónico Edge AI Engineering (mjrovai.github.io, leído el 23 de diciembre de 2026) señala que Ollama aún no admite entrada de audio en la Raspberry Pi, mientras que llama.cpp sí. PromptQuorum no probó la entrada de audio; si Ollama es tu entorno de ejecución, mantén whisper.cpp para el reconocimiento de voz.',
          },
          {
            q: '¿Existe una alternativa todo en uno a conectar las piezas por tu cuenta?',
            a: 'LocalAI es un ejemplo: el README de su repositorio (licencia MIT, leído el 23 de diciembre de 2026) describe una API para texto, visión, voz a texto y texto a voz, con más de 80 backends. Es un servidor aparte que debes instalar y proteger, y PromptQuorum no lo probó. El orquestador de esta guía llama en cambio directamente a whisper.cpp, Ollama y Piper, lo que mantiene cada componente sustituible.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[whisper.cpp en GitHub](https://github.com/ggml-org/whisper.cpp) — fuente del componente de STT, licencia MIT y tabla de memoria (leído el 23 de diciembre de 2026).',
          '[faster-whisper en GitHub](https://github.com/SYSTRAN/faster-whisper) — alternativa de STT en Python con un filtro VAD de Silero que omite los tramos sin voz (leído el 23 de diciembre de 2026).',
          '[Gemma 4 en la biblioteca de Ollama](https://ollama.com/library/gemma4) — tamaños de descarga y ventanas de contexto (leídos el 23 de diciembre de 2026).',
          '[Ficha del modelo Gemma 4 E4B en Hugging Face](https://huggingface.co/google/gemma-4-E4B-it) — licencia, parámetros y tipos de entrada.',
          '[Qwen3-VL en la biblioteca de Ollama](https://ollama.com/library/qwen3-vl) y [ficha de Qwen3-VL 8B](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — tamaños, licencia e idiomas de OCR.',
          '[Qwen3 en la biblioteca de Ollama](https://ollama.com/library/qwen3) y [ficha de Qwen3 8B](https://huggingface.co/Qwen/Qwen3-8B) — tamaño, licencia y modo de pensamiento.',
          '[Documentación de Ollama](https://docs.ollama.com/faq) — keep_alive y descarga de modelos; [modo de pensamiento](https://docs.ollama.com/capabilities/thinking).',
          '[Piper TTS (piper1-gpl) en GitHub](https://github.com/OHF-Voice/piper1-gpl) — componente de TTS, [línea de comandos](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md), [servidor HTTP](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md) y [lista de voces](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md); el original archivado [rhasspy/piper](https://github.com/rhasspy/piper) tiene licencia MIT (leído el 23 de diciembre de 2026).',
          '[Coqui TTS en GitHub](https://github.com/coqui-ai/TTS) — TTS alternativo con clonación de voz.',
          '[Precios de la API de OpenAI](https://developers.openai.com/api/docs/pricing) — precios de lista de GPT-5.5 y de los modelos realtime (leídos el 23 de diciembre de 2026).',
          '[Soporte de Apple: consumo del Mac mini](https://support.apple.com/es-es/103253) y [especificaciones del MacBook Pro](https://www.apple.com/es/macbook-pro/specs/) — potencia en reposo y máxima, opciones de memoria.',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/es-es/geforce/graphics-cards/40-series/rtx-4070-family/) y [RTX 4090](https://www.nvidia.com/es-es/geforce/graphics-cards/40-series/rtx-4090/) — potencia gráfica total.',
          '[Administración de Información Energética de EE. UU.: Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — precio residencial medio de la electricidad.',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — riesgo de inyección de prompts multimodal.',
          '[Planes de protección de Ring](https://ring.com/protect-plans) — dónde guarda Ring los vídeos de eventos de movimiento.',
          '[Edge AI Engineering: Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — pipeline de voz e imagen en una Raspberry Pi; compatibilidad con entrada de audio en Ollama frente a llama.cpp.',
          '[LocalAI en GitHub](https://github.com/mudler/LocalAI) — servidor de API local todo en uno (licencia MIT).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectura relacionada',
        items: [
          '[Reconocimiento de voz local 2026: Whisper.cpp vs faster-whisper](/es/power-local-llm/local-whisper-stt-comparison) — Análisis detallado del componente STT.',
          '[Modelos de visión locales 2026: LLaVA, Llama 3.2 Vision y Ollama](/es/power-local-llm/local-vision-models-llava-ollama-2026) — Análisis detallado del componente de visión.',
          '[TTS local y clonación de voz 2026](/es/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Análisis detallado del componente TTS.',
          '[Cómo construir un asistente de voz completamente offline en 2026](/es/power-local-llm/build-local-voice-assistant-2026) — La versión solo de voz (más simple, voz + LLM + TTS sin visión).',
          '[Guía de hardware para LLM local](/es/local-llms/local-llm-hardware-guide) — Selección de hardware para pipelines multi-modelo.',
          '[Cuantización de LLM explicada](/es/local-llms/llm-quantization-explained) — Cómo encajar múltiples modelos en VRAM limitada mediante cuantización.',
          '[Reseña de pyVideoTrans](/es/power-local-llm/pyvideotrans-review) — un flujo listo para usar que encadena reconocimiento de voz, traducción de subtítulos, texto a voz y fusión de vídeo, con motores locales o en la nube; PromptQuorum no lo ha probado.',
        ],
      },
    },
},

  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-pt.webp',
    title: 'Pipeline multimodal de IA local 2026: combine voz, visão e texto offline',
    seoTitle: 'Pipeline multimodal local 2026: voz + visão + texto',
    intro:
      'Um pipeline multimodal de IA local combina modelos especializados separados para cada modalidade: whisper.cpp para a entrada de voz, Gemma 4 E4B ou Qwen3-VL para entender imagens, um LLM do Ollama para raciocínio com texto e Piper TTS para a saída de voz. Um orquestrador reúne tudo em um sistema que pode funcionar offline depois que os modelos são baixados. É uma alternativa no próprio dispositivo a modelos multimodais na nuvem, como o GPT-4V e o GPT-5.5 da OpenAI: nenhum modelo único entende tudo, mas o orquestrador envia cada tipo de entrada ao modelo certo e combina as saídas. Este guia mostra como montar um pipeline multimodal local com esses componentes de código aberto: arquitetura, pilha de componentes, níveis de hardware, cinco casos de uso e um orquestrador assíncrono em Python que processa voz e imagem em paralelo.',
    metaDescription:
      'Monte em 2026 uma alternativa local ao GPT-4V: whisper.cpp, Gemma 4, Qwen3-VL, Ollama e Piper TTS, com tamanhos, níveis de hardware e código Python.',
    twitterDescription:
      'IA multimodal local em 2026: uma alternativa no estilo GPT-4V no seu próprio hardware. Whisper STT + visão com Gemma 4 / Qwen3-VL + LLM do Ollama + Piper TTS, com tamanhos de modelos, níveis de hardware e código Python.',
    readTime: '16 min de leitura',
    educationalLevel: 'Advanced',
    primaryTerm: 'pipeline multimodal de IA local',
    targetKeywords: [
      'pipeline multimodal IA local 2026',
      'whisper gemma qwen3-vl ollama piper',
      'IA multimodal offline',
      'voz visão texto IA local',
      'alternativa local ao GPT-5.5',
      'construir IA multimodal offline',
      'pipeline voz visão local',
      'integração gemma whisper',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Gemma 4 E4B',
      'Gemma 4 31B',
      'Gemma 4 12B',
      'Qwen3-VL 8B',
      'Qwen3 8B',
      'Moondream 2',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060 12 GB',
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Pro 48 GB',
      'Apple M5 Max 128 GB',
    ],
    leadAnswerBlock:
      '**Os tamanhos listados dos modelos somam cerca de 10 GB com o Qwen3-VL 8B como modelo único de imagem e texto, ou 16 GB ou mais com modelos separados (tamanhos lidos em 23 de dezembro de 2026, sem contexto).** A PromptQuorum não mediu a memória da GPU.',
    quickAnswerTop: {
      pt: {
        question: 'Como você constrói um pipeline multimodal de IA local com voz, visão e texto em 2026?',
        answer:
          'Combine quatro modelos especializados: whisper.cpp (voz → texto), um modelo de visão e linguagem como Gemma 4 E4B ou Qwen3-VL (imagem → descrição em texto), um LLM do Ollama como o Qwen3 8B (texto → raciocínio em texto) e o Piper TTS (texto → fala). Um orquestrador assíncrono em Python detecta o tipo de entrada, envia ao modelo certo e combina as saídas em uma resposta coerente. Somando os tamanhos listados pelo whisper.cpp e pelo Ollama (lidos em 23 de dezembro de 2026), os modelos separados somam cerca de 16 GB ou mais (o Ollama lista o Gemma 4 E4B com 6,6–9,5 GB); com o Qwen3-VL 8B como um modelo único para imagens e texto, cerca de 10 GB. A PromptQuorum não mediu a VRAM.',
        bullets: [
          'Entrada de voz: whisper.cpp (Metal no Mac, CUDA na NVIDIA) → transcrição em texto.',
          'Entrada de imagem: Gemma 4 E4B ou Qwen3-VL 8B via Ollama → descrição em texto.',
          'Raciocínio com texto: Ollama + Qwen3 8B → texto de resposta.',
          'Saída de voz: Piper TTS (CPU) → reprodução de áudio.',
          'Hardware pelos tamanhos listados: uma GPU de 12 GB comporta a configuração com um único modelo de visão (cerca de 10 GB); modelos separados (cerca de 16 GB ou mais) pedem uma GPU de 24 GB ou um Mac com Apple Silicon com memória unificada suficiente.',
          'Visão e LLM podem compartilhar uma instância do Ollama (o Qwen3-VL faz os dois).',
          'Soma dos tamanhos listados para modelos separados: cerca de 16 GB ou mais (Whisper large 3,9 GB + Gemma 4 E4B 6,6–9,5 GB + Qwen3 8B 5,2 GB) sem a memória de contexto; o Piper roda na CPU.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: '#key-takeaways' },
      { label: 'Dados rápidos', anchor: '#quick-facts' },
      { label: 'O que é um pipeline multimodal?', anchor: '#what-is-multimodal' },
      { label: 'Custo: pipeline local vs preços de API na nuvem', anchor: '#cost-comparison' },
      { label: 'Visão geral da arquitetura', anchor: '#architecture' },
      { label: 'O stack de componentes', anchor: '#component-stack' },
      { label: 'Níveis de hardware', anchor: '#hardware-tiers' },
      { label: 'Caso de uso 1: Analisador de documentos por voz', anchor: '#use-case-1' },
      { label: 'Caso de uso 2: Assistente de Q&A visual', anchor: '#use-case-2' },
      { label: 'Caso de uso 3: Transcrição de reunião + análise de slides', anchor: '#use-case-3' },
      { label: 'Caso de uso 4: Ferramenta de acessibilidade local', anchor: '#use-case-4' },
      { label: 'Caso de uso 5: Análise local de câmera de segurança', anchor: '#use-case-5' },
      { label: 'Construindo o orquestrador Python', anchor: '#orchestrator' },
      { label: 'Otimização do desempenho', anchor: '#performance' },
      { label: 'Limitações', anchor: '#limitations' },
      { label: 'Perguntas frequentes', anchor: '#faq' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Leitura relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Um pipeline multimodal local são quatro modelos separados orquestrados juntos, e não um modelo único como o GPT-5.5.** O whisper.cpp cuida da voz, um VLM (Gemma 4 E4B ou Qwen3-VL) das imagens, um LLM do raciocínio com texto e o Piper da saída de voz. O orquestrador envia as entradas ao modelo certo e combina as saídas.',
          '**O Qwen3-VL 8B pode ser ao mesmo tempo o VLM e o LLM de texto.** Ele aceita texto e imagens em um só modelo, o que reduz a soma dos tamanhos de cerca de 16 GB ou mais (modelos separados) para cerca de 10 GB (Whisper large 3,9 GB + Qwen3-VL 8B 6,2 GB). O model card da Qwen indica "Text Understanding on par with pure LLMs"; a PromptQuorum não o comparou com o Qwen3 8B.',
          '**Hardware pelos tamanhos listados:** uma GPU de 12 GB (RTX 3060 ou RTX 4070) comporta a configuração com um único modelo; modelos separados (cerca de 16 GB ou mais) pedem uma GPU de 24 GB, como a RTX 4090, ou um Mac com Apple Silicon com memória unificada suficiente. A memória de contexto vem além disso.',
          '**Cinco casos de uso práticos justificam a complexidade:** análise de documentos por voz, perguntas e respostas visuais com interação por voz, transcrição de reuniões com análise de slides, ferramentas locais de leitura de tela para acessibilidade e análise local de câmeras de segurança.',
          '**A orquestração assíncrona pode encurtar a espera.** O reconhecimento de voz e a visão podem rodar em paralelo quando há áudio e imagem; o LLM de texto espera os dois e gera uma resposta combinada.',
          '**Enviar a saída do LLM ao TTS em fluxo pode reduzir a espera percebida.** O áudio começa com a primeira frase completa enquanto o LLM ainda escreve o restante.',
          '**Isto não é o GPT-5.5.** Modelos separados geram "costuras": a descrição do modelo de visão passa como texto ao LLM e parte do raciocínio entre modalidades se perde. Em tarefas multimodais complexas a qualidade pode ficar abaixo dos grandes modelos na nuvem, mas pode bastar para documentos estruturados e fotos nítidas; teste com o seu próprio material.',
          '**Defina o idioma falado.** O whisper-cli usa inglês quando nada é indicado (-l en é o padrão); passe -l pt, -l ja ou -l ko (ou -l auto), use um modelo multilíngue como o ggml-small.bin em vez de um arquivo .en e escolha uma voz do Piper no mesmo idioma.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'Dados rápidos',
        items: [
          '**Tamanhos somados, modelos separados (aproximado):** cerca de 16 GB ou mais — Whisper large 3,9 GB (tabela de memória do README do whisper.cpp) + Gemma 4 E4B 6,6–9,5 GB (faixa que o Ollama lista para a tag gemma4:e4b; com 9,5 GB a soma chega a cerca de 19 GB) + Qwen3 8B 5,2 GB (tamanhos de download da biblioteca do Ollama, lidos em 23 de dezembro de 2026), sem a memória de contexto. O Piper roda na CPU. A PromptQuorum não mediu a VRAM.',
          '**Pilha simplificada (aproximado):** cerca de 10 GB — Whisper large 3,9 GB + Qwen3-VL 8B 6,2 GB (cerca de 7 GB com o Whisper small de 0,85 GB). Um único modelo de visão cuida da compreensão de imagens e do raciocínio com texto.',
          '**Latência de voz (estimativa aproximada, não medida pela PromptQuorum; Whisper small, RTX 4070):** ~200–500 ms de STT, 500–1.500 ms até o primeiro token do LLM.',
          '**Latência do processamento de imagens (estimativa aproximada; Gemma 4 E4B, RTX 4070):** ~2–5 segundos por imagem, conforme a resolução e o prompt.',
          '**Sem vídeo em tempo real:** os VLMs deste guia processam imagens estáticas, não fluxos de vídeo contínuos. Para vídeo, extraia quadros a 1 FPS e processe cada um (o model card do Gemma 4 descreve a entrada de vídeo como sequências de quadros).',
          '**Mesma instância do Ollama para VLM + LLM:** o Ollama pode servir o Qwen3-VL como modelo de visão e como modelo de texto, economizando memória.',
          '**Áudio nativo é possível em alguns modelos:** o model card do Gemma 4 E4B (Hugging Face) lista entrada de texto, imagem e áudio, enquanto a biblioteca do Ollama lista entrada de texto e imagem para as tags do gemma4 (lido em 23 de dezembro de 2026). A PromptQuorum não testou a entrada de áudio, por isso este guia mantém o whisper.cpp para a fala.',
          '**Licenças (lidas em 23 de dezembro de 2026; outros componentes citados neste guia têm licenças próprias):** whisper.cpp MIT (GitHub), Gemma 4 E4B Apache 2.0 (model card no Hugging Face), Qwen3 8B e Qwen3-VL 8B Apache 2.0 (model cards no Hugging Face), Piper GPL-3.0. O repositório original rhasspy/piper (licença MIT) está arquivado no GitHub; o desenvolvimento continua em OHF-Voice/piper1-gpl (última versão v1.9.2, publicada em 15 de dezembro de 2026), que usa GPL-3.0. Verifique essa licença e a de cada voz do Piper antes de incluir o Piper em um produto de código fechado.',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: 'O que é um pipeline multimodal de IA?',
        content: 'Um sistema de IA multimodal aceita vários tipos de entrada (voz, imagens, texto) e produz vários tipos de saída (texto, fala). Provedores na nuvem como a OpenAI oferecem modelos multimodais hospedados; a página de preços da OpenAI (lida em 23 de dezembro de 2026) lista modelos de texto como o GPT-5.5 ao lado de modelos realtime separados que processam áudio e imagens.',
        items: [
          '**Abordagem na nuvem (modelo multimodal hospedado):** um modelo operado pelo provedor recebe vários tipos de entrada em uma só requisição; o raciocínio entre modalidades acontece dentro do modelo e seus dados vão para o provedor.',
          '**Abordagem local (este guia):** modelos especializados separados para cada modalidade, ligados por um orquestrador. Mais modular e possivelmente mais barata de operar, mas gera "costuras": a saída do modelo de visão é convertida em texto antes de chegar ao LLM.',
          '**Por que montar em local:** privacidade (imagens médicas, documentos internos e capturas de tela confidenciais ficam na sua máquina, a menos que algum componente as envie para fora), sem tarifas de API por consulta, uso offline depois do download dos modelos, personalização (qualquer componente pode ser trocado).',
          '**Vantagem modular:** você pode atualizar cada componente separadamente. Quando surgir um modelo local de STT melhor, troque só a camada de STT; quando surgir um VLM melhor, troque só o modelo de visão. O restante do pipeline não muda.',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: 'Custo: pipeline local vs preços de API na nuvem',
        content: 'Um pipeline local não tem tarifa por token; seus custos são o hardware que você compra e a eletricidade que ele consome. Se compensa depende do seu volume de consultas, do modelo na nuvem que você usaria no lugar e do preço do hardware.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Um pipeline local não tem tarifa por token, enquanto a OpenAI lista o GPT-5.5 a US$ 5,00 por milhão de tokens de entrada e US$ 30,00 por milhão de tokens de saída (lido em 23 de dezembro de 2026), cerca de US$ 42 por mês para 3.000 consultas de 1.000 tokens de entrada e 300 de saída.' },
        ],
        columns: ['Item', 'Preço de lista da OpenAI', 'Local'],
        rows: [
          { 'Item': 'Tokens de texto do GPT-5.5', 'Preço de lista da OpenAI': 'US$ 5,00 entrada / US$ 30,00 saída por milhão', 'Local': 'Sem tarifa por token' },
          { 'Item': 'Áudio do gpt-realtime-2.1', 'Preço de lista da OpenAI': 'US$ 32,00 entrada / US$ 64,00 saída por milhão', 'Local': 'whisper.cpp + Piper: sem tarifa por token' },
          { 'Item': 'Entrada de imagem do gpt-realtime-2.1', 'Preço de lista da OpenAI': 'US$ 5,00 por milhão de tokens', 'Local': 'VLM na sua GPU: sem tarifa por token' },
          { 'Item': 'Exemplo: 3.000 consultas de texto', 'Preço de lista da OpenAI': 'Cerca de US$ 42 por mês (GPT-5.5)', 'Local': 'Hardware + eletricidade' },
        ],
        note: 'Os preços são os de lista da OpenAI por milhão de tokens (nível padrão, contexto curto) da sua página de preços, lida em 23 de dezembro de 2026. O exemplo supõe 100 consultas por dia durante 30 dias, com 1.000 tokens de entrada e 300 de saída cada: 3 milhões de tokens de entrada a US$ 5,00 mais 0,9 milhão de tokens de saída a US$ 30,00 dão US$ 42. As quantidades de tokens são uma suposição da PromptQuorum, não uma medição; tokens de áudio e imagem, outros provedores e modelos mais novos da OpenAI têm outros preços. A PromptQuorum não pesquisou preços de hardware para este guia.',
      },
      architecture: {
        id: 'architecture',
        title: 'Visão geral da arquitetura',
        content:
          'O pipeline multimodal local usa um padrão de router-orquestrador: as entradas são tipificadas no limite, roteadas para o modelo apropriado, e as saídas são combinadas pelo orquestrador antes de gerar a resposta final.',
        items: [
          '**Tipos de entrada:** Áudio de microfone (voz), imagem de câmera ou arquivo (visão), texto de teclado (texto).',
          '**Lógica do router:** Detecta o tipo de entrada no limite. Áudio → modelo STT. Imagem → VLM. Texto → LLM diretamente. Se chegarem áudio e imagem juntos, processar em paralelo e combinar.',
          '**Registro de modelos:** Cada tipo de entrada é mapeado para uma função handler que chama o modelo apropriado e retorna uma descrição/transcrição de texto.',
          '**Orquestrador:** Coleta todas as saídas dos modelos, combina-as em um único prompt para o LLM de texto, obtém a resposta do LLM e a direciona para o TTS para a saída de voz ou para a tela como texto.',
          '**Tipos de saída:** Resposta de voz (Piper TTS), texto na tela ou dados estruturados (JSON) para integração com outros sistemas.',
          '**Processamento em paralelo:** o STT e o VLM podem processar ao mesmo tempo; uma consulta de voz sobre uma imagem pode ter os dois em paralelo, de modo que a espera é aproximadamente a da etapa mais lenta, e não a soma das duas.',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: 'O stack de componentes',
        content: 'Pilha completa com os tamanhos de modelo listados e o papel de cada componente.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Pelos tamanhos lidos em 23 de dezembro de 2026, a pilha com modelos separados soma cerca de 16 GB ou mais: Whisper large (3,9 GB) + Gemma 4 E4B (6,6–9,5 GB) + Qwen3 8B (5,2 GB); o Piper TTS roda na CPU.' },
          { type: 'plain-terms', text: 'Você pode reduzir a soma para cerca de 10 GB usando o Qwen3-VL 8B (6,2 GB) como modelo de visão e de texto ao mesmo tempo: ele cuida de fotos e conversa em um só modelo, enquanto o Whisper segue com a voz e o Piper com a saída de fala.' },
        ],
        columns: ['Camada', 'Ferramenta', 'Modelo', 'Tamanho listado', 'Função'],
        rows: [
          { 'Camada': 'STT', 'Ferramenta': 'whisper.cpp', 'Modelo': 'Whisper large-v3', 'Tamanho listado': '3,9 GB', 'Função': 'Voz → transcrição em texto' },
          { 'Camada': 'Visão', 'Ferramenta': 'Ollama', 'Modelo': 'Gemma 4 E4B', 'Tamanho listado': '6,6–9,5 GB', 'Função': 'Imagem → descrição em texto' },
          { 'Camada': 'Raciocínio', 'Ferramenta': 'Ollama', 'Modelo': 'Qwen3 8B Q4', 'Tamanho listado': '5,2 GB', 'Função': 'Texto → resposta em texto' },
          { 'Camada': 'TTS', 'Ferramenta': 'Piper', 'Modelo': 'en_US-lessac-medium', 'Tamanho listado': 'Só CPU', 'Função': 'Texto → saída de voz' },
          { 'Camada': 'Total (modelos separados)', 'Ferramenta': '', 'Modelo': '', 'Tamanho listado': '~16 GB ou mais', 'Função': 'Pipeline completo' },
        ],
        note: 'Os tamanhos vêm da tabela de memória do README do whisper.cpp e dos tamanhos de download da biblioteca do Ollama, lidos em 23 de dezembro de 2026. São tamanhos listados pelos fabricantes e somados, não VRAM medida; a PromptQuorum não mediu a VRAM. A faixa do Gemma 4 E4B (6,6–9,5 GB) é a que o Ollama lista para a tag gemma4:e4b; o total usa o build de 6,6 GB como limite inferior.',
        callouts: [
          { type: 'tip', text: 'Use o Qwen3-VL 8B no lugar de Gemma 4 E4B + Qwen3 8B separados para reduzir a soma dos tamanhos para cerca de 10 GB. O Qwen3-VL cuida da descrição de imagens e do raciocínio com texto em um só modelo, sem precisar de um VLM à parte.' },
          { type: 'tip', text: 'VLM alternativo: [Qwen3-VL 8B](/pt/power-local-llm/local-vision-models-llava-ollama-2026) (6,2 GB de download no Ollama). O model card da Qwen indica OCR para 32 idiomas; compare-o com o Gemma 4 E4B nos seus próprios documentos. Vale testar se você processa documentos em chinês, japonês ou coreano.' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: 'Níveis de hardware para multimodal',
        content: 'Cinco configurações de hardware, ordenadas por capacidade e memória. A coluna "Pode executar" aplica os tamanhos de modelos lidos em 23 de dezembro de 2026 (veja Fatos rápidos); a PromptQuorum não testou estas configurações.',
        columns: ['Nível', 'GPU', 'RAM', 'Pode executar'],
        rows: [
          { 'Nível': 'Básico', 'GPU': 'RTX 3060 12 GB', 'RAM': '16 GB', 'Pode executar': 'Whisper small + Qwen3-VL 8B (cerca de 7 GB)' },
          { 'Nível': 'Médio', 'GPU': 'RTX 4070 12 GB', 'RAM': '32 GB', 'Pode executar': 'Whisper large + Qwen3-VL 8B (cerca de 10 GB)' },
          { 'Nível': 'Alto', 'GPU': 'RTX 4090 24 GB', 'RAM': '64 GB', 'Pode executar': 'Pilha separada (cerca de 16 GB ou mais)' },
          { 'Nível': 'Apple médio', 'GPU': 'M5 Pro', 'RAM': '48 GB unificada', 'Pode executar': 'Whisper large + Qwen3-VL 8B + Qwen3 8B (cerca de 15 GB)' },
          { 'Nível': 'Apple alto', 'GPU': 'M5 Max', 'RAM': '128 GB unificada', 'Pode executar': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: 'Os tamanhos vêm da tabela de memória do README do whisper.cpp e dos tamanhos de download da biblioteca do Ollama (lidos em 23 de dezembro de 2026); não são VRAM medida, e a memória de contexto, o sistema operacional e outros apps vêm além disso. No nível «Médio», modelos separados (Gemma 4 E4B + Qwen3 8B, cerca de 16 GB ou mais) só cabem trocando modelos; no «Alto», uma alternativa é Gemma 4 12B (7,7–8,0 GB de download) + Qwen3 8B + Whisper large; no «Apple médio», o macOS e outros apps também usam memória; no «Apple alto», o Gemma 4 31B tem 19–20 GB de download, com folga pelos tamanhos listados. A Apple lista o M5 Pro com 24, 48 ou 64 GB e o M5 Max com até 128 GB de memória unificada (especificações do MacBook Pro em apple.com, lidas em 23 de dezembro de 2026).',
        callouts: [
          { type: 'tip', text: 'Um M5 Max com 128 GB de memória unificada tem espaço para Whisper large (3,9 GB), Gemma 4 31B (19–20 GB de download) e Piper ao mesmo tempo, pelos tamanhos listados; a PromptQuorum não testou.' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: 'Caso de uso 1: Analisador de documentos controlado por voz',
        content:
          '**Fale uma pergunta sobre uma imagem de documento; o pipeline transcreve a sua voz, processa o documento visualmente e lê a resposta em voz alta.** Este é o caso de uso principal para combinar STT + VLM + LLM + TTS.',
        items: [
          '**Exemplo:** fotografe uma fatura e diga: "Qual é o valor total a pagar e o prazo de pagamento?"',
          '**Pipeline:** o Whisper transcreve a pergunta → a imagem vai para o Gemma 4 E4B ou o Qwen3-VL → o VLM extrai o texto e a estrutura da fatura → o LLM combina a pergunta + a saída do VLM → o Piper lê a resposta em voz alta.',
          '**Prompt:** "Aqui está uma imagem: [descrição do VLM]. O usuário pergunta: [transcrição]. Responda à pergunta com base no conteúdo da imagem."',
          '**VLMs candidatos:** Qwen3-VL 8B ou Gemma 4 E4B para OCR de faturas e documentos; compare-os com as suas próprias faturas.',
          '**Valor para a privacidade:** prontuários médicos, documentos jurídicos e extratos financeiros são processados na sua própria máquina; se algum dado sai dela depende dos componentes e das configurações que você usa, então verifique a atividade de rede.',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: 'Caso de uso 2: Assistente de Q&A visual',
        content:
          '**Aponte uma câmera para um objeto ou cena, faça uma pergunta de forma verbal e receba uma resposta falada.** Este caso de uso funciona como o Google Lens com interação de voz, mas roda no seu próprio hardware.',
        items: [
          '**Aplicações:** inventário de depósito (fotografe uma prateleira e pergunte "Quantas unidades do SKU-4429 há aqui?"), inspeção de campo (fotografe danos em maquinário e pergunte o que aparece; uma resposta de IA não é uma avaliação de segurança, então uma pessoa qualificada decide se é seguro operar), acessibilidade (descrever objetos para pessoas com deficiência visual).',
          '**Implementação:** capture um quadro da câmera (OpenCV `cv2.VideoCapture(0).read()`), salve como JPEG e passe ao VLM junto com a transcrição do Whisper.',
          '**Modelos candidatos:** Gemma 4 E4B ou Qwen3-VL 8B para compreensão geral de objetos e cenas.',
          '**Latência:** cerca de 3–6 segundos entre captura de imagem + VLM + LLM + TTS em uma RTX 4070 (estimativa aproximada, não medida pela PromptQuorum). Dá para reduzir com um VLM menor (Moondream 2 para identificar objetos simples).',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: 'Caso de uso 3: Transcrição de reunião + análise de slides',
        content:
          '**Rode o Whisper continuamente durante uma reunião para construir uma transcrição, enquanto captura periodicamente capturas de tela de slides para análise com VLM. Ao final, combine transcrição + conteúdo dos slides para um resumo local e itens de ação — desde que nenhum componente use um serviço na nuvem.**',
        items: [
          '**STT:** rode o faster-whisper em trechos de áudio que você mesmo coleta durante a reunião; a função transcribe devolve os segmentos como um gerador. Acumule os segmentos em um buffer de transcrição.',
          '**Visão:** sempre que aparecer um slide novo (detectado pela diferença na captura de tela), faça uma captura e passe ao Gemma 4 E4B para descrição.',
          '**Combinação:** no fim da reunião (ou sob demanda), passe a transcrição + as descrições dos slides ao Qwen3 8B: "Resuma esta reunião e liste as tarefas. Transcrição: [...]. Conteúdo dos slides: [...]."',
          '**Saída:** resumo lido em voz alta (Piper TTS) + arquivo de texto salvo localmente.',
          '**Valor para a LGPD/GDPR:** se rodar como descrito, sem componente na nuvem, o processamento da reunião fica na sua máquina e nenhum áudio, transcrição ou slide é enviado a um serviço na nuvem. Se isso atende aos requisitos da LGPD ou do GDPR em ambientes jurídicos, médicos ou corporativos ainda depende da sua base legal, da política de retenção e de outras medidas; consulte sua equipe de conformidade. Gravar pessoas em uma reunião também exige o consentimento delas ou outra base legal conforme a lei local.',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: 'Caso de uso 4: Ferramenta de acessibilidade local',
        content:
          '**Um pipeline multimodal local pode servir como leitor de tela e assistente de UI controlado por voz para usuários com deficiências visuais ou motoras — funcionando offline, de modo que o conteúdo da tela não vai para um serviço de acessibilidade na nuvem enquanto nenhum componente se conectar ao exterior.**',
        items: [
          '**Leitor de tela:** captura de tela a cada 2 segundos → o Gemma 4 E4B descreve o que está na tela → o Piper lê em voz alta. Adicione comandos de voz (Whisper) para controlar o que descrever em seguida.',
          '**Navegação por voz:** o Whisper transcreve os comandos de voz → o LLM interpreta a intenção → execute ações de teclado e mouse com pyautogui. Não precisa de internet.',
          '**Vantagem para a privacidade:** pessoas com deficiência costumam usar ferramentas de acessibilidade em contextos sensíveis (portais médicos, contas financeiras). Uma ferramenta local mantém o conteúdo da tela na sua máquina enquanto nenhum de seus componentes fizer chamadas de rede (verifique isso na sua configuração).',
          '**Uso com pouca conectividade:** depois de baixar os modelos, o pipeline pode rodar sem conexão com a internet, o que pode importar em hospitais, prédios públicos e áreas com internet restrita.',
          '**Escolha de modelo para acessibilidade:** Moondream 2 (1,7 GB de download no Ollama, janela de contexto de 2K tokens) para descrições de tela mais leves; Gemma 4 E4B (6,6 GB de download) para descrições mais ricas. A PromptQuorum não mediu a velocidade.',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: 'Caso de uso 5: Análise local de câmera de segurança',
        content:
          '**Capture frames de uma câmera IP, rode a detecção de movimento localmente e acione a análise VLM apenas quando o movimento for detectado — sem serviços de câmera na nuvem nem armazenamento de vídeo de terceiros.**',
        items: [
          '**Captura de quadros:** use o OpenCV para capturar um quadro a cada 5–10 segundos de uma câmera IP por RTSP (`cv2.VideoCapture("rtsp://camera-ip:554/stream")`). Para câmeras USB, use o índice de dispositivo 0.',
          '**Detecção de movimento:** calcule a diferença entre quadros consecutivos com `cv2.absdiff()`. Ignore os quadros abaixo do limiar de movimento; isso evita chamadas desnecessárias ao VLM em cenas estáticas e vazias.',
          '**Análise com VLM:** quando houver movimento, envie o quadro ao VLM: "Descreva o que está acontecendo. Há uma pessoa? O que ela está fazendo?"',
          '**Alerta:** se a resposta indicar uma pessoa ou uma anomalia, dispare uma notificação local na área de trabalho e um aviso do Piper TTS ("Pessoa detectada na porta da frente"). Não é preciso nenhum serviço de notificação na nuvem.',
          '**Vantagem para a privacidade:** segundo a página de planos da Ring (lida em 23 de dezembro de 2026), os vídeos de eventos de movimento de suas campainhas e câmeras ficam guardados na nuvem por até 180 dias, e é preciso uma assinatura da Ring para esse histórico ([ring.com](https://ring.com/protect-plans)). Esta configuração mantém as gravações no seu hardware, sem assinatura e, por padrão, sem armazenamento de vídeo por terceiros. Filmar espaços públicos, vizinhos ou funcionários pode ser ilegal (a exceção doméstica do GDPR normalmente não cobre isso), então verifique antes a lei local e as regras de sinalização.',
          '**Escolha do VLM:** Moondream 2 (1,7 GB de download no Ollama) para descrições leves de quadros, ou Gemma 4 E4B (6,6 GB de download) para descrições de cena mais ricas; a PromptQuorum não mediu a velocidade por quadro.',
          '**Nota de hardware:** a Apple lista para o Mac mini com M6 4 W em repouso e 70 W de consumo máximo (Suporte da Apple, lido em 23 de dezembro de 2026); a PromptQuorum não mediu o consumo desta pilha.',
        ],
        callouts: [
          { type: 'warning', text: 'Esta é uma informação geral, não aconselhamento jurídico. As regras sobre gravar pessoas, câmeras e dados de voz ou biométricos variam conforme o país (por exemplo, o GDPR na UE, a BIPA em Illinois, a APPI no Japão, a PIPL na China e a PIPA na Coreia); confira as regras locais de gravação e privacidade e consulte um advogado ou o seu encarregado de proteção de dados. Não use o modelo de visão para identificar pessoas nominadas pelo rosto ou pela voz sem uma base legal (o artigo 9 do GDPR abrange dados biométricos tratados para identificar uma pessoa de forma inequívoca).' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'Construindo o orquestrador Python',
        content: 'Um orquestrador assíncrono em Python envia as entradas ao modelo certo e combina as saídas. Com o asyncio, o STT e o processamento de imagens podem rodar em paralelo. Os comandos seguem a documentação do whisper.cpp e do Piper lida em 23 de dezembro de 2026; a PromptQuorum não executou este script como parte desta análise. O script apaga cada gravação temporária e cada arquivo de áudio do Piper depois do uso; acrescente suas próprias regras de retenção se registrar transcrições. O laço grava o microfone continuamente em janelas de 5 segundos: avise as pessoas presentes antes de executá-lo.',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: 'Otimização do desempenho',
        content: 'Otimizações principais para reduzir a latência da pilha multimodal completa. Os números de tempo deste guia são estimativas aproximadas, não medições da PromptQuorum:',
        snippetBlocks: [
          { type: 'one-sentence', text: 'As duas maiores otimizações: (1) rodar STT e VLM em paralelo com asyncio quando há áudio e imagem, e (2) enviar a saída do LLM ao TTS frase a frase para que o áudio comece antes de o LLM terminar.' },
          { type: 'plain-terms', text: 'Com números ilustrativos (não são medições): sem paralelismo, o pipeline é STT (0,5 s) → VLM (3 s) → LLM (1 s) → TTS (0,1 s) = 4,6 s. Com STT + VLM em paralelo é max(STT, VLM) (3 s) → LLM (1 s) → TTS (0,1 s) = 4,1 s. Com TTS em fluxo, o usuário ouve o áudio aos 3,5 s em vez de 4,6 s.' },
        ],
        items: [
          '**STT + VLM em paralelo:** use `asyncio.gather(transcribe_audio(), describe_image())` para rodar os dois ao mesmo tempo; a economia é, no máximo, a duração da etapa mais curta.',
          '**Mantenha os modelos carregados:** por padrão o Ollama mantém um modelo carregado por 5 minutos após a última requisição e permite mudar isso com o parâmetro keep_alive da requisição ou a variável OLLAMA_KEEP_ALIVE (FAQ do Ollama, lida em 23 de dezembro de 2026). O whisper.cpp em modo de fluxo permanece carregado. Evite recarregar modelos entre consultas.',
          '**Enviar LLM → TTS em fluxo:** detecte os limites de frase (`.`, `!`, `?`) na saída em fluxo do LLM. Passe cada frase completa ao Piper enquanto o LLM continua gerando.',
          '**Gerenciamento de VRAM:** se a VRAM estiver apertada, descarregue o VLM depois de processar a imagem com uma requisição com keep_alive em 0 (ou rode `ollama stop <modelo>`) antes de carregar o LLM de texto (FAQ do Ollama). Cada troca acrescenta uma espera de carregamento. Não use para isso o endpoint de exclusão do Ollama: ele remove o modelo do disco.',
          '**Use o Qwen3-VL como VLM + LLM combinado:** elimina o custo de trocar de modelo; um só modelo cuida da descrição de imagens e do raciocínio com texto. O model card da Qwen indica "Text Understanding on par with pure LLMs"; compare-o com o Qwen3 8B nos seus próprios prompts.',
          '**Mantenha o Piper carregado:** a linha de comando do Piper carrega o modelo de voz a cada chamada, o que a documentação do Piper considera lento para uso repetido, e ela recomenda o servidor HTTP (python3 -m piper_tts.http_server -m en_US-lessac-medium, porta 5000). Passe a ele cada frase completa enquanto o LLM gera.',
          '**Grave até o silêncio:** uma janela de gravação fixa pode cortar uma frase ou acrescentar tempo morto. Grave, em vez disso, até o sinal ficar quieto por um instante, por exemplo com o filtro silencedetect do ffmpeg ou uma biblioteca de detecção de atividade de voz, e não responda a uma transcrição vazia.',
          '**Defina o idioma:** o whisper-cli usa inglês por padrão (-l en); passe -l pt, -l ja, -l ko ou -l auto e use um arquivo de modelo multilíngue (ggml-small.bin, não ggml-small.en.bin). O whisper-cli também aceita --prompt com um prompt inicial, que você pode preencher com termos do seu domínio. Escolha uma voz do Piper no idioma da resposta.',
          '**Limpe a saída do modelo antes de falar:** marcas de Markdown soam estranhas quando lidas em voz alta; peça ao LLM frases simples e remova os símbolos restantes. O Ollama devolve o raciocínio de um modelo com pensamento em um campo separado, e o parâmetro think em false pede que não haja saída de pensamento, o que pode encurtar a espera até a primeira palavra falada (documentação do Ollama, lida em 23 de dezembro de 2026).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Limitações',
        content: '**Um pipeline multimodal local não é um único modelo de ponta na nuvem como o GPT-5.5.** Conhecer as diferenças ajuda a planejar alternativas.',
        items: [
          '**Costuras entre modalidades:** a saída de visão é convertida em texto antes de passar ao LLM de texto. O LLM não consegue raciocinar diretamente sobre características da imagem; ele raciocina sobre uma descrição em texto. Isso perde informação em tarefas que exigem raciocínio visual sutil.',
          '**Sem vídeo em tempo real:** os VLMs locais usados aqui processam quadros isolados, não vídeo contínuo. Para vídeo, extraia quadros a 0,5–2 FPS e processe-os em sequência, então a configuração não consegue responder "o que aconteceu nos últimos 5 segundos deste vídeo".',
          '**Diferença de qualidade do VLM:** em infográficos complexos, texto manuscrito, cenas ambíguas e tarefas que exigem amplo conhecimento do mundo, modelos de visão locais (Gemma 4 E4B, Qwen3-VL 8B) podem ser menos precisos que os grandes modelos na nuvem. A PromptQuorum não os avaliou com testes comparativos; teste com as suas próprias imagens.',
          '**Pressão sobre a VRAM:** rodar modelos separados ao mesmo tempo em uma GPU exige um gerenciamento cuidadoso de memória. A pilha com modelos separados (cerca de 16 GB pelos tamanhos listados) não cabe em uma GPU de 12 GB, e um modelo que não cabe pode falhar com um erro de memória insuficiente (OOM).',
          '**Latência em relação à nuvem:** um pipeline local encadeia várias chamadas de modelos no seu próprio hardware, enquanto uma API na nuvem as resolve nos servidores do provedor. A PromptQuorum não avaliou nenhuma das duas opções; meça ambas com as suas próprias entradas.',
          '**Consistência:** modelos locais podem alucinar tanto nas descrições de imagens quanto nas respostas do LLM; confira as saídas que importam.',
          '**Conteúdo de imagem e áudio não confiável:** a OWASP inclui a injeção de prompt multimodal (uma instrução escondida em uma imagem que acompanha um texto inofensivo) em LLM01:2025 Prompt Injection (lido em 23 de dezembro de 2026). O texto de uma foto ou captura de tela chega ao LLM como parte da descrição da imagem, então não deixe o pipeline executar comandos derivados dele (por exemplo, as ações do pyautogui no caso de uso 4) sem uma etapa de confirmação.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais alternativas ao GPT-4V rodam totalmente no próprio dispositivo?',
            a: 'Modelos abertos de visão e linguagem servidos pelo Ollama podem substituir o GPT-4V da OpenAI no seu próprio hardware: Qwen3-VL 8B (6,2 GB de download, contexto de 256K) e Gemma 4 E4B (6,6–9,5 GB, contexto de 128K) em GPUs de 8–12 GB, e Gemma 4 31B (19–20 GB) ou Qwen3-VL 32B (21 GB) em placas de 24 GB ou Apple Silicon com 32 GB ou mais de memória unificada (tamanhos da biblioteca do Ollama, lidos em 23 de dezembro de 2026). Eles processam imagem e texto em uma só requisição, sem API na nuvem. Em infográficos complexos, escrita à mão ou tarefas que exigem amplo conhecimento do mundo, a precisão pode ser menor que a dos grandes modelos na nuvem; teste com as suas próprias imagens. Para adicionar entrada e saída de voz, combine-os com o whisper.cpp e o Piper como descrito neste guia.',
          },
          {
            q: 'Posso usar um único modelo para visão e raciocínio com texto?',
            a: 'Sim. O Qwen3-VL 8B cuida da compreensão de imagens e do raciocínio com texto em um só modelo, então você pode dispensar a configuração separada de Gemma 4 E4B + Qwen3 8B. Pelos tamanhos listados, o total cai de cerca de 16 GB para cerca de 10 GB (com Whisper large) e some uma chamada à API do Ollama. O model card da Qwen indica "Text Understanding on par with pure LLMs"; a PromptQuorum não o comparou com um Qwen3 8B dedicado, então teste os dois com os seus próprios prompts.',
          },
          {
            q: 'Como lido com entrada de vídeo em um pipeline multimodal local?',
            a: 'Extraia quadros do vídeo com o OpenCV (`cv2.VideoCapture`) e processe cada quadro separadamente com o VLM. Para um vídeo de 1 minuto a 1 FPS, você obtém 60 quadros; se cada um levar 2–5 segundos (estimativa aproximada, não medida pela PromptQuorum), analisar o vídeo inteiro levaria 2–5 minutos. Para monitoramento em tempo real, processe só um quadro a cada 2–3 segundos e use detecção de movimento para pular os estáticos. Essa abordagem olha quadros isolados; por si só ela não acompanha objetos nem sequências temporais entre quadros.',
          },
          {
            q: 'Qual é a VRAM mínima de GPU para a pilha multimodal completa?',
            a: 'Somando os tamanhos lidos em 23 de dezembro de 2026, uma configuração com VRAM compartilhada (todos os modelos carregados ao mesmo tempo) com Whisper large (3,9 GB), Gemma 4 E4B (6,6–9,5 GB) e Qwen3 8B (5,2 GB) chega a cerca de 16 GB ou mais sem a memória de contexto (cerca de 19 GB com a variante de 9,5 GB). Se o Qwen3-VL 8B (6,2 GB) substituir o VLM e o LLM de texto, Whisper large mais Qwen3-VL 8B são cerca de 10 GB, e cerca de 7 GB com o Whisper small. Em uma GPU de 12 GB (RTX 4070) cabe a abordagem combinada; a pilha com modelos separados pede uma GPU de 24 GB ou a troca de modelos. Em uma GPU de 8 GB, use um modelo menor ou uma quantização mais agressiva e troque os modelos entre consultas de imagem e de texto. A PromptQuorum não mediu a VRAM.',
          },
          {
            q: 'O pipeline multimodal consegue processar PDFs?',
            a: 'Não diretamente: VLMs locais aceitam imagens, não PDFs. Converta primeiro as páginas do PDF em imagens com pdf2image (`pip install pdf2image`) ou pypdfium2 (`pip install pypdfium2`) e passe cada página ao VLM separadamente. Para um PDF de 10 páginas, você gera 10 descrições de imagem, que passa juntas ao LLM de texto para uma análise ou resumo combinado. É mais lento que o suporte nativo a PDF e pode funcionar com documentos estruturados; compare os resultados com as páginas originais.',
          },
          {
            q: 'O pipeline multimodal local está em conformidade com a LGPD/GDPR para uso médico ou jurídico?',
            a: 'Um pipeline multimodal local sem tráfego de rede durante a operação reduz o risco de transferência de dados, mas a conformidade com a LGPD ou o GDPR depende da base legal, do relatório de impacto, da política de retenção e dos procedimentos em caso de violação, e não apenas de onde os dados ficam. Confira com o Wireshark que o processo do pipeline não envia pacotes para fora. Se o seu orquestrador guarda o histórico de conversas ou arquivos de imagem, esses armazenamentos estão sujeitos a requisitos rigorosos de retenção e controle de acesso; use memória volátil ou armazenamento local criptografado com prazos documentados. Para uso médico ou jurídico, consulte suas equipes jurídica e de conformidade. Esta é uma informação geral, não aconselhamento jurídico; confira as regras de gravação e privacidade do seu país.',
          },
          {
            q: 'Posso adicionar busca na web ao pipeline multimodal?',
            a: 'Sim, mas uma busca na web envia o texto da consulta ao serviço de busca, então o pipeline deixa de ficar totalmente offline. Adicione uma etapa de busca entre o orquestrador e o LLM de texto, com uma API de busca à sua escolha ou um sistema RAG local (AnythingLLM, PrivateGPT), para recuperar contexto antes da etapa de raciocínio. O LLM então raciocina sobre a transcrição + a descrição da imagem + os resultados da busca. Isso soma à espera o tempo da busca, mas permite responder a perguntas sobre atualidades junto com a análise de imagens.',
          },
          {
            q: 'Quanta eletricidade a pilha multimodal completa consome funcionando 24/7?',
            a: 'A PromptQuorum não mediu este pipeline, então estes são limites a partir de números publicados, lidos em 23 de dezembro de 2026. O Suporte da Apple lista para o Mac mini com M6 4 W em repouso e 70 W no máximo, e para o Mac mini com M5 Pro (configuração de 64 GB) 6 W em repouso e 145 W no máximo. A NVIDIA lista uma potência gráfica total de 200 W para a GeForce RTX 4070 e de 450 W para a RTX 4090 (só a placa de vídeo). A Administração de Informação de Energia dos EUA informa um preço residencial médio de 18,64 centavos por kWh em outubro de 2026 (preliminar). Em 730 horas (um mês), 4 W em repouso constante custam cerca de US$ 0,54 e 6 W cerca de US$ 0,82; o consumo máximo constante custaria cerca de US$ 9,53 (70 W), US$ 19,73 (145 W), US$ 27,21 (200 W) ou US$ 61,23 (450 W). O consumo real fica entre esses limites e depende da frequência com que o pipeline roda; os preços da eletricidade no Brasil diferem da média dos EUA.',
          },
          {
            q: 'Posso usar o pipeline com fala em português, japonês ou coreano?',
            a: 'Sim, com as configurações certas. O whisper-cli usa inglês por padrão; passe -l pt, -l ja ou -l ko (ou -l auto) e use um arquivo de modelo multilíngue como o ggml-small.bin em vez de um arquivo .en (código-fonte da linha de comando do whisper.cpp, lido em 23 de dezembro de 2026). A lista de vozes do Piper inclui vozes pt_BR, ja_JP e ko_KR, por exemplo pt_BR-faber-medium, ja_JP-hi_fi_captain-medium e ko_KR-kss-medium (VOICES.md do Piper e repositório rhasspy/piper-voices no Hugging Face, lidos em 23 de dezembro de 2026). O model card do Qwen3-VL 8B indica OCR para 32 idiomas. A PromptQuorum não testou a precisão do reconhecimento nesses idiomas; teste com as suas próprias gravações.',
          },
          {
            q: 'O Gemma 4 aceita áudio diretamente, então posso dispensar o Whisper?',
            a: 'O model card do Gemma 4 E4B no Hugging Face lista entrada de texto, imagem e áudio com saída de texto, enquanto a biblioteca do Ollama lista só entrada de texto e imagem para as tags do gemma4 (ambos lidos em 23 de dezembro de 2026). O e-book Edge AI Engineering (mjrovai.github.io, lido em 23 de dezembro de 2026) afirma que o Ollama ainda não suporta entrada de áudio no Raspberry Pi, enquanto o llama.cpp suporta. A PromptQuorum não testou a entrada de áudio; se o Ollama é o seu ambiente de execução, mantenha o whisper.cpp para o reconhecimento de fala.',
          },
          {
            q: 'Existe uma alternativa tudo em um para não ligar as peças por conta própria?',
            a: 'O LocalAI é um exemplo: o README do seu repositório (licença MIT, lido em 23 de dezembro de 2026) descreve uma API para texto, visão, fala para texto e texto para fala, com mais de 80 backends. É um servidor à parte que você precisa instalar e proteger, e a PromptQuorum não o testou. O orquestrador deste guia, em vez disso, chama diretamente o whisper.cpp, o Ollama e o Piper, o que mantém cada componente substituível.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[whisper.cpp no GitHub](https://github.com/ggml-org/whisper.cpp) — fonte do componente de STT, licença MIT e tabela de memória (lido em 23 de dezembro de 2026).',
          '[faster-whisper no GitHub](https://github.com/SYSTRAN/faster-whisper) — alternativa de STT em Python com um filtro VAD Silero que ignora trechos sem fala (lido em 23 de dezembro de 2026).',
          '[Gemma 4 na biblioteca do Ollama](https://ollama.com/library/gemma4) — tamanhos de download e janelas de contexto (lidos em 23 de dezembro de 2026).',
          '[Model card do Gemma 4 E4B no Hugging Face](https://huggingface.co/google/gemma-4-E4B-it) — licença, parâmetros e tipos de entrada.',
          '[Qwen3-VL na biblioteca do Ollama](https://ollama.com/library/qwen3-vl) e [model card do Qwen3-VL 8B](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — tamanhos, licença e idiomas de OCR.',
          '[Qwen3 na biblioteca do Ollama](https://ollama.com/library/qwen3) e [model card do Qwen3 8B](https://huggingface.co/Qwen/Qwen3-8B) — tamanho, licença e modo de pensamento.',
          '[Documentação do Ollama](https://docs.ollama.com/faq) — keep_alive e descarregamento de modelos; [modo de pensamento](https://docs.ollama.com/capabilities/thinking).',
          '[Piper TTS (piper1-gpl) no GitHub](https://github.com/OHF-Voice/piper1-gpl) — componente de TTS, [linha de comando](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md), [servidor HTTP](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md) e [lista de vozes](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md); o original arquivado [rhasspy/piper](https://github.com/rhasspy/piper) tem licença MIT (lido em 23 de dezembro de 2026).',
          '[Coqui TTS no GitHub](https://github.com/coqui-ai/TTS) — TTS alternativo com clonagem de voz.',
          '[Preços da API da OpenAI](https://developers.openai.com/api/docs/pricing) — preços de lista do GPT-5.5 e dos modelos realtime (lidos em 23 de dezembro de 2026).',
          '[Suporte da Apple: consumo do Mac mini](https://support.apple.com/pt-br/103253) e [especificações do MacBook Pro](https://www.apple.com/br/macbook-pro/specs/) — potência em repouso e máxima, opções de memória.',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/pt-br/geforce/graphics-cards/40-series/rtx-4070-family/) e [RTX 4090](https://www.nvidia.com/pt-br/geforce/graphics-cards/40-series/rtx-4090/) — potência gráfica total.',
          '[Administração de Informação de Energia dos EUA: Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — preço residencial médio da eletricidade.',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — risco de injeção de prompt multimodal.',
          '[Planos de proteção da Ring](https://ring.com/protect-plans) — onde a Ring guarda os vídeos de eventos de movimento.',
          '[Edge AI Engineering: Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — pipeline de voz e imagem em um Raspberry Pi; suporte a entrada de áudio no Ollama em comparação com o llama.cpp.',
          '[LocalAI no GitHub](https://github.com/mudler/LocalAI) — servidor de API local tudo em um (licença MIT).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Reconhecimento de voz local 2026: Whisper.cpp vs faster-whisper](/pt/power-local-llm/local-whisper-stt-comparison) — Análise detalhada do componente STT.',
          '[Modelos de visão locais 2026: LLaVA, Llama 3.2 Vision e Ollama](/pt/power-local-llm/local-vision-models-llava-ollama-2026) — Análise detalhada do componente de visão.',
          '[TTS local e clonagem de voz 2026](/pt/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — Análise detalhada do componente TTS.',
          '[Como construir um assistente de voz totalmente offline em 2026](/pt/power-local-llm/build-local-voice-assistant-2026) — A versão só de voz (mais simples, voz + LLM + TTS sem visão).',
          '[Guia de hardware para LLM local](/pt/local-llms/local-llm-hardware-guide) — Seleção de hardware para pipelines multi-modelo.',
          '[Quantização de LLM explicada](/pt/local-llms/llm-quantization-explained) — Como encaixar múltiplos modelos em VRAM limitada via quantização.',
          '[Análise do pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) — um fluxo pronto que encadeia reconhecimento de fala, tradução de legendas, texto para voz e junção de vídeo, com mecanismos locais ou na nuvem; a PromptQuorum não o testou.',
        ],
      },
    },
},

  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-ar.webp',
    title: 'خط أنابيب الذكاء الاصطناعي متعدد الوسائط المحلي ⁨2026⁩: دمج الصوت والرؤية والنص دون اتصال',
    seoTitle: 'خط أنابيب ⁨LLM⁩ متعدد الوسائط محلياً: صوت ورؤية ونص',
    intro:
      'يجمع خط أنابيب الذكاء الاصطناعي متعدد الوسائط المحلي بين نماذج متخصصة منفصلة لكل وسيط: whisper.cpp لإدخال الصوت، وGemma 4 E4B أو Qwen3-VL لفهم الصور، ونموذج لغوي كبير عبر Ollama للاستدلال النصي، وPiper TTS لإخراج الصوت. ويربط منسِّق بينها في نظام واحد يمكنه العمل دون اتصال بعد تنزيل النماذج. هو بديل على الجهاز نفسه لنماذج سحابية متعددة الوسائط مثل GPT-4V وGPT-5.5 من OpenAI: لا يفهم نموذج واحد كل شيء، لكن المنسِّق يوجّه كل نوع من المدخلات إلى النموذج المناسب ويدمج المخرجات. يوضح هذا الدليل كيف تبني خط أنابيب متعدد الوسائط محليًا من هذه المكونات مفتوحة المصدر، ويغطي البنية ومجموعة المكونات ومستويات الأجهزة وخمس حالات استخدام ومنسِّقًا غير متزامن بلغة Python يعالج الصوت والصورة بالتوازي.',
    metaDescription:
      'ابنِ في 2026 بديلًا محليًا لـ GPT-4V: whisper.cpp وGemma 4 وQwen3-VL وOllama وPiper TTS، مع أحجام النماذج ومستويات الأجهزة وشيفرة Python.',
    twitterDescription:
      'الذكاء الاصطناعي متعدد الوسائط محليًا في 2026: بديل شبيه بـ GPT-4V على جهازك. Whisper STT + رؤية Gemma 4 / Qwen3-VL + نموذج Ollama + Piper TTS، مع أحجام النماذج ومستويات الأجهزة وشيفرة Python.',
    audience:
      'المطورون الذين يبنون أنظمة ذكاء اصطناعي متعددة الوسائط محليًا بالكامل — دمج معالجة الصوت والرؤية والنص في خط أنابيب واحد دون اتصال لتحليل المستندات وأدوات إمكانية الوصول ومساعدي الاجتماعات أو الإجابة على الأسئلة البصرية.',
    readTime: '16 دقيقة قراءة',
    educationalLevel: 'Advanced',
    primaryTerm: 'خط أنابيب الذكاء الاصطناعي متعدد الوسائط المحلي',
    targetKeywords: [
      'خط أنابيب الذكاء الاصطناعي متعدد الوسائط المحلي 2026',
      'whisper gemma qwen3-vl ollama piper عربي',
      'ذكاء اصطناعي متعدد الوسائط دون اتصال',
      'صوت رؤية نص ذكاء اصطناعي محلي',
      'بديل محلي لـ GPT-5.5',
      'بناء ذكاء اصطناعي متعدد الوسائط دون إنترنت',
      'خط أنابيب الصوت والرؤية محليًا',
      'دمج gemma whisper محلي',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Gemma 4 E4B',
      'Gemma 4 31B',
      'Gemma 4 12B',
      'Qwen3-VL 8B',
      'Qwen3 8B',
      'Moondream 2',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060 12 GB',
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Pro 48 GB',
      'Apple M5 Max 128 GB',
    ],
    leadAnswerBlock:
      '**تبلغ أحجام النماذج المذكورة مجتمعةً نحو 10 غيغابايت مع Qwen3-VL 8B كنموذج وحيد للصورة والنص، أو نحو 16 غيغابايت أو أكثر مع نماذج منفصلة (أحجام ذكرتها الجهات المطوِّرة، قُرئت في 23 ديسمبر 2026، قبل ذاكرة السياق).** لم تقس PromptQuorum ذاكرة وحدة معالجة الرسومات.',
    quickAnswerTop: {
      ar: {
        question: 'كيف تبني خط أنابيب ذكاء اصطناعي متعدد الوسائط محليًا بالصوت والرؤية والنص في 2026؟',
        answer:
          'ادمج أربعة نماذج متخصصة: whisper.cpp (الصوت ← النص)، ونموذج رؤية-لغة مثل Gemma 4 E4B أو Qwen3-VL (الصورة ← وصف نصي)، ونموذجًا لغويًا عبر Ollama مثل Qwen3 8B (النص ← استدلال نصي)، وPiper TTS (النص ← كلام). يكشف منسِّق Python غير متزامن نوع المدخل ويوجهه إلى النموذج المناسب ويدمج المخرجات في استجابة متماسكة. بجمع الأحجام التي تذكرها whisper.cpp وOllama (قُرئ في 23 ديسمبر 2026) تبلغ النماذج المنفصلة نحو 16 غيغابايت أو أكثر (تذكر Ollama أن حجم Gemma 4 E4B هو 6.6–9.5 غيغابايت)؛ ومع Qwen3-VL 8B كنموذج واحد للصور والنص تنخفض إلى نحو 10 غيغابايت. لم تقس PromptQuorum ذاكرة VRAM.',
        bullets: [
          'إدخال الصوت: whisper.cpp (Metal على Mac، CUDA على NVIDIA) ← نص مُفرَّغ.',
          'إدخال الصورة: Gemma 4 E4B أو Qwen3-VL 8B عبر Ollama ← وصف نصي.',
          'الاستدلال النصي: Ollama + Qwen3 8B ← نص الاستجابة.',
          'إخراج الصوت: Piper TTS (وحدة المعالجة المركزية) ← تشغيل صوتي.',
          'الأجهزة بحسب الأحجام المذكورة: تتسع وحدة معالجة رسومات بسعة 12 غيغابايت لإعداد نموذج الرؤية الواحد (نحو 10 غيغابايت)؛ وتحتاج النماذج المنفصلة (نحو 16 غيغابايت أو أكثر) إلى وحدة بسعة 24 غيغابايت أو جهاز Mac بمعالج Apple Silicon وذاكرة موحدة كافية.',
          'يمكن للرؤية والنموذج اللغوي مشاركة مثيل Ollama واحد (يتولى Qwen3-VL الاثنين).',
          'مجموع الأحجام المذكورة للنماذج المنفصلة: نحو 16 غيغابايت أو أكثر (Whisper large 3.9 غيغابايت + Gemma 4 E4B 6.6–9.5 غيغابايت + Qwen3 8B 5.2 غيغابايت) دون ذاكرة السياق؛ ويعمل Piper على وحدة المعالجة المركزية.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: '#key-takeaways' },
      { label: 'حقائق سريعة', anchor: '#quick-facts' },
      { label: 'ما هو خط الأنابيب متعدد الوسائط؟', anchor: '#what-is-multimodal' },
      { label: 'التكلفة: خط الأنابيب المحلي مقابل أسعار واجهات برمجة التطبيقات السحابية', anchor: '#cost-comparison' },
      { label: 'نظرة عامة على البنية المعمارية', anchor: '#architecture' },
      { label: 'مجموعة المكونات', anchor: '#component-stack' },
      { label: 'مستويات الأجهزة', anchor: '#hardware-tiers' },
      { label: 'حالة الاستخدام 1: محلل المستندات بالتحكم الصوتي', anchor: '#use-case-1' },
      { label: 'حالة الاستخدام 2: مساعد الأسئلة والأجوبة البصري', anchor: '#use-case-2' },
      { label: 'حالة الاستخدام 3: نسخ الاجتماعات + تحليل الشرائح', anchor: '#use-case-3' },
      { label: 'حالة الاستخدام 4: أداة إمكانية الوصول المحلية', anchor: '#use-case-4' },
      { label: 'حالة الاستخدام 5: تحليل كاميرا الأمان المحلية', anchor: '#use-case-5' },
      { label: 'بناء منسِّق Python', anchor: '#orchestrator' },
      { label: 'تحسين الأداء', anchor: '#performance' },
      { label: 'القيود', anchor: '#limitations' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'مزيد من القراءة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**خط الأنابيب المحلي متعدد الوسائط هو أربعة نماذج منفصلة تُنسَّق معًا، وليس نموذجًا واحدًا مثل GPT-5.5.** يتولى whisper.cpp الصوت، ونموذج الرؤية واللغة (Gemma 4 E4B أو Qwen3-VL) الصور، والنموذج اللغوي الاستدلال النصي، وPiper إخراج الصوت. يوجّه المنسِّق المدخلات إلى النموذج المناسب ويدمج المخرجات.',
          '**يمكن لـ Qwen3-VL 8B أن يكون نموذج الرؤية والنموذج النصي معًا.** فهو يقبل النص والصور في نموذج واحد، فينخفض مجموع أحجام النماذج من نحو 16 غيغابايت أو أكثر (نماذج منفصلة) إلى نحو 10 غيغابايت (Whisper large 3.9 غيغابايت + Qwen3-VL 8B 6.2 غيغابايت). تذكر بطاقة نموذج Qwen عبارة "Text Understanding on par with pure LLMs"؛ ولم تقارنه PromptQuorum بـ Qwen3 8B.',
          '**الأجهزة بحسب الأحجام المذكورة:** تتسع وحدة معالجة رسومات بسعة 12 غيغابايت (RTX 3060 أو RTX 4070) لإعداد النموذج الواحد؛ أما النماذج المنفصلة (نحو 16 غيغابايت أو أكثر) فتحتاج إلى وحدة بسعة 24 غيغابايت مثل RTX 4090 أو جهاز Mac بمعالج Apple Silicon وذاكرة موحدة كافية. وذاكرة السياق تضاف فوق ذلك.',
          '**خمس حالات استخدام عملية تبرر هذا التعقيد:** تحليل المستندات بالأوامر الصوتية، والأسئلة والأجوبة البصرية مع تفاعل صوتي، ونسخ الاجتماعات مع تحليل الشرائح، وأدوات قراءة الشاشة المحلية لإمكانية الوصول، وتحليل كاميرات المراقبة محليًا.',
          '**قد يقصّر التنسيق غير المتزامن زمن الانتظار.** يمكن تشغيل التعرف على الكلام وتحليل الصورة بالتوازي عند توفر الصوت والصورة؛ ينتظر النموذج النصي كليهما ثم يولّد استجابة مدمجة.',
          '**قد يقلل بث مخرجات النموذج اللغوي إلى TTS زمن الانتظار المحسوس.** يبدأ الصوت من أول جملة مكتملة بينما يواصل النموذج كتابة الباقي.',
          '**هذا ليس GPT-5.5.** تُنتج النماذج المنفصلة "وصلات": يمرّ وصف نموذج الرؤية نصًّا إلى النموذج اللغوي فيضيع بعض الاستدلال عبر الوسائط. وقد تقل الجودة في المهام المعقدة متعددة الوسائط عن النماذج السحابية الكبيرة، لكنها قد تكفي للمستندات المنظمة والصور الواضحة؛ جرّب على موادك الخاصة.',
          '**اضبط لغة الكلام.** يستخدم whisper-cli الإنجليزية ما لم تحدد غيرها (القيمة الافتراضية -l en)؛ مرّر -l ar أو -l ja أو -l ko (أو -l auto)، واستخدم ملف نموذج متعدد اللغات مثل ggml-small.bin بدل ملف .en، واختر صوت Piper باللغة نفسها.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: 'حقائق سريعة',
        items: [
          '**الأحجام مجموعة، نماذج منفصلة (تقريبي):** نحو 16 غيغابايت أو أكثر — Whisper large 3.9 غيغابايت (جدول الذاكرة في README الخاص بـ whisper.cpp) + Gemma 4 E4B 6.6–9.5 غيغابايت (النطاق الذي تذكره Ollama للوسم gemma4:e4b؛ ومع 9.5 غيغابايت يبلغ المجموع نحو 19 غيغابايت) + Qwen3 8B 5.2 غيغابايت (أحجام التنزيل في مكتبة Ollama، قُرئ في 23 ديسمبر 2026) دون ذاكرة السياق. يعمل Piper على وحدة المعالجة المركزية. لم تقس PromptQuorum ذاكرة VRAM.',
          '**المجموعة المبسطة (تقريبي):** نحو 10 غيغابايت — Whisper large 3.9 غيغابايت + Qwen3-VL 8B 6.2 غيغابايت (نحو 7 غيغابايت مع Whisper small بحجم 0.85 غيغابايت). يتولى نموذج رؤية واحد فهم الصور والاستدلال النصي.',
          '**زمن الاستجابة الصوتي (تقدير تقريبي، لم تقِسه PromptQuorum؛ Whisper small، RTX 4070):** نحو 200–500 مللي ثانية للتعرف على الكلام، و500–1500 مللي ثانية حتى أول رمز من النموذج اللغوي.',
          '**زمن معالجة الصور (تقدير تقريبي؛ Gemma 4 E4B، RTX 4070):** نحو 2–5 ثوانٍ للصورة بحسب الدقة والموجّه.',
          '**لا فيديو في الزمن الحقيقي:** تعالج نماذج الرؤية واللغة في هذا الدليل صورًا ثابتة لا تدفقات فيديو متواصلة. للفيديو، استخرج إطارات بمعدل 1 إطار/ثانية وعالج كل إطار (تصف بطاقة نموذج Gemma 4 إدخال الفيديو بأنه متتاليات إطارات).',
          '**مثيل Ollama نفسه للرؤية والنموذج اللغوي:** يستطيع Ollama تقديم Qwen3-VL نموذجَ رؤية ونموذجًا نصيًا معًا، فيوفّر الذاكرة.',
          '**الصوت الأصلي ممكن في بعض النماذج:** تذكر بطاقة Gemma 4 E4B (Hugging Face) إدخال النص والصورة والصوت، بينما تذكر مكتبة Ollama إدخال النص والصورة لوسوم gemma4 (قُرئ في 23 ديسمبر 2026). لم تختبر PromptQuorum إدخال الصوت، لذا يُبقي هذا الدليل whisper.cpp للكلام.',
          '**التراخيص (قُرئت في 23 ديسمبر 2026؛ وللمكونات الأخرى المذكورة في هذا الدليل تراخيصها الخاصة):** whisper.cpp بترخيص MIT (GitHub)، وGemma 4 E4B بترخيص Apache 2.0 (بطاقة النموذج على Hugging Face)، وQwen3 8B وQwen3-VL 8B بترخيص Apache 2.0 (بطاقتا النموذج على Hugging Face)، وPiper بترخيص GPL-3.0. مستودع rhasspy/piper الأصلي (بترخيص MIT) مؤرشف على GitHub؛ ويستمر التطوير في OHF-Voice/piper1-gpl (أحدث إصدار v1.9.2 نُشر في 15 ديسمبر 2026) وهو بترخيص GPL-3.0. راجع هذا الترخيص وترخيص كل صوت من أصوات Piper قبل تضمين Piper في منتج مغلق المصدر.',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: 'ما هو خط الأنابيب متعدد الوسائط للذكاء الاصطناعي؟',
        content: 'يقبل نظام الذكاء الاصطناعي متعدد الوسائط عدة أنواع من المدخلات (صوت وصور ونص) وينتج عدة أنواع من المخرجات (نص وكلام). يقدّم مزودو الخدمات السحابية مثل OpenAI نماذج متعددة الوسائط مستضافة؛ وتسرد صفحة أسعار OpenAI (قُرئت في 23 ديسمبر 2026) نماذج نصية مثل GPT-5.5 إلى جانب نماذج فورية منفصلة تعالج الصوت والصور.',
        items: [
          '**النهج السحابي (نموذج متعدد الوسائط مستضاف):** يستقبل نموذج يشغّله المزود عدة أنواع من المدخلات في طلب واحد؛ ويجري الاستدلال عبر الوسائط داخل النموذج وتذهب بياناتك إلى المزود.',
          '**النهج المحلي (هذا الدليل):** نماذج متخصصة منفصلة لكل وسيط يربطها منسِّق. أكثر تعديلية وقد يكون أقل تكلفة في التشغيل، لكنه يُنتج "وصلات": يتحول ناتج نموذج الرؤية إلى نص قبل أن يصل إلى النموذج اللغوي.',
          '**لماذا البناء محليًا:** الخصوصية (تبقى الصور الطبية والمستندات الداخلية ولقطات الشاشة السرية على جهازك ما لم يرسلها أحد المكونات إلى خارجه)، وعدم وجود رسوم واجهة برمجة لكل استعلام، والاستخدام دون اتصال بعد تنزيل النماذج، وقابلية التخصيص (يمكن استبدال أي مكوّن).',
          '**الميزة التعديلية:** يمكنك تحديث كل مكوّن على حدة. عند ظهور نموذج محلي أفضل للتعرف على الكلام استبدل طبقة STT فقط، وعند ظهور نموذج رؤية أفضل استبدل نموذج الرؤية فقط؛ ولا يتغير باقي خط الأنابيب.',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: 'التكلفة: خط الأنابيب المحلي مقابل أسعار واجهات برمجة التطبيقات السحابية',
        content: 'لا توجد في خط الأنابيب المحلي رسوم لكل رمز؛ تكلفته هي الجهاز الذي تشتريه والكهرباء التي يستهلكها. وتعتمد الجدوى على حجم استعلاماتك، والنموذج السحابي الذي كنت ستستخدمه بدلًا منه، وسعر الجهاز.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'لا توجد في خط الأنابيب المحلي رسوم لكل رمز، بينما تدرج OpenAI سعر GPT-5.5 بقيمة 5.00 دولار لكل مليون رمز إدخال و30.00 دولارًا لكل مليون رمز إخراج (قُرئ في 23 ديسمبر 2026)، أي نحو 42 دولارًا شهريًا لـ 3000 استعلام من 1000 رمز إدخال و300 رمز إخراج.' },
        ],
        columns: ['البند', 'سعر OpenAI المعلن', 'محلي'],
        rows: [
          { 'البند': 'رموز نص GPT-5.5', 'سعر OpenAI المعلن': '5.00 دولار إدخال / 30.00 دولارًا إخراج لكل مليون', 'محلي': 'لا رسوم لكل رمز' },
          { 'البند': 'صوت gpt-realtime-2.1', 'سعر OpenAI المعلن': '32.00 دولارًا إدخال / 64.00 دولارًا إخراج لكل مليون', 'محلي': 'whisper.cpp + Piper: لا رسوم لكل رمز' },
          { 'البند': 'إدخال صور gpt-realtime-2.1', 'سعر OpenAI المعلن': '5.00 دولار لكل مليون رمز', 'محلي': 'نموذج رؤية على وحدتك: لا رسوم لكل رمز' },
          { 'البند': 'مثال: 3000 استعلام نصي', 'سعر OpenAI المعلن': 'نحو 42 دولارًا شهريًا (GPT-5.5)', 'محلي': 'الجهاز + الكهرباء' },
        ],
        note: 'الأسعار هي الأسعار المعلنة من OpenAI لكل مليون رمز (الفئة القياسية، سياق قصير) في صفحة أسعارها، قُرئت في 23 ديسمبر 2026. يفترض المثال 100 استعلام يوميًا لمدة 30 يومًا، بواقع 1000 رمز إدخال و300 رمز إخراج لكل استعلام: 3 ملايين رمز إدخال بسعر 5.00 دولار مضافًا إليها 0.9 مليون رمز إخراج بسعر 30.00 دولارًا تساوي 42 دولارًا. أعداد الرموز افتراض من PromptQuorum وليست قياسًا؛ وتُسعَّر رموز الصوت والصور ومزودون آخرون ونماذج OpenAI الأحدث بشكل مختلف. لم تبحث PromptQuorum في أسعار الأجهزة لهذا الدليل.',
      },
      architecture: {
        id: 'architecture',
        title: 'نظرة عامة على البنية المعمارية',
        content:
          'يستخدم خط الأنابيب متعدد الوسائط المحلي نمط الموجِّه-المنسِّق: تُصنَّف المدخلات عند الحد، وتُوجَّه إلى النموذج المناسب، وتُجمع المخرجات بواسطة المنسِّق قبل توليد الاستجابة النهائية.',
        items: [
          '**أنواع المدخلات:** صوت الميكروفون (كلام)، صورة الكاميرا أو الملف (رؤية)، نص لوحة المفاتيح (نص).',
          '**منطق التوجيه:** اكتشف نوع المدخل عند الحد. الصوت ← نموذج STT. الصورة ← VLM. النص ← مباشرةً إلى LLM. إذا وصل الصوت والصورة معًا، عالج بشكل متوازٍ واجمع.',
          '**سجل النماذج:** يُعيَّن كل نوع مدخل إلى دالة معالج تستدعي النموذج المناسب وتُعيد وصفًا نصيًا/نصًا مفرَّغًا.',
          '**المنسِّق:** يجمع جميع مخرجات النماذج، يجمعها في مطالبة واحدة لـ LLM النصي، يحصل على استجابة LLM، ويوجهها إلى TTS للإخراج الصوتي أو إلى الشاشة كنص.',
          '**أنواع المخرجات:** استجابة صوتية (Piper TTS)، نص على الشاشة، أو بيانات منظمة (JSON) للتكامل مع أنظمة أخرى.',
          '**المعالجة المتوازية:** يمكن للتعرف على الكلام ونموذج الرؤية العمل في الوقت نفسه؛ فاستعلام صوتي عن صورة يمكن معالجة جانبيه بالتوازي، فيصبح الانتظار قريبًا من الخطوة الأبطأ بدل مجموع الخطوتين.',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: 'مجموعة المكونات',
        content: 'المجموعة الكاملة مع أحجام النماذج المذكورة ودور كل مكوّن.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'بحسب الأحجام التي قُرئت في 23 ديسمبر 2026، يبلغ مجموع مجموعة النماذج المنفصلة نحو 16 غيغابايت أو أكثر: Whisper large (3.9 غيغابايت) + Gemma 4 E4B (6.6–9.5 غيغابايت) + Qwen3 8B (5.2 غيغابايت)؛ ويعمل Piper TTS على وحدة المعالجة المركزية.' },
          { type: 'plain-terms', text: 'يمكنك خفض المجموع إلى نحو 10 غيغابايت باستخدام Qwen3-VL 8B (6.2 غيغابايت) نموذجَ رؤية ونموذجًا نصيًا معًا؛ فهو يعالج الصور والمحادثة في نموذج واحد، بينما يواصل Whisper الصوت ويواصل Piper إخراج الكلام.' },
        ],
        columns: ['الطبقة', 'الأداة', 'النموذج', 'الحجم المذكور', 'الدور'],
        rows: [
          { 'الطبقة': 'STT', 'الأداة': 'whisper.cpp', 'النموذج': 'Whisper large-v3', 'الحجم المذكور': '3.9 غيغابايت', 'الدور': 'الصوت ← نص مفرَّغ' },
          { 'الطبقة': 'الرؤية', 'الأداة': 'Ollama', 'النموذج': 'Gemma 4 E4B', 'الحجم المذكور': '6.6–9.5 غيغابايت', 'الدور': 'الصورة ← وصف نصي' },
          { 'الطبقة': 'الاستدلال', 'الأداة': 'Ollama', 'النموذج': 'Qwen3 8B Q4', 'الحجم المذكور': '5.2 غيغابايت', 'الدور': 'النص ← استجابة نصية' },
          { 'الطبقة': 'TTS', 'الأداة': 'Piper', 'النموذج': 'en_US-lessac-medium', 'الحجم المذكور': 'المعالج فقط', 'الدور': 'النص ← إخراج صوتي' },
          { 'الطبقة': 'الإجمالي (نماذج منفصلة)', 'الأداة': '', 'النموذج': '', 'الحجم المذكور': '~16 غيغابايت أو أكثر', 'الدور': 'خط الأنابيب الكامل' },
        ],
        note: 'الأحجام مأخوذة من جدول الذاكرة في README الخاص بـ whisper.cpp ومن أحجام التنزيل في مكتبة Ollama، قُرئت في 23 ديسمبر 2026. وهي أحجام ذكرتها الجهات المطوِّرة وجُمعت، وليست VRAM مقيسة؛ ولم تقس PromptQuorum ذاكرة VRAM. نطاق Gemma 4 E4B (6.6–9.5 غيغابايت) هو النطاق الذي تذكره Ollama للوسم gemma4:e4b؛ ويعتمد المجموع على إصدار 6.6 غيغابايت حدًّا أدنى.',
        callouts: [
          { type: 'tip', text: 'استخدم Qwen3-VL 8B بدلًا من Gemma 4 E4B وQwen3 8B المنفصلين لخفض مجموع الأحجام إلى نحو 10 غيغابايت. يتولى Qwen3-VL وصف الصور والاستدلال النصي في نموذج واحد، فلا حاجة إلى نموذج رؤية منفصل.' },
          { type: 'tip', text: 'نموذج رؤية بديل: [Qwen3-VL 8B](/ar/power-local-llm/local-vision-models-llava-ollama-2026) (تنزيل 6.2 غيغابايت على Ollama). تذكر بطاقة نموذج Qwen دعم OCR لـ 32 لغة؛ قارنه بـ Gemma 4 E4B على مستنداتك. يستحق التجربة إن عالجت مستندات صينية أو يابانية أو كورية.' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: 'مستويات الأجهزة لمتعدد الوسائط',
        content: 'خمسة إعدادات للأجهزة مرتبة بحسب القدرة والذاكرة. يطبّق عمود "ما يمكن تشغيله" أحجام النماذج التي قُرئت في 23 ديسمبر 2026 (انظر حقائق سريعة)؛ ولم تختبر PromptQuorum هذه الإعدادات.',
        columns: ['المستوى', 'وحدة الرسومات', 'RAM', 'ما يمكن تشغيله'],
        rows: [
          { 'المستوى': 'مبتدئ', 'وحدة الرسومات': 'RTX 3060 12 غيغابايت', 'RAM': '16 غيغابايت', 'ما يمكن تشغيله': 'Whisper small + Qwen3-VL 8B (نحو 7 غيغابايت)' },
          { 'المستوى': 'متوسط', 'وحدة الرسومات': 'RTX 4070 12 غيغابايت', 'RAM': '32 غيغابايت', 'ما يمكن تشغيله': 'Whisper large + Qwen3-VL 8B (نحو 10 غيغابايت)' },
          { 'المستوى': 'عالٍ', 'وحدة الرسومات': 'RTX 4090 24 غيغابايت', 'RAM': '64 غيغابايت', 'ما يمكن تشغيله': 'مجموعة منفصلة (نحو 16 غيغابايت أو أكثر)' },
          { 'المستوى': 'Apple متوسط', 'وحدة الرسومات': 'M5 Pro', 'RAM': '48 غيغابايت موحدة', 'ما يمكن تشغيله': 'Whisper large + Qwen3-VL 8B + Qwen3 8B (نحو 15 غيغابايت)' },
          { 'المستوى': 'Apple عالٍ', 'وحدة الرسومات': 'M5 Max', 'RAM': '128 غيغابايت موحدة', 'ما يمكن تشغيله': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: 'الأحجام مأخوذة من جدول الذاكرة في README الخاص بـ whisper.cpp ومن أحجام التنزيل في مكتبة Ollama (قُرئت في 23 ديسمبر 2026)؛ وهي ليست VRAM مقيسة، وتضاف إليها ذاكرة السياق ونظام التشغيل والتطبيقات الأخرى. في مستوى «متوسط» لا تتسع النماذج المنفصلة (Gemma 4 E4B + Qwen3 8B، نحو 16 غيغابايت أو أكثر) إلا بتبديل النماذج؛ وفي مستوى «عالٍ» بديل ممكن هو Gemma 4 12B (تنزيل 7.7–8.0 غيغابايت) + Qwen3 8B + Whisper large؛ وفي «Apple متوسط» يستخدم macOS والتطبيقات الأخرى ذاكرة أيضًا؛ وفي «Apple عالٍ» حجم تنزيل Gemma 4 31B هو 19–20 غيغابايت، مع فائض بحسب الأحجام المذكورة. تذكر Apple معالج M5 Pro بذاكرة 24 أو 48 أو 64 غيغابايت ومعالج M5 Max بذاكرة موحدة حتى 128 غيغابايت (مواصفات MacBook Pro على apple.com، قُرئت في 23 ديسمبر 2026).',
        callouts: [
          { type: 'tip', text: 'يتسع جهاز M5 Max بذاكرة موحدة 128 غيغابايت لـ Whisper large (3.9 غيغابايت) وGemma 4 31B (تنزيل 19–20 غيغابايت) وPiper معًا بحسب الأحجام المذكورة؛ ولم تختبره PromptQuorum.' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: 'حالة الاستخدام 1: محلل المستندات بالتحكم الصوتي',
        content:
          '**انطق بسؤال حول صورة مستند؛ يُفرِّغ خط الأنابيب صوتك، ويعالج المستند بصريًا، ويقرأ الإجابة بصوت عالٍ.** هذه حالة الاستخدام الأساسية لدمج STT + VLM + LLM + TTS.',
        items: [
          '**مثال:** صوّر فاتورة وقل: "ما المبلغ الإجمالي المستحق وما موعد السداد؟"',
          '**خط الأنابيب:** يفرّغ Whisper السؤال ← تُرسل الصورة إلى Gemma 4 E4B أو Qwen3-VL ← يستخرج نموذج الرؤية نص الفاتورة وبنيتها ← يدمج النموذج اللغوي السؤال مع ناتج نموذج الرؤية ← يقرأ Piper الإجابة بصوت مسموع.',
          '**الموجّه:** "هذه صورة: [وصف نموذج الرؤية]. يسأل المستخدم: [النص المفرَّغ]. أجب عن السؤال اعتمادًا على محتوى الصورة."',
          '**نماذج رؤية مرشحة:** Qwen3-VL 8B أو Gemma 4 E4B لـ OCR الفواتير والمستندات؛ قارنهما على فواتيرك أنت.',
          '**قيمة الخصوصية:** تُعالَج السجلات الطبية والمستندات القانونية والكشوف المالية على جهازك؛ وما إذا كانت أي بيانات تغادره يعتمد على المكونات والإعدادات التي تستخدمها، لذا تحقق من نشاط الشبكة.',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: 'حالة الاستخدام 2: مساعد الأسئلة والأجوبة البصري',
        content:
          '**وجِّه الكاميرا نحو كائن أو مشهد، اطرح سؤالًا شفهيًا، واستلم إجابة منطوقة.** تعمل حالة الاستخدام هذه مثل Google Lens مع التفاعل الصوتي، لكنها تعمل على جهازك أنت.',
        items: [
          '**التطبيقات:** جرد المستودعات (صوّر رفًّا واسأل "كم وحدة من SKU-4429 موجودة؟")، والفحص الميداني (صوّر تلف آلة واسأل عما يظهر؛ إجابة الذكاء الاصطناعي ليست تقييمًا للسلامة، ويقرر شخص مؤهل ما إذا كان التشغيل آمنًا)، وإمكانية الوصول (وصف الأشياء للمستخدمين ضعاف البصر).',
          '**التنفيذ:** التقط إطارًا من الكاميرا (OpenCV `cv2.VideoCapture(0).read()`)، واحفظه بصيغة JPEG، ومرّره إلى نموذج الرؤية مع النص المفرَّغ من Whisper.',
          '**نماذج مرشحة:** Gemma 4 E4B أو Qwen3-VL 8B لفهم الأشياء والمشاهد عمومًا.',
          '**زمن الاستجابة:** نحو 3–6 ثوانٍ للتقاط الصورة + نموذج الرؤية + النموذج اللغوي + TTS على RTX 4070 (تقدير تقريبي لم تقِسه PromptQuorum). ويمكن تقليله بنموذج رؤية أصغر (Moondream 2 لتحديد الأشياء البسيطة).',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: 'حالة الاستخدام 3: نسخ الاجتماعات + تحليل الشرائح',
        content:
          '**شغِّل Whisper باستمرار خلال الاجتماع لبناء نص مفرَّغ، مع التقاط لقطات شاشة للشرائح بصفة دورية لتحليل VLM. في النهاية، ادمج النص المفرَّغ + محتوى الشرائح للحصول على ملخص محلي وبنود عمل — بشرط ألا يستخدم أي مكوّن خدمة سحابية.**',
        items: [
          '**STT:** شغّل faster-whisper على مقاطع صوتية تجمعها بنفسك أثناء الاجتماع؛ وتُرجع دالة transcribe المقاطع النصية على هيئة مولّد. جمّع المقاطع في مخزن مؤقت للنص.',
          '**الرؤية:** كلما ظهرت شريحة جديدة (تُكتشف بفرق لقطات الشاشة) التقط لقطة شاشة ومرّرها إلى Gemma 4 E4B لوصفها.',
          '**الدمج:** في نهاية الاجتماع (أو عند الطلب) مرّر النص المفرَّغ مع أوصاف الشرائح إلى Qwen3 8B: "لخّص هذا الاجتماع واذكر بنود العمل. النص المفرَّغ: [...]. محتوى الشرائح: [...]."',
          '**المخرجات:** ملخص مقروء بصوت مسموع (Piper TTS) + ملف نصي محفوظ محليًا.',
          '**قيمة GDPR:** عند التشغيل كما هو موضح ودون مكوّن سحابي، تبقى معالجة الاجتماع على جهازك ولا يُرسل أي صوت أو نص مفرَّغ أو شرائح إلى خدمة سحابية. وما إذا كان ذلك يلبي متطلبات GDPR في البيئات القانونية أو الطبية أو المؤسسية يظل معتمدًا على أساسك القانوني وسياسة الاحتفاظ وإجراءات أخرى؛ استشر فريق الامتثال. كما يتطلب تسجيل الأشخاص في اجتماع موافقتهم أو أساسًا قانونيًا آخر بموجب القانون المحلي.',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: 'حالة الاستخدام 4: أداة إمكانية الوصول المحلية',
        content:
          '**يمكن لخط الأنابيب متعدد الوسائط المحلي أن يعمل كقارئ شاشة ومساعد واجهة مستخدم بالتحكم الصوتي للمستخدمين ذوي الإعاقات البصرية أو الحركية — يعمل دون اتصال، فلا يُرسل محتوى الشاشة إلى خدمة إمكانية وصول سحابية ما دام لا يتصل أي مكوّن بالخارج.**',
        items: [
          '**قارئ الشاشة:** لقطة شاشة كل ثانيتين ← يصف Gemma 4 E4B ما على الشاشة ← يقرأه Piper بصوت مسموع. أضف أوامر صوتية (Whisper) للتحكم فيما يُوصف بعد ذلك.',
          '**التنقل الصوتي:** يفرّغ Whisper الأوامر الصوتية ← يفسّر النموذج اللغوي القصد ← نفّذ إجراءات لوحة المفاتيح والفأرة عبر pyautogui. لا حاجة إلى الإنترنت.',
          '**فائدة الخصوصية:** كثيرًا ما يستخدم الأشخاص ذوو الإعاقة أدوات إمكانية الوصول في سياقات حساسة (بوابات طبية، حسابات مالية). تُبقي الأداة المحلية محتوى الشاشة على جهازك ما دام لا يجري أي من مكوناتها اتصالات شبكية (تحقق من ذلك في إعدادك).',
          '**الاستخدام عند ضعف الاتصال:** يمكن تشغيل خط الأنابيب دون اتصال بالإنترنت بعد تنزيل النماذج، وقد يهم ذلك في المستشفيات والمباني الحكومية والمناطق ذات الإنترنت المقيد.',
          '**اختيار النموذج لإمكانية الوصول:** Moondream 2 (تنزيل 1.7 غيغابايت على Ollama، نافذة سياق 2K رمز) لأوصاف شاشة أخف؛ وGemma 4 E4B (تنزيل 6.6 غيغابايت) لأوصاف أغنى. لم تقس PromptQuorum السرعة.',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: 'حالة الاستخدام 5: تحليل كاميرا الأمان المحلية',
        content:
          '**التقط إطارات من كاميرا IP، شغِّل كشف الحركة محليًا، وفعِّل تحليل VLM فقط عند اكتشاف الحركة — دون خدمات كاميرا سحابية أو تخزين فيديو تابع لطرف ثالث.**',
        items: [
          '**التقاط الإطارات:** استخدم OpenCV لالتقاط إطار كل 5–10 ثوانٍ من كاميرا IP عبر RTSP (`cv2.VideoCapture("rtsp://camera-ip:554/stream")`). وللكاميرات USB استخدم فهرس الجهاز 0.',
          '**كشف الحركة:** احسب الفرق بين الإطارات المتتالية بـ `cv2.absdiff()`. وتجاوز الإطارات الأدنى من عتبة الحركة؛ فهذا يتجنب استدعاءات غير ضرورية لنموذج الرؤية في المشاهد الساكنة الفارغة.',
          '**تحليل نموذج الرؤية:** عند اكتشاف حركة أرسل الإطار إلى نموذج الرؤية: "صف ما يحدث. هل يوجد شخص؟ ماذا يفعل؟"',
          '**التنبيه:** إذا أشارت الاستجابة إلى شخص أو حالة غير عادية، أطلق إشعار سطح مكتب محليًا وإعلانًا عبر Piper TTS ("رُصد شخص عند الباب الأمامي"). لا حاجة إلى خدمة إشعارات سحابية.',
          '**فائدة الخصوصية:** بحسب صفحة خطط Ring (قُرئت في 23 ديسمبر 2026)، تُخزَّن مقاطع أحداث الحركة من أجراسها وكاميراتها في السحابة حتى 180 يومًا، ويلزم اشتراك في Ring للوصول إلى هذا السجل ([ring.com](https://ring.com/protect-plans)). يُبقي هذا الإعداد التسجيلات على جهازك، دون اشتراك ودون تخزين فيديو لدى طرف ثالث افتراضيًا. وقد يكون تصوير الأماكن العامة أو الجيران أو الموظفين غير قانوني (استثناء الاستخدام المنزلي في GDPR لا ينطبق عادةً)، فتحقق أولًا من القانون المحلي وقواعد اللافتات.',
          '**اختيار نموذج الرؤية:** Moondream 2 (تنزيل 1.7 غيغابايت على Ollama) لأوصاف إطارات خفيفة، أو Gemma 4 E4B (تنزيل 6.6 غيغابايت) لأوصاف مشاهد أغنى؛ ولم تقس PromptQuorum السرعة لكل إطار.',
          '**ملاحظة عن الأجهزة:** تذكر Apple لجهاز Mac mini بمعالج M6 استهلاكًا قدره 4 واط في وضع الخمول و70 واط كحد أقصى (دعم Apple، قُرئ في 23 ديسمبر 2026)؛ ولم تقس PromptQuorum استهلاك هذه المجموعة.',
        ],
        callouts: [
          { type: 'warning', text: 'هذه معلومات عامة وليست استشارة قانونية. تختلف قواعد تسجيل الأشخاص والكاميرات والبيانات الصوتية أو الحيوية من بلد إلى آخر (مثل GDPR في الاتحاد الأوروبي وBIPA في إلينوي وAPPI في اليابان وPIPL في الصين وPIPA في كوريا)؛ تحقق من القواعد المحلية للتسجيل والخصوصية واسأل محاميًا مؤهلًا أو مسؤول حماية البيانات لديك. لا تستخدم نموذج الرؤية لتحديد هوية أشخاص بأسمائهم من وجوههم أو أصواتهم دون أساس قانوني (تشمل المادة 9 من GDPR البيانات الحيوية التي تُعالَج لتحديد هوية شخص تحديدًا فريدًا).' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'بناء منسِّق Python',
        content: 'يوجّه منسِّق Python غير متزامن المدخلات إلى النموذج المناسب ويدمج المخرجات. ويتيح asyncio تشغيل التعرف على الكلام ومعالجة الصور بالتوازي. تتبع الأوامر وثائق whisper.cpp وPiper التي قُرئت في 23 ديسمبر 2026؛ ولم تشغّل PromptQuorum هذا السكربت في إطار هذه المراجعة. يحذف السكربت كل تسجيل مؤقت وكل ملف صوتي من Piper بعد استخدامه؛ أضف قواعد احتفاظ خاصة بك إذا كنت تسجّل النصوص المفرَّغة. تسجّل الحلقة الميكروفون باستمرار في نوافذ مدتها 5 ثوانٍ: أبلغ الحاضرين قبل تشغيلها.',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: 'تحسين الأداء',
        content: 'تحسينات أساسية لتقليل زمن الاستجابة في المجموعة الكاملة متعددة الوسائط. أرقام الزمن في هذا الدليل تقديرات تقريبية وليست قياسات من PromptQuorum:',
        snippetBlocks: [
          { type: 'one-sentence', text: 'أكبر تحسينين: (1) تشغيل STT ونموذج الرؤية بالتوازي عبر asyncio عند توفر الصوت والصورة، و(2) بث مخرجات النموذج اللغوي إلى TTS جملةً بجملة ليبدأ الصوت قبل أن ينتهي النموذج.' },
          { type: 'plain-terms', text: 'بأرقام توضيحية (ليست قياسات): من دون توازٍ يكون خط الأنابيب STT (0.5 ث) ← نموذج الرؤية (3 ث) ← النموذج اللغوي (1 ث) ← TTS (0.1 ث) = 4.6 ث. ومع توازي STT ونموذج الرؤية يصبح max(STT، الرؤية) (3 ث) ← النموذج اللغوي (1 ث) ← TTS (0.1 ث) = 4.1 ث. ومع بث TTS يسمع المستخدم الصوت عند 3.5 ث بدل 4.6 ث.' },
        ],
        items: [
          '**التوازي بين STT والرؤية:** استخدم `asyncio.gather(transcribe_audio(), describe_image())` لتشغيل الاثنين معًا؛ والتوفير لا يتجاوز مدة الخطوة الأقصر.',
          '**أبقِ النماذج محمّلة:** يُبقي Ollama النموذج محمّلًا 5 دقائق بعد آخر طلب افتراضيًا، ويمكن تغيير ذلك بمعامل keep_alive في الطلب أو بالمتغير OLLAMA_KEEP_ALIVE (الأسئلة الشائعة في Ollama، قُرئت في 23 ديسمبر 2026). ويبقى whisper.cpp في وضع البث محمّلًا. تجنب إعادة تحميل النماذج بين الاستعلامات.',
          '**بث النموذج اللغوي ← TTS:** اكتشف حدود الجمل (`.` و`!` و`?`) في مخرجات النموذج المبثوثة. ومرّر كل جملة مكتملة إلى Piper بينما يواصل النموذج التوليد.',
          '**إدارة VRAM:** إذا ضاقت VRAM فأفرغ نموذج الرؤية بعد معالجة الصورة بطلب يضبط keep_alive على 0 (أو شغّل `ollama stop <النموذج>`) قبل تحميل النموذج النصي (الأسئلة الشائعة في Ollama). وكل تبديل يضيف زمن تحميل. لا تستخدم لهذا نقطة الحذف في Ollama: فهي تزيل النموذج من القرص.',
          '**استخدم Qwen3-VL نموذجَ رؤية ونموذجًا لغويًا معًا:** يلغي كلفة التبديل بين النماذج؛ فنموذج واحد يتولى وصف الصور والاستدلال النصي. تذكر بطاقة نموذج Qwen عبارة "Text Understanding on par with pure LLMs"؛ قارنه بـ Qwen3 8B على موجّهاتك.',
          '**أبقِ Piper محمّلًا:** يحمّل سطر أوامر Piper نموذج الصوت عند كل استدعاء، وتصف وثائق Piper ذلك بأنه بطيء للاستخدام المتكرر وتوصي بخادم HTTP بدلًا منه (python3 -m piper_tts.http_server -m en_US-lessac-medium، المنفذ 5000). مرّر إليه كل جملة مكتملة بينما يولّد النموذج.',
          '**سجّل حتى الصمت:** قد تقطع نافذة التسجيل الثابتة جملة أو تضيف وقتًا ميتًا. سجّل بدلًا من ذلك حتى تبقى الإشارة هادئة لوقت قصير، مثلًا بمرشح silencedetect في ffmpeg أو بمكتبة لكشف النشاط الصوتي، ولا ترد عند فراغ النص المفرَّغ.',
          '**اضبط اللغة:** يستخدم whisper-cli الإنجليزية افتراضيًا (-l en)؛ مرّر -l ar أو -l ja أو -l ko أو -l auto واستخدم ملف نموذج متعدد اللغات (ggml-small.bin وليس ggml-small.en.bin). ويقبل whisper-cli أيضًا --prompt بموجّه ابتدائي يمكنك ملؤه بمصطلحات مجالك. واختر صوت Piper بلغة الإجابة.',
          '**نظّف مخرجات النموذج قبل النطق:** تبدو علامات Markdown غريبة عند قراءتها بصوت مسموع؛ اطلب من النموذج جملًا بسيطة وأزل الرموز المتبقية. يعيد Ollama استدلال نموذج التفكير في حقل منفصل، وضبط المعامل think على false يطلب عدم إنتاج مخرجات تفكير، وقد يقصّر ذلك الانتظار حتى أول كلمة منطوقة (وثائق Ollama، قُرئت في 23 ديسمبر 2026).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'القيود',
        content: '**خط الأنابيب المحلي متعدد الوسائط ليس نموذجًا سحابيًا رائدًا واحدًا مثل GPT-5.5.** ومعرفة الفجوات تساعد على تخطيط الحلول البديلة.',
        items: [
          '**وصلات بين الوسائط:** يتحول ناتج الرؤية إلى نص قبل أن يصل إلى النموذج النصي. لا يستطيع النموذج اللغوي الاستدلال مباشرة على خصائص الصورة؛ بل يستدل على وصف نصي لها. وهذا يُضيّع معلومات في المهام التي تتطلب استدلالًا بصريًا دقيقًا.',
          '**لا فيديو في الزمن الحقيقي:** تعالج نماذج الرؤية المحلية المستخدمة هنا إطارات مفردة لا فيديو متواصلًا. للفيديو، استخرج إطارات بمعدل 0.5–2 إطار/ثانية وعالجها بالتتابع، لذا لا يستطيع الإعداد الإجابة عن "ماذا حدث في آخر 5 ثوانٍ من هذا الفيديو".',
          '**فجوة جودة نموذج الرؤية:** في الرسوم المعلوماتية المعقدة والخط اليدوي والمشاهد الملتبسة والمهام التي تتطلب معرفة واسعة بالعالم، قد تكون نماذج الرؤية المحلية (Gemma 4 E4B وQwen3-VL 8B) أقل دقة من النماذج السحابية الكبيرة. لم تُجرِ PromptQuorum اختبارات مقارنة لها؛ جرّب على صورك.',
          '**ضغط VRAM:** يتطلب تشغيل نماذج منفصلة في الوقت نفسه على وحدة رسومات واحدة إدارة دقيقة للذاكرة. ولا تتسع مجموعة النماذج المنفصلة (نحو 16 غيغابايت بحسب الأحجام المذكورة) لوحدة بسعة 12 غيغابايت، وقد يفشل نموذج لا يتسع بخطأ نفاد الذاكرة (OOM).',
          '**زمن الاستجابة مقارنةً بالسحابة:** يربط خط الأنابيب المحلي عدة استدعاءات للنماذج على جهازك، بينما تعالجها واجهة برمجة سحابية على خوادم المزود. ولم تُجرِ PromptQuorum اختبار أداء لأي منهما؛ فقِس كليهما بمدخلاتك.',
          '**الاتساق:** قد تهلوس النماذج المحلية في أوصاف الصور وفي ردود النموذج اللغوي؛ راجع المخرجات المهمة.',
          '**محتوى الصور والصوت غير الموثوق:** تدرج OWASP حقن الموجّهات متعدد الوسائط (تعليمات مخبأة في صورة تصاحب نصًا بريئًا) ضمن LLM01:2025 Prompt Injection (قُرئ في 23 ديسمبر 2026). يصل النص الموجود في صورة أو لقطة شاشة إلى النموذج اللغوي ضمن وصف الصورة، فلا تدع خط الأنابيب ينفّذ أوامر مستمدة منه (مثل إجراءات pyautogui في حالة الاستخدام 4) دون خطوة تأكيد.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما بدائل GPT-4V التي تعمل بالكامل على الجهاز نفسه؟',
            a: 'يمكن لنماذج الرؤية واللغة مفتوحة الأوزان التي تُقدَّم عبر Ollama أن تحل محل GPT-4V من OpenAI على جهازك: Qwen3-VL 8B (تنزيل 6.2 غيغابايت، سياق 256K) وGemma 4 E4B (6.6–9.5 غيغابايت، سياق 128K) على وحدات رسومات بسعة 8–12 غيغابايت، وGemma 4 31B (19–20 غيغابايت) أو Qwen3-VL 32B (21 غيغابايت) على بطاقات 24 غيغابايت أو Apple Silicon بذاكرة موحدة 32 غيغابايت فأكثر (الأحجام من مكتبة Ollama، قُرئت في 23 ديسمبر 2026). تعالج الصورة والنص في طلب واحد دون واجهة برمجة سحابية. وفي الرسوم المعلوماتية المعقدة والخط اليدوي والمهام التي تتطلب معرفة واسعة بالعالم قد تقل الدقة عن النماذج السحابية الكبيرة؛ جرّب على صورك. ولإضافة إدخال الصوت وإخراجه اقرنها بـ whisper.cpp وPiper كما في هذا الدليل.',
          },
          {
            q: 'هل يمكنني استخدام نموذج واحد للرؤية والاستدلال النصي؟',
            a: 'نعم. يتولى Qwen3-VL 8B فهم الصور والاستدلال النصي في نموذج واحد، فيمكنك الاستغناء عن إعداد Gemma 4 E4B وQwen3 8B المنفصلين. وبحسب الأحجام المذكورة ينخفض المجموع من نحو 16 غيغابايت إلى نحو 10 غيغابايت (مع Whisper large) ويسقط استدعاء واحد لواجهة Ollama. تذكر بطاقة نموذج Qwen عبارة "Text Understanding on par with pure LLMs"؛ ولم تقارنه PromptQuorum بنموذج Qwen3 8B مخصص، فجرّب الاثنين على موجّهاتك.',
          },
          {
            q: 'كيف أتعامل مع إدخال الفيديو في خط أنابيب محلي متعدد الوسائط؟',
            a: 'استخرج الإطارات من الفيديو باستخدام OpenCV (`cv2.VideoCapture`) وعالج كل إطار على حدة بنموذج الرؤية. فمقطع مدته دقيقة بمعدل 1 إطار/ثانية يعطي 60 إطارًا؛ وإذا احتاج كل إطار إلى 2–5 ثوانٍ (تقدير تقريبي لا قياس من PromptQuorum) فسيستغرق تحليل الفيديو كاملًا 2–5 دقائق. وللمراقبة الفورية عالج إطارًا واحدًا كل 2–3 ثوانٍ واستخدم كشف الحركة لتجاوز الإطارات الساكنة. يتناول هذا النهج إطارات مفردة؛ ولا يتتبع بذاته الأجسام أو التسلسلات الزمنية عبر الإطارات.',
          },
          {
            q: 'ما الحد الأدنى من VRAM لوحدة الرسومات للمجموعة الكاملة متعددة الوسائط؟',
            a: 'بجمع الأحجام التي قُرئت في 23 ديسمبر 2026، يبلغ إعداد VRAM المشتركة (كل النماذج محمّلة معًا) المؤلف من Whisper large (3.9 غيغابايت) وGemma 4 E4B (6.6–9.5 غيغابايت) وQwen3 8B (5.2 غيغابايت) نحو 16 غيغابايت أو أكثر دون ذاكرة السياق (ونحو 19 غيغابايت مع إصدار 9.5 غيغابايت). وإذا حلّ Qwen3-VL 8B (6.2 غيغابايت) محل نموذج الرؤية والنموذج النصي فمع Whisper large يبلغ المجموع نحو 10 غيغابايت، ونحو 7 غيغابايت مع Whisper small. وعلى وحدة 12 غيغابايت (RTX 4070) يتسع النهج المدمج؛ أما مجموعة النماذج المنفصلة فتحتاج إلى وحدة 24 غيغابايت أو إلى تبديل النماذج. وعلى وحدة 8 غيغابايت استخدم نموذجًا أصغر أو تكميمًا أشد وبدّل النماذج بين استعلامات الصور والنصوص. لم تقس PromptQuorum ذاكرة VRAM.',
          },
          {
            q: 'هل يستطيع خط الأنابيب متعدد الوسائط معالجة ملفات PDF؟',
            a: 'ليس مباشرة؛ فنماذج الرؤية المحلية تقبل الصور لا ملفات PDF. حوّل صفحات PDF إلى صور أولًا باستخدام pdf2image (`pip install pdf2image`) أو pypdfium2 (`pip install pypdfium2`) ثم مرّر صورة كل صفحة إلى نموذج الرؤية على حدة. وفي ملف من 10 صفحات تحصل على 10 أوصاف صور تمرّرها معًا إلى النموذج النصي لتحليل أو تلخيص مدمج. هذا أبطأ من الدعم الأصلي لـ PDF وقد يصلح للمستندات المنظمة؛ قارن النتائج بالصفحات الأصلية.',
          },
          {
            q: 'هل خط الأنابيب المحلي متعدد الوسائط متوافق مع GDPR للاستخدام الطبي أو القانوني؟',
            a: 'يخفّض خط الأنابيب المحلي الذي لا يولّد حركة شبكية أثناء التشغيل خطر نقل البيانات، لكن التوافق مع GDPR يعتمد على الأساس القانوني وتقييم أثر حماية البيانات وسياسة الاحتفاظ وإجراءات الخروقات، لا على موقع البيانات وحده. تحقق باستخدام Wireshark من أن عملية خط الأنابيب لا ترسل حزمًا إلى الخارج. وإذا كان المنسِّق يخزّن سجل المحادثات أو ملفات الصور فإن هذه المخازن تخضع لمتطلبات صارمة للاحتفاظ والتحكم في الوصول؛ فاستخدم ذاكرة مؤقتة أو تخزينًا محليًا مشفرًا مع مدد احتفاظ موثقة. وللاستخدام الطبي أو القانوني استشر فريقيك القانوني والامتثال. هذه معلومات عامة وليست استشارة قانونية؛ راجع قواعد التسجيل والخصوصية في بلدك.',
          },
          {
            q: 'هل يمكنني إضافة بحث على الويب إلى خط الأنابيب متعدد الوسائط؟',
            a: 'نعم، لكن البحث على الويب يرسل نص الاستعلام إلى خدمة البحث، فلا يعود خط الأنابيب يعمل دون اتصال بالكامل. أضف خطوة بحث بين المنسِّق والنموذج النصي، باستخدام واجهة بحث من اختيارك أو نظام RAG محلي (AnythingLLM أو PrivateGPT)، لجلب السياق قبل خطوة الاستدلال. ثم يستدل النموذج على النص المفرَّغ + وصف الصورة + نتائج البحث. ويضيف ذلك مدة البحث إلى الانتظار، لكنه يتيح الإجابة عن أسئلة الأحداث الجارية إلى جانب تحليل الصور.',
          },
          {
            q: 'كم تستهلك المجموعة الكاملة متعددة الوسائط من الكهرباء عند التشغيل على مدار الساعة؟',
            a: 'لم تقس PromptQuorum خط الأنابيب هذا، لذا فهذه حدود مستمدة من أرقام منشورة قُرئت في 23 ديسمبر 2026. يذكر دعم Apple لجهاز Mac mini بمعالج M6 استهلاكًا قدره 4 واط في الخمول و70 واط كحد أقصى، ولجهاز Mac mini بمعالج M5 Pro (إعداد 64 غيغابايت) 6 واط في الخمول و145 واط كحد أقصى. وتذكر NVIDIA إجمالي قدرة رسومات يبلغ 200 واط لبطاقة GeForce RTX 4070 و450 واط لبطاقة RTX 4090 (بطاقة الرسومات وحدها). وتفيد إدارة معلومات الطاقة الأمريكية بمتوسط سعر سكني قدره 18.64 سنتًا لكل كيلوواط ساعة في أكتوبر 2026 (أولي). على مدى 730 ساعة (شهر) يكلّف الخمول المستمر عند 4 واط نحو 0.54 دولار وعند 6 واط نحو 0.82 دولار؛ أما التشغيل المستمر بالحد الأقصى فيكلّف نحو 9.53 دولار (70 واط) أو 19.73 دولارًا (145 واط) أو 27.21 دولارًا (200 واط) أو 61.23 دولارًا (450 واط). والاستهلاك الفعلي يقع بين هذه الحدود ويعتمد على عدد مرات تشغيل خط الأنابيب؛ وتختلف أسعار الكهرباء المحلية عن المتوسط الأمريكي.',
          },
          {
            q: 'هل يمكنني استخدام خط الأنابيب مع الكلام بالعربية أو اليابانية أو الكورية؟',
            a: 'نعم، بإعدادات مطابقة. يستخدم whisper-cli الإنجليزية افتراضيًا؛ لذا مرّر -l ar أو -l ja أو -l ko (أو -l auto) واستخدم ملف نموذج متعدد اللغات مثل ggml-small.bin بدل ملف .en (شيفرة سطر الأوامر في whisper.cpp، قُرئت في 23 ديسمبر 2026). تتضمن قائمة أصوات Piper أصواتًا من ar_JO وja_JP وko_KR، مثل ar_JO-kareem-medium وja_JP-hi_fi_captain-medium وko_KR-kss-medium (ملف VOICES.md في Piper ومستودع rhasspy/piper-voices على Hugging Face، قُرئا في 23 ديسمبر 2026). وتذكر بطاقة Qwen3-VL 8B دعم OCR لـ 32 لغة. لم تختبر PromptQuorum دقة التعرف في هذه اللغات؛ جرّب تسجيلاتك الخاصة.',
          },
          {
            q: 'هل يقبل Gemma 4 الصوت مباشرة بحيث أستغني عن Whisper؟',
            a: 'تذكر بطاقة Gemma 4 E4B على Hugging Face إدخال النص والصورة والصوت مع مخرجات نصية، بينما تذكر مكتبة Ollama إدخال النص والصورة فقط لوسوم gemma4 (كلاهما قُرئ في 23 ديسمبر 2026). ويذكر كتاب Edge AI Engineering الإلكتروني (mjrovai.github.io، قُرئ في 23 ديسمبر 2026) أن Ollama لا يدعم إدخال الصوت بعد على Raspberry Pi بينما يدعمه llama.cpp. لم تختبر PromptQuorum إدخال الصوت؛ فإن كان Ollama بيئة التشغيل لديك فأبقِ whisper.cpp للتعرف على الكلام.',
          },
          {
            q: 'هل يوجد بديل شامل بدل ربط القطع بنفسي؟',
            a: 'LocalAI مثال على ذلك: يصف README في مستودعه (ترخيص MIT، قُرئ في 23 ديسمبر 2026) واجهة برمجة واحدة للنص والرؤية وتحويل الكلام إلى نص وتحويل النص إلى كلام، مع أكثر من 80 واجهة خلفية. وهو خادم مستقل عليك تثبيته وتأمينه، ولم تختبره PromptQuorum. أما منسِّق هذا الدليل فيستدعي whisper.cpp وOllama وPiper مباشرة، فيبقى كل مكوّن قابلًا للاستبدال.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[whisper.cpp على GitHub](https://github.com/ggml-org/whisper.cpp) — مصدر مكوّن STT وترخيص MIT وجدول الذاكرة (قُرئ في 23 ديسمبر 2026).',
          '[faster-whisper على GitHub](https://github.com/SYSTRAN/faster-whisper) — بديل STT بلغة Python مع مرشّح Silero VAD يتخطى الأجزاء الخالية من الكلام (قُرئ في 23 ديسمبر 2026).',
          '[Gemma 4 في مكتبة Ollama](https://ollama.com/library/gemma4) — أحجام التنزيل ونوافذ السياق (قُرئت في 23 ديسمبر 2026).',
          '[بطاقة نموذج Gemma 4 E4B على Hugging Face](https://huggingface.co/google/gemma-4-E4B-it) — الترخيص والمعاملات وأنواع الإدخال.',
          '[Qwen3-VL في مكتبة Ollama](https://ollama.com/library/qwen3-vl) و[بطاقة نموذج Qwen3-VL 8B](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — الأحجام والترخيص ولغات OCR.',
          '[Qwen3 في مكتبة Ollama](https://ollama.com/library/qwen3) و[بطاقة نموذج Qwen3 8B](https://huggingface.co/Qwen/Qwen3-8B) — الحجم والترخيص ووضع التفكير.',
          '[وثائق Ollama](https://docs.ollama.com/faq) — keep_alive وإفراغ النماذج؛ [وضع التفكير](https://docs.ollama.com/capabilities/thinking).',
          '[Piper TTS (piper1-gpl) على GitHub](https://github.com/OHF-Voice/piper1-gpl) — مكوّن TTS، و[سطر الأوامر](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md) و[خادم HTTP](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md) و[قائمة الأصوات](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md)؛ والمستودع الأصلي المؤرشف [rhasspy/piper](https://github.com/rhasspy/piper) بترخيص MIT (قُرئ في 23 ديسمبر 2026).',
          '[Coqui TTS على GitHub](https://github.com/coqui-ai/TTS) — TTS بديل يدعم استنساخ الصوت.',
          '[أسعار واجهة OpenAI البرمجية](https://developers.openai.com/api/docs/pricing) — الأسعار المعلنة لـ GPT-5.5 والنماذج الفورية (قُرئت في 23 ديسمبر 2026).',
          '[دعم Apple: استهلاك Mac mini للطاقة](https://support.apple.com/ar-ae/103253) و[مواصفات MacBook Pro](https://www.apple.com/ae-ar/macbook-pro/specs/) — الطاقة في الخمول وعند الحد الأقصى وخيارات الذاكرة.',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4070-family/) و[RTX 4090](https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/) — إجمالي قدرة بطاقة الرسومات.',
          '[إدارة معلومات الطاقة الأمريكية: Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — متوسط سعر الكهرباء السكني.',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — خطر حقن الموجّهات متعدد الوسائط.',
          '[خطط الحماية من Ring](https://ring.com/protect-plans) — أين تخزّن Ring مقاطع أحداث الحركة.',
          '[Edge AI Engineering: Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — خط أنابيب الصوت والصورة على Raspberry Pi؛ دعم إدخال الصوت في Ollama مقارنةً بـ llama.cpp.',
          '[LocalAI على GitHub](https://github.com/mudler/LocalAI) — خادم واجهة برمجة محلي شامل (ترخيص MIT).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مزيد من القراءة',
        items: [
          '[التعرف على الكلام المحلي 2026: Whisper.cpp مقابل faster-whisper](/ar/power-local-llm/local-whisper-stt-comparison) — تحليل معمّق لمكوِّن STT.',
          '[نماذج الرؤية المحلية 2026: LLaVA وLlama 3.2 Vision وOllama](/ar/power-local-llm/local-vision-models-llava-ollama-2026) — تحليل معمّق لمكوِّن الرؤية.',
          '[TTS المحلي واستنساخ الصوت 2026](/ar/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — تحليل معمّق لمكوِّن TTS.',
          '[بناء مساعد صوتي يعمل بالكامل دون اتصال في 2026](/ar/power-local-llm/build-local-voice-assistant-2026) — النسخة الصوتية فقط (أبسط، صوت + LLM + TTS بدون رؤية).',
          '[دليل أجهزة LLM المحلي](/ar/local-llms/local-llm-hardware-guide) — اختيار الأجهزة لخطوط الأنابيب متعددة النماذج.',
          '[شرح تكميم LLM](/ar/local-llms/llm-quantization-explained) — ملاءمة نماذج متعددة في VRAM محدودة عبر التكميم.',
          '[مراجعة pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) — مسار جاهز يربط بين التعرف على الكلام وترجمة الترجمات وتحويل النص إلى كلام ودمج الفيديو، بمحركات محلية أو سحابية؛ ولم تختبره PromptQuorum.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-05-14',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    theme: 'Voice, Speech & Multimodal',
    heroImage: '/images/local-multimodal-pipeline-voice-vision-text-overview-hero-ko.webp',
    title: '로컬 멀티모달 AI 파이프라인 2026: 음성·비전·텍스트를 오프라인으로 결합하기',
    seoTitle: '로컬 멀티모달 파이프라인 2026: 음성 + 비전 + 텍스트',
    intro:
      '로컬 멀티모달 AI 파이프라인은 모달리티마다 전문화된 별개의 모델을 결합합니다. 음성 입력에는 whisper.cpp, 이미지 이해에는 Gemma 4 E4B 또는 Qwen3-VL, 텍스트 추론에는 Ollama의 LLM, 음성 출력에는 Piper TTS를 쓰고, 이를 오케스트레이터로 묶어 하나의 시스템으로 만듭니다. 모델을 내려받은 뒤에는 오프라인으로 실행할 수 있습니다. OpenAI의 GPT-4V나 GPT-5.5 같은 클라우드 멀티모달 모델에 대한 온디바이스 대안입니다. 하나의 모델이 모든 것을 이해하지는 않지만, 오케스트레이터가 입력 유형마다 알맞은 모델로 보내고 출력을 결합합니다. 이 가이드는 이 오픈소스 구성 요소들로 로컬 멀티모달 파이프라인을 구축하는 방법을 아키텍처, 구성 요소 스택, 하드웨어 등급, 다섯 가지 활용 사례, 음성과 이미지 입력을 병렬로 처리하는 Python 비동기 오케스트레이터까지 다룹니다.',
    metaDescription:
      '2026년 GPT-4V의 온디바이스 대안 구축: whisper.cpp, Gemma 4, Qwen3-VL, Ollama, Piper TTS. 모델 크기, 하드웨어 등급, Python 코드 포함.',
    twitterDescription:
      '2026년 로컬 멀티모달 AI: 내 하드웨어에서 GPT-4V 같은 대안을 구축합니다. Whisper STT + Gemma 4 / Qwen3-VL 비전 + Ollama LLM + Piper TTS, 모델 크기, 하드웨어 등급, Python 코드 포함.',
    readTime: '16분 분량',
    educationalLevel: 'Advanced',
    primaryTerm: '로컬 멀티모달 AI 파이프라인',
    targetKeywords: [
      '로컬 멀티모달 AI 파이프라인 2026',
      'whisper gemma qwen3-vl ollama piper 한국어',
      '오프라인 멀티모달 AI',
      '음성 비전 텍스트 로컬 AI',
      'GPT-5.5 로컬 대안',
      '오프라인 멀티모달 AI 구축',
      '음성 비전 로컬 파이프라인',
      'gemma whisper 통합',
    ],
    current_models_mentioned: [
      'whisper.cpp large-v3',
      'Gemma 4 E4B',
      'Gemma 4 31B',
      'Gemma 4 12B',
      'Qwen3-VL 8B',
      'Qwen3 8B',
      'Moondream 2',
      'Piper TTS',
      'Coqui TTS',
    ],
    current_hardware_mentioned: [
      'NVIDIA RTX 3060 12 GB',
      'NVIDIA RTX 4070 12 GB',
      'NVIDIA RTX 4090 24 GB',
      'Apple M5 Pro 48 GB',
      'Apple M5 Max 128 GB',
    ],
    leadAnswerBlock:
      '**표시된 모델 크기를 합하면 Qwen3-VL 8B를 이미지·텍스트 단일 모델로 쓸 때 약 10 GB, 모델을 나눌 때 약 16 GB 이상입니다(제공처가 표시한 크기를 2026년 12월 23일에 읽어 합산, 컨텍스트 메모리 제외).** PromptQuorum은 GPU 메모리를 측정하지 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: '2026년 음성·비전·텍스트를 결합한 로컬 멀티모달 AI 파이프라인은 어떻게 구축합니까?',
        answer:
          '네 가지 전문 모델을 결합합니다. whisper.cpp(음성 → 텍스트), Gemma 4 E4B 또는 Qwen3-VL 같은 비전-언어 모델(이미지 → 텍스트 설명), Ollama의 Qwen3 8B 같은 LLM(텍스트 → 텍스트 추론), Piper TTS(텍스트 → 음성)입니다. Python 비동기 오케스트레이터가 입력 유형을 감지해 알맞은 모델로 보내고, 출력을 하나의 일관된 응답으로 결합합니다. whisper.cpp와 Ollama가 표시한 크기(2026년 12월 23일에 읽음)를 합하면 모델을 나눌 때 약 16 GB 이상(Ollama는 Gemma 4 E4B를 6.6–9.5 GB로 표시)이고, 이미지와 텍스트에 Qwen3-VL 8B 하나를 쓰면 약 10 GB입니다. PromptQuorum은 VRAM을 측정하지 않았습니다.',
        bullets: [
          '음성 입력: whisper.cpp(Mac은 Metal, NVIDIA는 CUDA) → 텍스트 전사.',
          '이미지 입력: Ollama를 통한 Gemma 4 E4B 또는 Qwen3-VL 8B → 텍스트 설명.',
          '텍스트 추론: Ollama + Qwen3 8B → 응답 텍스트.',
          '음성 출력: Piper TTS(CPU) → 오디오 재생.',
          '표시된 크기 기준 하드웨어: 12 GB GPU는 비전 모델 하나로 구성하는 설정(약 10 GB)에 맞고, 모델을 나누는 설정(약 16 GB 이상)에는 24 GB GPU 또는 통합 메모리가 충분한 Apple Silicon Mac이 필요합니다.',
          '비전과 LLM은 하나의 Ollama 인스턴스를 공유할 수 있습니다(Qwen3-VL이 둘 다 처리).',
          '모델을 나눌 때 표시된 크기의 합: 약 16 GB 이상(Whisper large 3.9 GB + Gemma 4 E4B 6.6–9.5 GB + Qwen3 8B 5.2 GB), 컨텍스트 메모리 제외. Piper는 CPU에서 실행됩니다.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '핵심 요약', anchor: '#key-takeaways' },
      { label: '빠른 사실', anchor: '#quick-facts' },
      { label: '멀티모달 파이프라인이란?', anchor: '#what-is-multimodal' },
      { label: '비용: 로컬 파이프라인 vs 클라우드 API 가격', anchor: '#cost-comparison' },
      { label: '아키텍처 개요', anchor: '#architecture' },
      { label: '컴포넌트 스택', anchor: '#component-stack' },
      { label: '하드웨어 등급', anchor: '#hardware-tiers' },
      { label: '사용 사례 1: 음성 제어 문서 분석기', anchor: '#use-case-1' },
      { label: '사용 사례 2: 시각적 Q&A 어시스턴트', anchor: '#use-case-2' },
      { label: '사용 사례 3: 회의 전사 + 슬라이드 분석', anchor: '#use-case-3' },
      { label: '사용 사례 4: 로컬 접근성 도구', anchor: '#use-case-4' },
      { label: '사용 사례 5: 로컬 보안 카메라 분석', anchor: '#use-case-5' },
      { label: 'Python 오케스트레이터 구축', anchor: '#orchestrator' },
      { label: '성능 최적화', anchor: '#performance' },
      { label: '한계', anchor: '#limitations' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '출처', anchor: '#sources' },
      { label: '관련 읽을거리', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**로컬 멀티모달 파이프라인은 GPT-5.5 같은 단일 모델이 아니라, 별개의 모델 네 개를 함께 조율하는 구성입니다.** whisper.cpp가 음성을, VLM(Gemma 4 E4B 또는 Qwen3-VL)이 이미지를, LLM이 텍스트 추론을, Piper가 음성 출력을 맡습니다. 오케스트레이터가 입력을 알맞은 모델로 보내고 출력을 결합합니다.',
          '**Qwen3-VL 8B는 VLM과 텍스트 LLM을 겸할 수 있습니다.** 텍스트와 이미지를 한 모델에서 받으므로 모델 크기의 합이 약 16 GB 이상(모델 분리)에서 약 10 GB(Whisper large 3.9 GB + Qwen3-VL 8B 6.2 GB)로 줄어듭니다. Qwen의 모델 카드에는 "Text Understanding on par with pure LLMs"라고 적혀 있으며, PromptQuorum은 Qwen3 8B와 비교하지 않았습니다.',
          '**표시된 크기 기준 하드웨어:** 12 GB GPU(RTX 3060 또는 RTX 4070)는 단일 모델 구성에 맞습니다. 모델을 나누는 구성(약 16 GB 이상)에는 RTX 4090 같은 24 GB GPU 또는 통합 메모리가 충분한 Apple Silicon Mac이 필요합니다. 컨텍스트 메모리는 별도입니다.',
          '**다섯 가지 실용 사례가 이 복잡성을 정당화합니다.** 음성 제어 문서 분석, 음성 상호작용을 갖춘 시각 Q&A, 회의 전사와 슬라이드 분석의 결합, 로컬 스크린 리더 접근성 도구, 로컬 보안 카메라 분석입니다.',
          '**비동기 오케스트레이션으로 대기 시간을 줄일 수 있습니다.** 오디오와 이미지 입력이 모두 있을 때 STT와 비전을 병렬로 실행할 수 있으며, 텍스트 LLM은 둘을 기다린 뒤 결합된 응답을 생성합니다.',
          '**LLM 출력을 TTS로 스트리밍하면 체감 지연을 줄일 수 있습니다.** LLM이 나머지 응답을 쓰는 동안 첫 번째로 완성된 문장부터 오디오를 생성하기 시작합니다.',
          '**이것은 GPT-5.5가 아닙니다.** 모델을 나누면 "이음새"가 생깁니다. 비전 모델의 설명이 텍스트로 LLM에 전달되므로 모달리티 간 추론 일부가 사라집니다. 복잡한 멀티모달 작업에서는 대형 클라우드 모델보다 품질이 낮을 수 있지만, 구조화된 문서와 선명한 사진에는 충분할 수 있습니다. 직접 쓰는 자료로 시험해 보십시오.',
          '**말하는 언어를 설정하십시오.** whisper-cli는 지정하지 않으면 영어를 사용합니다(-l en이 기본값). -l ko, -l ja, -l de(또는 -l auto)를 지정하고, .en 파일 대신 ggml-small.bin 같은 다국어 모델 파일을 쓰며, 같은 언어의 Piper 음성을 고르십시오.',
        ],
      },
      quickFacts: {
        id: 'quick-facts',
        title: '빠른 사실',
        items: [
          '**크기의 합, 모델 분리(대략):** 약 16 GB 이상 — Whisper large 3.9 GB(whisper.cpp README의 메모리 표) + Gemma 4 E4B 6.6–9.5 GB(Ollama가 gemma4:e4b 태그에 표시하는 범위, 9.5 GB이면 합은 약 19 GB) + Qwen3 8B 5.2 GB(Ollama 라이브러리의 다운로드 크기, 2026년 12월 23일에 읽음), 컨텍스트 메모리 제외. Piper는 CPU에서 실행됩니다. PromptQuorum은 VRAM을 측정하지 않았습니다.',
          '**단순화한 스택(대략):** 약 10 GB — Whisper large 3.9 GB + Qwen3-VL 8B 6.2 GB(0.85 GB인 Whisper small을 쓰면 약 7 GB). 비전 모델 하나가 이미지 이해와 텍스트 추론을 맡습니다.',
          '**음성 지연(대략적 추정, PromptQuorum 측정 아님; Whisper small, RTX 4070):** STT 약 200–500 ms, LLM 첫 토큰까지 500–1,500 ms.',
          '**이미지 처리 지연(대략적 추정; Gemma 4 E4B, RTX 4070):** 해상도와 프롬프트에 따라 이미지당 약 2–5초.',
          '**실시간 비디오 미지원:** 이 가이드의 VLM은 정지 이미지를 처리하며 연속 비디오 스트림은 처리하지 않습니다. 비디오는 1 FPS로 프레임을 추출해 하나씩 처리하십시오(Gemma 4 모델 카드는 비디오 입력을 프레임 시퀀스로 설명합니다).',
          '**VLM과 LLM에 같은 Ollama 인스턴스 사용:** Ollama는 Qwen3-VL을 비전 모델과 텍스트 모델로 함께 제공할 수 있어 메모리를 절약합니다.',
          '**일부 모델은 오디오를 직접 받을 수 있습니다:** Gemma 4 E4B 모델 카드(Hugging Face)에는 텍스트·이미지·오디오 입력이 적혀 있지만, Ollama 라이브러리의 gemma4 태그에는 텍스트와 이미지 입력만 적혀 있습니다(2026년 12월 23일에 읽음). PromptQuorum은 오디오 입력을 시험하지 않았으므로, 이 가이드는 음성에 whisper.cpp를 그대로 씁니다.',
          '**라이선스(2026년 12월 23일에 읽음; 이 가이드에 언급된 다른 구성 요소에는 각자의 라이선스가 있음):** whisper.cpp MIT(GitHub), Gemma 4 E4B Apache 2.0(Hugging Face 모델 카드), Qwen3 8B와 Qwen3-VL 8B Apache 2.0(Hugging Face 모델 카드), Piper GPL-3.0. 원래의 rhasspy/piper 저장소(MIT 라이선스)는 GitHub에서 보관 처리되었고, 개발은 OHF-Voice/piper1-gpl에서 이어지고 있습니다(최신 릴리스 v1.9.2, 2026년 12월 15일 게시). 이쪽은 GPL-3.0입니다. 비공개 소스 제품에 Piper를 넣기 전에 이 라이선스와 각 Piper 음성의 라이선스를 확인하십시오.',
        ],
      },
      whatIsMultimodal: {
        id: 'what-is-multimodal',
        title: '멀티모달 AI 파이프라인이란 무엇입니까?',
        content: '멀티모달 AI 시스템은 여러 종류의 입력(음성, 이미지, 텍스트)을 받아 여러 종류의 출력(텍스트, 음성)을 만듭니다. OpenAI 같은 클라우드 제공업체는 호스팅형 멀티모달 모델을 제공합니다. OpenAI의 가격 페이지(2026년 12월 23일에 읽음)에는 GPT-5.5 같은 텍스트 모델과 함께, 오디오와 이미지를 받는 별도의 실시간 모델이 나열되어 있습니다.',
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: '로컬 멀티모달 파이프라인은 각 모달리티(STT, 비전, LLM, TTS)를 처리하는 네 가지 특화 오픈소스 모델을 오케스트레이터로 연결하며, 인터넷이나 API 키 없이 완전 오프라인으로 실행됩니다.',
          },
          {
            type: 'plain-terms',
            text: '단일 AI가 모든 것을 처리하는 대신, 각 작업에 최적화된 별도 프로그램들이 있습니다: 음성 인식용 프로그램 하나, 이미지 이해용 프로그램 하나, 텍스트 응답 생성용 프로그램 하나, 음성 출력용 프로그램 하나 — 조율 레이어가 이들을 하나의 연결된 시스템처럼 보이게 만듭니다.',
          },
        ],
        items: [
          '**클라우드 방식(호스팅형 멀티모달 모델):** 제공업체가 운영하는 모델 하나가 한 번의 요청으로 여러 종류의 입력을 받습니다. 모달리티 간 추론은 모델 안에서 이루어지고, 데이터는 제공업체로 전송됩니다.',
          '**로컬 방식(이 가이드):** 모달리티마다 전문 모델을 따로 두고 오케스트레이터로 연결합니다. 더 모듈식이고 운영 비용이 낮을 수 있지만 "이음새"가 생깁니다. 비전 모델의 출력이 텍스트로 변환된 뒤에야 LLM에 전달됩니다.',
          '**로컬로 구축하는 이유:** 프라이버시(구성 요소가 외부로 보내지 않는 한 의료 이미지, 내부 문서, 기밀 스크린샷이 내 컴퓨터에 남음), 요청당 API 요금 없음, 모델 다운로드 후 오프라인 사용, 맞춤 설정(모든 구성 요소 교체 가능).',
          '**모듈식의 이점:** 구성 요소를 하나씩 따로 업그레이드할 수 있습니다. 더 나은 로컬 STT 모델이 나오면 STT 계층만, 더 나은 VLM이 나오면 비전 모델만 바꾸면 되고 나머지 파이프라인은 그대로입니다.',
        ],
      },
      costComparison: {
        id: 'cost-comparison',
        title: '비용: 로컬 파이프라인 vs 클라우드 API 가격',
        content: '로컬 파이프라인에는 토큰당 API 요금이 없고, 비용은 구입하는 하드웨어와 소비하는 전기입니다. 이득이 되는지는 쿼리량, 대신 쓸 클라우드 모델, 하드웨어 가격에 달려 있습니다.',
        snippetBlocks: [
          { type: 'one-sentence', text: '로컬 파이프라인에는 토큰당 API 요금이 없지만, OpenAI는 GPT-5.5를 입력 100만 토큰당 5.00달러, 출력 100만 토큰당 30.00달러로 표시합니다(2026년 12월 23일에 읽음). 입력 1,000토큰·출력 300토큰인 쿼리 3,000건이면 한 달에 약 42달러입니다.' },
        ],
        columns: ['항목', 'OpenAI 정가', '로컬'],
        rows: [
          { '항목': 'GPT-5.5 텍스트 토큰', 'OpenAI 정가': '입력 5.00달러 / 출력 30.00달러 (100만당)', '로컬': '토큰당 요금 없음' },
          { '항목': 'gpt-realtime-2.1 오디오', 'OpenAI 정가': '입력 32.00달러 / 출력 64.00달러 (100만당)', '로컬': 'whisper.cpp + Piper: 토큰당 요금 없음' },
          { '항목': 'gpt-realtime-2.1 이미지 입력', 'OpenAI 정가': '100만 토큰당 5.00달러', '로컬': '내 GPU의 VLM: 토큰당 요금 없음' },
          { '항목': '예시: 텍스트 쿼리 3,000건', 'OpenAI 정가': '월 약 42달러 (GPT-5.5)', '로컬': '하드웨어 + 전기' },
        ],
        note: '가격은 OpenAI 가격 페이지(2026년 12월 23일에 읽음)에 표시된 100만 토큰당 정가입니다(표준 등급, 짧은 컨텍스트). 예시는 하루 100건, 30일 동안, 쿼리마다 입력 1,000토큰·출력 300토큰을 가정합니다. 입력 300만 토큰 × 5.00달러에 출력 90만 토큰 × 30.00달러를 더하면 42달러입니다. 토큰 수는 PromptQuorum의 가정이며 측정값이 아닙니다. 오디오·이미지 토큰, 다른 제공업체, OpenAI의 더 새로운 모델은 가격이 다릅니다. PromptQuorum은 이 가이드를 위해 하드웨어 가격을 조사하지 않았습니다.',
      },
      architecture: {
        id: 'architecture',
        title: '아키텍처 개요',
        content:
          '로컬 멀티모달 파이프라인은 라우터-오케스트레이터 패턴을 사용합니다: 입력이 경계에서 유형별로 분류되고, 적절한 모델로 라우팅되며, 최종 응답 생성 전에 오케스트레이터가 출력을 결합합니다.',
        items: [
          '**입력 유형:** 마이크 오디오(음성), 카메라 또는 파일 이미지(비전), 키보드 텍스트(텍스트).',
          '**라우터 로직:** 경계에서 입력 유형을 감지합니다. 오디오 → STT 모델. 이미지 → VLM. 텍스트 → LLM 직접. 오디오와 이미지가 함께 도착하면 병렬로 처리하고 결합합니다.',
          '**모델 레지스트리:** 각 입력 유형이 적절한 모델을 호출하고 텍스트 설명/전사를 반환하는 핸들러 함수에 매핑됩니다.',
          '**오케스트레이터:** 모든 모델 출력을 수집하고, 텍스트 LLM을 위한 단일 프롬프트로 결합하고, LLM 응답을 얻어 음성 출력을 위한 TTS나 화면의 텍스트로 라우팅합니다.',
          '**출력 유형:** 음성 응답(Piper TTS), 화면 텍스트, 또는 다른 시스템과의 통합을 위한 구조화된 데이터(JSON).',
          '**병렬 처리:** STT와 VLM은 동시에 처리할 수 있습니다. 이미지에 대한 음성 질문이라면 둘을 병렬로 처리해, 대기 시간이 두 단계의 합이 아니라 더 느린 단계와 비슷해집니다.',
        ],
      },
      componentStack: {
        id: 'component-stack',
        title: '컴포넌트 스택',
        content: '표시된 모델 크기와 각 구성 요소의 역할을 담은 전체 스택입니다.',
        snippetBlocks: [
          { type: 'one-sentence', text: '2026년 12월 23일에 읽은 크기로 보면 모델을 나눈 스택의 합은 약 16 GB 이상입니다. Whisper large(3.9 GB) + Gemma 4 E4B(6.6–9.5 GB) + Qwen3 8B(5.2 GB)이며, Piper TTS는 CPU에서 실행됩니다.' },
          { type: 'plain-terms', text: 'Qwen3-VL 8B(6.2 GB)를 비전 모델과 텍스트 모델로 함께 쓰면 합을 약 10 GB로 줄일 수 있습니다. 사진과 대화를 한 모델에서 처리하고, 음성은 계속 Whisper가, 음성 출력은 Piper가 맡습니다.' },
        ],
        columns: ['계층', '도구', '모델', '표시 크기', '역할'],
        rows: [
          { '계층': 'STT', '도구': 'whisper.cpp', '모델': 'Whisper large-v3', '표시 크기': '3.9 GB', '역할': '음성 → 텍스트 전사' },
          { '계층': '비전', '도구': 'Ollama', '모델': 'Gemma 4 E4B', '표시 크기': '6.6–9.5 GB', '역할': '이미지 → 텍스트 설명' },
          { '계층': '추론', '도구': 'Ollama', '모델': 'Qwen3 8B Q4', '표시 크기': '5.2 GB', '역할': '텍스트 → 텍스트 응답' },
          { '계층': 'TTS', '도구': 'Piper', '모델': 'en_US-lessac-medium', '표시 크기': 'CPU만 사용', '역할': '텍스트 → 음성 출력' },
          { '계층': '합계(모델 분리)', '도구': '', '모델': '', '표시 크기': '~16 GB 이상', '역할': '전체 파이프라인' },
        ],
        note: '크기는 whisper.cpp README의 메모리 표와 Ollama 라이브러리의 다운로드 크기에서 가져왔으며 2026년 12월 23일에 읽었습니다. 제공처가 표시한 크기를 더한 값이며 측정한 VRAM이 아닙니다. PromptQuorum은 VRAM을 측정하지 않았습니다. Gemma 4 E4B의 범위(6.6–9.5 GB)는 Ollama가 gemma4:e4b 태그에 표시하는 범위이며, 합계의 하한에는 6.6 GB 빌드를 사용했습니다.',
        callouts: [
          { type: 'tip', text: 'Gemma 4 E4B와 Qwen3 8B를 따로 쓰는 대신 Qwen3-VL 8B를 쓰면 크기의 합을 약 10 GB로 줄일 수 있습니다. Qwen3-VL은 이미지 설명과 텍스트 추론을 한 모델에서 처리하므로 별도의 VLM이 필요 없습니다.' },
          { type: 'tip', text: '대체 VLM: [Qwen3-VL 8B](/ko/power-local-llm/local-vision-models-llava-ollama-2026)(Ollama 다운로드 6.2 GB). Qwen의 모델 카드에는 32개 언어 OCR이 적혀 있으니, 직접 가진 문서로 Gemma 4 E4B와 비교해 보십시오. 중국어, 일본어, 한국어 문서를 다룬다면 시험해 볼 만합니다.' },
        ],
      },
      hardwareTiers: {
        itemHeadings: true,
        id: 'hardware-tiers',
        title: '멀티모달을 위한 하드웨어 등급',
        content: '능력과 메모리 순으로 정렬한 다섯 가지 하드웨어 구성입니다. "실행 가능" 열에는 2026년 12월 23일에 읽은 모델 크기(빠른 사실 참조)를 적용했으며, PromptQuorum은 이 구성들을 시험하지 않았습니다.',
        columns: ['등급', 'GPU', 'RAM', '실행 가능'],
        rows: [
          { '등급': '입문', 'GPU': 'RTX 3060 12 GB', 'RAM': '16 GB', '실행 가능': 'Whisper small + Qwen3-VL 8B(약 7 GB)' },
          { '등급': '중급', 'GPU': 'RTX 4070 12 GB', 'RAM': '32 GB', '실행 가능': 'Whisper large + Qwen3-VL 8B(약 10 GB)' },
          { '등급': '고급', 'GPU': 'RTX 4090 24 GB', 'RAM': '64 GB', '실행 가능': '분리한 스택(약 16 GB 이상)' },
          { '등급': 'Apple 중급', 'GPU': 'M5 Pro', 'RAM': '48 GB 통합', '실행 가능': 'Whisper large + Qwen3-VL 8B + Qwen3 8B(약 15 GB)' },
          { '등급': 'Apple 고급', 'GPU': 'M5 Max', 'RAM': '128 GB 통합', '실행 가능': 'Whisper large + Gemma 4 31B + Qwen3 8B' },
        ],
        note: '크기는 whisper.cpp README의 메모리 표와 Ollama 라이브러리의 다운로드 크기(2026년 12월 23일에 읽음)에서 가져왔으며 측정한 VRAM이 아닙니다. 컨텍스트 메모리, 운영체제, 다른 앱은 별도입니다. “중급” 등급에서는 모델을 나눈 구성(Gemma 4 E4B + Qwen3 8B, 약 16 GB 이상)이 모델을 교체할 때만 가능하고, “고급” 등급에서는 Gemma 4 12B(다운로드 7.7–8.0 GB) + Qwen3 8B + Whisper large도 선택할 수 있습니다. “Apple 중급”에서는 macOS와 다른 앱도 메모리를 사용하며, “Apple 고급”의 Gemma 4 31B는 다운로드 19–20 GB로 표시된 크기로는 여유가 있습니다. Apple은 M5 Pro를 24·48·64 GB, M5 Max를 최대 128 GB 통합 메모리로 표시합니다(apple.com MacBook Pro 사양, 2026년 12월 23일에 읽음).',
        callouts: [
          { type: 'tip', text: '128 GB 통합 메모리의 M5 Max는 표시된 크기로 Whisper large(3.9 GB), Gemma 4 31B(다운로드 19–20 GB), Piper를 동시에 올릴 여유가 있습니다. PromptQuorum은 시험하지 않았습니다.' },
        ],
      },
      useCase1: {
        id: 'use-case-1',
        title: '사용 사례 1: 음성 제어 문서 분석기',
        content:
          '**문서 이미지에 대해 음성으로 질문하면 파이프라인이 음성을 전사하고, 문서를 시각적으로 처리한 후 답을 소리 내어 읽어줍니다.** 이것이 STT + VLM + LLM + TTS 결합의 주요 사용 사례입니다.',
        items: [
          '**예시:** 청구서를 촬영하고 "총 결제 금액과 납부 기한이 언제입니까?"라고 말합니다.',
          '**파이프라인:** Whisper가 질문을 전사 → 이미지를 Gemma 4 E4B 또는 Qwen3-VL로 전송 → VLM이 청구서 텍스트와 구조를 추출 → LLM이 질문과 VLM 출력을 결합 → Piper가 답변을 소리 내어 읽습니다.',
          '**프롬프트:** "다음은 이미지입니다: [VLM 설명]. 사용자의 질문: [전사]. 이미지 내용을 바탕으로 질문에 답하십시오."',
          '**후보 VLM:** 청구서와 문서 OCR에는 Qwen3-VL 8B 또는 Gemma 4 E4B. 직접 가진 청구서로 비교해 보십시오.',
          '**프라이버시 가치:** 진료 기록, 법률 문서, 재무제표를 내 컴퓨터에서 처리합니다. 데이터가 밖으로 나가는지는 사용하는 구성 요소와 설정에 달려 있으므로 네트워크 활동을 확인하십시오.',
        ],
      },
      useCase2: {
        id: 'use-case-2',
        title: '사용 사례 2: 시각적 Q&A 어시스턴트',
        content:
          '**카메라를 물체나 장면에 향하고 음성으로 질문하면 음성 응답을 받습니다.** 이 사용 사례는 음성 상호작용이 가능한 Google Lens처럼 동작하지만, 내 하드웨어에서 실행됩니다.',
        items: [
          '**활용:** 창고 재고(선반을 촬영하고 "SKU-4429는 몇 개 있습니까?"라고 질문), 현장 점검(기계 손상을 촬영하고 무엇이 보이는지 질문. AI의 답은 안전 평가가 아니므로 작동이 안전한지는 자격을 갖춘 사람이 판단), 접근성(시각 장애인을 위해 사물을 설명).',
          '**구현:** 카메라 프레임을 캡처하고(OpenCV `cv2.VideoCapture(0).read()`), JPEG로 저장한 뒤 Whisper 전사와 함께 VLM에 전달합니다.',
          '**후보 모델:** 일반적인 사물과 장면 이해에는 Gemma 4 E4B 또는 Qwen3-VL 8B.',
          '**지연:** RTX 4070에서 이미지 캡처 + VLM + LLM + TTS가 대략 3–6초(대략적 추정이며 PromptQuorum 측정 아님). 단순한 사물 식별에는 더 작은 VLM(Moondream 2)으로 줄일 수 있습니다.',
        ],
      },
      useCase3: {
        id: 'use-case-3',
        title: '사용 사례 3: 회의 전사 + 슬라이드 분석',
        content:
          '**회의 중 Whisper를 지속적으로 실행하여 전사를 구축하고, 주기적으로 슬라이드 스크린샷을 캡처하여 VLM으로 분석합니다. 마지막에 전사 + 슬라이드 내용을 결합하여 로컬 요약과 실행 항목을 생성합니다 — 어떤 구성 요소도 클라우드 서비스를 쓰지 않는 경우입니다.**',
        items: [
          '**STT:** 회의 중 직접 모은 오디오 조각에 faster-whisper를 실행합니다(transcribe 함수는 세그먼트를 제너레이터로 반환합니다). 세그먼트를 전사 버퍼에 쌓습니다.',
          '**비전:** 새 슬라이드가 나타날 때마다(화면 캡처 차이로 감지) 스크린샷을 찍어 Gemma 4 E4B에 설명을 맡깁니다.',
          '**결합:** 회의가 끝나면(또는 필요할 때) 전사와 슬라이드 설명을 Qwen3 8B에 전달합니다. "이 회의를 요약하고 할 일을 나열하십시오. 전사: [...]. 슬라이드 내용: [...]."',
          '**출력:** 소리 내어 읽는 요약(Piper TTS) + 로컬에 저장된 텍스트 파일.',
          '**GDPR 측면의 가치:** 설명한 대로 클라우드 구성 요소 없이 실행하면 회의 처리는 내 컴퓨터 안에서 이루어지며, 오디오·전사·슬라이드가 클라우드 서비스로 전송되지 않습니다. 법률·의료·기업 환경에서 GDPR 요건을 충족하는지는 여전히 법적 근거, 보관 정책, 기타 조치에 달려 있으니 컴플라이언스 팀과 상의하십시오. 회의에서 사람을 녹음하려면 현지 법에 따른 동의 또는 다른 법적 근거도 필요합니다.',
        ],
      },
      useCase4: {
        id: 'use-case-4',
        title: '사용 사례 4: 로컬 접근성 도구',
        content:
          '**로컬 멀티모달 파이프라인은 시각 또는 운동 장애가 있는 사용자를 위한 화면 읽기 도구 및 음성 제어 UI 어시스턴트 역할을 할 수 있습니다 — 오프라인으로 작동하므로, 어떤 구성 요소도 외부와 통신하지 않는 한 화면 내용이 클라우드 접근성 서비스로 전송되지 않습니다.**',
        items: [
          '**스크린 리더:** 2초마다 스크린샷 → Gemma 4 E4B가 화면 내용을 설명 → Piper가 소리 내어 읽습니다. 음성 명령(Whisper)을 더하면 다음에 무엇을 설명할지 지시할 수 있습니다.',
          '**음성 탐색:** Whisper가 음성 명령을 전사 → LLM이 의도를 해석 → pyautogui로 키보드와 마우스 동작을 실행합니다. 인터넷이 필요 없습니다.',
          '**프라이버시 이점:** 장애가 있는 분들은 의료 포털이나 금융 계정 같은 민감한 환경에서 접근성 도구를 자주 씁니다. 로컬 도구는 어떤 구성 요소도 네트워크 호출을 하지 않는 한 화면 내용을 내 컴퓨터에 둡니다(내 환경에서 확인하십시오).',
          '**연결이 제한된 환경에서의 사용:** 모델을 내려받은 뒤에는 인터넷 연결 없이 파이프라인을 실행할 수 있어 병원, 관공서, 인터넷이 제한된 지역에서 쓸모가 있을 수 있습니다.',
          '**접근성용 모델 선택:** 가벼운 화면 설명에는 Moondream 2(Ollama 다운로드 1.7 GB, 2K 토큰 컨텍스트 윈도), 더 풍부한 설명에는 Gemma 4 E4B(다운로드 6.6 GB). PromptQuorum은 속도를 측정하지 않았습니다.',
        ],
      },
      useCase5: {
        id: 'use-case-5',
        title: '사용 사례 5: 로컬 보안 카메라 분석',
        content:
          '**IP 카메라에서 프레임을 캡처하고, 로컬에서 움직임을 감지하여 움직임이 감지될 때만 VLM 분석을 트리거합니다 — 클라우드 카메라 서비스나 제3자 비디오 저장 없음.**',
        items: [
          '**프레임 캡처:** OpenCV로 RTSP를 통해 IP 카메라에서 5–10초마다 프레임을 가져옵니다(`cv2.VideoCapture("rtsp://camera-ip:554/stream")`). USB 카메라는 장치 인덱스 0을 사용합니다.',
          '**움직임 감지:** `cv2.absdiff()`로 연속 프레임의 차이를 계산하고, 움직임 임계값 아래의 프레임은 건너뜁니다. 정지된 빈 장면에서 VLM을 불필요하게 호출하지 않아도 됩니다.',
          '**VLM 분석:** 움직임이 감지되면 프레임을 VLM에 보냅니다. "무슨 일이 일어나고 있는지 설명하십시오. 사람이 있습니까? 무엇을 하고 있습니까?"',
          '**알림 출력:** 응답이 사람이나 이상 상황을 가리키면 로컬 데스크톱 알림과 Piper TTS 안내("현관에서 사람이 감지되었습니다")를 실행합니다. 클라우드 알림 서비스는 필요 없습니다.',
          '**프라이버시 이점:** Ring의 요금제 페이지(2026년 12월 23일에 읽음)에 따르면 초인종과 카메라의 모션 이벤트 영상은 클라우드에 최대 180일 저장되며, 그 기록을 보려면 Ring 구독이 필요합니다([ring.com](https://ring.com/protect-plans)). 이 구성은 영상을 내 하드웨어에 두며, 기본적으로 구독도 제3자 영상 저장도 없습니다. 공공장소, 이웃, 직원을 촬영하는 것은 불법일 수 있으므로(GDPR의 가정 내 예외는 대체로 해당하지 않음) 먼저 현지 법과 표지 규정을 확인하십시오.',
          '**VLM 선택:** 가벼운 프레임 설명에는 Moondream 2(Ollama 다운로드 1.7 GB), 더 풍부한 장면 설명에는 Gemma 4 E4B(다운로드 6.6 GB). PromptQuorum은 프레임당 속도를 측정하지 않았습니다.',
          '**하드웨어 참고:** Apple은 M6 탑재 Mac mini의 전력 소비를 유휴 4 W, 최대 70 W로 표시합니다(Apple 지원, 2026년 12월 23일에 읽음). PromptQuorum은 이 스택의 소비 전력을 측정하지 않았습니다.',
        ],
        callouts: [
          { type: 'warning', text: '이는 일반 정보이며 법률 자문이 아닙니다. 사람 녹음, 카메라, 음성·생체 데이터에 관한 규칙은 나라마다 다릅니다(예: EU의 GDPR, 일리노이주의 BIPA, 일본의 APPI, 중국의 PIPL, 한국의 PIPA). 현지의 녹음·개인정보 규칙을 확인하고 자격을 갖춘 변호사나 개인정보 보호책임자와 상의하십시오. 법적 근거 없이 비전 모델로 얼굴이나 목소리를 통해 특정 개인을 식별하지 마십시오(GDPR 제9조는 개인을 고유하게 식별하기 위해 처리되는 생체 데이터를 다룹니다).' },
        ],
      },
      orchestrator: {
        id: 'orchestrator',
        title: 'Python 오케스트레이터 구축',
        content: 'Python 비동기 오케스트레이터가 입력을 알맞은 모델로 보내고 출력을 결합합니다. asyncio를 쓰면 STT와 이미지 처리를 병렬로 실행할 수 있습니다. 명령은 2026년 12월 23일에 읽은 whisper.cpp와 Piper 문서를 따랐으며, PromptQuorum은 이 리뷰의 일환으로 이 스크립트를 실행하지 않았습니다. 이 스크립트는 사용 후 임시 녹음과 Piper 오디오 파일을 삭제합니다. 전사문을 기록한다면 직접 보관 규칙을 추가하십시오. 루프는 마이크를 5초 단위로 계속 녹음하므로, 실행하기 전에 주변 사람들에게 알리십시오.',
        codeBlock: `#!/usr/bin/env python3
"""Local multimodal orchestrator: voice + vision + text."""

import asyncio
import base64
import os
import re
import subprocess
import sys
import tempfile
import sounddevice as sd
import soundfile as sf
import numpy as np
import requests

OLLAMA_URL = "http://localhost:11434/api/generate"
WHISPER_BIN = "./whisper.cpp/build/bin/whisper-cli"
WHISPER_MODEL = "./whisper.cpp/models/ggml-small.bin"  # multilingual: ./models/download-ggml-model.sh small
WHISPER_LANG = "en"                # whisper-cli defaults to English; use "ko", "ja", "de" or "auto"
VISION_MODEL = "gemma4:e4b"        # or "qwen3-vl:8b" for combined VLM+LLM
TEXT_MODEL = "qwen3:8b"
PIPER_VOICE = "en_US-lessac-medium"  # python3 -m piper_tts.download_voices en_US-lessac-medium
SAMPLE_RATE = 16000

async def transcribe_audio(audio: np.ndarray) -> str:
    """Convert audio array to text using whisper.cpp (the temporary clip is deleted afterwards)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "clip.wav")
        sf.write(wav_path, audio, SAMPLE_RATE)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, lambda: subprocess.run(
            [WHISPER_BIN, "-m", WHISPER_MODEL, "-l", WHISPER_LANG, "-f", wav_path,
             "--no-timestamps", "--no-prints"],
            capture_output=True, text=True
        ))
    return result.stdout.strip()

async def describe_image(image_path: str) -> str:
    """Get text description of an image using local VLM via Ollama."""
    with open(image_path, "rb") as f:
        image_b64 = base64.b64encode(f.read()).decode("utf-8")
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={
            "model": VISION_MODEL,
            "prompt": "Describe the content of this image in detail, including any text visible.",
            "images": [image_b64],
            "stream": False,
        },
    ))
    return response.json()["response"]

async def reason(transcript: str, image_description: str | None = None) -> str:
    """Generate a response combining transcript and optional image description."""
    if image_description:
        prompt = (
            f"The user asked (via voice): {transcript}\\n\\n"
            f"The image shows: {image_description}\\n\\n"
            "Answer the question based on the image content. Be concise — 2-3 sentences. "
            "Reply in plain sentences without Markdown, because the answer is read aloud."
        )
    else:
        prompt = transcript
    # Note: /api/generate is for single-turn queries.
    # For multi-turn conversation with context, use
    # /api/chat with a messages array instead.
    # "think": False skips reasoning output on thinking-capable models such as qwen3;
    # remove it for models without thinking support.
    loop = asyncio.get_event_loop()
    response = await loop.run_in_executor(None, lambda: requests.post(
        OLLAMA_URL,
        json={"model": TEXT_MODEL, "prompt": prompt, "stream": False, "think": False},
    ))
    return response.json()["response"]

def clean_for_speech(text: str) -> str:
    """Remove Markdown marks that sound odd when read aloud."""
    text = re.sub(r"[*_#>\\x60]+", "", text)
    return re.sub(r"\\s+", " ", text).strip()

async def speak(text: str) -> None:
    """Convert text to speech using the Piper CLI (loads the voice on every call)."""
    with tempfile.TemporaryDirectory() as tmp:
        wav_path = os.path.join(tmp, "answer.wav")
        await asyncio.get_event_loop().run_in_executor(None, lambda: subprocess.run(
            [sys.executable, "-m", "piper_tts", "-m", PIPER_VOICE, "-f", wav_path,
             "--", clean_for_speech(text)],
            check=True
        ))
        data, sr = sf.read(wav_path)  # read into memory; the folder is deleted on exit
    sd.play(data, sr)
    sd.wait()

async def process_query(audio: np.ndarray, image_path: str | None = None) -> None:
    """Process a multimodal query: transcribe audio and optionally describe image in parallel."""
    if image_path:
        # Run STT and vision in parallel
        transcript, image_desc = await asyncio.gather(
            transcribe_audio(audio),
            describe_image(image_path),
        )
    else:
        transcript = await transcribe_audio(audio)
        image_desc = None

    if not transcript or len(transcript) < 3:
        return

    print(f"You: {transcript}")
    if image_desc:
        print(f"Image: {image_desc[:100]}...")

    response = await reason(transcript, image_desc)
    print(f"Assistant: {response}")
    await speak(response)

async def main():
    print("Multimodal assistant ready. Ctrl+C to stop.")
    while True:
        # Fixed 5-second window for simplicity; see Performance Optimization for silence detection.
        audio = sd.rec(int(5 * SAMPLE_RATE), samplerate=SAMPLE_RATE, channels=1, dtype="int16")
        sd.wait()
        await process_query(audio)  # Pass image_path="photo.jpg" for image queries

if __name__ == "__main__":
    asyncio.run(main())`,
        codeLanguage: 'python',
      },
      performance: {
        id: 'performance',
        title: '성능 최적화',
        content: '전체 멀티모달 스택의 지연을 줄이는 핵심 최적화입니다. 이 가이드의 시간 수치는 대략적 추정이며 PromptQuorum의 측정값이 아닙니다:',
        snippetBlocks: [
          { type: 'one-sentence', text: '가장 큰 최적화는 두 가지입니다. (1) 오디오와 이미지가 모두 있을 때 asyncio로 STT와 VLM을 병렬 실행하고, (2) LLM 출력을 문장 단위로 TTS에 스트리밍해 LLM이 끝나기 전에 오디오를 시작합니다.' },
          { type: 'plain-terms', text: '예시 수치(측정값 아님): 병렬화가 없으면 STT(0.5초) → VLM(3초) → LLM(1초) → TTS(0.1초)로 총 4.6초입니다. STT와 VLM을 병렬로 하면 max(STT, VLM)(3초) → LLM(1초) → TTS(0.1초)로 4.1초가 됩니다. 스트리밍 TTS를 더하면 사용자는 4.6초가 아닌 3.5초에 오디오를 듣습니다.' },
        ],
        items: [
          '**STT + VLM 병렬 실행:** `asyncio.gather(transcribe_audio(), describe_image())`로 둘을 동시에 실행합니다. 줄일 수 있는 시간은 더 짧은 단계의 소요 시간이 최대입니다.',
          '**모델을 로드된 상태로 유지:** Ollama는 기본적으로 마지막 요청 후 5분간 모델을 로드해 두며, keep_alive 요청 매개변수 또는 OLLAMA_KEEP_ALIVE 변수로 바꿀 수 있습니다(Ollama FAQ, 2026년 12월 23일에 읽음). 스트림 모드의 whisper.cpp는 로드된 상태로 유지됩니다. 쿼리 사이에 모델을 다시 로드하지 마십시오.',
          '**LLM → TTS 스트리밍:** 스트리밍되는 LLM 출력에서 문장 경계(`.`, `!`, `?`)를 감지합니다. LLM이 계속 생성하는 동안 완성된 문장을 Piper에 넘깁니다.',
          '**VRAM 관리:** VRAM이 빠듯하면 이미지 처리 후 keep_alive를 0으로 한 요청(또는 `ollama stop <모델>`)으로 VLM을 내린 다음 텍스트 LLM을 로드합니다(Ollama FAQ). 교체할 때마다 로드 지연이 생깁니다. 이를 위해 Ollama의 delete 엔드포인트를 쓰지 마십시오. 모델이 디스크에서 삭제됩니다.',
          '**Qwen3-VL을 VLM + LLM 겸용으로 사용:** 모델 전환 오버헤드가 없어집니다. 한 모델이 이미지 설명과 텍스트 추론을 맡습니다. Qwen의 모델 카드에는 "Text Understanding on par with pure LLMs"라고 적혀 있으니, 직접 쓰는 프롬프트로 Qwen3 8B와 비교해 보십시오.',
          '**Piper를 로드된 상태로 유지:** Piper 명령줄은 호출할 때마다 음성 모델을 로드하는데, Piper 문서는 이를 반복 사용에 느리다고 하며 HTTP 서버(python3 -m piper_tts.http_server -m en_US-lessac-medium, 포트 5000)를 권합니다. LLM이 생성하는 동안 완성된 문장을 그쪽으로 넘기십시오.',
          '**무음까지 녹음:** 고정된 녹음 구간은 문장을 자르거나 빈 시간을 더할 수 있습니다. 대신 신호가 잠시 조용해질 때까지 녹음하십시오. 예를 들어 ffmpeg의 silencedetect 필터나 음성 활동 감지 라이브러리를 쓰고, 전사가 비어 있으면 응답하지 마십시오.',
          '**언어 설정:** whisper-cli는 기본적으로 영어(-l en)입니다. -l ko, -l ja, -l de 또는 -l auto를 지정하고 다국어 모델 파일(ggml-small.bin, ggml-small.en.bin이 아님)을 쓰십시오. whisper-cli는 초기 프롬프트를 받는 --prompt도 지원하므로 전문 용어를 넣어 둘 수 있습니다. 답변 언어에 맞는 Piper 음성을 고르십시오.',
          '**말하기 전에 모델 출력 정리:** Markdown 기호는 소리 내어 읽으면 어색하므로, LLM에 평이한 문장으로 답하게 하고 남은 기호를 제거하십시오. Ollama는 사고형 모델의 추론을 별도 필드로 반환하며, think 매개변수를 false로 하면 사고 출력을 요청하지 않아 첫 음성이 나오기까지의 대기를 줄일 수 있습니다(Ollama 문서, 2026년 12월 23일에 읽음).',
        ],
      },
      limitations: {
        id: 'limitations',
        title: '한계',
        content: '**로컬 멀티모달 파이프라인은 GPT-5.5 같은 단일 최첨단 클라우드 모델이 아닙니다.** 차이를 알아 두면 우회 방법을 계획하기 쉽습니다.',
        items: [
          '**모달리티 이음새:** 비전 출력이 텍스트로 변환된 뒤에야 텍스트 LLM에 전달됩니다. LLM은 이미지 특징을 직접 추론할 수 없고 이미지의 텍스트 설명을 바탕으로 추론합니다. 미묘한 시각적 추론이 필요한 작업에서는 정보가 사라집니다.',
          '**실시간 비디오 미지원:** 여기서 쓰는 로컬 VLM은 단일 프레임을 처리하며 연속 비디오는 처리하지 않습니다. 비디오는 0.5–2 FPS로 프레임을 추출해 순서대로 처리하므로, "이 영상의 마지막 5초에 무슨 일이 있었는가"에는 답할 수 없습니다.',
          '**VLM 품질 격차:** 복잡한 인포그래픽, 손글씨, 모호한 장면, 폭넓은 세계 지식이 필요한 작업에서는 로컬 비전 모델(Gemma 4 E4B, Qwen3-VL 8B)이 대형 클라우드 모델보다 덜 정확할 수 있습니다. PromptQuorum은 벤치마크를 하지 않았으니 직접 가진 이미지로 시험하십시오.',
          '**VRAM 압박:** 모델을 나눠 한 GPU에서 동시에 실행하려면 메모리를 세심하게 관리해야 합니다. 모델을 나눈 스택(표시된 크기로 약 16 GB)은 12 GB GPU에 맞지 않으며, 맞지 않는 모델은 메모리 부족(OOM) 오류로 실패할 수 있습니다.',
          '**클라우드와의 지연 비교:** 로컬 파이프라인은 내 하드웨어에서 여러 모델 호출을 이어 붙이지만, 클라우드 API는 제공업체 서버에서 처리합니다. PromptQuorum은 어느 쪽도 벤치마크하지 않았으니 직접 입력으로 둘 다 측정하십시오.',
          '**일관성:** 로컬 모델은 이미지 설명과 LLM 응답 모두에서 환각을 일으킬 수 있으므로 중요한 출력은 확인하십시오.',
          '**신뢰할 수 없는 이미지·오디오 콘텐츠:** OWASP는 무해한 텍스트에 곁들인 이미지에 숨긴 지시, 즉 멀티모달 프롬프트 주입을 LLM01:2025 Prompt Injection에 포함합니다(2026년 12월 23일에 읽음). 사진이나 스크린샷 속 텍스트는 이미지 설명의 일부로 LLM에 도달하므로, 확인 단계 없이 거기서 나온 명령(예: 활용 사례 4의 pyautogui 동작)을 파이프라인이 실행하게 하지 마십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '완전히 기기 안에서 실행되는 GPT-4V 대안에는 무엇이 있습니까?',
            a: 'Ollama로 제공하는 오픈 웨이트 비전-언어 모델이 내 하드웨어에서 OpenAI GPT-4V를 대신할 수 있습니다. 8–12 GB GPU에서는 Qwen3-VL 8B(다운로드 6.2 GB, 256K 컨텍스트)와 Gemma 4 E4B(6.6–9.5 GB, 128K 컨텍스트), 24 GB 카드나 32 GB 이상 통합 메모리의 Apple Silicon에서는 Gemma 4 31B(19–20 GB)나 Qwen3-VL 32B(21 GB)입니다(크기는 Ollama 라이브러리, 2026년 12월 23일에 읽음). 이미지와 텍스트를 한 번의 요청으로 처리하며 클라우드 API가 관여하지 않습니다. 복잡한 인포그래픽, 손글씨, 폭넓은 세계 지식이 필요한 작업에서는 대형 클라우드 모델보다 정확도가 낮을 수 있으니 직접 가진 이미지로 시험하십시오. 음성 입출력을 더하려면 이 가이드대로 whisper.cpp와 Piper를 함께 쓰십시오.',
          },
          {
            q: '비전과 텍스트 추론에 모델 하나만 쓸 수 있습니까?',
            a: '예. Qwen3-VL 8B는 이미지 이해와 텍스트 추론을 한 모델에서 처리하므로 Gemma 4 E4B + Qwen3 8B를 따로 쓰는 구성이 필요 없습니다. 표시된 크기로는 합이 약 16 GB에서 약 10 GB(Whisper large 포함)로 줄고 Ollama API 호출도 하나 줄어듭니다. Qwen의 모델 카드에는 "Text Understanding on par with pure LLMs"라고 적혀 있습니다. PromptQuorum은 전용 Qwen3 8B와 비교하지 않았으니 직접 쓰는 프롬프트로 둘 다 시험하십시오.',
          },
          {
            q: '로컬 멀티모달 파이프라인에서 비디오 입력은 어떻게 처리합니까?',
            a: 'OpenCV(`cv2.VideoCapture`)로 비디오에서 프레임을 추출해 VLM으로 프레임마다 따로 처리합니다. 1분짜리 비디오를 1 FPS로 처리하면 60프레임이 되고, 프레임마다 2–5초가 걸린다면(대략적 추정이며 PromptQuorum 측정 아님) 전체 분석에 2–5분이 걸립니다. 실시간 감시라면 2–3초에 한 프레임만 처리하고 움직임 감지로 정지 프레임을 건너뜁니다. 이 방식은 단일 프레임을 보는 것이며, 프레임에 걸친 물체 추적이나 시간적 순서는 그것만으로는 다루지 못합니다.',
          },
          {
            q: '전체 멀티모달 스택에 필요한 최소 GPU VRAM은 얼마입니까?',
            a: '2026년 12월 23일에 읽은 크기를 합하면, 모든 모델을 동시에 로드하는 VRAM 공유 구성은 Whisper large(3.9 GB), Gemma 4 E4B(6.6–9.5 GB), Qwen3 8B(5.2 GB)로 컨텍스트 메모리를 제외하고 약 16 GB 이상입니다(9.5 GB 변형이면 약 19 GB). Qwen3-VL 8B(6.2 GB)가 VLM과 텍스트 LLM을 대신하면 Whisper large와 합쳐 약 10 GB, Whisper small이면 약 7 GB입니다. 12 GB GPU(RTX 4070)에는 겸용 방식이 맞고, 모델을 나눈 스택에는 24 GB GPU 또는 모델 교체가 필요합니다. 8 GB GPU에서는 더 작은 모델이나 더 강한 양자화를 쓰고, 이미지 쿼리와 텍스트 쿼리 사이에 모델을 교체하십시오. PromptQuorum은 VRAM을 측정하지 않았습니다.',
          },
          {
            q: '멀티모달 파이프라인이 PDF를 처리할 수 있습니까?',
            a: '직접은 안 됩니다. 로컬 VLM은 이미지를 받으며 PDF는 받지 않습니다. 먼저 pdf2image(`pip install pdf2image`) 또는 pypdfium2(`pip install pypdfium2`)로 PDF 페이지를 이미지로 변환하고, 각 페이지 이미지를 VLM에 따로 넘기십시오. 10쪽짜리 PDF라면 이미지 설명 10개가 나오고, 이를 한꺼번에 텍스트 LLM에 넘겨 종합 분석이나 요약을 합니다. 기본 PDF 지원보다 느리며 구조화된 문서에서는 잘 될 수 있으니, 결과를 원본 페이지와 대조하십시오.',
          },
          {
            q: '로컬 멀티모달 파이프라인은 의료나 법률 용도에서 GDPR을 준수합니까?',
            a: '실행 중 네트워크 트래픽이 없는 로컬 멀티모달 파이프라인은 데이터 전송 위험을 낮추지만, GDPR 준수 여부는 데이터 위치만이 아니라 법적 근거, 영향 평가, 보관 정책, 침해 대응 절차에 달려 있습니다. Wireshark로 파이프라인 프로세스가 외부로 패킷을 보내지 않는지 확인하십시오. 오케스트레이터가 대화 기록이나 이미지 파일을 저장한다면 그 저장소에는 엄격한 보관 및 접근 통제 요건이 적용됩니다. 휘발성 메모리 또는 보관 기간을 문서화한 암호화 로컬 저장소를 쓰십시오. 의료나 법률 용도에서는 법무 및 컴플라이언스 팀과 상의하십시오. 이는 일반 정보이며 법률 자문이 아닙니다. 거주 국가의 녹음 및 개인정보 규칙을 확인하십시오.',
          },
          {
            q: '멀티모달 파이프라인에 웹 검색을 추가할 수 있습니까?',
            a: '예. 다만 웹 검색은 쿼리 텍스트를 검색 서비스로 보내므로 파이프라인이 더 이상 완전한 오프라인이 아닙니다. 오케스트레이터와 텍스트 LLM 사이에 검색 단계를 두고, 원하는 검색 API나 로컬 RAG 시스템(AnythingLLM, PrivateGPT)으로 추론 단계 전에 컨텍스트를 가져옵니다. 그러면 LLM이 전사 + 이미지 설명 + 검색 결과를 합쳐 추론합니다. 검색에 걸리는 시간만큼 대기가 늘지만, 이미지 분석과 함께 최신 사건에 관한 질문에도 답할 수 있습니다.',
          },
          {
            q: '전체 멀티모달 스택을 24시간 가동하면 전기를 얼마나 씁니까?',
            a: 'PromptQuorum은 이 파이프라인을 측정하지 않았으므로, 아래는 2026년 12월 23일에 읽은 공개 수치에서 얻은 범위입니다. Apple 지원은 M6 탑재 Mac mini를 유휴 4 W, 최대 70 W로, M5 Pro 탑재 Mac mini(64 GB 구성)를 유휴 6 W, 최대 145 W로 표시합니다. NVIDIA는 GeForce RTX 4070의 총 그래픽 전력을 200 W, RTX 4090을 450 W로 표시합니다(그래픽 카드만). 미국 에너지정보청은 2026년 10월 주택용 평균 요금을 kWh당 18.64센트로 보고합니다(잠정). 730시간(한 달) 동안 유휴 4 W를 계속하면 약 0.54달러, 6 W는 약 0.82달러이고, 최대 소비를 계속하면 약 9.53달러(70 W), 19.73달러(145 W), 27.21달러(200 W), 61.23달러(450 W)입니다. 실제 소비는 이 범위 사이이며 파이프라인을 얼마나 자주 실행하는지에 달려 있습니다. 한국의 전기 요금은 미국 평균과 다릅니다.',
          },
          {
            q: '일본어, 한국어, 독일어 음성으로 파이프라인을 쓸 수 있습니까?',
            a: '예, 설정을 맞추면 됩니다. whisper-cli는 기본이 영어이므로 -l ja, -l ko, -l de(또는 -l auto)를 지정하고, .en 파일 대신 ggml-small.bin 같은 다국어 모델 파일을 쓰십시오(whisper.cpp 명령줄 소스, 2026년 12월 23일에 읽음). Piper의 음성 목록에는 ja_JP, ko_KR, de_DE 음성이 있으며, 예를 들면 ja_JP-hi_fi_captain-medium, ko_KR-kss-medium, de_DE-thorsten 음성입니다(Piper VOICES.md와 Hugging Face의 rhasspy/piper-voices 저장소, 2026년 12월 23일에 읽음). Qwen3-VL 8B 모델 카드에는 32개 언어 OCR이 적혀 있습니다. PromptQuorum은 이 언어들의 인식 정확도를 시험하지 않았으니 직접 녹음한 음성으로 시험해 보십시오.',
          },
          {
            q: 'Gemma 4는 오디오를 직접 받으니 Whisper를 건너뛸 수 있습니까?',
            a: 'Hugging Face의 Gemma 4 E4B 모델 카드에는 텍스트·이미지·오디오 입력과 텍스트 출력이 적혀 있지만, Ollama 라이브러리의 gemma4 태그에는 텍스트와 이미지 입력만 적혀 있습니다(둘 다 2026년 12월 23일에 읽음). 전자책 Edge AI Engineering(mjrovai.github.io, 2026년 12월 23일에 읽음)은 Raspberry Pi에서 Ollama가 아직 오디오 입력을 지원하지 않지만 llama.cpp는 지원한다고 밝힙니다. PromptQuorum은 오디오 입력을 시험하지 않았으니, Ollama를 런타임으로 쓴다면 음성 인식에는 whisper.cpp를 그대로 쓰십시오.',
          },
          {
            q: '부품을 직접 연결하지 않아도 되는 올인원 대안이 있습니까?',
            a: 'LocalAI가 한 예입니다. 저장소 README(MIT 라이선스, 2026년 12월 23일에 읽음)는 텍스트, 비전, 음성 인식, 음성 합성을 하나의 API로 다루며 80개가 넘는 백엔드를 지원한다고 설명합니다. 직접 설치하고 보안을 챙겨야 하는 별도 서버이며 PromptQuorum은 시험하지 않았습니다. 이 가이드의 오케스트레이터는 대신 whisper.cpp, Ollama, Piper를 직접 호출하므로 각 구성 요소를 교체할 수 있는 상태가 유지됩니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[GitHub의 whisper.cpp](https://github.com/ggml-org/whisper.cpp) — STT 구성 요소 소스, MIT 라이선스, 메모리 표(2026년 12월 23일에 읽음).',
          '[GitHub의 faster-whisper](https://github.com/SYSTRAN/faster-whisper) — 음성이 없는 구간을 건너뛰는 Silero VAD 필터를 갖춘 Python STT 대안(2026년 12월 23일에 읽음).',
          '[Ollama 라이브러리의 Gemma 4](https://ollama.com/library/gemma4) — 다운로드 크기와 컨텍스트 윈도(2026년 12월 23일에 읽음).',
          '[Hugging Face의 Gemma 4 E4B 모델 카드](https://huggingface.co/google/gemma-4-E4B-it) — 라이선스, 매개변수, 입력 유형.',
          '[Ollama 라이브러리의 Qwen3-VL](https://ollama.com/library/qwen3-vl)과 [Qwen3-VL 8B 모델 카드](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct) — 크기, 라이선스, OCR 언어.',
          '[Ollama 라이브러리의 Qwen3](https://ollama.com/library/qwen3)과 [Qwen3 8B 모델 카드](https://huggingface.co/Qwen/Qwen3-8B) — 크기, 라이선스, 사고 모드.',
          '[Ollama 문서](https://docs.ollama.com/faq) — keep_alive와 모델 언로드, [사고 모드](https://docs.ollama.com/capabilities/thinking).',
          '[GitHub의 Piper TTS(piper1-gpl)](https://github.com/OHF-Voice/piper1-gpl) — TTS 구성 요소, [명령줄](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md), [HTTP 서버](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_HTTP.md), [음성 목록](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/VOICES.md). 보관 처리된 원본 [rhasspy/piper](https://github.com/rhasspy/piper)는 MIT 라이선스입니다(2026년 12월 23일에 읽음).',
          '[GitHub의 Coqui TTS](https://github.com/coqui-ai/TTS) — 음성 클로닝을 지원하는 대체 TTS.',
          '[OpenAI API 가격](https://developers.openai.com/api/docs/pricing) — GPT-5.5와 실시간 모델의 정가(2026년 12월 23일에 읽음).',
          '[Apple 지원: Mac mini 전력 소비](https://support.apple.com/ko-kr/103253)와 [MacBook Pro 사양](https://www.apple.com/kr/macbook-pro/specs/) — 유휴·최대 전력, 메모리 옵션.',
          '[NVIDIA GeForce RTX 4070](https://www.nvidia.com/ko-kr/geforce/graphics-cards/40-series/rtx-4070-family/)과 [RTX 4090](https://www.nvidia.com/ko-kr/geforce/graphics-cards/40-series/rtx-4090/) — 총 그래픽 전력.',
          '[미국 에너지정보청: Electric Power Monthly](https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a) — 주택용 평균 전기 요금.',
          '[OWASP LLM01:2025 Prompt Injection](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) — 멀티모달 프롬프트 주입 위험.',
          '[Ring 보호 요금제](https://ring.com/protect-plans) — Ring이 모션 이벤트 영상을 저장하는 곳.',
          '[Edge AI Engineering: Audio and Vision AI Pipeline](https://mjrovai.github.io/EdgeML_Made_Ease_ebook/raspi/audio_pipeline/audio_pipeline.html) — Raspberry Pi의 음성·이미지 파이프라인. Ollama와 llama.cpp의 오디오 입력 지원 차이.',
          '[GitHub의 LocalAI](https://github.com/mudler/LocalAI) — 올인원 로컬 API 서버(MIT 라이선스).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 읽을거리',
        items: [
          '[로컬 음성 인식 2026: Whisper.cpp vs faster-whisper](/ko/power-local-llm/local-whisper-stt-comparison) — STT 컴포넌트 심층 분석.',
          '[로컬 비전 모델 2026: LLaVA, Llama 3.2 Vision, Ollama](/ko/power-local-llm/local-vision-models-llava-ollama-2026) — 비전 컴포넌트 심층 분석.',
          '[로컬 TTS 및 음성 클로닝 2026](/ko/power-local-llm/local-tts-voice-cloning-piper-coqui-xtts) — TTS 컴포넌트 심층 분석.',
          '[2026년 완전 오프라인 음성 어시스턴트 구축](/ko/power-local-llm/build-local-voice-assistant-2026) — 음성 전용 버전(더 간단, 비전 없이 음성 + LLM + TTS).',
          '[로컬 LLM 하드웨어 가이드](/ko/local-llms/local-llm-hardware-guide) — 다중 모델 파이프라인을 위한 하드웨어 선택.',
          '[LLM 양자화 설명](/ko/local-llms/llm-quantization-explained) — 양자화를 통해 제한된 VRAM에 여러 모델 맞추는 방법.',
          '[pyVideoTrans 리뷰](/ko/power-local-llm/pyvideotrans-review) — 음성 인식, 자막 번역, 텍스트 음성 변환, 영상 병합을 하나로 이은 기성 파이프라인으로, 로컬 또는 클라우드 엔진을 사용합니다. PromptQuorum은 테스트하지 않았습니다.',
        ],
      },
    },
  },

}
