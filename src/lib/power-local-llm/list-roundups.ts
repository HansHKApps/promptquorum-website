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
  include?: string[]
  exclude?: string[]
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
}
