import type { Metadata } from 'next'
import { Clock, MessageCircle, ShieldCheck } from 'lucide-react'
import { QuoteForm } from '@/components/site/QuoteForm'
import { Reveal } from '@/components/site/Reveal'
import { Section } from '@/components/site/ui'
import { PageHero } from '@/components/site/sections'
import { contact, whatsappLink } from '@/data/site'

export const metadata: Metadata = {
  title: 'Get a custom quote',
  description: 'Tell us about your business. We reply within 24 hours with a plan and a fixed quote, no obligation.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get a quote"
        title={
          <>
            Tell us about your business. <span className="text-brand-blush">We&rsquo;ll do the rest.</span>
          </>
        }
        lead="Two minutes to fill in. We reply within 24 hours with a plan, a timeline and a fixed quote. No obligation."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <Reveal>
            <QuoteForm />
          </Reveal>
          <Reveal delay={0.08}>
            <aside className="space-y-8 lg:sticky lg:top-28">
              <div>
                <h2 className="font-display text-xl font-bold text-ink">What happens next</h2>
                <ol className="mt-4 space-y-4">
                  {['We read your answers and look at your current site or socials.', `We reply ${contact.responseTime} with a plan and fixed quote.`, 'If you are happy, we start. If not, no hard feelings.'].map((s, i) => (
                    <li key={s} className="flex gap-3 text-base leading-relaxed text-ink-soft">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-terra/10 text-sm font-bold text-brand-terra-ink">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <ul className="space-y-3 border-t border-line pt-6 text-[15px] text-ink">
                <li className="flex items-center gap-3">
                  <Clock size={18} className="shrink-0 text-brand-terra-ink" aria-hidden="true" /> Reply {contact.responseTime}
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck size={18} className="shrink-0 text-brand-terra-ink" aria-hidden="true" /> Registered business, {contact.registration}
                </li>
              </ul>
              <div className="rounded-[20px] border border-line p-6">
                <h2 className="font-display text-xl font-bold text-ink">Prefer to chat?</h2>
                <p className="mt-2 text-base leading-relaxed text-ink-soft">Message us on WhatsApp or email, whichever is easier.</p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex min-h-11 items-center gap-2 rounded text-base font-bold text-ink hover:text-brand-terra-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink"
                >
                  <MessageCircle size={18} className="text-brand-teal" aria-hidden="true" />
                  {contact.whatsappDisplay}
                </a>
                <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center rounded text-base font-bold text-ink hover:text-brand-terra-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink">
                  {contact.email}
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
