// Under a best-of list: what visitors report about the listed apps. Shows nothing until there is enough.
import { appLink } from '@/lib/app-feedback/app-link'
import { tr, type Lang } from '@/lib/app-feedback/labels'
import { getReports } from '@/lib/app-feedback/published'
import { FeedbackEntry } from './FeedbackEntry'

export async function ListReports({ list, apps, lang }: { list: string; apps: string[]; lang: Lang }) {
  const reports = await getReports(list, apps)
  if (reports.length === 0) return null
  return (
    <section className="mt-12" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <h2 className="mb-3 text-xl font-bold text-text-primary">{tr('reports', lang)}</h2>
      <div className="space-y-5">
        {reports.map((r) => {
          const app = appLink(r.app, lang)
          return (
            <div key={r.app}>
              <h3 className="text-sm font-semibold"><a href={app.href} className="text-purple-700 hover:underline">{app.name}</a></h3>
              {r.runs && <p className="text-xs text-text-secondary">{tr('runsCount', lang).replace('{yes}', String(r.runs.yes)).replace('{total}', String(r.runs.total))} ({tr('byVisitors', lang)})</p>}
              {r.quote && <div className="mt-1"><FeedbackEntry entry={r.quote} lang={lang} /></div>}
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-text-secondary">{tr('disclosure', lang)}</p>
    </section>
  )
}
