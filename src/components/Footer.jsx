import { ArrowUp } from 'lucide-react'
import { profile } from '../data/content'
import { useSettings } from '../hooks/useSettings'

export default function Footer() {
  const { t } = useSettings()

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. {t.footer}</p>
        <a href="#home" className="inline-flex items-center gap-1.5 hover:text-accent">
          {t.top} <ArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}