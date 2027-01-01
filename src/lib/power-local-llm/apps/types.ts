// Power Local LLM — Local AI App Directory structured data types.
// Phase 1 of the local-llm-software-directory-2026 migration — see plan:
// /Users/hanskuepper/.claude/plans/see-the-directory-page-virtual-cocke.md
//
// One canonical ToolRecord per tool, language-neutral except `tagline` (and,
// once populated, `founder`/`pqReview` prose). Mirrors the target interface in
// the plan's "Target data model" section, with the changes noted below.
//
// DRAFT NOTE (Phase 1 — data migration, no visual change):
// The old article row shape (`Tool`/`Link`/`Description`/`License`/`Stars?`)
// does not carry hardware, platform, pricing, or taxonomy data. Several
// fields below are therefore widened beyond the plan's target interface to
// accept an explicit `'TODO'` sentinel or `null`, rather than being forced
// into a real enum value the migration script could not honestly derive:
//   - `locality`, `engine`, `price` accept `'TODO'` alongside their real enum
//   - `platforms`, `worksWith`, `uses`, `hardware` accept `null`
//   - `addedDate`, `lastVerifiedDate`, `url` accept `null`
// A `'TODO'`/`null` value means "not yet researched," never "verified empty."
// Tighten these unions once the Phase 1 data is manually enriched and
// reviewed by a human (per the plan's verification gate).

import type { Language } from '@/lib/blog/blogContent'
import type { CategorySubKey, InterfaceKey } from './categories'

// `selfhosted` = officially deployable as a self-hosted server (documented Docker / Docker Compose / Helm path);
// `rpi` = officially documented to run on a Raspberry Pi / small ARM edge board. Both are set only from a primary
// source; unset means "not yet researched", never "no".
export type OSKey = 'mac' | 'win' | 'linux' | 'ios' | 'ipados' | 'watchos' | 'android' | 'web' | 'selfhosted' | 'rpi'

export type UseCaseKey =
  | 'chat'
  | 'code'
  | 'agent'
  | 'docs'
  | 'image'
  | 'audio'
  | 'phone'
  | 'build'
  | 'serve'

export type LocalityKey = 'local' | 'hybrid' | 'cloud'
export type EngineKey = 'builtin' | 'external' | 'both' | 'library'
export type PriceKey = 'free' | 'freemium' | 'paid'
// Lifecycle/editorial-depth tier, independent of the founder-input signal
// (`founder`/`founderReviewedDate` below, which render their own separate badge).
// 'planned' = not yet publicly available; 'listed' = live, baseline default;
// 'verified'/'tested' = reserved for future deeper-editorial tiers, unused today.
export type StatusKey = 'planned' | 'listed' | 'verified' | 'tested'

// Distribution channel a tool can be downloaded through — orthogonal to `platforms`
// (which OS it runs on) and `interfaces` (desktop/web/CLI/mobile/library, i.e. how you
// use it). A tool can have more than one, e.g. an app on both the App Store and Google Play.
export type StoreLinkKey = 'appStore' | 'googlePlay' | 'github' | 'web' | 'steam'

// How much work it is for a user to get the tool running, judged by the EASIEST officially supported
// path — NOT by where the files are hosted. A GitHub repo whose Releases page ships a .dmg/.exe/.AppImage
// is `installer`; GitHub is only its delivery channel. Orthogonal to `interfaces` (how you use it),
// `platforms` (which OS) and `storeLinks` (where you get it). Unset = not yet verified, never "none".
//   installer       double-click install: .dmg/.exe/.msi/.AppImage/.deb, Microsoft Store, App Store, Google Play
//   one-command     one documented command fully installs it (brew, winget, pip, npm, curl | sh, docker run)
//   terminal-setup  multi-step: clone/build from source, Python/CUDA toolchain, config files, several services
//   hosted          nothing to install: web app / SaaS / browser extension
export type InstallEffortKey = 'installer' | 'one-command' | 'terminal-setup' | 'hosted'
export const INSTALL_EFFORT_KEYS: readonly InstallEffortKey[] = ['installer', 'one-command', 'terminal-setup', 'hosted']

export const STORE_LINK_LABEL: Record<StoreLinkKey, string> = {
  appStore: 'App Store',
  googlePlay: 'Google Play',
  github: 'GitHub',
  web: 'Website',
  steam: 'Steam',
}

