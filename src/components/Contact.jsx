import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { contact, site } from '../config/site'
import { submitContactMessage, mailtoHref } from '../lib/contact'
import { cn } from '../lib/cn'
import { AnimatedArrow } from './shared/Button'
import Card from './shared/Card'
import Reveal from './shared/Reveal'
import Section from './shared/Section'
import SectionHeading from './shared/SectionHeading'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './shared/BrandIcons'

const channelIcons = {
  mail: (className) => <Mail size={17} className={className} />,
  whatsapp: (className) => <WhatsAppIcon size={17} className={className} />,
  linkedin: (className) => <LinkedInIcon size={17} className={className} />,
  github: (className) => <GitHubIcon size={17} className={className} />,
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Field({ label, error, children, fieldId }) {
  return (
    <div>
      <label
        htmlFor={fieldId}
        className="type-kicker mb-2 block text-[10px] text-faint"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${fieldId}-error`} role="alert" className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass = (hasError) =>
  cn(
    'w-full rounded-xl border bg-background-soft px-4 py-3 text-sm text-foreground placeholder:text-faint transition-all duration-200',
    'focus:border-accent-strong focus:outline-none focus:ring-2 focus:ring-ring/20',
    hasError ? 'border-red-500/60' : 'border-line-strong hover:border-accent-strong/35',
  )

function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const setValue = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (values.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    if (values.message.trim().length < 10) next.message = 'Message must be at least 10 characters.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus('submitting')
    const { whatsappUrl } = submitContactMessage(values)
    window.open(whatsappUrl, '_blank', 'noopener')
    setTimeout(() => {
      setStatus('success')
      setValues({ name: '', email: '', message: '' })
    }, 700)
  }

  return (
    <Card as="form" onSubmit={handleSubmit} noValidate className="space-y-5 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name} fieldId="cf-name">
          <input
            id="cf-name"
            type="text"
            value={values.name}
            onChange={setValue('name')}
            placeholder="Your name"
            autoComplete="name"
            className={inputClass(errors.name)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'cf-name-error' : undefined}
          />
        </Field>
        <Field label="Email" error={errors.email} fieldId="cf-email">
          <input
            id="cf-email"
            type="email"
            value={values.email}
            onChange={setValue('email')}
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClass(errors.email)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'cf-email-error' : undefined}
          />
        </Field>
      </div>

      <Field label="Message" error={errors.message} fieldId="cf-message">
        <textarea
          id="cf-message"
          rows={5}
          value={values.message}
          onChange={setValue('message')}
          placeholder="Tell me about your project or opportunity…"
          className={cn(inputClass(errors.message), 'resize-none')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
        />
      </Field>

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-status/25 bg-status/8 px-4 py-3 text-sm text-status"
        >
          <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
          <span>Message ready — it should open in WhatsApp. Thank you for reaching out!</span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500"
        >
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <span>Something went wrong sending your message. Please try again or email me directly.</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group accent-gradient-bg inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white shadow-[0_10px_26px_-14px_rgb(37,99,235,0.8)] transition-all duration-300 hover:brightness-[1.06] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <AnimatedArrow size={15} />
          </>
        )}
      </button>
    </Card>
  )
}

export default function Contact() {
  return (
    <Section id="contact" rule>
      <SectionHeading
        index={6}
        eyebrow={contact.eyebrow}
        title={contact.title}
        description={contact.text}
      />

      <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-8">
        <Reveal>
          <Card as="aside" padded className="flex h-full flex-col">
            <p className="type-kicker text-accent">Get in touch</p>
            <h3 className="type-h3 mt-3 font-semibold text-foreground">
              Let&apos;s build something great together.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Open to freelance work, full-time roles and interesting collaborations — I typically
              respond within a couple of days.
            </p>

            <div className="mt-8 space-y-2.5">
              {contact.channels.map((channel) => {
                const Icon = channelIcons[channel.icon]
                const isEmail = channel.icon === 'mail'
                const href = isEmail ? mailtoHref : channel.href
                const target = isEmail ? undefined : '_blank'
                return (
                  <a
                    key={channel.label}
                    href={href}
                    target={target}
                    rel={isEmail ? undefined : 'noopener noreferrer'}
                    className={cn(
                      'group flex items-center gap-3.5 rounded-xl border px-4 py-3 transition-all duration-300',
                      isEmail
                        ? 'border-accent-strong/25 bg-accent/6 hover:border-accent-strong/40 hover:bg-accent/10'
                        : 'border-line hover:border-accent-strong/30 hover:bg-card-muted',
                    )}
                  >
                    <span
                      className={cn(
                        'grid h-9 w-9 shrink-0 place-items-center rounded-lg border',
                        isEmail ? 'border-accent-strong/25 bg-accent/10 text-accent' : 'border-line-strong text-muted',
                      )}
                    >
                      {Icon(isEmail ? 'text-accent' : 'text-muted group-hover:text-accent')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-foreground">{channel.label}</span>
                      <span className="block truncate font-mono text-xs text-faint">{channel.value}</span>
                    </span>
                    <AnimatedArrow size={15} className="text-faint group-hover:text-accent" />
                  </a>
                )
              })}

              <a
                href="tel:+918569885563"
                className="group flex items-center gap-3.5 rounded-xl border border-line px-4 py-3 transition-all duration-300 hover:border-accent-strong/30 hover:bg-card-muted"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line-strong text-muted">
                  <Phone size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-foreground">Phone</span>
                  <span className="block truncate font-mono text-xs text-faint">{site.phone}</span>
                </span>
                <AnimatedArrow size={15} className="text-faint group-hover:text-accent" />
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-line px-4 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line-strong text-muted">
                  <MapPin size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-foreground">Location</span>
                  <span className="block font-mono text-xs text-faint">{site.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-auto pt-7 text-[13px] leading-relaxed text-muted">
              Prefer email? Reach me at{' '}
              <a href={mailtoHref} className="font-semibold text-accent underline-offset-4 hover:underline">
                {contact.channels[0].value}
              </a>
              .
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
