import { useState } from 'react'
import { Send } from 'lucide-react'
import { useSettings } from '../hooks/useSettings'


const KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function ContactForm() {
  const { t } = useSettings()
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | off


  function validate(data) {
    const found = {}
    for (const field of ['name', 'email', 'message']) {
      if (!data.get(field).trim()) found[field] = 'required'
    }
    if (!found.email && !/^\S+@\S+\.\S+$/.test(data.get('email'))) found.email = 'badEmail'
    return found
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    const found = validate(data)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return form.elements[first].focus() 

    if (!KEY) return setStatus('off') 

    setStatus('sending')
    data.append('access_key', KEY)
    data.append('subject', 'New message from your portfolio')
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const result = await response.json()
      if (!result.success) throw new Error(result.message)
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const field = (name, label, extra) => {
    const Tag = name === 'message' ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={name} className="mb-2 block text-sm font-medium">{label}</label>
        <Tag
          id={name}
          name={name}
          className="field"
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          {...extra}
        />
        {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-sm text-accent">{t.form[errors[name]]}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 md:p-8">
      {/* Khanat makhfiya: l'robots kay3emmrouha, l'insan la */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      {field('name', t.form.name, { autoComplete: 'name' })}
      {field('email', t.form.email, { type: 'email', autoComplete: 'email' })}
      {field('message', t.form.message, { rows: 5 })}

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-60">
        <Send size={16} aria-hidden="true" /> {status === 'sending' ? t.form.sending : t.form.send}
      </button>

      <p role="status" className="text-sm text-muted">
        {['success', 'error', 'off'].includes(status) && t.form[status]}
      </p>
    </form>
  )
}