export interface ToolRecordHardware {
  ramGb: number | null
  vramGb: number | null
  cpuOnly: boolean | null
  // True when the tool's real requirement is inherently variable — it depends on
  // whichever model/backend the user loads or connects, not a fixed attribute of
  // the tool itself (e.g. SGLang, Ollama, or any client that just forwards to a
  // backend the user picks). Distinct from ramGb/vramGb/cpuOnly all being null for
  // a tool nobody has looked into yet: this flag means the research WAS done and
  // concluded "there is no single number," so the UI should say that plainly
  // instead of showing the generic "not yet reviewed" label. Leave unset (falsy)
  // for tools that genuinely just haven't been researched.
  variesByModel?: boolean
}

export type FounderText = string | Partial<Record<Language, string>>
export type FounderParagraphs = string[] | Partial<Record<Language, string[]>>

// Public professional profile links the founder/maintainer has themselves published
// (e.g. in an outreach email signature or their own GitHub bio) — never guessed or
// constructed from a name. Verify each URL actually resolves to that person before
// setting it. Keys are the platform; values are full URLs.
export type FounderSocialKey = 'linkedin' | 'github' | 'x' | 'instagram' | 'website'

export interface ToolRecordFounder {
  who: Partial<Record<Language, string>>
  socials?: Partial<Record<FounderSocialKey, string>>
  // why/best/limits/fullQuote accept a plain string (English only) or a
  // per-language map; read them through founderText()/founderParagraphs() in
  // ../founderText so a missing locale falls back to English.
  why: FounderText
  best?: FounderText
  limits?: FounderText
  providedDate: string
  // Optional full-length quote (one string per paragraph), verbatim from the
  // founder/maintainer, for tools that have a dedicated "From the Maker"
  // section in their review article. Rendered as an expandable, scrollable
  // block in ToolDrawer so it doesn't force the drawer to grow — collapsed
  // by default, `why`/`best`/`limits` above already give the short version.
  fullQuote?: FounderParagraphs
  // Optional verbatim excerpt shown on the directory tile (which clamps to two lines) instead of the
  // first paragraph of `fullQuote`, for statements whose opening sentence isn't the strongest one.
  pullQuote?: FounderText
}

export interface ToolRecordReview {
  date: string
  version: string
  // Exact page a version was verified against — often a GitHub releases/tags
  // page or the app's own changelog, not the marketing homepage in `url`.
  versionSourceUrl?: string
  // hw/text/scores reserve space for a future full-scorecard review feature
  // (see StatusKey's 'verified'/'tested' tiers, unused today); a version-only
  // entry only needs date+version, so these stay optional rather than forcing
  // every populated pqReview to invent placeholder scores.
  hw?: string
  text?: Partial<Record<Language, string>>
  scores?: Record<string, number>
}

export interface ToolRecordChangelogEntry {
  date: string
  note: string
  source: 'editorial' | 'founder' | 'user report'
}

// Languages and smallest LLM (owner decision 2027-01-01). Filled only when the app is next updated, never
// by a backfill run. Every block carries the page it was read from and the date it was read. Unset = not
// researched or not stated by an official source, never "unsupported".
export interface ToolFactSource {
  sourceUrl: string // official site, README, documentation or repository locale files
  readDate: string // ISO 8601
}

// Give at least one of `codes` / `count`.
export interface ToolLanguages extends ToolFactSource {
  codes?: string[] // BCP 47, e.g. 'en', 'de', 'zh-Hans', 'pt-BR'; shown with localized names
  count?: string // the number as the source words it, e.g. '99' or '50+'
  andMore?: boolean // the source lists only some languages or says "and more"
}

export type ProcessingLanguageKind = 'speech' | 'translation' | 'voices'

export interface ToolProcessingLanguages extends ToolLanguages {
  kind: ProcessingLanguageKind
}

interface ToolLlmSize {
  paramSize?: string // e.g. '1B'
  downloadSize?: string // only if stated, e.g. '0.8 GB'
  memoryNeed?: string // only if stated, e.g. '8 GB RAM'
}

export type ToolSmallestLlm = ToolFactSource & {
  // External model servers the app connects to, e.g. ['Ollama']. The page then says that this does not
  // mean every small model works well.
  externalServers?: string[]
} & (
    | // 'stated-minimum' = the maker states a minimum; 'smallest-named' = smallest model the maker names as working.
    (ToolLlmSize & { basis: 'stated-minimum' | 'smallest-named'; model: string })
    | { basis: 'not-stated' }
    // The app uses no LLM (only e.g. a speech or image model); `model` = the smallest one the maker names.
    | (ToolLlmSize & { basis: 'not-applicable'; model?: string })
  )

