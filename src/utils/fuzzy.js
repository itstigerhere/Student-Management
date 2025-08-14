// Accent-insensitive normalization to lowercase (e.g., José -> jose)
export function normalizeName(s) {
  return (s || '')
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

// Returns true if strings are within 1 edit (insert/delete/replace) after normalization
export function isFuzzyMatch(a, b) {
  const s = normalizeName(a);
  const t = normalizeName(b);
  if (s === t) return true;

  const m = s.length;
  const n = t.length;
  if (Math.abs(m - n) > 1) return false;

  let i = 0, j = 0, edits = 0;
  while (i < m && j < n) {
    if (s[i] === t[j]) {
      i++; j++;
    } else {
      edits++;
      if (edits > 1) return false;
      // Try replace
      if (m === n) { i++; j++; }
      // Try insert in s (advance j) or delete from s (advance i)
      else if (m < n) { j++; }
      else { i++; }
    }
  }
  // Account for trailing char in longer string
  if (i < m || j < n) edits++;
  return edits <= 1;
}
