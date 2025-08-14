import { useEffect, useRef, useState } from 'react'

export default function StudentForm({ onSave, onClear, existingRolls, editing, setEditing }) {
  const [roll, setRoll] = useState('')
  const [name, setName] = useState('')
  const [dept, setDept] = useState('CSE')
  const [year, setYear] = useState('1')
  const [cgpa, setCgpa] = useState('')

  const [errors, setErrors] = useState({})
  const nameRef = useRef(null)

  useEffect(() => {
    if (editing) {
      setRoll(editing.roll)
      setName(editing.name)
      setDept(editing.dept)
      setYear(String(editing.year))
      setCgpa(String(editing.cgpa))
      nameRef.current?.focus()
    } else {
      clearForm()
    }
  }, [editing])

  function clearForm() {
    setRoll('')
    setName('')
    setDept('CSE')
    setYear('1')
    setCgpa('')
    setErrors({})
  }

  function validate() {
    const errs = {}
    if (!roll.trim()) errs.roll = 'Roll is required'
    if (!name.trim()) errs.name = 'Name is required'
    if (!dept) errs.dept = 'Department is required'
    if (!year) errs.year = 'Year is required'
    if (cgpa === '' || isNaN(Number(cgpa))) errs.cgpa = 'CGPA is required'
    const val = Number(cgpa)
    if (!(val >= 0 && val <= 10)) errs.cgpa = 'CGPA must be 0–10'

    const isEditingSame = editing && editing.roll.trim().toLowerCase() === roll.trim().toLowerCase()
    if (!isEditingSame && existingRolls.has(roll.trim().toLowerCase())) {
      errs.roll = 'Roll must be unique'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onSave({
      roll: roll.trim(),
      name: name.trim(),
      dept,
      year: Number(year),
      cgpa: Number(Number(cgpa).toFixed(2))
    })
    clearForm()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" aria-labelledby="formTitle">
      <h2 id="formTitle" className="text-lg font-semibold">Add / Edit Student</h2>

      <div className="grid md:grid-cols-2 gap-3">
        <div>
          <label htmlFor="roll" className="block text-sm font-medium">Roll Number</label>
          <input
            id="roll"
            type="text"
            value={roll}
            onChange={(e) => setRoll(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
            aria-invalid={!!errors.roll}
            aria-describedby={errors.roll ? 'roll-err' : undefined}
          />
          {errors.roll && <p id="roll-err" className="text-sm text-red-600 mt-1">{errors.roll}</p>}
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium">Name</label>
          <input
            ref={nameRef}
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-err' : undefined}
          />
          {errors.name && <p id="name-err" className="text-sm text-red-600 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="dept" className="block text-sm font-medium">Department</label>
          <select
            id="dept"
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
            aria-invalid={!!errors.dept}
          >
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="ME">ME</option>
            <option value="CE">CE</option>
            <option value="EE">EE</option>
          </select>
          {errors.dept && <p className="text-sm text-red-600 mt-1">{errors.dept}</p>}
        </div>

        <div>
          <label htmlFor="year" className="block text-sm font-medium">Year</label>
          <select
            id="year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
            aria-invalid={!!errors.year}
          >
            {[1,2,3,4].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
          {errors.year && <p className="text-sm text-red-600 mt-1">{errors.year}</p>}
        </div>

        <div>
          <label htmlFor="cgpa" className="block text-sm font-medium">CGPA</label>
          <input
            id="cgpa"
            type="number"
            min="0" max="10" step="0.01"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
            aria-invalid={!!errors.cgpa}
            aria-describedby={errors.cgpa ? 'cgpa-err' : undefined}
          />
          {errors.cgpa && <p id="cgpa-err" className="text-sm text-red-600 mt-1">{errors.cgpa}</p>}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
        >
          Save
        </button>
        <button
          type="button"
          className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700"
          onClick={() => { clearForm(); onClear(); setEditing(null) }}
        >
          Clear
        </button>
      </div>
    </form>
  )
}
