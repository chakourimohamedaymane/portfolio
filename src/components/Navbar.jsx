import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useSettings } from '../hooks/useSettings'

export default function Navbar() {
  const { t, lang, setLang, theme, setTheme } = useSettings()
  const [open, setOpen] = useState(false)   // menu mobile m7ll wla la
  const [active, setActive] = useState('')  // section li dahra daba
  const links = Object.entries(t.nav)       // [['about','About'], ...]

  // Kanchoufou chno section dahra bach nlowno l'lien
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Touche Échap kat9fel l'menu
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const iconButton = 'grid size-11 place-items-center rounded-full border border-line hover:border-accent hover:text-accent'

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-display text-lg font-bold" aria-label="Mohamed Aymane Chakouri, home">
          <span className="text-accent">&lt;</span>MAC<span className="text-accent"> /&gt;</span>
        </a>

        {}
        <ul className="hidden gap-7 text-sm lg:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`transition hover:text-accent ${active === id ? 'text-accent' : 'text-muted'}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-2">
          <button type="button" className={`${iconButton} font-mono text-xs font-bold`} aria-label={t.language}
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}>
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
          <button type="button" className={iconButton} aria-label={t.theme}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" className={`${iconButton} lg:hidden`} aria-label={t.menu} aria-expanded={open}
            onClick={() => setOpen(!open)}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      {open && (
        <ul className="border-t border-line bg-bg px-5 py-3 lg:hidden">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="block py-3 text-lg hover:text-accent" onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}