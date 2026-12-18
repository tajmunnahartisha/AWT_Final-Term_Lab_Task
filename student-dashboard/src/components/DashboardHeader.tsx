import StatBadge from './StatBadge'
import { useTheme } from '../context/ThemeContext'

interface DashboardHeaderProps {
  title: string
  tagline?: string
  totalStudents: number
  avgGpa: string | number
  favoritesCount?: number
}

function DashboardHeader({
  title,
  tagline,
  totalStudents,
  avgGpa,
  favoritesCount = 0,
}: DashboardHeaderProps) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__top">
          <div>
            <h1 className="header__title">{title}</h1>
            <p className="header__tagline">{tagline}</p>
          </div>

          <div className="header__actions">
            <nav className="nav">
              <ul>
                <li><a href="#dashboard" className="active">Dashboard</a></li>
                <li><a href="#students">Students</a></li>
                <li><a href="#courses">Courses</a></li>
                <li><a href="#reports">Reports</a></li>
              </ul>
            </nav>
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
            </button>
          </div>
        </div>

        <div className="header__stats">
          <StatBadge label="Students" value={totalStudents} variant="header" />
          <StatBadge label="Avg GPA" value={avgGpa} variant="header" />
          <StatBadge label="Favorites" value={favoritesCount} variant="header" />
        </div>
      </div>
    </header>
  )
}

export default DashboardHeader