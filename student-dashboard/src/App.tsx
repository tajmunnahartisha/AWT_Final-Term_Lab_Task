import { useState, useEffect } from 'react'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import SearchBar from './components/SearchBar'
import SortControls from './components/SortControls'
import Spinner from './components/Spinner'
import { initialStudents } from './data/students'
import type { Student, SortKey } from './types'

function App() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortKey>('default')
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(initialStudents)
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  const q = query.trim().toLowerCase()
  const filtered = students.filter(
    (s) => s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q)
  )

  const visibleStudents = [...filtered].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name)
    if (sortBy === 'gpa') return b.gpa - a.gpa
    return 0
  })

  const count = visibleStudents.length
  useEffect(() => {
    document.title = `Dashboard — ${count} Student${count === 1 ? '' : 's'}`
  }, [count])

  const handleFavoriteToggle = (id: string, isFav: boolean) => {
    setFavoriteIds((prev) => (isFav ? [...prev, id] : prev.filter((f) => f !== id)))
  }

  const avgGpa = students.length
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : '0.00'

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
        totalStudents={students.length}
        avgGpa={avgGpa}
        favoritesCount={favoriteIds.length}
      />

      <main className="container" id="students">
        <div className="toolbar">
          <SearchBar value={query} onChange={setQuery} />
          <SortControls sortBy={sortBy} onSortChange={setSortBy} />
        </div>

        {loading ? (
          <Spinner />
        ) : visibleStudents.length === 0 ? (
          <p className="empty">No students found.</p>
        ) : (
          <section className="grid">
            {visibleStudents.map((student) => (
              <StudentCard
                key={student.id}
                {...student}
                initialFavorite={favoriteIds.includes(student.id)}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
          </section>
        )}
      </main>
    </>
  )
}

export default App