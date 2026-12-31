import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react'
import { site, navLinks } from '../config/site'
import useTheme from '../hooks/useTheme'
import useScrollSpy from '../hooks/useScrollSpy'
import { cn } from '../lib/cn'
import { EASE } from '../lib/motion'
import Button, { AnimatedArrow } from './shared/Button'
import { GitHubIcon, LinkedInIcon } from './shared/BrandIcons'

const primaryNav = navLinks
  .filter((link) => link.href !== '#home')
  .map((link) => (link.href === '#projects' ? { ...link, label: 'Work' } : link))

function ThemeToggle({ className }) {
  const { theme, toggle } = useTheme()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-full border border-line-strong text-muted transition-all duration-300 hover:border-accent-strong/35 hover:bg-card-muted hover:text-foreground',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
          transition={{ duration: 0.18, ease: EASE }}
          className="grid place-items-center"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy()
  const reduce = useReducedMotion()
  const menuButtonRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'glass border-b border-line shadow-[0_8px_30px_-24px_rgb(15,23,42,0.3)]'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <a href="#home" className="group flex shrink-0 items-center gap-3" aria-label={`${site.name} — home`}>
          <span className="accent-gradient-bg grid h-9 w-9 place-items-center rounded-xl font-display text-[13px] font-bold tracking-tight text-white shadow-[0_8px_20px_-10px_rgb(37,99,235,0.8)] transition-transform duration-300 group-hover:scale-105">
            {site.initials}
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-semibold tracking-tight text-foreground">
              {site.name}
            </span>
            <span className="mt-1 hidden text-[11px] text-faint sm:block">{site.shortTitle}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-line bg-card/60 p-1 lg:flex" aria-label="Primary">
          {primaryNav.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-300',
                  isActive ? 'text-foreground' : 'text-muted hover:text-foreground',
                )}
              >
                {isActive && !reduce && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full border border-line-strong bg-card shadow-[var(--shadow-card)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <a
            href={site.resumeUrl}
            download={site.resumeDownloadName}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[13px] font-medium text-muted transition-colors duration-300 hover:text-foreground"
          >
            <Download size={14} />
            Resume
          </a>
          <Button href="#contact" size="sm">
            Let&apos;s talk
            <AnimatedArrow size={14} />
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-foreground transition-colors duration-300 hover:bg-card-muted"
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="glass border-t border-line lg:hidden"
          >
            <nav className="container-site flex flex-col py-5" aria-label="Mobile">
              {primaryNav.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-3 py-3 text-base font-medium transition-colors',
                    active === link.href.slice(1)
                      ? 'bg-accent/8 text-accent'
                      : 'text-muted hover:bg-card-muted hover:text-foreground',
                  )}
                >
                  {link.label}
                  <span className="font-mono text-[11px] text-faint">{String(i + 1).padStart(2, '0')}</span>
                </a>
              ))}

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                <Button href="#contact" size="md" className="flex-1" onClick={() => setOpen(false)}>
                  Let&apos;s talk
                  <AnimatedArrow size={15} />
                </Button>
                <Button href={site.resumeUrl} variant="secondary" size="md" download={site.resumeDownloadName}>
                  <Download size={15} />
                  Resume
                </Button>
              </div>

              <div className="mt-4 flex items-center gap-4 text-xs text-faint">
                <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
                  <GitHubIcon size={14} /> GitHub
                </a>
                <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
                  <LinkedInIcon size={14} /> LinkedIn
                </a>
                <a href={`mailto:${site.email}`} className="ml-auto inline-flex items-center gap-1 transition-colors hover:text-foreground">
                  Email <ArrowUpRight size={12} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        className="accent-gradient-bg absolute bottom-0 left-0 h-[2px]"
        style={{ width: progressWidth }}
        aria-hidden="true"
      />
    </header>
  )
}
