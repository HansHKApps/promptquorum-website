// Local Image, Video & Vision Tools Compared: image/video generation and vision & OCR
// Slug: local-llm-images-video-compared
// Category comparison guide for the `images-video` group. The comparison table is NOT written here:
// it is generated from the tool records (src/lib/power-local-llm/apps/*.ts) by the section whose
// `component` is 'CategoryCompareTable', so this article starts from the same tool data.
// Every per-tool statement below must also hold in that tool's own review (see docs/PAGE_UPDATER.md
// Step 4.5, category<->review rule). Keep the locale blocks structurally identical to `en`.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { buildCategoryCompareData, compareGroupTotal, compareSegmentCounts, compareSegmentFacts, compareToolsByLicense, compareToolsInBothSegments } from '@/lib/power-local-llm/compare-data'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import { localAiApps } from '@/lib/power-local-llm/apps-barrel'

// Live per-segment tool counts: the number of rows each comparison table tab actually renders, so these bullets can never drift from the table.
const SEG = compareSegmentCounts('images-video')
// Tools of one comparison tab (same rows as the table) whose record documents an attribute (true), as a localized "A, B and C" list that links each review.
// The "What differs" lists use this so they always equal the table's "Yes" cells; pass links = false for a plain list of names.
const WITH = (segment: string, attr: string, lang: string, links = true): string => {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const rows = buildCategoryCompareData('images-video', 'en').segments.find((s) => s.key === segment)?.rows ?? []
  const parts = rows
    .filter((r) => bySlug.get(r.slug)?.compare?.[attr] === true)
    .map((r) => (links && r.reviewPath ? `[${r.name}](${lang === 'en' ? '' : `/${lang}`}${r.reviewPath})` : r.name))
  return new Intl.ListFormat(lang === 'pt' ? 'pt-BR' : lang === 'en' ? 'en-GB' : lang, { style: 'long', type: 'conjunction' }).format(parts)
}
// Every image-and-video-generation tool (same rows as the table tab) under one license, as a localized linked list, so the license line can never omit a tool.
const GEN = (license: string, lang: string) => compareToolsByLicense('images-video', 'image-video-generation', [license], lang)

// Derived facts for the prose below (all read from the same tool records as the table, so they cannot drift from it).
// Read date of the primary sources named in this article (model cards, licence files, READMEs, release notes).
const READ_DATE = '2026-12-23'
// A tool counts as quiet when its last upstream update (latest release or last push, from the record) is more than 90 days before READ_DATE.
const STALE_CUTOFF = new Date(Date.parse(READ_DATE) - 90 * 86400000).toISOString().slice(0, 10)
const FACTS = compareSegmentFacts('images-video')
const MAIN_LICENSES = ['AGPL-3.0', 'GPL-3.0', 'Apache-2.0', 'MIT']
const BY_SLUG = new Map(localAiApps.map((t) => [t.slug, t]))
const ROWS = (segment: string) => buildCategoryCompareData('images-video', 'en').segments.find((s) => s.key === segment)?.rows ?? []
type Row = ReturnType<typeof ROWS>[number]
const LIST = (parts: string[], lang: string): string =>
  new Intl.ListFormat(lang === 'pt' ? 'pt-BR' : lang === 'en' ? 'en-GB' : lang, { style: 'long', type: 'conjunction' }).format(parts)
const LINK = (r: Row, lang: string): string => (r.reviewPath ? `[${r.name}](${lang === 'en' ? '' : `/${lang}`}${r.reviewPath})` : r.name)
// Number of tools of one tab under one normalized license label (AGPL-3.0, GPL-3.0, Apache-2.0, MIT).
const LIC_N = (segment: string, label: string): number => FACTS[segment]?.license[label] ?? 0
// Tools of one tab under none of the four main license families (proprietary, custom, source-available, OpenRAIL, various or not stated).
const LIC_OTHER_N = (segment: string): number => FACTS[segment].count - MAIN_LICENSES.reduce((n, l) => n + LIC_N(segment, l), 0)
const LIC_OTHER = (segment: string, lang: string): string =>
  compareToolsByLicense('images-video', segment, Object.keys(FACTS[segment].license).filter((k) => !MAIN_LICENSES.includes(k)), lang)
// Tools of one tab with a given price label of the table (Free, Freemium, Paid), as a linked list.
const PRICED = (segment: string, price: string, lang: string): string => LIST(ROWS(segment).filter((r) => r.cells.price === price).map((r) => LINK(r, lang)), lang)
// Number of tools of one tab that the Runs column marks Hybrid.
const HYBRID_N = (segment: string): number => ROWS(segment).filter((r) => r.cells.locality === 'Hybrid').length
const READ = (lang: string): string => formatDisplayDate(READ_DATE, lang as Language)
// Display date for a record date; French writes the first of a month as "1er".
const DISP = (iso: string | undefined, lang: string): string => {
  const d = formatDisplayDate(iso, lang as Language)
  return lang === 'fr' ? d.replace(/^1 /, '1er ') : d
}
// ACDSee's last-update date is the date shown on its release-notes page (not a commit or tag date), so the text says so.
const RN_DATED: Record<string, (d: string) => string> = {
  en: (d) => `release-notes page dated ${d}`,
  de: (d) => `Seite mit Versionshinweisen vom ${d}`,
  fr: (d) => `page des notes de version datée du ${d}`,
  es: (d) => `página de notas de la versión con fecha ${d}`,
  pt: (d) => `página de notas de versão datada de ${d}`,
  ja: (d) => `${d}付けのリリースノートページ`,
  zh: (d) => `发布说明页面日期为${d}`,
  ar: (d) => `صفحة ملاحظات الإصدار بتاريخ ${d}`,
  ko: (d) => `${d}자 릴리스 노트 페이지`,
}
// Tools of one tab whose record shows no upstream update in the 90 days before READ_DATE, with the date of the last one.
const QUIET_ROWS = (segment: string): Row[] =>
  ROWS(segment)
    .filter((r) => { const d = BY_SLUG.get(r.slug)?.lastUpstreamUpdate; return !!d && d < STALE_CUTOFF })
    .sort((a, b) => String(BY_SLUG.get(a.slug)?.lastUpstreamUpdate).localeCompare(String(BY_SLUG.get(b.slug)?.lastUpstreamUpdate)))
const QUIET = (segment: string, lang: string): string =>
  LIST(
    QUIET_ROWS(segment).map((r) => {
      const d = DISP(BY_SLUG.get(r.slug)?.lastUpstreamUpdate, lang)
      return `${LINK(r, lang)} (${r.slug === 'acdsee-photo-studio-ultimate' ? RN_DATED[lang](d) : d})`
    }),
    lang,
  )
// Links to the pages the last-update dates above were read from (GitHub repositories, release notes).
const QUIET_SOURCES = (lang: string): string =>
  LIST(
    [...QUIET_ROWS('image-video-generation'), ...QUIET_ROWS('vision-ocr')].map((r) => `[${r.name}](${BY_SLUG.get(r.slug)?.lastUpstreamUpdateSource})`),
    lang,
  )
// The vision tab mixes vision models with apps that analyse or organise photos and files.
const VISION_MODEL_SLUGS = ['llava', 'idefics', 'ollama-vision-models']
const VISION_MODELS = (lang: string): string => LIST(ROWS('vision-ocr').filter((r) => VISION_MODEL_SLUGS.includes(r.slug)).map((r) => LINK(r, lang)), lang)
const VISION_APP_N = ROWS('vision-ocr').filter((r) => !VISION_MODEL_SLUGS.includes(r.slug)).length
// Tools that appear in both tabs (counted once in the total).
const BOTH = (lang: string): string => compareToolsInBothSegments('images-video', 'image-video-generation', 'vision-ocr', lang)

