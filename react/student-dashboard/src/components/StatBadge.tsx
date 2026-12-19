interface StatBadgeProps {
  label: string
  value: string | number
  variant?: 'default' | 'header'
}

function StatBadge({ label, value, variant = 'default' }: StatBadgeProps) {
  return (
    <div className={`stat-badge stat-badge--${variant}`}>
      <span className="stat-badge__label">{label}</span>
      <span className="stat-badge__value">{value}</span>
    </div>
  )
}

export default StatBadge