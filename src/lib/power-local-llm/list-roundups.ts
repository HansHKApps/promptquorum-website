// "Best X" list pages (wave-1 list plan, 2026-12-26): each list page ends with a self-filling table of every reviewed
// directory app that matches the list's filter, built from the tool records (see buildListRoundupData in compare-data.ts).
// The hand-written part of a list (picks, advice) never reads this file; only the table and the app counts in the text do.
//
// One entry per list page, keyed by the page's URL slug. `cats` = category tags that put an app on the list;
// `plat` = optional platform filter (device lists); `include` / `exclude` = per-app overrides after checking the app itself.
import type { OSKey } from './apps/types'

export interface ListRoundupFilter {
  cats: string[]
  plat?: OSKey
  /** Free-and-open-source lists: only apps with price "free" and a plain standard open-source licence label (see isPlainOpenSourceLicense). */
  openSource?: boolean
  include?: string[]
  exclude?: string[]
}

// A licence label counts as plain open source only when the whole label is a standard licence name (optionally "OR" / "/" pairs),
// so labels with extra terms, source-available, custom or proprietary parts ("Apache 2.0 (variant)", "MIT (core) + Enterprise") never match.
const PLAIN_OSS =
  /^(MIT|ISC|Unlicense|Apache[ -]2\.0|AGPL[ -]3\.0(-only|-or-later)?|GPL[ -]?[23](\.0)?(-only|-or-later)?|LGPL[ -]?[23](\.\d)?(-only|-or-later)?|BSD[ -][23][ -]Clause|MPL[ -]2\.0|EUPL-1\.2|(MIT|Apache[ -]2\.0)( OR | or | \/ )(MIT|Apache[ -]2\.0))( \(models carry their own licen[cs]es\))?$/i

export function isPlainOpenSourceLicense(raw: string | undefined | null): boolean {
  return !!raw && PLAIN_OSS.test(raw.trim())
}

export const LIST_ROUNDUP: Record<string, ListRoundupFilter> = {
  'best-offline-speech-to-text-apps': { cats: ['speech-to-text'] },
  'best-offline-dictation-apps': { cats: ['dictation'] },
  'best-local-ai-personal-assistants': { cats: ['personal-assistants'] },
  'best-local-ai-meeting-notes-apps': { cats: ['meeting-notes'] },
  'best-local-inference-engines': { cats: ['inference-engines'] },
  'best-local-ai-chat-apps': { cats: ['general-chat-clients'] },
  'best-local-ai-search-apps': { cats: ['local-search'] },
  'best-local-mcp-servers': { cats: ['mcp-servers-skills'] },
  'best-local-ai-agents': { cats: ['autonomous-agents'] },
  'best-offline-translation-apps': { cats: ['translation'] },
  'best-local-ai-notes-apps': { cats: ['notes-integrations'] },
  'best-local-computer-use-agents': { cats: ['computer-browser-agents'] },
  'best-local-ai-code-assistants': { cats: ['code-assistants-ide-plugins'] },
  'best-local-image-generation-apps': { cats: ['image-generation'] },
  'best-local-photo-editing-upscaling-apps': { cats: ['editing-upscaling'], exclude: ['davinci-resolve-studio', 'topaz-video', 'vapourkit', 'videoproc-converter-ai', 'frameshift', 'alh-pro', 'funclip', 'subtitle-edit', 'koharu', 'manga-image-translator'] },
  'best-local-terminal-coding-agents': { cats: ['terminal-coding-agents'] },
  'best-local-text-to-speech-apps': { cats: ['text-to-speech'] },
  'best-local-ocr-apps': { cats: ['ocr-document-parsing'], include: ['snow-shot', 'stranslate', 'ollama-vision-models'] },
  'best-local-ai-photo-libraries': { cats: ['photo-libraries'] },
  'best-local-subtitle-dubbing-apps': { cats: ['subtitles-dubbing'] },
  'best-local-ai-workflow-builders': { cats: ['workflow-node-builders'] },
  'best-local-ai-writing-apps': { cats: ['writing-email'] },
  'best-local-ai-video-editing-apps': { cats: ['video-editing'] },
  'best-local-ai-music-audio-apps': { cats: ['music-audio', 'stem-separation-cleanup'] },
  'best-local-video-generation-apps': { cats: ['video-generation'] },
  'best-local-voice-cloning-apps': { cats: ['voice-cloning'] },
  'best-local-ai-security-camera-apps': { cats: ['security-cameras-nvr'], include: ['home-generative-agent', 'nuxiva'] },
  'best-local-ai-apps-for-windows': { cats: ['image-generation', 'runtimes-managers', 'one-click-installers', 'ocr-document-parsing'], plat: 'win', include: ['vibe-transcribe', 'anythingllm', 'inferpal', 'yogurt'] },
  'best-local-ai-roleplay-companion-apps': { cats: ['roleplay-companions'] },
  'best-local-ai-apps-for-linux': { cats: ['runtimes-managers', 'image-generation', 'ai-code-editors', 'one-click-installers', 'terminal-chat-clients'], plat: 'linux', include: ['newelle', 'anythingllm', 'transcribe-offline', 'vocalinux', 'digikam'] },
}
