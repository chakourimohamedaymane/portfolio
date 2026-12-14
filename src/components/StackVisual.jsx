import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Database, MonitorSmartphone, Server } from 'lucide-react'
import { useSettings } from '../hooks/useSettings'

const layers = [
  { key: 'ui', Icon: MonitorSmartphone, file: 'Projects.jsx',
    code: `useEffect(() => {\n  fetch('/api/projects')\n    .then((res) => res.json())\n    .then(setProjects)\n}, [])` },
  { key: 'api', Icon: Server, file: 'routes/api.php',
    code: `Route::get('/projects', function () {\n  return Project::latest()\n    ->get();\n});` },
  { key: 'db', Icon: Database, file: 'query.sql',
    code: `SELECT *\nFROM projects\nORDER BY created_at DESC;` },
]

export default function StackVisual() {
  const { t } = useSettings()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()


  useEffect(() => {
    if (paused || reduced) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % layers.length), 3500)
    return () => clearInterval(timer)
  }, [paused, reduced])

  const layer = layers[index]

  return (
    <div className="card overflow-hidden shadow-[0_40px_80px_-50px_var(--accent-2)]" onMouseEnter={() => setPaused(true)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-xs text-muted">
        <span className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-line" />)}
        </span>
        <span>{layer.file}</span>
      </div>

      <pre className="h-44 overflow-x-auto p-5 font-mono text-[13px] leading-6"><code>{layer.code}</code></pre>

      <div className="border-t border-line p-4">
        <p className="mb-3 text-xs text-muted">{t.stack.label}</p>
        <div className="grid grid-cols-3 gap-2">
          {layers.map(({ key, Icon }, i) => (
            <button
              key={key}
              type="button"
              aria-pressed={i === index}
              onClick={() => { setIndex(i); setPaused(true) }}
              className={`flex flex-col items-center gap-1.5 rounded-xl border py-3 text-xs transition ${
                i === index ? 'border-accent bg-accent/10 text-accent' : 'border-line text-muted hover:text-text'
              }`}
            >
              <Icon size={18} aria-hidden="true" />
              {t.stack[key]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}