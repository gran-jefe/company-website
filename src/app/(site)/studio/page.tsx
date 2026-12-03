import type { Metadata } from 'next'
import Image from 'next/image'
import { Reveal } from '@/components/site/Reveal'
import { Section, SectionHeading, TextLink } from '@/components/site/ui'
import { ExperienceStrip, PageHero, Testimonials } from '@/components/site/sections'
import { contact } from '@/data/site'
import { clientProjects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'About the studio',
  description: 'Gran Jefe is an independent studio led by Adeleke Sherifdeen, building websites, online stores and apps for growing businesses.',
}

const values = [
  {
    title: 'Results you can see',
    body: 'We judge a site by what it does for your business: more orders, clearer enquiries, fewer hours answering the same questions.',
  },
  {
    title: 'Plain talk, fixed quotes',
    body: 'No jargon and no surprise invoices. You know what you are getting, what it costs and when it will be ready before we start.',
  },
  {
    title: 'Built properly, looked after',
    body: 'The same care that goes into payment systems goes into your shop. And we are still here after launch.',
  },
]

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            A small studio with <span className="text-brand-blush">big-platform experience.</span>
          </>
        }
        lead="Gran Jefe builds websites, online stores and apps for businesses that are ready to grow online."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading align="left" eyebrow="Who we are" title="Founded by Adeleke Sherifdeen" />
            {/* Placeholder until a founder photo is available */}
            <div className="mt-10 grid aspect-[4/5] max-w-[360px] place-items-center rounded-[20px] bg-brand-base">
              <Image src="/logo_dark_transparent.png" alt="Gran Jefe Studio logo" width={176} height={80} className="h-20 w-auto" />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>
              Before starting the studio, Adeleke engineered payment platforms at Mabilla Group, including the payments portal for the{' '}
              <strong className="text-ink">Nigeria High Commission in the UK</strong> and UK Open Banking payments for <strong className="text-ink">Celergate</strong>.
            </p>
            <p>
              Gran Jefe brings that same standard to growing businesses. So far that means {clientProjects.length} projects for shops, bakeries, schools, property firms and more.
            </p>
            <p>
              We are a registered business in Nigeria ({contact.registration}), working with clients wherever they are.
            </p>
            <TextLink href="/work">See the work</TextLink>
          </Reveal>
        </div>
      </Section>

      <Section tone="alt">
        <Reveal>
          <SectionHeading eyebrow="How we work" title="Three things we hold ourselves to" />
        </Reveal>
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 0.08}>
              <span className="font-display text-5xl font-extrabold text-brand-terra-ink">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-4 font-display text-2xl font-bold text-ink">{v.title}</h3>
              <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{v.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Testimonials />
      <ExperienceStrip />
    </>
  )
}
