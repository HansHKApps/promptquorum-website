import { localAiApps } from '@/lib/power-local-llm/apps-barrel'
import { CATEGORY_GROUP_LABEL, CATEGORY_SUB_GROUP, type CategoryGroupKey } from './apps/categories'
import { COMMON_COLUMNS, COMPARE_SEGMENTS, CATEGORY_COMPARE_ARTICLE, type CompareSegment } from './apps/compare-schema'
import { normalizeLicenseLabel } from './license-taxonomy'
import { POWER_LLM_PUBLISHED_SLUGS } from './published'
import type { CompareValue, OSKey, ToolRecord } from './apps/types'
import type { Language } from '@/lib/blog/blogContent'
import featureReviewIndex from '@/generated/feature-review-index.json'
import { compareStrings, fmt, groupLabel, type CompareStrings, type CompareUiKey } from './compare-i18n'
import { LIST_ROUNDUP, isPlainOpenSourceLicense } from './list-roundups'
import { getAppActivity } from '@/components/local-ai-directory/staleness'
import { t as directoryT } from '@/components/local-ai-directory/directory-i18n'
import { formatDisplayDate } from '@/lib/formatDisplayDate'

// Serializable comparison data for one category group. Built on the server from the tool records
// (the single source of truth) and handed to client components as props, so the client bundle never
// imports the ~220 tool files.

export interface CompareColumn {
  key: string
  label: string
}

export interface CompareRow {
  slug: string
  name: string
  /** Bare domain from the tool record, no scheme. */
  url: string | null
  /** Slug of the tool's own review article, when it has one. */
  /** Unprefixed path to the tool's own review (e.g. /power-local-llm/piper-tts-review), or null. */
  reviewPath: string | null
  /** Full https URL of the tool's own site, for the disclosed product-link button. */
  siteUrl: string | null
  cells: Record<string, string>
  /**
   * List-page tables only: the app's last update date as shown under its name ("App last updated: ..."), in the page language,
   * plus a warning when the app has had no update for 3+ months (warn.dead: 6+ months). Absent = no recorded date, so no marker.
   */
  update?: { text: string; warn?: { dead: boolean; badge: string } }
}

export interface CompareSegmentData {
  key: string
  label: string
  columns: CompareColumn[]
  rows: CompareRow[]
}

/** Localized chrome the table components need (buttons, headers, notes). */
export interface CompareTableUi {
  tool: string
  review: string
  readReview: string
  expandTable: string
  copyTable: string
  copied: string
  copyFailed: string
  close: string
  notStatedNote: string
  chooseTools: string
  readFullReviews: string
  selectAtLeastTwo: string
  readFullComparison: string
}

export interface CategoryCompareData {
  group: CategoryGroupKey
  ui: CompareTableUi
  label: string
  /** Slug of the category's full comparison article, or null when there is none yet. */
  articleSlug: string | null
  segments: CompareSegmentData[]
}

// Tool slug -> its dedicated review's PUBLIC url slug (build-time index; the tool's `reviewSlug` is the
// article file key, which can differ from the URL slug, e.g. animatediff).
const REVIEW_URL_SLUG = featureReviewIndex as Record<string, { urlSlug: string; url: string }>
const reviewUrlSlug = (t: ToolRecord): string | null => REVIEW_URL_SLUG[t.slug]?.urlSlug ?? null
// Unprefixed path to the review, INCLUDING its section (most are /power-local-llm/…, a few live under /local-llms/…).
const reviewPath = (t: ToolRecord): string | null => REVIEW_URL_SLUG[t.slug]?.url ?? null

const OS_LABEL: Record<string, string> = { mac: 'macOS', win: 'Windows', linux: 'Linux', ios: 'iOS', ipados: 'iPadOS', watchos: 'watchOS', android: 'Android', web: 'Web', rpi: 'Raspberry Pi', selfhosted: 'Self-hosted' }

