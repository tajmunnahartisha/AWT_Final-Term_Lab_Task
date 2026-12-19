export interface Student {
  id: string
  name: string
  avatar: string
  gpa: number
  major: string
  credits: number
  courses: string[]
}

export type SortKey = 'default' | 'name' | 'gpa'