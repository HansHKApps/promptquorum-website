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
}
