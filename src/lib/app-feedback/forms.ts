// Which questions each app gets. Owner-approved table, 2027-01-01. Stored values are stable ids; labels live with the form.
// The Record<CategorySubKey, SetKey> type makes the build fail when a new category has no question set.
import type { CategorySubKey } from '@/lib/power-local-llm/apps/categories'

export type SetKey = 'chat' | 'runtime' | 'agents' | 'coding' | 'documents' | 'translation' | 'writing' | 'stt' | 'tts'
  | 'voice' | 'audio' | 'image' | 'video' | 'home' | 'training' | 'ops' | 'specialist'

export const SUB_SET: Record<CategorySubKey, SetKey> = {
  'general-chat-clients': 'chat', 'personal-assistants': 'chat', 'roleplay-companions': 'chat', 'chat-app-bots': 'chat',
  'hotkey-menubar-assistants': 'chat', 'browser-sidebars': 'chat', 'terminal-chat-clients': 'chat', 'tutors-learning': 'chat',
  'inference-engines': 'runtime', 'runtimes-managers': 'runtime', 'routers-gateways': 'runtime', 'quantization-conversion': 'runtime',
  'model-hubs': 'runtime', 'one-click-installers': 'runtime', 'distributed-inference': 'runtime', 'in-browser-webgpu': 'runtime',
  'agent-frameworks': 'agents', 'autonomous-agents': 'agents', 'workflow-node-builders': 'agents', 'computer-browser-agents': 'agents',
  'agent-memory': 'agents', 'mcp-servers-skills': 'agents', 'multi-agent-orchestration': 'agents', 'web-scraping-for-ai': 'agents',
  'code-assistants-ide-plugins': 'coding', 'sdks-libraries': 'coding', 'ai-code-editors': 'coding', 'terminal-coding-agents': 'coding',
  'code-review': 'coding', 'prompt-to-app-builders': 'coding', 'dev-tools-testing-docs': 'coding',
  'document-pdf-chat': 'documents', 'contract-review': 'documents', 'notes-integrations': 'documents', 'search-deep-research': 'documents',
  'ocr-document-parsing': 'documents', 'chat-with-data': 'documents', 'file-organization': 'documents', 'rag-frameworks': 'documents',
  'vector-databases': 'documents', 'embeddings-indexing': 'documents', 'local-search': 'documents', 'knowledge-graphs': 'documents',
  'vision-ocr': 'documents',
  translation: 'translation',
  'writing-email': 'writing', summarizers: 'writing', 'presentation-generation': 'writing',
  'speech-to-text': 'stt', dictation: 'stt', 'meeting-notes': 'stt',
  'text-to-speech': 'tts', 'voice-cloning': 'tts',
  'realtime-voice-agents': 'voice', 'voice-assistants': 'voice',
  'music-audio': 'audio', 'stem-separation-cleanup': 'audio',
  'image-generation': 'image', 'editing-upscaling': 'image', '3d-generation': 'image', 'creative-app-plugins': 'image', 'lora-image-training': 'image',
  'video-generation': 'video', 'video-editing': 'video', 'avatars-lipsync': 'video', 'subtitles-dubbing': 'video',
  'photo-libraries': 'home', 'security-cameras-nvr': 'home', 'smart-home-ai': 'home',
  'fine-tuning-lora': 'training', 'datasets-synthetic-data': 'training', 'data-labeling': 'training', 'training-frameworks': 'training',
  'evaluation-benchmarking': 'ops', observability: 'ops', 'prompt-tooling-evals': 'ops', guardrails: 'ops', 'privacy-pii': 'ops',
  sandboxing: 'ops', 'edge-embedded': 'ops', 'gpu-monitoring': 'ops', 'kubernetes-cloud-native': 'ops',
  'workstation-appliance-software': 'ops', 'emerging-protocols': 'ops',
  'robotics-embodied': 'specialist', 'health-wellness': 'specialist', education: 'specialist', 'legal-compliance': 'specialist',
  finance: 'specialist', 'science-research': 'specialist', 'gaming-npcs': 'specialist', accessibility: 'specialist',
  'enterprise-compliance': 'specialist', 'experimental-concepts': 'specialist',
}

type Fields = Record<string, readonly string[]>

