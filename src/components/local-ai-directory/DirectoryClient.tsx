'use client'

// Local AI App Directory — interactive hub for the local-llm-software-directory-2026
// slug (Phase 3 of /Users/hanskuepper/.claude/plans/see-the-directory-page-virtual-cocke.md).
//
// Follows the same convention as PowerLocalLLMPostClient.tsx: `lang` is a
// REQUIRED prop resolved server-side from the URL path, never a useLang()
// call, so crawlers see the correct language on every locale URL immediately
// (see that file's header comment / CLAUDE.md "Server-to-Client Language
// Handoff" section for why).
//
// Integration into page-helpers.tsx (rendering this instead of the standard
// section renderer for this one slug) is a deliberately separate follow-up
// step — this file only builds the UI in isolation.

import { useEffect, useMemo, useRef, useState } from 'react'
import type { Language } from '@/lib/blog/blogContent'
import type { ToolRecord } from '@/lib/power-local-llm/apps/types'
import { McpConnectPanel } from './McpConnectPanel'
import { CloudAlternativeLookup } from './CloudAlternativeLookup'
import { DirSectionHeading } from './DirSectionHeading'
import { StatsBar } from './StatsBar'
import { WantChips, WANT_ORDER } from './WantChips'
import { SubcategoryChips } from './SubcategoryChips'
import { FilterBar } from './FilterBar'
import { ActiveFilterChips } from './ActiveFilterChips'
import { ToolCard } from './ToolCard'
import { ToolTable } from './ToolTable'
import { ToolDrawer } from './ToolDrawer'
import { trackDirectoryAppView } from '@/lib/tracking/usage'
import { HardwareProfileWidget } from './HardwareProfileWidget'
import { SearchIcon, GridIcon, TableIcon, CloseIcon, ChevronRightIcon } from './icons'
import { countByLocality, countsForGroup, countsForUses, filterTools, sortTools } from './filters'
import { detectDefaultMachine, readStoredMachine, writeStoredMachine, readStoredProfile } from './hardware'
import { emptyFilterState, machineCategory, type FilterState, type HardwareProfile, type MachineCategory, type MachineType, type SortDir, type SortKey, type ViewMode } from './types'
import { cn } from '@/lib/utils'
import { t, machineLabelsFromUi, deviceCategoryLabelsFromUi, type DirUi } from './directory-ui-client'
import { CATEGORY_GROUPS, CATEGORY_SUB_LABEL } from '@/lib/power-local-llm/apps/categories'
import { INSTALL_EFFORT_KEYS } from '@/lib/power-local-llm/apps/types'

const DESKTOP_MACHINES: readonly MachineType[] = ['dgpu', 'apple', 'cpu']
const MOBILE_MACHINES: readonly MachineType[] = ['ios', 'android']

const OS_FILTER_VALUES: readonly string[] = ['mac', 'win', 'linux', 'ios', 'ipados', 'watchos', 'android', 'web', 'selfhosted', 'rpi']
const PRICE_FILTER_VALUES: readonly string[] = ['free', 'freemium', 'paid']
const INSTALL_FILTER_VALUES: readonly string[] = INSTALL_EFFORT_KEYS

// Reads a filtered-view deep link produced by the MCP server's search_apps/
// get_app_details "directoryUrl" (see src/lib/power-local-llm/app-search.ts's
// directoryUrlFor) — e.g. /directory?category=editing-upscaling&os=mac&price=free. Same one-time
// hydration-divergence pattern as `want`/`hw` below: server always sees no
// params, client may diverge once on first render. Unknown/invalid values
// are dropped rather than passed through blindly.
function filtersFromUrl(): FilterState {
  const state = emptyFilterState()
  if (typeof window === 'undefined') return state
  const params = new URLSearchParams(window.location.search)
  const category = params.get('category')
  if (category && category in CATEGORY_SUB_LABEL) state.category.add(category)
  const group = params.get('group')
  if (group) CATEGORY_GROUPS.find((g) => g.key === group)?.subs.forEach((sub) => state.category.add(sub))
  const os = params.get('os')
  if (os && OS_FILTER_VALUES.includes(os)) state.platforms.add(os)
  const price = params.get('price')
  if (price && PRICE_FILTER_VALUES.includes(price)) state.price.add(price)
  const install = params.get('install')
  if (install && INSTALL_FILTER_VALUES.includes(install)) state.install.add(install)
  return state
}