// Live counts derived from the same rows the CategoryCompareTable renders (src/lib/power-local-llm/compare-data.ts),
// so this article never drifts from the table as the directory grows.
const TOTAL_APP_COUNT = localAiApps.length
const IV_GENERATION = SEG['image-video-generation']
const IV_VISION_OCR = SEG['vision-ocr']
const IV_TOTAL = compareGroupTotal('images-video')

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    affiliatePage: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: 'Local Image, Video & Vision Tools Compared (2026): Generation, Vision and OCR',
    seoTitle: 'Local AI Image, Video & Vision Tools Compared 2026',
    intro:
      `Local image tools do two different jobs — generating images and video from a prompt, and understanding the images you give them — and no single feature list compares them fairly. This guide compares ${IV_TOTAL} free and paid tools that can run on your own hardware, one job at a time, using a comparison table generated from the same data as each tool's own PromptQuorum review, so the table and the reviews start from the same records. The Runs column marks tools that also use cloud services as Hybrid.`,
    metaDescription:
      `Compare ${IV_TOTAL} local image tools by job: image and video generation (ComfyUI, Fooocus, Draw Things) or vision, OCR and photo apps. Licenses, platforms, video.`,
    twitterDescription:
      'Local image, video and vision tools compared by job — licenses, platforms, inpainting, extensions, node workflows, local API, OCR — from official documentation.',
    audience:
      'Creators, developers and privacy-conscious users choosing a local (offline-capable) image or video generation tool, or a local vision and OCR model, who want the differences laid out per job, not one blended list.',
    readTime: '9 min read',
    educationalLevel: 'Intermediate',
    primaryTerm: 'local image tools compared',
    targetKeywords: [
      'local image generation comparison',
      'stable diffusion webui comparison',
      'comfyui vs automatic1111',
      'best local image generator',
      'local vision models comparison',
      'fooocus vs invokeai',
      'best local image to video model',
      'local video generation tools',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**PromptQuorum lists ${IV_TOTAL} local image tools in two jobs that are compared separately: ${IV_GENERATION} for image and video generation and ${IV_VISION_OCR} for vision, OCR and photo libraries (${BOTH('en')} is in both).** Compare within one job using the table below, and read a tool's review before installing it.`,
    quickAnswerTop: {
      en: {
        question: 'Which local image tool should I use?',
        answer:
          'It depends on the job, so compare within one job at a time. Pick by the constraint that matters most — license, platform, inpainting, extensions, a node workflow editor, a local API, low-VRAM operation — and use the table below, which is generated from each tool\'s official documentation.',
        bullets: [
          `Image and video generation: ${SEG['image-video-generation']} tools compared on inpainting, video, node workflows, extensions, low-VRAM mode and API.`,
          `Vision, OCR and photo libraries: ${SEG['vision-ocr']} tools compared on reading text in images, multiple images per prompt and a local API.`,
          'A dash (—) means the project\'s documentation does not state it, not that the feature is missing.',
        ],
      },
    },
    toc: [
      { label: 'TL;DR', anchor: 'tldr' },
      { label: 'How the Tools Were Compared', anchor: 'how-we-compared' },
      { label: 'Comparison Table', anchor: 'comparison-table' },
      { label: 'Image and Video Generation: What Differs', anchor: 'generation-differences' },
      { label: 'Video Models: Licenses and VRAM From the Model Cards', anchor: 'video-models' },
      { label: 'Vision and OCR: What Differs', anchor: 'vision-differences' },
      { label: 'What This Comparison Cannot Tell You', anchor: 'limitations' },
      { label: 'Frequently Asked Questions', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Local image tools are two different jobs — generating images and video, and understanding images — so the ${IV_TOTAL} tools in the PromptQuorum directory are compared within each job, using a table generated from the same tool data as each tool's own review.`,
          },
          {
            type: 'plain-terms',
            text: 'Some tools draw pictures from a text prompt, and some look at a picture and answer questions about it. Comparing a drawing tool with a picture-reading model on "inpainting" makes no sense, so this guide compares like with like.',
          },
        ],
        items: [
          `${IV_TOTAL} tools, two jobs: image and video generation (${IV_GENERATION}) and vision, OCR and photo libraries (${IV_VISION_OCR}); ${BOTH('en')} appears in both.`,
          'The table is generated from each tool\'s record, whose values were read from its official README or site; a dash means "not stated in the documentation", never "no".',
          `Licenses of the ${IV_GENERATION} generation tools: ${LIC_N('image-video-generation', 'AGPL-3.0')} AGPL-3.0, ${LIC_N('image-video-generation', 'GPL-3.0')} GPL-3.0, ${LIC_N('image-video-generation', 'Apache-2.0')} Apache-2.0, ${LIC_N('image-video-generation', 'MIT')} MIT, and ${LIC_OTHER_N('image-video-generation')} proprietary, custom, source-available, OpenRAIL or not stated. Model files carry their own licenses, which can differ from the tool's.`,
          'Every tool name in the table links to its own PromptQuorum review, which is where installation steps and limits are covered.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'How the Tools Were Compared',
        content: [
          'Each tool\'s facts — price, license, platforms, hardware needs and category-specific attributes — are stored once, in that tool\'s directory record. The comparison table below is generated from those records, and the tool\'s own review draws on the same record, so both start from the same values.',
          'Category-specific attributes (for example inpainting or extension support) were read from each project\'s official README or website and are recorded only where the documentation states them. Where the documentation is silent, the table shows a dash rather than guessing; where a claim is qualified (experimental, dependent on a fork, or a hosted service rather than a local feature), the attribute is left out of the table and covered in the tool\'s review instead.',
          'Only tools with their own PromptQuorum review are in the table. The comparison lists tools that run on your own hardware; it does not rank them, because the right one depends on your constraint.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Comparison Table',
        content: 'Choose a job below, then read across a row. Click a tool name to open its full PromptQuorum review.',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: 'Image and Video Generation: What Differs',
        items: [
          `**Workflow style.** ${WITH('image-video-generation', 'nodeWorkflow', 'en')} document node-based or graph workflows. The other tools' documentation does not describe a node editor.`,
          `**Extensions and plugins.** ${WITH('image-video-generation', 'extensions', 'en')} document an extension or plugin system.`,
          `**Video.** ${WITH('image-video-generation', 'videoGeneration', 'en')} document video or animation generation. The records do not say whether a tool animates a still image, a text prompt or both; check the tool's review. [InvokeAI](/power-local-llm/invokeai-review)'s README says it generates images and video (read on ${READ('en')}); its record does not yet mark video, so the table shows a dash.`,
          `**Inpainting.** ${WITH('image-video-generation', 'inpainting', 'en')} document inpainting.`,
          `**Low-VRAM operation.** ${WITH('image-video-generation', 'lowVram', 'en')} document a low-VRAM mode or a stated small-VRAM requirement; for the others, check the review, since the requirement depends on the model you load.`,
          `**Local API.** ${WITH('image-video-generation', 'apiServer', 'en')} document an API other apps can call.`,
          `**Interface language.** The [ComfyUI frontend README](https://github.com/Comfy-Org/ComfyUI_frontend) says the interface can be switched under Comfy > Locale > Language to one of 14 supported languages, including Japanese, Korean, French, Spanish, Arabic and Brazilian Portuguese (read on ${READ('en')}). The table does not record interface languages for the other tools.`,
          `**License.** ${GEN('AGPL-3.0','en')} are AGPL-3.0; ${GEN('GPL-3.0','en')} are GPL-3.0; ${GEN('Apache-2.0','en')} are Apache-2.0; ${GEN('MIT','en')} are MIT. The other ${LIC_OTHER_N('image-video-generation')} tools list proprietary, custom, source-available or OpenRAIL terms, or state no license: ${LIC_OTHER('image-video-generation','en')}. Copyleft licenses attach conditions to distributing modified versions — see [AI Tool Licenses Explained](/power-local-llm/ai-tool-licenses-explained). The Draw Things record lists the app as closed source; the [Draw Things community repository README](https://github.com/drawthingsai/draw-things-community) says the app is managed in a private repository and that the community repository holds public-facing code that runs it, and GitHub lists that repository as GPL-3.0 (read on ${READ('en')}).`,
          `**Price.** ${FACTS['image-video-generation'].price.free} of the ${IV_GENERATION} tools are free, ${FACTS['image-video-generation'].price.freemium} are freemium (${PRICED('image-video-generation', 'Freemium', 'en')}) and ${FACTS['image-video-generation'].price.paid} are paid (${PRICED('image-video-generation', 'Paid', 'en')}). What the paid part of a freemium tool covers differs, so read its review.`,
          `**Maintenance.** PromptQuorum read the pages listed in Sources on ${READ('en')}. The last release or commit (whichever is newer) of these tools is more than 90 days older than that date: ${QUIET('image-video-generation','en')}. Treat them as possibly unmaintained and check the project page before relying on them. The [Fooocus README](https://github.com/lllyasviel/Fooocus) says the project is in limited long-term support with bug fixes only.`,
          `**3D generation.** [Modly](/power-local-llm/modly-review) generates 3D meshes from an image or a text prompt with models that run on your own GPU, and exports GLB, OBJ, STL and PLY. Its docs say an NVIDIA GPU is required. Modly is the only tool in this comparison built mainly for 3D, so there is no 3D comparison segment; the [ComfyUI README](https://github.com/comfyanonymous/ComfyUI) also lists 3D models among what it generates (read on ${READ('en')}). PromptQuorum has not tested Modly.`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: 'Video Models: Licenses and VRAM From the Model Cards',
        content: `The tools above load models, and the model's own license and hardware notes decide what you may do and what GPU you need. The facts below were read from the model cards and license files linked here on ${READ('en')}. PromptQuorum has not run these models, and this is not legal advice.`,
        items: [
          `**Wan2.2 (Alibaba, Wan-AI).** The [TI2V-5B card](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) states text-to-video and image-to-video at 720P and 24 fps on a single consumer-grade GPU such as an RTX 4090, shows a command that runs on a GPU with at least 24 GB of VRAM, and names the Apache 2.0 license. The [I2V-A14B card](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) says its command needs a GPU with at least 80 GB of VRAM and also names Apache 2.0.`,
          `**HunyuanVideo 1.5 (Tencent).** The [model card](https://huggingface.co/tencent/HunyuanVideo-1.5) lists a minimum of 14 GB of GPU memory with model offloading enabled. The [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) says it grants no license in the European Union, the United Kingdom and South Korea (use there is unlicensed under its text) and has further conditions, so read it before use.`,
          `**LTX-2.3 (Lightricks).** The [model card](https://huggingface.co/Lightricks/LTX-2.3) lists image-to-video among its tasks and links the LTX-2 Community License Agreement, dated 5 January 2026. Its [license file](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) says entities with annual revenues of at least 10 million US dollars must obtain a paid commercial-use license.`,
          `**CogVideoX-5B-I2V (THUDM).** The [model card](https://huggingface.co/THUDM/CogVideoX-5b-I2V) names the CogVideoX LICENSE file in its repository rather than a standard license, so read that file for the conditions.`,
          `**Which tools run them.** The [ComfyUI README](https://github.com/comfyanonymous/ComfyUI) lists Wan 2.1 and 2.2, LTX-Video 2 and 2.3, HunyuanVideo 1.5 and CogVideoX among its video-generation model families. For other tools, read the supported-model list in their README or review; the table does not record model support.`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: 'Vision and OCR: What Differs',
        items: [
          `**Two kinds of tool.** This tab mixes vision models (${VISION_MODELS('en')}) with ${VISION_APP_N} apps that analyze or organize photos and files, so compare within one kind.`,
          `**Reading text in images.** ${WITH('vision-ocr', 'ocr', 'en')} document reading or recognizing text in images.`,
          `**Multiple images per prompt.** Tools that document it: ${WITH('vision-ocr', 'multiImage', 'en')}.`,
          `**Local API.** Tools that document a local API: ${WITH('vision-ocr', 'apiServer', 'en')}. A hosted API is not counted as a local one.`,
          `**License.** ${LIC_N('vision-ocr', 'AGPL-3.0')} are AGPL-3.0, ${LIC_N('vision-ocr', 'MIT')} MIT, ${LIC_N('vision-ocr', 'Apache-2.0')} Apache-2.0 and ${LIC_N('vision-ocr', 'GPL-3.0')} GPL-3.0; the other ${LIC_OTHER_N('vision-ocr')} are proprietary or list varying terms: ${LIC_OTHER('vision-ocr','en')}. Ollama vision models are a set of models whose licenses vary, and the Idefics record lists Apache 2.0 for the Idefics2 and Idefics3 cards with the Idefics3 backbone under Meta's Llama 3.1 terms, so read each model's own license.`,
          `**Maintenance.** The last release or commit (whichever is newer) of these tools is more than 90 days older than ${READ('en')}: ${QUIET('vision-ocr','en')}. Check the project page before relying on them.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'What This Comparison Cannot Tell You',
        items: [
          'It compares documented capabilities, not quality. It says nothing about how good the images look or how accurate the text reading is — that needs your own prompts and your own hardware.',
          'It does not include speed benchmarks: PromptQuorum has not measured them for these tools.',
          'Dashes are gaps in the projects\' documentation, not negative findings. Some tools may support a feature that their README does not mention.',
          'Editing and upscaling tools (Real-ESRGAN, FunClip) are not compared here because they share too little to compare.',
          'Tools change quickly. Each tool\'s review states the version it describes, and this guide is refreshed when a review is.',
          'Video tools that do not generate images are not compared here either: [OpenShorts](/power-local-llm/openshorts-review) cuts long videos into captioned vertical clips (Google Gemini picks the moments by default; a local model can replace only that step) and [pyVideoTrans](/power-local-llm/pyvideotrans-review) translates and dubs videos. See their reviews.',
          `A tool's license is not the license of the model files it loads. For example, the [Stable Diffusion v1-4 model card](https://huggingface.co/CompVis/stable-diffusion-v1-4) names the CreativeML OpenRAIL-M license, says the authors claim no rights on the outputs you generate, allows commercial use and redistribution, and requires passing the same use restrictions on and sharing a copy of the license with your users (read on ${READ('en')}). The video-model section above lists other examples. This is not legal advice.`,
          `"Runs locally" does not mean every step stays offline. The Runs column marks ${HYBRID_N('image-video-generation')} of the ${IV_GENERATION} generation tools and ${HYBRID_N('vision-ocr')} of the ${IV_VISION_OCR} vision tools as Hybrid, meaning they also use cloud services, and downloading tools, models and updates needs an internet connection.`,
          'The table does not record which models (for example FLUX or Wan) a tool can load. Read the supported-model list in each tool\'s README or review.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Why are image generation and vision models compared separately?',
            a: 'They do different jobs, so most attributes only make sense within one job — inpainting applies to image generation, reading text in images to vision models. Comparing them in one table would leave most cells empty or meaningless.',
          },
          {
            q: 'What does a dash in the comparison table mean?',
            a: 'It means the project\'s own documentation does not state that attribute. It does not mean the feature is missing; check the tool\'s review or its repository.',
          },
          {
            q: 'Is Stable Diffusion itself an app?',
            a: 'Stable Diffusion is a family of image models rather than an app. It is listed alongside the apps because it has its own PromptQuorum review. According to their READMEs, AUTOMATIC1111 is a web interface for Stable Diffusion and Fooocus is built on the Stable Diffusion XL architecture.',
          },
          {
            q: 'Do any of these tools have an affiliate link?',
            a: 'No affiliate link on this page points to the compared tools; the banner on this page is separate.',
          },
          {
            q: 'How often is this comparison updated?',
            a: 'It is refreshed twice a year and whenever one of the listed tools\' reviews is updated, because the table is generated from the same data as those reviews.',
          },
          {
            q: 'Which local model can turn an image into a video?',
            a: `PromptQuorum has not measured video quality, so it does not rank models. The model cards read on ${READ('en')} name image-to-video for Wan2.2 (TI2V-5B and I2V-A14B, Apache 2.0), HunyuanVideo 1.5, LTX-2.3 and CogVideoX-5B-I2V. Licenses and VRAM notes are in the video-model section above, and a tool's README lists the models it can load.`,
          },
          {
            q: 'Can I use images and videos from a local tool commercially?',
            a: 'That depends on the license of the model you load, not only on the tool. The Stable Diffusion v1-4 card allows commercial use under CreativeML OpenRAIL-M with conditions, the LTX-2 Community License Agreement requires entities with annual revenues of at least 10 million US dollars to obtain a paid commercial-use license, and the Tencent Hunyuan Community License says it grants no license in the EU, the UK and South Korea and has further conditions. Read each model\'s license; this is not legal advice.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Each tool\'s official README or website, listed in that tool\'s PromptQuorum review (linked from the comparison table).',
          '[PromptQuorum local AI app directory](/directory) — the record each row of the table is generated from.',
          '[AI Tool Licenses Explained](/power-local-llm/ai-tool-licenses-explained) — what the license families named above mean.',
          `Model cards read on ${READ('en')}: [Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B), [HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5), [LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3), [CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V) and [Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4).`,
          `License files read on ${READ('en')}: [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) and [LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).`,
          `READMEs read on ${READ('en')}: [ComfyUI](https://github.com/comfyanonymous/ComfyUI), [ComfyUI frontend](https://github.com/Comfy-Org/ComfyUI_frontend), [Fooocus](https://github.com/lllyasviel/Fooocus), [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) and [Draw Things community repository](https://github.com/drawthingsai/draw-things-community).`,
          `Pages the last-update dates in the maintenance notes were read from on ${READ('en')}: ${QUIET_SOURCES('en')}.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          `[Local Software Directory](/directory) — browse all ${TOTAL_APP_COUNT} local AI apps and filter by category.`,
          '[Local Voice & Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — the same comparison for text-to-speech, speech-to-text and voice agents.',
          '[AI Tool Licenses Explained](/power-local-llm/ai-tool-licenses-explained) — how to read MIT, GPL, AGPL, Apache and OpenRAIL licenses.',
          '[Invideo vs Local AI Video](/power-local-llm/local-ai-video-generation-vs-cloud) — how local video models such as Wan 2.2, LTX-2 and HunyuanVideo compare with a cloud video service.',
          `[Local AI Photo Library Apps Compared: Kinds, Search and Platforms](/power-local-llm/local-ai-photo-libraries-compared) — the same comparison for apps that organize and search your photos.`,
          `[Local AI Subtitle and Dubbing Apps Compared: Kinds, Platforms and Licences](/power-local-llm/local-ai-subtitles-dubbing-compared) — the same comparison for apps that subtitle and dub videos.`,
          `[Best Local AI Image Generator Apps: 8 Picks for Windows, Mac and Linux](/power-local-llm/best-local-image-generation-apps) — a separate list with its own picks for local image generation.`,
          `[Best Local AI Photo Editing and Upscaling Apps: 8 Picks for PC and Mac](/power-local-llm/best-local-photo-editing-upscaling-apps) — a separate list with its own picks for photo editing and upscaling.`,
          `[Best Local AI Photo Library Apps: 8 Picks for Organizing and Searching Photos](/power-local-llm/best-local-ai-photo-libraries) — a separate list with its own picks for organizing and searching photos.`,
          `[Best Local AI Video Generator Apps: 8 Picks for Windows, Mac and Linux](/power-local-llm/best-local-video-generation-apps) — a separate list with its own picks for local video generation.`,
          `[Best Local AI Video Editing Apps: 8 Picks for Cutting, Captions and Upscaling](/power-local-llm/best-local-ai-video-editing-apps) — a separate list with its own picks for video editing with local AI.`,
          `[Best Local Subtitle and Dubbing Apps: 8 Picks for Video Translation](/power-local-llm/best-local-subtitle-dubbing-apps) — a separate list with its own picks for subtitles and dubbing.`,
          `[Best Local OCR Apps: 8 Picks for Scans, Screenshots and PDFs](/power-local-llm/best-local-ocr-apps) — a separate list with its own picks for turning scans, screenshots and PDFs into text.`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Local Image, Video & Vision Tools Compared (2026): Generation, Vision and OCR',
      description:
        `Compare ${IV_TOTAL} local image tools side by side: image and video generation, and vision and OCR models, from official project documentation.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'en',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Creators and developers choosing local image and vision tools' },
      about: [
        { '@type': 'Thing', name: 'Image generation' },
        { '@type': 'Thing', name: 'Video generation' },
        { '@type': 'Thing', name: 'Vision models' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Local Image, Video & Vision Tools Compared (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  de: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: 'Lokale Bild-, Video- und Vision-Tools im Vergleich (2026): Generierung, Vision und OCR',
    seoTitle: 'Lokale Bild-, Video- & Vision-Tools im Vergleich 2026',
    intro:
      `Lokale Bild-Tools erfüllen zwei unterschiedliche Aufgaben — Bilder und Videos aus einem Prompt erzeugen und Bilder verstehen, die man ihnen gibt — und keine einzelne Funktionsliste vergleicht sie fair. Dieser Leitfaden vergleicht ${IV_TOTAL} kostenlose und kostenpflichtige Tools, die auf der eigenen Hardware laufen können, Aufgabe für Aufgabe, anhand einer Vergleichstabelle, die aus denselben Daten erzeugt wird wie die jeweilige PromptQuorum-Rezension des Tools, sodass Tabelle und Rezensionen von denselben Einträgen ausgehen. Die Spalte „Ausführung“ markiert Tools, die auch Cloud-Dienste nutzen, als Hybrid.`,
    metaDescription:
      `${IV_TOTAL} lokale Bild-Tools im Vergleich: Bild- und Videogenerierung (ComfyUI, Fooocus, Draw Things) oder Vision, OCR, Foto-Apps. Lizenzen, Plattformen, Video.`,
    twitterDescription:
      'Lokale Bild-, Video- und Vision-Tools nach Aufgabe verglichen — Lizenzen, Plattformen, Inpainting, Erweiterungen, Node-Workflows, lokale API, OCR — laut offizieller Dokumentation.',
    audience:
      'Kreative, Entwickler und datenschutzbewusste Nutzer, die ein lokales (offlinefähiges) Tool zur Bild- oder Videogenerierung oder ein lokales Vision- und OCR-Modell auswählen und die Unterschiede pro Aufgabe statt in einer vermischten Liste sehen möchten.',
    readTime: '9 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    primaryTerm: 'lokale Bild-Tools im Vergleich',
    targetKeywords: [
      'lokale bildgenerierung vergleich',
      'stable diffusion webui vergleich',
      'comfyui vs automatic1111',
      'bester lokaler bildgenerator',
      'lokale vision-modelle vergleich',
      'fooocus vs invokeai',
      'lokale llm bildgenerierung',
      'lokale videogenerierung tools',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**PromptQuorum listet ${IV_TOTAL} lokale Bild-Tools in zwei Aufgaben, die getrennt verglichen werden: ${IV_GENERATION} für Bild- und Videogenerierung und ${IV_VISION_OCR} für Vision, OCR und Foto-Bibliotheken (${BOTH('de')} steht in beiden).** Vergleichen Sie innerhalb einer Aufgabe mit der Tabelle unten und lesen Sie vor der Installation die Rezension des Tools.`,
    quickAnswerTop: {
      en: {
        question: 'Welches lokale Bild-Tool sollte ich verwenden?',
        answer:
          'Das hängt von der Aufgabe ab, daher immer nur innerhalb einer Aufgabe vergleichen. Wählen Sie nach der Einschränkung, die Ihnen am wichtigsten ist — Lizenz, Plattform, Inpainting, Erweiterungen, ein Node-Workflow-Editor, eine lokale API, Betrieb mit wenig VRAM — und nutzen Sie die Tabelle unten, die aus der offiziellen Dokumentation jedes Tools erzeugt wird.',
        bullets: [
          `Bild- und Videogenerierung: ${SEG['image-video-generation']} Tools im Vergleich bei Inpainting, Video, Node-Workflows, Erweiterungen, Low-VRAM-Modus und API.`,
          `Vision, OCR und Foto-Bibliotheken: ${SEG['vision-ocr']} Tools im Vergleich beim Lesen von Text in Bildern, mehreren Bildern pro Prompt und einer lokalen API.`,
          'Ein Strich (—) bedeutet, dass die Dokumentation des Projekts es nicht angibt, nicht dass die Funktion fehlt.',
        ],
      },
    },
    toc: [
      { label: 'Kurzfassung', anchor: 'tldr' },
      { label: 'So wurden die Tools verglichen', anchor: 'how-we-compared' },
      { label: 'Vergleichstabelle', anchor: 'comparison-table' },
      { label: 'Bild- und Videogenerierung: Was sich unterscheidet', anchor: 'generation-differences' },
      { label: 'Videomodelle: Lizenzen und VRAM laut Modellkarten', anchor: 'video-models' },
      { label: 'Vision und OCR: Was sich unterscheidet', anchor: 'vision-differences' },
      { label: 'Was dieser Vergleich nicht leisten kann', anchor: 'limitations' },
      { label: 'Häufig gestellte Fragen', anchor: 'faq' },
      { label: 'Quellen', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Kurzfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Lokale Bild-Tools sind zwei verschiedene Aufgaben — Bilder und Videos erzeugen sowie Bilder verstehen — daher werden die ${IV_TOTAL} Tools im PromptQuorum-Verzeichnis innerhalb jeder Aufgabe verglichen, anhand einer Tabelle, die aus denselben Tooldaten erzeugt wird wie die jeweilige Rezension des Tools.`,
          },
          {
            type: 'plain-terms',
            text: 'Manche Tools zeichnen Bilder aus einem Text-Prompt, andere betrachten ein Bild und beantworten Fragen dazu. Ein Zeichen-Tool und ein bildlesendes Modell beim „Inpainting“ zu vergleichen, ergibt keinen Sinn, deshalb vergleicht dieser Leitfaden Gleiches mit Gleichem.',
          },
        ],
        items: [
          `${IV_TOTAL} Tools, zwei Aufgaben: Bild- und Videogenerierung (${IV_GENERATION}) sowie Vision, OCR und Foto-Bibliotheken (${IV_VISION_OCR}); ${BOTH('de')} steht in beiden.`,
          'Die Tabelle wird aus dem Datensatz jedes Tools erzeugt, dessen Werte aus der offiziellen README oder Website gelesen wurden; ein Strich bedeutet „in der Dokumentation nicht angegeben“, nie „nein“.',
          `Lizenzen der ${IV_GENERATION} Generierungs-Tools: ${LIC_N('image-video-generation', 'AGPL-3.0')} AGPL-3.0, ${LIC_N('image-video-generation', 'GPL-3.0')} GPL-3.0, ${LIC_N('image-video-generation', 'Apache-2.0')} Apache-2.0, ${LIC_N('image-video-generation', 'MIT')} MIT und ${LIC_OTHER_N('image-video-generation')} proprietär, benutzerdefiniert, quellenverfügbar, OpenRAIL oder ohne Angabe. Modelldateien haben eigene Lizenzen, die von der des Tools abweichen können.`,
          'Jeder Toolname in der Tabelle verlinkt auf die eigene PromptQuorum-Rezension, in der Installationsschritte und Grenzen behandelt werden.',
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'So wurden die Tools verglichen',
        content: [
          'Die Fakten jedes Tools — Preis, Lizenz, Plattformen, Hardwareanforderungen und aufgabenspezifische Merkmale — werden einmal im Verzeichniseintrag des Tools gespeichert. Die Vergleichstabelle unten wird aus diesen Einträgen erzeugt, und die Rezension des Tools stützt sich auf denselben Eintrag, sodass beide von denselben Werten ausgehen.',
          'Aufgabenspezifische Merkmale (zum Beispiel Inpainting oder Erweiterungsunterstützung) wurden der offiziellen README oder Website des jeweiligen Projekts entnommen und nur dort erfasst, wo die Dokumentation sie angibt. Wo die Dokumentation schweigt, zeigt die Tabelle einen Strich, statt zu raten; wo eine Aussage eingeschränkt ist (experimentell, abhängig von einem Fork oder ein gehosteter Dienst statt einer lokalen Funktion), wird das Merkmal aus der Tabelle weggelassen und stattdessen in der Rezension des Tools behandelt.',
          'Nur Tools mit eigener PromptQuorum-Rezension stehen in der Tabelle. Der Vergleich listet Tools, die auf der eigenen Hardware laufen; er ordnet sie nicht in eine Rangfolge, weil das passende Tool von Ihrer Einschränkung abhängt.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Vergleichstabelle',
        content: 'Wählen Sie unten eine Aufgabe und lesen Sie dann quer durch eine Zeile. Klicken Sie auf einen Toolnamen, um die vollständige PromptQuorum-Rezension zu öffnen.',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: 'Bild- und Videogenerierung: Was sich unterscheidet',
        items: [
          `**Workflow-Stil.** ${WITH('image-video-generation', 'nodeWorkflow', 'de')} dokumentieren knoten- oder graphbasierte Workflows. Die Dokumentation der übrigen Tools beschreibt keinen Node-Editor.`,
          `**Erweiterungen und Plugins.** ${WITH('image-video-generation', 'extensions', 'de')} dokumentieren ein Erweiterungs- oder Plugin-System.`,
          `**Video.** ${WITH('image-video-generation', 'videoGeneration', 'de')} dokumentieren die Erzeugung von Video oder Animation. Die Datensätze geben nicht an, ob ein Tool ein Standbild, einen Text-Prompt oder beides animiert; schauen Sie in die Rezension des Tools. Laut README von [InvokeAI](/de/power-local-llm/invokeai-review) erzeugt es Bilder und Video (gelesen am ${READ('de')}); sein Eintrag markiert Video noch nicht, daher zeigt die Tabelle einen Strich.`,
          `**Inpainting.** ${WITH('image-video-generation', 'inpainting', 'de')} dokumentieren Inpainting.`,
          `**Betrieb mit wenig VRAM.** ${WITH('image-video-generation', 'lowVram', 'de')} dokumentieren einen Low-VRAM-Modus oder eine angegebene geringe VRAM-Anforderung; bei den übrigen in der Rezension nachlesen, da die Anforderung vom geladenen Modell abhängt.`,
          `**Lokale API.** ${WITH('image-video-generation', 'apiServer', 'de')} dokumentieren eine API, die andere Apps aufrufen können.`,
          `**Oberflächensprache.** Laut [README des ComfyUI-Frontends](https://github.com/Comfy-Org/ComfyUI_frontend) lässt sich die Oberfläche unter Comfy > Locale > Language auf eine von 14 unterstützten Sprachen umstellen, darunter Japanisch, Koreanisch, Französisch, Spanisch, Arabisch und brasilianisches Portugiesisch (gelesen am ${READ('de')}). Für die anderen Tools erfasst die Tabelle keine Oberflächensprachen.`,
          `**Lizenz.** ${GEN('AGPL-3.0','de')} stehen unter AGPL-3.0; ${GEN('GPL-3.0','de')} unter GPL-3.0; ${GEN('Apache-2.0','de')} unter Apache-2.0; ${GEN('MIT','de')} unter MIT. Die übrigen ${LIC_OTHER_N('image-video-generation')} Tools nennen proprietäre, benutzerdefinierte, quellenverfügbare oder OpenRAIL-Bedingungen oder geben keine Lizenz an: ${LIC_OTHER('image-video-generation','de')}. Copyleft-Lizenzen knüpfen Bedingungen an die Weitergabe veränderter Versionen — siehe [KI-Tool-Lizenzen erklärt](/de/power-local-llm/ai-tool-licenses-explained). Der Datensatz von Draw Things führt die App als Closed Source; laut [README des Draw-Things-Community-Repositorys](https://github.com/drawthingsai/draw-things-community) wird die App in einem privaten Repository verwaltet, und das Community-Repository enthält öffentlich zugänglichen Code, der sie betreibt; GitHub führt dieses Repository als GPL-3.0 (gelesen am ${READ('de')}).`,
          `**Preis.** ${FACTS['image-video-generation'].price.free} der ${IV_GENERATION} Tools sind kostenlos, ${FACTS['image-video-generation'].price.freemium} sind Freemium (${PRICED('image-video-generation', 'Freemium', 'de')}) und ${FACTS['image-video-generation'].price.paid} sind kostenpflichtig (${PRICED('image-video-generation', 'Paid', 'de')}). Was der kostenpflichtige Teil eines Freemium-Tools umfasst, ist unterschiedlich; lesen Sie dazu die Rezension.`,
          `**Wartung.** PromptQuorum hat die unter Quellen aufgeführten Seiten am ${READ('de')} gelesen. Die letzte Version oder der letzte Commit (je nachdem, was neuer ist) liegt bei diesen Tools mehr als 90 Tage vor diesem Datum: ${QUIET('image-video-generation','de')}. Betrachten Sie sie als möglicherweise nicht mehr gepflegt und prüfen Sie die Projektseite, bevor Sie sich darauf verlassen. Laut [README von Fooocus](https://github.com/lllyasviel/Fooocus) befindet sich das Projekt im eingeschränkten Langzeit-Support (Limited Long-Term Support) mit reinen Fehlerkorrekturen.`,
          `**3D-Generierung.** [Modly](/de/power-local-llm/modly-review) erzeugt 3D-Meshes aus einem Bild oder Text-Prompt mit Modellen, die auf Ihrer eigenen GPU laufen, und exportiert GLB, OBJ, STL und PLY. Laut Dokumentation ist eine NVIDIA-GPU erforderlich. Modly ist das einzige Tool in diesem Vergleich, das hauptsächlich für 3D gebaut ist, daher gibt es kein 3D-Vergleichssegment; die [README von ComfyUI](https://github.com/comfyanonymous/ComfyUI) nennt unter dem, was es erzeugt, ebenfalls 3D-Modelle (gelesen am ${READ('de')}). PromptQuorum hat Modly nicht getestet.`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: 'Videomodelle: Lizenzen und VRAM laut Modellkarten',
        content: `Die Tools oben laden Modelle, und Lizenz und Hardwarehinweise des Modells bestimmen, was Sie damit dürfen und welche GPU Sie brauchen. Die folgenden Angaben wurden am ${READ('de')} aus den hier verlinkten Modellkarten und Lizenzdateien gelesen. PromptQuorum hat diese Modelle nicht ausgeführt, und dies ist keine Rechtsberatung.`,
        items: [
          `**Wan2.2 (Alibaba, Wan-AI).** Die [Karte von TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) nennt Text-zu-Video und Bild-zu-Video mit 720P und 24 fps auf einer einzelnen Consumer-GPU wie einer RTX 4090, zeigt einen Befehl, der auf einer GPU mit mindestens 24 GB VRAM läuft, und nennt die Lizenz Apache 2.0. Die [Karte von I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) gibt an, dass ihr Befehl eine GPU mit mindestens 80 GB VRAM benötigt, und nennt ebenfalls Apache 2.0.`,
          `**HunyuanVideo 1.5 (Tencent).** Die [Modellkarte](https://huggingface.co/tencent/HunyuanVideo-1.5) nennt mindestens 14 GB GPU-Speicher bei aktiviertem Modell-Offloading. Die [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) räumt in der Europäischen Union, im Vereinigten Königreich und in Südkorea keine Lizenz ein (Nutzung dort ist laut Text nicht lizenziert) und enthält weitere Bedingungen; lesen Sie sie vor der Nutzung.`,
          `**LTX-2.3 (Lightricks).** Die [Modellkarte](https://huggingface.co/Lightricks/LTX-2.3) nennt Bild-zu-Video unter ihren Aufgaben und verlinkt die LTX-2 Community License Agreement vom 5. Januar 2026. Laut [Lizenzdatei](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) müssen Unternehmen mit einem Jahresumsatz von mindestens 10 Millionen US-Dollar eine kostenpflichtige Lizenz für die kommerzielle Nutzung erwerben.`,
          `**CogVideoX-5B-I2V (THUDM).** Die [Modellkarte](https://huggingface.co/THUDM/CogVideoX-5b-I2V) nennt statt einer Standardlizenz die Datei CogVideoX LICENSE in ihrem Repository; die Bedingungen stehen in dieser Datei.`,
          `**Welche Tools sie ausführen.** Die [README von ComfyUI](https://github.com/comfyanonymous/ComfyUI) nennt Wan 2.1 und 2.2, LTX-Video 2 und 2.3, HunyuanVideo 1.5 und CogVideoX unter ihren Modellfamilien für die Videogenerierung. Bei anderen Tools steht die Liste unterstützter Modelle in deren README oder Rezension; die Tabelle erfasst keine Modellunterstützung.`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: 'Vision und OCR: Was sich unterscheidet',
        items: [
          `**Zwei Arten von Tools.** Dieser Tab mischt Vision-Modelle (${VISION_MODELS('de')}) mit ${VISION_APP_N} Apps, die Fotos und Dateien analysieren oder organisieren; vergleichen Sie daher innerhalb einer Art.`,
          `**Text in Bildern lesen.** ${WITH('vision-ocr', 'ocr', 'de')} dokumentieren das Lesen oder Erkennen von Text in Bildern.`,
          `**Mehrere Bilder pro Prompt.** Tools, die dies dokumentieren: ${WITH('vision-ocr', 'multiImage', 'de')}.`,
          `**Lokale API.** Tools, die eine lokale API dokumentieren: ${WITH('vision-ocr', 'apiServer', 'de')}. Eine gehostete API zählt nicht als lokale.`,
          `**Lizenz.** ${LIC_N('vision-ocr', 'AGPL-3.0')} stehen unter AGPL-3.0, ${LIC_N('vision-ocr', 'MIT')} unter MIT, ${LIC_N('vision-ocr', 'Apache-2.0')} unter Apache-2.0 und ${LIC_N('vision-ocr', 'GPL-3.0')} unter GPL-3.0; die übrigen ${LIC_OTHER_N('vision-ocr')} sind proprietär oder nennen unterschiedliche Bedingungen: ${LIC_OTHER('vision-ocr','de')}. Ollama-Vision-Modelle sind eine Sammlung von Modellen mit unterschiedlichen Lizenzen, und der Datensatz von Idefics nennt Apache 2.0 für die Karten von Idefics2 und Idefics3, wobei das Backbone von Idefics3 unter den Llama-3.1-Bedingungen von Meta steht; lesen Sie daher die Lizenz jedes Modells.`,
          `**Wartung.** Die letzte Version oder der letzte Commit (je nachdem, was neuer ist) liegt bei diesen Tools mehr als 90 Tage vor dem ${READ('de')}: ${QUIET('vision-ocr','de')}. Prüfen Sie die Projektseite, bevor Sie sich darauf verlassen.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Was dieser Vergleich nicht leisten kann',
        items: [
          'Er vergleicht dokumentierte Fähigkeiten, nicht Qualität. Er sagt nichts darüber aus, wie gut die Bilder aussehen oder wie genau das Textlesen ist — dafür braucht es Ihre eigenen Prompts und Ihre eigene Hardware.',
          'Er enthält keine Geschwindigkeits-Benchmarks: PromptQuorum hat diese für die Tools nicht gemessen.',
          'Striche sind Lücken in der Dokumentation der Projekte, keine negativen Befunde. Manche Tools unterstützen möglicherweise eine Funktion, die ihre README nicht erwähnt.',
          'Bearbeitungs- und Upscaling-Tools (Real-ESRGAN, FunClip) werden hier nicht verglichen, weil sie zu wenig gemeinsam haben.',
          'Tools ändern sich schnell. Die Rezension jedes Tools nennt die Version, die sie beschreibt, und dieser Leitfaden wird aktualisiert, wenn eine Rezension aktualisiert wird.',
          'Auch Videowerkzeuge, die keine Bilder erzeugen, werden hier nicht verglichen: [OpenShorts](/de/power-local-llm/openshorts-review) schneidet lange Videos in untertitelte Hochformat-Clips (Google Gemini wählt standardmäßig die Momente aus; ein lokales Modell kann nur diesen Schritt ersetzen), und [pyVideoTrans](/de/power-local-llm/pyvideotrans-review) übersetzt und vertont Videos. Details stehen in den jeweiligen Rezensionen.',
          `Die Lizenz eines Tools ist nicht die Lizenz der Modelldateien, die es lädt. So nennt zum Beispiel die [Modellkarte von Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4) die Lizenz CreativeML OpenRAIL-M, gibt an, dass die Autoren keine Rechte an den erzeugten Ausgaben beanspruchen, erlaubt kommerzielle Nutzung und Weitergabe und verlangt, dieselben Nutzungsbeschränkungen weiterzugeben und den Nutzern eine Kopie der Lizenz zur Verfügung zu stellen (gelesen am ${READ('de')}). Der Abschnitt zu Videomodellen oben nennt weitere Beispiele. Dies ist keine Rechtsberatung.`,
          `„Läuft lokal“ heißt nicht, dass jeder Schritt offline bleibt. Die Spalte „Ausführung“ markiert ${HYBRID_N('image-video-generation')} der ${IV_GENERATION} Generierungs-Tools und ${HYBRID_N('vision-ocr')} der ${IV_VISION_OCR} Vision-Tools als Hybrid, das heißt, sie nutzen auch Cloud-Dienste, und das Herunterladen von Tools, Modellen und Updates erfordert eine Internetverbindung.`,
          'Die Tabelle erfasst nicht, welche Modelle (zum Beispiel FLUX oder Wan) ein Tool laden kann. Die Liste unterstützter Modelle steht in der README oder Rezension des jeweiligen Tools.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Warum werden Bildgenerierung und Vision-Modelle getrennt verglichen?',
            a: 'Sie erfüllen unterschiedliche Aufgaben, daher ergeben die meisten Merkmale nur innerhalb einer Aufgabe Sinn — Inpainting gehört zur Bildgenerierung, das Lesen von Text in Bildern zu Vision-Modellen. In einer gemeinsamen Tabelle blieben die meisten Zellen leer oder bedeutungslos.',
          },
          {
            q: 'Was bedeutet ein Strich in der Vergleichstabelle?',
            a: 'Er bedeutet, dass die Dokumentation des Projekts dieses Merkmal nicht angibt. Er bedeutet nicht, dass die Funktion fehlt; schauen Sie in die Rezension des Tools oder in dessen Repository.',
          },
          {
            q: 'Ist Stable Diffusion selbst eine App?',
            a: 'Stable Diffusion ist eine Familie von Bildmodellen und keine App. Es steht neben den Apps, weil es eine eigene PromptQuorum-Rezension hat. Laut ihren READMEs ist AUTOMATIC1111 eine Weboberfläche für Stable Diffusion, und Fooocus basiert auf der Stable-Diffusion-XL-Architektur.',
          },
          {
            q: 'Hat eines dieser Tools einen Affiliate-Link?',
            a: 'Kein Affiliate-Link auf dieser Seite führt zu den verglichenen Tools; das Banner auf dieser Seite ist davon getrennt.',
          },
          {
            q: 'Wie oft wird dieser Vergleich aktualisiert?',
            a: 'Er wird zweimal im Jahr aktualisiert und immer dann, wenn die Rezension eines der aufgeführten Tools aktualisiert wird, weil die Tabelle aus denselben Daten wie diese Rezensionen erzeugt wird.',
          },
          {
            q: 'Welches lokale Modell kann aus einem Bild ein Video machen?',
            a: `PromptQuorum hat die Videoqualität nicht gemessen und stellt daher keine Rangfolge der Modelle auf. Die am ${READ('de')} gelesenen Modellkarten nennen Bild-zu-Video für Wan2.2 (TI2V-5B und I2V-A14B, Apache 2.0), HunyuanVideo 1.5, LTX-2.3 und CogVideoX-5B-I2V. Lizenzen und VRAM-Angaben stehen im Abschnitt zu Videomodellen oben, und die README eines Tools nennt die Modelle, die es laden kann.`,
          },
          {
            q: 'Darf ich Bilder und Videos aus einem lokalen Tool kommerziell nutzen?',
            a: 'Das hängt von der Lizenz des geladenen Modells ab, nicht nur vom Tool. Die Karte von Stable Diffusion v1-4 erlaubt kommerzielle Nutzung unter CreativeML OpenRAIL-M mit Bedingungen, die LTX-2 Community License Agreement verlangt von Unternehmen mit einem Jahresumsatz von mindestens 10 Millionen US-Dollar eine kostenpflichtige Lizenz für die kommerzielle Nutzung, und die Tencent Hunyuan Community License räumt nach eigener Angabe in der EU, im Vereinigten Königreich und in Südkorea keine Lizenz ein und enthält weitere Bedingungen. Lesen Sie die Lizenz jedes Modells; dies ist keine Rechtsberatung.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          'Die offizielle README oder Website jedes Tools, aufgeführt in der PromptQuorum-Rezension des jeweiligen Tools (in der Vergleichstabelle verlinkt).',
          '[PromptQuorum-Verzeichnis für lokale KI-Apps](/de/directory) — der Datensatz, aus dem jede Zeile der Tabelle erzeugt wird.',
          '[KI-Tool-Lizenzen erklärt](/de/power-local-llm/ai-tool-licenses-explained) — was die oben genannten Lizenzfamilien bedeuten.',
          `Am ${READ('de')} gelesene Modellkarten: [Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B), [HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5), [LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3), [CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V) und [Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4).`,
          `Am ${READ('de')} gelesene Lizenzdateien: [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) und [LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).`,
          `Am ${READ('de')} gelesene READMEs: [ComfyUI](https://github.com/comfyanonymous/ComfyUI), [ComfyUI-Frontend](https://github.com/Comfy-Org/ComfyUI_frontend), [Fooocus](https://github.com/lllyasviel/Fooocus), [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) und [Draw-Things-Community-Repository](https://github.com/drawthingsai/draw-things-community).`,
          `Seiten, aus denen die Datumsangaben der letzten Aktualisierung in den Wartungshinweisen am ${READ('de')} gelesen wurden: ${QUIET_SOURCES('de')}.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          `[Verzeichnis lokaler Software](/de/directory) — alle ${TOTAL_APP_COUNT} lokalen KI-Apps durchsuchen und nach Kategorie filtern.`,
          '[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — derselbe Vergleich für Text-to-Speech, Speech-to-Text und Sprachagenten.',
          '[KI-Tool-Lizenzen erklärt](/de/power-local-llm/ai-tool-licenses-explained) — wie man MIT-, GPL-, AGPL-, Apache- und OpenRAIL-Lizenzen liest.',
          '[Invideo vs. lokale KI-Videogenerierung](/de/power-local-llm/local-ai-video-generation-vs-cloud) — wie lokale Videomodelle wie Wan 2.2, LTX-2 und HunyuanVideo im Vergleich zu einem Cloud-Videodienst abschneiden.',
          `[Lokale KI-Fotoverwaltung im Vergleich: Arten, Suche und Plattformen](/de/power-local-llm/local-ai-photo-libraries-compared) — derselbe Vergleich für Apps, die Fotos ordnen und durchsuchen.`,
          `[Lokale KI-Untertitel- und Dubbing-Apps im Vergleich: Arten, Plattformen und Lizenzen](/de/power-local-llm/local-ai-subtitles-dubbing-compared) — derselbe Vergleich für Apps, die Videos mit Untertiteln oder Dubbing versehen.`,
          `[Beste lokale KI-Bildgenerator-Apps: 8 Empfehlungen für Windows, Mac und Linux](/de/power-local-llm/best-local-image-generation-apps) — eine eigene Liste mit eigenen Empfehlungen für die lokale Bildgenerierung.`,
          `[Beste lokale KI-Apps für Fotobearbeitung und Upscaling: 8 Empfehlungen für PC und Mac](/de/power-local-llm/best-local-photo-editing-upscaling-apps) — eine eigene Liste mit eigenen Empfehlungen für Fotobearbeitung und Upscaling.`,
          `[Beste lokale KI-Fotoverwaltung: 8 Empfehlungen zum Ordnen und Durchsuchen von Fotos](/de/power-local-llm/best-local-ai-photo-libraries) — eine eigene Liste mit eigenen Empfehlungen für das Ordnen und Durchsuchen von Fotos.`,
          `[Beste lokale KI-Videogenerator-Apps: 8 Empfehlungen für Windows, Mac und Linux](/de/power-local-llm/best-local-video-generation-apps) — eine eigene Liste mit eigenen Empfehlungen für die lokale Videogenerierung.`,
          `[Beste lokale KI-Videoschnitt-Apps: 8 Empfehlungen für Schnitt, Untertitel und Hochskalierung](/de/power-local-llm/best-local-ai-video-editing-apps) — eine eigene Liste mit eigenen Empfehlungen für den Videoschnitt mit lokaler KI.`,
          `[Beste lokale Untertitel- und Dubbing-Apps: 8 Empfehlungen für Video-Übersetzung](/de/power-local-llm/best-local-subtitle-dubbing-apps) — eine eigene Liste mit eigenen Empfehlungen für Untertitel und Dubbing.`,
          `[Beste lokale OCR-Apps: 8 Empfehlungen für Scans, Screenshots und PDFs](/de/power-local-llm/best-local-ocr-apps) — eine eigene Liste mit eigenen Empfehlungen für das Umwandeln von Scans, Screenshots und PDFs in Text.`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Lokale Bild-, Video- und Vision-Tools im Vergleich (2026): Generierung, Vision und OCR',
      description:
        `Vergleich von ${IV_TOTAL} lokalen Bild-Tools: Bild- und Videogenerierung sowie Vision- und OCR-Modelle, laut offizieller Projektdokumentation.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'de',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Kreative und Entwickler, die lokale Bild- und Vision-Tools auswählen' },
      about: [
        { '@type': 'Thing', name: 'Bildgenerierung' },
        { '@type': 'Thing', name: 'Videogenerierung' },
        { '@type': 'Thing', name: 'Vision-Modelle' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Lokale Bild-, Video- und Vision-Tools im Vergleich (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  fr: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: 'Outils locaux d\'image, de vidéo et de vision : comparatif (2026) — génération, vision et OCR',
    seoTitle: 'Outils locaux image, vidéo et vision : comparatif 2026',
    intro:
      `Les outils d'image locaux remplissent deux missions distinctes — générer des images et des vidéos à partir d'un prompt, et comprendre les images qu'on leur fournit — et aucune liste de fonctionnalités unique ne permet de les comparer équitablement. Ce guide compare ${IV_TOTAL} outils gratuits et payants qui peuvent fonctionner sur votre propre matériel, une mission à la fois, à l'aide d'un tableau comparatif généré à partir des mêmes données que l'avis PromptQuorum de chaque outil : le tableau et les avis partent donc des mêmes fiches. La colonne « Exécution » signale comme hybrides les outils qui utilisent aussi des services cloud.`,
    metaDescription:
      `${IV_TOTAL} outils d'image locaux comparés : génération d'images et de vidéos (ComfyUI, Fooocus, Draw Things) ou vision, OCR, photo. Licences, plateformes, vidéo.`,
    twitterDescription:
      'Outils locaux d\'image, de vidéo et de vision comparés par mission — licences, plateformes, inpainting, extensions, workflows par nœuds, API locale, OCR — d\'après la documentation officielle.',
    audience:
      'Créateurs, développeurs et utilisateurs soucieux de leur vie privée qui choisissent un outil local (utilisable hors ligne) de génération d\'images ou de vidéos, ou un modèle local de vision et d\'OCR, et qui veulent voir les différences mission par mission, sans liste unique mélangée.',
    readTime: '9 min de lecture',
    educationalLevel: 'Intermediate',
    primaryTerm: 'comparatif outils image locaux',
    targetKeywords: [
      'comparatif génération d\'images locale',
      'comparatif stable diffusion webui',
      'comfyui vs automatic1111',
      'meilleur générateur d\'images local',
      'comparatif modèles de vision locaux',
      'fooocus vs invokeai',
      'modèle local image vers vidéo',
      'outils génération vidéo locale',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**PromptQuorum recense ${IV_TOTAL} outils d'image locaux en deux missions : ${IV_GENERATION} pour la génération d'images et de vidéos, ${IV_VISION_OCR} pour la vision, l'OCR et les photothèques (${BOTH('fr')} figure dans les deux).** Comparez au sein d'une mission avec le tableau et lisez l'avis de l'outil avant de l'installer.`,
    quickAnswerTop: {
      en: {
        question: 'Quel outil d\'image local choisir ?',
        answer:
          'Cela dépend de la mission : comparez donc une mission à la fois. Choisissez selon la contrainte qui compte le plus — licence, plateforme, inpainting, extensions, éditeur de workflow par nœuds, API locale, fonctionnement avec peu de VRAM — et appuyez-vous sur le tableau ci-dessous, généré à partir de la documentation officielle de chaque outil.',
        bullets: [
          `Génération d'images et de vidéos : ${SEG['image-video-generation']} outils comparés sur l'inpainting, la vidéo, les workflows par nœuds, les extensions, le mode faible VRAM et l'API.`,
          `Vision, OCR et photothèques : ${SEG['vision-ocr']} outils comparés sur la lecture de texte dans les images, plusieurs images par prompt et une API locale.`,
          'Un tiret (—) signifie que la documentation du projet ne le précise pas, et non que la fonctionnalité est absente.',
        ],
      },
    },
    toc: [
      { label: 'Points clés', anchor: 'tldr' },
      { label: 'Comment les outils ont été comparés', anchor: 'how-we-compared' },
      { label: 'Tableau comparatif', anchor: 'comparison-table' },
      { label: 'Génération d\'images et de vidéos : ce qui diffère', anchor: 'generation-differences' },
      { label: 'Modèles vidéo : licences et VRAM selon les fiches de modèle', anchor: 'video-models' },
      { label: 'Vision et OCR : ce qui diffère', anchor: 'vision-differences' },
      { label: 'Ce que ce comparatif ne peut pas vous dire', anchor: 'limitations' },
      { label: 'Questions fréquentes', anchor: 'faq' },
      { label: 'Sources', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Les outils d'image locaux recouvrent deux missions différentes — générer des images et des vidéos, et comprendre des images — si bien que les ${IV_TOTAL} outils du répertoire PromptQuorum sont comparés au sein de chaque mission, à l'aide d'un tableau généré à partir des mêmes données que l'avis de chaque outil.`,
          },
          {
            type: 'plain-terms',
            text: 'Certains outils dessinent des images à partir d\'un texte, d\'autres regardent une image et répondent à des questions à son sujet. Comparer un outil de dessin et un modèle de lecture d\'images sur l\'« inpainting » n\'a aucun sens : ce guide compare donc des outils comparables.',
          },
        ],
        items: [
          `${IV_TOTAL} outils, deux missions : génération d'images et de vidéos (${IV_GENERATION}) et vision, OCR et photothèques (${IV_VISION_OCR}) ; ${BOTH('fr')} figure dans les deux.`,
          `Le tableau est généré à partir de la fiche de chaque outil, dont les valeurs ont été lues dans son README ou sur son site officiel ; un tiret signifie « non précisé dans la documentation », jamais « non ».`,
          `Licences des ${IV_GENERATION} outils de génération : ${LIC_N('image-video-generation', 'AGPL-3.0')} AGPL-3.0, ${LIC_N('image-video-generation', 'GPL-3.0')} GPL-3.0, ${LIC_N('image-video-generation', 'Apache-2.0')} Apache-2.0, ${LIC_N('image-video-generation', 'MIT')} MIT, et ${LIC_OTHER_N('image-video-generation')} propriétaires, personnalisées, à code source disponible, OpenRAIL ou non précisées. Les fichiers de modèle ont leurs propres licences, qui peuvent différer de celle de l'outil.`,
          `Chaque nom d'outil du tableau renvoie vers son propre avis PromptQuorum, où figurent les étapes d'installation et les limites.`,
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Comment les outils ont été comparés',
        content: [
          'Les informations sur chaque outil — prix, licence, plateformes, besoins matériels et attributs propres à la catégorie — sont enregistrées une seule fois, dans la fiche de l\'outil dans le répertoire. Le tableau comparatif ci-dessous est généré à partir de ces fiches, et l\'avis de l\'outil s\'appuie sur la même fiche : les deux partent donc des mêmes valeurs.',
          `Les attributs propres à la catégorie (par exemple l'inpainting ou la prise en charge des extensions) ont été relevés dans le README ou sur le site officiel de chaque projet et ne sont enregistrés que lorsque la documentation les indique. Lorsque la documentation est muette, le tableau affiche un tiret plutôt que de deviner ; lorsqu'une affirmation est nuancée (expérimentale, dépendante d'un fork, ou service hébergé plutôt que fonctionnalité locale), l'attribut est retiré du tableau et traité dans l'avis de l'outil.`,
          'Seuls les outils dotés de leur propre avis PromptQuorum figurent dans le tableau. Le comparatif recense des outils qui fonctionnent sur votre propre matériel ; il ne les classe pas, car le bon choix dépend de votre contrainte.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tableau comparatif',
        content: 'Choisissez une mission ci-dessous, puis lisez la ligne de gauche à droite. Cliquez sur le nom d\'un outil pour ouvrir son avis PromptQuorum complet.',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: 'Génération d\'images et de vidéos : ce qui diffère',
        items: [
          `**Style de workflow.** ${WITH('image-video-generation', 'nodeWorkflow', 'fr')} documentent des workflows par nœuds ou par graphe. La documentation des autres outils ne décrit pas d'éditeur de nœuds.`,
          `**Extensions et plugins.** ${WITH('image-video-generation', 'extensions', 'fr')} documentent un système d'extensions ou de plugins.`,
          `**Vidéo.** ${WITH('image-video-generation', 'videoGeneration', 'fr')} documentent la génération de vidéos ou d'animations. Les fiches ne précisent pas si un outil anime une image fixe, un prompt texte ou les deux ; consultez l'avis de l'outil. Le README d'[InvokeAI](/fr/power-local-llm/invokeai-review) indique qu'il génère des images et des vidéos (lu le ${READ('fr')}) ; sa fiche ne marque pas encore la vidéo, c'est pourquoi le tableau affiche un tiret.`,
          `**Inpainting.** ${WITH('image-video-generation', 'inpainting', 'fr')} documentent l'inpainting.`,
          `**Fonctionnement avec peu de VRAM.** ${WITH('image-video-generation', 'lowVram', 'fr')} documentent un mode faible VRAM ou une exigence de VRAM réduite ; pour les autres, consultez l'avis, car l'exigence dépend du modèle que vous chargez.`,
          `**API locale.** ${WITH('image-video-generation', 'apiServer', 'fr')} documentent une API que d'autres applications peuvent appeler.`,
          `**Langue de l'interface.** Selon le [README du frontend de ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend), l'interface peut être réglée dans Comfy > Locale > Language sur l'une des 14 langues prises en charge, dont le japonais, le coréen, le français, l'espagnol, l'arabe et le portugais brésilien (lu le ${READ('fr')}). Le tableau n'enregistre pas les langues d'interface des autres outils.`,
          `**Licence.** ${GEN('AGPL-3.0','fr')} sont sous AGPL-3.0 ; ${GEN('GPL-3.0','fr')} sous GPL-3.0 ; ${GEN('Apache-2.0','fr')} sous Apache-2.0 ; ${GEN('MIT','fr')} sous MIT. Les ${LIC_OTHER_N('image-video-generation')} autres outils indiquent des conditions propriétaires, personnalisées, à code source disponible ou OpenRAIL, ou aucune licence : ${LIC_OTHER('image-video-generation','fr')}. Les licences copyleft assortissent de conditions la diffusion de versions modifiées — voir [Les licences des outils d'IA expliquées](/fr/power-local-llm/ai-tool-licenses-explained). La fiche de Draw Things indique une application à code source fermé ; le [README du dépôt communautaire de Draw Things](https://github.com/drawthingsai/draw-things-community) précise que l'application est gérée dans un dépôt privé et que le dépôt communautaire contient du code public qui la fait fonctionner, et GitHub indique ce dépôt sous GPL-3.0 (lu le ${READ('fr')}).`,
          `**Prix.** ${FACTS['image-video-generation'].price.free} des ${IV_GENERATION} outils sont gratuits, ${FACTS['image-video-generation'].price.freemium} sont freemium (${PRICED('image-video-generation', 'Freemium', 'fr')}) et ${FACTS['image-video-generation'].price.paid} sont payants (${PRICED('image-video-generation', 'Paid', 'fr')}). Ce que couvre la partie payante d'un outil freemium varie ; lisez son avis.`,
          `**Maintenance.** PromptQuorum a lu les pages citées dans les Sources le ${READ('fr')}. La dernière version ou le dernier commit (le plus récent des deux) de ces outils date de plus de 90 jours avant cette date : ${QUIET('image-video-generation','fr')}. Considérez-les comme éventuellement non maintenus et consultez la page du projet avant de vous y fier. Selon le [README de Fooocus](https://github.com/lllyasviel/Fooocus), le projet est en support à long terme limité (« limited long-term support »), avec uniquement des corrections de bugs.`,
          `**Génération 3D.** [Modly](/fr/power-local-llm/modly-review) génère des maillages 3D à partir d'une image ou d'un prompt texte avec des modèles qui s'exécutent sur votre propre GPU, et exporte en GLB, OBJ, STL et PLY. Sa documentation indique qu'un GPU NVIDIA est requis. Modly est le seul outil de cette comparaison conçu principalement pour la 3D ; il n'y a donc pas de segment de comparaison 3D. Le [README de ComfyUI](https://github.com/comfyanonymous/ComfyUI) cite aussi les modèles 3D parmi ce qu'il génère (lu le ${READ('fr')}). PromptQuorum n'a pas testé Modly.`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: 'Modèles vidéo : licences et VRAM selon les fiches de modèle',
        content: `Les outils ci-dessus chargent des modèles, et la licence et les indications matérielles du modèle déterminent ce que vous avez le droit d'en faire et de quel GPU vous avez besoin. Les informations ci-dessous ont été lues le ${READ('fr')} dans les fiches de modèle et les fichiers de licence liés ici. PromptQuorum n'a pas exécuté ces modèles, et ceci ne constitue pas un conseil juridique.`,
        items: [
          `**Wan2.2 (Alibaba, Wan-AI).** La [fiche de TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) indique du texte vers vidéo et de l'image vers vidéo en 720P et 24 images par seconde sur un seul GPU grand public comme une RTX 4090, montre une commande qui s'exécute sur un GPU d'au moins 24 Go de VRAM, et cite la licence Apache 2.0. La [fiche de I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) indique que sa commande exige un GPU d'au moins 80 Go de VRAM et cite aussi Apache 2.0.`,
          `**HunyuanVideo 1.5 (Tencent).** La [fiche du modèle](https://huggingface.co/tencent/HunyuanVideo-1.5) indique un minimum de 14 Go de mémoire GPU avec le déchargement du modèle activé. La [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) indique qu'elle n'accorde aucune licence dans l'Union européenne, au Royaume-Uni et en Corée du Sud (l'utilisation y est non licenciée selon son texte) et comporte d'autres conditions ; lisez-la avant utilisation.`,
          `**LTX-2.3 (Lightricks).** La [fiche du modèle](https://huggingface.co/Lightricks/LTX-2.3) cite l'image vers vidéo parmi ses tâches et renvoie à la LTX-2 Community License Agreement datée du 5 janvier 2026. Selon son [fichier de licence](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2), les entités dont le chiffre d'affaires annuel atteint au moins 10 millions de dollars américains doivent obtenir une licence payante d'usage commercial.`,
          `**CogVideoX-5B-I2V (THUDM).** La [fiche du modèle](https://huggingface.co/THUDM/CogVideoX-5b-I2V) cite le fichier CogVideoX LICENSE de son dépôt plutôt qu'une licence standard ; les conditions figurent dans ce fichier.`,
          `**Quels outils les exécutent.** Le [README de ComfyUI](https://github.com/comfyanonymous/ComfyUI) cite Wan 2.1 et 2.2, LTX-Video 2 et 2.3, HunyuanVideo 1.5 et CogVideoX parmi ses familles de modèles de génération vidéo. Pour les autres outils, consultez la liste des modèles pris en charge dans leur README ou leur avis ; le tableau n'enregistre pas la prise en charge des modèles.`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: 'Vision et OCR : ce qui diffère',
        items: [
          `**Deux types d'outils.** Cet onglet mélange des modèles de vision (${VISION_MODELS('fr')}) et ${VISION_APP_N} applications qui analysent ou organisent des photos et des fichiers ; comparez donc au sein d'un même type.`,
          `**Lecture de texte dans les images.** ${WITH('vision-ocr', 'ocr', 'fr')} documentent la lecture ou la reconnaissance de texte dans les images.`,
          `**Plusieurs images par prompt.** Outils qui le documentent : ${WITH('vision-ocr', 'multiImage', 'fr')}.`,
          `**API locale.** Outils qui documentent une API locale : ${WITH('vision-ocr', 'apiServer', 'fr')}. Une API hébergée n'est pas comptée comme locale.`,
          `**Licence.** ${LIC_N('vision-ocr', 'AGPL-3.0')} sont sous AGPL-3.0, ${LIC_N('vision-ocr', 'MIT')} sous MIT, ${LIC_N('vision-ocr', 'Apache-2.0')} sous Apache-2.0 et ${LIC_N('vision-ocr', 'GPL-3.0')} sous GPL-3.0 ; les ${LIC_OTHER_N('vision-ocr')} autres sont propriétaires ou indiquent des conditions variables : ${LIC_OTHER('vision-ocr','fr')}. Ollama vision models sont un ensemble de modèles aux licences variables, et la fiche d'Idefics indique Apache 2.0 pour les fiches d'Idefics2 et d'Idefics3, avec l'architecture de base d'Idefics3 sous les conditions Llama 3.1 de Meta ; lisez donc la licence propre à chaque modèle.`,
          `**Maintenance.** La dernière version ou le dernier commit (le plus récent des deux) de ces outils date de plus de 90 jours avant le ${READ('fr')} : ${QUIET('vision-ocr','fr')}. Consultez la page du projet avant de vous y fier.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Ce que ce comparatif ne peut pas vous dire',
        items: [
          'Il compare des capacités documentées, pas la qualité. Il ne dit rien de la qualité visuelle des images ni de la justesse de la lecture du texte — cela demande vos propres prompts et votre propre matériel.',
          'Il ne comprend pas de benchmarks de vitesse : PromptQuorum ne les a pas mesurés pour ces outils.',
          'Les tirets correspondent à des lacunes dans la documentation des projets, pas à des constats négatifs. Certains outils peuvent prendre en charge une fonctionnalité que leur README ne mentionne pas.',
          `Les outils de retouche et de suréchantillonnage (Real-ESRGAN, FunClip) ne sont pas comparés ici, car ils ont trop peu en commun pour l'être.`,
          `Les outils évoluent vite. L'avis de chaque outil indique la version qu'il décrit, et ce guide est actualisé lorsqu'un avis l'est.`,
          'Les outils vidéo qui ne génèrent pas d\'images ne sont pas comparés ici non plus : [OpenShorts](/fr/power-local-llm/openshorts-review) découpe de longues vidéos en clips verticaux sous-titrés (Google Gemini choisit les moments par défaut ; un modèle local ne peut remplacer que cette étape) et [pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) traduit et double des vidéos. Voir leurs avis.',
          `La licence d'un outil n'est pas celle des fichiers de modèle qu'il charge. Par exemple, la [fiche du modèle Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4) cite la licence CreativeML OpenRAIL-M, indique que les auteurs ne revendiquent aucun droit sur les sorties que vous générez, autorise l'usage commercial et la redistribution, et exige de transmettre les mêmes restrictions d'usage et de partager une copie de la licence avec vos utilisateurs (lu le ${READ('fr')}). La section sur les modèles vidéo ci-dessus donne d'autres exemples. Ceci ne constitue pas un conseil juridique.`,
          `« Fonctionne en local » ne veut pas dire que chaque étape reste hors ligne. La colonne « Exécution » classe ${HYBRID_N('image-video-generation')} des ${IV_GENERATION} outils de génération et ${HYBRID_N('vision-ocr')} des ${IV_VISION_OCR} outils de vision comme hybrides, c'est-à-dire qu'ils utilisent aussi des services cloud, et le téléchargement des outils, des modèles et des mises à jour exige une connexion internet.`,
          `Le tableau n'enregistre pas les modèles (par exemple FLUX ou Wan) qu'un outil peut charger. Consultez la liste des modèles pris en charge dans le README ou l'avis de chaque outil.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Pourquoi comparer séparément la génération d\'images et les modèles de vision ?',
            a: 'Ils remplissent des missions différentes, si bien que la plupart des attributs n\'ont de sens qu\'au sein d\'une seule mission — l\'inpainting concerne la génération d\'images, la lecture de texte dans les images concerne les modèles de vision. Les réunir dans un seul tableau laisserait la plupart des cellules vides ou dénuées de sens.',
          },
          {
            q: 'Que signifie un tiret dans le tableau comparatif ?',
            a: 'Cela signifie que la documentation du projet ne précise pas cet attribut. Cela ne veut pas dire que la fonctionnalité est absente ; consultez l\'avis de l\'outil ou son dépôt.',
          },
          {
            q: 'Stable Diffusion est-il lui-même une application ?',
            a: `Stable Diffusion est une famille de modèles d'image plutôt qu'une application. Il figure à côté des applications parce qu'il a son propre avis PromptQuorum. Selon leurs README, AUTOMATIC1111 est une interface web pour Stable Diffusion et Fooocus est construit sur l'architecture Stable Diffusion XL.`,
          },
          {
            q: 'Ces outils ont-ils un lien d\'affiliation ?',
            a: `Aucun lien d'affiliation de cette page ne mène aux outils comparés ; la bannière de cette page est distincte.`,
          },
          {
            q: 'À quelle fréquence ce comparatif est-il mis à jour ?',
            a: 'Il est actualisé deux fois par an, ainsi qu\'à chaque mise à jour de l\'avis de l\'un des outils listés, puisque le tableau est généré à partir des mêmes données que ces avis.',
          },
          {
            q: `Quel modèle local peut transformer une image en vidéo ?`,
            a: `PromptQuorum n'a pas mesuré la qualité vidéo et ne classe donc pas les modèles. Les fiches de modèle lues le ${READ('fr')} citent l'image vers vidéo pour Wan2.2 (TI2V-5B et I2V-A14B, Apache 2.0), HunyuanVideo 1.5, LTX-2.3 et CogVideoX-5B-I2V. Les licences et les indications de VRAM figurent dans la section sur les modèles vidéo ci-dessus, et le README d'un outil indique les modèles qu'il peut charger.`,
          },
          {
            q: `Puis-je utiliser commercialement les images et vidéos d'un outil local ?`,
            a: `Cela dépend de la licence du modèle que vous chargez, pas seulement de l'outil. La fiche de Stable Diffusion v1-4 autorise l'usage commercial sous CreativeML OpenRAIL-M avec des conditions, la LTX-2 Community License Agreement exige des entités dont le chiffre d'affaires annuel atteint au moins 10 millions de dollars américains une licence payante d'usage commercial, et la Tencent Hunyuan Community License indique qu'elle n'accorde aucune licence dans l'UE, au Royaume-Uni et en Corée du Sud et comporte d'autres conditions. Lisez la licence de chaque modèle ; ceci ne constitue pas un conseil juridique.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          'Le README ou le site officiel de chaque outil, indiqué dans l\'avis PromptQuorum de cet outil (lié depuis le tableau comparatif).',
          '[Répertoire PromptQuorum des applications d\'IA locales](/fr/directory) — la fiche à partir de laquelle chaque ligne du tableau est générée.',
          '[Les licences des outils d\'IA expliquées](/fr/power-local-llm/ai-tool-licenses-explained) — ce que signifient les familles de licences citées ci-dessus.',
          `Fiches de modèle lues le ${READ('fr')} : [Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B), [HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5), [LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3), [CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V) et [Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4).`,
          `Fichiers de licence lus le ${READ('fr')} : [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) et [LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).`,
          `README lus le ${READ('fr')} : [ComfyUI](https://github.com/comfyanonymous/ComfyUI), [frontend de ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend), [Fooocus](https://github.com/lllyasviel/Fooocus), [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) et [dépôt communautaire de Draw Things](https://github.com/drawthingsai/draw-things-community).`,
          `Pages dans lesquelles les dates de dernière mise à jour des notes de maintenance ont été lues le ${READ('fr')} : ${QUIET_SOURCES('fr')}.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures complémentaires',
        items: [
          `[Répertoire de logiciels locaux](/fr/directory) — parcourez ${TOTAL_APP_COUNT} applications d'IA locales et filtrez par catégorie.`,
          '[Outils locaux de voix et de parole : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared) — la même comparaison pour la synthèse vocale, la reconnaissance vocale et les agents vocaux.',
          '[Les licences des outils d\'IA expliquées](/fr/power-local-llm/ai-tool-licenses-explained) — comment lire les licences MIT, GPL, AGPL, Apache et OpenRAIL.',
          `[Invideo contre vidéo IA locale](/fr/power-local-llm/local-ai-video-generation-vs-cloud) — comment des modèles vidéo locaux comme Wan 2.2, LTX-2 et HunyuanVideo se comparent à un service vidéo cloud.`,
          `[Photothèques IA locales comparées : types, recherche et plateformes](/fr/power-local-llm/local-ai-photo-libraries-compared) — la même comparaison pour les applications qui classent et recherchent vos photos.`,
          `[Applications de sous-titrage et de doublage par IA locale comparées : types, plateformes et licences](/fr/power-local-llm/local-ai-subtitles-dubbing-compared) — la même comparaison pour les applications de sous-titrage et de doublage de vidéos.`,
          `[Meilleurs générateurs d’images IA locaux : 8 applications pour Windows, Mac et Linux](/fr/power-local-llm/best-local-image-generation-apps) — une liste distincte avec ses propres choix pour la génération d'images en local.`,
          `[Meilleures applications d’IA locale pour retoucher et agrandir ses photos : 8 choix pour PC et Mac](/fr/power-local-llm/best-local-photo-editing-upscaling-apps) — une liste distincte avec ses propres choix pour la retouche et l'agrandissement de photos.`,
          `[Meilleures photothèques IA locales : 8 choix pour classer et rechercher vos photos](/fr/power-local-llm/best-local-ai-photo-libraries) — une liste distincte avec ses propres choix pour le classement et la recherche de photos.`,
          `[Meilleurs générateurs de vidéo IA locaux : 8 applications pour Windows, Mac et Linux](/fr/power-local-llm/best-local-video-generation-apps) — une liste distincte avec ses propres choix pour la génération de vidéo en local.`,
          `[Meilleures applications de montage vidéo avec IA locale : 8 choix pour couper, sous-titrer et agrandir](/fr/power-local-llm/best-local-ai-video-editing-apps) — une liste distincte avec ses propres choix pour le montage vidéo avec IA locale.`,
          `[Meilleures applications locales de sous-titrage et de doublage : 8 choix pour vos vidéos](/fr/power-local-llm/best-local-subtitle-dubbing-apps) — une liste distincte avec ses propres choix pour le sous-titrage et le doublage.`,
          `[Meilleures applications OCR locales : 8 choix pour scans, captures d’écran et PDF](/fr/power-local-llm/best-local-ocr-apps) — une liste distincte avec ses propres choix pour la conversion de scans, de captures d'écran et de PDF en texte.`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Outils locaux d\'image, de vidéo et de vision : comparatif (2026) — génération, vision et OCR',
      description:
        `Comparez ${IV_TOTAL} outils d'image locaux : génération d'images et de vidéos, et modèles de vision et OCR, d'après la documentation officielle des projets.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'fr',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Créateurs et développeurs qui choisissent des outils locaux d\'image et de vision' },
      about: [
        { '@type': 'Thing', name: 'Génération d\'images' },
        { '@type': 'Thing', name: 'Génération de vidéos' },
        { '@type': 'Thing', name: 'Modèles de vision' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Outils locaux d\'image, de vidéo et de vision : comparatif (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  es: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: 'Herramientas locales de imagen, vídeo y visión comparadas (2026): generación, visión y OCR',
    seoTitle: 'Herramientas locales de imagen y vídeo comparadas 2026',
    intro:
      `Las herramientas locales de imagen hacen dos trabajos distintos — generar imágenes y vídeo a partir de un prompt, y entender las imágenes que les das — y ninguna lista de funciones única las compara con justicia. Esta guía compara ${IV_TOTAL} herramientas gratuitas y de pago que pueden ejecutarse en tu propio hardware, un trabajo cada vez, con una tabla comparativa generada a partir de los mismos datos que el análisis de PromptQuorum de cada herramienta, de modo que la tabla y los análisis parten de los mismos registros. La columna «Ejecución» marca como híbridas las herramientas que también usan servicios en la nube.`,
    metaDescription:
      `${IV_TOTAL} herramientas locales de imagen: generación de imagen y vídeo (ComfyUI, Fooocus, Draw Things) o visión, OCR y fotos. Licencias, plataformas y vídeo.`,
    twitterDescription:
      'Herramientas locales de imagen, vídeo y visión comparadas por trabajo — licencias, plataformas, inpainting, extensiones, flujos por nodos, API local, OCR — según la documentación oficial.',
    audience:
      'Creadores, desarrolladores y usuarios preocupados por la privacidad que eligen una herramienta local (capaz de funcionar sin conexión) de generación de imagen o vídeo, o un modelo local de visión y OCR, y quieren ver las diferencias por trabajo, no una lista mezclada.',
    readTime: '9 min de lectura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'herramientas locales de imagen comparadas',
    targetKeywords: [
      'comparativa generación de imágenes local',
      'comparativa stable diffusion webui',
      'comfyui vs automatic1111',
      'mejor generador de imágenes local',
      'comparativa modelos de visión locales',
      'fooocus vs invokeai',
      'modelo local de imagen a vídeo',
      'herramientas locales de generación de vídeo',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**PromptQuorum lista ${IV_TOTAL} herramientas locales de imagen en dos trabajos comparados por separado: ${IV_GENERATION} de generación de imagen y vídeo y ${IV_VISION_OCR} de visión, OCR y fototecas (${BOTH('es')} está en ambos).** Compara dentro de un trabajo con la tabla y lee el análisis antes de instalar.`,
    quickAnswerTop: {
      en: {
        question: '¿Qué herramienta local de imagen debería usar?',
        answer:
          'Depende del trabajo, así que compara dentro de un solo trabajo cada vez. Elige según la restricción que más importe — licencia, plataforma, inpainting, extensiones, un editor de flujos por nodos, una API local, funcionamiento con poca VRAM — y usa la tabla de abajo, generada a partir de la documentación oficial de cada herramienta.',
        bullets: [
          `Generación de imagen y vídeo: ${SEG['image-video-generation']} herramientas comparadas en inpainting, vídeo, flujos por nodos, extensiones, modo de poca VRAM y API.`,
          `Visión, OCR y fototecas: ${SEG['vision-ocr']} herramientas comparadas en lectura de texto en imágenes, varias imágenes por prompt y API local.`,
          'Un guion (—) significa que la documentación del proyecto no lo indica, no que la función no exista.',
        ],
      },
    },
    toc: [
      { label: 'Puntos clave', anchor: 'tldr' },
      { label: 'Cómo se compararon las herramientas', anchor: 'how-we-compared' },
      { label: 'Tabla comparativa', anchor: 'comparison-table' },
      { label: 'Generación de imagen y vídeo: qué cambia', anchor: 'generation-differences' },
      { label: 'Modelos de vídeo: licencias y VRAM según las fichas de modelo', anchor: 'video-models' },
      { label: 'Visión y OCR: qué cambia', anchor: 'vision-differences' },
      { label: 'Lo que esta comparación no puede decirte', anchor: 'limitations' },
      { label: 'Preguntas frecuentes', anchor: 'faq' },
      { label: 'Fuentes', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `Las herramientas locales de imagen son dos trabajos distintos — generar imágenes y vídeo, y entender imágenes — por lo que las ${IV_TOTAL} herramientas del directorio de PromptQuorum se comparan dentro de cada trabajo, con una tabla generada a partir de los mismos datos que el análisis propio de cada herramienta.`,
          },
          {
            type: 'plain-terms',
            text: 'Algunas herramientas dibujan imágenes a partir de un prompt de texto, y otras miran una imagen y responden preguntas sobre ella. Comparar una herramienta de dibujo con un modelo que lee imágenes en "inpainting" no tiene sentido, así que esta guía compara solo lo comparable.',
          },
        ],
        items: [
          `${IV_TOTAL} herramientas, dos trabajos: generación de imagen y vídeo (${IV_GENERATION}) y visión, OCR y fototecas (${IV_VISION_OCR}); ${BOTH('es')} aparece en ambos.`,
          `La tabla se genera a partir del registro de cada herramienta, cuyos valores se leyeron en su README o sitio oficial; un guion significa «no indicado en la documentación», nunca «no».`,
          `Licencias de las ${IV_GENERATION} herramientas de generación: ${LIC_N('image-video-generation', 'AGPL-3.0')} AGPL-3.0, ${LIC_N('image-video-generation', 'GPL-3.0')} GPL-3.0, ${LIC_N('image-video-generation', 'Apache-2.0')} Apache-2.0, ${LIC_N('image-video-generation', 'MIT')} MIT y ${LIC_OTHER_N('image-video-generation')} propietarias, personalizadas, de código disponible, OpenRAIL o no indicadas. Los archivos de modelo tienen sus propias licencias, que pueden diferir de la de la herramienta.`,
          `Cada nombre de herramienta de la tabla enlaza a su propio análisis en PromptQuorum, donde se explican los pasos de instalación y los límites.`,
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Cómo se compararon las herramientas',
        content: [
          'Los datos de cada herramienta — precio, licencia, plataformas, requisitos de hardware y atributos específicos de la categoría — se guardan una sola vez, en el registro de esa herramienta en el directorio. La tabla comparativa de abajo se genera a partir de esos registros, y el análisis de cada herramienta se basa en el mismo registro, por lo que ambos parten de los mismos valores.',
          `Los atributos específicos de la categoría (por ejemplo, inpainting o compatibilidad con extensiones) se tomaron del README o sitio web oficial de cada proyecto y solo se registran cuando la documentación los indica. Cuando la documentación no dice nada, la tabla muestra un guion en lugar de adivinar; cuando una afirmación tiene matices (experimental, dependiente de un fork o un servicio alojado y no una función local), el atributo se deja fuera de la tabla y se trata en el análisis de la herramienta.`,
          'Solo las herramientas con análisis propio en PromptQuorum están en la tabla. La comparación recoge herramientas que se ejecutan en tu propio hardware; no las clasifica, porque la adecuada depende de tu restricción.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabla comparativa',
        content: 'Elige un trabajo abajo y lee a lo largo de una fila. Haz clic en el nombre de una herramienta para abrir su análisis completo en PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: 'Generación de imagen y vídeo: qué cambia',
        items: [
          `**Estilo de flujo de trabajo.** ${WITH('image-video-generation', 'nodeWorkflow', 'es')} documentan flujos basados en nodos o grafos. La documentación de las demás herramientas no describe un editor de nodos.`,
          `**Extensiones y plugins.** ${WITH('image-video-generation', 'extensions', 'es')} documentan un sistema de extensiones o plugins.`,
          `**Vídeo.** ${WITH('image-video-generation', 'videoGeneration', 'es')} documentan la generación de vídeo o animación. Los registros no indican si una herramienta anima una imagen fija, un prompt de texto o ambos; consulta el análisis de la herramienta. El README de [InvokeAI](/es/power-local-llm/invokeai-review) dice que genera imágenes y vídeo (leído el ${READ('es')}); su registro aún no marca el vídeo, por lo que la tabla muestra un guion.`,
          `**Inpainting.** ${WITH('image-video-generation', 'inpainting', 'es')} documentan el inpainting.`,
          `**Funcionamiento con poca VRAM.** ${WITH('image-video-generation', 'lowVram', 'es')} documentan un modo de poca VRAM o un requisito declarado de VRAM reducida; para las demás, consulta el análisis, ya que el requisito depende del modelo que cargues.`,
          `**API local.** ${WITH('image-video-generation', 'apiServer', 'es')} documentan una API a la que pueden llamar otras apps.`,
          `**Idioma de la interfaz.** Según el [README del frontend de ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend), la interfaz se puede cambiar en Comfy > Locale > Language a uno de los 14 idiomas admitidos, entre ellos japonés, coreano, francés, español, árabe y portugués de Brasil (leído el ${READ('es')}). La tabla no registra los idiomas de interfaz de las demás herramientas.`,
          `**Licencia.** ${GEN('AGPL-3.0','es')} son AGPL-3.0; ${GEN('GPL-3.0','es')} son GPL-3.0; ${GEN('Apache-2.0','es')} son Apache-2.0; ${GEN('MIT','es')} son MIT. Las otras ${LIC_OTHER_N('image-video-generation')} herramientas indican condiciones propietarias, personalizadas, de código disponible u OpenRAIL, o no indican licencia: ${LIC_OTHER('image-video-generation','es')}. Las licencias copyleft imponen condiciones a la distribución de versiones modificadas — consulta [Licencias de herramientas de IA explicadas](/es/power-local-llm/ai-tool-licenses-explained). El registro de Draw Things indica que la app es de código cerrado; el [README del repositorio comunitario de Draw Things](https://github.com/drawthingsai/draw-things-community) dice que la app se gestiona en un repositorio privado y que el repositorio comunitario contiene el código público que la hace funcionar, y GitHub indica ese repositorio como GPL-3.0 (leído el ${READ('es')}).`,
          `**Precio.** ${FACTS['image-video-generation'].price.free} de las ${IV_GENERATION} herramientas son gratuitas, ${FACTS['image-video-generation'].price.freemium} son freemium (${PRICED('image-video-generation', 'Freemium', 'es')}) y ${FACTS['image-video-generation'].price.paid} son de pago (${PRICED('image-video-generation', 'Paid', 'es')}). Lo que cubre la parte de pago de una herramienta freemium varía, así que lee su análisis.`,
          `**Mantenimiento.** PromptQuorum leyó las páginas citadas en Fuentes el ${READ('es')}. La última versión o el último commit (lo que sea más reciente) de estas herramientas es anterior en más de 90 días a esa fecha: ${QUIET('image-video-generation','es')}. Considéralas posiblemente sin mantenimiento y consulta la página del proyecto antes de depender de ellas. Según el [README de Fooocus](https://github.com/lllyasviel/Fooocus), el proyecto está en soporte a largo plazo limitado («limited long-term support») y solo recibe correcciones de errores.`,
          `**Generación 3D.** [Modly](/es/power-local-llm/modly-review) genera mallas 3D a partir de una imagen o un prompt de texto con modelos que se ejecutan en tu propia GPU, y exporta GLB, OBJ, STL y PLY. Su documentación indica que se necesita una GPU NVIDIA. Modly es la única herramienta de esta comparación creada principalmente para 3D, por lo que no hay segmento de comparación 3D; el [README de ComfyUI](https://github.com/comfyanonymous/ComfyUI) también cita los modelos 3D entre lo que genera (leído el ${READ('es')}). PromptQuorum no ha probado Modly.`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: 'Modelos de vídeo: licencias y VRAM según las fichas de modelo',
        content: `Las herramientas de arriba cargan modelos, y la licencia y las notas de hardware del propio modelo determinan lo que puedes hacer y qué GPU necesitas. Los datos siguientes se leyeron el ${READ('es')} en las fichas de modelo y los archivos de licencia enlazados aquí. PromptQuorum no ha ejecutado estos modelos, y esto no es asesoramiento jurídico.`,
        items: [
          `**Wan2.2 (Alibaba, Wan-AI).** La [ficha de TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) indica texto a vídeo e imagen a vídeo a 720P y 24 fps en una sola GPU de consumo como una RTX 4090, muestra un comando que se ejecuta en una GPU con al menos 24 GB de VRAM y cita la licencia Apache 2.0. La [ficha de I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) dice que su comando necesita una GPU con al menos 80 GB de VRAM y también cita Apache 2.0.`,
          `**HunyuanVideo 1.5 (Tencent).** La [ficha del modelo](https://huggingface.co/tencent/HunyuanVideo-1.5) indica un mínimo de 14 GB de memoria de GPU con la descarga del modelo activada. La [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) indica que no concede ninguna licencia en la Unión Europea, el Reino Unido ni Corea del Sur (según su texto, el uso allí no está licenciado) y tiene otras condiciones; léela antes de usarlo.`,
          `**LTX-2.3 (Lightricks).** La [ficha del modelo](https://huggingface.co/Lightricks/LTX-2.3) cita imagen a vídeo entre sus tareas y enlaza la LTX-2 Community License Agreement, fechada el 5 de enero de 2026. Según su [archivo de licencia](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2), las entidades con ingresos anuales de al menos 10 millones de dólares estadounidenses deben obtener una licencia de pago para uso comercial.`,
          `**CogVideoX-5B-I2V (THUDM).** La [ficha del modelo](https://huggingface.co/THUDM/CogVideoX-5b-I2V) cita el archivo CogVideoX LICENSE de su repositorio en lugar de una licencia estándar; las condiciones están en ese archivo.`,
          `**Qué herramientas los ejecutan.** El [README de ComfyUI](https://github.com/comfyanonymous/ComfyUI) cita Wan 2.1 y 2.2, LTX-Video 2 y 2.3, HunyuanVideo 1.5 y CogVideoX entre sus familias de modelos de generación de vídeo. Para otras herramientas, consulta la lista de modelos admitidos en su README o análisis; la tabla no registra la compatibilidad con modelos.`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: 'Visión y OCR: qué cambia',
        items: [
          `**Dos tipos de herramienta.** Esta pestaña mezcla modelos de visión (${VISION_MODELS('es')}) con ${VISION_APP_N} apps que analizan u organizan fotos y archivos, así que compara dentro de un mismo tipo.`,
          `**Lectura de texto en imágenes.** ${WITH('vision-ocr', 'ocr', 'es')} documentan la lectura o el reconocimiento de texto en imágenes.`,
          `**Varias imágenes por prompt.** Herramientas que lo documentan: ${WITH('vision-ocr', 'multiImage', 'es')}.`,
          `**API local.** Herramientas que documentan una API local: ${WITH('vision-ocr', 'apiServer', 'es')}. Una API alojada no se cuenta como local.`,
          `**Licencia.** ${LIC_N('vision-ocr', 'AGPL-3.0')} son AGPL-3.0, ${LIC_N('vision-ocr', 'MIT')} MIT, ${LIC_N('vision-ocr', 'Apache-2.0')} Apache-2.0 y ${LIC_N('vision-ocr', 'GPL-3.0')} GPL-3.0; las otras ${LIC_OTHER_N('vision-ocr')} son propietarias o indican condiciones variables: ${LIC_OTHER('vision-ocr','es')}. Los modelos de visión de Ollama son un conjunto de modelos con licencias distintas, y el registro de Idefics indica Apache 2.0 para las fichas de Idefics2 e Idefics3, con la base de Idefics3 bajo las condiciones Llama 3.1 de Meta; por eso conviene leer la licencia de cada modelo.`,
          `**Mantenimiento.** La última versión o el último commit (lo que sea más reciente) de estas herramientas es anterior en más de 90 días al ${READ('es')}: ${QUIET('vision-ocr','es')}. Consulta la página del proyecto antes de depender de ellas.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'Lo que esta comparación no puede decirte',
        items: [
          'Compara capacidades documentadas, no calidad. No dice nada sobre lo buenas que se ven las imágenes ni lo precisa que es la lectura de texto — para eso necesitas tus propios prompts y tu propio hardware.',
          'No incluye pruebas de velocidad: PromptQuorum no las ha medido para estas herramientas.',
          'Los guiones son lagunas en la documentación de los proyectos, no hallazgos negativos. Algunas herramientas pueden admitir una función que su README no menciona.',
          `Las herramientas de edición y escalado (Real-ESRGAN, FunClip) no se comparan aquí porque tienen muy poco en común para compararse.`,
          `Las herramientas cambian rápido. El análisis de cada herramienta indica la versión que describe, y esta guía se actualiza cuando se actualiza un análisis.`,
          'Tampoco se comparan aquí las herramientas de vídeo que no generan imágenes: [OpenShorts](/es/power-local-llm/openshorts-review) convierte vídeos largos en clips verticales con subtítulos (Google Gemini elige los momentos por defecto; un modelo local solo puede sustituir ese paso) y [pyVideoTrans](/es/power-local-llm/pyvideotrans-review) traduce y dobla vídeos. Consulta sus reseñas.',
          `La licencia de una herramienta no es la licencia de los archivos de modelo que carga. Por ejemplo, la [ficha del modelo Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4) cita la licencia CreativeML OpenRAIL-M, indica que los autores no reclaman derechos sobre las salidas que generas, permite el uso comercial y la redistribución, y exige trasladar las mismas restricciones de uso y compartir una copia de la licencia con tus usuarios (leído el ${READ('es')}). La sección de modelos de vídeo de arriba da otros ejemplos. Esto no es asesoramiento jurídico.`,
          `«Se ejecuta en local» no significa que todos los pasos se queden sin conexión. La columna «Ejecución» marca ${HYBRID_N('image-video-generation')} de las ${IV_GENERATION} herramientas de generación y ${HYBRID_N('vision-ocr')} de las ${IV_VISION_OCR} herramientas de visión como híbridas, es decir, que también usan servicios en la nube, y descargar herramientas, modelos y actualizaciones requiere conexión a internet.`,
          `La tabla no registra qué modelos (por ejemplo FLUX o Wan) puede cargar una herramienta. Consulta la lista de modelos admitidos en el README o análisis de cada herramienta.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Por qué se comparan por separado la generación de imágenes y los modelos de visión?',
            a: 'Hacen trabajos distintos, así que la mayoría de los atributos solo tienen sentido dentro de un trabajo — el inpainting se aplica a la generación de imágenes, la lectura de texto en imágenes a los modelos de visión. Compararlos en una sola tabla dejaría la mayoría de las celdas vacías o sin sentido.',
          },
          {
            q: '¿Qué significa un guion en la tabla comparativa?',
            a: 'Significa que la documentación del propio proyecto no indica ese atributo. No significa que la función no exista; consulta el análisis de la herramienta o su repositorio.',
          },
          {
            q: '¿Es Stable Diffusion en sí una app?',
            a: `Stable Diffusion es una familia de modelos de imagen, no una app. Aparece junto a las apps porque tiene su propio análisis en PromptQuorum. Según sus README, AUTOMATIC1111 es una interfaz web para Stable Diffusion y Fooocus está construido sobre la arquitectura Stable Diffusion XL.`,
          },
          {
            q: '¿Alguna de estas herramientas tiene un enlace de afiliado?',
            a: `Ningún enlace de afiliado de esta página apunta a las herramientas comparadas; el banner de esta página es independiente.`,
          },
          {
            q: '¿Con qué frecuencia se actualiza esta comparación?',
            a: 'Se actualiza dos veces al año y siempre que se actualiza el análisis de alguna de las herramientas incluidas, porque la tabla se genera a partir de los mismos datos que esos análisis.',
          },
          {
            q: `¿Qué modelo local puede convertir una imagen en un vídeo?`,
            a: `PromptQuorum no ha medido la calidad del vídeo, así que no clasifica los modelos. Las fichas de modelo leídas el ${READ('es')} citan imagen a vídeo para Wan2.2 (TI2V-5B e I2V-A14B, Apache 2.0), HunyuanVideo 1.5, LTX-2.3 y CogVideoX-5B-I2V. Las licencias y las notas de VRAM están en la sección de modelos de vídeo de arriba, y el README de una herramienta indica los modelos que puede cargar.`,
          },
          {
            q: `¿Puedo usar comercialmente las imágenes y vídeos de una herramienta local?`,
            a: `Depende de la licencia del modelo que cargues, no solo de la herramienta. La ficha de Stable Diffusion v1-4 permite el uso comercial bajo CreativeML OpenRAIL-M con condiciones, la LTX-2 Community License Agreement exige a las entidades con ingresos anuales de al menos 10 millones de dólares estadounidenses una licencia de pago para uso comercial, y la Tencent Hunyuan Community License indica que no concede ninguna licencia en la UE, el Reino Unido ni Corea del Sur y tiene otras condiciones. Lee la licencia de cada modelo; esto no es asesoramiento jurídico.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          'El README o sitio web oficial de cada herramienta, indicado en el análisis de esa herramienta en PromptQuorum (enlazado desde la tabla comparativa).',
          '[Directorio de apps de IA local de PromptQuorum](/es/directory) — el registro a partir del cual se genera cada fila de la tabla.',
          '[Licencias de herramientas de IA explicadas](/es/power-local-llm/ai-tool-licenses-explained) — qué significan las familias de licencias mencionadas arriba.',
          `Fichas de modelo leídas el ${READ('es')}: [Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B), [HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5), [LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3), [CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V) y [Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4).`,
          `Archivos de licencia leídos el ${READ('es')}: [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) y [LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).`,
          `README leídos el ${READ('es')}: [ComfyUI](https://github.com/comfyanonymous/ComfyUI), [frontend de ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend), [Fooocus](https://github.com/lllyasviel/Fooocus), [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) y [repositorio comunitario de Draw Things](https://github.com/drawthingsai/draw-things-community).`,
          `Páginas en las que se leyeron el ${READ('es')} las fechas de última actualización de las notas de mantenimiento: ${QUIET_SOURCES('es')}.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          `[Directorio de software local](/es/directory) — explora todas las ${TOTAL_APP_COUNT} apps de IA local y filtra por categoría.`,
          '[Herramientas locales de voz y habla comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — la misma comparación para síntesis de voz, reconocimiento de voz y agentes de voz.',
          '[Licencias de herramientas de IA explicadas](/es/power-local-llm/ai-tool-licenses-explained) — cómo leer las licencias MIT, GPL, AGPL, Apache y OpenRAIL.',
          `[Invideo frente a vídeo con IA local](/es/power-local-llm/local-ai-video-generation-vs-cloud) — cómo se comparan modelos de vídeo locales como Wan 2.2, LTX-2 y HunyuanVideo con un servicio de vídeo en la nube.`,
          `[Bibliotecas de fotos con IA local comparadas: tipos, búsqueda y plataformas](/es/power-local-llm/local-ai-photo-libraries-compared) — la misma comparación para las apps que organizan y buscan tus fotos.`,
          `[Apps de subtítulos y doblaje con IA local comparadas: tipos, plataformas y licencias](/es/power-local-llm/local-ai-subtitles-dubbing-compared) — la misma comparación para las apps de subtítulos y doblaje de video.`,
          `[Mejores generadores de imágenes con IA local: 8 apps para Windows, Mac y Linux](/es/power-local-llm/best-local-image-generation-apps) — una lista aparte con sus propias opciones para la generación local de imágenes.`,
          `[Mejores apps de IA local para editar y ampliar fotos: 8 opciones para PC y Mac](/es/power-local-llm/best-local-photo-editing-upscaling-apps) — una lista aparte con sus propias opciones para la edición y ampliación de fotos.`,
          `[Mejores apps de biblioteca de fotos con IA local: 8 opciones para organizar y buscar fotos](/es/power-local-llm/best-local-ai-photo-libraries) — una lista aparte con sus propias opciones para organizar y buscar fotos.`,
          `[Mejores apps locales de generación de video con IA: 8 opciones para Windows, Mac y Linux](/es/power-local-llm/best-local-video-generation-apps) — una lista aparte con sus propias opciones para la generación local de video.`,
          `[Mejores apps de edición de video con IA local: 8 opciones para cortar, subtitular y escalar](/es/power-local-llm/best-local-ai-video-editing-apps) — una lista aparte con sus propias opciones para la edición de video con IA local.`,
          `[Mejores apps locales de subtítulos y doblaje: 8 opciones para traducir video](/es/power-local-llm/best-local-subtitle-dubbing-apps) — una lista aparte con sus propias opciones para los subtítulos y el doblaje.`,
          `[Mejores apps de OCR locales: 8 opciones para escaneos, capturas y PDF](/es/power-local-llm/best-local-ocr-apps) — una lista aparte con sus propias opciones para convertir escaneos, capturas de pantalla y PDF en texto.`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Herramientas locales de imagen, vídeo y visión comparadas (2026): generación, visión y OCR',
      description:
        `Compara ${IV_TOTAL} herramientas locales de imagen: generación de imagen y vídeo, y modelos de visión y OCR, según la documentación oficial de los proyectos.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'es',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Creadores y desarrolladores que eligen herramientas locales de imagen y visión' },
      about: [
        { '@type': 'Thing', name: 'Generación de imágenes' },
        { '@type': 'Thing', name: 'Generación de vídeo' },
        { '@type': 'Thing', name: 'Modelos de visión' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Herramientas locales de imagen, vídeo y visión comparadas (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  ja: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: 'ローカル画像・動画・ビジョンツール比較(2026):生成、ビジョン、OCR',
    seoTitle: 'ローカルLLMの画像・動画生成・ビジョンツール比較2026',
    intro:
      `ローカルの画像ツールには2つの異なる役割があります。プロンプトから画像や動画を生成することと、与えた画像を理解することです。単一の機能一覧では、両者を公平に比較できません。このガイドでは、自分のハードウェア上で動作できる無料・有料の${IV_TOTAL}ツールを、役割ごとに比較します。比較表は各ツールのPromptQuorumレビューと同じデータから生成されているため、表とレビューは同じレコードを出発点としています。「動作環境」列では、クラウドサービスも使うツールをハイブリッドと表示しています。`,
    metaDescription:
      `ローカル画像ツール${IV_TOTAL}種を役割別に比較。画像・動画生成(ComfyUI、Fooocus、Draw Things)とビジョン・OCR・写真アプリ。ライセンス、プラットフォーム、動画。`,
    twitterDescription:
      'ローカルの画像・動画・ビジョンツールを役割別に比較。ライセンス、対応OS、インペイント、拡張機能、ノードワークフロー、ローカルAPI、OCRを公式ドキュメントから整理。',
    audience:
      'ローカル(オフライン対応)の画像・動画生成ツール、またはローカルのビジョン・OCRモデルを選びたい、クリエイター、開発者、プライバシーを重視するユーザー。1つに混ぜた一覧ではなく、役割ごとの違いを知りたい方向け。',
    readTime: '9分で読める',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ローカル画像ツール比較',
    targetKeywords: [
      'ローカル 画像生成 比較',
      'stable diffusion webui 比較',
      'comfyui automatic1111 違い',
      'ローカル 画像生成 おすすめ',
      'ローカル ビジョンモデル 比較',
      'fooocus invokeai 比較',
      'ローカルllm 画像生成',
      'ローカル 画像から動画 モデル',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**PromptQuorumは${IV_TOTAL}のローカル画像ツールを、別々に比較する2つの役割で掲載しています。画像・動画生成が${IV_GENERATION}、ビジョン・OCR・フォトライブラリが${IV_VISION_OCR}です(${BOTH('ja')}は両方に含まれます)。** 比較は同じ役割の中で表を使って行い、インストール前に各ツールのレビューをお読みください。`,
    quickAnswerTop: {
      en: {
        question: 'どのローカル画像ツールを使えばよいか',
        answer:
          '役割によって答えが変わるため、1つの役割の中で比較してください。ライセンス、対応OS、インペイント、拡張機能、ノードワークフローエディタ、ローカルAPI、低VRAM動作など、最も重視する条件で選び、各ツールの公式ドキュメントから生成した下の表を使ってください。',
        bullets: [
          `画像・動画生成:${SEG['image-video-generation']}ツールを、インペイント、動画、ノードワークフロー、拡張機能、低VRAMモード、APIで比較。`,
          `ビジョン・OCR・フォトライブラリ:${SEG['vision-ocr']}ツールを、画像内テキストの読み取り、1プロンプトでの複数画像、ローカルAPIで比較。`,
          'ダッシュ(—)は、プロジェクトのドキュメントに記載がないことを意味し、機能がないという意味ではありません。',
        ],
      },
    },
    toc: [
      { label: '重要ポイント', anchor: 'tldr' },
      { label: 'ツールの比較方法', anchor: 'how-we-compared' },
      { label: '比較表', anchor: 'comparison-table' },
      { label: '画像・動画生成:違いのポイント', anchor: 'generation-differences' },
      { label: '動画モデル:モデルカードで見るライセンスとVRAM', anchor: 'video-models' },
      { label: 'ビジョン・OCR:違いのポイント', anchor: 'vision-differences' },
      { label: 'この比較で分からないこと', anchor: 'limitations' },
      { label: 'よくある質問', anchor: 'faq' },
      { label: '出典', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `ローカル画像ツールは、画像・動画の生成と画像の理解という2つの異なる役割に分かれるため、PromptQuorumディレクトリの${IV_TOTAL}ツールは役割ごとに比較しており、その表は各ツールのレビューと同じツールデータから生成されています。`,
          },
          {
            type: 'plain-terms',
            text: 'テキストのプロンプトから絵を描くツールもあれば、画像を見てそれについての質問に答えるツールもあります。絵を描くツールと画像を読み取るモデルを「インペイント」で比べても意味がないため、このガイドでは同じ種類どうしを比較します。',
          },
        ],
        items: [
          `${IV_TOTAL}ツール、2つの役割:画像・動画生成(${IV_GENERATION})とビジョン・OCR・フォトライブラリ(${IV_VISION_OCR})。${BOTH('ja')}は両方に含まれます。`,
          `表は各ツールのレコードから生成され、レコードの値は公式のREADMEまたはサイトから読み取ったものです。ダッシュは「ドキュメントに記載なし」を意味し、「なし」を意味しません。`,
          `画像・動画生成${IV_GENERATION}ツールのライセンス:AGPL-3.0が${LIC_N('image-video-generation', 'AGPL-3.0')}、GPL-3.0が${LIC_N('image-video-generation', 'GPL-3.0')}、Apache-2.0が${LIC_N('image-video-generation', 'Apache-2.0')}、MITが${LIC_N('image-video-generation', 'MIT')}、プロプライエタリ・独自・ソース公開型・OpenRAIL・記載なしが${LIC_OTHER_N('image-video-generation')}です。モデルファイルには独自のライセンスがあり、ツールのライセンスと異なる場合があります。`,
          `表のツール名はいずれも、そのツール自身のPromptQuorumレビューにリンクしており、インストール手順と制限事項はそちらで扱っています。`,
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'ツールの比較方法',
        content: [
          '各ツールの事実情報(価格、ライセンス、対応プラットフォーム、必要なハードウェア、カテゴリ固有の属性)は、そのツールのディレクトリレコードに1か所だけ保存されています。下の比較表はそれらのレコードから生成され、ツール自身のレビューも同じレコードを参照するため、両者は同じ値を出発点としています。',
          `カテゴリ固有の属性(たとえばインペイントや拡張機能のサポート)は、各プロジェクトの公式READMEまたはウェブサイトから取得し、ドキュメントに記載がある場合にだけ記録しています。記載がない場合は、推測せず表にダッシュを表示します。記述に条件が付く場合(実験的、フォークに依存、ローカル機能ではなくホスト型サービスなど)は、その属性を表から外し、ツールのレビューで扱います。`,
          '表に載せているのは、独自のPromptQuorumレビューがあるツールだけです。この比較は自分のハードウェアで動作するツールを一覧にしたもので、順位付けはしません。適したツールは、あなたの制約条件によって変わるためです。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '比較表',
        content: '下から役割を選び、行に沿って読んでください。ツール名をクリックすると、PromptQuorumの詳細レビューが開きます。',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: '画像・動画生成:違いのポイント',
        items: [
          `**ワークフローの形式。** ${WITH('image-video-generation', 'nodeWorkflow', 'ja')}は、ノードベースまたはグラフ形式のワークフローをドキュメントに記載しています。他のツールのドキュメントには、ノードエディタの記述はありません。`,
          `**拡張機能とプラグイン。** ${WITH('image-video-generation', 'extensions', 'ja')}は、拡張機能またはプラグインの仕組みをドキュメントに記載しています。`,
          `**動画。** ${WITH('image-video-generation', 'videoGeneration', 'ja')}は、動画またはアニメーションの生成をドキュメントに記載しています。静止画、テキストプロンプト、またはその両方のどれをアニメーション化できるかはレコードに記載がないため、ツールのレビューで確認してください。[InvokeAI](/ja/power-local-llm/invokeai-review)のREADMEは画像と動画を生成できると記載しています(${READ('ja')}に読み取り)。ただしそのレコードにはまだ動画が記録されていないため、表ではダッシュ表示になります。`,
          `**インペイント。** ${WITH('image-video-generation', 'inpainting', 'ja')}は、インペイントをドキュメントに記載しています。`,
          `**低VRAM動作。** ${WITH('image-video-generation', 'lowVram', 'ja')}は、低VRAMモードまたは小さなVRAM要件の明記をドキュメントに記載しています。他のツールについては、必要な容量が読み込むモデルによって変わるため、レビューを確認してください。`,
          `**ローカルAPI。** ${WITH('image-video-generation', 'apiServer', 'ja')}は、他のアプリから呼び出せるAPIをドキュメントに記載しています。`,
          `**インターフェース言語。** [ComfyUIフロントエンドのREADME](https://github.com/Comfy-Org/ComfyUI_frontend)によると、Comfy > Locale > Language で、日本語、韓国語、フランス語、スペイン語、アラビア語、ブラジルポルトガル語を含む14のサポート言語から表示言語を切り替えられます(${READ('ja')}に読み取り)。他のツールのインターフェース言語は表に記録していません。`,
          `**ライセンス。** ${GEN('AGPL-3.0','ja')}はAGPL-3.0、${GEN('GPL-3.0','ja')}はGPL-3.0、${GEN('Apache-2.0','ja')}はApache-2.0、${GEN('MIT','ja')}はMITです。残りの${LIC_OTHER_N('image-video-generation')}ツールは、プロプライエタリ、独自、ソース公開型、OpenRAILの条件を記載しているか、ライセンスを記載していません:${LIC_OTHER('image-video-generation','ja')}。コピーレフト・ライセンスは、改変版を配布する際に条件を課します。詳しくは[AIツールのライセンスを解説](/ja/power-local-llm/ai-tool-licenses-explained)をご覧ください。Draw Thingsのレコードはクローズドソースのアプリとしていますが、[Draw Thingsコミュニティリポジトリ](https://github.com/drawthingsai/draw-things-community)のREADMEは、アプリは非公開リポジトリで管理され、コミュニティリポジトリにはアプリを動かす公開用のコードがあると述べており、GitHubはそのリポジトリをGPL-3.0と表示しています(${READ('ja')}に読み取り)。`,
          `**価格。** ${IV_GENERATION}ツールのうち、無料が${FACTS['image-video-generation'].price.free}、フリーミアムが${FACTS['image-video-generation'].price.freemium}(${PRICED('image-video-generation', 'Freemium', 'ja')})、有料が${FACTS['image-video-generation'].price.paid}(${PRICED('image-video-generation', 'Paid', 'ja')})です。フリーミアムのツールで有料部分が何を含むかは異なるため、レビューをご覧ください。`,
          `**メンテナンス。** PromptQuorumは、出典に挙げたページを${READ('ja')}に読み取りました。次のツールは、最後のリリースまたはコミット(新しい方)がその日付より90日以上前です:${QUIET('image-video-generation','ja')}。メンテナンスされていない可能性があるものとして扱い、頼る前にプロジェクトのページを確認してください。[FooocusのREADME](https://github.com/lllyasviel/Fooocus)は、プロジェクトが限定的な長期サポート(limited long-term support)で、バグ修正のみだと述べています。`,
          `**3D生成。** [Modly](/ja/power-local-llm/modly-review)は、画像またはテキストプロンプトから、ご自身のGPU上で動くモデルで3Dメッシュを生成し、GLB、OBJ、STL、PLYで書き出します。ドキュメントではNVIDIA GPUが必須とされています。Modlyは、この比較の中で主に3D向けに作られた唯一のツールであるため、3Dの比較セグメントはありません。[ComfyUIのREADME](https://github.com/comfyanonymous/ComfyUI)も、生成できるものとして3Dモデルを挙げています(${READ('ja')}に読み取り)。PromptQuorumはModlyをテストしていません。`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: '動画モデル:モデルカードで見るライセンスとVRAM',
        content: `上のツールはモデルを読み込み、モデル自身のライセンスとハードウェアの記載が、できることと必要なGPUを左右します。以下の内容は、ここにリンクしたモデルカードとライセンスファイルから${READ('ja')}に読み取ったものです。PromptQuorumはこれらのモデルを実行しておらず、法的助言ではありません。`,
        items: [
          `**Wan2.2(Alibaba、Wan-AI)。** [TI2V-5Bのカード](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B)は、RTX 4090のような1枚のコンシューマー向けGPUで720P・24fpsのテキストから動画、画像から動画に対応すると述べ、VRAM 24GB以上のGPUで動くコマンドを示し、Apache 2.0ライセンスを挙げています。[I2V-A14Bのカード](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B)は、コマンドにVRAM 80GB以上のGPUが必要と述べ、こちらもApache 2.0を挙げています。`,
          `**HunyuanVideo 1.5(Tencent)。** [モデルカード](https://huggingface.co/tencent/HunyuanVideo-1.5)は、モデルのオフロードを有効にした場合の最小GPUメモリを14GBとしています。[Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE)は、欧州連合、英国、韓国ではライセンスを付与しないとしており(その地域での利用は条文上ライセンスされていません)、ほかにも条件があるため、利用前にお読みください。`,
          `**LTX-2.3(Lightricks)。** [モデルカード](https://huggingface.co/Lightricks/LTX-2.3)は、タスクに画像から動画を挙げ、2026年1月5日付のLTX-2 Community License Agreementにリンクしています。[ライセンスファイル](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)によると、年間売上が1,000万米ドル以上の事業体は、商用利用のための有償ライセンスを取得する必要があります。`,
          `**CogVideoX-5B-I2V(THUDM)。** [モデルカード](https://huggingface.co/THUDM/CogVideoX-5b-I2V)は、標準的なライセンスではなく、リポジトリ内のCogVideoX LICENSEファイルを挙げています。条件はそのファイルでご確認ください。`,
          `**どのツールで動かせるか。** [ComfyUIのREADME](https://github.com/comfyanonymous/ComfyUI)は、動画生成のモデルファミリーとして、Wan 2.1と2.2、LTX-Video 2と2.3、HunyuanVideo 1.5、CogVideoXを挙げています。他のツールについては、READMEまたはレビューにある対応モデル一覧をご覧ください。表にはモデルの対応状況を記録していません。`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: 'ビジョン・OCR:違いのポイント',
        items: [
          `**2種類のツール。** このタブには、ビジョンモデル(${VISION_MODELS('ja')})と、写真やファイルを分析・整理する${VISION_APP_N}のアプリが混在しているため、同じ種類どうしで比較してください。`,
          `**画像内テキストの読み取り。** ${WITH('vision-ocr', 'ocr', 'ja')}は、画像内のテキストの読み取りまたは認識をドキュメントに記載しています。`,
          `**1プロンプトでの複数画像。** ドキュメントに記載しているツール:${WITH('vision-ocr', 'multiImage', 'ja')}。`,
          `**ローカルAPI。** ローカルAPIをドキュメントに記載しているツール:${WITH('vision-ocr', 'apiServer', 'ja')}。ホスト型APIはローカルとして数えていません。`,
          `**ライセンス。** AGPL-3.0が${LIC_N('vision-ocr', 'AGPL-3.0')}、MITが${LIC_N('vision-ocr', 'MIT')}、Apache-2.0が${LIC_N('vision-ocr', 'Apache-2.0')}、GPL-3.0が${LIC_N('vision-ocr', 'GPL-3.0')}で、残りの${LIC_OTHER_N('vision-ocr')}はプロプライエタリか、条件が異なります:${LIC_OTHER('vision-ocr','ja')}。Ollamaのビジョンモデルはライセンスが異なるモデルの集まりで、Ideficsのレコードは、Idefics2とIdefics3のカードにApache 2.0を記載し、Idefics3のバックボーンはMetaのLlama 3.1の条件によるとしています。各モデル自身のライセンスをお読みください。`,
          `**メンテナンス。** 次のツールは、最後のリリースまたはコミット(新しい方)が${READ('ja')}より90日以上前です:${QUIET('vision-ocr','ja')}。頼る前にプロジェクトのページを確認してください。`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'この比較で分からないこと',
        items: [
          'この比較はドキュメントに記載された機能を比べるもので、品質は比べていません。画像の出来栄えやテキスト読み取りの精度については何も述べていません。それには、あなた自身のプロンプトとハードウェアでの確認が必要です。',
          '速度ベンチマークは含まれていません。PromptQuorumはこれらのツールについて測定していません。',
          'ダッシュはプロジェクトのドキュメントの空白であり、否定的な結果ではありません。READMEに記載がなくても、その機能に対応しているツールがある可能性があります。',
          '編集・アップスケーリング系のツール(Real-ESRGAN、FunClip)は、共通点が少なすぎて比較できないため、ここでは比較していません。',
          'ツールは急速に変化します。各ツールのレビューには記述対象のバージョンが記載されており、このガイドはレビューが更新されるときに合わせて更新されます。',
          '画像を生成しない動画ツールもここでは比較していません。[OpenShorts](/ja/power-local-llm/openshorts-review)は長い動画を字幕付きの縦型クリップに切り出し（見どころの選定は標準でGoogle Geminiが行い、ローカルモデルで置き換えられるのはその工程だけです）、[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)は動画の翻訳と吹き替えを行います。詳細はそれぞれのレビューをご覧ください。',
          `ツールのライセンスは、そのツールが読み込むモデルファイルのライセンスとは別です。たとえば、[Stable Diffusion v1-4のモデルカード](https://huggingface.co/CompVis/stable-diffusion-v1-4)は、CreativeML OpenRAIL-Mライセンスを挙げ、生成した出力について作者は権利を主張しないと述べ、商用利用と再配布を認めたうえで、同じ利用制限を引き継ぎ、ユーザーにライセンスの写しを共有することを求めています(${READ('ja')}に読み取り)。上の動画モデルのセクションに、ほかの例があります。法的助言ではありません。`,
          `「ローカルで動く」ことは、すべての工程がオフラインで済むことを意味しません。「動作環境」列では、画像・動画生成${IV_GENERATION}ツールのうち${HYBRID_N('image-video-generation')}、ビジョン${IV_VISION_OCR}ツールのうち${HYBRID_N('vision-ocr')}をハイブリッド(クラウドサービスも使う)と表示しており、ツール・モデル・アップデートのダウンロードにはインターネット接続が必要です。`,
          '表には、ツールが読み込めるモデル(たとえばFLUXやWan)を記録していません。各ツールのREADMEまたはレビューにある対応モデル一覧をご覧ください。',
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '画像生成とビジョンモデルを別々に比較するのはなぜですか?',
            a: '両者は異なる役割を持つため、ほとんどの属性は1つの役割の中でしか意味を持ちません。インペイントは画像生成に、画像内テキストの読み取りはビジョンモデルに当てはまります。1つの表にまとめると、ほとんどのセルが空になるか意味を成さなくなります。',
          },
          {
            q: '比較表のダッシュは何を意味しますか?',
            a: 'プロジェクト自身のドキュメントにその属性の記載がないことを意味します。機能がないという意味ではありません。ツールのレビューまたはリポジトリで確認してください。',
          },
          {
            q: 'Stable Diffusion自体はアプリですか?',
            a: 'Stable Diffusionはアプリではなく、画像モデルのファミリーです。独自のPromptQuorumレビューがあるため、アプリと並べて掲載しています。READMEによると、AUTOMATIC1111はStable Diffusion用のウェブインターフェースで、FooocusはStable Diffusion XLアーキテクチャの上に作られています。',
          },
          {
            q: 'これらのツールにアフィリエイトリンクはありますか?',
            a: '比較している各ツールを指すアフィリエイトリンクは、このページにはありません。このページのバナーは別のものです。',
          },
          {
            q: 'この比較はどのくらいの頻度で更新されますか?',
            a: '年2回、および掲載ツールのレビューが更新されるたびに更新されます。表がそれらのレビューと同じデータから生成されているためです。',
          },
          {
            q: '画像から動画を作れるローカルモデルはどれですか?',
            a: `PromptQuorumは動画の品質を測定していないため、モデルの順位付けはしません。${READ('ja')}に読み取ったモデルカードは、Wan2.2(TI2V-5BとI2V-A14B、Apache 2.0)、HunyuanVideo 1.5、LTX-2.3、CogVideoX-5B-I2Vについて、画像から動画に対応すると記載しています。ライセンスとVRAMの記載は上の動画モデルのセクションにあり、ツールが読み込めるモデルはそのREADMEに記載されています。`,
          },
          {
            q: 'ローカルツールで作った画像や動画を商用利用できますか?',
            a: 'ツールだけでなく、読み込むモデルのライセンスによります。Stable Diffusion v1-4のカードは、条件付きでCreativeML OpenRAIL-Mの下での商用利用を認め、LTX-2 Community License Agreementは年間売上1,000万米ドル以上の事業体に商用利用の有償ライセンスを求め、Tencent Hunyuan Community Licenseは、EU、英国、韓国ではライセンスを付与しないと述べており、ほかにも条件があります。各モデルのライセンスをお読みください。法的助言ではありません。',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '各ツールの公式READMEまたはウェブサイト。そのツールのPromptQuorumレビューに記載(比較表からリンク)。',
          '[PromptQuorumローカルAIアプリディレクトリ](/ja/directory) — 表の各行の生成元となるレコード。',
          '[AIツールのライセンスを解説](/ja/power-local-llm/ai-tool-licenses-explained) — 上で挙げたライセンスの系統の意味。',
          `${READ('ja')}に読み取ったモデルカード:[Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B)、[Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B)、[HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5)、[LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3)、[CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V)、[Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4)。`,
          `${READ('ja')}に読み取ったライセンスファイル:[Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE)、[LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)。`,
          `${READ('ja')}に読み取ったREADME:[ComfyUI](https://github.com/comfyanonymous/ComfyUI)、[ComfyUIフロントエンド](https://github.com/Comfy-Org/ComfyUI_frontend)、[Fooocus](https://github.com/lllyasviel/Fooocus)、[AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui)、[Draw Thingsコミュニティリポジトリ](https://github.com/drawthingsai/draw-things-community)。`,
          `メンテナンスに関する記述の最終更新日を${READ('ja')}に読み取ったページ:${QUIET_SOURCES('ja')}。`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          `[ローカルソフトウェアディレクトリ](/ja/directory) — ${TOTAL_APP_COUNT}件のローカルAIアプリを閲覧し、カテゴリで絞り込めます。`,
          '[ローカル音声・スピーチツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声合成、音声認識、音声エージェントについての同様の比較。',
          '[AIツールのライセンスを解説](/ja/power-local-llm/ai-tool-licenses-explained) — MIT、GPL、AGPL、Apache、OpenRAILライセンスの読み方。',
          '[Invideo対ローカルAI動画](/ja/power-local-llm/local-ai-video-generation-vs-cloud) — Wan 2.2、LTX-2、HunyuanVideoなどのローカル動画モデルを、クラウドの動画サービスと比べます。',
          `[ローカルAI写真管理アプリ比較：種類・顔検索・対応環境の違い](/ja/power-local-llm/local-ai-photo-libraries-compared) — 写真を整理・検索するアプリについての同様の比較。`,
          `[ローカルAI字幕・吹き替えアプリ比較：種類・動作場所・ライセンスの違い](/ja/power-local-llm/local-ai-subtitles-dubbing-compared) — 動画の字幕作成と吹き替えのアプリについての同様の比較。`,
          `[ローカル画像生成AIアプリおすすめ8選：Windows・Mac・Linux向け](/ja/power-local-llm/best-local-image-generation-apps) — ローカル画像生成について、独自のおすすめを載せた別のリスト。`,
          `[ローカルAI写真編集・アップスケールアプリおすすめ8選：PC・Mac向け](/ja/power-local-llm/best-local-photo-editing-upscaling-apps) — 写真編集とアップスケールについて、独自のおすすめを載せた別のリスト。`,
          `[ローカルAIで写真を整理・検索するアプリおすすめ8選](/ja/power-local-llm/best-local-ai-photo-libraries) — 写真の整理と検索について、独自のおすすめを載せた別のリスト。`,
          `[ローカル動画生成AIアプリおすすめ8選：Windows・Mac・Linux向け](/ja/power-local-llm/best-local-video-generation-apps) — ローカル動画生成について、独自のおすすめを載せた別のリスト。`,
          `[ローカルAIで使える動画編集アプリおすすめ8選：カット・字幕・アップスケール](/ja/power-local-llm/best-local-ai-video-editing-apps) — ローカルAIでの動画編集について、独自のおすすめを載せた別のリスト。`,
          `[動画の字幕作成・吹き替えアプリおすすめ8選｜自分のパソコンで動画を翻訳](/ja/power-local-llm/best-local-subtitle-dubbing-apps) — 字幕作成と吹き替えについて、独自のおすすめを載せた別のリスト。`,
          `[ローカルOCRアプリおすすめ8選：スキャン・スクリーンショット・PDF向け](/ja/power-local-llm/best-local-ocr-apps) — スキャン・スクリーンショット・PDFのテキスト化について、独自のおすすめを載せた別のリスト。`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'ローカル画像・動画・ビジョンツール比較(2026):生成、ビジョン、OCR',
      description:
        `ローカル画像ツール${IV_TOTAL}種を比較:画像・動画生成とビジョン・OCRモデルを、プロジェクトの公式ドキュメントから整理。`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'ja',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'ローカルの画像・ビジョンツールを選ぶクリエイターと開発者' },
      about: [
        { '@type': 'Thing', name: '画像生成' },
        { '@type': 'Thing', name: '動画生成' },
        { '@type': 'Thing', name: 'ビジョンモデル' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'ローカル画像・動画・ビジョンツール比較(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  zh: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: '本地图像、视频与视觉工具对比(2026):生成、视觉与OCR',
    seoTitle: '本地AI图像、视频与视觉工具对比2026:许可证、平台',
    intro:
      `本地图像工具承担两类不同的任务——根据提示词生成图像和视频,以及理解你提供的图像——任何单一的功能清单都无法公平地对比它们。本指南按任务逐一对比${IV_TOTAL}款可在你自己设备上运行的免费和付费工具,所用的对比表与各工具的PromptQuorum评述出自同一份数据,因此表格与评述以同一份记录为出发点。“运行方式”一列把同时使用云服务的工具标为混合。`,
    metaDescription:
      `按任务对比${IV_TOTAL}款本地图像工具:图像与视频生成(ComfyUI、Fooocus、Draw Things)以及视觉、OCR和照片应用。许可证、平台、视频。`,
    twitterDescription:
      '按任务对比本地图像、视频与视觉工具——许可证、平台、局部重绘、扩展、节点工作流、本地API、OCR——均来自官方文档。',
    audience:
      '正在选择本地(可离线运行)图像或视频生成工具,或本地视觉与OCR模型的创作者、开发者和注重隐私的用户,希望按任务分别了解差异,而不是看一份混合的清单。',
    readTime: '阅读约9分钟',
    educationalLevel: 'Intermediate',
    primaryTerm: '本地图像工具对比',
    targetKeywords: [
      '本地图像生成对比',
      'stable diffusion webui对比',
      'comfyui vs automatic1111',
      '最佳本地图像生成器',
      '本地视觉模型对比',
      'fooocus vs invokeai',
      '本地图生视频模型',
      '本地视频生成工具',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**PromptQuorum列出了${IV_TOTAL}款本地图像工具,分为两类分别对比的任务:图像与视频生成${IV_GENERATION}款,视觉、OCR与照片库${IV_VISION_OCR}款(${BOTH('zh')}同时属于两类)。** 请在同一类任务内使用下方的对比表,并在安装前阅读该工具的评述。`,
    quickAnswerTop: {
      en: {
        question: '我应该使用哪款本地图像工具?',
        answer:
          '这取决于任务,因此每次只在同一类任务内进行对比。请按最重要的限制条件来选择——许可证、平台、局部重绘、扩展、节点工作流编辑器、本地API、低显存运行——并使用下方根据各工具官方文档生成的表格。',
        bullets: [
          `图像与视频生成:对${SEG['image-video-generation']}款工具在局部重绘、视频、节点工作流、扩展、低显存模式和API方面进行对比。`,
          `视觉、OCR与照片库:对${SEG['vision-ocr']}款工具在读取图像中的文字、单次提示多张图像和本地API方面进行对比。`,
          '短横线(—)表示项目文档中没有说明,并不表示该功能不存在。',
        ],
      },
    },
    toc: [
      { label: '核心要点', anchor: 'tldr' },
      { label: '对比方法', anchor: 'how-we-compared' },
      { label: '对比表', anchor: 'comparison-table' },
      { label: '图像与视频生成:差异所在', anchor: 'generation-differences' },
      { label: '视频模型:模型卡中的许可证与显存', anchor: 'video-models' },
      { label: '视觉与OCR:差异所在', anchor: 'vision-differences' },
      { label: '本对比无法告诉你的事', anchor: 'limitations' },
      { label: '常见问题', anchor: 'faq' },
      { label: '资料来源', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `本地图像工具承担两类不同的任务——生成图像和视频,以及理解图像——因此PromptQuorum目录中的${IV_TOTAL}款工具在各自任务内进行对比,所用表格与各工具自己的评述出自同一份工具数据。`,
          },
          {
            type: 'plain-terms',
            text: '有些工具根据文字提示绘制图片,有些则查看一张图片并回答与之相关的问题。拿绘图工具和读图模型比较“局部重绘”毫无意义,所以本指南只在同类之间进行对比。',
          },
        ],
        items: [
          `${IV_TOTAL}款工具,两类任务:图像与视频生成(${IV_GENERATION}款)以及视觉、OCR与照片库(${IV_VISION_OCR}款);${BOTH('zh')}同时属于两类。`,
          `表格根据每款工具的记录生成,记录中的数值读取自其官方README或网站;短横线表示“文档中未说明”,绝不表示“没有”。`,
          `${IV_GENERATION}款图像与视频生成工具的许可证:${LIC_N('image-video-generation', 'AGPL-3.0')}款为AGPL-3.0,${LIC_N('image-video-generation', 'GPL-3.0')}款为GPL-3.0,${LIC_N('image-video-generation', 'Apache-2.0')}款为Apache-2.0,${LIC_N('image-video-generation', 'MIT')}款为MIT,另有${LIC_OTHER_N('image-video-generation')}款为专有、自定义、源码可见、OpenRAIL或未说明。模型文件有自己的许可证,可能与工具的许可证不同。`,
          `表格中的每个工具名称都链接到其自己的PromptQuorum评述,安装步骤和局限都在评述中介绍。`,
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: '对比方法',
        content: [
          '每款工具的各项事实——价格、许可证、平台、硬件需求以及类别专属属性——都只在该工具的目录记录中存储一次。下方的对比表根据这些记录生成,而该工具自己的评述也采用同一份记录,因此两者以同一份数值为出发点。',
          `类别专属属性(例如局部重绘或扩展支持)取自各项目的官方README或网站,只在文档有说明时才记录。文档没有提及的地方,表格显示短横线而不是猜测;如果某项说法带有限定条件(实验性、依赖某个分支,或是托管服务而非本地功能),该属性不会列入表格,而是在该工具的评述中说明。`,
          '只有拥有自己PromptQuorum评述的工具才会出现在表格中。本对比列出的是可在你自己设备上运行的工具,不对它们排名,因为合适的选择取决于你的限制条件。',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '对比表',
        content: '请在下方选择一类任务,然后横向阅读每一行。点击工具名称可打开其完整的PromptQuorum评述。',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: '图像与视频生成:差异所在',
        items: [
          `**工作流风格。** ${WITH('image-video-generation', 'nodeWorkflow', 'zh')}在文档中说明了基于节点或图的工作流。其他工具的文档没有描述节点编辑器。`,
          `**扩展与插件。** ${WITH('image-video-generation', 'extensions', 'zh')}在文档中说明了扩展或插件系统。`,
          `**视频。** ${WITH('image-video-generation', 'videoGeneration', 'zh')}在文档中说明了视频或动画生成。记录没有说明工具是让静态图像、文字提示还是两者动起来,请查看该工具的评述。[InvokeAI](/zh/power-local-llm/invokeai-review)的README称其可生成图像和视频(于${READ('zh')}读取);其记录尚未标注视频,因此表格显示为短横线。`,
          `**局部重绘。** ${WITH('image-video-generation', 'inpainting', 'zh')}在文档中说明了局部重绘。`,
          `**低显存运行。** ${WITH('image-video-generation', 'lowVram', 'zh')}在文档中说明了低显存模式或明确的小显存需求;其他工具请查看其评述,因为显存需求取决于你加载的模型。`,
          `**本地API。** ${WITH('image-video-generation', 'apiServer', 'zh')}在文档中说明了可供其他应用调用的API。`,
          `**界面语言。** 据[ComfyUI前端的README](https://github.com/Comfy-Org/ComfyUI_frontend),界面可在Comfy > Locale > Language中切换为14种受支持语言之一,其中包括日语、韩语、法语、西班牙语、阿拉伯语和巴西葡萄牙语(于${READ('zh')}读取)。表格没有记录其他工具的界面语言。`,
          `**许可证。** ${GEN('AGPL-3.0','zh')}为AGPL-3.0;${GEN('GPL-3.0','zh')}为GPL-3.0;${GEN('Apache-2.0','zh')}为Apache-2.0;${GEN('MIT','zh')}为MIT。其余${LIC_OTHER_N('image-video-generation')}款工具说明的是专有、自定义、源码可见或OpenRAIL条款,或没有说明许可证:${LIC_OTHER('image-video-generation','zh')}。Copyleft许可证会对分发修改后的版本附加条件——参见[AI工具许可证详解](/zh/power-local-llm/ai-tool-licenses-explained)。Draw Things的记录把该应用列为闭源;[Draw Things社区仓库的README](https://github.com/drawthingsai/draw-things-community)称该应用在私有仓库中管理,社区仓库包含运行它的公开代码,GitHub将该仓库标为GPL-3.0(于${READ('zh')}读取)。`,
          `**价格。** ${IV_GENERATION}款工具中,${FACTS['image-video-generation'].price.free}款免费,${FACTS['image-video-generation'].price.freemium}款为免费增值(${PRICED('image-video-generation', 'Freemium', 'zh')}),${FACTS['image-video-generation'].price.paid}款为付费(${PRICED('image-video-generation', 'Paid', 'zh')})。免费增值工具的付费部分包含什么各不相同,请查看其评述。`,
          `**维护情况。** PromptQuorum于${READ('zh')}读取了“资料来源”中列出的页面。下列工具最近一次发布或提交(以较新者为准)比该日期早了90天以上:${QUIET('image-video-generation','zh')}。请视其为可能已不再维护,并在依赖之前查看项目页面。据[Fooocus的README](https://github.com/lllyasviel/Fooocus),该项目处于有限的长期支持(limited long-term support)状态,只修复缺陷。`,
          `**3D生成。** [Modly](/zh/power-local-llm/modly-review)使用在你自己的GPU上运行的模型,根据图像或文本提示词生成3D网格,并导出GLB、OBJ、STL和PLY。其文档称需要NVIDIA GPU。Modly是本次对比中唯一主要面向3D的工具,因此没有3D对比分组;[ComfyUI的README](https://github.com/comfyanonymous/ComfyUI)也把3D模型列为其可生成的内容(于${READ('zh')}读取)。PromptQuorum没有测试过Modly。`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: '视频模型:模型卡中的许可证与显存',
        content: `上面的工具会加载模型,而模型自己的许可证和硬件说明决定了你可以做什么以及需要什么GPU。以下内容于${READ('zh')}读取自这里链接的模型卡和许可证文件。PromptQuorum没有运行过这些模型,以下内容不构成法律建议。`,
        items: [
          `**Wan2.2(阿里巴巴,Wan-AI)。** [TI2V-5B的模型卡](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B)称,在RTX 4090这类单块消费级GPU上支持720P、24 fps的文生视频和图生视频,给出了可在至少24 GB显存的GPU上运行的命令,并写明Apache 2.0许可证。[I2V-A14B的模型卡](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B)称其命令需要至少80 GB显存的GPU,同样写明Apache 2.0。`,
          `**HunyuanVideo 1.5(腾讯)。** [模型卡](https://huggingface.co/tencent/HunyuanVideo-1.5)列出开启模型卸载时至少需要14 GB的GPU显存。[Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE)称其在欧盟、英国和韩国不授予任何许可(按条文,在这些地区的使用未获许可),并且还有其他条件,请在使用前阅读。`,
          `**LTX-2.3(Lightricks)。** [模型卡](https://huggingface.co/Lightricks/LTX-2.3)在任务中列出图生视频,并链接了日期为2026年1月5日的LTX-2 Community License Agreement。据其[许可证文件](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2),年收入达到1000万美元以上的实体必须取得付费的商业使用许可。`,
          `**CogVideoX-5B-I2V(THUDM)。** [模型卡](https://huggingface.co/THUDM/CogVideoX-5b-I2V)写明的是仓库中的CogVideoX LICENSE文件,而不是某个标准许可证,具体条件请阅读该文件。`,
          `**哪些工具能运行它们。** [ComfyUI的README](https://github.com/comfyanonymous/ComfyUI)在其视频生成模型系列中列出了Wan 2.1和2.2、LTX-Video 2和2.3、HunyuanVideo 1.5以及CogVideoX。其他工具请查看其README或评述中的受支持模型列表;表格没有记录模型支持情况。`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: '视觉与OCR:差异所在',
        items: [
          `**两类工具。** 这一分组把视觉模型(${VISION_MODELS('zh')})与${VISION_APP_N}款分析或整理照片和文件的应用混在一起,因此请在同一类内进行对比。`,
          `**读取图像中的文字。** ${WITH('vision-ocr', 'ocr', 'zh')}在文档中说明了读取或识别图像中的文字。`,
          `**单次提示多张图像。** 在文档中说明这一点的工具:${WITH('vision-ocr', 'multiImage', 'zh')}。`,
          `**本地API。** 在文档中说明本地API的工具:${WITH('vision-ocr', 'apiServer', 'zh')}。托管的API不计为本地API。`,
          `**许可证。** ${LIC_N('vision-ocr', 'AGPL-3.0')}款为AGPL-3.0,${LIC_N('vision-ocr', 'MIT')}款为MIT,${LIC_N('vision-ocr', 'Apache-2.0')}款为Apache-2.0,${LIC_N('vision-ocr', 'GPL-3.0')}款为GPL-3.0;其余${LIC_OTHER_N('vision-ocr')}款为专有或条款各不相同:${LIC_OTHER('vision-ocr','zh')}。Ollama视觉模型是一组许可证各不相同的模型;Idefics的记录写明Idefics2和Idefics3的模型卡为Apache 2.0,其中Idefics3的骨干模型适用Meta的Llama 3.1条款,因此请阅读每个模型自己的许可证。`,
          `**维护情况。** 下列工具最近一次发布或提交(以较新者为准)比${READ('zh')}早了90天以上:${QUIET('vision-ocr','zh')}。请在依赖之前查看项目页面。`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: '本对比无法告诉你的事',
        items: [
          '它对比的是文档中说明的能力,而不是质量。它无法说明图像看起来效果如何,也无法说明文字读取的准确程度——这需要你用自己的提示词和自己的硬件来验证。',
          '它不包含速度基准测试:PromptQuorum没有对这些工具做过相关测量。',
          '短横线是项目文档中的空白,而不是否定的结论。有些工具可能支持其README中没有提及的功能。',
          `编辑和放大工具(Real-ESRGAN、FunClip)不在此处对比,因为它们可比较的共同点太少。`,
          `工具更新很快。每篇评述都会说明所描述的版本,评述更新时本指南也会随之更新。`,
          '不生成图像的视频工具同样不在此对比之列:[OpenShorts](/zh/power-local-llm/openshorts-review)把长视频剪成带字幕的竖屏片段(默认由Google Gemini挑选片段,本地模型只能替换这一步),[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)负责视频翻译与配音。详见各自的评述。',
          `工具的许可证不等于它所加载的模型文件的许可证。例如,[Stable Diffusion v1-4的模型卡](https://huggingface.co/CompVis/stable-diffusion-v1-4)写明CreativeML OpenRAIL-M许可证,称作者不对你生成的输出主张权利,允许商业使用和再分发,并要求把相同的使用限制传递下去、向你的用户提供许可证副本(于${READ('zh')}读取)。上面的视频模型一节列出了其他例子。以上不构成法律建议。`,
          `“在本地运行”并不意味着每一步都保持离线。“运行方式”一列把${IV_GENERATION}款生成工具中的${HYBRID_N('image-video-generation')}款和${IV_VISION_OCR}款视觉工具中的${HYBRID_N('vision-ocr')}款标为混合,即它们也使用云服务,而且下载工具、模型和更新需要联网。`,
          `表格没有记录工具可以加载哪些模型(例如FLUX或Wan)。请查看各工具的README或评述中的受支持模型列表。`,
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '为什么图像生成与视觉模型要分开对比?',
            a: '它们承担不同的任务,因此大多数属性只在同一类任务内才有意义——局部重绘适用于图像生成,读取图像中的文字适用于视觉模型。放在同一张表里,大多数单元格会是空的或没有意义。',
          },
          {
            q: '对比表中的短横线是什么意思?',
            a: '表示项目自己的文档没有说明该属性,并不表示该功能不存在;请查看该工具的评述或其代码仓库。',
          },
          {
            q: 'Stable Diffusion本身是一款应用吗?',
            a: `Stable Diffusion是一系列图像模型,而不是一款应用。它与各应用一起列出,是因为它有自己的PromptQuorum评述。据各自的README,AUTOMATIC1111是Stable Diffusion的网页界面,Fooocus则构建于Stable Diffusion XL架构之上。`,
          },
          {
            q: '这些工具有推广(联盟)链接吗?',
            a: `本页没有指向所比较工具的联盟链接;本页的横幅是单独的内容。`,
          },
          {
            q: '这份对比多久更新一次?',
            a: '每年更新两次,并且每当所列工具的评述有更新时也会更新,因为表格与这些评述出自同一份数据。',
          },
          {
            q: `哪个本地模型可以把图像变成视频?`,
            a: `PromptQuorum没有测量过视频质量,因此不对模型排名。于${READ('zh')}读取的模型卡写明,Wan2.2(TI2V-5B和I2V-A14B,Apache 2.0)、HunyuanVideo 1.5、LTX-2.3和CogVideoX-5B-I2V支持图生视频。许可证和显存说明见上面的视频模型一节,工具能加载哪些模型则见其README。`,
          },
          {
            q: `本地工具生成的图像和视频可以商用吗?`,
            a: `这取决于你所加载模型的许可证,而不只取决于工具。Stable Diffusion v1-4的模型卡在附带条件的CreativeML OpenRAIL-M下允许商业使用;LTX-2 Community License Agreement要求年收入达到1000万美元以上的实体取得付费的商业使用许可;Tencent Hunyuan Community License称其在欧盟、英国和韩国不授予任何许可,并且还有其他条件。请阅读每个模型的许可证;以上不构成法律建议。`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '各工具的官方README或网站,列在该工具的PromptQuorum评述中(可从对比表链接进入)。',
          '[PromptQuorum本地AI应用目录](/zh/directory)——表格每一行所依据的记录。',
          '[AI工具许可证详解](/zh/power-local-llm/ai-tool-licenses-explained)——上文所列各许可证系列的含义。',
          `于${READ('zh')}读取的模型卡:[Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B)、[Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B)、[HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5)、[LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3)、[CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V)和[Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4)。`,
          `于${READ('zh')}读取的许可证文件:[Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE)和[LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)。`,
          `于${READ('zh')}读取的README:[ComfyUI](https://github.com/comfyanonymous/ComfyUI)、[ComfyUI前端](https://github.com/Comfy-Org/ComfyUI_frontend)、[Fooocus](https://github.com/lllyasviel/Fooocus)、[AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui)和[Draw Things社区仓库](https://github.com/drawthingsai/draw-things-community)。`,
          `于${READ('zh')}读取维护说明中最近更新日期的页面:${QUIET_SOURCES('zh')}。`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          `[本地软件目录](/zh/directory)——浏览全部${TOTAL_APP_COUNT}款本地AI应用并按类别筛选。`,
          '[本地语音与语音工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)——对文本转语音、语音转文本和语音代理进行的同类对比。',
          '[AI工具许可证详解](/zh/power-local-llm/ai-tool-licenses-explained)——如何理解MIT、GPL、AGPL、Apache和OpenRAIL许可证。',
          `[Invideo与本地AI视频](/zh/power-local-llm/local-ai-video-generation-vs-cloud)——Wan 2.2、LTX-2和HunyuanVideo等本地视频模型与云端视频服务的对比。`,
          `[本地 AI 照片库对比：类型、人脸搜索与平台的区别](/zh/power-local-llm/local-ai-photo-libraries-compared)——针对整理和搜索照片的应用所做的同类对比。`,
          `[本地 AI 字幕与配音应用对比：类型、运行位置与许可证的区别](/zh/power-local-llm/local-ai-subtitles-dubbing-compared)——针对视频字幕和配音应用所做的同类对比。`,
          `[本地 AI 图像生成应用推荐 8 款：适合 Windows、Mac 和 Linux](/zh/power-local-llm/best-local-image-generation-apps)——一份单独的清单，针对本地图像生成给出独立推荐。`,
          `[本地 AI 照片编辑与画质放大应用推荐 8 款：适合 PC 和 Mac](/zh/power-local-llm/best-local-photo-editing-upscaling-apps)——一份单独的清单，针对照片编辑与画质放大给出独立推荐。`,
          `[最佳本地AI照片库应用：8款整理与搜索照片的工具推荐](/zh/power-local-llm/best-local-ai-photo-libraries)——一份单独的清单，针对照片整理与搜索给出独立推荐。`,
          `[本地 AI 视频生成应用推荐：Windows、Mac 和 Linux 的 8 个选择](/zh/power-local-llm/best-local-video-generation-apps)——一份单独的清单，针对本地视频生成给出独立推荐。`,
          `[最佳本地 AI 视频剪辑应用：8款剪辑、字幕与画质放大工具推荐](/zh/power-local-llm/best-local-ai-video-editing-apps)——一份单独的清单，针对本地AI视频剪辑给出独立推荐。`,
          `[最佳本地字幕与配音应用：8款视频字幕生成与翻译配音工具推荐](/zh/power-local-llm/best-local-subtitle-dubbing-apps)——一份单独的清单，针对字幕与配音给出独立推荐。`,
          `[本地 OCR 应用推荐：8 款适合扫描件、截图和 PDF 的选择](/zh/power-local-llm/best-local-ocr-apps)——一份单独的清单，针对扫描件、截图和PDF转文字给出独立推荐。`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '本地图像、视频与视觉工具对比(2026):生成、视觉与OCR',
      description:
        `并排对比${IV_TOTAL}款本地图像工具:图像与视频生成,以及视觉与OCR模型,均来自项目官方文档。`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'zh',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '正在选择本地图像和视觉工具的创作者与开发者' },
      about: [
        { '@type': 'Thing', name: '图像生成' },
        { '@type': 'Thing', name: '视频生成' },
        { '@type': 'Thing', name: '视觉模型' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: '本地图像、视频与视觉工具对比(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  pt: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: 'Ferramentas locais de imagem, vídeo e visão comparadas (2026): geração, visão e OCR',
    seoTitle: 'Ferramentas locais de imagem, vídeo e visão 2026',
    intro:
      `As ferramentas locais de imagem fazem dois trabalhos diferentes — gerar imagens e vídeo a partir de um prompt e entender as imagens que você fornece — e nenhuma lista única de recursos compara os dois de forma justa. Este guia compara ${IV_TOTAL} ferramentas gratuitas e pagas que podem rodar no seu próprio hardware, um trabalho de cada vez, com uma tabela comparativa gerada a partir dos mesmos dados da análise de cada ferramenta no PromptQuorum, de modo que a tabela e as análises partem dos mesmos registros. A coluna “Execução” marca como híbridas as ferramentas que também usam serviços na nuvem.`,
    metaDescription:
      `${IV_TOTAL} ferramentas locais de imagem comparadas: geração de imagem e vídeo (ComfyUI, Fooocus, Draw Things) ou visão, OCR e fotos. Licenças, plataformas, vídeo.`,
    twitterDescription:
      'Ferramentas locais de imagem, vídeo e visão comparadas por tarefa — licenças, plataformas, inpainting, extensões, fluxos em nós, API local, OCR — segundo a documentação oficial.',
    audience:
      'Criadores, desenvolvedores e usuários preocupados com privacidade que escolhem uma ferramenta local (capaz de funcionar offline) de geração de imagem ou vídeo, ou um modelo local de visão e OCR, e querem as diferenças organizadas por tarefa, não em uma lista misturada.',
    readTime: '9 min de leitura',
    educationalLevel: 'Intermediate',
    primaryTerm: 'ferramentas locais de imagem comparadas',
    targetKeywords: [
      'comparação de geração de imagens local',
      'comparação stable diffusion webui',
      'comfyui vs automatic1111',
      'melhor gerador de imagens local',
      'comparação de modelos de visão locais',
      'fooocus vs invokeai',
      'modelo local de imagem para vídeo',
      'ferramentas locais de geração de vídeo',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**O PromptQuorum lista ${IV_TOTAL} ferramentas locais de imagem em dois trabalhos comparados separadamente: ${IV_GENERATION} de geração de imagem e vídeo e ${IV_VISION_OCR} de visão, OCR e bibliotecas de fotos (${BOTH('pt')} está nos dois).** Compare dentro de um trabalho com a tabela e leia a análise antes de instalar.`,
    quickAnswerTop: {
      en: {
        question: 'Qual ferramenta local de imagem devo usar?',
        answer:
          'Depende da tarefa, então compare dentro de um trabalho de cada vez. Escolha pela restrição que mais importa — licença, plataforma, inpainting, extensões, um editor de fluxo em nós, uma API local, operação com pouca VRAM — e use a tabela abaixo, gerada a partir da documentação oficial de cada ferramenta.',
        bullets: [
          `Geração de imagem e vídeo: ${SEG['image-video-generation']} ferramentas comparadas em inpainting, vídeo, fluxos em nós, extensões, modo de pouca VRAM e API.`,
          `Visão, OCR e bibliotecas de fotos: ${SEG['vision-ocr']} ferramentas comparadas em leitura de texto em imagens, várias imagens por prompt e API local.`,
          'Um traço (—) significa que a documentação do projeto não informa isso, não que o recurso não exista.',
        ],
      },
    },
    toc: [
      { label: 'Pontos principais', anchor: 'tldr' },
      { label: 'Como as ferramentas foram comparadas', anchor: 'how-we-compared' },
      { label: 'Tabela comparativa', anchor: 'comparison-table' },
      { label: 'Geração de imagem e vídeo: o que muda', anchor: 'generation-differences' },
      { label: 'Modelos de vídeo: licenças e VRAM segundo os cartões dos modelos', anchor: 'video-models' },
      { label: 'Visão e OCR: o que muda', anchor: 'vision-differences' },
      { label: 'O que esta comparação não pode dizer', anchor: 'limitations' },
      { label: 'Perguntas frequentes', anchor: 'faq' },
      { label: 'Fontes', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `As ferramentas locais de imagem são dois trabalhos diferentes — gerar imagens e vídeo e entender imagens — por isso as ${IV_TOTAL} ferramentas do diretório do PromptQuorum são comparadas dentro de cada trabalho, com uma tabela gerada a partir dos mesmos dados de ferramenta da análise própria de cada uma.`,
          },
          {
            type: 'plain-terms',
            text: 'Algumas ferramentas desenham imagens a partir de um texto, e outras olham uma imagem e respondem perguntas sobre ela. Comparar uma ferramenta de desenho com um modelo que lê imagens em "inpainting" não faz sentido, então este guia compara itens do mesmo tipo.',
          },
        ],
        items: [
          `${IV_TOTAL} ferramentas, dois trabalhos: geração de imagem e vídeo (${IV_GENERATION}) e visão, OCR e bibliotecas de fotos (${IV_VISION_OCR}); ${BOTH('pt')} aparece nos dois.`,
          `A tabela é gerada a partir do registro de cada ferramenta, cujos valores foram lidos no README ou no site oficial; um traço significa “não informado na documentação”, nunca “não”.`,
          `Licenças das ${IV_GENERATION} ferramentas de geração: ${LIC_N('image-video-generation', 'AGPL-3.0')} AGPL-3.0, ${LIC_N('image-video-generation', 'GPL-3.0')} GPL-3.0, ${LIC_N('image-video-generation', 'Apache-2.0')} Apache-2.0, ${LIC_N('image-video-generation', 'MIT')} MIT e ${LIC_OTHER_N('image-video-generation')} proprietárias, personalizadas, de código disponível, OpenRAIL ou não informadas. Os arquivos de modelo têm licenças próprias, que podem ser diferentes da licença da ferramenta.`,
          `Cada nome de ferramenta na tabela leva à sua própria análise no PromptQuorum, onde estão os passos de instalação e os limites.`,
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'Como as ferramentas foram comparadas',
        content: [
          'Os fatos de cada ferramenta — preço, licença, plataformas, requisitos de hardware e atributos específicos da categoria — são armazenados uma única vez, no registro da ferramenta no diretório. A tabela comparativa abaixo é gerada a partir desses registros, e a análise da própria ferramenta usa o mesmo registro, de modo que os dois partem dos mesmos valores.',
          `Os atributos específicos da categoria (por exemplo, inpainting ou suporte a extensões) foram tirados do README ou do site oficial de cada projeto e só são registrados quando a documentação os informa. Quando a documentação é omissa, a tabela mostra um traço em vez de adivinhar; quando uma afirmação vem com ressalvas (experimental, dependente de um fork ou um serviço hospedado e não um recurso local), o atributo fica fora da tabela e é tratado na análise da ferramenta.`,
          'Apenas ferramentas com análise própria no PromptQuorum estão na tabela. A comparação lista ferramentas que rodam no seu próprio hardware; ela não faz ranking, porque a escolha certa depende da sua restrição.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'Tabela comparativa',
        content: 'Escolha um trabalho abaixo e leia a linha de ponta a ponta. Clique no nome de uma ferramenta para abrir a análise completa no PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: 'Geração de imagem e vídeo: o que muda',
        items: [
          `**Estilo de fluxo de trabalho.** ${WITH('image-video-generation', 'nodeWorkflow', 'pt')} documentam fluxos baseados em nós ou grafos. A documentação das outras ferramentas não descreve um editor de nós.`,
          `**Extensões e plugins.** ${WITH('image-video-generation', 'extensions', 'pt')} documentam um sistema de extensões ou plugins.`,
          `**Vídeo.** ${WITH('image-video-generation', 'videoGeneration', 'pt')} documentam a geração de vídeo ou animação. Os registros não dizem se uma ferramenta anima uma imagem estática, um prompt de texto ou ambos; consulte a análise da ferramenta. O README do [InvokeAI](/pt/power-local-llm/invokeai-review) diz que ele gera imagens e vídeo (lido em ${READ('pt')}); o registro dele ainda não marca vídeo, por isso a tabela mostra um traço.`,
          `**Inpainting.** ${WITH('image-video-generation', 'inpainting', 'pt')} documentam inpainting.`,
          `**Operação com pouca VRAM.** ${WITH('image-video-generation', 'lowVram', 'pt')} documentam um modo de pouca VRAM ou um requisito declarado de VRAM pequena; para as demais, consulte a análise, pois o requisito depende do modelo que você carrega.`,
          `**API local.** ${WITH('image-video-generation', 'apiServer', 'pt')} documentam uma API que outros apps podem chamar.`,
          `**Idioma da interface.** Segundo o [README do frontend do ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend), a interface pode ser trocada em Comfy > Locale > Language para um dos 14 idiomas compatíveis, entre eles japonês, coreano, francês, espanhol, árabe e português do Brasil (lido em ${READ('pt')}). A tabela não registra os idiomas de interface das outras ferramentas.`,
          `**Licença.** ${GEN('AGPL-3.0','pt')} são AGPL-3.0; ${GEN('GPL-3.0','pt')} são GPL-3.0; ${GEN('Apache-2.0','pt')} são Apache-2.0; ${GEN('MIT','pt')} são MIT. As outras ${LIC_OTHER_N('image-video-generation')} ferramentas informam condições proprietárias, personalizadas, de código disponível ou OpenRAIL, ou não informam licença: ${LIC_OTHER('image-video-generation','pt')}. Licenças copyleft impõem condições à distribuição de versões modificadas — veja [Licenças de ferramentas de IA explicadas](/pt/power-local-llm/ai-tool-licenses-explained). O registro do Draw Things lista o app como de código fechado; o [README do repositório da comunidade do Draw Things](https://github.com/drawthingsai/draw-things-community) diz que o app é gerenciado em um repositório privado e que o repositório da comunidade contém o código público que o faz funcionar, e o GitHub lista esse repositório como GPL-3.0 (lido em ${READ('pt')}).`,
          `**Preço.** ${FACTS['image-video-generation'].price.free} das ${IV_GENERATION} ferramentas são gratuitas, ${FACTS['image-video-generation'].price.freemium} são freemium (${PRICED('image-video-generation', 'Freemium', 'pt')}) e ${FACTS['image-video-generation'].price.paid} são pagas (${PRICED('image-video-generation', 'Paid', 'pt')}). O que a parte paga de uma ferramenta freemium cobre varia, então leia a análise dela.`,
          `**Manutenção.** O PromptQuorum leu as páginas listadas em Fontes em ${READ('pt')}. O último lançamento ou commit (o que for mais recente) destas ferramentas é anterior em mais de 90 dias a essa data: ${QUIET('image-video-generation','pt')}. Trate-as como possivelmente sem manutenção e confira a página do projeto antes de depender delas. Segundo o [README do Fooocus](https://github.com/lllyasviel/Fooocus), o projeto está em suporte de longo prazo limitado («limited long-term support»), apenas com correções de bugs.`,
          `**Geração 3D.** O [Modly](/pt/power-local-llm/modly-review) gera malhas 3D a partir de uma imagem ou de um prompt de texto com modelos que rodam na sua própria GPU e exporta GLB, OBJ, STL e PLY. A documentação diz que uma GPU NVIDIA é necessária. O Modly é a única ferramenta desta comparação feita principalmente para 3D, por isso não há segmento de comparação 3D; o [README do ComfyUI](https://github.com/comfyanonymous/ComfyUI) também lista modelos 3D entre o que ele gera (lido em ${READ('pt')}). O PromptQuorum não testou o Modly.`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: 'Modelos de vídeo: licenças e VRAM segundo os cartões dos modelos',
        content: `As ferramentas acima carregam modelos, e a licença e as notas de hardware do próprio modelo determinam o que você pode fazer e de que GPU precisa. Os fatos abaixo foram lidos em ${READ('pt')} nos cartões dos modelos e nos arquivos de licença linkados aqui. O PromptQuorum não executou esses modelos, e isto não é aconselhamento jurídico.`,
        items: [
          `**Wan2.2 (Alibaba, Wan-AI).** O [cartão do TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) informa texto para vídeo e imagem para vídeo em 720P e 24 fps em uma única GPU de consumo, como uma RTX 4090, mostra um comando que roda em uma GPU com pelo menos 24 GB de VRAM e cita a licença Apache 2.0. O [cartão do I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) diz que o comando dele exige uma GPU com pelo menos 80 GB de VRAM e também cita a Apache 2.0.`,
          `**HunyuanVideo 1.5 (Tencent).** O [cartão do modelo](https://huggingface.co/tencent/HunyuanVideo-1.5) informa um mínimo de 14 GB de memória de GPU com o offload do modelo ativado. A [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) diz que não concede licença na União Europeia, no Reino Unido e na Coreia do Sul (o uso nesses locais não é licenciado, segundo o texto) e tem outras condições; leia-a antes de usar.`,
          `**LTX-2.3 (Lightricks).** O [cartão do modelo](https://huggingface.co/Lightricks/LTX-2.3) lista imagem para vídeo entre suas tarefas e aponta para a LTX-2 Community License Agreement, datada de 5 de janeiro de 2026. Segundo o [arquivo de licença](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2), entidades com receita anual de pelo menos 10 milhões de dólares americanos precisam obter uma licença paga de uso comercial.`,
          `**CogVideoX-5B-I2V (THUDM).** O [cartão do modelo](https://huggingface.co/THUDM/CogVideoX-5b-I2V) cita o arquivo CogVideoX LICENSE do repositório em vez de uma licença padrão; as condições estão nesse arquivo.`,
          `**Quais ferramentas os executam.** O [README do ComfyUI](https://github.com/comfyanonymous/ComfyUI) lista Wan 2.1 e 2.2, LTX-Video 2 e 2.3, HunyuanVideo 1.5 e CogVideoX entre suas famílias de modelos de geração de vídeo. Para outras ferramentas, consulte a lista de modelos compatíveis no README ou na análise delas; a tabela não registra o suporte a modelos.`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: 'Visão e OCR: o que muda',
        items: [
          `**Dois tipos de ferramenta.** Esta aba mistura modelos de visão (${VISION_MODELS('pt')}) com ${VISION_APP_N} apps que analisam ou organizam fotos e arquivos, então compare dentro de um mesmo tipo.`,
          `**Leitura de texto em imagens.** ${WITH('vision-ocr', 'ocr', 'pt')} documentam a leitura ou o reconhecimento de texto em imagens.`,
          `**Várias imagens por prompt.** Ferramentas que documentam isso: ${WITH('vision-ocr', 'multiImage', 'pt')}.`,
          `**API local.** Ferramentas que documentam uma API local: ${WITH('vision-ocr', 'apiServer', 'pt')}. Uma API hospedada não conta como local.`,
          `**Licença.** ${LIC_N('vision-ocr', 'AGPL-3.0')} são AGPL-3.0, ${LIC_N('vision-ocr', 'MIT')} MIT, ${LIC_N('vision-ocr', 'Apache-2.0')} Apache-2.0 e ${LIC_N('vision-ocr', 'GPL-3.0')} GPL-3.0; as outras ${LIC_OTHER_N('vision-ocr')} são proprietárias ou informam condições variadas: ${LIC_OTHER('vision-ocr','pt')}. Os modelos de visão do Ollama são um conjunto de modelos com licenças variadas, e o registro do Idefics lista Apache 2.0 para os cartões do Idefics2 e do Idefics3, com a base do Idefics3 sob os termos do Llama 3.1 da Meta; por isso, leia a licença de cada modelo.`,
          `**Manutenção.** O último lançamento ou commit (o que for mais recente) destas ferramentas é anterior em mais de 90 dias a ${READ('pt')}: ${QUIET('vision-ocr','pt')}. Confira a página do projeto antes de depender delas.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'O que esta comparação não pode dizer',
        items: [
          'Ela compara recursos documentados, não qualidade. Não diz nada sobre a beleza das imagens ou a precisão da leitura de texto — isso exige seus próprios prompts e o seu próprio hardware.',
          'Ela não inclui benchmarks de velocidade: o PromptQuorum não os mediu para essas ferramentas.',
          'Os traços são lacunas na documentação dos projetos, não constatações negativas. Algumas ferramentas podem oferecer um recurso que o README delas não menciona.',
          `Ferramentas de edição e de ampliação (Real-ESRGAN, FunClip) não são comparadas aqui porque têm pouco em comum para comparar.`,
          `As ferramentas mudam rápido. A análise de cada ferramenta informa a versão que descreve, e este guia é atualizado quando uma análise é atualizada.`,
          'Ferramentas de vídeo que não geram imagens também não são comparadas aqui: o [OpenShorts](/pt/power-local-llm/openshorts-review) corta vídeos longos em clipes verticais legendados (o Google Gemini escolhe os momentos por padrão; um modelo local pode substituir apenas essa etapa) e o [pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) traduz e dubla vídeos. Veja as análises de cada um.',
          `A licença de uma ferramenta não é a licença dos arquivos de modelo que ela carrega. Por exemplo, o [cartão do modelo Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4) cita a licença CreativeML OpenRAIL-M, diz que os autores não reivindicam direitos sobre as saídas que você gera, permite uso comercial e redistribuição e exige repassar as mesmas restrições de uso e compartilhar uma cópia da licença com seus usuários (lido em ${READ('pt')}). A seção de modelos de vídeo acima traz outros exemplos. Isto não é aconselhamento jurídico.`,
          `“Roda localmente” não significa que todas as etapas ficam offline. A coluna “Execução” marca ${HYBRID_N('image-video-generation')} das ${IV_GENERATION} ferramentas de geração e ${HYBRID_N('vision-ocr')} das ${IV_VISION_OCR} ferramentas de visão como híbridas, ou seja, elas também usam serviços na nuvem, e baixar ferramentas, modelos e atualizações exige conexão com a internet.`,
          `A tabela não registra quais modelos (por exemplo, FLUX ou Wan) uma ferramenta consegue carregar. Consulte a lista de modelos compatíveis no README ou na análise de cada ferramenta.`,
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Por que geração de imagem e modelos de visão são comparados separadamente?',
            a: 'Eles fazem trabalhos diferentes, então a maioria dos atributos só faz sentido dentro de um deles — inpainting se aplica à geração de imagem, e leitura de texto em imagens se aplica a modelos de visão. Compará-los em uma única tabela deixaria a maioria das células vazia ou sem sentido.',
          },
          {
            q: 'O que significa um traço na tabela comparativa?',
            a: 'Significa que a documentação do próprio projeto não informa esse atributo. Não significa que o recurso não exista; consulte a análise da ferramenta ou o repositório dela.',
          },
          {
            q: 'O Stable Diffusion em si é um app?',
            a: `O Stable Diffusion é uma família de modelos de imagem, não um app. Ele aparece junto com os apps porque tem sua própria análise no PromptQuorum. Segundo os READMEs, o AUTOMATIC1111 é uma interface web para o Stable Diffusion e o Fooocus é construído sobre a arquitetura Stable Diffusion XL.`,
          },
          {
            q: 'Alguma dessas ferramentas tem link de afiliado?',
            a: `Nenhum link de afiliado desta página aponta para as ferramentas comparadas; o banner desta página é separado.`,
          },
          {
            q: 'Com que frequência esta comparação é atualizada?',
            a: 'Ela é atualizada duas vezes por ano e sempre que a análise de uma das ferramentas listadas é atualizada, porque a tabela é gerada a partir dos mesmos dados dessas análises.',
          },
          {
            q: `Qual modelo local consegue transformar uma imagem em vídeo?`,
            a: `O PromptQuorum não mediu a qualidade de vídeo, por isso não classifica os modelos. Os cartões lidos em ${READ('pt')} citam imagem para vídeo para o Wan2.2 (TI2V-5B e I2V-A14B, Apache 2.0), o HunyuanVideo 1.5, o LTX-2.3 e o CogVideoX-5B-I2V. As licenças e as notas de VRAM estão na seção de modelos de vídeo acima, e o README de uma ferramenta lista os modelos que ela consegue carregar.`,
          },
          {
            q: `Posso usar comercialmente imagens e vídeos de uma ferramenta local?`,
            a: `Depende da licença do modelo que você carrega, não só da ferramenta. O cartão do Stable Diffusion v1-4 permite uso comercial sob a CreativeML OpenRAIL-M com condições, a LTX-2 Community License Agreement exige que entidades com receita anual de pelo menos 10 milhões de dólares americanos obtenham uma licença paga de uso comercial, e a Tencent Hunyuan Community License diz que não concede licença na UE, no Reino Unido e na Coreia do Sul e tem outras condições. Leia a licença de cada modelo; isto não é aconselhamento jurídico.`,
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          'O README ou o site oficial de cada ferramenta, listado na análise dessa ferramenta no PromptQuorum (com link na tabela comparativa).',
          '[Diretório de apps de IA local do PromptQuorum](/pt/directory) — o registro a partir do qual cada linha da tabela é gerada.',
          '[Licenças de ferramentas de IA explicadas](/pt/power-local-llm/ai-tool-licenses-explained) — o que significam as famílias de licenças citadas acima.',
          `Cartões de modelo lidos em ${READ('pt')}: [Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B), [HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5), [LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3), [CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V) e [Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4).`,
          `Arquivos de licença lidos em ${READ('pt')}: [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) e [LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).`,
          `READMEs lidos em ${READ('pt')}: [ComfyUI](https://github.com/comfyanonymous/ComfyUI), [frontend do ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend), [Fooocus](https://github.com/lllyasviel/Fooocus), [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) e [repositório da comunidade do Draw Things](https://github.com/drawthingsai/draw-things-community).`,
          `Páginas em que as datas da última atualização das notas de manutenção foram lidas em ${READ('pt')}: ${QUIET_SOURCES('pt')}.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          `[Diretório de software local](/pt/directory) — navegue por todos os ${TOTAL_APP_COUNT} apps de IA local e filtre por categoria.`,
          '[Ferramentas locais de voz e fala comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — a mesma comparação para síntese de voz, transcrição de fala e agentes de voz.',
          '[Licenças de ferramentas de IA explicadas](/pt/power-local-llm/ai-tool-licenses-explained) — como ler as licenças MIT, GPL, AGPL, Apache e OpenRAIL.',
          `[Invideo versus vídeo com IA local](/pt/power-local-llm/local-ai-video-generation-vs-cloud) — como modelos de vídeo locais como Wan 2.2, LTX-2 e HunyuanVideo se comparam a um serviço de vídeo na nuvem.`,
          `[Bibliotecas de fotos com IA local comparadas: tipos, busca e plataformas](/pt/power-local-llm/local-ai-photo-libraries-compared) — a mesma comparação para apps que organizam e buscam suas fotos.`,
          `[Apps de legendas e dublagem com IA local comparados: tipos, plataformas e licenças](/pt/power-local-llm/local-ai-subtitles-dubbing-compared) — a mesma comparação para apps de legendas e dublagem de vídeos.`,
          `[Melhores geradores de imagens com IA local: 8 apps para Windows, Mac e Linux](/pt/power-local-llm/best-local-image-generation-apps) — uma lista à parte com opções próprias para a geração local de imagens.`,
          `[Melhores apps de IA local para editar e ampliar fotos: 8 opções para PC e Mac](/pt/power-local-llm/best-local-photo-editing-upscaling-apps) — uma lista à parte com opções próprias para a edição e ampliação de fotos.`,
          `[Melhores apps de biblioteca de fotos com IA local: 8 opções para organizar e buscar fotos](/pt/power-local-llm/best-local-ai-photo-libraries) — uma lista à parte com opções próprias para organizar e buscar fotos.`,
          `[Melhores apps locais de geração de vídeo com IA: 8 opções para Windows, Mac e Linux](/pt/power-local-llm/best-local-video-generation-apps) — uma lista à parte com opções próprias para a geração local de vídeo.`,
          `[Melhores apps de edição de vídeo com IA local: 8 opções para cortar, legendar e ampliar](/pt/power-local-llm/best-local-ai-video-editing-apps) — uma lista à parte com opções próprias para a edição de vídeo com IA local.`,
          `[Melhores apps locais de legendas e dublagem: 8 opções para traduzir vídeos](/pt/power-local-llm/best-local-subtitle-dubbing-apps) — uma lista à parte com opções próprias para legendas e dublagem.`,
          `[Melhores apps de OCR locais: 8 opções para digitalizações, capturas de tela e PDF](/pt/power-local-llm/best-local-ocr-apps) — uma lista à parte com opções próprias para transformar digitalizações, capturas de tela e PDFs em texto.`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ferramentas locais de imagem, vídeo e visão comparadas (2026): geração, visão e OCR',
      description:
        `Compare ${IV_TOTAL} ferramentas locais de imagem: geração de imagem e vídeo e modelos de visão e OCR, segundo a documentação oficial dos projetos.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'pt-BR',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'Criadores e desenvolvedores que escolhem ferramentas locais de imagem e visão' },
      about: [
        { '@type': 'Thing', name: 'Geração de imagens' },
        { '@type': 'Thing', name: 'Geração de vídeo' },
        { '@type': 'Thing', name: 'Modelos de visão' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Ferramentas locais de imagem, vídeo e visão comparadas (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  ar: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: 'مقارنة أدوات الصور والفيديو والرؤية المحلية (2026): التوليد والرؤية وOCR',
    seoTitle: 'مقارنة أدوات الصور والفيديو والرؤية المحلية 2026',
    intro:
      `تؤدي أدوات الصور المحلية مهمتين مختلفتين — توليد الصور والفيديو من وصف نصي، وفهم الصور التي تعطيها إياها — ولا تكفي قائمة ميزات واحدة لمقارنتها بإنصاف. يقارن هذا الدليل ${IV_TOTAL} أداة مجانية ومدفوعة يمكن أن تعمل على عتادك الخاص، مهمة تلو الأخرى، عبر جدول مقارنة مولَّد من البيانات نفسها التي تعتمد عليها مراجعة PromptQuorum لكل أداة، ولذلك ينطلق الجدول والمراجعات من السجلات نفسها. يضع عمود «التشغيل» علامة «هجين» على الأدوات التي تستخدم أيضًا خدمات سحابية.`,
    metaDescription:
      `قارن ${IV_TOTAL} أداة صور محلية حسب المهمة: توليد الصور والفيديو (ComfyUI وFooocus وDraw Things) أو الرؤية وOCR وتطبيقات الصور. التراخيص والمنصات والفيديو.`,
    twitterDescription:
      'مقارنة أدوات الصور والفيديو والرؤية المحلية حسب المهمة — التراخيص والمنصات والطلاء الداخلي والإضافات وسير العمل بالعُقد وواجهة API المحلية وOCR — من الوثائق الرسمية.',
    audience:
      'المبدعون والمطورون والمستخدمون المهتمون بالخصوصية الذين يختارون أداة محلية (تعمل دون اتصال) لتوليد الصور أو الفيديو، أو نموذج رؤية وOCR محليًا، ويريدون عرض الفروق لكل مهمة على حدة بدل قائمة واحدة مختلطة.',
    readTime: '9 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    primaryTerm: 'مقارنة أدوات الصور المحلية',
    targetKeywords: [
      'مقارنة توليد الصور محليًا',
      'مقارنة stable diffusion webui',
      'comfyui مقابل automatic1111',
      'أفضل مولّد صور محلي',
      'مقارنة نماذج الرؤية المحلية',
      'fooocus مقابل invokeai',
      'نموذج محلي لتحويل الصورة إلى فيديو',
      'أدوات توليد الفيديو محليًا',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**تعرض PromptQuorum ${IV_TOTAL} أداة صور محلية في مهمتين تُقارَنان على حدة: ${IV_GENERATION} لتوليد الصور والفيديو و${IV_VISION_OCR} للرؤية وOCR ومكتبات الصور (${BOTH('ar')} في المهمتين).** قارن ضمن مهمة واحدة باستخدام الجدول، واقرأ مراجعة الأداة قبل تثبيتها.`,
    quickAnswerTop: {
      en: {
        question: 'أي أداة صور محلية ينبغي أن أستخدم؟',
        answer:
          'يعتمد ذلك على المهمة، لذا قارن ضمن مهمة واحدة في كل مرة. اختر بحسب القيد الأهم لك — الرخصة أو المنصة أو الطلاء الداخلي (inpainting) أو الإضافات أو محرر سير العمل بالعُقد أو واجهة API محلية أو التشغيل بذاكرة VRAM منخفضة — واستعن بالجدول أدناه المولَّد من الوثائق الرسمية لكل أداة.',
        bullets: [
          `توليد الصور والفيديو: ${SEG['image-video-generation']} أداة تُقارن من حيث الطلاء الداخلي والفيديو وسير العمل بالعُقد والإضافات ووضع VRAM المنخفض وواجهة API.`,
          `الرؤية وOCR ومكتبات الصور: ${SEG['vision-ocr']} أداة تُقارَن في قراءة النص في الصور وعدة صور في الوصف الواحد وواجهة API محلية.`,
          'الشرطة (—) تعني أن وثائق المشروع لا تذكر ذلك، وليس أن الميزة غير موجودة.',
        ],
      },
    },
    toc: [
      { label: 'النقاط الرئيسية', anchor: 'tldr' },
      { label: 'كيف جرت مقارنة الأدوات', anchor: 'how-we-compared' },
      { label: 'جدول المقارنة', anchor: 'comparison-table' },
      { label: 'توليد الصور والفيديو: ما الذي يختلف', anchor: 'generation-differences' },
      { label: 'نماذج الفيديو: التراخيص وذاكرة VRAM من بطاقات النماذج', anchor: 'video-models' },
      { label: 'الرؤية وOCR: ما الذي يختلف', anchor: 'vision-differences' },
      { label: 'ما لا تخبرك به هذه المقارنة', anchor: 'limitations' },
      { label: 'الأسئلة الشائعة', anchor: 'faq' },
      { label: 'المصادر', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `أدوات الصور المحلية مهمتان مختلفتان — توليد الصور والفيديو، وفهم الصور — ولذلك تُقارَن الأدوات الـ${IV_TOTAL} في دليل PromptQuorum ضمن كل مهمة على حدة، عبر جدول مولَّد من بيانات الأداة نفسها التي تعتمد عليها مراجعتها.`,
          },
          {
            type: 'plain-terms',
            text: 'بعض الأدوات ترسم صورًا من وصف نصي، وبعضها ينظر إلى صورة ويجيب عن أسئلة حولها. مقارنة أداة رسم بنموذج يقرأ الصور من حيث «الطلاء الداخلي (inpainting)» لا معنى لها، لذلك يقارن هذا الدليل بين أدوات من النوع نفسه.',
          },
        ],
        items: [
          `${IV_TOTAL} أداة ومهمتان: توليد الصور والفيديو (${IV_GENERATION}) والرؤية وOCR ومكتبات الصور (${IV_VISION_OCR})؛ و${BOTH('ar')} يظهر في المهمتين.`,
          `يُولَّد الجدول من سجل كل أداة، وقيم السجل مقروءة من ملف README الرسمي أو موقع الأداة؛ والشرطة تعني «غير مذكور في الوثائق»، وليست «لا» أبدًا.`,
          `تراخيص أدوات التوليد الـ${IV_GENERATION}: ${LIC_N('image-video-generation', 'AGPL-3.0')} بترخيص AGPL-3.0، و${LIC_N('image-video-generation', 'GPL-3.0')} بترخيص GPL-3.0، و${LIC_N('image-video-generation', 'Apache-2.0')} بترخيص Apache-2.0، و${LIC_N('image-video-generation', 'MIT')} بترخيص MIT، و${LIC_OTHER_N('image-video-generation')} بتراخيص مملوكة أو مخصصة أو متاحة المصدر أو OpenRAIL أو غير مذكورة. لملفات النماذج تراخيصها الخاصة التي قد تختلف عن ترخيص الأداة.`,
          `يرتبط اسم كل أداة في الجدول بمراجعتها الخاصة في PromptQuorum، حيث تُغطى خطوات التثبيت والحدود.`,
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: 'كيف جرت مقارنة الأدوات',
        content: [
          'تُخزَّن حقائق كل أداة — السعر والرخصة والمنصات ومتطلبات العتاد والخصائص الخاصة بالفئة — مرة واحدة في سجل الأداة داخل الدليل. يُولَّد جدول المقارنة أدناه من تلك السجلات، وتعتمد مراجعة الأداة نفسها على السجل ذاته، ولذلك ينطلقان من القيم نفسها.',
          `أُخذت الخصائص الخاصة بالفئة (مثل الطلاء الداخلي أو دعم الإضافات) من ملف README الرسمي لكل مشروع أو موقعه، ولا تُسجَّل إلا حيث تذكرها الوثائق. وحيث تصمت الوثائق يعرض الجدول شرطة بدل التخمين؛ وحيث يكون الادعاء مقيّدًا (تجريبيًا، أو معتمدًا على fork، أو خدمة مستضافة وليس ميزة محلية) تُستبعد الخاصية من الجدول وتُعالَج في مراجعة الأداة.`,
          'لا يظهر في الجدول سوى الأدوات التي لها مراجعة خاصة في PromptQuorum. تسرد المقارنة الأدوات التي تعمل على عتادك الخاص ولا ترتّبها، لأن الأداة المناسبة تعتمد على قيدك أنت.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: 'جدول المقارنة',
        content: 'اختر مهمة أدناه، ثم اقرأ عبر الصف. انقر على اسم الأداة لفتح مراجعتها الكاملة في PromptQuorum.',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: 'توليد الصور والفيديو: ما الذي يختلف',
        items: [
          `**أسلوب سير العمل.** توثّق ${WITH('image-video-generation', 'nodeWorkflow', 'ar')} سير عمل قائمًا على العُقد أو المخططات. أما وثائق بقية الأدوات فلا تصف محرر عُقد.`,
          `**الإضافات.** توثّق ${WITH('image-video-generation', 'extensions', 'ar')} نظام إضافات.`,
          `**الفيديو.** توثّق ${WITH('image-video-generation', 'videoGeneration', 'ar')} توليد الفيديو أو الرسوم المتحركة. لا تذكر السجلات ما إذا كانت الأداة تحرّك صورة ثابتة أو وصفًا نصيًا أو كليهما؛ راجع مراجعة الأداة. يذكر ملف README الخاص بأداة [InvokeAI](/ar/power-local-llm/invokeai-review) أنها تولّد الصور والفيديو (قُرئ في ${READ('ar')})؛ ولم يضع سجلها علامة على الفيديو بعد، ولذلك يعرض الجدول شرطة.`,
          `**الطلاء الداخلي (inpainting).** توثّق ${WITH('image-video-generation', 'inpainting', 'ar')} الطلاء الداخلي.`,
          `**التشغيل بذاكرة VRAM منخفضة.** توثّق ${WITH('image-video-generation', 'lowVram', 'ar')} وضعًا لذاكرة VRAM منخفضة أو متطلبًا صغيرًا محددًا لها؛ أما الأدوات الأخرى فراجع مراجعتها، لأن المتطلب يعتمد على النموذج الذي تحمّله.`,
          `**واجهة API محلية.** توثّق ${WITH('image-video-generation', 'apiServer', 'ar')} واجهة API يمكن لتطبيقات أخرى استدعاؤها.`,
          `**لغة الواجهة.** وفق [ملف README لواجهة ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend)، يمكن تبديل لغة الواجهة من Comfy > Locale > Language إلى إحدى 14 لغة مدعومة، منها اليابانية والكورية والفرنسية والإسبانية والعربية والبرتغالية البرازيلية (قُرئ في ${READ('ar')}). لا يسجّل الجدول لغات الواجهة للأدوات الأخرى.`,
          `**الرخصة.** ${GEN('AGPL-3.0','ar')} بترخيص AGPL-3.0؛ و${GEN('GPL-3.0','ar')} بترخيص GPL-3.0؛ و${GEN('Apache-2.0','ar')} بترخيص Apache-2.0؛ و${GEN('MIT','ar')} بترخيص MIT. أما الأدوات الأخرى وعددها ${LIC_OTHER_N('image-video-generation')} فتذكر شروطًا مملوكة أو مخصصة أو متاحة المصدر أو OpenRAIL، أو لا تذكر رخصة: ${LIC_OTHER('image-video-generation','ar')}. تفرض تراخيص copyleft شروطًا على توزيع النسخ المعدّلة — انظر [شرح تراخيص أدوات الذكاء الاصطناعي](/ar/power-local-llm/ai-tool-licenses-explained). يذكر سجل Draw Things أن التطبيق مغلق المصدر؛ ويقول [ملف README لمستودع مجتمع Draw Things](https://github.com/drawthingsai/draw-things-community) إن التطبيق يُدار في مستودع خاص وإن مستودع المجتمع يضم الشيفرة العلنية التي تشغّله، وتُدرج GitHub هذا المستودع بترخيص GPL-3.0 (قُرئ في ${READ('ar')}).`,
          `**السعر.** ${FACTS['image-video-generation'].price.free} من أدوات التوليد الـ${IV_GENERATION} مجانية، و${FACTS['image-video-generation'].price.freemium} بنموذج فريميوم (${PRICED('image-video-generation', 'Freemium', 'ar')})، و${FACTS['image-video-generation'].price.paid} مدفوعة (${PRICED('image-video-generation', 'Paid', 'ar')}). يختلف ما يغطيه الجزء المدفوع في أدوات الفريميوم، فراجع مراجعة كل أداة.`,
          `**الصيانة.** قرأت PromptQuorum الصفحات المدرجة في المصادر في ${READ('ar')}. آخر إصدار أو التزام (أيهما أحدث) لهذه الأدوات يسبق ذلك التاريخ بأكثر من 90 يومًا: ${QUIET('image-video-generation','ar')}. تعامل معها على أنها قد لا تكون مصانة، وراجع صفحة المشروع قبل الاعتماد عليها. يذكر [ملف README لأداة Fooocus](https://github.com/lllyasviel/Fooocus) أن المشروع في دعم طويل الأمد محدود (limited long-term support) بإصلاحات للأخطاء فقط.`,
          `**توليد المجسمات ثلاثية الأبعاد.** [Modly](/ar/power-local-llm/modly-review) يولّد مجسمات (Mesh) ثلاثية الأبعاد من صورة أو وصف نصي بنماذج تعمل على بطاقتك الرسومية، ويصدّر بصيغ GLB وOBJ وSTL وPLY. تذكر وثائقه أن بطاقة NVIDIA مطلوبة. Modly هي الأداة الوحيدة في هذه المقارنة المبنية أساسًا للأبعاد الثلاثية، لذلك لا توجد فئة مقارنة ثلاثية الأبعاد؛ ويذكر [ملف README لأداة ComfyUI](https://github.com/comfyanonymous/ComfyUI) أيضًا النماذج ثلاثية الأبعاد ضمن ما تولّده (قُرئ في ${READ('ar')}). ولم تختبر PromptQuorum أداة Modly.`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: 'نماذج الفيديو: التراخيص وذاكرة VRAM من بطاقات النماذج',
        content: `تحمّل الأدوات أعلاه نماذج، وترخيص النموذج وملاحظات العتاد الخاصة به هما ما يحدد ما يجوز لك فعله وأي بطاقة رسومية تحتاج. قُرئت المعلومات التالية في ${READ('ar')} من بطاقات النماذج وملفات التراخيص المرتبطة هنا. لم تشغّل PromptQuorum هذه النماذج، وهذا ليس استشارة قانونية.`,
        items: [
          `**Wan2.2 (علي بابا، Wan-AI).** تذكر [بطاقة TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) تحويل النص إلى فيديو والصورة إلى فيديو بدقة 720P و24 إطارًا في الثانية على بطاقة رسومية استهلاكية واحدة مثل RTX 4090، وتعرض أمرًا يعمل على بطاقة بذاكرة VRAM لا تقل عن 24 غيغابايت، وتذكر ترخيص Apache 2.0. وتقول [بطاقة I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) إن أمرها يحتاج بطاقة بذاكرة VRAM لا تقل عن 80 غيغابايت، وتذكر Apache 2.0 أيضًا.`,
          `**HunyuanVideo 1.5 (تينسنت).** تذكر [بطاقة النموذج](https://huggingface.co/tencent/HunyuanVideo-1.5) حدًا أدنى قدره 14 غيغابايت من ذاكرة البطاقة الرسومية مع تفعيل تفريغ النموذج (offloading). وينص [ترخيص Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) على أنه لا يمنح أي ترخيص في الاتحاد الأوروبي والمملكة المتحدة وكوريا الجنوبية (الاستخدام هناك غير مرخَّص بحسب نصه) وله شروط أخرى، فاقرأه قبل الاستخدام.`,
          `**LTX-2.3 (Lightricks).** تذكر [بطاقة النموذج](https://huggingface.co/Lightricks/LTX-2.3) تحويل الصورة إلى فيديو ضمن مهامه، وتربط باتفاقية LTX-2 Community License Agreement المؤرخة في 5 يناير 2026. وبحسب [ملف الترخيص](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) يجب على الجهات التي تبلغ إيراداتها السنوية 10 ملايين دولار أمريكي أو أكثر الحصول على ترخيص مدفوع للاستخدام التجاري.`,
          `**CogVideoX-5B-I2V (THUDM).** تذكر [بطاقة النموذج](https://huggingface.co/THUDM/CogVideoX-5b-I2V) ملف CogVideoX LICENSE في مستودعها بدل ترخيص قياسي، فاقرأ ذلك الملف لمعرفة الشروط.`,
          `**أي الأدوات تشغّلها.** يذكر [ملف README لأداة ComfyUI](https://github.com/comfyanonymous/ComfyUI) نماذج Wan 2.1 و2.2 وLTX-Video 2 و2.3 وHunyuanVideo 1.5 وCogVideoX ضمن عائلات نماذج توليد الفيديو. وبالنسبة إلى الأدوات الأخرى راجع قائمة النماذج المدعومة في README أو مراجعة الأداة؛ ولا يسجّل الجدول دعم النماذج.`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: 'الرؤية وOCR: ما الذي يختلف',
        items: [
          `**نوعان من الأدوات.** يجمع هذا التبويب نماذج رؤية (${VISION_MODELS('ar')}) مع ${VISION_APP_N} تطبيقًا تحلل الصور والملفات أو تنظّمها، لذلك قارن ضمن النوع نفسه.`,
          `**قراءة النص في الصور.** توثّق ${WITH('vision-ocr', 'ocr', 'ar')} قراءة النص في الصور أو التعرف عليه.`,
          `**عدة صور في الوصف النصي الواحد.** الأدوات التي توثّق ذلك: ${WITH('vision-ocr', 'multiImage', 'ar')}.`,
          `**واجهة API محلية.** الأدوات التي توثّق واجهة API محلية: ${WITH('vision-ocr', 'apiServer', 'ar')}. ولا تُحتسب واجهة API المستضافة واجهة محلية.`,
          `**الرخصة.** ${LIC_N('vision-ocr', 'AGPL-3.0')} بترخيص AGPL-3.0، و${LIC_N('vision-ocr', 'MIT')} بترخيص MIT، و${LIC_N('vision-ocr', 'Apache-2.0')} بترخيص Apache-2.0، و${LIC_N('vision-ocr', 'GPL-3.0')} بترخيص GPL-3.0؛ أما الأدوات الأخرى وعددها ${LIC_OTHER_N('vision-ocr')} فمملوكة أو تذكر شروطًا متفاوتة: ${LIC_OTHER('vision-ocr','ar')}. نماذج الرؤية في Ollama مجموعة نماذج تتفاوت تراخيصها، ويذكر سجل Idefics ترخيص Apache 2.0 لبطاقتي Idefics2 وIdefics3 مع خضوع النموذج الأساسي لـIdefics3 لشروط Llama 3.1 من Meta، لذا اقرأ رخصة كل نموذج على حدة.`,
          `**الصيانة.** آخر إصدار أو التزام (أيهما أحدث) لهذه الأدوات يسبق ${READ('ar')} بأكثر من 90 يومًا: ${QUIET('vision-ocr','ar')}. راجع صفحة المشروع قبل الاعتماد عليها.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: 'ما لا تخبرك به هذه المقارنة',
        items: [
          'تقارن القدرات الموثّقة، لا الجودة. ولا تقول شيئًا عن جودة مظهر الصور أو دقة قراءة النص — فهذا يتطلب أوصافك النصية وعتادك الخاص.',
          'لا تتضمن قياسات سرعة: لم تقسها PromptQuorum لهذه الأدوات.',
          'الشرطات فجوات في وثائق المشاريع، وليست نتائج سلبية. قد تدعم بعض الأدوات ميزة لا يذكرها ملف README الخاص بها.',
          'أدوات التحرير والتكبير (Real-ESRGAN وFunClip) غير مقارَنة هنا لأنها تشترك في القليل جدًا فلا تصلح للمقارنة.',
          'تتغير الأدوات بسرعة. تذكر مراجعة كل أداة الإصدار الذي تصفه، ويُحدَّث هذا الدليل عند تحديث مراجعة.',
          'كما لا تُقارَن هنا أدوات الفيديو التي لا تولّد صورًا: يقصّ [OpenShorts](/ar/power-local-llm/openshorts-review) الفيديوهات الطويلة إلى مقاطع رأسية بترجمة مضمّنة (يختار Google Gemini اللحظات افتراضيًا، ويمكن لنموذج محلي استبدال هذه الخطوة فقط)، ويترجم [pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) الفيديو ويدبلجه. راجع مراجعة كل منهما.',
          `ترخيص الأداة ليس ترخيص ملفات النماذج التي تحمّلها. فمثلًا تذكر [بطاقة نموذج Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4) ترخيص CreativeML OpenRAIL-M، وتقول إن المؤلفين لا يدّعون أي حقوق على المخرجات التي تولّدها، وتسمح بالاستخدام التجاري وإعادة التوزيع، وتشترط نقل قيود الاستخدام نفسها ومشاركة نسخة من الترخيص مع مستخدميك (قُرئ في ${READ('ar')}). ويعرض قسم نماذج الفيديو أعلاه أمثلة أخرى. وهذا ليس استشارة قانونية.`,
          `«يعمل محليًا» لا يعني أن كل الخطوات تبقى دون اتصال. يضع عمود «التشغيل» علامة «هجين» على ${HYBRID_N('image-video-generation')} من أدوات التوليد الـ${IV_GENERATION} وعلى ${HYBRID_N('vision-ocr')} من أدوات الرؤية الـ${IV_VISION_OCR}، أي أنها تستخدم أيضًا خدمات سحابية، كما يتطلب تنزيل الأدوات والنماذج والتحديثات اتصالًا بالإنترنت.`,
          'لا يسجّل الجدول النماذج (مثل FLUX أو Wan) التي تستطيع الأداة تحميلها. راجع قائمة النماذج المدعومة في README كل أداة أو في مراجعتها.',
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'لماذا تُقارَن أدوات توليد الصور ونماذج الرؤية على حدة؟',
            a: 'لأنها تؤدي مهام مختلفة، فمعظم الخصائص لا معنى لها إلا ضمن مهمة واحدة — الطلاء الداخلي ينطبق على توليد الصور، وقراءة النص في الصور تنطبق على نماذج الرؤية. ولو جُمعت في جدول واحد لبقيت معظم الخلايا فارغة أو بلا معنى.',
          },
          {
            q: 'ماذا تعني الشرطة في جدول المقارنة؟',
            a: 'تعني أن وثائق المشروع نفسه لا تذكر تلك الخاصية. ولا تعني أن الميزة غير موجودة؛ راجع مراجعة الأداة أو مستودعها.',
          },
          {
            q: 'هل Stable Diffusion نفسه تطبيق؟',
            a: 'Stable Diffusion عائلة نماذج صور وليس تطبيقًا. وهو مدرج إلى جانب التطبيقات لأن له مراجعة خاصة في PromptQuorum. وبحسب ملفات README، فإن AUTOMATIC1111 واجهة ويب لـStable Diffusion، وFooocus مبني على بنية Stable Diffusion XL.',
          },
          {
            q: 'هل لأي من هذه الأدوات رابط أفلييت؟',
            a: 'لا يشير أي رابط أفلييت في هذه الصفحة إلى الأدوات المقارَنة؛ واللافتة في هذه الصفحة أمر منفصل.',
          },
          {
            q: 'كم مرة تُحدَّث هذه المقارنة؟',
            a: 'تُحدَّث مرتين في السنة، وكلما حُدِّثت مراجعة إحدى الأدوات المدرجة، لأن الجدول مولَّد من البيانات نفسها التي تعتمد عليها تلك المراجعات.',
          },
          {
            q: 'أي نموذج محلي يمكنه تحويل صورة إلى فيديو؟',
            a: `لم تقِس PromptQuorum جودة الفيديو، لذلك لا ترتّب النماذج. تذكر بطاقات النماذج المقروءة في ${READ('ar')} تحويل الصورة إلى فيديو لنماذج Wan2.2 (TI2V-5B وI2V-A14B بترخيص Apache 2.0) وHunyuanVideo 1.5 وLTX-2.3 وCogVideoX-5B-I2V. التراخيص وملاحظات VRAM في قسم نماذج الفيديو أعلاه، ويذكر README الأداة النماذج التي تستطيع تحميلها.`,
          },
          {
            q: 'هل يمكنني استخدام الصور والفيديوهات من أداة محلية تجاريًا؟',
            a: 'يعتمد ذلك على ترخيص النموذج الذي تحمّله، وليس على الأداة وحدها. تسمح بطاقة Stable Diffusion v1-4 بالاستخدام التجاري بموجب CreativeML OpenRAIL-M بشروط، وتشترط اتفاقية LTX-2 Community License Agreement على الجهات التي تبلغ إيراداتها السنوية 10 ملايين دولار أمريكي أو أكثر الحصول على ترخيص مدفوع للاستخدام التجاري، وينص ترخيص Tencent Hunyuan Community License على أنه لا يمنح أي ترخيص في الاتحاد الأوروبي والمملكة المتحدة وكوريا الجنوبية وله شروط أخرى. اقرأ ترخيص كل نموذج؛ وهذا ليس استشارة قانونية.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          'ملف README الرسمي أو موقع كل أداة، المدرج في مراجعتها في PromptQuorum (المرتبطة من جدول المقارنة).',
          '[دليل PromptQuorum لتطبيقات الذكاء الاصطناعي المحلية](/ar/directory) — السجل الذي يُولَّد منه كل صف في الجدول.',
          '[شرح تراخيص أدوات الذكاء الاصطناعي](/ar/power-local-llm/ai-tool-licenses-explained) — ما تعنيه عائلات التراخيص المذكورة أعلاه.',
          `بطاقات النماذج المقروءة في ${READ('ar')}: [Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B) و[Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B) و[HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5) و[LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3) و[CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V) و[Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4).`,
          `ملفات التراخيص المقروءة في ${READ('ar')}: [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE) و[LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).`,
          `ملفات README المقروءة في ${READ('ar')}: [ComfyUI](https://github.com/comfyanonymous/ComfyUI) و[واجهة ComfyUI](https://github.com/Comfy-Org/ComfyUI_frontend) و[Fooocus](https://github.com/lllyasviel/Fooocus) و[AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui) و[مستودع مجتمع Draw Things](https://github.com/drawthingsai/draw-things-community).`,
          `الصفحات التي قُرئت منها في ${READ('ar')} تواريخ آخر تحديث الواردة في ملاحظات الصيانة: ${QUIET_SOURCES('ar')}.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          `[دليل البرمجيات المحلية](/ar/directory) — تصفّح ${TOTAL_APP_COUNT} تطبيق ذكاء اصطناعي محلي وصفِّها حسب الفئة.`,
          '[مقارنة أدوات الصوت والكلام المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — المقارنة نفسها لتحويل النص إلى كلام وتحويل الكلام إلى نص والوكلاء الصوتيين.',
          '[شرح تراخيص أدوات الذكاء الاصطناعي](/ar/power-local-llm/ai-tool-licenses-explained) — كيف تقرأ تراخيص MIT وGPL وAGPL وApache وOpenRAIL.',
          '[Invideo مقابل الفيديو المحلي بالذكاء الاصطناعي](/ar/power-local-llm/local-ai-video-generation-vs-cloud) — كيف تقارن نماذج الفيديو المحلية مثل Wan 2.2 وLTX-2 وHunyuanVideo بخدمة فيديو سحابية.',
          `[مقارنة تطبيقات مكتبة الصور بالذكاء الاصطناعي المحلي: الأنواع والبحث والمنصات](/ar/power-local-llm/local-ai-photo-libraries-compared) — المقارنة نفسها لتطبيقات تنظيم الصور والبحث فيها.`,
          `[مقارنة تطبيقات الترجمة النصية والدبلجة بالذكاء الاصطناعي المحلي: الأنواع والمنصات والرخص](/ar/power-local-llm/local-ai-subtitles-dubbing-compared) — المقارنة نفسها لتطبيقات الترجمة النصية والدبلجة في الفيديو.`,
          `[أفضل تطبيقات توليد الصور بالذكاء الاصطناعي المحلي: 8 خيارات لأنظمة Windows وMac وLinux](/ar/power-local-llm/best-local-image-generation-apps) — قائمة منفصلة بخياراتها الخاصة لتوليد الصور محليًا.`,
          `[أفضل تطبيقات تحرير الصور ورفع دقتها بالذكاء الاصطناعي المحلي: 8 خيارات لأجهزة الكمبيوتر وMac](/ar/power-local-llm/best-local-photo-editing-upscaling-apps) — قائمة منفصلة بخياراتها الخاصة لتحرير الصور ورفع دقتها.`,
          `[أفضل تطبيقات مكتبة الصور بالذكاء الاصطناعي المحلي: 8 خيارات لتنظيم الصور والبحث فيها](/ar/power-local-llm/best-local-ai-photo-libraries) — قائمة منفصلة بخياراتها الخاصة لتنظيم الصور والبحث فيها.`,
          `[أفضل تطبيقات توليد الفيديو بالذكاء الاصطناعي المحلي: 8 خيارات لأنظمة Windows وMac وLinux](/ar/power-local-llm/best-local-video-generation-apps) — قائمة منفصلة بخياراتها الخاصة لتوليد الفيديو محليًا.`,
          `[أفضل تطبيقات تحرير الفيديو بالذكاء الاصطناعي المحلي: 8 خيارات للقص والترجمة المصاحبة ورفع الدقة](/ar/power-local-llm/best-local-ai-video-editing-apps) — قائمة منفصلة بخياراتها الخاصة لتحرير الفيديو بالذكاء الاصطناعي المحلي.`,
          `[أفضل تطبيقات الترجمة النصية والدبلجة المحلية: 8 خيارات لترجمة الفيديو على جهازك](/ar/power-local-llm/best-local-subtitle-dubbing-apps) — قائمة منفصلة بخياراتها الخاصة للترجمة النصية والدبلجة.`,
          `[أفضل تطبيقات OCR المحلية: 8 خيارات للمسح الضوئي ولقطات الشاشة وملفات PDF](/ar/power-local-llm/best-local-ocr-apps) — قائمة منفصلة بخياراتها الخاصة لتحويل المسح الضوئي ولقطات الشاشة وملفات PDF إلى نص.`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'مقارنة أدوات الصور والفيديو والرؤية المحلية (2026): التوليد والرؤية وOCR',
      description:
        `قارن ${IV_TOTAL} أداة صور محلية جنبًا إلى جنب: توليد الصور والفيديو، ونماذج الرؤية وOCR، من الوثائق الرسمية للمشاريع.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'ar',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: 'المبدعون والمطورون الذين يختارون أدوات الصور والرؤية المحلية' },
      about: [
        { '@type': 'Thing', name: 'توليد الصور' },
        { '@type': 'Thing', name: 'توليد الفيديو' },
        { '@type': 'Thing', name: 'نماذج الرؤية' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'مقارنة أدوات الصور والفيديو والرؤية المحلية (2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },

  ko: {
    freshness_tier: 'semi_annual',
    affiliateDisclosure: true,
    publishDate: '2026-09-20',
    dateModified: '2026-12-23',
    next_refresh_due: '2027-06-23',
    designSkin: 'hub',
    theme: 'Image & Video Generation',
    title: '로컬 이미지·영상·비전 도구 비교(2026): 생성, 비전, OCR',
    seoTitle: '로컬 이미지 모델·영상 모델·비전 도구 비교 2026',
    intro:
      `로컬 이미지 도구는 프롬프트로 이미지와 영상을 생성하는 일과 사용자가 넣은 이미지를 이해하는 일, 두 가지 서로 다른 작업을 하며, 하나의 기능 목록으로는 이들을 공정하게 비교할 수 없습니다. 이 가이드는 자신의 하드웨어에서 실행될 수 있는 무료 및 유료 도구 ${IV_TOTAL}개를 작업별로 나누어 비교합니다. 비교표는 각 도구의 PromptQuorum 리뷰와 같은 데이터에서 생성되므로 표와 리뷰는 같은 레코드에서 출발합니다. "실행 방식" 열은 클라우드 서비스도 사용하는 도구를 하이브리드로 표시합니다.`,
    metaDescription:
      `로컬 이미지 도구 ${IV_TOTAL}개를 작업별로 비교합니다. 이미지·영상 생성(ComfyUI, Fooocus, Draw Things)과 비전·OCR·사진 앱. 라이선스, 플랫폼, 영상.`,
    twitterDescription:
      '로컬 이미지·영상·비전 도구를 작업별로 비교: 라이선스, 플랫폼, 인페인팅, 확장, 노드 워크플로, 로컬 API, OCR을 공식 문서 기준으로 정리했습니다.',
    audience:
      '로컬(오프라인 가능) 이미지·영상 생성 도구나 로컬 비전·OCR 모델을 고르면서, 하나로 뭉뚱그린 목록이 아니라 작업별로 정리된 차이를 보고 싶은 크리에이터, 개발자, 개인정보를 중시하는 사용자.',
    readTime: '9분 읽기',
    educationalLevel: 'Intermediate',
    primaryTerm: '로컬 이미지 도구 비교',
    targetKeywords: [
      '로컬 이미지 생성 비교',
      'stable diffusion webui 비교',
      'comfyui vs automatic1111',
      '로컬 이미지 생성기 추천',
      '로컬 비전 모델 비교',
      'fooocus vs invokeai',
      '로컬 영상 생성 모델',
      '로컬 llm 이미지 생성',
    ],
    current_models_mentioned: ['Stable Diffusion', 'LLaVA', 'Idefics', 'Wan2.2', 'HunyuanVideo 1.5', 'LTX-2.3', 'CogVideoX'],
    current_hardware_mentioned: ['NVIDIA GPU', 'CPU'],
    leadAnswerBlock:
      `**PromptQuorum은 로컬 이미지 도구 ${IV_TOTAL}개를 따로 비교하는 두 작업으로 나누어 싣습니다. 이미지·영상 생성 ${IV_GENERATION}개, 비전·OCR·사진 라이브러리 ${IV_VISION_OCR}개입니다(양쪽 모두에 포함: ${BOTH('ko')}).** 같은 작업 안에서 아래 표로 비교하고, 설치하기 전에 도구의 리뷰를 읽으십시오.`,
    quickAnswerTop: {
      en: {
        question: '어떤 로컬 이미지 도구를 써야 합니까?',
        answer:
          '작업에 따라 다르므로 한 번에 하나의 작업 안에서 비교하십시오. 라이선스, 플랫폼, 인페인팅, 확장, 노드 워크플로 편집기, 로컬 API, 저VRAM 동작 중 가장 중요한 조건으로 고르고, 각 도구의 공식 문서를 바탕으로 생성한 아래 표를 활용하십시오.',
        bullets: [
          `이미지·영상 생성: 인페인팅, 영상, 노드 워크플로, 확장, 저VRAM 모드, API를 기준으로 도구 ${SEG['image-video-generation']}개를 비교.`,
          `비전·OCR·사진 라이브러리: 이미지 속 텍스트 읽기, 프롬프트당 여러 이미지, 로컬 API를 기준으로 도구 ${SEG['vision-ocr']}개를 비교.`,
          '대시(—)는 프로젝트 문서에 해당 내용이 명시되어 있지 않다는 뜻이며, 기능이 없다는 뜻이 아닙니다.',
        ],
      },
    },
    toc: [
      { label: '핵심 내용', anchor: 'tldr' },
      { label: '도구 비교 방법', anchor: 'how-we-compared' },
      { label: '비교표', anchor: 'comparison-table' },
      { label: '이미지·영상 생성: 무엇이 다른가', anchor: 'generation-differences' },
      { label: '영상 모델: 모델 카드에 적힌 라이선스와 VRAM', anchor: 'video-models' },
      { label: '비전·OCR: 무엇이 다른가', anchor: 'vision-differences' },
      { label: '이 비교가 알려주지 못하는 것', anchor: 'limitations' },
      { label: '자주 묻는 질문', anchor: 'faq' },
      { label: '출처', anchor: 'sources' },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: `로컬 이미지 도구는 이미지·영상을 생성하는 일과 이미지를 이해하는 일이라는 서로 다른 두 작업이므로, PromptQuorum 디렉터리의 도구 ${IV_TOTAL}개는 각 도구의 리뷰와 같은 도구 데이터에서 생성한 표를 사용해 작업별로 비교합니다.`,
          },
          {
            type: 'plain-terms',
            text: '어떤 도구는 텍스트 프롬프트로 그림을 그리고, 어떤 도구는 그림을 보고 그것에 대한 질문에 답합니다. 그림을 그리는 도구와 그림을 읽는 모델을 "인페인팅"으로 비교하는 것은 의미가 없으므로, 이 가이드는 같은 종류끼리 비교합니다.',
          },
        ],
        items: [
          `도구 ${IV_TOTAL}개, 작업 두 가지: 이미지·영상 생성(${IV_GENERATION}개)과 비전·OCR·사진 라이브러리(${IV_VISION_OCR}개). 양쪽 모두에 포함: ${BOTH('ko')}.`,
          `표는 각 도구의 레코드에서 생성되며, 레코드의 값은 공식 README나 사이트에서 읽은 것입니다. 대시는 "문서에 명시되지 않음"을 뜻하며, "아니오"를 뜻하지 않습니다.`,
          `생성 도구 ${IV_GENERATION}개의 라이선스: AGPL-3.0 ${LIC_N('image-video-generation', 'AGPL-3.0')}개, GPL-3.0 ${LIC_N('image-video-generation', 'GPL-3.0')}개, Apache-2.0 ${LIC_N('image-video-generation', 'Apache-2.0')}개, MIT ${LIC_N('image-video-generation', 'MIT')}개, 그 밖에 독점·사용자 정의·소스 공개형·OpenRAIL 또는 미기재 ${LIC_OTHER_N('image-video-generation')}개. 모델 파일에는 고유한 라이선스가 있으며 도구의 라이선스와 다를 수 있습니다.`,
          `표의 모든 도구 이름은 해당 도구의 PromptQuorum 리뷰로 연결되며, 설치 단계와 한계는 그 리뷰에서 다룹니다.`,
        ],
      },
      howWeCompared: {
        id: 'how-we-compared',
        title: '도구 비교 방법',
        content: [
          '각 도구의 사실 정보(가격, 라이선스, 플랫폼, 하드웨어 요구 사항, 카테고리별 속성)는 해당 도구의 디렉터리 레코드에 한 번만 저장됩니다. 아래 비교표는 이 레코드에서 생성되고 도구의 리뷰도 같은 레코드를 바탕으로 작성되므로, 두 곳은 같은 값에서 출발합니다.',
          `카테고리별 속성(예: 인페인팅이나 확장 지원)은 각 프로젝트의 공식 README나 웹사이트에서 가져왔으며, 문서에 명시된 경우에만 기록합니다. 문서에 언급이 없는 경우 표에는 추측하지 않고 대시를 표시하며, 조건이 붙는 주장(실험적 기능, 포크에 의존하는 기능, 로컬 기능이 아닌 호스팅 서비스)은 표에서 제외하고 해당 도구의 리뷰에서 다룹니다.`,
          '자체 PromptQuorum 리뷰가 있는 도구만 표에 포함됩니다. 이 비교는 사용자의 하드웨어에서 실행되는 도구를 나열할 뿐 순위를 매기지 않습니다. 적합한 도구는 사용자의 조건에 따라 달라지기 때문입니다.',
        ],
      },
      comparisonTable: {
        id: 'comparison-table',
        title: '비교표',
        content: '아래에서 작업을 선택한 다음 행을 따라 읽으십시오. 도구 이름을 클릭하면 PromptQuorum 리뷰 전문이 열립니다.',
        component: 'CategoryCompareTable',
      },
      generationDifferences: {
        id: 'generation-differences',
        title: '이미지·영상 생성: 무엇이 다른가',
        items: [
          `**워크플로 방식.** ${WITH('image-video-generation', 'nodeWorkflow', 'ko')}은(는) 노드 기반 또는 그래프 워크플로를 문서화하고 있습니다. 나머지 도구의 문서에는 노드 편집기가 설명되어 있지 않습니다.`,
          `**확장과 플러그인.** ${WITH('image-video-generation', 'extensions', 'ko')}은(는) 확장 또는 플러그인 시스템을 문서화하고 있습니다.`,
          `**영상.** ${WITH('image-video-generation', 'videoGeneration', 'ko')}은(는) 영상 또는 애니메이션 생성을 문서화하고 있습니다. 레코드에는 도구가 정지 이미지, 텍스트 프롬프트, 또는 둘 모두를 움직이는지 나와 있지 않으므로 도구의 리뷰를 확인하십시오. [InvokeAI](/ko/power-local-llm/invokeai-review)의 README는 이미지와 영상을 생성한다고 밝힙니다(${READ('ko')}에 읽음). 다만 이 도구의 레코드에는 아직 영상이 표시되어 있지 않아 표에는 대시가 나타납니다.`,
          `**인페인팅.** ${WITH('image-video-generation', 'inpainting', 'ko')}은(는) 인페인팅을 문서화하고 있습니다.`,
          `**저VRAM 동작.** ${WITH('image-video-generation', 'lowVram', 'ko')}은(는) 저VRAM 모드 또는 명시된 소용량 VRAM 요구 사항을 문서화하고 있습니다. 나머지 도구는 요구 사항이 불러오는 모델에 따라 달라지므로 리뷰를 확인하십시오.`,
          `**로컬 API.** ${WITH('image-video-generation', 'apiServer', 'ko')}은(는) 다른 앱이 호출할 수 있는 API를 문서화하고 있습니다.`,
          `**인터페이스 언어.** [ComfyUI 프런트엔드 README](https://github.com/Comfy-Org/ComfyUI_frontend)에 따르면 Comfy > Locale > Language에서 일본어, 한국어, 프랑스어, 스페인어, 아랍어, 브라질 포르투갈어를 포함한 14개 지원 언어 중 하나로 인터페이스를 바꿀 수 있습니다(${READ('ko')}에 읽음). 표에는 다른 도구의 인터페이스 언어를 기록하지 않았습니다.`,
          `**라이선스.** AGPL-3.0: ${GEN('AGPL-3.0','ko')}. GPL-3.0: ${GEN('GPL-3.0','ko')}. Apache-2.0: ${GEN('Apache-2.0','ko')}. MIT: ${GEN('MIT','ko')}. 나머지 ${LIC_OTHER_N('image-video-generation')}개 도구는 독점, 사용자 정의, 소스 공개형 또는 OpenRAIL 조건을 밝히거나 라이선스를 밝히지 않았습니다: ${LIC_OTHER('image-video-generation','ko')}. 카피레프트 라이선스는 수정본 배포에 조건을 붙입니다. [AI 도구 라이선스 해설](/ko/power-local-llm/ai-tool-licenses-explained)을 참고하십시오. Draw Things 레코드는 이 앱을 폐쇄 소스로 기재하고 있으며, [Draw Things 커뮤니티 저장소 README](https://github.com/drawthingsai/draw-things-community)는 앱이 비공개 저장소에서 관리되고 커뮤니티 저장소에는 앱을 구동하는 공개 코드가 있다고 밝히고, GitHub는 해당 저장소를 GPL-3.0으로 표시합니다(${READ('ko')}에 읽음).`,
          `**가격.** 생성 도구 ${IV_GENERATION}개 중 무료는 ${FACTS['image-video-generation'].price.free}개, 프리미엄(freemium)은 ${FACTS['image-video-generation'].price.freemium}개(${PRICED('image-video-generation', 'Freemium', 'ko')})이고 유료는 ${FACTS['image-video-generation'].price.paid}개(${PRICED('image-video-generation', 'Paid', 'ko')})입니다. 프리미엄 도구의 유료 부분이 무엇을 포함하는지는 서로 다르므로 리뷰를 읽으십시오.`,
          `**유지보수.** PromptQuorum은 출처에 나열한 페이지를 ${READ('ko')}에 읽었습니다. 다음 도구는 마지막 릴리스 또는 커밋(둘 중 더 최근 것)이 그 날짜보다 90일 넘게 앞섭니다: ${QUIET('image-video-generation','ko')}. 유지보수되지 않을 수 있는 것으로 보고, 의존하기 전에 프로젝트 페이지를 확인하십시오. [Fooocus README](https://github.com/lllyasviel/Fooocus)는 이 프로젝트가 버그 수정만 하는 제한적 장기 지원(limited long-term support) 상태라고 밝힙니다.`,
          `**3D 생성.** [Modly](/ko/power-local-llm/modly-review)는 이미지나 텍스트 프롬프트에서 내 GPU에서 실행되는 모델로 3D 메시를 생성하고 GLB, OBJ, STL, PLY로 내보냅니다. 문서에는 NVIDIA GPU가 필요하다고 되어 있습니다. Modly는 이 비교에서 주로 3D를 위해 만들어진 유일한 도구이므로 3D 비교 구간은 없습니다. [ComfyUI README](https://github.com/comfyanonymous/ComfyUI)도 생성할 수 있는 것으로 3D 모델을 나열합니다(${READ('ko')}에 읽음). PromptQuorum은 Modly를 테스트하지 않았습니다.`,
        ],
      },
      videoModels: {
        id: 'video-models',
        title: '영상 모델: 모델 카드에 적힌 라이선스와 VRAM',
        content: `위 도구는 모델을 불러오며, 모델 자체의 라이선스와 하드웨어 안내가 무엇을 할 수 있고 어떤 GPU가 필요한지를 결정합니다. 아래 내용은 여기에 링크한 모델 카드와 라이선스 파일에서 ${READ('ko')}에 읽은 것입니다. PromptQuorum은 이 모델들을 실행해 보지 않았으며, 법률 자문이 아닙니다.`,
        items: [
          `**Wan2.2(알리바바, Wan-AI).** [TI2V-5B 카드](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B)는 RTX 4090 같은 소비자용 GPU 한 장에서 720P, 24fps의 텍스트-영상 및 이미지-영상을 지원한다고 밝히고, VRAM 24GB 이상 GPU에서 실행되는 명령을 보여 주며, Apache 2.0 라이선스를 명시합니다. [I2V-A14B 카드](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B)는 이 모델의 명령에 VRAM 80GB 이상 GPU가 필요하다고 밝히고 역시 Apache 2.0을 명시합니다.`,
          `**HunyuanVideo 1.5(텐센트).** [모델 카드](https://huggingface.co/tencent/HunyuanVideo-1.5)는 모델 오프로딩을 켠 상태에서 최소 GPU 메모리를 14GB로 적고 있습니다. [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE)는 유럽연합, 영국, 대한민국에서는 라이선스를 부여하지 않는다고 적고 있으며(해당 지역에서의 사용은 조문상 허가되지 않음) 그 밖의 조건도 있으므로 사용하기 전에 읽어 보십시오.`,
          `**LTX-2.3(Lightricks).** [모델 카드](https://huggingface.co/Lightricks/LTX-2.3)는 작업 중에 이미지-영상을 나열하고 2026년 1월 5일자 LTX-2 Community License Agreement를 링크합니다. [라이선스 파일](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)에 따르면 연간 매출이 1,000만 미국 달러 이상인 주체는 상업적 사용을 위한 유료 라이선스를 받아야 합니다.`,
          `**CogVideoX-5B-I2V(THUDM).** [모델 카드](https://huggingface.co/THUDM/CogVideoX-5b-I2V)는 표준 라이선스 대신 저장소의 CogVideoX LICENSE 파일을 명시하므로, 조건은 그 파일에서 확인하십시오.`,
          `**어떤 도구가 실행하는가.** [ComfyUI README](https://github.com/comfyanonymous/ComfyUI)는 영상 생성 모델 계열로 Wan 2.1과 2.2, LTX-Video 2와 2.3, HunyuanVideo 1.5, CogVideoX를 나열합니다. 다른 도구는 README나 리뷰의 지원 모델 목록을 확인하십시오. 표에는 모델 지원 여부를 기록하지 않았습니다.`,
        ],
      },
      visionDifferences: {
        id: 'vision-differences',
        title: '비전·OCR: 무엇이 다른가',
        items: [
          `**두 종류의 도구.** 이 탭에는 비전 모델(${VISION_MODELS('ko')})과 사진·파일을 분석하거나 정리하는 앱 ${VISION_APP_N}개가 섞여 있으므로, 같은 종류끼리 비교하십시오.`,
          `**이미지 속 텍스트 읽기.** ${WITH('vision-ocr', 'ocr', 'ko')}은(는) 이미지 속 텍스트를 읽거나 인식하는 기능을 문서화하고 있습니다.`,
          `**프롬프트당 여러 이미지.** 이를 문서화한 도구: ${WITH('vision-ocr', 'multiImage', 'ko')}.`,
          `**로컬 API.** 로컬 API를 문서화한 도구: ${WITH('vision-ocr', 'apiServer', 'ko')}. 호스팅 API는 로컬로 세지 않습니다.`,
          `**라이선스.** AGPL-3.0 ${LIC_N('vision-ocr', 'AGPL-3.0')}개, MIT ${LIC_N('vision-ocr', 'MIT')}개, Apache-2.0 ${LIC_N('vision-ocr', 'Apache-2.0')}개, GPL-3.0 ${LIC_N('vision-ocr', 'GPL-3.0')}개이며, 나머지 ${LIC_OTHER_N('vision-ocr')}개는 독점이거나 조건이 서로 다릅니다: ${LIC_OTHER('vision-ocr','ko')}. Ollama 비전 모델은 라이선스가 서로 다른 모델들의 집합이고, Idefics 레코드는 Idefics2와 Idefics3 카드에 Apache 2.0을, Idefics3의 백본에는 Meta의 Llama 3.1 조건을 기재하고 있으므로 각 모델의 라이선스를 직접 읽으십시오.`,
          `**유지보수.** 다음 도구는 마지막 릴리스 또는 커밋(둘 중 더 최근 것)이 ${READ('ko')}보다 90일 넘게 앞섭니다: ${QUIET('vision-ocr','ko')}. 의존하기 전에 프로젝트 페이지를 확인하십시오.`,
        ],
      },
      limitations: {
        id: 'limitations',
        title: '이 비교가 알려주지 못하는 것',
        items: [
          '이 비교는 품질이 아니라 문서화된 기능을 비교합니다. 이미지가 얼마나 좋아 보이는지, 텍스트 읽기가 얼마나 정확한지는 알려주지 않으며, 그것은 사용자의 프롬프트와 하드웨어로 직접 확인해야 합니다.',
          '속도 벤치마크는 포함하지 않습니다. PromptQuorum은 이 도구들의 속도를 측정하지 않았습니다.',
          '대시는 프로젝트 문서의 공백이지 부정적인 판정이 아닙니다. README에 언급되지 않았더라도 해당 기능을 지원하는 도구가 있을 수 있습니다.',
          '편집·업스케일링 도구(Real-ESRGAN, FunClip)는 공통점이 너무 적어 비교할 수 없으므로 여기서 비교하지 않습니다.',
          '도구는 빠르게 바뀝니다. 각 도구의 리뷰에는 설명 대상 버전이 명시되어 있으며, 이 가이드는 리뷰가 갱신될 때 함께 갱신됩니다.',
          '이미지를 생성하지 않는 영상 도구도 여기서는 비교하지 않습니다. [OpenShorts](/ko/power-local-llm/openshorts-review)는 긴 영상을 자막이 들어간 세로 클립으로 잘라 내며(기본적으로 Google Gemini가 장면을 고르고, 로컬 모델은 그 단계만 대체할 수 있습니다), [pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)는 영상을 번역하고 더빙합니다. 각 리뷰를 참고하십시오.',
          `도구의 라이선스는 그 도구가 불러오는 모델 파일의 라이선스와 다릅니다. 예를 들어 [Stable Diffusion v1-4 모델 카드](https://huggingface.co/CompVis/stable-diffusion-v1-4)는 CreativeML OpenRAIL-M 라이선스를 명시하고, 작성자가 생성한 출력물에 대한 권리를 주장하지 않는다고 밝히며, 상업적 사용과 재배포를 허용하되 같은 사용 제한을 이어서 적용하고 사용자에게 라이선스 사본을 공유할 것을 요구합니다(${READ('ko')}에 읽음). 위의 영상 모델 섹션에 다른 예가 있습니다. 법률 자문이 아닙니다.`,
          `"로컬에서 실행"이 모든 단계가 오프라인으로 유지된다는 뜻은 아닙니다. "실행 방식" 열은 생성 도구 ${IV_GENERATION}개 중 ${HYBRID_N('image-video-generation')}개와 비전 도구 ${IV_VISION_OCR}개 중 ${HYBRID_N('vision-ocr')}개를 하이브리드(클라우드 서비스도 사용)로 표시하며, 도구·모델·업데이트를 내려받으려면 인터넷 연결이 필요합니다.`,
          '표에는 도구가 불러올 수 있는 모델(예: FLUX, Wan)을 기록하지 않았습니다. 각 도구의 README나 리뷰에서 지원 모델 목록을 확인하십시오.',
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '이미지 생성 도구와 비전 모델을 따로 비교하는 이유는 무엇입니까?',
            a: '두 도구는 서로 다른 작업을 하므로 대부분의 속성은 한 작업 안에서만 의미가 있습니다. 인페인팅은 이미지 생성에, 이미지 속 텍스트 읽기는 비전 모델에 해당합니다. 하나의 표에 합치면 대부분의 칸이 비거나 의미가 없어집니다.',
          },
          {
            q: '비교표의 대시는 무슨 뜻입니까?',
            a: '프로젝트 자체 문서에 해당 속성이 명시되어 있지 않다는 뜻입니다. 기능이 없다는 뜻이 아니므로, 도구의 리뷰나 저장소를 확인하십시오.',
          },
          {
            q: 'Stable Diffusion 자체도 앱입니까?',
            a: 'Stable Diffusion은 앱이 아니라 이미지 모델 계열입니다. 자체 PromptQuorum 리뷰가 있어서 앱과 함께 나열했습니다. 각 README에 따르면 AUTOMATIC1111은 Stable Diffusion용 웹 인터페이스이며 Fooocus는 Stable Diffusion XL 아키텍처를 기반으로 만들어졌습니다.',
          },
          {
            q: '이 도구들 중에 제휴(어필리에이트) 링크가 있습니까?',
            a: '이 페이지에는 비교 대상 도구로 연결되는 제휴 링크가 없으며, 이 페이지의 배너는 별개입니다.',
          },
          {
            q: '이 비교는 얼마나 자주 갱신됩니까?',
            a: '연 2회 갱신하며, 표가 각 리뷰와 같은 데이터에서 생성되므로 나열된 도구의 리뷰가 갱신될 때마다 함께 갱신합니다.',
          },
          {
            q: '이미지를 영상으로 바꿀 수 있는 로컬 모델은 무엇입니까?',
            a: `PromptQuorum은 영상 품질을 측정하지 않았으므로 모델 순위를 매기지 않습니다. ${READ('ko')}에 읽은 모델 카드는 Wan2.2(TI2V-5B와 I2V-A14B, Apache 2.0), HunyuanVideo 1.5, LTX-2.3, CogVideoX-5B-I2V에 대해 이미지-영상을 명시합니다. 라이선스와 VRAM 안내는 위의 영상 모델 섹션에 있으며, 도구가 불러올 수 있는 모델은 해당 README에 나와 있습니다.`,
          },
          {
            q: '로컬 도구로 만든 이미지와 영상을 상업적으로 사용할 수 있습니까?',
            a: '도구뿐 아니라 불러오는 모델의 라이선스에 따라 다릅니다. Stable Diffusion v1-4 카드는 조건을 달아 CreativeML OpenRAIL-M에 따른 상업적 사용을 허용하고, LTX-2 Community License Agreement는 연간 매출이 1,000만 미국 달러 이상인 주체에 상업적 사용을 위한 유료 라이선스를 요구하며, Tencent Hunyuan Community License는 EU, 영국, 대한민국에서는 라이선스를 부여하지 않는다고 밝히며 그 밖의 조건도 있습니다. 각 모델의 라이선스를 읽으십시오. 법률 자문이 아닙니다.',
          },
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '각 도구의 공식 README 또는 웹사이트. 해당 도구의 PromptQuorum 리뷰(비교표에서 연결)에 명시되어 있습니다.',
          '[PromptQuorum 로컬 AI 앱 디렉터리](/ko/directory) — 표의 각 행이 생성되는 바탕이 되는 레코드.',
          '[AI 도구 라이선스 해설](/ko/power-local-llm/ai-tool-licenses-explained) — 위에서 언급한 라이선스 계열의 의미.',
          `${READ('ko')}에 읽은 모델 카드: [Wan2.2-TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [Wan2.2-I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B), [HunyuanVideo-1.5](https://huggingface.co/tencent/HunyuanVideo-1.5), [LTX-2.3](https://huggingface.co/Lightricks/LTX-2.3), [CogVideoX-5b-I2V](https://huggingface.co/THUDM/CogVideoX-5b-I2V), [Stable Diffusion v1-4](https://huggingface.co/CompVis/stable-diffusion-v1-4).`,
          `${READ('ko')}에 읽은 라이선스 파일: [Tencent Hunyuan Community License](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE), [LTX-2 Community License Agreement](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2).`,
          `${READ('ko')}에 읽은 README: [ComfyUI](https://github.com/comfyanonymous/ComfyUI), [ComfyUI 프런트엔드](https://github.com/Comfy-Org/ComfyUI_frontend), [Fooocus](https://github.com/lllyasviel/Fooocus), [AUTOMATIC1111](https://github.com/AUTOMATIC1111/stable-diffusion-webui), [Draw Things 커뮤니티 저장소](https://github.com/drawthingsai/draw-things-community).`,
          `유지보수 안내의 마지막 업데이트 날짜를 ${READ('ko')}에 읽은 페이지: ${QUIET_SOURCES('ko')}.`,
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          `[로컬 소프트웨어 디렉터리](/ko/directory) — ${TOTAL_APP_COUNT}개의 로컬 AI 앱을 둘러보고 카테고리별로 필터링합니다.`,
          '[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 합성, 음성 인식, 음성 에이전트에 대한 같은 비교.',
          '[AI 도구 라이선스 해설](/ko/power-local-llm/ai-tool-licenses-explained) — MIT, GPL, AGPL, Apache, OpenRAIL 라이선스를 읽는 방법.',
          '[Invideo 대 로컬 AI 영상](/ko/power-local-llm/local-ai-video-generation-vs-cloud) — Wan 2.2, LTX-2, HunyuanVideo 같은 로컬 영상 모델을 클라우드 영상 서비스와 비교합니다.',
          `[로컬 AI 사진 관리 앱 비교: 종류, 얼굴 검색, 플랫폼](/ko/power-local-llm/local-ai-photo-libraries-compared) — 사진을 정리하고 검색하는 앱에 대한 같은 비교.`,
          `[로컬 AI 자막·더빙 앱 비교: 종류, 실행 위치, 라이선스](/ko/power-local-llm/local-ai-subtitles-dubbing-compared) — 영상 자막과 더빙 앱에 대한 같은 비교.`,
          `[로컬 AI 이미지 생성 앱 추천 8선: Windows, Mac, Linux용](/ko/power-local-llm/best-local-image-generation-apps) — 로컬 이미지 생성을 위한 자체 추천이 담긴 별도 목록.`,
          `[로컬 AI 사진 편집·업스케일링 앱 추천 8선: PC·Mac용](/ko/power-local-llm/best-local-photo-editing-upscaling-apps) — 사진 편집·업스케일링을 위한 자체 추천이 담긴 별도 목록.`,
          `[로컬 AI 사진 관리 앱 추천: 사진 정리·검색 8선](/ko/power-local-llm/best-local-ai-photo-libraries) — 사진 정리·검색을 위한 자체 추천이 담긴 별도 목록.`,
          `[로컬 AI 영상 생성 앱 추천 8선: Windows, Mac, Linux용](/ko/power-local-llm/best-local-video-generation-apps) — 로컬 영상 생성을 위한 자체 추천이 담긴 별도 목록.`,
          `[로컬 AI 동영상 편집 앱 추천 8선: 컷 편집·자막·업스케일](/ko/power-local-llm/best-local-ai-video-editing-apps) — 로컬 AI 영상 편집을 위한 자체 추천이 담긴 별도 목록.`,
          `[로컬 자막·더빙 앱 추천: 내 컴퓨터에서 영상 자막과 번역 더빙 8선](/ko/power-local-llm/best-local-subtitle-dubbing-apps) — 자막·더빙을 위한 자체 추천이 담긴 별도 목록.`,
          `[로컬 OCR 앱 추천 8선: 스캔, 스크린샷, PDF용](/ko/power-local-llm/best-local-ocr-apps) — 스캔·스크린샷·PDF의 텍스트 변환을 위한 자체 추천이 담긴 별도 목록.`,
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: '로컬 이미지·영상·비전 도구 비교(2026): 생성, 비전, OCR',
      description:
        `로컬 이미지 도구 ${IV_TOTAL}개를 나란히 비교합니다: 이미지·영상 생성과 비전·OCR 모델을 프로젝트 공식 문서 기준으로 정리했습니다.`,
      url: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
      inLanguage: 'ko',
      datePublished: '2026-09-20',
      dateModified: '2026-12-23',
      author: { '@type': 'Person', name: 'Hans Kuepper', sameAs: 'https://www.linkedin.com/in/hanskuepper/' },
      publisher: { '@type': 'Organization', name: 'PromptQuorum', url: 'https://www.promptquorum.com' },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Intermediate',
      audience: { '@type': 'Audience', audienceType: '로컬 이미지·비전 도구를 고르는 크리에이터와 개발자' },
      about: [
        { '@type': 'Thing', name: '이미지 생성' },
        { '@type': 'Thing', name: '영상 생성' },
        { '@type': 'Thing', name: '비전 모델' },
      ],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared' },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.promptquorum.com' },
        { '@type': 'ListItem', position: 2, name: 'Power Local LLM', item: 'https://www.promptquorum.com/power-local-llm' },
        {
          '@type': 'ListItem',
          position: 3,
          name: '로컬 이미지·영상·비전 도구 비교(2026)',
          item: 'https://www.promptquorum.com/power-local-llm/local-llm-images-video-compared',
        },
      ],
    },
  },
}

