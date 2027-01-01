'use client'

// Tool detail drawer — built on Radix Dialog (already a repo dependency,
// unused elsewhere in src/components) rather than hand-rolling a modal.
// Radix has no separate "Sheet" primitive in this repo, so the slide-in-from
// -right panel is Dialog.Content with directional Tailwind transitions.

import * as Dialog from '@radix-ui/react-dialog'
import { useState, type ReactNode } from 'react'
import { formatDisplayDate } from '@/lib/formatDisplayDate'
import type { Language } from '@/lib/blog/blogContent'
import type { ToolRecord, FounderSocialKey } from '@/lib/power-local-llm/apps/types'
import { HardwareBlock } from './HardwareBlock'
import { CompatibilityBadge } from './CompatibilityBadge'
import { computeHardwareDisplay, computeCompatibilityVerdict, computeVariesByModelFitGb } from './hardware'
import { ArticlesBlock } from './ArticlesBlock'
import { CloseIcon, StarIcon, CopyIcon, CheckIcon } from './icons'
import { getValueLabels } from './FilterBar'
import { CATEGORY_SUB_LABEL, INTERFACE_LABEL } from '@/lib/power-local-llm/apps/categories'
import { isFounderStarActive, getFounderReviewDates } from './founderStar'
import { getListingFreshness, getToolActivity } from './staleness'
import { founderText, founderParagraphs } from '@/lib/power-local-llm/founderText'
import { DataDisclaimer } from '@/components/DataDisclaimer'
import type { HardwareProfile, MachineType } from './types'
import { getDownloadLinks } from './ToolCard'
import { INSTALL_EFFORT_UI, installOnSuffix } from './installEffort'
import { featureReviewUrl } from './reviewLinks'
import { handsOnTestUrl } from '@/lib/hands-on-tests/links'
import { guideForCategories } from '@/lib/power-local-llm/compare-guide'
import { LicenseInfoModal } from './LicenseInfoModal'
import { LastUpdatedBadge } from './LastUpdatedBadge'
import { t, type DirUi } from './directory-ui-client'
import { HqFlag } from './HqFlag'
import { AppLink as Link } from '@/components/AppLink'
import { useRenderNow } from './renderNow'

function DetailRow({ label, value }: { label: string; value: ReactNode }) {
  if (value == null || value === '') return null
  return (
    <div className="flex flex-col sm:flex-row sm:gap-2 text-sm">
      <dt className="font-semibold text-text-primary shrink-0 sm:w-32">{label}:</dt>
      <dd className="text-text-secondary">{value}</dd>
    </div>
  )
}

// Renders the founder/maker's own words verbatim — never a PromptQuorum
// paraphrase. Always visible (not collapsed): the point of "From the Maker"
// is that it IS his words, not a summary of them. Height-capped with an
// internal scrollbar so a long quote doesn't force the drawer itself to
// grow — the drawer's own footprint stays fixed.
const FOUNDER_SOCIAL_LABEL: Record<FounderSocialKey, string> = {
  linkedin: 'LinkedIn',
  github: 'GitHub',
  x: 'X',
  instagram: 'Instagram',
  website: 'Website',
}

type FounderSocialLinks = Partial<Record<FounderSocialKey, string>>

function FounderSocials({ socials, ui }: { socials?: FounderSocialLinks; ui: DirUi }) {
  if (!socials) return null
  const entries = Object.entries(socials).filter(([, url]) => !!url) as [FounderSocialKey, string][]
  if (entries.length === 0) return null
  return (
    <p className="text-xs text-text-secondary/80 pt-1.5 flex flex-wrap gap-x-3 gap-y-1">
      <span className="font-semibold text-text-primary/70">{t('founderConnect', ui)}</span>
      {entries.map(([key, url]) => (
        <a key={key} href={url} target="_blank" rel="noopener noreferrer nofollow" className="text-primary hover:underline">
          {FOUNDER_SOCIAL_LABEL[key]}
        </a>
      ))}
    </p>
  )
}

