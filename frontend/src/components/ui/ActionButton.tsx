import type { LucideIcon } from 'lucide-react'

interface ActionButtonProps {
  icon: LucideIcon
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  iconOnly?: boolean
  disabled?: boolean
  type?: 'button' | 'submit'
}

const variants = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm',
  secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
  danger: 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-100',
  ghost: 'bg-transparent text-slate-500 hover:bg-slate-100 hover:text-slate-800',
}

function ActionButton({
  icon: Icon,
  label,
  onClick,
  variant = 'secondary',
  iconOnly = false,
  disabled = false,
  type = 'button',
}: ActionButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all duration-150 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 ${iconOnly ? 'w-10' : 'px-4'} ${variants[variant]}`}
    >
      <Icon size={16} strokeWidth={1.8} />
      {!iconOnly && <span>{label}</span>}
    </button>
  )
}

export default ActionButton
