import { BookOpen, ExternalLink, Lock } from 'lucide-react'
import { GitHubIcon } from './shared/BrandIcons'
import Badge from './shared/Badge'
import Button, { AnimatedArrow } from './shared/Button'
import Card, { CardBody, CardMedia } from './shared/Card'
import ProjectPreview from './ProjectPreview'

function hasValidUrl(url) {
  return Boolean(url) && url !== 'YOUR_GITHUB_URL' && url !== 'YOUR_SITE_URL'
}

function StatusBadge({ project }) {
  return (
    <Badge variant={project.featured ? 'accent' : 'neutral'}>{project.status}</Badge>
  )
}

function ProjectActions({ project, onOpenCaseStudy, onShowCredentials, size = 'sm' }) {
  const hasDemo = hasValidUrl(project.links.demo)
  const hasGithub = hasValidUrl(project.links.github)
  const hasCredentials = hasDemo && project.demoCredentials?.length > 0

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2.5">
        {hasDemo && (
          <Button href={project.links.demo} size={size}>
            <ExternalLink size={14} />
            Live Demo
          </Button>
        )}
        {hasGithub && (
          <Button href={project.links.github} variant="secondary" size={size}>
            <GitHubIcon size={14} />
            View GitHub
          </Button>
        )}
        <Button
          variant="link"
          size="link"
          onClick={() => onOpenCaseStudy(project)}
          aria-label={`Open case study for ${project.name}`}
        >
          <BookOpen size={14} />
          Case Study
          <AnimatedArrow size={14} />
        </Button>
      </div>
      {hasCredentials && (
        <button
          type="button"
          onClick={() => onShowCredentials(project)}
          className="inline-flex w-fit items-center gap-1.5 rounded-full border border-line-strong px-3 py-1.5 text-xs font-medium text-muted transition-colors duration-300 hover:border-accent-strong/35 hover:text-accent"
        >
          <Lock size={12} />
          Demo Credentials
        </button>
      )}
    </div>
  )
}

function TechChips({ tech, limit }) {
  const shown = tech.slice(0, limit)
  const extra = tech.length - shown.length
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((t) => (
        <Badge key={t} variant="outline" className="rounded-lg px-2.5 py-1 font-mono text-[11px]">
          {t}
        </Badge>
      ))}
      {extra > 0 && (
        <Badge variant="outline" className="rounded-lg px-2.5 py-1 font-mono text-[11px]">
          +{extra}
        </Badge>
      )}
    </div>
  )
}

export default function ProjectCard({ project, onOpenCaseStudy, onShowCredentials, featured = false, wide = false }) {
  if (featured) {
    return (
      <Card as="article" className="group overflow-hidden">
        <div className="grid lg:grid-cols-[1.05fr_1fr]">
          <CardMedia className="relative border-b border-line bg-card-muted lg:border-b-0 lg:border-r">
            <div className="absolute left-5 top-5 z-10">
              <Badge variant="accent" className="bg-card/90 backdrop-blur-sm">
                Featured Case Study
              </Badge>
            </div>
            <ProjectPreview variant={project.preview} screenshots={project.screenshots} />
          </CardMedia>

          <CardBody className="flex flex-col justify-center p-6 sm:p-9 lg:p-10">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-faint">{project.year}</span>
              <span className="h-px w-8 accent-hairline" aria-hidden="true" />
              <span className="type-kicker text-accent">Case Study</span>
            </div>
            <h3 className="type-h3 mt-4 font-semibold text-foreground">{project.name}</h3>
            <p className="mt-2 text-[15px] font-medium text-foreground/85">{project.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
            <div className="mt-6">
              <TechChips tech={project.tech} limit={6} />
            </div>
            <div className="mt-8 border-t border-line pt-6">
              <ProjectActions
                project={project}
                onOpenCaseStudy={onOpenCaseStudy}
                onShowCredentials={onShowCredentials}
                size="md"
              />
            </div>
          </CardBody>
        </div>
      </Card>
    )
  }

  return (
    <Card as="article" className="group flex h-full flex-col overflow-hidden">
      <div className={wide ? 'grid sm:grid-cols-[0.95fr_1.05fr]' : 'flex flex-1 flex-col'}>
        <CardMedia className={wide ? 'border-b border-line bg-card-muted sm:border-b-0 sm:border-r' : 'p-6 pb-0 sm:p-8 sm:pb-0'}>
          <div className={wide ? 'h-full' : 'overflow-hidden rounded-xl border border-line'}>
            <ProjectPreview variant={project.preview} screenshots={project.screenshots} />
          </div>
        </CardMedia>

        <CardBody className={wide ? 'flex flex-col justify-center' : 'flex flex-1 flex-col pt-5'}>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge project={project} />
            <span className="font-mono text-xs text-faint">{project.year}</span>
          </div>
          <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>
          <div className="mt-5">
            <TechChips tech={project.tech} limit={wide ? 6 : 4} />
          </div>
          <div className="mt-auto pt-6">
            <ProjectActions
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
              onShowCredentials={onShowCredentials}
            />
          </div>
        </CardBody>
      </div>
    </Card>
  )
}
