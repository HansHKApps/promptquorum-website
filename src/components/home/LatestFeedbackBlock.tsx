// Homepage: the newest published app feedback. Publishing refreshes it without a deployment.
import { appLink } from '@/lib/app-feedback/app-link'
import { tr, type Lang } from '@/lib/app-feedback/labels'
import { getLatest, type PublishedEntry } from '@/lib/app-feedback/published'
import { HomeIcon } from './HomeIcon'
import { SURFACE_CLASS } from './homeSurface'
import { t } from './home-i18n'

export async function LatestFeedbackBlock({ lang = 'en' }: { lang?: Lang }) {
  // The homepage must still build when the database cannot be reached.
  const entries: PublishedEntry[] = await getLatest(3).catch(() => [])
  const prefix = lang === 'en' ? '' : `/${lang}`
  return (
    <div className={`rounded-xl border ${SURFACE_CLASS.stat} p-4 h-full flex flex-col`}>
      <h3 className="text-sm font-bold text-text-primary mb-2 flex items-center gap-2">
        <HomeIcon name="feedback" />
        {tr('latest', lang)}
      </h3>
      {entries.length === 0 ? (
        <a href={`${prefix}/directory`} className="text-sm text-text-secondary hover:text-primary hover:underline">{tr('noneYet', lang)}</a>
      ) : (
        <ul className="space-y-2">
          {entries.map((e) => {
            const app = appLink(e.app, lang)
            return (
              <li key={e.id} className="text-xs text-text-secondary">
                <a href={app.href} className="font-semibold text-text-primary hover:text-primary hover:underline">{app.name}</a>
                <p className="line-clamp-2" dir="auto">{e.originalLang !== lang ? (e.translations[lang] ?? e.original) : e.original}</p>
              </li>
            )
          })}
        </ul>
      )}
      <a href={`${prefix}/feedback`} className="mt-3 text-xs text-primary hover:underline self-start">{tr('allFeedback', lang)}</a>
      <a href="mailto:hello@promptquorum.com?subject=I%27m%20a%20founder" className="mt-2 text-xs text-text-muted hover:text-primary hover:underline self-start">
        {t('feedbackFounderLink', lang)}
      </a>
    </div>
  )
}
