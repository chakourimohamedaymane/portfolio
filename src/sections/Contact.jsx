import { Mail, MapPin } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import ContactForm from '../components/ContactForm'
import { GithubIcon, LinkedinIcon } from '../components/Socials'
import { profile } from '../data/content'
import { useSettings } from '../hooks/useSettings'

export default function Contact() {
  const { t, tr } = useSettings()

  const rows = [
    { label: t.email, Icon: Mail, value: profile.email, empty: t.emailSoon, href: profile.email && `mailto:${profile.email}` },
    { label: 'LinkedIn', Icon: LinkedinIcon, value: profile.linkedin, empty: t.soon, href: profile.linkedin },
    { label: 'GitHub', Icon: GithubIcon, value: profile.github, empty: t.soon, href: profile.github },
    { label: t.facts.location, Icon: MapPin, value: tr(profile.location) },
  ]

  return (
    <Section id="contact"  title={t.contactTitle}>
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">{t.contactText}</p>

          <ul className="mt-8 space-y-5">
            {rows.map(({ label, Icon, value, empty, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line text-accent">
                  <Icon width="18" height="18" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-muted">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="break-all hover:text-accent"
                    >
                      {value.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                  ) : (
                    <span className={value ? '' : 'text-muted italic'}>{value || empty}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}><ContactForm /></Reveal>
      </div>
    </Section>
  )
}