function FounderFullQuote({ paragraphs, source, socials, ui }: { paragraphs: string[]; source?: string; socials?: FounderSocialLinks; ui: DirUi }) {
  return (
    <div className="max-h-64 overflow-y-auto rounded-[10px] border border-hub-violet-edge bg-hub-violet-tint p-3 space-y-2">
      {paragraphs.map((p, i) => (
        <p key={i} className="text-sm text-text-secondary italic leading-relaxed">{p}</p>
      ))}
      {source && <p className="text-xs text-text-secondary/80 not-italic pt-1">— {source}</p>}
      <FounderSocials socials={socials} ui={ui} />
    </div>
  )
}

function joinOrUnknown(values: string[] | null): ReactNode {
  if (!values || values.length === 0) return null
  return values.join(', ')
}

/** Renders the reader-facing label for an enum value, never the raw key ("rag", "external"). */
function labelFor(group: keyof ReturnType<typeof getValueLabels>, value: string | null, lang: Language, ui: DirUi): ReactNode {
  if (!value || value === 'TODO') return null
  return getValueLabels(lang, ui)[group]?.[value] ?? value
}

function labelList(group: keyof ReturnType<typeof getValueLabels>, values: string[] | null, lang: Language, ui: DirUi): ReactNode {
  if (!values || values.length === 0) return null
  const labels = getValueLabels(lang, ui)
  return values.map((v) => labels[group]?.[v] ?? v).join(', ')
}

function FounderClaimBox({ appName, ui }: { appName: string; ui: DirUi }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="rounded-xl border border-dashed border-primary/25 bg-primary/[0.03] p-4">
      <p className="text-sm text-text-secondary italic">
        {t('claimEntryTemplate', ui, { appName })}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
      >
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-hub-violet text-[11px] leading-none">
          {expanded ? '–' : '+'}
        </span>
        {expanded ? t('hideDetails', ui) : t('whyClaimIt', ui)}
      </button>
      {expanded && (
        <div className="mt-3 space-y-2.5 text-sm text-text-secondary border-t border-hub-violet-edge pt-3">
          <p>
            <span className="font-semibold text-text-primary">{t('verifiedBadgeTitle', ui)}</span>{' '}
            {t('verifiedBadgeBodyTemplate', ui, { appName })}
          </p>
          <p>
            <span className="font-semibold text-text-primary">{t('correctRecordTitle', ui)}</span>{' '}
            {t('correctRecordBody', ui)}
          </p>
          <p>
            <span className="font-semibold text-text-primary">{t('addStatementTitle', ui)}</span>{' '}
            {t('addStatementBody', ui)}
          </p>
          <p>
            <span className="font-semibold text-text-primary">{t('freeVisibilityTitle', ui)}</span>{' '}
            {t('freeVisibilityBodyTemplate', ui, { appName })}
          </p>
          <p className="pt-1">
            {t('emailPrefix', ui)}{' '}
            <a href="mailto:hello@promptquorum.com" className="text-primary hover:underline">
              hello@promptquorum.com
            </a>{' '}
            {t('emailSuffixTemplate', ui, { appName })}
          </p>
        </div>
      )}
    </div>
  )
}

