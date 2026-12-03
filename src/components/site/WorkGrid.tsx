'use client'

import { useMemo, useState } from 'react'
import { categoryNames } from '@/data/site'
import { clientProjects } from '@/data/projects'

type Filter = 'all' | keyof typeof categoryNames

// Filter studio work by business type. Cards render on the server and are passed in by id,
// so this only decides which ones show.
export function WorkGrid({ cards }: { cards: Record<string, React.ReactNode> }) {
  const [filter, setFilter] = useState<Filter>('all')

  const filters = useMemo(() => {
    const present = Array.from(new Set(clientProjects.map((p) => p.category)))
    return [
      { key: 'all' as Filter, label: 'All work', count: clientProjects.length },
      ...present.map((c) => ({ key: c as Filter, label: categoryNames[c], count: clientProjects.filter((p) => p.category === c).length })),
    ]
  }, [])

  const visible = clientProjects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <div>
      <div role="group" aria-label="Filter by business type" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = f.key === filter
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f.key)}
              className={`min-h-11 rounded-full px-4 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                on ? 'bg-ink text-surface' : 'border border-line text-ink hover:border-ink'
              }`}
            >
              {f.label} <span className={on ? 'opacity-80' : 'text-ink-soft'}>{f.count}</span>
            </button>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} projects
      </p>
      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <li key={p.id}>{cards[p.id]}</li>
        ))}
      </ul>
    </div>
  )
}
