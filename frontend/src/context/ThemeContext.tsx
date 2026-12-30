import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import type { ResolvedTheme, ThemePreference } from '../types/theme'
import { ThemeContext } from './themeContextDefinition'

const STORAGE_KEY = 'recla-theme'

const getSavedPreference = (): ThemePreference => {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState<ThemePreference>(getSavedPreference)

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const applyTheme = () => {
      const theme: ResolvedTheme = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference
      document.documentElement.dataset.theme = theme
    }

    applyTheme()

    if (preference !== 'system') return

    media.addEventListener('change', applyTheme)
    return () => media.removeEventListener('change', applyTheme)
  }, [preference])

  const updatePreference = (nextPreference: ThemePreference) => {
    localStorage.setItem(STORAGE_KEY, nextPreference)
    setPreference(nextPreference)
  }

  return (
    <ThemeContext.Provider value={{ preference, setPreference: updatePreference }}>
      {children}
    </ThemeContext.Provider>
  )
}
