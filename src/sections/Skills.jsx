import { Database, Layout, Server, Wrench } from 'lucide-react'
import Section from '../components/Section'
import Reveal from '../components/Reveal'
import { skills } from '../data/content'
import { useSettings } from '../hooks/useSettings'

// Icône l kol catégorie (l'clé = id f content.js)
const icons = { frontend: Layout, backend: Server, data: Database, tools: Wrench }

export default function Skills() {
  const { t, tr } = useSettings()

  return (
    <Section id="skills"  title={t.skillsTitle}>
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((group, i) => {
          const Icon = icons[group.id] || Wrench
          return (
            <Reveal key={group.id} delay={(i % 2) * 0.1}>
              <div className="card h-full p-6 hover:border-accent/60">
                <h3 className="flex items-center gap-3 text-xl font-semibold">
                  <Icon size={20} className="text-accent" aria-hidden="true" /> {tr(group.name)}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-lg border border-line bg-bg px-3 py-1.5 font-mono text-[13px]">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}