const LANGS = ['en', 'de', 'fr', 'es', 'pt', 'ja', 'zh', 'ko', 'ar', 'other'] as const
const MODEL = ['llama', 'qwen', 'gemma', 'mistral', 'deepseek', 'gpt-oss', 'phi', 'other', 'unknown'] as const
const QUALITY = ['good', 'mixed', 'poor'] as const
const SPEED = ['lt5', '5-15', '15-30', '30-60', 'gt60', 'unknown'] as const
const SIZE = ['le3b', '7-9b', '12-14b', '24-35b', 'ge70b'] as const
const SETUP = ['easy', 'some-work', 'hard'] as const

export const COMMON_FIELDS: Fields = {
  os: ['windows', 'macos', 'linux', 'ios', 'android', 'web', 'raspberry-pi'],
  memory: ['4', '8', '16', '24-32', '48-64', 'ge96', 'unknown'],
  chip: ['m1', 'm2', 'm3', 'm4', 'm5', 'rtx20', 'rtx30', 'rtx40', 'rtx50', 'amd', 'intel', 'cpu', 'phone', 'unknown'],
  chipTier: ['base', 'pro', 'max', 'ultra'],
  vram: ['4', '6', '8', '12', '16', '24', 'ge32'],
  issue: ['none', 'install', 'crash', 'slow', 'model-gpu', 'results', 'missing-feature', 'confusing', 'privacy-network', 'price-license', 'other'],
  usedLang: LANGS,
}

export const SET_FIELDS: Record<SetKey, Fields> = {
  chat: { model: MODEL, speed: SPEED, use: ['chat', 'writing', 'study', 'work', 'roleplay', 'other'] },
  runtime: { model: MODEL, modelSize: SIZE, quant: ['q4', 'q5-q6', 'q8', 'fp16', 'unknown'], speed: SPEED },
  agents: { modelLocation: ['this-machine', 'own-machine', 'cloud', 'mixed'], success: ['mostly', 'sometimes', 'rarely'], setup: SETUP },
  coding: { editor: ['vscode', 'jetbrains', 'cursor-windsurf', 'zed', 'neovim', 'terminal', 'other'], model: MODEL, use: ['autocomplete', 'chat', 'agent', 'review'] },
  documents: { fileType: ['pdf', 'office', 'text', 'scans', 'web', 'email'], fileCount: ['lt10', '10-100', '100-1000', 'gt1000'], quality: QUALITY },
  translation: { from: LANGS, to: LANGS, quality: ['good', 'usable', 'poor'] },
  writing: { model: MODEL, use: ['email', 'rewriting', 'summaries', 'slides', 'other'], quality: QUALITY },
  stt: { spokenLang: LANGS, quality: QUALITY, mode: ['live', 'file', 'both'] },
  tts: { spokenLang: LANGS, naturalness: ['natural', 'acceptable', 'robotic'], ttsSpeed: ['faster', 'equal', 'slower'] },
  voice: { spokenLang: LANGS, delay: ['lt1s', '1-3s', 'gt3s'], quality: QUALITY },
  audio: { task: ['music', 'stems', 'noise', 'mastering'], trackTime: ['lt30s', '30s-2m', '2-10m', 'longer'], quality: QUALITY },
  image: { imageModel: ['sd15', 'sdxl', 'flux', 'qwen-image', 'built-in', 'other'], imageTime: ['lt10s', '10-30s', '30-120s', '2-10m', 'longer'], quality: QUALITY },
  video: { clipLength: ['lt10s', '10-60s', '1-10m', 'longer'], processTime: ['lt1m', '1-10m', '10-60m', 'gt1h'], quality: QUALITY },
  home: { host: ['computer', 'nas', 'mini-pc', 'raspberry-pi', 'server'], librarySize: ['photos-lt10k', 'photos-10k-100k', 'photos-gt100k', 'cameras-1-2', 'cameras-3-8', 'cameras-gt8'], quality: QUALITY },
  training: { modelSize: SIZE, runTime: ['lt1h', '1-8h', 'gt8h'], result: ['expected', 'partly', 'failed'] },
  ops: { deployment: ['computer', 'server', 'docker', 'kubernetes', 'edge'], setup: SETUP, scale: ['trying', 'personal', 'team', 'production'] },
  specialist: { didJob: ['yes', 'partly', 'no'], setup: SETUP, quality: QUALITY },
}

export const fieldsFor = (set: SetKey): Fields => ({ ...COMMON_FIELDS, ...SET_FIELDS[set] })