const COLUMN_KEY: Record<string, CompareUiKey> = {
  price: 'colPrice',
  license: 'colLicense',
  platforms: 'colPlatforms',
  locality: 'colRuns',
  interfaces: 'colInterfaces',
  hardware: 'colHardware',
  version: 'colVersion',
  languages: 'colLanguages',
  voiceCloning: 'colVoiceCloning',
  streaming: 'colStreaming',
  cpuUsable: 'colCpuUsable',
  apiServer: 'colApiServer',
  realtime: 'colRealtime',
  speakerLabels: 'colSpeakerLabels',
  fullyLocal: 'colFullyLocal',
  bargeIn: 'colBargeIn',
  customLlm: 'colCustomLlm',
  telephony: 'colTelephony',
  inpainting: 'colInpainting',
  videoGeneration: 'colVideoGeneration',
  nodeWorkflow: 'colNodeWorkflow',
  extensions: 'colExtensions',
  lowVram: 'colLowVram',
  ocr: 'colOcr',
  multiImage: 'colMultiImage',
  openaiApi: 'colOpenaiApi',
  nvidiaGpu: 'colNvidiaGpu',
  appleSilicon: 'colAppleSilicon',
  amdGpu: 'colAmdGpu',
  cpuInference: 'colCpuInference',
  distributed: 'colDistributed',
  desktopApp: 'colDesktopApp',
  modelLibrary: 'colModelLibrary',
  headless: 'colHeadless',
  localModels: 'colLocalModels',
  fallback: 'colFallback',
  visualBuilder: 'colVisualBuilder',
  localLlm: 'colLocalLlm',
  agents: 'colAgents',
  multiVector: 'colMultiVector',
  dockerDeploy: 'colDockerDeploy',
  multiFormat: 'colMultiFormat',
  citations: 'colCitations',
  embeddedMode: 'colEmbeddedMode',
  hybridSearch: 'colHybridSearch',
  metadataFilter: 'colMetadataFilter',
  clustered: 'colClustered',
  managedCloud: 'colManagedCloud',
  noteApp: 'colNoteApp',
  builtInEngine: 'colBuiltInEngine',
  ollama: 'colOllama',
  customEndpoint: 'colCustomEndpoint',
  mcp: 'colMcp',
  fileChat: 'colFileChat',
  voice: 'colVoice',
  offline: 'colOffline',
  importModels: 'colImportModels',
  modelDownloads: 'colModelDownloads',
  visionInput: 'colVisionInput',
  multiUser: 'colMultiUser',
  memory: 'colMemory',
  toolUse: 'colToolUse',
  characterCards: 'colCharacterCards',
  lorebooks: 'colLorebooks',
  groupChats: 'colGroupChats',
  localBackends: 'colLocalBackends',
  vscode: 'colVscode',
  jetbrains: 'colJetbrains',
  agentMode: 'colAgentMode',
  autocomplete: 'colAutocomplete',
  multiAgent: 'colMultiAgent',
  toolCalling: 'colToolCalling',
  codeExecution: 'colCodeExecution',
  webBrowsing: 'colWebBrowsing',
  sandbox: 'colSandbox',
  loraQlora: 'colLoraQlora',
  webUi: 'colWebUi',
  multiGpu: 'colMultiGpu',
  exportGguf: 'colExportGguf',
  tracing: 'colTracing',
  evaluations: 'colEvaluations',
  promptManagement: 'colPromptManagement',
  openTelemetry: 'colOpenTelemetry',
  semanticSearch: 'colSemanticSearch',
  chatNotes: 'colChatNotes',
  webSearch: 'colWebSearch',
  privateDocs: 'colPrivateDocs',
  inputFormats: 'colInputFormats',
  outputFormats: 'colOutputFormats',
  tableExtraction: 'colTableExtraction',
  boundingBoxes: 'colBoundingBoxes',
  languageBindings: 'colLanguageBindings',
  homeKit: 'colHomeKit',
  homeAssistant: 'colHomeAssistant',
  aiSummaries: 'colAiSummaries',
  recording: 'colRecording',
  objectDetection: 'colObjectDetection',
  summarize: 'colSummarize',
  resumeBuilder: 'colResumeBuilder',
  emailTools: 'colEmailTools',
  documentEditor: 'colDocumentEditor',
  charts: 'colCharts',
  dataFiles: 'colDataFiles',
  databases: 'colDatabases',
  naturalQuery: 'colNaturalQuery',
  pageChat: 'colPageChat',
  fullBrowser: 'colFullBrowser',
  games: 'colGames',
  subtitles: 'colSubtitles',
  documents: 'colDocuments',
  webPages: 'colWebPages',
  localEngine: 'colLocalEngine',
  autoClips: 'colAutoClips',
  voiceover: 'colVoiceover',
  captions: 'colCaptions',
  timeline: 'colTimeline',
  upscaling: 'colUpscaling',
  denoise: 'colDenoise',
  backgroundRemoval: 'colBackgroundRemoval',
  faceTools: 'colFaceTools',
  objectRemoval: 'colObjectRemoval',
  batch: 'colBatch',
  hostPlugin: 'colHostPlugin',
  captureHooks: 'colCaptureHooks',
  vectorSearch: 'colVectorSearch',
  memoryViewer: 'colMemoryViewer',
  teamSharing: 'colTeamSharing',
  mcpServer: 'colMcpServer',
  mcpGateway: 'colMcpGateway',
  cliTool: 'colCliTool',
  agentPlugin: 'colAgentPlugin',
  approvals: 'colApprovals',
  worktrees: 'colWorktrees',
  prReview: 'colPrReview',
  localDiffReview: 'colLocalDiffReview',
  ciPipeline: 'colCiPipeline',
  securityScan: 'colSecurityScan',
  codeContext: 'colCodeContext',
  livePreview: 'colLivePreview',
  oneClickDeploy: 'colOneClickDeploy',
  dawPlugin: 'colDawPlugin',
  mobileApp: 'colMobileApp',
  audioAnalysis: 'colAudioAnalysis',
  musicGeneration: 'colMusicGeneration',
  midi: 'colMidi',
  modelParallel: 'colModelParallel',
  federated: 'colFederated',
  noCode: 'colNoCode',
  pythonLibrary: 'colPythonLibrary',
  labelImages: 'colLabelImages',
  labelVideo: 'colLabelVideo',
  labelAudio: 'colLabelAudio',
  labelText: 'colLabelText',
  autoLabel: 'colAutoLabel',
  gpuAccel: 'colGpuAccel',
  trainOwn: 'colTrainOwn',
  pretrained: 'colPretrained',
  backtesting: 'colBacktesting',
  liveTrading: 'colLiveTrading',
  paperTrading: 'colPaperTrading',
  scheduledReports: 'colScheduledReports',
  chatWidget: 'colChatWidget',
  sharedInbox: 'colSharedInbox',
  piiRedaction: 'colPiiRedaction',
  promptInjection: 'colPromptInjection',
  secretDetection: 'colSecretDetection',
  proxyMode: 'colProxyMode',
  fileRedaction: 'colFileRedaction',
}
const SEGMENT_KEY: Record<string, CompareUiKey> = {
  'text-to-speech': 'segTts',
  'speech-to-text': 'segStt',
  'voice-agents': 'segAgents',
  'image-video-generation': 'segImageVideo',
  'vision-ocr': 'segVision',
  'inference-engines': 'segEngines',
  'runtimes-managers': 'segRuntimes',
  'routers-gateways': 'segGateways',
  'rag-frameworks': 'segRag',
  'document-chat': 'segDocChat',
  'vector-databases': 'segVector',
  'notes-integrations': 'segNotes',
  'local-search': 'segSearch',
  'document-parsing': 'segDocParsing',
  'desktop-chat': 'segDesktop',
  'mobile-chat': 'segMobile',
  'web-chat': 'segWebSelf',
  assistants: 'segAssistants',
  roleplay: 'segRoleplay',
  'coding-assistants': 'segCoding',
  'agent-frameworks': 'segAgentFw',
  'autonomous-agents': 'segAutonomous',
  'workflow-builders': 'segWorkflow',
  'fine-tuning': 'segFineTune',
  observability: 'segObservability',
  'agent-memory': 'segMemory',
  'mcp-servers-skills': 'segMcp',
  'multi-agent-orchestration': 'segOrchestration',
  'code-review': 'segCodeReview',
  'dev-tools': 'segDevTools',
  'app-builders': 'segAppBuilders',
  'music-audio': 'segMusic',
  'training-frameworks': 'segTraining',
  'data-labeling': 'segLabeling',
  'science-research': 'segScience',
  finance: 'segFinance',
  'chat-app-bots': 'segChatBots',
  'privacy-guardrails': 'segPrivacy',
}
const PRICE_KEY: Record<string, CompareUiKey> = { free: 'priceFree', freemium: 'priceFreemium', paid: 'pricePaid' }
const LOCALITY_KEY: Record<string, CompareUiKey> = { local: 'localityLocal', hybrid: 'localityHybrid', cloud: 'localityCloud' }

