import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { profile } from '../data/content'
import { useSettings } from '../hooks/useSettings'

export default function About() {
  const { t, tr } = useSettings()

  const facts = [
    [t.facts.location, tr(profile.location)],
    [t.facts.languages, t.facts.langList],
    [t.facts.goal, t.facts.goalText],
  ]

  return (
    <Section id="about"  title={t.aboutTitle}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {t.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </Reveal>

        <Reveal delay={0.1}>
          <dl className="card divide-y divide-line px-6">
            {facts.map(([term, value]) => (
              <div key={term} className="py-5">
                <dt className="font-mono text-xs text-accent">{term}</dt>
                <dd className="mt-1.5">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}