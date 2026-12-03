import { HeroShowcase } from '@/components/site/HeroShowcase'
import { Reveal } from '@/components/site/Reveal'
import { Container, PrimaryButton, TextLink } from '@/components/site/ui'
import { ExperienceStrip, Faq, HeroGlow, HowItWorks, Offers, SelectedWork, Testimonials } from '@/components/site/sections'
import { primaryCta } from '@/data/site'
import { selectedWorkIds } from '@/data/projects'

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-base pt-[72px] text-brand-cream dark:bg-brand-deep">
        <HeroGlow />
        <Container className="relative grid items-center gap-14 py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-24">
          <Reveal>
            <h1 className="max-w-[14ch] font-display text-[44px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[64px]">
              Your business, online. Looking as good as <span className="text-brand-blush">it really is.</span>
            </h1>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-brand-cream/80 lg:text-xl">
              We build websites, online stores and apps that bring in customers, take orders and save you hours of back-and-forth.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
              <PrimaryButton href={primaryCta.href}>{primaryCta.label}</PrimaryButton>
              <TextLink href="/work" tone="light">
                View our work
              </TextLink>
            </div>
            <p className="mt-6 text-sm text-brand-cream/70">Replies within 24 hours · Fixed quote · No obligation</p>
          </Reveal>
          <Reveal delay={0.12}>
            <HeroShowcase />
          </Reveal>
        </Container>
      </section>

      <Offers />
      <HowItWorks />
      <SelectedWork ids={selectedWorkIds} />
      <Testimonials />
      <ExperienceStrip />
      <Faq />
    </>
  )
}
