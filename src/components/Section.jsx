import Reveal from './Reveal'

export default function Section({ id, file, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <Reveal>
        <p className="font-mono text-sm text-accent" aria-hidden="true">{file}</p>
        <h2 id={`${id}-title`} className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      </Reveal>
      <div className="mt-10 md:mt-14">{children}</div>
    </section>
  )
}