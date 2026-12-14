import { ExternalLink, Image } from 'lucide-react'
import { GithubIcon } from './Socials'
import { useSettings } from '../hooks/useSettings'


function ProjectLink({ href, className, children }) {
  const { t } = useSettings()
  if (!href) {
    return <button type="button" disabled className="btn-off w-full px-3" title={t.soon}>{children}</button>
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${className} w-full px-3`}>
      {children}
    </a>
  )
}

export default function ProjectCard({ project }) {
  const { t, tr } = useSettings()

  return (
    <article className="card group flex h-full flex-col overflow-hidden hover:-translate-y-1.5 hover:border-accent/60">
      {}
      <div className="relative aspect-video overflow-hidden border-b border-line bg-bg">
        {project.image ? (
          <img
            src={project.image}
            alt={tr(project.name)}
            loading="lazy"
            width="640"
            height="360"
            className="size-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid size-full place-content-center justify-items-center gap-2 text-sm text-muted">
            <Image size={28} aria-hidden="true" /> {t.shot}
          </div>
        )}

        {project.placeholder && (
          <span className="absolute top-3 left-3 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] text-accent">
            {t.placeholder}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold">{tr(project.name)}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{tr(project.description)}</p>

        <ul className="mt-4 mb-5 flex flex-wrap gap-2">
          {project.tech.map((name, i) => (
            <li key={i} className="rounded-md bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">{name}</li>
          ))}
        </ul>

        <div className="mt-auto grid gap-2">
          <ProjectLink href={project.demo} className="btn-primary">
            <ExternalLink size={15} aria-hidden="true" /> {t.demo}
          </ProjectLink>
          <ProjectLink href={project.repo} className="btn-ghost">
            <GithubIcon width="15" height="15" /> {t.repo}
          </ProjectLink>
        </div>
      </div>
    </article>
  )
}