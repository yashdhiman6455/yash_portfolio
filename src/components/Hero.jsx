import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Download, MapPin } from 'lucide-react'
import { site, hero } from '../config/site'
import { EASE, heroStagger, heroItem } from '../lib/motion'
import Button, { AnimatedArrow } from './shared/Button'
import { GitHubIcon, LinkedInIcon } from './shared/BrandIcons'

function PortraitVisual() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const parallax = useTransform(scrollYProgress, [0, 0.3], [0, reduce ? 0 : -36])

  return (
    <motion.div
      style={{ y: parallax }}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      className="relative mx-auto w-full max-w-[26rem] lg:max-w-none"
    >
      <div
        className="pointer-events-none absolute -inset-10 rounded-full opacity-70 blur-3xl aurora-hero"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2.25rem] border border-line-strong/40"
        aria-hidden="true"
      />

      <div className="surface-card relative overflow-hidden rounded-panel p-2.5 sm:p-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-card-muted">
          <img
            src="/images/profile.webp"
            alt={site.name}
            width={512}
            height={640}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#090c11]/85 via-[#090c11]/25 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
            <div>
              <p className="type-kicker text-white/65">{site.shortTitle}</p>
              <p className="mt-1 font-display text-xl font-semibold tracking-tight text-white">
                {site.name}
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/10 font-display text-xs font-semibold text-white backdrop-blur-md">
              {site.initials}
            </span>
          </div>
        </div>
      </div>

      <div className="surface-card absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-6 sm:px-5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 font-display text-sm font-bold text-accent">
          {site.experienceYears}
        </span>
        <div className="leading-tight">
          <p className="text-[13px] font-semibold text-foreground">Years of experience</p>
          <p className="text-[11px] text-muted">Laravel &amp; full-stack</p>
        </div>
      </div>

      <div className="surface-card absolute -right-2 top-6 flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-foreground sm:-right-5">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
        </span>
        Available
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex min-h-[94svh] items-center overflow-hidden pt-28 pb-16 md:pt-36 md:pb-20"
    >
      <div className="aurora-hero pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-grid mask-fade pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container-site relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <motion.div variants={heroStagger} initial="hidden" animate="visible">
            <motion.div variants={heroItem} className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-status/25 bg-status/8 px-3.5 py-1.5 text-xs font-medium text-status">
                <span className="h-1.5 w-1.5 rounded-full bg-status" aria-hidden="true" />
                {hero.badge}
              </span>
              <span className="type-kicker text-faint">{hero.eyebrow}</span>
            </motion.div>

            <motion.h1
              variants={heroItem}
              className="type-display balance-text mt-8 font-bold text-foreground"
            >
              <span className="block">{hero.headingA}.</span>
              <span className="mt-1 block font-medium text-muted">
                Building{' '}
                <span className="accent-gradient-text font-semibold">{hero.headingB}</span>
              </span>
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="type-lead mt-7 max-w-xl text-muted"
            >
              {hero.description}
            </motion.p>

            <motion.div variants={heroItem} className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button href={hero.primaryCta.href} size="lg" magnetic>
                {hero.primaryCta.label}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
              <Button href={site.resumeUrl} variant="secondary" size="lg" download={site.resumeDownloadName}>
                <Download size={16} />
                {hero.secondaryCta.label}
              </Button>
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted"
            >
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <GitHubIcon size={16} />
                GitHub
                <AnimatedArrow size={13} className="text-faint group-hover:text-accent" />
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <LinkedInIcon size={16} />
                LinkedIn
                <AnimatedArrow size={13} className="text-faint group-hover:text-accent" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-faint">
                <MapPin size={14} />
                {site.location}
              </span>
            </motion.div>
          </motion.div>

          <PortraitVisual />
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 rounded-full border border-line-strong p-2 text-faint transition-colors hover:text-foreground lg:block"
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowUpRight size={16} className="rotate-90" />
      </motion.a>
    </section>
  )
}
