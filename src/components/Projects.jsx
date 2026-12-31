import { projects } from '../config/site'
import ProjectCard from './ProjectCard'
import Reveal from './shared/Reveal'
import Section from './shared/Section'
import SectionHeading from './shared/SectionHeading'

export default function Projects({ onOpenCaseStudy, onShowCredentials }) {
  const [lead, ...rest] = projects
  const oddRest = rest.length % 2 === 1

  return (
    <Section id="projects" tone="soft" rule>
      <SectionHeading
        index={4}
        eyebrow="Work"
        title="Latest Projects"
        description="A selection of production-style work — from a full e-commerce storefront to an AI-powered form builder, a property rental platform and browser-based automation."
      />

      <div className="space-y-6">
        <Reveal>
          <ProjectCard
            project={lead}
            featured
            onOpenCaseStudy={onOpenCaseStudy}
            onShowCredentials={onShowCredentials}
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((project, i) => {
            const wide = oddRest && i === rest.length - 1
            return (
              <Reveal key={project.id} delay={i * 0.07} className={wide ? 'md:col-span-2' : ''}>
                <ProjectCard
                  project={project}
                  wide={wide}
                  onOpenCaseStudy={onOpenCaseStudy}
                  onShowCredentials={onShowCredentials}
                />
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
