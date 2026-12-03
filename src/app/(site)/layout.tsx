import { ViewTransition } from 'react'
import { SiteNav } from '@/components/site/SiteNav'
import { SiteFooter } from '@/components/site/SiteFooter'
import { ClosingCta } from '@/components/site/sections'

// Shared shell for the marketing pages. Every page opens on a dark band (the nav sits on it),
// and every page ends with the same closing call to action (spec §5.9).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-surface text-ink selection:bg-brand-terra selection:text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[10px] focus:bg-brand-cream focus:px-4 focus:py-3 focus:font-bold focus:text-brand-base"
      >
        Skip to content
      </a>
      <SiteNav />
      <ViewTransition default="page-fade">
        <main id="main" className="relative">
          {children}
          <ClosingCta />
        </main>
      </ViewTransition>
      <SiteFooter />
    </div>
  )
}
