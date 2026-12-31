import { Check } from 'lucide-react'
import { experience } from '../config/site'
import Badge from './shared/Badge'
import Reveal from './shared/Reveal'
import Section from './shared/Section'
import SectionHeading from './shared/SectionHeading'

export default function Experience() {
  return (
    <Section id="experience" rule>
      <SectionHeading
        index={2}
        eyebrow="Career"
        title="Experience"
        description="Three years of shipping production software — currently focused on Laravel, APIs and integrations, and moving toward full-stack ownership."
      />

      <div className="border-t border-line-strong">
        {experience.map((job, i) => (
          <Reveal key={`${job.company}-${i}`} delay={i * 0.08}>
            <article className="grid gap-6 border-b border-line py-9 md:grid-cols-[0.42fr_1fr] md:gap-12 md:py-12">
              <div>
                <p className="type-kicker text-accent">{job.period}</p>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-foreground">
                  {job.company}
                </h3>
                <p className="mt-1 text-sm text-muted">{job.role}</p>
                {i === 0 && (
                  <Badge variant="teal" className="mt-4">
                    Most Recent
                  </Badge>
                )}
              </div>

              <div>
                <p className="type-lead text-foreground/90">{job.description}</p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
                        <Check size={10} aria-hidden="true" />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-1.5" aria-label={`Technologies used at ${job.company}`}>
                  {job.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="rounded-lg px-2.5 py-1 font-mono text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
