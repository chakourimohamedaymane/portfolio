import { GraduationCap } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { education } from '../data/content'
import { useSettings } from '../hooks/useSettings'

export default function Education() {
  const { t, tr } = useSettings()

  return (
    <Section id="education"  title={t.educationTitle}>
      <ol className="space-y-5">
        {education.map((item) => (
          <li key={item.school}>
            <Reveal>
              <div className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent">
                  <GraduationCap size={26} aria-hidden="true" />
                </span>

                <div className="flex-1">
                  <h3 className="text-xl font-semibold">{tr(item.program)}</h3>
                  <p className="mt-1 text-muted">{item.school} · {tr(item.place)}</p>
                </div>

                {/* Kaybane ghir ila 3emmerti 'dates' f content.js */}
                {item.dates && <p className="font-mono text-sm text-accent">{item.dates}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}