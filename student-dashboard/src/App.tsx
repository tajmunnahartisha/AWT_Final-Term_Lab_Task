import { useEffect } from 'react'
import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import SearchBar from './components/SearchBar'
import SortControls from './components/SortControls'
import Spinner from './components/Spinner'
import AddStudentForm from './components/AddStudentForm'
import { useStudents } from './context/StudentContext'

function App() {
  const { students, visibleStudents, loading, favorites } = useStudents()

  const count = visibleStudents.length
  useEffect(() => {
    document.title = `Dashboard — ${count} Student${count === 1 ? '' : 's'}`
  }, [count])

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
        favoritesCount={favorites.length}
      />

      <main className="container" id="students">
        <AddStudentForm />

        <div className="toolbar">
          <SearchBar />
          <SortControls />
        </div>

        {loading ? (
          <Spinner />
        ) : visibleStudents.length === 0 ? (
          <p className="empty">No students found.</p>
        ) : (
          <section className="grid">
            {visibleStudents.map((student) => (
              <StudentCard key={student.id} {...student} />
            ))}
          </section>
        )}
      </main>
    </>
  )
}

export default App