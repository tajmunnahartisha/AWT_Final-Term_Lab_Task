import DashboardHeader from './components/DashboardHeader'
import StudentCard from './components/StudentCard'
import { initialStudents } from './data/students'

function App() {
  const avgGpa = (
    initialStudents.reduce((sum, s) => sum + s.gpa, 0) / initialStudents.length
  ).toFixed(2)

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and performance in one place"
        totalStudents={initialStudents.length}
        avgGpa={avgGpa}
      />

      <main className="container" id="students">
        <section className="grid">
          {initialStudents.map((student) => (
            <StudentCard key={student.id} {...student} />
          ))}
        </section>
      </main>
    </>
  )
}

export default App