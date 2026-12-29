import type { LucideIcon } from 'lucide-react'

interface AuthFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  icon: LucideIcon
  type?: string
  required?: boolean
  minLength?: number
  autoComplete?: string
}

function AuthField({
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
  type = 'text',
  required = false,
  minLength,
  autoComplete,
}: AuthFieldProps) {
  return (
    <label className="form-control block">
      <span className="label-text mb-2 font-medium text-slate-600">{label}</span>
      <div className="relative">
        <Icon
          size={17}
          className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-slate-400"
        />
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
          minLength={minLength}
          autoComplete={autoComplete}
          className="auth-input"
        />
      </div>
    </label>
  )
}

export default AuthField
