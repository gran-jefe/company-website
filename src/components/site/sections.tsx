import { ViewTransition } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, MessageCircle, Plus } from 'lucide-react'
import { Reveal } from './Reveal'
import { BrowserFrame } from './BrowserFrame'
import { Container, PrimaryButton, Section, SectionHeading, TextLink, Eyebrow } from './ui'
import { categoryNames, faqs, offers, primaryCta, steps, whatsappLink } from '@/data/site'
import { approvedTestimonials } from '@/data/testimonials'
import { experienceProjects, isLaunched, projectById, projectSlug, type RealProject } from '@/data/projects'

/* ---------- Dark page band used at the top of every inner page ---------- */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  lead?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-brand-base pt-[72px] text-brand-cream dark:bg-brand-deep">
      <HeroGlow />
      <Container className="relative py-16 lg:py-24">
        <Reveal>
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="mt-5 max-w-[18ch] font-display text-[40px] font-extrabold leading-[1.04] tracking-[-0.03em] text-balance sm:text-5xl lg:text-[60px]">
            {title}
          </h1>
          {lead && <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-brand-cream/80 lg:text-xl">{lead}</p>}
        </Reveal>
        {children}
      </Container>
    </section>
  )
}

// The single gradient on the site: one soft, static terra glow (spec §2)
export function HeroGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ background: 'radial-gradient(45% 55% at 78% 40%, rgb(213 48 0 / 0.14), transparent 70%)' }}
    />
  )
}

