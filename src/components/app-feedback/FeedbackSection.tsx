// The feedback block on an app page: published entries plus the box that opens the form.
import { SUB_SET } from '@/lib/app-feedback/forms'
import { tr, type Lang } from '@/lib/app-feedback/labels'
import { getPublished } from '@/lib/app-feedback/published'
import type { CategorySubKey } from '@/lib/power-local-llm/apps/categories'
import { FeedbackBox } from './FeedbackBox'
import { FeedbackEntry } from './FeedbackEntry'

export async function FeedbackSection({ slug, name, category, lang }: { slug: string; name: string; category: CategorySubKey | undefined; lang: Lang }) {
  if (!category) return null
  const entries = await getPublished(slug)
  const replies = entries.filter((e) => e.replyTo)
  return (
    <section id="feedback" className="mt-12" dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="feedback-heading">
      <h2 id="feedback-heading" className="text-xl font-bold text-text-primary mb-3">{tr('title', lang)}: {name}</h2>
      <FeedbackBox app={slug} appName={name} set={SUB_SET[category]} lang={lang} />
      {entries.length > 0 && (
        <div className="mt-6 space-y-3">
          {entries.filter((e) => !e.replyTo).map((e) => (
            <div key={e.id} className="space-y-2">
              <FeedbackEntry entry={e} lang={lang} />
              {replies.filter((r) => r.replyTo === e.id).map((r) => <FeedbackEntry key={r.id} entry={r} lang={lang} />)}
            </div>
          ))}
          <p className="text-xs text-text-secondary">{tr('disclosure', lang)}</p>
        </div>
      )}
    </section>
  )
}
