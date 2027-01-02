// Which directory apps belong to each cloud app's list, beyond the hand-compared matches in cloud-apps.*.ts.
// A rule reads category and feature data, so a newly added app appears without editing this file.
import type { CategorySubKey } from '@/lib/power-local-llm/apps/categories'
import type { ToolRecord } from '@/lib/power-local-llm/apps/types'

export interface ListRule {
  /** Apps whose directory data qualifies them. */
  match?: (tool: ToolRecord) => boolean
  /** Apps qualified by their description, where categories and flags are not precise enough. */
  include?: string[]
  /** Apps the rule would pick up that do not fit. */
  exclude?: string[]
  /** Set when fit is an editorial judgment; such entries carry the "not verified" badge. */
  uncertain?: boolean
}

export const inAny = (...keys: CategorySubKey[]) => (t: ToolRecord) => keys.some((k) => t.categories.includes(k))
export const primary = (...keys: CategorySubKey[]) => (t: ToolRecord) => keys.includes(t.categories[0])
export const flag = (key: string) => (t: ToolRecord) => t.compare?.[key] === true
export const both = (a: (t: ToolRecord) => boolean, b: (t: ToolRecord) => boolean) => (t: ToolRecord) => a(t) && b(t)
export const either = (a: (t: ToolRecord) => boolean, b: (t: ToolRecord) => boolean) => (t: ToolRecord) => a(t) || b(t)

const imageEditing: ListRule = {
  match: both(inAny('image-generation'), flag('inpainting')),
  include: ['kokon', 'radiant-canvas', 'krita-ai-diffusion'],
}
const speechApi: ListRule = { match: both(inAny('text-to-speech'), flag('apiServer')) }

export const LIST_RULES: Record<string, ListRule> = {
  'chatgpt-images': imageEditing,
  'nano-banana': imageEditing,
  'grok-imagine': imageEditing,
  midjourney: { match: inAny('image-generation'), exclude: ['pixlstash', 'stable-diffusion'] },
  'adobe-firefly': {
    match: either(both(inAny('image-generation'), flag('inpainting')), both(inAny('editing-upscaling'), flag('objectRemoval'))),
    include: ['krita-ai-diffusion'],
  },
  'leonardo-ai': { match: both(inAny('image-generation'), either(flag('inpainting'), flag('nodeWorkflow'))), include: ['krita-ai-diffusion'] },
  ideogram: { include: ['diffusionbear'], uncertain: true },
  elevenlabs: { match: both(inAny('text-to-speech', 'voice-cloning'), flag('voiceCloning')) },
  'openai-tts': speechApi,
  'amazon-polly': speechApi,
  'openai-whisper-api': { match: both(inAny('speech-to-text'), flag('apiServer')), include: ['whisperx'] },
  'otter-ai': { match: inAny('meeting-notes') },
  'murf-ai': { include: ['voicebox', 'voicestudio', 'yovoice', 'audiosmith', 'mirli', 'vocello', 'localtext2voice', 'pandrator', 'mimvox'] },
  speechify: { include: ['ebook2audiobook', 'localtext2voice'] },
  'chatgpt': { match: primary('general-chat-clients') },
  'wispr-flow': { match: inAny('dictation') },
  'github-copilot': { match: primary('code-assistants-ide-plugins'), exclude: ['sourcegraph-cody'] },
  'cursor': { match: primary('ai-code-editors'), exclude: ['cursor', 'windsurf', 'marimo'] },
  'claude-code': { match: primary('terminal-coding-agents') },
  'lovable': { match: inAny('prompt-to-app-builders'), exclude: ['algernon'] },
  'perplexity': { match: primary('search-deep-research'), include: ['searxng'], exclude: ['oleafly'] },
  'notebooklm': { match: primary('document-pdf-chat'), include: ['surfsense', 'open-notebook'] },
  'deepl': { match: inAny('translation'), exclude: ['inboxly', 'discourse-ai'] },
  'grammarly': { include: ['lexicon', 'reply-better-ai'], uncertain: true },
  'notion': { include: ['appflowy', 'siyuan', 'docmost', 'affine'], uncertain: true },
  'gamma': { match: primary('presentation-generation'), include: ['presenton', 'oh-my-ppt'] },
  'google-photos': { match: primary('photo-libraries'), exclude: ['superpicky'] },
  'remove-bg': { match: both(inAny('editing-upscaling'), flag('backgroundRemoval')) },
  'magnific': { match: both(inAny('editing-upscaling'), flag('upscaling')) },
  'suno': { match: flag('musicGeneration'), include: ['remiqora', 'waveprompt', 'murmur'] },
  'opus-clip': { match: both(inAny('video-editing'), flag('autoClips')) },
  'runway': { match: inAny('video-generation') },
  'heygen': { include: ['voicestudio', 'audiosmith', 'smartsub', 'pyvideotrans', 'videolingo', 'opencreator', 'mimvox', 'pandrator'] },
  'ring-nest': { match: inAny('security-cameras-nvr'), exclude: ['llm-vision', 'zmninjang'] },
  'zapier': { match: primary('workflow-node-builders'), exclude: ['comfyui', 'nodetool'] },
  'character-ai': { match: primary('roleplay-companions') },
}
