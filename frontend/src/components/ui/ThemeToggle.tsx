import { Monitor, Moon, Sun } from 'lucide-react'
import type { ThemePreference } from '../../types/theme'

export type { ThemePreference } from '../../types/theme'

interface ThemeToggleProps {
  value: ThemePreference
  onChange: (value: ThemePreference) => void
}

const themeLabels: Record<ThemePreference, string> = {
  light: 'Clair',
  dark: 'Sombre',
  system: 'Système',
}

const themeIcons: Record<ThemePreference, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const nextTheme: Record<ThemePreference, ThemePreference> = {
  light: 'dark',
  dark: 'system',
  system: 'light',
}

function ThemeToggle({ value, onChange }: ThemeToggleProps) {
  const Icon = themeIcons[value]
  const next = nextTheme[value]
  const label = themeLabels[value]
  const nextLabel = themeLabels[next]

  return (
    <button
      type="button"
      className="btn btn-sm btn-ghost btn-circle"
      aria-label={`Thème actuel : ${label}. Passer à ${nextLabel}`}
      title={`Thème ${label} — cliquer pour ${nextLabel}`}
      onClick={() => onChange(next)}
    >
      <Icon size={16} />
    </button>
  )
}

export default ThemeToggle