// page-redesign-v2.md §4 step 3: "24 cards, then 'Show 24 more · N remaining'"
const PAGE_SIZE = 24

interface Props {
  apps: ToolRecord[]
  lang: Language
  /** Resolved server-side via directory-i18n.ts's `resolveAll(lang)` (see page-helpers.tsx) —
   *  keeps the full 9-language DIR_UI dictionary out of this client bundle. */
  ui: DirUi
}

export function DirectoryClient({ apps, lang, ui }: Props) {
  const MACHINE_LABEL = useMemo(() => machineLabelsFromUi(ui), [ui])
  const DEVICE_CATEGORY_LABEL = useMemo(() => deviceCategoryLabelsFromUi(ui), [ui])
  const [search, setSearch] = useState('')
  // Deep-linkable from `?want=<UseCaseKey>` (e.g. /directory?want=docs), so
  // pages like About can send a reader straight into a pre-filtered view
  // instead of a bare /directory link. Same one-time hydration-divergence
  // pattern as `machine`/`profile` below: server always sees null, client
  // may diverge once on first render. Invalid/unknown values are ignored.
  const [want, setWant] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    const fromUrl = new URLSearchParams(window.location.search).get('want')
    return fromUrl && (WANT_ORDER as readonly string[]).includes(fromUrl) ? fromUrl : null
  })
  // category/os/price filters, deep-linkable from `?category=`/`?os=`/`?price=`
  // (see filtersFromUrl above) alongside the pre-existing `?want=`.
  const [filters, setFilters] = useState<FilterState>(filtersFromUrl)
  // Scroll the pre-filtered result into view once, only when `want` or a
  // category/os/price filter arrived via the URL (not from a viewer's own
  // chip/checkbox click a moment later).
  useEffect(() => {
    const hasUrlFilters = filters.category.size > 0 || filters.platforms.size > 0 || filters.price.size > 0
    if (want || hasUrlFilters) document.getElementById('directory-toolbar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else if (hwWidgetExpanded) document.getElementById('hw-profile-widget')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const [view, setView] = useState<ViewMode>('cards')
  const [sortKey, setSortKey] = useState<SortKey>('category')
  const [sortDir, setSortDir] = useState<SortDir>('asc')
  // Machine choice: default from navigator.platform, override from any
  // previously-persisted viewer choice. A lazy useState initializer (not an
  // effect) so this resolves on first client render with no extra re-render
  // — server render always sees `typeof window === 'undefined'` and falls
  // back to 'dgpu', which is an acceptable one-time hydration divergence for
  // a per-viewer convenience preference like this one.
  const [machine, setMachine] = useState<MachineType>(() => {
    if (typeof window === 'undefined') return 'dgpu'
    return readStoredMachine() ?? detectDefaultMachine()
  })
  // Precise hardware profile — a separate, opt-in layer on top of `machine`
  // above (see hardware.ts's readStoredProfile/writeStoredProfile). Same
  // lazy-initializer pattern as `machine`: never written automatically, only
  // ever from the widget's explicit "Save my setup" click.
  const [profile, setProfile] = useState<HardwareProfile | null>(() => {
    if (typeof window === 'undefined') return null
    return readStoredProfile()
  })
  // Deep-linkable from `?hw=1` (e.g. /directory?hw=1#hw-profile-widget) — opens
  // the "your setup" panel expanded on load instead of the collapsed summary
  // link, so a reader sent here from a hardware-specific prompt (About
  // page's "What runs on my hardware?" / "I have 16 GB of RAM" links) sees
  // the real input fields immediately and is one "Save my setup" click from
  // a badged view, not two. Same lazy-init pattern as `want` above. The
  // TTDSG explicit-consent requirement is untouched by this — nothing is
  // written to localStorage until that click; this only pre-opens the form.
  const [hwWidgetExpanded, setHwWidgetExpanded] = useState(() => {
    if (typeof window === 'undefined') return false
    return new URLSearchParams(window.location.search).get('hw') === '1'
  })
  const requestHardwareProfile = () => {
    setHwWidgetExpanded(true)
    document.getElementById('hw-profile-widget')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  // Deep-linkable from `?tool=<slug>` (the review pages' "View X in the
  // directory" and similar-tool links): opens that tool's drawer on load. Same
  // one-time hydration-divergence pattern as `want`/`hw` above — the server
  // always sees null; an unknown slug is ignored rather than passed through.
  const [openSlug, setOpenSlug] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    const fromUrl = new URLSearchParams(window.location.search).get('tool')
    return fromUrl && apps.some((a) => a.slug === fromUrl) ? fromUrl : null
  })
  // Client-side navigation (a <Link> from a review page, the About page, ...) renders this component
  // BEFORE the router has updated window.location, so the lazy initialisers above read the PREVIOUS
  // URL and miss every deep-link param — the link "worked" but opened the bare directory. Effects run
  // after the URL has committed, so re-read it once on mount and apply whatever the initialisers
  // missed. Direct loads are unaffected (the initialisers already matched), and a value the viewer
  // already chose is never overridden.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    let scroll = false

    const tool = params.get('tool')
    if (tool && apps.some((a) => a.slug === tool)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpenSlug((cur) => cur ?? tool)
    }
    const wantParam = params.get('want')
    if (wantParam && (WANT_ORDER as readonly string[]).includes(wantParam)) {
      setWant((cur) => cur ?? wantParam)
      scroll = true
    }
    const fromUrl = filtersFromUrl()
    if (fromUrl.category.size || fromUrl.platforms.size || fromUrl.price.size || fromUrl.install.size) {
      setFilters((cur) => (cur.category.size || cur.platforms.size || cur.price.size || cur.install.size ? cur : fromUrl))
      scroll = true
    }
    if (params.get('hw') === '1') setHwWidgetExpanded(true)
    if (scroll) document.getElementById('directory-toolbar')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // Mount-only on purpose: `apps` is a static prop and the filters/state are read via updaters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  // Filter panel collapsed by default (page-redesign-v2.md §2: "sticky
  // filter bar ... panel (collapsed by default)").
  const [filtersOpen, setFiltersOpen] = useState(false)
  // The device/machine/hardware/sort/view-mode controls collapse under their
  // own toggle on narrow screens only (see the min-[560px]:flex override on
  // the wrapper below, which forces them back open regardless of this state
  // once the layout switches from stacked to row-wrapped). Below that width,
  // every one of these controls used to render full-width in the single
  // stacked column and sit inside the sticky header, so the header alone
  // could fill most of a phone's viewport before any tool card was visible —
  // this state exists so a mobile viewer can collapse that block down to just
  // the Filters button and search bar, and expand it back only when needed.
  const [mobileOptionsOpen, setMobileOptionsOpen] = useState(false)
  // Card-view pagination — resets to one page whenever the visible set
  // could change shape (search/want/filters/sort), so "Show more" always
  // starts from a stable first page instead of an arbitrary offset.
  const [shown, setShown] = useState(PAGE_SIZE)

  const handleMachineChange = (next: MachineType) => {
    setMachine(next)
    writeStoredMachine(next)
  }

  // Derived, not separate state — the device category is always implied by
  // whichever MachineType is currently selected (see machineCategory), so
  // there is only ever one source of truth to keep in sync.
  const deviceCategory = machineCategory(machine)
  const handleDeviceCategoryChange = (next: MachineCategory) => {
    if (next === deviceCategory) return
    // Switching category needs a concrete MachineType to land on — first
    // option in that category's list, same as the coarse per-platform
    // guesses detectDefaultMachine makes on first load.
    handleMachineChange(next === 'mobile' ? 'ios' : 'dgpu')
  }

  // "Only apps that run on my machine" — on by default, so a Mac owner never
  // sees Windows-only tools. Per-viewer convenience, not persisted.
  const [fitMyMachine, setFitMyMachine] = useState(true)
  const fit = useMemo(() => (fitMyMachine ? { machine, profile } : null), [fitMyMachine, machine, profile])
  const query = useMemo(() => ({ filters, search, want, fit }), [filters, search, want, fit])

  const filtered = useMemo(() => filterTools(apps, query), [apps, query])
  const sorted = useMemo(() => sortTools(filtered, sortKey, sortDir, machine), [filtered, sortKey, sortDir, machine])

  const countsByGroup = useMemo(() => {
    const groups: (keyof FilterState)[] = ['category', 'locality', 'engine', 'interface', 'worksWith', 'platforms', 'price', 'install', 'mcp', 'api']
    return Object.fromEntries(groups.map((g) => [g, countsForGroup(apps, query, g)])) as Record<keyof FilterState, ReturnType<typeof countsForGroup>>
  }, [apps, query])

  const wantCounts = useMemo(() => countsForUses(apps, { filters, search, fit }), [apps, filters, search, fit])

  const localityCounts = useMemo(() => countByLocality(filtered), [filtered])

  const hasActiveFilters = Object.values(filters).some((s) => s.size > 0) || want != null || search.trim() !== ''

  const resetPaging = () => setShown(PAGE_SIZE)

  const clearAllFilters = () => {
    setFilters(emptyFilterState())
    setWant(null)
    setSearch('')
    resetPaging()
  }

  const clearOneFilter = (group: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const next = new Set(prev[group])
      next.delete(value)
      return { ...prev, [group]: next }
    })
    resetPaging()
  }

  const clearCategoryFilters = () => {
    setFilters((prev) => ({ ...prev, category: new Set() }))
    resetPaging()
  }

  const toggleFilter = (group: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const next = new Set(prev[group])
      if (next.has(value)) next.delete(value)
      else next.add(value)
      return { ...prev, [group]: next }
    })
    resetPaging()
  }

  const handleWant = (value: string | null) => {
    setWant(value)
    resetPaging()
  }

  const handleSearch = (value: string) => {
    setSearch(value)
    resetPaging()
  }

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir(key === 'name' || key === 'category' ? 'asc' : 'desc')
    }
    resetPaging()
  }

  const openTool = sorted.find((a) => a.slug === openSlug) ?? apps.find((a) => a.slug === openSlug) ?? null

  // Anonymous usage event (Umami): an app drawer was opened (also when the page was opened with the app in the URL).
  const lastViewedSlug = useRef<string | null>(null)
  const openToolSlug = openTool?.slug ?? null
  useEffect(() => {
    if (openToolSlug && openToolSlug !== lastViewedSlug.current) trackDirectoryAppView(openToolSlug)
    lastViewedSlug.current = openToolSlug
  }, [openToolSlug])
  const visibleRows = view === 'cards' ? sorted.slice(0, shown) : sorted
  const remaining = sorted.length - shown

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {lang === 'en' && <McpConnectPanel />}
      <section id="directory-goal" aria-labelledby="directory-goal-title" className="mb-12 scroll-mt-24">
        <DirSectionHeading index={1} tone="azure" id="directory-goal-title" intro={t('secGoalIntro', ui)}>
          {t('secGoalTitle', ui)}
        </DirSectionHeading>
        <div id="directory-toolbar" className="space-y-4 scroll-mt-24">
          <WantChips counts={wantCounts} selected={want} onSelect={handleWant} ui={ui} />
          {want && (
            <SubcategoryChips
              counts={countsByGroup.category.filter((c) => c.count > 0 || filters.category.has(c.value))}
              selected={filters.category}
              onToggle={(value) => toggleFilter('category', value)}
              onClear={clearCategoryFilters}
              lang={lang}
              ui={ui}
            />
          )}
        </div>
      </section>

      <CloudAlternativeLookup
        apps={apps}
        lang={lang}
        ui={ui}
        onOpenTool={setOpenSlug}
        onBrowseApps={handleWant}
      />

      <div id="directory-all" className="scroll-mt-24">
        <DirSectionHeading index={3} tone="indigo" intro={t('secAllIntro', ui)}>
          {t('secAllTitle', ui)}
        </DirSectionHeading>
        <div className="mb-4">
          <StatsBar total={apps.length} visible={sorted.length} byLocality={localityCounts} lang={lang} onShowAll={fitMyMachine ? () => { setFitMyMachine(false); resetPaging() } : undefined} />
        </div>
      </div>

      {/* Sticky top filter bar — replaces the old left sidebar (audit item
          #2). Collapsible panel + active-filter chips underneath. */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 border-b border-hub-violet-edge">
        <div className="flex flex-col min-[560px]:flex-row min-[560px]:flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
            aria-controls="local-ai-filter-panel"
            className={cn(
              'inline-flex items-center gap-1.5 rounded-[10px] border px-3 py-2 text-sm font-medium shrink-0',
              filtersOpen ? 'bg-hub-violet text-white border-hub-violet' : 'bg-white text-text-primary border-hub-violet-edge hover:bg-hub-violet-tint'
            )}
          >
            {t('filtersButton', ui)} {hasActiveFilters && !filtersOpen && <span className="text-xs">●</span>}
          </button>

          <div className="relative flex-1 min-w-[200px]">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-secondary/60" />
            <input
              type="text"
              aria-label={t('searchAriaLabel', ui)}
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={t('searchPlaceholder', ui)}
              className="w-full rounded-[10px] border border-hub-violet-edge bg-white pl-9 pr-9 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            {search && (
              <button
                type="button"
                onClick={() => handleSearch('')}
                aria-label={t('clearSearchAriaLabel', ui)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-secondary/60 hover:text-text-secondary"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOptionsOpen((o) => !o)}
            aria-expanded={mobileOptionsOpen}
            aria-controls="local-ai-mobile-options"
            className="min-[560px]:hidden inline-flex items-center justify-between gap-1.5 rounded-[10px] border border-hub-violet-edge bg-white px-3 py-2 text-sm font-medium text-text-primary hover:bg-hub-violet-tint"
          >
            {t('moreOptionsButton', ui)}
            <ChevronRightIcon className={cn('h-4 w-4 shrink-0 transition-transform', mobileOptionsOpen && 'rotate-90')} />
          </button>

          <div
            id="local-ai-mobile-options"
            className={cn(
              mobileOptionsOpen ? 'flex' : 'hidden',
              'flex-col gap-3 w-full min-[560px]:contents'
            )}
          >
          <label className="flex items-center gap-2 text-sm">
            <span className="text-text-secondary shrink-0">{t('deviceCategoryLabel', ui)}</span>
            <div className="inline-flex rounded-[10px] border border-hub-violet-edge overflow-hidden shrink-0" role="group" aria-label={t('deviceCategoryLabel', ui)}>
              {(['desktop', 'mobile'] as MachineCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleDeviceCategoryChange(cat)}
                  aria-pressed={deviceCategory === cat}
                  className={cn(
                    'px-3 py-2 text-sm font-medium',
                    cat === 'mobile' && 'border-s border-hub-violet-edge',
                    deviceCategory === cat ? 'bg-hub-violet text-white' : 'bg-white text-text-secondary hover:bg-hub-violet-tint'
                  )}
                >
                  {DEVICE_CATEGORY_LABEL[cat]}
                </button>
              ))}
            </div>
          </label>

          <label className="flex items-center gap-2 text-sm">
            <span className="text-text-secondary shrink-0">
              {t(deviceCategory === 'mobile' ? 'myPhoneLabel' : 'myMachineLabel', ui)}
            </span>
            <select
              value={machine}
              onChange={(e) => handleMachineChange(e.target.value as MachineType)}
              className="rounded-[10px] border border-hub-violet-edge bg-white px-2.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            >
              {(deviceCategory === 'mobile' ? MOBILE_MACHINES : DESKTOP_MACHINES).map((m) => (
                <option key={m} value={m}>{MACHINE_LABEL[m]}</option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
            <input
              type="checkbox"
              checked={fitMyMachine}
              onChange={(e) => { setFitMyMachine(e.target.checked); resetPaging() }}
              className="h-4 w-4 accent-primary"
            />
            {t('fitMyMachineLabel', ui)}
          </label>

          <HardwareProfileWidget
            machine={machine}
            profile={profile}
            onProfileChange={setProfile}
            ui={ui}
            expanded={hwWidgetExpanded}
            onExpandedChange={setHwWidgetExpanded}
          />

          {view === 'cards' && (
            <label className="flex items-center gap-2 text-sm">
              <span className="text-text-secondary shrink-0">{t('sortLabel', ui)}</span>
              <select
                value={sortKey}
                onChange={(e) => handleSort(e.target.value as SortKey)}
                className="rounded-[10px] border border-hub-violet-edge bg-white px-2.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="category">{t('groupCategory', ui)}</option>
                <option value="stars">{t('colStars', ui)}</option>
                <option value="name">{t('sortName', ui)}</option>
                <option value="added">{t('sortAdded', ui)}</option>
                <option value="ram">{t('sortRam', ui)}</option>
                <option value="status">{t('colStatus', ui)}</option>
              </select>
              <button
                type="button"
                onClick={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
                className="text-text-secondary hover:text-primary"
                aria-label={t('toggleSortDirAriaLabel', ui)}
              >
                {sortDir === 'asc' ? '↑' : '↓'}
              </button>
            </label>
          )}

          <div className="inline-flex rounded-[10px] border border-hub-violet-edge overflow-hidden shrink-0" role="group" aria-label={t('viewModeAriaLabel', ui)}>
            <button
              type="button"
              onClick={() => setView('cards')}
              aria-pressed={view === 'cards'}
              className={cn('flex items-center gap-1.5 px-3 py-2 text-sm font-medium', view === 'cards' ? 'bg-hub-violet text-white' : 'bg-white text-text-secondary hover:bg-hub-violet-tint')}
            >
              <GridIcon className="h-4 w-4" />
              {t('viewCards', ui)}
            </button>
            <button
              type="button"
              onClick={() => setView('table')}
              aria-pressed={view === 'table'}
              className={cn('flex items-center gap-1.5 px-3 py-2 text-sm font-medium border-s border-hub-violet-edge', view === 'table' ? 'bg-hub-violet text-white' : 'bg-white text-text-secondary hover:bg-hub-violet-tint')}
            >
              <TableIcon className="h-4 w-4" />
              {t('viewTable', ui)}
            </button>
          </div>

          <span className="hidden md:flex items-center text-sm text-text-secondary shrink-0">
            {t('appsCountTemplate', ui, { visible: sorted.length, total: apps.length })}
          </span>
          </div>
        </div>

        <FilterBar
          open={filtersOpen}
          countsByGroup={countsByGroup}
          filters={filters}
          onToggle={toggleFilter}
          onClearAll={clearAllFilters}
          hasActiveFilters={hasActiveFilters}
          lang={lang}
          ui={ui}
        />

        <ActiveFilterChips
          want={want}
          filters={filters}
          onClearWant={() => handleWant(null)}
          onClearFilter={clearOneFilter}
          lang={lang}
          ui={ui}
        />
      </div>

      <div className="mt-5">
        {view === 'cards' && (
          <>
            {sorted.length === 0 ? (
              <p className="text-sm text-text-secondary italic py-10 text-center">{t('noToolsMatch', ui)}</p>
            ) : (
              <>
                {/* Breakpoints match page-redesign-v2.md §2 exactly (1180/860/560px),
                    not Tailwind's default scale (1024/768/640) — arbitrary
                    min-width variants so 4/3/2/1 columns land at the audited
                    widths instead of a close-but-different default. */}
                <div className="grid grid-cols-1 min-[560px]:grid-cols-2 min-[860px]:grid-cols-3 min-[1180px]:grid-cols-4 gap-4">
                  {visibleRows.map((app) => (
                    <ToolCard
                      key={app.slug}
                      app={app}
                      lang={lang}
                      machine={machine}
                      profile={profile}
                      onOpen={setOpenSlug}
                      onRequestHardware={requestHardwareProfile}
                    />
                  ))}
                </div>
                {remaining > 0 && (
                  <div className="flex justify-center mt-6">
                    <button
                      type="button"
                      onClick={() => setShown((s) => s + PAGE_SIZE)}
                      className="rounded-[10px] border border-hub-violet-edge bg-white px-5 py-2.5 text-sm font-medium text-text-primary hover:bg-hub-violet-tint"
                    >
                      {t('showMoreTemplate', ui, { n: Math.min(PAGE_SIZE, remaining), remaining })}
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {view === 'table' && (
          sorted.length === 0 ? (
            <p className="text-sm text-text-secondary italic py-10 text-center">{t('noToolsMatch', ui)}</p>
          ) : (
            <ToolTable
              apps={visibleRows}
              lang={lang}
              machine={machine}
              profile={profile}
              sortKey={sortKey}
              sortDir={sortDir}
              onSort={handleSort}
              onOpen={setOpenSlug}
              onRequestHardware={requestHardwareProfile}
            />
          )
        )}
      </div>

      <ToolDrawer
        app={openTool}
        allApps={apps}
        lang={lang}
        ui={ui}
        machine={machine}
        profile={profile}
        onClose={() => setOpenSlug(null)}
        onOpenSlug={setOpenSlug}
        onRequestHardware={requestHardwareProfile}
      />
    </div>
  )
}
