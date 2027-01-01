import type { Language } from '@/lib/blog/blogContent'
import { getLangDir } from '@/lib/i18n/constants'
import { getComparableGroups } from '@/lib/power-local-llm/compare-data'
import { ComparisonToolShell } from './ComparisonToolShell'
import { IntentSearchBlock } from './IntentSearchBlock'
import { FreshStripBlock } from './FreshStripBlock'
import { LatestPostsBlock } from './LatestPostsBlock'
import { LatestAppsBlock } from './LatestAppsBlock'
import { FounderReviewsBlock } from './FounderReviewsBlock'
import { HandsOnTestsBlock } from './HandsOnTestsBlock'
import { TrendingBlock } from './TrendingBlock'
import { RecentlyUpdatedBlock } from './RecentlyUpdatedBlock'
import { ByTheNumbersBlock } from './ByTheNumbersBlock'
import { RecentMentionsBlock } from './RecentMentionsBlock'
import { LatestFeedbackBlock } from './LatestFeedbackBlock'
import { QuickTipBlock } from './QuickTipBlock'
import { PqAppBannerBlock } from './PqAppBannerBlock'
import { ToolBarsBlock } from './ToolBarsBlock'
import { LocalAiToolsBlock } from './LocalAiToolsBlock'
import { t } from './home-i18n'
import { StateOfLocalAiBanner } from './StateOfLocalAiBanner'
import { getHomeStats } from '@/lib/home/stats'

/**
 * The dynamic homepage, shared across all 9 locales. Every block surfaces
 * existing content in a fresh arrangement — no new content is authored for
 * this page. Layout follows importance (3 uneven tiers), not a uniform grid;
 * every block goes through the shared HomeCard primitive so the page reads
 * as one coherent system despite the uneven sizing.
 *
 * The hero/product-pitch/CTA and the Features/How-It-Works/FAQ
 * sections that used to live here are gone (redundant with /pq-apps now,
 * and the download funnel lives on at /download) — this
 * component owns the page's <h1> instead, since nothing else does anymore.
 */
export function Home({ lang }: { lang: Language }) {
  return (
    <main dir={getLangDir(lang)}>
      <div className="border-b border-hub-violet-edge bg-hub-violet-tint pt-16">
        <div className="container mx-auto px-4 py-10 max-w-7xl">
          <h1 className="max-w-[900px] text-[28px] font-bold leading-[1.18] tracking-tight text-text-primary sm:text-[32px] lg:text-[34px]">{t('pageH1', lang)}</h1>
          <h2 className="mt-3 max-w-[760px] text-lg font-semibold leading-relaxed text-hub-violet-ink">{t('heroTagline', lang)}</h2>
          <p className="mt-2 max-w-[760px] text-sm text-text-secondary">{t('heroPlainExplainer', lang)}</p>
        </div>
      </div>
      <StateOfLocalAiBanner lang={lang} />
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Just published — last 3 days, loudest element on the page; renders nothing when empty */}
        <FreshStripBlock lang={lang} />

        {/* By the numbers — compact bar, moved up from Tier 3 */}
        <ByTheNumbersBlock lang={lang} layout="bar" />

        {/* Tier 1 — large, top of page */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <IntentSearchBlock lang={lang} appCount={getHomeStats(lang).totalApps} />
          <ComparisonToolShell groups={getComparableGroups(lang)} lang={lang} />
        </section>

        <PqAppBannerBlock lang={lang} />

        <ToolBarsBlock lang={lang} />

        <LocalAiToolsBlock lang={lang} />

        {/* Tier 2 — medium */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
          <LatestPostsBlock lang={lang} />
          <LatestAppsBlock lang={lang} />
          <FounderReviewsBlock lang={lang} />
          <HandsOnTestsBlock lang={lang} />
          <TrendingBlock lang={lang} />
          <RecentlyUpdatedBlock lang={lang} />
        </section>

        {/* Tier 3 — small/compact */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RecentMentionsBlock lang={lang} />
          <LatestFeedbackBlock lang={lang} />
          <QuickTipBlock lang={lang} />
        </section>
      </div>
    </main>
  )
}
