// Comparison schema for the category comparison articles and the homepage comparison tool.
//
// The tool record (./types.ts) is the single source of truth: the category article's table and
// the homepage tool both render columns from here, filling cells from the tool's own fields
// (COMMON_COLUMNS) and from `ToolRecord.compare` (category-specific attributes below). Never
// hand-write a comparison value into article prose that the record could supply.
//
// A category group can mix tools that are not comparable on the same attributes (voice-audio holds
// text-to-speech, speech-to-text and real-time voice agents), so each group is split into SEGMENTS,
// each with its own attributes; the article and the tool compare within a segment only. Groups
// with no segments yet render only the common columns until their pilot defines them.

import type { CategoryGroupKey, CategorySubKey, InterfaceKey } from './categories'
import type { CompareUiKey } from '../compare-i18n'

export type CompareAttributeKind = 'boolean' | 'text' | 'number' | 'list'

export interface CompareAttribute {
  key: string
  label: string
  kind: CompareAttributeKind
  /** Optional short hint shown as a tooltip / footnote in the table. */
  hint?: string
}

/** Columns every category shares, read straight from ToolRecord fields (no `compare` entry needed). */
export const COMMON_COLUMNS = [
  { key: 'price', label: 'Price' },
  { key: 'license', label: 'License' },
  { key: 'platforms', label: 'Platforms' },
  { key: 'locality', label: 'Runs' },
  { key: 'hardware', label: 'Hardware' },
  { key: 'version', label: 'Version' },
] as const

export interface CompareSegment {
  key: string
  label: string
  /** A tool belongs to the segment when any of its `categories` is in this list. */
  subs: CategorySubKey[]
  /** Optional: also require the tool to be delivered through one of these interfaces (desktop/mobile/web/cli/…). */
  interfaces?: InterfaceKey[]
  /**
   * Slug of a topic comparison page of its own (2026-12-25). Such a segment is NOT part of the group guide:
   * it renders only on that page, and cards and reviews of its tools link there.
   */
  article?: string
  /** With `article`: the exact tool slugs the page compares (the owner's list), instead of selecting by `subs`. */
  tools?: string[]
  /** With `article`: key of the localized segment label in compare-i18n.ts. */
  labelKey?: CompareUiKey
  attributes: CompareAttribute[]
}

