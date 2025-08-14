import { useEffect } from 'react'

export default function SearchSortBar({
  search, setSearch,
  dept, setDept,
  year, setYear,
  sortBy, setSortBy,
  sortDir, setSortDir,
  onReset
}) {
  // keyboard accessibility: Enter should not submit any parent form
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Enter' && (e.target.id === 'search')) {
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="grid md:grid-cols-3 gap-3">
      <div className="flex flex-col gap-1">
        <label htmlFor="search" className="text-sm font-medium">Search (Roll or Name)</label>
        <input
          id="search"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="e.g., CSE2025-001 or Ravi"
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="dept" className="text-sm font-medium">Department</label>
          <select
            id="dept"
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            <option value="">All</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="ME">ME</option>
            <option value="CE">CE</option>
            <option value="EE">EE</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="year" className="text-sm font-medium">Year</label>
          <select
            id="year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            <option value="">All</option>
            {[1,2,3,4].map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Sort by Name</label>
          <button
            type="button"
            onClick={() => {
              setSortBy('name')
              setSortDir(d => (sortBy === 'name' ? (d === 'asc' ? 'desc' : 'asc') : 'asc'))
            }}
            className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            Name ({sortBy==='name' ? (sortDir==='asc'?'A→Z':'Z→A') : 'A→Z'})
          </button>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium">Sort by CGPA</label>
          <button
            type="button"
            onClick={() => {
              setSortBy('cgpa')
              setSortDir(d => (sortBy === 'cgpa' ? (d === 'asc' ? 'desc' : 'asc') : 'desc'))
            }}
            className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            CGPA ({sortBy==='cgpa' ? (sortDir==='asc'?'Low→High':'High→Low') : 'High→Low'})
          </button>
        </div>
      </div>

      <div className="md:col-span-3 flex items-end justify-between">
        <button
          type="button"
          onClick={onReset}
          className="px-3 py-2 rounded-lg bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700"
        >
          Reset Filters
        </button>
      </div>
    </div>
  )
}