function hardwareCell(t: ToolRecord, cs: CompareStrings): string {
  const h = t.hardware
  if (!h) return cs.notStated
  if (h.variesByModel) return cs.hardwareVaries
  if (h.cpuOnly) return cs.hardwareCpu
  if (h.vramGb) return fmt(cs.hardwareVram, { n: h.vramGb })
  if (h.ramGb) return fmt(cs.hardwareRam, { n: h.ramGb })
  return cs.notStated
}

function valueCell(v: CompareValue | undefined, cs: CompareStrings): string {
  if (v === undefined) return cs.notStated
  if (typeof v === 'boolean') return v ? cs.yes : cs.no
  if (Array.isArray(v)) return v.join(', ')
  return String(v)
}

const IF_KEY: Record<string, CompareUiKey> = {
  desktop: 'colDesktopApp',
  cli: 'colCliTool',
  web: 'colWebUi',
  mobile: 'colMobileApp',
  library: 'ifLibrary',
  plugin: 'ifPlugin',
}

function commonCell(t: ToolRecord, key: string, cs: CompareStrings): string {
  switch (key) {
    case 'price':
      return PRICE_KEY[t.price] ? cs[PRICE_KEY[t.price]] : cs.notStated
    case 'license':
      if (!t.license || t.license === 'TODO') return cs.notStated
      {
        // Long multi-license strings (e.g. a dual license with gated features) would stretch the table: show the first
        // clause and an ellipsis; the tool's review has the full terms.
        const label = normalizeLicenseLabel(t.license)
        return label.length > 40 ? `${label.split(',')[0].trim()} …` : label
      }
    case 'platforms':
      return t.platforms && t.platforms.length > 0 ? t.platforms.map((p) => OS_LABEL[p] ?? p).join(', ') : cs.notStated
    case 'locality':
      return LOCALITY_KEY[t.locality] ? cs[LOCALITY_KEY[t.locality]] : cs.notStated
    case 'interfaces': {
      const labels = (t.interfaces ?? []).map((i) => (IF_KEY[i] ? cs[IF_KEY[i]] : null)).filter((x): x is string => !!x)
      return labels.length > 0 ? labels.join(', ') : cs.notStated
    }
    case 'hardware':
      return hardwareCell(t, cs)
    case 'version':
      return t.pqReview?.version ?? cs.notStated
    default:
      return cs.notStated
  }
}

