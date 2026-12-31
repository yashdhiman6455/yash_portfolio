import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { site, navLinks } from '../config/site'
import { GitHubIcon, LinkedInIcon } from './shared/BrandIcons'

export default function Footer() {
  const year = new Date().getFullYear()
  const quickLinks = navLinks.filter((link) => link.href !== '#home')

  return (
    <footer className="section-rule border-t border-line-strong bg-background-soft">
      <div className="container-site py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a href="#home" className="group inline-flex items-center gap-3" aria-label={`${site.name} — back to top`}>
              <span className="accent-gradient-bg grid h-9 w-9 place-items-center rounded-xl font-display text-[13px] font-bold tracking-tight text-white transition-transform duration-300 group-hover:scale-105">
                {site.initials}
              </span>
              <span className="font-display text-[17px] font-semibold tracking-tight text-foreground">
                {site.name}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent-strong/35 hover:text-foreground"
              >
                <GitHubIcon size={16} />
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent-strong/35 hover:text-foreground"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="grid h-9 w-9 place-items-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent-strong/35 hover:text-foreground"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="type-kicker text-faint">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    {link.href === '#projects' ? 'Work' : link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="type-kicker text-faint">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={site.resumeUrl}
                  download={site.resumeDownloadName}
                  className="group inline-flex items-center gap-1 text-muted transition-colors hover:text-foreground"
                >
                  Download resume
                  <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              <li>
                <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-muted transition-colors hover:text-foreground">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="text-muted transition-colors hover:text-foreground">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center">
          <p>© {year} {site.name}. All rights reserved.</p>
          <a
            href="#home"
            className="group inline-flex items-center gap-1.5 font-medium text-muted transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp size={13} className="transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