export const COMPARE_SEGMENTS: Record<CategoryGroupKey, CompareSegment[]> = {
  // At the Edge holds emerging protocols and unproven concepts — too heterogeneous for a like-for-like table, so no segments.
  'at-the-edge': [],
  // Industry & Domain: health apps (a lone companion) have nothing to compare like for like; science & research and finance got group-guide segments on 2026-12-26.
  'industry-domain': [
    {
      key: 'science-research',
      label: 'Science & research',
      subs: ['science-research'],
      attributes: [
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
        { key: 'pythonLibrary', label: 'Python library', kind: 'boolean' },
        { key: 'noCode', label: 'No-code interface', kind: 'boolean' },
        { key: 'gpuAccel', label: 'GPU acceleration', kind: 'boolean' },
        { key: 'trainOwn', label: 'Train on your own data', kind: 'boolean' },
        { key: 'pretrained', label: 'Pre-trained models included', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
      ],
    },
    {
      key: 'finance',
      label: 'Finance & trading',
      subs: ['finance'],
      attributes: [
        { key: 'backtesting', label: 'Backtesting', kind: 'boolean' },
        { key: 'liveTrading', label: 'Live trading / broker connections', kind: 'boolean' },
        { key: 'paperTrading', label: 'Paper portfolio / simulation', kind: 'boolean' },
        { key: 'scheduledReports', label: 'Scheduled reports', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
      ],
    },
  ],
  // Groups added in taxonomy v2 (2026-11-01). Their tools are still compared inside the segments below, because a
  // segment selects tools by category key (subs), not by group; they get segments of their own once a pilot defines attributes.
  'agents-automation': [
    {
      key: 'agent-memory',
      label: 'Agent memory',
      subs: ['agent-memory'],
      attributes: [
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'captureHooks', label: 'Automatic capture via hooks', kind: 'boolean' },
        { key: 'vectorSearch', label: 'Search by meaning (embeddings)', kind: 'boolean' },
        { key: 'memoryViewer', label: 'Viewer or dashboard', kind: 'boolean' },
        { key: 'teamSharing', label: 'Shared team memory', kind: 'boolean' },
        { key: 'managedCloud', label: 'Managed cloud offering', kind: 'boolean' },
      ],
    },
    {
      key: 'mcp-servers-skills',
      label: 'MCP servers & skills',
      subs: ['mcp-servers-skills'],
      attributes: [
        { key: 'mcpServer', label: 'Runs as an MCP server', kind: 'boolean' },
        { key: 'mcpGateway', label: 'Hosts or proxies other MCP servers', kind: 'boolean' },
        { key: 'agentPlugin', label: 'Plugin for coding agents', kind: 'boolean' },
        { key: 'cliTool', label: 'Command-line interface', kind: 'boolean' },
        { key: 'webUi', label: 'Web UI', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
      ],
    },
    {
      key: 'multi-agent-orchestration',
      label: 'Multi-agent orchestration',
      subs: ['multi-agent-orchestration'],
      attributes: [
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
        { key: 'webUi', label: 'Web UI', kind: 'boolean' },
        { key: 'cliTool', label: 'Command-line interface', kind: 'boolean' },
        { key: 'approvals', label: 'Approval steps for agent actions', kind: 'boolean' },
        { key: 'worktrees', label: 'Parallel git worktrees', kind: 'boolean' },
      ],
    },
  ],
  // Documents & Research — OCR & document parsing has a segment (2026-11-15, OpenDataLoader PDF + Docling + Marker + MinerU + Unstructured + Nutrient + Xberg).
  // Document chat, notes and search tools in this group are compared in the knowledge-retrieval segments (they select tools by category key, not by group).
  'documents-research': [
    {
      key: 'writing-documents',
      label: 'Writing, email and documents',
      subs: ['writing-email'],
      article: 'local-ai-writing-document-apps-compared',
      tools: ['dossier', 'gptlocalhost', 'onlyoffice-docs', 'ranuts-document', 'reactive-resume', 'thunderai', 'agentic-inbox', 'flymd', 'genoffice', 'inbox-zero', 'inboxly', 'kerlig', 'lexicon', 'local-ai-mail', 'markra', 'oleafly', 'pagekin', 'reply-better-ai', 'resume-matcher', 'resuma', 'applire', 'destbreso-cv-generator', 'applyjin', 'career-ops', 'jadeai'],
      labelKey: 'segWriting',
      attributes: [
        { key: 'documentEditor', label: 'Edits office documents', kind: 'boolean' },
        { key: 'emailTools', label: 'Email assistance', kind: 'boolean' },
        { key: 'resumeBuilder', label: 'Resumes and cover letters', kind: 'boolean' },
        { key: 'summarize', label: 'Summaries', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'customEndpoint', label: 'OpenAI-compatible endpoints', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'chat-with-data',
      label: 'Chat with your data',
      subs: ['chat-with-data'],
      article: 'local-ai-chat-with-data-compared',
      tools: ['chat2db', 'dux', 'grist', 'kangaroo', 'db-gpt', 'sqlbot', 'bambooai', 'libredb-studio', 'nocodb'],
      labelKey: 'segChatData',
      attributes: [
        { key: 'naturalQuery', label: 'Ask in plain language', kind: 'boolean' },
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'databases', label: 'Connects to database servers', kind: 'boolean' },
        { key: 'dataFiles', label: 'Opens CSV / Excel files', kind: 'boolean' },
        { key: 'charts', label: 'Charts or dashboards', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'translation',
      label: 'Translation',
      subs: ['translation'],
      article: 'local-ai-translation-apps-compared',
      tools: ['rikai-translate', 'gamestringer', 'manga-image-translator', 'immersive-translate', 'libretranslate', 'lingarr', 'linguister', 'rssbox', 'read-frog', 'koharu', 'esearch', 'stranslate', 'translate-it', 'lunatranslator', 'easydict', 'kiss-translator', 'pdfmathtranslate', 'argos-translate', 'click-n-translate', 'dodari', 'kaman-ai-translator', 'lumina', 'miosub', 'on-device-ai-translator', 'opencreator', 'pdfmathtranslate-next', 'pyvideotrans', 'qtranslate', 'ratica', 'smartsub', 'sokuji', 'tomoru', 'translate-books-with-llms', 'transub', 'videolingo'],
      labelKey: 'segTranslation',
      attributes: [
        { key: 'localEngine', label: 'Local translation option', kind: 'boolean' },
        { key: 'webPages', label: 'Web page translation', kind: 'boolean' },
        { key: 'documents', label: 'Document / file translation', kind: 'boolean' },
        { key: 'subtitles', label: 'Subtitle translation', kind: 'boolean' },
        { key: 'games', label: 'Video game translation', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API server', kind: 'boolean' },
      ],
    },
    {
      key: 'document-parsing',
      label: 'Document parsing & OCR',
      subs: ['ocr-document-parsing'],
      attributes: [
        { key: 'inputFormats', label: 'Input formats', kind: 'text', hint: 'File types the project says it reads' },
        { key: 'outputFormats', label: 'Output formats', kind: 'list', hint: 'Formats the project says it can write' },
        { key: 'ocr', label: 'Reads text in images (OCR)', kind: 'boolean' },
        { key: 'tableExtraction', label: 'Table extraction', kind: 'boolean' },
        { key: 'boundingBoxes', label: 'Bounding boxes / coordinates', kind: 'boolean' },
        { key: 'languageBindings', label: 'Language bindings', kind: 'number', hint: 'Count of programming languages with an official SDK or binding' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
  ],
  'photos-cameras-home': [
    {
      key: 'cameras-smart-home',
      label: 'Cameras and smart home',
      subs: ['security-cameras-nvr'],
      article: 'local-ai-camera-smart-home-compared',
      tools: ['blue-iris', 'camera-ui', 'clearcam', 'lightnvr', 'opennvr', 'frigate', 'scrypted', 'llm-vision', 'viseron', 'zoneminder', 'ambersight', 'fregata', 'keystone', 'mibee-nvr', 'nurby'],
      labelKey: 'segCameras',
      attributes: [
        { key: 'objectDetection', label: 'Built-in object detection', kind: 'boolean' },
        { key: 'recording', label: 'Video recording (NVR)', kind: 'boolean' },
        { key: 'aiSummaries', label: 'AI event descriptions', kind: 'boolean' },
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'homeAssistant', label: 'Home Assistant integration', kind: 'boolean' },
        { key: 'homeKit', label: 'Apple HomeKit support', kind: 'boolean' },
      ],
    },
  ],
  'llmops-security': [
    {
      key: 'privacy-guardrails',
      label: 'Privacy & guardrails',
      subs: ['privacy-pii', 'guardrails'],
      attributes: [
        { key: 'piiRedaction', label: 'Redacts personal data (PII)', kind: 'boolean' },
        { key: 'promptInjection', label: 'Detects prompt injection', kind: 'boolean' },
        { key: 'secretDetection', label: 'Detects secrets and API keys', kind: 'boolean' },
        { key: 'proxyMode', label: 'Proxy in front of AI APIs', kind: 'boolean' },
        { key: 'fileRedaction', label: 'Handles documents and PDFs', kind: 'boolean' },
        { key: 'cliTool', label: 'Command-line interface', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
      ],
    },
  ],
  'hardware-edge': [],
  // Pilot category — attributes are proposals until each is confirmed against the tools' reviews.
  'voice-audio': [
    {
      key: 'text-to-speech',
      label: 'Text-to-speech',
      subs: ['text-to-speech', 'voice-cloning'],
      attributes: [
        { key: 'languages', label: 'Languages', kind: 'number', hint: 'Count of supported languages' },
        { key: 'voiceCloning', label: 'Voice cloning', kind: 'boolean' },
        { key: 'streaming', label: 'Streaming output', kind: 'boolean' },
        { key: 'cpuUsable', label: 'Usable on CPU only', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API server', kind: 'boolean' },
      ],
    },
    {
      key: 'speech-to-text',
      label: 'Speech-to-text',
      subs: ['speech-to-text', 'dictation', 'meeting-notes'],
      attributes: [
        { key: 'languages', label: 'Languages', kind: 'number', hint: 'Count of supported languages' },
        { key: 'realtime', label: 'Real-time transcription', kind: 'boolean' },
        { key: 'speakerLabels', label: 'Speaker labels', kind: 'boolean' },
        { key: 'cpuUsable', label: 'Usable on CPU only', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API server', kind: 'boolean' },
      ],
    },
    {
      key: 'voice-agents',
      label: 'Real-time voice agents',
      subs: ['realtime-voice-agents', 'voice-assistants'],
      attributes: [
        { key: 'fullyLocal', label: 'Fully local pipeline', kind: 'boolean' },
        { key: 'bargeIn', label: 'Interruption (barge-in)', kind: 'boolean' },
        { key: 'customLlm', label: 'Bring your own LLM', kind: 'boolean' },
        { key: 'telephony', label: 'Phone / telephony', kind: 'boolean' },
      ],
    },
    {
      key: 'music-audio',
      label: 'Music & audio production',
      subs: ['music-audio'],
      attributes: [
        { key: 'dawPlugin', label: 'DAW plug-in', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
        { key: 'mobileApp', label: 'Mobile app', kind: 'boolean' },
        { key: 'audioAnalysis', label: 'Analyses your audio to set parameters', kind: 'boolean' },
        { key: 'musicGeneration', label: 'Generates music', kind: 'boolean' },
        { key: 'midi', label: 'MIDI input or output', kind: 'boolean' },
      ],
    },
  ],
  // Pilot 2. Editing & upscaling (Real-ESRGAN, FunClip) is intentionally not a segment: two unrelated
  // tools with nothing in common to compare. Tools without their own review are not in the table.
  'images-video': [
    {
      key: 'ai-video-editing',
      label: 'AI video editing',
      subs: ['video-editing'],
      article: 'local-ai-video-editing-compared',
      tools: ['short-video-factory', 'davinci-resolve-studio', 'fablecut', 'openchatcut', 'openshorts', 'topaz-video', 'videoproc-converter-ai', 'crisp-video', 'concat', 'hyperframes', 'shotcut', 'openscreen', 'the-anime-scripter', 'kdenlive', 'autoclip', 'baocut', 'cutawan', 'frameshift', 'funclip', 'moneyprinterturbo', 'reelsaw', 'vapourkit', 'voxstudio'],
      labelKey: 'segVideoEdit',
      attributes: [
        { key: 'timeline', label: 'Timeline editor', kind: 'boolean' },
        { key: 'captions', label: 'Captions / transcription', kind: 'boolean' },
        { key: 'voiceover', label: 'AI voiceover or dubbing', kind: 'boolean' },
        { key: 'autoClips', label: 'Short clips from long video', kind: 'boolean' },
        { key: 'upscaling', label: 'Upscaling', kind: 'boolean' },
        { key: 'batch', label: 'Batch processing', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'photo-editing',
      label: 'Photo editing & upscaling',
      subs: ['editing-upscaling'],
      article: 'local-ai-photo-editing-upscaling-compared',
      tools: ['ai-cutoutwerk', 'alh-pro', 'avclabs-photo-enhancer', 'chainner', 'localsr', 'luminar-neo', 'pcai-photo-retouch', 'pixelmator-pro', 'radiant-photo', 'real-esrgan', 'topaz-gigapixel', 'topaz-photo', 'unbagrnd', 'upscayl', 'videoproc-converter-ai', 'rembg', 'calibraw', 'rembrandt', 'nextgenup', 'darktable', 'rapidraw', 'acdsee-photo-studio-ultimate', 'aftershoot', 'kokon', 'on1-photo-raw', 'photomator', 'rollfilm', 'snapotter', 'waifu2x-extension-gui', 'frameshift', 'crisp-video'],
      labelKey: 'segPhotoEdit',
      attributes: [
        { key: 'upscaling', label: 'Upscaling', kind: 'boolean' },
        { key: 'denoise', label: 'Noise reduction', kind: 'boolean' },
        { key: 'backgroundRemoval', label: 'Background removal', kind: 'boolean' },
        { key: 'faceTools', label: 'Face restore or enhance', kind: 'boolean' },
        { key: 'objectRemoval', label: 'Object removal', kind: 'boolean' },
        { key: 'batch', label: 'Batch processing', kind: 'boolean' },
        { key: 'hostPlugin', label: 'Plug-in for other editors', kind: 'boolean' },
      ],
    },
    {
      key: 'image-video-generation',
      label: 'Image & video generation',
      subs: ['image-generation', 'video-generation'],
      attributes: [
        { key: 'inpainting', label: 'Inpainting', kind: 'boolean' },
        { key: 'videoGeneration', label: 'Video generation', kind: 'boolean' },
        { key: 'nodeWorkflow', label: 'Node / graph workflow editor', kind: 'boolean' },
        { key: 'extensions', label: 'Extensions / plugins', kind: 'boolean' },
        { key: 'lowVram', label: 'Low-VRAM mode', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API', kind: 'boolean' },
      ],
    },
    {
      key: 'vision-ocr',
      label: 'Vision & OCR',
      subs: ['vision-ocr', 'photo-libraries'],
      attributes: [
        { key: 'ocr', label: 'Reads text in images (OCR)', kind: 'boolean' },
        { key: 'multiImage', label: 'Multiple images per prompt', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API', kind: 'boolean' },
      ],
    },
  ],
  // Pilot 3. "API servers" is not its own segment: nearly every API-server tool is also an inference
  // engine or a runtime, so it would only duplicate rows. Tools listed only as API servers (h2oGPT,
  // Tabby, OpenAI Edge TTS) are compared in their own categories instead.
  'run-serve': [
    {
      key: 'inference-engines',
      label: 'Inference engines',
      subs: ['inference-engines', 'quantization-conversion', 'distributed-inference'],
      attributes: [
        { key: 'openaiApi', label: 'OpenAI-compatible API', kind: 'boolean' },
        { key: 'nvidiaGpu', label: 'NVIDIA GPU', kind: 'boolean' },
        { key: 'appleSilicon', label: 'Apple Silicon', kind: 'boolean' },
        { key: 'amdGpu', label: 'AMD GPU', kind: 'boolean' },
        { key: 'cpuInference', label: 'CPU inference', kind: 'boolean' },
        { key: 'distributed', label: 'Multi-GPU / multi-node', kind: 'boolean' },
      ],
    },
    {
      key: 'runtimes-managers',
      label: 'Runtimes & managers',
      subs: ['runtimes-managers', 'one-click-installers'],
      attributes: [
        { key: 'openaiApi', label: 'OpenAI-compatible API', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
        { key: 'modelLibrary', label: 'Built-in model library', kind: 'boolean' },
        { key: 'headless', label: 'Headless / server mode', kind: 'boolean' },
      ],
    },
    {
      key: 'routers-gateways',
      label: 'Routers & gateways',
      subs: ['routers-gateways'],
      attributes: [
        { key: 'openaiApi', label: 'OpenAI-compatible API', kind: 'boolean' },
        { key: 'localModels', label: 'Routes to local models', kind: 'boolean' },
        { key: 'fallback', label: 'Fallback / load balancing', kind: 'boolean' },
      ],
    },
  ],
  // Pilot 4. Tools in several groups (for example Onyx, Karakeep, Surf) appear in each group they belong to.
  'knowledge-retrieval': [
    {
      key: 'rag-frameworks',
      label: 'RAG frameworks & pipelines',
      subs: ['rag-frameworks', 'embeddings-indexing'],
      attributes: [
        { key: 'visualBuilder', label: 'Visual / drag-and-drop builder', kind: 'boolean' },
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'agents', label: 'Agent support', kind: 'boolean' },
        { key: 'multiVector', label: 'Several vector stores', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API server', kind: 'boolean' },
      ],
    },
    {
      key: 'document-chat',
      label: 'Document & PDF chat',
      subs: ['document-pdf-chat', 'contract-review'],
      attributes: [
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'multiFormat', label: 'Several document formats', kind: 'boolean' },
        { key: 'citations', label: 'Cites sources', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API server', kind: 'boolean' },
      ],
    },
    {
      key: 'vector-databases',
      label: 'Vector databases',
      subs: ['vector-databases'],
      attributes: [
        { key: 'hybridSearch', label: 'Hybrid search', kind: 'boolean' },
        { key: 'metadataFilter', label: 'Metadata filtering', kind: 'boolean' },
        { key: 'clustered', label: 'Distributed / clustered', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'managedCloud', label: 'Managed cloud offering', kind: 'boolean' },
      ],
    },
    {
      key: 'notes-integrations',
      label: 'Notes app integrations',
      subs: ['notes-integrations'],
      attributes: [
        { key: 'noteApp', label: 'Notes app', kind: 'text' },
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'semanticSearch', label: 'Semantic search over notes', kind: 'boolean' },
        { key: 'chatNotes', label: 'Chat with your notes', kind: 'boolean' },
      ],
    },
    {
      key: 'local-search',
      label: 'Local search & research',
      subs: ['local-search', 'search-deep-research'],
      attributes: [
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'webSearch', label: 'Searches the web', kind: 'boolean' },
        { key: 'privateDocs', label: 'Searches your own files / notes', kind: 'boolean' },
        { key: 'citations', label: 'Cites sources', kind: 'boolean' },
      ],
    },
  ],
  // Pilot 5. general-chat-clients is split by interface (desktop / mobile / web+CLI) because those are different products;
  // a tool delivered through several interfaces appears in each matching segment.
  'chat-assistants': [
    {
      key: 'browser-sidebars',
      label: 'AI browser sidebars',
      subs: ['browser-sidebars'],
      article: 'local-ai-browser-sidebars-compared',
      tools: ['brave-leo', 'browseros', 'lastbrowser', 'pagegrok', 'lumabrowser', 'nanobrowser', 'nativemind', 'ollama-client', 'page-assist', 'tandem-browser', 'webbrain'],
      labelKey: 'segBrowserAi',
      attributes: [
        { key: 'fullBrowser', label: 'Complete browser', kind: 'boolean' },
        { key: 'pageChat', label: 'Ask about the open page', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'customEndpoint', label: 'OpenAI-compatible endpoints', kind: 'boolean' },
        { key: 'agentMode', label: 'Agent mode (multi-step edits)', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'desktop-chat',
      label: 'Desktop chat apps',
      subs: ['general-chat-clients'],
      interfaces: ['desktop'],
      attributes: [
        { key: 'builtInEngine', label: 'Runs models itself', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'customEndpoint', label: 'OpenAI-compatible endpoints', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
        { key: 'fileChat', label: 'Chat with your files', kind: 'boolean' },
        { key: 'voice', label: 'Voice input / output', kind: 'boolean' },
      ],
    },
    {
      key: 'mobile-chat',
      label: 'Mobile chat apps',
      subs: ['general-chat-clients'],
      interfaces: ['mobile'],
      attributes: [
        { key: 'offline', label: 'Runs fully offline', kind: 'boolean' },
        { key: 'importModels', label: 'Import your own models', kind: 'boolean' },
        { key: 'modelDownloads', label: 'In-app model downloads', kind: 'boolean' },
        { key: 'visionInput', label: 'Image input', kind: 'boolean' },
        { key: 'voice', label: 'Voice input / output', kind: 'boolean' },
      ],
    },
    {
      key: 'web-chat',
      label: 'Web & CLI chat clients',
      subs: ['general-chat-clients'],
      interfaces: ['web', 'cli'],
      attributes: [
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'multiUser', label: 'Multiple users', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'customEndpoint', label: 'OpenAI-compatible endpoints', kind: 'boolean' },
        { key: 'fileChat', label: 'Chat with your files', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'assistants',
      label: 'Personal assistants',
      subs: ['personal-assistants'],
      attributes: [
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'voice', label: 'Voice input / output', kind: 'boolean' },
        { key: 'memory', label: 'Persistent memory', kind: 'boolean' },
        { key: 'toolUse', label: 'Tool use / actions', kind: 'boolean' },
      ],
    },
    {
      key: 'roleplay',
      label: 'Roleplay & companions',
      subs: ['roleplay-companions'],
      attributes: [
        { key: 'lorebooks', label: 'Lorebooks / world info', kind: 'boolean' },
        { key: 'groupChats', label: 'Group chats', kind: 'boolean' },
      ],
    },
    {
      key: 'chat-app-bots',
      label: 'Chat-app bots & support',
      subs: ['chat-app-bots'],
      attributes: [
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'chatWidget', label: 'Website chat widget', kind: 'boolean' },
        { key: 'sharedInbox', label: 'Shared inbox / tickets', kind: 'boolean' },
        { key: 'summarize', label: 'Summaries', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
  ],
  // Pilot 6. A tool in several sub-categories appears in each matching segment. Prompt tooling/evals (1 tool) is folded into agent frameworks & SDKs.
  'code-development': [
    {
      key: 'coding-assistants',
      label: 'Coding assistants & IDE plugins',
      subs: ['code-assistants-ide-plugins', 'ai-code-editors', 'terminal-coding-agents'],
      attributes: [
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'vscode', label: 'VS Code extension', kind: 'boolean' },
        { key: 'jetbrains', label: 'JetBrains plugin', kind: 'boolean' },
        { key: 'agentMode', label: 'Agent mode (multi-step edits)', kind: 'boolean' },
        { key: 'autocomplete', label: 'Inline code completion', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'agent-frameworks',
      label: 'Agent frameworks & SDKs',
      subs: ['agent-frameworks', 'sdks-libraries', 'prompt-tooling-evals'],
      attributes: [
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'multiAgent', label: 'Multi-agent workflows', kind: 'boolean' },
        { key: 'memory', label: 'Persistent memory', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
        { key: 'toolCalling', label: 'Tool calling', kind: 'boolean' },
      ],
    },
    {
      key: 'autonomous-agents',
      label: 'Autonomous agents',
      subs: ['autonomous-agents', 'computer-browser-agents'],
      attributes: [
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'codeExecution', label: 'Runs code', kind: 'boolean' },
        { key: 'webBrowsing', label: 'Browses the web', kind: 'boolean' },
        { key: 'memory', label: 'Persistent memory', kind: 'boolean' },
        { key: 'sandbox', label: 'Sandboxed execution', kind: 'boolean' },
      ],
    },
    {
      key: 'workflow-builders',
      label: 'Workflow builders',
      subs: ['workflow-node-builders'],
      attributes: [
        { key: 'visualBuilder', label: 'Visual / drag-and-drop builder', kind: 'boolean' },
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'apiServer', label: 'Local API server', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'code-review',
      label: 'Code review',
      subs: ['code-review'],
      attributes: [
        { key: 'prReview', label: 'Reviews pull requests', kind: 'boolean' },
        { key: 'localDiffReview', label: 'Reviews local commits or diffs', kind: 'boolean' },
        { key: 'ciPipeline', label: 'Runs in CI (e.g. GitHub Action)', kind: 'boolean' },
        { key: 'securityScan', label: 'Security scanning', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
      ],
    },
    {
      key: 'dev-tools',
      label: 'Developer tools',
      subs: ['dev-tools-testing-docs'],
      attributes: [
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'cliTool', label: 'Command-line interface', kind: 'boolean' },
        { key: 'webUi', label: 'Web UI', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'codeContext', label: 'Prepares code as AI context', kind: 'boolean' },
      ],
    },
    {
      key: 'app-builders',
      label: 'Prompt-to-app builders',
      subs: ['prompt-to-app-builders'],
      attributes: [
        { key: 'ollama', label: 'Connects to Ollama', kind: 'boolean' },
        { key: 'customEndpoint', label: 'OpenAI-compatible endpoints', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
        { key: 'webUi', label: 'Web UI', kind: 'boolean' },
        { key: 'mcp', label: 'MCP support', kind: 'boolean' },
        { key: 'livePreview', label: 'Live app preview', kind: 'boolean' },
        { key: 'oneClickDeploy', label: 'One-click deploy', kind: 'boolean' },
      ],
    },
  ],
  // Pilot 7 (last). Small group: datasets and model hubs have no reviewed tools. Tools that are mainly something else
  // (LoRAX, Mission Control, Plano, Second Me) appear here for the fine-tuning / observability features they document.
  'train-operate': [
    {
      key: 'fine-tuning',
      label: 'Fine-tuning',
      subs: ['fine-tuning-lora'],
      attributes: [
        { key: 'loraQlora', label: 'LoRA / QLoRA', kind: 'boolean' },
        { key: 'webUi', label: 'Web UI', kind: 'boolean' },
        { key: 'multiGpu', label: 'Multi-GPU training', kind: 'boolean' },
        { key: 'lowVram', label: 'Low-VRAM mode', kind: 'boolean' },
        { key: 'exportGguf', label: 'Export to GGUF / Ollama', kind: 'boolean' },
      ],
    },
    {
      key: 'observability',
      label: 'Observability & evaluation',
      subs: ['observability', 'evaluation-benchmarking'],
      attributes: [
        { key: 'tracing', label: 'LLM call tracing', kind: 'boolean' },
        { key: 'evaluations', label: 'Evaluations / scoring', kind: 'boolean' },
        { key: 'promptManagement', label: 'Prompt management', kind: 'boolean' },
        { key: 'openTelemetry', label: 'OpenTelemetry support', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'localLlm', label: 'Works with local LLMs', kind: 'boolean' },
      ],
    },
    {
      key: 'training-frameworks',
      label: 'Training frameworks',
      subs: ['training-frameworks'],
      attributes: [
        { key: 'multiGpu', label: 'Multi-GPU training', kind: 'boolean' },
        { key: 'modelParallel', label: 'Model / pipeline parallelism', kind: 'boolean' },
        { key: 'federated', label: 'Federated learning', kind: 'boolean' },
        { key: 'noCode', label: 'No-code interface', kind: 'boolean' },
        { key: 'pythonLibrary', label: 'Python library', kind: 'boolean' },
        { key: 'webUi', label: 'Web UI', kind: 'boolean' },
        { key: 'cliTool', label: 'Command-line interface', kind: 'boolean' },
      ],
    },
    {
      key: 'data-labeling',
      label: 'Data labeling & annotation',
      subs: ['data-labeling'],
      attributes: [
        { key: 'labelImages', label: 'Image annotation', kind: 'boolean' },
        { key: 'labelVideo', label: 'Video annotation', kind: 'boolean' },
        { key: 'labelAudio', label: 'Audio annotation', kind: 'boolean' },
        { key: 'labelText', label: 'Text annotation', kind: 'boolean' },
        { key: 'autoLabel', label: 'Model-assisted labeling', kind: 'boolean' },
        { key: 'multiUser', label: 'Multiple users', kind: 'boolean' },
        { key: 'dockerDeploy', label: 'Docker / self-hosting', kind: 'boolean' },
        { key: 'desktopApp', label: 'Desktop app', kind: 'boolean' },
      ],
    },
  ],
}

/**
 * Slug (in the power-local-llm cluster) of each category's comparison article. `null` = no article
 * yet, so the homepage tool and review pages simply omit the "full guide" link for that group.
 */
export const CATEGORY_COMPARE_ARTICLE: Record<CategoryGroupKey, string | null> = {
  'voice-audio': 'local-llm-voice-audio-compared',
  'run-serve': 'local-llm-run-serve-compared',
  'chat-assistants': 'local-llm-chat-assistants-compared',
  'code-development': 'local-llm-code-development-compared',
  'knowledge-retrieval': 'local-llm-knowledge-retrieval-compared',
  'images-video': 'local-llm-images-video-compared',
  'train-operate': 'local-llm-train-operate-compared',
  'at-the-edge': null,
  'industry-domain': null,
  // v2 groups point at the existing guide whose segments already compare their tools.
  'agents-automation': 'local-llm-code-development-compared',
  'documents-research': 'local-pdf-parsers-compared',
  'photos-cameras-home': 'local-llm-images-video-compared',
  'llmops-security': 'local-llm-train-operate-compared',
  'hardware-edge': null,
}
