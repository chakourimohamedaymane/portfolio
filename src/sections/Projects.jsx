import Section from '../components/Section'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/content'
import { useSettings } from '../hooks/useSettings'

export default function Projects() {
  const { t } = useSettings()

  return (
    <Section id="projects"  title={t.projectsTitle}>
      {}
      {projects.some((p) => p.placeholder) && <p className="-mt-4 mb-8 text-muted">{t.projectsNote}</p>}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={(i % 3) * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}