/* ---------- Offers ---------- */
export function Offers({ headingAs = 'h2' }: { headingAs?: 'h1' | 'h2' }) {
  return (
    <Section id="offers">
      <Reveal>
        <SectionHeading
          as={headingAs}
          eyebrow="What we build"
          title="Three ways we help your business grow online"
          lead="Every project is custom-built and quoted upfront. Pick the one that sounds like you, or tell us what you need."
        />
      </Reveal>
      <div className="mt-14 space-y-16 lg:space-y-24">
        {offers.map((o, i) => {
          const p = projectById(o.projectId)
          return (
            <div key={o.key} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <Reveal className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <Link
                  href={`/work/${projectSlug(p)}`}
                  className="group block rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
                  aria-label={`${p.name}: see the project`}
                >
                  <BrowserFrame
                    src={p.imagePath}
                    alt={`${p.name}, a ${o.kind.toLowerCase()} we built`}
                    domain={p.domain}
                    className="transition-transform duration-200 ease-out group-hover:-translate-y-1"
                  />
                </Link>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-terra-ink">{o.kind}</p>
                <h3 className="mt-3 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.015em] text-ink lg:text-[32px]">{o.title}</h3>
                <p className="mt-3 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft">{o.body}</p>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {o.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2 text-[15px] text-ink">
                      <Check size={18} className="mt-0.5 shrink-0 text-brand-teal" aria-hidden="true" />
                      {inc}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TextLink href={`/packages#${o.key}`}>What&rsquo;s included</TextLink>
                </div>
              </Reveal>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------- How it works ---------- */
const panelTints = ['bg-brand-blush dark:bg-brand-wine', 'bg-brand-mint dark:bg-[#12302A]', 'bg-brand-blush dark:bg-brand-wine']

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="alt">
      <Reveal>
        <SectionHeading eyebrow="How it works" title="From first message to live site in 3 steps" />
      </Reveal>
      <ol className="mt-14 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => {
          const p = projectById(s.projectId)
          return (
            <Reveal as="li" key={s.title} delay={i * 0.08}>
              <article className="group h-full overflow-hidden rounded-[20px] bg-white shadow-lift ring-1 ring-black/5 transition-transform duration-200 ease-out hover:-translate-y-1 dark:bg-[#1A0B13] dark:ring-white/10">
                {/* Screenshot is taller than its panel so it reads as a device peeking out; it rises on hover */}
                <div className={`relative h-[240px] overflow-hidden px-6 pt-8 ${panelTints[i]}`}>
                  <div className="relative mx-auto h-[260px] max-w-[320px] overflow-hidden rounded-t-[14px] border-[5px] border-b-0 border-white shadow-lift transition-transform duration-500 ease-soft group-hover:-translate-y-2">
                    <Image src={p.imagePath} alt="" fill sizes="320px" className="object-cover object-top" />
                  </div>
                </div>
                <div className="px-6 pb-8 pt-6">
                  <p className="text-[13px] font-bold uppercase tracking-[0.14em] text-brand-terra-ink">Step {String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-ink">{s.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              </article>
            </Reveal>
          )
        })}
      </ol>
    </Section>
  )
}

/* ---------- Project card ---------- */
export function ProjectCard({ project, headingLevel = 'h3', preload = false }: { project: RealProject; headingLevel?: 'h2' | 'h3'; preload?: boolean }) {
  const H = headingLevel
  return (
    <Link
      href={`/work/${projectSlug(project)}`}
      className="group block h-full rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-line bg-surface-alt transition-[transform,box-shadow] duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-lift">
        {/* Morphs into the case study hero image on navigation */}
        <ViewTransition name={`project-${project.id}`} share="project-morph">
          <Image
            src={project.imagePath}
            alt={`${project.name} website`}
            fill
            preload={preload}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
            className="object-cover object-top transition-transform duration-500 ease-soft group-hover:scale-[1.03]"
          />
        </ViewTransition>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <span className="rounded-full border border-line px-3 py-0.5 text-[13px] font-medium text-ink-soft">{categoryNames[project.category]}</span>
        {!isLaunched(project) && <span className="text-[13px] text-ink-soft">Preview build</span>}
      </div>
      <H className="mt-2 flex items-center justify-between gap-3 font-display text-xl font-bold text-ink">
        {project.name}
        <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-brand-terra-ink opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
      </H>
      <p className="mt-1 line-clamp-2 text-[15px] leading-relaxed text-ink-soft">{project.summary}</p>
    </Link>
  )
}

export function SelectedWork({ ids }: { ids: string[] }) {
  return (
    <Section id="work">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <SectionHeading align="left" eyebrow="Our work" title="Businesses we've helped online" lead="Real sites, live today. Tap any one to see what we built and why." />
        </Reveal>
        <Reveal delay={0.08}>
          <TextLink href="/work">See all our work</TextLink>
        </Reveal>
      </div>
      <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {ids.map((id, i) => (
          <Reveal as="li" key={id} delay={(i % 3) * 0.08}>
            <ProjectCard project={projectById(id)} />
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}

/* ---------- Testimonials: approved quotes only ---------- */
export function Testimonials() {
  if (approvedTestimonials.length === 0) return null
  const [lead, ...rest] = approvedTestimonials
  const p = projectById(lead.projectId)
  return (
    <Section tone="dark" id="testimonials">
      <Reveal>
        <figure className="mx-auto max-w-[860px] text-center">
          <Eyebrow tone="dark">What clients say</Eyebrow>
          <blockquote className="mt-8 font-display text-[28px] font-bold leading-[1.25] tracking-[-0.015em] text-balance sm:text-[36px]">
            &ldquo;{lead.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex flex-col items-center gap-1 text-[15px] text-brand-cream/80">
            <span className="font-bold text-white">{lead.author}</span>
            <Link href={`/work/${projectSlug(p)}`} className="rounded underline decoration-brand-terra decoration-2 underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream">
              See the {p.name} project
            </Link>
          </figcaption>
        </figure>
      </Reveal>
      {rest.length > 0 && (
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {rest.map((t) => (
            <li key={t.projectId} className="rounded-[20px] border border-white/10 p-6">
              <p className="text-[17px] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-bold text-white">{t.author}</p>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}

/* ---------- Experience strip ---------- */
export function ExperienceStrip() {
  return (
    <section className="border-y border-line bg-surface py-12">
      <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <p className="max-w-[44ch] text-[17px] leading-relaxed text-ink">
          <span className="font-bold">Trusted with serious payments, too.</span>{' '}
          <span className="text-ink-soft">Before the studio, our founder built payment platforms used in the UK, as an engineer at Mabilla Group.</span>
        </p>
        <ul className="flex flex-wrap gap-3">
          {experienceProjects.slice(0, 2).map((p) => (
            <li key={p.id}>
              <Link
                href={`/work/${projectSlug(p)}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[15px] font-medium text-ink transition-colors duration-150 hover:border-brand-terra-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink"
              >
                {p.name.replace(' Payment Platform', '').replace(' Open Banking Platform', '')}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ---------- FAQ ---------- */
export function Faq() {
  return (
    <Section id="faq" tone="alt">
      <Reveal>
        <SectionHeading eyebrow="Questions" title="Good questions, plain answers" />
      </Reveal>
      <div className="mx-auto mt-12 max-w-[760px] divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 rounded py-4 font-display text-xl font-bold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus size={20} aria-hidden="true" className="shrink-0 text-brand-terra-ink transition-transform duration-200 group-open:rotate-45" />
            </summary>
            <p className="pb-6 pr-10 text-[17px] leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

/* ---------- Closing CTA (on every page) ---------- */
export function ClosingCta() {
  return (
    <section className="bg-surface py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[28px] bg-brand-base px-7 py-14 text-brand-cream sm:px-14 lg:grid lg:min-h-[440px] lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-10 lg:py-16 dark:bg-[#1A0B13] dark:ring-1 dark:ring-white/10">
            <HeroGlow />
            <div className="relative max-w-[520px]">
              <h2 className="font-display text-[36px] font-extrabold leading-[1.05] tracking-[-0.025em] text-balance sm:text-5xl lg:text-[56px]">
                Ready to bring your business <span className="text-brand-blush">online?</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-brand-cream/80">
                Tell us about your business. We reply within 24 hours with a plan and quote, no obligation.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <PrimaryButton href={primaryCta.href}>{primaryCta.label}</PrimaryButton>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded text-base font-bold text-brand-cream underline-offset-[6px] decoration-2 decoration-brand-terra hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  Or message us on WhatsApp
                </a>
              </div>
            </div>
            {/* A fanned stack of real work, faded into the panel */}
            <div className="relative mt-12 hidden h-[340px] lg:mt-0 lg:block" aria-hidden="true">
              {['projectcatalogue', 'graffytea', 'craftycottage'].map((id, i) => {
                const p = projectById(id)
                return (
                  <div
                    key={id}
                    className="absolute w-[78%] overflow-hidden rounded-[14px] border-4 border-white/90 shadow-lift"
                    style={{ top: `${i * 18}%`, right: `${(2 - i) * 9}%`, transform: `rotate(${(i - 1) * 3}deg)` }}
                  >
                    <div className="relative aspect-[16/10]">
                      <Image src={p.imagePath} alt="" fill sizes="420px" className="object-cover object-top" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