function inSegment(t: ToolRecord, seg: CompareSegment): boolean {
  if (seg.tools) return seg.tools.includes(t.slug)
  return t.categories.some((c) => seg.subs.includes(c)) && (!seg.interfaces || t.interfaces.some((i) => seg.interfaces!.includes(i)))
}

/** A guide is only linked once it is publicly indexable, so nothing points at a draft. */
function publishedGuideSlug(group: CategoryGroupKey): string | null {
  const slug = CATEGORY_COMPARE_ARTICLE[group]
  return slug && POWER_LLM_PUBLISHED_SLUGS.has(slug) ? slug : null
}

function segmentData(seg: CompareSegment, cs: CompareStrings): CompareSegmentData {
  const columns: CompareColumn[] = [
    ...COMMON_COLUMNS.map((c) => ({ key: c.key, label: COLUMN_KEY[c.key] ? cs[COLUMN_KEY[c.key]] : c.label })),
    ...seg.attributes.map((a) => ({ key: a.key, label: COLUMN_KEY[a.key] ? cs[COLUMN_KEY[a.key]] : a.label })),
  ]
  const rows: CompareRow[] = localAiApps
    .filter((t) => inSegment(t, seg) && reviewUrlSlug(t))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((t) => {
      const cells: Record<string, string> = {}
      for (const c of COMMON_COLUMNS) cells[c.key] = commonCell(t, c.key, cs)
      for (const a of seg.attributes) cells[a.key] = valueCell(t.compare?.[a.key], cs)
      return { slug: t.slug, name: t.name, url: t.url, reviewPath: reviewPath(t), siteUrl: t.url ? `https://${t.url}` : null, cells }
    })
  const key = seg.labelKey ?? SEGMENT_KEY[seg.key]
  return { key: seg.key, label: key ? cs[key] : seg.label, columns, rows }
}

