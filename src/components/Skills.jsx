import {
  Atom, Bot, Braces, Brain, Cable, Code2, Container, Database,
  FileCode2, GitBranch, GitFork, Heart, Hexagon, KeyRound, Layers,
  Layout, MousePointer2, Package, Palette, Route, ScanSearch, Send,
  Server, ServerCog, Sparkles, SquarePen, Terminal, Wand, Webhook,
  Workflow, Wrench, Zap,
} from 'lucide-react'
import { skillCategories } from '../config/site'
import Badge from './shared/Badge'
import Card from './shared/Card'
import Reveal from './shared/Reveal'
import Section from './shared/Section'
import SectionHeading from './shared/SectionHeading'

const categoryIcons = {
  server: Server, layout: Layout, database: Database,
  route: Route, wrench: Wrench, sparkles: Sparkles, bot: Bot,
}

const techIcons = {
  PHP: Code2, Laravel: ServerCog, 'REST APIs': Webhook, Authentication: KeyRound,
  Eloquent: Workflow, MySQL: Database, HTML: FileCode2, CSS: Palette,
  JavaScript: Braces, 'Vue.js': Hexagon, React: Atom, 'Node.js': Server,
  'Express.js': Route, MongoDB: Layers, Mongoose: Cable, Git: GitBranch,
  GitHub: GitFork, Postman: Send, Docker: Container, Vite: Zap,
  Composer: Package, Cursor: MousePointer2, opencode: Terminal, Claude: Brain,
  ChatGPT: Bot, 'GitHub Copilot': Wand, Gemini: Sparkles, Perplexity: ScanSearch,
  v0: SquarePen, Lovable: Heart, Bolt: Zap,
}

export default function Skills() {
  return (
    <Section id="skills" rule tone="soft">
      <SectionHeading
        index={3}
        eyebrow="Skills"
        title="Skills & Tools"
        description="Categorized by where I use them day to day — backend depth first, with the frontend and tooling that complete the stack."
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category, i) => {
          const CategoryIcon = categoryIcons[category.icon]
          const isWide = Boolean(category.wide)
          return (
            <Reveal
              key={category.id}
              delay={i * 0.06}
              className={isWide ? 'md:col-span-2 xl:col-span-3' : 'h-full'}
            >
              <Card as="article" className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl border border-accent-strong/20 bg-accent/8 text-accent">
                    <CategoryIcon size={18} aria-hidden="true" />
                  </div>
                  {category.inProgress && (
                    <Badge variant="teal">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-teal" aria-hidden="true" />
                      In progress
                    </Badge>
                  )}
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-foreground">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{category.description}</p>

                <ul className={`mt-5 flex flex-wrap gap-2 ${isWide ? 'xl:max-w-4xl' : ''}`}>
                  {category.skills.map((skill) => {
                    const Icon = techIcons[skill]
                    return (
                      <li key={skill}>
                        <Badge variant="neutral" className="rounded-lg px-3 py-1.5 text-[13px] font-normal">
                          {Icon && <Icon size={14} className="text-faint" aria-hidden="true" />}
                          {skill}
                        </Badge>
                      </li>
                    )
                  })}
                </ul>
              </Card>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
