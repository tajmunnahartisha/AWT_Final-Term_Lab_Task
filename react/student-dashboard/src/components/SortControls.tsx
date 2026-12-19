import { useStudents } from '../context/StudentContext'
import type { SortKey } from '../types'

const OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'default', label: 'Default' },
  { key: 'name', label: 'Name (A–Z)' },
  { key: 'gpa', label: 'GPA (High–Low)' },
]

function SortControls() {
  const { sortBy, setSortBy } = useStudents()

  return (
    <div className="sort-controls">
      <span className="sort-controls__label">Sort:</span>
      {OPTIONS.map((opt) => (
        <button
          key={opt.key}
          className={`sort-btn ${sortBy === opt.key ? 'sort-btn--active' : ''}`}
          onClick={() => setSortBy(opt.key)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

export default SortControls