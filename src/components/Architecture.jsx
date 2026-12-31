import { ArrowDown, Cloud, Cpu, Database, Layout, Route } from 'lucide-react'
import { architecture } from '../config/site'
import Reveal from './shared/Reveal'
import Section from './shared/Section'
import SectionHeading from './shared/SectionHeading'

const layerIcons = { layout: Layout, route: Route, cpu: Cpu, database: Database, cloud: Cloud }

export default function Architecture() {
  return (
    <Section id="architecture" rule>
      <SectionHeading
        index={5}
        eyebrow={architecture.eyebrow}
        title={architecture.title}
        description={architecture.description}
        split
      />

      <ol className="relative mx-auto max-w-3xl border-l border-line-strong pl-6 sm:pl-8">
        {architecture.layers.map((layer, i) => {
          const Icon = layerIcons[layer.icon]
          return (
            <li key={layer.title}>
              <Reveal delay={i * 0.07}>
                <div className="relative pb-5 last:pb-0">
                  <span
                    className="absolute -left-[37px] top-0 grid h-9 w-9 place-items-center rounded-xl border border-accent-strong/25 bg-card text-accent sm:-left-[45px]"
                    aria-hidden="true"
                  >
                    <Icon size={16} />
                  </span>
                  <div className="surface-card surface-hover flex flex-wrap items-center justify-between gap-2 rounded-xl px-5 py-4 sm:px-6">
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</span>
                        <h3 className="font-display text-base font-semibold text-foreground">{layer.title}</h3>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{layer.detail}</p>
                    </div>
                    <span className="font-mono text-[11px] text-accent">{layer.tech.join(' / ')}</span>
                  </div>
                </div>
              </Reveal>
              {i < architecture.layers.length - 1 && (
                <ArrowDown size={14} className="ml-[11px] mb-4 text-faint/60 sm:ml-[15px]" aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
