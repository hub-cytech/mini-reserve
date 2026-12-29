interface StatusBadgeProps {
  status: string
}

function StatusBadge({ status }: StatusBadgeProps) {
  const confirmed = status === 'confirmee'
  const pending = status === 'en_attente'

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        confirmed || status === 'paye'
          ? 'bg-emerald-50 text-emerald-700'
          : pending
            ? 'bg-amber-50 text-amber-700'
            : 'bg-red-50 text-red-700'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

export default StatusBadge
