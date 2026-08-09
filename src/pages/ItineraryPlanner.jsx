import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Calendar, Check, Pencil } from 'lucide-react'
import Navbar from '../components/layout/Navbar.jsx'
import PageTransition from '../components/layout/PageTransition.jsx'
import TimelineBlock from '../components/itinerary/TimelineBlock.jsx'
import LocationPicker from '../components/itinerary/LocationPicker.jsx'
import Button from '../components/ui/Button.jsx'
import { useTrip } from '../context/TripContext.jsx'

export default function ItineraryPlanner() {
  const {
    trip,
    activeDay,
    setActiveDay,
    addDay,
    addEvent,
    removeEvent,
    updateNote,
    renameTrip,
  } = useTrip()

  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ time: '', title: '', location: null })
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleDraft, setTitleDraft] = useState(trip.title)

  const day = trip.days[activeDay] || Object.values(trip.days)[0]

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.time || !form.title) return
    addEvent(activeDay, {
      id: `e-${Date.now()}`,
      note: '',
      time: form.time,
      title: form.title,
      location: form.location?.label || '',
    })
    setForm({ time: '', title: '', location: null })
    setShowForm(false)
  }

  const commitTitle = () => {
    renameTrip(titleDraft.trim() || 'Untitled trip')
    setEditingTitle(false)
  }

  return (
    <PageTransition>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 pb-24 pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0 flex-1">
            {editingTitle ? (
              <div className="flex items-center gap-2">
                <input
                  autoFocus
                  value={titleDraft}
                  onChange={(e) => setTitleDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && commitTitle()}
                  onBlur={commitTitle}
                  className="w-full max-w-md border-b-2 border-coral-400 bg-transparent font-display text-3xl font-semibold text-ink dark:text-ivory-100 outline-none"
                />
                <button
                  onClick={commitTitle}
                  className="rounded-full bg-teal-500 dark:bg-coral-500 p-1.5 text-white shrink-0"
                  aria-label="Save title"
                >
                  <Check size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setTitleDraft(trip.title)
                  setEditingTitle(true)
                }}
                className="group flex items-center gap-2 text-left"
              >
                <h1 className="font-display text-3xl font-semibold text-ink dark:text-ivory-100">
                  {trip.title}
                </h1>
                <Pencil
                  size={15}
                  className="text-ink-300 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </button>
            )}
            <p className="mt-1 text-sm text-ink-300 dark:text-ivory-100/60">
              {trip.subtitle || 'Tap the title to rename it. Add days and events to build your plan.'}
            </p>
          </div>
          <Button variant="coral" onClick={() => setShowForm((s) => !s)}>
            <Plus size={15} /> Add event
          </Button>
        </div>

        {/* Day tabs — calendar-style ticket strip */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {Object.entries(trip.days).map(([id, d]) => (
            <button
              key={id}
              onClick={() => setActiveDay(id)}
              className={`relative shrink-0 rounded-2xl px-4 py-2.5 text-left transition-colors ${
                activeDay === id
                  ? 'bg-teal-500 dark:bg-coral-500 text-white shadow-soft'
                  : 'bg-white dark:bg-teal-600 text-ink dark:text-ivory-100 border border-ink/8 dark:border-white/10 hover:border-coral-300'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs font-mono opacity-80">
                <Calendar size={11} /> {d.date}
              </div>
              <div className="mt-0.5 font-semibold text-sm">{d.label}</div>
            </button>
          ))}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={addDay}
            className="shrink-0 flex items-center gap-1.5 rounded-2xl border-2 border-dashed border-ink/15 dark:border-white/20 px-4 py-2.5 text-sm font-semibold text-ink-300 dark:text-ivory-100/50 hover:border-coral-400 hover:text-coral-500 transition-colors"
          >
            <Plus size={14} /> Add day
          </motion.button>
        </div>

        {/* Quick-add form */}
        <AnimatePresence>
          {showForm && (
            <motion.form
              onSubmit={handleAdd}
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden rounded-2xl border border-ink/10 dark:border-white/10 bg-white dark:bg-teal-600 p-4 shadow-soft"
            >
              <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr_1fr] gap-3">
                <input
                  required
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="rounded-xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 px-3 py-2 text-sm text-ink dark:text-ivory-100 outline-none focus:border-coral-400"
                />
                <input
                  required
                  placeholder="What's happening?"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="rounded-xl border border-ink/10 dark:border-white/10 bg-ivory-50 dark:bg-teal-700 px-3 py-2 text-sm text-ink dark:text-ivory-100 placeholder:text-ink-300/60 outline-none focus:border-coral-400"
                />
                <LocationPicker
                  value={form.location?.label}
                  onSelect={(loc) => setForm({ ...form, location: loc })}
                  placeholder="Search any city, place, address…"
                />
              </div>
              <div className="mt-3 flex justify-end gap-2">
                <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Add to {day.label}
                </Button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Timeline */}
        <div className="mt-8">
          {day.events.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-ink/15 dark:border-white/15 py-16 text-center">
              <p className="text-ink-300 dark:text-ivory-100/50 text-sm">
                Nothing scheduled for {day.label} yet.
              </p>
              <Button variant="secondary" className="mt-4" onClick={() => setShowForm(true)}>
                <Plus size={14} /> Add the first stop
              </Button>
            </div>
          ) : (
            <AnimatePresence>
              {day.events.map((event, i) => (
                <TimelineBlock
                  key={event.id}
                  event={event}
                  isLast={i === day.events.length - 1}
                  onUpdateNote={(note) => updateNote(activeDay, event.id, note)}
                  onRemove={() => removeEvent(activeDay, event.id)}
                />
              ))}
            </AnimatePresence>
          )}
        </div>
      </main>
    </PageTransition>
  )
}