export function ToolDrawer({
  app,
  allApps,
  lang,
  ui,
  machine,
  profile,
  onClose,
  onOpenSlug,
  onRequestHardware,
}: {
  app: ToolRecord | null
  allApps: ToolRecord[]
  lang: Language
  ui: DirUi
  machine: MachineType
  profile: HardwareProfile | null
  onClose: () => void
  onOpenSlug: (slug: string) => void
  onRequestHardware?: () => void
}) {
  const now = useRenderNow()
  const open = app != null
  const [copied, setCopied] = useState(false)
  const [licenseModalOpen, setLicenseModalOpen] = useState(false)
  const featureReview = app ? featureReviewUrl(app.slug, lang) : null
  const handsOn = app ? handsOnTestUrl(app.slug, lang) : null
  const guide = app ? guideForCategories(app.categories, lang, app.slug) : null
  const guideHref = guide ? `${lang === 'en' ? '' : `/${lang}`}/power-local-llm/${guide.slug}` : null

  const STATUS_LABEL: Record<ToolRecord['status'], string> = {
    planned: t('statusPlanned', ui),
    listed: t('statusListed', ui),
    verified: t('statusVerified', ui),
    tested: t('statusTested', ui),
  }

  const alternatives = app
    ? allApps.filter((a) => a.slug !== app.slug && a.categories.some((c) => app.categories.includes(c))).slice(0, 6)
    : []

  async function handleCopy() {
    if (!app) return
    const rows: [string, ReactNode][] = [
      [t('detailCategory', ui), app.categories.map((c) => CATEGORY_SUB_LABEL[c][lang]).join(', ')],
      [t('detailInterface', ui), app.interfaces.map((i) => INTERFACE_LABEL[i][lang]).join(', ')],
      [t('detailRuns', ui), labelFor('locality', app.locality, lang, ui)],
      [t('detailEngine', ui), labelFor('engine', app.engine, lang, ui)],
      ...(app.installEffort ? [[t('groupInstall', ui), t(INSTALL_EFFORT_UI[app.installEffort].label, ui) + installOnSuffix(app)] as [string, ReactNode]] : []),
      [t('detailPrice', ui), labelFor('price', app.price, lang, ui)],
      [t('detailLicense', ui), app.license === 'TODO' ? null : app.license],
      [t('detailPlatforms', ui), labelList('platforms', app.platforms, lang, ui)],
      [t('detailWorksWith', ui), joinOrUnknown(app.worksWith)],
      [t('detailMcp', ui), app.mcpSupport ? t('mcpSupported', ui) : null],
      [t('detailVersion', ui), app.pqReview?.version ? `${app.pqReview.version} (${formatDisplayDate(app.pqReview.date, lang)})` : null],
      [t('detailAdded', ui), app.addedDate ? formatDisplayDate(app.addedDate, lang) : null],
      [t('appLastUpdateLabel', ui), app.lastUpstreamUpdate ? formatDisplayDate(app.lastUpstreamUpdate, lang) : null],
      [t('detailLastVerified', ui), app.lastVerifiedDate ? formatDisplayDate(app.lastVerifiedDate, lang) : null],
    ]

    const lines = [
      app.name,
      app.tagline[lang] ?? app.tagline.en ?? '',
      ...getDownloadLinks(app, lang).map((link) => link.href),
      '',
      ...rows
        .filter(([, value]) => value != null && value !== '')
        .map(([label, value]) => `${label}: ${value}`),
    ]

    if (app.founder) {
      lines.push('', `${t('fromTheMaker', ui)}:`, founderText(app.founder.why, lang))
      if (app.founder.best) lines.push(`${t('bestFor', ui)} ${founderText(app.founder.best, lang)}`)
      if (app.founder.limits) lines.push(`${t('limits', ui)} ${founderText(app.founder.limits, lang)}`)
    }

    if (app.pqReview?.text) {
      lines.push('', `${t('pqReviewHeading', ui)}:`, app.pqReview.text[lang] ?? app.pqReview.text.en ?? '')
    }

    const text = lines.filter((l) => l != null).join('\n')

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API can throw in insecure contexts or without permission — silently no-op.
    }
  }

  return (
    <>
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40 data-[state=open]:animate-in data-[state=open]:fade-in data-[state=closed]:animate-out data-[state=closed]:fade-out" />
        <Dialog.Content
          className="fixed right-0 top-0 z-50 h-full w-full sm:max-w-lg bg-white shadow-xl overflow-y-auto focus:outline-none
            data-[state=open]:animate-in data-[state=open]:slide-in-from-right
            data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right"
        >
          {app && (
            <div className="p-6">
              <div className="flex items-start justify-between gap-3 mb-1">
                <Dialog.Title className="text-xl font-bold text-text-primary flex items-center gap-2">
                  {app.name}
                  <HqFlag app={app} lang={lang} />
                </Dialog.Title>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label={t('copyEntryAriaLabel', ui)}
                    className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-xs font-medium text-text-secondary hover:bg-gray-100"
                  >
                    {copied ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5 text-hub-olive" />
                        <span className="text-hub-olive">{t('copied', ui)}</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" />
                        <span>{t('copyLabel', ui)}</span>
                      </>
                    )}
                  </button>
                  <Dialog.Close asChild>
                    <button type="button" aria-label={t('closeAriaLabel', ui)} className="rounded-full p-1.5 text-text-secondary hover:bg-gray-100">
                      <CloseIcon className="h-4 w-4" />
                    </button>
                  </Dialog.Close>
                </div>
              </div>

              <Dialog.Description className="text-sm text-text-secondary mb-4">
                {app.tagline[lang] ?? app.tagline.en ?? ''}
              </Dialog.Description>

              {(() => {
                const activity = getToolActivity(app, now)
                if (activity !== 'quiet' && activity !== 'dead') return null
                return (
                  <div
                    role="alert"
                    className={`mb-4 rounded-[10px] border-2 p-3 text-sm ${
                      activity === 'dead' ? 'border-gray-700 bg-gray-800 text-white' : 'border-hub-rose bg-hub-rose-tint text-hub-rose-ink'
                    }`}
                  >
                    <p className="font-extrabold">⚠ {t(activity === 'dead' ? 'appDeadBadge' : 'appQuietBadge', ui)}</p>
                    <p className="mt-1 text-xs">
                      {t('appLastUpdateLabel', ui)}: {app.lastUpstreamUpdate ? formatDisplayDate(app.lastUpstreamUpdate, lang) : ''}. {t(activity === 'dead' ? 'appDeadTooltip' : 'appQuietTooltip', ui)}
                    </p>
                  </div>
                )
              })()}

              {app.upstreamStatus && (
                <span className="mb-4 inline-flex w-fit items-center gap-1 rounded-full border border-gray-300 bg-gray-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gray-700">
                  {t(app.upstreamStatus.state === 'archived' ? 'archivedBadge' : app.upstreamStatus.state === 'delisted' ? 'delistedBadge' : 'unmaintainedBadge', ui)}
                </span>
              )}

              {(() => {
                const freshness = app.upstreamStatus ? 'fresh' : getListingFreshness(app.lastVerifiedDate ?? app.addedDate, now)
                if (freshness === 'fresh') return null
                return (
                  <span
                    className={`mb-4 inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      freshness === 'old' ? 'border-hub-amber-edge bg-hub-amber-tint text-hub-amber-ink' : 'border-hub-amber-edge bg-hub-amber-tint text-hub-amber-ink'
                    }`}
                    title={t(freshness === 'old' ? 'staleListingTooltipOld' : 'staleListingTooltipWarn', ui)}
                  >
                    {t(freshness === 'old' ? 'staleListingBadgeOld' : 'staleListingBadgeWarn', ui)}
                  </span>
                )
              })()}

              {isFounderStarActive(app.founderReviewedDate, now) && (
                <div className="flex items-start gap-2 rounded-xl border border-hub-amber-edge bg-hub-amber-tint p-3 mb-5">
                  <StarIcon className="h-4 w-4 mt-0.5 shrink-0 text-hub-amber" />
                  <p className="text-xs text-hub-amber-ink">
                    <span className="font-bold uppercase tracking-wide">{t('founderReviewedBannerLabel', ui)}</span>{' '}
                    {t('founderReviewedBannerBodyTemplate', ui, { name: app.name })}
                    {getFounderReviewDates(app).length > 1 && (
                      <>
                        {' '}
                        {t('founderReviewedAgainTemplate', ui, {
                          count: getFounderReviewDates(app).length,
                          dates: getFounderReviewDates(app).map((d) => formatDisplayDate(d, lang)).join(', '),
                        })}
                      </>
                    )}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 mb-5">
                {app.status !== 'listed' && (
                  <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide rounded-full border bg-hub-olive-tint text-hub-olive-ink border-hub-olive-edge">
                    {STATUS_LABEL[app.status]}
                  </span>
                )}
                {app.stars != null && (
                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                    <StarIcon className="h-3.5 w-3.5 text-hub-amber" />
                    {app.stars.toLocaleString()}
                  </span>
                )}
                {getDownloadLinks(app, lang).map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              {/* Full details */}
              <section className="border border-hub-violet-edge rounded-xl p-4 mb-5">
                <dl className="space-y-2">
                  <DetailRow label={t('detailCategory', ui)} value={app.categories.map((c) => CATEGORY_SUB_LABEL[c][lang]).join(', ')} />
                  <DetailRow label={t('detailInterface', ui)} value={app.interfaces.map((i) => INTERFACE_LABEL[i][lang]).join(', ')} />
                  <DetailRow label={t('detailRuns', ui)} value={labelFor('locality', app.locality, lang, ui)} />
                  <DetailRow label={t('detailEngine', ui)} value={labelFor('engine', app.engine, lang, ui)} />
                  <DetailRow label={t('detailPrice', ui)} value={labelFor('price', app.price, lang, ui)} />
                  <DetailRow label={t('groupInstall', ui)} value={app.installEffort ? <span title={t(INSTALL_EFFORT_UI[app.installEffort].tip, ui)}>{t(INSTALL_EFFORT_UI[app.installEffort].label, ui)}{installOnSuffix(app)}</span> : null} />
                  <DetailRow
                    label={t('detailLicense', ui)}
                    value={
                      app.license && app.license !== 'TODO' ? (
                        <button
                          type="button"
                          onClick={() => setLicenseModalOpen(true)}
                          className="underline underline-offset-2 decoration-dotted hover:text-primary"
                        >
                          {app.license}
                        </button>
                      ) : null
                    }
                  />
                  <DetailRow label={t('detailPlatforms', ui)} value={labelList('platforms', app.platforms, lang, ui)} />
                  <DetailRow label={t('detailWorksWith', ui)} value={joinOrUnknown(app.worksWith)} />
                  {app.mcpSupport && <DetailRow label={t('detailMcp', ui)} value={t('mcpSupported', ui)} />}
                  <DetailRow
                    label={t('detailHardware', ui)}
                    value={
                      computeHardwareDisplay(app.hardware, machine, lang, app.engine, { interfaces: app.interfaces, platforms: app.platforms }).known ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <HardwareBlock hardware={app.hardware} machine={machine} engine={app.engine} lang={lang} compact profile={profile} onRequestHardware={onRequestHardware} mobile={{ interfaces: app.interfaces, platforms: app.platforms }} />
                          <CompatibilityBadge
                            verdict={computeCompatibilityVerdict(app.hardware, profile, machine, app.engine, { interfaces: app.interfaces, platforms: app.platforms })}
                            hasProfile={profile != null}
                            variesByModel={app.hardware?.variesByModel === true}
                            fitGb={computeVariesByModelFitGb(profile, machine)}
                            lang={lang}
                            onRequestProfile={onRequestHardware}
                          />
                        </div>
                      ) : (
                        <CompatibilityBadge
                          verdict={computeCompatibilityVerdict(app.hardware, profile, machine, app.engine, { interfaces: app.interfaces, platforms: app.platforms })}
                          hasProfile={profile != null}
                          variesByModel={app.hardware?.variesByModel === true}
                          fitGb={computeVariesByModelFitGb(profile, machine)}
                          lang={lang}
                          onRequestProfile={onRequestHardware}
                        />
                      )
                    }
                  />
                  {app.pqReview?.version && (
                    <DetailRow
                      label={t('detailVersion', ui)}
                      value={
                        app.pqReview.versionSourceUrl ? (
                          <a href={app.pqReview.versionSourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-text-primary">
                            {app.pqReview.version} ({formatDisplayDate(app.pqReview.date, lang)})
                          </a>
                        ) : (
                          `${app.pqReview.version} (${formatDisplayDate(app.pqReview.date, lang)})`
                        )
                      }
                    />
                  )}
                  <DetailRow label={t('detailAdded', ui)} value={app.addedDate ? formatDisplayDate(app.addedDate, lang) : null} />
                  <DetailRow
                    label={t('detailLastVerified', ui)}
                    value={
                      app.lastVerifiedDate ? (
                        <LastUpdatedBadge lang={lang} date={formatDisplayDate(app.lastVerifiedDate, lang)} variant="plain" />
                      ) : null
                    }
                  />
                </dl>
              </section>

              {/* From the Maker */}
              <section className="mb-5">
                <h3 className="text-sm font-bold text-text-primary mb-2">{t('fromTheMaker', ui)}</h3>
                {app.founder && founderParagraphs(app.founder.fullQuote, lang) ? (
                  // A verbatim quote exists — show his own words only, not a
                  // PromptQuorum paraphrase mixed in underneath.
                  <FounderFullQuote paragraphs={founderParagraphs(app.founder.fullQuote, lang) ?? []} source={app.founder.who[lang] ?? app.founder.who.en} socials={app.founder.socials} ui={ui} />
                ) : app.founder ? (
                  <div className="text-sm text-text-secondary space-y-1.5">
                    <p>{founderText(app.founder.why, lang)}</p>
                    {app.founder.best && <p><span className="font-semibold text-text-primary">{t('bestFor', ui)}</span> {founderText(app.founder.best, lang)}</p>}
                    {app.founder.limits && <p><span className="font-semibold text-text-primary">{t('limits', ui)}</span> {founderText(app.founder.limits, lang)}</p>}
                    <FounderSocials socials={app.founder.socials} ui={ui} />
                  </div>
                ) : (
                  <FounderClaimBox key={app.slug} appName={app.name} ui={ui} />
                )}
              </section>

              {/* PromptQuorum review */}
              {app.pqReview?.text && (
                <section className="mb-5">
                  <h3 className="text-sm font-bold text-text-primary mb-2">{t('pqReviewHeading', ui)}</h3>
                  <div className="text-sm text-text-secondary space-y-1.5">
                    <p>{app.pqReview.text[lang] ?? app.pqReview.text.en ?? ''}</p>
                    {app.pqReview.hw && (
                      <p className="text-xs text-text-secondary/80">{t('testedOnTemplate', ui, { date: formatDisplayDate(app.pqReview.date, lang), hw: app.pqReview.hw })}</p>
                    )}
                  </div>
                </section>
              )}

              {/* Dedicated feature review — authoritative reviewSlug-derived
                  link, visually distinct from the "N articles mention this"
                  list rendered by ArticlesBlock below. */}
              {featureReview && (
                <section className="mb-5">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full border border-hub-violet-edge bg-hub-violet-tint px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary mb-2">
                    {t('featureArticleBadge', ui)}
                  </span>
                  <Link
                    href={featureReview}
                    className="block text-sm font-bold underline underline-offset-2 text-primary hover:text-primary/80"
                  >
                    {t('readReview', ui)}
                  </Link>
                  {handsOn && (
                    <Link href={handsOn} className="mt-2 block text-sm font-semibold underline underline-offset-2 text-primary hover:text-primary/80">
                      {t('handsOnTest', ui)}
                    </Link>
                  )}
                  {guideHref && (
                    <Link href={guideHref} className="mt-2 block text-sm font-semibold underline underline-offset-2 text-primary hover:text-primary/80">
                      {t('readGuide', ui)}{guide ? ` — ${guide.label}` : ''}
                    </Link>
                  )}
                </section>
              )}

              {/* PromptQuorum articles */}
              <section className="mb-5">
                <h3 className="text-sm font-bold text-text-primary mb-2">{t('pqArticlesHeading', ui)}</h3>
                <ArticlesBlock toolName={app.name} lang={lang} />
              </section>

              {/* Alternatives */}
              {alternatives.length > 0 && (
                <section className="mb-5">
                  <h3 className="text-sm font-bold text-text-primary mb-2">{t('alternativesHeading', ui)}</h3>
                  <div className="flex flex-wrap gap-2">
                    {alternatives.map((alt) => (
                      <button
                        key={alt.slug}
                        type="button"
                        onClick={() => onOpenSlug(alt.slug)}
                        className="rounded-full border border-hub-violet-edge bg-white px-3 py-1 text-xs font-medium text-text-primary hover:border-hub-violet hover:bg-hub-violet-tint"
                      >
                        {alt.name}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              <DataDisclaimer lang={lang} />
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
    <LicenseInfoModal
      license={licenseModalOpen && app ? app.license : null}
      lang={lang}
      onClose={() => setLicenseModalOpen(false)}
    />
    </>
  )
}
