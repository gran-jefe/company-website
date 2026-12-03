import Image from 'next/image'
import Link from 'next/link'
import { contact, whatsappLink } from '@/data/site'

const linkCls =
  'inline-flex min-h-11 items-center rounded text-[15px] text-brand-cream/80 transition-colors duration-150 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream'

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/work', label: 'Our work' },
      { href: '/packages', label: 'Packages' },
      { href: '/#how-it-works', label: 'How it works' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/studio', label: 'About us' },
      { href: '/contact', label: 'Get a custom quote' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-brand-base pt-16 pb-10 text-brand-cream dark:bg-brand-deep">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="max-w-xs">
            <Image src="/logo_dark_transparent.png" alt="Gran Jefe Studio" width={106} height={48} className="h-12 w-auto" />
            <p className="mt-4 text-[15px] leading-relaxed text-brand-cream/80">
              Websites, online stores and apps for growing businesses. Custom-built, quoted upfront, and looked after after launch.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-sm font-bold text-white">{col.title}</h2>
              <ul className="mt-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="text-sm font-bold text-white">Talk to us</h2>
            <ul className="mt-3">
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  WhatsApp {contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className={linkCls}>
                  {contact.email}
                </a>
              </li>
            </ul>
            <p className="mt-3 text-sm text-brand-cream/70">We reply {contact.responseTime}.</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-brand-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {contact.businessName}, registered business ({contact.registration}). {contact.location}
          </p>
          <p>© {new Date().getFullYear()} Gran Jefe Studio</p>
        </div>
      </div>
    </footer>
  )
}
