import type { Metadata } from 'next'
import Image from 'next/image'
import { Check, Clock } from 'lucide-react'
import { Reveal } from '@/components/site/Reveal'
import { PrimaryButton, Section, SectionHeading } from '@/components/site/ui'
import { Faq, HowItWorks, PageHero } from '@/components/site/sections'
import { offers, primaryCta } from '@/data/site'
import { projectById } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Packages',
  description: 'Online stores, business websites and apps. What each one includes, how long it takes, and how to get a fixed quote within 24 hours.',
}

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Packages"
        title={
          <>
            Clear scope. Fixed quote. <span className="text-brand-blush">No surprises.</span>
          </>
        }
        lead="Every business is different, so we quote each project after hearing what you need. Here is what each package includes and how long it usually takes."
      />

      <Section>
        <ul className="grid gap-6 lg:grid-cols-3">
          {offers.map((o, i) => {
            const p = projectById(o.projectId)
            return (
              <Reveal as="li" key={o.key} delay={i * 0.08}>
                <article id={o.key} className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[20px] border border-line bg-white dark:bg-surface-alt">
                  <div className="relative aspect-[16/9] border-b border-line">
                    <Image src={p.imagePath} alt={`${p.name}, an example ${o.kind.toLowerCase()}`} fill sizes="(max-width: 1024px) 100vw, 380px" className="object-cover object-top" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-terra-ink">{o.kind}</p>
                    <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-ink">{o.title}</h2>
                    <p className="mt-3 text-base leading-relaxed text-ink-soft">{o.body}</p>
                    <h3 className="mt-6 text-sm font-bold text-ink">What&rsquo;s included</h3>
                    <ul className="mt-3 space-y-2.5">
                      {o.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5 text-[15px] text-ink">
                          <Check size={18} className="mt-0.5 shrink-0 text-brand-teal" aria-hidden="true" />
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto flex items-center gap-2 border-t border-line pt-5 text-[15px] font-medium text-ink">
                      <Clock size={16} className="shrink-0 text-brand-terra-ink" aria-hidden="true" />
                      {o.timeline}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>
        <Reveal className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-lg text-ink">Not sure which one fits? Tell us about your business and we will recommend one.</p>
          <PrimaryButton href={primaryCta.href}>{primaryCta.label}</PrimaryButton>
        </Reveal>
      </Section>

      <Section tone="alt">
        <Reveal>
          <SectionHeading eyebrow="Always included" title="Looked after, not just launched" />
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-[960px] gap-x-10 gap-y-6 sm:grid-cols-2">
          {[
            ['Works on every phone', 'Most of your customers will visit on a phone, so we design for that first.'],
            ['Fast to load', 'Pages open quickly even on mobile data, so customers do not give up and leave.'],
            ['Found on Google', 'Page titles, descriptions and sharing previews set up from day one.'],
            ['Yours to manage', 'A simple admin and a walkthrough, so you can update things yourself.'],
            ['Secure by default', 'HTTPS, safe payment handling and regular updates.'],
            ['Support after launch', 'Fixes and changes when you need them. Just message us.'],
          ].map(([t, d]) => (
            <li key={t} className="flex gap-4">
              <Check size={22} className="mt-0.5 shrink-0 text-brand-teal" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl font-bold text-ink">{t}</h3>
                <p className="mt-1 text-base leading-relaxed text-ink-soft">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <HowItWorks />
      <Faq />
    </>
  )
}
