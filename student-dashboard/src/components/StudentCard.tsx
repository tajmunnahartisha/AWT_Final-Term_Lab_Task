import { useState } from 'react'
import type { Student } from '../types'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'

const COURSE_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#0ea5e9', '#8b5cf6']

interface StudentCardProps extends Student {
  initialFavorite?: boolean
  onFavoriteToggle: (id: string, isFavorite: boolean) => void
}

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits = 0,
  courses = [],
  initialFavorite = false,
  onFavoriteToggle,
}: StudentCardProps) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite)

  const handleFavorite = () => {
    const next = !isFavorite
    setIsFavorite(next)
    onFavoriteToggle(id, next)
  }

  return (
    <article className="card">
      <button
        className={`card__favorite ${isFavorite ? 'card__favorite--active' : ''}`}
        onClick={handleFavorite}
        aria-pressed={isFavorite}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <div className="card__top">
        <img className="card__avatar" src={avatar} alt={name} />
        <div>
          <h3 className="card__name">{name}</h3>
          <p className="card__meta">ID: {id}</p>
          <p className="card__major">{major}</p>
        </div>
      </div>

      <div className="card__stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>

      <div className="card__courses">
        {courses.map((course, i) => (
          <CourseTag
            key={`${course}-${i}`}
            courseName={course}
            color={COURSE_COLORS[i % COURSE_COLORS.length]}
          />
        ))}
      </div>
    </article>
  )
}

export default StudentCard