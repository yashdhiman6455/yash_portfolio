import { Award, Braces, Briefcase, Layers, MapPin } from 'lucide-react'
import { about, site } from '../config/site'
import useCountUp from '../hooks/useCountUp'
import Badge from './shared/Badge'
import Card from './shared/Card'
import Reveal from './shared/Reveal'
import Section from './shared/Section'
import SectionHeading from './shared/SectionHeading'

const statIcons = {
  experience: Briefcase,
  stack: Braces,
  api: Layers,
  dev: Award,
}

function AnimatedStat({ item }) {
  const Icon = statIcons[item.icon] || Briefcase
  const numericPart = item.value.match(/\d+/)
  const number = numericPart ? parseInt(numericPart[0], 10) : 0
  const suffix = item.value.replace(/\d+/, '').trim()
  const { count, ref } = useCountUp(number, 1400)

  return (
    <div
      ref={ref}
      className="border-line flex flex-col gap-2.5 border-t pt-4 sm:border-t-0 sm:border-l sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
    >
      <Icon size={17} className="text-accent" aria-hidden="true" />
      <div className="font-display text-xl font-semibold tracking-tight text-foreground">
        {number > 0 ? `${count}${suffix ? '+' : ''}` : item.value}
      </div>
      <div className="type-kicker text-[10px] text-faint">{item.label}</div>
    </div>
  )
}

export default function About() {
  return (
    <Section id="about" rule>
      <SectionHeading
        index={1}
        eyebrow={about.eyebrow}
        title={about.title}
        description={`${site.title} based in ${site.location} · ${site.education.degree}`}
        split
      />

      <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
        <Reveal>
          <Card as="article" padded className="flex h-full flex-col">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <img
                src="/images/profile.webp"
                alt={site.name}
                width={80}
                height={100}
                loading="lazy"
                className="h-24 w-20 shrink-0 rounded-xl object-cover ring-1 ring-line-strong"
              />
              <div>
                <p className="type-kicker text-accent">Hello, I&apos;m</p>
                <h3 className="type-h3 mt-1 font-semibold text-foreground">{site.name}</h3>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Badge variant="accent">PHP / Laravel Web Developer</Badge>
                  <span className="inline-flex items-center gap-1.5 text-xs text-faint">
                    <MapPin size={13} /> {site.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 border-t border-line pt-7">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-[15px] leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-4 sm:gap-0">
                {about.highlights.map((item) => (
                  <AnimatedStat key={item.label} item={item} />
                ))}
              </div>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card as="article" padded className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="type-kicker text-accent">Timeline</p>
                <h3 className="type-h3 mt-1 font-semibold text-foreground">Developer Journey</h3>
              </div>
              <span className="font-mono text-xs text-faint">2023 — 2026</span>
            </div>

            <ol className="relative mt-8 flex-1 space-y-7 border-l border-line-strong pl-6">
              {about.journey.map((item) => (
                <li key={item.year} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent-strong bg-background"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-mono text-xs font-medium text-accent">{item.year}</span>
                    <h4 className="text-[15px] font-semibold text-foreground">{item.title}</h4>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  {item.tech?.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5" aria-label={`Technologies: ${item.tech.join(', ')}`}>
                      {item.tech.map((t) => (
                        <Badge key={t} variant="outline" className="rounded-md px-2 py-0.5 font-mono text-[10px]">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>

            <div className="mt-8 space-y-2 border-t border-line pt-5 text-[13px] text-muted">
              {[site.education.degree, site.education.current].map((line) => (
                <p key={line} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-teal" aria-hidden="true" />
                  {line}
                </p>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
