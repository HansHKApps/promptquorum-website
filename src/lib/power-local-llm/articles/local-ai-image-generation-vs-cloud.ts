// Power Local LLM — Local AI Image Generation vs. Cloud: FLUX, SD 3.5, Qwen-Image vs Adobe Firefly & getimg.ai
// Slug: local-ai-image-generation-vs-cloud
// Category: Image & Video Generation
// Companion piece to: local-ai-video-generation-vs-cloud

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    affiliatePage: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-en.webp',
    title: 'Local AI Images Are Free. Cloud AI Images Are Instant. Your GPU Decides.',
    seoTitle: 'Local AI Image Generation 2026: FLUX vs SD 3.5 vs Cloud',
    intro:
      'Open image models now run comfortably on consumer GPUs — FLUX, Stable Diffusion 3.5, and Qwen-Image generate images locally with no subscription and no per-image cost. Cloud services trade that setup for a browser-based workflow with no hardware requirements. This guide compares the leading local model families on license terms, VRAM requirements, and real use cases, then walks through two cloud services worth paying for — with the license fine print and pricing most comparisons skip.',
    metaDescription:
      'Compare FLUX, SD 3.5, Qwen-Image and Z-Image Turbo on your own GPU with Adobe Firefly and getimg.ai in the cloud: VRAM, licenses and prices.',
    twitterDescription:
      'Local AI image generation 2026: FLUX, SD 3.5, Qwen-Image compared on license, VRAM, and quality — plus when a cloud service like Adobe Firefly is the better call.',
    audience:
      'Creators and developers deciding between running open-weights image generation models on their own GPU versus using a cloud service — covers hardware requirements, licensing fine print, and real use cases.',
    readTime: '10 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local AI image generation',
    targetKeywords: [
      'local ai image generation 2026',
      'flux vs stable diffusion vs qwen-image',
      'best open source image model 2026',
      'flux schnell vs flux dev license',
      'run ai image generation locally',
      'qwen-image vram requirements',
      'stable diffusion 3.5 license',
      'local image generation gpu',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-Image and FLUX.1 schnell (both Apache 2.0) are starting points for an 8GB+ GPU. Qwen-Image-2.1 carries a commercial limit in the license PromptQuorum read on 23 December 2026; FLUX dev and SD 3.5 carry limits in their published licenses. Without a GPU, a cloud service fits.**',
    quickAnswerTop: {
      en: {
        question: 'Should I generate AI images locally or use a cloud service?',
        answer:
          'Generate locally if you have an 8GB+ GPU and want unlimited $0 generations — Qwen-Image (Apache 2.0, strong text rendering) or FLUX.1 schnell (Apache 2.0, fast) are sensible starting points. Use a cloud service if you have no GPU, want a vendor whose training data is described as licensed (Adobe says this of Firefly), or want results in the next five minutes without any setup.',
        bullets: [
          'Under 8 GB VRAM → a cloud service is the practical choice, though images need far less hardware than video.',
          '8 GB VRAM → FLUX.1 schnell, Stable Diffusion 3.5, SDXL, or Qwen-Image (GGUF quantized) — most of the local menu already fits.',
          '12–16 GB VRAM → FLUX.1 dev and Kontext (non-commercial license), Qwen-Image at higher precision.',
          'Need commercial use above $1M revenue → check FLUX dev/Kontext\'s non-commercial license and SD 3.5\'s $1M cap before choosing; the Apache 2.0 texts of Qwen-Image and FLUX schnell set no revenue cap, but Qwen-Image-2.1 is limited to research or evaluation use.',
          'Need readable text inside the image → try Qwen-Image locally; its developers report strong text rendering.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Key Takeaways', anchor: '#key-takeaways' },
      { label: 'Why 2026 Is the Year Local Images Got Serious', anchor: '#market-context' },
      { label: 'The Local Door: Three Free Model Families', anchor: '#local-models' },
      { label: 'FLUX (Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL (Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image (Alibaba)', anchor: '#qwen-image' },
      { label: 'One to Watch: HiDream-O1 (Dev-2604)', anchor: '#one-to-watch' },
      { label: 'Newer Releases', anchor: '#newer-releases' },
      { label: 'The Hardware Gate', anchor: '#hardware-gate' },
      { label: 'The DIY Reality: What "Free" Asks of You', anchor: '#diy-reality' },
      { label: 'ComfyUI and Five Other Interfaces', anchor: '#interfaces' },
      { label: 'What AI Images Are Actually Good For', anchor: '#use-cases' },
      { label: 'The Cloud Door: Two Services Worth Considering', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: 'Break-Even Against a Subscription', anchor: '#volume-cost' },
      { label: 'Cloud or Local: Which Door Is Yours?', anchor: '#decision-guide' },
      { label: 'See Them in Action', anchor: '#video-roundup' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'The Verdict', anchor: '#verdict' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Related Reading', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Qwen-Image is a top-tier local image model under the permissive Apache 2.0 license, with strong text rendering.** The Apache 2.0 text sets no revenue cap. Qwen-Image-2.1 (September 2026) is different: its license, read on 23 December 2026, allows non-commercial use only.',
          '**FLUX\'s license is split by variant.** FLUX.1 schnell is Apache 2.0 (commercial use allowed under that license\'s conditions); FLUX.1/2 dev and Kontext use Black Forest Labs\' non-commercial license — using the model itself commercially needs a paid license, while the FLUX.1 [dev] license text allows commercial use of generated outputs under conditions.',
          '**Stable Diffusion 3.5 has the deepest local ecosystem** (LoRAs, ControlNets, tutorials) but its Community License caps free commercial use at $1M annual revenue.',
          '**8GB VRAM covers most of the local menu.** Images need far less hardware than video — a GPU that struggles with video generation handles most image models comfortably.',
          '**PromptQuorum has no affiliate relationship with any service in this article.** All links are plain reference links that earn no commission, whatever the merit of the service.',
          '**Privacy depends on the plan.** Ideogram\'s plans page, read on 23 December 2026, lists private generation with its paid Plus plan; local generation keeps your prompts and images on your machine by default.',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: 'Why 2026 Is the Year Local Images Got Serious',
        content:
          'Open image models have caught up — and in some categories, pulled ahead. HiDream-O1, an 8B model released under the MIT license in May 2026, has a Dev-2604 variant that, per its model card, debuted at #8 on the Artificial Analysis text-to-image arena (card claim, unconfirmed). Alibaba\'s Qwen-Image renders readable text inside images well. And the editing models — Qwen-Image-Edit, FLUX Kontext — now change objects, backgrounds, and text inside existing photos from a plain-language instruction, locally, for free.\n\nThe cloud side has its own 2026 story: the market consolidated around a few serious players, paid entry plans now start around $10 a month (Adobe Firefly Standard: $9.99 for 2,000 credits, read on 23 December 2026), and Adobe markets the licensed-content training data of Firefly to business users. Both doors are genuinely good. The question is which one fits you — and unlike video, the hardware bar for images is low enough that the local door is realistic for far more people.',
      },
      localModels: {
        id: 'local-models',
        title: 'The Local Door: Three Free Model Families',
        content:
          'All three run through ComfyUI (or a similar local interface) on your own machine. As with video generation: these are diffusion models, not LLMs — they don\'t run in Ollama.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen-Image is a strong all-around local image model in 2026 — Apache 2.0, strong text rendering — while FLUX wins on photorealism (with license caveats by variant) and Stable Diffusion 3.5 wins on ecosystem depth.' },
          { type: 'plain-terms', text: 'If you just want one answer: get an 8GB+ GPU and run Qwen-Image. It uses the permissive Apache 2.0 license and has strong text rendering.' },
        ],
        columns: ['Family', 'License', 'VRAM', 'Standout feature'],
        rows: [
          { 'Family': 'FLUX (Black Forest Labs)', 'License': 'Split — schnell is Apache 2.0, dev/Kontext are non-commercial without a paid license', 'VRAM': '8GB (schnell) to 24GB (FLUX.2 dev)', 'Standout feature': 'Photorealism benchmark; Kontext leads local editing' },
          { 'Family': 'Stable Diffusion 3.5 + SDXL (Stability AI)', 'License': 'Stability Community License — free under $1M revenue', 'VRAM': '8–12GB', 'Standout feature': 'Deepest local LoRA/ControlNet ecosystem' },
          { 'Family': 'Qwen-Image (Alibaba)', 'License': 'Apache 2.0 (Qwen-Image, -2512)', 'VRAM': '8GB (GGUF) to 24GB (full precision)', 'Standout feature': 'Strong readable text inside images' },
        ],
        note:
          'Only download any of these models from the official repositories linked below — third-party "free download" sites repackage models with who-knows-what inside.',
      },
      flux: {
        id: 'flux',
        title: 'FLUX (Black Forest Labs) — the photorealism benchmark, with license tiers',
        content:
          'The FLUX family is the default for serious local image work. FLUX.2 [dev] (32B) leads on photorealism and high resolution, combining up to 10 reference images while keeping character, product, and style consistent. FLUX.1 [schnell] generates quality images in 1–4 steps on just 8GB of VRAM. FLUX.1 Kontext is the local leader for editing existing images.\n\n**License — read this part carefully: the family is split.** FLUX.1 [schnell] is Apache 2.0, which allows commercial use under its license conditions. FLUX.1/2 [dev] and Kontext use Black Forest Labs\' non-commercial license — using the model itself in a commercial product or service requires a paid license from BFL. For FLUX.1 [dev], the license text (v1.1.1) separately allows generated outputs to be used for any purpose, including commercial, if you meet its conditions (content filtering or review, AI disclosure where the law requires it); read the FLUX.2 [dev] and Kontext licenses yourself. "Open weights" does not mean "commercially OK" here.\n\nHardware: 8GB (schnell), 12–16GB (dev/Kontext), 24GB (FLUX.2 dev, GGUF Q4).',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL (Stability AI) — the ecosystem play',
        content:
          'SD 3.5 (8B Large / 2.5B Medium) is no longer the quality leader, but it has something the others don\'t: the deepest ecosystem in local AI. Years of community LoRAs (small add-on files that teach the model a style, a character, or a product look), ControlNets, and tutorials mean that whatever you want to make, someone has already built the parts.\n\nHardware: 8–12GB depending on variant; SDXL runs happily on 8GB.\n\nLicense: Stability Community License — free for commercial use if your annual revenue is under $1M; above that you need an Enterprise License. Fine for freelancers and small businesses; a real constraint at scale.',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image (Alibaba) — Apache 2.0, strong at text rendering',
        content:
          'Alibaba open-sourced Qwen-Image (20B) in August 2025 under Apache 2.0, a permissive license whose text sets no revenue threshold or non-commercial clause. Its specialty is something most models still fail at: readable, correctly-spelled text inside the image, in multiple languages. Posters, signs, infographics and thumbnails with headlines are the uses its developers highlight.\n\nBonus: Qwen-Image-Edit performs precise, prompt-based edits on existing photos — change an object\'s color, swap a background, fix text — while preserving everything else.\n\nHardware: 8GB (GGUF quantized) to 24GB (full precision). License: Apache 2.0 — permissive; still read the license text before commercial use.\n\n**Not every Qwen-Image release uses Apache 2.0.** Qwen-Image-2.1 (released 20 September 2026) comes under the Qwen Research License Agreement. PromptQuorum read its LICENSE file on 23 December 2026: it defines non-commercial as research or evaluation purposes only and says commercial use needs a separate license requested from the licensor. Hugging Face tags Qwen-Image and Qwen-Image-2512 as Apache 2.0.',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: 'One to Watch: HiDream-O1 (Dev-2604)',
        content:
          'Released May 2026 under the MIT license — even more permissive than Apache 2.0 — HiDream-O1 (8B) has a Dev-2604 variant that, per its model card, debuted at #8 on the Artificial Analysis text-to-image arena. It\'s young, the ecosystem is thin, and long-term support is unproven (the ranking comes from the model card alone, read on 23 December 2026 — treat it as unconfirmed). But if the trajectory holds, this list gets rewritten within a year.',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: 'Newer Releases Worth Knowing (Qwen-Image-2.1, Z-Image Turbo, FLUX.2 [klein])',
        content: 'Five further releases are worth knowing. The facts below come from the official Hugging Face model cards and license files PromptQuorum read on 23 December 2026, and are developer-reported.',
        items: [
          '**Qwen-Image-2.1** — released 20 September 2026 according to its license file; its README describes 7B parameters in the visual generation component and up to 10 reference images. The Qwen Research License Agreement limits use to research or evaluation and points commercial use to a separate license request, so the Apache 2.0 terms of the original Qwen-Image do not carry over. [Model card](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0, 6B parameters; its model card describes 8 function evaluations, a fit within 16GB-VRAM consumer devices and bilingual (Chinese and English) text rendering. [Model card](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0, 4B parameters; Black Forest Labs says it runs in about 13GB of VRAM (RTX 3090/4070-class and above) and can generate in under a second on suitable hardware. The [klein] 9B variants use a non-commercial license. [Model card](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5.6B open weights under the FLUX Kommunity License v1.0 (non-commercial use, plus commercial output generation for qualifying users under US$5M gross annualized revenue; other uses need a commercial license). Its card reports 25–31GB of peak GPU memory in its test setup (B200, 1024×1024), so it is not an 8GB option. [Model card](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — the December 2025 update of Qwen-Image: same 20B size and Apache 2.0 license, with improved human realism, natural detail and text rendering according to its model card. [Model card](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          'These releases do not change the hardware table or the commercial-use rules above except where stated. Check each license before commercial use; this page is general information, not legal advice.',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: 'The Hardware Gate (Lower Than You Think)',
        content: [
          'If the companion video article scared you off local AI, this is the good-news table: images are simply a much lighter workload. A used RTX 3060 12GB (roughly $220–370 in recent eBay asking prices) covers the first two rows below. Compare that to video generation, where 24GB is the comfortable tier.',
          'Not sure where your hardware lands? These guides do the math: [VRAM Calculator](/local-llms/vram-calculator-local-llm) for exact requirements per model, [How Much VRAM Do You Need?](/local-llms/how-much-vram-local-llm) for charts across model sizes, [Best GPUs for Local AI](/local-llms/best-gpus-for-local-llms) and [Best Budget GPUs](/local-llms/best-budget-gpus-local-llm) for hardware picks, and [GPU vs CPU vs Apple Silicon](/local-llms/gpu-vs-cpu-vs-apple-silicon) for platform comparisons.',
        ],
        columns: ['Your GPU', 'What you can run'],
        rows: [
          { 'Your GPU': '8GB VRAM', 'What you can run': 'FLUX.1 schnell, SD 3.5, SDXL, Qwen-Image (GGUF) — most of the menu' },
          { 'Your GPU': '12–16GB VRAM', 'What you can run': 'FLUX.1 dev & Kontext, Qwen-Image at higher precision' },
          { 'Your GPU': '24GB+ VRAM', 'What you can run': 'The models above, plus FLUX.2 dev (GGUF Q4)' },
        ],
        note:
          'Rough hardware cost from eBay asking prices read on 20 November 2026 (secondary data, many listings accept offers): a used RTX 3060 12GB is listed at about $220–370. The eBay page could not be read again on 23 December 2026, so the figure is from the earlier read. GPU prices move — verify current pricing before buying.',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'The DIY Reality: What "Free" Asks of You',
        content:
          'Same honesty as the video article. Local image generation means:\n\n**The setup.** ComfyUI or a similar interface, model files in the right folders, the occasional dependency error. An evening, not a week — image setups are far simpler than video — but still your evening. Newer models need more than one file: ComfyUI\'s Flux example page, read on 23 December 2026, places the text encoders (t5xxl and clip_l) in models/text_encoders, the VAE in models/vae and the model in models/diffusion_models, and each model needs a matching workflow. Community checkpoints and LoRAs carry their own licenses, separate from the base model\'s.\n\n**The prompting.** No built-in prompt helper, no style presets, no content filter (full control — and full responsibility). You write the prompts yourself. PromptQuorum\'s guides on [system prompts vs. user prompts](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) and [prompt engineering for local models](/local-llms/prompt-engineering-for-local-models) cover the fundamentals that transfer directly.\n\n**The finishing.** Upscaling, face fixes, batch organization — separate tools and nodes you choose yourself. Want a consistent character across 30 images? That\'s LoRA training: doable, documented, but a project.',
        promptExamples: [
          { label: 'Weak (one-liner)', text: 'A cat' },
          { label: 'Structured (what image models need)', text: 'Studio portrait of a ginger cat in a tiny knitted scarf, soft window light from the left, shallow depth of field, 85mm lens look, warm autumn tones, high detail' },
        ],
        note:
          'Subject, style/medium, lighting, composition, mood — five ingredients, one sentence. Structuring prompts like this is exactly what PromptQuorum automates.',
      },
      interfaces: {
        id: 'interfaces',
        title: 'ComfyUI Is the Interface This Page Assumes; Five Others Are Worth Knowing',
        content:
          'A model file needs an interface to run in. PromptQuorum\'s directory covers these six; which models each one loads differs, so read the app\'s own documentation before downloading a model.',
        items: [
          '[ComfyUI](/power-local-llm/comfyui-review) — node-based interface for image-generation workflows (Windows, macOS, Linux).',
          '[Stable Diffusion WebUI Forge](/power-local-llm/stable-diffusion-forge-review) — optimized fork of the Stable Diffusion WebUI aimed at faster inference and lower VRAM use.',
          '[Fooocus](/power-local-llm/fooocus-review) — streamlined Stable Diffusion interface; its README, read on 23 December 2026, lists the project status as "Limited Long-Term Support (LTS) with Bug Fixes Only".',
          '[InvokeAI](/power-local-llm/invokeai-review) — image-generation interface for Windows, Linux and macOS under Apache 2.0.',
          '[Draw Things](/power-local-llm/draw-things-review) — local image generation on macOS and iOS (app is closed source; part of its code is published in a [GPL-3.0 community repository](https://github.com/drawthingsai/draw-things-community)).',
          '[DiffusionBee](/power-local-llm/diffusionbee-review) — one-click packaged Mac app for local Stable Diffusion.',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'What AI Images Are Actually Good For',
        content:
          'Before picking a door, know what you\'re walking through it for. The realistic use-case map:\n\n- **Content sites and blogs:** hero images, article illustrations, social preview cards.\n- **YouTube and social:** thumbnails, channel art, post graphics, ad creatives — including fast A/B variants.\n- **E-commerce and marketing:** product mockups, lifestyle scenes, seasonal variants of the same shot.\n- **Work materials:** presentation visuals, pitch-deck graphics, concept mockups.\n- **Creative projects:** book covers, concept art, mood boards, print-on-demand designs.\n- **Editing, not just creating:** with Qwen-Image-Edit or FLUX Kontext — swap backgrounds, remove objects, restyle product photos, fix text in graphics.\n\nTwo honest limits: AI images still struggle with exact brand consistency across large batches (local LoRAs help; cloud tools are catching up), and anything requiring real people, real products, or factual accuracy needs photography, not generation.\n\nOnce a checkpoint and LoRA combination is working well for stills, [AnimateDiff](/power-local-llm/animatediff-video-generation-guide) can turn that same visual style into a short animated loop without retraining anything — a lighter-weight path than a full native video model for stylized motion.',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: 'The Cloud Door: Two Services Worth Considering',
        content:
          'PromptQuorum picked Adobe Firefly and getimg.ai because they genuinely cover the two most common cloud needs: a no-setup service whose training data Adobe describes as licensed, and the easiest bridge from local to cloud. Midjourney and ChatGPT are also widely used for image generation, but neither fits either of those two specific needs as directly — Firefly and getimg.ai are the more useful picks for this comparison, not a default.',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — trained on licensed content, according to Adobe',
        content:
          'Adobe says Firefly is trained on Adobe Stock and openly licensed content to reduce copyright risk; PromptQuorum has not assessed that claim or Adobe\'s indemnity terms. Firefly integrates directly with Photoshop and the rest of Creative Cloud, so if you already work in Creative Cloud, this is the cloud door. Adobe\'s plans page, read on 23 December 2026, lists a Free plan with limited daily generations; the Standard plan is $9.99/month for 2,000 generative credits, Pro $19.99 for 4,000 and Pro Plus $49.99 for 10,000 (US prices; Adobe shows prices per country). Best for: professionals and agencies already working in Creative Cloud.',
        blockquote:
          '**Want to try a no-setup cloud option?** If you don\'t have a GPU or don\'t want to manage local models, try Adobe Firefly before committing to a local setup. [Try Adobe Firefly →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — the cloud version of the local models',
        content:
          'Here\'s the twist most comparisons miss: getimg.ai runs open models you\'d otherwise install locally (FLUX among them), alongside other models — 20+ in one interface — on its GPUs instead of yours. No setup, no VRAM math, commercial rights included on every plan. If the local door appeals to you but your hardware says no, this is the bridge. Its pricing page, read on 23 December 2026 from a German IP address, listed no free plan and showed Entry at €16 a month for 8,000 credits (Core €38 for 19,000, Plus €85 for 42,500, Ultra €210 for 107,500), billed monthly including tax; yearly billing is listed as 29% cheaper, and prices can differ by country. Best for: local-curious users without the GPU, and anyone who wants open-model variety without the ComfyUI learning curve.\n\n(Honorable mention: Ideogram, a cloud service aimed at text-in-image work. Its [plans page](https://docs.ideogram.ai/plans-and-billing/available-plans), read on 23 December 2026, says a new account starts with browsing access until you buy credits or subscribe (some eligible accounts get weekly free credits); Plus is $20 a month ($16 billed yearly) for 2,400 credits and includes private generation.)',
        blockquote:
          '**Want local models without owning the GPU?** getimg.ai gives you access to open models such as FLUX through the cloud, without a ComfyUI installation or VRAM requirements. [Try getimg.ai →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: 'Break-Even Against a Subscription Runs From About 11 to 37 Months',
        content:
          'The break-even depends on what you already own. PromptQuorum\'s arithmetic from the prices above: a used RTX 3060 12GB at about $220–370 (eBay asking prices read on 20 November 2026) equals about 22–37 months of Adobe Firefly Standard at $9.99 a month, or about 11–19 months of Ideogram Plus at $20 a month. The sum leaves out electricity, the rest of the PC and your setup time, and it assumes the subscription\'s monthly credits cover your volume: Adobe lists 2,000 credits on Standard, getimg.ai lists 8,000 on Entry at €16. Credits per image differ by model, so count your own images before comparing.',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: 'Cloud or Local: Which Door Is Yours?',
        content: 'The short version, mapped to common situations:',
        columns: ['Your situation', 'Recommendation'],
        rows: [
          { 'Your situation': 'No GPU, or under 8GB VRAM', 'Recommendation': 'Cloud: getimg.ai (open models, no setup) or Adobe Firefly Free plan to test' },
          { 'Your situation': 'Need images occasionally, zero setup tolerance', 'Recommendation': 'Cloud: Adobe Firefly (simplest) or getimg.ai (most model choice)' },
          { 'Your situation': 'Text inside images (posters, thumbnails)', 'Recommendation': 'Local: Qwen-Image' },
          { 'Your situation': 'Commercial product at scale', 'Recommendation': 'Local: Qwen-Image or FLUX schnell (Apache 2.0) — check SD 3.5\'s $1M cap and FLUX dev\'s non-commercial terms first' },
          { 'Your situation': 'Client work where clients ask about training data', 'Recommendation': 'Cloud: Adobe Firefly (training data described by Adobe as licensed)' },
          { 'Your situation': 'Client work, unreleased products, privacy-sensitive', 'Recommendation': 'Local — prompts and images stay on your machine by default' },
          { 'Your situation': '8GB+ GPU, high volume, $0 marginal cost', 'Recommendation': 'Local: schnell for speed, Qwen-Image for text, SD 3.5 for styles' },
          { 'Your situation': 'Consistent character/style across many images', 'Recommendation': 'Local with LoRAs (SD 3.5/SDXL ecosystem)' },
        ],
        blockquote:
          '**No GPU? Start with the cloud.** If you\'re still unsure, try Firefly\'s Free plan or use getimg.ai to experiment with open models without buying hardware. [Try Adobe Firefly →](https://firefly.adobe.com/) · [Try getimg.ai →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: 'See Them in Action',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — generated output from FLUX.2 dev running locally.',
          '[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE) — generated output showcasing Qwen-Image\'s text rendering.',
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — Qwen-Image-Edit and FLUX Kontext compared on real editing tasks.',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — the actual setup process, start to finish.',
        ],
        note:
          'These are third-party videos, not produced by PromptQuorum. Included for reference only — no endorsement of the channel or its other content is implied.',
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Can I generate AI images on 8GB of VRAM?',
            a: 'Yes — comfortably. FLUX.1 schnell, SD 3.5, SDXL, and quantized Qwen-Image all run on 8GB. Images are far lighter than video; this is the biggest difference from PromptQuorum\'s video comparison.',
          },
          {
            q: 'Which local image models allow commercial use under their license?',
            a: 'Per the Hugging Face model cards, Qwen-Image and FLUX.1 schnell are tagged Apache 2.0 and HiDream-O1 MIT. Read each license\'s conditions before commercial use.',
          },
          {
            q: 'Can I use Qwen-Image-2.1 commercially?',
            a: 'Not under the license PromptQuorum read on 23 December 2026: the Qwen Research License Agreement defines non-commercial as research or evaluation purposes only and requires a separate commercial license from the licensor. Hugging Face tags the earlier Qwen-Image and Qwen-Image-2512 as Apache 2.0.',
          },
          {
            q: 'Which cloud image tools have a free tier?',
            a: 'Adobe\'s plans page, read on 23 December 2026, lists a Free plan with limited daily generations. [Ideogram\'s documentation](https://docs.ideogram.ai/plans-and-billing/available-plans) says a new account starts with browsing access until you buy credits or subscribe (some eligible accounts get weekly free credits). getimg.ai\'s pricing page, read the same day, listed no free plan; paid plans started at €16 a month (read from a German IP address; prices can differ by country).',
          },
          {
            q: 'Can AI models put readable text inside images?',
            a: 'Yes — this was a major 2025–2026 unlock. Qwen-Image is the local option its developers highlight for multilingual text (including English and Chinese); cloud services such as Ideogram also target text-in-image work.',
          },
          {
            q: 'Are my cloud-generated images private?',
            a: 'Depends on the service and plan. Ideogram\'s plans page, read on 23 December 2026, lists private generation with its paid Plus plan. Check each service\'s current privacy terms before generating anything sensitive — local generation keeps your prompts and images on your machine by default; model downloads and some add-ons still use the network.',
          },
          {
            q: 'Can I edit my own photos with these tools?',
            a: 'Yes. Locally: Qwen-Image-Edit and FLUX Kontext change objects, backgrounds, colors, and text from plain-language instructions. In the cloud, Adobe Firefly\'s Generative Fill (inside Photoshop) and getimg.ai\'s editing endpoints do the same.',
          },
          {
            q: 'Do I need to know prompt engineering?',
            a: 'For cloud tools, not really — conversational instructions work. For local models, structured prompts (subject, style, lighting, composition) dramatically improve results; it\'s a learnable skill, not a talent.',
          },
          {
            q: 'Local or cloud for a small business?',
            a: 'It depends on your volume and on the GPU you already own. As an illustration, a used RTX 3060 12GB at about $220–370 (eBay asking prices read on 20 November 2026) equals roughly 22–37 months of Adobe Firefly Standard at $9.99 a month, or 11–19 months of Ideogram Plus at $20, before electricity and the rest of the PC. With no GPU and occasional use: cloud — Adobe Firefly if you work in Creative Cloud, getimg.ai if you want model variety. With high volume or client confidentiality needs, a used GPU and Qwen-Image can be worth considering.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'The Verdict',
        content:
          'Go local if you have (or will buy) an 8GB+ GPU, generate images regularly, and want privacy, zero marginal cost, and full creative control. Qwen-Image is a solid foundation — Apache 2.0, strong text rendering — with FLUX for photorealism (mind the license split by variant) and SD 3.5 for its deep style ecosystem.\n\nGo cloud if you want results in the next five minutes, generate occasionally, or have no GPU. Adobe says Firefly is trained on Adobe Stock and openly licensed content to reduce copyright risk; PromptQuorum has not assessed that claim or Adobe\'s indemnity terms. getimg.ai is the bridge for anyone who likes the idea of open models but not the idea of installing them.\n\nAnd if video is next on your list — that\'s a different hardware conversation. Read the companion piece: [Local AI Video Generation vs. Cloud](/power-local-llm/local-ai-video-generation-vs-cloud).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[FLUX.1 schnell on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — official model card and Apache 2.0 license.',
          '[FLUX.1 dev license](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — official non-commercial license terms.',
          '[FLUX.2 dev on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev) — official model card.',
          '[Stable Diffusion 3.5 Large on Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — official model card and Community License terms.',
          '[Qwen-Image on Hugging Face](https://huggingface.co/Qwen/Qwen-Image) — official model card and Apache 2.0 license.',
          '[Qwen-Image-Edit on Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) — official model card.',
          '[HiDream-O1 on Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — official model card and MIT license.',
          '[Adobe Firefly](https://firefly.adobe.com/) — official product page.',
          '[getimg.ai pricing](https://getimg.ai/pricing) — official plan and pricing details, read on 23 December 2026 (euro prices shown for a German IP address).',
          '[FLUX.2 [klein] 4B on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — official model card and Apache 2.0 license.',
          '[FLUX 3 Image Klein on Hugging Face](https://huggingface.co/black-forest-labs/flux-3-image-klein) — official model card and FLUX Kommunity License terms.',
          '[Qwen-Image-2512 on Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2512) — official model card.',
          '[Adobe Firefly plans](https://www.adobe.com/products/firefly/plans.html) — plan names, prices and the Free plan, read on 23 December 2026.',
          '[Ideogram plans and credits](https://docs.ideogram.ai/plans-and-billing/available-plans) — official plans page, read on 23 December 2026.',
          '[Qwen-Image-2.1 LICENSE on Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement, read on 23 December 2026.',
          '[Z-Image-Turbo on Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — official model card and Apache 2.0 license, read on 23 December 2026.',
          '[ComfyUI Flux examples](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — file names and folders for text encoders, VAE and model, read on 23 December 2026.',
          '[Fooocus on GitHub](https://github.com/lllyasviel/Fooocus) — README project status, read on 23 December 2026.',
          '[eBay: used RTX 3060 12GB listings](https://www.ebay.com/shop/rtx-3060-12gb) — asking prices read on 20 November 2026 (secondary data).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[AnimateDiff Guide 2026: Animate Any Stable Diffusion Model](/power-local-llm/animatediff-video-generation-guide) — a single-tool deep dive for turning the checkpoint you pick here into a short animated clip.',
          '[Local AI Video Generation vs. Cloud](/power-local-llm/local-ai-video-generation-vs-cloud) — the companion piece, same structure, for video instead of images.',
          '[VRAM Calculator for Local Models](/local-llms/vram-calculator-local-llm) — exact VRAM requirements per model and quantization.',
          '[How Much VRAM Do You Need?](/local-llms/how-much-vram-local-llm) — charts across model sizes from 7B to 70B.',
          '[Best GPUs for Local AI in 2026](/local-llms/best-gpus-for-local-llms) — hardware picks by budget tier.',
          '[Best Budget GPUs for Local AI](/local-llms/best-budget-gpus-local-llm) — entry-level hardware options.',
          '[GPU vs CPU vs Apple Silicon](/local-llms/gpu-vs-cpu-vs-apple-silicon) — platform comparison for local inference.',
          '[System Prompts vs. User Prompts](/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — prompt structuring fundamentals that transfer to image prompting.',
          '[Prompt Engineering for Local Models](/local-llms/prompt-engineering-for-local-models) — structured prompting techniques.',
          '[Modly Review](/power-local-llm/modly-review) — a desktop app that turns an image or a text prompt into a 3D mesh with downloadable AI models (licences vary by model) on your own GPU, a step beyond 2D image generation.',
        ],
      },
    },
  },
  ar: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-ar.webp',
    title: 'الصور بالذكاء الاصطناعي المحلي مجانية. الصور بالذكاء الاصطناعي السحابي فورية. معالج الرسوميات (GPU) لديك هو من يقرر.',
    seoTitle: 'الصور بالذكاء الاصطناعي محلياً 2026: FLUX والسحابة',
    intro:
      'أصبحت نماذج الصور مفتوحة الأوزان تعمل الآن بسلاسة على معالجات الرسوميات (GPU) الاستهلاكية — FLUX وStable Diffusion 3.5 وQwen-Image تولّد الصور محلياً دون اشتراك ودون تكلفة لكل صورة. أما الخدمات السحابية فتستبدل هذا الإعداد بسير عمل يعتمد على المتصفح وبلا أي متطلبات عتاد. يقارن هذا الدليل عائلات النماذج المحلية الرائدة من حيث شروط الترخيص ومتطلبات VRAM وحالات الاستخدام الفعلية، ثم يستعرض خدمتين سحابيتين تستحقان الدفع — مع تفاصيل الترخيص والتسعير الدقيقة التي تتجاهلها معظم المقارنات.',
    metaDescription:
      'يمكن تشغيل FLUX وSD 3.5 وQwen-Image وZ-Image Turbo على معالجك الرسومي، أو استخدام Adobe Firefly وgetimg.ai سحابياً. مقارنة VRAM والتراخيص والأسعار.',
    twitterDescription:
      'توليد الصور بالذكاء الاصطناعي محلياً 2026: مقارنة FLUX وSD 3.5 وQwen-Image من حيث الترخيص وVRAM والجودة — ومتى تكون خدمة سحابية مثل Adobe Firefly هي الخيار الأفضل.',
    audience:
      'للمبدعين والمطورين الذين يقررون بين تشغيل نماذج توليد الصور مفتوحة الأوزان على معالج الرسوميات (GPU) الخاص بهم أو استخدام خدمة سحابية — يغطي متطلبات العتاد، وتفاصيل الترخيص الدقيقة، وحالات الاستخدام الفعلية.',
    readTime: '10 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'توليد الصور بالذكاء الاصطناعي محلياً',
    targetKeywords: [
      'توليد الصور بالذكاء الاصطناعي محلياً 2026',
      'FLUX مقابل Stable Diffusion مقابل Qwen-Image',
      'أفضل نموذج صور مفتوح المصدر 2026',
      'ترخيص FLUX schnell مقابل FLUX dev',
      'تشغيل توليد صور الذكاء الاصطناعي محلياً',
      'متطلبات VRAM لـ Qwen-Image',
      'ترخيص Stable Diffusion 3.5',
      'معالج رسوميات لتوليد الصور محلياً',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**يصلح Qwen-Image وFLUX.1 schnell (كلاهما برخصة Apache 2.0) نقطة بداية لمعالج رسوميات بذاكرة 8 جيجابايت فأكثر. وتفرض Qwen-Image-2.1 قيداً تجارياً في الترخيص الذي قرأته PromptQuorum في 23 ديسمبر 2026، وتفرض FLUX dev وSD 3.5 قيوداً في تراخيصهما المنشورة. دون معالج رسوميات تناسب خدمة سحابية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يجب أن أولّد صور الذكاء الاصطناعي محلياً أم أستخدم خدمة سحابية؟',
        answer:
          'ولّد الصور محلياً إذا كنت تملك معالج رسوميات (GPU) بذاكرة 8 جيجابايت فأكثر وتريد توليداً غير محدود بتكلفة صفر — يُعد Qwen-Image (رخصة Apache 2.0، وعرض قوي للنصوص) أو FLUX.1 schnell (رخصة Apache 2.0، سريع) نقطتي بداية معقولتين. استخدم خدمة سحابية إذا لم يكن لديك معالج رسوميات، أو كنت تريد جهة تصف بيانات تدريبها بأنها مرخّصة (تقول Adobe ذلك عن Firefly)، أو تريد نتائج خلال الدقائق الخمس القادمة دون أي إعداد.',
        bullets: [
          'أقل من 8 جيجابايت VRAM ← الخدمة السحابية هي الخيار العملي، رغم أن الصور تتطلب عتاداً أقل بكثير من الفيديو.',
          '8 جيجابايت VRAM ← FLUX.1 schnell وStable Diffusion 3.5 وSDXL أو Qwen-Image (بصيغة GGUF مضغوطة) — معظم القائمة المحلية تعمل بالفعل.',
          '12–16 جيجابايت VRAM ← FLUX.1 dev وKontext (ترخيص غير تجاري)، وQwen-Image بدقة أعلى.',
          'إذا كنت بحاجة لاستخدام تجاري بإيرادات تتجاوز مليون دولار ← تحقق من ترخيص FLUX dev/Kontext غير التجاري وسقف مليون دولار في SD 3.5 قبل الاختيار؛ ولا يحدد نص Apache 2.0 في Qwen-Image وFLUX schnell سقف إيرادات، أما Qwen-Image-2.1 فللبحث والتقييم فقط.',
          'إذا كنت بحاجة إلى نص مقروء داخل الصورة ← جرّب Qwen-Image محلياً؛ ويفيد مطوّروه بقوة عرض النصوص.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'أبرز النقاط', anchor: '#key-takeaways' },
      { label: 'لماذا أصبح عام 2026 عام الصور المحلية الجاد', anchor: '#market-context' },
      { label: 'الباب المحلي: ثلاث عائلات نماذج مجانية', anchor: '#local-models' },
      { label: 'FLUX (من Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL (من Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image (من Alibaba)', anchor: '#qwen-image' },
      { label: 'نموذج للمتابعة: HiDream-O1 (Dev-2604)', anchor: '#one-to-watch' },
      { label: 'إصدارات حديثة', anchor: '#newer-releases' },
      { label: 'حاجز العتاد', anchor: '#hardware-gate' },
      { label: 'واقع الإعداد الذاتي: ما الذي تتطلبه كلمة "مجاني"', anchor: '#diy-reality' },
      { label: 'ComfyUI وخمس واجهات أخرى', anchor: '#interfaces' },
      { label: 'ما الذي تصلح له صور الذكاء الاصطناعي فعلياً', anchor: '#use-cases' },
      { label: 'الباب السحابي: خدمتان تستحقان الاعتبار', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: 'فترة الاسترداد مقارنة بالاشتراك', anchor: '#volume-cost' },
      { label: 'السحابة أم المحلي: أي باب يناسبك؟', anchor: '#decision-guide' },
      { label: 'شاهدها في العمل', anchor: '#video-roundup' },
      { label: 'الأسئلة الشائعة', anchor: '#faq' },
      { label: 'الخلاصة', anchor: '#verdict' },
      { label: 'المصادر', anchor: '#sources' },
      { label: 'مقالات ذات صلة', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**يُعد Qwen-Image نموذجاً محلياً برخصة Apache 2.0 مع عرض قوي للنصوص.** لا يحدد نص الرخصة سقف إيرادات. أما Qwen-Image-2.1 (سبتمبر 2026) فرخصته، كما قرأتها PromptQuorum في 23 ديسمبر 2026، للاستخدام غير التجاري فقط.',
          '**ترخيص FLUX منقسم حسب الإصدار.** FLUX.1 schnell برخصة Apache 2.0 (استخدام تجاري ضمن شروط الرخصة)؛ أما FLUX.1/2 dev وKontext فيستخدمان ترخيص Black Forest Labs غير التجاري — ويتطلب استخدام النموذج نفسه تجارياً ترخيصاً مدفوعاً، بينما يسمح نص ترخيص FLUX.1 [dev] باستخدام المخرجات المولَّدة تجارياً بشروط.',
          '**يمتلك Stable Diffusion 3.5 أعمق منظومة محلية** (LoRA وControlNet ودروس تعليمية) لكن رخصته المجتمعية تحدّ الاستخدام التجاري المجاني بسقف إيرادات سنوية قدره مليون دولار.',
          '**ذاكرة 8 جيجابايت VRAM تغطي معظم القائمة المحلية.** تحتاج الصور عتاداً أقل بكثير من الفيديو — فمعالج الرسوميات الذي يعاني مع توليد الفيديو يتعامل مع معظم نماذج الصور بسلاسة.',
          '**ليست لدى PromptQuorum أي علاقة تسويق بالعمولة مع أي خدمة واردة في هذا المقال.** جميع الروابط روابط مرجعية عادية لا تدرّ أي عمولة، بغض النظر عن جودة الخدمة.',
          '**تعتمد الخصوصية على الخطة.** تدرج صفحة خطط Ideogram (قُرئت في 23 ديسمبر 2026) التوليد الخاص ضمن خطة Plus المدفوعة؛ أما التوليد المحلي فيُبقي موجّهاتك وصورك على جهازك افتراضياً.',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: 'لماذا أصبح عام 2026 عام الصور المحلية الجاد',
        content:
          'لحقت نماذج الصور المفتوحة بالركب — بل تجاوزته في بعض الفئات. صدر HiDream-O1، وهو نموذج بحجم 8 مليار معامل برخصة MIT في مايو 2026، وله إصدار Dev-2604 ظهر، بحسب بطاقة النموذج، في المرتبة الثامنة في ساحة Artificial Analysis لتحويل النص إلى صورة (ادعاء من البطاقة، غير مؤكد). ويعرض Qwen-Image من Alibaba نصوصاً مقروءة داخل الصور بجودة جيدة. أما نماذج التحرير — Qwen-Image-Edit وFLUX Kontext — فتغيّر الآن الكائنات والخلفيات والنصوص داخل صور موجودة مسبقاً بناءً على تعليمات بلغة عادية، محلياً ومجاناً.\n\nللسحابة قصتها الخاصة في 2026: توحّد السوق حول عدد قليل من اللاعبين الجادين، وتبدأ خطط الدخول المدفوعة بنحو 10 دولارات شهرياً (Adobe Firefly القياسية: 2000 نقطة مقابل 9.99 دولار، قُرئت في 23 ديسمبر 2026)، وتسوّق Adobe بيانات تدريب Firefly المرخّصة لمستخدمي الأعمال. كلا البابين جيدان فعلاً. والسؤال هو أيهما يناسبك — وعلى عكس الفيديو، فإن حاجز العتاد للصور منخفض بما يكفي ليجعل الباب المحلي واقعياً لعدد أكبر بكثير من الأشخاص.',
      },
      localModels: {
        id: 'local-models',
        title: 'الباب المحلي: ثلاث عائلات نماذج مجانية',
        content:
          'تعمل النماذج الثلاثة جميعها عبر ComfyUI (أو واجهة محلية مشابهة) على جهازك الخاص. وكما هو الحال مع توليد الفيديو: هذه نماذج انتشار (diffusion)، وليست نماذج لغوية كبيرة (LLM) — فهي لا تعمل عبر Ollama.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'يُعد Qwen-Image نموذج صور محلياً قوياً ومتعدد الاستخدامات في 2026 — رخصة Apache 2.0، وعرض قوي للنصوص — بينما يتفوق FLUX في الواقعية الفوتوغرافية (مع تحفظات على الترخيص حسب الإصدار)، ويتفوق Stable Diffusion 3.5 في عمق المنظومة.' },
          { type: 'plain-terms', text: 'إن أردت إجابة واحدة فقط: احصل على معالج رسوميات (GPU) بذاكرة 8 جيجابايت فأكثر وشغّل Qwen-Image. فهو يعتمد رخصة Apache 2.0 المتساهلة، ويملك عرضاً قوياً للنصوص.' },
        ],
        columns: ['العائلة', 'الترخيص', 'VRAM', 'الميزة البارزة'],
        rows: [
          { 'العائلة': 'FLUX (من Black Forest Labs)', 'الترخيص': 'منقسم — schnell برخصة Apache 2.0، وdev/Kontext غير تجاريين دون ترخيص مدفوع', 'VRAM': '8 جيجابايت (schnell) إلى 24 جيجابايت (FLUX.2 dev)', 'الميزة البارزة': 'معيار في الواقعية الفوتوغرافية؛ Kontext يتصدر التحرير المحلي' },
          { 'العائلة': 'Stable Diffusion 3.5 + SDXL (من Stability AI)', 'الترخيص': 'رخصة Stability المجتمعية — مجانية تحت سقف مليون دولار من الإيرادات', 'VRAM': '8–12 جيجابايت', 'الميزة البارزة': 'أعمق منظومة محلية لـ LoRA وControlNet' },
          { 'العائلة': 'Qwen-Image (من Alibaba)', 'الترخيص': 'Apache 2.0 (Qwen-Image و-2512)', 'VRAM': '8 جيجابايت (GGUF) إلى 24 جيجابايت (دقة كاملة)', 'الميزة البارزة': 'عرض قوي للنصوص المقروءة داخل الصور' },
        ],
        note:
          'حمّل هذه النماذج فقط من المستودعات الرسمية المرتبطة أدناه — فمواقع "التحميل المجاني" التابعة لجهات خارجية تعيد تعبئة النماذج بمحتوى مجهول.',
      },
      flux: {
        id: 'flux',
        title: 'FLUX (من Black Forest Labs) — معيار الواقعية الفوتوغرافية، بمستويات ترخيص متعددة',
        content:
          'تُعد عائلة FLUX الخيار الافتراضي لأعمال الصور المحلية الجادة. يتصدر FLUX.2 [dev] (بحجم 32 مليار معامل) في الواقعية الفوتوغرافية والدقة العالية، إذ يجمع حتى 10 صور مرجعية مع الحفاظ على اتساق الشخصية والمنتج والنمط. يولّد FLUX.1 [schnell] صوراً عالية الجودة خلال 1-4 خطوات فقط باستخدام 8 جيجابايت من VRAM. أما FLUX.1 Kontext فهو الرائد المحلي في تحرير الصور الموجودة مسبقاً.\n\n**الترخيص — اقرأ هذا الجزء بعناية: العائلة منقسمة.** FLUX.1 [schnell] برخصة Apache 2.0 — تسمح بالاستخدام التجاري ضمن شروط الرخصة. أما FLUX.1/2 [dev] وKontext فيستخدمان ترخيص Black Forest Labs غير التجاري — ويتطلب استخدام النموذج نفسه في منتج أو خدمة تجارية ترخيصاً مدفوعاً من BFL. أما بالنسبة إلى FLUX.1 [dev] فيسمح نص الترخيص (v1.1.1) على حدة باستخدام المخرجات المولَّدة لأي غرض، بما في ذلك التجاري، إذا استوفيت شروطه (ترشيح المحتوى أو مراجعته، والإفصاح عن استخدام الذكاء الاصطناعي حيث يقتضي القانون ذلك)؛ اقرأ ترخيصي FLUX.2 [dev] وKontext بنفسك. "الأوزان المفتوحة" لا تعني هنا "مسموح تجارياً".\n\nالعتاد: 8 جيجابايت (schnell)، 12-16 جيجابايت (dev/Kontext)، 24 جيجابايت (FLUX.2 dev، بصيغة GGUF Q4).',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL (من Stability AI) — رهان المنظومة',
        content:
          'لم يعد SD 3.5 (بحجم 8 مليار معامل Large / 2.5 مليار معامل Medium) الرائد في الجودة، لكنه يملك ما يفتقر إليه الآخرون: أعمق منظومة في الذكاء الاصطناعي المحلي للصور. فسنوات من إضافات LoRA المجتمعية (ملفات إضافية صغيرة تُعلّم النموذج نمطاً أو شخصية أو مظهر منتج معيّن)، وControlNets، والدروس التعليمية، تعني أن أياً كان ما تريد صنعه، فقد قام أحدهم ببناء أجزائه مسبقاً.\n\nالعتاد: 8-12 جيجابايت حسب الإصدار؛ يعمل SDXL بسلاسة على 8 جيجابايت.\n\nالترخيص: رخصة Stability المجتمعية — مجانية للاستخدام التجاري إذا كانت إيراداتك السنوية أقل من مليون دولار؛ وفوق ذلك تحتاج إلى ترخيص للمؤسسات (Enterprise License). مناسبة للمستقلين والشركات الصغيرة؛ لكنها قيد حقيقي عند التوسع.',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image (من Alibaba) — برخصة Apache 2.0 وعرض قوي للنصوص',
        content:
          'أطلقت Alibaba نموذج Qwen-Image (بحجم 20 مليار معامل) كمفتوح المصدر في أغسطس 2025 برخصة Apache 2.0؛ ولا يتضمن نص الرخصة حداً للإيرادات ولا بنداً غير تجاري. وتكمن ميزته الخاصة في أمر ما زالت معظم النماذج تفشل فيه: عرض نصوص مقروءة وصحيحة الإملاء داخل الصورة، وبلغات متعددة. الملصقات واللافتات والرسوم البيانية والصور المصغرة ذات العناوين استخدامات يبرزها مطوّروه.\n\nإضافة إلى ذلك: يقوم Qwen-Image-Edit بإجراء تعديلات دقيقة قائمة على التعليمات النصية لصور موجودة مسبقاً — تغيير لون كائن، استبدال خلفية، تصحيح نص — مع الحفاظ على كل شيء آخر كما هو.\n\nالعتاد: 8 جيجابايت (بصيغة GGUF مضغوطة) إلى 24 جيجابايت (دقة كاملة). الترخيص: Apache 2.0؛ ومع ذلك اقرأ نص الترخيص قبل الاستخدام التجاري.\n\n**ليست كل إصدارات Qwen-Image برخصة Apache 2.0.** يخضع Qwen-Image-2.1، الصادر في 20 سبتمبر 2026، لـ Qwen Research License Agreement. قرأت PromptQuorum ملف LICENSE في 23 ديسمبر 2026: يعرّف «غير التجاري» بأنه لأغراض البحث أو التقييم فقط، ويتطلب الاستخدام التجاري ترخيصاً منفصلاً من الجهة المرخِّصة. يصنّف Hugging Face كلاً من Qwen-Image وQwen-Image-2512 برخصة Apache 2.0.',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: 'نموذج للمتابعة: HiDream-O1 (Dev-2604)',
        content:
          'صدر HiDream-O1 في مايو 2026 برخصة MIT — وهي أكثر تساهلاً حتى من Apache 2.0 — وهو بحجم 8 مليار معامل وله إصدار Dev-2604 ظهر، بحسب بطاقة النموذج، في المرتبة الثامنة في ساحة Artificial Analysis لتحويل النص إلى صورة. النموذج حديث، ومنظومته لا تزال ضئيلة، والدعم طويل الأمد غير مؤكد (هذا الترتيب مصدره بطاقة النموذج وحدها، قُرئت في 23 ديسمبر 2026 — فاعتبره غير مؤكد). لكن إن استمر هذا المسار، فسيُعاد كتابة هذه القائمة خلال عام.',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: 'إصدارات حديثة تستحق المعرفة (Qwen-Image-2.1 وZ-Image Turbo وFLUX.2 [klein])',
        content: 'هناك خمسة إصدارات أخرى تستحق المعرفة. تأتي المعلومات أدناه من بطاقات النماذج وملفات الترخيص الرسمية على Hugging Face التي قرأتها PromptQuorum في 23 ديسمبر 2026، وهي إفادات من المطوّرين.',
        items: [
          '**Qwen-Image-2.1** — صدر في 20 سبتمبر 2026 بحسب ملف الترخيص؛ ويصف README مكوّن التوليد البصري بـ 7B معلمة ودعم ما يصل إلى 10 صور مرجعية. يقصر Qwen Research License Agreement الاستخدام على البحث أو التقييم ويحيل الاستخدام التجاري إلى طلب ترخيص منفصل، فلا تنتقل شروط Apache 2.0 الخاصة بـ Qwen-Image الأصلي إليه. [بطاقة النموذج](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — رخصة Apache 2.0، بـ 6B معلمة؛ وتذكر بطاقته 8 تقييمات للدالة (function evaluations) وأجهزة استهلاكية بذاكرة 16GB VRAM وعرض نصوص ثنائي اللغة (الإنجليزية والصينية). [بطاقة النموذج](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — رخصة Apache 2.0، بـ 4B معلمة؛ وتذكر Black Forest Labs أنه يعمل بنحو 13GB من VRAM (فئة RTX 3090/4070 فأعلى) ويمكنه التوليد في أقل من ثانية على عتاد مناسب. وتستخدم إصدارات [klein] 9B رخصة غير تجارية. [بطاقة النموذج](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — أوزان مفتوحة بحجم 5.6B بموجب FLUX Kommunity License v1.0 (استخدام غير تجاري، إضافة إلى توليد المخرجات تجارياً للمستخدمين المؤهلين الذين تقل إيراداتهم الإجمالية السنوية عن 5 ملايين دولار أمريكي؛ وتتطلب الاستخدامات الأخرى رخصة تجارية). وتذكر بطاقته ذروة ذاكرة GPU بين 25 و31GB في بيئة اختبارها (B200، ‏1024×1024)، فليس خياراً بسعة 8GB. [بطاقة النموذج](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — تحديث ديسمبر 2025 لـ Qwen-Image: الحجم نفسه (20B) ورخصة Apache 2.0، مع واقعية أفضل للأشخاص وتفاصيل طبيعية أكثر وعرض أفضل للنصوص بحسب بطاقته. [بطاقة النموذج](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          'لا تغيّر هذه الإصدارات جدول العتاد ولا قواعد الاستخدام التجاري أعلاه إلا حيث ذُكر. راجع كل رخصة قبل الاستخدام التجاري؛ هذه الصفحة معلومات عامة وليست استشارة قانونية.',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: 'حاجز العتاد (أقل مما تظن)',
        content: [
          'إن كان مقال الفيديو المرافق قد نفّرك من الذكاء الاصطناعي المحلي، فهذا هو الجدول ذو الخبر السار: الصور ببساطة عبء عمل أخف بكثير. تغطي بطاقة RTX 3060 12GB مستعملة (بحسب أسعار العرض على eBay التي قُرئت في 20 نوفمبر 2026 نحو 220 إلى 370 دولاراً) الصفين الأولين أدناه. قارن ذلك بتوليد الفيديو، حيث تُعد 24 جيجابايت الفئة المريحة.',
          'لست متأكداً من مستوى عتادك؟ تقوم هذه الأدلة بالحسابات نيابة عنك: [حاسبة VRAM](/ar/local-llms/vram-calculator-local-llm) لمعرفة المتطلبات الدقيقة لكل نموذج، [ما مقدار VRAM الذي تحتاجه؟](/ar/local-llms/how-much-vram-local-llm) لجداول تغطي أحجام النماذج المختلفة، [أفضل معالجات رسوميات للذكاء الاصطناعي المحلي](/ar/local-llms/best-gpus-for-local-llms) و[أفضل معالجات رسوميات اقتصادية](/ar/local-llms/best-budget-gpus-local-llm) لاختيارات العتاد، و[معالج الرسوميات مقابل المعالج المركزي مقابل Apple Silicon](/ar/local-llms/gpu-vs-cpu-vs-apple-silicon) لمقارنة المنصات.',
        ],
        columns: ['معالج الرسوميات لديك', 'ما يمكنك تشغيله'],
        rows: [
          { 'معالج الرسوميات لديك': '8 جيجابايت VRAM', 'ما يمكنك تشغيله': 'FLUX.1 schnell وSD 3.5 وSDXL وQwen-Image (بصيغة GGUF) — معظم القائمة' },
          { 'معالج الرسوميات لديك': '12–16 جيجابايت VRAM', 'ما يمكنك تشغيله': 'FLUX.1 dev وKontext، وQwen-Image بدقة أعلى' },
          { 'معالج الرسوميات لديك': '24 جيجابايت VRAM فأكثر', 'ما يمكنك تشغيله': 'النماذج السابقة، إضافة إلى FLUX.2 dev (GGUF Q4)' },
        ],
        note:
          'تكلفة العتاد التقريبية بحسب أسعار العرض على eBay التي قُرئت في 20 نوفمبر 2026 (بيانات ثانوية): بطاقة RTX 3060 12GB مستعملة معروضة بنحو 220-370 دولاراً. تعذّرت إعادة قراءة صفحة eBay في 23 ديسمبر 2026، فالرقم من القراءة السابقة. أسعار معالجات الرسوميات تتغير باستمرار — تحقق من الأسعار الحالية قبل الشراء.',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'واقع الإعداد الذاتي: ما الذي تتطلبه كلمة "مجاني"',
        content:
          'نفس الصراحة الموجودة في مقال الفيديو. التوليد المحلي للصور يعني:\n\n**الإعداد.** ComfyUI أو واجهة مشابهة، ملفات النماذج في المجلدات الصحيحة، وأخطاء اعتمادية عرضية. أمسية واحدة لا أسبوع كامل — إعدادات الصور أبسط بكثير من الفيديو — لكنها تبقى أمسيتك. تحتاج النماذج الأحدث إلى أكثر من ملف واحد: تضع صفحة أمثلة Flux في ComfyUI (قُرئت في 23 ديسمبر 2026) مشفّري النص (t5xxl وclip_l) في models/text_encoders، وVAE في models/vae، والنموذج في models/diffusion_models، ويلزم سير عمل مطابق. أما نقاط الفحص وLoRA المجتمعية فلكلٍّ منها ترخيصه المستقل عن ترخيص النموذج الأساسي.\n\n**كتابة التعليمات (prompting).** لا مساعد مدمج للتعليمات، ولا أنماط جاهزة، ولا فلتر محتوى (تحكم كامل — ومسؤولية كاملة). تكتب التعليمات بنفسك. تغطي أدلة PromptQuorum حول [تعليمات النظام مقابل تعليمات المستخدم](/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) و[هندسة التعليمات للنماذج المحلية](/ar/local-llms/prompt-engineering-for-local-models) الأساسيات التي تنتقل مباشرة إلى هذا السياق.\n\n**اللمسات الأخيرة.** التكبير (upscaling)، إصلاح الوجوه، تنظيم الدفعات — أدوات ووحدات منفصلة تختارها بنفسك. تريد شخصية متسقة عبر 30 صورة؟ هذا تدريب LoRA: ممكن وموثّق، لكنه مشروع بحد ذاته.',
        promptExamples: [
          { label: 'ضعيف (سطر واحد)', text: 'A cat' },
          { label: 'منظم (ما تحتاجه نماذج الصور)', text: 'Studio portrait of a ginger cat in a tiny knitted scarf, soft window light from the left, shallow depth of field, 85mm lens look, warm autumn tones, high detail' },
        ],
        note:
          'الموضوع، النمط/الوسيط، الإضاءة، التكوين، المزاج — خمسة مكونات في جملة واحدة. بناء التعليمات بهذا الشكل هو بالضبط ما تؤتمته PromptQuorum.',
      },
      interfaces: {
        id: 'interfaces',
        title: 'ComfyUI وخمس واجهات أخرى تستحق المعرفة',
        content:
          'تحتاج ملفات النماذج إلى واجهة لتشغيلها. يغطي دليل PromptQuorum الواجهات الست التالية؛ وتختلف النماذج التي تحمّلها كل واجهة، فاقرأ وثائقها الرسمية قبل تنزيل نموذج.',
        items: [
          '[ComfyUI](/ar/power-local-llm/comfyui-review) — واجهة عقد (nodes) لسير عمل توليد الصور (Windows وmacOS وLinux).',
          '[Stable Diffusion WebUI Forge](/ar/power-local-llm/stable-diffusion-forge-review) — فرع محسَّن من Stable Diffusion WebUI يستهدف استنتاجاً أسرع واستهلاكاً أقل لـ VRAM.',
          '[Fooocus](/ar/power-local-llm/fooocus-review) — واجهة Stable Diffusion مبسّطة؛ يصنّف README الخاص بها (قُرئ في 23 ديسمبر 2026) حالة المشروع بعبارة "Limited Long-Term Support (LTS) with Bug Fixes Only".',
          '[InvokeAI](/ar/power-local-llm/invokeai-review) — واجهة توليد صور لأنظمة Windows وLinux وmacOS برخصة Apache 2.0.',
          '[Draw Things](/ar/power-local-llm/draw-things-review) — توليد صور محلي على macOS وiOS (التطبيق مغلق المصدر؛ وجزء من شيفرته منشور في [مستودع مجتمعي برخصة GPL-3.0](https://github.com/drawthingsai/draw-things-community)).',
          '[DiffusionBee](/ar/power-local-llm/diffusionbee-review) — تطبيق Mac مجمّع بنقرة واحدة لتشغيل Stable Diffusion محلياً.',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'ما الذي تصلح له صور الذكاء الاصطناعي فعلياً',
        content:
          'قبل اختيار أحد البابين، اعرف الغرض الذي تسلكه من أجله. خريطة حالات الاستخدام الواقعية:\n\n- **مواقع المحتوى والمدونات:** صور رئيسية، رسوم توضيحية للمقالات، بطاقات معاينة للشبكات الاجتماعية.\n- **يوتيوب والشبكات الاجتماعية:** الصور المصغرة، هوية القناة، رسوم المنشورات، تصاميم الإعلانات — بما في ذلك تنويعات سريعة لاختبار A/B.\n- **التجارة الإلكترونية والتسويق:** نماذج أولية للمنتجات، مشاهد نمط الحياة، تنويعات موسمية لنفس اللقطة.\n- **مواد العمل:** عناصر بصرية للعروض التقديمية، رسوم لعروض المستثمرين، نماذج مفاهيمية.\n- **المشاريع الإبداعية:** أغلفة الكتب، فن المفاهيم، لوحات الإلهام، تصاميم الطباعة عند الطلب.\n- **التحرير، لا الإنشاء فقط:** باستخدام Qwen-Image-Edit أو FLUX Kontext — استبدال الخلفيات، إزالة الكائنات، إعادة تصميم صور المنتجات، تصحيح النصوص في الرسوم.\n\nحدّان صريحان: لا تزال صور الذكاء الاصطناعي تعاني في تحقيق اتساق دقيق للعلامة التجارية عبر دفعات كبيرة (تساعد إضافات LoRA المحلية؛ والأدوات السحابية تلحق بالركب)، وأي أمر يتطلب أشخاصاً حقيقيين أو منتجات حقيقية أو دقة واقعية يحتاج إلى تصوير فوتوغرافي فعلي، لا توليداً. انظر أيضًا: [دليل AnimateDiff 2026](/ar/power-local-llm/animatediff-video-generation-guide).',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: 'الباب السحابي: خدمتان تستحقان الاعتبار',
        content:
          'اختارت PromptQuorum خدمتي Adobe Firefly وgetimg.ai لأنهما يغطيان فعلياً أكثر احتياجين سحابيين شيوعاً: خدمة بلا إعداد تصف Adobe بيانات تدريبها بأنها مرخّصة، وأسهل جسر من المحلي إلى السحابة. تُستخدم Midjourney وChatGPT أيضاً على نطاق واسع لتوليد الصور، لكن أياً منهما لا يناسب هذين الاحتياجين المحددين بنفس المباشرة — فـFirefly وgetimg.ai هما الخياران الأكثر فائدة لهذه المقارنة، لا خياراً افتراضياً.',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — بحسب Adobe مدرَّب على محتوى مرخّص',
        content:
          'تقول Adobe إن Firefly مدرَّب على Adobe Stock ومحتوى مرخّص علناً بهدف تقليل مخاطر حقوق النشر؛ ولم تقيّم PromptQuorum هذا الادعاء ولا شروط التعويض لدى Adobe. ويتكامل Firefly مباشرة مع Photoshop وبقية منتجات Creative Cloud، فإن كنت تعمل أصلاً داخل Creative Cloud فهذا هو الباب السحابي المناسب. تعرض صفحة خطط Adobe (قُرئت في 23 ديسمبر 2026) خطة Free بعدد محدود من عمليات التوليد يومياً؛ والخطة القياسية 9.99 دولاراً شهرياً مقابل 2000 نقطة إنشاء، وPro بـ 19.99 دولاراً مقابل 4000 نقطة، وPro Plus بـ 49.99 دولاراً مقابل 10000 نقطة (أسعار الولايات المتحدة؛ تعرض Adobe الأسعار حسب البلد). الأنسب لـ: المحترفين والوكالات الذين يعملون أصلاً داخل Creative Cloud.',
        blockquote:
          '**تريد تجربة خيار سحابي بلا إعداد؟** إذا لم يكن لديك معالج رسوميات أو لا تريد إدارة نماذج محلية، جرّب Adobe Firefly قبل الالتزام بإعداد محلي. [جرّب Adobe Firefly ←](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — النسخة السحابية من النماذج المحلية',
        content:
          'وإليك المفاجأة التي تغفل عنها معظم المقارنات: يشغّل getimg.ai نماذج مفتوحة كنت ستثبّتها محلياً (ومنها FLUX) إلى جانب نماذج أخرى — أكثر من 20 نموذجاً في واجهة واحدة — لكن على معالجاته لا معالجك. لا إعداد، لا حسابات VRAM، وحقوق تجارية مضمّنة في كل خطة. إذا كان الباب المحلي يجذبك لكن عتادك يرفض، فهذا هو الجسر. لا تعرض صفحة أسعار getimg.ai (قُرئت في 23 ديسمبر 2026 من عنوان IP ألماني) خطة مجانية؛ تبدأ خطة Entry من 16 يورو شهرياً مقابل 8000 نقطة (Core بـ 38 يورو مقابل 19000، وPlus بـ 85 يورو مقابل 42500، وUltra بـ 210 يورو مقابل 107500)، بفوترة شهرية شاملة الضريبة؛ وتذكر الصفحة أن الفوترة السنوية أرخص بنسبة 29%، وقد تختلف الأسعار حسب البلد. الأنسب لـ: الفضوليين حيال الحل المحلي دون امتلاك معالج رسوميات، وكل من يريد تنوع النماذج المفتوحة دون منحنى تعلّم ComfyUI.\n\n(إشارة تستحق الذكر: Ideogram، خدمة سحابية تركّز على النصوص داخل الصور. تذكر [صفحة خططها](https://docs.ideogram.ai/plans-and-billing/available-plans) (قُرئت في 23 ديسمبر 2026) أن الحسابات الجديدة تتصفح فقط إلى أن تشتري نقاطاً أو تشترك (وبعض الحسابات المؤهلة تحصل على نقاط مجانية أسبوعية)؛ وخطة Plus بـ 20 دولاراً شهرياً (16 دولاراً بالفوترة السنوية) مقابل 2400 نقطة وتشمل التوليد الخاص.)',
        blockquote:
          '**تريد النماذج المحلية دون امتلاك معالج رسوميات؟** يمنحك getimg.ai الوصول إلى نماذج مفتوحة مثل FLUX عبر السحابة، دون تثبيت ComfyUI أو متطلبات VRAM. [جرّب getimg.ai ←](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: 'فترة الاسترداد مقارنة بالاشتراك: نحو 11 إلى 37 شهراً',
        content:
          'تتوقف فترة الاسترداد على العتاد الذي تملكه أصلاً. حساب PromptQuorum بالأسعار أعلاه: بطاقة RTX 3060 12GB مستعملة بنحو 220–370 دولاراً (أسعار عرض eBay، قُرئت في 20 نوفمبر 2026) تعادل نحو 22–37 شهراً من خطة Adobe Firefly القياسية (9.99 دولاراً شهرياً)، أو نحو 11–19 شهراً من Ideogram Plus (20 دولاراً شهرياً). لا يشمل الحساب الكهرباء وبقية الحاسوب ووقت الإعداد، ويفترض أن نقاط الاشتراك الشهرية تكفي حجمك: تذكر Adobe 2000 نقطة للخطة القياسية، وتذكر getimg.ai 8000 نقطة لخطة Entry بـ 16 يورو شهرياً. يختلف عدد النقاط المستهلكة لكل صورة بين النماذج، فاحسب حجم توليدك قبل المقارنة.',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: 'السحابة أم المحلي: أي باب يناسبك؟',
        content: 'النسخة المختصرة، مرتبطة بحالات شائعة:',
        columns: ['وضعك', 'التوصية'],
        rows: [
          { 'وضعك': 'بلا معالج رسوميات، أو أقل من 8 جيجابايت VRAM', 'التوصية': 'السحابة: getimg.ai (نماذج مفتوحة، بلا إعداد) أو خطة Free في Adobe Firefly للاختبار' },
          { 'وضعك': 'تحتاج صوراً بين الحين والآخر، ولا تحتمل أي إعداد', 'التوصية': 'السحابة: Adobe Firefly (الأبسط) أو getimg.ai (أكبر تنوع في النماذج)' },
          { 'وضعك': 'نص داخل الصور (ملصقات، صور مصغرة)', 'التوصية': 'محلياً: Qwen-Image' },
          { 'وضعك': 'منتج تجاري على نطاق واسع', 'التوصية': 'محلياً: Qwen-Image أو FLUX schnell (رخصة Apache 2.0) — تحقق أولاً من سقف مليون دولار في SD 3.5 وشروط FLUX dev غير التجارية' },
          { 'وضعك': 'عمل عملاء يسألون فيه عن بيانات التدريب', 'التوصية': 'السحابة: Adobe Firefly (بيانات تدريب تصفها Adobe بأنها مرخّصة)' },
          { 'وضعك': 'عمل عملاء، منتجات لم تُطلق بعد، حساسية خصوصية', 'التوصية': 'محلياً — تبقى الموجّهات والصور على جهازك افتراضياً' },
          { 'وضعك': 'معالج رسوميات 8 جيجابايت فأكثر، حجم كبير، تكلفة هامشية صفر', 'التوصية': 'محلياً: schnell للسرعة، Qwen-Image للنصوص، SD 3.5 للأنماط' },
          { 'وضعك': 'اتساق شخصية/نمط عبر صور كثيرة', 'التوصية': 'محلياً باستخدام LoRA (منظومة SD 3.5/SDXL)' },
        ],
        blockquote:
          '**بلا معالج رسوميات؟ ابدأ بالسحابة.** إذا كنت لا تزال متردداً، جرّب خطة Free في Firefly أو استخدم getimg.ai لتجربة النماذج المفتوحة دون شراء عتاد. [جرّب Adobe Firefly ←](https://firefly.adobe.com/) · [جرّب getimg.ai ←](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: 'شاهدها في العمل',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — مخرجات مُولَّدة من FLUX.2 dev يعمل محلياً.',
          '[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE) — مخرجات مُولَّدة تُظهر قدرة Qwen-Image على عرض النصوص.',
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — مقارنة بين Qwen-Image-Edit وFLUX Kontext في مهام تحرير حقيقية.',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — عملية الإعداد الفعلية من البداية إلى النهاية.',
        ],
        note:
          'هذه مقاطع فيديو من جهات خارجية، وليست من إنتاج PromptQuorum. مُدرجة للرجوع إليها فقط — لا يُقصد بها أي تأييد للقناة أو محتواها الآخر.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يمكنني توليد صور بالذكاء الاصطناعي بذاكرة 8 جيجابايت VRAM؟',
            a: 'نعم — بسلاسة. يعمل FLUX.1 schnell وSD 3.5 وSDXL وQwen-Image المضغوط جميعها على 8 جيجابايت. الصور أخف بكثير من الفيديو؛ وهذا هو الفارق الأكبر عن مقارنة PromptQuorum للفيديو.',
          },
          {
            q: 'أي نماذج الصور المحلية تتيح الاستخدام التجاري بحسب ترخيصها؟',
            a: 'بحسب بطاقات النماذج على Hugging Face، يحمل Qwen-Image وFLUX.1 schnell وسم Apache 2.0، ويحمل HiDream-O1 وسم MIT. اقرأ شروط كل ترخيص قبل الاستخدام التجاري.',
          },
          {
            q: 'هل يمكن استخدام Qwen-Image-2.1 تجارياً؟',
            a: 'بحسب الترخيص الذي قرأته PromptQuorum في 23 ديسمبر 2026: لا. يعرّف Qwen Research License Agreement «غير التجاري» بأنه لأغراض البحث أو التقييم فقط، ويتطلب الاستخدام التجاري ترخيصاً منفصلاً من الجهة المرخِّصة. يصنّف Hugging Face كلاً من Qwen-Image وQwen-Image-2512 السابقين برخصة Apache 2.0.',
          },
          {
            q: 'ما هي أدوات الصور السحابية التي تملك فئة مجانية؟',
            a: 'تعرض صفحة خطط Adobe (قُرئت في 23 ديسمبر 2026) خطة Free بعدد محدود من عمليات التوليد يومياً. تذكر [وثائق Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) أن الحسابات الجديدة تتصفح فقط إلى أن تشتري نقاطاً أو تشترك (وبعض الحسابات المؤهلة تحصل على نقاط مجانية أسبوعية). ولا تعرض صفحة أسعار getimg.ai (قُرئت في اليوم نفسه) خطة مجانية؛ تبدأ الخطط المدفوعة من 16 يورو شهرياً (من عنوان IP ألماني، وقد تختلف الأسعار حسب البلد).',
          },
          {
            q: 'هل يمكن لنماذج الذكاء الاصطناعي وضع نص مقروء داخل الصور؟',
            a: 'نعم — كان هذا إنجازاً رئيسياً في 2025-2026. يُعد Qwen-Image الخيار المحلي الذي يبرزه مطوّروه للنصوص متعددة اللغات (بما فيها الإنجليزية والصينية)؛ كما تستهدف خدمات سحابية مثل Ideogram النصوص داخل الصور.',
          },
          {
            q: 'هل صوري المُولّدة عبر السحابة خاصة؟',
            a: 'يعتمد على الخدمة والخطة. تدرج صفحة خطط Ideogram (قُرئت في 23 ديسمبر 2026) التوليد الخاص ضمن خطة Plus المدفوعة. تحقق من شروط الخصوصية الحالية لكل خدمة قبل توليد أي شيء حساس — التوليد المحلي يُبقي موجّهاتك وصورك على جهازك افتراضياً؛ أما تنزيلات النماذج وبعض الإضافات فتواصل استخدام الشبكة.',
          },
          {
            q: 'هل يمكنني تحرير صوري الخاصة بهذه الأدوات؟',
            a: 'نعم. محلياً: يغيّر Qwen-Image-Edit وFLUX Kontext الكائنات والخلفيات والألوان والنصوص بناءً على تعليمات بلغة عادية. وفي السحابة، تؤدي ميزة Generative Fill في Adobe Firefly (داخل Photoshop) ونقاط تحرير getimg.ai نفس المهمة.',
          },
          {
            q: 'هل أحتاج إلى معرفة هندسة التعليمات (prompt engineering)؟',
            a: 'بالنسبة للأدوات السحابية، ليس فعلياً — تعمل التعليمات الحوارية بشكل جيد. أما للنماذج المحلية، فإن التعليمات المنظمة (الموضوع، النمط، الإضاءة، التكوين) تحسّن النتائج بشكل كبير؛ وهي مهارة يمكن تعلّمها، لا موهبة.',
          },
          {
            q: 'محلي أم سحابي لشركة صغيرة؟',
            a: 'يتوقف ذلك على حجم استخدامك والعتاد الذي تملكه. مثال: بطاقة RTX 3060 12GB مستعملة بنحو 220–370 دولاراً (أسعار عرض eBay، قُرئت في 20 نوفمبر 2026)، دون احتساب الكهرباء وبقية الحاسوب، تعادل نحو 22–37 شهراً من Adobe Firefly القياسية (9.99 دولاراً شهرياً) أو 11–19 شهراً من Ideogram Plus (20 دولاراً شهرياً). دون معالج رسوميات ولاستخدام عرضي: السحابة — Adobe Firefly إذا كنت تعمل داخل Creative Cloud، أو getimg.ai إذا كنت تريد تنوعاً في النماذج. وعند الحجم الكبير أو أهمية سرية بيانات العملاء، قد يستحق معالج رسوميات مستعمل مع Qwen-Image النظر.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content:
          'اختر المحلي إذا كنت تملك (أو ستشتري) معالج رسوميات بذاكرة 8 جيجابايت فأكثر، وتولّد الصور بانتظام، وتريد الخصوصية وتكلفة هامشية صفر وتحكماً إبداعياً كاملاً. Qwen-Image أساس متين — رخصة Apache 2.0، وعرض قوي للنصوص — مع FLUX للواقعية الفوتوغرافية (انتبه لانقسام الترخيص حسب الإصدار) وSD 3.5 لمنظومة الأنماط العميقة.\n\nاختر السحابة إذا كنت تريد نتائج خلال الدقائق الخمس القادمة، أو تولّد الصور بين الحين والآخر، أو لا تملك معالج رسوميات. تقول Adobe إن Firefly مدرَّب على Adobe Stock ومحتوى مرخّص علناً بهدف تقليل مخاطر حقوق النشر؛ ولم تقيّم PromptQuorum هذا الادعاء ولا شروط التعويض لدى Adobe. ويُعد getimg.ai الجسر المناسب لكل من يعجبه فكرة النماذج المفتوحة لكن لا يعجبه فكرة تثبيتها.\n\nوإذا كان الفيديو هو التالي على قائمتك — فتلك محادثة عتاد مختلفة تماماً. اقرأ المقال المرافق: [توليد الفيديو بالذكاء الاصطناعي محلياً مقابل السحابة](/ar/power-local-llm/local-ai-video-generation-vs-cloud).',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[FLUX.1 schnell على Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — بطاقة النموذج الرسمية وشروط رخصة Apache 2.0.',
          '[ترخيص FLUX.1 dev](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — الشروط الرسمية للترخيص غير التجاري.',
          '[FLUX.2 dev على Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev) — بطاقة النموذج الرسمية.',
          '[Stable Diffusion 3.5 Large على Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — بطاقة النموذج الرسمية وشروط الرخصة المجتمعية.',
          '[Qwen-Image على Hugging Face](https://huggingface.co/Qwen/Qwen-Image) — بطاقة النموذج الرسمية وشروط رخصة Apache 2.0.',
          '[Qwen-Image-Edit على Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) — بطاقة النموذج الرسمية.',
          '[HiDream-O1 على Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — بطاقة النموذج الرسمية وشروط رخصة MIT.',
          '[Adobe Firefly](https://firefly.adobe.com/) — صفحة المنتج الرسمية.',
          '[تسعير getimg.ai](https://getimg.ai/pricing) — تفاصيل الخطط والتسعير الرسمية، قُرئت في 23 ديسمبر 2026 (أسعار اليورو من عنوان IP ألماني).',
          '[FLUX.2 [klein] 4B على Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — بطاقة النموذج الرسمية ورخصة Apache 2.0.',
          '[FLUX 3 Image Klein على Hugging Face](https://huggingface.co/black-forest-labs/flux-3-image-klein) — بطاقة النموذج الرسمية وشروط FLUX Kommunity License.',
          '[Qwen-Image-2512 على Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2512) — بطاقة النموذج الرسمية.',
          '[خطط Adobe Firefly](https://www.adobe.com/products/firefly/plans.html) — أسماء الخطط والأسعار وخطة Free، قُرئت في 23 ديسمبر 2026.',
          '[خطط Ideogram ونقاطه](https://docs.ideogram.ai/plans-and-billing/available-plans) — صفحة الخطط الرسمية، قُرئت في 23 ديسمبر 2026.',
          '[ترخيص Qwen-Image-2.1 على Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement، قُرئ في 23 ديسمبر 2026.',
          '[Z-Image-Turbo على Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — بطاقة النموذج الرسمية ورخصة Apache 2.0، قُرئت في 23 ديسمبر 2026.',
          '[أمثلة Flux في ComfyUI](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — أسماء الملفات والمجلدات لمشفّري النص وVAE والنموذج، قُرئت في 23 ديسمبر 2026.',
          '[Fooocus على GitHub](https://github.com/lllyasviel/Fooocus) — حالة المشروع في README، قُرئ في 23 ديسمبر 2026.',
          '[eBay: بطاقات RTX 3060 12GB مستعملة](https://www.ebay.com/shop/rtx-3060-12gb) — أسعار معروضة قُرئت في 20 نوفمبر 2026 (بيانات ثانوية).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'مقالات ذات صلة',
        items: [
          '[دليل AnimateDiff 2026: حرّك أي نموذج Stable Diffusion](/ar/power-local-llm/animatediff-video-generation-guide) — دليل متعمق لأداة واحدة لتحويل نقطة الفحص التي تختارها هنا إلى مقطع متحرك قصير.',
          '[توليد الفيديو بالذكاء الاصطناعي محلياً مقابل السحابة](/ar/power-local-llm/local-ai-video-generation-vs-cloud) — المقال المرافق، بنفس البنية، للفيديو بدلاً من الصور.',
          '[حاسبة VRAM للنماذج المحلية](/ar/local-llms/vram-calculator-local-llm) — متطلبات VRAM الدقيقة لكل نموذج ومستوى ضغط.',
          '[ما مقدار VRAM الذي تحتاجه؟](/ar/local-llms/how-much-vram-local-llm) — جداول تغطي أحجام النماذج من 7 إلى 70 مليار معامل.',
          '[أفضل معالجات رسوميات للذكاء الاصطناعي المحلي في 2026](/ar/local-llms/best-gpus-for-local-llms) — اختيارات عتاد حسب الميزانية.',
          '[أفضل معالجات رسوميات اقتصادية للذكاء الاصطناعي المحلي](/ar/local-llms/best-budget-gpus-local-llm) — خيارات عتاد للمبتدئين.',
          '[معالج الرسوميات مقابل المعالج المركزي مقابل Apple Silicon](/ar/local-llms/gpu-vs-cpu-vs-apple-silicon) — مقارنة المنصات للاستنتاج المحلي.',
          '[تعليمات النظام مقابل تعليمات المستخدم](/ar/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — أساسيات بناء التعليمات التي تنتقل إلى هندسة تعليمات الصور.',
          '[هندسة التعليمات للنماذج المحلية](/ar/local-llms/prompt-engineering-for-local-models) — تقنيات بناء التعليمات المنظمة.',
          '[مراجعة Modly](/ar/power-local-llm/modly-review) — تطبيق سطح مكتب يحوّل صورة أو وصفًا نصيًا إلى مجسم ثلاثي الأبعاد (Mesh) بنماذج ذكاء اصطناعي قابلة للتنزيل (تختلف تراخيصها حسب النموذج) على بطاقتك الرسومية، خطوة تتجاوز توليد الصور ثنائية الأبعاد.',
        ],
      },
    },
  },
  de: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-de.webp',
    title: 'Lokale KI-Bilder sind kostenlos. Cloud-KI-Bilder sind sofort da. Ihre GPU entscheidet.',
    seoTitle: 'Lokale KI-Bildgenerierung 2026: FLUX vs. SD 3.5 vs. Cloud',
    intro:
      'Offene Bildmodelle laufen mittlerweile problemlos auf handelsüblichen Consumer-GPUs — FLUX, Stable Diffusion 3.5 und Qwen-Image erzeugen Bilder lokal, ohne Abonnement und ohne Kosten pro Bild. Cloud-Dienste tauschen diesen Aufwand gegen einen browserbasierten Workflow ohne Hardware-Anforderungen. Dieser Leitfaden vergleicht die führenden lokalen Modellfamilien nach Lizenzbedingungen, VRAM-Anforderungen und realen Anwendungsfällen und stellt anschließend zwei Cloud-Dienste vor, die ihr Geld wert sind — inklusive des Kleingedruckten zu Lizenzen und Preisen, das die meisten Vergleiche auslassen.',
    metaDescription:
      'FLUX, SD 3.5, Qwen-Image und Z-Image Turbo lokal auf Ihrer GPU oder Adobe Firefly und getimg.ai in der Cloud: VRAM, Lizenzen und Preise im Vergleich.',
    twitterDescription:
      'Lokale KI-Bildgenerierung 2026: FLUX, SD 3.5 und Qwen-Image im Vergleich nach Lizenz, VRAM und Qualität — plus wann ein Cloud-Dienst wie Adobe Firefly die bessere Wahl ist.',
    audience:
      'Kreative und Entwickler, die zwischen dem Betrieb von Open-Weights-Bildmodellen auf der eigenen GPU und einem Cloud-Dienst entscheiden müssen — mit Hardware-Anforderungen, Lizenz-Kleingedrucktem und realen Anwendungsfällen.',
    readTime: '10 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'lokale KI-Bildgenerierung',
    targetKeywords: [
      'lokale ki-bildgenerierung 2026',
      'flux lokal',
      'stable diffusion lokal',
      'flux vs stable diffusion vs qwen-image',
      'bestes open-source bildmodell 2026',
      'flux schnell vs flux dev lizenz',
      'ki-bildgenerierung lokal ausführen',
      'qwen-image vram anforderungen',
      'stable diffusion 3.5 lizenz',
      'lokale bildgenerierung gpu',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-Image und FLUX.1 schnell (beide Apache 2.0) sind Einstiegspunkte für eine GPU ab 8 GB. Qwen-Image-2.1 begrenzt die kommerzielle Nutzung laut der von PromptQuorum am 23.12.2026 gelesenen Lizenz; FLUX dev und SD 3.5 tun dies laut ihren veröffentlichten Lizenzen. Ohne GPU passt ein Cloud-Dienst.**',
    quickAnswerTop: {
      de: {
        question: 'Sollte ich KI-Bilder lokal generieren oder einen Cloud-Dienst nutzen?',
        answer:
          'Generieren Sie lokal, wenn Sie eine GPU ab 8 GB besitzen und unbegrenzte Generierungen zu 0 € wollen — Qwen-Image (Apache 2.0, starke Textwiedergabe) oder FLUX.1 schnell (Apache 2.0, schnell) sind sinnvolle Einstiegspunkte. Nutzen Sie einen Cloud-Dienst, wenn Sie keine GPU besitzen, einen Anbieter wollen, dessen Trainingsdaten als lizenziert beschrieben werden (Adobe sagt das über Firefly), oder in den nächsten fünf Minuten ein Ergebnis ohne jede Einrichtung wollen.',
        bullets: [
          'Unter 8 GB VRAM → ein Cloud-Dienst ist die praktische Wahl, auch wenn Bilder deutlich weniger Hardware brauchen als Video.',
          '8 GB VRAM → FLUX.1 schnell, Stable Diffusion 3.5, SDXL oder Qwen-Image (GGUF-quantisiert) — der Großteil des lokalen Angebots passt bereits.',
          '12–16 GB VRAM → FLUX.1 dev und Kontext (nicht-kommerzielle Lizenz), Qwen-Image in höherer Präzision.',
          'Kommerzielle Nutzung über 1 Million US-Dollar Umsatz nötig → prüfen Sie vor der Wahl die nicht-kommerzielle Lizenz von FLUX dev/Kontext sowie die 1-Mio.-Grenze von SD 3.5; der Apache-2.0-Text von Qwen-Image und FLUX schnell nennt keine Umsatzgrenze, Qwen-Image-2.1 ist aber auf Forschung oder Evaluierung beschränkt.',
          'Lesbarer Text im Bild nötig → lokal Qwen-Image ausprobieren; laut Entwicklern liefert es eine starke Textwiedergabe.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Zusammenfassung', anchor: '#key-takeaways' },
      { label: 'Warum 2026 das Jahr ist, in dem lokale Bilder erwachsen wurden', anchor: '#market-context' },
      { label: 'Die lokale Tür: Drei kostenlose Modellfamilien', anchor: '#local-models' },
      { label: 'FLUX (Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL (Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image (Alibaba)', anchor: '#qwen-image' },
      { label: 'Einer zum Beobachten: HiDream-O1 (Dev-2604)', anchor: '#one-to-watch' },
      { label: 'Neuere Veröffentlichungen', anchor: '#newer-releases' },
      { label: 'Die Hardware-Hürde', anchor: '#hardware-gate' },
      { label: 'Die DIY-Realität: Was „kostenlos" von Ihnen verlangt', anchor: '#diy-reality' },
      { label: 'ComfyUI und fünf weitere Oberflächen', anchor: '#interfaces' },
      { label: 'Wofür KI-Bilder wirklich gut sind', anchor: '#use-cases' },
      { label: 'Die Cloud-Tür: Zwei Dienste, die eine Überlegung wert sind', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: 'Break-even gegenüber einem Abo', anchor: '#volume-cost' },
      { label: 'Cloud oder lokal: Welche Tür ist Ihre?', anchor: '#decision-guide' },
      { label: 'In Aktion sehen', anchor: '#video-roundup' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Das Fazit', anchor: '#verdict' },
      { label: 'Quellen', anchor: '#sources' },
      { label: 'Weiterführende Artikel', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Qwen-Image ist ein lokales Bildmodell unter Apache 2.0 mit starker Textwiedergabe.** Der Lizenztext nennt keine Umsatzgrenze; die Lizenz von Qwen-Image-2.1 (gelesen am 23.12.2026) erlaubt nur nicht-kommerzielle Nutzung.',
          '**Die Lizenz von FLUX ist je nach Variante unterschiedlich.** FLUX.1 schnell steht unter Apache 2.0 (kommerzielle Nutzung im Rahmen der Lizenzbedingungen erlaubt); FLUX.1/2 dev und Kontext nutzen die nicht-kommerzielle Lizenz von Black Forest Labs — für die kommerzielle Nutzung des Modells selbst ist eine kostenpflichtige Lizenz erforderlich, während der Lizenztext von FLUX.1 [dev] die kommerzielle Nutzung erzeugter Ausgaben unter Bedingungen erlaubt.',
          '**Stable Diffusion 3.5 hat das umfangreichste lokale Ökosystem** (LoRAs, ControlNets, Tutorials), deckelt die kostenlose kommerzielle Nutzung mit seiner Community License aber bei 1 Million US-Dollar Jahresumsatz.',
          '**8 GB VRAM decken den Großteil des lokalen Angebots ab.** Bilder brauchen deutlich weniger Hardware als Video — eine GPU, die bei der Videogenerierung an ihre Grenzen kommt, bewältigt die meisten Bildmodelle problemlos.',
          '**PromptQuorum hat keine Partnerprogramm-Beziehung zu einem der in diesem Artikel genannten Dienste.** Alle Links sind reine Referenzlinks, die keine Provision einbringen, unabhängig von der Qualität des Dienstes.',
          '**Die Privatsphäre hängt vom Tarif ab.** Die Tarifseite von Ideogram (gelesen am 23.12.2026) nennt private Generierung beim kostenpflichtigen Plus-Tarif; lokale Generierung hält Prompts und Bilder standardmäßig auf Ihrem Rechner.',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: 'Warum 2026 das Jahr ist, in dem lokale Bilder erwachsen wurden',
        content:
          'Offene Bildmodelle haben aufgeholt — und in manchen Kategorien überholt. HiDream-O1, ein 8B-Modell, das im Mai 2026 unter der MIT-Lizenz veröffentlicht wurde, hat eine Variante Dev-2604, die laut Modellkarte auf Platz 8 der Text-to-Image-Arena von Artificial Analysis debütierte (Angabe der Karte, unbestätigt). Alibabas Qwen-Image gibt lesbaren Text innerhalb von Bildern gut wieder. Und die Editing-Modelle — Qwen-Image-Edit, FLUX Kontext — ändern mittlerweile Objekte, Hintergründe und Text in bestehenden Fotos anhand einer einfachen Sprachanweisung, lokal und kostenlos.\n\nAuch die Cloud-Seite hat ihre eigene 2026er-Geschichte: Der Markt konsolidierte sich auf wenige ernsthafte Anbieter, bezahlte Einstiegstarife beginnen bei rund 10 € pro Monat (Adobe Firefly Standard: 10,98 € inkl. MwSt., gelesen am 23.12.2026), und Adobe vermarktet die lizenzierten Trainingsdaten von Firefly an Geschäftskunden. Beide Türen sind wirklich gut. Die Frage ist, welche zu Ihnen passt — und anders als bei Video ist die Hardware-Hürde bei Bildern niedrig genug, dass die lokale Tür für deutlich mehr Menschen realistisch ist.',
      },
      localModels: {
        id: 'local-models',
        title: 'Die lokale Tür: Drei kostenlose Modellfamilien',
        content:
          'Alle drei laufen über ComfyUI (oder eine ähnliche lokale Oberfläche) auf Ihrer eigenen Maschine. Wie bei der Videogenerierung gilt: Dies sind Diffusionsmodelle, keine LLMs — sie laufen nicht in Ollama.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen-Image ist 2026 ein starkes lokales Allround-Bildmodell — Apache 2.0, starke Textwiedergabe —, während FLUX bei Fotorealismus vorn liegt (mit Lizenz-Einschränkungen je nach Variante) und Stable Diffusion 3.5 bei der Ökosystemtiefe gewinnt.' },
          { type: 'plain-terms', text: 'Wenn Sie nur eine Antwort wollen: Besorgen Sie sich eine GPU ab 8 GB und nutzen Sie Qwen-Image. Es nutzt die freizügige Apache-2.0-Lizenz und hat eine starke Textwiedergabe.' },
        ],
        columns: ['Familie', 'Lizenz', 'VRAM', 'Herausragendes Merkmal'],
        rows: [
          { 'Familie': 'FLUX (Black Forest Labs)', 'Lizenz': 'Gespalten — schnell ist Apache 2.0, dev/Kontext sind ohne kostenpflichtige Lizenz nicht-kommerziell', 'VRAM': '8 GB (schnell) bis 24 GB (FLUX.2 dev)', 'Herausragendes Merkmal': 'Fotorealismus-Benchmark; Kontext führt beim lokalen Editing' },
          { 'Familie': 'Stable Diffusion 3.5 + SDXL (Stability AI)', 'Lizenz': 'Stability Community License — kostenlos unter 1 Mio. US-Dollar Umsatz', 'VRAM': '8–12 GB', 'Herausragendes Merkmal': 'Umfangreichstes lokales LoRA-/ControlNet-Ökosystem' },
          { 'Familie': 'Qwen-Image (Alibaba)', 'Lizenz': 'Apache 2.0 (Qwen-Image, -2512)', 'VRAM': '8 GB (GGUF) bis 24 GB (volle Präzision)', 'Herausragendes Merkmal': 'Starke lesbare Textwiedergabe im Bild' },
        ],
        note:
          'Laden Sie diese Modelle nur aus den unten verlinkten offiziellen Repositories herunter — Drittanbieter-Seiten mit „kostenlosem Download" verpacken Modelle mit wer-weiß-was darin neu.',
      },
      flux: {
        id: 'flux',
        title: 'FLUX (Black Forest Labs) — der Fotorealismus-Benchmark, mit Lizenzstufen',
        content:
          'Die FLUX-Familie ist der Standard für ernsthafte lokale Bildarbeit. FLUX.2 [dev] (32B) führt bei Fotorealismus und hoher Auflösung und kombiniert bis zu 10 Referenzbilder, während Charakter, Produkt und Stil konsistent bleiben. FLUX.1 [schnell] erzeugt Bilder in Qualität in 1–4 Schritten mit nur 8 GB VRAM. FLUX.1 Kontext ist lokal führend beim Bearbeiten bestehender Bilder.\n\n**Lizenz — lesen Sie diesen Teil sorgfältig: Die Familie ist gespalten.** FLUX.1 [schnell] steht unter Apache 2.0, das die kommerzielle Nutzung im Rahmen seiner Lizenzbedingungen erlaubt. FLUX.1/2 [dev] und Kontext nutzen die nicht-kommerzielle Lizenz von Black Forest Labs — der Einsatz des Modells selbst in einem kommerziellen Produkt oder Dienst erfordert eine kostenpflichtige Lizenz von BFL. Bei FLUX.1 [dev] erlaubt der Lizenztext (v1.1.1) zudem, erzeugte Ausgaben für jeden Zweck einschließlich kommerzieller Zwecke zu nutzen, sofern Sie seine Bedingungen erfüllen (Inhaltsfilter oder Prüfung, KI-Kennzeichnung, soweit gesetzlich vorgeschrieben); lesen Sie die Lizenzen von FLUX.2 [dev] und Kontext selbst. „Offene Gewichte" bedeutet hier nicht „kommerziell okay".\n\nHardware: 8 GB (schnell), 12–16 GB (dev/Kontext), 24 GB (FLUX.2 dev, GGUF Q4).',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL (Stability AI) — die Ökosystem-Karte',
        content:
          'SD 3.5 (8B Large / 2.5B Medium) ist qualitativ nicht mehr die Nummer eins, hat aber etwas, das den anderen fehlt: das umfangreichste Ökosystem in der lokalen KI. Jahrelang gesammelte Community-LoRAs (kleine Zusatzdateien, die dem Modell einen Stil, einen Charakter oder einen Produkt-Look beibringen), ControlNets und Tutorials bedeuten: Was auch immer Sie erstellen wollen, jemand hat die Bausteine dafür wahrscheinlich schon gebaut.\n\nHardware: 8–12 GB je nach Variante; SDXL läuft problemlos mit 8 GB.\n\nLizenz: Stability Community License — kommerziell kostenlos, wenn Ihr Jahresumsatz unter 1 Million US-Dollar liegt; darüber benötigen Sie eine Enterprise License. Für Freiberufler und Kleinunternehmen kein Problem, in größerem Maßstab jedoch eine echte Einschränkung.',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image (Alibaba) — Apache 2.0 und stark bei der Textwiedergabe',
        content:
          'Alibaba veröffentlichte Qwen-Image (20B) im August 2025 als Open Source unter Apache 2.0; der Lizenztext enthält keine Umsatzschwelle und keine nicht-kommerzielle Klausel. Seine Spezialität ist etwas, an dem die meisten Modelle noch scheitern: lesbarer, korrekt geschriebener Text innerhalb des Bildes, in mehreren Sprachen. Poster, Schilder, Infografiken und Thumbnails mit Überschriften nennen die Entwickler als Einsatzgebiete.\n\nBonus: Qwen-Image-Edit führt präzise, promptbasierte Bearbeitungen an bestehenden Fotos durch — die Farbe eines Objekts ändern, einen Hintergrund austauschen, Text korrigieren — während alles andere erhalten bleibt.\n\nHardware: 8 GB (GGUF-quantisiert) bis 24 GB (volle Präzision). Lizenz: Apache 2.0 — freizügig; lesen Sie vor kommerzieller Nutzung trotzdem den Lizenztext.\n\n**Nicht jede Qwen-Image-Veröffentlichung steht unter Apache 2.0.** Qwen-Image-2.1 (veröffentlicht am 20. September 2026) steht unter der Qwen Research License Agreement. PromptQuorum hat die LICENSE-Datei am 23.12.2026 gelesen: Sie definiert „nicht-kommerziell" als ausschließlich Forschungs- oder Evaluierungszwecke und verlangt für kommerzielle Nutzung eine separate Lizenz, die beim Lizenzgeber anzufragen ist. Hugging Face kennzeichnet Qwen-Image und Qwen-Image-2512 als Apache 2.0.',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: 'Einer zum Beobachten: HiDream-O1 (Dev-2604)',
        content:
          'Veröffentlicht im Mai 2026 unter der MIT-Lizenz — noch freizügiger als Apache 2.0 — hat HiDream-O1 (8B) eine Variante Dev-2604, die laut Modellkarte auf Platz 8 der Text-to-Image-Arena von Artificial Analysis debütierte. Es ist jung, das Ökosystem ist noch dünn, und langfristiger Support ist unbewiesen (das Ranking stammt allein aus der Modellkarte, gelesen am 23.12.2026 — als unbestätigt behandeln). Doch wenn sich der Trend fortsetzt, wird diese Liste innerhalb eines Jahres neu geschrieben.',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: 'Neuere Veröffentlichungen, die man kennen sollte (Qwen-Image-2.1, Z-Image Turbo, FLUX.2 [klein])',
        content: 'Fünf weitere Veröffentlichungen sind wissenswert. Die folgenden Angaben stammen von den offiziellen Hugging-Face-Modellkarten und Lizenzdateien, die PromptQuorum am 23.12.2026 gelesen hat, und sind Herstellerangaben.',
        items: [
          '**Qwen-Image-2.1** — laut Lizenzdatei am 20. September 2026 veröffentlicht; die README beschreibt 7B Parameter in der Bildgenerierungskomponente und bis zu 10 Referenzbilder. Die Qwen Research License Agreement beschränkt die Nutzung auf Forschung oder Evaluierung und verweist für kommerzielle Nutzung auf eine separate Lizenzanfrage; die Apache-2.0-Bedingungen des ursprünglichen Qwen-Image gelten also nicht. [Modellkarte](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0, 6B Parameter; die Modellkarte nennt 8 Funktionsauswertungen, passt auf Consumer-Geräte mit 16GB VRAM und beschreibt zweisprachige Textwiedergabe (Chinesisch und Englisch). [Modellkarte](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0, 4B Parameter; Black Forest Labs gibt an, dass es mit etwa 13GB VRAM läuft (Klasse RTX 3090/4070 und darüber) und auf geeigneter Hardware in unter einer Sekunde generieren kann. Die [klein]-9B-Varianten verwenden eine nicht-kommerzielle Lizenz. [Modellkarte](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5,6B offene Gewichte unter der FLUX Kommunity License v1.0 (nicht-kommerzielle Nutzung sowie kommerzielle Ausgabegenerierung für berechtigte Nutzer mit weniger als 5 Mio. US$ annualisiertem Bruttoumsatz; andere Nutzungen erfordern eine kommerzielle Lizenz). Laut Modellkarte liegt der Spitzenspeicherbedarf im Testaufbau (B200, 1024×1024) bei 25–31GB, es ist also keine 8GB-Option. [Modellkarte](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — das Update von Qwen-Image vom Dezember 2025: gleiche Größe (20B) und Apache-2.0-Lizenz, laut Modellkarte mit verbessertem Realismus bei Menschen, natürlicheren Details und besserer Textwiedergabe. [Modellkarte](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          'Diese Veröffentlichungen ändern die Hardwaretabelle und die obigen Regeln zur kommerziellen Nutzung nur dort, wo es angegeben ist. Prüfen Sie jede Lizenz vor kommerzieller Nutzung; diese Seite ist eine allgemeine Information und keine Rechtsberatung.',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: 'Die Hardware-Hürde (niedriger als gedacht)',
        content: [
          'Falls der begleitende Video-Artikel Sie von lokaler KI abgeschreckt hat, hier die gute Nachricht: Bilder sind schlicht ein deutlich leichteres Workload. Eine gebrauchte RTX 3060 12GB (Angebote nur für die Karte lagen auf kleinanzeigen.de am 23.12.2026 bei 330–450 €) deckt die ersten beiden Zeilen unten ab. Zum Vergleich: Bei der Videogenerierung gelten 24 GB als komfortable Einstiegsklasse.',
          'Nicht sicher, wo Ihre Hardware einzuordnen ist? Diese Leitfäden rechnen es für Sie durch: [VRAM-Rechner](/de/local-llms/vram-calculator-local-llm) für exakte Anforderungen pro Modell, [Wie viel VRAM brauchen Sie?](/de/local-llms/how-much-vram-local-llm) für Übersichten über verschiedene Modellgrößen, [Beste GPUs für lokale KI](/de/local-llms/best-gpus-for-local-llms) und [Beste Budget-GPUs](/de/local-llms/best-budget-gpus-local-llm) für Hardware-Empfehlungen sowie [GPU vs. CPU vs. Apple Silicon](/de/local-llms/gpu-vs-cpu-vs-apple-silicon) für Plattformvergleiche.',
        ],
        columns: ['Ihre GPU', 'Was Sie ausführen können'],
        rows: [
          { 'Ihre GPU': '8 GB VRAM', 'Was Sie ausführen können': 'FLUX.1 schnell, SD 3.5, SDXL, Qwen-Image (GGUF) — der Großteil des Angebots' },
          { 'Ihre GPU': '12–16 GB VRAM', 'Was Sie ausführen können': 'FLUX.1 dev & Kontext, Qwen-Image in höherer Präzision' },
          { 'Ihre GPU': '24 GB+ VRAM', 'Was Sie ausführen können': 'Die oben genannten Modelle sowie FLUX.2 dev (GGUF Q4)' },
        ],
        note:
          'Grobe Hardwarekosten: Auf der ersten Ergebnisseite von kleinanzeigen.de (gelesen am 23.12.2026) lagen vier Angebote für eine einzelne RTX 3060 12GB zwischen 330 und 450 € (teils „VB", also verhandelbar; Sekundärdaten). Die US-eBay-Angebotspreise vom 20.11.2026 lagen bei etwa 220–370 US-Dollar; die eBay-Seite ließ sich am 23.12.2026 nicht erneut lesen. GPU-Preise ändern sich — prüfen Sie die aktuellen Preise vor dem Kauf.',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'Die DIY-Realität: Was „kostenlos" von Ihnen verlangt',
        content:
          'Dieselbe Ehrlichkeit wie im begleitenden Video-Artikel. Lokale Bildgenerierung bedeutet:\n\n**Die Einrichtung.** ComfyUI oder eine ähnliche Oberfläche, Modelldateien in den richtigen Ordnern, gelegentliche Abhängigkeitsfehler. Ein Abend, keine Woche — Bild-Setups sind deutlich einfacher als Video —, aber trotzdem Ihr Abend. Neuere Modelle brauchen mehr als eine Datei: Die Flux-Beispielseite von ComfyUI (gelesen am 23.12.2026) legt die Textencoder (t5xxl und clip_l) in models/text_encoders, das VAE in models/vae und das Modell in models/diffusion_models ab, und jedes Modell braucht einen passenden Workflow. Community-Checkpoints und LoRAs haben eigene Lizenzen, getrennt von der des Basismodells.\n\n**Das Prompten.** Kein eingebauter Prompt-Helfer, keine Stil-Presets, kein Content-Filter (volle Kontrolle — und volle Verantwortung). Sie schreiben die Prompts selbst. Die Leitfäden von PromptQuorum zu [System-Prompts vs. User-Prompts](/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) und [Prompt Engineering für lokale Modelle](/de/local-llms/prompt-engineering-for-local-models) behandeln die Grundlagen, die sich direkt übertragen lassen.\n\n**Der Feinschliff.** Upscaling, Gesichtskorrekturen, Batch-Organisation — separate Tools und Nodes, die Sie selbst auswählen. Wollen Sie einen konsistenten Charakter über 30 Bilder hinweg? Das ist LoRA-Training: machbar, dokumentiert, aber ein Projekt für sich.',
        promptExamples: [
          { label: 'Schwach (Ein-Satz-Prompt)', text: 'Eine Katze' },
          { label: 'Strukturiert (was Bildmodelle brauchen)', text: 'Studioporträt einer rothaarigen Katze mit einem winzigen gestrickten Schal, weiches Fensterlicht von links, geringe Schärfentiefe, Look eines 85mm-Objektivs, warme Herbsttöne, hohes Detail' },
        ],
        note:
          'Motiv, Stil/Medium, Licht, Bildaufbau, Stimmung — fünf Zutaten, ein Satz. Prompts so zu strukturieren ist genau das, was PromptQuorum automatisiert.',
      },
      interfaces: {
        id: 'interfaces',
        title: 'ComfyUI ist die Oberfläche, die dieser Artikel voraussetzt; fünf weitere sind einen Blick wert',
        content:
          'Eine Modelldatei braucht eine Oberfläche, in der sie läuft. Das Verzeichnis von PromptQuorum deckt diese sechs ab; welche Modelle jede lädt, unterscheidet sich, lesen Sie daher die Dokumentation der App, bevor Sie ein Modell herunterladen.',
        items: [
          '[ComfyUI](/de/power-local-llm/comfyui-review) — knotenbasierte Oberfläche für Workflows der Bildgenerierung (Windows, macOS, Linux).',
          '[Stable Diffusion WebUI Forge](/de/power-local-llm/stable-diffusion-forge-review) — optimierter Fork der Stable Diffusion WebUI für schnellere Inferenz und geringeren VRAM-Bedarf.',
          '[Fooocus](/de/power-local-llm/fooocus-review) — vereinfachte Stable-Diffusion-Oberfläche; die README (gelesen am 23.12.2026) nennt den Projektstatus „Limited Long-Term Support (LTS) with Bug Fixes Only".',
          '[InvokeAI](/de/power-local-llm/invokeai-review) — Oberfläche für Bildgenerierung unter Apache 2.0 für Windows, Linux und macOS.',
          '[Draw Things](/de/power-local-llm/draw-things-review) — lokale Bildgenerierung auf macOS und iOS (App Closed Source; Teile des Codes liegen in einem [GPL-3.0-Community-Repository](https://github.com/drawthingsai/draw-things-community)).',
          '[DiffusionBee](/de/power-local-llm/diffusionbee-review) — Mac-App im Ein-Klick-Paket für lokales Stable Diffusion.',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'Wofür KI-Bilder wirklich gut sind',
        content:
          'Bevor Sie sich für eine Tür entscheiden, sollten Sie wissen, wofür Sie hindurchgehen. Die realistische Landkarte der Anwendungsfälle:\n\n- **Content-Seiten und Blogs:** Hero-Bilder, Artikel-Illustrationen, Social-Preview-Karten.\n- **YouTube und Social Media:** Thumbnails, Kanal-Grafiken, Post-Grafiken, Werbe-Creatives — inklusive schneller A/B-Varianten.\n- **E-Commerce und Marketing:** Produkt-Mockups, Lifestyle-Szenen, saisonale Varianten derselben Aufnahme.\n- **Arbeitsmaterialien:** Präsentationsgrafiken, Pitch-Deck-Grafiken, Konzept-Mockups.\n- **Kreativprojekte:** Buchcover, Konzeptkunst, Moodboards, Print-on-Demand-Designs.\n- **Bearbeiten, nicht nur Erstellen:** Mit Qwen-Image-Edit oder FLUX Kontext — Hintergründe austauschen, Objekte entfernen, Produktfotos umgestalten, Text in Grafiken korrigieren.\n\nZwei ehrliche Grenzen: KI-Bilder tun sich bei exakter Markenkonsistenz über große Stückzahlen hinweg noch schwer (lokale LoRAs helfen; Cloud-Tools holen auf), und alles, was echte Menschen, echte Produkte oder faktische Genauigkeit erfordert, braucht Fotografie statt Generierung. Siehe auch: [AnimateDiff 2026](/de/power-local-llm/animatediff-video-generation-guide).',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: 'Die Cloud-Tür: Zwei Dienste, die eine Überlegung wert sind',
        content:
          'PromptQuorum hat Adobe Firefly und getimg.ai ausgewählt, weil sie die beiden häufigsten Cloud-Bedürfnisse wirklich abdecken: ein Dienst ohne Einrichtung, dessen Trainingsdaten laut Adobe lizenziert sind, und die einfachste Brücke von lokal zu Cloud. Midjourney und ChatGPT werden ebenfalls breit für Bildgenerierung genutzt, passen aber keinem der beiden Bedürfnisse so direkt — Firefly und getimg.ai sind für diesen Vergleich die nützlicheren Empfehlungen, kein Standard.',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — laut Adobe auf lizenzierten Inhalten trainiert',
        content:
          'Adobe gibt an, Firefly sei auf Adobe Stock und offen lizenzierten Inhalten trainiert, um das Urheberrechtsrisiko zu verringern; PromptQuorum hat diese Angabe und die Haftungsbedingungen von Adobe nicht bewertet. Firefly integriert sich direkt in Photoshop und die übrige Creative Cloud; wenn Sie ohnehin mit der Creative Cloud arbeiten, ist dies die Cloud-Tür. Die Tarifseite von Adobe (gelesen am 23.12.2026) nennt einen Free-Tarif mit begrenzten täglichen Generierungen; der Standard-Tarif kostet in Deutschland 10,98 € pro Monat inkl. MwSt. für 2.000 generative Credits. Am besten geeignet für: Profis und Agenturen, die bereits mit der Creative Cloud arbeiten.',
        blockquote:
          '**Wollen Sie eine Cloud-Option ohne Einrichtung ausprobieren?** Wenn Sie keine GPU haben oder keine lokalen Modelle verwalten wollen, probieren Sie Adobe Firefly, bevor Sie sich auf ein lokales Setup festlegen. [Adobe Firefly ausprobieren →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — die Cloud-Version der lokalen Modelle',
        content:
          'Hier die Wendung, die die meisten Vergleiche übersehen: getimg.ai betreibt offene Modelle, die Sie sonst lokal installieren würden (darunter FLUX), neben weiteren Modellen — über 20 in einer Oberfläche — nur eben auf seinen GPUs statt auf Ihrer. Kein Setup, keine VRAM-Rechnerei, kommerzielle Rechte in jedem Tarif inbegriffen. Wenn Ihnen die lokale Tür gefällt, Ihre Hardware aber nicht mitspielt, ist dies die Brücke. Die Preisseite (gelesen am 23.12.2026 von einer deutschen IP-Adresse) nannte keinen kostenlosen Tarif und zeigte Entry mit 16 € pro Monat für 8.000 Credits (Core 38 € für 19.000, Plus 85 € für 42.500, Ultra 210 € für 107.500), monatlich abgerechnet inkl. Steuern; jährliche Abrechnung wird als 29 % günstiger angegeben, und die Preise können je nach Land abweichen. Am besten geeignet für: lokal-interessierte Nutzer ohne GPU und alle, die Vielfalt bei offenen Modellen ohne die ComfyUI-Lernkurve wollen.\n\n(Ehrenvolle Erwähnung: Ideogram, ein Cloud-Dienst für Text im Bild. Die [Tarifseite](https://docs.ideogram.ai/plans-and-billing/available-plans) (gelesen am 23.12.2026) sagt, dass ein neues Konto zunächst nur Browsing-Zugriff hat, bis Sie Credits kaufen oder ein Abo abschließen (manche berechtigten Konten erhalten wöchentliche Gratis-Credits); Plus kostet 20 US-Dollar pro Monat (16 US-Dollar bei jährlicher Abrechnung) für 2.400 Credits und enthält private Generierung.)',
        blockquote:
          '**Wollen Sie lokale Modelle nutzen, ohne die GPU zu besitzen?** getimg.ai gibt Ihnen über die Cloud Zugriff auf offene Modelle wie FLUX — ohne ComfyUI-Installation oder VRAM-Anforderungen. [getimg.ai ausprobieren →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: 'Der Break-even gegenüber einem Abo liegt bei etwa 21 bis 41 Monaten',
        content:
          'Der Break-even hängt davon ab, was Sie schon besitzen. PromptQuorums Rechnung aus den oben genannten Preisen: Eine gebrauchte RTX 3060 12GB für 330–450 € (kleinanzeigen.de, gelesen am 23.12.2026) entspricht etwa 30–41 Monaten Adobe Firefly Standard zu 10,98 € pro Monat (inkl. MwSt.) oder etwa 21–28 Monaten getimg.ai Entry zu 16 € pro Monat. Nicht eingerechnet sind Strom, der Rest des PCs und Ihre Einrichtungszeit; die Rechnung setzt voraus, dass die Monats-Credits des Abos zu Ihrem Volumen passen: Adobe nennt 2.000 Credits für Standard, getimg.ai 8.000 für Entry. Die Credits pro Bild unterscheiden sich je nach Modell — zählen Sie Ihre eigenen Bilder, bevor Sie vergleichen.',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: 'Cloud oder lokal: Welche Tür ist Ihre?',
        content: 'Die Kurzfassung, zugeordnet zu häufigen Situationen:',
        columns: ['Ihre Situation', 'Empfehlung'],
        rows: [
          { 'Ihre Situation': 'Keine GPU oder unter 8 GB VRAM', 'Empfehlung': 'Cloud: getimg.ai (offene Modelle, kein Setup) oder der Free-Tarif von Adobe Firefly zum Testen' },
          { 'Ihre Situation': 'Gelegentlich Bilder nötig, null Toleranz für Setup', 'Empfehlung': 'Cloud: Adobe Firefly (am einfachsten) oder getimg.ai (größte Modellauswahl)' },
          { 'Ihre Situation': 'Text im Bild (Poster, Thumbnails)', 'Empfehlung': 'Lokal: Qwen-Image' },
          { 'Ihre Situation': 'Kommerzielles Produkt im großen Maßstab', 'Empfehlung': 'Lokal: Qwen-Image oder FLUX schnell (Apache 2.0) — vorher die 1-Mio.-Grenze von SD 3.5 und die nicht-kommerziellen Bedingungen von FLUX dev prüfen' },
          { 'Ihre Situation': 'Kundenarbeit, bei der Kunden nach Trainingsdaten fragen', 'Empfehlung': 'Cloud: Adobe Firefly (Trainingsdaten laut Adobe lizenziert)' },
          { 'Ihre Situation': 'Kundenarbeit, unveröffentlichte Produkte, datenschutzsensibel', 'Empfehlung': 'Lokal — Prompts und Bilder bleiben standardmäßig auf Ihrem Rechner' },
          { 'Ihre Situation': 'GPU ab 8 GB, hohes Volumen, 0 € Grenzkosten', 'Empfehlung': 'Lokal: schnell für Geschwindigkeit, Qwen-Image für Text, SD 3.5 für Stile' },
          { 'Ihre Situation': 'Konsistenter Charakter/Stil über viele Bilder hinweg', 'Empfehlung': 'Lokal mit LoRAs (SD 3.5/SDXL-Ökosystem)' },
        ],
        blockquote:
          '**Keine GPU? Starten Sie mit der Cloud.** Falls Sie sich immer noch unsicher sind, probieren Sie den Free-Tarif von Firefly oder nutzen Sie getimg.ai, um offene Modelle ohne Hardware-Kauf auszuprobieren. [Adobe Firefly ausprobieren →](https://firefly.adobe.com/) · [getimg.ai ausprobieren →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: 'In Aktion sehen',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — generierte Ausgabe von FLUX.2 dev im lokalen Betrieb.',
          '[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE) — generierte Ausgabe, die Qwen-Images Textwiedergabe zeigt.',
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — Qwen-Image-Edit und FLUX Kontext im Vergleich bei echten Bearbeitungsaufgaben.',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — der tatsächliche Einrichtungsprozess von Anfang bis Ende.',
        ],
        note:
          'Dies sind Videos von Drittanbietern, nicht von PromptQuorum produziert. Nur zu Referenzzwecken enthalten — es wird keine Empfehlung für den Kanal oder dessen sonstige Inhalte impliziert.',
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Kann ich KI-Bilder mit 8 GB VRAM generieren?',
            a: 'Ja — problemlos. FLUX.1 schnell, SD 3.5, SDXL und quantisiertes Qwen-Image laufen alle mit 8 GB. Bilder sind deutlich leichter als Video; das ist der größte Unterschied zum Video-Vergleich von PromptQuorum.',
          },
          {
            q: 'Welche lokalen Bildmodelle erlauben laut Lizenz die kommerzielle Nutzung?',
            a: 'Laut den Hugging-Face-Modellkarten sind Qwen-Image und FLUX.1 schnell als Apache 2.0 ausgewiesen, HiDream-O1 als MIT. Lesen Sie vor kommerzieller Nutzung die Bedingungen der jeweiligen Lizenz.',
          },
          {
            q: 'Darf ich Qwen-Image-2.1 kommerziell nutzen?',
            a: 'Nicht unter der Lizenz, die PromptQuorum am 23.12.2026 gelesen hat: Die Qwen Research License Agreement definiert „nicht-kommerziell" als ausschließlich Forschungs- oder Evaluierungszwecke und verlangt für kommerzielle Nutzung eine separate Lizenz des Lizenzgebers. Hugging Face kennzeichnet das frühere Qwen-Image und Qwen-Image-2512 als Apache 2.0.',
          },
          {
            q: 'Welche Cloud-Bildtools haben einen kostenlosen Tarif?',
            a: 'Die Tarifseite von Adobe (gelesen am 23.12.2026) nennt einen Free-Tarif mit begrenzten täglichen Generierungen. Laut [Ideogram-Dokumentation](https://docs.ideogram.ai/plans-and-billing/available-plans) hat ein neues Konto nur Browsing-Zugriff, bis Sie Credits kaufen oder ein Abo abschließen (manche berechtigten Konten erhalten wöchentliche Gratis-Credits). Die Preisseite von getimg.ai (am selben Tag gelesen) nannte keinen kostenlosen Tarif; bezahlte Tarife begannen bei 16 € pro Monat (von einer deutschen IP-Adresse gelesen; die Preise können je nach Land abweichen).',
          },
          {
            q: 'Können KI-Modelle lesbaren Text in Bilder einfügen?',
            a: 'Ja — das war ein großer Durchbruch 2025–2026. Qwen-Image ist die lokale Option, die seine Entwickler für mehrsprachigen Text (einschließlich Englisch und Chinesisch) hervorheben; auch Cloud-Dienste wie Ideogram zielen auf Text im Bild.',
          },
          {
            q: 'Sind meine cloud-generierten Bilder privat?',
            a: 'Kommt auf Dienst und Tarif an. Die Tarifseite von Ideogram (gelesen am 23.12.2026) nennt private Generierung beim kostenpflichtigen Plus-Tarif. Prüfen Sie vor der Generierung sensibler Inhalte die aktuellen Datenschutzbedingungen jedes Dienstes — lokale Generierung hält Prompts und Bilder standardmäßig auf Ihrem Rechner; Modell-Downloads und manche Erweiterungen nutzen weiterhin das Netz.',
          },
          {
            q: 'Kann ich meine eigenen Fotos mit diesen Tools bearbeiten?',
            a: 'Ja. Lokal: Qwen-Image-Edit und FLUX Kontext ändern Objekte, Hintergründe, Farben und Text anhand einfacher Sprachanweisungen. In der Cloud leisten Adobe Fireflys Generative Fill (innerhalb von Photoshop) und die Editing-Endpunkte von getimg.ai dasselbe.',
          },
          {
            q: 'Muss ich Prompt Engineering beherrschen?',
            a: 'Bei Cloud-Tools nicht wirklich — konversationelle Anweisungen funktionieren. Bei lokalen Modellen verbessern strukturierte Prompts (Motiv, Stil, Licht, Bildaufbau) die Ergebnisse deutlich; das ist eine erlernbare Fähigkeit, kein Talent.',
          },
          {
            q: 'Lokal oder Cloud für ein kleines Unternehmen?',
            a: 'Das hängt von Ihrem Volumen und der GPU ab, die Sie schon besitzen. Zur Orientierung: Eine gebrauchte RTX 3060 12GB für 330–450 € (kleinanzeigen.de, gelesen am 23.12.2026) entspricht etwa 30–41 Monaten Adobe Firefly Standard zu 10,98 € pro Monat, ohne Strom und den Rest des PCs. Ohne GPU und bei gelegentlicher Nutzung: Cloud — Adobe Firefly, wenn Sie mit der Creative Cloud arbeiten, getimg.ai für Modellvielfalt. Bei hohem Volumen oder wenn Kundenvertraulichkeit eine Rolle spielt, kann eine gebrauchte GPU zusammen mit Qwen-Image eine Überlegung wert sein.',
          },
          {
            q: 'Muss ich bei der Verwendung dieser Tools die DSGVO beachten?',
            a: 'Bei Cloud-Diensten wie Adobe Firefly oder getimg.ai verlassen Ihre Prompts und Eingabebilder Ihr Gerät und werden auf fremden Servern verarbeitet — prüfen Sie vor der Nutzung mit personenbezogenen oder vertraulichen Daten die jeweiligen Datenverarbeitungsbedingungen der Anbieter (Auftragsverarbeitung nach Art. 28 DSGVO). Bei lokaler Generierung mit Qwen-Image, FLUX oder SD 3.5 bleiben Prompts und Bilder standardmäßig auf Ihrer eigenen Maschine (Modell-Downloads und manche Erweiterungen nutzen weiterhin das Netz) — für diese Verarbeitungsschicht findet dann keine Datenübertragung an Dritte statt. Ob das Ihre konkreten Datenschutzanforderungen erfüllt, hängt von Ihrem Verarbeitungskontext und Ihrer rechtlichen Bewertung ab; dies ist keine Rechtsberatung.',
          },
          {
            q: 'Eignet sich lokale KI-Bildgenerierung für den deutschen Mittelstand?',
            a: 'Ja, besonders für Kundenarbeit, unveröffentlichte Produkte oder datenschutzsensible Projekte, wie im Abschnitt zu Anwendungsfällen beschrieben. Eine gebrauchte GPU für etwa 330–450 € (Angebotspreise auf kleinanzeigen.de, gelesen am 23.12.2026) plus Qwen-Image (Apache 2.0, im Lizenztext ohne Umsatzgrenze) kann viele Anforderungen kleiner und mittlerer Unternehmen abdecken, ohne laufende Abo-Kosten oder die Notwendigkeit, Bilder zur Verarbeitung an einen Cloud-Anbieter zu senden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Das Fazit',
        content:
          'Gehen Sie den lokalen Weg, wenn Sie eine GPU ab 8 GB besitzen (oder kaufen werden), regelmäßig Bilder generieren und Wert auf Privatsphäre, keine Grenzkosten und volle kreative Kontrolle legen. Qwen-Image ist eine solide Grundlage — Apache 2.0, starke Textwiedergabe — mit FLUX für Fotorealismus (auf die je nach Variante unterschiedliche Lizenz achten) und SD 3.5 für sein umfangreiches Style-Ökosystem.\n\nGehen Sie den Cloud-Weg, wenn Sie in den nächsten fünf Minuten ein Ergebnis wollen, nur gelegentlich generieren oder keine GPU besitzen. Adobe gibt an, Firefly sei auf Adobe Stock und offen lizenzierten Inhalten trainiert, um das Urheberrechtsrisiko zu verringern; PromptQuorum hat diese Angabe und die Haftungsbedingungen von Adobe nicht bewertet. getimg.ai ist die Brücke für alle, die die Idee offener Modelle mögen, aber nicht die Idee, sie selbst zu installieren.\n\nUnd wenn Video als Nächstes auf Ihrer Liste steht — das ist ein anderes Hardware-Gespräch. Lesen Sie den begleitenden Artikel: [Lokale KI-Videogenerierung vs. Cloud](/de/power-local-llm/local-ai-video-generation-vs-cloud).',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[FLUX.1 schnell auf Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — offizielle Modellkarte und Apache-2.0-Lizenz.',
          '[FLUX.1 dev Lizenz](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — offizielle Bedingungen der nicht-kommerziellen Lizenz.',
          '[FLUX.2 dev auf Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev) — offizielle Modellkarte.',
          '[Stable Diffusion 3.5 Large auf Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — offizielle Modellkarte und Bedingungen der Community License.',
          '[Qwen-Image auf Hugging Face](https://huggingface.co/Qwen/Qwen-Image) — offizielle Modellkarte und Apache-2.0-Lizenz.',
          '[Qwen-Image-Edit auf Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) — offizielle Modellkarte.',
          '[HiDream-O1 auf Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — offizielle Modellkarte und MIT-Lizenz.',
          '[Adobe Firefly](https://firefly.adobe.com/) — offizielle Produktseite.',
          '[getimg.ai Preise](https://getimg.ai/pricing) — offizielle Tarif- und Preisdetails, gelesen am 23.12.2026 (Euro-Preise für eine deutsche IP-Adresse).',
          '[FLUX.2 [klein] 4B auf Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — offizielle Modellkarte und Apache-2.0-Lizenz.',
          '[FLUX 3 Image Klein auf Hugging Face](https://huggingface.co/black-forest-labs/flux-3-image-klein) — offizielle Modellkarte und Bedingungen der FLUX Kommunity License.',
          '[Qwen-Image-2512 auf Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2512) — offizielle Modellkarte.',
          '[Adobe Firefly Tarife](https://www.adobe.com/products/firefly/plans.html) — Tarifnamen, Preise und Free-Tarif, gelesen am 23.12.2026.',
          '[Ideogram-Tarife und Credits](https://docs.ideogram.ai/plans-and-billing/available-plans) — offizielle Tarifseite, gelesen am 23.12.2026.',
          '[Qwen-Image-2.1 LICENSE auf Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement, gelesen am 23.12.2026.',
          '[Z-Image-Turbo auf Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — offizielle Modellkarte und Apache-2.0-Lizenz, gelesen am 23.12.2026.',
          '[ComfyUI Flux-Beispiele](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — Dateinamen und Ordner für Textencoder, VAE und Modell, gelesen am 23.12.2026.',
          '[Fooocus auf GitHub](https://github.com/lllyasviel/Fooocus) — Projektstatus in der README, gelesen am 23.12.2026.',
          '[kleinanzeigen.de: RTX 3060 12GB](https://www.kleinanzeigen.de/s-rtx-3060-12gb/k0) — Angebotspreise, gelesen am 23.12.2026 (Sekundärdaten).',
          '[eBay: gebrauchte RTX 3060 12GB](https://www.ebay.com/shop/rtx-3060-12gb) — Angebotspreise, gelesen am 20.11.2026 (Sekundärdaten).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[AnimateDiff 2026: Stable-Diffusion-Modelle animieren, Kosten & VRAM](/de/power-local-llm/animatediff-video-generation-guide) – Deep-Dive zu einem einzelnen Tool, das den hier gewählten Checkpoint in einen kurzen animierten Clip verwandelt.',
          '[Lokale KI-Videogenerierung vs. Cloud](/de/power-local-llm/local-ai-video-generation-vs-cloud) — der begleitende Artikel, gleicher Aufbau, für Video statt Bilder.',
          '[VRAM-Rechner für lokale Modelle](/de/local-llms/vram-calculator-local-llm) — exakte VRAM-Anforderungen pro Modell und Quantisierung.',
          '[Wie viel VRAM brauchen Sie?](/de/local-llms/how-much-vram-local-llm) — Übersichten über Modellgrößen von 7B bis 70B.',
          '[Beste GPUs für lokale KI 2026](/de/local-llms/best-gpus-for-local-llms) — Hardware-Empfehlungen nach Budgetklasse.',
          '[Beste Budget-GPUs für lokale KI](/de/local-llms/best-budget-gpus-local-llm) — Einstiegs-Hardware-Optionen.',
          '[GPU vs. CPU vs. Apple Silicon](/de/local-llms/gpu-vs-cpu-vs-apple-silicon) — Plattformvergleich für lokale Inferenz.',
          '[System-Prompts vs. User-Prompts](/de/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — Grundlagen der Prompt-Strukturierung, die sich auf Bild-Prompts übertragen lassen.',
          '[Prompt Engineering für lokale Modelle](/de/local-llms/prompt-engineering-for-local-models) — strukturierte Prompting-Techniken.',
          '[Modly Rezension](/de/power-local-llm/modly-review) — eine Desktop-App, die aus einem Bild oder Text-Prompt mit herunterladbaren KI-Modellen (Lizenzen je Modell verschieden) auf Ihrer eigenen GPU ein 3D-Mesh erzeugt, ein Schritt über die 2D-Bildgenerierung hinaus.',
        ],
      },
    },
  },
  es: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-es.webp',
    title: 'Las imágenes con IA local son gratis. Las de la nube son instantáneas. Tu GPU decide.',
    seoTitle: 'IA de imágenes local 2026: FLUX vs SD 3.5 vs nube',
    intro:
      'Los modelos de imagen abiertos ya funcionan cómodamente en GPU de consumo — FLUX, Stable Diffusion 3.5 y Qwen-Image generan imágenes localmente sin suscripción y sin coste por imagen. Los servicios en la nube cambian esa configuración por un flujo de trabajo desde el navegador y sin requisitos de hardware. Esta guía compara las principales familias de modelos locales en términos de licencia, requisitos de VRAM y casos de uso reales, y luego repasa dos servicios en la nube que vale la pena pagar — con la letra pequeña de las licencias y los precios que la mayoría de comparativas se saltan.',
    metaDescription:
      '¿Hay modelos locales de imágenes para tu GPU? FLUX, SD 3.5, Qwen-Image y Z-Image Turbo frente a Adobe Firefly en la nube: VRAM, licencias y precios.',
    twitterDescription:
      'Generación de imágenes con IA local 2026: FLUX, SD 3.5 y Qwen-Image comparados en licencia, VRAM y calidad — y cuándo un servicio en la nube como Adobe Firefly es la mejor opción.',
    audience:
      'Creadores y desarrolladores que deciden entre ejecutar modelos de generación de imágenes de pesos abiertos en su propia GPU o usar un servicio en la nube — cubre requisitos de hardware, letra pequeña de las licencias y casos de uso reales.',
    readTime: '10 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'generación de imágenes con IA local',
    targetKeywords: [
      'generación de imágenes con ia local 2026',
      'modelo local para generación de imágenes gpu',
      'ia local para generar imágenes',
      'flux vs stable diffusion vs qwen-image',
      'mejor modelo de imagen de código abierto 2026',
      'licencia de flux schnell vs flux dev',
      'ejecutar generación de imágenes con ia localmente',
      'requisitos de vram de qwen-image',
      'licencia de stable diffusion 3.5',
      'gpu para generación de imágenes local',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-Image y FLUX.1 schnell (ambos Apache 2.0) son puntos de partida con GPU de 8GB o más. Qwen-Image-2.1 limita el uso comercial según la licencia que PromptQuorum leyó el 23/12/2026; FLUX dev y SD 3.5 lo limitan según sus licencias publicadas. Sin GPU, sirve la nube.**',
    quickAnswerTop: {
      es: {
        question: '¿Debo generar imágenes con IA localmente o usar un servicio en la nube?',
        answer:
          'Genera localmente si tienes una GPU de 8GB o más y quieres generaciones ilimitadas a $0 — Qwen-Image (Apache 2.0, renderizado de texto sólido) o FLUX.1 schnell (Apache 2.0, rápido) son puntos de partida razonables. Usa un servicio en la nube si no tienes GPU, quieres un proveedor cuyos datos de entrenamiento se describen como con licencia (Adobe lo afirma de Firefly), o quieres resultados en los próximos cinco minutos sin ninguna configuración.',
        bullets: [
          'Menos de 8 GB de VRAM → un servicio en la nube es la opción práctica, aunque las imágenes necesitan mucho menos hardware que el vídeo.',
          '8 GB de VRAM → FLUX.1 schnell, Stable Diffusion 3.5, SDXL o Qwen-Image (cuantizado en GGUF) — la mayor parte del menú local ya entra.',
          '12–16 GB de VRAM → FLUX.1 dev y Kontext (licencia no comercial), Qwen-Image a mayor precisión.',
          'Necesitas uso comercial por encima de $1M de ingresos → revisa la licencia no comercial de FLUX dev/Kontext y el límite de $1M de SD 3.5 antes de elegir; el texto Apache 2.0 de Qwen-Image y FLUX schnell no fija un límite de ingresos, pero Qwen-Image-2.1 queda limitado a investigación o evaluación.',
          'Necesitas texto legible dentro de la imagen → prueba Qwen-Image localmente; sus desarrolladores informan de un buen renderizado de texto.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: '#key-takeaways' },
      { label: 'Por qué 2026 es el año en que las imágenes locales se pusieron serias', anchor: '#market-context' },
      { label: 'La puerta local: tres familias de modelos gratuitos', anchor: '#local-models' },
      { label: 'FLUX (Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL (Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image (Alibaba)', anchor: '#qwen-image' },
      { label: 'Uno a seguir: HiDream-O1 (Dev-2604)', anchor: '#one-to-watch' },
      { label: 'Novedades recientes', anchor: '#newer-releases' },
      { label: 'La barrera del hardware', anchor: '#hardware-gate' },
      { label: 'La realidad del hazlo-tú-mismo: lo que "gratis" te pide', anchor: '#diy-reality' },
      { label: 'ComfyUI y otras cinco interfaces', anchor: '#interfaces' },
      { label: 'Para qué sirven realmente las imágenes con IA', anchor: '#use-cases' },
      { label: 'La puerta de la nube: dos servicios a considerar', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: 'Punto de equilibrio frente a una suscripción', anchor: '#volume-cost' },
      { label: 'Nube o local: ¿cuál es tu puerta?', anchor: '#decision-guide' },
      { label: 'Míralos en acción', anchor: '#video-roundup' },
      { label: 'Preguntas frecuentes', anchor: '#faq' },
      { label: 'El veredicto', anchor: '#verdict' },
      { label: 'Fuentes', anchor: '#sources' },
      { label: 'Lecturas relacionadas', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Qwen-Image es un modelo de imagen local de primer nivel bajo la licencia permisiva Apache 2.0, con un renderizado de texto sólido.** El texto Apache 2.0 no fija un límite de ingresos. Qwen-Image-2.1 (septiembre de 2026) es distinto: su licencia, leída el 23/12/2026, solo permite el uso no comercial.',
          '**La licencia de FLUX está dividida por variante.** FLUX.1 schnell es Apache 2.0 (uso comercial permitido dentro de las condiciones de esa licencia); FLUX.1/2 dev y Kontext usan la licencia no comercial de Black Forest Labs — usar el modelo en sí comercialmente requiere una licencia de pago, mientras que el texto de la licencia de FLUX.1 [dev] permite el uso comercial de los resultados generados bajo ciertas condiciones.',
          '**Stable Diffusion 3.5 tiene el ecosistema local más profundo** (LoRAs, ControlNets, tutoriales), pero su Licencia Comunitaria limita el uso comercial gratuito a $1M de ingresos anuales.',
          '**8GB de VRAM cubre la mayor parte del menú local.** Las imágenes necesitan mucho menos hardware que el vídeo — una GPU que tiene problemas con la generación de vídeo maneja la mayoría de los modelos de imagen sin dificultad.',
          '**PromptQuorum no tiene ninguna relación de afiliación con ningún servicio de este artículo.** Todos los enlaces son enlaces de referencia sin comisión, independientemente de los méritos del servicio.',
          '**La privacidad depende del plan.** La página de planes de Ideogram, leída el 23/12/2026, incluye la generación privada en el plan de pago Plus; la generación local mantiene tus prompts e imágenes en tu equipo por defecto.',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: 'Por qué 2026 es el año en que las imágenes locales se pusieron serias',
        content:
          'Los modelos de imagen abiertos se han puesto al día — y en algunas categorías, se han adelantado. HiDream-O1, un modelo de 8B lanzado bajo licencia MIT en mayo de 2026, tiene una variante Dev-2604 que, según su ficha, debutó en el puesto 8 de la arena de texto a imagen de Artificial Analysis (afirmación de la ficha, sin confirmar). Qwen-Image de Alibaba renderiza bien texto legible dentro de las imágenes. Y los modelos de edición — Qwen-Image-Edit, FLUX Kontext — ahora cambian objetos, fondos y texto dentro de fotos existentes a partir de una instrucción en lenguaje sencillo, localmente y sin coste.\n\nEl lado de la nube tiene su propia historia en 2026: el mercado se consolidó en torno a unos pocos actores serios, los planes de pago de entrada empiezan en torno a los 10 € al mes (Adobe Firefly Standard: 11,17 € al mes con IVA incluido, leído el 23/12/2026), y Adobe promociona entre usuarios empresariales los datos de entrenamiento con licencia de Firefly. Ambas puertas son genuinamente buenas. La pregunta es cuál se ajusta a ti — y a diferencia del vídeo, la barrera de hardware para imágenes es lo bastante baja como para que la puerta local sea realista para muchas más personas.',
      },
      localModels: {
        id: 'local-models',
        title: 'La puerta local: tres familias de modelos gratuitos',
        content:
          'Las tres funcionan a través de ComfyUI (o una interfaz local similar) en tu propia máquina. Igual que con la generación de vídeo: son modelos de difusión, no LLM — no funcionan en Ollama.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen-Image es un modelo de imagen local sólido y versátil en 2026 — Apache 2.0, renderizado de texto sólido — mientras que FLUX gana en fotorrealismo (con matices de licencia según la variante) y Stable Diffusion 3.5 gana en profundidad de ecosistema.' },
          { type: 'plain-terms', text: 'Si solo quieres una respuesta: consigue una GPU de 8GB o más y ejecuta Qwen-Image. Usa la licencia permisiva Apache 2.0 y tiene un renderizado de texto sólido.' },
        ],
        columns: ['Familia', 'Licencia', 'VRAM', 'Característica destacada'],
        rows: [
          { 'Familia': 'FLUX (Black Forest Labs)', 'Licencia': 'Dividida — schnell es Apache 2.0, dev/Kontext son no comerciales sin una licencia de pago', 'VRAM': '8GB (schnell) hasta 24GB (FLUX.2 dev)', 'Característica destacada': 'Referencia en fotorrealismo; Kontext lidera la edición local' },
          { 'Familia': 'Stable Diffusion 3.5 + SDXL (Stability AI)', 'Licencia': 'Licencia Comunitaria de Stability — gratis por debajo de $1M de ingresos', 'VRAM': '8–12GB', 'Característica destacada': 'El ecosistema local de LoRA/ControlNet más profundo' },
          { 'Familia': 'Qwen-Image (Alibaba)', 'Licencia': 'Apache 2.0 (Qwen-Image, -2512)', 'VRAM': '8GB (GGUF) hasta 24GB (precisión completa)', 'Característica destacada': 'Renderizado sólido de texto legible dentro de las imágenes' },
        ],
        note:
          'Descarga cualquiera de estos modelos únicamente desde los repositorios oficiales enlazados abajo — los sitios de terceros con "descarga gratis" reempaquetan modelos con quién sabe qué dentro.',
      },
      flux: {
        id: 'flux',
        title: 'FLUX (Black Forest Labs) — la referencia en fotorrealismo, con niveles de licencia',
        content:
          'La familia FLUX es la opción por defecto para trabajo de imagen local serio. FLUX.2 [dev] (32B) lidera en fotorrealismo y alta resolución, combinando hasta 10 imágenes de referencia manteniendo la consistencia del personaje, producto y estilo. FLUX.1 [schnell] genera imágenes de calidad en 1–4 pasos con solo 8GB de VRAM. FLUX.1 Kontext es el líder local en edición de imágenes existentes.\n\n**Licencia — lee esta parte con atención: la familia está dividida.** FLUX.1 [schnell] es Apache 2.0, que permite el uso comercial dentro de las condiciones de su licencia. FLUX.1/2 [dev] y Kontext usan la licencia no comercial de Black Forest Labs — usar el modelo en sí en un producto o servicio comercial requiere una licencia de pago de BFL. Para FLUX.1 [dev], el texto de la licencia (v1.1.1) permite además usar los resultados generados para cualquier fin, incluido el comercial, si cumples sus condiciones (filtrado o revisión de contenido, divulgación del uso de IA cuando la ley lo exija); lee tú mismo las licencias de FLUX.2 [dev] y Kontext. "Pesos abiertos" no significa "apto para uso comercial" en este caso.\n\nHardware: 8GB (schnell), 12–16GB (dev/Kontext), 24GB (FLUX.2 dev, GGUF Q4).',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL (Stability AI) — la apuesta por el ecosistema',
        content:
          'SD 3.5 (8B Large / 2.5B Medium) ya no es el líder en calidad, pero tiene algo que los demás no tienen: el ecosistema más profundo de la IA de imagen local. Años de LoRAs comunitarios (archivos complementarios pequeños que enseñan al modelo un estilo, un personaje o el aspecto de un producto), ControlNets y tutoriales significan que, sea lo que sea lo que quieras hacer, alguien ya ha construido las piezas.\n\nHardware: 8–12GB según la variante; SDXL funciona sin problemas con 8GB.\n\nLicencia: Licencia Comunitaria de Stability — gratis para uso comercial si tus ingresos anuales son inferiores a $1M; por encima de eso necesitas una Licencia Enterprise. Adecuada para autónomos y pequeñas empresas; una limitación real a gran escala.',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image (Alibaba) — Apache 2.0 y sólido en renderizado de texto',
        content:
          'Alibaba liberó el código de Qwen-Image (20B) en agosto de 2025 bajo Apache 2.0; el texto de la licencia no fija ningún umbral de ingresos ni cláusula no comercial. Su especialidad es algo en lo que la mayoría de los modelos todavía fallan: texto legible y correctamente escrito dentro de la imagen, en varios idiomas. Carteles, letreros, infografías y miniaturas con titulares son los usos que destacan sus desarrolladores.\n\nExtra: Qwen-Image-Edit realiza ediciones precisas, basadas en instrucciones, sobre fotos existentes — cambia el color de un objeto, sustituye un fondo, corrige texto — preservando todo lo demás.\n\nHardware: 8GB (cuantizado en GGUF) hasta 24GB (precisión completa). Licencia: Apache 2.0 — permisiva; aun así, lee el texto de la licencia antes de un uso comercial.\n\n**No todas las versiones de Qwen-Image usan Apache 2.0.** Qwen-Image-2.1 (publicado el 20 de septiembre de 2026) se rige por la Qwen Research License Agreement. PromptQuorum leyó su archivo LICENSE el 23/12/2026: define «no comercial» como fines de investigación o evaluación únicamente y exige una licencia aparte, solicitada al licenciante, para el uso comercial. Hugging Face etiqueta Qwen-Image y Qwen-Image-2512 como Apache 2.0.',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: 'Uno a seguir: HiDream-O1 (Dev-2604)',
        content:
          'Lanzado en mayo de 2026 bajo licencia MIT — incluso más permisiva que Apache 2.0 — HiDream-O1 (8B) tiene una variante Dev-2604 que, según su ficha, debutó en el puesto 8 de la arena de texto a imagen de Artificial Analysis. Es joven, el ecosistema es escaso y el soporte a largo plazo no está garantizado (la clasificación procede solo de la ficha del modelo, leída el 23/12/2026 — trátala como no confirmada). Pero si la trayectoria se mantiene, esta lista se reescribirá en menos de un año.',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: 'Novedades que conviene conocer (Qwen-Image-2.1, Z-Image Turbo, FLUX.2 [klein])',
        content: 'Hay otros cinco lanzamientos que conviene conocer. Los datos siguientes proceden de las fichas oficiales de Hugging Face y de los archivos de licencia que PromptQuorum leyó el 23/12/2026, y son declaraciones de los desarrolladores.',
        items: [
          '**Qwen-Image-2.1** — publicado el 20 de septiembre de 2026 según su archivo de licencia; su README describe 7B parámetros en el componente de generación visual y hasta 10 imágenes de referencia. La Qwen Research License Agreement limita el uso a investigación o evaluación y remite el uso comercial a una solicitud de licencia aparte, de modo que las condiciones Apache 2.0 del Qwen-Image original no se aplican. [Ficha](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0, 6B parámetros; su ficha indica 8 evaluaciones de función, cabe en dispositivos de consumo de 16GB de VRAM y describe renderizado de texto bilingüe (chino e inglés). [Ficha](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0, 4B parámetros; Black Forest Labs indica que funciona con unos 13GB de VRAM (clase RTX 3090/4070 o superior) y puede generar en menos de un segundo con hardware adecuado. Las variantes [klein] 9B usan una licencia no comercial. [Ficha](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5,6B de pesos abiertos bajo la FLUX Kommunity License v1.0 (uso no comercial y generación comercial de salidas para usuarios que califiquen, con menos de 5 M US$ de ingresos brutos anualizados; otros usos requieren licencia comercial). Su ficha indica 25–31GB de memoria GPU pico en su entorno de prueba (B200, 1024×1024), así que no es una opción de 8GB. [Ficha](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — la actualización de Qwen-Image de diciembre de 2025: mismo tamaño (20B) y licencia Apache 2.0, con mejor realismo humano, más detalle natural y mejor renderizado de texto según su ficha. [Ficha](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          'Estos lanzamientos no cambian la tabla de hardware ni las reglas de uso comercial anteriores salvo donde se indica. Revisa cada licencia antes de un uso comercial; esta página es información general, no asesoría jurídica.',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: 'La barrera del hardware (más baja de lo que crees)',
        content: [
          'Si el artículo complementario sobre vídeo te asustó y te alejó de la IA local, esta es la tabla de buenas noticias: las imágenes son simplemente una carga de trabajo mucho más ligera. Una RTX 3060 12GB de segunda mano (unos $220–370 en precios de oferta recientes de eBay; los precios locales varían según el país y los impuestos) cubre las dos primeras filas de abajo. Compáralo con la generación de vídeo, donde 24GB es el nivel cómodo.',
          '¿No sabes dónde se sitúa tu hardware? Estas guías hacen los cálculos: [Calculadora de VRAM](/es/local-llms/vram-calculator-local-llm) para requisitos exactos por modelo, [¿Cuánta VRAM necesitas?](/es/local-llms/how-much-vram-local-llm) para tablas comparativas entre tamaños de modelo, [Mejores GPU para IA local](/es/local-llms/best-gpus-for-local-llms) y [Mejores GPU económicas](/es/local-llms/best-budget-gpus-local-llm) para recomendaciones de hardware, y [GPU vs CPU vs Apple Silicon](/es/local-llms/gpu-vs-cpu-vs-apple-silicon) para comparativas de plataformas.',
        ],
        columns: ['Tu GPU', 'Qué puedes ejecutar'],
        rows: [
          { 'Tu GPU': '8GB de VRAM', 'Qué puedes ejecutar': 'FLUX.1 schnell, SD 3.5, SDXL, Qwen-Image (GGUF) — la mayor parte del menú' },
          { 'Tu GPU': '12–16GB de VRAM', 'Qué puedes ejecutar': 'FLUX.1 dev y Kontext, Qwen-Image a mayor precisión' },
          { 'Tu GPU': '24GB+ de VRAM', 'Qué puedes ejecutar': 'Los modelos anteriores y además FLUX.2 dev (GGUF Q4)' },
        ],
        note:
          'Coste aproximado de hardware: una RTX 3060 12GB de segunda mano aparece en eBay (precios de oferta leídos el 20/11/2026, datos secundarios) entre $220 y $370. La página de eBay no pudo leerse de nuevo el 23/12/2026, así que la cifra es de la lectura anterior. Los precios de las GPU cambian — verifica el precio actual antes de comprar. Los precios en tu país pueden variar según impuestos locales.',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'La realidad del hazlo-tú-mismo: lo que "gratis" te pide',
        content:
          'La misma honestidad que en el artículo complementario sobre vídeo. La generación de imágenes local significa:\n\n**La configuración.** ComfyUI o una interfaz similar, archivos de modelo en las carpetas correctas, algún que otro error de dependencias. Una tarde, no una semana — las configuraciones de imagen son mucho más sencillas que las de vídeo —, pero sigue siendo tu tarde. Los modelos más nuevos necesitan más de un archivo: la página de ejemplos de Flux de ComfyUI, leída el 23/12/2026, coloca los codificadores de texto (t5xxl y clip_l) en models/text_encoders, el VAE en models/vae y el modelo en models/diffusion_models, y cada modelo necesita un flujo de trabajo compatible. Los checkpoints y LoRAs de la comunidad tienen sus propias licencias, distintas de la del modelo base.\n\n**La escritura de prompts.** Sin asistente de prompts integrado, sin presets de estilo, sin filtro de contenido (control total — y responsabilidad total). Tú escribes los prompts. Las guías de PromptQuorum sobre [prompts de sistema vs. prompts de usuario](/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) y [prompt engineering para modelos locales](/es/local-llms/prompt-engineering-for-local-models) cubren los fundamentos que se aplican directamente aquí.\n\n**El acabado.** Escalado (upscaling), corrección de rostros, organización por lotes — herramientas y nodos separados que tú eliges. ¿Quieres un personaje consistente en 30 imágenes? Eso es entrenamiento de LoRA: factible, documentado, pero un proyecto en sí mismo.',
        promptExamples: [
          { label: 'Débil (una frase)', text: 'Un gato' },
          { label: 'Estructurado (lo que necesitan los modelos de imagen)', text: 'Retrato de estudio de un gato pelirrojo con una pequeña bufanda tejida, luz suave de ventana desde la izquierda, profundidad de campo reducida, aspecto de lente 85mm, tonos cálidos otoñales, alto detalle' },
        ],
        note:
          'Sujeto, estilo/medio, iluminación, composición, ambiente — cinco ingredientes, una frase. Estructurar los prompts así es exactamente lo que PromptQuorum automatiza.',
      },
      interfaces: {
        id: 'interfaces',
        title: 'ComfyUI es la interfaz que este artículo da por supuesta; otras cinco merecen conocerse',
        content:
          'Un archivo de modelo necesita una interfaz donde ejecutarse. El directorio de PromptQuorum cubre estas seis; los modelos que carga cada una difieren, así que lee la documentación de la app antes de descargar un modelo.',
        items: [
          '[ComfyUI](/es/power-local-llm/comfyui-review) — interfaz por nodos para flujos de generación de imágenes (Windows, macOS, Linux).',
          '[Stable Diffusion WebUI Forge](/es/power-local-llm/stable-diffusion-forge-review) — fork optimizado de la WebUI de Stable Diffusion para una inferencia más rápida y menor uso de VRAM.',
          '[Fooocus](/es/power-local-llm/fooocus-review) — interfaz simplificada de Stable Diffusion; su README, leído el 23/12/2026, indica el estado del proyecto como «Limited Long-Term Support (LTS) with Bug Fixes Only».',
          '[InvokeAI](/es/power-local-llm/invokeai-review) — interfaz de generación de imágenes para Windows, Linux y macOS bajo Apache 2.0.',
          '[Draw Things](/es/power-local-llm/draw-things-review) — generación local de imágenes en macOS e iOS (la app es de código cerrado; parte de su código se publica en un [repositorio comunitario GPL-3.0](https://github.com/drawthingsai/draw-things-community)).',
          '[DiffusionBee](/es/power-local-llm/diffusionbee-review) — app para Mac empaquetada en un clic para Stable Diffusion local.',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'Para qué sirven realmente las imágenes con IA',
        content:
          'Antes de elegir una puerta, conoce para qué la vas a usar. El mapa realista de casos de uso:\n\n- **Sitios de contenido y blogs:** imágenes destacadas, ilustraciones de artículos, tarjetas de vista previa para redes sociales.\n- **YouTube y redes sociales:** miniaturas, arte de canal, gráficos para publicaciones, creatividades publicitarias — incluyendo variantes rápidas para pruebas A/B.\n- **E-commerce y marketing:** maquetas de producto, escenas de estilo de vida, variantes estacionales de la misma toma.\n- **Materiales de trabajo:** visuales para presentaciones, gráficos para pitch decks, maquetas conceptuales.\n- **Proyectos creativos:** portadas de libros, arte conceptual, mood boards, diseños para impresión bajo demanda.\n- **Edición, no solo creación:** con Qwen-Image-Edit o FLUX Kontext — sustituye fondos, elimina objetos, cambia el estilo de fotos de producto, corrige texto en gráficos.\n\nDos límites honestos: las imágenes con IA aún tienen dificultades con la consistencia exacta de marca en lotes grandes (los LoRA locales ayudan; las herramientas en la nube se están poniendo al día), y cualquier cosa que requiera personas reales, productos reales o precisión factual necesita fotografía, no generación. Consulta también: [AnimateDiff 2026](/es/power-local-llm/animatediff-video-generation-guide).',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: 'La puerta de la nube: dos servicios a considerar',
        content:
          'PromptQuorum eligió Adobe Firefly y getimg.ai porque cubren genuinamente las dos necesidades más comunes en la nube: un servicio sin configuración cuyos datos de entrenamiento Adobe describe como con licencia, y el puente más sencillo entre lo local y la nube. Midjourney y ChatGPT también se usan mucho para generación de imágenes, pero ninguno encaja tan directamente en esas dos necesidades específicas — Firefly y getimg.ai son las opciones más útiles para esta comparativa, no una elección por defecto.',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — entrenado con contenido con licencia, según Adobe',
        content:
          'Adobe afirma que Firefly está entrenado con contenido de Adobe Stock y con licencia abierta para reducir el riesgo de derechos de autor; PromptQuorum no ha evaluado esa afirmación ni las condiciones de indemnización de Adobe. Firefly se integra directamente con Photoshop y el resto de Creative Cloud, así que, si ya trabajas con Creative Cloud, esta es la puerta de la nube. La página de planes de Adobe, leída el 23/12/2026, muestra un plan Free con generaciones diarias limitadas; en España el plan Standard cuesta 11,17 € al mes con IVA incluido por 2.000 créditos generativos. Ideal para: profesionales y agencias que ya trabajan con Creative Cloud.',
        blockquote:
          '**¿Quieres probar una opción de nube sin configuración?** Si no tienes GPU o no quieres gestionar modelos locales, prueba Adobe Firefly antes de comprometerte con una configuración local. [Probar Adobe Firefly →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — la versión en la nube de los modelos locales',
        content:
          'Aquí está el giro que la mayoría de las comparativas se pierden: getimg.ai ejecuta modelos abiertos que de otro modo instalarías localmente (FLUX entre ellos), junto con otros modelos — más de 20 en una sola interfaz — pero en sus GPU en lugar de la tuya. Sin configuración, sin cálculos de VRAM, derechos comerciales incluidos en todos los planes. Si la puerta local te atrae pero tu hardware dice que no, este es el puente. La página de precios, leída el 23/12/2026 desde una dirección IP alemana, no mostraba ningún plan gratuito y daba el plan Entry a 16 € al mes por 8.000 créditos (Core 38 € por 19.000, Plus 85 € por 42.500, Ultra 210 € por 107.500), facturado mensualmente con impuestos incluidos; la facturación anual figura como un 29 % más barata y los precios pueden variar según el país. Ideal para: usuarios curiosos por lo local pero sin la GPU, y cualquiera que quiera variedad de modelos abiertos sin la curva de aprendizaje de ComfyUI.\n\n(Mención honorífica: Ideogram, un servicio en la nube orientado al texto dentro de la imagen. Su [página de planes](https://docs.ideogram.ai/plans-and-billing/available-plans), leída el 23/12/2026, indica que una cuenta nueva solo puede explorar hasta que compres créditos o te suscribas (algunas cuentas elegibles reciben créditos gratuitos semanales); Plus cuesta $20 al mes ($16 con facturación anual) por 2.400 créditos e incluye generación privada.)',
        blockquote:
          '**¿Quieres modelos locales sin tener la GPU?** getimg.ai te da acceso a modelos abiertos como FLUX a través de la nube, sin instalar ComfyUI ni requisitos de VRAM. [Probar getimg.ai →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: 'El punto de equilibrio frente a una suscripción va de unos 11 a unos 37 meses',
        content:
          'El punto de equilibrio depende de lo que ya tengas. La cuenta de PromptQuorum con los precios anteriores: una RTX 3060 12GB de segunda mano a unos $220–370 (precios de oferta de eBay leídos el 20/11/2026) equivale a unos 22–37 meses de Adobe Firefly Standard a $9,99 al mes, o a unos 11–19 meses de Ideogram Plus a $20 al mes. La cuenta no incluye electricidad, el resto del PC ni tu tiempo de configuración, y supone que los créditos mensuales de la suscripción cubren tu volumen: Adobe indica 2.000 créditos en Standard y getimg.ai 8.000 en Entry a 16 € al mes. Los créditos por imagen varían según el modelo, así que cuenta tus propias imágenes antes de comparar. Los precios en tu país pueden variar según impuestos locales.',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: 'Nube o local: ¿cuál es tu puerta?',
        content: 'La versión resumida, mapeada a situaciones comunes:',
        columns: ['Tu situación', 'Recomendación'],
        rows: [
          { 'Tu situación': 'Sin GPU, o menos de 8GB de VRAM', 'Recomendación': 'Nube: getimg.ai (modelos abiertos, sin configuración) o el plan Free de Adobe Firefly para probar' },
          { 'Tu situación': 'Necesitas imágenes ocasionalmente, cero tolerancia a la configuración', 'Recomendación': 'Nube: Adobe Firefly (más sencillo) o getimg.ai (más variedad de modelos)' },
          { 'Tu situación': 'Texto dentro de las imágenes (carteles, miniaturas)', 'Recomendación': 'Local: Qwen-Image' },
          { 'Tu situación': 'Producto comercial a gran escala', 'Recomendación': 'Local: Qwen-Image o FLUX schnell (Apache 2.0) — revisa antes el límite de $1M de SD 3.5 y los términos no comerciales de FLUX dev' },
          { 'Tu situación': 'Trabajo con clientes que preguntan por los datos de entrenamiento', 'Recomendación': 'Nube: Adobe Firefly (datos de entrenamiento con licencia, según Adobe)' },
          { 'Tu situación': 'Trabajo con clientes, productos no lanzados, sensible a la privacidad', 'Recomendación': 'Local — prompts e imágenes se quedan en tu equipo por defecto' },
          { 'Tu situación': 'GPU de 8GB o más, alto volumen, coste marginal $0', 'Recomendación': 'Local: schnell para velocidad, Qwen-Image para texto, SD 3.5 para estilos' },
          { 'Tu situación': 'Personaje/estilo consistente en muchas imágenes', 'Recomendación': 'Local con LoRAs (ecosistema SD 3.5/SDXL)' },
        ],
        blockquote:
          '**¿Sin GPU? Empieza por la nube.** Si todavía no estás seguro, prueba el plan Free de Firefly o usa getimg.ai para experimentar con modelos abiertos sin comprar hardware. [Probar Adobe Firefly →](https://firefly.adobe.com/) · [Probar getimg.ai →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: 'Míralos en acción',
        items: [
          '[FLUX.2 DEV, primera toma de contacto: ¿el mejor modelo de imagen LOCAL hasta ahora?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — resultado generado con FLUX.2 dev ejecutándose localmente.',
          '[Análisis de Qwen-Image: renderiza texto sin fallos y con imágenes de alta calidad](https://www.youtube.com/watch?v=F6roo4QVXeE) — resultado generado que muestra el renderizado de texto de Qwen-Image.',
          '[Guía tutorial de edición de imágenes con Qwen Image Edit: ¿de verdad es mejor que Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — Qwen-Image-Edit y FLUX Kontext comparados en tareas de edición reales.',
          '[Instalar Qwen-Image en ComfyUI localmente: flujo de trabajo gratuito, tutorial sencillo](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — el proceso de configuración real, de principio a fin.',
        ],
        note:
          'Estos son vídeos de terceros, no producidos por PromptQuorum. Se incluyen solo como referencia — no se implica ningún respaldo al canal ni a su otro contenido.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puedo generar imágenes con IA con 8GB de VRAM?',
            a: 'Sí — sin problemas. FLUX.1 schnell, SD 3.5, SDXL y Qwen-Image cuantizado funcionan todos con 8GB. Las imágenes son mucho más ligeras que el vídeo; esta es la mayor diferencia respecto a la comparativa de vídeo de PromptQuorum.',
          },
          {
            q: '¿Hay algún modelo local para generación de imágenes que pueda bajar y usar con mi GPU?',
            a: 'Sí. Qwen-Image, FLUX.1 schnell, Stable Diffusion 3.5 y Z-Image Turbo se descargan de sus repositorios oficiales en Hugging Face y se ejecutan en una interfaz local como ComfyUI. Con 8GB de VRAM funcionan FLUX.1 schnell, SD 3.5, SDXL y Qwen-Image cuantizado (GGUF); la ficha de Z-Image Turbo habla de dispositivos de consumo de 16GB. Las licencias difieren, así que revisa la de cada modelo antes de un uso comercial.',
          },
          {
            q: '¿Qué modelos de imagen locales permiten el uso comercial según su licencia?',
            a: 'Según las fichas de modelo de Hugging Face, Qwen-Image y FLUX.1 schnell figuran con Apache 2.0 y HiDream-O1 con MIT. Lee las condiciones de cada licencia antes del uso comercial.',
          },
          {
            q: '¿Puedo usar Qwen-Image-2.1 comercialmente?',
            a: 'No con la licencia que PromptQuorum leyó el 23/12/2026: la Qwen Research License Agreement define «no comercial» como fines de investigación o evaluación únicamente y exige una licencia comercial aparte del licenciante. Hugging Face etiqueta los anteriores Qwen-Image y Qwen-Image-2512 como Apache 2.0.',
          },
          {
            q: '¿Qué herramientas de imagen en la nube tienen un nivel gratuito?',
            a: 'La página de planes de Adobe, leída el 23/12/2026, muestra un plan Free con generaciones diarias limitadas. La [documentación de Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) indica que una cuenta nueva solo puede explorar hasta que compres créditos o te suscribas (algunas cuentas elegibles reciben créditos gratuitos semanales). La página de precios de getimg.ai, leída el mismo día, no mostraba ningún plan gratuito; los planes de pago empezaban en 16 € al mes (leído desde una dirección IP alemana; los precios pueden variar según el país).',
          },
          {
            q: '¿Pueden los modelos de IA poner texto legible dentro de las imágenes?',
            a: 'Sí — fue un gran avance de 2025–2026. Qwen-Image es la opción local que sus desarrolladores destacan para texto multilingüe (incluidos inglés y chino); servicios en la nube como Ideogram también apuntan al texto dentro de imagen.',
          },
          {
            q: '¿Son privadas mis imágenes generadas en la nube?',
            a: 'Depende del servicio y del plan. La página de planes de Ideogram, leída el 23/12/2026, incluye la generación privada en el plan de pago Plus. Revisa los términos de privacidad actuales de cada servicio antes de generar algo sensible — la generación local mantiene tus prompts e imágenes en tu equipo por defecto; las descargas de modelos y algunos complementos siguen usando la red.',
          },
          {
            q: '¿Puedo editar mis propias fotos con estas herramientas?',
            a: 'Sí. Localmente: Qwen-Image-Edit y FLUX Kontext cambian objetos, fondos, colores y texto a partir de instrucciones en lenguaje sencillo. En la nube, el Generative Fill de Adobe Firefly (dentro de Photoshop) y los endpoints de edición de getimg.ai hacen lo mismo.',
          },
          {
            q: '¿Necesito saber prompt engineering?',
            a: 'Para las herramientas en la nube, no realmente — las instrucciones conversacionales funcionan. Para los modelos locales, los prompts estructurados (sujeto, estilo, iluminación, composición) mejoran drásticamente los resultados; es una habilidad que se aprende, no un talento.',
          },
          {
            q: '¿Local o nube para una pequeña empresa?',
            a: 'Depende de tu volumen y de la GPU que ya tengas. Como ejemplo, una RTX 3060 12GB de segunda mano a unos $220–370 (precios de oferta de eBay leídos el 20/11/2026) equivale a unos 22–37 meses de Adobe Firefly Standard a $9,99 al mes, o a 11–19 meses de Ideogram Plus a $20, sin contar electricidad ni el resto del PC. Sin GPU y con uso ocasional: nube — Adobe Firefly si trabajas con Creative Cloud, getimg.ai si quieres variedad de modelos. Con mucho volumen o si la confidencialidad con el cliente importa, una GPU de segunda mano y Qwen-Image pueden merecer la pena.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'El veredicto',
        content:
          'Ve a lo local si tienes (o vas a comprar) una GPU de 8GB o más, generas imágenes regularmente, y quieres privacidad, coste marginal cero y control creativo total. Qwen-Image es una base sólida — Apache 2.0, renderizado de texto sólido — con FLUX para fotorrealismo (ten en cuenta la división de licencia por variante) y SD 3.5 por su amplio ecosistema de estilos.\n\nVe a la nube si quieres resultados en los próximos cinco minutos, generas ocasionalmente, o no tienes GPU. Adobe afirma que Firefly está entrenado con contenido de Adobe Stock y con licencia abierta para reducir el riesgo de derechos de autor; PromptQuorum no ha evaluado esa afirmación ni las condiciones de indemnización de Adobe. getimg.ai es el puente para cualquiera al que le guste la idea de los modelos abiertos pero no la idea de instalarlos.\n\nY si el vídeo es lo siguiente en tu lista — esa es otra conversación de hardware distinta. Lee el artículo complementario: [Generación de vídeo con IA local vs. la nube](/es/power-local-llm/local-ai-video-generation-vs-cloud).',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[FLUX.1 schnell en Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — ficha oficial del modelo y licencia Apache 2.0.',
          '[Licencia de FLUX.1 dev](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — términos oficiales de la licencia no comercial.',
          '[FLUX.2 dev en Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev) — ficha oficial del modelo.',
          '[Stable Diffusion 3.5 Large en Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — ficha oficial del modelo y términos de la Licencia Comunitaria.',
          '[Qwen-Image en Hugging Face](https://huggingface.co/Qwen/Qwen-Image) — ficha oficial del modelo y licencia Apache 2.0.',
          '[Qwen-Image-Edit en Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) — ficha oficial del modelo.',
          '[HiDream-O1 en Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — ficha oficial del modelo y licencia MIT.',
          '[Adobe Firefly](https://firefly.adobe.com/) — página oficial de producto.',
          '[Precios de getimg.ai](https://getimg.ai/pricing) — detalles oficiales de planes y precios, leídos el 23/12/2026 (precios en euros para una dirección IP alemana).',
          '[FLUX.2 [klein] 4B en Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — ficha oficial y licencia Apache 2.0.',
          '[FLUX 3 Image Klein en Hugging Face](https://huggingface.co/black-forest-labs/flux-3-image-klein) — ficha oficial y términos de la FLUX Kommunity License.',
          '[Qwen-Image-2512 en Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2512) — ficha oficial.',
          '[Planes de Adobe Firefly](https://www.adobe.com/products/firefly/plans.html) — nombres, precios y plan Free, leídos el 23/12/2026.',
          '[Planes y créditos de Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) — página oficial de planes, leída el 23/12/2026.',
          '[LICENSE de Qwen-Image-2.1 en Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement, leída el 23/12/2026.',
          '[Z-Image-Turbo en Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — ficha oficial y licencia Apache 2.0, leídas el 23/12/2026.',
          '[Ejemplos de Flux de ComfyUI](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — nombres de archivo y carpetas de codificadores de texto, VAE y modelo, leídos el 23/12/2026.',
          '[Fooocus en GitHub](https://github.com/lllyasviel/Fooocus) — estado del proyecto en el README, leído el 23/12/2026.',
          '[eBay: RTX 3060 12GB usadas](https://www.ebay.com/shop/rtx-3060-12gb) — precios de oferta leídos el 20/11/2026 (datos secundarios).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[AnimateDiff 2026: anima cualquier modelo Stable Diffusion](/es/power-local-llm/animatediff-video-generation-guide) — análisis a fondo de una sola herramienta para convertir el checkpoint elegido aquí en un breve clip animado.',
          '[Generación de vídeo con IA local vs. la nube](/es/power-local-llm/local-ai-video-generation-vs-cloud) — el artículo complementario, misma estructura, para vídeo en lugar de imágenes.',
          '[Calculadora de VRAM para modelos locales](/es/local-llms/vram-calculator-local-llm) — requisitos exactos de VRAM por modelo y cuantización.',
          '[¿Cuánta VRAM necesitas?](/es/local-llms/how-much-vram-local-llm) — tablas comparativas entre tamaños de modelo de 7B a 70B.',
          '[Mejores GPU para IA local en 2026](/es/local-llms/best-gpus-for-local-llms) — recomendaciones de hardware por nivel de presupuesto.',
          '[Mejores GPU económicas para IA local](/es/local-llms/best-budget-gpus-local-llm) — opciones de hardware de nivel de entrada.',
          '[GPU vs CPU vs Apple Silicon](/es/local-llms/gpu-vs-cpu-vs-apple-silicon) — comparativa de plataformas para inferencia local.',
          '[Prompts de sistema vs. prompts de usuario](/es/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — fundamentos de estructuración de prompts que se aplican también a los prompts de imagen.',
          '[Prompt engineering para modelos locales](/es/local-llms/prompt-engineering-for-local-models) — técnicas de prompts estructurados.',
          '[Reseña de Modly](/es/power-local-llm/modly-review) — una app de escritorio que convierte una imagen o un prompt de texto en una malla 3D con modelos de IA descargables (las licencias varían según el modelo) en tu propia GPU, un paso más allá de la generación de imágenes en 2D.',
        ],
      },
    },
  },
  fr: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-fr.webp',
    title: 'Les images IA locales sont gratuites. Les images IA cloud sont instantanées. Votre GPU décide.',
    seoTitle: 'IA d’images locale 2026 : FLUX vs SD 3.5 vs cloud',
    intro:
      'Les modèles d’images ouverts tournent désormais confortablement sur des GPU grand public — FLUX, Stable Diffusion 3.5 et Qwen-Image génèrent des images en local, sans abonnement ni coût par image. Les services cloud offrent en échange un flux de travail dans le navigateur et aucune exigence matérielle. Ce guide compare les principales familles de modèles locaux sur les conditions de licence, les besoins en VRAM et les cas d’usage réels, puis examine deux services cloud qui valent leur prix — avec les clauses de licence et les tarifs que la plupart des comparatifs omettent.',
    metaDescription:
      'FLUX, SD 3.5, Qwen-Image et Z-Image Turbo sur votre GPU, ou Adobe Firefly et getimg.ai dans le cloud : VRAM, licences, usage commercial et prix comparés.',
    twitterDescription:
      'Génération d’images IA locale 2026 : FLUX, SD 3.5, Qwen-Image comparés sur licence, VRAM et qualité — et quand un service cloud comme Adobe Firefly est le meilleur choix.',
    audience:
      'Créateurs et développeurs qui hésitent entre exécuter des modèles de génération d’images à poids ouverts sur leur propre GPU ou utiliser un service cloud — couvre les exigences matérielles, les clauses de licence et les cas d’usage réels.',
    readTime: '10 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'génération d’images IA locale',
    targetKeywords: [
      'génération d’images ia locale 2026',
      'flux vs stable diffusion vs qwen-image',
      'meilleur modèle d’image open source 2026',
      'licence flux schnell vs flux dev',
      'générer des images ia en local',
      'vram requise qwen-image',
      'licence stable diffusion 3.5',
      'gpu génération d’image locale',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-Image et FLUX.1 schnell (tous deux Apache 2.0) conviennent pour débuter dès 8 Go de VRAM. Qwen-Image-2.1 limite l’usage commercial selon la licence lue par PromptQuorum le 23/12/2026 ; FLUX dev et SD 3.5 le limitent selon leurs licences publiées. Sans GPU, un service cloud convient.**',
    quickAnswerTop: {
      fr: {
        question: 'Faut-il générer des images IA en local ou utiliser un service cloud ?',
        answer:
          'Générez en local si vous avez un GPU de 8 Go+ et voulez des générations illimitées à 0 $ — Qwen-Image (Apache 2.0, rendu de texte solide) ou FLUX.1 schnell (Apache 2.0, rapide) sont des points de départ raisonnables. Utilisez un service cloud sans GPU, pour un fournisseur dont les données d’entraînement sont décrites comme sous licence (Adobe l’affirme pour Firefly), ou pour un résultat en cinq minutes sans aucune installation.',
        bullets: [
          'Moins de 8 Go de VRAM → un service cloud est le choix pratique, même si les images demandent bien moins de matériel que la vidéo.',
          '8 Go de VRAM → FLUX.1 schnell, Stable Diffusion 3.5, SDXL ou Qwen-Image (quantifié GGUF) — l’essentiel du menu local passe déjà.',
          '12-16 Go de VRAM → FLUX.1 dev et Kontext (licence non commerciale), Qwen-Image en précision supérieure.',
          'Usage commercial au-delà de 1 M$ de revenus → vérifiez la licence non commerciale de FLUX dev/Kontext et le plafond de 1 M$ de SD 3.5 avant de choisir ; le texte Apache 2.0 de Qwen-Image et FLUX schnell ne fixe pas de plafond de revenus, mais Qwen-Image-2.1 est limité à la recherche ou à l’évaluation.',
          'Texte lisible dans l’image → essayez Qwen-Image en local ; ses développeurs annoncent un bon rendu de texte.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Points clés', anchor: '#key-takeaways' },
      { label: 'Pourquoi 2026 est l’année où l’image locale est devenue sérieuse', anchor: '#market-context' },
      { label: 'La voie locale : trois familles de modèles gratuits', anchor: '#local-models' },
      { label: 'FLUX (Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL (Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image (Alibaba)', anchor: '#qwen-image' },
      { label: 'À surveiller : HiDream-O1 (Dev-2604)', anchor: '#one-to-watch' },
      { label: 'Nouveautés récentes', anchor: '#newer-releases' },
      { label: 'Le seuil matériel', anchor: '#hardware-gate' },
      { label: 'La réalité du DIY : ce que « gratuit » exige de vous', anchor: '#diy-reality' },
      { label: 'ComfyUI et cinq autres interfaces', anchor: '#interfaces' },
      { label: 'À quoi servent vraiment les images IA', anchor: '#use-cases' },
      { label: 'La voie cloud : deux services à considérer', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: 'Seuil de rentabilité face à un abonnement', anchor: '#volume-cost' },
      { label: 'Cloud ou local : quelle voie est la vôtre ?', anchor: '#decision-guide' },
      { label: 'Les voir en action', anchor: '#video-roundup' },
      { label: 'FAQ', anchor: '#faq' },
      { label: 'Le verdict', anchor: '#verdict' },
      { label: 'Sources', anchor: '#sources' },
      { label: 'Pour aller plus loin', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Qwen-Image est un modèle d’image local sous licence Apache 2.0, au rendu de texte solide.** Le texte ne fixe pas de plafond de revenus ; la licence de Qwen-Image-2.1 (lue le 23/12/2026) n’autorise que l’usage non commercial.',
          '**La licence de FLUX varie selon la variante.** FLUX.1 schnell est Apache 2.0 (usage commercial permis dans les conditions de cette licence) ; FLUX.1/2 dev et Kontext utilisent la licence non commerciale de Black Forest Labs — l’usage commercial du modèle lui-même exige une licence payante, tandis que le texte de la licence FLUX.1 [dev] autorise sous conditions l’usage commercial des sorties générées.',
          '**Stable Diffusion 3.5 dispose de l’écosystème local le plus riche** (LoRAs, ControlNets, tutoriels), mais sa Community License plafonne l’usage commercial gratuit à 1 M$ de revenus annuels.',
          '**8 Go de VRAM couvrent l’essentiel du menu local.** Les images demandent bien moins de matériel que la vidéo — un GPU qui peine sur la génération vidéo gère la plupart des modèles d’image sans difficulté.',
          '**PromptQuorum n’a aucune relation d’affiliation avec les services cités dans cet article.** Tous les liens sont de simples liens de référence qui ne rapportent aucune commission, quel que soit le mérite du service.',
          '**La confidentialité dépend du forfait.** La page des forfaits d’Ideogram, lue le 23/12/2026, associe la génération privée au forfait payant Plus ; la génération locale garde par défaut vos prompts et vos images sur votre machine.',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: 'Pourquoi 2026 est l’année où l’image locale est devenue sérieuse',
        content:
          'Les modèles d’image ouverts ont rattrapé leur retard — et dans certaines catégories, pris de l’avance. HiDream-O1, un modèle (8B) publié sous licence MIT en mai 2026, a une variante Dev-2604 qui, selon sa fiche, a débuté à la 8e place de l’arène text-to-image d’Artificial Analysis (affirmation de la fiche, non confirmée). Qwen-Image d’Alibaba rend bien le texte lisible dans les images. Et les modèles d’édition — Qwen-Image-Edit, FLUX Kontext — modifient désormais objets, arrière-plans et texte dans des photos existantes à partir d’une simple instruction en langage naturel, en local et gratuitement.\n\nLe cloud a aussi son histoire 2026 : le marché s’est consolidé autour de quelques acteurs sérieux, les forfaits payants d’entrée démarrent autour de 10 € par mois (Adobe Firefly Standard : 11,08 € par mois TTC, lu le 23/12/2026), et Adobe met en avant auprès des entreprises les données d’entraînement sous licence de Firefly. Les deux voies sont réellement bonnes. La question est de savoir laquelle vous convient — et contrairement à la vidéo, le seuil matériel pour l’image est assez bas pour rendre la voie locale réaliste pour bien plus de monde.',
      },
      localModels: {
        id: 'local-models',
        title: 'La voie locale : trois familles de modèles gratuits',
        content:
          'Les trois tournent via ComfyUI (ou une interface locale similaire) sur votre propre machine. Comme pour la génération vidéo : ce sont des modèles de diffusion, pas des LLM — ils ne fonctionnent pas dans Ollama.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen-Image est un modèle d’image local solide et polyvalent en 2026 — Apache 2.0, rendu de texte solide — tandis que FLUX l’emporte sur le photoréalisme (avec des réserves de licence selon la variante) et Stable Diffusion 3.5 sur la richesse de l’écosystème.' },
          { type: 'plain-terms', text: 'Pour une seule réponse : prenez un GPU de 8 Go+ et lancez Qwen-Image. Il utilise la licence permissive Apache 2.0 et offre un rendu de texte solide.' },
        ],
        columns: ['Famille', 'Licence', 'VRAM', 'Point fort'],
        rows: [
          { 'Famille': 'FLUX (Black Forest Labs)', 'Licence': 'Variable — schnell est Apache 2.0, dev/Kontext sont non commerciaux sans licence payante', 'VRAM': '8 Go (schnell) à 24 Go (FLUX.2 dev)', 'Point fort': 'Référence en photoréalisme ; Kontext en tête pour l’édition locale' },
          { 'Famille': 'Stable Diffusion 3.5 + SDXL (Stability AI)', 'Licence': 'Stability Community License — gratuite sous 1 M$ de revenus', 'VRAM': '8-12 Go', 'Point fort': 'Écosystème LoRA/ControlNet local le plus riche' },
          { 'Famille': 'Qwen-Image (Alibaba)', 'Licence': 'Apache 2.0 (Qwen-Image, -2512)', 'VRAM': '8 Go (GGUF) à 24 Go (pleine précision)', 'Point fort': 'Rendu solide du texte lisible dans l’image' },
        ],
        note:
          'Téléchargez ces modèles uniquement depuis les dépôts officiels liés ci-dessous — les sites tiers de « téléchargement gratuit » reconditionnent les modèles avec on ne sait quoi à l’intérieur.',
      },
      flux: {
        id: 'flux',
        title: 'FLUX (Black Forest Labs) — la référence photoréalisme, avec des niveaux de licence',
        content:
          'La famille FLUX est la référence par défaut pour le travail d’image local sérieux. FLUX.2 [dev] (32B) domine sur le photoréalisme et la haute résolution, combinant jusqu’à 10 images de référence tout en gardant personnage, produit et style cohérents. FLUX.1 [schnell] génère des images de qualité en 1 à 4 étapes avec seulement 8 Go de VRAM. FLUX.1 Kontext est le leader local pour l’édition d’images existantes.\n\n**Licence — lisez bien ce point : la famille se divise en plusieurs licences.** FLUX.1 [schnell] est Apache 2.0, qui permet l’usage commercial dans les conditions de sa licence. FLUX.1/2 [dev] et Kontext utilisent la licence non commerciale de Black Forest Labs — exploiter le modèle lui-même dans un produit ou service commercial exige une licence payante auprès de BFL. Pour FLUX.1 [dev], le texte de la licence (v1.1.1) autorise par ailleurs l’usage des sorties générées à toute fin, y compris commerciale, si vous respectez ses conditions (filtrage ou revue du contenu, mention de l’usage de l’IA lorsque la loi l’exige) ; lisez vous-même les licences de FLUX.2 [dev] et Kontext. « Poids ouverts » ne signifie pas « autorisé commercialement » ici.\n\nMatériel : 8 Go (schnell), 12-16 Go (dev/Kontext), 24 Go (FLUX.2 dev, GGUF Q4).',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL (Stability AI) — la carte de l’écosystème',
        content:
          'SD 3.5 (8B Large / 2.5B Medium) n’est plus le leader en qualité, mais possède ce que les autres n’ont pas : l’écosystème le plus riche de l’IA locale. Des années de LoRAs communautaires (petits fichiers additionnels qui apprennent au modèle un style, un personnage ou un rendu produit), de ControlNets et de tutoriels font que, quoi que vous vouliez créer, quelqu’un a déjà construit les briques.\n\nMatériel : 8-12 Go selon la variante ; SDXL tourne sans problème sur 8 Go.\n\nLicence : Stability Community License — gratuite pour un usage commercial si vos revenus annuels sont sous 1 M$ ; au-delà, une Enterprise License est nécessaire. Adaptée aux freelances et petites entreprises ; une vraie contrainte à grande échelle.',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image (Alibaba) — Apache 2.0 et solide en rendu de texte',
        content:
          'Alibaba a ouvert Qwen-Image (20B) en open source en août 2025 sous Apache 2.0 ; le texte de la licence ne fixe ni seuil de revenus ni clause non commerciale. Sa spécialité est un point où la plupart des modèles échouent encore : du texte lisible et correctement orthographié dans l’image, en plusieurs langues. Affiches, panneaux, infographies et miniatures avec titres sont les usages que ses développeurs mettent en avant.\n\nBonus : Qwen-Image-Edit effectue des retouches précises, guidées par prompt, sur des photos existantes — changer la couleur d’un objet, remplacer un arrière-plan, corriger du texte — en préservant tout le reste.\n\nMatériel : 8 Go (quantifié GGUF) à 24 Go (pleine précision). Licence : Apache 2.0 — permissive ; lisez tout de même le texte de la licence avant un usage commercial.\n\n**Toutes les versions de Qwen-Image ne sont pas sous Apache 2.0.** Qwen-Image-2.1 (publié le 20 septembre 2026) relève de la Qwen Research License Agreement. PromptQuorum a lu son fichier LICENSE le 23/12/2026 : il définit « non commercial » comme la recherche ou l’évaluation uniquement et exige, pour un usage commercial, une licence distincte demandée au concédant. Hugging Face indique Apache 2.0 pour Qwen-Image et Qwen-Image-2512.',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: 'À surveiller : HiDream-O1 (Dev-2604)',
        content:
          'Publié en mai 2026 sous licence MIT — encore plus permissive qu’Apache 2.0 — HiDream-O1 (8B) a une variante Dev-2604 qui, selon sa fiche, a débuté à la 8e place de l’arène text-to-image d’Artificial Analysis. Il est jeune, l’écosystème est mince, et le support à long terme n’est pas prouvé (le classement ne provient que de la fiche du modèle, lue le 23/12/2026 — à considérer comme non confirmé). Mais si la trajectoire se confirme, cette liste sera réécrite d’ici un an.',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: 'Nouveautés à connaître (Qwen-Image-2.1, Z-Image Turbo, FLUX.2 [klein])',
        content: 'Cinq autres sorties méritent d’être connues. Les informations ci-dessous proviennent des fiches officielles Hugging Face et des fichiers de licence lus par PromptQuorum le 23/12/2026, et sont déclarées par les développeurs.',
        items: [
          '**Qwen-Image-2.1** — publié le 20 septembre 2026 selon son fichier de licence ; son README décrit 7B paramètres dans le composant de génération visuelle et jusqu’à 10 images de référence. La Qwen Research License Agreement limite l’usage à la recherche ou à l’évaluation et renvoie l’usage commercial à une demande de licence distincte : les conditions Apache 2.0 du Qwen-Image d’origine ne s’appliquent donc pas. [Fiche](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0, 6B paramètres ; sa fiche mentionne 8 évaluations de fonction, un encombrement compatible avec les appareils grand public de 16 Go de VRAM et un rendu de texte bilingue (chinois et anglais). [Fiche](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0, 4 Md de paramètres ; Black Forest Labs indique qu’il fonctionne avec environ 13 Go de VRAM (classe RTX 3090/4070 et au-delà) et peut générer en moins d’une seconde sur du matériel adapté. Les variantes [klein] 9B utilisent une licence non commerciale. [Fiche](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5,6B de poids ouverts sous la FLUX Kommunity License v1.0 (usage non commercial, plus génération commerciale de sorties pour les utilisateurs éligibles sous 5 M US$ de revenu brut annualisé ; les autres usages exigent une licence commerciale). Sa fiche indique 25–31 Go de mémoire GPU maximale dans son banc d’essai (B200, 1024×1024) : ce n’est donc pas une option 8 Go. [Fiche](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — la mise à jour de Qwen-Image de décembre 2025 : même taille (20B) et licence Apache 2.0, avec un meilleur réalisme humain, plus de détails naturels et un meilleur rendu de texte selon sa fiche. [Fiche](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          'Ces sorties ne modifient ni le tableau matériel ni les règles d’usage commercial ci-dessus, sauf mention contraire. Vérifiez chaque licence avant un usage commercial ; cette page est une information générale, pas un conseil juridique.',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: 'Le seuil matériel (plus bas que vous ne le pensez)',
        content: [
          'Si l’article vidéo associé vous a effrayé, voici le tableau qui rassure : les images représentent une charge de travail bien plus légère. Une RTX 3060 12 Go d’occasion (environ 220-370 $ selon les prix demandés récents sur eBay, prix US) couvre les deux premières lignes ci-dessous. À comparer à la génération vidéo, où 24 Go est le palier confortable.',
          'Vous ne savez pas où se situe votre matériel ? Ces guides font le calcul : [Calculateur de VRAM](/fr/local-llms/vram-calculator-local-llm) pour les besoins exacts par modèle, [Combien de VRAM vous faut-il ?](/fr/local-llms/how-much-vram-local-llm) pour des graphiques par taille de modèle, [Meilleurs GPU pour l’IA locale](/fr/local-llms/best-gpus-for-local-llms) et [Meilleurs GPU petit budget](/fr/local-llms/best-budget-gpus-local-llm) pour des choix matériels, et [GPU vs CPU vs Apple Silicon](/fr/local-llms/gpu-vs-cpu-vs-apple-silicon) pour les comparatifs de plateformes.',
        ],
        columns: ['Votre GPU', 'Ce que vous pouvez exécuter'],
        rows: [
          { 'Votre GPU': '8 Go de VRAM', 'Ce que vous pouvez exécuter': 'FLUX.1 schnell, SD 3.5, SDXL, Qwen-Image (GGUF) — l’essentiel du menu' },
          { 'Votre GPU': '12-16 Go de VRAM', 'Ce que vous pouvez exécuter': 'FLUX.1 dev et Kontext, Qwen-Image en précision supérieure' },
          { 'Votre GPU': '24 Go+ de VRAM', 'Ce que vous pouvez exécuter': 'Les modèles ci-dessus, plus FLUX.2 dev (GGUF Q4)' },
        ],
        note:
          'Coût matériel approximatif (prix US) : une RTX 3060 12 Go d’occasion est affichée sur eBay (prix demandés lus le 20/11/2026, données secondaires) autour de 220-370 $. La page eBay n’a pas pu être relue le 23/12/2026 ; le chiffre date donc de la lecture précédente. Les prix des GPU évoluent — vérifiez le tarif actuel avant d’acheter. Prix en dollars US ; les prix en France peuvent varier.',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'La réalité du DIY : ce que « gratuit » exige de vous',
        content:
          'Même honnêteté que dans l’article vidéo associé. La génération d’images en local implique :\n\n**L’installation.** ComfyUI ou une interface similaire, les fichiers de modèles au bon endroit, une erreur de dépendance de temps en temps. Une soirée, pas une semaine — les installations image sont bien plus simples que la vidéo — mais votre soirée quand même. Les modèles récents demandent plus d’un fichier : la page d’exemples Flux de ComfyUI, lue le 23/12/2026, place les encodeurs de texte (t5xxl et clip_l) dans models/text_encoders, le VAE dans models/vae et le modèle dans models/diffusion_models, et chaque modèle exige un workflow adapté. Les checkpoints et LoRAs de la communauté ont leurs propres licences, distinctes de celle du modèle de base.\n\n**Le prompting.** Aucune aide au prompt intégrée, aucun préréglage de style, aucun filtre de contenu (contrôle total — et responsabilité totale). Vous écrivez vos prompts vous-même. Les guides de PromptQuorum sur [prompts système vs prompts utilisateur](/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) et [le prompt engineering pour les modèles locaux](/fr/local-llms/prompt-engineering-for-local-models) couvrent les fondamentaux directement transposables.\n\n**La finition.** Upscaling, correction des visages, organisation des lots — des outils et nodes séparés que vous choisissez vous-même. Vous voulez un personnage cohérent sur 30 images ? C’est l’entraînement LoRA : faisable, documenté, mais un vrai projet.',
        promptExamples: [
          { label: 'Faible (une ligne)', text: 'Un chat' },
          { label: 'Structuré (ce dont les modèles d’image ont besoin)', text: 'Portrait studio d’un chat roux avec une petite écharpe tricotée, lumière douce de fenêtre venant de la gauche, faible profondeur de champ, rendu objectif 85 mm, tons chauds d’automne, détails élevés' },
        ],
        note:
          'Sujet, style/support, éclairage, composition, ambiance — cinq ingrédients, une phrase. Structurer les prompts ainsi est exactement ce que PromptQuorum automatise.',
      },
      interfaces: {
        id: 'interfaces',
        title: 'ComfyUI est l’interface que suppose cet article, cinq autres méritent d’être connues',
        content:
          'Un fichier de modèle a besoin d’une interface pour tourner. Le répertoire de PromptQuorum couvre ces six interfaces ; les modèles que chacune charge diffèrent, lisez donc la documentation de l’application avant de télécharger un modèle.',
        items: [
          '[ComfyUI](/fr/power-local-llm/comfyui-review) — interface à nœuds pour les workflows de génération d’images (Windows, macOS, Linux).',
          '[Stable Diffusion WebUI Forge](/fr/power-local-llm/stable-diffusion-forge-review) — fork optimisé de la WebUI Stable Diffusion pour une inférence plus rapide et une moindre consommation de VRAM.',
          '[Fooocus](/fr/power-local-llm/fooocus-review) — interface Stable Diffusion simplifiée ; son README, lu le 23/12/2026, indique le statut du projet « Limited Long-Term Support (LTS) with Bug Fixes Only ».',
          '[InvokeAI](/fr/power-local-llm/invokeai-review) — interface de génération d’images sous Apache 2.0 pour Windows, Linux et macOS.',
          '[Draw Things](/fr/power-local-llm/draw-things-review) — génération d’images en local sur macOS et iOS (l’application est à code fermé ; une partie de son code est publiée dans un [dépôt communautaire GPL-3.0](https://github.com/drawthingsai/draw-things-community)).',
          '[DiffusionBee](/fr/power-local-llm/diffusionbee-review) — application Mac prête à l’emploi en un clic pour Stable Diffusion en local.',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'À quoi servent vraiment les images IA',
        content:
          'Avant de choisir une voie, sachez à quoi elle doit servir. La carte des usages réalistes :\n\n- **Sites de contenu et blogs :** images d’en-tête, illustrations d’articles, cartes de prévisualisation sociale.\n- **YouTube et réseaux sociaux :** miniatures, visuels de chaîne, graphismes de posts, créations publicitaires — y compris des variantes A/B rapides.\n- **E-commerce et marketing :** mockups produits, mises en scène lifestyle, variantes saisonnières d’une même photo.\n- **Supports de travail :** visuels de présentation, graphismes de pitch-deck, mockups conceptuels.\n- **Projets créatifs :** couvertures de livres, concept art, mood boards, designs print-on-demand.\n- **Édition, pas seulement création :** avec Qwen-Image-Edit ou FLUX Kontext — remplacer des arrière-plans, retirer des objets, restyliser des photos produit, corriger du texte dans un graphisme.\n\nDeux limites honnêtes : les images IA peinent encore sur la cohérence de marque exacte à grande échelle (les LoRAs locaux aident ; les outils cloud rattrapent leur retard), et tout ce qui exige de vraies personnes, de vrais produits ou une exactitude factuelle nécessite de la photographie, pas de la génération. Voir aussi : [AnimateDiff](/fr/power-local-llm/animatediff-video-generation-guide).',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: 'La voie cloud : deux services à considérer',
        content:
          'PromptQuorum a choisi Adobe Firefly et getimg.ai car ils couvrent véritablement les deux besoins cloud les plus courants : un service sans installation dont Adobe décrit les données d’entraînement comme sous licence, et le pont le plus simple entre local et cloud. Midjourney et ChatGPT sont eux aussi largement utilisés pour la génération d’images, mais aucun des deux ne répond aussi directement à ces deux besoins spécifiques — Firefly et getimg.ai sont les choix les plus pertinents pour ce comparatif, pas un défaut par principe.',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — entraîné sur des contenus sous licence, selon Adobe',
        content:
          'Adobe affirme que Firefly est entraîné sur Adobe Stock et du contenu sous licence ouverte pour réduire le risque de droits d’auteur ; PromptQuorum n’a évalué ni cette affirmation ni les conditions d’indemnisation d’Adobe. Firefly s’intègre directement à Photoshop et au reste de Creative Cloud : si vous travaillez déjà dans Creative Cloud, c’est la voie cloud à choisir. La page des forfaits d’Adobe, lue le 23/12/2026, indique un forfait Free avec des générations quotidiennes limitées ; en France, le forfait Standard coûte 11,08 € par mois TTC pour 2 000 crédits génératifs. Idéal pour : les professionnels et les agences qui travaillent déjà dans Creative Cloud.',
        blockquote:
          '**Envie d’essayer une option cloud sans installation ?** Sans GPU, ou pour éviter de gérer des modèles locaux, essayez Adobe Firefly avant de vous lancer dans une installation locale. [Essayer Adobe Firefly →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — la version cloud des modèles locaux',
        content:
          'Voici la nuance que la plupart des comparatifs manquent : getimg.ai fait tourner des modèles ouverts que vous installeriez sinon en local (FLUX parmi eux), aux côtés d’autres modèles — plus de 20 dans une seule interface — mais sur ses GPU, pas les vôtres. Aucune installation, aucun calcul de VRAM, droits commerciaux inclus sur tous les forfaits. Si la voie locale vous tente mais que votre matériel dit non, voici le pont. La page des tarifs, lue le 23/12/2026 depuis une adresse IP allemande, n’affichait aucun forfait gratuit et donnait Entry à 16 € par mois pour 8 000 crédits (Core 38 € pour 19 000, Plus 85 € pour 42 500, Ultra 210 € pour 107 500), facturé mensuellement, taxes comprises ; la facturation annuelle est indiquée 29 % moins chère et les prix peuvent varier selon le pays. Idéal pour : les curieux du local sans GPU, et quiconque veut la variété des modèles ouverts sans la courbe d’apprentissage de ComfyUI.\n\n(Mention honorable : Ideogram, un service cloud orienté texte dans l’image. Sa [page des forfaits](https://docs.ideogram.ai/plans-and-billing/available-plans), lue le 23/12/2026, indique qu’un nouveau compte ne peut que parcourir tant que vous n’achetez pas de crédits ou ne vous abonnez pas (certains comptes éligibles reçoivent des crédits gratuits hebdomadaires) ; Plus coûte 20 $ par mois (16 $ en facturation annuelle) pour 2 400 crédits et inclut la génération privée.)',
        blockquote:
          '**Envie des modèles locaux sans posséder de GPU ?** getimg.ai vous donne accès à des modèles ouverts comme FLUX via le cloud, sans installation ComfyUI ni exigence de VRAM. [Essayer getimg.ai →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: 'Le seuil de rentabilité face à un abonnement va d’environ 11 à 37 mois',
        content:
          'Le seuil de rentabilité dépend de ce que vous possédez déjà. Le calcul de PromptQuorum à partir des prix ci-dessus : une RTX 3060 12 Go d’occasion à environ 220-370 $ (prix demandés sur eBay lus le 20/11/2026) équivaut à environ 22-37 mois d’Adobe Firefly Standard à 9,99 $ par mois, ou à environ 11-19 mois d’Ideogram Plus à 20 $ par mois. Le calcul exclut l’électricité, le reste du PC et votre temps d’installation, et suppose que les crédits mensuels de l’abonnement couvrent votre volume : Adobe indique 2 000 crédits pour Standard, getimg.ai 8 000 pour Entry à 16 € par mois. Les crédits par image varient selon le modèle ; comptez vos propres images avant de comparer. Prix en dollars US ; les prix en France peuvent varier.',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: 'Cloud ou local : quelle voie est la vôtre ?',
        content: 'En bref, selon votre situation :',
        columns: ['Votre situation', 'Recommandation'],
        rows: [
          { 'Votre situation': 'Aucun GPU, ou moins de 8 Go de VRAM', 'Recommandation': 'Cloud : getimg.ai (modèles ouverts, sans installation) ou le forfait Free d’Adobe Firefly pour tester' },
          { 'Votre situation': 'Besoin d’images occasionnel, aucune tolérance à l’installation', 'Recommandation': 'Cloud : Adobe Firefly (le plus simple) ou getimg.ai (le plus grand choix de modèles)' },
          { 'Votre situation': 'Texte dans les images (affiches, miniatures)', 'Recommandation': 'Local : Qwen-Image' },
          { 'Votre situation': 'Produit commercial à grande échelle', 'Recommandation': 'Local : Qwen-Image ou FLUX schnell (Apache 2.0) — vérifiez d’abord le plafond de 1 M$ de SD 3.5 et les conditions non commerciales de FLUX dev' },
          { 'Votre situation': 'Travail client où les clients interrogent les données d’entraînement', 'Recommandation': 'Cloud : Adobe Firefly (données d’entraînement décrites par Adobe comme sous licence)' },
          { 'Votre situation': 'Travail client, produits non lancés, sensible côté confidentialité', 'Recommandation': 'Local — prompts et images restent par défaut sur votre machine. Pour des données personnelles ou de la documentation sensible, les questions-réponses de la CNIL sur l’IA générative (lues le 23/12/2026) jugent généralement plus opportun et plus sécurisé de privilégier un déploiement sur site (« on premise »), tout en notant que son coût fait souvent préférer un système hébergé ([questions-réponses de la CNIL sur l’IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).' },
          { 'Votre situation': 'GPU 8 Go+, volume élevé, coût marginal de 0 $', 'Recommandation': 'Local : schnell pour la vitesse, Qwen-Image pour le texte, SD 3.5 pour les styles' },
          { 'Votre situation': 'Personnage/style cohérent sur de nombreuses images', 'Recommandation': 'Local avec LoRAs (écosystème SD 3.5/SDXL)' },
        ],
        blockquote:
          '**Pas de GPU ? Commencez par le cloud.** En cas de doute, essayez le forfait Free de Firefly ou utilisez getimg.ai pour expérimenter des modèles ouverts sans acheter de matériel. [Essayer Adobe Firefly →](https://firefly.adobe.com/) · [Essayer getimg.ai →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: 'Les voir en action',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — sorties générées par FLUX.2 dev en local.',
          '[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE) — sorties générées illustrant le rendu de texte de Qwen-Image.',
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — Qwen-Image-Edit et FLUX Kontext comparés sur des tâches d’édition réelles.',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — le processus d’installation complet, de bout en bout.',
        ],
        note:
          'Ce sont des vidéos tierces, non produites par PromptQuorum. Incluses à titre de référence uniquement — aucune approbation de la chaîne ou de son autre contenu n’est impliquée.',
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: 'Puis-je générer des images IA avec 8 Go de VRAM ?',
            a: 'Oui — sans difficulté. FLUX.1 schnell, SD 3.5, SDXL et Qwen-Image quantifié tournent tous sur 8 Go. Les images sont bien plus légères que la vidéo ; c’est la plus grande différence avec le comparatif vidéo de PromptQuorum.',
          },
          {
            q: 'Quels modèles d’image locaux autorisent l’usage commercial selon leur licence ?',
            a: 'Selon les fiches de modèle Hugging Face, Qwen-Image et FLUX.1 schnell sont étiquetés Apache 2.0 et HiDream-O1 MIT. Lisez les conditions de chaque licence avant tout usage commercial.',
          },
          {
            q: 'Puis-je utiliser Qwen-Image-2.1 commercialement ?',
            a: 'Pas selon la licence que PromptQuorum a lue le 23/12/2026 : la Qwen Research License Agreement définit « non commercial » comme la recherche ou l’évaluation uniquement et exige une licence commerciale distincte du concédant. Hugging Face indique Apache 2.0 pour les Qwen-Image et Qwen-Image-2512 antérieurs.',
          },
          {
            q: 'Quels outils cloud d’image ont une offre gratuite ?',
            a: 'La page des forfaits d’Adobe, lue le 23/12/2026, indique un forfait Free avec des générations quotidiennes limitées. La [documentation d’Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) précise qu’un nouveau compte ne peut que parcourir tant que vous n’achetez pas de crédits ou ne vous abonnez pas (certains comptes éligibles reçoivent des crédits gratuits hebdomadaires). La page des tarifs de getimg.ai, lue le même jour, n’affichait aucun forfait gratuit ; les forfaits payants démarraient à 16 € par mois (lu depuis une adresse IP allemande ; les prix peuvent varier selon le pays).',
          },
          {
            q: 'Les modèles IA peuvent-ils intégrer du texte lisible dans les images ?',
            a: 'Oui — ce fut une avancée majeure de 2025–2026. Qwen-Image est l’option locale que ses développeurs mettent en avant pour le texte multilingue (dont l’anglais et le chinois) ; des services cloud comme Ideogram visent aussi le texte dans l’image.',
          },
          {
            q: 'Mes images générées dans le cloud sont-elles privées ?',
            a: 'Cela dépend du service et du forfait. La page des forfaits d’Ideogram, lue le 23/12/2026, associe la génération privée au forfait payant Plus. Vérifiez les conditions de confidentialité actuelles de chaque service avant de générer quoi que ce soit de sensible — la génération locale garde par défaut vos prompts et vos images sur votre machine ; les téléchargements de modèles et certains modules complémentaires utilisent toujours le réseau. Pour des données personnelles ou de la documentation sensible, les questions-réponses de la CNIL sur l’IA générative (lues le 23/12/2026) jugent généralement plus opportun et plus sécurisé de privilégier un déploiement sur site (« on premise »), tout en notant que son coût fait souvent préférer un système hébergé ([questions-réponses de la CNIL sur l’IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative)).',
          },
          {
            q: 'Puis-je éditer mes propres photos avec ces outils ?',
            a: 'Oui. En local : Qwen-Image-Edit et FLUX Kontext modifient objets, arrière-plans, couleurs et texte à partir d’instructions en langage naturel. Dans le cloud, le Generative Fill d’Adobe Firefly (dans Photoshop) et les fonctions d’édition de getimg.ai font la même chose.',
          },
          {
            q: 'Faut-il connaître le prompt engineering ?',
            a: 'Pour les outils cloud, pas vraiment — des instructions conversationnelles suffisent. Pour les modèles locaux, des prompts structurés (sujet, style, éclairage, composition) améliorent nettement les résultats ; c’est une compétence qui s’apprend, pas un talent inné.',
          },
          {
            q: 'Local ou cloud pour une petite entreprise ?',
            a: 'Cela dépend de votre volume et du GPU que vous possédez déjà. À titre d’exemple, une RTX 3060 12 Go d’occasion à environ 220-370 $ (prix demandés sur eBay lus le 20/11/2026) équivaut à environ 22-37 mois d’Adobe Firefly Standard à 9,99 $ par mois, ou à 11-19 mois d’Ideogram Plus à 20 $, hors électricité et reste du PC. Sans GPU et pour un usage occasionnel : le cloud — Adobe Firefly si vous travaillez dans Creative Cloud, getimg.ai pour la variété de modèles. Avec un gros volume ou si la confidentialité client compte, un GPU d’occasion et Qwen-Image peuvent valoir la peine.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Le verdict',
        content:
          'Optez pour le local si vous avez (ou comptez acheter) un GPU de 8 Go+, générez des images régulièrement, et voulez confidentialité, coût marginal nul et contrôle créatif total. Qwen-Image est une base solide — Apache 2.0, rendu de texte solide — avec FLUX pour le photoréalisme (attention à la licence selon la variante) et SD 3.5 pour son riche écosystème de styles.\n\nOptez pour le cloud si vous voulez un résultat dans les cinq minutes, générez occasionnellement, ou n’avez pas de GPU. Adobe affirme que Firefly est entraîné sur Adobe Stock et du contenu sous licence ouverte pour réduire le risque de droits d’auteur ; PromptQuorum n’a évalué ni cette affirmation ni les conditions d’indemnisation d’Adobe. getimg.ai est le pont pour ceux qui aiment l’idée des modèles ouverts sans vouloir les installer.\n\nEt si la vidéo est la prochaine étape — c’est une autre conversation matérielle. Lisez l’article compagnon : [Génération vidéo IA locale vs cloud](/fr/power-local-llm/local-ai-video-generation-vs-cloud).',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[FLUX.1 schnell sur Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — fiche modèle officielle et licence Apache 2.0.',
          '[Licence FLUX.1 dev](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — conditions officielles de la licence non commerciale.',
          '[FLUX.2 dev sur Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev) — fiche modèle officielle.',
          '[Stable Diffusion 3.5 Large sur Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — fiche modèle officielle et conditions de la Community License.',
          '[Qwen-Image sur Hugging Face](https://huggingface.co/Qwen/Qwen-Image) — fiche modèle officielle et licence Apache 2.0.',
          '[Qwen-Image-Edit sur Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) — fiche modèle officielle.',
          '[HiDream-O1 sur Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — fiche modèle officielle et licence MIT.',
          '[Adobe Firefly](https://firefly.adobe.com/) — page officielle du produit.',
          '[Tarifs getimg.ai](https://getimg.ai/pricing) — détails officiels des forfaits et tarifs, lus le 23/12/2026 (prix en euros pour une adresse IP allemande).',
          '[FLUX.2 [klein] 4B sur Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — fiche officielle et licence Apache 2.0.',
          '[FLUX 3 Image Klein sur Hugging Face](https://huggingface.co/black-forest-labs/flux-3-image-klein) — fiche officielle et conditions de la FLUX Kommunity License.',
          '[Qwen-Image-2512 sur Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2512) — fiche officielle.',
          '[Forfaits Adobe Firefly](https://www.adobe.com/products/firefly/plans.html) — noms, prix et offre Free, lus le 23/12/2026.',
          '[Forfaits et crédits d’Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) — page officielle des forfaits, lue le 23/12/2026.',
          '[LICENSE de Qwen-Image-2.1 sur Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement, lue le 23/12/2026.',
          '[Z-Image-Turbo sur Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — fiche officielle et licence Apache 2.0, lues le 23/12/2026.',
          '[Exemples Flux de ComfyUI](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — noms de fichiers et dossiers des encodeurs de texte, du VAE et du modèle, lus le 23/12/2026.',
          '[Fooocus sur GitHub](https://github.com/lllyasviel/Fooocus) — statut du projet dans le README, lu le 23/12/2026.',
          '[Questions-réponses de la CNIL sur l’IA générative](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) — question 5 sur le mode de déploiement, lue le 23/12/2026.',
          '[eBay : RTX 3060 12 Go d’occasion](https://www.ebay.com/shop/rtx-3060-12gb) — prix demandés lus le 20/11/2026 (données secondaires).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Pour aller plus loin',
        items: [
          '[AnimateDiff : animer un modèle Stable Diffusion (guide 2026)](/fr/power-local-llm/animatediff-video-generation-guide) — analyse approfondie d’un outil unique pour transformer le checkpoint choisi ici en un court clip animé.',
          '[Génération vidéo IA locale vs cloud](/fr/power-local-llm/local-ai-video-generation-vs-cloud) — l’article compagnon, même structure, pour la vidéo plutôt que l’image.',
          '[Calculateur de VRAM pour modèles locaux](/fr/local-llms/vram-calculator-local-llm) — besoins exacts en VRAM par modèle et quantification.',
          '[Combien de VRAM vous faut-il ?](/fr/local-llms/how-much-vram-local-llm) — graphiques par taille de modèle, de 7B à 70B.',
          '[Meilleurs GPU pour l’IA locale en 2026](/fr/local-llms/best-gpus-for-local-llms) — choix matériels par niveau de budget.',
          '[Meilleurs GPU petit budget pour l’IA locale](/fr/local-llms/best-budget-gpus-local-llm) — options matérielles d’entrée de gamme.',
          '[GPU vs CPU vs Apple Silicon](/fr/local-llms/gpu-vs-cpu-vs-apple-silicon) — comparatif de plateformes pour l’inférence locale.',
          '[Prompts système vs prompts utilisateur](/fr/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — fondamentaux de structuration de prompts transposables au prompting d’image.',
          '[Le prompt engineering pour les modèles locaux](/fr/local-llms/prompt-engineering-for-local-models) — techniques de prompting structuré.',
          '[Avis sur Modly](/fr/power-local-llm/modly-review) — une application de bureau qui transforme une image ou un prompt texte en maillage 3D avec des modèles IA téléchargeables (licences variables selon le modèle) sur votre propre GPU, un pas au-delà de la génération d\'images 2D.',
        ],
      },
    },
  },
  ja: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-ja.webp',
    title: 'ローカルAI画像生成は無料。クラウドAI画像は即時。決め手はGPUです。',
    seoTitle: 'ローカル画像生成AI比較2026:FLUX・SD3.5・クラウド',
    intro:
      'オープンな画像モデルが、一般向けGPUで快適に動く時代になりました。FLUX、Stable Diffusion 3.5、Qwen-Imageは、サブスクリプションも1枚あたりのコストもかけずにローカルで画像を生成します。クラウドサービスは、その手間をブラウザベースのワークフローとハードウェア不要という形に置き換えます。本ガイドでは、主要なローカルモデルファミリーをライセンス条件・VRAM要件・実際のユースケースで比較し、他の比較記事が見落としがちなライセンスの細則と料金まで踏み込んで、有料に値するクラウドサービス2つを解説します。',
    metaDescription:
      'FLUX・SD 3.5・Qwen-Image・Z-Image Turboを自分のGPUで動かす場合と、Adobe Fireflyなどのクラウドを、VRAM・ライセンス・料金で比較します。',
    twitterDescription:
      'ローカルAI画像生成2026:FLUX、SD 3.5、Qwen-Imageをライセンス・VRAM・品質で比較。Adobe Fireflyのようなクラウドサービスが有利な場面も解説します。',
    audience:
      'オープンウェイトの画像生成モデルを自分のGPUで動かすか、クラウドサービスを使うかを検討しているクリエイターと開発者向け。ハードウェア要件、ライセンスの細則、実際のユースケースを解説します。',
    readTime: '10分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local AI image generation',
    targetKeywords: [
      'ローカル ai 画像生成 2026',
      'ローカル 画像生成ai 比較',
      'flux ローカル',
      'flux vs stable diffusion vs qwen-image',
      'おすすめ オープンソース 画像モデル 2026',
      'flux schnell vs flux dev ライセンス',
      'ai 画像生成 ローカル 実行',
      'qwen-image vram 要件',
      'stable diffusion 3.5 ライセンス',
      'ローカル 画像生成 gpu',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-ImageとFLUX.1 schnell(どちらもApache 2.0)は8GB以上のGPUで始めやすい選択肢です。Qwen-Image-2.1には、PromptQuorumが2026年12月23日に読み取ったライセンス上、商用利用の制限があり、FLUX devとSD 3.5にも公開ライセンス上の制限があります。GPUがない場合はクラウドサービスが向いています。**',
    quickAnswerTop: {
      ja: {
        question: 'AI画像はローカルとクラウドのどちらで生成すべきですか?',
        answer:
          '8GB以上のGPUがあり、無制限で$0の生成を望むならローカル生成がおすすめです — Qwen-Image(Apache 2.0、優れたテキスト描画)またはFLUX.1 schnell(Apache 2.0、高速)が無難な入門選択肢です。GPUがない場合、学習データがライセンス済みと説明されているサービス(AdobeはFireflyについてそう説明しています)を使いたい場合、あるいはセットアップなしで5分以内に結果が欲しい場合はクラウドサービスを使いましょう。',
        bullets: [
          '8 GB未満のVRAM → クラウドサービスが現実的な選択です。ただし画像は動画よりはるかに少ないハードウェアで済みます。',
          '8 GB VRAM → FLUX.1 schnell、Stable Diffusion 3.5、SDXL、Qwen-Image(GGUF量子化版) — ローカルの選択肢のほとんどがすでに動作します。',
          '12〜16 GB VRAM → FLUX.1 devとKontext(非商用ライセンス)、より高精度なQwen-Image。',
          '年間収益100万ドルを超える商用利用が必要 → 選ぶ前にFLUX dev/Kontextの非商用ライセンスとSD 3.5の100万ドル上限を確認してください。Qwen-ImageとFLUX schnellのApache 2.0本文には収益上限がありませんが、Qwen-Image-2.1は研究または評価目的に限られます。',
          '画像内に読みやすいテキストが必要 → ローカルならまずQwen-Imageを試す(開発元はテキスト描画の強さを報告しています)。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '重要ポイント', anchor: '#key-takeaways' },
      { label: '2026年がローカル画像の本命年になった理由', anchor: '#market-context' },
      { label: 'ローカルの扉:3つの無料モデルファミリー', anchor: '#local-models' },
      { label: 'FLUX(Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL(Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image(Alibaba)', anchor: '#qwen-image' },
      { label: '注目株:HiDream-O1(Dev-2604)', anchor: '#one-to-watch' },
      { label: '新しいリリース', anchor: '#newer-releases' },
      { label: 'ハードウェアの壁', anchor: '#hardware-gate' },
      { label: 'DIYの現実:「無料」が求めるもの', anchor: '#diy-reality' },
      { label: 'ComfyUIとほかの5つのインターフェース', anchor: '#interfaces' },
      { label: 'AI画像が実際に役立つ場面', anchor: '#use-cases' },
      { label: 'クラウドの扉:検討に値する2つのサービス', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: 'サブスクリプションとの損益分岐', anchor: '#volume-cost' },
      { label: 'クラウドかローカルか:あなたの扉はどちら?', anchor: '#decision-guide' },
      { label: '実際の動作を見る', anchor: '#video-roundup' },
      { label: 'FAQ', anchor: '#faq' },
      { label: '結論', anchor: '#verdict' },
      { label: '出典', anchor: '#sources' },
      { label: '関連記事', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Qwen-Imageは、寛容なApache 2.0ライセンスで提供される、テキスト描画にも優れたトップクラスのローカル画像モデルです。** Apache 2.0の本文に収益上限はありません。2026年9月のQwen-Image-2.1は異なり、2026年12月23日に読み取ったライセンスは非商用利用のみを認めています。',
          '**FLUXのライセンスはバリアントごとに異なります。** FLUX.1 schnellはApache 2.0(そのライセンス条件の範囲で商用利用可)。FLUX.1/2 devとKontextはBlack Forest Labsの非商用ライセンスを採用しており、モデル自体の商用利用には有料ライセンスが必要ですが、FLUX.1 [dev]のライセンス本文では、生成した出力の商用利用は条件付きで認められています。',
          '**Stable Diffusion 3.5はローカルのエコシステムが最も深い**(LoRA、ControlNet、チュートリアル)ものの、コミュニティライセンスにより商用無料利用は年間収益100万ドルまでという上限があります。',
          '**8GBのVRAMでローカルの選択肢のほとんどがカバーできます。** 画像は動画よりはるかに少ないハードウェアで済みます — 動画生成に苦戦するGPUでも、多くの画像モデルは快適に動きます。',
          '**PromptQuorumは、この記事に登場するいずれのサービスともアフィリエイト関係はありません。** すべてのリンクは報酬を生まない通常の参照リンクで、サービスの価値とは無関係です。',
          '**プライバシーはプランによって異なります。** 2026年12月23日に読み取ったIdeogramのプランページは、非公開生成を有料のPlusプランに挙げています。ローカル生成では、プロンプトと画像は初期設定でお使いのマシンにとどまります。',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: '2026年がローカル画像の本命年になった理由',
        content:
          'オープンな画像モデルは追いつき、一部のカテゴリではむしろ先行しています。HiDream-O1は、2026年5月にMITライセンスで公開された8Bモデルで、Dev-2604というバリアントを持ち、モデルカードによれば、Artificial Analysisのtext-to-imageアリーナで8位にデビューしました(カードの記載、未確認)。AlibabaのQwen-Imageは、読みやすいテキストを画像内にうまく描画します。そして編集モデル — Qwen-Image-EditやFLUX Kontext — は、既存の写真の中のオブジェクト、背景、テキストを平易な言葉の指示だけで、ローカルで無料に変更できるようになりました。\n\nクラウド側にも2026年ならではの動きがあります。市場は数社の本格的なプレイヤーに集約され、有料の入門プランは月額約$10から始まり(2026年12月23日に読み取った日本の価格で、Adobe Firefly Standardは月額1,580円・税込)、AdobeはFireflyのライセンス済み学習データをビジネスユーザー向けに打ち出しています。どちらの扉も本当に良い選択肢です。問題はどちらが自分に合うかです — そして動画とは違い、画像のハードウェアのハードルは十分に低く、ローカルの扉ははるかに多くの人にとって現実的です。',
      },
      localModels: {
        id: 'local-models',
        title: 'ローカルの扉:3つの無料モデルファミリー',
        content:
          '3つとも、自分のマシン上でComfyUI(または類似のローカルインターフェース)を通じて動作します。動画生成の記事と同様に、これらは拡散モデルであってLLMではないため、Ollamaでは動作しません。',
        snippetBlocks: [
          { type: 'one-sentence', text: '2026年の有力で万能なローカル画像モデルのひとつがQwen-Imageです — Apache 2.0、優れたテキスト描画。一方FLUXは写実性で勝り(バリアントによるライセンスの注意点あり)、Stable Diffusion 3.5はエコシステムの深さで勝ります。' },
          { type: 'plain-terms', text: 'ひとつだけ答えが欲しいなら:8GB以上のGPUを用意してQwen-Imageを動かしましょう。寛容なApache 2.0ライセンスで、テキスト描画性能にも優れています。' },
        ],
        columns: ['ファミリー', 'ライセンス', 'VRAM', '際立った特徴'],
        rows: [
          { 'ファミリー': 'FLUX(Black Forest Labs)', 'ライセンス': '分割型 — schnellはApache 2.0、dev/Kontextは有料ライセンスなしでは非商用', 'VRAM': '8GB(schnell)〜24GB(FLUX.2 dev)', '際立った特徴': '写実性のベンチマーク。Kontextはローカル編集の首位' },
          { 'ファミリー': 'Stable Diffusion 3.5 + SDXL(Stability AI)', 'ライセンス': 'Stability コミュニティライセンス — 収益100万ドル未満なら無料', 'VRAM': '8〜12GB', '際立った特徴': 'ローカルLoRA/ControlNetエコシステムが最も深い' },
          { 'ファミリー': 'Qwen-Image(Alibaba)', 'ライセンス': 'Apache 2.0(Qwen-Image、-2512)', 'VRAM': '8GB(GGUF)〜24GB(フル精度)', '際立った特徴': '画像内の読みやすいテキスト描画に強い' },
        ],
        note:
          'これらのモデルは必ず下記の公式リポジトリからダウンロードしてください — サードパーティの「無料ダウンロード」サイトは、何が仕込まれているか分からない状態でモデルを再パッケージしています。',
      },
      flux: {
        id: 'flux',
        title: 'FLUX(Black Forest Labs) — 写実性のベンチマーク、ただしライセンスは階層式',
        content:
          'FLUXファミリーは、本格的なローカル画像制作のデフォルトです。FLUX.2 [dev] (32B)は写実性と高解像度で先行し、最大10枚の参照画像を組み合わせながらキャラクター・製品・スタイルの一貫性を保ちます。FLUX.1 [schnell]はわずか8GBのVRAMで1〜4ステップの高品質画像を生成します。FLUX.1 Kontextは既存画像の編集でローカル首位です。\n\n**ライセンス — ここは注意深く読んでください。ファミリー内でライセンスが分かれています。** FLUX.1 [schnell]はApache 2.0で、そのライセンス条件の範囲で商用利用できます。FLUX.1/2 [dev]とKontextはBlack Forest Labsの非商用ライセンスを採用しており、モデル自体を商用製品やサービスで使うにはBFLからの有料ライセンスが必要です。FLUX.1 [dev]については、ライセンス本文（v1.1.1）が、条件（コンテンツフィルタリングまたは確認、法令で求められる場合のAI利用の表示）を満たせば、生成した出力を商用を含むあらゆる目的に使えると別途定めています。FLUX.2 [dev]とKontextのライセンスはご自身でお読みください。ここでは「オープンウェイト」は「商用OK」を意味しません。\n\nハードウェア:8GB(schnell)、12〜16GB(dev/Kontext)、24GB(FLUX.2 dev、GGUF Q4)。',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL(Stability AI) — エコシステム戦略',
        content:
          'SD 3.5(8B Large / 2.5B Medium)はもはや品質面のトップではありませんが、他にはないものを持っています — ローカルAIで最も深いエコシステムです。何年にもわたって蓄積されたコミュニティ製のLoRA(スタイル、キャラクター、製品の見た目をモデルに教える小さな追加ファイル)、ControlNet、チュートリアルにより、作りたいものが何であれ、すでに誰かがパーツを作っています。\n\nハードウェア:バリアントにより8〜12GB。SDXLは8GBで快適に動作します。\n\nライセンス:Stability コミュニティライセンス — 年間収益100万ドル未満なら商用利用も無料。それを超える場合はエンタープライズライセンスが必要です。フリーランスや中小企業には十分ですが、規模が大きくなると実際の制約になります。',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image(Alibaba) — Apache 2.0でテキスト描画に強い',
        content:
          'AlibabaはQwen-Image(20B)を2025年8月にApache 2.0でオープンソース化しました。このライセンス本文には、収益しきい値も非商用条項もありません。その得意分野は、ほとんどのモデルがいまだ苦手とするもの — 複数言語での、読みやすく正しいスペルの画像内テキストです。ポスター、看板、インフォグラフィック、見出し付きのサムネイルは、開発元が挙げる用途です。\n\nおまけ:Qwen-Image-Editは既存写真に対して、プロンプトベースの精密な編集を行えます — オブジェクトの色を変える、背景を差し替える、テキストを直す — その他はそのまま保持しながらです。\n\nハードウェア:8GB(GGUF量子化)〜24GB(フル精度)。ライセンス:Apache 2.0 — 寛容ですが、商用利用の前にライセンス本文をお読みください。\n\n**すべてのQwen-ImageリリースがApache 2.0とは限りません。** 2026年9月20日に公開されたQwen-Image-2.1は、Qwen Research License Agreementの下にあります。PromptQuorumが2026年12月23日に読み取ったLICENSEファイルは、非商用を研究または評価目的のみと定義し、商用利用にはライセンス提供者へ請求する別のライセンスが必要だとしています。Hugging Faceは、Qwen-ImageとQwen-Image-2512をApache 2.0と表示しています。',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: '注目株:HiDream-O1(Dev-2604)',
        content:
          '2026年5月にApache 2.0よりさらに寛容なMITライセンスで公開されたHiDream-O1(8B)はDev-2604というバリアントを持ち、モデルカードによれば、Artificial Analysisのtext-to-imageアリーナで8位にデビューしました。まだ若く、エコシステムは薄く、長期的なサポートは未証明です(このランキングは2026年12月23日に読み取ったモデルカードのみを根拠としており、未確認の情報として扱ってください)。しかしこの勢いが続けば、このリストは1年以内に書き換えられるでしょう。',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: '押さえておきたい新しいリリース(Qwen-Image-2.1、Z-Image Turbo、FLUX.2 [klein])',
        content: 'ほかにも知っておきたいリリースが5つあります。以下の情報は、PromptQuorumが2026年12月23日に読み取ったHugging Faceの公式モデルカードとライセンスファイルに基づく開発元の報告です。',
        items: [
          '**Qwen-Image-2.1** — ライセンスファイルによると2026年9月20日に公開されました。READMEには、画像生成部分が7Bパラメータで、最大10枚の参照画像に対応すると書かれています。Qwen Research License Agreementは利用を研究または評価に限り、商用利用は別途ライセンスを請求するよう案内しているため、元のQwen-ImageのApache 2.0の条件は引き継がれません。[モデルカード](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0、6Bパラメータ。モデルカードには、8回の関数評価、16GB VRAMの一般向け機器に収まるサイズ、中国語と英語のバイリンガルなテキスト描画が記載されています。[モデルカード](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0、4Bパラメータ。Black Forest Labsによると、約13GBのVRAM(RTX 3090/4070クラス以上)で動作し、適したハードウェアでは1秒未満で生成できるとのことです。[klein] 9B系は非商用ライセンスです。[モデルカード](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5.6Bのオープンウェイト。FLUX Kommunity License v1.0(非商用利用、および年間総収益が500万米ドル未満の対象ユーザーによる出力生成の商用利用。その他の用途は商用ライセンスが必要)。モデルカードでは検証環境(B200、1024×1024)のピークGPUメモリが25〜31GBとされており、8GBで使える選択肢ではありません。[モデルカード](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — 2025年12月のQwen-Imageアップデート。サイズ(20B)とApache 2.0ライセンスは同じで、モデルカードによると人物のリアリティ、自然なディテール、テキスト描画が改善されています。[モデルカード](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          'これらのリリースは、特に記載がない限り、上記のハードウェア表や商用利用のルールを変えるものではありません。商用利用の前に各ライセンスをご確認ください。このページは一般的な情報であり、法的助言ではありません。',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: 'ハードウェアの壁(思ったより低い)',
        content: [
          '動画の記事でローカルAIに尻込みしてしまった方には朗報です。画像ははるかに軽いワークロードです。中古のRTX 3060 12GB(米国のeBay直近の希望価格で約$220〜370)で、下記の表の最初の2行をカバーできます。動画生成では24GBが快適な水準であることと比べてみてください。',
          '自分のハードウェアがどこに当てはまるか分からない場合は、これらのガイドが計算してくれます:モデルごとの正確な要件は[VRAM計算ツール](/ja/local-llms/vram-calculator-local-llm)、モデルサイズ別のグラフは[必要なVRAMはどれくらい?](/ja/local-llms/how-much-vram-local-llm)、ハードウェア選びは[ローカルAI向けおすすめGPU](/ja/local-llms/best-gpus-for-local-llms)と[おすすめの低予算GPU](/ja/local-llms/best-budget-gpus-local-llm)、プラットフォーム比較は[GPU対CPU対Apple Silicon](/ja/local-llms/gpu-vs-cpu-vs-apple-silicon)をご覧ください。',
        ],
        columns: ['お使いのGPU', '実行できるもの'],
        rows: [
          { 'お使いのGPU': '8GB VRAM', '実行できるもの': 'FLUX.1 schnell、SD 3.5、SDXL、Qwen-Image(GGUF) — ほとんどの選択肢' },
          { 'お使いのGPU': '12〜16GB VRAM', '実行できるもの': 'FLUX.1 dev & Kontext、より高精度なQwen-Image' },
          { 'お使いのGPU': '24GB以上のVRAM', '実行できるもの': '上記のモデルに加え、FLUX.2 dev（GGUF Q4）' },
        ],
        note:
          'おおよそのハードウェア価格(米国市場):中古のRTX 3060 12GBは、2026年11月20日に読み取ったeBayの希望価格(二次データ)で約$220〜370です。eBayのページは2026年12月23日に再度読み取れなかったため、数字は前回のものです。日本国内の実売価格ではなく米国の目安であり、GPU価格は変動します。購入前に最新価格をご確認ください。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'DIYの現実:「無料」が求めるもの',
        content:
          '動画の記事と同じ正直さで言います。ローカル画像生成が意味するのは:\n\n**セットアップ。** ComfyUIまたは類似のインターフェース、正しいフォルダに置くモデルファイル、たまに起きる依存関係のエラー。1週間ではなく1晩で済みます — 画像のセットアップは動画よりはるかにシンプルです — ですがそれでも自分の時間はかかります。新しいモデルはファイルが1つでは済みません。2026年12月23日に読み取ったComfyUIのFluxサンプルページは、テキストエンコーダー(t5xxlとclip_l)をmodels/text_encodersに、VAEをmodels/vaeに、モデルをmodels/diffusion_modelsに置くよう案内しており、モデルごとに対応するワークフローが必要です。コミュニティ製のチェックポイントやLoRAには、ベースモデルとは別の独自のライセンスがあります。\n\n**プロンプト作成。** 組み込みのプロンプトヘルパーなし、スタイルプリセットなし、コンテンツフィルターなし(全面的なコントロールと、全面的な責任)。プロンプトは自分で書きます。[システムプロンプトとユーザープロンプト](/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)と[ローカルモデル向けプロンプトエンジニアリング](/ja/local-llms/prompt-engineering-for-local-models)のガイドは、そのまま応用できる基礎を扱っています。\n\n**仕上げ。** アップスケール、顔の修正、バッチ整理 — 自分で選ぶ別のツールやノードです。30枚の画像で一貫したキャラクターが欲しいですか?それはLoRAトレーニングです。実現可能で、手順も文書化されていますが、ひとつのプロジェクトになります。',
        promptExamples: [
          { label: '弱い例(一行だけ)', text: 'A cat' },
          { label: '構造化された例(画像モデルが必要とするもの)', text: 'Studio portrait of a ginger cat in a tiny knitted scarf, soft window light from the left, shallow depth of field, 85mm lens look, warm autumn tones, high detail' },
        ],
        note:
          '被写体、スタイル/媒体、ライティング、構図、雰囲気 — 5つの要素をひと文にまとめます。このようにプロンプトを構造化することこそ、PromptQuorumが自動化している作業です。',
      },
      interfaces: {
        id: 'interfaces',
        title: 'ComfyUIはこの記事が前提とするインターフェース、ほかに5つ知っておく価値があります',
        content:
          'モデルファイルを動かすにはインターフェースが必要です。PromptQuorumのディレクトリで扱っているのは次の6つで、どのモデルを読み込めるかはインターフェースごとに異なるため、モデルをダウンロードする前にアプリの公式ドキュメントをご確認ください。',
        items: [
          '[ComfyUI](/ja/power-local-llm/comfyui-review) — 画像生成ワークフロー向けのノードベースのインターフェース(Windows、macOS、Linux)。',
          '[Stable Diffusion WebUI Forge](/ja/power-local-llm/stable-diffusion-forge-review) — 推論の高速化とVRAM使用量の削減を目指した、Stable Diffusion WebUIの最適化フォーク。',
          '[Fooocus](/ja/power-local-llm/fooocus-review) — 簡素化されたStable Diffusionのインターフェース。2026年12月23日に読み取ったREADMEは、プロジェクトの状態を「Limited Long-Term Support (LTS) with Bug Fixes Only」としています。',
          '[InvokeAI](/ja/power-local-llm/invokeai-review) — Apache 2.0で提供される、Windows・Linux・macOS向けの画像生成インターフェース。',
          '[Draw Things](/ja/power-local-llm/draw-things-review) — macOSとiOSでのローカル画像生成(アプリはクローズドソース。コードの一部は[GPL-3.0のコミュニティリポジトリ](https://github.com/drawthingsai/draw-things-community)で公開されています)。',
          '[DiffusionBee](/ja/power-local-llm/diffusionbee-review) — ローカルのStable Diffusionをワンクリックで使えるMac向けパッケージアプリ。',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'AI画像が実際に役立つ場面',
        content:
          'どちらの扉を選ぶかの前に、何のためにその扉を通るのかを知っておきましょう。現実的なユースケースマップです:\n\n- **コンテンツサイトとブログ:** ヒーロー画像、記事のイラスト、ソーシャルプレビューカード。\n- **YouTubeとソーシャル:** サムネイル、チャンネルアート、投稿用グラフィック、広告クリエイティブ(高速なA/Bバリエーションを含む)。\n- **ECとマーケティング:** 製品モックアップ、ライフスタイルシーン、同じ写真の季節バリエーション。\n- **業務資料:** プレゼン用ビジュアル、ピッチデック用グラフィック、コンセプトモックアップ。\n- **クリエイティブプロジェクト:** 書籍の表紙、コンセプトアート、ムードボード、プリントオンデマンドのデザイン。\n- **作成だけでなく編集も:** Qwen-Image-EditやFLUX Kontextを使い、背景を差し替える、オブジェクトを削除する、製品写真のスタイルを変える、グラフィック内のテキストを直す。\n\n正直な限界が2つあります。大量バッチにわたる厳密なブランド一貫性はAI画像がいまだ苦手とする分野です(ローカルのLoRAは役立ちますが、クラウドツールも追いついてきています)。また、実在の人物、実在の製品、事実の正確さが求められるものには、生成ではなく実写撮影が必要です。関連ガイド：[AnimateDiffでStable Diffusionを動画化](/ja/power-local-llm/animatediff-video-generation-guide)。',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: 'クラウドの扉:検討に値する2つのサービス',
        content:
          'Adobe Fireflyとgetimg.aiを選んだのは、この2つがクラウドで最もよくあるニーズ — Adobeが学習データをライセンス済みと説明しているセットアップ不要のサービスと、ローカルからクラウドへの最も簡単な橋渡し — を実際にカバーしているからです。MidjourneyとChatGPTも画像生成で広く使われていますが、どちらもこの2つの具体的なニーズに直接は合致しません。今回の比較ではFireflyとgetimg.aiの方が有用な選択肢であり、デフォルトの推奨というわけではありません。',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — Adobeによれば、ライセンス済みコンテンツで学習',
        content:
          'Adobeは、著作権リスクを減らすためにFireflyをAdobe Stockとオープンにライセンスされたコンテンツで学習させたとしています。PromptQuorumはこの主張もAdobeの補償条件も評価していません。FireflyはPhotoshopをはじめとするCreative Cloudと直接統合されているため、すでにCreative Cloudを使っているなら、これがクラウドの扉です。2026年12月23日に読み取ったAdobeのプランページには、1日の生成回数に上限のあるFreeプランが載っています。日本での価格は、Standardが月額1,580円(税込)で2,000クレジット、Proが月額3,180円、Pro Plusが月額6,600円です。向いている人:すでにCreative Cloudを使っているプロフェッショナルや代理店。',
        blockquote:
          '**セットアップ不要のクラウドの選択肢を試したいですか?** GPUがない、あるいはローカルモデルを管理したくない場合は、ローカル環境の構築に踏み切る前にAdobe Fireflyを試してみてください。[Adobe Fireflyを試す →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — ローカルモデルのクラウド版',
        content:
          'ここが、ほとんどの比較記事が見落としているひねりです。getimg.aiは、本来ならローカルにインストールするオープンモデル(FLUXなど)を、他のモデルとあわせて — 1つのインターフェースに20以上 — あなたのGPUではなく同社のGPUで動かします。セットアップ不要、VRAMの計算不要、すべてのプランに商用利用権が含まれます。ローカルの扉に魅力を感じつつ、自分のハードウェアがそれを許さないなら、これが橋渡しになります。2026年12月23日にドイツのIPアドレスから読み取った料金ページには無料プランがなく、Entryは月額€16で8,000クレジット(Coreは€38で19,000、Plusは€85で42,500、Ultraは€210で107,500)と表示され、月払いで税込です。年払いは29%安いと表示されており、価格は国によって異なる場合があります。向いている人:ローカルに興味はあるがGPUがないユーザー、そしてComfyUIの学習曲線なしにオープンモデルの多様性を求める人。\n\n(番外編:Ideogramは画像内テキストを意識したクラウドサービスです。2026年12月23日に読み取った[プランページ](https://docs.ideogram.ai/plans-and-billing/available-plans)によると、新しいアカウントはクレジットを購入するか購読するまで閲覧のみで(一部の対象アカウントには毎週の無料クレジットがあります)、Plusは月額$20(年払いでは月額$16)で2,400クレジット、非公開生成が含まれます。)',
        blockquote:
          '**GPUを持たずにローカルモデルを使いたいですか?** getimg.aiなら、ComfyUIのインストールもVRAM要件もなしに、FLUXなどのオープンモデルをクラウド経由で利用できます。[getimg.aiを試す →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: 'サブスクリプションとの損益分岐は約11〜37か月です',
        content:
          '損益分岐は、すでに持っている機材によって変わります。上記の価格からPromptQuorumが計算すると、中古のRTX 3060 12GB(2026年11月20日に読み取ったeBayの希望価格で約$220〜370)は、月額$9.99のAdobe Firefly Standardの約22〜37か月分、または月額$20のIdeogram Plusの約11〜19か月分にあたります。この計算には電気代、GPU以外のPC代、セットアップの手間が含まれておらず、サブスクリプションの月間クレジットで自分の生成量を賄えることを前提としています。AdobeはStandardに2,000クレジット、getimg.aiは月額€16のEntryに8,000クレジットを表示しています。1枚あたりのクレジットはモデルによって異なるため、比べる前に自分の枚数を数えてください。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: 'クラウドかローカルか:あなたの扉はどちら?',
        content: '要約版です。よくある状況ごとにまとめました:',
        columns: ['あなたの状況', 'おすすめ'],
        rows: [
          { 'あなたの状況': 'GPUがない、または8GB未満のVRAM', 'おすすめ': 'クラウド:getimg.ai(オープンモデル、セットアップ不要)またはAdobe FireflyのFreeプランで試す' },
          { 'あなたの状況': 'たまに画像が必要、セットアップは一切したくない', 'おすすめ': 'クラウド:Adobe Firefly(最もシンプル)またはgetimg.ai(モデルの選択肢が最多)' },
          { 'あなたの状況': '画像内テキスト(ポスター、サムネイル)', 'おすすめ': 'ローカル:Qwen-Image' },
          { 'あなたの状況': '大規模な商用製品', 'おすすめ': 'ローカル:Qwen-ImageまたはFLUX schnell(Apache 2.0) — 先にSD 3.5の100万ドル上限とFLUX devの非商用条件を確認' },
          { 'あなたの状況': '学習データについて問われるクライアント案件', 'おすすめ': 'クラウド:Adobe Firefly(Adobeによれば学習データはライセンス済み)' },
          { 'あなたの状況': 'クライアント案件、未発表製品、プライバシー重視', 'おすすめ': 'ローカル — プロンプトと画像は初期設定でマシンにとどまります' },
          { 'あなたの状況': '8GB以上のGPU、大量生産、限界費用$0', 'おすすめ': 'ローカル:速度重視ならschnell、テキストならQwen-Image、スタイルならSD 3.5' },
          { 'あなたの状況': '多数の画像で一貫したキャラクター/スタイル', 'おすすめ': 'LoRAを使ったローカル(SD 3.5/SDXLエコシステム)' },
        ],
        blockquote:
          '**GPUがない?まずはクラウドから。** まだ迷っているなら、FireflyのFreeプランを試すか、getimg.aiでハードウェアを買わずにオープンモデルを試してみてください。[Adobe Fireflyを試す →](https://firefly.adobe.com/) ・ [getimg.aiを試す →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: '実際の動作を見る',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — ローカルで動作するFLUX.2 devの生成結果。',
          '[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE) — Qwen-Imageのテキスト描画性能を示す生成結果。',
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — Qwen-Image-EditとFLUX Kontextを実際の編集タスクで比較。',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — 実際のセットアップ手順を最初から最後まで。',
        ],
        note:
          'これらはサードパーティの動画であり、PromptQuorumが制作したものではありません。参考として掲載しているだけで、チャンネルやその他のコンテンツを推奨するものではありません。',
      },
      faq: {
        id: 'faq',
        title: 'FAQ',
        faqs: [
          {
            q: '8GBのVRAMでAI画像を生成できますか?',
            a: 'はい、快適に生成できます。FLUX.1 schnell、SD 3.5、SDXL、量子化されたQwen-Imageはすべて8GBで動作します。画像は動画よりはるかに軽く、これが動画の比較記事との最大の違いです。',
          },
          {
            q: 'ライセンス上、商用利用を認めているローカル画像モデルはどれですか?',
            a: 'Hugging Faceのモデルカードによれば、Qwen-ImageとFLUX.1 schnellはApache 2.0、HiDream-O1はMITと表記されています。商用利用の前に、各ライセンスの条件をお読みください。',
          },
          {
            q: 'Qwen-Image-2.1は商用利用できますか?',
            a: 'PromptQuorumが2026年12月23日に読み取ったライセンスでは、できません。Qwen Research License Agreementは非商用を研究または評価目的のみと定義し、商用利用にはライセンス提供者の別の商用ライセンスが必要です。以前のQwen-ImageとQwen-Image-2512は、Hugging FaceでApache 2.0と表示されています。',
          },
          {
            q: '無料プランがあるクラウド画像ツールはどれですか?',
            a: '2026年12月23日に読み取ったAdobeのプランページには、1日の生成回数に上限のあるFreeプランが載っています。[Ideogramのドキュメント](https://docs.ideogram.ai/plans-and-billing/available-plans)によると、新しいアカウントはクレジットを購入するか購読するまで閲覧のみです(一部の対象アカウントには毎週の無料クレジットがあります)。同じ日に読み取ったgetimg.aiの料金ページには無料プランがなく、有料プランは月額€16からでした(ドイツのIPアドレスから読み取っており、価格は国によって異なる場合があります)。',
          },
          {
            q: 'AIモデルは画像内に読みやすいテキストを入れられますか?',
            a: 'はい。2025〜2026年の大きな進歩です。Qwen-Imageは、開発元が多言語テキスト(英語・中国語を含む)向けとして挙げているローカルの選択肢です。Ideogramのようなクラウドサービスも画像内テキストを対象にしています。',
          },
          {
            q: 'クラウドで生成した画像はプライベートですか?',
            a: 'サービスとプランによります。2026年12月23日に読み取ったIdeogramのプランページは、非公開生成を有料のPlusプランに挙げています。機密性の高いものを生成する前に、各サービスの最新のプライバシー規約を確認してください。ローカル生成では、プロンプトと画像は初期設定でお使いのマシンにとどまります。モデルのダウンロードや一部のアドオンは引き続きネットワークを使用します。',
          },
          {
            q: 'これらのツールで自分の写真を編集できますか?',
            a: 'はい。ローカルでは、Qwen-Image-EditとFLUX Kontextが平易な言葉の指示だけでオブジェクト、背景、色、テキストを変更します。クラウドでは、Adobe FireflyのGenerative Fill(Photoshop内)とgetimg.aiの編集エンドポイントが同様のことを行います。',
          },
          {
            q: 'プロンプトエンジニアリングの知識は必要ですか?',
            a: 'クラウドツールではそれほど必要ありません。会話的な指示で機能します。ローカルモデルでは、構造化されたプロンプト(被写体、スタイル、ライティング、構図)が結果を大きく改善します。これは才能ではなく、学べるスキルです。',
          },
          {
            q: '中小企業にはローカルとクラウドのどちらが向いていますか?',
            a: '生成量と、すでに持っているGPUによります。一例として、中古のRTX 3060 12GB(2026年11月20日に読み取ったeBayの希望価格で約$220〜370)は、電気代とGPU以外のPC代を除くと、月額$9.99のAdobe Firefly Standardの約22〜37か月分、月額$20のIdeogram Plusの約11〜19か月分にあたります。GPUがなく、たまにしか生成しないならクラウドがおすすめです。Creative Cloudを使っているならAdobe Firefly、モデルの多様性が欲しいならgetimg.ai。生成量が多い、あるいはクライアントの機密性が重要な場合は、中古GPUとQwen-Imageを検討する価値があります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content:
          '8GB以上のGPUを持っている(または購入予定)、定期的に画像を生成する、プライバシー・限界費用$0・完全なクリエイティブコントロールを求めるなら、ローカルへ。Qwen-Imageは堅実な土台です — Apache 2.0、優れたテキスト描画 — 写実性ならFLUX(バリアントごとのライセンスの違いに注意)、豊富なスタイルエコシステムならSD 3.5です。\n\n5分以内に結果が欲しい、たまにしか生成しない、あるいはGPUがないなら、クラウドへ。Adobeは、著作権リスクを減らすためにFireflyをAdobe Stockとオープンにライセンスされたコンテンツで学習させたとしています。PromptQuorumはこの主張もAdobeの補償条件も評価していません。getimg.aiは、オープンモデルという発想は好きだがインストールはしたくない人のための橋渡しです。\n\nそして次に動画を検討しているなら、それはまったく別のハードウェアの話です。姉妹記事もあわせてお読みください:[ローカルAI動画生成 対 クラウド](/ja/power-local-llm/local-ai-video-generation-vs-cloud)。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[FLUX.1 schnell on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — 公式モデルカードとApache 2.0ライセンス。',
          '[FLUX.1 dev license](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — 公式の非商用ライセンス条項。',
          '[FLUX.2 dev on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev) — 公式モデルカード。',
          '[Stable Diffusion 3.5 Large on Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — 公式モデルカードとコミュニティライセンス条項。',
          '[Qwen-Image on Hugging Face](https://huggingface.co/Qwen/Qwen-Image) — 公式モデルカードとApache 2.0ライセンス。',
          '[Qwen-Image-Edit on Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) — 公式モデルカード。',
          '[HiDream-O1 on Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — 公式モデルカードとMITライセンス。',
          '[Adobe Firefly](https://firefly.adobe.com/) — 公式の製品ページ。',
          '[getimg.ai pricing](https://getimg.ai/pricing) — 公式のプラン・料金詳細。2026年12月23日に読み取り、ユーロ価格はドイツのIPアドレスで表示されたものです。',
          '[Hugging FaceのFLUX.2 [klein] 4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — 公式モデルカードとApache 2.0ライセンス。',
          '[Hugging FaceのFLUX 3 Image Klein](https://huggingface.co/black-forest-labs/flux-3-image-klein) — 公式モデルカードとFLUX Kommunity Licenseの条件。',
          '[Hugging FaceのQwen-Image-2512](https://huggingface.co/Qwen/Qwen-Image-2512) — 公式モデルカード。',
          '[Adobe Fireflyのプラン](https://www.adobe.com/products/firefly/plans.html) — プラン名、価格、Freeプラン。2026年12月23日に読み取りました。',
          '[Ideogramのプランとクレジット](https://docs.ideogram.ai/plans-and-billing/available-plans) — 公式のプランページ。2026年12月23日に読み取りました。',
          '[Hugging FaceのQwen-Image-2.1 LICENSE](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement。2026年12月23日に読み取りました。',
          '[Hugging FaceのZ-Image-Turbo](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — 公式モデルカードとApache 2.0ライセンス。2026年12月23日に読み取りました。',
          '[ComfyUIのFluxサンプル](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — テキストエンコーダー、VAE、モデルのファイル名とフォルダ。2026年12月23日に読み取りました。',
          '[GitHubのFooocus](https://github.com/lllyasviel/Fooocus) — READMEのプロジェクト状態。2026年12月23日に読み取りました。',
          '[eBay:中古RTX 3060 12GB](https://www.ebay.com/shop/rtx-3060-12gb) — 2026年11月20日に読み取った希望価格(二次データ)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[AnimateDiffでStable Diffusionを動画化：2026年ガイド](/ja/power-local-llm/animatediff-video-generation-guide) — ここで選んだチェックポイントを短い動画クリップに変える単体ツールの詳細ガイド。',
          '[ローカルAI動画生成 対 クラウド](/ja/power-local-llm/local-ai-video-generation-vs-cloud) — 画像ではなく動画を対象にした、同じ構成の姉妹記事。',
          '[ローカルモデル向けVRAM計算ツール](/ja/local-llms/vram-calculator-local-llm) — モデルと量子化ごとの正確なVRAM要件。',
          '[必要なVRAMはどれくらい?](/ja/local-llms/how-much-vram-local-llm) — 7Bから70Bまでのモデルサイズ別グラフ。',
          '[2026年ローカルAI向けおすすめGPU](/ja/local-llms/best-gpus-for-local-llms) — 予算ティア別のハードウェア選び。',
          '[ローカルAI向け低予算GPUのおすすめ](/ja/local-llms/best-budget-gpus-local-llm) — エントリー向けハードウェアの選択肢。',
          '[GPU対CPU対Apple Silicon](/ja/local-llms/gpu-vs-cpu-vs-apple-silicon) — ローカル推論のプラットフォーム比較。',
          '[システムプロンプト対ユーザープロンプト](/ja/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 画像プロンプトにもそのまま応用できるプロンプト構造化の基礎。',
          '[ローカルモデル向けプロンプトエンジニアリング](/ja/local-llms/prompt-engineering-for-local-models) — 構造化されたプロンプト技法。',
          '[Modlyレビュー](/ja/power-local-llm/modly-review) — 画像またはテキストプロンプトから、ご自身のGPU上でダウンロード可能なAIモデル（ライセンスはモデルごとに異なります）で3Dメッシュを生成するデスクトップアプリ。2D画像生成の先にあるステップです。',
        ],
      },
    },
  },
  ko: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-ko.webp',
    title: '로컬 AI 이미지는 무료입니다. 클라우드 AI 이미지는 즉각적입니다. 선택은 GPU가 결정합니다.',
    seoTitle: '로컬 AI 이미지 생성 모델 2026: FLUX vs SD 3.5',
    intro:
      '오픈 이미지 모델은 이제 소비자용 GPU에서도 무리 없이 실행됩니다. FLUX, Stable Diffusion 3.5, Qwen-Image는 구독료나 이미지당 비용 없이 로컬에서 이미지를 생성합니다. 클라우드 서비스는 이러한 설정 과정 대신 브라우저 기반 워크플로우와 하드웨어 요구사항 없음을 제공합니다. 이 가이드는 주요 로컬 모델 계열을 라이선스 조건, VRAM 요구사항, 실제 사용 사례를 기준으로 비교한 후, 대부분의 비교 글에서 생략하는 라이선스 세부 조항과 가격 정보를 포함해 비용을 지불할 가치가 있는 두 가지 클라우드 서비스를 살펴봅니다.',
    metaDescription:
      '로컬 AI 그림 생성 모델 비교: FLUX, SD 3.5, Qwen-Image를 내 GPU에서 실행할 때와 Adobe Firefly 클라우드를 VRAM, 라이선스, 가격으로 살펴봅니다.',
    twitterDescription:
      '2026년 로컬 AI 이미지 생성: FLUX, SD 3.5, Qwen-Image를 라이선스, VRAM, 품질 기준으로 비교하고, Adobe Firefly 같은 클라우드 서비스가 더 나은 선택이 되는 경우도 살펴봅니다.',
    audience:
      '자체 GPU에서 오픈 웨이트 이미지 생성 모델을 실행할지, 클라우드 서비스를 이용할지 고민하는 크리에이터와 개발자를 위한 콘텐츠입니다. 하드웨어 요구사항, 라이선스 세부 조항, 실제 사용 사례를 다룹니다.',
    readTime: '10분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 AI 이미지 생성',
    targetKeywords: [
      '2026년 로컬 AI 이미지 생성',
      'FLUX vs Stable Diffusion vs Qwen-Image',
      '2026년 최고의 오픈소스 이미지 모델',
      'FLUX schnell vs FLUX dev 라이선스',
      '로컬에서 AI 이미지 생성 실행하기',
      'Qwen-Image VRAM 요구사항',
      'Stable Diffusion 3.5 라이선스',
      '로컬 이미지 생성 GPU',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-Image와 FLUX.1 schnell(둘 다 Apache 2.0)은 GPU 8GB 이상에서 시작하기 좋은 선택지입니다. Qwen-Image-2.1은 PromptQuorum이 2026년 12월 23일에 읽은 라이선스에서 상업적 이용에 제한이 있고, FLUX dev와 SD 3.5도 공개된 라이선스에 제한이 있습니다. GPU가 없다면 클라우드 서비스가 맞습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'AI 이미지를 로컬에서 생성해야 할까요, 클라우드 서비스를 이용해야 할까요?',
        answer:
          'GPU가 8GB 이상이고 무제한으로 $0 비용의 이미지 생성을 원한다면 로컬에서 생성하십시오 — Qwen-Image(Apache 2.0, 뛰어난 텍스트 렌더링)나 FLUX.1 schnell(Apache 2.0, 빠름)이 무난한 시작점입니다. GPU가 없거나, 학습 데이터가 라이선스된 것으로 설명되는 서비스를 원하거나(Adobe는 Firefly에 대해 그렇게 설명합니다), 설정 없이 5분 안에 결과물을 원한다면 클라우드 서비스를 이용하십시오.',
        bullets: [
          'VRAM 8GB 미만 → 클라우드 서비스가 실용적인 선택입니다. 다만 이미지는 영상보다 훨씬 적은 하드웨어를 필요로 합니다.',
          'VRAM 8GB → FLUX.1 schnell, Stable Diffusion 3.5, SDXL, Qwen-Image(GGUF 양자화) — 로컬 메뉴 대부분이 이미 이 사양에서 실행됩니다.',
          'VRAM 12–16GB → FLUX.1 dev와 Kontext(비상업적 라이선스), 더 높은 정밀도의 Qwen-Image.',
          '매출 100만 달러 이상에서 상업적 이용이 필요한 경우 → 선택하기 전에 FLUX dev/Kontext의 비상업적 라이선스와 SD 3.5의 100만 달러 상한을 확인하십시오. Qwen-Image와 FLUX schnell의 Apache 2.0 본문에는 매출 상한이 없지만, Qwen-Image-2.1은 연구 또는 평가 목적으로만 쓸 수 있습니다.',
          '이미지 안에 읽을 수 있는 텍스트가 필요한 경우 → 로컬에서는 Qwen-Image를 먼저 시도하십시오(개발사는 강한 텍스트 렌더링을 보고합니다).',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '핵심 내용', anchor: '#key-takeaways' },
      { label: '2026년이 로컬 이미지의 전환점이 된 이유', anchor: '#market-context' },
      { label: '로컬의 문: 세 가지 무료 모델 계열', anchor: '#local-models' },
      { label: 'FLUX(Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL(Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image(Alibaba)', anchor: '#qwen-image' },
      { label: '주목할 모델: HiDream-O1(Dev-2604)', anchor: '#one-to-watch' },
      { label: '새로운 릴리스', anchor: '#newer-releases' },
      { label: '하드웨어 관문', anchor: '#hardware-gate' },
      { label: "DIY의 현실: '무료'가 요구하는 것", anchor: '#diy-reality' },
      { label: 'ComfyUI와 다른 인터페이스 다섯 가지', anchor: '#interfaces' },
      { label: 'AI 이미지가 실제로 유용한 분야', anchor: '#use-cases' },
      { label: '클라우드의 문: 고려할 만한 두 가지 서비스', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: '구독료와의 손익분기', anchor: '#volume-cost' },
      { label: '클라우드냐 로컬이냐: 당신의 문은 어디입니까?', anchor: '#decision-guide' },
      { label: '실제 작동 영상 보기', anchor: '#video-roundup' },
      { label: '자주 묻는 질문', anchor: '#faq' },
      { label: '결론', anchor: '#verdict' },
      { label: '출처', anchor: '#sources' },
      { label: '관련 콘텐츠', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Qwen-Image는 관대한 Apache 2.0 라이선스로 제공되며 텍스트 렌더링이 뛰어난 최상위 로컬 이미지 모델입니다.** Apache 2.0 본문에는 매출 상한이 없습니다. 2026년 9월의 Qwen-Image-2.1은 다릅니다. 2026년 12월 23일에 읽은 라이선스는 비상업적 사용만 허용합니다.',
          "**FLUX의 라이선스는 변형 모델별로 다릅니다.** FLUX.1 schnell은 Apache 2.0(해당 라이선스 조건 안에서 상업적 이용 가능)이며, FLUX.1/2 dev와 Kontext는 Black Forest Labs의 비상업적 라이선스를 사용합니다 — 모델 자체를 상업적으로 이용하려면 유료 라이선스가 필요하지만, FLUX.1 [dev] 라이선스 본문은 조건부로 생성 결과물의 상업적 이용을 허용합니다.",
          '**Stable Diffusion 3.5는 가장 방대한 로컬 생태계**(LoRA, ControlNet, 튜토리얼)를 갖추고 있지만, Community License는 무료 상업적 이용을 연간 매출 100만 달러까지로 제한합니다.',
          '**VRAM 8GB로 로컬 메뉴 대부분을 실행할 수 있습니다.** 이미지는 영상보다 훨씬 적은 하드웨어를 필요로 합니다 — 영상 생성에서 버거워하는 GPU도 대부분의 이미지 모델은 무리 없이 처리합니다.',
          '**PromptQuorum은 이 글에 나오는 어떤 서비스와도 제휴 관계가 없습니다.** 모든 링크는 수수료를 발생시키지 않는 일반 참고 링크이며, 서비스의 우수성과는 무관합니다.',
          '**프라이버시는 플랜에 따라 다릅니다.** 2026년 12월 23일에 읽은 Ideogram 플랜 페이지는 비공개 생성을 유료 Plus 플랜 기능으로 표시합니다. 반면 로컬 생성은 기본적으로 프롬프트와 이미지가 내 컴퓨터에 머뭅니다.',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: '2026년이 로컬 이미지의 전환점이 된 이유',
        content:
          '오픈 이미지 모델은 격차를 좁혔을 뿐 아니라, 일부 영역에서는 앞서 나가고 있습니다. 2026년 5월 MIT 라이선스로 공개된 80억 파라미터 모델 HiDream-O1은 Dev-2604 변형이 있으며, 모델 카드에 따르면 이 변형은 Artificial Analysis의 text-to-image 아레나에서 8위로 데뷔했습니다(카드의 주장, 미확인). Alibaba의 Qwen-Image는 이미지 안의 텍스트를 읽기 쉽게 잘 렌더링합니다. 그리고 Qwen-Image-Edit, FLUX Kontext와 같은 편집 모델은 이제 평범한 언어로 된 지시만으로 기존 사진 속 객체, 배경, 텍스트를 로컬에서 무료로 바꿀 수 있습니다.\n\n클라우드 쪽에도 2026년 나름의 이야기가 있습니다. 시장은 소수의 진지한 경쟁자들 중심으로 재편되었고, 유료 진입 플랜은 월 $10 안팎에서 시작하며(2026년 12월 23일에 읽은 한국 가격으로 Adobe Firefly Standard는 월 ₩15,200, 부가세 포함), Adobe는 Firefly의 라이선스된 학습 데이터를 비즈니스 사용자에게 내세웁니다. 두 선택지 모두 실제로 훌륭합니다. 문제는 어느 쪽이 당신에게 맞느냐입니다 — 그리고 영상과 달리, 이미지의 하드웨어 기준은 훨씬 낮아서 로컬이라는 선택지가 훨씬 더 많은 사람에게 현실적입니다.',
      },
      localModels: {
        id: 'local-models',
        title: '로컬의 문: 세 가지 무료 모델 계열',
        content:
          '세 모델 모두 ComfyUI(또는 유사한 로컬 인터페이스)를 통해 자신의 컴퓨터에서 실행됩니다. 영상 생성과 마찬가지로, 이들은 LLM이 아니라 디퓨전 모델입니다 — Ollama에서는 실행되지 않습니다.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen-Image는 2026년 유력한 전천후 로컬 이미지 모델입니다 — Apache 2.0, 뛰어난 텍스트 렌더링 — 반면 FLUX는 (변형별 라이선스 유의 사항이 있지만) 사실적 이미지 품질에서, Stable Diffusion 3.5는 생태계의 깊이에서 앞섭니다.' },
          { type: 'plain-terms', text: '한 가지 답만 원한다면: GPU 8GB 이상을 확보하고 Qwen-Image를 실행하십시오. 관대한 Apache 2.0 라이선스를 사용하며 텍스트 렌더링이 뛰어납니다.' },
        ],
        columns: ['계열', '라이선스', 'VRAM', '주요 특징'],
        rows: [
          { '계열': 'FLUX(Black Forest Labs)', '라이선스': '분리형 — schnell은 Apache 2.0, dev/Kontext는 유료 라이선스 없이는 비상업적', 'VRAM': '8GB(schnell)~24GB(FLUX.2 dev)', '주요 특징': '사실적 이미지 품질의 기준; Kontext는 로컬 편집을 선도' },
          { '계열': 'Stable Diffusion 3.5 + SDXL(Stability AI)', '라이선스': 'Stability Community License — 매출 100만 달러 미만은 무료', 'VRAM': '8–12GB', '주요 특징': '가장 방대한 로컬 LoRA/ControlNet 생태계' },
          { '계열': 'Qwen-Image(Alibaba)', '라이선스': 'Apache 2.0(Qwen-Image, -2512)', 'VRAM': '8GB(GGUF)~24GB(풀 정밀도)', '주요 특징': '이미지 내 텍스트 렌더링에 강점' },
        ],
        note:
          "이러한 모델은 반드시 아래에 링크된 공식 저장소에서만 다운로드하십시오 — 서드파티 '무료 다운로드' 사이트는 무엇이 들어 있는지 알 수 없는 방식으로 모델을 재포장해서 배포합니다.",
      },
      flux: {
        id: 'flux',
        title: 'FLUX(Black Forest Labs) — 사실적 이미지 품질의 기준, 등급별 라이선스',
        content:
          "FLUX 계열은 진지한 로컬 이미지 작업의 기본 선택지입니다. FLUX.2 [dev] (320억 파라미터)는 최대 10장의 참조 이미지를 결합하면서도 캐릭터, 제품, 스타일의 일관성을 유지해, 사실적 이미지 품질과 고해상도에서 선두를 달립니다. FLUX.1 [schnell]은 VRAM 8GB만으로도 1–4단계 만에 고품질 이미지를 생성합니다. FLUX.1 Kontext는 기존 이미지를 편집하는 로컬 모델 중 선두주자입니다.\n\n**라이선스 — 이 부분은 주의 깊게 읽으십시오: 계열 전체가 나뉘어 있습니다.** FLUX.1 [schnell]은 Apache 2.0으로, 라이선스 조건 안에서 상업적 이용이 가능합니다. FLUX.1/2 [dev]와 Kontext는 Black Forest Labs의 비상업적 라이선스를 사용합니다 — 모델 자체를 상업용 제품이나 서비스에 사용하려면 BFL로부터 유료 라이선스를 취득해야 합니다. FLUX.1 [dev]의 경우 라이선스 본문(v1.1.1)은 조건(콘텐츠 필터링 또는 검토, 법적으로 요구되는 경우 AI 사용 표시)을 충족하면 생성 결과물을 상업적 목적을 포함해 어떤 목적으로든 사용할 수 있다고 별도로 규정합니다. FLUX.2 [dev]와 Kontext의 라이선스는 직접 확인하십시오. 여기서 '오픈 웨이트'는 '상업적으로 문제없음'을 의미하지 않습니다.\n\n하드웨어: 8GB(schnell), 12–16GB(dev/Kontext), 24GB(FLUX.2 dev, GGUF Q4).",
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL(Stability AI) — 생태계 전략',
        content:
          'SD 3.5(80억 파라미터 Large / 25억 파라미터 Medium)는 더 이상 품질 면에서 선두가 아니지만, 다른 모델에는 없는 것을 갖고 있습니다: 로컬 AI 중 가장 방대한 생태계입니다. 수년간 쌓인 커뮤니티 LoRA(모델에 특정 스타일, 캐릭터, 제품 외형을 학습시키는 소규모 추가 파일), ControlNet, 튜토리얼 덕분에 무엇을 만들고 싶든 이미 누군가 관련 부품을 만들어 두었습니다.\n\n하드웨어: 변형에 따라 8–12GB; SDXL은 8GB에서도 무난히 실행됩니다.\n\n라이선스: Stability Community License — 연간 매출이 100만 달러 미만이면 상업적 이용이 무료이며, 그 이상이면 Enterprise License가 필요합니다. 프리랜서와 소규모 사업체에는 문제없지만, 규모가 커지면 실질적인 제약이 됩니다.',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image(Alibaba) — Apache 2.0 라이선스에 텍스트 렌더링이 강점',
        content:
          'Alibaba는 2025년 8월 Qwen-Image(200억 파라미터)를 Apache 2.0 라이선스로 오픈소스화했습니다. 이 라이선스 본문에는 매출 기준도 비상업적 조항도 없습니다. 이 모델의 특기는 대부분의 모델이 여전히 어려워하는 부분입니다: 이미지 안에서 여러 언어로 읽을 수 있고 철자가 정확한 텍스트입니다. 포스터, 표지판, 인포그래픽, 헤드라인이 들어간 썸네일은 개발사가 내세우는 용도입니다.\n\n보너스: Qwen-Image-Edit은 기존 사진에 정밀한 프롬프트 기반 편집을 수행합니다 — 객체의 색상을 바꾸거나, 배경을 교체하거나, 텍스트를 수정하면서도 나머지는 그대로 보존합니다.\n\n하드웨어: 8GB(GGUF 양자화)~24GB(풀 정밀도). 라이선스: Apache 2.0 — 관대하지만 상업적 이용 전에 라이선스 본문을 확인하십시오.\n\n**모든 Qwen-Image 릴리스가 Apache 2.0은 아닙니다.** 2026년 9월 20일에 공개된 Qwen-Image-2.1은 Qwen Research License Agreement를 따릅니다. PromptQuorum이 2026년 12월 23일에 읽은 LICENSE 파일은 비상업적 사용을 연구 또는 평가 목적으로만 정의하고, 상업적 이용에는 라이선스 제공자에게 요청하는 별도 라이선스가 필요하다고 밝힙니다. Hugging Face는 Qwen-Image와 Qwen-Image-2512를 Apache 2.0으로 표기합니다.',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: '주목할 모델: HiDream-O1(Dev-2604)',
        content:
          '2026년 5월, Apache 2.0보다도 더 관대한 MIT 라이선스로 공개된 HiDream-O1(80억 파라미터)에는 Dev-2604 변형이 있으며, 모델 카드에 따르면 이 변형은 Artificial Analysis의 text-to-image 아레나에서 8위로 데뷔했습니다. 아직 신생 모델이라 생태계가 얇고, 장기적인 지원 여부도 검증되지 않았습니다(이 순위는 2026년 12월 23일에 읽은 모델 카드 한 곳에만 나오므로 확정된 사실로 받아들이지 마십시오). 하지만 이 궤적이 유지된다면, 이 순위는 1년 안에 다시 쓰일 것입니다.',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: '알아 둘 만한 새로운 릴리스(Qwen-Image-2.1, Z-Image Turbo, FLUX.2 [klein])',
        content: '이 밖에 알아 둘 만한 릴리스가 다섯 가지 더 있습니다. 아래 내용은 PromptQuorum이 2026년 12월 23일에 읽은 Hugging Face 공식 모델 카드와 라이선스 파일에 근거한 개발사 보고입니다.',
        items: [
          '**Qwen-Image-2.1** — 라이선스 파일에 따르면 2026년 9월 20일에 공개되었습니다. README는 시각 생성 구성 요소가 7B 파라미터이며 최대 10장의 참조 이미지를 지원한다고 설명합니다. Qwen Research License Agreement는 사용을 연구 또는 평가로 제한하고 상업적 이용은 별도 라이선스 요청으로 안내하므로, 기존 Qwen-Image의 Apache 2.0 조건은 이어지지 않습니다. [모델 카드](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0, 6B 파라미터. 모델 카드는 8회 함수 평가, 16GB VRAM 소비자용 기기에 들어가는 크기, 중국어·영어 이중 언어 텍스트 렌더링을 설명합니다. [모델 카드](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0, 4B 파라미터. Black Forest Labs는 약 13GB VRAM(RTX 3090/4070급 이상)에서 동작하며 적합한 하드웨어에서 1초 미만에 생성할 수 있다고 밝힙니다. [klein] 9B 변형은 비상업 라이선스를 사용합니다. [모델 카드](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5.6B 오픈 웨이트, FLUX Kommunity License v1.0(비상업적 사용, 그리고 연간 총수익 500만 미국 달러 미만인 해당 사용자의 결과물 상업적 생성 허용. 그 밖의 용도는 상업용 라이선스 필요). 모델 카드는 테스트 환경(B200, 1024×1024)의 최대 GPU 메모리를 25–31GB로 보고하므로 8GB로 쓸 수 있는 선택지는 아닙니다. [모델 카드](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — 2025년 12월 Qwen-Image 업데이트. 크기(20B)와 Apache 2.0 라이선스는 같으며, 모델 카드에 따르면 인물 사실감, 자연스러운 디테일, 텍스트 렌더링이 개선되었습니다. [모델 카드](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          '이 릴리스들은 별도로 명시한 경우를 제외하고 위의 하드웨어 표나 상업적 사용 규칙을 바꾸지 않습니다. 상업적으로 사용하기 전에 각 라이선스를 확인하십시오. 이 페이지는 일반 정보이며 법률 자문이 아닙니다.',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: '하드웨어 관문(생각보다 낮습니다)',
        content: [
          '영상 관련 글이 로컬 AI를 겁먹게 만들었다면, 이번은 희소식입니다: 이미지는 훨씬 가벼운 작업입니다. 중고 RTX 3060 12GB(eBay 최근 호가 기준 약 $220–370)만으로도 아래 표의 첫 두 행을 처리할 수 있습니다. 영상 생성에서는 24GB가 편안한 기준이라는 점과 비교해 보십시오.',
          '본인의 하드웨어가 어디에 해당하는지 모르시겠습니까? 다음 가이드가 계산을 대신해 드립니다: 모델별 정확한 요구사항은 [VRAM 계산기](/ko/local-llms/vram-calculator-local-llm), 모델 크기별 차트는 [VRAM은 얼마나 필요할까요?](/ko/local-llms/how-much-vram-local-llm), 하드웨어 선택은 [로컬 AI를 위한 최고의 GPU](/ko/local-llms/best-gpus-for-local-llms)와 [최고의 예산형 GPU](/ko/local-llms/best-budget-gpus-local-llm), 플랫폼 비교는 [GPU vs CPU vs Apple Silicon](/ko/local-llms/gpu-vs-cpu-vs-apple-silicon)을 참고하십시오.',
        ],
        columns: ['보유 GPU', '실행 가능한 모델'],
        rows: [
          { '보유 GPU': 'VRAM 8GB', '실행 가능한 모델': 'FLUX.1 schnell, SD 3.5, SDXL, Qwen-Image(GGUF) — 메뉴 대부분' },
          { '보유 GPU': 'VRAM 12–16GB', '실행 가능한 모델': 'FLUX.1 dev와 Kontext, 더 높은 정밀도의 Qwen-Image' },
          { '보유 GPU': 'VRAM 24GB 이상', '실행 가능한 모델': '위의 모델에 더해 FLUX.2 dev(GGUF Q4)' },
        ],
        note:
          '대략적인 하드웨어 비용: 중고 RTX 3060 12GB는 2026년 11월 20일에 읽은 eBay 호가(2차 자료) 기준 약 $220–370입니다. eBay 페이지는 2026년 12월 23일에 다시 읽을 수 없어 이전에 읽은 수치를 그대로 두었습니다. GPU 가격은 계속 변동하므로 구매 전 현재 가격을 확인하십시오. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      diyReality: {
        id: 'diy-reality',
        title: "DIY의 현실: '무료'가 요구하는 것",
        content:
          '영상 관련 글과 마찬가지로 솔직하게 말씀드립니다. 로컬 이미지 생성이 의미하는 바는 다음과 같습니다:\n\n**설정.** ComfyUI 또는 유사한 인터페이스, 올바른 폴더에 위치한 모델 파일, 이따금 발생하는 종속성 오류. 일주일이 아니라 하루 저녁이면 충분합니다 — 이미지 설정은 영상보다 훨씬 단순합니다 — 하지만 여전히 당신의 저녁 시간이 필요합니다. 최신 모델은 파일이 하나로 끝나지 않습니다. 2026년 12월 23일에 읽은 ComfyUI Flux 예제 페이지는 텍스트 인코더(t5xxl, clip_l)를 models/text_encoders에, VAE를 models/vae에, 모델을 models/diffusion_models에 두도록 안내하며, 모델마다 맞는 워크플로우가 필요합니다. 커뮤니티 체크포인트와 LoRA는 기본 모델과 별개의 자체 라이선스를 따릅니다.\n\n**프롬프트 작성.** 내장 프롬프트 도우미도, 스타일 프리셋도, 콘텐츠 필터도 없습니다(완전한 통제권 — 그리고 완전한 책임). 프롬프트는 직접 작성해야 합니다. [시스템 프롬프트 vs 사용자 프롬프트](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)와 [로컬 모델을 위한 프롬프트 엔지니어링](/ko/local-llms/prompt-engineering-for-local-models) 가이드가 그대로 적용되는 기본 원리를 다룹니다.\n\n**마무리 작업.** 업스케일링, 얼굴 보정, 배치 정리 — 직접 선택하는 별도의 도구와 노드입니다. 30장의 이미지에서 일관된 캐릭터를 원하십니까? 그것이 LoRA 학습입니다: 가능하고 문서화되어 있지만, 하나의 프로젝트입니다.',
        promptExamples: [
          { label: '약한 프롬프트(한 줄)', text: 'A cat' },
          { label: '구조화된 프롬프트(이미지 모델이 필요로 하는 형태)', text: 'Studio portrait of a ginger cat in a tiny knitted scarf, soft window light from the left, shallow depth of field, 85mm lens look, warm autumn tones, high detail' },
        ],
        note:
          '주제, 스타일/매체, 조명, 구도, 분위기 — 다섯 가지 요소를 한 문장에 담습니다. 이렇게 프롬프트를 구조화하는 작업이 바로 PromptQuorum이 자동화하는 부분입니다.',
      },
      interfaces: {
        id: 'interfaces',
        title: 'ComfyUI는 이 글이 전제하는 인터페이스이며, 알아 둘 인터페이스가 다섯 가지 더 있습니다',
        content:
          '모델 파일을 실행하려면 인터페이스가 필요합니다. PromptQuorum 디렉터리는 아래 여섯 가지를 다루며, 인터페이스마다 불러올 수 있는 모델이 다르므로 모델을 내려받기 전에 앱의 공식 문서를 확인하십시오.',
        items: [
          '[ComfyUI](/ko/power-local-llm/comfyui-review) — 이미지 생성 워크플로우를 위한 노드 기반 인터페이스(Windows, macOS, Linux).',
          '[Stable Diffusion WebUI Forge](/ko/power-local-llm/stable-diffusion-forge-review) — 더 빠른 추론과 낮은 VRAM 사용을 목표로 한 Stable Diffusion WebUI의 최적화 포크.',
          '[Fooocus](/ko/power-local-llm/fooocus-review) — 간소화된 Stable Diffusion 인터페이스. 2026년 12월 23일에 읽은 README는 프로젝트 상태를 "Limited Long-Term Support (LTS) with Bug Fixes Only"로 표기합니다.',
          '[InvokeAI](/ko/power-local-llm/invokeai-review) — Apache 2.0으로 제공되는 Windows, Linux, macOS용 이미지 생성 인터페이스.',
          '[Draw Things](/ko/power-local-llm/draw-things-review) — macOS와 iOS에서 로컬 이미지 생성(앱은 비공개 소스이며, 코드 일부는 [GPL-3.0 커뮤니티 저장소](https://github.com/drawthingsai/draw-things-community)에 공개되어 있습니다).',
          '[DiffusionBee](/ko/power-local-llm/diffusionbee-review) — 로컬 Stable Diffusion을 위한 원클릭 패키지 Mac 앱.',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'AI 이미지가 실제로 유용한 분야',
        content:
          '문을 고르기 전에, 무엇을 위해 그 문을 여는지부터 알아야 합니다. 현실적인 사용 사례 지도는 다음과 같습니다:\n\n- **콘텐츠 사이트와 블로그:** 히어로 이미지, 아티클 삽화, 소셜 미리보기 카드.\n- **YouTube와 소셜 미디어:** 썸네일, 채널 아트, 게시물 그래픽, 광고 소재 — 빠른 A/B 변형 포함.\n- **이커머스와 마케팅:** 제품 목업, 라이프스타일 장면, 같은 촬영본의 시즌별 변형.\n- **업무 자료:** 프레젠테이션 시각 자료, 피치덱 그래픽, 콘셉트 목업.\n- **창작 프로젝트:** 책 표지, 콘셉트 아트, 무드보드, 주문형 인쇄 디자인.\n- **생성뿐 아니라 편집도:** Qwen-Image-Edit이나 FLUX Kontext로 배경을 교체하거나, 객체를 제거하거나, 제품 사진 스타일을 바꾸거나, 그래픽 속 텍스트를 수정합니다.\n\n두 가지 솔직한 한계가 있습니다: AI 이미지는 대량 작업에서 정확한 브랜드 일관성을 유지하는 데 여전히 어려움을 겪으며(로컬 LoRA가 도움이 되고, 클라우드 도구도 따라잡는 중입니다), 실제 인물, 실제 제품, 사실적 정확성이 필요한 작업에는 생성이 아니라 실제 사진 촬영이 필요합니다. 함께 보기: [AnimateDiff 2026 가이드](/ko/power-local-llm/animatediff-video-generation-guide).',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: '클라우드의 문: 고려할 만한 두 가지 서비스',
        content:
          'Adobe Firefly와 getimg.ai를 선택한 이유는 이 둘이 가장 흔한 두 가지 클라우드 수요를 실제로 충족하기 때문입니다: Adobe가 학습 데이터를 라이선스된 것으로 설명하는 설정 불필요 서비스, 그리고 로컬에서 클라우드로 넘어가는 가장 쉬운 다리. Midjourney와 ChatGPT도 이미지 생성에 널리 쓰이지만, 이 두 가지 특정 수요 중 어느 쪽에도 이 둘만큼 직접적으로 부합하지 않습니다 — Firefly와 getimg.ai는 이번 비교에서 더 유용한 선택지일 뿐, 기본값은 아닙니다.',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — Adobe에 따르면 라이선스된 콘텐츠로 학습',
        content:
          "Adobe는 저작권 위험을 줄이기 위해 Firefly를 Adobe Stock과 공개적으로 라이선스된 콘텐츠로 학습시켰다고 밝힙니다. PromptQuorum은 이 주장과 Adobe의 면책 조건을 평가하지 않았습니다. Firefly는 Photoshop을 비롯한 Creative Cloud 전반과 직접 통합되므로, 이미 Creative Cloud를 쓰고 있다면 이것이 클라우드의 문입니다. 2026년 12월 23일에 읽은 Adobe 플랜 페이지에는 하루 생성 횟수가 제한된 Free 플랜이 나와 있습니다. 한국 가격은 Standard가 월 ₩15,200(부가세 포함)에 2,000 생성 크레딧, Pro가 월 ₩30,300, Pro Plus가 월 ₩75,800입니다. 적합한 대상: 이미 Creative Cloud를 쓰는 전문가와 에이전시.",
        blockquote:
          '**설정 없이 쓸 수 있는 클라우드 옵션을 시도해 보고 싶으십니까?** GPU가 없거나 로컬 모델 관리를 원하지 않는다면, 로컬 설정을 시작하기 전에 Adobe Firefly를 먼저 사용해 보십시오. [Adobe Firefly 사용해 보기 →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — 로컬 모델의 클라우드 버전',
        content:
          '대부분의 비교 글이 놓치는 반전은 이것입니다: getimg.ai는 원래 로컬에 설치할 오픈 모델(FLUX 등)을 다른 모델과 함께 — 하나의 인터페이스에서 20개 이상 — 사용자의 GPU가 아니라 자체 GPU에서 실행합니다. 설정도, VRAM 계산도 필요 없으며, 모든 플랜에 상업적 이용 권한이 포함됩니다. 로컬이라는 문이 끌리지만 하드웨어가 뒷받침되지 않는다면, 이것이 그 다리입니다. 2026년 12월 23일에 독일 IP 주소로 읽은 가격 페이지에는 무료 플랜이 없었고, Entry가 월 €16에 8,000 크레딧(Core €38에 19,000, Plus €85에 42,500, Ultra €210에 107,500)으로 표시되었으며, 월간 결제에 세금이 포함된 가격입니다. 연간 결제는 29% 저렴하다고 표시되며 가격은 국가별로 다를 수 있습니다. 적합한 대상: GPU 없이 로컬을 궁금해하는 사용자, ComfyUI 학습 곡선 없이 다양한 오픈 모델을 원하는 모든 사람.\n\n(추가로 언급할 만한 서비스: Ideogram은 이미지 내 텍스트 작업을 겨냥한 클라우드 서비스입니다. 2026년 12월 23일에 읽은 [플랜 페이지](https://docs.ideogram.ai/plans-and-billing/available-plans)는 새 계정이 크레딧을 구매하거나 구독하기 전까지 둘러보기만 가능하다고 밝히며(일부 자격이 있는 계정은 매주 무료 크레딧을 받습니다), Plus는 월 $20(연간 결제 시 월 $16)에 2,400 크레딧이고 비공개 생성을 포함합니다.)',
        blockquote:
          '**GPU 없이 로컬 모델을 이용하고 싶으십니까?** getimg.ai는 ComfyUI 설치나 VRAM 요구사항 없이 클라우드를 통해 FLUX와 같은 오픈 모델에 접근할 수 있게 해줍니다. [getimg.ai 사용해 보기 →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: '구독료와의 손익분기는 약 11개월에서 37개월입니다',
        content:
          '손익분기는 이미 가진 장비에 따라 달라집니다. PromptQuorum이 위 가격으로 계산하면, 중고 RTX 3060 12GB(2026년 11월 20일에 읽은 eBay 호가 기준 약 $220–370)는 월 $9.99인 Adobe Firefly Standard 약 22–37개월 치, 또는 월 $20인 Ideogram Plus 약 11–19개월 치에 해당합니다. 이 계산에는 전기료, 나머지 PC 비용, 설정에 드는 시간이 빠져 있으며, 구독의 월 크레딧이 내 생성량을 감당한다고 가정합니다. Adobe는 Standard에 2,000 크레딧을, getimg.ai는 월 €16인 Entry에 8,000 크레딧을 표시합니다. 이미지당 크레딧은 모델마다 다르므로 비교하기 전에 내 이미지 수를 세어 보십시오. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: '클라우드냐 로컬이냐: 당신의 문은 어디입니까?',
        content: '요약하면 다음과 같이 상황별로 정리됩니다:',
        columns: ['상황', '추천'],
        rows: [
          { '상황': 'GPU가 없거나 VRAM 8GB 미만', '추천': '클라우드: getimg.ai(오픈 모델, 설정 불필요) 또는 테스트용 Adobe Firefly Free 플랜' },
          { '상황': '가끔 이미지가 필요하며 설정에 대한 인내심이 전혀 없음', '추천': '클라우드: Adobe Firefly(가장 간단함) 또는 getimg.ai(모델 선택지가 가장 많음)' },
          { '상황': '이미지 안의 텍스트(포스터, 썸네일)', '추천': '로컬: Qwen-Image' },
          { '상황': '대규모 상업용 제품', '추천': "로컬: Qwen-Image 또는 FLUX schnell(Apache 2.0) — 먼저 SD 3.5의 100만 달러 상한과 FLUX dev의 비상업적 조건을 확인하십시오" },
          { '상황': '학습 데이터를 묻는 클라이언트 작업', '추천': '클라우드: Adobe Firefly(Adobe에 따르면 라이선스된 학습 데이터)' },
          { '상황': '클라이언트 작업, 미출시 제품, 프라이버시에 민감한 경우', '추천': '로컬 — 프롬프트와 이미지는 기본적으로 내 컴퓨터에 머뭅니다' },
          { '상황': 'GPU 8GB 이상, 대량 작업, 한계 비용 $0', '추천': '로컬: 속도는 schnell, 텍스트는 Qwen-Image, 스타일은 SD 3.5' },
          { '상황': '여러 이미지에 걸친 일관된 캐릭터/스타일', '추천': '로컬에서 LoRA 활용(SD 3.5/SDXL 생태계)' },
        ],
        blockquote:
          '**GPU가 없으십니까? 클라우드부터 시작하십시오.** 아직 확신이 서지 않는다면, Firefly의 Free 플랜을 사용하거나 getimg.ai로 하드웨어 구매 없이 오픈 모델을 실험해 보십시오. [Adobe Firefly 사용해 보기 →](https://firefly.adobe.com/) · [getimg.ai 사용해 보기 →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: '실제 작동 영상 보기',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — FLUX.2 dev를 로컬에서 실행해 생성한 결과물입니다.',
          "[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE) — Qwen-Image의 텍스트 렌더링을 보여주는 생성 결과물입니다.",
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — Qwen-Image-Edit과 FLUX Kontext를 실제 편집 작업으로 비교합니다.',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — 시작부터 끝까지 실제 설정 과정입니다.',
        ],
        note:
          '이 영상들은 PromptQuorum이 제작한 것이 아니라 제3자가 제작한 것입니다. 참고용으로만 포함되었으며, 해당 채널이나 다른 콘텐츠에 대한 보증을 의미하지 않습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'VRAM 8GB로 AI 이미지를 생성할 수 있습니까?',
            a: '예 — 충분히 가능합니다. FLUX.1 schnell, SD 3.5, SDXL, 양자화된 Qwen-Image 모두 8GB에서 실행됩니다. 이미지는 영상보다 훨씬 가벼우며, 이것이 영상 비교 글과의 가장 큰 차이점입니다.',
          },
          {
            q: '라이선스상 상업적 이용을 허용하는 로컬 이미지 모델은 무엇입니까?',
            a: 'Hugging Face 모델 카드에 따르면 Qwen-Image와 FLUX.1 schnell은 Apache 2.0, HiDream-O1은 MIT로 표기되어 있습니다. 상업적으로 이용하기 전에 각 라이선스의 조건을 읽어 보십시오.',
          },
          {
            q: 'Qwen-Image-2.1을 상업적으로 사용할 수 있습니까?',
            a: 'PromptQuorum이 2026년 12월 23일에 읽은 라이선스 기준으로는 사용할 수 없습니다. Qwen Research License Agreement는 비상업적 사용을 연구 또는 평가 목적으로만 정의하며, 상업적 이용에는 라이선스 제공자의 별도 상업용 라이선스가 필요합니다. 이전의 Qwen-Image와 Qwen-Image-2512는 Hugging Face에서 Apache 2.0으로 표기되어 있습니다.',
          },
          {
            q: '무료 티어를 제공하는 클라우드 이미지 도구는 무엇입니까?',
            a: '2026년 12월 23일에 읽은 Adobe 플랜 페이지에는 하루 생성 횟수가 제한된 Free 플랜이 나와 있습니다. [Ideogram 문서](https://docs.ideogram.ai/plans-and-billing/available-plans)는 새 계정이 크레딧을 구매하거나 구독하기 전까지 둘러보기만 가능하다고 밝힙니다(일부 자격이 있는 계정은 매주 무료 크레딧을 받습니다). 같은 날 읽은 getimg.ai 가격 페이지에는 무료 플랜이 없었고 유료 플랜은 월 €16부터 시작했습니다(독일 IP 주소로 읽었으며 가격은 국가별로 다를 수 있습니다).',
          },
          {
            q: 'AI 모델이 이미지 안에 읽을 수 있는 텍스트를 넣을 수 있습니까?',
            a: '예. 2025–2026년의 큰 진전입니다. Qwen-Image는 개발사가 다국어 텍스트(영어·중국어 포함)용으로 내세우는 로컬 선택지이며, Ideogram 같은 클라우드 서비스도 이미지 내 텍스트를 겨냥합니다.',
          },
          {
            q: '클라우드에서 생성한 이미지는 비공개로 유지됩니까?',
            a: '서비스와 플랜에 따라 다릅니다. 2026년 12월 23일에 읽은 Ideogram 플랜 페이지는 비공개 생성을 유료 Plus 플랜 기능으로 표시합니다. 민감한 이미지를 생성하기 전에 각 서비스의 최신 프라이버시 약관을 반드시 확인하십시오 — 로컬 생성은 기본적으로 프롬프트와 이미지가 내 컴퓨터에 머뭅니다. 모델 다운로드와 일부 추가 기능은 여전히 네트워크를 사용합니다.',
          },
          {
            q: '이 도구들로 제 사진을 직접 편집할 수 있습니까?',
            a: '예. 로컬에서는 Qwen-Image-Edit과 FLUX Kontext가 평범한 언어로 된 지시만으로 객체, 배경, 색상, 텍스트를 바꿉니다. 클라우드에서는 Adobe Firefly의 Generative Fill(Photoshop 내장)과 getimg.ai의 편집 엔드포인트가 동일한 기능을 제공합니다.',
          },
          {
            q: '프롬프트 엔지니어링을 알아야 합니까?',
            a: '클라우드 도구에서는 그다지 필요하지 않습니다 — 대화체 지시만으로도 작동합니다. 로컬 모델에서는 구조화된 프롬프트(주제, 스타일, 조명, 구도)가 결과물을 크게 개선합니다. 이는 재능이 아니라 익힐 수 있는 기술입니다.',
          },
          {
            q: '소규모 사업체에는 로컬과 클라우드 중 무엇이 적합합니까?',
            a: '생성량과 이미 가진 GPU에 따라 다릅니다. 예를 들어 중고 RTX 3060 12GB(2026년 11월 20일에 읽은 eBay 호가 기준 약 $220–370)는 전기료와 나머지 PC 비용을 빼면 월 $9.99인 Adobe Firefly Standard 약 22–37개월 치, 월 $20인 Ideogram Plus 약 11–19개월 치에 해당합니다. GPU가 없고 가끔만 생성한다면 클라우드를 이용하십시오 — Creative Cloud를 쓴다면 Adobe Firefly, 모델 선택의 폭을 원한다면 getimg.ai. 생성량이 많거나 클라이언트 기밀성이 중요하다면 중고 GPU와 Qwen-Image를 검토할 만합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content:
          'GPU가 8GB 이상이거나(혹은 구매할 예정이거나), 이미지를 정기적으로 생성하며, 프라이버시와 한계 비용 $0, 완전한 창작 통제권을 원한다면 로컬을 선택하십시오. Qwen-Image가 탄탄한 기반입니다 — Apache 2.0, 뛰어난 텍스트 렌더링 — 사실적 이미지 품질은 FLUX(변형별 라이선스 차이에 유의), 방대한 스타일 생태계는 SD 3.5가 담당합니다.\n\n5분 안에 결과물을 원하거나, 가끔씩만 생성하거나, GPU가 없다면 클라우드를 선택하십시오. Adobe는 저작권 위험을 줄이기 위해 Firefly를 Adobe Stock과 공개적으로 라이선스된 콘텐츠로 학습시켰다고 밝힙니다. PromptQuorum은 이 주장과 Adobe의 면책 조건을 평가하지 않았습니다. getimg.ai는 오픈 모델이라는 개념은 마음에 들지만 직접 설치하고 싶지는 않은 사람을 위한 다리입니다.\n\n다음으로 영상 생성이 궁금하시다면 — 그것은 전혀 다른 하드웨어 이야기입니다. 짝을 이루는 글을 읽어 보십시오: [로컬 AI 영상 생성 vs. 클라우드](/ko/power-local-llm/local-ai-video-generation-vs-cloud).',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Hugging Face의 FLUX.1 schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — 공식 모델 카드 및 Apache 2.0 라이선스.',
          '[FLUX.1 dev 라이선스](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — 공식 비상업적 라이선스 조항.',
          '[Hugging Face의 FLUX.2 dev](https://huggingface.co/black-forest-labs/FLUX.2-dev) — 공식 모델 카드.',
          '[Hugging Face의 Stable Diffusion 3.5 Large](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — 공식 모델 카드 및 Community License 조항.',
          '[Hugging Face의 Qwen-Image](https://huggingface.co/Qwen/Qwen-Image) — 공식 모델 카드 및 Apache 2.0 라이선스.',
          '[Hugging Face의 Qwen-Image-Edit](https://huggingface.co/Qwen/Qwen-Image-Edit) — 공식 모델 카드.',
          '[Hugging Face의 HiDream-O1](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — 공식 모델 카드 및 MIT 라이선스.',
          '[Adobe Firefly](https://firefly.adobe.com/) — 공식 제품 페이지.',
          '[getimg.ai 가격 정보](https://getimg.ai/pricing) — 공식 플랜 및 가격 세부 정보. 2026년 12월 23일에 읽었으며 유로 가격은 독일 IP 주소 기준입니다.',
          '[Hugging Face의 FLUX.2 [klein] 4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — 공식 모델 카드와 Apache 2.0 라이선스.',
          '[Hugging Face의 FLUX 3 Image Klein](https://huggingface.co/black-forest-labs/flux-3-image-klein) — 공식 모델 카드와 FLUX Kommunity License 조건.',
          '[Hugging Face의 Qwen-Image-2512](https://huggingface.co/Qwen/Qwen-Image-2512) — 공식 모델 카드.',
          '[Adobe Firefly 플랜](https://www.adobe.com/products/firefly/plans.html) — 플랜 이름, 가격, Free 플랜. 2026년 12월 23일에 읽었습니다.',
          '[Ideogram 플랜과 크레딧](https://docs.ideogram.ai/plans-and-billing/available-plans) — 공식 플랜 페이지, 2026년 12월 23일에 읽었습니다.',
          '[Hugging Face의 Qwen-Image-2.1 LICENSE](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement, 2026년 12월 23일에 읽었습니다.',
          '[Hugging Face의 Z-Image-Turbo](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — 공식 모델 카드와 Apache 2.0 라이선스, 2026년 12월 23일에 읽었습니다.',
          '[ComfyUI Flux 예제](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — 텍스트 인코더, VAE, 모델의 파일 이름과 폴더, 2026년 12월 23일에 읽었습니다.',
          '[GitHub의 Fooocus](https://github.com/lllyasviel/Fooocus) — README의 프로젝트 상태, 2026년 12월 23일에 읽었습니다.',
          '[eBay: 중고 RTX 3060 12GB](https://www.ebay.com/shop/rtx-3060-12gb) — 2026년 11월 20일에 읽은 호가(2차 자료).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 콘텐츠',
        items: [
          '[AnimateDiff 2026 가이드: Stable Diffusion 모델 애니메이션화](/ko/power-local-llm/animatediff-video-generation-guide) — 여기서 선택한 체크포인트를 짧은 애니메이션 클립으로 바꾸는 단일 도구 심층 가이드입니다.',
          '[로컬 AI 영상 생성 vs. 클라우드](/ko/power-local-llm/local-ai-video-generation-vs-cloud) — 이미지 대신 영상을 다루는, 동일한 구조의 짝을 이루는 글입니다.',
          '[로컬 모델용 VRAM 계산기](/ko/local-llms/vram-calculator-local-llm) — 모델과 양자화 방식별 정확한 VRAM 요구사항.',
          '[VRAM은 얼마나 필요할까요?](/ko/local-llms/how-much-vram-local-llm) — 70억~700억 파라미터 모델 크기별 차트.',
          '[2026년 로컬 AI를 위한 최고의 GPU](/ko/local-llms/best-gpus-for-local-llms) — 예산 등급별 하드웨어 추천.',
          '[로컬 AI를 위한 최고의 예산형 GPU](/ko/local-llms/best-budget-gpus-local-llm) — 입문용 하드웨어 옵션.',
          '[GPU vs CPU vs Apple Silicon](/ko/local-llms/gpu-vs-cpu-vs-apple-silicon) — 로컬 추론을 위한 플랫폼 비교.',
          '[시스템 프롬프트 vs. 사용자 프롬프트](/ko/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — 이미지 프롬프트 작성에도 그대로 적용되는 프롬프트 구조화 기본 원리.',
          '[로컬 모델을 위한 프롬프트 엔지니어링](/ko/local-llms/prompt-engineering-for-local-models) — 구조화된 프롬프트 작성 기법.',
          '[Modly 리뷰](/ko/power-local-llm/modly-review) — 이미지나 텍스트 프롬프트를 내 GPU에서 내려받은 AI 모델(라이선스는 모델마다 다름)로 3D 메시로 바꾸는 데스크톱 앱으로, 2D 이미지 생성 다음 단계입니다.',
        ],
      },
    },
  },
  pt: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-pt.webp',
    title: 'Imagens de IA Local São Gratuitas. Imagens de IA na Nuvem São Instantâneas. Sua GPU Decide.',
    seoTitle: 'IA de imagens local 2026: FLUX vs SD 3.5 vs nuvem',
    intro:
      'Modelos de imagem abertos agora rodam com folga em GPUs de consumo — FLUX, Stable Diffusion 3.5 e Qwen-Image geram imagens localmente sem assinatura e sem custo por imagem. Serviços em nuvem trocam essa configuração por um fluxo de trabalho baseado em navegador e nenhum requisito de hardware. Este guia compara as principais famílias de modelos locais em termos de licença, requisitos de VRAM e casos de uso reais, e depois passa por dois serviços de nuvem que valem o investimento — com as letras miúdas de licença e preços que a maioria das comparações ignora.',
    metaDescription:
      'FLUX, SD 3.5, Qwen-Image e Z-Image Turbo na sua GPU, ou Adobe Firefly e getimg.ai na nuvem: comparação de VRAM, licenças, uso comercial e preços.',
    twitterDescription:
      'Geração local de imagens com IA em 2026: FLUX, SD 3.5 e Qwen-Image comparados em licença, VRAM e qualidade — e quando um serviço em nuvem como o Adobe Firefly é a melhor escolha.',
    audience:
      'Criadores e desenvolvedores decidindo entre rodar modelos de geração de imagens de pesos abertos na própria GPU ou usar um serviço em nuvem — cobre requisitos de hardware, letras miúdas de licenciamento e casos de uso reais.',
    readTime: '10 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'geração local de imagens com IA',
    targetKeywords: [
      'geração local de imagens com ia 2026',
      'flux vs stable diffusion vs qwen-image',
      'melhor modelo de imagem de código aberto 2026',
      'licença flux schnell vs flux dev',
      'rodar geração de imagens com ia localmente',
      'requisitos de vram do qwen-image',
      'licença stable diffusion 3.5',
      'gpu para geração local de imagens',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-Image e FLUX.1 schnell (ambos Apache 2.0) servem de ponto de partida com GPU de 8GB+. O Qwen-Image-2.1 limita o uso comercial na licença que a PromptQuorum leu em 23/12/2026; FLUX dev e SD 3.5 o limitam em suas licenças publicadas. Sem GPU, a nuvem serve.**',
    quickAnswerTop: {
      pt: {
        question: 'Devo gerar imagens de IA localmente ou usar um serviço em nuvem?',
        answer:
          'Gere localmente se você tem uma GPU de 8GB+ e quer gerações ilimitadas a $0 — Qwen-Image (Apache 2.0, renderização de texto sólida) ou FLUX.1 schnell (Apache 2.0, rápido) são pontos de partida razoáveis. Use um serviço em nuvem se você não tem GPU, quer um fornecedor cujos dados de treinamento são descritos como licenciados (a Adobe diz isso do Firefly), ou quer resultados nos próximos cinco minutos sem nenhuma configuração.',
        bullets: [
          'Menos de 8 GB de VRAM → um serviço em nuvem é a escolha prática, embora imagens precisem de muito menos hardware que vídeo.',
          '8 GB de VRAM → FLUX.1 schnell, Stable Diffusion 3.5, SDXL ou Qwen-Image (quantizado em GGUF) — a maior parte do cardápio local já cabe.',
          '12–16 GB de VRAM → FLUX.1 dev e Kontext (licença não comercial), Qwen-Image em precisão mais alta.',
          'Precisa de uso comercial acima de $1 milhão de receita → verifique a licença não comercial do FLUX dev/Kontext e o limite de $1 milhão do SD 3.5 antes de escolher; o texto Apache 2.0 do Qwen-Image e do FLUX schnell não fixa limite de receita, mas o Qwen-Image-2.1 se limita a pesquisa ou avaliação.',
          'Precisa de texto legível dentro da imagem → experimente o Qwen-Image localmente; seus desenvolvedores relatam boa renderização de texto.',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: 'Pontos Principais', anchor: '#key-takeaways' },
      { label: 'Por Que 2026 É o Ano em Que Imagens Locais Ficaram Sérias', anchor: '#market-context' },
      { label: 'A Porta Local: Três Famílias de Modelos Gratuitos', anchor: '#local-models' },
      { label: 'FLUX (Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL (Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image (Alibaba)', anchor: '#qwen-image' },
      { label: 'Um Para Observar: HiDream-O1 (Dev-2604)', anchor: '#one-to-watch' },
      { label: 'Lançamentos recentes', anchor: '#newer-releases' },
      { label: 'A Barreira de Hardware', anchor: '#hardware-gate' },
      { label: 'A Realidade do Faça Você Mesmo: O Que "Gratuito" Pede de Você', anchor: '#diy-reality' },
      { label: 'ComfyUI e Outras Cinco Interfaces', anchor: '#interfaces' },
      { label: 'Para Que Imagens de IA Realmente Servem', anchor: '#use-cases' },
      { label: 'A Porta da Nuvem: Dois Serviços Que Valem a Pena Considerar', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: 'Ponto de Equilíbrio Frente a uma Assinatura', anchor: '#volume-cost' },
      { label: 'Nuvem ou Local: Qual Porta É a Sua?', anchor: '#decision-guide' },
      { label: 'Veja-os em Ação', anchor: '#video-roundup' },
      { label: 'Perguntas Frequentes', anchor: '#faq' },
      { label: 'O Veredito', anchor: '#verdict' },
      { label: 'Fontes', anchor: '#sources' },
      { label: 'Leitura Relacionada', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**O Qwen-Image é um modelo local de imagem sob a licença Apache 2.0, com renderização de texto sólida.** O texto não fixa limite de receita; a licença do Qwen-Image-2.1 (lida em 23/12/2026) permite apenas uso não comercial.',
          '**A licença do FLUX é dividida por variante.** O FLUX.1 schnell é Apache 2.0 (uso comercial permitido dentro das condições dessa licença); o FLUX.1/2 dev e o Kontext usam a licença não comercial da Black Forest Labs — usar o próprio modelo comercialmente exige uma licença paga, enquanto o texto da licença do FLUX.1 [dev] permite, sob condições, o uso comercial das saídas geradas.',
          '**O Stable Diffusion 3.5 tem o ecossistema local mais profundo** (LoRAs, ControlNets, tutoriais), mas sua Community License limita o uso comercial gratuito a $1 milhão de receita anual.',
          '**8GB de VRAM cobre a maior parte do cardápio local.** Imagens precisam de muito menos hardware que vídeo — uma GPU que sofre com geração de vídeo lida com a maioria dos modelos de imagem sem dificuldade.',
          '**A PromptQuorum não tem nenhuma relação de afiliado com qualquer serviço deste artigo.** Todos os links são links de referência simples que não geram comissão, independentemente do mérito do serviço.',
          '**A privacidade depende do plano.** A página de planos do Ideogram, lida em 23/12/2026, inclui a geração privada no plano pago Plus; a geração local mantém, por padrão, seus prompts e imagens na sua máquina.',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: 'Por Que 2026 É o Ano em Que Imagens Locais Ficaram Sérias',
        content:
          'Os modelos de imagem abertos alcançaram o mercado — e em algumas categorias, ultrapassaram. O HiDream-O1, um modelo de 8B lançado sob licença MIT em maio de 2026, tem uma variante Dev-2604 que, segundo o model card, estreou em 8º lugar na arena de texto-para-imagem da Artificial Analysis (afirmação do card, não confirmada). O Qwen-Image, da Alibaba, renderiza bem texto legível dentro de imagens. E os modelos de edição — Qwen-Image-Edit, FLUX Kontext — agora alteram objetos, fundos e texto dentro de fotos existentes a partir de uma instrução em linguagem simples, localmente e de graça.\n\nO lado da nuvem tem sua própria história em 2026: o mercado se consolidou em torno de alguns players sérios, os planos pagos de entrada começam em torno de US$ 10 por mês (Adobe Firefly Standard: R$ 52,23 por mês no Brasil, lido em 23/12/2026), e a Adobe promove os dados de treinamento licenciados do Firefly junto a usuários corporativos. As duas portas são genuinamente boas. A questão é qual delas combina com você — e, diferente do vídeo, a barreira de hardware para imagens é baixa o suficiente para que a porta local seja realista para muito mais gente.',
      },
      localModels: {
        id: 'local-models',
        title: 'A Porta Local: Três Famílias de Modelos Gratuitos',
        content:
          'Os três rodam via ComfyUI (ou uma interface local similar) na sua própria máquina. Assim como na geração de vídeo: estes são modelos de difusão, não LLMs — eles não rodam no Ollama.',
        snippetBlocks: [
          { type: 'one-sentence', text: 'O Qwen-Image é um modelo local de imagem sólido e versátil em 2026 — Apache 2.0, renderização de texto sólida — enquanto o FLUX vence em fotorrealismo (com ressalvas de licença por variante) e o Stable Diffusion 3.5 vence em profundidade de ecossistema.' },
          { type: 'plain-terms', text: 'Se você só quer uma resposta: consiga uma GPU de 8GB+ e rode o Qwen-Image. Ele usa a licença permissiva Apache 2.0 e tem renderização de texto sólida.' },
        ],
        columns: ['Família', 'Licença', 'VRAM', 'Destaque'],
        rows: [
          { 'Família': 'FLUX (Black Forest Labs)', 'Licença': 'Dividida — schnell é Apache 2.0, dev/Kontext são não comerciais sem licença paga', 'VRAM': '8GB (schnell) a 24GB (FLUX.2 dev)', 'Destaque': 'Referência em fotorrealismo; Kontext lidera edição local' },
          { 'Família': 'Stable Diffusion 3.5 + SDXL (Stability AI)', 'Licença': 'Stability Community License — gratuita abaixo de $1M de receita', 'VRAM': '8–12GB', 'Destaque': 'Ecossistema local de LoRA/ControlNet mais profundo' },
          { 'Família': 'Qwen-Image (Alibaba)', 'Licença': 'Apache 2.0 (Qwen-Image, -2512)', 'VRAM': '8GB (GGUF) a 24GB (precisão total)', 'Destaque': 'Renderização sólida de texto legível dentro das imagens' },
        ],
        note:
          'Baixe qualquer um desses modelos apenas dos repositórios oficiais linkados abaixo — sites de "download grátis" de terceiros reempacotam modelos com sabe-se lá o quê dentro.',
      },
      flux: {
        id: 'flux',
        title: 'FLUX (Black Forest Labs) — a referência em fotorrealismo, com camadas de licença',
        content:
          'A família FLUX é o padrão para trabalho local sério com imagens. O FLUX.2 [dev] (32B) lidera em fotorrealismo e alta resolução, combinando até 10 imagens de referência mantendo consistência de personagem, produto e estilo. O FLUX.1 [schnell] gera imagens de qualidade em 1–4 passos com apenas 8GB de VRAM. O FLUX.1 Kontext é o líder local em edição de imagens existentes.\n\n**Licença — leia esta parte com atenção: a família é dividida.** O FLUX.1 [schnell] é Apache 2.0, que permite uso comercial dentro das condições da licença. O FLUX.1/2 [dev] e o Kontext usam a licença não comercial da Black Forest Labs — usar o próprio modelo em um produto ou serviço comercial exige uma licença paga da BFL. Para o FLUX.1 [dev], o texto da licença (v1.1.1) permite ainda usar as saídas geradas para qualquer finalidade, inclusive comercial, se você cumprir suas condições (filtragem ou revisão de conteúdo, divulgação do uso de IA quando a lei exigir); leia você mesmo as licenças do FLUX.2 [dev] e do Kontext. "Pesos abertos" não significa "uso comercial permitido" aqui.\n\nHardware: 8GB (schnell), 12–16GB (dev/Kontext), 24GB (FLUX.2 dev, GGUF Q4).',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL (Stability AI) — a aposta no ecossistema',
        content:
          'O SD 3.5 (8B Large / 2.5B Medium) não é mais o líder em qualidade, mas tem algo que os outros não têm: o ecossistema mais profundo da IA local. Anos de LoRAs da comunidade (pequenos arquivos complementares que ensinam ao modelo um estilo, um personagem ou a aparência de um produto), ControlNets e tutoriais significam que, seja o que for que você queira criar, alguém já construiu as peças.\n\nHardware: 8–12GB dependendo da variante; o SDXL roda bem com 8GB.\n\nLicença: Stability Community License — gratuita para uso comercial se sua receita anual for abaixo de $1M; acima disso, é necessária uma Enterprise License. Adequado para freelancers e pequenas empresas; uma restrição real em escala.',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image (Alibaba) — Apache 2.0 e forte em renderização de texto',
        content:
          'A Alibaba abriu o código do Qwen-Image (20B) em agosto de 2025 sob Apache 2.0; o texto da licença não fixa limite de receita nem cláusula não comercial. Sua especialidade é algo em que a maioria dos modelos ainda falha: texto legível e corretamente escrito dentro da imagem, em vários idiomas. Pôsteres, placas, infográficos e thumbnails com títulos são os usos que seus desenvolvedores destacam.\n\nBônus: o Qwen-Image-Edit faz edições precisas e baseadas em prompt em fotos existentes — muda a cor de um objeto, troca um fundo, corrige texto — preservando tudo o mais.\n\nHardware: 8GB (quantizado em GGUF) a 24GB (precisão total). Licença: Apache 2.0 — permissiva; ainda assim, leia o texto da licença antes do uso comercial.\n\n**Nem toda versão do Qwen-Image usa Apache 2.0.** O Qwen-Image-2.1 (lançado em 20 de setembro de 2026) segue a Qwen Research License Agreement. A PromptQuorum leu o arquivo LICENSE em 23/12/2026: ele define "não comercial" como apenas pesquisa ou avaliação e exige uma licença separada, solicitada ao licenciante, para uso comercial. O Hugging Face marca Qwen-Image e Qwen-Image-2512 como Apache 2.0.',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: 'Um Para Observar: HiDream-O1 (Dev-2604)',
        content:
          'Lançado em maio de 2026 sob a licença MIT — ainda mais permissiva que a Apache 2.0 — o HiDream-O1 (8B) tem uma variante Dev-2604 que, segundo o model card, estreou em 8º lugar na arena de texto-para-imagem da Artificial Analysis. É jovem, o ecossistema ainda é fino, e o suporte de longo prazo não está comprovado (o ranking vem apenas do model card, lido em 23/12/2026 — trate-o como não confirmado). Mas se a trajetória se mantiver, esta lista será reescrita dentro de um ano.',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: 'Lançamentos recentes que vale conhecer (Qwen-Image-2.1, Z-Image Turbo, FLUX.2 [klein])',
        content: 'Há outros cinco lançamentos que vale a pena conhecer. Os dados abaixo vêm dos model cards oficiais do Hugging Face e dos arquivos de licença que a PromptQuorum leu em 23/12/2026, e são declarações dos desenvolvedores.',
        items: [
          '**Qwen-Image-2.1** — lançado em 20 de setembro de 2026 segundo seu arquivo de licença; o README descreve 7B de parâmetros no componente de geração visual e até 10 imagens de referência. A Qwen Research License Agreement limita o uso a pesquisa ou avaliação e remete o uso comercial a um pedido de licença separado, de modo que as condições Apache 2.0 do Qwen-Image original não se aplicam. [Model card](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0, 6B de parâmetros; o model card cita 8 avaliações de função, ajuste em dispositivos de consumo com 16GB de VRAM e renderização de texto bilíngue (chinês e inglês). [Model card](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0, 4B de parâmetros; a Black Forest Labs informa que roda com cerca de 13GB de VRAM (classe RTX 3090/4070 ou superior) e pode gerar em menos de um segundo em hardware adequado. As variantes [klein] 9B usam licença não comercial. [Model card](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5,6B de pesos abertos sob a FLUX Kommunity License v1.0 (uso não comercial e geração comercial de saídas para usuários qualificados com menos de US$ 5 milhões de receita bruta anualizada; outros usos exigem licença comercial). O card informa 25–31GB de memória de GPU no pico em seu ambiente de teste (B200, 1024×1024), então não é uma opção de 8GB. [Model card](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — a atualização do Qwen-Image de dezembro de 2025: mesmo tamanho (20B) e licença Apache 2.0, com mais realismo humano, mais detalhe natural e melhor renderização de texto segundo o model card. [Model card](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          'Esses lançamentos não alteram a tabela de hardware nem as regras de uso comercial acima, exceto onde indicado. Confira cada licença antes do uso comercial; esta página é informação geral, não aconselhamento jurídico.',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: 'A Barreira de Hardware (Mais Baixa do Que Você Pensa)',
        content: [
          'Se o artigo complementar sobre vídeo te assustou em relação à IA local, esta é a tabela de boas notícias: imagens são simplesmente uma carga de trabalho muito mais leve. Uma RTX 3060 12GB usada cobre as duas primeiras linhas abaixo. Compare isso com a geração de vídeo, onde 24GB é o patamar confortável.',
          'Não sabe onde seu hardware se encaixa? Estes guias fazem a conta: [Calculadora de VRAM](/pt/local-llms/vram-calculator-local-llm) para requisitos exatos por modelo, [Quanta VRAM Você Precisa?](/pt/local-llms/how-much-vram-local-llm) para gráficos entre tamanhos de modelo, [Melhores GPUs para IA Local](/pt/local-llms/best-gpus-for-local-llms) e [Melhores GPUs Econômicas](/pt/local-llms/best-budget-gpus-local-llm) para escolhas de hardware, e [GPU vs CPU vs Apple Silicon](/pt/local-llms/gpu-vs-cpu-vs-apple-silicon) para comparações de plataforma.',
        ],
        columns: ['Sua GPU', 'O que você consegue rodar'],
        rows: [
          { 'Sua GPU': '8GB de VRAM', 'O que você consegue rodar': 'FLUX.1 schnell, SD 3.5, SDXL, Qwen-Image (GGUF) — a maior parte do cardápio' },
          { 'Sua GPU': '12–16GB de VRAM', 'O que você consegue rodar': 'FLUX.1 dev e Kontext, Qwen-Image em precisão mais alta' },
          { 'Sua GPU': '24GB+ de VRAM', 'O que você consegue rodar': 'Os modelos acima, mais o FLUX.2 dev (GGUF Q4)' },
        ],
        note:
          'Custo aproximado de hardware: os preços pedidos no eBay dos EUA, lidos em 20/11/2026 (dados secundários), ficavam em cerca de US$ 220–370 por uma RTX 3060 12GB usada. A página do eBay não pôde ser relida em 23/12/2026, e a PromptQuorum não leu preços brasileiros recentes. Preços de GPU mudam — verifique o valor atual antes de comprar. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'A Realidade do Faça Você Mesmo: O Que "Gratuito" Pede de Você',
        content:
          'A mesma honestidade do artigo complementar sobre vídeo. Geração local de imagens significa:\n\n**A configuração.** ComfyUI ou uma interface similar, arquivos de modelo nas pastas certas, o eventual erro de dependência. Uma noite, não uma semana — configurações de imagem são bem mais simples que as de vídeo — mas ainda assim, a sua noite. Modelos mais novos precisam de mais de um arquivo: a página de exemplos do Flux no ComfyUI, lida em 23/12/2026, coloca os codificadores de texto (t5xxl e clip_l) em models/text_encoders, o VAE em models/vae e o modelo em models/diffusion_models, e cada modelo precisa de um workflow compatível. Checkpoints e LoRAs da comunidade têm licenças próprias, separadas da licença do modelo base.\n\n**O prompting.** Sem assistente de prompt embutido, sem presets de estilo, sem filtro de conteúdo (controle total — e responsabilidade total). Você escreve os prompts sozinho. Os guias da PromptQuorum sobre [prompts de sistema vs. prompts de usuário](/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) e [engenharia de prompt para modelos locais](/pt/local-llms/prompt-engineering-for-local-models) cobrem os fundamentos que se aplicam diretamente aqui.\n\n**O acabamento.** Upscaling, correção de rosto, organização em lote — ferramentas e nós separados que você escolhe. Quer um personagem consistente em 30 imagens? Isso é treinamento de LoRA: viável, documentado, mas um projeto à parte.',
        promptExamples: [
          { label: 'Fraco (uma linha)', text: 'Um gato' },
          { label: 'Estruturado (o que os modelos de imagem precisam)', text: 'Retrato de estúdio de um gato ruivo com um pequeno cachecol de tricô, luz suave de janela vinda da esquerda, profundidade de campo rasa, aparência de lente 85mm, tons quentes de outono, alto nível de detalhe' },
        ],
        note:
          'Assunto, estilo/mídia, iluminação, composição, atmosfera — cinco ingredientes, uma frase. Estruturar prompts assim é exatamente o que o PromptQuorum automatiza.',
      },
      interfaces: {
        id: 'interfaces',
        title: 'O ComfyUI é a interface que este artigo pressupõe; outras cinco merecem ser conhecidas',
        content:
          'Um arquivo de modelo precisa de uma interface para rodar. O diretório da PromptQuorum cobre estas seis; os modelos que cada uma carrega diferem, então leia a documentação do app antes de baixar um modelo.',
        items: [
          '[ComfyUI](/pt/power-local-llm/comfyui-review) — interface baseada em nós para fluxos de geração de imagens (Windows, macOS, Linux).',
          '[Stable Diffusion WebUI Forge](/pt/power-local-llm/stable-diffusion-forge-review) — fork otimizado da WebUI do Stable Diffusion para inferência mais rápida e menor uso de VRAM.',
          '[Fooocus](/pt/power-local-llm/fooocus-review) — interface simplificada do Stable Diffusion; seu README, lido em 23/12/2026, indica o status do projeto como "Limited Long-Term Support (LTS) with Bug Fixes Only".',
          '[InvokeAI](/pt/power-local-llm/invokeai-review) — interface de geração de imagens para Windows, Linux e macOS sob Apache 2.0.',
          '[Draw Things](/pt/power-local-llm/draw-things-review) — geração local de imagens no macOS e no iOS (o app é de código fechado; parte do código está publicada em um [repositório comunitário GPL-3.0](https://github.com/drawthingsai/draw-things-community)).',
          '[DiffusionBee](/pt/power-local-llm/diffusionbee-review) — app para Mac empacotado em um clique para Stable Diffusion local.',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'Para Que Imagens de IA Realmente Servem',
        content:
          'Antes de escolher uma porta, saiba para que você está passando por ela. O mapa realista de casos de uso:\n\n- **Sites de conteúdo e blogs:** imagens de destaque, ilustrações de artigos, cards de pré-visualização social.\n- **YouTube e redes sociais:** thumbnails, arte de canal, gráficos de posts, criativos de anúncios — incluindo variantes rápidas para teste A/B.\n- **E-commerce e marketing:** mockups de produtos, cenas de estilo de vida, variantes sazonais da mesma foto.\n- **Materiais de trabalho:** visuais de apresentação, gráficos de pitch deck, mockups de conceito.\n- **Projetos criativos:** capas de livros, arte conceitual, mood boards, designs para print-on-demand.\n- **Edição, não só criação:** com o Qwen-Image-Edit ou o FLUX Kontext — troque fundos, remova objetos, reestilize fotos de produtos, corrija texto em gráficos.\n\nDois limites honestos: imagens de IA ainda têm dificuldade com consistência exata de marca em lotes grandes (LoRAs locais ajudam; ferramentas em nuvem estão se atualizando), e qualquer coisa que exija pessoas reais, produtos reais ou precisão factual precisa de fotografia, não de geração. Veja também: [AnimateDiff 2026](/pt/power-local-llm/animatediff-video-generation-guide).',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: 'A Porta da Nuvem: Dois Serviços Que Valem a Pena Considerar',
        content:
          'A PromptQuorum escolheu o Adobe Firefly e o getimg.ai porque eles cobrem genuinamente as duas necessidades mais comuns de nuvem: um serviço sem configuração cujos dados de treinamento a Adobe descreve como licenciados, e a ponte mais fácil entre o local e a nuvem. O Midjourney e o ChatGPT também são amplamente usados para geração de imagens, mas nenhum dos dois atende a essas duas necessidades específicas de forma tão direta — Firefly e getimg.ai são as escolhas mais úteis para esta comparação, não uma opção padrão.',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly — treinado com conteúdo licenciado, segundo a Adobe',
        content:
          'A Adobe afirma que o Firefly é treinado com conteúdo do Adobe Stock e conteúdo licenciado abertamente para reduzir o risco de direitos autorais; a PromptQuorum não avaliou essa afirmação nem os termos de indenização da Adobe. O Firefly se integra diretamente com o Photoshop e o restante do Creative Cloud, então, se você já trabalha no Creative Cloud, esta é a porta da nuvem. A página de planos da Adobe, lida em 23/12/2026, mostra um plano Free com gerações diárias limitadas; no Brasil, o plano Standard custa R$ 52,23 por mês (a página não informa se inclui impostos) por 2.000 créditos generativos. Melhor para: profissionais e agências que já trabalham no Creative Cloud.',
        blockquote:
          '**Quer experimentar uma opção de nuvem sem configuração?** Se você não tem uma GPU ou não quer gerenciar modelos locais, experimente o Adobe Firefly antes de se comprometer com uma configuração local. [Experimente o Adobe Firefly →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai — a versão em nuvem dos modelos locais',
        content:
          'Aqui está a reviravolta que a maioria das comparações não percebe: o getimg.ai roda modelos abertos que você instalaria localmente (o FLUX entre eles), junto com outros modelos — mais de 20 em uma única interface — nas GPUs dele em vez das suas. Sem configuração, sem contas de VRAM, direitos comerciais incluídos em todos os planos. Se a porta local te atrai mas seu hardware diz não, esta é a ponte. A página de preços, lida em 23/12/2026 a partir de um endereço IP alemão, não mostrava plano gratuito e trazia o Entry a €16 por mês por 8.000 créditos (Core €38 por 19.000, Plus €85 por 42.500, Ultra €210 por 107.500), cobrado mensalmente com impostos incluídos; a cobrança anual aparece como 29% mais barata e os preços podem variar conforme o país. Melhor para: usuários curiosos sobre o local mas sem GPU, e qualquer um que queira variedade de modelos abertos sem a curva de aprendizado do ComfyUI.\n\n(Menção honrosa: Ideogram, um serviço em nuvem voltado a texto dentro da imagem. Sua [página de planos](https://docs.ideogram.ai/plans-and-billing/available-plans), lida em 23/12/2026, diz que uma conta nova só pode navegar até você comprar créditos ou assinar (algumas contas elegíveis recebem créditos gratuitos semanais); o Plus custa US$ 20 por mês (US$ 16 na cobrança anual) por 2.400 créditos e inclui geração privada.)',
        blockquote:
          '**Quer modelos locais sem ter a GPU?** O getimg.ai te dá acesso a modelos abertos como o FLUX pela nuvem, sem instalação do ComfyUI ou requisitos de VRAM. [Experimente o getimg.ai →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: 'O ponto de equilíbrio frente a uma assinatura vai de cerca de 11 a 37 meses',
        content:
          'O ponto de equilíbrio depende do que você já tem. A conta da PromptQuorum com os preços acima: uma RTX 3060 12GB usada a cerca de US$ 220–370 (preços pedidos no eBay lidos em 20/11/2026) equivale a cerca de 22–37 meses de Adobe Firefly Standard a US$ 9,99 por mês, ou a cerca de 11–19 meses de Ideogram Plus a US$ 20 por mês. A conta não inclui eletricidade, o resto do PC nem seu tempo de configuração, e supõe que os créditos mensais da assinatura cubram seu volume: a Adobe indica 2.000 créditos no Standard e o getimg.ai 8.000 no Entry, a €16 por mês. Os créditos por imagem variam conforme o modelo; conte suas próprias imagens antes de comparar. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: 'Nuvem ou Local: Qual Porta É a Sua?',
        content: 'A versão resumida, mapeada para situações comuns:',
        columns: ['Sua situação', 'Recomendação'],
        rows: [
          { 'Sua situação': 'Sem GPU, ou abaixo de 8GB de VRAM', 'Recomendação': 'Nuvem: getimg.ai (modelos abertos, sem configuração) ou o plano Free do Adobe Firefly para testar' },
          { 'Sua situação': 'Precisa de imagens ocasionalmente, zero tolerância para configuração', 'Recomendação': 'Nuvem: Adobe Firefly (mais simples) ou getimg.ai (mais opções de modelo)' },
          { 'Sua situação': 'Texto dentro das imagens (pôsteres, thumbnails)', 'Recomendação': 'Local: Qwen-Image' },
          { 'Sua situação': 'Produto comercial em escala', 'Recomendação': 'Local: Qwen-Image ou FLUX schnell (Apache 2.0) — verifique antes o limite de $1M do SD 3.5 e os termos não comerciais do FLUX dev' },
          { 'Sua situação': 'Trabalho com clientes que perguntam sobre os dados de treinamento', 'Recomendação': 'Nuvem: Adobe Firefly (dados de treinamento descritos pela Adobe como licenciados)' },
          { 'Sua situação': 'Trabalho com clientes, produtos ainda não lançados, sensível à privacidade', 'Recomendação': 'Local — prompts e imagens ficam na sua máquina por padrão' },
          { 'Sua situação': 'GPU de 8GB+, alto volume, custo marginal $0', 'Recomendação': 'Local: schnell para velocidade, Qwen-Image para texto, SD 3.5 para estilos' },
          { 'Sua situação': 'Personagem/estilo consistente em muitas imagens', 'Recomendação': 'Local com LoRAs (ecossistema SD 3.5/SDXL)' },
        ],
        blockquote:
          '**Sem GPU? Comece pela nuvem.** Se ainda estiver em dúvida, experimente o plano Free do Firefly ou use o getimg.ai para testar modelos abertos sem comprar hardware. [Experimente o Adobe Firefly →](https://firefly.adobe.com/) · [Experimente o getimg.ai →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: 'Veja-os em Ação',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w) — resultado gerado pelo FLUX.2 dev rodando localmente.',
          '[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE) — resultado gerado mostrando a renderização de texto do Qwen-Image.',
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ) — Qwen-Image-Edit e FLUX Kontext comparados em tarefas de edição reais.',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo) — o processo de configuração real, do início ao fim.',
        ],
        note:
          'Estes são vídeos de terceiros, não produzidos pela PromptQuorum. Incluídos apenas como referência — nenhum endosso ao canal ou a seu outro conteúdo está implícito.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas Frequentes',
        faqs: [
          {
            q: 'Consigo gerar imagens de IA com 8GB de VRAM?',
            a: 'Sim — com folga. FLUX.1 schnell, SD 3.5, SDXL e o Qwen-Image quantizado rodam todos com 8GB. Imagens são bem mais leves que vídeo; essa é a maior diferença em relação à comparação de vídeo da PromptQuorum.',
          },
          {
            q: 'Quais modelos locais de imagem permitem o uso comercial segundo a licença?',
            a: 'Segundo os model cards do Hugging Face, Qwen-Image e FLUX.1 schnell estão marcados como Apache 2.0 e HiDream-O1 como MIT. Leia as condições de cada licença antes do uso comercial.',
          },
          {
            q: 'Posso usar o Qwen-Image-2.1 comercialmente?',
            a: 'Não com a licença que a PromptQuorum leu em 23/12/2026: a Qwen Research License Agreement define "não comercial" como apenas pesquisa ou avaliação e exige uma licença comercial separada do licenciante. O Hugging Face marca os anteriores Qwen-Image e Qwen-Image-2512 como Apache 2.0.',
          },
          {
            q: 'Quais ferramentas de imagem em nuvem têm plano gratuito?',
            a: 'A página de planos da Adobe, lida em 23/12/2026, mostra um plano Free com gerações diárias limitadas. A [documentação do Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) diz que uma conta nova só pode navegar até você comprar créditos ou assinar (algumas contas elegíveis recebem créditos gratuitos semanais). A página de preços do getimg.ai, lida no mesmo dia, não mostrava plano gratuito; os planos pagos começavam em €16 por mês (lido a partir de um endereço IP alemão; os preços podem variar conforme o país).',
          },
          {
            q: 'Modelos de IA conseguem colocar texto legível dentro das imagens?',
            a: 'Sim — foi um grande avanço de 2025–2026. O Qwen-Image é a opção local que seus desenvolvedores destacam para texto multilíngue (incluindo inglês e chinês); serviços em nuvem como o Ideogram também miram texto dentro de imagem.',
          },
          {
            q: 'Minhas imagens geradas na nuvem são privadas?',
            a: 'Depende do serviço e do plano. A página de planos do Ideogram, lida em 23/12/2026, inclui a geração privada no plano pago Plus. Verifique os termos de privacidade atuais de cada serviço antes de gerar qualquer coisa sensível — a geração local mantém, por padrão, seus prompts e imagens na sua máquina; downloads de modelos e alguns complementos ainda usam a rede.',
          },
          {
            q: 'Consigo editar minhas próprias fotos com essas ferramentas?',
            a: 'Sim. Localmente: o Qwen-Image-Edit e o FLUX Kontext mudam objetos, fundos, cores e texto a partir de instruções em linguagem simples. Na nuvem, o Generative Fill do Adobe Firefly (dentro do Photoshop) e os endpoints de edição do getimg.ai fazem o mesmo.',
          },
          {
            q: 'Preciso saber engenharia de prompt?',
            a: 'Para ferramentas em nuvem, não muito — instruções conversacionais funcionam. Para modelos locais, prompts estruturados (assunto, estilo, iluminação, composição) melhoram muito os resultados; é uma habilidade que se aprende, não um talento.',
          },
          {
            q: 'Local ou nuvem para uma pequena empresa?',
            a: 'Depende do seu volume e da GPU que você já tem. Como exemplo, uma RTX 3060 12GB usada a cerca de US$ 220–370 (preços pedidos no eBay lidos em 20/11/2026) equivale a cerca de 22–37 meses de Adobe Firefly Standard a US$ 9,99 por mês, ou a 11–19 meses de Ideogram Plus a US$ 20, sem contar eletricidade e o resto do PC. Sem GPU e com uso ocasional: nuvem — Adobe Firefly se você trabalha no Creative Cloud, getimg.ai se você quer variedade de modelos. Com volume alto ou se a confidencialidade do cliente importa, uma GPU usada e o Qwen-Image podem valer a pena.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'O Veredito',
        content:
          'Vá para o local se você tem (ou vai comprar) uma GPU de 8GB+, gera imagens regularmente, e quer privacidade, custo marginal zero e controle criativo total. O Qwen-Image é uma base sólida — Apache 2.0, renderização de texto sólida — com o FLUX para fotorrealismo (atenção à divisão de licença por variante) e o SD 3.5 pelo seu amplo ecossistema de estilos.\n\nVá para a nuvem se você quer resultados nos próximos cinco minutos, gera ocasionalmente, ou não tem GPU. A Adobe afirma que o Firefly é treinado com conteúdo do Adobe Stock e conteúdo licenciado abertamente para reduzir o risco de direitos autorais; a PromptQuorum não avaliou essa afirmação nem os termos de indenização da Adobe. O getimg.ai é a ponte para quem gosta da ideia de modelos abertos, mas não da ideia de instalá-los.\n\nE se vídeo for o próximo item da sua lista — essa é uma conversa de hardware diferente. Leia o artigo complementar: [Geração Local de Vídeo com IA vs. Nuvem](/pt/power-local-llm/local-ai-video-generation-vs-cloud).',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[FLUX.1 schnell on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell) — ficha oficial do modelo e licença Apache 2.0.',
          '[FLUX.1 dev license](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md) — termos oficiais da licença não comercial.',
          '[FLUX.2 dev on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev) — ficha oficial do modelo.',
          '[Stable Diffusion 3.5 Large on Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large) — ficha oficial do modelo e termos da Community License.',
          '[Qwen-Image on Hugging Face](https://huggingface.co/Qwen/Qwen-Image) — ficha oficial do modelo e licença Apache 2.0.',
          '[Qwen-Image-Edit on Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit) — ficha oficial do modelo.',
          '[HiDream-O1 on Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image) — ficha oficial do modelo e licença MIT.',
          '[Adobe Firefly](https://firefly.adobe.com/) — página oficial do produto.',
          '[getimg.ai pricing](https://getimg.ai/pricing) — detalhes oficiais de planos e preços, lidos em 23/12/2026 (preços em euros para um endereço IP alemão).',
          '[FLUX.2 [klein] 4B no Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B) — model card oficial e licença Apache 2.0.',
          '[FLUX 3 Image Klein no Hugging Face](https://huggingface.co/black-forest-labs/flux-3-image-klein) — model card oficial e termos da FLUX Kommunity License.',
          '[Qwen-Image-2512 no Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2512) — model card oficial.',
          '[Planos do Adobe Firefly](https://www.adobe.com/products/firefly/plans.html) — nomes, preços e plano Free, lidos em 23/12/2026.',
          '[Planos e créditos do Ideogram](https://docs.ideogram.ai/plans-and-billing/available-plans) — página oficial de planos, lida em 23/12/2026.',
          '[LICENSE do Qwen-Image-2.1 no Hugging Face](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE) — Qwen Research License Agreement, lida em 23/12/2026.',
          '[Z-Image-Turbo no Hugging Face](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo) — model card oficial e licença Apache 2.0, lidos em 23/12/2026.',
          '[Exemplos do Flux no ComfyUI](https://comfyanonymous.github.io/ComfyUI_examples/flux/) — nomes de arquivo e pastas de codificadores de texto, VAE e modelo, lidos em 23/12/2026.',
          '[Fooocus no GitHub](https://github.com/lllyasviel/Fooocus) — status do projeto no README, lido em 23/12/2026.',
          '[eBay: RTX 3060 12GB usadas](https://www.ebay.com/shop/rtx-3060-12gb) — preços pedidos lidos em 20/11/2026 (dados secundários).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura Relacionada',
        items: [
          '[AnimateDiff 2026: anime qualquer modelo Stable Diffusion](/pt/power-local-llm/animatediff-video-generation-guide) — aprofundamento em uma única ferramenta para transformar o checkpoint escolhido aqui em um clipe animado curto.',
          '[Geração Local de Vídeo com IA vs. Nuvem](/pt/power-local-llm/local-ai-video-generation-vs-cloud) — o artigo complementar, mesma estrutura, para vídeo em vez de imagens.',
          '[Calculadora de VRAM para Modelos Locais](/pt/local-llms/vram-calculator-local-llm) — requisitos exatos de VRAM por modelo e quantização.',
          '[Quanta VRAM Você Precisa?](/pt/local-llms/how-much-vram-local-llm) — gráficos entre tamanhos de modelo de 7B a 70B.',
          '[Melhores GPUs para IA Local em 2026](/pt/local-llms/best-gpus-for-local-llms) — escolhas de hardware por faixa de orçamento.',
          '[Melhores GPUs Econômicas para IA Local](/pt/local-llms/best-budget-gpus-local-llm) — opções de hardware de entrada.',
          '[GPU vs CPU vs Apple Silicon](/pt/local-llms/gpu-vs-cpu-vs-apple-silicon) — comparação de plataformas para inferência local.',
          '[Prompts de Sistema vs. Prompts de Usuário](/pt/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference) — fundamentos de estruturação de prompt que se aplicam a prompts de imagem.',
          '[Engenharia de Prompt para Modelos Locais](/pt/local-llms/prompt-engineering-for-local-models) — técnicas de prompting estruturado.',
          '[Análise do Modly](/pt/power-local-llm/modly-review) — um app de desktop que transforma uma imagem ou um prompt de texto em uma malha 3D com modelos de IA baixáveis (as licenças variam conforme o modelo) na sua própria GPU, um passo além da geração de imagens 2D.',
        ],
      },
    },
  },
  zh: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-08-21',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    last_full_refresh: '2026-12-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    heroImage: '/images/local-ai-image-generation-vs-cloud-hero-zh.webp',
    title: '本地AI图像免费,云端AI图像即时,你的GPU决定选哪个',
    seoTitle: '2026本地AI图像生成指南:FLUX对比SD 3.5对比云端',
    intro:
      '开源图像模型现已能在消费级GPU上流畅运行——FLUX、Stable Diffusion 3.5和Qwen-Image可在本地生成图像,无需订阅,也没有单张图片的费用。云端服务则用这种自建流程换来基于浏览器的工作方式,且不需要任何硬件。本指南比较几大主流本地模型系列的许可条款、显存需求和实际应用场景,并介绍两款值得付费的云端服务——包括大多数对比文章都会忽略的许可细则和定价信息。',
    metaDescription:
      'FLUX、SD 3.5、Qwen-Image和Z-Image Turbo可在自己的GPU上运行，也可用Adobe Firefly和getimg.ai等云端方案。对比显存、许可与价格。',
    twitterDescription:
      '2026本地AI图像生成:对比FLUX、SD 3.5、Qwen-Image的许可、显存和质量——以及何时Adobe Firefly这类云端服务才是更好的选择。',
    audience:
      '面向在自己的GPU上运行开放权重图像生成模型与使用云端服务之间做选择的创作者和开发者——涵盖硬件需求、许可细则和实际应用场景。',
    readTime: '阅读约10分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '本地AI图像生成',
    targetKeywords: [
      '2026本地ai图像生成',
      'flux对比stable diffusion对比qwen-image',
      '2026最佳开源图像模型',
      'flux schnell与flux dev许可对比',
      '本地运行ai图像生成',
      'qwen-image显存需求',
      'stable diffusion 3.5许可',
      '本地图像生成gpu配置',
    ],
    current_models_mentioned: [
      'FLUX.2 dev',
      'FLUX.1 dev',
      'FLUX.1 schnell',
      'FLUX.1 Kontext',
      'Stable Diffusion 3.5',
      'Qwen-Image',
      'Qwen-Image-Edit',
      'HiDream-O1',
      'FLUX.2 klein 4B',
      'FLUX 3 Image Klein',
      'Qwen-Image-2512',
      'Z-Image Turbo',
      'Qwen-Image-2.1',
    ],
    current_hardware_mentioned: ['8 GB VRAM', '12 GB VRAM', '16 GB VRAM', '24 GB VRAM', 'RTX 3060', 'RTX 3090', 'RTX 4090'],
    leadAnswerBlock:
      '**Qwen-Image和FLUX.1 schnell(均为Apache 2.0)适合作为8GB以上显存GPU的起点。Qwen-Image-2.1据PromptQuorum于2026年12月23日读取的许可,对商用有限制;FLUX dev和SD 3.5在其公开许可中也有限制。没有GPU时,可选云端服务。**',
    quickAnswerTop: {
      zh: {
        question: '我应该在本地生成AI图像,还是使用云端服务?',
        answer:
          '如果你有8GB以上显存的GPU,并想要无限次的$0生成,就在本地生成——Qwen-Image(Apache 2.0协议,文字渲染出色)或FLUX.1 schnell(Apache 2.0协议,速度快)是合理的入门选择。如果你没有GPU、想要训练数据被描述为已获授权的服务(Adobe如此描述Firefly),或者希望五分钟内看到结果且无需任何配置,就使用云端服务。',
        bullets: [
          '显存低于8GB → 云端服务是更实际的选择,不过图像所需的硬件远低于视频。',
          '8GB显存 → FLUX.1 schnell、Stable Diffusion 3.5、SDXL或Qwen-Image(GGUF量化版)——本地方案的大部分菜单已经能跑。',
          '12–16GB显存 → FLUX.1 dev和Kontext(非商用许可)、更高精度的Qwen-Image。',
          '商用营收超过100万美元 → 选择前请先查看FLUX dev/Kontext的非商用许可和SD 3.5的100万美元上限;Qwen-Image和FLUX schnell的Apache 2.0文本未设营收上限,但Qwen-Image-2.1仅限研究或评估用途。',
          '需要图像内可读文字 → 本地可先试Qwen-Image;其开发方称文字渲染能力较强。',
        ],
        updatedDate: '2026-12-23',
      },
    },
    toc: [
      { label: '核心要点', anchor: '#key-takeaways' },
      { label: '为什么2026年是本地图像认真崛起的一年', anchor: '#market-context' },
      { label: '本地方案:三大免费模型系列', anchor: '#local-models' },
      { label: 'FLUX(Black Forest Labs)', anchor: '#flux' },
      { label: 'Stable Diffusion 3.5 + SDXL(Stability AI)', anchor: '#sd35' },
      { label: 'Qwen-Image(阿里巴巴)', anchor: '#qwen-image' },
      { label: '值得关注:HiDream-O1(Dev-2604)', anchor: '#one-to-watch' },
      { label: '新近发布', anchor: '#newer-releases' },
      { label: '硬件门槛', anchor: '#hardware-gate' },
      { label: 'DIY的真相:"免费"需要你付出什么', anchor: '#diy-reality' },
      { label: 'ComfyUI与另外五种界面', anchor: '#interfaces' },
      { label: 'AI图像真正擅长做什么', anchor: '#use-cases' },
      { label: '云端方案:两款值得考虑的服务', anchor: '#cloud-door' },
      { label: 'Adobe Firefly', anchor: '#adobe-firefly' },
      { label: 'getimg.ai', anchor: '#getimg-ai' },
      { label: '与订阅相比的回本周期', anchor: '#volume-cost' },
      { label: '云端还是本地:哪扇门属于你', anchor: '#decision-guide' },
      { label: '实际效果演示', anchor: '#video-roundup' },
      { label: '常见问题', anchor: '#faq' },
      { label: '结论', anchor: '#verdict' },
      { label: '参考来源', anchor: '#sources' },
      { label: '相关阅读', anchor: '#related-reading' },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        isTldr: true,
        items: [
          '**Qwen-Image是采用宽松的Apache 2.0协议、文字渲染出色的顶级本地图像模型。**Apache 2.0文本未设营收上限。2026年9月的Qwen-Image-2.1则不同:其许可(2026年12月23日读取)仅允许非商业使用。',
          '**FLUX的许可因版本而异。**FLUX.1 schnell采用Apache 2.0协议(在该许可条件范围内允许商用);FLUX.1/2 dev和Kontext采用Black Forest Labs的非商用许可——商用模型本身需要付费许可,而FLUX.1 [dev]的许可文本在满足条件时允许商用生成的输出内容。',
          '**Stable Diffusion 3.5拥有最深厚的本地生态**(LoRA、ControlNet、教程),但其社区许可将免费商用的年营收上限设为100万美元。',
          '**8GB显存可覆盖本地方案的大部分菜单。**图像所需的硬件远低于视频——一块在视频生成上吃力的GPU,跑大多数图像模型完全没问题。',
          '**PromptQuorum与本文提到的任何服务都没有联盟推广关系。**所有链接均为不产生佣金的普通参考链接,与服务本身的优劣无关。',
          '**隐私取决于所选方案。**Ideogram的方案页面(2026年12月23日读取)把私密生成列为付费Plus方案的功能;本地生成默认将提示词和图像保留在你的设备上。',
        ],
      },
      marketContext: {
        id: 'market-context',
        title: '为什么2026年是本地图像认真崛起的一年',
        content:
          '开放图像模型已经迎头赶上——在某些方面甚至反超。HiDream-O1是一款于2026年5月以MIT协议发布的80亿参数模型,有一个Dev-2604变体,据其模型卡称,该变体在Artificial Analysis文生图竞技场中位列第8(模型卡的说法,尚未证实)。阿里巴巴的Qwen-Image在图像内渲染可读文字方面表现出色。而编辑类模型——Qwen-Image-Edit、FLUX Kontext——现在可以根据一句纯文本指令,在本地免费修改现有照片中的物体、背景和文字。\n\n云端这边也有自己的2026年故事:市场向少数几家实力玩家集中,付费入门方案约从每月$10起(Adobe Firefly标准档:2,000积分$9.99,2026年12月23日读取),Adobe向企业用户主打Firefly经授权的训练数据。两条路都很不错。问题在于哪条路适合你——而且和视频不同,图像的硬件门槛低到让本地方案对更多人来说都切实可行。',
      },
      localModels: {
        id: 'local-models',
        title: '本地方案:三大免费模型系列',
        content:
          '这三大系列都通过ComfyUI(或类似的本地界面)在你自己的机器上运行。和视频生成一样:这些是扩散模型,不是LLM——它们不在Ollama中运行。',
        snippetBlocks: [
          { type: 'one-sentence', text: 'Qwen-Image是2026年出色的全能本地图像模型——Apache 2.0协议、文字渲染出色——而FLUX在写实度上领先(不同版本许可有别),Stable Diffusion 3.5则在生态深度上领先。' },
          { type: 'plain-terms', text: '如果你只想要一个答案:准备一块8GB以上显存的GPU,运行Qwen-Image。它采用宽松的Apache 2.0协议,文字渲染能力出色。' },
        ],
        columns: ['系列', '许可', '显存', '突出特点'],
        rows: [
          { '系列': 'FLUX(Black Forest Labs)', '许可': '因版本而异——schnell为Apache 2.0,dev/Kontext未获付费许可则为非商用', '显存': '8GB(schnell)至24GB(FLUX.2 dev)', '突出特点': '写实度基准领先;Kontext在本地编辑方面领先' },
          { '系列': 'Stable Diffusion 3.5 + SDXL(Stability AI)', '许可': 'Stability社区许可——年营收100万美元以下免费', '显存': '8–12GB', '突出特点': '最深厚的本地LoRA/ControlNet生态' },
          { '系列': 'Qwen-Image(阿里巴巴)', '许可': 'Apache 2.0(Qwen-Image、-2512)', '显存': '8GB(GGUF)至24GB(全精度)', '突出特点': '图像内可读文字表现出色' },
        ],
        note:
          '请仅从下方链接的官方仓库下载这些模型——第三方"免费下载"网站可能会在模型中打包不明来源的内容。',
      },
      flux: {
        id: 'flux',
        title: 'FLUX(Black Forest Labs)——写实度基准,分层许可',
        content:
          'FLUX系列是严肃本地图像创作的默认选择。FLUX.2 [dev] (320亿参数)在写实度和高分辨率上领先,最多可结合10张参考图像,同时保持角色、产品和风格的一致性。FLUX.1 [schnell]仅需8GB显存,1–4步即可生成高质量图像。FLUX.1 Kontext是本地编辑现有图像的领先方案。\n\n**许可——请仔细阅读这部分:该系列的许可是分裂的。**FLUX.1 [schnell]采用Apache 2.0协议,在其许可条件范围内允许商用。FLUX.1/2 [dev]和Kontext采用Black Forest Labs的非商用许可——在商业产品或服务中使用模型本身需要向BFL购买付费许可。对于FLUX.1 [dev],许可文本(v1.1.1)另行规定:只要满足其条件(内容过滤或审核、在法律要求时标明AI生成),生成的输出内容可用于包括商用在内的任何目的。FLUX.2 [dev]和Kontext的许可请自行阅读。在这里,"开放权重"不等于"可以商用"。\n\n硬件需求:8GB(schnell)、12–16GB(dev/Kontext)、24GB(FLUX.2 dev,GGUF Q4)。',
        affiliateLinks: [
          { url: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell', productName: 'FLUX.1 schnell on Hugging Face', productCategory: 'image-model', label: 'FLUX.1 schnell on Hugging Face' },
          { url: 'https://huggingface.co/black-forest-labs/FLUX.2-dev', productName: 'FLUX.2 dev on Hugging Face', productCategory: 'image-model', label: 'FLUX.2 dev on Hugging Face' },
        ],
      },
      sd35: {
        id: 'sd35',
        title: 'Stable Diffusion 3.5 + SDXL(Stability AI)——生态取胜',
        content:
          'SD 3.5(80亿参数Large版/25亿参数Medium版)已经不再是质量领先者,但它拥有其他模型没有的东西:本地AI中最深厚的生态。多年积累的社区LoRA(教模型学习某种风格、角色或产品外观的小型附加文件)、ControlNet和教程,意味着无论你想做什么,已经有人搭好了所需的部件。\n\n硬件需求:根据版本不同为8–12GB;SDXL在8GB上运行流畅。\n\n许可:Stability社区许可——如果你的年营收低于100万美元,可免费商用;超过这一数字则需要企业许可。对自由职业者和小企业来说没问题;在更大规模下则是真实的限制。',
        affiliateLinks: [
          { url: 'https://huggingface.co/stabilityai/stable-diffusion-3.5-large', productName: 'Stable Diffusion 3.5 on Hugging Face', productCategory: 'image-model', label: 'Stable Diffusion 3.5 on Hugging Face' },
        ],
      },
      qwenImage: {
        id: 'qwen-image',
        title: 'Qwen-Image(阿里巴巴)——Apache 2.0协议,文字渲染出色',
        content:
          '阿里巴巴于2025年8月以Apache 2.0协议开源了Qwen-Image(200亿参数);该许可文本没有营收门槛,也没有非商用条款。它的专长是大多数模型仍然做不好的事:在图像中生成可读、拼写正确的多语言文字。海报、招牌、信息图、带标题的缩略图是其开发方强调的用途。\n\n附加能力:Qwen-Image-Edit可对现有照片进行精确的、基于提示词的编辑——更改物体颜色、替换背景、修正文字——同时保留其余部分不变。\n\n硬件需求:8GB(GGUF量化版)至24GB(全精度)。许可:Apache 2.0——宽松;商用前仍请阅读许可文本。\n\n**并非所有Qwen-Image版本都采用Apache 2.0。**2026年9月20日发布的Qwen-Image-2.1适用Qwen Research License Agreement。PromptQuorum于2026年12月23日读取了其LICENSE文件:它把“非商业”定义为仅限研究或评估目的,商用需另向许可方申请单独的许可。Hugging Face将Qwen-Image和Qwen-Image-2512标注为Apache 2.0。',
        affiliateLinks: [
          { url: 'https://huggingface.co/Qwen/Qwen-Image-2.1', productName: 'Qwen-Image-2.1 on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-2.1 on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image', productName: 'Qwen-Image on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image on Hugging Face' },
          { url: 'https://huggingface.co/Qwen/Qwen-Image-Edit', productName: 'Qwen-Image-Edit on Hugging Face', productCategory: 'image-model', label: 'Qwen-Image-Edit on Hugging Face' },
        ],
      },
      oneToWatch: {
        id: 'one-to-watch',
        title: '值得关注:HiDream-O1(Dev-2604)',
        content:
          'HiDream-O1(80亿参数)于2026年5月以MIT协议发布——比Apache 2.0更宽松——有一个Dev-2604变体,据其模型卡称,该变体在Artificial Analysis文生图竞技场中位列第8。它还很年轻,生态尚不成熟,长期支持也未经验证(该排名仅来自2026年12月23日读取的模型卡——请视为尚未证实)。但如果这一势头持续下去,这份榜单可能在一年内被改写。',
        affiliateLinks: [
          { url: 'https://huggingface.co/HiDream-ai/HiDream-O1-Image', productName: 'HiDream-O1 on Hugging Face', productCategory: 'image-model', label: 'HiDream-O1 on Hugging Face' },
        ],
      },
      newerReleases: {
        id: 'newer-releases',
        title: '值得了解的新近发布(Qwen-Image-2.1、Z-Image Turbo、FLUX.2 [klein])',
        content: '另有五项发布值得了解。以下信息来自PromptQuorum于2026年12月23日读取的Hugging Face官方模型卡和许可文件,属开发方报告。',
        items: [
          '**Qwen-Image-2.1** — 据其许可文件,发布于2026年9月20日;其README称视觉生成部分为7B参数,最多支持10张参考图像。Qwen Research License Agreement把使用限定为研究或评估,并把商用指向单独的许可申请,因此原版Qwen-Image的Apache 2.0条件不适用于它。[模型卡](https://huggingface.co/Qwen/Qwen-Image-2.1)',
          '**Z-Image Turbo** — Apache 2.0,6B参数;其模型卡提到8次函数评估、可放入16GB显存的消费级设备,以及中英双语文字渲染。[模型卡](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)',
          '**FLUX.2 [klein] 4B** — Apache 2.0,4B参数;Black Forest Labs称其约需13GB显存(RTX 3090/4070级别及以上),在合适的硬件上可在一秒内出图。[klein] 9B系列使用非商业许可。[模型卡](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)',
          '**FLUX 3 Image Klein** — 5.6B开放权重,采用FLUX Kommunity License v1.0(非商业使用,以及年化总收入低于500万美元的合格用户可商业生成输出;其他用途需商业许可)。其模型卡报告测试环境(B200、1024×1024)下峰值GPU显存为25–31GB,因此不是8GB方案。[模型卡](https://huggingface.co/black-forest-labs/flux-3-image-klein)',
          '**Qwen-Image-2512** — 2025年12月的Qwen-Image更新:同为20B规模和Apache 2.0许可,据其模型卡,人物真实感、自然细节和文字渲染均有改进。[模型卡](https://huggingface.co/Qwen/Qwen-Image-2512)',
        ],
        note:
          '除特别说明外,这些发布不改变上文的硬件表和商用规则。商业使用前请核对各项许可;本页为一般性信息,不构成法律意见。',
      },
      hardwareGate: {
        id: 'hardware-gate',
        title: '硬件门槛(比你想象的低)',
        content: [
          '如果配套的视频那篇文章把你吓退了,这张表会是个好消息:图像的工作负载要轻得多。一块二手RTX 3060 12GB(按eBay近期标价约$220–370)就能覆盖下表的前两档。相比之下,视频生成需要24GB才算舒适。',
          '不确定自己的硬件处于哪一档?这些指南能帮你算清楚:[显存计算器](/zh/local-llms/vram-calculator-local-llm)提供每个模型的确切需求,[需要多少显存?](/zh/local-llms/how-much-vram-local-llm)提供各模型规模的对照图表,[本地AI最佳GPU](/zh/local-llms/best-gpus-for-local-llms)和[最佳预算GPU](/zh/local-llms/best-budget-gpus-local-llm)提供硬件选购建议,[GPU对比CPU对比Apple Silicon](/zh/local-llms/gpu-vs-cpu-vs-apple-silicon)提供平台对比。',
        ],
        columns: ['你的GPU', '可以运行什么'],
        rows: [
          { '你的GPU': '8GB显存', '可以运行什么': 'FLUX.1 schnell、SD 3.5、SDXL、Qwen-Image(GGUF)——大部分菜单' },
          { '你的GPU': '12–16GB显存', '可以运行什么': 'FLUX.1 dev和Kontext、更高精度的Qwen-Image' },
          { '你的GPU': '24GB以上显存', '可以运行什么': '上述模型,以及FLUX.2 dev(GGUF Q4)' },
        ],
        note:
          '大致硬件成本:一块二手RTX 3060 12GB在eBay标价(2026年11月20日读取,二手数据)约为$220–370。2026年12月23日无法重新读取该eBay页面,因此数字来自上一次读取。GPU价格会波动——购买前请核实最新价格。',
      },
      diyReality: {
        id: 'diy-reality',
        title: 'DIY的真相:"免费"需要你付出什么',
        content:
          '和配套的视频文章一样坦诚。本地图像生成意味着:\n\n**配置工作。**ComfyUI或类似界面、把模型文件放进正确的文件夹、偶尔出现的依赖报错。一个晚上,而不是一周——图像的配置远比视频简单——但仍然要占用你的一个晚上。较新的模型需要的不止一个文件:ComfyUI的Flux示例页面(2026年12月23日读取)把文本编码器(t5xxl和clip_l)放在models/text_encoders,VAE放在models/vae,模型放在models/diffusion_models,而且每个模型都需要匹配的工作流。社区检查点和LoRA有各自的许可,与基础模型的许可相互独立。\n\n**写提示词。**没有内置的提示词助手,没有风格预设,没有内容过滤(完全的自由——也是完全的责任)。提示词要你自己写。PromptQuorum关于[系统提示词与用户提示词](/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)和[本地模型提示词工程](/zh/local-llms/prompt-engineering-for-local-models)的指南涵盖了可以直接套用的基础知识。\n\n**后期处理。**放大、修脸、批量整理——都是你自己挑选的独立工具和节点。想要在30张图像中保持角色一致?那就是LoRA训练:可行,有文档,但算一个项目。',
        promptExamples: [
          { label: '较弱的写法(一句话)', text: 'A cat' },
          { label: '结构化写法(图像模型真正需要的)', text: 'Studio portrait of a ginger cat in a tiny knitted scarf, soft window light from the left, shallow depth of field, 85mm lens look, warm autumn tones, high detail' },
        ],
        note:
          '主体、风格/媒介、光线、构图、氛围——五个要素,一句话搞定。这样组织提示词正是PromptQuorum自动完成的事情。',
      },
      interfaces: {
        id: 'interfaces',
        title: '本文以ComfyUI为默认界面,另有五种界面值得了解',
        content:
          '模型文件需要一个界面才能运行。PromptQuorum的目录涵盖以下六种;每种界面能加载的模型各不相同,下载模型前请先阅读该应用的官方文档。',
        items: [
          '[ComfyUI](/zh/power-local-llm/comfyui-review)——面向图像生成工作流的节点式界面(Windows、macOS、Linux)。',
          '[Stable Diffusion WebUI Forge](/zh/power-local-llm/stable-diffusion-forge-review)——Stable Diffusion WebUI的优化分支,目标是更快的推理和更低的显存占用。',
          '[Fooocus](/zh/power-local-llm/fooocus-review)——简化的Stable Diffusion界面;其README(2026年12月23日读取)将项目状态标为“Limited Long-Term Support (LTS) with Bug Fixes Only”。',
          '[InvokeAI](/zh/power-local-llm/invokeai-review)——适用于Windows、Linux和macOS的图像生成界面,采用Apache 2.0。',
          '[Draw Things](/zh/power-local-llm/draw-things-review)——macOS和iOS上的本地图像生成(应用为闭源;部分代码发布在[GPL-3.0社区仓库](https://github.com/drawthingsai/draw-things-community))。',
          '[DiffusionBee](/zh/power-local-llm/diffusionbee-review)——面向本地Stable Diffusion的一键打包Mac应用。',
        ],
      },
      useCases: {
        id: 'use-cases',
        title: 'AI图像真正擅长做什么',
        content:
          '在选择本地还是云端之前,先弄清楚你到底要用它做什么。现实的应用场景地图:\n\n- **内容网站和博客:**主图、文章配图、社交预览卡片。\n- **YouTube和社交媒体:**缩略图、频道美术、帖子配图、广告素材——包括快速制作A/B测试变体。\n- **电商和营销:**产品效果图、生活场景图、同一张图的季节性变体。\n- **办公素材:**演示文稿配图、路演材料图形、概念效果图。\n- **创意项目:**书籍封面、概念美术、情绪板、按需印刷设计。\n- **编辑,而不仅仅是创作:**借助Qwen-Image-Edit或FLUX Kontext——替换背景、移除物体、重塑产品照片风格、修正图形中的文字。\n\n两个诚实的局限:AI图像在大批量生成时仍然难以保持精确的品牌一致性(本地LoRA有所帮助;云端工具也在追赶),而任何需要真实人物、真实产品或事实准确性的场景,都需要摄影,而不是生成。另请参阅：[AnimateDiff 2026指南](/zh/power-local-llm/animatediff-video-generation-guide)。',
      },
      cloudDoor: {
        id: 'cloud-door',
        title: '云端方案:两款值得考虑的服务',
        content:
          'PromptQuorum选择Adobe Firefly和getimg.ai,是因为它们真正覆盖了云端最常见的两种需求:一款无需配置、训练数据据Adobe称已获授权的服务,以及从本地到云端最简单的过渡桥梁。Midjourney和ChatGPT在图像生成方面同样被广泛使用,但都不像这两款服务那样直接契合上述两种具体需求——就本次对比而言,Firefly和getimg.ai是更有用的选择,而非默认推荐。',
      },
      adobeFirefly: {
        id: 'adobe-firefly',
        title: 'Adobe Firefly——据Adobe称基于授权内容训练',
        content:
          'Adobe称Firefly基于Adobe Stock和公开授权内容训练,以降低版权风险;PromptQuorum未评估这一说法,也未评估Adobe的赔偿条款。Firefly直接与Photoshop及Creative Cloud其余产品集成,如果你本来就在使用Creative Cloud,这就是你的云端方案。Adobe的方案页面(2026年12月23日读取)列有每日生成次数有限的Free方案;标准档每月$9.99,含2,000个生成积分,Pro档$19.99含4,000积分,Pro Plus档$49.99含10,000积分(美国价格,Adobe按国家显示价格)。适合对象:已在使用Creative Cloud的专业人士和代理机构。',
        blockquote:
          '**想尝试无需配置的云端方案?**如果你没有GPU,或者不想管理本地模型,可以在投入本地配置之前先试试Adobe Firefly。[试用Adobe Firefly →](https://firefly.adobe.com/)',
        affiliateLinks: [
          { url: 'https://firefly.adobe.com/', productName: 'Adobe Firefly', productCategory: 'cloud-image-service', label: 'Adobe Firefly' },
        ],
      },
      getimgAi: {
        id: 'getimg-ai',
        title: 'getimg.ai——本地模型的云端版本',
        content:
          '这是大多数对比文章都忽略的转折点:getimg.ai运行你原本会在本地安装的开放模型(包括FLUX),同时也提供其他模型——一个界面内20多个——只不过用的是其GPU,而不是你的。无需配置,无需计算显存,每个方案都包含商用权利。如果本地方案吸引你,但你的硬件说不行,这就是那座桥梁。其价格页面(2026年12月23日通过德国IP地址读取)未列出免费方案,入门档Entry为每月€16、8,000积分(Core €38含19,000,Plus €85含42,500,Ultra €210含107,500),月付含税;年付标示便宜29%,各国价格可能不同。适合对象:对本地方案感兴趣但没有GPU的用户,以及任何想要开放模型多样性又不想学ComfyUI的人。\n\n(荣誉提及:Ideogram,一款面向图像内文字的云端服务。其[方案页面](https://docs.ideogram.ai/plans-and-billing/available-plans)(2026年12月23日读取)称新账户在购买积分或订阅前只能浏览(部分符合条件的账户每周可获免费积分);Plus每月$20(年付每月$16),含2,400积分,并包含私密生成。)',
        blockquote:
          '**想用本地模型又不想自己买GPU?**getimg.ai让你通过云端访问FLUX等开放模型,无需安装ComfyUI,也没有显存要求。[试用getimg.ai →](https://getimg.ai/)',
        affiliateLinks: [
          { url: 'https://getimg.ai/', productName: 'getimg.ai', productCategory: 'cloud-image-service', label: 'getimg.ai' },
        ],
      },
      volumeCost: {
        id: 'volume-cost',
        title: '与订阅相比,回本周期约为11到37个月',
        content:
          '回本周期取决于你已有的设备。PromptQuorum按上文价格的计算:一块二手RTX 3060 12GB约$220–370(eBay标价,2026年11月20日读取),相当于约22–37个月的Adobe Firefly标准档(每月$9.99),或约11–19个月的Ideogram Plus(每月$20)。该计算不含电费、电脑其余部分以及你的配置时间,并假设订阅的每月积分足以覆盖你的用量:Adobe标示标准档为2,000积分,getimg.ai标示每月€16的Entry为8,000积分。每张图像消耗的积分因模型而异,比较前请先数一数自己的出图量。',
      },
      decisionGuide: {
        id: 'decision-guide',
        itemHeadings: true,
        title: '云端还是本地:哪扇门属于你',
        content: '简版结论,对应到常见情况:',
        columns: ['你的情况', '建议'],
        rows: [
          { '你的情况': '没有GPU,或显存低于8GB', '建议': '云端:getimg.ai(开放模型,无需配置)或先用Adobe Firefly的Free方案测试' },
          { '你的情况': '偶尔需要图像,完全不想配置', '建议': '云端:Adobe Firefly(最简单)或getimg.ai(模型选择最多)' },
          { '你的情况': '图像内文字(海报、缩略图)', '建议': '本地:Qwen-Image' },
          { '你的情况': '大规模商用产品', '建议': '本地:Qwen-Image或FLUX schnell(Apache 2.0)——请先查看SD 3.5的100万美元上限和FLUX dev的非商用条款' },
          { '你的情况': '客户会询问训练数据的客户工作', '建议': '云端:Adobe Firefly(据Adobe称训练数据已获授权)' },
          { '你的情况': '客户工作、未发布产品、对隐私敏感', '建议': '本地——提示词和图像默认保留在你的设备上' },
          { '你的情况': '8GB以上显存GPU、大批量、边际成本为$0', '建议': '本地:schnell求速度,Qwen-Image求文字,SD 3.5求风格' },
          { '你的情况': '在大量图像中保持一致的角色/风格', '建议': '本地配合LoRA(SD 3.5/SDXL生态)' },
        ],
        blockquote:
          '**没有GPU?从云端开始。**如果仍拿不定主意,可以先试用Firefly的Free方案,或用getimg.ai体验开放模型,不必先买硬件。[试用Adobe Firefly →](https://firefly.adobe.com/) · [试用getimg.ai →](https://getimg.ai/)',
      },
      videoRoundup: {
        id: 'video-roundup',
        title: '实际效果演示',
        items: [
          '[FLUX.2 DEV First Look – The Best LOCAL Image Model Yet?](https://www.youtube.com/watch?v=9LyfKYPuY8w)——本地运行的FLUX.2 dev生成效果展示。',
          '[Qwen-Image Review // Render Text Flawlessly & High Quality Images](https://www.youtube.com/watch?v=F6roo4QVXeE)——展示Qwen-Image文字渲染能力的生成效果。',
          '[Qwen Image Edit AI Image Tutorial Guide - Really Better Than Flux Kontext?](https://www.youtube.com/watch?v=JtbXTL2jSaQ)——Qwen-Image-Edit与FLUX Kontext在真实编辑任务中的对比。',
          '[Install Qwen-Image in ComfyUI Locally: Free Workflow: Easy Tutorial](https://www.youtube.com/watch?v=VNm3DoD2Kbo)——从头到尾的实际配置过程。',
        ],
        note:
          '这些是第三方视频,并非PromptQuorum制作。仅供参考——不代表对该频道或其其他内容的任何背书。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '8GB显存能生成AI图像吗?',
            a: '可以——而且相当流畅。FLUX.1 schnell、SD 3.5、SDXL以及量化版Qwen-Image都能在8GB上运行。图像远比视频轻量;这是与PromptQuorum视频对比文章最大的区别。',
          },
          {
            q: '哪些本地图像模型按其许可允许商用?',
            a: '据Hugging Face模型卡,Qwen-Image和FLUX.1 schnell标注为Apache 2.0,HiDream-O1标注为MIT。商用前请阅读各许可的条件。',
          },
          {
            q: 'Qwen-Image-2.1可以商用吗?',
            a: '按PromptQuorum于2026年12月23日读取的许可,不可以:Qwen Research License Agreement把“非商业”定义为仅限研究或评估目的,商用需要许可方的单独商业许可。Hugging Face将此前的Qwen-Image和Qwen-Image-2512标注为Apache 2.0。',
          },
          {
            q: '哪些云端图像工具提供免费版?',
            a: 'Adobe的方案页面(2026年12月23日读取)列有每日生成次数有限的Free方案。[Ideogram的文档](https://docs.ideogram.ai/plans-and-billing/available-plans)称,新账户在购买积分或订阅前只能浏览(部分符合条件的账户每周可获免费积分)。getimg.ai的价格页面(同日读取)未列出免费方案;付费方案起价为每月€16(通过德国IP地址读取,各国价格可能不同)。',
          },
          {
            q: 'AI模型能在图像中生成可读文字吗?',
            a: '可以——这是2025–2026年的一大突破。Qwen-Image是其开发方重点推荐的多语言文字(含英文和中文)本地方案;Ideogram等云服务同样面向图像内文字。',
          },
          {
            q: '我在云端生成的图像是私密的吗?',
            a: '取决于所用服务和方案。Ideogram的方案页面(2026年12月23日读取)把私密生成列为付费Plus方案的功能。在生成任何敏感内容前,请查看各服务当前的隐私条款——本地生成默认将提示词和图像保留在你的设备上;模型下载和部分附加组件仍会使用网络。',
          },
          {
            q: '我能用这些工具编辑自己的照片吗?',
            a: '可以。本地方面:Qwen-Image-Edit和FLUX Kontext可根据纯文本指令更改物体、背景、颜色和文字。云端方面,Adobe Firefly的生成式填充(在Photoshop内)和getimg.ai的编辑接口可以实现同样的效果。',
          },
          {
            q: '我需要懂提示词工程吗?',
            a: '对云端工具来说,不太需要——对话式指令就够用。对本地模型来说,结构化的提示词(主体、风格、光线、构图)能大幅提升效果;这是一项可以学会的技能,不是天赋。',
          },
          {
            q: '小企业该选本地还是云端?',
            a: '这取决于你的用量和已有的GPU。举例来说,一块二手RTX 3060 12GB约$220–370(eBay标价,2026年11月20日读取),不计电费和电脑其余部分,相当于约22–37个月的Adobe Firefly标准档(每月$9.99),或11–19个月的Ideogram Plus(每月$20)。没有GPU且只是偶尔使用:选云端——已在用Creative Cloud就选Adobe Firefly,想要模型多样性就选getimg.ai。用量很大,或客户保密性很重要时,二手GPU加上Qwen-Image值得考虑。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content:
          '如果你有(或打算购买)8GB以上显存的GPU,经常生成图像,并且看重隐私、零边际成本和完全的创作控制权,那就选本地。Qwen-Image是稳妥的基础——Apache 2.0协议、出色的文字渲染——搭配FLUX追求写实(注意不同版本的许可差异),以及SD 3.5那深厚的风格生态。\n\n如果你想在五分钟内看到结果、偶尔才生成图像,或者没有GPU,那就选云端。Adobe称Firefly基于Adobe Stock和公开授权内容训练,以降低版权风险;PromptQuorum未评估这一说法,也未评估Adobe的赔偿条款。getimg.ai则是那些喜欢开放模型理念、却不想自己安装它们的人的桥梁。\n\n如果视频是你的下一个目标——那是一场完全不同的硬件对话。阅读姊妹篇:[本地AI视频生成对比云端](/zh/power-local-llm/local-ai-video-generation-vs-cloud)。',
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[FLUX.1 schnell on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.1-schnell)——官方模型卡及Apache 2.0许可协议。',
          '[FLUX.1 dev license](https://huggingface.co/black-forest-labs/FLUX.1-dev/blob/main/LICENSE.md)——官方非商用许可条款。',
          '[FLUX.2 dev on Hugging Face](https://huggingface.co/black-forest-labs/FLUX.2-dev)——官方模型卡。',
          '[Stable Diffusion 3.5 Large on Hugging Face](https://huggingface.co/stabilityai/stable-diffusion-3.5-large)——官方模型卡及社区许可条款。',
          '[Qwen-Image on Hugging Face](https://huggingface.co/Qwen/Qwen-Image)——官方模型卡及Apache 2.0许可协议。',
          '[Qwen-Image-Edit on Hugging Face](https://huggingface.co/Qwen/Qwen-Image-Edit)——官方模型卡。',
          '[HiDream-O1 on Hugging Face](https://huggingface.co/HiDream-ai/HiDream-O1-Image)——官方模型卡及MIT许可协议。',
          '[Adobe Firefly](https://firefly.adobe.com/)——官方产品页面。',
          '[getimg.ai pricing](https://getimg.ai/pricing)——官方方案及定价详情,2026年12月23日读取(欧元价格对应德国IP地址)。',
          '[Hugging Face上的FLUX.2 [klein] 4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B)——官方模型卡和Apache 2.0许可。',
          '[Hugging Face上的FLUX 3 Image Klein](https://huggingface.co/black-forest-labs/flux-3-image-klein)——官方模型卡和FLUX Kommunity License条款。',
          '[Hugging Face上的Qwen-Image-2512](https://huggingface.co/Qwen/Qwen-Image-2512)——官方模型卡。',
          '[Adobe Firefly方案](https://www.adobe.com/products/firefly/plans.html)——方案名称、价格和Free版,2026年12月23日读取。',
          '[Ideogram方案与积分](https://docs.ideogram.ai/plans-and-billing/available-plans)——官方方案页面,2026年12月23日读取。',
          '[Hugging Face上的Qwen-Image-2.1 LICENSE](https://huggingface.co/Qwen/Qwen-Image-2.1/blob/main/LICENSE)——Qwen Research License Agreement,2026年12月23日读取。',
          '[Hugging Face上的Z-Image-Turbo](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)——官方模型卡和Apache 2.0许可,2026年12月23日读取。',
          '[ComfyUI Flux示例](https://comfyanonymous.github.io/ComfyUI_examples/flux/)——文本编码器、VAE和模型的文件名与文件夹,2026年12月23日读取。',
          '[GitHub上的Fooocus](https://github.com/lllyasviel/Fooocus)——README中的项目状态,2026年12月23日读取。',
          '[eBay:二手RTX 3060 12GB](https://www.ebay.com/shop/rtx-3060-12gb)——2026年11月20日读取的标价(二手数据)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[AnimateDiff 2026指南：让Stable Diffusion模型动起来](/zh/power-local-llm/animatediff-video-generation-guide)——单一工具深度指南,将这里选择的检查点变成一段简短的动画片段。',
          '[本地AI视频生成对比云端](/zh/power-local-llm/local-ai-video-generation-vs-cloud)——姊妹篇,结构相同,主题换成视频而非图像。',
          '[本地模型显存计算器](/zh/local-llms/vram-calculator-local-llm)——每个模型及量化版本的确切显存需求。',
          '[需要多少显存?](/zh/local-llms/how-much-vram-local-llm)——从70亿到700亿参数各模型规模的对照图表。',
          '[2026年本地AI最佳GPU](/zh/local-llms/best-gpus-for-local-llms)——按预算档位划分的硬件选购建议。',
          '[本地AI最佳预算GPU](/zh/local-llms/best-budget-gpus-local-llm)——入门级硬件选项。',
          '[GPU对比CPU对比Apple Silicon](/zh/local-llms/gpu-vs-cpu-vs-apple-silicon)——本地推理平台对比。',
          '[系统提示词对比用户提示词](/zh/prompt-engineering/system-prompt-vs-user-prompt-whats-the-difference)——可迁移到图像提示词的结构化基础知识。',
          '[本地模型提示词工程](/zh/local-llms/prompt-engineering-for-local-models)——结构化提示词技巧。',
          '[Modly介绍](/zh/power-local-llm/modly-review)——桌面应用,使用在您自己GPU上运行的可下载AI模型(许可证因模型而异),把图片或文本提示词变成3D网格,是2D图像生成之后的下一步。',
        ],
      },
    },
  },
}
