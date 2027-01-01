// Cloud-app → local-alternative mapping types (image-generation pilot 2026-10-03, voice/audio added 2026-10-03).
// Tiers are editorial judgment about tool type and workflow, NOT image quality.

import type { Language } from '@/lib/blog/blogContent'

/** Reader-facing text. All 9 site languages are required; scripts/check-alternatives.ts enforces it. */
export type Localized = Partial<Record<Language, string>> & { en: string }

export type MatchTier = 'closest' | 'similar' | 'partial'

export interface LocalMatch {
  /** Must equal a ToolRecord.slug in the directory (validated by scripts/check-alternatives.ts). */
  slug: string
  tier: MatchTier
  /** Caveat shown with the match. The app's own localized tagline describes it; this is only for limits a reader must know. */
  note?: Localized
  /** 'sourced' = backed by a cited source or directory data; 'assumption' = editorial inference not yet verified. */
  confidence: 'sourced' | 'assumption'
}

export interface CloudAppSource {
  label: string
  url: string
}

export type CloudAppCategory = 'chat' | 'voice' | 'image' | 'media' | 'code' | 'research' | 'writing' | 'automation'

export interface CloudApp {
  id: string
  category: CloudAppCategory
  name: string
  vendor: string
  /** Case and punctuation are ignored. Keep aliases image-specific (plain "chatgpt" must NOT be an alias). */
  aliases: string[]
  summary: Localized
  localMatches: LocalMatch[]
  /** Shown when there is no close local equivalent, or when an important capability has no local counterpart. */
  gapNote?: Localized
  /** ISO date the mapping was last checked. */
  verifiedAt: string
  sources: CloudAppSource[]
}
