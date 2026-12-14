import { createContext, useContext, useEffect, useState } from 'react'


function useStored(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return localStorage.getItem(key) || fallback } catch { return fallback }
  })
  useEffect(() => {
    try { localStorage.setItem(key, value) } catch { /* ignore */ }
  }, [key, value])
  return [value, setValue]
}

export const SettingsContext = createContext(null)
export const useSettings = () => useContext(SettingsContext)

export function useSettingsState() {
  const [lang, setLang] = useStored('lang', 'en')
  const [theme, setTheme] = useStored('theme', 'dark')


  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { document.documentElement.classList.toggle('light', theme === 'light') }, [theme])


  const tr = (value) => (typeof value === 'string' ? value : value[lang])
  return { lang, setLang, theme, setTheme, tr }
}