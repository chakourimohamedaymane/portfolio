import { m } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import Socials from '../components/Socials'
import StackVisual from '../components/StackVisual'
import { profile } from '../data/content'
import { useSettings } from '../hooks/useSettings'

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
})

export default function Hero() {
  const { t, tr } = useSettings()

  return (
    <section id="home" className="relative isolate">
      <div className="grid-bg absolute inset-0 -z-10 opacity-60" aria-hidden="true" />

      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-14 px-5 pt-28 pb-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <m.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs text-muted">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" /> {t.status}
          </m.p>

          <m.h1 {...rise(0.1)} className="mt-6 text-[2.75rem] leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-[4rem]">
            Mohamed Aymane{' '}
            <span className="bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent">Chakouri</span>
          </m.h1>

          <m.p {...rise(0.2)} className="mt-5 font-display text-xl font-medium sm:text-2xl">{tr(profile.title)}</m.p>
          <m.p {...rise(0.25)} className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{t.intro}</m.p>

          <m.div {...rise(0.3)} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">{t.view} <ArrowRight size={16} aria-hidden="true" /></a>
            <a href="#contact" className="btn-ghost">{t.contactMe}</a>

            {/* Ila 3ndek CV: bouton actif. Ila la: bouton "bientôt" */}
            {profile.cv ? (
              <a href={profile.cv} download className="btn-ghost"><Download size={16} aria-hidden="true" /> {t.cv}</a>
            ) : (
              <button type="button" disabled className="btn-off"><Download size={16} aria-hidden="true" /> {t.cvSoon}</button>
            )}
          </m.div>

          <m.div {...rise(0.4)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Socials />
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <MapPin size={16} aria-hidden="true" /> {tr(profile.location)}
            </span>
          </m.div>
        </div>

        <m.div {...rise(0.3)} className="min-w-0"><StackVisual /></m.div>
      </div>
    </section>
  )
}