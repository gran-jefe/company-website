'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { navLinks, primaryCta } from '@/data/site'

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream focus-visible:ring-offset-2 focus-visible:ring-offset-brand-base'

function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  // false on the server, true in the browser: the theme is only known client-side
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false)
  if (!mounted) return <span className="h-11 w-11" aria-hidden="true" />
  const dark = resolvedTheme === 'dark'
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`grid h-11 w-11 place-items-center rounded-[10px] text-brand-cream/90 transition-colors duration-150 hover:bg-white/10 hover:text-white ${focusRing}`}
    >
      {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  )
}

// Every page opens on a dark band, so the bar starts transparent and turns solid once you scroll
export function SiteNav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the menu on route change (adjusting state during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const solid = scrolled || open

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        solid ? 'bg-brand-base/95 shadow-[0_10px_30px_-12px_rgb(17_7_13/0.5)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 lg:px-8">
        <Link href="/" className={`rounded ${focusRing}`} aria-label="Gran Jefe Studio, home">
          <Image src="/logo_dark_transparent.png" alt="" width={88} height={40} preload className="h-10 w-auto" />
        </Link>

        <div className="hidden items-center gap-2 lg:flex">
          <ul className="flex items-center gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center rounded px-4 text-[15px] font-medium text-brand-cream/90 decoration-brand-terra decoration-2 underline-offset-8 transition-colors duration-150 hover:text-white hover:underline aria-[current=page]:text-white aria-[current=page]:underline ${focusRing}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeSwitch />
          <Link
            href={primaryCta.href}
            className={`ml-2 inline-flex min-h-11 items-center rounded-[10px] bg-brand-terra px-5 text-[15px] font-bold text-white transition-colors duration-150 hover:bg-[#B82A00] active:scale-[0.98] ${focusRing}`}
          >
            Get a quote
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeSwitch />
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid h-11 w-11 place-items-center rounded-[10px] text-brand-cream ring-1 ring-white/20 ${focusRing}`}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-white/10 bg-brand-base px-5 pb-8 lg:hidden">
          <ul className="py-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`flex min-h-14 items-center border-b border-white/10 font-display text-2xl font-bold text-brand-cream aria-[current=page]:text-brand-blush ${focusRing}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={primaryCta.href}
            className={`mt-4 flex min-h-12 items-center justify-center rounded-[10px] bg-brand-terra text-base font-bold text-white ${focusRing}`}
          >
            {primaryCta.label}
          </Link>
        </div>
      )}
    </header>
  )
}
