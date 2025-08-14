export default function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">No records.</p>
  }

  return (
    <div className="overflow-x-auto mt-4">
      <table className="min-w-full border border-gray-200 dark:border-gray-700 rounded-lg" role="grid">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            {['Roll','Name','Dept','Year','CGPA','Actions'].map(h => (
              <th key={h} scope="col" className="px-3 py-2 text-left text-sm font-semibold border-b border-gray-200 dark:border-gray-700">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {students.map((s, idx) => (
            <tr key={s.roll} className={idx % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-950'}>
              <td className="px-3 py-2 border-b border-gray-200 dark:border-gray-800">{s.roll}</td>
              <td className="px-3 py-2 border-b border-gray-200 dark:border-gray-800">{s.name}</td>
              <td className="px-3 py-2 border-b border-gray-200 dark:border-gray-800">{s.dept}</td>
              <td className="px-3 py-2 border-b border-gray-200 dark:border-gray-800">{s.year}</td>
              <td className="px-3 py-2 border-b border-gray-200 dark:border-gray-800">{s.cgpa.toFixed(2)}</td>
              <td className="px-3 py-2 border-b border-gray-200 dark:border-gray-800">
                <div className="flex gap-2">
                  <button
                    className="px-2 py-1 text-xs rounded bg-amber-500 text-white hover:bg-amber-600"
                    onClick={() => onEdit(s)}
                    tabIndex={0}
                    aria-label={`Edit ${s.name}`}
                  >
                    Edit
                  </button>
                  <button
                    className="px-2 py-1 text-xs rounded bg-red-600 text-white hover:bg-red-700"
                    onClick={() => onDelete(s.roll)}
                    tabIndex={0}
                    aria-label={`Delete ${s.name}`}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
