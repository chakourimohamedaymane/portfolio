import { Award, BadgeCheck, ExternalLink } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { certifications } from '../data/content'
import { useSettings } from '../hooks/useSettings'

export default function Certifications() {
  const { t, tr } = useSettings()

  return (
    <Section id="certifications" title={t.certTitle}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => {
          const Icon = cert.credentialUrl ? BadgeCheck : Award

          return (
            <li key={tr(cert.name)}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className="card flex h-full flex-col p-6 hover:border-accent/60">
                  <Icon className="text-accent" aria-hidden="true" />
                  <p className="mt-4 font-mono text-xs text-muted">{tr(cert.issuer)}</p>
                  <h3 className="mt-1 mb-4 text-lg font-semibold">{tr(cert.name)}</h3>

                  <p className="mt-auto text-sm text-muted">
                    {cert.date && <span className="mr-3">{cert.date}</span>}
                    {cert.credentialUrl ? (
                      <a href={cert.credentialUrl} target="_blank" rel="noreferrer"
                        className="inline-flex items-center gap-1 text-accent hover:underline">
                        {t.credential} <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      !cert.date && t.pending
                    )}
                  </p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}