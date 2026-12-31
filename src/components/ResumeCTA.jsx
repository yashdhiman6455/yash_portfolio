import { ArrowRight, Download, FileText } from 'lucide-react'
import { resume, site } from '../config/site'
import Button, { AnimatedArrow } from './shared/Button'
import Reveal from './shared/Reveal'
import Section from './shared/Section'

export default function ResumeCTA() {
  return (
    <Section id="resume" rule tone="soft">
      <Reveal clip>
        <div className="relative overflow-hidden rounded-panel border border-line-strong bg-card px-6 py-14 text-center shadow-[var(--shadow-card)] sm:px-12 md:py-20">
          <div className="aurora-hero pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="accent-hairline pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden="true" />

          <div className="relative">
            <p className="type-kicker text-accent">{resume.eyebrow}</p>
            <h2 className="type-h1 balance-text mx-auto mt-5 max-w-2xl font-semibold text-foreground">
              {resume.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-muted md:text-base">
              {resume.text}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button
                href={resume.primaryCta.href}
                size="lg"
                download={site.resumeDownloadName}
                magnetic
              >
                <Download size={16} />
                {resume.primaryCta.label}
              </Button>
              <Button href={resume.secondaryCta.href} variant="secondary" size="lg">
                {resume.secondaryCta.label}
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            </div>

            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              <FileText size={15} />
              View Resume
              <AnimatedArrow size={14} />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
