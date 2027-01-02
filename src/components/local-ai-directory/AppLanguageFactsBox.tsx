import type { AppLanguageFacts } from '@/lib/power-local-llm/app-language-facts'

export function AppLanguageFactsBox({ facts }: { facts: AppLanguageFacts }) {
  return (
    <aside className="mb-6 rounded-xl border border-tone-action-edge bg-tone-action p-4 text-sm">
      <p className="font-bold text-text-primary mb-2">{facts.title}</p>
      <dl className="space-y-2">
        {facts.rows.map((row) => (
          <div key={row.key}>
            <dt className="font-semibold text-text-primary">{row.label}</dt>
            <dd className="text-text-secondary break-words">
              {row.lines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <a href={row.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
                {row.sourceLabel}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
