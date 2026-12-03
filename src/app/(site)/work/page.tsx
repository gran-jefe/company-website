import type { Metadata } from 'next'
import { WorkGrid } from '@/components/site/WorkGrid'
import { Reveal } from '@/components/site/Reveal'
import { PageHero, ProjectCard } from '@/components/site/sections'
import { Section, SectionHeading } from '@/components/site/ui'
import { clientProjects, experienceProjects } from '@/data/projects'

export const metadata: Metadata = {
  title: 'Our work',
  description: 'Online stores, business websites and apps built by Gran Jefe Studio for shops, schools, property firms and more. Live and in use today.',
}

export default function WorkPage() {
  const cards = Object.fromEntries(clientProjects.map((p, i) => [p.id, <ProjectCard key={p.id} project={p} headingLevel="h2" preload={i < 3} />]))
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Sites that are <span className="text-brand-blush">working for real businesses.</span>
          </>
        }
        lead="Shops, bakeries, schools and property firms. Pick your kind of business to see what we built for others like you."
      />
      <Section>
        <WorkGrid cards={cards} />
      </Section>
      <Section tone="alt">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Experience"
            title="Built at Mabilla Group"
            lead="Payment platforms our founder engineered as an employee before starting the studio. Shown for experience, not as studio client work."
          />
        </Reveal>
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {experienceProjects.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
