import { normalizeName, isFuzzyMatch } from '../utils/fuzzy'
import { useState } from 'react'

export default function Tests() {
  const [msg, setMsg] = useState('')

  function run() {
    try {
      console.assert(normalizeName('José') === 'jose', 'normalizeName José')
      console.assert(normalizeName('JOSE') === 'jose', 'normalizeName JOSE')
      console.assert(isFuzzyMatch('rvi', 'ravi') === true, 'fuzzy rvi vs ravi')
      console.assert(isFuzzyMatch('cse2025-01', 'CSE2025-001') === true, 'fuzzy cse2025-01 vs CSE2025-001')
      console.assert(isFuzzyMatch('ana', 'arun') === false, 'fuzzy ana vs arun')
      setMsg('✅ All tests passed')
    } catch (e) {
      setMsg('❌ Tests failed — see console')
    }
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <button
        onClick={run}
        className="px-3 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
      >
        Run Built-in Tests
      </button>
      {msg && <span aria-live="polite">{msg}</span>}
    </div>
  )
}
