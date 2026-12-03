import { ViewTransition } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react'
import { Reveal } from '@/components/site/Reveal'
import { Container, Eyebrow, Section } from '@/components/site/ui'
import { HeroGlow, ProjectCard } from '@/components/site/sections'
import { categoryNames } from '@/data/site'
import { approvedTestimonials } from '@/data/testimonials'
import { caseStudies } from '@/data/caseStudies'
import { clientProjects, findProjectBySlug, isLaunched, orderedProjects, projectData, projectSlug } from '@/data/projects'

export function generateStaticParams() {
  return projectData.map((p) => ({ slug: projectSlug(p) }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = findProjectBySlug(slug)
  if (!project) return {}
  return {
    title: project.name,
    description: project.summary.slice(0, 155),
    openGraph: { images: [{ url: project.imagePath }] },
  }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = findProjectBySlug(slug)
  if (!project) notFound()

  const index = orderedProjects.findIndex((p) => p.id === project.id)
  const next = orderedProjects[(index + 1) % orderedProjects.length]
  const launched = isLaunched(project)
  const quote = approvedTestimonials.find((t) => t.projectId === project.id)
  const similar = clientProjects.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 3)

  return (
    <article>
      <header className="relative overflow-hidden bg-brand-base pt-[72px] text-brand-cream dark:bg-brand-deep">
        <HeroGlow />
        <Container className="relative pt-10 pb-40 lg:pt-14 lg:pb-56">
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 rounded text-[15px] font-medium text-brand-cream/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All work
          </Link>
          <Reveal className="mt-6">
            <Eyebrow tone="dark">{project.founderRole ? 'Built at Mabilla Group' : categoryNames[project.category]}</Eyebrow>
            <h1 className="mt-5 max-w-[20ch] font-display text-[40px] font-extrabold leading-[1.04] tracking-[-0.03em] text-balance sm:text-5xl lg:text-[60px]">
              {project.name}
            </h1>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-brand-cream px-5 text-[15px] font-bold text-brand-base transition-colors duration-150 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cream focus-visible:ring-offset-2 focus-visible:ring-offset-brand-base"
              >
                {launched ? 'Visit the live site' : 'Open the preview'}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <span className="text-[15px] text-brand-cream/70">{project.domain}</span>
            </div>
          </Reveal>
        </Container>
      </header>

      {/* Screenshot overlaps the dark band, then the story continues on the light page */}
      <Container className="relative -mt-32 lg:-mt-44">
        <div className="overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-lift">
          <div className="relative aspect-[16/10]">
            <ViewTransition name={`project-${project.id}`} share="project-morph">
              <Image src={project.imagePath} alt={`${project.name} website, home page`} fill preload sizes="(max-width: 1200px) 100vw, 1136px" className="object-cover object-top" />
            </ViewTransition>
          </div>
        </div>
      </Container>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <h2 className="font-display text-[28px] font-bold leading-tight text-ink">The project</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{project.summary}</p>
            {caseStudies[project.id] && (
              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                <div className="rounded-[14px] bg-surface-alt p-6">
                  <dt className="text-sm font-bold uppercase tracking-wide text-brand-terra-ink">The challenge</dt>
                  <dd className="mt-2 text-[17px] leading-relaxed text-ink">{caseStudies[project.id].challenge}</dd>
                </div>
                <div className="rounded-[14px] bg-surface-alt p-6">
                  <dt className="text-sm font-bold uppercase tracking-wide text-ink-soft">What changed</dt>
                  <dd className="mt-2 text-[17px] leading-relaxed text-ink">{caseStudies[project.id].outcome}</dd>
                </div>
              </dl>
            )}
            {project.founderRole && (
              <p className="mt-6 rounded-[14px] border border-line bg-surface-alt p-5 text-[15px] leading-relaxed text-ink-soft">
                <strong className="text-ink">Founder experience.</strong> Built by Adeleke Sherifdeen as {project.founderRole} at Mabilla Group. Shown to illustrate payments expertise, not as a studio client project.
              </p>
            )}
            {!launched && <p className="mt-6 text-[15px] text-ink-soft">Finished build on a preview link, not yet launched on its own domain.</p>}
            {quote && (
              <figure className="mt-10 border-l-4 border-brand-terra pl-6">
                <blockquote className="font-display text-2xl font-bold leading-snug text-ink">&ldquo;{quote.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-[15px] text-ink-soft">{quote.author}</figcaption>
              </figure>
            )}
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-xl font-bold text-ink">What we built</h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[17px] text-ink">
                  <Check size={20} className="mt-0.5 shrink-0 text-brand-teal" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
            <h2 className="mt-10 text-sm font-bold text-ink-soft">Built with</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 text-[13px] text-ink-soft">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <nav aria-label="Keep exploring" className="mt-20 border-t border-line pt-10">
          <Link
            href={`/work/${projectSlug(next)}`}
            className="group flex min-h-11 items-center justify-between gap-6 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-terra-ink"
          >
            <span>
              <span className="block text-sm font-medium text-ink-soft">Next project</span>
              <span className="mt-1 block font-display text-3xl font-bold text-ink sm:text-4xl">{next.name}</span>
            </span>
            <ArrowRight size={32} aria-hidden="true" className="shrink-0 text-brand-terra-ink transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </nav>
      </Section>

      {similar.length > 0 && (
        <Section tone="alt">
          <h2 className="font-display text-[28px] font-bold text-ink">More {categoryNames[project.category].toLowerCase()} work</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((p) => (
              <li key={p.id}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  )
}
