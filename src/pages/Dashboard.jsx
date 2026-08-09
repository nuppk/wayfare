import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Sparkles, PenLine } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/layout/Navbar.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import DestinationCard from '../components/dashboard/DestinationCard.jsx'
import Button from '../components/ui/Button.jsx'
import { destinations } from '../data/mockData.js'
import { useTrip } from '../context/TripContext.jsx'

export default function Dashboard() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { createBlankTrip } = useTrip()

  const filtered = query.trim()
    ? destinations.filter(
        (d) =>
          d.title.toLowerCase().includes(query.toLowerCase()) ||
          d.tagline.toLowerCase().includes(query.toLowerCase()) ||
          d.tag.toLowerCase().includes(query.toLowerCase())
      )
    : destinations

  const startBlankTrip = () => {
    createBlankTrip()
    navigate('/itinerary')
  }

  return (
    <PageTransition>
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 pb-24 pt-14">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <motion.span
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center gap-1.5 rounded-full bg-coral-100 dark:bg-coral-500/15 px-3 py-1 text-xs font-semibold text-coral-600 dark:text-coral-400"
          >
            <Sparkles size={12} /> 6 itineraries ready to explore
          </motion.span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-ink dark:text-ivory-100">
            Where to, next?
          </h1>
          <p className="mx-auto mt-3 max-w-md text-ink-300 dark:text-ivory-100/60">
            Pick a destination to open its planner, or start a blank trip and write your own.
          </p>

          <div className="mx-auto mt-7 flex max-w-lg items-center gap-2 rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-teal-600 p-2 shadow-soft">
            <Search size={16} className="ml-2 text-ink-300" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations…"
              className="flex-1 bg-transparent py-1.5 text-sm text-ink dark:text-ivory-100 placeholder:text-ink-300/60 outline-none"
            />
          </div>

          <div className="mx-auto mt-4 flex max-w-lg items-center justify-center">
            <Button variant="ghost" onClick={startBlankTrip} className="text-teal-500 dark:text-coral-400">
              <PenLine size={14} /> Or write an itinerary from scratch
            </Button>
          </div>
        </motion.section>

        {/* Destination grid */}
        <section className="mt-16">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-ink dark:text-ivory-100">
              {query ? `Results for "${query}"` : 'Popular this season'}
            </h2>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-ink/15 dark:border-white/15 py-16 text-center">
              <p className="text-ink-300 dark:text-ivory-100/50 text-sm">
                No destinations match "{query}" yet.
              </p>
              <Button variant="secondary" className="mt-4" onClick={startBlankTrip}>
                <PenLine size={14} /> Plan it yourself instead
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((d, i) => (
                <DestinationCard key={d.id} destination={d} index={i} />
              ))}
            </div>
          )}
        </section>
      </main>
    </PageTransition>
  )
}
