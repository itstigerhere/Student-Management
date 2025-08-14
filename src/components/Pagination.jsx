export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  return (
    <nav className="flex items-center gap-2 mt-4" aria-label="Pagination">
      <button
        className="px-3 py-1 rounded border border-gray-300 dark:border-gray-700 disabled:opacity-50"
        onClick={() => onPage(Math.max(1, page - 1))}
        disabled={page === 1}
      >
        Prev
      </button>
      <ul className="flex items-center gap-1">
        {pages.map(p => (
          <li key={p}>
            <button
              className={`px-3 py-1 rounded border ${p === page ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 dark:border-gray-700'}`}
              onClick={() => onPage(p)}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </button>
          </li>
        ))}
      </ul>
      <button
        className="px-3 py-1 rounded border border-gray-300 dark:border-gray-700 disabled:opacity-50"
        onClick={() => onPage(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
      >
        Next
      </button>
    </nav>
  )
}