function compareData(group: CategoryGroupKey, segs: CompareSegment[], articleSlug: string | null, label: string, cs: CompareStrings): CategoryCompareData {
  return {
    group,
    ui: {
      tool: cs.tool,
      review: cs.review,
      readReview: cs.readReview,
      expandTable: cs.expandTable,
      copyTable: cs.copyTable,
      copied: cs.copied,
      copyFailed: cs.copyFailed,
      close: cs.close,
      notStatedNote: cs.notStatedNote,
      chooseTools: cs.chooseTools,
      readFullReviews: cs.readFullReviews,
      selectAtLeastTwo: cs.selectAtLeastTwo,
      readFullComparison: cs.readFullComparison,
    },
    label,
    articleSlug,
    segments: segs.map((seg) => segmentData(seg, cs)),
  }
}

/** The group guide: every segment of the group that has no topic page of its own. */
export function buildCategoryCompareData(group: CategoryGroupKey, lang: Language | string = 'en'): CategoryCompareData {
  return compareData(group, COMPARE_SEGMENTS[group].filter((s) => !s.article), publishedGuideSlug(group), groupLabel(group, lang), compareStrings(lang))
}

/** A topic comparison page (a segment with `article`), or undefined when `slug` is not one. */
export function buildArticleCompareData(slug: string, lang: Language | string = 'en'): CategoryCompareData | undefined {
  const cs = compareStrings(lang)
  for (const group of Object.keys(COMPARE_SEGMENTS) as CategoryGroupKey[]) {
    const segs = COMPARE_SEGMENTS[group].filter((s) => s.article === slug)
    if (segs.length === 0) continue
    const first = segs[0]!
    return compareData(group, segs, POWER_LLM_PUBLISHED_SLUGS.has(slug) ? slug : null, first.labelKey ? cs[first.labelKey] : first.label, cs)
  }
  return undefined
}

/** Platform roundups (hand-written guides) that also show every reviewed tool listing that platform. */
const PLATFORM_ROUNDUP: Record<string, OSKey> = {
  'best-local-llm-apps-iphone-2026': 'ios',
  'best-local-llm-apps-android-2026': 'android',
  'best-local-llm-apps-mac': 'mac',
}

/**
 * Self-filling "all apps for this platform" table for a platform roundup (undefined for every other slug).
 * One tab per top-level category group, rows = every directory tool with a published review that lists the
 * platform, so a new app appears here without anyone editing the nine-language roundup text.
 */
export function buildPlatformRoundupData(slug: string, lang: Language | string = 'en'): CategoryCompareData | undefined {
  const platform = PLATFORM_ROUNDUP[slug]
  if (!platform) return undefined
  const cs = compareStrings(lang)
  const keys = ['price', 'license', 'platforms', 'version'] as const
  const columns: CompareColumn[] = keys.map((k) => ({ key: k, label: COLUMN_KEY[k] ? cs[COLUMN_KEY[k]] : k }))
  const byGroup = new Map<CategoryGroupKey, CompareRow[]>()
  for (const t of localAiApps) {
    if (!t.platforms?.includes(platform) || !reviewUrlSlug(t)) continue
    const group = CATEGORY_SUB_GROUP[t.categories[0]]
    if (!group) continue
    const cells: Record<string, string> = {}
    for (const k of keys) cells[k] = commonCell(t, k, cs)
    const row: CompareRow = { slug: t.slug, name: t.name, url: t.url, reviewPath: reviewPath(t), siteUrl: t.url ? `https://${t.url}` : null, cells }
    byGroup.set(group, [...(byGroup.get(group) ?? []), row])
  }
  const groups = [...byGroup.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))
  if (groups.length === 0) return undefined
  const base = compareData(groups[0]![0], [], null, groupLabel(groups[0]![0], lang), cs)
  return {
    ...base,
    segments: groups.map(([group, rows]) => ({
      key: group,
      label: groupLabel(group, lang),
      columns,
      rows: rows.sort((a, b) => a.name.localeCompare(b.name)),
    })),
  }
}

