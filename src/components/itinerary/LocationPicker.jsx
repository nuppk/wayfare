import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Loader2, X } from 'lucide-react'

/**
 * Real place search, worldwide (India included) — backed by OpenStreetMap's
 * free Nominatim geocoding API. No API key needed. Debounced so it doesn't
 * hammer the endpoint while typing.
 *
 * NOTE for production: Nominatim's public instance is rate-limited and asks
 * that high-traffic apps either self-host it or route requests through your
 * own backend with a proper User-Agent. For a swap-in upgrade, replace the
 * fetch below with Mapbox/Google Places — the component's external shape
 * (value + onSelect) stays the same either way.
 */
export default function LocationPicker({ value, onSelect, placeholder = 'Search a location…' }) {
  const [query, setQuery] = useState(value || '')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState(false)
  const debounceRef = useRef(null)
  const wrapRef = useRef(null)

  useEffect(() => setQuery(value || ''), [value])

  useEffect(() => {
    function onClickOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!query || query.trim().length < 2) {
      setResults([])
      return
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      setError(false)
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=7&q=${encodeURIComponent(
            query
          )}`
        )
        if (!res.ok) throw new Error('search failed')
        const data = await res.json()
        setResults(data)
        setOpen(true)
      } catch {
        setError(true)
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 350)

    return () => clearTimeout(debounceRef.current)
  }, [query])

  const pick = (place) => {
    const label = place.display_name.split(',').slice(0, 3).join(',').trim()
    setQuery(label)
    setOpen(false)
    onSelect({
      label,
      fullAddress: place.display_name,
      lat: place.lat,
      lon: place.lon,
      countryCode: place.address?.country_code?.toUpperCase(),
    })
  }

  const clear = () => {
    setQuery('')
    setResults([])
    onSelect(null)
  }

  return (
    <div ref={wrapRef} className="relative">
      <div className="relative">
        <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 py-2 pl-8 pr-8 text-sm text-ink dark:text-ivory-100 placeholder:text-ink-300/60 outline-none focus:border-coral-400 transition-colors"
        />
        {loading && (
          <Loader2 size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-coral-500 animate-spin" />
        )}
        {!loading && query && (
          <button
            type="button"
            onClick={clear}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-300 hover:text-coral-500"
            aria-label="Clear location"
          >
            <X size={14} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (results.length > 0 || error) && (
          <motion.ul
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute z-30 mt-1.5 w-full max-h-60 overflow-auto rounded-xl border border-ink/10 dark:border-white/10 bg-white dark:bg-teal-600 shadow-lift py-1"
          >
            {error && (
              <li className="px-3 py-2 text-xs text-ink-300 dark:text-ivory-100/50">
                Couldn't reach the location search — check your connection and try again.
              </li>
            )}
            {results.map((r) => (
              <li key={r.place_id}>
                <button
                  type="button"
                  onClick={() => pick(r)}
                  className="flex w-full items-start gap-2 px-3 py-2 text-left text-sm hover:bg-coral-50 dark:hover:bg-white/5 transition-colors"
                >
                  <MapPin size={13} className="mt-0.5 shrink-0 text-coral-500" />
                  <span className="flex-1">
                    <span className="block text-ink dark:text-ivory-100 leading-snug">
                      {r.display_name.split(',')[0]}
                    </span>
                    <span className="block text-[11px] text-ink-300 dark:text-ivory-100/50 leading-snug">
                      {r.display_name.split(',').slice(1, 4).join(',').trim()}
                    </span>
                  </span>
                  {r.address?.country_code && (
                    <span className="shrink-0 rounded-full bg-ink/5 dark:bg-white/10 px-2 py-0.5 font-mono text-[10px] text-ink-300 dark:text-ivory-100/60">
                      {r.address.country_code.toUpperCase()}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
