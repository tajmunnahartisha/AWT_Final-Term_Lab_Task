import { useState, useEffect } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { useStudents } from '../context/StudentContext'
import Notification from './Notification'

interface FormValues {
  name: string
  id: string
  major: string
  gpa: string
  courses: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

interface FieldConfig {
  name: keyof FormValues
  label: string
  placeholder: string
  inputMode?: 'decimal'
}

const EMPTY_FORM: FormValues = { name: '', id: '', major: '', gpa: '', courses: '' }

const FIELDS: FieldConfig[] = [
  { name: 'name', label: 'Full Name', placeholder: 'e.g. Rahim Uddin' },
  { name: 'id', label: 'Student ID', placeholder: 'e.g. 2101006 (numeric)' },
  { name: 'major', label: 'Major', placeholder: 'e.g. Computer Science' },
  { name: 'gpa', label: 'GPA (0 – 4.0)', placeholder: 'e.g. 3.75', inputMode: 'decimal' },
  { name: 'courses', label: 'Courses (comma-separated)', placeholder: 'Embedded Systems, Machine Learning' },
]

function AddStudentForm() {
  const { students, addStudent } = useStudents()
  const [values, setValues] = useState<FormValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [notice, setNotice] = useState<{ text: string; at: number } | null>(null)

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  const validate = (v: FormValues): FormErrors => {
    const e: FormErrors = {}

    if (!v.name.trim()) e.name = 'Full name is required.'

    const id = v.id.trim()
    if (!id) e.id = 'Student ID is required.'
    else if (!/^\d+$/.test(id)) e.id = 'Student ID must be numeric.'
    else if (students.some((s) => s.id === id)) e.id = 'This Student ID already exists.'

    if (!v.major.trim()) e.major = 'Major is required.'

    if (v.gpa.trim() === '') e.gpa = 'GPA is required.'
    else {
      const g = Number(v.gpa)
      if (Number.isNaN(g) || g < 0 || g > 4) e.gpa = 'GPA must be a number between 0 and 4.0.'
    }

    return e
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name as keyof FormValues
    const value = e.target.value
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const id = values.id.trim()
    const name = values.name.trim()

    addStudent({
      id,
      name,
      major: values.major.trim(),
      gpa: Number(values.gpa),
      credits: 0,
      avatar: `https://i.pravatar.cc/150?u=${id}`,
      courses: values.courses.split(',').map((c) => c.trim()).filter(Boolean),
    })

    setValues(EMPTY_FORM)
    setNotice({ text: `${name} was added successfully!`, at: Date.now() })
  }

  return (
    <section className="panel" id="add-student">
      <h2 className="panel__title">➕ Add New Student</h2>

      {notice && <Notification message={notice.text} />}

      <form className="form" onSubmit={handleSubmit} noValidate>
        {FIELDS.map((f) => (
          <div className="field" key={f.name}>
            <label htmlFor={f.name}>{f.label}</label>
            <input
              id={f.name}
              name={f.name}
              type="text"
              inputMode={f.inputMode}
              placeholder={f.placeholder}
              value={values[f.name]}
              onChange={handleChange}
              className={errors[f.name] ? 'input--error' : ''}
            />
            {errors[f.name] && <p className="error">{errors[f.name]}</p>}
          </div>
        ))}

        <button type="submit" className="btn-primary">Add Student</button>
      </form>
    </section>
  )
}

export default AddStudentForm