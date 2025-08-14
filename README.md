# Student Data Manager — React + Tailwind (Vite)

A small React app to add, view, edit, delete, search, sort, and filter student records.
Data is kept in React state and persisted to `localStorage` (optional per spec).

## Features
- Add/Edit/Delete with validation (unique Roll, required fields, CGPA 0–10).
- Search (Roll OR Name) — accent-insensitive & fuzzy (≤1 edit).
- Sort toggles: Name (A↔Z), CGPA (High↔Low).
- Filters: Department, Year (work with search & sort).
- **Built-in Tests** button (uses `console.assert`) with on-page pass/fail message.
- **Optional goodies**: Pagination (10 per page), Reset Filters button, Light/Dark mode toggle.
- A11y: labeled inputs, clear button text, keyboard-friendly actions.

## Tech
- React 18 (functional components + hooks)
- Tailwind CSS
- Vite

## Scripts
```bash
npm install
npm run dev
```

Open the dev URL printed in the terminal (typically http://localhost:5173).

## Notes
- No external search libs are used; `normalizeName` and `isFuzzyMatch` are implemented in `src/utils/fuzzy.js`.
- The fuzzy matcher allows exactly one insert/delete/replace (Levenshtein distance ≤ 1).
- To reset stored data, clear `localStorage` for the site.