/** Directory apps that belong on a "best X" list page: reviewed, not cloud-only, not archived, matching the list's filter. */
export function listRoundupTools(slug: string): ToolRecord[] {
  const f = LIST_ROUNDUP[slug]
  if (!f) return []
  return localAiApps
    .filter((t) => {
      if (!reviewUrlSlug(t) || t.locality === 'cloud' || t.upstreamStatus?.state === 'archived') return false
      if (f.exclude?.includes(t.slug)) return false
      if (f.include?.includes(t.slug)) return true
      if (f.openSource && !(t.price === 'free' && isPlainOpenSourceLicense(t.license))) return false
      if (f.localOnly && t.locality !== 'local') return false
      return t.categories.some((c) => f.cats.includes(c)) && (!f.plat || !!t.platforms?.includes(f.plat))
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * Last update line for a list-page table row. Every app with a recorded date shows it; an app with no update for 3+ months
 * also carries the warning, with the same thresholds and the same localized wording as the directory tile and table
 * (getAppActivity: more than 90 days = quiet, more than 180 = dead). No recorded date = no marker, never "no update".
 * Date-based on purpose, like the picks' facts line in list-kit.ts (isQuiet): the owner's time-limited `staleWarningSnoozeUntil`
 * that the tile honours (getToolActivity) is NOT applied here, so a list page never says less than the date shows.
 * The date goes through formatDisplayDate in the page language.
 */
function updateMark(t: ToolRecord, lang: Language | string): CompareRow['update'] {
  const l = lang as Language
  const date = formatDisplayDate(t.lastUpstreamUpdate, l)
  if (!date) return undefined
  const text = `${directoryT('appLastUpdateLabel', l)}: ${date}`
  const activity = getAppActivity(t.lastUpstreamUpdate)
  if (activity !== 'quiet' && activity !== 'dead') return { text }
  return { text, warn: { dead: activity === 'dead', badge: directoryT(activity === 'dead' ? 'appDeadBadge' : 'appQuietBadge', l) } }
}

/**
 * Self-filling "all apps on this list" table for a list page (undefined for every other slug). One tab, rows = listRoundupTools.
 * Each row shows the app's last update date under its name, with the tile's warning when the app is quiet or dead (CompareRow.update).
 */
export function buildListRoundupData(slug: string, lang: Language | string = 'en'): CategoryCompareData | undefined {
  const f = LIST_ROUNDUP[slug]
  if (!f) return undefined
  const cs = compareStrings(lang)
  const keys = ['price', 'license', 'platforms', 'locality', ...(f.columns ?? [])] as const
  const columns: CompareColumn[] = keys.map((k) => ({ key: k, label: COLUMN_KEY[k] ? cs[COLUMN_KEY[k]] : k }))
  const rows: CompareRow[] = listRoundupTools(slug).map((t) => {
    const cells: Record<string, string> = {}
    for (const k of keys) cells[k] = commonCell(t, k, cs)
    const update = updateMark(t, lang)
    return { slug: t.slug, name: t.name, url: t.url, reviewPath: reviewPath(t), siteUrl: t.url ? `https://${t.url}` : null, cells, ...(update ? { update } : {}) }
  })
  if (rows.length === 0) return undefined
  const group = CATEGORY_SUB_GROUP[listRoundupTools(slug)[0]!.categories[0]] ?? ('voice-audio' as CategoryGroupKey)
  const base = compareData(group, [], null, groupLabel(group, lang), cs)
  return { ...base, segments: [{ key: slug, label: base.label, columns, rows }] }
}

/** Any segment of a group by key, topic-page segments included (for the list helpers below). */
function segmentRows(group: CategoryGroupKey, segmentKey: string): CompareRow[] {
  const seg = COMPARE_SEGMENTS[group].find((s) => s.key === segmentKey)
  return seg ? segmentData(seg, compareStrings('en')).rows : []
}

/**
 * Number of rows each comparison tab renders, keyed by segment key. Articles interpolate these into their
 * "N tools compared" copy so the text always equals what the table shows (same rows as buildCategoryCompareData).
 */
export function compareSegmentCounts(group: CategoryGroupKey): Record<string, number> {
  return Object.fromEntries(buildCategoryCompareData(group, 'en').segments.map((s) => [s.key, s.rows.length]))
}

/**
 * Price and normalized-license tallies over the rows each comparison tab renders (same rows as the table),
 * for article prose such as "11 are free, 5 freemium". Keyed by segment key; license keys are the labels
 * the table shows (normalizeLicenseLabel).
 */
export function compareSegmentFacts(
  group: CategoryGroupKey,
): Record<string, { count: number; price: { free: number; freemium: number; paid: number }; license: Record<string, number> }> {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const out: Record<string, { count: number; price: { free: number; freemium: number; paid: number }; license: Record<string, number> }> = {}
  for (const seg of buildCategoryCompareData(group, 'en').segments) {
    const price = { free: 0, freemium: 0, paid: 0 }
    const license: Record<string, number> = {}
    for (const r of seg.rows) {
      const t = bySlug.get(r.slug)
      if (!t) continue
      if (t.price in price) price[t.price as keyof typeof price]++
      if (t.license && t.license !== 'TODO') {
        const label = normalizeLicenseLabel(t.license)
        license[label] = (license[label] ?? 0) + 1
      }
    }
    out[seg.key] = { count: seg.rows.length, price, license }
  }
  return out
}

/**
 * How many rows of each comparison tab have an attribute documented as true (the "Yes" cells), keyed by segment key
 * then attribute key. Articles interpolate these into "N document MCP support" copy so it always equals the table.
 */
export function compareSegmentAttrCounts(group: CategoryGroupKey): Record<string, Record<string, number>> {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const out: Record<string, Record<string, number>> = {}
  for (const seg of buildCategoryCompareData(group, 'en').segments) {
    const counts: Record<string, number> = {}
    const attrKeys = new Set<string>()
    for (const r of seg.rows) for (const k of Object.keys(bySlug.get(r.slug)?.compare ?? {})) attrKeys.add(k)
    for (const k of attrKeys) counts[k] = seg.rows.filter((r) => bySlug.get(r.slug)?.compare?.[k] === true).length
    out[seg.key] = counts
  }
  return out
}

/**
 * Tools of one comparison tab (same rows as the table) whose normalized license label is one of `licenses`,
 * as a localized "A, B and C" markdown list linking each tool's review. Tool names are language-neutral, so the
 * sentence around the list stays translated while the names can never go stale.
 */
export function compareToolsByLicense(group: CategoryGroupKey, segmentKey: string, licenses: string[], lang: Language | string = 'en'): string {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const rows = segmentRows(group, segmentKey).filter((r) => {
    const t = bySlug.get(r.slug)
    return !!t && !!t.license && t.license !== 'TODO' && licenses.includes(normalizeLicenseLabel(t.license))
  })
  const prefix = lang === 'en' ? '' : `/${lang}`
  return formatToolList(rows.map((r) => (r.reviewPath ? `[${r.name}](${prefix}${r.reviewPath})` : r.name)), lang)
}

/**
 * Tools of one comparison tab (same rows as the table) that document `attrKey` as true (the "Yes" cells), as a localized
 * "A, B and C" markdown list linking each tool's review. Same rule as compareSegmentAttrCounts, so a list in article prose
 * always names exactly as many tools as the matching count states. Callers need at least two matches for the plural verb
 * in the surrounding sentence to read correctly.
 */
export function compareToolsByAttr(group: CategoryGroupKey, segmentKey: string, attrKey: string, lang: Language | string = 'en'): string {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const rows = segmentRows(group, segmentKey).filter((r) => bySlug.get(r.slug)?.compare?.[attrKey] === true)
  const prefix = lang === 'en' ? '' : `/${lang}`
  return formatToolList(rows.map((r) => (r.reviewPath ? `[${r.name}](${prefix}${r.reviewPath})` : r.name)), lang)
}

function formatToolList(parts: string[], lang: Language | string): string {
  // en-GB: "A, B and C" without the Oxford comma, matching the rest of the site's copy.
  const tag = lang === 'pt' ? 'pt-BR' : lang === 'en' ? 'en-GB' : String(lang)
  return new Intl.ListFormat(tag, { style: 'long', type: 'conjunction' }).format(parts)
}

/**
 * Names of the tools that appear in both of two tabs of one group's comparison (same rows as the tables), as a localized
 * "A, B and C" list. For copy such as "X and Y do both text-to-speech and speech-to-text, so they appear in both tables".
 */
export function compareToolsInBothSegments(group: CategoryGroupKey, segmentA: string, segmentB: string, lang: Language | string = 'en'): string {
  const segs = buildCategoryCompareData(group, 'en').segments
  const a = segs.find((s) => s.key === segmentA)?.rows ?? []
  const inB = new Set((segs.find((s) => s.key === segmentB)?.rows ?? []).map((r) => r.slug))
  return formatToolList(a.filter((r) => inB.has(r.slug)).map((r) => r.name), lang)
}

/** Distinct tools across all tabs of a group's comparison (a tool in two tabs counts once). */
export function compareGroupTotal(group: CategoryGroupKey): number {
  return new Set(buildCategoryCompareData(group, 'en').segments.flatMap((s) => s.rows.map((r) => r.slug))).size
}

/** Groups that have at least one comparison segment defined (the homepage tool only offers these). */
export function getComparableGroups(lang: Language | string = 'en'): CategoryCompareData[] {
  return (Object.keys(COMPARE_SEGMENTS) as CategoryGroupKey[])
    .filter((g) => COMPARE_SEGMENTS[g].some((s) => !s.article))
    .map((g) => buildCategoryCompareData(g, lang))
}

/**
 * For a tool's review page: the category guide it appears in plus up to four sibling tools from the
 * same segment that have their own review (the FeatureAppPost "Competitors" cap of 4).
 */
export function getCategoryLinksForReview(
  reviewSlug: string,
  lang: Language | string = 'en',
): {
  /** Every comparison guide this tool belongs to (one per category group; a tool can be in several). */
  guides: { label: string; slug: string | null }[]
  siblings: { name: string; reviewPath: string }[]
  ui: { blockTitle: string; blockComparedIn: string; blockCategory: string; blockAlsoReviewed: string }
} | null {
  const cs = compareStrings(lang)
  const tool = localAiApps.find((t) => reviewUrlSlug(t) === reviewSlug)
  if (!tool) return null
  const guides: { label: string; slug: string | null }[] = []
  let siblings: { name: string; reviewPath: string }[] = []
  for (const group of Object.keys(COMPARE_SEGMENTS) as CategoryGroupKey[]) {
    const matching = COMPARE_SEGMENTS[group].filter((s) => inSegment(tool, s))
    // A topic page that names the tool replaces the group guide of that group.
    const seg = matching.find((s) => s.article) ?? matching[0]
    if (!seg) continue
    // Sibling reviews come from the first matching segment only (the FeatureAppPost "Competitors" cap of 4).
    if (guides.length === 0) {
      siblings = localAiApps
        .filter((t) => t.slug !== tool.slug && reviewUrlSlug(t) && inSegment(t, seg))
        .sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0))
        .slice(0, 4)
        .map((t) => ({ name: t.name, reviewPath: reviewPath(t)! }))
    }
    const labelKey = seg.labelKey ?? SEGMENT_KEY[seg.key]
    const segLabel = labelKey ? cs[labelKey] : seg.label
    const slug = seg.article ? (POWER_LLM_PUBLISHED_SLUGS.has(seg.article) ? seg.article : null) : publishedGuideSlug(group)
    guides.push({ label: seg.article ? segLabel : `${groupLabel(group, lang)} — ${segLabel}`, slug })
  }
  if (guides.length === 0) return null
  return {
    guides,
    siblings,
    ui: { blockTitle: cs.blockTitle, blockComparedIn: cs.blockComparedIn, blockCategory: cs.blockCategory, blockAlsoReviewed: cs.blockAlsoReviewed },
  }
}

/**
 * Tools of one comparison tab with the given price, as the same localized linked list as compareToolsByAttr
 * (empty string when there are none).
 */
export function compareToolsByPrice(group: CategoryGroupKey, segmentKey: string, price: 'free' | 'freemium' | 'paid', lang: Language | string = 'en'): string {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  const rows = segmentRows(group, segmentKey).filter((r) => bySlug.get(r.slug)?.price === price)
  const prefix = lang === 'en' ? '' : `/${lang}`
  return formatToolList(rows.map((r) => (r.reviewPath ? `[${r.name}](${prefix}${r.reviewPath})` : r.name)), lang)
}

/** Every tool of one comparison tab with its last upstream update (ISO date or null), in table order. */
export function compareSegmentTools(group: CategoryGroupKey, segmentKey: string): { name: string; reviewPath: string | null; lastUpdate: string | null }[] {
  const bySlug = new Map(localAiApps.map((t) => [t.slug, t]))
  return segmentRows(group, segmentKey).map((r) => ({ name: r.name, reviewPath: r.reviewPath, lastUpdate: bySlug.get(r.slug)?.lastUpstreamUpdate ?? null }))
}