export interface ToolRecord {
  slug: string
  name: string
  categories: CategorySubKey[] // first entry is primary; multi-assign — see ./categories.ts
  interfaces: InterfaceKey[] // how a user actually installs/runs the tool
  // True when the tool serves an OpenAI-compatible (or Ollama-compatible) HTTP API that other apps can call. A capability
  // facet, not a category (taxonomy v2): inference engines, runtimes and chat apps all expose one. Unset = not yet
  // researched, never "no API" — same convention as `mcpSupport`.
  exposesApi?: boolean
  locality: LocalityKey | 'TODO'
  platforms: OSKey[] | null // null = not yet researched
  worksWith: string[] | null // null = not yet researched
  engine: EngineKey | 'TODO'
  license: string
  price: PriceKey | 'TODO'
  hardware: ToolRecordHardware | null // null = not yet researched (hardware floor depends on the model loaded, not a fixed tool attribute)
  stars: number | null // null = closed source or star count not tracked
  addedDate: string | null // ISO 8601; null = not derivable from the source article
  status: StatusKey
  uses: UseCaseKey[] | null // null = not yet researched
  url: string | null // domain only, no scheme, e.g. "ollama.com" or "github.com/ggml-org/llama.cpp"
  // Optional per-channel download links, full URLs (unlike `url`, these need the full
  // path — an App Store/Play Store listing URL is never just a domain). When set with
  // 2+ entries, the UI renders one button per channel instead of a single "Get it" link
  // built from `url`. Omit entirely for tools that only need the single `url` field.
  storeLinks?: Partial<Record<StoreLinkKey, string>>
  // Easiest verified install path (see InstallEffortKey). Set only after checking the website AND the
  // GitHub Releases page / store listing — a README that shows only `pip install` can hide a .dmg on the
  // Releases tab. `installEvidence` records what was seen so the next refresh can re-check it.
  installEffort?: InstallEffortKey
  // OSes on which `installEffort` is actually true, when narrower than `platforms` — e.g. a Windows-only
  // .exe while macOS/Linux need a terminal, or an Android-only APK. Omit when the tier holds on every
  // platform the tool lists. The UI appends these to the badge so a Mac user is never told "Download & run"
  // for a Windows-only installer.
  installOn?: OSKey[]
  installEvidence?: string
  tagline: Partial<Record<Language, string>>
  // Country of the company/maintainer HQ behind the app, as an UPPERCASE ISO 3166-1 alpha-2 code ("US", "DE").
  // Set ONLY when it is clear from a primary source (company imprint/about page, registered address, the
  // maintainer's own statement); the source URL goes in `hqCountrySource`. ALWAYS read the privacy policy and
  // the impressum/imprint first (owner rule 2026-11-15): any country they mention (address, registered office,
  // governing law, national dispute/regulator bodies users are referred to) is the country to use.
  // Never guess it from the domain
  // TLD, the founder's name or the language of the site. Unclear (no company, anonymous or spread-out
  // community project) = leave both unset: no flag is shown. Unset means "not clear/not researched", never
  // "no country". Rendered as a small flag next to the name (components/local-ai-directory/HqFlag.tsx);
  // `public/flags/<code>.svg` must exist (add with `npm run add-flag -- <code>`), enforced by
  // validate-local-ai-apps. Owner rule 2026-11-14: new apps get it at intake; old tiles are cleaned up later.
  hqCountry?: string
  hqCountrySource?: string // URL the country was read from
  founder?: ToolRecordFounder
  // ISO 8601 date the founder/maintainer reviewed THIS entry's technical specs and
  // description for accuracy. Distinct from `founder` (a founder-authored quote) —
  // this is a fact-check credit, not a statement. Self-expiring: the UI shows the
  // "Founder-reviewed" badge for FOUNDER_STAR_VALID_DAYS (365) after this date, then
  // stops on its own — no separate cleanup step needed. The review/article itself
  // stays independent PromptQuorum editorial content either way.
  founderReviewedDate?: string
  // Logged history of founder review rounds (ISO dates, oldest first). Set it as soon as the
  // founder has reviewed a SECOND time (owner rule 2026-11-07, CLAUDE.md "Founder re-review"):
  // `founderReviewedDate` is then the latest entry. Single-review tiles leave this unset.
  // Rendered as "reviewed N times" on the tile, the drawer and the review article banner.
  founderReviewDates?: string[]
  // Slug (in the local-llms or power-local-llm cluster) of the article that is
  // ABOUT this tool specifically — a dedicated review, not a comparison or a
  // passing mention. When set, generate-tool-article-index.mjs pins that article
  // to position 1 in the tool's "PromptQuorum articles" list regardless of its
  // dateModified, so a newer unrelated article can never outrank a tool's own
  // review. Leave unset until that dedicated article exists.
  reviewSlug?: string
  pqReview?: ToolRecordReview
  changelog?: ToolRecordChangelogEntry[]
  // True when the tool has a verified MCP (Model Context Protocol) server or
  // client integration — a standardized, discoverable tool-connection
  // protocol, distinct from a plain API/function-calling integration already
  // captured loosely in `worksWith`. Leave unset for every tool that has not
  // been specifically checked, same convention as `hardware`/`platforms`
  // above: unset means "not yet researched," never "verified absent." No
  // `false` state is modeled — there is no value in asserting a negative for
  // 173 of 175 tools nobody has checked.
  mcpSupport?: boolean
  lastVerifiedDate: string | null // ISO 8601; separate from the article's own dateModified — null = not yet verified
  // ISO 8601 date of the app's own latest release/update (GitHub release or last substantive commit,
  // official release page, or store listing) — NOT when PromptQuorum checked it (that is
  // `lastVerifiedDate`). Drives the activity warning on tiles: >90 days = "quiet" warning, >180 days =
  // grey "likely dead" tile (see components/local-ai-directory/staleness.ts). Unset = not yet researched,
  // never "no updates" — no warning is shown without a verified date. Source: `lastUpstreamUpdateSource`.
  lastUpstreamUpdate?: string
  lastUpstreamUpdateSource?: string // URL the date was read from
  // Owner-approved, self-expiring pause of the date-based stale warning (ISO date, exclusive end). Until then
  // `getToolActivity` reports 'active'; afterwards the warning returns by itself. Keep the real
  // `lastUpstreamUpdate`. Always add a comment with the owner's reason next to it.
  staleWarningSnoozeUntil?: string
  // One-line "best for / limits" statement, written ONCE here and reused verbatim by both this
  // tool's review article and its category comparison article, so the two can never disagree
  // about who the tool is for. English only; unset until the tool has been reviewed.
  verdict?: string
  // Set when the project's upstream is no longer developed, so the directory can show a status badge
  // next to an otherwise normal-looking entry. 'archived' = the GitHub repository is archived (read-only,
  // verified via the GitHub API); 'unmaintained' = the project's own README says it is no longer maintained
  // but GitHub does not flag it archived. `since` is the ISO date the status began, when a review states it.
  upstreamStatus?: { state: 'archived' | 'unmaintained' | 'delisted'; since?: string }
  // Category-specific comparison attributes, keyed by the attribute keys defined in
  // ./compare-schema.ts for this tool's primary category group. Feeds the category article's
  // comparison table and the homepage comparison tool. Unset/missing key = "not yet researched",
  // never "verified absent" (same convention as `hardware`/`mcpSupport`).
  compare?: Record<string, CompareValue>
  // Languages and smallest LLM, shown on the app's review page only when set (see ToolFactSource above).
  menuLanguages?: ToolLanguages // the app's interface
  processingLanguages?: ToolProcessingLanguages[] // speech recognition, translation or voices, where it applies
  smallestLlm?: ToolSmallestLlm
  // Affiliate/referral link for this tool, only when a programme is actually enrolled.
  // Leave unset for every tool without one. Rendering must go through ToolAffiliateLink-style
  // markup (rel="sponsored nofollow" + disclosure marker), never a plain outbound link.
  affiliate?: ToolRecordAffiliate
}

export type CompareValue = string | number | boolean | string[]

export interface ToolRecordAffiliate {
  /** Full tracked URL supplied by the programme. */
  url: string
  /** Programme/network name, for internal records and disclosure wording, e.g. "Impact". */
  program: string
  /** ISO 8601 date the programme enrolment was confirmed. */
  enrolledDate: string
}
