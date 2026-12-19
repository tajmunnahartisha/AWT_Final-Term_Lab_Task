import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { initialStudents } from '../data/students'
import type { Student, SortKey } from '../types'

interface StudentContextValue {
  students: Student[]
  visibleStudents: Student[]
  loading: boolean
  query: string
  setQuery: (query: string) => void
  sortBy: SortKey
  setSortBy: (key: SortKey) => void
  favorites: string[]
  toggleFavorite: (id: string) => void
  addStudent: (student: Student) => void
  removeStudent: (id: string) => void
}

export const StudentContext = createContext<StudentContextValue | null>(null)

const STUDENTS_KEY = 'sd_students'
const FAVORITES_KEY = 'sd_favorites'

function readJSON<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : null
  } catch {
    return null
  }
}

export function StudentProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortKey>('default')
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = readJSON<string[]>(FAVORITES_KEY)
    return Array.isArray(saved) ? saved : []
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = readJSON<Student[]>(STUDENTS_KEY)
      setStudents(Array.isArray(saved) ? saved : initialStudents)
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!loading) localStorage.setItem(STUDENTS_KEY, JSON.stringify(students))
  }, [students, loading])

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
  }, [favorites])

  const toggleFavorite = (id: string) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))

  const addStudent = (student: Student) => setStudents((prev) => [student, ...prev])

  const removeStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id))
    setFavorites((prev) => prev.filter((f) => f !== id))
  }

  const q = query.trim().toLowerCase()
  const visibleStudents = students
    .filter((s) => s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q))
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'gpa') return b.gpa - a.gpa
      return 0
    })

  const value: StudentContextValue = {
    students,
    visibleStudents,
    loading,
    query,
    setQuery,
    sortBy,
    setSortBy,
    favorites,
    toggleFavorite,
    addStudent,
    removeStudent,
  }

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
}

export function useStudents(): StudentContextValue {
  const ctx = useContext(StudentContext)
  if (!ctx) throw new Error('useStudents must be used inside StudentProvider')
  return ctx
}