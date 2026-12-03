'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { showcase } from '@/data/site'
import { projectById, projectSlug } from '@/data/projects'

// "Pick your business": visitors choose their kind of business and see a real site we built for one like it.
// Manual only (no auto-rotate), so nothing moves unless the visitor asks it to.
export function HeroShowcase() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const item = showcase[active]
  const project = projectById(item.projectId)

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = showcase.length - 1
    const next = e.key === 'ArrowRight' ? (i === last ? 0 : i + 1) : e.key === 'ArrowLeft' ? (i === 0 ? last : i - 1) : null
    if (next === null) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div>
      <p id="showcase-label" className="text-sm font-medium text-brand-cream/80">
        What kind of business do you run?
      </p>
      <div role="tablist" aria-labelledby="showcase-label" className="mt-3 flex flex-wrap gap-2">
        {showcase.map((s, i) => {
          const selected = i === active
          return (
            <button
              key={s.key}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`showcase-tab-${s.key}`}
              aria-selected={selected}
              aria-controls="showcase-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`min-h-11 rounded-full px-4 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream focus-visible:ring-offset-2 focus-visible:ring-offset-brand-base ${
                selected ? 'bg-brand-cream text-brand-base' : 'bg-white/5 text-brand-cream ring-1 ring-white/15 hover:bg-white/10'
              }`}
            >
              {s.label}
            </button>
          )
        })}
      </div>

      <div id="showcase-panel" role="tabpanel" aria-labelledby={`showcase-tab-${item.key}`} className="mt-6">
        <div className="overflow-hidden rounded-[20px] border border-white/10 bg-white shadow-[0_30px_80px_-24px_rgb(0_0_0/0.6)]">
          <div className="flex h-9 items-center gap-3 border-b border-black/5 bg-[#F6EEE7] px-4" aria-hidden="true">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E0B9A6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E0B9A6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E0B9A6]" />
            </span>
            <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-xs text-[#5A3846]">{project.domain}</span>
            <span className="w-[42px]" />
          </div>
          <div className="relative aspect-[16/10] bg-[#F6EEE7]">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={project.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src={project.imagePath}
                  alt={`${project.name} website, home page`}
                  fill
                  preload={active === 0}
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1" aria-live="polite">
          <p className="text-[15px] text-brand-cream/85">
            <span className="font-bold text-white">{project.name}.</span> {item.caption}
          </p>
          <Link
            href={`/work/${projectSlug(project)}`}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded text-[15px] font-bold text-brand-blush hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream"
          >
            See how we built it
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
