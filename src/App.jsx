import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { SettingsContext, useSettingsState } from './hooks/useSettings'
import { ui } from './data/ui'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Contact from './sections/Contact'

export default function App() {
  const settings = useSettingsState()
  const t = ui[settings.lang] || ui.en

  return (
    <SettingsContext.Provider value={{ ...settings, t }}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          {}
          <a
            href="#main"
            className="sr-only z-100 rounded-lg bg-accent px-4 py-2 text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </MotionConfig>
      </LazyMotion>
    </SettingsContext.Provider>
  )
}