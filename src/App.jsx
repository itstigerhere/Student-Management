import { useEffect, useMemo, useState } from 'react'
import StudentForm from './components/StudentForm'
import StudentTable from './components/StudentTable'
import SearchSortBar from './components/SearchSortBar'
import Pagination from './components/Pagination'
import ToggleTheme from './components/ToggleTheme'
import Tests from './components/Tests'
import { isFuzzyMatch, normalizeName } from './utils/fuzzy'

const PAGE_SIZE = 10

export default function App() {
  const [students, setStudents] = useState(() => {
    try {
      const raw = localStorage.getItem('students')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [editing, setEditing] = useState(null)

  const [search, setSearch] = useState('')
  const [dept, setDept] = useState('')
  const [year, setYear] = useState('')
  const [sortBy, setSortBy] = useState('cgpa') // 'cgpa' | 'name'
  const [sortDir, setSortDir] = useState('desc') // 'asc' | 'desc'
  const [page, setPage] = useState(1)

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  function saveStudent(s) {
    setStudents(prev => {
      const idx = prev.findIndex(p => p.roll.toLowerCase() === s.roll.toLowerCase())
      if (idx >= 0) {
        const copy = [...prev]
        copy[idx] = s
        return copy
      }
      return [...prev, s]
    })
    setEditing(null)
  }

  function clearEditing() {
    setEditing(null)
  }

  function onEdit(s) {
    setEditing(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function onDelete(roll) {
    if (confirm('Delete this record?')) {
      setStudents(prev => prev.filter(p => p.roll.toLowerCase() !== roll.toLowerCase()))
    }
  }

  function resetFilters() {
    setSearch('')
    setDept('')
    setYear('')
    setSortBy('cgpa')
    setSortDir('desc')
    setPage(1)
  }

  const existingRolls = useMemo(() => new Set(students.map(s => s.roll.toLowerCase())), [students])

  // Filtering + Fuzzy Search + Sort
  const processed = useMemo(() => {
    let list = [...students]

    // Filters
    if (dept) list = list.filter(s => s.dept === dept)
    if (year) list = list.filter(s => String(s.year) === String(year))

    // Search (by roll OR name), accent-insensitive & allow 1 edit
    if (search.trim()) {
      const q = search.trim()
      list = list.filter(s => {
        return isFuzzyMatch(q, s.roll) || isFuzzyMatch(q, s.name)
      })
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === 'cgpa') {
        return sortDir === 'asc' ? a.cgpa - b.cgpa : b.cgpa - a.cgpa
      } else {
        const na = normalizeName(a.name)
        const nb = normalizeName(b.name)
        if (na < nb) return sortDir === 'asc' ? -1 : 1
        if (na > nb) return sortDir === 'asc' ? 1 : -1
        return 0
      }
    })

    return list
  }, [students, dept, year, search, sortBy, sortDir])

  const totalPages = Math.max(1, Math.ceil(processed.length / PAGE_SIZE))
  const pageClamped = Math.min(page, totalPages)
  useEffect(() => { if (page !== pageClamped) setPage(pageClamped) }, [pageClamped]) // keep in range
  const paged = processed.slice((pageClamped - 1) * PAGE_SIZE, pageClamped * PAGE_SIZE)

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Student Data Manager</h1>
        <div className="flex items-center gap-3">
          <Tests />
          <ToggleTheme />
        </div>
      </header>

      <section className="rounded-2xl p-4 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
        <StudentForm
          onSave={saveStudent}
          onClear={clearEditing}
          existingRolls={existingRolls}
          editing={editing}
          setEditing={setEditing}
        />
      </section>

      <section className="rounded-2xl p-4 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold">Search, Sort & Filters</h2>
        <SearchSortBar
          search={search} setSearch={setSearch}
          dept={dept} setDept={setDept}
          year={year} setYear={setYear}
          sortBy={sortBy} setSortBy={setSortBy}
          sortDir={sortDir} setSortDir={setSortDir}
          onReset={resetFilters}
        />

        <StudentTable
          students={paged}
          onEdit={onEdit}
          onDelete={onDelete}
        />
        <Pagination page={pageClamped} totalPages={totalPages} onPage={setPage} />
      </section>

      <footer className="text-xs text-gray-500 dark:text-gray-400">
        <p>Temporary data is stored in localStorage (optional per assignment). Clear site data to reset.</p>
      </footer>
    </div>
  )
}
