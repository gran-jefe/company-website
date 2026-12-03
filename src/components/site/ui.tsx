import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

// The one primary action. Terra fill is reserved for this button (spec §2).
export function PrimaryButton({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-brand-terra px-6 text-base font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#B82A00] active:scale-[0.98] ${focusRing} ${className}`}
    >
      {children}
      <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  )
}

export function TextLink({
  href,
  children,
  tone = 'ink',
  external = false,
}: {
  href: string
  children: React.ReactNode
  tone?: 'ink' | 'light'
  external?: boolean
}) {
  const color = tone === 'light' ? 'text-brand-cream' : 'text-ink'
  const cls = `group inline-flex min-h-11 items-center gap-1.5 text-base font-bold underline-offset-[6px] decoration-2 decoration-brand-terra hover:underline ${color} ${focusRing} rounded`
  const inner = (
    <>
      {children}
      <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  )
}

export function Eyebrow({ children, tone = 'light' }: { children: React.ReactNode; tone?: 'light' | 'dark' }) {
  const styles =
    tone === 'dark'
      ? 'border-white/15 bg-white/5 text-brand-cream'
      : 'border-line bg-white text-ink dark:bg-white/5'
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium ${styles}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-brand-terra" aria-hidden="true" />
      {children}
    </span>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
  tone = 'light',
  as: Heading = 'h2',
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  align?: 'center' | 'left'
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2'
}) {
  const center = align === 'center' ? 'mx-auto text-center items-center' : 'items-start'
  return (
    <div className={`flex max-w-[720px] flex-col ${center}`}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <Heading
        className={`mt-4 font-display text-[32px] font-bold leading-[1.1] tracking-[-0.025em] text-balance sm:text-[40px] lg:text-[44px] ${
          tone === 'dark' ? 'text-brand-cream' : 'text-ink'
        }`}
      >
        {title}
      </Heading>
      {lead && (
        <p className={`mt-4 max-w-[60ch] text-lg leading-relaxed ${tone === 'dark' ? 'text-brand-cream/80' : 'text-ink-soft'}`}>{lead}</p>
      )}
    </div>
  )
}

export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 lg:px-8 ${className}`}>{children}</div>
}

// Section rhythm: one padding for every section (spec §4)
export function Section({
  children,
  tone = 'surface',
  id,
  className = '',
}: {
  children: React.ReactNode
  tone?: 'surface' | 'alt' | 'dark'
  id?: string
  className?: string
}) {
  const bg = { surface: 'bg-surface', alt: 'bg-surface-alt', dark: 'bg-brand-base text-brand-cream dark:bg-brand-deep' }[tone]
  return (
    <section id={id} className={`scroll-mt-20 py-20 lg:py-28 ${bg} ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}
