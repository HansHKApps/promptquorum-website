// Filters the server-rendered entries on the feedback page. All entries stay in the HTML.
'use client'

import { useState } from 'react'

interface Filter { key: 'app' | 'works' | 'os'; label: string; all: string; options: Array<[string, string]> }

export function HubFilters({ filters }: { filters: Filter[] }) {
  const [chosen, setChosen] = useState<Record<string, string>>({})
  function choose(key: string, value: string) {
    const next = { ...chosen, [key]: value }
    setChosen(next)
    document.querySelectorAll<HTMLElement>('[data-fb]').forEach((el) => {
      el.hidden = Object.entries(next).some(([k, v]) => v !== '' && el.dataset[k] !== v)
    })
  }
  return (
    <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {filters.map((f) => (
        <label key={f.key} className="text-xs text-text-secondary">
          {f.label}
          <select value={chosen[f.key] ?? ''} onChange={(e) => choose(f.key, e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-sm text-text-primary">
            <option value="">{f.all}</option>
            {f.options.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      ))}
    </div>
  )
}
